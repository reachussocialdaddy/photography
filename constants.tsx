
import { Category, Photo, Testimonial, VideoItem } from './types';

export const CATEGORIES = [
  { id: 'portraits', name: Category.PORTRAITS, thumb: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80' },
  { id: 'weddings', name: Category.WEDDINGS, thumb: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80' },
  { id: 'products', name: Category.PRODUCTS, thumb: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80' },
  { id: 'landscapes', name: Category.LANDSCAPES, thumb: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80' },
  { id: 'architecture', name: Category.ARCHITECTURE, thumb: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
  { id: 'videos', name: Category.VIDEOS, thumb: '' }, // Placeholder for signature logo box
];

export const PHOTOS: Photo[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb', category: Category.PORTRAITS, title: 'Golden Hour Soul', location: 'Santorini, Greece', aspectRatio: 'portrait' },
  { id: '2', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc', category: Category.WEDDINGS, title: 'The Royal Union', location: 'Lake Como, Italy', aspectRatio: 'landscape' },
  { id: '3', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30', category: Category.PRODUCTS, title: 'Obsidian Watch', location: 'Studio X', aspectRatio: 'square' },
  { id: '4', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b', category: Category.LANDSCAPES, title: 'Eternal Peaks', location: 'Swiss Alps', aspectRatio: 'landscape' },
  { id: '5', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab', category: Category.ARCHITECTURE, title: 'Concrete Whispers', location: 'Berlin, Germany', aspectRatio: 'portrait' },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', name: 'Eleanor Vance', role: 'Art Director', content: 'Prateek has an uncanny ability to capture emotions that words often miss. His cinematic approach transformed our campaign.', rating: 5 },
  { id: '2', name: 'Julian Thorne', role: 'Designer', content: 'The attention to detail and lighting in every shot is world-class. Truly a visual storyteller of our generation.', rating: 5 },
  { id: '3', name: 'Sofia Rossi', role: 'Bride', content: 'He didn’t just photograph our wedding; he captured the soul of the day. Every image feels like a frame from a classic movie.', rating: 5 },
];

export const VIDEOS: VideoItem[] = [
  { id: '1', title: 'The Tuscan Dream', thumbnail: 'https://picsum.photos/id/366/800/450', duration: '3:45', url: '#' },
];
