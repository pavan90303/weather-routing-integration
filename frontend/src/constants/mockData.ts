export interface TripSummaryData {
  journeyId: string;
  busId: string;
  origin: string;
  currentLocation: string;
  nextLocation: string;
  destination: string;
  distanceRemainingKm: number;
  estimatedArrival: string;
  currentSpeedKmH: number;
  lastUpdate: string;
  routeStatus: string;
}

export interface UpcomingLocationData {
  currentSegment: string;
  name: string;
  distanceKm: number;
  eta: string;
  weather: string;
  traffic: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  safetyMessage: string;
}

export interface CandidateStopData {
  name: string;
  distanceKm: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  score: number;
  features: string[];
}

export interface PassengerStopSafetyData {
  stopId: string;
  stopName: string;
  passengerCount: number;
  distanceKm: number;
  expectedArrival: string;
  isSafe: boolean;
  statusText: string;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  score: number;
  reasons: string[];
  alternativeSearchRequired: boolean;
}

export interface StopDetailsData {
  stopName: string;
  weather: string;
  traffic: string;
  roadAccessibility: string;
  overallRisk: 'LOW' | 'MEDIUM' | 'HIGH';
  isSafe: boolean;
  score: number;
  warningMessage: string;
  reasons: string[];
  candidates: CandidateStopData[];
  recommendedAlternative: {
    name: string;
    distanceKm: number;
    safetyStatus: string;
    riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
    score: number;
    reason: string;
  };
}

// ----------------------------------------------------
// DEFAULT DEMO DATA: Bengaluru -> Salem -> Madurai
// ----------------------------------------------------

export const MOCK_TRIP_SUMMARY: TripSummaryData = {
  journeyId: 'demo-001',
  busId: 'KA-01-SB-8821',
  origin: 'Bengaluru (Majestic Terminal)',
  currentLocation: 'Thoppur Ghats (Approaching Salem)',
  nextLocation: 'Salem',
  destination: 'Madurai (Mattuthavani)',
  distanceRemainingKm: 248.0,
  estimatedArrival: '18:45 (3h 15m remaining)',
  currentSpeedKmH: 58,
  lastUpdate: '2 seconds ago',
  routeStatus: 'On Schedule • Caution Weather Ahead',
};

// UNSAFE DEMO SCENARIO (Salem Heavy Rain & Curb Flooding)
export const MOCK_UPCOMING_LOCATION_UNSAFE: UpcomingLocationData = {
  currentSegment: 'Bengaluru-Salem',
  name: 'Salem',
  distanceKm: 35.4,
  eta: '42 mins (16:15)',
  weather: 'Heavy Rain & Thunderstorms (23°C)',
  traffic: 'Moderate Congestion (+14m delay)',
  riskLevel: 'HIGH',
  safetyMessage: 'Warning: 48mm/hr rainfall detected near Salem scheduled stop. Low-lying curb flooding predicted.',
};

export const MOCK_PASSENGER_STOP_UNSAFE: PassengerStopSafetyData = {
  stopId: 'salem-demo-stop',
  stopName: 'Salem Scheduled Stop (Old Bus Stand)',
  passengerCount: 14,
  distanceKm: 35.4,
  expectedArrival: '16:15',
  isSafe: false,
  statusText: 'Potential Safety Risk',
  riskLevel: 'HIGH',
  score: 78,
  reasons: [
    'Heavy rainfall near the scheduled stop (48 mm/hr)',
    'High hazard severity in the stop area: curb water pooling 20cm',
    'Traffic bottleneck on approach (+14 min delay)',
  ],
  alternativeSearchRequired: true,
};

export const MOCK_STOP_DETAILS_UNSAFE: StopDetailsData = {
  stopName: 'Salem Scheduled Stop (Old Bus Stand)',
  weather: 'Heavy Rain (48 mm/hr • 23°C)',
  traffic: 'Moderate Delay (+14m)',
  roadAccessibility: 'Curb Water Pooling (20cm)',
  overallRisk: 'HIGH',
  isSafe: false,
  score: 78,
  warningMessage: 'Selected Stop May Have Safety Concerns: severe waterlogging predicted at passenger waiting curb.',
  reasons: [
    'Heavy rainfall near the scheduled stop',
    'High hazard severity in the stop area',
    'Inadequate rain canopy for waiting passengers',
  ],
  candidates: [
    {
      name: 'Stop A (Salem New Bus Stand Bay 3)',
      distanceKm: 0.8,
      riskLevel: 'LOW',
      score: 22,
      features: ['Elevated dry concrete platform', 'Full rain canopy', 'Zero flood risk'],
    },
    {
      name: 'Stop B (AVR Circle Elevated Shelter)',
      distanceKm: 1.2,
      riskLevel: 'MEDIUM',
      score: 49,
      features: ['Covered bay', 'Moderate street drainage'],
    },
    {
      name: 'Stop C (Kandhampatti Bypass Platform)',
      distanceKm: 1.5,
      riskLevel: 'HIGH',
      score: 74,
      features: ['Open-air bench', 'Water pooling nearby'],
    },
  ],
  recommendedAlternative: {
    name: 'Stop A (Salem New Bus Stand Bay 3)',
    distanceKm: 0.8,
    safetyStatus: 'Safe to Use',
    riskLevel: 'LOW',
    score: 22,
    reason: 'Stop A is 0.8 km away with LOW risk (Score: 22). It offers an elevated concrete platform and complete overhead rain shelter.',
  },
};

// SAFE DEMO SCENARIO (Clear Weather at Salem)
export const MOCK_UPCOMING_LOCATION_SAFE: UpcomingLocationData = {
  currentSegment: 'Bengaluru-Salem',
  name: 'Salem',
  distanceKm: 35.4,
  eta: '42 mins (16:15)',
  weather: 'Partly Cloudy (28°C)',
  traffic: 'Flowing Normally',
  riskLevel: 'LOW',
  safetyMessage: 'All clear: Dry pavement and normal approach conditions at Salem scheduled stop.',
};

export const MOCK_PASSENGER_STOP_SAFE: PassengerStopSafetyData = {
  stopId: 'salem-demo-stop',
  stopName: 'Salem Scheduled Stop (Old Bus Stand)',
  passengerCount: 14,
  distanceKm: 35.4,
  expectedArrival: '16:15',
  isSafe: true,
  statusText: 'Safe to Use',
  riskLevel: 'LOW',
  score: 15,
  reasons: [
    'Dry pavement and clear visibility',
    'Normal traffic circulation at boarding bay',
    'Zero active hazard advisories',
  ],
  alternativeSearchRequired: false,
};

export const MOCK_STOP_DETAILS_SAFE: StopDetailsData = {
  stopName: 'Salem Scheduled Stop (Old Bus Stand)',
  weather: 'Partly Cloudy (28°C)',
  traffic: 'Low Congestion (On time)',
  roadAccessibility: 'Clear Dry Platform',
  overallRisk: 'LOW',
  isSafe: true,
  score: 15,
  warningMessage: 'Selected Stop is Safe to Use. No safety hazards detected.',
  reasons: ['Clear dry pavement', 'Standard accessibility', 'No active weather alerts'],
  candidates: [],
  recommendedAlternative: {
    name: 'Salem Scheduled Stop (Original)',
    distanceKm: 0,
    safetyStatus: 'Safe to Use',
    riskLevel: 'LOW',
    score: 15,
    reason: 'Original scheduled stop is safe to use. No alternative reroute needed.',
  },
};
