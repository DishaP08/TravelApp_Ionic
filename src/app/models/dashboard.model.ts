export interface TravellerDashboard {
  totalTrips: number;
  featuredTrips: number;
  tripsByCategory: { [key: string]: number };
}

export interface AdminDashboard {
  totalUsers: number;
  totalTrips: number;
  pendingTrips: number;
  approvedTrips: number;
  rejectedTrips: number;
  featuredTrips: number;
  tripsByCategory: { [key: string]: number };
}