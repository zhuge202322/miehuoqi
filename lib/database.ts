import "server-only";

import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import type { CmsData } from "./cms-types";

const seedDataPath = path.join(process.cwd(), "data", "cms.json");
const legacyAuthPath = path.join(process.cwd(), "data", "admin-auth.json");

type AdminAuthSeed = {
  passwordHash: string;
  sessionVersion: string;
  updatedAt: string;
};

function databasePath() {
  const configuredPath = process.env.SQLITE_DATABASE_PATH?.trim();
  return path.resolve(process.cwd(), configuredPath || "data/miehuoqi.sqlite");
}

function createSchema(database: Database.Database) {
  database.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS cms_meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS product_categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1))
    );

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category_id TEXT NOT NULL,
      agent TEXT NOT NULL DEFAULT '',
      format TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      source_url TEXT NOT NULL DEFAULT '',
      models_json TEXT NOT NULL DEFAULT '[]',
      standards_json TEXT NOT NULL DEFAULT '[]',
      temperature TEXT NOT NULL DEFAULT '',
      pressure TEXT NOT NULL DEFAULT '',
      charge TEXT NOT NULL DEFAULT '',
      rating TEXT NOT NULL DEFAULT '',
      summary TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
      FOREIGN KEY (category_id) REFERENCES product_categories(id)
        ON UPDATE CASCADE ON DELETE RESTRICT
    );

    CREATE TABLE IF NOT EXISTS company_settings (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      site_name TEXT NOT NULL,
      site_tagline TEXT NOT NULL DEFAULT '',
      logo TEXT NOT NULL DEFAULT '',
      legal_name TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL DEFAULT '',
      whatsapp TEXT NOT NULL DEFAULT '',
      address TEXT NOT NULL DEFAULT '',
      source_profile TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS section_images (
      id TEXT PRIMARY KEY,
      page TEXT NOT NULL,
      section TEXT NOT NULL,
      label TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      alt TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1))
    );

    CREATE TABLE IF NOT EXISTS admin_auth (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      password_hash TEXT NOT NULL,
      session_version TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
    CREATE INDEX IF NOT EXISTS idx_categories_sort ON product_categories(sort_order);
    CREATE INDEX IF NOT EXISTS idx_products_sort ON products(sort_order);
    CREATE INDEX IF NOT EXISTS idx_section_images_page_section
      ON section_images(page, section, sort_order);
  `);
}

function readJsonFile<T>(filePath: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

function seedCmsData(database: Database.Database, data: CmsData) {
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
  const insertCompany = database.prepare(`
    INSERT INTO company_settings (
      id, site_name, site_tagline, logo, legal_name, phone, email, whatsapp, address, source_profile
    ) VALUES (
      1, @siteName, @siteTagline, @logo, @legalName, @phone, @email, @whatsapp, @address, @sourceProfile
    )
  `);
  const insertImage = database.prepare(`
    INSERT INTO section_images (id, page, section, label, image, alt, sort_order, active)
    VALUES (@id, @page, @section, @label, @image, @alt, @sortOrder, @active)
  `);

  for (const category of data.categories) {
    insertCategory.run({ ...category, active: Number(category.active) });
  }
  for (const product of data.products) {
    insertProduct.run({
      ...product,
      active: Number(product.active),
      modelsJson: JSON.stringify(product.models),
      standardsJson: JSON.stringify(product.standards)
    });
  }
  insertCompany.run(data.company);
  for (const image of data.sectionImages) {
    insertImage.run({ ...image, active: Number(image.active) });
  }
  database.prepare("INSERT OR REPLACE INTO cms_meta (key, value) VALUES ('version', ?)").run(String(data.version));
  database.prepare("INSERT OR REPLACE INTO cms_meta (key, value) VALUES ('updated_at', ?)").run(data.updatedAt);
}

function initializeData(database: Database.Database) {
  const initialize = database.transaction(() => {
    const companyExists = database.prepare("SELECT 1 FROM company_settings WHERE id = 1").get();
    if (!companyExists) {
      const seedData = readJsonFile<CmsData>(seedDataPath);
      if (!seedData) throw new Error(`CMS seed data not found at ${seedDataPath}`);
      seedCmsData(database, seedData);
    }

    const authExists = database.prepare("SELECT 1 FROM admin_auth WHERE id = 1").get();
    if (!authExists) {
      const legacyAuth = readJsonFile<AdminAuthSeed>(legacyAuthPath);
      if (legacyAuth) {
        database.prepare(`
          INSERT INTO admin_auth (id, password_hash, session_version, updated_at)
          VALUES (1, @passwordHash, @sessionVersion, @updatedAt)
        `).run(legacyAuth);
      }
    }
  });
  initialize.immediate();
}

function openDatabase() {
  const filePath = databasePath();
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const database = new Database(filePath);
  createSchema(database);
  initializeData(database);
  return database;
}

const globalDatabase = globalThis as typeof globalThis & {
  miehuoqiDatabase?: Database.Database;
};

export function getDatabase() {
  globalDatabase.miehuoqiDatabase ??= openDatabase();
  return globalDatabase.miehuoqiDatabase;
}

export function getDatabasePath() {
  return databasePath();
}
