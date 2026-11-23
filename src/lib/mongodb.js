import { MongoClient, ObjectId } from 'mongodb';
import { projectsData } from '@/data/projects';

const uri = process.env.MONGODB_URI;
const databaseName = process.env.MONGODB_DB || 'ashishweb';
const clientKey = '__ashishwebMongoClientPromise';

async function getClient() {
  if (!uri) {
    throw new Error('MongoDB is not configured. Set MONGODB_URI in the environment.');
  }

  if (!globalThis[clientKey]) {
    const client = new MongoClient(uri, { appName: 'ashishweb-portfolio' });
    globalThis[clientKey] = client.connect();
  }

  return globalThis[clientKey];
}

export async function getProjectsCollection() {
  const client = await getClient();
  const collection = client.db(databaseName).collection('projects');
  // Create the index once per server process, not on every request.
  if (!globalThis.__ashishwebProjectsIndex) {
    globalThis.__ashishwebProjectsIndex = collection
      .createIndex({ slug: 1 }, { unique: true })
      .catch((error) => {
        globalThis.__ashishwebProjectsIndex = null;
        throw error;
      });
  }
  await globalThis.__ashishwebProjectsIndex;
  return collection;
}

/** Runs the seed check once per server process instead of on every page view. */
function ensureSeeded(collection) {
  if (!globalThis.__ashishwebProjectsSeeded) {
    globalThis.__ashishwebProjectsSeeded = seedProjects(collection).catch((error) => {
      globalThis.__ashishwebProjectsSeeded = null;
      throw error;
    });
  }
  return globalThis.__ashishwebProjectsSeeded;
}

export async function getAdminProjects() {
  const collection = await getProjectsCollection();
  await seedProjects(collection);
  const documents = await collection.find({}).sort({ sortOrder: 1, createdAt: -1 }).toArray();
  return documents.map(serializeProject);
}

function toSeedDocument(project, sortOrder, now) {
  const { id, seedVersion, ...fields } = project;
  return {
    accentColor: 'var(--accent-primary)',
    themeColor: 'from-[var(--accent-primary)] to-[var(--accent-secondary)]',
    ...fields,
    published: true,
    sortOrder,
    createdAt: now,
    updatedAt: now,
  };
}

async function insertSeeds(collection, seeds) {
  if (!seeds.length) return;
  try {
    await collection.insertMany(seeds, { ordered: false });
  } catch (error) {
    if (error?.code !== 11000) throw error;
  }
}

/**
 * Seeds the collection on first run, and adds projects introduced in later
 * versions of src/data/projects.js (`seedVersion` >= 2) exactly once. Seeded
 * slugs are recorded, so a project deleted in the admin is never re-added.
 */
async function seedProjects(collection) {
  const now = new Date();
  const meta = collection.db.collection('meta');

  if (!(await collection.estimatedDocumentCount())) {
    await insertSeeds(
      collection,
      projectsData.projects.map((project, index) => toSeedDocument(project, index, now))
    );
    await meta.updateOne(
      { _id: 'project-seeds' },
      { $addToSet: { slugs: { $each: projectsData.projects.map((project) => project.slug) } } },
      { upsert: true }
    );
    return;
  }

  const laterSeeds = projectsData.projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => (project.seedVersion || 1) >= 2);
  if (!laterSeeds.length) return;

  const record = await meta.findOne({ _id: 'project-seeds' });
  const seeded = new Set(record?.slugs || []);
  const pending = laterSeeds.filter(({ project }) => !seeded.has(project.slug));
  if (!pending.length) return;

  await insertSeeds(
    collection,
    pending.map(({ project, index }) => toSeedDocument(project, index, now))
  );
  await meta.updateOne(
    { _id: 'project-seeds' },
    { $addToSet: { slugs: { $each: pending.map(({ project }) => project.slug) } } },
    { upsert: true }
  );
}

/** Projects with a working live website come first, then by sort order. */
function sortProjects(projects) {
  return projects
    .map((project, index) => ({ project, index }))
    .sort((a, b) => {
      const liveA = a.project.siteUrl ? 0 : 1;
      const liveB = b.project.siteUrl ? 0 : 1;
      if (liveA !== liveB) return liveA - liveB;
      const orderA = Number(a.project.sortOrder ?? 100);
      const orderB = Number(b.project.sortOrder ?? 100);
      return orderA - orderB || a.index - b.index;
    })
    .map(({ project }) => project);
}

function serializeProject(document) {
  const { _id, createdAt, updatedAt, ...fields } = document;
  return {
    ...fields,
    id: _id instanceof ObjectId ? _id.toString() : String(_id || fields.slug),
    published: fields.published !== false,
    createdAt: createdAt instanceof Date ? createdAt.toISOString() : createdAt,
    updatedAt: updatedAt instanceof Date ? updatedAt.toISOString() : updatedAt,
  };
}

function getLocalProjects({ publishedOnly, featuredOnly }) {
  return sortProjects(
    projectsData.projects
      .map(({ seedVersion, ...project }, sortOrder) => ({ ...project, sortOrder, published: true }))
      .filter((project) => !featuredOnly || project.featured)
      .filter((project) => !publishedOnly || project.published)
  );
}

export async function getProjects({ publishedOnly = false, featuredOnly = false } = {}) {
  if (!uri) return getLocalProjects({ publishedOnly, featuredOnly });

  try {
    const collection = await getProjectsCollection();
    await ensureSeeded(collection);

    const query = {};
    if (publishedOnly) query.published = { $ne: false };
    if (featuredOnly) query.featured = true;

    const documents = await collection
      .find(query)
      .sort({ sortOrder: 1, createdAt: -1 })
      .toArray();

    return sortProjects(documents.map(serializeProject));
  } catch (error) {
    // Keep the public site up (and builds passing) if MongoDB is unreachable.
    console.error('Loading projects from MongoDB failed, using local data:', error);
    return getLocalProjects({ publishedOnly, featuredOnly });
  }
}

export async function getProjectBySlug(slug) {
  const projects = await getProjects({ publishedOnly: true });
  return projects.find((project) => project.slug === slug) || null;
}

export function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI);
}

export { ObjectId };
