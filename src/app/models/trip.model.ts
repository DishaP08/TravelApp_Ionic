export enum TripStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface Trip {
  id: number;
 // destination: string;
  destinationId: number; // <-- CHANGE/ADD THIS
  destinationName: string;
  startDate: string; // Using string for simplicity with date inputs
  endDate: string;
  caption: string;
  rating: number;
  imageUrl: string;
  highlights: string;
  status: TripStatus;
  featured: boolean;
  travellerName: string;
  userId: number;
}