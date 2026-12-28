import { n as e, t } from "./math-gmytRFiT.js";
import { _ as n, b as r, d as i, g as a, h as o, i as s, l as c, m as l, s as u, v as d, y as f } from "./vn-overlays-CGDsCjV-.js";
import { a as p, i as m, n as h, o as g, r as _, s as v, t as y } from "./config-B8AgLP9H.js";
import { t as b } from "./easing-clG9C_9h.js";
import { t as x } from "./seeded-random-CpAovJlZ.js";
import { D as S, E as ee, O as te, T as ne, _ as C, b as w, f as T, g as E, h as re, l as ie, u as D, v as ae, w as oe, x as se, y as ce } from "./vn-scene-frame-CnI1hG88.js";
import { n as le, t as ue } from "./animation-readiness-lBpNrbgR.js";
import { c as de, o as fe, r as pe, s as me } from "./vn-lights-Qi-5XwAP.js";
import { a as he, n as ge } from "./visual-effect-settings-079mT28k.js";
import { n as _e } from "./scene-layer-material-Cw3h6k-S.js";
// scripts/utils/local-storage.ts
function ve(e) {
	try {
		return JSON.parse(localStorage.getItem(e) ?? "null");
	} catch {
		return null;
	}
}
function ye(e, t) {
	try {
		localStorage.setItem(e, JSON.stringify(t));
	} catch {}
}
var be = (e) => t(Math.round(Number(e) || 0), -10, 10), xe = [
	{
		id: "basic",
		label: "vn.atmosphere.groups.basic",
		types: [
			"none",
			"particles",
			"snow",
			"rain",
			"embers",
			"fireflies",
			"sparks"
		]
	},
	{
		id: "nature",
		label: "vn.atmosphere.groups.nature",
		types: [
			"animals",
			"insects",
			"bubbles",
			"ash",
			"sakura",
			"sand_grains",
			"bokeh",
			"hail",
			"leaves",
			"clover",
			"fluff",
			"smoke"
		]
	},
	{
		id: "magic",
		label: "vn.atmosphere.groups.magic",
		types: ["divine_motes"]
	},
	{
		id: "dark",
		label: "vn.atmosphere.groups.dark",
		types: ["eldritch_spores", "glass_dust"]
	},
	{
		id: "chaos",
		label: "vn.atmosphere.groups.chaos",
		types: ["apocalypse_debris", "void_shards"]
	},
	{
		id: "special",
		label: "vn.atmosphere.groups.special",
		types: [
			"confetti",
			"ghosts",
			"feathers",
			"page_scraps",
			"cards",
			"balloons",
			"meteors",
			"weapons"
		]
	}
], Se = xe.flatMap((e) => e.types), Ce = {
	none: "vn.atmosphere.particles.none",
	particles: "vn.atmosphere.particles.particles",
	snow: "vn.atmosphere.particles.snow",
	rain: "vn.atmosphere.particles.rain",
	embers: "vn.atmosphere.particles.embers",
	fireflies: "vn.atmosphere.particles.fireflies",
	animals: "vn.atmosphere.particles.animals",
	insects: "vn.atmosphere.particles.insects",
	sparks: "vn.atmosphere.particles.sparks",
	bubbles: "vn.atmosphere.particles.bubbles",
	ash: "vn.atmosphere.particles.ash",
	sakura: "vn.atmosphere.particles.sakura",
	sand_grains: "vn.atmosphere.particles.sand_grains",
	bokeh: "vn.atmosphere.particles.bokeh",
	hail: "vn.atmosphere.particles.hail",
	leaves: "vn.atmosphere.particles.leaves",
	clover: "vn.atmosphere.particles.clover",
	cards: "vn.atmosphere.particles.cards",
	fluff: "vn.atmosphere.particles.fluff",
	smoke: "vn.atmosphere.particles.smoke",
	divine_motes: "vn.atmosphere.particles.divine_motes",
	eldritch_spores: "vn.atmosphere.particles.eldritch_spores",
	glass_dust: "vn.atmosphere.particles.glass_dust",
	apocalypse_debris: "vn.atmosphere.particles.apocalypse_debris",
	void_shards: "vn.atmosphere.particles.void_shards",
	confetti: "vn.atmosphere.particles.confetti",
	ghosts: "vn.atmosphere.particles.ghosts",
	feathers: "vn.atmosphere.particles.feathers",
	page_scraps: "vn.atmosphere.particles.page_scraps",
	balloons: "vn.atmosphere.particles.balloons",
	meteors: "vn.atmosphere.particles.meteors",
	weapons: "vn.atmosphere.particles.weapons"
}, we = {
	animals: [{
		id: "all",
		label: "vn.atmosphere.particleVariants.fish"
	}],
	insects: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.midges"
		},
		{
			id: "mosquitoes",
			label: "vn.atmosphere.particleVariants.mosquitoes"
		},
		{
			id: "flies",
			label: "vn.atmosphere.particleVariants.flies"
		}
	],
	weapons: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.swords"
		},
		{
			id: "arrows",
			label: "vn.atmosphere.particleVariants.arrows"
		},
		{
			id: "spears",
			label: "vn.atmosphere.particleVariants.spears"
		},
		{
			id: "daggers",
			label: "vn.atmosphere.particleVariants.daggers"
		},
		{
			id: "axes",
			label: "vn.atmosphere.particleVariants.axes"
		}
	],
	ghosts: [{
		id: "all",
		label: "vn.atmosphere.particleVariants.ghostVortex"
	}, {
		id: "vortex_center",
		label: "vn.atmosphere.particleVariants.ghostVortexCenter"
	}],
	meteors: [{
		id: "all",
		label: "vn.atmosphere.particleVariants.shootingStars"
	}, {
		id: "comets",
		label: "vn.atmosphere.particleVariants.comets"
	}],
	feathers: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.all"
		},
		{
			id: "black",
			label: "vn.atmosphere.particleVariants.black"
		},
		{
			id: "white",
			label: "vn.atmosphere.particleVariants.white"
		}
	],
	page_scraps: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.all"
		},
		{
			id: "pages",
			label: "vn.atmosphere.particleVariants.pages"
		},
		{
			id: "parchment",
			label: "vn.atmosphere.particleVariants.parchment"
		}
	],
	cards: [{
		id: "all",
		label: "vn.atmosphere.particleVariants.standardCards"
	}, {
		id: "custom",
		label: "vn.atmosphere.particleVariants.customDeck"
	}],
	rain: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.rain"
		},
		{
			id: "downpour",
			label: "vn.atmosphere.particleVariants.downpour"
		},
		{
			id: "drizzle",
			label: "vn.atmosphere.particleVariants.drizzle"
		},
		{
			id: "slanted",
			label: "vn.atmosphere.particleVariants.slanted"
		}
	],
	snow: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.snow"
		},
		{
			id: "heavy",
			label: "vn.atmosphere.particleVariants.snowfall"
		},
		{
			id: "flurry",
			label: "vn.atmosphere.particleVariants.flurry"
		},
		{
			id: "dust",
			label: "vn.atmosphere.particleVariants.iceDust"
		},
		{
			id: "flakes",
			label: "vn.atmosphere.particleVariants.bigFlakes"
		},
		{
			id: "blizzard",
			label: "vn.atmosphere.particleVariants.blizzard"
		},
		{
			id: "crystals",
			label: "vn.atmosphere.particleVariants.crystals"
		}
	],
	particles: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.risingMotes"
		},
		{
			id: "settle",
			label: "vn.atmosphere.particleVariants.settlingDust"
		},
		{
			id: "stars",
			label: "vn.atmosphere.particleVariants.starDust"
		},
		{
			id: "motes",
			label: "vn.atmosphere.particleVariants.warmMotes"
		},
		{
			id: "cosmic",
			label: "vn.atmosphere.particleVariants.cosmic"
		}
	],
	sparks: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.sparks"
		},
		{
			id: "fountain",
			label: "vn.atmosphere.particleVariants.sparkFountain"
		},
		{
			id: "falling",
			label: "vn.atmosphere.particleVariants.fallingSparks"
		},
		{
			id: "electric",
			label: "vn.atmosphere.particleVariants.electric"
		}
	],
	embers: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.embers"
		},
		{
			id: "bonfire",
			label: "vn.atmosphere.particleVariants.bonfire"
		},
		{
			id: "smolder",
			label: "vn.atmosphere.particleVariants.smolder"
		}
	],
	bokeh: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.warmBokeh"
		},
		{
			id: "cool",
			label: "vn.atmosphere.particleVariants.coolBokeh"
		},
		{
			id: "neon",
			label: "vn.atmosphere.particleVariants.neonBokeh"
		},
		{
			id: "dream",
			label: "vn.atmosphere.particleVariants.dream"
		},
		{
			id: "ether",
			label: "vn.atmosphere.particleVariants.ether"
		}
	],
	bubbles: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.bubbles"
		},
		{
			id: "champagne",
			label: "vn.atmosphere.particleVariants.champagne"
		},
		{
			id: "boil",
			label: "vn.atmosphere.particleVariants.boiling"
		},
		{
			id: "abyss",
			label: "vn.atmosphere.particleVariants.abyss"
		}
	],
	ash: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.ash"
		},
		{
			id: "heavy",
			label: "vn.atmosphere.particleVariants.ashfall"
		},
		{
			id: "big",
			label: "vn.atmosphere.particleVariants.ashFlakes"
		}
	],
	sand_grains: [{
		id: "all",
		label: "vn.atmosphere.particleVariants.sandStorm"
	}, {
		id: "ground",
		label: "vn.atmosphere.particleVariants.groundDrift"
	}],
	confetti: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.confettiRibbons"
		},
		{
			id: "pieces",
			label: "vn.atmosphere.particleVariants.confettiOnly"
		},
		{
			id: "ribbon",
			label: "vn.atmosphere.particleVariants.ribbonsOnly"
		}
	],
	divine_motes: [
		{
			id: "all",
			label: "vn.atmosphere.particleVariants.fallingMotes"
		},
		{
			id: "rise",
			label: "vn.atmosphere.particleVariants.ascendingMotes"
		},
		{
			id: "twinkle",
			label: "vn.atmosphere.particleVariants.twinklingMotes"
		}
	],
	smoke: [{
		id: "all",
		label: "vn.atmosphere.particleVariants.smoke"
	}, {
		id: "steam",
		label: "vn.atmosphere.particleVariants.steam"
	}],
	leaves: [{
		id: "all",
		label: "vn.atmosphere.particleVariants.fallingLeaves"
	}, {
		id: "gale",
		label: "vn.atmosphere.particleVariants.windblownLeaves"
	}],
	clover: [{
		id: "all",
		label: "vn.atmosphere.particleVariants.commonClover"
	}, {
		id: "magic",
		label: "vn.atmosphere.particleVariants.magicClover"
	}]
}, Te = {
	none: "fa-ban",
	particles: "fa-circle",
	snow: "fa-snowflake",
	rain: "fa-cloud-rain",
	embers: "fa-fire",
	fireflies: "fa-bug",
	animals: "fa-paw",
	insects: "fa-bugs",
	sparks: "fa-bolt",
	bubbles: "fa-water",
	ash: "fa-smog",
	sakura: "fa-fan",
	sand_grains: "fa-wind",
	bokeh: "fa-circle-dot",
	hail: "fa-cloud-meatball",
	leaves: "fa-leaf",
	clover: "fa-clover",
	cards: "fa-clone",
	fluff: "fa-seedling",
	smoke: "fa-cloud",
	divine_motes: "fa-sun",
	eldritch_spores: "fa-eye",
	glass_dust: "fa-window-restore",
	apocalypse_debris: "fa-explosion",
	void_shards: "fa-burst",
	confetti: "fa-champagne-glasses",
	ghosts: "fa-ghost",
	feathers: "fa-feather",
	page_scraps: "fa-scroll",
	balloons: "fa-gift",
	meteors: "fa-meteor",
	weapons: "fa-khanda"
}, Ee = /* @__PURE__ */ new Map([
	["shooting_stars", "meteors:all"],
	["comets", "meteors:comets"],
	["abyss_bubbles", "bubbles:abyss"],
	["dream_orbs", "bokeh:dream"],
	["ether_wisps", "bokeh:ether"],
	["cosmic_dust", "particles:cosmic"],
	["shadow_wisps", "none"],
	["blood_motes", "none"]
]);
function De(e) {
	if (e === "cards:endless_wonders" || e === "cards:many_more_things") return "cards";
	let t = Ee.get(e.split(":")[0]) ?? e;
	return t === "meteors:all" ? "meteors" : t === "ghosts:all" ? "ghosts" : t;
}
var Oe = [...Ee.values()].filter((e) => e !== "none");
function ke(e) {
	return Ee.get(e) ?? e;
}
// scripts/utils/text.ts
function Ae(e) {
	return String(e ?? "").replace(/^(?:\p{Extended_Pictographic}|️|‍|\s)+/u, "");
}
var je = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
function O(e) {
	return String(e ?? "").replace(/[&<>"']/g, (e) => je[e]);
}
// scripts/utils/paths.ts
function Me(e) {
	let t = String(e ?? "");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}
function Ne(e) {
	return Me(e).replace(/^\//, "").replace(/\\/g, "/");
}
function Pe(e) {
	return "url(\"" + e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"") + "\")";
}
// scripts/utils/file-picker.ts
function Fe() {
	return globalThis.foundry?.applications?.apps?.FilePicker?.implementation ?? globalThis.FilePicker;
}
// scripts/visual-dialog/overlay/vn-nameplate.ts
var Ie = "__hidden__", Le = [
	"frame",
	"font",
	"color"
], Re = "modules/player-queue/assets/dialog name labels", ze;
async function Be() {
	return ze ??= Promise.resolve().then(async () => {
		let { files: e } = await Fe().browse("data", Re), t = e.filter((e) => /\.(webp|png|jpe?g|gif)$/i.test(e)), n = new Set(t.map(Ne));
		return [...t, ...Object.keys(He).filter((e) => !n.has(e))];
	}).catch(() => Object.keys(He)), ze;
}
var Ve = {
	fantasy: "vn.nameplates.themes.fantasy",
	gothic: "vn.nameplates.themes.gothic",
	retro: "vn.nameplates.themes.retro",
	other: "vn.nameplates.themes.other"
}, He = {
	"modules/player-queue/assets/dialog name labels/name_label_drakkenheim.webp": {
		labelKey: "vn.nameplates.labels.amethyst",
		theme: "gothic",
		textWidth: 290,
		paddingX: 45,
		offsetY: -2,
		fontSize: "1.2em"
	},
	"modules/player-queue/assets/dialog name labels/name_label_dark_fantasy.webp": {
		labelKey: "vn.nameplates.labels.thorns",
		theme: "gothic",
		textWidth: 290,
		paddingX: 45,
		offsetY: -2,
		fontSize: "1.2em"
	},
	"modules/player-queue/assets/dialog name labels/name_label_knight.webp": {
		labelKey: "vn.nameplates.labels.heraldry",
		theme: "fantasy",
		textWidth: 270,
		paddingX: 55,
		offsetY: -2,
		fontSize: "1.2em"
	},
	"modules/player-queue/assets/dialog name labels/name_label_strahd.webp": {
		labelKey: "vn.nameplates.labels.bloodRubies",
		theme: "gothic",
		textWidth: 294,
		paddingX: 43,
		offsetY: 0,
		fontSize: "1.2em"
	},
	"modules/player-queue/assets/dialog name labels/name_label_desert.webp": {
		labelKey: "vn.nameplates.labels.sands",
		theme: "fantasy",
		textWidth: 280,
		paddingX: 50,
		offsetY: -2,
		fontSize: "1.2em"
	},
	"modules/player-queue/assets/dialog name labels/name_label_forest.webp": {
		labelKey: "vn.nameplates.labels.forest",
		theme: "fantasy",
		textWidth: 290,
		paddingX: 45,
		offsetY: -2,
		fontSize: "1.2em"
	},
	"modules/player-queue/assets/dialog name labels/name_label_frozen.webp": {
		labelKey: "vn.nameplates.labels.frost",
		theme: "fantasy",
		textWidth: 280,
		paddingX: 50,
		offsetY: -1,
		fontSize: "1.2em"
	},
	"modules/player-queue/assets/dialog name labels/name_label_pony.webp": {
		labelKey: "vn.nameplates.labels.rainbow",
		theme: "fantasy",
		textWidth: 270,
		paddingX: 55,
		offsetY: -1,
		fontSize: "1.2em"
	},
	"modules/player-queue/assets/dialog name labels/name_label_sea.webp": {
		labelKey: "vn.nameplates.labels.tides",
		theme: "fantasy",
		textWidth: 294,
		paddingX: 43,
		offsetY: -3,
		fontSize: "1.2em"
	},
	"modules/player-queue/assets/dialog name labels/name_label_80_detective.webp": {
		labelKey: "vn.nameplates.labels.detective",
		theme: "retro",
		textWidth: 272,
		paddingX: 54,
		offsetY: -2,
		fontSize: "1.2em",
		lightPanel: !0
	},
	"modules/player-queue/assets/dialog name labels/name_label_80_fbi.webp": {
		labelKey: "vn.nameplates.labels.fbi",
		theme: "retro",
		textWidth: 230,
		paddingX: 75,
		offsetY: 0,
		fontSize: "1.2em",
		lightPanel: !0
	},
	"modules/player-queue/assets/dialog name labels/name_label_80_hospital.webp": {
		labelKey: "vn.nameplates.labels.hospital",
		theme: "retro",
		textWidth: 272,
		paddingX: 54,
		offsetY: -7,
		fontSize: "1.2em",
		lightPanel: !0
	},
	"modules/player-queue/assets/dialog name labels/name_label_80_passport.webp": {
		labelKey: "vn.nameplates.labels.passport",
		theme: "retro",
		textWidth: 264,
		paddingX: 58,
		offsetY: -2,
		fontSize: "1.2em",
		lightPanel: !0
	},
	"modules/player-queue/assets/dialog name labels/name_label_neon.webp": {
		labelKey: "vn.nameplates.labels.neon",
		theme: "retro",
		textWidth: 276,
		paddingX: 52,
		offsetY: -2,
		fontSize: "1.2em"
	}
};
function Ue(e) {
	return He[e] ?? He[Ne(e)];
}
function We(e) {
	let t = Ue(e)?.labelKey;
	return t ? game.i18n.localize(t) : Ne(e).split("/").pop().replace(/\.[^.]+$/, "").replace(/_/g, " ");
}
function Ge(e = Object.keys(He)) {
	let t = Object.entries(Ve).map(([e, t]) => ({
		theme: e,
		label: game.i18n.localize(t),
		paths: []
	})), n = new Map(t.map((e) => [e.theme, e]));
	for (let t of e) n.get(Ue(t)?.theme ?? "other").paths.push(t);
	return t.filter((e) => e.paths.length);
}
var Ke = {
	cormorant: {
		label: "Cormorant",
		generic: "serif",
		weight: 700,
		scale: 1.25,
		spacing: "0.8px"
	},
	forum: {
		label: "Forum",
		generic: "serif",
		weight: 400,
		scale: 1.1,
		spacing: "1px"
	},
	philosopher: {
		label: "Philosopher",
		generic: "sans-serif",
		weight: 700,
		scale: 1.05,
		spacing: "0.6px"
	},
	alice: {
		label: "Alice",
		generic: "serif",
		weight: 400,
		scale: 1.1,
		spacing: "0.6px"
	},
	kurale: {
		label: "Kurale",
		generic: "serif",
		weight: 400,
		scale: 1.05,
		spacing: "0.6px"
	},
	ruslan_display: {
		label: "Ruslan Display",
		generic: "serif",
		weight: 400,
		scale: 1.1,
		spacing: "0.8px"
	},
	yeseva_one: {
		label: "Yeseva One",
		generic: "serif",
		weight: 400,
		scale: 1,
		spacing: "0.6px"
	},
	playfair_display: {
		label: "Playfair Display",
		generic: "serif",
		weight: 700,
		scale: 1,
		spacing: "0.4px"
	},
	marck_script: {
		label: "Marck Script",
		generic: "cursive",
		weight: 400,
		scale: 1.15,
		spacing: "0.5px"
	},
	lobster: {
		label: "Lobster",
		generic: "cursive",
		weight: 400,
		scale: 1.05,
		spacing: "0.5px"
	},
	caveat: {
		label: "Caveat",
		generic: "cursive",
		weight: 700,
		scale: 1.35,
		spacing: "0.5px"
	},
	amatic_sc: {
		label: "Amatic SC",
		generic: "cursive",
		weight: 700,
		scale: 1.5,
		spacing: "1px"
	},
	oswald: {
		label: "Oswald",
		generic: "sans-serif",
		weight: 600,
		scale: 1,
		spacing: "1px"
	},
	exo_2: {
		label: "Exo 2",
		generic: "sans-serif",
		weight: 600,
		scale: 1,
		spacing: "0.8px"
	},
	jura: {
		label: "Jura",
		generic: "sans-serif",
		weight: 700,
		scale: 1.05,
		spacing: "0.8px"
	},
	russo_one: {
		label: "Russo One",
		generic: "sans-serif",
		weight: 400,
		scale: .95,
		spacing: "0.6px"
	},
	press_start_2p: {
		label: "Press Start 2P",
		generic: "monospace",
		weight: 400,
		scale: .6,
		spacing: "0"
	}
}, qe = 3, Je = .75, Ye = [
	"--vn-nameplate-image",
	"--vn-nameplate-ratio",
	"--np-text-width",
	"--np-padding-x",
	"--np-offset-y",
	"--np-font-size"
], Xe = [
	"--np-font-family",
	"--np-font-weight",
	"--np-font-scale",
	"--np-letter-spacing"
], Ze = /* @__PURE__ */ new WeakMap(), Qe = /* @__PURE__ */ new Map(), $e = 0;
function et(e) {
	return n(e) && Object.entries(e).every(([e, t]) => Le.includes(e) ? t === null ? !0 : typeof t == "string" ? e === "frame" ? !0 : e === "font" ? t === "" || Object.hasOwn(Ke, t) : t === "" || /^#[0-9a-f]{6}$/i.test(t) : !1 : !1);
}
function tt(e, t) {
	let n = {
		...e,
		...t
	};
	return Object.fromEntries(Object.entries(n).filter(([, e]) => e != null));
}
function nt(e) {
	let t = (/^https?:\/\/|^\//.test(e) ? e : new URL(e, document.baseURI).href).replace(/[\n\r]/g, "");
	if (Qe.has(t)) return Qe.get(t);
	let n = {
		url: t,
		cfg: Ue(e) ?? {},
		ratio: 0
	};
	return n.ready = new Promise((e) => {
		let r = new Image();
		r.onload = () => {
			n.ratio = r.naturalWidth && r.naturalHeight ? r.naturalWidth / r.naturalHeight : qe, e(!0);
		}, r.onerror = () => {
			Qe.delete(t), e(!1);
		}, r.src = t;
	}), Qe.set(t, n), n;
}
function rt(e, { url: t, cfg: n, ratio: r }) {
	e.style.setProperty("--vn-nameplate-image", Pe(t)), e.style.setProperty("--vn-nameplate-ratio", String(r)), e.style.setProperty("--np-text-width", `${n.textWidth ?? 290}px`), e.style.setProperty("--np-padding-x", `${n.paddingX ?? 0}px`), e.style.setProperty("--np-offset-y", `${n.offsetY ?? 0}px`), e.style.setProperty("--np-font-size", n.fontSize ?? "0.9em");
}
function it(e) {
	e.style.transition = "none", e.style.removeProperty("--np-fit");
	let t = 1;
	for (let n = 0; n < 4 && e.scrollWidth > e.clientWidth && t > Je; n++) t = Math.max(Je, t * (e.clientWidth / e.scrollWidth) * .98), e.style.setProperty("--np-fit", t.toFixed(3));
	e.style.removeProperty("transition");
}
function k(e = document) {
	e.querySelectorAll(".vn-nameplate-text").forEach(it);
}
function at(e) {
	let t = ++$e, n = document.documentElement, r = (r) => {
		t === $e && (r ? rt(n, r) : Ye.forEach((e) => n.style.removeProperty(e)), document.body.classList.toggle("vn-nameplate-has-image", !!r), document.body.classList.toggle("vn-nameplate-light-panel", r?.cfg.lightPanel === !0), document.body.classList.toggle("vn-nameplate-hidden", e === Ie), k());
	};
	if (!e || e === "__hidden__") return r(null);
	document.body.classList.remove("vn-nameplate-hidden");
	let i = nt(e);
	i.ratio ? r(i) : i.ready.then((e) => r(e ? i : null));
}
function ot(e) {
	let t = document.documentElement.style;
	/^#[0-9a-f]{6}$/i.test(e) ? t.setProperty("--np-text-color", e) : t.removeProperty("--np-text-color");
}
function st(e) {
	let t = e && Object.hasOwn(Ke, e) ? Ke[e] : null;
	return t ? `"PQ ${t.label}", ${t.generic}` : "";
}
function ct(e, t) {
	Xe.forEach((t) => e.style.removeProperty(t));
	let n = st(t);
	if (!n) return null;
	let r = Ke[t];
	return e.style.setProperty("--np-font-family", n), e.style.setProperty("--np-font-weight", String(r.weight)), e.style.setProperty("--np-font-scale", String(r.scale)), e.style.setProperty("--np-letter-spacing", r.spacing), document.fonts?.load(`${r.weight} 1em ${n}`, "AaЯя").catch(() => {});
}
function lt(e) {
	let t = ct(document.documentElement, e);
	document.body.classList.toggle("vn-nameplate-font", !!st(e)), k(), t?.then(() => k());
}
function ut(e, t) {
	let n = (n) => {
		Ze.get(e)?.frame === t && (n ? rt(e, n) : Ye.forEach((t) => e.style.removeProperty(t)), t === void 0 ? delete e.dataset.npFrame : e.dataset.npFrame = n ? "image" : t === "__hidden__" ? "hidden" : "plain", e.classList.toggle("vn-nameplate-light-panel", n?.cfg.lightPanel === !0), k(e));
	};
	if (!t || t === "__hidden__") return n(null);
	let r = nt(t);
	r.ratio ? n(r) : r.ready.then((e) => n(e ? r : null));
}
function dt(e, t) {
	let n = Ze.get(e) ?? {};
	if (Ze.set(e, t), n.frame !== t.frame && ut(e, t.frame), n.font !== t.font) {
		let n = ct(e, t.font);
		t.font === void 0 ? delete e.dataset.npFont : e.dataset.npFont = t.font ? "custom" : "theme", t.font === "" && e.style.setProperty("--np-font-scale", "1"), k(e), n?.then(() => {
			e.isConnected && k(e);
		});
	}
	n.color !== t.color && (t.color === void 0 ? e.style.removeProperty("--np-text-color") : e.style.setProperty("--np-text-color", t.color || "initial"));
}
// scripts/visual-dialog/visual-effects/atmosphere/config/visual-types.ts
var ft = [
	{
		id: "basic",
		label: "vn.atmosphere.groups.basic",
		effects: { none: {
			label: "vn.atmosphere.visual.none",
			icon: "fa-ban"
		} }
	},
	{
		id: "time",
		label: "vn.atmosphere.groups.time",
		effects: { sky: {
			label: "vn.atmosphere.visual.skyFamily",
			icon: "fa-cloud-sun",
			tier: "light",
			variants: {
				all: "vn.atmosphere.visual.day",
				dawn: "vn.atmosphere.visual.dawn",
				sunset: "vn.atmosphere.visual.sunset",
				dusk: "vn.atmosphere.visual.dusk",
				overcast: "vn.atmosphere.visual.overcast",
				moonlight: "vn.atmosphere.visual.moonlight"
			}
		} }
	},
	{
		id: "places",
		label: "vn.atmosphere.groups.places",
		effects: {
			firelight: {
				label: "vn.atmosphere.visual.firelightFamily",
				icon: "fa-fire-flame-simple",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visual.candlelit",
					torchlit: "vn.atmosphere.visual.torchlit"
				}
			},
			window_scene: {
				label: "vn.atmosphere.visual.windowFamily",
				icon: "fa-window-maximize",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visual.windowlight",
					stained_glass: "vn.atmosphere.visual.stainedGlass"
				}
			},
			flashlight: {
				label: "vn.atmosphere.visual.flashlight",
				icon: "fa-flashlight",
				tier: "light"
			},
			fluorescent: {
				label: "vn.atmosphere.visual.fluorescent",
				icon: "fa-lightbulb",
				tier: "light"
			},
			forest: {
				label: "vn.atmosphere.visual.forest",
				icon: "fa-tree",
				tier: "light"
			},
			cave: {
				label: "vn.atmosphere.visual.cave",
				icon: "fa-mountain",
				tier: "light"
			}
		}
	},
	{
		id: "nature",
		label: "vn.atmosphere.groups.nature",
		effects: {
			storm: {
				label: "vn.atmosphere.visual.storm",
				icon: "fa-bolt",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visualVariants.thunderstorm",
					distant: "vn.atmosphere.visualVariants.distantStorm",
					gale: "vn.atmosphere.visualVariants.nightGale"
				}
			},
			rain_glass: {
				label: "vn.atmosphere.visual.rainGlass",
				icon: "fa-cloud-rain",
				tier: "medium"
			},
			underwater: {
				label: "vn.atmosphere.visual.underwater",
				icon: "fa-water",
				tier: "heavy"
			},
			flood: {
				label: "vn.atmosphere.visual.flood",
				icon: "fa-water"
			},
			eclipse: {
				label: "vn.atmosphere.visual.eclipse",
				icon: "fa-circle-half-stroke",
				variants: {
					all: "vn.atmosphere.visualVariants.eclipseShadow",
					sun: "vn.atmosphere.visualVariants.eclipseSun",
					phase: "vn.atmosphere.visualVariants.eclipsePhase"
				}
			},
			sandstorm: {
				label: "vn.atmosphere.visual.sandstorm",
				icon: "fa-wind",
				tier: "medium"
			},
			ice: {
				label: "vn.atmosphere.visual.iceFamily",
				icon: "fa-temperature-low",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visual.frost",
					cold: "vn.atmosphere.visual.cold",
					blizzard: "vn.atmosphere.visualVariants.blizzard",
					hoarfrost: "vn.atmosphere.visualVariants.hoarfrost"
				}
			},
			fog: {
				label: "vn.atmosphere.visual.fog",
				icon: "fa-smog",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visualVariants.fogMedium",
					light: "vn.atmosphere.visualVariants.fogLight",
					dense: "vn.atmosphere.visualVariants.fogDense",
					ground: "vn.atmosphere.visualVariants.fogGround"
				}
			},
			heat: {
				label: "vn.atmosphere.visual.heat",
				icon: "fa-temperature-high",
				tier: "medium"
			},
			lens_flare: {
				label: "vn.atmosphere.visual.lensFlare",
				icon: "fa-sun-bright",
				tier: "light",
				variants: {
					all: "vn.atmosphere.visualVariants.goldenHour",
					anamorphic: "vn.atmosphere.visualVariants.anamorphic",
					noon: "vn.atmosphere.visualVariants.noonSun"
				}
			},
			earthquake: {
				label: "vn.atmosphere.visual.earthquake",
				icon: "fa-house-crack",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visualVariants.shocks",
					constant: "vn.atmosphere.visualVariants.constant"
				}
			}
		}
	},
	{
		id: "magic",
		label: "vn.atmosphere.groups.magic",
		effects: {
			backlight: {
				label: "vn.atmosphere.visual.backlight",
				icon: "fa-sun",
				tier: "light"
			},
			divine: {
				label: "vn.atmosphere.visual.divine",
				icon: "fa-sun",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visualVariants.radiance",
					cathedral: "vn.atmosphere.visualVariants.cathedral",
					mist: "vn.atmosphere.visualVariants.goldenMist"
				}
			},
			sacred: {
				label: "vn.atmosphere.visual.sacred",
				icon: "fa-dove",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visualVariants.purity",
					lunar: "vn.atmosphere.visualVariants.lunar"
				}
			},
			dream: {
				label: "vn.atmosphere.visual.dream",
				icon: "fa-cloud-moon",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visualVariants.lucid",
					nightmare: "vn.atmosphere.visualVariants.nightmare",
					doze: "vn.atmosphere.visualVariants.doze"
				}
			},
			planes: {
				label: "vn.atmosphere.visual.planes",
				icon: "fa-layer-group",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visualVariants.etherealPlane",
					deep_ethereal: "vn.atmosphere.visualVariants.deepEtherealPlane",
					astral: "vn.atmosphere.visualVariants.astralPlane",
					shadow: "vn.atmosphere.visualVariants.shadowPlane",
					fey: "vn.atmosphere.visualVariants.feyPlane"
				}
			},
			mirror_world: {
				label: "vn.atmosphere.visual.mirrorWorld",
				icon: "fa-water"
			},
			heavenly_path: {
				label: "vn.atmosphere.visual.heavenlyPath",
				icon: "fa-stairs",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visualVariants.heavenlyAngels",
					portal: "vn.atmosphere.visualVariants.heavenlyPortal",
					ascension: "vn.atmosphere.visualVariants.heavenlyAscension"
				}
			}
		}
	},
	{
		id: "dark",
		label: "vn.atmosphere.groups.dark",
		effects: {
			darkness: {
				label: "vn.atmosphere.visual.darknessFamily",
				icon: "fa-circle-half-stroke",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visual.dark",
					corruption: "vn.atmosphere.visual.corruption",
					shadow_intrigue: "vn.atmosphere.visual.shadow_intrigue"
				}
			},
			eldritch_depths: {
				label: "vn.atmosphere.visual.eldritchFamily",
				icon: "fa-eye",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visual.eldritch",
					abyss: "vn.atmosphere.visual.abyss"
				}
			},
			dark_sorcery: {
				label: "vn.atmosphere.visual.sorceryFamily",
				icon: "fa-skull",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visualVariants.necroticMist",
					flame: "vn.atmosphere.visualVariants.blackFlame",
					circle: "vn.atmosphere.visualVariants.ritualCircle"
				}
			}
		}
	},
	{
		id: "chaos",
		label: "vn.atmosphere.groups.chaos",
		effects: {
			fire: {
				label: "vn.atmosphere.visual.fire",
				icon: "fa-fire-flame-curved",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visualVariants.inferno",
					room: "vn.atmosphere.visualVariants.roomFire"
				}
			},
			catastrophe: {
				label: "vn.atmosphere.visual.catastropheFamily",
				icon: "fa-explosion",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visual.apocalypse",
					blood_moon: "vn.atmosphere.visual.blood_moon"
				}
			},
			cosmic_horror: {
				label: "vn.atmosphere.visual.cosmic_horror",
				icon: "fa-moon",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visualVariants.cosmicHorizon",
					spiral: "vn.atmosphere.visualVariants.cosmicDepth",
					extinction: "vn.atmosphere.visualVariants.cosmicExtinction"
				}
			},
			cosmic_entity: {
				label: "vn.atmosphere.visualVariants.entity",
				icon: "fa-eye",
				tier: "heavy"
			},
			void_breach: {
				label: "vn.atmosphere.visual.void_breach",
				icon: "fa-burst",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visualVariants.nebula",
					dark: "vn.atmosphere.visualVariants.blackRifts",
					fissure: "vn.atmosphere.visualVariants.fissures",
					planes: "vn.atmosphere.visualVariants.planes"
				}
			},
			space_rupture: {
				label: "vn.atmosphere.visual.spaceRupture",
				icon: "fa-bolt-lightning",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visualVariants.ruptureMaw",
					fracture: "vn.atmosphere.visualVariants.ruptureFracture",
					jade: "vn.atmosphere.visualVariants.ruptureJade"
				}
			},
			glass_shatter: {
				label: "vn.atmosphere.visual.glass_shatter",
				icon: "fa-window-restore",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visualVariants.glassCrack",
					shards: "vn.atmosphere.visualVariants.glassShards",
					background: "vn.atmosphere.visualVariants.glassBackground"
				}
			},
			gravity_collapse: {
				label: "vn.atmosphere.visual.gravityCollapse",
				icon: "fa-meteor",
				tier: "heavy"
			}
		}
	},
	{
		id: "special",
		label: "vn.atmosphere.groups.special",
		effects: {
			warmth: {
				label: "vn.atmosphere.visual.warmthFamily",
				icon: "fa-mug-hot",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visual.warm",
					carnival: "vn.atmosphere.visual.carnival"
				}
			},
			drunk: {
				label: "vn.atmosphere.visual.drunk",
				icon: "fa-beer-mug-empty",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visualVariants.drunk",
					tipsy: "vn.atmosphere.visualVariants.tipsy",
					wasted: "vn.atmosphere.visualVariants.wasted"
				}
			},
			ghosts: {
				label: "vn.atmosphere.visual.ghosts",
				icon: "fa-ghost",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visualVariants.graveyard",
					lights: "vn.atmosphere.visualVariants.fadingLights",
					shadows: "vn.atmosphere.visualVariants.shadowWhispers"
				}
			},
			hologram: {
				label: "vn.atmosphere.visual.hologram",
				icon: "fa-cube",
				tier: "medium"
			},
			kaleidoscope: {
				label: "vn.atmosphere.visual.kaleidoscope",
				icon: "fa-snowflake",
				tier: "heavy"
			},
			cubes: {
				label: "vn.atmosphere.visual.cubes",
				icon: "fa-cubes",
				tier: "heavy",
				variants: {
					all: "vn.atmosphere.visualVariants.cubesSingle",
					full: "vn.atmosphere.visualVariants.cubesFull"
				}
			}
		}
	},
	{
		id: "cinema",
		label: "vn.atmosphere.groups.cinema",
		effects: {
			monochrome: {
				label: "vn.atmosphere.visual.monochrome",
				icon: "fa-circle-half-stroke",
				tier: "light"
			},
			noir: {
				label: "vn.atmosphere.visual.noir",
				icon: "fa-film",
				tier: "light",
				variants: {
					all: "vn.atmosphere.visualVariants.classic",
					blinds: "vn.atmosphere.visualVariants.blinds",
					smoke: "vn.atmosphere.visualVariants.smoky"
				}
			},
			memory: {
				label: "vn.atmosphere.visual.memory",
				icon: "fa-clock-rotate-left",
				tier: "light",
				variants: {
					all: "vn.atmosphere.visualVariants.warmSepia",
					heavy: "vn.atmosphere.visualVariants.heavyMemory",
					faded: "vn.atmosphere.visualVariants.fadedFrame"
				}
			},
			paper_map: {
				label: "vn.atmosphere.visual.paperMap",
				icon: "fa-map",
				tier: "medium"
			},
			neon: {
				label: "vn.atmosphere.visual.neon",
				icon: "fa-city",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visualVariants.cyberpunk",
					club: "vn.atmosphere.visualVariants.club",
					wet: "vn.atmosphere.visualVariants.wetStreets"
				}
			},
			vhs: {
				label: "vn.atmosphere.visual.vhs",
				icon: "fa-tape",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visualVariants.tape",
					night: "vn.atmosphere.visualVariants.nightCam",
					chewed: "vn.atmosphere.visualVariants.chewed"
				}
			},
			old_tv: {
				label: "vn.atmosphere.visual.oldTv",
				icon: "fa-tv",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visualVariants.tvTube",
					mono: "vn.atmosphere.visualVariants.tvMono",
					weak: "vn.atmosphere.visualVariants.tvWeak"
				}
			},
			peephole: {
				label: "vn.atmosphere.visual.peephole",
				icon: "fa-door-closed",
				tier: "light"
			},
			old_film: {
				label: "vn.atmosphere.visual.oldFilm",
				icon: "fa-clapperboard",
				tier: "medium",
				variants: {
					all: "vn.atmosphere.visualVariants.filmReel",
					silent: "vn.atmosphere.visualVariants.silentFilm",
					damaged: "vn.atmosphere.visualVariants.damagedFilm"
				}
			}
		}
	}
], pt = ft.flatMap(({ effects: e }) => Object.entries(e));
function mt(e) {
	return Object.fromEntries(pt.filter(([, t]) => t[e] !== void 0).map(([t, n]) => [t, n[e]]));
}
var ht = ft.map(({ id: e, label: t, effects: n }) => ({
	id: e,
	label: t,
	types: Object.keys(n)
})), gt = pt.map(([e]) => e), _t = mt("label"), vt = mt("icon"), yt = Object.fromEntries(Object.entries(mt("variants")).map(([e, t]) => [e, Object.entries(t).map(([e, t]) => ({
	id: e,
	label: t
}))])), bt = mt("tier");
function xt(e) {
	return A(e ?? "") !== "backlight";
}
var St = {
	firelight: "candlelit",
	"firelight:torchlit": "torchlit",
	window_scene: "windowlight",
	"window_scene:stained_glass": "stained_glass",
	ice: "frost",
	"ice:cold": "cold",
	"ice:blizzard": "frost:blizzard",
	"ice:hoarfrost": "frost:hoarfrost",
	sky: "day",
	"sky:dawn": "dawn",
	"sky:sunset": "sunset",
	"sky:dusk": "dusk",
	"sky:overcast": "overcast",
	"sky:moonlight": "moonlight",
	darkness: "dark",
	"darkness:corruption": "corruption",
	"darkness:shadow_intrigue": "shadow_intrigue",
	eldritch_depths: "eldritch",
	"eldritch_depths:abyss": "abyss",
	cosmic_entity: "cosmic_horror:eye",
	catastrophe: "apocalypse",
	"catastrophe:blood_moon": "blood_moon",
	warmth: "warm",
	"warmth:carnival": "carnival"
}, Ct = new Map([
	...Object.entries(St).map(([e, t]) => [t, e]),
	["ethereal", "planes"],
	["void_breach:opening", "void_breach"],
	["glass_shatter:center", "glass_shatter"]
]);
function wt(e) {
	let n = Number(e);
	return Number.isFinite(n) ? t(Math.round(n * 10) / 10, 0, 360) : 0;
}
function A(e) {
	if (typeof e != "string") return e;
	let t = e.endsWith(":all") ? e.slice(0, -4) : e;
	return Ct.get(t) ?? t;
}
function Tt(e) {
	let t = A(e);
	return Object.hasOwn(St, t) ? St[t] : t;
}
// scripts/visual-dialog/visual-effects/fx-performance.ts
var Et = "player-queue", Dt = [
	"heavy",
	"medium",
	"light"
], Ot = {
	visual: Object.fromEntries(Dt.map((e) => [e, Object.keys(bt).filter((t) => bt[t] === e)])),
	particle: {
		heavy: [
			"ghosts",
			"bokeh",
			"smoke"
		],
		medium: [
			"sakura",
			"embers",
			"fireflies",
			"animals",
			"insects",
			"sparks",
			"divine_motes",
			"eldritch_spores",
			"apocalypse_debris",
			"void_shards",
			"particles:cosmic",
			"bubbles:abyss",
			"glass_dust",
			"meteors",
			"confetti",
			"weapons"
		],
		light: [
			"particles",
			"snow",
			"rain",
			"bubbles",
			"ash",
			"sand_grains",
			"feathers",
			"page_scraps",
			"cards",
			"balloons",
			"hail",
			"leaves",
			"clover",
			"fluff"
		]
	},
	charfx: {
		heavy: [
			"vhs",
			"glass",
			"fire",
			"possessed"
		],
		medium: [
			"hologram",
			"glitch",
			"ghost",
			"shadow",
			"ice",
			"noir",
			"drunk",
			"rage",
			"holy",
			"memory",
			"old_film",
			"dream",
			"neon",
			"xray",
			"gold",
			"arcane",
			"archmage",
			"astral_orbits",
			"binding_seal",
			"orbs",
			"psionic",
			"reality_rift",
			"marionette"
		],
		light: [
			"stone",
			"cracked",
			"invisible",
			"living_engraving"
		]
	}
};
function kt(e, t) {
	e === "visual" && (t = A(t));
	for (let n of Dt) if (Ot[e]?.[n]?.includes(t)) return n;
	let [n, r] = t.split(":");
	return r ? kt(e, n) : "medium";
}
function At(e, t) {
	try {
		return game.settings.get(Et, e) ?? t;
	} catch {
		return t;
	}
}
var jt = { charfx: { holy_radiant: "holy" } };
function Mt(e) {
	if (typeof e == "string" && e.startsWith("visual:")) {
		let t = A(e.slice(7));
		return t === "none" ? null : `visual:${t.split(":")[0]}`;
	}
	if (typeof e != "string" || !e.startsWith("particle:")) return e;
	let t = ke(e.slice(9));
	return t === "none" ? null : `particle:${t}`;
}
function Nt(e, t) {
	if (!t || t === "none") return !1;
	let n = At("fxDisabled", []);
	if (!Array.isArray(n)) return !1;
	if (e === "particle") {
		let [e, r = "all"] = De(t).split(":");
		return n.some((t) => {
			let n = Mt(t);
			return n === `particle:${e}` || n === `particle:${e}:${r}`;
		});
	}
	if (e === "visual") {
		let [e] = A(String(t)).split(":");
		return n.some((t) => Mt(t) === `visual:${e}`);
	}
	let r = String(t).split(":")[0];
	return r = jt[e]?.[r] ?? r, n.includes(`${e}:${r}`);
}
function Pt() {
	let e = Number(At("particleIntensityMax", 30));
	return Number.isFinite(e) && e >= 1 ? Math.min(Math.floor(e), 30) : 30;
}
// scripts/visual-dialog/visual-effects/character-fx/portrait-motion.ts
var Ft = [
	.25,
	.1,
	.25,
	1
], It = [
	.22,
	.61,
	.36,
	1
], Lt = [
	0,
	0,
	.58,
	1
], Rt = [
	.55,
	0,
	1,
	.45
];
function zt(e, t, n) {
	switch (e) {
		case "left":
		case "right": return [
			60,
			0,
			4
		];
		case "drop": return [
			0,
			80,
			4
		];
		case "rise": return [
			0,
			0,
			80
		];
		case "dramatic": return [
			Math.ceil(t * .09),
			Math.ceil(n * .18) + 6,
			Math.ceil(n * .18) + 32
		];
		case "shadow": return [
			0,
			0,
			24
		];
		case "teleport":
		case "teleport-out":
		case "rift-out":
		case "rift": return [
			Math.ceil(Math.max(t * .55, n * .22)),
			Math.ceil(n * .28),
			Math.ceil(n * .2)
		];
		case "burn-out": return [
			Math.ceil(n * .19),
			Math.ceil(n * .3),
			Math.ceil(n * .1)
		];
		case "ash-out": return [
			Math.ceil(n * .32),
			Math.ceil(n * .3),
			Math.ceil(n * .06)
		];
		case "shadow-out": return [
			Math.ceil(n * .14),
			Math.ceil(n * .2),
			Math.ceil(n * .1)
		];
		case "freeze-out": return [
			Math.ceil(n * .22),
			Math.ceil(n * .12),
			Math.ceil(n * .28)
		];
		case "exit": return [
			0,
			0,
			10
		];
		default: return [
			0,
			0,
			4
		];
	}
}
function Bt(t, n, r, i) {
	let a = r ? 0 : 4, o = r ? 1 : .97, s = 0, c = a, l = o, u, d = (e) => b(Ft, e), f = d(n);
	switch (u = f, t) {
		case "left":
		case "right":
			s = e(t === "left" ? -60 : 60, 0, f), c = e(0, a, f);
			break;
		case "drop":
			u = b(It, n), c = e(-80, a, u);
			break;
		case "rise":
			c = e(80, a, f);
			break;
		case "pop":
			u = b(It, n), l = e(.8, o, u);
			break;
		case "dramatic": {
			let t = n >= .72, r = d(t ? (n - .72) / .28 : n / .72);
			c = t ? e(a - 6, a, r) : e(32, a - 6, r), l = t ? e(o * .98, o, r) : e(1.18, o * .98, r), u = d(Math.min(1, n / .25));
			break;
		}
		case "shadow":
			c = e(a + 20, a, b(Lt, n)), u = b(Lt, Math.min(1, n / .25));
			break;
		case "exit": {
			let t = b(Rt, n);
			c = e(a, 10, t), u = 1 - t;
			break;
		}
	}
	return {
		x: s,
		y: c,
		scaleX: l * i,
		scaleY: l,
		alpha: u
	};
}
// scripts/visual-dialog/vn-constants.ts
var j = "player-queue", Vt = "vnPresets", Ht = "vnFolders", Ut = "vnActorNameplates", Wt = {
	teleport: 1500,
	rift: 1900
}, Gt = (e) => Object.hasOwn(Wt, e), Kt = [
	"none",
	"auto",
	"fade",
	"left",
	"right",
	"rise",
	"drop",
	"pop",
	"dramatic",
	"shadow",
	...Object.keys(Wt)
], qt = "fade", Jt = (e) => typeof e == "string" && Kt.includes(e) ? e : qt, M = {
	fade: {
		duration: 400,
		icon: "fa-ghost"
	},
	teleport: {
		duration: 1480,
		icon: "fa-wand-sparkles",
		motion: "teleport-out"
	},
	burn: {
		duration: 1960,
		icon: "fa-fire",
		motion: "burn-out"
	},
	rift: {
		duration: 1800,
		icon: "fa-burst",
		motion: "rift-out"
	},
	ash: {
		duration: 1800,
		icon: "fa-wind",
		motion: "ash-out"
	},
	shadow: {
		duration: 1800,
		icon: "fa-moon",
		motion: "shadow-out"
	},
	freeze: {
		duration: 1900,
		icon: "fa-snowflake",
		motion: "freeze-out"
	}
}, Yt = new Set(Object.values(M).flatMap((e) => "motion" in e ? [e.motion] : [])), Xt = (e) => Yt.has(e), Zt = (e) => Gt(e) || Xt(e), Qt = [
	"dissolve",
	"zoom",
	"blur",
	"flash",
	"black",
	"sweep",
	"orbit",
	"teleport",
	"cut"
], $t = {
	fast: .6,
	normal: 1,
	slow: 1.6
}, N = {
	x: [
		-35,
		35,
		0,
		.1
	],
	y: [
		-25,
		50,
		0,
		.1
	],
	size: [
		50,
		160,
		100
	]
}, P = [
	0,
	200,
	100
], F = [
	10,
	250,
	100
], en = {
	holy: N,
	hologram: { scan: P },
	shadow: { aura: P },
	ghost: { lift: P },
	glitch: { split: P },
	fire: { aura: P },
	ice: { frost: P },
	gold: { shine: P },
	stone: { relief: P },
	glass: { rim: P },
	xray: { exposure: [
		30,
		170,
		100
	] },
	memory: { sepia: P },
	old_film: { grain: P },
	dream: { haze: P },
	noir: { contrast: [
		40,
		160,
		100
	] },
	neon: { width: [
		30,
		250,
		100
	] },
	invisible: { opacity: [
		10,
		300,
		100
	] },
	rage: { shake: P },
	possessed: { smoke: P },
	drunk: { sway: P },
	marionette: { thread: [
		30,
		250,
		100
	] },
	living_engraving: { hatch: [
		50,
		200,
		100
	] },
	vhs: { split: P },
	arcane: {
		...N,
		speed: F
	},
	orbs: {
		...N,
		speed: F
	},
	archmage: {
		...N,
		speed: F
	},
	psionic: {
		...N,
		speed: F
	},
	astral_orbits: {
		...N,
		speed: F
	},
	binding_seal: {
		...N,
		speed: F
	},
	reality_rift: {
		...N,
		speed: F
	}
};
function tn(e) {
	return en[p(e)] ?? {};
}
function nn(e) {
	let t = {};
	if (!n(e)) return t;
	typeof e.color == "string" && /^#[0-9a-f]{6}$/i.test(e.color) && (t.color = e.color.toLowerCase()), t.color && a(e.strength) && Math.round(e.strength) < 100 && (t.strength = Math.max(0, Math.round(e.strength)));
	for (let [r, i] of Object.entries(en)) {
		let o = e[r];
		if (n(o)) for (let [e, [n, s, c, l = 1]] of Object.entries(i)) {
			if (!a(o[e])) continue;
			let i = Math.min(s, Math.max(n, Number((Math.round(o[e] / l) * l).toFixed(1))));
			if (i !== c) {
				let n = t[r] ??= {};
				typeof n == "object" && (n[e] = i);
			}
		}
	}
	return t;
}
function rn(e) {
	let t = Object.entries(e ?? {}).map(([e, t]) => [e, nn(t)]);
	return Object.fromEntries(t.filter(([, e]) => Object.keys(e).length));
}
function an(e, t) {
	let n = p(e), r = t?.[n], i = r && typeof r == "object" ? r : {}, a = t?.strength === 0 ? null : t?.color, o = a ? a.slice(1).match(/../g).map((e) => parseInt(e, 16) / 255) : null, s = tn(e), c = Object.hasOwn(s, "size") ? null : Object.keys(s)[0];
	return {
		rgb: o,
		strength: o ? (t?.strength ?? 100) / 100 : 0,
		speed: (i.speed ?? 100) / 100,
		x: (i.x ?? 0) / 100,
		y: (i.y ?? 0) / 100,
		size: (i.size ?? 100) / 100,
		amount: c ? (i[c] ?? 100) / 100 : 1
	};
}
// scripts/visual-dialog/visual-effects/character-fx/portrait-effects.ts
var I = /* @__PURE__ */ new Map(), on = 4194304, sn = 12, L, cn, ln, un, dn, fn;
function pn(e) {
	let t = e.querySelector(":scope > .vn-character-fx");
	if (t) return t;
	let n = e.querySelector(":scope > img.vn-character-img");
	return n ? (t = document.createElement("div"), t.className = "vn-character-fx", n.before(t), t.append(n), t) : null;
}
function mn(e) {
	if (!e.isConnected || e.classList.contains("vn-character-hidden") || e.closest(".vn-lite")) return;
	let t = e.querySelector("img.vn-character-img");
	if (!t || ["gif", "apng"].includes(ee(t.src)) || /^data:image\/(?:gif|apng)[;,]/i.test(t.src)) return;
	let n = pn(e);
	if (n) return I.has(n) || vn(n, t, null, null), I.get(n);
}
async function hn(e) {
	let t = mn(e);
	return !t || t.status === "failed" ? !1 : (t.status === void 0 && (t.loading = Dn(t)), await t.loading, En(t) && t.status === "ready");
}
function gn(e, t, n, r) {
	let i = e.querySelector(":scope > .vn-character-fx");
	if (!i) return;
	let a = I.get(i);
	if (a?.status !== "ready") return;
	let o = t !== "exit" && !Xt(t), s = a.transition = {
		type: t,
		duration: n,
		elapsed: ue(),
		onComplete: r
	};
	return o && (i.dataset.portraitPending = ""), a.dirty = !0, R(), () => {
		let t = I.get(i);
		return t?.transition === s && En(t) && jn(t) && !document.hidden && !e.closest(".minimized");
	};
}
function _n(e) {
	let t = e.querySelector(":scope > .vn-character-fx");
	if (!t) return;
	let n = I.get(t);
	if (!n) return;
	if (!n.transition) {
		n.base || xn(t);
		return;
	}
	let r = n.transition.type;
	delete n.transition, kn(n.renderer, r), delete t.dataset.portraitPending, delete t.dataset.portraitExitFrame, n.base ? (n.dirty = !0, R()) : xn(t);
}
function vn(e, t, n, r, i) {
	let a = an(n ?? "", i), o = t.src, s = I.get(e);
	if (s?.url === o && s.base === n && s.variant === r && s.img === t) {
		s.settings = i, JSON.stringify(s.options) !== JSON.stringify(a) && (s.options = a, s.dirty = !0, R());
		return;
	}
	let c = e.parentElement;
	if (!c) return;
	let l = c.dataset.tokenId, u = n && l ? x(`portrait-timing|${l}`)() * sn : 0;
	n && (fn ??= !!(game.settings.get("player-queue", "randomizePortraitFxPhase") ?? !0));
	let d = {
		seconds: 0,
		dirty: !1,
		layer: e,
		img: t,
		url: o,
		base: n,
		variant: r,
		character: c,
		overlay: c.closest("#vn-scene-overlay"),
		phase: u,
		settings: i,
		options: a,
		transition: s?.transition
	};
	I.set(e, d), s && Sn(s), d.transition && d.transition.type !== "exit" && !Xt(d.transition.type) && (e.dataset.portraitPending = ""), ln || (ln = new MutationObserver((e) => {
		if (e.some((e) => e.removedNodes.length)) for (let { layer: e, img: t } of I.values()) e.isConnected && t.parentElement === e || xn(e);
	}), ln.observe(document.body, {
		childList: !0,
		subtree: !0
	}), un = matchMedia("(prefers-reduced-motion: reduce)"), un.addEventListener("change", Mn), window.addEventListener("resize", Mn)), d.resize = new ResizeObserver(([{ contentRect: e }]) => {
		d.width = e.width, d.height = e.height, d.dirty = !0, R();
	}), d.resize.observe(t), d.changes = new MutationObserver(() => {
		t.src === o ? (c.classList.contains("vn-character-hidden") && (d.lastDraw = null), d.dirty = !0, R()) : vn(e, t, n, r, d.settings);
	}), d.changes.observe(d.character, { attributeFilter: n === "living_engraving" ? ["class", "style"] : ["class"] }), d.changes.observe(t, { attributeFilter: ["src"] }), n === "vhs" && d.overlay && d.changes.observe(d.overlay, { attributeFilter: ["class"] });
}
function yn(e) {
	let t = I.get(e);
	t?.base && (t.transition && Zt(t.transition.type) && !e.closest(".vn-lite") ? vn(e, t.img, null, null) : xn(e));
}
function bn(e) {
	fn = e, Mn();
}
function xn(e) {
	let t = I.get(e);
	t && (I.delete(e), kn(t.renderer, t.transition?.type), Sn(t), An(t.transition || !t.base ? 250 : 0), I.size || (ln?.disconnect(), ln = null, un.removeEventListener("change", Mn), window.removeEventListener("resize", Mn), dn != null && cancelAnimationFrame(dn), dn = null));
}
function Sn(e) {
	e.resize?.disconnect(), e.changes?.disconnect(), Cn(e);
}
function Cn(e) {
	delete e.layer.dataset.portraitPending, delete e.layer.dataset.portraitExitFrame, delete e.layer.dataset.portraitReady, delete e.layer.dataset.glassReady, e.carrier?.remove(), e.effect?.destroy(), e.carrier = e.canvas = e.target = e.effect = e.renderer = null;
}
function wn() {
	if (clearTimeout(cn), L) return L;
	let e = L = import("./portrait-surface-CH6dkfOA.js").then(({ PortraitRenderer: t }) => t.create(() => {
		if (L === e) {
			console.error("VN: Pixi portrait WebGL context lost");
			for (let e of I.values()) (e.status === "loading" || e.status === "ready") && (Cn(e), e.status = "failed");
			Tn();
		}
	}));
	return e;
}
function Tn() {
	clearTimeout(cn);
	let e = L;
	L = null, e?.then((e) => e.destroy(), () => {});
}
function En(e) {
	return I.get(e.layer) === e && e.layer.isConnected && e.img.parentElement === e.layer && e.img.src === e.url;
}
async function Dn(e) {
	try {
		e.status = "loading";
		let t = e.img, n = new URL(e.url);
		(n.protocol === "https:" || n.protocol === "http:") && n.origin !== location.origin && t.crossOrigin === null && (t = new Image(), t.crossOrigin = "anonymous", t.src = e.url);
		let [r, i] = await Promise.all([
			e.base ? e.base === "glass" ? import("./glass-portrait-mesh-CUHDf6tj.js") : import("./portrait-mesh-b0qWQkYw.js") : import("./portrait-surface-CH6dkfOA.js"),
			wn(),
			t.decode()
		]);
		if (!En(e)) return;
		let a = e.base === "glass";
		if (!En(e) || e.status !== "loading") return;
		let o = document.createElement("div");
		o.className = "vn-character-img vn-fx-portrait" + (a ? " vn-fx-glass-portrait" : ""), e.base || o.classList.add("vn-fx-portrait-plain"), o.setAttribute("aria-hidden", "true");
		let s = document.createElement("canvas"), c = s.getContext("bitmaprenderer");
		if (!c) throw Error("Bitmap renderer unavailable for portrait effects");
		o.append(s), e.carrier = o, e.canvas = s, e.target = c;
		let { url: l, base: u, variant: d } = e;
		e.effect = "PlainPortrait" in r ? new r.PlainPortrait(t) : "GlassPortraitMesh" in r ? new r.GlassPortraitMesh(t, d ? `${l}|${d}` : l, d === "large" || d === "fine" ? d : "default") : new r.PortraitMesh(t, l, u, d ?? ""), e.renderer = i, e.dirty = !0, e.status = "ready", R();
	} catch (t) {
		En(e) && On(e, t);
	}
}
function On(e, t) {
	console.error("VN: Pixi portrait rendering failed", t), e.status = "failed", kn(e.renderer, e.transition?.type), Cn(e), An();
}
function kn(e, t) {
	e && t && Zt(t) && ([...I.values()].some((e) => e.status !== "failed" && e.transition && Zt(e.transition.type)) || e.clearTransition());
}
function An(e = 0) {
	[...I.values()].some((e) => e.status === "loading" || e.status === "ready") || (e && L ? (clearTimeout(cn), cn = setTimeout(() => An(), e)) : Tn());
}
function jn(e) {
	return !!(e.base || e.transition) && !!e.width && !!e.height && !e.character.classList.contains("vn-character-hidden") && (e.status === void 0 || e.status === "ready" && (e.base !== "living_engraving" || e.character.style.visibility !== "hidden") && (e.dirty || e.transition && !e.transition.done || !un.matches && e.effect?.animated !== !1));
}
function Mn() {
	for (let e of I.values()) e.dirty = !0;
	R();
}
function R() {
	dn == null && [...I.values()].some(jn) && (dn = requestAnimationFrame(Nn));
}
function Nn(e) {
	dn = null;
	for (let t of I.values()) if (En(t) && jn(t)) {
		if (t.status === void 0) t.loading = Dn(t);
		else try {
			Pn(t, e);
		} catch (e) {
			On(t, e);
		}
	}
	R();
}
function Pn(e, t) {
	let { effect: n, renderer: r, width: i, height: a, target: o, carrier: s, canvas: c, character: l } = e;
	if (!n || !r || !o || !s || !c || !i || !a) return;
	let u = e.transition, d = !!u && Zt(u.type), f = !!u && Xt(u.type);
	if (!u && !e.dirty && e.lastDraw != null && t - e.lastDraw < (n.frameInterval ?? 0)) return;
	let p = l.classList.contains("active"), m = !un.matches, h = l.classList.contains("vn-entering"), g = h || l.classList.contains("vn-exiting"), _ = e.overlay?.classList.contains("vn-lite") ?? !1, [v, y, b = y] = n.padding(i, a, e.options), x = Math.ceil(i + 2 * v), S = Math.ceil(a + y + b), [ee, te, ne] = u ? zt(u.type, d ? i : x, d ? a : S) : [
		0,
		0,
		0
	], C = x + 2 * ee, w = S + te + ne, T = Math.min(devicePixelRatio, 2, r.maxBitmapEdge / Math.max(C, w), Math.sqrt(on / (C * w))), E = e.drawnWidth !== i || e.drawnHeight !== a || e.resolution !== T || e.padX !== v || e.padY !== y || e.padBottom !== b;
	if (m && e.lastDraw != null) {
		let r = p ? 1 : n.inactivePlaybackRate ?? 1 / 1.8;
		e.seconds += Math.min(t - e.lastDraw, 100) * r * e.options.speed / 1e3;
	}
	e.lastDraw = m ? t : null, E && (e.drawnWidth = i, e.drawnHeight = a, e.resolution = T, e.padX = v, e.padY = y, e.padBottom = b, n.resize({
		width: i,
		height: a,
		padX: v,
		padY: y,
		resolution: T,
		scaleX: Math.round(x * T) / x,
		scaleY: Math.round(S * T) / S
	}));
	let re = m ? e.seconds + (fn ? e.phase : 0) : 0, ie = n.update({
		options: e.options,
		seconds: re,
		motion: m,
		active: p,
		entering: h,
		transitioning: g,
		lite: _,
		width: i,
		height: a,
		padX: v,
		padY: y,
		now: t,
		viewportWidth: window.innerWidth,
		dirty: e.dirty || E
	});
	if (e.dirty = !1, !ie && (!u || u.done)) return;
	let D;
	if (u) {
		let r = u.duration > 0 ? Math.min(1, u.elapsed(t) / u.duration) : 1, o = (l.style.getPropertyValue("--flip-x") || e.img.style.getPropertyValue("--flip-x")) === "-1" ? -1 : 1;
		if (D = {
			...Bt(u.type, d ? 1 : r, p, o),
			padX: ee,
			padY: te,
			padBottom: ne,
			pivotX: v + i / 2,
			pivotY: y + a
		}, d && m && !_ && (r < 1 || f)) {
			let [t, i, a, o] = "uniforms" in n ? n.uniforms.uImage : n.rect, { pivotX: s, pivotY: c, scaleX: l, scaleY: d, y: m } = D, h = f && !p && !e.overlay?.classList.contains("vn-no-dim"), g = e.overlay?.classList.contains("vn-camera-dof");
			D.cinematic = {
				type: u.type,
				progress: r,
				light: h ? g ? [.38, .18] : [.45, .25] : [1, 1],
				image: [
					s + (v + t + a / 2 - s) * l,
					c + (y + i - c) * d + m,
					a * Math.abs(l),
					o * d
				]
			};
		}
		u.done = r === 1 || d && (!m || _);
	}
	let ae = `${v + ee},${y + te},${C},${w},${T}`;
	if (e.output !== ae && (e.output = ae, c.width = Math.round(C * T), c.height = Math.round(w * T), s.style.setProperty("--portrait-pad-x", `${v + ee}px`), s.style.setProperty("--portrait-pad-y", `${y + te}px`), s.style.setProperty("--portrait-surface-w", `${C}px`), s.style.setProperty("--portrait-surface-h", `${w}px`)), r.draw(n, o, x, S, T, E, D), s.toggleAttribute("data-portrait-motion", !!D), e.layer.toggleAttribute("data-portrait-exit-frame", f && !!D?.cinematic), delete e.layer.dataset.portraitPending, !s.isConnected && (e.layer.append(s), e.layer.dataset.portraitReady = "", e.base === "glass" && (e.layer.dataset.glassReady = ""), !s.classList.contains("vn-fx-glass-portrait") || g)) {
		let t = e.img.getAnimations();
		for (let e of s.getAnimations()) {
			let n = t.find((t) => "animationName" in t && "animationName" in e && t.animationName && t.animationName === e.animationName);
			n?.startTime != null && (e.startTime = n.startTime);
		}
	}
	if (u?.done && u.onComplete) {
		let e = u.onComplete;
		delete u.onComplete, e();
	}
}
// scripts/visual-dialog/visual-effects/character-fx/vn-character-fx.ts
var Fn = "vn-character-fx", In = (e) => typeof e == "string" && e !== "none" && y.includes(e) && !Nt("charfx", e), Ln = class {
	static normalize(e) {
		return v(e);
	}
	static wrapHTML(e) {
		return `<div class="${Fn}">${e}</div>`;
	}
	static apply(e, t, n) {
		let r = e.querySelector(`:scope > .${Fn}`);
		if (!In(t)) {
			r && (yn(r), delete r.dataset.fx, delete r.dataset.fxVariant);
			return;
		}
		r ??= pn(e);
		let i = r?.querySelector(":scope > img.vn-character-img");
		if (!r || !i) return;
		let [a, o] = t.split(":");
		r.dataset.fx = a, o ? r.dataset.fxVariant = o : delete r.dataset.fxVariant, vn(r, i, a, o, n);
	}
};
// scripts/visual-dialog/vn-settings.ts
function z(e) {
	return globalThis.game?.settings?.settings?.has(`player-queue.${e}`) ? game.settings.get(j, e) : void 0;
}
var Rn = () => z("effectThumbnails") !== !1;
function zn(e) {
	try {
		return String(game.settings.get("player-queue", e) || "");
	} catch {
		return "";
	}
}
// scripts/visual-dialog/presets/vn-collection-delta.ts
function B(e, t) {
	if (e === t) return !0;
	if (!e || !t || typeof e != "object" || typeof t != "object" || Array.isArray(e) !== Array.isArray(t)) return !1;
	let n = Object.keys(e);
	return n.length === Object.keys(t).length && n.every((n) => Object.hasOwn(t, n) && B(Reflect.get(e, n), Reflect.get(t, n)));
}
function Bn(e, t, n, r) {
	let i = Object.create(null), a = [];
	if (!n && r !== void 0) B(Reflect.get(e, r), Reflect.get(t, r)) || (i[r] = Reflect.get(t, r));
	else if (!n) {
		for (let n of Object.keys(t)) B(Reflect.get(e, n), Reflect.get(t, n)) || (i[n] = Reflect.get(t, n));
		for (let n of Object.keys(e)) Object.hasOwn(t, n) || a.push(n);
	}
	return {
		changes: i,
		removed: a
	};
}
// scripts/visual-dialog/presets/vn-store.ts
var Vn = /* @__PURE__ */ new Set([
	Vt,
	Ht,
	Ut,
	"favoriteActors"
]), Hn = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
function Un(e, t) {
	if (t === void 0) return structuredClone(e);
	let n = { ...e };
	return Object.hasOwn(e, t) && Reflect.set(n, t, structuredClone(Reflect.get(e, t))), n;
}
var V = class {
	static SKIP = Symbol("skip");
	static socket = null;
	static lastLocalWrite = 0;
	static _chains = /* @__PURE__ */ new Map();
	static _hostChains = /* @__PURE__ */ new Map();
	static _invalidators = /* @__PURE__ */ new Map();
	static _versions = /* @__PURE__ */ new Map();
	static get isHost() {
		return game.users.activeGM?.id === game.user.id;
	}
	static _serialize(e, t, n) {
		let r = (e.get(t) ?? Promise.resolve()).catch(() => {}).then(n);
		e.set(t, r);
		let i = () => {
			e.get(t) === r && e.delete(t);
		};
		return r.then(i, i), r;
	}
	static mutate(e, t) {
		return this._mutate(e, t);
	}
	static editEntry(e, t, n) {
		return this._mutate(e, (e) => Object.hasOwn(e, t) ? n(e[t]) : this.SKIP, t);
	}
	static _mutate(e, t, n) {
		return Vn.has(e) ? this._serialize(this._chains, e, async () => {
			if (!game.user.isGM) throw Error("Only a GM can edit VN collections");
			let r = null;
			for (let i = 0; i < 16; i++) {
				if (this.isHost) {
					let i = await this._serialize(this._hostChains, e, async () => {
						if (!this.isHost) return null;
						if (!game.user.isGM) throw Error("Only a GM can edit VN collections");
						let r = this._current(e), i = Un(r, n), a = this._apply(t, i), o = n === void 0 ? !B(r, i) : !B(Reflect.get(r, n), Reflect.get(i, n));
						return !a.skipped && o && await this._write(e, i), a;
					});
					if (!i) {
						r = null;
						continue;
					}
					return this._invalidators.get(e)?.(), i;
				}
				if (r ??= await this._request({
					key: e,
					read: !0
				}), r.reason === "not-host") {
					r = null;
					continue;
				}
				if (!r.ok) throw Error("VN collection read failed: " + r.reason);
				let { current: i, version: a } = r;
				if (!i || typeof a != "string") throw Error("Invalid VN collection snapshot");
				let o = Un(i, n), s = this._apply(t, o), { changes: c, removed: l } = Bn(i, o, s.skipped, n), u = await this._request({
					key: e,
					version: a,
					changes: c,
					removed: l
				});
				if (u.ok) return this._invalidators.get(e)?.(), s;
				if (u.reason === "conflict") r = {
					...u,
					ok: !0
				};
				else if (u.reason === "not-host") r = null;
				else throw Error("VN collection write failed: " + u.reason);
			}
			throw Error("VN collection changed repeatedly; retry the operation");
		}) : Promise.reject(/* @__PURE__ */ Error("Unknown VN collection"));
	}
	static _apply(e, t) {
		let n = e(t);
		if (n && (typeof n == "object" || typeof n == "function") && "then" in n && n.then) throw TypeError("VNStore mutation must be synchronous");
		let r = n === this.SKIP;
		return {
			draft: t,
			result: r ? null : n,
			skipped: r
		};
	}
	static _current(e) {
		return game.settings.get("player-queue", e) ?? (e === "favoriteActors" ? [] : {});
	}
	static async _write(e, t) {
		if (Object.keys(t).some((e) => Hn.has(e))) throw Error("Invalid collection id");
		this.lastLocalWrite = Date.now(), await game.settings.set(j, e, t), this._versions.delete(e);
	}
	static async _request(e) {
		let t = game.users.activeGM;
		if (!t) throw Error("No active GM for VN collection write");
		if ("read" in e || (this.lastLocalWrite = Date.now()), t.id === game.user.id) return {
			ok: !1,
			reason: "not-host"
		};
		if (!this.socket) throw Error("VN collection socket is not ready");
		return this.socket.executeAsUser("vnStoreCommit", t.id, e);
	}
	static async handleRequest(e, t) {
		if (!this.isHost) return {
			ok: !1,
			reason: "not-host"
		};
		if (!t || !game.users.get(t)?.isGM) return {
			ok: !1,
			reason: "forbidden"
		};
		if (!n(e) || !Vn.has(e.key)) return {
			ok: !1,
			reason: "invalid"
		};
		let { key: r, read: i, version: a, changes: o, removed: s } = structuredClone(e);
		return i !== !0 && (typeof a != "string" || !n(o) || !Array.isArray(s) || [...Object.keys(o), ...s].some((e) => typeof e != "string" || Hn.has(e))) ? {
			ok: !1,
			reason: "invalid"
		} : this._serialize(this._hostChains, r, async () => {
			if (!this.isHost) return {
				ok: !1,
				reason: "not-host"
			};
			if (!t || !game.users.get(t)?.isGM) return {
				ok: !1,
				reason: "forbidden"
			};
			let e = this._current(r), c = this._versions.get(r);
			if (c && B(c.base, e) || (c = {
				version: crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(4)).join("-"),
				base: structuredClone(e)
			}, this._versions.set(r, c)), i === !0 || a !== c.version) return {
				...i === !0 ? { ok: !0 } : {
					ok: !1,
					reason: "conflict"
				},
				version: c.version,
				current: structuredClone(e)
			};
			if (!Array.isArray(s) || !n(o)) return {
				ok: !1,
				reason: "invalid"
			};
			if (!s.length && !Object.keys(o).length) return { ok: !0 };
			let l = {
				...e,
				...o
			};
			for (let e of s) delete l[e];
			return r === "favoriteActors" && !Object.values(l).every((e) => typeof e == "string") ? {
				ok: !1,
				reason: "invalid"
			} : (await this._write(r, r === "favoriteActors" ? Object.values(l) : l), { ok: !0 });
		}).catch((e) => (console.error("VN: Failed to commit collection:", r, e), {
			ok: !1,
			reason: "error"
		}));
	}
	static changed(e, t) {
		return this._invalidators.set(e === "presets" ? Vt : Ht, t), (n, r, i) => {
			t();
			let a = typeof i == "string" ? i !== game.user.id : Date.now() - this.lastLocalWrite > 1500;
			Hooks.callAll("vnStoreChanged", {
				kind: e,
				remote: a
			});
		};
	}
}, Wn = "pqNameplatePreferencesChanged", Gn = {
	all: "rememberNameplatesAll",
	linked: "rememberNameplatesLinked",
	players: "rememberNameplatesPlayers"
};
function Kn() {
	let e = () => Hooks.callAll(Wn);
	for (let t of Object.values(Gn)) game.settings.register(j, t, {
		name: `settings.${t}.name`,
		hint: `settings.${t}.hint`,
		scope: "world",
		config: !1,
		type: Boolean,
		default: !1,
		onChange: e
	});
	game.settings.register(j, Ut, {
		name: "Actor nameplate preferences",
		scope: "world",
		config: !1,
		type: Object,
		default: {},
		onChange: e
	});
}
function qn() {
	let e = !!z(Gn.all), t = !!z(Gn.linked), r = !!z(Gn.players), i = new Set(r ? game.users.contents.filter((e) => !e.isGM).map((e) => e._source?.character ?? e.character?.id).filter(Boolean) : []), a = e || t || r ? z("vnActorNameplates") ?? {} : {};
	return {
		all: e,
		linked: t,
		playerActors: i,
		entries: n(a) ? a : {}
	};
}
function Jn(e, t, n) {
	return !!t && (e.all || e.linked && n || e.playerActors.has(t));
}
function Yn(e, t) {
	if (!t) return {};
	let r = e.entries[t];
	return n(r) && Jn(e, t, r.linked === !0) && et(r.style) ? r.style : {};
}
async function Xn(e, t, n, r) {
	if (!game.user.isGM || !Jn(qn(), e, t)) return;
	let i = Le.filter((e) => r[e] !== void 0 && r[e] !== n[e]);
	i.length && await V.mutate(Ut, (n) => {
		let a = Object.hasOwn(n, e) ? n[e]?.style : null, o = et(a) ? { ...a } : {};
		for (let e of i) r[e] === null ? delete o[e] : o[e] = r[e];
		Object.keys(o).length ? Object.defineProperty(n, e, {
			value: {
				style: o,
				linked: t
			},
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : delete n[e];
	});
}
// scripts/visual-dialog/visual-effects/atmosphere/config/world-card-decks.ts
function Zn() {
	return (globalThis.game?.cards?.contents ?? []).filter((e) => e.type === "deck" && e.visible !== !1).sort((e, t) => e.name.localeCompare(t.name) || e.id.localeCompare(t.id));
}
function Qn(e) {
	if (!e) return null;
	let t = globalThis.game?.cards?.get(e);
	if (t?.type !== "deck") return null;
	let n = [], r = /* @__PURE__ */ new Map(), i = [], a = (e) => {
		if (!e) return -1;
		let t = r.get(e);
		return t === void 0 ? (r.set(e, n.length), n.push(e) - 1) : t;
	};
	for (let e of t.cards?.contents ?? []) {
		let t = e.face != null && e.faces?.[e.face]?.img || e.faces?.find((e) => e.img)?.img, n = e.back?.img;
		(t || n) && i.push({
			face: a(t),
			back: a(n)
		});
	}
	return i.length ? {
		images: n,
		creature: {
			kind: "worldCard",
			palettes: i
		}
	} : null;
}
// scripts/visual-dialog/visual-effects/atmosphere/config/particle-effect-settings.ts
var H = (e) => () => e, $n = (e) => ({
	key: "motion",
	modes: H(e)
}), er = { angle: {
	min: -180,
	max: 180,
	step: 5,
	default: 0
} }, tr = [$n(["classic", "flutter"])], nr = {
	animals: { all: "fish" },
	insects: {
		all: "midges",
		mosquitoes: "mosquitoes",
		flies: "flies"
	},
	weapons: {
		all: "swords",
		arrows: "arrows",
		spears: "spears",
		daggers: "daggers",
		axes: "axes"
	}
}, rr = { fish: [
	"koi",
	"goldfish",
	"minnows",
	"tropical"
] }, ir = [
	"common",
	"magic",
	"legendary"
], ar = (e) => (e ?? "").split(":")[1] ?? "all", or = (e, t = "all") => Object.hasOwn(nr, e) && Object.hasOwn(nr[e], t) ? nr[e][t] : null, sr = (e, t) => t === void 0 ? Object.values(nr[e] ?? {}).flatMap((e) => rr[e] ?? []) : rr[or(e, t) ?? ""] ?? [], cr = {
	feathers: tr,
	page_scraps: tr,
	confetti: tr,
	sakura: tr,
	glass_dust: [$n(["classic", "fall"])],
	clover: [{
		key: "leaflets",
		modes: H([
			"3",
			"4",
			"5"
		])
	}],
	cards: [{
		key: "deck",
		applies: (e) => e === "custom",
		modes: () => ["", ...Zn().map((e) => e.id)],
		validate: (e) => typeof e == "string" && /^[a-zA-Z0-9]{16}$/.test(e)
	}],
	animals: [{
		key: "species",
		modes: (e, t) => sr("animals", t)
	}, {
		key: "view",
		modes: H(["side", "top"])
	}],
	insects: [{
		key: "view",
		modes: H(["side", "top"]),
		applies: (e) => or("insects", e) !== "midges"
	}],
	weapons: [
		{
			key: "quality",
			modes: H(ir)
		},
		{
			key: "motion",
			modes: H([
				"fall",
				"hover",
				"volley"
			])
		},
		{
			key: "spin",
			modes: H(["on", "off"])
		},
		{
			key: "tumble",
			modes: H(["off", "on"]),
			applies: (e) => e !== "arrows"
		},
		{
			key: "angle",
			range: er.angle
		}
	]
}, lr = (e) => Object.hasOwn(cr, e) ? cr[e] : [], ur = (e, t) => e && typeof e == "object" && Object.hasOwn(e, t) ? e[t] : void 0, dr = (e, t) => typeof t == "number" && Number.isFinite(t) && t >= e.min && t <= e.max && Number.isInteger((t - e.min) / e.step);
function fr(e, t, n) {
	let r = {}, i = {}, a = {}, o = {};
	for (let s of lr(e)) {
		let { key: e } = s;
		if (s.applies && !s.applies(n, r)) {
			r[e] = null, i[e] = [];
			continue;
		}
		if (s.range) {
			let n = ur(t, e), c = dr(s.range, n) ? n : s.range.default;
			r[e] = c, i[e] = [], a[e] = s.range, c !== s.range.default && (o[e] = c);
			continue;
		}
		let c = s.modes(r, n), l = ur(t, e), u = typeof l == "string" && (c.includes(l) || s.validate?.(l)) ? l : c[0] ?? null;
		r[e] = u, i[e] = c, u !== null && u !== c[0] && (o[e] = u);
	}
	return {
		values: r,
		modes: i,
		ranges: a,
		stored: o
	};
}
function pr(e) {
	let t = (e ?? "").split(":")[0];
	return lr(t).length ? t : null;
}
function mr(e, t) {
	let n = pr(e);
	return n ? fr(n, ur(t, n), ar(e)) : {
		values: {},
		modes: {},
		ranges: {},
		stored: {}
	};
}
var hr = (e, t) => mr(e, t).values, gr = (e, t, n) => hr(e, t)[n] ?? null, _r = (e, t) => String(gr(e, t, "motion") ?? "classic"), vr = (e, t, n) => mr(e, t).modes[n] ?? [], yr = (e, t, n) => mr(e, t).ranges[n] ?? null, br = (e, t) => {
	let { modes: n, ranges: r } = mr(e, t);
	return Object.values(n).some((e) => e.length) || Object.keys(r).length > 0;
};
function xr(e, t) {
	let n = pr(e), r = n && or(n, ar(e));
	if (!r) return null;
	let { species: i, quality: a, view: o, spin: s, tumble: c, angle: l } = hr(e, t), u = String(i ?? a ?? ""), d = rr[r]?.[0] ?? ir[0];
	return {
		type: r,
		variant: u && u !== d ? u : void 0,
		view: String(o ?? "side"),
		spin: s !== "off",
		tumble: c === "on",
		angle: Number(l ?? 0)
	};
}
function Sr(e, t) {
	if (!t || typeof t != "object" || Array.isArray(t)) return !1;
	let n = Object.keys(t), r = lr(e);
	if (!n.length || !n.every((e) => r.some((t) => t.key === e))) return !1;
	let i = {};
	for (let { key: e, modes: n, range: a, validate: o } of r) {
		let r = ur(t, e);
		if (a) {
			if (r !== void 0 && !dr(a, r)) return !1;
			i[e] = r ?? a.default;
			continue;
		}
		if (o) {
			if (r !== void 0 && !o(r)) return !1;
			continue;
		}
		let s = n(i, void 0);
		if (r !== void 0 && (typeof r != "string" || !s.includes(r))) return !1;
		i[e] = r ?? s[0] ?? null;
	}
	return !0;
}
function Cr(e, t, n, r) {
	if (!n) return e;
	let i = pr(t);
	if (!i) return e;
	let a = ar(t), o = e[i], s = fr(i, o, a);
	if (s.ranges[n] && (r = Number(r)), !(s.ranges[n] ? dr(s.ranges[n], r) : typeof r == "string" && s.modes[n]?.includes(r)) || (ur(o, n) ?? s.values[n]) === r) return e;
	let { stored: c } = fr(i, {
		...o,
		[n]: r
	}, a), l = { ...e };
	return Object.keys(c).length ? l[i] = c : delete l[i], l;
}
// scripts/visual-dialog/overlay/vn-caption.ts
var wr = Ke, Tr = [
	"dark",
	"glass",
	"parchment",
	"frame",
	"none"
], Er = ["bottom", "top"], Dr = {
	font: "default",
	color: "auto",
	box: "dark",
	position: "bottom"
}, Or = {
	font: (e) => e === "default" || Object.hasOwn(wr, e),
	color: (e) => e === "auto" || /^#[0-9a-f]{6}$/i.test(e),
	box: (e) => Tr.includes(e),
	position: (e) => Er.includes(e)
};
function kr(e) {
	return n(e) && Object.entries(e).every(([e, t]) => d(t) && Object.hasOwn(Or, e) && Or[e](t));
}
function Ar(e) {
	return kr(e) ? { ...e } : {};
}
function jr(e, t) {
	return {
		...Dr,
		...Ar(e),
		...Ar(t)
	};
}
function Mr(e) {
	return e.color === "auto" ? e.box === "parchment" ? "#3d2b1f" : "#f2f4f8" : e.color;
}
function Nr(e, t) {
	let n = jr(t);
	e.dataset.captionBox = n.box, e.dataset.captionPosition = n.position, e.style.setProperty("--vn-caption-color", Mr(n));
	let r = wr[n.font];
	e.style.setProperty("--vn-caption-font", st(n.font) || "inherit"), e.style.setProperty("--vn-caption-weight", String(r?.weight ?? "inherit"));
}
// scripts/visual-dialog/visual-effects/atmosphere/config/visual-color-controls.ts
var Pr = {
	visualBrightness: {
		...E.brightness,
		label: "vn.frame.brightness"
	},
	visualContrast: {
		...E.contrast,
		label: "vn.frame.contrast"
	},
	visualSaturation: {
		...E.saturation,
		label: "vn.frame.saturation"
	},
	visualTemperature: {
		...E.temperature,
		label: "vn.frame.temperature",
		unit: ""
	}
};
// scripts/visual-dialog/media/vn-audio-utils.ts
function Fr(e) {
	return e.musicTracks ?? (e.musicUuid ? [{
		uuid: e.musicUuid,
		loop: !0
	}] : []);
}
function Ir(e) {
	let t = /* @__PURE__ */ new Set();
	return e.filter(({ uuid: e }) => e && !t.has(e) && t.add(e)).map(({ uuid: e, loop: t, volume: n, muted: r, ...i }) => ({
		uuid: e,
		loop: t,
		...structuredClone(i),
		...typeof n == "number" && Number.isFinite(n) ? { volume: Math.max(0, Math.min(1, n)) } : {},
		...r === !0 ? { muted: r } : {}
	}));
}
function Lr(e) {
	if (!e.startsWith("file:")) return;
	let t = e.slice(5);
	if (/^(?![\\/]|.*[:\\]|.*(?:^|\/)\.\.(?:\/|$)).+\.(ogg|oga|mp3|wav|flac|webm|m4a|aac|opus|mp4)$/i.test(t)) return t;
}
function Rr(e) {
	return Lr(e)?.split("/").pop() || Vr(e)?.sound.name || game.i18n.localize("vn.dialog.cueMissing");
}
function zr(e) {
	return e.sources?.length ? e.sources : [e.uuid];
}
function Br(e) {
	let t = (e) => game.i18n.localize("vn.deck." + e), n = zr(e).length, r = e.loop || n > 1 && (!e.mode || e.mode === "sequence"), i = e.gapMax ? `${e.gap ?? 0}–${e.gapMax}` : e.gap;
	return [
		e.channel ? game.i18n.localize("vn.mix." + e.channel) : game.i18n.localize("vn.mix.auto"),
		t(e.loop ? "repeat" : "once"),
		n > 1 && t(e.mode && e.mode !== "sequence" ? e.mode : "order"),
		e.delay && `${t("delay")} ${e.delay} ${t("sec")}`,
		r && i && `${t("gap")} ${i} ${t("sec")}`,
		e.duck && `${t("duck")} ${e.duck}%`
	].filter(Boolean).join(" · ");
}
function Vr(e) {
	try {
		let t = e.split(".");
		if (t.length !== 4 || t[0] !== "Playlist" || t[2] !== "PlaylistSound") return null;
		let n = game.playlists.get(t[1]), r = n?.sounds.get(t[3]) ?? null;
		return r && n ? {
			playlist: n,
			sound: r
		} : null;
	} catch {
		return null;
	}
}
function Hr(e) {
	return Math.round((globalThis.foundry?.audio?.AudioHelper?.volumeToInput?.(e) ?? e) * 100);
}
function Ur(e) {
	return globalThis.foundry?.audio?.AudioHelper?.inputToVolume?.(e / 100) ?? e / 100;
}
function Wr(e) {
	return Math.min(1, Math.max(0, e.volume ?? Vr(zr(e)[0])?.sound.volume ?? 1));
}
var Gr = {
	music: "globalPlaylistVolume",
	environment: "globalAmbientVolume",
	interface: "globalInterfaceVolume"
};
function Kr(e) {
	let { sound: t, playlist: n } = Vr(e) ?? {}, r = t?.channel || n?.channel;
	return r && r in Gr ? r : "music";
}
function qr(e) {
	let t = game.settings.get("core", Gr[e]);
	return typeof t == "number" ? t : 1;
}
var Jr = class {
	track;
	level;
	sound;
	ended;
	pending;
	ready = !1;
	cancelled = !1;
	failed = !1;
	paused = !1;
	offset = 0;
	get loaded() {
		return this.ready && !this.cancelled;
	}
	get duration() {
		let e = this.sound?.duration ?? 0;
		return Number.isFinite(e) && e > 0 ? e : 0;
	}
	get position() {
		return this.paused || !this.sound?.playing ? this.offset : this.sound.element?.currentTime ?? this.sound.currentTime ?? this.offset;
	}
	async play(e, t, n) {
		this.track = e, this.ended = t;
		let { uuid: r } = e, { sound: i } = Vr(r) ?? {}, a = Lr(r) ?? i?.path;
		if (!a) return game.user.isGM && globalThis.ui?.notifications?.warn(game.i18n.localize("vn.sounds.trackNotFound")), this.failed = !0, t();
		this.level = e.volume ?? i?.volume ?? 1;
		try {
			let i = game.audio, o = e.channel ?? Kr(r);
			if (i.locked && await i.unlock, this.cancelled) return;
			let s = this.sound = i.create({
				src: a,
				context: i[o] ?? i.music,
				singleton: !1
			});
			if (s.addEventListener("end", t, { once: !0 }), await s.load(), this.cancelled) return;
			if (s.failed) throw Error("Foundry could not load this sound");
			if (n && await n(), this.cancelled) return;
			this.ready = !0, this.pending = this._applyPosition(), await this.pending;
		} catch (e) {
			this.cancelled || console.warn("[VN] Audio unavailable", r, e), this.failed = !this.cancelled, t();
		}
	}
	transport(e, t) {
		if (this.offset = e, this.paused = t, this.ready && !this.cancelled) return this.pending = this.pending.then(() => this._applyPosition()).catch((e) => {
			this.cancelled || console.warn("[VN] Playback command failed", e), this.failed = !this.cancelled, this.stop(), this.ended();
		}), this.pending;
	}
	async _applyPosition() {
		if (this.cancelled || !this.sound) return;
		let e = this.duration ? Math.min(this.offset, Math.max(0, this.duration - .01)) : this.offset, t = this.sound.element;
		t && this.sound.playing ? (this.paused && t.pause(), t.currentTime = e, !this.paused && t.paused && await t.play()) : (this.sound.playing && this.sound.pause(), this.paused || (Number.isFinite(this.sound.pausedTime) && (this.sound.pausedTime = void 0), await this.sound.play({
			loop: this.track.loop,
			volume: this.level,
			offset: e
		}), this.cancelled && await this.sound.stop()));
	}
	setVolume(e, t = 0) {
		if (this.level === e || (this.level = e, !this.sound?.playing)) return;
		let n = this.sound.gain;
		if (!n || !t) {
			this.sound.volume = e;
			return;
		}
		let r = this.sound.context.currentTime, i = n.value;
		n.cancelScheduledValues(r), n.setValueAtTime(i, r), n.linearRampToValueAtTime(e, r + t);
	}
	stop() {
		this.cancelled = !0, this.sound && this.sound.stop().catch((e) => console.warn("[VN] Audio stop", e));
	}
}, Yr = [
	"leftIds",
	"centerIds",
	"rightIds"
], Xr = [
	...Yr,
	"portraitImages",
	"portraitNames",
	"portraitScales",
	"portraitNameplates",
	"flipped",
	"visibility",
	"charFx",
	"charFxSettings"
];
function Zr(e) {
	return Yr.some((t) => e?.[t]?.length);
}
function Qr(e, t) {
	return Yr.every((n) => {
		let r = e?.[n] ?? [], i = t?.[n] ?? [];
		return r.length === i.length && r.every((e, t) => e === i[t]);
	});
}
function $r(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e === !0).map(([e]) => [e, "hidden"]));
}
// scripts/visual-dialog/scene/vn-scene-contract.ts
var ei = [
	"left",
	"center",
	"right"
], ti = {
	MIN: .5,
	MAX: 2
}, ni = {
	MIN: .5,
	MAX: 5
}, ri = {
	MIN: 0,
	MAX: 5
}, ii = [
	"back",
	"front",
	"mix"
], ai = {
	back: "fa-arrow-down",
	mix: "fa-shuffle",
	front: "fa-arrow-up"
}, oi = [
	"flat",
	"soft",
	"deep"
], si = {
	flat: "fa-minus",
	soft: "fa-layer-group",
	deep: "fa-cubes-stacked"
}, ci = (e) => oi.includes(e) ? e : "flat";
function li(e) {
	return ii.includes(e?.particlesLayer) ? e.particlesLayer : e?.particlesForeground ? "front" : "back";
}
var di = (e) => d(e) && /^#[\da-f]{6}$/i.test(e), U = (e, n, r = (e) => e) => (i) => t(r(i), e, n);
function fi(e) {
	let t = (String(e).split(".")[1] ?? "").length;
	return (n) => Number((Math.round(n / e) * e).toFixed(t));
}
function W(e, t, n = (e) => e) {
	return {
		value: e,
		check: t,
		normalize: n
	};
}
var pi = (e = "#ffffff") => W(e, di, (e) => e.toLowerCase()), mi = {
	toggle: ({ initial: e }) => W(e, o),
	range: ({ initial: e, min: t = 0, max: n = 100, step: r = 1 }) => W(e, a, U(t, n, fi(r))),
	color: ({ initial: e }) => pi(e),
	select: ({ initial: e, choices: t = {}, aliases: n = {} }) => W(e, (e) => d(e) && (Object.hasOwn(t, e) || Object.hasOwn(n, e)), (e) => Object.hasOwn(n, e) ? n[e] : e)
}, hi = () => W([], l(d));
function G(e, t) {
	return W({}, r(e), t);
}
var K = {
	leftIds: hi(),
	centerIds: hi(),
	rightIds: hi(),
	presetActors: hi(),
	background: W(null, d),
	backgroundOverlay: W(!0, o),
	vignette: W(!0, o),
	groundFog: W(!0, o),
	frame: W(C, w, se),
	portraitScale: W(1, a, U(ti.MIN, ti.MAX)),
	initialEntrance: W(qt, d, Jt),
	characterEntrance: W(qt, d, Jt),
	particleEffect: W("particles", d, De),
	visualEffect: W("none", d, A),
	particleEffectSettings: W({}, (e) => n(e) && Object.entries(e).every(([e, t]) => n(t) && Sr(e, t))),
	visualAngle: W(0, a, wt),
	visualLayerStrength: W(100, a, U(0, 100, Math.round)),
	visualTintColor: pi(),
	visualTintStrength: W(0, a, U(0, 100, Math.round)),
	...Object.fromEntries(Object.entries(Pr).map(([e, t]) => [e, mi.range(t)])),
	visualBackground: W(!0, o),
	visualForeground: W(!1, o),
	...Object.fromEntries(Object.entries(ge).map(([e, t]) => [e, mi[t.control](t)])),
	particlesLayer: W("back", d, (e) => li({ particlesLayer: e })),
	particleIntensity: W(1, a, U(1, 30, Math.round)),
	particleScale: W(1, a, U(ni.MIN, ni.MAX)),
	particleOpacity: W(100, a, U(0, 100, Math.round)),
	particleSolidTexture: W(!1, o),
	particleTempo: W(1, a, U(ri.MIN, ri.MAX)),
	particleTintColor: pi(),
	particleTintStrength: W(0, a, U(0, 100, Math.round)),
	particleDepth: W("flat", d, ci),
	particleWind: W(0, a, be),
	particleGusts: W(!0, o),
	particleWrap: W(!0, o),
	speakers: W({
		left: null,
		center: null,
		right: null
	}, r((e) => e === null || d(e)), (e) => Object.fromEntries(ei.map((t) => [t, e[t] ?? null]))),
	flipped: G(o),
	visibility: G(d),
	charFx: G(d, (e) => v(e)),
	charFxSettings: G(n, rn),
	musicUuid: W(null, d),
	musicTracks: W(null, l((e) => n(e) && d(e.uuid) && o(e.loop) && Hi(e) && f(e, {
		muted: o,
		seed: a,
		label: d
	})), Ir),
	soundCues: W([], l((e) => n(e) && d(e.uuid) && Hi(e) && f(e, {
		id: d,
		label: d,
		loop: o
	}))),
	caption: W("", d),
	captionStyle: W({}, kr, Ar),
	overlays: W([], c, i),
	lights: W([], me, de),
	portraitImages: G(d),
	portraitNames: G(d),
	portraitScales: G(a),
	portraitNameplates: G(et)
}, gi = Object.fromEntries(Object.entries(K).map(([e, t]) => [e, t.check])), _i = Object.keys(K);
function vi(e) {
	return Object.freeze(Object.fromEntries(e.map((e) => [e, K[e].value])));
}
function yi(e, t, r) {
	return n(e) && Object.entries(e).every(([e, n]) => (e === r || Object.hasOwn(t, e)) && gi[e](n));
}
var bi = vi(["frame", ...Object.keys(ce)]), xi = (e) => yi(e, bi), Si = [
	"particlesLayer",
	"particleIntensity",
	"particleScale",
	"particleOpacity",
	"particleSolidTexture",
	"particleTempo",
	"particleTintColor",
	"particleTintStrength",
	"particleDepth",
	"particleWind",
	"particleGusts",
	"particleWrap"
], Ci = vi(Si), wi = (e) => yi(e, Ci, "particleEffectSettings"), q = vi([
	"visualLayerStrength",
	"visualTintColor",
	"visualTintStrength",
	"visualBackground",
	"visualForeground",
	"visualAngle",
	...Object.keys(Pr),
	...Object.keys(ge)
]), Ti = (e) => yi(e, q), Ei = {
	...gi,
	atmosphereEffect: d,
	particlesForeground: o,
	hidden: r(o)
}, Di = _i.filter((e) => ![
	"musicUuid",
	"musicTracks",
	"soundCues"
].includes(e));
function Oi(e) {
	let t = e?.transition?.portraitExit;
	return n(e) && f(e, Ei) && (t == null || n(t) && d(t.tokenId) && ei.includes(t.position) && d(t.type) && Object.hasOwn(M, t.type));
}
function ki(e) {
	return typeof e == "object" && e ? structuredClone(e) : e;
}
var Ai = vi(_i);
function ji() {
	return structuredClone(Ai);
}
function Mi(e) {
	return Object.fromEntries(_i.map((t) => [t, ki(e[t])]));
}
function Ni(e) {
	if (!Oi(e)) throw TypeError("Invalid VN scene payload");
}
function Pi(e, t, n) {
	if (!d(e)) return !1;
	let r = e.indexOf(":");
	if (r === -1) return t.includes(e);
	let i = e.slice(0, r), a = e.slice(r + 1);
	return t.includes(i) && n[i]?.some(({ id: e }) => e === a);
}
var Fi = (e) => Pi(e, Se, we), Ii = (e) => Pi(e, gt, yt);
function Li(e, t) {
	let n = t.particleEffect === "none" && e.particleEffect !== "none";
	(e.atmosphereEffect != null || n || t.particleEffect != null && !Fi(t.particleEffect) || t.visualEffect != null && !Ii(t.visualEffect)) && (t.particleEffect = "none", t.visualEffect = "none");
}
function Ri(e, t) {
	let n = {};
	function r(r) {
		let i = e[r];
		i == null ? t && (n[r] = ki(K[r].value)) : n[r] = ki(K[r].normalize(i));
	}
	for (let e of _i) r(e);
	return Li(e, n), (t || e.particlesLayer != null || e.particlesForeground != null) && (n.particlesLayer = li(e)), n;
}
function zi(e) {
	Ni(e);
	let t = Ri(e, !0);
	return e.particleEffect ?? (t.particleEffect = "none"), !e.visibility && e.hidden && (t.visibility = $r(e.hidden)), t;
}
function Bi(e) {
	Ni(e);
	let t = Ri(e, !1);
	for (let e of Yr) t[e] ??= [];
	e.presetActors === null && (t.presetActors = []), e.musicUuid === null && (t.musicUuid = null);
	for (let n of ["initialEntrance", "characterEntrance"]) e[n] === null && (t[n] = K[n].value);
	return t;
}
function Vi({ transition: e, states: t, defaultStateId: n, baseStateName: r, journalUuid: i, ...a }) {
	return {
		...a,
		leftIds: a.leftIds ?? [],
		centerIds: a.centerIds ?? [],
		rightIds: a.rightIds ?? []
	};
}
function Hi(e) {
	let t = (e) => typeof e == "number" && e >= 0 && e <= 86400;
	return f(e, {
		volume: a,
		delay: t,
		gap: t,
		gapMax: t,
		duck: (e) => typeof e == "number" && e >= 0 && e <= 100,
		channel: (e) => e === "music" || e === "environment" || e === "interface",
		mode: (e) => e === "sequence" || e === "random" || e === "together",
		clipVolumes: (e) => Array.isArray(e) && e.length <= 128 && e.every((e) => Number.isInteger(e) && e >= 0 && e <= 200),
		sources: (e) => Array.isArray(e) && e.length <= 128 && e.every((e) => typeof e == "string" && !!e)
	});
}
// scripts/visual-dialog/scene/vn-scene-preferences.ts
var J = Object.freeze({
	...ji(),
	background: "none",
	particleEffect: "none",
	particleDepth: "soft"
}), Ui = "overridePresetsWithSceneDefaults", Wi = "vnSceneDefaults", Gi = [...Xr, "presetActors"], Ki = Object.keys(K).filter((e) => ![
	"portraitScale",
	"speakers",
	"caption",
	"captionStyle",
	"overlays",
	"lights"
].includes(e));
function qi() {
	let e = Ui;
	game.settings.register(j, e, {
		name: `settings.${e}.name`,
		hint: `settings.${e}.hint`,
		scope: "client",
		config: !1,
		type: Boolean,
		default: !1
	}), game.settings.register(j, Wi, {
		scope: "client",
		config: !1,
		type: Object,
		default: {}
	});
}
var Ji = () => JSON.stringify([game.world?.id, game.user?.id]), Yi = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Xi(e) {
	let t = {}, n = {};
	for (let r of Ki) {
		let i = e?.[r];
		if (r === "musicTracks" && Array.isArray(i) && !i.length) continue;
		let a = K[r];
		if (!a.check(i) || r === "particleEffect" && !Fi(i) || r === "visualEffect" && !Ii(i)) continue;
		let o = a.normalize(i);
		if (Gi.includes(r)) Reflect.set(n, r, o);
		else if (r === "frame") {
			let e = Object.fromEntries(Object.entries(o).filter(([e, t]) => t !== J.frame[e]));
			Object.keys(e).length && (t.frame = e);
		} else Yi(o, J[r]) || Reflect.set(t, r, o);
	}
	if (Gi.some((e) => Object.hasOwn(n, e) && !Yi(n[e], J[e]))) for (let e of Gi) Reflect.set(t, e, n[e] ?? J[e]);
	return structuredClone(t);
}
function Zi() {
	return Xi(z(Wi)?.[Ji()]);
}
function Qi(e = Zi()) {
	return structuredClone({
		...J,
		...e,
		frame: {
			...J.frame,
			...e.frame
		}
	});
}
function $i(e) {
	if (!z("overridePresetsWithSceneDefaults")) return e;
	let t = Zi();
	if (!Object.keys(t).length) return e;
	let n = {
		...e,
		...t
	};
	if (t.musicUuid && !t.musicTracks && (n.musicTracks = null), t.frame && (n.frame = {
		...e.frame,
		...t.frame
	}), t.particleEffectSettings && (n.particleEffectSettings = {
		...e.particleEffectSettings,
		...t.particleEffectSettings
	}), Object.hasOwn(t, "particleEffect") || Object.hasOwn(t, "visualEffect")) {
		let r = zi(e);
		delete n.atmosphereEffect, n.particleEffect = t.particleEffect ?? r.particleEffect, n.visualEffect = t.visualEffect ?? r.visualEffect;
	}
	return t.leftIds && e.speakers && (n.speakers = Object.fromEntries(ei.map((t) => {
		let r = e.speakers[t];
		return [t, n[`${t}Ids`].includes(r) ? r : null];
	}))), n;
}
var ea = Promise.resolve();
function ta(e) {
	let t = Ji(), n = Xi(e), r = ea.then(async () => {
		let e = { ...z(Wi) };
		if (Object.keys(n).length) e[t] = n;
		else if (Object.hasOwn(e, t)) delete e[t];
		else return;
		await game.settings.set(j, Wi, e);
	});
	return ea = r.catch(() => {}), r;
}
// scripts/visual-dialog/overlay/vn-overlay-preferences.ts
var na = () => !!game.settings.get(j, "overlaySnap"), ra = () => na() ? "vn.overlay.stageHintSnap" : "vn.overlay.stageHint", ia = () => na() ? "vn.help.overlays.freeMove" : "vn.help.overlays.snapMove";
function aa() {
	for (let e of document.querySelectorAll(".vn-overlays-stage-hint")) e.textContent = game.i18n.localize(ra());
	for (let e of document.querySelectorAll(".vn-help-alt-drag")) e.textContent = game.i18n.localize(ia());
}
// scripts/visual-dialog/effect-controls/vn-portrait-effect-picker.ts
var oa = {
	stylization: "fa-palette",
	signal: "fa-wave-square"
}, sa = _, ca = m, Y = (e) => game.i18n.localize(e), la = (e) => game.i18n.format("vn.dialog.charFxTitle", { name: Y(g(e)) }), ua = (e) => sa[e] ?? sa[p(e)];
function da(e, t = "none") {
	return `<button type="button" class="${e}" aria-expanded="false" title="${O(la(t))}" draggable="false"><i class="fas ${ua(t)}" aria-hidden="true"></i></button>`;
}
function fa(e, t = "none") {
	e && (e.title = la(t), e.querySelector("i").className = `fas ${ua(t)}`);
}
function pa(e) {
	let t = ca[e], n = t ? `<div class="vn-variant-list vn-fx-menu-variants" hidden>${t.map((e) => `<button type="button" class="vn-variant-option" data-fx="${e.id}"><i class="fas fa-check"></i><span>${O(Y(e.label))}</span></button>`).join("")}</div>` : "";
	return `<button type="button" class="vn-fx-menu-item${t ? " vn-fx-menu-expandable" : ""}" data-fx="${e}"${t ? " aria-expanded=\"false\"" : ""}>
        <i class="fas ${ua(e)}"></i><span>${O(Y(`vn.charFx.${e}`))}</span>
        ${t ? "<small class=\"vn-atmo-item-variant-tag\"></small><i class=\"fas fa-chevron-down vn-atmo-item-caret\"></i>" : ""}
    </button>${n}`;
}
function ma(e, t) {
	let n = p(t);
	for (let r of e.querySelectorAll(".vn-fx-menu-item")) {
		let e = r.dataset.fx;
		r.classList.toggle("current", e === n);
		let i = r.querySelector(".vn-atmo-item-variant-tag");
		if (i) {
			let r = e === n && e !== t && ca[e].find((e) => e.id === t);
			i.textContent = r ? Y(r.label) : "";
		}
	}
	for (let n of e.querySelectorAll(".vn-variant-option")) n.classList.toggle("active", n.dataset.fx === t);
}
var ha = (e) => O(Y(`vn.portraitSettings.${e}`));
function ga(e, t) {
	e.classList.toggle("vn-variant-open", t), e.setAttribute("aria-expanded", String(t)), e.nextElementSibling.hidden = !t;
}
function _a(e, t) {
	let n = e.querySelector(".vn-fx-search"), r = e.querySelector(".vn-fx-choices"), i = [...r.querySelectorAll(".vn-fx-menu-group")], a = [...r.querySelectorAll(".vn-fx-menu-item")].map((e) => {
		let n = e.dataset.fx, r = ca[n], i = Y(`vn.charFx.${n}`).toLowerCase(), a = r?.map((e) => Y(e.label).toLowerCase());
		if (t) {
			let r = document.createElement("span");
			r.className = "vn-token-preview";
			let i = new Image();
			i.alt = "", i.src = t, r.append(i), e.dataset.charFx = n, e.prepend(r);
		}
		return {
			item: e,
			name: i,
			names: a
		};
	});
	n.addEventListener("input", () => {
		let e = n.value.trim().toLowerCase(), t = /* @__PURE__ */ new Set();
		for (let { item: n, name: r, names: i } of a) {
			let a = r.includes(e);
			n.hidden = !a && !i?.some((t) => t.includes(e)), n.hidden || t.add(n.dataset.fx), i && e && ga(n, !a && !n.hidden);
		}
		for (let [e, n] of i.entries()) n.hidden = !h[e].fx.some((e) => t.has(e));
		r.querySelector(".vn-search-empty").hidden = t.size > 0, r.scrollTop = 0;
	});
}
function va(e, t, n, r, i = 1) {
	return `<label class="vn-portrait-slider"><span>${ha(e)}</span>
        <input type="range" min="${t}" max="${n}" step="${i}" value="${r}" data-adjust="${e}">
        <output>${r}%</output></label>`;
}
function ya(e, t, { image: n, settings: r, onChange: i }) {
	let a = p(t), o = nn(r), s = () => o[a], c = e.querySelector(".vn-fx-choices"), l = e.querySelector(".vn-portrait-settings"), u = l.querySelector("strong"), d = e.querySelectorAll("[data-scope]:not([data-scope=\"effects\"])"), f = l.querySelector(".vn-portrait-fields"), m = l.querySelector(".vn-portrait-preview"), h = "#63caff", g = "general", _ = !0;
	if (n) {
		let e = new Image();
		e.className = "vn-character-img", e.onload = () => m.style.setProperty("--image-ratio", String(e.naturalWidth / e.naturalHeight)), e.src = n.src, m.append(e);
	}
	let v = () => {
		let n = e.classList.contains("vn-fx-split");
		c.hidden = !n && !_, l.hidden = !n && _;
		for (let t of e.querySelectorAll("[data-scope]")) t.setAttribute("aria-pressed", String(t.dataset.scope === (l.hidden ? "effects" : g)));
		!n && !_ && (e.scrollTop = 0), f.hidden = a === "none", l.querySelector("[data-reset-portrait]").hidden = f.hidden, f.hidden && f.replaceChildren(), l.hidden || f.hidden ? Ln.apply(m, "none") : (f.innerHTML = g === "general" ? `<label class="vn-portrait-swatch">${ha("color")}
                <input type="color" data-adjust="color" value="${o.color ?? h}"></label>
                ${va("strength", 0, 100, o.color ? o.strength ?? 100 : 0)}
                <small>${ha("hint")}</small>` : Object.entries(tn(t)).map(([e, [t, n, r, i]]) => va(e, t, n, s()?.[e] ?? r, i)).join(""), Ln.apply(m, t, o));
	};
	return e.addEventListener("click", (e) => {
		let t = e.target, n = t.closest("[data-scope]");
		n ? (_ = n.dataset.scope === "effects", _ || (g = n.dataset.scope), v()) : t.closest("[data-reset-portrait]") && (g === "general" ? (delete o.color, delete o.strength) : delete o[a], v(), i(o));
	}), f.addEventListener("input", (e) => {
		let n = e.target, r = n.dataset.adjust;
		if (r === "color") {
			if (o.color = n.value, !o.strength) {
				delete o.strength;
				let e = f.querySelector("[data-adjust=\"strength\"]");
				e.value = "100", e.nextElementSibling.value = "100%";
			}
		} else {
			let e = n.valueAsNumber;
			if (n.nextElementSibling.value = e + "%", r === "strength") o.color ??= h, o.strength = e;
			else {
				let t = s() ?? {};
				t[r] = e, o[a] = t;
			}
		}
		o = nn(o), Ln.apply(m, t, o);
	}), f.addEventListener("change", () => i(o)), (e = t) => {
		t = e, a = p(t);
		let n = ca[a]?.find((e) => e.id === t && t !== a);
		u.textContent = Y(`vn.charFx.${a}`) + (n ? " · " + Y(n.label) : "");
		for (let e of d) e.disabled = a === "none";
		a === "none" && (_ = !0), v();
	};
}
function ba(e, t, n = "none", r, i) {
	if (t.getAttribute("aria-expanded") === "true") {
		e.querySelector(":scope > .vn-fx-menu:popover-open")?.hidePopover();
		return;
	}
	let a = document.createElement("div");
	a.className = "vn-fx-menu", a.popover = "auto";
	let o = i ? `<div class="vn-portrait-tabs">
        <button type="button" data-scope="effects" aria-pressed="true">${ha("effects")}</button>
        <button type="button" data-scope="general" aria-pressed="false">${Y("vn.atmosphere.visualSettingsScope.general")}</button>
        <button type="button" data-scope="effect" aria-pressed="false">${Y("vn.atmosphere.visualSettingsScope.effect")}</button>
    </div>` : "", s = h.map((e) => `<div class="vn-fx-menu-group" data-group="${e.id}">
        <i class="fas ${oa[e.id]}"></i><span>${O(Y(`vn.charFx.groups.${e.id}`))}</span></div>` + e.fx.map(pa).join("")).join(""), c = O(Y("vn.atmosphere.searchPlaceholder"));
	if (a.innerHTML = `<input type="search" class="vn-fx-search" aria-label="${c}" placeholder="${c}">
        ${o}<div class="vn-fx-choices">${s}<div class="vn-search-empty" hidden>${O(Y("vn.dialog.nothingFound"))}</div></div>
        <div class="vn-portrait-settings" hidden>
            <strong></strong>
            <div class="vn-portrait-preview active"></div>
            <div class="vn-portrait-fields"></div>
            <button type="button" data-reset-portrait><i class="fas fa-rotate-left"></i> ${ha("reset")}</button>
        </div>`, i?.actions) {
		let e = document.createElement("div");
		e.className = "vn-portrait-actions";
		for (let [t, n, r] of i.actions) {
			let i = document.createElement("button");
			i.type = "button", i.title = Y(n), i.innerHTML = `<i class="fas ${t}"></i>`, i.addEventListener("click", r), e.append(i);
		}
		a.prepend(e);
	}
	let l = i && ya(a, n, i);
	_a(a, Rn() ? i?.image?.src : void 0), ma(a, n), e.append(a), t.popoverTargetElement = a, a.addEventListener("beforetoggle", (e) => {
		t.setAttribute("aria-expanded", String(e.newState === "open")), e.newState === "closed" && (t.popoverTargetElement = null, window.removeEventListener("resize", d));
	}), a.addEventListener("toggle", (e) => {
		if (e.newState === "closed") {
			let e = a.querySelector(".vn-portrait-preview");
			e && Ln.apply(e, "none"), a.remove();
		}
	});
	let u, d = () => {
		let e = (t.closest(".vn-token-option, .vn-character") ?? t).getBoundingClientRect(), n = window.innerWidth - e.right, r = window.innerHeight - e.bottom, o = Math.max(n, e.left) - 16, s = Math.max(r, e.top) - 16, c = !!i && window.innerWidth >= 740 && (o >= 520 || s >= 350), d = o >= (c ? 520 : 336), f = Math.min(c ? 724 : 336, d ? o : window.innerWidth - 16), p = a.querySelector(".vn-fx-search");
		!c && p.value && (p.value = "", p.dispatchEvent(new Event("input"))), a.classList.toggle("vn-fx-split", c), a.classList.toggle("vn-fx-slim", c && f < 670), a.style.width = `${f}px`;
		let m = !d && s >= 240 ? s : window.innerHeight - 16, h = Math.min(m, window.innerHeight - 16);
		a.style.setProperty("--preview-space", `${h - 234}px`), a.style.maxHeight = `${h}px`, u !== c && l?.(), u = c;
		let g = a.offsetHeight, _ = n >= e.left ? e.right + 8 : e.left - f - 8, v = r >= e.top ? e.bottom + 8 : e.top - g - 8, y = (e, t) => Math.max(8, Math.min(e, t - 8));
		a.style.left = `${y(d ? _ : e.left, window.innerWidth - f)}px`, a.style.top = `${y(d ? e.top : v, window.innerHeight - g)}px`;
	};
	a.showPopover({ source: t }), d(), window.addEventListener("resize", d), a.querySelector(".current")?.focus({ preventScroll: !0 }), a.querySelector(".current")?.scrollIntoView({ block: "nearest" }), a.addEventListener("click", (e) => {
		let n = e.target.closest("button[data-fx]");
		if (!n) return;
		if (n.classList.contains("vn-fx-menu-expandable")) {
			let e = n.nextElementSibling.hidden === !0;
			for (let t of a.querySelectorAll(".vn-fx-menu-expandable")) ga(t, t === n && e);
			e && n.nextElementSibling?.scrollIntoView({ block: "nearest" });
			return;
		}
		if (!t.isConnected) return;
		let i = n.dataset.fx;
		r(i), ma(a, i), l?.(i);
	});
}
// scripts/visual-dialog/scene/vn-scene-state.ts
var xa = class e {
	static POSITIONS = ei;
	static SCALE_LIMITS = ti;
	static VISIBILITY_CYCLE = [
		"visible",
		"hidden",
		"name-hidden"
	];
	minimized;
	active;
	constructor() {
		this.reset();
	}
	reset() {
		Object.assign(this, ji(), {
			active: !1,
			minimized: !1
		});
	}
	get isActive() {
		return this.active;
	}
	toPayload() {
		return Mi(this);
	}
	fromPayload(e) {
		this.activate(zi(e), this.minimized);
	}
	activate(e, t = !1) {
		Object.assign(this, e, {
			active: !0,
			minimized: t
		});
	}
	getAllTokenIds() {
		return e.POSITIONS.flatMap((e) => this[`${e}Ids`]);
	}
	hasToken(t) {
		return e.POSITIONS.some((e) => this[`${e}Ids`].includes(t));
	}
	getIdsForPosition(e) {
		return this[`${e}Ids`] ?? [];
	}
	toggleSpeaker(e, t) {
		return this.speakers[t] === e ? (this.speakers[t] = null, !1) : (this.speakers[t] = e, !0);
	}
	hasAnyTokens() {
		return Zr(this);
	}
};
// scripts/utils/dialog.ts
function Sa(e, { cancelValue: t = null, onSubmit: n, onRender: r, onClose: i = () => t } = {}) {
	return new Promise((t, a) => {
		let o = !1, s, c = (e) => {
			o || (o = !0, t(e));
		}, l = (e) => {
			if (!o) {
				o = !0, a(e);
				try {
					Promise.resolve(s?.close()).catch(() => {});
				} catch {}
			}
		};
		try {
			s = new foundry.applications.api.DialogV2({
				...e,
				rejectClose: !1,
				submit: (...e) => {
					if (!o) try {
						c(n ? n(...e) : e[0]);
					} catch (e) {
						l(e);
					}
				}
			}), s.addEventListener("close", () => {
				if (!o) try {
					c(i(s));
				} catch (e) {
					l(e);
				}
			}, { once: !0 }), r && s.addEventListener("render", () => {
				if (!o) try {
					Promise.resolve(r(s, c)).catch(l);
				} catch (e) {
					l(e);
				}
			}), Promise.resolve(s.render({ force: !0 })).catch(l);
		} catch (e) {
			l(e);
		}
	});
}
// scripts/visual-dialog/visual-effects/vn-transitions.ts
var Ca = class {
	static ENTER_TYPES = Kt;
	static DEFAULT_ENTRANCE = qt;
	static resolveEntrance(e) {
		return typeof e == "string" && this.ENTER_TYPES.includes(e) ? e : this.DEFAULT_ENTRANCE;
	}
	static _running = /* @__PURE__ */ new WeakMap();
	static _characterRuns = /* @__PURE__ */ new WeakMap();
	static _start(e, t) {
		this.cancel(e);
		let n = new AbortController();
		return this._running.set(e, {
			run: n,
			type: t
		}), n;
	}
	static _finish(e, t) {
		this._running.get(e)?.run === t && this._running.delete(e);
	}
	static cancel(e) {
		this._running.get(e)?.run.abort(), ie.cancel(e);
	}
	static BG_DURATIONS = {
		dissolve: 1e3,
		zoom: 1200,
		blur: 1400,
		flash: 1e3,
		black: 1800,
		sweep: 1e3,
		orbit: 1400,
		teleport: 1500
	};
	static ENTER_DURATIONS = {
		left: 800,
		right: 800,
		dramatic: 1200,
		shadow: 1e3,
		rise: 1e3,
		fade: 800,
		drop: 1e3,
		pop: 800
	};
	static TRANSITION_TYPES = Qt;
	static SPEEDS = $t;
	static COVER_TYPES = [
		"flash",
		"black",
		"sweep"
	];
	static STAGE_TYPES = ["orbit", "teleport"];
	static LOOK_TYPES = [
		"dissolve",
		"zoom",
		"blur"
	];
	static COVER_SPLIT = {
		black: .4,
		flash: .18,
		sweep: .5
	};
	static STEP_EXIT_MS = 400;
	static STEP_ENTER_MS = 600;
	static STEP_STAGGER_MS = 70;
	static timing(e, t = this.DEFAULT_ENTRANCE) {
		e && typeof e == "object" || (e = {});
		let n = e.type && this.TRANSITION_TYPES.includes(e.type) ? e.type : "dissolve", r = this.SPEEDS[e.speed ?? "normal"] ?? 1;
		return {
			type: n,
			direction: e.direction === -1 ? -1 : 1,
			wholeStage: e.wholeStage === !0,
			cover: this.COVER_TYPES.includes(n),
			bg: n === "cut" ? 0 : Math.round(this.BG_DURATIONS[n] * r),
			exit: Math.round(this.STEP_EXIT_MS * r),
			enter: Math.round((Gt(t) ? Wt[t] : this.STEP_ENTER_MS) * r),
			stagger: Math.round(this.STEP_STAGGER_MS * r)
		};
	}
	static async enterCharacter(e, t = this.DEFAULT_ENTRANCE, n = null) {
		if (!e) return Promise.resolve();
		t = this.resolveEntrance(t), this._cleanAnimClasses(e);
		let r = e.querySelector("img.vn-character-img");
		r && (r.style.opacity = "");
		let i = Gt(t);
		if (t === "none" || n === 0 || i && matchMedia("(prefers-reduced-motion: reduce)").matches) {
			e.style.visibility = "";
			return;
		}
		if (t === "auto") {
			let n = e.closest(".vn-side");
			t = n?.classList.contains("vn-left-side") ? "left" : n?.classList.contains("vn-right-side") ? "right" : "left";
		}
		let a = n != null && Number.isFinite(n), o = a ? n : Wt[t] ?? this.ENTER_DURATIONS[t] ?? 800, s = !1;
		if (r?.getAttribute("src") && e.isConnected) {
			e.dataset.entrancePending = "", e.style.visibility = "hidden", r.loading = "eager";
			let t = new AbortController(), n = { finish: () => t.abort() };
			this._characterRuns.set(e, n);
			let i = hn(e).catch(() => !1), a = await le(r.decode().then(() => !0), { signal: t.signal });
			if (a && (s = await le(i, {
				signal: t.signal,
				timeout: 1500
			}) ?? !1), this._characterRuns.get(e) !== n || (this._characterRuns.delete(e), delete e.dataset.entrancePending, e.style.visibility = "", s || _n(e), !a)) return;
		}
		if (e.style.visibility = "", !e.isConnected) return;
		i && !s && (t = "fade"), (a || i) && this._applyTimed(e, o), e.classList.add("vn-entering", `vn-entering-${t}`);
		let c = this._waitCharacter(e, o + 50, !0);
		if (s) {
			let n = this._characterRuns.get(e);
			n.isRendering = gn(e, t, o, n.complete);
		}
		return c;
	}
	static exitCharacter(e, t = null, n = null) {
		if (!e) return Promise.resolve();
		if (t === 0) return this._cleanAnimClasses(e), Promise.resolve();
		let r = n && Object.hasOwn(M, n) ? M[n] : null, i = r?.duration ?? (t != null && Number.isFinite(t) ? t : 600), a = e.closest(".vn-lite") || matchMedia("(prefers-reduced-motion: reduce)").matches, o = a ? "fade" : r ? n : null, s = a ? null : r ? "motion" in r && typeof r.motion == "string" ? r.motion : null : "exit", c = r ? n : "exit", l = this._characterRuns.get(e);
		if (l?.type === c && l.promise) return l.promise;
		if (this._cleanAnimClasses(e), !s) return this._playExit(e, o, null, c, a && r ? M.fade.duration : i);
		let u = new AbortController();
		e.dataset.exitPending = "";
		let d = le(hn(e), {
			signal: u.signal,
			timeout: 1500
		}).then((t) => {
			if (!u.signal.aborted && e.isConnected) return delete e.dataset.exitPending, t || _n(e), this._playExit(e, o ?? (t ? null : "fade"), t ? s : null, c, i);
		});
		return this._characterRuns.set(e, {
			type: c,
			promise: d,
			finish: () => u.abort()
		}), d;
	}
	static _playExit(e, t, n, r, i) {
		pn(e), this._applyTimed(e, i), e.classList.add("vn-exiting"), t && e.classList.add(`vn-exiting-${t}`), e.style.visibility = "";
		let a = this._waitCharacter(e, i + 32, !1, r);
		if (n) {
			let t = this._characterRuns.get(e);
			t.isRendering = gn(e, n, i, t.complete);
		}
		return a;
	}
	static _waitCharacter(e, t, n, r = null) {
		let i = {
			type: r,
			finish: () => {}
		};
		return i.promise = new Promise((a) => {
			let o;
			i.finish = () => {
				clearTimeout(o), a();
			}, i.complete = () => {
				i.finish(), n ? this._cleanAnimClasses(e) : r || this._characterRuns.delete(e);
			};
			let s = () => {
				i.isRendering?.() ? o = setTimeout(s, 250) : i.complete();
			};
			o = setTimeout(s, t);
		}), this._characterRuns.set(e, i), i.promise;
	}
	static releaseVideos(e) {
		let t = [...e?.querySelectorAll?.("video") ?? []];
		e?.matches?.("video") && t.unshift(e), t.forEach(S);
	}
	static async switchBackground(e, t, n = "dissolve", r = null, i = () => !0, { start: a, direction: o = 1 } = {}) {
		if (!e || !t) return;
		let s = this._start(e), { signal: c } = s, l = null, u = !1;
		try {
			ne(t) ? l = await this._loadVideo(t, c) : await D.ready(t, null, c);
			let s = e.querySelector(".vn-bg-layer");
			if (c.aborted || !i() || !s) return;
			r = r || this.BG_DURATIONS[n] || 1e3;
			let d = document.createElement("div");
			d.className = "vn-bg-layer vn-bg-transitioning", d.style.visibility = "hidden", d.style.transform = s.style.transform, l ? d.appendChild(l) : d.style.backgroundImage = Pe(t), s.insertAdjacentElement("afterend", d);
			let f = () => {
				d.className = "vn-bg-layer", d.style.visibility = "", s.parentNode && (this.releaseVideos(s), s.remove());
			}, p = () => {
				u || (u = !0, a?.());
			};
			c.addEventListener("abort", () => {
				u ? f() : d.remove();
			}, { once: !0 });
			try {
				let { playPixiBackground: e } = await import("./vn-pixi-transitions-Bv2eCNLG.js");
				c.aborted || await e(d, t, l, n, r, c, p, o);
			} catch (e) {
				c.aborted || console.error("VN: Pixi background transition failed", e);
			}
			if (!u && !c.aborted && i()) {
				let e = o === -1 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", t = n === "sweep" ? d.animate([{ clipPath: e }, { clipPath: "inset(0)" }], {
					duration: r,
					easing: "cubic-bezier(0.65, 0, 0.35, 1)",
					fill: "both"
				}) : d.animate([{ opacity: 0 }, { opacity: 1 }], {
					duration: r,
					fill: "both"
				});
				d.style.visibility = "", p(), await le(t.finished, { signal: c }), t.cancel();
			}
			!c.aborted && i() ? (f(), p()) : c.aborted || d.remove();
		} finally {
			l && !l.isConnected && this.releaseVideos(l), this._finish(e, s);
		}
	}
	static prepareVideo(e, t) {
		return this._loadVideo(e, t);
	}
	static async _loadVideo(e, t) {
		let n = oe(e);
		return n.preload = "auto", await te(n, {
			signal: t,
			timeoutMs: t ? void 0 : 2500
		}).catch(() => {}), t?.aborted || n.play().catch(() => {}), n;
	}
	static async cover(e, t, n) {
		let r = this._start(e), { signal: i } = r, a = Math.max(t.bg, 300), o = Math.round(a * (this.COVER_SPLIT[t.type] ?? .4)), s = a - o;
		try {
			let r = await import("./vn-pixi-transitions-Bv2eCNLG.js").catch((e) => {
				i.aborted || console.error("VN: Pixi curtain failed to load", e);
			});
			if (i.aborted || !e.isConnected) return;
			r ? await r.playPixiCover(e, t, o, s, n, i) : await n();
		} finally {
			this._finish(e, r);
		}
	}
	static async stage(e, t, n) {
		if (t.type === "orbit") return ie.run(e, t, n);
		if (this.LOOK_TYPES.includes(t.type)) return e?.classList.contains("minimized") || matchMedia("(prefers-reduced-motion: reduce)").matches ? n() : document.startViewTransition ? ie.run(e, t, n) : this.cover(e, {
			...t,
			type: "black"
		}, n);
		if (!e?.isConnected) return;
		if (e.classList.contains("minimized") || matchMedia("(prefers-reduced-motion: reduce)").matches || !document.startViewTransition || !CSS.supports("view-transition-class: vn-teleport-cast")) return n();
		let r = this._start(e, t.type), i = !1, a = !1, o = async () => {
			i = a = !0, await n(), a = !1;
		};
		try {
			let { playPixiTeleport: n } = await import("./vn-pixi-transitions-Bv2eCNLG.js");
			r.signal.aborted || await n(e, t, o, r.signal);
		} catch (e) {
			if (a) throw e;
			r.signal.aborted || console.warn("VN: Pixi teleport skipped:", e instanceof Error ? e.message : e);
		} finally {
			this._finish(e, r);
		}
		!i && e.isConnected && await n();
	}
	static cancelStage(e) {
		let t = this._running.get(e);
		t?.type === "teleport" && t.run.abort(), ie.cancel(e);
	}
	static _applyTimed(e, t) {
		e.style.setProperty("--vn-tr-ms", `${t}ms`), e.classList.add("vn-tr-timed");
	}
	static _cleanAnimClasses(e) {
		e && (this._characterRuns.get(e)?.finish(), this._characterRuns.delete(e), delete e.dataset.exitPending, Object.hasOwn(e.dataset, "entrancePending") && (delete e.dataset.entrancePending, e.style.visibility = ""), _n(e), e.style.removeProperty("--vn-tr-ms"), e.classList.remove("vn-tr-timed", "vn-entering", "vn-exiting", ...this.ENTER_TYPES.map((e) => `vn-entering-${e}`), ...Object.keys(M).map((e) => `vn-exiting-${e}`)));
	}
}, wa = 128;
function Ta(e) {
	let { playlist: t, playlistSound: n } = e;
	if (n) return [{
		uuid: n.uuid,
		loop: !!n.repeat
	}];
	if (!t || t.mode === -1) return [];
	let r = (t.playbackOrder ?? t.sounds.map((e) => e.id)).flatMap((e) => t.sounds.get(e) ?? []);
	if (!r.length) return [];
	if (t.mode === 2) return r.map((e) => ({
		uuid: e.uuid,
		loop: !!e.repeat
	}));
	let i = r.slice(0, wa).map((e) => e.uuid);
	return [{
		uuid: i[0],
		sources: i,
		mode: t.mode === 1 ? "random" : "sequence",
		loop: !0,
		label: t.name
	}];
}
function Ea(e, t) {
	let n = Mi(t);
	n.background = (e.initialLevel ?? e.levels?.contents[0] ?? e).background?.src || t.background;
	let r = /* @__PURE__ */ new Set();
	for (let t of e.tokens) {
		let e = t.actorId ?? t.actor?.id;
		e && game.actors.get(e) && r.add(re(e));
	}
	n.presetActors = [...r], n.musicTracks = e.playlist || e.playlistSound ? Ta(e) : Fr(n), n.musicUuid = null;
	let i = e.journal?.uuid, a = e.journalEntryPage;
	return {
		id: e.id,
		name: e.name,
		limited: !!n.musicTracks[0]?.sources && (e.playlist?.sounds.size ?? 0) > wa,
		payload: {
			...n,
			...i ? { journalUuid: a ? `${i}.JournalEntryPage.${a}` : i } : {}
		}
	};
}
// scripts/visual-dialog/media/vn-media-preview.ts
var Da = class {
	static _ensuredDirs = /* @__PURE__ */ new Set();
	static fileName(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) t = Math.imul(31, t) + e.charCodeAt(n) | 0;
		return `${e.split("/").pop().replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 32)}_${Math.abs(t).toString(36)}.webp`;
	}
	static renderFile(e, { width: t = 240, height: n = 150, timeoutMs: r = 15e3 } = {}) {
		return new Promise((i, a) => {
			if (typeof e != "string" || !e || !Number.isInteger(t) || t < 1 || !Number.isInteger(n) || n < 1 || !Number.isFinite(r) || r <= 0) {
				a(/* @__PURE__ */ Error("invalid preview source, dimensions or timeout"));
				return;
			}
			let o = ne(e) ? document.createElement("video") : null, s = o ?? document.createElement("img"), c = null, l = !1, u = !1, d = !1, f = [], p = (e, t) => {
				if (!l) {
					l = !0, clearTimeout(m);
					for (let [e, t] of f) s.removeEventListener(e, t);
					o ? S(o) : s.removeAttribute("src"), c && (c.width = 0, c.height = 0), e ? a(e) : i(t);
				}
			}, m = setTimeout(() => p(/* @__PURE__ */ Error("preview media timed out")), r), h = (e, t) => {
				f.push([e, t]), s.addEventListener(e, t);
			}, g = () => {
				if (!(l || u || o && (!d || o.seeking || o.readyState < 2))) {
					u = !0;
					try {
						let r = o ? o.videoWidth : s.naturalWidth, i = o ? o.videoHeight : s.naturalHeight;
						if (!r || !i) throw Error("no preview media dimensions");
						c = document.createElement("canvas"), c.width = t, c.height = n;
						let a = c.getContext("2d"), u = Math.max(t / r, n / i), d = r * u, f = i * u;
						a.drawImage(s, (t - d) / 2, (n - f) / 2, d, f), c.toBlob((t) => {
							if (!l) try {
								if (!t) throw Error("toBlob failed");
								p(null, new File([t], this.fileName(e), { type: "image/webp" }));
							} catch (e) {
								p(e);
							}
						}, "image/webp", .82);
					} catch (e) {
						p(e);
					}
				}
			};
			s.crossOrigin = "anonymous", h("error", () => p(/* @__PURE__ */ Error("failed to load preview media"))), o ? (o.muted = !0, o.playsInline = !0, o.preload = "auto", h("loadedmetadata", () => {
				try {
					d = !0, o.currentTime = Math.min(.5, (o.duration || 1) * .25);
				} catch (e) {
					p(e);
				}
			}), h("seeked", g), h("loadeddata", g)) : h("load", g);
			try {
				s.src = e;
			} catch (e) {
				p(e);
			}
		});
	}
	static async _ensureDirectory(e, t) {
		if (this._ensuredDirs.has(t)) return;
		let n = "";
		for (let r of t.split("/").filter(Boolean)) {
			n = n ? `${n}/${r}` : r;
			try {
				await e.createDirectory("data", n, {});
			} catch {}
		}
		this._ensuredDirs.add(t);
	}
	static async upload(e, { directory: t, width: n = 240, height: r = 150, reuse: i = !1, timeoutMs: a = 15e3 }) {
		let o = Fe();
		if (i) try {
			let n = await o.browse("data", t), r = `${t}/${this.fileName(e)}`;
			if ((n.files || []).includes(r)) return r;
		} catch {}
		let s = await this.renderFile(e, {
			width: n,
			height: r,
			timeoutMs: a
		});
		await this._ensureDirectory(o, t);
		let c = await o.upload("data", t, s, {}, { notify: !1 });
		if (!c?.path) throw Error("preview upload returned no path");
		return c.path;
	}
}, Oa = class {
	static makeThumbnail(e, t = 240, n = 150) {
		return Da.upload(e, {
			directory: this.thumbnailDir(),
			width: t,
			height: n
		});
	}
	static thumbnailDir() {
		let e = Me(zn("thumbnailFolder"));
		return e = e.trim().replace(/^\/+|\/+$/g, ""), e || `worlds/${game.world.id}/player-queue-thumbnails`;
	}
	static makeIcon(e, t = 128) {
		return Da.upload(e, {
			directory: `worlds/${game.world.id}/player-queue-macro-icons`,
			width: t,
			height: t,
			reuse: !0
		});
	}
	static async regenerateEntry(e, t = (e) => this.makeThumbnail(e)) {
		let n = null;
		if (e.background && e.background !== "none") try {
			n = await t(e.background);
		} catch {}
		let r = { ...e.portraitImages || {} }, i = { ...e.portraitNames || {} }, a = [
			...e.leftIds || [],
			...e.centerIds || [],
			...e.rightIds || []
		];
		for (let e of a) {
			let t = T(e);
			if (t) {
				let n = game.actors?.get(t);
				n && (r[e] = n.img || n.prototypeToken?.texture?.src || r[e] || "", i[e] = n.name);
			} else {
				let t = canvas?.tokens?.get(e);
				t && (r[e] = t.actor?.img || t.document?.texture?.src || r[e] || "", i[e] = t.name || i[e] || "");
			}
		}
		return {
			background: e.background ?? null,
			thumbnailData: n,
			portraitImages: r,
			portraitNames: i
		};
	}
};
// scripts/visual-dialog/presets/vn-preset-utils.ts
function ka(e) {
	return Array.isArray(e?.scenes) ? e.scenes.filter((e) => e && (e.id || e.name)) : e?.sceneId || e?.sceneName ? [{
		id: e.sceneId ?? null,
		name: e.sceneName ?? ""
	}] : [];
}
function Aa(e) {
	return [...new Set(ka(e).map((e) => String(e.name ?? "").trim()).filter(Boolean))].sort((e, t) => e.localeCompare(t));
}
function ja(e, { unique: t = !1 } = {}) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = Aa(r);
		for (let i of e.length ? t ? e.slice(0, 1) : e : [""]) n.has(i) || n.set(i, []), n.get(i).push(r);
	}
	return [...n.keys()].sort((e, t) => e ? t ? e.localeCompare(t) : -1 : 1).map((e) => ({
		key: e,
		presets: n.get(e)
	}));
}
// scripts/visual-dialog/presets/vn-migrations.ts
var Ma = [
	{
		version: "14.2.2",
		migrate(e) {
			if (e.visibility || !e.hidden) return e;
			let t = {
				...e,
				visibility: $r(e.hidden)
			};
			return delete t.hidden, t;
		}
	},
	{
		version: "14.9.0",
		migrate(e) {
			return "folderId" in e ? e : {
				...e,
				folderId: null
			};
		}
	},
	{
		version: "14.9.1",
		migrate(e) {
			return "particleIntensity" in e ? e : {
				...e,
				particleIntensity: 1
			};
		}
	},
	{
		version: "14.10.0",
		migrate(e) {
			if (e.atmosphereEffect == null && ("particleEffect" in e || "visualEffect" in e)) return e;
			let { atmosphereEffect: t, ...n } = e;
			return {
				...n,
				particleEffect: "none",
				visualEffect: "none"
			};
		}
	},
	{
		version: "14.15.0",
		migrate(e) {
			if (!("sceneId" in e) && !("sceneName" in e)) return e;
			let { sceneId: t, sceneName: n, ...r } = e;
			return {
				...r,
				scenes: t || n ? [{
					id: t ?? null,
					name: n ?? ""
				}] : []
			};
		}
	}
];
function Na(e) {
	let t = e.version ?? "0.0.0";
	return Ma.filter((e) => foundry.utils.isNewerVersion(e.version, t)).length;
}
function Pa(e) {
	let t = e.version ?? "0.0.0", n = { ...e };
	for (let e of Ma) foundry.utils.isNewerVersion(e.version, t) && (n = e.migrate(n) ?? n);
	return Array.isArray(n.steps) && (n.steps = n.steps.map((e) => {
		let { version: n, ...r } = Pa({
			...e,
			version: t
		});
		return r;
	})), n;
}
// scripts/visual-dialog/presets/vn-import-validation.ts
var Fa = {
	...Ei,
	thumbnailData: d
}, Ia = {
	...Fa,
	id: d,
	name: d
}, La = {
	...Fa,
	id: d,
	title: d,
	journalUuid: d,
	autoAdvance: (e) => a(e) && e >= 0,
	inheritActors: o,
	transition: d,
	states: l((e) => n(e) && !Object.hasOwn(e, "states") && !Object.hasOwn(e, "steps") && typeof e.id == "string" && typeof e.name == "string" && f(e, Ia)),
	defaultStateId: d,
	baseStateName: d
}, Ra = {
	...La,
	version: d,
	type: d,
	createdAt: a,
	updatedAt: a,
	savedAt: a,
	folderId: d,
	sceneId: d,
	sceneName: d,
	scenes: l((e) => n(e) && f(e, {
		id: d,
		name: d
	})),
	tags: l(d),
	transition: d,
	transitionSpeed: d,
	preload: o
};
function za(e) {
	return !n(e) || !f(e, Ra) ? !1 : e.type === "sequence" || e.steps != null ? Array.isArray(e.steps) && e.steps.every((e) => n(e) && !Object.hasOwn(e, "steps") && e.type !== "sequence" && f(e, La)) : !0;
}
// scripts/visual-dialog/presets/vn-presets.ts
function Ba(e) {
	if (!Array.isArray(e.states)) return e;
	let t = /* @__PURE__ */ new Set(), n = e.states.map((e) => {
		let n = e.id;
		if (typeof n != "string" || !n.trim() || t.has(n)) do
			n = foundry.utils.randomID();
		while (t.has(n));
		return t.add(n), n === e.id ? e : {
			...e,
			id: n
		};
	}), r = n.some((t) => t.id === e.defaultStateId) ? e.defaultStateId : null;
	return {
		...e,
		states: n,
		...r ? { defaultStateId: r } : {}
	};
}
function Va(e) {
	let t = Ba(e);
	if (!Array.isArray(t.steps)) return t;
	let n = /* @__PURE__ */ new Set(), r = t.steps.map((e) => {
		e = Ba(e);
		let t = e.id;
		if (typeof t != "string" || !t.trim() || n.has(t)) do
			t = foundry.utils.randomID();
		while (n.has(t));
		return n.add(t), t === e.id ? e : {
			...e,
			id: t
		};
	});
	return {
		...t,
		steps: r
	};
}
function Ha(e) {
	if (!Array.isArray(e.states)) return !1;
	let t = new Set(e.states.map((e) => e.id));
	return t.size !== e.states.length || [...t].some((e) => typeof e != "string" || !e.trim());
}
function Ua(e) {
	if (!e.id || Ha(e)) return !0;
	if (!Array.isArray(e.steps)) return !1;
	let t = new Set(e.steps.map((e) => e.id));
	return t.size !== e.steps.length || [...t].some((e) => typeof e != "string" || !e.trim()) || e.steps.some(Ha);
}
var Wa = class {
	static SETTING_KEY = Vt;
	static register() {
		try {
			game.settings.register(j, this.SETTING_KEY, {
				name: "VN Scene Presets",
				scope: "world",
				config: !1,
				type: Object,
				default: {},
				onChange: V.changed("presets", () => this.invalidateCache())
			});
		} catch {}
	}
	static _migrated = !1;
	static _cache = null;
	static _migrationPromise = null;
	static invalidateCache() {
		this._cache = null;
	}
	static async getAll() {
		if (this._cache !== null) return this._cache;
		if (this._migrationPromise) return this._migrationPromise;
		let e;
		try {
			e = game.settings.get("player-queue", this.SETTING_KEY) || {};
		} catch {
			return {};
		}
		return this._migrated || !Object.values(e).some(Ua) ? (this._migrated = !0, this._cache = e, e) : game.user.isGM ? (this._migrationPromise = V.mutate(this.SETTING_KEY, (e) => {
			if (!Object.values(e).some(Ua)) return V.SKIP;
			let t = {};
			for (let [n, r] of Object.entries(e)) {
				if (r.id) {
					t[r.id] = Va(r);
					continue;
				}
				let e = foundry.utils.randomID(), i = r.savedAt || Date.now();
				t[e] = Va({
					...r,
					id: e,
					name: n,
					createdAt: i,
					updatedAt: i
				});
			}
			for (let t of Object.keys(e)) delete e[t];
			Object.assign(e, t);
		}).then(({ draft: e }) => (this._migrated = !0, this._cache = e, e)).catch((t) => (console.error("VN: failed to migrate presets", t), globalThis.ui?.notifications?.error(game.i18n.localize("vn.dialog.libraryWriteError")), e)).finally(() => {
			this._migrationPromise = null;
		}), this._migrationPromise) : e;
	}
	static async getSorted() {
		let e = await this.getAll();
		return Object.values(e).sort((e, t) => (t.createdAt || t.savedAt || 0) - (e.createdAt || e.savedAt || 0));
	}
	static _currentSceneList(e = !0) {
		let t = canvas?.scene;
		return e && t ? [{
			id: t.id,
			name: t.name
		}] : [];
	}
	static _modVersion() {
		return game.modules.get("player-queue")?.version ?? "0.0.0";
	}
	static async save(e, t, n = !0, r = {}) {
		let i = foundry.utils.randomID(), a = Date.now(), o = t.toPayload(), s = this._currentSceneList(n), c = await this._sceneThumbnail(o.background), l = {
			...o,
			id: i,
			name: e,
			version: this._modVersion(),
			createdAt: a,
			updatedAt: a,
			scenes: s,
			folderId: r.folderId ?? null,
			...c ? { thumbnailData: c } : {}
		};
		return await V.mutate(this.SETTING_KEY, (e) => {
			e[i] = l;
		}), l;
	}
	static isSequence(e) {
		return e?.type === "sequence";
	}
	static _applyCover(e) {
		let t = e.steps?.[0] ?? {};
		e.background = t.background ?? null, e.thumbnailData = t.thumbnailData ?? null, e.leftIds = [...t.leftIds ?? []], e.centerIds = [...t.centerIds ?? []], e.rightIds = [...t.rightIds ?? []], e.portraitImages = { ...t.portraitImages ?? {} }, e.portraitNames = { ...t.portraitNames ?? {} };
	}
	static async makeStep(e, { generateThumbnail: t = !0 } = {}) {
		let n = zi(e);
		e.inheritActors === !0 && e.portraitNameplates == null && delete n.portraitNameplates;
		let r = e.thumbnailData || t && await this._sceneThumbnail(n.background);
		return {
			...n,
			id: foundry.utils.randomID(),
			autoAdvance: Math.max(0, Number(e.autoAdvance) || 0),
			...typeof e.transition == "string" && e.transition ? { transition: e.transition } : {},
			...e.inheritActors === !0 ? { inheritActors: !0 } : {},
			...typeof e.title == "string" && e.title.trim() ? { title: e.title.trim().slice(0, 80) } : {},
			...e.journalUuid ? { journalUuid: e.journalUuid } : {},
			...e.states?.length ? { states: structuredClone(e.states) } : {},
			...e.defaultStateId ? { defaultStateId: e.defaultStateId } : {},
			...e.baseStateName?.trim() ? { baseStateName: e.baseStateName.trim().slice(0, 80) } : {},
			...r ? { thumbnailData: r } : {}
		};
	}
	static async makeState(e, t, { generateThumbnail: n = !0 } = {}) {
		let r = zi(e), i = e.thumbnailData || n && await this._sceneThumbnail(r.background);
		return {
			...r,
			id: foundry.utils.randomID(),
			name: t.trim().slice(0, 80),
			...i ? { thumbnailData: i } : {}
		};
	}
	static SEQUENCE_OPTIONS = {
		captionStyle: kr,
		transition: (e) => Qt.includes(e),
		transitionSpeed: (e) => e in $t,
		preload: (e) => typeof e == "boolean"
	};
	static async setSequenceOptions(e, t) {
		let n = Object.fromEntries(Object.entries(t).filter(([e, t]) => this.SEQUENCE_OPTIONS[e]?.(t))), { result: r } = await V.editEntry(this.SETTING_KEY, e, (e) => this.isSequence(e) ? Object.entries(n).every(([t, n]) => e[t] === n) ? e : Object.assign(e, n, { updatedAt: Date.now() }) : V.SKIP);
		return r;
	}
	static async createSequence(e, t = !0, n = {}) {
		let r = foundry.utils.randomID(), i = Date.now(), a = Va({
			id: r,
			name: e,
			type: "sequence",
			steps: n.steps ?? [],
			version: this._modVersion(),
			createdAt: i,
			updatedAt: i,
			scenes: this._currentSceneList(t),
			folderId: n.folderId ?? null
		});
		return this._applyCover(a), await V.mutate(this.SETTING_KEY, (e) => {
			e[r] = a;
		}), a;
	}
	static async createFromScenes({ scenes: e, mode: t, name: n }, r) {
		let i = [], a = [], o = Date.now(), s = {
			folderId: r,
			version: this._modVersion(),
			createdAt: o,
			updatedAt: o
		}, c = Qi(), l = e.map((e) => Ea(e, c));
		for (let { id: e, name: n, payload: r } of l) {
			let o = await this._sceneThumbnail(r.background), c = {
				...r,
				...o ? { thumbnailData: o } : {}
			};
			t !== "sequence" && i.push({
				...c,
				...s,
				id: foundry.utils.randomID(),
				name: n,
				scenes: [{
					id: e,
					name: n
				}]
			}), t !== "separate" && a.push({
				...structuredClone(c),
				id: foundry.utils.randomID(),
				title: n,
				autoAdvance: 0
			});
		}
		if (a.length) {
			let e = {
				...s,
				id: foundry.utils.randomID(),
				name: n,
				type: "sequence",
				steps: a,
				scenes: []
			};
			this._applyCover(e), i.unshift(e);
		}
		return await V.mutate(this.SETTING_KEY, (e) => {
			for (let t of i) e[t.id] = t;
		}), {
			created: i,
			limited: l.filter((e) => e.limited).length
		};
	}
	static async setSteps(e, t, n = null) {
		let { result: r } = await V.editEntry(this.SETTING_KEY, e, (e) => !this.isSequence(e) || n && JSON.stringify(e.steps) !== JSON.stringify(n) ? V.SKIP : (Object.assign(e, Va({ steps: t }), {
			version: this._modVersion(),
			updatedAt: Date.now()
		}), this._applyCover(e), e));
		return r;
	}
	static async setSceneStates(e, t, n, r) {
		let { result: i } = await V.editEntry(this.SETTING_KEY, e, (e) => {
			let i = t ? e.steps?.find((e) => e.id === t) : e;
			return !i || t && !this.isSequence(e) ? V.SKIP : (i.states = n, r && n.some((e) => e.id === r) ? i.defaultStateId = r : delete i.defaultStateId, e.updatedAt = Date.now(), e);
		});
		return i;
	}
	static async renameSceneState(e, t, n, r) {
		let i = r.trim().slice(0, 80), { result: a } = await V.editEntry(this.SETTING_KEY, e, (e) => {
			let r = t ? e.steps?.find((e) => e.id === t) : e;
			if (!r || t && !this.isSequence(e)) return V.SKIP;
			if (!n) i ? r.baseStateName = i : delete r.baseStateName;
			else {
				let e = r.states?.find((e) => e.id === n);
				if (!e || !i) return V.SKIP;
				e.name = i;
			}
			return e.updatedAt = Date.now(), e;
		});
		return a;
	}
	static async saveSceneState(e, t, n) {
		let r = await this.load(e), i = t ? r?.steps?.find((e) => e.id === t) : r;
		if (!r || !i) return null;
		let a = [...i.states ?? []], o = a.findIndex((e) => e.id === n.id);
		return o < 0 ? a.push(n) : a[o] = n, this.setSceneStates(e, t, a, i.defaultStateId);
	}
	static async _patch(e, t) {
		let { draft: n, skipped: r } = await V.editEntry(this.SETTING_KEY, e, t);
		return r ? null : this._sortedFrom(n);
	}
	static setScenes(e, t) {
		let n = t.filter((e) => e && (e.id || e.name)).map((e) => ({
			id: e.id ?? null,
			name: String(e.name ?? "")
		}));
		return this._patch(e, (e) => {
			delete e.sceneId, delete e.sceneName, Object.assign(e, {
				scenes: n,
				updatedAt: Date.now()
			});
		});
	}
	static async organize(e, t, n) {
		let r = Date.now();
		await V.mutate(this.SETTING_KEY, (i) => {
			for (let a of e) {
				if (!Object.hasOwn(i, a)) continue;
				let e = i[a];
				t !== void 0 && (e.folderId = t), n.length && (e.tags = [.../* @__PURE__ */ new Set([...e.tags ?? [], ...n])]), e.updatedAt = r;
			}
		});
	}
	static async deleteGroup(e, t = null) {
		let n = e || "", { result: r } = await V.mutate(this.SETTING_KEY, (e) => {
			let r = {
				deleted: 0,
				unlinked: 0
			};
			for (let i of Object.keys(e)) {
				if (t && (!t.has(i) || t.get(i) !== JSON.stringify(Aa(e[i])))) continue;
				let a = Aa(e[i]);
				if (!(n ? !a.includes(n) : a.length)) {
					if (a.length > 1) {
						let t = ka(e[i]).filter((e) => String(e.name ?? "").trim() !== n);
						delete e[i].sceneId, delete e[i].sceneName, Object.assign(e[i], {
							scenes: t,
							updatedAt: Date.now()
						}), r.unlinked++;
					} else delete e[i], r.deleted++;
				}
			}
			return r;
		});
		return r ?? {
			deleted: 0,
			unlinked: 0
		};
	}
	static async clearAll(e) {
		let { result: t } = await V.mutate(this.SETTING_KEY, (t) => {
			if (e !== void 0 && JSON.stringify(t) !== e) return !1;
			for (let e of Object.keys(t)) delete t[e];
			return !0;
		});
		return t;
	}
	static async _sceneThumbnail(e) {
		if (!e || e === "none") return null;
		try {
			return await this._makeThumbnail(e);
		} catch {
			return null;
		}
	}
	static _makeThumbnail(e, t = 240, n = 150) {
		return Oa.makeThumbnail(e, t, n);
	}
	static thumbnailDir() {
		return Oa.thumbnailDir();
	}
	static _makeIcon(e, t = 128) {
		return Oa.makeIcon(e, t);
	}
	static async load(e) {
		return (await this.getAll())[e] ?? null;
	}
	static _sortedFrom(e) {
		return Object.values(e).sort((e, t) => (t.createdAt || t.savedAt || 0) - (e.createdAt || e.savedAt || 0));
	}
	static rename(e, t) {
		return this._patch(e, (e) => {
			e.name !== t && Object.assign(e, {
				name: t,
				updatedAt: Date.now()
			});
		});
	}
	static async setJournal(e, t, n) {
		let { result: r } = await V.editEntry(this.SETTING_KEY, e, (e) => {
			let r = t ? e.steps?.find((e) => e.id === t) : e;
			return r ? (n ? r.journalUuid = n : delete r.journalUuid, e.updatedAt = Date.now(), e) : V.SKIP;
		});
		return r;
	}
	static setTags(e, t) {
		let n = t.map((e) => e.trim()).filter(Boolean);
		return this._patch(e, (e) => Object.assign(e, {
			tags: n,
			updatedAt: Date.now()
		}));
	}
	static async duplicate(e, t) {
		let { result: n } = await V.mutate(this.SETTING_KEY, (n) => {
			let r = n[e];
			if (!r) return V.SKIP;
			let i = Date.now(), a = {
				...structuredClone(r),
				id: foundry.utils.randomID(),
				name: t,
				createdAt: i,
				updatedAt: i
			};
			if (delete a.savedAt, Array.isArray(a.steps)) for (let e of a.steps) e.id = foundry.utils.randomID();
			return n[a.id] = a, a;
		});
		return n;
	}
	static setFolder(e, t) {
		return this._patch(e, (e) => Object.assign(e, {
			folderId: t || null,
			updatedAt: Date.now()
		}));
	}
	static async update(e, t) {
		let n = t.toPayload(), r = (await this.getAll())[e];
		if (!r || this.isSequence(r)) return null;
		let i = await this._sceneThumbnail(n.background);
		return this._patch(e, (e) => {
			if (this.isSequence(e)) return V.SKIP;
			let { id: t, name: r, createdAt: a, thumbnailData: o, folderId: s, tags: c, states: l, defaultStateId: u, baseStateName: d, journalUuid: f } = e, p = ka(e), m = i ?? (e.background === n.background ? o : null);
			for (let t of Object.keys(e)) Reflect.deleteProperty(e, t);
			Object.assign(e, {
				...n,
				id: t,
				name: r,
				version: this._modVersion(),
				createdAt: a,
				updatedAt: Date.now(),
				scenes: p,
				folderId: s ?? null,
				...c ? { tags: c } : {},
				...l?.length ? { states: l } : {},
				...u ? { defaultStateId: u } : {},
				...f ? { journalUuid: f } : {},
				...d ? { baseStateName: d } : {},
				...m ? { thumbnailData: m } : {}
			});
		});
	}
	static async regenerate(e = null) {
		let t = await this.getAll(), n = e ? e.filter((e) => t[e]) : Object.keys(t), r = /* @__PURE__ */ new Map();
		for (let e of n) {
			let n = Pa(t[e]), i = await this._regenerateEntry(n), a = /* @__PURE__ */ new Map();
			if (this.isSequence(n)) for (let e of n.steps ?? []) a.set(e.id, await this._regenerateEntry(e));
			r.set(e, {
				own: i,
				steps: a
			});
		}
		let i = this._modVersion(), { result: a } = await V.mutate(this.SETTING_KEY, (e) => {
			let t = 0;
			for (let [n, { own: a, steps: o }] of r) {
				if (!e[n]) continue;
				let r = this._applyRegenerated(Pa(e[n]), a);
				this.isSequence(r) && (r = {
					...r,
					steps: (r.steps ?? []).map((e) => o.has(e.id) ? this._applyRegenerated(e, o.get(e.id)) : e)
				}, this._applyCover(r)), e[n] = {
					...r,
					version: i,
					updatedAt: Date.now()
				}, t++;
			}
			return t;
		});
		return a ?? 0;
	}
	static _regenerateEntry(e) {
		return Oa.regenerateEntry(e, (e) => this._makeThumbnail(e));
	}
	static _applyRegenerated(e, t) {
		let n = {
			...e,
			portraitImages: {
				...e.portraitImages || {},
				...t.portraitImages
			},
			portraitNames: {
				...e.portraitNames || {},
				...t.portraitNames
			}
		};
		return t.thumbnailData && (e.background ?? null) === t.background && (n.thumbnailData = t.thumbnailData), n;
	}
	static async delete(e) {
		await V.mutate(this.SETTING_KEY, (t) => {
			if (!t[e]) return V.SKIP;
			delete t[e];
		});
	}
	static MAX_IMPORT_PRESETS = 5e3;
	static sanitizeImport(e, t = null) {
		let n = /* @__PURE__ */ new Set([
			"__proto__",
			"constructor",
			"prototype"
		]), r = Array.isArray(e) ? e : [], i = /* @__PURE__ */ new Set(), a = 0, o = 0, s = 0, c = [];
		for (let e of r) {
			if (!za(e)) {
				a++;
				continue;
			}
			if (c.length >= this.MAX_IMPORT_PRESETS) {
				s++;
				continue;
			}
			let t = typeof e.id == "string" && /^[A-Za-z0-9_-]{1,64}$/.test(e.id) && !n.has(e.id), r = typeof e.name == "string" && e.name.trim() ? e.name : "Preset", l = t ? e.id : foundry.utils.randomID();
			i.has(l) && o++, i.add(l), c.push(Va({
				...e,
				id: l,
				name: r
			}));
		}
		return t && Object.assign(t, {
			total: r.length,
			accepted: i.size,
			invalid: a,
			duplicates: o,
			excess: s
		}), c;
	}
	static async importMany(e, { overwrite: t = !1, overwriteIds: n = [], replace: r = !1, transform: i = null, expectedCollection: a } = {}) {
		let o = this.sanitizeImport(e);
		if (r && !o.length) throw Error("no valid presets in the data");
		let s = new Set(n), { result: c } = await V.mutate(this.SETTING_KEY, (e) => {
			if (r && a !== void 0 && JSON.stringify(e) !== a) throw Error(game.i18n.localize("vn.dialog.ioCollectionChanged"));
			if (r) for (let t of Object.keys(e)) delete e[t];
			let n = 0;
			for (let r of o) {
				if (Object.hasOwn(e, r.id) && !t && !s.has(r.id)) continue;
				let a = Pa(r);
				e[r.id] = i ? i(a) : a, n++;
			}
			return n || V.SKIP;
		});
		return c ?? 0;
	}
}, Ga = class {
	static SETTING_KEY = Ht;
	static _cache = null;
	static register() {
		for (let [e, t] of [
			[this.SETTING_KEY, {
				name: "VN Scene Folders",
				scope: "world",
				config: !1,
				type: Object,
				default: {},
				onChange: V.changed("folders", () => this.invalidateCache())
			}],
			["vnFolderFavorites", {
				name: "VN Folder Favorites",
				scope: "client",
				config: !1,
				type: Object,
				default: []
			}],
			["vnPresetsGroupMode", {
				name: "VN Presets Group Mode",
				scope: "client",
				config: !1,
				type: String,
				default: "scenes"
			}],
			["vnPresetsViewMode", {
				name: "VN Presets View Mode",
				scope: "client",
				config: !1,
				type: String,
				default: "list"
			}]
		]) try {
			game.settings.register(j, e, t);
		} catch {}
	}
	static invalidateCache() {
		this._cache = null;
	}
	static getAll() {
		if (this._cache !== null) return this._cache;
		try {
			this._cache = game.settings.get("player-queue", this.SETTING_KEY) || {};
		} catch {
			this._cache = {};
		}
		return this._cache;
	}
	static get(e) {
		return this.getAll()[e] ?? null;
	}
	static getChildren(e) {
		let t = e || null;
		return Object.values(this.getAll()).filter((e) => (e.parentId || null) === t);
	}
	static getPath(e) {
		if (!e) return [];
		let t = this.getAll(), n = [], r = /* @__PURE__ */ new Set(), i = t[e];
		for (; i && !r.has(i.id);) r.add(i.id), n.unshift(i), i = i.parentId ? t[i.parentId] : null;
		return n;
	}
	static async create(e, t = null) {
		let n = foundry.utils.randomID(), r = Date.now(), i = {
			id: n,
			name: e,
			parentId: t || null,
			createdAt: r,
			updatedAt: r
		};
		return await V.mutate(this.SETTING_KEY, (e) => {
			e[n] = i;
		}), i;
	}
	static async importTree(e) {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) if (typeof n?.id == "string" && n.id && typeof n.name == "string") {
			let { id: e, name: r, parentId: i } = n;
			t.set(e, {
				id: e,
				name: r,
				parentId: i
			});
		}
		let n = new Map([...t.keys()].map((e) => [e, /^[A-Za-z0-9_-]{1,64}$/.test(e) && !Object.hasOwn(Object.prototype, e) && e !== "prototype" ? e : foundry.utils.randomID()]));
		if (!n.size) return n;
		let r = Date.now();
		return await V.mutate(this.SETTING_KEY, (e) => {
			let i = new Map([...t].filter(([t]) => !Object.hasOwn(e, n.get(t))));
			if (!i.size) return V.SKIP;
			for (let t of i.keys()) {
				let a = [], o = t;
				for (; o !== null && i.has(o);) {
					let e = i.get(o);
					i.delete(o), a.push(e), o = e.parentId;
				}
				let s = o === null ? null : n.get(o) ?? o, c = typeof s == "string" && Object.hasOwn(e, s) ? s : null;
				for (let t of a.reverse()) {
					let i = n.get(t.id);
					e[i] = {
						id: i,
						name: t.name,
						parentId: c,
						createdAt: r,
						updatedAt: r
					}, c = i;
				}
			}
		}), n;
	}
	static async rename(e, t) {
		await V.mutate(this.SETTING_KEY, (n) => {
			if (!n[e]) return V.SKIP;
			n[e] = {
				...n[e],
				name: t,
				updatedAt: Date.now()
			};
		});
	}
	static async delete(e) {
		let { result: t } = await V.mutate(this.SETTING_KEY, (t) => t[e]?.parentId ?? null);
		await this._moveContents(e, t), await V.mutate(this.SETTING_KEY, (n) => {
			if (!Object.hasOwn(n, e)) return V.SKIP;
			if ((n[e].parentId ?? null) !== t) throw Error("Folder moved during deletion");
			for (let r of Object.values(n)) r.parentId === e && Object.assign(r, {
				parentId: t,
				updatedAt: Date.now()
			});
			delete n[e];
		});
		let n = this.getFavorites(), r = n.indexOf(e);
		if (r >= 0) {
			n.splice(r, 1);
			try {
				await game.settings.set(j, "vnFolderFavorites", n);
			} catch {}
		}
	}
	static _moveContents(e, t) {
		return V.mutate(Vt, (n) => {
			for (let r of Object.values(n)) r.folderId === e && Object.assign(r, {
				folderId: t,
				updatedAt: Date.now()
			});
		});
	}
	static async repairReferences() {
		if (!V.isHost) return;
		let e = game.settings.get(j, this.SETTING_KEY), t = game.settings.get(j, Vt);
		if (!e || !t) return;
		let n = (e, t) => e && !Object.hasOwn(t, e);
		Object.values(e).some((t) => n(t.parentId, e)) && await V.mutate(this.SETTING_KEY, (e) => {
			for (let t of Object.values(e)) n(t.parentId, e) && (t.parentId = null);
		}), Object.values(t).some((t) => n(t.folderId, e)) && await V.mutate(Vt, (e) => {
			if (!V.isHost) return V.SKIP;
			let t = game.settings.get(j, this.SETTING_KEY);
			for (let r of Object.values(e)) n(r.folderId, t) && (r.folderId = null);
		});
	}
	static async move(e, t) {
		await V.mutate(this.SETTING_KEY, (n) => {
			if (!n[e] || t && (!Object.hasOwn(n, t) || t === e || this._isDescendant(n, t, e))) return V.SKIP;
			n[e] = {
				...n[e],
				parentId: t || null,
				updatedAt: Date.now()
			};
		});
	}
	static _isDescendant(e, t, n) {
		let r = /* @__PURE__ */ new Set(), i = e[t];
		for (; i && !r.has(i.id);) {
			if (r.add(i.id), (i.parentId || null) === n) return !0;
			i = i.parentId ? e[i.parentId] : null;
		}
		return !1;
	}
	static getFavorites() {
		try {
			return [...game.settings.get("player-queue", "vnFolderFavorites") || []];
		} catch {
			return [];
		}
	}
	static async toggleFavorite(e) {
		let t = this.getFavorites(), n = t.indexOf(e);
		n >= 0 ? t.splice(n, 1) : t.push(e);
		try {
			await game.settings.set(j, "vnFolderFavorites", t);
		} catch {}
		return n < 0;
	}
}, Ka = 16 / 9, X = /* @__PURE__ */ new WeakMap(), qa = (e) => ({
	left: 0,
	top: 0,
	width: e.clientWidth,
	height: e.clientHeight
}), Ja = class {
	ratio = 0;
	base;
	box;
	observer;
	motion = new DOMMatrixReadOnly();
	root;
	source;
	frame;
	w = 0;
	h = 0;
	constructor(e, t, n) {
		this.root = e, this.source = t, this.frame = n, this.base = this.box = qa(e), this.observer = new ResizeObserver(() => this.layout()), this.observer.observe(e);
		let r = (t, n) => {
			t && n && X.get(e) === this && (this.ratio = t / n, this.layout());
		};
		if (ne(t)) {
			let n = e.querySelector("video.vn-bg-video"), i = n?.getAttribute("src") === t ? n : document.createElement("video");
			i.videoWidth ? this.ratio = i.videoWidth / i.videoHeight : (i.addEventListener("loadedmetadata", () => r(i.videoWidth, i.videoHeight), { once: !0 }), i !== n && (i.preload = "metadata", i.src = t));
		} else {
			let e = new Image();
			e.onload = () => r(e.naturalWidth, e.naturalHeight), e.src = t, e.naturalWidth && (this.ratio = e.naturalWidth / e.naturalHeight);
		}
	}
	layout() {
		let { root: e, frame: t, ratio: n } = this, r = e.clientWidth, i = e.clientHeight, a = r !== this.w || i !== this.h;
		if (this.w = r, this.h = i, !r || !i) return;
		if (!n) {
			this.base = this.box = qa(e);
			return;
		}
		let o = t.fit === "contain", s = o ? 0 : parseFloat(e.style.getPropertyValue("--vn-frame-overscan")) || 0, c = r + 2 * s, l = i + 2 * s, u = (o ? Math.min : Math.max)(c / n, l) * Math.min(1, n / Ka) * t.scale / 100, d = u * Ka, f = this.base;
		this.base = {
			width: d,
			height: u,
			left: (r - d) / 2 + c * t.x / 100,
			top: (i - u) / 2 + l * t.y / 100
		}, this.project(), (a || d !== f.width || u !== f.height || this.base.left !== f.left || this.base.top !== f.top) && e.dispatchEvent(new Event("vn-overlay-layout"));
	}
	project() {
		let { root: e, base: t, motion: n, frame: r } = this, i = r.scale / 100, a = t.width * n.a, o = t.height * n.a, s = t.left + (t.width - a) / 2 + n.e * i, c = t.top + (t.height - o) / 2 + n.f * i;
		this.box = {
			width: a,
			height: o,
			left: s,
			top: c
		};
		for (let t of e.querySelectorAll(".vn-overlays, .vn-light-marker")) this.place(t);
		for (let t of e.querySelectorAll("canvas.vn-light-pixi")) this.moveLight(t);
		e.dispatchEvent(new Event("vn-overlay-motion"));
	}
	place(e) {
		if (!this.w || !this.h || !this.ratio) return;
		let { width: t, height: n, left: r, top: i } = this.box;
		e.style.setProperty("--ov-left", r + "px"), e.style.setProperty("--ov-top", i + "px"), e.style.setProperty("--ov-sx", String(t / this.w)), e.style.setProperty("--ov-sy", String(n / this.h));
	}
	moveLight(e) {
		let { base: t, motion: n, frame: r } = this, i = r.scale / 100, a = t.left + t.width / 2 - (parseFloat(e.style.left) || 0) * this.w / 100, o = t.top + t.height / 2 - (parseFloat(e.style.top) || 0) * this.h / 100;
		e.style.transformOrigin = a + "px " + o + "px", e.style.transform = `translate(${n.e * i}px, ${n.f * i}px) scale(${n.a})`;
	}
};
function Ya(e, t, n) {
	let r = X.get(e);
	if (r && r.source !== t) {
		r.observer.disconnect(), X.delete(e), r = void 0;
		for (let t of e.querySelectorAll(".vn-overlays, .vn-light-marker")) for (let e of [
			"left",
			"top",
			"sx",
			"sy"
		]) t.style.removeProperty("--ov-" + e);
		for (let t of e.querySelectorAll("canvas.vn-light-pixi")) t.style.transform = t.style.transformOrigin = "";
		e.dispatchEvent(new Event("vn-overlay-layout")), e.dispatchEvent(new Event("vn-overlay-motion"));
	}
	t && t !== "none" && (r || (r = new Ja(e, t, n), X.set(e, r)), r.frame = n, r.motion = new DOMMatrixReadOnly(e.querySelector(".vn-bg-layer")?.style.transform || void 0), r.layout());
}
function Xa(e, t) {
	let n = X.get(e);
	n && (n.motion = new DOMMatrixReadOnly(t || void 0), n.ratio && n.w && n.h && n.project());
}
var Za = (e) => X.get(e)?.box ?? qa(e), Qa = (e, t) => X.get(e)?.place(t);
function $a(e, t) {
	let n = X.get(e);
	n?.ratio && n.w && n.h && n.moveLight(t);
}
function eo(e, t) {
	let n = X.get(e);
	if (!n?.ratio || !n.w || !n.h) return {
		lights: t,
		scale: 1
	};
	let { left: r, top: i, width: a, height: o } = n.base, s = a / n.w;
	return {
		scale: s,
		lights: t.map((e) => ({
			...e,
			x: (r * 100 + e.x * a) / n.w,
			y: (i * 100 + e.y * o) / n.h,
			width: e.width * s
		}))
	};
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/light-layer-pixi.ts
var to = [
	"id",
	"mode",
	"x",
	"y",
	"width",
	"rotation",
	"color",
	"intensity",
	"softness",
	"core",
	"flicker",
	"angle",
	"animation",
	"speed",
	"amount",
	"shade"
], no = class {
	#e = new AbortController();
	#t = null;
	#n = null;
	#r = null;
	#i = [];
	#a = [];
	#o = 1;
	#s = 1;
	#c = 0;
	#l;
	layer;
	kind;
	rank;
	slot = 0;
	overlay = null;
	canvas = null;
	dirty = !0;
	ready = Promise.resolve();
	static loadCode() {
		return Promise.all([import("./light-renderer-DS_s7MJP.js"), import("./light-layer-mesh-Jhg69P8H.js")]);
	}
	constructor(e, t, n = !1) {
		this.layer = e, this.kind = t, this.rank = 0, this.#l = n;
	}
	get signal() {
		return this.#e.signal;
	}
	get staged() {
		return this.#l;
	}
	get animated() {
		return this.#i.some(fe);
	}
	get diameter() {
		let [e] = this.#i;
		if (this.#i.length !== 1 || this.kind === "mix" && e.shade) return 1e400;
		let t = e.animation === "pulse" ? 1.25 : e.animation === "flame" ? 1.21 : 1;
		return e.width * t;
	}
	setDiameter(e) {
		this.#c !== e && (this.#c = e, this.dirty = !0);
	}
	reveal() {
		this.#l = !1, this.canvas?.classList.remove("vn-light-pixi--staged");
	}
	start(e, t, n, r) {
		this.overlay = e, this.update(t), this.ready = (async () => {
			let [{ LightLayerMesh: t }, i] = await Promise.all([import("./light-layer-mesh-Jhg69P8H.js"), n]);
			if (this.signal.aborted) return;
			let a = document.createElement("canvas");
			a.className = `vn-pixi-background vn-light-pixi vn-light-pixi--${this.layer} vn-light-pixi--${this.kind}${this.#l ? " vn-light-pixi--staged" : ""}`, a.setAttribute("aria-hidden", "true");
			let o = a.getContext("bitmaprenderer");
			if (!o) throw Error("Bitmap renderer unavailable for scene lights");
			this.#t = new t(), this.#n = i, this.#r = o, this.canvas = a, (e.querySelector(":scope > .vn-orbit-stage") ?? e).appendChild(a), this.resize(), r();
		})().catch((e) => this.fail(e));
	}
	update(e) {
		this.#i.length === e.length && e.every((e, t) => to.every((n) => e[n] === this.#i[t][n])) || (this.#i = e.map((e) => ({ ...e })), this.dirty = !0);
	}
	resize() {
		let { overlay: e, canvas: t } = this;
		if (!e || !t) return;
		let n = e.clientWidth, r = e.clientHeight, i = Math.min(window.devicePixelRatio, 1280 / Math.max(1, n, r)), a = Math.max(1, Math.round(n * i)), o = Math.max(1, Math.round(r * i));
		(this.#o !== a || this.#s !== o) && (this.#o = a, this.#s = o, this.dirty = !0);
	}
	#u(e, t) {
		let { lights: n, scale: r } = eo(e, this.#i), [i] = n, a = this.#o, o = this.#s, s = Math.ceil(a * this.#c / 100 * r) + 4, c = Math.min(a, s), l = Math.min(o, s), u = Math.max(0, Math.min(a - c, Math.round(i.x * a / 100 - c / 2))), d = Math.max(0, Math.min(o - l, Math.round(i.y * o / 100 - l / 2)));
		t.width !== c && (t.width = c), t.height !== l && (t.height = l), t.style.left = u * 100 / a + "%", t.style.top = d * 100 / o + "%", t.style.width = c * 100 / a + "%", t.style.height = l * 100 / o + "%", $a(e, t), this.#a = c === a && l === o ? n : [{
			...i,
			x: (i.x * a - u * 100) / c,
			y: (i.y * o - d * 100) / l,
			width: i.width * a / c
		}];
	}
	draw(e) {
		let { overlay: t, canvas: n } = this;
		return !this.#t || !this.#n || !this.#r || !t || !n || !n.width || !n.height || t.classList.contains("minimized") ? !1 : (this.dirty && this.#u(t, n), this.#n.render(this.#t, this.#r, n.width, n.height, this.#a, e, this.kind), this.dirty = !1, !0);
	}
	stop() {
		this.signal.aborted || (this.#e.abort(), this.#t?.destroy(), this.#t = this.#n = this.#r = null, this.canvas?.remove(), this.canvas = this.overlay = null);
	}
	fail(e) {
		this.signal.aborted || (console.error(`VN: Pixi ${this.layer} ${this.kind} lights failed`, e), this.stop());
	}
};
// scripts/visual-dialog/visual-effects/atmosphere/systems/light-system.ts
function ro(e, t) {
	let n = e.filter((e) => e.mode !== "dark"), r = n.find((e) => e.shade > 0), i = [], a = 0;
	for (let n of e) {
		for (; a < t.length && t[a] <= (n.order ?? 0);) a++;
		n === r && n.mode !== "mix" && !i.some((e) => e.mode === "mix") && i.push({
			mode: "mix",
			slot: a,
			lights: []
		});
		let e = i.at(-1);
		(e?.mode !== n.mode || e.slot !== a) && i.push({
			mode: n.mode,
			slot: a,
			lights: []
		}), i.at(-1).lights.push(n);
	}
	if (r) {
		let e = i.find((e) => e.mode === "mix");
		e.lights = n.map((t) => e.lights.includes(t) ? t : {
			...t,
			mode: "add"
		});
		for (let t of i) t.mode === "mix" && t !== e && (t.lights = t.lights.map((e) => ({
			...e,
			shade: 0
		})));
	}
	return i;
}
var io = !1, ao = class {
	#e = /* @__PURE__ */ new Map();
	#t = null;
	#n = null;
	#r = null;
	#i = null;
	#a = null;
	#o = null;
	#s = 0;
	#c = performance.now();
	#l = 0;
	static warm() {
		return io ? null : no.loadCode().then(() => {
			io = !0;
		});
	}
	ready() {
		return Promise.all([...this.#e.values()].map((e) => e.ready));
	}
	#u(e, t) {
		let n = /* @__PURE__ */ new Map();
		for (let r of pe) {
			let i = e.filter((e) => e.layer === r && e.visible !== !1), a = {
				add: 0,
				dark: 0,
				mix: 0
			};
			ro(i, t(r)).forEach((e, t) => {
				n.set(`${r}:${e.mode}:${a[e.mode]++}`, {
					...e,
					layer: r,
					rank: t
				});
			});
		}
		return n;
	}
	apply(e, t) {
		let n = this.#u(t, (t) => [...e.querySelectorAll(`.vn-overlays[data-layer="${t}"] > .vn-overlay-item:not(.vn-overlay-out)`)].map((e) => Number(e.dataset.order)));
		if (!n.size) this.destroy();
		else {
			this.#p(e);
			for (let [t, r] of this.#e) (!n.has(t) || r.overlay !== e || r.signal.aborted) && (r.stop(), this.#e.delete(t));
			for (let [t, { layer: r, mode: i, lights: a, rank: o, slot: s }] of n) {
				let n = this.#e.get(t);
				n ? (n.rank = o, n.slot = s, n.reveal(), n.update(a)) : this.#d(t, e, r, i, a, o, s, !1);
			}
			this.#b(), this.#_();
		}
	}
	stage(e, t, n) {
		let r = i(n), a = this.#u(t, (e) => r.filter((t) => t.layer === e).map((e) => e.order ?? 0));
		if (!a.size) return null;
		this.#p(e);
		let o = [];
		for (let [t, { layer: n, mode: r, lights: i, rank: s, slot: c }] of a) {
			let a = this.#e.get(t);
			(!a || a.overlay !== e || a.signal.aborted) && (a?.stop(), o.push(this.#d(t, e, n, r, i, s, c, !0).ready));
		}
		return this.#_(), o.length ? Promise.all(o).then(() => {}) : null;
	}
	#d(e, t, n, r, i, a, o, s) {
		let c = new no(n, r, s);
		return c.rank = a, c.slot = o, this.#e.set(e, c), c.start(t, i, this.#f(), () => {
			this.#b(), this.#_();
		}), c.ready.then(() => {
			c.signal.aborted && this.#e.get(e) === c && this.#e.delete(e), this.#_();
		}), c;
	}
	#f() {
		if (this.#t) return this.#t;
		let e = import("./light-renderer-DS_s7MJP.js").then(({ LightRenderer: t }) => t.create(() => {
			this.#t === e && (console.error("VN: Pixi scene lights WebGL context lost"), this.destroy());
		}));
		return this.#t = e, e.catch(() => {
			this.#t === e && (this.#t = null);
		}), e;
	}
	#p(e) {
		this.#n === e && this.#a || (this.#m(), this.#n = e, this.#a = matchMedia("(prefers-reduced-motion: reduce)"), this.#a.addEventListener("change", this.#h), document.addEventListener("visibilitychange", this.#h), this.#i = new MutationObserver(this.#_), this.#i.observe(e, {
			attributes: !0,
			attributeFilter: ["class"]
		}), this.#r = new ResizeObserver(() => {
			for (let e of this.#e.values()) e.resize();
			this.#_();
		}), this.#r.observe(e), e.addEventListener("vn-overlay-layout", this.#h));
	}
	#m() {
		this.#n?.removeEventListener("vn-overlay-layout", this.#h), this.#r?.disconnect(), this.#r = null, this.#i?.disconnect(), this.#i = null, this.#a?.removeEventListener("change", this.#h), this.#a = null, document.removeEventListener("visibilitychange", this.#h);
	}
	#h = () => {
		for (let e of this.#e.values()) e.dirty = !0;
		this.#_();
	};
	#g(e) {
		try {
			e.draw(this.#a?.matches ? 0 : this.#l);
		} catch (t) {
			for (let [t, n] of this.#e) if (n === e) {
				this.#e.delete(t);
				break;
			}
			e.fail(t);
		}
	}
	#_ = () => {
		let e = 0;
		for (let t of this.#e.values()) t.animated && !t.signal.aborted && (e = Math.max(e, t.diameter));
		for (let [t, n] of this.#e) n.signal.aborted ? this.#e.delete(t) : (n.setDiameter(n.animated ? e : n.diameter), n.dirty && this.#g(n));
		this.#e.size ? this.#v() : this.#x();
	};
	#v() {
		let e = !this.#a?.matches && !document.hidden && !this.#n?.classList.contains("minimized") && [...this.#e.values()].some((e) => e.animated && e.canvas && !e.signal.aborted);
		e && this.#o === null ? this.#o = requestAnimationFrame(this.#y) : !e && this.#o !== null && (cancelAnimationFrame(this.#o), this.#o = null);
	}
	#y = (e) => {
		if (this.#o = null, e - this.#s >= 32.333333333333336) {
			this.#s = e, this.#l = (e - this.#c) / 1e3;
			for (let e of this.#e.values()) e.animated && this.#g(e);
		}
		this.#v();
	};
	#b() {
		for (let e of pe) {
			let t = [...this.#e.values()].filter((t) => t.layer === e && !t.staged && t.canvas?.isConnected).sort((e, t) => t.rank - e.rank), n = t[0]?.overlay?.querySelector(`.vn-overlays[data-layer="${e}"]`);
			if (!n) continue;
			let r = n.querySelectorAll(".vn-overlay-item:not(.vn-overlay-out)"), i;
			for (let e of t) {
				let t = e.canvas, a = i?.slot === e.slot ? i.canvas : r[e.slot] ?? null;
				(t.parentNode !== n || t.nextElementSibling !== a) && n.insertBefore(t, a), i = e;
			}
		}
	}
	#x() {
		this.#o !== null && cancelAnimationFrame(this.#o), this.#o = null;
		let e = this.#t;
		this.#t = null, e?.then((e) => e.destroy(), () => {});
	}
	destroy() {
		this.#m(), this.#n = null;
		for (let e of this.#e.values()) e.stop();
		this.#e.clear(), this.#x();
	}
}, oo = {
	dawn: [25, 90],
	sunset: [96, 60],
	moonlight: [70, 10],
	windowlight: [6, 2],
	divine: [50, -10],
	"divine:cathedral": [22, 0],
	"sacred:lunar": [78, 7],
	flashlight: [50, 0]
}, so = [
	"--vn-flashlight-x",
	"--vn-flashlight-y",
	"--vn-flashlight-direction"
], co = (e) => Object.hasOwn(oo, e) ? oo[e] : void 0;
function lo(e) {
	return !!co(Tt(e ?? "none"));
}
function uo(e, t) {
	let n = t * Math.PI / 180, r = e[0] - 50, i = e[1] - 50, a = r * Math.cos(n) - i * Math.sin(n), o = r * Math.sin(n) + i * Math.cos(n), s = Math.max(Math.abs(r), Math.abs(i)) / (Math.max(Math.abs(a), Math.abs(o)) || 1);
	return {
		x: 50 + a * s,
		y: 50 + o * s,
		turn: t,
		c: Math.cos(n),
		s: Math.sin(n)
	};
}
function fo(e, t) {
	let n = wt(e), { label: r, hint: i } = po(t);
	return `<div class="vn-visual-angle-control" title="${i}"${lo(t) ? "" : " hidden"}>
        <label><i class="fas fa-compass" aria-hidden="true"></i><span class="vn-visual-angle-label">${r}</span>
            <input class="vn-visual-angle" type="range" min="0" max="360" step="0.1" value="${n}">
            <output class="vn-visual-angle-value">${n}°</output></label>
        <button type="button" class="vn-visual-angle-reset" title="${game.i18n.localize("vn.atmosphere.visualAngleReset")}" aria-label="${game.i18n.localize("vn.atmosphere.visualAngleReset")}"><i class="fas fa-rotate-left"></i></button>
    </div>`;
}
function po(e) {
	return Tt(e ?? "none") === "flashlight" ? {
		label: game.i18n.localize("vn.atmosphere.flashlightSource"),
		hint: game.i18n.localize("vn.atmosphere.flashlightSourceHint")
	} : {
		label: game.i18n.localize("vn.atmosphere.visualAngle"),
		hint: game.i18n.localize("vn.atmosphere.visualAngleHint")
	};
}
function mo(e, t) {
	let n = e.querySelector(".vn-visual-angle-control");
	if (!n || (n.hidden = !lo(t), n.hidden)) return;
	let { label: r, hint: i } = po(t);
	n.querySelector(".vn-visual-angle-label").textContent = r, n.title = i;
}
var ho = class {
	_entries = [];
	_source;
	_overlay;
	_effect;
	_angle = 0;
	_resize;
	set(e, t, n) {
		let r = Tt(t ?? "none");
		if ((this._overlay !== e || this._effect !== r) && (this.destroy(), this._overlay = e, this._effect = r), this._angle = wt(n) % 360, this._source = co(r), !e || !this._source || !this._angle && r !== "flashlight") this._clear();
		else {
			if (r !== "flashlight" && !this._entries.length) {
				let [t] = r.split(":");
				_e(e, () => {
					for (let n of e.querySelectorAll(".vn-fx-tint, .vn-fx-rays, .vn-fx-edges, .vn-ambient-light, .vn-vignette, .vn-fx-bloom")) {
						let e = getComputedStyle(n), r = {
							el: n,
							original: [
								"--vn-fx-angled-background",
								"mask-image",
								"-webkit-mask-image",
								"transform-origin",
								"--vn-window-transform"
							].map((e) => [
								e,
								n.style.getPropertyValue(e),
								n.style.getPropertyPriority(e)
							]),
							background: e.backgroundImage,
							mask: e.maskImage,
							conic: t === "divine" && /conic-gradient/.test(e.backgroundImage)
						};
						t === "windowlight" && n.classList.contains("vn-fx-rays") && (r.window = {}), this._entries.push(r);
					}
				});
			}
			this._resize || (this._resize = new ResizeObserver(() => this._apply()), this._resize.observe(e)), this._apply();
		}
	}
	_gradient(e, t, n, r) {
		let { c: i, s: a, turn: o } = r, s = {
			"to top": 0,
			"to right": 90,
			"to bottom": 180,
			"to left": 270
		};
		return e.replace(/at\s+(-?[\d.]+)%\s+(-?[\d.]+)%/g, (e, o, s) => {
			let c = Number(o) - this._source[0], l = Number(s) - this._source[1];
			return `at ${(r.x + c * i - l * n / t * a).toFixed(4)}% ${(r.y + c * t / n * a + l * i).toFixed(4)}%`;
		}).replace(/(conic-gradient\(from\s+)(-?[\d.]+)deg/g, (e, t, n) => `${t}${Number(n) + o}deg`).replace(/conic-gradient\((?=at\s)/g, `conic-gradient(from ${o}deg `).replace(/((?:repeating-)?linear-gradient\()([^,]+),/g, (e, t, n) => {
			let r = n.trim(), i = r in s ? s[r] : /^-?[\d.]+deg$/.test(r) ? parseFloat(r) : null;
			return i === null ? e : `${t}${i + o}deg,`;
		});
	}
	_apply() {
		if (!this._overlay?.isConnected || !this._source) return;
		let e = uo(this._source, this._angle);
		if (this._effect === "flashlight") this._aimFlashlight(e);
		else for (let t of this._entries) {
			let { el: n, background: r, mask: i } = t, a = n.offsetWidth, o = n.offsetHeight;
			if (a && o) {
				if (r !== "none" && (n.style.setProperty("--vn-fx-angled-background", this._gradient(r, a, o, e)), n.classList.add("vn-fx-angle-paint")), t.conic && (n.style.transformOrigin = `${e.x}% ${e.y}%`), i && i !== "none") {
					let t = this._gradient(i, a, o, e);
					n.style.setProperty("mask-image", t, "important"), n.style.setProperty("-webkit-mask-image", t, "important");
				}
				if (t.window) {
					if (!t.window.matrix) {
						let e = getComputedStyle(n.querySelector(":scope > .vn-fx-before"));
						t.window.matrix = new DOMMatrix(e.transform), t.window.x = parseFloat(e.left) / a, t.window.y = parseFloat(e.top) / o;
					}
					let r = a * (this._source[0] / 100 - t.window.x), i = o * (this._source[1] / 100 - t.window.y), s = a * (e.x / 100 - t.window.x), c = o * (e.y / 100 - t.window.y), l = new DOMMatrix().translate(s, c).rotate(e.turn).translate(-r, -i).multiply(t.window.matrix);
					n.style.setProperty("--vn-window-transform", l.toString());
				}
			}
		}
	}
	_aimFlashlight({ x: e, y: t }) {
		let { offsetWidth: n, offsetHeight: r, style: i } = this._overlay;
		if (!n || !r) return;
		let a = Math.atan2((50 - e) * n, (t - 50) * r) * 180 / Math.PI;
		i.setProperty("--vn-flashlight-x", `${e.toFixed(4)}%`), i.setProperty("--vn-flashlight-y", `${t.toFixed(4)}%`), i.setProperty("--vn-flashlight-direction", `${a.toFixed(4)}deg`);
	}
	_clear() {
		if (this._resize?.disconnect(), this._resize = null, this._effect === "flashlight") for (let e of so) this._overlay?.style.removeProperty(e);
		for (let { el: e, original: t } of this._entries) {
			e.classList.remove("vn-fx-angle-paint");
			for (let [n, r, i] of t) r ? e.style.setProperty(n, r, i) : e.style.removeProperty(n);
		}
		this._entries = [];
	}
	destroy() {
		this._clear(), this._overlay = null, this._effect = null;
	}
};
// scripts/visual-dialog/media/vn-audio-program.ts
function go(e, t) {
	let n = zr(e), r = n.indexOf(t ?? ""), i = Math.floor(Math.random() * 4294967296);
	if (e.mode !== "random" || n.length < 2 || r < 0) return i;
	let a = Math.floor(Math.random() * (n.length - 1));
	return Math.floor(i / n.length) * n.length + a + Number(a >= r);
}
var _o = class {
	track;
	level;
	paused = !1;
	failed = !1;
	active = /* @__PURE__ */ new Set();
	timer;
	remaining = 0;
	deadline = 0;
	index = -1;
	unavailable = /* @__PURE__ */ new Set();
	stopped = !1;
	previous;
	seed;
	changed;
	finish;
	attenuation = 1;
	constructor(e, t, n, r) {
		this.track = e, this.level = Wr(e), this.seed = t >>> 0, this.changed = n, this.finish = r;
	}
	get current() {
		return this.active.values().next().value;
	}
	get voices() {
		return this.active;
	}
	get sound() {
		return this.current?.sound;
	}
	get offset() {
		return this.current?.offset ?? 0;
	}
	get position() {
		return this.current?.position ?? 0;
	}
	get duration() {
		return this.current?.duration ?? 0;
	}
	get waiting() {
		return this.timer !== void 0 || this.remaining > 0;
	}
	get secondsLeft() {
		return Math.ceil((this.paused ? this.remaining : Math.max(0, this.deadline - performance.now())) / 1e3);
	}
	get loaded() {
		return this.waiting || !!this.current?.loaded;
	}
	get duck() {
		return !this.paused && this.level && [...this.active].some((e) => e.loaded && e.sound?.playing && this.clipVolume(e.track.uuid) > 0) ? this.track.duck ?? 0 : 0;
	}
	random() {
		return this.seed = Math.imul(this.seed, 1664525) + 0x3c6ef35f >>> 0, this.seed / 4294967296;
	}
	start() {
		this.schedule((this.track.delay ?? 0) * 1e3);
	}
	schedule(e) {
		if (this.remaining = e, !e) return this.advance();
		this.paused || (this.deadline = performance.now() + e, this.timer = globalThis.setTimeout(() => {
			this.timer = void 0, this.remaining = 0, this.advance();
		}, e)), this.changed();
	}
	advance() {
		let { mode: e, loop: t, gap: n, gapMax: r, channel: i } = this.track;
		if (this.stopped) return;
		let a = zr(this.track).filter((e) => !this.unavailable.has(e)), o = a.length;
		if (!o) return this.failed = !0, this.finish();
		if (e === "random" && o > 1) {
			let e = a.indexOf(this.previous ?? "");
			this.index = e < 0 ? this.seed % o : (e + 1 + Math.floor(this.random() * (o - 1))) % o;
		} else this.index = (this.index + 1) % o;
		let s = e === "together" ? a : [a[this.index]], c = t && o === 1 && !n && !r, l = s.map(() => new Jr());
		this.active = new Set(l);
		let u = l.length, d, f = new Promise((e) => {
			d = e;
		});
		l.forEach((l, p) => {
			let m = !1, h = () => (!m && --u === 0 && d(), m = !0, f), g = s[p];
			l.play({
				uuid: g,
				channel: i,
				loop: c,
				volume: this.gain(g)
			}, () => {
				if (h(), !this.active.delete(l)) return;
				if (l.failed ? this.unavailable.add(g) : this.previous = g, this.active.size) {
					this.current?.track && this.changed();
					return;
				}
				let i = e === "random" || e === "together" || this.index === o - 1, s = a.every((e) => this.unavailable.has(e));
				if (s || l.failed && e !== "together") {
					if (s || !t && e !== "random" && i) return this.failed = s, this.finish();
					this.index--, queueMicrotask(() => this.advance());
					return;
				}
				if (!t && i) return this.finish();
				let c = n ?? 0, u = c + this.random() * Math.max(0, (r ?? c) - c);
				this.schedule(u * 1e3);
			}, s.length > 1 ? h : void 0).then(() => {
				this.active.has(l) && this.changed();
			});
		}), this.changed();
	}
	clipVolume(e) {
		return (this.track.clipVolumes?.[zr(this.track).indexOf(e)] ?? 100) / 100;
	}
	gain(e) {
		return this.level * this.clipVolume(e) * ((this.track.channel ?? Kr(e)) === "music" ? this.attenuation : 1);
	}
	setVolume(e, t = this.attenuation) {
		this.level = e;
		let n = t === this.attenuation ? 0 : t < this.attenuation ? .08 : .35;
		this.attenuation = t;
		for (let e of this.active) e.track && e.setVolume(this.gain(e.track.uuid), n);
	}
	transport(e, t) {
		if (this.paused = t, this.waiting) {
			t && this.timer !== void 0 ? (this.remaining = Math.max(1, this.deadline - performance.now()), clearTimeout(this.timer), this.timer = void 0) : !t && this.timer === void 0 && this.schedule(this.remaining), this.changed();
			return;
		}
		let n = Promise.all([...this.active].map((n) => n.transport(e, t)));
		return this.changed(), n.then(this.changed);
	}
	stop() {
		this.stopped = !0, clearTimeout(this.timer), this.timer = void 0, this.remaining = 0;
		let e = [...this.active];
		this.active.clear();
		for (let t of e) t.stop();
	}
}, vo = {
	particle: /* @__PURE__ */ "particles.particles:settle.particles:stars.particles:motes.particles:cosmic.snow.snow:heavy.snow:flurry.snow:dust.snow:flakes.snow:blizzard.snow:crystals.rain.rain:downpour.rain:drizzle.rain:slanted.embers.embers:bonfire.embers:smolder.fireflies.sparks.sparks:fountain.sparks:falling.sparks:electric.animals.insects.insects:mosquitoes.insects:flies.bubbles.bubbles:champagne.bubbles:boil.bubbles:abyss.ash.ash:heavy.ash:big.sakura.sand_grains.sand_grains:ground.bokeh.bokeh:cool.bokeh:neon.bokeh:dream.bokeh:ether.hail.leaves.leaves:gale.clover.clover:magic.fluff.smoke.smoke:steam.divine_motes.divine_motes:rise.divine_motes:twinkle.eldritch_spores.glass_dust.apocalypse_debris.void_shards.confetti.confetti:pieces.confetti:ribbon.ghosts.ghosts:vortex_center.feathers.feathers:black.feathers:white.page_scraps.page_scraps:pages.page_scraps:parchment.cards.cards:custom.balloons.meteors.meteors:comets.weapons.weapons:arrows.weapons:spears.weapons:daggers.weapons:axes".split("."),
	visual: /* @__PURE__ */ "sky.sky:dawn.sky:sunset.sky:dusk.sky:overcast.sky:moonlight.firelight.firelight:torchlit.window_scene.window_scene:stained_glass.flashlight.fluorescent.forest.cave.storm.storm:distant.storm:gale.rain_glass.underwater.flood.eclipse.eclipse:sun.eclipse:phase.sandstorm.ice.ice:cold.ice:blizzard.ice:hoarfrost.fog.fog:light.fog:dense.fog:ground.heat.lens_flare.lens_flare:anamorphic.lens_flare:noon.earthquake.earthquake:constant.backlight.divine.divine:cathedral.divine:mist.sacred.sacred:lunar.dream.dream:nightmare.dream:doze.planes.planes:deep_ethereal.planes:astral.planes:shadow.planes:fey.mirror_world.heavenly_path.heavenly_path:portal.heavenly_path:ascension.darkness.darkness:corruption.darkness:shadow_intrigue.eldritch_depths.eldritch_depths:abyss.dark_sorcery.dark_sorcery:flame.dark_sorcery:circle.fire.fire:room.catastrophe.catastrophe:blood_moon.cosmic_horror.cosmic_horror:spiral.cosmic_horror:extinction.void_breach.void_breach:dark.void_breach:fissure.void_breach:planes.space_rupture.space_rupture:fracture.space_rupture:jade.glass_shatter.glass_shatter:shards.glass_shatter:background.gravity_collapse.warmth.warmth:carnival.drunk.drunk:tipsy.drunk:wasted.ghosts.ghosts:lights.ghosts:shadows.hologram.kaleidoscope.cubes.cubes:full.monochrome.noir.noir:blinds.noir:smoke.memory.memory:heavy.memory:faded.paper_map.neon.neon:club.neon:wet.vhs.vhs:night.vhs:chewed.old_tv.old_tv:mono.old_tv:weak.peephole.old_film.old_film:silent.old_film:damaged".split(".")
}, yo = {
	particle: {
		groups: xe,
		labels: Ce,
		icons: Te,
		variants: we
	},
	visual: {
		groups: ht,
		labels: _t,
		icons: vt,
		variants: yt
	}
}, Z = (e) => game.i18n.localize(e), Q = ge.cosmicEntity, bo = Object.entries(Q.choices).map(([e, t]) => ({
	id: e,
	label: t
}));
function xo(e) {
	return Object.hasOwn(Q.choices, e);
}
function So(e, t, n = "all") {
	let r = vo[e], i = r.indexOf(n === "all" ? t : t + ":" + n);
	if (i < 0) return "";
	let a = Math.ceil(r.length / 8), o = i % 8 * 100 / 7, s = Math.floor(i / 8) * 100 / (a - 1);
	return `<span aria-hidden="true" class="vn-effect-sample" style="background-image:url('modules/player-queue/assets/effects/${e}-preview.webp');background-size:800% ${a * 100}%;background-position:${o}% ${s}%"></span>`;
}
function Co(e, t, n = Q.initial) {
	let [r, i] = (t || "none").split(":"), a = Oo(e, t), o = Rn(), s = o ? So(e, r, i) : "";
	return r === Q.effect && xo(n) && (a += " · " + Z(Q.choices[n]), s = o ? wo(n) : ""), `<span class="vn-current-name">${O(a)}</span>${s}`;
}
function wo(e) {
	return `<span aria-hidden="true" class="vn-entity-thumb" style="background-image:url('modules/player-queue/assets/effects/entity/${e}.webp')"></span>`;
}
function To(e, t, n = Q.initial) {
	let r = e.querySelector("[data-variant-base=\"cosmic_entity\"]");
	if (!r) return;
	let i = t === Q.effect, a = xo(n) ? n : "eye", o = e.querySelector(".vn-effects-current[data-axis=\"visual\"]");
	i && o && (o.innerHTML = Co("visual", t, a));
	let s = r.querySelector(".vn-atmo-item-variant-tag");
	s.hidden = !i, s.textContent = i ? Z(Q.choices[a]) : "";
	for (let e of r.querySelectorAll(".vn-variant-option")) {
		let t = i && e.dataset.variant === a;
		e.classList.toggle("active", t), e.setAttribute("aria-pressed", String(t));
	}
}
function Eo(e, t, n) {
	let r = yo[e].variants[t]?.find(({ id: e }) => e === n);
	return r ? Z(r.label) : "";
}
function Do(e, t) {
	let n = e === "particle" ? "fa-snowflake" : "fa-wand-sparkles", { icons: r } = yo[e];
	return t !== "none" && Object.hasOwn(r, t) ? r[t] : n;
}
function Oo(e, t) {
	let [n, r = "all"] = (t || "none").split(":"), i = yo[e].labels[n];
	if (!i) return "";
	let a = Ae(Z(i)), o = Eo(e, n, r);
	return o && o !== a ? `${a} · ${o}` : a;
}
function ko(e, t, n = Q.initial) {
	let { groups: r, labels: i, icons: a, variants: o } = yo[e], s = Rn(), c = (t, n) => s ? So(e, t, n) : "", [l, u = "all"] = t.split(":");
	return r.map((t) => `<div class="vn-atmo-group-header">${O(Z(t.label))}</div>` + t.types.map((t) => {
		let r = O(Ae(Z(i[t]))), d = t === l;
		if (e === "visual" && t === Q.effect) {
			let e = d && xo(n) ? O(Z(Q.choices[n])) : "", i = bo.map(({ id: e, label: t }) => {
				let r = d && e === n;
				return `<button type="button" class="vn-variant-option${r ? " active" : ""}" data-variant="${e}" aria-pressed="${r}">
                        ${s ? wo(e) : ""}<span>${O(Z(t))}</span><i class="fas fa-check" aria-hidden="true"></i></button>`;
			}).join("");
			return `<div class="vn-atmo-item-group vn-entity-group" data-variant-axis="visual" data-variant-base="${t}">
                    <button type="button" class="vn-atmo-item vn-atmo-item-expandable${d ? " active" : ""}" data-visual="${t}" title="${r}" aria-expanded="false">
                        <i class="fas ${a[t]}"></i><span>${r}<small class="vn-atmo-item-variant-tag"${d ? "" : " hidden"}>${e}</small></span>
                        <i class="fas fa-chevron-down vn-atmo-item-caret"></i></button>
                    <div class="vn-variant-list" role="group" aria-label="${O(Z(Q.label))}" hidden>${i}</div></div>`;
		}
		let f = o[t], p = d ? u : "all", m = d && Eo(e, t, p), h = c(t, p) || `<i class="fas ${a[t]}"></i>`, g = m && O(m) !== r ? `<small class="vn-atmo-item-variant-tag">${O(m)}</small>` : "", _ = f ? "<i class=\"fas fa-chevron-down vn-atmo-item-caret\"></i>" : "", v = `<button type="button" class="vn-atmo-item${d ? " active" : ""}${f ? " vn-atmo-item-expandable" : ""}" data-${e}="${t}" title="${r}" ${f ? "aria-expanded=\"false\"" : `aria-pressed="${d}"`}>${h}<span class="vn-effect-name">${r}${g}</span>${_}</button>`;
		return f ? `<div class="vn-atmo-item-group" data-variant-axis="${e}" data-variant-base="${t}">${v}<div class="vn-variant-list" hidden>${f.map((e) => `<button type="button" class="vn-variant-option${d && e.id === p ? " active" : ""}" data-variant="${e.id}" aria-pressed="${d && e.id === p}">${c(t, e.id)}<span class="vn-effect-name">${O(Z(e.label))}</span><i class="fas fa-check"></i></button>`).join("")}</div></div>` : v;
	}).join("")).join("");
}
function Ao(e, t) {
	e.classList.toggle("vn-variant-open", t);
	let n = e.querySelector(".vn-variant-list");
	n && (n.hidden = !t), e.querySelector(".vn-atmo-item[aria-expanded]")?.setAttribute("aria-expanded", String(t));
}
function jo(e, t) {
	for (let n of t?.querySelectorAll(".vn-atmo-item-group.vn-variant-open") ?? []) n !== e && Ao(n, !1);
	Ao(e, !e.classList.contains("vn-variant-open")), e.matches(".vn-entity-group.vn-variant-open") && e.scrollIntoView({ block: "nearest" });
}
function Mo(e, t, n, r = "all") {
	for (let r of e.querySelectorAll(`.vn-atmo-item[data-${t}][aria-pressed]`)) r.setAttribute("aria-pressed", String(r.dataset[t] === n));
	for (let i of e.querySelectorAll(`.vn-atmo-item-group[data-variant-axis="${t}"]`)) {
		let e = i.dataset.variantBase, a = e === n ? r : "all";
		if (Ao(i, !1), e === Q.effect) continue;
		let o = i.querySelector(".vn-atmo-item");
		if (!o) continue;
		let s = o.querySelector(".vn-effect-sample");
		for (let t of i.querySelectorAll(".vn-variant-option")) {
			let r = e === n && t.dataset.variant === a;
			if (t.classList.toggle("active", r), t.setAttribute("aria-pressed", String(r)), s && t.dataset.variant === a) {
				let e = t.querySelector(".vn-effect-sample");
				e && (s.style.backgroundPosition = e.style.backgroundPosition);
			}
		}
		let c = e === n && Eo(t, e, a), l = o.querySelector(".vn-atmo-item-variant-tag");
		!c || o.getAttribute("title") === c ? l?.remove() : (l || (l = o.ownerDocument.createElement("small"), l.className = "vn-atmo-item-variant-tag", o.querySelector(".vn-effect-name").append(l)), l.textContent = c);
	}
}
// scripts/visual-dialog/effect-controls/vn-visual-choices.ts
var No = [
	"#000000",
	"#ffffff",
	"#f4bd72",
	"#d97565",
	"#ae83d9",
	"#639fe3",
	"#54b9ae",
	"#83af67"
];
function Po(e, t) {
	return `<div class="vn-ui-color">
        <label>${O(t)}<span class="vn-ui-custom">${e}<code></code></span></label>
        <div class="vn-ui-swatches" role="toolbar" aria-label="${O(t)}">
            ${No.map((e) => `<button type="button" data-swatch="${e}" style="--swatch:${e}"
                aria-label="${e}" title="${e}"><i class="fas fa-check" aria-hidden="true"></i></button>`).join("")}
        </div></div>`;
}
function Fo(e) {
	let t = e.closest(".vn-ui-color");
	if (!t) return;
	t.querySelector("code").textContent = e.value.toUpperCase();
	let n = t.querySelectorAll("[data-swatch]"), r = Array.from(n).find((t) => t.dataset.swatch === e.value);
	for (let e of n) e.setAttribute("aria-pressed", String(e === r)), e.tabIndex = e === (r ?? n[0]) ? 0 : -1;
}
function Io(e, t, n) {
	e.querySelectorAll(`${t} .vn-ui-color input`).forEach(Fo);
	let r = (e) => e.target.closest?.(`${t} button[data-swatch]`);
	e.addEventListener("click", (e) => {
		let t = r(e);
		if (!t) return;
		let n = t.closest(".vn-ui-color").querySelector("input");
		n.disabled || n.value === t.dataset.swatch || (n.value = t.dataset.swatch, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
	}, { signal: n }), e.addEventListener("keydown", (e) => {
		let t = e, n = r(t);
		if (!n || ![
			"ArrowLeft",
			"ArrowRight",
			"Home",
			"End"
		].includes(t.key)) return;
		t.preventDefault(), t.stopPropagation();
		let i = Array.from(n.parentElement.querySelectorAll("button")), a = t.key === "ArrowLeft" ? -1 : 1, o = t.key === "Home" ? 0 : t.key === "End" ? i.length - 1 : (i.indexOf(n) + a + i.length) % i.length;
		for (let e of i) e.tabIndex = e === i[o] ? 0 : -1;
		i[o].focus();
	}, {
		signal: n,
		capture: !0
	});
}
function Lo(e, t, n) {
	return `<label class="vn-ui-card">${e}<span>
        <i class="vn-ui-thumbnail" aria-hidden="true"><i class="fas ${O(n)}"></i></i>
        <strong>${O(t)}</strong><i class="fas fa-check" aria-hidden="true"></i>
    </span></label>`;
}
function Ro(e, t) {
	let n = t && t !== "none" && !ne(t) ? t : "";
	if (e.dataset.source === n || (e.dataset.source = n, e.querySelector("img")?.remove(), !n)) return;
	let r = new Image();
	r.alt = "", r.draggable = !1, r.onload = () => {
		e.dataset.source === n && !e.querySelector("img") && e.append(r);
	}, r.src = n;
}
// scripts/visual-dialog/scene/vn-frame-controls.ts
var zo = (e) => game.i18n.localize(e), $ = (e) => zo(`vn.frame.${e}`), Bo = 0, Vo = /* @__PURE__ */ new Set();
function Ho(e, t = "editor") {
	let n = se(e?.frame ?? {}), r = `vn-frame-fit-${++Bo}`, i = (e, t = "") => `<button type="button" class="vn-frame-restore ${t}"
        title="${$("resetValue")} · ${e}" aria-label="${$("resetValue")} · ${e}"><i class="fas fa-rotate-left"></i></button>`, a = (a) => {
		let o = `${r}-${a}`, s = `${t}-${a}`, c = !Vo.has(s), l = 0, u = (e, t, n) => (t && l++, `<div class="vn-frame-row"${t ? " data-changed" : ""}>${n}${i(e)}</div>`), d = Object.entries(ae[a]).map(([e, { min: t, max: i, choices: a, color: s, unit: c = "" }]) => {
			let l = n[e], d = l !== C[e], f = `data-frame-control="${e}"`;
			if (e === "fit" && a) return u($(e), d, `<div class="vn-ui-choice" role="radiogroup" aria-labelledby="${r}">
                    <span id="${r}">${$(e)}</span>
                    <div class="vn-ui-segments vn-ui-cards">${a.map((e) => Lo(`<input type="radio" name="${r}" ${f} value="${e}"${e === l ? " checked" : ""}>`, $(e), e === "cover" ? "fa-expand" : "fa-compress")).join("")}</div></div>`);
			if (s) return u($(e), d, Po(`<input class="vn-ui-field" ${f} type="color" value="${l}" aria-label="${$(e)}">`, $(e)));
			let p = `min="${t}" max="${i}" step="1" value="${l}"`, m = `${o}-${e}`, h = a ? `<select class="vn-ui-field" ${f}>${a.map((e) => `<option value="${e}"${e === l ? " selected" : ""}>${$(e)}</option>`).join("")}</select>` : `<span class="vn-frame-range"><input ${f} type="range" ${p} aria-labelledby="${m}">
                    <span class="vn-frame-value"><input type="number" data-frame-number ${p} aria-label="${$(e)} ${c}">
                    <span>${c}</span></span></span>`, g = a ? "label" : "div";
			return u($(e), d, `<${g} class="vn-frame-control"><span id="${m}">${$(e)}</span>${h}</${g}>`);
		}).join(""), f = a === "focus" ? Object.entries(ce).map(([t, n]) => {
			let r = e?.[t] !== !1;
			return u(zo(n), !r, `<label class="vn-frame-toggle vn-ui-switch"><span>${zo(n)}</span>
                <input type="checkbox" data-frame-toggle="${t}"${r ? " checked" : ""}></label>`);
		}).join("") : "";
		return `<section class="vn-frame-group" data-frame-group="${a}" data-memory="${s}">
            <div class="vn-frame-heading">
                <button type="button" class="vn-frame-disclosure" aria-expanded="${c}" aria-controls="${o}">
                    <i class="fas fa-chevron-down"></i>${$(a)}
                    <span class="vn-frame-count" title="${$("changed")}"${l ? "" : " hidden"}>${l}</span>
                </button>${i($(a), a === "framing" ? "vn-framing-reset" : "")}
            </div><div class="vn-frame-rows" id="${o}"${c ? "" : " hidden"}>${d}${f}</div></section>`;
	};
	return `<div class="vn-frame-form">${[["color", "focus"], ["framing", "camera"]].map((e) => `<div class="vn-frame-column">${e.map(a).join("")}</div>`).join("")}<div class="vn-frame-actions">
        <button type="button" class="vn-ui-button vn-frame-reset">${$("reset")}</button>
        </div></div>`;
}
function Uo(e, t) {
	let n = e.querySelector(".vn-frame-form");
	if (n) {
		n.style.setProperty("--vn-fit-ratio", String(innerWidth / innerHeight));
		for (let e of n.querySelectorAll(".vn-ui-thumbnail")) Ro(e, t);
	}
}
function Wo(e) {
	if (e instanceof HTMLInputElement && e.type === "color" && (Fo(e), e.dataset.frameControl === "matte" && e.closest(".vn-frame-form")?.style.setProperty("--vn-fit-matte", e.value)), e.type !== "range") return;
	let t = e.parentElement?.querySelector("[data-frame-number]");
	t && t !== document.activeElement && (t.value = e.value), e.style.setProperty("--vn-filled", `${100 * (e.valueAsNumber - Number(e.min)) / (Number(e.max) - Number(e.min))}%`);
}
function Go(e) {
	return e.type === "range" ? e.valueAsNumber : e.value;
}
var Ko = "[data-frame-control]:not([type=\"radio\"]:not(:checked)), [data-frame-toggle]";
function qo(e) {
	let t = 0;
	for (let n of e.querySelectorAll(Ko)) {
		let e = n.dataset.frameToggle ? !n.checked : Go(n) !== C[n.dataset.frameControl];
		n.closest(".vn-frame-row").toggleAttribute("data-changed", e), e && t++;
	}
	let n = e.querySelector(".vn-frame-count");
	n.hidden = !t, n.textContent = String(t);
}
function Jo(e) {
	let t = {};
	for (let n of e.querySelectorAll(Ko)) {
		let e = n.dataset.frameControl;
		e ? Object.assign(t.frame ??= {}, { [e]: C[e] }) : t[n.dataset.frameToggle] = !0;
	}
	return t;
}
function Yo(e, t, n) {
	let r = n ? "#vn-scene-overlay .vn-frame-form" : ".vn-frame-form";
	Io(e, r, t), e.querySelectorAll(`${r} input[type="range"], ${r} [data-frame-control="matte"]`).forEach(Wo);
	let i = (e) => e.closest(".vn-frame-range").querySelector("input[type=range]");
	e.addEventListener("keydown", (e) => {
		let t = e, n = t.target;
		n.matches?.("[data-frame-number]") && n.closest(r) && (t.stopPropagation(), (t.key === "Escape" || t.key === "Enter") && (t.preventDefault(), t.key === "Escape" && (n.value = i(n).value), n.blur()));
	}, {
		signal: t,
		capture: !0
	});
	for (let n of ["input", "change"]) e.addEventListener(n, (e) => {
		let t = e.target;
		if (t.closest?.(r)) {
			if (t.hasAttribute("data-frame-number")) {
				if (n !== "change") return;
				let e = i(t), r = e.value;
				Number.isFinite(t.valueAsNumber) && (e.value = t.value), t.value = e.value, r !== e.value && (e.dispatchEvent(new Event("input", { bubbles: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0 })));
			} else Wo(t), qo(t.closest("[data-frame-group]"));
		}
	}, { signal: t });
	e.addEventListener("click", (e) => {
		let t = e.target.closest?.(".vn-frame-disclosure, .vn-frame-restore, .vn-frame-reset"), i = t?.closest(r);
		if (!t || !i) return;
		let a = t.closest("[data-frame-group]");
		if (a && t.matches(".vn-frame-disclosure")) {
			let e = a.querySelector(".vn-frame-rows");
			e.hidden = !e.hidden, t.setAttribute("aria-expanded", String(!e.hidden)), e.hidden ? Vo.add(a.dataset.memory) : Vo.delete(a.dataset.memory);
			return;
		}
		let o = a ? Jo(t.closest(".vn-frame-row") ?? a) : bi;
		if (n) n(o);
		else {
			let e = Qo(i);
			Zo(i, {
				...e,
				...o,
				frame: {
					...e.frame,
					...o.frame
				}
			});
		}
	}, { signal: t });
}
function Xo(e) {
	let { frameControl: t } = e.dataset, n = { [t]: Go(e) };
	if (t === "tintColor") {
		let t = e.closest("[data-frame-group=\"color\"]").querySelector("[data-frame-control=\"tintStrength\"]");
		t.valueAsNumber === 0 && (t.value = "50"), Wo(t), qo(t.closest("[data-frame-group]")), n.tintStrength = t.valueAsNumber;
	}
	return n;
}
function Zo(e, t) {
	if (!e) return;
	let n = se(t.frame ?? {});
	for (let t of e.querySelectorAll("[data-frame-control]")) {
		let e = String(n[t.dataset.frameControl]);
		t instanceof HTMLInputElement && t.type === "radio" ? t.checked = t.value === e : (t.value = e, Wo(t));
	}
	for (let n of e.querySelectorAll("[data-frame-toggle]")) n.checked = t[n.dataset.frameToggle] !== !1;
	for (let t of e.querySelectorAll("[data-frame-group]")) qo(t);
}
function Qo(e) {
	return {
		frame: se(Object.fromEntries(Array.from(e.querySelectorAll("[data-frame-control]:not([type=\"radio\"]:not(:checked))"), (e) => [e.dataset.frameControl, Go(e)]))),
		...Object.fromEntries(Array.from(e.querySelectorAll("[data-frame-toggle]"), (e) => [e.dataset.frameToggle, e.checked]))
	};
}
// scripts/visual-dialog/effect-controls/vn-particle-settings-ui.ts
var $o = {
	particleIntensity: {
		label: "vn.bg.particleIntensity",
		icon: "fa-snowflake",
		min: 1,
		max: 30,
		step: 1,
		className: "vn-fxset-intensity",
		format: String
	},
	particleScale: {
		label: "vn.bg.particleScale",
		icon: "fa-up-right-and-down-left-from-center",
		min: ni.MIN,
		max: ni.MAX,
		step: .05,
		format: (e) => `${e}×`
	},
	particleOpacity: {
		label: "vn.bg.particleOpacity",
		icon: "fa-droplet",
		min: 0,
		max: 100,
		step: 1,
		format: (e) => `${e}%`
	},
	particleTempo: {
		label: "vn.bg.particleTempo",
		icon: "fa-gauge",
		min: ri.MIN,
		max: ri.MAX,
		step: .05,
		format: (e) => `${e}×`
	},
	particleTintStrength: {
		label: "vn.bg.particleTintStrength",
		icon: "fa-palette",
		min: 0,
		max: 100,
		step: 1,
		format: (e) => `${e}%`
	},
	particleWind: {
		label: "vn.bg.particleWind",
		icon: "fa-wind",
		min: -10,
		max: 10,
		step: 1,
		className: "vn-fxset-wind",
		format: (e) => e === 0 ? game.i18n.localize("vn.bg.windCalm") : `${e < 0 ? "← " : ""}${Math.abs(e)}${e > 0 ? " →" : ""}`
	}
};
function es(e) {
	let t = (e) => game.i18n.localize(e), n = (t) => e?.[t] ?? Ci[t], r = (e, r, i, a, o, s) => `
        <div class="vn-fxset-section">${t(r)}</div>
        <div class="vn-fxset-layers" role="group" aria-label="${t(r)}">
            ${i.map((i) => {
		let c = t(r + i[0].toUpperCase() + i.slice(1)), l = n(e) === i;
		return `<button type="button" class="${o}${l ? " active" : ""}"
                    data-particle-setting="${e}" data-${s}="${i}" value="${i}" aria-pressed="${l}"
                    title="${c}"><i class="fas ${a[i]}" aria-hidden="true"></i><span>${c}</span></button>`;
	}).join("")}
        </div>`, i = (e) => {
		let { label: r, icon: i, min: a, max: o, step: s, className: c = "", format: l } = $o[e];
		return `<label class="vn-particle-range">
            <i class="fas ${i}" aria-hidden="true"></i><span>${t(r)}</span>
            <input type="range" class="${c}" data-particle-setting="${e}"
                min="${a}" max="${o}" step="${s}" value="${n(e)}">
            <span class="vn-particle-range-value">${l(n(e))}</span>
        </label>`;
	}, a = (e, r, i, a, o) => `<label class="vn-overlay-toggle vn-fxset-toggle"${o ? ` title="${t(o)}"` : ""}>
        <i class="fas ${a}" aria-hidden="true"></i><span>${t(i)}</span>
        <input type="checkbox" class="${r}" data-particle-setting="${e}"${n(e) ? " checked" : ""}>
        <span class="vn-toggle-track"></span>
    </label>`;
	return `<div class="vn-particle-settings vn-fxset-body">
        <div class="vn-particle-settings-group">
            ${i("particleIntensity")}
            ${i("particleScale")}
            ${i("particleOpacity")}
            ${a("particleSolidTexture", "vn-fxset-solid-texture", "vn.bg.particleSolidTexture", "fa-circle", "vn.bg.particleSolidTextureHint")}
            ${i("particleTempo")}
            <div class="vn-effect-tint">
                ${i("particleTintStrength")}
                <input type="color" data-particle-setting="particleTintColor" value="${n("particleTintColor")}"
                    aria-label="${t("vn.bg.tintColor")}" title="${t("vn.bg.tintColor")}">
            </div>
            ${i("particleWind")}
        </div>
        <div class="vn-particle-settings-group">
            ${r("particlesLayer", "vn.bg.particlesLayer", [
		"back",
		"mix",
		"front"
	], ai, "vn-fxset-layer", "layer")}
            ${r("particleDepth", "vn.bg.particleDepth", oi, si, "vn-fxset-depth", "depth")}
            ${a("particleGusts", "vn-fxset-gusts", "vn.bg.particleGusts", "fa-wave-square")}
            ${a("particleWrap", "vn-fxset-wrap", "vn.bg.particleWrap", "fa-repeat")}
        </div>
        <button type="button" class="vn-particle-settings-reset"><i class="fas fa-rotate-left" aria-hidden="true"></i>
            ${t("vn.bg.effectSettingsReset")}</button>
    </div>`;
}
function ts(e) {
	return e.type === "checkbox" ? e.checked : e.type === "range" ? e.valueAsNumber : e.value;
}
function ns(e) {
	let t = e.dataset.particleSetting, n = { [t]: ts(e) };
	return t === "particleTintColor" && e.closest(".vn-effect-tint").querySelector("[data-particle-setting=\"particleTintStrength\"]").valueAsNumber === 0 && (n.particleTintStrength = 50), n;
}
function rs(e) {
	let t = $o[e.dataset.particleSetting];
	t && (e.closest(".vn-particle-range").querySelector(".vn-particle-range-value").textContent = t.format(e.valueAsNumber));
}
function is(e, t) {
	e?.querySelectorAll(".vn-particle-settings [data-particle-setting]").forEach((e) => {
		let n = e.dataset.particleSetting, r = t[n] ?? Ci[n];
		if (e.type === "button") {
			let t = e.value === r;
			e.classList.toggle("active", t), e.setAttribute("aria-pressed", String(t));
		} else e.type === "checkbox" ? e.checked = !!r : e.type === "range" ? (e.value = String(r), rs(e)) : e.value = String(r);
	});
}
function as(e) {
	let t = { ...Ci };
	return e.querySelectorAll(".vn-particle-settings input[data-particle-setting], .vn-particle-settings button[aria-pressed=\"true\"]").forEach((e) => {
		Reflect.set(t, e.dataset.particleSetting, ts(e));
	}), t;
}
// scripts/visual-dialog/effect-controls/vn-visual-settings-ui.ts
var os = ge, ss = Pr;
function cs(e, t) {
	return `<fieldset class="vn-frame-group">
        <legend>${t("vn.bg.visualColor")}</legend>
        ${Object.entries(ss).map(([n, { min: r, max: i, unit: a, label: o }]) => {
		let s = O(e[n] ?? q[n]);
		return `<label class="vn-frame-control">
                <span>${t(o)}</span>
                <span class="vn-frame-range">
                    <input type="range" min="${r}" max="${i}" value="${s}" data-visual-setting="${n}">
                    <output>${s}${a}</output>
                </span>
            </label>`;
	}).join("")}
    </fieldset>`;
}
function ls(e, t, n, r) {
	let { control: i, initial: a, label: o, icon: s, choices: c = {}, min: l = 0, max: u = 100, step: d = 1, unit: f = "%" } = t, p = O(n[e] ?? a), m = `data-visual-setting="${e}"`;
	if (e === "cosmicEntity") return `<input type="hidden" ${m} value="${p}">`;
	let h = he(t, n.visualEffect) ? "" : " hidden";
	if (i === "toggle") {
		let t = n[e] ?? a;
		return `<label class="vn-overlay-toggle vn-fxset-toggle vn-visual-effect-control"${h}>
            <i class="fas ${s}" aria-hidden="true"></i><span>${r(o)}</span>
            <input type="checkbox" ${m}${t ? " checked" : ""}>
            <span class="vn-toggle-track"></span>
        </label>`;
	}
	if (i === "select") {
		let e = Object.entries(c).map(([e, t]) => `<option value="${e}"${e === p ? " selected" : ""}>${O(r(t))}</option>`).join("");
		return `<label class="vn-effect-option vn-visual-effect-control"${h}>
            <span><i class="fas ${s}" aria-hidden="true"></i> ${r(o)}</span>
            <select ${m}>${e}</select>
        </label>`;
	}
	let g = i === "color" ? `<input type="color" value="${p}" ${m}>` : `<input type="range" min="${l}" max="${u}" step="${d}" value="${p}" ${m}><output>${p}${f}</output>`;
	return `<label class="vn-visual-strength vn-visual-effect-control"${h}>
        <i class="fas ${s}" aria-hidden="true"></i><span>${r(o)}</span>${g}
    </label>`;
}
function us(e) {
	return lo(e) || Object.entries(os).some(([t, n]) => t !== "cosmicEntity" && he(n, e));
}
function ds(e = {}, { scope: t = "editor" } = {}) {
	let n = (e) => game.i18n.localize(e), r = String(t).replace(/[^\w-]/g, ""), i = `vn-visual-settings-${r}-general`, a = `vn-visual-settings-${r}-effect`, o = `${i}-panel`, s = `${a}-panel`, c = e.visualLayerStrength ?? q.visualLayerStrength, l = e.visualTintStrength ?? q.visualTintStrength, u = e.visualTintColor ?? q.visualTintColor;
	return `<div class="vn-visual-settings vn-fxset-body">
        <div class="vn-visual-settings-switch" role="group" aria-label="${n("vn.bg.visualSettings")}">
            <input type="radio" name="vn-visual-settings-scope-${r}" id="${i}" value="general" aria-controls="${o}" checked>
            <label for="${i}">${n("vn.atmosphere.visualSettingsScope.general")}</label>
            <input type="radio" name="vn-visual-settings-scope-${r}" id="${a}" value="effect" aria-controls="${s}"${us(e.visualEffect) ? "" : " disabled"}>
            <label for="${a}">${n("vn.atmosphere.visualSettingsScope.effect")}</label>
            <span class="vn-visual-settings-thumb" aria-hidden="true"></span>
        </div>
        <div class="vn-visual-settings-page vn-visual-settings-general" id="${o}" data-visual-scope="general">
            <label class="vn-visual-strength" title="${n("vn.bg.visualLayerStrengthHint")}">
                <i class="fas fa-layer-group" aria-hidden="true"></i><span>${n("vn.bg.visualLayerStrength")}</span>
                <input class="vn-visual-layer-strength" data-visual-setting="visualLayerStrength" type="range" min="0" max="100" step="1" value="${c}">
                <output>${c}%</output>
            </label>
            <div class="vn-effect-tint">
                <label class="vn-visual-strength">
                    <i class="fas fa-palette" aria-hidden="true"></i><span>${n("vn.bg.visualTintStrength")}</span>
                    <input class="vn-visual-tint-strength" data-visual-setting="visualTintStrength" type="range" min="0" max="100" step="1" value="${l}">
                    <output>${l}%</output>
                </label>
                <input class="vn-visual-tint-color" data-visual-setting="visualTintColor" type="color" value="${u}"
                    aria-label="${n("vn.bg.tintColor")}" title="${n("vn.bg.tintColor")}">
            </div>
            <label class="vn-overlay-toggle vn-fxset-toggle" title="${n("vn.bg.visualBackgroundHint")}">
                <i class="fas fa-image" aria-hidden="true"></i><span>${n("vn.bg.visualBackground")}</span>
                <input class="vn-visual-background" data-visual-setting="visualBackground" type="checkbox"${e.visualBackground === !1 ? "" : " checked"}>
                <span class="vn-toggle-track"></span>
            </label>
            <label class="vn-overlay-toggle vn-fxset-toggle vn-visual-foreground-control" title="${n("vn.bg.visualForegroundHint")}"${xt(e.visualEffect) ? "" : " hidden"}>
                <i class="fas fa-layer-group" aria-hidden="true"></i><span>${n("vn.bg.visualForeground")}</span>
                <input class="vn-visual-foreground" data-visual-setting="visualForeground" type="checkbox"${e.visualForeground === !0 ? " checked" : ""}>
                <span class="vn-toggle-track"></span>
            </label>
            ${cs(e, n)}
        </div>
        <div class="vn-visual-settings-page vn-visual-settings-effect" id="${s}" data-visual-scope="effect" hidden>
            ${fo(e.visualAngle, e.visualEffect)}
            ${Object.entries(os).map(([t, r]) => ls(t, r, e, n)).join("")}
        </div>
        <button type="button" class="vn-visual-settings-reset"><i class="fas fa-rotate-left" aria-hidden="true"></i>
            ${n("vn.bg.effectSettingsReset")}</button>
    </div>`;
}
function fs(e) {
	let t = e.dataset.visualSetting, n = e.matches(".vn-visual-angle") ? "°" : (ss[t] ?? os[t])?.unit ?? "%";
	e.parentElement.querySelector("output").value = `${e.valueAsNumber}${n}`;
}
function ps(e) {
	let t = e.closest(".vn-effect-tint").querySelector(".vn-visual-tint-strength"), n = { visualTintColor: e.value };
	return t.valueAsNumber === 0 && (n.visualTintStrength = 50), n;
}
function ms(e) {
	return e.type === "checkbox" ? e.checked : e.matches("input[type=\"range\"]") ? e.valueAsNumber : e.value;
}
function hs(e) {
	return e.dataset.visualSetting === "visualTintColor" ? ps(e) : { [e.dataset.visualSetting]: ms(e) };
}
function gs(e, t) {
	let n = e?.querySelector(".vn-visual-settings");
	if (!n) return;
	let r = n.querySelector(".vn-visual-angle");
	r.value = String(wt(t.visualAngle)), fs(r);
	for (let e of n.querySelectorAll("[data-visual-setting]")) {
		let n = e.dataset.visualSetting, r = t[n] ?? q[n];
		e.type === "checkbox" ? e.checked = !!r : (e.value = String(r), e.matches("input[type=\"range\"]") && fs(e));
	}
	_s(n, t.visualEffect), e && To(e, t.visualEffect, t.cosmicEntity);
}
function _s(e, t) {
	mo(e, t);
	let n = e.querySelector(".vn-visual-foreground-control");
	n && (n.hidden = !xt(t));
	for (let n of e.querySelectorAll(".vn-visual-effect-control [data-visual-setting]")) {
		let e = os[n.dataset.visualSetting];
		n.closest(".vn-visual-effect-control").hidden = !he(e, t);
	}
	vs(e, t);
}
function vs(e, t) {
	let n = e, r = n?.matches?.(".vn-visual-settings") ? n : n?.querySelector?.(".vn-visual-settings"), i = r?.querySelector(".vn-visual-settings-switch input[value=\"effect\"]");
	if (!r || !i) return;
	let a = r.querySelector(".vn-visual-settings-switch input[value=\"general\"]"), o = i === n?.ownerDocument?.activeElement;
	i.disabled = !us(t), i.disabled && (a.checked = !0, o && a.focus());
	let s = i.checked && !i.disabled;
	r.querySelector("[data-visual-scope=\"general\"]").hidden = s, r.querySelector("[data-visual-scope=\"effect\"]").hidden = !s;
}
function ys(e) {
	return {
		...q,
		...Object.fromEntries(Array.from(e.querySelectorAll("[data-visual-setting]"), (e) => [e.dataset.visualSetting, ms(e)])),
		visualAngle: wt(e.querySelector(".vn-visual-angle")?.value)
	};
}
// scripts/visual-dialog/effect-controls/vn-range-fine-tune.ts
var bs = [
	"data-particle-setting",
	"data-particle-option",
	"data-visual-setting",
	"data-frame-control",
	"data-ov-field",
	"data-adjust"
].map((e) => `input[type="range"][${e}]`).concat("input.vn-visual-angle").join(","), xs = "output, .vn-particle-range-value", Ss = "label, .vn-frame-range, .vn-effect-option-range", Cs = 150, ws = /* @__PURE__ */ new WeakMap(), Ts = /* @__PURE__ */ new WeakMap();
function Es(e, t) {
	e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function Ds(e, t) {
	e.value = String(t), Es(e, "input"), Es(e, "change");
}
function Os(e, t) {
	let n = e?.closest(bs);
	return n && !n.disabled && (!t || n.closest(t)) ? n : null;
}
function ks(e) {
	let t = Number.parseFloat((e ?? "").replace(",", ".").replace(/[^\d.+-]/g, ""));
	return Number.isFinite(t) ? t : null;
}
function As(e, t) {
	let n = e.textContent, r = new AbortController();
	e.contentEditable = "plaintext-only", e.classList.add("vn-range-editing"), e.textContent = t.value, e.focus(), getSelection()?.selectAllChildren(e);
	let i = (i) => {
		if (r.signal.aborted) return;
		r.abort();
		let a = ks(e.textContent);
		e.removeAttribute("contenteditable"), e.classList.remove("vn-range-editing"), e.textContent = n, i && a !== null && Ds(t, a);
	}, { signal: a } = r;
	e.addEventListener("keydown", (e) => {
		e.stopPropagation(), (e.key === "Enter" || e.key === "Escape") && (e.preventDefault(), i(e.key === "Enter"));
	}, { signal: a }), e.addEventListener("beforeinput", (e) => {
		e.data && /[^\d.,+-]/.test(e.data) && e.preventDefault();
	}, { signal: a }), e.addEventListener("blur", () => i(!0), { signal: a });
}
function js(e, { scope: t = "", signal: n } = {}) {
	let r = ws.get(e) ?? /* @__PURE__ */ new Set();
	if (r.has(t)) return;
	ws.set(e, r.add(t)), n?.addEventListener("abort", () => r.delete(t)), e.addEventListener("wheel", (e) => {
		let { deltaX: n, deltaY: r, shiftKey: i } = e, a = Os(e.target, t), o = r || n;
		if (!a || !o || a.ownerDocument.activeElement !== a) return;
		e.preventDefault();
		let s = i ? 10 : 1;
		o < 0 ? a.stepUp(s) : a.stepDown(s), Es(a, "input"), clearTimeout(Ts.get(a)), Ts.set(a, window.setTimeout(() => Es(a, "change"), Cs));
	}, {
		passive: !1,
		signal: n
	});
	let i = (e) => {
		let n = e.target.closest(xs), r = Os(n?.closest(Ss)?.querySelector(bs) ?? null, t);
		return n && r ? {
			readout: n,
			range: r
		} : null;
	};
	e.addEventListener("click", (e) => {
		let t = i(e);
		t && (e.preventDefault(), t.readout.isContentEditable || As(t.readout, t.range));
	}, { signal: n }), e.addEventListener("pointerover", (e) => {
		let t = i(e);
		t && !t.readout.classList.contains("vn-range-readout") && (t.readout.classList.add("vn-range-readout"), t.readout.title ||= game.i18n.localize("vn.atmosphere.rangeHint"));
	}, { signal: n });
}
// scripts/visual-dialog/effect-controls/vn-particle-effect-settings-ui.ts
var Ms = er, Ns = Ce, Ps = {
	deck: ["fa-clone", "particleDeck"],
	species: ["fa-dna", "particleSpecies"],
	quality: ["fa-gem", "particleQuality"],
	leaflets: ["fa-clover", "particleLeaflets"],
	view: ["fa-eye", "particleView"],
	motion: ["fa-feather", "particleMotion"],
	spin: ["fa-rotate", "particleSpin"],
	tumble: ["fa-arrows-spin", "particleTumble"],
	angle: ["fa-compass", "particleAngle"]
};
function Fs(e) {
	return e ? Ae(game.i18n.localize(Ns[e])) : "";
}
function Is(e, t, n, r) {
	let i = t === "particleDeck" ? new Map(Zn().map((e) => [e.id, e.name])) : null;
	return e.map((e) => {
		let a = r && e === "classic" ? "float" : e, o = i ? i.get(e) ?? game.i18n.localize(i.size ? "vn.atmosphere.particleDeck.choose" : "vn.atmosphere.particleDeck.empty") : game.i18n.localize(`vn.atmosphere.${t}.${a}`);
		return `<option value="${O(e)}"${e === n ? " selected" : ""}>${O(o)}</option>`;
	}).join("");
}
var Ls = (e) => `${e}°`;
function Rs(e) {
	let t = e.closest(".vn-effect-option")?.querySelector("[data-particle-option-value]");
	t && (t.textContent = Ls(e.valueAsNumber));
}
function zs(e, t, n, r, i, a) {
	let o = Ms[e];
	if (o) {
		let t = i[e] ?? o.default;
		return `<span class="vn-effect-option-range">
            <input type="range" data-particle-option="${e}" min="${o.min}" max="${o.max}" step="${o.step}" value="${t}">
            <output data-particle-option-value>${Ls(t)}</output>
        </span>`;
	}
	return `<select data-particle-option="${e}">
            ${Is(vr(n, r, e), t, i[e], a === "glass_dust")}
        </select>`;
}
function Bs(e, t, { showEffectName: n = !1 } = {}) {
	let r = pr(e), i = hr(e, t);
	return Object.entries(Ps).map(([a, [o, s]]) => `<label class="vn-effect-option"${vr(e, t, a).length || yr(e, t, a) ? "" : " hidden"}>
        <span><i class="fas ${o}" aria-hidden="true"></i> ${game.i18n.localize(`vn.atmosphere.${s}.label`)}
            ${n ? `<small data-particle-option-effect>${O(Fs(r))}</small>` : ""}</span>
        ${zs(a, s, e, t, i, r)}
    </label>`).join("");
}
function Vs(e, t, n) {
	let r = pr(t), i = hr(t, n);
	for (let [a, [, o]] of Object.entries(Ps)) {
		let s = e?.querySelector(`[data-particle-option="${a}"]`);
		if (!s) continue;
		let c = s.closest(".vn-effect-option"), l = vr(t, n, a), u = yr(t, n, a);
		if (c.hidden = !l.length && !u, s.type === "range") s.value = String(i[a] ?? Ms[a].default), Rs(s);
		else {
			let e = s;
			(a === "deck" || Array.from(e.options, (e) => e.value).join() !== l.join()) && (e.innerHTML = Is(l, o, i[a], r === "glass_dust")), i[a] != null && (e.value = String(i[a]));
		}
		let d = c.querySelector("[data-particle-option-effect]");
		d && (d.textContent = Fs(r));
	}
}
function Hs(e) {
	let t = (e) => game.i18n.localize(e), n = br(e.particleEffect, e.particleEffectSettings);
	return `<div class="vn-particle-settings-switch" role="group" aria-label="${t("vn.bg.particleSettings")}">
        <input type="radio" name="vn-particle-settings-scope" id="vn-particle-settings-general"
            value="general" aria-controls="vn-particle-settings-general-panel" checked>
        <label for="vn-particle-settings-general">${t("vn.atmosphere.particleSettingsScope.general")}</label>
        <input type="radio" name="vn-particle-settings-scope" id="vn-particle-settings-effect"
            value="effect" aria-controls="vn-particle-settings-effect-panel"${n ? "" : " disabled"}>
        <label for="vn-particle-settings-effect">${t("vn.atmosphere.particleSettingsScope.effect")}</label>
        <span class="vn-particle-settings-thumb" aria-hidden="true"></span>
    </div>
    <div class="vn-particle-settings-page" id="vn-particle-settings-general-panel">${es(e)}</div>
    <div class="vn-particle-settings-page" id="vn-particle-settings-effect-panel" hidden>
        ${Bs(e.particleEffect, e.particleEffectSettings, { showEffectName: !0 })}
    </div>`;
}
function Us(e, t, n) {
	let r = e?.querySelector("#vn-particle-settings-effect");
	if (!e || !r) return;
	let i = e.querySelector("#vn-particle-settings-general"), a = r === r.ownerDocument.activeElement;
	r.disabled = !br(t, n), r.disabled && (i.checked = !0, a && i.focus()), e.querySelector("#vn-particle-settings-general-panel").hidden = r.checked, e.querySelector("#vn-particle-settings-effect-panel").hidden = !r.checked;
}
// scripts/visual-dialog/presets/vn-sequence-model.ts
function Ws(e) {
	for (let t of Xr) Reflect.set(e, t, Yr.some((e) => e === t) ? [] : {});
	return delete e.portraitNameplates, e;
}
function Gs(e, t) {
	let n = t, r = e[t]?.portraitNameplates;
	for (; n > 0 && e[n]?.inheritActors && !Zr(e[n]);) n--, r ??= e[n]?.portraitNameplates;
	return {
		source: n,
		nameplates: r
	};
}
function Ks(e, t) {
	let n = e[t], { source: r, nameplates: i } = Gs(e, t);
	if (r === t) return n;
	let a = e[r];
	if (!Zr(a)) return n;
	let o = { ...n };
	for (let e of Xr) {
		let t = e === "portraitNameplates" ? i : a[e];
		Reflect.set(o, e, structuredClone(t));
	}
	return o;
}
function qs(e, t, n) {
	let r = e[t];
	if (!r.inheritActors || Zr(r) || !Qr(n, Ks(e, t))) return;
	let i = n.portraitNameplates ?? {}, a = Ks(e, t - 1)?.portraitNameplates ?? {}, o = Object.keys(i), s = o.length === Object.keys(a).length && o.every((e) => Object.hasOwn(a, e) && Le.every((t) => i[e][t] === a[e][t]));
	Ws(n), s || (n.portraitNameplates = i);
}
function Js(e, t) {
	return Zs(e, t)[0]?.uuid ?? null;
}
function Ys(e) {
	return e?.musicTracks != null || !!e?.musicUuid;
}
function Xs(e, t) {
	for (let n = t; n >= 0; n--) if (Ys(e[n])) return n;
	return -1;
}
function Zs(e, t) {
	let n = Xs(e, t - 1);
	return n < 0 ? [] : Fr(e[n]).filter((e) => e.loop);
}
function Qs(e, t) {
	let n = e[t];
	return Ys(n) ? Fr(n) : Zs(e, t);
}
// scripts/visual-dialog/presets/vn-journal.ts
var $s = (e) => game.i18n.localize(`vn.journal.${e}`);
function ec(e = "") {
	let [, t, n] = /^JournalEntry\.([\w-]+)(?:\.JournalEntryPage\.([\w-]+))?$/.exec(e) ?? [], r = t ? game.journal?.get(t) : void 0, i = n ? r?.pages.get(n) : void 0;
	return {
		entry: r,
		page: i,
		missing: !r || !!n && !i
	};
}
async function tc(e) {
	let { entry: t, page: n, missing: r } = ec(e);
	if (!t || r) return ui.notifications.warn($s("missing"));
	try {
		await t.sheet.render({
			force: !0,
			pageId: n?.id
		});
	} catch (e) {
		console.error("VN: failed to open journal", e), ui.notifications.warn($s("missing"));
	}
}
function nc(e, t, n) {
	let r = e?.querySelector(".vn-seq-head");
	if (r) for (let [e, i] of [["preset", t], ["step", n]]) {
		let t = r.querySelector(`[data-journal="${e}"]`);
		if (!i) {
			t?.remove();
			continue;
		}
		t || (t = document.createElement("button"), t.type = "button", t.className = "vn-seq-btn", t.dataset.journal = e, t.innerHTML = e === "step" ? "<i class=\"fas fa-file-lines\"></i>" : "<i class=\"fas fa-book-open\"></i>", r.append(t));
		let { entry: n, page: a } = ec(i);
		t.title = [
			$s(e),
			n?.name,
			a?.name
		].filter(Boolean).join(" · "), t.setAttribute("aria-label", t.title), t.onclick = () => void tc(i);
	}
}
// scripts/visual-dialog/presets/vn-scene-states-model.ts
function rc(e, t) {
	return t ? e.states?.find((e) => e.id === t) ?? null : null;
}
function ic(e, t) {
	return t === null ? null : rc(e, t === void 0 ? e.defaultStateId : t)?.id ?? null;
}
function ac(e, t) {
	let n = rc(e, ic(e, t));
	if (!n) return e;
	let { id: r, name: i, ...a } = n;
	return {
		...e,
		...a
	};
}
function oc(e, t) {
	return Vi(ac(e, t));
}
// scripts/visual-dialog/overlay/vn-overlay-copy.ts
var sc = 3, cc = (e) => "mode" in e && !!e.mode;
function lc(e, t) {
	return [...e, ...t].sort((e, t) => s.indexOf(e.layer) - s.indexOf(t.layer) || u(e, t));
}
function uc(e, t, n, r) {
	let i = lc(e, t), a = i.findIndex((e) => e.id === n);
	if (a < 0) return null;
	let o = i[a], s = cc(o) ? "lights" : "overlays";
	if (s === "lights" ? t.length >= 25 : e.length >= 50) return { full: s };
	let c = structuredClone(o);
	c.id = r, "fit" in c && c.fit === "cover" || (c.x += sc, c.y += sc), i.splice(a + 1, 0, c);
	let l = i.map((e, t) => ({
		...e,
		order: t
	}));
	return {
		overlays: l.filter((e) => !cc(e)),
		lights: l.filter(cc),
		id: r
	};
}
// scripts/visual-dialog/overlay/vn-overlay-library.ts
var dc = "modules/player-queue/assets/overlays", fc = [
	"frames",
	"textures",
	"strips",
	"items"
], pc = [
	{
		id: "prison-bars",
		group: "frames",
		icon: "fa-border-all",
		defaults: { fit: "cover" }
	},
	{
		id: "porthole",
		group: "frames",
		icon: "fa-circle-dot",
		defaults: { fit: "cover" }
	},
	{
		id: "binocular-view",
		group: "frames",
		file: "masks/binocular-view.webp",
		defaults: { fit: "cover" }
	},
	{
		id: "film-frame",
		group: "frames",
		file: "masks/film-frame.webp",
		defaults: { fit: "cover" }
	},
	{
		id: "jungle-foliage",
		group: "frames",
		file: "masks/jungle-foliage.webp",
		defaults: { fit: "cover" }
	},
	{
		id: "cobwebs",
		group: "frames",
		file: "masks/cobwebs.webp",
		defaults: { fit: "cover" }
	},
	{
		id: "frost-corners",
		group: "frames",
		file: "masks/frost-corners.webp",
		defaults: {
			fit: "cover",
			blend: "screen"
		}
	},
	{
		id: "cracked-glass",
		group: "frames",
		file: "masks/cracked-glass.webp",
		defaults: { fit: "cover" }
	},
	{
		id: "torn-parchment",
		group: "frames",
		file: "masks/torn-parchment-v2.webp",
		legacyFile: "masks/torn-parchment.webp",
		defaults: { fit: "cover" }
	},
	{
		id: "velvet-curtains",
		group: "frames",
		file: "masks/velvet-curtains.webp",
		defaults: { fit: "cover" }
	},
	{
		id: "smoke",
		group: "textures",
		file: "textures/smoke.webp",
		defaults: {
			fit: "cover",
			blend: "screen",
			opacity: 80
		}
	},
	{
		id: "light-leak",
		group: "textures",
		file: "textures/light-leak.webp",
		defaults: {
			fit: "cover",
			blend: "screen",
			opacity: 85
		}
	},
	{
		id: "dust-scratches",
		group: "textures",
		file: "textures/dust-scratches.webp",
		defaults: {
			fit: "cover",
			blend: "screen"
		}
	},
	{
		id: "grunge-edges",
		group: "textures",
		file: "textures/grunge-edges.webp",
		defaults: {
			fit: "cover",
			blend: "multiply",
			opacity: 80
		}
	},
	{
		id: "rain-on-glass",
		group: "textures",
		file: "textures/rain-on-glass.webp",
		defaults: {
			fit: "cover",
			blend: "screen",
			opacity: 75
		}
	},
	{
		id: "water-caustics",
		group: "textures",
		file: "textures/water-caustics.webp",
		defaults: {
			fit: "cover",
			blend: "screen",
			opacity: 70
		}
	},
	{
		id: "blinds-shadows",
		group: "textures",
		file: "textures/blinds-shadows.webp",
		defaults: {
			fit: "cover",
			blend: "multiply",
			opacity: 85
		}
	},
	{
		id: "tape-hazard",
		group: "strips",
		icon: "fa-triangle-exclamation",
		defaults: {
			width: 110,
			y: 30,
			rotation: -6
		}
	},
	{
		id: "tape-sealed",
		group: "strips",
		icon: "fa-stamp",
		defaults: {
			width: 110,
			y: 68,
			rotation: 4
		}
	},
	{
		id: "chain",
		group: "strips",
		file: "strips/chain.webp",
		defaults: {
			width: 80,
			y: 22,
			rotation: -3
		}
	},
	{
		id: "barbed-wire",
		group: "strips",
		file: "strips/barbed-wire.webp",
		defaults: {
			width: 110,
			y: 82,
			rotation: 2
		}
	},
	{
		id: "rope-knot",
		group: "strips",
		file: "strips/rope-knot.webp",
		defaults: {
			width: 50,
			y: 28,
			rotation: -4
		}
	},
	{
		id: "thorn-vines",
		group: "strips",
		file: "strips/thorn-vines.webp",
		defaults: {
			width: 105,
			y: 84,
			rotation: -3
		}
	},
	{
		id: "festival-pennants",
		group: "strips",
		file: "strips/festival-pennants.webp",
		defaults: {
			width: 100,
			y: 19
		}
	},
	{
		id: "wax-seal",
		group: "items",
		file: "items/wax-seal.webp",
		defaults: {
			width: 16,
			x: 82,
			y: 24
		}
	},
	{
		id: "pinned-note",
		group: "items",
		file: "items/pinned-note.webp",
		defaults: {
			width: 20,
			x: 18,
			y: 40,
			rotation: -4
		}
	},
	{
		id: "claw-marks",
		group: "items",
		file: "items/claw-marks.webp",
		defaults: {
			width: 26,
			x: 72,
			y: 46
		}
	},
	{
		id: "arcane-sigil",
		group: "items",
		file: "items/arcane-sigil.webp",
		defaults: {
			width: 24,
			x: 77,
			y: 36
		}
	},
	{
		id: "ghost-handprint",
		group: "items",
		file: "items/ghost-handprint.webp",
		defaults: {
			width: 15,
			x: 77,
			y: 43,
			rotation: -12,
			opacity: 85
		}
	}
].map((e) => ({
	...e,
	src: `${dc}/${e.file ?? `${e.id}.svg`}`
}));
function mc(e) {
	let t = Me(e).replace(/^\//, "");
	return pc.find((e) => e.src === t || e.legacyFile && `${dc}/${e.legacyFile}` === t);
}
function hc(e) {
	let t = mc(e);
	return t ? game.i18n.localize(`vn.overlay.library.${t.id}`) : Me(e).split(/[\\/]/).pop().replace(/\.[^.]+$/, "") || e;
}
// scripts/visual-dialog/overlay/vn-overlay-guides.ts
var gc = 5;
function _c(e, t) {
	let n = Za(e), r = e.getBoundingClientRect(), i = t.getBoundingClientRect(), a = [...e.querySelectorAll(".vn-overlay-item, .vn-light-marker")].filter((e) => e !== t && !e.matches("[data-fit=\"cover\"], .vn-overlay-hidden, .vn-overlay-out")).map((e) => e.getBoundingClientRect()).filter((e) => e.width && e.height);
	function o(t) {
		let o = t ? "width" : "height", s = t ? "left" : "top", c = r[s] + (t ? e.clientLeft : e.clientTop) + n[s], l = i[o] / (2 * n[o]), u = a.map((e) => ({
			start: (e[s] - c) / n[o],
			span: e[o] / n[o]
		})), d = document.createElement("div");
		d.className = t ? "vn-overlay-guide vn-overlay-guide-x" : "vn-overlay-guide vn-overlay-guide-y", d.setAttribute("aria-hidden", "true");
		function f(n, r) {
			let i = Za(e), a = t ? e.clientWidth : e.clientHeight, c = i[s] + n * i[o] / 100, f = l * i[o], p = 6, m = 0, h = 0;
			function g(e, t) {
				let n = Math.abs(t - e);
				t < 0 || t > a || n > gc || n >= p || (p = n, m = t - e, h = t);
			}
			if (r) {
				g(c, a / 2), g(c - f, 0), g(c + f, a);
				for (let { start: e, span: t } of u) {
					let n = i[s] + e * i[o], r = n + t * i[o];
					g(c, (n + r) / 2), g(c - f, n), g(c + f, r), g(c - f, r), g(c + f, n);
				}
			}
			return p > gc ? d.remove() : (d.style[s] = Math.min(Math.round(h), a - 1) + "px", d.parentElement || e.append(d)), n + m * 100 / i[o];
		}
		return {
			snap: f,
			clear: () => d.remove()
		};
	}
	let s = o(!0), c = o(!1);
	return {
		move: (e, t, n) => ({
			x: s.snap(e, n),
			y: c.snap(t, n)
		}),
		clear() {
			s.clear(), c.clear();
		}
	};
}
// scripts/visual-dialog/overlay/vn-light-library.ts
var vc = { mode: "add" }, yc = [
	{
		id: "sun",
		icon: "fa-sun",
		defaults: {
			...vc,
			x: 82,
			y: 14,
			width: 70,
			color: "#ffe7a8",
			intensity: 70,
			softness: 90,
			core: 85,
			layer: "back"
		}
	},
	{
		id: "moon",
		icon: "fa-moon",
		defaults: {
			...vc,
			x: 20,
			y: 14,
			width: 46,
			color: "#bcd2ff",
			intensity: 45,
			softness: 85,
			core: 60,
			layer: "back"
		}
	},
	{
		id: "lamp",
		icon: "fa-lightbulb",
		defaults: {
			...vc,
			x: 50,
			y: 6,
			width: 100,
			rotation: 0,
			angle: 76,
			color: "#ffd391",
			intensity: 50,
			softness: 55,
			core: 25,
			shade: 35,
			flicker: 6,
			layer: "front"
		}
	},
	{
		id: "spotlight",
		icon: "fa-bullseye",
		defaults: {
			...vc,
			x: 50,
			y: -4,
			width: 140,
			rotation: 0,
			angle: 40,
			color: "#fff4e0",
			intensity: 55,
			softness: 25,
			core: 0,
			shade: 60,
			layer: "front"
		}
	},
	{
		id: "candle",
		icon: "fa-fire-flame-simple",
		defaults: {
			...vc,
			x: 30,
			y: 62,
			width: 40,
			color: "#ffb35c",
			intensity: 55,
			softness: 85,
			core: 40,
			flicker: 40,
			layer: "front"
		}
	},
	{
		id: "beacon",
		icon: "fa-tower-broadcast",
		defaults: {
			...vc,
			x: 50,
			y: 50,
			width: 170,
			angle: 28,
			color: "#e6f0ff",
			intensity: 60,
			softness: 35,
			core: 30,
			animation: "sweep",
			speed: 15,
			layer: "front"
		}
	},
	{
		id: "shadow",
		icon: "fa-circle-half-stroke",
		defaults: {
			mode: "dark",
			x: 50,
			y: 55,
			width: 70,
			color: "#000000",
			intensity: 70,
			softness: 80,
			core: 0,
			layer: "front"
		}
	}
], bc = (e) => yc.find((t) => t.id === e), xc = "#9a9ab5", Sc = (e) => e.mode === "dark" ? xc : e.color, Cc = (e) => e.mode === "dark" ? "fa-circle-half-stroke" : "fa-lightbulb", wc = "vn-overlay-handle", Tc = (e) => `.vn-overlay-item[data-overlay-id="${CSS.escape(e)}"], .vn-light-marker[data-light-id="${CSS.escape(e)}"]`, Ec = (e) => "angle" in e;
function Dc(e, t) {
	let n = new Map([...e.querySelectorAll(":scope > .vn-light-marker")].map((e) => [e.dataset.lightId, e]));
	for (let r of t) {
		let t = n.get(r.id);
		n.delete(r.id), t || (t = document.createElement("div"), t.className = "vn-light-marker", t.dataset.lightId = r.id, t.innerHTML = "<span class=\"vn-light-dot\"><i class=\"fas\"></i></span>", e.append(t), Qa(e, t)), t.querySelector("i").className = `fas ${Cc(r)}`, t.classList.toggle("vn-light-marker--directional", r.angle < 360), t.classList.toggle("vn-overlay-hidden", !r.visible), t.classList.toggle("vn-position-locked", r.locked);
		for (let [e, n] of [
			["--lx", `${r.x}%`],
			["--ly", `${r.y}%`],
			["--lw", `${r.width}%`],
			["--lrot", `${r.rotation}deg`],
			["--lc", Sc(r)]
		]) t.style.setProperty(e, n);
	}
	for (let e of n.values()) e.remove();
}
function Oc(e, t) {
	e.querySelectorAll(".vn-overlay-item.is-selected, .vn-light-marker.is-selected").forEach((e) => e.classList.remove("is-selected")), e._vnHandleItem === void 0 && e.addEventListener("vn-overlay-motion", () => {
		e._vnHandleItem && Oc(e, e._vnHandleItem);
	}), e._vnHandleItem = t ?? null;
	let n = e.querySelector(`:scope > .${wc}`), r = t && e.querySelector(Tc(t.id));
	if (!r || t.locked || "fit" in t && t.fit === "cover") {
		n?.remove(), r?.classList.add("is-selected");
		return;
	}
	r.classList.add("is-selected");
	let i = Ec(t);
	n || (n = document.createElement("div"), n.className = wc, e.append(n));
	let a = r.querySelector("img");
	a && !a.complete && a.addEventListener("load", () => Oc(e, e._vnHandleItem), { once: !0 });
	let { left: o, top: s, width: c, height: l } = Za(e), u = t.rotation * Math.PI / 180, d, f;
	if (i) d = -Math.sin(u) * t.width / 200 * c, f = Math.cos(u) * t.width / 200 * c;
	else {
		let e = a?.naturalWidth ? a.naturalHeight / a.naturalWidth : r.offsetHeight / Math.max(1, r.offsetWidth), n = t.width / 100 * c, i = n * e;
		d = (t.flip ? -1 : 1) * n / 2, f = i / 2;
	}
	let p = (e, t) => Math.min(Math.max(e, 12), t - 12), m = !i, h = m ? d * Math.cos(u) - f * Math.sin(u) : d, g = m ? d * Math.sin(u) + f * Math.cos(u) : f;
	n.style.left = `${p(o + t.x / 100 * c + h, e.clientWidth)}px`, n.style.top = `${p(s + t.y / 100 * l + g, e.clientHeight)}px`;
}
function kc(e, t, { list: n, id: r, mode: a = "move", snap: o, onChange: s }) {
	let c = n.find((e) => e.id === r);
	if (!c || c.locked || "fit" in c && c.fit === "cover") return;
	let l = (t) => {
		let n = e.getBoundingClientRect(), r = Za(e), i = (t.clientX - n.left - e.clientLeft - r.left) / r.width * 100, a = (t.clientY - n.top - e.clientTop - r.top) / r.height * 100;
		return {
			x: i,
			y: a,
			distance: Math.hypot(i - c.x, (a - c.y) * r.height / r.width)
		};
	}, u = l(t), d = e.querySelector(Tc(r)), f = a === "move" && d ? _c(e, d) : null, p = Math.max(u.distance, 400 / Za(e).width), m = n;
	try {
		e.setPointerCapture(t.pointerId);
	} catch {}
	e.classList.add("is-dragging");
	let h = null, g = 0, _ = (e) => {
		let t = l(e), s = a === "resize" ? { width: c.width * t.distance / p } : {
			x: c.x + t.x - u.x,
			y: c.y + t.y - u.y
		};
		f && s.x !== void 0 && Object.assign(s, f.move(s.x, s.y, o !== e.altKey)), m = (Ec(c) ? de : i)(n.map((e) => e.id === r ? {
			...e,
			...s
		} : e)), h = null;
	}, v = (e) => {
		h = e, g ||= requestAnimationFrame(() => {
			g = 0, h && _(h), s(m, !1);
		});
	}, y = () => {
		e.removeEventListener("pointermove", v), e.removeEventListener("pointerup", y), e.removeEventListener("pointercancel", y), e.removeEventListener("lostpointercapture", y), g && cancelAnimationFrame(g), h && _(h), f?.clear(), e.classList.remove("is-dragging"), s(m, !0);
	};
	e.addEventListener("pointermove", v), e.addEventListener("pointerup", y), e.addEventListener("pointercancel", y), e.addEventListener("lostpointercapture", y);
}
function Ac(e, t) {
	if (e.locked || "fit" in e && e.fit === "cover" || !(t.shiftKey || t.altKey)) return null;
	let n = -Math.sign(t.deltaY || t.deltaX);
	return n ? t.altKey ? { rotation: ((e.rotation + n * 5 + 180) % 360 + 360) % 360 - 180 } : { width: e.width * (n > 0 ? 1.06 : 1 / 1.06) } : null;
}
function jc(e, t) {
	if (e.button !== 0) return null;
	if (e.target.closest(`.${wc}`)) return t ? {
		id: t,
		mode: "resize"
	} : null;
	let n = e.target.closest(".vn-light-dot")?.parentElement;
	if (n) return {
		id: n.dataset.lightId,
		mode: "move"
	};
	let r = e.target.closest(".vn-overlay-item");
	return r ? {
		id: r.dataset.overlayId,
		mode: "move"
	} : { id: null };
}
// scripts/utils/timing.ts
function Mc(e, t = 50) {
	let n, r = (...r) => {
		clearTimeout(n), n = setTimeout(() => e(...r), t);
	};
	return r.cancel = () => clearTimeout(n), r;
}
export { Xo as $, Nt as $n, wi as $t, Ks as A, Ar as An, O as Ar, fa as At, _s as B, Kn as Bn, ve as Br, ta as Bt, nc as C, Hr as Cn, Ge as Cr, Aa as Ct, Zs as D, Er as Dn, Pe as Dr, xa as Dt, Js as E, wr as En, Fe as Er, Sa as Et, Vs as F, Cr as Fn, Ce as Fr, Ui as Ft, ps as G, zn as Gn, Ci as Gt, vs as H, Yn as Hn, Di as Ht, Rs as I, Qn as In, Se as Ir, J as It, es as J, rn as Jn, gi as Jt, ns as K, Ln as Kn, Si as Kt, js as L, Gn as Ln, we as Lr, Zi as Lt, Hs as M, xr as Mn, Oe as Mr, aa as Mt, Bs as N, _r as Nn, xe as Nr, na as Nt, Qs as O, Nr as On, Me as Or, ba as Ot, Us as P, hr as Pn, Te as Pr, ra as Pt, Yo as Q, Dt as Qn, xi as Qt, ys as R, Wn as Rn, De as Rr, Qi as Rt, tc as S, Ur as Sn, st as Sr, ja as St, Ws as T, Tr as Tn, tt as Tr, Ca as Tt, fs as U, Jn as Un, oi as Ut, gs as V, Xn as Vn, ye as Vr, $i as Vt, hs as W, V as Wn, ii as Wt, rs as X, M as Xn, ei as Xt, is as Y, nn as Yn, K as Yt, Zo as Z, j as Zn, q as Zt, rc as _, Fr as _n, dt as _r, Xa as _t, Oc as a, zi as an, _t as ar, Oo as at, $s as b, Kr as bn, et as br, Wa as bt, bc as c, Yr as cn, A as cr, Ao as ct, fc as d, Qr as dn, xt as dr, jo as dt, Oi as en, Mt as er, Qo as et, pc as f, $r as fn, Ie as fr, _o as ft, ic as g, Vr as gn, at as gr, Ya as gt, uc as h, Br as hn, lt as hr, ao as ht, Dc as i, Bi as in, vt as ir, Do as it, qs as j, jr as jn, Ae as jr, ia as jt, Xs as k, Mr as kn, Ne as kr, da as kt, Cc as l, Xr as ln, wt as lr, Mo as lt, lc as m, Lr as mn, ot as mr, ho as mt, jc as n, Ii as nn, kt as nr, Uo as nt, Ac as o, li as on, gt as or, xo as ot, hc as p, qr as pn, Ke as pr, go as pt, as as q, bn as qn, ti as qt, kc as r, Ti as rn, ht as rr, Co as rt, yc as s, Vi as sn, yt as sr, ko as st, Mc as t, Fi as tn, Pt as tr, Ho as tt, Sc as u, Zr as un, Tt as ur, To as ut, oc as v, Rr as vn, it as vr, Za as vt, Gs as w, Pr as wn, We as wr, ka as wt, ec as x, Wr as xn, Be as xr, Na as xt, ac as y, zr as yn, k as yr, Ga as yt, ds as z, qn as zn, be as zr, qi as zt };
