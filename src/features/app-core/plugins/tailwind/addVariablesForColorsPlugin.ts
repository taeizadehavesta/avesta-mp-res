import { PluginAPI } from "tailwindcss/plugin";

import flattenColorPalette from "tailwindcss/lib/util/flattenColorPalette";

export default function addVariablesForColorsPlugin({ addBase, theme }: PluginAPI) {
	const allColors = flattenColorPalette(theme('colors'))
	const newVars = Object.fromEntries(
		Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
	)

	addBase({
		':root': newVars,
	})
}
