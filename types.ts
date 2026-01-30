
export enum View {
  HOME = 'home',
  COLLECTION = 'collection',
  PRODUCT_DETAIL = 'product_detail',
  BRAND_STORY = 'brand_story'
}

export interface Product {
  id: string;
  name: string;
  price: string;
  color: string;
  category: string;
  image: string;
  isTechnical?: boolean;
  isLimited?: boolean;
  rating?: number;
  reviews?: number;
}

export interface FilterState {
  size: string[];
  color: string[];
  activity: string[];
  priceRange: [number, number];
}
