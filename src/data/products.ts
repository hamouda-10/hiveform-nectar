import productSidr from '../assets/images/product_sidr_honey_1797265602946.jpg';
import productClover from '../assets/images/product_clover_nectar_1797265603248.jpg';
import productBlackSeed from '../assets/images/product_blackseed_honey_1797265603496.jpg';
import productHoneycomb from '../assets/images/product_honeycomb_frame_1797265604155.jpg';
import productRoyalJelly from '../assets/images/product_royal_jelly_1797265606319.jpg';
import productTastingSet from '../assets/images/product_tasting_set_1797265607727.jpg';
import { Governorate, PaymentMethodInfo, Product } from '../types';

export const FREE_SHIPPING_THRESHOLD = 1500;

export const PROMO_CODES: Record<string, { percent: number; label: string }> = {
  NECTAR10: { percent: 10, label: 'خصم 10% بمناسبة قطفة الموسم' },
  HIVE15: { percent: 15, label: 'خصم 15% على طلبك الأول' },
};

export const PRODUCTS: Product[] = [
  {
    id: 'sidr-mountain',
    code: '01',
    name: 'عسل السدر الجبلي الفاخر',
    subtitle: 'قطفة برية مركزة · غير مبستر',
    category: 'monofloral',
    categoryLabel: 'عسل أحادي الزهرة',
    origin: 'وديان سيناء والبحر الأحمر',
    harvestSeason: 'أكتوبر — نوفمبر',
    image: productSidr,
    imageAlt: 'عبوة زجاجية أنيقة من عسل السدر الجبلي الداكن مع غطاء كروم مصقول',
    shortDesc: 'كثافة عنبرية عالية بعبق الأخشاب الدافئة والتمر المجفف، مفحوص معملياً وخالٍ تماماً من السكر المضاف.',
    fullDesc:
      'يُجمع عسل السدر الجبلي في موسم قصير من العام حين تزهر أشجار السدر المعمرة في الوديان الجبلية البعيدة عن التلوث. يتميز بقوامه الثقيل المتماسك ونكهته العميقة التي تمزج بين الكراميل الطبيعي ونفحات التوابل الخفيفة، ويُعبأ على البارد داخل زجاج مختبري يحافظ على إنزيماته الحية.',
    flavorNotes: ['عنبر دافئ', 'تمر مجفف', 'خشب الأرز'],
    labSpecs: {
      moisture: '15.8%',
      purity: '99.4% حبوب لقاح سدر',
      colorGrade: 'عنبر داكن (88 مم)',
    },
    tag: 'الأكثر مبيعاً',
    popularScore: 99,
    variants: [
      { id: 'sidr-250', label: '250 جم', weightGrams: 250, priceEGP: 690, inStock: true },
      { id: 'sidr-500', label: '500 جم', weightGrams: 500, priceEGP: 1290, inStock: true },
      { id: 'sidr-1000', label: '1 كجم', weightGrams: 1000, priceEGP: 2450, inStock: true },
    ],
  },
  {
    id: 'clover-nectar',
    code: '02',
    name: 'رحيق البرسيم المصري النقي',
    subtitle: 'لون ذهبي صافٍ · ناعم ومتوازن',
    category: 'monofloral',
    categoryLabel: 'عسل أحادي الزهرة',
    origin: 'مزارع الدلتا والمنيا',
    harvestSeason: 'مايو — يونيو',
    image: productClover,
    imageAlt: 'برطمان زجاجي شفاف يحتوي على عسل البرسيم الذهبي الصافي بجوار أزهار البرسيم',
    shortDesc: 'رحيق يومي رقيق بلون الشمس الذهبية وطعم زهري هادئ يناسب التحلية اليومية وجميع أفراد الأسرة.',
    fullDesc:
      'يُقطف من حقول البرسيم المزهرة في أواخر الربيع حيث تتسم التربة المصرية بالخصوبة العالية. قوامه سلس ونكهته العطرية لطيفة دون حدة، ما يجعله الخيار الأول للتحلية الطبيعية مع المشروبات الدافئة والزبادي والمخبوزات الريفية.',
    flavorNotes: ['زهرة الربيع', 'فانيليا خفيفة', 'عشب ندي'],
    labSpecs: {
      moisture: '17.2%',
      purity: '96.8% رحيق برسيم',
      colorGrade: 'ذهبي فاتح (38 مم)',
    },
    popularScore: 94,
    variants: [
      { id: 'clover-250', label: '250 جم', weightGrams: 250, priceEGP: 240, inStock: true },
      { id: 'clover-500', label: '500 جم', weightGrams: 500, priceEGP: 440, inStock: true },
      { id: 'clover-1000', label: '1 كجم', weightGrams: 1000, priceEGP: 820, inStock: true },
    ],
  },
  {
    id: 'blackseed-honey',
    code: '03',
    name: 'عسل حبة البركة الأصيل',
    subtitle: 'رحيق طبي داكن · غني بمضادات الأكسدة',
    category: 'monofloral',
    categoryLabel: 'عسل أحادي الزهرة',
    origin: 'الواحات البحرية والصعيد',
    harvestSeason: 'مارس — أبريل',
    image: productBlackSeed,
    imageAlt: 'عبوة زجاجية داكنة لعسل حبة البركة بجانب بذور الحبة السوداء',
    shortDesc: 'تركيبة عطرية قوية من زهور حبة البركة البرية لدعم المناعة الطبيعية بطعم دافئ متوازن.',
    fullDesc:
      'تتغذى الخلايا على أزهار حبة البركة في قلب الواحات المصرية خلال الربيع المبكر. النتيجة عسل بلون الماهوجني العميق ونكهة مميزة تجمع بين الحلاوة المتزنة واللدغة العشبية الهادئة الغنية بمركبات الثيموكينون الطبيعية.',
    flavorNotes: ['كمون حلو', 'كراميل داكن', 'أعشاب برية'],
    labSpecs: {
      moisture: '16.1%',
      purity: '98.2% زهرة حبة البركة',
      colorGrade: 'عنبر كستنائي (102 مم)',
    },
    tag: 'قطفة محدودة',
    popularScore: 92,
    variants: [
      { id: 'black-250', label: '250 جم', weightGrams: 250, priceEGP: 360, inStock: true },
      { id: 'black-500', label: '500 جم', weightGrams: 500, priceEGP: 670, inStock: true },
      { id: 'black-1000', label: '1 كجم', weightGrams: 1000, priceEGP: 1280, inStock: true },
    ],
  },
  {
    id: 'raw-honeycomb',
    code: '04',
    name: 'شمع العسل الخام بالرحيق',
    subtitle: 'مقطوع يدوياً من الإطار · غير مصفى',
    category: 'hive',
    categoryLabel: 'منتجات الخلية',
    origin: 'مناحل الفيوم الطبيعية',
    harvestSeason: 'يونيو — يوليو',
    image: productHoneycomb,
    imageAlt: 'قرص شمع عسل طبيعي ذهبي لامع مليء بالرحيق داخل طبق زجاجي',
    shortDesc: 'خلايا سداسية كاملة مختومة بطبقة الشمع الأبيض كما صاغها النحل تماماً دون أي تدخل حراري.',
    fullDesc:
      'تُقطع ألواح الشمع بعناية فائقة فور إغلاق النحل للعيون السداسية، وتوضع مباشرة في عبوات عرض زجاجية تحافظ على شكلها البلوري. يمكنك مضغ الشمع الطبيعي والاستمتاع بانفجار الرحيق النقي وحبوب اللقاح والعكبر الدقيق في كل لقمة.',
    flavorNotes: ['شهد نقي', 'شمع دافئ', 'حمضيات رقيقة'],
    labSpecs: {
      moisture: '16.5%',
      purity: '100% خام غير مصفى',
      colorGrade: 'ذهبي عنبري (54 مم)',
    },
    popularScore: 89,
    variants: [
      { id: 'comb-250', label: '250 جم', weightGrams: 250, priceEGP: 390, inStock: true },
      { id: 'comb-500', label: '500 جم', weightGrams: 500, priceEGP: 740, inStock: true },
      { id: 'comb-1000', label: '1 كجم', weightGrams: 1000, priceEGP: 1420, inStock: true },
    ],
  },
  {
    id: 'royal-jelly',
    code: '05',
    name: 'غذاء ملكات النحل المركّز',
    subtitle: 'خلاصة بيولوجية طازجة · تبريد محفوظ',
    category: 'hive',
    categoryLabel: 'منتجات الخلية',
    origin: 'مختبر هايف فورم · القليوبية',
    harvestSeason: 'إنتاج أسبوعي طازج',
    image: productRoyalJelly,
    imageAlt: 'عبوة زجاجية مخملية داكنة تحتوي على غذاء ملكات النحل الكريمي مع ملعقة دقيقة',
    shortDesc: 'إفراز ملكي نقي بقوام مخملي ناعم محفوظ في زجاج عنبري معتم للحفاظ على كامل فعاليته الحيوية.',
    fullDesc:
      'يُحصد غذاء ملكات النحل في ساعات الصباح الأولى ويُبرد فوراً بدرجة 4 مئوية قبل تعبئته داخل زجاج عنبري معتم يحميه من الضوء. يُعد من أكثر عناصر الخلية تركيزاً بالبروتينات والأحماض الدهنية الفريدة الداعمة للنشاط والحيوية اليومية.',
    flavorNotes: ['كريمي ناعم', 'حموضة منعشة', 'أثر زهري'],
    labSpecs: {
      moisture: '64.0% طبيعي',
      purity: '100% نقي دون خلط',
      colorGrade: 'عاجي لؤلؤي',
    },
    tag: 'حفظ مبرد',
    popularScore: 86,
    variants: [
      { id: 'rj-30', label: '30 جم', weightGrams: 30, priceEGP: 480, inStock: true },
      { id: 'rj-60', label: '60 جم', weightGrams: 60, priceEGP: 890, inStock: true },
      { id: 'rj-120', label: '120 جم', weightGrams: 120, priceEGP: 1690, inStock: true },
    ],
  },
  {
    id: 'tasting-set',
    code: '06',
    name: 'مجموعة تذوق الرحيق الثلاثية',
    subtitle: 'صندوق إهداء فاخر · ثلاث درجات لونية',
    category: 'sets',
    categoryLabel: 'مجموعات التذوق',
    origin: 'إصدار مختبر هايف فورم',
    harvestSeason: 'تشكيلة الموسم الكاملة',
    image: productTastingSet,
    imageAlt: 'صندوق إهداء فاخر بلون الشوكولاتة الداكنة يضم ثلاث برطمانات عسل متدرجة الألوان',
    shortDesc: 'رحلة تذوق بصرية وحسية في صندوق كتان داكن يجمع عسل البرسيم الذهبي والسدر العنبري وحبة البركة.',
    fullDesc:
      'صُممت هذه المجموعة خصيصاً لعشاق التفاصيل والهدايا الراقية في المناسبات الخاصة. يحتوي الصندوق المغطى بالكتان البني الداكن على ثلاث عبوات زجاجية بحجم 150 جم لكل منها: عسل البرسيم الصافي، عسل السدر الجبلي، وعسل حبة البركة، مع بطاقة مختبرية توثق منشأ كل قطفة.',
    flavorNotes: ['تدرج زهري', 'عنبر مركز', 'نهاية دافئة'],
    labSpecs: {
      moisture: '15.8% – 17.2%',
      purity: 'مفحوص لكل دفعة',
      colorGrade: 'ثلاث درجات كاملة',
    },
    tag: 'إهداء فاخر',
    popularScore: 96,
    variants: [
      { id: 'set-450', label: '3 × 150 جم', weightGrams: 450, priceEGP: 1180, inStock: true },
      { id: 'set-750', label: '3 × 250 جم', weightGrams: 750, priceEGP: 1850, inStock: true },
    ],
  },
];

export const GOVERNORATES: Governorate[] = [
  { id: 'cairo', name: 'القاهرة', shippingFee: 55, etaDays: 'خلال 24 ساعة' },
  { id: 'giza', name: 'الجيزة', shippingFee: 55, etaDays: 'خلال 24 ساعة' },
  { id: 'alex', name: 'الإسكندرية', shippingFee: 65, etaDays: '1 – 2 يوم عمل' },
  { id: 'delta', name: 'محافظات الدلتا (المنصورة، طنطا، الزقازيق...)', shippingFee: 70, etaDays: '2 يوم عمل' },
  { id: 'canal', name: 'مدن القناة (الإسماعيلية، بورسعيد، السويس)', shippingFee: 70, etaDays: '2 يوم عمل' },
  { id: 'upper', name: 'محافظات الصعيد (المنيا، أسيوط، قنا، أسوان...)', shippingFee: 85, etaDays: '2 – 4 أيام عمل' },
  { id: 'coast', name: 'البحر الأحمر وسيناء ومطروح', shippingFee: 95, etaDays: '3 – 4 أيام عمل' },
];

export const PAYMENT_METHODS: PaymentMethodInfo[] = [
  {
    id: 'cod',
    label: 'الدفع عند الاستلام',
    subtitle: 'نقداً أو بماكينة البطاقة مع إمكانية معاينة الطلب',
    extraFee: 15,
    instructions: 'تُضاف رسوم تحصيل بسيطة (15 ج.م) وتُلغى تلقائياً للطلبات فوق 1,500 ج.م.',
  },
  {
    id: 'instapay',
    label: 'إنستاباي (InstaPay)',
    subtitle: 'تحويل بنكي فوري بدون أي رسوم إضافية',
    extraFee: 0,
    instructions: 'حوّل المبلغ إلى عنوان الدفع الرسمي أدناه ثم أدخل رقم المرجع أو اسم المحول لتأكيد الطلب فوراً.',
  },
  {
    id: 'wallet',
    label: 'محفظة إلكترونية (فودافون كاش)',
    subtitle: 'فودافون كاش · أورانج كاش · اتصالات كاش · WE Pay',
    extraFee: 0,
    instructions: 'حوّل قيمة الطلب إلى رقم المحفظة الرسمي ثم اكتب رقم الهاتف الذي قمت بالتحويل منه.',
  },
  {
    id: 'card',
    label: 'بطاقة بنكية (ميزة / فيزا / ماستركارد)',
    subtitle: 'دفع إلكتروني مشفر وآمن بالجنيه المصري',
    extraFee: 0,
    instructions: 'ندعم جميع بطاقات البنوك المصرية بما فيها بطاقات ميزة والبطاقات المدفوعة مقدماً.',
  },
  {
    id: 'fawry',
    label: 'فوري باي (Fawry Pay)',
    subtitle: 'ادفع نقداً عبر أقرب ماكينة فوري خلال 24 ساعة',
    extraFee: 0,
    instructions: 'سيتم إصدار كود دفع فوري خاص بطلبك، وبمجرد السداد يُشحن طلبك مباشرة.',
  },
];

export function formatEGP(amount: number): string {
  return `${amount.toLocaleString('en-US')} ج.م`;
}

export function getCartTotals(
  items: { productId: string; variantId: string; quantity: number }[],
  promoCode: string | null,
  governorateId: string,
  paymentMethod: PaymentMethodInfo['id']
) {
  let subtotal = 0;
  for (const item of items) {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    const variant = product?.variants.find((v) => v.id === item.variantId);
    if (variant) {
      subtotal += variant.priceEGP * item.quantity;
    }
  }

  const promo = promoCode ? PROMO_CODES[promoCode.toUpperCase()] : undefined;
  const discount = promo ? Math.round((subtotal * promo.percent) / 100) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);

  const gov = GOVERNORATES.find((g) => g.id === governorateId) ?? GOVERNORATES[0];
  const qualifiesFreeShipping = afterDiscount >= FREE_SHIPPING_THRESHOLD;
  const shippingFee = subtotal === 0 ? 0 : qualifiesFreeShipping ? 0 : gov.shippingFee;

  const pm = PAYMENT_METHODS.find((m) => m.id === paymentMethod) ?? PAYMENT_METHODS[0];
  const paymentFee =
    subtotal === 0 ? 0 : paymentMethod === 'cod' && qualifiesFreeShipping ? 0 : pm.extraFee;

  const total = afterDiscount + shippingFee + paymentFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);

  return {
    subtotal,
    discount,
    promoLabel: promo?.label ?? null,
    afterDiscount,
    shippingFee,
    paymentFee,
    total,
    qualifiesFreeShipping,
    remainingForFreeShipping,
    gov,
    paymentMethodInfo: pm,
  };
}
