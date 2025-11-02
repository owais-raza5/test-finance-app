const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    AUTH_DOMAIN: process.env.AUTH_DOMAIN,
    FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID,
    STRORAGE_BUCKET: process.env.STRORAGE_BUCKET,
    MESSAGE_SENDER_MESSAGE_ID: process.env.MESSAGE_SENDER_MESSAGE_ID,
    APP_ID: process.env.APP_ID,
    // MEASUREMENT_ID: process.env.MEASUREMENT_ID,
    FIREBASE_PRIVATE_KEY: process.env.FIREBASE_PRIVATE_KEY,
    FIREBASE_ADMIN_CLIENT_EMAIL: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
    COOKIE_SIGNATURE_KEY_1: process.env.COOKIE_SIGNATURE_KEY_1,
    COOKIE_SIGNATURE_KEY_2: process.env.COOKIE_SIGNATURE_KEY_2,
    USE_SECURE_COOKIES: process.env.USE_SECURE_COOKIES,
    MIDDLEWARE_AUTH_TOKEN: process.env.MIDDLEWARE_AUTH_TOKEN,
  },
  compiler: {
    styledComponents: true,
  },
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
