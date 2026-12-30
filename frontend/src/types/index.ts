export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type SafetyStatus = 'SAFE' | 'MONITOR' | 'POTENTIALLY_UNSAFE' | 'RESTRICTED';

export type UserRole = 'DRIVER' | 'PASSENGER' | 'ADMIN';

export interface BusTelemetry {
  busId: string;
  driverName: string;
  routeName: string;
  routeCode: string;
  speedKmH: number;
  latitude: number;
  longitude: number;
  currentLocation: string;
  nextLocation: string;
  distanceToNextKm: number;
  etaNext: string;
  routeOverallRisk: RiskLevel;
  passengerCount: number;
  maxCapacity: number;
  lastGpsUpdateSec: number;
  networkStatus: 'Online' | 'Offline' | 'Weak';
  networkType: string;
  esp32Status: 'Online' | 'Ready' | 'Warning' | 'Error';
}

export interface RouteProgressInfo {
  tripId: string;
  routeName: string;
  busId: string;
  startLocation: string;
  destinationLocation: string;
  distanceTravelledKm: number;
  totalDistanceKm: number;
  estimatedArrivalTotal: string;
  startTime: string;
  completedStops: { name: string; time: string }[];
  currentStop: { name: string; eta: string };
  upcomingStops: { name: string; distanceKm: number; eta: string; risk: RiskLevel }[];
}

export interface UpcomingLocation {
  id: string;
  name: string;
  distanceKm: number;
  eta: string;
  weatherForecast: {
    tempC: number;
    condition: string;
    rainProbabilityPct: number;
    humidityPct: number;
    windKmH: number;
    visibilityKm: number;
    forecastForTime: string;
  };
  trafficLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  trafficDelayMins: number;
  roadCondition: string;
  safetyAlertsCount: number;
  riskLevel: RiskLevel;
  highlights: string[];
}

export interface RouteWeatherForecast {
  locationId: string;
  locationName: string;
  expectedArrivalTime: string;
  tempC: number;
  condition: string;
  iconType: 'rain' | 'fog' | 'sun' | 'cloud' | 'storm';
  rainProbPct: number;
  humidityPct: number;
  windKmH: number;
  visibilityKm: number;
  hazardWarning?: string;
}

export interface TrafficSegment {
  id: string;
  startLocation: string;
  endLocation: string;
  distanceKm: number;
  trafficLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  delayMins: number;
  normalTimeMins: number;
  currentTravelTimeMins: number;
  roadCondition: string;
  congestionCause?: string;
}

export interface SafetyAlert {
  id: string;
  title: string;
  type: 'HEAVY_RAIN' | 'FLOODING' | 'LANDSLIDE' | 'ROAD_CLOSURE' | 'TRAFFIC_INCIDENT' | 'FOG_LOW_VISIBILITY' | 'ACCESSIBILITY';
  location: string;
  distanceKmFromBus: number;
  severity: RiskLevel;
  timestamp: string;
  description: string;
  recommendedAction: string;
  officialSource: string;
  verifiedStatus: 'VERIFIED_OFFICIAL' | 'SYSTEM_DETECTED' | 'DRIVER_REPORTED';
  isAcknowledged?: boolean;
}

export interface PassengerStop {
  id: string;
  stopName: string;
  type: 'BOARDING' | 'DROP_OFF' | 'BOTH';
  affectedPassengerCount: number;
  distanceKmFromBus: number;
  expectedArrival: string;
  weatherCondition: string;
  trafficLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  roadAccessibility: 'CLEAR' | 'PARTIALLY_BLOCKED' | 'FLOODED_BAY' | 'RESTRICTED';
  safetyStatus: SafetyStatus;
  riskLevel: RiskLevel;
  riskDescription: string;
  isUnsafe: boolean;
  alternativeStopId?: string;
}

export interface AlternativeStop {
  id: string;
  originalStopId: string;
  stopName: string;
  distanceKmFromOriginal: number;
  distanceKmFromBus: number;
  expectedArrival: string;
  weatherCondition: string;
  trafficLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  roadAccessibility: string;
  activeAlertsCount: number;
  riskLevel: RiskLevel;
  safetyScore: number; // 0-100
  features: string[];
  isRecommended: boolean;
  recommendationReason: string;
}

export interface EmergencySystemTelemetry {
  gpsStatus: 'ONLINE' | 'OFFLINE' | 'DEGRADED';
  networkStatus: 'ONLINE' | 'OFFLINE' | 'WEAK';
  controllerStatus: 'ONLINE' | 'WARNING' | 'ERROR';
  emergencyComms: 'READY' | 'ACTIVE' | 'TEST';
  serverConnection: 'ONLINE' | 'RECONNECTING';
  lastHeartbeat: string;
  hardwareLogs: {
    id: string;
    timestamp: string;
    level: 'INFO' | 'WARN' | 'ERROR';
    component: string;
    message: string;
  }[];
}

export interface FleetBus {
  busId: string;
  driverName: string;
  routeName: string;
  currentLocation: string;
  nextLocation: string;
  eta: string;
  overallRisk: RiskLevel;
  networkStatus: string;
  gpsStatus: string;
  tripStatus: 'ON_ROUTE' | 'DELAYED' | 'STOPPED' | 'EMERGENCY_PAUSE';
  passengerCount: number;
}

export interface NotificationItem {
  id: string;
  category: 'ROUTE' | 'WEATHER' | 'TRAFFIC' | 'PASSENGER_SAFETY' | 'EMERGENCY' | 'SYSTEM';
  title: string;
  location: string;
  reason: string;
  riskLevel: RiskLevel;
  time: string;
  recommendedAction: string;
  isRead: boolean;
  linkUrl?: string;
}

export interface LocationWeatherInfo {
  locationName: string;
  latitude?: number;
  longitude?: number;
  temperatureC?: number;
  condition?: string;
  rainfallMmPerHour?: number;
  precipitationProbabilityPct?: number;
  humidityPct?: number;
  windSpeedKmH?: number;
  visibilityKm?: number;
  apparentTemperatureC?: number;
  forecastTime?: string;
  areaDetails?: string;
  distanceKm?: number;
  etaMinutes?: number;
  error?: string | null;
}

export interface DynamicRouteWeatherResponse {
  source: LocationWeatherInfo;
  destination: LocationWeatherInfo;
  upcomingLocation?: LocationWeatherInfo | null;
  waypoints: LocationWeatherInfo[];
  totalDistanceKm?: number | null;
  etaMinutes?: number | null;
  currentSegment?: string | null;
  provider?: string | null;
  routeCoordinates?: Array<{ lat: number; lng: number }> | null;
  error?: string | null;
}

export interface DynamicRiskAssessment {
  score: number;
  level: 'LOW' | 'MEDIUM' | 'HIGH';
  reasons: string[];
  factors: Record<string, any>;
}

export interface DynamicStopSafety {
  stopName: string;
  latitude?: number | null;
  longitude?: number | null;
  riskLevel: string;
  score: number;
  reasons: string[];
  alternativeSearchRequired: boolean;
  candidates: Array<{
    name: string;
    distanceKm: number;
    riskLevel: string;
    score: number;
    features?: string[];
  }>;
  recommendationReason?: string | null;
}

export interface RouteAnalysisResponse {
  source: LocationWeatherInfo;
  destination: LocationWeatherInfo;
  upcomingLocation?: LocationWeatherInfo | null;
  route: {
    provider: string;
    distanceMeters: number;
    distanceKm: number;
    durationSeconds: number;
    durationMinutes: number;
    geometry?: any;
    routeCoordinates: Array<{ lat: number; lng: number }>;
    steps: any[];
    error?: string | null;
  };
  weatherSamples: LocationWeatherInfo[];
  hazards: {
    active: boolean;
    count?: number;
    alerts: Array<{
      id: string;
      title: string;
      severity: string;
      location: string;
      description: string;
      recommendedAction: string;
    }>;
  };
  riskAssessment: DynamicRiskAssessment;
  stopSafety: DynamicStopSafety;
  journeyTelemetry: {
    journeyId: string;
    busId: string;
    currentSegment: string;
    currentSpeedKmH: number;
    distanceRemainingKm: number;
    estimatedArrival: string;
    routeStatus: string;
    lastUpdate: string;
  };
  error?: string | null;
}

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
    advantage?: string;
    safetyStatus?: string;
    riskLevel?: 'LOW' | 'MEDIUM' | 'HIGH';
    score?: number;
    reason?: string;
  };
}

