export type ProjectStatus = "upcoming" | "ongoing" | "completed";

export interface MediaAsset {
  slotId?: string;
  src: string | null;
  alt: string;
  caption?: string;
  placeholderLabel: string;
  aspectRatio?: string;
  recommendedSize?: string;
}

export interface RoomDimension {
  room: string;
  dimensions: string;
  note?: string;
}

export interface ProjectUnit {
  id: string;
  label: string;
  carpetAreaSqFt: string;
  carpetNote?: string;
  summary: string;
  rooms: RoomDimension[];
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

export interface Project {
  slug: string;
  name: string;
  status: ProjectStatus;
  location: string;
  locality?: string;
  roadWidth?: string;
  type: string;
  categoryType?: string;
  shortHighlight: string;
  overviewStory?: string[];
  heroImage: MediaAsset;
  floorPlanImage?: MediaAsset;
  isometricImage?: MediaAsset;
  floorPlanMeta?: ProjectFloorPlanMeta;
  gallery: MediaAsset[];
  units: ProjectUnit[];
  specs: SpecGroup[];
  amenities: string[];
  highlights?: {
    title: string;
    description: string;
  }[];
  locationDetails?: ProjectLocationDetails;
  solar?: ProjectSolarConfig;
  brochure?: ProjectBrochureConfig;
  consultants?: ProjectConsultants;
  possessionDate: string;
  reraNumber: string;
  progressPercent?: number;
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
