import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{ url: "https://liveconnect.app/", lastModified: new Date() },
		{ url: "https://liveconnect.app/fyp", lastModified: new Date() },
	];
}


