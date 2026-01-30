
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Pro-Elite Technical Polo',
    price: '€85.00',
    color: 'Deep Navy / Cloud White',
    category: 'Tops',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqzBqWTwpqJzEOWnH4E2eA3GH9h_h0laY1GvuoB4Hre0EDfN3zTokFEHFrpqngbuh3Uz5Y0K3BMpkz9RG3eFhf6O-R6W1g8_bsfpiArbSZb12kucwEZ6iP2HyFS3Rmw_ddQNn-V9CEVE-9pCKskze2G98BksEu6h3v7Z_bCgNG6jrgiqBpsvIKx31XdEBw7uff-24BgRtxdDoMBQE1PY2OJPiUC8PKQREZ3bNUKkZzuf5hGvDWqW8T_Nr3xMayk3dnWO1u4W8x5up4',
    isTechnical: true
  },
  {
    id: '2',
    name: 'Performance Court Shorts',
    price: '€65.00',
    color: 'Gunmetal Gray',
    category: 'Shorts',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3XO_pYZ6y-hEeWh_wY3_0Qe0dHnBr8P1AHT6Wyb--fHXHQj1WMw6sHAHV69jjgJkr36NIOUh2raI616J99zJjH5kBLDCJkS5dlaCVbqVSSOjvgAgS5AA4vs5vv2M77eMRfvE8WZwrFHuw9IiIx_yuAbIQ7hcPTQU7NrnzyM8pejeS7IZDVSWkJNcFEND2UZW1c2kOhnvi2LfhL-NJ4umT_trM7CKwTNEjCjB6aqOpmuGitwSRWxoj9Xfsn2Vd9Mzwwk47XJaXKXJk'
  },
  {
    id: '3',
    name: 'Hybrid Warm-up Jacket',
    price: '€145.00',
    color: 'Azure Blue',
    category: 'Jackets',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOYgW98Yw87rb8GoJlMkYo-z4GtW_5BygM2RTxFPH_rfQOEsLMTFNb4QIo87XLixYdZJDmM1hDnOWz55_bb3-8nvYfHTMFJUmrp4tYUWnIXr1uI9e_N9X_lwSE4Yr0ffvIldQiQ5E8iEzjC-MvINmMZJajx61Sr1JRAGCF_eyRiQwXADjeO6CWw_LUOBx4VjcGc5LR0l1bM40xciG0uluzjqSJxN2Y10Zue4froUDBDgnf1jf9ov7b9XL-6sAnGvErwdOEYq8_Zh-T',
    isLimited: true
  },
  {
    id: '4',
    name: 'Stretch Club Trousers',
    price: '€120.00',
    color: 'Obsidian Black',
    category: 'Trousers',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmscGyOgc1WAKDn396jVdjyKwHtKIaSLrEnbczjlVMxhADJMrTULBI82QgUP-TshfoOt22M8sQgfvGb0mxkJin3slJesLiHEMQvvwJd1fe6crn9izIMimImrBm3lm-w42RacwAVDxi8wPuJ7lTvKfhZ8rme3feFIhphZtYh0m8eCOQNET-DZAQrnbjO3aFDY21Z0XiknXkVzhGc4XBwV-jFenGpsTL3xxGXN5yZkWFE4RbCj7tLEH6xpFFmxNZddYGxgvuGSK-aPgw'
  }
];

export const NAV_ITEMS = [
  { name: 'Rackets', view: 'collection' },
  { name: 'Tops', view: 'collection' },
  { name: 'Bottoms', view: 'collection' },
  { name: 'Accessories', view: 'collection' },
  { name: 'The Life', view: 'brand_story' }
];
