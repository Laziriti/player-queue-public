import { C as e, E as t, S as n, T as r, f as i, m as a, p as o, r as s, s as c, y as l } from "./vn-scene-frame-CzrV4W8w.js";
import { $t as u, A as d, An as f, At as p, B as m, Bn as h, Cn as g, Ct as _, Dn as v, E as y, F as b, G as x, Gn as S, H as ee, I as te, It as ne, J as C, K as w, Kn as re, Kt as ie, L as ae, Ln as oe, M as se, N as ce, O as T, On as le, P as ue, Pt as de, Q as fe, Qt as pe, R as me, Rn as he, Sn as ge, St as _e, T as ve, Tn as ye, Tt as be, U as xe, Ut as Se, Vn as Ce, W as we, Wn as E, Wt as Te, X as Ee, Xn as De, Y as Oe, Z as ke, Zn as Ae, _r as je, _t as D, a as Me, an as Ne, ar as Pe, at as Fe, bt as Ie, c as Le, cn as Re, cr as ze, d as Be, dn as Ve, dt as O, er as He, et as Ue, f as We, fr as Ge, ft as Ke, gr as qe, gt as k, h as Je, hn as Ye, hr as Xe, ht as Ze, i as Qe, ir as $e, it as et, jt as tt, l as nt, ln as rt, lr as it, lt as at, m as ot, mr as st, mt as A, n as ct, nn as lt, nt as ut, o as dt, on as ft, or as j, ot as pt, p as mt, pr as ht, pt as gt, q as _t, qn as vt, qt as yt, r as bt, rn as xt, rr as St, rt as Ct, s as wt, sn as Tt, sr as Et, st as Dt, t as Ot, tr as kt, tt as At, u as jt, un as Mt, ut as M, vr as Nt, wt as Pt, x as Ft, xn as It, y as Lt, yn as Rt, yt as zt, z as Bt, zn as Vt } from "./timing-D3ob2emY.js";
import { a as Ht, d as Ut, f as Wt, i as Gt, n as Kt, o as qt, r as Jt, t as Yt } from "./vn-overlays-Fu-B66WH.js";
import { a as Xt, c as Zt, i as Qt, n as $t, t as en } from "./vn-lights-B9PmE569.js";
import { i as tn, n as nn, t as rn } from "./config-B8AgLP9H.js";
// scripts/visual-dialog/dialog/vn-character-form.ts
var an = /* @__PURE__ */ new WeakMap();
function on(e, t) {
	an.set(e, t), e.toggleAttribute("data-nameplate-override", Object.keys(t).length > 0);
}
function sn(e, { backgroundOnly: t = !1 } = {}) {
	let n = /* @__PURE__ */ new Map(), r = [], a = {
		left: [],
		center: [],
		right: []
	}, o = {}, s = {}, c = {}, l = {}, u = {}, d = {}, f = /* @__PURE__ */ new Map(), p = e.querySelectorAll("#left-tokens .vn-token-option, #center-tokens .vn-token-option, #right-tokens .vn-token-option");
	for (let e of p) {
		let p = e.dataset.actorId ? `actor-${e.dataset.actorId}` : e.dataset.tokenId;
		if (!p) continue;
		let m = n.get(p) ?? 0;
		n.set(p, m + 1);
		let h = m === 0 ? p : `${p}#${m}`, g = e.closest(".vn-token-selector").dataset.position;
		r.push({
			element: e,
			rawId: p,
			instanceId: h,
			position: g
		});
		let _ = e.dataset.tokenId;
		if (_ && !i(_) && f.set(_, h), t) continue;
		a[g].push(h);
		let v = e.querySelector(".vn-token-preview img")?.getAttribute("src"), y = e.querySelector(".vn-token-name")?.textContent?.trim();
		v && (o[h] = v), y && (s[h] = y);
		let b = e.dataset.visibility ?? "visible";
		b !== "visible" && (c[h] = b);
		let x = e.dataset.charFx;
		if (x && x !== "none" && (l[h] = x), e.dataset.charFxSettings) {
			let t = le(JSON.parse(e.dataset.charFxSettings));
			Object.keys(t).length && (d[h] = t);
		}
		let S = an.get(e);
		S && Object.keys(S).length && (u[h] = S);
	}
	return {
		records: r,
		ids: a,
		portraitImages: o,
		portraitNames: s,
		visibility: c,
		charFx: l,
		charFxSettings: d,
		portraitNameplates: u,
		remap: (e) => {
			if (!e || !Object.keys(e).length) return e;
			let t = {};
			for (let [n, r] of Object.entries(e)) {
				let e = f.get(n) ?? n;
				(f.has(n) || t[e] === void 0) && (t[e] = r);
			}
			return t;
		}
	};
}
// scripts/visual-dialog/dialog/vn-nameplate-dialog.ts
var cn = "__inherit__", ln = "__world__", N = (e) => game.i18n.localize(e);
function un(e) {
	return e === null ? ln : e ?? cn;
}
function dn(e) {
	let t = {
		frame: e.frame.value,
		font: e.font.value,
		color: e.colorMode.value === "custom" ? e.color.value : e.colorMode.value
	};
	return Object.fromEntries(Object.entries(t).filter(([, e]) => e !== cn).map(([e, t]) => [e, t === ln ? null : t]));
}
async function fn({ name: e, authored: t, personal: n, remembers: r, signal: i }) {
	let a = await kt();
	if (i?.aborted) return null;
	let o = new Map(a.map((e) => [it(e), e])), s = t.frame;
	s && s !== "__hidden__" && o.set(it(s), s);
	let c = (e, t, n) => `<option value="${E(e)}"${e === n ? " selected" : ""}>${E(t)}</option>`, l = (e, t, n, r, i = "") => `<label class="vn-nameplate-field">
        <span>${E(t)}</span><select name="${e}">
            ${c(cn, N("vn.nameplates.inherit"), n)}
            ${c(ln, N("vn.nameplates.world"), n)}
            ${r.map(([e, t]) => c(e, t, n)).join("")}${i}
        </select></label>`, u = St([...o.values()]).map(({ label: e, paths: t }) => `<optgroup label="${E(e)}">${t.map((e) => c(e, $e(e), s)).join("")}</optgroup>`).join(""), d = t.color ? "custom" : un(t.color);
	return T({
		classes: ["vn-confirm-dialog", "vn-nameplate-window"],
		window: {
			title: game.i18n.format("vn.nameplates.editTitle", { name: e }),
			icon: "fas fa-id-badge"
		},
		position: { width: 460 },
		modal: !0,
		content: `<div class="vn-nameplate-editor">
            <div class="vn-nameplate-preview" aria-label="${E(N("vn.nameplates.preview"))}">
                <div class="vn-character active">
                    <div class="vn-character-nameplate"><span class="vn-nameplate-text">${E(e)}</span></div>
                </div>
                <span class="vn-nameplate-preview-hidden">${E(N("vn.nameplates.previewHidden"))}</span>
            </div>
            ${l("frame", N("vn.nameplates.frame"), un(t.frame), [["", N("settingsApp.plateDefault")], [re, N("vn.nameplates.previewHidden")]], u)}
            ${l("font", N("vn.nameplates.font"), un(t.font), [["", N("settings.nameplateFont.defaultFont")], ...Object.entries(vt).map(([e, t]) => [e, t.label])])}
            <div class="vn-nameplate-color-field">
                ${l("colorMode", N("vn.nameplates.color"), d, [["", N("vn.nameplates.autoColor")], ["custom", N("vn.nameplates.customColor")]])}
                <input name="color" type="color" aria-label="${E(N("vn.nameplates.color"))}" value="${E(t.color || n.color || "#fff8e0")}">
            </div>
            ${r ? `<p class="hint">${E(N("vn.nameplates.rememberHint"))}</p>` : ""}
        </div>`,
		buttons: [{
			action: "apply",
			label: N("vn.nameplates.apply"),
			icon: "fas fa-check",
			default: !0,
			callback: (e, t) => dn(t.form.elements)
		}, {
			action: "cancel",
			label: N("vn.dialog.btnCancel"),
			icon: "fas fa-times"
		}]
	}, {
		onSubmit: (e) => He(e) ? e : null,
		onRender: (e) => {
			let t = e.element.querySelector(".vn-nameplate-editor"), r = t.closest("form").elements, a = t.querySelector(".vn-character"), o = () => {
				r.color.disabled = r.colorMode.value !== "custom", Ae(a, Pe(n, dn(r)));
			};
			t.addEventListener("input", o), o();
			let s = () => e.close();
			i?.aborted ? s() : i && (i.addEventListener("abort", s, { once: !0 }), e.addEventListener("close", () => i.removeEventListener("abort", s), { once: !0 }));
		}
	});
}
// scripts/visual-dialog/dialog/vn-characters-manager.ts
var pn = {
	visible: "fa-eye",
	hidden: "fa-eye-slash",
	"name-hidden": "fa-user-secret"
}, mn = {
	visible: "vn.dialog.vis.visible",
	hidden: "vn.dialog.vis.hidden",
	"name-hidden": "vn.dialog.vis.nameHidden"
}, P = (e) => e.target;
function hn() {
	let e = E(game.i18n.localize("vn.nameplates.edit"));
	return `<button type="button" class="vn-token-nameplate-btn" title="${e}" aria-label="${e}" draggable="false"><i class="fas fa-id-badge" aria-hidden="true"></i></button>`;
}
var gn = class e {
	static _TOKEN_SIZE_KEY = "player-queue:tokenCardSize";
	static _PARTICIPANTS_COLLAPSED_KEY = "player-queue:vn-participants-collapsed";
	_favorites;
	_signal;
	_root = null;
	_dropZones = /* @__PURE__ */ new WeakSet();
	_dragEls = /* @__PURE__ */ new WeakSet();
	_draggedEl = null;
	_tokenSearchQuery = "";
	_origin = null;
	constructor(e) {
		this._favorites = e, this.reset();
	}
	reset(e) {
		this._signal = e, this._root = null, this._dropZones = /* @__PURE__ */ new WeakSet(), this._dragEls = /* @__PURE__ */ new WeakSet(), this._draggedEl = null, this._tokenSearchQuery = "";
	}
	attachListeners(e, { saveNameplatePreferences: t = !0 } = {}) {
		this._root = e, this._setupDragAndDrop(e), this._setupFavoriteHandlers(e), this._setupActorsDragAndDrop(e), this._setupPoolTabs(e), this._setupHideButtons(e), this._setupCharFxMenu(e), this._setupNameplateButtons(e, t), this._attachCharacterControlListeners(e);
	}
	applyPreset(t, n) {
		t.querySelector(".vn-fx-menu:popover-open")?.hidePopover();
		let r = [
			...n.leftIds || [],
			...n.centerIds || [],
			...n.rightIds || []
		], o = t.querySelector("#available-tokens"), s = /* @__PURE__ */ new Set();
		for (let e of r) {
			let t = a(e);
			i(t) && s.add(t);
		}
		for (let n of s) {
			let s = i(n), c = t.querySelectorAll(`.vn-token-option[data-actor-id="${s}"]`), l = r.filter((e) => a(e) === n).length;
			for (let t = c.length; t < l; t++) {
				let t = game.actors.get(s);
				if (t && o) {
					let n = document.createElement("div");
					n.innerHTML = e.generateActorToken(t), o.append(n.firstElementChild);
				}
			}
		}
		let c = n.presetActors || [];
		for (let n of c) {
			let r = i(a(n));
			if (r && !t.querySelector(`.vn-token-option[data-actor-id="${r}"]`)) {
				let t = game.actors.get(r);
				if (t && o) {
					let n = document.createElement("div");
					n.innerHTML = e.generateActorToken(t), o.append(n.firstElementChild);
				}
			}
		}
		(s.size || c.length) && this._setupDragAndDrop(t), this.moveTokensToPositions(t, n);
		let l = t.querySelector("#scene-participants"), u = t.querySelector("#available-tokens");
		if (l) {
			l.innerHTML = "";
			let e = /* @__PURE__ */ new Set();
			for (let t of c) {
				let n = i(a(t));
				if (!n) continue;
				let r = u?.querySelector(`.vn-token-option[data-actor-id="${n}"]`);
				r && !e.has(r) && (e.add(r), l.append(r));
			}
			let n = t.querySelector(".vn-participants-badge");
			n && (n.textContent = String(l.querySelectorAll(".vn-token-option").length));
		}
		t.querySelectorAll(".vn-token-option").forEach((e) => this._applyVisIcon(e, "visible"));
		let d = n.visibility ?? (n.hidden ? Object.fromEntries(Object.entries(n.hidden).filter(([, e]) => e).map(([e]) => [e, "hidden"])) : {}), f = /* @__PURE__ */ new Set();
		for (let [e, n] of Object.entries(d)) {
			if (!n || n === "visible") continue;
			let r = this._findTokenElement(t, e, f, !0);
			r && (f.add(r), this._applyVisIcon(r, n));
		}
		t.querySelectorAll(".vn-token-option").forEach((e) => this._applyCharFxIcon(e, "none")), this._restoreCharFx(t, n.charFx, n.charFxSettings), this._restoreNameplates(t, n.portraitNameplates ?? void 0);
	}
	applyDefaults(e, t) {
		let n = /* @__PURE__ */ new Set();
		for (let [r, i] of Object.entries(t.visibility ?? {})) {
			if (!i || i === "visible") continue;
			let t = this._findTokenElement(e, r, n, !0);
			t && (n.add(t), this._applyVisIcon(t, i));
		}
		this._restoreCharFx(e, t.charFx, t.charFxSettings), this._restoreNameplates(e, t.portraitNameplates ?? void 0);
	}
	generateTab(t, n, r) {
		let a = !0;
		try {
			a = localStorage.getItem(e._PARTICIPANTS_COLLAPSED_KEY) !== "1";
		} catch {}
		let o = this._favorites.list().map((e) => game.actors.get(e)).filter((e) => !!e), s = o.length, c = o.map((t) => e.generateActorToken(t)).join(""), l = t.map((e) => `<div class="vn-token-option" draggable="true" title="${E(e.name)}" data-token-id="${E(e.id)}" data-actor-id="${E(e.actor.id)}" data-type="token" data-visibility="visible" data-name="${E(e.name.toLowerCase())}">
            <button type="button" class="vn-token-hide-btn" title="${game.i18n.localize(mn.visible)}" draggable="false"><i class="fas fa-eye"></i></button>
            ${pt("vn-token-fx-btn")}
            ${hn()}
            <div class="vn-token-preview"><img src="${E(e.actor.img || e.document.texture.src)}" alt="${E(e.name)}" loading="lazy"><div class="vn-token-name">${E(e.name)}</div></div></div>`).join(""), u = (n?.presetActors || []).map((t) => {
			let n = i(t);
			if (!n) return "";
			let r = game.actors.get(n);
			return r ? e.generateActorToken(r) : "";
		}).filter(Boolean).join(""), d = (n?.presetActors || []).filter((e) => {
			let t = i(e);
			return t && game.actors.get(t);
		}).length;
		return `
                ${r}
                <div class="vn-positions-grid">
                    ${this._positionSection("left", game.i18n.localize("vn.dialog.positionLeft"), "fa-arrow-left", game.i18n.localize("vn.dialog.positionLeftOrder"))}
                    ${this._positionSection("center", game.i18n.localize("vn.dialog.positionCenter"), "fa-bullseye")}
                    ${this._positionSection("right", game.i18n.localize("vn.dialog.positionRight"), "fa-arrow-right", game.i18n.localize("vn.dialog.positionRightOrder"))}
                </div>
                <details class="vn-participants-strip"${a ? " open" : ""}>
                    <summary class="vn-participants-header">
                        <i class="fas fa-users-gear"></i> ${game.i18n.localize("vn.dialog.participantsLabel")} <span class="vn-badge vn-participants-badge">${d}</span>
                        <span class="vn-participants-hint">${game.i18n.localize("vn.dialog.participantsHint")}</span>
                        <i class="fas fa-chevron-down vn-chevron"></i>
                    </summary>
                    <div class="vn-scene-participants" id="scene-participants" data-empty="${E(game.i18n.localize("vn.dialog.participantsEmpty"))}">${u}</div>
                </details>
                <section class="vn-pool">
                    <div class="vn-pool-bar">
                        <div class="vn-pool-tabs" role="tablist">
                            <button type="button" class="vn-pool-tab active" role="tab" aria-selected="true" data-pool="tokens" title="${game.i18n.localize("vn.dialog.tokensOnScene")}"><i class="fas fa-map-marker-alt"></i> ${game.i18n.localize("vn.dialog.poolTabTokens")} <span class="vn-badge">${t.length}</span></button>
                            <button type="button" class="vn-pool-tab" role="tab" aria-selected="false" data-pool="favorites" title="${game.i18n.localize("vn.dialog.favoritesHeader")}"><i class="fas fa-star"></i> ${game.i18n.localize("vn.dialog.poolTabFavorites")} <span class="vn-badge vn-favorites-badge">${s}</span></button>
                        </div>
                        <div class="vn-characters-controls">
                            <input type="text" class="vn-token-search" placeholder="${game.i18n.localize("vn.dialog.tokenSearchPlaceholder")}">
                            <div class="vn-token-size-control">
                                <i class="fas fa-expand-arrows-alt"></i>
                                <input type="range" class="vn-token-size-slider" min="40" max="96" step="4" value="64">
                            </div>
                        </div>
                    </div>
                    <div class="vn-pool-panel active" data-pool="tokens">
                        <div class="vn-available-tokens" id="available-tokens">${l || `<div class="vn-empty-hint">${game.i18n.localize("vn.dialog.noTokensOnScene")}</div>`}</div>
                    </div>
                    <div class="vn-pool-panel" data-pool="favorites">
                        <div class="vn-favorites-hint"><i class="fas fa-mouse-pointer"></i> ${game.i18n.localize("vn.dialog.favoritesHint")}</div>
                        <div class="vn-favorites-section">${c || `<div class="vn-favorites-empty"><i class="fas fa-arrow-down"></i> ${game.i18n.localize("vn.dialog.dragActorsFromJournal")}</div>`}</div>
                    </div>
                </section>`;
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
		e.querySelector(".vn-scene-dialog")?.style.setProperty("--vn-tok-size", t + "px");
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
		n && (n.className = `fas ${pn[t]}`);
		let r = e.querySelector(".vn-token-hide-btn");
		r && (r.title = game.i18n.localize(mn[t]));
	}
	_setupHideButtons(e) {
		e.addEventListener("click", (e) => {
			let t = P(e).closest(".vn-token-hide-btn");
			if (!t) return;
			e.stopPropagation(), e.preventDefault();
			let n = t.closest(".vn-token-option");
			if (!n || !n.closest(".vn-token-selector")) return;
			let r = n.dataset.visibility ?? "visible", i = D.VISIBILITY_CYCLE[(D.VISIBILITY_CYCLE.indexOf(r) + 1) % D.VISIBILITY_CYCLE.length];
			this._applyVisIcon(n, i);
		});
	}
	_applyCharFxIcon(e, t) {
		let n = rn.includes(t) ? t : "none";
		n === "none" ? delete e.dataset.charFx : e.dataset.charFx = n, Dt(e.querySelector(".vn-token-fx-btn"), n);
	}
	_setupNameplateButtons(e, t) {
		let n = this._signal, r = !1;
		e.addEventListener("click", async (i) => {
			let a = P(i).closest(".vn-token-nameplate-btn"), o = a?.closest(".vn-token-option");
			if (!a || !o?.closest(".vn-token-selector") || r) return;
			i.preventDefault(), i.stopPropagation();
			let s = o.dataset.actorId, { tokenId: c } = o.dataset, l = ((c ? canvas?.tokens?.get(c) : null)?.document?.actorLink ?? game.actors.get(s)?.prototypeToken?.actorLink) === !0, u = Rt(), d = an.get(o) ?? {};
			r = !0;
			try {
				let r = await fn({
					name: o.title,
					authored: d,
					personal: ge(u, s),
					remembers: t && g(u, s, l),
					signal: n
				});
				if (!r || n?.aborted || !e.contains(o)) return;
				on(o, r), t && await It(s, l, d, r);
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
			let n = P(e).closest(".vn-token-fx-btn"), r = n?.closest(".vn-token-option");
			n && r?.closest(".vn-token-selector") && (e.preventDefault(), e.stopPropagation(), Fe(t, n, r.dataset.charFx, (e) => this._applyCharFxIcon(r, e), {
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
	_setupDragAndDrop(e) {
		e.querySelectorAll(".vn-token-option").forEach((e) => this._makeDraggable(e));
		let t = (e, t) => {
			let n = [...e.querySelectorAll(".vn-token-option:not(.dragging)")], r = n.map((e) => e.getBoundingClientRect().left + e.offsetWidth * .5), i = -1e400, a;
			for (let e = 0; e < n.length; e++) {
				let o = t - r[e];
				o < 0 && o > i && (i = o, a = n[e]);
			}
			return a;
		}, n = this._signal;
		e.querySelectorAll(".vn-token-selector, .vn-available-tokens, .vn-favorites-section, .vn-scene-participants").forEach((r) => {
			if (this._dropZones?.has(r)) return;
			this._dropZones?.add(r);
			let i = null, a = 0;
			r.addEventListener("dragover", (e) => {
				e.preventDefault(), e.dataTransfer.dropEffect = this._draggedEl ? "move" : "copy", r.classList.add("drag-over"), this._draggedEl?.classList.contains("vn-token-option") && (a = e.clientX, i === null && (i = requestAnimationFrame(() => {
					if (i = null, !this._draggedEl) return;
					let e = t(r, a);
					e ? r.insertBefore(this._draggedEl, e) : r.appendChild(this._draggedEl);
				})));
			}, { signal: n }), r.addEventListener("dragleave", (e) => {
				r.contains(e.relatedTarget) || (r.classList.remove("drag-over"), i !== null && (cancelAnimationFrame(i), i = null));
			}, { signal: n }), r.addEventListener("drop", async (n) => {
				n.preventDefault(), i !== null && (cancelAnimationFrame(i), i = null), r.classList.remove("drag-over");
				try {
					let i = JSON.parse(n.dataTransfer.getData("text/plain"));
					if (!i.internal || !this._draggedEl) return;
					let a = t(r, n.clientX);
					r.insertBefore(this._draggedEl, a ?? null), this._origin = null, e.querySelectorAll(".vn-token-option").forEach((e) => e.classList.remove("selected")), e.querySelectorAll(".vn-token-selector .vn-token-option").forEach((e) => e.classList.add("selected")), r.classList.contains("vn-favorites-section") && i.actorId && await this._favorites.add(i.actorId);
				} catch {}
			}, { signal: n });
		});
	}
	_makeDraggable(e) {
		if (this._dragEls?.has(e)) return;
		this._dragEls?.add(e);
		let t = this._signal;
		e.addEventListener("dragstart", (t) => {
			this._origin = {
				parent: e.parentElement,
				next: e.nextSibling
			}, this._draggedEl = e, e.classList.add("dragging"), document.body.classList.add("vn-dragging"), t.dataTransfer.effectAllowed = "move", t.dataTransfer.setData("text/plain", JSON.stringify({
				internal: !0,
				actorId: e.dataset.actorId,
				tokenId: e.dataset.tokenId
			}));
		}, { signal: t }), e.addEventListener("dragend", () => {
			if (this._origin) {
				let { parent: t, next: n } = this._origin;
				t.insertBefore(e, n?.parentElement === t ? n : null), this._origin = null;
			}
			e.classList.remove("dragging"), document.body.classList.remove("vn-dragging"), this._draggedEl = null, this._syncParticipantsBadge(e.closest(".vn-scene-dialog") ?? this._root);
		}, { signal: t });
	}
	_syncParticipantsBadge(e) {
		for (let [t, n] of [[".vn-participants-badge", "#scene-participants"], [".vn-favorites-badge", ".vn-favorites-section"]]) {
			let r = e?.querySelector(t), i = e?.querySelector(n);
			r && i && (r.textContent = String(i.querySelectorAll(".vn-token-option").length));
		}
	}
	_setupActorsDragAndDrop(t) {
		t.querySelectorAll(".vn-token-selector, .vn-favorites-section, .vn-scene-participants").forEach((n) => {
			n.addEventListener("drop", async (r) => {
				r.preventDefault(), r.stopPropagation();
				try {
					let i = JSON.parse(r.dataTransfer.getData("text/plain"));
					if (i.type !== "Actor") return;
					let a = await fromUuid(i.uuid) || game.actors.get(i.id);
					if (!a) return;
					if (n.classList.contains("vn-favorites-section")) {
						if (!n.querySelector(`.vn-token-option[data-actor-id="${a.id}"]`)) {
							let t = document.createElement("div");
							t.innerHTML = e.generateActorToken(a);
							let r = t.firstElementChild;
							n.append(r), this._makeDraggable(r);
						}
						await this._favorites.add(a.id), this._updateFavoritesDisplay(t);
					} else if (n.classList.contains("vn-scene-participants")) {
						if (!n.querySelector(`.vn-token-option[data-actor-id="${a.id}"]`)) {
							let r = document.createElement("div");
							r.innerHTML = e.generateActorToken(a);
							let i = r.firstElementChild;
							n.append(i), this._makeDraggable(i);
							let o = t.querySelector(".vn-participants-badge");
							o && (o.textContent = String(n.querySelectorAll(".vn-token-option").length));
						}
					} else {
						let t = document.createElement("div");
						t.innerHTML = e.generateActorToken(a);
						let r = t.firstElementChild;
						n.append(r), this._makeDraggable(r);
					}
					t.querySelectorAll(".vn-token-option").forEach((e) => e.classList.remove("selected")), t.querySelectorAll(".vn-token-selector .vn-token-option").forEach((e) => e.classList.add("selected"));
				} catch {}
			});
		});
	}
	_setupFavoriteHandlers(e) {
		e.addEventListener("click", (t) => {
			let n = P(t).closest(".vn-token-option");
			if (!n || P(t).closest("button") || this._draggedEl) return;
			let r = document.createElement("div");
			r.className = "vn-cast-actions", r.popover = "auto";
			let i = (e, t) => {
				let n = document.createElement("button");
				n.type = "button", n.className = "vn-btn vn-btn-xs", n.textContent = e, n.onclick = () => {
					r.hidePopover(), t();
				}, r.append(n);
			}, a = (t) => {
				t.append(n), n.classList.toggle("selected", t.matches(".vn-token-selector")), this._syncParticipantsBadge(e);
			};
			for (let t of e.querySelectorAll(".vn-token-selector")) t.contains(n) || i(t.parentElement.querySelector(".vn-position-header span").textContent, () => a(t));
			if (n.closest(".vn-token-selector")) {
				i(game.i18n.localize("vn.dialog.castOff"), () => a(e.querySelector("#scene-participants")));
				for (let e of n.querySelectorAll("button[title]")) i(e.title, () => e.click());
			}
			n.closest(".vn-favorites-section") && i(game.i18n.localize("vn.dialog.unstar"), () => n.dispatchEvent(new MouseEvent("contextmenu", { bubbles: !0 }))), e.append(r), r.addEventListener("toggle", () => {
				r.matches(":popover-open") || r.remove();
			}), r.showPopover();
			let o = n.getBoundingClientRect();
			r.style.left = Math.max(0, Math.min(o.left, innerWidth - r.offsetWidth - 8)) + "px", r.style.top = Math.min(o.bottom, innerHeight - r.offsetHeight - 8) + "px";
		}, { signal: this._signal }), e.addEventListener("contextmenu", async (t) => {
			let n = P(t).closest(".vn-favorites-section .vn-token-option");
			n && (t.preventDefault(), await this._favorites.remove(n.dataset.actorId), this._updateFavoritesDisplay(e));
		});
	}
	_updateFavoritesDisplay(t) {
		let n = t.querySelector(".vn-favorites-section");
		n && (n.innerHTML = this._favorites.list().length === 0 ? `<div class="vn-favorites-empty"><i class="fas fa-arrow-down"></i> ${game.i18n.localize("vn.dialog.dragActorsFromJournal")}</div>` : this._favorites.list().map((e) => game.actors.get(e)).filter((e) => !!e).map((t) => e.generateActorToken(t)).join(""), this._setupDragAndDrop(t), this._syncParticipantsBadge(t));
	}
	_findTokenElement(e, t, n = null, r = !1) {
		let o = (e) => {
			let t = Array.from(e).filter((e) => !n?.has(e));
			return (r ? t.find((e) => e.classList.contains("selected")) : null) ?? t[0] ?? null;
		}, s = a(t);
		if (r) {
			let r = i(s), a = [...e.querySelectorAll("#left-tokens .vn-token-option, #center-tokens .vn-token-option, #right-tokens .vn-token-option")].filter((e) => r ? e.dataset.actorId === r : e.dataset.tokenId === s)[t === s ? 0 : Number(t.slice(s.length + 1))];
			if (a && !n?.has(a)) return a;
		}
		let c = e.querySelector(`.vn-token-option[data-token-id="${s}"]`);
		c && n?.has(c) && (c = null);
		let l = i(s);
		if (!c && l && (c = o(e.querySelectorAll(`.vn-token-option[data-actor-id="${l}"]`))), !c) {
			let t = canvas?.tokens?.get(s);
			t?.actor && (c = o(e.querySelectorAll(`.vn-token-option[data-actor-id="${t.actor.id}"]`)));
		}
		return c;
	}
	moveTokensToPositions(t, { leftIds: n = [], centerIds: r = [], rightIds: o = [] }) {
		let s = t.querySelector("#available-tokens");
		t.querySelectorAll(".vn-token-selector .vn-token-option, .vn-token-option.selected").forEach((e) => {
			e.classList.remove("selected"), s?.append(e);
		});
		let c = [
			n ?? [],
			r ?? [],
			o ?? []
		], l = c.flat(), u = !1, d = /* @__PURE__ */ new Set();
		for (let n of l) {
			let r = a(n), o = i(r);
			if (!this._findTokenElement(t, n, d) && o) {
				let t = game.actors.get(o);
				if (t && s) {
					let n = document.createElement("div");
					n.innerHTML = e.generateActorToken(t), s.append(n.firstElementChild), u = !0;
				}
			}
		}
		u && this._setupDragAndDrop(t);
		for (let [e, n] of [
			[c[0], "#left-tokens"],
			[c[1], "#center-tokens"],
			[c[2], "#right-tokens"]
		]) {
			let r = t.querySelector(n);
			if (r) for (let n of e) {
				let e = this._findTokenElement(t, n, d);
				e && (d.add(e), e.classList.add("selected"), r.append(e));
			}
		}
	}
	_restoreCharFx(e, t, n) {
		e.querySelectorAll(".vn-token-option[data-char-fx-settings]").forEach((e) => delete e.dataset.charFxSettings);
		let { records: r, remap: i } = sn(e, { backgroundOnly: !0 }), a = i(v(n));
		for (let { element: e, instanceId: t } of r) Object.hasOwn(a, t) && (e.dataset.charFxSettings = JSON.stringify(a[t]));
		let o = /* @__PURE__ */ new Set();
		for (let [n, r] of Object.entries(ye.normalize(t))) {
			let t = this._findTokenElement(e, n, o, !0);
			t && (o.add(t), this._applyCharFxIcon(t, r));
		}
	}
	_restoreNameplates(e, t = {}) {
		e.querySelectorAll("[data-nameplate-override]").forEach((e) => on(e, {}));
		let { records: n, remap: r } = sn(e, { backgroundOnly: !0 }), i = r(t);
		for (let { element: e, instanceId: t } of n) Object.hasOwn(i, t) && on(e, i[t]);
	}
	_positionSection(e, t, n, r = "") {
		return `<div class="vn-position-slot">
            <div class="vn-position-header"><i class="fas ${n}"></i><span>${t}</span>${r ? `<span class="vn-order-info">${r}</span>` : ""}</div>
            <div class="vn-token-selector" id="${e}-tokens" data-position="${e}"><div class="vn-drop-hint"><i class="fas fa-hand-pointer"></i> ${game.i18n.localize("vn.dialog.castHint")}</div></div>
        </div>`;
	}
	static generateActorToken(e) {
		let t = e.id || e._id, n = e.img || e.prototypeToken?.texture?.src || "icons/svg/mystery-man.svg";
		return `<div class="vn-token-option" draggable="true" title="${E(e.name)}" data-actor-id="${E(t)}" data-token-id="" data-type="actor" data-visibility="visible" data-name="${E(e.name.toLowerCase())}">
            <button type="button" class="vn-token-hide-btn" title="${game.i18n.localize(mn.visible)}" draggable="false"><i class="fas fa-eye"></i></button>
            ${pt("vn-token-fx-btn")}
            ${hn()}
            <div class="vn-token-preview"><img src="${E(n)}" alt="${E(e.name)}" loading="lazy"><div class="vn-token-name">${E(e.name)}</div></div></div>`;
	}
}, F = (e, t) => t ? game.i18n.format(e, t) : game.i18n.localize(e), _n = (e, t) => e.name.localeCompare(t.name, void 0, {
	numeric: !0,
	sensitivity: "base"
}), vn = /* @__PURE__ */ new WeakSet(), yn = class i {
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
		if (!t || t === "none") return;
		this._recent = [t, ...this._recent.filter((e) => e !== t)].slice(0, 5);
		let n = e.querySelector(".vn-bg-recent");
		n && (n.replaceChildren(new Option(F("vn.bg.recent"), ""), ...this._recent.map((e) => new Option(i._fileLabel(e), e))), n.hidden = !1);
	}
	static IMAGE_EXTENSIONS = [...n];
	static VIDEO_EXTENSIONS = [...e];
	static get ALL_EXTENSIONS() {
		return this._allExt ??= [...this.IMAGE_EXTENSIONS, ...this.VIDEO_EXTENSIONS];
	}
	static MODULE_ID = "player-queue";
	static FOLDER_SETTING = "backgroundFolder";
	static LAST_PATH_KEY = "player-queue.bg-last-folder";
	static DEFAULT_THUMB = 150;
	static SEARCH_MAX_RESULTS = 240;
	static INDEX_MAX_FOLDERS = 3e3;
	static getCustomFolder() {
		try {
			return game.settings.get(this.MODULE_ID, this.FOLDER_SETTING) || "";
		} catch {
			return "";
		}
	}
	static async saveCustomFolder(e) {
		try {
			await game.settings.set(this.MODULE_ID, this.FOLDER_SETTING, e);
		} catch {}
	}
	constructor(e) {
		this.moduleId = e, this.available = [], this._defaultPath = `modules/${e}/assets/scenes`, this.currentPath = this._defaultPath, this.navigation = [], this._query = "", this._searchToken = 0, this._searchTimer = void 0, this._indexPromise = null, this._indexRoot = null;
	}
	static isVideo(e) {
		return r(e);
	}
	static _decode(e) {
		return ze(e);
	}
	static _cleanPath(e) {
		return String(e || "").replace(/^\/+/, "").replace(/\/+$/, "");
	}
	static _prettify(e) {
		return this._decode(e).replace(/[-_]/g, " ");
	}
	static _fileLabel(e) {
		let t = String(e).split("?")[0].split("/").pop(), n = t.lastIndexOf(".");
		return this._prettify(n > 0 ? t.slice(0, n) : t);
	}
	async _fetchFolder(e) {
		let n = await j().browse("data", e), r = (n.dirs || []).map((e) => {
			let t = i._prettify(e.split("/").pop());
			return {
				type: "folder",
				path: e,
				name: t,
				displayName: `📁 ${t}`
			};
		}).sort(_n), a = (n.files || []).filter((e) => i.ALL_EXTENSIONS.includes(t(e))).map((e) => {
			let t = i._fileLabel(e), n = i.isVideo(e);
			return {
				type: n ? "video" : "image",
				path: e,
				name: t,
				displayName: n ? `🎬 ${t}` : t
			};
		}).sort(_n);
		return [...r, ...a];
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
		return i._cleanPath(i.getCustomFolder() || this._defaultPath);
	}
	_relativeSegments(e) {
		let t = this.rootPath, n = i._cleanPath(e);
		if (n.startsWith(t + "/")) return n.slice(t.length + 1).split("/").filter(Boolean);
		let r = i._decode(t), a = i._decode(n);
		return a.startsWith(r + "/") ? a.slice(r.length + 1).split("/").filter(Boolean) : null;
	}
	_persistPath() {
		try {
			this.navigation.length ? localStorage.setItem(i.LAST_PATH_KEY, this.currentPath) : localStorage.removeItem(i.LAST_PATH_KEY);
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
			e = localStorage.getItem(i.LAST_PATH_KEY) || "";
		} catch {}
		this.resetPath(), this._indexPromise = null;
		let t = e ? this._relativeSegments(e) : null;
		if (t?.length) {
			if (this._setPathFromSegments(t), await this.load()) {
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
		let t = [], n = /* @__PURE__ */ new Set([e]), r = [e];
		for (; r.length && n.size < i.INDEX_MAX_FOLDERS;) {
			let e = [];
			for (let a = 0; a < r.length; a += 6) {
				let o = await Promise.all(r.slice(a, a + 6).map((e) => this._fetchFolder(e).catch(() => [])));
				for (let r of o) for (let a of r) {
					let r = (this._relativeSegments(a.path) ?? []).slice(0, -1).map((e) => i._prettify(e)).join(" / ");
					t.push({
						...a,
						relDir: r,
						hay: `${r} ${a.name}`.toLowerCase().replace(/\//g, " ")
					}), a.type === "folder" && !n.has(a.path) && (n.add(a.path), e.push(a.path));
				}
			}
			r = e;
		}
		return t;
	}
	async _runSearch(e, t) {
		let n = ++this._searchToken, r = this._checkedValue(e);
		this._indexPromise && this._indexRoot === this.rootPath || this._setGallery(e, `<div class="vn-bg-search-info"><i class="fas fa-spinner fa-spin"></i> ${F("vn.bg.searching")}</div>`);
		let a = await this._ensureIndex();
		if (n !== this._searchToken) return;
		let o = t.toLowerCase().split(/\s+/).filter(Boolean), s = [];
		for (let e of a) {
			if (!o.every((t) => e.hay.includes(t))) continue;
			let t = o.every((t) => e.name.toLowerCase().includes(t));
			s.push({
				it: e,
				score: (e.type === "folder" ? 0 : 2) + +!t
			});
		}
		s.sort((e, t) => e.score - t.score);
		let c = i.SEARCH_MAX_RESULTS, l = `<div class="vn-bg-search-info"><i class="fas fa-search"></i> ${s.length ? s.length > c ? F("vn.bg.searchTruncated", {
			n: s.length,
			max: c
		}) : F("vn.bg.searchResults", { n: s.length }) : F("vn.bg.searchEmpty")}</div>`;
		for (let { it: t } of s.slice(0, c)) l += t.type === "folder" ? this._folderNavBtn("goto", "fa-folder", t.displayName, t.path, t.relDir) : this._bgOption(t.path, t.displayName, null, this._checkedValue(e) ?? r, t.relDir);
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
	select(e, t) {
		let n = t || "none";
		this.addDynamicOption(e, n, n === "none" ? "" : i._fileLabel(n));
	}
	applyState(e, t) {
		this.select(e, t.background);
	}
	readState(e) {
		return { background: this._checkedValue(e) || null };
	}
	_keepSelection(e, t) {
		if (!e.querySelector("input[name=\"background\"]:checked")) {
			if (t && t !== "none") this._setHolder(e, t, i._fileLabel(t));
			else {
				let t = [...e.querySelectorAll(".vn-background-gallery input[name=\"background\"]")].find((e) => e.value === "none");
				t ? t.checked = !0 : this._setHolder(e, "none", "");
			}
		}
	}
	_syncSelectionUI(e) {
		e.querySelectorAll(".vn-background-gallery .vn-bg-option:not(.vn-folder-nav)").forEach((e) => {
			e.classList.toggle("selected", !!e.querySelector("input[type=\"radio\"]")?.checked);
		}), this._renderCurrentBar(e);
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
		let t = this._checkedValue(e), n = this._canLocate(t) ? this._relativeSegments(t) : null;
		if (!n) return;
		let r = {
			navigation: this.navigation,
			currentPath: this.currentPath,
			available: this.available
		};
		this._setPathFromSegments(n.slice(0, -1));
		let a = i._decode(i._cleanPath(t)), o = null;
		await this.load() && (o = this.available.find((e) => e.type !== "folder" && i._decode(e.path.replace(/^\/+/, "")) === a)), o ? (this._persistPath(), this.refreshGallery(e, o.path), e.querySelector(".vn-background-gallery .vn-bg-option.selected")?.scrollIntoView({ block: "nearest" })) : ({navigation: this.navigation, currentPath: this.currentPath, available: this.available} = r, ui.notifications.warn(F("vn.bg.locateNotFound")));
	}
	generateSelector(e = null, { manageFolders: t = !0 } = {}) {
		let n = this._getSceneBackground(), r = i.getCustomFolder(), a = parseInt(localStorage.getItem("player-queue.bg-thumb-size")) || i.DEFAULT_THUMB, o = e && e !== "none" && !e.startsWith("modules/") ? e : "", s = !e || e === "none" || this.available.some((t) => t.path === e), c = s ? "<input type=\"radio\" name=\"background\" class=\"vn-bg-holder\" value=\"none\" hidden>" : `<input type="radio" name="background" class="vn-bg-holder" value="${E(e)}" data-label="${E(i._fileLabel(e))}" checked hidden>`;
		return `<details class="vn-collapsible vn-bg-section" open>
            <summary class="vn-collapsible-header"><i class="fas fa-image"></i> ${F("vn.bg.header")} <i class="fas fa-chevron-down vn-chevron"></i></summary>
            <div class="vn-collapsible-body">
                <div class="vn-bg-top">
                    <div class="vn-bg-current">
                        ${c}<div class="vn-bg-current-body">${this._currentBarHtml(e, s ? "" : i._fileLabel(e))}</div>
                        <button type="button" class="vn-btn vn-btn-sm vn-bg-file"><i class="fas fa-file-image"></i> ${F("vn.bg.pickFile")}</button>
                        ${n ? `<button type="button" class="vn-btn vn-btn-sm vn-use-scene-btn"><i class="fas fa-map"></i> ${F("vn.bg.currentScene")}</button>` : ""}
                    </div>
                </div>
                <div class="vn-bg-browser">
                    <div class="vn-bg-toolbar">
                        <div class="vn-bg-crumbs">${this._crumbsHtml()}</div>
                        <div class="vn-bg-search">
                            <i class="fas fa-search"></i>
                            <input type="text" class="vn-bg-search-input" placeholder="${F("vn.bg.searchPlaceholder")}" autocomplete="off" spellcheck="false">
                            <button type="button" class="vn-bg-search-clear" title="${F("vn.bg.searchClear")}" hidden><i class="fas fa-xmark"></i></button>
                        </div>
                        <label class="vn-bg-size-ctrl" title="${F("vn.bg.cardSizeTitle")}"><i class="fas fa-th-large"></i><span class="vn-bg-size-label">${F("vn.bg.cardSizeLabel")}</span><input type="range" class="vn-bg-size-slider" min="72" max="240" step="8" value="${a}"></label>
                        ${t ? `<div class="vn-bg-folder-btns">
                            <button type="button" class="vn-btn vn-btn-sm vn-pick-folder-btn" title="${E(`${F("vn.bg.pickFolderTitle")}: ${r || this._defaultPath}`)}"><i class="fas fa-folder-tree"></i> ${F("vn.bg.pickFolder")}</button>
                            ${r ? `<button type="button" class="vn-btn vn-btn-sm vn-reset-folder-btn" title="${F("vn.bg.resetFolderTitle")}"><i class="fas fa-undo"></i></button>` : ""}
                        </div>` : ""}
                    </div>
                    <div class="vn-background-gallery" style="--vn-bg-thumb-w: ${a}px">${this.generateGalleryContent(e)}</div>
                </div>
                <select class="vn-bg-recent" aria-label="${F("vn.bg.recent")}" hidden></select>
                <details class="vn-bg-source"${o ? " open" : ""}>
                    <summary><i class="fas fa-link"></i> ${F("vn.bg.otherSource")} <i class="fas fa-chevron-down vn-bg-source-chevron"></i></summary>
                    <div class="vn-bg-source-body">
                        <div class="vn-custom-path">
                            <input type="text" id="custom-background-path" placeholder="${F("vn.bg.pathPlaceholder")}" value="${E(o)}">
                            <button type="button" class="vn-btn vn-btn-sm vn-apply-path-btn" title="${F("vn.bg.applyPathTitle")}"><i class="fas fa-check"></i></button>
                        </div>
                    </div>
                </details>
            </div></details>`;
	}
	_getSceneBackground() {
		return (canvas.level ?? canvas.scene?.levels?.contents[0])?.background?.src;
	}
	_crumbsHtml() {
		let e = [...this.navigation.map((e) => e.path), this.currentPath], t = e.length - 1, n = E(i._prettify(this.rootPath.split("/").pop() || this.rootPath));
		return e.map((e, r) => {
			let a = r === 0 ? n : E(i._prettify(e.split("/").pop())), o = `<button type="button" class="vn-bg-crumb ${r === t ? "vn-bg-crumb-current" : ""}" data-depth="${r}" title="${a}" ${r === t ? "disabled" : ""}><i class="fas ${r === 0 ? "fa-house" : "fa-folder"}"></i> ${a}</button>`;
			return r === 0 ? o : `<i class="fas fa-chevron-right vn-bg-crumb-sep"></i>${o}`;
		}).join("");
	}
	_renderCrumbs(e) {
		let t = e?.querySelector(".vn-bg-crumbs");
		t && (t.innerHTML = this._crumbsHtml());
	}
	_currentBarHtml(e, t = "") {
		if (!e || e === "none") return `<span class="vn-bg-current-empty"><i class="fas fa-image"></i> ${F("vn.bg.currentNone")}</span>`;
		let n = t || i._fileLabel(e), r = this._relativeSegments(e), a = r ? r.length > 1 ? r.slice(0, -1).map((e) => i._prettify(e)).join(" / ") : i._prettify(this.rootPath.split("/").pop() || "") : F("vn.bg.outsideFolder"), o = i.isVideo(e) ? "<div class=\"vn-bg-current-thumb\"><i class=\"fas fa-film\"></i></div>" : `<div class="vn-bg-current-thumb" style="background-image: url('${E(e)}')"></div>`, s = this._canLocate(e);
		return `<div class="vn-bg-current-main ${s ? "vn-locatable" : ""}" ${s ? `title="${F("vn.bg.locateTitle")}"` : ""}>
                ${o}
                <div class="vn-bg-current-text">
                    <span class="vn-bg-current-name">${E(n)}</span>
                    <span class="vn-bg-current-where"><i class="fas fa-folder"></i> ${E(a)}</span>
                </div>
            </div>
            ${s ? `<button type="button" class="vn-btn vn-btn-xs vn-bg-open" title="${F("vn.bg.openFolder")}"><i class="fas fa-folder-open"></i></button>` : ""}
            <button type="button" class="vn-bg-current-clear" title="${F("vn.bg.currentClear")}"><i class="fas fa-xmark"></i></button>`;
	}
	_renderCurrentBar(e) {
		let t = e?.querySelector(".vn-bg-current-body");
		if (!t) return;
		let n = e.querySelector("input[name=\"background\"]:checked");
		t.innerHTML = this._currentBarHtml(n?.value, n?.dataset.label);
	}
	generateGalleryContent(e = null) {
		let t = "";
		this.navigation.length && (t += this._folderNavBtn("back", "fa-arrow-left", F("vn.bg.back"))), t += this._bgOption("none", F("vn.bg.default"), "vn-no-background", e);
		for (let n of this.available) t += n.type === "folder" ? this._folderNavBtn("navigate", "fa-folder", n.displayName, n.path) : this._bgOption(n.path, n.displayName, null, e);
		return this.available.length || (t += `<div class="vn-bg-empty"><i class="fas fa-folder-open"></i><strong>${F("vn.bg.emptyFolder")}</strong><span>${F("vn.bg.emptyFolderHint")}</span></div>`), t;
	}
	_folderNavBtn(e, t, n, r = null, i = "") {
		return `<div class="vn-bg-option vn-folder-nav" data-action="${e}" ${r ? `data-path="${E(r)}"` : ""} title="${E(i ? `${i} / ${n}` : n)}">
            <div class="vn-bg-preview vn-folder-preview"><i class="fas ${t}"></i></div>
            <span class="vn-bg-name">${E(n)}</span>${i ? `<span class="vn-bg-sub">${E(i)}</span>` : ""}</div>`;
	}
	_bgOption(e, t, n = null, r = null, a = "") {
		let o = r === e || !r && e === "none", s = "", c = "";
		return n === "vn-no-background" ? s = `<span class="vn-no-bg-text">${F("vn.bg.noBackground")}</span>` : i.isVideo(e) ? s = `<video class="vn-bg-preview-video" src="${E(e)}" muted loop playsinline preload="metadata"></video>` : c = `style="background-image: url('${E(e)}')"`, `<label class="vn-bg-option ${o ? "selected" : ""}" title="${E(a ? `${a} / ${t}` : t)}">
            <input type="radio" name="background" value="${E(e)}" ${o ? "checked" : ""}>
            <div class="vn-bg-preview ${n || ""}" ${c}>${s}</div>
            <span class="vn-bg-name">${E(t)}</span>${a ? `<span class="vn-bg-sub">${E(a)}</span>` : ""}</label>`;
	}
	attachListeners(e) {
		if (this._recent.length && this._remember(e, this._recent[0]), e.querySelector(".vn-bg-recent")?.addEventListener("change", (t) => {
			let n = t.target;
			n.value && (this.select(e, n.value), this._remember(e, n.value));
		}), e.querySelector(".vn-bg-file")?.addEventListener("click", () => {
			let t = j(), n = this._checkedValue(e);
			new t({
				type: "imagevideo",
				current: n === "none" ? "" : n,
				callback: (t) => {
					this.select(e, t), this._remember(e, t);
				}
			}).browse();
		}), e.querySelector(".vn-bg-current-body")?.addEventListener("click", (t) => {
			t.target.closest(".vn-bg-open") && this.locateCurrent(e);
		}), !e || vn.has(e)) return;
		vn.add(e), e.addEventListener("click", async (t) => {
			let n = t.target, r = n.closest(".vn-background-gallery .vn-bg-option:not(.vn-folder-nav)");
			if (r) {
				t.preventDefault(), t.stopPropagation();
				let n = r.querySelector("input[type=\"radio\"]");
				n && (n.checked = !0, this._remember(e, n.value)), this._syncSelectionUI(e);
				return;
			}
			let a = n.closest(".vn-folder-nav");
			if (a) {
				t.preventDefault(), t.stopPropagation();
				let n = a.dataset.action;
				n === "goto" ? await this.gotoPath(a.dataset.path) : await this.navigate(a.dataset.path, n === "back"), this.refreshGallery(e);
				return;
			}
			let o = n.closest(".vn-bg-crumb:not([disabled])");
			if (o) t.preventDefault(), await this.gotoDepth(Number(o.dataset.depth)), this.refreshGallery(e);
			else if (n.closest(".vn-bg-current-clear")) t.preventDefault(), this.addDynamicOption(e, "none", "");
			else if (n.closest(".vn-bg-current-main.vn-locatable")) t.preventDefault(), await this.locateCurrent(e);
			else if (n.closest(".vn-bg-search-clear")) t.preventDefault(), this.refreshGallery(e), e.querySelector(".vn-bg-search-input")?.focus();
			else if (n.closest(".vn-use-scene-btn")) {
				t.preventDefault();
				let n = this._getSceneBackground();
				n && this.addDynamicOption(e, n, F("vn.bg.currentScene"));
			} else if (n.closest(".vn-apply-path-btn")) {
				t.preventDefault();
				let n = e.querySelector("#custom-background-path")?.value?.trim();
				n && this.addDynamicOption(e, n, F("vn.bg.custom"));
			} else n.closest(".vn-pick-folder-btn") ? (t.preventDefault(), this._openFolderPicker(e)) : n.closest(".vn-reset-folder-btn") && (t.preventDefault(), await i.saveCustomFolder(""), this.resetPath(), await this.load(), this._rebuildSelector(e));
		});
		let t = (e) => e.target.closest?.(".vn-bg-option")?.querySelector(".vn-bg-preview-video");
		e.addEventListener("mouseenter", (e) => {
			let n = t(e);
			n && n.play().catch(() => {});
		}, !0), e.addEventListener("mouseleave", (e) => {
			let n = t(e);
			n && (n.pause(), n.currentTime = 0);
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
		}), e.addEventListener("keydown", (t) => {
			let n = t.target;
			t.key === "Escape" && n.closest?.(".vn-bg-search-input") && n.value && (t.preventDefault(), t.stopPropagation(), this.refreshGallery(e));
		});
	}
	_openFolderPicker(e) {
		let t = i.getCustomFolder() || this._defaultPath;
		new (j())({
			type: "folder",
			current: t,
			callback: async (t) => {
				await i.saveCustomFolder(t), this.resetPath(), this._indexPromise = null, await this.load(), this._rebuildSelector(e);
			}
		}).browse(t);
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
}, bn = /* @__PURE__ */ new WeakSet(), I = (e, t) => e.querySelector(t)?.value, xn = class {
	setAxis(e, t, n) {
		this._applyAxisValue(e, t, t === "particle" ? qe(n) : Ce(n));
	}
	applyState(e, t) {
		let n = e.querySelector(".vn-particle-effect-settings-data");
		n && (n.value = JSON.stringify(t.particleEffectSettings ?? {})), this.setAxis(e, "particle", t.particleEffect ?? "none"), this.setAxis(e, "visual", t.visualEffect ?? "none"), me(e, t), w(e, {
			...t,
			particlesLayer: ie(t)
		});
	}
	readState(e) {
		return {
			particleEffect: I(e, "#particle-effect") || "particles",
			particleEffectSettings: this._readParticleEffectSettings(e),
			visualEffect: I(e, "#visual-effect") || "none",
			...b(e),
			...we(e)
		};
	}
	_readParticleEffectSettings(e) {
		return JSON.parse(I(e, ".vn-particle-effect-settings-data") || "{}");
	}
	_storeParticleOption(e, t) {
		let n = e.querySelector(".vn-particle-effect-settings-data"), r = I(e, "#particle-effect"), i = Ye(this._readParticleEffectSettings(e), r, t.dataset.particleOption, t.value);
		n.value = JSON.stringify(i), se(e, r, i);
	}
	_updateCurrent(e) {
		for (let t of ["particle", "visual"]) {
			let n = e.querySelector(`.vn-effects-current[data-axis="${t}"]`);
			n && (n.textContent = Ue(t, I(e, `#${t}-effect`)));
		}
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
					ut(o, !!i);
				}
			}
			a(), i || e.insertAdjacentHTML("beforeend", `<div class="vn-search-empty">${E(game.i18n.localize("vn.dialog.nothingFound"))}</div>`);
		});
	}
	generateTab(e = "particles", t = "none", n = zt) {
		t = Ce(t);
		let r = qe(e), i = At("particle", r), a = At("visual", t);
		return `<div class="vn-effects-tab">
            <input type="hidden" id="particle-effect" value="${r}">
            <input type="hidden" class="vn-particle-effect-settings-data" value="${E(JSON.stringify(n.particleEffectSettings ?? {}))}">
            <input type="hidden" id="visual-effect" value="${t}">

            <div class="vn-effects-controls-row">
                <div class="vn-effects-search">
                    <i class="fas fa-magnifying-glass"></i>
                    <input type="text" class="vn-effects-search-input" placeholder="${game.i18n.localize("vn.atmosphere.searchPlaceholder")}" autocomplete="off" spellcheck="false">
                </div>
            </div>

            <div class="vn-effects-grids">
                <div class="vn-effects-grid-col">
                    <div class="vn-effects-grid-title"><i class="fas fa-star"></i> ${game.i18n.localize("vn.atmosphere.particlesHeader")}<span class="vn-effects-current" data-axis="particle">${E(Ue("particle", r))}</span></div>
                    ${d(r, n.particleEffectSettings)}
                    <details class="vn-effects-settings vn-effects-particle-settings">
                        <summary><i class="fas fa-sliders" aria-hidden="true"></i> ${game.i18n.localize("vn.bg.particleSettings")}</summary>
                        ${x(n)}
                    </details>
                    <div class="vn-effects-inline-grid" data-axis="particle">${i}</div>
                </div>
                <div class="vn-effects-grid-col">
                    <div class="vn-effects-grid-title"><i class="fas fa-wand-sparkles"></i> ${game.i18n.localize("vn.atmosphere.visualHeader")}<span class="vn-effects-current" data-axis="visual">${E(Ue("visual", t))}</span></div>
                    <details class="vn-effects-settings vn-effects-visual-settings">
                        <summary><i class="fas fa-sliders" aria-hidden="true"></i> ${game.i18n.localize("vn.bg.visualSettings")}</summary>
                        ${te({
			...n,
			visualEffect: t
		})}
                    </details>
                    <div class="vn-effects-inline-grid" data-axis="visual">${a}</div>
                </div>
            </div>
        </div>`;
	}
	attachListeners(e) {
		e && !bn.has(e) && (bn.add(e), e.addEventListener("click", (t) => {
			let n = t.target;
			if (n.closest(".vn-visual-angle-reset")) {
				this.setAngle(e, 0);
				return;
			}
			if (n.closest(".vn-visual-settings-reset")) {
				me(e, {
					...ne,
					visualEffect: I(e, "#visual-effect")
				});
				return;
			}
			if (n.closest(".vn-particle-settings-reset")) {
				w(e, zt);
				return;
			}
			let r = n.closest("button[data-particle-setting]");
			if (r) {
				w(e, {
					...we(e),
					...xe(r)
				});
				return;
			}
			let i = n.closest(".vn-variant-option");
			if (i) {
				let t = i.closest(".vn-atmo-item-group"), n = t?.dataset.variantBase, r = i.dataset.variant;
				n && r && this._applyAxisValue(e, t.dataset.variantAxis || "particle", r === "all" ? n : `${n}:${r}`);
				return;
			}
			let a = n.closest(".vn-effects-inline-grid[data-axis] .vn-atmo-item");
			if (a) {
				let t = a.closest(".vn-effects-inline-grid"), n = t.dataset.axis, r = a.closest(".vn-atmo-item-group");
				if (r) {
					et(r, t);
					return;
				}
				this._applyAxisValue(e, n, a.dataset[n]);
			}
		}), e.addEventListener("click", () => this._updateCurrent(e)), e.addEventListener("input", (t) => {
			let n = t.target;
			n.matches(".vn-visual-angle, input[type=\"range\"][data-visual-setting]") && m(n), n.classList.contains("vn-effects-search-input") && this._applySearch(e, n.value), n.matches("input[type=\"range\"][data-particle-setting]") && _t(n), n.matches("input[type=\"range\"][data-particle-option]") && ce(n);
		}), e.addEventListener("change", (t) => {
			let n = t.target;
			n.matches(".vn-visual-settings-switch input") && Bt(e, I(e, "#visual-effect")), n.matches("[data-particle-option]") && this._storeParticleOption(e, n), n.matches("input[data-particle-setting=\"particleTintColor\"]") && w(e, {
				...we(e),
				...xe(n)
			}), n.matches(".vn-visual-tint-color") && me(e, {
				...b(e),
				...ee(n),
				visualEffect: I(e, "#visual-effect")
			});
		}));
	}
	setAngle(e, t) {
		let n = e.querySelector(".vn-visual-angle");
		n && (n.value = String(yt(t)), m(n));
	}
	_applyAxisValue(e, t, n) {
		let r = e.querySelector(`#${t}-effect`);
		r && (r.value = n), t === "visual" ? ae(e, n) : se(e, n, this._readParticleEffectSettings(e));
		let [i, a] = n.split(":"), o = e.querySelector(`.vn-effects-inline-grid[data-axis="${t}"]`);
		o?.querySelectorAll(".vn-atmo-item").forEach((e) => e.classList.toggle("active", e.dataset[t] === i)), o && Ct(o, t, i, a), this._updateCurrent(e);
	}
}, L = (e) => game.i18n.localize(e), Sn = "#000000", Cn = "application/x-vn-overlay-row", wn = "application/x-vn-overlay", Tn = /* @__PURE__ */ new WeakSet(), En = /* @__PURE__ */ new WeakMap(), Dn = (e, t) => e[t], R = {
	overlays: {
		max: 50,
		normalize: Ut
	},
	lights: {
		max: 25,
		normalize: Zt
	}
}, On = [
	"width",
	"rotation",
	"opacity"
], kn = [
	"width",
	"angle",
	"rotation",
	"intensity",
	"softness",
	"core",
	"shade",
	"flicker"
], An = ["speed", "amount"], jn = {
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
}, Mn = (e, t) => (e === "lights" ? Qt : Ht)[t];
function z(e) {
	if (e.name) return e.name;
	if ("type" in e && e.type === "text") return L("vn.overlay.text");
	if ("src" in e && e.src) return mt(e.src);
	let t = "preset" in e ? e.preset : void 0;
	return Le(t) ? L(`vn.overlay.lights.${t}`) : L("vn.overlay.lights.custom");
}
var Nn = (e) => Math.max(...[
	1,
	3,
	5
].map((t) => parseInt(e.slice(t, t + 2), 16))) < 96;
function Pn(e, t) {
	return t === "dark" && e.mode !== "dark" && !Nn(e.color) ? { color: Sn } : t !== "dark" && e.mode === "dark" && Nn(e.color) ? { color: $t.color } : {};
}
var Fn = `<svg class="vn-overlays-cast" viewBox="0 0 160 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    ${[
	[32, .85],
	[80, 1],
	[128, .85]
].map(([e, t]) => `<g transform="translate(${e} 90) scale(${t}) translate(${-e} -90)">
        <circle cx="${e}" cy="36" r="9"/><path d="M${e - 22} 90C${e - 22} 58 ${e - 12} 48 ${e} 48S${e + 22} 58 ${e + 22} 90Z"/></g>`).join("")}
</svg>`, In = 0, Ln = class {
	_selectedId = null;
	_lightSystem = null;
	generateTab(e = [], t = []) {
		let n = (e) => `<button type="button" class="vn-overlays-add" draggable="true" data-id="${e.id}"
            title="${E(L(`vn.overlay.library.${e.id}`))}">
            <img src="${E(e.src)}" alt="" draggable="false" loading="lazy">
            <span>${E(L(`vn.overlay.library.${e.id}`))}</span></button>`, r = `vn-ov-folders-${++In}`, i = Be.map((e, t) => {
			let i = We.filter((t) => t.group === e);
			return `<details class="vn-overlays-folder" name="${r}"${t === 0 ? " open" : ""}>
                <summary><span>${L(`vn.overlay.library.groups.${e}`)}</span><em>${i.length}</em></summary>
                <div class="vn-overlays-library vn-overlays-library--folder">${i.map(n).join("")}</div></details>`;
		}).join(""), a = wt.map((e) => `<button type="button" class="vn-overlays-add vn-overlays-add--light" draggable="true" data-light="${e.id}"
            style="--lc: ${jt(e.defaults)}" title="${E(L(`vn.overlay.lights.${e.id}`))}">
            <i class="fas ${e.icon}"></i><span>${E(L(`vn.overlay.lights.${e.id}`))}</span></button>`).join(""), o = (e, t, n) => `<div class="vn-overlays-seg" data-ov-seg="${e}">${t.map((e) => `<button type="button" data-value="${e}">${L(`vn.overlay.${n}.${e}`)}</button>`).join("")}</div>`, s = (e, t) => `<label class="vn-frame-control" data-ov-row="${t}"><span>${L(`vn.overlay.${t}`)}</span>
            <span class="vn-frame-range"><input type="range" data-ov-field="${t}" min="${Mn(e, t)[0]}" max="${Mn(e, t)[1]}" step="${t === "angle" ? .1 : 1}">
            <output>0${jn[t]}</output></span></label>`, c = `<label class="vn-frame-control"><span>${L("vn.overlay.name")}</span>
            <input type="text" data-ov-field="name" maxlength="80"></label>`;
		return `<div class="vn-overlays-tab">
            <input type="hidden" class="vn-overlays-data" value="${E(JSON.stringify(Ut(e)))}">
            <input type="hidden" class="vn-lights-data" value="${E(JSON.stringify(Zt(t)))}">
            <div class="vn-overlays-layout">
                <div class="vn-overlays-stage-col">
                    <div class="vn-overlays-stage vn-overlays-editing">
                        <div class="vn-overlays-backdrop"></div>
                        ${Wt("back")}${Fn}${Wt("front")}
                    </div>
                    <p class="vn-overlays-hint">${L("vn.overlay.stageHint")}</p>
                    <fieldset class="vn-frame-group vn-overlays-scene">
                        <legend><span class="vn-overlays-count"></span></legend>
                        <ul class="vn-overlays-list"></ul>
                        <p class="vn-overlays-empty">${L("vn.overlay.empty")}</p>
                    </fieldset>
                </div>
                <div class="vn-overlays-side">
                    <fieldset class="vn-frame-group">
                        <legend>${L("vn.overlay.add")}</legend>
                        <div class="vn-overlays-seg" role="group" aria-label="${L("vn.overlay.add")}">
                            <button type="button" data-ov-library="images" aria-pressed="true">${L("vn.overlay.library.title")}</button>
                            <button type="button" data-ov-library="lights" aria-pressed="false">${L("vn.overlay.lights.title")}</button>
                        </div>
                        <div class="vn-overlays-library-panel" data-ov-panel="images">
                            <div class="vn-overlays-folders">${i}</div>
                            <div class="vn-overlays-library-actions">
                                <button type="button" class="vn-btn vn-btn-sm vn-overlays-custom"><i class="fas fa-folder-open"></i> ${L("vn.overlay.custom")}</button>
                                <button type="button" class="vn-btn vn-btn-sm vn-overlays-text-add"><i class="fas fa-font"></i> ${L("vn.overlay.text")}</button>
                            </div>
                        </div>
                        <div class="vn-overlays-library-panel" data-ov-panel="lights" hidden>
                            <div class="vn-overlays-library vn-overlays-library--lights">${a}
                                <button type="button" class="vn-overlays-add vn-overlays-add--light" draggable="true" data-light="custom">
                                    <i class="fas fa-plus"></i><span>${L("vn.overlay.lights.custom")}</span></button>
                            </div>
                        </div>
                    </fieldset>
                    <fieldset class="vn-frame-group vn-overlays-props" data-kind="overlays" hidden>
                        <legend class="vn-overlays-props-title"></legend>
                        ${c}
                        <label class="vn-frame-control vn-overlays-text-content" data-text-only><span>${L("vn.overlay.text")}</span>
                            <textarea data-ov-field="text" rows="3" maxlength="${Yt}"></textarea></label>
                        <label class="vn-frame-control" data-text-only><span>${L("vn.overlay.color")}</span><input type="color" data-ov-field="color"></label>
                        <div class="vn-frame-control"><span>${L("vn.overlay.layer")}</span>${o("layer", Gt, "layers")}</div>
                        <div class="vn-frame-control" data-image-only><span>${L("vn.overlay.fit")}</span>${o("fit", Jt, "fits")}</div>
                        ${On.map((e) => s("overlays", e)).join("")}
                        <label class="vn-frame-control"><span>${L("vn.overlay.blend")}</span>
                            <select data-ov-field="blend">${Kt.map((e) => `<option value="${e}">${L(`vn.overlay.blends.${e}`)}</option>`).join("")}</select></label>
                        <label class="vn-frame-toggle" data-image-only><input type="checkbox" data-ov-field="flip"><span>${L("vn.overlay.flip")}</span></label>
                    </fieldset>
                    <fieldset class="vn-frame-group vn-overlays-props" data-kind="lights" hidden>
                        <legend class="vn-overlays-props-title"></legend>
                        ${c}
                        <div class="vn-frame-control"><span>${L("vn.overlay.layer")}</span>${o("layer", Gt, "layers")}</div>
                        <div class="vn-frame-control"><span>${L("vn.overlay.mode")}</span>${o("mode", Xt, "modes")}</div>
                        <label class="vn-frame-control"><span>${L("vn.overlay.color")}</span><input type="color" data-ov-field="color"></label>
                        ${kn.map((e) => s("lights", e)).join("")}
                        <label class="vn-frame-control"><span>${L("vn.overlay.animation")}</span>
                            <select data-ov-field="animation">${en.map((e) => `<option value="${e}">${L(`vn.overlay.animations.${e}`)}</option>`).join("")}</select></label>
                        ${An.map((e) => s("lights", e)).join("")}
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
		if (!e || Tn.has(e)) return;
		Tn.add(e), En.set(e, t), this._selectedId = null, this.dispose(), this._lightSystem = new at(), this._render(e), this.refreshBackdrop(e), e.addEventListener("click", (t) => {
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
					text: L("vn.overlay.text")
				})) {
					let t = e.querySelector(".vn-overlays-props:not([hidden]) textarea");
					t.focus(), t.select();
				}
				return;
			}
			let a = n.closest(".vn-overlays-row"), o = () => a.dataset.id;
			if (n.closest(".vn-overlays-visibility")) {
				this._toggleVisibility(e, o());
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
			let n = t.target.closest(".vn-overlays-stage"), r = n && ct(t, this._selectedId);
			if (!r) return;
			if (!r.id) {
				this._select(e, null);
				return;
			}
			this._select(e, r.id);
			let { kind: i } = this._find(e, r.id) ?? {};
			i && bt(n, t, {
				list: this._list(e, i),
				id: r.id,
				mode: r.mode,
				onChange: (t, n) => this._commit(e, i, t, { scope: n ? "all" : "stage" })
			});
		}), e.addEventListener("wheel", (t) => {
			if (!t.target.closest(".vn-overlays-stage")) return;
			let n = this._find(e, this._selectedId)?.item, r = n && dt(n, t);
			r && (t.preventDefault(), this._patchSelected(e, r));
		}, { passive: !1 }), e.addEventListener("dragstart", (e) => {
			let t = e.target, n = e.dataTransfer, r = t.closest?.(".vn-overlays-row");
			if (r) {
				n.setData(Cn, r.dataset.id), n.effectAllowed = "move";
				return;
			}
			let i = t.closest?.(".vn-overlays-add");
			i && (n.setData(wn, JSON.stringify(i.dataset)), n.effectAllowed = "copy");
		});
		let n = () => e.querySelector(".vn-overlays-row.is-drop-target")?.classList.remove("is-drop-target");
		e.addEventListener("dragend", n), e.addEventListener("dragover", (e) => {
			let t = e.target;
			if (e.dataTransfer.types.includes(Cn)) {
				let r = t.closest(".vn-overlays-row");
				n(), r && (e.preventDefault(), r.classList.add("is-drop-target"));
			} else t.closest(".vn-overlays-stage") && e.dataTransfer.types.includes(wn) && e.preventDefault();
		}), e.addEventListener("drop", (t) => {
			let r = t.target, i = t.dataTransfer, a = r.closest(".vn-overlays-row");
			if (a && i.types.includes(Cn)) {
				t.preventDefault(), n(), this._shift(e, i.getData(Cn), a.dataset.id);
				return;
			}
			let o = r.closest(".vn-overlays-stage"), s = i.getData(wn);
			if (!o || !s) return;
			t.preventDefault();
			let c = o.getBoundingClientRect();
			this._addFromLibrary(e, JSON.parse(s), {
				x: (t.clientX - c.left) / c.width * 100,
				y: (t.clientY - c.top) / c.height * 100
			});
		});
	}
	refreshBackdrop(e) {
		let t = e.querySelector(".vn-overlays-backdrop");
		if (!t) return;
		let n = En.get(e)?.(), i = !!n && n !== "none" && !r(n);
		t.style.backgroundImage = i ? Et(n) : "", t.classList.toggle("is-empty", !i);
	}
	_input(e, t) {
		return e.querySelector(t === "lights" ? ".vn-lights-data" : ".vn-overlays-data");
	}
	_list(e, t) {
		try {
			return R[t].normalize(JSON.parse(this._input(e, t)?.value || "[]"));
		} catch {
			return [];
		}
	}
	_write(e, t, n) {
		let r = this._input(e, t);
		r && (r.value = JSON.stringify(R[t].normalize(n)));
	}
	_find(e, t) {
		if (!t) return null;
		for (let n of Object.keys(R)) {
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
		if (r.length >= R[t].max) return ui.notifications.warn(game.i18n.format(t === "lights" ? "vn.overlay.lights.limit" : "vn.overlay.limit", { max: R[t].max })), !1;
		let { overlays: i, lights: a } = this.readState(e), o = Math.max(0, ...[...i, ...a].map((e) => e.order ?? 0)) + 1, s = {
			id: foundry.utils.randomID(),
			...n,
			order: o
		};
		return this._commit(e, t, [...r, s], { select: s.id }), !0;
	}
	_addFromLibrary(e, { id: t, light: n }, r = {}) {
		if (n === "custom") this._addItem(e, "lights", {
			mode: "add",
			...r
		});
		else if (n) {
			let t = Le(n);
			t && this._addItem(e, "lights", {
				preset: t.id,
				...t.defaults,
				...r
			});
		} else {
			let n = We.find((e) => e.id === t);
			n && this._addItem(e, "overlays", {
				src: n.src,
				...n.defaults,
				...r
			});
		}
	}
	_toggleVisibility(e, t) {
		let { kind: n, item: r } = this._find(e, t) ?? {};
		n && r && (this._commit(e, n, this._list(e, n).map((e) => e.id === t ? {
			...r,
			visible: !r.visible
		} : e)), e.querySelector(`.vn-overlays-row[data-id="${CSS.escape(t)}"] .vn-overlays-visibility`)?.focus({ preventScroll: !0 }));
	}
	_duplicate(e, t) {
		let { overlays: n, lights: r } = this.readState(e), i = Je(n, r, t, foundry.utils.randomID());
		i && ("full" in i ? ui.notifications.warn(game.i18n.format(i.full === "lights" ? "vn.overlay.lights.limit" : "vn.overlay.limit", { max: R[i.full].max })) : (this._write(e, "overlays", i.overlays), this._commit(e, "lights", i.lights, { select: i.id })));
	}
	_remove(e, t) {
		let { kind: n } = this._find(e, t) ?? {};
		n && this._commit(e, n, this._list(e, n).filter((e) => e.id !== t), { select: this._selectedId === t ? null : this._selectedId });
	}
	_shift(e, t, n) {
		let { overlays: r, lights: i } = this.readState(e), a = ot(r, i), o = a.findIndex((e) => e.id === t), s = typeof n == "number" ? o + n : a.findIndex((e) => e.id === n);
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
			...Pn(i, t.mode)
		}), this._commit(e, r, this._list(e, r).map((e) => e.id === a ? {
			...e,
			...t
		} : e), { scope: n }), n === "stage" && this._syncOutputs(e);
	}
	_pickFile(e) {
		new (j())({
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
	}
	_render(e, t = "all") {
		let n = this._list(e, "overlays"), r = this._list(e, "lights"), i = this._find(e, this._selectedId);
		if (i || (this._selectedId = null), t === "name") {
			this._renderList(e, n, r);
			let t = e.querySelector(".vn-overlays-props:not([hidden]) .vn-overlays-props-title");
			i && t && (t.textContent = z(i.item));
			return;
		}
		let a = e.querySelector(".vn-overlays-stage");
		a && (qt(a, n, { fade: !1 }), Qe(a, r), this._lightSystem?.apply(a, r), Me(a, i?.item)), t !== "stage" && (this._renderList(e, n, r), this._renderProps(e, i));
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
			let o = [...t, ...n].filter((t) => z(t) === z(e)), s = E(z(e)) + (o.length > 1 ? " · " + (o.indexOf(e) + 1) : "");
			return `<li draggable="true" class="vn-overlays-row${e.id === this._selectedId ? " is-selected" : ""}" data-id="${E(e.id)}">
            ${a}
            <span class="vn-overlays-name" title="${s}">${s}</span>
            <small>${E(L(`vn.overlay.layers.${e.layer}`))}</small>
            <button type="button" class="vn-overlays-visibility" aria-pressed="${e.visible}" aria-label="${L("vn.overlay.visibility")}"
                title="${L(e.visible ? "vn.overlay.hide" : "vn.overlay.show")}"><i class="fas ${e.visible ? "fa-eye" : "fa-eye-slash"}"></i></button>
            <button type="button" class="vn-overlays-duplicate" title="${E(L("vn.overlay.duplicate"))}"><i class="fas fa-clone"></i></button>
            <button type="button" class="vn-overlays-up" title="${E(L("vn.overlay.up"))}"${r === i - 1 ? " disabled" : ""}><i class="fas fa-chevron-up"></i></button>
            <button type="button" class="vn-overlays-down" title="${E(L("vn.overlay.down"))}"${r === 0 ? " disabled" : ""}><i class="fas fa-chevron-down"></i></button>
            <button type="button" class="vn-overlays-remove" title="${E(L("vn.overlay.remove"))}"><i class="fas fa-trash"></i></button>
        </li>`;
		}, a = ot(t, n);
		r.innerHTML = a.map((e, t) => i(e, t, a.length, "mode" in e && e.mode ? `<span class="vn-overlays-thumb vn-overlays-thumb--icon vn-overlays-thumb--light" style="--lc: ${jt(e)}"><i class="fas ${nt(e)}"></i></span>` : "type" in e && e.type === "text" ? "<span class=\"vn-overlays-thumb vn-overlays-thumb--icon\"><i class=\"fas fa-font\"></i></span>" : `<img class="vn-overlays-thumb" src="${E(e.src)}" alt="" draggable="false">`)).reverse().join("");
		let o = r.querySelector(".is-selected");
		o && (r.scrollTop = o.offsetTop - r.offsetTop - (r.clientHeight - o.offsetHeight) / 2);
	}
	_renderProps(e, t) {
		for (let n of e.querySelectorAll(".vn-overlays-props")) {
			let r = !!t && n.dataset.kind === t.kind;
			if (n.hidden = !r, !r) continue;
			let { item: i } = t;
			n.querySelector(".vn-overlays-props-title").textContent = z(i);
			for (let e of [
				"fit",
				"mode",
				"animation"
			]) n.dataset[e] = String(Dn(i, e) ?? "");
			n.dataset.type = String(Dn(i, "type") ?? "image");
			for (let e of n.querySelectorAll(".vn-overlays-seg")) for (let t of e.querySelectorAll("button")) t.classList.toggle("active", t.dataset.value === Dn(i, e.dataset.ovSeg));
			for (let e of n.querySelectorAll("[data-ov-field]")) {
				let t = Dn(i, e.dataset.ovField);
				e.type === "checkbox" ? e.checked = t : t != null && (e.value = String(t));
			}
			this._syncOutputs(e);
		}
	}
	_syncOutputs(e) {
		for (let t of e.querySelectorAll(".vn-overlays-props input[type=\"range\"]")) t.nextElementSibling.value = `${t.value}${jn[t.dataset.ovField]}`, t.dataset.ovField === "angle" && t.closest(".vn-overlays-props").classList.toggle("vn-overlays-props--full-light", t.valueAsNumber === 360);
	}
}, B = (e) => game.i18n.localize(e), Rn = /* @__PURE__ */ new WeakSet(), zn = class {
	applyState(e, t) {
		let n = e.querySelector("#vn-music-list");
		n && (n.innerHTML = u(t).map((e) => this._buildTrackHtml(e)).join("")), this.applyCues(e, t.soundCues || []);
	}
	readState(e) {
		return {
			musicTracks: Array.from(e.querySelectorAll("#vn-music-list .vn-music-selected"), (e) => ({
				uuid: e.dataset.uuid,
				loop: e.querySelector("select").value === "loop",
				volume: Number(e.dataset.volume),
				...e.dataset.muted === "true" ? { muted: !0 } : {}
			})),
			soundCues: this.gatherCues(e)
		};
	}
	_resolveSoundFromUuid(e) {
		return pe(e)?.sound ?? null;
	}
	_pickButton(e) {
		return `<button type="button" class="vn-btn vn-btn-xs vn-music-pick" data-target="${e}"><i class="fas fa-list-music"></i> ${B("vn.dialog.pickFromPlaylist")}</button>`;
	}
	_pickSound() {
		let e = [...game.playlists].filter((e) => e.sounds.size).sort((e, t) => e.name.localeCompare(t.name));
		if (!e.length) return ui.notifications.warn(B("vn.dialog.pickSoundNoPlaylists")), Promise.resolve(null);
		let t = e.reduce((e, t) => e + t.sounds.size, 0), n = e.map((e) => {
			let t = [...e.sounds].sort((e, t) => e.name.localeCompare(t.name));
			return `<section class="vn-pick-group" data-hay="${E(e.name.toLowerCase())}">
                <header class="vn-pick-group-hdr"><i class="fas fa-list-music"></i><span>${E(e.name)}</span><span class="vn-badge">${t.length}</span></header>
                ${t.map((e) => `<button type="button" class="vn-pick-item" title="${E(e.name)}" data-uuid="${E(e.uuid)}" data-hay="${E(e.name.toLowerCase())}"><i class="fas fa-music"></i><span>${E(e.name)}</span></button>`).join("")}
            </section>`;
		}).join(""), r = /* @__PURE__ */ new Set();
		return T({
			window: { title: B("vn.dialog.pickSoundTitle") },
			classes: ["vn-confirm-dialog", "vn-pick-dialog"],
			position: { width: 680 },
			content: `<div class="vn-pick-sound">
                <div class="vn-pick-search">
                    <i class="fas fa-magnifying-glass"></i>
                    <input type="text" class="vn-pick-search-input" placeholder="${B("vn.dialog.pickSoundSearch")}" autocomplete="off" spellcheck="false">
                    <span class="vn-pick-count">${t}</span>
                </div>
                <div class="vn-pick-list">${n}<div class="vn-pick-empty" hidden>${B("vn.dialog.nothingFound")}</div></div>
            </div>`,
			buttons: [{
				action: "select",
				label: B("vn.dialog.pickSoundConfirm"),
				icon: "fas fa-check",
				default: !1
			}, {
				action: "cancel",
				label: B("vn.dialog.btnCancel"),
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
					t && r.has(n) ? r.delete(n) : r.add(n), e.classList.toggle("selected", r.has(n)), e.setAttribute("aria-pressed", String(r.has(n))), o.disabled = !r.size, s.textContent = B("vn.dialog.pickCount") + " " + r.size, e.scrollIntoView({ block: "nearest" });
				}, l = () => [...a.querySelectorAll(".vn-pick-item:not([hidden])")];
				i.addEventListener("input", () => {
					let e = i.value.trim().toLowerCase(), n = 0;
					a.querySelectorAll(".vn-pick-group").forEach((t) => {
						let r = !e || t.dataset.hay.includes(e), i = 0;
						t.querySelectorAll(".vn-pick-item").forEach((t) => {
							let n = r || t.dataset.hay.includes(e);
							t.hidden = !n, n && i++;
						}), t.hidden = !i, n += i;
					}), a.querySelector(".vn-pick-empty").hidden = n > 0, a.querySelector(".focused")?.classList.remove("focused"), s.textContent = r.size ? B("vn.dialog.pickCount") + " " + r.size : e ? `${n} / ${t}` : String(t);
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
	_addCue(e, t) {
		let n = this._resolveSoundFromUuid(t), r = e.querySelector("#vn-cue-list");
		if (!n || !r) return;
		let i = document.createElement("div");
		i.innerHTML = this._buildCueItemHtml({
			id: foundry.utils.randomID(),
			uuid: t,
			label: `${n.parent.name} — ${n.name}`
		}), r.append(i.firstElementChild);
	}
	generateTab(e, t = []) {
		let n = t.map((e) => this._buildCueItemHtml(e)).join("");
		return `<div class="vn-music-tab"><div class="vn-music-grid">
            ${this._generateMusicSection(e)}
            <div class="vn-cues-section">
                <div class="vn-music-head">
                    <div class="vn-music-label"><i class="fas fa-play-circle"></i> ${game.i18n.localize("vn.dialog.soundCuesLabel")}</div>
                    <p class="vn-cues-hint">${game.i18n.localize("vn.dialog.soundCuesHint")}</p>
                </div>
                <div class="vn-cue-drop-zone" id="vn-cue-drop">
                    <i class="fas fa-plus-circle vn-drop-icon"></i>
                    <strong class="vn-drop-title">${game.i18n.localize("vn.dialog.cuesEmptyTitle")}</strong>
                    <span class="vn-drop-text">${game.i18n.localize("vn.dialog.dragTracksFromPlaylist")}</span>
                    ${this._pickButton("cue")}
                </div>
                <div class="vn-cue-list" id="vn-cue-list">${n}</div>
            </div>
        </div></div>`;
	}
	_buildCueItemHtml(e) {
		let t = this._resolveSoundFromUuid(e.uuid), n = t ? `<span class="vn-cue-source" title="${E(`${t.parent?.name ?? ""} — ${t.name}`)}"><i class="fas fa-music"></i>${E(t.name)}</span>` : `<span class="vn-cue-source vn-cue-missing"><i class="fas fa-triangle-exclamation"></i>${game.i18n.localize("vn.dialog.cueMissing")}</span>`;
		return `<div class="vn-cue-item" data-cue-id="${e.id}" data-cue-uuid="${E(e.uuid)}">
            <span class="vn-cue-index" aria-hidden="true"></span>
            <input type="text" class="vn-cue-label-input" value="${E(e.label || "")}" placeholder="${game.i18n.localize("vn.dialog.cueLabelPlaceholder")}">
            ${n}
            <button type="button" class="vn-music-clear vn-cue-delete" title="${game.i18n.localize("vn.dialog.btnDelete")}"><i class="fas fa-times"></i></button>
        </div>`;
	}
	_generateMusicSection(e) {
		return `<div class="vn-music-section">
            <div class="vn-music-head">
                <div class="vn-music-label"><i class="fas fa-music"></i> ${game.i18n.localize("vn.dialog.musicLabel")}</div>
                <p class="vn-cues-hint">${game.i18n.localize("vn.dialog.musicHint")}</p>
            </div>
            <div class="vn-music-drop-zone" id="vn-music-drop">
                <i class="fas fa-music vn-drop-icon"></i>
                <span class="vn-drop-text">${game.i18n.localize("vn.dialog.dragTracksFromPlaylist")}</span>
                ${this._pickButton("music")}
            </div>
            <div class="vn-music-list" id="vn-music-list">${e.map((e) => this._buildTrackHtml(e)).join("")}</div>
        </div>`;
	}
	_buildTrackHtml({ uuid: e, loop: t, volume: n, muted: r = !1 }) {
		let i = this._resolveSoundFromUuid(e), a = i ? `${i.parent.name} — ${i.name}` : B("vn.dialog.cueMissing"), o = n ?? i?.volume ?? 1, s = xt(o);
		return `<div class="vn-music-selected" data-volume="${o}" data-muted="${r}" data-uuid="${E(e)}">
            ${r ? `<button type="button" class="vn-music-clear vn-resume" title="${B("vn.dialog.resumeLayer")}"><i class="fas fa-volume-xmark"></i></button>` : ""}
            <span class="vn-music-name" title="${E(a)}">${E(a)}</span>
            <input type="range" min="0" max="100" value="${s}" title="${B("vn.dialog.layerVolume")}" aria-label="${B("vn.dialog.layerVolume")}"><output>${s}%</output>
            <select aria-label="${B("vn.dialog.musicPlayback")}" class="vn-music-mode">
                <option value="loop"${t ? " selected" : ""}>${B("vn.dialog.musicLoop")}</option>
                <option value="once"${t ? "" : " selected"}>${B("vn.dialog.musicOnce")}</option>
            </select>
            <button type="button" class="vn-music-clear vn-music-delete" title="${B("vn.dialog.clearMusic")}" aria-label="${B("vn.dialog.clearMusic")}"><i class="fas fa-times"></i></button>
        </div>`;
	}
	gatherCues(e) {
		return Array.from(e.querySelectorAll("#vn-cue-list .vn-cue-item")).map((e) => ({
			id: e.dataset.cueId || foundry.utils.randomID(),
			uuid: e.dataset.cueUuid,
			label: e.querySelector(".vn-cue-label-input")?.value?.trim() || ""
		})).filter((e) => !!e.uuid);
	}
	applyCues(e, t) {
		let n = e.querySelector("#vn-cue-list");
		n && (n.innerHTML = t.map((e) => this._buildCueItemHtml(e)).join(""));
	}
	_addTrack(e, t) {
		let n = e.querySelector("#vn-music-list");
		n && this._resolveSoundFromUuid(t) && (Array.from(n.children).some((e) => e.dataset.uuid === t) || n.insertAdjacentHTML("beforeend", this._buildTrackHtml({
			uuid: t,
			loop: !0
		})));
	}
	attachListeners(e) {
		if (!e || Rn.has(e)) return;
		Rn.add(e), e.addEventListener("input", (e) => {
			let t = e.target, n = t.closest(".vn-music-selected");
			n && (t.matches("select") && n.querySelector(".vn-resume")?.click(), t.matches("input[type=range]") && (n.dataset.volume = String(lt(t.valueAsNumber)), n.querySelector("output").textContent = t.value + "%"));
		});
		let t = [["#vn-music-drop", (t) => this._addTrack(e, t)], ["#vn-cue-drop", (t) => this._addCue(e, t)]];
		for (let [n, r] of t) {
			let t = e.querySelector(n);
			t && (t.addEventListener("dragover", (e) => {
				e.preventDefault(), e.dataTransfer.dropEffect = "copy", t.classList.add("drag-over");
			}), t.addEventListener("dragleave", (e) => {
				t.contains(e.relatedTarget) || t.classList.remove("drag-over");
			}), t.addEventListener("drop", (e) => {
				e.preventDefault(), t.classList.remove("drag-over");
				try {
					let t = JSON.parse(e.dataTransfer.getData("text/plain"));
					t.type === "PlaylistSound" && t.uuid && r(t.uuid);
				} catch {}
			}));
		}
		e.addEventListener("click", async (t) => {
			let n = t.target, r = n.closest(".vn-resume");
			if (r) {
				r.parentElement.dataset.muted = "false", r.remove();
				return;
			}
			n.closest(".vn-music-delete") && n.closest(".vn-music-selected")?.remove();
			let i = n.closest(".vn-music-pick");
			if (i) {
				t.preventDefault();
				for (let t of await this._pickSound() ?? []) i.dataset.target === "music" ? this._addTrack(e, t) : this._addCue(e, t);
			}
		}), e.querySelector("#vn-cue-list")?.addEventListener("click", (e) => {
			let t = e.target;
			t.closest(".vn-cue-delete") && t.closest(".vn-cue-item")?.remove();
		});
	}
}, V = E, H = (e) => game.i18n.localize(e), Bn = class e {
	static pick({ title: t, linked: n = [] }) {
		let r = new Set(game.scenes.map((e) => e.id)), i = n.filter((e) => !e.id || !r.has(e.id)), a = new Set(n.map((e) => e.id).filter(Boolean)), o = e._tree(game.folders.filter((e) => e.type === "Scene"), game.scenes.contents, "a");
		return T({
			window: {
				title: t,
				icon: "fas fa-map-location-dot",
				resizable: !0
			},
			classes: ["vn-confirm-dialog", "vn-scpick-dialog"],
			position: {
				width: 460,
				height: 580
			},
			content: `<div class="vn-scpick">
                <label class="vn-scpick-search">
                    <i class="fas fa-magnifying-glass"></i>
                    <input type="text" class="vn-scpick-q" autocomplete="off" spellcheck="false" placeholder="${V(H("vn.scenePicker.search"))}">
                </label>
                <div class="vn-scpick-bar">
                    <span class="vn-scpick-count"></span>
                    <button type="button" class="vn-btn vn-btn-xs vn-scpick-current"${canvas?.scene ? "" : " disabled"} title="${V(H("vn.scenePicker.currentTitle"))}"><i class="fas fa-map-pin"></i> ${H("vn.scenePicker.current")}</button>
                    <button type="button" class="vn-btn vn-btn-xs vn-scpick-clear">${H("vn.scenePicker.clear")}</button>
                </div>
                <div class="vn-scpick-tree">
                    ${e._nodeHtml(o, a)}
                    ${e._missingHtml(i)}
                    <div class="vn-empty-hint vn-scpick-nothing" hidden>${H("vn.scenePicker.nothing")}</div>
                </div>
            </div>`,
			buttons: [{
				action: "save",
				label: H("vn.scenePicker.save"),
				icon: "fas fa-check",
				default: !0,
				callback: (t, n, r) => e._collect(r.element)
			}, {
				action: "cancel",
				label: H("vn.dialog.btnCancel"),
				icon: "fas fa-times"
			}]
		}, {
			onSubmit: (e) => Array.isArray(e) ? e : null,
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
		return `<label class="vn-scpick-scene" data-name="${V(e.name.toLowerCase())}">
            <input type="checkbox" class="vn-scpick-cb" value="${V(e.id)}" data-name="${V(e.name)}"${t.has(e.id) ? " checked" : ""}>
            <i class="fas fa-map"></i>
            <span class="vn-scpick-name" title="${V(e.name)}">${V(e.name)}</span>
            ${n ? `<span class="vn-scpick-here" title="${V(H("vn.scenePicker.currentTitle"))}"><i class="fas fa-map-pin"></i></span>` : ""}
        </label>`;
	}
	static _nodeHtml(t, n) {
		let r = ({ color: e }) => typeof e == "object" ? e?.css ?? e : e;
		return t.folders.filter((t) => e._countScenes(t)).map((t) => `<details class="vn-scpick-folder" open${t.folder.color ? ` style="--vn-folder-color:${V(String(r(t.folder)))}"` : ""}>
            <summary>
                <input type="checkbox" class="vn-scpick-fcb" title="${V(H("vn.scenePicker.folderTitle"))}">
                <i class="fas fa-folder-open"></i>
                <span class="vn-scpick-name" title="${V(t.folder.name)}">${V(t.folder.name)}</span>
                <span class="vn-badge">${e._countScenes(t)}</span>
            </summary>
            <div class="vn-scpick-children">${e._nodeHtml(t, n)}</div>
        </details>`).join("") + t.scenes.map((t) => e._sceneHtml(t, n)).join("");
	}
	static _missingHtml(e) {
		return e.length ? `<div class="vn-scpick-missing">
            <div class="vn-scpick-missing-hdr"><i class="fas fa-triangle-exclamation"></i> ${H("vn.scenePicker.missing")}</div>
            ${e.map((e) => `<label class="vn-scpick-scene" data-name="${V(String(e.name ?? "").toLowerCase())}">
                <input type="checkbox" class="vn-scpick-cb vn-scpick-cb--missing" value="" data-id="${V(e.id ?? "")}" data-name="${V(e.name ?? "")}" checked>
                <i class="fas fa-ghost"></i>
                <span class="vn-scpick-name" title="${V(e.id ?? "")}">${V(e.name || e.id)}</span>
            </label>`).join("")}
        </div>` : "";
	}
	static _attach(e) {
		let t = e.querySelector(".vn-scpick-q"), n = () => [...e.querySelectorAll(".vn-scpick-cb")], r = (t = e) => [...t.querySelectorAll(".vn-scpick-scene:not([hidden]) .vn-scpick-cb")], i = () => {
			for (let t of e.querySelectorAll(".vn-scpick-fcb")) {
				let e = r(t.closest("details")), n = e.filter((e) => e.checked).length;
				t.checked = e.length > 0 && n === e.length, t.indeterminate = n > 0 && n < e.length;
			}
			e.querySelector(".vn-scpick-count").textContent = game.i18n.format("vn.scenePicker.count", { count: n().filter((e) => e.checked).length });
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
function Vn(e, t, n) {
	return e.filter((e) => e !== "none").flatMap((e) => (n[e] ?? [{ id: "all" }]).map(({ id: n, label: r }) => ({
		id: n === "all" ? e : `${e}:${n}`,
		label: t[e],
		variant: r
	})));
}
function Hn({ label: e, variant: t }, n) {
	let r = S(n(e)), i = t ? S(n(t)) : r;
	return r === i ? r : `${r} (${i})`;
}
function Un(e, t, n) {
	let r = [
		"particleEffectSettings",
		...p,
		...Object.keys(ne)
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
	}, a = Object.fromEntries(Pt.map((t) => [t, e[t]])), o = {
		...i,
		...a,
		speakers: e.speakers,
		portraitScales: e.portraitScales,
		visibility: e.visibility
	}, s = Vn(st, ht, Xe).map((e) => ({
		...o,
		particleEffect: e.id,
		title: n("vn.sequence.testParticle", { effect: Hn(e, t) })
	})), c = Vn(Vt, he, h).map((e) => ({
		...o,
		visualEffect: e.id,
		title: n("vn.sequence.testVisual", { effect: Hn(e, t) })
	})), l = Pt.map((t, n) => {
		let r = e.speakers?.[de[n]];
		return e[t].includes(r) ? r : e[t][0];
	}), u = [...new Set(Pt.flatMap((t) => e[t]))].filter((e) => !l.includes(e)), d = l.map((e) => e ?? u.shift()), f = d.filter((e) => !!e);
	if (!f.length) return [...s, ...c];
	let m = {
		...i,
		...Object.fromEntries(Pt.map((e, t) => [e, d[t] ? [d[t]] : []])),
		speakers: Object.fromEntries(de.map((e, t) => [e, d[t] ?? null])),
		portraitScales: Object.fromEntries(f.map((e) => [e, tt.MAX]))
	}, g = nn.flatMap((e) => e.fx).filter((e) => e !== "none").flatMap((e) => (tn[e] ?? [{ id: e }]).map(({ id: t, label: n }) => ({
		id: t,
		label: `vn.charFx.${e}`,
		variant: t === e ? void 0 : n
	}))), _ = [];
	for (let e = 0; e < g.length; e += f.length) {
		let n = g.slice(e, e + f.length), r = f.map((e, t) => n[t] ?? g[t]);
		_.push({
			...m,
			charFx: Object.fromEntries(f.map((e, t) => [e, r[t].id])),
			title: r.map((e) => Hn(e, t)).join(" / ")
		});
	}
	return [
		...s,
		...c,
		..._
	];
}
// scripts/visual-dialog/dialog/presets/vn-preset-card-html.ts
function Wn(e, t = {}, n = {}, r = 4) {
	return e.length ? `<div class="vn-preset-card-pips">${e.slice(0, r).map((e) => {
		let r = E(o(e, t)), i = E(n[e] || "");
		return `<img class="vn-preset-card-pip" src="${r}" loading="lazy" decoding="async" alt="${i}" title="${i}" draggable="false">`;
	}).join("")}${e.length > r ? `<span class="vn-preset-card-pip vn-preset-card-pip--more">+${e.length - r}</span>` : ""}</div>` : "";
}
// scripts/visual-dialog/dialog/presets/vn-presets-view.ts
var U = E, Gn = he, Kn = oe, qn = ht, Jn = Ge;
function W(e) {
	if (!e) return "";
	let t = new Date(e);
	return `${String(t.getDate()).padStart(2, "0")}.${String(t.getMonth() + 1).padStart(2, "0")}.${String(t.getFullYear()).slice(-2)} ${String(t.getHours()).padStart(2, "0")}:${String(t.getMinutes()).padStart(2, "0")}`;
}
var Yn = class {
	constructor(e) {
		this._getState = e;
	}
	get state() {
		return this._getState();
	}
	render(e) {
		let t = canvas?.scene?.name ?? null, n = canvas?.scene?.id ?? null, r = !!n, i = this.state.groupMode === "folders", a = i ? this.folderHTML(e) : this.itemsHTML(e) || `<div class="vn-empty-hint">${game.i18n.localize("vn.dialog.noSavedPresets")}</div>`;
		return `<div class="vn-presets-content">
            <div class="vn-presets-split">
                <div class="vn-presets-list-pane">
                    <div class="vn-preset-save-row" role="group" aria-label="${U(game.i18n.localize("vn.dialog.btnSavePreset"))}">
                        <input type="text" id="vn-preset-name" placeholder="${game.i18n.localize("vn.dialog.presetNamePlaceholder")}">
                        <button type="button" class="vn-btn vn-btn-xs vn-preset-scene-pin${r ? " active" : ""}" id="vn-preset-scene-pin"
                            title="${r ? game.i18n.format("vn.dialog.pinToScene", { sceneName: t }) : game.i18n.localize("vn.dialog.noActiveScenePin")}"
                            data-scene-name="${U(t || "")}"${r ? "" : " disabled"}>
                            <i class="fas fa-map-pin"></i>
                        </button>
                        <button type="button" class="vn-btn vn-btn-sm vn-btn-accent vn-preset-save-btn"><i class="fas fa-save"></i> ${game.i18n.localize("vn.dialog.btnSavePreset")}</button>
                        <button type="button" class="vn-btn vn-btn-sm vn-preset-new-seq-btn" title="${game.i18n.localize("vn.sequence.btnNewTitle")}"><i class="fas fa-film"></i> ${game.i18n.localize("vn.sequence.btnNew")}</button>
                        ${game.user.isGM ? `<button type="button" class="vn-btn vn-btn-sm vn-preset-effect-test-btn" title="${U(game.i18n.localize("vn.sequence.btnEffectTestTitle"))}"><i class="fas fa-flask"></i> ${U(game.i18n.localize("vn.sequence.btnEffectTest"))}</button>` : ""}
                    </div>
                    <div class="vn-preset-controls">
                        <div class="vn-presets-mode-toggle">
                            <button type="button" class="vn-btn vn-btn-xs vn-presets-groupmode-btn${i ? "" : " active"}" data-groupmode="scenes" title="${game.i18n.localize("vn.folders.modeScenes")}"><i class="fas fa-map-location-dot"></i><span class="vn-btn-label">${game.i18n.localize("vn.folders.modeScenes")}</span></button>
                            <button type="button" class="vn-btn vn-btn-xs vn-presets-groupmode-btn${i ? " active" : ""}" data-groupmode="folders" title="${game.i18n.localize("vn.folders.modeFolders")}"><i class="fas fa-folder"></i><span class="vn-btn-label">${game.i18n.localize("vn.folders.modeFolders")}</span></button>
                        </div>
                        <input type="text" class="vn-preset-search" placeholder="${game.i18n.localize("vn.dialog.searchPresetsPlaceholder")}">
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
                            <button type="button" class="vn-btn vn-btn-xs vn-tag-picker-btn" title="${U(game.i18n.localize("vn.dialog.tagPickerTitle"))}">
                                <i class="fas fa-tags"></i><span class="vn-tag-picker-btn-label">${game.i18n.localize("vn.dialog.tagPickerBtn")}</span> <span class="vn-badge vn-tag-picker-count" hidden></span> <i class="fas fa-caret-down"></i>
                            </button>
                            <div class="vn-tag-bar-picked" hidden>
                                <div class="vn-tag-bar-active"></div>
                                <button type="button" class="vn-btn vn-btn-xs vn-tag-bar-clear" title="${U(game.i18n.localize("vn.dialog.tagClearTitle"))}" hidden><i class="fas fa-xmark"></i></button>
                            </div>
                            <div class="vn-tag-picker" hidden>
                                <div class="vn-tag-picker-head">
                                    <label class="vn-tag-picker-search">
                                        <i class="fas fa-magnifying-glass"></i>
                                        <input type="text" class="vn-tag-picker-input" placeholder="${U(game.i18n.localize("vn.dialog.tagPickerSearch"))}" autocomplete="off" spellcheck="false">
                                    </label>
                                    <div class="vn-tag-match" title="${U(game.i18n.localize("vn.dialog.tagMatchTitle"))}">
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
                                <button type="button" class="vn-menu-item vn-preset-regen-all" title="${game.i18n.localize("vn.dialog.regenAllTitle")}"><i class="fas fa-camera"></i> ${game.i18n.localize("vn.dialog.btnRegenAll")}</button>
                                <button type="button" class="vn-menu-item vn-preset-thumb-folder" title="${U(O.thumbnailDir())}"><i class="fas fa-folder-tree"></i> ${game.i18n.localize("vn.dialog.thumbFolderBtn")}</button>
                                ${game.settings.get("player-queue", "thumbnailFolder") ? `<button type="button" class="vn-menu-item vn-preset-thumb-folder-reset"><i class="fas fa-rotate-left"></i> ${game.i18n.localize("vn.dialog.thumbFolderReset")}</button>` : ""}
                                <button type="button" class="vn-menu-item vn-menu-item--danger vn-preset-clear-all" title="${game.i18n.localize("vn.dialog.deleteAllPresetsTitle")}"><i class="fas fa-trash-can"></i> ${game.i18n.localize("vn.dialog.btnDeleteAll")}</button>
                            </div>
                        </details>
                    </div>
                    <div class="vn-preset-list${this.state.viewMode === "cards" ? " vn-preset-list--cards" : ""}${i ? " vn-preset-list--folder-mode" : ""}">${a}</div>
                </div>
                <div class="vn-preset-detail-panel" hidden></div>
            </div>
        </div>`;
	}
	_searchPath(e) {
		return !this._acrossFolders() || this.state.groupMode !== "folders" ? "" : `<small> · ${U(M.getPath(this._folderOf(e)).map((e) => e.name).join(" / ") || game.i18n.localize("vn.folders.breadcrumbRoot"))}</small>`;
	}
	_folderOf(e) {
		return e.folderId && M.get(e.folderId) ? e.folderId : null;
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
	folderHTML(e) {
		let t = M.getFavorites(), n = this.state.currentFolderId || null, r = this.state.viewMode === "cards", i = M.getPath(n), a = [`<span class="vn-folder-breadcrumb-seg${n ? "" : " --active"}" data-folder-id="">${game.i18n.localize("vn.folders.breadcrumbRoot")}</span>`];
		for (let e of i) {
			let t = e.id === n;
			a.push("<span class=\"vn-folder-breadcrumb-sep\">/</span>"), a.push(`<span class="vn-folder-breadcrumb-seg${t ? " --active" : ""}" data-folder-id="${e.id}" title="${U(e.name)}">${U(e.name)}</span>`);
		}
		let o = t.map((e) => M.get(e)).filter((e) => !!e), s = o.length ? `<div class="vn-folder-favorites-strip">${o.map((e) => `<button type="button" class="vn-btn vn-btn-xs vn-folder-fav-shortcut${e.id === n ? " --active" : ""}" data-folder-id="${e.id}" title="${U(e.name)}"><i class="fas fa-star"></i> <span>${U(e.name)}</span></button>`).join("")}</div>` : "", c = `<div class="vn-folder-toolbar">
            <button type="button" class="vn-btn vn-btn-xs vn-folder-new-btn"><i class="fas fa-folder-plus"></i> ${game.i18n.localize("vn.folders.btnNewFolder")}</button>
        </div>`;
		if (this._acrossFolders()) {
			let t = this.state.searchQuery.toLowerCase(), n = e.filter((e) => !t || (e.name || "").toLowerCase().includes(t) || (e.tags || []).some((e) => e.toLowerCase().includes(t))), i = n.length ? r ? `<div class="vn-preset-cards">${n.map((e) => this._buildPresetCardHtml(e, !0)).join("")}</div>` : n.map((e) => this._buildPresetListItemHtml(e, !1, !0)).join("") : `<div class="vn-empty-hint">${game.i18n.localize("vn.dialog.nothingFound")}</div>`;
			return `<div class="vn-folder-bar"><div class="vn-folder-breadcrumb">${game.i18n.localize("vn.dialog.allFolders")}</div>${s}${c}</div>
                ${i}`;
		}
		let l = M.getChildren(n);
		l.sort((e, n) => {
			let r = t.includes(e.id);
			return r === t.includes(n.id) ? e.name.localeCompare(n.name) : r ? -1 : 1;
		});
		let u = {};
		for (let t of e) {
			let e = this._folderOf(t);
			e && (u[e] = (u[e] || 0) + 1);
		}
		for (let e of Object.values(M.getAll())) {
			let t = e.parentId || null;
			t && (u[t] = (u[t] || 0) + 1);
		}
		let d = l.map((e) => {
			let n = t.includes(e.id), i = u[e.id] || 0, a = i > 0 ? `<span class="vn-folder-child-count">${i}</span>` : "";
			return `<div class="vn-folder-item${n ? " --favorite" : ""}${r ? " --card" : ""}" data-folder-id="${e.id}" draggable="true" title="${U(e.name)}">
                <i class="fas fa-folder"></i>
                <span class="vn-folder-item-name">${U(e.name)}</span>
                ${a}
                <span class="vn-folder-actions">
                    <button type="button" class="vn-btn vn-btn-xs vn-folder-fav-btn${n ? " --active" : ""}" data-folder-id="${e.id}" title="${game.i18n.localize("vn.folders.toggleFavorite")}"><i class="fas fa-star"></i></button>
                    <button type="button" class="vn-btn vn-btn-xs vn-folder-rename-btn" data-folder-id="${e.id}" title="${game.i18n.localize("vn.folders.renameFolder")}"><i class="fas fa-pencil"></i></button>
                    <button type="button" class="vn-btn vn-btn-xs vn-btn-danger vn-folder-delete-btn" data-folder-id="${e.id}" title="${game.i18n.localize("vn.folders.deleteFolder")}"><i class="fas fa-trash"></i></button>
                </span>
            </div>`;
		}).join(""), f = r && l.length ? `<div class="vn-folder-items-grid">${d}</div>` : d, p = this._sortPresets(e.filter((e) => this._folderOf(e) === n)), m = p.length ? r ? `<div class="vn-preset-cards">${p.map((e) => this._buildPresetCardHtml(e, !0)).join("")}</div>` : p.map((e) => this._buildPresetListItemHtml(e, !1, !0)).join("") : "", h = !l.length && !p.length ? `<div class="vn-empty-hint">${game.i18n.localize("vn.folders.emptyFolder")}</div>` : "";
		return `<div class="vn-folder-bar"><div class="vn-folder-breadcrumb">${a.join("")}</div>${s}${c}</div>
            ${f}
            ${m}
            ${h}`;
	}
	itemsHTML(e) {
		if (!e.length) return "";
		e = this._sortPresets(e);
		let t = this.state.viewMode === "cards";
		return e.some((e) => A(e).length) ? this._sortSceneGroups(gt(e)).map(({ key: e, presets: n }) => {
			let r = U(e || game.i18n.localize("vn.dialog.noScene")), i = t ? `<div class="vn-preset-cards">${n.map((e) => this._buildPresetCardHtml(e, !0)).join("")}</div>` : `<div class="vn-preset-group-items">${n.map((e) => this._buildPresetListItemHtml(e, !0, !0)).join("")}</div>`;
			return `<div class="vn-preset-scene-group" data-group-key="${U(e)}">
                <div class="vn-preset-scene-hdr">
                    <i class="fas fa-map-pin"></i> ${r}
                    <span class="vn-badge">${n.length}</span>
                    <div class="vn-preset-group-actions">
                        <select class="vn-group-scope" hidden></select>
                        <button type="button" class="vn-btn vn-btn-xs vn-preset-group-regen" data-group-key="${U(e)}" title="${game.i18n.format("vn.dialog.regenGroupTitle", { label: r })}"><i class="fas fa-camera"></i></button>
                        <button type="button" class="vn-btn vn-btn-xs vn-btn-danger vn-preset-group-delete" data-group-key="${U(e)}" title="${game.i18n.format("vn.dialog.deleteGroupTitle", { label: r })}"><i class="fas fa-trash-can"></i></button>
                    </div>
                </div>
                ${i}
            </div>`;
		}).join("") : t ? `<div class="vn-preset-cards">${e.map((e) => this._buildPresetCardHtml(e, !0)).join("")}</div>` : e.map((e) => this._buildPresetListItemHtml(e, !1, !0)).join("");
	}
	_migrationBadgeHtml(e) {
		let t = Ke(e);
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
		let r = t ? "" : this._sceneTagHtml(e), i = W(e.createdAt || e.savedAt), a = e.updatedAt && e.updatedAt !== e.createdAt ? W(e.updatedAt) : null, o = a ? game.i18n.format("vn.dialog.presetCreatedUpdated", {
			created: i,
			updated: a
		}) : i ? game.i18n.format("vn.dialog.presetCreated", { date: i }) : "", { count: s, badgeHtml: c } = this._migrationBadgeHtml(e), l = e.version && s ? `<span class="vn-preset-version">v${e.version}</span>` : "", u = O.isSequence(e), d = u ? `<span class="vn-preset-seq-tag" title="${game.i18n.format("vn.sequence.badgeTitle", { count: e.steps?.length ?? 0 })}"><i class="fas fa-film"></i> ${game.i18n.localize("vn.sequence.tagLabel")} · ${e.steps?.length ?? 0}</span>` : "", f = W(e.updatedAt || e.createdAt || e.savedAt).split(" ")[0], p = f ? `<span class="vn-preset-dates" title="${U(o)}"><i class="fas fa-clock"></i>${f}</span>` : "", m = `<div class="vn-preset-meta">${d}${this._hintsHtml(e)}${r}${p}${l}${c}</div>`, h = this._presetTagsHtml(e), g = this._previewSrc(e), _ = g ? `<img src="${U(g)}" loading="lazy" decoding="async" alt="" draggable="false">` : "<i class=\"fas fa-film\"></i>";
		return `<div class="vn-preset-item${u ? " vn-preset-item--seq" : ""}" data-preset="${e.id}" data-preset-name="${U(e.name)}" data-scene-ids="${this._sceneIdsAttr(e)}" data-tags="${U((e.tags || []).join(","))}"${n ? " draggable=\"true\"" : ""}>
            <div class="vn-preset-thumb">${_}</div>
            <div class="vn-preset-info">
                <span class="vn-preset-name" title="${U(e.name)}">${U(e.name)}${this._searchPath(e)}</span>
                <div class="vn-preset-sub">${m}${h}</div>
            </div>
            <div class="vn-preset-actions">${this._presetActionButtons(e.id)}</div>
        </div>`;
	}
	_previewSrc(e) {
		return e.thumbnailData || (e.background && e.background !== "none" ? e.background : null);
	}
	_hintsHtml(e) {
		let t = (e) => game.i18n.localize(e), n = (e, t, n) => `<span class="vn-preset-hint ${e}" title="${U(n)}"><i class="fas ${t}"></i></span>`, r = String(e.visualEffect || "none").split(":")[0], i = String(e.particleEffect || "none").split(":")[0], a = [];
		return r !== "none" && Gn[r] && a.push(n("--visual", Kn[r] || "fa-wand-magic-sparkles", t(Gn[r]))), i !== "none" && qn[i] && a.push(n("--particle", Jn[i] || "fa-circle", t(qn[i]))), u(e).length && a.push(n("--music", "fa-music", t("vn.dialog.hintMusic"))), a.length ? `<span class="vn-preset-hints">${a.join("")}</span>` : "";
	}
	_sceneTagHtml(e) {
		let t = A(e);
		if (!t.length) return "";
		let n = t.length > 1 ? `<span class="vn-preset-scene-more">+${t.length - 1}</span>` : "";
		return `<span class="vn-preset-scene-tag" title="${U(t.join(", "))}"><i class="fas fa-map-pin"></i><span class="vn-preset-scene-name">${U(t[0])}</span>${n}</span>`;
	}
	_sceneIdsAttr(e) {
		return U(Ze(e).map((e) => e.id).filter(Boolean).join(","));
	}
	_presetTagsHtml(e) {
		return e.tags?.length ? `<div class="vn-preset-tags">${e.tags.map((e) => `<span class="vn-tag-chip" data-tag="${U(e)}" title="${U(e)}"><span>${U(e)}</span></span>`).join("")}</div>` : "";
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
		let n = this._previewSrc(e), r = n ? `<img class="vn-preset-card-img" src="${U(n)}" loading="lazy" decoding="async" alt="" draggable="false">` : "<div class=\"vn-preset-card-placeholder\"><i class=\"fas fa-film\"></i></div>", i = Wn([
			...e.leftIds || [],
			...e.centerIds || [],
			...e.rightIds || []
		], e.portraitImages || {}, e.portraitNames || {}), { count: a, iconHtml: o } = this._migrationBadgeHtml(e), s = a ? `<div class="vn-preset-card-ver --migration">${o}${e.version ? `v${e.version}` : ""}</div>` : "", c = this._presetTagsHtml(e), l = this._hintsHtml(e), u = this.state.groupMode === "folders" ? this._sceneTagHtml(e) : "", d = O.isSequence(e), f = d ? `<div class="vn-preset-card-seq" title="${game.i18n.format("vn.sequence.badgeTitle", { count: e.steps?.length ?? 0 })}"><i class="fas fa-film"></i> ${e.steps?.length ?? 0}</div>` : "";
		return `<div class="vn-preset-card${d ? " vn-preset-card--seq" : ""}" data-preset="${e.id}" data-preset-name="${U(e.name)}" data-scene-ids="${this._sceneIdsAttr(e)}" data-tags="${U((e.tags || []).join(","))}"${t ? " draggable=\"true\"" : ""}>
            <div class="vn-preset-card-poster">
                ${r}
                ${i}
                ${f}
                ${s}
                <div class="vn-preset-card-footer">
                    <div class="vn-preset-card-name" title="${U(e.name)}">${U(e.name)}${this._searchPath(e)}</div>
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
		let t = this.state.searchQuery.toLowerCase(), n = this.state.sceneFilter, r = !!e.querySelector(".vn-only-sequences.active"), i = [...this.state.tagFilters], a = e.querySelector(".vn-preset-scene-filter")?.dataset.sceneId || null, o = !1, s = /* @__PURE__ */ new Set();
		e.querySelectorAll(".vn-preset-item, .vn-preset-card").forEach((e) => {
			let c = (e.dataset.presetName || "").toLowerCase(), l = (e.dataset.tags || "").split(",").filter(Boolean), u = !t || c.includes(t) || l.some((e) => e.toLowerCase().includes(t)), d = !n || (e.dataset.sceneIds || "").split(",").includes(a), f = !i.length || (this.state.tagMatch === "all" ? i.every((e) => l.includes(e)) : i.some((e) => l.includes(e))), p = u && d && f && (!r || e.matches(".vn-preset-item--seq") || !!e.querySelector(".vn-preset-card-seq"));
			e.style.display = p ? "" : "none", p && (o = !0, s.add(e.dataset.preset));
		}), e.querySelectorAll(".vn-preset-scene-group").forEach((e) => {
			let t = [...e.querySelectorAll(".vn-preset-item, .vn-preset-card")].some((e) => e.style.display !== "none"), n = e.querySelector(".vn-group-scope"), r = [...e.querySelectorAll(".vn-preset-item, .vn-preset-card")], i = r.filter((e) => e.style.display !== "none").length;
			n.hidden = i === r.length, n.replaceChildren(new Option(game.i18n.localize("vn.dialog.matches") + " (" + i + ")", "matches"), new Option(game.i18n.localize("vn.dialog.whole") + " (" + r.length + ")", "all")), e.style.display = t ? "" : "none";
		});
		let c = e.querySelector(".vn-preset-count");
		c && (c.textContent = (t || n || i.length || r ? s.size + " / " : "") + c.dataset.total), this.fitTags(e);
		let l = e.querySelector(".vn-preset-list");
		if (!l) return;
		let u = l.querySelector(".vn-filter-empty-hint");
		!o && l.querySelector(".vn-preset-item, .vn-preset-card") ? (u || (u = document.createElement("div"), u.className = "vn-empty-hint vn-filter-empty-hint", l.appendChild(u)), u.textContent = n ? game.i18n.localize("vn.dialog.noPresetsForScene") : game.i18n.localize("vn.dialog.nothingFound")) : u?.remove();
	}
	_presetActionButtons(e) {
		let t = game.i18n.localize("vn.dialog.presetActionLaunch"), n = game.i18n.localize("vn.dialog.presetActionDelete");
		return `<button type="button" class="vn-btn vn-btn-accent vn-preset-action vn-preset-launch" data-action="launch" data-preset="${e}" title="${t}" aria-label="${t}"><i class="fas fa-play"></i><span class="vn-preset-launch-label">${game.i18n.localize("vn.dialog.presetLaunchShort")}</span></button><button type="button" class="vn-btn vn-btn-xs vn-btn-danger vn-preset-action vn-preset-delete" data-action="delete" data-preset="${e}" title="${n}" aria-label="${n}"><i class="fas fa-trash"></i></button>`;
	}
}, Xn = class e {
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
		if (!t || !await this._confirm(game.i18n.localize("vn.dialog.deleteTagGlobalTitle"), `<p>${game.i18n.format("vn.dialog.deleteTagGlobalConfirm", { tag: E(t) })}</p>`, game.i18n.localize("vn.dialog.btnDelete"), "fas fa-trash")) return;
		let n = await O.getAll();
		for (let e of Object.values(n).filter((e) => (e.tags || []).includes(t))) await O.setTags(e.id, (e.tags || []).filter((e) => e !== t));
		this.filters.delete(t), this._onRefresh(e);
	}
	_renderTagPicker(t) {
		let n = t.querySelector(".vn-tag-picker");
		if (!n) return;
		let r = (n.querySelector(".vn-tag-picker-input")?.value || "").trim().toLowerCase(), i = [...this._tagCounts.keys()].sort((e, t) => e.localeCompare(t, void 0, { sensitivity: "base" })), a = r ? i.filter((e) => e.toLowerCase().includes(r)) : i, o = a.slice(0, e.MAX_ROWS), s = n.querySelector(".vn-tag-picker-list"), c = s.scrollTop, l = E(game.i18n.localize("vn.dialog.tagDeleteEverywhere"));
		s.innerHTML = o.length ? o.map((e) => {
			let t = this.filters.has(e);
			return `<label class="vn-tag-picker-row${t ? " is-on" : ""}" data-tag="${E(e)}">
                    <input type="checkbox"${t ? " checked" : ""}>
                    <span class="vn-tag-picker-name" title="${E(e)}">${E(e)}</span>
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
		if (this._tagCounts = this._countListTags(e), !this._tagCounts.size) {
			this.close(e), t.querySelector(".vn-tag-bar-active").innerHTML = "", t.hidden = !0, this.filters.clear();
			return;
		}
		t.hidden = !1;
		for (let e of [...this.filters]) this._tagCounts.has(e) || this.filters.delete(e);
		let n = this.filters.size, r = t.querySelector(".vn-tag-picker-count");
		r.hidden = !n, r.textContent = String(n), t.querySelector(".vn-tag-bar-clear").hidden = !n, t.querySelector(".vn-tag-bar-picked").hidden = !n, t.querySelector(".vn-tag-bar-active").innerHTML = [...this.filters].map((e) => `<span class="vn-tag-chip vn-tag-chip--rm" data-tag="${E(e)}" title="${E(e)}"><span>${E(e)}</span><button type="button" class="vn-tag-rm-btn">×</button></span>`).join(""), t.querySelector(".vn-tag-picker").hidden ? t.querySelectorAll(".vn-tag-match-btn").forEach((e) => e.classList.toggle("active", e.dataset.match === this.match)) : this._renderTagPicker(e);
	}
}, G = (e) => game.i18n.localize(`vn.captionStyle.${e}`);
function Zn(e = {}, t = null, n = "") {
	let r = Mt(e), i = t !== null, a = Ve(t, r), o = (e, t, n) => `<option value="${e}"${e === n ? " selected" : ""}>${E(t)}</option>`, s = (e) => i ? o("", G("inherit"), e) : "", c = r.font ?? (i ? "" : "default"), l = r.box ?? (i ? "" : "dark"), u = r.position ?? (i ? "" : "bottom"), d = r.color != null && r.color !== "auto";
	return `<details class="vn-caption-editor" data-caption-scope="${i ? "step" : "sequence"}"${i ? "" : " open"}>
        <summary>${G("title")}</summary>
        <div class="vn-caption-editor-fields">
            <label class="vn-seqed-field">
                <span>${G("box")}</span>
                <select data-caption-key="box">${s(l)}${Ne.map((e) => o(e, G(`boxes.${e}`), l)).join("")}</select>
            </label>
            <label class="vn-seqed-field">
                <span>${G("font")}</span>
                <select data-caption-key="font">${s(c)}${o("default", G("defaultFont"), c)}${Object.entries(ft).map(([e, t]) => o(e, t.label, c)).join("")}</select>
            </label>
            <label class="vn-seqed-field vn-caption-editor-position">
                <span>${G("position")}</span>
                <select data-caption-key="position">${s(u)}${Tt.map((e) => o(e, G(`positions.${e}`), u)).join("")}</select>
            </label>
            <div class="vn-caption-editor-color">
                <label class="vn-seqed-check"><input type="checkbox" data-caption-key="customColor"${d ? " checked" : ""}> ${G("customColor")}</label>
                <input type="color" data-caption-key="color" value="${rt(a)}" aria-label="${G("color")}"${d ? "" : " disabled"}>
            </div>
            <p class="vn-seqed-hint">${G(i ? "stepHint" : "presetHint")}</p>
            <div class="vn-caption-text vn-caption-preview">${E(n || G("preview"))}</div>
        </div>
    </details>`;
}
function Qn(e, t) {
	for (let n of e.querySelectorAll("[data-caption-scope]")) {
		let e = n.closest(".vn-seqed-step")?.dataset.stepId, r = e ? t.steps?.find((t) => t.id === e) : null, i = r ? Ve(t.captionStyle, r.captionStyle) : Ve(t.captionStyle), a = n.querySelector(".vn-caption-preview");
		Re(a, i), a.textContent = r?.caption || G("preview");
		let o = n.querySelector("[data-caption-key=\"color\"]");
		o.value = rt(i), o.disabled = !n.querySelector("[data-caption-key=\"customColor\"]").checked;
	}
}
function $n(e) {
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
var K = (e) => game.i18n.localize(e), q = (e, t) => game.i18n.format(e, t), er = (e) => [
	...e.leftIds ?? [],
	...e.centerIds ?? [],
	...e.rightIds ?? []
], tr = class {
	constructor({ getHooks: e, refresh: t, renderPanel: n, statesHtml: r, confirm: i }) {
		this._getHooks = e, this._refresh = t, this._renderPanel = n, this._statesHtml = r, this._confirm = i, this._loadedStepId = null, this._dropIndex = null, this._openSettings = /* @__PURE__ */ new Set();
	}
	get _hooks() {
		return this._getHooks() ?? {};
	}
	optionsHtml(e) {
		let t = (e, t, n) => e.map((e) => `<option value="${e}"${e === t ? " selected" : ""}>${K(n + e)}</option>`).join("");
		return `<hr class="vn-panel-section-divider">
            <div class="vn-panel-section">
                <label class="vn-panel-label">${K("vn.sequence.optionsLabel")}</label>
                <div class="vn-seqed-options">
                    <label class="vn-seqed-field vn-seqed-field--wide">
                        <span title="${K("vn.sequence.transition")}">${K("vn.sequence.transition")}</span>
                        <select data-seqopt="transition">${t(k.TRANSITION_TYPES, e.transition || "dissolve", "vn.sequence.transitions.")}</select>
                    </label>
                    <label class="vn-seqed-field">
                        <span title="${K("vn.sequence.speedLabel")}">${K("vn.sequence.speedLabel")}</span>
                        <select data-seqopt="transitionSpeed">${t(Object.keys(k.SPEEDS), e.transitionSpeed || "normal", "vn.sequence.speeds.")}</select>
                    </label>
                    <label class="vn-seqed-check vn-seqed-check--row" title="${K("vn.sequence.preloadHint")}">
                        <input type="checkbox" data-seqopt="preload"${e.preload === !1 ? "" : " checked"}> <span>${K("vn.sequence.preload")}</span>
                    </label>
                </div>
            </div>
            ${Zn(e.captionStyle)}`;
	}
	stepsHtml(e) {
		let t = e.steps ?? [], n = !!this._hooks.getLiveState?.();
		return `<div class="vn-panel-section vn-seqed">
                <label class="vn-panel-label">${K("vn.sequence.stepsLabel")} <span class="vn-badge">${t.length}</span></label>
                <div class="vn-seqed-add">
                    <button type="button" class="vn-btn vn-btn-sm" data-seqed="choose"><i class="fas fa-bookmark"></i> ${K("vn.sequence.fromPreset")}</button>
                    <button type="button" class="vn-btn vn-btn-sm vn-btn-accent" data-seqed="add-form" title="${K("vn.sequence.addFromFormTitle")}"><i class="fas fa-plus"></i> ${K("vn.sequence.addFromForm")}</button>
                    <button type="button" class="vn-btn vn-btn-sm" data-seqed="add-live" title="${K(n ? "vn.sequence.addLiveTitle" : "vn.sequence.noLiveScene")}"${n ? "" : " disabled"}><i class="fas fa-plus"></i> ${K("vn.sequence.addLive")}</button>
                </div>
                <select class="vn-seqed-source" hidden aria-label="${K("vn.sequence.chooseSource")}"></select>
                <div class="vn-seqed-steps">
                    ${t.map((n, r) => this._stepHtml(n, r, ve(t, r), e.captionStyle ?? {}, t)).join("")}
                    <div class="vn-seqed-drop-hint"><i class="fas fa-arrow-down-long"></i> ${K("vn.sequence.dropHint")}</div>
                </div>
            </div>`;
	}
	_titleOf(e, t) {
		return (e.title || "").trim() || this._autoTitleOf(e, t);
	}
	_autoTitleOf(e, t) {
		let n = (e.caption || "").trim();
		if (n) return n.split("\n")[0];
		let r = er(e).map((t) => e.portraitNames?.[t]).filter(Boolean);
		return r.length ? r.join(", ") : q("vn.sequence.stepTitle", { n: t + 1 });
	}
	_metaHtml(e) {
		let t = er(e).length, n = [];
		return t && n.push(`<span title="${K("vn.sequence.metaCharacters")}"><i class="fas fa-users"></i> ${t}</span>`), u(e).length && n.push(`<span title="${K("vn.sequence.metaMusic")}"><i class="fas fa-music"></i></span>`), (e.caption || "").trim() && n.push(`<span title="${K("vn.sequence.metaCaption")}"><i class="fas fa-closed-captioning"></i></span>`), Number(e.autoAdvance) > 0 && n.push(`<span title="${K("vn.sequence.metaAutoAdvance")}"><i class="fas fa-clock"></i> ${Number(e.autoAdvance)}${K("vn.sequence.secShort")}</span>`), n.join("");
	}
	_stepHtml(e, t, n = e, r = {}, i = []) {
		let a = e.thumbnailData || (e.background && e.background !== "none" ? e.background : null), o = a ? `<img src="${E(a)}" alt="" loading="lazy" decoding="async" draggable="false">` : "<div class=\"vn-seqed-thumb-empty\"><i class=\"fas fa-image\"></i></div>", s = Wn(er(n), n.portraitImages ?? {}, n.portraitNames ?? {}, 3), c = (e, t, n, r = "") => `<button type="button" class="vn-btn vn-btn-xs ${r}" data-step-action="${e}" title="${K(n)}" aria-label="${K(n)}"><i class="fas ${t}"></i></button>`, l = (e, t, n, r = "") => `<button type="button" class="vn-menu-item ${r}" data-step-action="${e}"><i class="fas ${t}"></i> ${K(n)}</button>`, u = this._openSettings.has(e.id);
		return `<div class="vn-seqed-step${e.id === this._loadedStepId ? " --loaded" : ""}" data-step-id="${e.id}">
            <div class="vn-seqed-step-main" draggable="true">
                <span class="vn-seqed-step-n">${t + 1}</span>
                <div class="vn-seqed-thumb">${o}${s}</div>
                <div class="vn-seqed-step-info">
                    <div class="vn-seqed-step-title">${E(this._titleOf(n, t))}</div>
                    <div class="vn-seqed-step-meta">${this._metaHtml(n)}</div>
                </div>
                <div class="vn-seqed-step-actions">
                    ${c("play", "fa-play", "vn.sequence.stepPlay", "vn-btn-accent")}
                    ${c("load", "fa-pen-to-square", "vn.sequence.stepLoad")}
                    ${c("settings", "fa-sliders", "vn.sequence.stepSettings")}
                    <details class="vn-menu vn-seqed-menu">
                        <summary class="vn-btn vn-btn-xs" title="${K("vn.sequence.stepMore")}" aria-label="${K("vn.sequence.stepMore")}"><i class="fas fa-ellipsis"></i></summary>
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
            <div class="vn-seqed-settings"${u ? "" : " hidden"}>${this._settingsHtml(e, t, n, r, i)}</div>
        </div>`;
	}
	_settingsHtml(e, t, n = e, r = {}, i = []) {
		let a = t;
		for (; a > 0 && i[a].inheritActors && !Ft(i[a]);) a--;
		let o = t;
		for (; o > 0 && i[o].musicTracks == null && !i[o].musicUuid;) o--;
		let s = u(e).length > 0, c = e.musicTracks?.length === 0, l = o < t && u(i[o]).some((e) => e.loop), d = ["", ...k.TRANSITION_TYPES].map((t) => `<option value="${t}"${t === (e.transition || "") ? " selected" : ""}>${K(t ? `vn.sequence.transitions.${t}` : "vn.sequence.transitionDefault")}</option>`).join("");
		return `<span class="vn-seqed-status" role="status">${K("vn.sequence.autosave")}</span>
            <label class="vn-seqed-field">
                <span>${K("vn.sequence.stepName")}</span>
                <input type="text" maxlength="80" data-field="title" value="${E(e.title || "")}" placeholder="${E(this._autoTitleOf(n, t))}" title="${K("vn.sequence.stepNameHint")}">
            </label>
            <label class="vn-seqed-field">
                <span>${K("vn.sequence.caption")}</span>
                <textarea rows="2" maxlength="500" data-field="caption" placeholder="${K("vn.sequence.captionPlaceholder")}">${E(e.caption || "")}</textarea>
            </label>
            ${Zn(e.captionStyle, r, e.caption ?? void 0)}
            <div class="vn-seqed-field-row">
                <label class="vn-seqed-field">
                    <span>${K("vn.sequence.autoAdvance")}</span>
                    <input type="number" min="0" max="3600" step="1" data-field="autoAdvance" value="${Number(e.autoAdvance) || 0}" title="${K("vn.sequence.autoAdvanceHint")}">
                </label>
                <label class="vn-seqed-field">
                    <span>${K("vn.sequence.transitionIn")}</span>
                    <select data-field="transition" title="${K("vn.sequence.transitionInHint")}">${d}</select>
                </label>
            </div>
            ${t > 0 ? Ft(e) ? `<p class="vn-seqed-hint">${K("vn.sequence.ownCast")}</p>` : `<label class="vn-seqed-check" title="${K("vn.sequence.inheritActorsHint")}">
                <input type="checkbox" data-field="inheritActors"${e.inheritActors ? " checked" : ""}> ${a < t ? q("vn.sequence.inheritedCast", { n: a + 1 }) : K("vn.sequence.inheritActors")}
            </label>` : ""}
            <label class="vn-seqed-field">
                <span>${K("vn.sequence.musicMode")}</span>
                <select data-field="musicMode">
                    <option value="inherit"${!s && !c ? " selected" : ""}>${l ? q("vn.sequence.inheritedMusic", { n: o + 1 }) : K("vn.sequence.continueMusic")}</option>
                    <option value="mute"${c ? " selected" : ""}>${K("vn.sequence.silence")}</option>
                    <option value="form"${s ? " selected" : ""}>${K(s ? "vn.sequence.metaMusic" : "vn.sequence.ownMusic")}</option>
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
			t && (t.textContent = K("vn.sequence.autosave"));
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
		let t = await O.load(e.dataset.presetId);
		return O.isSequence(t) ? t : null;
	}
	async _save(e, t, n, r) {
		let i = await O.setSteps(t.id, n, t.steps);
		if (!i) ui.notifications.warn(K("vn.sequence.conflict"));
		else {
			let e = r?.closest(".vn-seqed-settings")?.querySelector(".vn-seqed-status");
			e && (e.textContent = K("vn.sequence.saved"));
		}
		return i;
	}
	async _commit(e, t, n, r, i) {
		let a = () => t.querySelector(".vn-panel-body"), o = a()?.scrollTop ?? 0, s = await this._save(t, n, r);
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
		let a = r[i], o = this._hooks.gatherState(e).toPayload(), s = Object.fromEntries(D.POSITIONS.map((e) => {
			let t = a.speakers?.[e] ?? null;
			return [e, t && o[`${e}Ids`].includes(t) ? t : null];
		})), c = await O.makeStep({
			...o,
			speakers: s,
			caption: a.caption,
			captionStyle: a.captionStyle ?? {},
			autoAdvance: a.autoAdvance,
			transition: a.transition,
			inheritActors: a.inheritActors,
			title: a.title,
			states: a.states,
			defaultStateId: a.defaultStateId,
			baseStateName: a.baseStateName,
			thumbnailData: o.background === a.background ? a.thumbnailData : void 0
		});
		return c.id = a.id, y(r, i, c), !c.musicTracks?.length && a.musicTracks?.length !== 0 && (c.musicTracks = null), r[i] = c, this._loadedStepId = c.id, this._commit(e, t, n, r);
	}
	async saveFormToStep(e, t) {
		let n = await O.load(t?.presetId);
		if (!O.isSequence(n)) return ui.notifications.warn(K("vn.sequence.editLost")), !1;
		let r = [...n.steps ?? []], i = r.findIndex((e) => e.id === t.stepId), a = e.querySelector(".vn-preset-detail-panel");
		if (i < 0 || !a) return ui.notifications.warn(K("vn.sequence.editLost")), !1;
		if (t?.stateId) {
			let a = r[i].states?.find((e) => e.id === t.stateId);
			if (!a) return ui.notifications.warn(K("vn.sequence.editLost")), !1;
			let o = this._hooks.gatherState(e).toPayload(), s = await O.makeState({
				...o,
				thumbnailData: o.background === a.background ? a.thumbnailData : void 0
			}, a.name);
			s.id = a.id;
			let c = await O.saveSceneState(n.id, r[i].id ?? null, s);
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
				let e = t.querySelector(".vn-seqed-source"), n = (await O.getSorted()).filter((e) => !O.isSequence(e));
				e.replaceChildren(new Option(K("vn.sequence.chooseSource"), ""), ...n.map((e) => new Option(e.name, e.id))), e.hidden = !e.hidden, e.hidden || e.focus();
				return;
			}
			if (i.dataset.seqed === "add-form") e = this._hooks.gatherState(n).toPayload();
			else {
				let t = this._hooks.getLiveState?.();
				if (!t) {
					ui.notifications.warn(K("vn.sequence.noLiveScene"));
					return;
				}
				e = t.toPayload();
			}
			let r = await O.makeStep(e);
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
					step: ve(s, l),
					stepId: u.id,
					index: l
				}), this._renderPanel(n, o);
				break;
			case "save":
				if (!await this._confirm(K("vn.sequence.overwriteTitle"), `<p>${q("vn.sequence.overwriteConfirm", { n: l + 1 })}</p>`, K("vn.dialog.btnUpdate"), "fas fa-floppy-disk") || !await this._writeFormToStep(n, t, o, s, l)) return;
				ui.notifications.info(q("vn.sequence.stepUpdated", { n: l + 1 }));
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
				if (!await this._confirm(K("vn.sequence.deleteTitle"), `<p>${q("vn.sequence.deleteConfirm", { n: l + 1 })}</p>`, K("vn.dialog.btnDelete"), "fas fa-trash")) return;
				s.splice(l, 1), this._openSettings.delete(u.id), this._loadedStepId === u.id && (this._loadedStepId = null), await this._commit(n, t, o, s);
		}
	}
	async _onChange(e, t, n) {
		let r = e.target;
		if (r.matches(".vn-seqed-source")) {
			let e = await this._load(t), i = await O.load(r.value);
			if (!e || !i || O.isSequence(i)) return;
			let a = await O.makeStep(i);
			return this._commit(n, t, e, [...e.steps, a], a.id);
		}
		let i = r.closest?.("[data-caption-key]");
		if (i) {
			let e = i.closest("[data-caption-scope]"), n = $n(e), r = await this._load(t);
			if (!r) return;
			let a;
			if (e.dataset.captionScope === "sequence") a = await O.setSequenceOptions(r.id, { captionStyle: n });
			else {
				let o = e.closest(".vn-seqed-step").dataset.stepId, s = r.steps.map((e) => e.id === o ? {
					...e,
					captionStyle: n
				} : e);
				a = await this._save(t, r, s, i);
			}
			a && (this._hooks.onSequenceChanged?.(a), Qn(t, a));
			return;
		}
		let a = r.closest?.("[data-seqopt]");
		if (a) {
			let e = a.type === "checkbox" ? a.checked : a.value, n = await O.setSequenceOptions(t.dataset.presetId, { [a.dataset.seqopt]: e });
			n && this._hooks.onSequenceChanged?.(n);
			return;
		}
		let o = r.closest?.("[data-field]"), s = o?.closest(".vn-seqed-step");
		if (!o || !s) return;
		let c = await this._load(t);
		if (!c) return;
		let l = [...c.steps ?? []], d = l.findIndex((e) => e.id === s.dataset.stepId);
		if (d < 0) return;
		let f = { ...l[d] };
		switch (o.dataset.field) {
			case "title": {
				let e = o.value.replace(/\s+/g, " ").trim().slice(0, 80);
				e ? f.title = e : delete f.title, o.value = e;
				break;
			}
			case "caption":
				f.caption = o.value.replace(/\r/g, "").trim().slice(0, 500);
				break;
			case "autoAdvance":
				f.autoAdvance = Math.min(Math.max(Math.round(Number(o.value) || 0), 0), 3600), o.value = String(f.autoAdvance);
				break;
			case "transition":
				o.value && k.TRANSITION_TYPES.includes(o.value) ? f.transition = o.value : delete f.transition;
				break;
			case "musicMode": {
				let e = o.value === "form" ? u(this._hooks.gatherState(n)) : [];
				if (o.value === "form" && !e.length) {
					o.value = f.musicTracks?.length === 0 ? "mute" : "inherit", ui.notifications.warn(K("vn.sequence.noTracks"));
					return;
				}
				return f.musicUuid = null, f.musicTracks = o.value === "inherit" ? null : e, l[d] = f, this._commit(n, t, c, l);
			}
			case "inheritActors":
				o.checked ? f.inheritActors = !0 : delete f.inheritActors, l[d] = f, await this._commit(n, t, c, l);
				return;
			default: return;
		}
		l[d] = f;
		let p = await this._save(t, c, l, o);
		if (!p) return;
		this._hooks.onSequenceChanged?.(p);
		let m = ve(p.steps, d);
		s.querySelector(".vn-seqed-step-title").textContent = this._titleOf(m, d), s.querySelector(".vn-seqed-step-meta").innerHTML = this._metaHtml(m), Qn(t, p);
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
			let e = await O.load(i.slice(7));
			if (!e) return;
			if (O.isSequence(e)) {
				ui.notifications.warn(K("vn.sequence.nestedWarn"));
				return;
			}
			o.splice(s, 0, await O.makeStep(e));
		} else if (i.startsWith("step:")) {
			let e = o.findIndex((e) => e.id === i.slice(5));
			if (e < 0) return;
			let [t] = o.splice(e, 1);
			if (e < s && s--, e === s) return;
			o.splice(s, 0, t);
		} else return;
		await this._commit(n, t, a, o, o[s]?.id);
	}
}, J = (e) => game.i18n.localize(e), nr = class {
	constructor(e) {
		this._getHooks = e.getHooks, this._refresh = e.refresh, this._confirm = e.confirm;
	}
	get _hooks() {
		return this._getHooks() ?? {};
	}
	html(e, t = null) {
		let n = (e, t, n, r, i = "") => `<button type="button" class="vn-btn vn-btn-xs ${i}" data-scene-state-action="${e}" data-state-id="${E(t)}" title="${J(r)}" aria-label="${J(r)}"><i class="fas ${n}"></i></button>`, r = (r, i, a) => `<div class="vn-state-edit-row" data-state-row="${E(r)}">
            <input type="radio" name="vn-state-default-${E(t ?? e.id ?? "preset")}" data-state-default="${E(r)}" title="${J("vn.sceneStates.defaultTitle")}"${(e.defaultStateId ?? null) === (r || null) ? " checked" : ""}>
            <input type="text" maxlength="80" data-state-name="${E(r)}" value="${E(i)}" aria-label="${J("vn.sceneStates.nameTitle")}">
            ${n("play", r, "fa-play", "vn.sceneStates.play")}
            ${n("load", r, "fa-pen-to-square", "vn.sceneStates.edit")}
            ${a ? n("delete", r, "fa-trash", "vn.sceneStates.delete", "vn-btn-danger") : ""}
        </div>`;
		return `<div class="vn-state-editor" data-state-step-id="${E(t ?? "")}">
            <div class="vn-state-editor-head"><span>${J("vn.sceneStates.title")}</span><span class="vn-badge">${e.states?.length ?? 0}</span></div>
            <div class="vn-state-edit-list">${r("", e.baseStateName?.trim() || J("vn.sceneStates.base"), !1)}${(e.states ?? []).map((e) => r(e.id, e.name, !0)).join("")}</div>
            <button type="button" class="vn-btn vn-btn-sm" data-scene-state-action="add"><i class="fas fa-plus"></i> ${J("vn.sceneStates.add")}</button>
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
		let n = t.querySelector(".vn-preset-detail-panel"), r = await O.load(n.dataset.presetId);
		if (!r) return null;
		let i = e.closest(".vn-state-editor").dataset.stateStepId || null, a = i ? r.steps?.findIndex((e) => e.id === i) ?? -1 : -1;
		return i && (a < 0 || !O.isSequence(r)) ? null : {
			preset: r,
			stepId: i,
			index: a,
			source: i ? ve(r.steps, a) : r
		};
	}
	async _finishSave(e, t, n) {
		return n ? (t && this._hooks.onSequenceChanged?.(n), this._hooks.onChanged?.(e), await this._refresh(e), n) : (ui.notifications.warn(J("vn.sequence.conflict")), null);
	}
	async _save(e, t, n, r, i, a = r.defaultStateId) {
		let o = await O.setSceneStates(t.id, n, i ?? [], a);
		return this._finishSave(e, n, o);
	}
	async _action(e, t) {
		let n = await this._context(e, t);
		if (!n) return;
		let { preset: r, stepId: i, index: a, source: o } = n, s = e.dataset.stateId || null, c = e.dataset.sceneStateAction;
		if (c === "add") {
			let e = this._hooks.gatherState(t).toPayload(), n = await O.makeState(e, game.i18n.format("vn.sceneStates.newName", { n: (o.states?.length ?? 0) + 1 }));
			await this._save(t, r, i, o, [...o.states ?? [], n]);
		} else if (c === "play") await this._hooks.launchScene(r, i ? a : null, !1, s);
		else if (c === "load") {
			if (!await this._hooks.canLoadStep?.()) return;
			let e = Lt(o, s);
			i ? this._hooks.beginStepEdit(t, {
				preset: r,
				step: e,
				stepId: i,
				index: a,
				stateId: s
			}) : this._hooks.beginPresetEdit(t, r, s);
		} else if (c === "delete" && s) {
			let e = o.states?.find((e) => e.id === s);
			if (!e || !await this._confirm(J("vn.sceneStates.deleteTitle"), `<p>${game.i18n.format("vn.sceneStates.deleteConfirm", { name: E(e.name) })}</p>`, J("vn.dialog.btnDelete"), "fas fa-trash")) return;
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
		let c = await O.renameSceneState(r.id, i, o, s);
		await this._finishSave(t, i, c);
	}
}, rr = class {
	constructor({ getHooks: e, refresh: t, onAction: n, confirm: r }) {
		this.selectedPresetId = null, this._getHooks = e, this._refresh = t, this._onAction = n, this.statesEditor = new nr({
			getHooks: e,
			refresh: t,
			confirm: r
		}), this.sequenceEditor = new tr({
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
		e.querySelectorAll(".vn-preset-item, .vn-preset-card").forEach((e) => {
			e.classList.toggle("vn-preset-selected", e.dataset.preset === t);
		});
	}
	async select(e, t) {
		this.selectedPresetId = t, this._markSelectedItem(e, t);
		let n = await O.load(t);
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
		let o = [...t.tags || []], s = this._getAllExistingTags(e).filter((e) => !o.includes(e)), c = W(t.createdAt || t.savedAt), l = t.updatedAt && t.updatedAt !== t.createdAt ? W(t.updatedAt) : null, u = o.map((e, t) => `<span class="vn-tag-chip vn-tag-chip--rm" data-tag="${E(e)}"><span>${E(e)}</span><button type="button" class="vn-tag-rm-btn" data-index="${t}">×</button></span>`).join(""), d = s.map((e) => `<button type="button" class="vn-panel-tag-suggest" data-tag="${E(e)}">${E(e)}</button>`).join(""), f = Ze(t), p = f.map((e, t) => `<span class="vn-scene-chip" title="${E(e.name || e.id)}"><i class="fas fa-map-pin"></i><span>${E(e.name || e.id)}</span><button type="button" class="vn-scene-rm-btn" data-index="${t}">×</button></span>`).join(""), m = O.isSequence(t), h = (e, n, r, i = "") => `<button type="button" class="vn-btn vn-btn-sm ${i} vn-panel-action" data-action="${e}" data-preset="${t.id}"><i class="fas ${n}"></i> ${game.i18n.localize(r)}</button>`, g = t.steps?.[0] ?? t, v = _(g), y = Object.keys(v).filter((e) => JSON.stringify(g[e]) !== JSON.stringify(v[e])), b = (y.length ? `<details class="vn-override-info"><summary>${game.i18n.localize("vn.dialog.overridden")}</summary>
            ${y.map((e) => `<div><b>${E(e)}</b> ${E(JSON.stringify(g[e]) ?? "—")} → ${E(JSON.stringify(v[e]) ?? "—")}</div>`).join("")}</details>` : "") + h("launch", "fa-play", "vn.dialog.presetActionLaunch", "vn-btn-accent vn-panel-action--launch"), x = m ? "" : b + h("preview", "fa-eye-slash", "vn.sequence.preview") + h("edit", "fa-pen-to-square", "vn.dialog.presetActionEdit") + h("load", "fa-upload", "vn.dialog.presetActionLoad") + h("update", "fa-arrows-rotate", "vn.dialog.presetActionUpdate"), S = m ? this.sequenceEditor.optionsHtml(t) : "", ee = m ? this.sequenceEditor.stepsHtml(t) : "", te = `
                <div class="vn-panel-section">
                    <label class="vn-panel-label">${game.i18n.localize("vn.dialog.panelLabelName")}</label>
                    <input type="text" class="vn-panel-name-input" value="${E(t.name)}" autocomplete="off" spellcheck="false">
                </div>`, ne = `
                <div class="vn-panel-section">
                    <div class="vn-panel-actions${m ? " vn-panel-actions--compact" : ""}">
                        ${x}
                        <button type="button" class="vn-btn vn-btn-sm vn-panel-action" data-action="regen" data-preset="${t.id}"><i class="fas fa-camera"></i> ${game.i18n.localize("vn.dialog.presetActionRegen")}</button>
                        <button type="button" class="vn-btn vn-btn-sm vn-panel-action" data-action="macro" data-preset="${t.id}"><i class="fas fa-code"></i> ${game.i18n.localize("vn.dialog.presetActionMacro")}</button>
                        <button type="button" class="vn-btn vn-btn-sm vn-panel-action" data-action="duplicate" data-preset="${t.id}" title="${E(game.i18n.localize("vn.dialog.presetActionDuplicateTitle"))}"><i class="fas fa-clone"></i> ${game.i18n.localize("vn.dialog.presetActionDuplicate")}</button>
                        <button type="button" class="vn-btn vn-btn-sm vn-btn-danger vn-panel-action vn-panel-action--delete" data-action="delete" data-preset="${t.id}"><i class="fas fa-trash"></i> ${game.i18n.localize("vn.dialog.presetActionDelete")}</button>
                    </div>
                </div>`, C = `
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
                </div>`, w = i?.querySelector(".vn-seqed-defaults")?.open, re = m ? `<div class="vn-panel-body">
                ${te}
                ${t.steps?.length ? `<div class="vn-panel-actions vn-seqed-launch">${b}${h("preview", "fa-eye-slash", "vn.sequence.preview")}</div>` : ""}
                <details class="vn-seqed-defaults"${w ? " open" : ""}>
                    <summary><i class="fas fa-sliders"></i> ${game.i18n.localize("vn.sequence.stepOptions")}</summary>
                    ${S}
                </details>
                ${ee}${ne}${C}</div>` : `<div class="vn-panel-body">${te}<div class="vn-panel-section">${this.statesEditor.html(t)}</div>${ne}${C}</div>`;
		if (n.innerHTML = `
            <div class="vn-panel-header--preset-detail">
                <span class="vn-panel-title"><i class="fas ${m ? "fa-film" : "fa-pen-to-square"}"></i> ${E(t.name)}</span>
                <button type="button" class="vn-btn vn-btn-xs vn-panel-close-btn" title="${game.i18n.localize("vn.dialog.btnClose")}" aria-label="${game.i18n.localize("vn.dialog.btnClose")}"><i class="fas fa-times vn-panel-close-icon"></i><i class="fas fa-arrow-left vn-panel-back-icon"></i><span class="vn-panel-back-label">${game.i18n.localize("vn.dialog.panelBack")}</span></button>
            </div>
            ${re}`, m && Qn(n, t), a) {
			let e = n.querySelector(".vn-panel-body");
			e && (e.scrollTop = a);
		}
	}
	attachListeners(e) {
		let t = e.querySelector(".vn-preset-detail-panel");
		t && !t._panelListenerAttached && (t._panelListenerAttached = !0, this.sequenceEditor.attach(t, e), this.statesEditor.attach(t, e), t.addEventListener("click", async (t) => {
			let n = t.target;
			if (n.closest(".vn-panel-close-btn")) {
				this.selectedPresetId = null, this._markSelectedItem(e, null), this.render(e, null);
				return;
			}
			let r = n.closest(".vn-tag-rm-btn");
			if (r) {
				let t = this.selectedPresetId;
				if (!t) return;
				let n = await O.load(t);
				if (!n) return;
				let i = [...n.tags || []];
				i.splice(Number(r.dataset.index), 1);
				let a = await O.setTags(t, i);
				a && this._refresh(e, a);
				return;
			}
			let i = n.closest(".vn-scene-rm-btn");
			if (i) {
				let t = this.selectedPresetId, n = t ? await O.load(t) : null;
				if (!n) return;
				let r = await O.setScenes(t, Ze(n).filter((e, t) => t !== Number(i.dataset.index)));
				r && (this._refresh(e, r), this._getHooks().onChanged?.(e));
				return;
			}
			let a = n.closest(".vn-panel-tag-suggest");
			if (a) {
				let t = this.selectedPresetId;
				if (!t) return;
				let n = a.dataset.tag, r = await O.load(t);
				if (!r) return;
				let i = [...r.tags || []];
				if (!i.includes(n)) {
					i.push(n);
					let r = await O.setTags(t, i);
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
			c && (c.innerHTML = s.map((e) => `<button type="button" class="vn-panel-tag-suggest" data-tag="${E(e)}">${E(e)}</button>`).join(""));
		}), t.addEventListener("keydown", async (t) => {
			let n = t.target;
			if (n.classList.contains("vn-panel-tag-input")) {
				if (t.key !== "Enter") return;
				t.preventDefault();
				let r = this.selectedPresetId;
				if (!r) return;
				let i = n.value.trim().replace(/,+/g, ""), a = this._getAllExistingTags(e).find((e) => e.toLowerCase() === i.toLowerCase()) ?? i.toLowerCase().replace(/\s+/g, "-").slice(0, 32);
				if (!a) return;
				let o = await O.load(r);
				if (!o) return;
				let s = [...o.tags || []];
				s.includes(a) || s.push(a), n.value = "";
				let c = await O.setTags(r, s);
				c && this._refresh(e, c), e.querySelector(".vn-preset-detail-panel")?.querySelector(".vn-panel-tag-input")?.focus();
			} else if (n.classList.contains("vn-panel-name-input")) {
				if (t.key === "Enter") t.preventDefault(), n.blur();
				else if (t.key === "Escape") {
					t.preventDefault();
					let e = await O.load(this.selectedPresetId);
					e && (n.value = e.name), n.blur();
				}
			}
		}), t.addEventListener("blur", async (t) => {
			let n = t.target;
			if (!n.classList.contains("vn-panel-name-input")) return;
			let r = this.selectedPresetId;
			if (!r) return;
			let i = await O.load(r);
			if (!i) return;
			let a = n.value.trim();
			if (a && a !== i.name) {
				let t = await O.rename(r, a);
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
			let a = r.dataset.tag, o = await O.load(i);
			if (!o) return;
			let s = await O.setTags(i, (o.tags || []).filter((e) => e !== a));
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
}, Y = E, ir = "player-queue.vn-presets-folder", ar = `${f}.vnPresetsViewMode`;
function or(e) {
	console.error("VN: library change failed", e), ui.notifications.error(game.i18n.localize("vn.dialog.libraryWriteError"));
}
var sr = class {
	constructor() {
		this.searchQuery = "", this.sceneFilter = !1, this.viewMode = "cards", this.sortMode = "newest", this.groupMode = "scenes", this._currentFolderId = null, this._hooks = null, this._tags = new Xn({
			onFilter: (e) => this.groupMode === "folders" ? this.refresh(e) : this._view.applyFilters(e),
			onRefresh: (e, t) => this.refresh(e, t),
			confirm: (...e) => this._confirmDialog(...e)
		}), this._view = new Yn(() => ({
			searchQuery: this.searchQuery,
			sceneFilter: this.sceneFilter,
			groupMode: this.groupMode,
			viewMode: this.viewMode,
			sortMode: this.sortMode,
			currentFolderId: this.currentFolderId,
			tagFilters: this._tags.filters,
			tagMatch: this._tags.match
		})), this._panel = new rr({
			getHooks: () => this._hooks ?? {},
			refresh: (e, t) => this.refresh(e, t),
			onAction: (...e) => this._handlePresetAction(...e),
			confirm: (...e) => this._confirmDialog(...e)
		});
	}
	get currentFolderId() {
		return this._currentFolderId;
	}
	set currentFolderId(e) {
		this._currentFolderId = e || null;
		try {
			this._currentFolderId ? localStorage.setItem(ir, this._currentFolderId) : localStorage.removeItem(ir);
		} catch {}
	}
	_restoreFolderId() {
		try {
			let e = localStorage.getItem(ir);
			return e && M.get(e) ? e : null;
		} catch {
			return null;
		}
	}
	_restoreViewMode() {
		try {
			let e = localStorage.getItem(ar);
			if (e != null) {
				let t = JSON.parse(e);
				if (t === "list" || t === "cards") return t;
			}
		} catch {}
		try {
			if (game.settings.get("player-queue", "vnPresetsViewMode") === "cards") return "cards";
		} catch {}
		return "cards";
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
		try {
			this.groupMode = game.settings.get("player-queue", "vnPresetsGroupMode") || "scenes";
		} catch {}
		return this.viewMode = this._restoreViewMode(), this._panel.selectedPresetId = null, this._currentFolderId = this._restoreFolderId(), this._view.render(e);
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
		let r = await O.load(t), i = r?.states?.find((e) => e.id === n);
		if (!r || O.isSequence(r) || !i) return ui.notifications.warn(game.i18n.localize("vn.dialog.presetEditLost")), !1;
		let a = this._hooks.gatherState(e), o = a.toPayload(), s = await O.makeState({
			...o,
			thumbnailData: o.background === i.background ? i.thumbnailData : void 0
		}, i.name);
		s.id = i.id;
		let c = this._hooks.sceneLifetime?.();
		return !await O.saveSceneState(t, null, s).catch((e) => {
			or(e);
		}) || !e.isConnected || c !== this._hooks.sceneLifetime?.() ? !1 : (this._hooks.syncPresetActors?.(a.presetActors), this.refresh(e), !0);
	}
	async saveFormToPreset(e, t) {
		let n = this._hooks.gatherState(e), r = this._hooks.sceneLifetime?.(), i = await O.update(t, n).catch((e) => {
			or(e);
		});
		return i === null && ui.notifications.warn(game.i18n.localize("vn.dialog.presetEditLost")), !i || !e.isConnected || r !== this._hooks.sceneLifetime?.() ? !1 : (this._hooks.syncPresetActors?.(n.presetActors), this.refresh(e, i), !0);
	}
	dispose(e) {
		this._tags.close(e), e?._vnPresetResizeObserver?.disconnect(), cancelAnimationFrame(e?._vnPresetResizeFrame ?? 0), clearTimeout(e?._vnStoreTimer), e?._vnStoreHook != null && Hooks.off("vnStoreChanged", e._vnStoreHook), e && (e._vnStoreHook = null);
	}
	attachListeners(e, t = {}) {
		this._hooks = t, this._attachControlListeners(e), this._attachItemListeners(e), this._panel.attachListeners(e);
	}
	_attachControlListeners(e) {
		if (e._presetControlsAttached) return;
		e._presetControlsAttached = !0, e.querySelector(".vn-organize")?.addEventListener("click", () => this._organize(e)), e.querySelector(".vn-preset-search")?.addEventListener("input", (t) => {
			this.searchQuery = t.target.value.trim(), this.groupMode === "folders" ? this.refresh(e) : this._view.applyFilters(e);
		}), e.querySelector(".vn-only-sequences")?.addEventListener("click", (t) => {
			let n = t.currentTarget.classList.toggle("active");
			t.currentTarget.setAttribute("aria-pressed", String(n)), this._view.applyFilters(e);
		});
		let t = e.querySelector(".vn-preset-scene-filter");
		t?.addEventListener("click", () => {
			this.sceneFilter = !this.sceneFilter, t.classList.toggle("active", this.sceneFilter), this.groupMode === "folders" ? this.refresh(e) : this._view.applyFilters(e);
		}), this._tags.attachListeners(e), this._tags.refresh(e), this._view.applyFilters(e);
		let n = e.querySelector(".vn-preset-list");
		n && typeof ResizeObserver < "u" && (e._vnPresetResizeObserver = new ResizeObserver(() => {
			cancelAnimationFrame(e._vnPresetResizeFrame ?? 0), e._vnPresetResizeFrame = requestAnimationFrame(() => this._view.fitTags(e));
		}), e._vnPresetResizeObserver.observe(n)), e.addEventListener("click", (t) => {
			let n = e.querySelector(".vn-preset-menu[open]"), r = t.target;
			n && (r.closest(".vn-menu-item") || !n.contains(r)) && n.removeAttribute("open");
		}), e.querySelectorAll(".vn-presets-groupmode-btn").forEach((t) => {
			t.addEventListener("click", async (n) => {
				n.preventDefault(), this.groupMode = t.dataset.groupmode, e.querySelectorAll(".vn-presets-groupmode-btn").forEach((e) => e.classList.toggle("active", e.dataset.groupmode === this.groupMode));
				try {
					await game.settings.set(f, "vnPresetsGroupMode", this.groupMode);
				} catch {}
				this.refresh(e);
			});
		}), e.querySelectorAll(".vn-preset-view-btn").forEach((t) => {
			t.addEventListener("click", (n) => {
				n.preventDefault(), this.viewMode = t.dataset.view, e.querySelectorAll(".vn-preset-view-btn").forEach((e) => e.classList.toggle("active", e.dataset.view === this.viewMode));
				try {
					game.settings.set(f, "vnPresetsViewMode", this.viewMode);
				} catch {}
				this.refresh(e);
			});
		}), e.querySelector(".vn-preset-sort")?.addEventListener("change", (t) => {
			this.sortMode = t.target.value, this.refresh(e);
		}), e.querySelector(".vn-preset-clear-all")?.addEventListener("click", async (t) => {
			t.preventDefault();
			let n = await O.getAll(), r = Object.keys(n).length, i = JSON.stringify(n);
			r && await this._confirmDialog(game.i18n.localize("vn.dialog.deleteAllPresetsTitle"), `<p>${game.i18n.format("vn.dialog.deleteAllPresetsConfirm", { count: r })}</p>`, game.i18n.localize("vn.dialog.btnDeleteAll"), "fas fa-trash-can") && (await O.clearAll(i) || ui.notifications.warn(game.i18n.localize("vn.dialog.ioCollectionChanged")), this.refresh(e), this._hooks.onChanged?.(e));
		}), e.querySelector(".vn-preset-thumb-folder")?.addEventListener("click", (t) => {
			t.preventDefault(), this._pickThumbnailFolder(e);
		}), e.querySelector(".vn-preset-thumb-folder-reset")?.addEventListener("click", async (e) => {
			e.preventDefault(), await game.settings.set(f, "thumbnailFolder", ""), ui.notifications.info(game.i18n.format("vn.dialog.thumbFolderSet", { folder: Y(O.thumbnailDir()) }));
		}), e._vnStoreHook ||= Hooks.on("vnStoreChanged", ({ remote: t }) => {
			e.isConnected ? t && (clearTimeout(e._vnStoreTimer), e._vnStoreTimer = setTimeout(() => {
				e.querySelector(".vn-preset-list input:focus, .vn-preset-detail-panel input:focus, .vn-preset-detail-panel textarea:focus, .vn-preset-detail-panel select:focus") || this.refresh(e);
			}, 400)) : (Hooks.off("vnStoreChanged", e._vnStoreHook), e._vnStoreHook = null);
		});
		let r = e.querySelector("#vn-preset-scene-pin");
		r?.addEventListener("click", (e) => {
			e.preventDefault(), r.classList.toggle("active");
			let t = r.classList.contains("active"), n = r.dataset.sceneName;
			r.title = t ? game.i18n.format("vn.dialog.pinToScene", { sceneName: n }) : game.i18n.localize("vn.dialog.savePinWithoutScene");
		}), e.querySelector(".vn-preset-save-btn")?.addEventListener("click", async (t) => {
			t.preventDefault();
			let n = e.querySelector("#vn-preset-name"), r = n?.value?.trim();
			if (!r) return;
			let i = e.querySelector("#vn-preset-scene-pin")?.classList.contains("active") ?? !0, a = this._hooks.gatherState(e), o = this.groupMode === "folders" ? { folderId: this.currentFolderId } : {}, s = this._hooks.sceneLifetime?.(), c = await O.save(r, a, i, o).catch(or);
			c && e.isConnected && s === this._hooks.sceneLifetime?.() && (this._hooks.syncPresetActors?.(a.presetActors), this._hooks.onPresetCreated?.(c), n.value = "", this.refresh(e));
		}), e.querySelector(".vn-preset-new-seq-btn")?.addEventListener("click", (t) => {
			t.preventDefault(), this._createSequence(e);
		});
		let i = e.querySelector(".vn-preset-effect-test-btn");
		i?.addEventListener("click", async (t) => {
			t.preventDefault(), i.disabled = !0;
			try {
				await this._createSequence(e, { effectTest: !0 });
			} catch (e) {
				console.error("Player Queue | Effect test preset creation failed", e), ui.notifications.error(game.i18n.localize("vn.sequence.effectTestFailed"));
			} finally {
				i.disabled = !1;
			}
		});
		let a = e.querySelector(".vn-preset-regen-all");
		a?.addEventListener("click", async (t) => {
			t.preventDefault(), a.disabled = !0;
			let n = await O.regenerate();
			ui.notifications.info(game.i18n.format("vn.dialog.presetRegenerated", { count: n })), this.refresh(e), this._hooks.onChanged?.(e), a.disabled = !1;
		});
	}
	async _pickThumbnailFolder(e) {
		let t = j(), n = O.thumbnailDir();
		new t({
			type: "folder",
			current: n,
			callback: async (t) => {
				let r = String(t || "").trim();
				if (!r || r === n || (await game.settings.set(f, "thumbnailFolder", r), ui.notifications.info(game.i18n.format("vn.dialog.thumbFolderSet", { folder: Y(r) })), !await this._confirmDialog(game.i18n.localize("vn.dialog.thumbFolderRebuildTitle"), `<p>${game.i18n.format("vn.dialog.thumbFolderRebuildConfirm", { folder: Y(r) })}</p>`, game.i18n.localize("vn.dialog.btnRegenAll"), "fas fa-camera"))) return;
				let i = await O.regenerate();
				ui.notifications.info(game.i18n.format("vn.dialog.presetRegenerated", { count: i })), this.refresh(e), this._hooks.onChanged?.(e);
			}
		}).browse(n);
	}
	_attachItemListeners(e) {
		let t = e.querySelector(".vn-preset-list");
		t && !t._presetItemListenerAttached && (t._presetItemListenerAttached = !0, t.addEventListener("click", async (t) => {
			let n = t.target;
			if (n.closest(".vn-group-scope")) return;
			t.preventDefault(), t.stopPropagation();
			let r = n.closest(".vn-folder-breadcrumb-seg");
			if (r) {
				this.currentFolderId = r.dataset.folderId || null, this.refresh(e);
				return;
			}
			if (n.closest(".vn-folder-new-btn")) {
				let t = await this._promptFolderName(e, game.i18n.localize("vn.folders.createFolderTitle"));
				t && (await M.create(t, this.currentFolderId), this.refresh(e));
				return;
			}
			let i = n.closest(".vn-folder-fav-btn");
			if (i) {
				await M.toggleFavorite(i.dataset.folderId), this.refresh(e);
				return;
			}
			let a = n.closest(".vn-folder-rename-btn");
			if (a) {
				let t = a.dataset.folderId, n = M.get(t);
				if (!n) return;
				let r = a.closest(".vn-folder-item")?.querySelector(".vn-folder-item-name");
				if (!r || r.querySelector("input")) return;
				let i = n.name, o = document.createElement("input");
				o.type = "text", o.value = i, o.className = "vn-folder-rename-input", r.textContent = "", r.appendChild(o), o.focus(), o.select();
				let s = !1;
				o.addEventListener("blur", async () => {
					if (s) return;
					s = !0;
					let n = o.value.trim() || i;
					n !== i && await M.rename(t, n), this.refresh(e);
				}, { once: !0 }), o.addEventListener("keydown", async (e) => {
					e.key === "Enter" && (e.preventDefault(), o.blur()), e.key === "Escape" && (s = !0, r.textContent = i);
				});
				return;
			}
			let o = n.closest(".vn-folder-delete-btn");
			if (o) {
				let t = o.dataset.folderId, n = M.get(t);
				if (!n || !await this._confirmDialog(game.i18n.localize("vn.folders.deleteFolderTitle"), `<p>${game.i18n.format("vn.folders.deleteFolderConfirm", { name: Y(n.name) })}</p>`, game.i18n.localize("vn.dialog.btnDelete"), "fas fa-trash")) return;
				try {
					await M.delete(t);
				} catch (t) {
					or(t), this.refresh(e);
					return;
				}
				this.currentFolderId === t && (this.currentFolderId = n.parentId || null), this.refresh(e);
				return;
			}
			let s = n.closest(".vn-folder-fav-shortcut");
			if (s) {
				this.currentFolderId = s.dataset.folderId || null, this.refresh(e);
				return;
			}
			let c = n.closest(".vn-folder-item");
			if (c && !n.closest("button")) {
				this.currentFolderId = c.dataset.folderId || null, this.refresh(e);
				return;
			}
			let l = n.closest(".vn-tag-chip[data-tag]");
			if (l) {
				this._tags._toggleTagFilter(e, l.dataset.tag);
				return;
			}
			let u = n.closest(".vn-preset-action[data-action]");
			if (u) {
				await this._handlePresetAction(u.dataset.action, u.dataset.preset, u, e);
				return;
			}
			let d = n.closest(".vn-preset-group-delete");
			if (d) {
				await this._handleGroupDelete(d, e);
				return;
			}
			let f = n.closest(".vn-preset-group-regen");
			if (f) {
				await this._handleGroupRegen(f, e);
				return;
			}
			let p = n.closest(".vn-preset-item, .vn-preset-card");
			p?.dataset.preset && this._panel.select(e, p.dataset.preset);
		}), t.addEventListener("dragstart", (e) => {
			let t = e.target.closest(".vn-folder-item");
			if (t) {
				e.dataTransfer.setData("text/plain", "folder:" + t.dataset.folderId), e.dataTransfer.effectAllowed = "move";
				return;
			}
			let n = e.target.closest(".vn-preset-item[draggable], .vn-preset-card[draggable]");
			n && (e.dataTransfer.setData("text/plain", "preset:" + n.dataset.preset), e.dataTransfer.effectAllowed = "move");
		}), t.addEventListener("dragover", (e) => {
			let t = e.target.closest(".vn-folder-item, .vn-folder-breadcrumb-seg");
			t && (e.preventDefault(), t.classList.add("--drag-over"));
		}), t.addEventListener("dragleave", (e) => {
			e.target.closest(".vn-folder-item, .vn-folder-breadcrumb-seg")?.classList.remove("--drag-over");
		}), t.addEventListener("drop", async (t) => {
			t.preventDefault();
			let n = t.target.closest(".vn-folder-item"), r = t.target.closest(".vn-folder-breadcrumb-seg"), i = n?.dataset.folderId || r?.dataset.folderId || null;
			n?.classList.remove("--drag-over"), r?.classList.remove("--drag-over");
			let a = t.dataTransfer.getData("text/plain");
			if (a) {
				if (a.startsWith("folder:")) {
					let e = a.slice(7);
					if (e === i) return;
					await M.move(e, i);
				} else if (a.startsWith("preset:")) {
					let e = a.slice(7);
					await O.setFolder(e, i);
				}
				this.refresh(e);
			}
		}));
	}
	async _handlePresetAction(e, t, n, r) {
		switch (e) {
			case "preview":
			case "launch": {
				let n = await O.load(t);
				n && this._hooks.launchScene(n, null, e === "preview");
				break;
			}
			case "load": {
				let e = await O.load(t);
				e && this._hooks.applyPreset(r, e);
				break;
			}
			case "update": {
				let e = n.closest("[data-preset-name]")?.dataset.presetName || "";
				if (!await this._confirmDialog(game.i18n.localize("vn.dialog.updatePresetTitle"), `<p>${game.i18n.format("vn.dialog.updatePresetConfirm", { name: Y(e) })}</p>`, game.i18n.localize("vn.dialog.btnUpdate"), "fas fa-arrows-rotate")) return;
				await this.saveFormToPreset(r, t);
				break;
			}
			case "edit": {
				let e = await O.load(t);
				if (!e || O.isSequence(e) || !await this._hooks.canLoadStep?.()) return;
				this._hooks.beginPresetEdit(r, e);
				break;
			}
			case "rename":
				this._handlePresetRename(n, t, r);
				break;
			case "delete": {
				let e = n.closest("[data-preset-name]")?.dataset.presetName || "";
				if (!await this._confirmDialog(game.i18n.localize("vn.dialog.deletePresetTitle"), `<p>${game.i18n.format("vn.dialog.deletePresetConfirm", { name: Y(e) })}</p>`, game.i18n.localize("vn.dialog.btnDelete"), "fas fa-trash")) return;
				await O.delete(t), this.refresh(r);
				break;
			}
			case "duplicate": {
				let e = await O.load(t);
				if (!e) return;
				let n = await O.duplicate(t, game.i18n.format("vn.dialog.presetCopyName", { name: e.name }));
				if (!n) return;
				await this.refresh(r), await this._panel.select(r, n.id), ui.notifications.info(game.i18n.format("vn.dialog.presetDuplicated", { name: n.name }));
				break;
			}
			case "macro": {
				let e = await O.load(t);
				if (!e) return;
				let n = `// ${e.name}\nawait window.launchVNPreset("${e.id}");`, r = e.background && e.background !== "none", i = new foundry.applications.api.DialogV2({
					window: { title: game.i18n.format("vn.dialog.macroDialogTitle", { name: e.name }) },
					classes: ["vn-confirm-dialog"],
					content: `<div class="vn-macro-export">
                        <p class="vn-macro-hint">${game.i18n.localize("vn.dialog.macroDialogHint")}</p>
                        <div class="vn-macro-code-row">
                            <textarea readonly class="vn-macro-code" rows="2" spellcheck="false">${Y(n)}</textarea>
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
							let t = await O._makeIcon(e.background);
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
				let e = await O.load(t);
				if (!e) return;
				let n = await Bn.pick({
					title: game.i18n.format("vn.scenePicker.title", { presetName: e.name }),
					linked: Ze(e)
				});
				if (!n) return;
				let i = await O.setScenes(t, n);
				this.refresh(r, i), this._hooks.onChanged?.(r);
				break;
			}
			case "regen": n.disabled = !0, await O.regenerate([t]), ui.notifications.info(game.i18n.localize("vn.dialog.presetRegeneratedOne")), this.refresh(r), this._hooks.onChanged?.(r);
		}
	}
	_handlePresetRename(e, t, n) {
		let r = e.closest(".vn-preset-item, .vn-preset-card"), i = r?.querySelector(".vn-preset-name, .vn-preset-card-name");
		if (!i || i.querySelector("input")) return;
		let a = r.dataset.presetName, o = document.createElement("input");
		o.type = "text", o.value = a, o.className = "vn-preset-rename-input", i.textContent = "", i.appendChild(o), o.focus(), o.select();
		let s = !1, c = async () => {
			if (s) return;
			s = !0;
			let e = o.value.trim() || a;
			if (e !== a) {
				let r = await O.rename(t, e);
				this.refresh(n, r);
			} else i.textContent = a;
		}, l = () => {
			s || (s = !0, i.textContent = a);
		};
		o.addEventListener("keydown", (e) => {
			e.key === "Enter" ? (e.preventDefault(), c()) : e.key === "Escape" && (e.preventDefault(), l());
		}), o.addEventListener("blur", c);
	}
	async _organize(e) {
		let t = (e) => game.i18n.localize(e), n = new Map([...e.querySelectorAll(".vn-preset-item, .vn-preset-card")].filter((e) => e.style.display !== "none").map((e) => [e.dataset.preset, e.dataset.presetName]));
		if (!n.size) return;
		let r = Object.values(M.getAll()).map((e) => `<option value="${Y(e.id)}">${Y(M.getPath(e.id).map((e) => e.name).join(" / "))}</option>`).join(""), i, a = await T({
			window: { title: t("vn.dialog.organize") },
			classes: ["vn-confirm-dialog"],
			content: `<div style="max-height:40vh;overflow:auto">${[...n].map(([e, t]) => `<label style="display:flex"><input type="checkbox" class="vn-bulk-id" value="${Y(e)}">${Y(t)}</label>`).join("")}</div>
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
		a && a.ids.length && (a.folder || a.tags.length) && (await O.organize(a.ids, a.folder === "/" ? null : a.folder || void 0, a.tags), await this.refresh(e), this._hooks.onChanged?.(e));
	}
	_groupIds(e) {
		let t = e.closest(".vn-preset-scene-group"), n = t.querySelector(".vn-group-scope")?.value === "all";
		return new Set([...t.querySelectorAll(".vn-preset-item, .vn-preset-card")].filter((e) => n || e.style.display !== "none").map((e) => e.dataset.preset));
	}
	async _handleGroupDelete(e, t) {
		let n = e.dataset.groupKey, r = n || game.i18n.localize("vn.dialog.noScene"), i = this._groupIds(e), a = Object.values(await O.getAll()).filter((e) => {
			if (!i.has(e.id)) return !1;
			let t = A(e);
			return n ? t.includes(n) : !t.length;
		}), o = a.filter((e) => A(e).length > 1).length, s = a.length - o, c = (e) => a.filter((t) => A(t).length > 1 === e).map((e) => Y(e.name)).join(", ");
		await this._confirmDialog(game.i18n.localize("vn.dialog.deleteGroupDialogTitle"), `<p>${game.i18n.format("vn.dialog.deleteGroupConfirm", {
			count: s,
			label: Y(r)
		})}</p><p>${c(!1)}</p>${o ? `<p>${game.i18n.format("vn.dialog.deleteGroupShared", { count: o })}</p><p>${c(!0)}</p>` : ""}`, game.i18n.localize("vn.dialog.btnDeleteGroup"), "fas fa-trash-can") && (await O.deleteGroup(n, new Map(a.map((e) => [e.id, JSON.stringify(A(e))]))), this.refresh(t), this._hooks.onChanged?.(t));
	}
	async _handleGroupRegen(e, t) {
		e.disabled = !0;
		let n = [...this._groupIds(e)];
		if (!n.length) {
			e.disabled = !1;
			return;
		}
		let r = await O.regenerate(n);
		ui.notifications.info(game.i18n.format("vn.dialog.presetRegenerated", { count: r })), this.refresh(t), this._hooks.onChanged?.(t);
	}
	async _createSequence(e, { effectTest: t = !1 } = {}) {
		let n = e.querySelector("#vn-preset-name"), r = n?.value?.trim();
		if (!r && t && (r = game.i18n.localize("vn.sequence.btnEffectTest")), r ||= await this._promptFolderName(e, game.i18n.localize("vn.sequence.newTitle"), {
			placeholder: game.i18n.localize("vn.sequence.namePlaceholder"),
			icon: "fas fa-film"
		}), !r) return;
		let i = e.querySelector("#vn-preset-scene-pin")?.classList.contains("active") ?? !0, a = this.groupMode === "folders" ? { folderId: this.currentFolderId } : {};
		if (t) {
			let t = Un(this._hooks.gatherState(e), (e) => game.i18n.localize(e), (e, t) => game.i18n.format(e, t));
			a.steps = await Promise.all(t.map((e, t) => O.makeStep(e, { generateThumbnail: t === 0 })));
		}
		let o = await O.createSequence(r, i, a);
		e.isConnected && (n && (n.value = ""), await this.refresh(e), await this._panel.select(e, o.id));
	}
	async _promptFolderName(e, t, { placeholder: n = game.i18n.localize("vn.folders.folderNamePlaceholder"), icon: r = "fas fa-folder-plus" } = {}) {
		let i = "";
		return T({
			window: { title: t },
			classes: ["vn-confirm-dialog"],
			position: { width: 420 },
			content: `<div style="padding:6px 0"><input type="text" class="vn-folder-name-input" placeholder="${n}" autofocus></div>`,
			buttons: [{
				action: "create",
				label: game.i18n.localize("vn.folders.btnCreate"),
				icon: r,
				default: !0
			}, {
				action: "cancel",
				label: game.i18n.localize("vn.dialog.btnCancel")
			}]
		}, {
			cancelValue: "",
			onSubmit: (e) => e === "create" ? i : "",
			onRender: (e) => {
				let t = e.element?.querySelector(".vn-folder-name-input");
				t && (t.focus(), t.addEventListener("input", (e) => {
					i = e.target.value.trim();
				}));
			}
		});
	}
	async refresh(e, t = null) {
		t ||= await O.getSorted();
		let n = e.querySelector(".vn-preset-list");
		if (!n) return;
		let r = e.querySelector(".vn-preset-count");
		r && (r.dataset.total = String(t.length));
		let i = this.groupMode === "folders";
		n.classList.toggle("vn-preset-list--cards", this.viewMode === "cards"), n.classList.toggle("vn-preset-list--folder-mode", i), n.innerHTML = i ? this._view.folderHTML(t) : t.length === 0 ? `<div class="vn-empty-hint">${game.i18n.localize("vn.dialog.noSavedPresets")}</div>` : this._view.itemsHTML(t), this._attachControlListeners(e), this._attachItemListeners(e), this._tags.refresh(e), this._view.applyFilters(e), this._panel.refresh(e, t);
	}
}, X = "vn-presets.json", Z = "integrations/player-queue";
function cr(e, t) {
	let n = new Map(t.filter((e) => e?.id).map((e) => [e.id, e])), r = /* @__PURE__ */ new Set();
	for (let t of e) {
		let e = t.folderId;
		for (; e && n.has(e) && !r.has(e);) r.add(e), e = n.get(e).parentId;
	}
	return [...n.values()].filter((e) => r.has(e.id));
}
async function lr(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), o = (e) => {
		e && e !== "none" && !e.startsWith("data:") && t.add(e);
	};
	for (let t of e) for (let e of [t, ...t.steps ?? []]) {
		o(e.background);
		for (let t of Object.values(e.portraitImages ?? {})) o(t);
		for (let t of e.overlays ?? []) t.type !== "text" && o(t.src);
		for (let t of [
			...e.leftIds ?? [],
			...e.centerIds ?? [],
			...e.rightIds ?? [],
			...e.presetActors ?? []
		]) {
			let e = a(t), r = i(e), s = r ? game.actors.get(r) : globalThis.canvas?.tokens?.get(e)?.actor;
			s ? o(s.img || s.prototypeToken?.texture?.src) : n.add(r ? `Actor.${r}` : `Token.${e}`);
		}
		for (let { uuid: t } of [...u(e), ...e.soundCues ?? []]) {
			let e = pe(t);
			e ? o(e.sound.path) : n.add(t);
		}
	}
	let s = t.values(), c = AbortSignal.timeout(5e3);
	async function l() {
		for (let e of s) try {
			let t = new URL(e, document.baseURI);
			if (t.origin !== location.origin || c.aborted) {
				r.add(e);
				continue;
			}
			let i = await fetch(t, {
				method: "HEAD",
				mode: "same-origin",
				signal: c,
				redirect: "error"
			});
			[
				403,
				404,
				410
			].includes(i.status) ? n.add(e) : (!i.ok || i.headers.get("Content-Type")?.startsWith("text/html")) && r.add(e);
		} catch {
			r.add(e);
		}
	}
	return await Promise.all(Array.from({ length: Math.min(6, t.size) }, l)), {
		missing: [...n],
		unknown: [...r]
	};
}
function ur(e, t, n) {
	if (t !== "folders") return gt(e, { unique: !0 }).map(({ key: e, presets: t }) => ({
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
var Q = class e {
	static MAX_IMPORT_BYTES = 31457280;
	static async readImportFile(e) {
		if (e.size > this.MAX_IMPORT_BYTES) throw Error(game.i18n.format("vn.dialog.fileTooLarge", { mb: this.MAX_IMPORT_BYTES / 1048576 }));
		let t = this.normalizeSets(JSON.parse(await e.text())), n = {};
		return {
			report: n,
			presets: O.sanitizeImport(t.flatMap((e) => e.presets), n),
			folders: [...new Map(t.flatMap((e) => e.folders).filter((e) => e?.id).map((e) => [e.id, e])).values()]
		};
	}
	static selectionGroups(e, t) {
		let n = /* @__PURE__ */ new Map();
		if (t === "folders") for (let t of new Set(e.map((e) => e.folderId).filter(Boolean))) t && M.get(t) && n.set(t, M.getPath(t).map((e) => e.name).join(" / "));
		return ur(e, t, n);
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
	static async readSets(t, n = `${Z}/${X}`, { strict: r = !1 } = {}) {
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
		let a = String(r ?? "").trim().slice(0, 80) || game.i18n.localize("vn.io.defaultSetName"), o = `modules/${n}`, s = await e.readSets(n, `${Z}/${X}`, { strict: !0 }), c = this.exportFolders(t, i), l = s.findIndex((t) => e.sameSetName(t.name, a)), u = {
			name: l >= 0 ? s[l].name : a,
			presets: t,
			folders: c
		};
		l >= 0 ? s[l] = u : s.push(u);
		try {
			await FilePicker.createDirectory("data", `${o}/integrations`);
		} catch {}
		try {
			await FilePicker.createDirectory("data", `${o}/${Z}`);
		} catch {}
		let d = JSON.stringify({
			version: 3,
			sets: s
		}, null, 2), f = new Blob([d], { type: "application/json" }), p = new File([f], X, { type: "application/json" });
		return await FilePicker.upload("data", `${o}/${Z}`, p, {}), {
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
	static async fetchSets(t, n = `${Z}/${X}`) {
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
	static LIBRARY_PATH = `modules/${f}/library`;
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
		let c = r?.importFolders && r.folders?.length ? await M.importTree(r.folders) : /* @__PURE__ */ new Map(), l = r === null ? null : (e) => r.importFolders ? e.folderId ? {
			...e,
			folderId: c.get(e.folderId) ?? null
		} : e : {
			...e,
			folderId: null
		}, u = l || o.length ? (t) => e.withTags(l ? l(t) : t, o) : null;
		return O.importMany(t, {
			overwrite: n,
			overwriteIds: i,
			replace: a,
			transform: u,
			expectedCollection: s
		});
	}
	static async classifyImport(e) {
		let t = await O.getAll();
		return {
			fresh: e.filter((e) => !Object.hasOwn(t, e.id)),
			dupes: e.filter((e) => Object.hasOwn(t, e.id))
		};
	}
	static exportFolders(e, t) {
		let n = Object.values(M.getAll());
		return t ? n : cr(e, n);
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
		let t = [`    "vnPresetsFile": "${Z}/${X}"`];
		return e.nameplate && t.push(`    "nameplateImage": "${e.nameplate}"`), e.backgroundFolder && t.push(`    "backgroundFolder": "${e.backgroundFolder}"`), `"flags": {\n  "player-queue": {\n${t.join(",\n")}\n  }\n}`;
	}
};
// scripts/visual-dialog/dialog/vn-adventure-io-view.ts
function dr(e, t, n = !1, r = "detailed") {
	return e.map(({ label: e, icon: i, presets: a }) => {
		let o = r === "compact" ? a.map((e) => pr(e, t, n)).join("") : a.map((e) => fr(e, t, n)).join("");
		return `<div class="vn-io-scene-group">
            <div class="vn-io-scene-header">
                <label class="vn-io-group-check-label" title="${game.i18n.localize("vn.dialog.selectGroup")}">
                    <input type="checkbox" class="vn-io-group-cb"${n ? " checked" : ""}>
                </label>
                <i class="fas ${i}"></i> ${E(e)}
                <span class="vn-badge">${a.length}</span>
            </div>
            <div class="vn-io-scene-presets ${r === "compact" ? "vn-io-compact" : "vn-io-detailed"}">${o}</div>
        </div>`;
	}).join("");
}
function fr(e, t, n) {
	let r = `${t}-cb-${e.id}`, i = e.thumbnailData || (e.background && e.background !== "none" ? e.background : null), a = i ? `<img class="vn-preset-card-img" src="${E(i)}" loading="lazy" decoding="async" alt="">` : "<div class=\"vn-preset-card-placeholder\"><i class=\"fas fa-film\"></i></div>", o = Wn([
		...e.leftIds || [],
		...e.centerIds || [],
		...e.rightIds || []
	], e.portraitImages || {}, e.portraitNames || {});
	return `<label class="vn-io-card" data-preset-id="${e.id}">
        <div class="vn-preset-card-poster">
            ${a}
            ${o}
            <div class="vn-preset-card-footer">
                <div class="vn-preset-card-name" title="${E(e.name)}">${E(e.name)}</div>
            </div>
            <div class="vn-io-card-check-corner">
                <input type="checkbox" class="vn-io-preset-cb" id="${r}" value="${e.id}"${n ? " checked" : ""}>
            </div>
        </div>
    </label>`;
}
function pr(e, t, n) {
	let r = `${t}-cb-${e.id}`, i = A(e), a = i.length ? `<span class="vn-io-row-scene" title="${E(i.join(", "))}"><i class="fas fa-map-pin"></i>${E(i[0])}${i.length > 1 ? ` +${i.length - 1}` : ""}</span>` : "";
	return `<label class="vn-io-row" data-preset-id="${e.id}">
        <input type="checkbox" class="vn-io-preset-cb" id="${r}" value="${e.id}"${n ? " checked" : ""}>
        <span class="vn-io-row-name" title="${E(e.name)}">${E(e.name)}</span>
        ${a}
    </label>`;
}
function mr(e, t) {
	let n = e.nameplate ? $e(e.nameplate) : null, r = e.backgroundFolder ? e.backgroundFolder.split("/").pop() || e.backgroundFolder : null;
	return [n ? `<button type="button" class="vn-btn vn-btn-xs vn-io-apply-nameplate" ${t} title="${E(game.i18n.format("vn.dialog.setNameplateTitle", { label: n }))}"><i class="fas fa-id-badge"></i> ${E(n)}</button>` : "", r ? `<button type="button" class="vn-btn vn-btn-xs vn-io-apply-folder" ${t} title="${E(game.i18n.format("vn.dialog.setFolderTitle", { folder: e.backgroundFolder }))}"><i class="fas fa-folder-open"></i> ${E(r)}</button>` : ""].filter(Boolean).join("");
}
function hr({ exportList: e, empty: t, mode: n, groupMode: r, viewMode: i, modules: a, nameplate: o, backgroundFolder: s }) {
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
                            ${gr(a)}
                        </div>
                        <div class="vn-io-module-input-row">
                            <label class="vn-io-label" title="${E(l("vn.dialog.setNameTitle"))}"><i class="fas fa-layer-group"></i> ${l("vn.dialog.setNameLabel")}</label>
                            <input type="text" id="vn-io-set-name" class="vn-io-select" maxlength="80" autocomplete="off"
                                   placeholder="${E(l("vn.io.defaultSetName"))}">
                        </div>
                        <div class="vn-io-set-hint" id="vn-io-set-hint"></div>
                        <div class="vn-io-module-input-row">
                            <label class="vn-io-label"><i class="fas fa-id-badge"></i> ${l("vn.dialog.nameplateLabel")}</label>
                            ${_r(o)}
                        </div>
                        <div class="vn-io-module-input-row">
                            <label class="vn-io-label"><i class="fas fa-folder-open"></i> ${l("vn.dialog.bgFolderLabel")}</label>
                            <div class="vn-io-folder-row">
                                <input type="text" id="vn-io-export-folder" class="vn-io-select" placeholder="${l("vn.dialog.bgFolderPlaceholder")}"
                                       value="${E(ze(s))}" data-raw="${E(s)}">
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
                                <input type="text" id="vn-io-lib-search" autocomplete="off" spellcheck="false" placeholder="${E(l("vn.dialog.librarySearch"))}">
                            </label>
                            <label class="vn-io-tag-option vn-io-lib-active-only" title="${E(l("vn.dialog.libraryActiveOnlyTitle"))}">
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
                <label class="vn-io-tag-option" title="${E(l("vn.dialog.importTagsTitle"))}">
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
function gr(e) {
	let t = e.filter((e) => e.id !== "player-queue").sort((e, t) => (e.title || e.id).localeCompare(t.title || t.id)).map((e) => {
		let t = e.active ? `${E(e.title || e.id)} (${E(e.id)})` : `${E(e.title || e.id)} (${E(e.id)}) ${game.i18n.localize("vn.dialog.moduleInactive")}`;
		return `<option value="${E(e.id)}">${t}</option>`;
	}).join("");
	return `<select id="vn-io-module-id" class="vn-io-select">
        <option value="">${game.i18n.localize("vn.dialog.selectModule")}</option>
        ${t || `<option disabled>${game.i18n.localize("vn.dialog.noActiveModules")}</option>`}
    </select>`;
}
function _r(e) {
	let t = it(e), n = St().map(({ label: e, paths: n }) => {
		let r = n.map((e) => `<option value="${E(e)}"${e === t ? " selected" : ""}>${E($e(e))}</option>`).join("");
		return `<optgroup label="${E(e)}">${r}</optgroup>`;
	}).join("");
	return `<select id="vn-io-nameplate" class="vn-io-select">
        <option value="" ${e ? "" : "selected"}>${game.i18n.localize("vn.dialog.selectNameplate")}</option>
        ${n}
    </select>`;
}
function vr(e, t) {
	return e.map((e) => {
		let n = mr(e, `data-module-id="${E(e.id)}"`);
		return `<div class="vn-io-module-item ${t === e.id ? "active" : ""}" data-module-id="${e.id}">
            <div class="vn-io-module-info">
                <span class="vn-io-module-title">${E(e.title)}</span>
                <span class="vn-io-module-id">${e.id}</span>
                ${n ? `<div class="vn-io-module-apply-row">${n}</div>` : ""}
            </div>
            <button type="button" class="vn-btn vn-btn-xs vn-io-load-module" data-module-id="${e.id}">
                <i class="fas fa-download"></i> ${game.i18n.localize("vn.dialog.btnLoadModule")}
            </button>
        </div>`;
	}).join("");
}
function yr(e, t, n) {
	let r = n ? `<span class="vn-io-set-status is-update"><i class="fas fa-rotate"></i> ${game.i18n.format("vn.dialog.setWillUpdate", {
		name: E(n.name),
		count: n.presets.length
	})}</span>` : `<span class="vn-io-set-status is-new"><i class="fas fa-plus"></i> ${game.i18n.format("vn.dialog.setWillCreate", { name: E(t) })}</span>`, i = e.map((e) => `<button type="button" class="vn-io-set-chip${n === e ? " active" : ""}" data-name="${E(e.name)}" title="${E(e.name)}">${E(e.name)} <span class="vn-badge">${e.presets.length}</span></button>`).join("");
	return `${r}${i ? `<div class="vn-io-set-chips"><span class="vn-io-set-chips-label">${game.i18n.localize("vn.dialog.setExisting")}</span>${i}</div>` : ""}`;
}
function br(e, t) {
	return `<span class="vn-io-set-chips-label"><i class="fas fa-layer-group"></i> ${game.i18n.localize("vn.dialog.setPick")}</span>` + e.map((e, n) => `<button type="button" class="vn-io-set-chip${n === t ? " active" : ""}" data-index="${n}" title="${E(e.name)}">${E(e.name)} <span class="vn-badge">${e.presets.length}</span></button>`).join("");
}
function xr(e, t) {
	return e.map(({ adv: e, status: n }) => {
		let r = [
			`<span class="vn-io-module-id">${E(e.id)}</span>`,
			e.author ? `<span><i class="fas fa-user-pen"></i> ${E(e.author)}</span>` : "",
			e.entries.length > 1 ? `<span><i class="fas fa-layer-group"></i> ${game.i18n.format("vn.dialog.libraryCollections", { count: e.entries.length })}</span>` : ""
		].filter(Boolean).join(""), i = mr(e, `data-id="${E(e.id)}"`);
		return `<div class="vn-io-module-item vn-io-lib-item${t?.kind === "library" && t.id === e.id ? " active" : ""}" data-id="${E(e.id)}">
            <div class="vn-io-module-info">
                <span class="vn-io-module-title">${E(e.title)}</span>
                <span class="vn-io-lib-meta">${r}</span>
                ${e.description ? `<span class="vn-io-lib-desc">${E(e.description)}</span>` : ""}
                ${i ? `<div class="vn-io-module-apply-row">${i}</div>` : ""}
            </div>
            <span class="vn-io-lib-status is-${n}" title="${E(game.i18n.localize(`vn.dialog.libraryStatus.${n}Title`))}">${game.i18n.localize(`vn.dialog.libraryStatus.${n}`)}</span>
            <button type="button" class="vn-btn vn-btn-xs vn-io-lib-load" data-id="${E(e.id)}">
                <i class="fas fa-download"></i> ${game.i18n.localize("vn.dialog.btnLoadModule")}
            </button>
        </div>`;
	}).join("");
}
function Sr(e, t, n) {
	let r = [
		t.setName ? `<li>${game.i18n.format(t.created ? "vn.dialog.exportSetNoteCreated" : "vn.dialog.exportSetNoteUpdated", {
			name: E(t.setName),
			total: t.setsTotal
		})}</li>` : "",
		t.nameplate ? `<li>${game.i18n.format("vn.dialog.nameplateNote", { filename: E($e(t.nameplate)) })}</li>` : "",
		t.backgroundFolder ? `<li>${game.i18n.format("vn.dialog.bgFolderNote", { folder: t.backgroundFolder })}</li>` : ""
	].filter(Boolean).join("");
	return `<div class="vn-io-instructions">
            <p><i class="fas fa-check-circle" style="color:var(--vn-success)"></i>
            ${game.i18n.format("vn.dialog.exportFileSaved", { moduleId: e })}</p>
            ${r ? `<ul style="margin:4px 0 8px;padding-left:1.4em;font-size:0.85em">${r}</ul>` : ""}
            <p>${game.i18n.localize("vn.dialog.addToModuleJson")}</p>
            <div class="vn-io-snippet-wrapper">
                <pre class="vn-io-snippet" id="vn-io-snippet-text">${E(n)}</pre>
                <button type="button" class="vn-btn vn-btn-xs vn-io-copy-btn" id="vn-io-copy-snippet">
                    <i class="fas fa-copy"></i> ${game.i18n.localize("vn.dialog.btnCopySnippet")}
                </button>
            </div>
            <p class="vn-io-hint"><i class="fas fa-triangle-exclamation"></i>
            ${game.i18n.localize("vn.dialog.moduleJsonRestartNote")}</p>
        </div>`;
}
function $(e) {
	return `<div class="vn-empty-hint">${game.i18n.localize(e)}</div>`;
}
function Cr(e, t) {
	return `<i class="fas fa-triangle-exclamation"></i> ${game.i18n.format(`vn.dialog.libraryWarn.${e}`, { title: E(t) })}`;
}
function wr(e, { missing: t = [], unknown: n = [] } = {}) {
	let r = (e, t) => e.length ? `<details class="vn-io-resource-list" open>
        <summary>${game.i18n.format(t, { count: e.length })}</summary>
        <ul>${e.slice(0, 100).map((e) => `<li>${E(e)}</li>`).join("")}${e.length > 100 ? "<li>…</li>" : ""}</ul>
    </details>` : "";
	return `<div style="padding:6px 0">${e.filter(Boolean).map((e) => `<p style="margin:4px 0">${E(e)}</p>`).join("")}
        ${r(t, "vn.dialog.ioMissing")}${r(n, "vn.dialog.ioUnchecked")}</div>`;
}
function Tr(e) {
	return `<p>${game.i18n.format("vn.folders.importChoiceMsg", { count: e })}</p>`;
}
var Er = "<i class=\"fas fa-spinner fa-spin\"></i>";
function Dr(e = !1) {
	return `<i class="fas ${e ? "fa-check" : "fa-copy"}"></i> ${game.i18n.localize(e ? "vn.dialog.btnCopied" : "vn.dialog.btnCopySnippet")}`;
}
// scripts/visual-dialog/dialog/vn-adventure-io-manager.ts
var Or = class e {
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
		let t = "";
		try {
			t = game.settings.get("player-queue", "nameplateImage") || "";
		} catch {}
		return hr({
			exportList: this._buildIOPresetGroups(e, "exp", !0, this.groupMode),
			empty: e.length === 0,
			mode: this._loadMode(),
			groupMode: this.groupMode,
			viewMode: this.viewMode,
			modules: [...game.modules.values()],
			nameplate: t,
			backgroundFolder: yn.getCustomFolder() || ""
		});
	}
	_buildIOPresetGroups(e, t, n = !1, r = "scenes") {
		return dr(Q.selectionGroups(e, r), t, n, this.viewMode);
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
			let e = await O.getAll();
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
		t && (this.foundModules.length ? (t.innerHTML = vr(this.foundModules, this.selectedModuleId), this._attachModuleLoadListeners(e)) : t.innerHTML = $("vn.dialog.noModulesFound"));
	}
	_renderSetHint(e) {
		let t = e.querySelector("#vn-io-set-hint");
		if (!t) return;
		if (!e.querySelector("#vn-io-module-id")?.value?.trim()) {
			t.innerHTML = "";
			return;
		}
		let n = e.querySelector("#vn-io-set-name")?.value?.trim() || game.i18n.localize("vn.io.defaultSetName"), r = this.existingSets.find((e) => Q.sameSetName(e.name, n));
		t.innerHTML = yr(this.existingSets, n, r);
	}
	_renderImportSets(e) {
		let t = e.querySelector("#vn-io-import-sets");
		t && (this.moduleSets.length < 2 ? (t.hidden = !0, t.innerHTML = "") : (t.hidden = !1, t.innerHTML = br(this.moduleSets, this.selectedSetIndex)));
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
		let t = this.moduleSets[e], n = {}, r = O.sanitizeImport(t?.presets ?? [], n), i = t?.report ?? n;
		this.importWarning = i.invalid || i.duplicates || i.excess ? game.i18n.format("vn.dialog.importPartial", i) : "", this.importWarning && ui.notifications.warn(this.importWarning), this.modulePresets = [...new Map(r.map((e) => [e.id, e])).values()], this.moduleFolders = t?.folders ?? [];
	}
	_renderImportPresets(e, t = !1) {
		let n = e.querySelector("#vn-io-import-presets"), r = e.querySelector("#vn-io-import-footer");
		if (!n) return;
		let i = this.importSource?.kind === "file", a = e.querySelector("#vn-io-replace");
		if (a.hidden = !i || !this.modulePresets.length, a.open = !1, e.querySelector("#vn-io-import-summary").textContent = "", !this.modulePresets.length) {
			n.innerHTML = this.importSource ? $("vn.dialog.noPresetsInModule") : "", r && (r.hidden = !0);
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
			status: Q.moduleStatus(e.id)
		})).filter(({ adv: t, status: n }) => (!this.libraryActiveOnly || n === "active") && (!e || [
			t.title,
			t.id,
			t.author
		].some((t) => t.toLowerCase().includes(e)))).sort((e, n) => t[e.status] - t[n.status] || e.adv.title.localeCompare(n.adv.title));
	}
	_renderLibrary(e) {
		let t = e.querySelector("#vn-io-lib-list"), n = e.querySelector("#vn-io-lib-summary");
		if (!t || !n) return;
		let r = this.library ?? [], i = (e) => r.filter((t) => Q.moduleStatus(t.id) === e).length;
		n.textContent = r.length ? game.i18n.format("vn.dialog.librarySummary", {
			total: r.length,
			active: i("active"),
			inactive: i("inactive"),
			missing: i("missing")
		}) : "";
		let a = this._libraryAdventures();
		t.innerHTML = a.length ? xr(a, this.importSource) : $(r.length ? "vn.dialog.libraryNothing" : "vn.dialog.libraryEmpty");
	}
	_renderImportWarn(e) {
		let t = e.querySelector("#vn-io-import-warn");
		if (!t) return;
		let n = this.importSource?.kind === "library" ? Q.moduleStatus(this.importSource.id) : "active";
		t.hidden = n === "active", t.innerHTML = t.hidden ? "" : Cr(n, this.importSource.title);
	}
	async _toggleLibrary(e) {
		let t = e.querySelector("#vn-io-library");
		if (t) {
			if (!t.hidden) t.hidden = !0;
			else {
				t.hidden = !1;
				try {
					this.library = await Q.readLibrary();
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
		n.disabled = !0, n.innerHTML = Er;
		let i = ++this.loadVersion, a = await Q.fetchLibrarySets(r);
		i === this.loadVersion && (this.importSource = {
			kind: "library",
			id: r.id,
			title: r.title
		}, this.selectedModuleId = null, this.moduleSets = a, this._selectImportSet(0), this.foundModules.length && this._renderModulesList(e), this._renderLibrary(e), this._renderImportSets(e), this._renderImportWarn(e), this._renderImportPresets(e));
	}
	async _applyNameplate(e) {
		e && (await game.settings.set(f, "nameplateImage", e), De(e), ui.notifications.info(game.i18n.localize("vn.dialog.nameplateInstalled")));
	}
	async _applyBackgroundFolder(e) {
		e && (await game.settings.set(f, "backgroundFolder", e), ui.notifications.info(game.i18n.format("vn.dialog.folderInstalled", { folder: e })));
	}
	_attachModuleLoadListeners(e) {
		e.querySelectorAll(".vn-io-load-module").forEach((t) => {
			t.addEventListener("click", async (n) => {
				n.preventDefault();
				let r = t.dataset.moduleId, i = this.foundModules.find((e) => e.id === r);
				if (!i) return;
				t.disabled = !0, t.innerHTML = Er;
				let a = ++this.loadVersion, o = await Q.fetchSets(r, i.presetsFile);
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
		return n && ze(n) === t ? n : t;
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
		t && O.getSorted().then((n) => {
			if (!t.isConnected) return;
			let r = [...t.querySelectorAll(".vn-io-preset-cb")], i = new Set(r.filter((e) => e.checked).map((e) => e.value));
			t.innerHTML = n.length ? this._buildIOPresetGroups(n, "exp", !0, this.groupMode) : $("vn.dialog.noPresetsToExport"), i.size !== r.length && (t.querySelectorAll(".vn-io-preset-cb").forEach((e) => {
				e.checked = i.has(e.value);
			}), this._syncAllGroupCbs(t)), this._updateIOExportCounter(e);
		});
	}
	async _promptFolderImportChoice(e) {
		if (!e.length) return { importFolders: !1 };
		let t = await T({
			window: { title: game.i18n.localize("vn.folders.importChoiceTitle") },
			classes: ["vn-confirm-dialog"],
			content: Tr(e.length),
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
		}), e.querySelectorAll(".vn-io-check-all").forEach((t) => {
			t.addEventListener("click", (n) => {
				n.preventDefault();
				let r = t.dataset.section, i = r === "export" ? "#vn-io-export-list" : "#vn-io-import-presets", a = e.querySelector(i);
				a?.querySelectorAll(".vn-io-preset-cb").forEach((e) => {
					e.checked = !0;
				}), this._syncAllGroupCbs(a), r === "export" ? this._updateIOExportCounter(e) : this._updateIOImportCounter(e);
			});
		}), e.querySelectorAll(".vn-io-uncheck-all").forEach((t) => {
			t.addEventListener("click", (n) => {
				n.preventDefault();
				let r = t.dataset.section, i = r === "export" ? "#vn-io-export-list" : "#vn-io-import-presets", a = e.querySelector(i);
				a?.querySelectorAll(".vn-io-preset-cb").forEach((e) => {
					e.checked = !1;
				}), this._syncAllGroupCbs(a), r === "export" ? this._updateIOExportCounter(e) : this._updateIOImportCounter(e);
			});
		});
		let n = e.querySelector("#vn-io-export-list");
		n && !n._ioListenerSet && (n._ioListenerSet = !0, n.addEventListener("change", (t) => {
			let n = t.target;
			n.classList.contains("vn-io-group-cb") ? n.closest(".vn-io-scene-group")?.querySelectorAll(".vn-io-preset-cb").forEach((e) => {
				e.checked = n.checked;
			}) : n.classList.contains("vn-io-preset-cb") && this._syncGroupCb(n.closest(".vn-io-scene-group")), this._updateIOExportCounter(e);
		}));
		let r = e.querySelector("#vn-io-import-presets");
		r && !r._ioListenerSet && (r._ioListenerSet = !0, r.addEventListener("change", (t) => {
			let n = t.target;
			n.classList.contains("vn-io-group-cb") ? n.closest(".vn-io-scene-group")?.querySelectorAll(".vn-io-preset-cb").forEach((e) => {
				e.checked = n.checked;
			}) : n.classList.contains("vn-io-preset-cb") && this._syncGroupCb(n.closest(".vn-io-scene-group")), this._updateIOImportCounter(e);
		})), this._updateIOExportCounter(e);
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
					n && (n.dataset.raw = e, n.value = ze(e));
				}
			}).browse(r);
		});
		let t = e.querySelector("#vn-io-module-id");
		t?.addEventListener("change", async () => {
			let n = t.value.trim();
			if (this.existingSets = [], this._renderSetHint(e), !n) return;
			let r = await Q.readSets(n);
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
		let n = await O.getAll();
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
			let { created: o, sets: s } = await Q.exportToModule(n.presets, t, a, { full: n.full });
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
		t && (Q.exportToFile(t.presets, { full: t.full }), ui.notifications.info(game.i18n.format("vn.dialog.downloadingPresets", { count: t.presets.length })));
	}
	async _importFile(e, t) {
		let n = ++this.loadVersion;
		this._clearImport(e);
		try {
			let { presets: r, folders: i, report: a } = await Q.readImportFile(t);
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
		let n = await O.getAll(), r = Object.values(n), i = JSON.stringify(n), a = e.filter((e) => Object.hasOwn(n, e.id)).length, o = game.i18n.format("vn.dialog.ioReplaceSummary", {
			total: r.length,
			retained: a,
			removed: r.length - a,
			final: e.length
		}), s = await T({
			window: { title: game.i18n.localize("vn.dialog.ioReplaceCollection") },
			classes: ["vn-confirm-dialog", "vn-io-confirm"],
			content: wr([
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
		return s === "backup" && Q.exportToFile(r, { full: !0 }), s === "replace" ? i : null;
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
			let n = await lr(r);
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
			let { fresh: c, dupes: l } = await Q.classifyImport(r), u = "new-only";
			if (l.length || n.missing.length || n.unknown.length) {
				let e = game.i18n.format("vn.dialog.ioImportSummary", {
					fresh: c.length,
					dupes: l.length
				});
				if (u = await T({
					window: { title: game.i18n.localize("vn.dialog.importPresetsDialogTitle") },
					classes: ["vn-confirm-dialog", "vn-io-confirm"],
					content: wr([e], n),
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
		let i = t.length === this.modulePresets.length, a = await this._promptFolderImportChoice(i ? n : cr(t, n));
		if (a === null) return;
		let o = await Q.mergeImport(t, !1, a, r);
		ui.notifications.info(game.i18n.format("vn.dialog.importedPresets", { count: o })), this._hooks.onImported?.(e), this.refreshExportList(e);
	}
	_scanModules(e) {
		this.loadVersion++, this.foundModules = Q.scanModules(), this._clearImport(e);
	}
	_clearImport(e) {
		this.selectedModuleId = null, this.importSource = null, this.moduleSets = [], this._selectImportSet(0), this._renderModulesList(e), this._renderLibrary(e), this._renderImportSets(e), this._renderImportWarn(e), this._renderImportPresets(e);
	}
	_showExportInstructions(e, t = {}) {
		let n = Q.moduleJsonSnippet(t), r = new foundry.applications.api.DialogV2({
			window: {
				title: game.i18n.localize("vn.dialog.exportDoneTitle"),
				icon: "fas fa-check-circle"
			},
			classes: ["vn-instructions-dialog"],
			position: { width: 520 },
			content: Sr(e, t, n),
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
				t && (t.innerHTML = Dr(!0), setTimeout(() => {
					t.innerHTML = Dr();
				}, 2e3));
			});
		}), r.render({ force: !0 });
	}
}, kr = ["initialEntrance", "characterEntrance"], Ar = class e {
	_getState;
	_actions;
	_favorites;
	tabs;
	_characters;
	_dialog;
	_scaleDialog;
	_dialogAbortCtrl;
	_pendingFlipped;
	_pendingScales;
	_pendingSpeakers;
	_stepEdit = null;
	_showToken;
	_baseTitle;
	constructor({ getState: e, actions: t, favorites: n, tabs: r = {} }) {
		this._getState = e, this._actions = t, this._favorites = n, this.tabs = {
			background: r.background ?? new yn("player-queue"),
			effects: r.effects ?? new xn(),
			overlays: r.overlays ?? new Ln(),
			music: r.music ?? new zn(),
			presets: r.presets ?? new sr(),
			adventureIO: r.adventureIO ?? new Or()
		}, this._characters = new gn(n), this._dialog = null, this._scaleDialog = null, this._dialogAbortCtrl = null, this._pendingFlipped = null, this._pendingScales = null, this._pendingSpeakers = null;
	}
	get dialog() {
		return this._dialog;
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
		this._dialog || (await this.editSceneDialog(), await new Promise((e) => requestAnimationFrame(e)));
		let r = this._dialog;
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
		let t = new D(), n = /* @__PURE__ */ new Set();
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
	static _DIALOG_SIZE_KEY = "player-queue.vn-dialog-size";
	static _STEP_EDIT_TAB_KEY = "player-queue.vn-step-edit-tab";
	async _show(t, n = !1) {
		this.close();
		let r = this._showToken;
		this._pendingFlipped = null, this._pendingScales = null, this._pendingSpeakers = null, this._stepEdit = null, this._dialogAbortCtrl = new AbortController(), this._characters.reset(this._dialogAbortCtrl.signal);
		let i = (globalThis.canvas?.tokens?.placeables ?? []).filter((e) => !!e.actor);
		await this.tabs.background.restoreLastPath(), await this._favorites.load();
		let a = n ? [] : await O.getSorted();
		if (r !== this._showToken) return;
		let o = n ? "" : this.tabs.presets.generateTab(a), s = n ? "" : this.tabs.adventureIO.generateTab(a), c = t ? {} : Ie(), l = this._generateContent(i, t ? this.state : null, o, s, c, n), u = je(e._DIALOG_SIZE_KEY), d = (u?.width ?? 0) >= 600 && (u?.height ?? 0) >= 400 ? {
			width: u.width,
			height: u.height
		} : {
			width: 1050,
			height: 840
		}, f = !n && !!game.settings.get("player-queue", "keepSceneEditorOpen"), p = (e) => game.i18n.localize(e);
		this._baseTitle = p(n ? "settingsApp.sections.sceneDefaults.title" : t ? "vn.dialog.editTitle" : "vn.dialog.createTitle");
		let m = n ? [{
			action: "save-defaults",
			label: p("settingsApp.sceneDefaultsSave"),
			icon: "fas fa-floppy-disk",
			default: !0,
			callback: (e, t, n) => this._saveDefaults(n)
		}] : [{
			action: "create",
			label: p(t ? "vn.dialog.btnUpdate" : "vn.dialog.btnCreate"),
			icon: t ? "fas fa-sync" : "fas fa-play",
			default: !0,
			callback: (e, t, n) => {
				this._applyScene(n, !1);
			}
		}, {
			action: "background-only",
			label: p(t ? "vn.dialog.btnRemoveCharacters" : "vn.dialog.btnBackgroundOnly"),
			icon: "fas fa-image",
			callback: (e, t, n) => {
				this._applyScene(n, !0);
			}
		}];
		m.push({
			action: "cancel",
			label: p("vn.dialog.btnCancel"),
			icon: "fas fa-times"
		});
		let h = new foundry.applications.api.DialogV2({
			classes: [
				"vn-scene-window",
				"vn-scene-window--tabs",
				...t ? ["vn-scene-window--edit"] : []
			],
			window: {
				title: this._baseTitle,
				icon: n ? "fas fa-sliders" : t ? "fas fa-edit" : "fas fa-theater-masks",
				resizable: !0,
				minimizable: f
			},
			position: d,
			form: { closeOnSubmit: !f && !n },
			submit: (e, t) => {
				if (e === "cancel" && (f || n)) return t.close({ submitted: !0 });
			},
			content: l,
			buttons: m
		});
		h.addEventListener("render", () => {
			this._dialog === h && (this._attachMaximizeButton(h.element), this._setupInteractions(h.element, t, c, n));
		}), h.addEventListener("close", () => {
			let { width: t, height: n } = h.position ?? {};
			Number(t) >= 600 && Number(n) >= 400 && Nt(e._DIALOG_SIZE_KEY, {
				width: t,
				height: n
			}), this._dialog === h && (this.tabs.presets.dispose(h.element), this.tabs.overlays.dispose(), this._dialog = null, this._dialogAbortCtrl?.abort(), this._dialogAbortCtrl = null, this._characters.reset());
		}), this._dialog = h, await h.render({ force: !0 });
	}
	close() {
		this._showToken = (this._showToken ?? 0) + 1;
		let e = this._dialog;
		this._dialog = null, e && (this.tabs.presets.dispose(e.element), this.tabs.overlays.dispose()), this._dialogAbortCtrl?.abort(), this._dialogAbortCtrl = null, this._characters.reset();
		try {
			e?.close();
		} catch {}
	}
	_applyScene(e, t) {
		let n = e.element, r = n.querySelector(".vn-scene-dialog--tabs").dataset.mode === "edit" && this.state.isActive;
		this._handleSubmit(n, r, t) === !1 || e.options.form.closeOnSubmit || (t && this._characters.moveTokensToPositions(n, this.state), r || this._setMode(e, !0));
	}
	_setMode(e, t) {
		let n = e.element, r = n.querySelector(".vn-scene-dialog--tabs");
		r.dataset.mode = t ? "edit" : "create", n.classList.toggle("vn-scene-window--edit", t);
		let i = (e) => game.i18n.localize(e);
		this._baseTitle = i(t ? "vn.dialog.editTitle" : "vn.dialog.createTitle"), this._syncTitle(r.dataset.tab), e.window?.icon && (e.window.icon.className = t ? "window-icon fas fa-edit fa-fw" : "window-icon fas fa-theater-masks fa-fw");
		let a = n.querySelector(".form-footer button[data-action=\"create\"]");
		a.querySelector("i").className = t ? "fas fa-sync" : "fas fa-play", a.querySelector("span").textContent = i(t ? "vn.dialog.btnUpdate" : "vn.dialog.btnCreate");
		let o = n.querySelector(".form-footer button[data-action=\"background-only\"]");
		o.querySelector("span").textContent = i(t ? "vn.dialog.btnRemoveCharacters" : "vn.dialog.btnBackgroundOnly"), this._syncFooter(n, r.dataset.tab);
	}
	sceneClosed() {
		let e = this._dialog;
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
			await _e(this._gatherDialogPayload(e.element));
		} catch (e) {
			console.error(`${f} | Could not save scene defaults`, e), ui.notifications.error(game.i18n.localize("settingsApp.saveFailed"));
			return;
		}
		ui.notifications.info(game.i18n.localize("settingsApp.sceneDefaultsSaved")), await e.close({ submitted: !0 });
	}
	_attachMaximizeButton(e) {
		let t = e.querySelector(".window-header");
		if (!t || t.querySelector("[data-action=\"vn-toggle-maximize\"]")) return;
		let n = e.ownerDocument.createElement("button");
		n.type = "button", n.dataset.action = "vn-toggle-maximize";
		let r = (e) => {
			let t = game.i18n.localize(e ? "vn.dialog.restoreSize" : "vn.dialog.maximize");
			n.className = `header-control icon fa-solid ${e ? "fa-compress" : "fa-expand"}`, n.dataset.tooltip = t, n.setAttribute("aria-label", t);
		};
		r(!1), t.querySelector("[data-action=\"close\"]").before(n);
		let i = this._dialogAbortCtrl.signal;
		n.addEventListener("click", () => r(e.classList.toggle("vn-scene-window--maximized")), { signal: i });
		let a = (t) => {
			e.classList.contains("vn-scene-window--maximized") && !t.target.closest(".header-control") && t.stopImmediatePropagation();
		};
		t.addEventListener("pointerdown", a, {
			capture: !0,
			signal: i
		}), t.addEventListener("dblclick", a, {
			capture: !0,
			signal: i
		});
	}
	_setupInteractions(e, t, n = {}, r = !1) {
		this._characters.attachListeners(e, { saveNameplatePreferences: !r }), this.tabs.background.attachListeners(e);
		let i = e.querySelector(".form-footer button[data-action=create]");
		i && !r && i.insertAdjacentHTML("beforeend", `<small class="vn-private-label"> · ${game.i18n.localize("vn.dialog.gmOnlyLabel")}</small>
                <small class="vn-public-label"> · ${game.i18n.localize("vn.dialog.publicAudience")}</small>`);
		let a = e.querySelector(".vn-tab-panel[data-tab=\"frame\"]");
		a?.addEventListener("input", (e) => fe(e.target)), a?.querySelector("[data-frame-control=\"tintColor\"]")?.addEventListener("change", (e) => Oe(e.target)), a?.querySelector(".vn-frame-reset")?.addEventListener("click", () => C(a, be)), a?.querySelector(".vn-framing-reset")?.addEventListener("click", (e) => C(e.currentTarget.closest("[data-frame-group=\"framing\"]"), { frame: l }));
		for (let t of [
			"change",
			"input",
			"click"
		]) a?.addEventListener(t, () => this._previewFrame(e));
		if (ue(e, { signal: this._dialogAbortCtrl?.signal }), this.tabs.effects.attachListeners(e), this.tabs.overlays.attachListeners(e, { getBackground: () => this.tabs.background.readState(e).background }), this.tabs.music.attachListeners(e), this._setupTabs(e), !t && n.leftIds && (this._characters.applyPreset(e, n), this._pendingFlipped = n.flipped ?? null, this._pendingScales = n.portraitScales ?? null), !r && (this.tabs.presets.attachListeners(e, {
			sceneLifetime: () => this._actions.sceneLifetime?.(),
			gatherState: (e) => this._gatherDialogState(e),
			applyPreset: async (e, t) => {
				await this._canReplaceStep() && (this.endStepEdit(e), this.applyPreset(e, _(t)));
			},
			launchScene: async (t, n = null, r = !1, i) => {
				let a = this._dialog;
				if (!await this._canReplaceStep()) return;
				let o = r || !!e.querySelector("#vn-gm-only-toggle")?.checked;
				if (await this._actions.launchPreset(t, {
					stepIndex: n,
					gmOnly: o,
					stateId: i
				}) && this._dialog === a) {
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
		}), this.tabs.adventureIO.attachListeners(e, { onImported: (e) => this.tabs.presets.refresh(e) }), this._syncFooter(e, "characters"), this._setupStepEditBanner(e), t && this.state.isActive)) {
			this.syncPrivacy();
			let t = this._dialogAbortCtrl.signal;
			requestAnimationFrame(() => {
				!t.aborted && e.isConnected && (this._characters.moveTokensToPositions(e, this.state), this._setDefaults(e));
			});
		}
	}
	syncPrivacy() {
		let e = this._dialog?.element?.querySelector(".vn-scene-dialog--tabs[data-mode=\"edit\"]");
		e && (e.querySelector("#vn-gm-only-toggle").checked = this._actions.isPrivate?.() ?? !1);
	}
	_setupTabs(t) {
		t.querySelectorAll(".vn-tab-btn").forEach((n) => {
			n.addEventListener("click", (r) => {
				r.preventDefault();
				let i = n.dataset.tab;
				t.querySelectorAll(".vn-tab-btn").forEach((e) => e.classList.remove("active")), t.querySelectorAll(".vn-tab-panel").forEach((e) => e.classList.remove("active")), n.classList.add("active"), t.querySelector(`.vn-tab-panel[data-tab="${i}"]`)?.classList.add("active");
				let a = t.querySelector(".vn-scene-dialog--tabs");
				a && (a.dataset.tab = i), this._stepEdit && !e._NO_APPLY_TABS.has(i) && Nt(e._STEP_EDIT_TAB_KEY, i), i === "frame" && this._previewFrame(t), i === "overlays" && this.tabs.overlays.refreshBackdrop(t), this._syncTitle(i), this._syncFooter(t, i);
			});
		});
	}
	static _NO_APPLY_TABS = /* @__PURE__ */ new Set(["presets", "adventure-io"]);
	_previewFrame(e) {
		let t = e.querySelector(".vn-frame-screen");
		if (!t) return;
		let { background: n } = this.tabs.background.readState(e), { frame: r, backgroundOverlay: i, vignette: a } = Ee(e);
		t.style.aspectRatio = innerWidth + " / " + innerHeight, t.style.backgroundColor = r.matte, t.style.setProperty("--vn-frame-bars", r.bars + "%");
		let o = t.querySelector(".vn-frame-image"), l = yn.isVideo(n || "");
		if (l) {
			let e = o.querySelector("video");
			e || (e = document.createElement("video"), e.muted = !0, e.preload = "metadata", o.append(e)), e.getAttribute("src") !== n && (e.src = n), e.style.objectFit = r.fit;
		} else o.replaceChildren();
		o.style.backgroundImage = !l && n && n !== "none" ? "url(" + JSON.stringify(n) + ")" : "none", o.style.backgroundSize = r.fit, o.style.transform = `translate(${r.x}%, ${r.y}%) scale(${r.scale / 100})`;
		let u = r.blur * t.clientWidth / innerWidth, d = s({
			...r,
			blur: u
		}, c(r.temperature));
		o.style.filter = i ? (d === "none" ? "" : d) + " brightness(.55)" : d, t.classList.toggle("has-vignette", !!a);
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
		this._beginEdit(e, _(Lt(t, n)), {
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
			let n = je(e._STEP_EDIT_TAB_KEY);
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
			let s = await O.load(r.presetId), c = s?.steps?.findIndex((e) => e.id === r.stepId) ?? -1;
			!i && c >= 0 && ui.notifications.info(game.i18n.format("vn.sequence.stepUpdated", { n: c + 1 }));
			let l = c >= 0 && i && s.steps[c + i];
			this.endStepEdit(e), l ? (this.applyPreset(e, r.draft), [this._pendingFlipped, this._pendingScales, this._pendingSpeakers] = r.transforms, await this.tabs.presets.showStep(e, r.presetId, l.id, "load")) : (e.querySelector(".vn-tab-btn[data-tab=\"presets\"]")?.click(), await this.tabs.presets.showStep(e, r.presetId, r.stepId));
		}), e.querySelector(".vn-edit-banner-cancel")?.addEventListener("click", (t) => {
			t.preventDefault();
			let n = this._stepEdit;
			n && (this.applyPreset(e, n.draft), [this._pendingFlipped, this._pendingScales, this._pendingSpeakers] = n.transforms, this.endStepEdit(e), e.querySelector(".vn-tab-btn[data-tab=\"presets\"]")?.click(), n.whole ? this.tabs.presets.showPreset(e, n.presetId) : this.tabs.presets.showStep(e, n.presetId, n.stepId));
		});
	}
	_syncTitle(e) {
		let t = {
			presets: "vn.dialog.titlePresets",
			"adventure-io": "vn.dialog.titleIO"
		}[e], n = this._dialog?.window?.title;
		n && (n.textContent = t ? game.i18n.localize(t) : this._baseTitle);
	}
	_setDefaults(e) {
		let t = this.state;
		this._setEntrances(e, t), this.tabs.background.applyState(e, t), C(e, t), this.tabs.effects.applyState(e, t), this.tabs.overlays.applyState(e, t), this._characters.applyDefaults(e, t), this.tabs.music.applyState(e, t);
	}
	applyPreset(e, t) {
		let n = Te(t);
		this._setEntrances(e, n), this._pendingFlipped = n.flipped || {}, this._pendingScales = n.portraitScales || {}, this._pendingSpeakers = n.speakers || {}, this._characters.applyPreset(e, n), this.tabs.background.applyState(e, n), C(e, n), this.tabs.effects.applyState(e, n), this.tabs.overlays.applyState(e, n), this.tabs.music.applyState(e, n);
	}
	_gatherSpeakers(e) {
		let t = this._pendingSpeakers ?? (this.state.isActive ? this.state.speakers : null);
		return Object.fromEntries(D.POSITIONS.map((n) => {
			let r = t?.[n] ?? null;
			return [n, r && e[n].includes(r) ? r : null];
		}));
	}
	_gatherDialogState(e) {
		let t = new D();
		return t.fromPayload(this._gatherDialogPayload(e)), t;
	}
	_gatherDialogPayload(e, { backgroundOnly: t = !1 } = {}) {
		let n = sn(e, { backgroundOnly: t }), { ids: r, portraitImages: i, portraitNames: a, visibility: o, charFx: s, charFxSettings: c, portraitNameplates: l } = n, u = this._pendingScales ?? (this.state.isActive ? this.state.portraitScales : {}), d = this._pendingFlipped ?? this.state.flipped, f = n.remap(u), p = n.remap(d);
		return Se({
			leftIds: r.left,
			centerIds: r.center,
			rightIds: r.right,
			...this.tabs.background.readState(e),
			...Ee(e),
			...this._gatherEntrances(e),
			...this.tabs.effects.readState(e),
			...this.tabs.overlays.readState(e),
			portraitScale: this.state.portraitScale,
			portraitScales: f,
			speakers: this._gatherSpeakers(r),
			visibility: o,
			charFx: s,
			charFxSettings: c,
			portraitNameplates: l,
			...this.tabs.music.readState(e),
			flipped: Object.fromEntries(Object.entries(p).filter(([, e]) => e)),
			portraitImages: i,
			portraitNames: a,
			presetActors: [...e.querySelectorAll("#scene-participants .vn-token-option")].map((e) => e.dataset.actorId ? `actor-${e.dataset.actorId}` : e.dataset.tokenId || null).filter(Boolean)
		});
	}
	openScaleDialog() {
		if (!game.user.isGM) return;
		if (this._scaleDialog) try {
			this._scaleDialog.close();
		} catch {}
		let e = Math.round(this.state.portraitScale * 100), t = [
			50,
			75,
			100,
			125,
			150,
			200
		], n = Ot((e) => this._actions.setPortraitScale(e / 100, !1), 30), r = new foundry.applications.api.DialogV2({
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
                <div class="vn-scale-header"><label>${game.i18n.localize("vn.dialog.scaleLabel")}</label><span class="vn-scale-value" id="scale-value">${e}%</span></div>
                <input type="range" id="portrait-scale-slider" name="scaleSlider" min="50" max="200" step="5" value="${e}">
                <div class="vn-scale-presets">${t.map((t) => `<button type="button" class="vn-btn vn-scale-preset ${t === e ? "active" : ""}" data-scale="${t}">${t}%</button>`).join("")}</div>
            </div>`,
			buttons: [{
				action: "apply",
				label: game.i18n.localize("vn.dialog.btnApplyForAll"),
				icon: "fas fa-check",
				default: !0,
				callback: (e, t) => this._actions.setPortraitScale(parseInt(t.form.elements.namedItem("scaleSlider").value) / 100, !0)
			}, {
				action: "cancel",
				label: game.i18n.localize("vn.dialog.btnCancel"),
				icon: "fas fa-times"
			}]
		});
		r.addEventListener("render", () => {
			let e = r.element, t = e.querySelector("#portrait-scale-slider"), i = e.querySelector("#scale-value");
			t?.addEventListener("input", () => {
				i.textContent = t.value + "%", n(parseInt(t.value)), e.querySelectorAll(".vn-scale-preset").forEach((e) => e.classList.toggle("active", e.dataset.scale === t.value));
			}), e.querySelectorAll(".vn-scale-preset").forEach((n) => {
				n.addEventListener("click", (r) => {
					r.preventDefault();
					let a = parseInt(n.dataset.scale);
					t.value = String(a), i.textContent = a + "%", this._actions.setPortraitScale(a / 100, !1), e.querySelectorAll(".vn-scale-preset").forEach((e) => e.classList.remove("active")), n.classList.add("active");
				});
			});
		}), r.addEventListener("close", () => {
			n.cancel(), this._scaleDialog === r && (this._scaleDialog = null);
		}), this._scaleDialog = r, r.render({ force: !0 });
	}
	_gatherEntrances(e) {
		return Object.fromEntries(kr.map((t) => [t, k.resolveEntrance(e.querySelector(`[name="${t}"]`)?.value)]));
	}
	_setEntrances(e, t) {
		for (let n of kr) {
			let r = e.querySelector(`[name="${n}"]`);
			r && (r.value = k.resolveEntrance(t[n]));
		}
	}
	_entrancesHTML(e) {
		return `<fieldset class="vn-entrances">
            <legend><i class="fas fa-person-walking-arrow-right"></i> ${game.i18n.localize("vn.entrance.title")}</legend>
            ${kr.map((t) => `<label class="vn-entrance-field">
                <span>${game.i18n.localize(`vn.entrance.${t}`)}</span>
                <select name="${t}" title="${game.i18n.localize(`vn.entrance.${t}Hint`)}">
                    ${k.ENTER_TYPES.map((n) => `<option value="${n}"${k.resolveEntrance(e?.[t]) === n ? " selected" : ""}>${game.i18n.localize(`vn.entrance.types.${n}`)}</option>`).join("")}
                </select>
            </label>`).join("")}
        </fieldset>`;
	}
	_generateContent(e, t, n = "", r = "", i = {}, a = !1) {
		let o = t ?? {
			...zt,
			...i,
			frame: {
				...zt.frame,
				...i.frame
			}
		}, s = o.background || null, c = o.particleEffect || "none", l = o.visualEffect || "none", d = u(o), f = o.soundCues || [];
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
                    ${ke(o)}
                </div>
            </div>
            <div class="vn-tab-panel" data-tab="effects">
                ${this.tabs.effects.generateTab(c, l, o)}
            </div>
            ${a ? "" : `<div class="vn-tab-panel" data-tab="overlays">
                ${this.tabs.overlays.generateTab(o.overlays, o.lights)}
            </div>`}
            <div class="vn-tab-panel" data-tab="music">
                ${this.tabs.music.generateTab(d, f)}
            </div>
            ${a ? "" : `<div class="vn-tab-panel" data-tab="presets">${n}</div>
            <div class="vn-tab-panel" data-tab="adventure-io">${r}</div>`}
        </div>`;
	}
};
export { Ar as VNDialogBuilder };
