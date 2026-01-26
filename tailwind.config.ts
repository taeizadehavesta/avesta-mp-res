import type {Config} from "tailwindcss";
import plugin, {PluginAPI} from "tailwindcss/plugin";
// import withMT from "@material-tailwind/react/utils/withMT";
// const withMT = require("@material-tailwind/react/utils/withMT");

export default {
	content: [
		'./src/pages/**/*.{js,jsx,ts,tsx,mdx}',
		'./src/components/**/*.{js,jsx,ts,tsx,mdx}',
		'./src/app/**/*.{js,jsx,ts,tsx,mdx}',
	],
	theme: {
		colors: {
			// Configure your color palette here
		},
		extend: {
			colors: {
				background: "var(--background)",
				foreground: "var(--foreground)",
			}
		}
	},
	plugins: [
		plugin(function ({addVariant, addUtilities, matchUtilities, addComponents, theme, config, prefix}: PluginAPI): void {
			console.log("theme", theme);
			console.log("prefix", prefix);
			console.log("config", config);
			// Add your custom styles here
			const newUtilities = {
				'.custom-shadow': {
					boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
				},
				'.skew-10deg': {
					transform: 'skewY(-10deg)',
				},
				'.skew-15deg': {
					transform: 'skewY(-15deg)',
				},
			};
			addUtilities(newUtilities, ['responsive', 'hover']);
		}),
	],
} satisfies Config;
