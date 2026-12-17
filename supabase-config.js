/**
 * Supabase client configuration for Riki Teguh Maulana Portfolio & /admin CMS.
 *
 * Fill in `url` and `anonKey` from:
 * Supabase Dashboard -> Project Settings -> API
 */
window.SUPABASE_CONFIG = {
  url: "https://cgajmzmzukoxqhyxkhlv.supabase.co",
  anonKey:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNnYWptem16dWtveHFoeXhraGx2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0MzQ3NzEsImV4cCI6MjExMjAxMDc3MX0.9Be-mWCMMi3cqCMJC2oigfZJfbz41IpJvUJl8aYyRns",
  storageBucket: "portfolio-media",
  adminEmail: "rikiteguh.m22@gmail.com",
};

window.isSupabaseConfigured = function () {
  var cfg = window.SUPABASE_CONFIG || {};
  return Boolean(cfg.url && cfg.url.trim() && cfg.anonKey && cfg.anonKey.trim());
};

window.isAdminUser = function (user) {
  if (!user || !user.email) return false;
  var expected =
    (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.adminEmail) || "";
  if (!expected) return true;
  return (
    String(user.email).trim().toLowerCase() ===
    String(expected).trim().toLowerCase()
  );
};

window.createPortfolioSupabaseClient = function () {
  if (!window.isSupabaseConfigured()) return null;
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    return null;
  }
  var cfg = window.SUPABASE_CONFIG;
  var baseUrl = cfg.url.trim();
  try {
    baseUrl = new URL(baseUrl).origin;
  } catch (e) {
    baseUrl = baseUrl.replace(/\/+$/, "");
  }
  return window.supabase.createClient(baseUrl, cfg.anonKey.trim());
};
