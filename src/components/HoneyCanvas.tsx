import React, { useEffect, useRef, useState } from 'react';

const HONEY_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261214_083931_dda51ab7-bf1d-43a1-ab10-b3498eeedf90.mp4';
const HONEY_STILL_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261214_071105_ca35793e-2235-4160-b314-ba6d157f1c8f.png';

const LOOP_END = 4.88;
const CROSSFADE = 0.2;
const PLAYBACK_RATE = 0.5;

const VERT_SRC = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
uniform sampler2D A;
uniform sampler2D B;
uniform float w;
uniform vec2 cr;
varying vec2 uv;

void main() {
  vec2 t = vec2(uv.x, cr.x + uv.y * cr.y);
  vec3 c = mix(texture2D(A, t).rgb, texture2D(B, t).rgb, w);

  float mx = max(c.r, c.b);
  float G = 1.0 - smoothstep(0.07, 0.24, c.g - mx);

  float R = smoothstep(0.03, 0.10, c.r - max(c.g, c.b));
  float luma = dot(c, vec3(0.3, 0.59, 0.11));
  float D = 1.0 - smoothstep(0.18, 0.30, luma);

  vec2 d = (uv - vec2(0.4979, 0.4907)) / vec2(0.1563, 0.2222);
  float core = 1.0 - smoothstep(0.96, 1.04, length(d));

  float ped = smoothstep(0.355, 0.362, uv.x)
    * (1.0 - smoothstep(0.641, 0.648, uv.x))
    * smoothstep(0.79, 0.80, uv.y);

  float z = max(core, ped);
  float a = mix(G * max(R, D), G, z);

  float edge = smoothstep(0.0, 0.012, uv.x)
    * smoothstep(0.0, 0.012, 1.0 - uv.x)
    * smoothstep(0.0, 0.012, uv.y);
  a *= edge;

  c.g = min(c.g, mx + 0.02);
  gl_FragColor = vec4(c * a, a);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createTexture(gl: WebGLRenderingContext) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return tex;
}

interface HoneyCanvasProps {
  className?: string;
  style?: React.CSSProperties;
  scale?: number;
  paused?: boolean;
  ariaLabel?: string;
}

export const HoneyCanvas: React.FC<HoneyCanvasProps> = ({
  className = '',
  style,
  scale = 1,
  paused = false,
  ariaLabel = 'كتلة عسل عنبرية سائلة تطفو فوق قاعدة كروم',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = Math.min(1920, Math.max(640, Math.round(1440 * scale * dpr)));
    const height = Math.round((width * 9) / 16);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  }, [scale]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      setWebglFailed(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setWebglFailed(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglFailed(true);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglFailed(true);
      return;
    }
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const pLoc = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(pLoc);
    gl.vertexAttribPointer(pLoc, 2, gl.FLOAT, false, 0, 0);

    const uA = gl.getUniformLocation(program, 'A');
    const uB = gl.getUniformLocation(program, 'B');
    const uW = gl.getUniformLocation(program, 'w');
    const uCr = gl.getUniformLocation(program, 'cr');

    const texA = createTexture(gl);
    const texB = createTexture(gl);

    gl.uniform1i(uA, 0);
    gl.uniform1i(uB, 1);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let stillLoaded = false;
    let videoHasFrame = false;

    const stillImg = new Image();
    stillImg.crossOrigin = 'anonymous';
    stillImg.onload = () => {
      if (disposed) return;
      stillLoaded = true;
      if (!videoHasFrame) {
        drawStill();
      }
    };
    stillImg.src = HONEY_STILL_URL;

    function drawStill() {
      if (!gl || !stillLoaded) return;
      gl.viewport(0, 0, canvas!.width, canvas!.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texA);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, stillImg);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texB);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, stillImg);
      gl.uniform1f(uW, 0);
      gl.uniform2f(uCr, 208 / 1360, 1152 / 1360);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    const createHiddenVideo = () => {
      const v = document.createElement('video');
      v.crossOrigin = 'anonymous';
      v.muted = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.preload = 'auto';
      v.src = HONEY_VIDEO_URL;
      v.style.display = 'none';
      v.playbackRate = PLAYBACK_RATE;
      v.addEventListener('loadedmetadata', () => {
        v.playbackRate = PLAYBACK_RATE;
      });
      document.body.appendChild(v);
      return v;
    };

    const vids: [HTMLVideoElement, HTMLVideoElement] | null = reducedMotion
      ? null
      : [createHiddenVideo(), createHiddenVideo()];

    let activeIdx = 0;
    let transitioning = false;
    let rafId = 0;

    const safePlay = (v: HTMLVideoElement) => {
      v.playbackRate = PLAYBACK_RATE;
      const p = v.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Autoplay might be deferred until user gesture on some strict browsers
        });
      }
    };

    const handleFirstGesture = () => {
      if (!vids || reducedMotion || pausedRef.current) return;
      const active = vids[activeIdx];
      if (active.paused) {
        safePlay(active);
      }
    };

    if (vids) {
      safePlay(vids[0]);
      window.addEventListener('pointerdown', handleFirstGesture, { once: true, passive: true });
    }

    const renderLoop = () => {
      if (disposed) return;

      if (vids && !reducedMotion) {
        const active = vids[activeIdx];
        const twin = vids[1 - activeIdx];

        if (pausedRef.current) {
          if (!active.paused) active.pause();
          if (!twin.paused) twin.pause();
        } else if (active.paused && active.readyState >= 2 && !transitioning) {
          safePlay(active);
        }

        let weight = 0;
        if (active.readyState >= 2) {
          if (!pausedRef.current) {
            if (!transitioning && (active.currentTime >= LOOP_END || active.ended)) {
              transitioning = true;
              try {
                twin.currentTime = 0;
              } catch {
                // Ignore seek error before ready
              }
              safePlay(twin);
            }

            if (transitioning) {
              weight = Math.max(0, Math.min(1, twin.currentTime / CROSSFADE));
              if (twin.currentTime >= CROSSFADE || active.ended) {
                active.pause();
                try {
                  active.currentTime = 0;
                } catch {
                  // Ignore seek error
                }
                activeIdx = 1 - activeIdx;
                transitioning = false;
                weight = 0;
              }
            }
          }

          videoHasFrame = true;
          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);

          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, texA);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vids[activeIdx]);

          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, texB);
          if (weight > 0 && vids[1 - activeIdx].readyState >= 2) {
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vids[1 - activeIdx]);
          } else {
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vids[activeIdx]);
          }

          gl.uniform1f(uW, weight);
          gl.uniform2f(uCr, 0, 1);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        } else if (stillLoaded) {
          drawStill();
        }
      } else if (stillLoaded) {
        drawStill();
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', handleFirstGesture);
      if (vids) {
        vids.forEach((v) => {
          v.pause();
          v.src = '';
          v.remove();
        });
      }
      gl.deleteTexture(texA);
      gl.deleteTexture(texB);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        style={style}
        aria-label={ariaLabel}
      >
        <div className="h-[460px] w-[320px] rounded-full bg-gradient-to-b from-[#d66123]/40 via-[#df7c4b]/50 to-[#3e1a0e]/20 blur-2xl" />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={style}
      role="img"
      aria-label={ariaLabel}
    />
  );
};
