import "server-only";

import type { CmsData, PublicContent, SectionImage } from "./cms-types";
import { getDatabase } from "./database";

function byOrder<T extends { sortOrder: number }>(left: T, right: T) {
  return left.sortOrder - right.sortOrder;
}

export async function getCmsData(): Promise<CmsData> {
  const database = getDatabase();
  const categories = database.prepare(`
    SELECT id, name, description, sort_order AS sortOrder, active
    FROM product_categories ORDER BY sort_order, id
  `).all() as Array<Omit<CmsData["categories"][number], "active"> & { active: number }>;
  const products = database.prepare(`
    SELECT
      id, name, category_id AS categoryId, agent, format, image,
      source_url AS sourceUrl, models_json AS modelsJson,
      standards_json AS standardsJson, temperature, pressure, charge,
      rating, summary, sort_order AS sortOrder, active
    FROM products ORDER BY sort_order, id
  `).all() as Array<Omit<CmsData["products"][number], "active" | "models" | "standards"> & {
    active: number;
    modelsJson: string;
    standardsJson: string;
  }>;
  const company = database.prepare(`
    SELECT
      site_name AS siteName, site_tagline AS siteTagline, logo,
      legal_name AS legalName, phone, email, whatsapp, address,
      source_profile AS sourceProfile
    FROM company_settings WHERE id = 1
  `).get() as CmsData["company"] | undefined;
  const sectionImages = database.prepare(`
    SELECT id, page, section, label, image, alt, sort_order AS sortOrder, active
    FROM section_images ORDER BY sort_order, id
  `).all() as Array<Omit<CmsData["sectionImages"][number], "active"> & { active: number }>;
  const metaRows = database.prepare("SELECT key, value FROM cms_meta").all() as Array<{
    key: string;
    value: string;
  }>;
  const meta = Object.fromEntries(metaRows.map((row) => [row.key, row.value]));

  if (!company) throw new Error("CMS company settings are unavailable");
  return {
    version: Number(meta.version || 1),
    categories: categories.map((item) => ({ ...item, active: Boolean(item.active) })),
    products: products.map(({ modelsJson, standardsJson, ...item }) => ({
      ...item,
      active: Boolean(item.active),
      models: JSON.parse(modelsJson) as string[],
      standards: JSON.parse(standardsJson) as string[]
    })),
    company,
    sectionImages: sectionImages.map((item) => ({ ...item, active: Boolean(item.active) })),
    updatedAt: meta.updated_at || new Date(0).toISOString()
  };
}

export async function getPublicContent(): Promise<PublicContent> {
  const data = await getCmsData();
  const categories = data.categories.filter((item) => item.active).sort(byOrder);
  const categoriesById = new Map(categories.map((item) => [item.id, item.name]));
  const products = data.products
    .filter((item) => item.active && categoriesById.has(item.categoryId))
    .sort(byOrder)
    .map((item) => ({
      ...item,
      category: categoriesById.get(item.categoryId) ?? "Uncategorized"
    }));

  return {
    ...data,
    categories,
    products,
    sectionImages: data.sectionImages.filter((item) => item.active).sort(byOrder)
  };
}

export async function saveCmsData(data: CmsData) {
  const nextData: CmsData = {
    ...data,
    version: 1,
    updatedAt: new Date().toISOString()
  };

  const database = getDatabase();
  const insertCategory = database.prepare(`
    INSERT INTO product_categories (id, name, description, sort_order, active)
    VALUES (@id, @name, @description, @sortOrder, @active)
  `);
  const insertProduct = database.prepare(`
    INSERT INTO products (
      id, name, category_id, agent, format, image, source_url, models_json,
      standards_json, temperature, pressure, charge, rating, summary, sort_order, active
    ) VALUES (
      @id, @name, @categoryId, @agent, @format, @image, @sourceUrl, @modelsJson,
      @standardsJson, @temperature, @pressure, @charge, @rating, @summary, @sortOrder, @active
    )
  `);
  const insertImage = database.prepare(`
    INSERT INTO section_images (id, page, section, label, image, alt, sort_order, active)
    VALUES (@id, @page, @section, @label, @image, @alt, @sortOrder, @active)
  `);
  const replaceCompany = database.prepare(`
    INSERT OR REPLACE INTO company_settings (
      id, site_name, site_tagline, logo, legal_name, phone, email, whatsapp, address, source_profile
    ) VALUES (
      1, @siteName, @siteTagline, @logo, @legalName, @phone, @email, @whatsapp, @address, @sourceProfile
    )
  `);

  database.transaction(() => {
    database.prepare("DELETE FROM products").run();
    database.prepare("DELETE FROM product_categories").run();
    database.prepare("DELETE FROM section_images").run();
    for (const category of nextData.categories) {
      insertCategory.run({ ...category, active: Number(category.active) });
    }
    for (const product of nextData.products) {
      insertProduct.run({
        ...product,
        active: Number(product.active),
        modelsJson: JSON.stringify(product.models),
        standardsJson: JSON.stringify(product.standards)
      });
    }
    replaceCompany.run(nextData.company);
    for (const image of nextData.sectionImages) {
      insertImage.run({ ...image, active: Number(image.active) });
    }
    database.prepare("INSERT OR REPLACE INTO cms_meta (key, value) VALUES ('version', ?)").run(String(nextData.version));
    database.prepare("INSERT OR REPLACE INTO cms_meta (key, value) VALUES ('updated_at', ?)").run(nextData.updatedAt);
  })();
  return nextData;
}

export function findSectionImage(
  images: SectionImage[],
  page: string,
  section: string
) {
  return images.find((item) => item.page === page && item.section === section);
}
