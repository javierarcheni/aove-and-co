/**
 * Copy for the EN-only B2B sourcing landing
 * (`/en/spanish-olive-oil-sourcing/`).
 *
 * Kept in its own file on purpose: the page is indexed only in English,
 * so it does not follow the `Record<Lang, …>` pattern of `marketing-copy.ts`.
 * The ES route (`/abastecimiento-aceite-oliva-espanol/`) is a thin
 * noindex bridge page pointing here — see `SourcingBridgePage.astro`.
 */
export interface SourcingCopy {
	metaTitle: string;
	metaDescription: string;
	eyebrow: string;
	h1Lead: string;
	h1Highlight: string;
	lead: string;
	heroBullets: string[];
	primaryCta: string;
	secondaryCta: string;
	secondaryNote: string;
	varietiesLabel: string;
	varieties: string[];
	painsEyebrow: string;
	painsTitle: string;
	painsText: string;
	pains: { title: string; text: string }[];
	processEyebrow: string;
	processTitle: string;
	processText: string;
	process: { title: string; text: string }[];
	supplyEyebrow: string;
	supplyTitle: string;
	supplyText: string;
	supplyNote: string;
	supply: { title: string; text: string; points: string[] }[];
	roleEyebrow: string;
	roleTitle: string;
	roleText: string[];
	rolePoints: string[];
	faqTitle: string;
	faq: { q: string; a: string }[];
	formEyebrow: string;
	formTitle: string;
	formText: string;
	company: string;
	companyPlaceholder: string;
	website: string;
	websitePlaceholder: string;
	name: string;
	namePlaceholder: string;
	email: string;
	emailPlaceholder: string;
	phone: string;
	phonePlaceholder: string;
	country: string;
	countryPlaceholder: string;
	buyerProfile: string;
	buyerProfilePlaceholder: string;
	buyerProfiles: { value: string; label: string }[];
	supplyType: string;
	supplyTypePlaceholder: string;
	supplyTypes: { value: string; label: string }[];
	message: string;
	messagePlaceholder: string;
	privacyBefore: string;
	privacyLink: string;
	privacyAfter: string;
	submit: string;
	formAsideTitle: string;
	formAsideText: string;
	formAsideMail: string;
	formAsideSteps: { title: string; text: string }[];
	breadcrumbHome: string;
	breadcrumbCurrent: string;
	updated: string;
}

export const sourcingCopy: SourcingCopy = {
	metaTitle:
		"Source Premium Spanish Extra Virgin Olive Oil | Vetted Producers & Export Liaison",
	metaDescription:
		"Import premium Spanish EVOO with confidence: vetted boutique mills, private label and HORECA formats, samples first. On-the-ground sourcing liaison in Spain.",
	eyebrow: "Spanish EVOO sourcing · For international buyers",
	h1Lead: "Source premium Spanish olive oil",
	h1Highlight: "without the guesswork.",
	lead: "I help importers, distributors and gourmet buyers find the right extra virgin olive oil in Spain: vetted boutique mills, early-harvest and native varieties, and someone on the ground who speaks your language and theirs.",
	heroBullets: [
		"Vetted producers, not directories",
		"Samples before you commit",
		"Export requirements translated into origin",
	],
	primaryCta: "Request suppliers",
	secondaryCta: "How it works",
	secondaryNote: "Based in Valencia, Spain · Personal reply within 48 hours",
	varietiesLabel: "Varieties I work with",
	varieties: [
		"Picual",
		"Arbequina",
		"Royal",
		"Cornicabra",
		"Hojiblanca",
		"Manzanilla",
		"Empeltre",
		"Arroniz",
	],
	painsEyebrow: "Why buyers ask for help",
	painsTitle: "Buying great Spanish oil from abroad is harder than it looks.",
	painsText:
		"Spain makes outstanding extra virgin olive oil. Reaching the right mill, at the right quality, with terms your market accepts, is where most projects lose time.",
	pains: [
		{
			title: "Language and operational distance",
			text: "Many excellent small mills do not work in English and move at harvest pace. I translate your brief, follow up in origin and keep the conversation moving.",
		},
		{
			title: "Real quality versus bulk volume",
			text: "High-volume Spanish olive oil and boutique early-harvest EVOO are different products. I filter for proven quality — harvest date, traceability, awards — before your palate decides.",
		},
		{
			title: "Your market's requirements",
			text: "Packaging, labelling, certifications, MOQs, samples, export paperwork. I turn what your market demands into questions each mill can answer with facts.",
		},
	],
	processEyebrow: "How it works",
	processTitle: "From your brief to the right mill, in four steps.",
	processText:
		"No catalogue, no stock, no obligation. You describe what you need; I do the filtering in origin and connect you directly with the mill that fits.",
	process: [
		{
			title: "You define the need",
			text: "Target market, volumes, format, sensory profile, price band, certifications such as organic or PDO. The more precise the brief, the shorter the search.",
		},
		{
			title: "I shortlist trusted producers",
			text: "From mills I know first-hand I select two or three realistic options for your case — and I tell you plainly when no one fits.",
		},
		{
			title: "You taste samples",
			text: "Samples travel to you with technical sheets: variety, harvest date, acidity, packaging and indicative terms. Your palate has the final word.",
		},
		{
			title: "You deal direct with the mill",
			text: "Once a match is validated, I connect you with the producer to agree supply and export terms directly. No hidden margin on the oil.",
		},
	],
	supplyEyebrow: "Supply routes",
	supplyTitle: "Three ways I usually connect buyers.",
	supplyText:
		"I hold no stock and sell no oil myself. These are the supply routes I open between your business and the right producer in Spain.",
	supplyNote:
		"Every route can start with tasting samples before any volume is discussed.",
	supply: [
		{
			title: "Bottled oil under the producer's brand",
			text: "Boutique early-harvest EVOO with its own label, story and awards record. For importers and gourmet retail that sell origin and craft.",
			points: [
				"Single-estate and limited editions",
				"Native varieties with traceable harvest",
				"Export-ready labelling and paperwork",
			],
		},
		{
			title: "Private label and OEM projects",
			text: "Your brand, Spanish oil. For private label brands that need a reliable mill behind their label, with consistent profile and format.",
			points: [
				"Profile matched to your brief",
				"Formats from 250 ml to 5 L and Bag-in-Box",
				"MOQs and lead times agreed up front",
			],
		},
		{
			title: "Professional and foodservice formats",
			text: "High-grade oil for HORECA groups, restaurant chains and foodservice: consistent quality in practical formats.",
			points: [
				"HORECA, Bag-in-Box and high-grade bulk",
				"Continuity across harvests",
				"Technical sheets your chefs can read",
			],
		},
	],
	roleEyebrow: "My role",
	roleTitle: "A liaison in origin, not another middleman.",
	roleText: [
		"I am Javier, based in Valencia. I am not a mill and I do not trade oil from a warehouse: I work alongside small Spanish producers, know how they harvest and bottle, and connect each buyer with the mill that genuinely fits their brief.",
		"You always know who makes your oil and under what terms. My work is the search, the filtering and the connection — the supply contract stays between you and the producer.",
	],
	rolePoints: [
		"First-hand knowledge of Spanish producing regions",
		"Direct line to small mills that rarely export alone",
		"Technical and commercial translation, both directions",
	],
	faqTitle: "Questions buyers usually ask",
	faq: [
		{
			q: "Do you sell olive oil directly?",
			a: "No. I hold no stock and take no margin on the oil. I source, filter and connect: the purchase and export contract is agreed directly between you and the mill.",
		},
		{
			q: "What does your service cost?",
			a: "It depends on the scope of the search. After your first brief I send a proposal with scope, timing and a fixed fee before any work starts — agreed in writing, no surprises.",
		},
		{
			q: "Can I taste before committing to volumes?",
			a: "Yes, and you should. Every route starts with samples plus technical sheets (variety, harvest date, analysis, packaging, indicative terms) so your team can validate before discussing volumes.",
		},
		{
			q: "Which volumes and formats are realistic?",
			a: "Boutique bottled oil typically runs from a few hundred to a few thousand bottles; private label and foodservice projects scale higher. Tell me your target in the form and I will confirm what each shortlisted mill can actually deliver.",
		},
		{
			q: "Do you handle export paperwork and logistics?",
			a: "The mill invoices and ships as exporter; I make sure labelling, certifications and documents match your market's requirements before anything leaves Spain, and I stay available while the first order settles.",
		},
	],
	formEyebrow: "Start here",
	formTitle: "Tell me what you need to source.",
	formText:
		"One careful brief beats ten email threads. Fill in what you can — I reply personally within 48 hours with first questions or candidate mills.",
	company: "Company",
	companyPlaceholder: "Company name (optional)",
	website: "Website",
	websitePlaceholder: "https:// (optional)",
	name: "Full name",
	namePlaceholder: "Your name",
	email: "Work email",
	emailPlaceholder: "you@company.com",
	phone: "Phone / WhatsApp",
	phonePlaceholder: "+44 … (optional)",
	country: "Country / target market",
	countryPlaceholder: "e.g. Germany, USA, Japan…",
	buyerProfile: "Buyer profile",
	buyerProfilePlaceholder: "Select your profile",
	buyerProfiles: [
		{ value: "importer-distributor", label: "Importer / Distributor" },
		{ value: "gourmet-retail", label: "Gourmet Retail" },
		{ value: "horeca-group", label: "HORECA / Restaurant Group" },
		{ value: "private-label", label: "Private Label Brand" },
		{ value: "other", label: "Other" },
	],
	supplyType: "What are you looking for?",
	supplyTypePlaceholder: "Select supply type",
	supplyTypes: [
		{ value: "branded", label: "Branded Spanish EVOO" },
		{ value: "private-label", label: "Private Label" },
		{ value: "bulk-foodservice", label: "Bulk / Foodservice" },
		{ value: "samples-first", label: "Tasting Samples First" },
	],
	message: "Requirements",
	messagePlaceholder:
		"Volumes, formats, varieties (Picual, Arbequina, Royal, Cornicabra…), organic or PDO needs, target price band, deadlines…",
	privacyBefore: "I have read and accept the",
	privacyLink: "privacy policy",
	privacyAfter: ".",
	submit: "Request suppliers",
	formAsideTitle: "Prefer email?",
	formAsideText: "Write to me directly at",
	formAsideMail: "hola@aoveyco.com",
	formAsideSteps: [
		{
			title: "It comes straight to me",
			text: "No sales team, no auto-reply. I read your brief myself.",
		},
		{
			title: "Reply within 48 hours",
			text: "First questions, or first candidate mills when the brief is clear.",
		},
		{
			title: "Samples, then direct contact",
			text: "You taste first; the supply terms stay between you and the mill.",
		},
	],
	breadcrumbHome: "Home",
	breadcrumbCurrent: "Spanish olive oil sourcing",
	updated: "Updated",
};
