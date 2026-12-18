import { _ as e, b as t, d as n, g as r, h as i, i as a, l as o, m as s, s as c, v as l, y as u } from "./vn-overlays-Fu-B66WH.js";
import { a as d, i as f, n as p, o as m, r as h, s as g, t as _ } from "./config-B8AgLP9H.js";
import { t as v } from "./easing-clG9C_9h.js";
import { n as y, t as b } from "./math-gmytRFiT.js";
import { t as x } from "./seeded-random-CpAovJlZ.js";
import { D as S, E as ee, O as te, T as ne, _ as C, b as w, f as T, g as re, h as ie, l as ae, u as E, v as oe, w as se, x as ce } from "./vn-scene-frame-CzrV4W8w.js";
import { n as le, t as ue } from "./animation-readiness-lBpNrbgR.js";
import { c as de, o as fe, r as pe, s as me } from "./vn-lights-B9PmE569.js";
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
// scripts/visual-dialog/visual-effects/atmosphere/config/particle-types.ts
var be = [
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
], xe = be.flatMap((e) => e.types), Se = {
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
}, Ce = {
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
}, we = {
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
}, Te = /* @__PURE__ */ new Map([
	["shooting_stars", "meteors:all"],
	["comets", "meteors:comets"],
	["abyss_bubbles", "bubbles:abyss"],
	["dream_orbs", "bokeh:dream"],
	["ether_wisps", "bokeh:ether"],
	["cosmic_dust", "particles:cosmic"],
	["shadow_wisps", "none"],
	["blood_motes", "none"]
]);
function Ee(e) {
	if (e === "cards:endless_wonders" || e === "cards:many_more_things") return "cards";
	let t = Te.get(e.split(":")[0]) ?? e;
	return t === "meteors:all" ? "meteors" : t === "ghosts:all" ? "ghosts" : t;
}
var De = [...Te.values()].filter((e) => e !== "none");
function Oe(e) {
	return Te.get(e) ?? e;
}
// scripts/utils/paths.ts
function ke(e) {
	let t = String(e ?? "");
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}
function Ae(e) {
	return ke(e).replace(/^\//, "").replace(/\\/g, "/");
}
function je(e) {
	return "url(\"" + e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"") + "\")";
}
// scripts/utils/file-picker.ts
function Me() {
	return globalThis.foundry?.applications?.apps?.FilePicker?.implementation ?? globalThis.FilePicker;
}
// scripts/visual-dialog/overlay/vn-nameplate.ts
var Ne = "__hidden__", Pe = [
	"frame",
	"font",
	"color"
], Fe = "modules/player-queue/assets/dialog name labels", Ie;
async function Le() {
	return Ie ??= Promise.resolve().then(async () => {
		let { files: e } = await Me().browse("data", Fe), t = e.filter((e) => /\.(webp|png|jpe?g|gif)$/i.test(e)), n = new Set(t.map(Ae));
		return [...t, ...Object.keys(ze).filter((e) => !n.has(e))];
	}).catch(() => Object.keys(ze)), Ie;
}
var Re = {
	fantasy: "vn.nameplates.themes.fantasy",
	gothic: "vn.nameplates.themes.gothic",
	retro: "vn.nameplates.themes.retro",
	other: "vn.nameplates.themes.other"
}, ze = {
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
function Be(e) {
	return ze[e] ?? ze[Ae(e)];
}
function Ve(e) {
	let t = Be(e)?.labelKey;
	return t ? game.i18n.localize(t) : Ae(e).split("/").pop().replace(/\.[^.]+$/, "").replace(/_/g, " ");
}
function He(e = Object.keys(ze)) {
	let t = Object.entries(Re).map(([e, t]) => ({
		theme: e,
		label: game.i18n.localize(t),
		paths: []
	})), n = new Map(t.map((e) => [e.theme, e]));
	for (let t of e) n.get(Be(t)?.theme ?? "other").paths.push(t);
	return t.filter((e) => e.paths.length);
}
var D = {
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
}, Ue = 3, We = .75, Ge = [
	"--vn-nameplate-image",
	"--vn-nameplate-ratio",
	"--np-text-width",
	"--np-padding-x",
	"--np-offset-y",
	"--np-font-size"
], Ke = [
	"--np-font-family",
	"--np-font-weight",
	"--np-font-scale",
	"--np-letter-spacing"
], qe = /* @__PURE__ */ new WeakMap(), Je = /* @__PURE__ */ new Map(), Ye = 0;
function Xe(t) {
	return e(t) && Object.entries(t).every(([e, t]) => Pe.includes(e) ? t === null ? !0 : typeof t == "string" ? e === "frame" ? !0 : e === "font" ? t === "" || Object.hasOwn(D, t) : t === "" || /^#[0-9a-f]{6}$/i.test(t) : !1 : !1);
}
function Ze(e, t) {
	let n = {
		...e,
		...t
	};
	return Object.fromEntries(Object.entries(n).filter(([, e]) => e != null));
}
function Qe(e) {
	let t = (/^https?:\/\/|^\//.test(e) ? e : new URL(e, document.baseURI).href).replace(/[\n\r]/g, "");
	if (Je.has(t)) return Je.get(t);
	let n = {
		url: t,
		cfg: Be(e) ?? {},
		ratio: 0
	};
	return n.ready = new Promise((e) => {
		let r = new Image();
		r.onload = () => {
			n.ratio = r.naturalWidth && r.naturalHeight ? r.naturalWidth / r.naturalHeight : Ue, e(!0);
		}, r.onerror = () => {
			Je.delete(t), e(!1);
		}, r.src = t;
	}), Je.set(t, n), n;
}
function $e(e, { url: t, cfg: n, ratio: r }) {
	e.style.setProperty("--vn-nameplate-image", je(t)), e.style.setProperty("--vn-nameplate-ratio", String(r)), e.style.setProperty("--np-text-width", `${n.textWidth ?? 290}px`), e.style.setProperty("--np-padding-x", `${n.paddingX ?? 0}px`), e.style.setProperty("--np-offset-y", `${n.offsetY ?? 0}px`), e.style.setProperty("--np-font-size", n.fontSize ?? "0.9em");
}
function et(e) {
	e.style.transition = "none", e.style.removeProperty("--np-fit");
	let t = 1;
	for (let n = 0; n < 4 && e.scrollWidth > e.clientWidth && t > We; n++) t = Math.max(We, t * (e.clientWidth / e.scrollWidth) * .98), e.style.setProperty("--np-fit", t.toFixed(3));
	e.style.removeProperty("transition");
}
function O(e = document) {
	e.querySelectorAll(".vn-nameplate-text").forEach(et);
}
function tt(e) {
	let t = ++Ye, n = document.documentElement, r = (r) => {
		t === Ye && (r ? $e(n, r) : Ge.forEach((e) => n.style.removeProperty(e)), document.body.classList.toggle("vn-nameplate-has-image", !!r), document.body.classList.toggle("vn-nameplate-light-panel", r?.cfg.lightPanel === !0), document.body.classList.toggle("vn-nameplate-hidden", e === Ne), O());
	};
	if (!e || e === "__hidden__") return r(null);
	document.body.classList.remove("vn-nameplate-hidden");
	let i = Qe(e);
	i.ratio ? r(i) : i.ready.then((e) => r(e ? i : null));
}
function nt(e) {
	let t = document.documentElement.style;
	/^#[0-9a-f]{6}$/i.test(e) ? t.setProperty("--np-text-color", e) : t.removeProperty("--np-text-color");
}
function rt(e) {
	let t = e && Object.hasOwn(D, e) ? D[e] : null;
	return t ? `"PQ ${t.label}", ${t.generic}` : "";
}
function it(e, t) {
	Ke.forEach((t) => e.style.removeProperty(t));
	let n = rt(t);
	if (!n) return null;
	let r = D[t];
	return e.style.setProperty("--np-font-family", n), e.style.setProperty("--np-font-weight", String(r.weight)), e.style.setProperty("--np-font-scale", String(r.scale)), e.style.setProperty("--np-letter-spacing", r.spacing), document.fonts?.load(`${r.weight} 1em ${n}`, "AaЯя").catch(() => {});
}
function at(e) {
	let t = it(document.documentElement, e);
	document.body.classList.toggle("vn-nameplate-font", !!rt(e)), O(), t?.then(() => O());
}
function ot(e, t) {
	let n = (n) => {
		qe.get(e)?.frame === t && (n ? $e(e, n) : Ge.forEach((t) => e.style.removeProperty(t)), t === void 0 ? delete e.dataset.npFrame : e.dataset.npFrame = n ? "image" : t === "__hidden__" ? "hidden" : "plain", e.classList.toggle("vn-nameplate-light-panel", n?.cfg.lightPanel === !0), O(e));
	};
	if (!t || t === "__hidden__") return n(null);
	let r = Qe(t);
	r.ratio ? n(r) : r.ready.then((e) => n(e ? r : null));
}
function st(e, t) {
	let n = qe.get(e) ?? {};
	if (qe.set(e, t), n.frame !== t.frame && ot(e, t.frame), n.font !== t.font) {
		let n = it(e, t.font);
		t.font === void 0 ? delete e.dataset.npFont : e.dataset.npFont = t.font ? "custom" : "theme", t.font === "" && e.style.setProperty("--np-font-scale", "1"), O(e), n?.then(() => {
			e.isConnected && O(e);
		});
	}
	n.color !== t.color && (t.color === void 0 ? e.style.removeProperty("--np-text-color") : e.style.setProperty("--np-text-color", t.color || "initial"));
}
// scripts/utils/text.ts
function ct(e) {
	return String(e ?? "").replace(/^(?:\p{Extended_Pictographic}|️|‍|\s)+/u, "");
}
var lt = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
function k(e) {
	return String(e ?? "").replace(/[&<>"']/g, (e) => lt[e]);
}
// scripts/visual-dialog/visual-effects/atmosphere/config/visual-types.ts
var ut = [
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
], dt = ut.flatMap(({ effects: e }) => Object.entries(e));
function ft(e) {
	return Object.fromEntries(dt.filter(([, t]) => t[e] !== void 0).map(([t, n]) => [t, n[e]]));
}
var pt = ut.map(({ id: e, label: t, effects: n }) => ({
	id: e,
	label: t,
	types: Object.keys(n)
})), mt = dt.map(([e]) => e), ht = ft("label"), gt = ft("icon"), _t = Object.fromEntries(Object.entries(ft("variants")).map(([e, t]) => [e, Object.entries(t).map(([e, t]) => ({
	id: e,
	label: t
}))])), vt = ft("tier");
function yt(e) {
	return A(e ?? "") !== "backlight";
}
var bt = {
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
}, xt = new Map([
	...Object.entries(bt).map(([e, t]) => [t, e]),
	["ethereal", "planes"],
	["void_breach:opening", "void_breach"],
	["glass_shatter:center", "glass_shatter"]
]);
function A(e) {
	if (typeof e != "string") return e;
	let t = e.endsWith(":all") ? e.slice(0, -4) : e;
	return xt.get(t) ?? t;
}
function St(e) {
	let t = A(e);
	return Object.hasOwn(bt, t) ? bt[t] : t;
}
// scripts/visual-dialog/visual-effects/fx-performance.ts
var Ct = "player-queue", wt = [
	"heavy",
	"medium",
	"light"
], Tt = {
	visual: Object.fromEntries(wt.map((e) => [e, Object.keys(vt).filter((t) => vt[t] === e)])),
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
function Et(e, t) {
	e === "visual" && (t = A(t));
	for (let n of wt) if (Tt[e]?.[n]?.includes(t)) return n;
	let [n, r] = t.split(":");
	return r ? Et(e, n) : "medium";
}
function Dt(e, t) {
	try {
		return game.settings.get(Ct, e) ?? t;
	} catch {
		return t;
	}
}
var Ot = { charfx: { holy_radiant: "holy" } };
function kt(e) {
	if (typeof e == "string" && e.startsWith("visual:")) {
		let t = A(e.slice(7));
		return t === "none" ? null : `visual:${t.split(":")[0]}`;
	}
	if (typeof e != "string" || !e.startsWith("particle:")) return e;
	let t = Oe(e.slice(9));
	return t === "none" ? null : `particle:${t}`;
}
function At(e, t) {
	if (!t || t === "none") return !1;
	let n = Dt("fxDisabled", []);
	if (!Array.isArray(n)) return !1;
	if (e === "particle") {
		let [e, r = "all"] = Ee(t).split(":");
		return n.some((t) => {
			let n = kt(t);
			return n === `particle:${e}` || n === `particle:${e}:${r}`;
		});
	}
	if (e === "visual") {
		let [e] = A(String(t)).split(":");
		return n.some((t) => kt(t) === `visual:${e}`);
	}
	let r = String(t).split(":")[0];
	return r = Ot[e]?.[r] ?? r, n.includes(`${e}:${r}`);
}
function jt() {
	let e = Number(Dt("particleIntensityMax", 30));
	return Number.isFinite(e) && e >= 1 ? Math.min(Math.floor(e), 30) : 30;
}
// scripts/visual-dialog/visual-effects/character-fx/portrait-motion.ts
var Mt = [
	.25,
	.1,
	.25,
	1
], Nt = [
	.22,
	.61,
	.36,
	1
], Pt = [
	0,
	0,
	.58,
	1
], Ft = [
	.55,
	0,
	1,
	.45
];
function It(e, t, n) {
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
function Lt(e, t, n, r) {
	let i = n ? 0 : 4, a = n ? 1 : .97, o = 0, s = i, c = a, l, u = (e) => v(Mt, e), d = u(t);
	switch (l = d, e) {
		case "left":
		case "right":
			o = y(e === "left" ? -60 : 60, 0, d), s = y(0, i, d);
			break;
		case "drop":
			l = v(Nt, t), s = y(-80, i, l);
			break;
		case "rise":
			s = y(80, i, d);
			break;
		case "pop":
			l = v(Nt, t), c = y(.8, a, l);
			break;
		case "dramatic": {
			let e = t >= .72, n = u(e ? (t - .72) / .28 : t / .72);
			s = e ? y(i - 6, i, n) : y(32, i - 6, n), c = e ? y(a * .98, a, n) : y(1.18, a * .98, n), l = u(Math.min(1, t / .25));
			break;
		}
		case "shadow":
			s = y(i + 20, i, v(Pt, t)), l = v(Pt, Math.min(1, t / .25));
			break;
		case "exit": {
			let e = v(Ft, t);
			s = y(i, 10, e), l = 1 - e;
			break;
		}
	}
	return {
		x: o,
		y: s,
		scaleX: c * r,
		scaleY: c,
		alpha: l
	};
}
// scripts/visual-dialog/vn-constants.ts
var j = "player-queue", M = "vnPresets", Rt = "vnFolders", zt = "vnActorNameplates", Bt = {
	teleport: 1500,
	rift: 1900
}, Vt = (e) => Object.hasOwn(Bt, e), Ht = [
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
	...Object.keys(Bt)
], Ut = "fade", Wt = (e) => typeof e == "string" && Ht.includes(e) ? e : Ut, N = {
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
}, Gt = new Set(Object.values(N).flatMap((e) => "motion" in e ? [e.motion] : [])), Kt = (e) => Gt.has(e), qt = (e) => Vt(e) || Kt(e), Jt = [
	"dissolve",
	"zoom",
	"blur",
	"flash",
	"black",
	"sweep",
	"orbit",
	"teleport",
	"cut"
], Yt = {
	fast: .6,
	normal: 1,
	slow: 1.6
}, P = {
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
}, F = [
	0,
	200,
	100
], I = [
	10,
	250,
	100
], Xt = {
	holy: P,
	hologram: { scan: F },
	shadow: { aura: F },
	ghost: { lift: F },
	glitch: { split: F },
	fire: { aura: F },
	ice: { frost: F },
	gold: { shine: F },
	stone: { relief: F },
	glass: { rim: F },
	xray: { exposure: [
		30,
		170,
		100
	] },
	memory: { sepia: F },
	old_film: { grain: F },
	dream: { haze: F },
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
	rage: { shake: F },
	possessed: { smoke: F },
	drunk: { sway: F },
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
	vhs: { split: F },
	arcane: {
		...P,
		speed: I
	},
	orbs: {
		...P,
		speed: I
	},
	archmage: {
		...P,
		speed: I
	},
	psionic: {
		...P,
		speed: I
	},
	astral_orbits: {
		...P,
		speed: I
	},
	binding_seal: {
		...P,
		speed: I
	},
	reality_rift: {
		...P,
		speed: I
	}
};
function Zt(e) {
	return Xt[d(e)] ?? {};
}
function Qt(t) {
	let n = {};
	if (!e(t)) return n;
	typeof t.color == "string" && /^#[0-9a-f]{6}$/i.test(t.color) && (n.color = t.color.toLowerCase()), n.color && r(t.strength) && Math.round(t.strength) < 100 && (n.strength = Math.max(0, Math.round(t.strength)));
	for (let [i, a] of Object.entries(Xt)) {
		let o = t[i];
		if (e(o)) for (let [e, [t, s, c, l = 1]] of Object.entries(a)) {
			if (!r(o[e])) continue;
			let a = Math.min(s, Math.max(t, Number((Math.round(o[e] / l) * l).toFixed(1))));
			if (a !== c) {
				let t = n[i] ??= {};
				typeof t == "object" && (t[e] = a);
			}
		}
	}
	return n;
}
function $t(e) {
	let t = Object.entries(e ?? {}).map(([e, t]) => [e, Qt(t)]);
	return Object.fromEntries(t.filter(([, e]) => Object.keys(e).length));
}
function en(e, t) {
	let n = d(e), r = t?.[n], i = r && typeof r == "object" ? r : {}, a = t?.strength === 0 ? null : t?.color, o = a ? a.slice(1).match(/../g).map((e) => parseInt(e, 16) / 255) : null, s = Zt(e), c = Object.hasOwn(s, "size") ? null : Object.keys(s)[0];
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
var L = /* @__PURE__ */ new Map(), tn = 4194304, nn = 12, R, rn, an, on, z, sn;
function cn(e) {
	let t = e.querySelector(":scope > .vn-character-fx");
	if (t) return t;
	let n = e.querySelector(":scope > img.vn-character-img");
	return n ? (t = document.createElement("div"), t.className = "vn-character-fx", n.before(t), t.append(n), t) : null;
}
function ln(e) {
	if (!e.isConnected || e.classList.contains("vn-character-hidden") || e.closest(".vn-lite")) return;
	let t = e.querySelector("img.vn-character-img");
	if (!t || ["gif", "apng"].includes(ee(t.src)) || /^data:image\/(?:gif|apng)[;,]/i.test(t.src)) return;
	let n = cn(e);
	if (n) return L.has(n) || pn(n, t, null, null), L.get(n);
}
async function un(e) {
	let t = ln(e);
	return !t || t.status === "failed" ? !1 : (t.status === void 0 && (t.loading = xn(t)), await t.loading, B(t) && t.status === "ready");
}
function dn(e, t, n, r) {
	let i = e.querySelector(":scope > .vn-character-fx");
	if (!i) return;
	let a = L.get(i);
	if (a?.status !== "ready") return;
	let o = t !== "exit" && !Kt(t), s = a.transition = {
		type: t,
		duration: n,
		elapsed: ue(),
		onComplete: r
	};
	return o && (i.dataset.portraitPending = ""), a.dirty = !0, V(), () => {
		let t = L.get(i);
		return t?.transition === s && B(t) && Tn(t) && !document.hidden && !e.closest(".minimized");
	};
}
function fn(e) {
	let t = e.querySelector(":scope > .vn-character-fx");
	if (!t) return;
	let n = L.get(t);
	if (!n) return;
	if (!n.transition) {
		n.base || gn(t);
		return;
	}
	let r = n.transition.type;
	delete n.transition, Cn(n.renderer, r), delete t.dataset.portraitPending, delete t.dataset.portraitExitFrame, n.base ? (n.dirty = !0, V()) : gn(t);
}
function pn(e, t, n, r, i) {
	let a = en(n ?? "", i), o = t.src, s = L.get(e);
	if (s?.url === o && s.base === n && s.variant === r && s.img === t) {
		s.settings = i, JSON.stringify(s.options) !== JSON.stringify(a) && (s.options = a, s.dirty = !0, V());
		return;
	}
	let c = e.parentElement;
	if (!c) return;
	let l = c.dataset.tokenId, u = n && l ? x(`portrait-timing|${l}`)() * nn : 0;
	n && (sn ??= !!(game.settings.get("player-queue", "randomizePortraitFxPhase") ?? !0));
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
	L.set(e, d), s && _n(s), d.transition && d.transition.type !== "exit" && !Kt(d.transition.type) && (e.dataset.portraitPending = ""), an || (an = new MutationObserver((e) => {
		if (e.some((e) => e.removedNodes.length)) for (let { layer: e, img: t } of L.values()) e.isConnected && t.parentElement === e || gn(e);
	}), an.observe(document.body, {
		childList: !0,
		subtree: !0
	}), on = matchMedia("(prefers-reduced-motion: reduce)"), on.addEventListener("change", En), window.addEventListener("resize", En)), d.resize = new ResizeObserver(([{ contentRect: e }]) => {
		d.width = e.width, d.height = e.height, d.dirty = !0, V();
	}), d.resize.observe(t), d.changes = new MutationObserver(() => {
		t.src === o ? (c.classList.contains("vn-character-hidden") && (d.lastDraw = null), d.dirty = !0, V()) : pn(e, t, n, r, d.settings);
	}), d.changes.observe(d.character, { attributeFilter: n === "living_engraving" ? ["class", "style"] : ["class"] }), d.changes.observe(t, { attributeFilter: ["src"] }), n === "vhs" && d.overlay && d.changes.observe(d.overlay, { attributeFilter: ["class"] });
}
function mn(e) {
	let t = L.get(e);
	t?.base && (t.transition && qt(t.transition.type) && !e.closest(".vn-lite") ? pn(e, t.img, null, null) : gn(e));
}
function hn(e) {
	sn = e, En();
}
function gn(e) {
	let t = L.get(e);
	t && (L.delete(e), Cn(t.renderer, t.transition?.type), _n(t), wn(t.transition || !t.base ? 250 : 0), L.size || (an?.disconnect(), an = null, on.removeEventListener("change", En), window.removeEventListener("resize", En), z != null && cancelAnimationFrame(z), z = null));
}
function _n(e) {
	e.resize?.disconnect(), e.changes?.disconnect(), vn(e);
}
function vn(e) {
	delete e.layer.dataset.portraitPending, delete e.layer.dataset.portraitExitFrame, delete e.layer.dataset.portraitReady, delete e.layer.dataset.glassReady, e.carrier?.remove(), e.effect?.destroy(), e.carrier = e.canvas = e.target = e.effect = e.renderer = null;
}
function yn() {
	if (clearTimeout(rn), R) return R;
	let e = R = import("./portrait-surface-CH6dkfOA.js").then(({ PortraitRenderer: t }) => t.create(() => {
		if (R === e) {
			console.error("VN: Pixi portrait WebGL context lost");
			for (let e of L.values()) (e.status === "loading" || e.status === "ready") && (vn(e), e.status = "failed");
			bn();
		}
	}));
	return e;
}
function bn() {
	clearTimeout(rn);
	let e = R;
	R = null, e?.then((e) => e.destroy(), () => {});
}
function B(e) {
	return L.get(e.layer) === e && e.layer.isConnected && e.img.parentElement === e.layer && e.img.src === e.url;
}
async function xn(e) {
	try {
		e.status = "loading";
		let t = e.img, n = new URL(e.url);
		(n.protocol === "https:" || n.protocol === "http:") && n.origin !== location.origin && t.crossOrigin === null && (t = new Image(), t.crossOrigin = "anonymous", t.src = e.url);
		let [r, i] = await Promise.all([
			e.base ? e.base === "glass" ? import("./glass-portrait-mesh-CUHDf6tj.js") : import("./portrait-mesh-DuBkNjoj.js") : import("./portrait-surface-CH6dkfOA.js"),
			yn(),
			t.decode()
		]);
		if (!B(e)) return;
		let a = e.base === "glass";
		if (!B(e) || e.status !== "loading") return;
		let o = document.createElement("div");
		o.className = "vn-character-img vn-fx-portrait" + (a ? " vn-fx-glass-portrait" : ""), e.base || o.classList.add("vn-fx-portrait-plain"), o.setAttribute("aria-hidden", "true");
		let s = document.createElement("canvas"), c = s.getContext("bitmaprenderer");
		if (!c) throw Error("Bitmap renderer unavailable for portrait effects");
		o.append(s), e.carrier = o, e.canvas = s, e.target = c;
		let { url: l, base: u, variant: d } = e;
		e.effect = "PlainPortrait" in r ? new r.PlainPortrait(t) : "GlassPortraitMesh" in r ? new r.GlassPortraitMesh(t, d ? `${l}|${d}` : l, d === "large" || d === "fine" ? d : "default") : new r.PortraitMesh(t, l, u, d ?? ""), e.renderer = i, e.dirty = !0, e.status = "ready", V();
	} catch (t) {
		B(e) && Sn(e, t);
	}
}
function Sn(e, t) {
	console.error("VN: Pixi portrait rendering failed", t), e.status = "failed", Cn(e.renderer, e.transition?.type), vn(e), wn();
}
function Cn(e, t) {
	e && t && qt(t) && ([...L.values()].some((e) => e.status !== "failed" && e.transition && qt(e.transition.type)) || e.clearTransition());
}
function wn(e = 0) {
	[...L.values()].some((e) => e.status === "loading" || e.status === "ready") || (e && R ? (clearTimeout(rn), rn = setTimeout(() => wn(), e)) : bn());
}
function Tn(e) {
	return !!(e.base || e.transition) && !!e.width && !!e.height && !e.character.classList.contains("vn-character-hidden") && (e.status === void 0 || e.status === "ready" && (e.base !== "living_engraving" || e.character.style.visibility !== "hidden") && (e.dirty || e.transition && !e.transition.done || !on.matches && e.effect?.animated !== !1));
}
function En() {
	for (let e of L.values()) e.dirty = !0;
	V();
}
function V() {
	z == null && [...L.values()].some(Tn) && (z = requestAnimationFrame(Dn));
}
function Dn(e) {
	z = null;
	for (let t of L.values()) if (B(t) && Tn(t)) {
		if (t.status === void 0) t.loading = xn(t);
		else try {
			On(t, e);
		} catch (e) {
			Sn(t, e);
		}
	}
	V();
}
function On(e, t) {
	let { effect: n, renderer: r, width: i, height: a, target: o, carrier: s, canvas: c, character: l } = e;
	if (!n || !r || !o || !s || !c || !i || !a) return;
	let u = e.transition, d = !!u && qt(u.type), f = !!u && Kt(u.type);
	if (!u && !e.dirty && e.lastDraw != null && t - e.lastDraw < (n.frameInterval ?? 0)) return;
	let p = l.classList.contains("active"), m = !on.matches, h = l.classList.contains("vn-entering"), g = h || l.classList.contains("vn-exiting"), _ = e.overlay?.classList.contains("vn-lite") ?? !1, [v, y, b = y] = n.padding(i, a, e.options), x = Math.ceil(i + 2 * v), S = Math.ceil(a + y + b), [ee, te, ne] = u ? It(u.type, d ? i : x, d ? a : S) : [
		0,
		0,
		0
	], C = x + 2 * ee, w = S + te + ne, T = Math.min(devicePixelRatio, 2, r.maxBitmapEdge / Math.max(C, w), Math.sqrt(tn / (C * w))), re = e.drawnWidth !== i || e.drawnHeight !== a || e.resolution !== T || e.padX !== v || e.padY !== y || e.padBottom !== b;
	if (m && e.lastDraw != null) {
		let r = p ? 1 : n.inactivePlaybackRate ?? 1 / 1.8;
		e.seconds += Math.min(t - e.lastDraw, 100) * r * e.options.speed / 1e3;
	}
	e.lastDraw = m ? t : null, re && (e.drawnWidth = i, e.drawnHeight = a, e.resolution = T, e.padX = v, e.padY = y, e.padBottom = b, n.resize({
		width: i,
		height: a,
		padX: v,
		padY: y,
		resolution: T,
		scaleX: Math.round(x * T) / x,
		scaleY: Math.round(S * T) / S
	}));
	let ie = m ? e.seconds + (sn ? e.phase : 0) : 0, ae = n.update({
		options: e.options,
		seconds: ie,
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
		dirty: e.dirty || re
	});
	if (e.dirty = !1, !ae && (!u || u.done)) return;
	let E;
	if (u) {
		let r = u.duration > 0 ? Math.min(1, u.elapsed(t) / u.duration) : 1, o = (l.style.getPropertyValue("--flip-x") || e.img.style.getPropertyValue("--flip-x")) === "-1" ? -1 : 1;
		if (E = {
			...Lt(u.type, d ? 1 : r, p, o),
			padX: ee,
			padY: te,
			padBottom: ne,
			pivotX: v + i / 2,
			pivotY: y + a
		}, d && m && !_ && (r < 1 || f)) {
			let [t, i, a, o] = "uniforms" in n ? n.uniforms.uImage : n.rect, { pivotX: s, pivotY: c, scaleX: l, scaleY: d, y: m } = E, h = f && !p && !e.overlay?.classList.contains("vn-no-dim"), g = e.overlay?.classList.contains("vn-camera-dof");
			E.cinematic = {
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
	let oe = `${v + ee},${y + te},${C},${w},${T}`;
	if (e.output !== oe && (e.output = oe, c.width = Math.round(C * T), c.height = Math.round(w * T), s.style.setProperty("--portrait-pad-x", `${v + ee}px`), s.style.setProperty("--portrait-pad-y", `${y + te}px`), s.style.setProperty("--portrait-surface-w", `${C}px`), s.style.setProperty("--portrait-surface-h", `${w}px`)), r.draw(n, o, x, S, T, re, E), s.toggleAttribute("data-portrait-motion", !!E), e.layer.toggleAttribute("data-portrait-exit-frame", f && !!E?.cinematic), delete e.layer.dataset.portraitPending, !s.isConnected && (e.layer.append(s), e.layer.dataset.portraitReady = "", e.base === "glass" && (e.layer.dataset.glassReady = ""), !s.classList.contains("vn-fx-glass-portrait") || g)) {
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
var kn = "vn-character-fx", An = (e) => typeof e == "string" && e !== "none" && _.includes(e) && !At("charfx", e), jn = class {
	static normalize(e) {
		return g(e);
	}
	static wrapHTML(e) {
		return `<div class="${kn}">${e}</div>`;
	}
	static apply(e, t, n) {
		let r = e.querySelector(`:scope > .${kn}`);
		if (!An(t)) {
			r && (mn(r), delete r.dataset.fx, delete r.dataset.fxVariant);
			return;
		}
		r ??= cn(e);
		let i = r?.querySelector(":scope > img.vn-character-img");
		if (!r || !i) return;
		let [a, o] = t.split(":");
		r.dataset.fx = a, o ? r.dataset.fxVariant = o : delete r.dataset.fxVariant, pn(r, i, a, o, n);
	}
};
// scripts/visual-dialog/presets/vn-collection-delta.ts
function H(e, t) {
	if (e === t) return !0;
	if (!e || !t || typeof e != "object" || typeof t != "object" || Array.isArray(e) !== Array.isArray(t)) return !1;
	let n = Object.keys(e);
	return n.length === Object.keys(t).length && n.every((n) => Object.hasOwn(t, n) && H(Reflect.get(e, n), Reflect.get(t, n)));
}
function Mn(e, t, n, r) {
	let i = Object.create(null), a = [];
	if (!n && r !== void 0) H(Reflect.get(e, r), Reflect.get(t, r)) || (i[r] = Reflect.get(t, r));
	else if (!n) {
		for (let n of Object.keys(t)) H(Reflect.get(e, n), Reflect.get(t, n)) || (i[n] = Reflect.get(t, n));
		for (let n of Object.keys(e)) Object.hasOwn(t, n) || a.push(n);
	}
	return {
		changes: i,
		removed: a
	};
}
// scripts/visual-dialog/presets/vn-store.ts
var Nn = /* @__PURE__ */ new Set([
	M,
	Rt,
	zt,
	"favoriteActors"
]), Pn = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
function Fn(e, t) {
	if (t === void 0) return structuredClone(e);
	let n = { ...e };
	return Object.hasOwn(e, t) && Reflect.set(n, t, structuredClone(Reflect.get(e, t))), n;
}
var U = class {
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
		return Nn.has(e) ? this._serialize(this._chains, e, async () => {
			if (!game.user.isGM) throw Error("Only a GM can edit VN collections");
			let r = null;
			for (let i = 0; i < 16; i++) {
				if (this.isHost) {
					let i = await this._serialize(this._hostChains, e, async () => {
						if (!this.isHost) return null;
						if (!game.user.isGM) throw Error("Only a GM can edit VN collections");
						let r = this._current(e), i = Fn(r, n), a = this._apply(t, i), o = n === void 0 ? !H(r, i) : !H(Reflect.get(r, n), Reflect.get(i, n));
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
				let o = Fn(i, n), s = this._apply(t, o), { changes: c, removed: l } = Mn(i, o, s.skipped, n), u = await this._request({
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
		if (Object.keys(t).some((e) => Pn.has(e))) throw Error("Invalid collection id");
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
	static async handleRequest(t, n) {
		if (!this.isHost) return {
			ok: !1,
			reason: "not-host"
		};
		if (!n || !game.users.get(n)?.isGM) return {
			ok: !1,
			reason: "forbidden"
		};
		if (!e(t) || !Nn.has(t.key)) return {
			ok: !1,
			reason: "invalid"
		};
		let { key: r, read: i, version: a, changes: o, removed: s } = structuredClone(t);
		return i !== !0 && (typeof a != "string" || !e(o) || !Array.isArray(s) || [...Object.keys(o), ...s].some((e) => typeof e != "string" || Pn.has(e))) ? {
			ok: !1,
			reason: "invalid"
		} : this._serialize(this._hostChains, r, async () => {
			if (!this.isHost) return {
				ok: !1,
				reason: "not-host"
			};
			if (!n || !game.users.get(n)?.isGM) return {
				ok: !1,
				reason: "forbidden"
			};
			let t = this._current(r), c = this._versions.get(r);
			if (c && H(c.base, t) || (c = {
				version: crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(4)).join("-"),
				base: structuredClone(t)
			}, this._versions.set(r, c)), i === !0 || a !== c.version) return {
				...i === !0 ? { ok: !0 } : {
					ok: !1,
					reason: "conflict"
				},
				version: c.version,
				current: structuredClone(t)
			};
			if (!Array.isArray(s) || !e(o)) return {
				ok: !1,
				reason: "invalid"
			};
			if (!s.length && !Object.keys(o).length) return { ok: !0 };
			let l = {
				...t,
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
		return this._invalidators.set(e === "presets" ? M : Rt, t), (n, r, i) => {
			t();
			let a = typeof i == "string" ? i !== game.user.id : Date.now() - this.lastLocalWrite > 1500;
			Hooks.callAll("vnStoreChanged", {
				kind: e,
				remote: a
			});
		};
	}
}, In = "pqNameplatePreferencesChanged", Ln = {
	all: "rememberNameplatesAll",
	linked: "rememberNameplatesLinked",
	players: "rememberNameplatesPlayers"
};
function Rn() {
	let e = () => Hooks.callAll(In);
	for (let t of Object.values(Ln)) game.settings.register(j, t, {
		name: `settings.${t}.name`,
		hint: `settings.${t}.hint`,
		scope: "world",
		config: !1,
		type: Boolean,
		default: !1,
		onChange: e
	});
	game.settings.register(j, zt, {
		name: "Actor nameplate preferences",
		scope: "world",
		config: !1,
		type: Object,
		default: {},
		onChange: e
	});
}
function zn(e) {
	return game.settings.settings?.has(`player-queue.${e}`) ? game.settings.get(j, e) : void 0;
}
function Bn() {
	let t = !!zn(Ln.all), n = !!zn(Ln.linked), r = !!zn(Ln.players), i = new Set(r ? game.users.contents.filter((e) => !e.isGM).map((e) => e._source?.character ?? e.character?.id).filter(Boolean) : []), a = t || n || r ? zn("vnActorNameplates") ?? {} : {};
	return {
		all: t,
		linked: n,
		playerActors: i,
		entries: e(a) ? a : {}
	};
}
function Vn(e, t, n) {
	return !!t && (e.all || e.linked && n || e.playerActors.has(t));
}
function Hn(t, n) {
	if (!n) return {};
	let r = t.entries[n];
	return e(r) && Vn(t, n, r.linked === !0) && Xe(r.style) ? r.style : {};
}
async function Un(e, t, n, r) {
	if (!game.user.isGM || !Vn(Bn(), e, t)) return;
	let i = Pe.filter((e) => r[e] !== void 0 && r[e] !== n[e]);
	i.length && await U.mutate(zt, (n) => {
		let a = Object.hasOwn(n, e) ? n[e]?.style : null, o = Xe(a) ? { ...a } : {};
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
function Wn() {
	return (globalThis.game?.cards?.contents ?? []).filter((e) => e.type === "deck" && e.visible !== !1).sort((e, t) => e.name.localeCompare(t.name) || e.id.localeCompare(t.id));
}
function Gn(e) {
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
var W = (e) => () => e, Kn = (e) => ({
	key: "motion",
	modes: W(e)
}), qn = { angle: {
	min: -180,
	max: 180,
	step: 5,
	default: 0
} }, Jn = [Kn(["classic", "flutter"])], Yn = {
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
}, Xn = { fish: [
	"koi",
	"goldfish",
	"minnows",
	"tropical"
] }, Zn = [
	"common",
	"magic",
	"legendary"
], Qn = (e) => (e ?? "").split(":")[1] ?? "all", $n = (e, t = "all") => Object.hasOwn(Yn, e) && Object.hasOwn(Yn[e], t) ? Yn[e][t] : null, er = (e, t) => t === void 0 ? Object.values(Yn[e] ?? {}).flatMap((e) => Xn[e] ?? []) : Xn[$n(e, t) ?? ""] ?? [], tr = {
	feathers: Jn,
	page_scraps: Jn,
	confetti: Jn,
	sakura: Jn,
	glass_dust: [Kn(["classic", "fall"])],
	clover: [{
		key: "leaflets",
		modes: W([
			"3",
			"4",
			"5"
		])
	}],
	cards: [{
		key: "deck",
		applies: (e) => e === "custom",
		modes: () => ["", ...Wn().map((e) => e.id)],
		validate: (e) => typeof e == "string" && /^[a-zA-Z0-9]{16}$/.test(e)
	}],
	animals: [{
		key: "species",
		modes: (e, t) => er("animals", t)
	}, {
		key: "view",
		modes: W(["side", "top"])
	}],
	insects: [{
		key: "view",
		modes: W(["side", "top"]),
		applies: (e) => $n("insects", e) !== "midges"
	}],
	weapons: [
		{
			key: "quality",
			modes: W(Zn)
		},
		{
			key: "motion",
			modes: W([
				"fall",
				"hover",
				"volley"
			])
		},
		{
			key: "spin",
			modes: W(["on", "off"])
		},
		{
			key: "tumble",
			modes: W(["off", "on"]),
			applies: (e) => e !== "arrows"
		},
		{
			key: "angle",
			range: qn.angle
		}
	]
}, nr = (e) => Object.hasOwn(tr, e) ? tr[e] : [], rr = (e, t) => e && typeof e == "object" && Object.hasOwn(e, t) ? e[t] : void 0, ir = (e, t) => typeof t == "number" && Number.isFinite(t) && t >= e.min && t <= e.max && Number.isInteger((t - e.min) / e.step);
function ar(e, t, n) {
	let r = {}, i = {}, a = {}, o = {};
	for (let s of nr(e)) {
		let { key: e } = s;
		if (s.applies && !s.applies(n, r)) {
			r[e] = null, i[e] = [];
			continue;
		}
		if (s.range) {
			let n = rr(t, e), c = ir(s.range, n) ? n : s.range.default;
			r[e] = c, i[e] = [], a[e] = s.range, c !== s.range.default && (o[e] = c);
			continue;
		}
		let c = s.modes(r, n), l = rr(t, e), u = typeof l == "string" && (c.includes(l) || s.validate?.(l)) ? l : c[0] ?? null;
		r[e] = u, i[e] = c, u !== null && u !== c[0] && (o[e] = u);
	}
	return {
		values: r,
		modes: i,
		ranges: a,
		stored: o
	};
}
function or(e) {
	let t = (e ?? "").split(":")[0];
	return nr(t).length ? t : null;
}
function sr(e, t) {
	let n = or(e);
	return n ? ar(n, rr(t, n), Qn(e)) : {
		values: {},
		modes: {},
		ranges: {},
		stored: {}
	};
}
var cr = (e, t) => sr(e, t).values, lr = (e, t, n) => cr(e, t)[n] ?? null, ur = (e, t) => String(lr(e, t, "motion") ?? "classic"), dr = (e, t, n) => sr(e, t).modes[n] ?? [], fr = (e, t, n) => sr(e, t).ranges[n] ?? null, pr = (e, t) => {
	let { modes: n, ranges: r } = sr(e, t);
	return Object.values(n).some((e) => e.length) || Object.keys(r).length > 0;
};
function mr(e, t) {
	let n = or(e), r = n && $n(n, Qn(e));
	if (!r) return null;
	let { species: i, quality: a, view: o, spin: s, tumble: c, angle: l } = cr(e, t), u = String(i ?? a ?? ""), d = Xn[r]?.[0] ?? Zn[0];
	return {
		type: r,
		variant: u && u !== d ? u : void 0,
		view: String(o ?? "side"),
		spin: s !== "off",
		tumble: c === "on",
		angle: Number(l ?? 0)
	};
}
function hr(e, t) {
	if (!t || typeof t != "object" || Array.isArray(t)) return !1;
	let n = Object.keys(t), r = nr(e);
	if (!n.length || !n.every((e) => r.some((t) => t.key === e))) return !1;
	let i = {};
	for (let { key: e, modes: n, range: a, validate: o } of r) {
		let r = rr(t, e);
		if (a) {
			if (r !== void 0 && !ir(a, r)) return !1;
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
function gr(e, t, n, r) {
	if (!n) return e;
	let i = or(t);
	if (!i) return e;
	let a = Qn(t), o = e[i], s = ar(i, o, a);
	if (s.ranges[n] && (r = Number(r)), !(s.ranges[n] ? ir(s.ranges[n], r) : typeof r == "string" && s.modes[n]?.includes(r)) || (rr(o, n) ?? s.values[n]) === r) return e;
	let { stored: c } = ar(i, {
		...o,
		[n]: r
	}, a), l = { ...e };
	return Object.keys(c).length ? l[i] = c : delete l[i], l;
}
// scripts/visual-dialog/overlay/vn-caption.ts
var _r = D, vr = [
	"dark",
	"glass",
	"parchment",
	"frame",
	"none"
], yr = ["bottom", "top"], br = {
	font: "default",
	color: "auto",
	box: "dark",
	position: "bottom"
}, xr = {
	font: (e) => e === "default" || Object.hasOwn(_r, e),
	color: (e) => e === "auto" || /^#[0-9a-f]{6}$/i.test(e),
	box: (e) => vr.includes(e),
	position: (e) => yr.includes(e)
};
function Sr(t) {
	return e(t) && Object.entries(t).every(([e, t]) => l(t) && Object.hasOwn(xr, e) && xr[e](t));
}
function Cr(e) {
	return Sr(e) ? { ...e } : {};
}
function wr(e, t) {
	return {
		...br,
		...Cr(e),
		...Cr(t)
	};
}
function Tr(e) {
	return e.color === "auto" ? e.box === "parchment" ? "#3d2b1f" : "#f2f4f8" : e.color;
}
function Er(e, t) {
	let n = wr(t);
	e.dataset.captionBox = n.box, e.dataset.captionPosition = n.position, e.style.setProperty("--vn-caption-color", Tr(n));
	let r = _r[n.font];
	e.style.setProperty("--vn-caption-font", rt(n.font) || "inherit"), e.style.setProperty("--vn-caption-weight", String(r?.weight ?? "inherit"));
}
// scripts/visual-dialog/visual-effects/atmosphere/config/visual-color-controls.ts
var Dr = {
	visualBrightness: {
		...ie.brightness,
		label: "vn.frame.brightness"
	},
	visualContrast: {
		...ie.contrast,
		label: "vn.frame.contrast"
	},
	visualSaturation: {
		...ie.saturation,
		label: "vn.frame.saturation"
	},
	visualTemperature: {
		...ie.temperature,
		label: "vn.frame.temperature",
		unit: ""
	}
};
// scripts/visual-dialog/media/vn-audio-utils.ts
function Or(e) {
	return e.musicTracks ?? (e.musicUuid ? [{
		uuid: e.musicUuid,
		loop: !0
	}] : []);
}
function kr(e) {
	let t = /* @__PURE__ */ new Set();
	return e.filter(({ uuid: e }) => e && !t.has(e) && t.add(e)).map(({ uuid: e, loop: t, volume: n, muted: r }) => ({
		uuid: e,
		loop: t,
		...typeof n == "number" && Number.isFinite(n) ? { volume: Math.max(0, Math.min(1, n)) } : {},
		...r === !0 ? { muted: r } : {}
	}));
}
function Ar(e) {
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
function jr(e) {
	return Math.round((globalThis.foundry?.audio?.AudioHelper?.volumeToInput?.(e) ?? e) * 100);
}
function Mr(e) {
	return globalThis.foundry?.audio?.AudioHelper?.inputToVolume?.(e / 100) ?? e / 100;
}
function Nr(e) {
	return e.volume ?? Ar(e.uuid)?.sound.volume ?? 1;
}
var Pr = {
	music: "globalPlaylistVolume",
	environment: "globalAmbientVolume",
	interface: "globalInterfaceVolume"
};
function Fr(e) {
	let { sound: t, playlist: n } = Ar(e) ?? {}, r = t?.channel || n?.channel;
	return r && r in Pr ? r : "music";
}
function Ir(e) {
	let t = game.settings.get("core", Pr[e]);
	return typeof t == "number" ? t : 1;
}
var Lr = class {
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
	async play(e, t) {
		this.track = e, this.ended = t;
		let { uuid: n } = e, { sound: r, playlist: i } = Ar(n) ?? {};
		if (!r?.path) return game.user.isGM && globalThis.ui?.notifications?.warn(game.i18n.localize("vn.sounds.trackNotFound")), this.failed = !0, t();
		this.level = e.volume ?? r.volume ?? 1;
		try {
			let e = game.audio, n = r.channel || i?.channel || "music";
			if (e.locked && await e.unlock, this.cancelled) return;
			let a = this.sound = e.create({
				src: r.path,
				context: e[n] ?? e.music,
				singleton: !1
			});
			if (a.addEventListener("end", t, { once: !0 }), await a.load(), this.cancelled) return;
			if (a.failed) throw Error("Foundry could not load this sound");
			this.ready = !0, this.pending = this._applyPosition(), await this.pending;
		} catch (e) {
			this.cancelled || console.warn("[VN] Audio unavailable", n, e), this.failed = !this.cancelled, t();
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
	setVolume(e) {
		this.level = e, this.sound?.playing && (this.sound.volume = e);
	}
	stop() {
		this.cancelled = !0, this.sound && this.sound.stop().catch((e) => console.warn("[VN] Audio stop", e));
	}
};
// scripts/visual-dialog/scene/vn-scene-contract.ts
function G(e) {
	let t = Number(e);
	return Number.isFinite(t) ? b(Math.round(t * 10) / 10, 0, 360) : 0;
}
var Rr = [
	"left",
	"center",
	"right"
], zr = {
	MIN: .5,
	MAX: 2
}, Br = {
	MIN: .5,
	MAX: 5
}, Vr = {
	MIN: 0,
	MAX: 5
}, Hr = [
	"back",
	"front",
	"mix"
], Ur = {
	back: "fa-arrow-down",
	mix: "fa-shuffle",
	front: "fa-arrow-up"
}, Wr = [
	"flat",
	"soft",
	"deep"
], Gr = {
	flat: "fa-minus",
	soft: "fa-layer-group",
	deep: "fa-cubes-stacked"
}, Kr = (e) => Wr.includes(e) ? e : "flat", qr = (e) => b(Math.round(Number(e) || 0), -10, 10);
function Jr(e) {
	return Hr.includes(e?.particlesLayer) ? e.particlesLayer : e?.particlesForeground ? "front" : "back";
}
var Yr = (e) => l(e) && /^#[\da-f]{6}$/i.test(e), K = (e, t, n = (e) => e) => (r) => b(n(r), e, t);
function Xr(e) {
	let t = (String(e).split(".")[1] ?? "").length;
	return (n) => Number((Math.round(n / e) * e).toFixed(t));
}
function q(e, t, n = (e) => e) {
	return {
		value: e,
		check: t,
		normalize: n
	};
}
var Zr = (e = "#ffffff") => q(e, Yr, (e) => e.toLowerCase()), Qr = {
	toggle: ({ initial: e }) => q(e, i),
	range: ({ initial: e, min: t = 0, max: n = 100, step: i = 1 }) => q(e, r, K(t, n, Xr(i))),
	color: ({ initial: e }) => Zr(e),
	select: ({ initial: e, choices: t = {}, aliases: n = {} }) => q(e, (e) => l(e) && (Object.hasOwn(t, e) || Object.hasOwn(n, e)), (e) => Object.hasOwn(n, e) ? n[e] : e)
}, $r = () => q([], s(l));
function J(e, n) {
	return q({}, t(e), n);
}
var Y = {
	leftIds: $r(),
	centerIds: $r(),
	rightIds: $r(),
	presetActors: $r(),
	background: q(null, l),
	backgroundOverlay: q(!0, i),
	vignette: q(!0, i),
	groundFog: q(!0, i),
	frame: q(re, w, ce),
	portraitScale: q(1, r, K(zr.MIN, zr.MAX)),
	initialEntrance: q(Ut, l, Wt),
	characterEntrance: q(Ut, l, Wt),
	particleEffect: q("particles", l, Ee),
	visualEffect: q("none", l, A),
	particleEffectSettings: q({}, (t) => e(t) && Object.entries(t).every(([t, n]) => e(n) && hr(t, n))),
	visualAngle: q(0, r, G),
	visualLayerStrength: q(100, r, K(0, 100, Math.round)),
	visualTintColor: Zr(),
	visualTintStrength: q(0, r, K(0, 100, Math.round)),
	...Object.fromEntries(Object.entries(Dr).map(([e, t]) => [e, Qr.range(t)])),
	visualBackground: q(!0, i),
	visualForeground: q(!1, i),
	...Object.fromEntries(Object.entries(ge).map(([e, t]) => [e, Qr[t.control](t)])),
	particlesLayer: q("back", l, (e) => Jr({ particlesLayer: e })),
	particleIntensity: q(1, r, K(1, 30, Math.round)),
	particleScale: q(1, r, K(Br.MIN, Br.MAX)),
	particleOpacity: q(100, r, K(0, 100, Math.round)),
	particleSolidTexture: q(!1, i),
	particleTempo: q(1, r, K(Vr.MIN, Vr.MAX)),
	particleTintColor: Zr(),
	particleTintStrength: q(0, r, K(0, 100, Math.round)),
	particleDepth: q("flat", l, Kr),
	particleWind: q(0, r, qr),
	particleGusts: q(!0, i),
	particleWrap: q(!0, i),
	speakers: q({
		left: null,
		center: null,
		right: null
	}, t((e) => e === null || l(e)), (e) => Object.fromEntries(Rr.map((t) => [t, e[t] ?? null]))),
	flipped: J(i),
	visibility: J(l),
	charFx: J(l, (e) => g(e)),
	charFxSettings: J(e, $t),
	musicUuid: q(null, l),
	musicTracks: q(null, s((t) => e(t) && l(t.uuid) && i(t.loop) && u(t, {
		volume: r,
		muted: i
	})), kr),
	soundCues: q([], s((t) => e(t) && l(t.uuid) && u(t, {
		id: l,
		label: l
	}))),
	caption: q("", l),
	captionStyle: q({}, Sr, Cr),
	overlays: q([], o, n),
	lights: q([], me, de),
	portraitImages: J(l),
	portraitNames: J(l),
	portraitScales: J(r),
	portraitNameplates: J(Xe)
}, ei = Object.fromEntries(Object.entries(Y).map(([e, t]) => [e, t.check])), ti = Object.freeze({
	frame: re,
	backgroundOverlay: !0,
	vignette: !0,
	groundFog: !0
}), ni = (t) => e(t) && Object.entries(t).every(([e, t]) => (e === "frame" || Object.hasOwn(oe, e)) && ei[e](t)), ri = [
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
], ii = Object.freeze(Object.fromEntries(ri.map((e) => [e, Y[e].value]))), ai = (t) => e(t) && Object.entries(t).every(([e, t]) => (e === "particleEffectSettings" || ri.includes(e)) && Y[e].check(t)), oi = [
	"visualLayerStrength",
	"visualTintColor",
	"visualTintStrength",
	"visualBackground",
	"visualForeground",
	"visualAngle",
	...Object.keys(Dr),
	...Object.keys(ge)
], X = Object.freeze(Object.fromEntries(oi.map((e) => [e, Y[e].value]))), si = (t) => e(t) && Object.entries(t).every(([e, t]) => oi.includes(e) && Y[e].check(t)), ci = {
	atmosphereEffect: l,
	particlesForeground: i,
	hidden: t(i)
}, Z = [
	"leftIds",
	"centerIds",
	"rightIds"
], li = [
	...Z,
	"portraitImages",
	"portraitNames",
	"portraitScales",
	"portraitNameplates",
	"flipped",
	"visibility",
	"charFx",
	"charFxSettings"
], ui = Object.keys(Y).filter((e) => ![
	"portraitScale",
	"musicUuid",
	"musicTracks",
	"soundCues"
].includes(e));
function di(t) {
	let n = t?.transition?.portraitExit;
	return e(t) && u(t, ei) && u(t, ci) && (n == null || e(n) && l(n.tokenId) && Rr.includes(n.position) && l(n.type) && Object.hasOwn(N, n.type));
}
function fi() {
	return Object.fromEntries(Object.entries(Y).map(([e, t]) => [e, structuredClone(t.value)]));
}
function pi(e) {
	return Object.fromEntries(Object.keys(Y).map((t) => [t, structuredClone(e[t])]));
}
function mi(e) {
	if (!di(e)) throw TypeError("Invalid VN scene payload");
}
function hi(e, t, n) {
	if (!l(e)) return !1;
	let r = e.indexOf(":");
	if (r === -1) return t.includes(e);
	let i = e.slice(0, r), a = e.slice(r + 1);
	return t.includes(i) && n[i]?.some(({ id: e }) => e === a);
}
var gi = (e) => hi(e, xe, Ce), _i = (e) => hi(e, mt, _t);
function vi(e, t) {
	let n = t.particleEffect === "none" && e.particleEffect !== "none";
	(e.atmosphereEffect != null || n || t.particleEffect != null && !gi(t.particleEffect) || t.visualEffect != null && !_i(t.visualEffect)) && (t.particleEffect = "none", t.visualEffect = "none");
}
function yi(e, t) {
	function n(n) {
		let r = e[n];
		r != null && (t[n] = structuredClone(Y[n].normalize(r)));
	}
	for (let e of Object.keys(Y)) n(e);
}
function bi(e) {
	mi(e);
	let t = fi();
	return yi(e, t), vi(e, t), e.particleEffect ?? (t.particleEffect = "none"), t.particlesLayer = Jr(e), !e.visibility && e.hidden && (t.visibility = Object.fromEntries(Object.entries(e.hidden).filter(([, e]) => e === !0).map(([e]) => [e, "hidden"]))), t;
}
function xi(e) {
	mi(e);
	let t = {};
	yi(e, t), vi(e, t);
	for (let e of Z) t[e] ??= [];
	e.presetActors === null && (t.presetActors = []), e.musicUuid === null && (t.musicUuid = null);
	for (let n of ["initialEntrance", "characterEntrance"]) e[n] === null && (t[n] = Y[n].value);
	return (e.particlesLayer != null || e.particlesForeground != null) && (t.particlesLayer = Jr(e)), t;
}
function Si({ transition: e, states: t, defaultStateId: n, baseStateName: r, ...i }) {
	return {
		...i,
		leftIds: i.leftIds ?? [],
		centerIds: i.centerIds ?? [],
		rightIds: i.rightIds ?? []
	};
}
// scripts/visual-dialog/scene/vn-scene-preferences.ts
var Ci = Object.freeze({
	...fi(),
	background: "none",
	particleEffect: "none",
	particleDepth: "soft"
}), wi = "overridePresetsWithSceneDefaults", Ti = "vnSceneDefaults", Ei = [...li, "presetActors"], Di = Object.keys(Y).filter((e) => ![
	"portraitScale",
	"speakers",
	"caption",
	"captionStyle",
	"overlays",
	"lights"
].includes(e));
function Oi() {
	let e = wi;
	game.settings.register(j, e, {
		name: `settings.${e}.name`,
		hint: `settings.${e}.hint`,
		scope: "client",
		config: !1,
		type: Boolean,
		default: !1
	}), game.settings.register(j, Ti, {
		scope: "client",
		config: !1,
		type: Object,
		default: {}
	});
}
function ki(e) {
	return globalThis.game?.settings?.settings?.has(`player-queue.${e}`) ? game.settings.get(j, e) : void 0;
}
var Ai = () => JSON.stringify([game.world?.id, game.user?.id]), ji = (e, t) => JSON.stringify(e) === JSON.stringify(t);
function Mi(e) {
	let t = {}, n = {};
	for (let r of Di) {
		let i = e?.[r];
		if (r === "musicTracks" && Array.isArray(i) && !i.length) continue;
		let a = Y[r];
		if (!a.check(i) || r === "particleEffect" && !gi(i) || r === "visualEffect" && !_i(i)) continue;
		let o = a.normalize(i);
		if (Ei.includes(r)) Reflect.set(n, r, o);
		else if (r === "frame") {
			let e = Object.fromEntries(Object.entries(o).filter(([e, t]) => t !== Ci.frame[e]));
			Object.keys(e).length && (t.frame = e);
		} else ji(o, Ci[r]) || Reflect.set(t, r, o);
	}
	if (Ei.some((e) => Object.hasOwn(n, e) && !ji(n[e], Ci[e]))) for (let e of Ei) Reflect.set(t, e, n[e] ?? Ci[e]);
	return structuredClone(t);
}
function Ni() {
	return Mi(ki(Ti)?.[Ai()]);
}
function Pi(e) {
	if (!ki("overridePresetsWithSceneDefaults")) return e;
	let t = Ni();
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
		let r = bi(e);
		delete n.atmosphereEffect, n.particleEffect = t.particleEffect ?? r.particleEffect, n.visualEffect = t.visualEffect ?? r.visualEffect;
	}
	return t.leftIds && e.speakers && (n.speakers = Object.fromEntries(Rr.map((t) => {
		let r = e.speakers[t];
		return [t, n[`${t}Ids`].includes(r) ? r : null];
	}))), n;
}
var Fi = Promise.resolve();
function Ii(e) {
	let t = Ai(), n = Mi(e), r = Fi.then(async () => {
		let e = { ...ki(Ti) };
		if (Object.keys(n).length) e[t] = n;
		else if (Object.hasOwn(e, t)) delete e[t];
		else return;
		await game.settings.set(j, Ti, e);
	});
	return Fi = r.catch(() => {}), r;
}
// scripts/visual-dialog/scene/vn-scene-state.ts
var Li = class e {
	static POSITIONS = Rr;
	static SCALE_LIMITS = zr;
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
		Object.assign(this, fi(), {
			active: !1,
			minimized: !1
		});
	}
	get isActive() {
		return this.active;
	}
	toPayload() {
		return pi(this);
	}
	fromPayload(e) {
		Object.assign(this, bi(e), { active: !0 });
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
		return e.POSITIONS.some((e) => this[`${e}Ids`].length > 0);
	}
}, Ri = class {
	static ENTER_TYPES = Ht;
	static DEFAULT_ENTRANCE = Ut;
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
		this._running.get(e)?.run.abort(), ae.cancel(e);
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
	static TRANSITION_TYPES = Jt;
	static SPEEDS = Yt;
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
			cover: this.COVER_TYPES.includes(n),
			bg: n === "cut" ? 0 : Math.round(this.BG_DURATIONS[n] * r),
			exit: Math.round(this.STEP_EXIT_MS * r),
			enter: Math.round((Vt(t) ? Bt[t] : this.STEP_ENTER_MS) * r),
			stagger: Math.round(this.STEP_STAGGER_MS * r)
		};
	}
	static async enterCharacter(e, t = this.DEFAULT_ENTRANCE, n = null) {
		if (!e) return Promise.resolve();
		t = this.resolveEntrance(t), this._cleanAnimClasses(e);
		let r = e.querySelector("img.vn-character-img");
		r && (r.style.opacity = "");
		let i = Vt(t);
		if (t === "none" || n === 0 || i && matchMedia("(prefers-reduced-motion: reduce)").matches) {
			e.style.visibility = "";
			return;
		}
		if (t === "auto") {
			let n = e.closest(".vn-side");
			t = n?.classList.contains("vn-left-side") ? "left" : n?.classList.contains("vn-right-side") ? "right" : "left";
		}
		let a = n != null && Number.isFinite(n), o = a ? n : Bt[t] ?? this.ENTER_DURATIONS[t] ?? 800, s = !1;
		if (r?.getAttribute("src") && e.isConnected) {
			e.dataset.entrancePending = "", e.style.visibility = "hidden", r.loading = "eager";
			let t = new AbortController(), n = { finish: () => t.abort() };
			this._characterRuns.set(e, n);
			let i = un(e).catch(() => !1), a = await le(r.decode().then(() => !0), { signal: t.signal });
			if (a && (s = await le(i, {
				signal: t.signal,
				timeout: 1500
			}) ?? !1), this._characterRuns.get(e) !== n || (this._characterRuns.delete(e), delete e.dataset.entrancePending, e.style.visibility = "", s || fn(e), !a)) return;
		}
		if (e.style.visibility = "", !e.isConnected) return;
		i && !s && (t = "fade"), (a || i) && this._applyTimed(e, o), e.classList.add("vn-entering", `vn-entering-${t}`);
		let c = this._waitCharacter(e, o + 50, !0);
		if (s) {
			let n = this._characterRuns.get(e);
			n.isRendering = dn(e, t, o, n.complete);
		}
		return c;
	}
	static exitCharacter(e, t = null, n = null) {
		if (!e) return Promise.resolve();
		if (t === 0) return this._cleanAnimClasses(e), Promise.resolve();
		let r = n && Object.hasOwn(N, n) ? N[n] : null, i = r?.duration ?? (t != null && Number.isFinite(t) ? t : 600), a = e.closest(".vn-lite") || matchMedia("(prefers-reduced-motion: reduce)").matches, o = a ? "fade" : r ? n : null, s = a ? null : r ? "motion" in r && typeof r.motion == "string" ? r.motion : null : "exit", c = r ? n : "exit", l = this._characterRuns.get(e);
		if (l?.type === c && l.promise) return l.promise;
		if (this._cleanAnimClasses(e), !s) return this._playExit(e, o, null, c, a && r ? N.fade.duration : i);
		let u = new AbortController();
		e.dataset.exitPending = "";
		let d = le(un(e), {
			signal: u.signal,
			timeout: 1500
		}).then((t) => {
			if (!u.signal.aborted && e.isConnected) return delete e.dataset.exitPending, t || fn(e), this._playExit(e, o ?? (t ? null : "fade"), t ? s : null, c, i);
		});
		return this._characterRuns.set(e, {
			type: c,
			promise: d,
			finish: () => u.abort()
		}), d;
	}
	static _playExit(e, t, n, r, i) {
		cn(e), this._applyTimed(e, i), e.classList.add("vn-exiting"), t && e.classList.add(`vn-exiting-${t}`), e.style.visibility = "";
		let a = this._waitCharacter(e, i + 32, !1, r);
		if (n) {
			let t = this._characterRuns.get(e);
			t.isRendering = dn(e, n, i, t.complete);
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
			E.isVideo(t) ? l = await this._loadVideo(t, c) : await E.ready(t, null, c);
			let s = e.querySelector(".vn-bg-layer");
			if (c.aborted || !i() || !s) return;
			r = r || this.BG_DURATIONS[n] || 1e3;
			let d = document.createElement("div");
			d.className = "vn-bg-layer vn-bg-transitioning", d.style.visibility = "hidden", d.style.transform = s.style.transform, l ? d.appendChild(l) : d.style.backgroundImage = je(t), s.insertAdjacentElement("afterend", d);
			let f = () => {
				d.className = "vn-bg-layer", d.style.visibility = "", s.parentNode && (this.releaseVideos(s), s.remove());
			}, p = () => {
				u || (u = !0, a?.());
			};
			c.addEventListener("abort", () => {
				u ? f() : d.remove();
			}, { once: !0 });
			try {
				let { playPixiBackground: e } = await import("./vn-pixi-transitions-CR38A5pS.js");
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
		let n = se(e);
		return n.preload = "auto", await te(n, {
			signal: t,
			timeoutMs: t ? void 0 : 2500
		}).catch(() => {}), t?.aborted || n.play().catch(() => {}), n;
	}
	static async cover(e, t, n) {
		let r = this._start(e), { signal: i } = r, a = Math.max(t.bg, 300), o = Math.round(a * (this.COVER_SPLIT[t.type] ?? .4)), s = a - o;
		try {
			let r = await import("./vn-pixi-transitions-CR38A5pS.js").catch((e) => {
				i.aborted || console.error("VN: Pixi curtain failed to load", e);
			});
			if (i.aborted || !e.isConnected) return;
			r ? await r.playPixiCover(e, t, o, s, n, i) : await n();
		} finally {
			this._finish(e, r);
		}
	}
	static async stage(e, t, n) {
		if (t.type === "orbit") return ae.run(e, t, n);
		if (this.LOOK_TYPES.includes(t.type)) return e?.classList.contains("minimized") || matchMedia("(prefers-reduced-motion: reduce)").matches ? n() : document.startViewTransition ? ae.run(e, t, n) : this.cover(e, {
			...t,
			type: "black"
		}, n);
		if (!e?.isConnected) return;
		if (e.classList.contains("minimized") || matchMedia("(prefers-reduced-motion: reduce)").matches || !document.startViewTransition || !CSS.supports("view-transition-class: vn-teleport-cast")) return n();
		let r = this._start(e, t.type), i = !1, a = !1, o = async () => {
			i = a = !0, await n(), a = !1;
		};
		try {
			let { playPixiTeleport: n } = await import("./vn-pixi-transitions-CR38A5pS.js");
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
		t?.type === "teleport" && t.run.abort(), ae.cancel(e);
	}
	static _applyTimed(e, t) {
		e.style.setProperty("--vn-tr-ms", `${t}ms`), e.classList.add("vn-tr-timed");
	}
	static _cleanAnimClasses(e) {
		e && (this._characterRuns.get(e)?.finish(), this._characterRuns.delete(e), delete e.dataset.exitPending, Object.hasOwn(e.dataset, "entrancePending") && (delete e.dataset.entrancePending, e.style.visibility = ""), fn(e), e.style.removeProperty("--vn-tr-ms"), e.classList.remove("vn-tr-timed", "vn-entering", "vn-exiting", ...this.ENTER_TYPES.map((e) => `vn-entering-${e}`), ...Object.keys(N).map((e) => `vn-exiting-${e}`)));
	}
}, zi = class {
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
		let o = Me();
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
}, Bi = class {
	static makeThumbnail(e, t = 240, n = 150) {
		return zi.upload(e, {
			directory: this.thumbnailDir(),
			width: t,
			height: n
		});
	}
	static thumbnailDir() {
		let e = "";
		try {
			e = String(game.settings.get("player-queue", "thumbnailFolder") || "");
		} catch {}
		return e = ke(e), e = e.trim().replace(/^\/+|\/+$/g, ""), e || `worlds/${game.world.id}/player-queue-thumbnails`;
	}
	static makeIcon(e, t = 128) {
		return zi.upload(e, {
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
function Vi(e) {
	return Array.isArray(e?.scenes) ? e.scenes.filter((e) => e && (e.id || e.name)) : e?.sceneId || e?.sceneName ? [{
		id: e.sceneId ?? null,
		name: e.sceneName ?? ""
	}] : [];
}
function Hi(e) {
	return [...new Set(Vi(e).map((e) => String(e.name ?? "").trim()).filter(Boolean))].sort((e, t) => e.localeCompare(t));
}
function Ui(e, { unique: t = !1 } = {}) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = Hi(r);
		for (let i of e.length ? t ? e.slice(0, 1) : e : [""]) n.has(i) || n.set(i, []), n.get(i).push(r);
	}
	return [...n.keys()].sort((e, t) => e ? t ? e.localeCompare(t) : -1 : 1).map((e) => ({
		key: e,
		presets: n.get(e)
	}));
}
// scripts/visual-dialog/presets/vn-migrations.ts
var Wi = [
	{
		version: "14.2.2",
		migrate(e) {
			if (e.visibility || !e.hidden) return e;
			let t = {};
			for (let [n, r] of Object.entries(e.hidden)) r === !0 && (t[n] = "hidden");
			let n = {
				...e,
				visibility: t
			};
			return delete n.hidden, n;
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
function Gi(e) {
	let t = e.version ?? "0.0.0";
	return Wi.filter((e) => foundry.utils.isNewerVersion(e.version, t)).length;
}
function Ki(e) {
	let t = e.version ?? "0.0.0", n = { ...e };
	for (let e of Wi) foundry.utils.isNewerVersion(e.version, t) && (n = e.migrate(n) ?? n);
	return Array.isArray(n.steps) && (n.steps = n.steps.map((e) => {
		let { version: n, ...r } = Ki({
			...e,
			version: t
		});
		return r;
	})), n;
}
// scripts/visual-dialog/presets/vn-import-validation.ts
var qi = {
	...ei,
	...ci,
	thumbnailData: l
}, Ji = {
	...qi,
	id: l,
	name: l
}, Yi = {
	...qi,
	id: l,
	title: l,
	autoAdvance: (e) => r(e) && e >= 0,
	inheritActors: i,
	transition: l,
	states: s((t) => e(t) && !Object.hasOwn(t, "states") && !Object.hasOwn(t, "steps") && typeof t.id == "string" && typeof t.name == "string" && u(t, Ji)),
	defaultStateId: l,
	baseStateName: l
}, Xi = {
	...Yi,
	version: l,
	type: l,
	createdAt: r,
	updatedAt: r,
	savedAt: r,
	folderId: l,
	sceneId: l,
	sceneName: l,
	scenes: s((t) => e(t) && u(t, {
		id: l,
		name: l
	})),
	tags: s(l),
	transition: l,
	transitionSpeed: l,
	preload: i
};
function Zi(t) {
	return !e(t) || !u(t, Xi) ? !1 : t.type === "sequence" || t.steps != null ? Array.isArray(t.steps) && t.steps.every((t) => e(t) && !Object.hasOwn(t, "steps") && t.type !== "sequence" && u(t, Yi)) : !0;
}
// scripts/visual-dialog/presets/vn-presets.ts
function Qi(e) {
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
function $i(e) {
	let t = Qi(e);
	if (!Array.isArray(t.steps)) return t;
	let n = /* @__PURE__ */ new Set(), r = t.steps.map((e) => {
		e = Qi(e);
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
function ea(e) {
	if (!Array.isArray(e.states)) return !1;
	let t = new Set(e.states.map((e) => e.id));
	return t.size !== e.states.length || [...t].some((e) => typeof e != "string" || !e.trim());
}
function ta(e) {
	if (!e.id || ea(e)) return !0;
	if (!Array.isArray(e.steps)) return !1;
	let t = new Set(e.steps.map((e) => e.id));
	return t.size !== e.steps.length || [...t].some((e) => typeof e != "string" || !e.trim()) || e.steps.some(ea);
}
var na = class {
	static SETTING_KEY = M;
	static register() {
		try {
			game.settings.register(j, this.SETTING_KEY, {
				name: "VN Scene Presets",
				scope: "world",
				config: !1,
				type: Object,
				default: {},
				onChange: U.changed("presets", () => this.invalidateCache())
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
		return this._migrated || !Object.values(e).some(ta) ? (this._migrated = !0, this._cache = e, e) : game.user.isGM ? (this._migrationPromise = U.mutate(this.SETTING_KEY, (e) => {
			if (!Object.values(e).some(ta)) return U.SKIP;
			let t = {};
			for (let [n, r] of Object.entries(e)) {
				if (r.id) {
					t[r.id] = $i(r);
					continue;
				}
				let e = foundry.utils.randomID(), i = r.savedAt || Date.now();
				t[e] = $i({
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
		let i = foundry.utils.randomID(), a = Date.now(), o = t.toPayload(), s = this._currentSceneList(n), c = null;
		if (o.background && o.background !== "none") try {
			c = await this._makeThumbnail(o.background);
		} catch {}
		let l = {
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
		return await U.mutate(this.SETTING_KEY, (e) => {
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
		let n = new Li();
		n.fromPayload(e);
		let r = n.toPayload();
		e.inheritActors === !0 && e.portraitNameplates == null && delete r.portraitNameplates;
		let i = e.thumbnailData ?? null;
		if (t && !i && r.background && r.background !== "none") try {
			i = await this._makeThumbnail(r.background);
		} catch {}
		return {
			...r,
			id: foundry.utils.randomID(),
			autoAdvance: Math.max(0, Number(e.autoAdvance) || 0),
			...typeof e.transition == "string" && e.transition ? { transition: e.transition } : {},
			...e.inheritActors === !0 ? { inheritActors: !0 } : {},
			...typeof e.title == "string" && e.title.trim() ? { title: e.title.trim().slice(0, 80) } : {},
			...e.states?.length ? { states: structuredClone(e.states) } : {},
			...e.defaultStateId ? { defaultStateId: e.defaultStateId } : {},
			...e.baseStateName?.trim() ? { baseStateName: e.baseStateName.trim().slice(0, 80) } : {},
			...i ? { thumbnailData: i } : {}
		};
	}
	static async makeState(e, t, { generateThumbnail: n = !0 } = {}) {
		let r = new Li();
		r.fromPayload(e);
		let i = r.toPayload(), a = e.thumbnailData ?? null;
		if (n && !a && i.background && i.background !== "none") try {
			a = await this._makeThumbnail(i.background);
		} catch {}
		return {
			...i,
			id: foundry.utils.randomID(),
			name: t.trim().slice(0, 80),
			...a ? { thumbnailData: a } : {}
		};
	}
	static SEQUENCE_OPTIONS = {
		captionStyle: Sr,
		transition: (e) => Jt.includes(e),
		transitionSpeed: (e) => e in Yt,
		preload: (e) => typeof e == "boolean"
	};
	static async setSequenceOptions(e, t) {
		let n = Object.fromEntries(Object.entries(t).filter(([e, t]) => this.SEQUENCE_OPTIONS[e]?.(t))), { result: r } = await U.editEntry(this.SETTING_KEY, e, (e) => this.isSequence(e) ? Object.entries(n).every(([t, n]) => e[t] === n) ? e : Object.assign(e, n, { updatedAt: Date.now() }) : U.SKIP);
		return r;
	}
	static async createSequence(e, t = !0, n = {}) {
		let r = foundry.utils.randomID(), i = Date.now(), a = $i({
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
		return this._applyCover(a), await U.mutate(this.SETTING_KEY, (e) => {
			e[r] = a;
		}), a;
	}
	static async setSteps(e, t, n = null) {
		let { result: r } = await U.editEntry(this.SETTING_KEY, e, (e) => !this.isSequence(e) || n && JSON.stringify(e.steps) !== JSON.stringify(n) ? U.SKIP : (Object.assign(e, $i({ steps: t }), {
			version: this._modVersion(),
			updatedAt: Date.now()
		}), this._applyCover(e), e));
		return r;
	}
	static async setSceneStates(e, t, n, r) {
		let { result: i } = await U.editEntry(this.SETTING_KEY, e, (e) => {
			let i = t ? e.steps?.find((e) => e.id === t) : e;
			return !i || t && !this.isSequence(e) ? U.SKIP : (i.states = n, r && n.some((e) => e.id === r) ? i.defaultStateId = r : delete i.defaultStateId, e.updatedAt = Date.now(), e);
		});
		return i;
	}
	static async renameSceneState(e, t, n, r) {
		let i = r.trim().slice(0, 80), { result: a } = await U.editEntry(this.SETTING_KEY, e, (e) => {
			let r = t ? e.steps?.find((e) => e.id === t) : e;
			if (!r || t && !this.isSequence(e)) return U.SKIP;
			if (!n) i ? r.baseStateName = i : delete r.baseStateName;
			else {
				let e = r.states?.find((e) => e.id === n);
				if (!e || !i) return U.SKIP;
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
		let { draft: n, skipped: r } = await U.editEntry(this.SETTING_KEY, e, t);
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
		await U.mutate(this.SETTING_KEY, (i) => {
			for (let a of e) {
				if (!Object.hasOwn(i, a)) continue;
				let e = i[a];
				t !== void 0 && (e.folderId = t), n.length && (e.tags = [.../* @__PURE__ */ new Set([...e.tags ?? [], ...n])]), e.updatedAt = r;
			}
		});
	}
	static async deleteGroup(e, t = null) {
		let n = e || "", { result: r } = await U.mutate(this.SETTING_KEY, (e) => {
			let r = {
				deleted: 0,
				unlinked: 0
			};
			for (let i of Object.keys(e)) {
				if (t && (!t.has(i) || t.get(i) !== JSON.stringify(Hi(e[i])))) continue;
				let a = Hi(e[i]);
				if (!(n ? !a.includes(n) : a.length)) {
					if (a.length > 1) {
						let t = Vi(e[i]).filter((e) => String(e.name ?? "").trim() !== n);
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
		let { result: t } = await U.mutate(this.SETTING_KEY, (t) => {
			if (e !== void 0 && JSON.stringify(t) !== e) return !1;
			for (let e of Object.keys(t)) delete t[e];
			return !0;
		});
		return t;
	}
	static _makeThumbnail(e, t = 240, n = 150) {
		return Bi.makeThumbnail(e, t, n);
	}
	static thumbnailDir() {
		return Bi.thumbnailDir();
	}
	static _makeIcon(e, t = 128) {
		return Bi.makeIcon(e, t);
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
	static setTags(e, t) {
		let n = t.map((e) => e.trim()).filter(Boolean);
		return this._patch(e, (e) => Object.assign(e, {
			tags: n,
			updatedAt: Date.now()
		}));
	}
	static async duplicate(e, t) {
		let { result: n } = await U.mutate(this.SETTING_KEY, (n) => {
			let r = n[e];
			if (!r) return U.SKIP;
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
		let i = null;
		if (n.background && n.background !== "none") try {
			i = await this._makeThumbnail(n.background);
		} catch {}
		return this._patch(e, (e) => {
			if (this.isSequence(e)) return U.SKIP;
			let { id: t, name: r, createdAt: a, thumbnailData: o, folderId: s, tags: c, states: l, defaultStateId: u, baseStateName: d } = e, f = Vi(e), p = i ?? (e.background === n.background ? o : null);
			for (let t of Object.keys(e)) Reflect.deleteProperty(e, t);
			Object.assign(e, {
				...n,
				id: t,
				name: r,
				version: this._modVersion(),
				createdAt: a,
				updatedAt: Date.now(),
				scenes: f,
				folderId: s ?? null,
				...c ? { tags: c } : {},
				...l?.length ? { states: l } : {},
				...u ? { defaultStateId: u } : {},
				...d ? { baseStateName: d } : {},
				...p ? { thumbnailData: p } : {}
			});
		});
	}
	static async regenerate(e = null) {
		let t = await this.getAll(), n = e ? e.filter((e) => t[e]) : Object.keys(t), r = /* @__PURE__ */ new Map();
		for (let e of n) {
			let n = Ki(t[e]), i = await this._regenerateEntry(n), a = /* @__PURE__ */ new Map();
			if (this.isSequence(n)) for (let e of n.steps ?? []) a.set(e.id, await this._regenerateEntry(e));
			r.set(e, {
				own: i,
				steps: a
			});
		}
		let i = this._modVersion(), { result: a } = await U.mutate(this.SETTING_KEY, (e) => {
			let t = 0;
			for (let [n, { own: a, steps: o }] of r) {
				if (!e[n]) continue;
				let r = this._applyRegenerated(Ki(e[n]), a);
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
		return Bi.regenerateEntry(e, (e) => this._makeThumbnail(e));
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
		await U.mutate(this.SETTING_KEY, (t) => {
			if (!t[e]) return U.SKIP;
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
			if (!Zi(e)) {
				a++;
				continue;
			}
			if (c.length >= this.MAX_IMPORT_PRESETS) {
				s++;
				continue;
			}
			let t = typeof e.id == "string" && /^[A-Za-z0-9_-]{1,64}$/.test(e.id) && !n.has(e.id), r = typeof e.name == "string" && e.name.trim() ? e.name : "Preset", l = t ? e.id : foundry.utils.randomID();
			i.has(l) && o++, i.add(l), c.push($i({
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
		let s = new Set(n), { result: c } = await U.mutate(this.SETTING_KEY, (e) => {
			if (r && a !== void 0 && JSON.stringify(e) !== a) throw Error(game.i18n.localize("vn.dialog.ioCollectionChanged"));
			if (r) for (let t of Object.keys(e)) delete e[t];
			let n = 0;
			for (let r of o) {
				if (Object.hasOwn(e, r.id) && !t && !s.has(r.id)) continue;
				let a = Ki(r);
				e[r.id] = i ? i(a) : a, n++;
			}
			return n || U.SKIP;
		});
		return c ?? 0;
	}
}, ra = class {
	static SETTING_KEY = Rt;
	static _cache = null;
	static register() {
		for (let [e, t] of [
			[this.SETTING_KEY, {
				name: "VN Scene Folders",
				scope: "world",
				config: !1,
				type: Object,
				default: {},
				onChange: U.changed("folders", () => this.invalidateCache())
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
		return await U.mutate(this.SETTING_KEY, (e) => {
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
		return await U.mutate(this.SETTING_KEY, (e) => {
			let i = new Map([...t].filter(([t]) => !Object.hasOwn(e, n.get(t))));
			if (!i.size) return U.SKIP;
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
		await U.mutate(this.SETTING_KEY, (n) => {
			if (!n[e]) return U.SKIP;
			n[e] = {
				...n[e],
				name: t,
				updatedAt: Date.now()
			};
		});
	}
	static async delete(e) {
		let { result: t } = await U.mutate(this.SETTING_KEY, (t) => t[e]?.parentId ?? null);
		await this._moveContents(e, t), await U.mutate(this.SETTING_KEY, (n) => {
			if (!Object.hasOwn(n, e)) return U.SKIP;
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
		return U.mutate(M, (n) => {
			for (let r of Object.values(n)) r.folderId === e && Object.assign(r, {
				folderId: t,
				updatedAt: Date.now()
			});
		});
	}
	static async repairReferences() {
		if (!U.isHost) return;
		let e = game.settings.get(j, this.SETTING_KEY), t = game.settings.get(j, M);
		if (!e || !t) return;
		let n = (e, t) => e && !Object.hasOwn(t, e);
		Object.values(e).some((t) => n(t.parentId, e)) && await U.mutate(this.SETTING_KEY, (e) => {
			for (let t of Object.values(e)) n(t.parentId, e) && (t.parentId = null);
		}), Object.values(t).some((t) => n(t.folderId, e)) && await U.mutate(M, (e) => {
			if (!U.isHost) return U.SKIP;
			let t = game.settings.get(j, this.SETTING_KEY);
			for (let r of Object.values(e)) n(r.folderId, t) && (r.folderId = null);
		});
	}
	static async move(e, t) {
		await U.mutate(this.SETTING_KEY, (n) => {
			if (!n[e] || t && (!Object.hasOwn(n, t) || t === e || this._isDescendant(n, t, e))) return U.SKIP;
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
}, ia = class {
	#e = new AbortController();
	#t = null;
	#n = null;
	#r = null;
	#i = [];
	#a = performance.now();
	#o;
	layer;
	kind;
	rank;
	slot = 0;
	overlay = null;
	canvas = null;
	dirty = !0;
	ready = Promise.resolve();
	static loadCode() {
		return Promise.all([import("./light-renderer-DS_s7MJP.js"), import("./light-layer-mesh-CuKLKtpT.js")]);
	}
	constructor(e, t, n = !1) {
		this.layer = e, this.kind = t, this.rank = 0, this.#o = n;
	}
	get signal() {
		return this.#e.signal;
	}
	get staged() {
		return this.#o;
	}
	get animated() {
		return this.#i.some(fe);
	}
	get seconds() {
		return (performance.now() - this.#a) / 1e3;
	}
	reveal() {
		this.#o = !1, this.canvas?.classList.remove("vn-light-pixi--staged");
	}
	start(e, t, n, r) {
		this.overlay = e, this.#i = t, this.ready = (async () => {
			let [{ LightLayerMesh: t }, i] = await Promise.all([import("./light-layer-mesh-CuKLKtpT.js"), n]);
			if (this.signal.aborted) return;
			let a = document.createElement("canvas");
			a.className = `vn-pixi-background vn-light-pixi vn-light-pixi--${this.layer} vn-light-pixi--${this.kind}${this.#o ? " vn-light-pixi--staged" : ""}`, a.setAttribute("aria-hidden", "true");
			let o = a.getContext("bitmaprenderer");
			if (!o) throw Error("Bitmap renderer unavailable for scene lights");
			this.#t = new t(), this.#n = i, this.#r = o, this.canvas = a, (e.querySelector(":scope > .vn-orbit-stage") ?? e).appendChild(a), this.resize(), r();
		})().catch((e) => this.fail(e));
	}
	update(e) {
		this.#i = e, this.dirty = !0;
	}
	resize() {
		let { overlay: e, canvas: t } = this;
		if (!e || !t) return;
		let n = e.clientWidth, r = e.clientHeight, i = Math.min(window.devicePixelRatio, 1280 / Math.max(1, n, r)), a = Math.max(1, Math.round(n * i)), o = Math.max(1, Math.round(r * i));
		(t.width !== a || t.height !== o) && (t.width = a, t.height = o, this.dirty = !0);
	}
	draw(e) {
		let { overlay: t, canvas: n } = this;
		return !this.#t || !this.#n || !this.#r || !t || !n || !n.width || !n.height || t.classList.contains("minimized") ? !1 : (this.#n.render(this.#t, this.#r, n.width, n.height, this.#i, e, this.kind), this.dirty = !1, !0);
	}
	stop() {
		this.signal.aborted || (this.#e.abort(), this.#t?.destroy(), this.#t = this.#n = this.#r = null, this.canvas?.remove(), this.canvas = this.overlay = null);
	}
	fail(e) {
		this.signal.aborted || (console.error(`VN: Pixi ${this.layer} ${this.kind} lights failed`, e), this.stop());
	}
};
// scripts/visual-dialog/visual-effects/atmosphere/systems/light-system.ts
function aa(e, t) {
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
var oa = !1, sa = class {
	#e = /* @__PURE__ */ new Map();
	#t = null;
	#n = null;
	#r = null;
	#i = null;
	#a = null;
	#o = null;
	#s = 0;
	static warm() {
		return oa ? null : ia.loadCode().then(() => {
			oa = !0;
		});
	}
	ready() {
		return Promise.all([...this.#e.values()].map((e) => e.ready));
	}
	#c(e, t) {
		let n = /* @__PURE__ */ new Map();
		for (let r of pe) {
			let i = e.filter((e) => e.layer === r && e.visible !== !1), a = {
				add: 0,
				dark: 0,
				mix: 0
			};
			aa(i, t(r)).forEach((e, t) => {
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
		let n = this.#c(t, (t) => [...e.querySelectorAll(`.vn-overlays[data-layer="${t}"] > .vn-overlay-item:not(.vn-overlay-out)`)].map((e) => Number(e.dataset.order)));
		if (!n.size) this.destroy();
		else {
			this.#d(e);
			for (let [t, r] of this.#e) (!n.has(t) || r.overlay !== e || r.signal.aborted) && (r.stop(), this.#e.delete(t));
			for (let [t, { layer: r, mode: i, lights: a, rank: o, slot: s }] of n) {
				let n = this.#e.get(t);
				n ? (n.rank = o, n.slot = s, n.reveal(), n.update(a)) : this.#l(t, e, r, i, a, o, s, !1);
			}
			this.#v(), this.#h();
		}
	}
	stage(e, t, r) {
		let i = n(r), a = this.#c(t, (e) => i.filter((t) => t.layer === e).map((e) => e.order ?? 0));
		if (!a.size) return null;
		this.#d(e);
		let o = [];
		for (let [t, { layer: n, mode: r, lights: i, rank: s, slot: c }] of a) {
			let a = this.#e.get(t);
			(!a || a.overlay !== e || a.signal.aborted) && (a?.stop(), o.push(this.#l(t, e, n, r, i, s, c, !0).ready));
		}
		return this.#h(), o.length ? Promise.all(o).then(() => {}) : null;
	}
	#l(e, t, n, r, i, a, o, s) {
		let c = new ia(n, r, s);
		return c.rank = a, c.slot = o, this.#e.set(e, c), c.start(t, i, this.#u(), () => {
			this.#v(), this.#h();
		}), c.ready.then(() => {
			c.signal.aborted && this.#e.get(e) === c && this.#e.delete(e), this.#h();
		}), c;
	}
	#u() {
		if (this.#t) return this.#t;
		let e = import("./light-renderer-DS_s7MJP.js").then(({ LightRenderer: t }) => t.create(() => {
			this.#t === e && (console.error("VN: Pixi scene lights WebGL context lost"), this.destroy());
		}));
		return this.#t = e, e.catch(() => {
			this.#t === e && (this.#t = null);
		}), e;
	}
	#d(e) {
		this.#n === e && this.#a || (this.#f(), this.#n = e, this.#a = matchMedia("(prefers-reduced-motion: reduce)"), this.#a.addEventListener("change", this.#p), document.addEventListener("visibilitychange", this.#p), this.#i = new MutationObserver(this.#p), this.#i.observe(e, {
			attributes: !0,
			attributeFilter: ["class"]
		}), this.#r = new ResizeObserver(() => {
			for (let e of this.#e.values()) e.resize();
			this.#h();
		}), this.#r.observe(e));
	}
	#f() {
		this.#r?.disconnect(), this.#r = null, this.#i?.disconnect(), this.#i = null, this.#a?.removeEventListener("change", this.#p), this.#a = null, document.removeEventListener("visibilitychange", this.#p);
	}
	#p = () => {
		for (let e of this.#e.values()) e.dirty = !0;
		this.#h();
	};
	#m(e) {
		try {
			e.draw(this.#a?.matches ? 0 : e.seconds);
		} catch (t) {
			for (let [t, n] of this.#e) if (n === e) {
				this.#e.delete(t);
				break;
			}
			e.fail(t);
		}
	}
	#h = () => {
		for (let [e, t] of this.#e) t.signal.aborted ? this.#e.delete(e) : t.dirty && this.#m(t);
		this.#e.size ? this.#g() : this.#y();
	};
	#g() {
		let e = !this.#a?.matches && !document.hidden && !this.#n?.classList.contains("minimized") && [...this.#e.values()].some((e) => e.animated && e.canvas && !e.signal.aborted);
		e && this.#o === null ? this.#o = requestAnimationFrame(this.#_) : !e && this.#o !== null && (cancelAnimationFrame(this.#o), this.#o = null);
	}
	#_ = (e) => {
		if (this.#o = null, e - this.#s >= 32.333333333333336) {
			this.#s = e;
			for (let e of this.#e.values()) e.animated && this.#m(e);
		}
		this.#g();
	};
	#v() {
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
	#y() {
		this.#o !== null && cancelAnimationFrame(this.#o), this.#o = null;
		let e = this.#t;
		this.#t = null, e?.then((e) => e.destroy(), () => {});
	}
	destroy() {
		this.#f(), this.#n = null;
		for (let e of this.#e.values()) e.stop();
		this.#e.clear(), this.#y();
	}
}, ca = {
	dawn: [25, 90],
	sunset: [96, 60],
	moonlight: [70, 10],
	windowlight: [6, 2],
	divine: [50, -10],
	"divine:cathedral": [22, 0],
	"sacred:lunar": [78, 7],
	flashlight: [50, 0]
}, la = [
	"--vn-flashlight-x",
	"--vn-flashlight-y",
	"--vn-flashlight-direction"
], ua = (e) => Object.hasOwn(ca, e) ? ca[e] : void 0;
function da(e) {
	return !!ua(St(e ?? "none"));
}
function fa(e, t) {
	let n = t * Math.PI / 180, r = e[0] - 50, i = e[1] - 50, a = r * Math.cos(n) - i * Math.sin(n), o = r * Math.sin(n) + i * Math.cos(n), s = Math.max(Math.abs(r), Math.abs(i)) / (Math.max(Math.abs(a), Math.abs(o)) || 1);
	return {
		x: 50 + a * s,
		y: 50 + o * s,
		turn: t,
		c: Math.cos(n),
		s: Math.sin(n)
	};
}
function pa(e, t) {
	let n = G(e), { label: r, hint: i } = ma(t);
	return `<div class="vn-visual-angle-control" title="${i}"${da(t) ? "" : " hidden"}>
        <label><i class="fas fa-compass" aria-hidden="true"></i><span class="vn-visual-angle-label">${r}</span>
            <input class="vn-visual-angle" type="range" min="0" max="360" step="0.1" value="${n}">
            <output class="vn-visual-angle-value">${n}°</output></label>
        <button type="button" class="vn-visual-angle-reset" title="${game.i18n.localize("vn.atmosphere.visualAngleReset")}" aria-label="${game.i18n.localize("vn.atmosphere.visualAngleReset")}"><i class="fas fa-rotate-left"></i></button>
    </div>`;
}
function ma(e) {
	return St(e ?? "none") === "flashlight" ? {
		label: game.i18n.localize("vn.atmosphere.flashlightSource"),
		hint: game.i18n.localize("vn.atmosphere.flashlightSourceHint")
	} : {
		label: game.i18n.localize("vn.atmosphere.visualAngle"),
		hint: game.i18n.localize("vn.atmosphere.visualAngleHint")
	};
}
function ha(e, t) {
	let n = e.querySelector(".vn-visual-angle-control");
	if (!n || (n.hidden = !da(t), n.hidden)) return;
	let { label: r, hint: i } = ma(t);
	n.querySelector(".vn-visual-angle-label").textContent = r, n.title = i;
}
var ga = class {
	_entries = [];
	_source;
	_overlay;
	_effect;
	_angle = 0;
	_resize;
	set(e, t, n) {
		let r = St(t ?? "none");
		if ((this._overlay !== e || this._effect !== r) && (this.destroy(), this._overlay = e, this._effect = r), this._angle = G(n) % 360, this._source = ua(r), !e || !this._source || !this._angle && r !== "flashlight") this._clear();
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
		let e = fa(this._source, this._angle);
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
		if (this._resize?.disconnect(), this._resize = null, this._effect === "flashlight") for (let e of la) this._overlay?.style.removeProperty(e);
		for (let { el: e, original: t } of this._entries) {
			e.classList.remove("vn-fx-angle-paint");
			for (let [n, r, i] of t) r ? e.style.setProperty(n, r, i) : e.style.removeProperty(n);
		}
		this._entries = [];
	}
	destroy() {
		this._clear(), this._overlay = null, this._effect = null;
	}
}, _a = {
	stylization: "fa-palette",
	signal: "fa-wave-square"
}, va = h, ya = f, Q = (e) => game.i18n.localize(e), ba = (e) => game.i18n.format("vn.dialog.charFxTitle", { name: Q(m(e)) }), xa = (e) => va[e] ?? va[d(e)];
function Sa(e, t = "none") {
	return `<button type="button" class="${e}" aria-expanded="false" title="${k(ba(t))}" draggable="false"><i class="fas ${xa(t)}" aria-hidden="true"></i></button>`;
}
function Ca(e, t = "none") {
	e && (e.title = ba(t), e.querySelector("i").className = `fas ${xa(t)}`);
}
function wa(e) {
	let t = ya[e], n = t ? `<div class="vn-variant-list vn-fx-menu-variants" hidden>${t.map((e) => `<button type="button" class="vn-variant-option" data-fx="${e.id}"><i class="fas fa-check"></i><span>${k(Q(e.label))}</span></button>`).join("")}</div>` : "";
	return `<button type="button" class="vn-fx-menu-item${t ? " vn-fx-menu-expandable" : ""}" data-fx="${e}"${t ? " aria-expanded=\"false\"" : ""}>
        <i class="fas ${xa(e)}"></i><span>${k(Q(`vn.charFx.${e}`))}</span>
        ${t ? "<small class=\"vn-atmo-item-variant-tag\"></small><i class=\"fas fa-chevron-down vn-atmo-item-caret\"></i>" : ""}
    </button>${n}`;
}
function Ta(e, t) {
	let n = d(t);
	for (let r of e.querySelectorAll(".vn-fx-menu-item")) {
		let e = r.dataset.fx;
		r.classList.toggle("current", e === n);
		let i = r.querySelector(".vn-atmo-item-variant-tag");
		if (i) {
			let r = e === n && e !== t && ya[e].find((e) => e.id === t);
			i.textContent = r ? Q(r.label) : "";
		}
	}
	for (let n of e.querySelectorAll(".vn-variant-option")) n.classList.toggle("active", n.dataset.fx === t);
}
var Ea = (e) => k(Q(`vn.portraitSettings.${e}`));
function Da(e, t, n, r, i = 1) {
	return `<label class="vn-portrait-slider"><span>${Ea(e)}</span>
        <input type="range" min="${t}" max="${n}" step="${i}" value="${r}" data-adjust="${e}">
        <output>${r}%</output></label>`;
}
function Oa(e, t, { image: n, settings: r, onChange: i }) {
	let a = d(t), o = Qt(r), s = () => o[a], c = e.querySelector(".vn-fx-choices"), l = e.querySelector(".vn-portrait-settings"), u = l.querySelector("strong"), f = e.querySelectorAll("[data-scope]:not([data-scope=\"effects\"])"), p = l.querySelector(".vn-portrait-fields"), m = l.querySelector(".vn-portrait-preview"), h = "#63caff", g = "effects";
	if (n) {
		let e = new Image();
		e.className = "vn-character-img", e.onload = () => m.style.setProperty("--image-ratio", String(e.naturalWidth / e.naturalHeight)), e.src = n.src, m.append(e);
	}
	let _ = () => {
		c.hidden = g !== "effects", l.hidden = !c.hidden;
		for (let t of e.querySelectorAll("[data-scope]")) t.setAttribute("aria-pressed", String(t.dataset.scope === g));
		e.scrollTop = 0, e.style.setProperty("--preview-space", `${parseFloat(e.style.maxHeight) - 234}px`), l.hidden ? jn.apply(m, "none") : (p.innerHTML = g === "general" ? `<label class="vn-portrait-swatch">${Ea("color")}
                <input type="color" data-adjust="color" value="${o.color ?? h}"></label>
                ${Da("strength", 0, 100, o.color ? o.strength ?? 100 : 0)}
                <small>${Ea("hint")}</small>` : Object.entries(Zt(t)).map(([e, [t, n, r, i]]) => Da(e, t, n, s()?.[e] ?? r, i)).join(""), jn.apply(m, t, o));
	};
	return e.addEventListener("click", (e) => {
		let t = e.target, n = t.closest("[data-scope]");
		n ? (g = n.dataset.scope, _()) : t.closest("[data-reset-portrait]") && (g === "general" ? (delete o.color, delete o.strength) : delete o[a], _(), i(o));
	}), p.addEventListener("input", (e) => {
		let n = e.target, r = n.dataset.adjust;
		if (r === "color") {
			if (o.color = n.value, !o.strength) {
				delete o.strength;
				let e = p.querySelector("[data-adjust=\"strength\"]");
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
		o = Qt(o), jn.apply(m, t, o);
	}), p.addEventListener("change", () => i(o)), (e) => {
		t = e, a = d(t), u.textContent = Q(`vn.charFx.${a}`);
		for (let e of f) e.disabled = a === "none";
	};
}
function ka(e, t, n = "none", r, i) {
	if (t.getAttribute("aria-expanded") === "true") {
		e.querySelector(":scope > .vn-fx-menu:popover-open")?.hidePopover();
		return;
	}
	let a = document.createElement("div");
	if (a.className = "vn-fx-menu", a.popover = "auto", a.innerHTML = `${i ? `<div class="vn-portrait-tabs">
        <button type="button" data-scope="effects" aria-pressed="true">${Ea("effects")}</button>
        <button type="button" data-scope="general" aria-pressed="false">${Q("vn.atmosphere.visualSettingsScope.general")}</button>
        <button type="button" data-scope="effect" aria-pressed="false">${Q("vn.atmosphere.visualSettingsScope.effect")}</button>
    </div>` : ""}<div class="vn-fx-choices">${p.map((e) => `<div class="vn-fx-menu-group" data-group="${e.id}">
        <i class="fas ${_a[e.id]}"></i><span>${k(Q(`vn.charFx.groups.${e.id}`))}</span></div>` + e.fx.map(wa).join("")).join("")}</div>
        <div class="vn-portrait-settings" hidden>
            <strong></strong>
            <div class="vn-portrait-preview active"></div>
            <div class="vn-portrait-fields"></div>
            <button type="button" data-reset-portrait><i class="fas fa-rotate-left"></i> ${Ea("reset")}</button>
        </div>`, i?.actions) {
		let e = document.createElement("div");
		e.className = "vn-portrait-actions";
		for (let [t, n, r] of i.actions) {
			let i = document.createElement("button");
			i.type = "button", i.title = Q(n), i.innerHTML = `<i class="fas ${t}"></i>`, i.addEventListener("click", r), e.append(i);
		}
		a.prepend(e);
	}
	let o = i && Oa(a, n, i);
	o?.(n), Ta(a, n), e.append(a), t.popoverTargetElement = a, a.addEventListener("beforetoggle", (e) => {
		t.setAttribute("aria-expanded", String(e.newState === "open")), e.newState === "closed" && (t.popoverTargetElement = null);
	}), a.addEventListener("toggle", (e) => {
		if (e.newState === "closed") {
			let e = a.querySelector(".vn-portrait-preview");
			e && jn.apply(e, "none"), a.remove();
		}
	});
	let s = t.getBoundingClientRect(), c = s.top - 12, l = window.innerHeight - s.bottom - 12;
	a.style.maxHeight = `${Math.max(c, l)}px`, a.showPopover({ source: t }), a.style.width = `${a.offsetWidth}px`;
	let u = s.left >= a.offsetWidth + 12, d = window.innerWidth - s.right >= a.offsetWidth + 12;
	Math.max(c, l) < 420 && (u || d) ? (a.style.maxHeight = `${window.innerHeight - 16}px`, a.style.left = `${u ? s.left - a.offsetWidth - 4 : s.right + 4}px`, a.style.top = `${Math.max(8, Math.min(s.top, window.innerHeight - a.offsetHeight - 8))}px`) : (a.style.left = `${Math.max(8, Math.min(s.left, window.innerWidth - a.offsetWidth - 8))}px`, l >= a.offsetHeight || l >= c ? a.style.top = `${s.bottom + 4}px` : a.style.bottom = `${window.innerHeight - s.top + 4}px`), a.querySelector(".current")?.focus({ preventScroll: !0 }), a.querySelector(".current")?.scrollIntoView({ block: "nearest" }), a.addEventListener("click", (e) => {
		let n = e.target.closest("button[data-fx]");
		if (!n) return;
		if (n.classList.contains("vn-fx-menu-expandable")) {
			let e = n.nextElementSibling.hidden === !0;
			for (let t of a.querySelectorAll(".vn-fx-menu-expandable")) {
				let r = t === n && e;
				t.setAttribute("aria-expanded", String(r)), t.classList.toggle("vn-variant-open", r), t.nextElementSibling.hidden = !r;
			}
			return;
		}
		if (!t.isConnected) return;
		let i = n.dataset.fx;
		r(i), Ta(a, i), o?.(i);
	});
}
// scripts/visual-dialog/effect-controls/vn-effect-picker.ts
var Aa = {
	particle: {
		groups: be,
		labels: Se,
		icons: we,
		variants: Ce
	},
	visual: {
		groups: pt,
		labels: ht,
		icons: gt,
		variants: _t
	}
}, ja = (e) => game.i18n.localize(e);
function Ma(e, t, n) {
	let r = Aa[e].variants[t]?.find(({ id: e }) => e === n);
	return r ? ja(r.label) : "";
}
function Na(e, t) {
	let n = e === "particle" ? "fa-snowflake" : "fa-wand-sparkles", { icons: r } = Aa[e];
	return t !== "none" && Object.hasOwn(r, t) ? r[t] : n;
}
function Pa(e, t) {
	let [n, r = "all"] = (t || "none").split(":"), i = Aa[e].labels[n];
	if (!i) return "";
	let a = ct(ja(i)), o = Ma(e, n, r);
	return o ? `${a} · ${o}` : a;
}
function Fa(e, t) {
	let { groups: n, labels: r, icons: i, variants: a } = Aa[e], [o, s = "all"] = t.split(":");
	return n.map((t) => `<div class="vn-atmo-group-header">${k(ja(t.label))}</div>` + t.types.map((t) => {
		let n = k(ct(ja(r[t]))), c = t === o, l = a[t], u = c ? s : "all", d = c && Ma(e, t, u), f = d ? `<small class="vn-atmo-item-variant-tag">${k(d)}</small>` : "", p = l ? "<i class=\"fas fa-chevron-down vn-atmo-item-caret\"></i>" : "", m = `<button type="button" class="vn-atmo-item${c ? " active" : ""}${l ? " vn-atmo-item-expandable" : ""}" data-${e}="${t}" title="${n}"><i class="fas ${i[t]}"></i><span>${n}</span>${f}${p}</button>`;
		return l ? `<div class="vn-atmo-item-group" data-variant-axis="${e}" data-variant-base="${t}">${m}<div class="vn-variant-list" hidden>${l.map((e) => `<button type="button" class="vn-variant-option${c && e.id === u ? " active" : ""}" data-variant="${e.id}"><i class="fas fa-check"></i><span>${k(ja(e.label))}</span></button>`).join("")}</div></div>` : m;
	}).join("")).join("");
}
function Ia(e, t) {
	e.classList.toggle("vn-variant-open", t);
	let n = e.querySelector(".vn-variant-list");
	n && (n.hidden = !t);
}
function La(e, t) {
	for (let n of t?.querySelectorAll(".vn-atmo-item-group.vn-variant-open") ?? []) n !== e && Ia(n, !1);
	Ia(e, !e.classList.contains("vn-variant-open"));
}
function Ra(e, t, n, r = "all") {
	for (let i of e.querySelectorAll(`.vn-atmo-item-group[data-variant-axis="${t}"]`)) {
		let e = i.dataset.variantBase, a = e === n ? r : "all";
		Ia(i, !1);
		for (let t of i.querySelectorAll(".vn-variant-option")) t.classList.toggle("active", e === n && t.dataset.variant === a);
		let o = i.querySelector(".vn-atmo-item");
		if (!o) continue;
		let s = e === n && Ma(t, e, a), c = o.querySelector(".vn-atmo-item-variant-tag");
		if (!s) c?.remove();
		else {
			if (!c) {
				c = o.ownerDocument.createElement("small"), c.className = "vn-atmo-item-variant-tag";
				let e = o.querySelector(".vn-atmo-item-caret");
				o.insertBefore(c, e);
			}
			c.textContent = s;
		}
	}
}
// scripts/visual-dialog/scene/vn-frame-controls.ts
var za = (e) => game.i18n.localize(e), Ba = (e) => za(`vn.frame.${e}`);
function Va(e) {
	let t = ce(e?.frame ?? {}), n = (e, t) => `<fieldset class="vn-frame-group" data-frame-group="${e}"><legend>${Ba(e)}</legend>${t}</fieldset>`, r = (t, n) => `<label class="vn-frame-toggle">
        <input type="checkbox" data-frame-toggle="${t}"${e?.[t] === !1 ? "" : " checked"}>
        <span>${za(n)}</span></label>`, i = (e) => {
		let i = Object.entries(C[e]).map(([e, { min: n, max: r, choices: i, color: a, unit: o = "" }]) => {
			let s = t[e], c = `data-frame-control="${e}"`, l = i ? `<select ${c}>${i.map((e) => `<option value="${e}"${e === s ? " selected" : ""}>${Ba(e)}</option>`).join("")}</select>` : a ? `<input ${c} type="color" value="${s}">` : `<span class="vn-frame-range"><input ${c} type="range" min="${n}" max="${r}" value="${s}">
                    <output data-unit="${o}">${s}${o}</output></span>`;
			return `<label class="vn-frame-control"><span>${Ba(e)}</span>${l}</label>`;
		}).join(""), a = e === "focus" ? Object.entries(oe).map(([e, t]) => r(e, t)).join("") : "", o = e === "framing" ? `<div class="vn-frame-actions"><button type="button" class="vn-framing-reset">${Ba("resetFraming")}</button></div>` : "";
		return n(e, i + a + o);
	};
	return `<div class="vn-frame-form">${[["color", "focus"], ["framing", "camera"]].map((e) => `<div class="vn-frame-column">${e.map(i).join("")}</div>`).join("")}<div class="vn-frame-actions">
        <button type="button" class="vn-frame-reset">${Ba("reset")}</button>
        </div></div>`;
}
function Ha(e) {
	let t = e.nextElementSibling;
	t?.tagName === "OUTPUT" && (t.value = e.value + t.dataset.unit);
}
function Ua(e) {
	return e.type === "range" ? e.valueAsNumber : e.value;
}
function Wa(e) {
	let { frameControl: t } = e.dataset, n = { [t]: Ua(e) };
	if (t === "tintColor") {
		let t = e.closest("[data-frame-group=\"color\"]").querySelector("[data-frame-control=\"tintStrength\"]");
		t.valueAsNumber === 0 && (t.value = "50"), Ha(t), n.tintStrength = t.valueAsNumber;
	}
	return n;
}
function Ga(e, t) {
	if (!e) return;
	let n = ce(t.frame ?? {});
	for (let t of e.querySelectorAll("[data-frame-control]")) t.value = String(n[t.dataset.frameControl]), Ha(t);
	for (let n of e.querySelectorAll("[data-frame-toggle]")) n.checked = t[n.dataset.frameToggle] !== !1;
}
function Ka(e) {
	return {
		frame: ce(Object.fromEntries(Array.from(e.querySelectorAll("[data-frame-control]"), (e) => [e.dataset.frameControl, Ua(e)]))),
		...Object.fromEntries(Array.from(e.querySelectorAll("[data-frame-toggle]"), (e) => [e.dataset.frameToggle, e.checked]))
	};
}
// scripts/visual-dialog/effect-controls/vn-particle-settings-ui.ts
var qa = {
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
		min: Br.MIN,
		max: Br.MAX,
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
		min: Vr.MIN,
		max: Vr.MAX,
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
function Ja(e) {
	let t = (e) => game.i18n.localize(e), n = (t) => e?.[t] ?? ii[t], r = (e, r, i, a, o, s) => `
        <div class="vn-fxset-section">${t(r)}</div>
        <div class="vn-fxset-layers" role="group" aria-label="${t(r)}">
            ${i.map((i) => {
		let c = t(r + i[0].toUpperCase() + i.slice(1)), l = n(e) === i;
		return `<button type="button" class="${o}${l ? " active" : ""}"
                    data-particle-setting="${e}" data-${s}="${i}" value="${i}" aria-pressed="${l}"
                    title="${c}"><i class="fas ${a[i]}" aria-hidden="true"></i><span>${c}</span></button>`;
	}).join("")}
        </div>`, i = (e) => {
		let { label: r, icon: i, min: a, max: o, step: s, className: c = "", format: l } = qa[e];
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
	], Ur, "vn-fxset-layer", "layer")}
            ${r("particleDepth", "vn.bg.particleDepth", Wr, Gr, "vn-fxset-depth", "depth")}
            ${a("particleGusts", "vn-fxset-gusts", "vn.bg.particleGusts", "fa-wave-square")}
            ${a("particleWrap", "vn-fxset-wrap", "vn.bg.particleWrap", "fa-repeat")}
        </div>
        <button type="button" class="vn-particle-settings-reset"><i class="fas fa-rotate-left" aria-hidden="true"></i>
            ${t("vn.bg.effectSettingsReset")}</button>
    </div>`;
}
function Ya(e) {
	return e.type === "checkbox" ? e.checked : e.type === "range" ? e.valueAsNumber : e.value;
}
function Xa(e) {
	let t = e.dataset.particleSetting, n = { [t]: Ya(e) };
	return t === "particleTintColor" && e.closest(".vn-effect-tint").querySelector("[data-particle-setting=\"particleTintStrength\"]").valueAsNumber === 0 && (n.particleTintStrength = 50), n;
}
function Za(e) {
	let t = qa[e.dataset.particleSetting];
	t && (e.closest(".vn-particle-range").querySelector(".vn-particle-range-value").textContent = t.format(e.valueAsNumber));
}
function Qa(e, t) {
	e?.querySelectorAll(".vn-particle-settings [data-particle-setting]").forEach((e) => {
		let n = e.dataset.particleSetting, r = t[n] ?? ii[n];
		if (e.type === "button") {
			let t = e.value === r;
			e.classList.toggle("active", t), e.setAttribute("aria-pressed", String(t));
		} else e.type === "checkbox" ? e.checked = !!r : e.type === "range" ? (e.value = String(r), Za(e)) : e.value = String(r);
	});
}
function $a(e) {
	let t = { ...ii };
	return e.querySelectorAll(".vn-particle-settings input[data-particle-setting], .vn-particle-settings button[aria-pressed=\"true\"]").forEach((e) => {
		Reflect.set(t, e.dataset.particleSetting, Ya(e));
	}), t;
}
// scripts/visual-dialog/effect-controls/vn-visual-settings-ui.ts
var eo = ge, to = Dr;
function no(e, t) {
	return `<fieldset class="vn-frame-group">
        <legend>${t("vn.bg.visualColor")}</legend>
        ${Object.entries(to).map(([n, { min: r, max: i, unit: a, label: o }]) => {
		let s = k(e[n] ?? X[n]);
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
function ro(e, t, n, r) {
	let { control: i, initial: a, label: o, icon: s, choices: c = {}, min: l = 0, max: u = 100, step: d = 1, unit: f = "%" } = t, p = k(n[e] ?? a), m = `data-visual-setting="${e}"`, h = he(t, n.visualEffect) ? "" : " hidden";
	if (i === "toggle") {
		let t = n[e] ?? a;
		return `<label class="vn-overlay-toggle vn-fxset-toggle vn-visual-effect-control"${h}>
            <i class="fas ${s}" aria-hidden="true"></i><span>${r(o)}</span>
            <input type="checkbox" ${m}${t ? " checked" : ""}>
            <span class="vn-toggle-track"></span>
        </label>`;
	}
	if (i === "select") {
		let e = Object.entries(c).map(([e, t]) => `<option value="${e}"${e === p ? " selected" : ""}>${k(r(t))}</option>`).join("");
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
function io(e) {
	return da(e) || Object.values(eo).some((t) => he(t, e));
}
function ao(e = {}, { scope: t = "editor" } = {}) {
	let n = (e) => game.i18n.localize(e), r = String(t).replace(/[^\w-]/g, ""), i = `vn-visual-settings-${r}-general`, a = `vn-visual-settings-${r}-effect`, o = `${i}-panel`, s = `${a}-panel`, c = e.visualLayerStrength ?? X.visualLayerStrength, l = e.visualTintStrength ?? X.visualTintStrength, u = e.visualTintColor ?? X.visualTintColor;
	return `<div class="vn-visual-settings vn-fxset-body">
        <div class="vn-visual-settings-switch" role="group" aria-label="${n("vn.bg.visualSettings")}">
            <input type="radio" name="vn-visual-settings-scope-${r}" id="${i}" value="general" aria-controls="${o}" checked>
            <label for="${i}">${n("vn.atmosphere.visualSettingsScope.general")}</label>
            <input type="radio" name="vn-visual-settings-scope-${r}" id="${a}" value="effect" aria-controls="${s}"${io(e.visualEffect) ? "" : " disabled"}>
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
            <label class="vn-overlay-toggle vn-fxset-toggle vn-visual-foreground-control" title="${n("vn.bg.visualForegroundHint")}"${yt(e.visualEffect) ? "" : " hidden"}>
                <i class="fas fa-layer-group" aria-hidden="true"></i><span>${n("vn.bg.visualForeground")}</span>
                <input class="vn-visual-foreground" data-visual-setting="visualForeground" type="checkbox"${e.visualForeground === !0 ? " checked" : ""}>
                <span class="vn-toggle-track"></span>
            </label>
            ${no(e, n)}
        </div>
        <div class="vn-visual-settings-page vn-visual-settings-effect" id="${s}" data-visual-scope="effect" hidden>
            ${pa(e.visualAngle, e.visualEffect)}
            ${Object.entries(eo).map(([t, r]) => ro(t, r, e, n)).join("")}
        </div>
        <button type="button" class="vn-visual-settings-reset"><i class="fas fa-rotate-left" aria-hidden="true"></i>
            ${n("vn.bg.effectSettingsReset")}</button>
    </div>`;
}
function oo(e) {
	let t = e.dataset.visualSetting, n = e.matches(".vn-visual-angle") ? "°" : (to[t] ?? eo[t])?.unit ?? "%";
	e.parentElement.querySelector("output").value = `${e.valueAsNumber}${n}`;
}
function so(e) {
	let t = e.closest(".vn-effect-tint").querySelector(".vn-visual-tint-strength"), n = { visualTintColor: e.value };
	return t.valueAsNumber === 0 && (n.visualTintStrength = 50), n;
}
function co(e) {
	return e.type === "checkbox" ? e.checked : e.matches("input[type=\"range\"]") ? e.valueAsNumber : e.value;
}
function lo(e) {
	return e.dataset.visualSetting === "visualTintColor" ? so(e) : { [e.dataset.visualSetting]: co(e) };
}
function uo(e, t) {
	let n = e?.querySelector(".vn-visual-settings");
	if (!n) return;
	let r = n.querySelector(".vn-visual-angle");
	r.value = String(G(t.visualAngle)), oo(r);
	for (let e of n.querySelectorAll("[data-visual-setting]")) {
		let n = e.dataset.visualSetting, r = t[n] ?? X[n];
		e.type === "checkbox" ? e.checked = !!r : (e.value = String(r), e.matches("input[type=\"range\"]") && oo(e));
	}
	fo(n, t.visualEffect);
}
function fo(e, t) {
	ha(e, t);
	let n = e.querySelector(".vn-visual-foreground-control");
	n && (n.hidden = !yt(t));
	for (let n of e.querySelectorAll(".vn-visual-effect-control [data-visual-setting]")) {
		let e = eo[n.dataset.visualSetting];
		n.closest(".vn-visual-effect-control").hidden = !he(e, t);
	}
	po(e, t);
}
function po(e, t) {
	let n = e, r = n?.matches?.(".vn-visual-settings") ? n : n?.querySelector?.(".vn-visual-settings"), i = r?.querySelector(".vn-visual-settings-switch input[value=\"effect\"]");
	if (!r || !i) return;
	let a = r.querySelector(".vn-visual-settings-switch input[value=\"general\"]"), o = i === n?.ownerDocument?.activeElement;
	i.disabled = !io(t), i.disabled && (a.checked = !0, o && a.focus());
	let s = i.checked && !i.disabled;
	r.querySelector("[data-visual-scope=\"general\"]").hidden = s, r.querySelector("[data-visual-scope=\"effect\"]").hidden = !s;
}
function mo(e) {
	return {
		...X,
		...Object.fromEntries(Array.from(e.querySelectorAll("[data-visual-setting]"), (e) => [e.dataset.visualSetting, co(e)])),
		visualAngle: G(e.querySelector(".vn-visual-angle")?.value)
	};
}
// scripts/visual-dialog/effect-controls/vn-range-fine-tune.ts
var ho = [
	"data-particle-setting",
	"data-particle-option",
	"data-visual-setting",
	"data-frame-control",
	"data-ov-field",
	"data-adjust"
].map((e) => `input[type="range"][${e}]`).concat("input.vn-visual-angle").join(","), go = "output, .vn-particle-range-value", _o = "label, .vn-frame-range, .vn-effect-option-range", vo = 150, yo = /* @__PURE__ */ new WeakMap(), bo = /* @__PURE__ */ new WeakMap();
function xo(e, t) {
	e.dispatchEvent(new Event(t, { bubbles: !0 }));
}
function So(e, t) {
	e.value = String(t), xo(e, "input"), xo(e, "change");
}
function Co(e, t) {
	let n = e?.closest(ho);
	return n && !n.disabled && (!t || n.closest(t)) ? n : null;
}
function wo(e) {
	let t = Number.parseFloat((e ?? "").replace(",", ".").replace(/[^\d.+-]/g, ""));
	return Number.isFinite(t) ? t : null;
}
function To(e, t) {
	let n = e.textContent, r = new AbortController();
	e.contentEditable = "plaintext-only", e.classList.add("vn-range-editing"), e.textContent = t.value, e.focus(), getSelection()?.selectAllChildren(e);
	let i = (i) => {
		if (r.signal.aborted) return;
		r.abort();
		let a = wo(e.textContent);
		e.removeAttribute("contenteditable"), e.classList.remove("vn-range-editing"), e.textContent = n, i && a !== null && So(t, a);
	}, { signal: a } = r;
	e.addEventListener("keydown", (e) => {
		e.stopPropagation(), (e.key === "Enter" || e.key === "Escape") && (e.preventDefault(), i(e.key === "Enter"));
	}, { signal: a }), e.addEventListener("beforeinput", (e) => {
		e.data && /[^\d.,+-]/.test(e.data) && e.preventDefault();
	}, { signal: a }), e.addEventListener("blur", () => i(!0), { signal: a });
}
function Eo(e, { scope: t = "", signal: n } = {}) {
	let r = yo.get(e) ?? /* @__PURE__ */ new Set();
	if (r.has(t)) return;
	yo.set(e, r.add(t)), n?.addEventListener("abort", () => r.delete(t)), e.addEventListener("wheel", (e) => {
		let { deltaX: n, deltaY: r, shiftKey: i } = e, a = Co(e.target, t), o = r || n;
		if (!a || !o || a.ownerDocument.activeElement !== a) return;
		e.preventDefault();
		let s = i ? 10 : 1;
		o < 0 ? a.stepUp(s) : a.stepDown(s), xo(a, "input"), clearTimeout(bo.get(a)), bo.set(a, window.setTimeout(() => xo(a, "change"), vo));
	}, {
		passive: !1,
		signal: n
	});
	let i = (e) => {
		let n = e.target.closest(go), r = Co(n?.closest(_o)?.querySelector(ho) ?? null, t);
		return n && r ? {
			readout: n,
			range: r
		} : null;
	};
	e.addEventListener("click", (e) => {
		let t = i(e);
		t && (e.preventDefault(), t.readout.isContentEditable || To(t.readout, t.range));
	}, { signal: n }), e.addEventListener("pointerover", (e) => {
		let t = i(e);
		t && !t.readout.classList.contains("vn-range-readout") && (t.readout.classList.add("vn-range-readout"), t.readout.title ||= game.i18n.localize("vn.atmosphere.rangeHint"));
	}, { signal: n });
}
// scripts/visual-dialog/effect-controls/vn-particle-effect-settings-ui.ts
var Do = qn, Oo = Se, ko = {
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
function Ao(e) {
	return e ? ct(game.i18n.localize(Oo[e])) : "";
}
function jo(e, t, n, r) {
	let i = t === "particleDeck" ? new Map(Wn().map((e) => [e.id, e.name])) : null;
	return e.map((e) => {
		let a = r && e === "classic" ? "float" : e, o = i ? i.get(e) ?? game.i18n.localize(i.size ? "vn.atmosphere.particleDeck.choose" : "vn.atmosphere.particleDeck.empty") : game.i18n.localize(`vn.atmosphere.${t}.${a}`);
		return `<option value="${k(e)}"${e === n ? " selected" : ""}>${k(o)}</option>`;
	}).join("");
}
var Mo = (e) => `${e}°`;
function No(e) {
	let t = e.closest(".vn-effect-option")?.querySelector("[data-particle-option-value]");
	t && (t.textContent = Mo(e.valueAsNumber));
}
function Po(e, t, n, r, i, a) {
	let o = Do[e];
	if (o) {
		let t = i[e] ?? o.default;
		return `<span class="vn-effect-option-range">
            <input type="range" data-particle-option="${e}" min="${o.min}" max="${o.max}" step="${o.step}" value="${t}">
            <output data-particle-option-value>${Mo(t)}</output>
        </span>`;
	}
	return `<select data-particle-option="${e}">
            ${jo(dr(n, r, e), t, i[e], a === "glass_dust")}
        </select>`;
}
function Fo(e, t, { showEffectName: n = !1 } = {}) {
	let r = or(e), i = cr(e, t);
	return Object.entries(ko).map(([a, [o, s]]) => `<label class="vn-effect-option"${dr(e, t, a).length || fr(e, t, a) ? "" : " hidden"}>
        <span><i class="fas ${o}" aria-hidden="true"></i> ${game.i18n.localize(`vn.atmosphere.${s}.label`)}
            ${n ? `<small data-particle-option-effect>${k(Ao(r))}</small>` : ""}</span>
        ${Po(a, s, e, t, i, r)}
    </label>`).join("");
}
function Io(e, t, n) {
	let r = or(t), i = cr(t, n);
	for (let [a, [, o]] of Object.entries(ko)) {
		let s = e?.querySelector(`[data-particle-option="${a}"]`);
		if (!s) continue;
		let c = s.closest(".vn-effect-option"), l = dr(t, n, a), u = fr(t, n, a);
		if (c.hidden = !l.length && !u, s.type === "range") s.value = String(i[a] ?? Do[a].default), No(s);
		else {
			let e = s;
			(a === "deck" || Array.from(e.options, (e) => e.value).join() !== l.join()) && (e.innerHTML = jo(l, o, i[a], r === "glass_dust")), i[a] != null && (e.value = String(i[a]));
		}
		let d = c.querySelector("[data-particle-option-effect]");
		d && (d.textContent = Ao(r));
	}
}
function Lo(e) {
	let t = (e) => game.i18n.localize(e), n = pr(e.particleEffect, e.particleEffectSettings);
	return `<div class="vn-particle-settings-switch" role="group" aria-label="${t("vn.bg.particleSettings")}">
        <input type="radio" name="vn-particle-settings-scope" id="vn-particle-settings-general"
            value="general" aria-controls="vn-particle-settings-general-panel" checked>
        <label for="vn-particle-settings-general">${t("vn.atmosphere.particleSettingsScope.general")}</label>
        <input type="radio" name="vn-particle-settings-scope" id="vn-particle-settings-effect"
            value="effect" aria-controls="vn-particle-settings-effect-panel"${n ? "" : " disabled"}>
        <label for="vn-particle-settings-effect">${t("vn.atmosphere.particleSettingsScope.effect")}</label>
        <span class="vn-particle-settings-thumb" aria-hidden="true"></span>
    </div>
    <div class="vn-particle-settings-page" id="vn-particle-settings-general-panel">${Ja(e)}</div>
    <div class="vn-particle-settings-page" id="vn-particle-settings-effect-panel" hidden>
        ${Fo(e.particleEffect, e.particleEffectSettings, { showEffectName: !0 })}
    </div>`;
}
function Ro(e, t, n) {
	let r = e?.querySelector("#vn-particle-settings-effect");
	if (!e || !r) return;
	let i = e.querySelector("#vn-particle-settings-general"), a = r === r.ownerDocument.activeElement;
	r.disabled = !pr(t, n), r.disabled && (i.checked = !0, a && i.focus()), e.querySelector("#vn-particle-settings-general-panel").hidden = r.checked, e.querySelector("#vn-particle-settings-effect-panel").hidden = !r.checked;
}
// scripts/utils/dialog.ts
function zo(e, { cancelValue: t = null, onSubmit: n, onRender: r, onClose: i = () => t } = {}) {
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
// scripts/visual-dialog/presets/vn-sequence-model.ts
function Bo(e) {
	return Z.some((t) => e?.[t]?.length);
}
function Vo(e, t) {
	return Z.every((n) => JSON.stringify(e?.[n] ?? []) === JSON.stringify(t?.[n] ?? []));
}
function Ho(e) {
	for (let t of li) Reflect.set(e, t, Z.some((e) => e === t) ? [] : {});
	return delete e.portraitNameplates, e;
}
function Uo(e, t) {
	let n = e[t];
	if (!n?.inheritActors || Bo(n) || t <= 0) return n;
	let r = t - 1, i = n.portraitNameplates;
	for (; r > 0 && e[r]?.inheritActors && !Bo(e[r]);) i ??= e[r].portraitNameplates, r--;
	let a = e[r];
	if (!Bo(a)) return n;
	let o = { ...n };
	for (let e of li) Reflect.set(o, e, structuredClone(a[e]));
	return o.portraitNameplates = structuredClone(i ?? a.portraitNameplates), o;
}
function Wo(e, t, n) {
	let r = e[t];
	if (!r.inheritActors || Bo(r) || !Vo(n, Uo(e, t))) return;
	let i = n.portraitNameplates ?? {}, a = Uo(e, t - 1)?.portraitNameplates ?? {}, o = Object.keys(i), s = o.length === Object.keys(a).length && o.every((e) => Object.hasOwn(a, e) && Pe.every((t) => i[e][t] === a[e][t]));
	Ho(n), s || (n.portraitNameplates = i);
}
function Go(e, t) {
	return Ko(e, t)[0]?.uuid ?? null;
}
function Ko(e, t) {
	for (let n = t - 1; n >= 0; n--) {
		let t = e[n];
		if (t.musicTracks != null || t.musicUuid) return Or(t).filter((e) => e.loop);
	}
	return [];
}
function qo(e, t) {
	let n = e[t];
	return n.musicTracks != null || n.musicUuid ? Or(n) : Ko(e, t);
}
// scripts/visual-dialog/presets/vn-scene-states-model.ts
function Jo(e, t) {
	return t ? e.states?.find((e) => e.id === t) ?? null : null;
}
function Yo(e, t) {
	return t === null ? null : Jo(e, t === void 0 ? e.defaultStateId : t)?.id ?? null;
}
function Xo(e, t) {
	let n = Jo(e, Yo(e, t));
	if (!n) return e;
	let { id: r, name: i, ...a } = n;
	return {
		...e,
		...a
	};
}
function Zo(e, t) {
	return Si(Xo(e, t));
}
// scripts/visual-dialog/overlay/vn-overlay-copy.ts
var Qo = 3, $o = (e) => "mode" in e && !!e.mode;
function es(e, t) {
	return [...e, ...t].sort((e, t) => a.indexOf(e.layer) - a.indexOf(t.layer) || c(e, t));
}
function ts(e, t, n, r) {
	let i = es(e, t), a = i.findIndex((e) => e.id === n);
	if (a < 0) return null;
	let o = i[a], s = $o(o) ? "lights" : "overlays";
	if (s === "lights" ? t.length >= 25 : e.length >= 50) return { full: s };
	let c = structuredClone(o);
	c.id = r, "fit" in c && c.fit === "cover" || (c.x += Qo, c.y += Qo), i.splice(a + 1, 0, c);
	let l = i.map((e, t) => ({
		...e,
		order: t
	}));
	return {
		overlays: l.filter((e) => !$o(e)),
		lights: l.filter($o),
		id: r
	};
}
// scripts/visual-dialog/overlay/vn-overlay-library.ts
var ns = "modules/player-queue/assets/overlays", rs = [
	"frames",
	"textures",
	"strips",
	"items"
], is = [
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
	src: `${ns}/${e.file ?? `${e.id}.svg`}`
}));
function as(e) {
	let t = ke(e).replace(/^\//, "");
	return is.find((e) => e.src === t || e.legacyFile && `${ns}/${e.legacyFile}` === t);
}
function os(e) {
	let t = as(e);
	return t ? game.i18n.localize(`vn.overlay.library.${t.id}`) : ke(e).split(/[\\/]/).pop().replace(/\.[^.]+$/, "") || e;
}
// scripts/visual-dialog/overlay/vn-light-library.ts
var $ = { mode: "add" }, ss = [
	{
		id: "sun",
		icon: "fa-sun",
		defaults: {
			...$,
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
			...$,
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
			...$,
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
			...$,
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
			...$,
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
			...$,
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
], cs = (e) => ss.find((t) => t.id === e), ls = "#9a9ab5", us = (e) => e.mode === "dark" ? ls : e.color, ds = (e) => e.mode === "dark" ? "fa-circle-half-stroke" : "fa-lightbulb", fs = "vn-overlay-handle", ps = (e) => `.vn-overlay-item[data-overlay-id="${CSS.escape(e)}"], .vn-light-marker[data-light-id="${CSS.escape(e)}"]`, ms = (e) => "angle" in e;
function hs(e, t) {
	let n = new Map([...e.querySelectorAll(":scope > .vn-light-marker")].map((e) => [e.dataset.lightId, e]));
	for (let r of t) {
		let t = n.get(r.id);
		n.delete(r.id), t || (t = document.createElement("div"), t.className = "vn-light-marker", t.dataset.lightId = r.id, t.innerHTML = "<span class=\"vn-light-dot\"><i class=\"fas\"></i></span>", e.append(t)), t.querySelector("i").className = `fas ${ds(r)}`, t.classList.toggle("vn-light-marker--directional", r.angle < 360), t.classList.toggle("vn-overlay-hidden", !r.visible);
		for (let [e, n] of [
			["--lx", `${r.x}%`],
			["--ly", `${r.y}%`],
			["--lw", `${r.width}%`],
			["--lrot", `${r.rotation}deg`],
			["--lc", us(r)]
		]) t.style.setProperty(e, n);
	}
	for (let e of n.values()) e.remove();
}
function gs(e, t) {
	e.querySelectorAll(".vn-overlay-item.is-selected, .vn-light-marker.is-selected").forEach((e) => e.classList.remove("is-selected")), e._vnHandleItem = t ?? null;
	let n = e.querySelector(`:scope > .${fs}`), r = t && e.querySelector(ps(t.id));
	if (!r || "fit" in t && t.fit === "cover") {
		n?.remove(), r?.classList.add("is-selected");
		return;
	}
	r.classList.add("is-selected");
	let i = ms(t);
	n || (n = document.createElement("div"), n.className = fs, e.append(n)), r.tagName === "IMG" && !r.complete && r.addEventListener("load", () => gs(e, e._vnHandleItem), { once: !0 });
	let a = e.clientWidth, o = e.clientHeight, s = t.rotation * Math.PI / 180, c, l;
	if (i) c = -Math.sin(s) * t.width / 200 * a, l = Math.cos(s) * t.width / 200 * a;
	else {
		let e = r.naturalWidth ? r.naturalHeight / r.naturalWidth : r.offsetHeight / Math.max(1, r.offsetWidth), n = t.width / 100 * a, i = n * e;
		c = (t.flip ? -1 : 1) * n / 2, l = i / 2;
	}
	let u = (e, t) => Math.min(Math.max(e, 12), t - 12), d = !i, f = d ? c * Math.cos(s) - l * Math.sin(s) : c, p = d ? c * Math.sin(s) + l * Math.cos(s) : l;
	n.style.left = `${u(t.x / 100 * a + f, a)}px`, n.style.top = `${u(t.y / 100 * o + p, o)}px`;
}
function _s(e, t, { list: r, id: i, mode: a = "move", onChange: o }) {
	let s = r.find((e) => e.id === i);
	if (!s || "fit" in s && s.fit === "cover") return;
	let c = e.getBoundingClientRect(), l = {
		x: c.left + s.x / 100 * c.width,
		y: c.top + s.y / 100 * c.height
	}, u = (e) => Math.hypot(e.clientX - l.x, e.clientY - l.y), d = Math.max(u(t), 4), f = r;
	try {
		e.setPointerCapture(t.pointerId);
	} catch {}
	e.classList.add("is-dragging");
	let p = (e) => {
		let l = a === "resize" ? { width: s.width * u(e) / d } : {
			x: s.x + (e.clientX - t.clientX) / c.width * 100,
			y: s.y + (e.clientY - t.clientY) / c.height * 100
		};
		f = (ms(s) ? de : n)(r.map((e) => e.id === i ? {
			...e,
			...l
		} : e)), o(f, !1);
	}, m = () => {
		e.removeEventListener("pointermove", p), e.removeEventListener("pointerup", m), e.removeEventListener("pointercancel", m), e.classList.remove("is-dragging"), o(f, !0);
	};
	e.addEventListener("pointermove", p), e.addEventListener("pointerup", m), e.addEventListener("pointercancel", m);
}
function vs(e, t) {
	if ("fit" in e && e.fit === "cover" || !(t.shiftKey || t.altKey)) return null;
	let n = -Math.sign(t.deltaY || t.deltaX);
	return n ? t.altKey ? { rotation: ((e.rotation + n * 5 + 180) % 360 + 360) % 360 - 180 } : { width: e.width * (n > 0 ? 1.06 : 1 / 1.06) } : null;
}
function ys(e, t) {
	if (e.button !== 0) return null;
	if (e.target.closest(`.${fs}`)) return t ? {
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
function bs(e, t = 50) {
	let n, r = (...r) => {
		clearTimeout(n), n = setTimeout(() => e(...r), t);
	};
	return r.cancel = () => clearTimeout(n), r;
}
export { Na as $, O as $n, Or as $t, Fo as A, j as An, ri as At, oo as B, _t as Bn, gi as Bt, Ko as C, Vn as Cn, Pi as Ct, Vo as D, $t as Dn, Wr as Dt, Wo as E, hn as En, ui as Et, mo as F, Et as Fn, li as Ft, Ja as G, ct as Gn, qr as Gt, so as H, St as Hn, si as Ht, ao as I, pt as In, X as It, Ga as J, nt as Jn, Si as Jt, Qa as K, Ne as Kn, Jr as Kt, fo as L, gt as Ln, ni as Lt, Io as M, At as Mn, ei as Mt, No as N, kt as Nn, Y as Nt, zo as O, Qt as On, Hr as Ot, Eo as P, jt as Pn, Rr as Pt, Ha as Q, et as Qn, Ar as Qt, uo as R, ht as Rn, ai as Rt, Go as S, Hn as Sn, Ii as St, Uo as T, jn as Tn, ti as Tt, Xa as U, yt as Un, xi as Ut, lo as V, A as Vn, _i as Vt, $a as W, k as Wn, bi as Wt, Ka as X, tt as Xn, Ir as Xt, Wa as Y, at as Yn, Lr as Yt, Va as Z, st as Zn, kr as Zt, Jo as _, Ln as _n, ve as _r, Li as _t, gs as a, vr as an, Ze as ar, ka as at, Ho as b, Rn as bn, Ni as bt, cs as c, Er as cn, ke as cr, ga as ct, rs as d, wr as dn, be as dr, na as dt, Fr as en, Xe as er, Pa as et, is as f, mr as fn, we as fr, Gi as ft, Yo as g, Gn as gn, Ee as gr, Ri as gt, ts as h, gr as hn, Ce as hr, Vi as ht, hs as i, Dr as in, Ve as ir, La as it, Ro as j, wt as jn, zr as jt, Lo as k, N as kn, ii as kt, ds as l, Tr as ln, Ae as lr, sa as lt, es as m, cr as mn, xe as mr, Hi as mt, ys as n, Mr as nn, rt as nr, Ia as nt, vs as o, _r as on, Me as or, Sa as ot, os as p, ur as pn, Se as pr, Ui as pt, Za as q, D as qn, G as qt, _s as r, jr as rn, He as rr, Ra as rt, ss as s, yr as sn, je as sr, Ca as st, bs as t, Nr as tn, Le as tr, Fa as tt, us as u, Cr as un, De as ur, ra as ut, Zo as v, In as vn, ye as vr, wi as vt, qo as w, U as wn, Z as wt, Bo as x, Un as xn, Oi as xt, Xo as y, Bn as yn, Ci as yt, po as z, mt as zn, di as zt };
