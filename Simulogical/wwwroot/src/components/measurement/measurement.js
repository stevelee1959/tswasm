export class Measurement {
    // Parse a measurement string and return the numeric value as mm
    static toMM(value) {
        const match = value.match(/([\d.]+)([a-zA-Z]+)/);
        if (match) {
            const [, num, unit] = match;
            return parseFloat(num) * (this.unitConversionMap[unit] || 1);
        }
        return parseFloat(value);
    }
    // Get the unit factor for a measurement string
    static getUnitFactor(value) {
        const match = value.match(/([\d.]+)([a-zA-Z]+)/);
        if (match) {
            const [, , unit] = match;
            return this.unitConversionMap[unit] || 1;
        }
        return 1;
    }
    // Get the unit string from a unit factor
    static getUnitFromFactor(factor) {
        for (const [unit, value] of Object.entries(this.unitConversionMap)) {
            if (value === factor) {
                return unit;
            }
        }
        return '';
    }
    // Get the unit part of a measurement value
    static getUnit(value) {
        const match = value.match(/[\d.]+([a-zA-Z]+)/);
        if (match) {
            return match[1];
        }
        return 'px'; // Assume pixels if no unit is specified
    }
    static updateFromMM(value, mm) {
        value = value ?? "0mm";
        return `${(mm * Measurement.getUnitFactor(value)).toFixed(2)}${Measurement.getUnit(value)}`;
    }
    static deltaFromMM(value, deltaMM) {
        value = value ?? "0mm";
        return `${((Measurement.toMM(value) + deltaMM) * Measurement.getUnitFactor(value)).toFixed(2)}${Measurement.getUnit(value)}`;
    }
}
// Conversion map for units to their factors
Measurement.unitConversionMap = {
    'mm': 1,
    'cm': 10,
    'm': 1000,
    'in': 25.4,
    'ft': 304.8,
    'yd': 914.4,
    'px': 1 / 25.4 // Assuming 96 DPI, 1 inch = 96 pixels, so 1 pixel = 1/96 inch = 1/25.4 mm
};
//# sourceMappingURL=measurement.js.map