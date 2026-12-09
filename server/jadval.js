// Dars jadvali bilan ishlovchi funksiyalar
export const darslar = [
  { kun: 'Dushanba', juftlik: 1, fan: 'Veb tizimlari', xona: '304', kredit: 6 },
  { kun: 'Dushanba', juftlik: 2, fan: 'Bulutli texnologiyalar', xona: '215', kredit: 5 },
  { kun: 'Seshanba', juftlik: 1, fan: 'Ma’lumotlar bazasi', xona: '118', kredit: 5 },
  { kun: 'Chorshanba', juftlik: 3, fan: 'Operatsion tizimlar', xona: '402', kredit: 4 },
  { kun: 'Payshanba', juftlik: 2, fan: 'Veb tizimlari', xona: '304', kredit: 6 },
];

export function kunBoyicha(royxat, kun) {
  return royxat.filter((d) => d.kun === kun);
}

// Haftalik soat: har bir juftlik 80 daqiqa
export function haftalikSoat(royxat) {
  const JUFTLIK = 80; // daqiqa
  return (royxat.length * JUFTLIK) / 60;
}
