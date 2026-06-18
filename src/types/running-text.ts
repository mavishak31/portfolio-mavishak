// Daftar teks yang akan berjalan di running bar.
export const runningItems = [
  'App Development',
  'Website Development',
  'Pixel Perfect',
  'React Expert',
];

// Menggandakan item agar animasi marquee terlihat menyambung tanpa jeda.
export function createRepeatedRunningItems(items: string[]) {
  return [...items, ...items];
}
