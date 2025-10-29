import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{ protocol: "https", hostname: "picsum.photos" },
		],
	},
	typescript: {
		// You asked to ignore TypeScript errors during production builds
		ignoreBuildErrors: true,
	},
	eslint: {
		// Ignore ESLint errors during builds as requested
		ignoreDuringBuilds: true,
	},
};

export default nextConfig;
