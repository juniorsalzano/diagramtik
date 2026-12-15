import type { NextConfig } from "next";
import mermaidPackage from "mermaid/package.json";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_MERMAID_VERSION: mermaidPackage.version,
  },
};

export default nextConfig;
