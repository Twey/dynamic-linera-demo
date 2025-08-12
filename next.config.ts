import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  webpack: (config, { isServer }) => {
    config.externals = {
      "pino-pretty": "pino-pretty",
      "lokijs": "lokijs",
      "encoding": "encoding",
      "linera_client": "@linera/client",
    };

    // Handle WASM files
    config.experiments = {
      ...config.experiments,
    };

    // Handle symlinked files
    config.resolve.symlinks = true;

    // Add fallbacks for WASM compatibility
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      crypto: false,
      stream: false,
      util: false,
      buffer: false,
      process: false,
    };

    // Leave `import.meta` alone for the browser to handle
    config.module.parser.javascript.importMeta = false;

    // Fix MetaMask SDK React Native dependency issue
    config.resolve.alias = {
      ...config.resolve.alias,
      "@react-native-async-storage/async-storage": false,
      "linera-protocol/linera-web/dist/linera_web.js": path.resolve(
        __dirname,
        "public/js/@linera/client/linera_web.js"
      ),
    };

    return config;
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Cross-Origin-Embedder-Policy", value: "credentialless" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },

          // DYNAMIC AUTH
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
