/**
 * Supabase client configuration for Riki-dev Portfolio & /admin CMS.
 *
 * Fill in `url` and `anonKey` from:
 * Supabase Dashboard -> Project Settings -> API
 */
window.SUPABASE_CONFIG = {
  url: "https://cgajmzmzukoxqhyxkhlv.supabase.co/rest/v1/", // Example: "https://your-project-id.supabase.co"
  url: "https://cgajmzmzukoxqhyxkhlv.supabase.co", // Project base URL (without /rest/v1/)
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNnYWptem16dWtveHFoeXhraGx2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0MzQ3NzEsImV4cCI6MjExMjAxMDc3MX0.9Be-mWCMMi3cqCMJC2oigfZJfbz41IpJvUJl8aYyRns", // Example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  storageBucket: "portfolio-media",
};

window.isSupabaseConfigured = function () {
  var cfg = window.SUPABASE_CONFIG || {};
  return Boolean(cfg.url && cfg.url.trim() && cfg.anonKey && cfg.anonKey.trim());
};

window.createPortfolioSupabaseClient = function () {
  if (!window.isSupabaseConfigured()) return null;
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    return null;
  }
  var cfg = window.SUPABASE_CONFIG;
  return window.supabase.createClient(cfg.url.trim(), cfg.anonKey.trim());
  var baseUrl = cfg.url.trim();
  try {
    baseUrl = new URL(baseUrl).origin;
  } catch (e) {
    baseUrl = baseUrl.replace(/\/+$/, "");
  }
  return window.supabase.createClient(baseUrl, cfg.anonKey.trim());
};
