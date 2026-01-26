// import namor from "namor";
import Chance from "chance";
// import type "../@types/chance";

// constants
import { cardIssueStatusConstants } from "@core/constants/cardIssueStatusConstants";

const chance = new Chance();
const statusPool = ['relationship', 'complicated', 'single'];
// noinspection JSUnusedLocalSymbols
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const statusWeights = [74.3, 17.5, 8.2];
const cardStatusPool = [cardIssueStatusConstants.ENABLED_CARD_STATUS, cardIssueStatusConstants.TEMPORARILY_INACTIVATE_CARD_STATUS, cardIssueStatusConstants.PERMANENT_INACTIVATE_CARD_STATUS, cardIssueStatusConstants.NOT_ISSUED_CARD_STATUS];
// noinspection JSUnusedLocalSymbols
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const issueStatusWeights = [20.0, 54.3, 17.5, 8.2];
const mobileProviderPrefixPool = ['0912', '0935', '0920'];
const fileSizePool = ['B', 'KB', 'MB', 'GB', 'TB'];
const PersianFirstNamesMalePool = ["مهدی", "حسین", "محمد", "علی", "سید", "سعید", "عباس", "محسن", "سیاوش", "احمد", "غلامرضا", "علیرضا", "رضا", "مرتضی", "حمید", "آرش", "رضا", "امیر", "پرویز", "شایان", "امین", "مجید", "محسن", "حسین", "مهرداد", "بهروز", "بهنام", "شهرام", "شهاب", "سامان", "شهریار", "شیخ", "مهدی", "سینا", "بهروز", "مجتبی", "شهریار", "بهروز", "شیخ", "سامان", "شهرام", "بهنام", "شهاب", "امین", "آرش", "مهرداد", "حمید", "رضا", "محسن", "رضا", "امیر", "پرویز", "شایان", "محمد", "علی", "سید", "سعید", "عباس", "محسن", "سیاوش", "احمد", "غلامرضا", "علیرضا", "ایمان", "ابوالفضل", "شاپور", "سیدحسن", "جواد", "حمیدرضا", "مهراب", "بهزاد", "امیرحسین", "علی اکبر", "کیانوش", "بهشاد", "آریا", "رضا", "سهیل", "محمدجواد", "عماد", "کیان", "محمود", "سعید", "حسین", "امیرعلی", "حسین", "آریا", "عباس", "مهدی", "امیر", "محمدجواد", "بهروز", "محمدرضا", "عبدالله", "حمیدرضا", "ابوالفضل", "شاپور", "امیرمهدی", "علیرضا", "محمدحسن", "حسین", "مهران", "امیرحسین", "حسن", "امیر", "سعید", "سینا", "شیخ", "شهریار", "احمد", "بهروز", "شهاب", "شهرام", "مهرداد", "رضا", "آرش", "امین", "شایان", "پرویز", "حسین", "محسن", "امیر", "علی", "محمد", "وحید", "حسام", "ابوالفضل", "بهروز", "شهرام", "شهاب", "سامان", "شیخ", "مهدی", "سینا", "بهروز", "مجتبی", "شهریار", "بهروز", "شیخ", "سامان", "شهرام", "بهنام", "شهاب", "امین", "آرش", "مهرداد", "حمید", "رضا", "محسن", "رضا", "امیر", "پرویز", "شایان"];
const PersianFirstNamesFemalePool = ["سمیرا", "آزاده", "نیلوفر", "مریم", "تاج", "زهرا", "آرشین", "آشیانه", "مهناز", "نرگس", "خدیجه", "آیدین", "سوسن", "شهرزاد", "محجوب", "زینب", "زهره", "خدایار", "زهرا", "فاطمه", "مهناز", "شهرزاد", "شیرین", "فاطمه", "محجوب", "آشیانه", "بهاره", "نرگس", "آزاده", "آرشین", "سمیرا", "نیلوفر", "مریم", "تاج", "زهرا", "سوسن", "شهرزاد", "زینب", "فاطمه", "بهاره", "خدیجه", "آیدین", "سوسن", "شهرزاد", "زینب", "شیرین", "مهناز", "نرگس", "خدایار", "شهلا", "منصوره", "نگار", "شهناز", "شهرام", "فاطمه", "مهرناز", "شیما", "شیرین", "رضا", "مهرآور", "آزیتا", "راهب", "نادره", "نرگس", "آشیا", "آزاده", "نیایش", "شهرآرا", "شهرآرا", "مهرداد", "آیدین", "آزاده", "شهریار", "ناهید", "شهناز", "شهرزاد", "مهرداد", "شهرزاد", "شهرآرا", "نیلوفر", "شهناز", "مهران", "ناهید", "نرگس", "شهلا", "شهرام", "فاطمه", "مهرناز", "شیما", "شیرین", "رضا", "مهرآور", "آزیتا", "راهب", "نادره", "نرگس", "آشیا", "آزاده", "نیایش", "شهرآرا", "شهرآرا", "مهرداد", "آیدین", "آزاده", "شهریار", "ناهید", "شهناز", "شهرزاد", "مهرداد", "شهرزاد", "شهرآرا", "رویا", "فاطمه", "لیلا", "عسل", "زهرا", "نسترن", "رنا", "شهناز", "مینا", "شیرین", "نیلوفر", "مرجان", "شهرآرا", "سمیرا", "مهرآور", "نیما", "آشیانه", "شهرزاد", "نسرین", "ندا", "شهناز", "مهرداد", "شهرآرا", "شهرآرا", "رضا", "سودابه", "لیلا", "عسل", "زهرا", "نسترن", "رنا", "شهناز", "مینا", "شیرین", "نیلوفر", "مرجان", "شهرآرا", "سمیرا", "مهرآور", "نیما", "آشیانه", "شهرزاد", "نسرین", "ندا", "شهناز", "مهرداد", "شهرآرا"];
const PersianLastNamesPool = ["طالبی", "احمدی", "رضایی", "جوادی", "صدری", "اسدی", "علوی", "محمدی", "شاهینی", "حسینی", "فتحی", "نوروزی", "پور", "شاهی", "مهرابی", "شهرویروش", "شیخی", "سلطانی", "نجاتی", "قاسمی", "نوری", "پهلوی", "حکیمی", "حمیدی", "بابایی", "رضایی", "جوفانی", "امامی", "کریمی", "محمدخانی", "انصاری", "عباسی", "درویشی", "امینی", "سلطانخانی", "جلالی", "پورعباسی", "فرهادی", "عباسی", "توکلی", "رحمانی", "کرمی"];

const chanceDefaultFirstNames = chance.get('firstNames');
chance.set('firstNames', {
	"male": {
		...chanceDefaultFirstNames.male,
		"fa": PersianFirstNamesMalePool,
	},

	"female": {
		...chanceDefaultFirstNames.female,
		"fa": PersianFirstNamesFemalePool,
	},
});
const chanceDefaultLastNames = chance.get('lastNames');
chance.set('lastNames', {
	...chanceDefaultLastNames,
	"fa": PersianLastNamesPool,
});
const chanceDefaultProvinces = chance.get('provinces');
chance.set('provinces', {
	...chanceDefaultProvinces,
	"ir": [
		{ name: 'آذربایجان شرقی' },
		{ name: 'آذربایجان غربی' },
		{ name: 'اردبیل' },
		{ name: 'اصفهان' },
		{ name: 'البرز' },
		{ name: 'ایلام' },
		{ name: 'بوشهر' },
		{ name: 'تهران' },
		{ name: 'چهارمحال و بختیاری' },
		{ name: 'خراسان جنوبی' },
		{ name: 'خراسان رضوی' },
		{ name: 'خراسان شمالی' },
		{ name: 'خوزستان' },
		{ name: 'زنجان' },
		{ name: 'سمنان' },
		{ name: 'سیستان و بلوچستان' },
		{ name: 'فارس' },
		{ name: 'قزوین' },
		{ name: 'قم' },
		{ name: 'کردستان' },
		{ name: 'کرمان' },
		{ name: 'کرمانشاه' },
		{ name: 'کهگیلویه و بویراحمد' },
		{ name: 'گلستان' },
		{ name: 'گیلان' },
		{ name: 'لرستان' },
		{ name: 'مازندران' },
		{ name: 'مرکزی' },
		{ name: 'هرمزگان' },
		{ name: 'همدان' },
		{ name: 'یزد' },
	],
});
chance.set('months', [
	{ name: 'فروردین', short_name: 'فرو', numeric: '01', days: 31 },
	{ name: 'اردیبهشت', short_name: 'ارد', numeric: '02', days: 31 },
	{ name: 'خرداد', short_name: 'خرد', numeric: '03', days: 31 },
	{ name: 'تیر', short_name: 'تیر', numeric: '04', days: 31 },
	{ name: 'مرداد', short_name: 'مرد', numeric: '05', days: 31 },
	{ name: 'شهریور', short_name: 'شهر', numeric: '06', days: 31 },
	{ name: 'مهر', short_name: 'مهر', numeric: '07', days: 30 },
	{ name: 'آبان', short_name: 'آبا', numeric: '08', days: 30 },
	{ name: 'آذر', short_name: 'آذر', numeric: '09', days: 30 },
	{ name: 'دی', short_name: 'دی', numeric: '10', days: 30 },
	{ name: 'بهمن', short_name: 'بهم', numeric: '11', days: 30 },
	{ name: 'اسفند', short_name: 'اسف', numeric: '12', days: 29 },
]);
const chanceDefaultCCTypes = chance.get('cc_types');
chance.set('cc_types', [
	...chanceDefaultCCTypes,
	{ name: "Shetab Banking System", short_name: 'shetab', prefix: '', length: 16 },
]);

chance.mixin({
	humanReadableFileSize: function (options?: { minByteSize?: number; maxByteSize?: number; }) {
		options = options || { minByteSize: 1024, maxByteSize: 1073741824 } // default between 1 KB and 1 GB
		// Generate a random file size in bytes
		const fileSizeInBytes = chance.integer({ min: options.minByteSize, max: options.minByteSize });

		const units = fileSizePool;
		let i = 0;
		let fileSize = fileSizeInBytes;

		while (fileSize >= 1024 && i < units.length - 1) {
			fileSize /= 1024;
			i++;
		}

		return `${Math.round(fileSize)} ${units[i]}`;
	},
});
chance.mixin({
	humanReadableFileSizeWeighted: function (options?: { weights: number[] }) {
		options = options || { weights: [1, 1, 1, 1, 1] }
		// Generate a random file size in bytes
		const fileSize = chance.integer({ min: 1, max: 1023 });
		const unit = chance.weighted(fileSizePool, options.weights);

		return `${Math.round(fileSize)} ${unit}`;
	}
});

function range(len: number, offset: number = 0) {
	const arr = [];
	for (let i = offset; i < (len + offset); i++) {
		arr.push(i);
	}
	return arr;
}

/******************************************************************************************************************************************/


export type Person = {
	id: string,
	firstName: string,
	lastName: string,
	age: number,
	visits: number,
	progress: number,
	status: string
}

const newPerson = (id: number, depth: number): Person => {
	// const statusChance = Math.random();
	// const dictionaryPath = path.resolve(__dirname, "dictionaries")
	// console.log("dictionaryPath:");
	// console.log(dictionaryPath);
	// const dictionary = namor.getDict("custom", dictionaryPath)
	// console.log("dictionary:");
	// console.log(dictionary);
	// console.log("newPerson");

	return {
		id: depth > 0 ? `subrow-d${depth}-${id}` : `row-${id}`,

		// firstName: namor.generate({ dictionary: dictionary }),
		firstName: chance.first({ nationality: "fa" }),

		// lastName: namor.generate({ words: 1, numbers: 0 }),
		lastName: chance.last({ nationality: "fa" }),

		// age: Math.floor(Math.random() * 30),
		age: chance.age(),

		// visits: Math.floor(Math.random() * 100),
		visits: chance.integer({ min: 0, max: 500 }),

		// progress: Math.floor(Math.random() * 100),
		progress: chance.integer({ min: 0, max: 100 }),

		// status: statusChance > 0.66 ? "relationship" : statusChance > 0.33 ? "complicated" : "single",
		status: chance.pickone(statusPool),
		// status: chance.weighted(statusPool, statusWeights),
	};
};

export type PersonData = Person & {
	subRows?: PersonData[]
}

function makePersonsData(...lens: number[]): PersonData[] {
	// console.log("before set");
	// console.log("after set");
	// console.log(chance.first());
	// console.log("after after set");

	const makeDataLevel = (depth = 0, lastParentIndex: number = 0): PersonData[] => {
		const len = lens[depth];
		return range(len, lastParentIndex * len).map((d) => {
			return {
				...newPerson(d, depth),
				subRows: lens[depth + 1] ? makeDataLevel(depth + 1, d) : undefined,
			};
		});
	};

	return makeDataLevel();
}

/******************************************************************************************************************************************/

export type Card = {
	id: string,
	// firstName?: string,
	// lastName?: string,
	FullName: string,
	NationalCode: string,
	Mobile: string,
	CreditMax: number,
	PAN: string,
	CardStatus: string
}

const newCard = (id: number, depth: number): Card => {
	return {
		id: depth > 0 ? `subrow-d${depth}-${id}` : `row-${id}`,

		// firstName: chance.first({ nationality: "fa" }),

		// lastName: chance.last({ nationality: "fa" }),

		FullName: chance.first({ nationality: "fa" }) + " " + chance.last({ nationality: "fa" }),

		NationalCode: chance.pad(chance.integer({ min: 0, max: 9999999999 }), 10),

		Mobile: chance.pickone(mobileProviderPrefixPool) + chance.pad(chance.integer({ min: 0, max: 9999999 }), 7),

		CreditMax: chance.integer({ min: 1000000, max: 20000000 }),

		PAN: chance.cc({ type: 'Shetab Banking System' }),

		CardStatus: chance.pickone(cardStatusPool),
		// issueStatus: chance.weighted(cardStatusPool, statusWeights),
	};
};

export type CardData = Card & {
	subRows?: CardData[]
}

function makeCardsData(...lens: number[]): CardData[] {
	// console.log("before set");
	// console.log("after set");
	// console.log(chance.first());
	// console.log("after after set");

	const makeDataLevel = (depth = 0, lastParentIndex: number = 0): CardData[] => {
		const len = lens[depth];
		return range(len, lastParentIndex * len).map((d) => {
			return {
				...newCard(d, depth),
				subRows: lens[depth + 1] ? makeDataLevel(depth + 1, d) : undefined,
			};
		});
	};

	return makeDataLevel();
}

/******************************************************************************************************************************************/

export type Feature = {
	id: string,
	Name: string,
}
export type Concept = {
	id: string,
	Name: string,
	DocName: string,
	DocSize: number,
	DocHumanReadableSize: string,
}

const newFeature = (id: number): Feature => {
	return {
		id: `feature-${id}`,
		Name: chance.sentence({ words: 3 }),
	};
};
const newConcept = (id: number, parentFeature: Feature): Concept => {
	const [fileSize, unit] = chance.humanReadableFileSizeWeighted({ weights: [1, 1000, 500, 1, 0.001] }).split(" ");
	const conceptName = chance.sentence({ words: 3 });
	return {
		id: `feature-${parentFeature.id}-concept-${id}`,
		Name: conceptName,

		DocName: parentFeature.Name + "-" + conceptName + ".pdf",
		DocSize: parseInt(fileSize),
		DocHumanReadableSize: fileSize + " " + unit,
	};
};

export type DocData = Feature & {
	concepts: Concept[]
}

function makeDocsData(): DocData[] {
	// console.log("before set");
	// console.log("after set");
	// console.log(chance.first());
	// console.log("after after set");

	const makeConceptsData = (parentFeature: Feature): Concept[] => {
		const conceptsLen = chance.integer({ min: 3, max: 6 });
		return range(conceptsLen).map((c) => {
			const newGeneratedConcept = { ...newConcept(c, parentFeature) };
			return {
				...newGeneratedConcept
			};
		});
	};

	const makeFeaturesData = (): DocData[] => {
		const featuresLen = chance.integer({ min: 4, max: 8 });
		return range(featuresLen).map((d) => {
			const newGeneratedFeature = { ...newFeature(d) };
			return {
				...newGeneratedFeature,
				concepts: makeConceptsData(newGeneratedFeature),
			};
		});
	};

	return makeFeaturesData();
}

/******************************************************************************************************************************************/

export type Post = {
	id: string,
	Title: string,
	Summary: string,
	Content: string[],
	Author: string,
	PublishedDate: Date,
}
export type Comment = {
	id: string,
	CommenterName: string,
	CommenterEmail: string,
	Content: string,
	PublishedDate: Date,
}

const newPost = (id: number): Post => {
	return {
		id: `post-${id}`,
		Title: chance.sentence({ words: 7 }),
		Summary: chance.paragraph(),
		Content: chance.n<string>(chance.paragraph, chance.natural({ min: 3, max: 7 })),
		Author: chance.first({ nationality: "en" }) + " " + chance.last({ nationality: "en" }),
		PublishedDate: chance.date({ year: chance.integer({ min: 2016, max: 2025 }) }) as Date,
	};
};
const newComment = (id: number, parentPost: Post): Comment => {
	return {
		id: `post-${parentPost.id}-comment-${id}`,
		CommenterName: chance.first({ nationality: "fa" }),
		CommenterEmail: chance.email({ domain: "gmail.com" }),
		Content: chance.paragraph(),
		PublishedDate: chance.date({ year: chance.integer({ min: 2016, max: 2025 }) }) as Date,
	};
};

export type BlogData = Post & {
	comments: Comment[]
}

function makeBlogData(postsCount?: number): BlogData[] {
	// console.log("before set");
	// console.log("after set");
	// console.log(chance.first());
	// console.log("after after set");

	const makeCommentsData = (parentPost: Post): Comment[] => {
		const commentsLen = chance.integer({ min: 3, max: 6 });
		return range(commentsLen).map((c) => {
			const newGeneratedComment = { ...newComment(c, parentPost) };
			return {
				...newGeneratedComment
			};
		});
	};

	const makePostsData = (): BlogData[] => {
		const postsLen = postsCount ?? chance.integer({ min: 15, max: 25 });
		return range(postsLen).map((d) => {
			const newGeneratedPost = { ...newPost(d) };
			return {
				...newGeneratedPost,
				comments: makeCommentsData(newGeneratedPost),
			};
		});
	};

	return makePostsData();
}

/******************************************************************************************************************************************/


function makeName() {
	return chance.first({ nationality: "fa" }) + " " + chance.last({ nationality: "fa" })
}

export {
	makePersonsData,
	makeCardsData,
	makeDocsData,
	makeBlogData,
	makeName
};

