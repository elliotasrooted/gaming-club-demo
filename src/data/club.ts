import violet from '../assets/hall-violet.png'
import amber from '../assets/hall-amber.png'
import teal from '../assets/hall-teal.png'
import logo from '../assets/logo.png'

export { logo }
export const club = {
  name: 'Space Cyber Game Club',
  address: 'ул. Розыбакиева, 153а, Алматы',
  hours: 'Круглосуточно, 24/7',
  phone: '+7 702 641 92 77',
  tel: 'tel:+77026419277',
  wa: 'https://wa.me/77026419277',
  insta: 'https://instagram.com/spacecyberclub',
  instaHandle: '@spacecyberclub',
  gis: 'https://2gis.kz/almaty/firm/70000001060861219',
  route: 'https://2gis.kz/almaty/directions/points/%7C76.89178%2C43.220885%3B70000001060861219',
  rating: '4.8',
  reviews: 629,
  payments: ['Карта', 'Наличные', 'Перевод с карты', 'QR-код', 'Через банк'],
}
export const nav: [string, string][] = [
  ['about', 'О клубе'], ['zones', 'Зоны'], ['equipment', 'Оборудование'],
  ['pricing', 'Тарифы'], ['gallery', 'Галерея'], ['contacts', 'Контакты'],
]
export type SpecKey = 'cpu' | 'gpu' | 'ram' | 'monitor' | 'mouse' | 'keyboard' | 'audio'
export type Pack = { label: string; note: string; price: number; hot?: boolean }
export type Zone = { id: string; name: string; photo: string; color: string; specs: Record<SpecKey, string>; packs: Pack[] }

const packs = (h: number, a: number, b: number, m: number, d: number, n: number): Pack[] => [
  { label: '1 час', note: 'Почасовая игра', price: h },
  { label: '2 + 1', note: '2 часа + 1 в подарок', price: a, hot: true },
  { label: '3 + 2', note: '3 часа + 2 в подарок', price: b },
  { label: 'Утро', note: '08:00–13:00', price: m },
  { label: 'День', note: '09:00–18:00', price: d },
  { label: 'Ночь', note: '22:00–08:00', price: n },
]
const base = { cpu: 'Core i5 10400F', ram: '16 GB', mouse: 'Logitech G102', keyboard: 'Механическая', audio: 'USB Sound 7.1' }
// Фото к зонам подобраны предварительно — уточнить у клуба.
export const zones: Zone[] = [
  { id: 'standard', name: 'Стандарт', photo: teal, color: '#2DD4BF', packs: packs(700, 1400, 2100, 1600, 2500, 2500),
    specs: { ...base, gpu: 'RTX 3050 8 GB', monitor: 'Asus TUF Gaming 165 Hz' } },
  { id: 'comfort', name: 'Комфорт', photo: amber, color: '#F59E0B', packs: packs(1000, 2000, 3000, 2000, 3500, 3500),
    specs: { ...base, gpu: 'RTX 3060 12 GB', monitor: 'Asus TUF Gaming 280 Hz' } },
  { id: 'premium', name: 'Премиум', photo: violet, color: '#7C5CFF', packs: packs(1200, 2400, 3600, 2500, 4500, 4500),
    specs: { cpu: 'AMD 7800X3D', gpu: 'RTX 5060 Ti 16 GB', ram: 'DDR5 32 GB', monitor: 'Asus TUF Gaming 280 Hz', mouse: 'HyperX Haste', keyboard: 'Dark Project', audio: 'HyperX Cloud 2' } },
]
export const bonuses: [number, number][] = [[2000, 500], [3000, 1000], [5000, 2000], [7000, 3000], [10000, 5000]]
export const gallery = [
  { src: violet, alt: 'Зал с фиолетовой подсветкой' },
  { src: amber, alt: 'Зал с постером Dota 2 и вывеской Space' },
  { src: teal, alt: 'Зал с бирюзовой подсветкой' },
]
export const fmt = (n: number) => n.toLocaleString('ru-RU') + ' ₸'
