import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Un package-lock.json existe dans le dossier parent (home) :
  // on fixe la racine pour que Next/Turbopack ne s’y trompe pas.
  turbopack: {
    root: path.join(process.cwd()),
  },
};

export default nextConfig;
