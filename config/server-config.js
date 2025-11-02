console.log('-----', process.env.FIREBASE_PROJECT_ID);

export const serverConfig = {
  useSecureCookies: process.env.USE_SECURE_COOKIES === 'true',
  firebaseApiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  serviceAccount: {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  },
};

export const authConfig = {
  apiKey: serverConfig.firebaseApiKey,
  cookieName: process.env.MIDDLEWARE_AUTH_TOKEN,
  cookieSignatureKeys: [process.env.COOKIE_SIGNATURE_KEY_1, process.env.COOKIE_SIGNATURE_KEY_2],
  cookieSerializeOptions: {
    path: '/',
    httpOnly: true,
    secure: serverConfig.useSecureCookies, // Set this to true on HTTPS environments
    sameSite: 'lax',
    maxAge: 12 * 60 * 60 * 24, // twelve days
  },
  serviceAccount: serverConfig.serviceAccount,
};
