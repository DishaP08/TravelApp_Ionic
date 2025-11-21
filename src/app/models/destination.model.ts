export enum DestinationCategory {
  BEACH = 'BEACH',
  MOUNTAIN = 'MOUNTAIN',
  HERITAGE = 'HERITAGE',
  CITY = 'CITY'
}

export interface Destination {
  id: number;
  name: string;
  country: string;
  category: DestinationCategory;
  description: string;
  imageUrl: string;
  bestTimeToVisit: string;
  highlights: string;
}