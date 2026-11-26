/**
 * Central website configuration.
 * Environment-specific values are managed through environment variables.
 */

const digitsOnly = (value: string) => value.replace(/[^\d]/g, '');

const stripTrailingSlash = (value: string) =>
  value.replace(/\/+$/, '');

export const siteConfig = {
  brand: {
    name: 'Mechanical Hardware Workshop',

    tagline: 'Precision. Quality. Reliability.',

    subTagline:
      'Your trusted destination for mechanical hardware, industrial components and custom manufacturing.',

    description:
      'Mechanical Hardware Workshop supplies quality mechanical components, industrial hardware and custom-manufactured parts for engineering and industrial requirements.',
  },

  contact: {
    whatsappNumber: digitsOnly(
      import.meta.env.VITE_WHATSAPP_NUMBER ?? '',
    ),

    supportEmail:
      import.meta.env.VITE_SUPPORT_EMAIL || '',

    instagramUrl:
      import.meta.env.VITE_INSTAGRAM_URL || '',
  },

  siteUrl: stripTrailingSlash(
    import.meta.env.VITE_SITE_URL || 'http://localhost:5173',
  ),

  cloudinary: {
    cloudName:
      import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '',
  },

  analyticsId:
    import.meta.env.VITE_ANALYTICS_ID || '',

  currency: 'INR' as const,

  currencySymbol: '₹',

  upload: {
    maxSizeBytes: 10 * 1024 * 1024,

    allowedMimeTypes: [
      'image/png',
      'image/jpeg',
      'image/webp',
      'application/pdf',
    ] as const,
  },

  quantity: {
    min: 1,
    max: 20,
  },
} as const;