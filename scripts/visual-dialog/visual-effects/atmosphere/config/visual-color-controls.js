import { COLOR_CORRECTION_CONTROLS } from '../../../scene/vn-frame-settings.js';

export const VISUAL_COLOR_CONTROLS = {
    visualBrightness: { ...COLOR_CORRECTION_CONTROLS.brightness, label: 'vn.frame.brightness' },
    visualContrast: { ...COLOR_CORRECTION_CONTROLS.contrast, label: 'vn.frame.contrast' },
    visualSaturation: { ...COLOR_CORRECTION_CONTROLS.saturation, label: 'vn.frame.saturation' },
    visualTemperature: { ...COLOR_CORRECTION_CONTROLS.temperature, label: 'vn.frame.temperature', unit: '' },
};
