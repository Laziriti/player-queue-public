import { C as e, D as t, E as n, S as r, T as i, f as a, h as o, m as s, p as c, r as l, s as u } from "./vn-scene-frame-CnI1hG88.js";
import { $ as d, A as f, An as p, Ar as m, At as h, B as g, Br as _, Bt as v, Cn as y, Cr as ee, Ct as b, Dn as te, Dr as ne, Dt as x, En as re, Er as S, Et as C, F as ie, Fn as ae, Fr as oe, G as se, Gn as ce, H as le, Hn as ue, I as de, Ir as fe, It as pe, J as me, Jn as he, K as ge, Kn as _e, Kt as ve, L as ye, Lr as be, Lt as xe, N as Se, Nt as Ce, On as we, Or as w, Ot as Te, Pr as Ee, Pt as De, Q as Oe, R as ke, Rr as Ae, Rt as je, S as Me, Sn as Ne, St as Pe, Tn as Fe, Tr as Ie, Tt as T, U as Le, Un as Re, V as ze, Vn as Be, Vr as Ve, Vt as He, X as Ue, Xt as We, Y as Ge, Yn as Ke, Z as qe, Zn as E, Zt as Je, _n as D, _r as Ye, a as Xe, an as Ze, ar as Qe, b as O, br as $e, bt as k, c as et, cn as tt, cr as nt, ct as rt, d as it, dt as at, et as ot, f as st, fn as ct, fr as lt, ft as ut, gn as dt, gr as ft, gt as pt, h as mt, hn as ht, ht as gt, i as _t, in as vt, ir as yt, j as bt, jn as xt, jr as St, k as Ct, kn as wt, kr as Tt, kt as Et, l as Dt, lr as Ot, lt as kt, m as At, mn as jt, n as Mt, nt as Nt, o as Pt, on as Ft, or as It, ot as Lt, p as Rt, pr as zt, pt as Bt, q as Vt, qt as Ht, r as Ut, rt as Wt, s as Gt, sr as Kt, st as qt, t as Jt, tt as Yt, u as Xt, un as Zt, ut as Qt, vn as $t, vt as en, w as tn, wr as nn, wt as rn, x as an, xn as on, xr as sn, xt as cn, y as ln, yn as un, yt as A, z as dn, zn as fn } from "./timing-Dh8atwu2.js";
import { t as pn } from "./vn-library-keyboard-BPEm1fj-.js";
import { a as mn, d as hn, f as gn, i as _n, n as vn, o as yn, r as bn, t as xn } from "./vn-overlays-CGDsCjV-.js";
import { a as Sn, c as Cn, i as wn, n as Tn, t as En } from "./vn-lights-Qi-5XwAP.js";
import { i as Dn, n as On, t as kn } from "./config-B8AgLP9H.js";
// scripts/visual-dialog/dialog/vn-editor-window.ts
function An(e) {
	let t = (e) => game.i18n.localize(e);
	return {
		title: t(e ? "vn.dialog.editTitle" : "vn.dialog.createTitle"),
		icon: e ? "fas fa-edit" : "fas fa-theater-masks",
		apply: t(e ? "vn.dialog.btnUpdate" : "vn.dialog.btnCreate"),
		applyIcon: e ? "fas fa-sync" : "fas fa-play",
		background: t(e ? "vn.dialog.btnRemoveCharacters" : "vn.dialog.btnBackgroundOnly")
	};
}
var jn = class e {
	static sizeKey = "player-queue.vn-dialog-size";
	#e = "";
	#t;
	#n = null;
	#r;
	constructor(e) {
		this.#r = e;
	}
	get dialog() {
		return this.#n;
	}
	get signal() {
		return this.#t?.signal;
	}
	async open(t) {
		this.close();
		let { signal: n } = this.#t = new AbortController();
		try {
			let r = await t(n);
			if (n.aborted || !r) return;
			let i = this.#n = this.#a(r);
			i.addEventListener("render", () => {
				n.aborted || (this.#o(i.element, n), r.bind(i.element));
			}), i.addEventListener("close", () => {
				let { width: t, height: r } = i.position ?? {};
				Number(t) >= 600 && Number(r) >= 400 && Ve(e.sizeKey, {
					width: t,
					height: r
				}), n.aborted || this.#i();
			}, { once: !0 }), await i.render({ force: !0 });
		} catch (e) {
			throw n.aborted || this.close(), e;
		}
	}
	#i() {
		let e = this.#n, t = this.#t;
		this.#n = null, this.#t = void 0, t?.abort(), t && this.#r(e?.element);
	}
	close() {
		let e = this.#n;
		this.#i();
		try {
			e?.close();
		} catch {}
	}
	setMode(e, t) {
		let n = e.element, r = n.querySelector(".vn-scene-dialog--tabs");
		r.dataset.mode = t ? "edit" : "create", n.classList.toggle("vn-scene-window--edit", t);
		let i = An(t);
		this.#e = i.title, this.syncTitle(r.dataset.tab), e.window?.icon && (e.window.icon.className = `window-icon ${i.icon} fa-fw`);
		let a = n.querySelector(".form-footer button[data-action=\"create\"]");
		a.querySelector("i").className = i.applyIcon, a.querySelector("span").textContent = i.apply;
		let o = n.querySelector(".form-footer button[data-action=\"background-only\"]");
		return o.querySelector("span").textContent = i.background, r.dataset.tab;
	}
	syncTitle(e) {
		let t = {
			presets: "vn.dialog.titlePresets",
			"adventure-io": "vn.dialog.titleIO"
		}[e], n = this.#n?.window?.title;
		n && (n.textContent = t ? game.i18n.localize(t) : this.#e);
	}
	#a({ content: t, isEdit: n, isDefaults: r, applyScene: i, saveDefaults: a }) {
		let o = _(e.sizeKey), s = (o?.width ?? 0) >= 600 && (o?.height ?? 0) >= 400 ? {
			width: o.width,
			height: o.height
		} : {
			width: 1050,
			height: 840
		}, c = !r && !!game.settings.get("player-queue", "keepSceneEditorOpen"), l = (e) => game.i18n.localize(e), u = An(n);
		this.#e = r ? l("settingsApp.sections.sceneDefaults.title") : u.title;
		let d = r ? [{
			action: "save-defaults",
			label: l("settingsApp.sceneDefaultsSave"),
			icon: "fas fa-floppy-disk",
			default: !0,
			callback: (e, t, n) => a(n)
		}] : [{
			action: "create",
			label: u.apply,
			icon: u.applyIcon,
			default: !0,
			callback: (e, t, n) => {
				i(n, !1);
			}
		}, {
			action: "background-only",
			label: u.background,
			icon: "fas fa-image",
			callback: (e, t, n) => {
				i(n, !0);
			}
		}];
		return d.push({
			action: "cancel",
			label: l("vn.dialog.btnCancel"),
			icon: "fas fa-times"
		}), new foundry.applications.api.DialogV2({
			classes: [
				"vn-scene-window",
				"vn-scene-window--tabs",
				...n ? ["vn-scene-window--edit"] : []
			],
			window: {
				title: this.#e,
				icon: r ? "fas fa-sliders" : u.icon,
				resizable: !0,
				minimizable: c
			},
			position: s,
			form: { closeOnSubmit: !c && !r },
			submit: (e, t) => {
				if (e === "cancel" && (c || r)) return t.close({ submitted: !0 });
			},
			content: t,
			buttons: d
		});
	}
	#o(e, t) {
		let n = e.querySelector(".window-header");
		if (!n || n.querySelector("[data-action=\"vn-toggle-maximize\"]")) return;
		let r = e.ownerDocument.createElement("button");
		r.type = "button", r.dataset.action = "vn-toggle-maximize";
		let i = (e) => {
			let t = game.i18n.localize(e ? "vn.dialog.restoreSize" : "vn.dialog.maximize");
			r.className = `header-control icon fa-solid ${e ? "fa-compress" : "fa-expand"}`, r.dataset.tooltip = t, r.setAttribute("aria-label", t);
		};
		i(!1), n.querySelector("[data-action=\"close\"]").before(r), r.addEventListener("click", () => i(e.classList.toggle("vn-scene-window--maximized")), { signal: t });
		let a = (t) => {
			e.classList.contains("vn-scene-window--maximized") && !t.target.closest(".header-control") && t.stopImmediatePropagation();
		};
		n.addEventListener("pointerdown", a, {
			capture: !0,
			signal: t
		}), n.addEventListener("dblclick", a, {
			capture: !0,
			signal: t
		});
	}
};
// scripts/visual-dialog/dialog/vn-frame-preview.ts
function Mn(e, t, n, r = !0) {
	let i = r ? ot(e) : null, a = i?.frame;
	t.style.backgroundColor = a?.matte ?? "", t.style.setProperty("--vn-frame-bars", (a?.bars ?? 0) + "%"), t.classList.toggle("has-vignette", !!i?.vignette), n.style.transform = a ? `translate(${a.x}%, ${a.y}%) scale(${a.scale / 100})` : "";
	let o = (a?.blur ?? 0) * t.clientWidth / innerWidth, s = a ? l({
		...a,
		blur: o
	}, u(a.temperature)) : "none";
	n.style.filter = i?.backgroundOverlay ? (s === "none" ? "" : s) + " brightness(.55)" : s;
	let c = a?.fit ?? "contain";
	n.style.backgroundSize = c;
	let d = n.querySelector("img, video");
	d && (d.style.objectFit = c);
}
function Nn(e, r) {
	let a = e.querySelector(".vn-tab-panel[data-tab=\"background\"]");
	if (!a) return;
	let o = !1, s = null, c, l = () => {
		c?.remove(), c instanceof HTMLVideoElement && t(c), c = void 0;
	}, u = () => {
		let t = a.querySelector(".vn-bg-screen");
		if (t !== s && (s && d.unobserve(s), t && d.observe(t), s = t), !t?.offsetWidth) {
			l();
			return;
		}
		let r = t.querySelector(".vn-bg-media"), u = a.querySelector("input[name=\"background\"]:checked")?.value, f = a.querySelector(".vn-bg-info"), p = a.querySelector(".vn-bg-message"), m = a.querySelector(".vn-bg-play"), h = !!u && u !== "none";
		for (let e of a.querySelectorAll("[data-bg-mode]")) e.setAttribute("aria-pressed", String(e.dataset.bgMode === "frame" === o)), e.disabled = !h;
		if ((!h || c?.getAttribute("src") !== u || c?.parentElement !== r) && (l(), f.textContent = "", m.hidden = !0, p.textContent = h ? "" : game.i18n.localize("vn.bg.currentNone"), h)) {
			let e = i(u) ? document.createElement("video") : new Image();
			c = e;
			let t = () => {
				if (e !== c) return;
				let [t, r] = e instanceof HTMLVideoElement ? [e.videoWidth, e.videoHeight] : [e.naturalWidth, e.naturalHeight], i = n(u);
				f.textContent = [`${t} × ${r}`, /^[a-z0-9]{1,8}$/i.test(i) ? i.toUpperCase() : ""].filter(Boolean).join(" · ");
			};
			if (e.onerror = () => {
				e === c && (p.textContent = game.i18n.localize("vn.bg.previewFailed"), e.hidden = m.hidden = !0, f.textContent = "");
			}, e instanceof HTMLVideoElement) {
				e.muted = e.loop = e.playsInline = !0, e.onloadedmetadata = t;
				let n = () => {
					e === c && (m.title = game.i18n.localize(e.paused ? "vn.sounds.play" : "vn.sounds.pause"), m.setAttribute("aria-label", m.title), m.querySelector("i").className = e.paused ? "fas fa-play" : "fas fa-pause");
				};
				e.onplay = e.onpause = n, m.hidden = !1, n();
			} else e.alt = "", e.onload = t;
			r.append(e), e.src = u;
		}
		t.style.setProperty("--vn-preview-ratio", String(innerWidth / innerHeight)), Mn(e, t, r, h && o);
	};
	a.addEventListener("click", (e) => {
		let t = e.target.closest("button");
		t?.dataset.bgMode ? (o = t.dataset.bgMode === "frame", u()) : t?.matches(".vn-bg-play") && c instanceof HTMLVideoElement && (c.paused ? c.play().catch(() => {}) : c.pause());
	}, { signal: r }), a.addEventListener("vn-background-change", u, { signal: r });
	let d = new ResizeObserver(u);
	d.observe(a), window.addEventListener("resize", u, { signal: r }), r.addEventListener("abort", () => {
		d.disconnect(), l();
	}, { once: !0 });
}
// scripts/visual-dialog/dialog/vn-character-form.ts
var Pn = /* @__PURE__ */ new WeakMap();
function Fn(e, t) {
	Pn.set(e, t), e.toggleAttribute("data-nameplate-override", Object.keys(t).length > 0);
}
function In(e, { backgroundOnly: t = !1 } = {}) {
	let n = /* @__PURE__ */ new Map(), r = [], i = {
		left: [],
		center: [],
		right: []
	}, s = {}, c = {}, l = {}, u = {}, d = {}, f = {}, p = /* @__PURE__ */ new Map(), m = e.querySelectorAll("#left-tokens .vn-token-option, #center-tokens .vn-token-option, #right-tokens .vn-token-option");
	for (let e of m) {
		let m = e.dataset.actorId ? o(e.dataset.actorId) : e.dataset.tokenId;
		if (!m) continue;
		let h = n.get(m) ?? 0;
		n.set(m, h + 1);
		let g = h === 0 ? m : `${m}#${h}`, _ = e.closest(".vn-token-selector").dataset.position;
		r.push({
			element: e,
			rawId: m,
			instanceId: g,
			position: _
		});
		let v = e.dataset.tokenId;
		if (v && !a(v) && p.set(v, g), t) continue;
		i[_].push(g);
		let y = e.querySelector(".vn-token-preview img")?.getAttribute("src"), ee = e.querySelector(".vn-token-name")?.textContent?.trim();
		y && (s[g] = y), ee && (c[g] = ee);
		let b = e.dataset.visibility ?? "visible";
		b !== "visible" && (l[g] = b);
		let te = e.dataset.charFx;
		if (te && te !== "none" && (u[g] = te), e.dataset.charFxSettings) {
			let t = Ke(JSON.parse(e.dataset.charFxSettings));
			Object.keys(t).length && (f[g] = t);
		}
		let ne = Pn.get(e);
		ne && Object.keys(ne).length && (d[g] = ne);
	}
	return {
		records: r,
		ids: i,
		portraitImages: s,
		portraitNames: c,
		visibility: l,
		charFx: u,
		charFxSettings: f,
		portraitNameplates: d,
		remap: (e) => {
			if (!e || !Object.keys(e).length) return e;
			let t = {};
			for (let [n, r] of Object.entries(e)) {
				let e = p.get(n) ?? n;
				(p.has(n) || t[e] === void 0) && (t[e] = r);
			}
			return t;
		}
	};
}
// scripts/visual-dialog/dialog/vn-characters-view.ts
var Ln = {
	visible: "vn.dialog.vis.visible",
	hidden: "vn.dialog.vis.hidden",
	"name-hidden": "vn.dialog.vis.nameHidden"
};
function Rn(e) {
	let t = m(game.i18n.localize("vn.nameplates.edit")), n = m(game.i18n.localize("vn.dialog.portraitActions"));
	return `<button type="button" class="vn-token-more" title="${n}" aria-label="${n} · ${m(e)}" aria-expanded="false" draggable="false"><i class="fas fa-ellipsis" aria-hidden="true"></i></button>
        <button type="button" class="vn-token-hide-btn" title="${game.i18n.localize(Ln.visible)}" draggable="false"><i class="fas fa-eye"></i></button>
        ${Et("vn-token-fx-btn")}
        <button type="button" class="vn-token-nameplate-btn" title="${t}" aria-label="${t}" draggable="false"><i class="fas fa-id-badge" aria-hidden="true"></i></button>`;
}
function zn(e, t, n, r = "") {
	let i = m(e);
	return `<div class="vn-token-option" draggable="true" title="${i}" data-actor-id="${m(t)}" data-token-id="${m(r)}" data-type="${r ? "token" : "actor"}" data-visibility="visible" data-name="${m(e.toLowerCase())}">
        ${Rn(e)}
        <div class="vn-token-preview"><img src="${m(n)}" alt="${i}" loading="lazy"><div class="vn-token-name">${i}</div></div></div>`;
}
function Bn(e) {
	return zn(e.name, e.id || e._id, e.img || e.prototypeToken?.texture?.src || "icons/svg/mystery-man.svg");
}
function Vn(e, t) {
	e.insertAdjacentHTML("beforeend", Bn(t));
}
function Hn(e) {
	let t = e.map((e) => game.actors.get(e)).filter((e) => !!e);
	return {
		html: t.map(Bn).join("") || `<div class="vn-favorites-empty"><i class="fas fa-arrow-down"></i> ${game.i18n.localize("vn.dialog.dragActorsFromJournal")}</div>`,
		count: t.length
	};
}
function Un(e) {
	for (let [t, n] of [
		[".vn-tokens-badge", "#available-tokens"],
		[".vn-participants-badge", "#scene-participants"],
		[".vn-favorites-badge", ".vn-favorites-section"]
	]) {
		let r = e?.querySelector(n);
		if (!r) continue;
		let i = String(r.querySelectorAll(".vn-token-option").length);
		e?.querySelectorAll(t).forEach((e) => {
			e.textContent = i;
		});
	}
}
function Wn(e, t, n, r = "") {
	return `<div class="vn-position-slot">
        <div class="vn-position-header"><i class="fas ${n}"></i><span>${t}</span>${r ? `<span class="vn-order-info">${r}</span>` : ""}</div>
        <div class="vn-token-selector" id="${e}-tokens" data-position="${e}"><div class="vn-drop-hint"><i class="fas fa-hand-pointer"></i> ${game.i18n.localize("vn.dialog.castHint")}</div></div>
    </div>`;
}
function Gn(e, t, n, r, i) {
	let o = Hn(n), s = e.map((e) => zn(e.name, e.actor.id, e.actor.img || e.document.texture.src, e.id)).join(""), c = t.map((e) => {
		let t = a(e);
		return t ? game.actors.get(t) : void 0;
	}).filter((e) => !!e), l = `<span class="vn-favorites-hint"><i class="fas fa-mouse-pointer"></i> ${game.i18n.localize("vn.dialog.favoritesHint")}</span>`, u = `<i class="fas fa-map-marker-alt"></i> ${game.i18n.localize("vn.dialog.poolTabTokens")} <span class="vn-badge vn-tokens-badge">${e.length}</span>`, d = `<i class="fas fa-star"></i> ${game.i18n.localize("vn.dialog.poolTabFavorites")} <span class="vn-badge vn-favorites-badge">${o.count}</span>`;
	return `
            ${i}
            <div class="vn-positions-grid">
                ${Wn("left", game.i18n.localize("vn.dialog.positionLeft"), "fa-arrow-left", game.i18n.localize("vn.dialog.positionLeftOrder"))}
                ${Wn("center", game.i18n.localize("vn.dialog.positionCenter"), "fa-bullseye")}
                ${Wn("right", game.i18n.localize("vn.dialog.positionRight"), "fa-arrow-right", game.i18n.localize("vn.dialog.positionRightOrder"))}
            </div>
            <details class="vn-participants-strip"${r ? " open" : ""}>
                <summary class="vn-participants-header">
                    <i class="fas fa-users-gear"></i> ${game.i18n.localize("vn.dialog.participantsLabel")} <span class="vn-badge vn-participants-badge">${c.length}</span>
                    <span class="vn-participants-hint">${game.i18n.localize("vn.dialog.participantsHint")}</span>
                    <i class="fas fa-chevron-down vn-chevron"></i>
                </summary>
                <div class="vn-scene-participants" id="scene-participants" data-empty="${m(game.i18n.localize("vn.dialog.participantsEmpty"))}">${c.map(Bn).join("")}</div>
            </details>
            <section class="vn-pool">
                <div class="vn-pool-bar">
                    <div class="vn-pool-tabs" role="tablist">
                        <button type="button" class="vn-pool-tab active" role="tab" aria-selected="true" data-pool="tokens" title="${game.i18n.localize("vn.dialog.tokensOnScene")}">${u}</button>
                        <button type="button" class="vn-pool-tab" role="tab" aria-selected="false" data-pool="favorites" title="${game.i18n.localize("vn.dialog.favoritesHeader")}">${d}</button>
                    </div>
                    <div class="vn-pool-heading">${u}</div>
                    <div class="vn-pool-heading">${d} ${l}</div>
                    <div class="vn-characters-controls">
                        <input type="text" class="vn-token-search" placeholder="${game.i18n.localize("vn.dialog.tokenSearchPlaceholder")}">
                        <div class="vn-token-size-control">
                            <i class="fas fa-expand-arrows-alt"></i>
                            <input type="range" class="vn-token-size-slider" min="40" max="96" step="4" value="64">
                        </div>
                    </div>
                </div>
                <div class="vn-pool-panel active" data-pool="tokens">
                    <div class="vn-available-tokens" id="available-tokens">${s || `<div class="vn-empty-hint">${game.i18n.localize("vn.dialog.noTokensOnScene")}</div>`}</div>
                </div>
                <div class="vn-pool-panel" data-pool="favorites">
                    ${l}
                    <div class="vn-favorites-section">${o.html}</div>
                </div>
            </section>`;
}
// scripts/visual-dialog/dialog/vn-character-drag.ts
function Kn(e, t) {
	let n = [...e.querySelectorAll(".vn-token-option:not(.dragging)")], r = n.map((e) => e.getBoundingClientRect().left + e.offsetWidth * .5), i = -1e400, a;
	for (let e = 0; e < n.length; e++) {
		let o = t - r[e];
		o < 0 && o > i && (i = o, a = n[e]);
	}
	return a;
}
function qn(e, t, n, r) {
	let i = null, a = null;
	async function o(e) {
		try {
			await n.add(e);
		} catch (e) {
			console.error("VN: could not add actor to favorites", e);
		}
	}
	function s() {
		if (i) {
			if (a) {
				let { parent: e, next: t } = a;
				e.insertBefore(i, t?.parentElement === e ? t : null);
			}
			i.classList.remove("dragging"), document.body.classList.remove("vn-dragging"), i = a = null, Un(e);
		}
	}
	e.addEventListener("dragstart", (e) => {
		let n = e.target.closest(".vn-token-option");
		n && e.dataTransfer && (a = {
			parent: n.parentElement,
			next: n.nextSibling
		}, i = n, n.classList.add("dragging"), document.body.classList.add("vn-dragging"), e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("text/plain", JSON.stringify({
			internal: !0,
			actorId: n.dataset.actorId,
			tokenId: n.dataset.tokenId
		})), n.addEventListener("dragend", s, {
			once: !0,
			signal: t
		}));
	}, { signal: t }), t?.addEventListener("abort", s, { once: !0 });
	let c = e.querySelectorAll(".vn-token-selector, .vn-available-tokens, .vn-favorites-section, .vn-scene-participants");
	for (let n of c) {
		let s, c = 0, l = () => {
			n.classList.remove("drag-over"), s !== void 0 && cancelAnimationFrame(s), s = void 0;
		};
		t?.addEventListener("abort", l, { once: !0 }), n.addEventListener("dragover", (e) => {
			e.preventDefault(), e.dataTransfer.dropEffect = i ? "move" : "copy", n.classList.add("drag-over"), i && (c = e.clientX, s === void 0 && (s = requestAnimationFrame(() => {
				s = void 0, i && n.insertBefore(i, Kn(n, c) ?? null);
			})));
		}, { signal: t }), n.addEventListener("dragleave", (e) => {
			n.contains(e.relatedTarget) || l();
		}, { signal: t }), n.addEventListener("drop", async (s) => {
			s.preventDefault(), l();
			let c = n.classList.contains("vn-available-tokens");
			c || s.stopPropagation();
			let u = n.classList.contains("vn-favorites-section"), d = n.classList.contains("vn-scene-participants"), f;
			try {
				f = JSON.parse(s.dataTransfer.getData("text/plain"));
			} catch {
				return;
			}
			if (f?.internal && i) n.insertBefore(i, Kn(n, s.clientX) ?? null), a = null, u && f.actorId && await o(f.actorId);
			else if (f?.type === "Actor" && !c) {
				let i = (f.uuid ? await fromUuid(f.uuid).catch(() => null) : null) ?? (f.id && game.actors.get(f.id));
				if (!i || t?.aborted) return;
				(u || d) && n.querySelector(`.vn-token-option[data-actor-id="${i.id}"]`) || Vn(n, i), u ? (await o(i.id), t?.aborted || r()) : d && Un(e);
			} else return;
			t?.aborted || e.querySelectorAll(".vn-token-option").forEach((e) => e.classList.toggle("selected", !!e.closest(".vn-token-selector")));
		}, { signal: t });
	}
}
// scripts/visual-dialog/dialog/vn-nameplate-dialog.ts
var Jn = "__inherit__", Yn = "__world__", j = (e) => game.i18n.localize(e);
function Xn(e) {
	return e === null ? Yn : e ?? Jn;
}
function Zn(e) {
	let t = {
		frame: e.frame.value,
		font: e.font.value,
		color: e.colorMode.value === "custom" ? e.color.value : e.colorMode.value
	};
	return Object.fromEntries(Object.entries(t).filter(([, e]) => e !== Jn).map(([e, t]) => [e, t === Yn ? null : t]));
}
async function Qn({ name: e, authored: t, personal: n, remembers: r, signal: i }) {
	let a = await sn();
	if (i?.aborted) return null;
	let o = new Map(a.map((e) => [Tt(e), e])), s = t.frame;
	s && s !== "__hidden__" && o.set(Tt(s), s);
	let c = (e, t, n) => `<option value="${m(e)}"${e === n ? " selected" : ""}>${m(t)}</option>`, l = (e, t, n, r, i = "") => `<label class="vn-nameplate-field">
        <span>${m(t)}</span><select name="${e}">
            ${c(Jn, j("vn.nameplates.inherit"), n)}
            ${c(Yn, j("vn.nameplates.world"), n)}
            ${r.map(([e, t]) => c(e, t, n)).join("")}${i}
        </select></label>`, u = ee([...o.values()]).map(({ label: e, paths: t }) => `<optgroup label="${m(e)}">${t.map((e) => c(e, nn(e), s)).join("")}</optgroup>`).join(""), d = t.color ? "custom" : Xn(t.color);
	return C({
		classes: ["vn-confirm-dialog", "vn-nameplate-window"],
		window: {
			title: game.i18n.format("vn.nameplates.editTitle", { name: e }),
			icon: "fas fa-id-badge"
		},
		position: { width: 460 },
		modal: !0,
		content: `<div class="vn-nameplate-editor">
            <div class="vn-nameplate-preview" aria-label="${m(j("vn.nameplates.preview"))}">
                <div class="vn-character active">
                    <div class="vn-character-nameplate"><span class="vn-nameplate-text">${m(e)}</span></div>
                </div>
                <span class="vn-nameplate-preview-hidden">${m(j("vn.nameplates.previewHidden"))}</span>
            </div>
            ${l("frame", j("vn.nameplates.frame"), Xn(t.frame), [["", j("settingsApp.plateDefault")], [lt, j("vn.nameplates.previewHidden")]], u)}
            ${l("font", j("vn.nameplates.font"), Xn(t.font), [["", j("settings.nameplateFont.defaultFont")], ...Object.entries(zt).map(([e, t]) => [e, t.label])])}
            <div class="vn-nameplate-color-field">
                ${l("colorMode", j("vn.nameplates.color"), d, [["", j("vn.nameplates.autoColor")], ["custom", j("vn.nameplates.customColor")]])}
                <input name="color" type="color" aria-label="${m(j("vn.nameplates.color"))}" value="${m(t.color || n.color || "#fff8e0")}">
            </div>
            ${r ? `<p class="hint">${m(j("vn.nameplates.rememberHint"))}</p>` : ""}
        </div>`,
		buttons: [{
			action: "apply",
			label: j("vn.nameplates.apply"),
			icon: "fas fa-check",
			default: !0,
			callback: (e, t) => Zn(t.form.elements)
		}, {
			action: "cancel",
			label: j("vn.dialog.btnCancel"),
			icon: "fas fa-times"
		}]
	}, {
		onSubmit: (e) => $e(e) ? e : null,
		onRender: (e) => {
			let t = e.element.querySelector(".vn-nameplate-editor"), r = t.closest("form").elements, a = t.querySelector(".vn-character"), o = () => {
				r.color.disabled = r.colorMode.value !== "custom", Ye(a, Ie(n, Zn(r)));
			};
			t.addEventListener("input", o), o();
			let s = () => e.close();
			i?.aborted ? s() : i && (i.addEventListener("abort", s, { once: !0 }), e.addEventListener("close", () => i.removeEventListener("abort", s), { once: !0 }));
		}
	});
}
// scripts/visual-dialog/dialog/vn-characters-manager.ts
var $n = {
	visible: "fa-eye",
	hidden: "fa-eye-slash",
	"name-hidden": "fa-user-secret"
}, er = (e) => e.target, tr = class e {
	static _TOKEN_SIZE_KEY = "player-queue:tokenCardSize";
	static _PARTICIPANTS_COLLAPSED_KEY = "player-queue:vn-participants-collapsed";
	_favorites;
	_signal;
	_tokenSearchQuery = "";
	constructor(e) {
		this._favorites = e, this.reset();
	}
	reset(e) {
		this._signal = e, this._tokenSearchQuery = "";
	}
	attachListeners(e, { saveNameplatePreferences: t = !0 } = {}) {
		qn(e, this._signal, this._favorites, () => this._updateFavoritesDisplay(e)), this._setupCardActions(e), this._setupPoolTabs(e), this._setupHideButtons(e), this._setupCharFxMenu(e), this._setupNameplateButtons(e, t), this._attachCharacterControlListeners(e);
	}
	applyPreset(e, t) {
		e.querySelector(".vn-fx-menu:popover-open")?.hidePopover(), e.querySelector(".vn-cast-actions:popover-open")?.hidePopover();
		let n = [
			...t.leftIds || [],
			...t.centerIds || [],
			...t.rightIds || []
		], r = e.querySelector("#available-tokens"), i = t.presetActors ?? [], o = /* @__PURE__ */ new Map();
		for (let e of n) {
			let t = a(s(e));
			t && o.set(t, (o.get(t) ?? 0) + 1);
		}
		for (let e of i) {
			let t = a(s(e));
			t && !o.has(t) && o.set(t, 1);
		}
		for (let [t, n] of o) {
			let i = game.actors.get(t);
			if (!i || !r) continue;
			let a = e.querySelectorAll(`.vn-token-option[data-actor-id="${t}"]`).length;
			for (let e = a; e < n; e++) Vn(r, i);
		}
		this.moveTokensToPositions(e, t);
		let c = e.querySelector("#scene-participants");
		if (c) {
			c.innerHTML = "";
			for (let e of i) {
				let t = a(s(e));
				if (!t) continue;
				let n = r?.querySelector(`.vn-token-option[data-actor-id="${t}"]`);
				n && c.append(n);
			}
			Un(e);
		}
		e.querySelectorAll(".vn-token-option").forEach((e) => {
			this._applyVisIcon(e, "visible"), this._applyCharFxIcon(e, "none");
		});
		let l = t.visibility ?? ct(t.hidden ?? {});
		this.applyDefaults(e, {
			...t,
			visibility: l
		});
	}
	applyDefaults(e, t) {
		let n = /* @__PURE__ */ new Set();
		for (let [r, i] of Object.entries(t.visibility ?? {})) {
			if (!i || i === "visible") continue;
			let t = this._findTokenElement(e, r, n, !0);
			t && (n.add(t), this._applyVisIcon(t, i));
		}
		this._restoreAppearance(e, t);
	}
	generateTab(t, n, r) {
		let i = !0;
		try {
			i = localStorage.getItem(e._PARTICIPANTS_COLLAPSED_KEY) !== "1";
		} catch {}
		return Gn(t, n?.presetActors ?? [], this._favorites.list(), i, r);
	}
	_attachCharacterControlListeners(t) {
		let n = this._signal, r = parseInt(localStorage.getItem(e._TOKEN_SIZE_KEY) || "64");
		this._applyTokenCardSize(t, r);
		let i = t.querySelector(".vn-token-size-slider");
		i && (i.value = String(r)), t.querySelector(".vn-token-search")?.addEventListener("input", (e) => {
			this._tokenSearchQuery = e.target.value.trim().toLowerCase(), this._applyTokenSearch(t);
		}, { signal: n }), i?.addEventListener("input", (n) => {
			let r = parseInt(n.target.value);
			this._applyTokenCardSize(t, r), localStorage.setItem(e._TOKEN_SIZE_KEY, String(r));
		}, { signal: n });
	}
	_applyTokenCardSize(e, t) {
		e.querySelector(".vn-scene-dialog")?.style.setProperty("--vn-tok-base", t + "px");
	}
	_applyTokenSearch(e) {
		let t = this._tokenSearchQuery;
		e.querySelectorAll("#available-tokens .vn-token-option, #scene-participants .vn-token-option, .vn-favorites-section .vn-token-option").forEach((e) => {
			e.style.display = !t || (e.dataset.name || "").includes(t) ? "" : "none";
		});
	}
	_applyVisIcon(e, t) {
		e.dataset.visibility = t;
		let n = e.querySelector(".vn-token-hide-btn i");
		n && (n.className = `fas ${$n[t]}`);
		let r = e.querySelector(".vn-token-hide-btn");
		r && (r.title = game.i18n.localize(Ln[t]));
	}
	_setupHideButtons(e) {
		e.addEventListener("click", (e) => {
			let t = er(e).closest(".vn-token-hide-btn");
			if (!t) return;
			e.stopPropagation(), e.preventDefault();
			let n = t.closest(".vn-token-option");
			if (!n || !n.closest(".vn-token-selector")) return;
			let r = n.dataset.visibility ?? "visible", i = x.VISIBILITY_CYCLE[(x.VISIBILITY_CYCLE.indexOf(r) + 1) % x.VISIBILITY_CYCLE.length];
			this._applyVisIcon(n, i);
		});
	}
	_applyCharFxIcon(e, t) {
		let n = kn.includes(t) ? t : "none";
		n === "none" ? delete e.dataset.charFx : e.dataset.charFx = n, h(e.querySelector(".vn-token-fx-btn"), n);
	}
	_setupNameplateButtons(e, t) {
		let n = this._signal, r = !1;
		e.addEventListener("click", async (i) => {
			let a = er(i).closest(".vn-token-nameplate-btn"), o = a?.closest(".vn-token-option");
			if (!a || !o?.closest(".vn-token-selector") || r) return;
			i.preventDefault(), i.stopPropagation();
			let s = o.dataset.actorId, { tokenId: c } = o.dataset, l = ((c ? canvas?.tokens?.get(c) : null)?.document?.actorLink ?? game.actors.get(s)?.prototypeToken?.actorLink) === !0, u = fn(), d = Pn.get(o) ?? {};
			r = !0;
			try {
				let r = await Qn({
					name: o.title,
					authored: d,
					personal: ue(u, s),
					remembers: t && Re(u, s, l),
					signal: n
				});
				if (!r || n?.aborted || !e.contains(o)) return;
				Fn(o, r), t && await Be(s, l, d, r);
			} catch (e) {
				console.error("VN: Failed to edit a nameplate:", e), ui.notifications.error(game.i18n.localize("vn.nameplates.saveError"));
			} finally {
				r = !1, a.isConnected && a.focus();
			}
		}, { signal: n });
	}
	_setupCharFxMenu(e) {
		let t = e.querySelector(".vn-scene-dialog");
		t && e.addEventListener("click", (e) => {
			let n = er(e).closest(".vn-token-fx-btn"), r = n?.closest(".vn-token-option");
			n && r?.closest(".vn-token-selector") && (e.preventDefault(), e.stopPropagation(), Te(t, n, r.dataset.charFx, (e) => this._applyCharFxIcon(r, e), {
				image: r.querySelector(".vn-token-preview img"),
				settings: JSON.parse(r.dataset.charFxSettings ?? "{}"),
				onChange: (e) => {
					Object.keys(e).length ? r.dataset.charFxSettings = JSON.stringify(e) : delete r.dataset.charFxSettings;
				}
			}));
		}, { signal: this._signal });
	}
	_showPool(e, t) {
		e.querySelectorAll(".vn-pool-tab").forEach((e) => {
			let n = e.dataset.pool === t;
			e.classList.toggle("active", n), e.setAttribute("aria-selected", String(n));
		}), e.querySelectorAll(".vn-pool-panel").forEach((e) => e.classList.toggle("active", e.dataset.pool === t));
	}
	_setupPoolTabs(t) {
		let n = this._signal, r = t.querySelector(".vn-participants-strip");
		if (r) {
			r.addEventListener("toggle", () => {
				try {
					localStorage.setItem(e._PARTICIPANTS_COLLAPSED_KEY, r.open ? "0" : "1");
				} catch {}
			}, { signal: n });
			let t = r.querySelector("summary"), i;
			t.addEventListener("dragenter", () => {
				r.open || (clearTimeout(i), i = setTimeout(() => {
					r.open = !0;
				}, 350));
			}, { signal: n }), t.addEventListener("dragleave", () => clearTimeout(i), { signal: n }), t.addEventListener("drop", () => clearTimeout(i), { signal: n });
		}
		t.querySelectorAll(".vn-pool-tab").forEach((e) => {
			let r, i = () => {
				clearTimeout(r), r = void 0, e.classList.remove("drag-hover");
			};
			e.addEventListener("click", (n) => {
				n.preventDefault(), this._showPool(t, e.dataset.pool);
			}, { signal: n }), e.addEventListener("dragenter", () => {
				e.classList.contains("active") || (e.classList.add("drag-hover"), clearTimeout(r), r = setTimeout(() => {
					i(), this._showPool(t, e.dataset.pool);
				}, 350));
			}, { signal: n }), e.addEventListener("dragleave", (t) => {
				e.contains(t.relatedTarget) || i();
			}, { signal: n }), e.addEventListener("drop", i, { signal: n }), document.addEventListener("dragend", i, { signal: n });
		});
	}
	_setupCardActions(e) {
		e.addEventListener("click", (t) => {
			let n = er(t).closest(".vn-token-option");
			if (!n || er(t).closest("button:not(.vn-token-more)") || e.querySelector(".vn-token-option.dragging")) return;
			let r = n.querySelector(".vn-token-more");
			if (t.preventDefault(), r.getAttribute("aria-expanded") === "true") {
				e.querySelector(".vn-cast-actions:popover-open")?.hidePopover();
				return;
			}
			let i = document.createElement("div");
			i.className = "vn-cast-actions", i.popover = "auto";
			let a = document.createElement("strong");
			a.textContent = n.title;
			let o = document.createElement("div");
			o.className = "vn-cast-move", o.setAttribute("role", "group");
			let s = document.createElement("span");
			s.textContent = game.i18n.localize("vn.dialog.castMove"), o.append(s), i.append(a, o);
			let c = (e, t, n) => {
				let r = document.createElement("button");
				if (r.type = "button", r.className = "vn-ui-button", r.textContent = e, n) {
					let e = document.createElement("i");
					e.className = n, r.prepend(e);
				}
				r.onclick = () => {
					i.hidePopover(), t();
				}, (n ? i : o).append(r);
			}, l = (t) => {
				t.append(n), n.classList.toggle("selected", t.matches(".vn-token-selector")), Un(e);
			};
			for (let t of e.querySelectorAll(".vn-token-selector")) t.contains(n) || c(t.parentElement.querySelector(".vn-position-header span").textContent, () => l(t));
			if (n.closest(".vn-token-selector")) {
				let t = document.createElement("label");
				t.textContent = game.i18n.localize("vn.overlay.visibility");
				let r = document.createElement("select");
				r.className = "vn-ui-field";
				for (let e of x.VISIBILITY_CYCLE) r.add(new Option(game.i18n.localize(Ln[e]), e));
				r.value = n.dataset.visibility ?? "visible", r.onchange = () => this._applyVisIcon(n, r.value), t.append(r), i.append(t);
				let a = n.querySelector(".vn-token-fx-btn");
				c(a.title, () => a.click(), a.querySelector("i").className);
				let o = n.querySelector(".vn-token-nameplate-btn");
				c(n.hasAttribute("data-nameplate-override") ? game.i18n.localize("vn.dialog.customNameplate") : o.title, () => o.click(), "fas fa-id-badge"), c(game.i18n.localize("vn.dialog.castOff"), () => l(e.querySelector("#scene-participants")), "fas fa-arrow-down");
			}
			n.closest(".vn-favorites-section") && c(game.i18n.localize("vn.dialog.unstar"), () => n.dispatchEvent(new MouseEvent("contextmenu", { bubbles: !0 }))), e.append(i), r.popoverTargetElement = i, i.addEventListener("beforetoggle", (e) => {
				r.setAttribute("aria-expanded", String(e.newState === "open")), e.newState === "closed" && (r.popoverTargetElement = null);
			}), i.addEventListener("toggle", () => {
				i.matches(":popover-open") || i.remove();
			}), i.showPopover({ source: r });
			let u = n.getBoundingClientRect(), d = e.getBoundingClientRect(), f = Math.min(innerWidth, d.right) - i.offsetWidth - 8, p = u.bottom + i.offsetHeight + 16 <= innerHeight, m = u.right + 8 <= f ? u.right + 8 : u.left - i.offsetWidth - 8;
			i.style.left = Math.max(8, Math.min(Math.max(d.left + 8, p ? u.left : m), f)) + "px", i.style.top = (p ? u.bottom + 8 : Math.max(8, Math.min(u.top, innerHeight - i.offsetHeight - 8))) + "px", t.detail || i.querySelector("button")?.focus({ preventScroll: !0 });
		}, { signal: this._signal }), e.addEventListener("contextmenu", async (t) => {
			let n = er(t).closest(".vn-favorites-section .vn-token-option");
			n && (t.preventDefault(), await this._favorites.remove(n.dataset.actorId), this._updateFavoritesDisplay(e));
		});
	}
	_updateFavoritesDisplay(e) {
		let t = e.querySelector(".vn-favorites-section");
		t && (t.innerHTML = Hn(this._favorites.list()).html, Un(e));
	}
	_findTokenElement(e, t, n = null, r = !1) {
		let i = (e) => {
			let t = Array.from(e).filter((e) => !n?.has(e));
			return (r ? t.find((e) => e.classList.contains("selected")) : null) ?? t[0] ?? null;
		}, o = s(t);
		if (r) {
			let r = a(o), i = [...e.querySelectorAll("#left-tokens .vn-token-option, #center-tokens .vn-token-option, #right-tokens .vn-token-option")].filter((e) => r ? e.dataset.actorId === r : e.dataset.tokenId === o)[t === o ? 0 : Number(t.slice(o.length + 1))];
			if (i && !n?.has(i)) return i;
		}
		let c = e.querySelector(`.vn-token-option[data-token-id="${o}"]`);
		c && n?.has(c) && (c = null);
		let l = a(o);
		if (!c && l && (c = i(e.querySelectorAll(`.vn-token-option[data-actor-id="${l}"]`))), !c) {
			let t = canvas?.tokens?.get(o);
			t?.actor && (c = i(e.querySelectorAll(`.vn-token-option[data-actor-id="${t.actor.id}"]`)));
		}
		return c;
	}
	moveTokensToPositions(e, { leftIds: t = [], centerIds: n = [], rightIds: r = [] }) {
		let i = e.querySelector("#available-tokens");
		e.querySelectorAll(".vn-token-selector .vn-token-option, .vn-token-option.selected").forEach((e) => {
			e.classList.remove("selected"), i?.append(e);
		});
		let o = [
			t ?? [],
			n ?? [],
			r ?? []
		], c = o.flat(), l = /* @__PURE__ */ new Set();
		for (let t of c) {
			let n = s(t), r = a(n);
			if (!this._findTokenElement(e, t, l) && r) {
				let e = game.actors.get(r);
				e && i && Vn(i, e);
			}
		}
		for (let [t, n] of [
			[o[0], "#left-tokens"],
			[o[1], "#center-tokens"],
			[o[2], "#right-tokens"]
		]) {
			let r = e.querySelector(n);
			if (r) for (let n of t) {
				let t = this._findTokenElement(e, n, l);
				t && (l.add(t), t.classList.add("selected"), r.append(t));
			}
		}
		Un(e);
	}
	_restoreAppearance(e, { charFx: t, charFxSettings: n, portraitNameplates: r }) {
		e.querySelectorAll(".vn-token-option[data-char-fx-settings]").forEach((e) => delete e.dataset.charFxSettings), e.querySelectorAll("[data-nameplate-override]").forEach((e) => Fn(e, {}));
		let { records: i, remap: a } = In(e, { backgroundOnly: !0 }), o = a(r ?? {}), s = a(he(n));
		for (let { element: e, instanceId: t } of i) Object.hasOwn(s, t) && (e.dataset.charFxSettings = JSON.stringify(s[t])), Object.hasOwn(o, t) && Fn(e, o[t]);
		let c = /* @__PURE__ */ new Set();
		for (let [n, r] of Object.entries(_e.normalize(t))) {
			let t = this._findTokenElement(e, n, c, !0);
			t && (c.add(t), this._applyCharFxIcon(t, r));
		}
	}
};
// scripts/visual-dialog/dialog/vn-library-controls.ts
function nr(e, t, n = "") {
	let r = m(game.i18n.localize(t)), i = m(game.i18n.localize("vn.bg.searchClear"));
	return `<div class="vn-library-searchbox vn-${e}-searchbox" role="search">
        <i class="fas fa-magnifying-glass" aria-hidden="true"></i>
        <input type="text" class="vn-ui-field ${e === "bg" ? "vn-bg-search-input" : "vn-preset-search"}" aria-label="${r}" placeholder="${r}" value="${m(n)}" autocomplete="off" spellcheck="false">
        <button type="button" class="vn-${e}-search-clear" title="${i}" aria-label="${i}"${n ? "" : " hidden"}><i class="fas fa-xmark"></i></button>
    </div>`;
}
function rr(e, t, n) {
	let r = t === "bg" ? "vn.bg.searchClear" : "vn.dialog.resetLibraryFilters";
	return `<div class="vn-library-empty" role="status">
        <i class="fas ${t ? "fa-magnifying-glass" : "fa-folder-open"}" aria-hidden="true"></i>
        <strong>${m(game.i18n.localize(e))}</strong>
        ${n ? `<span>${m(game.i18n.localize(n))}</span>` : ""}
        ${t ? `<button type="button" class="vn-ui-button vn-${t}-reset-results">${m(game.i18n.localize(r))}</button>` : ""}
    </div>`;
}
// scripts/visual-dialog/dialog/vn-background-manager.ts
var M = (e, t) => t ? game.i18n.format(e, t) : game.i18n.localize(e), ir = (e, t) => e.name.localeCompare(t.name, void 0, {
	numeric: !0,
	sensitivity: "base"
}), ar = /* @__PURE__ */ new WeakSet(), or = class t {
	_recent = [];
	static _allExt;
	moduleId;
	available;
	_defaultPath;
	currentPath;
	navigation;
	_query;
	_searchToken;
	_searchTimer;
	_indexPromise;
	_indexRoot;
	_remember(e, t) {
		t && t !== "none" && (this._recent = [t, ...this._recent.filter((e) => e !== t)].slice(0, 5), this._renderRecent(e));
	}
	_renderRecent(e) {
		let n = e.querySelector(".vn-bg-recent");
		if (!n) return;
		let r = n.querySelector(".vn-bg-recent-strip"), a = this._checkedValue(e), o = new Map([...r.querySelectorAll("button")].map((e) => [e.value, e]));
		n.hidden = !this._recent.length;
		for (let [e, t] of o) this._recent.includes(e) || t.remove();
		this._recent.forEach((e, n) => {
			let s = o.get(e);
			if (!s) {
				s = document.createElement("button"), s.type = "button", s.className = "vn-bg-recent-card", s.value = e, s.title = e;
				let n = i(e);
				s.innerHTML = n ? "<video muted playsinline preload=\"metadata\"></video><i class=\"fas fa-film\" aria-hidden=\"true\"></i>" : "<img loading=\"lazy\" alt=\"\">", s.querySelector("img,video").src = e;
				let r = document.createElement("span");
				r.textContent = t._fileLabel(e), s.append(r);
			}
			s.setAttribute("aria-pressed", String(a === e)), r.children[n] !== s && r.insertBefore(s, r.children[n] ?? null);
		});
	}
	static IMAGE_EXTENSIONS = [...r];
	static VIDEO_EXTENSIONS = [...e];
	static get ALL_EXTENSIONS() {
		return this._allExt ??= [...this.IMAGE_EXTENSIONS, ...this.VIDEO_EXTENSIONS];
	}
	static LAST_PATH_KEY = "player-queue.bg-last-folder";
	static DEFAULT_THUMB = 150;
	static SEARCH_MAX_RESULTS = 240;
	static INDEX_MAX_FOLDERS = 3e3;
	static async saveCustomFolder(e) {
		try {
			await game.settings.set(E, "backgroundFolder", e);
		} catch {}
	}
	constructor(e) {
		this.moduleId = e, this.available = [], this._defaultPath = `modules/${e}/assets/scenes`, this.currentPath = this._defaultPath, this.navigation = [], this._query = "", this._searchToken = 0, this._searchTimer = void 0, this._indexPromise = null, this._indexRoot = null;
	}
	static _cleanPath(e) {
		return String(e || "").replace(/^\/+/, "").replace(/\/+$/, "");
	}
	static _prettify(e) {
		return w(e).replace(/[-_]/g, " ");
	}
	static _fileLabel(e) {
		let t = String(e).split("?")[0].split("/").pop(), n = t.lastIndexOf(".");
		return this._prettify(n > 0 ? t.slice(0, n) : t);
	}
	async _fetchFolder(e) {
		let r = await S().browse("data", e), a = (r.dirs || []).map((e) => {
			let n = t._prettify(e.split("/").pop());
			return {
				type: "folder",
				path: e,
				name: n,
				displayName: `📁 ${n}`
			};
		}).sort(ir), o = (r.files || []).filter((e) => t.ALL_EXTENSIONS.includes(n(e))).map((e) => {
			let n = t._fileLabel(e), r = i(e);
			return {
				type: r ? "video" : "image",
				path: e,
				name: n,
				displayName: r ? `🎬 ${n}` : n
			};
		}).sort(ir);
		return [...a, ...o];
	}
	async load(e = null) {
		try {
			return this.available = await this._fetchFolder(e || this.currentPath), !0;
		} catch (e) {
			return console.error("VN: Error loading backgrounds:", e), this.available = [], !1;
		}
	}
	async navigate(e, t = !1) {
		if (t) {
			if (!this.navigation.length) return;
			({path: e} = this.navigation.pop());
		} else this.navigation.push({ path: this.currentPath });
		this.currentPath = e, await this.load(e), this._persistPath();
	}
	async gotoDepth(e) {
		let t = [...this.navigation.map((e) => e.path), this.currentPath];
		e >= 0 && e < t.length - 1 && (this.navigation = this.navigation.slice(0, e), this.currentPath = t[e], await this.load(), this._persistPath());
	}
	async gotoPath(e) {
		let t = this._relativeSegments(e);
		if (!t) return !1;
		let n = {
			navigation: this.navigation,
			currentPath: this.currentPath,
			available: this.available
		};
		return this._setPathFromSegments(t), await this.load() ? (this._persistPath(), !0) : ({navigation: this.navigation, currentPath: this.currentPath, available: this.available} = n, !1);
	}
	resetPath() {
		this.currentPath = this.rootPath, this.navigation = [], this._persistPath();
	}
	get rootPath() {
		return t._cleanPath(ce("backgroundFolder") || this._defaultPath);
	}
	_relativeSegments(e) {
		let n = this.rootPath, r = t._cleanPath(e);
		if (r.startsWith(n + "/")) return r.slice(n.length + 1).split("/").filter(Boolean);
		let i = w(n), a = w(r);
		return a.startsWith(i + "/") ? a.slice(i.length + 1).split("/").filter(Boolean) : null;
	}
	_persistPath() {
		try {
			this.navigation.length ? localStorage.setItem(t.LAST_PATH_KEY, this.currentPath) : localStorage.removeItem(t.LAST_PATH_KEY);
		} catch {}
	}
	_setPathFromSegments(e) {
		let t = this.rootPath;
		this.navigation = [];
		for (let n of e) this.navigation.push({ path: t }), t = `${t}/${n}`;
		this.currentPath = t;
	}
	async restoreLastPath() {
		let e = "";
		try {
			e = localStorage.getItem(t.LAST_PATH_KEY) || "";
		} catch {}
		this.resetPath(), this._indexPromise = null;
		let n = e ? this._relativeSegments(e) : null;
		if (n?.length) {
			if (this._setPathFromSegments(n), await this.load()) {
				this._persistPath();
				return;
			}
			this.resetPath();
		}
		await this.load();
	}
	_ensureIndex() {
		let e = this.rootPath;
		return this._indexPromise && this._indexRoot === e || (this._indexRoot = e, this._indexPromise = this._crawl(e)), this._indexPromise;
	}
	async _crawl(e) {
		let n = [], r = /* @__PURE__ */ new Set([e]), i = [e];
		for (; i.length && r.size < t.INDEX_MAX_FOLDERS;) {
			let e = [];
			for (let a = 0; a < i.length; a += 6) {
				let o = await Promise.all(i.slice(a, a + 6).map((e) => this._fetchFolder(e).catch(() => [])));
				for (let i of o) for (let a of i) {
					let i = (this._relativeSegments(a.path) ?? []).slice(0, -1).map((e) => t._prettify(e)).join(" / ");
					n.push({
						...a,
						relDir: i,
						hay: `${i} ${a.name}`.toLowerCase().replace(/\//g, " ")
					}), a.type === "folder" && !r.has(a.path) && (r.add(a.path), e.push(a.path));
				}
			}
			i = e;
		}
		return n;
	}
	async _runSearch(e, n) {
		let r = ++this._searchToken, i = this._checkedValue(e);
		this._indexPromise && this._indexRoot === this.rootPath || this._setGallery(e, `<div class="vn-bg-search-info"><i class="fas fa-spinner fa-spin"></i> ${M("vn.bg.searching")}</div>`);
		let a = await this._ensureIndex();
		if (r !== this._searchToken) return;
		let o = n.toLowerCase().split(/\s+/).filter(Boolean), s = [];
		for (let e of a) {
			if (!o.every((t) => e.hay.includes(t))) continue;
			let t = o.every((t) => e.name.toLowerCase().includes(t));
			s.push({
				it: e,
				score: (e.type === "folder" ? 0 : 2) + +!t
			});
		}
		s.sort((e, t) => e.score - t.score);
		let c = t.SEARCH_MAX_RESULTS;
		if (!s.length) return this._setGallery(e, rr("vn.bg.searchEmpty", "bg"));
		let l = `<div class="vn-bg-search-info" role="status"><i class="fas fa-search"></i> ${s.length > c ? M("vn.bg.searchTruncated", {
			n: s.length,
			max: c
		}) : M("vn.bg.searchResults", { n: s.length })}</div>`;
		for (let { it: t } of s.slice(0, c)) l += t.type === "folder" ? this._folderNavBtn("goto", "fa-folder", t.displayName, t.path, t.relDir) : this._bgOption(t.path, t.displayName, null, this._checkedValue(e) ?? i, t.relDir);
		this._setGallery(e, l);
	}
	_clearSearchUI(e) {
		this._query = "", this._searchToken++, clearTimeout(this._searchTimer);
		let t = e?.querySelector(".vn-bg-search-input");
		t && (t.value = "");
		let n = e?.querySelector(".vn-bg-search-clear");
		n && (n.hidden = !0);
	}
	_checkedValue(e) {
		return e?.querySelector("input[name=\"background\"]:checked")?.value;
	}
	_setHolder(e, t, n) {
		let r = e.querySelector(".vn-bg-holder");
		r && (r.value = t, r.dataset.label = n || "", r.checked = !0);
	}
	addDynamicOption(e, t, n) {
		let r = [...e.querySelectorAll(".vn-background-gallery input[name=\"background\"]")].find((e) => e.value === t);
		r ? r.checked = !0 : this._setHolder(e, t, n), this._syncSelectionUI(e);
	}
	select(e, n) {
		let r = n || "none";
		this.addDynamicOption(e, r, r === "none" ? "" : t._fileLabel(r));
	}
	applyState(e, t) {
		this.select(e, t.background);
	}
	readState(e) {
		return { background: this._checkedValue(e) || null };
	}
	_keepSelection(e, n) {
		if (!e.querySelector("input[name=\"background\"]:checked")) {
			if (n && n !== "none") this._setHolder(e, n, t._fileLabel(n));
			else {
				let t = [...e.querySelectorAll(".vn-background-gallery input[name=\"background\"]")].find((e) => e.value === "none");
				t ? t.checked = !0 : this._setHolder(e, "none", "");
			}
		}
	}
	_syncSelectionUI(e) {
		e.querySelectorAll(".vn-background-gallery .vn-bg-option:not(.vn-folder-nav)").forEach((e) => {
			let t = !!e.querySelector("input[type=\"radio\"]")?.checked;
			e.classList.toggle("selected", t), e.setAttribute("aria-pressed", String(t));
		}), this._renderCurrentBar(e), this._renderRecent(e), e.querySelector(".vn-bg-section")?.dispatchEvent(new Event("vn-background-change", { bubbles: !0 }));
	}
	_setGallery(e, t) {
		let n = e?.querySelector(".vn-background-gallery");
		if (!n) return;
		let r = this._checkedValue(e);
		n.innerHTML = t, this._keepSelection(e, r), this._syncSelectionUI(e);
	}
	_canLocate(e) {
		return !!e && e !== "none" && !!this._relativeSegments(e)?.length;
	}
	async locateCurrent(e) {
		let n = this._checkedValue(e), r = this._canLocate(n) ? this._relativeSegments(n) : null;
		if (!r) return;
		let i = {
			navigation: this.navigation,
			currentPath: this.currentPath,
			available: this.available
		};
		this._setPathFromSegments(r.slice(0, -1));
		let a = w(t._cleanPath(n)), o = null;
		await this.load() && (o = this.available.find((e) => e.type !== "folder" && w(e.path.replace(/^\/+/, "")) === a)), o ? (this._persistPath(), this.refreshGallery(e, o.path), e.querySelector(".vn-background-gallery .vn-bg-option.selected")?.scrollIntoView({ block: "nearest" })) : ({navigation: this.navigation, currentPath: this.currentPath, available: this.available} = i, ui.notifications.warn(M("vn.bg.locateNotFound")));
	}
	generateSelector(e = null, { manageFolders: n = !0 } = {}) {
		let r = this._getSceneBackground(), i = ce("backgroundFolder"), a = parseInt(localStorage.getItem("player-queue.bg-thumb-size")) || t.DEFAULT_THUMB, o = e && e !== "none" && !e.startsWith("modules/") ? e : "", s = !e || e === "none" || this.available.some((t) => t.path === e), c = s ? "<input type=\"radio\" name=\"background\" class=\"vn-bg-holder\" value=\"none\" hidden>" : `<input type="radio" name="background" class="vn-bg-holder" value="${m(e)}" data-label="${m(t._fileLabel(e))}" checked hidden>`;
		return `<details class="vn-collapsible vn-bg-section" open>
            <summary class="vn-collapsible-header"><i class="fas fa-image"></i> ${M("vn.bg.header")} <i class="fas fa-chevron-down vn-chevron"></i></summary>
            <div class="vn-collapsible-body">
                <section class="vn-bg-inspector">
                    <div class="vn-bg-preview-bar">
                        <button type="button" class="vn-btn vn-btn-sm" data-bg-mode="original" aria-pressed="true">${M("vn.bg.original")}</button>
                        <button type="button" class="vn-btn vn-btn-sm" data-bg-mode="frame" aria-pressed="false">${M("vn.bg.framed")}</button>
                        <span class="vn-bg-info"></span>
                        <button type="button" class="vn-btn vn-btn-sm vn-bg-play" hidden><i class="fas fa-play"></i></button>
                    </div>
                    <div class="vn-bg-stage">
                        <div class="vn-bg-screen"><div class="vn-bg-media"></div><div class="vn-frame-bars"></div></div>
                        <span class="vn-bg-message" role="status"></span>
                    </div>
                </section>
                <div class="vn-bg-top">
                    <div class="vn-bg-current">
                        ${c}<div class="vn-bg-current-body">${this._currentBarHtml(e, s ? "" : t._fileLabel(e))}</div>
                        <button type="button" class="vn-btn vn-btn-sm vn-bg-file"><i class="fas fa-file-image"></i> ${M("vn.bg.pickFile")}</button>
                        ${r ? `<button type="button" class="vn-btn vn-btn-sm vn-use-scene-btn"><i class="fas fa-map"></i> ${M("vn.bg.currentScene")}</button>` : ""}
                    </div>
                </div>
                <div class="vn-bg-browser">
                    <div class="vn-bg-toolbar">
                        <div class="vn-bg-crumbs">${this._crumbsHtml()}</div>
                        ${nr("bg", "vn.bg.searchPlaceholder")}
                        <label class="vn-bg-size-ctrl" title="${M("vn.bg.cardSizeTitle")}"><i class="fas fa-th-large"></i><span class="vn-bg-size-label">${M("vn.bg.cardSizeLabel")}</span><input type="range" class="vn-bg-size-slider" min="72" max="240" step="8" value="${a}"></label>
                        ${n ? `<div class="vn-bg-folder-btns">
                            <button type="button" class="vn-btn vn-btn-sm vn-pick-folder-btn" title="${m(`${M("vn.bg.pickFolderTitle")}: ${i || this._defaultPath}`)}"><i class="fas fa-folder-tree"></i> ${M("vn.bg.pickFolder")}</button>
                            ${i ? `<button type="button" class="vn-btn vn-btn-sm vn-reset-folder-btn" title="${M("vn.bg.resetFolderTitle")}"><i class="fas fa-undo"></i></button>` : ""}
                        </div>` : ""}
                    </div>
                    <div class="vn-background-gallery" style="--vn-bg-thumb-w: ${a}px">${this.generateGalleryContent(e)}</div>
                </div>
                <section class="vn-bg-recent" hidden>
                    <strong><i class="fas fa-clock-rotate-left" aria-hidden="true"></i> ${M("vn.bg.recent")}</strong>
                    <div class="vn-bg-recent-strip"></div>
                </section>
                <details class="vn-bg-source"${o ? " open" : ""}>
                    <summary><i class="fas fa-link"></i> ${M("vn.bg.otherSource")} <i class="fas fa-chevron-down vn-bg-source-chevron"></i></summary>
                    <div class="vn-bg-source-body">
                        <div class="vn-custom-path">
                            <input type="text" id="custom-background-path" placeholder="${M("vn.bg.pathPlaceholder")}" value="${m(o)}">
                            <button type="button" class="vn-btn vn-btn-sm vn-apply-path-btn" title="${M("vn.bg.applyPathTitle")}"><i class="fas fa-check"></i></button>
                        </div>
                    </div>
                </details>
            </div></details>`;
	}
	_getSceneBackground() {
		return (canvas.level ?? canvas.scene?.levels?.contents[0])?.background?.src;
	}
	_crumbsHtml() {
		let e = [...this.navigation.map((e) => e.path), this.currentPath], n = e.length - 1, r = m(t._prettify(this.rootPath.split("/").pop() || this.rootPath));
		return e.map((e, i) => {
			let a = i === 0 ? r : m(t._prettify(e.split("/").pop())), o = `<button type="button" class="vn-bg-crumb ${i === n ? "vn-bg-crumb-current" : ""}" data-depth="${i}" title="${a}" ${i === n ? "disabled" : ""}><i class="fas ${i === 0 ? "fa-house" : "fa-folder"}"></i> ${a}</button>`;
			return i === 0 ? o : `<i class="fas fa-chevron-right vn-bg-crumb-sep"></i>${o}`;
		}).join("");
	}
	_renderCrumbs(e) {
		let t = e?.querySelector(".vn-bg-crumbs");
		t && (t.innerHTML = this._crumbsHtml());
	}
	_currentBarHtml(e, n = "") {
		if (!e || e === "none") return `<span class="vn-bg-current-empty"><i class="fas fa-image"></i> ${M("vn.bg.currentNone")}</span>`;
		let r = n || t._fileLabel(e), a = this._relativeSegments(e), o = a ? a.length > 1 ? a.slice(0, -1).map((e) => t._prettify(e)).join(" / ") : t._prettify(this.rootPath.split("/").pop() || "") : M("vn.bg.outsideFolder"), s = i(e) ? "<div class=\"vn-bg-current-thumb\"><i class=\"fas fa-film\"></i></div>" : `<div class="vn-bg-current-thumb" style="background-image: url('${m(e)}')"></div>`, c = this._canLocate(e);
		return `<div class="vn-bg-current-main ${c ? "vn-locatable" : ""}" ${c ? `title="${M("vn.bg.locateTitle")}"` : ""}>
                ${s}
                <div class="vn-bg-current-text">
                    <span class="vn-bg-current-name" title="${m(w(e.split(/[?#]/)[0].split("/").pop()))}">${m(r)}</span>
                    <span class="vn-bg-current-where"><i class="fas fa-folder"></i> ${m(o)}</span>
                </div>
            </div>
            ${c ? `<button type="button" class="vn-btn vn-btn-xs vn-bg-open" title="${M("vn.bg.openFolder")}"><i class="fas fa-folder-open"></i></button>` : ""}
            <button type="button" class="vn-bg-current-clear" title="${M("vn.bg.currentClear")}"><i class="fas fa-xmark"></i></button>`;
	}
	_renderCurrentBar(e) {
		let t = e?.querySelector(".vn-bg-current-body");
		if (!t) return;
		let n = e.querySelector("input[name=\"background\"]:checked");
		t.innerHTML = this._currentBarHtml(n?.value, n?.dataset.label);
	}
	generateGalleryContent(e = null) {
		let t = "";
		this.navigation.length && (t += this._folderNavBtn("back", "fa-arrow-left", M("vn.bg.back"))), t += this._bgOption("none", M("vn.bg.default"), "vn-no-background", e);
		for (let n of this.available) t += n.type === "folder" ? this._folderNavBtn("navigate", "fa-folder", n.displayName, n.path) : this._bgOption(n.path, n.displayName, null, e);
		return this.available.length || (t += rr("vn.bg.emptyFolder", void 0, "vn.bg.emptyFolderHint")), t;
	}
	_folderNavBtn(e, t, n, r = null, i = "") {
		return `<div class="vn-bg-option vn-folder-nav" tabindex="0" role="button" data-action="${e}" ${r ? `data-path="${m(r)}"` : ""} title="${m(i ? `${i} / ${n}` : n)}">
            <div class="vn-bg-preview vn-folder-preview"><i class="fas ${t}"></i></div>
            <span class="vn-bg-name">${m(n)}</span>${i ? `<span class="vn-bg-sub">${m(i)}</span>` : ""}</div>`;
	}
	_bgOption(e, t, n = null, r = null, a = "") {
		let o = r === e || !r && e === "none", s = "", c = "";
		return n === "vn-no-background" ? s = `<span class="vn-no-bg-text">${M("vn.bg.noBackground")}</span>` : i(e) ? s = `<video class="vn-bg-preview-video" src="${m(e)}" muted loop playsinline preload="metadata"></video>` : c = `style="background-image: url('${m(e)}')"`, `<label class="vn-bg-option ${o ? "selected" : ""}" tabindex="0" role="button" aria-pressed="${o}" title="${m(a ? `${a} / ${t}` : t)}">
            <input type="radio" name="background" value="${m(e)}" ${o ? "checked" : ""}>
            <div class="vn-bg-preview ${n || ""}" ${c}>${s}</div>
            <span class="vn-bg-name">${m(t)}</span>${a ? `<span class="vn-bg-sub">${m(a)}</span>` : ""}</label>`;
	}
	attachListeners(e) {
		if (this._renderRecent(e), !e || ar.has(e)) return;
		ar.add(e), e.addEventListener("click", async (n) => {
			let r = n.target;
			if (r.closest(".vn-bg-file")) {
				let t = S(), n = this._checkedValue(e);
				new t({
					type: "imagevideo",
					current: n === "none" ? "" : n,
					callback: (t) => {
						this.select(e, t), this._remember(e, t);
					}
				}).browse();
				return;
			}
			let i = r.closest(".vn-bg-recent-card");
			if (i) {
				let t = document.activeElement === i;
				this.select(e, i.value), this._remember(e, i.value), t && i.focus({ preventScroll: !0 });
				return;
			}
			let a = r.closest(".vn-background-gallery .vn-bg-option:not(.vn-folder-nav)");
			if (a) {
				n.preventDefault(), n.stopPropagation();
				let t = a.querySelector("input[type=\"radio\"]");
				t && (t.checked = !0, this._remember(e, t.value)), this._syncSelectionUI(e);
				return;
			}
			let o = r.closest(".vn-folder-nav");
			if (o) {
				n.preventDefault(), n.stopPropagation();
				let t = document.activeElement === o, r = o.dataset.action;
				r === "goto" ? await this.gotoPath(o.dataset.path) : await this.navigate(o.dataset.path, r === "back"), this.refreshGallery(e), t && e.querySelector(".vn-background-gallery .vn-bg-option")?.focus();
				return;
			}
			let s = r.closest(".vn-bg-crumb:not([disabled])");
			if (s) n.preventDefault(), await this.gotoDepth(Number(s.dataset.depth)), this.refreshGallery(e);
			else if (r.closest(".vn-bg-current-clear")) n.preventDefault(), this.addDynamicOption(e, "none", "");
			else if (r.closest(".vn-bg-current-main.vn-locatable, .vn-bg-open")) n.preventDefault(), await this.locateCurrent(e);
			else if (r.closest(".vn-bg-search-clear, .vn-bg-reset-results")) n.preventDefault(), this.refreshGallery(e), e.querySelector(".vn-bg-search-input")?.focus();
			else if (r.closest(".vn-use-scene-btn")) {
				n.preventDefault();
				let t = this._getSceneBackground();
				t && this.addDynamicOption(e, t, M("vn.bg.currentScene"));
			} else if (r.closest(".vn-apply-path-btn")) {
				n.preventDefault();
				let t = e.querySelector("#custom-background-path")?.value?.trim();
				t && this.addDynamicOption(e, t, M("vn.bg.custom"));
			} else r.closest(".vn-pick-folder-btn") ? (n.preventDefault(), this._openFolderPicker(e)) : r.closest(".vn-reset-folder-btn") && (n.preventDefault(), await t.saveCustomFolder(""), this.resetPath(), await this.load(), this._rebuildSelector(e));
		});
		let n = (e) => e.target.closest?.(".vn-bg-option")?.querySelector(".vn-bg-preview-video");
		e.addEventListener("mouseenter", (e) => {
			let t = n(e);
			t && t.play().catch(() => {});
		}, !0), e.addEventListener("mouseleave", (e) => {
			let t = n(e);
			t && (t.pause(), t.currentTime = 0);
		}, !0), e.addEventListener("input", (t) => {
			let n = t.target, r = n.closest(".vn-bg-size-slider");
			if (r) {
				let t = r.value;
				e.querySelector(".vn-background-gallery")?.style.setProperty("--vn-bg-thumb-w", t + "px"), localStorage.setItem("player-queue.bg-thumb-size", t);
				return;
			}
			let i = n.closest(".vn-bg-search-input");
			if (i) {
				let t = i.value.trim(), n = e.querySelector(".vn-bg-search-clear");
				if (n && (n.hidden = !i.value), clearTimeout(this._searchTimer), !t) {
					this.refreshGallery(e);
					return;
				}
				this._query = t, this._searchTimer = setTimeout(() => this._runSearch(e, t), 180);
			}
		});
	}
	_openFolderPicker(e) {
		let n = ce("backgroundFolder") || this._defaultPath;
		new (S())({
			type: "folder",
			current: n,
			callback: async (n) => {
				await t.saveCustomFolder(n), this.resetPath(), this._indexPromise = null, await this.load(), this._rebuildSelector(e);
			}
		}).browse(n);
	}
	_rebuildSelector(e) {
		let t = e.querySelector(".vn-bg-section");
		if (!t) return;
		this._clearSearchUI(e);
		let n = this._checkedValue(e) ?? null;
		t.outerHTML = this.generateSelector(n), this._keepSelection(e, n), this._syncSelectionUI(e);
	}
	refreshGallery(e, t = null) {
		if (!e?.querySelector(".vn-background-gallery")) return;
		this._clearSearchUI(e);
		let n = t ?? this._checkedValue(e);
		this._renderCrumbs(e), this._setGallery(e, this.generateGalleryContent(n));
	}
}, sr = /* @__PURE__ */ new WeakSet(), N = (e, t) => e.querySelector(t)?.value;
function cr(e) {
	let t = (e) => game.i18n.localize(e);
	return `<aside class="vn-effects-inspector" data-active-axis="${e}">
        <div class="vn-effects-axis">
            <button type="button" data-settings-axis="particle"><i class="fas fa-star"></i> ${t("vn.atmosphere.particlesHeader")}</button>
            <button type="button" data-settings-axis="visual"><i class="fas fa-wand-sparkles"></i> ${t("vn.dialog.tabEffects")}</button>
        </div>
        <strong class="vn-inspector-name"></strong>
        <div class="vn-inspector-particle">
            <div class="vn-particle-settings-switch" role="group" aria-label="${t("vn.bg.particleSettings")}">
                <input type="radio" name="vn-editor-particle-scope" id="vn-editor-particle-general" value="general" checked>
                <label for="vn-editor-particle-general">${t("vn.atmosphere.particleSettingsScope.general")}</label>
                <input type="radio" name="vn-editor-particle-scope" id="vn-editor-particle-effect" value="effect">
                <label for="vn-editor-particle-effect">${t("vn.atmosphere.particleSettingsScope.effect")}</label>
                <span class="vn-particle-settings-thumb" aria-hidden="true"></span>
            </div>
        </div>
        <div class="vn-inspector-visual"></div>
    </aside>`;
}
function lr(e, t) {
	let n = e.querySelector(".vn-effects-inspector");
	if (!n || (t && (n.dataset.activeAxis = t), !n.classList.contains("mounted"))) return;
	let r = n.dataset.activeAxis;
	for (let e of n.querySelectorAll("[data-settings-axis]")) e.setAttribute("aria-pressed", String(e.dataset.settingsAxis === r));
	let i = e.querySelector(`.vn-effects-current[data-axis="${r}"] .vn-current-name`);
	n.querySelector(".vn-inspector-name").textContent = i?.textContent ?? "";
	let a = n.querySelector("#vn-editor-particle-effect");
	a.disabled = !n.querySelector(".vn-specific-particles .vn-effect-option:not([hidden])");
	let o = !a.disabled && n.dataset.preferredParticleScope === "effect";
	n.querySelector(o ? "#vn-editor-particle-effect" : "#vn-editor-particle-general").checked = !0;
	let s = n.querySelector(".vn-visual-settings-switch input[value=\"effect\"]");
	!s.disabled && n.dataset.preferredVisualScope === "effect" && !s.checked && (s.checked = !0, le(e, N(e, "#visual-effect")));
}
function ur(e, t) {
	let n = e.querySelector(".vn-effects-tab");
	if (!n) return;
	let r = n.querySelector(".vn-effects-inspector"), i = n.querySelector(".vn-particle-settings"), a = n.querySelector(".vn-specific-particles"), o = n.querySelector(".vn-visual-settings"), s = new ResizeObserver(() => {
		if (!n.offsetWidth) return;
		let t = r.offsetWidth > 0;
		if (t !== r.classList.contains("mounted")) {
			if (r.classList.toggle("mounted", t), t) r.querySelector(".vn-inspector-particle").append(i, a), r.querySelector(".vn-inspector-visual").append(o), lr(e);
			else {
				let e = n.querySelector(".vn-effects-particle-settings");
				e.before(a), e.append(i), n.querySelector(".vn-effects-visual-settings").append(o);
			}
		}
	});
	s.observe(n), t.addEventListener("abort", () => s.disconnect(), { once: !0 });
}
var dr = class {
	setAxis(e, t, n) {
		this._applyAxisValue(e, t, t === "particle" ? Ae(n) : nt(n), !1);
	}
	applyState(e, t) {
		let n = e.querySelector(".vn-particle-effect-settings-data");
		n && (n.value = JSON.stringify(t.particleEffectSettings ?? {})), this.setAxis(e, "particle", t.particleEffect ?? "none"), this.setAxis(e, "visual", t.visualEffect ?? "none"), ze(e, t), Ge(e, {
			...t,
			particlesLayer: Ft(t)
		}), lr(e);
	}
	readState(e) {
		return {
			particleEffect: N(e, "#particle-effect") || "particles",
			particleEffectSettings: this._readParticleEffectSettings(e),
			visualEffect: N(e, "#visual-effect") || "none",
			...ke(e),
			...Vt(e)
		};
	}
	_readParticleEffectSettings(e) {
		return JSON.parse(N(e, ".vn-particle-effect-settings-data") || "{}");
	}
	_storeParticleOption(e, t) {
		let n = e.querySelector(".vn-particle-effect-settings-data"), r = N(e, "#particle-effect"), i = ae(this._readParticleEffectSettings(e), r, t.dataset.particleOption, t.value);
		n.value = JSON.stringify(i), ie(e, r, i);
	}
	_applySearch(e, t) {
		let n = t.trim().toLowerCase();
		e.querySelectorAll(".vn-effects-inline-grid").forEach((e) => {
			e.querySelector(".vn-search-empty")?.remove();
			let t = null, r = 0, i = 0, a = () => {
				t && (t.style.display = r ? "" : "none");
			};
			for (let o of e.children) {
				if (o.classList.contains("vn-atmo-group-header")) {
					a(), t = o, r = 0;
					continue;
				}
				let e = o.matches(".vn-atmo-item") ? o : o.querySelector(".vn-atmo-item"), s = !n || (e?.title || "").toLowerCase().includes(n) || [...o.querySelectorAll(".vn-variant-option")].some((e) => e.textContent.toLowerCase().includes(n));
				if (o.style.display = s ? "" : "none", s && (r++, i++), o.matches(".vn-atmo-item-group")) {
					let t = [...o.querySelectorAll(".vn-variant-option")], r = t.filter((e) => e.textContent.toLowerCase().includes(n)), i = !!n && r.length && !e.title.toLowerCase().includes(n);
					for (let e of t) e.hidden = !!i && !r.includes(e);
					rt(o, !!i);
				}
			}
			a(), i || e.insertAdjacentHTML("beforeend", `<div class="vn-search-empty">${m(game.i18n.localize("vn.dialog.nothingFound"))}</div>`);
		});
	}
	generateTab(e = "particles", t = "none", n = pe) {
		t = nt(t);
		let r = Ae(e), i = qt("particle", r), a = qt("visual", t, n.cosmicEntity);
		return `<div class="vn-effects-tab">
            <input type="hidden" id="particle-effect" value="${r}">
            <input type="hidden" class="vn-particle-effect-settings-data" value="${m(JSON.stringify(n.particleEffectSettings ?? {}))}">
            <input type="hidden" id="visual-effect" value="${t}">

            <div class="vn-effects-grids">
                <div class="vn-effects-controls-row">
                    <div class="vn-effects-search">
                        <i class="fas fa-magnifying-glass"></i>
                        <input type="text" class="vn-effects-search-input" placeholder="${game.i18n.localize("vn.atmosphere.searchPlaceholder")}" autocomplete="off" spellcheck="false">
                    </div>
                </div>
                <div class="vn-effects-grid-col">
                    <div class="vn-effects-grid-title"><i class="fas fa-star"></i> ${game.i18n.localize("vn.atmosphere.particlesHeader")}<span class="vn-effects-current" data-axis="particle">${Wt("particle", r)}</span></div>
                    <div class="vn-specific-particles">
                        <div class="vn-specific-heading"><i class="fas fa-sliders"></i> ${game.i18n.localize("vn.atmosphere.specificParticles")}</div>
                        ${Se(r, n.particleEffectSettings)}
                    </div>
                    <details class="vn-effects-settings vn-effects-particle-settings">
                        <summary><i class="fas fa-sliders" aria-hidden="true"></i> ${game.i18n.localize("vn.atmosphere.generalParticles")}</summary>
                        ${me(n)}
                    </details>
                    <div class="vn-effects-inline-grid" data-axis="particle">${i}</div>
                </div>
                <div class="vn-effects-grid-col">
                    <div class="vn-effects-grid-title"><i class="fas fa-wand-sparkles"></i> ${game.i18n.localize("vn.atmosphere.visualHeader")}<span class="vn-effects-current" data-axis="visual">${Wt("visual", t, n.cosmicEntity)}</span></div>
                    <button type="button" class="vn-specific-shortcut"><i class="fas fa-arrow-right"></i> ${game.i18n.localize("vn.atmosphere.specificSettings")}</button>
                    <details class="vn-effects-settings vn-effects-visual-settings">
                        <summary><i class="fas fa-sliders" aria-hidden="true"></i> ${game.i18n.localize("vn.bg.visualSettings")}</summary>
                        ${dn({
			...n,
			visualEffect: t
		})}
                    </details>
                    <div class="vn-effects-inline-grid" data-axis="visual">${a}</div>
                </div>
                ${cr(r === "none" && t !== "none" ? "visual" : "particle")}
            </div>
        </div>`;
	}
	attachListeners(e, t) {
		e && !sr.has(e) && (sr.add(e), ur(e, t), e.addEventListener("click", (t) => {
			let n = t.target, r = n.closest("[data-settings-axis]");
			if (r) {
				lr(e, r.dataset.settingsAxis);
				return;
			}
			if (n.closest(".vn-specific-shortcut")) {
				let t = e.querySelector(".vn-effects-visual-settings");
				t.open = !0;
				let n = t.querySelector("input[value=\"effect\"]");
				n.click(), n.focus(), t.scrollTop = 0;
				return;
			}
			if (n.closest(".vn-visual-angle-reset")) {
				this.setAngle(e, 0);
				return;
			}
			if (n.closest(".vn-visual-settings-reset")) {
				ze(e, {
					...Je,
					visualEffect: N(e, "#visual-effect")
				}), lr(e);
				return;
			}
			if (n.closest(".vn-particle-settings-reset")) {
				Ge(e, pe);
				return;
			}
			let i = n.closest("button[data-particle-setting]");
			if (i) {
				Ge(e, {
					...Vt(e),
					...ge(i)
				});
				return;
			}
			let a = n.closest(".vn-variant-option");
			if (a) {
				let t = a.closest(".vn-atmo-item-group"), n = t?.dataset.variantBase, r = a.dataset.variant;
				if (n === "cosmic_entity" && r && Lt(r)) {
					e.querySelector("[data-visual-setting=\"cosmicEntity\"]").value = r, this._applyAxisValue(e, "visual", n), t.querySelector(".vn-atmo-item")?.focus();
					return;
				}
				if (n && r) {
					let i = t.dataset.variantAxis;
					this._applyAxisValue(e, i, r === "all" ? n : `${n}:${r}`), t.querySelector(".vn-atmo-item")?.focus();
				}
				return;
			}
			let o = n.closest(".vn-effects-inline-grid[data-axis] .vn-atmo-item");
			if (o) {
				let t = o.closest(".vn-effects-inline-grid"), n = t.dataset.axis, r = o.closest(".vn-atmo-item-group");
				if (r) {
					at(r, t);
					return;
				}
				this._applyAxisValue(e, n, o.dataset[n]);
			}
		}), e.addEventListener("input", (t) => {
			let n = t.target;
			n.matches(".vn-visual-angle, input[type=\"range\"][data-visual-setting]") && Le(n), n.classList.contains("vn-effects-search-input") && this._applySearch(e, n.value), n.matches("input[type=\"range\"][data-particle-setting]") && Ue(n), n.matches("input[type=\"range\"][data-particle-option]") && de(n);
		}), e.addEventListener("change", (t) => {
			let n = t.target;
			n.matches(".vn-visual-settings-switch input") && (e.querySelector(".vn-effects-inspector").dataset.preferredVisualScope = n.value, le(e, N(e, "#visual-effect"))), n.matches(".vn-particle-settings-switch input") && (e.querySelector(".vn-effects-inspector").dataset.preferredParticleScope = n.value), n.matches("[data-particle-option]") && this._storeParticleOption(e, n), n.matches("input[data-particle-setting=\"particleTintColor\"]") && Ge(e, {
				...Vt(e),
				...ge(n)
			}), n.matches(".vn-visual-tint-color") && ze(e, {
				...ke(e),
				...se(n),
				visualEffect: N(e, "#visual-effect")
			});
		}));
	}
	setAngle(e, t) {
		let n = e.querySelector(".vn-visual-angle");
		n && (n.value = String(Ot(t)), Le(n));
	}
	_applyAxisValue(e, t, n, r = !0) {
		let i = e.querySelector(`#${t}-effect`);
		i && (i.value = n), t === "visual" ? g(e, n) : ie(e, n, this._readParticleEffectSettings(e));
		let [a, o] = n.split(":"), s = e.querySelector(`.vn-effects-inline-grid[data-axis="${t}"]`);
		s?.querySelectorAll(".vn-atmo-item").forEach((e) => e.classList.toggle("active", e.dataset[t] === a)), s && kt(s, t, a, o), t === "visual" && Qt(e, a, e.querySelector("[data-visual-setting=\"cosmicEntity\"]")?.value);
		let c = e.querySelector(`.vn-effects-current[data-axis="${t}"]`);
		c && a !== "cosmic_entity" && (c.innerHTML = Wt(t, n)), lr(e, r ? t : void 0);
	}
}, fr = /* @__PURE__ */ new Set([
	...r,
	"svg",
	"avif",
	"apng",
	"bmp"
]), pr = (e) => w(e.replace(/\/+$/, "").split("/").pop()), mr = (e) => game.i18n.localize(`vn.overlay.files.${e}`), hr = new Intl.Collator(void 0, {
	numeric: !0,
	sensitivity: "base"
}), gr = (e, t) => hr.compare(pr(e), pr(t));
function _r(e) {
	let t = e;
	return typeof t?.source == "string" && Array.isArray(t.trail) && t.trail.length > 0 && t.trail.every((e) => typeof e == "string") && (t.bucket == null || typeof t.bucket == "string");
}
function vr(e) {
	if (e.childElementCount) return;
	let t = `player-queue.overlayFolder.${game.world.id}.${game.user.id}`, r = _(t), i = _r(r) ? r : null, a = 0;
	e.innerHTML = `<div class="vn-overlay-files-nav"></div>
        <div class="vn-overlays-folders" aria-live="polite"></div>
        <div class="vn-overlays-library-actions">
            <button type="button" class="vn-btn vn-btn-sm" data-files="pick"><i class="fas fa-folder-open"></i> ${mr("choose")}</button>
        </div>`;
	let o = e.querySelector(".vn-overlay-files-nav"), s = e.querySelector(".vn-overlays-folders"), c = (e) => {
		s.innerHTML = `<p class="vn-overlays-hint">${mr(e)}</p>`;
	};
	async function l(e) {
		let r = ++a;
		i = e;
		let { source: l, bucket: u, trail: d } = e, f = d.at(-1), p = (e, t) => `<button type="button" class="vn-btn vn-btn-sm" data-files="${e}"
            title="${mr(e)}" aria-label="${mr(e)}"><i class="fas fa-${t}"></i></button>`;
		o.innerHTML = `${d.length > 1 ? p("up", "arrow-up") : ""}
            <strong title="${m(w(f))}">${m(pr(f) || l)}</strong>
            ${p("refresh", "rotate-right")}`, c("loading");
		try {
			let i = await S().browse(l, f, u ? { bucket: u } : {});
			if (r !== a) return;
			let o = [...i.dirs].sort(gr), d = i.files.filter((e) => fr.has(n(e))).sort(gr);
			s.innerHTML = o.map((e) => `<button type="button" class="vn-btn vn-btn-sm" data-dir="${m(e)}">
                <i class="fas fa-folder"></i><span>${m(pr(e))}</span></button>`).join("") + `<div class="vn-overlays-library vn-overlays-library--folder">${d.map((e) => {
				let t = m(pr(e)), n = m(e);
				return `<button type="button" class="vn-overlays-add" draggable="true" data-src="${n}" title="${t}">
                        <img src="${n}" alt="" draggable="false" loading="lazy"><span>${t.replace(/\.[^.]+$/, "")}</span></button>`;
			}).join("")}</div>`, !o.length && !d.length && c("empty"), s.scrollTop = 0, Ve(t, e);
		} catch {
			r === a && c("error");
		}
	}
	e.addEventListener("click", (e) => {
		let t = e.target.closest("button");
		if (!t) return;
		let { files: n, dir: r } = t.dataset;
		if (n === "pick") {
			let e = S(), t = i?.trail[0] ?? "";
			new e({
				type: "folder",
				current: t,
				callback: (e, t) => {
					l({
						source: t?.activeSource ?? "data",
						bucket: t?.source?.bucket,
						trail: [t?.source?.target || e]
					});
				}
			}).browse(t);
		} else i && (r && l({
			...i,
			trail: [...i.trail, r]
		}), n === "up" && l({
			...i,
			trail: i.trail.slice(0, -1)
		}), n === "refresh" && l(i));
	}), i ? l(i) : c("hint");
}
// scripts/visual-dialog/dialog/vn-overlays-manager.ts
var P = (e) => game.i18n.localize(e), yr = "#000000", br = "application/x-vn-overlay-row", xr = "application/x-vn-overlay", Sr = /* @__PURE__ */ new WeakSet(), Cr = /* @__PURE__ */ new WeakMap(), wr = (e, t) => e[t], Tr = {
	overlays: {
		max: 50,
		normalize: hn
	},
	lights: {
		max: 25,
		normalize: Cn
	}
}, Er = ["speed", "amount"], Dr = {
	width: "%",
	rotation: "°",
	opacity: "%",
	angle: "°",
	intensity: "%",
	softness: "%",
	core: "%",
	shade: "%",
	flicker: "%",
	speed: "%",
	amount: "%"
}, Or = (e, t) => (e === "lights" ? wn : mn)[t];
function kr(e) {
	if (e.name) return e.name;
	if ("type" in e && e.type === "text") return P("vn.overlay.text");
	if ("src" in e && e.src) return Rt(e.src);
	let t = "preset" in e ? e.preset : void 0;
	return et(t) ? P(`vn.overlay.lights.${t}`) : P("vn.overlay.lights.custom");
}
var Ar = (e) => Math.max(...[
	1,
	3,
	5
].map((t) => parseInt(e.slice(t, t + 2), 16))) < 96;
function jr(e, t) {
	return t === "dark" && e.mode !== "dark" && !Ar(e.color) ? { color: yr } : t !== "dark" && e.mode === "dark" && Ar(e.color) ? { color: Tn.color } : {};
}
var Mr = `<svg class="vn-overlays-cast" viewBox="0 0 160 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    ${[
	[32, .85],
	[80, 1],
	[128, .85]
].map(([e, t]) => `<g transform="translate(${e} 90) scale(${t}) translate(${-e} -90)">
        <circle cx="${e}" cy="36" r="9"/><path d="M${e - 22} 90C${e - 22} 58 ${e - 12} 48 ${e} 48S${e + 22} 58 ${e + 22} 90Z"/></g>`).join("")}
</svg>`, Nr = 0, Pr = class {
	_selectedId = null;
	_lightSystem = null;
	generateTab(e = [], t = []) {
		let n = (e) => `<button type="button" class="vn-overlays-add" draggable="true" data-id="${e.id}"
            title="${m(P(`vn.overlay.library.${e.id}`))}">
            <img src="${m(e.src)}" alt="" draggable="false" loading="lazy">
            <span>${m(P(`vn.overlay.library.${e.id}`))}</span></button>`, r = `vn-ov-folders-${++Nr}`, i = it.map((e, t) => {
			let i = st.filter((t) => t.group === e);
			return `<details class="vn-overlays-folder" name="${r}"${t === 0 ? " open" : ""}>
                <summary><span>${P(`vn.overlay.library.groups.${e}`)}</span><em>${i.length}</em></summary>
                <div class="vn-overlays-library vn-overlays-library--folder">${i.map(n).join("")}</div></details>`;
		}).join(""), a = Gt.map((e) => `<button type="button" class="vn-overlays-add vn-overlays-add--light" draggable="true" data-light="${e.id}"
            style="--lc: ${Xt(e.defaults)}" title="${m(P(`vn.overlay.lights.${e.id}`))}">
            <i class="fas ${e.icon}"></i><span>${m(P(`vn.overlay.lights.${e.id}`))}</span></button>`).join(""), o = (e, t, n) => `<div class="vn-overlays-seg vn-ui-segments"
            role="group" aria-label="${P(`vn.overlay.${e}`)}" data-ov-seg="${e}">${t.map((e) => `<button type="button" data-value="${e}">${P(`vn.overlay.${n}.${e}`)}</button>`).join("")}</div>`, s = (e, t) => `<details class="vn-overlays-group" open>
            <summary>${P(`vn.overlay.groups.${e}`)}</summary>
            <div class="vn-frame-rows">${t}</div></details>`, c = (e, t) => `<label class="vn-frame-control" data-ov-row="${t}"><span>${P(`vn.overlay.${t}`)}</span>
            <span class="vn-frame-range"><input type="range" data-ov-field="${t}" min="${Or(e, t)[0]}" max="${Or(e, t)[1]}" step="${t === "angle" ? .1 : 1}">
            <output>0${Dr[t]}</output></span></label>`, l = `<label class="vn-frame-control"><span>${P("vn.overlay.name")}</span>
            <input class="vn-ui-field" type="text" data-ov-field="name" maxlength="80"></label>`;
		return `<div class="vn-overlays-tab">
            <input type="hidden" class="vn-overlays-data" value="${m(JSON.stringify(hn(e)))}">
            <input type="hidden" class="vn-lights-data" value="${m(JSON.stringify(Cn(t)))}">
            <div class="vn-overlays-layout">
                <div class="vn-overlays-stage-col">
                    <div class="vn-overlays-stage vn-overlays-editing">
                        <div class="vn-overlays-backdrop"></div>
                        ${gn("back")}${Mr}${gn("front")}
                    </div>
                    <p class="vn-overlays-hint vn-overlays-stage-hint">${P(De())}</p>
                    <fieldset class="vn-frame-group vn-overlays-scene">
                        <legend><span class="vn-overlays-count"></span></legend>
                        <ul class="vn-overlays-list"></ul>
                        <p class="vn-overlays-empty">${P("vn.overlay.empty")}</p>
                    </fieldset>
                </div>
                <div class="vn-overlays-side">
                    <p class="vn-overlays-selection-hint vn-overlays-hint">${P("vn.overlay.selectionHint")}</p>
                    <fieldset class="vn-frame-group">
                        <legend>${P("vn.overlay.add")}</legend>
                        <div class="vn-overlays-seg vn-ui-segments" role="group" aria-label="${P("vn.overlay.add")}">
                            <button type="button" data-ov-library="images" aria-pressed="true">${P("vn.overlay.library.title")}</button>
                            <button type="button" data-ov-library="files" aria-pressed="false">${P("vn.overlay.files.title")}</button>
                            <button type="button" data-ov-library="lights" aria-pressed="false">${P("vn.overlay.lights.title")}</button>
                        </div>
                        <div class="vn-overlays-library-panel" data-ov-panel="images">
                            <div class="vn-overlays-folders">${i}</div>
                            <div class="vn-overlays-library-actions">
                                <button type="button" class="vn-btn vn-btn-sm vn-overlays-custom"><i class="fas fa-folder-open"></i> ${P("vn.overlay.custom")}</button>
                                <button type="button" class="vn-btn vn-btn-sm vn-overlays-text-add"><i class="fas fa-font"></i> ${P("vn.overlay.text")}</button>
                            </div>
                        </div>
                        <div class="vn-overlays-library-panel" data-ov-panel="files" hidden></div>
                        <div class="vn-overlays-library-panel" data-ov-panel="lights" hidden>
                            <div class="vn-overlays-library vn-overlays-library--lights">${a}
                                <button type="button" class="vn-overlays-add vn-overlays-add--light" draggable="true" data-light="custom">
                                    <i class="fas fa-plus"></i><span>${P("vn.overlay.lights.custom")}</span></button>
                            </div>
                        </div>
                    </fieldset>
                    <fieldset class="vn-frame-group vn-overlays-props" data-kind="overlays" hidden>
                        <legend class="vn-overlays-props-title"></legend>
                        ${l}
                        ${o("layer", _n, "layers")}
                        <label class="vn-frame-control vn-overlays-text-content" data-text-only><span>${P("vn.overlay.text")}</span>
                            <textarea data-ov-field="text" rows="3" maxlength="${xn}"></textarea></label>
                        ${s("appearance", `
                            ${c("overlays", "opacity")}
                            <label class="vn-frame-control"><span>${P("vn.overlay.blend")}</span>
                                <select class="vn-ui-field" data-ov-field="blend">${vn.map((e) => `<option value="${e}">${P(`vn.overlay.blends.${e}`)}</option>`).join("")}</select></label>
                            <label class="vn-frame-control" data-text-only><span>${P("vn.overlay.color")}</span><input type="color" data-ov-field="color"></label>`)}
                        ${s("shape", `
                            <div data-image-only>${o("fit", bn, "fits")}</div>
                            ${c("overlays", "width")}
                            ${c("overlays", "rotation")}
                            <label class="vn-frame-toggle" data-image-only><input type="checkbox" data-ov-field="flip"><span>${P("vn.overlay.flip")}</span></label>`)}
                        <div class="vn-overlays-motion" data-image-only>
                            ${s("motion", `
                                ${c("overlays", "spin")}
                                ${c("overlays", "scrollSpeed")}
                                ${c("overlays", "scrollAngle")}
                                <p class="vn-overlays-hint">${P("vn.overlay.motionHint")}</p>`)}
                        </div>
                    </fieldset>
                    <fieldset class="vn-frame-group vn-overlays-props" data-kind="lights" hidden>
                        <legend class="vn-overlays-props-title"></legend>
                        ${l}
                        ${o("layer", _n, "layers")}
                        ${s("appearance", `
                            ${o("mode", Sn, "modes")}
                            <label class="vn-frame-control"><span>${P("vn.overlay.color")}</span><input type="color" data-ov-field="color"></label>
                            ${[
			"intensity",
			"softness",
			"core",
			"shade"
		].map((e) => c("lights", e)).join("")}`)}
                        ${s("shape", [
			"width",
			"angle",
			"rotation"
		].map((e) => c("lights", e)).join(""))}
                        ${s("motion", `
                            ${c("lights", "flicker")}
                            <label class="vn-frame-control"><span>${P("vn.overlay.animation")}</span>
                                <select class="vn-ui-field" data-ov-field="animation">${En.map((e) => `<option value="${e}">${P(`vn.overlay.animations.${e}`)}</option>`).join("")}</select></label>
                            ${Er.map((e) => c("lights", e)).join("")}`)}
                    </fieldset>
                </div>
            </div>
        </div>`;
	}
	applyState(e, t) {
		this._write(e, "overlays", t.overlays), this._write(e, "lights", t.lights), this._selectedId = null, this._render(e);
	}
	readState(e) {
		return {
			overlays: this._list(e, "overlays"),
			lights: this._list(e, "lights")
		};
	}
	dispose() {
		this._lightSystem?.destroy(), this._lightSystem = null;
	}
	attachListeners(e, { getBackground: t } = {}) {
		if (!e || Sr.has(e)) return;
		Sr.add(e), Cr.set(e, t), this._selectedId = null, this.dispose(), this._lightSystem = new gt(), this._render(e), this.refreshBackdrop(e), e.addEventListener("click", (t) => {
			let n = t.target, r = n.closest("[data-ov-library]");
			if (r) {
				this._switchLibrary(e, r.dataset.ovLibrary);
				return;
			}
			let i = n.closest(".vn-overlays-add");
			if (i) {
				this._addFromLibrary(e, i.dataset);
				return;
			}
			if (n.closest(".vn-overlays-custom")) {
				this._pickFile(e);
				return;
			}
			if (n.closest(".vn-overlays-text-add")) {
				if (this._addItem(e, "overlays", {
					type: "text",
					text: P("vn.overlay.text")
				})) {
					let t = e.querySelector(".vn-overlays-props:not([hidden]) textarea");
					t.focus(), t.select();
				}
				return;
			}
			let a = n.closest(".vn-overlays-row"), o = () => a.dataset.id;
			if (n.closest(".vn-overlays-visibility")) {
				this._toggleFlag(e, o(), "visible");
				return;
			}
			if (n.closest(".vn-overlays-lock")) {
				this._toggleFlag(e, o(), "locked");
				return;
			}
			if (n.closest(".vn-overlays-duplicate")) {
				this._duplicate(e, o());
				return;
			}
			if (n.closest(".vn-overlays-remove")) {
				this._remove(e, o());
				return;
			}
			let s = n.closest(".vn-overlays-up, .vn-overlays-down");
			if (s) {
				this._shift(e, o(), s.matches(".vn-overlays-up") ? 1 : -1);
				return;
			}
			if (a) {
				this._select(e, o());
				return;
			}
			let c = n.closest(".vn-overlays-seg button");
			c && this._patchSelected(e, { [c.closest(".vn-overlays-seg").dataset.ovSeg]: c.dataset.value });
		}), e.addEventListener("input", (t) => {
			let n = t.target, r = n.closest("[data-ov-field=\"name\"]");
			if (r) {
				this._patchSelected(e, { name: r.value }, "name");
				return;
			}
			let i = n.closest("input[type=\"range\"][data-ov-field], textarea[data-ov-field]");
			i && this._patchSelected(e, { [i.dataset.ovField]: i.type === "range" ? i.valueAsNumber : i.value }, "stage");
		}), e.addEventListener("change", (t) => {
			let n = t.target.closest("select[data-ov-field], input:is([type=\"checkbox\"], [type=\"color\"])[data-ov-field]");
			n && this._patchSelected(e, { [n.dataset.ovField]: n.type === "checkbox" ? n.checked : n.value });
		}), e.addEventListener("pointerdown", (t) => {
			let n = t.target.closest(".vn-overlays-stage"), r = n && Mt(t, this._selectedId);
			if (!r) return;
			if (!r.id) {
				this._select(e, null);
				return;
			}
			this._select(e, r.id);
			let { kind: i } = this._find(e, r.id) ?? {};
			i && Ut(n, t, {
				list: this._list(e, i),
				id: r.id,
				mode: r.mode,
				snap: Ce(),
				onChange: (t, n) => this._commit(e, i, t, { scope: n ? "all" : "stage" })
			});
		}), e.addEventListener("wheel", (t) => {
			if (!t.target.closest(".vn-overlays-stage")) return;
			let n = this._find(e, this._selectedId)?.item, r = n && Pt(n, t);
			r && (t.preventDefault(), this._patchSelected(e, r));
		}, { passive: !1 }), e.addEventListener("dragstart", (e) => {
			let t = e.target, n = e.dataTransfer, r = t.closest?.(".vn-overlays-row");
			if (r) {
				n.setData(br, r.dataset.id), n.effectAllowed = "move";
				return;
			}
			let i = t.closest?.(".vn-overlays-add");
			i && (n.setData(xr, JSON.stringify(i.dataset)), n.effectAllowed = "copy");
		});
		let n = () => e.querySelector(".vn-overlays-row.is-drop-target")?.classList.remove("is-drop-target");
		e.addEventListener("dragend", n), e.addEventListener("dragover", (e) => {
			let t = e.target;
			if (e.dataTransfer.types.includes(br)) {
				let r = t.closest(".vn-overlays-row");
				n(), r && (e.preventDefault(), r.classList.add("is-drop-target"));
			} else t.closest(".vn-overlays-stage") && e.dataTransfer.types.includes(xr) && e.preventDefault();
		}), e.addEventListener("drop", (t) => {
			let r = t.target, i = t.dataTransfer, a = r.closest(".vn-overlays-row");
			if (a && i.types.includes(br)) {
				t.preventDefault(), n(), this._shift(e, i.getData(br), a.dataset.id);
				return;
			}
			let o = r.closest(".vn-overlays-stage"), s = i.getData(xr);
			if (!o || !s) return;
			t.preventDefault();
			let c = o.getBoundingClientRect(), l = en(o), u = {
				...l,
				left: c.left + o.clientLeft + l.left,
				top: c.top + o.clientTop + l.top
			};
			this._addFromLibrary(e, JSON.parse(s), {
				x: (t.clientX - u.left) / u.width * 100,
				y: (t.clientY - u.top) / u.height * 100
			});
		});
	}
	refreshBackdrop(e) {
		let t = e.querySelector(".vn-overlays-backdrop");
		if (!t) return;
		let n = Cr.get(e)?.(), r = !!n && n !== "none" && !i(n);
		t.style.backgroundImage = r ? ne(n) : "", t.classList.toggle("is-empty", !r);
		let { frame: a } = ot(e);
		t.style.backgroundSize = r ? a.fit : "", t.style.transform = r ? `translate(${a.x}%, ${a.y}%) scale(${a.scale / 100})` : "", pt(t.parentElement, n, a);
	}
	_input(e, t) {
		return e.querySelector(t === "lights" ? ".vn-lights-data" : ".vn-overlays-data");
	}
	_list(e, t) {
		try {
			return Tr[t].normalize(JSON.parse(this._input(e, t)?.value || "[]"));
		} catch {
			return [];
		}
	}
	_write(e, t, n) {
		let r = this._input(e, t);
		r && (r.value = JSON.stringify(Tr[t].normalize(n)));
	}
	_find(e, t) {
		if (!t) return null;
		for (let n of Object.keys(Tr)) {
			let r = this._list(e, n).find((e) => e.id === t);
			if (r) return {
				kind: n,
				item: r
			};
		}
		return null;
	}
	_commit(e, t, n, { select: r, scope: i = "all" } = {}) {
		this._input(e, t) && (this._write(e, t, n), r !== void 0 && (this._selectedId = r), this._render(e, i));
	}
	_addItem(e, t, n) {
		let r = this._list(e, t);
		if (r.length >= Tr[t].max) return ui.notifications.warn(game.i18n.format(t === "lights" ? "vn.overlay.lights.limit" : "vn.overlay.limit", { max: Tr[t].max })), !1;
		let { overlays: i, lights: a } = this.readState(e), o = Math.max(0, ...[...i, ...a].map((e) => e.order ?? 0)) + 1, s = {
			id: foundry.utils.randomID(),
			...n,
			order: o
		};
		return this._commit(e, t, [...r, s], { select: s.id }), !0;
	}
	_addFromLibrary(e, { id: t, light: n, src: r }, i = {}) {
		if (r) this._addItem(e, "overlays", {
			src: r,
			...i
		});
		else if (n === "custom") this._addItem(e, "lights", {
			mode: "add",
			...i
		});
		else if (n) {
			let t = et(n);
			t && this._addItem(e, "lights", {
				preset: t.id,
				...t.defaults,
				...i
			});
		} else {
			let n = st.find((e) => e.id === t);
			n && this._addItem(e, "overlays", {
				src: n.src,
				...n.defaults,
				...i
			});
		}
	}
	_toggleFlag(e, t, n) {
		let { kind: r, item: i } = this._find(e, t) ?? {};
		r && i && (this._commit(e, r, this._list(e, r).map((e) => e.id === t ? {
			...i,
			[n]: !i[n]
		} : e)), e.querySelector(`.vn-overlays-row[data-id="${CSS.escape(t)}"] .vn-overlays-${n === "visible" ? "visibility" : "lock"}`)?.focus({ preventScroll: !0 }));
	}
	_duplicate(e, t) {
		let { overlays: n, lights: r } = this.readState(e), i = mt(n, r, t, foundry.utils.randomID());
		i && ("full" in i ? ui.notifications.warn(game.i18n.format(i.full === "lights" ? "vn.overlay.lights.limit" : "vn.overlay.limit", { max: Tr[i.full].max })) : (this._write(e, "overlays", i.overlays), this._commit(e, "lights", i.lights, { select: i.id })));
	}
	_remove(e, t) {
		let { kind: n } = this._find(e, t) ?? {};
		n && this._commit(e, n, this._list(e, n).filter((e) => e.id !== t), { select: this._selectedId === t ? null : this._selectedId });
	}
	_shift(e, t, n) {
		let { overlays: r, lights: i } = this.readState(e), a = At(r, i), o = a.findIndex((e) => e.id === t), s = typeof n == "number" ? o + n : a.findIndex((e) => e.id === n);
		if (o === s || o < 0 || s < 0 || s >= a.length) return;
		a[o].layer = a[s].layer;
		let [c] = a.splice(o, 1);
		a.splice(s, 0, c);
		let l = a.map((e, t) => ({
			...e,
			order: t
		}));
		this._write(e, "overlays", l.filter((e) => !("mode" in e && e.mode))), this._commit(e, "lights", l.filter((e) => "mode" in e && e.mode), { select: t });
	}
	_select(e, t) {
		this._selectedId !== t && (this._selectedId = t, this._render(e));
	}
	_patchSelected(e, t, n = "all") {
		let { kind: r, item: i } = this._find(e, this._selectedId) ?? {};
		if (!r) return;
		let a = this._selectedId;
		r === "lights" && t.mode && (t = {
			...t,
			...jr(i, t.mode)
		}), this._commit(e, r, this._list(e, r).map((e) => e.id === a ? {
			...e,
			...t
		} : e), { scope: n }), n === "stage" && this._syncOutputs(e);
	}
	_pickFile(e) {
		new (S())({
			type: "image",
			current: "modules/player-queue/assets/overlays",
			callback: (t) => this._addItem(e, "overlays", { src: t })
		}).render(!0);
	}
	_switchLibrary(e, t) {
		for (let n of e.querySelectorAll("[data-ov-library]")) {
			let e = n.dataset.ovLibrary === t;
			n.setAttribute("aria-pressed", String(e));
		}
		for (let n of e.querySelectorAll("[data-ov-panel]")) n.hidden = n.dataset.ovPanel !== t;
		t === "files" && vr(e.querySelector("[data-ov-panel=\"files\"]"));
	}
	_render(e, t = "all") {
		let n = this._list(e, "overlays"), r = this._list(e, "lights"), i = this._find(e, this._selectedId);
		if (i || (this._selectedId = null), t === "name") {
			this._renderList(e, n, r);
			let t = e.querySelector(".vn-overlays-props:not([hidden]) .vn-overlays-props-title");
			i && t && (t.textContent = kr(i.item));
			return;
		}
		let a = e.querySelector(".vn-overlays-stage");
		a && (yn(a, n, { fade: !1 }), _t(a, r), this._lightSystem?.apply(a, r), Xe(a, i?.item)), t !== "stage" && (this._renderList(e, n, r), this._renderProps(e, i));
	}
	_renderList(e, t, n) {
		let r = e.querySelector(".vn-overlays-list");
		if (!r) return;
		e.querySelector(".vn-overlays-count").textContent = game.i18n.format("vn.overlay.sceneTitle", {
			count: t.length,
			max: 50,
			lights: n.length,
			maxLights: 25
		}), e.querySelector(".vn-overlays-empty").hidden = t.length + n.length > 0;
		let i = (e, r, i, a) => {
			let o = [...t, ...n].filter((t) => kr(t) === kr(e)), s = m(kr(e)) + (o.length > 1 ? " · " + (o.indexOf(e) + 1) : "");
			return `<li draggable="true" class="vn-overlays-row${e.id === this._selectedId ? " is-selected" : ""}" data-id="${m(e.id)}">
            ${a}
            <span class="vn-overlays-name" title="${s}">${s}</span>
            <small>${m(P(`vn.overlay.layers.${e.layer}`))}</small>
            <button type="button" class="vn-overlays-lock" aria-pressed="${e.locked}" aria-label="${P("vn.overlay.lock")}"
                title="${P(e.locked ? "vn.overlay.unlock" : "vn.overlay.lock")}"><i class="fas ${e.locked ? "fa-lock" : "fa-lock-open"}"></i></button>
            <button type="button" class="vn-overlays-visibility" aria-pressed="${e.visible}" aria-label="${P("vn.overlay.visibility")}"
                title="${P(e.visible ? "vn.overlay.hide" : "vn.overlay.show")}"><i class="fas ${e.visible ? "fa-eye" : "fa-eye-slash"}"></i></button>
            <button type="button" class="vn-overlays-duplicate" title="${m(P("vn.overlay.duplicate"))}"><i class="fas fa-clone"></i></button>
            <button type="button" class="vn-overlays-up" title="${m(P("vn.overlay.up"))}"${r === i - 1 ? " disabled" : ""}><i class="fas fa-chevron-up"></i></button>
            <button type="button" class="vn-overlays-down" title="${m(P("vn.overlay.down"))}"${r === 0 ? " disabled" : ""}><i class="fas fa-chevron-down"></i></button>
            <button type="button" class="vn-overlays-remove" title="${m(P("vn.overlay.remove"))}"><i class="fas fa-trash"></i></button>
        </li>`;
		}, a = At(t, n);
		r.innerHTML = a.map((e, t) => i(e, t, a.length, "mode" in e && e.mode ? `<span class="vn-overlays-thumb vn-overlays-thumb--icon vn-overlays-thumb--light" style="--lc: ${Xt(e)}"><i class="fas ${Dt(e)}"></i></span>` : "type" in e && e.type === "text" ? "<span class=\"vn-overlays-thumb vn-overlays-thumb--icon\"><i class=\"fas fa-font\"></i></span>" : `<img class="vn-overlays-thumb" src="${m(e.src)}" alt="" draggable="false">`)).reverse().join("");
		let o = r.querySelector(".is-selected");
		o && (r.scrollTop = o.offsetTop - r.offsetTop - (r.clientHeight - o.offsetHeight) / 2);
	}
	_renderProps(e, t) {
		for (let n of e.querySelectorAll(".vn-overlays-props")) {
			let r = !!t && n.dataset.kind === t.kind;
			if (n.hidden = !r, !r) continue;
			let { item: i } = t;
			n.querySelector(".vn-overlays-props-title").textContent = kr(i);
			for (let e of [
				"fit",
				"mode",
				"animation"
			]) n.dataset[e] = String(wr(i, e) ?? "");
			n.dataset.type = String(wr(i, "type") ?? "image");
			for (let e of n.querySelectorAll(".vn-overlays-seg")) for (let t of e.querySelectorAll("button")) t.setAttribute("aria-pressed", String(t.dataset.value === wr(i, e.dataset.ovSeg)));
			for (let e of n.querySelectorAll("[data-ov-field]")) {
				let t = wr(i, e.dataset.ovField);
				e.type === "checkbox" ? e.checked = t : t != null && (e.value = String(t));
			}
			this._syncOutputs(e);
		}
	}
	_syncOutputs(e) {
		for (let t of e.querySelectorAll(".vn-overlays-props input[type=\"range\"]")) {
			let e = t.dataset.ovField, n = e === "spin" ? P("vn.overlay.spinUnit") : e === "scrollSpeed" ? P("vn.overlay.scrollUnit") : e === "scrollAngle" ? "°" : Dr[e];
			t.nextElementSibling.value = `${t.value}${n}`, t.dataset.ovField === "angle" && t.closest(".vn-overlays-props").classList.toggle("vn-overlays-props--full-light", t.valueAsNumber === 360);
		}
	}
}, F = (e) => game.i18n.localize("vn." + e), I = (e) => F("deck." + e), L = (e) => F("mix." + e), R = (e) => `<i class="fas fa-${e}" aria-hidden="true"></i>`;
function z(e, t, n, r = "", i = "") {
	return `<button type="button" data-mix="${e}" title="${m(n)}" aria-label="${m(n)}" ${i}>${R(t)}${r}</button>`;
}
function B(e, t) {
	e.title = t, e.setAttribute("aria-label", t);
}
function Fr(e) {
	return e.value === "" ? 100 : Math.min(200, Math.max(0, Math.round(e.valueAsNumber)));
}
function Ir(e, t = 100) {
	let n = m($t(e)), r = !jt(e) && !dt(e);
	return `<div class="vn-clip${r ? " is-missing" : ""}" draggable="true" tabindex="0" data-source="${m(e)}" title="${r ? m(e) : n} · ${I("shortcut")}">
        ${z("sample", r ? "triangle-exclamation" : "play", r ? I("error") : I("sample") + " · " + $t(e), "", r ? "disabled" : "")}<span>${n}</span>
        <label class="vn-clip-level" title="${I("clipVolume")}"><input type="number" min="0" max="200" step="1" data-field="clipVolume"
            aria-label="${I("clipVolume")} - ${n}" value="${t}" class="${t === 100 ? "" : "is-adjusted"}">%</label>
        ${z("remove", "xmark", F("dialog.btnDelete"))}</div>`;
}
function Lr(e, t, n) {
	return `<div class="vn-deck-switch" role="group" aria-label="${L(e)}">${n.map(([n, r]) => {
		let i = e === "mode" ? I(n === "sequence" ? "order" : n) : n === "auto" ? I("source") : L(n);
		return z(e, r, L(e) + " · " + L(n), `<span>${i}</span>`, `data-value="${n}" aria-pressed="${n === t}"`);
	}).join("")}</div>`;
}
function Rr(e, t) {
	let n = un(e), r = on(e), i = y(r), a = e.channel ?? "auto", o = e.mode ?? "sequence", s = m($t(n[0])), c = (e, t = 0) => `<input type="number" min="0" max="86400" step="any"
        data-field="${e}" aria-label="${L(e)}" title="${L(e)} · ${I("dragTime")}" value="${t}">`, l = (e, t, n) => `<input type="range" min="0" max="100" data-field="${e}" aria-label="${n}" title="${n}" value="${t}"><output>${t}%</output>`, u = t ? `data-cue-id="${m(e.id || foundry.utils.randomID())}" data-cue-uuid="${m(e.uuid)}"` : `data-uuid="${m(e.uuid)}" data-muted="${!!e.muted}"`, d = !t && e.muted;
	return `<article class="vn-lane ${t ? "vn-cue-item" : "vn-music-selected"}" ${u}
        data-volume="${t && e.volume == null ? "" : r}" data-loop="${!!e.loop}" data-channel="${a}" data-mode="${o}" data-random="${!!e.gapMax}">
        <div class="vn-lane-main">
            <div data-mix="grip" draggable="true" tabindex="0" role="button" aria-label="${I("convert")}" title="${I("convert")}">${R("grip-vertical")}</div>
            ${z("fold", "chevron-down", I("fold"), "", "aria-expanded=\"true\"")}
            ${z("preview", "play", L("preview"))}
            <input type="text" class="${t ? "vn-cue-label-input" : "vn-music-name"}" value="${m(e.label || "")}"
                aria-label="${I("name")}" title="${I("name")}" placeholder="${s}">
            <small class="vn-lane-status" aria-live="polite"></small>
            <div class="vn-lane-level">
                ${t ? R("volume-low") : z("mute", d ? "volume-xmark" : "volume-high", I(d ? "unmute" : "mute"), "", `aria-pressed="${!!d}"`)}
                ${l("volume", i, F("dialog.layerVolume"))}
            </div>
            ${z("convert", t ? "layer-group" : "bolt", I(t ? "toLayer" : "toCue"))}
            ${z("delete", "trash-can", F("dialog.btnDelete"), "", `class="${t ? "vn-cue-delete" : "vn-music-delete"}"`)}
        </div>
        <div class="vn-lane-summary">
            <span class="vn-lane-count" title="${L("sources")}">${R("music")} <b></b></span>
            <span class="vn-lane-warning" hidden>${R("triangle-exclamation")} ${I("error")}</span>
            <span class="vn-lane-info"></span>
        </div>
        <div class="vn-lane-options">
            ${Lr("mode", o, [
		["sequence", "arrow-right-long"],
		["random", "shuffle"],
		["together", "layer-group"]
	])}
            ${z("loop", "repeat", F("dialog.musicLoop"), `<span>${I(e.loop ? "repeat" : "once")}</span>`, `aria-pressed="${!!e.loop}"`)}
            ${Lr("channel", a, [
		["auto", "link"],
		["music", "music"],
		["environment", "leaf"],
		["interface", "desktop"]
	])}
        </div>
        <div class="vn-lane-flow">
            <div class="vn-clips">${n.map((t, n) => Ir(t, e.clipVolumes?.[n])).join("")}</div>
            ${z("insert", "plus", I("pick"))}
            ${z("file", "folder-open", L("file"))}
        </div>
        <div class="vn-lane-time">
            <label>${R("stopwatch")}${I("delay")}${c("delay", e.delay)}${I("sec")}</label>
            <div class="vn-interval" title="${I("gapOff")}">${z("randomGap", "dice", L(e.gapMax ? "fixed" : "range"), "", `aria-pressed="${!!e.gapMax}"`)}
                ${I("gap")}${c("min", e.gap)}<span>–</span>${c("max", e.gapMax ?? e.gap)}${I("sec")}</div>
            <label title="${L("duck")}">${R("volume-low")}${I("duck")}${l("duck", e.duck ?? 0, L("duck"))}</label>
        </div>
    </article>`;
}
function V(e) {
	let { uuid: t, cueUuid: n, channel: r, mode: i, volume: a, loop: o, muted: s } = e.dataset, c = Array.from(e.querySelectorAll("[data-source]"), (e) => e.dataset.source), l = Array.from(e.querySelectorAll("[data-field=clipVolume]"), Fr), u = (t) => Math.min(86400, Math.max(0, Number(e.querySelector("[data-field=\"" + t + "\"]").value))), d = e.querySelector(".vn-music-name")?.value.trim(), f = e.dataset.random === "true", p = u("min"), m = u("max"), h = f ? Math.min(p, m) : p;
	return {
		uuid: t ?? n,
		loop: o === "true",
		...d ? { label: d } : {},
		...a ? { volume: Number(a) } : {},
		...s === "true" ? { muted: !0 } : {},
		...l.some((e) => e !== 100) ? { clipVolumes: l } : {},
		...c.length > 1 || c[0] !== (t ?? n) ? { sources: c } : {},
		...i === "sequence" ? {} : { mode: i },
		...r === "auto" ? {} : { channel: r },
		...h ? { gap: h } : {},
		...f ? { gapMax: Math.max(p, m) } : {},
		...u("delay") ? { delay: u("delay") } : {},
		...u("duck") ? { duck: u("duck") } : {}
	};
}
function H(e) {
	let t = e.querySelector(".vn-music-name,.vn-cue-label-input"), n = e.querySelectorAll("[data-source]");
	t.placeholder = $t(n[0].dataset.source), t.title = I("name") + " · " + (t.value || t.placeholder);
	let r = n.length, i = r > 1 && e.dataset.mode === "sequence";
	n.forEach((e, t) => {
		i ? e.dataset.position !== String(t + 1) && (e.dataset.position = String(t + 1)) : e.removeAttribute("data-position");
	});
	let a = e.dataset.loop !== "true" && (r === 1 || e.dataset.mode !== "sequence");
	if (e.classList.toggle("no-interval", a), e.querySelectorAll(".vn-interval :is(button,input)").forEach((e) => {
		e.disabled = a;
	}), !e.dataset.volume) {
		let t = y(on(V(e))), n = e.querySelector("[data-field=volume]");
		n.value = String(t), n.nextElementSibling.textContent = t + "%";
	}
	let o = e.querySelector(".vn-lane-status");
	e.classList.contains("is-playing") || (o.textContent = e.dataset.muted === "true" ? I("muted") : ""), e.dataset.count = String(r);
}
function zr(e, t) {
	e.classList.toggle("is-folded", t);
	let n = e.querySelector("[data-mix=fold]");
	if (B(n, I(t ? "unfold" : "fold")), n.setAttribute("aria-expanded", String(!t)), t) {
		e.querySelector(".vn-lane-count b").textContent = e.dataset.count, e.querySelector(".vn-lane-warning").hidden = !e.querySelector(".vn-clip.is-missing");
		let t = e.querySelector(".vn-lane-info");
		t.title = t.textContent = ht(V(e));
	}
}
function Br(e, t) {
	let { mix: n, value: r } = t.dataset;
	if (n === "channel" || n === "mode") e.dataset[n] = r, t.parentElement.querySelectorAll("button").forEach((e) => e.setAttribute("aria-pressed", String(e === t)));
	else if (n === "loop" || n === "mute" || n === "randomGap") {
		let r = n === "mute" ? "muted" : n === "loop" ? "loop" : "random", i = e.dataset[r] !== "true";
		if (e.dataset[r] = String(i), t.setAttribute("aria-pressed", String(i)), r === "muted" && (t.innerHTML = R(i ? "volume-xmark" : "volume-high"), B(t, I(i ? "unmute" : "mute"))), r === "loop" && (t.querySelector("span").textContent = I(i ? "repeat" : "once")), r === "random" && B(t, L(i ? "fixed" : "range")), r === "random" && i) {
			let t = e.querySelector("[data-field=max]"), n = e.querySelector("[data-field=min]").valueAsNumber || 0;
			t.valueAsNumber > n || (t.valueAsNumber = Math.min(86400, n + 5));
		}
	} else if (n === "remove") {
		let e = t.closest("[data-source]");
		e.parentElement.childElementCount > 1 && e.remove();
	} else n === "delete" && e.remove();
	e.isConnected && H(e);
}
function Vr(e, t) {
	e.nextElementSibling.textContent = e.value + "%", e.dataset.field === "volume" && (t.dataset.volume = String(Ne(e.valueAsNumber)));
}
function Hr(e) {
	e.addEventListener("pointerdown", (e) => {
		let t = e.target;
		if (!(t instanceof HTMLInputElement) || t.type !== "range" || t.disabled || e.pointerType !== "mouse" || e.button !== 0) return;
		e.preventDefault(), e.stopPropagation(), t.focus({ preventScroll: !0 }), t.setPointerCapture(e.pointerId);
		let { left: n, width: r } = t.getBoundingClientRect(), i = 6 * r / t.offsetWidth, a = r - 2 * i, o = t.value, s = e.clientX - n - i - a * t.valueAsNumber / 100, c = Math.abs(s) <= i ? s : 0, l = new AbortController(), u = {
			capture: !0,
			signal: l.signal
		}, d = () => {
			l.abort(), t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), t.value !== o && t.dispatchEvent(new Event("change", { bubbles: !0 }));
		}, f = (r) => {
			if (r.pointerId !== e.pointerId) return;
			if (!(r.buttons & 1)) return d();
			let o = t.value;
			t.value = String(Math.round(100 * (r.clientX - n - i - c) / a)), t.value !== o && t.dispatchEvent(new Event("input", { bubbles: !0 }));
		}, p = (t) => {
			t.pointerId === e.pointerId && d();
		};
		window.addEventListener("pointermove", f, u), window.addEventListener("pointerup", p, u), window.addEventListener("pointercancel", p, u), t.addEventListener("lostpointercapture", p, u), window.addEventListener("blur", d, { signal: l.signal }), f(e);
	});
}
function Ur(e) {
	e.addEventListener("pointerdown", (e) => {
		let t = e.target;
		if (t.type !== "number" || e.button !== 0) return;
		let n = t.closest(".vn-clip");
		n && (n.draggable = !1);
		let r = t.valueAsNumber || 0, i = !1, a = (a) => {
			let o = a.clientX - e.clientX;
			if (!i && Math.abs(o) < 4) return;
			i = !0;
			let s = Math.round(o / 5);
			t.value = String(Math.max(0, Math.min(Number(t.max), n ? r + Math.round(o / 2) : (Math.round(r * 10) + s * (a.shiftKey ? 1 : 10)) / 10))), t.dispatchEvent(new Event("input", { bubbles: !0 }));
		};
		t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", a), t.addEventListener("lostpointercapture", () => {
			n && (n.draggable = !0), t.removeEventListener("pointermove", a), i && t.dispatchEvent(new Event("change", { bubbles: !0 }));
		}, { once: !0 });
	});
}
// scripts/visual-dialog/dialog/vn-mix-history.ts
var Wr = class {
	states = [];
	cursor = 0;
	undo;
	redo;
	read;
	restore;
	constructor(e, t, n) {
		this.read = t, this.restore = n, this.undo = e.querySelector("[data-mix=undo]"), this.redo = e.querySelector("[data-mix=redo]"), this.reset(), this.undo.addEventListener("click", () => this.go(-1)), this.redo.addEventListener("click", () => this.go(1)), e.addEventListener("keydown", (e) => {
			!e.ctrlKey && !e.metaKey || e.target.matches("input:not([type=range])") || e.code !== "KeyZ" && e.code !== "KeyY" || (e.preventDefault(), e.stopPropagation(), this.go(e.shiftKey || e.code === "KeyY" ? 1 : -1));
		});
	}
	sync() {
		this.undo.disabled = this.cursor === 0, this.redo.disabled = this.cursor + 1 >= this.states.length;
	}
	reset() {
		this.states = [this.read()], this.cursor = 0, this.sync();
	}
	save() {
		let e = this.read();
		JSON.stringify(this.states[this.cursor]) !== JSON.stringify(e) && (this.states.splice(this.cursor + 1, 1e400, e), this.states.length > 50 && this.states.shift(), this.cursor = this.states.length - 1, this.sync());
	}
	go(e) {
		let t = this.cursor + e;
		this.states[t] && (this.cursor = t, this.restore(this.states[t]), this.sync());
	}
}, Gr = class {
	active = /* @__PURE__ */ new Map();
	batching = !1;
	previous = /* @__PURE__ */ new WeakMap();
	timer;
	panel;
	constructor(e) {
		this.panel = e;
	}
	refresh() {
		if (this.batching) return;
		let e = Math.max(0, ...Array.from(this.active.values(), (e) => e.duck));
		for (let [t, n] of this.active) t.matches(".vn-music-selected") && n.setVolume(n.level, n.duck ? 1 : 1 - e / 100);
		let t = this.panel.querySelector("[data-mix=listen]"), n = !!this.active.size;
		t.classList.toggle("is-playing", n) && !this.timer && (this.timer = window.setInterval(() => this.progress(), 120)), n || (clearInterval(this.timer), this.timer = void 0), t.disabled = !n && !this.panel.querySelector(".vn-music-selected[data-muted=false]");
		let r = I(n ? "stop" : "local");
		t.title !== r && (t.innerHTML = R(n ? "stop" : "headphones") + I(n ? "stopOne" : "listen"), B(t, r));
	}
	progress() {
		if (!this.panel.isConnected || !this.panel.closest(".vn-tab-panel.active")) return this.stopAll();
		for (let [e, t] of this.active) {
			if (!e.isConnected) {
				this.stop(e);
				continue;
			}
			let n = e.querySelector(".vn-clips");
			if (!n) continue;
			let r = e.querySelector(".vn-lane-status"), i = t.waiting ? I("waiting") + " " + t.secondsLeft + I("sec") : t.loaded ? I("playing") : I("loading");
			if (r.textContent !== i && (r.textContent = i), e.classList.contains("is-folded")) continue;
			let a = new Map(Array.from(t.voices, (e) => [e.track.uuid, e]));
			n.querySelectorAll("[data-source]").forEach((e) => {
				let t = a.get(e.dataset.source), n = !!t?.loaded;
				if (n) {
					let n = t.duration ? Math.min(1, t.position / t.duration) : 0;
					e.style.setProperty("--played", n * 100 + "%");
				}
				n !== e.classList.contains("is-current") && (e.classList.toggle("is-current", n), e.title = e.querySelector("span").textContent + " · " + I(n ? "seek" : "shortcut"));
			});
		}
	}
	seek(e, t, n) {
		let r = this.active.get(e);
		if (!r) return;
		let i = Array.from(r.voices).find((e) => e.track.uuid === t.dataset.source);
		if (!i?.duration) return;
		let a = t.getBoundingClientRect();
		r.transport(i.duration * (n - a.left) / a.width, !1), this.progress();
	}
	stop(e) {
		let t = this.active.get(e);
		if (!t) return;
		this.active.delete(e), t.stop(), e.classList.remove("is-playing"), e.querySelectorAll(".is-current").forEach((e) => {
			e.classList.remove("is-current"), e.title = e.querySelector("span").textContent + " · " + I("move");
		});
		let n = e.querySelector("[data-mix=preview],[data-mix=sample]");
		n.innerHTML = R(t.failed ? "triangle-exclamation" : "play"), B(n, t.failed ? I("error") : n.dataset.hint), e.matches(".vn-lane") && (H(e), t.failed && (e.querySelector(".vn-lane-status").textContent = I("error"))), this.refresh();
	}
	batch(e) {
		this.batching = !0;
		try {
			e();
		} finally {
			this.batching = !1, this.refresh();
		}
	}
	stopAll() {
		this.batch(() => {
			for (let e of this.active.keys()) this.stop(e);
		});
	}
	listen() {
		if (this.active.size) return this.stopAll();
		this.batch(() => {
			for (let e of this.panel.querySelectorAll(".vn-music-selected[data-muted=false]")) this.toggle(e);
		});
	}
	sample(e, t) {
		let n = e.querySelector("[data-field=clipVolume]");
		return {
			uuid: e.dataset.source,
			loop: !1,
			channel: t.channel,
			volume: on(t),
			clipVolumes: [Fr(n)]
		};
	}
	toggle(e, t = e.dataset.source ? this.sample(e, V(e.closest(".vn-lane"))) : V(e)) {
		if (this.active.has(e)) return this.stop(e);
		let n = new ut(t, Bt(t, this.previous.get(e)), () => {
			n.current?.loaded && t.mode === "random" && this.previous.set(e, n.current.track.uuid), this.refresh();
		}, () => this.stop(e));
		this.active.set(e, n), e.classList.add("is-playing");
		let r = e.querySelector("[data-mix=preview],[data-mix=sample]");
		r.dataset.hint ??= r.title, B(r, I("stopOne")), r.innerHTML = R("stop"), n.start(), this.refresh();
	}
	edit(e, t = !1) {
		let n = V(e);
		for (let [t, r] of this.active) t.isConnected ? t.dataset.source && e.contains(t) && (r.track = this.sample(t, n), r.setVolume(on(n))) : this.stop(t);
		let r = this.active.get(e);
		r && (t ? (r.track = n, r.setVolume(on(n)), this.refresh()) : (this.stop(e), e.isConnected && !n.muted && this.toggle(e, n)));
	}
};
// scripts/visual-dialog/dialog/vn-sound-library.ts
function Kr() {
	return `<aside class="vn-sound-library">
        <header>${R("list-music")}<strong>${I("library")}</strong>${z("groups", "angles-up", I("collapseGroups"))}</header>
        <div class="vn-library-search">${R("magnifying-glass")}<input type="search" autocomplete="off" placeholder="${I("search")}" aria-label="${I("search")}">
            ${z("selectAll", "list-check", I("selectAll"))}</div>
        <div class="vn-library-bank"></div>
        <footer>
            <p class="vn-library-help">${I("libraryHelp")}</p>
            <div class="vn-library-info">${z("selectedOnly", "check-double", I("selectedOnly"), "<span></span>", "aria-pressed=\"false\"")}${z("clear", "xmark", I("clear"))}</div>
            <div class="vn-library-actions">
                ${z("music", "plus", I("layer"), I("layer"))}
                ${z("cue", "plus", I("cue"), I("cue"))}
                ${z("split", "bars-staggered", I("split"), I("split"))}
            </div>
        </footer>
    </aside>`;
}
var qr = class {
	bank;
	panel;
	picked = /* @__PURE__ */ new Set();
	items = /* @__PURE__ */ new Map();
	marked = /* @__PURE__ */ new Set();
	anchor;
	search;
	only = !1;
	collapsed = /* @__PURE__ */ new Set();
	constructor(e) {
		this.panel = e, this.bank = e.querySelector(".vn-library-bank"), this.search = e.querySelector("input[type=search]"), this.search.addEventListener("input", () => {
			this.only = !1, this.filter();
		}), e.querySelector("[data-mix=selectedOnly]").addEventListener("click", () => {
			this.only = !this.only, this.filter();
		}), e.querySelector("[data-mix=groups]").addEventListener("click", () => {
			let e = this.bank.querySelectorAll("details:not([hidden])"), t = !Array.from(e).some((e) => e.open);
			for (let n of e) n.open = t, !this.search.value && !this.only && (t ? this.collapsed.delete(n) : this.collapsed.add(n));
			this.updateGroups();
		}), this.bank.addEventListener("toggle", () => this.updateGroups(), !0), this.search.addEventListener("keydown", (e) => {
			if (e.key === "Enter") {
				e.preventDefault();
				let t = this.visible()[0];
				t && this.select(t, !1);
			}
		}), this.refresh();
	}
	updateGroups() {
		let e = this.bank.querySelector("details:not([hidden])[open]"), t = this.panel.querySelector("[data-mix=groups]"), n = I(e ? "collapseGroups" : "expandGroups");
		t.title !== n && (B(t, n), t.innerHTML = R(e ? "angles-up" : "angles-down"));
	}
	open() {
		if (this.bank.childElementCount) return;
		let e = [...game.playlists].filter((e) => e.sounds.size).sort((e, t) => e.name.localeCompare(t.name));
		this.bank.innerHTML = e.map((e) => `<details open>
            <summary>${R("angle-right")}<span>${m(e.name)}</span><small>${e.sounds.size}</small></summary>
            ${[...e.sounds].sort((e, t) => e.name.localeCompare(t.name)).map((e) => this.item(e.uuid, e.name)).join("")}
            </details>`).join("") + `<p hidden>${F("dialog.nothingFound")}</p>`;
		for (let e of this.bank.querySelectorAll("[data-library-id]")) this.items.set(e.dataset.libraryId, e);
		this.bank.addEventListener("click", (e) => {
			let t = e.target.closest("summary")?.parentElement;
			!t || this.only || this.search.value || (t.open ? this.collapsed.add(t) : this.collapsed.delete(t));
		}), this.filter();
	}
	item(e, t) {
		return `<div data-library-id="${m(e)}" draggable="true" title="${m(t)}">
            ${z("sample", "play", I("sample") + " · " + t)}
            <button type="button" data-mix="select" aria-pressed="false"><i class="far fa-square"></i><span>${m(t)}</span><small></small></button>
            <div class="vn-quick-add">${z("addLayer", "plus", I("addLayer"))}${z("addCue", "bolt", I("addCue"))}</div>
            </div>`;
	}
	filter() {
		let e = this.search.value.trim().toLowerCase(), t = this.panel.querySelector("[data-mix=selectedOnly]");
		B(t, I(this.only ? "showAll" : "selectedOnly")), t.setAttribute("aria-pressed", String(this.only));
		let n = !1;
		for (let t of this.bank.querySelectorAll("details")) {
			let r = t.querySelector("summary span").textContent.toLowerCase().includes(e), i = 0;
			for (let n of t.querySelectorAll("[data-library-id]")) n.hidden = this.only ? !this.picked.has(n.dataset.libraryId) : !r && !n.title.toLowerCase().includes(e), n.hidden || i++;
			t.hidden = !i, t.querySelector("summary small").textContent = String(i), t.open = this.only || !!e || !this.collapsed.has(t), i && (n = !0);
		}
		let r = this.bank.querySelector("p");
		r && (r.hidden = n, r.textContent = this.bank.querySelector("details") ? F("dialog.nothingFound") : I("emptyLibrary")), this.updateGroups();
	}
	visible() {
		return Array.from(this.bank.querySelectorAll("details[open] [data-library-id]:not([hidden])"));
	}
	select(e, t) {
		let n = t ? this.visible() : [], r = this.anchor ? n.indexOf(this.anchor) : -1, i = n.indexOf(e), a = e.dataset.libraryId;
		if (t && r >= 0) for (let e of n.slice(Math.min(r, i), Math.max(r, i) + 1)) this.picked.add(e.dataset.libraryId);
		else this.picked.has(a) ? this.picked.delete(a) : this.picked.add(a);
		this.anchor = e, this.refresh();
	}
	selectAll() {
		for (let e of this.visible()) this.picked.add(e.dataset.libraryId);
		this.refresh();
	}
	get ids() {
		return [...this.picked];
	}
	clear() {
		this.picked.clear(), this.anchor = void 0, this.refresh();
	}
	refresh() {
		let e = this.picked.size;
		this.panel.classList.toggle("has-selection", !!e), this.panel.querySelector(".vn-library-info span").textContent = I("selected") + " · " + e, this.panel.querySelector("[data-mix=split]").hidden = e < 2, this.only && (e || (this.only = !1), this.filter()), this.panel.querySelectorAll("[data-mix=insert]").forEach((t) => B(t, I(e ? "insert" : "pick")));
		let t = new Map(this.ids.map((e, t) => [e, t + 1]));
		for (let e of /* @__PURE__ */ new Set([...this.marked, ...this.picked])) {
			let n = this.items.get(e), r = n.querySelector("small"), i = t.get(e), a = i ? String(i) : "";
			r.textContent !== a && (r.textContent = a, n.querySelector("[data-mix=select]").setAttribute("aria-pressed", String(!!i)));
		}
		this.marked = new Set(this.picked);
	}
}, U = (e) => game.i18n.localize(e), Jr = /* @__PURE__ */ new WeakMap(), Yr = (e) => typeof e == "string" && !!(jt(e) || dt(e)), W = (e) => e.closest(".vn-lane");
function Xr(e) {
	let t = "player-queue.mixer-split", n = e.querySelector(".vn-racks"), r = n.querySelector(".vn-rack-divider"), i = _(t), a = 50, o = (e) => {
		a = Math.max(35, Math.min(65, Math.round(e))), n.style.setProperty("--vn-music-share", String(a / 100)), r.setAttribute("aria-valuenow", String(a)), r.setAttribute("aria-valuetext", `${I("layers")} ${a}%, ${I("cues")} ${100 - a}%`);
	};
	o(typeof i == "number" ? i : 50), r.addEventListener("pointerdown", (e) => {
		e.button === 0 && e.isPrimary && (r.setPointerCapture(e.pointerId), r.classList.add("is-resizing"));
	}), r.addEventListener("pointermove", (e) => {
		if (!r.hasPointerCapture(e.pointerId)) return;
		let t = n.getBoundingClientRect(), i = r.getBoundingClientRect().width;
		o(100 * (e.clientX - t.left - i / 2) / (t.width - i));
	}), r.addEventListener("lostpointercapture", () => {
		r.classList.remove("is-resizing"), Ve(t, a);
	}), r.addEventListener("dblclick", () => {
		o(50), Ve(t, a);
	}), r.addEventListener("keydown", (e) => {
		let n = e.shiftKey ? 5 : 1, r = {
			ArrowLeft: a - n,
			ArrowRight: a + n,
			Home: 35,
			End: 65,
			Enter: 50
		};
		Object.hasOwn(r, e.key) && (e.preventDefault(), e.stopPropagation(), o(r[e.key]), Ve(t, a));
	});
}
var Zr = class {
	applyState(e, t) {
		this.renderTracks(e, t);
		let n = e.querySelector(".vn-music-tab");
		n && Jr.get(n)?.();
	}
	renderTracks(e, t) {
		let n = e.querySelector("#vn-music-list");
		n && (n.innerHTML = D(t).map((e) => Rr(e, !1)).join(""));
		let r = e.querySelector("#vn-cue-list");
		r && (r.innerHTML = (t.soundCues ?? []).map((e) => Rr(e, !0)).join(""));
	}
	readState(e) {
		return {
			musicTracks: Array.from(e.querySelectorAll(".vn-music-selected"), V),
			soundCues: Array.from(e.querySelectorAll(".vn-cue-item"), (e) => {
				let { loop: t, ...n } = V(e);
				return {
					...n,
					...t ? { loop: t } : {},
					id: e.dataset.cueId || foundry.utils.randomID(),
					label: e.querySelector(".vn-cue-label-input").value.trim()
				};
			})
		};
	}
	_pickSound() {
		let e = [...game.playlists].filter((e) => e.sounds.size).sort((e, t) => e.name.localeCompare(t.name));
		if (!e.length) return ui.notifications.warn(U("vn.dialog.pickSoundNoPlaylists")), Promise.resolve(null);
		let t = e.reduce((e, t) => e + t.sounds.size, 0), n = e.map((e) => {
			let t = [...e.sounds].sort((e, t) => e.name.localeCompare(t.name));
			return `<section class="vn-pick-group" data-hay="${m(e.name.toLowerCase())}">
                <header class="vn-pick-group-hdr"><i class="fas fa-list-music"></i><span>${m(e.name)}</span><span class="vn-badge">${t.length}</span></header>
                ${t.map((e) => `<button type="button" class="vn-pick-item" title="${m(e.name)}" data-uuid="${m(e.uuid)}" data-hay="${m(e.name.toLowerCase())}"><i class="fas fa-music"></i><span>${m(e.name)}</span></button>`).join("")}
            </section>`;
		}).join(""), r = /* @__PURE__ */ new Set();
		return C({
			window: { title: U("vn.dialog.pickSoundTitle") },
			classes: ["vn-confirm-dialog", "vn-pick-dialog"],
			position: { width: 680 },
			content: `<div class="vn-pick-sound">
                <div class="vn-pick-search">
                    <i class="fas fa-magnifying-glass"></i>
                    <input type="text" class="vn-pick-search-input" placeholder="${U("vn.dialog.pickSoundSearch")}" autocomplete="off" spellcheck="false">
                    <span class="vn-pick-count">${t}</span>
                </div>
                <div class="vn-pick-list">${n}<div class="vn-pick-empty" hidden>${U("vn.dialog.nothingFound")}</div></div>
            </div>`,
			buttons: [{
				action: "select",
				label: U("vn.dialog.pickSoundConfirm"),
				icon: "fas fa-check",
				default: !1
			}, {
				action: "cancel",
				label: U("vn.dialog.btnCancel"),
				icon: "fas fa-times"
			}]
		}, {
			onSubmit: (e) => e === "select" ? [...r] : null,
			onRender: (e) => {
				let n = e.element, i = n.querySelector(".vn-pick-search-input"), a = n.querySelector(".vn-pick-list"), o = n.querySelector("button[data-action=\"select\"]"), s = n.querySelector(".vn-pick-count");
				o.disabled = !0;
				let c = (e, t = !1) => {
					if (!e) return;
					let n = e.dataset.uuid;
					t && r.has(n) ? r.delete(n) : r.add(n), e.classList.toggle("selected", r.has(n)), e.setAttribute("aria-pressed", String(r.has(n))), o.disabled = !r.size, s.textContent = U("vn.dialog.pickCount") + " " + r.size, e.scrollIntoView({ block: "nearest" });
				}, l = () => [...a.querySelectorAll(".vn-pick-item:not([hidden])")];
				i.addEventListener("input", () => {
					let e = i.value.trim().toLowerCase(), n = 0;
					a.querySelectorAll(".vn-pick-group").forEach((t) => {
						let r = !e || t.dataset.hay.includes(e), i = 0;
						t.querySelectorAll(".vn-pick-item").forEach((t) => {
							let n = r || t.dataset.hay.includes(e);
							t.hidden = !n, n && i++;
						}), t.hidden = !i, n += i;
					}), a.querySelector(".vn-pick-empty").hidden = n > 0, a.querySelector(".focused")?.classList.remove("focused"), s.textContent = r.size ? U("vn.dialog.pickCount") + " " + r.size : e ? `${n} / ${t}` : String(t);
				}), i.addEventListener("keydown", (e) => {
					if (e.key === "Enter") {
						e.preventDefault();
						let t = a.querySelector(".focused:not([hidden])");
						(t || !r.size) && c(t ?? l()[0]), r.size && o.click();
					} else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
						e.preventDefault();
						let t = l();
						if (!t.length) return;
						let n = t.indexOf(a.querySelector(".vn-pick-item.focused")), r = e.key === "ArrowDown" ? Math.min(n + 1, t.length - 1) : Math.max(n - 1, 0);
						a.querySelector(".focused")?.classList.remove("focused"), t[r].classList.add("focused"), t[r].scrollIntoView({ block: "nearest" });
					}
				}), a.addEventListener("click", (e) => {
					let t = e.target.closest(".vn-pick-item");
					a.querySelector(".focused")?.classList.remove("focused"), t && e.detail < 2 && c(t, !0);
				}), a.addEventListener("dblclick", (e) => {
					e.target.closest(".vn-pick-item") && o.click();
				}), i.focus();
			}
		});
	}
	generateTab(e, t = []) {
		function n(e, t) {
			let n = e ? "cue" : "music", r = I(e ? "cues" : "layers"), i = I(e ? "cue" : "layer");
			return `<section class="vn-rack" data-kind="${n}">
                <header id="vn-${n}-drop" data-drop="${n}">
                    ${R(e ? "bolt" : "layer-group")}<strong>${r}</strong>
                    <small class="vn-rack-count">${t.length}</small>
                    ${z(n, "plus", i, i)}${z("file", "folder-open", U("vn.mix.file"), I("file"))}
                </header>
                <div class="vn-rack-list" id="vn-${n}-list" data-drop="${n}">${t.map((t) => Rr(t, e)).join("")}</div>
                <button type="button" class="vn-rack-drop" data-drop="${n}" data-mix="${n}"><strong>${I(e ? "cuesEmpty" : "layersEmpty")}</strong><span>${R("plus-circle")} ${I("intro")}</span></button>
            </section>`;
		}
		return `<div class="vn-music-tab" tabindex="-1">
            ${Kr()}
            <div class="vn-console">
                <div class="vn-console-bar">
                    ${z("listen", "headphones", I("local"), I("listen"))}
                    <div class="vn-deck-tools">
                        ${z("undo", "rotate-left", I("undo") + " (Ctrl+Z)")}
                        ${z("redo", "rotate-right", I("redo") + " (Ctrl+Y)")}
                        ${z("overview", "table-list", I("overview"), "", "aria-pressed=\"false\"")}
                    </div>
                    ${z("jumpMusic", "layer-group", I("layers"), I("layers"))}
                    ${z("jumpCue", "bolt", I("cues"), I("cues"))}
                </div>
                <div class="vn-racks">
                    ${n(!1, e)}
                    <div class="vn-rack-divider" role="separator" aria-orientation="vertical" tabindex="0"
                        aria-controls="vn-music-list vn-cue-list" aria-valuemin="35" aria-valuemax="65"
                        aria-label="${m(I("resize"))}" title="${m(I("resize"))}"></div>
                    ${n(!0, t)}
                </div>
            </div>
        </div>`;
	}
	create(e, t, n, r = 100) {
		let i = t === "cue", a = e.querySelector(i ? "#vn-cue-list" : "#vn-music-list"), o = t !== "split" && n.length > 1, s = [], c = new Map(Array.from(a.children, (e) => [e.getAttribute("data-uuid"), e])), l;
		for (let e of o ? n.slice(0, 1) : n) {
			let t = !i && c.get(e);
			if (t && !o) {
				l = t;
				continue;
			}
			let u = {
				uuid: t ? "group:" + foundry.utils.randomID() : e,
				loop: !i,
				...r === 100 ? {} : { clipVolumes: [r] },
				...o ? { sources: n } : {},
				...i ? {
					id: foundry.utils.randomID(),
					label: $t(e)
				} : {}
			};
			a.insertAdjacentHTML("beforeend", Rr(u, i)), s.push(a.lastElementChild);
		}
		return !s.length && l && (l.scrollIntoView({ block: "nearest" }), l.querySelector(".vn-music-name")?.focus({ preventScroll: !0 }), ui.notifications.info(I("exists"))), s[0]?.scrollIntoView({ block: "nearest" }), s;
	}
	attachListeners(e) {
		let t = e?.querySelector(".vn-music-tab");
		if (!e || !t || Jr.has(t)) return;
		let n = new qr(t);
		Xr(t);
		let r = new Gr(t), i = t.querySelector("[data-mix=overview]"), a = () => {
			for (let e of t.querySelectorAll(".vn-rack")) {
				let n = e.querySelectorAll(".vn-lane").length;
				e.querySelector(".vn-rack-count").textContent = String(n);
				let r = e.dataset.kind === "cue" ? "jumpCue" : "jumpMusic";
				t.querySelector("[data-mix=" + r + "]").dataset.count = String(n);
			}
			i.disabled = !t.querySelector(".vn-lane");
			let e = !!t.querySelector(".vn-lane") && !t.querySelector(".vn-lane:not(.is-folded)");
			i.setAttribute("aria-pressed", String(e)), B(i, I(e ? "expand" : "overview")), r.refresh();
		}, o = (e) => {
			r.stopAll(), t.querySelectorAll(".vn-lane").forEach((t) => {
				H(t), zr(t, e?.has(t.dataset.uuid ?? t.dataset.cueId) ?? !0);
			}), a();
		}, s = new Wr(t, () => this.readState(t), (e) => {
			let n = [...t.querySelectorAll(".vn-racks,.vn-rack-list")].map((e) => ({
				el: e,
				top: e.scrollTop
			})), r = new Set(Array.from(t.querySelectorAll(".vn-lane.is-folded"), (e) => e.dataset.uuid ?? e.dataset.cueId));
			this.renderTracks(t, e), o(r);
			for (let { el: e, top: t } of n) e.scrollTop = t;
		}), c = () => {
			s.save(), a(), document.activeElement === document.body && t.closest(".vn-tab-panel.active") && t.focus({ preventScroll: !0 });
		};
		Jr.set(t, () => {
			o(), s.reset();
		}), o(), Ur(t), Hr(t), e.querySelectorAll(".vn-tab-btn").forEach((e) => e.addEventListener("click", () => {
			e.dataset.tab === "music" ? n.open() : r.stopAll();
		})), t.closest(".vn-tab-panel.active") && n.open();
		let l = (e, n, i = null) => {
			let a = t.querySelector("#vn-" + n + "-list");
			if (e.parentElement === a) {
				a.insertBefore(e, i), c();
				return;
			}
			let o = n === "cue", s = V(e);
			o ? (s.id = foundry.utils.randomID(), s.label ||= $t(s.sources?.[0] ?? s.uuid)) : (s.label = e.querySelector(".vn-cue-label-input").value.trim(), Array.from(a.children).some((e) => e.getAttribute("data-uuid") === s.uuid) && (s.sources ??= [s.uuid], s.uuid = "group:" + foundry.utils.randomID())), r.stop(e);
			let l = Rr(s, o);
			i ? i.insertAdjacentHTML("beforebegin", l) : a.insertAdjacentHTML("beforeend", l), e.remove();
			let u = i ? i.previousElementSibling : a.lastElementChild;
			H(u), zr(u, e.classList.contains("is-folded")), u.scrollIntoView({ block: "nearest" }), c();
		}, u = (e, i, a, o, s = 100) => {
			let l = [...new Set(i.filter(Yr))];
			if (l.length) {
				if (a) {
					let e = a.querySelector(".vn-clips"), t = new Set(Array.from(e.children, (e) => e.getAttribute("data-source"))), n = l.filter((e) => !t.has(e));
					if (!n.length) return ui.notifications.info(I("already"));
					if (t.size + n.length > 128) return ui.notifications.warn(I("limit"));
					let i = n.map((e) => Ir(e, s)).join("");
					o ? o.insertAdjacentHTML("beforebegin", i) : e.insertAdjacentHTML("beforeend", i), H(a), zr(a, !1), o || (e.scrollTop = e.scrollHeight), r.edit(a);
				} else if (e !== "split" && l.length > 128) return ui.notifications.warn(I("limit"));
				else {
					let n = this.create(t, e, l, s);
					if (!n.length) return;
					for (let t of n) H(t), e === "split" && zr(t, !0);
				}
				c(), n.clear();
			}
		};
		t.addEventListener("input", (e) => {
			let t = e.target, n = W(t);
			n && t.dataset.field === "clipVolume" ? (t.classList.toggle("is-adjusted", Fr(t) !== 100), r.edit(n, !0)) : n && t.type === "range" && (Vr(t, n), r.edit(n, !0));
		}), t.addEventListener("change", (e) => {
			let t = e.target, n = W(t);
			if (n) {
				if (t.dataset.field === "clipVolume") t.value = String(Fr(t));
				else if (t.type === "number") {
					t.value = String(Math.max(0, Math.min(86400, Number(t.value))));
					let e = n.querySelector("[data-field=min]"), i = n.querySelector("[data-field=max]");
					n.dataset.random === "true" && e.valueAsNumber > i.valueAsNumber && (t === e ? i.value = e.value : e.value = i.value), r.edit(n);
				}
				t.type === "text" && H(n), c();
			}
		}), t.addEventListener("keydown", (e) => {
			let t = e.target;
			if (t.dataset.mix === "grip" && ["Enter", " "].includes(e.key)) {
				e.preventDefault(), W(t).querySelector("[data-mix=convert]").click();
				return;
			}
			if (t.dataset.mix === "grip" && ["ArrowUp", "ArrowDown"].includes(e.key)) {
				e.preventDefault();
				let n = W(t);
				e.key === "ArrowUp" ? n.previousElementSibling?.before(n) : n.nextElementSibling?.after(n), t.focus(), c();
				return;
			}
			if (t.matches("input:not([type=search])") && e.key === "Enter" && (e.preventDefault(), t.blur()), !t.matches("[data-source]") || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
			e.preventDefault(), e.key === "ArrowLeft" ? t.previousElementSibling?.before(t) : t.nextElementSibling?.after(t), t.focus();
			let n = W(t);
			H(n), r.edit(n), c();
		}), t.addEventListener("click", async (e) => {
			let o = e.target.closest("[data-mix]");
			if (!o) {
				let t = e.target.closest(".vn-clip.is-current");
				t && !e.target.closest(".vn-clip-level") && r.seek(W(t), t, e.clientX);
				return;
			}
			let s = o.dataset.mix, d = W(o), f = o.closest("[data-library-id],[data-source]");
			if (![
				"undo",
				"redo",
				"groups",
				"selectedOnly"
			].includes(s)) {
				if (s === "overview" || d && s === "fold") {
					if (d) zr(d, !d.classList.contains("is-folded"));
					else {
						let e = i.getAttribute("aria-pressed") !== "true";
						t.querySelectorAll(".vn-lane").forEach((t) => zr(t, e));
					}
					a();
				} else {
					if ((s === "convert" || s === "grip") && d) return l(d, d.matches(".vn-cue-item") ? "music" : "cue");
					if (s === "listen") return r.listen();
					if (s === "preview" && d) return r.toggle(d);
					if (s === "sample" && f && d) return r.toggle(f);
					if (s === "sample" && f) return r.toggle(f, {
						uuid: f.dataset.libraryId ?? f.dataset.source,
						loop: !1
					});
					if (f?.dataset.libraryId && (s === "addLayer" || s === "addCue")) return this.create(t, s === "addLayer" ? "music" : "cue", [f.dataset.libraryId]).forEach(H), c();
					if (s === "select" && f) return n.select(f, e.shiftKey);
					if (s === "clear") return n.clear();
					if (s === "selectAll") return n.selectAll();
					if (s === "jumpMusic" || s === "jumpCue") t.querySelector(s === "jumpMusic" ? "#vn-music-drop" : "#vn-cue-drop").scrollIntoView({ block: "start" });
					else if (s === "file") {
						let e = S(), t = o.closest("[data-kind]")?.dataset.kind ?? "music";
						new e({
							type: "audio",
							callback: (e) => {
								jt("file:" + e) ? u(t, ["file:" + e], d) : ui.notifications.warn(U("vn.sounds.trackNotFound"));
							}
						}).render(!0);
					} else if ([
						"music",
						"cue",
						"split",
						"insert"
					].includes(s)) {
						let e = n.ids.length ? n.ids : await this._pickSound();
						e?.length && u(s, e, d);
					} else if (d) {
						if (o.dataset.value && o.getAttribute("aria-pressed") === "true") return;
						s === "delete" && r.stop(d), Br(d, o), d.isConnected && r.edit(d), c();
					}
				}
			}
		});
		let d = null, f = () => t.querySelectorAll(".is-drop,.is-before,.is-after,.is-above,.is-below").forEach((e) => e.classList.remove("is-drop", "is-before", "is-after", "is-above", "is-below"));
		t.addEventListener("dragstart", (e) => {
			d = e.target.closest("[data-source],[data-library-id],[data-mix=grip]"), d && e.dataTransfer && (t.classList.add("dragging"), d.dataset.mix === "grip" ? (e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("text/plain", JSON.stringify({ type: "VNMusicLane" }))) : (e.dataTransfer.effectAllowed = "copyMove", e.dataTransfer.setData("text/plain", JSON.stringify({
				type: "PlaylistSound",
				uuid: d.dataset.source ?? d.dataset.libraryId
			}))));
		}), t.addEventListener("dragend", () => {
			d = null, t.classList.remove("dragging"), f();
		}), t.addEventListener("dragleave", (e) => {
			t.contains(e.relatedTarget) || f();
		});
		let p = (e) => {
			f();
			let i = e.target, a = i.closest(".vn-lane,[data-drop]");
			if (!a || !e.dataTransfer) return;
			e.preventDefault(), e.stopPropagation(), e.type === "drop" && t.classList.remove("dragging");
			let o = W(a);
			if (d?.dataset.mix === "grip") {
				let t = a.closest("[data-kind]").dataset.kind, n = a.getBoundingClientRect(), r = e.clientY > n.top + n.height / 2;
				e.type === "dragover" ? (e.dataTransfer.dropEffect = "move", a.classList.add(o ? r ? "is-below" : "is-above" : "is-drop")) : (l(W(d), t, o && r ? o.nextElementSibling : o), d = null);
				return;
			}
			let s = i.closest("[data-source]"), p = s?.getBoundingClientRect(), m = p && e.clientX > p.left + p.width / 2, h = m ? s?.nextElementSibling : s, g = d && o && W(d) === o;
			if (e.type === "dragover") {
				e.dataTransfer.dropEffect = g ? "move" : "copy", a.classList.add("is-drop"), s?.classList.add(m ? "is-after" : "is-before");
				return;
			}
			if (d && g) {
				if (s === d || h === d) return;
				o.querySelector(".vn-clips").insertBefore(d, h ?? null), H(o), r.edit(o), c();
				return;
			}
			let _;
			try {
				_ = JSON.parse(e.dataTransfer.getData("text/plain"));
			} catch {
				return;
			}
			if (_?.type !== "PlaylistSound" || typeof _.uuid != "string") return;
			let v = d?.dataset.libraryId && n.ids.includes(_.uuid) ? n.ids : [_.uuid], y = d?.querySelector("[data-field=clipVolume]");
			u(a.dataset.drop ?? "music", v, o, h, y ? Fr(y) : 100);
		};
		t.addEventListener("dragover", p), t.addEventListener("drop", p);
	}
}, G = m, K = (e) => game.i18n.localize(e), Qr = class e {
	static pick({ title: e, linked: t = [] }) {
		return this._prompt(e, t, !1, (e) => this._collect(e));
	}
	static pickForCreation() {
		return this._prompt(K("vn.scenePicker.createTitle"), [], !0, (e) => {
			let t = [...e.querySelectorAll(".vn-scpick-cb:checked")], n = t.flatMap((e) => game.scenes.get(e.value) ?? []);
			if (!n.length || n.length !== t.length) return ui.notifications.warn(K("vn.scenePicker.chooseScenes")), null;
			let r = e.querySelector(".vn-scpick-mode").value, i = e.querySelector(".vn-scpick-name-input");
			return {
				scenes: n,
				mode: r,
				name: i.value.trim() || i.placeholder || n[0].name
			};
		});
	}
	static _prompt(t, n, r, i) {
		let a = new Set(game.scenes.map((e) => e.id)), o = n.filter((e) => !e.id || !a.has(e.id)), s = new Set(n.map((e) => e.id).filter(Boolean)), c = e._tree(game.folders.filter((e) => e.type === "Scene"), game.scenes.contents, "a");
		return C({
			window: {
				title: t,
				icon: "fas fa-map-location-dot",
				resizable: !0
			},
			classes: ["vn-confirm-dialog", "vn-scpick-dialog"],
			position: {
				width: 460,
				height: r ? 660 : 580
			},
			content: `<div class="vn-scpick">
                ${r ? `<div class="vn-scpick-options">
                    <select class="vn-scpick-mode" aria-label="${G(t)}">
                        <option value="separate">${K("vn.scenePicker.separate")}</option>
                        <option value="sequence">${K("vn.scenePicker.sequence")}</option>
                        <option value="both">${K("vn.scenePicker.both")}</option>
                    </select>
                    <input type="text" class="vn-scpick-name-input" hidden aria-label="${G(K("vn.sequence.namePlaceholder"))}" autocomplete="off">
                    <small class="vn-scpick-help"></small>
                </div>` : ""}
                <label class="vn-scpick-search">
                    <i class="fas fa-magnifying-glass"></i>
                    <input type="text" class="vn-scpick-q" autocomplete="off" spellcheck="false" placeholder="${G(K("vn.scenePicker.search"))}">
                </label>
                <div class="vn-scpick-bar">
                    <span class="vn-scpick-count"></span>
                    <button type="button" class="vn-btn vn-btn-xs vn-scpick-current"${canvas?.scene ? "" : " disabled"} title="${G(K("vn.scenePicker.currentTitle"))}"><i class="fas fa-map-pin"></i> ${K("vn.scenePicker.current")}</button>
                    <button type="button" class="vn-btn vn-btn-xs vn-scpick-clear">${K("vn.scenePicker.clear")}</button>
                </div>
                <div class="vn-scpick-tree">
                    ${e._nodeHtml(c, s)}
                    ${e._missingHtml(o)}
                    <div class="vn-empty-hint vn-scpick-nothing" hidden>${K("vn.scenePicker.nothing")}</div>
                </div>
            </div>`,
			buttons: [{
				action: "save",
				label: K(r ? "vn.scenePicker.create" : "vn.scenePicker.save"),
				icon: "fas fa-check",
				default: !0,
				callback: (e, t, n) => i(n.element)
			}, {
				action: "cancel",
				label: K("vn.dialog.btnCancel"),
				icon: "fas fa-times"
			}]
		}, {
			onSubmit: (e) => e && typeof e == "object" ? e : null,
			onRender: (t) => e._attach(t.element)
		});
	}
	static _tree(t, n, r, i = null) {
		let a = (e, t) => r === "a" ? String(e.name).localeCompare(String(t.name)) : (e.sort ?? 0) - (t.sort ?? 0) || String(e.name).localeCompare(String(t.name));
		return {
			folders: t.filter((e) => (e.folder?.id ?? null) === i).sort(a).map((r) => ({
				folder: r,
				...e._tree(t, n, r.sorting === "m" ? "m" : "a", r.id)
			})),
			scenes: n.filter((e) => (e.folder?.id ?? null) === i).sort(a)
		};
	}
	static _countScenes(t) {
		return t.scenes.length + t.folders.reduce((t, n) => t + e._countScenes(n), 0);
	}
	static _sceneHtml(e, t) {
		let n = canvas?.scene?.id === e.id;
		return `<label class="vn-scpick-scene" data-name="${G(e.name.toLowerCase())}">
            <input type="checkbox" class="vn-scpick-cb" value="${G(e.id)}" data-name="${G(e.name)}"${t.has(e.id) ? " checked" : ""}>
            <i class="fas fa-map"></i>
            <span class="vn-scpick-name" title="${G(e.name)}">${G(e.name)}</span>
            ${n ? `<span class="vn-scpick-here" title="${G(K("vn.scenePicker.currentTitle"))}"><i class="fas fa-map-pin"></i></span>` : ""}
        </label>`;
	}
	static _nodeHtml(t, n) {
		let r = ({ color: e }) => typeof e == "object" ? e?.css ?? e : e;
		return t.folders.filter((t) => e._countScenes(t)).map((t) => `<details class="vn-scpick-folder" open${t.folder.color ? ` style="--vn-folder-color:${G(String(r(t.folder)))}"` : ""}>
            <summary>
                <input type="checkbox" class="vn-scpick-fcb" title="${G(K("vn.scenePicker.folderTitle"))}">
                <i class="fas fa-folder-open"></i>
                <span class="vn-scpick-name" title="${G(t.folder.name)}">${G(t.folder.name)}</span>
                <span class="vn-badge">${e._countScenes(t)}</span>
            </summary>
            <div class="vn-scpick-children">${e._nodeHtml(t, n)}</div>
        </details>`).join("") + t.scenes.map((t) => e._sceneHtml(t, n)).join("");
	}
	static _missingHtml(e) {
		return e.length ? `<div class="vn-scpick-missing">
            <div class="vn-scpick-missing-hdr"><i class="fas fa-triangle-exclamation"></i> ${K("vn.scenePicker.missing")}</div>
            ${e.map((e) => `<label class="vn-scpick-scene" data-name="${G(String(e.name ?? "").toLowerCase())}">
                <input type="checkbox" class="vn-scpick-cb vn-scpick-cb--missing" value="" data-id="${G(e.id ?? "")}" data-name="${G(e.name ?? "")}" checked>
                <i class="fas fa-ghost"></i>
                <span class="vn-scpick-name" title="${G(e.id ?? "")}">${G(e.name || e.id)}</span>
            </label>`).join("")}
        </div>` : "";
	}
	static _attach(e) {
		let t = e.querySelector(".vn-scpick-q"), n = () => [...e.querySelectorAll(".vn-scpick-cb")], r = (t = e) => [...t.querySelectorAll(".vn-scpick-scene:not([hidden]) .vn-scpick-cb")], i = () => {
			for (let t of e.querySelectorAll(".vn-scpick-fcb")) {
				let e = r(t.closest("details")), n = e.filter((e) => e.checked).length;
				t.checked = e.length > 0 && n === e.length, t.indeterminate = n > 0 && n < e.length;
			}
			let t = n().filter((e) => e.checked);
			e.querySelector(".vn-scpick-count").textContent = game.i18n.format("vn.scenePicker.count", { count: t.length });
			let i = e.querySelector(".vn-scpick-mode");
			if (!i) return;
			let a = e.querySelector("button[data-action=\"save\"]");
			a && (a.disabled = !t.length);
			let o = e.querySelector(".vn-scpick-name-input");
			o.hidden = i.value === "separate";
			let s = [...e.querySelectorAll(".vn-scpick-folder")].reverse().find((e) => t.length && t.every((t) => e.contains(t)))?.querySelector("summary .vn-scpick-name")?.textContent;
			o.placeholder = t.length > 1 && s || t[0]?.dataset.name || K("vn.sequence.namePlaceholder"), e.querySelector(".vn-scpick-help").textContent = K(o.hidden ? "vn.scenePicker.linkHint" : "vn.scenePicker.orderHint");
		};
		t.addEventListener("input", () => {
			let n = t.value.trim().toLowerCase();
			for (let t of e.querySelectorAll(".vn-scpick-scene")) t.hidden = !!n && !t.dataset.name.includes(n);
			let r = [...e.querySelectorAll(".vn-scpick-folder")];
			for (let e of r) {
				let t = !!e.querySelector(".vn-scpick-scene:not([hidden])");
				e.hidden = !t, n && t && (e.open = !0);
			}
			let a = e.querySelector(".vn-scpick-missing");
			a && (a.hidden = !a.querySelector(".vn-scpick-scene:not([hidden])")), e.querySelector(".vn-scpick-nothing").hidden = !!e.querySelector(".vn-scpick-scene:not([hidden])"), i();
		}), e.addEventListener("keydown", (e) => {
			e.key === "Enter" && e.target === t && e.preventDefault();
		}), e.addEventListener("change", (e) => {
			let t = e.target;
			if (t.classList.contains("vn-scpick-fcb")) for (let e of r(t.closest("details"))) e.checked = t.checked;
			i();
		}), e.querySelector(".vn-scpick-clear").addEventListener("click", (e) => {
			e.preventDefault();
			for (let e of r()) e.checked = !1;
			i();
		}), e.querySelector(".vn-scpick-current").addEventListener("click", (e) => {
			e.preventDefault();
			let t = n().find((e) => e.value === canvas?.scene?.id);
			t && (t.checked = !0, t.closest(".vn-scpick-scene").scrollIntoView({ block: "nearest" }), i());
		}), i(), t.focus();
	}
	static _collect(e) {
		let t = [];
		for (let n of e.querySelectorAll(".vn-scpick-cb:checked")) t.push({
			id: n.classList.contains("vn-scpick-cb--missing") ? n.dataset.id || null : n.value,
			name: n.dataset.name
		});
		return t;
	}
};
// scripts/visual-dialog/presets/vn-effect-test-steps.ts
function $r(e, t, n) {
	return e.filter((e) => e !== "none").flatMap((e) => (n[e] ?? [{ id: "all" }]).map(({ id: n, label: r }) => ({
		id: n === "all" ? e : `${e}:${n}`,
		label: t[e],
		variant: r
	})));
}
function ei({ label: e, variant: t }, n) {
	let r = St(n(e)), i = t ? St(n(t)) : r;
	return r === i ? r : `${r} (${i})`;
}
function ti(e, t, n) {
	let r = [
		"particleEffectSettings",
		...ve,
		...Object.keys(Je)
	], i = {
		...Object.fromEntries(r.map((t) => [t, e[t]])),
		background: e.background === "none" ? null : e.background,
		portraitImages: e.portraitImages,
		portraitNames: e.portraitNames,
		portraitScale: e.portraitScale,
		flipped: e.flipped,
		backgroundOverlay: e.backgroundOverlay,
		vignette: e.vignette,
		groundFog: e.groundFog,
		frame: e.frame,
		particleEffect: "none",
		visualEffect: "none"
	}, a = Object.fromEntries(tt.map((t) => [t, e[t]])), o = {
		...i,
		...a,
		speakers: e.speakers,
		portraitScales: e.portraitScales,
		visibility: e.visibility
	}, s = $r(fe, oe, be).map((e) => ({
		...o,
		particleEffect: e.id,
		title: n("vn.sequence.testParticle", { effect: ei(e, t) })
	})), c = $r(It, Qe, Kt).map((e) => ({
		...o,
		visualEffect: e.id,
		title: n("vn.sequence.testVisual", { effect: ei(e, t) })
	})), l = tt.map((t, n) => {
		let r = e.speakers?.[We[n]];
		return e[t].includes(r) ? r : e[t][0];
	}), u = [...new Set(tt.flatMap((t) => e[t]))].filter((e) => !l.includes(e)), d = l.map((e) => e ?? u.shift()), f = d.filter((e) => !!e);
	if (!f.length) return [...s, ...c];
	let p = {
		...i,
		...Object.fromEntries(tt.map((e, t) => [e, d[t] ? [d[t]] : []])),
		speakers: Object.fromEntries(We.map((e, t) => [e, d[t] ?? null])),
		portraitScales: Object.fromEntries(f.map((e) => [e, Ht.MAX]))
	}, m = On.flatMap((e) => e.fx).filter((e) => e !== "none").flatMap((e) => (Dn[e] ?? [{ id: e }]).map(({ id: t, label: n }) => ({
		id: t,
		label: `vn.charFx.${e}`,
		variant: t === e ? void 0 : n
	}))), h = [];
	for (let e = 0; e < m.length; e += f.length) {
		let n = m.slice(e, e + f.length), r = f.map((e, t) => n[t] ?? m[t]);
		h.push({
			...p,
			charFx: Object.fromEntries(f.map((e, t) => [e, r[t].id])),
			title: r.map((e) => ei(e, t)).join(" / ")
		});
	}
	return [
		...s,
		...c,
		...h
	];
}
// scripts/visual-dialog/dialog/presets/vn-preset-card-html.ts
function ni(e, t = {}, n = {}, r = 4) {
	return e.length ? `<div class="vn-preset-card-pips">${e.slice(0, r).map((e) => {
		let r = m(c(e, t)), i = m(n[e] || "");
		return `<img class="vn-preset-card-pip" src="${r}" loading="lazy" decoding="async" alt="${i}" title="${i}" draggable="false">`;
	}).join("")}${e.length > r ? `<span class="vn-preset-card-pip vn-preset-card-pip--more">+${e.length - r}</span>` : ""}</div>` : "";
}
// scripts/visual-dialog/dialog/presets/vn-presets-view.ts
var q = m, ri = Qe, ii = yt, ai = oe, oi = Ee;
function si(e) {
	if (!e) return "";
	let t = new Date(e);
	return `${String(t.getDate()).padStart(2, "0")}.${String(t.getMonth() + 1).padStart(2, "0")}.${String(t.getFullYear()).slice(-2)} ${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
}
function ci(e, t, n, r) {
	if (e.querySelector("input")) return;
	let i = document.createElement("input");
	i.type = "text", i.value = t, i.className = `vn-${n}-rename-input`, e.replaceChildren(i), i.focus(), i.select();
	let a = !1, o = (n = !1) => {
		if (a) return;
		a = !0;
		let o = i.value.trim();
		n || !o || o === t ? e.textContent = t : r(o);
	};
	i.addEventListener("keydown", (e) => {
		(e.key === "Enter" || e.key === "Escape") && (e.preventDefault(), o(e.key === "Escape"));
	}), i.addEventListener("blur", () => o(), { once: !0 });
}
var li = class {
	state;
	constructor(e) {
		this.state = e;
	}
	listHTML(e) {
		return this.state.groupMode === "folders" ? this.folderHTML(e) : this.itemsHTML(e) || rr("vn.dialog.noSavedPresets");
	}
	refreshList(e, t) {
		let n = e.querySelector(".vn-preset-list");
		if (!n) return !1;
		let r = e.querySelector(".vn-preset-count");
		r && (r.dataset.total = String(t.length));
		let i = this.state.groupMode === "folders";
		if (n.classList.toggle("vn-preset-list--cards", this.state.viewMode === "cards"), n.classList.toggle("vn-preset-list--folder-mode", i), i) {
			let e = n.querySelector(".vn-folder-tree")?.scrollTop ?? 0, r = new Set([...n.querySelectorAll(".vn-tree-toggle[aria-expanded=false]")].map((e) => e.closest(".vn-tree-branch")?.dataset.folderId));
			n.innerHTML = this.listHTML(t);
			let i = n.querySelector(".vn-folder-tree");
			if (i) {
				for (let e of i.querySelectorAll(".vn-tree-branch")) r.has(e.dataset.folderId) && !e.querySelector(":scope > .vn-tree-children [aria-current=true]") && e.querySelector(".vn-tree-toggle")?.setAttribute("aria-expanded", "false");
				i.scrollTop = e;
			}
		} else n.innerHTML = this.listHTML(t);
		return !0;
	}
	render(e) {
		let t = canvas?.scene?.name ?? null, n = canvas?.scene?.id ?? null, r = !!n, i = this.state.groupMode === "folders";
		return `<div class="vn-presets-content">
            <div class="vn-presets-split">
                <div class="vn-presets-list-pane">
                    <div class="vn-preset-save-row" role="group" aria-label="${q(game.i18n.localize("vn.dialog.btnSavePreset"))}">
                        <input type="text" id="vn-preset-name" placeholder="${game.i18n.localize("vn.dialog.presetNamePlaceholder")}">
                        <button type="button" class="vn-btn vn-btn-xs vn-preset-scene-pin${r ? " active" : ""}" id="vn-preset-scene-pin"
                            title="${r ? game.i18n.format("vn.dialog.pinToScene", { sceneName: t }) : game.i18n.localize("vn.dialog.noActiveScenePin")}"
                            data-scene-name="${q(t || "")}"${r ? "" : " disabled"}>
                            <i class="fas fa-map-pin"></i>
                        </button>
                        <button type="button" class="vn-btn vn-btn-sm vn-btn-accent vn-preset-save-btn"><i class="fas fa-save"></i> ${game.i18n.localize("vn.dialog.btnSavePreset")}</button>
                        <button type="button" class="vn-btn vn-btn-sm vn-preset-new-seq-btn" title="${game.i18n.localize("vn.sequence.btnNewTitle")}"><i class="fas fa-film"></i> ${game.i18n.localize("vn.sequence.btnNew")}</button>
                        ${game.user.isGM ? `<button type="button" class="vn-btn vn-btn-sm vn-preset-from-scenes"><i class="fas fa-map"></i> ${q(game.i18n.localize("vn.scenePicker.fromScenes"))}</button>` : ""}
                        ${game.user.isGM ? `<button type="button" class="vn-btn vn-btn-sm vn-preset-effect-test-btn" title="${q(game.i18n.localize("vn.sequence.btnEffectTestTitle"))}"><i class="fas fa-flask"></i> ${q(game.i18n.localize("vn.sequence.btnEffectTest"))}</button>` : ""}
                    </div>
                    <div class="vn-preset-controls">
                        <div class="vn-presets-mode-toggle">
                            <button type="button" class="vn-btn vn-btn-xs vn-presets-groupmode-btn${i ? "" : " active"}" data-groupmode="scenes" title="${game.i18n.localize("vn.folders.modeScenes")}"><i class="fas fa-map-location-dot"></i><span class="vn-btn-label">${game.i18n.localize("vn.folders.modeScenes")}</span></button>
                            <button type="button" class="vn-btn vn-btn-xs vn-presets-groupmode-btn${i ? " active" : ""}" data-groupmode="folders" title="${game.i18n.localize("vn.folders.modeFolders")}"><i class="fas fa-folder"></i><span class="vn-btn-label">${game.i18n.localize("vn.folders.modeFolders")}</span></button>
                        </div>
                        ${nr("preset", "vn.dialog.searchPresetsPlaceholder", this.state.searchQuery)}
                        <div class="vn-preset-view-toggle">
                            <button type="button" class="vn-btn vn-btn-xs vn-preset-view-btn ${this.state.viewMode === "list" ? "active" : ""}" data-view="list" title="${game.i18n.localize("vn.dialog.viewList")}"><i class="fas fa-list"></i><span class="vn-btn-label">${game.i18n.localize("vn.dialog.viewList")}</span></button>
                            <button type="button" class="vn-btn vn-btn-xs vn-preset-view-btn ${this.state.viewMode === "cards" ? "active" : ""}" data-view="cards" title="${game.i18n.localize("vn.dialog.viewCards")}"><i class="fas fa-th-large"></i><span class="vn-btn-label">${game.i18n.localize("vn.dialog.viewCards")}</span></button>
                        </div>
                        <select class="vn-preset-sort" title="${game.i18n.localize("vn.dialog.sortingTitle")}">
                            <option value="newest"${this.state.sortMode === "newest" ? " selected" : ""}>${game.i18n.localize("vn.dialog.sortNewest")}</option>
                            <option value="oldest"${this.state.sortMode === "oldest" ? " selected" : ""}>${game.i18n.localize("vn.dialog.sortOldest")}</option>
                            <option value="az"${this.state.sortMode === "az" ? " selected" : ""}>${game.i18n.localize("vn.dialog.sortAZ")}</option>
                            <option value="za"${this.state.sortMode === "za" ? " selected" : ""}>${game.i18n.localize("vn.dialog.sortZA")}</option>
                        </select>
                        <button type="button" class="vn-btn vn-btn-sm vn-only-sequences" title="${game.i18n.localize("vn.sequence.onlySequences")}" aria-label="${game.i18n.localize("vn.sequence.onlySequences")}" aria-pressed="false"><i class="fas fa-film"></i></button>
                        <button type="button" class="vn-btn vn-btn-sm vn-preset-scene-filter${this.state.sceneFilter ? " active" : ""}" title="${game.i18n.format("vn.dialog.filterBySceneTitle", { sceneName: t || game.i18n.localize("vn.dialog.thisSceneDefault") })}" data-scene-id="${n || ""}">
                            <i class="fas fa-map"></i><span class="vn-preset-scene-filter-label">${game.i18n.localize("vn.dialog.thisScene")}</span>
                        </button>
                        <div class="vn-preset-tag-bar" hidden>
                            <button type="button" class="vn-btn vn-btn-xs vn-tag-picker-btn" title="${q(game.i18n.localize("vn.dialog.tagPickerTitle"))}">
                                <i class="fas fa-tags"></i><span class="vn-tag-picker-btn-label">${game.i18n.localize("vn.dialog.tagPickerBtn")}</span> <span class="vn-badge vn-tag-picker-count" hidden></span> <i class="fas fa-caret-down"></i>
                            </button>
                            <div class="vn-tag-bar-picked" hidden>
                                <div class="vn-tag-bar-active"></div>
                                <button type="button" class="vn-btn vn-btn-xs vn-tag-bar-clear" title="${q(game.i18n.localize("vn.dialog.tagClearTitle"))}" hidden><i class="fas fa-xmark"></i></button>
                            </div>
                            <div class="vn-tag-picker" hidden>
                                <div class="vn-tag-picker-head">
                                    <label class="vn-tag-picker-search">
                                        <i class="fas fa-magnifying-glass"></i>
                                        <input type="text" class="vn-tag-picker-input" placeholder="${q(game.i18n.localize("vn.dialog.tagPickerSearch"))}" autocomplete="off" spellcheck="false">
                                    </label>
                                    <div class="vn-tag-match" title="${q(game.i18n.localize("vn.dialog.tagMatchTitle"))}">
                                        <button type="button" class="vn-btn vn-btn-xs vn-tag-match-btn" data-match="all">${game.i18n.localize("vn.dialog.tagMatchAll")}</button>
                                        <button type="button" class="vn-btn vn-btn-xs vn-tag-match-btn" data-match="any">${game.i18n.localize("vn.dialog.tagMatchAny")}</button>
                                    </div>
                                </div>
                                <div class="vn-tag-picker-list"></div>
                                <div class="vn-tag-picker-foot">
                                    <span class="vn-tag-picker-total"></span>
                                    <button type="button" class="vn-btn vn-btn-xs vn-tag-picker-reset">${game.i18n.localize("vn.dialog.tagPickerReset")}</button>
                                </div>
                            </div>
                        </div>
                        <button type="button" class="vn-btn vn-btn-xs vn-organize" title="${game.i18n.localize("vn.dialog.organize")}"><i class="fas fa-list-check"></i></button>
                        <span class="vn-badge vn-preset-count" data-total="${e.length}" title="${game.i18n.localize("vn.dialog.savedPresetsHeader")}">${e.length}</span>
                        <details class="vn-menu vn-preset-menu">
                            <summary class="vn-btn vn-btn-xs" title="${game.i18n.localize("vn.dialog.presetsMenu")}"><i class="fas fa-ellipsis"></i></summary>
                            <div class="vn-menu-body">
                                <button type="button" class="vn-menu-item vn-preset-check-all"><i class="fas fa-clipboard-check"></i> ${game.i18n.localize("vn.resources.all")}</button>
                                <button type="button" class="vn-menu-item vn-preset-regen-all" title="${game.i18n.localize("vn.dialog.regenAllTitle")}"><i class="fas fa-camera"></i> ${game.i18n.localize("vn.dialog.btnRegenAll")}</button>
                                <button type="button" class="vn-menu-item vn-preset-thumb-folder" title="${q(k.thumbnailDir())}"><i class="fas fa-folder-tree"></i> ${game.i18n.localize("vn.dialog.thumbFolderBtn")}</button>
                                ${game.settings.get("player-queue", "thumbnailFolder") ? `<button type="button" class="vn-menu-item vn-preset-thumb-folder-reset"><i class="fas fa-rotate-left"></i> ${game.i18n.localize("vn.dialog.thumbFolderReset")}</button>` : ""}
                                <button type="button" class="vn-menu-item vn-menu-item--danger vn-preset-clear-all" title="${game.i18n.localize("vn.dialog.deleteAllPresetsTitle")}"><i class="fas fa-trash-can"></i> ${game.i18n.localize("vn.dialog.btnDeleteAll")}</button>
                            </div>
                        </details>
                    </div>
                    <div class="vn-preset-list${this.state.viewMode === "cards" ? " vn-preset-list--cards" : ""}${i ? " vn-preset-list--folder-mode" : ""}">${this.listHTML(e)}</div>
                </div>
                <div class="vn-preset-detail-panel" hidden></div>
            </div>
        </div>`;
	}
	_searchPath(e) {
		return !this._acrossFolders() || this.state.groupMode !== "folders" ? "" : `<small> · ${q(A.getPath(this._folderOf(e)).map((e) => e.name).join(" / ") || game.i18n.localize("vn.folders.breadcrumbRoot"))}</small>`;
	}
	_folderOf(e) {
		return e.folderId && A.get(e.folderId) ? e.folderId : null;
	}
	_sortPresets(e) {
		let t = [...e];
		switch (this.state.sortMode) {
			case "oldest": return t.sort((e, t) => (e.createdAt || e.savedAt || 0) - (t.createdAt || t.savedAt || 0));
			case "az": return t.sort((e, t) => (e.name || "").localeCompare(t.name || "", "ru"));
			case "za": return t.sort((e, t) => (t.name || "").localeCompare(e.name || "", "ru"));
			default: return t.sort((e, t) => (t.createdAt || t.savedAt || 0) - (e.createdAt || e.savedAt || 0));
		}
	}
	_sortSceneGroups(e) {
		let t = (e) => e.createdAt || e.savedAt || 0, n = (e) => Math.max(...e.presets.map(t)), r = (e) => Math.min(...e.presets.map(t)), i = (e, t) => e.key.localeCompare(t.key, "ru"), a = {
			az: i,
			za: (e, t) => i(t, e),
			oldest: (e, t) => r(e) - r(t),
			newest: (e, t) => n(t) - n(e)
		}[this.state.sortMode] ?? i;
		return [...e].sort((e, t) => Number(!e.key) - Number(!t.key) || a(e, t));
	}
	_acrossFolders() {
		let { searchQuery: e, tagFilters: t, sceneFilter: n } = this.state;
		return !!(e || t.size || n);
	}
	folderTree(e, t, n) {
		let r = game.i18n.localize("vn.folders.breadcrumbRoot"), i = q(game.i18n.localize("vn.folders.btnNewFolder")), a = (r, o, s) => {
			let c = q(r || ""), l = t.get(r) ?? [], u = n.get(r) ?? [], d = l.length + u.length;
			return `<div class="vn-tree-branch" data-folder-id="${c}" style="--depth:${Math.min(s, 8)}">
                <div class="vn-tree-row">
                    <button type="button" class="vn-btn vn-tree-toggle" aria-expanded="true" aria-label="${q(o)}" ${d ? "" : "disabled"}><i class="fas fa-chevron-down"></i></button>
                    <button type="button" class="vn-btn vn-folder-link" data-folder-id="${c}" draggable="${!!r}"
                        aria-current="${r === e}" title="${q(o)}">
                        <i class="fas ${r ? r === e ? "fa-folder-open" : "fa-folder" : "fa-folder-tree"}"></i>
                        <span>${q(o)}</span></button>
                    <button type="button" class="vn-btn vn-folder-new-btn" data-folder-id="${c}" title="${i} · ${q(o)}" aria-label="${i} · ${q(o)}"><i class="fas fa-folder-plus"></i></button>
                </div>
                <div class="vn-tree-children">
                    ${l.map((e) => a(e.id, e.name, s + 1)).join("")}
                    ${u.map((e) => `<button type="button" class="vn-btn vn-tree-preset" data-preset="${q(e.id)}" draggable="true" title="${q(e.name)}">
                        <i class="fas ${k.isSequence(e) ? "fa-film" : "fa-image"}"></i><span>${q(e.name)}</span></button>`).join("")}
                </div>
            </div>`;
		};
		return `<nav class="vn-folder-tree" aria-label="${q(game.i18n.localize("vn.folders.modeFolders"))}">${a(null, r, 0)}</nav>`;
	}
	folderHTML(e) {
		let t = A.getFavorites(), n = this.state.currentFolderId || null, r = this.state.viewMode === "cards", i = A.getPath(n), a = [`<span class="vn-folder-breadcrumb-seg${n ? "" : " --active"}" data-folder-id="">${game.i18n.localize("vn.folders.breadcrumbRoot")}</span>`];
		for (let e of i) {
			let t = e.id === n;
			a.push("<span class=\"vn-folder-breadcrumb-sep\">/</span>"), a.push(`<span class="vn-folder-breadcrumb-seg${t ? " --active" : ""}" data-folder-id="${e.id}" title="${q(e.name)}">${q(e.name)}</span>`);
		}
		let o = t.map((e) => A.get(e)).filter((e) => !!e), s = o.length ? `<div class="vn-folder-favorites-strip">${o.map((e) => `<button type="button" class="vn-btn vn-btn-xs vn-folder-fav-shortcut${e.id === n ? " --active" : ""}" data-folder-id="${e.id}" title="${q(e.name)}"><i class="fas fa-star"></i> <span>${q(e.name)}</span></button>`).join("")}</div>` : "", c = (e) => {
			let t = q(game.i18n.localize("vn.resources.folder"));
			return `<button type="button" class="vn-btn vn-btn-xs vn-folder-check-btn" data-folder-id="${q(e)}" title="${t}" aria-label="${t}"><i class="fas fa-clipboard-check"></i></button>`;
		}, l = `<div class="vn-folder-toolbar">
            ${n && !this._acrossFolders() ? c(n) : ""}
            <button type="button" class="vn-btn vn-btn-xs vn-folder-new-btn"><i class="fas fa-folder-plus"></i> ${game.i18n.localize("vn.folders.btnNewFolder")}</button>
        </div>`;
		if (this._acrossFolders()) {
			let t = this.state.searchQuery.toLowerCase(), n = e.filter((e) => !t || (e.name || "").toLowerCase().includes(t) || (e.tags || []).some((e) => e.toLowerCase().includes(t))), i = n.length ? r ? `<div class="vn-preset-cards">${n.map((e) => this._buildPresetCardHtml(e, !0)).join("")}</div>` : n.map((e) => this._buildPresetListItemHtml(e, !1, !0)).join("") : rr("vn.dialog.nothingFound", "preset");
			return `<div class="vn-folder-bar"><div class="vn-folder-breadcrumb">${game.i18n.localize("vn.dialog.allFolders")}</div>${s}${l}</div>
                ${i}`;
		}
		let u = /* @__PURE__ */ new Map();
		for (let e of Object.values(A.getAll())) {
			let t = e.parentId || null;
			u.has(t) || u.set(t, []), u.get(t).push(e);
		}
		for (let e of u.values()) e.sort((e, n) => {
			let r = t.includes(e.id);
			return r === t.includes(n.id) ? e.name.localeCompare(n.name) : r ? -1 : 1;
		});
		let d = u.get(n) ?? [], f = /* @__PURE__ */ new Map();
		for (let t of this._sortPresets(e)) {
			let e = this._folderOf(t);
			f.has(e) || f.set(e, []), f.get(e).push(t);
		}
		let p = d.map((e) => {
			let n = t.includes(e.id), i = (u.get(e.id)?.length ?? 0) + (f.get(e.id)?.length ?? 0), a = i > 0 ? `<span class="vn-folder-child-count">${i}</span>` : "";
			return `<div class="vn-folder-item${n ? " --favorite" : ""}${r ? " --card" : ""}" tabindex="0" data-folder-id="${e.id}" draggable="true" title="${q(e.name)}">
                <span class="vn-folder-icon"><i class="fas fa-folder"></i></span>
                <span class="vn-folder-item-name">${q(e.name)}</span>
                ${a}
                <span class="vn-folder-actions">
                    ${c(e.id)}
                    <button type="button" class="vn-btn vn-btn-xs vn-folder-fav-btn${n ? " --active" : ""}" data-folder-id="${e.id}" title="${game.i18n.localize("vn.folders.toggleFavorite")}"><i class="fas fa-star"></i></button>
                    <button type="button" class="vn-btn vn-btn-xs vn-folder-rename-btn" data-folder-id="${e.id}" title="${game.i18n.localize("vn.folders.renameFolder")}"><i class="fas fa-pencil"></i></button>
                    <button type="button" class="vn-btn vn-btn-xs vn-btn-danger vn-folder-delete-btn" data-folder-id="${e.id}" title="${game.i18n.localize("vn.folders.deleteFolder")}"><i class="fas fa-trash"></i></button>
                </span>
            </div>`;
		}).join("") + (f.get(n) ?? []).map((e) => r ? this._buildPresetCardHtml(e, !0) : this._buildPresetListItemHtml(e, !1, !0)).join("");
		return `${this.folderTree(n, u, f)}
            <div class="vn-folder-contents">
            <div class="vn-folder-bar"><div class="vn-folder-breadcrumb">${a.join("")}</div>${s}${l}</div>
            ${p ? `<div class="${r ? "vn-preset-cards" : "vn-folder-rows"}">${p}</div>` : rr("vn.folders.emptyFolder")}</div>`;
	}
	itemsHTML(e) {
		if (!e.length) return "";
		e = this._sortPresets(e);
		let t = this.state.viewMode === "cards";
		return e.some((e) => b(e).length) ? this._sortSceneGroups(Pe(e)).map(({ key: e, presets: n }) => {
			let r = q(e || game.i18n.localize("vn.dialog.noScene")), i = t ? `<div class="vn-preset-cards">${n.map((e) => this._buildPresetCardHtml(e, !0)).join("")}</div>` : `<div class="vn-preset-group-items">${n.map((e) => this._buildPresetListItemHtml(e, !0, !0)).join("")}</div>`;
			return `<div class="vn-preset-scene-group" data-group-key="${q(e)}">
                <div class="vn-preset-scene-hdr">
                    <i class="fas fa-map-pin"></i> ${r}
                    <span class="vn-badge">${n.length}</span>
                    <div class="vn-preset-group-actions">
                        <select class="vn-group-scope" hidden></select>
                        <button type="button" class="vn-btn vn-btn-xs vn-preset-group-regen" data-group-key="${q(e)}" title="${game.i18n.format("vn.dialog.regenGroupTitle", { label: r })}"><i class="fas fa-camera"></i></button>
                        <button type="button" class="vn-btn vn-btn-xs vn-btn-danger vn-preset-group-delete" data-group-key="${q(e)}" title="${game.i18n.format("vn.dialog.deleteGroupTitle", { label: r })}"><i class="fas fa-trash-can"></i></button>
                    </div>
                </div>
                ${i}
            </div>`;
		}).join("") : t ? `<div class="vn-preset-cards">${e.map((e) => this._buildPresetCardHtml(e, !0)).join("")}</div>` : e.map((e) => this._buildPresetListItemHtml(e, !1, !0)).join("");
	}
	_migrationBadgeHtml(e) {
		let t = cn(e);
		if (!t) return {
			count: t,
			badgeHtml: "",
			iconHtml: ""
		};
		let n = game.i18n.format("vn.dialog.presetMigrationHint", { count: t });
		return {
			count: t,
			badgeHtml: `<span class="vn-preset-migration-badge" title="${n}"><i class="fas fa-wrench"></i> ${t}</span>`,
			iconHtml: `<i class="fas fa-wrench" title="${n}"></i>`
		};
	}
	_buildPresetListItemHtml(e, t = !1, n = !1) {
		let r = t ? "" : this._sceneTagHtml(e), i = si(e.createdAt || e.savedAt), a = e.updatedAt && e.updatedAt !== e.createdAt ? si(e.updatedAt) : null, o = a ? game.i18n.format("vn.dialog.presetCreatedUpdated", {
			created: i,
			updated: a
		}) : i ? game.i18n.format("vn.dialog.presetCreated", { date: i }) : "", { count: s, badgeHtml: c } = this._migrationBadgeHtml(e), l = e.version && s ? `<span class="vn-preset-version">v${e.version}</span>` : "", u = k.isSequence(e), d = u ? `<span class="vn-preset-seq-tag" title="${game.i18n.format("vn.sequence.badgeTitle", { count: e.steps?.length ?? 0 })}"><i class="fas fa-film"></i> ${game.i18n.localize("vn.sequence.tagLabel")} · ${e.steps?.length ?? 0}</span>` : "", f = si(e.updatedAt || e.createdAt || e.savedAt).split(" ")[0], p = f ? `<span class="vn-preset-dates" title="${q(o)}"><i class="fas fa-clock"></i>${f}</span>` : "", m = `<div class="vn-preset-meta">${d}${this._hintsHtml(e)}${r}${p}${l}${c}</div>`, h = this._presetTagsHtml(e), g = this._previewSrc(e), _ = g ? `<img src="${q(g)}" loading="lazy" decoding="async" alt="" draggable="false">` : "<i class=\"fas fa-film\"></i>";
		return `<div class="vn-preset-item${u ? " vn-preset-item--seq" : ""}" tabindex="0" data-preset="${e.id}" data-preset-name="${q(e.name)}" data-scene-ids="${this._sceneIdsAttr(e)}" data-tags="${q((e.tags || []).join(","))}"${n ? " draggable=\"true\"" : ""}>
            <div class="vn-preset-thumb">${_}</div>
            <div class="vn-preset-info">
                <span class="vn-preset-name" title="${q(e.name)}">${q(e.name)}${this._searchPath(e)}</span>
                <div class="vn-preset-sub">${m}${h}</div>
            </div>
            <div class="vn-preset-actions">${this._presetActionButtons(e.id)}</div>
        </div>`;
	}
	_previewSrc(e) {
		return e.thumbnailData || (e.background && e.background !== "none" ? e.background : null);
	}
	_hintsHtml(e) {
		let t = (e) => game.i18n.localize(e), n = (e, t, n) => `<span class="vn-preset-hint ${e}" title="${q(n)}"><i class="fas ${t}"></i></span>`, r = String(e.visualEffect || "none").split(":")[0], i = String(e.particleEffect || "none").split(":")[0], a = [];
		return r !== "none" && ri[r] && a.push(n("--visual", ii[r] || "fa-wand-magic-sparkles", t(ri[r]))), i !== "none" && ai[i] && a.push(n("--particle", oi[i] || "fa-circle", t(ai[i]))), D(e).length && a.push(n("--music", "fa-music", t("vn.dialog.hintMusic"))), a.length ? `<span class="vn-preset-hints">${a.join("")}</span>` : "";
	}
	_sceneTagHtml(e) {
		let t = b(e);
		if (!t.length) return "";
		let n = t.length > 1 ? `<span class="vn-preset-scene-more">+${t.length - 1}</span>` : "";
		return `<span class="vn-preset-scene-tag" title="${q(t.join(", "))}"><i class="fas fa-map-pin"></i><span class="vn-preset-scene-name">${q(t[0])}</span>${n}</span>`;
	}
	_sceneIdsAttr(e) {
		return q(rn(e).map((e) => e.id).filter(Boolean).join(","));
	}
	_presetTagsHtml(e) {
		return e.tags?.length ? `<div class="vn-preset-tags">${e.tags.map((e) => `<span class="vn-tag-chip" data-tag="${q(e)}" title="${q(e)}"><span>${q(e)}</span></span>`).join("")}</div>` : "";
	}
	fitTags(e) {
		let t = [...e.querySelectorAll(".vn-preset-tags")].filter((e) => e.offsetParent !== null && e.clientWidth > 0);
		if (!t.length) return;
		for (let e of t) {
			e.querySelector(".vn-preset-tags-more")?.remove(), e.querySelectorAll(".vn-tag-overflow").forEach((e) => e.classList.remove("vn-tag-overflow")), e.classList.add("is-measuring");
			let t = document.createElement("span");
			t.className = "vn-preset-tags-more", t.textContent = `+${e.querySelectorAll(".vn-tag-chip").length}`, e.appendChild(t);
		}
		let n = t.map((e) => {
			let t = e.clientWidth - 1, n = parseFloat(getComputedStyle(e).columnGap) || 0, r = [...e.querySelectorAll(".vn-tag-chip")], i = e.querySelector(".vn-preset-tags-more").offsetWidth, a = 0, o = 0;
			for (let e = 0; e < r.length; e++) {
				let s = a + (e ? n : 0) + Math.min(r[e].offsetWidth, t), c = e < r.length - 1;
				if (e > 0 && s + (c ? n + i : 0) > t) break;
				a = s, o = e + 1;
			}
			return {
				el: e,
				chips: r,
				shown: o
			};
		});
		for (let { el: e, chips: t, shown: r } of n) {
			e.classList.remove("is-measuring");
			let n = e.querySelector(".vn-preset-tags-more");
			if (r >= t.length) {
				n.remove();
				continue;
			}
			let i = t.slice(r);
			i.forEach((e) => e.classList.add("vn-tag-overflow")), n.textContent = `+${i.length}`, n.title = i.map((e) => e.dataset.tag).join(", ");
		}
	}
	_buildPresetCardHtml(e, t = !1) {
		let n = this._previewSrc(e), r = n ? `<img class="vn-preset-card-img" src="${q(n)}" loading="lazy" decoding="async" alt="" draggable="false">` : "<div class=\"vn-preset-card-placeholder\"><i class=\"fas fa-film\"></i></div>", i = ni([
			...e.leftIds || [],
			...e.centerIds || [],
			...e.rightIds || []
		], e.portraitImages || {}, e.portraitNames || {}), { count: a, iconHtml: o } = this._migrationBadgeHtml(e), s = a ? `<div class="vn-preset-card-ver --migration">${o}${e.version ? `v${e.version}` : ""}</div>` : "", c = this._presetTagsHtml(e), l = this._hintsHtml(e), u = this.state.groupMode === "folders" ? this._sceneTagHtml(e) : "", d = k.isSequence(e), f = d ? `<div class="vn-preset-card-seq" title="${game.i18n.format("vn.sequence.badgeTitle", { count: e.steps?.length ?? 0 })}"><i class="fas fa-film"></i> ${e.steps?.length ?? 0}</div>` : "";
		return `<div class="vn-preset-card${d ? " vn-preset-card--seq" : ""}" tabindex="0" data-preset="${e.id}" data-preset-name="${q(e.name)}" data-scene-ids="${this._sceneIdsAttr(e)}" data-tags="${q((e.tags || []).join(","))}"${t ? " draggable=\"true\"" : ""}>
            <div class="vn-preset-card-poster">
                ${r}
                ${i}
                ${f}
                ${s}
                <div class="vn-preset-card-footer">
                    <div class="vn-preset-card-name" title="${q(e.name)}">${q(e.name)}${this._searchPath(e)}</div>
                </div>
                <div class="vn-preset-card-overlay">
                    <button type="button" class="vn-preset-card-launch vn-preset-action" data-action="launch" data-preset="${e.id}" title="${game.i18n.localize("vn.dialog.presetActionLaunch")}" aria-label="${game.i18n.localize("vn.dialog.presetActionLaunch")}"><i class="fas fa-play"></i></button>
                </div>
            </div>
            ${l ? `<div class="vn-preset-card-sub">${l}${u}</div>` : ""}
            ${c}
        </div>`;
	}
	applyFilters(e) {
		for (let t of e.querySelectorAll(".vn-presets-groupmode-btn, .vn-preset-view-btn, .vn-preset-scene-filter, .vn-only-sequences")) t.setAttribute("aria-pressed", String(t.classList.contains("active")));
		let t = this.state.searchQuery.toLowerCase(), n = this.state.sceneFilter, r = !!e.querySelector(".vn-only-sequences.active"), i = [...this.state.tagFilters], a = e.querySelector(".vn-preset-scene-filter")?.dataset.sceneId || null, o = !1, s = /* @__PURE__ */ new Set();
		e.querySelectorAll(".vn-preset-item, .vn-preset-card").forEach((e) => {
			let c = (e.dataset.presetName || "").toLowerCase(), l = (e.dataset.tags || "").split(",").filter(Boolean), u = !t || c.includes(t) || l.some((e) => e.toLowerCase().includes(t)), d = !n || (e.dataset.sceneIds || "").split(",").includes(a), f = !i.length || (this.state.tagMatch === "all" ? i.every((e) => l.includes(e)) : i.some((e) => l.includes(e))), p = u && d && f && (!r || e.matches(".vn-preset-item--seq") || !!e.querySelector(".vn-preset-card-seq"));
			e.style.display = p ? "" : "none", p && (o = !0, s.add(e.dataset.preset));
		});
		let c = 0;
		e.querySelectorAll(".vn-preset-scene-group").forEach((e) => {
			let t = e.querySelector(".vn-group-scope"), n = [...e.querySelectorAll(".vn-preset-item, .vn-preset-card")], r = n.filter((e) => e.style.display !== "none").length;
			t.hidden = r === n.length, t.replaceChildren(new Option(game.i18n.localize("vn.dialog.matches") + " (" + r + ")", "matches"), new Option(game.i18n.localize("vn.dialog.whole") + " (" + n.length + ")", "all")), e.hidden = !r, r && c++;
		});
		let l = e.querySelector(".vn-preset-count");
		l && (l.textContent = (t || n || i.length || r ? s.size + " / " : "") + l.dataset.total);
		let u = e.querySelector(".vn-preset-list");
		if (u && (u.classList.toggle("vn-preset-list--multi", c > 1), u.classList.toggle("vn-preset-list--many", c > 2), this.fitTags(e), u.querySelector(".vn-filter-empty-hint")?.remove(), !o && u.querySelector(".vn-preset-item, .vn-preset-card"))) {
			let e = n && !t && !r && !i.length;
			(u.querySelector(".vn-folder-contents") ?? u).insertAdjacentHTML("beforeend", `<div class="vn-filter-empty-hint">${rr(e ? "vn.dialog.noPresetsForScene" : "vn.dialog.nothingFound", "preset")}</div>`);
		}
	}
	_presetActionButtons(e) {
		let t = game.i18n.localize("vn.dialog.presetActionLaunch"), n = game.i18n.localize("vn.dialog.presetActionDelete");
		return `<button type="button" class="vn-btn vn-btn-accent vn-preset-action vn-preset-launch" data-action="launch" data-preset="${e}" title="${t}" aria-label="${t}"><i class="fas fa-play"></i><span class="vn-preset-launch-label">${game.i18n.localize("vn.dialog.presetLaunchShort")}</span></button><button type="button" class="vn-btn vn-btn-xs vn-btn-danger vn-preset-action vn-preset-delete" data-action="delete" data-preset="${e}" title="${n}" aria-label="${n}"><i class="fas fa-trash"></i></button>`;
	}
}, di = "player-queue.vn-presets-folder", fi = `${E}.vnPresetsViewMode`, pi = class {
	searchQuery = "";
	sceneFilter = !1;
	viewMode = "cards";
	sortMode = "newest";
	groupMode = "scenes";
	#e = null;
	#t = new li(this);
	#n = /* @__PURE__ */ new WeakMap();
	#r;
	#i;
	constructor(e, t) {
		this.#r = e, this.#i = t;
	}
	get tagFilters() {
		return this.#r.filters;
	}
	get tagMatch() {
		return this.#r.match;
	}
	get destination() {
		return this.groupMode === "folders" ? this.currentFolderId : null;
	}
	saveOptions() {
		return this.groupMode === "folders" ? { folderId: this.currentFolderId } : {};
	}
	get currentFolderId() {
		return this.#e;
	}
	set currentFolderId(e) {
		this.#e = e || null;
		try {
			this.#e ? localStorage.setItem(di, this.#e) : localStorage.removeItem(di);
		} catch {}
	}
	#a() {
		try {
			let e = localStorage.getItem(di);
			return e && A.get(e) ? e : null;
		} catch {
			return null;
		}
	}
	render(e) {
		try {
			this.groupMode = game.settings.get("player-queue", "vnPresetsGroupMode") || "scenes";
		} catch {}
		return this.viewMode = _(fi) === "list" ? "list" : "cards", this.#e = this.#a(), this.#t.render(e);
	}
	filter(e) {
		if (this.groupMode === "folders") return this.#i(e);
		this.#t.applyFilters(e);
	}
	resetFilters(e) {
		this.sceneFilter = !1, this.#r.filters.clear(), e.querySelectorAll(".vn-preset-scene-filter, .vn-only-sequences").forEach((e) => e.classList.remove("active")), this.#r.refresh(e), this.#o(e);
	}
	#o(e) {
		let t = e.querySelector(".vn-preset-search");
		t.value = "", t.dispatchEvent(new Event("input")), t.focus();
	}
	refreshList(e, t) {
		return this.#t.refreshList(e, t) ? (this.#r.refresh(e), this.#t.applyFilters(e), !0) : !1;
	}
	dispose(e) {
		this.#r.close(e), e && (this.#n.get(e)?.(), this.#n.delete(e));
	}
	attachListeners(e) {
		this.#r.attachListeners(e), this.#r.refresh(e), this.#t.applyFilters(e);
		let t = e.querySelector(".vn-preset-list");
		if (t && typeof ResizeObserver < "u") {
			let n = 0, r = new ResizeObserver(() => {
				cancelAnimationFrame(n), n = requestAnimationFrame(() => this.#t.fitTags(e));
			});
			r.observe(t), this.#n.set(e, () => {
				r.disconnect(), cancelAnimationFrame(n);
			});
		}
		let n = e.querySelector(".vn-preset-search"), r = e.querySelector(".vn-preset-search-clear");
		n?.addEventListener("input", () => {
			this.searchQuery = n.value.trim(), r.hidden = !n.value, this.filter(e);
		}), r?.addEventListener("click", () => this.#o(e)), e.querySelector(".vn-only-sequences")?.addEventListener("click", (t) => {
			let n = t.currentTarget.classList.toggle("active");
			t.currentTarget.setAttribute("aria-pressed", String(n)), this.#t.applyFilters(e);
		});
		let i = e.querySelector(".vn-preset-scene-filter");
		i?.addEventListener("click", () => {
			this.sceneFilter = !this.sceneFilter, i.classList.toggle("active", this.sceneFilter), this.filter(e);
		});
		let a = (t, n, r) => {
			let i = e.querySelectorAll(t);
			for (let t of i) t.addEventListener("click", async (a) => {
				a.preventDefault();
				let o = t.dataset[n];
				i.forEach((e) => e.classList.toggle("active", e.dataset[n] === o));
				try {
					await r(o);
				} catch {}
				this.#i(e);
			});
		};
		a(".vn-presets-groupmode-btn", "groupmode", (e) => (this.groupMode = e, game.settings.set(E, "vnPresetsGroupMode", e))), a(".vn-preset-view-btn", "view", (e) => (this.viewMode = e, game.settings.set(E, "vnPresetsViewMode", e))), e.querySelector(".vn-preset-sort")?.addEventListener("change", (t) => {
			this.sortMode = t.target.value, this.#i(e);
		});
	}
}, mi = class e {
	static MAX_ROWS = 300;
	constructor({ onFilter: e, onRefresh: t, confirm: n }) {
		this.filters = /* @__PURE__ */ new Set(), this.match = "all", this._tagCounts = /* @__PURE__ */ new Map(), this._tagOutsideListener = null, this._onFilter = e, this._onRefresh = t, this._confirm = n;
	}
	_countListTags(e) {
		let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
		return e.querySelectorAll(".vn-preset-item[data-tags], .vn-preset-card[data-tags]").forEach((e) => {
			if (!n.has(e.dataset.preset)) {
				n.add(e.dataset.preset);
				for (let n of (e.dataset.tags || "").split(",").filter(Boolean)) t.set(n, (t.get(n) || 0) + 1);
			}
		}), t;
	}
	_toggleTagFilter(e, t) {
		this.filters.has(t) ? this.filters.delete(t) : this.filters.add(t), this.refresh(e), this._onFilter(e);
	}
	_clearTagFilters(e) {
		this.filters.clear(), this.refresh(e), this._onFilter(e);
	}
	_openTagPicker(e) {
		let t = e.querySelector(".vn-tag-picker");
		if (!t || !t.hidden) return;
		t.hidden = !1, this._placeTagPicker(e, t), this._renderTagPicker(e);
		let n = t.querySelector(".vn-tag-picker-input");
		n?.focus(), n?.select(), this._tagOutsideListener = (n) => {
			let r = n.target;
			t.contains(r) || r.closest(".vn-tag-picker-btn") || this.close(e);
		}, document.addEventListener("mousedown", this._tagOutsideListener, !0);
	}
	_placeTagPicker(e, t) {
		let n = e.querySelector(".vn-tag-picker-btn"), r = t.offsetParent;
		if (!n || !r) return;
		let i = e.querySelector(".vn-presets-list-pane")?.getBoundingClientRect() ?? r.getBoundingClientRect(), a = r.getBoundingClientRect(), o = n.getBoundingClientRect(), s = Math.min(420, i.width), c = Math.max(i.left, Math.min(o.left, i.right - s));
		t.style.width = `${s}px`, t.style.left = `${c - a.left}px`, t.style.top = `${o.bottom - a.top + 2}px`;
	}
	close(e) {
		let t = e?.querySelector(".vn-tag-picker");
		t && (t.hidden = !0), this._tagOutsideListener && document.removeEventListener("mousedown", this._tagOutsideListener, !0), this._tagOutsideListener = null;
	}
	attachListeners(e) {
		let t = e.querySelector(".vn-preset-tag-bar");
		t && (t.addEventListener("click", (n) => {
			let r = n.target;
			if (r.closest(".vn-tag-picker-btn")) {
				t.querySelector(".vn-tag-picker")?.hidden ? this._openTagPicker(e) : this.close(e);
				return;
			}
			if (r.closest(".vn-tag-bar-clear") || r.closest(".vn-tag-picker-reset")) {
				this._clearTagFilters(e);
				return;
			}
			let i = r.closest(".vn-tag-match-btn");
			if (i) {
				this.match = i.dataset.match === "any" ? "any" : "all", this.refresh(e), this._onFilter(e);
				return;
			}
			let a = r.closest(".vn-tag-picker-del");
			if (a) {
				n.preventDefault(), this._deleteTagEverywhere(e, a.closest(".vn-tag-picker-row")?.dataset.tag);
				return;
			}
			let o = r.closest(".vn-tag-bar-active .vn-tag-chip");
			o && this._toggleTagFilter(e, o.dataset.tag);
		}), t.addEventListener("change", (t) => {
			let n = t.target, r = n.closest(".vn-tag-picker-row");
			r && n.matches("input[type=\"checkbox\"]") && this._toggleTagFilter(e, r.dataset.tag);
		}), t.addEventListener("input", (t) => {
			t.target.classList.contains("vn-tag-picker-input") && this._renderTagPicker(e);
		}), t.addEventListener("keydown", (n) => {
			n.key !== "Escape" || t.querySelector(".vn-tag-picker")?.hidden || (n.preventDefault(), n.stopPropagation(), this.close(e), t.querySelector(".vn-tag-picker-btn")?.focus());
		}));
	}
	async _deleteTagEverywhere(e, t) {
		if (!t || !await this._confirm(game.i18n.localize("vn.dialog.deleteTagGlobalTitle"), `<p>${game.i18n.format("vn.dialog.deleteTagGlobalConfirm", { tag: m(t) })}</p>`, game.i18n.localize("vn.dialog.btnDelete"), "fas fa-trash")) return;
		let n = await k.getAll();
		for (let e of Object.values(n).filter((e) => (e.tags || []).includes(t))) await k.setTags(e.id, (e.tags || []).filter((e) => e !== t));
		this.filters.delete(t), this._onRefresh(e);
	}
	_renderTagPicker(t) {
		let n = t.querySelector(".vn-tag-picker");
		if (!n) return;
		let r = (n.querySelector(".vn-tag-picker-input")?.value || "").trim().toLowerCase(), i = [...this._tagCounts.keys()].sort((e, t) => e.localeCompare(t, void 0, { sensitivity: "base" })), a = r ? i.filter((e) => e.toLowerCase().includes(r)) : i, o = a.slice(0, e.MAX_ROWS), s = n.querySelector(".vn-tag-picker-list"), c = s.scrollTop, l = m(game.i18n.localize("vn.dialog.tagDeleteEverywhere"));
		s.innerHTML = o.length ? o.map((e) => {
			let t = this.filters.has(e);
			return `<label class="vn-tag-picker-row${t ? " is-on" : ""}" data-tag="${m(e)}">
                    <input type="checkbox"${t ? " checked" : ""}>
                    <span class="vn-tag-picker-name" title="${m(e)}">${m(e)}</span>
                    <span class="vn-tag-picker-n">${this._tagCounts.get(e)}</span>
                    <button type="button" class="vn-tag-picker-del" title="${l}"><i class="fas fa-trash-can"></i></button>
                </label>`;
		}).join("") : `<div class="vn-empty-hint">${game.i18n.localize("vn.dialog.tagPickerEmpty")}</div>`, s.scrollTop = c;
		let u = a.length > o.length ? ` · ${game.i18n.format("vn.dialog.tagPickerMore", { n: o.length })}` : "";
		n.querySelector(".vn-tag-picker-total").textContent = game.i18n.format("vn.dialog.tagPickerTotal", {
			shown: a.length,
			total: i.length
		}) + u, n.querySelector(".vn-tag-picker-reset").disabled = !this.filters.size, n.querySelectorAll(".vn-tag-match-btn").forEach((e) => e.classList.toggle("active", e.dataset.match === this.match));
	}
	refresh(e) {
		let t = e.querySelector(".vn-preset-tag-bar");
		if (!t) return;
		if (this._tagCounts = this._countListTags(e), e.querySelector(".vn-preset-search")?.value.trim()) for (let e of this.filters) this._tagCounts.has(e) || this._tagCounts.set(e, 0);
		if (!this._tagCounts.size) {
			this.close(e), t.querySelector(".vn-tag-bar-active").innerHTML = "", t.hidden = !0, this.filters.clear();
			return;
		}
		t.hidden = !1;
		for (let e of [...this.filters]) this._tagCounts.has(e) || this.filters.delete(e);
		let n = this.filters.size, r = t.querySelector(".vn-tag-picker-count");
		r.hidden = !n, r.textContent = String(n), t.querySelector(".vn-tag-bar-clear").hidden = !n, t.querySelector(".vn-tag-bar-picked").hidden = !n, t.querySelector(".vn-tag-bar-active").innerHTML = [...this.filters].map((e) => `<span class="vn-tag-chip vn-tag-chip--rm" data-tag="${m(e)}" title="${m(e)}"><span>${m(e)}</span><button type="button" class="vn-tag-rm-btn">×</button></span>`).join(""), t.querySelector(".vn-tag-picker").hidden ? t.querySelectorAll(".vn-tag-match-btn").forEach((e) => e.classList.toggle("active", e.dataset.match === this.match)) : this._renderTagPicker(e);
	}
};
// scripts/visual-dialog/dialog/presets/vn-journal-fields.ts
function hi(e = "") {
	let { entry: t, missing: n } = an(e), r = (t, n) => `<option value="${m(t)}"${t === e ? " selected" : ""}>${m(n)}</option>`, i = t ? [...t.pages].sort((e, t) => e.sort - t.sort) : [];
	return `<div class="vn-journal-fields" data-uuid="${m(e)}" title="${m(O("hint"))}">
        <i class="fas fa-book-open"></i>
        <select class="vn-journal-entry" aria-label="${m(O("hint"))}">
            ${r("", O("hint"))}
            ${t ? `<option selected value="${m(t.uuid)}">${m(t.name)}</option>` : e ? r(e, O("missing")) : ""}
        </select>
        ${t ? `<select class="vn-journal-page" aria-label="${m(O("whole"))}">
            ${r(t.uuid, O("whole"))}${n ? r(e, O("missing")) : ""}
            ${i.map((e) => r(e.uuid, e.name)).join("")}
        </select>` : ""}
        ${e ? `<button type="button" class="vn-btn vn-btn-xs vn-journal-open" title="${m(O("open"))}" aria-label="${m(O("open"))}"><i class="fas fa-arrow-up-right-from-square"></i></button>
        <button type="button" class="vn-btn vn-btn-xs vn-journal-clear" title="${m(O("clear"))}" aria-label="${m(O("clear"))}"><i class="fas fa-xmark"></i></button>` : ""}
    </div>`;
}
function gi(e, t) {
	async function n(n, r) {
		let i = n.closest(".vn-seqed-step")?.dataset.stepId, a = await k.setJournal(e.dataset.presetId, i, r);
		a ? t(a) : ui.notifications.warn(game.i18n.localize("vn.sequence.conflict"));
	}
	function r(e) {
		let t = e.target.closest(".vn-journal-entry");
		if (!t || t.dataset.ready) return;
		let n = t.value, r = [...game.journal ?? []].sort((e, t) => e.name.localeCompare(t.name));
		n && !an(n).missing && t.remove(1);
		for (let e of r) t.add(new Option(e.name, e.uuid));
		t.value = n, t.dataset.ready = "1";
	}
	e.addEventListener("pointerdown", r), e.addEventListener("focusin", r), e.addEventListener("change", (e) => {
		let t = e.target;
		t.matches(".vn-journal-entry, .vn-journal-page") && n(t, t.value);
	}), e.addEventListener("click", (e) => {
		let t = e.target, r = t.closest(".vn-journal-fields");
		t.closest(".vn-journal-open") && Me(r.dataset.uuid), t.closest(".vn-journal-clear") && n(t, "");
	});
	let i = ".vn-seqed-step, .vn-panel-body > .vn-journal-fields", a = () => e.querySelector(".vn-journal-hover")?.classList.remove("vn-journal-hover");
	e.addEventListener("dragover", (e) => {
		let t = e.target.closest(i);
		t && e.dataTransfer?.effectAllowed !== "move" && (e.preventDefault(), e.stopImmediatePropagation(), e.dataTransfer && (e.dataTransfer.dropEffect = "copy"), t.classList.add("vn-journal-hover"));
	}), e.addEventListener("dragleave", (e) => {
		e.target.closest(i)?.contains(e.relatedTarget) || a();
	}), e.addEventListener("drop", (e) => {
		a();
		let t = e.target.closest(i);
		if (!t) return;
		let r;
		try {
			r = JSON.parse(e.dataTransfer?.getData("text/plain") ?? "");
		} catch {
			return;
		}
		if (["JournalEntry", "JournalEntryPage"].includes(r?.type)) {
			if (e.preventDefault(), e.stopImmediatePropagation(), typeof r.uuid != "string" || an(r.uuid).missing) return ui.notifications.warn(O("missing"));
			n(t, r.uuid);
		}
	});
}
// scripts/visual-dialog/dialog/vn-caption-editor.ts
var J = (e) => game.i18n.localize(`vn.captionStyle.${e}`);
function _i(e = {}, t = null, n = "") {
	let r = p(e), i = t !== null, a = xt(t, r), o = (e, t, n) => `<option value="${e}"${e === n ? " selected" : ""}>${m(t)}</option>`, s = (e) => i ? o("", J("inherit"), e) : "", c = r.font ?? (i ? "" : "default"), l = r.box ?? (i ? "" : "dark"), u = r.position ?? (i ? "" : "bottom"), d = r.color != null && r.color !== "auto";
	return `<details class="vn-caption-editor" data-caption-scope="${i ? "step" : "sequence"}"${i ? "" : " open"}>
        <summary>${J("title")}</summary>
        <div class="vn-caption-editor-fields">
            <label class="vn-seqed-field">
                <span>${J("box")}</span>
                <select data-caption-key="box">${s(l)}${Fe.map((e) => o(e, J(`boxes.${e}`), l)).join("")}</select>
            </label>
            <label class="vn-seqed-field">
                <span>${J("font")}</span>
                <select data-caption-key="font">${s(c)}${o("default", J("defaultFont"), c)}${Object.entries(re).map(([e, t]) => o(e, t.label, c)).join("")}</select>
            </label>
            <label class="vn-seqed-field vn-caption-editor-position">
                <span>${J("position")}</span>
                <select data-caption-key="position">${s(u)}${te.map((e) => o(e, J(`positions.${e}`), u)).join("")}</select>
            </label>
            <div class="vn-caption-editor-color">
                <label class="vn-seqed-check"><input type="checkbox" data-caption-key="customColor"${d ? " checked" : ""}> ${J("customColor")}</label>
                <input type="color" data-caption-key="color" value="${wt(a)}" aria-label="${J("color")}"${d ? "" : " disabled"}>
            </div>
            <p class="vn-seqed-hint">${J(i ? "stepHint" : "presetHint")}</p>
            <div class="vn-caption-text vn-caption-preview">${m(n || J("preview"))}</div>
        </div>
    </details>`;
}
function vi(e, t) {
	for (let n of e.querySelectorAll("[data-caption-scope]")) {
		let e = n.closest(".vn-seqed-step")?.dataset.stepId, r = e ? t.steps?.find((t) => t.id === e) : null, i = r ? xt(t.captionStyle, r.captionStyle) : xt(t.captionStyle), a = n.querySelector(".vn-caption-preview");
		we(a, i), a.textContent = r?.caption || J("preview");
		let o = n.querySelector("[data-caption-key=\"color\"]");
		o.value = wt(i), o.disabled = !n.querySelector("[data-caption-key=\"customColor\"]").checked;
	}
}
function yi(e) {
	let t = {};
	for (let n of [
		"box",
		"font",
		"position"
	]) {
		let r = e.querySelector(`[data-caption-key="${n}"]`).value;
		r && (t[n] = r);
	}
	return e.querySelector("[data-caption-key=\"customColor\"]").checked && (t.color = e.querySelector("[data-caption-key=\"color\"]").value), t;
}
// scripts/visual-dialog/dialog/presets/vn-sequence-editor.ts
var Y = (e) => game.i18n.localize(e), bi = (e, t) => game.i18n.format(e, t), xi = (e) => [
	...e.leftIds ?? [],
	...e.centerIds ?? [],
	...e.rightIds ?? []
], Si = class {
	constructor({ getHooks: e, refresh: t, renderPanel: n, statesHtml: r, confirm: i }) {
		this._getHooks = e, this._refresh = t, this._renderPanel = n, this._statesHtml = r, this._confirm = i, this._loadedStepId = null, this._dropIndex = null, this._openSettings = /* @__PURE__ */ new Set();
	}
	get _hooks() {
		return this._getHooks() ?? {};
	}
	optionsHtml(e) {
		let t = (e, t, n) => e.map((e) => `<option value="${e}"${e === t ? " selected" : ""}>${Y(n + e)}</option>`).join("");
		return `<hr class="vn-panel-section-divider">
            <div class="vn-panel-section">
                <label class="vn-panel-label">${Y("vn.sequence.optionsLabel")}</label>
                <div class="vn-seqed-options">
                    <label class="vn-seqed-field vn-seqed-field--wide">
                        <span title="${Y("vn.sequence.transition")}">${Y("vn.sequence.transition")}</span>
                        <select data-seqopt="transition">${t(T.TRANSITION_TYPES, e.transition || "dissolve", "vn.sequence.transitions.")}</select>
                    </label>
                    <label class="vn-seqed-field">
                        <span title="${Y("vn.sequence.speedLabel")}">${Y("vn.sequence.speedLabel")}</span>
                        <select data-seqopt="transitionSpeed">${t(Object.keys(T.SPEEDS), e.transitionSpeed || "normal", "vn.sequence.speeds.")}</select>
                    </label>
                    <label class="vn-seqed-check vn-seqed-check--row" title="${Y("vn.sequence.preloadHint")}">
                        <input type="checkbox" data-seqopt="preload"${e.preload === !1 ? "" : " checked"}> <span>${Y("vn.sequence.preload")}</span>
                    </label>
                </div>
            </div>
            ${_i(e.captionStyle)}`;
	}
	stepsHtml(e) {
		let t = e.steps ?? [], n = !!this._hooks.getLiveState?.();
		return `<div class="vn-panel-section vn-seqed">
                <label class="vn-panel-label">${Y("vn.sequence.stepsLabel")} <span class="vn-badge">${t.length}</span></label>
                <div class="vn-seqed-add">
                    <button type="button" class="vn-btn vn-btn-sm" data-seqed="choose"><i class="fas fa-bookmark"></i> ${Y("vn.sequence.fromPreset")}</button>
                    <button type="button" class="vn-btn vn-btn-sm vn-btn-accent" data-seqed="add-form" title="${Y("vn.sequence.addFromFormTitle")}"><i class="fas fa-plus"></i> ${Y("vn.sequence.addFromForm")}</button>
                    <button type="button" class="vn-btn vn-btn-sm" data-seqed="add-live" title="${Y(n ? "vn.sequence.addLiveTitle" : "vn.sequence.noLiveScene")}"${n ? "" : " disabled"}><i class="fas fa-plus"></i> ${Y("vn.sequence.addLive")}</button>
                </div>
                <select class="vn-seqed-source" hidden aria-label="${Y("vn.sequence.chooseSource")}"></select>
                <div class="vn-seqed-steps">
                    ${t.map((n, r) => this._stepHtml(n, r, f(t, r), e.captionStyle ?? {}, t)).join("")}
                    <div class="vn-seqed-drop-hint"><i class="fas fa-arrow-down-long"></i> ${Y("vn.sequence.dropHint")}</div>
                </div>
            </div>`;
	}
	_titleOf(e, t) {
		return (e.title || "").trim() || this._autoTitleOf(e, t);
	}
	_autoTitleOf(e, t) {
		let n = (e.caption || "").trim();
		if (n) return n.split("\n")[0];
		let r = xi(e).map((t) => e.portraitNames?.[t]).filter(Boolean);
		return r.length ? r.join(", ") : bi("vn.sequence.stepTitle", { n: t + 1 });
	}
	_metaHtml(e) {
		let t = xi(e).length, n = [];
		return t && n.push(`<span title="${Y("vn.sequence.metaCharacters")}"><i class="fas fa-users"></i> ${t}</span>`), D(e).length && n.push(`<span title="${Y("vn.sequence.metaMusic")}"><i class="fas fa-music"></i></span>`), (e.caption || "").trim() && n.push(`<span title="${Y("vn.sequence.metaCaption")}"><i class="fas fa-closed-captioning"></i></span>`), Number(e.autoAdvance) > 0 && n.push(`<span title="${Y("vn.sequence.metaAutoAdvance")}"><i class="fas fa-clock"></i> ${Number(e.autoAdvance)}${Y("vn.sequence.secShort")}</span>`), n.join("");
	}
	_stepHtml(e, t, n = e, r = {}, i = []) {
		let a = e.thumbnailData || (e.background && e.background !== "none" ? e.background : null), o = a ? `<img src="${m(a)}" alt="" loading="lazy" decoding="async" draggable="false">` : "<div class=\"vn-seqed-thumb-empty\"><i class=\"fas fa-image\"></i></div>", s = ni(xi(n), n.portraitImages ?? {}, n.portraitNames ?? {}, 3), c = (e, t, n, r = "") => `<button type="button" class="vn-btn vn-btn-xs ${r}" data-step-action="${e}" title="${Y(n)}" aria-label="${Y(n)}"><i class="fas ${t}"></i></button>`, l = (e, t, n, r = "") => `<button type="button" class="vn-menu-item ${r}" data-step-action="${e}"><i class="fas ${t}"></i> ${Y(n)}</button>`, u = this._openSettings.has(e.id);
		return `<div class="vn-seqed-step${e.id === this._loadedStepId ? " --loaded" : ""}" data-step-id="${e.id}">
            <div class="vn-seqed-step-main" draggable="true">
                <span class="vn-seqed-step-n">${t + 1}</span>
                <div class="vn-seqed-thumb">${o}${s}</div>
                <div class="vn-seqed-step-info">
                    <div class="vn-seqed-step-title">${m(this._titleOf(n, t))}</div>
                    <div class="vn-seqed-step-meta">${this._metaHtml(n)}</div>
                </div>
                <div class="vn-seqed-step-actions">
                    ${c("play", "fa-play", "vn.sequence.stepPlay", "vn-btn-accent")}
                    ${c("load", "fa-pen-to-square", "vn.sequence.stepLoad")}
                    ${c("settings", "fa-sliders", "vn.sequence.stepSettings")}
                    <details class="vn-menu vn-seqed-menu">
                        <summary class="vn-btn vn-btn-xs" title="${Y("vn.sequence.stepMore")}" aria-label="${Y("vn.sequence.stepMore")}"><i class="fas fa-ellipsis"></i></summary>
                        <div class="vn-menu-body">
                            ${l("save", "fa-floppy-disk", "vn.sequence.stepSave")}
                            ${l("duplicate", "fa-clone", "vn.sequence.stepDuplicate")}
                            ${t ? l("up", "fa-arrow-up", "vn.sequence.moveUp") : ""}
                            ${t < i.length - 1 ? l("down", "fa-arrow-down", "vn.sequence.moveDown") : ""}
                            ${l("delete", "fa-trash", "vn.sequence.stepDelete", "vn-menu-item--danger")}
                        </div>
                    </details>
                </div>
            </div>
            ${hi(e.journalUuid)}
            <div class="vn-seqed-settings"${u ? "" : " hidden"}>${this._settingsHtml(e, t, n, r, i)}</div>
        </div>`;
	}
	_settingsHtml(e, t, n = e, r = {}, i = []) {
		let { source: a } = tn(i, t), o = Ct(i, t), s = D(e).length > 0, c = e.musicTracks?.length === 0, l = o >= 0 && o < t && D(i[o]).some((e) => e.loop), u = ["", ...T.TRANSITION_TYPES].map((t) => `<option value="${t}"${t === (e.transition || "") ? " selected" : ""}>${Y(t ? `vn.sequence.transitions.${t}` : "vn.sequence.transitionDefault")}</option>`).join("");
		return `<span class="vn-seqed-status" role="status">${Y("vn.sequence.autosave")}</span>
            <label class="vn-seqed-field">
                <span>${Y("vn.sequence.stepName")}</span>
                <input type="text" maxlength="80" data-field="title" value="${m(e.title || "")}" placeholder="${m(this._autoTitleOf(n, t))}" title="${Y("vn.sequence.stepNameHint")}">
            </label>
            <label class="vn-seqed-field">
                <span>${Y("vn.sequence.caption")}</span>
                <textarea rows="2" maxlength="500" data-field="caption" placeholder="${Y("vn.sequence.captionPlaceholder")}">${m(e.caption || "")}</textarea>
            </label>
            ${_i(e.captionStyle, r, e.caption ?? void 0)}
            <div class="vn-seqed-field-row">
                <label class="vn-seqed-field">
                    <span>${Y("vn.sequence.autoAdvance")}</span>
                    <input type="number" min="0" max="3600" step="1" data-field="autoAdvance" value="${Number(e.autoAdvance) || 0}" title="${Y("vn.sequence.autoAdvanceHint")}">
                </label>
                <label class="vn-seqed-field">
                    <span>${Y("vn.sequence.transitionIn")}</span>
                    <select data-field="transition" title="${Y("vn.sequence.transitionInHint")}">${u}</select>
                </label>
            </div>
            ${t > 0 ? Zt(e) ? `<p class="vn-seqed-hint">${Y("vn.sequence.ownCast")}</p>` : `<label class="vn-seqed-check" title="${Y("vn.sequence.inheritActorsHint")}">
                <input type="checkbox" data-field="inheritActors"${e.inheritActors ? " checked" : ""}> ${a < t ? bi("vn.sequence.inheritedCast", { n: a + 1 }) : Y("vn.sequence.inheritActors")}
            </label>` : ""}
            <label class="vn-seqed-field">
                <span>${Y("vn.sequence.musicMode")}</span>
                <select data-field="musicMode">
                    <option value="inherit"${!s && !c ? " selected" : ""}>${l ? bi("vn.sequence.inheritedMusic", { n: o + 1 }) : Y("vn.sequence.continueMusic")}</option>
                    <option value="mute"${c ? " selected" : ""}>${Y("vn.sequence.silence")}</option>
                    <option value="form"${s ? " selected" : ""}>${Y(s ? "vn.sequence.metaMusic" : "vn.sequence.ownMusic")}</option>
                </select>
            </label>
            ${this._statesHtml(e, e.id ?? null)}`;
	}
	attach(e, t) {
		e._seqEditorAttached || (e._seqEditorAttached = !0, e.addEventListener("click", (n) => this._onClick(n, e, t)), e.addEventListener("click", (t) => {
			let n = t.target;
			e.querySelectorAll(".vn-seqed-menu[open]").forEach((e) => {
				(n.closest(".vn-menu-item") || !e.contains(n)) && e.removeAttribute("open");
			});
		}), e.addEventListener("input", (e) => {
			let t = e.target.closest(".vn-seqed-settings")?.querySelector(".vn-seqed-status");
			t && (t.textContent = Y("vn.sequence.autosave"));
		}), e.addEventListener("change", (n) => this._onChange(n, e, t)), e.addEventListener("keydown", (e) => {
			let t = e.target;
			e.key === "Enter" && t.matches?.("input[data-field]") && (e.preventDefault(), t.blur());
		}), e.addEventListener("dragstart", (e) => {
			let t = e.target, n = (t.matches?.(".vn-seqed-step-main") ? t : null)?.closest(".vn-seqed-step");
			n && (e.dataTransfer.setData("text/plain", `step:${n.dataset.stepId}`), e.dataTransfer.effectAllowed = "move", n.classList.add("--dragging"));
		}), e.addEventListener("dragend", () => {
			e.querySelectorAll(".vn-seqed-step.--dragging").forEach((e) => e.classList.remove("--dragging")), this._clearDrop(e);
		}), e.addEventListener("dragover", (t) => {
			t.target.closest?.(".vn-seqed") && (t.preventDefault(), t.dataTransfer.dropEffect = "move", this._markDrop(e.querySelector(".vn-seqed-steps"), t.clientY));
		}), e.addEventListener("dragleave", (t) => {
			e.querySelector(".vn-seqed")?.contains(t.relatedTarget) || this._clearDrop(e);
		}), e.addEventListener("drop", (n) => this._onDrop(n, e, t)));
	}
	_markDrop(e, t) {
		let n = [...e.querySelectorAll(".vn-seqed-step")];
		n.forEach((e) => e.classList.remove("--drop-before", "--drop-after")), e.classList.toggle("--drop-empty", !n.length);
		let r = n.length;
		for (let e = 0; e < n.length; e++) {
			let i = n[e].getBoundingClientRect();
			if (t < i.top + i.height / 2) {
				r = e;
				break;
			}
		}
		this._dropIndex = r, n.length && (r < n.length ? n[r].classList.add("--drop-before") : n[n.length - 1].classList.add("--drop-after"));
	}
	_clearDrop(e) {
		this._dropIndex = null, e.querySelectorAll(".vn-seqed-step").forEach((e) => e.classList.remove("--drop-before", "--drop-after")), e.querySelector(".vn-seqed-steps")?.classList.remove("--drop-empty");
	}
	async _load(e) {
		let t = await k.load(e.dataset.presetId);
		return k.isSequence(t) ? t : null;
	}
	async _save(e, t, n) {
		let r = await k.setSteps(e.id, t, e.steps);
		if (!r) ui.notifications.warn(Y("vn.sequence.conflict"));
		else {
			let e = n?.closest(".vn-seqed-settings")?.querySelector(".vn-seqed-status");
			e && (e.textContent = Y("vn.sequence.saved"));
		}
		return r;
	}
	async _commit(e, t, n, r, i) {
		let a = () => t.querySelector(".vn-panel-body"), o = a()?.scrollTop ?? 0, s = await this._save(n, r);
		if (!s) return;
		this._hooks.onSequenceChanged?.(s), await this._refresh(e);
		let c = a();
		if (c && (c.scrollTop = o), i) {
			let e = [...t.querySelectorAll(".vn-seqed-step")].find((e) => e.dataset.stepId === i);
			e?.scrollIntoView({ block: "nearest" }), e?.querySelector("[data-step-action=\"load\"]")?.focus({ preventScroll: !0 });
		}
		return !0;
	}
	async _writeFormToStep(e, t, n, r, i) {
		let a = r[i], o = this._hooks.gatherState(e).toPayload(), s = Object.fromEntries(x.POSITIONS.map((e) => {
			let t = a.speakers?.[e] ?? null;
			return [e, t && o[`${e}Ids`].includes(t) ? t : null];
		})), c = await k.makeStep({
			...o,
			speakers: s,
			caption: a.caption,
			captionStyle: a.captionStyle ?? {},
			autoAdvance: a.autoAdvance,
			transition: a.transition,
			inheritActors: a.inheritActors,
			title: a.title,
			journalUuid: a.journalUuid,
			states: a.states,
			defaultStateId: a.defaultStateId,
			baseStateName: a.baseStateName,
			thumbnailData: o.background === a.background ? a.thumbnailData : void 0
		});
		return c.id = a.id, bt(r, i, c), !c.musicTracks?.length && a.musicTracks?.length !== 0 && (c.musicTracks = null), r[i] = c, this._loadedStepId = c.id, this._commit(e, t, n, r);
	}
	async saveFormToStep(e, t) {
		let n = await k.load(t?.presetId);
		if (!k.isSequence(n)) return ui.notifications.warn(Y("vn.sequence.editLost")), !1;
		let r = [...n.steps ?? []], i = r.findIndex((e) => e.id === t.stepId), a = e.querySelector(".vn-preset-detail-panel");
		if (i < 0 || !a) return ui.notifications.warn(Y("vn.sequence.editLost")), !1;
		if (t?.stateId) {
			let a = r[i].states?.find((e) => e.id === t.stateId);
			if (!a) return ui.notifications.warn(Y("vn.sequence.editLost")), !1;
			let o = this._hooks.gatherState(e).toPayload(), s = await k.makeState({
				...o,
				thumbnailData: o.background === a.background ? a.thumbnailData : void 0
			}, a.name);
			s.id = a.id;
			let c = await k.saveSceneState(n.id, r[i].id ?? null, s);
			return c ? (this._hooks.onSequenceChanged?.(c), await this._refresh(e), !0) : !1;
		}
		return !!await this._writeFormToStep(e, a, n, r, i);
	}
	async _onClick(e, t, n) {
		let r = e.target, i = r.closest("[data-seqed]"), a = r.closest("[data-step-action]");
		if (!i && !a) return;
		e.preventDefault();
		let o = await this._load(t);
		if (!o) return;
		let s = [...o.steps ?? []];
		if (i) {
			let e;
			if (i.dataset.seqed === "choose") {
				let e = t.querySelector(".vn-seqed-source"), n = (await k.getSorted()).filter((e) => !k.isSequence(e));
				e.replaceChildren(new Option(Y("vn.sequence.chooseSource"), ""), ...n.map((e) => new Option(e.name, e.id))), e.hidden = !e.hidden, e.hidden || e.focus();
				return;
			}
			if (i.dataset.seqed === "add-form") e = this._hooks.gatherState(n).toPayload();
			else {
				let t = this._hooks.getLiveState?.();
				if (!t) {
					ui.notifications.warn(Y("vn.sequence.noLiveScene"));
					return;
				}
				e = t.toPayload();
			}
			let r = await k.makeStep(e);
			r.musicTracks?.length || (r.musicTracks = null), s.push(r), await this._commit(n, t, o, s, r.id);
			return;
		}
		let c = a.closest(".vn-seqed-step"), l = s.findIndex((e) => e.id === c?.dataset.stepId);
		if (l < 0) return;
		let u = s[l];
		switch (a.dataset.stepAction) {
			case "play":
				await this._hooks.launchScene(o, l);
				break;
			case "settings": {
				let e = c.querySelector(".vn-seqed-settings");
				e.hidden = !e.hidden, e.hidden ? this._openSettings.delete(u.id) : (this._openSettings.add(u.id), e.scrollIntoView({ block: "nearest" }), e.querySelector("textarea")?.focus({ preventScroll: !0 }));
				break;
			}
			case "load":
				if (!await this._hooks.canLoadStep?.()) return;
				this._loadedStepId = u.id, this._hooks.beginStepEdit(n, {
					preset: o,
					step: f(s, l),
					stepId: u.id,
					index: l
				}), this._renderPanel(n, o);
				break;
			case "save":
				if (!await this._confirm(Y("vn.sequence.overwriteTitle"), `<p>${bi("vn.sequence.overwriteConfirm", { n: l + 1 })}</p>`, Y("vn.dialog.btnUpdate"), "fas fa-floppy-disk") || !await this._writeFormToStep(n, t, o, s, l)) return;
				ui.notifications.info(bi("vn.sequence.stepUpdated", { n: l + 1 }));
				break;
			case "up":
			case "down": {
				let e = l + (a.dataset.stepAction === "up" ? -1 : 1);
				return s[e] ? ([s[e], s[l]] = [u, s[e]], this._commit(n, t, o, s, u.id)) : void 0;
			}
			case "duplicate": {
				let e = foundry.utils.deepClone(u);
				e.id = foundry.utils.randomID(), s.splice(l + 1, 0, e), await this._commit(n, t, o, s, e.id);
				break;
			}
			case "delete":
				if (!await this._confirm(Y("vn.sequence.deleteTitle"), `<p>${bi("vn.sequence.deleteConfirm", { n: l + 1 })}</p>`, Y("vn.dialog.btnDelete"), "fas fa-trash")) return;
				s.splice(l, 1), this._openSettings.delete(u.id), this._loadedStepId === u.id && (this._loadedStepId = null), await this._commit(n, t, o, s);
		}
	}
	async _onChange(e, t, n) {
		let r = e.target;
		if (r.matches(".vn-seqed-source")) {
			let e = await this._load(t), i = await k.load(r.value);
			if (!e || !i || k.isSequence(i)) return;
			let a = await k.makeStep(i);
			return this._commit(n, t, e, [...e.steps, a], a.id);
		}
		let i = r.closest?.("[data-caption-key]");
		if (i) {
			let e = i.closest("[data-caption-scope]"), n = yi(e), r = await this._load(t);
			if (!r) return;
			let a;
			if (e.dataset.captionScope === "sequence") a = await k.setSequenceOptions(r.id, { captionStyle: n });
			else {
				let t = e.closest(".vn-seqed-step").dataset.stepId, o = r.steps.map((e) => e.id === t ? {
					...e,
					captionStyle: n
				} : e);
				a = await this._save(r, o, i);
			}
			a && (this._hooks.onSequenceChanged?.(a), vi(t, a));
			return;
		}
		let a = r.closest?.("[data-seqopt]");
		if (a) {
			let e = a.type === "checkbox" ? a.checked : a.value, n = await k.setSequenceOptions(t.dataset.presetId, { [a.dataset.seqopt]: e });
			n && this._hooks.onSequenceChanged?.(n);
			return;
		}
		let o = r.closest?.("[data-field]"), s = o?.closest(".vn-seqed-step");
		if (!o || !s) return;
		let c = await this._load(t);
		if (!c) return;
		let l = [...c.steps ?? []], u = l.findIndex((e) => e.id === s.dataset.stepId);
		if (u < 0) return;
		let d = { ...l[u] };
		switch (o.dataset.field) {
			case "title": {
				let e = o.value.replace(/\s+/g, " ").trim().slice(0, 80);
				e ? d.title = e : delete d.title, o.value = e;
				break;
			}
			case "caption":
				d.caption = o.value.replace(/\r/g, "").trim().slice(0, 500);
				break;
			case "autoAdvance":
				d.autoAdvance = Math.min(Math.max(Math.round(Number(o.value) || 0), 0), 3600), o.value = String(d.autoAdvance);
				break;
			case "transition":
				o.value && T.TRANSITION_TYPES.includes(o.value) ? d.transition = o.value : delete d.transition;
				break;
			case "musicMode": {
				let e = o.value === "form" ? D(this._hooks.gatherState(n)) : [];
				if (o.value === "form" && !e.length) {
					o.value = d.musicTracks?.length === 0 ? "mute" : "inherit", ui.notifications.warn(Y("vn.sequence.noTracks"));
					return;
				}
				return d.musicUuid = null, d.musicTracks = o.value === "inherit" ? null : e, l[u] = d, this._commit(n, t, c, l);
			}
			case "inheritActors":
				o.checked ? d.inheritActors = !0 : delete d.inheritActors, l[u] = d, await this._commit(n, t, c, l);
				return;
			default: return;
		}
		l[u] = d;
		let p = await this._save(c, l, o);
		if (!p) return;
		this._hooks.onSequenceChanged?.(p);
		let m = f(p.steps, u);
		s.querySelector(".vn-seqed-step-title").textContent = this._titleOf(m, u), s.querySelector(".vn-seqed-step-meta").innerHTML = this._metaHtml(m), vi(t, p);
	}
	async _onDrop(e, t, n) {
		if (!e.target.closest?.(".vn-seqed")) return;
		e.preventDefault(), e.stopPropagation();
		let r = this._dropIndex;
		this._clearDrop(t);
		let i = e.dataTransfer.getData("text/plain") ?? "", a = await this._load(t);
		if (!a) return;
		let o = [...a.steps ?? []], s = Math.min(r ?? o.length, o.length);
		if (i.startsWith("preset:")) {
			let e = await k.load(i.slice(7));
			if (!e) return;
			if (k.isSequence(e)) {
				ui.notifications.warn(Y("vn.sequence.nestedWarn"));
				return;
			}
			o.splice(s, 0, await k.makeStep(e));
		} else if (i.startsWith("step:")) {
			let e = o.findIndex((e) => e.id === i.slice(5));
			if (e < 0) return;
			let [t] = o.splice(e, 1);
			if (e < s && s--, e === s) return;
			o.splice(s, 0, t);
		} else return;
		await this._commit(n, t, a, o, o[s]?.id);
	}
}, X = (e) => game.i18n.localize(e), Ci = class {
	constructor(e) {
		this._getHooks = e.getHooks, this._refresh = e.refresh, this._confirm = e.confirm;
	}
	get _hooks() {
		return this._getHooks() ?? {};
	}
	html(e, t = null) {
		let n = (e, t, n, r, i = "") => `<button type="button" class="vn-btn vn-btn-xs ${i}" data-scene-state-action="${e}" data-state-id="${m(t)}" title="${X(r)}" aria-label="${X(r)}"><i class="fas ${n}"></i></button>`, r = (r, i, a) => `<div class="vn-state-edit-row" data-state-row="${m(r)}">
            <input type="radio" name="vn-state-default-${m(t ?? e.id ?? "preset")}" data-state-default="${m(r)}" title="${X("vn.sceneStates.defaultTitle")}"${(e.defaultStateId ?? null) === (r || null) ? " checked" : ""}>
            <input type="text" maxlength="80" data-state-name="${m(r)}" value="${m(i)}" aria-label="${X("vn.sceneStates.nameTitle")}">
            ${n("play", r, "fa-play", "vn.sceneStates.play")}
            ${n("load", r, "fa-pen-to-square", "vn.sceneStates.edit")}
            ${a ? n("delete", r, "fa-trash", "vn.sceneStates.delete", "vn-btn-danger") : ""}
        </div>`;
		return `<div class="vn-state-editor" data-state-step-id="${m(t ?? "")}">
            <div class="vn-state-editor-head"><span>${X("vn.sceneStates.title")}</span><span class="vn-badge">${e.states?.length ?? 0}</span></div>
            <div class="vn-state-edit-list">${r("", e.baseStateName?.trim() || X("vn.sceneStates.base"), !1)}${(e.states ?? []).map((e) => r(e.id, e.name, !0)).join("")}</div>
            <button type="button" class="vn-btn vn-btn-sm" data-scene-state-action="add"><i class="fas fa-plus"></i> ${X("vn.sceneStates.add")}</button>
        </div>`;
	}
	attach(e, t) {
		e.addEventListener("click", (e) => {
			let n = e.target.closest("[data-scene-state-action]");
			n && (e.preventDefault(), e.stopImmediatePropagation(), this._action(n, t));
		}), e.addEventListener("change", (e) => {
			let n = e.target;
			n.matches("[data-state-name], [data-state-default]") && (e.stopImmediatePropagation(), this._change(n, t));
		}), e.addEventListener("keydown", (e) => {
			let t = e.target;
			e.key === "Enter" && t.matches("[data-state-name]") && (e.preventDefault(), t.blur());
		});
	}
	async _context(e, t) {
		let n = t.querySelector(".vn-preset-detail-panel"), r = await k.load(n.dataset.presetId);
		if (!r) return null;
		let i = e.closest(".vn-state-editor").dataset.stateStepId || null, a = i ? r.steps?.findIndex((e) => e.id === i) ?? -1 : -1;
		return i && (a < 0 || !k.isSequence(r)) ? null : {
			preset: r,
			stepId: i,
			index: a,
			source: i ? f(r.steps, a) : r
		};
	}
	async _finishSave(e, t, n) {
		return n ? (t && this._hooks.onSequenceChanged?.(n), this._hooks.onChanged?.(e), await this._refresh(e), n) : (ui.notifications.warn(X("vn.sequence.conflict")), null);
	}
	async _save(e, t, n, r, i, a = r.defaultStateId) {
		let o = await k.setSceneStates(t.id, n, i ?? [], a);
		return this._finishSave(e, n, o);
	}
	async _action(e, t) {
		let n = await this._context(e, t);
		if (!n) return;
		let { preset: r, stepId: i, index: a, source: o } = n, s = e.dataset.stateId || null, c = e.dataset.sceneStateAction;
		if (c === "add") {
			let e = this._hooks.gatherState(t).toPayload(), n = await k.makeState(e, game.i18n.format("vn.sceneStates.newName", { n: (o.states?.length ?? 0) + 1 }));
			await this._save(t, r, i, o, [...o.states ?? [], n]);
		} else if (c === "play") await this._hooks.launchScene(r, i ? a : null, !1, s);
		else if (c === "load") {
			if (!await this._hooks.canLoadStep?.()) return;
			let e = ln(o, s);
			i ? this._hooks.beginStepEdit(t, {
				preset: r,
				step: e,
				stepId: i,
				index: a,
				stateId: s
			}) : this._hooks.beginPresetEdit(t, r, s);
		} else if (c === "delete" && s) {
			let e = o.states?.find((e) => e.id === s);
			if (!e || !await this._confirm(X("vn.sceneStates.deleteTitle"), `<p>${game.i18n.format("vn.sceneStates.deleteConfirm", { name: m(e.name) })}</p>`, X("vn.dialog.btnDelete"), "fas fa-trash")) return;
			await this._save(t, r, i, o, (o.states ?? []).filter((e) => e.id !== s));
		}
	}
	async _change(e, t) {
		let n = await this._context(e, t);
		if (!n) return;
		let { preset: r, stepId: i, source: a } = n;
		if (e.matches("[data-state-default]")) {
			await this._save(t, r, i, a, a.states ?? [], e.dataset.stateDefault || null);
			return;
		}
		let o = e.dataset.stateName || null, s = e.value.trim().slice(0, 80);
		if (o && !s) {
			e.value = a.states?.find((e) => e.id === o)?.name ?? "";
			return;
		}
		let c = await k.renameSceneState(r.id, i, o, s);
		await this._finishSave(t, i, c);
	}
}, wi = class {
	constructor({ getHooks: e, refresh: t, onAction: n, confirm: r }) {
		this.selectedPresetId = null, this._getHooks = e, this._refresh = t, this._onAction = n, this.statesEditor = new Ci({
			getHooks: e,
			refresh: t,
			confirm: r
		}), this.sequenceEditor = new Si({
			getHooks: e,
			refresh: t,
			confirm: r,
			renderPanel: (e, t) => this.render(e, t),
			statesHtml: (e, t) => this.statesEditor.html(e, t)
		});
	}
	_getAllExistingTags(e) {
		let t = /* @__PURE__ */ new Set();
		return e.querySelectorAll(".vn-preset-item[data-tags], .vn-preset-card[data-tags]").forEach((e) => {
			(e.dataset.tags || "").split(",").filter(Boolean).forEach((e) => t.add(e));
		}), [...t].sort();
	}
	_markSelectedItem(e, t) {
		e.querySelectorAll(".vn-preset-item, .vn-preset-card, .vn-tree-preset").forEach((e) => {
			e.classList.toggle("vn-preset-selected", e.dataset.preset === t);
		});
	}
	async select(e, t) {
		this.selectedPresetId = t, this._markSelectedItem(e, t);
		let n = await k.load(t);
		this.render(e, n), this.attachListeners(e);
	}
	render(e, t) {
		let n = e.querySelector(".vn-preset-detail-panel");
		if (!n) return;
		let r = n.closest(".vn-presets-split");
		if (n.hidden = !t, r?.classList.toggle("has-panel", !!t), !t) {
			n.removeAttribute("data-preset-id"), n.removeAttribute("data-preset-name"), n.innerHTML = "";
			return;
		}
		let i = n.dataset.presetId === t.id ? n.querySelector(".vn-panel-body") : null, a = i?.scrollTop ?? 0;
		n.dataset.presetId = t.id, n.dataset.presetName = t.name;
		let o = [...t.tags || []], s = this._getAllExistingTags(e).filter((e) => !o.includes(e)), c = si(t.createdAt || t.savedAt), l = t.updatedAt && t.updatedAt !== t.createdAt ? si(t.updatedAt) : null, u = o.map((e, t) => `<span class="vn-tag-chip vn-tag-chip--rm" data-tag="${m(e)}"><span>${m(e)}</span><button type="button" class="vn-tag-rm-btn" data-index="${t}">×</button></span>`).join(""), d = s.map((e) => `<button type="button" class="vn-panel-tag-suggest" data-tag="${m(e)}">${m(e)}</button>`).join(""), f = rn(t), p = f.map((e, t) => `<span class="vn-scene-chip" title="${m(e.name || e.id)}"><i class="fas fa-map-pin"></i><span>${m(e.name || e.id)}</span><button type="button" class="vn-scene-rm-btn" data-index="${t}">×</button></span>`).join(""), h = k.isSequence(t), g = (e, n, r, i = "") => `<button type="button" class="vn-btn vn-btn-sm ${i} vn-panel-action" data-action="${e}" data-preset="${t.id}"><i class="fas ${n}"></i> ${game.i18n.localize(r)}</button>`, _ = t.steps?.[0] ?? t, v = He(_), y = Object.keys(v).filter((e) => JSON.stringify(_[e]) !== JSON.stringify(v[e])), ee = (y.length ? `<details class="vn-override-info"><summary>${game.i18n.localize("vn.dialog.overridden")}</summary>
            ${y.map((e) => `<div><b>${m(e)}</b> ${m(JSON.stringify(_[e]) ?? "—")} → ${m(JSON.stringify(v[e]) ?? "—")}</div>`).join("")}</details>` : "") + g("launch", "fa-play", "vn.dialog.presetActionLaunch", "vn-btn-accent vn-panel-action--launch"), b = h ? "" : ee + g("preview", "fa-eye-slash", "vn.sequence.preview") + g("edit", "fa-pen-to-square", "vn.dialog.presetActionEdit") + g("load", "fa-upload", "vn.dialog.presetActionLoad") + g("update", "fa-arrows-rotate", "vn.dialog.presetActionUpdate"), te = h ? this.sequenceEditor.optionsHtml(t) : "", ne = h ? this.sequenceEditor.stepsHtml(t) : "", x = `
                <div class="vn-panel-section">
                    <label class="vn-panel-label">${game.i18n.localize("vn.dialog.panelLabelName")}</label>
                    <input type="text" class="vn-panel-name-input" value="${m(t.name)}" autocomplete="off" spellcheck="false">
                </div>`, re = `
                <div class="vn-panel-section">
                    <div class="vn-panel-actions${h ? " vn-panel-actions--compact" : ""}">
                        ${b}
                        ${g("resources", "fa-clipboard-check", "vn.resources.check")}
                        <button type="button" class="vn-btn vn-btn-sm vn-panel-action" data-action="regen" data-preset="${t.id}"><i class="fas fa-camera"></i> ${game.i18n.localize("vn.dialog.presetActionRegen")}</button>
                        <button type="button" class="vn-btn vn-btn-sm vn-panel-action" data-action="macro" data-preset="${t.id}"><i class="fas fa-code"></i> ${game.i18n.localize("vn.dialog.presetActionMacro")}</button>
                        <button type="button" class="vn-btn vn-btn-sm vn-panel-action" data-action="duplicate" data-preset="${t.id}" title="${m(game.i18n.localize("vn.dialog.presetActionDuplicateTitle"))}"><i class="fas fa-clone"></i> ${game.i18n.localize("vn.dialog.presetActionDuplicate")}</button>
                        <button type="button" class="vn-btn vn-btn-sm vn-btn-danger vn-panel-action vn-panel-action--delete" data-action="delete" data-preset="${t.id}"><i class="fas fa-trash"></i> ${game.i18n.localize("vn.dialog.presetActionDelete")}</button>
                    </div>
                </div>`, S = `
                <hr class="vn-panel-section-divider">
                <div class="vn-panel-section">
                    <div class="vn-panel-info">
                        ${t.version ? `<span class="vn-panel-info-row"><i class="fas fa-code-branch"></i><span>v${t.version}</span></span>` : ""}
                        ${c ? `<span class="vn-panel-info-row"><i class="fas fa-calendar-plus"></i><span>${c}</span></span>` : ""}
                        ${l ? `<span class="vn-panel-info-row"><i class="fas fa-calendar-check"></i><span>${l}</span></span>` : ""}
                    </div>
                </div>
                <hr class="vn-panel-section-divider">
                <div class="vn-panel-section">
                    <label class="vn-panel-label">${game.i18n.localize("vn.dialog.panelLabelScenes")} <span class="vn-badge">${f.length}</span></label>
                    <div class="vn-panel-scenes">${p}</div>
                    <button type="button" class="vn-btn vn-btn-sm vn-panel-action vn-panel-scenes-btn" data-action="assign" data-preset="${t.id}"><i class="fas fa-location-dot"></i> ${game.i18n.localize("vn.dialog.presetActionAssign")}</button>
                </div>
                <hr class="vn-panel-section-divider">
                <div class="vn-panel-section">
                    <label class="vn-panel-label">${game.i18n.localize("vn.dialog.panelLabelTags")}</label>
                    <div class="vn-panel-tags-chips">${u}</div>
                    <div class="vn-panel-tag-input-wrap">
                        <i class="fas fa-magnifying-glass"></i>
                        <input type="text" class="vn-panel-tag-input" placeholder="${game.i18n.localize("vn.dialog.tagAddPlaceholder")}" autocomplete="off" spellcheck="false" maxlength="32">
                    </div>
                    ${d ? `<span class="vn-panel-sublabel">${game.i18n.localize("vn.dialog.panelTagsExisting")}</span>` : ""}
                    <div class="vn-panel-tag-dropdown">${d}</div>
                </div>`, C = i?.querySelector(".vn-seqed-defaults")?.open, ie = h ? `<div class="vn-panel-body">
                ${x}${hi(t.journalUuid)}
                ${t.steps?.length ? `<div class="vn-panel-actions vn-seqed-launch">${ee}${g("preview", "fa-eye-slash", "vn.sequence.preview")}</div>` : ""}
                <details class="vn-seqed-defaults"${C ? " open" : ""}>
                    <summary><i class="fas fa-sliders"></i> ${game.i18n.localize("vn.sequence.stepOptions")}</summary>
                    ${te}
                </details>
                ${ne}${re}${S}</div>` : `<div class="vn-panel-body">${x}${hi(t.journalUuid)}
                ${t.thumbnailData ? `<img class="vn-panel-preset-preview" src="${m(t.thumbnailData)}" alt="" loading="lazy" draggable="false">` : ""}
                <div class="vn-panel-section">${this.statesEditor.html(t)}</div>${re}${S}</div>`;
		if (n.innerHTML = `
            <div class="vn-panel-header--preset-detail">
                <span class="vn-panel-title"><i class="fas ${h ? "fa-film" : "fa-pen-to-square"}"></i> ${m(t.name)}</span>
                <button type="button" class="vn-btn vn-btn-xs vn-panel-close-btn" title="${game.i18n.localize("vn.dialog.btnClose")}" aria-label="${game.i18n.localize("vn.dialog.btnClose")}"><i class="fas fa-times vn-panel-close-icon"></i><i class="fas fa-arrow-left vn-panel-back-icon"></i><span class="vn-panel-back-label">${game.i18n.localize("vn.dialog.panelBack")}</span></button>
            </div>
            ${ie}`, h && vi(n, t), a) {
			let e = n.querySelector(".vn-panel-body");
			e && (e.scrollTop = a);
		}
	}
	attachListeners(e) {
		let t = e.querySelector(".vn-preset-detail-panel");
		t && !t._panelListenerAttached && (t._panelListenerAttached = !0, gi(t, (t) => {
			this._getHooks().onSequenceChanged?.(t), this.selectedPresetId === t.id && this.render(e, t);
		}), this.sequenceEditor.attach(t, e), this.statesEditor.attach(t, e), t.addEventListener("click", async (t) => {
			let n = t.target;
			if (n.closest(".vn-panel-close-btn")) {
				this.selectedPresetId = null, this._markSelectedItem(e, null), this.render(e, null);
				return;
			}
			let r = n.closest(".vn-tag-rm-btn");
			if (r) {
				let t = this.selectedPresetId;
				if (!t) return;
				let n = await k.load(t);
				if (!n) return;
				let i = [...n.tags || []];
				i.splice(Number(r.dataset.index), 1);
				let a = await k.setTags(t, i);
				a && this._refresh(e, a);
				return;
			}
			let i = n.closest(".vn-scene-rm-btn");
			if (i) {
				let t = this.selectedPresetId, n = t ? await k.load(t) : null;
				if (!n) return;
				let r = await k.setScenes(t, rn(n).filter((e, t) => t !== Number(i.dataset.index)));
				r && (this._refresh(e, r), this._getHooks().onChanged?.(e));
				return;
			}
			let a = n.closest(".vn-panel-tag-suggest");
			if (a) {
				let t = this.selectedPresetId;
				if (!t) return;
				let n = a.dataset.tag, r = await k.load(t);
				if (!r) return;
				let i = [...r.tags || []];
				if (!i.includes(n)) {
					i.push(n);
					let r = await k.setTags(t, i);
					r && this._refresh(e, r);
				}
				return;
			}
			let o = n.closest(".vn-panel-action[data-action]");
			o && await this._onAction(o.dataset.action, o.dataset.preset, o, e);
		}), t.addEventListener("input", (n) => {
			let r = n.target;
			if (!r.classList.contains("vn-panel-tag-input")) return;
			let i = r.value.trim().toLowerCase(), a = new Set([...t.querySelectorAll(".vn-panel-tags-chips .vn-tag-chip span")].map((e) => e.textContent.trim())), o = this._getAllExistingTags(e).filter((e) => !a.has(e)), s = i ? o.filter((e) => e.toLowerCase().includes(i)) : o, c = t.querySelector(".vn-panel-tag-dropdown");
			c && (c.innerHTML = s.map((e) => `<button type="button" class="vn-panel-tag-suggest" data-tag="${m(e)}">${m(e)}</button>`).join(""));
		}), t.addEventListener("keydown", async (t) => {
			let n = t.target;
			if (n.classList.contains("vn-panel-tag-input")) {
				if (t.key !== "Enter") return;
				t.preventDefault();
				let r = this.selectedPresetId;
				if (!r) return;
				let i = n.value.trim().replace(/,+/g, ""), a = this._getAllExistingTags(e).find((e) => e.toLowerCase() === i.toLowerCase()) ?? i.toLowerCase().replace(/\s+/g, "-").slice(0, 32);
				if (!a) return;
				let o = await k.load(r);
				if (!o) return;
				let s = [...o.tags || []];
				s.includes(a) || s.push(a), n.value = "";
				let c = await k.setTags(r, s);
				c && this._refresh(e, c), e.querySelector(".vn-preset-detail-panel")?.querySelector(".vn-panel-tag-input")?.focus();
			} else if (n.classList.contains("vn-panel-name-input")) {
				if (t.key === "Enter") t.preventDefault(), n.blur();
				else if (t.key === "Escape") {
					t.preventDefault();
					let e = await k.load(this.selectedPresetId);
					e && (n.value = e.name), n.blur();
				}
			}
		}), t.addEventListener("blur", async (t) => {
			let n = t.target;
			if (!n.classList.contains("vn-panel-name-input")) return;
			let r = this.selectedPresetId;
			if (!r) return;
			let i = await k.load(r);
			if (!i) return;
			let a = n.value.trim();
			if (a && a !== i.name) {
				let t = await k.rename(r, a);
				t && this._refresh(e, t);
			}
		}, { capture: !0 }), t.addEventListener("contextmenu", async (t) => {
			let n = t.target;
			if (!n.closest(".vn-panel-tags-chips")) return;
			let r = n.closest(".vn-tag-chip");
			if (!r) return;
			t.preventDefault();
			let i = this.selectedPresetId;
			if (!i) return;
			let a = r.dataset.tag, o = await k.load(i);
			if (!o) return;
			let s = await k.setTags(i, (o.tags || []).filter((e) => e !== a));
			s && this._refresh(e, s);
		}));
	}
	refresh(e, t) {
		if (this.selectedPresetId) {
			let n = t.find((e) => e.id === this.selectedPresetId);
			n ? (this._markSelectedItem(e, this.selectedPresetId), this.render(e, n)) : (this.selectedPresetId = null, this.render(e, null));
		}
		this.attachListeners(e);
	}
};
// scripts/visual-dialog/presets/vn-preset-resources.ts
async function Ti(e, t, n = !0) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), o = e.map((e) => {
		let t = [];
		function o(e, o, c) {
			let l = (e, n, r) => t.push({
				kind: e,
				resource: n,
				step: o,
				state: c,
				name: r
			});
			function u(e, t, n) {
				t && t !== "none" && !t.startsWith("data:") && (r.has(t) || r.set(t, {
					value: t,
					status: "unknown"
				}), l(e, r.get(t), n));
			}
			function d(e, t, n, r) {
				i.has(t) || i.set(t, {
					value: t,
					status: n ? "ok" : "missing"
				}), l(e, i.get(t), r);
			}
			u("background", e.background), n && u("thumbnail", e.thumbnailData);
			for (let [t, n] of Object.entries(e.portraitImages ?? {})) u("portrait", n, e.portraitNames?.[t]);
			for (let t of e.overlays ?? []) t.type !== "text" && u("overlay", t.src, t.name);
			let f = [
				...e.leftIds ?? [],
				...e.centerIds ?? [],
				...e.rightIds ?? [],
				...e.presetActors ?? []
			];
			for (let t of new Set(f)) {
				let n = s(t), r = a(n), i = r ? game.actors.get(r) : globalThis.canvas?.tokens?.get(n)?.actor ?? game.scenes?.find((e) => !!e.tokens?.get(n))?.tokens.get(n)?.actor, o = i?.name || e.portraitNames?.[t];
				d(r ? "actor" : "token", r ? `Actor.${r}` : `Token.${n}`, !!i, o), i && u("portrait", i.img || i.prototypeToken?.texture?.src, o);
			}
			for (let t of ["music", "sound"]) for (let n of (t === "music" ? D(e) : e.soundCues ?? []).flatMap(un)) {
				let e = jt(n);
				if (e) {
					u(t, e);
					continue;
				}
				let r = dt(n)?.sound;
				d(t, n, !!r?.path, r?.name), u(t, r?.path, r?.name);
			}
		}
		function c(e, t) {
			o(e, t);
			for (let n of e.states ?? []) o(n, t, n.name || n.id);
		}
		return c(e), e.steps?.forEach((e, t) => c(e, t + 1)), {
			preset: e,
			uses: t
		};
	}), c = r.values();
	async function l() {
		for (let e of c) {
			if (t?.aborted) return;
			try {
				let n = new URL(e.value, document.baseURI);
				if (n.origin !== location.origin) continue;
				let r = AbortSignal.timeout(5e3), i = await fetch(n, {
					method: "HEAD",
					mode: "same-origin",
					redirect: "error",
					signal: t ? AbortSignal.any([t, r]) : r
				});
				[
					403,
					404,
					410
				].includes(i.status) ? e.status = "missing" : i.ok && !i.headers.get("Content-Type")?.startsWith("text/html") && (e.status = "ok");
			} catch {}
		}
	}
	return await Promise.all(Array.from({ length: Math.min(6, r.size) }, l)), {
		entries: o,
		resources: [...i.values(), ...r.values()]
	};
}
// scripts/visual-dialog/dialog/presets/vn-resource-report.ts
var Z = (e) => game.i18n.localize(`vn.resources.${e}`), Ei = [
	"missing",
	"unknown",
	"ok"
];
function Di({ entries: e, resources: t }) {
	let n = game.i18n.format("vn.resources.summary", {
		presets: e.length,
		total: t.length
	}), r = Ei.map((e) => `<span data-status="${e}">${Z(e)} <b>${t.filter((t) => t.status === e).length}</b></span>`), i = e.map(({ preset: t, uses: n }) => {
		let r = [...A.getPath(t.folderId).map((e) => e.name), t.name].join(" / "), i = Ei.findIndex((e) => n.some((t) => t.resource.status === e)), a = /* @__PURE__ */ new Set();
		for (let e of Ei) for (let { resource: t, kind: r, step: i, state: o, name: s } of n) {
			if (t.status !== e) continue;
			let n = [
				i && game.i18n.format("vn.resources.step", { number: i }),
				o && game.i18n.format("vn.resources.state", { name: o }),
				Z(r),
				s
			].filter(Boolean).join(" · ");
			a.add(`<li><span data-status="${e}">${Z(e)}</span> ${m(n)}<div>${m(t.value)}</div></li>`);
		}
		let o = Ei[i] ?? "ok";
		return {
			rank: i < 0 ? Ei.length : i,
			html: `<details ${o !== "ok" || e.length === 1 ? "open" : ""}>
            <summary><span data-status="${o}">${a.size ? Z(o) : "—"}</span> ${m(r)}</summary>
            <ul>${[...a].join("")}</ul></details>`
		};
	});
	return i.sort((e, t) => e.rank - t.rank), `<strong>${n}</strong><div class="vn-resource-counts">${r.join("")}</div>
        <small>${Z("note")}</small><div class="vn-resource-results">${i.map((e) => e.html).join("")}</div>`;
}
async function Oi(e = {}) {
	let t = new AbortController();
	try {
		await C({
			window: {
				title: Z("title"),
				icon: "fas fa-clipboard-check"
			},
			classes: ["vn-confirm-dialog", "vn-resource-dialog"],
			position: { width: 610 },
			content: `<div class="vn-resource-report" aria-live="polite">${Z("pending")}</div>`,
			buttons: [{
				action: "close",
				label: game.i18n.localize("vn.dialog.btnClose"),
				default: !0
			}]
		}, { onRender: async (n) => {
			let r = n.element.querySelector(".vn-resource-report"), i = A.getAll(), a = Object.values(await k.getAll()).filter((t) => e.presetId ? t.id === e.presetId : !e.folderId || t.folderId && (t.folderId === e.folderId || A._isDescendant(i, t.folderId, e.folderId)));
			if (!a.length) {
				r.textContent = Z("empty");
				return;
			}
			let o = await Ti(a, t.signal);
			t.signal.aborted || (r.innerHTML = Di(o));
		} });
	} catch (e) {
		console.error("VN: resource check failed", e), ui.notifications.error(Z("error"));
	} finally {
		t.abort();
	}
}
// scripts/visual-dialog/dialog/presets/vn-presets-manager.ts
var Q = m;
function ki(e) {
	console.error("VN: library change failed", e), ui.notifications.error(game.i18n.localize("vn.dialog.libraryWriteError"));
}
var Ai = class {
	_browser;
	constructor() {
		this._hooks = null, this._tags = new mi({
			onFilter: (e) => this._browser.filter(e),
			onRefresh: (e, t) => this.refresh(e, t),
			confirm: (...e) => this._confirmDialog(...e)
		}), this._browser = new pi(this._tags, (e) => this.refresh(e)), this._panel = new wi({
			getHooks: () => this._hooks ?? {},
			refresh: (e, t) => this.refresh(e, t),
			onAction: (...e) => this._handlePresetAction(...e),
			confirm: (...e) => this._confirmDialog(...e)
		});
	}
	_confirmDialog(e, t, n, r) {
		return foundry.applications.api.DialogV2.confirm({
			window: { title: e },
			classes: ["vn-confirm-dialog"],
			content: t,
			yes: {
				label: n,
				icon: r
			},
			no: { label: game.i18n.localize("vn.dialog.btnCancel") }
		});
	}
	generateTab(e) {
		return this._panel.selectedPresetId = null, this._browser.render(e);
	}
	async showStep(e, t, n, r) {
		await this._panel.select(e, t);
		let i = [...e.querySelectorAll(".vn-seqed-step")].find((e) => e.dataset.stepId === n);
		if (!i) return ui.notifications.warn(game.i18n.localize("vn.sequence.editLost"));
		i.scrollIntoView({ block: "nearest" }), r === "settings" ? i.querySelector(".vn-seqed-settings").hidden && i.querySelector("[data-step-action=\"settings\"]").click() : r === "load" ? i.querySelector("[data-step-action=\"load\"]").click() : i.querySelector("[data-step-action=\"load\"]").focus({ preventScroll: !0 });
	}
	saveFormToStep(e, t) {
		return this._panel.sequenceEditor.saveFormToStep(e, t);
	}
	showPreset(e, t) {
		return this._panel.select(e, t);
	}
	async saveFormToState(e, t, n) {
		let r = await k.load(t), i = r?.states?.find((e) => e.id === n);
		if (!r || k.isSequence(r) || !i) return ui.notifications.warn(game.i18n.localize("vn.dialog.presetEditLost")), !1;
		let a = this._hooks.gatherState(e), o = a.toPayload(), s = await k.makeState({
			...o,
			thumbnailData: o.background === i.background ? i.thumbnailData : void 0
		}, i.name);
		s.id = i.id;
		let c = this._hooks.sceneLifetime?.();
		return !await k.saveSceneState(t, null, s).catch((e) => {
			ki(e);
		}) || !e.isConnected || c !== this._hooks.sceneLifetime?.() ? !1 : (this._hooks.syncPresetActors?.(a.presetActors), this.refresh(e), !0);
	}
	async saveFormToPreset(e, t) {
		let n = this._hooks.gatherState(e), r = this._hooks.sceneLifetime?.(), i = await k.update(t, n).catch((e) => {
			ki(e);
		});
		return i === null && ui.notifications.warn(game.i18n.localize("vn.dialog.presetEditLost")), !i || !e.isConnected || r !== this._hooks.sceneLifetime?.() ? !1 : (this._hooks.syncPresetActors?.(n.presetActors), this.refresh(e, i), !0);
	}
	dispose(e) {
		this._browser.dispose(e), clearTimeout(e?._vnStoreTimer), e?._vnStoreHook != null && Hooks.off("vnStoreChanged", e._vnStoreHook), e && (e._vnStoreHook = null);
	}
	attachListeners(e, t = {}) {
		this._hooks = t, this._attachControlListeners(e), this._attachItemListeners(e), this._panel.attachListeners(e);
	}
	_attachControlListeners(e) {
		if (e._presetControlsAttached) return;
		e._presetControlsAttached = !0, e.querySelector(".vn-organize")?.addEventListener("click", () => this._organize(e)), this._browser.attachListeners(e), e.addEventListener("click", (t) => {
			let n = e.querySelector(".vn-preset-menu[open]"), r = t.target;
			n && (r.closest(".vn-menu-item") || !n.contains(r)) && n.removeAttribute("open");
		}), e.querySelector(".vn-preset-clear-all")?.addEventListener("click", async (t) => {
			t.preventDefault();
			let n = await k.getAll(), r = Object.keys(n).length, i = JSON.stringify(n);
			r && await this._confirmDialog(game.i18n.localize("vn.dialog.deleteAllPresetsTitle"), `<p>${game.i18n.format("vn.dialog.deleteAllPresetsConfirm", { count: r })}</p>`, game.i18n.localize("vn.dialog.btnDeleteAll"), "fas fa-trash-can") && (await k.clearAll(i) || ui.notifications.warn(game.i18n.localize("vn.dialog.ioCollectionChanged")), this.refresh(e), this._hooks.onChanged?.(e));
		}), e.querySelector(".vn-preset-thumb-folder")?.addEventListener("click", (t) => {
			t.preventDefault(), this._pickThumbnailFolder(e);
		}), e.querySelector(".vn-preset-thumb-folder-reset")?.addEventListener("click", async (e) => {
			e.preventDefault(), await game.settings.set(E, "thumbnailFolder", ""), ui.notifications.info(game.i18n.format("vn.dialog.thumbFolderSet", { folder: Q(k.thumbnailDir()) }));
		}), e._vnStoreHook ||= Hooks.on("vnStoreChanged", ({ remote: t }) => {
			e.isConnected ? t && (clearTimeout(e._vnStoreTimer), e._vnStoreTimer = setTimeout(() => {
				e.querySelector(".vn-preset-list input:focus, .vn-preset-detail-panel input:focus, .vn-preset-detail-panel textarea:focus, .vn-preset-detail-panel select:focus") || this.refresh(e);
			}, 400)) : (Hooks.off("vnStoreChanged", e._vnStoreHook), e._vnStoreHook = null);
		});
		let t = e.querySelector("#vn-preset-scene-pin");
		t?.addEventListener("click", (e) => {
			e.preventDefault(), t.classList.toggle("active");
			let n = t.classList.contains("active"), r = t.dataset.sceneName;
			t.title = n ? game.i18n.format("vn.dialog.pinToScene", { sceneName: r }) : game.i18n.localize("vn.dialog.savePinWithoutScene");
		}), e.querySelector(".vn-preset-save-btn")?.addEventListener("click", async (t) => {
			t.preventDefault();
			let n = e.querySelector("#vn-preset-name"), r = n?.value?.trim();
			if (!r) return;
			let i = e.querySelector("#vn-preset-scene-pin")?.classList.contains("active") ?? !0, a = this._hooks.gatherState(e), o = this._browser.saveOptions(), s = this._hooks.sceneLifetime?.(), c = await k.save(r, a, i, o).catch(ki);
			c && e.isConnected && s === this._hooks.sceneLifetime?.() && (this._hooks.syncPresetActors?.(a.presetActors), this._hooks.onPresetCreated?.(c), n.value = "", this.refresh(e));
		}), e.querySelector(".vn-preset-new-seq-btn")?.addEventListener("click", (t) => {
			t.preventDefault(), this._createSequence(e);
		});
		let n = e.querySelector(".vn-preset-from-scenes");
		n?.addEventListener("click", async () => {
			if (!game.user.isGM) return;
			n.disabled = !0;
			let t = this._browser.destination;
			try {
				let n = await Qr.pickForCreation();
				if (!n) return;
				let { created: r, limited: i } = await k.createFromScenes(n, t);
				if (ui.notifications.info(game.i18n.format("vn.scenePicker.created", { count: r.length })), i && ui.notifications.warn(game.i18n.format("vn.scenePicker.limited", { count: i })), !e.isConnected) return;
				await this.refresh(e), await this._panel.select(e, r[0].id);
			} catch (e) {
				ki(e);
			} finally {
				n.disabled = !1;
			}
		});
		let r = e.querySelector(".vn-preset-effect-test-btn");
		r?.addEventListener("click", async (t) => {
			t.preventDefault(), r.disabled = !0;
			try {
				await this._createSequence(e, { effectTest: !0 });
			} catch (e) {
				console.error("Player Queue | Effect test preset creation failed", e), ui.notifications.error(game.i18n.localize("vn.sequence.effectTestFailed"));
			} finally {
				r.disabled = !1;
			}
		}), e.querySelector(".vn-preset-check-all")?.addEventListener("click", () => Oi());
		let i = e.querySelector(".vn-preset-regen-all");
		i?.addEventListener("click", async (t) => {
			t.preventDefault(), i.disabled = !0;
			let n = await k.regenerate();
			ui.notifications.info(game.i18n.format("vn.dialog.presetRegenerated", { count: n })), this.refresh(e), this._hooks.onChanged?.(e), i.disabled = !1;
		});
	}
	async _pickThumbnailFolder(e) {
		let t = S(), n = k.thumbnailDir();
		new t({
			type: "folder",
			current: n,
			callback: async (t) => {
				let r = String(t || "").trim();
				if (!r || r === n || (await game.settings.set(E, "thumbnailFolder", r), ui.notifications.info(game.i18n.format("vn.dialog.thumbFolderSet", { folder: Q(r) })), !await this._confirmDialog(game.i18n.localize("vn.dialog.thumbFolderRebuildTitle"), `<p>${game.i18n.format("vn.dialog.thumbFolderRebuildConfirm", { folder: Q(r) })}</p>`, game.i18n.localize("vn.dialog.btnRegenAll"), "fas fa-camera"))) return;
				let i = await k.regenerate();
				ui.notifications.info(game.i18n.format("vn.dialog.presetRegenerated", { count: i })), this.refresh(e), this._hooks.onChanged?.(e);
			}
		}).browse(n);
	}
	_attachItemListeners(e) {
		let t = e.querySelector(".vn-preset-list");
		if (!t || t._presetItemListenerAttached) return;
		t._presetItemListenerAttached = !0, t.addEventListener("click", async (n) => {
			let r = n.target;
			if (r.closest(".vn-group-scope")) return;
			if (n.preventDefault(), n.stopPropagation(), r.closest(".vn-preset-reset-results")) {
				this._browser.resetFilters(e);
				return;
			}
			let i = r.closest(".vn-tree-toggle");
			if (i) {
				i.setAttribute("aria-expanded", String(i.getAttribute("aria-expanded") !== "true"));
				return;
			}
			let a = r.closest(".vn-tree-preset");
			if (a) {
				let n = a.closest(".vn-tree-branch")?.dataset.folderId || null;
				n !== this._browser.currentFolderId && (this._browser.currentFolderId = n, await this.refresh(e)), await this._panel.select(e, a.dataset.preset), t.querySelector(".vn-folder-contents .vn-preset-selected")?.scrollIntoView({ block: "nearest" }), t.querySelector(".vn-tree-preset.vn-preset-selected")?.focus({ preventScroll: !0 });
				return;
			}
			let o = r.closest(".vn-folder-breadcrumb-seg, .vn-folder-link");
			if (o) {
				this._browser.currentFolderId = o.dataset.folderId || null, await this.refresh(e), o.classList.contains("vn-folder-link") && t.querySelector(".vn-folder-link[aria-current=true]")?.focus();
				return;
			}
			let s = r.closest(".vn-folder-check-btn");
			if (s?.dataset.folderId) {
				await Oi({ folderId: s.dataset.folderId });
				return;
			}
			let c = r.closest(".vn-folder-new-btn");
			if (c) {
				let n = (c.dataset.folderId ?? this._browser.currentFolderId) || null, r = await this._promptFolderName(game.i18n.localize("vn.folders.createFolderTitle"));
				if (r) {
					let i = await A.create(r, n);
					c.parentElement?.querySelector(".vn-tree-toggle")?.setAttribute("aria-expanded", "true"), await this.refresh(e), t.querySelector(`.vn-folder-link[data-folder-id="${CSS.escape(i.id)}"]`)?.focus();
				}
				return;
			}
			let l = r.closest(".vn-folder-fav-btn");
			if (l) {
				await A.toggleFavorite(l.dataset.folderId), this.refresh(e);
				return;
			}
			let u = r.closest(".vn-folder-rename-btn");
			if (u) {
				let t = u.dataset.folderId, n = A.get(t);
				if (!n) return;
				let r = u.closest(".vn-folder-item")?.querySelector(".vn-folder-item-name");
				r && ci(r, n.name, "folder", async (n) => {
					await A.rename(t, n), await this.refresh(e);
				});
				return;
			}
			let d = r.closest(".vn-folder-delete-btn");
			if (d) {
				let t = d.dataset.folderId, n = A.get(t);
				if (!n || !await this._confirmDialog(game.i18n.localize("vn.folders.deleteFolderTitle"), `<p>${game.i18n.format("vn.folders.deleteFolderConfirm", { name: Q(n.name) })}</p>`, game.i18n.localize("vn.dialog.btnDelete"), "fas fa-trash")) return;
				try {
					await A.delete(t);
				} catch (t) {
					ki(t), this.refresh(e);
					return;
				}
				this._browser.currentFolderId === t && (this._browser.currentFolderId = n.parentId || null), this.refresh(e);
				return;
			}
			let f = r.closest(".vn-folder-fav-shortcut");
			if (f) {
				this._browser.currentFolderId = f.dataset.folderId || null, this.refresh(e);
				return;
			}
			let p = r.closest(".vn-folder-item");
			if (p && !r.closest("button, input")) {
				let n = document.activeElement === p;
				this._browser.currentFolderId = p.dataset.folderId || null, await this.refresh(e), n && t.querySelector(".vn-folder-item, .vn-preset-item, .vn-preset-card")?.focus();
				return;
			}
			let m = r.closest(".vn-tag-chip[data-tag]");
			if (m) {
				this._tags._toggleTagFilter(e, m.dataset.tag);
				return;
			}
			let h = r.closest(".vn-preset-action[data-action]");
			if (h) {
				await this._handlePresetAction(h.dataset.action, h.dataset.preset, h, e);
				return;
			}
			let g = r.closest(".vn-preset-group-delete");
			if (g) {
				await this._handleGroupDelete(g, e);
				return;
			}
			let _ = r.closest(".vn-preset-group-regen");
			if (_) {
				await this._handleGroupRegen(_, e);
				return;
			}
			let v = r.closest(".vn-preset-item, .vn-preset-card");
			v?.dataset.preset && this._panel.select(e, v.dataset.preset);
		}), t.addEventListener("dragstart", (e) => {
			let t = e.target.closest(".vn-folder-item, .vn-folder-link[draggable=true]");
			if (t) {
				e.dataTransfer.setData("text/plain", "folder:" + t.dataset.folderId), e.dataTransfer.effectAllowed = "move";
				return;
			}
			let n = e.target.closest(".vn-preset-item[draggable], .vn-preset-card[draggable], .vn-tree-preset");
			n && (e.dataTransfer.setData("text/plain", "preset:" + n.dataset.preset), e.dataTransfer.effectAllowed = "move");
		});
		let n = (e) => e.target.closest(".vn-folder-item, .vn-folder-breadcrumb-seg, .vn-tree-row");
		t.addEventListener("dragover", (e) => {
			let t = n(e);
			t && (e.preventDefault(), t.classList.add("--drag-over"));
		}), t.addEventListener("dragleave", (e) => {
			n(e)?.classList.remove("--drag-over");
		}), t.addEventListener("drop", async (t) => {
			t.preventDefault();
			let r = n(t);
			if (!r) return;
			let i = r.closest("[data-folder-id]")?.dataset.folderId || null;
			r.classList.remove("--drag-over");
			let a = t.dataTransfer.getData("text/plain");
			if (a) {
				if (a.startsWith("folder:")) {
					let e = a.slice(7);
					if (e === i) return;
					await A.move(e, i);
				} else if (a.startsWith("preset:")) {
					let e = a.slice(7);
					await k.setFolder(e, i);
				}
				r.querySelector(".vn-tree-toggle")?.setAttribute("aria-expanded", "true"), this.refresh(e);
			}
		});
	}
	async _handlePresetAction(e, t, n, r) {
		switch (e) {
			case "resources": return Oi({ presetId: t });
			case "preview":
			case "launch": {
				let n = await k.load(t);
				n && this._hooks.launchScene(n, null, e === "preview");
				break;
			}
			case "load": {
				let e = await k.load(t);
				e && this._hooks.applyPreset(r, e);
				break;
			}
			case "update": {
				let e = n.closest("[data-preset-name]")?.dataset.presetName || "";
				if (!await this._confirmDialog(game.i18n.localize("vn.dialog.updatePresetTitle"), `<p>${game.i18n.format("vn.dialog.updatePresetConfirm", { name: Q(e) })}</p>`, game.i18n.localize("vn.dialog.btnUpdate"), "fas fa-arrows-rotate")) return;
				await this.saveFormToPreset(r, t);
				break;
			}
			case "edit": {
				let e = await k.load(t);
				if (!e || k.isSequence(e) || !await this._hooks.canLoadStep?.()) return;
				this._hooks.beginPresetEdit(r, e);
				break;
			}
			case "rename":
				this._handlePresetRename(n, t, r);
				break;
			case "delete": {
				let e = n.closest("[data-preset-name]")?.dataset.presetName || "";
				if (!await this._confirmDialog(game.i18n.localize("vn.dialog.deletePresetTitle"), `<p>${game.i18n.format("vn.dialog.deletePresetConfirm", { name: Q(e) })}</p>`, game.i18n.localize("vn.dialog.btnDelete"), "fas fa-trash")) return;
				await k.delete(t), this.refresh(r);
				break;
			}
			case "duplicate": {
				let e = await k.load(t);
				if (!e) return;
				let n = await k.duplicate(t, game.i18n.format("vn.dialog.presetCopyName", { name: e.name }));
				if (!n) return;
				await this.refresh(r), await this._panel.select(r, n.id), ui.notifications.info(game.i18n.format("vn.dialog.presetDuplicated", { name: n.name }));
				break;
			}
			case "macro": {
				let e = await k.load(t);
				if (!e) return;
				let n = `// ${e.name}\nawait window.launchVNPreset("${e.id}");`, r = e.background && e.background !== "none", i = new foundry.applications.api.DialogV2({
					window: { title: game.i18n.format("vn.dialog.macroDialogTitle", { name: e.name }) },
					classes: ["vn-confirm-dialog"],
					content: `<div class="vn-macro-export">
                        <p class="vn-macro-hint">${game.i18n.localize("vn.dialog.macroDialogHint")}</p>
                        <div class="vn-macro-code-row">
                            <textarea readonly class="vn-macro-code" rows="2" spellcheck="false">${Q(n)}</textarea>
                            <button type="button" class="vn-btn vn-btn-accent vn-macro-copy-btn" title="${game.i18n.localize("vn.dialog.macroCopyBtn")}"><i class="fas fa-copy"></i></button>
                        </div>
                        ${r ? `<button type="button" class="vn-btn vn-btn-accent vn-macro-icon-btn"><i class="fas fa-image"></i> ${game.i18n.localize("vn.dialog.macroCreateWithIcon")}</button>` : ""}
                    </div>`,
					buttons: [{
						action: "close",
						label: game.i18n.localize("vn.dialog.btnClose"),
						default: !0
					}],
					rejectClose: !1
				});
				i.render({ force: !0 }).then(() => {
					let t = i.element?.querySelector(".vn-macro-copy-btn"), r = i.element?.querySelector(".vn-macro-code");
					t?.addEventListener("click", async () => {
						await navigator.clipboard.writeText(n), ui.notifications.info(game.i18n.localize("vn.dialog.macroCopied"));
					}), r?.addEventListener("click", () => r.select());
					let a = i.element?.querySelector(".vn-macro-icon-btn");
					a?.addEventListener("click", async () => {
						a.disabled = !0, a.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${game.i18n.localize("vn.dialog.macroIconGenerating")}`;
						try {
							let t = await k._makeIcon(e.background);
							await Macro.create({
								name: e.name,
								type: "script",
								command: n,
								img: t
							}), ui.notifications.info(game.i18n.format("vn.dialog.macroCreated", { name: e.name })), i.close();
						} catch (e) {
							console.error("VN: Failed to create macro with icon:", e), ui.notifications.error(game.i18n.localize("vn.dialog.macroCreateFailed")), a.disabled = !1, a.innerHTML = `<i class="fas fa-image"></i> ${game.i18n.localize("vn.dialog.macroCreateWithIcon")}`;
						}
					});
				});
				break;
			}
			case "assign": {
				let e = await k.load(t);
				if (!e) return;
				let n = await Qr.pick({
					title: game.i18n.format("vn.scenePicker.title", { presetName: e.name }),
					linked: rn(e)
				});
				if (!n) return;
				let i = await k.setScenes(t, n);
				this.refresh(r, i), this._hooks.onChanged?.(r);
				break;
			}
			case "regen": n.disabled = !0, await k.regenerate([t]), ui.notifications.info(game.i18n.localize("vn.dialog.presetRegeneratedOne")), this.refresh(r), this._hooks.onChanged?.(r);
		}
	}
	_handlePresetRename(e, t, n) {
		let r = e.closest(".vn-preset-item, .vn-preset-card"), i = r?.querySelector(".vn-preset-name, .vn-preset-card-name");
		r && i && ci(i, r.dataset.presetName, "preset", async (e) => {
			let r = await k.rename(t, e);
			await this.refresh(n, r);
		});
	}
	async _organize(e) {
		let t = (e) => game.i18n.localize(e), n = new Map([...e.querySelectorAll(".vn-preset-item, .vn-preset-card")].filter((e) => e.style.display !== "none").map((e) => [e.dataset.preset, e.dataset.presetName]));
		if (!n.size) return;
		let r = Object.values(A.getAll()).map((e) => `<option value="${Q(e.id)}">${Q(A.getPath(e.id).map((e) => e.name).join(" / "))}</option>`).join(""), i, a = await C({
			window: { title: t("vn.dialog.organize") },
			classes: ["vn-confirm-dialog"],
			content: `<div style="max-height:40vh;overflow:auto">${[...n].map(([e, t]) => `<label style="display:flex"><input type="checkbox" class="vn-bulk-id" value="${Q(e)}">${Q(t)}</label>`).join("")}</div>
                <select class="vn-bulk-folder"><option value="">${t("vn.dialog.keepFolder")}</option><option value="/">${t("vn.folders.breadcrumbRoot")}</option>${r}</select>
                <input type="text" class="vn-bulk-tags" placeholder="${t("vn.dialog.addTags")}">`,
			buttons: [{
				action: "save",
				label: t("vn.dialog.btnSavePreset")
			}, {
				action: "cancel",
				label: t("vn.dialog.btnCancel")
			}]
		}, {
			onRender: (e) => {
				i = e.element;
			},
			onSubmit: (e) => e === "save" && {
				ids: [...i.querySelectorAll(".vn-bulk-id:checked")].map((e) => e.value),
				folder: i.querySelector(".vn-bulk-folder").value,
				tags: i.querySelector(".vn-bulk-tags").value.split(",").map((e) => e.trim()).filter(Boolean)
			}
		});
		a && a.ids.length && (a.folder || a.tags.length) && (await k.organize(a.ids, a.folder === "/" ? null : a.folder || void 0, a.tags), await this.refresh(e), this._hooks.onChanged?.(e));
	}
	_groupIds(e) {
		let t = e.closest(".vn-preset-scene-group"), n = t.querySelector(".vn-group-scope")?.value === "all";
		return new Set([...t.querySelectorAll(".vn-preset-item, .vn-preset-card")].filter((e) => n || e.style.display !== "none").map((e) => e.dataset.preset));
	}
	async _handleGroupDelete(e, t) {
		let n = e.dataset.groupKey, r = n || game.i18n.localize("vn.dialog.noScene"), i = this._groupIds(e), a = Object.values(await k.getAll()).filter((e) => {
			if (!i.has(e.id)) return !1;
			let t = b(e);
			return n ? t.includes(n) : !t.length;
		}), o = a.filter((e) => b(e).length > 1).length, s = a.length - o, c = (e) => a.filter((t) => b(t).length > 1 === e).map((e) => Q(e.name)).join(", ");
		await this._confirmDialog(game.i18n.localize("vn.dialog.deleteGroupDialogTitle"), `<p>${game.i18n.format("vn.dialog.deleteGroupConfirm", {
			count: s,
			label: Q(r)
		})}</p><p>${c(!1)}</p>${o ? `<p>${game.i18n.format("vn.dialog.deleteGroupShared", { count: o })}</p><p>${c(!0)}</p>` : ""}`, game.i18n.localize("vn.dialog.btnDeleteGroup"), "fas fa-trash-can") && (await k.deleteGroup(n, new Map(a.map((e) => [e.id, JSON.stringify(b(e))]))), this.refresh(t), this._hooks.onChanged?.(t));
	}
	async _handleGroupRegen(e, t) {
		e.disabled = !0;
		let n = [...this._groupIds(e)];
		if (!n.length) {
			e.disabled = !1;
			return;
		}
		let r = await k.regenerate(n);
		ui.notifications.info(game.i18n.format("vn.dialog.presetRegenerated", { count: r })), this.refresh(t), this._hooks.onChanged?.(t);
	}
	async _createSequence(e, { effectTest: t = !1 } = {}) {
		let n = e.querySelector("#vn-preset-name"), r = n?.value?.trim();
		if (!r && t && (r = game.i18n.localize("vn.sequence.btnEffectTest")), r ||= await this._promptFolderName(game.i18n.localize("vn.sequence.newTitle"), {
			placeholder: game.i18n.localize("vn.sequence.namePlaceholder"),
			icon: "fas fa-film"
		}), !r) return;
		let i = e.querySelector("#vn-preset-scene-pin")?.classList.contains("active") ?? !0, a = this._browser.saveOptions();
		if (t) {
			let t = ti(this._hooks.gatherState(e), (e) => game.i18n.localize(e), (e, t) => game.i18n.format(e, t));
			a.steps = await Promise.all(t.map((e, t) => k.makeStep(e, { generateThumbnail: t === 0 })));
		}
		let o = await k.createSequence(r, i, a);
		e.isConnected && (n && (n.value = ""), await this.refresh(e), await this._panel.select(e, o.id));
	}
	async _promptFolderName(e, { placeholder: t = game.i18n.localize("vn.folders.folderNamePlaceholder"), icon: n = "fas fa-folder-plus" } = {}) {
		let r = "";
		return C({
			window: { title: e },
			classes: ["vn-confirm-dialog"],
			position: { width: 420 },
			content: `<div style="padding:6px 0"><input type="text" class="vn-folder-name-input" placeholder="${t}" autofocus></div>`,
			buttons: [{
				action: "create",
				label: game.i18n.localize("vn.folders.btnCreate"),
				icon: n,
				default: !0
			}, {
				action: "cancel",
				label: game.i18n.localize("vn.dialog.btnCancel")
			}]
		}, {
			cancelValue: "",
			onSubmit: (e) => e === "create" ? r : "",
			onRender: (e) => {
				let t = e.element?.querySelector(".vn-folder-name-input");
				t && (t.focus(), t.addEventListener("input", (e) => {
					r = e.target.value.trim();
				}));
			}
		});
	}
	async refresh(e, t = null) {
		t ||= await k.getSorted(), this._browser.refreshList(e, t) && (this._attachControlListeners(e), this._attachItemListeners(e), this._panel.refresh(e, t));
	}
}, ji = "vn-presets.json", Mi = "integrations/player-queue";
function Ni(e, t) {
	let n = new Map(t.filter((e) => e?.id).map((e) => [e.id, e])), r = /* @__PURE__ */ new Set();
	for (let t of e) {
		let e = t.folderId;
		for (; e && n.has(e) && !r.has(e);) r.add(e), e = n.get(e).parentId;
	}
	return [...n.values()].filter((e) => r.has(e.id));
}
async function Pi(e) {
	let { resources: t } = await Ti(e, AbortSignal.timeout(5e3), !1);
	return {
		missing: t.filter((e) => e.status === "missing").map((e) => e.value),
		unknown: t.filter((e) => e.status === "unknown").map((e) => e.value)
	};
}
function Fi(e, t, n) {
	if (t !== "folders") return Pe(e, { unique: !0 }).map(({ key: e, presets: t }) => ({
		label: e || game.i18n.localize("vn.dialog.noScene"),
		icon: "fa-map-pin",
		presets: t
	}));
	let r = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = t.folderId && n.has(t.folderId) ? t.folderId : "";
		r.has(e) || r.set(e, []), r.get(e).push(t);
	}
	return [...r.entries()].map(([e, t]) => ({
		label: e ? n.get(e) : game.i18n.localize("vn.dialog.ioNoFolder"),
		icon: e ? "fa-folder" : "fa-folder-open",
		presets: t,
		root: !e
	})).sort((e, t) => Number(e.root) - Number(t.root) || e.label.localeCompare(t.label));
}
var $ = class e {
	static MAX_IMPORT_BYTES = 31457280;
	static async readImportFile(e) {
		if (e.size > this.MAX_IMPORT_BYTES) throw Error(game.i18n.format("vn.dialog.fileTooLarge", { mb: this.MAX_IMPORT_BYTES / 1048576 }));
		let t = this.normalizeSets(JSON.parse(await e.text())), n = {};
		return {
			report: n,
			presets: k.sanitizeImport(t.flatMap((e) => e.presets), n),
			folders: [...new Map(t.flatMap((e) => e.folders).filter((e) => e?.id).map((e) => [e.id, e])).values()]
		};
	}
	static selectionGroups(e, t) {
		let n = /* @__PURE__ */ new Map();
		if (t === "folders") for (let t of new Set(e.map((e) => e.folderId).filter(Boolean))) t && A.get(t) && n.set(t, A.getPath(t).map((e) => e.name).join(" / "));
		return Fi(e, t, n);
	}
	static sameSetName(e, t) {
		return String(e ?? "").trim().toLowerCase() === String(t ?? "").trim().toLowerCase();
	}
	static normalizeSets(e, t = "") {
		let n = e, r = (e) => Array.isArray(e) ? e : e && typeof e == "object" ? Object.values(e) : [];
		return Array.isArray(n?.sets) ? n.sets.filter((e) => e && typeof e == "object").map((e, n) => {
			let i = String(e.name ?? "").trim();
			return {
				name: i || (n === 0 ? t : `${t} ${n + 1}`),
				implicit: !i,
				presets: r(e.presets),
				folders: Array.isArray(e.folders) ? e.folders : []
			};
		}) : [{
			name: t,
			implicit: !0,
			presets: Array.isArray(n) ? n : r(n?.presets),
			folders: Array.isArray(n?.folders) ? n.folders : []
		}];
	}
	static withTags(e, t) {
		let n = Array.isArray(e.tags) ? e.tags : [], r = new Set(n.map((e) => String(e).trim().toLowerCase())), i = t.map((e) => String(e).replace(/[,\s]+/g, " ").trim().slice(0, 48)).filter((e) => e && !r.has(e.toLowerCase()) && r.add(e.toLowerCase()));
		return i.length ? {
			...e,
			tags: [...n, ...i]
		} : e;
	}
	static async readSets(t, n = `${Mi}/${ji}`, { strict: r = !1 } = {}) {
		try {
			let r = await fetch(`modules/${t}/${n}`, { cache: "no-cache" });
			if (r.status === 404) return [];
			if (!r.ok) throw Error(`HTTP ${r.status}`);
			return e.normalizeSets(await r.json(), game.i18n.localize("vn.io.defaultSetName"));
		} catch (e) {
			if (r) throw e;
			return [];
		}
	}
	static async exportToModule(t, n, r, { full: i = !1 } = {}) {
		if (!t.length) throw Error(game.i18n.localize("vn.dialog.selectAtLeastOnePreset"));
		let a = String(r ?? "").trim().slice(0, 80) || game.i18n.localize("vn.io.defaultSetName"), o = `modules/${n}`, s = await e.readSets(n, `${Mi}/${ji}`, { strict: !0 }), c = this.exportFolders(t, i), l = s.findIndex((t) => e.sameSetName(t.name, a)), u = {
			name: l >= 0 ? s[l].name : a,
			presets: t,
			folders: c
		};
		l >= 0 ? s[l] = u : s.push(u);
		try {
			await FilePicker.createDirectory("data", `${o}/integrations`);
		} catch {}
		try {
			await FilePicker.createDirectory("data", `${o}/${Mi}`);
		} catch {}
		let d = JSON.stringify({
			version: 3,
			sets: s
		}, null, 2), f = new Blob([d], { type: "application/json" }), p = new File([f], ji, { type: "application/json" });
		return await FilePicker.upload("data", `${o}/${Mi}`, p, {}), {
			created: l < 0,
			sets: s
		};
	}
	static scanModules() {
		let e = [], t = [...game.modules.values()].filter((e) => e.active);
		for (let n of t) {
			let t = n.flags?.["player-queue"];
			t?.vnPresetsFile && e.push({
				id: n.id,
				title: n.title,
				presetsFile: t.vnPresetsFile,
				nameplate: t.nameplateImage ?? null,
				backgroundFolder: t.backgroundFolder ?? null
			});
		}
		if (!e.length) {
			let e = t.slice(0, 5).map((e) => ({
				id: e.id,
				flags: e.flags
			}));
			console.log("[player-queue] scanModules: no adventure modules found. Check that module.json is saved and Foundry server restarted. Active module flags sample:", e);
		}
		return e;
	}
	static async fetchSets(t, n = `${Mi}/${ji}`) {
		try {
			let r = await e.readSets(t, n, { strict: !0 });
			if (!r.length) throw Error("HTTP 404");
			return r;
		} catch (e) {
			return ui.notifications.error(game.i18n.format("vn.io.loadError", {
				moduleId: t,
				msg: e instanceof Error ? e.message : String(e)
			})), [];
		}
	}
	static LIBRARY_PATH = `modules/${E}/library`;
	static moduleStatus(e) {
		let t = game.modules.get(e);
		return t ? t.active ? "active" : "inactive" : "missing";
	}
	static async readLibrary() {
		let t = await fetch(`${e.LIBRARY_PATH}/index.json`, { cache: "no-cache" });
		if (t.status === 404) return [];
		if (!t.ok) throw Error(`HTTP ${t.status}`);
		let n = await t.json(), r = Array.isArray(n) ? n : n?.adventures, i = (e) => String(e ?? "").trim(), a = (e) => e && !/^([a-z][a-z0-9+.-]*:|[\\/])/i.test(e) && !e.split(/[\\/]/).includes(".."), o = /* @__PURE__ */ new Map();
		for (let e of Array.isArray(r) ? r : []) {
			let t = {
				id: i(e?.id),
				title: i(e?.title),
				author: i(e?.author),
				description: i(e?.description),
				file: i(e?.file),
				setName: i(e?.setName),
				nameplate: i(e?.nameplateImage),
				backgroundFolder: i(e?.backgroundFolder)
			};
			if (!t.id || !a(t.file)) continue;
			let n = t.id.toLowerCase(), r = o.get(n) ?? {
				id: t.id,
				title: "",
				author: "",
				description: "",
				nameplate: "",
				backgroundFolder: "",
				entries: []
			};
			r.title ||= t.title, r.author ||= t.author, r.description ||= t.description, r.nameplate ||= t.nameplate, r.backgroundFolder ||= t.backgroundFolder, r.entries.push(t), o.set(n, r);
		}
		return [...o.values()].map((e) => ({
			...e,
			title: e.title || game.modules.get(e.id)?.title || e.id
		}));
	}
	static async fetchLibrarySets(t) {
		try {
			let n = game.i18n.localize("vn.io.defaultSetName"), r = [];
			for (let i of t.entries) {
				let t = await fetch(`${e.LIBRARY_PATH}/${i.file}`, { cache: "no-cache" });
				if (!t.ok) throw Error(`${i.file}: HTTP ${t.status}`);
				let a = e.normalizeSets(await t.json(), i.setName || n);
				i.setName && a.length === 1 && (a[0].name = i.setName, a[0].implicit = !1);
				for (let t of a) {
					let n = t.name;
					for (let i = 2; r.some((n) => e.sameSetName(n.name, t.name)); i++) t.name = `${n} (${i})`;
					r.push(t);
				}
			}
			if (!r.length) throw Error("empty");
			return r;
		} catch (e) {
			return ui.notifications.error(game.i18n.format("vn.io.loadError", {
				moduleId: t.id,
				msg: e instanceof Error ? e.message : String(e)
			})), [];
		}
	}
	static async mergeImport(t, n = !1, r = null, { overwriteIds: i = [], replace: a = !1, tags: o = [], expectedCollection: s } = {}) {
		if (!t.length && !a) return 0;
		let c = r?.importFolders && r.folders?.length ? await A.importTree(r.folders) : /* @__PURE__ */ new Map(), l = r === null ? null : (e) => r.importFolders ? e.folderId ? {
			...e,
			folderId: c.get(e.folderId) ?? null
		} : e : {
			...e,
			folderId: null
		}, u = l || o.length ? (t) => e.withTags(l ? l(t) : t, o) : null;
		return k.importMany(t, {
			overwrite: n,
			overwriteIds: i,
			replace: a,
			transform: u,
			expectedCollection: s
		});
	}
	static async classifyImport(e) {
		let t = await k.getAll();
		return {
			fresh: e.filter((e) => !Object.hasOwn(t, e.id)),
			dupes: e.filter((e) => Object.hasOwn(t, e.id))
		};
	}
	static exportFolders(e, t) {
		let n = Object.values(A.getAll());
		return t ? n : Ni(e, n);
	}
	static exportToFile(e, { full: t = !1 } = {}) {
		if (!e.length) return;
		let n = `vn-presets-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`, r = this.exportFolders(e, t), i = JSON.stringify({
			version: 2,
			presets: e,
			folders: r
		}, null, 2), a = new Blob([i], { type: "application/json" }), o = URL.createObjectURL(a), s = document.createElement("a");
		s.href = o, s.download = n, s.style.display = "none", document.body.appendChild(s), s.dispatchEvent(new MouseEvent("click", {
			bubbles: !1,
			cancelable: !0
		})), document.body.removeChild(s), setTimeout(() => URL.revokeObjectURL(o), 1e3);
	}
	static moduleJsonSnippet(e = {}) {
		let t = [`    "vnPresetsFile": "${Mi}/${ji}"`];
		return e.nameplate && t.push(`    "nameplateImage": "${e.nameplate}"`), e.backgroundFolder && t.push(`    "backgroundFolder": "${e.backgroundFolder}"`), `"flags": {\n  "player-queue": {\n${t.join(",\n")}\n  }\n}`;
	}
};
// scripts/visual-dialog/dialog/vn-adventure-io-view.ts
function Ii(e, t, n = !1, r = "detailed") {
	return e.map(({ label: e, icon: i, presets: a }) => {
		let o = r === "compact" ? a.map((e) => Ri(e, t, n)).join("") : a.map((e) => Li(e, t, n)).join("");
		return `<div class="vn-io-scene-group">
            <div class="vn-io-scene-header">
                <label class="vn-io-group-check-label" title="${game.i18n.localize("vn.dialog.selectGroup")}">
                    <input type="checkbox" class="vn-io-group-cb"${n ? " checked" : ""}>
                </label>
                <i class="fas ${i}"></i> ${m(e)}
                <span class="vn-badge">${a.length}</span>
            </div>
            <div class="vn-io-scene-presets ${r === "compact" ? "vn-io-compact" : "vn-io-detailed"}">${o}</div>
        </div>`;
	}).join("");
}
function Li(e, t, n) {
	let r = `${t}-cb-${e.id}`, i = e.thumbnailData || (e.background && e.background !== "none" ? e.background : null), a = i ? `<img class="vn-preset-card-img" src="${m(i)}" loading="lazy" decoding="async" alt="">` : "<div class=\"vn-preset-card-placeholder\"><i class=\"fas fa-film\"></i></div>", o = ni([
		...e.leftIds || [],
		...e.centerIds || [],
		...e.rightIds || []
	], e.portraitImages || {}, e.portraitNames || {});
	return `<label class="vn-io-card" data-preset-id="${e.id}">
        <div class="vn-preset-card-poster">
            ${a}
            ${o}
            <div class="vn-preset-card-footer">
                <div class="vn-preset-card-name" title="${m(e.name)}">${m(e.name)}</div>
            </div>
            <div class="vn-io-card-check-corner">
                <input type="checkbox" class="vn-io-preset-cb" id="${r}" value="${e.id}"${n ? " checked" : ""}>
            </div>
        </div>
    </label>`;
}
function Ri(e, t, n) {
	let r = `${t}-cb-${e.id}`, i = b(e), a = i.length ? `<span class="vn-io-row-scene" title="${m(i.join(", "))}"><i class="fas fa-map-pin"></i>${m(i[0])}${i.length > 1 ? ` +${i.length - 1}` : ""}</span>` : "";
	return `<label class="vn-io-row" data-preset-id="${e.id}">
        <input type="checkbox" class="vn-io-preset-cb" id="${r}" value="${e.id}"${n ? " checked" : ""}>
        <span class="vn-io-row-name" title="${m(e.name)}">${m(e.name)}</span>
        ${a}
    </label>`;
}
function zi(e, t) {
	let n = e.nameplate ? nn(e.nameplate) : null, r = e.backgroundFolder ? e.backgroundFolder.split("/").pop() || e.backgroundFolder : null;
	return [n ? `<button type="button" class="vn-btn vn-btn-xs vn-io-apply-nameplate" ${t} title="${m(game.i18n.format("vn.dialog.setNameplateTitle", { label: n }))}"><i class="fas fa-id-badge"></i> ${m(n)}</button>` : "", r ? `<button type="button" class="vn-btn vn-btn-xs vn-io-apply-folder" ${t} title="${m(game.i18n.format("vn.dialog.setFolderTitle", { folder: e.backgroundFolder }))}"><i class="fas fa-folder-open"></i> ${m(r)}</button>` : ""].filter(Boolean).join("");
}
function Bi({ exportList: e, empty: t, mode: n, groupMode: r, viewMode: i, modules: a, nameplate: o, backgroundFolder: s }) {
	let c = t ? `<div class="vn-empty-hint">${game.i18n.localize("vn.dialog.noPresetsToExport")}</div>` : "", l = (e) => game.i18n.localize(e), u = (e, t, r, i) => `<button type="button" class="vn-io-mode-btn${n === e ? " active" : ""}" role="tab"
            aria-selected="${n === e}" tabindex="${n === e ? 0 : -1}" data-mode="${e}">
            <i class="fas ${t}"></i><span class="vn-io-mode-text"><b>${r}</b><small>${i}</small></span></button>`;
	return `<div class="vn-io-tab" data-mode="${n}">
        <div class="vn-io-mode-switch" role="tablist">
            ${u("export", "fa-file-export", l("vn.dialog.ioModeExport"), l("vn.dialog.ioModeExportHint"))}
            ${u("import", "fa-file-import", l("vn.dialog.ioModeImport"), l("vn.dialog.ioModeImportHint"))}
        </div>

        <div class="vn-io-pane vn-io-pane-export" data-pane="export" role="tabpanel">
            <div class="vn-io-export-layout">
                <div class="vn-io-selection">
                    <div class="vn-io-controls">
                        <div class="vn-io-view-toggle" title="${l("vn.dialog.ioGroupBy")}">
                            <button type="button" class="vn-btn vn-btn-xs vn-io-group-btn ${r === "scenes" ? "active" : ""}" data-group="scenes"><i class="fas fa-map-location-dot"></i> ${l("vn.dialog.ioGroupScenes")}</button>
                            <button type="button" class="vn-btn vn-btn-xs vn-io-group-btn ${r === "folders" ? "active" : ""}" data-group="folders"><i class="fas fa-folder"></i> ${l("vn.dialog.ioGroupFolders")}</button>
                        </div>
                        <div class="vn-io-view-toggle">
                            <button type="button" class="vn-btn vn-btn-xs vn-io-view-btn ${i === "detailed" ? "active" : ""}" data-view="detailed">${l("vn.dialog.viewDetailed")}</button>
                            <button type="button" class="vn-btn vn-btn-xs vn-io-view-btn ${i === "compact" ? "active" : ""}" data-view="compact">${l("vn.dialog.viewCompact")}</button>
                        </div>
                        <span class="vn-io-count" id="vn-io-export-count" aria-live="polite"></span>
                        <div class="vn-io-bulk-btns">
                            <button type="button" class="vn-btn vn-btn-xs vn-io-check-all" data-section="export">${l("vn.dialog.checkAll")}</button>
                            <button type="button" class="vn-btn vn-btn-xs vn-io-uncheck-all" data-section="export">${l("vn.dialog.uncheckAll")}</button>
                        </div>
                    </div>
                    <div class="vn-io-preset-list vn-io-scroll" id="vn-io-export-list">${c || e}</div>
                </div>
                <div class="vn-io-export-footer" data-target="file">
                    <label class="vn-io-label" for="vn-io-target">${l("vn.dialog.ioExportTarget")}</label>
                    <select class="vn-io-select" id="vn-io-target">
                        <option value="file">${l("vn.dialog.ioJsonFile")}</option>
                        <option value="module">${l("vn.dialog.ioAdventureModule")}</option>
                    </select>
                    <div class="vn-io-hint vn-io-file-hint">${l("vn.dialog.ioFileLinks")}</div>
                    <div class="vn-io-fields">
                        <div class="vn-io-module-input-row">
                            <label class="vn-io-label"><i class="fas fa-cube"></i> ${l("vn.dialog.moduleLabel")}</label>
                            ${Vi(a)}
                        </div>
                        <div class="vn-io-module-input-row">
                            <label class="vn-io-label" title="${m(l("vn.dialog.setNameTitle"))}"><i class="fas fa-layer-group"></i> ${l("vn.dialog.setNameLabel")}</label>
                            <input type="text" id="vn-io-set-name" class="vn-io-select" maxlength="80" autocomplete="off"
                                   placeholder="${m(l("vn.io.defaultSetName"))}">
                        </div>
                        <div class="vn-io-set-hint" id="vn-io-set-hint"></div>
                        <div class="vn-io-module-input-row">
                            <label class="vn-io-label"><i class="fas fa-id-badge"></i> ${l("vn.dialog.nameplateLabel")}</label>
                            ${Hi(o)}
                        </div>
                        <div class="vn-io-module-input-row">
                            <label class="vn-io-label"><i class="fas fa-folder-open"></i> ${l("vn.dialog.bgFolderLabel")}</label>
                            <div class="vn-io-folder-row">
                                <input type="text" id="vn-io-export-folder" class="vn-io-select" placeholder="${l("vn.dialog.bgFolderPlaceholder")}"
                                       value="${m(w(s))}" data-raw="${m(s)}">
                                <button type="button" class="vn-btn vn-btn-xs" id="vn-io-pick-folder-btn" title="${l("vn.dialog.pickFolderBtnTitle")}"><i class="fas fa-search"></i></button>
                            </div>
                        </div>
                    </div>
                    <div class="vn-io-export-btns">
                        <button type="button" class="vn-btn vn-btn-sm vn-btn-accent" id="vn-io-export-btn">
                            <i class="fas fa-file-export"></i> <span id="vn-io-export-label">${l("vn.dialog.btnExportToModule")}</span>
                        </button>
                        <button type="button" class="vn-btn vn-btn-sm vn-btn-accent" id="vn-io-export-file-btn">
                            <i class="fas fa-download"></i> <span id="vn-io-file-label">${l("vn.dialog.btnDownloadJson")}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="vn-io-pane vn-io-pane-import" data-pane="import" role="tabpanel">
            <div class="vn-io-scroll vn-io-steps">
                <section class="vn-io-step">
                    <div class="vn-io-step-title"><span class="vn-io-step-num">1</span> ${l("vn.dialog.ioStepSource")}</div>
                    <div class="vn-io-sources">
                        <div class="vn-io-source">
                            <button type="button" class="vn-btn vn-btn-sm" id="vn-io-scan-btn">
                                <i class="fas fa-magnifying-glass"></i> ${l("vn.dialog.btnFindAdventureModules")}
                            </button>
                            <span class="vn-io-scan-hint">${l("vn.dialog.scanModulesHint")}</span>
                        </div>
                        <div class="vn-io-source">
                            <button type="button" class="vn-btn vn-btn-sm" id="vn-io-library-btn">
                                <i class="fas fa-book-atlas"></i> ${l("vn.dialog.btnOpenLibrary")}
                            </button>
                            <span class="vn-io-scan-hint">${l("vn.dialog.libraryHint")}</span>
                        </div>
                        <div class="vn-io-source">
                            <button type="button" class="vn-btn vn-btn-sm" id="vn-io-import-file-btn">
                                <i class="fas fa-folder-open"></i> ${l("vn.dialog.btnSelectJsonFile")}
                            </button>
                            <input type="file" id="vn-io-file-input" accept=".json" style="display:none">
                            <span class="vn-io-scan-hint">${l("vn.dialog.loadFromFileHint")}</span>
                        </div>
                    </div>
                    <div id="vn-io-modules-list" class="vn-io-modules-list"></div>
                    <div id="vn-io-library" class="vn-io-library" hidden>
                        <div class="vn-io-lib-controls">
                            <label class="vn-io-lib-search">
                                <i class="fas fa-magnifying-glass"></i>
                                <input type="text" id="vn-io-lib-search" autocomplete="off" spellcheck="false" placeholder="${m(l("vn.dialog.librarySearch"))}">
                            </label>
                            <label class="vn-io-tag-option vn-io-lib-active-only" title="${m(l("vn.dialog.libraryActiveOnlyTitle"))}">
                                <input type="checkbox" id="vn-io-lib-active-only"> ${l("vn.dialog.libraryActiveOnly")}
                            </label>
                        </div>
                        <div class="vn-io-lib-summary" id="vn-io-lib-summary"></div>
                        <div class="vn-io-lib-list" id="vn-io-lib-list"></div>
                    </div>
                </section>

                <section class="vn-io-step vn-io-step-presets">
                    <div class="vn-io-step-title"><span class="vn-io-step-num">2</span> ${l("vn.dialog.ioStepPresets")}</div>
                    <div id="vn-io-import-sets" class="vn-io-set-picker" hidden></div>
                    <div id="vn-io-import-warn" class="vn-io-hint vn-io-warn" hidden></div>
                    <div id="vn-io-import-summary" class="vn-io-hint" aria-live="polite"></div>
                    <div id="vn-io-import-presets" class="vn-io-preset-list"></div>
                    <details id="vn-io-replace" hidden>
                        <summary>${l("vn.dialog.ioReplaceCollection")}</summary>
                        <p>${l("vn.dialog.ioReplaceHint")}</p>
                        <button type="button" class="vn-btn vn-btn-sm" id="vn-io-replace-btn">
                            <i class="fas fa-triangle-exclamation"></i> ${l("vn.dialog.ioReviewReplace")}
                        </button>
                    </details>
                    <div class="vn-io-empty-state"><i class="fas fa-arrow-up"></i> ${l("vn.dialog.ioImportEmpty")}</div>
                </section>
            </div>
            <div class="vn-io-import-footer" id="vn-io-import-footer" hidden>
                <span class="vn-io-step-num">3</span>
                <label class="vn-io-tag-option" title="${m(l("vn.dialog.importTagsTitle"))}">
                    <input type="checkbox" id="vn-io-import-tags">
                    <span id="vn-io-import-tags-label"></span>
                </label>
                <div class="vn-io-bulk-btns">
                    <button type="button" class="vn-btn vn-btn-xs vn-io-check-all" data-section="import">${l("vn.dialog.checkAll")}</button>
                    <button type="button" class="vn-btn vn-btn-xs vn-io-uncheck-all" data-section="import">${l("vn.dialog.uncheckAll")}</button>
                </div>
                <button type="button" class="vn-btn vn-btn-sm vn-btn-accent" id="vn-io-import-btn">
                    <i class="fas fa-file-import"></i> <span id="vn-io-import-label">${l("vn.dialog.btnImportSelected")}</span>
                </button>
            </div>
        </div>
    </div>`;
}
function Vi(e) {
	let t = e.filter((e) => e.id !== "player-queue").sort((e, t) => (e.title || e.id).localeCompare(t.title || t.id)).map((e) => {
		let t = e.active ? `${m(e.title || e.id)} (${m(e.id)})` : `${m(e.title || e.id)} (${m(e.id)}) ${game.i18n.localize("vn.dialog.moduleInactive")}`;
		return `<option value="${m(e.id)}">${t}</option>`;
	}).join("");
	return `<select id="vn-io-module-id" class="vn-io-select">
        <option value="">${game.i18n.localize("vn.dialog.selectModule")}</option>
        ${t || `<option disabled>${game.i18n.localize("vn.dialog.noActiveModules")}</option>`}
    </select>`;
}
function Hi(e) {
	let t = Tt(e), n = ee().map(({ label: e, paths: n }) => {
		let r = n.map((e) => `<option value="${m(e)}"${e === t ? " selected" : ""}>${m(nn(e))}</option>`).join("");
		return `<optgroup label="${m(e)}">${r}</optgroup>`;
	}).join("");
	return `<select id="vn-io-nameplate" class="vn-io-select">
        <option value="" ${e ? "" : "selected"}>${game.i18n.localize("vn.dialog.selectNameplate")}</option>
        ${n}
    </select>`;
}
function Ui(e, t) {
	return e.map((e) => {
		let n = zi(e, `data-module-id="${m(e.id)}"`);
		return `<div class="vn-io-module-item ${t === e.id ? "active" : ""}" data-module-id="${e.id}">
            <div class="vn-io-module-info">
                <span class="vn-io-module-title">${m(e.title)}</span>
                <span class="vn-io-module-id">${e.id}</span>
                ${n ? `<div class="vn-io-module-apply-row">${n}</div>` : ""}
            </div>
            <button type="button" class="vn-btn vn-btn-xs vn-io-load-module" data-module-id="${e.id}">
                <i class="fas fa-download"></i> ${game.i18n.localize("vn.dialog.btnLoadModule")}
            </button>
        </div>`;
	}).join("");
}
function Wi(e, t, n) {
	let r = n ? `<span class="vn-io-set-status is-update"><i class="fas fa-rotate"></i> ${game.i18n.format("vn.dialog.setWillUpdate", {
		name: m(n.name),
		count: n.presets.length
	})}</span>` : `<span class="vn-io-set-status is-new"><i class="fas fa-plus"></i> ${game.i18n.format("vn.dialog.setWillCreate", { name: m(t) })}</span>`, i = e.map((e) => `<button type="button" class="vn-io-set-chip${n === e ? " active" : ""}" data-name="${m(e.name)}" title="${m(e.name)}">${m(e.name)} <span class="vn-badge">${e.presets.length}</span></button>`).join("");
	return `${r}${i ? `<div class="vn-io-set-chips"><span class="vn-io-set-chips-label">${game.i18n.localize("vn.dialog.setExisting")}</span>${i}</div>` : ""}`;
}
function Gi(e, t) {
	return `<span class="vn-io-set-chips-label"><i class="fas fa-layer-group"></i> ${game.i18n.localize("vn.dialog.setPick")}</span>` + e.map((e, n) => `<button type="button" class="vn-io-set-chip${n === t ? " active" : ""}" data-index="${n}" title="${m(e.name)}">${m(e.name)} <span class="vn-badge">${e.presets.length}</span></button>`).join("");
}
function Ki(e, t) {
	return e.map(({ adv: e, status: n }) => {
		let r = [
			`<span class="vn-io-module-id">${m(e.id)}</span>`,
			e.author ? `<span><i class="fas fa-user-pen"></i> ${m(e.author)}</span>` : "",
			e.entries.length > 1 ? `<span><i class="fas fa-layer-group"></i> ${game.i18n.format("vn.dialog.libraryCollections", { count: e.entries.length })}</span>` : ""
		].filter(Boolean).join(""), i = zi(e, `data-id="${m(e.id)}"`);
		return `<div class="vn-io-module-item vn-io-lib-item${t?.kind === "library" && t.id === e.id ? " active" : ""}" data-id="${m(e.id)}">
            <div class="vn-io-module-info">
                <span class="vn-io-module-title">${m(e.title)}</span>
                <span class="vn-io-lib-meta">${r}</span>
                ${e.description ? `<span class="vn-io-lib-desc">${m(e.description)}</span>` : ""}
                ${i ? `<div class="vn-io-module-apply-row">${i}</div>` : ""}
            </div>
            <span class="vn-io-lib-status is-${n}" title="${m(game.i18n.localize(`vn.dialog.libraryStatus.${n}Title`))}">${game.i18n.localize(`vn.dialog.libraryStatus.${n}`)}</span>
            <button type="button" class="vn-btn vn-btn-xs vn-io-lib-load" data-id="${m(e.id)}">
                <i class="fas fa-download"></i> ${game.i18n.localize("vn.dialog.btnLoadModule")}
            </button>
        </div>`;
	}).join("");
}
function qi(e, t, n) {
	let r = [
		t.setName ? `<li>${game.i18n.format(t.created ? "vn.dialog.exportSetNoteCreated" : "vn.dialog.exportSetNoteUpdated", {
			name: m(t.setName),
			total: t.setsTotal
		})}</li>` : "",
		t.nameplate ? `<li>${game.i18n.format("vn.dialog.nameplateNote", { filename: m(nn(t.nameplate)) })}</li>` : "",
		t.backgroundFolder ? `<li>${game.i18n.format("vn.dialog.bgFolderNote", { folder: t.backgroundFolder })}</li>` : ""
	].filter(Boolean).join("");
	return `<div class="vn-io-instructions">
            <p><i class="fas fa-check-circle" style="color:var(--vn-success)"></i>
            ${game.i18n.format("vn.dialog.exportFileSaved", { moduleId: e })}</p>
            ${r ? `<ul style="margin:4px 0 8px;padding-left:1.4em;font-size:0.85em">${r}</ul>` : ""}
            <p>${game.i18n.localize("vn.dialog.addToModuleJson")}</p>
            <div class="vn-io-snippet-wrapper">
                <pre class="vn-io-snippet" id="vn-io-snippet-text">${m(n)}</pre>
                <button type="button" class="vn-btn vn-btn-xs vn-io-copy-btn" id="vn-io-copy-snippet">
                    <i class="fas fa-copy"></i> ${game.i18n.localize("vn.dialog.btnCopySnippet")}
                </button>
            </div>
            <p class="vn-io-hint"><i class="fas fa-triangle-exclamation"></i>
            ${game.i18n.localize("vn.dialog.moduleJsonRestartNote")}</p>
        </div>`;
}
function Ji(e) {
	return `<div class="vn-empty-hint">${game.i18n.localize(e)}</div>`;
}
function Yi(e, t) {
	return `<i class="fas fa-triangle-exclamation"></i> ${game.i18n.format(`vn.dialog.libraryWarn.${e}`, { title: m(t) })}`;
}
function Xi(e, { missing: t = [], unknown: n = [] } = {}) {
	let r = (e, t) => e.length ? `<details class="vn-io-resource-list" open>
        <summary>${game.i18n.format(t, { count: e.length })}</summary>
        <ul>${e.slice(0, 100).map((e) => `<li>${m(e)}</li>`).join("")}${e.length > 100 ? "<li>…</li>" : ""}</ul>
    </details>` : "";
	return `<div style="padding:6px 0">${e.filter(Boolean).map((e) => `<p style="margin:4px 0">${m(e)}</p>`).join("")}
        ${r(t, "vn.dialog.ioMissing")}${r(n, "vn.dialog.ioUnchecked")}</div>`;
}
function Zi(e) {
	return `<p>${game.i18n.format("vn.folders.importChoiceMsg", { count: e })}</p>`;
}
var Qi = "<i class=\"fas fa-spinner fa-spin\"></i>";
function $i(e = !1) {
	return `<i class="fas ${e ? "fa-check" : "fa-copy"}"></i> ${game.i18n.localize(e ? "vn.dialog.btnCopied" : "vn.dialog.btnCopySnippet")}`;
}
// scripts/visual-dialog/dialog/vn-adventure-io-manager.ts
var ea = class e {
	constructor() {
		this.viewMode = "detailed", this.groupMode = "scenes", this.foundModules = [], this.selectedModuleId = null, this.moduleSets = [], this.selectedSetIndex = 0, this.modulePresets = [], this.moduleFolders = [], this.existingSets = [], this.importSource = null, this.loadVersion = 0, this.importing = !1, this.library = null, this.libraryQuery = "", this.libraryActiveOnly = !1, this._hooks = null;
	}
	static MODE_KEY = "player-queue.vn-io-mode";
	_loadMode() {
		try {
			return localStorage.getItem(e.MODE_KEY) === "import" ? "import" : "export";
		} catch {
			return "export";
		}
	}
	_saveMode(t) {
		try {
			localStorage.setItem(e.MODE_KEY, t);
		} catch {}
	}
	_setMode(e, t) {
		let n = e.querySelector(".vn-io-tab");
		n && (n.dataset.mode = t, e.querySelectorAll(".vn-io-mode-btn").forEach((e) => {
			let n = e.dataset.mode === t;
			e.classList.toggle("active", n), e.setAttribute("aria-selected", n ? "true" : "false"), e.tabIndex = n ? 0 : -1;
		}), this._saveMode(t));
	}
	generateTab(e) {
		return Bi({
			exportList: this._buildIOPresetGroups(e, "exp", !0, this.groupMode),
			empty: e.length === 0,
			mode: this._loadMode(),
			groupMode: this.groupMode,
			viewMode: this.viewMode,
			modules: [...game.modules.values()],
			nameplate: ce("nameplateImage"),
			backgroundFolder: ce("backgroundFolder")
		});
	}
	_buildIOPresetGroups(e, t, n = !1, r = "scenes") {
		return Ii($.selectionGroups(e, r), t, n, this.viewMode);
	}
	_updateIOExportCounter(e) {
		let t = e.querySelectorAll("#vn-io-export-list .vn-io-preset-cb:checked").length, n = e.querySelectorAll("#vn-io-export-list .vn-io-preset-cb").length, r = e.querySelector("#vn-io-export-count");
		r && (r.textContent = n ? game.i18n.format("vn.dialog.ioSelectedOf", {
			count: t,
			total: n
		}) : "", r.classList.toggle("is-none", t === 0));
		let i = e.querySelector("#vn-io-export-label");
		i && (i.textContent = t > 0 ? game.i18n.format("vn.dialog.exportSelectedCount", { count: t }) : game.i18n.localize("vn.dialog.exportSelected"));
		let a = e.querySelector("#vn-io-file-label");
		a && (a.textContent = game.i18n.format("vn.dialog.ioDownloadCount", { count: t })), e.querySelectorAll("#vn-io-export-btn, #vn-io-export-file-btn").forEach((e) => {
			e.disabled = !t;
		});
	}
	async _updateIOImportCounter(e) {
		let t = [...e.querySelectorAll("#vn-io-import-presets .vn-io-preset-cb:checked")].map((e) => e.value), n = t.length, r = e.querySelector("#vn-io-import-label");
		r && (r.textContent = this.importing ? game.i18n.localize("vn.dialog.ioChecking") : n > 0 ? game.i18n.format("vn.dialog.importSelectedCount", { count: n }) : game.i18n.localize("vn.dialog.importSelected")), e.querySelectorAll("#vn-io-import-btn, #vn-io-replace-btn").forEach((e) => {
			e.disabled = this.importing || !n;
		});
		let i = e.querySelector("#vn-io-import-summary");
		if (i && this.importSource) {
			let e = await k.getAll();
			if (!this.importSource) return;
			let r = t.filter((t) => Object.hasOwn(e, t)).length;
			i.textContent = game.i18n.format("vn.dialog.ioSummary", {
				name: this.importSource.title,
				total: this.modulePresets.length,
				fresh: n - r,
				dupes: r
			});
		}
	}
	_renderModulesList(e) {
		let t = e.querySelector("#vn-io-modules-list");
		t && (this.foundModules.length ? (t.innerHTML = Ui(this.foundModules, this.selectedModuleId), this._attachModuleLoadListeners(e)) : t.innerHTML = Ji("vn.dialog.noModulesFound"));
	}
	_renderSetHint(e) {
		let t = e.querySelector("#vn-io-set-hint");
		if (!t) return;
		if (!e.querySelector("#vn-io-module-id")?.value?.trim()) {
			t.innerHTML = "";
			return;
		}
		let n = e.querySelector("#vn-io-set-name")?.value?.trim() || game.i18n.localize("vn.io.defaultSetName"), r = this.existingSets.find((e) => $.sameSetName(e.name, n));
		t.innerHTML = Wi(this.existingSets, n, r);
	}
	_renderImportSets(e) {
		let t = e.querySelector("#vn-io-import-sets");
		t && (this.moduleSets.length < 2 ? (t.hidden = !0, t.innerHTML = "") : (t.hidden = !1, t.innerHTML = Gi(this.moduleSets, this.selectedSetIndex)));
	}
	_importTags() {
		let e = this.moduleSets[this.selectedSetIndex];
		return [this.importSource?.title || this.importSource?.id, e && !e.implicit ? e.name : null].map((e) => String(e ?? "").trim()).filter(Boolean);
	}
	_renderImportTagsLabel(e) {
		let t = e.querySelector("#vn-io-import-tags-label");
		t && (t.textContent = game.i18n.format("vn.dialog.importTagsLabel", { tags: this._importTags().map((e) => `«${e}»`).join(", ") }));
	}
	_selectImportSet(e) {
		this.selectedSetIndex = e;
		let t = this.moduleSets[e], n = {}, r = k.sanitizeImport(t?.presets ?? [], n), i = t?.report ?? n;
		this.importWarning = i.invalid || i.duplicates || i.excess ? game.i18n.format("vn.dialog.importPartial", i) : "", this.importWarning && ui.notifications.warn(this.importWarning), this.modulePresets = [...new Map(r.map((e) => [e.id, e])).values()], this.moduleFolders = t?.folders ?? [];
	}
	_renderImportPresets(e, t = !1) {
		let n = e.querySelector("#vn-io-import-presets"), r = e.querySelector("#vn-io-import-footer");
		if (!n) return;
		let i = this.importSource?.kind === "file", a = e.querySelector("#vn-io-replace");
		if (a.hidden = !i || !this.modulePresets.length, a.open = !1, e.querySelector("#vn-io-import-summary").textContent = "", !this.modulePresets.length) {
			n.innerHTML = this.importSource ? Ji("vn.dialog.noPresetsInModule") : "", r && (r.hidden = !0);
			return;
		}
		let o = t ? new Set([...n.querySelectorAll(".vn-io-preset-cb:checked")].map((e) => e.value)) : null;
		n.innerHTML = this._buildIOPresetGroups(this.modulePresets, "imp", i), o && (n.querySelectorAll(".vn-io-preset-cb").forEach((e) => {
			e.checked = o.has(e.value);
		}), this._syncAllGroupCbs(n)), r && (r.hidden = !1), this._renderImportTagsLabel(e), this._updateIOImportCounter(e), n.closest(".vn-io-step")?.scrollIntoView?.({ block: "nearest" });
	}
	_libraryAdventures() {
		let e = this.libraryQuery.trim().toLowerCase(), t = {
			active: 0,
			inactive: 1,
			missing: 2
		};
		return (this.library ?? []).map((e) => ({
			adv: e,
			status: $.moduleStatus(e.id)
		})).filter(({ adv: t, status: n }) => (!this.libraryActiveOnly || n === "active") && (!e || [
			t.title,
			t.id,
			t.author
		].some((t) => t.toLowerCase().includes(e)))).sort((e, n) => t[e.status] - t[n.status] || e.adv.title.localeCompare(n.adv.title));
	}
	_renderLibrary(e) {
		let t = e.querySelector("#vn-io-lib-list"), n = e.querySelector("#vn-io-lib-summary");
		if (!t || !n) return;
		let r = this.library ?? [], i = (e) => r.filter((t) => $.moduleStatus(t.id) === e).length;
		n.textContent = r.length ? game.i18n.format("vn.dialog.librarySummary", {
			total: r.length,
			active: i("active"),
			inactive: i("inactive"),
			missing: i("missing")
		}) : "";
		let a = this._libraryAdventures();
		t.innerHTML = a.length ? Ki(a, this.importSource) : Ji(r.length ? "vn.dialog.libraryNothing" : "vn.dialog.libraryEmpty");
	}
	_renderImportWarn(e) {
		let t = e.querySelector("#vn-io-import-warn");
		if (!t) return;
		let n = this.importSource?.kind === "library" ? $.moduleStatus(this.importSource.id) : "active";
		t.hidden = n === "active", t.innerHTML = t.hidden ? "" : Yi(n, this.importSource.title);
	}
	async _toggleLibrary(e) {
		let t = e.querySelector("#vn-io-library");
		if (t) {
			if (!t.hidden) t.hidden = !0;
			else {
				t.hidden = !1;
				try {
					this.library = await $.readLibrary();
				} catch (e) {
					this.library = [], ui.notifications.error(game.i18n.format("vn.dialog.libraryError", { msg: e.message }));
				}
				this._renderLibrary(e);
			}
		}
	}
	async _loadLibraryAdventure(e, t, n) {
		let r = this.library?.find((e) => e.id === t);
		if (!r) return;
		n.disabled = !0, n.innerHTML = Qi;
		let i = ++this.loadVersion, a = await $.fetchLibrarySets(r);
		i === this.loadVersion && (this.importSource = {
			kind: "library",
			id: r.id,
			title: r.title
		}, this.selectedModuleId = null, this.moduleSets = a, this._selectImportSet(0), this.foundModules.length && this._renderModulesList(e), this._renderLibrary(e), this._renderImportSets(e), this._renderImportWarn(e), this._renderImportPresets(e));
	}
	async _applyNameplate(e) {
		e && (await game.settings.set(E, "nameplateImage", e), ft(e), ui.notifications.info(game.i18n.localize("vn.dialog.nameplateInstalled")));
	}
	async _applyBackgroundFolder(e) {
		e && (await game.settings.set(E, "backgroundFolder", e), ui.notifications.info(game.i18n.format("vn.dialog.folderInstalled", { folder: e })));
	}
	_attachModuleLoadListeners(e) {
		e.querySelectorAll(".vn-io-load-module").forEach((t) => {
			t.addEventListener("click", async (n) => {
				n.preventDefault();
				let r = t.dataset.moduleId, i = this.foundModules.find((e) => e.id === r);
				if (!i) return;
				t.disabled = !0, t.innerHTML = Qi;
				let a = ++this.loadVersion, o = await $.fetchSets(r, i.presetsFile);
				a === this.loadVersion && (this.selectedModuleId = r, this.importSource = {
					kind: "module",
					id: r,
					title: i.title
				}, this.moduleSets = o, this._selectImportSet(0), this._renderModulesList(e), this._renderLibrary(e), this._renderImportSets(e), this._renderImportWarn(e), this._renderImportPresets(e));
			});
		}), e.querySelectorAll("#vn-io-modules-list .vn-io-apply-nameplate").forEach((e) => {
			e.addEventListener("click", (t) => {
				t.preventDefault(), this._applyNameplate(this.foundModules.find((t) => t.id === e.dataset.moduleId)?.nameplate);
			});
		}), e.querySelectorAll("#vn-io-modules-list .vn-io-apply-folder").forEach((e) => {
			e.addEventListener("click", (t) => {
				t.preventDefault(), this._applyBackgroundFolder(this.foundModules.find((t) => t.id === e.dataset.moduleId)?.backgroundFolder);
			});
		});
	}
	_folderValue(e) {
		let t = e?.value?.trim() || "", n = e?.dataset.raw || "";
		return n && w(n) === t ? n : t;
	}
	_syncGroupCb(e) {
		if (!e) return;
		let t = [...e.querySelectorAll(".vn-io-preset-cb")], n = e.querySelector(".vn-io-group-cb");
		if (!n || !t.length) return;
		let r = t.filter((e) => e.checked).length;
		n.checked = r === t.length, n.indeterminate = r > 0 && r < t.length;
	}
	_syncAllGroupCbs(e) {
		e?.querySelectorAll(".vn-io-scene-group").forEach((e) => this._syncGroupCb(e));
	}
	refreshExportList(e) {
		let t = e.querySelector("#vn-io-export-list");
		t && k.getSorted().then((n) => {
			if (!t.isConnected) return;
			let r = [...t.querySelectorAll(".vn-io-preset-cb")], i = new Set(r.filter((e) => e.checked).map((e) => e.value));
			t.innerHTML = n.length ? this._buildIOPresetGroups(n, "exp", !0, this.groupMode) : Ji("vn.dialog.noPresetsToExport"), i.size !== r.length && (t.querySelectorAll(".vn-io-preset-cb").forEach((e) => {
				e.checked = i.has(e.value);
			}), this._syncAllGroupCbs(t)), this._updateIOExportCounter(e);
		});
	}
	async _promptFolderImportChoice(e) {
		if (!e.length) return { importFolders: !1 };
		let t = await C({
			window: { title: game.i18n.localize("vn.folders.importChoiceTitle") },
			classes: ["vn-confirm-dialog"],
			content: Zi(e.length),
			buttons: [
				{
					action: "recreate",
					label: game.i18n.localize("vn.folders.btnImportRecreateFolders"),
					icon: "fas fa-folder-tree",
					default: !0
				},
				{
					action: "drop",
					label: game.i18n.localize("vn.folders.btnImportDropToRoot"),
					icon: "fas fa-list"
				},
				{
					action: "cancel",
					label: game.i18n.localize("vn.dialog.btnCancel")
				}
			]
		}, { cancelValue: "cancel" });
		return !t || t === "cancel" ? null : t === "recreate" ? {
			importFolders: !0,
			folders: e
		} : { importFolders: !1 };
	}
	attachListeners(e, t = {}) {
		this._hooks = t, e._vnIODelegated || (e._vnIODelegated = !0, this._attachSelectionListeners(e), this._attachTargetListeners(e), this._attachLibraryListeners(e), e.querySelector("#vn-io-export-btn")?.addEventListener("click", async (t) => (t.preventDefault(), this._exportModule(e))), e.querySelector("#vn-io-scan-btn")?.addEventListener("click", (t) => (t.preventDefault(), this._scanModules(e))), e.querySelector("#vn-io-export-file-btn")?.addEventListener("click", async (t) => (t.preventDefault(), this._exportFile(e))), e.querySelector("#vn-io-import-file-btn")?.addEventListener("click", (t) => {
			t.preventDefault(), e.querySelector("#vn-io-file-input")?.click();
		}), e.querySelector("#vn-io-file-input")?.addEventListener("change", async (t) => {
			let n = t.target.files?.[0];
			if (n) return t.target.value = "", this._importFile(e, n);
		}), e.querySelector("#vn-io-import-btn")?.addEventListener("click", async (t) => (t.preventDefault(), this._importSelected(e))), e.querySelector("#vn-io-replace-btn")?.addEventListener("click", () => this._importSelected(e, !0)));
	}
	_attachSelectionListeners(e) {
		let t = [...e.querySelectorAll(".vn-io-mode-btn")];
		t.forEach((n) => {
			n.addEventListener("click", (t) => {
				t.preventDefault(), this._setMode(e, n.dataset.mode);
			}), n.addEventListener("keydown", (r) => {
				if (r.key !== "ArrowLeft" && r.key !== "ArrowRight") return;
				r.preventDefault();
				let i = t[(t.indexOf(n) + (r.key === "ArrowRight" ? 1 : t.length - 1)) % t.length];
				this._setMode(e, i.dataset.mode), i.focus();
			});
		}), e.querySelectorAll(".vn-io-view-btn").forEach((t) => {
			t.addEventListener("click", (n) => {
				n.preventDefault(), this.viewMode = t.dataset.view, e.querySelectorAll(".vn-io-view-btn").forEach((e) => e.classList.remove("active")), t.classList.add("active"), this.refreshExportList(e), this.modulePresets.length && this._renderImportPresets(e, !0);
			});
		}), e.querySelectorAll(".vn-io-group-btn").forEach((t) => {
			t.addEventListener("click", (n) => {
				n.preventDefault(), this.groupMode = t.dataset.group, e.querySelectorAll(".vn-io-group-btn").forEach((e) => e.classList.toggle("active", e === t)), this.refreshExportList(e);
			});
		}), this._bindPresetSelection(e, "export", () => this._updateIOExportCounter(e)), this._bindPresetSelection(e, "import", () => this._updateIOImportCounter(e)), this._updateIOExportCounter(e);
	}
	_bindPresetSelection(e, t, n) {
		let r = e.querySelector(t === "export" ? "#vn-io-export-list" : "#vn-io-import-presets");
		if (!r) return;
		let i = e.querySelectorAll(`:is(.vn-io-check-all, .vn-io-uncheck-all)[data-section="${t}"]`);
		for (let e of i) e.addEventListener("click", (t) => {
			t.preventDefault();
			let i = e.classList.contains("vn-io-check-all");
			r.querySelectorAll(".vn-io-preset-cb").forEach((e) => {
				e.checked = i;
			}), this._syncAllGroupCbs(r), n();
		});
		r.addEventListener("change", (e) => {
			let t = e.target, r = t.closest(".vn-io-scene-group");
			t.classList.contains("vn-io-group-cb") ? r?.querySelectorAll(".vn-io-preset-cb").forEach((e) => {
				e.checked = t.checked;
			}) : t.classList.contains("vn-io-preset-cb") && this._syncGroupCb(r), n();
		});
	}
	_attachTargetListeners(e) {
		e.querySelector("#vn-io-target")?.addEventListener("change", (e) => {
			let t = e.target;
			t.closest(".vn-io-export-footer").dataset.target = t.value;
		}), e.querySelector("#vn-io-pick-folder-btn")?.addEventListener("click", (t) => {
			t.preventDefault();
			let n = e.querySelector("#vn-io-export-folder"), r = this._folderValue(n) || "modules/player-queue/assets/scenes";
			new FilePicker({
				type: "folder",
				current: r,
				callback: (e) => {
					n && (n.dataset.raw = e, n.value = w(e));
				}
			}).browse(r);
		});
		let t = e.querySelector("#vn-io-module-id");
		t?.addEventListener("change", async () => {
			let n = t.value.trim();
			if (this.existingSets = [], this._renderSetHint(e), !n) return;
			let r = await $.readSets(n);
			t.value.trim() === n && (this.existingSets = r, this._renderSetHint(e));
		}), e.querySelector("#vn-io-set-name")?.addEventListener("input", () => this._renderSetHint(e)), e.querySelector("#vn-io-set-hint")?.addEventListener("click", (t) => {
			let n = t.target.closest(".vn-io-set-chip");
			n && (t.preventDefault(), e.querySelector("#vn-io-set-name").value = n.dataset.name, this._renderSetHint(e));
		}), e.querySelector("#vn-io-import-sets")?.addEventListener("click", (t) => {
			let n = t.target.closest(".vn-io-set-chip");
			n && (t.preventDefault(), this._selectImportSet(Number(n.dataset.index)), this._renderImportSets(e), this._renderImportPresets(e));
		});
	}
	_attachLibraryListeners(e) {
		e.querySelector("#vn-io-library-btn")?.addEventListener("click", (t) => {
			t.preventDefault(), this._toggleLibrary(e);
		}), e.querySelector("#vn-io-lib-search")?.addEventListener("input", (t) => {
			this.libraryQuery = t.target.value, this._renderLibrary(e);
		}), e.querySelector("#vn-io-lib-active-only")?.addEventListener("change", (t) => {
			this.libraryActiveOnly = t.target.checked, this._renderLibrary(e);
		}), e.querySelector("#vn-io-lib-list")?.addEventListener("click", (t) => {
			let n = t.target, r = (e) => this.library?.find((t) => t.id === e), i = n.closest(".vn-io-lib-load"), a = n.closest(".vn-io-apply-nameplate"), o = n.closest(".vn-io-apply-folder");
			(i || a || o) && (t.preventDefault(), i ? this._loadLibraryAdventure(e, i.dataset.id, i) : a ? this._applyNameplate(r(a.dataset.id)?.nameplate) : this._applyBackgroundFolder(r(o.dataset.id)?.backgroundFolder));
		});
	}
	async _exportSelection(e) {
		let t = [...e.querySelectorAll("#vn-io-export-list .vn-io-preset-cb:checked")].map((e) => e.value);
		if (!t.length) return ui.notifications.warn(game.i18n.localize("vn.dialog.selectAtLeastOnePreset")), null;
		let n = await k.getAll();
		return t.some((e) => !Object.hasOwn(n, e)) ? (ui.notifications.warn(game.i18n.localize("vn.dialog.ioCollectionChanged")), this.refreshExportList(e), null) : {
			presets: t.map((e) => n[e]),
			full: t.length === Object.keys(n).length
		};
	}
	async _exportModule(e) {
		let t = e.querySelector("#vn-io-module-id")?.value?.trim();
		if (!t) {
			ui.notifications.warn(game.i18n.localize("vn.dialog.specifyModuleId"));
			return;
		}
		let n = await this._exportSelection(e);
		if (!n) return;
		let r = e.querySelector("#vn-io-nameplate")?.value || "", i = this._folderValue(e.querySelector("#vn-io-export-folder")), a = e.querySelector("#vn-io-set-name")?.value?.trim() || game.i18n.localize("vn.io.defaultSetName");
		try {
			let { created: o, sets: s } = await $.exportToModule(n.presets, t, a, { full: n.full });
			this.existingSets = s, this._renderSetHint(e), ui.notifications.info(game.i18n.format(o ? "vn.dialog.exportSetCreated" : "vn.dialog.exportSetUpdated", {
				count: n.presets.length,
				moduleId: t,
				set: a
			})), this._showExportInstructions(t, {
				nameplate: r,
				backgroundFolder: i,
				setName: a,
				created: o,
				setsTotal: s.length
			});
		} catch (e) {
			ui.notifications.error(game.i18n.format("vn.dialog.exportError", { msg: e.message }));
		}
	}
	async _exportFile(e) {
		let t = await this._exportSelection(e);
		t && ($.exportToFile(t.presets, { full: t.full }), ui.notifications.info(game.i18n.format("vn.dialog.downloadingPresets", { count: t.presets.length })));
	}
	async _importFile(e, t) {
		let n = ++this.loadVersion;
		this._clearImport(e);
		try {
			let { presets: r, folders: i, report: a } = await $.readImportFile(t);
			if (n !== this.loadVersion) return;
			if (!r.length) {
				ui.notifications.warn(game.i18n.localize("vn.dialog.noPresetsInFile"));
				return;
			}
			this.importSource = {
				kind: "file",
				title: t.name
			}, this.selectedModuleId = null, this.moduleSets = [{
				presets: r,
				folders: i,
				report: a,
				implicit: !0
			}], this._selectImportSet(0), this.foundModules.length && this._renderModulesList(e), this._renderLibrary(e), this._renderImportSets(e), this._renderImportWarn(e), this._renderImportPresets(e);
		} catch (e) {
			ui.notifications.error(game.i18n.format("vn.dialog.fileReadError", { msg: e.message }));
		}
	}
	async _confirmReplacement(e, t) {
		let n = await k.getAll(), r = Object.values(n), i = JSON.stringify(n), a = e.filter((e) => Object.hasOwn(n, e.id)).length, o = game.i18n.format("vn.dialog.ioReplaceSummary", {
			total: r.length,
			retained: a,
			removed: r.length - a,
			final: e.length
		}), s = await C({
			window: { title: game.i18n.localize("vn.dialog.ioReplaceCollection") },
			classes: ["vn-confirm-dialog", "vn-io-confirm"],
			content: Xi([
				this.importWarning,
				o,
				game.i18n.localize("vn.dialog.ioFileLinks")
			].filter(Boolean), t),
			buttons: [
				{
					action: "cancel",
					label: game.i18n.localize("vn.dialog.btnCancel"),
					default: !0
				},
				...r.length ? [{
					action: "backup",
					label: game.i18n.localize("vn.dialog.ioBackup"),
					icon: "fas fa-download"
				}] : [],
				{
					action: "replace",
					label: game.i18n.localize("vn.dialog.btnReplaceAll"),
					icon: "fas fa-trash"
				}
			]
		});
		return s === "backup" && $.exportToFile(r, { full: !0 }), s === "replace" ? i : null;
	}
	async _importSelected(e, t = !1) {
		if (this.importing || t && this.importSource?.kind !== "file") return;
		let n = new Set([...e.querySelectorAll("#vn-io-import-presets .vn-io-preset-cb:checked")].map((e) => e.value)), r = this.modulePresets.filter((e) => n.has(e.id));
		if (!r.length) {
			ui.notifications.warn(game.i18n.localize("vn.dialog.selectAtLeastOnePreset"));
			return;
		}
		let i = this.moduleFolders, a = e.querySelector("#vn-io-import-tags")?.checked ? this._importTags() : [], o = this.importSource, s = this.modulePresets, c = e.querySelector(".vn-io-pane-import");
		this.importing = !0, c.inert = !0, this._updateIOImportCounter(e);
		try {
			let n = await Pi(r);
			if (!e.isConnected || o !== this.importSource || s !== this.modulePresets) return;
			if (t) {
				let t = await this._confirmReplacement(r, n);
				if (t === null) return;
				await this._commitImport(e, r, i, {
					replace: !0,
					expectedCollection: t,
					tags: a
				});
				return;
			}
			let { fresh: c, dupes: l } = await $.classifyImport(r), u = "new-only";
			if (l.length || n.missing.length || n.unknown.length) {
				let e = game.i18n.format("vn.dialog.ioImportSummary", {
					fresh: c.length,
					dupes: l.length
				});
				if (u = await C({
					window: { title: game.i18n.localize("vn.dialog.importPresetsDialogTitle") },
					classes: ["vn-confirm-dialog", "vn-io-confirm"],
					content: Xi([e], n),
					buttons: [
						...c.length ? [{
							action: "new-only",
							label: game.i18n.format("vn.dialog.btnImportFreshCount", { count: c.length }),
							icon: "fas fa-plus",
							default: !0
						}] : [],
						...l.length ? [{
							action: "overwrite",
							label: game.i18n.format("vn.dialog.ioWithOverwrite", { count: l.length }),
							icon: "fas fa-sync"
						}] : [],
						{
							action: "cancel",
							label: game.i18n.localize("vn.dialog.btnCancel"),
							default: !c.length
						}
					]
				}), !u || u === "cancel") return;
			}
			let d = u === "overwrite" ? l.map((e) => e.id) : [];
			await this._commitImport(e, u === "new-only" ? c : r, i, {
				overwriteIds: d,
				tags: a
			});
		} catch (e) {
			ui.notifications.error(game.i18n.format("vn.dialog.ioImportError", { msg: e.message }));
		} finally {
			c.inert = !1, this.importing = !1, this._updateIOImportCounter(e);
		}
	}
	async _commitImport(e, t, n, r) {
		let i = t.length === this.modulePresets.length, a = await this._promptFolderImportChoice(i ? n : Ni(t, n));
		if (a === null) return;
		let o = await $.mergeImport(t, !1, a, r);
		ui.notifications.info(game.i18n.format("vn.dialog.importedPresets", { count: o })), this._hooks.onImported?.(e), this.refreshExportList(e);
	}
	_scanModules(e) {
		this.loadVersion++, this.foundModules = $.scanModules(), this._clearImport(e);
	}
	_clearImport(e) {
		this.selectedModuleId = null, this.importSource = null, this.moduleSets = [], this._selectImportSet(0), this._renderModulesList(e), this._renderLibrary(e), this._renderImportSets(e), this._renderImportWarn(e), this._renderImportPresets(e);
	}
	_showExportInstructions(e, t = {}) {
		let n = $.moduleJsonSnippet(t), r = new foundry.applications.api.DialogV2({
			window: {
				title: game.i18n.localize("vn.dialog.exportDoneTitle"),
				icon: "fas fa-check-circle"
			},
			classes: ["vn-instructions-dialog"],
			position: { width: 520 },
			content: qi(e, t, n),
			buttons: [{
				action: "ok",
				label: game.i18n.localize("vn.dialog.btnOk"),
				icon: "fas fa-check",
				default: !0
			}]
		});
		r.addEventListener("render", () => {
			r.element.querySelector("#vn-io-copy-snippet")?.addEventListener("click", async (e) => {
				e.preventDefault(), await navigator.clipboard.writeText(n);
				let t = r.element.querySelector("#vn-io-copy-snippet");
				t && (t.innerHTML = $i(!0), setTimeout(() => {
					t.innerHTML = $i();
				}, 2e3));
			});
		}), r.render({ force: !0 });
	}
};
// scripts/visual-dialog/dialog/vn-portrait-scale-dialog.ts
function ta(e, t) {
	let n = Math.round(e * 100), r = [
		50,
		75,
		100,
		125,
		150,
		200
	], i = Jt((e) => t(e / 100, !1), 30), a = new foundry.applications.api.DialogV2({
		classes: ["vn-scale-window"],
		window: {
			title: game.i18n.localize("vn.dialog.portraitSizeTitle"),
			icon: "fas fa-expand-arrows-alt"
		},
		position: {
			width: 380,
			height: "auto"
		},
		content: `<div class="vn-scale-dialog">
            <div class="vn-scale-header"><label>${game.i18n.localize("vn.dialog.scaleLabel")}</label><span class="vn-scale-value" id="scale-value">${n}%</span></div>
            <input type="range" id="portrait-scale-slider" name="scaleSlider" min="50" max="200" step="5" value="${n}">
            <div class="vn-scale-presets">${r.map((e) => `<button type="button" class="vn-btn vn-scale-preset ${e === n ? "active" : ""}" data-scale="${e}">${e}%</button>`).join("")}</div>
        </div>`,
		buttons: [{
			action: "apply",
			label: game.i18n.localize("vn.dialog.btnApplyForAll"),
			icon: "fas fa-check",
			default: !0,
			callback: (e, n) => t(parseInt(n.form.elements.namedItem("scaleSlider").value) / 100, !0)
		}, {
			action: "cancel",
			label: game.i18n.localize("vn.dialog.btnCancel"),
			icon: "fas fa-times"
		}]
	});
	return a.addEventListener("render", () => {
		let e = a.element, n = e.querySelector("#portrait-scale-slider"), r = e.querySelector("#scale-value");
		n?.addEventListener("input", () => {
			r.textContent = n.value + "%", i(parseInt(n.value)), e.querySelectorAll(".vn-scale-preset").forEach((e) => e.classList.toggle("active", e.dataset.scale === n.value));
		}), e.querySelectorAll(".vn-scale-preset").forEach((i) => {
			i.addEventListener("click", (a) => {
				a.preventDefault();
				let o = parseInt(i.dataset.scale);
				n.value = String(o), r.textContent = o + "%", t(o / 100, !1), e.querySelectorAll(".vn-scale-preset").forEach((e) => e.classList.remove("active")), i.classList.add("active");
			});
		});
	}), a.addEventListener("close", i.cancel, { once: !0 }), a;
}
// scripts/visual-dialog/dialog/vn-dialog-builder.ts
var na = ["initialEntrance", "characterEntrance"], ra = class e {
	_getState;
	_actions;
	_favorites;
	tabs;
	_characters;
	_window;
	_scaleDialog;
	_pendingFlipped;
	_pendingScales;
	_pendingSpeakers;
	_stepEdit = null;
	constructor({ getState: e, actions: t, favorites: n, tabs: r = {} }) {
		this._getState = e, this._actions = t, this._favorites = n, this.tabs = {
			background: r.background ?? new or("player-queue"),
			effects: r.effects ?? new dr(),
			overlays: r.overlays ?? new Pr(),
			music: r.music ?? new Zr(),
			presets: r.presets ?? new Ai(),
			adventureIO: r.adventureIO ?? new ea()
		}, this._characters = new tr(n), this._window = new jn((e) => {
			e && (this.tabs.presets.dispose(e), this.tabs.overlays.dispose()), this._characters.reset();
		}), this._scaleDialog = null, this._pendingFlipped = null, this._pendingScales = null, this._pendingSpeakers = null;
	}
	get dialog() {
		return this._window.dialog;
	}
	get state() {
		return this._getState();
	}
	openSceneDialog() {
		return this._show(!1);
	}
	editSceneDialog() {
		return this.state.isActive ? this._show(!0) : void 0;
	}
	async openStep(e, t, n) {
		this.dialog || (await this.editSceneDialog(), await new Promise((e) => requestAnimationFrame(e)));
		let r = this.dialog;
		if (!r) return;
		if (await r.maximize?.(), r.bringToFront?.(), this._stepEdit && !this._stepEdit.whole && this._stepEdit.stepId === t && !n) {
			r.element.querySelector(".vn-tab-btn[data-tab=\"characters\"]")?.click();
			return;
		}
		let i = r.element;
		i.querySelector(".vn-tab-btn[data-tab=\"presets\"]")?.click(), await this.tabs.presets.showStep(i, e, t, n ? "settings" : "load");
	}
	openDefaultsDialog() {
		return this._show(!1, !0);
	}
	static forDefaults() {
		let t = new x(), n = /* @__PURE__ */ new Set();
		return new e({
			getState: () => t,
			favorites: {
				load: () => {},
				list: () => [...n],
				add: (e) => n.add(e),
				remove: (e) => n.delete(e)
			}
		});
	}
	static _STEP_EDIT_TAB_KEY = "player-queue.vn-step-edit-tab";
	_show(e, t = !1) {
		return this._window.open(async (n) => {
			this._pendingFlipped = null, this._pendingScales = null, this._pendingSpeakers = null, this._stepEdit = null, this._characters.reset(n);
			let r = (globalThis.canvas?.tokens?.placeables ?? []).filter((e) => !!e.actor);
			if (await this.tabs.background.restoreLastPath(), n.aborted || (await this._favorites.load(), n.aborted)) return;
			let i = t ? [] : await k.getSorted();
			if (n.aborted) return;
			let a = t ? "" : this.tabs.presets.generateTab(i), o = t ? "" : this.tabs.adventureIO.generateTab(i), s = e ? {} : xe();
			return {
				content: this._generateContent(r, e ? this.state : null, a, o, s, t),
				isEdit: e,
				isDefaults: t,
				applyScene: (e, t) => this._applyScene(e, t),
				saveDefaults: (e) => this._saveDefaults(e),
				bind: (r) => this._setupInteractions(r, n, e, s, t)
			};
		});
	}
	close() {
		this._window.close();
	}
	_applyScene(e, t) {
		let n = e.element, r = n.querySelector(".vn-scene-dialog--tabs").dataset.mode === "edit" && this.state.isActive;
		this._handleSubmit(n, r, t) === !1 || e.options.form.closeOnSubmit || (t && this._characters.moveTokensToPositions(n, this.state), r || this._setMode(e, !0));
	}
	_setMode(e, t) {
		let n = this._window.setMode(e, t);
		this._syncFooter(e.element, n);
	}
	sceneClosed() {
		let e = this.dialog;
		e?.rendered && !e.options.form.closeOnSubmit && this._setMode(e, !1);
	}
	_handleSubmit(e, t, n = !1) {
		let r = this._gatherDialogPayload(e, { backgroundOnly: n });
		delete r.portraitScale, delete r.speakers, r.flipped = this._pendingFlipped == null ? t ? null : {} : r.flipped, r.portraitScales = this._pendingScales == null ? t ? null : {} : r.portraitScales, r.gmOnly = e.querySelector("#vn-gm-only-toggle")?.checked ?? !1, this._pendingFlipped = null, this._pendingScales = null, this._pendingSpeakers = null;
		let i = r;
		return t ? this._actions.updateSceneLayout(i) : this._actions.createScene(i);
	}
	async _saveDefaults(e) {
		try {
			await v(this._gatherDialogPayload(e.element));
		} catch (e) {
			console.error(`${E} | Could not save scene defaults`, e), ui.notifications.error(game.i18n.localize("settingsApp.saveFailed"));
			return;
		}
		ui.notifications.info(game.i18n.localize("settingsApp.sceneDefaultsSaved")), await e.close({ submitted: !0 });
	}
	_setupInteractions(e, t, n, r = {}, i = !1) {
		pn(e, t), this._characters.attachListeners(e, { saveNameplatePreferences: !i }), this.tabs.background.attachListeners(e), Nn(e, t);
		let a = e.querySelector(".form-footer button[data-action=create]");
		a && !i && a.insertAdjacentHTML("beforeend", `<small class="vn-private-label"> · ${game.i18n.localize("vn.dialog.gmOnlyLabel")}</small>
                <small class="vn-public-label"> · ${game.i18n.localize("vn.dialog.publicAudience")}</small>`);
		let o = e.querySelector(".vn-tab-panel[data-tab=\"frame\"]");
		if (o) {
			Oe(o, t);
			let n = () => {
				o.classList.contains("active") && this._previewFrame(e);
			}, r = new ResizeObserver(n);
			r.observe(o), t.addEventListener("abort", () => r.disconnect(), { once: !0 }), window.addEventListener("resize", n, { signal: t });
		}
		o?.querySelector("[data-frame-control=\"tintColor\"]")?.addEventListener("change", (e) => d(e.target));
		for (let t of [
			"change",
			"input",
			"click"
		]) o?.addEventListener(t, () => this._previewFrame(e));
		ye(e, { signal: t }), this.tabs.effects.attachListeners(e, t), this.tabs.overlays.attachListeners(e, { getBackground: () => this.tabs.background.readState(e).background }), this.tabs.music.attachListeners(e), this._setupTabs(e), !n && r.leftIds && (this._characters.applyPreset(e, r), this._pendingFlipped = r.flipped ?? null, this._pendingScales = r.portraitScales ?? null), i || (this.tabs.presets.attachListeners(e, {
			sceneLifetime: () => this._actions.sceneLifetime?.(),
			gatherState: (e) => this._gatherDialogState(e),
			applyPreset: async (e, t) => {
				await this._canReplaceStep() && (this.endStepEdit(e), this.applyPreset(e, He(t)));
			},
			launchScene: async (t, n = null, r = !1, i) => {
				let a = this.dialog;
				if (!await this._canReplaceStep()) return;
				let o = r || !!e.querySelector("#vn-gm-only-toggle")?.checked;
				if (await this._actions.launchPreset(t, {
					stepIndex: n,
					gmOnly: o,
					stateId: i
				}) && this.dialog === a) {
					if (this.endStepEdit(e), a.options.form.closeOnSubmit) return a.close();
					this.applyPreset(e, this.state.toPayload()), this._pendingFlipped = this._pendingScales = this._pendingSpeakers = null, this._setMode(a, !0), this.syncPrivacy();
				}
			},
			getLiveState: () => this.state.isActive ? this.state : null,
			onSequenceChanged: (e) => this._actions.syncSequence(e),
			onPresetCreated: (t) => {
				e.querySelector(".vn-scene-dialog--tabs").dataset.mode === "edit" && this._actions.bindPreset(t);
			},
			canLoadStep: () => this._canReplaceStep(),
			beginStepEdit: (e, t) => this.beginStepEdit(e, t),
			beginPresetEdit: (e, t, n) => this.beginPresetEdit(e, t, n),
			syncPresetActors: (e) => this._actions.syncPresetActors(e),
			onChanged: (e) => this.tabs.adventureIO.refreshExportList(e)
		}), this.tabs.adventureIO.attachListeners(e, { onImported: (e) => this.tabs.presets.refresh(e) }), this._syncFooter(e, "characters"), this._setupStepEditBanner(e), n && this.state.isActive && (this.syncPrivacy(), requestAnimationFrame(() => {
			!t.aborted && e.isConnected && (this._characters.moveTokensToPositions(e, this.state), this._setDefaults(e));
		})));
	}
	syncPrivacy() {
		let e = this.dialog?.element?.querySelector(".vn-scene-dialog--tabs[data-mode=\"edit\"]");
		e && (e.querySelector("#vn-gm-only-toggle").checked = this._actions.isPrivate?.() ?? !1);
	}
	_setupTabs(t) {
		t.querySelectorAll(".vn-tab-btn").forEach((n) => {
			n.addEventListener("click", (r) => {
				r.preventDefault();
				let i = n.dataset.tab;
				t.querySelectorAll(".vn-tab-btn").forEach((e) => e.classList.remove("active")), t.querySelectorAll(".vn-tab-panel").forEach((e) => e.classList.remove("active")), n.classList.add("active"), t.querySelector(`.vn-tab-panel[data-tab="${i}"]`)?.classList.add("active");
				let a = t.querySelector(".vn-scene-dialog--tabs");
				a && (a.dataset.tab = i), this._stepEdit && !e._NO_APPLY_TABS.has(i) && Ve(e._STEP_EDIT_TAB_KEY, i), i === "frame" && this._previewFrame(t), i === "overlays" && this.tabs.overlays.refreshBackdrop(t), this._window.syncTitle(i), this._syncFooter(t, i);
			});
		});
	}
	static _NO_APPLY_TABS = /* @__PURE__ */ new Set(["presets", "adventure-io"]);
	_previewFrame(e) {
		let t = e.querySelector(".vn-frame-screen");
		if (!t) return;
		let { background: n } = this.tabs.background.readState(e);
		Nt(e, n), t.parentElement.style.setProperty("--vn-preview-ratio", String(innerWidth / innerHeight));
		let r = t.querySelector(".vn-frame-image"), a = i(n);
		if (a) {
			let e = r.querySelector("video");
			e || (e = document.createElement("video"), e.muted = !0, e.preload = "metadata", r.append(e)), e.getAttribute("src") !== n && (e.src = n);
		} else r.replaceChildren();
		r.style.backgroundImage = !a && n && n !== "none" ? "url(" + JSON.stringify(n) + ")" : "none", Mn(e, t, r);
	}
	_syncFooter(t, n) {
		let r = t.querySelector(".form-footer");
		if (!r) return;
		let i = !!this._stepEdit || e._NO_APPLY_TABS.has(n);
		for (let e of ["create", "background-only"]) {
			let t = r.querySelector(`button[data-action="${e}"]`);
			t && (t.hidden = i, t.disabled = i);
		}
		let a = r.querySelector("button[data-action=\"background-only\"]");
		a && (a.title = game.i18n.localize(t.querySelector(".vn-scene-dialog--tabs")?.dataset.mode === "edit" ? "vn.dialog.btnRemoveCharactersHint" : "vn.dialog.btnBackgroundOnlyHint"));
		let o = r.querySelector("button[data-action=\"cancel\"] span");
		o && (o.dataset.label ??= o.textContent, o.textContent = i ? game.i18n.localize("vn.dialog.btnClose") : o.dataset.label);
	}
	_canReplaceStep() {
		return !this._stepEdit || foundry.applications.api.DialogV2.confirm({
			window: { title: game.i18n.localize("vn.sequence.editInProgress") },
			classes: ["vn-confirm-dialog"],
			content: `<p>${game.i18n.localize("vn.sequence.discard")}</p>`
		});
	}
	beginStepEdit(e, { preset: t, step: n, stepId: r, index: i, stateId: a }) {
		let o = a ? t.steps?.find((e) => e.id === r)?.states?.find((e) => e.id === a)?.name : null;
		this._beginEdit(e, n, {
			presetId: t.id,
			stepId: r,
			index: i,
			name: t.name,
			stateId: a
		}, {
			text: game.i18n.format("vn.sequence.editBanner", {
				n: i + 1,
				name: t.name
			}) + (n.title ? ` · ${n.title}` : "") + (o ? ` · ${o}` : ""),
			prev: !a && i > 0,
			next: !a && i < t.steps.length - 1
		});
	}
	beginPresetEdit(e, t, n) {
		let r = n ? t.states?.find((e) => e.id === n)?.name : null;
		this._beginEdit(e, He(ln(t, n)), {
			presetId: t.id,
			index: 0,
			name: t.name,
			whole: !0,
			stateId: n
		}, {
			text: game.i18n.format("vn.dialog.presetEditBanner", { name: t.name }) + (r ? ` · ${r}` : ""),
			prev: !1,
			next: !1
		});
	}
	_beginEdit(t, n, r, i) {
		let a = this._stepEdit?.draft ?? this._gatherDialogPayload(t), o = [
			this._pendingFlipped,
			this._pendingScales,
			this._pendingSpeakers
		];
		this.applyPreset(t, n), this._stepEdit = {
			...r,
			draft: a,
			transforms: this._stepEdit?.transforms ?? o
		}, t.querySelector(".vn-edit-banner-prev").hidden = !i.prev, t.querySelector(".vn-edit-banner-next").hidden = !i.next;
		let s = t.querySelector(".vn-edit-banner");
		s && (s.querySelector(".vn-edit-banner-text").textContent = i.text, s.querySelector(".vn-edit-banner-save-label").textContent = game.i18n.localize(r.whole ? "vn.dialog.presetEditSave" : "vn.sequence.editSave"), s.hidden = !1);
		let c = t.querySelector(".vn-scene-dialog--tabs");
		c && (c.dataset.editing = "step");
		let l = c?.dataset.tab;
		if (!l || e._NO_APPLY_TABS.has(l)) {
			let n = _(e._STEP_EDIT_TAB_KEY);
			((typeof n == "string" && !e._NO_APPLY_TABS.has(n) ? t.querySelector(`.vn-tab-btn[data-tab="${CSS.escape(n)}"]`) : null) ?? t.querySelector(".vn-tab-btn[data-tab=\"characters\"]"))?.click();
		} else l === "overlays" && this.tabs.overlays.refreshBackdrop(t);
	}
	endStepEdit(e) {
		this._stepEdit = null;
		let t = e.querySelector(".vn-edit-banner");
		t && (t.hidden = !0), e.querySelector(".vn-scene-dialog--tabs")?.removeAttribute("data-editing");
	}
	_setupStepEditBanner(e) {
		e.querySelector(".vn-edit-banner")?.addEventListener("click", async (t) => {
			let n = t.target.closest(".vn-edit-banner-save, .vn-edit-banner-prev, .vn-edit-banner-next");
			if (!n || (t.preventDefault(), !this._stepEdit)) return;
			let r = this._stepEdit, i = Number(n.dataset.offset || 0), a = e.querySelectorAll(".vn-edit-banner button");
			a.forEach((e) => e.disabled = !0);
			let o;
			try {
				o = r.stateId && r.whole ? await this.tabs.presets.saveFormToState(e, r.presetId, r.stateId) : r.whole ? await this.tabs.presets.saveFormToPreset(e, r.presetId) : await this.tabs.presets.saveFormToStep(e, r);
			} finally {
				a.forEach((e) => e.disabled = !1);
			}
			if (r !== this._stepEdit || !o) return;
			if (r.whole) {
				ui.notifications.info(game.i18n.format("vn.dialog.presetEditSaved", { name: r.name })), this.endStepEdit(e), e.querySelector(".vn-tab-btn[data-tab=\"presets\"]")?.click(), await this.tabs.presets.showPreset(e, r.presetId);
				return;
			}
			let s = await k.load(r.presetId), c = s?.steps?.findIndex((e) => e.id === r.stepId) ?? -1;
			!i && c >= 0 && ui.notifications.info(game.i18n.format("vn.sequence.stepUpdated", { n: c + 1 }));
			let l = c >= 0 && i && s.steps[c + i];
			this.endStepEdit(e), l ? (this.applyPreset(e, r.draft), [this._pendingFlipped, this._pendingScales, this._pendingSpeakers] = r.transforms, await this.tabs.presets.showStep(e, r.presetId, l.id, "load")) : (e.querySelector(".vn-tab-btn[data-tab=\"presets\"]")?.click(), await this.tabs.presets.showStep(e, r.presetId, r.stepId));
		}), e.querySelector(".vn-edit-banner-cancel")?.addEventListener("click", (t) => {
			t.preventDefault();
			let n = this._stepEdit;
			n && (this.applyPreset(e, n.draft), [this._pendingFlipped, this._pendingScales, this._pendingSpeakers] = n.transforms, this.endStepEdit(e), e.querySelector(".vn-tab-btn[data-tab=\"presets\"]")?.click(), n.whole ? this.tabs.presets.showPreset(e, n.presetId) : this.tabs.presets.showStep(e, n.presetId, n.stepId));
		});
	}
	_setDefaults(e) {
		let t = this.state;
		this._setEntrances(e, t), qe(e, t), this.tabs.background.applyState(e, t), this.tabs.effects.applyState(e, t), this.tabs.overlays.applyState(e, t), this._characters.applyDefaults(e, t), this.tabs.music.applyState(e, t);
	}
	applyPreset(e, t) {
		let n = Ze(t);
		this._setEntrances(e, n), this._pendingFlipped = n.flipped || {}, this._pendingScales = n.portraitScales || {}, this._pendingSpeakers = n.speakers || {}, this._characters.applyPreset(e, n), qe(e, n), this.tabs.background.applyState(e, n), this.tabs.effects.applyState(e, n), this.tabs.overlays.applyState(e, n), this.tabs.music.applyState(e, n);
	}
	_gatherSpeakers(e) {
		let t = this._pendingSpeakers ?? (this.state.isActive ? this.state.speakers : null);
		return Object.fromEntries(x.POSITIONS.map((n) => {
			let r = t?.[n] ?? null;
			return [n, r && e[n].includes(r) ? r : null];
		}));
	}
	_gatherDialogState(e) {
		let t = new x();
		return t.fromPayload(this._gatherDialogPayload(e)), t;
	}
	_gatherDialogPayload(e, { backgroundOnly: t = !1 } = {}) {
		let n = In(e, { backgroundOnly: t }), { ids: r, portraitImages: i, portraitNames: a, visibility: s, charFx: c, charFxSettings: l, portraitNameplates: u } = n, d = this._pendingScales ?? (this.state.isActive ? this.state.portraitScales : {}), f = this._pendingFlipped ?? this.state.flipped, p = n.remap(d), m = n.remap(f);
		return vt({
			leftIds: r.left,
			centerIds: r.center,
			rightIds: r.right,
			...this.tabs.background.readState(e),
			...ot(e),
			...this._gatherEntrances(e),
			...this.tabs.effects.readState(e),
			...this.tabs.overlays.readState(e),
			portraitScale: this.state.portraitScale,
			portraitScales: p,
			speakers: this._gatherSpeakers(r),
			visibility: s,
			charFx: c,
			charFxSettings: l,
			portraitNameplates: u,
			...this.tabs.music.readState(e),
			flipped: Object.fromEntries(Object.entries(m).filter(([, e]) => e)),
			portraitImages: i,
			portraitNames: a,
			presetActors: [...e.querySelectorAll("#scene-participants .vn-token-option")].map((e) => e.dataset.actorId ? o(e.dataset.actorId) : e.dataset.tokenId || null).filter(Boolean)
		});
	}
	openScaleDialog() {
		if (!game.user.isGM) return;
		if (this._scaleDialog) try {
			this._scaleDialog.close();
		} catch {}
		let e = ta(this.state.portraitScale, (e, t) => this._actions.setPortraitScale(e, t));
		e.addEventListener("close", () => {
			this._scaleDialog === e && (this._scaleDialog = null);
		}, { once: !0 }), this._scaleDialog = e, e.render({ force: !0 });
	}
	_gatherEntrances(e) {
		return Object.fromEntries(na.map((t) => [t, T.resolveEntrance(e.querySelector(`[name="${t}"]`)?.value)]));
	}
	_setEntrances(e, t) {
		for (let n of na) {
			let r = e.querySelector(`[name="${n}"]`);
			r && (r.value = T.resolveEntrance(t[n]));
		}
	}
	_entrancesHTML(e) {
		return `<fieldset class="vn-entrances">
            <legend><i class="fas fa-person-walking-arrow-right"></i> ${game.i18n.localize("vn.entrance.title")}</legend>
            ${na.map((t) => `<label class="vn-entrance-field">
                <span>${game.i18n.localize(`vn.entrance.${t}`)}</span>
                <select name="${t}" title="${game.i18n.localize(`vn.entrance.${t}Hint`)}">
                    ${T.ENTER_TYPES.map((n) => `<option value="${n}"${T.resolveEntrance(e?.[t]) === n ? " selected" : ""}>${game.i18n.localize(`vn.entrance.types.${n}`)}</option>`).join("")}
                </select>
            </label>`).join("")}
        </fieldset>`;
	}
	_generateContent(e, t, n = "", r = "", i = {}, a = !1) {
		let o = t ?? je(i), s = o.background || null, c = o.particleEffect || "none", l = o.visualEffect || "none", u = D(o), d = o.soundCues || [];
		return `<div class="vn-scene-dialog vn-scene-dialog--tabs" data-tab="characters" data-mode="${a ? "defaults" : t ? "edit" : "create"}">
            ${a ? "" : `<div class="vn-edit-banner" hidden>
                <i class="fas fa-pen-to-square"></i>
                <span class="vn-edit-banner-text"></span>
                <button type="button" class="vn-btn vn-btn-sm vn-btn-accent vn-edit-banner-save"><i class="fas fa-floppy-disk"></i> <span class="vn-edit-banner-save-label">${game.i18n.localize("vn.sequence.editSave")}</span></button>
                <button type="button" class="vn-btn vn-btn-sm vn-edit-banner-prev" data-offset="-1" title="${game.i18n.localize("vn.sequence.savePrev")}" aria-label="${game.i18n.localize("vn.sequence.savePrev")}"><i class="fas fa-backward-step"></i></button>
                <button type="button" class="vn-btn vn-btn-sm vn-edit-banner-next" data-offset="1" title="${game.i18n.localize("vn.sequence.saveNext")}" aria-label="${game.i18n.localize("vn.sequence.saveNext")}"><i class="fas fa-forward-step"></i></button>
                <button type="button" class="vn-btn vn-btn-sm vn-edit-banner-cancel">${game.i18n.localize("vn.sequence.editCancel")}</button>
            </div>`}
            <div class="vn-tabs">
                <button type="button" class="vn-tab-btn active" data-tab="characters" title="${game.i18n.localize("vn.dialog.tabCharacters")}"><i class="fas fa-users"></i><span class="vn-tab-label">${game.i18n.localize("vn.dialog.tabCharacters")}</span></button>
                <button type="button" class="vn-tab-btn" data-tab="background" title="${game.i18n.localize("vn.dialog.tabBackground")}"><i class="fas fa-image"></i><span class="vn-tab-label">${game.i18n.localize("vn.dialog.tabBackground")}</span></button>
                <button type="button" class="vn-tab-btn" data-tab="frame" title="${game.i18n.localize("vn.frame.title")}"><i class="fas fa-film"></i><span class="vn-tab-label">${game.i18n.localize("vn.frame.title")}</span></button>
                <button type="button" class="vn-tab-btn" data-tab="effects" title="${game.i18n.localize("vn.dialog.tabEffects")}"><i class="fas fa-wand-magic-sparkles"></i><span class="vn-tab-label">${game.i18n.localize("vn.dialog.tabEffects")}</span></button>
                ${a ? "" : `<button type="button" class="vn-tab-btn" data-tab="overlays" title="${game.i18n.localize("vn.dialog.tabOverlays")}"><i class="fas fa-layer-group"></i><span class="vn-tab-label">${game.i18n.localize("vn.dialog.tabOverlays")}</span></button>`}
                <button type="button" class="vn-tab-btn" data-tab="music" title="${game.i18n.localize("vn.dialog.tabMusic")}"><i class="fas fa-music"></i><span class="vn-tab-label">${game.i18n.localize("vn.dialog.tabMusic")}</span></button>
                ${a ? "" : `<button type="button" class="vn-tab-btn" data-tab="presets" title="${game.i18n.localize("vn.dialog.tabPresets")}"><i class="fas fa-bookmark"></i><span class="vn-tab-label">${game.i18n.localize("vn.dialog.tabPresets")}</span></button>
                <button type="button" class="vn-tab-btn" data-tab="adventure-io" title="${game.i18n.localize("vn.dialog.tabAdventures")}"><i class="fas fa-boxes-stacked"></i><span class="vn-tab-label">${game.i18n.localize("vn.dialog.tabAdventures")}</span></button>
                <label class="vn-gm-only-toggle" title="${game.i18n.localize("vn.dialog.gmOnlyToggleTitle")}">
                    <input type="checkbox" id="vn-gm-only-toggle"><span class="vn-toggle-track"></span>
                    <span class="vn-gm-label"><span class="vn-private-label"><i class="fas fa-eye-slash"></i> ${game.i18n.localize("vn.dialog.gmOnlyLabel")}</span>
                    <span class="vn-public-label"><i class="fas fa-users"></i> ${game.i18n.localize("vn.dialog.publicAudience")}</span></span>
                </label>`}
            </div>
            <div class="vn-tab-panel active" data-tab="characters">
                ${this._characters.generateTab(e, t, this._entrancesHTML(o))}
            </div>
            <div class="vn-tab-panel" data-tab="background">
                ${this.tabs.background.generateSelector(s, { manageFolders: !a })}
            </div>
            <div class="vn-tab-panel" data-tab="frame">
                <div class="vn-frame-editor">
                    <div class="vn-frame-sample"><div class="vn-frame-screen"><div class="vn-frame-image"></div><div class="vn-frame-bars"></div></div>
                        <p>${game.i18n.localize("vn.frame.previewNote")}</p>
                    </div>
                    ${Yt(o)}
                </div>
            </div>
            <div class="vn-tab-panel" data-tab="effects">
                ${this.tabs.effects.generateTab(c, l, o)}
            </div>
            ${a ? "" : `<div class="vn-tab-panel" data-tab="overlays">
                ${this.tabs.overlays.generateTab(o.overlays, o.lights)}
            </div>`}
            <div class="vn-tab-panel" data-tab="music">
                ${this.tabs.music.generateTab(u, d)}
            </div>
            ${a ? "" : `<div class="vn-tab-panel" data-tab="presets">${n}</div>
            <div class="vn-tab-panel" data-tab="adventure-io">${r}</div>`}
        </div>`;
	}
};
export { ra as VNDialogBuilder };
