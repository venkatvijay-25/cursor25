export type VehicleMode = 'scooter' | 'car' | 'auto';

export type Vehicle = {
  id: string;
  name: string;
  mode: VehicleMode;
  rangeKm: number;
  batteryPercent: number;
  connector: string;
  tag: string;
};

export type StationStatus = 'Available' | 'Busy' | 'Risky';

export type Station = {
  id: string;
  name: string;
  city: string;
  distanceKm: number;
  etaMinutes: number;
  reliability: number;
  pricePerKwh: number;
  waitMinutes: number;
  status: StationStatus;
  connectors: string[];
  powerLabel: string;
  address: string;
  amenities: string[];
  reservable: boolean;
  lastVerified: string;
  supportEtaMinutes: number;
  compatibleModes: VehicleMode[];
  bayLabel: string;
  notes: string;
};

export type RouteStop = {
  stationId: string;
  etaMinutes: number;
  arrivalSoc: number;
  routeLabel: string;
  reserveRecommended: boolean;
};

export type RoutePlan = {
  origin: string;
  destination: string;
  currentSoc: number;
  distanceKm: number;
  strategy: 'Reliable' | 'Fastest' | 'Low Cost';
  primaryStopId: string;
  backupStopId: string;
  predictedArrivalSoc: number;
  stops: RouteStop[];
};

export type Reservation = {
  id: string;
  stationId: string;
  bayLabel: string;
  slotLabel: string;
  validUntil: string;
  countdownMinutes: number;
  qrCodeLabel: string;
};

export type ActiveSession = {
  stationId: string;
  bayLabel: string;
  elapsedMinutes: number;
  socStart: number;
  socNow: number;
  targetSoc: number;
  powerKw: number;
  costInr: number;
  progress: number;
};

export type SessionRecordStatus = 'Completed' | 'Refund pending' | 'Failed start';

export type SessionRecord = {
  id: string;
  stationId: string;
  dateLabel: string;
  energyKwh: number;
  totalInr: number;
  durationMinutes: number;
  status: SessionRecordStatus;
  invoiceId: string;
  refundEta?: string;
};

export type SupportTicketStatus = 'Open' | 'In progress' | 'Resolved';

export type SupportTicket = {
  id: string;
  title: string;
  summary: string;
  status: SupportTicketStatus;
  etaLabel: string;
};

export type PaymentMethod = {
  id: string;
  label: string;
  type: 'UPI' | 'Card';
  preferred?: boolean;
};

export type SavedCharger = {
  stationId: string;
  label: string;
};

export type FleetVehicle = {
  id: string;
  name: string;
  liveSoc: number;
  nextDuty: string;
};

export type AppState = {
  selectedVehicleId: string;
  selectedStationId: string;
  routePlan: RoutePlan;
  reservation: Reservation | null;
  activeSession: ActiveSession | null;
  sessionHistory: SessionRecord[];
  supportTickets: SupportTicket[];
  paymentMethods: PaymentMethod[];
  savedChargers: SavedCharger[];
  fleetVehicles: FleetVehicle[];
  feedbackRating: number | null;
};
