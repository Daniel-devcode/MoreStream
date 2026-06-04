export type Category = 'Popular' | 'Movies' | 'Series' | 'New Releases' | 'Action' | 'Comedy' | 'Horror' | 'Romance' | 'Anime';

export type ContentItem = {
  id: string;
  title: string;
  year: number;
  rating: string;
  duration: string;
  genre: string[];
  synopsis: string;
  coverImage: string;
  bannerImage: string;
  matchPercentage: number;
  type: 'movie' | 'series';
  seasons?: number;
  episodes?: number;
  videoUrl?: string;
};

export const MOCK_CONTENT: ContentItem[] = [];

export const CATEGORIES: { [key in Category]: string[] } = {
  'Popular': [],
  'Movies': [],
  'Series': [],
  'New Releases': [],
  'Action': [],
  'Comedy': [],
  'Horror': [],
  'Romance': [],
  'Anime': [],
};
