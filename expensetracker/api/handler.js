import app from "../backened/app.js";

export default function handler(req, res) {
  const url = new URL(req.url, "http://localhost");
  // Vercel rewrites can forward the destination URL, depending on the route.
  // Use the explicitly forwarded original API path only if needed.
  if (url.pathname === "/api/handler") {
    const route = url.searchParams.get("__apiRoute") || req.query?.__apiRoute;
    if (typeof route !== "string" || !/^(user|expense)\/[a-zA-Z0-9/_-]+$/.test(route)) {
      return res.status(404).json({ success: false, message: "API endpoint not found." });
    }
    url.pathname = "/api/v1/" + route;
  }
  url.searchParams.delete("__apiRoute");
  req.url = url.pathname + url.search;
  return app(req, res);
}
