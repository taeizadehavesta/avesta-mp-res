export type LinkHeaderItem = {
	type: "link";
	name: string;
	path: string;
	iconPath?: string;
};
export type SeparatorHeaderItem = {
	type: "separator";
	name?: string;
	path?: string;
	iconPath?: string;
};
export type LogoHeaderItem = {
	type: "logo";
	iconPath: string;
	cls?: string;
};
export type HeaderItem =
	| LinkHeaderItem
	| SeparatorHeaderItem
	| LogoHeaderItem;
