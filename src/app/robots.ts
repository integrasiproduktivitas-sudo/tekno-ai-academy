import type { MetadataRoute } from "next";
import { domainSitus } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: domainSitus && `${domainSitus}/sitemap.xml`,
  };
}
