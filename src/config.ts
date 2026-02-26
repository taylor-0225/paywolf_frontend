import process from "process";

export const IS_DEVELOPMENT: boolean =
  !process.env.NEXT_PUBLIC_NODE_ENV ||
  process.env.NEXT_PUBLIC_NODE_ENV === "development";

export const SITE_URL = IS_DEVELOPMENT
  ? "http://localhost:3000"
  : "https://app.paywolf.io";
export const BACKEND_API_URL = IS_DEVELOPMENT
  ? "http://localhost:4000/api"
  : "https://app.paywolf.io/api";
export const UPLOAD_URL = IS_DEVELOPMENT
    ? "http://localhost:4000/"
    : "https://app.paywolf.io/uploads/";

// GA4
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID as string;

// ReCAPCHA
export const RECAPCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY as string;

// Linkedin
export const LINKEDIN_CLIENT_ID = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID as string;
export const LINKEDIN_REDIRECT_URI = "https://app.paywolf.io/api/user/linkedin/callback";

// OAuth
export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID as string;
export const FACEBOOK_APP_ID = process.env.NEXT_PUBLIC_FACEBOOK_APP_ID as string;
