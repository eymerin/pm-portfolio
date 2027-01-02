/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // The work list now lives on Home; snapshot pages are at /work/[slug].
      { source: "/projects", destination: "/#work", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      // Palette-testing scratch page: kept in the repo, hidden from visitors.
      { source: "/compare", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
