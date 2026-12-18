// scripts/visual-dialog/visual-effects/character-fx/config.ts
var e = [{
	id: "stylization",
	fx: /* @__PURE__ */ "none.hologram.shadow.ghost.glitch.fire.ice.gold.stone.glass.xray.memory.old_film.dream.noir.neon.invisible.rage.possessed.drunk.holy.arcane.archmage.astral_orbits.binding_seal.orbs.psionic.reality_rift.marionette.living_engraving".split(".")
}, {
	id: "signal",
	fx: ["vhs"]
}], t = {
	archmage: [{
		id: "archmage",
		label: "vn.charFx.variants.normal"
	}, {
		id: "archmage:rune_circle",
		label: "vn.charFx.variants.rune_circle"
	}],
	orbs: [
		{
			id: "orbs",
			label: "vn.charFx.variants.mana"
		},
		{
			id: "orbs:elements",
			label: "vn.charFx.variants.elements"
		},
		{
			id: "orbs:void",
			label: "vn.charFx.variants.void"
		}
	],
	arcane: [{
		id: "arcane",
		label: "vn.charFx.variants.rotating"
	}, {
		id: "arcane:floating",
		label: "vn.charFx.variants.floating"
	}],
	fire: [
		{
			id: "fire",
			label: "vn.charFx.variants.normal"
		},
		{
			id: "fire:embers",
			label: "vn.charFx.variants.embers"
		},
		{
			id: "fire:charred",
			label: "vn.charFx.variants.charred"
		}
	],
	ice: [
		{
			id: "ice",
			label: "vn.charFx.variants.normal"
		},
		{
			id: "ice:frozen",
			label: "vn.charFx.variants.frozen"
		},
		{
			id: "ice:crystal",
			label: "vn.charFx.variants.crystal"
		}
	],
	stone: [
		{
			id: "stone",
			label: "vn.charFx.variants.normal"
		},
		{
			id: "stone:mossy",
			label: "vn.charFx.variants.mossy"
		},
		{
			id: "stone:polished",
			label: "vn.charFx.variants.polished"
		},
		{
			id: "cracked",
			label: "vn.charFx.variants.cracked"
		}
	],
	hologram: [
		{
			id: "hologram",
			label: "vn.charFx.variants.normal"
		},
		{
			id: "hologram:terminal",
			label: "vn.charFx.variants.terminal"
		},
		{
			id: "hologram:stable",
			label: "vn.charFx.variants.stable"
		}
	],
	shadow: [{
		id: "shadow",
		label: "vn.charFx.variants.normal"
	}, {
		id: "shadow:smoke",
		label: "vn.charFx.variants.smoke"
	}],
	ghost: [{
		id: "ghost",
		label: "vn.charFx.variants.normal"
	}, {
		id: "ghost:trail",
		label: "vn.charFx.variants.trail"
	}],
	drunk: [
		{
			id: "drunk",
			label: "vn.charFx.variants.normal"
		},
		{
			id: "drunk:tipsy",
			label: "vn.charFx.variants.tipsy"
		},
		{
			id: "drunk:wasted",
			label: "vn.charFx.variants.wasted"
		}
	],
	neon: [
		{
			id: "neon",
			label: "vn.charFx.variants.normal"
		},
		{
			id: "neon:cyan",
			label: "vn.charFx.variants.cyan"
		},
		{
			id: "neon:acid",
			label: "vn.charFx.variants.acid"
		}
	],
	glass: [
		{
			id: "glass",
			label: "vn.charFx.variants.normal"
		},
		{
			id: "glass:large",
			label: "vn.charFx.variants.large"
		},
		{
			id: "glass:fine",
			label: "vn.charFx.variants.fine"
		}
	],
	holy: [{
		id: "holy",
		label: "vn.charFx.variants.normal"
	}, {
		id: "holy_radiant",
		label: "vn.charFx.variants.exalted"
	}]
}, n = e.flatMap((e) => e.fx.flatMap((e) => t[e]?.map((e) => e.id) ?? [e]));
function r(e) {
	return Object.keys(t).find((n) => t[n].some((t) => t.id === e)) ?? e;
}
function i(e) {
	for (let n of Object.values(t)) {
		let t = n.find((t) => t.id === e);
		if (t && e.includes(":")) return t.label;
	}
	return `vn.charFx.${e}`;
}
var a = {
	none: "fa-wand-magic-sparkles",
	hologram: "fa-cube",
	shadow: "fa-moon",
	ghost: "fa-ghost",
	glitch: "fa-bolt",
	fire: "fa-fire",
	ice: "fa-snowflake",
	gold: "fa-crown",
	stone: "fa-mountain",
	cracked: "fa-hammer",
	glass: "fa-gem",
	xray: "fa-x-ray",
	memory: "fa-clock-rotate-left",
	old_film: "fa-clapperboard",
	dream: "fa-cloud",
	noir: "fa-film",
	neon: "fa-lightbulb",
	invisible: "fa-eye-slash",
	rage: "fa-face-angry",
	possessed: "fa-skull",
	drunk: "fa-wine-bottle",
	holy: "fa-hands-praying",
	arcane: "fa-cubes",
	archmage: "fa-hat-wizard",
	astral_orbits: "fa-meteor",
	binding_seal: "fa-lock",
	orbs: "fa-circle",
	psionic: "fa-brain",
	reality_rift: "fa-circle-notch",
	marionette: "fa-diagram-project",
	living_engraving: "fa-pen-nib",
	holy_radiant: "fa-sun",
	vhs: "fa-tape"
};
function o(e) {
	let t = {};
	if (!e || typeof e != "object") return t;
	for (let [r, i] of Object.entries(e)) typeof i == "string" && i !== "none" && n.includes(i) && (t[r] = i);
	return t;
}
export { r as a, t as i, e as n, i as o, a as r, o as s, n as t };
