export function colorCorrectionFilters({ brightness = 100, contrast = 100, saturation = 100 }, temperatureFilter = '') {
    const filters = temperatureFilter ? [temperatureFilter] : [];
    if (brightness !== 100) filters.push(`brightness(${brightness}%)`);
    if (contrast !== 100) filters.push(`contrast(${contrast}%)`);
    if (saturation !== 100) filters.push(`saturate(${saturation}%)`);
    return filters;
}

export function temperatureSlopes(temperature) {
    return [1 + temperature * 0.002, 1 - temperature * 0.002];
}

export function temperatureFilter(temperature) {
    if (!temperature) return '';
    const [red, blue] = temperatureSlopes(temperature);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg"><filter id="temperature" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="${red}"/><feFuncB type="linear" slope="${blue}"/></feComponentTransfer></filter></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}#temperature")`;
}
