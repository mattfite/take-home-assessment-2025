/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.module.exprContextCritical = false;

    config.resolve.fallback = {
      ...config.resolve.fallback,
      oracledb: false,
      pg: false,
      mysql: false,
      mysql2: false,
      better_sqlite3: false,
      tedious: false,
      sqlite3: false,
      "pg-query-stream": false,
    };

    return config;
  },
};

module.exports = nextConfig;