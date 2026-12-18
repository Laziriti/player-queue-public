import { t as e } from "./renderer-CemZsHSf.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/canvas/particle-worker.ts
var t = new e((e) => self.postMessage(e));
self.onmessage = (e) => t.handle(e.data);
