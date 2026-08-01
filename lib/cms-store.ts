import "server-only";

import path from "node:path";
import type { CmsData, PublicContent, SectionImage } from "./cms-types";
import { readPersistentText, writePersistentText } from "./persistent-storage";

const dataPath = path.join(process.cwd(), "data", "cms.json");
const dataBlobPath = "cms/cms.json";

function byOrder<T extends { sortOrder: number }>(left: T, right: T) {
  return left.sortOrder - right.sortOrder;
}

export async function getCmsData(): Promise<CmsData> {
  const raw = await readPersistentText(dataBlobPath, dataPath);
  if (!raw) throw new Error("CMS data is unavailable");
  return JSON.parse(raw) as CmsData;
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

  await writePersistentText(
    dataBlobPath,
    dataPath,
    `${JSON.stringify(nextData, null, 2)}\n`
  );
  return nextData;
}

export function findSectionImage(
  images: SectionImage[],
  page: string,
  section: string
) {
  return images.find((item) => item.page === page && item.section === section);
}
