import { MongoClient } from "mongodb";
import { applyCatalogue } from "@/lib/audience";

// Reads the catalogue the CRM keeps in MongoDB (collection "catalogue", document id "main") and applies it.
// Refreshes at most once a minute per server instance. If the database is slow, down, or empty, the bundled
// data/services.json (or the last good copy) keeps the site running.
const TTL = 60 * 1000;
let last = 0;
let inflight = null;
const g = globalThis;

function client() {
  if (!process.env.MONGODB_URI) return null;
  g._lhMongo ??= new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 3000, connectTimeoutMS: 3000 }).connect();
  return g._lhMongo;
}

export async function refreshCatalogue() {
  if (Date.now() - last < TTL) return;
  if (!inflight) {
    inflight = (async () => {
      try {
        const c = await client();
        if (c) {
          const doc = await c.db(process.env.MONGODB_DB || "little_heaven").collection("catalogue").findOne({ id: "main" }, { projection: { _id: 0 } });
          if (doc) applyCatalogue(doc);
        }
      } catch (e) {
        g._lhMongo = null; // reconnect next time
        console.warn("[catalogue] database read failed, using last known data:", e.message);
      } finally {
        last = Date.now();
        inflight = null;
      }
    })();
  }
  await inflight;
}
