import { $ as e, $n as t, $t as n, An as r, B as i, Bn as a, Bt as o, C as s, Ct as c, D as l, Dt as u, E as d, En as f, Et as p, Fn as m, Ft as h, Gn as g, Gt as _, Hn as v, Ht as y, I as ee, In as te, It as ne, J as re, Jn as ie, Jt as ae, K as oe, Kn as se, L as ce, Ln as le, Lt as ue, M as de, Mn as fe, Mt as pe, N as me, Nn as he, Nt as ge, O as _e, On as ve, Ot as ye, P as be, Pn as xe, Pt as Se, Q as Ce, Qn as we, Qt as Te, R as Ee, Rn as De, Rt as Oe, S as ke, Sn as Ae, St as je, T as b, Tn as Me, Tt as Ne, U as Pe, Un as Fe, Ut as Ie, V as Le, Vn as Re, Vt as ze, Wn as x, Xn as Be, Xt as Ve, Y as He, Yn as Ue, Yt as We, Z as Ge, Zn as Ke, Zt as qe, _ as Je, _n as Ye, _r as Xe, _t as S, a as Ze, ar as Qe, at as $e, b as et, bn as tt, cn as nt, ct as rt, dn as it, dr as at, dt as C, en as ot, et as st, fn as ct, fr as lt, g as ut, gn as dt, gr as ft, gt as w, h as pt, hn as mt, hr as ht, ht as gt, i as _t, in as vt, ir as yt, it as bt, j as xt, jn as St, jt as Ct, k as wt, kn as Tt, kt as Et, lr as Dt, lt as Ot, mn as kt, mr as At, n as jt, nn as Mt, nr as Nt, o as Pt, ot as Ft, p as It, pn as Lt, pr as Rt, q as zt, qn as Bt, qt as Vt, r as Ht, rn as Ut, rr as Wt, rt as Gt, sr as Kt, st as qt, t as Jt, tn as Yt, tr as Xt, tt as Zt, ur as Qt, ut as $t, v as en, vn as tn, vr as nn, vt as rn, w as an, wn as on, wt as sn, x as cn, xt as ln, yn as un, z as dn, zn as fn, zt as pn } from "./timing-D3ob2emY.js";
import { T as mn, a as hn, c as gn, d as _n, f as vn, g as yn, i as bn, m as xn, o as Sn, s as Cn, t as wn, u as T, w as Tn, y as En } from "./vn-scene-frame-CzrV4W8w.js";
import { o as Dn, t as E } from "./pixi-background-effect-FvNp9pqh.js";
import { n as On, t as kn } from "./math-gmytRFiT.js";
import { i as An, n as jn, r as Mn, t as Nn } from "./config-B8AgLP9H.js";
import { n as Pn, r as Fn, t as In } from "./renderer-CemZsHSf.js";
import { i as Ln, n as D, r as Rn, t as zn } from "./visual-effect-settings-079mT28k.js";
import { t as Bn } from "./seeded-random-CpAovJlZ.js";
import { n as O } from "./scene-intro-DsShXq6H.js";
import { t as Vn } from "./easing-clG9C_9h.js";
import { n as Hn, t as Un } from "./animation-readiness-lBpNrbgR.js";
import { n as Wn, r as Gn } from "./rupture-geometry-0u3TuR6s.js";
import { _ as Kn, d as qn, f as Jn, h as Yn, o as Xn, v as Zn } from "./vn-overlays-Fu-B66WH.js";
import { c as Qn } from "./vn-lights-B9PmE569.js";
// scripts/queue/queue-constants.ts
var k = "player-queue", $n = "icons/svg/mystery-man.svg", er = {
	LOW: {
		value: 0,
		label: "!",
		name: "playerQueue.priority.low",
		color: "#28a745",
		sound: "request0.wav",
		icon: "request0.webp"
	},
	MEDIUM: {
		value: 1,
		label: "!!",
		name: "playerQueue.priority.medium",
		color: "#ffc107",
		sound: "request1.wav",
		icon: "request1.webp"
	},
	HIGH: {
		value: 2,
		label: "!!!",
		name: "playerQueue.priority.high",
		color: "#dc3545",
		sound: "request2.wav",
		icon: "request2.webp"
	}
}, tr = new Map(Object.values(er).map((e) => [e.value, e])), nr = new Set(tr.keys());
function rr(e) {
	return nr.has(e);
}
var ir = {
	0: "enableLowPrioritySound",
	1: "enableMediumPrioritySound",
	2: "enableHighPrioritySound"
};
function ar(e) {
	return tr.get(e) ?? er.LOW;
}
function or(e) {
	return `modules/${k}/assets/${ar(e).icon}`;
}
function A(e) {
	return game.settings.get(k, e);
}
function sr(e) {
	if (!e) return;
	let t = !!A("darkTheme");
	e.classList.toggle("themed", t), e.classList.toggle("theme-dark", t);
}
function cr() {
	return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? !1;
}
function lr(e, t) {
	let n = game.i18n.format("playerQueue.floatingQueue.itemLabel", {
		name: e.name,
		position: t + 1,
		priority: game.i18n.localize(ar(e.priority).name)
	});
	return t === 0 ? `${n}, ${game.i18n.localize("playerQueue.floatingQueue.next")}` : n;
}
function ur(e, t) {
	let n = ar(t);
	return `${e} - ${game.i18n.localize(n.name)} ${game.i18n.localize("playerQueue.priority.suffix")}`;
}
// scripts/queue/queue-model.ts
function dr(e) {
	return typeof e == "object" && !!e;
}
var fr = (e, t) => t.priority - e.priority || e.order - t.order, pr = class e {
	rev = 0;
	nextOrder = 1;
	entries = Object.freeze([]);
	last = null;
	static normalize(t) {
		let n = dr(t) ? t : {}, r = Array.isArray(n.entries) ? n.entries : [], i = [];
		for (let e of r) {
			if (!dr(e) || typeof e.id != "string") continue;
			let t = game.users.get(e.id), n = Number(e.priority);
			t && rr(n) && i.push({
				id: t.id,
				name: t.name,
				avatar: t.avatar || "icons/svg/mystery-man.svg",
				priority: n,
				order: Number(e.order) || 0,
				timestamp: Number(e.timestamp) || 0
			});
		}
		let a = i.reduce((e, t) => Math.max(e, t.order), 0);
		return {
			rev: Number(n.rev) || 0,
			nextOrder: Math.max(Number(n.nextOrder) || 1, a + 1),
			entries: i,
			last: e.normalizeLast(n.last)
		};
	}
	static normalizeLast(e) {
		return !dr(e) || typeof e.type != "string" ? null : {
			type: e.type,
			ids: Array.isArray(e.ids) ? e.ids.map(String) : [],
			by: String(e.by ?? "")
		};
	}
	shouldAdopt(e) {
		return e.rev === this.rev ? e.nextOrder !== this.nextOrder || e.entries.length !== this.entries.length || [...e.entries].sort(fr).some((e, t) => {
			let n = this.entries[t];
			return e.id !== n.id || e.priority !== n.priority || e.order !== n.order || e.timestamp !== n.timestamp;
		}) : e.rev > this.rev;
	}
	adopt(e) {
		this.rev = e.rev, this.nextOrder = e.nextOrder, this.last = e.last ?? null, this.entries = Object.freeze(e.entries.map((e) => Object.freeze({ ...e })).sort(fr));
	}
	has(e) {
		return this.entries.some((t) => t.id === e);
	}
	get(e) {
		return this.entries.find((t) => t.id === e);
	}
	priorities() {
		return new Map(this.entries.map((e) => [e.id, e.priority]));
	}
	createDraft() {
		return {
			entries: this.entries.map((e) => ({ ...e })),
			nextOrder: this.nextOrder
		};
	}
	nextState(e, t = null) {
		return {
			rev: this.rev + 1,
			nextOrder: e.nextOrder,
			entries: e.entries,
			last: t
		};
	}
	static setPriority(e, t, n, r) {
		let i = e.entries.find((e) => e.id === t.id);
		return i ? i.priority !== n && (i.priority = n, i.order = e.nextOrder++, i.timestamp = Date.now(), !0) : r ? (e.entries.push({
			id: t.id,
			name: t.name,
			avatar: t.avatar || "icons/svg/mystery-man.svg",
			priority: n,
			order: e.nextOrder++,
			timestamp: Date.now()
		}), !0) : !1;
	}
	static remove(e, t) {
		let n = e.entries.length;
		return e.entries = e.entries.filter((e) => !t.includes(e.id)), e.entries.length !== n;
	}
	static clear(e) {
		return e.entries.length ? (e.entries = [], !0) : !1;
	}
};
// scripts/queue/queue-network.ts
function mr(...[e, t]) {
	switch (e) {
		case "join":
		case "change":
		case "remove":
		case "announce": return {
			...t,
			action: e
		};
		case "leave":
		case "clear":
		case "resync": return { action: e };
	}
}
function hr(e) {
	if (!e || typeof e != "object" || !("action" in e)) return null;
	let { action: t } = e;
	switch (t) {
		case "join":
		case "change": {
			let n = Number("priority" in e ? e.priority : void 0);
			return rr(n) ? {
				action: t,
				priority: n
			} : null;
		}
		case "remove":
		case "announce": return "userId" in e ? {
			action: t,
			userId: String(e.userId)
		} : null;
		case "leave":
		case "clear":
		case "resync": return { action: t };
		default: return null;
	}
}
var gr = class extends Error {}, _r = class extends Error {}, vr = /* @__PURE__ */ new Set([
	"not-host",
	"not-ready",
	"error"
]), yr = class e {
	static socket = null;
	#e;
	#t = !1;
	#n = Promise.resolve();
	#r = 0;
	#i = /* @__PURE__ */ new Map();
	constructor(e) {
		this.#e = e, globalThis.Hooks?.on("userConnected", () => {
			this.#t = !1;
		}), globalThis.Hooks?.on("updateUser", (e, t) => {
			"role" in t && (this.#t = !1);
		});
	}
	get isHost() {
		return !!game.users.activeGM?.isSelf;
	}
	isLocallyThrottled() {
		let e = Date.now();
		return e - this.#r < 700 || (this.#r = e, !1);
	}
	async request(...e) {
		let t = mr(...e), n = await this.#a(t);
		return n.reason === "not-host" && (n = await this.#a(t)), !n.ok && !n.notified && n.reason && vr.has(n.reason) && ui.notifications.warn(game.i18n.localize("playerQueue.notify.retry")), n;
	}
	async #a(t) {
		let n = game.users.activeGM;
		if (!n) return ui.notifications.warn(game.i18n.localize("playerQueue.notify.noGM")), {
			ok: !1,
			reason: "no-gm",
			notified: !0
		};
		try {
			if (n.isSelf) return await this.handleRequest(t, game.user.id);
			if (!e.socket) throw Error("socket is not ready");
			return await e.socket.executeAsUser("playerQueueRequest", n.id, t);
		} catch (e) {
			return console.error("[PlayerQueue] request failed:", t.action, e), ui.notifications.warn(game.i18n.localize("playerQueue.notify.requestFailed")), {
				ok: !1,
				reason: "error",
				notified: !0
			};
		}
	}
	async handleRequest(e, t) {
		if (!this.isHost) return {
			ok: !1,
			reason: "not-host"
		};
		if (!this.#e.isLoaded) return {
			ok: !1,
			reason: "not-ready"
		};
		if (!t) return {
			ok: !1,
			reason: "invalid"
		};
		let n = game.users.get(t), r = hr(e);
		if (!n || !r) return {
			ok: !1,
			reason: "invalid"
		};
		try {
			return await this.#o(r, n, t);
		} catch (e) {
			if (e instanceof gr) return {
				ok: !1,
				reason: "error"
			};
			if (e instanceof _r) return {
				ok: !1,
				reason: "not-host"
			};
			throw e;
		}
	}
	async #o(e, t, n) {
		switch (e.action) {
			case "join":
			case "change": {
				let { priority: r } = e;
				if (this.#s(n)) return {
					ok: !1,
					reason: "throttled"
				};
				let i = await this.#c((n) => pr.setPriority(n, t, r, e.action === "join"), {
					type: e.action,
					ids: [n],
					by: n
				});
				return i ? {
					ok: !0,
					changed: i
				} : {
					ok: !1,
					changed: i,
					reason: "unchanged"
				};
			}
			case "leave": return await this.#c((e) => pr.remove(e, [n]), {
				type: "leave",
				ids: [n],
				by: n
			}), { ok: !0 };
			case "remove":
			case "announce": {
				if (!t.isGM) return {
					ok: !1,
					reason: "forbidden"
				};
				let r = e.userId;
				return { ok: await this.#c((e) => pr.remove(e, [r]), {
					type: e.action,
					ids: [r],
					by: n
				}) };
			}
			case "clear": return t.isGM ? (await this.#c(pr.clear, {
				type: "clear",
				ids: [],
				by: n
			}), { ok: !0 }) : {
				ok: !1,
				reason: "forbidden"
			};
			case "resync": return t.isGM ? (await this.#c(() => !0, {
				type: "resync",
				ids: [],
				by: n
			}), { ok: !0 }) : {
				ok: !1,
				reason: "forbidden"
			};
		}
	}
	#s(e) {
		let t = Date.now();
		return t - (this.#i.get(e) ?? 0) < 300 || (this.#i.set(e, t), !1);
	}
	#c(e, t) {
		let { model: n } = this.#e, r = this.#n.then(async () => {
			if (!this.isHost) throw new _r();
			if (!this.#t) {
				let e = await this.#l();
				if (!this.isHost) throw new _r();
				e && n.shouldAdopt(e) && this.#e.applyState(e), this.#t = !0;
			}
			let r = n.createDraft();
			if (!e(r)) return !1;
			let i = n.nextState(r, t);
			return await this.#u(i), n.rev < i.rev && this.#e.applyState(i), !0;
		});
		return this.#n = r.catch(() => {}), r;
	}
	async #l() {
		try {
			let e = globalThis.CONFIG?.Setting?.documentClass, t = k + ".queueState";
			if (e?.database?.get) {
				let n = (await e.database.get(e, { query: { key: t } }, game.user)).find((e) => e.key === t && !e.user);
				if (n) return pr.normalize(n.value);
			}
			return pr.normalize(game.settings.get?.(k, "queueState"));
		} catch (e) {
			throw console.error("[PlayerQueue] Cannot synchronize new host", e), new gr("Queue state could not be read", { cause: e });
		}
	}
	async #u(e) {
		try {
			await game.settings.set(k, "queueState", structuredClone(e));
		} catch (e) {
			throw console.error("[PlayerQueue] Error saving queue state:", e), new gr("Queue state could not be saved", { cause: e });
		}
	}
}, br = class {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n(e) {
		let t = this.#e.get(e);
		return t || (t = new Audio(`modules/${k}/assets/${e}`), t.preload = "auto", this.#e.set(e, t)), t;
	}
	play(e, t = !1) {
		try {
			if (!A("enableSounds") || A("soundOnlyForSelf") && !t) return;
			let n = ir[e];
			if (n && !A(n)) return;
			let r = A("soundVolume") / 100;
			if (r <= 0) return;
			let i = this.#n(ar(e).sound);
			i.currentTime = 0, i.volume = r, i.play().catch(() => {});
		} catch (e) {
			console.error("Error playing priority sound:", e);
		}
	}
	playRemote(e, t) {
		let n = Date.now();
		n - (this.#t.get(e) ?? 0) < 1500 || (this.#t.set(e, n), this.play(t, !1));
	}
}, { ApplicationV2: xr, HandlebarsApplicationMixin: Sr } = foundry.applications.api, Cr = {
	low: "playerQueue.dialog.joinTitleLow",
	medium: "playerQueue.dialog.joinTitleMedium",
	high: "playerQueue.dialog.joinTitleHigh"
}, wr = {
	low: "playerQueue.dialog.changeTitleLow",
	medium: "playerQueue.dialog.changeTitleMedium",
	high: "playerQueue.dialog.changeTitleHigh"
}, Tr = [
	{
		cls: "low",
		priority: er.LOW
	},
	{
		cls: "medium",
		priority: er.MEDIUM
	},
	{
		cls: "high",
		priority: er.HIGH
	}
], Er = class e extends Sr(xr) {
	static DEFAULT_OPTIONS = {
		id: "player-queue-dialog",
		classes: ["pq-queue-window"],
		window: {
			title: "playerQueue.dialog.title",
			icon: "fas fa-users",
			resizable: !0
		},
		position: {
			width: 460,
			height: 580
		},
		actions: {
			join: e.#r,
			change: e.#i,
			leave: e.#a,
			clear: e.#o,
			announce: e.#s,
			remove: e.#c
		}
	};
	static PARTS = { main: {
		template: `modules/${k}/templates/queue-window.hbs`,
		scrollable: [".pq-body"]
	} };
	#e;
	#t = null;
	constructor(e, t = {}) {
		super(t), this.#e = e;
	}
	async _prepareContext(e) {
		let t = this.#e.queue, n = game.user.isGM, r = (e) => game.i18n.localize(e), i = t.find((e) => e.id === game.user.id), a = t.map((e, t) => {
			let n = ar(e.priority);
			return {
				id: e.id,
				name: e.name,
				avatar: e.avatar,
				color: n.color,
				priority: e.priority,
				priorityName: r(n.name),
				icon: or(e.priority),
				position: t + 1,
				isNext: t === 0,
				isMe: e.id === game.user.id
			};
		}), o = (e) => Tr.map(({ cls: t, priority: n }) => ({
			cls: t,
			value: n.value,
			color: n.color,
			icon: or(n.value),
			text: r(n.name),
			title: r(e[t]),
			active: i?.priority === n.value
		}));
		return {
			isGM: n,
			inQueue: !!i,
			rows: a,
			next: t[0] ? {
				name: t[0].name,
				avatar: t[0].avatar
			} : null,
			fallbackAvatar: $n,
			joinButtons: o(Cr),
			changeButtons: o(wr),
			countText: game.i18n.format("playerQueue.dialog.playerCount", { count: t.length }),
			announceLabel: r("playerQueue.dialog.announce"),
			removeLabel: r("playerQueue.dialog.remove")
		};
	}
	applyThemeOverride() {
		sr(this.element);
	}
	#n() {
		let e = document.activeElement;
		if (!(e instanceof HTMLElement) || !this.element?.contains(e)) return null;
		let { action: t, userId: n, priority: r } = e.dataset;
		return t ? {
			action: t,
			userId: n,
			priority: r
		} : null;
	}
	async _preRender(e, t) {
		await super._preRender?.(e, t), this.#t = this.#n();
	}
	_onRender(e, t) {
		super._onRender?.(e, t), this.applyThemeOverride();
		let n = this.#t;
		this.#t = null, n && [...this.element.querySelectorAll("[data-action]")].find((e) => e.dataset.action === n.action && e.dataset.userId === n.userId && e.dataset.priority === n.priority)?.focus();
	}
	static #r(e, t) {
		let n = Number(t.dataset.priority);
		rr(n) && this.#e.joinQueueWithPriority(n);
	}
	static #i(e, t) {
		let n = Number(t.dataset.priority);
		rr(n) && this.#e.changePriority(n);
	}
	static #a() {
		this.#e.leaveQueue();
	}
	static #o() {
		this.#e.clearQueue();
	}
	static #s(e, t) {
		let { userId: n } = t.dataset;
		n && this.#e.announcePlayerAndRemove(n);
	}
	static #c(e, t) {
		let { userId: n } = t.dataset;
		n && this.#e.removePlayerFromQueue(n);
	}
}, Dr = `${k}-position`, Or = 10, kr = 50, Ar = 250, jr = 500, Mr = {
	ArrowLeft: [-1, 0],
	ArrowRight: [1, 0],
	ArrowUp: [0, -1],
	ArrowDown: [0, 1]
}, Nr = class {
	#e;
	#t = null;
	constructor(e) {
		this.#e = e;
	}
	get element() {
		return document.getElementById("floating-queue");
	}
	update() {
		let e = this.element;
		if (this.#n() || this.#e.queue.length === 0) {
			this.destroy();
			return;
		}
		let t = !!A("queueCompact");
		e && e.classList.contains("compact") !== t && (this.destroy(), e = null), e ||= this.#r(t), t ? this.#l(e) : this.#u(e);
	}
	#n() {
		if (A("queueDuringScene") !== "top") return !1;
		let e = window.visualNovelScene?.state;
		return !!e?.isActive && !e.minimized;
	}
	rebuild() {
		this.destroy(), this.update();
	}
	destroy() {
		this.#t?.abort(), this.#t = null, this.element?.remove();
	}
	#r(e) {
		let t = document.createElement("div");
		t.id = "floating-queue", t.className = "floating-queue", t.setAttribute("role", "region"), t.setAttribute("aria-label", game.i18n.localize("playerQueue.dialog.title")), t.classList.add(A("queueOrientation")), t.classList.toggle("compact", e), t.style.setProperty("--queue-size", A("queueSize") + "px"), t.style.setProperty("--queue-max-items", String(A("queueMaxItems")));
		let n = Xe(Dr);
		return n && typeof n == "object" && "x" in n && typeof n.x == "number" && Number.isFinite(n.x) && "y" in n && typeof n.y == "number" && Number.isFinite(n.y) ? (t.style.position = "fixed", t.style.left = Math.min(Math.max(0, n.x), window.innerWidth - 60) + "px", t.style.top = Math.min(Math.max(0, n.y), window.innerHeight - 60) + "px") : this.#i(t, A("queuePosition")), document.body.appendChild(t), this.#a(t), t;
	}
	#i(e, t) {
		Object.assign(e.style, {
			top: "",
			bottom: "",
			left: "",
			right: ""
		});
		let n = {
			"top-left": {
				top: "20px",
				left: "20px"
			},
			"top-right": {
				top: "20px",
				right: "20px"
			},
			"bottom-left": {
				bottom: "20px",
				left: "20px"
			},
			"bottom-right": {
				bottom: "20px",
				right: "20px"
			}
		};
		Object.assign(e.style, n[t] || n["bottom-right"]);
	}
	#a(e) {
		this.#t?.abort(), this.#t = new AbortController();
		let { signal: t } = this.#t, n = document.createElement("div");
		n.className = "drag-handle", n.textContent = "⋮⋮", n.tabIndex = 0, n.setAttribute("role", "button");
		let r = game.i18n.localize("playerQueue.floatingQueue.dragHandle");
		n.title = r, n.setAttribute("aria-label", r), e.appendChild(n), n.addEventListener("pointerdown", (t) => {
			if (t.pointerType === "mouse" && t.button !== 0) return;
			t.preventDefault(), n.setPointerCapture(t.pointerId);
			let r = t.clientX, i = t.clientY, { left: a, top: o } = this.#o(e), s = (t) => {
				this.#s(e, a + t.clientX - r, o + t.clientY - i);
			}, c = () => {
				n.removeEventListener("pointermove", s), n.removeEventListener("pointerup", c), n.removeEventListener("pointercancel", c), this.#c(e);
			};
			n.addEventListener("pointermove", s), n.addEventListener("pointerup", c), n.addEventListener("pointercancel", c);
		}, { signal: t }), n.addEventListener("keydown", (t) => {
			let n = Mr[t.key];
			if (!n) return;
			t.preventDefault();
			let r = t.shiftKey ? kr : Or, { left: i, top: a } = this.#o(e);
			this.#s(e, i + n[0] * r, a + n[1] * r), this.#c(e);
		}, { signal: t });
	}
	#o(e) {
		let t = e.getBoundingClientRect();
		return Object.assign(e.style, {
			position: "fixed",
			top: t.top + "px",
			left: t.left + "px",
			right: "",
			bottom: ""
		}), {
			left: t.left,
			top: t.top
		};
	}
	#s(e, t, n) {
		let r = e.offsetWidth, i = e.offsetHeight;
		e.style.left = Math.min(Math.max(0, t), window.innerWidth - r) + "px", e.style.top = Math.min(Math.max(0, n), window.innerHeight - i) + "px";
	}
	#c(e) {
		let { left: t, top: n } = e.getBoundingClientRect();
		nn(Dr, {
			x: t,
			y: n
		});
	}
	#l(e) {
		let t = this.#e.queue, n = t[0], r = ar(n.priority), i = e.querySelector(".queue-compact");
		i || (i = document.createElement("button"), i.type = "button", i.className = "queue-compact", i.innerHTML = "<i class=\"fas fa-users\" aria-hidden=\"true\"></i><span class=\"queue-compact-count\"></span><img class=\"queue-compact-flag\" alt=\"\" aria-hidden=\"true\" draggable=\"false\">", i.addEventListener("click", () => this.#e.toggleQueue()), e.prepend(i)), i.style.setProperty("--queue-color", r.color), i.querySelector(".queue-compact-count").textContent = String(t.length), this.#g(i.querySelector(".queue-compact-flag"), or(n.priority));
		let a = game.i18n.format("playerQueue.floatingQueue.compactLabel", {
			count: t.length,
			name: n.name
		});
		i.title = a, i.setAttribute("aria-label", a);
	}
	#u(e) {
		let t = this.#e.queue, n = A("queueMaxItems"), r = game.user.isGM, i = !cr(), a = this.#d(e);
		a.classList.toggle("scrollable", t.length > n);
		let o = /* @__PURE__ */ new Map();
		a.querySelectorAll(".queue-player:not(.leaving)").forEach((e) => {
			e.dataset.userId && o.set(e.dataset.userId, e);
		});
		let s = /* @__PURE__ */ new Map();
		for (let [e, t] of o) s.set(e, t.getBoundingClientRect());
		let c = new Set(t.map((e) => e.id));
		for (let [e, t] of o) c.has(e) || (this.#p(t, i), o.delete(e), s.delete(e));
		let l = (e) => {
			let t = e.nextElementSibling;
			for (; t?.classList.contains("leaving");) t = t.nextElementSibling;
			return t;
		}, u = () => {
			let e = a.firstElementChild;
			for (; e?.classList.contains("leaving");) e = e.nextElementSibling;
			return e;
		}, d = null;
		for (let [e, n] of t.entries()) {
			let t = o.get(n.id);
			t ? this.#h(t, n, e) : (t = this.#_(n, e, r, i), a.appendChild(t)), d ? l(d) !== t && d.after(t) : u() !== t && a.prepend(t), d = t;
		}
		i && this.#m(o, s);
	}
	#d(e) {
		let t = e.querySelector(".queue-items");
		if (t) return t;
		let n = document.createElement("div");
		return n.className = "queue-items", n.setAttribute("role", "group"), n.setAttribute("aria-label", game.i18n.localize("playerQueue.dialog.title")), e.prepend(n), n.addEventListener("click", (e) => {
			(e.target === n || e.target instanceof Element && e.target.closest(".queue-player:not(.gm-clickable)")) && this.#e.toggleQueue();
		}), n.addEventListener("keydown", (e) => this.#f(e, n)), n;
	}
	#f(e, t) {
		let n = e.target;
		if (!(n instanceof HTMLElement) || !n.matches(".queue-player")) return;
		let r = Mr[e.key];
		if (e.key === "Enter" || e.key === " ") e.preventDefault(), n.click();
		else if (game.user.isGM && (e.key === "Delete" || e.key === "Backspace")) e.preventDefault(), n.dataset.userId && this.#e.removePlayerFromQueue(n.dataset.userId);
		else if (r) {
			e.preventDefault();
			let i = r[0] + r[1] > 0, a = [...t.querySelectorAll(".queue-player:not(.leaving)")];
			a[a.indexOf(n) + (i ? 1 : -1)]?.focus();
		}
	}
	#p(e, t) {
		t ? (Object.assign(e.style, {
			position: "absolute",
			left: e.offsetLeft + "px",
			top: e.offsetTop + "px",
			width: e.offsetWidth + "px",
			height: e.offsetHeight + "px",
			margin: "0",
			pointerEvents: "none"
		}), e.classList.remove("entering", "is-next"), e.classList.add("leaving"), e.setAttribute("aria-hidden", "true"), e.tabIndex = -1, e.addEventListener("animationend", () => e.remove(), { once: !0 }), setTimeout(() => e.remove(), jr)) : e.remove();
	}
	#m(e, t) {
		for (let [n, r] of e) {
			let e = t.get(n);
			if (!e) continue;
			let i = r.getBoundingClientRect(), a = e.left - i.left, o = e.top - i.top;
			Math.abs(a) < 1 && Math.abs(o) < 1 || r.animate([{ transform: `translate(${a}px, ${o}px)` }, { transform: "none" }], {
				duration: Ar,
				easing: "ease-out"
			});
		}
	}
	#h(e, t, n) {
		let r = ar(t.priority);
		e.style.border = `3px solid ${r.color}`, e.style.setProperty("--queue-color", r.color), e.dataset.priority = String(t.priority), e.title = ur(`${t.name} (${n + 1})`, t.priority) + (game.user.isGM ? "\n" + game.i18n.localize("playerQueue.widget.gmActions") : ""), e.setAttribute("aria-label", lr(t, n)), e.classList.toggle("is-next", n === 0), e.querySelector(".queue-position").textContent = String(n + 1), this.#g(e.querySelector(".priority-flag"), or(t.priority));
		let i = e.querySelector(".queue-portrait");
		i.src.endsWith(t.avatar) || (i.src = t.avatar);
	}
	#g(e, t) {
		e.getAttribute("src") !== t && (e.src = t);
	}
	#_(e, t, n, r) {
		let i = document.createElement("div");
		i.className = `queue-player ${n ? "gm-clickable" : ""}`, i.dataset.userId = e.id, i.setAttribute("role", "button"), i.tabIndex = 0;
		let a = document.createElement("img");
		a.className = "queue-portrait", a.src = e.avatar, a.alt = "", a.draggable = !1, a.onerror = () => {
			a.onerror = null, a.src = $n;
		}, i.appendChild(a);
		let o = document.createElement("img");
		o.className = "priority-flag", o.alt = "", o.draggable = !1, o.setAttribute("aria-hidden", "true"), i.appendChild(o);
		let s = document.createElement("span");
		return s.className = "queue-position", s.setAttribute("aria-hidden", "true"), i.appendChild(s), this.#h(i, e, t), r && (i.classList.add("entering"), i.addEventListener("animationend", () => i.classList.remove("entering"), { once: !0 })), n && (i.addEventListener("click", (t) => {
			t.stopPropagation(), this.#e.announcePlayerAndRemove(e.id);
		}), i.addEventListener("contextmenu", (t) => {
			t.preventDefault(), t.stopPropagation(), this.#e.removePlayerFromQueue(e.id);
		})), i;
	}
}, Pr = null, j = class e {
	static ID = k;
	static PRIORITIES = er;
	static VALID_PRIORITIES = nr;
	static FALLBACK_AVATAR = $n;
	static getPriorityData = ar;
	static priorityIconUrl = or;
	static setting = A;
	static get socket() {
		return yr.socket;
	}
	static set socket(e) {
		yr.socket = e;
	}
	isLoaded;
	model;
	network;
	sound;
	dialog;
	widget;
	constructor() {
		this.isLoaded = !1, this.model = new pr(), this.network = new yr(this), this.sound = new br(), this.dialog = null, this.widget = new Nr(this);
	}
	static initialize() {
		return Pr = new e(), window.PlayerQueue = e, window.playerQueue = Pr, Pr;
	}
	static get instance() {
		return Pr;
	}
	get queue() {
		return this.model.entries;
	}
	get rev() {
		return this.model.rev;
	}
	get isOpen() {
		return !!this.dialog?.rendered;
	}
	isInQueue(e) {
		return this.model.has(e);
	}
	async loadQueue() {
		if (!this.isLoaded) {
			try {
				this.model.adopt(pr.normalize(A("queueState")));
			} catch (e) {
				console.error("Error loading queue:", e);
			}
			this.isLoaded = !0, this.updateDisplay();
		}
	}
	applyState(e) {
		let t = this.model.entries, n = this.model.priorities();
		this.model.adopt(e);
		for (let e of this.model.entries) e.id !== game.user.id && n.get(e.id) !== e.priority && this.sound.playRemote(e.id, e.priority);
		this.updateDisplay(), this.#e(t);
	}
	#e(e) {
		let { entries: t, last: n } = this.model, r = this.queue, i = new Map(t.map((e) => [e.id, e])), a = new Map(e.map((e) => [e.id, e]));
		for (let e of t) {
			let t = a.get(e.id);
			t ? t.priority !== e.priority && Hooks.callAll("playerQueuePriorityChanged", {
				entry: e,
				previousPriority: t.priority,
				queue: r
			}) : Hooks.callAll("playerQueueJoined", {
				entry: e,
				queue: r
			});
		}
		for (let t of e) {
			if (i.has(t.id)) continue;
			let e = n?.by ?? "";
			if (n?.type === "announce") {
				Hooks.callAll("playerQueueAnnounced", {
					entry: t,
					by: e,
					queue: r
				});
				continue;
			}
			let a = n?.type === "leave" ? "left" : n?.type === "clear" ? "cleared" : "removed";
			Hooks.callAll("playerQueueLeft", {
				entry: t,
				reason: a,
				by: e,
				queue: r
			});
		}
	}
	onStateSetting(e) {
		if (!this.isLoaded) return;
		let t = pr.normalize(e);
		this.model.shouldAdopt(t) && this.applyState(t);
	}
	updateTheme(e) {
		document.body.classList.toggle("player-queue-dark-theme", e), this.dialog?.applyThemeOverride();
	}
	playPrioritySound(e, t = !1) {
		this.sound.play(e, t);
	}
	async toggleQueue() {
		this.isOpen ? await this.dialog?.close() : await this.openQueue();
	}
	async openQueue() {
		this.dialog ??= new Er(this), await this.dialog.render({ force: !0 });
	}
	async joinQueueWithPriority(e) {
		if (!nr.has(e)) return;
		if (this.model.has(game.user.id)) {
			await this.changePriority(e);
			return;
		}
		if (this.network.isLocallyThrottled()) return;
		let t = await this.network.request("join", { priority: e });
		t.ok && t.changed !== !1 && this.playPrioritySound(e, !0);
	}
	async changePriority(e) {
		if (!nr.has(e)) return;
		let t = this.model.get(game.user.id);
		if (!t || t.priority === e || this.network.isLocallyThrottled()) return;
		let n = await this.network.request("change", { priority: e });
		n.ok && n.changed !== !1 && this.playPrioritySound(e, !0);
	}
	async toggleHand() {
		this.isInQueue(game.user.id) ? await this.leaveQueue() : await this.joinQueueWithPriority(er.LOW.value);
	}
	async leaveQueue() {
		this.isInQueue(game.user.id) && await this.network.request("leave");
	}
	async clearQueue() {
		game.user.isGM && await this.network.request("clear");
	}
	async announcePlayerAndRemove(e) {
		if (!game.user.isGM) return;
		let t = this.model.get(e);
		t && (await this.network.request("announce", { userId: e })).ok && A("announceInChat") && await this.#t(t);
	}
	async #t(e) {
		let t = ar(e.priority), n = await foundry.applications.handlebars.renderTemplate(`modules/${k}/templates/queue-announce.hbs`, {
			name: e.name,
			avatar: e.avatar,
			fallbackAvatar: $n,
			color: t.color,
			icon: or(e.priority),
			priorityName: `${game.i18n.localize(t.name)} ${game.i18n.localize("playerQueue.priority.suffix")}`,
			text: game.i18n.localize("playerQueue.chat.speakingNow")
		});
		await ChatMessage.create({
			user: game.user.id,
			speaker: { alias: game.i18n.localize("playerQueue.chat.systemAlias") },
			content: n,
			flags: { [k]: { announce: {
				userId: e.id,
				priority: e.priority
			} } }
		});
	}
	async removePlayerFromQueue(e) {
		game.user.isGM && this.isInQueue(e) && await this.network.request("remove", { userId: e });
	}
	async requestSync() {
		game.user.isGM && await this.network.request("resync");
	}
	updateDisplay() {
		this.isOpen && this.dialog?.render(), this.widget.update(), Hooks.callAll("playerQueueUpdated", this.queue);
	}
	updateFloatingQueue() {
		this.widget.update();
	}
}, Fr = [
	"vn-background-manager",
	"vn-effects-manager",
	"vn-music-manager",
	"vn-overlays-manager",
	"vn-presets-manager",
	"vn-adventure-io-manager",
	"vn-sequence-editor"
].map((e) => "styles/visual-dialog/dialog/" + e + ".css"), Ir = /* @__PURE__ */ new Map();
async function Lr() {
	let e = Array.from(document.querySelectorAll("link[rel=\"stylesheet\"]")), t = e.find((e) => e.getAttribute("href")?.includes("styles/visual-dialog/vn-sequence.css"));
	await Promise.all(Fr.map((n) => {
		if (Ir.has(n)) return Ir.get(n);
		if (e.some((e) => e.getAttribute("href")?.includes(n))) return;
		let r = document.createElement("link");
		return r.rel = "stylesheet", r.href = "modules/player-queue/" + n, Ir.set(n, new Promise((e, t) => {
			r.onload = () => e(), r.onerror = () => {
				Ir.delete(n), r.remove(), t(/* @__PURE__ */ Error("Cannot load " + n));
			};
		})), document.head.insertBefore(r, t ?? null), Ir.get(n);
	}));
}
async function Rr() {
	let [e] = await Promise.all([import("./vn-dialog-builder-Bn7k1BvB.js"), Lr()]);
	return e;
}
// scripts/effect-filters.ts
var { ApplicationV2: zr, HandlebarsApplicationMixin: Br } = foundry.applications.api, M = (e) => game.i18n.localize(e), Vr = De, Hr = le, Ur = Rt, Wr = lt, Gr = ht, Kr = Mn, qr = An, Jr = a, Yr = (e, t) => (e[t] ?? []).slice(1).map((e) => M(e.label)), Xr = (e) => {
	let [t, n] = e.split(":"), r = M(Ur[t]), i = Gr[t]?.find((e) => e.id === n);
	return i ? `${r} · ${M(i.label)}` : r;
}, Zr = [
	{
		id: "visual",
		icon: "fa-mountain-sun",
		ids: fn,
		iconOf: (e) => Hr[e],
		label: (e) => g(M(Vr[e])),
		variants: (e) => Yr(Jr, e)
	},
	{
		id: "particle",
		icon: "fa-snowflake",
		ids: [...At, ...Qt],
		iconOf: (e) => Wr[e.split(":")[0]],
		label: Xr,
		variants: (e) => Yr(Gr, e)
	},
	{
		id: "charfx",
		icon: "fa-user-astronaut",
		iconOf: (e) => Kr[e],
		ids: jn.flatMap((e) => e.fx),
		label: (e) => M(`vn.charFx.${e}`),
		variants: (e) => Yr(qr, e)
	}
], Qr = () => {
	let e = game.settings.get(k, "fxDisabled");
	return Array.isArray(e) ? e : [];
}, $r = class e extends Br(zr) {
	static DEFAULT_OPTIONS = {
		id: "player-queue-effect-filters",
		tag: "form",
		classes: ["pq-fx-filters"],
		window: {
			title: "fxFilters.title",
			icon: "fas fa-gauge-high",
			resizable: !0
		},
		position: {
			width: 600,
			height: 680
		},
		form: {
			handler: e.#i,
			closeOnSubmit: !0
		},
		actions: { showPanel: e.#r }
	};
	static PARTS = { main: { template: `modules/${k}/templates/effect-filters.hbs` } };
	async _prepareContext(e) {
		let t = new Set(Qr().map(he));
		return { kinds: Zr.map((e, n) => {
			let r = e.ids.filter((e) => e !== "none"), i = St.map((n) => ({
				tier: n,
				title: M(`fxFilters.tiers.${n}`),
				hint: M(`fxFilters.tierHints.${n}`),
				items: r.filter((t) => m(e.id, t) === n).map((n) => {
					let r = e.variants(n);
					return {
						key: `${e.id}:${n}`,
						label: e.label(n),
						icon: e.iconOf(n),
						off: t.has(`${e.id}:${n}`),
						variants: r.join(", "),
						variantsTitle: r.length ? M("fxFilters.variantsTitle").replace("{list}", r.join(", ")) : ""
					};
				})
			})).filter((e) => e.items.length);
			return {
				id: e.id,
				icon: e.icon,
				label: M(`fxFilters.tabs.${e.id}`),
				active: n === 0,
				isParticle: e.id === "particle",
				particleIntensityMax: game.settings.get("player-queue", "particleIntensityMax") ?? 30,
				particleIntensityLimit: 30,
				total: r.length,
				groups: i
			};
		}) };
	}
	_onRender(e, t) {
		super._onRender?.(e, t), sr(this.element);
		let n = this.element;
		if (n.dataset.bound) return this.#t();
		n.dataset.bound = "1", n.addEventListener("change", (e) => this.#e(e)), n.addEventListener("input", (e) => {
			e.target instanceof Element && e.target.matches("[name=\"particleIntensityMax\"]") && this.#n();
		}), this.#t(), this.#n();
	}
	#e(e) {
		let t = e.target;
		if (!(t instanceof HTMLInputElement) || t.type !== "checkbox") return;
		let n = null;
		t.matches("[data-master=\"all\"]") ? n = this.element : t.matches("[data-master]") ? n = this.element.querySelector(`.pq-fx-panel[data-panel="${t.dataset.master}"]`) : t.matches("[data-group]") && (n = t.closest(".pq-fx-group")), n && n.querySelectorAll("input[name=\"off\"]").forEach((e) => {
			e.checked = t.checked;
		}), this.#t();
	}
	#t() {
		let e = this.element, t = (e, t) => {
			if (!e) return;
			let n = t.filter((e) => e.checked).length;
			e.checked = t.length > 0 && n === t.length, e.indeterminate = n > 0 && n < t.length;
		};
		for (let n of e.querySelectorAll(".pq-fx-group")) t(n.querySelector("[data-group]"), [...n.querySelectorAll("input[name=\"off\"]")]);
		for (let n of e.querySelectorAll(".pq-fx-panel")) {
			let r = [...n.querySelectorAll("input[name=\"off\"]")];
			t(n.querySelector("[data-master]"), r);
			let i = e.querySelector(`[data-count="${n.dataset.panel}"]`);
			i && (i.textContent = `${r.filter((e) => e.checked).length}/${r.length}`);
		}
		t(e.querySelector("[data-master=\"all\"]"), [...e.querySelectorAll("input[name=\"off\"]")]);
	}
	#n() {
		let e = this.element.querySelector("[name=\"particleIntensityMax\"]"), t = this.element.querySelector("[data-cap-output]");
		e && t && (t.textContent = Number(e.value) >= 30 ? M("fxFilters.unlimited") : e.value);
	}
	static #r(e, t) {
		let n = t.dataset.kind;
		this.element.querySelectorAll("[data-action=\"showPanel\"]").forEach((e) => e.classList.toggle("active", e === t)), this.element.querySelectorAll(".pq-fx-panel").forEach((e) => {
			e.hidden = e.dataset.panel !== n;
		});
	}
	static async #i(e, t, n) {
		let r = [...t.querySelectorAll("input[name=\"off\"]:checked")].map((e) => e.value).sort(), i = Math.min(30, Math.max(1, Math.round(Number(t.querySelector("[name=\"particleIntensityMax\"]")?.value) || 30))), a = JSON.stringify([[...Qr()].sort(), game.settings.get("player-queue", "particleIntensityMax") ?? 30]);
		JSON.stringify([r, i]) !== a && (await game.settings.set(k, "fxDisabled", r), await game.settings.set(k, "particleIntensityMax", i), window.visualNovelScene?.applyEffectFilters());
	}
}, { ApplicationV2: ei } = foundry.applications.api, N = (e) => game.i18n.localize(e), P = x, ti = [
	{
		id: "queue",
		icon: "fa-hand",
		groups: [{
			id: "window",
			items: [
				{
					key: "queuePosition",
					control: "corner"
				},
				{
					key: "queueOrientation",
					control: "segmented"
				},
				{
					key: "queueSize",
					control: "range",
					unit: "px"
				},
				{
					key: "queueMaxItems",
					control: "range"
				},
				{
					key: "queueCompact",
					control: "toggle"
				}
			]
		}, {
			id: "behavior",
			items: [
				{
					key: "queueDuringScene",
					control: "select"
				},
				{
					key: "darkTheme",
					control: "toggle"
				},
				{
					key: "announceInChat",
					control: "toggle",
					world: !0
				}
			]
		}]
	},
	{
		id: "sounds",
		icon: "fa-volume-high",
		groups: [{
			id: "general",
			items: [
				{
					key: "enableSounds",
					control: "toggle"
				},
				{
					key: "soundVolume",
					control: "range",
					unit: "%",
					needs: "enableSounds"
				},
				{
					key: "soundOnlyForSelf",
					control: "toggle",
					needs: "enableSounds"
				}
			]
		}, {
			id: "priorities",
			custom: "priorities",
			needs: "enableSounds"
		}]
	},
	{
		id: "camera",
		icon: "fa-video",
		groups: [{
			id: "main",
			items: [
				{
					key: "parallaxEnabled",
					control: "toggle"
				},
				{
					key: "parallaxDepth",
					control: "range",
					unit: "%",
					needs: "parallaxEnabled"
				},
				{
					key: "cameraEnabled",
					control: "toggle"
				},
				{
					key: "cameraDoF",
					control: "toggle",
					needs: "cameraEnabled"
				},
				{
					key: "kenBurnsDirection",
					control: "segmented"
				}
			]
		}, {
			id: "sceneEditor",
			items: [{
				key: "keepSceneEditorOpen",
				control: "toggle"
			}]
		}]
	},
	{
		id: "look",
		icon: "fa-palette",
		world: !0,
		groups: [
			{
				id: "plate",
				items: [
					{
						key: "nameplateImage",
						control: "plates",
						world: !0
					},
					{
						key: "nameplateFont",
						control: "fonts",
						world: !0
					},
					{
						key: "nameplateColor",
						control: "color",
						world: !0
					}
				]
			},
			{
				id: "nameplateMemory",
				items: Object.values(Ye).map((e) => ({
					key: e,
					control: "checkbox",
					world: !0
				}))
			},
			{
				id: "characters",
				items: [
					{
						key: "dimInactive",
						control: "toggle",
						world: !0
					},
					{
						key: "blurInactive",
						control: "toggle",
						world: !0
					},
					{
						key: "randomizePortraitFxPhase",
						control: "toggle",
						world: !0
					}
				]
			},
			{
				id: "files",
				items: [{
					key: "thumbnailFolder",
					control: "folder",
					world: !0
				}]
			}
		]
	},
	{
		id: "perf",
		icon: "fa-gauge-high",
		groups: [{
			id: "main",
			items: [{
				key: "liteMode",
				control: "toggle"
			}, {
				key: "effectFilters",
				control: "button",
				action: "openEffectFilters",
				icon: "fa-sliders"
			}]
		}]
	},
	{
		id: "sceneDefaults",
		icon: "fa-sliders",
		gm: !0,
		groups: [{
			id: "main",
			items: [{
				key: "editSceneDefaults",
				control: "button",
				action: "openSceneDefaults",
				icon: "fa-pen"
			}, {
				key: rn,
				control: "toggle"
			}]
		}]
	}
], ni = Object.values(ir), ri = (e) => e.groups.flatMap((e) => "custom" in e ? ni : e.items.filter((e) => e.control !== "button").map((e) => e.key)), ii = class e extends ei {
	static DEFAULT_OPTIONS = {
		id: "player-queue-settings",
		classes: ["pq-settings"],
		tag: "div",
		window: {
			title: "settingsApp.title",
			icon: "fas fa-gear",
			resizable: !0
		},
		position: {
			width: 900,
			height: 660
		},
		actions: {
			showSection: e.#x,
			resetSection: e.#w,
			openSceneDefaults: e.#C,
			resetNameplateColor: e.#S,
			playSound: e.#T,
			openEffectFilters: e.#E
		}
	};
	#e = ti[0].id;
	#t = {};
	#n = 0;
	#r;
	get #i() {
		return !!game.user.can?.("SETTINGS_MODIFY") || !!game.user.isGM;
	}
	#a() {
		return ti.filter((e) => (!e.world || this.#i) && (!e.gm || game.user.isGM));
	}
	async _prepareContext() {
		this.#t = {};
		for (let e of this.#a()) for (let t of ri(e)) this.#t[t] = game.settings.get(k, t);
		return { plates: this.#i ? await Xt() : [] };
	}
	async _renderHTML(e) {
		let t = this.#a();
		return t.some((e) => e.id === this.#e) || (this.#e = t[0].id), `
            <div class="pqs">
                <nav class="pqs-nav" role="tablist" aria-orientation="vertical">${t.map((e) => `
            <button type="button" role="tab" class="pqs-tab" id="pqs-tab-${e.id}" data-action="showSection" data-section="${e.id}"
                    aria-controls="pqs-panel-${e.id}" aria-selected="${e.id === this.#e}" tabindex="${e.id === this.#e ? 0 : -1}"
                    title="${P(N(`settingsApp.sections.${e.id}.title`))}">
                <i class="fas ${e.icon}" aria-hidden="true"></i>
                <span>${P(N(`settingsApp.sections.${e.id}.title`))}</span>
            </button>`).join("")}</nav>
                <div class="pqs-main">${t.map((t) => this.#o(t, e)).join("")}</div>
                <footer class="pqs-foot">
                    <span class="pqs-status" role="status" aria-live="polite">
                        <i class="fas fa-circle-info" aria-hidden="true"></i><span>${P(N("settingsApp.autosave"))}</span>
                    </span>
                </footer>
            </div>`;
	}
	_replaceHTML(e, t) {
		t.innerHTML = e;
	}
	_onRender(e, t) {
		super._onRender?.(e, t), sr(this.element);
		let n = this.element;
		n.dataset.bound || (n.dataset.bound = "1", n.addEventListener("change", (e) => this.#p(e)), n.addEventListener("input", (e) => {
			e.target instanceof HTMLInputElement && e.target.type === "range" && this.#g(e.target);
		}), n.addEventListener("keydown", (e) => this.#y(e))), this.#v(), this.#_();
		for (let e of n.querySelectorAll("input[type=\"range\"]")) this.#g(e);
	}
	#o(e, t) {
		let n = e.id === this.#e, r = e.groups.map((e) => `<div class="pqs-group">${e.id === "main" ? "" : `<h3 class="pqs-group-title">${P(N(`settingsApp.groups.${e.id}`))}</h3>`}${"custom" in e ? this.#d(e) : `<div class="pqs-card">${e.items.filter((e) => !e.world || this.#i).map((e) => this.#s(e, t)).join("")}</div>`}</div>`).join("");
		return `
            <section class="pqs-panel" role="tabpanel" id="pqs-panel-${e.id}" data-section="${e.id}"
                     aria-labelledby="pqs-tab-${e.id}"${n ? "" : " hidden"}>
                <header class="pqs-head">
                    <div class="pqs-head-text">
                        <h2>${P(N(`settingsApp.sections.${e.id}.title`))}</h2>
                        <p>${P(N(`settingsApp.sections.${e.id}.desc`))}</p>
                    </div>
                    <button type="button" class="pqs-reset" data-action="resetSection" data-section="${e.id}"
                            title="${P(N("settingsApp.resetTitle"))}">
                        <i class="fas fa-rotate-left" aria-hidden="true"></i><span>${P(N(e.id === "sceneDefaults" ? "settingsApp.sceneDefaultsReset" : "settingsApp.reset"))}</span>
                    </button>
                </header>
                <div class="pqs-body">${r}</div>
            </section>`;
	}
	#s(e, t) {
		let n = P(g(N(`settings.${e.key}.name`))), r = P(N(`settings.${e.key}.hint`)), i = e.world ? `<span class="pqs-badge" title="${P(N("settingsApp.worldTitle"))}">${P(N("settingsApp.world"))}</span>` : "", a = e.needs ? ` data-needs="${e.needs}"` : "", o = e.control === "plates" || e.control === "fonts", s = e.control === "toggle" || e.control === "checkbox" ? "label" : "div";
		return `
            <${s} class="pqs-row${o ? " is-wide" : ""}" data-key="${e.key}"${a}>
                <span class="pqs-text">
                    <span class="pqs-name">${n}${i}</span>
                    <span class="pqs-hint">${r}</span>
                </span>
                <span class="pqs-ctl">${this.#c(e, n, t)}</span>
            </${s}>`;
	}
	#c(e, t, n) {
		let { key: r } = e, i = this.#t[r], { range: a, choices: o = {} } = game.settings.settings.get(`player-queue.${r}`) ?? {}, s = (e) => P(N(o[e])), c = (e, n) => `<span class="${e}" role="radiogroup" aria-label="${t}">${Object.keys(o).map((t) => `
            <label${e === "pqs-corner" ? ` data-pos="${t}" title="${s(t)}"` : ""}>
                <input type="radio" name="pqs-${r}" data-setting="${r}" value="${t}"${i === t ? " checked" : ""}${e === "pqs-corner" ? ` aria-label="${s(t)}"` : ""}>
                ${n(t)}
            </label>`).join("")}</span>`;
		switch (e.control) {
			case "toggle": return `<span class="pqs-switch"><input type="checkbox" role="switch" data-setting="${r}"${i ? " checked" : ""}><span class="pqs-track" aria-hidden="true"></span></span>`;
			case "checkbox": return `<input class="pqs-checkbox" type="checkbox" data-setting="${r}"${i ? " checked" : ""}>`;
			case "range": return `<span class="pqs-range"><input type="range" data-setting="${r}" min="${a?.min}" max="${a?.max}" step="${a?.step}" value="${i}" aria-label="${t}"><output data-unit="${e.unit ?? ""}">${i}${e.unit ?? ""}</output></span>`;
			case "segmented": return c("pqs-seg", (e) => `<span>${s(e)}</span>`);
			case "corner": return `${c("pqs-corner", () => "<i aria-hidden=\"true\"></i>")}<span class="pqs-corner-name" data-corner-name></span>`;
			case "select": return `<select class="pqs-select" data-setting="${r}" aria-label="${t}">${Object.keys(o).map((e) => `<option value="${e}"${i === e ? " selected" : ""}>${s(e)}</option>`).join("")}</select>`;
			case "folder": return `<file-picker type="folder" noupload data-setting="${r}" value="${P(i)}"></file-picker>`;
			case "button": return `<button type="button" class="pqs-btn" data-action="${e.action}"><i class="fas ${e.icon}" aria-hidden="true"></i><span>${P(N(`settings.${r}.label`))}</span></button>`;
			case "plates": return this.#l(e, n.plates, i);
			case "fonts": return this.#u(e, i);
			case "color": return `<span class="pqs-color"><input type="color" data-setting="${r}" value="${P(i || "#fff8e0")}" aria-label="${t}"><button type="button" class="pqs-btn" data-action="resetNameplateColor"${i ? "" : " disabled"}>${P(N("settings.nameplateColor.defaultColor"))}</button></span>`;
			default: return "";
		}
	}
	#l(e, t, n) {
		let r = Dt(n), i = (t, n, i) => `
            <label class="pqs-plate">
                <input type="radio" name="pqs-${e.key}" data-setting="${e.key}" value="${P(t)}"${Dt(t) === r ? " checked" : ""}>
                <span class="pqs-plate-img">${i}</span>
                <span class="pqs-plate-name">${P(n)}</span>
            </label>`, a = [i("", N("settingsApp.plateDefault"), "<i class=\"fas fa-image\" aria-hidden=\"true\"></i>"), i(se, N("settingsApp.plateNone"), "<i class=\"fas fa-ban\" aria-hidden=\"true\"></i>")].join(""), o = Wt(t).map(({ label: e, paths: t }) => {
			let n = t.map((e) => i(e, yt(e), `<img src="${P(encodeURI(Dt(e)))}" alt="" loading="lazy" draggable="false">`)).join("");
			return `
                <span class="pqs-plate-theme" role="group" aria-label="${P(e)}">
                    <span class="pqs-plate-theme-title" aria-hidden="true">${P(e)}</span>
                    <span class="pqs-plate-grid">${n}</span>
                </span>`;
		}).join("");
		return `<span class="pqs-plates" role="radiogroup" aria-label="${P(g(N("settings.nameplateImage.name")))}">
            <span class="pqs-plate-grid">${a}</span>
            ${o}
        </span>`;
	}
	#u(e, t) {
		let n = P(N("settingsApp.nameSample")), r = (r, i, a) => `
            <label class="pqs-font" title="${P(i)}">
                <input type="radio" name="pqs-${e.key}" data-setting="${e.key}" value="${r}"${(t || "") === r ? " checked" : ""}>
                <span class="pqs-font-sample"${a}>${n}</span>
                <small>${P(i)}</small>
            </label>`, i = [r("", N("settingsApp.fontDefault"), ""), ...Object.entries(Bt).map(([e, t]) => r(e, t.label, ` style="font-family:${P(Nt(e))};font-weight:${t.weight};font-size:${Math.min(1.2, 1.2 * t.scale).toFixed(2)}em"`))];
		return `<span class="pqs-fonts" role="radiogroup" aria-label="${P(g(N("settings.nameplateFont.name")))}">${i.join("")}</span>`;
	}
	#d(e) {
		return `<div class="pqs-prios">${Object.values(er).map((t) => {
			let n = ir[t.value], r = P(N(t.name));
			return `
                <div class="pqs-prio" style="--c:${t.color};" data-needs="${e.needs}">
                    <img src="${P(or(t.value))}" alt="" aria-hidden="true" draggable="false">
                    <strong>${r}</strong>
                    <small>${P(t.sound)}</small>
                    <span class="pqs-prio-ctl">
                        <button type="button" class="pqs-play" data-action="playSound" data-priority="${t.value}"
                                title="${P(N("settingsApp.playSound"))}" aria-label="${P(N("settingsApp.playSound"))}: ${r}">
                            <i class="fas fa-play" aria-hidden="true"></i>
                        </button>
                        <label class="pqs-switch" title="${r}">
                            <input type="checkbox" role="switch" data-setting="${n}" aria-label="${r}"${this.#t[n] ? " checked" : ""}>
                            <span class="pqs-track" aria-hidden="true"></span>
                        </label>
                    </span>
                </div>`;
		}).join("")}</div>`;
	}
	#f(e) {
		return e.type === "checkbox" ? e.checked : e.type === "range" ? Number(e.value) : e.value ?? "";
	}
	async #p(e) {
		let t = e.target instanceof Element ? e.target.closest("[data-setting]") : null, n = t?.dataset.setting;
		if (!t || !n) return;
		let r = this.#f(t);
		if (t instanceof HTMLInputElement && t.type === "range" && this.#g(t), t.type === "radio" && t.closest(".pqs-corner") && this.#_(), await this.#m(n, r), n === "nameplateColor") {
			let e = this.element.querySelector("[data-action=\"resetNameplateColor\"]");
			e && (e.disabled = !this.#t[n]);
		}
	}
	async #m(e, t) {
		if (JSON.stringify(this.#t[e]) === JSON.stringify(t)) return;
		let n = this.#t[e];
		this.#t[e] = t, this.#v();
		try {
			await game.settings.set(k, e, t), this.#h(N("settingsApp.saved"), !0);
		} catch (t) {
			console.error(`${k} | не удалось сохранить настройку ${e}`, t), this.#t[e] = n, ui.notifications.error(N("settingsApp.saveFailed")), this.render();
		}
	}
	#h(e, t) {
		let n = this.element?.querySelector(".pqs-status");
		if (!n) return;
		n.classList.toggle("is-saved", t);
		let r = n.querySelector("i"), i = n.querySelector("span");
		r && (r.className = `fas ${t ? "fa-check" : "fa-circle-info"}`), i && (i.textContent = e), clearTimeout(this.#n), t && (this.#n = setTimeout(() => this.element && this.#h(N("settingsApp.autosave"), !1), 1800));
	}
	#g(e) {
		let t = (Number(e.value) - Number(e.min)) / (Number(e.max) - Number(e.min)) * 100;
		e.style.setProperty("--pct", `${t}%`);
		let n = e.parentElement?.querySelector("output");
		n && (n.textContent = `${e.value}${n.dataset.unit ?? ""}`);
	}
	#_() {
		for (let e of this.element.querySelectorAll("[data-corner-name]")) e.textContent = (e.parentElement?.querySelector("input:checked"))?.closest("label")?.title ?? "";
	}
	#v() {
		for (let e of this.element.querySelectorAll("[data-needs]")) {
			let t = !this.#t[e.dataset.needs ?? ""];
			e.classList.toggle("is-disabled", t);
			for (let n of e.querySelectorAll("input, select, button, file-picker")) n.disabled = t;
		}
	}
	#y(e) {
		let t = e.target instanceof Element ? e.target.closest(".pqs-tab") : null;
		if (!t || ![
			"ArrowDown",
			"ArrowUp",
			"Home",
			"End"
		].includes(e.key)) return;
		let n = [...this.element.querySelectorAll(".pqs-tab")], r = n.indexOf(t), i = e.key === "Home" ? 0 : e.key === "End" ? n.length - 1 : (r + (e.key === "ArrowDown" ? 1 : -1) + n.length) % n.length;
		e.preventDefault(), n[i].focus(), n[i].click();
	}
	#b(e) {
		this.#e = e;
		for (let t of this.element.querySelectorAll(".pqs-tab")) {
			let n = t.dataset.section === e;
			t.setAttribute("aria-selected", String(n)), t.tabIndex = n ? 0 : -1;
		}
		for (let t of this.element.querySelectorAll(".pqs-panel")) t.hidden = t.dataset.section !== e;
		this.element.querySelector(".pqs-main")?.scrollTo?.({ top: 0 });
	}
	static #x(e, t) {
		let n = t.dataset.section;
		n && this.#b(n);
	}
	static async #S() {
		await this.#m("nameplateColor", ""), await this.render();
	}
	static async #C() {
		if (!game.user.isGM) return;
		let { VNDialogBuilder: e } = await Rr();
		this.#r ??= e.forDefaults(), await this.#r.openDefaultsDialog();
	}
	static async #w(e, t) {
		let n = this.#a().find((e) => e.id === t.dataset.section);
		if (!n) return;
		let r = n.id === "sceneDefaults";
		if (!await foundry.applications.api.DialogV2.confirm({
			window: {
				title: N("settingsApp.resetConfirmTitle"),
				icon: "fas fa-rotate-left"
			},
			content: `<p>${P(r ? N("settingsApp.sceneDefaultsResetConfirm") : N("settingsApp.resetConfirm").replace("{section}", N(`settingsApp.sections.${n.id}.title`)))}</p>`,
			rejectClose: !1
		})) return;
		let i = [];
		for (let e of ri(n)) {
			let t = game.settings.settings.get(`${k}.${e}`);
			if (t && (t.scope !== "world" || this.#i)) try {
				await game.settings.set(k, e, t.default);
			} catch (t) {
				console.error(`${k} | не удалось сбросить настройку ${e}`, t), i.push(e);
			}
		}
		if (r) {
			this.#r?.close();
			try {
				await je({});
			} catch (e) {
				console.error(`${k} | Could not reset scene defaults`, e), i.push("sceneDefaults");
			}
		}
		i.length && ui.notifications.error(N("settingsApp.saveFailed")), await this.render(), i.length || this.#h(N("settingsApp.resetDone"), !0);
	}
	static #T(e, t) {
		let n = Number(t.dataset.priority);
		rr(n) && j.instance?.playPrioritySound(n, !0);
	}
	static #E() {
		new $r().render({ force: !0 });
	}
	static open() {
		let e = foundry.applications.instances?.get(this.DEFAULT_OPTIONS.id);
		if (e) return e.bringToFront?.(), e;
		let t = new this();
		return t.render({ force: !0 }), t;
	}
};
// scripts/settings.ts
function ai() {
	let e = (e, t) => game.settings.register(j.ID, e, t), t = () => j.instance?.widget.rebuild();
	game.settings.registerMenu(j.ID, "moduleSettings", {
		name: "settings.moduleSettings.name",
		label: "settings.moduleSettings.label",
		hint: "settings.moduleSettings.hint",
		icon: "fas fa-gear",
		type: ii,
		restricted: !1
	}), e("queueState", {
		scope: "world",
		config: !1,
		type: Object,
		default: {
			rev: 0,
			nextOrder: 1,
			entries: []
		},
		onChange: (e) => j.instance?.onStateSetting(e)
	}), e("queuePosition", {
		name: "settings.queuePosition.name",
		hint: "settings.queuePosition.hint",
		scope: "client",
		config: !1,
		type: String,
		default: "bottom-right",
		choices: {
			"top-left": "settings.queuePosition.topLeft",
			"top-right": "settings.queuePosition.topRight",
			"bottom-left": "settings.queuePosition.bottomLeft",
			"bottom-right": "settings.queuePosition.bottomRight"
		},
		onChange: () => {
			localStorage.removeItem(`${j.ID}-position`), t();
		}
	}), e("queueOrientation", {
		name: "settings.queueOrientation.name",
		hint: "settings.queueOrientation.hint",
		scope: "client",
		config: !1,
		type: String,
		default: "vertical",
		choices: {
			vertical: "settings.queueOrientation.vertical",
			horizontal: "settings.queueOrientation.horizontal"
		},
		onChange: t
	}), e("queueSize", {
		name: "settings.queueSize.name",
		hint: "settings.queueSize.hint",
		scope: "client",
		config: !1,
		type: Number,
		default: 50,
		range: {
			min: 30,
			max: 100,
			step: 5
		},
		onChange: t
	}), e("queueMaxItems", {
		name: "settings.queueMaxItems.name",
		hint: "settings.queueMaxItems.hint",
		scope: "client",
		config: !1,
		type: Number,
		default: 8,
		range: {
			min: 3,
			max: 15,
			step: 1
		},
		onChange: t
	}), e("queueCompact", {
		name: "settings.queueCompact.name",
		hint: "settings.queueCompact.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !1,
		onChange: t
	}), e("queueDuringScene", {
		name: "settings.queueDuringScene.name",
		hint: "settings.queueDuringScene.hint",
		scope: "client",
		config: !1,
		type: String,
		default: "top",
		choices: {
			top: "settings.queueDuringScene.top",
			keep: "settings.queueDuringScene.keep"
		},
		onChange: () => {
			j.instance?.widget.rebuild(), window.visualNovelScene?.updateQueueDisplay();
		}
	}), e("announceInChat", {
		name: "settings.announceInChat.name",
		hint: "settings.announceInChat.hint",
		scope: "world",
		config: !1,
		type: Boolean,
		default: !0
	}), e("enableSounds", {
		name: "settings.enableSounds.name",
		hint: "settings.enableSounds.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !0
	}), e("soundVolume", {
		name: "settings.soundVolume.name",
		hint: "settings.soundVolume.hint",
		scope: "client",
		config: !1,
		type: Number,
		default: 50,
		range: {
			min: 0,
			max: 100,
			step: 5
		}
	}), e("soundOnlyForSelf", {
		name: "settings.soundOnlyForSelf.name",
		hint: "settings.soundOnlyForSelf.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !1
	}), e("enableLowPrioritySound", {
		name: "settings.enableLowPrioritySound.name",
		hint: "settings.enableLowPrioritySound.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !0
	}), e("enableMediumPrioritySound", {
		name: "settings.enableMediumPrioritySound.name",
		hint: "settings.enableMediumPrioritySound.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !0
	}), e("enableHighPrioritySound", {
		name: "settings.enableHighPrioritySound.name",
		hint: "settings.enableHighPrioritySound.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !0
	}), e("keepSceneEditorOpen", {
		name: "settings.keepSceneEditorOpen.name",
		hint: "settings.keepSceneEditorOpen.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !1
	}), e("darkTheme", {
		name: "settings.darkTheme.name",
		hint: "settings.darkTheme.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !1,
		onChange: (e) => j.instance?.updateTheme(e)
	}), e("nameplateImage", {
		name: "settings.nameplateImage.name",
		hint: "settings.nameplateImage.hint",
		scope: "world",
		config: !1,
		type: String,
		default: "modules/player-queue/assets/dialog name labels/name_label_drakkenheim.webp",
		onChange: (e) => Be(e)
	}), e("nameplateFont", {
		name: "settings.nameplateFont.name",
		hint: "settings.nameplateFont.hint",
		scope: "world",
		config: !1,
		type: String,
		default: "",
		choices: {
			"": game.i18n.localize("settings.nameplateFont.defaultFont"),
			...Object.fromEntries(Object.entries(Bt).map(([e, t]) => [e, t.label]))
		},
		onChange: (e) => Ue(e)
	}), e("nameplateColor", {
		name: "settings.nameplateColor.name",
		hint: "settings.nameplateColor.hint",
		scope: "world",
		config: !1,
		type: String,
		default: "",
		onChange: (e) => ie(e)
	}), tt(), ln(), e("backgroundFolder", {
		scope: "world",
		config: !1,
		type: String,
		default: ""
	}), e("thumbnailFolder", {
		name: "settings.thumbnailFolder.name",
		hint: "settings.thumbnailFolder.hint",
		scope: "world",
		config: !1,
		type: String,
		default: ""
	}), e("randomizePortraitFxPhase", {
		name: "settings.randomizePortraitFxPhase.name",
		hint: "settings.randomizePortraitFxPhase.hint",
		scope: "world",
		config: !1,
		type: Boolean,
		default: !0,
		onChange: f
	}), e("liteMode", {
		name: "settings.liteMode.name",
		hint: "settings.liteMode.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !1,
		onChange: () => window.visualNovelScene?.applyLiteMode()
	}), e("fxDisabled", {
		scope: "client",
		config: !1,
		type: Array,
		default: []
	}), e("particleIntensityMax", {
		scope: "client",
		config: !1,
		type: Number,
		default: 30
	}), e("parallaxEnabled", {
		name: "settings.parallaxEnabled.name",
		hint: "settings.parallaxEnabled.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !0,
		onChange: (e) => window.visualNovelScene?.setParallaxOptions({ enabled: e })
	}), e("parallaxDepth", {
		name: "settings.parallaxDepth.name",
		hint: "settings.parallaxDepth.hint",
		scope: "client",
		config: !1,
		type: Number,
		default: 50,
		range: {
			min: 0,
			max: 100,
			step: 10
		},
		onChange: (e) => window.visualNovelScene?.setParallaxOptions({ depth: e })
	}), e("cameraEnabled", {
		name: "settings.cameraEnabled.name",
		hint: "settings.cameraEnabled.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !0,
		onChange: (e) => window.visualNovelScene?.setCameraEnabled(e)
	}), e("dimInactive", {
		name: "settings.dimInactive.name",
		hint: "settings.dimInactive.hint",
		scope: "world",
		config: !1,
		type: Boolean,
		default: !0,
		onChange: () => window.visualNovelScene?.applyInactiveLook()
	}), e("blurInactive", {
		name: "settings.blurInactive.name",
		hint: "settings.blurInactive.hint",
		scope: "world",
		config: !1,
		type: Boolean,
		default: !0,
		onChange: () => window.visualNovelScene?.applyInactiveLook()
	}), e("cameraDoF", {
		name: "settings.cameraDoF.name",
		hint: "settings.cameraDoF.hint",
		scope: "client",
		config: !1,
		type: Boolean,
		default: !0,
		onChange: () => window.visualNovelScene?._reapplyCameraDof()
	}), e("kenBurnsDirection", {
		name: "settings.kenBurnsDirection.name",
		hint: "settings.kenBurnsDirection.hint",
		scope: "client",
		config: !1,
		type: String,
		default: "none",
		choices: {
			none: "settings.kenBurnsDirection.none",
			random: "settings.kenBurnsDirection.random",
			left: "settings.kenBurnsDirection.left",
			right: "settings.kenBurnsDirection.right"
		},
		onChange: (e) => window.visualNovelScene?.setParallaxOptions({ kenBurns: {
			enabled: e !== "none",
			direction: e
		} })
	});
}
// scripts/visual-dialog/scene/vn-scene-layout.ts
function oi(e, t) {
	let n = (n) => e[n] !== t[n];
	return {
		intensityChanged: n("particleIntensity"),
		depthChanged: n("particleDepth"),
		windChanged: n("particleWind"),
		gustsChanged: n("particleGusts"),
		wrapChanged: n("particleWrap"),
		tempoChanged: n("particleTempo"),
		motionChanged: JSON.stringify(kt(t.particleEffect, e.particleEffectSettings)) !== JSON.stringify(kt(t.particleEffect, t.particleEffectSettings)),
		appearanceChanged: n("particleScale") || n("particleOpacity") || n("particleTintColor") || n("particleTintStrength") || n("particleSolidTexture"),
		layerChanged: n("particlesLayer"),
		mixChanged: e.particlesLayer === "mix" != (t.particlesLayer === "mix")
	};
}
function si(e, t, n = (e) => ({ ...e })) {
	let r = Ie(t), i = { ...e }, a = sn.map((t) => JSON.stringify(e[t]));
	function o(t) {
		let n = r[t];
		n !== void 0 && (e[t] = n);
	}
	for (let e of p) o(e);
	r.flipped && (e.flipped = n(r.flipped)), r.portraitScales && (e.portraitScales = n(r.portraitScales));
	let s = (t) => i[t] !== e[t];
	return {
		castChanged: sn.some((t, n) => JSON.stringify(e[t]) !== a[n]),
		bgChanged: !!(i.background && s("background")),
		frameChanged: Object.entries(e.frame ?? {}).some(([e, t]) => i.frame?.[e] !== t),
		particleChanged: s("particleEffect"),
		visualChanged: s("visualEffect"),
		...oi(i, e),
		angleChanged: s("visualAngle"),
		dimmingChanged: s("backgroundOverlay") || s("vignette") || s("groundFog"),
		lightsChanged: JSON.stringify(i.lights) !== JSON.stringify(e.lights),
		visualAppearanceChanged: Object.keys(ne).some((e) => e !== "visualAngle" && s(e)),
		newLayer: e.particlesLayer
	};
}
var ci = class {
	_revision;
	_loading;
	_entrances;
	_quickTransitionTimer;
	_pendingChanges;
	constructor({ state: e, getOverlay: t, html: n, resolveTokens: r, atmosphere: i, background: a, effectsUI: o, particleLook: s, applyLayerUI: c, applyCharFx: l, settlePortraits: u, applyCaption: d, applyOverlays: f, applyFrame: p, applyVignette: m }) {
		Object.assign(this, {
			state: e,
			getOverlay: t,
			html: n,
			resolveTokens: r,
			atmosphere: i,
			background: a,
			effectsUI: o,
			particleLook: s,
			applyLayerUI: c,
			applyCharFx: l,
			settlePortraits: u,
			applyCaption: d,
			applyOverlays: f,
			applyFrame: p,
			applyVignette: m
		}), this._revision = 0, this._loading = new AbortController(), this._entrances = /* @__PURE__ */ new Map();
	}
	invalidate(e = !1) {
		e && (this._pendingChanges = null), this._revision++, this._loading.abort(), this._loading = new AbortController();
		let t = this.getOverlay()?.[0];
		w.cancel(t), e && t?.querySelectorAll(".vn-character:is(.vn-entering, .vn-exiting, [data-entrance-pending], [data-exit-pending])").forEach((e) => w.enterCharacter(e, "none")), clearTimeout(this._quickTransitionTimer), t?.classList.remove("vn-tr-live");
		for (let [e, t] of this._entrances) clearTimeout(e), t.style.visibility = "";
		return this._entrances.clear(), this._revision;
	}
	prepare(e, t) {
		let n = { ...e };
		for (let [e, t] of Object.entries(this._pendingChanges ?? {})) typeof t == "boolean" && (n[e] ||= t);
		let r = [...this._pendingChanges?.portraitExits ?? []];
		return t && r.push(t), n.portraitExits = r.filter(({ tokenId: e, position: t }) => !this.state.getIdsForPosition(t).includes(e)), this._pendingChanges = n, n;
	}
	isCurrent(e) {
		return e === this._revision && this.state.isActive;
	}
	_beginQuickTransition(e) {
		let t = this.getOverlay()?.[0];
		t && (t.style.setProperty("--vn-tr-live", `${e.exit}ms`), t.style.setProperty("--vn-tr-fx", `${Math.min(220, Math.max(100, Math.round(e.bg * .25)))}ms`), t.classList.add("vn-tr-live"), clearTimeout(this._quickTransitionTimer), this._quickTransitionTimer = setTimeout(() => t.classList.remove("vn-tr-live"), e.bg + e.exit + e.enter + 600));
	}
	async _updateSide(e, n, r, i, a) {
		let o = this.state.characterEntrance, s = o !== "none" && r.enter > 0, c = this.state.getIdsForPosition(e), l = this.resolveTokens(c, this.state.portraitImages, this.state.portraitNames), u = this.getOverlay()?.[0]?.querySelector(`.vn-${e}-side`);
		if (!u) return;
		let d = u.querySelectorAll(".vn-character"), f = Array.from(d).map((e) => e.dataset.tokenId), p = l.map((e) => e.id || `actor-${e.actor?.id}`);
		for (let e of d) p.includes(e.dataset.tokenId) && e.matches(".vn-exiting, [data-exit-pending]") && w.enterCharacter(e, "none");
		if (f.length === p.length && f.every((e, t) => e === p[t])) return;
		let m = new Set(f), h = new Set(p), g = Array.from(d).filter((e) => !h.has(e.dataset.tokenId)), _ = new Set(p.filter((e) => !m.has(e)));
		if (g.length && await Promise.all(g.map((t) => {
			let n = a.findLast((n) => n.position === e && n.tokenId === t.dataset.tokenId);
			return w.exitCharacter(t, r.exit, n?.type);
		})), !this.isCurrent(i)) return;
		let { useMultiRow: v } = this.html.computeRowLayout(c.length, e);
		if (u.classList.toggle("vn-multi-row", v), l.length) {
			let a = new Map(Array.from(u.querySelectorAll(".vn-character")).filter((e) => h.has(e.dataset.tokenId)).map((e) => [e.dataset.tokenId, e])), c = document.createElement("div");
			c.innerHTML = this.html.sideCharacters(l, e, n);
			for (let e of c.querySelectorAll(".vn-character")) {
				let t = a.get(e.dataset.tokenId);
				if (t) {
					for (let n of ["vn-row-front", "vn-row-back"]) t.classList.toggle(n, e.classList.contains(n));
					e.replaceWith(t);
				}
			}
			u.replaceChildren(...c.childNodes), u.classList.remove("empty"), t(u);
			let d = this.state.speakers[e];
			u.querySelectorAll(".vn-character").forEach((e) => {
				let t = e.dataset.tokenId, n = e.querySelector(".vn-character-img");
				n && n.style.setProperty("--flip-x", this.state.flipped[t] ? "-1" : "1"), _.has(t) && s && (e.style.visibility = "hidden");
			}), u.offsetHeight, d && u.querySelector(`.vn-character[data-token-id="${d}"]`)?.classList.add("active");
			let f = 0;
			u.querySelectorAll(".vn-character").forEach((e) => {
				if (_.has(e.dataset.tokenId)) {
					if (s) {
						let t = setTimeout(() => {
							this._entrances.delete(t), this.isCurrent(i) && e.isConnected && w.enterCharacter(e, o, r.enter);
						}, f++ * r.stagger);
						this._entrances.set(t, e);
					} else w.enterCharacter(e, "none");
				}
			});
		} else u.innerHTML = "", u.classList.add("empty");
	}
	applyParticles({ particleChanged: e, intensityChanged: t, depthChanged: n, windChanged: r, gustsChanged: i, layerChanged: a, mixChanged: o, wrapChanged: s, appearanceChanged: c, tempoChanged: l, motionChanged: u }) {
		let { particleEffect: d, particleIntensity: f, particlesLayer: p, particleWind: m, particleGusts: h, particleScale: g, particleOpacity: _, particleTempo: v, particleTintColor: y, particleTintStrength: ee, particleSolidTexture: te } = this.state;
		e || n || o || s || u ? this.atmosphere.setParticles(d, f, p, this.particleLook()) : ((r || i) && this.atmosphere.setWind(m, h), c && this.atmosphere.setParticleAppearance(g, _, y, ee, te), l && this.atmosphere.setParticleTempo(v), t && this.atmosphere.setParticleIntensity(f)), a && this.applyLayerUI();
	}
	_applyAtmosphere(e) {
		e.frameChanged && this.applyFrame?.(), this.applyVignette?.();
		let { particleChanged: t, visualChanged: n, angleChanged: r, visualAppearanceChanged: i } = e;
		this.applyParticles(e), n ? this.atmosphere.setVisual(this.state.visualEffect, this.state) : i && this.atmosphere.setVisualAppearance(this.state), r && this.atmosphere.setVisualAngle(this.state.visualAngle), this.effectsUI.syncSettings(), (t || n) && this.effectsUI.syncButtons();
	}
	async render(e, t, n, r) {
		let { bgChanged: i, castChanged: a, portraitExits: o = [] } = e;
		if (!this.isCurrent(n)) return;
		let { signal: s } = this._loading, c = () => {
			this.isCurrent(n) && this.settlePortraits({ ...this.state.speakers });
		}, l = (e = t) => Promise.all(S.POSITIONS.map((t) => this._updateSide(t, r, e, n, o))), u = e.visualChanged || e.visualAppearanceChanged || e.angleChanged || e.particleChanged || e.frameChanged || e.dimmingChanged || e.lightsChanged, d = u && w.LOOK_TYPES.includes(t.type) || w.STAGE_TYPES.includes(t.type), f = t.cover && (i && a || u || t.type === "sweep" && !i), p = [T.readyOverlays(this.state.overlays, s), this.atmosphere.stageLights(this.state.lights, this.state.overlays, s)].filter(Boolean), m = p.length ? Promise.all(p) : null;
		if (d || f) {
			let r = d ? T.stepUrls([{
				...this.state.toPayload(),
				overlays: []
			}]) : [this.state.background];
			if (await Promise.all([m, ...r.map((e) => T.ready(e, null, s))]), !this.isCurrent(n)) return;
			let a = i && this.state.background && T.isVideo(this.state.background) ? await w.prepareVideo(this.state.background, s) : null;
			try {
				if (!this.isCurrent(n)) return;
				let r = async () => {
					this.isCurrent(n) && (this._beginQuickTransition(t), this._applyAtmosphere(e), this.background.applyBackgroundInstant(this.getOverlay(), this.state.background, this.state.backgroundOverlay, a), this.applyCaption(), this.applyOverlays?.(!1), await l({
						...t,
						exit: 0,
						enter: 0,
						stagger: 0
					}), c(), this.isCurrent(n) && await Dn(this.getOverlay()[0].querySelector(".vn-bg-layer"), s));
				}, i = this.getOverlay()[0];
				d ? await w.stage(i, t, r) : await w.cover(i, t, r);
			} finally {
				a && !a.isConnected && w.releaseVideos(a);
			}
			this.isCurrent(n) && (this._pendingChanges = null);
			return;
		}
		if (m && await Promise.all([m, i && T.ready(this.state.background, null, s)]), !this.isCurrent(n)) return;
		let h, g = () => {
			this.isCurrent(n) && (this._beginQuickTransition(t), this._applyAtmosphere(e), this.applyCharFx(), this.background.fadeOverlay(this.getOverlay(), this.state.backgroundOverlay, this.state.background), this.applyCaption(), this.applyOverlays?.(), h = l().then(c));
		};
		i ? await this.background.switchWithTransition(this.getOverlay(), this.state.background, this.state.backgroundOverlay, this.atmosphere, t, () => this.isCurrent(n), {
			start: g,
			signal: s
		}) : (g(), this.background.applyBackground(this.getOverlay(), this.state.background, this.state.backgroundOverlay)), await h, this.isCurrent(n) && (this._pendingChanges = null);
	}
};
// scripts/visual-dialog/scene/vn-atmosphere-controls.ts
function li(e, t) {
	let n = {};
	for (let r of Object.keys(t)) {
		let i = t[r];
		if (i == null) continue;
		let a = ge[r].normalize(i);
		e[r] !== a && (n[r] = r === "particleEffectSettings" ? structuredClone(a) : a);
	}
	return n;
}
var di = class {
	scene;
	constructor(e) {
		this.scene = e;
	}
	setParticleIntensity(e, t = !0) {
		let n = this._setParticleSetting("particleIntensity", e, t);
		n !== void 0 && this.scene._changes.commit("setParticleIntensity", { intensity: n }, t);
	}
	_particleLook() {
		let { particleDepth: e, particleWind: t, particleGusts: n, particleWrap: r, particleScale: i, particleOpacity: a, particleTempo: o, particleTintColor: s, particleTintStrength: c, particleSolidTexture: l, particleEffectSettings: u } = this.scene.state;
		return {
			depth: e,
			wind: t,
			gusts: n,
			wrap: r,
			scale: i,
			opacity: a,
			tempo: o,
			solidTexture: l,
			tintColor: s,
			tintStrength: c,
			effectSettings: u
		};
	}
	setParticleSettings(e, t = !0) {
		if (!this.scene._changes.canApply(t) || !Oe(e)) return;
		let n = this._applyParticleSettings(e);
		n && this.scene._changes.commit("setParticleSettings", { settings: n }, t);
	}
	_setParticleSetting(e, t, n) {
		if (this.scene._changes.canApply(n) && ge[e].check(t)) return this._applyParticleSettings({ [e]: t })?.[e];
	}
	_applyParticleSettings(e) {
		let t = { ...this.scene.state }, n = li(t, e);
		if (Object.keys(n).length) return Object.assign(this.scene.state, n), this.scene._layout.applyParticles(oi(t, this.scene.state)), this.scene._effectsUI.syncSettings(), n;
	}
	setParticleDepth(e, t = !0) {
		if (!u.includes(e)) return;
		let n = this._setParticleSetting("particleDepth", e, t);
		n !== void 0 && this.scene._changes.commit("setParticleDepth", { depth: n }, t);
	}
	setParticleWind(e, t = !0) {
		let n = this._setParticleSetting("particleWind", e, t);
		n !== void 0 && this.scene._changes.commit("setParticleWind", { wind: n }, t);
	}
	setParticleGusts(e, t = !0) {
		let n = this._setParticleSetting("particleGusts", !!e, t);
		n !== void 0 && this.scene._changes.commit("setParticleGusts", { gusts: n }, t);
	}
	setParticleWrap(e, t = !0) {
		let n = this._setParticleSetting("particleWrap", e, t);
		n !== void 0 && this.scene._changes.commit("setParticleWrap", { wrap: n }, t);
	}
	setParticleEffect(e, t = !0) {
		if (!this.scene._changes.canApply(t) || typeof e != "string") return;
		let n = ft(e);
		o(n) && (this.scene.state.particleEffect = n, this.scene._atmosphere.setParticles(this.scene.state.particleEffect, this.scene.state.particleIntensity, this.scene.state.particlesLayer, this._particleLook()), this._syncAtmosphereUI(), this.scene._changes.commit("setParticleEffect", { particle: n }, t));
	}
	setVisualEffect(e, t = !0) {
		this.scene._changes.canApply(t) && (e = Re(e), ze(e) && (this.scene.state.visualEffect = e, this.scene._atmosphere.setVisual(this.scene.state.visualEffect), this._syncAtmosphereUI(), this.scene._changes.commit("setVisualEffect", { visual: e }, t)));
	}
	setVisualAngle(e, t = !0) {
		this.scene._changes.canApply(t) && (this.scene.state.visualAngle = Vt(e), this.scene._atmosphere.setVisualAngle(this.scene.state.visualAngle), this.scene._effectsUI.syncSettings(), this.scene._changes.commit("setVisualAngle", { angle: this.scene.state.visualAngle }, t));
	}
	setVisualSettings(e, t = !0) {
		if (!this.scene._changes.canApply(t) || !y(e)) return;
		let n = li(this.scene.state, e);
		Object.keys(n).length && (Object.assign(this.scene.state, n), this.scene._atmosphere.setVisualAppearance(this.scene.state), Object.hasOwn(n, "visualAngle") && this.scene._atmosphere.setVisualAngle(this.scene.state.visualAngle), this.scene._effectsUI.syncSettings(), this.scene._changes.commit("setVisualSettings", { visualSettings: n }, t));
	}
	setParticlesLayer(e, t = !0) {
		if (!ye.includes(e)) return;
		let n = this._setParticleSetting("particlesLayer", e, t);
		n !== void 0 && this.scene._changes.commit("setParticlesLayer", { layer: n }, t);
	}
	_applyParticlesLayerUI() {
		let e = this.scene.$overlay?.[0];
		if (!e) return;
		let t = this.scene.state.particlesLayer;
		e.classList.toggle("vn-particles-fg", t === "front");
	}
	_reinitAtmosphere() {
		this.scene._atmosphere.destroy(), this._initAtmosphere();
	}
	_initAtmosphere() {
		let e = this.scene.$overlay?.[0];
		e && (this.scene._atmosphere.init(e, this.scene.state.particleEffect, this.scene.state.visualEffect, this.scene.state.particleIntensity, this.scene.state.particlesLayer, this._particleLook(), this.scene.state.visualAngle, this.scene.state), this._syncAtmosphereUI());
	}
	_syncAtmosphereUI() {
		this._applyParticlesLayerUI(), this.scene._effectsUI.syncButtons(), this.scene._effectsUI.syncSettings();
	}
}, fi = class {
	_scaleEmit;
	scene;
	constructor(e) {
		this.scene = e;
	}
	_cancelScaleEmits() {
		for (let e of Object.values(this._scaleEmit ?? {})) clearTimeout(e.timer);
		this._scaleEmit = Object.create(null);
	}
	setPortraitScale(e, t = !0) {
		if (!this.scene._changes.canApply(t) || !ge.portraitScale.check(e)) return;
		this.scene.state.portraitScale = ge.portraitScale.normalize(e), this.scene._portraits.applyTransforms();
		let n = document.getElementById("reset-size");
		n && (n.textContent = Math.round(this.scene.state.portraitScale * 100) + "%"), this.scene._changes.commit("setPortraitScale", { scale: this.scene.state.portraitScale }, t);
	}
	setCharacterScale(e, t, n = !0) {
		if (!this.scene._changes.canApply(n) || !ge.portraitScale.check(t)) return;
		let { MIN: r, MAX: i } = Ct;
		t = kn(Math.round(t * 20) / 20, r, i), this.scene._changes.isLocal(n) && this.scene.state.portraitScales[e] === t || (this.scene.state.portraitScales[e] = t, this.scene._portraits.applyScale(e, t), this.scene._changes.canBroadcast(n) && this._emitCharacterScale(e, t), this.scene._changes.persist(n, { defer: !0 }));
	}
	_emitCharacterScale(e, t) {
		let n = this._scaleEmit ??= Object.create(null);
		n[e] ? n[e].pending = t : (this.scene.emitSocketEvent("setCharacterScale", {
			tokenId: e,
			scale: t
		}), n[e] = {
			pending: null,
			timer: setTimeout(() => {
				let { pending: t } = n[e];
				delete n[e], t !== null && this._emitCharacterScale(e, t);
			}, 60)
		});
	}
	static _normalizePortraitMap(e) {
		if (!e) return {};
		let t = { ...e };
		if (!canvas?.tokens) return t;
		for (let [n, r] of Object.entries(e)) {
			let e = xn(n);
			if (!vn(e)) {
				let n = canvas.tokens.get(e)?.actor?.id;
				n && t[`actor-${n}`] === void 0 && (t[`actor-${n}`] = r);
			}
		}
		return t;
	}
	applyFlip(e, t, n = !0) {
		this.scene._changes.canApply(n) && (this.scene.state.flipped[e] = t, this.scene._portraits.applyTransforms(), this.scene._changes.commit("flipPortrait", {
			tokenId: e,
			flip: t
		}, n));
	}
	applyVisibility(e, t, n = !0) {
		this.scene._changes.canApply(n) && (t && t !== "visible" ? this.scene.state.visibility[e] = t : delete this.scene.state.visibility[e], this.scene._portraits.applyVisibility(e), this.scene._changes.commit("setVisibility", {
			tokenId: e,
			visibility: t ?? "visible"
		}, n));
	}
	setPortraitEffect(e, t, n = !0, r) {
		if (!this.scene._changes.canApply(n) || !this.scene.state.hasToken(e) || !Nn.includes(t)) return;
		let i = this.scene.state.charFxSettings[e] ?? {}, a = r === void 0 ? i : ve(r);
		((this.scene.state.charFx[e] ?? "none") !== t || JSON.stringify(i) !== JSON.stringify(a)) && (Object.keys(a).length ? this.scene.state.charFxSettings[e] = a : delete this.scene.state.charFxSettings[e], t === "none" ? delete this.scene.state.charFx[e] : this.scene.state.charFx[e] = t, this.scene._portraits.applyEffects(e), this.scene._changes.commit("setPortraitEffect", {
			tokenId: e,
			fx: t,
			portraitSettings: a
		}, n));
	}
}, pi = class e {
	scene;
	constructor(e) {
		this.scene = e;
	}
	static sidePosition(e) {
		let t = e.closest(".vn-side");
		return t.hasClass("vn-left-side") ? "left" : t.hasClass("vn-center-side") ? "center" : t.hasClass("vn-right-side") ? "right" : null;
	}
	_restoreSpeakers(e) {
		let t = null;
		for (let n of S.POSITIONS) {
			let r = e[n], i = this.scene.state.getIdsForPosition(n).includes(r ?? "") ? r : null;
			this.scene.state.speakers[n] = i;
			let a = this._renderSpeaker(n, i);
			i && (t = a);
		}
		this._focusSpeaker(t);
	}
	setActiveSpeaker(t, n = !0, r = null) {
		if (!this.scene._changes.canApply(n) || (r ??= e.sidePosition(this._speakerPortrait(t)), !r || !S.POSITIONS.includes(r) || !this.scene.state.getIdsForPosition(r).includes(t))) return;
		let i = this.scene.state.toggleSpeaker(t, r);
		this._focusSpeaker(this._renderSpeaker(r, this.scene.state.speakers[r])), this.scene._changes.commit("setSpeaker", {
			tokenId: t,
			position: r,
			active: i
		}, n, { defer: !0 });
	}
	_applyExplicitSpeaker(e, t, n) {
		t && S.POSITIONS.includes(t) && (!n || this.scene.state.getIdsForPosition(t).includes(e)) && (this.scene.state.speakers[t] = n ? e : null, this._focusSpeaker(this._renderSpeaker(t, this.scene.state.speakers[t])));
	}
	setExclusiveSpeaker(t, n = !0) {
		if (!this.scene._changes.canApply(n)) return;
		let r = e.sidePosition(this._speakerPortrait(t));
		if (!r || !this.scene.state.getIdsForPosition(r).includes(t)) return;
		let i;
		for (let e of S.POSITIONS) {
			let n = e === r ? t : null;
			this.scene.state.speakers[e] = n;
			let a = this._renderSpeaker(e, n);
			n && (i = a);
		}
		this._focusSpeaker(i), this.scene._changes.commit("setExclusiveSpeaker", { tokenId: t }, n, { defer: !0 });
	}
	_speakerPortrait(e, t = this.scene.$overlay) {
		return t.find(`.vn-character[data-token-id="${CSS.escape(e)}"]`);
	}
	_renderSpeaker(e, t) {
		let n = this.scene.$overlay.find(`.vn-${e}-side`);
		if (n.find(".vn-character.active").removeClass("active"), n.find(".vn-row-promoted").removeClass("vn-row-promoted"), !t) return null;
		let r = this._speakerPortrait(t, n);
		return r.addClass("active").closest(".vn-back-row").addClass("vn-row-promoted"), r[0];
	}
	_focusSpeaker(e) {
		this.scene._atmosphere?.onSpeakerChange(e ?? null), this.scene._reapplyCameraDof();
	}
	focusQueuedSpeaker(e) {
		if (!game.user.isGM || !this.scene.state.isActive) return !1;
		let t = (e) => {
			let t = xn(e);
			return vn(t) ?? canvas?.tokens?.get(t)?.actor?.id;
		}, n = game.users.get(e)?.character?.id;
		if (!n) return !1;
		let r = null;
		for (let e of S.POSITIONS) {
			let i = this.scene.state.getIdsForPosition(e).find((e) => t(e) === n);
			if (i) {
				r = {
					tokenId: i,
					pos: e
				};
				break;
			}
		}
		if (!r) return !1;
		let i = new Set(game.users.map((e) => e.character?.id).filter(Boolean));
		for (let e of S.POSITIONS) {
			let n = this.scene.state.speakers[e];
			n && e !== r.pos && i.has(t(n)) && this.setActiveSpeaker(n, !0, e);
		}
		return this.scene.state.speakers[r.pos] !== r.tokenId && this.setActiveSpeaker(r.tokenId, !0, r.pos), !0;
	}
};
// scripts/visual-dialog/visual-effects/atmosphere/utils.ts
function F(e) {
	return Math.random() * e;
}
function I(e) {
	return -e / 2 + Math.random() * e;
}
// scripts/visual-dialog/visual-effects/atmosphere/config/particles.ts
var L = "modules/player-queue/assets/effects/particles";
function mi({ count: e, sizeMin: t, sizeRange: n, ratio: r, fall: i, volley: a, variants: o }) {
	let s = (e, t) => ({
		w: e * r,
		h: e,
		...t
	});
	return {
		count: e,
		sizeMin: t,
		sizeRange: n,
		variants: o,
		spawn: (e) => s(e, {
			left: F(100),
			top: F(100),
			delay: F(9),
			duration: i + F(2)
		}),
		motionSpawns: {
			hover: (e) => s(e, {
				left: 8 + F(84),
				top: 14 + F(66),
				delay: F(12),
				duration: 22 + F(16)
			}),
			volley: (e) => s(e, {
				left: F(100),
				top: F(100),
				delay: F(8),
				duration: a + F(1.2)
			})
		}
	};
}
var hi = [
	1,
	2,
	3,
	4
].map((e) => `${L}/feathers/black_feather_${e}.webp`), gi = [
	1,
	2,
	3,
	4
].map((e) => `${L}/feathers/white_feather_${e}.webp`), _i = [
	1,
	2,
	3,
	4
].map((e) => `${L}/page_fragments/page_fragment_${e}.webp`), vi = [
	1,
	2,
	3,
	4
].map((e) => `${L}/parchment_scraps/parchment_scrap_${e}.webp`), yi = [
	1,
	2,
	3
].map((e) => `${L}/snowflakes/snowflake_${e}.webp`), bi = [
	1,
	2,
	3,
	4,
	5,
	6
].map((e) => `${L}/leaves/leaf_${e}.webp`), xi = (e) => ({ leaflets: t }) => [`${L}/clover/${e}_${t}.webp`], Si = [
	1,
	2,
	3
].map((e) => `${L}/fluff/fluff_${e}.webp`), Ci = {
	particles: {
		count: 25,
		sizeMin: 2,
		sizeRange: 4,
		spawn: () => ({
			left: F(100),
			bottom: -5,
			delay: F(20),
			duration: 12 + F(18),
			drift: I(60)
		}),
		variants: {
			cosmic: {
				count: 42,
				sizeMin: 3,
				sizeRange: 5,
				spawn: () => ({
					left: F(100),
					top: F(100),
					delay: F(18) - 14,
					duration: 10 + F(15),
					drift: I(60),
					driftY: I(50)
				})
			},
			settle: {
				count: 32,
				sizeMin: 1.5,
				sizeRange: 2.5,
				spawn: () => ({
					left: F(100),
					top: -5,
					delay: F(14),
					duration: 22 + F(16),
					drift: I(40)
				})
			},
			stars: {
				count: 60,
				sizeMin: 1,
				sizeRange: 2.5,
				spawn: () => ({
					left: F(100),
					top: F(100),
					delay: F(8),
					duration: 3 + F(5),
					drift: I(24),
					driftY: I(24)
				})
			},
			motes: {
				count: 60,
				sizeMin: 2,
				sizeRange: 3,
				spawn: () => ({
					left: F(100),
					top: F(100),
					delay: F(8),
					duration: 12 + F(12),
					drift: I(50),
					driftY: I(36)
				})
			}
		}
	},
	snow: {
		count: 40,
		sizeMin: 2,
		sizeRange: 6,
		spawn: () => ({
			left: F(100),
			top: -5,
			delay: F(15),
			duration: 8 + F(12),
			drift: I(80)
		}),
		variants: {
			heavy: {
				count: 95,
				sizeMin: 2,
				sizeRange: 5,
				spawn: () => ({
					left: F(100),
					top: -5,
					delay: F(8),
					duration: 5 + F(6),
					drift: I(60)
				})
			},
			flurry: {
				count: 100,
				sizeMin: 2,
				sizeRange: 4,
				spawn: () => ({
					left: F(130) - 25,
					top: -5,
					delay: F(5),
					duration: 1.8 + F(2.4),
					drift: 280 + F(360)
				})
			},
			dust: {
				count: 80,
				sizeMin: 1,
				sizeRange: 1.8,
				spawn: () => ({
					left: F(100),
					top: -5,
					delay: F(12),
					duration: 14 + F(14),
					drift: I(36)
				})
			},
			flakes: {
				count: 16,
				sizeMin: 9,
				sizeRange: 9,
				spawn: () => ({
					left: F(100),
					top: -5,
					delay: F(18),
					duration: 14 + F(10),
					drift: I(120)
				})
			},
			blizzard: {
				count: 170,
				spawn: () => {
					let e = .9 + F(1.3);
					return {
						w: e,
						h: e * 4.5,
						left: F(100),
						top: -5,
						delay: F(4),
						duration: 1.1 + F(1.3),
						drift: I(50)
					};
				}
			},
			crystals: {
				count: 14,
				sizeMin: 11,
				sizeRange: 10,
				spawn: () => ({
					left: F(100),
					top: -5,
					delay: F(14),
					duration: 14 + F(10),
					drift: I(100),
					rotation: I(360)
				}),
				images: yi
			}
		}
	},
	rain: {
		count: 80,
		drop: {
			width: [1, 2],
			height: [8, 20],
			duration: [.5, 1.3],
			drift: [-5, 5],
			skew: !1
		},
		variants: {
			downpour: {
				count: 190,
				drop: {
					width: [1, 2.2],
					height: [16, 30],
					duration: [.32, .7],
					drift: [-50, -20],
					skew: !1
				}
			},
			drizzle: {
				count: 55,
				drop: {
					width: [.8, 1.1],
					height: [4, 9],
					duration: [.9, 1.7],
					drift: [-4, 4],
					skew: !1
				}
			},
			slanted: {
				count: 120,
				drop: {
					width: [1, 2],
					height: [10, 22],
					duration: [.4, .9],
					drift: [230, 330],
					skew: !0
				}
			},
			blood: {
				count: 90,
				drop: {
					width: [1.2, 2.4],
					height: [10, 22],
					duration: [.5, 1.2],
					drift: [-8, 8],
					skew: !1
				}
			}
		}
	},
	hail: {
		count: 120,
		drop: {
			width: [2.2, 3.4],
			height: [7, 13],
			duration: [.26, .5],
			drift: [-24, -8],
			skew: !1
		}
	},
	leaves: {
		count: 22,
		sizeMin: 24,
		sizeRange: 18,
		spawn: () => ({
			left: F(100),
			top: -5,
			delay: F(14),
			duration: 9 + F(9),
			drift: I(150),
			rotation: F(720) - 360
		}),
		images: bi,
		variants: { gale: {
			count: 34,
			spawn: () => ({
				left: F(130) - 25,
				top: -5,
				delay: F(8),
				duration: 3.5 + F(4),
				drift: 260 + F(380),
				rotation: F(1440) - 720
			})
		} }
	},
	cards: {
		count: 18,
		sizeMin: 48,
		sizeRange: 24,
		spawn: (e) => ({
			w: e * Pn,
			h: e,
			left: F(100),
			top: -8,
			delay: -F(12),
			duration: 9 + F(6),
			drift: I(160),
			rotation: I(425)
		})
	},
	clover: {
		count: 18,
		sizeMin: 30,
		sizeRange: 18,
		spawn: () => ({
			left: F(100),
			top: -6,
			delay: -F(16),
			duration: 12 + F(8),
			drift: I(110),
			rotation: I(360)
		}),
		images: xi("common"),
		variants: { magic: {
			count: 14,
			sizeMin: 38,
			sizeRange: 20,
			spawn: () => ({
				left: F(100),
				top: 10 + F(90),
				delay: -F(18),
				duration: 12 + F(8),
				drift: I(70),
				rotation: I(210)
			}),
			images: xi("magic")
		} }
	},
	fluff: {
		count: 18,
		sizeMin: 34,
		sizeRange: 26,
		spawn: () => ({
			left: F(100),
			top: 10 + F(90),
			delay: F(20),
			duration: 16 + F(14),
			drift: I(180),
			driftY: I(60),
			rotation: I(80)
		}),
		images: Si
	},
	smoke: {
		count: 30,
		sizeMin: 90,
		sizeRange: 110,
		spawn: () => ({
			left: F(100),
			bottom: -12,
			delay: F(14),
			duration: 12 + F(10),
			drift: I(160),
			rotation: I(120)
		}),
		variants: { steam: {
			count: 28,
			sizeMin: 80,
			sizeRange: 90,
			spawn: (e) => ({
				w: e * .72,
				h: e * 1.18,
				left: F(100),
				bottom: -12,
				delay: F(8),
				duration: 6 + F(6),
				drift: I(88),
				rotation: I(35)
			})
		} }
	},
	embers: {
		count: 30,
		sizeMin: 1,
		sizeRange: 3,
		spawn: () => ({
			left: F(100),
			bottom: -5,
			delay: F(15),
			duration: 5 + F(10),
			drift: I(100)
		}),
		variants: {
			bonfire: {
				count: 46,
				sizeMin: 1.5,
				sizeRange: 3,
				spawn: () => ({
					left: 34 + F(32),
					bottom: -5,
					delay: F(8),
					duration: 3.5 + F(5),
					drift: 60 + F(180)
				})
			},
			smolder: {
				count: 16,
				sizeMin: 4,
				sizeRange: 5,
				spawn: () => ({
					left: F(100),
					bottom: -5,
					delay: F(14),
					duration: 10 + F(10),
					drift: I(70)
				})
			}
		}
	},
	fireflies: {
		count: 15,
		sizeMin: 3,
		sizeRange: 4,
		spawn: () => ({
			left: 10 + F(80),
			top: 10 + F(70),
			delay: F(10),
			duration: 6 + F(8),
			drift: I(120),
			driftY: I(80)
		}),
		variants: {
			blue: {},
			amber: {}
		}
	},
	fish: {
		count: 9,
		sizeMin: 20,
		sizeRange: 14,
		spawn: (e) => ({
			w: e * 2.5,
			h: e,
			left: F(100),
			top: 12 + F(76),
			delay: F(12),
			duration: 16 + F(14),
			drift: (Math.random() < .5 ? -1 : 1) * (380 + F(520)),
			driftY: I(90)
		}),
		viewSpawns: { top: (e) => ({
			w: e * 2.8,
			h: e * 1.12,
			left: F(100),
			top: F(100),
			delay: F(12),
			duration: 18 + F(16),
			drift: I(1300),
			driftY: I(800)
		}) },
		variants: {
			goldfish: {
				count: 6,
				sizeMin: 18,
				sizeRange: 10
			},
			minnows: {
				count: 22,
				sizeMin: 9,
				sizeRange: 6
			},
			tropical: {
				count: 8,
				sizeMin: 14,
				sizeRange: 9
			}
		}
	},
	midges: {
		count: 34,
		sizeMin: 24,
		sizeRange: 8,
		spawn: (e) => {
			let [t, n] = [
				[24, 62],
				[52, 40],
				[80, 66]
			][Math.floor(Math.random() * 3)];
			return {
				w: e * 1.5,
				h: e,
				left: t + I(14),
				top: n + I(16),
				delay: F(20),
				duration: 36 + F(24)
			};
		}
	},
	mosquitoes: {
		count: 8,
		sizeMin: 34,
		sizeRange: 10,
		spawn: (e) => ({
			w: e * 1.5,
			h: e,
			left: 8 + F(84),
			top: 10 + F(70),
			delay: F(20),
			duration: 30 + F(24)
		})
	},
	flies: {
		count: 6,
		sizeMin: 30,
		sizeRange: 8,
		spawn: (e) => ({
			w: e * 1.5,
			h: e,
			left: 10 + F(80),
			top: 12 + F(70),
			delay: F(20),
			duration: 30 + F(24)
		})
	},
	swords: {
		count: 7,
		sizeMin: 34,
		sizeRange: 18,
		spawn: (e) => ({
			w: e * 3,
			h: e,
			left: F(100),
			top: F(100),
			delay: F(10),
			duration: 5 + F(3)
		}),
		motionSpawns: {
			hover: (e) => ({
				w: e * 3,
				h: e,
				left: 8 + F(84),
				top: 14 + F(66),
				delay: F(12),
				duration: 22 + F(16)
			}),
			volley: (e) => ({
				w: e * 3,
				h: e,
				left: F(100),
				top: F(100),
				delay: F(9),
				duration: 2.4 + F(1.6)
			})
		},
		variants: {
			magic: { count: 6 },
			legendary: {
				count: 4,
				sizeMin: 40,
				sizeRange: 20
			}
		}
	},
	arrows: {
		count: 12,
		sizeMin: 26,
		sizeRange: 12,
		spawn: (e) => ({
			w: e * 4,
			h: e,
			left: F(100),
			top: F(100),
			delay: F(8),
			duration: 3.2 + F(2)
		}),
		motionSpawns: {
			hover: (e) => ({
				w: e * 4,
				h: e,
				left: 8 + F(84),
				top: 14 + F(66),
				delay: F(12),
				duration: 22 + F(16)
			}),
			volley: (e) => ({
				w: e * 4,
				h: e,
				left: F(100),
				top: F(100),
				delay: F(7),
				duration: 1.6 + F(1.1)
			})
		},
		variants: {
			magic: { count: 10 },
			legendary: { count: 8 }
		}
	},
	spears: mi({
		count: 8,
		sizeMin: 38,
		sizeRange: 14,
		ratio: 224 / 48,
		fall: 3.6,
		volley: 1.8,
		variants: {
			magic: { count: 7 },
			legendary: { count: 5 }
		}
	}),
	daggers: mi({
		count: 12,
		sizeMin: 42,
		sizeRange: 16,
		ratio: 128 / 48,
		fall: 3.4,
		volley: 1.7,
		variants: {
			magic: { count: 10 },
			legendary: { count: 7 }
		}
	}),
	axes: mi({
		count: 6,
		sizeMin: 56,
		sizeRange: 20,
		ratio: 160 / 96,
		fall: 5.5,
		volley: 2.8,
		variants: {
			magic: { count: 5 },
			legendary: { count: 4 }
		}
	}),
	divine_motes: {
		count: 35,
		sizeMin: 2,
		sizeRange: 5,
		spawn: () => ({
			left: F(100),
			top: -5 + F(20),
			delay: F(12),
			duration: 8 + F(14),
			drift: I(40)
		}),
		variants: {
			rise: {
				count: 35,
				spawn: () => ({
					left: F(100),
					bottom: -5,
					delay: F(12),
					duration: 8 + F(12),
					drift: I(50)
				})
			},
			twinkle: {
				count: 40,
				spawn: () => ({
					left: F(100),
					top: F(100),
					delay: F(8),
					duration: 4 + F(6),
					drift: I(30),
					driftY: I(30)
				})
			}
		}
	},
	eldritch_spores: {
		count: 12,
		sizeMin: 28,
		sizeRange: 52,
		spawn: () => ({
			left: F(100),
			top: F(100),
			startPhase: F(1),
			duration: 12 + F(8),
			drift: I(110),
			driftY: 105 + F(155)
		})
	},
	bubbles: {
		count: 25,
		sizeMin: 4,
		sizeRange: 10,
		spawn: () => ({
			left: F(100),
			bottom: -5,
			delay: F(15),
			duration: 8 + F(12),
			drift: I(60)
		}),
		variants: {
			abyss: {
				count: 20,
				sizeMin: 3,
				sizeRange: 8,
				spawn: () => ({
					left: F(100),
					bottom: -5,
					delay: F(18),
					duration: 10 + F(14),
					drift: I(40)
				})
			},
			champagne: {
				count: 60,
				sizeMin: 2,
				sizeRange: 3.5,
				spawn: () => ({
					left: F(100),
					bottom: -5,
					delay: F(6),
					duration: 4 + F(5),
					drift: I(24)
				})
			},
			boil: {
				count: 55,
				sizeMin: 3,
				sizeRange: 7,
				spawn: () => ({
					left: F(100),
					bottom: -5,
					delay: F(4),
					duration: 1.8 + F(2.4),
					drift: I(30),
					rise: 35 + F(55)
				})
			}
		}
	},
	ash: {
		count: 26,
		sizeMin: 18,
		sizeRange: 20,
		spawn: () => ({
			left: F(100),
			top: -5,
			delay: F(20),
			duration: 6 + F(10),
			drift: I(80)
		}),
		images: [
			1,
			2,
			3,
			4
		].map((e) => `${L}/ash/ash_${e}.webp`),
		variants: {
			heavy: {
				count: 60,
				sizeMin: 10,
				sizeRange: 10,
				spawn: () => ({
					left: F(100),
					top: -5,
					delay: F(10),
					duration: 4 + F(6),
					drift: I(110)
				})
			},
			big: {
				count: 12,
				sizeMin: 36,
				sizeRange: 22,
				spawn: () => ({
					left: F(100),
					top: -5,
					delay: F(16),
					duration: 12 + F(10),
					drift: I(60)
				})
			}
		}
	},
	sakura: {
		count: 20,
		sizeMin: 16,
		sizeRange: 16,
		spawn: () => ({
			left: F(100),
			top: -5,
			delay: F(18),
			duration: 8 + F(12),
			drift: I(120),
			rotation: F(720) - 360
		}),
		images: [1, 2].map((e) => `${L}/sakura_petals/sakura_petal_${e}.webp`)
	},
	sparks: {
		count: 40,
		sizeMin: 1,
		sizeRange: 2,
		spawn: () => ({
			left: F(100),
			bottom: -5,
			delay: F(8),
			duration: 2 + F(4),
			drift: I(80)
		}),
		variants: {
			fountain: {
				count: 50,
				sizeMin: 1.5,
				sizeRange: 2.5,
				spawn: () => ({
					left: 40 + F(20),
					bottom: -3,
					delay: F(4),
					duration: 1.6 + F(1.8),
					drift: I(340),
					rise: 40 + F(45)
				})
			},
			falling: {
				count: 45,
				sizeMin: 1,
				sizeRange: 2.5,
				spawn: () => ({
					left: F(100),
					top: -5,
					delay: F(6),
					duration: 1.3 + F(2.2),
					drift: I(120)
				})
			},
			electric: {
				count: 50,
				sizeMin: 1,
				sizeRange: 2,
				spawn: () => ({
					left: F(100),
					bottom: -5,
					delay: F(6),
					duration: .8 + F(1.6),
					drift: I(260)
				})
			}
		}
	},
	bokeh: {
		count: 15,
		sizeMin: 15,
		sizeRange: 40,
		spawn: () => ({
			left: F(100),
			top: F(100),
			delay: F(15),
			duration: 10 + F(15),
			drift: I(40),
			driftY: I(30)
		}),
		variants: {
			ether: {
				count: 18,
				sizeMin: 10,
				sizeRange: 30,
				spawn: () => ({
					left: F(100),
					top: F(100),
					delay: F(15),
					duration: 12 + F(18),
					drift: I(100),
					driftY: I(80)
				})
			},
			dream: {
				count: 12,
				sizeMin: 8,
				sizeRange: 20,
				spawn: () => ({
					left: 5 + F(90),
					top: 5 + F(85),
					delay: F(12),
					duration: 12 + F(16),
					drift: I(80),
					driftY: I(60)
				})
			},
			cool: {},
			neon: {}
		}
	},
	apocalypse_debris: {
		count: 50,
		sizeMin: 14,
		sizeRange: 18,
		spawn: () => ({
			left: F(100),
			top: F(100),
			delay: F(12),
			duration: 3 + F(6),
			drift: I(200),
			driftY: I(150),
			rotation: F(720) - 360
		}),
		images: [
			1,
			2,
			3
		].map((e) => `${L}/debris_apocalypse/debris_apocalypse_${e}.webp`)
	},
	glass_dust: {
		count: 25,
		sizeMin: 13,
		sizeRange: 14,
		spawn: () => ({
			left: F(100),
			top: F(100),
			delay: F(14),
			duration: 5 + F(9),
			drift: I(80),
			driftY: I(60)
		}),
		images: [
			1,
			2,
			3
		].map((e) => `${L}/glass_dust/glass_dust_${e}.webp`),
		motionSpawns: { fall: () => ({
			left: F(100),
			top: -8,
			delay: F(.7),
			duration: 1.8 + F(1.4),
			drift: I(75),
			rotation: (Math.random() < .5 ? -1 : 1) * (360 + F(540))
		}) }
	},
	void_shards: {
		count: 30,
		sizeMin: 28,
		sizeRange: 28,
		spawn: () => ({
			left: F(100),
			top: F(100),
			delay: F(16),
			duration: 6 + F(10),
			drift: I(120),
			driftY: I(100),
			rotation: F(720) - 360
		}),
		images: [
			1,
			2,
			3,
			4
		].map((e) => `${L}/void_shards/void_shard_${e}.webp`)
	},
	sand_grains: {
		count: 72,
		sizeMin: 1,
		sizeRange: 2,
		spawn: (e) => ({
			w: e * 3,
			h: e,
			left: -5,
			top: F(100),
			delay: F(5),
			duration: 1.2 + F(2.5),
			driftY: I(25)
		}),
		variants: { ground: {
			count: 80,
			sizeMin: 1,
			sizeRange: 1.2,
			spawn: (e) => ({
				w: e * 7,
				h: e,
				left: -5,
				top: 80 + F(16),
				delay: F(4),
				duration: .8 + F(1.6),
				driftY: I(10)
			})
		} }
	},
	confetti: {
		count: 55,
		variants: {
			pieces: { mode: "pieces" },
			ribbon: {
				mode: "streamers",
				count: 40
			}
		},
		images: Array.from({ length: 15 }, (e, t) => `${L}/confetti/confetti_${t + 1}.webp`)
	},
	ghosts: {
		count: 42,
		maxCount: 240,
		images: [
			1,
			2,
			3,
			4
		].map((e) => `${L}/ghosts/ghost_${e}.webp`)
	},
	feathers: {
		count: 14,
		sizeMin: 40,
		sizeRange: 38,
		spawn: () => ({
			left: F(100),
			top: -5,
			delay: F(22),
			duration: 14 + F(16),
			drift: I(160),
			rotation: F(360) - 180
		}),
		images: [...hi, ...gi],
		variants: {
			black: { images: hi },
			white: { images: gi }
		}
	},
	page_scraps: {
		count: 16,
		sizeMin: 36,
		sizeRange: 34,
		spawn: () => ({
			left: F(100),
			top: -5,
			delay: F(20),
			duration: 10 + F(14),
			drift: I(180),
			rotation: F(720) - 360
		}),
		images: [..._i, ...vi],
		variants: {
			pages: { images: _i },
			parchment: { images: vi }
		}
	},
	balloons: {
		count: 9,
		sizeMin: 50,
		sizeRange: 26,
		spawn: (e) => ({
			w: e,
			h: e * 1.25,
			left: F(100),
			bottom: -10,
			delay: F(18),
			duration: 16 + F(14),
			drift: I(120)
		}),
		images: [
			1,
			2,
			3,
			4,
			5,
			6
		].map((e) => `${L}/balloons/balloon_${e}.webp`)
	},
	meteors: {
		count: 8,
		sizeMin: 100,
		sizeRange: 110,
		spawn: (e) => ({
			h: e * .46,
			left: 18 + F(63),
			top: 13 + F(59),
			delay: F(4),
			duration: 3.8 + F(3.2)
		}),
		variants: { comets: {
			count: 5,
			sizeMin: 180,
			sizeRange: 122,
			spawn: (e) => ({
				h: e * .46,
				left: 18 + F(63),
				top: 13 + F(59),
				delay: F(5),
				duration: 5.8 + F(3.8)
			})
		} }
	}
}, R = (e, t = {}) => ({
	type: "radial",
	shape: "circle",
	stops: e,
	...t
}), wi = (e) => ({
	type: "linear",
	stops: [[0, e], [1, e]]
}), Ti = (e, t) => ({
	round: !1,
	unit: [2, 64],
	gradient: {
		type: "linear",
		stops: [[0, e], [1, t]]
	}
}), z = [[0, 0], [1, { drift: 1 }]], Ei = {
	x: z,
	y: [[0, 0], [1, { vh: 110 }]]
}, Di = {
	x: z,
	y: [[0, 0], [1, { vh: -110 }]]
}, Oi = {
	x: [[0, 0], [1, { vw: 115 }]],
	o: [
		[0, 0],
		[.08, .65],
		[.92, .35],
		[1, 0]
	]
}, ki = (...e) => e.map((e) => [e, { drift: e }]), Ai = (...e) => e.map((e) => [e, { driftY: e }]), ji = {
	particles: {
		sprite: {
			gradient: R([[0, "rgba(255,255,255,0.9)"], [1, "rgba(136,192,208,0.4)"]]),
			blur: .5
		},
		motion: {
			...Di,
			o: [
				[0, 0],
				[.1, .6],
				[.9, .3],
				[1, 0]
			]
		},
		variants: {
			cosmic: {
				wind: 0,
				sprite: {
					gradient: R([
						[0, "#fff2ff"],
						[.35, "#e4bbff"],
						[.68, "rgba(163,113,255,0.55)"],
						[1, "transparent"]
					]),
					glow: {
						blur: 3,
						color: "rgba(171,116,255,0.65)"
					}
				},
				motion: {
					x: [
						[0, 0],
						[.4, { drift: .3 }],
						[.6, { drift: .6 }],
						[1, { drift: 1 }]
					],
					y: [
						[0, 0],
						[.4, { driftY: .3 }],
						[.6, { driftY: .6 }],
						[1, { driftY: 1 }]
					],
					s: [
						[0, .5],
						[.2, .9],
						[.6, 1.1],
						[.8, .8],
						[1, .3]
					],
					o: [
						[0, 0],
						[.16, .85],
						[.38, .6],
						[.62, 1],
						[.86, .65],
						[1, 0]
					]
				}
			},
			settle: { motion: {
				...Ei,
				o: [
					[0, 0],
					[.12, .55],
					[.88, .3],
					[1, 0]
				]
			} },
			stars: {
				sprite: {
					gradient: R([
						[0, "#fff"],
						[.4, "rgba(190,215,255,0.7)"],
						[1, "transparent"]
					]),
					glow: {
						blur: 5,
						color: "rgba(200,220,255,0.9)"
					}
				},
				motion: {
					x: [
						[0, 0],
						[.2, { drift: .25 }],
						[.6, { drift: .6 }],
						[1, { drift: 1 }]
					],
					y: [
						[0, 0],
						[.2, { driftY: .25 }],
						[.6, { driftY: .6 }],
						[1, { driftY: 1 }]
					],
					s: [
						[0, .4],
						[.2, 1],
						[.6, 1.2],
						[1, .4]
					],
					o: [
						[0, 0],
						[.2, 1],
						[.4, .25],
						[.6, 1],
						[.8, .3],
						[1, 0]
					]
				}
			},
			motes: {
				wind: .4,
				sprite: {
					gradient: R([
						[0, "rgba(255,245,215,1)"],
						[.5, "rgba(255,228,170,0.75)"],
						[1, "transparent"]
					]),
					glow: {
						blur: 6,
						color: "rgba(255,225,160,0.8)"
					},
					blur: .3
				},
				motion: {
					x: ki(0, .3, .6, 1),
					y: Ai(0, .3, .6, 1),
					s: [
						[0, .7],
						[.5, 1.1],
						[1, .7]
					],
					o: [
						[0, 0],
						[.12, 1],
						[.25, .4],
						[.4, 1],
						[.55, .45],
						[.7, 1],
						[.85, .5],
						[1, 0]
					]
				}
			}
		}
	},
	snow: {
		sprite: {
			gradient: R([
				[0, "rgba(255,255,255,0.9)"],
				[.6, "rgba(200,220,255,0.4)"],
				[1, "transparent"]
			]),
			blur: .3
		},
		motion: {
			...Ei,
			o: [
				[0, 0],
				[.1, .8],
				[.9, .4],
				[1, 0]
			]
		},
		variants: {
			dust: {
				sprite: {
					gradient: R([
						[0, "#fff"],
						[.45, "rgba(200,230,255,0.6)"],
						[1, "transparent"]
					]),
					glow: {
						blur: 4,
						color: "rgba(210,235,255,0.9)"
					},
					blur: .3
				},
				motion: {
					...Ei,
					o: [
						[0, 0],
						[.1, .9],
						[.2, .2],
						[.32, 1],
						[.46, .25],
						[.6, .9],
						[.74, .2],
						[.88, .8],
						[1, 0]
					]
				}
			},
			flakes: {
				sprite: {
					gradient: R([
						[0, "rgba(255,255,255,0.85)"],
						[.55, "rgba(225,238,255,0.5)"],
						[1, "transparent"]
					]),
					blur: 1.2
				},
				motion: {
					x: [[0, 0], [1, { drift: 1 }]],
					sway: {
						amp: 22,
						cycles: 2
					},
					y: [
						[0, 0],
						[.25, { vh: 27 }],
						[.5, { vh: 55 }],
						[.75, { vh: 82 }],
						[1, { vh: 110 }]
					],
					o: [
						[0, 0],
						[.1, .85],
						[.9, .5],
						[1, 0]
					]
				}
			},
			blizzard: {
				wind: 1.6,
				windTilt: !0,
				sprite: {
					unit: [3, 14],
					gradient: R([
						[0, "rgba(255,255,255,0.95)"],
						[.6, "rgba(225,238,255,0.55)"],
						[1, "transparent"]
					], { shape: "ellipse" })
				},
				motion: {
					...Ei,
					o: [
						[0, 0],
						[.06, .8],
						[.94, .5],
						[1, 0]
					]
				}
			},
			crystals: { motion: {
				x: [[0, 0], [1, { drift: 1 }]],
				sway: {
					amp: 26,
					cycles: 1.5
				},
				y: [[0, 0], [1, { vh: 110 }]],
				r: [[0, 0], [1, { rot: 1 }]],
				o: [
					[0, 0],
					[.1, .9],
					[.9, .6],
					[1, 0]
				]
			} }
		}
	},
	rain: {
		windTilt: !0,
		sprite: Ti("rgba(180,200,255,0.6)", "rgba(150,180,240,0.2)"),
		motion: {
			...Ei,
			o: [
				[0, 0],
				[.05, .6],
				[.95, .3],
				[1, 0]
			]
		},
		variants: {
			drizzle: { sprite: Ti("rgba(200,220,255,0.6)", "rgba(170,195,245,0.18)") },
			downpour: { sprite: Ti("rgba(175,200,255,0.75)", "rgba(140,170,235,0.22)") },
			blood: { sprite: Ti("rgba(225,40,50,0.85)", "rgba(150,10,25,0.3)") }
		}
	},
	hail: {
		windTilt: !0,
		sprite: {
			round: !1,
			radius: 1.5,
			unit: [3, 24],
			gradient: {
				type: "linear",
				stops: [[0, "rgba(255,255,255,0.95)"], [1, "rgba(190,220,255,0.55)"]]
			}
		},
		motion: {
			...Ei,
			o: [
				[0, 0],
				[.04, .85],
				[.96, .6],
				[1, 0]
			]
		}
	},
	leaves: {
		solid: !0,
		wind: 1.5,
		motion: {
			x: [[0, 0], [1, { drift: 1 }]],
			sway: {
				amp: 38,
				cycles: 2.5
			},
			y: [[0, 0], [1, { vh: 112 }]],
			r: [[0, 0], [1, { rot: 1 }]],
			flip: {
				min: .4,
				cycles: 3
			},
			o: [
				[0, 0],
				[.06, .95],
				[.92, .85],
				[1, 0]
			]
		},
		variants: { gale: {
			wind: 1.8,
			motion: {
				x: [[0, 0], [1, { drift: 1 }]],
				sway: {
					amp: 60,
					cycles: 2
				},
				y: [
					[0, 0],
					[.3, {
						vh: 28,
						px: -30
					}],
					[.6, { vh: 60 }],
					[1, { vh: 112 }]
				],
				r: [[0, 0], [1, { rot: 1 }]],
				flip: {
					min: .4,
					cycles: 5
				},
				o: [
					[0, 0],
					[.05, .95],
					[.93, .85],
					[1, 0]
				]
			}
		} }
	},
	cards: {
		solid: !0,
		wind: 1.15,
		creature: {
			kind: "card",
			palettes: Fn
		},
		motion: {
			...Ei,
			y: [[0, 0], [1, { vh: 118 }]],
			r: [[0, 0], [1, { rot: 1 }]],
			sway: {
				amp: 45,
				cycles: 1.7
			},
			flight: {
				type: "card",
				turns: 2.4,
				sway: .19
			},
			o: [
				[0, 0],
				[.09, 1],
				[.92, .95],
				[1, 0]
			]
		}
	},
	clover: {
		solid: !0,
		wind: 1.4,
		motion: {
			x: [[0, 0], [1, { drift: 1 }]],
			y: [[0, 0], [1, { vh: 115 }]],
			sway: {
				amp: 30,
				cycles: 2
			},
			r: [[0, 0], [1, { rot: 1 }]],
			flip: {
				min: .55,
				cycles: 2
			},
			o: [
				[0, 0],
				[.07, .95],
				[.92, .9],
				[1, 0]
			]
		},
		variants: { magic: {
			wind: .8,
			motion: {
				x: [[0, 0], [1, { drift: 1 }]],
				y: [[0, 0], [1, { vh: -32 }]],
				sway: {
					amp: 23,
					cycles: 1.5
				},
				r: [[0, 0], [1, { rot: 1 }]],
				flip: {
					min: .72,
					cycles: 1.5
				},
				s: [
					[0, .8],
					[.45, 1],
					[1, .9]
				],
				o: [
					[0, 0],
					[.16, 1],
					[.44, .72],
					[.68, .98],
					[1, 0]
				]
			}
		} }
	},
	fluff: {
		wind: 1.3,
		motion: {
			x: [[0, 0], [1, { drift: 1 }]],
			sway: {
				amp: 26,
				cycles: 2
			},
			y: [
				[0, 0],
				[.5, {
					driftY: .5,
					vh: -8
				}],
				[1, {
					driftY: 1,
					vh: -16
				}]
			],
			r: [[0, 0], [1, { rot: 1 }]],
			s: [
				[0, .8],
				[.5, 1],
				[1, .85]
			],
			o: [
				[0, 0],
				[.15, .9],
				[.85, .8],
				[1, 0]
			]
		}
	},
	smoke: {
		depth: !1,
		sprite: { puff: {
			color: [
				114,
				106,
				99
			],
			alpha: .8,
			frequency: 1.55,
			threshold: .29,
			softness: .32,
			curl: .98,
			period: 3.2
		} },
		motion: {
			x: [[0, 0], [1, { drift: 1 }]],
			sway: {
				amp: 30,
				cycles: .5
			},
			y: [[0, 0], [1, { vh: -75 }]],
			r: [[0, 0], [1, { rot: 1 }]],
			s: [[0, .55], [1, 2.3]],
			o: [
				[0, 0],
				[.18, .55],
				[.6, .4],
				[1, 0]
			]
		},
		variants: { steam: {
			sprite: { puff: {
				color: [
					218,
					230,
					243
				],
				alpha: .62,
				frequency: 1.85,
				threshold: .37,
				softness: .3,
				curl: 1.22,
				period: 2.15
			} },
			motion: {
				x: [[0, 0], [1, { drift: 1 }]],
				sway: {
					amp: 20,
					cycles: .5
				},
				y: [[0, 0], [1, { vh: -85 }]],
				r: [[0, 0], [1, { rot: 1 }]],
				s: [
					[0, .55],
					[.55, 1.7],
					[1, 2.45]
				],
				o: [
					[0, 0],
					[.13, .62],
					[.4, .34],
					[.75, .12],
					[1, 0]
				]
			}
		} }
	},
	embers: {
		sprite: {
			gradient: R([
				[0, "rgba(255,200,50,1)"],
				[.5, "rgba(255,120,20,0.7)"],
				[.8, "rgba(200,50,0,0.3)"],
				[1, "transparent"]
			]),
			glow: {
				blur: 4,
				color: "rgba(255,150,30,0.8)"
			},
			blur: .5
		},
		motion: {
			x: z,
			flight: {
				type: "updraft",
				height: 75,
				range: 46,
				lift: .64,
				current: 17
			},
			s: [
				[0, 1],
				[.45, .76],
				[1, .3]
			],
			o: [
				[0, 0],
				[.08, .9],
				[.44, .65],
				[1, 0]
			]
		},
		variants: {
			bonfire: { motion: {
				x: z,
				flight: {
					type: "updraft",
					height: 75,
					range: 40,
					lift: .76,
					current: 26
				},
				s: [
					[0, 1],
					[.4, .78],
					[1, .3]
				],
				o: [
					[0, 0],
					[.08, 1],
					[.42, .7],
					[1, 0]
				]
			} },
			smolder: {
				sprite: {
					gradient: R([
						[0, "rgba(255,150,50,0.85)"],
						[.55, "rgba(200,70,10,0.5)"],
						[1, "transparent"]
					]),
					glow: {
						blur: 9,
						color: "rgba(255,110,20,0.5)"
					},
					blur: .8
				},
				motion: {
					x: z,
					flight: {
						type: "updraft",
						height: 53,
						range: 31,
						lift: .42,
						current: 11
					},
					s: [[0, 1], [1, .44]],
					o: [
						[0, 0],
						[.14, .72],
						[.55, .47],
						[1, 0]
					]
				}
			}
		}
	},
	sparks: {
		sprite: {
			gradient: R([
				[0, "rgb(255,220,150)"],
				[.5, "rgba(255,160,50,0.7)"],
				[1, "transparent"]
			]),
			glow: {
				blur: 4,
				color: "rgba(255,180,80,0.9)"
			},
			blur: .5
		},
		motion: {
			...Di,
			o: [
				[0, 0],
				[.05, 1],
				[.5, .6],
				[1, 0]
			]
		},
		variants: {
			fountain: { motion: {
				x: [
					[
						0,
						0,
						[
							.2,
							.7,
							.4,
							1
						]
					],
					[
						.4,
						{ drift: .6 },
						[
							.5,
							0,
							.8,
							.4
						]
					],
					[1, { drift: 1 }]
				],
				y: [
					[
						0,
						0,
						[
							.2,
							.7,
							.4,
							1
						]
					],
					[
						.4,
						{ rise: -1 },
						[
							.5,
							0,
							.8,
							.4
						]
					],
					[1, { vh: 12 }]
				],
				o: [
					[
						0,
						0,
						[
							.2,
							.7,
							.4,
							1
						]
					],
					[.06, 1],
					[
						.4,
						.9,
						[
							.5,
							0,
							.8,
							.4
						]
					],
					[1, 0]
				]
			} },
			falling: { motion: {
				x: [[
					0,
					0,
					[
						.4,
						0,
						.9,
						.6
					]
				], [1, { drift: 1 }]],
				y: [[
					0,
					0,
					[
						.4,
						0,
						.9,
						.6
					]
				], [1, { vh: 110 }]],
				o: [
					[
						0,
						0,
						[
							.4,
							0,
							.9,
							.6
						]
					],
					[.05, 1],
					[.6, .7],
					[1, 0]
				]
			} },
			electric: {
				sprite: {
					gradient: R([
						[0, "#fff"],
						[.45, "rgba(150,200,255,0.9)"],
						[1, "transparent"]
					]),
					glow: {
						blur: 6,
						color: "rgba(120,180,255,0.95)"
					},
					blur: .5
				},
				motion: {
					x: [
						[0, 0],
						[.2, { drift: .35 }],
						[.38, { drift: -.1 }],
						[.55, { drift: .55 }],
						[.75, { drift: .2 }],
						[1, { drift: 1 }]
					],
					y: [
						[0, 0],
						[.2, { vh: -22 }],
						[.38, { vh: -41 }],
						[.55, { vh: -62 }],
						[.75, { vh: -84 }],
						[1, { vh: -110 }]
					],
					o: [
						[0, 0],
						[.05, 1],
						[.38, .4],
						[.55, 1],
						[.75, .5],
						[1, 0]
					]
				}
			}
		}
	},
	fireflies: {
		wind: .12,
		sprite: {
			gradient: R([
				[0, "rgba(200,255,100,1)"],
				[.5, "rgba(150,220,50,0.5)"],
				[1, "transparent"]
			]),
			glow: {
				blur: 8,
				color: "rgba(180,255,80,0.8)"
			},
			blur: .5
		},
		motion: {
			flight: { type: "firefly" },
			o: [
				[0, 0],
				[.12, .94],
				[.87, .94],
				[1, 0]
			]
		},
		variants: {
			blue: { sprite: {
				gradient: R([
					[0, "rgba(170,235,255,1)"],
					[.5, "rgba(80,170,240,0.5)"],
					[1, "transparent"]
				]),
				glow: {
					blur: 8,
					color: "rgba(110,200,255,0.85)"
				},
				blur: .5
			} },
			amber: { sprite: {
				gradient: R([
					[0, "rgba(255,228,140,1)"],
					[.5, "rgba(255,170,50,0.5)"],
					[1, "transparent"]
				]),
				glow: {
					blur: 8,
					color: "rgba(255,190,70,0.85)"
				},
				blur: .5
			} }
		}
	},
	fish: {
		depth: !1,
		wind: 0,
		creature: {
			kind: "fish",
			palettes: [
				"koi_orange",
				"koi_white",
				"koi_gold"
			]
		},
		motion: {
			flight: {
				type: "swim",
				amp: 38,
				cycles: 2.4
			},
			o: [
				[0, 0],
				[.1, 1],
				[.9, 1],
				[1, 0]
			]
		},
		variants: {
			goldfish: { creature: {
				kind: "fish",
				palettes: ["goldfish"]
			} },
			minnows: {
				creature: {
					kind: "fish",
					palettes: ["minnow"]
				},
				motion: {
					flight: {
						type: "swim",
						amp: 22,
						cycles: 3.4
					},
					o: [
						[0, 0],
						[.1, .9],
						[.9, .9],
						[1, 0]
					]
				}
			},
			tropical: {
				creature: {
					kind: "fish",
					palettes: ["tropical"]
				},
				motion: {
					flight: {
						type: "swim",
						amp: 30,
						cycles: 2.8
					},
					o: [
						[0, 0],
						[.1, 1],
						[.9, 1],
						[1, 0]
					]
				}
			}
		}
	},
	midges: {
		depth: !1,
		wind: .05,
		creature: {
			kind: "insect",
			palettes: ["midge"]
		},
		motion: {
			flight: {
				type: "insect",
				swarm: !0,
				rx: 26,
				ry: 20,
				rate: 30
			},
			o: [
				[0, 0],
				[.05, .85],
				[.95, .85],
				[1, 0]
			]
		}
	},
	mosquitoes: {
		depth: !1,
		wind: .05,
		creature: {
			kind: "insect",
			palettes: ["mosquito"]
		},
		motion: {
			flight: {
				type: "insect",
				legs: 16,
				move: .7,
				rx: 150,
				ry: 100,
				rate: 26
			},
			o: [
				[0, 0],
				[.04, .95],
				[.96, .95],
				[1, 0]
			]
		}
	},
	flies: {
		depth: !1,
		wind: .05,
		creature: {
			kind: "insect",
			palettes: ["fly"]
		},
		motion: {
			flight: {
				type: "insect",
				legs: 26,
				move: .16,
				rx: 190,
				ry: 120,
				rate: 24
			},
			o: [
				[0, 0],
				[.04, 1],
				[.96, 1],
				[1, 0]
			]
		}
	},
	swords: {
		depth: !1,
		wind: 0,
		creature: {
			kind: "weapon",
			palettes: ["sword_steel", "sword_iron"]
		},
		motion: {
			flight: { type: "weapon" },
			o: [
				[0, 0],
				[.05, 1],
				[.95, 1],
				[1, 0]
			]
		},
		variants: {
			magic: { creature: {
				kind: "weapon",
				palettes: ["sword_magic"]
			} },
			legendary: { creature: {
				kind: "weapon",
				palettes: ["sword_legend"]
			} }
		}
	},
	arrows: {
		depth: !1,
		wind: 0,
		creature: {
			kind: "weapon",
			palettes: ["arrow_wood"]
		},
		motion: {
			flight: { type: "weapon" },
			o: [
				[0, 0],
				[.05, 1],
				[.95, 1],
				[1, 0]
			]
		},
		variants: {
			magic: { creature: {
				kind: "weapon",
				palettes: ["arrow_magic"]
			} },
			legendary: { creature: {
				kind: "weapon",
				palettes: ["arrow_golden"]
			} }
		}
	},
	spears: Ii(["spear_wood"], ["spear_magic"], ["spear_golden"]),
	daggers: Ii(["dagger_steel"], ["dagger_magic"], ["dagger_legend"]),
	axes: Ii(["axe_iron"], ["axe_magic"], ["axe_legend"]),
	divine_motes: {
		sprite: {
			gradient: R([
				[0, "rgba(255,255,220,1)"],
				[.4, "rgba(255,215,100,0.8)"],
				[.7, "rgba(255,180,60,0.3)"],
				[1, "transparent"]
			]),
			glow: [{
				blur: 8,
				color: "rgba(255,215,100,0.9)"
			}, {
				blur: 20,
				color: "rgba(255,180,60,0.4)"
			}],
			blur: .5
		},
		motion: {
			x: [
				[0, 0],
				[.15, { drift: .2 }],
				[1, { drift: 1 }]
			],
			y: [
				[0, 0],
				[.15, { vh: -15 }],
				[1, { vh: 110 }]
			],
			s: [
				[0, .5],
				[.15, 1],
				[1, .3]
			],
			o: [
				[0, 0],
				[.15, .9],
				[.85, .5],
				[1, 0]
			]
		},
		variants: {
			rise: { motion: {
				x: [
					[0, 0],
					[.15, { drift: .2 }],
					[1, { drift: 1 }]
				],
				y: [
					[0, 0],
					[.15, { vh: -15 }],
					[1, { vh: -110 }]
				],
				s: [
					[0, .5],
					[.15, 1],
					[1, .3]
				],
				o: [
					[0, 0],
					[.15, .9],
					[.85, .5],
					[1, 0]
				]
			} },
			twinkle: { motion: {
				x: [
					[0, 0],
					[.25, { drift: .3 }],
					[.65, { drift: .7 }],
					[1, { drift: 1 }]
				],
				y: [
					[0, 0],
					[.25, { driftY: .3 }],
					[.65, { driftY: .7 }],
					[1, { driftY: 1 }]
				],
				s: [
					[0, .3],
					[.25, 1.2],
					[.65, 1],
					[1, .3]
				],
				o: [
					[0, 0],
					[.25, 1],
					[.45, .3],
					[.65, .9],
					[1, 0]
				]
			} }
		}
	},
	bubbles: {
		wind: 0,
		sprite: {
			gradient: R([
				[0, "rgba(200,240,255,0.4)"],
				[.4, "rgba(100,200,255,0.15)"],
				[.7, "rgba(60,160,220,0.08)"],
				[1, "transparent"]
			], { at: [.3, .3] }),
			border: {
				width: 1,
				color: "rgba(150,220,255,0.15)"
			},
			blur: .5
		},
		motion: {
			x: z,
			y: [[
				0,
				0,
				[
					.35,
					.18,
					.64,
					.62
				]
			], [1, { vh: -110 }]],
			flight: {
				type: "bubble",
				wobble: 24
			},
			s: [[0, .8], [1, 1.1]],
			o: [
				[0, 0],
				[.1, .6],
				[.85, .3],
				[1, 0]
			]
		},
		variants: {
			abyss: {
				wind: 0,
				sprite: {
					gradient: R([
						[0, "rgba(80,230,255,0.6)"],
						[.3, "rgba(0,170,220,0.35)"],
						[.6, "rgba(0,90,140,0.15)"],
						[1, "transparent"]
					], { at: [.35, .35] }),
					border: {
						width: 1,
						color: "rgba(80,220,255,0.35)"
					},
					glow: {
						blur: 10,
						color: "rgba(0,180,220,0.35)"
					},
					blur: .5
				},
				motion: {
					x: [
						[0, 0],
						[.35, { drift: .2 }],
						[.55, { drift: .5 }],
						[.75, { drift: .7 }],
						[1, { drift: 1 }]
					],
					y: [
						[0, 0],
						[.35, { vh: -25 }],
						[.55, { vh: -50 }],
						[.75, { vh: -70 }],
						[1, { vh: -100 }]
					],
					flight: {
						type: "bubble",
						wobble: 32
					},
					s: [
						[0, .5],
						[.15, .7],
						[.55, 1],
						[1, .6]
					],
					o: [
						[0, 0],
						[.15, .75],
						[.35, .9],
						[.55, .8],
						[.75, .55],
						[1, 0]
					]
				}
			},
			champagne: { sprite: {
				gradient: R([
					[0, "rgba(255,245,200,0.55)"],
					[.45, "rgba(255,220,130,0.22)"],
					[.75, "rgba(255,200,90,0.08)"],
					[1, "transparent"]
				], { at: [.3, .3] }),
				border: {
					width: 1,
					color: "rgba(255,230,160,0.3)"
				},
				blur: .5
			} },
			boil: { motion: {
				x: [
					[0, 0],
					[.88, { drift: 1 }],
					[1, { drift: 1 }]
				],
				y: [
					[0, 0],
					[.88, { rise: -1 }],
					[1, {
						rise: -1,
						vh: -2
					}]
				],
				flight: {
					type: "bubble",
					wobble: 17
				},
				s: [
					[0, .7],
					[.88, 1],
					[1, 1.7]
				],
				o: [
					[0, 0],
					[.12, .65],
					[.88, .5],
					[1, 0]
				]
			} }
		}
	},
	eldritch_spores: {
		creature: {
			kind: "spore",
			palettes: ["iris", "bud"]
		},
		motion: {
			flight: { type: "spore" },
			s: [
				[0, .5],
				[.24, 1],
				[.8, 1],
				[1, .65]
			],
			o: [
				[0, 0],
				[.14, .95],
				[.82, .95],
				[1, 0]
			]
		}
	},
	bokeh: {
		sprite: Ri([
			[0, "rgba(255,225,160,0.7)"],
			[.45, "rgba(255,195,110,0.4)"],
			[.7, "rgba(255,170,80,0.12)"],
			[1, "transparent"]
		], "rgba(255,210,140,0.25)", "rgba(255,195,110,0.5)"),
		motion: {
			x: ki(0, 1),
			y: Ai(0, 1),
			s: [[0, .8], [1, 1.2]],
			o: [
				[0, 0],
				[.25, .85],
				[.75, .6],
				[1, 0]
			]
		},
		variants: {
			ether: {
				sprite: {
					gradient: R([
						[0, "rgba(200,220,255,0.75)"],
						[.3, "rgba(170,120,255,0.45)"],
						[.6, "rgba(110,220,220,0.2)"],
						[1, "transparent"]
					]),
					border: {
						width: 1,
						color: "rgba(200,220,255,0.2)"
					},
					glow: [{
						blur: 12,
						color: "rgba(170,120,255,0.5)"
					}, {
						blur: 24,
						color: "rgba(110,220,220,0.25)"
					}],
					stages: [
						0,
						.25,
						.5,
						.75,
						1
					].map((e) => ({
						u: e,
						blur: 1.5 + e,
						hue: 120 * e
					}))
				},
				motion: {
					x: ki(0, .2, .5, .8, 1),
					y: Ai(0, .2, .5, .8, 1),
					s: [
						[0, .5],
						[.2, .8],
						[.5, 1.2],
						[.8, .9],
						[1, .4]
					],
					o: [
						[0, 0],
						[.2, .85],
						[.5, 1],
						[.8, .7],
						[1, 0]
					]
				}
			},
			dream: {
				sprite: {
					gradient: R([
						[0, "rgba(225,195,255,0.85)"],
						[.4, "rgba(190,140,255,0.5)"],
						[.7, "rgba(150,100,220,0.18)"],
						[1, "transparent"]
					]),
					border: {
						width: 1,
						color: "rgba(220,190,255,0.3)"
					},
					glow: [{
						blur: 10,
						color: "rgba(190,140,255,0.6)"
					}, {
						blur: 22,
						color: "rgba(150,100,220,0.3)"
					}],
					blur: 1
				},
				motion: {
					x: ki(0, 1),
					y: Ai(0, 1),
					s: [[0, .6], [1, 1.3]],
					o: [
						[0, 0],
						[.3, .9],
						[.7, .75],
						[1, 0]
					]
				}
			},
			cool: { sprite: Ri([
				[0, "rgba(185,215,255,0.7)"],
				[.45, "rgba(120,165,240,0.4)"],
				[.7, "rgba(100,130,230,0.12)"],
				[1, "transparent"]
			], "rgba(170,200,255,0.28)", "rgba(120,165,240,0.5)") },
			neon: { sprite: { palette: [Ri([
				[0, "rgba(255,110,215,0.75)"],
				[.45, "rgba(230,40,180,0.42)"],
				[.7, "rgba(190,20,150,0.12)"],
				[1, "transparent"]
			], "rgba(255,130,220,0.3)", "rgba(240,50,190,0.55)"), Ri([
				[0, "rgba(110,245,255,0.75)"],
				[.45, "rgba(30,205,240,0.42)"],
				[.7, "rgba(20,150,220,0.12)"],
				[1, "transparent"]
			], "rgba(130,240,255,0.3)", "rgba(40,215,245,0.55)")] } }
		}
	},
	sand_grains: {
		sprite: {
			gradient: wi("rgba(210,155,70,0.8)"),
			round: !1,
			radius: 1,
			blur: .5
		},
		motion: {
			...Oi,
			flight: {
				type: "sandGust",
				shift: 10,
				lift: 2.1
			}
		},
		variants: { ground: { motion: {
			...Oi,
			flight: {
				type: "sandGust",
				shift: 8,
				lift: .6
			}
		} } }
	},
	ash: { motion: {
		x: z,
		flight: { type: "ash" },
		o: [
			[0, 0],
			[.1, .65],
			[.9, .45],
			[1, 0]
		]
	} },
	sakura: {
		solid: !0,
		motion: {
			x: z,
			r: [[0, 0], [1, { rot: .55 }]],
			flight: {
				type: "flutter",
				distance: 110,
				cycles: 2.1,
				span: 19,
				brake: .47,
				tilt: 21,
				edge: .43
			},
			s: [
				[0, .8],
				[.5, 1],
				[1, .6]
			],
			o: [
				[0, 0],
				[.1, .8],
				[.9, .5],
				[1, 0]
			]
		}
	},
	apocalypse_debris: { motion: {
		x: ki(0, .3, .6, 1),
		y: Ai(0, .3, .6, 1),
		r: [
			[0, 0],
			[.3, { rot: .3 }],
			[.6, { rot: .6 }],
			[1, { rot: 1 }]
		],
		s: [
			[0, 1],
			[.3, .9],
			[.6, .7],
			[1, .3]
		],
		o: [
			[0, 0],
			[.05, .8],
			[.6, .5],
			[1, 0]
		]
	} },
	glass_dust: { motion: {
		x: [
			[0, 0],
			[.5, { drift: .5 }],
			[1, { drift: 1 }]
		],
		y: [
			[0, 0],
			[.5, { driftY: 1 }],
			[1, { driftY: 2 }]
		],
		r: [
			[0, 0],
			[.5, 120],
			[1, 240]
		],
		s: [
			[0, 1],
			[.5, .7],
			[1, .3]
		],
		o: [
			[0, 0],
			[.08, .8],
			[.5, .5],
			[.9, .3],
			[1, 0]
		]
	} },
	void_shards: {
		wind: 0,
		motion: {
			x: ki(0, 1),
			y: Ai(0, 1),
			r: [[0, 0], [1, { rot: 1 }]],
			s: [
				[0, .3],
				[.15, .8],
				[1, .2]
			],
			o: [
				[0, 0],
				[.15, .6],
				[.4, .5],
				[.7, .35],
				[1, 0]
			]
		}
	},
	feathers: {
		solid: !0,
		motion: {
			x: z,
			r: [[0, { rot: .18 }], [1, { rot: .45 }]],
			flight: {
				type: "flutter",
				distance: 112,
				cycles: 2.4,
				span: 43,
				brake: .92,
				tilt: 38,
				edge: .21
			},
			o: [
				[0, 0],
				[.08, .9],
				[.5, .8],
				[.92, .5],
				[1, 0]
			]
		}
	},
	page_scraps: {
		solid: !0,
		motion: {
			x: z,
			r: [[0, 0], [1, { rot: .78 }]],
			flight: {
				type: "flutter",
				distance: 112,
				cycles: 2.9,
				span: 30,
				brake: .73,
				tilt: 28,
				edge: .12
			},
			s: [
				[0, .85],
				[.45, 1],
				[1, .7]
			],
			o: [
				[0, 0],
				[.1, .85],
				[.45, .65],
				[.8, .4],
				[1, 0]
			]
		}
	},
	balloons: {
		depth: !1,
		wind: .5,
		motion: {
			x: z,
			y: [[0, 0], [1, { vh: -115 }]],
			flight: {
				type: "balloon",
				span: 28,
				cycles: 1.5,
				tilt: 4
			},
			s: [
				[0, .85],
				[.3, .95],
				[.55, 1],
				[.8, 1.02],
				[1, 1]
			],
			o: [
				[0, 0],
				[.1, .95],
				[.55, .9],
				[.8, .65],
				[1, 0]
			]
		}
	},
	meteors: {
		depth: !1,
		wind: 0,
		meteor: "star",
		motion: zi(.53, .55, .91),
		variants: { comets: {
			meteor: "comet",
			motion: zi(Math.PI - .61, .48, 1.21)
		} }
	},
	confetti: {
		depth: !1,
		wind: .5,
		parts: {
			piece: { motion: {
				x: z,
				r: [[0, 0], [1, { rot: 1 }]],
				flight: {
					type: "flutter",
					distance: 112,
					cycles: 4.6,
					span: 15,
					brake: .39,
					tilt: 24,
					edge: .06
				},
				o: [
					[0, 0],
					[.1, .92],
					[.5, .75],
					[.9, .55],
					[1, 0]
				]
			} },
			streamer: {
				sprite: { palette: [
					"rgba(255,55,55,0.92)",
					"rgba(255,215,0,0.92)",
					"rgba(50,170,255,0.92)",
					"rgba(34,210,68,0.92)",
					"rgba(255,50,200,0.92)",
					"rgba(255,140,0,0.92)",
					"rgba(160,50,255,0.92)",
					"rgba(0,210,200,0.92)"
				].map((e) => ({
					gradient: wi(e),
					round: !1,
					radius: 2,
					blur: .5
				})) },
				motion: {
					x: z,
					r: [[0, 0], [1, { rot: .7 }]],
					flight: {
						type: "flutter",
						distance: 112,
						cycles: 3.8,
						span: 23,
						brake: .34,
						tilt: 36,
						edge: .29
					},
					o: [
						[0, 0],
						[.1, .85],
						[.6, .65],
						[.85, .4],
						[1, 0]
					]
				}
			}
		}
	}
}, Mi = {
	x: [
		[0, 0],
		[.35, { drift: .55 }],
		[1, { drift: 1 }]
	],
	y: [
		[0, 0],
		[.25, { vh: 15 }],
		[.5, { vh: 41 }],
		[.75, { vh: 76 }],
		[1, { vh: 120 }]
	],
	r: [[0, { rot: .15 }], [1, { rot: 1 }]],
	ry: [[0, 0], [1, { rot: 1.2 }]],
	o: [
		[0, 0],
		[.12, .9],
		[.9, .8],
		[1, 0]
	]
}, Ni = {
	sakura: {
		x: [
			[0, 0],
			[.5, { drift: .6 }],
			[1, { drift: 1 }]
		],
		y: [
			[0, 0],
			[.5, { vh: 55 }],
			[1, { vh: 110 }]
		],
		r: [
			[0, 0],
			[.5, { rot: .5 }],
			[1, { rot: 1 }]
		]
	},
	feathers: {
		x: [
			[0, 0],
			[.25, { drift: .3 }],
			[.5, { drift: -.15 }],
			[.75, { drift: .6 }],
			[1, { drift: 1 }]
		],
		y: [
			[0, 0],
			[.25, { vh: 22 }],
			[.5, { vh: 52 }],
			[.75, { vh: 82 }],
			[1, { vh: 112 }]
		],
		r: [
			[0, 0],
			[.25, { rot: .3 }],
			[.5, { rot: .55 }],
			[.75, { rot: .8 }],
			[1, { rot: 1 }]
		]
	},
	page_scraps: {
		x: [
			[0, 0],
			[.45, { drift: .45 }],
			[1, { drift: 1 }]
		],
		y: [
			[0, 0],
			[.45, { vh: 50 }],
			[1, { vh: 112 }]
		],
		r: [
			[0, 0],
			[.45, { rot: .5 }],
			[1, { rot: 1 }]
		]
	}
}, Pi = {
	piece: {
		x: [
			[0, 0],
			[.5, { drift: .5 }],
			[1, { drift: 1 }]
		],
		y: [
			[0, 0],
			[.5, { vh: 55 }],
			[1, { vh: 112 }]
		],
		r: [
			[0, 0],
			[.5, { rot: .5 }],
			[1, { rot: 1 }]
		],
		ry: [
			[0, 0],
			[.5, 180],
			[1, 360]
		]
	},
	streamer: {
		x: [
			[0, 0],
			[.3, { drift: .22 }],
			[.6, { drift: .6 }],
			[.85, { drift: .88 }],
			[1, { drift: 1 }]
		],
		y: [
			[0, 0],
			[.3, { vh: 28 }],
			[.6, { vh: 62 }],
			[.85, { vh: 90 }],
			[1, { vh: 112 }]
		],
		r: [
			[0, 0],
			[.3, { rot: .28 }],
			[.6, { rot: .65 }],
			[.85, { rot: .9 }],
			[1, { rot: 1 }]
		],
		sx: [
			[0, 1],
			[.3, .6],
			[.6, 1.2],
			[.85, .72],
			[1, .85]
		]
	}
};
function Fi(e, t) {
	let { flight: n, ...r } = e.motion;
	return {
		...e,
		motion: {
			...r,
			...t
		}
	};
}
function Ii(e, t, n) {
	let r = (e) => ({
		kind: "weapon",
		palettes: e
	});
	return {
		depth: !1,
		wind: 0,
		creature: r(e),
		motion: {
			flight: { type: "weapon" },
			o: [
				[0, 0],
				[.05, 1],
				[.95, 1],
				[1, 0]
			]
		},
		variants: {
			magic: { creature: r(t) },
			legendary: { creature: r(n) }
		}
	};
}
var Li = {
	fall: {
		turns: .6,
		tumble: .5,
		reach: 1.5,
		arc: 0
	},
	hover: {
		turns: .2,
		tumble: .15,
		reach: 0,
		arc: 0
	},
	volley: {
		turns: .9,
		tumble: .8,
		reach: 1.25,
		arc: 5
	}
};
function Ri(e, t, n) {
	return {
		gradient: R(e),
		border: {
			width: 1,
			color: t
		},
		glow: {
			blur: 14,
			color: n
		},
		blur: .5
	};
}
function zi(e, t, n) {
	return {
		flight: {
			type: "meteor",
			angle: e,
			reach: t,
			sweep: n
		},
		o: [[0, 1]]
	};
}
function Bi(e, t, n = "classic", r = "side", i) {
	let a = ji[e];
	if (!a) return null;
	let o = t && t !== "all" ? a.variants?.[t] : null, s = o ? {
		...a,
		...o
	} : a;
	if (s.creature?.kind === "weapon") {
		let { spin: e = !0, tumble: t = !1, angle: r = 0 } = i ?? {}, a = Object.hasOwn(Li, n) ? n : "fall", { turns: o, tumble: c, ...l } = Li[a], u = {
			...s.motion.flight,
			type: "weapon",
			mode: a,
			angle: r,
			spin: e ? o : 0,
			tumble: t ? c : 0,
			...l
		};
		return {
			...s,
			creature: {
				...s.creature,
				view: "side"
			},
			motion: {
				...s.motion,
				flight: u
			}
		};
	}
	if (s.creature) {
		let e = r !== "top";
		return {
			...s,
			creature: {
				...s.creature,
				view: e ? "side" : "top"
			},
			motion: {
				...s.motion,
				flight: {
					...s.motion.flight,
					side: e
				}
			}
		};
	}
	if (e === "glass_dust" && n === "fall") return {
		...s,
		motion: Mi
	};
	if (n === "flutter") return s;
	if (e === "confetti") {
		let e = Object.fromEntries(Object.entries(s.parts).map(([e, t]) => [e, Fi(t, Pi[e])]));
		return {
			...s,
			parts: e
		};
	}
	return Object.hasOwn(Ni, e) ? Fi(s, Ni[e]) : s;
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/canvas/particle-nameplates.ts
var Vi = ".vn-character-nameplate", Hi = `.vn-side, .vn-character, .vn-row, .vn-orbit-stage, ${Vi}`, Ui = /* @__PURE__ */ new Set([
	"transform",
	"translate",
	"rotate",
	"scale",
	"width",
	"max-width",
	"height",
	"max-height",
	"maxWidth",
	"maxHeight",
	"left",
	"right",
	"top",
	"bottom",
	"opacity"
]);
function Wi(e, t) {
	let n = e.getBoundingClientRect();
	if (!n.width || !n.height || Number(getComputedStyle(e).opacity) === 0) return null;
	if (!t) return n;
	let r = getComputedStyle(e, "::before"), i = n.width / e.offsetWidth, a = n.height / e.offsetHeight, o = (parseFloat(r.width) || 0) * i / 2, s = (parseFloat(r.height) || 0) * a / 2, c = n.left + n.width / 2, l = n.top + n.height / 2 + (parseFloat(r.getPropertyValue("--np-offset-y")) || 0) * a;
	return {
		left: Math.min(n.left, c - o),
		top: Math.min(n.top, l - s),
		right: Math.max(n.right, c + o),
		bottom: Math.max(n.bottom, l + s)
	};
}
function Gi(e, t) {
	let { left: n, top: r, width: i, height: a } = e.getBoundingClientRect();
	if (!i || !a || !t.length) return "";
	let o = t.map((e) => {
		let t = Math.floor((e.left - n) * 1e3 / i) - 1, o = Math.floor((e.top - r) * 1e3 / a) - 1, s = Math.ceil((e.right - n) * 1e3 / i) + 1, c = Math.ceil((e.bottom - r) * 1e3 / a) + 1;
		return `<rect x="${t}" y="${o}" width="${s - t}" height="${c - o}" fill="black"/>`;
	}).join(""), s = "<rect width=\"1000\" height=\"1000\" fill=\"white\"", c = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="none"><mask id="plates">${s}/>${o}</mask>${s} mask="url(#plates)"/></svg>`;
	return `url("data:image/svg+xml,${encodeURIComponent(c)}")`;
}
function Ki(e, t, n) {
	let r = [t, n].filter((e) => e !== void 0), i = new AbortController(), { signal: a } = i, o = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set(), c = null, l = [], u = (t) => t instanceof Element && (t === e || t.matches(Hi)), d = () => {
		c ??= requestAnimationFrame(f);
	};
	function f() {
		c = null;
		let i = e.classList.contains("vn-particles-fg") ? t : n, a = document.body.classList.contains("vn-nameplate-has-image"), u = i?.clientWidth ? l.map((e) => {
			let t = e.parentElement?.dataset.npFrame;
			return Wi(e, t ? t === "image" : a);
		}).filter((e) => e !== null) : [];
		for (let e of r) {
			let t = e === i ? Gi(e, u) : "";
			o.get(e) !== t && (o.set(e, t), e.style.maskImage = t);
		}
		for (let e of s) e.playState !== "running" && !e.pending && s.delete(e);
		i?.clientWidth && s.size && d();
	}
	function p(e) {
		for (let t of e.getAnimations()) (t instanceof CSSTransition ? Ui.has(t.transitionProperty) : t.effect instanceof KeyframeEffect && t.effect.getKeyframes().some((e) => Object.keys(e).some((e) => Ui.has(e)))) && s.add(t);
		d();
	}
	let m = new ResizeObserver(d);
	function h() {
		m.disconnect(), l = [...e.querySelectorAll(Vi)];
		for (let t of [
			...r,
			...l,
			...e.querySelectorAll(".vn-side")
		]) m.observe(t);
		d();
	}
	let g = new MutationObserver((e) => {
		e.some(({ type: e, target: t, addedNodes: n, removedNodes: r }) => e === "childList" && (u(t) || [...n, ...r].some((e) => u(e) || e instanceof Element && e.querySelector(Vi)))) ? h() : e.some(({ target: e }) => u(e) || e === document.body) && d();
	});
	g.observe(e, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		attributeFilter: [
			"class",
			"style",
			"data-np-frame"
		]
	}), g.observe(document.body, {
		attributes: !0,
		attributeFilter: ["class"]
	});
	for (let t of [
		"transitionrun",
		"animationstart",
		"transitionend",
		"animationend",
		"transitioncancel",
		"animationcancel"
	]) e.addEventListener(t, ({ target: e }) => {
		u(e) && p(e);
	}, { signal: a });
	h();
	for (let t of [e, ...e.querySelectorAll(Hi)]) p(t);
	return { disconnect() {
		i.abort(), g.disconnect(), m.disconnect(), c !== null && cancelAnimationFrame(c);
		for (let e of r) e.style.removeProperty("mask-image");
	} };
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/canvas/particle-canvas.ts
var qi = 12e6, Ji = (e) => new URL(e, document.baseURI).href, Yi = new URL(
	/* @vite-ignore */
	"./particle-worker.js",
	import.meta.url
);
function Xi(e) {
	let t = e.clientWidth * e.clientHeight, n = Math.min(window.devicePixelRatio || 1, 2), r = t ? Math.sqrt(qi / t) : n;
	return r >= n ? n : Math.max(.5, Math.floor(r * 4) / 4);
}
var Zi = class e {
	res;
	overlay;
	wind;
	wrap;
	gusts;
	parallax;
	scale;
	opacity;
	solidTexture;
	tempo;
	tintColor;
	tintStrength;
	layers;
	scene;
	counts;
	worker;
	renderer;
	pendingFreeze;
	stats;
	observers;
	retriedLocal;
	pixelRatioWatch;
	resTimer;
	freezeTime = 0;
	static instances = /* @__PURE__ */ new Set();
	static forceLocal = !1;
	constructor(t, n = null, r = {}) {
		this.res = Xi(t), this.overlay = r.overlay ?? null, this.wind = r.wind ?? 0, this.wrap = r.wrap !== !1, this.gusts = r.gusts !== !1, this.parallax = !!r.parallax, this.scale = r.scale ?? 1, this.opacity = r.opacity ?? 100, this.solidTexture = r.solidTexture ?? !1, this.tempo = r.tempo ?? 1, this.tintColor = r.tintColor ?? "#ffffff", this.tintStrength = r.tintStrength ?? 0, this.layers = { back: this.#t(t) }, n && (this.layers.front = this.#t(n)), this.scene = {
			kinds: {},
			ghost: null,
			items: []
		}, this.counts = {}, this.worker = null, this.renderer = null, this.pendingFreeze = null, this.stats = null, this.observers = [], e.instances.add(this);
	}
	get split() {
		return !!this.layers.front;
	}
	get mode() {
		return this.worker ? "worker" : "local";
	}
	setSpriteKind(e, t, n = t.images) {
		this.scene.kinds[e] ??= n?.length ? {
			...t,
			images: n.map(Ji)
		} : t;
	}
	addSprite(e, t, n = "back") {
		t.idx = this.#e(n), this.scene.items.push({
			t: "s",
			k: e,
			p: t,
			l: n
		});
	}
	#e(e) {
		return this.counts[e] = (this.counts[e] ?? 0) + 1, this.counts[e];
	}
	setGhosts(e, t, n) {
		this.scene.ghost = {
			images: e.map(Ji),
			variant: t,
			capacity: n
		};
	}
	resizeItems(e, t) {
		let { items: n } = this.scene;
		if (e === n.length) return;
		let r = Math.min(e, n.length);
		if (e < n.length) {
			n.length = e, this.counts = {};
			for (let { t: e, l: t } of n) e !== "v" && this.#e(t);
		} else for (let n = r; n < e; n++) t(n);
		this.#f({
			type: "items",
			from: r,
			added: n.slice(r)
		});
	}
	setWind(e, t = !0) {
		this.wind = e, this.gusts = t, this.#f({
			type: "wind",
			level: e,
			gusts: t
		});
	}
	setAppearance(e, t, n = this.tintColor, r = this.tintStrength, i = this.solidTexture) {
		if (this.solidTexture !== i && (this.solidTexture = i, this.#f({
			type: "solid-texture",
			enabled: i
		})), this.scale !== e && (this.scale = e, this.#f({
			type: "scale",
			scale: e
		})), this.opacity !== t) {
			this.opacity = t;
			for (let { canvas: e } of Object.values(this.layers)) e.style.opacity = String(t / 100);
		}
		(this.tintColor !== n || this.tintStrength !== r) && (this.tintColor = n, this.tintStrength = r, this.#f({
			type: "tint",
			color: n,
			strength: r
		}));
	}
	setTempo(e) {
		this.tempo !== e && (this.tempo = e, this.#f({
			type: "tempo",
			tempo: e
		}));
	}
	addVapor(e) {
		this.scene.items.push({
			t: "v",
			n: e,
			l: "back"
		});
	}
	addSoul(e, t, n = "back") {
		this.scene.items.push({
			t: "g",
			n: e,
			pos: this.#e(n),
			head: t,
			l: n
		});
	}
	start() {
		let t = !e.forceLocal && typeof Worker < "u" && typeof OffscreenCanvas < "u" && "transferControlToOffscreen" in HTMLCanvasElement.prototype, n = !1;
		if (t) try {
			this.#o(), n = !0;
		} catch (e) {
			console.warn("player-queue | particle worker unavailable, drawing on the main thread", e), this.#l();
		}
		n || this.#s(), this.#h();
	}
	#t(e) {
		let t = {
			container: e,
			canvas: document.createElement("canvas")
		};
		return t.canvas.className = "vn-particles-canvas", t.canvas.style.opacity = String(this.opacity / 100), e.appendChild(t.canvas), t;
	}
	#n() {
		return Object.fromEntries(Object.entries(this.layers).map(([e, t]) => [e, {
			W: t.container.clientWidth,
			H: t.container.clientHeight
		}]));
	}
	#r(e) {
		return {
			type: "init",
			scene: {
				...this.scene,
				items: this.scene.items.slice()
			},
			res: this.res,
			vh: window.innerHeight / 100,
			vw: window.innerWidth / 100,
			sizes: this.#n(),
			override: this.#a(),
			wind: this.wind,
			gusts: this.gusts,
			wrap: this.wrap,
			scale: this.scale,
			tempo: this.tempo,
			solidTexture: this.solidTexture,
			tintColor: this.tintColor,
			tintStrength: this.tintStrength,
			canvases: e
		};
	}
	#i() {
		let e = !1;
		try {
			e = !!game.settings.get("player-queue", "parallaxEnabled");
		} catch {}
		if (!this.parallax || !e) return;
		let t = 0, n = (e) => {
			let n = performance.now();
			n - t < 40 || (t = n, this.#f({
				type: "look",
				x: e.clientX / window.innerWidth * 2 - 1,
				y: e.clientY / window.innerHeight * 2 - 1
			}));
		};
		document.addEventListener("mousemove", n, { passive: !0 }), this.observers.push({ disconnect: () => document.removeEventListener("mousemove", n) });
	}
	#a() {
		return this.overlay?.classList.contains("vn-vfx-dream") ? 20 : 0;
	}
	#o() {
		let e = Object.fromEntries(Object.entries(this.layers).map(([e, t]) => [e, t.canvas.transferControlToOffscreen()])), t = this.worker = new Worker(Yi, { type: "module" });
		t.onmessage = (e) => {
			this.worker === t && this.#d(e.data);
		}, t.onerror = (e) => {
			this.worker === t && this.#u(e.message);
		}, t.postMessage(this.#r(e), Object.values(e));
	}
	#s() {
		let e = this.renderer = new In((t) => {
			this.renderer === e && this.#d(t);
		});
		e.handle(this.#r(Object.fromEntries(Object.entries(this.layers).map(([e, t]) => [e, t.canvas]))));
	}
	#c() {
		this.#l(), this.#s(), this.#g();
	}
	#l() {
		this.worker?.terminate(), this.worker = null, this.renderer?.handle({ type: "destroy" }), this.renderer = null;
		for (let e of Object.values(this.layers)) {
			let t = e.canvas;
			e.canvas = this.#t(e.container).canvas, t.remove();
		}
	}
	#u(e, t = !1) {
		this.worker ? (console.warn("player-queue | Pixi particle worker failed, drawing on the main thread", e), this.#c()) : t && !this.retriedLocal ? (this.retriedLocal = !0, this.#c()) : (console.error("player-queue | Pixi particles failed", e), this.destroy());
	}
	#d(e) {
		if (e.type === "frozen") this.pendingFreeze?.(), this.pendingFreeze = null;
		else if (e.type === "stats") this.stats = e;
		else if (e.type === "ready") for (let { canvas: t } of Object.values(this.layers)) t.dataset.backend = e.backend;
		else e.type === "render-failed" && this.#u(e.reason, e.contextLost);
	}
	#f(e) {
		this.worker ? this.worker.postMessage(e) : this.renderer?.handle(e);
	}
	#p() {
		clearTimeout(this.resTimer), this.resTimer = setTimeout(() => {
			let e = this.layers.back.container;
			if (!e.clientWidth) return;
			let t = Xi(e);
			t !== this.res && (this.res = t, this.#f({
				type: "res",
				res: t
			}));
		}, 300);
	}
	#m() {
		let e = () => {
			let t = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`), n = () => {
				this.#p(), e();
			};
			t.addEventListener("change", n, { once: !0 }), this.pixelRatioWatch = { disconnect: () => t.removeEventListener("change", n) };
		};
		e(), this.observers.push({ disconnect: () => this.pixelRatioWatch?.disconnect() });
	}
	#h() {
		for (let [e, t] of Object.entries(this.layers)) {
			let n = new ResizeObserver(() => {
				this.#f({
					type: "resize",
					layer: e,
					W: t.container.clientWidth,
					H: t.container.clientHeight,
					vh: window.innerHeight / 100,
					vw: window.innerWidth / 100
				}), e === "back" && this.#p();
			});
			n.observe(t.container), this.observers.push(n);
		}
		this.#m(), this.#i();
		let e = this.overlay;
		if (e) {
			let t = this.layers.front?.container, n = null, r = () => {
				t || e.classList.contains("vn-particles-fg") ? n ??= Ki(e, this.layers.back.container, t) : (n?.disconnect(), n = null);
			}, i = new MutationObserver(() => {
				this.#f({
					type: "override",
					seconds: this.#a()
				}), r();
			});
			i.observe(e, {
				attributes: !0,
				attributeFilter: ["class"]
			}), this.observers.push(i, { disconnect: () => n?.disconnect() }), r();
		}
	}
	freeze(e) {
		return new Promise((t) => {
			this.pendingFreeze = t, this.freezeTime = e, this.#g();
		});
	}
	#g() {
		this.pendingFreeze && this.#f({
			type: "freeze",
			ms: this.freezeTime
		});
	}
	static freezeAll(t) {
		return Promise.all([...e.instances].map((e) => e.freeze(t)));
	}
	destroy() {
		clearTimeout(this.resTimer);
		for (let e of this.observers) e.disconnect();
		this.observers = [], this.#f({ type: "destroy" }), this.worker?.terminate(), this.worker = null, this.renderer = null;
		for (let e of Object.values(this.layers)) e.canvas.remove();
		this.pendingFreeze?.(), this.pendingFreeze = null, e.instances.delete(this);
	}
}, Qi = {
	flat: 0,
	soft: .6,
	deep: 1
}, $i = .72, ea = (e) => Math.min(Math.max(e, 1), 30, xe());
function ta(e) {
	return {
		depth: e?.depth && Object.hasOwn(Qi, e.depth) ? e.depth : "flat",
		wind: _(e?.wind),
		gusts: e?.gusts !== !1,
		wrap: e?.wrap !== !1,
		scale: e?.scale,
		opacity: e?.opacity,
		tempo: e?.tempo,
		solidTexture: e?.solidTexture,
		tintColor: e?.tintColor,
		tintStrength: e?.tintStrength,
		effectSettings: e?.effectSettings
	};
}
function na(e) {
	return e <= .55 ? .5 + e / .55 * .5 : e <= .8 ? 1 - .45 * ((e - .55) / .25) : .55;
}
var ra = 1.2;
function ia(e, t = !1) {
	let n = Math.random() ** 2.4, r = (t) => 1 + e * (t - 1);
	return {
		d: n,
		size: r(.55 + 1.15 * n),
		speed: r(.6 + .85 * n),
		alpha: t ? 1 : r(na(n)),
		blur: e * (t ? n > $i ? ra : 0 : n < .25 ? .6 : n > $i ? 3 : 0),
		near: n > $i
	};
}
var aa = class {
	_type;
	_engine;
	_resizePool;
	constructor() {
		this._type = "none", this._engine = null, this._resizePool = null;
	}
	fill(e, t, n = 1, r = null, i = null) {
		if (this.clear(), this._type = ft(t), this._type === "none") return;
		let a = ta(i), [o, s] = this._type.split(":");
		if (o === "ghosts") {
			this._configureGhosts(e, r, s, a), this._startPool(n);
			return;
		}
		let c = ct(this._type, a.effectSettings), l = c?.view ?? "side";
		c && ({type: o, variant: s} = c);
		let u = Ci[o], d = Lt(this._type, a.effectSettings), f = Bi(o, s, d, l, c);
		if (!u || !f) return;
		if (o === "cards" && s === "custom") {
			let e = dt(a.effectSettings?.cards?.deck);
			e && (f = {
				...f,
				...e
			});
		}
		let p = s && s !== "all" ? u.variants?.[s] : null, m = {
			...u,
			...p
		};
		m.spawn = m.viewSpawns?.[l] ?? m.motionSpawns?.[d] ?? m.spawn, typeof m.images == "function" && (m.images = m.images(kt(this._type, a.effectSettings))), this._configureSprites(o, s, f, {
			...m,
			images: m.images
		}, e, r, a), this._startPool(n);
	}
	setIntensity(e) {
		this._resizePool?.(ea(e), !0);
	}
	setWind(e, t = !0) {
		let n = ta({
			wind: e,
			gusts: t
		});
		this._engine?.setWind(n.wind, n.gusts);
	}
	setAppearance(e, t, n, r, i) {
		this._engine?.setAppearance(e, t, n, r, i);
	}
	setTempo(e) {
		this._engine?.setTempo(e);
	}
	clear() {
		this._engine?.destroy(), this._engine = null, this._resizePool = null, this._type = "none";
	}
	get type() {
		return this._type;
	}
	_startPool(e) {
		this._resizePool(ea(e), !1), this._engine.start();
	}
	_newEngine(e, t, n) {
		let r = e.closest("#vn-scene-overlay");
		return this._engine = new Zi(e, t, {
			overlay: r,
			wind: n.wind,
			gusts: n.gusts,
			wrap: n.wrap,
			parallax: n.depth !== "flat",
			scale: n.scale,
			opacity: n.opacity,
			tempo: n.tempo,
			solidTexture: n.solidTexture,
			tintColor: n.tintColor,
			tintStrength: n.tintStrength
		});
	}
	_configureSprites(e, t, n, r, i, a, o) {
		let s = this._newEngine(i, a, o), c = `${e}:${t ?? "all"}`, l = r.images, u = n.depth === !1 ? 0 : Qi[o.depth], d = n.wind ?? 1;
		if (n.parts) for (let [e, t] of Object.entries(n.parts)) r.mode && r.mode !== `${e}s` || s.setSpriteKind(`${c}:${e}`, t, e === "streamer" ? null : l);
		else s.setSpriteKind(c, n, l);
		let f = (t) => {
			let i = u ? ia(u, n.solid) : null, a, o = c;
			if (e === "rain" || e === "hail") {
				let e = this._rainParams(r, i);
				a = {
					w: e.width,
					h: e.height,
					left: e.left,
					top: -5,
					delay: e.delay,
					duration: e.duration,
					drift: e.dx,
					rot: e.tilt
				};
			} else if (e === "confetti") {
				let e = this._confettiParams(r);
				o = `${c}:${e.streamer ? "streamer" : "piece"}`, a = {
					w: e.w,
					h: e.h,
					left: e.left,
					top: -5,
					delay: e.delay,
					duration: e.duration,
					drift: e.drift,
					rotation: e.rotation,
					img: e.img
				};
			} else {
				let e = (r.sizeMin + Math.random() * r.sizeRange) * (i?.size ?? 1);
				a = {
					w: e,
					h: e,
					...r.spawn(e)
				}, i && a.duration && (a.duration /= i.speed), l?.length ? a.img = Math.floor(Math.random() * l.length) : n.creature && (a.img = Math.floor(Math.random() * n.creature.palettes.length));
			}
			let f = i ? .5 + (i.d - .5) * u : .5;
			a.wk = d * (.6 + .9 * f);
			let p = Math.random(), m = Math.random();
			i && Object.assign(a, {
				alpha: i.alpha,
				xb: i.blur,
				dd: i.d,
				pd: i.d * u
			});
			let h = s.split ? i ? i.near ? "front" : "back" : Math.random() < .5 ? "front" : "back" : "back";
			t && (a.startPhase = Math.random()), s.addSprite(o, Object.assign(a, {
				ph: p,
				ph2: m
			}), h);
		};
		this._resizePool = (e, t) => s.resizeItems(Math.round((r.count || 80) * e), () => f(t));
	}
	_configureGhosts(e, t, n, r) {
		let i = Ci.ghosts, a = this._newEngine(e, t, {
			...r,
			depth: "flat",
			wind: 0,
			gusts: !0
		}), o = i.count * 2, s = i.images;
		if (!Array.isArray(s) || i.maxCount == null) throw Error("Invalid ghost configuration");
		let c = i.maxCount;
		a.setGhosts(s, n ?? "all", c);
		for (let e = 0; e < 8; e++) a.addVapor(e);
		let l = (e) => {
			let t = Math.floor(Math.random() * s.length), r = a.split && Math.random() < (n === "vortex_center" ? .28 : .5) ? "front" : "back";
			a.addSoul(e - 8, t, r);
		};
		this._resizePool = (e) => {
			let t = Math.round(e <= 2 ? i.count * e : Math.min(c, o + (c - o) * (e - 2) / 18));
			a.resizeItems(8 + t, l);
		};
	}
	_rainParams(e, t = null) {
		let { width: n, height: r, duration: i, drift: a, skew: o } = e.drop, s = ([e, t]) => e + Math.random() * (t - e), c = s(a);
		return {
			dx: c,
			tilt: -Math.atan2(c, window.innerHeight * 1.1) * 180 / Math.PI,
			width: s(n) * (t?.size ?? 1),
			height: s(r) * (t?.size ?? 1),
			left: o ? F(125) - 20 : F(100),
			delay: F(5),
			duration: s(i) / (t?.speed ?? 1)
		};
	}
	_confettiParams(e) {
		let t = e.mode ? e.mode === "streamers" : Math.random() < .25, n = e.images;
		if (t) return {
			streamer: t,
			w: 1.5 + Math.random() * 2,
			h: 10 + Math.random() * 20,
			left: F(100),
			delay: F(20),
			duration: 5 + F(7),
			drift: I(140),
			rotation: I(300)
		};
		let r = 12 + Math.random() * 9, i = {
			streamer: t,
			w: r,
			h: r,
			left: F(100),
			delay: F(20),
			duration: 5 + F(9),
			drift: I(100),
			rotation: F(720) - 360
		};
		return n?.length && (i.img = Math.floor(Math.random() * n.length)), i;
	}
};
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/storm-bolt.ts
function oa(e, t, n, r, i) {
	if (r === 0) return [t];
	let a = {
		x: (e.x + t.x) / 2 + (i() - .5) * n,
		y: (e.y + t.y) / 2
	};
	return [...oa(e, a, n * .55, r - 1, i), ...oa(a, t, n * .55, r - 1, i)];
}
function sa(e, t, n, r) {
	let i = t[0], a = t.at(-1), o = new Path2D();
	o.moveTo(i.x, i.y);
	for (let e of t.slice(1)) o.lineTo(e.x, e.y);
	e.strokeStyle = r ? "rgba(126, 158, 255, 0.8)" : "rgba(135, 178, 255, 0.45)", e.lineWidth = n * 2.4, e.shadowColor = "#668fff", e.shadowBlur = r ? 14 : 6, e.stroke(o), e.shadowBlur = 0;
	let s = e.createLinearGradient(i.x, i.y, a.x, a.y);
	s.addColorStop(0, "#ffffff"), s.addColorStop(r ? .6 : .25, "#ecf6ff"), s.addColorStop(1, "rgba(199, 222, 255, 0.18)"), e.strokeStyle = s, e.lineWidth = n, e.stroke(o);
}
function ca(e, t, n) {
	let { clientWidth: r, clientHeight: i } = e;
	if (!r || !i) return null;
	let a = Bn(String(t)), o = Math.min(r * .5, i * .52) * n, s = i * On(.47, .68, a()) * n, c = r * On(.16, .84, a()), l = document.createElement("canvas");
	l.className = "vn-storm-bolt", l.setAttribute("aria-hidden", "true"), Object.assign(l.style, {
		left: `${c - o / 2}px`,
		top: "0",
		width: `${o}px`,
		height: `${s}px`
	});
	let u = Math.min(devicePixelRatio, 2);
	l.width = Math.ceil(o * u), l.height = Math.ceil(s * u);
	let d = l.getContext("2d");
	if (!d) return null;
	d.scale(u, u), d.lineJoin = "round", d.lineCap = "round";
	let f = {
		x: o / 2,
		y: 0
	}, p = [f, ...oa(f, {
		x: o * On(.28, .72, a()),
		y: s * .89
	}, o * .38, 4, a)], m = 2 + Math.floor(a() * 3), h = a() < .5 ? -1 : 1;
	for (let e = 0; e < 3; e++) {
		let t = p[m + e * 3];
		sa(d, [t, ...oa(t, {
			x: o * ((e === 1 ? -h : h) < 0 ? On(.09, .2, a()) : On(.8, .91, a())),
			y: t.y + s * On(.14, .32, a())
		}, o * .2, 3, a)], 1.15 * n, !1);
	}
	return sa(d, p, 2.7 * n, !0), l;
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/timed-effect.ts
var la = class {
	_timers;
	constructor() {
		this._timers = /* @__PURE__ */ new Map();
	}
	timeout(e, t) {
		let n = setTimeout(() => {
			this._timers.delete(n), e();
		}, t);
		return this._timers.set(n, clearTimeout), n;
	}
	interval(e, t) {
		let n = setInterval(e, t);
		return this._timers.set(n, clearInterval), n;
	}
	clear(e) {
		this._timers.get(e)?.(e), this._timers.delete(e);
	}
	stop() {
		for (let e of this._timers.keys()) this.clear(e);
	}
}, { stormLightning: ua, stormFlashRate: da, stormBoltSize: fa } = D, pa = class extends la {
	overlay;
	_stormLightning;
	_stormFlashRate;
	_stormBoltSize;
	start(e, t, n = "all", r) {
		switch (this.overlay = e, this.setSettings(r), t) {
			case "storm":
				this._startLightning(e, n, n === "all");
				break;
			case "vhs":
				this._startGlitch(e, n === "chewed");
				break;
			case "eldritch":
			case "hologram":
				this._startGlitch(e, !1);
				break;
			case "corruption":
				this._startGlitch(e, !0);
				break;
			case "apocalypse":
				this._startLightning(e), this._startGlitch(e, !1);
				break;
			case "cosmic_horror":
				n === "eye" && this._startCosmicPulse(e);
				break;
			case "abyss":
				this._startAbyssPressure(e);
				break;
			case "ghosts": this._startGhostHaunt(e);
		}
	}
	setSettings({ stormLightning: e = ua.initial, stormFlashRate: t = da.initial, stormBoltSize: n = fa.initial } = {}) {
		this._stormLightning && !e && this.overlay?.querySelector(".vn-storm-bolt")?.remove(), this._stormLightning = e, this._stormFlashRate = t / 100, this._stormBoltSize = n / 100;
	}
	stop() {
		super.stop();
		let e = this.overlay;
		if (this.overlay = null, !e) return;
		e.classList.remove("vn-glitch-active", "vn-gravity-wave", "vn-pressure-wave"), e.querySelector(".vn-fx-tint")?.style.removeProperty("opacity");
		let t = e.querySelector(".vn-fx-flash");
		t?.classList.remove("vn-ghost-presence", "vn-lightning-active", "vn-biolum-flash"), t?.querySelector(".vn-storm-bolt")?.remove();
		for (let e of [
			"--bolt-x",
			"--bolt-y",
			"--ghost-x",
			"--ghost-y",
			"--biolum-x",
			"--biolum-y",
			"--biolum-hue"
		]) t?.style.removeProperty(e);
	}
	_startLightning(e, t = "all", n = !1) {
		let r = e.querySelector(".vn-fx-flash");
		if (!r) return;
		if (t === "distant") {
			this.interval(() => {
				if (Math.random() >= .4) return;
				let e = Math.round(8 + Math.random() * 84), t = Math.round(6 + Math.random() * 22);
				r.style.setProperty("--bolt-x", `${e}%`), r.style.setProperty("--bolt-y", `${t}%`), this.#e(r, 1e3);
			}, 3500);
			return;
		}
		let i = t === "gale" ? .18 : .3, a = () => n ? this._stormFlashRate : 1;
		this.interval(() => {
			let e = Math.random();
			if (e >= i * a()) return;
			let t, o = this._stormBoltSize, s = n ? () => t ??= ca(r, e, o) : null;
			this.#e(r, 150, s), this.timeout(() => {
				a() > 0 && Math.random() < .5 && this.#e(r, 100, s);
			}, 300);
		}, 3e3);
	}
	#e(e, t, n) {
		let r = n && this._stormLightning ? n() : null;
		r && e.append(r), e.classList.add("vn-lightning-active"), this.timeout(() => {
			e.classList.remove("vn-lightning-active"), r?.remove();
		}, t);
	}
	_startGlitch(e, t) {
		let n = t ? 2e3 : 5e3, r = t ? .5 : .2, i = t ? 400 : 200;
		this.interval(() => {
			Math.random() >= r || (e.classList.add("vn-glitch-active"), this.timeout(() => e.classList.remove("vn-glitch-active"), 100 + Math.random() * i));
		}, n);
	}
	_startCosmicPulse(e) {
		let t = 0, n = e.querySelector(".vn-fx-tint");
		this.interval(() => {
			n && (t += .08, n.style.opacity = (.6 + Math.sin(t) * .2).toFixed(3));
		}, 1500), this.interval(() => {
			Math.random() >= .4 || (e.classList.add("vn-gravity-wave"), this.timeout(() => e.classList.remove("vn-gravity-wave"), 3e3));
		}, 1e4);
	}
	_startGhostHaunt(e) {
		let t = e.querySelector(".vn-fx-flash");
		if (!t) return;
		let n = () => {
			this.timeout(() => {
				if (!t.classList.contains("vn-ghost-presence")) {
					let e = 12 + Math.random() * 76, n = 8 + Math.random() * 62;
					t.style.setProperty("--ghost-x", `${e.toFixed(1)}%`), t.style.setProperty("--ghost-y", `${n.toFixed(1)}%`), t.classList.add("vn-ghost-presence"), this.timeout(() => t.classList.remove("vn-ghost-presence"), 8500);
				}
				n();
			}, 7e3 + Math.random() * 9e3);
		};
		n();
	}
	_startAbyssPressure(e) {
		let t = e.querySelector(".vn-fx-flash"), n = () => {
			this.timeout(() => {
				e.classList.add("vn-pressure-wave"), this.timeout(() => e.classList.remove("vn-pressure-wave"), 2500), n();
			}, 6e3 + Math.random() * 4e3);
		};
		n();
		let r = () => {
			this.timeout(() => {
				if (Math.random() < .4 && t) {
					let e = 15 + Math.random() * 70, n = 20 + Math.random() * 60;
					t.style.setProperty("--biolum-x", `${e}%`), t.style.setProperty("--biolum-y", `${n}%`), t.style.setProperty("--biolum-hue", `${160 + Math.random() * 40}`), t.classList.add("vn-biolum-flash"), this.timeout(() => t.classList.remove("vn-biolum-flash"), 2e3 + Math.random() * 1500);
				}
				r();
			}, 5e3 + Math.random() * 3e3);
		};
		r();
	}
}, ma = .08;
function ha(e, t, n) {
	let r = e.clientWidth, i = e.clientHeight, a = -t.offsetLeft, o = -t.offsetTop, s = Math.min(20, Math.max(5, Math.round(r / (n ? 190 : 150)))), c = r / s, l = n ? Math.ceil(i / c) : Math.max(3, Math.floor(i / c));
	return {
		cols: s,
		rows: l,
		size: c,
		ox: a,
		top: n ? o : o + (i - l * c) / 2,
		width: t.clientWidth,
		height: t.clientHeight
	};
}
function ga() {
	return 60 + Math.random() * 100;
}
function _a(e, t) {
	return e * .45 + t * .7 - 10;
}
function va({ cols: e, rows: t }, n) {
	let r = [];
	if (n) for (let n = 0; n < t; n++) for (let t = 0; t < e; t++) r.push([t, n]);
	else {
		let n = Math.max(4, Math.round(e * t * .16)), i = /* @__PURE__ */ new Set(), a = [
			[0, 0],
			[1, 0],
			[-1, 0],
			[0, 1],
			[0, -1]
		];
		for (let o = 0; i.size < n && o < n * 40; o++) {
			let n = Math.floor(Math.random() * e), o = Math.floor(Math.random() * t);
			a.some(([e, t]) => i.has(`${n + e},${o + t}`)) || (i.add(`${n},${o}`), r.push([n, o]));
		}
	}
	return r.map(([e, t]) => {
		let r = ga(), i = n ? 10 : 9 + Math.random() * 8;
		return {
			col: e,
			row: t,
			push: r,
			duration: i,
			delay: n ? _a(e, t) : -Math.random() * i
		};
	});
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/cubes/cubes-pixi.ts
var ya = class {
	effect;
	start(e, t) {
		let n = t === "full", r = .5, i = .5, a = .5, o = .5, s;
		this.effect = new E({
			load: async () => (await import("./cubes-pixi-mesh-DEr5MxfO.js")).CubesPixiMesh,
			canvasClass: "vn-cb-pixi",
			composeBackground: !0,
			measure: (e, t) => ha(e, t, n),
			prepare: (e) => va(e, n),
			animate: (e, t, n) => {
				t !== s && (r += (a - r) * ma, i += (o - i) * ma, s = t), e.render((t - n) / 1e3, r, i);
			}
		}), document.addEventListener("mousemove", (e) => {
			a = .5 + (e.clientX / window.innerWidth - .5) * 30 / 100, o = .5 + (e.clientY / window.innerHeight - .5) * 30 / 100;
		}, {
			passive: !0,
			signal: this.effect.signal
		}), this.effect.start(e);
	}
	stop() {
		this.effect?.stop();
	}
}, ba = class extends E {
	constructor() {
		super({
			load: async () => (await import("./kaleidoscope-pixi-mesh-De6abaZA.js")).KaleidoscopePixiMesh,
			canvasClass: "vn-kd-pixi"
		});
	}
}, xa = 1.35, Sa = class {
	lifetime;
	elapsed;
	floating = !1;
	motion;
	frame;
	size;
	surface;
	start(e, t, n, r) {
		this.lifetime = new AbortController(), this.elapsed = O(e), this.floating = t === "shards", this.setSettings(r), this.motion = matchMedia("(prefers-reduced-motion: reduce)"), this.motion.addEventListener("change", () => this.#t(), { signal: this.lifetime.signal }), this.#e(e, this.lifetime.signal);
	}
	setSettings({ glassCrackSize: e = D.glassCrackSize.initial } = {}) {
		this.floating || e === this.size || (this.size = e, this.#t());
	}
	async #e(e, t) {
		let n;
		try {
			if (this.floating) {
				let { GlassShardsSurface: e } = await import("./glass-shards-pixi-DcOIZUgy.js");
				n = new e();
			} else {
				let { GlassCrackSurface: e } = await import("./glass-pixi-mesh-B-7D-BlQ.js");
				n = new e();
			}
			if (t.aborted || !await n.mount(e, "vn-glass-pixi", t, () => {
				t.aborted || console.error("VN: Pixi glass WebGL context lost"), this.stop();
			}, 4096)) return;
			this.surface = n, this.#n(performance.now());
		} catch (e) {
			t.aborted || console.error("VN: Pixi glass failed to start", e);
		} finally {
			n && n !== this.surface && n.destroy();
		}
	}
	#t() {
		this.surface && this.frame == null && (this.frame = requestAnimationFrame(this.#n));
	}
	#n = (e) => {
		if (this.surface) {
			this.frame = null;
			try {
				let t = this.motion.matches, n = this.elapsed(e);
				this.surface.setAppearance(this.size, t), this.surface.draw(t ? xa : this.floating ? n : Math.min(n, xa)), !t && (this.floating || n < xa) && this.#t();
			} catch (e) {
				console.error("VN: Pixi glass failed to draw", e), this.stop();
			}
		}
	};
	stop() {
		this.lifetime?.abort(), this.frame != null && cancelAnimationFrame(this.frame), this.frame = null, this.surface?.destroy(), this.surface = null;
	}
}, Ca = class extends E {
	elapsed;
	shardSize;
	constructor() {
		let e = matchMedia("(prefers-reduced-motion: reduce)");
		super({
			load: async () => (await import("./glass-shards-pixi-DcOIZUgy.js")).GlassBackgroundMesh,
			canvasClass: "vn-glass-bg-pixi",
			animate: (t, n) => t.render(e.matches ? xa : this.elapsed(n), e.matches, this.shardSize),
			continuous: !e.matches
		}), e.addEventListener("change", () => {
			this.continuous = !e.matches, this.drawFor(50);
		}, { signal: this.signal });
	}
	start(e, t, n, r) {
		this.elapsed = O(e), this.setSettings(r), super.start(e);
	}
	setSettings({ glassShardSize: e = D.glassShardSize.initial } = {}) {
		this.shardSize !== e && (this.shardSize = e, this.drawFor(50));
	}
}, wa = 1330;
function Ta(e, t, n, r) {
	let i = Array.from({ length: 2 + Math.floor(Math.random() * 2) }, () => (.08 + Math.random() * .84) * e), a = Math.max(4, Math.round((18 + Math.floor(Math.random() * 10)) * r));
	return Array.from({ length: a }, (e, r) => {
		let a = Math.random() < .55, o = a ? 2 + Math.random() * 3 : 5 + Math.random() * 9, s = i[r % i.length] + (Math.random() + Math.random() - 1) * 90, c;
		if (!a) {
			let e = 5 + Math.floor(Math.random() * 3);
			c = Array.from({ length: e }, (t, n) => {
				let r = (n / e + (Math.random() - .5) * .3 / e) * Math.PI * 2, i = 32 + Math.random() * 18;
				return [Math.round(50 + Math.cos(r) * i), Math.round(50 + Math.sin(r) * i)];
			});
		}
		let l = t * (.6 + Math.random() * .5), u = 650 * Math.sqrt(l / 400) * (a ? 1.35 : 1), d = Math.random() ** 1.6 * Math.max(0, n - 500), f = (Math.random() - .5) * (a ? 0 : 720), p = (Math.random() - .5) * 50;
		return {
			x: s,
			size: o,
			dust: a,
			points: c,
			fall: l,
			fallMs: u,
			delay: d,
			spin: f,
			drift: p
		};
	});
}
function Ea({ dust: e, points: t }) {
	let n = document.createElement("canvas");
	n.width = n.height = 64;
	let r = n.getContext("2d");
	if (r.beginPath(), e) r.filter = "blur(1.5px)", r.fillStyle = "rgba(190, 168, 135, 0.85)", r.arc(32, 32, 26, 0, 2 * Math.PI);
	else {
		let e = r.createRadialGradient(22, 19, 0, 22, 19, 61);
		e.addColorStop(0, "#b09c80"), e.addColorStop(.55, "#76644e"), e.addColorStop(1, "#463a2c"), r.fillStyle = e, t.forEach(([e, t], n) => r[n ? "lineTo" : "moveTo"](e * .64, t * .64)), r.closePath();
	}
	return r.fill(), n;
}
var Da = [
	.55,
	.085,
	.68,
	.53
], Oa = class extends la {
	overlay;
	lifetime;
	debris = [];
	frame = 0;
	surface;
	start(e, t = "all") {
		this.overlay = e, this.lifetime = new AbortController(), this.debris = [], this.#e(e, t, this.lifetime.signal);
	}
	async #e(e, t, n) {
		let r;
		try {
			let { PixiSceneSurface: i } = await import("./pixi-scene-surface-Bbs8-FX1.js");
			if (n.aborted) return;
			r = new i(), await r.mount(e, "vn-quake-pixi", n, () => {
				n.aborted || console.error("VN: Pixi earthquake WebGL context lost"), this.stop();
			}) && (this.surface = r, this.#t(e, t));
		} catch (e) {
			n.aborted || (console.error("VN: Pixi earthquake debris failed", e), this.stop());
		} finally {
			r && r !== this.surface && r.destroy();
		}
	}
	#t(e, t) {
		if (t === "constant") {
			e.classList.add("vn-quake-active");
			let t = () => {
				this.timeout(() => {
					this.#n(e, 1500, .35), t();
				}, 1200 + Math.random() * 2300);
			};
			t();
			return;
		}
		let n = (e, t) => this.timeout(e, t), r = (t, n) => {
			e.style.setProperty("--qs", t.toFixed(2)), e.classList.remove("vn-quake-soft"), n && (e.classList.remove("vn-quake-active"), e.offsetWidth), e.classList.add("vn-quake-active");
		}, i = (t) => {
			this.timeout(() => {
				let t = Math.random(), a;
				if (t < .4) r(.7 + Math.random() * .7, !1), this.#n(e, wa, .5), a = wa;
				else if (t < .75) {
					let t = 2 + Math.floor(Math.random() * 3), i = 0;
					for (let a = 0; a < t; a++) {
						let o = .6 + Math.random() * .9;
						n(() => {
							r(o, !0), this.#n(e, wa, .4);
						}, i), i += a < t - 1 ? 350 + Math.random() * 900 : wa;
					}
					a = i;
				} else a = 3e3 + Math.random() * 2500, r(.9 + Math.random() * .4, !1), n(() => e.classList.add("vn-quake-soft"), a - 700), this.#n(e, a, 1);
				n(() => e.classList.remove("vn-quake-active", "vn-quake-soft"), a), i(a + (Math.random() < .35 ? 1200 + Math.random() * 1800 : 3500 + Math.random() * 7e3));
			}, t);
		};
		i(1500);
	}
	#n(e, t, n) {
		let r = performance.now(), i = Ta(e.clientWidth, e.clientHeight, t, n);
		for (let e of i) this.debris.push({
			...e,
			start: r + e.delay,
			image: Ea(e)
		});
		this.frame ||= requestAnimationFrame(this.#r);
	}
	#r = (e) => {
		let t = this.surface;
		if (this.frame = 0, !t) return;
		let n = window.devicePixelRatio;
		this.debris = this.debris.filter((t) => e < t.start + t.fallMs), t.clearRect();
		for (let r of this.debris) {
			if (e < r.start) continue;
			let i = Vn(Da, (e - r.start) / r.fallMs), a = r.x + r.size / 2 + i * r.drift, o = -r.size / 2 - 4 + i * r.fall;
			t.setTransform(n, 0, 0, n, a * n, o * n), t.rotate(i * r.spin * Math.PI / 180), t.globalAlpha = Math.min(1, (1 - i) / .15), t.drawImage(r.image, -r.size / 2, -r.size / 2, r.size, r.size);
		}
		t.present(), this.debris.length ? this.frame = requestAnimationFrame(this.#r) : t.resetTextures();
	};
	#i() {
		this.frame && cancelAnimationFrame(this.frame), this.frame = 0, this.surface?.destroy(), this.surface = null, this.debris = [];
	}
	stop() {
		this.lifetime?.abort(), this.#i(), super.stop(), this.overlay?.classList.remove("vn-quake-active", "vn-quake-soft"), this.overlay?.style.removeProperty("--qs"), this.overlay = null;
	}
}, B = Object.freeze({
	nebula: 0,
	dark: 1,
	fissure: 2,
	fire: 3,
	water: 4,
	earth: 5,
	air: 6
}), ka = [
	B.fire,
	B.water,
	B.earth,
	B.air
], Aa = [
	{
		span: .216,
		weight: 1
	},
	{
		span: .31,
		weight: 2
	},
	{
		span: .418,
		weight: 4
	}
], ja = 6;
function Ma({ width: e, height: t }, n, r, i, a = Rn.initial, o = Math.random) {
	if (!e || !t || n.length >= a) return null;
	let s = ja + 2 * Math.max(0, a - Rn.initial) - n.reduce((e, t) => e + t.weight, 0);
	if (s < 1) return null;
	let c = o(), l = i ? 2 : c < .38 ? 0 : c < .86 ? 1 : 2, u = Aa.slice(0, l + 1).findLast((e) => e.weight <= s), d = Math.min(t, e * .93), f = u.span * (.91 + .17 * o()), p = (o() < .5 ? -1 : 1) * (.13 + (r === B.fissure ? .53 : .83) * o()), m = Math.min(.4, (Math.cos(p) + Math.abs(Math.sin(p)) * .25) * f * d / e + .046), h = Math.min(.42, (Math.abs(Math.sin(p)) + Math.cos(p) * .25) * f * d / t + .069), g = Math.max(.19, h), _ = i ? Math.max(g + .04, Math.min(.41, 1 - h)) : Math.min(.77, 1 - h), v = null, y = -1e400;
	for (let r = 0; r < 14; r++) {
		let r = m + o() * (1 - 2 * m), i = g + o() * (_ - g), a = n.reduce((n, a) => {
			let o = Math.hypot((r - a.x) * e, (i - a.y) * t) / d;
			return Math.min(n, o - (a.span + f) * .55);
		}, 1e400);
		a > y && (y = a, v = {
			x: r,
			y: i
		});
	}
	return !v || y < .035 ? null : {
		...v,
		span: f,
		angle: p,
		weight: u.weight,
		kind: r,
		seed: o() * 96 + 1
	};
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/scene-layers/pixi-scene-effect.ts
var Na = class {
	#e = new AbortController();
	#t = null;
	#n;
	label;
	canvasClass;
	maxDimension;
	surface = null;
	overlay = null;
	constructor({ label: e, canvasClass: t, maxDimension: n }) {
		this.label = e, this.canvasClass = t, this.maxDimension = n;
	}
	get signal() {
		return this.#e.signal;
	}
	async mount(e, t, n) {
		let { signal: r } = this;
		if (r.aborted || this.overlay) return;
		this.overlay = e;
		let i;
		try {
			let [{ PixiSceneSurface: a }, o] = await Promise.all([import("./pixi-scene-surface-Bbs8-FX1.js"), t()]);
			if (r.aborted || (i = new a(), !await i.mount(e, this.canvasClass, r, () => this.fail(/* @__PURE__ */ Error("WebGL context lost")), this.maxDimension) || r.aborted)) return;
			this.surface = i, i = null, n(o, this.surface);
		} catch (e) {
			this.fail(e);
		} finally {
			i?.destroy();
		}
	}
	observeResize(e) {
		this.#n?.disconnect(), this.#n = new ResizeObserver(e), this.overlay && this.#n.observe(this.overlay);
	}
	startAnimation(e) {
		if (this.stopAnimation(), this.signal.aborted) return;
		let t = (n) => {
			let r = this.#t;
			e(n), this.#t === r && (this.#t = requestAnimationFrame(t));
		};
		this.#t = requestAnimationFrame(t);
	}
	stopAnimation() {
		this.#t !== null && cancelAnimationFrame(this.#t), this.#t = null;
	}
	fail(e) {
		this.signal.aborted || (console.error(`VN: Pixi ${this.label} failed`, e), this.stop());
	}
	stop() {
		if (!this.signal.aborted) {
			this.#e.abort(), this.stopAnimation(), this.#n?.disconnect();
			try {
				this.dispose();
			} finally {
				let { surface: e } = this;
				this.surface = this.overlay = null, e?.destroy();
			}
		}
	}
	dispose() {}
}, Pa = {
	[B.nebula]: 4,
	[B.fire]: 3,
	[B.water]: 3,
	[B.earth]: 3,
	[B.air]: 3
}, Fa = class extends Na {
	#e = [];
	variant;
	reduced;
	Crack;
	#t = [];
	#n = /* @__PURE__ */ new Map();
	#r;
	#i = 0;
	#a;
	#o = !0;
	constructor() {
		super({
			label: "void breach",
			canvasClass: "vn-void-pixi",
			maxDimension: 3840
		});
	}
	start(e, t = "all", n, r) {
		this.#a = O(e), this.variant = Object.hasOwn(Ln, t) ? t : "all", this.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches, this.setSettings(r), this.mount(e, () => import("./void-pixi-surfaces-cIOFW2EP.js"), ({ PixiCrack: e }) => {
			this.Crack = e, this.reduced ? (this.observeResize(() => this.#l(0)), this.#l(0)) : this.startAnimation(this.#l);
		});
	}
	setSettings(e = {}) {
		let t = e[Ln[this.variant]] ?? Rn.initial;
		t !== this.#r && (this.#r = t, this.reduced && this.surface && this.#l(0));
	}
	#s(e) {
		if (!this.surface || this.#e.length >= this.#r) return;
		let t = B[this.variant] ?? B.nebula;
		if (this.variant === "planes") {
			this.#t.length || (this.#t = [...ka]);
			let e = new Set(this.#e.map((e) => e.model.kind)), n = e.size === ka.length ? this.#t : this.#t.filter((t) => !e.has(t));
			if (!n.length) return;
			t = n[Math.floor(Math.random() * n.length)];
		}
		let n = Ma(this.surface, this.#e.map((e) => e.model), t, this.#o, this.#r);
		if (!n) return;
		let r = new this.Crack({
			...n,
			vista: this.#c(t)
		}, e);
		return this.surface.stage.addChild(r.mesh), this.#e.push(r), this.#o = !1, this.variant === "planes" && this.#t.splice(this.#t.indexOf(t), 1), r;
	}
	#c(e) {
		let t = Pa[e];
		if (!t) return 0;
		let n = this.#n.get(e), r = n?.remaining.length ? n.remaining : Array.from({ length: t }, (e, t) => t), i = r.filter((t) => !this.#e.some(({ model: n }) => n.kind === e && n.vista === t)), a = i.length ? i : r, o = a.filter((e) => e !== n?.last), s = o.length ? o : a, c = s[Math.floor(Math.random() * s.length)];
		return r.splice(r.indexOf(c), 1), this.#n.set(e, {
			remaining: r,
			last: c
		}), c;
	}
	#l = (e) => {
		let { surface: t } = this;
		if (!this.overlay || !t) return;
		if (!this.overlay.isConnected) {
			this.stop();
			return;
		}
		let { width: n, height: r, dpr: i } = t;
		if (n && r && !this.overlay.classList.contains("minimized")) try {
			let a = this.reduced ? 0 : this.#a(e) * 1e3, o = this.#e.length, s = this.reduced ? Math.min(this.#r, 2) : this.#r;
			for (; this.#e.length > s;) this.#e.pop().destroy();
			if (this.reduced) for (let e = this.#e.length; e < s; e++) this.#s(a);
			for (let e = this.#e.length - 1; e >= 0; e--) this.#e[e].update(a, n, r, i, this.reduced) || this.#e.splice(e, 1)[0].destroy();
			if (!this.reduced && a >= this.#i) {
				let e = this.#o;
				this.#s(a)?.update(a, n, r, i, !1), this.#i = a + (e ? 1240 : 2240 + Math.random() * 900);
			}
			(o || this.#e.length) && t.present();
		} catch (e) {
			this.fail(e);
		}
	};
	dispose() {
		for (let e of this.#e) e.destroy();
		this.#e.length = 0;
	}
}, Ia = class {
	observer;
	effect;
	start(e, t) {
		let n = e.classList.contains("vn-glitch-active");
		this.effect = new E({
			load: async () => (await import("./vhs-pixi-mesh-BgViWRcc.js")).VhsPixiMesh,
			canvasClass: "vn-vhs-pixi",
			prepare: () => t,
			animate: (e, t) => e.render(t, n),
			continuous: !1
		}), this.observer = new MutationObserver(() => {
			let r = e.classList.contains("vn-glitch-active");
			r !== n && (n = r, t !== "night" && this.effect?.drawFor(70));
		}), this.observer.observe(e, {
			attributes: !0,
			attributeFilter: ["class"]
		}), this.effect.start(e);
	}
	stop() {
		this.observer?.disconnect(), this.effect?.stop();
	}
}, La = {
	none: {
		shape: 6,
		ring: 0
	},
	wood: {
		top: .06,
		bottom: .07,
		left: .06,
		right: .25,
		ring: .026,
		shape: 4.5
	},
	plastic: {
		top: .05,
		bottom: .15,
		left: .06,
		right: .06,
		ring: .034,
		shape: 4
	}
}, V = (e) => Math.round(e * 10) / 10;
function Ra(e, t = "none") {
	let n = e?.oldTvFrame;
	return n && n !== "none" && Object.hasOwn(La, n) ? n : t;
}
function za(e, t, n, r = t / n) {
	let i = La[e] ?? La.none;
	if (!("left" in i)) return {
		x: 0,
		y: 0,
		w: t,
		h: n,
		ring: 0,
		shape: i.shape
	};
	let a = i.ring * n, o = Math.max(1, t - (i.left + i.right) * n - 2 * a), s = Math.max(1, n * (1 - i.top - i.bottom) - 2 * a), c = Math.min(o, s * r), l = c / r;
	return {
		x: i.left * n + a + (o - c) / 2,
		y: i.top * n + a + (s - l) / 2,
		w: c,
		h: l,
		ring: a,
		shape: i.shape
	};
}
var Ba = ({ x: e, y: t, w: n, h: r, shape: i }, a) => ({
	x: e - a,
	y: t - a,
	w: n + 2 * a,
	h: r + 2 * a,
	shape: i
});
function H({ x: e, y: t, w: n, h: r, shape: i }) {
	let a = 2 / i;
	return Array.from({ length: 160 }, (i, o) => {
		let s = o / 160 * Math.PI * 2, c = Math.cos(s), l = Math.sin(s), u = e + n / 2 + Math.sign(c) * Math.abs(c) ** a * n / 2, d = t + r / 2 + Math.sign(l) * Math.abs(l) ** a * r / 2;
		return `${o ? "L" : "M"}${V(u)} ${V(d)}`;
	}).join("") + "Z";
}
var Va = (e) => H(Ba(e, e.ring)) + H(e), Ha = (e, t, n) => `<clipPath id="vnTvBody"><path clip-rule="evenodd" d="M0 0H${e}V${t}H0Z${H(Ba(n, n.ring))}"/></clipPath>`;
function Ua(e, t, n, r) {
	let i = Array.from({ length: 9 }, (r, i) => {
		let a = (-135 + i * 33.75) * Math.PI / 180;
		return `<circle cx="${V(e + Math.sin(a) * n * 1.3)}" cy="${V(t - Math.cos(a) * n * 1.3)}" r="${V(n * .06)}" fill="#e8d9b0" opacity=".7"/>`;
	}).join(""), a = r * Math.PI / 180;
	return `${i}
        <circle cx="${V(e + n * .08)}" cy="${V(t + n * .14)}" r="${V(n * 1.04)}" fill="#000" opacity=".45"/>
        <circle cx="${V(e)}" cy="${V(t)}" r="${V(n)}" fill="url(#vnTvKnob)"/>
        <circle cx="${V(e)}" cy="${V(t)}" r="${V(n * .86)}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="${V(n * .18)}" stroke-dasharray="1.6 2.2"/>
        <circle cx="${V(e)}" cy="${V(t)}" r="${V(n * .62)}" fill="url(#vnTvKnobTop)"/>
        <line x1="${V(e)}" y1="${V(t)}" x2="${V(e + Math.sin(a) * n * .55)}" y2="${V(t - Math.cos(a) * n * .55)}" stroke="#1b1409" stroke-width="${V(Math.max(1.5, n * .1))}" stroke-linecap="round"/>`;
}
var Wa = "\n    <filter id=\"vnTvBlur\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feGaussianBlur stdDeviation=\"9\"/></filter>\n    <filter id=\"vnTvGlow\" x=\"-200%\" y=\"-200%\" width=\"500%\" height=\"500%\"><feGaussianBlur stdDeviation=\"3\"/></filter>\n    <radialGradient id=\"vnTvKnob\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#f0e8d6\"/><stop offset=\".6\" stop-color=\"#8c8470\"/><stop offset=\"1\" stop-color=\"#4b4637\"/></radialGradient>\n    <radialGradient id=\"vnTvKnobTop\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#d7cfbb\"/><stop offset=\"1\" stop-color=\"#6d6652\"/></radialGradient>";
function Ga(e, t, n) {
	let r = t, i = n.x + n.w + n.ring + .04 * r, a = e - i - .04 * r, o = "";
	if (a > .12 * r) {
		let e = {
			x: i,
			y: n.y,
			w: a,
			h: n.h * .5
		}, t = Math.min(.05 * r, a * .22), s = i + a / 2;
		o = `
            <rect x="${V(e.x)}" y="${V(e.y)}" width="${V(e.w)}" height="${V(e.h)}" rx="${V(.015 * r)}" fill="url(#vnTvCloth)" stroke="#2a190b" stroke-width="${V(.008 * r)}"/>
            <rect x="${V(e.x)}" y="${V(e.y)}" width="${V(e.w)}" height="${V(e.h)}" rx="${V(.015 * r)}" fill="url(#vnTvGrilleShade)"/>
            ${Ua(s, n.y + n.h * .7, t, -40)}
            ${Ua(s, n.y + n.h * .7 + t * 2.9, t, 55)}`;
	}
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}">
        <defs>
            ${Ha(e, t, n)}${Wa}
            <linearGradient id="vnTvWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#94603a"/><stop offset=".5" stop-color="#744626"/><stop offset="1" stop-color="#52311a"/></linearGradient>
            <linearGradient id="vnTvSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
            <linearGradient id="vnTvMask" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050505"/><stop offset="1" stop-color="#1c1a18"/></linearGradient>
            <linearGradient id="vnTvGrilleShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".25" stop-color="#000" stop-opacity="0"/></linearGradient>
            <filter id="vnTvGrain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.004 0.18" numOctaves="3" seed="7"/>
                <feColorMatrix values="0 0 0 0 0.15  0 0 0 0 0.07  0 0 0 0 0.02  1.8 0 0 0 -0.6"/>
            </filter>
            <pattern id="vnTvCloth" width="5" height="5" patternUnits="userSpaceOnUse">
                <rect width="5" height="5" fill="#b89a5c"/><rect width="5" height="1.5" fill="#6d5430"/><rect width="1.5" height="5" fill="#000" opacity=".25"/>
            </pattern>
        </defs>
        <g clip-path="url(#vnTvBody)">
            <rect width="${e}" height="${t}" fill="url(#vnTvWood)"/>
            <rect width="${e}" height="${t}" filter="url(#vnTvGrain)" opacity=".55"/>
            <rect width="${e}" height="${t}" fill="url(#vnTvSheen)"/>
            <path d="${H(Ba(n, n.ring))}" fill="none" stroke="#000" stroke-opacity=".75" stroke-width="${V(.05 * r)}" filter="url(#vnTvBlur)"/>
        </g>
        <path d="${H(Ba(n, n.ring + .006 * r))}" fill="none" stroke="#d2a859" stroke-width="${V(.006 * r)}"/>
        <path d="${Va(n)}" fill-rule="evenodd" fill="url(#vnTvMask)"/>
        <path d="${H(n)}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="${V(.006 * r)}"/>
        <rect x="1" y="1" width="${e - 2}" height="${t - 2}" fill="none" stroke="rgba(255,230,190,.18)" stroke-width="2"/>
        ${o}
    </svg>`;
}
function Ka(e, t, n) {
	let r = t, i = n.y + n.h + n.ring + .022 * r, a = t - i - .03 * r, o = "";
	if (a > .05 * r) {
		let e = i + a / 2, t = a * .42, s = Math.min(.05 * r, n.w * .035), c = Array.from({ length: 6 }, (r, i) => {
			let a = n.x + n.w * .12 + i * s * 1.3;
			return `<rect x="${V(a)}" y="${V(e - t / 2)}" width="${V(s)}" height="${V(t)}" rx="2" fill="#e6e0cf" stroke="rgba(0,0,0,.4)"/>
                <rect x="${V(a)}" y="${V(e + t / 2 - t * .18)}" width="${V(s)}" height="${V(t * .18)}" rx="2" fill="#000" opacity=".22"/>`;
		}).join(""), l = n.x + n.w * .56, u = Array.from({ length: Math.floor(n.w * .2 / (.02 * r)) }, (t, n) => `<rect x="${V(l + n * .02 * r)}" y="${V(e - a * .3)}" width="${V(.006 * r)}" height="${V(a * .6)}" rx="1" fill="#2c2a25" opacity=".8"/>`).join(""), d = a * .34;
		o = `
            <rect x="${V(n.x)}" y="${V(i)}" width="${V(n.w)}" height="${V(a)}" rx="${V(.012 * r)}" fill="rgba(0,0,0,.12)" stroke="rgba(255,255,255,.35)" stroke-width="${V(.003 * r)}"/>
            <circle cx="${V(n.x + n.w * .05)}" cy="${V(e)}" r="${V(a * .28)}" fill="#3c3a36" stroke="rgba(255,255,255,.3)"/>
            <circle cx="${V(n.x + n.w * .05)}" cy="${V(e - a * .4)}" r="${V(a * .1)}" fill="#ff5a44" filter="url(#vnTvGlow)"/>
            <circle cx="${V(n.x + n.w * .05)}" cy="${V(e - a * .4)}" r="${V(a * .07)}" fill="#ff8c78"/>
            ${c}${u}
            ${Ua(n.x + n.w - .05 * r, e, d, 35)}
            ${Ua(n.x + n.w - .15 * r, e, d, -50)}`;
	}
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}">
        <defs>
            ${Ha(e, t, n)}${Wa}
            <linearGradient id="vnTvMask" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0a0a"/><stop offset="1" stop-color="#242321"/></linearGradient>
            <linearGradient id="vnTvPlastic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfc8b4"/><stop offset="1" stop-color="#a8a08b"/></linearGradient>
            <linearGradient id="vnTvSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
            <filter id="vnTvSpeckle" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/>
                <feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.18  0 0 0 0 0.12  1.4 0 0 0 -0.5"/>
            </filter>
        </defs>
        <g clip-path="url(#vnTvBody)">
            <rect width="${e}" height="${t}" fill="url(#vnTvPlastic)"/>
            <rect width="${e}" height="${t}" filter="url(#vnTvSpeckle)" opacity=".5"/>
            <rect width="${e}" height="${t}" fill="url(#vnTvSheen)"/>
            <path d="${H(Ba(n, n.ring))}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="${V(.05 * r)}" filter="url(#vnTvBlur)"/>
        </g>
        <path d="${H(Ba(n, n.ring + .016 * r))}" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="${V(.003 * r)}"/>
        <path d="${H(Ba(n, n.ring + .006 * r))}" fill="none" stroke="#ece6d6" stroke-opacity=".6" stroke-width="${V(.004 * r)}"/>
        <path d="${Va(n)}" fill-rule="evenodd" fill="url(#vnTvMask)"/>
        <path d="${H(n)}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="${V(.006 * r)}"/>
        ${o}
    </svg>`;
}
var qa = {
	wood: Ga,
	plastic: Ka
}, Ja = class {
	overlay;
	#e = document.createElement("div");
	#t = new ResizeObserver(() => this.#r());
	#n = "none";
	constructor(e) {
		this.overlay = e, this.#e.className = "vn-tv-frame", this.#e.setAttribute("aria-hidden", "true");
	}
	setType(e) {
		e !== this.#n && (this.#n = e, this.overlay.classList.remove("vn-tv-wood", "vn-tv-plastic"), this.#t.disconnect(), qa[e] ? (this.overlay.classList.add(`vn-tv-${e}`), this.overlay.append(this.#e), this.#t.observe(this.overlay), this.#r()) : this.#e.remove());
	}
	#r() {
		let e = this.overlay.clientWidth, t = this.overlay.clientHeight;
		e && t && qa[this.#n] && (this.#e.innerHTML = qa[this.#n](e, t, za(this.#n, e, t)));
	}
	destroy() {
		this.setType("none");
	}
}, Ya = class {
	#e = "none";
	frame;
	effect;
	start(e, t = "all", n, r) {
		let i = matchMedia("(prefers-reduced-motion: reduce)").matches;
		this.frame = new Ja(e), this.#e = Ra(r), this.frame.setType(this.#e), this.effect = new E({
			load: async () => (await import("./old-tv-pixi-mesh-Cp98Xyzm.js")).OldTvPixiMesh,
			canvasClass: "vn-crt-pixi",
			prepare: (n, r) => ({
				variant: t,
				still: i,
				...this.#t(e, n, r)
			}),
			animate: (e, t, n) => e.render(Math.max(0, t - n) / 1e3),
			continuous: t === "weak" && !i
		}), this.effect.start(e);
	}
	setSettings(e) {
		let t = Ra(e);
		t !== this.#e && (this.#e = t, this.frame.setType(t), this.effect.refresh());
	}
	stop() {
		this.effect?.stop(), this.frame?.destroy();
	}
	#t(e, t, n) {
		if (this.#e === "none" || t.contained) {
			let { shape: e } = za("none", 1, 1);
			return {
				box: [
					0,
					0,
					t.width,
					t.height
				],
				shape: e
			};
		}
		let r = e.getBoundingClientRect(), i = n.getBoundingClientRect(), a = r.width / (e.clientWidth || 1) || 1, { x: o, y: s, w: c, h: l, shape: u } = za(this.#e, e.clientWidth, e.clientHeight);
		return {
			box: [
				o + (r.left - i.left) / a,
				s + (r.top - i.top) / a,
				c,
				l
			],
			shape: u
		};
	}
}, Xa = class {
	effect;
	start(e) {
		this.effect = new E({
			load: async () => (await import("./peephole-pixi-mesh-CRPelbut.js")).PeepholePixiMesh,
			canvasClass: "vn-peephole-pixi",
			animate: (e) => e.render(),
			continuous: !1
		}), this.effect.start(e);
	}
	stop() {
		this.effect?.stop();
	}
}, Za = class {
	effect;
	start(e) {
		this.effect = new E({
			load: async () => (await import("./drunk-pixi-mesh-DEeemAAe.js")).DrunkPixiMesh,
			canvasClass: "vn-drunk-pixi",
			prepare: (e, t) => {
				let n = getComputedStyle(t);
				return [
					"split",
					"y",
					"ghost",
					"blur"
				].map((e) => parseFloat(n.getPropertyValue(`--dr-${e}`)));
			},
			animate: (e, t, n) => e.render(Math.max(0, t - n) / 1e3)
		}), this.effect.start(e);
	}
	stop() {
		this.effect?.stop();
	}
}, Qa = class extends E {
	constructor() {
		super({
			load: async () => (await import("./rain-glass-pixi-mesh-CenuSpAi.js")).RainGlassPixiMesh,
			canvasClass: "vn-rain-glass-pixi",
			composeBackground: !0
		});
	}
}, $a = class {
	reducedMotion;
	current;
	from;
	target;
	duration;
	baseDuration;
	durationPerUnit;
	elapsed;
	constructor(e, { baseDuration: t = 350, durationPerUnit: n = 2450 } = {}) {
		this.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)"), this.current = this.from = this.target = e / 100, this.duration = 0, this.baseDuration = t, this.durationPerUnit = n;
	}
	at(e) {
		if (this.reducedMotion.matches || !this.duration) return this.duration = 0, this.current = this.target;
		let t = Math.min(1, this.elapsed(e) / this.duration);
		return t === 1 && (this.duration = 0), this.current = this.from + (this.target - this.from) * t * t * (3 - 2 * t);
	}
	get active() {
		return this.duration > 0;
	}
	set(e) {
		let t = e / 100;
		if (t !== this.target) return this.from = this.current, this.target = t, this.elapsed = Un(), this.duration = this.reducedMotion.matches ? 0 : this.baseDuration + this.durationPerUnit * Math.abs(t - this.from), this.duration || (this.current = t), this.duration;
	}
}, { floodColor: eo, floodLevel: to, eclipsePhase: no, mirrorWorldColor: ro } = D;
function io(e) {
	let t = Number.parseInt(e.slice(1), 16);
	return [
		t >> 16,
		t >> 8 & 255,
		t & 255
	].map((e) => e / 255);
}
var ao = io(ro.initial), oo = class {
	effect;
	flood;
	level;
	progress;
	color;
	tint;
	start(e, t, n, r) {
		this.flood = n === "flood", this.level = this.flood ? ["floodLevel", to.initial] : ["eclipsePhase", no.initial];
		let [i, a] = this.level;
		this.progress = new $a(r[i] ?? a), this.color = r.floodColor ?? eo.initial, this.tint = io(this.color), this.effect = new E({
			load: async () => (await import("./cinematic-look-pixi-mesh-EIIzIcaR.js")).CinematicLookPixiMesh,
			canvasClass: "vn-grade-pixi vn-adjustable-look-pixi",
			animate: (e, t) => e.renderAdjustable(this.flood, this.progress.at(t), this.progress.reducedMotion.matches ? 0 : t / 1e3, this.tint),
			isAnimating: () => this.progress.active,
			continuous: !1
		}), this.effect.start(e), this.drawFor(0);
	}
	setSettings(e) {
		let [t, n] = this.level, r = this.progress.set(e[t] ?? n), i = e.floodColor ?? eo.initial;
		this.flood && i !== this.color ? (this.color = i, this.tint = io(i), this.drawFor(r ?? 0)) : r !== void 0 && this.drawFor(r);
	}
	drawFor(e) {
		let t = this.flood && this.progress.target > 0 && !this.progress.reducedMotion.matches;
		this.effect.drawFor(t ? 1e400 : e + 100);
	}
	stop() {
		this.effect.stop();
	}
}, so = "vn-vfx-cinematic-settled", co = class {
	effect;
	overlay;
	type;
	mirrorColor;
	mirrorTint;
	start(e, t, n, r = {}) {
		let i = n === "eclipse", a = i && t === "sun", o = n === "paper_map", s = i ? a ? 7.4 : 6.1 : o ? 3.5 : 2.5, c = matchMedia("(prefers-reduced-motion: reduce)").matches, l = O(e), u = !1, d = c;
		this.overlay = e, this.type = n, this.setSettings(r), this.effect = new E({
			load: async () => o ? (await import("./paper-map-pixi-mesh-Hnzir3uh.js")).PaperMapPixiMesh : (await import("./cinematic-look-pixi-mesh-EIIzIcaR.js")).CinematicLookPixiMesh,
			canvasClass: o ? "vn-grade-pixi vn-paper-map-pixi" : "vn-grade-pixi vn-cinematic-pixi",
			animate: (t, n) => {
				let r = d ? 1 : u ? Math.min(1, l(n) / s) : 0;
				t.render(r, i, a, this.mirrorTint), !d && r === 1 && (d = !0, e.classList.add(so), this.effect.continuous = !1);
			},
			mount: (e, t) => {
				t.appendChild(e), u = !0;
			},
			continuous: !c
		}), c && e.classList.add(so), this.effect.start(e);
	}
	setSettings({ mirrorWorldColor: e = ro.initial }) {
		this.type === "mirror_world" && e !== this.mirrorColor && (this.mirrorColor = e, this.mirrorTint = io(e).map((e, t) => e / ao[t]), this.overlay.classList.contains(so) && this.effect?.drawFor(100));
	}
	stop() {
		this.overlay?.classList.remove(so), this.effect?.stop();
	}
}, lo = class {
	effect;
	start(e) {
		let t = O(e), n = matchMedia("(prefers-reduced-motion: reduce)").matches;
		this.effect = new E({
			load: async () => (await import("./stained-glass-pixi-mesh-Df-1vzsO.js")).StainedGlassPixiMesh,
			canvasClass: "vn-stained-glass-pixi",
			animate: (e, r) => e.render(n ? 0 : t(r)),
			continuous: !n
		}), this.effect.start(e);
	}
	stop() {
		this.effect?.stop();
	}
}, { gravitySize: uo, gravityRefraction: fo, gravityRingColor: po } = D, mo = 1.8, ho = class {
	#e = [.5, .35];
	effect;
	#t;
	#n;
	#r;
	start(e, t, n, r) {
		this.#t = O(e), this.#n = matchMedia("(prefers-reduced-motion: reduce)").matches, this.setSettings(r), this.effect = new E({
			load: async () => (await import("./gravity-collapse-pixi-mesh-DkmKTvRf.js")).GravityCollapsePixiMesh,
			canvasClass: "vn-gravity-collapse-pixi",
			composeBackground: !0,
			continuous: !this.#n,
			animate: (e, t) => {
				let n = this.#n ? 0 : this.#t(t), r = this.#n ? 1 : Math.min(n / mo, 1);
				e.render(n, r, this.#e, this.#r);
			}
		}), this.effect.start(e);
	}
	setSettings({ gravitySize: e = uo.initial, gravityRefraction: t = fo.initial, gravityRingColor: n = po.initial } = {}) {
		let r = this.#r;
		(r?.size !== e || r.refraction !== t || r.ringColor !== n) && (this.#r = {
			size: e,
			refraction: t,
			ringColor: n
		}, this.#n && this.effect?.drawFor(100));
	}
	replayAt(e, t) {
		this.#e = [e, t], this.#t = O(this.effect.overlay), this.#n && this.effect.drawFor(100);
	}
	stop() {
		this.effect.stop();
	}
}, go = /* @__PURE__ */ "warm.cold.dawn.day.sunset.dusk.overcast.heat.candlelit.torchlit.windowlight.forest.cave.moonlight.sandstorm.frost.fog.dark.abyss.noir.memory.old_film.neon.carnival.blood_moon.sacred:lunar.fire.apocalypse.hologram.storm.dream.underwater.eldritch.planes.corruption.shadow_intrigue.cosmic_horror.ghosts.void_breach.earthquake.dark_sorcery".split("."), _o = /* @__PURE__ */ new Set([
	"vnCosmicBgWarp",
	"vnCorruptionDistort",
	"vnIntrigueBgBreath",
	"vnGhostsBgBreath",
	"vnGhostsShadowsBg",
	"vnVoidBgSlow"
]), vo = /* @__PURE__ */ new Set([
	"heat",
	"dream",
	"eldritch",
	"corruption",
	"shadow_intrigue",
	"ghosts",
	"void_breach"
]), yo = [
	.42,
	0,
	.58,
	1
], bo = class {
	snowDepth;
	effect;
	observer;
	start(e, t, n, { snowDepth: r = D.snowDepth.initial } = {}) {
		this.snowDepth = n === "frost" && t === "blizzard" ? new $a(r) : null;
		let i = n === "heat" ? "ground" : n === "fire" && t === "room" ? "room" : null, a = n === "underwater", o = n === "planes" && t === "fey", s = a || o, c = s ? matchMedia("(prefers-reduced-motion: reduce)") : null, l = performance.now(), u = vo.has(n) || i === "room" || n === "cosmic_horror" && t === "eye", d = c ? !c.matches : u, f = e.querySelector(".vn-fx-flash"), p = n === "storm", m;
		this.effect = new E({
			load: async () => {
				let e = await import("./color-grade-pixi-mesh-Ceh2pGLa.js");
				return m = e.describeGrade, e.ColorGradePixiMesh;
			},
			canvasClass: "vn-grade-pixi",
			prepare: (e, t) => ({ layer: t }),
			animate: (t, r, d, h) => {
				this.snowDepth && (t.uniforms.uSnowDepth = this.snowDepth.at(r));
				let g = c?.matches ? 0 : Math.max(0, r - (s ? l : d)) / 1e3;
				if (!h) return;
				let { layer: _ } = h;
				if (!h.grade || n === "eldritch") {
					let e = getComputedStyle(_), t = e.getPropertyValue("--vn-bg-color-grade").trim(), r = e.getPropertyValue("--vn-bg-distortion").trim();
					(t !== h.css || r !== h.distortion) && (h.grade = {
						...m(t),
						distortion: r,
						heat: i,
						underwater: a,
						fey: o,
						lighting: n
					}, h.css = t, h.distortion = r);
				}
				if (p && f?.classList.contains("vn-lightning-active")) {
					h.lightning ??= m(getComputedStyle(e).getPropertyValue("--vn-storm-flash-grade").trim()), t.render(g, h.lightning);
					return;
				}
				let v = h.animation?.playState;
				v !== "running" && v !== "paused" && u && !i && r >= (h.findAfter ?? 0) && (h.findAfter = r + 200, h.animation = _.getAnimations().find((e) => e instanceof CSSAnimation && _o.has(e.animationName)), h.keys = (h.animation?.effect)?.getKeyframes().map(({ computedOffset: e, filter: t }) => ({
					at: e,
					grade: m(String(t))
				})));
				let y = h.animation?.effect?.getComputedTiming().progress;
				if (y != null && h.keys && h.keys.length > 1) {
					let e = h.keys.findIndex((e) => e.at >= y), n = h.keys[Math.max(0, e - 1)], r = h.keys[Math.max(1, e)];
					t.render(g, n.grade, r.grade, Vn(yo, (y - n.at) / (r.at - n.at)));
				} else h.grade && t.render(g, h.grade);
			},
			continuous: d,
			isAnimating: () => !!this.snowDepth?.active
		}), c?.addEventListener("change", () => {
			this.effect.continuous = !c.matches, this.effect.drawFor(40);
		}, { signal: this.effect.signal }), p && f && (this.observer = new MutationObserver(() => this.effect.drawFor(40)), this.observer.observe(f, {
			attributes: !0,
			attributeFilter: ["class"]
		})), this.effect.start(e);
	}
	setSettings({ snowDepth: e = D.snowDepth.initial }) {
		let t = this.snowDepth?.set(e);
		t !== void 0 && this.effect.drawFor(t + 100);
	}
	stop() {
		this.observer?.disconnect(), this.effect?.stop();
	}
}, xo = class {
	overlay;
	entity;
	surface;
	#e = 0;
	start(e, t, n, r) {
		this.overlay = e, this.setSettings(r);
	}
	setSettings({ cosmicEntity: e = D.cosmicEntity.initial }) {
		e !== this.entity && (this.stop(), this.entity = e, this.overlay.classList.add(`vn-vfx-cosmic-entity-${e}`), this.#t(e, this.#e));
	}
	async #t(e, t) {
		let n = () => {
			t === this.#e && this.overlay.classList.add("vn-cosmic-entity-fallback");
		};
		try {
			let { startCosmicEntity: r } = await import("./cosmic-entity-pixi-DCwicO22.js");
			t === this.#e && (this.surface = r(this.overlay, e, n));
		} catch (e) {
			if (t !== this.#e) return;
			console.warn("VN: using the CSS entity after a Pixi loading failure", e), n();
		}
	}
	stop() {
		this.#e++, this.surface?.stop(), this.surface = null, this.entity && this.overlay.classList.remove(`vn-vfx-cosmic-entity-${this.entity}`), this.overlay.classList.remove("vn-cosmic-entity-fallback"), this.entity = null;
	}
}, So = 1e3 / 30 - 1.5, Co = 9.2, wo = 18.4, To = {
	all: "cosmicHorizonOffset",
	extinction: "cosmicLightRemaining"
}, Eo = class extends Na {
	#e;
	#t;
	#n = -1e400;
	#r;
	#i;
	#a;
	#o;
	constructor() {
		super({
			label: "cosmic horror",
			canvasClass: "vn-cosmic-horror-pixi",
			maxDimension: 3840
		});
	}
	start(e, t = "all", n, r = {}) {
		if (this.#t = O(e), this.#i = To[t], this.#o = t === "extinction" ? wo : Co, this.#i) {
			let e = r[this.#i] ?? D[this.#i].initial;
			this.#a = new $a(e, {
				baseDuration: 850,
				durationPerUnit: 9200
			});
		}
		this.mount(e, () => import("./cosmic-horror-mesh-fDsS6cG2.js"), ({ CosmicHorrorMesh: e }, n) => {
			this.#e = new e(n.stage, t), this.#r = matchMedia("(prefers-reduced-motion: reduce)"), this.#r.addEventListener("change", this.#s, { signal: this.signal }), this.observeResize(() => this.#l(performance.now())), this.#s();
		});
	}
	setSettings(e = {}) {
		if (!this.#a || !this.#i) return;
		let t = e[this.#i] ?? D[this.#i].initial;
		this.#a.set(t) === 0 && this.surface && this.#l(performance.now());
	}
	#s = () => {
		this.stopAnimation(), this.#l(performance.now()), this.#r.matches || this.startAnimation(this.#c);
	};
	#c = (e) => {
		e - this.#n >= So && this.#l(e);
	};
	#l(e) {
		let { surface: t } = this;
		if (this.#e && this.overlay && t?.width && t.height && !this.overlay.classList.contains("minimized")) {
			if (!this.overlay.isConnected) this.stop();
			else try {
				let n = this.#r.matches ? this.#o : this.#t(e);
				this.#e.render(t, n, this.#a?.at(e) ?? 0), this.#n = e;
			} catch (e) {
				this.fail(e);
			}
		}
	}
	dispose() {
		this.#e?.destroy(), this.#e = null;
	}
}, Do = 3.2, Oo = class extends Na {
	#e;
	#t;
	constructor() {
		super({
			label: "heavenly path",
			canvasClass: "vn-heavenly-path-pixi",
			maxDimension: 4096
		});
	}
	start(e, t) {
		this.#t = O(e), this.mount(e, () => import("./heavenly-path-mesh-Bw1UEmDz.js"), ({ HeavenlyPathMesh: e }, n) => {
			this.#e = new e(t, n.stage), matchMedia("(prefers-reduced-motion: reduce)").matches ? (this.observeResize(() => this.#n(0, !0)), this.#n(0, !0)) : this.startAnimation(this.#n);
		});
	}
	#n = (e, t = !1) => {
		let { surface: n } = this;
		if (this.#e && this.overlay && n?.width && n.height && !this.overlay.classList.contains("minimized")) try {
			let r = t ? 0 : this.#t(e), i = t ? 1 : Math.min(1, r / Do);
			this.#e.render(n, r, i);
		} catch (e) {
			this.fail(e);
		}
	};
	dispose() {
		this.#e?.destroy(), this.#e = null;
	}
}, { ruptureLength: ko, ruptureAperture: Ao, ruptureOffset: jo, ruptureTilt: Mo, ruptureRefraction: No } = D, Po = class extends Na {
	#e;
	#t;
	#n;
	#r;
	#i;
	#a;
	#o;
	#s = !1;
	constructor() {
		super({
			label: "space rupture",
			canvasClass: "vn-space-rupture-pixi",
			maxDimension: 3840
		});
	}
	start(e, t, n, r) {
		this.#n = O(e, () => this.#s && !this.#t?.loading), this.#a = Gn(t), this.#o = matchMedia("(prefers-reduced-motion: reduce)").matches, this.mount(e, () => import("./space-rupture-mesh-DJ6LvGxu.js"), ({ SpaceRuptureMesh: e }, t) => {
			this.#e = new e(t.stage, this.#a), this.#o ? (this.observeResize(() => this.#u(performance.now())), this.#u(performance.now())) : this.startAnimation(this.#u);
		}), this.setSettings(r);
	}
	setSettings(e = {}) {
		let t = (e.ruptureLength ?? ko.initial) / 100, n = (e.ruptureAperture ?? Ao.initial) / 100, r = (e.ruptureOffset ?? jo.initial) / 100, i = (e.ruptureTilt ?? Mo.initial) * Math.PI / 180, a = (e.visualLayerStrength ?? 100) * (e.ruptureRefraction ?? No.initial) / 1e4, o = this.#r, s = t !== o?.span || n !== o?.opening || r !== o?.offset || i !== o?.tilt, c = a !== this.#i;
		this.#r = {
			span: t,
			opening: n,
			offset: r,
			tilt: i
		}, this.#i = a, this.overlay && (this.#a === 1 && this.#c(e.visualBackground !== !1 && a > 0, s || c), this.#o && s && this.surface && this.#u(performance.now()));
	}
	#c(e, t) {
		let n = this.overlay;
		n && (e ? this.#t ? this.#o && t && this.#t.drawFor(100) : (this.#t = new E({
			load: async () => (await import("./space-rupture-refraction-1jbjRoJh.js")).SpaceRuptureRefraction,
			canvasClass: "vn-space-rupture-refraction",
			prepare: (e, t) => t,
			composeBackground: !0,
			continuous: !this.#o,
			animate: (e, t, r, i) => e.renderRefraction(this.#l(t), this.#r, this.#i, n, i)
		}), this.#t.start(n)) : (this.#t?.stop(), this.#t = null));
	}
	#l(e) {
		return Wn(this.#o ? 0 : this.#n(e), this.#a, this.#o);
	}
	#u = (e) => {
		let { surface: t } = this;
		if (this.#e && this.overlay && t?.width && t.height && !this.overlay.classList.contains("minimized")) try {
			this.#e.render(t, this.#l(e), this.#r), this.#s = !0;
		} catch (e) {
			this.fail(e);
		}
	};
	dispose() {
		this.#t?.stop(), this.#t = null, this.#e?.destroy(), this.#e = null;
	}
}, Fo = class extends Na {
	#e;
	#t;
	#n;
	constructor() {
		super({
			label: "backlight",
			canvasClass: "vn-backlight-pixi",
			maxDimension: 1120
		});
	}
	start(e) {
		this.#t = O(e), this.#n = matchMedia("(prefers-reduced-motion: reduce)"), this.mount(e, () => import("./backlight-mesh-D_Y_J0eJ.js"), ({ BacklightMesh: e }, t) => {
			this.#e = new e(t.stage), this.#n.addEventListener("change", this.#r, { signal: this.signal }), this.observeResize(() => {
				this.#n.matches && this.#i(performance.now());
			}), this.#r();
		});
	}
	#r = () => {
		this.#i(performance.now()), this.#n.matches ? this.stopAnimation() : this.startAnimation(this.#i);
	};
	#i = (e) => {
		let { surface: t, overlay: n } = this;
		if (this.#e && n && t?.width && t.height && !n.classList.contains("minimized")) try {
			let r = this.#n.matches ? 2.5 : this.#t(e);
			this.#e.render(t, r), n.classList.contains("vn-backlight-rendered") || n.classList.add("vn-backlight-rendered");
		} catch (e) {
			this.fail(e);
		}
	};
	dispose() {
		this.overlay?.classList.remove("vn-backlight-rendered"), this.#e?.destroy(), this.#e = null;
	}
}, { lensFlareX: Io, lensFlareY: Lo } = D, Ro = 3, zo = class extends Na {
	#e;
	#t;
	#n;
	#r = [Io.initial / 100, Lo.initial / 100];
	constructor() {
		super({
			label: "lens flare",
			canvasClass: "vn-lens-flare-pixi",
			maxDimension: 1120
		});
	}
	start(e, t, n, r) {
		this.#t = O(e), this.#n = matchMedia("(prefers-reduced-motion: reduce)"), this.setSettings(r, e), this.mount(e, () => import("./lens-flare-mesh-DenC0Ui2.js"), ({ LensFlareMesh: e }, n) => {
			this.#e = new e(n.stage, t), this.#n.addEventListener("change", this.#i, { signal: this.signal }), this.observeResize(() => {
				this.#n.matches && this.#a(performance.now());
			}), this.#i();
		});
	}
	setSettings({ lensFlareX: e = Io.initial, lensFlareY: t = Lo.initial } = {}, n = this.overlay) {
		this.#r = [e / 100, t / 100], n?.style.setProperty("--vn-lens-x", `${e}%`), n?.style.setProperty("--vn-lens-y", `${t}%`), this.#e && this.#n.matches && this.#a(performance.now());
	}
	#i = () => {
		this.#a(performance.now()), this.#n.matches ? this.stopAnimation() : this.startAnimation(this.#a);
	};
	#a = (e) => {
		let { surface: t, overlay: n } = this;
		if (this.#e && n && t?.width && t.height && !n.classList.contains("minimized")) try {
			let r = this.#n.matches ? Ro : this.#t(e);
			this.#e.render(t, r, this.#r), n.classList.contains("vn-lens-flare-rendered") || n.classList.add("vn-lens-flare-rendered");
		} catch (e) {
			this.fail(e);
		}
	};
	dispose() {
		this.overlay?.classList.remove("vn-lens-flare-rendered"), this.overlay?.style.removeProperty("--vn-lens-x"), this.overlay?.style.removeProperty("--vn-lens-y"), this.#e?.destroy(), this.#e = null;
	}
}, Bo = class extends Na {
	#e;
	#t;
	#n;
	#r;
	#i = !1;
	#a = {
		x: 0,
		y: 0
	};
	#o = {
		x: 0,
		y: 0
	};
	constructor() {
		super({
			label: "planes",
			canvasClass: "vn-planes-pixi",
			maxDimension: 960
		});
	}
	start(e, t, n, r) {
		let i = t === "astral";
		(i || t === "deep_ethereal") && (this.maxDimension = 3840), this.#t = performance.now(), this.#r = this.#t, this.#n = matchMedia("(prefers-reduced-motion: reduce)"), i && this.setSettings(r), this.mount(e, async () => i ? import("./astral-scene-5krWDl-q.js") : import("./planes-mesh-vgdrLgPn.js"), (e, n) => {
			this.#e = "AstralScene" in e ? new e.AstralScene(n.stage) : new e.PlanesMesh(n.stage, t), i && this.#s(), this.#n.addEventListener("change", this.#c, { signal: this.signal }), this.observeResize(() => {
				this.#n.matches && this.#l(performance.now());
			}), this.#c();
		});
	}
	setSettings({ astralParallax: e = D.astralParallax.initial } = {}) {
		this.#i = e === !0, this.#i || (this.#o.x = this.#o.y = 0);
	}
	#s() {
		let { signal: e, overlay: t } = this, n = () => {
			this.#o.x = this.#o.y = 0;
		};
		window.addEventListener("pointermove", (e) => {
			if (!t || !this.#i || this.#n.matches || e.pointerType !== "mouse") return;
			let { left: n, top: r, width: i, height: a } = t.getBoundingClientRect();
			i && a && (this.#o.x = kn((e.clientX - n) * 2 / i - 1, -1, 1), this.#o.y = kn((e.clientY - r) * 2 / a - 1, -1, 1));
		}, {
			signal: e,
			passive: !0
		}), window.addEventListener("pointerout", (e) => {
			e.relatedTarget === null && e.pointerType === "mouse" && n();
		}, {
			signal: e,
			passive: !0
		}), window.addEventListener("blur", n, { signal: e });
	}
	#c = () => {
		this.#n.matches && (this.#o.x = this.#o.y = 0, this.#a.x = this.#a.y = 0), this.#l(performance.now()), this.#n.matches ? this.stopAnimation() : this.startAnimation(this.#l);
	};
	#l = (e) => {
		let { surface: t, overlay: n } = this;
		if (n && this.#e && t?.width && t.height && !n.classList.contains("minimized")) try {
			let r = 1 - Math.exp(-Math.max(0, e - this.#r) / 150);
			this.#r = e, this.#a.x += (this.#o.x - this.#a.x) * r, this.#a.y += (this.#o.y - this.#a.y) * r;
			let i = this.#n.matches ? 2 : (e - this.#t) / 1e3;
			this.#e.render(t, i, this.#a), n.classList.contains("vn-planes-rendered") || n.classList.add("vn-planes-rendered");
		} catch (e) {
			this.fail(e);
		}
	};
	dispose() {
		this.overlay?.classList.remove("vn-planes-rendered"), this.#e?.destroy(), this.#e = null;
	}
}, Vo = class extends Na {
	#e;
	#t;
	#n;
	constructor() {
		super({
			label: "dark flame",
			canvasClass: "vn-dark-flame-pixi",
			maxDimension: 1120
		});
	}
	start(e) {
		this.#t = O(e), this.#n = matchMedia("(prefers-reduced-motion: reduce)"), this.mount(e, () => import("./dark-flame-mesh-BFNMFwyb.js"), ({ DarkFlameMesh: e }, t) => {
			this.#e = new e(t.stage), this.#n.addEventListener("change", this.#r, { signal: this.signal }), this.observeResize(() => {
				this.#n.matches && this.#i(performance.now());
			}), this.#r();
		});
	}
	#r = () => {
		this.#i(performance.now()), this.#n.matches ? this.stopAnimation() : this.startAnimation(this.#i);
	};
	#i = (e) => {
		let { surface: t, overlay: n } = this;
		if (this.#e && n && t?.width && t.height && !n.classList.contains("minimized")) try {
			let r = this.#n.matches ? 3 : this.#t(e);
			this.#e.render(t, r), n.classList.contains("vn-dark-flame-rendered") || n.classList.add("vn-dark-flame-rendered");
		} catch (e) {
			this.fail(e);
		}
	};
	dispose() {
		this.overlay?.classList.remove("vn-dark-flame-rendered"), this.#e?.destroy(), this.#e = null;
	}
}, Ho = [
	"vn-fx-tint",
	"vn-fx-rays",
	"vn-fx-edges",
	"vn-fx-flash",
	"vn-fx-scan"
], Uo = [
	...Ho,
	"vn-fx-bloom",
	"vn-vignette",
	"vn-ground-fog",
	"vn-ambient-light",
	"vn-fx-grain"
], Wo = [
	...Ho,
	"vn-fx-bloom",
	"vn-ambient-light",
	"vn-fx-grain"
].map((e) => `.${e}`).join(", "), Go = /* @__PURE__ */ new Map([
	["flood", oo],
	["eclipse:phase", oo],
	["cubes", ya],
	["kaleidoscope", ba],
	["vhs", Ia],
	["old_tv", Ya],
	["peephole", Xa],
	["drunk", Za],
	["rain_glass", Qa],
	["mirror_world", co],
	["eclipse", co],
	["paper_map", co],
	["stained_glass", lo],
	["glass_shatter:background", Ca],
	["gravity_collapse", ho]
]), Ko = /* @__PURE__ */ new Map([
	["glass_shatter", Sa],
	["earthquake", Oa],
	["void_breach", Fa],
	["cosmic_horror:eye", xo],
	["cosmic_horror", Eo],
	["heavenly_path", Oo],
	["space_rupture", Po],
	["backlight", Fo],
	["lens_flare", zo],
	["planes", Bo],
	["dark_sorcery:flame", Vo]
]), qo = new Set(go), Jo = class {
	_cues;
	_visual;
	_effect;
	_backgroundEffect;
	_grade;
	_overlayEl;
	_effectSettings = {};
	_scenePaint;
	_strengthAnimations;
	constructor() {
		this._cues = new pa(), this._overlayEl = null, this._visual = "none", this._effect = null, this._strengthAnimations = [];
	}
	apply(e, t, n = {}) {
		this._removeEffect(), this._overlayEl = e;
		let r = Re(String(t || "none")), i = v(r), [a, o] = r.split(":"), [s, c] = i.split(":"), l = e.classList.contains("vn-lite");
		if (this._visual = l || a === "none" ? "none" : r, this._effectSettings = n, this._syncForeground(n), this._setSceneLayers(l ? null : e), l || a === "none") return;
		e.classList.add(`vn-vfx-${a}`), o && o !== "all" && e.classList.add(`vn-vfx-${a}-${o}`), e.classList.add(`vn-vfx-${s}`), c && c !== "all" && e.classList.add(`vn-vfx-${s}-${c}`), this._ensureFXLayers(e), this._syncMonochrome(n), this._syncHologramScan(n), this._syncFlashlight(n), this._syncVhsInterface(n), this.setLayerAppearance(n), this.setBackgroundEnabled(n.visualBackground !== !1);
		let u = Ko.get(i) ?? (Go.has(i) ? null : Ko.get(s));
		u && (this._effect = new u(), this._effect.start(e, c, s, n)), this._cues.start(e, s, c, n);
	}
	setEffectSettings(e) {
		this._effectSettings = e, this._syncForeground(e), this._syncMonochrome(e), this._syncHologramScan(e), this._syncFlashlight(e), this._syncVhsInterface(e), this._cues.setSettings(e), this._effect?.setSettings?.(e), this._backgroundEffect?.setSettings?.(e), this._grade?.setSettings(e);
	}
	_syncForeground({ visualForeground: e = !1 } = {}) {
		let t = this._visual !== "none" && !this._overlayEl?.classList.contains("vn-lite");
		this._overlayEl?.classList.toggle("vn-visual-fg", t && e === !0 && Fe(this._visual));
	}
	_syncMonochrome({ monochromeAmount: e = 100 }) {
		if (this._visual !== "monochrome") return;
		let t = this._overlayEl.style;
		e > 0 ? t.setProperty("--vn-monochrome-filter", `grayscale(${e}%)`) : t.removeProperty("--vn-monochrome-filter");
	}
	_syncHologramScan({ hologramScanColor: e = D.hologramScanColor.initial }) {
		if (this._visual !== "hologram") return;
		let { classList: t, style: n } = this._overlayEl, r = e !== D.hologramScanColor.initial;
		t.toggle("vn-vfx-hologram-custom-scan", r), r ? n.setProperty("--vn-hologram-scan-color", e) : n.removeProperty("--vn-hologram-scan-color");
	}
	_syncVhsInterface(e) {
		if (!Object.hasOwn(zn, this._visual)) return;
		let t = zn[this._visual];
		this._overlayEl.classList.toggle("vn-vfx-vhs-hide-ui", (e[t] ?? D[t].initial) === !1);
	}
	_syncFlashlight({ flashlightTilt: e = D.flashlightTilt.initial, flashlightWidth: t = D.flashlightWidth.initial }) {
		if (this._visual !== "flashlight") return;
		let { style: n } = this._overlayEl;
		n.setProperty("--vn-flashlight-tilt", `${e}deg`), n.setProperty("--vn-flashlight-width", String(t / 100));
	}
	setLayerAppearance({ visualLayerStrength: e = 100, visualTintColor: t = "#ffffff", visualTintStrength: n = 0, visualBrightness: r, visualContrast: i, visualSaturation: a, visualTemperature: o = 0 }) {
		let s = this._overlayEl;
		if (!s || this._visual === "none") return;
		s.style.setProperty("--vn-visual-layer-tint", gn(t, n));
		let c = Sn({
			brightness: r,
			contrast: i,
			saturation: a
		}, Cn(o));
		if (s.style.setProperty("--vn-visual-layer-grade", c.join(" ")), e === 100) {
			this._clearStrength();
			return;
		}
		s.style.setProperty("--vn-visual-layer-strength", String(e / 100));
		let l = `opacity(${e}%)`, u = [{ filter: l }, { filter: l }];
		this._strengthAnimations.length ? this._strengthAnimations.forEach((e) => e.effect.setKeyframes(u)) : this._strengthAnimations = Array.from(s.querySelectorAll(Wo), (e) => {
			let t = new KeyframeEffect(e, u, {
				duration: 1,
				fill: "both",
				composite: "add"
			}), n = new Animation(t, document.timeline);
			return n.currentTime = 0, n;
		});
	}
	setBackgroundEnabled(e) {
		let t = this._overlayEl;
		if (!t || this._visual === "none") return;
		if (t.classList.toggle("vn-visual-plain-background", !e), !e) {
			this._stopBackgroundEffects();
			return;
		}
		let n = v(this._visual), [r, i] = n.split(":");
		!this._grade && (qo.has(n) || qo.has(r)) && (this._grade = new bo(), this._grade.start(t, i, r, this._effectSettings));
		let a = Go.get(n) ?? Go.get(r);
		a && !this._backgroundEffect && (this._backgroundEffect = new a(), this._backgroundEffect.start(t, i, r, this._effectSettings));
	}
	_clearStrength() {
		this._strengthAnimations.forEach((e) => e.cancel()), this._strengthAnimations = [], this._overlayEl?.style.removeProperty("--vn-visual-layer-strength");
	}
	_stopBackgroundEffects() {
		this._grade?.stop(), this._grade = null, this._backgroundEffect?.stop(), this._backgroundEffect = null;
	}
	remove() {
		this._setSceneLayers(null), this._removeEffect();
	}
	_removeEffect() {
		if (this._effect?.stop(), this._effect = null, this._stopBackgroundEffects(), this._clearStrength(), this._overlayEl?.style.removeProperty("--vn-visual-layer-tint"), this._overlayEl?.style.removeProperty("--vn-visual-layer-grade"), this._overlayEl?.style.removeProperty("--vn-monochrome-filter"), this._overlayEl?.style.removeProperty("--vn-hologram-scan-color"), this._overlayEl?.style.removeProperty("--vn-flashlight-tilt"), this._overlayEl?.style.removeProperty("--vn-flashlight-width"), this._overlayEl?.classList.remove("vn-visual-fg"), this._cues.stop(), this._overlayEl) {
			this._overlayEl.classList.remove("vn-visual-plain-background");
			for (let e of [...this._overlayEl.classList]) e.startsWith("vn-vfx-") && this._overlayEl.classList.remove(e);
		}
	}
	destroy() {
		this.remove(), this._overlayEl = null, this._visual = "none";
	}
	get current() {
		return this._visual;
	}
	_setSceneLayers(e) {
		if (e && this._scenePaint?.overlay === e || (this._scenePaint?.renderer?.stop(), this._scenePaint = null, !e)) return;
		let t = this._scenePaint = { overlay: e };
		import("./pixi-scene-layers-DwVKfOFe.js").then(async ({ PixiSceneLayers: n }) => {
			this._scenePaint === t && (t.renderer = new n(), await t.renderer.start(e));
		}).catch((e) => {
			this._scenePaint === t && (t.renderer?.stop(), console.error("VN: Pixi scene layers failed to start", e));
		});
	}
	_ensureFXLayers(e) {
		let t = e.querySelector(".vn-bg-layer"), n = t?.closest(".vn-orbit-stage, .vn-frame-media") ?? t, r = n?.parentElement === e ? n.nextSibling : null;
		for (let t of Ho) if (!e.querySelector(`.${t}`)) {
			let n = document.createElement("div");
			n.className = t, r ? e.insertBefore(n, r) : e.prepend(n);
		}
		for (let t of Uo) {
			let n = e.querySelector(`.${t}`);
			if (n && !n.querySelector(":scope > .vn-fx-before")) for (let e of ["before", "after"]) {
				let t = document.createElement("span");
				t.className = `vn-fx-${e}`, t.setAttribute("aria-hidden", "true"), n.appendChild(t);
			}
		}
	}
}, Yo = class e {
	_overlayEl;
	_bgLayer;
	_mouseX;
	_mouseY;
	_currentX;
	_currentY;
	_zoomStart;
	_active;
	_enabled;
	_maxShift;
	_frameZoom;
	_frameDrift;
	_motionPreference;
	_kbEnabled;
	_kbDirectionX;
	_kbDirectionY;
	_kbOffsetX;
	_kbOffsetY;
	_isAnimated;
	_lastTransform;
	_rafId;
	_boundMouseMove;
	_camera;
	static DEFAULT_SHIFT = 12;
	static BASE_SCALE = 1.03;
	static MAX_ZOOM_EXTRA = .05;
	static ZOOM_DURATION = 120;
	static LERP_FACTOR = .03;
	static KB_SPEED = 6e-7;
	static KB_MAX = .25;
	constructor() {
		this._overlayEl = null, this._bgLayer = null, this._mouseX = .5, this._mouseY = .5, this._currentX = .5, this._currentY = .5, this._zoomStart = 0, this._active = !1, this._rafId = null, this._boundMouseMove = null, this._enabled = !0, this._maxShift = e.DEFAULT_SHIFT, this._frameZoom = "inherit", this._frameDrift = "inherit", this._motionPreference = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"), this._camera = null, this._kbEnabled = !1, this._kbDirectionX = 0, this._kbDirectionY = 0, this._kbOffsetX = 0, this._kbOffsetY = 0;
	}
	setCameraSystem(e) {
		this._camera = e;
	}
	setOptions({ enabled: e, depth: t, kenBurns: n } = {}) {
		e !== void 0 && (this._enabled = e), t !== void 0 && (this._maxShift = t * .24), n !== void 0 && (this._kbEnabled = n.enabled, !n.enabled || n.direction === "none" ? (this._kbDirectionX = 0, this._kbDirectionY = 0) : n.direction === "random" ? (this._kbDirectionX = Math.random() > .5 ? 1 : -1, this._kbDirectionY = (Math.random() - .5) * .6) : n.direction === "left" ? (this._kbDirectionX = -1, this._kbDirectionY = .15) : n.direction === "right" && (this._kbDirectionX = 1, this._kbDirectionY = -.15), this._kbOffsetX = 0, this._kbOffsetY = 0);
	}
	setFrameMotion({ zoom: e = "inherit", drift: t = "inherit" } = {}) {
		(e !== this._frameZoom || t !== this._frameDrift) && (this._frameZoom = e, this._frameDrift = t, this.resetZoom());
	}
	start(e, t = {}) {
		this.setOptions(t), this._overlayEl = e, this._bgLayer = e.querySelector(".vn-bg-layer"), this._bgLayer && (this._active = !0, this._zoomStart = Date.now(), this._isAnimated = this._checkAnimatedBg(), this._lastTransform = "", this._boundMouseMove = (e) => {
			this._mouseX = e.clientX / window.innerWidth, this._mouseY = e.clientY / window.innerHeight;
		}, document.addEventListener("mousemove", this._boundMouseMove, { passive: !0 }), this._tick());
	}
	stop() {
		this._active = !1, this._boundMouseMove &&= (document.removeEventListener("mousemove", this._boundMouseMove), null), this._rafId &&= (cancelAnimationFrame(this._rafId), null), this._overlayEl = null, this._bgLayer = null;
	}
	resetZoom() {
		this._zoomStart = Date.now(), this._isAnimated = this._checkAnimatedBg(), this._kbOffsetX = 0, this._kbOffsetY = 0;
	}
	get active() {
		return this._active;
	}
	_checkAnimatedBg() {
		if (!this._bgLayer) return !1;
		if (this._bgLayer.querySelector(".vn-bg-video")) return !0;
		let e = this._bgLayer.style.backgroundImage || "";
		return /\.gif(\?|"|$)/i.test(e);
	}
	_tick() {
		if (!this._active) return;
		if (!this._bgLayer?.parentNode) {
			if (this._bgLayer = this._overlayEl?.querySelector(".vn-bg-layer:not([class*=\"vn-bg-transition\"])"), !this._bgLayer) {
				this._rafId = requestAnimationFrame(() => this._tick());
				return;
			}
			this._isAnimated = this._checkAnimatedBg();
		}
		let t = [
			"kaleidoscope",
			"cubes",
			"old_tv",
			"peephole"
		].some((e) => this._overlayEl?.classList.contains(`vn-vfx-${e}`)), n = this._frameZoom === "on", r = this._frameDrift === "left" || this._frameDrift === "right", i = this._overlayEl.hasAttribute("data-frame-contain"), a = this._enabled && !this._isAnimated && !t && !i;
		if (this._motionPreference?.matches || this._overlayEl.classList.contains("minimized") || !(a || n || r)) this._currentX = .5, this._currentY = .5, this._bgLayer.style.transform !== "" && (this._bgLayer.style.transform = ""), this._lastTransform = "";
		else {
			let t = (Date.now() - this._zoomStart) / 1e3, o = Math.min(t / e.ZOOM_DURATION, 1), s = n || a && this._frameZoom === "inherit" ? o * e.MAX_ZOOM_EXTRA : 0, c = (i ? 1 : e.BASE_SCALE) + s, l = this._mouseX - this._currentX, u = this._mouseY - this._currentY;
			if (a && (Math.abs(l) > 5e-4 || Math.abs(u) > 5e-4) && (this._currentX += l * e.LERP_FACTOR, this._currentY += u * e.LERP_FACTOR), a && this._frameDrift === "inherit" && this._kbEnabled && this._kbDirectionX) {
				let t = this._maxShift * e.KB_MAX;
				this._kbOffsetX += this._kbDirectionX * e.KB_SPEED * this._maxShift, this._kbOffsetY += this._kbDirectionY * e.KB_SPEED * this._maxShift, this._kbOffsetX = Math.max(-t, Math.min(t, this._kbOffsetX)), this._kbOffsetY = Math.max(-t, Math.min(t, this._kbOffsetY));
			}
			this._camera?.tick();
			let d = a && this._camera?.getOffset() || {
				dx: 0,
				dy: 0,
				scale: 1
			}, f = r ? (this._frameDrift === "left" ? 1 : -1) * 12 * Math.min(t / 24, 1) : 0, p = (a ? (this._currentX - .5) * this._maxShift : 0) + d.dx + this._kbOffsetX + f, m = (a ? (this._currentY - .5) * this._maxShift : 0) + d.dy + this._kbOffsetY, h = c * d.scale, g = `translate3d(${-p.toFixed(2)}px,${-m.toFixed(2)}px,0) scale(${h.toFixed(4)})`;
			g !== this._lastTransform && (this._bgLayer.style.transform = g, this._lastTransform = g);
		}
		this._rafId = requestAnimationFrame(() => this._tick());
	}
}, Xo = class e {
	static LERP_FACTOR = .018;
	static MAX_SHIFT = 8;
	static SPEAKER_SCALE_BONUS = .015;
	_enabled;
	_targetDx;
	_targetDy;
	_targetScale;
	_currentDx;
	_currentDy;
	_currentScale;
	constructor() {
		this._enabled = !1, this._targetDx = 0, this._targetDy = 0, this._targetScale = 1, this._currentDx = 0, this._currentDy = 0, this._currentScale = 1;
	}
	setEnabled(e) {
		this._enabled = !!e, this._enabled || this.reset();
	}
	onSpeakerChange(t) {
		if (!this._enabled) return;
		if (!t) {
			this._targetDx = 0, this._targetDy = 0, this._targetScale = 1;
			return;
		}
		let n = t.getBoundingClientRect(), r = n.left + n.width / 2, i = n.top + n.height * .3, a = (r - window.innerWidth / 2) / (window.innerWidth / 2), o = (i - window.innerHeight / 2) / (window.innerHeight / 2);
		this._targetDx = a * e.MAX_SHIFT, this._targetDy = o * e.MAX_SHIFT * .4, this._targetScale = 1 + e.SPEAKER_SCALE_BONUS;
	}
	tick() {
		if (!this._enabled) return;
		let t = e.LERP_FACTOR;
		this._currentDx += (this._targetDx - this._currentDx) * t, this._currentDy += (this._targetDy - this._currentDy) * t, this._currentScale += (this._targetScale - this._currentScale) * t;
	}
	getOffset() {
		return this._enabled ? {
			dx: this._currentDx,
			dy: this._currentDy,
			scale: this._currentScale
		} : {
			dx: 0,
			dy: 0,
			scale: 1
		};
	}
	reset() {
		this._targetDx = 0, this._targetDy = 0, this._targetScale = 1, this._currentDx = 0, this._currentDy = 0, this._currentScale = 1;
	}
}, Zo = 3e3, Qo = class {
	_active;
	_particle;
	_visual;
	_look;
	_overlayEl;
	_visualSettings;
	_particles;
	_visualFX;
	_parallax;
	_camera;
	_lights;
	_lightList;
	_lightAngle;
	_visualAngle;
	static PARTICLE_TYPES = At;
	static PARTICLE_LABELS = Rt;
	static PARTICLE_ICONS = lt;
	static PARTICLE_GROUPS = at;
	static PARTICLE_VARIANTS = ht;
	static VISUAL_TYPES = fn;
	static VISUAL_LABELS = De;
	static VISUAL_ICONS = le;
	static VISUAL_VARIANTS = a;
	static VISUAL_GROUPS = te;
	constructor() {
		this._active = !1, this._particle = "particles", this._look = null, this._visual = "none", this._overlayEl = null, this._particles = new aa(), this._visualFX = new Jo(), this._parallax = new Yo(), this._camera = new Xo(), this._lights = new Ot(), this._lightList = [], this._lightAngle = new rt(), this._visualAngle = 0, this._parallax.setCameraSystem(this._camera);
	}
	init(e, t = "particles", n = "none", r = 1, i = "back", a = null, o = 0, s = {}) {
		if (!e) return;
		this._active = !0, this._overlayEl = e, this._visualAngle = Vt(o);
		let c = game.settings.get("player-queue", "liteMode");
		this.setParticles(t, r, i, a), this.setVisual(n, s), this.setLights(this._lightList);
		let l = game.settings.get("player-queue", "parallaxEnabled"), u = game.settings.get("player-queue", "parallaxDepth"), d = game.settings.get("player-queue", "cameraEnabled"), f = game.settings.get("player-queue", "kenBurnsDirection");
		if (this._camera.setEnabled(!!d && !c), this.setFrameMotion(s.frame), c) return;
		let p = {
			enabled: !!l,
			depth: Number(u),
			kenBurns: {
				enabled: f !== "none",
				direction: String(f)
			}
		};
		this._parallax.start(e, p);
	}
	setLights(e) {
		this._lightList = e, this._active && this._overlayEl && (game.settings.get("player-queue", "liteMode") ? this._lights.destroy() : this._lights.apply(this._overlayEl, e));
	}
	prepareLights(e, t, n) {
		return this._lightList = t, this._hasLights(t) ? (this._lights.apply(e, t), Hn(this._lights.ready(), {
			signal: n,
			timeout: Zo
		})) : null;
	}
	warmLights(e, t) {
		let n = this._hasLights(e) ? Ot.warm() : null;
		return n && Hn(n, {
			signal: t,
			timeout: Zo
		});
	}
	stageLights(e, t, n) {
		if (!this._hasLights(e)) return null;
		let r = this._active && this._overlayEl ? this._lights.stage(this._overlayEl, e, t) : Ot.warm();
		return r && Hn(r, {
			signal: n,
			timeout: Zo
		});
	}
	_hasLights(e) {
		return !game.settings.get("player-queue", "liteMode") && e.some((e) => e.visible !== !1);
	}
	setFrameMotion(e) {
		this._parallax.setFrameMotion(e);
	}
	setVisual(e, t = this._visualSettings) {
		if (!this._active || !this._overlayEl) return;
		this._visual = e, this._visualSettings = this._readVisualSettings(t);
		let n = this._renderedVisual();
		this._visualFX.apply(this._overlayEl, n, this._visualSettings), this._lightAngle.set(this._overlayEl, n, this._visualAngle);
	}
	_renderedVisual() {
		return game.settings.get("player-queue", "liteMode") || fe("visual", this._visual) ? "none" : this._visual;
	}
	_readVisualSettings(e = {}) {
		return Object.fromEntries(Object.entries(ne).map(([t, n]) => [t, e[t] ?? n]));
	}
	setVisualAppearance(e) {
		let t = this._visualSettings;
		this._visualSettings = this._readVisualSettings(e);
		let { visualLayerStrength: n, visualBackground: r, visualTintColor: i, visualTintStrength: a } = this._visualSettings;
		(t?.visualLayerStrength !== n || t?.visualTintColor !== i || t?.visualTintStrength !== a || Object.keys(vt).some((e) => t?.[e] !== this._visualSettings?.[e])) && this._visualFX.setLayerAppearance(this._visualSettings), this._visualFX.setEffectSettings(this._visualSettings), t?.visualBackground !== r && this._visualFX.setBackgroundEnabled(r);
	}
	setVisualAngle(e) {
		this._visualAngle = Vt(e), this._active && this._overlayEl && this._lightAngle.set(this._overlayEl, this._renderedVisual(), this._visualAngle);
	}
	setParticles(e, t = 1, n = "back", r) {
		if (!this._active || !this._overlayEl) return;
		this._particle = e, r !== void 0 && (this._look = r);
		let i = this._overlayEl.querySelector(".vn-particles");
		if (!i || game.settings.get("player-queue", "liteMode") || fe("particle", e)) {
			this._particles.clear();
			return;
		}
		let a = n === "mix" ? this._overlayEl.querySelector(".vn-particles-upper") : null;
		this._particles.fill(i, e, t, a, this._look);
	}
	setParticleIntensity(e) {
		this._particles.setIntensity(e);
	}
	setWind(e, t = !0) {
		this._look = {
			...this._look,
			wind: e,
			gusts: t
		}, this._particles.setWind(e, t);
	}
	setParticleAppearance(e, t, n, r, i = this._look?.solidTexture) {
		this._look = {
			...this._look,
			scale: e,
			opacity: t,
			tintColor: n,
			tintStrength: r,
			solidTexture: i
		}, this._particles.setAppearance(e, t, n, r, i);
	}
	setParticleTempo(e) {
		this._look = {
			...this._look,
			tempo: e
		}, this._particles.setTempo(e);
	}
	destroy() {
		this._lightAngle.destroy(), this._active = !1, this._particles.clear(), this._visualFX.destroy(), this._lights.destroy(), this._parallax.stop(), this._camera.reset(), this._overlayEl = null;
	}
	destroyFor(e) {
		this._overlayEl === e && this.destroy();
	}
	onSpeakerChange(e) {
		this._camera.onSpeakerChange(e);
	}
	resetZoom() {
		this._parallax.resetZoom();
	}
	get particleEffect() {
		return this._particle;
	}
	get visualEffect() {
		return this._visual;
	}
	get active() {
		return this._active;
	}
}, U = class {
	static get instance() {
		return j.instance;
	}
	static get available() {
		return !!j.instance;
	}
	static getQueue() {
		return j.instance?.queue ?? this._getFromSettings();
	}
	static _getFromSettings() {
		try {
			return pr.normalize(game.settings.get("player-queue", "queueState")).entries;
		} catch {
			return [];
		}
	}
	static getPriorityData(e) {
		return j.getPriorityData(e);
	}
	static get queueInScene() {
		try {
			return game.settings.get("player-queue", "queueDuringScene") === "top";
		} catch {
			return !0;
		}
	}
	static refreshFloating() {
		j.instance?.updateFloatingQueue();
	}
	static getPriorityIcon(e) {
		return j.priorityIconUrl(e);
	}
	static buildActorIndex(e) {
		let t = /* @__PURE__ */ new Map();
		if (!e?.length) return t;
		for (let n of e) {
			let e = game.users.get(n.id)?.character?.id;
			e && t.set(e, n);
		}
		return t;
	}
	static resolveActorPriority(e, t) {
		if (!this.available || !e) return null;
		let n;
		if (t instanceof Map) n = t.get(e.id);
		else {
			if (!t?.length) return null;
			n = t.find((t) => game.users.get(t.id)?.character?.id === e.id);
		}
		return n ? {
			...this.getPriorityData(n.priority),
			priority: n.priority
		} : null;
	}
	static joinWithPriority(e) {
		rr(e) && this.instance?.joinQueueWithPriority(e);
	}
	static leaveQueue() {
		this.instance?.leaveQueue?.();
	}
	static announceAndRemove(e) {
		this.instance?.announcePlayerAndRemove?.(e);
	}
	static removeFromQueue(e) {
		this.instance?.removePlayerFromQueue?.(e);
	}
}, W = Object.freeze({
	LOCAL: "local",
	SOCKET: "socket",
	RESTORE: "restore",
	PREVIEW: "preview"
});
function $o(e = !0) {
	if (e === !0) return W.LOCAL;
	if (e === !1) return W.PREVIEW;
	if (Object.values(W).includes(e)) return e;
	throw TypeError("Unknown VN scene change source");
}
var es = class e {
	static PUBLIC_KEY = "activeScene";
	static PRIVATE_KEY = "privateActiveScene";
	scene;
	_writes;
	_latest;
	_pending;
	_timer;
	constructor(e) {
		this.scene = e, this._writes = Promise.resolve(), this._latest = /* @__PURE__ */ new Map(), this._pending = null, this._timer = void 0;
	}
	isLocal(e = !0) {
		return $o(e) === W.LOCAL;
	}
	canApply(e = !0) {
		return !this.isLocal(e) || !!game.user.isGM;
	}
	canBroadcast(e = !0) {
		return this.isLocal(e) && !!game.user.isGM && !this.scene._gmOnly;
	}
	canPlayAudio(e = !0) {
		return this.canBroadcast(e);
	}
	setPrivate(e, t = !0) {
		let n = $o(t), r = !!e && !!game.user.isGM && (n === W.LOCAL || n === W.RESTORE), i = r !== this.scene._gmOnly;
		return i && (this.flushPending(), this.scene._cancelScaleEmits?.()), this.scene._gmOnly = r, i;
	}
	emit(e, t, n = !0) {
		return this.canBroadcast(n) ? (this.scene._socketHandler?.emit(e, t), !0) : !1;
	}
	commit(e, t, n = !0, { defer: r = !1, persist: i = !0 } = {}) {
		if (this.isLocal(n) && game.user.isGM && (e && this.emit(e, t, n), i)) return this.persist(n, { defer: r });
	}
	persist(t = !0, { defer: n = !1 } = {}) {
		if (!this.isLocal(t) || !game.user.isGM) return Promise.resolve(!1);
		let { scene: r } = this, i = r.state.isActive ? {
			...r.state.toPayload(),
			sequence: r._sequence.snapshot(),
			presetLink: r._presetLink.snapshot(),
			...r._gmOnly ? { gmOnly: !0 } : {}
		} : {}, a = {
			key: r._gmOnly ? e.PRIVATE_KEY : e.PUBLIC_KEY,
			snapshot: i
		};
		return n ? (this.cancelPending(), this._pending = a, this._timer = setTimeout(() => this.flushPending(), 400), Promise.resolve(!0)) : (this.cancelPending(), this._enqueue(a));
	}
	_enqueue(t) {
		let { key: n, snapshot: i } = t, a = Symbol();
		return this._latest.set(n, a), this._writes = this._writes.then(async () => {
			for (let t = 0; t < 2; t++) try {
				return await game.settings.set(r, n, i), n === e.PUBLIC_KEY && await game.settings.set(r, e.PRIVATE_KEY, {}), this._showFailure(!1), !0;
			} catch (e) {
				if (this._latest.get(n) !== a) return !1;
				if (t === 0) {
					if (await new Promise((e) => setTimeout(e, 200)), this._latest.get(n) !== a) return !1;
					continue;
				}
				return console.error("VN: Failed to persist scene:", e), this._showFailure(!0), globalThis.ui?.notifications?.error(game.i18n.localize("vn.dialog.persistFailure")), !1;
			}
		}), this._writes;
	}
	_showFailure(e) {
		let t = this.scene.$overlay?.[0]?.querySelector(".vn-toolbar");
		if (!t) return;
		let n = t.querySelector(".vn-save-retry");
		if (!e) return n?.remove();
		if (n) return;
		let r = document.createElement("button");
		r.type = "button", r.className = "vn-toolbar-btn vn-save-retry", r.title = game.i18n.localize("vn.dialog.retrySave"), r.setAttribute("aria-label", r.title), r.innerHTML = "<i class=\"fas fa-triangle-exclamation\"></i>", r.onclick = () => this.persist(), t.prepend(r);
	}
	cancelPending() {
		clearTimeout(this._timer), this._timer = void 0, this._pending = null;
	}
	flushPending() {
		let e = this._pending;
		return this.cancelPending(), e ? this._enqueue(e) : this._writes;
	}
	whenIdle() {
		return this.flushPending();
	}
	savedScene() {
		if (game.user.isGM) {
			let t = game.settings.get(r, e.PRIVATE_KEY);
			if (Kn(t) && t.gmOnly) return t;
		}
		let t = game.settings.get(r, e.PUBLIC_KEY);
		return Kn(t) ? t : void 0;
	}
}, ts = {
	offset: (e) => typeof e == "number" && Number.isFinite(e) && e >= 0,
	paused: Yn,
	level: (e) => typeof e == "number" && Number.isFinite(e) && e >= 0 && e <= 1,
	uuid: Zn,
	cue: Yn,
	playing: Yn,
	tokenId: Zn,
	position: (e) => e == null || Se.includes(e),
	active: Yn,
	scale: pe.portraitScale,
	enabled: Yn,
	flip: Yn,
	particle: pe.particleEffect,
	visual: pe.visualEffect,
	layer: pe.particlesLayer,
	intensity: pe.particleIntensity,
	depth: pe.particleDepth,
	wind: pe.particleWind,
	angle: pe.visualAngle,
	gusts: pe.particleGusts,
	wrap: pe.particleWrap,
	settings: Oe,
	visualSettings: y,
	portraitSettings: Kn,
	frameSettings: ue,
	visibility: Zn,
	fx: (e) => typeof e == "string" && Nn.includes(e),
	urls: Array.isArray
}, G = W.SOCKET, ns = (e) => Object.entries(e).every(([e, t]) => !Object.hasOwn(ts, e) || ts[e](t));
function K(e, t, n = ns) {
	return {
		gmOnly: !0,
		required: e,
		validate: n,
		execute: t
	};
}
var rs = class e {
	static SCHEMA = {
		sceneTransport: K([
			"uuid",
			"offset",
			"paused"
		], (e, t) => e._audio.transport(t)),
		sceneVolume: K(["uuid", "level"], (e, t) => e._audio.volume(t.uuid, t.level)),
		sceneAudio: K([
			"uuid",
			"cue",
			"playing"
		], (e, t) => e._audio.control(t)),
		open: K([
			"leftIds",
			"centerIds",
			"rightIds"
		], (e, t) => e.createScene(t, G), pn),
		close: K([], (e) => e.closeScene(G)),
		setSpeaker: K(["tokenId"], (e, t) => {
			t.active === void 0 ? e.setActiveSpeaker(t.tokenId, G, t.position) : e._applyExplicitSpeaker(t.tokenId, t.position, t.active);
		}),
		updateScene: K([
			"leftIds",
			"centerIds",
			"rightIds"
		], (e, t) => {
			e.updateSceneLayout(t, G, { replaySceneSounds: t.replaySceneSounds === !0 }), t.portraitScale != null && e.setPortraitScale(Number(t.portraitScale), G);
		}, pn),
		minimize: K([], (e) => e.setMinimized(!0, G, !0, !0)),
		maximize: K([], (e) => e.setMinimized(!1, G, !0, !0)),
		flipPortrait: K(["tokenId", "flip"], (e, t) => e.applyFlip(t.tokenId, !!t.flip, G)),
		setPortraitScale: K(["scale"], (e, t) => e.setPortraitScale(Number(t.scale), G)),
		setCharacterScale: K(["tokenId", "scale"], (e, t) => e.setCharacterScale(t.tokenId, Number(t.scale), G)),
		setExclusiveSpeaker: K(["tokenId"], (e, t) => e.setExclusiveSpeaker(t.tokenId, G)),
		setBackgroundOverlay: K(["enabled"], (e, t) => e.setBackgroundOverlay(!!t.enabled, G)),
		setVignette: K(["enabled"], (e, t) => e.setVignette(!!t.enabled, G)),
		setGroundFog: K(["enabled"], (e, t) => e.setGroundFog(!!t.enabled, G)),
		setFrameSettings: K(["frameSettings"], (e, t) => e.setFrameSettings(t.frameSettings, G)),
		shakeFrame: K([], (e) => e.shakeFrame(G)),
		setParticleEffect: K(["particle"], (e, t) => e.setParticleEffect(t.particle, G)),
		setVisualEffect: K(["visual"], (e, t) => e.setVisualEffect(t.visual, G)),
		setParticlesLayer: K(["layer"], (e, t) => e.setParticlesLayer(t.layer, G)),
		setParticleIntensity: K(["intensity"], (e, t) => e.setParticleIntensity(Number(t.intensity), G)),
		setParticleDepth: K(["depth"], (e, t) => e.setParticleDepth(t.depth, G)),
		setParticleWind: K(["wind"], (e, t) => e.setParticleWind(Number(t.wind), G)),
		setVisualAngle: K(["angle"], (e, t) => e.setVisualAngle(t.angle, G)),
		setVisualSettings: K(["visualSettings"], (e, t) => e.setVisualSettings(t.visualSettings, G)),
		setParticleGusts: K(["gusts"], (e, t) => e.setParticleGusts(!!t.gusts, G)),
		setParticleWrap: K(["wrap"], (e, t) => e.setParticleWrap(t.wrap, G)),
		setParticleSettings: K(["settings"], (e, t) => e.setParticleSettings(t.settings, G)),
		setVisibility: K(["tokenId", "visibility"], (e, t) => e.applyVisibility(t.tokenId, t.visibility, G)),
		setPortraitEffect: K(["tokenId", "fx"], (e, t) => e.setPortraitEffect(t.tokenId, t.fx, G, t.portraitSettings)),
		preload: K(["urls"], (e, t) => e.preloadImages(t.urls.filter(Zn).slice(0, 200))),
		reportStatus: K([], (e) => e._clientStatus.request())
	};
	_scene;
	_socket;
	constructor(e, t) {
		this._scene = e, this._socket = t;
	}
	get socket() {
		return this._socket;
	}
	set socket(e) {
		this._socket = e;
	}
	emit(e, t) {
		this._socket ? this._socket.executeForEveryone("vnScene", {
			action: e,
			payload: t ?? {},
			sender: game.user.id
		}) : console.error("VN socket not available");
	}
	handle(t, n) {
		if (!n || !t || typeof t != "object" || !("action" in t) || typeof t.action != "string" || n === game.user.id) return;
		if (!Object.hasOwn(e.SCHEMA, t.action)) {
			console.warn(`[VN] Unknown socket action: ${t.action}`);
			return;
		}
		let r = t.action, i = e.SCHEMA[r];
		if (i.gmOnly && !game.users.get(n)?.isGM) {
			console.warn(`[VN] Non-GM user tried to send: ${t.action}`);
			return;
		}
		let a = ("payload" in t ? t.payload : null) ?? {};
		if (typeof a != "object" || Array.isArray(a)) {
			console.warn(`[VN] Invalid payload for ${t.action}`);
			return;
		}
		let o = i.required?.filter((e) => !Object.hasOwn(a, e) || Reflect.get(a, e) === void 0) ?? [];
		o.length ? console.warn(`[VN] Missing fields for ${t.action}:`, o) : i.validate(a) ? this._execute(r, a) : console.warn(`[VN] Invalid payload types for ${t.action}`);
	}
	_execute(t, n) {
		return (0, e.SCHEMA[t]?.execute)?.(this._scene, n);
	}
}, is = class {
	constructor() {
		this._entries = /* @__PURE__ */ new Map();
	}
	toggle(e, t, n, r = null) {
		let i = t.hidden;
		if (this._remove(n), t.hidden = !i, !i) return;
		r?.();
		let a = (r) => {
			e.contains(r.target) || (t.hidden = !0, this._remove(n));
		}, o = setTimeout(() => document.addEventListener("click", a, !0), 0);
		this._entries.set(n, {
			listener: a,
			timer: o
		});
	}
	_remove(e) {
		let t = this._entries.get(e);
		t && (clearTimeout(t.timer), document.removeEventListener("click", t.listener, !0), this._entries.delete(e));
	}
	clear() {
		for (let e of this._entries.keys()) this._remove(e);
	}
}, q = (e) => game.i18n.localize(e), as = (e) => Math.floor(e / 60) + ":" + String(Math.floor(e % 60)).padStart(2, "0"), os = class {
	_scene;
	_playing;
	_draftMusic;
	_draftCues;
	_monitor;
	_cues;
	_failed;
	_once;
	_pausedSounds;
	_playback;
	_playbackRevision;
	_pickers;
	_namespace;
	_timer;
	constructor(e) {
		this._scene = e, this._playing = /* @__PURE__ */ new Map(), this._draftMusic = /* @__PURE__ */ new Map(), this._draftCues = /* @__PURE__ */ new Map(), this._monitor = /* @__PURE__ */ new Map(), this._cues = /* @__PURE__ */ new Map(), this._failed = /* @__PURE__ */ new Set(), this._once = /* @__PURE__ */ new Set(), this._pausedSounds = null, this._playback = Promise.resolve(), this._playbackRevision = 0, this._pickers = new is(), this._namespace = null;
	}
	get music() {
		return this._scene._gmOnly ? this._draftMusic : this._playing;
	}
	get cues() {
		return this._scene._gmOnly ? this._draftCues : this._cues;
	}
	_voice(e, t = !1) {
		let n = (t ? this._cues : this._playing).get(e);
		return this._scene._gmOnly ? (t ? this._draftCues : this._draftMusic).get(e) ?? ((n && this._monitor.get(n))?.hidden ? void 0 : n) : n;
	}
	_override(e, t, n) {
		let r = (t ? this._cues : this._playing).get(e), i = r && this._monitor.get(r);
		r && !i?.hidden && (this._monitor.set(r, {
			level: i?.level ?? r.level,
			hidden: n === void 0
		}), r.setVolume(n ?? 0));
	}
	clearDraft() {
		for (let e of [this._draftMusic, this._draftCues]) {
			for (let t of e.values()) t.stop();
			e.clear();
		}
		for (let [e, t] of this._monitor) e.setVolume(t.level);
		this._monitor.clear();
	}
	get currentMusicUuid() {
		return [...this._playing.values()].find((e) => e.track.loop)?.track.uuid ?? null;
	}
	start(e) {
		if (e) return this.transition([{
			uuid: e,
			loop: !0
		}]);
	}
	stop(e = !1) {
		return this.silence(), this._schedule([], { resumePaused: e });
	}
	transition(e, { replayOnce: t = !1 } = {}) {
		return typeof e == "string" && (e = [{
			uuid: e,
			loop: !0
		}]), this._schedule(e ?? [], {
			resumePaused: !0,
			replayOnce: t
		});
	}
	observe(e, { restore: t = !1, replayOnce: n = !1 } = {}) {
		if (++this._playbackRevision, t && game.user.isGM && e.some((e) => e.loop && !e.muted) && !this._pausedSounds) try {
			let e = JSON.parse(sessionStorage.getItem(this._pauseKey()) ?? "null");
			Array.isArray(e) && (this._pausedSounds = e.filter((e) => Kn(e) && typeof e.uuid == "string" && (e.pausedTime === null || typeof e.pausedTime == "number")));
		} catch {}
		this._render(e, {
			restore: t,
			replayOnce: n
		});
	}
	_set(e, t, n) {
		let { uuid: r } = t;
		if (e.get(r)?.stop(), e.delete(r), e === this._playing && this._failed.delete(r), n) {
			let n = new We();
			e.set(r, n), n.play(t, () => {
				e.get(r) === n && (n.failed && e === this._playing && this._failed.add(r), this._monitor.delete(n), e.delete(r), this.updatePanel());
			});
		}
		this.updatePanel();
	}
	_render(e, { replayOnce: t = !1, restore: n = !1 } = {}) {
		for (let t of this._playing.keys()) e.some((e) => e.uuid === t && !e.muted) || this._set(this._playing, {
			uuid: t,
			loop: !1
		}, !1);
		this.syncCues(t), this._renderTracks(e, t, n), this.updatePanel();
	}
	syncCues(e = !1, t = this._cues) {
		for (let n of t.keys()) (e || !this._scene.state.soundCues?.some((e) => e.uuid === n)) && this._set(t, {
			uuid: n,
			loop: !1
		}, !1);
	}
	_renderTracks(e, t, n) {
		for (let r of e) {
			let e = this._playing.get(r.uuid);
			r.muted || (e && e.track.volume !== r.volume && (e.setVolume(Yt(r)), e.track = {
				...e.track,
				volume: r.volume
			}), !r.loop && (n || !t && this._once.has(r.uuid)) || r.loop && e?.track.loop || this._set(this._playing, r, !0));
		}
		this._once = new Set(e.filter((e) => !e.loop).map((e) => e.uuid));
	}
	silence() {
		++this._playbackRevision;
		for (let e of [...this._playing.values(), ...this._cues.values()]) e.stop();
		this._playing.clear(), this._cues.clear(), this._failed.clear(), this._once.clear();
	}
	musicStatus() {
		let e = n(this._scene.state).filter((e) => e.loop && !e.muted);
		if (!e.length) return "idle";
		if (game.audio.locked) return "locked";
		if (e.some((e) => Ve(ot(e.uuid)) <= 0)) return "muted";
		if (e.some((e) => this._failed.has(e.uuid))) return "failed";
		let t = e.map((e) => this._playing.get(e.uuid));
		return t.some((e) => !e?.loaded) ? "loading" : t.every((e) => e.paused) ? "paused" : "playing";
	}
	_schedule(e, t) {
		let n = ++this._playbackRevision, r = structuredClone(e);
		return this._playback = this._playback.then(() => {
			if (n === this._playbackRevision) return this._applyTracks(r, t);
		}).catch((e) => console.error("[VN] Failed to update scene audio:", e)), this._playback;
	}
	async _updateSound(e, t) {
		try {
			return t.playing ? await e.parent.update({
				playing: !0,
				sounds: [{
					_id: e.id,
					...t
				}]
			}) : await e.update(t), !0;
		} catch (t) {
			return console.error("[VN] Failed to update playlist sound:", e.id, t), !1;
		}
	}
	_pauseKey() {
		return `player-queue.audio.${game.world?.id}.${game.user.id}`;
	}
	_savePaused() {
		try {
			this._pausedSounds?.length ? sessionStorage.setItem(this._pauseKey(), JSON.stringify(this._pausedSounds)) : sessionStorage.removeItem(this._pauseKey());
		} catch {}
	}
	async _applyTracks(e, { resumePaused: t, replayOnce: n }) {
		let r = e.some((e) => e.loop && !e.muted && Te(e.uuid)?.sound.path);
		if (this._render(e, { replayOnce: n }), r && this._pausedSounds === null) {
			this._pausedSounds = [];
			for (let e of game.playlists.contents) for (let t of e.sounds.contents) {
				let n = `Playlist.${e.id}.PlaylistSound.${t.id}`;
				if (!t.playing) continue;
				let r = t.sound?.currentTime ?? t.pausedTime ?? null;
				await this._updateSound(t, {
					playing: !1,
					pausedTime: r
				}) && (this._pausedSounds.push({
					uuid: n,
					pausedTime: r
				}), this._savePaused());
			}
		}
		if (t && !r && this._pausedSounds) {
			let e = [];
			for (let t of this._pausedSounds) {
				let n = Te(t.uuid)?.sound;
				n && !n.playing && n.pausedTime === t.pausedTime && (await this._updateSound(n, {
					playing: !0,
					pausedTime: t.pausedTime
				}) || e.push(t));
			}
			this._pausedSounds = e.length ? e : null, this._savePaused();
		}
	}
	_musicRow(e) {
		let t = x(e.uuid), n = this._voice(e.uuid), r = n && !n.paused, i = x(Te(e.uuid)?.sound.name || q("vn.dialog.cueMissing")), a = q(r ? "vn.sounds.pause" : n ? "vn.sounds.resume" : "vn.sounds.play"), o = Ut(n?.level ?? Yt(e));
		return `<div class="vn-live-track" data-uuid="${t}">
            <div class="vn-live-title"><span title="${i}">${i}</span><small>${q(e.loop ? "vn.dialog.musicLoop" : "vn.dialog.musicOnce")}</small></div>
            <div class="vn-live-controls">
                <button type="button" class="vn-sound-item${r ? " playing" : ""}" data-cue="false" data-uuid="${t}" title="${a}" aria-label="${a}">
                    <i class="fas ${r ? "fa-pause" : "fa-play"}"></i></button>
                <button type="button" class="vn-track-stop" title="${q("vn.sounds.stop")}" aria-label="${q("vn.sounds.stop")}"${n ? "" : " disabled"}><i class="fas fa-stop"></i></button>
                <input class="vn-track-seek" type="range" min="0" max="1" value="0" step="any" disabled aria-label="${q("vn.sounds.seek")}">
                <output>0:00 / –:–</output>
            </div>
            <label class="vn-live-volume" title="${q("vn.dialog.layerVolume")}"><i class="fas fa-volume-low"></i>
                <input type="range" min="0" max="100" value="${o}" data-uuid="${t}" aria-label="${q("vn.dialog.layerVolume")}"><output>${o}%</output>
            </label>
        </div>`;
	}
	_items() {
		let { state: e } = this._scene, t = n(e).map((e) => this._musicRow(e)).join(""), r = (e.soundCues ?? []).map((e) => {
			let t = !!this._voice(e.uuid, !0), n = x(e.label || Te(e.uuid)?.sound.name || q("vn.dialog.cueMissing"));
			return `<button type="button" class="vn-sound-item${t ? " playing" : ""}" data-cue="true" data-uuid="${x(e.uuid)}" title="${n}" aria-pressed="${t}">
                <i class="fas ${t ? "fa-stop-circle" : "fa-play-circle"}"></i><span>${n}</span></button>`;
		}).join("");
		if (!t && !r) return "";
		let i = (e, t) => `<div class="vn-sounds-picker-header"><i class="fas ${e}"></i> ${q(t)}</div>`;
		return (this._scene._gmOnly ? `<div class="vn-live-private">${q("vn.sounds.private")}</div>` : "") + (t ? `<section>${i("fa-music", "vn.sounds.music")}${t}</section>` : "") + (r ? `<section>${i("fa-volume-up", "vn.sounds.cues")}${r}</section>` : "");
	}
	buildToolbarHTML() {
		let e = this._items();
		return `<div class="vn-sounds-wrap"${e ? "" : " hidden"}>
            <button type="button" class="vn-toolbar-btn vn-sounds-btn" title="${q("vn.sounds.buttonTitle")}"><i class="fas fa-volume-up"></i></button>
            <div class="vn-sounds-picker" hidden><div class="vn-sounds-list">${e}</div></div>
        </div>`;
	}
	_progress(e) {
		for (let t of e.querySelectorAll(".vn-live-track")) {
			let e = this._voice(t.dataset.uuid), n = t.querySelector(".vn-track-seek");
			if (n.dataset.scrubbing) continue;
			let r = e?.duration ?? 0, i = e?.position ?? 0;
			n.disabled = !r, n.max = String(r || 1), n.value = String(i), n.nextElementSibling.textContent = as(i) + " / " + (r ? as(r) : "–:–");
		}
	}
	updatePanel() {
		let e = this._scene.$overlay?.[0]?.querySelector(".vn-sounds-wrap");
		if (!e) return;
		let t = this._items();
		e.hidden = !t;
		let n = e.querySelector(".vn-sounds-picker");
		t || (n.hidden = !0), e.querySelector(".vn-sounds-list").innerHTML = t, n.hidden || this._progress(n);
	}
	transport({ uuid: e, offset: t, paused: r }, i = !1) {
		let { state: a, _gmOnly: o } = this._scene;
		if (!a.isActive || (i ? !game.user.isGM : o)) return;
		let s = n(a).find((t) => t.uuid === e);
		if (!s) return;
		if (!this.music.has(e)) {
			if (!this._voice(e) && (r || s.muted)) return;
			o && this._override(e, !1), this._set(this.music, s, !0);
		}
		let c = this.music.get(e)?.transport(t, r);
		return i && !o && this._scene.emitSocketEvent("sceneTransport", {
			uuid: e,
			offset: t,
			paused: r
		}), this.updatePanel(), c;
	}
	_monitorVolume(e, t) {
		let n = this.music.get(e);
		n ? n.setVolume(t) : this._scene._gmOnly && this._override(e, !1, t);
	}
	volume(e, t, r = !1) {
		let { state: i } = this._scene;
		if (!i.isActive || (r ? !game.user.isGM : this._scene._gmOnly)) return;
		let a = n(i);
		if (!a.some((t) => t.uuid === e)) return;
		i.musicTracks = a.map((n) => n.uuid === e ? {
			...n,
			volume: t
		} : n);
		let o = this.music.get(e);
		o && (o.track = {
			...o.track,
			volume: t
		}), this._monitorVolume(e, t), r ? (this._scene._gmOnly || this._scene.emitSocketEvent("sceneVolume", {
			uuid: e,
			level: t
		}), this._scene._changes.persist()) : this.updatePanel();
	}
	playCue(e) {
		this.toggle(e, !0);
	}
	toggle(e, t) {
		if (!game.user.isGM) return;
		let n = !this._voice(e, t);
		this.control({
			uuid: e,
			cue: t,
			playing: n
		}, !0), this._scene._gmOnly || this._scene.emitSocketEvent("sceneAudio", {
			uuid: e,
			cue: t,
			playing: n
		});
	}
	control({ uuid: e, cue: t, playing: r }, i = !1) {
		let a = this._scene.state;
		if (!a.isActive || (i ? !game.user.isGM : this._scene._gmOnly)) return;
		let o = n(a), s = (t ? a.soundCues : o)?.find((t) => t.uuid === e);
		s && (this._scene._gmOnly ? (this._override(e, t), this._set(t ? this.cues : this.music, {
			...s,
			loop: !t && "loop" in s && s.loop
		}, r)) : !t && "loop" in s && s.loop ? (a.musicTracks = o.map((e) => e === s ? {
			...e,
			muted: !r
		} : e), i ? (this.transition(a.musicTracks), this._scene._changes.persist()) : this.observe(a.musicTracks)) : this._set(t ? this._cues : this._playing, {
			...s,
			loop: !1
		}, r));
	}
	attachListeners(e) {
		this.detachListeners();
		let t = this._namespace = e + "Audio";
		$(document).on(`click${t}`, ".vn-sounds-btn", (e) => {
			e.stopPropagation();
			let t = e.currentTarget.closest(".vn-sounds-wrap"), n = t?.querySelector(".vn-sounds-picker");
			t && n && (clearInterval(this._timer), this._pickers.toggle(t, n, "sounds", () => {
				this.updatePanel(), this._timer = setInterval(() => {
					n.hidden || !n.isConnected ? clearInterval(this._timer) : this._progress(n);
				}, 250);
			}));
		}), $(document).on(`input${t} change${t}`, ".vn-live-volume input", (e) => {
			let t = e.currentTarget, n = t.dataset.uuid;
			t.nextElementSibling.textContent = t.value + "%";
			let r = Mt(t.valueAsNumber);
			e.type === "input" ? this._monitorVolume(n, r) : this.volume(n, r, !0);
		}), $(document).on(`click${t}`, ".vn-sound-item", (e) => {
			let { uuid: t, cue: n } = e.currentTarget.dataset;
			if (!t) return;
			let r = n === "false" && this._voice(t);
			r ? this.transport({
				uuid: t,
				offset: r.position,
				paused: !r.paused
			}, !0) : this.toggle(t, n === "true");
		}), $(document).on(`click${t}`, ".vn-track-stop", (e) => {
			let t = e.currentTarget.closest(".vn-live-track").dataset.uuid;
			this._voice(t) && this.toggle(t, !1);
		}), $(document).on(`input${t} change${t}`, ".vn-track-seek", (e) => {
			let t = e.currentTarget, n = t.closest(".vn-live-track").dataset.uuid, r = this._voice(n);
			if (!r?.duration) return;
			let i = t.valueAsNumber;
			e.type === "input" ? (t.dataset.scrubbing = "true", t.nextElementSibling.textContent = as(i) + " / " + as(r.duration)) : (delete t.dataset.scrubbing, this.transport({
				uuid: n,
				offset: i,
				paused: r.paused
			}, !0));
		});
	}
	detachListeners() {
		clearInterval(this._timer), this._namespace && $(document).off(this._namespace), this._namespace = null, this._pickers.clear();
	}
}, ss = [
	"idle",
	"playing",
	"paused",
	"loading",
	"locked",
	"muted",
	"failed"
], cs = [
	"ok",
	"loading",
	"failed"
], ls = {
	idle: "idle",
	playing: "ok",
	paused: "ok",
	loading: "warn",
	locked: "bad",
	muted: "bad",
	failed: "bad"
}, us = {
	ok: "ok",
	loading: "warn",
	failed: "bad"
}, ds = 1500, fs = 1e4, ps = (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 ? Math.min(e, 9999) : null;
function ms(e) {
	if (!Kn(e)) return null;
	let { open: t, music: n, assets: r } = e, i = ps(e.pending), a = ps(e.failed);
	return typeof t != "boolean" || i === null || a === null || !ss.includes(n) || !cs.includes(r) ? null : {
		open: t,
		music: n,
		assets: r,
		pending: i,
		failed: a
	};
}
function hs(e) {
	return e.report ? e.stale ? "stale" : e.report.open ? "live" : "closed" : "none";
}
var gs = class {
	_scene;
	_reports = /* @__PURE__ */ new Map();
	_timer;
	_sent = {
		host: "",
		key: "",
		at: 0
	};
	_announced = !1;
	onChange = null;
	constructor(e) {
		this._scene = e;
	}
	start() {
		this._reports.clear(), clearInterval(this._timer), this._timer = setInterval(() => this.tick(), ds), this.tick();
	}
	stop() {
		clearInterval(this._timer), this._timer = void 0;
		let e = game.users?.activeGM;
		this._announced && e && !e.isSelf && this._send(e.id, {
			open: !1,
			music: "idle",
			assets: "ok",
			pending: 0,
			failed: 0
		}), this._announced = !1, this._sent = {
			host: "",
			key: "",
			at: 0
		}, this._reports.clear();
	}
	request() {
		this._sent.key = "", this.tick();
	}
	collect() {
		let { pending: e, failed: t } = T.progress();
		return {
			open: !0,
			music: this._scene._audio.musicStatus(),
			assets: t ? "failed" : e ? "loading" : "ok",
			pending: e,
			failed: t
		};
	}
	tick() {
		let e = game.users?.activeGM;
		if (!this._scene.state.isActive) return;
		if (!e || e.isSelf) {
			this.onChange?.();
			return;
		}
		if (this._scene._gmOnly) return;
		let t = this.collect(), n = JSON.stringify(t), r = Date.now(), { host: i, key: a, at: o } = this._sent;
		i === e.id && a === n && r - o < fs || this._send(e.id, t);
	}
	_send(e, t) {
		let n = this._scene._socketHandler?.socket;
		n && (this._sent = {
			host: e,
			key: JSON.stringify(t),
			at: Date.now()
		}, this._announced = t.open, n.executeAsUser("vnClientStatus", e, t).catch((e) => console.debug("[VN] client status was not delivered", e)));
	}
	receive(e, t) {
		if (!game.users.activeGM?.isSelf || !t || t === game.user.id || !game.users.get(t)) return {
			ok: !1,
			reason: "invalid"
		};
		let n = ms(e);
		return n ? (this._reports.set(t, {
			report: n,
			at: Date.now()
		}), this.onChange?.(), { ok: !0 }) : {
			ok: !1,
			reason: "invalid"
		};
	}
	rows(e = Date.now()) {
		return game.users.filter((e) => e.active && !e.isSelf).map((t) => {
			let n = this._reports.get(t.id);
			return {
				id: t.id,
				name: t.name,
				isGM: t.isGM,
				report: n?.report ?? null,
				stale: !!n && e - n.at > 35e3
			};
		});
	}
}, J = (e) => e.currentTarget, _s = class {
	_scene;
	_pickers;
	_namespace;
	_fineTune;
	constructor(e) {
		this._scene = e, this._pickers = new is(), this._namespace = null, this._fineTune = null;
	}
	syncSettings() {
		let e = this._scene.$overlay?.[0];
		oe(e, this._scene.state);
		let { particleEffect: t, particleEffectSettings: n } = this._scene.state;
		de(e, t, n), xt(e, t, n), Ee(e, this._scene.state), re(e?.querySelector(".vn-frame-picker"), this._scene.state);
	}
	syncButtons() {
		let t = this._scene.$overlay?.[0];
		if (!t) return;
		let [n, r = "all"] = (this._scene.state.particleEffect || "particles").split(":"), [i, a = "all"] = (this._scene.state.visualEffect || "none").split(":");
		for (let e of t.querySelectorAll(".vn-effects-current")) {
			let t = e.dataset.axis;
			e.textContent = st(t, this._scene.state[`${t}Effect`]);
		}
		let o = t.querySelector(".vn-particle-cycle-btn");
		o && (o.classList.toggle("active", n !== "none"), o.querySelector("i").className = "fas " + e("particle", n), o.title = game.i18n.format("vn.atmosphere.particleButtonTitle", { effect: st("particle", this._scene.state.particleEffect) })), t.querySelectorAll(".vn-atmo-item[data-particle]").forEach((e) => e.classList.toggle("active", e.dataset.particle === n)), Gt(t, "particle", n, r);
		let s = t.querySelector(".vn-visual-cycle-btn");
		s && (s.classList.toggle("active", i !== "none"), s.querySelector("i").className = "fas " + e("visual", i), s.title = game.i18n.format("vn.atmosphere.visualButtonTitle", { effect: st("visual", this._scene.state.visualEffect) })), t.querySelectorAll(".vn-atmo-item[data-visual]").forEach((e) => e.classList.toggle("active", e.dataset.visual === i)), Gt(t, "visual", i, a), ce(t, this._scene.state.visualEffect);
	}
	attachListeners(e) {
		this.detachListeners();
		let t = this._namespace = e + "Effects";
		this._fineTune = new AbortController(), be(document, {
			scope: "#vn-scene-overlay",
			signal: this._fineTune.signal
		});
		for (let [e, n, r] of [
			[
				".vn-particle-cycle-btn",
				"particle",
				".vn-atmosphere-picker"
			],
			[
				".vn-visual-cycle-btn",
				"visual",
				".vn-atmosphere-picker"
			],
			[
				".vn-frame-btn",
				"frame",
				".vn-frame-picker"
			]
		]) $(document).on(`click${t}`, e, (e) => {
			e.stopPropagation();
			let t = J(e).closest(".vn-atmo-wrap"), i = t?.querySelector(r);
			i && this._pickers.toggle(t, i, n);
		});
		let n = (e) => this._scene.setParticleSettings(Pe(e));
		$(document).on(`change${t}`, "#vn-scene-overlay .vn-particle-settings-switch input", (e) => xt(J(e).closest("#vn-scene-overlay"), this._scene.state.particleEffect)), $(document).on(`change${t}`, "#vn-scene-overlay .vn-visual-settings-switch input", (e) => dn(J(e).closest("#vn-scene-overlay"), this._scene.state.visualEffect)), $(document).on(`click${t}`, "#vn-scene-overlay button[data-particle-setting]", (e) => n(J(e))), $(document).on(`input${t}`, "#vn-scene-overlay input[type=\"range\"][data-particle-setting]", (e) => {
			let t = J(e);
			zt(t), t.dataset.particleSetting === "particleWind" && n(t);
		}), $(document).on(`change${t}`, "#vn-scene-overlay input[data-particle-setting]", (e) => n(J(e))), $(document).on(`input${t}`, "#vn-scene-overlay input[type=\"range\"][data-particle-option]", (e) => me(J(e))), $(document).on(`change${t}`, "#vn-scene-overlay [data-particle-option]", (e) => {
			let { particleEffect: t, particleEffectSettings: n } = this._scene.state, r = J(e);
			this._scene.setParticleSettings({ particleEffectSettings: mt(n, t, r.dataset.particleOption, r.value) });
		}), $(document).on(`click${t}`, "#vn-scene-overlay .vn-particle-settings-reset", () => {
			this._scene.setParticleSettings(Et);
		}), $(document).on(`input${t}`, "#vn-scene-overlay .vn-visual-angle", (e) => this._scene.setVisualAngle(Number(J(e).value), !0)), $(document).on(`click${t}`, "#vn-scene-overlay .vn-visual-angle-reset", () => this._scene.setVisualAngle(0, !0)), $(document).on(`input${t}`, "#vn-scene-overlay input[type=\"range\"][data-visual-setting]", (e) => {
			let t = J(e);
			i(t);
			let n = t.dataset.visualSetting;
			[
				"flashlightTilt",
				"flashlightWidth",
				"lensFlareX",
				"lensFlareY"
			].includes(n) && this._scene.setVisualSettings(Le(t));
		}), $(document).on(`change${t}`, "#vn-scene-overlay [data-visual-setting]", (e) => this._scene.setVisualSettings(Le(J(e)))), $(document).on(`click${t}`, "#vn-scene-overlay .vn-visual-settings-reset", () => this._scene.setVisualSettings(ne)), $(document).on(`input${t}`, "#vn-scene-overlay input[data-frame-control]", (e) => {
			let t = J(e);
			Ce(t), wn(t.closest("#vn-scene-overlay"), {
				...this._scene.state.frame,
				...He(t)
			});
		}), $(document).on(`change${t}`, "#vn-scene-overlay [data-frame-control]", (e) => this._scene.setFrameSettings({ frame: He(J(e)) })), $(document).on(`change${t}`, "#vn-scene-overlay [data-frame-toggle]", (e) => {
			let t = J(e);
			this._scene.setFrameSettings({ [t.dataset.frameToggle]: t.checked });
		}), $(document).on(`click${t}`, "#vn-scene-overlay .vn-frame-reset", () => this._scene.setFrameSettings(Ne)), $(document).on(`click${t}`, "#vn-scene-overlay .vn-framing-reset", () => this._scene.setFrameSettings({ frame: En })), $(document).on(`click${t}`, "#vn-scene-overlay .vn-frame-shake-now", () => this._scene.shakeFrame()), $(document).on(`click${t}`, "#vn-scene-overlay .vn-atmo-item", (e) => {
			let t = J(e), n = t.closest(".vn-atmo-item-group");
			if (n) {
				bt(n, t.closest(".vn-atmosphere-picker-grid"));
				return;
			}
			let { particle: r, visual: i } = t.dataset;
			r ? this._scene.setParticleEffect(r) : i && this._scene.setVisualEffect(i);
		}), $(document).on(`click${t}`, "#vn-scene-overlay .vn-variant-option", (e) => {
			e.stopPropagation();
			let t = J(e).closest(".vn-atmo-item-group"), n = t?.dataset.variantBase, r = J(e).dataset.variant;
			if (!n || !r) return;
			let i = r === "all" ? n : `${n}:${r}`;
			t.dataset.variantAxis === "visual" ? this._scene.setVisualEffect(i) : this._scene.setParticleEffect(i);
		});
	}
	detachListeners() {
		this._namespace && $(document).off(this._namespace), this._namespace = null, this._fineTune?.abort(), this._fineTune = null, this._pickers.clear();
	}
}, vs = (e) => game.i18n.localize(e), ys = class {
	_sidebar = null;
	_placeholder = null;
	_wasExpanded = !1;
	get isOpen() {
		return !!this._sidebar;
	}
	buildToolbarHTML() {
		return `<button type="button" class="vn-toolbar-btn vn-sidebar-button" title="${vs("vn.toolbar.sidebar")}"><i class="fas fa-table-list"></i></button>`;
	}
	toggle() {
		this._sidebar ? this.close() : this.open();
	}
	open() {
		if (this._sidebar) return;
		let e = document.getElementById("sidebar"), t = document.querySelector("#vn-scene-overlay .vn-sidebar-dock");
		if (!e || !t) return;
		this._wasExpanded = this._isExpanded(e);
		let n = document.createComment("VN sidebar original position");
		e.before(n), this._sidebar = e, this._placeholder = n, t.append(e), t.hidden = !1, this._setExpanded(e, !0), this._syncButton(!0);
	}
	close() {
		let e = this._sidebar;
		if (!e) return !1;
		let t = this._placeholder;
		return this._sidebar = null, this._placeholder = null, t?.parentNode ? t.replaceWith(e) : document.getElementById("ui-right")?.append(e), this._setExpanded(e, this._wasExpanded), document.querySelectorAll("#vn-scene-overlay .vn-sidebar-dock").forEach((e) => {
			e.hidden = !0;
		}), this._syncButton(!1), !0;
	}
	attachListeners(e) {
		$(document).on(`click${e}`, ".vn-sidebar-button", () => this.toggle());
	}
	_isExpanded(e) {
		return !!e.querySelector("#sidebar-content")?.classList.contains("expanded");
	}
	_setExpanded(e, t) {
		this._isExpanded(e) !== t && (t ? ui.sidebar?.expand() : ui.sidebar?.collapse());
	}
	_syncButton(e) {
		document.querySelectorAll("#vn-scene-overlay .vn-sidebar-button").forEach((t) => t.classList.toggle("active", e));
	}
}, Y = (e) => game.i18n.localize(e), bs = {
	idle: "fa-minus",
	playing: "fa-music",
	paused: "fa-pause",
	loading: "fa-circle-notch fa-spin",
	locked: "fa-lock",
	muted: "fa-volume-xmark",
	failed: "fa-triangle-exclamation"
}, xs = {
	ok: "fa-check",
	loading: "fa-circle-notch fa-spin",
	failed: "fa-triangle-exclamation"
}, Ss = {
	none: {
		tone: "idle",
		icon: "fa-minus",
		key: "vn.status.none"
	},
	closed: {
		tone: "idle",
		icon: "fa-minus",
		key: "vn.status.closed"
	},
	stale: {
		tone: "warn",
		icon: "fa-question",
		key: "vn.status.stale"
	}
}, Cs = ["bad", "warn"];
function ws(e) {
	let t = hs(e);
	if (t !== "live") {
		let { key: e, ...n } = Ss[t], r = {
			...n,
			text: Y(e)
		};
		return {
			music: r,
			assets: r
		};
	}
	let { report: n } = e, { music: r, assets: i, pending: a, failed: o } = n, s = i === "failed" ? o : a;
	return {
		music: {
			tone: ls[r],
			icon: bs[r],
			text: Y(`vn.status.musicState.${r}`)
		},
		assets: {
			tone: us[i],
			icon: xs[i],
			text: Y(`vn.status.assetState.${i}`) + (i === "ok" ? "" : ` (${s})`)
		}
	};
}
function Ts(e) {
	let t = e.flatMap((e) => Object.values(ws(e)).map((e) => e.tone));
	return Cs.find((e) => t.includes(e)) ?? "ok";
}
function Es(e) {
	if (!e.length) return `<div class="vn-status-empty">${Y("vn.status.empty")}</div>`;
	let t = (e, t) => `<span class="vn-status-dot" data-tone="${t.tone}" title="${x(`${e}: ${t.text}`)}" role="img" aria-label="${x(`${e}: ${t.text}`)}"><i class="fas ${t.icon}"></i></span>`, n = e.map((e) => {
		let { music: n, assets: r } = ws(e), i = (hs(e) === "live" ? [n, r].filter((e) => Cs.includes(e.tone)) : [n]).map((e) => e.text).join(" · ");
		return `<div class="vn-status-row" data-user="${x(e.id)}">
            <span class="vn-status-name"><span>${x(e.name)}${e.isGM ? " <i class=\"fas fa-crown\" aria-hidden=\"true\"></i>" : ""}</span>${i ? `<small>${x(i)}</small>` : ""}</span>
            ${t(Y("vn.status.col.music"), n)}${t(Y("vn.status.col.assets"), r)}
        </div>`;
	}).join("");
	return `<div class="vn-status-head"><span>${Y("vn.status.col.player")}</span>
        <span title="${Y("vn.status.col.music")}"><i class="fas fa-music"></i></span>
        <span title="${Y("vn.status.col.assets")}"><i class="fas fa-image"></i></span></div>${n}`;
}
var Ds = class {
	_status;
	_scene;
	_pickers = new is();
	_drawn = /* @__PURE__ */ new WeakMap();
	_namespace = null;
	constructor(e, t) {
		this._scene = e, this._status = t, t.onChange = () => this.update();
	}
	buildToolbarHTML() {
		let e = Y("vn.status.button");
		return `<div class="vn-status-wrap">
            <button type="button" class="vn-size-button vn-status-button" data-tone="ok" title="${e}" aria-label="${e}" aria-haspopup="true"><i class="fas fa-signal"></i></button>
            <div class="vn-status-picker" hidden>
                <div class="vn-sounds-picker-header"><i class="fas fa-signal"></i> ${Y("vn.status.title")}</div>
                <div class="vn-status-list"></div>
            </div>
        </div>`;
	}
	update() {
		let e = this._scene.$overlay?.[0]?.querySelector(".vn-status-wrap");
		if (!e) return;
		let t = this._status.rows();
		e.querySelector(".vn-status-button").dataset.tone = Ts(t);
		let n = e.querySelector(".vn-status-list");
		if (e.querySelector(".vn-status-picker").hidden) return;
		let r = Es(t);
		this._drawn.get(n) !== r && (this._drawn.set(n, r), n.innerHTML = r);
	}
	attachListeners(e) {
		this.detachListeners();
		let t = this._namespace = e + "Status";
		$(document).on(`click${t}`, ".vn-status-button", (e) => {
			e.stopPropagation();
			let t = e.currentTarget.closest(".vn-status-wrap"), n = t?.querySelector(".vn-status-picker");
			t && n && this._pickers.toggle(t, n, "status", () => {
				this.update(), this._scene.emitSocketEvent("reportStatus", {});
			});
		});
	}
	detachListeners() {
		this._namespace && $(document).off(this._namespace), this._namespace = null, this._pickers.clear();
	}
}, X = x, Os = class {
	constructor(e, t) {
		this._scene = e, this._rowConfig = t;
	}
	computeRowLayout(e, t) {
		let n = this._rowConfig[t];
		if (!n?.enabled || e <= n.maxPerRow || n.maxRows <= 1) return {
			rows: [e],
			useMultiRow: !1
		};
		let r = Math.min(n.maxRows, Math.ceil(e / n.maxPerRow)), i = Array(r).fill(0), a = e;
		for (let e = r - 1; e >= 0; e--) if (e === 0) i[e] = a;
		else {
			let t = Math.ceil(a / (e + 1));
			i[e] = t, a -= t;
		}
		return {
			rows: i,
			useMultiRow: i.length > 1
		};
	}
	sideCharacters(e, t, n, r) {
		let { rows: i, useMultiRow: a } = r || this.computeRowLayout(e.length, t);
		if (!a || e.length <= 1) return e.map((e) => this.character(e, n)).join("");
		let o = "", s = 0, c = i.length;
		for (let t = 0; t < c; t++) {
			let r = e.slice(s, s + i[t]);
			s += i[t];
			let a = t === c - 1, l = "vn-row";
			l += a ? " vn-front-row" : c === 2 ? " vn-back-row" : ` vn-back-row vn-row-depth-${c - 1 - t}`;
			let u = a ? "front" : "back";
			o += `<div class="${l}" data-depth="${t}">${r.map((e) => this.character(e, n, u)).join("")}</div>`;
		}
		return o;
	}
	character(e, t, n = null) {
		let r = this._scene.state, i = e.id || `actor-${e.actor.id}`, a = e.actor.img || e.document?.texture?.src || "icons/svg/mystery-man.svg", o = U.resolveActorPriority(e.actor, t), s = o ? `queue-priority-${o.priority}` : "", c = n ? `vn-row-${n}` : "", l = r.visibility?.[i] ?? "visible", u = l === "hidden" ? "vn-character-hidden" : l === "name-hidden" ? "vn-character-name-hidden" : "", d = l === "visible" ? e.name : "???", f = r.portraitScales[i], p = r.flipped[i] ? "-1" : "1", m = (o ? `--queue-color: ${o.color};` : "") + (f === void 0 ? "" : `--char-scale: ${f};`) + `--flip-x: ${p};`, h = l === "visible", g = `<img class="vn-character-img" src="${X(a)}" alt="${h ? X(e.name) : ""}" loading="lazy" style="--flip-x: ${p}">`, _ = game.user.isGM ? X(game.i18n.localize("vn.portraitExit.button")) : "";
		return `<div class="vn-character ${s} ${c} ${u}" data-token-id="${X(i)}" data-actor-id="${X(e.actor.id)}" data-name="${X(e.name)}"${h ? ` title="${X(e.name)}"` : ""} style="${m}">
            <div class="vn-speaking-indicator"><span></span><span></span><span></span></div>
            ${Me.wrapHTML(g)}
            <div class="vn-character-nameplate"><span class="vn-nameplate-text">${X(d)}</span></div>
            <div class="vn-character-glow"></div>${this.queueMark(o?.priority)}
            ${game.user.isGM ? Ft("vn-portrait-control vn-portrait-fx", r.charFx[i]) : ""}
            ${_ ? `<button type="button" class="vn-portrait-control vn-portrait-remove" aria-haspopup="dialog" title="${_}" aria-label="${_}"><i class="fas fa-person-walking-arrow-right" aria-hidden="true"></i></button>` : ""}</div>`;
	}
	queueMark(e) {
		return e == null ? "" : `<img class="vn-queue-mark" data-priority="${e}" src="${U.getPriorityIcon(e)}" alt="" draggable="false">`;
	}
	queueDisplay(e) {
		let t = game.user.isGM;
		if (!U.queueInScene || !e?.length && t) return "";
		let n = t ? "" : this.handControl(e);
		return `<div class="vn-queue-container">
            <div class="vn-queue-title"><i class="fas fa-users"></i> ${game.i18n.localize("vn.queue.title")}</div>
            <div class="vn-queue-items">${e.map((e, n) => {
			let r = U.getPriorityData(e.priority), i = t ? `&#10;${game.i18n.localize("vn.queue.itemHint")}` : "";
			return `<div class="vn-queue-item${t ? " gm-clickable" : ""}" title="${X(e.name)} — ${game.i18n.localize(r.name)}${i}" data-user-id="${X(e.id)}" style="border-color: ${r.color};">
                    <img class="vn-queue-portrait" src="${X(e.avatar)}" alt="${X(e.name)}" onerror="this.onerror=null;this.src='${_n}'" loading="lazy" draggable="false">
                    <img class="vn-queue-flag" src="${U.getPriorityIcon(e.priority)}" alt="" draggable="false">
                    <span class="vn-queue-number">${n + 1}</span></div>`;
		}).join("")}</div>${n}</div>`;
	}
	handControl(e) {
		let t = (e) => game.i18n.localize(e), n = e.find((e) => e.id === game.user.id), r = !!this._scene._handPickerOpen, i = t(n ? "vn.queue.raisedHand" : "vn.queue.raiseHand"), a = r ? `<div class="vn-queue-picker" role="group" aria-label="${t("playerQueue.dialog.yourPriority")}">
            ${[
			"Low",
			"Medium",
			"High"
		].map((e, r) => {
			let i = n?.priority === r, a = t(`playerQueue.dialog.${n ? "changeTitle" : "joinTitle"}${e}`);
			return `<button type="button" class="vn-queue-pick${i ? " active" : ""}" data-priority="${r}"
                    style="--c: ${U.getPriorityData(r).color};" title="${a}" aria-label="${a}" aria-pressed="${i}">
                    <img src="${U.getPriorityIcon(r)}" alt="" draggable="false"></button>`;
		}).join("")}
            ${n ? `<button type="button" class="vn-queue-lower" title="${t("vn.queue.lowerHand")}" aria-label="${t("vn.queue.lowerHand")}"><i class="fas fa-xmark"></i></button>` : ""}
        </div>` : "";
		return `<div class="vn-queue-hand-wrap${r ? " open" : ""}">
            <button type="button" class="vn-queue-hand${n ? " raised" : ""}" title="${i}" aria-label="${i}"
                aria-haspopup="true" aria-expanded="${r}"><i class="fas fa-hand"></i></button>${a}</div>`;
	}
	scene(t) {
		let n = this._scene.state, r = U.getQueue(), i = game.user.isGM, a = (e) => game.i18n.localize(e), o = S.POSITIONS.map((e) => {
			let n = t[e] || [], i = this.computeRowLayout(n.length, e);
			return `<div class="vn-side vn-${e}-side ${n.length ? "" : "empty"} ${i.useMultiRow ? "vn-multi-row" : ""}">${this.sideCharacters(n, e, r, i)}</div>`;
		}).join(""), s = i ? `
            <button type="button" class="vn-size-button" id="decrease-size" title="${game.i18n.localize("vn.toolbar.sizeDecrease")}"><i class="fas fa-minus"></i></button>
            <button type="button" class="vn-size-button vn-size-reset" id="reset-size" title="${game.i18n.localize("vn.toolbar.sizeReset")}">${Math.round(n.portraitScale * 100)}%</button>
            <button type="button" class="vn-size-button" id="increase-size" title="${game.i18n.localize("vn.toolbar.sizeIncrease")}"><i class="fas fa-plus"></i></button>
            <button type="button" class="vn-size-button" id="size-dialog" title="${game.i18n.localize("vn.toolbar.sizeSettings")}"><i class="fas fa-sliders-h"></i></button>
        ` : "", c = (e, t) => `<div class="vn-help-hint"><kbd class="vn-help-key">${e}</kbd><span>${a(t)}</span></div>`, l = i ? c(a("vn.help.k_click"), "vn.help.d_click") + c(a("vn.help.k_ctrlClick"), "vn.help.d_ctrlClick") + c(a("vn.help.k_shiftClick"), "vn.help.d_shiftClick") + c(a("vn.help.k_midClick"), "vn.help.d_midClick") + c(a("vn.help.k_rightClick"), "vn.help.d_rightClick") + c(a("vn.help.k_altWheel"), "vn.help.d_altWheel") : c(a("vn.help.k_close"), "vn.help.d_close") + c(a("vn.help.k_sidebar"), "vn.help.d_sidebar"), u = i ? `<section class="vn-help-section vn-help-overlays" aria-labelledby="vn-help-overlays-title">
            <div class="vn-help-popup-title" id="vn-help-overlays-title">${a("vn.help.overlays.title")}</div>
            <p class="vn-help-note"><i class="fas fa-layer-group" aria-hidden="true"></i> ${a("vn.help.overlays.enable")}</p>
            ${c(a("vn.help.overlays.shiftWheel"), "vn.help.overlays.scale")}
            ${c(a("vn.help.k_altWheel"), "vn.help.overlays.rotate")}
            ${c("V", "vn.help.overlays.visibility")}
            ${c("D", "vn.help.overlays.duplicate")}
            ${c("Delete", "vn.help.overlays.remove")}
        </section>` : "", d = i ? this._scene._generateStatusButtonHTML() : "", f = `<div class="vn-size-controls" data-private-label="${a("vn.dialog.gmOnlyLabel")}">${s}${d}<div class="vn-help-wrap">
            <button type="button" class="vn-size-button" title="${game.i18n.localize("vn.help.btnTitle")}"><i class="fas fa-question"></i></button>
            <div class="vn-help-popup">
                <div class="vn-help-popup-title">${a(i ? "vn.help.titleGM" : "vn.help.titlePlayer")}</div>
                ${l}
                ${u}
            </div>
        </div></div>`, p = n.particleEffect || "particles", [m] = p.split(":"), h = n.visualEffect || "none", [g] = h.split(":"), _ = Zt("particle", p), v = Zt("visual", h), y = (e, t, n) => `<button type="button" class="vn-toolbar-btn ${e}" title="${n}"><i class="fas ${t}"></i></button>`, te = `<div class="vn-atmo-wrap vn-frame-wrap">
                    ${y("vn-frame-btn", "fa-film", a("vn.frame.title"))}
                    <div class="vn-atmosphere-picker vn-frame-picker" hidden>
                        <div class="vn-atmosphere-picker-header"><i class="fas fa-film"></i> ${a("vn.frame.title")}</div>
                        ${Ge(n)}
                    </div>
                </div>`, ne = (e, t, n, r, i, o, s) => `
                <div class="vn-atmo-wrap vn-atmo-settings-wrap">
                    ${t}
                    <div class="vn-atmosphere-picker vn-${e}-picker vn-atmo-settings-picker" hidden>
                        <div class="vn-atmo-settings-columns">
                            <div class="vn-atmo-settings-list">
                                <div class="vn-atmosphere-picker-header"><i class="fas ${n}"></i> ${a(r)} <span class="vn-effects-current" data-axis="${e}">${X(st(e, e === "particle" ? p : h))}</span></div>
                                <div class="vn-atmosphere-picker-grid">${i}</div>
                            </div>
                            <div class="vn-atmo-settings-panel">
                                <div class="vn-atmosphere-picker-header"><i class="fas fa-sliders"></i> ${a(o)}</div>
                                ${s}
                            </div>
                        </div>
                    </div>
                </div>`, re = i ? `<div class="vn-toolbar">
                ${y("vn-settings-button", "fa-cog", game.i18n.localize("vn.toolbar.settings"))}
                ${ne("particle", y("vn-particle-cycle-btn" + (m === "none" ? "" : " active"), e("particle", m), game.i18n.format("vn.atmosphere.particleButtonTitle", { effect: st("particle", p) })), "fa-star", "vn.atmosphere.particlesHeader", _, "vn.bg.particleSettings", wt(n))}
                ${ne("visual", y("vn-visual-cycle-btn" + (g === "none" ? "" : " active"), e("visual", g), game.i18n.format("vn.atmosphere.visualButtonTitle", { effect: st("visual", h) })), "fa-wand-sparkles", "vn.atmosphere.visualHeader", v, "vn.bg.visualSettings", ee(n, { scope: "live" }))}
                ${te}
                ${y("vn-frame-shake-now", "fa-wave-square", a("vn.frame.shakeNow"))}
                ${y("vn-overlays-edit-button", "fa-layer-group", a("vn.toolbar.editOverlays"))}
                ${this._scene._generateSoundsWrapHTML()}
                ${y("vn-minimize-all-button", "fa-window-minimize", game.i18n.localize("vn.toolbar.minimizeAll"))}
                ${y("vn-minimize-self-button", "fa-eye-slash", game.i18n.localize("vn.toolbar.minimizeSelf"))}
                <button type="button" class="vn-toolbar-btn vn-broadcast-button" title="${game.i18n.localize("vn.toolbar.broadcast")}" style="display:none"><i class="fas fa-broadcast-tower"></i></button>
                ${this._scene._generateSidebarButtonHTML()}
                ${y("vn-close-button", "fa-times", game.i18n.localize("vn.toolbar.closeScene"))}
            </div>` : `<div class="vn-toolbar">
                ${this._scene._generateSidebarButtonHTML()}
                ${y("vn-close-button", "fa-times", game.i18n.localize("vn.toolbar.closePlayer"))}
            </div>`, ie = i ? `<div class="vn-maximized-actions">
            <button type="button" class="vn-toolbar-btn vn-maximize-all-button" title="${game.i18n.localize("vn.toolbar.maximizeAll")}"><i class="fas fa-window-maximize"></i></button>
            <button type="button" class="vn-toolbar-btn vn-maximize-self-button" title="${game.i18n.localize("vn.toolbar.maximizeSelf")}"><i class="fas fa-eye"></i></button>
        </div>` : "", ae = this._scene.inactiveLook ?? {}, oe = [
			this._scene.liteMode && "vn-lite",
			ae.dim === !1 && "vn-no-dim",
			ae.blur === !1 && "vn-no-blur",
			n.vignette === !1 && "vn-no-vignette",
			n.groundFog === !1 && "vn-no-fog",
			n.particlesLayer === "front" && "vn-particles-fg"
		].filter(Boolean).join(" ");
		return `<div id="vn-scene-overlay"${oe ? ` class="${oe}"` : ""}>
            ${bn()}<div class="vn-background-overlay"></div>
            <div class="vn-fx-tint"></div><div class="vn-fx-rays"></div><div class="vn-fx-edges"></div><div class="vn-fx-scan"></div><div class="vn-fx-flash"></div>
            <div class="vn-vignette"></div><div class="vn-ambient-light"></div><div class="vn-particles"></div><div class="vn-particles vn-particles-upper"></div><div class="vn-ground-fog"></div>
            <div class="vn-fx-bloom"></div>${Jn("back")}
            ${f}
            <div class="vn-queue-display">${this.queueDisplay(r)}</div>
            ${o}${Jn("front")}<div class="vn-caption" hidden><div class="vn-caption-text"></div></div><div class="vn-fx-grain"></div>${re}
            <div class="vn-maximized-bar"><span class="vn-scene-title"><i class="fas fa-theater-masks"></i> ${game.i18n.localize("vn.scene.title")}</span>${ie}</div>
            <div class="vn-sidebar-dock" hidden></div>
        </div>`;
	}
}, ks = (e) => game.i18n.localize(e), As = class e {
	constructor(e) {
		this._scene = e, this._preset = null;
	}
	get active() {
		return !!this._preset;
	}
	snapshot() {
		return this._preset ? {
			presetId: this._preset.id,
			activeStateId: this._scene._sceneStates?.activeId ?? null
		} : null;
	}
	static nameHtml(e, t, n = "") {
		return `<div class="vn-seq-head">
            <i class="fas ${t} vn-seq-head-icon"></i>
            <input type="text" class="vn-seq-name" maxlength="80" spellcheck="false" value="${x(e.nameValue())}" placeholder="${x(e.namePlaceholder?.() ?? "")}" title="${ks(e.nameTitleKey)}">
            ${n}
        </div>`;
	}
	static syncName(e, t) {
		let n = e?.querySelector(".vn-seq-name");
		n && (n.placeholder = t.namePlaceholder?.() ?? "", document.activeElement !== n && (n.value = t.nameValue()));
	}
	static wireName(t, n) {
		let r = t?.querySelector(".vn-seq-name");
		r && (r.addEventListener("change", async () => {
			let i = r.value.trim().slice(0, 80);
			i === n.nameValue() || !i && !n.nameOptional ? r.value = n.nameValue() : (await n.renameTo(i), e.syncName(t, n));
		}), r.addEventListener("keydown", (e) => {
			e.stopPropagation(), e.key === "Enter" ? (e.preventDefault(), r.blur()) : e.key === "Escape" && (r.value = n.nameValue(), r.blur());
		}));
	}
	get nameTitleKey() {
		return "vn.presetLink.nameTitle";
	}
	get nameOptional() {
		return !1;
	}
	nameValue() {
		return this._preset?.name ?? "";
	}
	async renameTo(e) {
		let t = this._preset?.id;
		if (!t) return;
		let n = (await C.rename(t, e))?.find((e) => e.id === t);
		n && this._preset?.id === t && this.adopt(n);
	}
	start(e, t) {
		game.user.isGM && e && !C.isSequence(e) && this._scene.state.isActive && (this._preset = e, this._mountBar(), this._scene._sceneStates.start(e, t), this._scene._persistState());
	}
	async restore(e) {
		if (!game.user.isGM || !e?.presetId || !this._scene.state.isActive) return;
		let t = this._scene._sceneLifetime, n = await C.load(e.presetId);
		t === this._scene._sceneLifetime && this._scene.state.isActive && n && !C.isSequence(n) && (this._preset = n, this._mountBar(), this._scene._sceneStates.start(n, e.activeStateId));
	}
	stop() {
		this._preset = null, this._bar()?.remove();
	}
	adopt(e) {
		this._preset = e, this._syncBar(), this._scene._sceneStates?.sync(e);
	}
	async save() {
		if (!this.active) return;
		if (this._scene._sceneStates?.activeId) {
			await this._scene._sceneStates.saveActive();
			return;
		}
		let e = this._preset.id, t = this._scene._sceneLifetime, n = await C.update(e, this._scene.state);
		if (t !== this._scene._sceneLifetime || this._preset?.id !== e) return;
		let r = n?.find((t) => t.id === e);
		r ? (this._preset = r, this.adopt(r), ui.notifications.info(game.i18n.format("vn.presetLink.saved", { name: r.name }))) : (ui.notifications.warn(ks("vn.presetLink.gone")), this.stop(), this._scene._persistStateDebounced());
	}
	_bar() {
		return this._scene.$overlay?.[0]?.querySelector(".vn-seq-bar--single") ?? null;
	}
	_mountBar() {
		let t = this._scene.$overlay?.[0];
		if (!t || !this.active) return;
		t.querySelector(".vn-seq-bar--single")?.remove();
		let n = `<button type="button" class="vn-seq-btn vn-preset-link-save" title="${ks("vn.presetLink.save")}"><i class="fas fa-floppy-disk"></i></button>`;
		t.insertAdjacentHTML("beforeend", `<div class="vn-seq-bar vn-seq-bar--single">${e.nameHtml(this, "fa-bookmark", n)}</div>`), e.wireName(this._bar(), this);
	}
	_syncBar() {
		e.syncName(this._bar(), this);
	}
	attachListeners(e) {
		$(document).on(`click${e}`, ".vn-preset-link-save", (e) => {
			e.stopPropagation(), this.save().catch((e) => {
				console.error("VN: live preset save failed", e), ui.notifications.error(ks("vn.dialog.libraryWriteError"));
			});
		});
	}
}, Z = (e) => game.i18n.localize(e), js = class e {
	_scene;
	_source = null;
	_activeId = null;
	_pickerOutside = null;
	_adding = !1;
	constructor(e) {
		this._scene = e;
	}
	get activeId() {
		return this._activeId;
	}
	get source() {
		return this._source;
	}
	start(e, t) {
		game.user.isGM && this._scene.state.isActive && (this._source = e, this._activeId = ut(e, t), this._mountBar());
	}
	sync(e) {
		this._source && (this._source = e, this._activeId && !Je(e, this._activeId) && (this._activeId = null), this._row() ? this._syncBar() : this._mountBar());
	}
	stop() {
		this._source = null, this._activeId = null, this._unmountBar();
	}
	async select(e) {
		let t = this._source;
		if (!t || !game.user.isGM) return;
		if (this._closePicker(), this._scene._sequence.active) {
			await this._scene._sequence.go(this._scene._sequence.index, {
				apply: !0,
				stateId: e
			});
			return;
		}
		let n = ut(t, e);
		this._activeId = n, this._syncBar(), this._scene.updateSceneLayout({
			...c(en(t, n)),
			transition: { type: "dissolve" }
		}), this._scene._persistStateDebounced();
	}
	async _write(e) {
		let t = this._scene._sequence, n = this._scene._presetLink, r = t.active ? t._preset : n._preset, i = t.active ? t.steps[t.index]?.id ?? null : null;
		if (!r || t.active && !i) return null;
		let a = await e(r.id, i);
		if (!a) return ui.notifications.warn(Z("vn.sequence.conflict")), null;
		if (t.active) {
			if (t._preset?.id !== r.id || t.steps[t.index]?.id !== i) return null;
			t._undo = null, t.syncPreset(a, { local: !0 });
		} else {
			if (n._preset?.id !== r.id) return null;
			n.adopt(a);
		}
		return a;
	}
	async _writeState(e) {
		return this._write((t, n) => C.saveSceneState(t, n, e));
	}
	async _renameActive(t) {
		let n = this._source;
		if (!n) return;
		let r = this._activeId, i = Je(n, r)?.name ?? e._baseName(n), a = t.trim().slice(0, 80);
		r && !a || a === i || !r && !a && !n.baseStateName || await this._write((e, t) => C.renameSceneState(e, t, r, a)), this._syncBar();
	}
	async addFromScene() {
		let e = this._source;
		if (!e || this._adding || !game.user.isGM) return;
		this._adding = !0;
		let t = this._row()?.querySelector(".vn-state-add");
		t && (t.disabled = !0);
		try {
			let t = this._scene.state.toPayload(), n = Je(e, this._activeId) ?? e, r = await C.makeState({
				...t,
				thumbnailData: n.background === t.background ? n.thumbnailData : null
			}, game.i18n.format("vn.sceneStates.newName", { n: (e.states?.length ?? 0) + 1 }));
			if (!await this._writeState(r)) return;
			this._activeId = r.id, this._syncBar(), this._scene._persistStateDebounced(), ui.notifications.info(game.i18n.format("vn.sceneStates.added", { name: r.name }));
		} finally {
			this._adding = !1, t?.isConnected && (t.disabled = !1);
		}
	}
	async saveActive() {
		let e = this._source;
		if (!e || !this._activeId) return !1;
		let t = Je(e, this._activeId);
		if (!t) return !1;
		let n = this._scene.state.toPayload(), r = await C.makeState({
			...n,
			thumbnailData: t.background === n.background ? t.thumbnailData : null
		}, t.name);
		return r.id = t.id, await this._writeState(r) && ui.notifications.info(game.i18n.format("vn.sceneStates.saved", { name: r.name })), !0;
	}
	_bar() {
		return this._scene.$overlay?.[0]?.querySelector(".vn-seq-bar") ?? null;
	}
	_row() {
		return this._bar()?.querySelector(".vn-state-controls") ?? null;
	}
	static _baseName(e) {
		return e.baseStateName?.trim() || Z("vn.sceneStates.base");
	}
	static _optionsHtml(t, n) {
		let r = (e, t, n, r) => `<button type="button" class="vn-state-option${n ? " active" : ""}" data-state-id="${x(e)}" aria-pressed="${n}">
            <span class="vn-state-option-icon">${r ? `<img src="${x(r)}" alt="" loading="lazy" draggable="false">` : "<i class=\"fas fa-image\"></i>"}</span>
            <span>${x(t)}</span>
        </button>`;
		return r("", e._baseName(t), !n, t.thumbnailData ?? (t.background && t.background !== "none" ? t.background : null)) + (t.states ?? []).map((e) => r(e.id, e.name, e.id === n, e.thumbnailData ?? (e.background && e.background !== "none" ? e.background : null))).join("");
	}
	_mountBar() {
		this._unmountBar();
		let e = this._bar(), t = this._source;
		if (!e || !t) return;
		e.insertAdjacentHTML("beforeend", `<div class="vn-seq-row vn-state-controls">
            <i class="fas fa-layer-group vn-state-icon" aria-hidden="true"></i>
            <input type="text" class="vn-state-active vn-state-name" maxlength="80" spellcheck="false" title="${Z("vn.sceneStates.liveNameTitle")}" aria-label="${Z("vn.sceneStates.nameTitle")}">
            <button type="button" class="vn-state-toggle" title="${Z("vn.sceneStates.switchTitle")}" aria-label="${Z("vn.sceneStates.switchTitle")}"><i class="fas fa-chevron-down"></i></button>
            <button type="button" class="vn-seq-btn vn-state-add" title="${Z("vn.sceneStates.addLive")}" aria-label="${Z("vn.sceneStates.addLive")}"><i class="fas fa-plus"></i><span>${Z("vn.sceneStates.addShort")}</span></button>
        </div><div class="vn-seq-picker vn-state-picker" hidden></div>`);
		let n = this._row()?.querySelector(".vn-state-name");
		n?.addEventListener("change", () => {
			this._renameActive(n.value);
		}), n?.addEventListener("keydown", (e) => {
			e.stopPropagation(), e.key === "Enter" ? (e.preventDefault(), n.blur()) : e.key === "Escape" && (this._syncBar(!0), n.blur());
		}), this._syncBar();
	}
	_unmountBar() {
		this._closePicker(), this._bar()?.querySelectorAll(".vn-state-controls, .vn-state-picker").forEach((e) => e.remove());
	}
	_syncBar(t = !1) {
		let n = this._source;
		if (!n) return;
		let r = Je(n, this._activeId), i = this._row();
		if (!i) return;
		let a = i.querySelector(".vn-state-name");
		(t || document.activeElement !== a) && (a.value = r?.name ?? e._baseName(n)), i.querySelector(".vn-state-toggle").setAttribute("aria-expanded", String(!this._picker()?.hidden));
		let o = this._bar()?.querySelector(".vn-preset-link-save, .vn-seq-save");
		if (o) {
			let e = r ? game.i18n.format("vn.sceneStates.saveActive", { name: r.name }) : Z(o.classList.contains("vn-seq-save") ? "vn.sequence.saveStep" : "vn.presetLink.save");
			o.title = e, o.setAttribute("aria-label", e);
		}
		let s = this._picker();
		s && !s.hidden && (s.innerHTML = this._pickerHtml());
	}
	_pickerHtml() {
		return `<div class="vn-seq-picker-header"><i class="fas fa-layer-group"></i> ${Z("vn.sceneStates.title")}</div>${e._optionsHtml(this._source, this._activeId)}`;
	}
	_picker() {
		return this._bar()?.querySelector(".vn-state-picker") ?? null;
	}
	_togglePicker() {
		let e = this._bar(), t = this._picker(), n = this._source;
		if (!e || !t || !n) return;
		let r = !t.hidden;
		this._closePicker(), this._scene._sequence.closePicker(), r || (t.innerHTML = this._pickerHtml(), t.hidden = !1, this._syncBar(), this._pickerOutside = (t) => {
			t.target instanceof Node && !e.contains(t.target) && this._closePicker();
		}, setTimeout(() => {
			this._pickerOutside && document.addEventListener("click", this._pickerOutside, !0);
		}, 0));
	}
	closePicker() {
		let e = this._picker();
		return !e || e.hidden ? !1 : (this._closePicker(), !0);
	}
	_closePicker() {
		this._pickerOutside && document.removeEventListener("click", this._pickerOutside, !0), this._pickerOutside = null;
		let e = this._picker();
		e && (e.hidden = !0), this._row()?.querySelector(".vn-state-toggle")?.setAttribute("aria-expanded", "false");
	}
	attachListeners(e) {
		$(document).on(`click${e}`, ".vn-state-toggle", (e) => {
			e.stopPropagation(), this._togglePicker();
		}), $(document).on(`click${e}`, ".vn-state-add", (e) => {
			e.stopPropagation(), this.addFromScene();
		}), $(document).on(`click${e}`, ".vn-state-option", (e) => {
			e.stopPropagation(), this.select(e.currentTarget.dataset.stateId || null);
		});
	}
	static promptStart(t, n = "vn.sceneStates.startHint") {
		let r, i = ut(t);
		return _e({
			window: {
				title: Z("vn.sceneStates.startTitle"),
				icon: "fas fa-layer-group"
			},
			classes: ["vn-confirm-dialog"],
			position: { width: 440 },
			content: `<p class="vn-seq-start-hint">${Z(n)}</p><div class="vn-state-start">${e._optionsHtml(t, i)}</div>`,
			buttons: [{
				action: "cancel",
				label: Z("vn.dialog.btnCancel"),
				icon: "fas fa-times"
			}]
		}, {
			onClose: () => r,
			onSubmit: () => void 0,
			onRender: (e) => {
				let t = e.element.querySelectorAll(".vn-state-option");
				t.forEach((t) => t.addEventListener("click", () => {
					r = t.dataset.stateId || null, e.close();
				})), (e.element.querySelector(".vn-state-option.active") ?? t[0])?.focus();
			}
		});
	}
}, Q = (e) => game.i18n.localize(e), Ms = class e {
	_scene;
	_preset;
	_index;
	_autoplay;
	_timer;
	_clock;
	_deadline = 0;
	_pickerOutside;
	_pending = !1;
	_layoutChanged = !1;
	_undo = null;
	constructor(e) {
		this._scene = e, this._preset = null, this._index = 0, this._autoplay = !0, this._timer = null, this._pickerOutside = null;
	}
	get active() {
		return !!this._preset;
	}
	get steps() {
		return this._preset?.steps ?? [];
	}
	get index() {
		return this._index;
	}
	static STAGE_FIELDS = h;
	static hasActors(e) {
		return cn(e);
	}
	static sameCast(e, t) {
		return l(e, t);
	}
	static clearStage(e) {
		return et(e);
	}
	static resolveStep(e, t) {
		return b(e, t);
	}
	static inheritedMusic(e, t) {
		return ke(e, t);
	}
	snapshot() {
		return this._preset ? {
			presetId: this._preset.id,
			stepId: this.steps[this._index]?.id,
			index: this._index,
			autoplay: this._autoplay,
			activeStateId: this._scene._sceneStates.activeId
		} : null;
	}
	start(e, t = 0, n) {
		game.user.isGM && (this._pending = this._layoutChanged = !1, this._undo = null, this._preset = e, this._index = Math.min(Math.max(t, 0), this.steps.length - 1), this._autoplay = !0, this._mountBar(), this._scene._sceneStates.start(b(this.steps, this._index), n), this._armTimer(), this.preload(), this._scene._persistState());
	}
	async restore(e) {
		if (!game.user.isGM || !Kn(e) || typeof e.presetId != "string" || !e.presetId) return;
		let t = this._scene._sceneLifetime, n = await C.load(e.presetId);
		if (t === this._scene._sceneLifetime && this._scene.state.isActive && n && C.isSequence(n) && n.steps?.length) {
			if (this._preset = n, this._index = e.stepId ? n.steps.findIndex((t) => t.id === e.stepId) : Math.min(Math.max(Number(e.index ?? 0), 0), n.steps.length - 1), this._index < 0) return this._detach();
			this._autoplay = e.autoplay !== !1, this._mountBar(), this._scene._sceneStates.start(b(this.steps, this._index), typeof e.activeStateId == "string" ? e.activeStateId : null), this._armTimer(), this.preload(W.RESTORE);
		}
	}
	stop() {
		this._clearTimer(), this._undo = null, this._pending = this._layoutChanged = !1, this._closePicker(), this._scene._sceneStates.stop(), this._preset = null, this._index = 0, this._bar()?.remove();
	}
	_detach() {
		this.stop(), this._scene._persistStateDebounced(), ui.notifications.warn(Q("vn.sequence.detached"));
	}
	syncPreset(e, { local: t = !1 } = {}) {
		if (!this._preset || e?.id !== this._preset.id) return;
		let r = this.steps[this._index], i = e.steps?.findIndex((e) => e.id === r.id) ?? -1;
		if (!e.steps || i < 0) return this._detach();
		let a = e.steps[i], o = r.autoAdvance !== a.autoAdvance || i === e.steps.length - 1 != (this._index === this.steps.length - 1);
		if (!t) {
			this._undo = null;
			let t = (e, t) => {
				let r = b(e.steps ?? [], t), i = ut(r, this._scene._sceneStates.activeId), { caption: a, captionStyle: o, ...s } = en(r, i);
				return JSON.stringify([s, i ? n(s) : an(e.steps ?? [], t)]);
			};
			this._layoutChanged ||= t(this._preset, this.index) !== t(e, i), this._pending ||= this._layoutChanged || r.caption !== a.caption || JSON.stringify(it(this._preset.captionStyle, r.captionStyle)) !== JSON.stringify(it(e.captionStyle, a.captionStyle));
		}
		this._closePicker(), this._preset = e, this._index = i, this._mountBar(), this._scene._sceneStates.start(b(this.steps, i), this._scene._sceneStates.activeId), o && this._armTimer(), this.preload(), this._scene._persistStateDebounced();
	}
	async _write(e, t) {
		if (!e?.steps) return !1;
		let n = await C.setSteps(e.id, t, e.steps);
		return n || ui.notifications.warn(Q("vn.sequence.conflict")), !n || this._preset !== e ? !1 : (this.syncPreset(n, { local: !0 }), !0);
	}
	get nameTitleKey() {
		return "vn.sequence.barNameTitle";
	}
	get nameOptional() {
		return !0;
	}
	nameValue() {
		return this.steps[this._index]?.title ?? "";
	}
	namePlaceholder() {
		return e.autoLabel(this.steps, this._index);
	}
	async renameTo(e) {
		let t = this._index, n = [...this.steps], { title: r, ...i } = n[t];
		n[t] = e ? {
			...i,
			title: e
		} : i, this._undo = null, await this._write(this._preset, n);
	}
	preload(e = !0) {
		if (!this._preset || this._preset.preload === !1) return;
		let t = this.steps.flatMap((e, t) => {
			let n = b(this.steps, t);
			return [ae(n), ...(n.states ?? []).map((e) => ae({
				...n,
				...e
			}))].map((e) => c(e));
		});
		this._scene._atmosphere.warmLights(t.flatMap((e) => e.lights ?? []));
		let n = T.stepUrls(t, this._index);
		n.length && (T.enqueue(n), this._scene._gmOnly || this._scene.emitSocketEvent("preload", { urls: n }, e));
	}
	async go(e, { apply: t = !1, stateId: r, chooseState: i = !1 } = {}) {
		if (!this._preset || !game.user.isGM) return;
		let a = Math.min(Math.max(e, 0), this.steps.length - 1);
		if (this._closePicker(), a === this._index && !t) return;
		let o = this._preset, s = b(this.steps, a);
		if (i && r === void 0 && s.states?.length && (this._clearTimer(), this._syncBar(), r = await js.promptStart(s, "vn.sceneStates.transitionHint"), r === void 0 || this._preset !== o)) {
			this._preset && this._armTimer();
			return;
		}
		this._pending = this._layoutChanged = !1, this._undo = null;
		let l = a > this._index ? 1 : -1;
		this._index = a;
		let u = this._scene;
		r = ut(s, r);
		let d = en(s, r), f = {
			...d,
			frame: d.frame ?? yn,
			...Object.fromEntries(Object.entries(ne).map(([e, t]) => [e, d[e] ?? t])),
			captionStyle: it(this._preset.captionStyle, d.captionStyle),
			charFx: d.charFx ?? {},
			charFxSettings: d.charFxSettings ?? {},
			overlays: d.overlays ?? [],
			lights: d.lights ?? [],
			musicUuid: null,
			musicTracks: r ? n(d) : an(this.steps, a),
			portraitNameplates: d.portraitNameplates ?? {},
			initialEntrance: w.resolveEntrance(d.initialEntrance),
			characterEntrance: w.resolveEntrance(d.characterEntrance),
			particleScale: d.particleScale ?? Et.particleScale,
			particleOpacity: d.particleOpacity ?? Et.particleOpacity,
			particleSolidTexture: d.particleSolidTexture ?? Et.particleSolidTexture,
			particleTempo: d.particleTempo ?? Et.particleTempo,
			particleEffectSettings: d.particleEffectSettings ?? {},
			particleTintColor: d.particleTintColor ?? Et.particleTintColor,
			particleTintStrength: d.particleTintStrength ?? Et.particleTintStrength,
			transition: {
				type: [s.transition, this._preset.transition].find((e) => e && w.TRANSITION_TYPES.includes(e)) ?? "dissolve",
				speed: this._preset.transitionSpeed || "normal",
				direction: l
			}
		};
		u._sceneStates.start(s, r), u.updateSceneLayout(c(f), !0, { replaySceneSounds: f.musicTracks.some((e) => !e.loop) }), d.portraitScale != null && d.portraitScale !== u.state.portraitScale && u.setPortraitScale(d.portraitScale, !0), this._armTimer();
	}
	next(e = !0) {
		return this.go(this._index + 1, { chooseState: e });
	}
	prev(e = !0) {
		return this.go(this._index - 1, { chooseState: e });
	}
	async saveLiveToStep(e = !1) {
		if (!this._preset?.steps) return;
		if (!e && this._scene._sceneStates?.activeId) {
			await this._scene._sceneStates.saveActive();
			return;
		}
		let t = this._index, r = this._preset, i = this.steps[t];
		if (!e && this._layoutChanged && (!await foundry.applications.api.DialogV2.confirm({
			window: { title: Q("vn.sequence.overwriteTitle") },
			classes: ["vn-confirm-dialog"],
			content: `<p>${Q("vn.sequence.replacePending")}</p>`
		}) || this._preset !== r || this.index !== t)) return;
		let a = this._scene.state, o = await C.makeStep({
			...a.toPayload(),
			...e ? {} : {
				caption: i.caption,
				captionStyle: i.captionStyle ?? {},
				autoAdvance: i.autoAdvance,
				transition: i.transition,
				inheritActors: i.inheritActors,
				title: i.title,
				states: i.states,
				defaultStateId: i.defaultStateId,
				baseStateName: i.baseStateName
			},
			thumbnailData: i.background === a.background ? i.thumbnailData : void 0
		});
		if (this._preset !== r || this._index !== t) return;
		if (e) {
			let e = [...this.steps];
			e.splice(t + 1, 0, o), await this._write(r, e) && (this._undo = null, ui.notifications.info(game.i18n.format("vn.sequence.stepSaved", { n: t + 2 })));
			return;
		}
		i.id !== void 0 && (o.id = i.id), d(this.steps, t, o), i.musicTracks == null && !i.musicUuid && JSON.stringify(n(a)) === JSON.stringify(s(this.steps, t)) && (o.musicUuid = null, o.musicTracks = null);
		let c = [...this.steps];
		c[t] = o, await this._write(r, c) && (this._layoutChanged = !1, this._undo = {
			previous: i,
			index: t
		}, ui.notifications.info(game.i18n.format("vn.sequence.stepSaved", { n: t + 1 })));
	}
	async undoSave() {
		if (!this._undo) return;
		let { previous: e, index: t } = this._undo, n = [...this.steps];
		n[t]?.id === e.id && (n[t] = e, await this._write(this._preset, n) && (this._undo = null, this._pending = this._layoutChanged = !0, this._syncBar()));
	}
	async editCurrent(e) {
		this._timer !== null && (this.toggleAutoplay(), ui.notifications.info(Q("vn.sequence.pauseEdit")));
		let t = this._preset, n = this._index, r = await this._scene._loadEditor();
		if (t && t === this._preset && n === this._index) return r.openStep(t.id, this.steps[n].id, e);
	}
	toggleAutoplay() {
		this._autoplay = !this._autoplay, this._armTimer(), this._scene._persistStateDebounced();
	}
	_clearTimer() {
		clearInterval(this._clock), this._timer !== null && clearTimeout(this._timer), this._timer = null;
	}
	_armTimer() {
		this._clearTimer();
		let e = Number(this.steps[this._index]?.autoAdvance) || 0, t = this._index < this.steps.length - 1;
		this._autoplay && e > 0 && t && (this._deadline = Date.now() + e * 1e3, this._clock = setInterval(() => this._showSeconds(), 1e3), this._timer = setTimeout(() => {
			this._timer = null, this.next(!1);
		}, e * 1e3)), this._syncBar();
	}
	_bar() {
		return this._scene.$overlay?.[0]?.querySelector(".vn-seq-bar") ?? null;
	}
	_showSeconds() {
		let e = this._bar()?.querySelector(".vn-seq-seconds");
		e && (e.textContent = this._timer === null ? "" : `${Math.max(0, Math.ceil((this._deadline - Date.now()) / 1e3))}${Q("vn.sequence.secShort")}`);
	}
	_barHtml() {
		let e = (e, t, n) => `<button type="button" class="vn-seq-btn ${e}" title="${x(Q(n))}" aria-label="${x(Q(n))}"><i class="fas ${t}"></i></button>`, t = this.steps.some((e) => Number(e.autoAdvance) > 0);
		return `<div class="vn-seq-bar">
            ${As.nameHtml(this, "fa-film", e("vn-seq-more", "fa-ellipsis", "vn.sequence.stepMore"))}
            <div class="vn-seq-row">
                ${e("vn-seq-first", "fa-backward-step", "vn.sequence.first")}
                ${e("vn-seq-prev", "fa-chevron-left", "vn.sequence.prev")}
                <button type="button" class="vn-seq-counter" title="${x(this._preset?.name ?? "")}"></button>
                ${e("vn-seq-next", "fa-chevron-right", "vn.sequence.next")}
                ${e("vn-seq-last", "fa-forward-step", "vn.sequence.last")}
                <span class="vn-seq-sep"></span>
                ${t ? e("vn-seq-autoplay", "fa-pause", "vn.sequence.autoplayOn") : ""}
                <span class="vn-seq-seconds"></span>
                ${e("vn-seq-save", "fa-floppy-disk", "vn.sequence.saveStep")}
            </div>
            <button type="button" class="vn-seq-pending" hidden title="${Q("vn.sequence.pending")}"><i class="fas fa-rotate"></i> ${Q("vn.sequence.applyCurrent")}</button>
            <div class="vn-seq-progress" hidden><span></span></div>
            <div class="vn-seq-picker" hidden></div>
        </div>`;
	}
	_mountBar() {
		let e = this._scene.$overlay?.[0];
		e && this.active && (e.querySelector(".vn-seq-bar")?.remove(), e.insertAdjacentHTML("beforeend", this._barHtml()), As.wireName(this._bar(), this), this._syncBar());
	}
	_syncBar() {
		let e = this._bar();
		if (!e || !this._preset) return;
		let t = this.steps.length - 1;
		As.syncName(e, this), e.querySelector(".vn-seq-pending").hidden = !this._pending, e.querySelector(".vn-seq-counter").title = this._preset.name, e.querySelector(".vn-seq-counter").textContent = `${this._index + 1} / ${this.steps.length}`, e.querySelector(".vn-seq-first").disabled = e.querySelector(".vn-seq-prev").disabled = this._index <= 0, e.querySelector(".vn-seq-next").disabled = e.querySelector(".vn-seq-last").disabled = this._index >= t;
		let n = e.querySelector(".vn-seq-autoplay");
		n && (n.classList.toggle("active", this._autoplay), n.title = Q(this._autoplay ? "vn.sequence.autoplayOn" : "vn.sequence.autoplayOff"), n.firstElementChild.className = `fas ${this._autoplay ? "fa-pause" : "fa-play"}`), this._showSeconds();
		let r = e.querySelector(".vn-seq-progress"), i = r.firstElementChild;
		r.hidden = this._timer === null, i.style.animation = "none", this._timer !== null && (i.offsetWidth, i.style.animation = `vn-seq-progress ${Number(this.steps[this._index].autoAdvance)}s linear ${Math.min(0, this._deadline - Date.now() - Number(this.steps[this._index].autoAdvance) * 1e3)}ms forwards`);
	}
	static autoLabel(e, t) {
		let n = b(e, t), r = [
			...n.leftIds ?? [],
			...n.centerIds ?? [],
			...n.rightIds ?? []
		].map((e) => n.portraitNames?.[e]).filter(Boolean).join(", ");
		return (n.caption || "").trim().split("\n")[0] || r || game.i18n.format("vn.sequence.stepTitle", { n: t + 1 });
	}
	static rowsHtml(t, n = -1) {
		return t.map((r, i) => {
			let a = b(t, i), o = [
				...a.leftIds ?? [],
				...a.centerIds ?? [],
				...a.rightIds ?? []
			].map((e) => a.portraitNames?.[e]).filter(Boolean).join(", "), s = (a.caption || "").trim(), c = (a.title || "").trim(), l = e.autoLabel(t, i), u = c || l, d = c ? s.split("\n")[0] || o : s ? o : "", f = a.thumbnailData || (a.background && a.background !== "none" ? a.background : null), p = x([
				c,
				s,
				o
			].filter(Boolean).join("\n") || u);
			return `<button type="button" class="vn-seq-pick${i === n ? " active" : ""}" data-index="${i}" title="${p}">
                <span class="vn-seq-pick-n">${i + 1}</span>
                <span class="vn-seq-pick-thumb">${f ? `<img src="${x(f)}" alt="" loading="lazy" draggable="false">` : "<i class=\"fas fa-image\"></i>"}</span>
                <span class="vn-seq-pick-text">
                    <span class="vn-seq-pick-label">${x(u)}${Number(a.autoAdvance) > 0 ? ` · ${Number(a.autoAdvance)}${Q("vn.sequence.secShort")}` : ""}</span>
                    ${d ? `<span class="vn-seq-pick-sub">${x(d)}</span>` : ""}
                </span>
            </button>`;
		}).join("");
	}
	_menuHtml() {
		let e = (e, t, n) => `<button type="button" data-sequence-command="${e}"><i class="fas ${t}"></i>${Q(n)}</button>`;
		return [
			e("edit", "fa-pen-to-square", "vn.sequence.editCurrent"),
			e("settings", "fa-sliders", "vn.sequence.editText"),
			e("insert", "fa-plus", "vn.sequence.insertLive"),
			e("duplicate", "fa-clone", "vn.sequence.stepDuplicate"),
			this._pending ? "" : e("apply", "fa-rotate", "vn.sequence.applyCurrent"),
			this._undo ? e("undo", "fa-rotate-left", "vn.sequence.undoSave") : ""
		].join("");
	}
	_pickerHtml() {
		return `<div class="vn-seq-picker-header"><i class="fas fa-film"></i> ${x(this._preset?.name ?? "")}</div>${this.steps.length > 6 ? `<input type="search" class="vn-seq-search" placeholder="${Q("vn.sequence.searchSteps")}">` : ""}${e.rowsHtml(this.steps, this._index)}`;
	}
	static promptStart(t) {
		let n = null;
		return _e({
			window: {
				title: game.i18n.format("vn.sequence.startTitle", { name: t.name }),
				icon: "fas fa-film"
			},
			classes: ["vn-confirm-dialog"],
			position: { width: 480 },
			content: `<p class="vn-seq-start-hint">${Q("vn.sequence.startHint")}</p><div class="vn-seq-start">${e.rowsHtml(t.steps ?? [])}</div>`,
			buttons: [{
				action: "cancel",
				label: Q("vn.dialog.btnCancel"),
				icon: "fas fa-times"
			}]
		}, {
			onClose: () => n,
			onSubmit: () => null,
			onRender: (e) => {
				let t = e.element.querySelectorAll(".vn-seq-pick");
				t.forEach((t) => t.addEventListener("click", () => {
					n = Number(t.dataset.index), e.close();
				})), t[0]?.focus();
			}
		});
	}
	_togglePicker(e = !1) {
		let t = this._bar(), n = t?.querySelector(".vn-seq-picker");
		if (!t || !n) return;
		let r = !n.hidden && n.classList.contains("vn-seq-commands") === e;
		this._closePicker(), this._scene._sceneStates.closePicker(), r || (n.classList.toggle("vn-seq-commands", e), n.innerHTML = e ? this._menuHtml() : this._pickerHtml(), n.querySelector(".vn-seq-search")?.addEventListener("input", (e) => {
			let t = e.target.value.trim().toLowerCase();
			for (let e of n.querySelectorAll(".vn-seq-pick")) e.hidden = !e.title.toLowerCase().includes(t);
		}), n.hidden = !1, n.querySelector(".vn-seq-pick.active")?.scrollIntoView({ block: "nearest" }), this._pickerOutside = (e) => {
			e.target instanceof Node && !t.contains(e.target) && this._closePicker();
		}, setTimeout(() => {
			this._pickerOutside && document.addEventListener("click", this._pickerOutside, !0);
		}, 0));
	}
	closePicker() {
		let e = this._bar()?.querySelector(".vn-seq-picker");
		return !e || e.hidden ? !1 : (this._closePicker(), !0);
	}
	_closePicker() {
		this._pickerOutside && document.removeEventListener("click", this._pickerOutside, !0), this._pickerOutside = null;
		let e = this._bar()?.querySelector(".vn-seq-picker");
		e && (e.hidden = !0);
	}
	attachListeners(e) {
		let t = (t, n) => $(document).on(`click${e}`, t, (e) => {
			e.stopPropagation(), e.currentTarget.disabled || n(e);
		});
		t(".vn-seq-first", () => this.go(0, { chooseState: !0 })), t(".vn-seq-prev", () => this.prev()), t(".vn-seq-next", () => this.next()), t(".vn-seq-last", () => this.go(this.steps.length - 1, { chooseState: !0 })), t(".vn-seq-counter", () => this._togglePicker()), t(".vn-seq-autoplay", () => this.toggleAutoplay()), t(".vn-seq-more", () => this._togglePicker(!0)), t(".vn-seq-pending", () => this.go(this.index, { apply: !0 })), t("[data-sequence-command]", (e) => {
			switch (this._closePicker(), e.currentTarget.dataset.sequenceCommand) {
				case "edit": return this.editCurrent(!1);
				case "settings": return this.editCurrent(!0);
				case "insert": return this.saveLiveToStep(!0);
				case "apply": return this.go(this.index, { apply: !0 });
				case "undo": return this.undoSave();
				case "duplicate": {
					let e = [...this.steps];
					return e.splice(this.index + 1, 0, {
						...e[this.index],
						id: foundry.utils.randomID()
					}), this._undo = null, this._write(this._preset, e);
				}
			}
		}), t(".vn-seq-save", () => this.saveLiveToStep()), t(".vn-seq-picker .vn-seq-pick", (e) => this.go(Number(e.currentTarget.dataset.index), { chooseState: !0 })), $(document).on(`keydown${e}`, (e) => {
			if (!this.active || this._scene.state.minimized || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
			let t = e.target;
			if (t instanceof Element && t.closest("input, textarea, select, [contenteditable], .application")) return;
			let n = {
				ArrowRight: 1,
				PageDown: 1,
				ArrowLeft: -1,
				PageUp: -1
			}[e.key ?? ""];
			n && (e.preventDefault(), e.stopPropagation(), this.go(this._index + n, { chooseState: !0 }));
		});
	}
}, Ns = {
	overlays: qn,
	lights: Qn
}, Ps = class {
	constructor(e) {
		this._scene = e, this.active = !1, this._selectedId = null, this._down = (e) => this._onPointerDown(e), this._key = (e) => this._onKey(e), this._wheel = (e) => this._onWheel(e), this._pending = null, this._timer = 0;
	}
	get _overlay() {
		return this._scene.$overlay?.[0] ?? null;
	}
	get _lists() {
		return this._pending ?? {
			overlays: this._scene.state.overlays,
			lights: this._scene.state.lights
		};
	}
	_find(e) {
		for (let t of Object.keys(Ns)) {
			let n = this._lists[t].find((t) => t.id === e);
			if (n) return {
				kind: t,
				item: n
			};
		}
		return null;
	}
	toggle() {
		this.set(!this.active);
	}
	set(e) {
		let t = this._overlay;
		if (e && !t) return;
		if (e && !this._scene.state.overlays.length && !this._scene.state.lights.length) {
			ui.notifications.info(game.i18n.localize("vn.overlay.editEmpty"));
			return;
		}
		if (e === this.active) return;
		this.active = e, this._selectedId = null;
		let n = e ? "addEventListener" : "removeEventListener";
		document[n]("pointerdown", this._down, !0), document[n]("keydown", this._key), document[n]("wheel", this._wheel, {
			capture: !0,
			passive: !1
		}), e || this._flush(), t?.classList.toggle("vn-overlays-editing", e), t?.querySelector(".vn-overlays-edit-button")?.classList.toggle("is-active", e), this.refresh();
	}
	reset() {
		this.active && (this.active = !1, this._selectedId = null, document.removeEventListener("pointerdown", this._down, !0), document.removeEventListener("keydown", this._key), document.removeEventListener("wheel", this._wheel, { capture: !0 }), clearTimeout(this._timer), this._pending = null);
	}
	refresh() {
		let e = this._overlay;
		if (!e) return;
		let t = this._lists;
		this._find(this._selectedId) || (this._selectedId = null), _t(e, this.active ? t.lights : []), this._syncCoverPicker(e, this.active ? t.overlays.filter((e) => e.fit === "cover") : []), Ze(e, this.active ? this._find(this._selectedId)?.item : null);
	}
	_syncCoverPicker(e, t) {
		let n = e.querySelector(".vn-overlay-cover-picker");
		if (!t.length) {
			n?.remove();
			return;
		}
		n || (n = document.createElement("div"), n.className = "vn-overlay-cover-picker", n.addEventListener("click", (e) => {
			let t = e.target.closest("button");
			t && (this._selectedId = t.dataset.id, this.refresh());
		}), e.append(n));
		let r = new Map([...n.children].map((e) => [e.dataset.id, e]));
		for (let e of t) {
			let t = r.get(e.id);
			r.delete(e.id), t || (t = document.createElement("button"), t.type = "button", t.dataset.id = e.id), t.textContent = e.name || It(e.src), t.classList.toggle("vn-overlay-hidden", !e.visible), t.setAttribute("aria-pressed", String(e.id === this._selectedId)), t.parentElement || n.append(t);
		}
		for (let e of r.values()) e.remove();
	}
	_show(e) {
		let t = this._overlay;
		Xn(t, e.overlays, { fade: !1 }), this._scene._atmosphere.setLights(e.lights), _t(t, e.lights);
		let n = [...e.overlays, ...e.lights].find((e) => e.id === this._selectedId);
		Ze(t, n);
	}
	_onPointerDown(e) {
		let t = this._overlay;
		if (!t?.contains(e.target) || e.target.closest(".vn-overlay-cover-picker")) return;
		let n = jt(e, this._selectedId);
		if (!n) return;
		if (this._selectedId = n.id ?? null, !n.id) {
			this.refresh();
			return;
		}
		e.preventDefault(), this.refresh();
		let { kind: r } = this._find(n.id) ?? {};
		r && Ht(t, e, {
			list: structuredClone(this._lists[r]),
			id: n.id,
			mode: n.mode,
			onChange: (e, t) => {
				let n = {
					...this._lists,
					[r]: e
				};
				this._show(n), t && (this._pending = null, this._commit(n));
			}
		});
	}
	_onWheel(e) {
		let t = this._overlay;
		if (!t?.contains(e.target) || t.classList.contains("is-dragging")) return;
		let n = this._selectedId ?? e.target.closest(".vn-overlay-item")?.dataset.overlayId, { kind: r, item: i } = this._find(n) ?? {}, a = i && Pt(i, e);
		if (!a || !r) return;
		e.preventDefault(), e.stopImmediatePropagation(), this._selectedId = i.id;
		let o = this._lists;
		this._pending = {
			...o,
			[r]: Ns[r](o[r].map((e) => e.id === i.id ? {
				...e,
				...a
			} : e))
		}, this._show(this._pending), clearTimeout(this._timer), this._timer = setTimeout(() => this._flush(), 300);
	}
	_flush() {
		clearTimeout(this._timer);
		let e = this._pending;
		this._pending = null, e && this._commit(e);
	}
	_onKey(e) {
		if (!this._selectedId || e.defaultPrevented || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || this._overlay?.classList.contains("is-dragging") || e.target.closest?.("input, textarea, select, [contenteditable]")) return;
		let t = e.code === "KeyV" || e.key?.toLowerCase() === "v", n = e.code === "KeyD" || e.key?.toLowerCase() === "d";
		if (!t && !n && !["Delete", "Backspace"].includes(e.key) || e.repeat) return;
		let { kind: r, item: i } = this._find(this._selectedId) ?? {};
		if (!i || !r) return;
		e.preventDefault();
		let a = { ...this._lists };
		if (clearTimeout(this._timer), this._pending = null, n) {
			let e = pt(a.overlays, a.lights, i.id, foundry.utils.randomID());
			if (!e) return;
			if ("full" in e) {
				ui.notifications.warn(game.i18n.format(e.full === "lights" ? "vn.overlay.lights.limit" : "vn.overlay.limit", { max: e.full === "lights" ? 25 : 50 }));
				return;
			}
			Object.assign(a, {
				overlays: e.overlays,
				lights: e.lights
			}), this._selectedId = e.id;
		} else t ? Object.assign(a, { [r]: a[r].map((e) => e.id === i.id ? {
			...e,
			visible: !i.visible
		} : e) }) : (Object.assign(a, { [r]: a[r].filter((e) => e.id !== i.id) }), this._selectedId = null);
		this._commit(a);
	}
	_commit(e) {
		let t = this._scene;
		if (JSON.stringify(e.overlays) === JSON.stringify(t.state.overlays) && JSON.stringify(e.lights) === JSON.stringify(t.state.lights)) return;
		let { musicUuid: n, musicTracks: r, soundCues: i, portraitScale: a, ...o } = t.state.toPayload();
		t.updateSceneLayout({
			...o,
			...e,
			transition: { type: "cut" }
		}) || t._applyOverlays();
	}
};
// scripts/visual-dialog/overlay/vn-scene-portraits.ts
function Fs(e, t = "visible") {
	e.classList.toggle("vn-character-hidden", t === "hidden"), e.classList.toggle("vn-character-name-hidden", t === "name-hidden");
	let n = t === "visible", r = e.dataset.name || "", i = e.querySelector(".vn-nameplate-text");
	i && (i.textContent = n ? r : "???", we(i)), n ? e.title = r : e.removeAttribute("title");
	let a = e.querySelector(".vn-character-img");
	a && (a.alt = n ? r : "");
}
var Is = class {
	constructor(e, t) {
		this.state = e, this.getOverlay = t;
	}
	applyTransforms() {
		document.documentElement.style.setProperty("--portrait-scale", String(this.state.portraitScale));
		for (let e of this.#e()) {
			let t = e.dataset.tokenId;
			if (!this.state.hasToken(t)) continue;
			let n = this.state.flipped[t] ? "-1" : "1";
			e.querySelector(".vn-character-img")?.style.setProperty("--flip-x", n), e.style.setProperty("--flip-x", n);
			let r = this.state.portraitScales[t];
			r === void 0 ? e.style.removeProperty("--char-scale") : e.style.setProperty("--char-scale", String(r));
		}
	}
	applyScale(e, t) {
		this.#t(e)?.style.setProperty("--char-scale", String(t));
	}
	applyEffects(e) {
		for (let t of this.#e()) {
			let n = t.dataset.tokenId;
			if (e !== void 0 && n !== e || !this.state.hasToken(n)) continue;
			let r = this.state.charFx[n];
			Me.apply(t, r, this.state.charFxSettings[n]), qt(t.querySelector(".vn-portrait-fx"), r);
		}
	}
	applyNameplates() {
		let e = un();
		for (let t of this.#e()) {
			let { tokenId: n, actorId: r } = t.dataset;
			this.state.hasToken(n) && Ke(t, Qe(Ae(e, r), this.state.portraitNameplates[n]));
		}
	}
	applyVisibility(e) {
		let t = this.#t(e);
		t && Fs(t, this.state.visibility[e] ?? "visible");
	}
	applyAllVisibility() {
		for (let e of this.#e()) Fs(e, this.state.visibility[e.dataset.tokenId] ?? "visible");
	}
	#e() {
		return this.getOverlay()?.querySelectorAll(".vn-character") ?? [];
	}
	#t(e) {
		return this.getOverlay()?.querySelector(`.vn-character[data-token-id="${CSS.escape(e)}"]`);
	}
}, Ls = class {
	#e;
	#t;
	constructor(e) {
		this.positionKey = e;
	}
	attach(e) {
		this.detach();
		let t = e?.querySelector(".vn-maximized-bar");
		t && (this.#e = new AbortController(), t.addEventListener("mousedown", (t) => this.#n(e, t), { signal: this.#e.signal }));
	}
	detach() {
		this.#e?.abort(), this.#e = null, this.#r();
	}
	setMinimized(e, t) {
		if (e) {
			if (e.classList.toggle("minimized", t), t) {
				let t = Xe(this.positionKey);
				typeof t?.x == "number" && Number.isFinite(t.x) && typeof t.y == "number" && Number.isFinite(t.y) && this.#i(e, t.x, t.y);
			} else {
				this.#r();
				for (let t of [
					"left",
					"top",
					"right",
					"bottom"
				]) e.style.removeProperty(t);
			}
		}
	}
	#n(e, t) {
		if (t.button !== 0 || !e.classList.contains("minimized") || t.target.closest("button")) return;
		t.preventDefault(), this.#r(), this.#t = new AbortController();
		let { signal: n } = this.#t, { clientX: r, clientY: i } = t, { left: a, top: o } = e.getBoundingClientRect();
		this.#i(e, a, o), document.addEventListener("mousemove", (t) => {
			this.#i(e, a + t.clientX - r, o + t.clientY - i);
		}, { signal: n }), document.addEventListener("mouseup", () => {
			let { left: t, top: n } = e.getBoundingClientRect();
			nn(this.positionKey, {
				x: t,
				y: n
			}), this.#r();
		}, { signal: n });
	}
	#r() {
		this.#t?.abort(), this.#t = null;
	}
	#i(e, t, n) {
		let r = kn(t, 0, window.innerWidth - e.offsetWidth), i = kn(n, 0, window.innerHeight - e.offsetHeight);
		Object.assign(e.style, {
			left: `${r}px`,
			top: `${i}px`,
			right: "auto",
			bottom: "auto"
		});
	}
}, Rs = class {
	overlay;
	active;
	_abort;
	_tasks;
	constructor(e) {
		this.overlay = e, this.active = !0, this._abort = new AbortController(), this._tasks = /* @__PURE__ */ new Map();
	}
	get signal() {
		return this._abort.signal;
	}
	timeout(e, t, n = () => {}) {
		if (!this.active) return;
		let r = setTimeout(() => {
			this._tasks.delete(r), this.active && e();
		}, t);
		return this._tasks.set(r, n), r;
	}
	dispose() {
		this.active = !1, this._abort.abort();
		for (let [e, t] of this._tasks) clearTimeout(e), t();
		this._tasks.clear();
	}
}, zs = (e) => "querySelector" in e ? e : e[0], Bs = (e) => e?.closest(".vn-frame-media") ?? e, Vs = class {
	applyBackground(e, t, n, r = null) {
		let i = zs(e);
		if (!i) return;
		let a = i.querySelector(".vn-bg-layer"), o = a?.querySelector(".vn-bg-video");
		if (!r && o && !o.error && o.getAttribute("src") === t && mn(t)) this.setOverlay(i, t, n);
		else {
			if (w.releaseVideos(a), o?.remove(), t && t !== "none") {
				if (mn(t)) {
					if (a) {
						a.style.backgroundImage = "";
						let e = r ?? Tn(t);
						a.appendChild(e), e.play().catch(() => {});
					}
				} else a && a.style.backgroundImage.replace(/\?t=\d+/, "").replace(/url\(["']?|["']?\)/g, "") !== t && (a.style.backgroundImage = Kt(t));
			} else a && (a.style.backgroundImage = "");
			this.setOverlay(i, t, n);
		}
	}
	setOverlay(e, t, n) {
		let r = zs(e);
		if (!r) return;
		let i = r.querySelector(".vn-background-overlay");
		n && t && t !== "none" ? i || Bs(r.querySelector(".vn-bg-layer"))?.insertAdjacentHTML("afterend", "<div class=\"vn-background-overlay\"></div>") : i?.remove();
	}
	async switchWithTransition(e, t, n, r, i, a = () => !0, o = {}) {
		if (!a()) return;
		let s = zs(e);
		if (await T.ready(t, null, o.signal), !a()) return;
		let c = s?.querySelector(".vn-bg-layer");
		if (!(c?.style.backgroundImage || c?.querySelector(".vn-bg-video")) || !t || t === "none" || i.type === "cut") {
			let r = t && T.isVideo(t) ? await w.prepareVideo(t, o.signal) : null;
			try {
				if (!a()) return;
				o.start?.(), this.applyBackgroundInstant(e, t, n, r);
			} finally {
				r && !r.isConnected && w.releaseVideos(r);
			}
		} else try {
			await w.switchBackground(s, t, i.type, i.bg || null, a, {
				...o,
				direction: i.direction
			}), a() && r?.resetZoom?.();
		} catch (r) {
			if (!a()) return;
			console.error("VN: Background transition failed:", r), o.start?.(), this.applyBackgroundInstant(e, t, n);
		}
	}
	applyBackgroundInstant(e, t, n, r = null) {
		let i = zs(e)?.querySelector(".vn-bg-layer");
		i && (i.style.transition = "none"), this.applyBackground(e, t, n, r), i && (i.offsetWidth, i.style.transition = "");
	}
	fadeOverlay(e, t, n) {
		let r = zs(e);
		if (!r) return;
		let i = r.querySelector(".vn-background-overlay"), a = !!n && n !== "none";
		if (t && a && !i) {
			let e = r.querySelectorAll(".vn-bg-layer"), t = document.createElement("div");
			t.className = "vn-background-overlay vn-bo-in", t.addEventListener("animationend", () => t.classList.remove("vn-bo-in"), { once: !0 }), Bs(e[e.length - 1])?.insertAdjacentElement("afterend", t);
		} else t && a || !i || (i.classList.remove("vn-background-overlay", "vn-bo-in"), i.classList.add("vn-bo-leaving", "vn-bo-out"), i.addEventListener("animationend", () => i.remove(), { once: !0 }), setTimeout(() => i.remove(), 1e3));
	}
}, Hs = "vn.actor.unknown", Us = class e {
	static _pendingSocket;
	static ID = "player-queue";
	static NS = ".vnScene";
	static MINIMIZED_POS_KEY = "player-queue-vn-minimized-pos";
	static ROW_CONFIG = {
		left: {
			enabled: !0,
			maxPerRow: 3,
			maxRows: 3
		},
		center: {
			enabled: !0,
			maxPerRow: 3,
			maxRows: 3
		},
		right: {
			enabled: !0,
			maxPerRow: 3,
			maxRows: 3
		}
	};
	static DEFAULTS = {
		PORTRAIT_SCALE: ge.portraitScale.value,
		SCALE_LIMITS: {
			...Ct,
			STEP: .1
		},
		ANIMATION_DELAY: 100
	};
	static SEL = {
		OVERLAY: "#vn-scene-overlay",
		CHARACTER: ".vn-character",
		QUEUE_ITEM: ".vn-queue-item.gm-clickable",
		QUEUE_HAND: ".vn-queue-hand"
	};
	state;
	favoriteActors;
	_savedFavorites;
	_$overlay;
	_creating;
	_closing;
	_gmOnly;
	_handPickerOpen = !1;
	_socketHandler;
	_dialogBuilder;
	_editorOptions;
	_nameplatePreferencesHook;
	_portraitExitPrompt = null;
	_wheelListener = null;
	_sceneLifetime = null;
	_closingLifetime = null;
	_persistStateDebounced;
	_atmosphere;
	_background;
	_portraits;
	_minimizedOverlay;
	_audio;
	_effectsUI;
	_overlayEditor;
	_sidebarDock;
	_clientStatus;
	_statusPanel;
	_sequence;
	_presetLink;
	_sceneStates;
	_html;
	_layout;
	_changes;
	_atmosphereControls;
	_portraitControls;
	_speakers;
	constructor() {
		this.state = new S(), this._setFavorites([]), this._$overlay = null, this._creating = !1, this._atmosphere = new Qo(), this._background = new Vs(), this._portraits = new Is(this.state, () => this.$overlay[0]), this._minimizedOverlay = new Ls(e.MINIMIZED_POS_KEY), this._editorOptions = {
			getState: () => this.state,
			actions: {
				createScene: (e) => this.createScene(e),
				updateSceneLayout: (e) => this.updateSceneLayout(e),
				launchPreset: (e, t) => this.launchPreset(e, t),
				isPrivate: () => this._gmOnly,
				sceneLifetime: () => this._sceneLifetime,
				bindPreset: (e) => this.bindPreset(e),
				syncSequence: (e) => this._sequence.syncPreset(e),
				syncPresetActors: (e) => {
					this.state.isActive && (this.state.presetActors = [...e]);
				},
				setPortraitScale: (e, t) => this.setPortraitScale(e, t)
			},
			favorites: {
				list: () => this.favoriteActors,
				load: () => this.loadFavoriteActors(),
				add: (e) => this.addToFavorites(e),
				remove: (e) => this.removeFromFavorites(e)
			}
		}, this._socketHandler = null, this._audio = new os(this), this._effectsUI = new _s(this), this._overlayEditor = new Ps(this), this._gmOnly = !1, this._closing = !1, this._sidebarDock = new ys(), this._clientStatus = new gs(this), this._statusPanel = new Ds(this, this._clientStatus), this._sequence = new Ms(this), this._presetLink = new As(this), this._sceneStates = new js(this), this._html = new Os(this, e.ROW_CONFIG), this._layout = new ci({
			state: this.state,
			getOverlay: () => this.$overlay,
			html: this._html,
			resolveTokens: (...t) => e.resolveTokens(...t),
			atmosphere: this._atmosphere,
			background: this._background,
			effectsUI: this._effectsUI,
			applyFrame: () => this._applyFrame(),
			applyVignette: () => this._applyVignetteUI(!1),
			particleLook: () => this._particleLook(),
			applyLayerUI: () => this._applyParticlesLayerUI(),
			applyCharFx: () => this._portraits.applyEffects(),
			settlePortraits: (e) => {
				this._portraits.applyTransforms(), this._portraits.applyAllVisibility(), this._portraits.applyEffects(), this._portraits.applyNameplates(), this._restoreSpeakers(e);
			},
			applyCaption: () => this._applyCaption(),
			applyOverlays: (e) => this._applyOverlays(e)
		}), this._changes = new es(this), this._atmosphereControls = new di(this), this._portraitControls = new fi(this), this._speakers = new pi(this), this._persistStateDebounced = Object.assign(() => this._changes.persist(!0, { defer: !0 }), { cancel: () => this._changes.cancelPending() });
	}
	async initialize() {
		this._registerSettings(), C.register(), $t.register(), this._nameplatePreferencesHook ??= Hooks.on(tn, () => this._portraits.applyNameplates()), await this.loadFavoriteActors(), on.isHost && $t.repairReferences().catch((e) => {
			console.error("VN: folder recovery failed", e), ui.notifications.error(game.i18n.localize("settingsApp.saveFailed"));
		});
	}
	initSocket(e) {
		this._socketHandler = new rs(this, e);
	}
	_registerSettings() {
		for (let [t, n, r] of [
			[
				"activeScene",
				Object,
				{}
			],
			[
				"privateActiveScene",
				Object,
				{}
			],
			[
				"favoriteActors",
				Array,
				[]
			]
		]) try {
			game.settings.register(e.ID, t, {
				name: t,
				scope: t === es.PRIVATE_KEY ? "client" : "world",
				config: !1,
				type: n,
				default: r,
				...t === "favoriteActors" ? { onChange: (e) => this._setFavorites(e) } : {}
			});
		} catch (e) {
			console.warn("VN: setting registration failed", t, e);
		}
	}
	static clamp = kn;
	static debounce(e, t = 50) {
		return Jt(e, t);
	}
	_cancelSceneWork() {
		this._portraitExitPrompt?.abort(), this._portraitExitPrompt = null;
		let e = this._sceneLifetime?.overlay;
		this._sceneLifetime?.dispose(), e?.querySelectorAll(".vn-character").forEach((e) => {
			e.style.visibility = "";
		}), this._sceneLifetime = null, this._persistStateDebounced.cancel(), this._cancelScaleEmits();
	}
	_cancelScaleEmits() {
		this._portraitControls._cancelScaleEmits();
	}
	get _scaleEmit() {
		return this._portraitControls._scaleEmit;
	}
	_finishClosing(e = this._closingLifetime) {
		e && (e.dispose(), w.releaseVideos(e.overlay), e.overlay?.remove(), this._atmosphere.destroyFor(e.overlay), this._closingLifetime === e && (this._closingLifetime = null, this._closing = !1));
	}
	static _sidePosition(e) {
		return pi.sidePosition(e);
	}
	get $overlay() {
		return this._$overlay?.length && document.contains(this._$overlay[0]) || (this._$overlay = $(e.SEL.OVERLAY)), this._$overlay;
	}
	_invalidateOverlayCache() {
		this._$overlay = null;
	}
	_cleanupListeners({ keepAtmosphere: t = !1 } = {}) {
		$(document).off(e.NS), this._overlayEditor.reset(), this._minimizedOverlay.detach(), this._wheelListener &&= (document.removeEventListener("wheel", this._wheelListener), null), this._effectsUI.detachListeners(), this._audio.detachListeners(), this._statusPanel.detachListeners(), t || this._atmosphere.destroy();
	}
	emitSocketEvent(e, t, n = !0) {
		return this._changes.emit(e, t, n);
	}
	handleSocketEvent(e, t) {
		this._socketHandler?.handle(e, t);
	}
	receiveClientStatus(e, t) {
		return this._clientStatus.receive(e, t);
	}
	setParallaxOptions(e) {
		this._atmosphere._parallax.setOptions(e);
	}
	setCameraEnabled(e) {
		this._atmosphere?._camera?.setEnabled(e && !this.liteMode), this._reapplyCameraDof();
	}
	_reapplyCameraDof() {
		let t = this.$overlay?.[0];
		if (!t) return;
		let n = Object.values(this.state.speakers).some(Boolean), r = game.settings.get(e.ID, "cameraEnabled"), i = game.settings.get(e.ID, "cameraDoF");
		t.classList.toggle("vn-camera-dof", n && !!r && !!i && !this.liteMode);
	}
	get liteMode() {
		try {
			return !!game.settings.get(e.ID, "liteMode");
		} catch {
			return !1;
		}
	}
	get inactiveLook() {
		let t = (t) => {
			try {
				return game.settings.get(e.ID, t) !== !1;
			} catch {
				return !0;
			}
		};
		return {
			dim: t("dimInactive"),
			blur: t("blurInactive")
		};
	}
	applyInactiveLook() {
		let e = this.$overlay?.[0];
		if (!e) return;
		let { dim: t, blur: n } = this.inactiveLook;
		e.classList.toggle("vn-no-dim", !t), e.classList.toggle("vn-no-blur", !n);
	}
	applyLiteMode() {
		let e = this.$overlay?.[0];
		e && (e.classList.toggle("vn-lite", this.liteMode), this._reinitAtmosphere(), this._reapplyCameraDof(), this._atmosphere.onSpeakerChange(e.querySelector(".vn-character.active")));
	}
	applyEffectFilters() {
		let e = this.$overlay?.[0];
		e && (this._reinitAtmosphere(), this._portraits.applyEffects(), this._reapplyCameraDof(), this._atmosphere.onSpeakerChange(e.querySelector(".vn-character.active")));
	}
	static resolveTokens(e, t = {}, n = {}) {
		return e.map((e) => {
			let r = xn(e), i = vn(r);
			if (i) {
				let a = game.actors.get(i);
				if (!a) {
					let a = t[e] || t[r];
					if (!a) return null;
					let o = n[e] || n[r] || game.i18n.localize(Hs);
					return {
						id: e,
						actor: {
							img: a,
							id: i,
							name: o
						},
						name: o,
						document: { texture: { src: a } }
					};
				}
				return {
					id: e,
					actor: a,
					name: a.name,
					document: { texture: { src: a.prototypeToken?.texture?.src || a.img } }
				};
			}
			let a = canvas?.tokens?.get(r);
			if (a) return e === r ? a : {
				id: e,
				actor: a.actor,
				name: a.name,
				document: a.document
			};
			for (let t of game.scenes?.contents ?? []) {
				let n = t.tokens.get(r);
				if (n?.actor) return {
					id: e,
					actor: n.actor,
					name: n.name || n.actor.name,
					document: { texture: { src: n.texture?.src || n.actor?.img } }
				};
			}
			let o = t[e] || t[r];
			if (o) {
				let t = n[e] || n[r] || game.i18n.localize(Hs);
				return {
					id: e,
					actor: {
						img: o,
						id: r,
						name: t
					},
					name: t,
					document: { texture: { src: o } }
				};
			}
			return null;
		}).filter((e) => e !== null);
	}
	_persistState(e = !0) {
		return this._changes.persist(e);
	}
	async restoreStateIfNeeded() {
		if (!this.state.isActive) try {
			let e = this._changes.savedScene();
			if (!e) return;
			let { gmOnly: t, sequence: n, presetLink: r, ...i } = e;
			if (!pn(i) || !i.leftIds?.length && !i.centerIds?.length && !i.rightIds?.length && !i.background) return;
			this.createScene({
				...i,
				leftIds: i.leftIds ?? [],
				centerIds: i.centerIds ?? [],
				rightIds: i.rightIds ?? [],
				gmOnly: !!t
			}, W.RESTORE), n && game.user.isGM ? this._sequence.restore(n) : r && typeof r == "object" && "presetId" in r && typeof r.presetId == "string" && game.user.isGM && this._presetLink.restore({
				presetId: r.presetId,
				activeStateId: "activeStateId" in r && typeof r.activeStateId == "string" ? r.activeStateId : null
			});
		} catch {}
	}
	_setFavorites(e) {
		Array.isArray(e) && e.every((e) => typeof e == "string") && (this.favoriteActors = [...e], this._savedFavorites = new Set(e));
	}
	async loadFavoriteActors() {
		try {
			this._setFavorites(game.settings.get(e.ID, "favoriteActors") ?? []);
		} catch (e) {
			console.warn("VN: cannot load favorites", e);
		}
	}
	saveFavoriteActors() {
		let e = new Set(this.favoriteActors);
		return this._editFavorites([...e].filter((e) => !this._savedFavorites.has(e)), [...this._savedFavorites].filter((t) => !e.has(t)));
	}
	async _editFavorites(e, t) {
		try {
			let { draft: n } = await on.mutate("favoriteActors", (n) => {
				for (let e of t) {
					let t = n.indexOf(e);
					t >= 0 && n.splice(t, 1);
				}
				for (let t of e) n.includes(t) || n.push(t);
			});
			this._setFavorites(n);
		} catch (e) {
			console.error("VN: favorite update failed", e), await this.loadFavoriteActors(), ui.notifications.error(game.i18n.localize("settingsApp.saveFailed"));
		}
	}
	addToFavorites(e) {
		return this._editFavorites([e], []);
	}
	removeFromFavorites(e) {
		return this._editFavorites([], [e]);
	}
	setPortraitScale(e, t) {
		return this._portraitControls.setPortraitScale(e, t);
	}
	setCharacterScale(e, t, n) {
		return this._portraitControls.setCharacterScale(e, t, n);
	}
	applyFlip(e, t, n) {
		return this._portraitControls.applyFlip(e, t, n);
	}
	applyVisibility(e, t, n) {
		return this._portraitControls.applyVisibility(e, t, n);
	}
	setPortraitEffect(e, t, n, r) {
		return this._portraitControls.setPortraitEffect(e, t, n, r);
	}
	startSceneMusic(e) {
		if (this._changes.canPlayAudio()) return this._audio.start(e);
	}
	stopSceneMusic(e = !1) {
		if (this._changes.canPlayAudio()) return this._audio.stop(e);
	}
	playSoundCue(e) {
		if (this._changes.canPlayAudio()) return this._audio.playCue(e);
	}
	_syncSceneMusic(t = !0, r = !1) {
		if (this._audio.clearDraft(), this._changes.canPlayAudio(t)) this._audio.transition(n(this.state), { replayOnce: r });
		else if (t === W.RESTORE || t === W.SOCKET) {
			let i = this._gmOnly ? game.settings.get(e.ID, es.PUBLIC_KEY) : this.state.toPayload();
			this._audio.observe(n(pn(i) ? i : {}), {
				restore: t === W.RESTORE,
				replayOnce: r
			});
		}
	}
	_generateSoundsWrapHTML() {
		return this._audio.buildToolbarHTML();
	}
	_generateSidebarButtonHTML() {
		return this._sidebarDock.buildToolbarHTML();
	}
	_generateStatusButtonHTML() {
		return this._statusPanel.buildToolbarHTML();
	}
	setBackgroundOverlay(e, t = !0) {
		this._changes.canApply(t) && (this.state.backgroundOverlay = e, this._background.setOverlay(this.$overlay, this.state.background, e), this._effectsUI.syncSettings(), this._changes.commit("setBackgroundOverlay", { enabled: e }, t));
	}
	setVignette(e, t = !0) {
		this._changes.canApply(t) && (this.state.vignette = e, this._applyVignetteUI(), this._changes.commit("setVignette", { enabled: e }, t));
	}
	setGroundFog(e, t = !0) {
		this._changes.canApply(t) && (this.state.groundFog = e, this._applyVignetteUI(), this._changes.commit("setGroundFog", { enabled: e }, t));
	}
	setFrameSettings(e, t = !0) {
		if (!this.state.isActive || !this._changes.canApply(t) || !ue(e)) return;
		let { frame: n, ...r } = e;
		Object.assign(this.state, r), Object.hasOwn(r, "backgroundOverlay") && this._background.setOverlay(this.$overlay, this.state.background, r.backgroundOverlay), n && (this.state.frame = ge.frame.normalize({
			...this.state.frame,
			...n
		}), this._applyFrame()), this._applyVignetteUI(), this._changes.commit("setFrameSettings", { frameSettings: e }, t);
	}
	shakeFrame(e = !0) {
		this.state.isActive && this._changes.canApply(e) && (hn(this.$overlay?.[0]), this._changes.emit("shakeFrame", {}, e));
	}
	_applyFrame() {
		wn(this.$overlay?.[0], this.state.frame), this._atmosphere.setFrameMotion(this.state.frame);
	}
	_applyVignetteUI(e = !0) {
		let t = this.$overlay?.[0];
		t?.classList.toggle("vn-no-vignette", this.state.vignette === !1), t?.classList.toggle("vn-no-fog", this.state.groundFog === !1), e && this._effectsUI.syncSettings();
	}
	setParticleIntensity(e, t) {
		return this._atmosphereControls.setParticleIntensity(e, t);
	}
	_particleLook() {
		return this._atmosphereControls._particleLook();
	}
	setParticleSettings(e, t) {
		return this._atmosphereControls.setParticleSettings(e, t);
	}
	setParticleDepth(e, t) {
		return this._atmosphereControls.setParticleDepth(e, t);
	}
	setParticleWind(e, t) {
		return this._atmosphereControls.setParticleWind(e, t);
	}
	setParticleGusts(e, t) {
		return this._atmosphereControls.setParticleGusts(e, t);
	}
	setParticleWrap(e, t) {
		return this._atmosphereControls.setParticleWrap(e, t);
	}
	setParticleEffect(e, t) {
		return this._atmosphereControls.setParticleEffect(e, t);
	}
	setVisualEffect(e, t) {
		return this._atmosphereControls.setVisualEffect(e, t);
	}
	setVisualAngle(e, t) {
		return this._atmosphereControls.setVisualAngle(e, t);
	}
	setVisualSettings(e, t) {
		return this._atmosphereControls.setVisualSettings(e, t);
	}
	setParticlesLayer(e, t) {
		return this._atmosphereControls.setParticlesLayer(e, t);
	}
	_applyParticlesLayerUI() {
		return this._atmosphereControls._applyParticlesLayerUI();
	}
	_reinitAtmosphere() {
		return this._atmosphereControls._reinitAtmosphere();
	}
	_initAtmosphere() {
		return this._atmosphereControls._initAtmosphere();
	}
	broadcastToPlayers() {
		game.user.isGM && this.state.isActive && (this._changes.setPrivate(!1), this._dialogBuilder?.syncPrivacy(), this._changes.commit("open", this.state.toPayload()), this._sequence.preload(), this._syncSceneMusic(!0, !0), this._updateGmOnlyUI());
	}
	preloadImages(e) {
		Array.isArray(e) && T.enqueue(e.filter((e) => typeof e == "string").slice(0, 300));
	}
	_updateGmOnlyUI() {
		let e = this.$overlay?.[0];
		if (!e) return;
		let t = e.querySelector(".vn-broadcast-button");
		t && (t.style.display = this._gmOnly ? "" : "none"), e.classList.toggle("vn-gm-only", this._gmOnly);
	}
	setMinimized(e, t = !0, n = !0, r = !1) {
		if (n && !game.user.isGM && !r) return;
		let i = this.$overlay[0];
		e && (i?.querySelector(".vn-fx-menu:popover-open")?.hidePopover(), w.cancelStage(i), this._sidebarDock.close()), this.state.minimized = e, this._minimizedOverlay.setMinimized(i, e), n && this._changes.commit(e ? "minimize" : "maximize", {}, t, { persist: !1 }), U.refreshFloating();
	}
	_setMinimizedSelf(e) {
		game.user.isGM && this.setMinimized(e, !1, !1);
	}
	async _loadEditor() {
		if (!this._dialogBuilder) {
			let { VNDialogBuilder: e } = await Rr();
			this._dialogBuilder ??= new e(this._editorOptions);
		}
		return this._dialogBuilder;
	}
	async openSceneDialog() {
		if (game.user.isGM) return (await this._loadEditor()).openSceneDialog();
	}
	async editSceneDialog() {
		if (!game.user.isGM) return;
		let e = this._sceneLifetime, t = await this._loadEditor();
		if (this._sceneLifetime === e) return t.editSceneDialog();
	}
	async openPortraitSizeDialog() {
		return (await this._loadEditor()).openScaleDialog();
	}
	createScene(e, t = !0) {
		if (this._creating || !this._changes.canApply(t)) return !1;
		if (!pn(e)) throw TypeError("Invalid VN scene payload");
		this._creating = !0, this._closing = !1;
		try {
			this._doCreateScene(e, t);
		} finally {
			this._creating = !1;
		}
		return !0;
	}
	async launchPreset(e, { gmOnly: t = !1, stepIndex: r = null, stateId: i } = {}) {
		if (!C.isSequence(e)) return i === void 0 && e.states?.length && (i = await js.promptStart(e), i === void 0) || !this.createScene(c({
			...en(e, i),
			...t ? { gmOnly: t } : {}
		})) ? !1 : (this._presetLink.start(e, i), !0);
		let a = e.steps ?? [];
		if (!a.length) return ui.notifications.warn(game.i18n.localize("vn.sequence.emptyWarn")), !1;
		let o = r == null ? a.length > 1 ? await Ms.promptStart(e) : 0 : Number(r);
		if (o === null) return !1;
		o = Math.min(Math.max(Math.trunc(o) || 0, 0), a.length - 1);
		let s = b(a, o);
		if (i === void 0 && s.states?.length && (i = await js.promptStart(s), i === void 0)) return !1;
		i = ut(s, i);
		let l = en(s, i), u = i ? n(l) : an(a, o), d = it(e.captionStyle, l.captionStyle);
		return this.createScene(c({
			...l,
			captionStyle: d,
			musicUuid: null,
			musicTracks: u,
			gmOnly: t
		})) ? (this._sequence.start(e, o, i), !0) : !1;
	}
	bindPreset(e) {
		this.state.isActive && !this._sequence.active && this._presetLink.start(e);
	}
	_doCreateScene(n, r) {
		n.gmOnly && this._changes.isLocal(r) && this._changes.flushPending(), this._cancelSceneWork(), this._finishClosing(), this._layout.invalidate(!0), this._sequence.stop(), this._presetLink.stop(), this._sceneStates.stop(), this._atmosphere.destroy(), this.state.reset(), this.state.fromPayload(n), T.resetFailures(), this.state.portraitScales = fi._normalizePortraitMap(this.state.portraitScales), this.state.flipped = fi._normalizePortraitMap(this.state.flipped), this._changes.setPrivate(n.gmOnly, r), this._syncSceneMusic(r, !0), this._sidebarDock.close();
		let i = this.$overlay[0];
		i && w.releaseVideos(i), $(e.SEL.OVERLAY).remove(), this._invalidateOverlayCache(), this._cleanupListeners();
		let a = Object.fromEntries(S.POSITIONS.map((t) => [t, e.resolveTokens(this.state[`${t}Ids`], this.state.portraitImages, this.state.portraitNames)]));
		$("body").append(this._html.scene(a)), this._invalidateOverlayCache(), this._clientStatus.start();
		let o = this._sceneLifetime = new Rs(this.$overlay[0]);
		this._portraits.applyNameplates(), t(this.$overlay[0]), this._portraits.applyTransforms(), U.refreshFloating(), this.state.initialEntrance !== "none" && this.$overlay[0].querySelectorAll(".vn-character").forEach((e) => e.style.visibility = "hidden"), this._applyFrame(), this._applyOverlays(!1), this._background.applyBackground(this.$overlay, this.state.background, this.state.backgroundOverlay);
		let s = () => o.timeout(() => {
			this.activateSceneListeners(), this._portraits.applyTransforms(), this._initAtmosphere(), this._animateInitialCharacters(), this._restoreSpeakers({ ...this.state.speakers }), this._portraits.applyEffects(), this._applyCaption(), game.user.isGM && this._updateGmOnlyUI();
		}, e.DEFAULTS.ANIMATION_DELAY), c = [T.readyOverlays(this.state.overlays, o.signal), this._atmosphere.prepareLights(this.$overlay[0], this.state.lights, o.signal)].filter(Boolean);
		c.length ? (o.overlay.dataset.vnPreparingOverlays = "", Promise.all(c).then(() => {
			o.active && (delete o.overlay.dataset.vnPreparingOverlays, s());
		})) : s(), this._changes.commit("open", this.state.toPayload(), r);
	}
	updateSceneLayout(e, t = !0, { replaySceneSounds: r = !1 } = {}) {
		if (!this.state.isActive || !this._changes.canApply(t)) return !1;
		if (!pn(e)) throw TypeError("Invalid VN scene payload");
		let i = e.transition ?? null, a = this._layout.invalidate(), o = this._layout.prepare(si(this.state, e, fi._normalizePortraitMap), i?.portraitExit), s = w.timing(i, this.state.characterEntrance), c = this._gmOnly;
		"gmOnly" in e && this._changes.isLocal(t) && this._changes.setPrivate(e.gmOnly, t);
		let l = JSON.stringify(n(this.state));
		(Array.isArray(e.musicTracks) || e.musicUuid !== void 0) && (this.state.musicTracks = Array.isArray(e.musicTracks) ? qe(e.musicTracks) : null, this.state.musicUuid = e.musicUuid ?? null), e.soundCues != null && (this.state.soundCues = structuredClone(e.soundCues), this._gmOnly ? this._audio.syncCues(!1, this._audio.cues) : (t === W.SOCKET || this._changes.canPlayAudio(t)) && this._audio.syncCues());
		let u = c && !this._gmOnly;
		(u || r || l !== JSON.stringify(n(this.state))) && this._syncSceneMusic(t, u || r), this._audio.updatePanel(), this._updateGmOnlyUI();
		let d = u ? "open" : "updateScene";
		this._changes.commit(d, {
			...this.state.toPayload(),
			transition: i,
			...r ? { replaySceneSounds: r } : {}
		}, t);
		let f = U.getQueue();
		return requestAnimationFrame(() => this._layout.render(o, s, a, f)), !0;
	}
	async _promptPortraitExit(t) {
		if (!game.user.isGM || !t || this._portraitExitPrompt) return;
		let n = t.dataset.tokenId, r = e._sidePosition($(t));
		if (!r || !n || !this.state.getIdsForPosition(r).includes(n)) return;
		let i = this._portraitExitPrompt = new AbortController(), { signal: a } = i, o = (e) => game.i18n.localize(e), s = Object.entries(Tt).map(([e, { icon: t }]) => ({
			action: e,
			label: o(`vn.portraitExit.types.${e}`),
			icon: `fas ${t}`
		}));
		s.push({
			action: "cancel",
			label: o("vn.dialog.btnCancel"),
			icon: "fas fa-times",
			default: !0
		});
		try {
			let e = await _e({
				classes: ["vn-confirm-dialog", "vn-portrait-exit-dialog"],
				window: {
					title: game.i18n.format("vn.portraitExit.title", { name: t.dataset.name }),
					icon: "fas fa-person-walking-arrow-right"
				},
				position: { width: 440 },
				modal: !0,
				buttons: s
			}, { onRender: (e) => {
				let t = () => e.close();
				a.aborted ? t() : (a.addEventListener("abort", t, { once: !0 }), e.addEventListener("close", () => a.removeEventListener("abort", t), { once: !0 }));
			} });
			if (a.aborted || typeof e != "string" || !t.isConnected || !Object.hasOwn(Tt, e) || !this.state.getIdsForPosition(r).includes(n)) return;
			let { leftIds: i, centerIds: o, rightIds: c } = this.state, l = {
				leftIds: i,
				centerIds: o,
				rightIds: c
			};
			l[`${r}Ids`] = l[`${r}Ids`].filter((e) => e !== n), l.speakers = { ...this.state.speakers }, l.speakers[r] === n && (l.speakers[r] = null), l.transition = {
				type: "cut",
				portraitExit: {
					tokenId: n,
					position: r,
					type: e
				}
			}, this.updateSceneLayout(l);
		} finally {
			this._portraitExitPrompt === i && (this._portraitExitPrompt = null);
		}
	}
	_applyOverlays(e = !0) {
		Xn(this.$overlay?.[0], this.state.overlays, { fade: e }), this._atmosphere.setLights(this.state.lights), this._overlayEditor.active && this._overlayEditor.refresh();
	}
	_applyCaption() {
		let e = this.$overlay?.[0]?.querySelector(".vn-caption"), t = e?.querySelector(".vn-caption-text");
		if (!e || !t) return;
		nt(t, this.state.captionStyle);
		let n = this.state.caption || "";
		n ? (e.hidden || t.textContent !== n) && (t.textContent = n, e.hidden = !1, e.classList.remove("vn-caption--in"), e.offsetWidth, e.classList.add("vn-caption--in")) : (e.hidden = !0, t.textContent = "");
	}
	closeScene(e = !0) {
		if (!this._changes.canApply(e) || this._closing) return;
		this._cancelSceneWork(), this._layout.invalidate(!0), this._closing = !0, this._handPickerOpen = !1, this._audio.clearDraft(), this._changes.canPlayAudio(e) ? this.stopSceneMusic(!0) : e === W.SOCKET && this._audio.silence(), this._sequence.stop(), this._presetLink.stop(), this._sceneStates.stop(), this._sidebarDock.close(), this._clientStatus.stop();
		let t = this.$overlay;
		if (this._cleanupListeners({ keepAtmosphere: !!t.length }), t.length) {
			let e = t[0], n = this._closingLifetime = new Rs(e), r = e.querySelectorAll(".vn-character");
			r.forEach((e, t) => n.timeout(() => w.exitCharacter(e), t * 50));
			let i = Math.min(r.length * 50 + 600, 900);
			n.timeout(() => {
				t.addClass("vn-closing"), n.timeout(() => this._finishClosing(n), 600);
			}, i), n.timeout(() => U.refreshFloating(), 200);
		} else this._closing = !1;
		this._invalidateOverlayCache(), this.state.reset(), this._dialogBuilder?.sceneClosed(), this._changes.commit("close", {}, e), t.length || U.refreshFloating();
	}
	_restoreSpeakers(e) {
		return this._speakers._restoreSpeakers(e);
	}
	setActiveSpeaker(e, t, n) {
		return this._speakers.setActiveSpeaker(e, t, n);
	}
	_applyExplicitSpeaker(e, t, n) {
		return this._speakers._applyExplicitSpeaker(e, t, n);
	}
	setExclusiveSpeaker(e, t) {
		return this._speakers.setExclusiveSpeaker(e, t);
	}
	focusQueuedSpeaker(e) {
		return this._speakers.focusQueuedSpeaker(e);
	}
	updateQueueDisplay() {
		if (!this.state.isActive) return;
		let e = U.getQueue(), t = document.activeElement?.closest?.(".vn-queue-display") ? document.activeElement : null, n = t instanceof HTMLElement ? t.matches(".vn-queue-pick") ? `.vn-queue-pick[data-priority="${t.dataset.priority}"]` : t.matches(".vn-queue-lower") ? ".vn-queue-lower" : t.matches(".vn-queue-hand") ? ".vn-queue-hand" : null : null;
		$(".vn-queue-display").html(this._html.queueDisplay(e)), n && document.querySelector(`.vn-queue-display ${n}`)?.focus(), this._updateCharacterBorders();
	}
	_updateCharacterBorders() {
		if (!this.state.isActive || !U.available) return;
		let e = U.buildActorIndex(U.getQueue());
		document.querySelectorAll(".vn-character").forEach((t) => {
			let n = xn(t.dataset.tokenId), r = vn(n), i = r ? game.actors.get(r) : canvas?.tokens?.get(n)?.actor;
			t.classList.remove("queue-priority-0", "queue-priority-1", "queue-priority-2");
			let a = U.resolveActorPriority(i, e);
			a ? (t.style.setProperty("--queue-color", a.color), t.classList.add(`queue-priority-${a.priority}`)) : t.style.removeProperty("--queue-color");
			let o = t.querySelector(":scope > .vn-queue-mark");
			a ? o ? Number(o.dataset.priority) !== a.priority && (o.dataset.priority = String(a.priority), o.src = U.getPriorityIcon(a.priority)) : t.insertAdjacentHTML("beforeend", this._html.queueMark(a.priority)) : o?.remove();
		});
	}
	_animateInitialCharacters(e = 120) {
		let t = this.$overlay[0];
		if (!t) return;
		let n = this.state.initialEntrance;
		if (n === "none") return;
		let r = this._layout._revision;
		t.querySelectorAll(".vn-character").forEach((t, i) => {
			t.classList.contains("vn-exiting") || (t.style.visibility = "hidden", this._sceneLifetime?.timeout(() => {
				this._layout.isCurrent(r) && t.isConnected && !t.classList.contains("vn-exiting") ? w.enterCharacter(t, n) : t.style.visibility = "";
			}, i * e, () => {
				t.style.visibility = "";
			}));
		});
	}
	activateSceneListeners() {
		this._cleanupListeners({ keepAtmosphere: !0 });
		let t = e.NS;
		$(document).on(`click${t}`, ".vn-close-button", () => this.closeScene(!0)), this._sidebarDock.attachListeners(t), this._setupHandListeners(t), this._minimizedOverlay.attach(this.$overlay[0]), $(document).on(`keydown${t}`, (e) => {
			if (e.key === "Escape") {
				if (document.querySelector(".vn-fx-menu:popover-open") || this._sidebarDock.close() || this._sequence.closePicker() || this._sceneStates.closePicker()) return;
				if (this._overlayEditor.active) {
					this._overlayEditor.set(!1);
					return;
				}
				if (this._handPickerOpen) {
					this._setHandPicker(!1, !0);
					return;
				}
				let e = document.querySelector("#vn-scene-overlay .vn-atmosphere-picker:not([hidden])");
				if (e) {
					e.hidden = !0;
					return;
				}
				this.state.minimized || this.closeScene(!0);
			}
		}), game.user.isGM && this._setupGMListeners(t), this._setupCharacterListeners();
	}
	_setupHandListeners(t) {
		let { QUEUE_HAND: n } = e.SEL;
		$(document).on(`click${t}`, n, (e) => {
			e.stopPropagation(), this._setHandPicker(!this._handPickerOpen, !this._handPickerOpen);
		}), $(document).on(`click${t}`, ".vn-queue-pick", (e) => {
			e.stopPropagation(), U.joinWithPriority(Number(e.currentTarget.dataset.priority)), this._setHandPicker(!1, !0);
		}), $(document).on(`click${t}`, ".vn-queue-lower", (e) => {
			e.stopPropagation(), U.leaveQueue(), this._setHandPicker(!1, !0);
		}), $(document).on(`mousedown${t}`, (e) => {
			let t = e.target;
			this._handPickerOpen && t instanceof Element && !t.closest(".vn-queue-hand-wrap") && this._setHandPicker(!1);
		});
	}
	_setHandPicker(e, t = !1) {
		this._handPickerOpen !== e && (this._handPickerOpen = e, this.updateQueueDisplay(), t && (e ? document.querySelector(".vn-queue-pick.active") ?? document.querySelector(".vn-queue-pick") : document.querySelector(".vn-queue-hand"))?.focus());
	}
	_setupGMListeners(t) {
		this._effectsUI.attachListeners(t), this._audio.attachListeners(t), this._statusPanel.attachListeners(t);
		let { STEP: n } = e.DEFAULTS.SCALE_LIMITS, r = {
			".vn-settings-button": () => this.editSceneDialog(),
			".vn-overlays-edit-button": () => this._overlayEditor.toggle(),
			".vn-minimize-all-button": () => this.setMinimized(!0, !0, !0),
			".vn-minimize-self-button": () => this._setMinimizedSelf(!0),
			".vn-maximize-all-button": () => this.setMinimized(!1, !0, !0),
			".vn-maximize-self-button": () => this._setMinimizedSelf(!1),
			"#decrease-size": () => this.setPortraitScale(this.state.portraitScale - n, !0),
			"#increase-size": () => this.setPortraitScale(this.state.portraitScale + n, !0),
			"#reset-size": () => this.setPortraitScale(e.DEFAULTS.PORTRAIT_SCALE, !0),
			"#size-dialog": () => this.openPortraitSizeDialog()
		};
		for (let [e, n] of Object.entries(r)) $(document).on(`click${t}`, e, n);
		$(document).on(`click${t}`, "#vn-scene-overlay .vn-portrait-fx", (t) => {
			t.preventDefault(), t.stopPropagation();
			let n = t.currentTarget, r = n.closest(e.SEL.CHARACTER), i = r?.dataset.tokenId;
			r && i && this.state.hasToken(i) && $e(this.$overlay[0], n, this.state.charFx[i], (e) => this.setPortraitEffect(i, e), {
				image: r.querySelector("img.vn-character-img"),
				actions: [
					[
						"fa-arrows-left-right",
						"vn.overlay.flip",
						() => this.applyFlip(i, !this.state.flipped[i])
					],
					[
						"fa-eye",
						"vn.overlay.visibility",
						() => {
							let e = S.VISIBILITY_CYCLE;
							this.applyVisibility(i, e[(e.indexOf(this.state.visibility[i] ?? "visible") + 1) % e.length]);
						}
					],
					...[-1, 1].map((e) => [
						e > 0 ? "fa-magnifying-glass-plus" : "fa-magnifying-glass-minus",
						e > 0 ? "vn.dialog.larger" : "vn.dialog.smaller",
						() => this.setCharacterScale(i, (this.state.portraitScales[i] ?? 1) + e * .05)
					])
				],
				settings: this.state.charFxSettings[i],
				onChange: (e) => this.setPortraitEffect(i, this.state.charFx[i] ?? "none", !0, e)
			});
		}), $(document).on(`click${t}`, "#vn-scene-overlay .vn-portrait-remove", (t) => (t.stopPropagation(), this._promptPortraitExit(t.currentTarget.closest(e.SEL.CHARACTER)))), $(document).on(`click${t}`, ".vn-broadcast-button", () => this.broadcastToPlayers()), this._sequence.attachListeners(t), this._presetLink.attachListeners(t), this._sceneStates.attachListeners(t), $(document).on(`click${t}`, e.SEL.QUEUE_ITEM, (e) => {
			e.stopPropagation(), U.announceAndRemove($(e.currentTarget).data("user-id"));
		}), $(document).on(`contextmenu${t}`, e.SEL.QUEUE_ITEM, (e) => {
			e.preventDefault(), e.stopPropagation(), U.removeFromQueue($(e.currentTarget).data("user-id"));
		});
	}
	_openActorSheet(e) {
		let t = vn(e);
		(t ? game.actors.get(t) : canvas?.tokens?.get(e)?.actor)?.sheet?.render(!0);
	}
	_setupCharacterListeners() {
		let t = e.NS, n = e.SEL.CHARACTER;
		$(document).on(`click${t}`, n, (e) => {
			e.preventDefault(), e.stopPropagation();
			let t = $(e.currentTarget).data("token-id");
			game.user.isGM && e.shiftKey ? this._openActorSheet(t) : e.ctrlKey ? this.setExclusiveSpeaker(t, !0) : this.setActiveSpeaker(t, !0);
		}), $(document).on(`mousedown${t}`, n, (e) => {
			if (!game.user.isGM || e.button !== 1) return;
			e.preventDefault(), e.stopImmediatePropagation();
			let t = $(e.currentTarget).data("token-id"), n = !this.state.flipped[t];
			this.applyFlip(t, n);
		}), $(document).on(`contextmenu${t}`, n, (e) => {
			if (!game.user.isGM) return;
			e.preventDefault(), e.stopImmediatePropagation();
			let t = $(e.currentTarget).data("token-id"), n = this.state.visibility[t] ?? "visible", r = S.VISIBILITY_CYCLE, i = r[(r.indexOf(n) + 1) % r.length];
			this.applyVisibility(t, i, !0);
		}), this._wheelListener = (e) => {
			if (!game.user.isGM || !e.altKey) return;
			let t = e.target instanceof Element && e.target.closest(n);
			if (!t) return;
			e.preventDefault(), e.stopImmediatePropagation();
			let r = t.dataset.tokenId, i = this.state.portraitScales[r] ?? 1, a = e.deltaY > 0 ? -.05 : .05;
			this.setCharacterScale(r, i + a);
		}, document.addEventListener("wheel", this._wheelListener, { passive: !1 });
	}
};
window.VisualNovelScene = Us, window.VNSceneState = S, window.QueueBridge = U, window.VNPresets = C;
// scripts/main.ts
function Ws(e, t, n, r, i) {
	let a = document.createElement("li");
	a.innerHTML = `
        <button type="button"
                class="control ui-control layer icon fa-solid ${n}"
                role="tab" data-action="control" data-control="${t}"
                aria-pressed="false" aria-label="${r}"
                aria-controls="scene-controls-tools">
        </button>`;
	let o = a.querySelector("button");
	o && (o.addEventListener("click", (t) => {
		t.preventDefault(), i(), e.querySelectorAll("button").forEach((e) => e.setAttribute("aria-pressed", "false")), o.setAttribute("aria-pressed", "true");
	}), e.appendChild(a));
}
function Gs() {
	let e = document.querySelector("#scene-controls-layers");
	e && (e.querySelector("[data-control=\"queue\"]")?.closest("li")?.remove(), e.querySelector("[data-control=\"vn-scene\"]")?.closest("li")?.remove(), Ws(e, "queue", "fa-users", game.i18n.localize("playerQueue.control.queueLabel"), () => j.instance?.toggleQueue()), game.user?.isGM && Ws(e, "vn-scene", "fa-theater-masks", game.i18n.localize("playerQueue.control.vnSceneLabel"), () => window.visualNovelScene?.openSceneDialog()));
}
var Ks = null;
function qs() {
	if (Ks) return;
	let e = document.querySelector("#scene-controls");
	e && (Ks = new MutationObserver(() => Gs()), Ks.observe(e, {
		childList: !0,
		subtree: !1
	}));
}
Hooks.once("init", () => {
	ai(), j.initialize(), game.keybindings.register(j.ID, "raiseHand", {
		name: "playerQueue.keybindings.raiseHand.name",
		hint: "playerQueue.keybindings.raiseHand.hint",
		editable: [{ key: "KeyH" }],
		onDown: () => {
			let e = window.visualNovelScene;
			return game.user.isGM || !e?.state.isActive || e.state.minimized ? !1 : (j.instance?.toggleHand(), !0);
		}
	});
}), Hooks.once("socketlib.ready", () => {
	let e = socketlib.registerModule("player-queue");
	j.socket = e, on.socket = e, e.register("vnStoreCommit", function(e) {
		return on.handleRequest(e, this?.socketdata?.userId);
	}), e.register("playerQueueRequest", function(e) {
		return j.instance?.network.handleRequest(e, this?.socketdata?.userId) ?? {
			ok: !1,
			reason: "not-ready"
		};
	}), e.register("vnScene", function(e) {
		window.visualNovelScene?.handleSocketEvent(e, this?.socketdata?.userId);
	}), e.register("vnClientStatus", function(e) {
		return window.visualNovelScene?.receiveClientStatus(e, this?.socketdata?.userId) ?? {
			ok: !1,
			reason: "not-ready"
		};
	}), Us._pendingSocket = e;
}), Hooks.once("ready", async () => {
	j.instance && !j.instance.isLoaded && await j.instance.loadQueue(), j.instance?.updateTheme(j.setting("darkTheme"));
	let e = j.setting("nameplateImage");
	game.user.isGM && typeof e == "string" && (e?.includes("dialog name lables") || e?.includes("name_lable_")) && (e = e.replace("dialog name lables", "dialog name labels").replace("name_lable_", "name_label_"), game.settings.set(j.ID, "nameplateImage", e).catch(() => {})), Be(e), Ue(j.setting("nameplateFont")), ie(j.setting("nameplateColor"));
	let t = new Us();
	await t.initialize(), Us._pendingSocket && (t.initSocket(Us._pendingSocket), delete Us._pendingSocket), window.visualNovelScene = t, await t.restoreStateIfNeeded();
}), Hooks.on("renderSceneControls", () => {
	Gs(), qs();
}), Hooks.on("canvasReady", () => {
	setTimeout(() => {
		Gs(), qs();
	}, 50);
}), Hooks.on("playerQueueUpdated", () => {
	window.visualNovelScene?.updateQueueDisplay();
}), Hooks.on("playerQueueAnnounced", ({ entry: e, by: t }) => {
	t === game.user.id && window.visualNovelScene?.focusQueuedSpeaker(e.id);
}), window.openQueue = () => j.instance?.toggleQueue(), window.openPlayerQueueSettings = () => ii.open(), window.joinQueueLow = () => j.instance?.joinQueueWithPriority(0), window.joinQueueMedium = () => j.instance?.joinQueueWithPriority(1), window.joinQueueHigh = () => j.instance?.joinQueueWithPriority(2), window.syncQueue = async () => {
	j.instance && game.user.isGM && await j.instance.requestSync();
}, window.clearQueueData = async () => {
	game.user.isGM && (localStorage.removeItem(`${j.ID}-position`), await j.instance?.clearQueue());
}, window.debugQueue = () => {
	console.log("=== QUEUE DEBUG ==="), console.log("Instance:", j.instance), console.log("Queue:", j.instance?.queue), console.log("Rev:", j.instance?.rev, "Loaded:", j.instance?.isLoaded), console.log("GM:", game.user.isGM, "Host:", !!game.users.activeGM?.isSelf);
	try {
		console.log("Saved state:", game.settings.get("player-queue", "queueState"));
	} catch {}
}, window.openVisualNovelScene = () => window.visualNovelScene?.openSceneDialog(), window.openScenePresets = async () => {
	if (!game.user.isGM) return;
	let e = window.visualNovelScene;
	if (!e) {
		ui.notifications.warn("Visual Novel Scene не инициализирован");
		return;
	}
	let t = canvas?.scene;
	if (!t) {
		ui.notifications.warn(game.i18n.localize("vn.scenePresets.noScene"));
		return;
	}
	let [n] = await Promise.all([C.getSorted(), Lr()]), r = n.filter((e) => gt(e).some((e) => e.id === t.id)), i = game.i18n.localize("vn.dialog.gmOnlyLabel"), a = game.i18n.localize("vn.dialog.gmOnlyToggleTitle"), o = game.i18n.localize("vn.scenePresets.unnamed"), s;
	s = r.length === 0 ? `<p style="text-align:center;padding:32px 0;color:var(--vn-text-dim)">${game.i18n.localize("vn.scenePresets.empty")}</p>` : `<div class="vn-preset-cards">${r.map((e) => {
		let t = e.thumbnailData ? `<img class="vn-preset-card-img" src="${x(e.thumbnailData)}" loading="lazy" alt="">` : "<div class=\"vn-preset-card-placeholder\"><i class=\"fas fa-film\"></i></div>", n = e.name ?? o, r = C.isSequence(e), i = r ? `<div class="vn-preset-card-seq" title="${game.i18n.format("vn.sequence.badgeTitle", { count: e.steps?.length ?? 0 })}"><i class="fas fa-film"></i> ${e.steps?.length ?? 0}</div>` : "";
		return `
                <div class="vn-preset-card vn-sp-card${r ? " vn-preset-card--seq" : ""}" data-preset-id="${x(e.id)}">
                    <div class="vn-preset-card-poster">
                        ${t}
                        ${i}
                        <div class="vn-preset-card-footer">
                            <div class="vn-preset-card-name" title="${x(n)}">${x(n)}</div>
                        </div>
                        <div class="vn-preset-card-overlay">
                            <button type="button" class="vn-preset-card-launch" tabindex="-1">
                                <i class="fas fa-play"></i>
                            </button>
                        </div>
                    </div>
                </div>`;
	}).join("")}</div>`;
	let c = `
        <div class="vn-scene-dialog">
            <div style="display:flex;align-items:center;padding:10px 12px 8px;border-bottom:1px solid var(--vn-border);gap:8px;flex-shrink:0">
                <i class="fas fa-map" style="color:var(--vn-text-dim);flex-shrink:0"></i>
                <span style="font-weight:600;color:var(--vn-text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1">${x(t.name)}</span>
                <label class="vn-gm-only-toggle" title="${a}">
                    <input type="checkbox" id="vn-sp-gm-only">
                    <span class="vn-toggle-track"></span>
                    <i class="fas fa-eye-slash"></i> ${i}
                </label>
            </div>
            <div style="padding:10px">${s}</div>
        </div>`, l = new foundry.applications.api.DialogV2({
		classes: ["vn-scene-window"],
		window: {
			title: game.i18n.format("vn.scenePresets.title", { scene: t.name }),
			icon: "fas fa-theater-masks",
			resizable: !0
		},
		position: {
			width: 560,
			height: 500
		},
		content: c,
		buttons: [{
			label: game.i18n.localize("Cancel"),
			action: "cancel",
			icon: "fas fa-times"
		}]
	});
	l.addEventListener("render", () => {
		l.element.querySelectorAll(".vn-sp-card").forEach((t) => {
			t.addEventListener("click", async () => {
				let n = t.getAttribute("data-preset-id");
				if (!n) return;
				let r = !!l.element.querySelector("#vn-sp-gm-only:checked"), i = await C.load(n);
				if (!i) ui.notifications.error(game.i18n.localize("vn.scenePresets.notFound"));
				else if (await e.launchPreset(i, { gmOnly: r })) try {
					l.close();
				} catch {}
			});
		});
	}), l.render({ force: !0 });
}, window.launchVNPreset = async (e, t = null) => {
	let n = window.visualNovelScene;
	if (!n) {
		ui.notifications.warn("Visual Novel Scene is not initialized");
		return;
	}
	let r = await C.load(e);
	r ? await n.launchPreset(r, { stepIndex: t }) : ui.notifications.error(`VN Preset "${e}" not found`);
};
