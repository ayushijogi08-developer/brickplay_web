export type ProjectStatus = "upcoming" | "ongoing" | "completed";
export type FlatStatus = "available" | "booked" | "sold";
export type BhkType = "2BHK" | "3BHK";

export interface MediaAsset {
  slotId?: string;
  src: string | null;
  demoSrc?: string | null;
  sampleSrc?: string | null;
  realSrc?: string | null;
  alt: string;
  caption?: string;
  placeholderLabel: string;
  aspectRatio?: string;
  recommendedSize?: string;
  isDemo?: boolean;
  isStandIn?: boolean;
}

export interface RoomDimension {
  room: string;
  dimensions: string;
  note?: string;
}

export interface ProjectUnit {
  id: string;
  label: string;
  type?: BhkType;
  carpetAreaSqFt: string;
  carpetNote?: string;
  summary: string;
  bedrooms?: number;
  bathrooms?: number;
  balconies?: number;
  facing?: string;
  rooms: RoomDimension[];
}

export interface UnitMixItem {
  type: BhkType;
  variant?: string;
  count: number;
  carpetAreaSqft: number;
  carpetNote?: string;
  saleableAreaSqft?: number;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  facing: string;
  rooms: {
    name: string;
    size: string;
    note?: string;
  }[];
}

export interface FloorFlatItem {
  id: string;
  type: BhkType;
  areaSqft: number;
  facing: string;
  status: FlatStatus;
}

export interface FloorLayoutRow {
  floor: string;
  floorNumber: number;
  flats: FloorFlatItem[];
}

export interface ProjectIdentity {
  slug: string;
  name: string;
  status: ProjectStatus;
  tagline: string;
  location: string;
  address: string;
  plotArea: string;
  roadWidth?: string;
  orientation: string;
}

export interface ProjectBuilding {
  floors: string;
  floorCount: number;
  flatsPerFloor: number;
  totalFlats: number;
  lifts: number;
  stairs: number;
  parkingSlots: {
    car: number;
    twoWheeler: number;
  };
  terraceFeatures: string;
  towers: number;
  _builderNote?: string;
}

export interface ProjectCompliance {
  reraNumber: string;
  approvals: string[];
  legalAdvisor?: string;
  architect?: string;
  structuralDesigner?: string;
}

export interface ProjectTimeline {
  launchDate: string;
  startDate: string;
  possessionDate: string;
  progressPercent: number;
  updates: ProjectUpdate[];
}

export interface SpecGroup {
  category: string;
  items: string[];
}

export interface ProjectUpdate {
  id: string;
  date: string;
  month?: string;
  title: string;
  summary: string;
  stage?: string;
  image?: MediaAsset;
}

export interface ProjectConsultants {
  architect?: string;
  structuralDesigner?: string;
  legalAdvisor?: string;
}

export interface ProjectLandmark {
  name: string;
  category: string;
  distance: string;
}

export interface ProjectLocationDetails {
  address: string;
  mapQuery: string;
  mapEmbedUrl?: string;
  mapImage?: MediaAsset;
  landmarks: ProjectLandmark[];
}

export interface ProjectSolarConfig {
  enabled: boolean;
  commonAreaKw: number;
  flatKwMin: number;
  flatKwMax: number;
  headline: string;
  note?: string;
  defaultMonthlyBillInr?: number;
}

export interface ProjectBrochureConfig {
  title: string;
  fileUrl: string;
  fileName: string;
  note?: string;
}

export interface ProjectFloorPlanMeta {
  roadOrientation?: string;
  commonLobby?: string;
  liftSize?: string;
  wingNote?: string;
}

export interface FloorPlanRoom {
  id: string;
  name: string;
  widthFt: number;
  depthFt: number;
  dimensions: string;
  areaSqft: number;
  polygon: [number, number][];
  needsVerification?: boolean;
  note?: string;
  unitId?: string;
}

export interface FloorPlanWholeView {
  image: string;
  fallbackImage?: string;
  width: number;
  height: number;
  rooms: FloorPlanRoom[];
}

export interface FloorPlanUnitView {
  id: string;
  label: string;
  type: BhkType;
  carpetAreaSqft: number;
  facing: string;
  image: string;
  fallbackImage?: string;
  width: number;
  height: number;
  rooms: FloorPlanRoom[];
}

export interface ProjectFloorPlans {
  whole: FloorPlanWholeView;
  units: FloorPlanUnitView[];
}

export interface Project {
  slug: string;
  name: string;
  status: ProjectStatus;
  tagline?: string;
  location: string;
  address?: string;
  locality?: string;
  roadWidth?: string;
  plotArea?: string;
  orientation?: string;
  type: string;
  categoryType?: string;
  shortHighlight: string;
  overviewStory?: string[];
  identity?: ProjectIdentity;
  building?: ProjectBuilding;
  unitMix?: UnitMixItem[];
  floorLayout?: FloorLayoutRow[];
  timeline?: ProjectTimeline;
  compliance?: ProjectCompliance;
  price?: string;
  heroImage: MediaAsset;
  floorPlanImage?: MediaAsset;
  floorPlans?: ProjectFloorPlans;
  isometricImage?: MediaAsset;
  floorPlanMeta?: ProjectFloorPlanMeta;
  gallery: MediaAsset[];
  units: ProjectUnit[];
  specs: SpecGroup[];
  amenities: string[];
  nearbyLandmarks?: ProjectLandmark[];
  highlights?: {
    title: string;
    description: string;
  }[];
  locationDetails?: ProjectLocationDetails;
  solar?: ProjectSolarConfig;
  brochure?: ProjectBrochureConfig;
  brochureUrl?: string;
  consultants?: ProjectConsultants;
  possessionDate: string;
  reraNumber: string;
  progressPercent?: number;
  factChips?: string[];
  isDemo?: boolean;
  updates: ProjectUpdate[];
  disclaimer?: string;
  additionalChargesNote?: string;
  isPlaceholder?: boolean;
}

export interface SiteConfig {
  company: {
    name: string;
    displayName: string;
    tagline: string;
    city: string;
    state: string;
    officeAddress: string;
    mahareraNote: string;
    legalDisclaimer: string;
  };
  contact: {
    person: string;
    phones: string[];
    whatsappNumber: string;
    email: string;
    officeHours: string;
  };
  navigation: {
    label: string;
    href: string;
  }[];
  socials: {
    platform: string;
    href: string;
    handle: string;
  }[];
}
