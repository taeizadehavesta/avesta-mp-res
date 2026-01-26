export type LinkFooterItem = {
	type: "link";
	name: string;
	path: string;
};
export type SeparatorFooterItem = {
	type: "separator";
	name?: string;
	path?: string;
};
export type FooterItem =
	| LinkFooterItem
	| SeparatorFooterItem;
