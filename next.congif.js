// next.config.js
module.exports = {
  images: {
     remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
    domains: ['placehold.co'],
  },
};
