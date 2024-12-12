export class Measurement {
    // Conversion map for units to their factors
    public static unitConversionMap: { [unit: string]: number } = {
        'mm': 1,
        'cm': 10,
        'm': 1000,
        'in': 25.4,
        'ft': 304.8,
        'yd': 914.4,
        'px': 1 / 25.4 // Assuming 96 DPI, 1 inch = 96 pixels, so 1 pixel = 1/96 inch = 1/25.4 mm
    };

    // Parse a measurement string and return the numeric value as mm
    public static toMM(value: string): number {
        const match = value.match(/([\d.]+)([a-zA-Z]+)/);
        if (match) {
            const [, num, unit] = match;
            return parseFloat(num) * (this.unitConversionMap[unit] || 1);
        }
        return parseFloat(value);
    }

    // Get the unit factor for a measurement string
    public static getUnitFactor(value: string): number {
        const match = value.match(/([\d.]+)([a-zA-Z]+)/);
        if (match) {
            const [, , unit] = match;
            return this.unitConversionMap[unit] || 1;
        }
        return 1;
    }

    // Get the unit string from a unit factor
    public static getUnitFromFactor(factor: number): string {
        for (const [unit, value] of Object.entries(this.unitConversionMap)) {
            if (value === factor) {
                return unit;
            }
        }
        return '';
    }

    // Get the unit part of a measurement value
    public static getUnit(value: string): string {
        const match = value.match(/[\d.]+([a-zA-Z]+)/);
        if (match) {
            return match[1];
        }
        return 'px'; // Assume pixels if no unit is specified
    }

    public static updateFromMM(value: string | null, mm: number): string {
        value = value ?? "0mm";
        return `${(mm * Measurement.getUnitFactor(value)).toFixed(2)}${Measurement.getUnit(value)}`;
    }

    public static deltaFromMM(value: string | null, deltaMM: number): string {
        value = value ?? "0mm";
        return `${((Measurement.toMM(value) + deltaMM) * Measurement.getUnitFactor(value)).toFixed(2)}${Measurement.getUnit(value)}`;
    }

}

