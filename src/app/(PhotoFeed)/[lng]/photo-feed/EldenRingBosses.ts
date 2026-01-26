import {StaticImageData} from "next/image";
import AstelNaturalBornOfTheVoidPhoto from "./photos/Astel-Naturalborn-of-the-Void.png"
import LichdragonFortissaxPhoto from "./photos/Lichdragon-Fortissax.png"
import MaleniaBladeOfMiquellaPhoto from "./photos/Malenia-Blade-of-Miquella.png"
import MargitTheFellOmenPhoto from "./photos/Margit-the-Fell-Omen.png"
import RennalaQueenOfTheFullMoonPhoto from "./photos/Rennala-Queen-of-the-Full-Moon.png"
import StarscourgeRadahnPhoto from "./photos/Starscourge-Radahn.png"

// Define the type for the array items
export type EldenRingBoss = {
	id: number;
	name: string;
	slug: string;
	photo: StaticImageData;
	artist: string;
	location: string;
};

// Create the array with the required properties
export const EldenRingBosses: EldenRingBoss[] = [
	{
		id: 0,
		name: "Astel Naturalborn of the Void",
		slug: "Astel-Naturalborn-of-the-Void",
		photo: AstelNaturalBornOfTheVoidPhoto,
		artist: "Hidenori Sato",
		location: "The Void",
	},
	{
		id: 1,
		name: "Lichdragon Fortissax",
		slug: "Lichdragon-Fortissax",
		photo: LichdragonFortissaxPhoto,
		artist: "Ryo Fujimaki",
		location: "Deeproot Depths",
	},
	{
		id: 2,
		name: "Malenia Blade of Miquella",
		slug: "Malenia-Blade-of-Miquella",
		photo: MaleniaBladeOfMiquellaPhoto,
		artist: "Hidenori Sato",
		location: "Haligtree",
	},
	{
		id: 3,
		name: "Margit the Fell Omen",
		slug: "Margit-the-Fell-Omen",
		photo: MargitTheFellOmenPhoto,
		artist: "Hidenori Sato",
		location: "Stormveil Castle",
	},
	{
		id: 4,
		name: "Rennala Queen of the Full Moon",
		slug: "Rennala-Queen-of-the-Full-Moon",
		photo: RennalaQueenOfTheFullMoonPhoto,
		artist: "Ryo Fujimaki",
		location: "Raya Lucaria Academy",
	},
	{
		id: 5,
		name: "Starscourge Radahn",
		slug: "Starscourge-Radahn",
		photo: StarscourgeRadahnPhoto,
		artist: "Ryo Fujimaki",
		location: "Caelid",
	},
];
