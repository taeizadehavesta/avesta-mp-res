import type { NextConfig } from "next";
import { Compiler } from 'webpack';
const exec = require('child_process').exec;
import * as fs from "node:fs";

const nextConfig: NextConfig = {
	/* config options here */
	reactStrictMode: true, // Recommended for the `pages` directory, default in `app`.
	// output: 'standalone',// its buggy, after build and start it remove all pnpm dependencies
	env: {
		customKey: 'my-value',
	},
	eslint: {
		ignoreDuringBuilds: true,
	},
	typescript: {
		ignoreBuildErrors: true,
	},
	webpack: (
		config,
		{ buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }
	) => {
		// console.log(config);
		config.plugins.push(
			{
				apply: (compiler: Compiler) => {
					compiler.hooks.afterEmit.tap('AfterEmitPlugin', (compilation) => {
						if (!fs.existsSync("./.next/server/fonts/")) {
							console.log('Copy figlet fonts to .next/server/fonts...');
							exec('npm run copyFigletFonts', (error: string, stdout: string, stderr: string) => {
								// if (stdout) process.stdout.write(stdout);
								if (stderr) process.stderr.write(stderr);
							});
						}
					});
				}
			}
		)

		// Important: return the modified config
		return config
	},
};

export default nextConfig;
