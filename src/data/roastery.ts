import type { ImageMetadata } from 'astro';
import imgPackNatural250 from '../assets/img/pack-robusta-natural-250g.webp';

// 18 gambar varian HD konsisten (6 varian × 3 ukuran)
import varRobusta100 from '../assets/img/variants/robusta-100g.webp';
import varRobusta200 from '../assets/img/variants/robusta-200g.webp';
import varRobusta1kg from '../assets/img/variants/robusta-1kg.webp';
import varArabica100 from '../assets/img/variants/arabica-100g.webp';
import varArabica200 from '../assets/img/variants/arabica-200g.webp';
import varArabica1kg from '../assets/img/variants/arabica-1kg.webp';
import varLiberica100 from '../assets/img/variants/liberica-100g.webp';
import varLiberica200 from '../assets/img/variants/liberica-200g.webp';
import varLiberica1kg from '../assets/img/variants/liberica-1kg.webp';
import varLuwak100 from '../assets/img/variants/luwak-liar-100g.webp';
import varLuwak200 from '../assets/img/variants/luwak-liar-200g.webp';
import varLuwak1kg from '../assets/img/variants/luwak-liar-1kg.webp';
import varLanang100 from '../assets/img/variants/lanang-100g.webp';
import varLanang200 from '../assets/img/variants/lanang-200g.webp';
import varLanang1kg from '../assets/img/variants/lanang-1kg.webp';
import varWine100 from '../assets/img/variants/wine-100g.webp';
import varWine200 from '../assets/img/variants/wine-200g.webp';
import varWine1kg from '../assets/img/variants/wine-1kg.webp';

export type PackSizeKey = '100g' | '200g' | '1kg';

export interface VariantSizeOption {
  size: PackSizeKey;
  label: string;
  price: string;
  cups: string;
  image: ImageMetadata;
  imgAlt: string;
}

export interface CoffeeVariant {
  id: string;
  name: string;
  originTag: string;
  tastingNotes: string;
  brewMethods: string;
  roastProfile: string;
  composition: string;
  description: string;
  sizes: Record<PackSizeKey, VariantSizeOption>;
}

export interface ProductItem {
  id: string;
  name: string;
  shortName: string;
  weight: string;
  originTag: string;
  tastingNotes: string;
  brewMethods: string;
  roastProfile: string;
  composition: string;
  description: string;
  price: string;
  image: ImageMetadata;
  imgAlt: string;
}

export interface MenuItem {
  name: string;
  detail: string;
  price: string;
}

export interface HoursRow {
  days: string;
  time: string;
}

export const SITE = {
  name: 'Blazak Coffee',
  tagline: 'Kopi Kalibaru, sangrai mingguan',
  whatsappNumber: '6282331762352',
  whatsappDisplay: '+62 823-3176-2352',
  ctaLabel: 'Pesan biji kopi',
  address: 'Blazak Coffee Roastery, Kalibaru, Banyuwangi, Jawa Timur',
  shortAddress: 'Kalibaru, Banyuwangi',
} as const;

export function buildWhatsAppUrl(
  message = 'Halo Blazak Coffee, saya ingin memesan biji kopi.',
): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const GRIND_OPTIONS = [
  'Biji utuh',
  'Giling medium (V60)',
  'Giling halus (Tubruk)',
] as const;

export const PACK_SIZES: PackSizeKey[] = ['100g', '200g', '1kg'];

export const SIZE_YIELD: Record<PackSizeKey, string> = {
  '100g': '≈ 10–12 cangkir',
  '200g': '≈ 20–24 cangkir',
  '1kg': '≈ 100–120 cangkir',
};

export const HERO_PRODUCT: ProductItem = {
  id: 'natural-250',
  name: 'Robusta Natural',
  shortName: 'Natural 250g',
  weight: '250g',
  originTag: 'KALIBARU · BANYUWANGI',
  tastingNotes: 'Cokelat hitam, kacang panggang, manis lembut',
  brewMethods: 'Tubruk · Kopi Susu · Espresso',
  roastProfile: 'Medium-Dark · Sangrai mingguan',
  composition: '100% Kopi Robusta Kalibaru',
  description: 'Dijemur utuh bersama kulit ceri di bawah matahari untuk karakter bodi mantap dan akhir rasa cokelat hitam.',
  price: 'Rp 65.000',
  image: imgPackNatural250,
  imgAlt: 'Kemasan pouch krem Blazak Coffee Robusta Natural 250g dengan label cokelat sienna',
};

export const FEATURED_KRAFT_PRODUCT: ProductItem = {
  id: 'wine-1kg',
  name: 'Wine',
  shortName: 'Wine 1kg',
  weight: '1kg',
  originTag: 'KALIBARU · BANYUWANGI',
  tastingNotes: 'Beri matang, manis buah bersih, bodi tebal',
  brewMethods: 'Tubruk · V60 · Espresso',
  roastProfile: 'Medium · Sangrai mingguan',
  composition: '100% Kopi Proses Wine Kalibaru',
  description: 'Kemasan 1kg berdesain botani konsisten untuk stok seduh harian maupun kebutuhan kedai kopi.',
  price: 'Rp 410.000',
  image: varWine1kg,
  imgAlt: 'Kemasan pouch krem Blazak Coffee varian Wine ukuran 1kg dengan ilustrasi botani sepia',
};

export const COFFEE_VARIANTS: CoffeeVariant[] = [
  {
    id: 'arabica',
    name: 'Arabica',
    originTag: 'KALIBARU · BANYUWANGI',
    tastingNotes: 'Aroma floral, jeruk manis, akhir rasa bersih',
    brewMethods: 'V60 · Kalita · Aeropress',
    roastProfile: 'Medium · Sangrai mingguan',
    composition: '100% Kopi Arabica Pilihan',
    description: 'Karakter asam seimbang dan aroma buah ringan, cocok dinikmati sebagai seduhan hitam manual.',
    sizes: {
      '100g': {
        size: '100g',
        label: '100g',
        price: 'Rp 45.000',
        cups: SIZE_YIELD['100g'],
        image: varArabica100,
        imgAlt: 'Kemasan Blazak Coffee varian Arabica ukuran 100g dengan ilustrasi botani sepia',
      },
      '200g': {
        size: '200g',
        label: '200g',
        price: 'Rp 82.000',
        cups: SIZE_YIELD['200g'],
        image: varArabica200,
        imgAlt: 'Kemasan Blazak Coffee varian Arabica ukuran 200g dengan ilustrasi botani sepia',
      },
      '1kg': {
        size: '1kg',
        label: '1kg',
        price: 'Rp 360.000',
        cups: SIZE_YIELD['1kg'],
        image: varArabica1kg,
        imgAlt: 'Kemasan Blazak Coffee varian Arabica ukuran 1kg dengan ilustrasi botani sepia',
      },
    },
  },
  {
    id: 'robusta',
    name: 'Robusta',
    originTag: 'KALIBARU · BANYUWANGI',
    tastingNotes: 'Cokelat hitam, kacang panggang, bodi mantap',
    brewMethods: 'Tubruk · Kopi Susu · Espresso',
    roastProfile: 'Medium-Dark · Sangrai mingguan',
    composition: '100% Kopi Robusta Kalibaru',
    description: 'Pilihan utama dari kebun Kalibaru dengan krem tebal dan rasa hangat klasik.',
    sizes: {
      '100g': {
        size: '100g',
        label: '100g',
        price: 'Rp 32.000',
        cups: SIZE_YIELD['100g'],
        image: varRobusta100,
        imgAlt: 'Kemasan Blazak Coffee varian Robusta ukuran 100g dengan ilustrasi botani sepia',
      },
      '200g': {
        size: '200g',
        label: '200g',
        price: 'Rp 58.000',
        cups: SIZE_YIELD['200g'],
        image: varRobusta200,
        imgAlt: 'Kemasan Blazak Coffee varian Robusta ukuran 200g dengan ilustrasi botani sepia',
      },
      '1kg': {
        size: '1kg',
        label: '1kg',
        price: 'Rp 235.000',
        cups: SIZE_YIELD['1kg'],
        image: varRobusta1kg,
        imgAlt: 'Kemasan Blazak Coffee varian Robusta ukuran 1kg dengan ilustrasi botani sepia',
      },
    },
  },
  {
    id: 'liberica',
    name: 'Liberica',
    originTag: 'KALIBARU · BANYUWANGI',
    tastingNotes: 'Aroma nangka matang, rempah kayu, manis tebal',
    brewMethods: 'Tubruk · French Press · V60',
    roastProfile: 'Medium · Sangrai mingguan',
    composition: '100% Kopi Liberica Pilihan',
    description: 'Biji berukuran besar dengan aroma khas buah tropis dan bodi lembut yang unik.',
    sizes: {
      '100g': {
        size: '100g',
        label: '100g',
        price: 'Rp 48.000',
        cups: SIZE_YIELD['100g'],
        image: varLiberica100,
        imgAlt: 'Kemasan Blazak Coffee varian Liberica ukuran 100g dengan ilustrasi botani sepia',
      },
      '200g': {
        size: '200g',
        label: '200g',
        price: 'Rp 88.000',
        cups: SIZE_YIELD['200g'],
        image: varLiberica200,
        imgAlt: 'Kemasan Blazak Coffee varian Liberica ukuran 200g dengan ilustrasi botani sepia',
      },
      '1kg': {
        size: '1kg',
        label: '1kg',
        price: 'Rp 385.000',
        cups: SIZE_YIELD['1kg'],
        image: varLiberica1kg,
        imgAlt: 'Kemasan Blazak Coffee varian Liberica ukuran 1kg dengan ilustrasi botani sepia',
      },
    },
  },
  {
    id: 'luwak-liar',
    name: 'Luwak Liar',
    originTag: 'KALIBARU · BANYUWANGI',
    tastingNotes: 'Halus rendah pahit, karamel, cokelat susu',
    brewMethods: 'V60 · Tubruk · Syphon',
    roastProfile: 'Medium · Jumlah terbatas',
    composition: '100% Biji Kopi Luwak Liar Pilihan',
    description: 'Kopi luwak liar dari seleksi alami dengan karakter lembut, bersih, dan aroma panjang.',
    sizes: {
      '100g': {
        size: '100g',
        label: '100g',
        price: 'Rp 145.000',
        cups: SIZE_YIELD['100g'],
        image: varLuwak100,
        imgAlt: 'Kemasan Blazak Coffee varian Luwak Liar ukuran 100g dengan ilustrasi botani sepia',
      },
      '200g': {
        size: '200g',
        label: '200g',
        price: 'Rp 275.000',
        cups: SIZE_YIELD['200g'],
        image: varLuwak200,
        imgAlt: 'Kemasan Blazak Coffee varian Luwak Liar ukuran 200g dengan ilustrasi botani sepia',
      },
      '1kg': {
        size: '1kg',
        label: '1kg',
        price: 'Rp 1.250.000',
        cups: SIZE_YIELD['1kg'],
        image: varLuwak1kg,
        imgAlt: 'Kemasan Blazak Coffee varian Luwak Liar ukuran 1kg dengan ilustrasi botani sepia',
      },
    },
  },
  {
    id: 'lanang',
    name: 'Lanang',
    originTag: 'KALIBARU · BANYUWANGI',
    tastingNotes: 'Intens, rempah hangat, manis karamel pekat',
    brewMethods: 'Tubruk · Moka Pot · Espresso',
    roastProfile: 'Medium-Dark · Sangrai mingguan',
    composition: '100% Kopi Lanang (Peaberry)',
    description: 'Seleksi biji tunggal bulat (peaberry) yang disangrai merata untuk rasa padat dan aroma kuat.',
    sizes: {
      '100g': {
        size: '100g',
        label: '100g',
        price: 'Rp 46.000',
        cups: SIZE_YIELD['100g'],
        image: varLanang100,
        imgAlt: 'Kemasan Blazak Coffee varian Lanang ukuran 100g dengan ilustrasi botani sepia',
      },
      '200g': {
        size: '200g',
        label: '200g',
        price: 'Rp 85.000',
        cups: SIZE_YIELD['200g'],
        image: varLanang200,
        imgAlt: 'Kemasan Blazak Coffee varian Lanang ukuran 200g dengan ilustrasi botani sepia',
      },
      '1kg': {
        size: '1kg',
        label: '1kg',
        price: 'Rp 370.000',
        cups: SIZE_YIELD['1kg'],
        image: varLanang1kg,
        imgAlt: 'Kemasan Blazak Coffee varian Lanang ukuran 1kg dengan ilustrasi botani sepia',
      },
    },
  },
  {
    id: 'wine',
    name: 'Wine',
    originTag: 'KALIBARU · BANYUWANGI',
    tastingNotes: 'Beri matang, manis buah bersih, bodi tebal',
    brewMethods: 'Tubruk · V60 · Espresso',
    roastProfile: 'Medium · Sangrai mingguan',
    composition: '100% Kopi Proses Wine Kalibaru',
    description: 'Fermentasi tertutup ceri merah utuh menghasilkan aroma dan manis buah beri yang jernih.',
    sizes: {
      '100g': {
        size: '100g',
        label: '100g',
        price: 'Rp 52.000',
        cups: SIZE_YIELD['100g'],
        image: varWine100,
        imgAlt: 'Kemasan Blazak Coffee varian Wine ukuran 100g dengan ilustrasi botani sepia',
      },
      '200g': {
        size: '200g',
        label: '200g',
        price: 'Rp 95.000',
        cups: SIZE_YIELD['200g'],
        image: varWine200,
        imgAlt: 'Kemasan Blazak Coffee varian Wine ukuran 200g dengan ilustrasi botani sepia',
      },
      '1kg': {
        size: '1kg',
        label: '1kg',
        price: 'Rp 410.000',
        cups: SIZE_YIELD['1kg'],
        image: varWine1kg,
        imgAlt: 'Kemasan Blazak Coffee varian Wine ukuran 1kg dengan ilustrasi botani sepia',
      },
    },
  },
];

// Dipakai oleh schema.org OfferCatalog di src/pages/index.astro
export const PRODUCTS: ProductItem[] = COFFEE_VARIANTS.map((v) => ({
  id: `${v.id}-200g`,
  name: v.name,
  shortName: `${v.name} 200g`,
  weight: '200g',
  originTag: v.originTag,
  tastingNotes: v.tastingNotes,
  brewMethods: v.brewMethods,
  roastProfile: v.roastProfile,
  composition: v.composition,
  description: v.description,
  price: v.sizes['200g'].price,
  image: v.sizes['200g'].image,
  imgAlt: v.sizes['200g'].imgAlt,
}));

export const OPENING_HOURS: HoursRow[] = [
  { days: 'Senin sampai Sabtu', time: '08.00 – 17.00 WIB' },
  { days: 'Minggu', time: '09.00 – 15.00 WIB' },
];

export const ROAST_BEANS: MenuItem[] = [
  {
    name: 'Robusta Honey 250g',
    detail: 'Manis karamel, sangrai medium-dark',
    price: 'Rp 72.000',
  },
  {
    name: 'Wine 1kg (Kedai)',
    detail: 'Kemasan 1kg untuk kafe & kedai',
    price: 'Rp 410.000',
  },
  {
    name: 'Drip Bag Robusta Wine',
    detail: 'Isi 5 kantong seduh praktis',
    price: 'Rp 45.000',
  },
  {
    name: 'Paket Cicip 3 × 100g',
    detail: 'Robusta, Arabica, dan Wine dalam satu kotak',
    price: 'Rp 115.000',
  },
];

export const BREW_MENU: MenuItem[] = [
  {
    name: 'Tubruk Robusta Wine',
    detail: 'Giling halus, seduh panas langsung',
    price: 'Rp 18.000',
  },
  {
    name: 'V60 Kalibaru',
    detail: 'Seduh tuang bersih, rasa buah matang',
    price: 'Rp 22.000',
  },
  {
    name: 'Kopi Susu Gula Aren',
    detail: 'Ekstrak robusta house blend dingin',
    price: 'Rp 24.000',
  },
  {
    name: 'Cicip Sangrai',
    detail: 'Tiga profil sangrai langsung di meja',
    price: 'Rp 35.000',
  },
];
