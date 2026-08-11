export const MALE_SILHOUETTE_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect width="128" height="128" fill="%23283618" rx="28"/><path fill="%23FFFFFF" fill-opacity="0.85" d="M64 22a22 22 0 1 0 0 44 22 22 0 0 0 0-44zm0 50c-26 0-44 15-44 30v8h88v-8c0-15-18-30-44-30z"/></svg>`;

export const FEMALE_SILHOUETTE_SVG = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect width="128" height="128" fill="%23BC6C25" rx="28"/><path fill="%23FFFFFF" fill-opacity="0.85" d="M64 22a22 22 0 1 0 0 44 22 22 0 0 0 0-44zm0 50c-26 0-44 15-44 30v8h88v-8c0-15-18-30-44-30z"/></svg>`;

/**
 * Generates a clean, dignified SVG avatar with elegant initials on a rich earth-toned background.
 */
export function createCleanInitialsAvatar(name: string = 'Member', gender: string = 'male'): string {
  const isFemale = gender === 'female';
  const bgHex = isFemale ? '#BC6C25' : '#283618';

  // Extract clean 1-2 letter initials
  const cleanName = name.replace(/^(Sheikh|Chowdhury|Miah|Md|Most|Begum|Sultana)\s+/i, '').trim();
  const parts = cleanName.split(/\s+/).filter(Boolean);
  let initials = parts[0] ? parts[0][0] : name[0] || 'M';
  if (parts.length > 1 && parts[parts.length - 1]) {
    initials += parts[parts.length - 1][0];
  } else if (cleanName.length > 1) {
    initials += cleanName[1];
  }
  initials = initials.toUpperCase();

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
    <rect width="128" height="128" fill="${bgHex}" rx="28" />
    <path fill="#FFFFFF" fill-opacity="0.18" d="M64 22a22 22 0 1 0 0 44 22 22 0 0 0 0-44zm0 50c-26 0-44 15-44 30v8h88v-8c0-15-18-30-44-30z" />
    <text x="64" y="68" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="34" font-weight="700" fill="#FFFFFF" text-anchor="middle" dominant-baseline="central" letter-spacing="1">${initials}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Returns the photo URL if available and valid (non-cartoon, non-stock photo), or a clean, dignified initials SVG avatar.
 */
export function getMemberPhoto(photo?: string, gender?: string, name?: string): string {
  if (
    photo &&
    photo.trim().length > 0 &&
    !photo.includes('dicebear.com') &&
    !photo.includes('croodles') &&
    !photo.includes('unsplash.com')
  ) {
    return photo;
  }
  return createCleanInitialsAvatar(name || 'Member', gender || 'male');
}
