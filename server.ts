import express from "express";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import { ORIGINAL_STORIES_PART_1, type SeedStoryData } from "./src/data/storiesPart1.ts";
import { ORIGINAL_STORIES_PART_2 } from "./src/data/storiesPart2.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("moonlight.db");

db.pragma("foreign_keys = ON");

const CANONICAL_CATEGORIES = [
  "Bedtime Stories",
  "Fairy Tales",
  "Magical Adventures",
  "Nature Stories",
  "Animal Stories",
  "Friendship & Kindness",
  "Dreams & Imagination",
  "Classic Tales",
] as const;

// --- Base Database Schema ---
db.exec(`
  CREATE TABLE IF NOT EXISTS parents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS children (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    parent_id INTEGER,
    name TEXT,
    avatar TEXT,
    age_group TEXT,
    FOREIGN KEY(parent_id) REFERENCES parents(id)
  );

  CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    story_id TEXT,
    title TEXT,
    subtitle TEXT DEFAULT '',
    author TEXT,
    category TEXT,
    age_group TEXT,
    reading_duration TEXT DEFAULT '4 min read',
    page_count INTEGER DEFAULT 0,
    access_status TEXT DEFAULT 'free',
    cover_url TEXT,
    description TEXT,
    final_moral TEXT DEFAULT '',
    publication_status TEXT DEFAULT 'published',
    language TEXT DEFAULT 'en',
    collection TEXT DEFAULT 'PETALS Little Tales',
    featured INTEGER DEFAULT 0,
    is_popular INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS pages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book_id INTEGER,
    page_number INTEGER,
    image_url TEXT,
    image_orientation TEXT DEFAULT 'landscape',
    image_position TEXT DEFAULT 'center',
    layout TEXT DEFAULT 'split-left',
    content TEXT,
    caption TEXT DEFAULT '',
    alt_text TEXT DEFAULT '',
    illustration_spec TEXT DEFAULT '',
    audio_url TEXT DEFAULT '',
    timestamps TEXT DEFAULT '[]',
    FOREIGN KEY(book_id) REFERENCES books(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    child_id INTEGER,
    book_id INTEGER,
    last_page INTEGER DEFAULT 1,
    completed BOOLEAN DEFAULT 0,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(child_id) REFERENCES children(id) ON DELETE CASCADE,
    FOREIGN KEY(book_id) REFERENCES books(id) ON DELETE CASCADE
  );
`);

function ensureColumns(tableName: string, columns: Record<string, string>) {
  const existing = db
    .prepare(`PRAGMA table_info(${tableName})`)
    .all() as Array<{ name: string }>;
  const existingNames = new Set(existing.map((col) => col.name));

  for (const [colName, colDef] of Object.entries(columns)) {
    if (!existingNames.has(colName)) {
      db.exec(`ALTER TABLE ${tableName} ADD COLUMN ${colName} ${colDef}`);
    }
  }
}

ensureColumns("books", {
  story_id: "TEXT",
  subtitle: "TEXT DEFAULT ''",
  reading_duration: "TEXT DEFAULT '4 min read'",
  page_count: "INTEGER DEFAULT 0",
  access_status: "TEXT DEFAULT 'free'",
  final_moral: "TEXT DEFAULT ''",
  publication_status: "TEXT DEFAULT 'published'",
  language: "TEXT DEFAULT 'en'",
  collection: "TEXT DEFAULT 'PETALS Little Tales'",
  featured: "INTEGER DEFAULT 0",
  is_popular: "INTEGER DEFAULT 0",
  created_at: "DATETIME",
});

ensureColumns("pages", {
  image_orientation: "TEXT DEFAULT 'landscape'",
  image_position: "TEXT DEFAULT 'center'",
  layout: "TEXT DEFAULT 'split-left'",
  caption: "TEXT DEFAULT ''",
  alt_text: "TEXT DEFAULT ''",
  illustration_spec: "TEXT DEFAULT ''",
});

// --- Seed Default Parent & Child Profiles ---
const parentCount = db.prepare("SELECT COUNT(*) as count FROM parents").get() as { count: number };
if (parentCount.count === 0) {
  db.prepare("INSERT INTO parents (email, password) VALUES (?, ?)").run(
    "family@moonlightmagic.local",
    "demo-placeholder-not-for-auth"
  );
}

const defaultParent = db.prepare("SELECT id FROM parents ORDER BY id ASC LIMIT 1").get() as { id: number };
const childCount = db.prepare("SELECT COUNT(*) as count FROM children WHERE parent_id = ?").get(defaultParent.id) as { count: number };
if (childCount.count === 0) {
  const insertChild = db.prepare(
    "INSERT INTO children (parent_id, name, avatar, age_group) VALUES (?, ?, ?, ?)"
  );
  insertChild.run(defaultParent.id, "Leo", "", "3-5");
  insertChild.run(defaultParent.id, "Maya", "", "6-8");
}

// --- Full Original 10-Story Collection + Preserved Classic Starter Books ---
const ALL_ORIGINAL_STORIES: SeedStoryData[] = [
  ...ORIGINAL_STORIES_PART_1,
  ...ORIGINAL_STORIES_PART_2,
];

function syncStoryCatalogue() {
  // Clean out temporary Task 1 sample placeholder records safely (handles legacy tables without ON DELETE CASCADE)
  const sampleIds = db
    .prepare("SELECT id FROM books WHERE story_id LIKE 'MMS-SAMPLE-%'")
    .all() as Array<{ id: number }>;

  if (sampleIds.length > 0) {
    const deleteSampleProgress = db.prepare("DELETE FROM progress WHERE book_id = ?");
    const deleteSamplePages = db.prepare("DELETE FROM pages WHERE book_id = ?");
    const deleteSampleBook = db.prepare("DELETE FROM books WHERE id = ?");
    const cleanupTx = db.transaction(() => {
      for (const row of sampleIds) {
        deleteSampleProgress.run(row.id);
        deleteSamplePages.run(row.id);
        deleteSampleBook.run(row.id);
      }
    });
    cleanupTx();
  }

  // Keep original starter titles (MMS-001, MMS-002) non-featured so our new featured story takes spotlight
  db.prepare("UPDATE books SET featured = 0, is_popular = 0 WHERE story_id IN ('MMS-001', 'MMS-002')").run();

  const findByStoryId = db.prepare("SELECT id FROM books WHERE story_id = ?");
  const insertBook = db.prepare(`
    INSERT INTO books (
      story_id, title, subtitle, author, category, age_group, reading_duration,
      page_count, access_status, cover_url, description, final_moral,
      publication_status, language, collection, featured, is_popular, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
  `);
  const updateBook = db.prepare(`
    UPDATE books SET
      title = ?,
      subtitle = ?,
      author = ?,
      category = ?,
      age_group = ?,
      reading_duration = ?,
      page_count = ?,
      access_status = ?,
      cover_url = ?,
      description = ?,
      final_moral = ?,
      publication_status = ?,
      language = ?,
      collection = ?,
      featured = ?,
      is_popular = ?,
      created_at = COALESCE(created_at, CURRENT_TIMESTAMP)
    WHERE id = ?
  `);
  const deletePages = db.prepare("DELETE FROM pages WHERE book_id = ?");
  const insertPage = db.prepare(`
    INSERT INTO pages (
      book_id, page_number, image_url, image_orientation, image_position,
      layout, content, caption, alt_text, illustration_spec, audio_url, timestamps
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const tx = db.transaction(() => {
    for (const story of ALL_ORIGINAL_STORIES) {
      const existing = findByStoryId.get(story.story_id) as { id: number } | undefined;
      let bookId: number;

      if (!existing) {
        const info = insertBook.run(
          story.story_id,
          story.title,
          story.subtitle,
          story.author,
          story.category,
          story.age_group,
          story.reading_duration,
          story.pages.length,
          story.access_status,
          story.cover_url,
          story.description,
          story.final_moral,
          story.publication_status,
          story.language,
          story.collection,
          story.featured ? 1 : 0,
          story.is_popular ? 1 : 0
        );
        bookId = Number(info.lastInsertRowid);
      } else {
        bookId = existing.id;
        updateBook.run(
          story.title,
          story.subtitle,
          story.author,
          story.category,
          story.age_group,
          story.reading_duration,
          story.pages.length,
          story.access_status,
          story.cover_url,
          story.description,
          story.final_moral,
          story.publication_status,
          story.language,
          story.collection,
          story.featured ? 1 : 0,
          story.is_popular ? 1 : 0,
          bookId
        );
      }

      // Sync pages cleanly for each original story
      deletePages.run(bookId);
      for (const p of story.pages) {
        insertPage.run(
          bookId,
          p.page_number,
          p.image_url,
          p.image_orientation,
          p.image_position,
          p.layout,
          p.content,
          p.caption ?? "",
          p.alt_text ?? "",
          p.illustration_spec ?? "",
          "",
          "[]"
        );
      }
    }
  });

  tx();
}

syncStoryCatalogue();

async function startServer() {
  const app = express();
  const PORT = process.env.PORT && process.env.PORT !== "8080" ? Number(process.env.PORT) : 3000;

  app.use(express.json({ limit: "2mb" }));

  // --- Categories with live counts ---
  app.get("/api/categories", (_req, res) => {
    const counts = db
      .prepare("SELECT category, COUNT(*) as count FROM books GROUP BY category")
      .all() as Array<{ category: string; count: number }>;
    const countMap = new Map(counts.map((c) => [c.category, c.count]));
    res.json(
      CANONICAL_CATEGORIES.map((name) => ({
        name,
        count: countMap.get(name) ?? 0,
      }))
    );
  });

  // --- Books Catalogue (supports combined search & filters) ---
  app.get("/api/books", (req, res) => {
    const { category, search, access, age_group, status } = req.query;
    const conditions: string[] = [];
    const params: Array<string | number> = [];

    if (typeof category === "string" && category.trim() && category !== "All") {
      conditions.push("LOWER(category) = LOWER(?)");
      params.push(category.trim());
    }
    if (typeof access === "string" && (access === "free" || access === "premium")) {
      conditions.push("access_status = ?");
      params.push(access);
    }
    if (typeof age_group === "string" && age_group.trim() && age_group !== "All") {
      conditions.push("age_group = ?");
      params.push(age_group.trim());
    }
    if (typeof status === "string" && status.trim()) {
      conditions.push("publication_status = ?");
      params.push(status.trim());
    }
    if (typeof search === "string" && search.trim()) {
      const like = `%${search.trim().toLowerCase()}%`;
      conditions.push(
        "(LOWER(title) LIKE ? OR LOWER(subtitle) LIKE ? OR LOWER(description) LIKE ? OR LOWER(category) LIKE ? OR LOWER(author) LIKE ?)"
      );
      params.push(like, like, like, like, like);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const books = db
      .prepare(`SELECT * FROM books ${whereClause} ORDER BY featured DESC, id ASC`)
      .all(...params);
    res.json(books);
  });

  // --- Single Book Details + Pages ---
  app.get("/api/books/:id", (req, res) => {
    const param = req.params.id;
    const isNumeric = /^\d+$/.test(param);
    const book = isNumeric
      ? db.prepare("SELECT * FROM books WHERE id = ?").get(Number(param))
      : db.prepare("SELECT * FROM books WHERE story_id = ?").get(param);

    if (!book) {
      return res.status(404).json({ error: "Story not found" });
    }

    const bookRecord = book as { id: number };
    const pages = db
      .prepare("SELECT * FROM pages WHERE book_id = ? ORDER BY page_number ASC")
      .all(bookRecord.id);

    res.json({ ...bookRecord, pages });
  });

  // --- Story Import Endpoint ---
  app.post("/api/books", (req, res) => {
    const {
      story_id,
      title,
      subtitle = "",
      author = "PETALS Creative Studio",
      category,
      age_group = "3-5",
      reading_duration = "4 min read",
      access_status = "free",
      cover_url = "",
      description = "",
      final_moral = "",
      publication_status = "draft",
      language = "en",
      collection = "PETALS Little Tales",
      featured = false,
      is_popular = false,
      pages = [],
    } = req.body ?? {};

    if (!title || typeof title !== "string" || !category || typeof category !== "string") {
      return res.status(400).json({ error: "title and category are required strings." });
    }

    const safeAccess = access_status === "premium" ? "premium" : "free";
    const safeStatus =
      publication_status === "published" || publication_status === "sample"
        ? publication_status
        : "draft";
    const generatedStoryId =
      typeof story_id === "string" && story_id.trim()
        ? story_id.trim()
        : `MMS-${Date.now()}`;

    const pageList = Array.isArray(pages) ? pages : [];

    const insertTx = db.transaction(() => {
      const result = db
        .prepare(`
          INSERT INTO books (
            story_id, title, subtitle, author, category, age_group, reading_duration,
            page_count, access_status, cover_url, description, final_moral,
            publication_status, language, collection, featured, is_popular, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
        `)
        .run(
          generatedStoryId,
          title.trim(),
          String(subtitle),
          String(author),
          category.trim(),
          String(age_group),
          String(reading_duration),
          pageList.length,
          safeAccess,
          String(cover_url),
          String(description),
          String(final_moral),
          safeStatus,
          String(language),
          String(collection),
          featured ? 1 : 0,
          is_popular ? 1 : 0
        );

      const newBookId = Number(result.lastInsertRowid);
      const insertPage = db.prepare(`
        INSERT INTO pages (
          book_id, page_number, image_url, image_orientation, image_position,
          layout, content, caption, alt_text, illustration_spec, audio_url, timestamps
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      pageList.forEach((p: Record<string, unknown>, idx: number) => {
        insertPage.run(
          newBookId,
          typeof p.page_number === "number" ? p.page_number : idx + 1,
          typeof p.image_url === "string" ? p.image_url : "",
          typeof p.image_orientation === "string" ? p.image_orientation : "landscape",
          typeof p.image_position === "string" ? p.image_position : "center",
          typeof p.layout === "string" ? p.layout : "split-left",
          typeof p.content === "string" ? p.content : "",
          typeof p.caption === "string" ? p.caption : "",
          typeof p.alt_text === "string" ? p.alt_text : "",
          typeof p.illustration_spec === "string" ? p.illustration_spec : "",
          typeof p.audio_url === "string" ? p.audio_url : "",
          typeof p.timestamps === "string" ? p.timestamps : "[]"
        );
      });

      return newBookId;
    });

    try {
      const createdId = insertTx();
      const created = db.prepare("SELECT * FROM books WHERE id = ?").get(createdId);
      const createdPages = db
        .prepare("SELECT * FROM pages WHERE book_id = ? ORDER BY page_number ASC")
        .all(createdId);
      res.status(201).json({ ...(created as object), pages: createdPages });
    } catch (err) {
      console.error("Failed to create story:", err);
      res.status(500).json({ error: "Could not save story record." });
    }
  });

  // --- Child Profiles ---
  app.get("/api/children/:parentId", (req, res) => {
    const parentId = Number(req.params.parentId);
    if (!Number.isFinite(parentId)) {
      return res.status(400).json({ error: "Invalid parent ID" });
    }
    const children = db.prepare("SELECT * FROM children WHERE parent_id = ?").all(parentId);
    res.json(children);
  });

  app.post("/api/children", (req, res) => {
    const { parent_id = 1, name, age_group = "3-5", avatar = "" } = req.body ?? {};
    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ error: "Child name is required." });
    }
    const safeName = name.trim().slice(0, 40);
    const safeAge = ["3-5", "4-7", "6-8", "6-10"].includes(age_group) ? age_group : "3-5";

    const parentExists = db.prepare("SELECT id FROM parents WHERE id = ?").get(Number(parent_id)) as { id: number } | undefined;
    const targetParentId = parentExists ? parentExists.id : defaultParent.id;

    const info = db
      .prepare("INSERT INTO children (parent_id, name, avatar, age_group) VALUES (?, ?, ?, ?)")
      .run(targetParentId, safeName, typeof avatar === "string" ? avatar : "", safeAge);

    const created = db.prepare("SELECT * FROM children WHERE id = ?").get(info.lastInsertRowid);
    res.status(201).json(created);
  });

  // --- Reading Progress per Child Profile ---
  app.post("/api/progress", (req, res) => {
    const { childId, bookId, lastPage, completed } = req.body ?? {};
    const cId = Number(childId);
    const bId = Number(bookId);
    const pageNum = Math.max(1, Number(lastPage) || 1);

    if (!Number.isFinite(cId) || !Number.isFinite(bId)) {
      return res.status(400).json({ error: "childId and bookId are required numbers." });
    }

    const existing = db
      .prepare("SELECT id FROM progress WHERE child_id = ? AND book_id = ?")
      .get(cId, bId) as { id: number } | undefined;

    if (existing) {
      db.prepare(
        "UPDATE progress SET last_page = ?, completed = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?"
      ).run(pageNum, completed ? 1 : 0, existing.id);
    } else {
      db.prepare(
        "INSERT INTO progress (child_id, book_id, last_page, completed) VALUES (?, ?, ?, ?)"
      ).run(cId, bId, pageNum, completed ? 1 : 0);
    }
    res.json({ success: true, childId: cId, bookId: bId, lastPage: pageNum, completed: Boolean(completed) });
  });

  app.get("/api/progress/:childId", (req, res) => {
    const childId = Number(req.params.childId);
    if (!Number.isFinite(childId)) {
      return res.status(400).json({ error: "Invalid child ID" });
    }
    const progress = db
      .prepare(`
        SELECT
          p.*,
          b.story_id,
          b.title,
          b.subtitle,
          b.cover_url,
          b.category,
          b.age_group,
          b.reading_duration,
          b.page_count,
          b.access_status
        FROM progress p
        JOIN books b ON p.book_id = b.id
        WHERE p.child_id = ?
        ORDER BY p.updated_at DESC
        LIMIT 20
      `)
      .all(childId);
    res.json(progress);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PETALS Little Tales (PETALS Creative Studio) running at http://localhost:${PORT}`);
  });
}

startServer();
