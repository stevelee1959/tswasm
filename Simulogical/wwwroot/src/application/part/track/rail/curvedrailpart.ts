// wwwroot/application/track/rail/CurvedRailPart.ts

import { RailType, RailPart } from './railpart.js';

export class CurvedRailPart extends RailPart {
    radius: number;
    angle: number;
    distanceBetweenRails: number;

    constructor(type: RailType, radius: number, angle: number, distanceBetweenRails: number) {
        const [arcLength, effectiveRadius] = CurvedRailPart.calculateLengthAndRadius(type, radius, angle, distanceBetweenRails);
        super(type, arcLength);
        this.radius = effectiveRadius;
        this.angle = angle;
        this.distanceBetweenRails = distanceBetweenRails;
    }

    private static calculateLengthAndRadius(type: RailType, radius: number, angle: number, distanceBetweenRails: number): [number, number] {
        const offset = distanceBetweenRails / 2;
        let effectiveRadius = radius;

        if (type === RailType.Inner) {
            effectiveRadius -= offset;
        } else if (type === RailType.Outer) {
            effectiveRadius += offset;
        }

        // Calculate the arc length
        const arcLength = (Math.PI * effectiveRadius * angle) / 180;
        return [arcLength, effectiveRadius];
    }
}


