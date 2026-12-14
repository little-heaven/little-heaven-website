/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/packages", destination: "/services/baby-care#nanny-care", permanent: true },
      { source: "/addons", destination: "/services/consultations", permanent: true },
    ];
  },
};
