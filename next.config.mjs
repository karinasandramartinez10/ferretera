const CLOUDINARY_CLOUD_NAME = "dyvt4h3wb";

const nextConfig = {
  images: {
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
