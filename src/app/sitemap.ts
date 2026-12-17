import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://example-online-university.com";
  const routes = [
    "",
    "/programmes/mba",
    "/programmes/mca",
    "/programmes/bba",
    "/programmes/bca",
    "/about/cdoe",
    "/about/vision-mission",
    "/about/core-values",
    "/about/leadership",
    "/about/our-team",
    "/about/strategy-plan",
    "/ciqa",
    "/mandatory-disclosures",
    "/admissions/how-to-apply",
    "/admissions/guidelines",
    "/admissions/evaluation-system",
    "/faq",
    "/contact-us",
    "/apply",
    "/student-login",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: "2026-12-07",
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
