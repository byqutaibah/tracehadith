export const SITE_URL = 'https://tracehadith.com';
export const SITE_NAME_EN = 'Trace Hadith';
export const SITE_NAME_AR = 'تتبع الحديث';

export const SISTER_SITE_URL = 'https://tazkiyahlibrary.com';
export const SISTER_SITE_EN = 'Tazkiyah Library';
export const SISTER_SITE_AR = 'مكتبة التزكية';

/**
 * Contact and optional future community links.
 * Leave empty to omit optional links from templates.
 */
export const CONTACT_EMAIL = 'contact@tracehadith.com';
export const COMMUNITY_HUB_URL = '';

/**
 * Public GitHub repository URL.
 */
export const OPEN_DATA_REPO_URL = 'https://github.com/byqutaibah/tracehadith';

export interface SupportConfig {
  active: boolean;
  donationUrl: string;
  monthlyUrl: string;
  updatedAt: string;
}

export const SUPPORT_CONFIG: SupportConfig = {
  active: true,
  donationUrl: 'https://github.com/sponsors/byqutaibah?frequency=one-time',
  monthlyUrl: 'https://github.com/sponsors/byqutaibah?frequency=recurring',
  updatedAt: '2026-12-28',
};
