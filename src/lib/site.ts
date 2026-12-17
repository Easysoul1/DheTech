/**
 * Single source of truth for site identity used by metadata, manifest,
 * robots, sitemap, structured data, footer, and contact page.
 * Update the domain, address, and phone here only.
 */
export const SITE_URL = "https://dhetech.com.ng";
export const SITE_NAME = "DHETech Nigeria Limited";
export const SITE_DESCRIPTION =
  "DHETech Nigeria Limited provides technology training, SIWES industrial training and digital solutions — websites, mobile apps and software — across Nigeria.";
export const SITE_OG_ALT =
  "DHETech Nigeria Limited logo — Building Skills. Engineering Solutions. Creating Opportunities";

/** Nigerian national format, as supplied. */
export const SITE_PHONE_DISPLAY = "07015127002";
/** E.164 format for tel: links and schema telephone. */
export const SITE_PHONE = "+2347015127002";

export const SITE_ADDRESS = {
  streetAddress: "No 16, Adegbite Street, off Ayotoz Hotel Street, Agbowo UI",
  addressLocality: "Ibadan",
  addressRegion: "Oyo State",
  addressCountry: "NG",
} as const;

export const SITE_ADDRESS_DISPLAY =
  "No 16, Adegbite Street, off Ayotoz Hotel Street, Agbowo UI, Ibadan";
