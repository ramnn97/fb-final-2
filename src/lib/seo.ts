export const siteUrl = "https://www.facebuilds.com";

export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Facebuilds",
  legalName: "Facebuilds LLP",
  url: siteUrl,
  logo: `${siteUrl}/logo-transparent.png`,
  identifier: "ACY-3654",
  email: "growth@facebuilds.com",
  telephone: "+917030030155",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office No. 801, Solitaire Business Hub, Balewadi High Street, Baner Gaon",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "411045",
    addressCountry: "IN",
  },
};

export function pageHead(path: string, title: string, description: string) {
  const url = new URL(path, siteUrl).href;
  const image = `${siteUrl}/facebuilds-social.png`;

  return {
    links: [{ rel: "canonical", href: url }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Facebuilds" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Facebuilds logo" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: "Facebuilds logo" },
    ],
  };
}
