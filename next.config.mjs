const CLOUDINARY_CLOUD_NAME = "dyvt4h3wb";

const nextConfig = {
  // Next 16 fails the build on type errors in test files, and some tests already
  // have them; `npx tsc --noEmit` still checks everything.
  typescript: { tsconfigPath: "tsconfig.build.json" },
  images: {
    // Next 16 only allows quality 75 unless listed; the auth pages ask for 100.
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: `/${CLOUDINARY_CLOUD_NAME}/image/upload/**`,
        port: "",
      },
    ],
  },
};

export default nextConfig;
