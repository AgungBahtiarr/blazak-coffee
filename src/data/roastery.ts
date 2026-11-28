import type { ImageMetadata } from 'astro';
import imgBaristaTamp from '../assets/img/photo-m187311853-1200.webp';
import imgEspressoExtract from '../assets/img/photo-m61713028.webp';
import imgCoffeeTray from '../assets/img/photo-m189498721.webp';
// Ganti dengan foto studio kemasan final Blazak Coffee bila sudah tersedia
import imgProductWine250 from '../assets/img/product-robusta-wine-250g.jpg';
import imgProductWine500 from '../assets/img/product-robusta-wine-500g.jpg';
import imgProductNatural250 from '../assets/img/product-robusta-natural-250g.jpg';

export interface NavCard {
  href: string;
  image: ImageMetadata;
  imgAlt: string;
  title: string;
  subtitle: string;
}

export interface ProductItem {
  name: string;
  weight: string;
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
  tagline: 'Roastery kopi di Kalibaru, Banyuwangi',
  whatsappNumber: '6282331762352',
  whatsappDisplay: '+62 823-3176-2352',
  ctaLabel: 'Pesan Biji Kopi',
  address: 'Blazak Coffee Roastery, Kalibaru, Banyuwangi',
  shortAddress: 'Kalibaru, Banyuwangi',
} as const;

export function buildWhatsAppUrl(
  message = 'Halo Blazak Coffee, saya ingin memesan biji kopi.',
): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_CARDS: NavCard[] = [
  {
    href: '/#products',
    image: imgBaristaTamp,
    imgAlt: 'Tangan barista memadatkan bubuk kopi di portafilter',
    title: 'Robusta Proses Wine',
    subtitle: 'Fermentasi ceri utuh dengan rasa beri manis',
  },
  {
    href: '/#beans',
    image: imgEspressoExtract,
    imgAlt: 'Ekstraksi espresso dari mesin kopi',
    title: 'Seduhan di Roastery',
    subtitle: 'Tubruk, seduh tuang V60, dan kopi susu',
  },
  {
    href: '/#visit',
    image: imgCoffeeTray,
    imgAlt: 'Nampan berisi cangkir kopi di meja kayu',
    title: 'Cicip Sangrai',
    subtitle: 'Kunjungi meja cicip di Kalibaru',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    name: 'Robusta Wine 250g',
    weight: '250g · Biji utuh atau giling',
    description: 'Fermentasi ceri utuh dari kebun Kalibaru dengan karakter manis buah beri.',
    price: 'Rp 85.000',
    image: imgProductWine250,
    imgAlt: 'Kemasan kopi Blazak Coffee Robusta Wine 250g',
  },
  {
    name: 'Robusta Wine 500g',
    weight: '500g · Kemasan katup satu arah',
    description: 'Pilihan stok harian untuk seduh tubruk, V60, maupun campuran espresso.',
    price: 'Rp 160.000',
    image: imgProductWine500,
    imgAlt: 'Kemasan kopi Blazak Coffee Robusta Wine 500g',
  },
  {
    name: 'Robusta Natural 250g',
    weight: '250g · Biji utuh atau giling',
    description: 'Jemur utuh di bawah matahari dengan bodi tebal dan sentuhan cokelat hitam.',
    price: 'Rp 65.000',
    image: imgProductNatural250,
    imgAlt: 'Kemasan kopi Blazak Coffee Robusta Natural 250g',
  },
];

export const OPENING_HOURS: HoursRow[] = [
  { days: 'Senin sampai Sabtu', time: '08.00 – 17.00' },
  { days: 'Minggu', time: '09.00 – 15.00' },
];

export const ROAST_BEANS: MenuItem[] = [
  {
    name: 'Robusta Honey 250g',
    detail: 'Manis karamel, sangrai medium-dark',
    price: 'Rp 72.000',
  },
  {
    name: 'Robusta Wine 1kg (Kedai)',
    detail: 'Kemasan grosir untuk kafe & kedai',
    price: 'Rp 295.000',
  },
  {
    name: 'Drip Bag Robusta Wine',
    detail: 'Isi 5 kantong seduh praktis',
    price: 'Rp 45.000',
  },
  {
    name: 'Paket Cicip 3 × 100g',
    detail: 'Wine, Natural, dan Honey dalam satu kotak',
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
