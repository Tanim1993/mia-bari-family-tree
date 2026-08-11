export type Gender = 'male' | 'female' | 'other';
export type LivingStatus = 'living' | 'deceased';
export type PrivacySetting = 'public' | 'family' | 'admin' | 'hidden';

export type RelationshipType =
  | 'father'
  | 'mother'
  | 'husband'
  | 'wife'
  | 'son'
  | 'daughter'
  | 'brother'
  | 'sister'
  | 'grandfather'
  | 'grandmother'
  | 'guardian'
  | 'other';

export interface DocumentItem {
  id: string;
  title: string;
  titleBn?: string;
  description?: string;
  descriptionBn?: string;
  url: string;
  category: 'birth_cert' | 'marriage_cert' | 'historical_record' | 'property_doc' | 'letter' | 'story' | 'media';
  date?: string;
  privacy: PrivacySetting;
  memberId?: string;
}

export interface LifeEvent {
  id: string;
  year: string;
  title: string;
  titleBn?: string;
  description?: string;
  location?: string;
}

export interface FamilyMember {
  id: string;
  memberId: string; // e.g. "MB-101"
  nameEn: string;
  nameBn: string;
  nickname?: string;
  photo?: string;
  gender: Gender;
  dob?: string;
  pob?: string;
  pobBn?: string;
  currentLocation?: string;
  currentLocationBn?: string;
  livingStatus: LivingStatus;
  dod?: string;
  bio?: string;
  bioBn?: string;

  // Family Lineage
  fatherId?: string;
  motherId?: string;
  spouseIds: string[];
  childrenIds: string[];
  siblingIds: string[];
  branch: string; // e.g., " Sheikh Ikhtiyar Lineage", "Bashir Ahmed Branch", "Sultan Ahmed Branch", "Abdul Maksud Branch", "Abdul Odud Branch"
  branchBn?: string;
  generation: number; // 1 to 7+

  // Professional
  profession?: string;
  professionBn?: string;
  occupation?: string;
  company?: string;
  education?: string;
  educationBn?: string;
  skills?: string[];

  // Contact Info
  phone?: string;
  email?: string;
  address?: string;
  addressBn?: string;
  emergencyContact?: string;
  socialLinks?: {
    facebook?: string;
    linkedin?: string;
    twitter?: string;
  };
  contactPrivacy?: PrivacySetting;

  // Additional Details
  nicknameBn?: string;
  bloodGroup?: string;
  personalNotes?: string;
  achievements?: string[];
  lifeEvents?: LifeEvent[];
  tags?: string[];
}

export interface PhotoItem {
  id: string;
  url: string;
  caption: string;
  captionBn?: string;
  date?: string;
  location?: string;
  taggedMemberIds: string[];
}

export interface GalleryAlbum {
  id: string;
  title: string;
  titleBn?: string;
  description?: string;
  descriptionBn?: string;
  coverPhoto: string;
  category: 'events' | 'weddings' | 'reunions' | 'childhood' | 'historical' | 'travel' | 'memorial' | 'other';
  photos: PhotoItem[];
  privacy: PrivacySetting;
  createdAt: string;
}

export interface PropertyItem {
  id: string;
  name: string;
  nameBn: string;
  coverPhoto: string;
  address: string;
  addressBn?: string;
  mapLocation?: string;
  description: string;
  descriptionBn?: string;
  history?: string;
  historyBn?: string;
  constructionYear?: string;
  branch?: string;
  caretaker?: string;
  caretakerBn?: string;
  photos: string[];
  documents: string[];
  notes?: string;
}

export type ViewType =
  | 'traditional'
  | 'horizontal'
  | 'vertical'
  | 'row'
  | 'specific_family'
  | 'individual'
  | 'branch'
  | 'generation';

export type NavigationTab =
  | 'home'
  | 'tree'
  | 'search'
  | 'gallery'
  | 'properties'
  | 'documents'
  | 'admin'
  | 'export';

export type LangMode = 'en' | 'bn';
