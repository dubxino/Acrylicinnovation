export type ExternalUrl = `https://${string}` | "";
export type SiteUrl =
  | `https://${string}`
  | `http://localhost${string}`
  | `http://127.0.0.1${string}`;

export type SiteLogoConfig = {
  enabled: boolean;
  src: `/${string}`;
  alt: string;
  width: number;
  height: number;
};

export type ContactConfig = {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  city: string;
  country: string;
};

export type SocialConfig = {
  instagram: ExternalUrl;
  linkedin: ExternalUrl;
  facebook: ExternalUrl;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  description: string;
  url: SiteUrl;
  logo: SiteLogoConfig;
  contact: ContactConfig;
  social: SocialConfig;
};
