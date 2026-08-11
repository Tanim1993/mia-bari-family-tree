import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import {
  FamilyMember,
  GalleryAlbum,
  PropertyItem,
  DocumentItem,
  ViewType,
  NavigationTab,
  LangMode
} from '../types/family';
import { INITIAL_MEMBERS, INITIAL_ALBUMS, INITIAL_PROPERTIES, INITIAL_DOCUMENTS } from '../data/initialData';

interface FiltersState {
  livingStatus: 'all' | 'living' | 'deceased';
  gender: 'all' | 'male' | 'female';
  generation: 'all' | string;
  branch: 'all' | string;
  location: string;
  occupation: string;
}

interface FamilyContextType {
  members: FamilyMember[];
  maxGeneration: number;
  albums: GalleryAlbum[];
  properties: PropertyItem[];
  documents: DocumentItem[];
  isAdmin: boolean;
  lang: LangMode;
  currentTab: NavigationTab;
  currentView: ViewType;
  selectedMemberId: string | null;
  selectedBranch: string;
  searchQuery: string;
  filters: FiltersState;
  
  setLang: (lang: LangMode) => void;
  setCurrentTab: (tab: NavigationTab) => void;
  setCurrentView: (view: ViewType) => void;
  setSelectedMemberId: (id: string | null) => void;
  setSelectedBranch: (branch: string) => void;
  setSearchQuery: (query: string) => void;
  setFilters: React.Dispatch<React.SetStateAction<FiltersState>>;
  resetFilters: () => void;

  addMember: (member: Omit<FamilyMember, 'id' | 'memberId'> & { id?: string; memberId?: string }) => void;
  bulkAddMembers: (newMembers: FamilyMember[], mode?: 'append' | 'replace') => void;
  updateMember: (member: FamilyMember) => void;
  deleteMember: (id: string) => void;
  addRelationship: (fromId: string, toId: string, relationshipType: string) => void;

  loginAdmin: (passcode: string) => boolean;
  logoutAdmin: () => void;

  addAlbum: (album: Omit<GalleryAlbum, 'id' | 'createdAt'>) => void;
  updateAlbum: (album: GalleryAlbum) => void;
  deleteAlbum: (id: string) => void;
  addPhotoToAlbum: (albumId: string, url: string, caption: string, captionBn?: string) => void;

  addProperty: (property: Omit<PropertyItem, 'id'>) => void;
  updateProperty: (property: PropertyItem) => void;
  deleteProperty: (id: string) => void;

  addDocument: (doc: Omit<DocumentItem, 'id'>) => void;
  updateDocument: (doc: DocumentItem) => void;
  deleteDocument: (id: string) => void;

  resetToDefaultData: () => void;
  clearAllMembersData: () => void;
  getMemberById: (id: string) => FamilyMember | undefined;
  getFilteredMembers: () => FamilyMember[];
  getMemberLineage: (id: string) => { parents: FamilyMember[]; spouses: FamilyMember[]; children: FamilyMember[]; siblings: FamilyMember[]; grandparents: FamilyMember[] };
}

const STORAGE_KEYS = {
  MEMBERS: 'miahbari_members_v4',
  ALBUMS: 'miahbari_albums_v3',
  PROPERTIES: 'miahbari_properties_v3',
  DOCUMENTS: 'miahbari_documents_v3',
  LANG: 'miahbari_lang',
  ADMIN: 'miahbari_admin'
};

const FamilyContext = createContext<FamilyContextType | undefined>(undefined);

export const FamilyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const getCleanInitialMembers = (): FamilyMember[] => JSON.parse(JSON.stringify(INITIAL_MEMBERS));
  const getCleanInitialAlbums = (): GalleryAlbum[] => JSON.parse(JSON.stringify(INITIAL_ALBUMS));
  const getCleanInitialProperties = (): PropertyItem[] => JSON.parse(JSON.stringify(INITIAL_PROPERTIES));
  const getCleanInitialDocuments = (): DocumentItem[] => JSON.parse(JSON.stringify(INITIAL_DOCUMENTS));

  const [members, setMembers] = useState<FamilyMember[]>(() => {
    try {
      const local = localStorage.getItem(STORAGE_KEYS.MEMBERS);
      return local ? JSON.parse(local) : getCleanInitialMembers();
    } catch {
      return getCleanInitialMembers();
    }
  });

  const [albums, setAlbums] = useState<GalleryAlbum[]>(() => {
    try {
      const local = localStorage.getItem(STORAGE_KEYS.ALBUMS);
      return local ? JSON.parse(local) : getCleanInitialAlbums();
    } catch {
      return getCleanInitialAlbums();
    }
  });

  const [properties, setProperties] = useState<PropertyItem[]>(() => {
    try {
      const local = localStorage.getItem(STORAGE_KEYS.PROPERTIES);
      return local ? JSON.parse(local) : getCleanInitialProperties();
    } catch {
      return getCleanInitialProperties();
    }
  });

  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    try {
      const local = localStorage.getItem(STORAGE_KEYS.DOCUMENTS);
      return local ? JSON.parse(local) : getCleanInitialDocuments();
    } catch {
      return getCleanInitialDocuments();
    }
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEYS.ADMIN) === 'true';
  });

  const [lang, setLangState] = useState<LangMode>(() => {
    return (localStorage.getItem(STORAGE_KEYS.LANG) as LangMode) || 'bn';
  });

  const [currentTab, setCurrentTab] = useState<NavigationTab>('home');
  const [currentView, setCurrentView] = useState<ViewType>('traditional');
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filters, setFilters] = useState<FiltersState>({
    livingStatus: 'all',
    gender: 'all',
    generation: 'all',
    branch: 'all',
    location: '',
    occupation: ''
  });

  const maxGeneration = useMemo(() => {
    if (!members || members.length === 0) return 9;
    const maxInMembers = Math.max(...members.map((m) => Number(m.generation) || 1));
    return Math.max(maxInMembers, 9);
  }, [members]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ALBUMS, JSON.stringify(albums));
  }, [albums]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(properties));
  }, [properties]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(documents));
  }, [documents]);

  const setLang = (l: LangMode) => {
    setLangState(l);
    localStorage.setItem(STORAGE_KEYS.LANG, l);
  };

  const loginAdmin = (passcode: string): boolean => {
    const cleaned = passcode.trim().toLowerCase();
    if (cleaned === 'admin123' || cleaned === 'miahbari2024') {
      setIsAdmin(true);
      localStorage.setItem(STORAGE_KEYS.ADMIN, 'true');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    localStorage.setItem(STORAGE_KEYS.ADMIN, 'false');
  };

  const resetFilters = () => {
    setFilters({
      livingStatus: 'all',
      gender: 'all',
      generation: 'all',
      branch: 'all',
      location: '',
      occupation: ''
    });
    setSearchQuery('');
    setSelectedBranch('all');
  };

  const resetToDefaultData = () => {
    const cleanMembers = getCleanInitialMembers();
    const cleanAlbums = getCleanInitialAlbums();
    const cleanProperties = getCleanInitialProperties();
    const cleanDocuments = getCleanInitialDocuments();

    setSelectedMemberId(null);
    resetFilters();

    setMembers(cleanMembers);
    setAlbums(cleanAlbums);
    setProperties(cleanProperties);
    setDocuments(cleanDocuments);

    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(cleanMembers));
    localStorage.setItem(STORAGE_KEYS.ALBUMS, JSON.stringify(cleanAlbums));
    localStorage.setItem(STORAGE_KEYS.PROPERTIES, JSON.stringify(cleanProperties));
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(cleanDocuments));
  };

  const clearAllMembersData = () => {
    setSelectedMemberId(null);
    resetFilters();
    setMembers([]);
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify([]));
  };

  const getMemberById = (id: string): FamilyMember | undefined => {
    if (!id) return undefined;
    return members.find(
      (m) => m.id === id || (m.memberId && m.memberId.toLowerCase() === id.toLowerCase())
    );
  };

  // Reciprocal linkage sync
  const syncReciprocalRelationships = (allMembers: FamilyMember[], targetMember: FamilyMember): FamilyMember[] => {
    const map = new Map<string, FamilyMember>();
    allMembers.forEach((m) => map.set(m.id, { ...m, spouseIds: [...m.spouseIds], childrenIds: [...m.childrenIds], siblingIds: [...m.siblingIds] }));

    map.set(targetMember.id, { ...targetMember, spouseIds: [...targetMember.spouseIds], childrenIds: [...targetMember.childrenIds], siblingIds: [...targetMember.siblingIds] });

    if (targetMember.fatherId) {
      const f = map.get(targetMember.fatherId);
      if (f && !f.childrenIds.includes(targetMember.id)) {
        f.childrenIds = [...f.childrenIds, targetMember.id];
        map.set(f.id, f);
      }
    }

    if (targetMember.motherId) {
      const m = map.get(targetMember.motherId);
      if (m && !m.childrenIds.includes(targetMember.id)) {
        m.childrenIds = [...m.childrenIds, targetMember.id];
        map.set(m.id, m);
      }
    }

    targetMember.childrenIds.forEach((childId) => {
      const child = map.get(childId);
      if (child) {
        if (targetMember.gender === 'female') {
          if (child.motherId !== targetMember.id) child.motherId = targetMember.id;
        } else {
          if (child.fatherId !== targetMember.id) child.fatherId = targetMember.id;
        }
        map.set(child.id, child);
      }
    });

    targetMember.spouseIds.forEach((sId) => {
      const spouse = map.get(sId);
      if (spouse && !spouse.spouseIds.includes(targetMember.id)) {
        spouse.spouseIds = [...spouse.spouseIds, targetMember.id];
        map.set(spouse.id, spouse);
      }
    });

    targetMember.siblingIds.forEach((sibId) => {
      const sibling = map.get(sibId);
      if (sibling && !sibling.siblingIds.includes(targetMember.id)) {
        sibling.siblingIds = [...sibling.siblingIds, targetMember.id];
        map.set(sibling.id, sibling);
      }
    });

    return Array.from(map.values());
  };

  const addMember = (mInput: Omit<FamilyMember, 'id' | 'memberId'> & { id?: string; memberId?: string }) => {
    const id = mInput.id || `m_${Date.now()}`;
    const memberId = mInput.memberId || `MB-${Math.floor(100 + Math.random() * 900)}`;
    const newMember: FamilyMember = {
      ...mInput,
      id,
      memberId,
      spouseIds: mInput.spouseIds || [],
      childrenIds: mInput.childrenIds || [],
      siblingIds: mInput.siblingIds || [],
      skills: mInput.skills || [],
      achievements: mInput.achievements || [],
      lifeEvents: mInput.lifeEvents || [],
      tags: mInput.tags || ['Family Member']
    };

    setMembers((prev) => syncReciprocalRelationships([...prev, newMember], newMember));
  };

  const bulkAddMembers = (newMembers: FamilyMember[], mode: 'append' | 'replace' = 'append') => {
    setMembers((prev) => {
      let combined: FamilyMember[] = [];

      if (mode === 'replace') {
        combined = newMembers.map((m) => ({ ...m, spouseIds: [...m.spouseIds], childrenIds: [...m.childrenIds], siblingIds: [...m.siblingIds] }));
      } else {
        // Map existing members by id and lowercase memberId
        const existingMap = new Map<string, FamilyMember>();
        prev.forEach((m) => {
          existingMap.set(m.id, m);
          if (m.memberId) existingMap.set(m.memberId.toLowerCase(), m);
        });

        const finalMap = new Map<string, FamilyMember>();
        // Add all existing members
        prev.forEach((m) => finalMap.set(m.id, { ...m, spouseIds: [...m.spouseIds], childrenIds: [...m.childrenIds], siblingIds: [...m.siblingIds] }));

        // Process incoming members
        newMembers.forEach((nm) => {
          const match = finalMap.get(nm.id) || (nm.memberId ? existingMap.get(nm.memberId.toLowerCase()) : undefined);
          if (match) {
            // Update existing member preserving internal ID
            finalMap.set(match.id, {
              ...match,
              ...nm,
              id: match.id,
              fatherId: nm.fatherId || match.fatherId,
              motherId: nm.motherId || match.motherId,
              spouseIds: nm.spouseIds.length > 0 ? nm.spouseIds : match.spouseIds,
              childrenIds: nm.childrenIds.length > 0 ? nm.childrenIds : match.childrenIds,
              siblingIds: nm.siblingIds.length > 0 ? nm.siblingIds : match.siblingIds
            });
          } else {
            finalMap.set(nm.id, { ...nm, spouseIds: [...nm.spouseIds], childrenIds: [...nm.childrenIds], siblingIds: [...nm.siblingIds] });
          }
        });

        combined = Array.from(finalMap.values());
      }

      // Re-link reciprocal relationships across combined dataset
      const memberMap = new Map<string, FamilyMember>();
      combined.forEach((m) => memberMap.set(m.id, { ...m, spouseIds: [...m.spouseIds], childrenIds: [...m.childrenIds], siblingIds: [...m.siblingIds] }));

      // Map string memberId -> internal id
      const memberIdToInternalIdMap = new Map<string, string>();
      combined.forEach((m) => {
        memberIdToInternalIdMap.set(m.id, m.id);
        if (m.memberId) memberIdToInternalIdMap.set(m.memberId.toLowerCase(), m.id);
      });

      // Pass 1: Resolve all relational fields to internal IDs and deduplicate
      combined.forEach((m) => {
        const target = memberMap.get(m.id)!;
        if (target.fatherId) {
          target.fatherId = memberIdToInternalIdMap.get(target.fatherId.toLowerCase()) || target.fatherId;
        }
        if (target.motherId) {
          target.motherId = memberIdToInternalIdMap.get(target.motherId.toLowerCase()) || target.motherId;
        }
        target.spouseIds = Array.from(new Set(
          target.spouseIds.map((s) => memberIdToInternalIdMap.get(s.toLowerCase()) || s).filter(Boolean)
        ));
        target.childrenIds = Array.from(new Set(
          target.childrenIds.map((c) => memberIdToInternalIdMap.get(c.toLowerCase()) || c).filter(Boolean)
        ));
        target.siblingIds = Array.from(new Set(
          target.siblingIds.map((s) => memberIdToInternalIdMap.get(s.toLowerCase()) || s).filter(Boolean)
        ));
      });

      // Pass 2: Sync reciprocal relationships
      combined.forEach((m) => {
        const target = memberMap.get(m.id)!;
        if (target.fatherId) {
          const father = memberMap.get(target.fatherId);
          if (father && !father.childrenIds.includes(target.id)) {
            father.childrenIds.push(target.id);
          }
        }
        if (target.motherId) {
          const mother = memberMap.get(target.motherId);
          if (mother && !mother.childrenIds.includes(target.id)) {
            mother.childrenIds.push(target.id);
          }
        }
        target.spouseIds.forEach((sId) => {
          const spouse = memberMap.get(sId);
          if (spouse && !spouse.spouseIds.includes(target.id)) {
            spouse.spouseIds.push(target.id);
          }
        });
        target.siblingIds.forEach((sId) => {
          const sibling = memberMap.get(sId);
          if (sibling && !sibling.siblingIds.includes(target.id)) {
            sibling.siblingIds.push(target.id);
          }
        });
      });

      return Array.from(memberMap.values());
    });
  };

  const updateMember = (updated: FamilyMember) => {
    setMembers((prev) => syncReciprocalRelationships(prev, updated));
  };

  const deleteMember = (id: string) => {
    setMembers((prev) => {
      return prev
        .filter((m) => m.id !== id)
        .map((m) => ({
          ...m,
          fatherId: m.fatherId === id ? undefined : m.fatherId,
          motherId: m.motherId === id ? undefined : m.motherId,
          spouseIds: m.spouseIds.filter((sId) => sId !== id),
          childrenIds: m.childrenIds.filter((cId) => cId !== id),
          siblingIds: m.siblingIds.filter((sId) => sId !== id)
        }));
    });
    if (selectedMemberId === id) setSelectedMemberId(null);
  };

  const addRelationship = (fromId: string, toId: string, relType: string) => {
    const fromMember = getMemberById(fromId);
    const toMember = getMemberById(toId);
    if (!fromMember || !toMember) return;

    let updatedFrom = { ...fromMember };
    let updatedTo = { ...toMember };

    switch (relType) {
      case 'father':
        updatedFrom.fatherId = toId;
        if (!updatedTo.childrenIds.includes(fromId)) updatedTo.childrenIds.push(fromId);
        break;
      case 'mother':
        updatedFrom.motherId = toId;
        if (!updatedTo.childrenIds.includes(fromId)) updatedTo.childrenIds.push(fromId);
        break;
      case 'son':
      case 'daughter':
        if (!updatedFrom.childrenIds.includes(toId)) updatedFrom.childrenIds.push(toId);
        if (updatedFrom.gender === 'female') updatedTo.motherId = fromId;
        else updatedTo.fatherId = fromId;
        break;
      case 'husband':
      case 'wife':
        if (!updatedFrom.spouseIds.includes(toId)) updatedFrom.spouseIds.push(toId);
        if (!updatedTo.spouseIds.includes(fromId)) updatedTo.spouseIds.push(fromId);
        break;
      case 'brother':
      case 'sister':
        if (!updatedFrom.siblingIds.includes(toId)) updatedFrom.siblingIds.push(toId);
        if (!updatedTo.siblingIds.includes(fromId)) updatedTo.siblingIds.push(fromId);
        break;
      default:
        break;
    }

    updateMember(updatedFrom);
    updateMember(updatedTo);
  };

  const addAlbum = (albumInput: Omit<GalleryAlbum, 'id' | 'createdAt'>) => {
    const newAlbum: GalleryAlbum = {
      ...albumInput,
      id: `alb_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setAlbums((prev) => [newAlbum, ...prev]);
  };

  const updateAlbum = (album: GalleryAlbum) => {
    setAlbums((prev) => prev.map((a) => (a.id === album.id ? album : a)));
  };

  const deleteAlbum = (id: string) => {
    setAlbums((prev) => prev.filter((a) => a.id !== id));
  };

  const addPhotoToAlbum = (albumId: string, url: string, caption: string, captionBn?: string) => {
    setAlbums((prev) =>
      prev.map((a) => {
        if (a.id !== albumId) return a;
        const newPhoto = {
          id: `p_${Date.now()}`,
          url,
          caption,
          captionBn,
          date: new Date().toISOString().split('T')[0],
          taggedMemberIds: []
        };
        return {
          ...a,
          photos: [...a.photos, newPhoto]
        };
      })
    );
  };

  const addProperty = (propInput: Omit<PropertyItem, 'id'>) => {
    const newProperty: PropertyItem = {
      ...propInput,
      id: `prop_${Date.now()}`
    };
    setProperties((prev) => [newProperty, ...prev]);
  };

  const updateProperty = (property: PropertyItem) => {
    setProperties((prev) => prev.map((p) => (p.id === property.id ? property : p)));
  };

  const deleteProperty = (id: string) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  };

  const addDocument = (docInput: Omit<DocumentItem, 'id'>) => {
    const newDoc: DocumentItem = {
      ...docInput,
      id: `doc_${Date.now()}`
    };
    setDocuments((prev) => [newDoc, ...prev]);
  };

  const updateDocument = (doc: DocumentItem) => {
    setDocuments((prev) => prev.map((d) => (d.id === doc.id ? doc : d)));
  };

  const deleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
  };

  const getFilteredMembers = (): FamilyMember[] => {
    return members.filter((m) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName =
          m.nameEn.toLowerCase().includes(q) ||
          m.nameBn.includes(q) ||
          (m.nickname && m.nickname.toLowerCase().includes(q)) ||
          (m.nicknameBn && m.nicknameBn.includes(q)) ||
          m.memberId.toLowerCase().includes(q) ||
          (m.profession && m.profession.toLowerCase().includes(q)) ||
          (m.professionBn && m.professionBn.includes(q)) ||
          (m.currentLocation && m.currentLocation.toLowerCase().includes(q)) ||
          (m.phone && m.phone.includes(q));

        if (!matchName) return false;
      }

      if (filters.branch !== 'all' && m.branch !== filters.branch) return false;
      if (selectedBranch !== 'all' && m.branch !== selectedBranch) return false;
      if (filters.livingStatus !== 'all' && m.livingStatus !== filters.livingStatus) return false;
      if (filters.gender !== 'all' && m.gender !== filters.gender) return false;
      if (filters.generation !== 'all' && m.generation.toString() !== filters.generation) return false;

      if (filters.location && m.currentLocation) {
        if (!m.currentLocation.toLowerCase().includes(filters.location.toLowerCase())) return false;
      }

      if (filters.occupation && m.profession) {
        if (!m.profession.toLowerCase().includes(filters.occupation.toLowerCase())) return false;
      }

      return true;
    });
  };

  const getMemberLineage = (id: string) => {
    const member = getMemberById(id);
    if (!member) return { parents: [], spouses: [], children: [], siblings: [], grandparents: [] };

    const parents: FamilyMember[] = [];
    if (member.fatherId) {
      const f = getMemberById(member.fatherId);
      if (f) parents.push(f);
    }
    if (member.motherId) {
      const m = getMemberById(member.motherId);
      if (m) parents.push(m);
    }

    const spouses = member.spouseIds.map((sId) => getMemberById(sId)).filter(Boolean) as FamilyMember[];
    const children = member.childrenIds.map((cId) => getMemberById(cId)).filter(Boolean) as FamilyMember[];
    const siblings = member.siblingIds.map((sId) => getMemberById(sId)).filter(Boolean) as FamilyMember[];

    const grandparents: FamilyMember[] = [];
    parents.forEach((parent) => {
      if (parent.fatherId) {
        const gf = getMemberById(parent.fatherId);
        if (gf && !grandparents.some((g) => g.id === gf.id)) grandparents.push(gf);
      }
      if (parent.motherId) {
        const gm = getMemberById(parent.motherId);
        if (gm && !grandparents.some((g) => g.id === gm.id)) grandparents.push(gm);
      }
    });

    return { parents, spouses, children, siblings, grandparents };
  };

  return (
    <FamilyContext.Provider
      value={{
        members,
        maxGeneration,
        albums,
        properties,
        documents,
        isAdmin,
        lang,
        currentTab,
        currentView,
        selectedMemberId,
        selectedBranch,
        searchQuery,
        filters,
        setLang,
        setCurrentTab,
        setCurrentView,
        setSelectedMemberId,
        setSelectedBranch,
        setSearchQuery,
        setFilters,
        resetFilters,
        addMember,
        bulkAddMembers,
        updateMember,
        deleteMember,
        addRelationship,
        loginAdmin,
        logoutAdmin,
        addAlbum,
        updateAlbum,
        deleteAlbum,
        addPhotoToAlbum,
        addProperty,
        updateProperty,
        deleteProperty,
        addDocument,
        updateDocument,
        deleteDocument,
        resetToDefaultData,
        clearAllMembersData,
        getMemberById,
        getFilteredMembers,
        getMemberLineage
      }}
    >
      {children}
    </FamilyContext.Provider>
  );
};

export const useFamily = () => {
  const context = useContext(FamilyContext);
  if (!context) {
    throw new Error('useFamily must be used within a FamilyProvider');
  }
  return context;
};
