import { FamilyMember } from '../types/family';
import { MALE_SILHOUETTE_SVG, FEMALE_SILHOUETTE_SVG } from './avatar';

export interface CSVParseResult {
  members: FamilyMember[];
  errors: string[];
  totalRows: number;
}

/**
 * Generates a clean CSV Template that can be opened and edited in Microsoft Excel or Google Sheets.
 */
export function generateCSVTemplate(): string {
  const headers = [
    'MemberID',
    'Name_EN',
    'Name_BN',
    'Gender',
    'Generation',
    'Branch',
    'LivingStatus',
    'FatherID',
    'MotherID',
    'SpouseIDs',
    'ChildrenIDs',
    'SiblingIDs',
    'DOB',
    'DOD',
    'Profession',
    'Phone',
    'Email',
    'CurrentLocation',
    'PhotoURL',
    'Bio'
  ];

  const sampleRows = [
    [
      'MB-101',
      'Sheikh Ahmad Miah',
      'শেখ আহমদ মিয়া',
      'male',
      '1',
      'Ahmad Branch',
      'deceased',
      '',
      '',
      '',
      'MB-102, MB-103',
      '',
      '1800',
      '1875',
      'Pioneer Landowner',
      '',
      '',
      'Garamara, Sonagazi, Feni',
      '',
      'Founding member of Ahmad branch in Garamara.'
    ],
    [
      'MB-102',
      'Sheikh Rashid Ahmad Miah',
      'শেখ রশিদ আহমদ মিয়া',
      'male',
      '2',
      'Ahmad Branch',
      'deceased',
      'MB-101',
      '',
      '',
      'MB-104',
      'MB-103',
      '1835',
      '1905',
      'Estate Supervisor',
      '',
      '',
      'Garamara, Sonagazi, Feni',
      '',
      'Son of Sheikh Ahmad Miah.'
    ],
    [
      'MB-103',
      'Fatema Khatun',
      'ফাতেমা খাতুন',
      'female',
      '2',
      'Ahmad Branch',
      'deceased',
      'MB-101',
      '',
      '',
      '',
      'MB-102',
      '1840',
      '1910',
      'Homemaker',
      '',
      '',
      'Feni, Bangladesh',
      '',
      'Daughter of Sheikh Ahmad Miah.'
    ]
  ];

  const csvRows = [
    headers.join(','),
    ...sampleRows.map((row) =>
      row.map((val) => `"${val.replace(/"/g, '""')}"`).join(',')
    )
  ];

  return csvRows.join('\n');
}

/**
 * Converts a list of FamilyMember objects into a clean CSV string with all 20 relational columns.
 */
export function exportMembersToCSV(members: FamilyMember[]): string {
  const headers = [
    'MemberID',
    'Name_EN',
    'Name_BN',
    'Gender',
    'Generation',
    'Branch',
    'LivingStatus',
    'FatherID',
    'MotherID',
    'SpouseIDs',
    'ChildrenIDs',
    'SiblingIDs',
    'DOB',
    'DOD',
    'Profession',
    'Phone',
    'Email',
    'CurrentLocation',
    'PhotoURL',
    'Bio'
  ];

  // Map internal ID -> MemberID string (or fallback to id)
  const idToMemberIdMap = new Map<string, string>();
  members.forEach((m) => {
    if (m.memberId) idToMemberIdMap.set(m.memberId.toLowerCase(), m.memberId);
    idToMemberIdMap.set(m.id.toLowerCase(), m.memberId || m.id);
  });

  const getMemberIdStr = (id?: string) => {
    if (!id) return '';
    return idToMemberIdMap.get(id.toLowerCase()) || id;
  };

  const getMemberIdsListStr = (ids?: string[]) => {
    if (!ids || ids.length === 0) return '';
    return ids.map((id) => idToMemberIdMap.get(id.toLowerCase()) || id).join(', ');
  };

  const rows = members.map((m) => [
    m.memberId || '',
    m.nameEn || '',
    m.nameBn || '',
    m.gender || 'male',
    m.generation?.toString() || '1',
    m.branch || '',
    m.livingStatus || 'living',
    getMemberIdStr(m.fatherId),
    getMemberIdStr(m.motherId),
    getMemberIdsListStr(m.spouseIds),
    getMemberIdsListStr(m.childrenIds),
    getMemberIdsListStr(m.siblingIds),
    m.dob || '',
    m.dod || '',
    m.profession || '',
    m.phone || '',
    m.email || '',
    m.currentLocation || '',
    m.photo && !m.photo.startsWith('data:image/svg+xml') ? m.photo : '',
    m.bio || ''
  ]);

  const csvRows = [
    headers.join(','),
    ...rows.map((row) =>
      row.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(',')
    )
  ];

  return csvRows.join('\n');
}

/**
 * Downloads the CSV Template or current Family Tree data to user's computer.
 */
export function downloadCSVTemplate(members?: FamilyMember[]) {
  const content = members && members.length > 0 ? exportMembersToCSV(members) : generateCSVTemplate();
  const dateStr = new Date().toISOString().slice(0, 10);
  const fileName = members && members.length > 0
    ? `Miah_Bari_Family_Tree_Export_${dateStr}.csv`
    : 'Miah_Bari_Family_Tree_Template.csv';

  const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Parses raw CSV or TSV string into structured FamilyMember objects.
 */
export function parseCSVToMembers(csvText: string, existingMembers: FamilyMember[] = []): CSVParseResult {
  const errors: string[] = [];
  const parsedMembers: FamilyMember[] = [];

  // Normalize lines and handle quotes
  const lines = csvText.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length < 2) {
    return {
      members: [],
      errors: ['The uploaded CSV file is empty or missing headers.'],
      totalRows: 0
    };
  }

  // Parse a single CSV row handling quoted commas
  const parseRow = (text: string): string[] => {
    const result: string[] = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (char === '"') {
        if (inQuotes && text[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if ((char === ',' || char === '\t') && !inQuotes) {
        result.push(cur.trim());
        cur = '';
      } else {
        cur += char;
      }
    }
    result.push(cur.trim());
    return result;
  };

  const rawHeaders = parseRow(lines[0]).map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));

  // Column map
  const getIndex = (possibleNames: string[]) => {
    // 1. Try exact match first
    const exactMatch = rawHeaders.findIndex((h) => possibleNames.some((p) => h === p));
    if (exactMatch !== -1) return exactMatch;
    // 2. Fallback to substring match
    return rawHeaders.findIndex((h) => possibleNames.some((p) => h.includes(p)));
  };

  const idIdx = getIndex(['memberid', 'id']);
  const nameEnIdx = getIndex(['nameen', 'nameenglish', 'name']);
  const nameBnIdx = getIndex(['namebn', 'namebengali', 'banglaname']);
  const genderIdx = getIndex(['gender', 'sex']);
  const genIdx = getIndex(['generation', 'gen']);
  const branchIdx = getIndex(['branch']);
  const statusIdx = getIndex(['livingstatus', 'status', 'living']);
  const fatherIdx = getIndex(['fatherid', 'father']);
  const motherIdx = getIndex(['motherid', 'mother']);
  const spouseIdx = getIndex(['spouseids', 'spouses', 'spouse']);
  const childrenIdx = getIndex(['childrenids', 'children', 'child']);
  const siblingIdx = getIndex(['siblingids', 'siblings', 'sibling']);
  const dobIdx = getIndex(['dob', 'birthyear', 'birth']);
  const dodIdx = getIndex(['dod', 'deathyear', 'death']);
  const profIdx = getIndex(['profession', 'occupation', 'job']);
  const phoneIdx = getIndex(['phone', 'mobile', 'contact']);
  const emailIdx = getIndex(['email']);
  const locIdx = getIndex(['currentlocation', 'location', 'address']);
  const photoIdx = getIndex(['photourl', 'photo', 'image']);
  const bioIdx = getIndex(['bio', 'description', 'notes']);

  // Map memberId / string code to unique ID
  const existingIdMap = new Map<string, string>();
  existingMembers.forEach((m) => {
    if (m.memberId) existingIdMap.set(m.memberId.toLowerCase(), m.id);
    if (m.id) existingIdMap.set(m.id.toLowerCase(), m.id);
  });

  const parseIdList = (str: string): string[] => {
    if (!str) return [];
    return str
      .split(/[,|;]/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  };

  for (let i = 1; i < lines.length; i++) {
    const row = parseRow(lines[i]);
    if (row.length === 0 || row.every((val) => val === '')) continue;

    const nameEn = nameEnIdx >= 0 ? row[nameEnIdx] : '';
    if (!nameEn) {
      errors.push(`Row ${i + 1}: Skipped row due to missing English name.`);
      continue;
    }

    const memberId = idIdx >= 0 && row[idIdx] ? row[idIdx] : `MB-${100 + i}`;
    
    // Check if this MemberID or ID matches an existing member in state
    const existingMatchId = existingIdMap.get(memberId.toLowerCase());
    const internalId = existingMatchId || `m-csv-${Date.now()}-${i}-${Math.random().toString(36).substr(2, 4)}`;

    existingIdMap.set(memberId.toLowerCase(), internalId);
    existingIdMap.set(internalId.toLowerCase(), internalId);

    const genderRaw = genderIdx >= 0 ? row[genderIdx].toLowerCase() : 'male';
    const gender: 'male' | 'female' = genderRaw.includes('f') || genderRaw.includes('মহিলা') ? 'female' : 'male';

    const genVal = genIdx >= 0 ? parseInt(row[genIdx], 10) : 1;
    const generation = isNaN(genVal) ? 1 : genVal;

    const statusRaw = statusIdx >= 0 ? row[statusIdx].toLowerCase() : 'living';
    const livingStatus: 'living' | 'deceased' = statusRaw.includes('dec') || statusRaw.includes('মৃত') ? 'deceased' : 'living';

    const photoRaw = photoIdx >= 0 ? row[photoIdx] : '';
    let photo = '';
    if (photoRaw && (photoRaw.startsWith('http') || photoRaw.startsWith('data:'))) {
      photo = photoRaw;
    } else if (existingMatchId) {
      const ex = existingMembers.find((m) => m.id === existingMatchId);
      if (ex && ex.photo) photo = ex.photo;
    }
    if (!photo) {
      photo = gender === 'female' ? FEMALE_SILHOUETTE_SVG : MALE_SILHOUETTE_SVG;
    }

    const member: FamilyMember = {
      id: internalId,
      memberId,
      nameEn,
      nameBn: nameBnIdx >= 0 && row[nameBnIdx] ? row[nameBnIdx] : nameEn,
      gender,
      generation,
      branch: branchIdx >= 0 && row[branchIdx] ? row[branchIdx] : 'General Branch',
      livingStatus,
      fatherId: fatherIdx >= 0 ? row[fatherIdx] : undefined,
      motherId: motherIdx >= 0 ? row[motherIdx] : undefined,
      spouseIds: spouseIdx >= 0 ? parseIdList(row[spouseIdx]) : [],
      childrenIds: childrenIdx >= 0 ? parseIdList(row[childrenIdx]) : [],
      siblingIds: siblingIdx >= 0 ? parseIdList(row[siblingIdx]) : [],
      dob: dobIdx >= 0 ? row[dobIdx] : undefined,
      dod: dodIdx >= 0 ? row[dodIdx] : undefined,
      profession: profIdx >= 0 ? row[profIdx] : undefined,
      phone: phoneIdx >= 0 ? row[phoneIdx] : undefined,
      email: emailIdx >= 0 ? row[emailIdx] : undefined,
      currentLocation: locIdx >= 0 ? row[locIdx] : undefined,
      photo,
      bio: bioIdx >= 0 ? row[bioIdx] : undefined,
      skills: [],
      achievements: [],
      lifeEvents: [],
      tags: ['Imported CSV']
    };

    parsedMembers.push(member);
  }

  // Second pass: resolve string FatherIDs / SpouseIDs / ChildrenIDs to internal IDs with deduplication
  const resolvedMembers = parsedMembers.map((m) => {
    const resolvedFather = m.fatherId ? (existingIdMap.get(m.fatherId.toLowerCase()) || m.fatherId) : undefined;
    const resolvedMother = m.motherId ? (existingIdMap.get(m.motherId.toLowerCase()) || m.motherId) : undefined;
    const resolvedSpouses = Array.from(new Set(m.spouseIds.map((id) => existingIdMap.get(id.toLowerCase()) || id).filter(Boolean)));
    const resolvedChildren = Array.from(new Set(m.childrenIds.map((id) => existingIdMap.get(id.toLowerCase()) || id).filter(Boolean)));
    const resolvedSiblings = Array.from(new Set(m.siblingIds.map((id) => existingIdMap.get(id.toLowerCase()) || id).filter(Boolean)));

    return {
      ...m,
      fatherId: resolvedFather,
      motherId: resolvedMother,
      spouseIds: resolvedSpouses,
      childrenIds: resolvedChildren,
      siblingIds: resolvedSiblings
    };
  });

  // Third pass: auto-wire reciprocal father/children/mother/spouse/sibling relationships
  resolvedMembers.forEach((child) => {
    if (child.fatherId) {
      const father = resolvedMembers.find((f) => f.id === child.fatherId);
      if (father && !father.childrenIds.includes(child.id)) {
        father.childrenIds.push(child.id);
      }
    }
    if (child.motherId) {
      const mother = resolvedMembers.find((m) => m.id === child.motherId);
      if (mother && !mother.childrenIds.includes(child.id)) {
        mother.childrenIds.push(child.id);
      }
    }
    child.spouseIds.forEach((sId) => {
      const spouse = resolvedMembers.find((s) => s.id === sId);
      if (spouse && !spouse.spouseIds.includes(child.id)) {
        spouse.spouseIds.push(child.id);
      }
    });
    child.siblingIds.forEach((sibId) => {
      const sibling = resolvedMembers.find((s) => s.id === sibId);
      if (sibling && !sibling.siblingIds.includes(child.id)) {
        sibling.siblingIds.push(child.id);
      }
    });
  });

  return {
    members: resolvedMembers,
    errors,
    totalRows: parsedMembers.length
  };
}
