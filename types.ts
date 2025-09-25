
export interface NavLink {
  name: string;
  href: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface AnalysisResult {
  diseaseName: string;
  cropType: string;
  confidence: string;
  solution: string;
  rotationSuggestion: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

export interface LandListing {
  id: string;
  title: string;
  location: string;
  lat: number;
  lon: number;
  sizeAcres: number;
  pricePerAcrePerYear: number;
  soilType: 'Loamy' | 'Sandy' | 'Clay' | 'Silt';
  imageUrl: string;
  isVerified: boolean;
  distanceKm?: number;
}

export interface SimpleWeatherData {
  current: {
    temperature_2m: number;
    weather_code: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    precipitation: number;
  };
  daily: {
    time: string[];
    precipitation_probability_max: number[];
    temperature_2m_max: number[];
  };
}

// Updated Types for Dashboard
export interface WeatherData {
  current: {
    temperature_2m: number;
    weather_code: number;
    apparent_temperature: number;
    wind_speed_10m: number;
    relative_humidity_2m: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}

export interface FarmSummary {
    healthScore: number;
    projectedYield: number;
    soilMoisture: number;
    nutrientLevels: 'Optimal' | 'Good' | 'Fair';
    irrigationStatus: 'Active' | 'Scheduled' | 'Off';
}

export interface PestAlert {
    id: string;
    crop: string;
    pest: string;
    severity: 'High' | 'Medium' | 'Low';
    timestamp: string;
}

// FIX: Added missing Pest interface for PestSolutionModal.tsx
export interface Pest {
  image: string;
  crop: string;
  name: string;
  solution: string;
  rotationSuggestion?: string;
}

export interface Task {
  id: string;
  text: string;
  dueDate: string;
  completed: boolean;
}

export interface ComplianceStatus {
  status: 'pending' | 'approved' | 'rejected' | 'processed' | 'ineligible';
  verifiedBy?: string | null;
  timestamp?: string | null;
}

export interface SaleRecord {
  id: string;
  quantitySold: number;
  pricePerUnit: number;
  date: string;
  
  // New fields for B2G
  buyerType: 'private' | 'government';
  
  // Private buyer fields
  buyer?: string;

  // Government buyer fields
  procurementId?: string;
  agencyName?: string;
  qualityCheck?: ComplianceStatus;
  subsidy?: ComplianceStatus;
}


export interface InventoryItem {
  id: string;
  cropName: string;
  currentStock: number;
  unit: 'kg' | 'ton' | 'quintal';
  sales: SaleRecord[];
  blockchainTxId?: string;
  qrCodeUrl?: string;
}

export interface CommodityStock {
  name: string;
  stock: number;
  unit: 'million tons';
  status: 'Stable' | 'Sufficient' | 'Low';
  lastUpdated: string; // This will be set dynamically
}

export interface StateStockData {
  stateName: string;
  // FIX: Corrected typo in CommodityStock type name.
  commodities: Omit<CommodityStock, 'lastUpdated' | 'id'>[];
}

export interface ColdStorageFacility {
    id: string;
    name: string;
    location: string;
    lat: number;
    lon: number;
    capacityTons: number;
    pricePerTonPerMonth: number;
    distanceKm?: number;
}

export interface LogisticsPartner {
    id: string;
    name: string;
    vehicleType: string;
    contact: string;
}

export interface MarketPrice {
    id: string;
    commodity: string;
    price: number;
    change: 'up' | 'down';
}

export interface GovernmentScheme {
    id: string;
    name: string;
    category: string;
    description: string;
    fullDescription: string;
    eligibility: string[];
    documents: string[];
    applyLink: string;
}

export interface HistoricalPricePoint {
    date: string;
    price: number;
}

export interface PriceForecast {
    forecastText: string;
    predictedRange: string;
    confidence: string;
    analysis: string;
}