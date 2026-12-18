/** @type {import('next').NextConfig} */
// The original eight category pages (/services/*) were folded into the three care groups.
// Old links keep working: each redirects to the matching care group or service page.
export default {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/services/baby-care", destination: "/for/baby", permanent: true },
      { source: "/services/mother-wellness", destination: "/for/mom", permanent: true },
      { source: "/services/play-and-learning", destination: "/for/baby", permanent: true },
      { source: "/services/childrens-interests", destination: "/for/baby", permanent: true },
      { source: "/services/consultations", destination: "/for/baby-and-mom", permanent: true },
      { source: "/services/family-moments", destination: "/for/baby-and-mom", permanent: true },
      { source: "/services/community", destination: "/for/baby-and-mom", permanent: true },
      { source: "/services/products", destination: "/guide/essentials", permanent: true },
      { source: "/services/development", destination: "/for/baby", permanent: true },
      { source: "/services/experiences", destination: "/for/baby-and-mom", permanent: true },
      { source: "/packages", destination: "/guide/nanny-care#trials-and-packages", permanent: true },
      { source: "/addons", destination: "/guide/online-consult", permanent: true },
      // Two overlapping services were merged into one page each.
      { source: "/guide/learning", destination: "/guide/cognitive-play", permanent: true },
      { source: "/guide/hobbies", destination: "/guide/skills", permanent: true },
      { source: "/guide/baby-massage-sleep", destination: "/guide/baby-massage", permanent: true },
    ];
  },
};
