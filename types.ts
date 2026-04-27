
export enum Category {
  PORTRAITS = 'Portraits',
  WEDDINGS = 'Weddings & Events',
  PRODUCTS = 'Products',
  LANDSCAPES = 'Landscapes',
  ARCHITECTURE = 'Architecture',
  VIDEOS = 'Videos'
}

export interface Photo {
  id: string;
  url: string;
  category: Category;
  title: string;
  location?: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  url: string;
}
