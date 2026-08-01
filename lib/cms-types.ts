export type ProductCategory = {
  id: string;
  name: string;
  description: string;
  sortOrder: number;
  active: boolean;
};

export type ProductRecord = {
  id: string;
  name: string;
  categoryId: string;
  agent: string;
  format: string;
  image: string;
  sourceUrl: string;
  models: string[];
  standards: string[];
  temperature: string;
  pressure: string;
  charge: string;
  rating: string;
  summary: string;
  sortOrder: number;
  active: boolean;
};

export type CompanySettings = {
  siteName: string;
  siteTagline: string;
  logo: string;
  legalName: string;
  phone: string;
  email: string;
  whatsapp: string;
  address: string;
  sourceProfile: string;
};

export type SectionImage = {
  id: string;
  page: string;
  section: string;
  label: string;
  image: string;
  alt: string;
  sortOrder: number;
  active: boolean;
};

export type CmsData = {
  version: number;
  categories: ProductCategory[];
  products: ProductRecord[];
  company: CompanySettings;
  sectionImages: SectionImage[];
  updatedAt: string;
};

export type PublicProduct = ProductRecord & {
  category: string;
};

export type PublicContent = Omit<CmsData, "products"> & {
  products: PublicProduct[];
};
