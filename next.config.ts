import os from "node:os";
import type { NextConfig } from "next";

// Phones joining a Glass Party open the dev server by LAN address. Next blocks
// dev assets for unknown hosts, so allow this machine's own addresses.
const lanHosts = Object.values(os.networkInterfaces())
  .flat()
  .filter((net) => net && net.family === "IPv4" && !net.internal)
  .map((net) => net!.address);

const nextConfig: NextConfig = {
  allowedDevOrigins: lanHosts,
  serverExternalPackages: ["better-sqlite3", "@prisma/adapter-better-sqlite3"],
  reactStrictMode: true,
  // Project guidance lives in CLAUDE.md; do not generate AGENTS.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
