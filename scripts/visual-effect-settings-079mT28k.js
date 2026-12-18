// scripts/visual-dialog/visual-effects/atmosphere/config/visual-effect-settings.ts
var e = Object.freeze({
	initial: 4,
	min: 1,
	max: 6
}), t = Object.freeze({
	all: "voidBreachNebulaLimit",
	dark: "voidBreachDarkLimit",
	fissure: "voidBreachFissureLimit",
	planes: "voidBreachPlanesLimit"
}), n = Object.freeze({
	vhs: "vhsInterface",
	"vhs:night": "vhsNightInterface",
	"vhs:chewed": "vhsChewedInterface"
});
function r(t) {
	return {
		effect: t === "all" ? "void_breach" : `void_breach:${t}`,
		control: "range",
		...e,
		initial: Number(e.initial),
		unit: "",
		label: "vn.atmosphere.visualSettings.voidBreachLimit",
		icon: "fa-burst"
	};
}
var i = {
	stormLightning: {
		effect: "storm",
		control: "toggle",
		initial: !1,
		label: "vn.atmosphere.visualSettings.stormLightning",
		icon: "fa-bolt"
	},
	stormFlashRate: {
		effect: "storm",
		control: "range",
		initial: 100,
		max: 200,
		label: "vn.atmosphere.visualSettings.stormFlashRate",
		icon: "fa-clock"
	},
	stormBoltSize: {
		effect: "storm",
		control: "range",
		initial: 100,
		min: 50,
		max: 150,
		label: "vn.atmosphere.visualSettings.stormBoltSize",
		icon: "fa-expand"
	},
	astralParallax: {
		effect: "planes:astral",
		control: "toggle",
		initial: !0,
		label: "vn.atmosphere.visualSettings.astralParallax",
		icon: "fa-arrows-up-down-left-right"
	},
	lensFlareX: {
		effect: "lens_flare",
		includeVariants: !0,
		control: "range",
		step: .1,
		initial: 72,
		min: -20,
		max: 120,
		label: "vn.atmosphere.visualSettings.lensFlareX",
		icon: "fa-arrows-left-right"
	},
	lensFlareY: {
		effect: "lens_flare",
		includeVariants: !0,
		control: "range",
		step: .1,
		initial: 22,
		min: -20,
		max: 120,
		label: "vn.atmosphere.visualSettings.lensFlareY",
		icon: "fa-arrows-up-down"
	},
	flashlightTilt: {
		effect: "flashlight",
		control: "range",
		step: .1,
		initial: 0,
		min: -90,
		max: 90,
		unit: "°",
		label: "vn.atmosphere.visualSettings.flashlightTilt",
		icon: "fa-location-arrow"
	},
	flashlightWidth: {
		effect: "flashlight",
		control: "range",
		initial: 0,
		label: "vn.atmosphere.visualSettings.flashlightWidth",
		icon: "fa-arrows-left-right"
	},
	monochromeAmount: {
		effect: "monochrome",
		control: "range",
		initial: 100,
		label: "vn.atmosphere.visualSettings.monochromeAmount",
		icon: "fa-circle-half-stroke"
	},
	floodLevel: {
		effect: "flood",
		control: "range",
		initial: 35,
		label: "vn.atmosphere.visualSettings.floodLevel",
		icon: "fa-water"
	},
	floodColor: {
		effect: "flood",
		control: "color",
		initial: "#359eaf",
		label: "vn.atmosphere.visualSettings.floodColor",
		icon: "fa-palette"
	},
	mirrorWorldColor: {
		effect: "mirror_world",
		control: "color",
		initial: "#78cfff",
		label: "vn.atmosphere.visualSettings.mirrorWorldColor",
		icon: "fa-palette"
	},
	hologramScanColor: {
		effect: "hologram",
		control: "color",
		initial: "#96faff",
		label: "vn.atmosphere.visualSettings.hologramScanColor",
		icon: "fa-palette"
	},
	eclipsePhase: {
		effect: "eclipse:phase",
		control: "range",
		initial: 25,
		label: "vn.atmosphere.visualSettings.eclipsePhase",
		icon: "fa-moon"
	},
	snowDepth: {
		effect: "ice:blizzard",
		control: "range",
		initial: 0,
		label: "vn.atmosphere.visualSettings.snowDepth",
		icon: "fa-snowflake"
	},
	glassCrackSize: {
		effect: "glass_shatter",
		control: "range",
		initial: 50,
		label: "vn.atmosphere.visualSettings.glassCrackSize",
		icon: "fa-expand"
	},
	glassShardSize: {
		effect: "glass_shatter:background",
		control: "select",
		initial: "medium",
		label: "vn.atmosphere.visualSettings.glassShardSize",
		icon: "fa-shapes",
		choices: {
			small: "vn.atmosphere.visualSettings.glassShardSmall",
			medium: "vn.atmosphere.visualSettings.glassShardMedium",
			large: "vn.atmosphere.visualSettings.glassShardLarge"
		}
	},
	oldTvFrame: {
		effect: "old_tv",
		includeVariants: !0,
		control: "select",
		initial: "none",
		label: "vn.atmosphere.visualSettings.oldTvFrame",
		icon: "fa-tv",
		choices: {
			none: "vn.atmosphere.visualSettings.tvFrameNone",
			wood: "vn.atmosphere.visualSettings.tvFrameWood",
			plastic: "vn.atmosphere.visualSettings.tvFramePlastic"
		}
	},
	vhsInterface: {
		effect: "vhs",
		control: "toggle",
		initial: !0,
		label: "vn.atmosphere.visualSettings.vhsInterface",
		icon: "fa-play"
	},
	vhsNightInterface: {
		effect: "vhs:night",
		control: "toggle",
		initial: !0,
		label: "vn.atmosphere.visualSettings.vhsNightInterface",
		icon: "fa-camera"
	},
	vhsChewedInterface: {
		effect: "vhs:chewed",
		control: "toggle",
		initial: !0,
		label: "vn.atmosphere.visualSettings.vhsChewedInterface",
		icon: "fa-play"
	},
	...Object.fromEntries(Object.entries(t).map(([e, t]) => [t, r(e)])),
	gravitySize: {
		effect: "gravity_collapse",
		control: "range",
		initial: 100,
		min: 35,
		max: 175,
		label: "vn.atmosphere.visualSettings.gravitySize",
		icon: "fa-expand"
	},
	gravityRefraction: {
		effect: "gravity_collapse",
		control: "range",
		initial: 65,
		label: "vn.atmosphere.visualSettings.gravityRefraction",
		icon: "fa-wand-sparkles"
	},
	gravityRingColor: {
		effect: "gravity_collapse",
		control: "color",
		initial: "#ff9c55",
		label: "vn.atmosphere.visualSettings.gravityRingColor",
		icon: "fa-palette"
	},
	ruptureLength: {
		effect: "space_rupture",
		includeVariants: !0,
		control: "range",
		initial: 100,
		min: 35,
		max: 160,
		label: "vn.atmosphere.visualSettings.ruptureLength",
		icon: "fa-arrows-left-right"
	},
	ruptureAperture: {
		effect: "space_rupture",
		includeVariants: !0,
		control: "range",
		initial: 100,
		min: 35,
		max: 320,
		label: "vn.atmosphere.visualSettings.ruptureAperture",
		icon: "fa-arrows-up-down"
	},
	ruptureOffset: {
		effect: "space_rupture",
		includeVariants: !0,
		control: "range",
		step: .1,
		initial: 0,
		min: -50,
		max: 50,
		label: "vn.atmosphere.visualSettings.ruptureOffset",
		icon: "fa-up-down"
	},
	ruptureTilt: {
		effect: "space_rupture",
		includeVariants: !0,
		control: "range",
		step: .1,
		initial: 0,
		min: -60,
		max: 60,
		unit: "°",
		label: "vn.atmosphere.visualSettings.ruptureTilt",
		icon: "fa-rotate"
	},
	ruptureRefraction: {
		effect: "space_rupture:fracture",
		control: "range",
		initial: 100,
		label: "vn.atmosphere.visualSettings.ruptureRefraction",
		icon: "fa-wand-sparkles"
	},
	cosmicHorizonOffset: {
		effect: "cosmic_horror",
		control: "range",
		step: .1,
		initial: 0,
		min: -35,
		max: 55,
		label: "vn.atmosphere.visualSettings.cosmicHorizonOffset",
		icon: "fa-arrows-up-down"
	},
	cosmicLightRemaining: {
		effect: "cosmic_horror:extinction",
		control: "range",
		initial: 100,
		label: "vn.atmosphere.visualSettings.cosmicLightRemaining",
		icon: "fa-star-half-stroke"
	},
	cosmicEntity: {
		effect: "cosmic_entity",
		control: "select",
		initial: "eye",
		label: "vn.atmosphere.visualSettings.cosmicEntity",
		aliases: { eye_mouth: "mouth" },
		icon: "fa-eye",
		choices: {
			eye: "vn.atmosphere.visualSettings.entityEye",
			void_eye: "vn.atmosphere.visualSettings.entityVoidEye",
			mouth: "vn.atmosphere.visualSettings.entityMouth",
			void_mouth: "vn.atmosphere.visualSettings.entityVoidMouth"
		}
	}
};
function a({ effect: e, includeVariants: t }, n) {
	return e === n || t === !0 && n?.startsWith(`${e}:`) === !0;
}
export { a, t as i, i as n, e as r, n as t };
