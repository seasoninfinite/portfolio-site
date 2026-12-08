// Client portal data, served from Netlify Blobs so portal updates never need a redeploy.
// The BGG Onboarding Kit uploads each client's AES-encrypted files (admin/publish/publish.mjs);
// this only hands them back. Files are unreadable without the client's access code.
import { getStore } from "@netlify/blobs";

export default async (req) => {
  const name = decodeURIComponent(new URL(req.url).pathname.split("/").pop() || "");
  if (!/^[a-f0-9]{24}(-[a-z0-9-]+)?\.json$/.test(name)) return new Response("Not found", { status: 404 });
  const body = await getStore("portal").get(name);
  if (body === null) return new Response("Not found", { status: 404 });
  return new Response(body, { headers: { "content-type": "application/json", "cache-control": "no-store", "x-robots-tag": "noindex" } });
};

export const config = { path: "/portal/d/*" };
