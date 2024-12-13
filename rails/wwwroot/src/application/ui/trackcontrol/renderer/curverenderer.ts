import { Curve } from "../../../layout/track/curve.js";
import { Renderer } from "../../renderer.js";

export class CurveRenderer implements Renderer {

    draw(ctx: CanvasRenderingContext2D, track: Curve): void {
        this.render(ctx, track, undefined, undefined);
    }

    private render(ctx: CanvasRenderingContext2D, track: Curve, x:number, y:number): boolean {
        const radius = track.part.radius;
        const angle = track.part.angle;
        const railWidth = track.part.range.scale.railWidth;
        const halfRailWidth = railWidth / 2;
        const distanceBetweenRails = track.part.range.scale.distanceBetweenRails;
        const sleeperLength = track.part.range.scale.sleeperLength;
        const sleeperWidth = track.part.range.scale.sleeperWidth;
        const sleeperGap = track.part.range.scale.sleeperGap;
        const trackLength = (Math.PI * radius * angle) / 180;

        // Determine the color based on selection
        const railColor = track.owner.selected ? 'red' : '#a9a9a9';
        const bevelColor = track.owner.selected ? 'red' : '#808080';
        const sleeperColor = track.owner.selected ? 'red' : '#654321';

        // Calculate the number of sleepers and the offset
        const numberOfSleepers = Math.floor((trackLength + sleeperGap) / (sleeperWidth + sleeperGap));
        const totalSleeperWidth = numberOfSleepers * sleeperWidth + (numberOfSleepers - 1) * sleeperGap;
        const offset = (trackLength - totalSleeperWidth) / 2;

        const testInShape = x & y;

        // Draw the sleepers using lines
        ctx.lineWidth = sleeperWidth;
        ctx.strokeStyle = sleeperColor; // Brown color for sleepers
        for (let i = 0; i < numberOfSleepers; i++) {
            const sleeperAngle = (offset + i * (sleeperWidth + sleeperGap)) / radius;
            const startX = track.x + (radius - sleeperLength / 2) * Math.cos(sleeperAngle);
            const startY = track.y + (radius - sleeperLength / 2) * Math.sin(sleeperAngle);
            const endX = track.x + (radius + sleeperLength / 2) * Math.cos(sleeperAngle);
            const endY = track.y + (radius + sleeperLength / 2) * Math.sin(sleeperAngle);
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);

            if (testInShape && ctx.isPointInPath(x, y))
                return true;

            ctx.stroke();
        }

        ctx.lineWidth = railWidth;
        ctx.lineCap = 'round';
        ctx.strokeStyle = railColor;

        // Draw the inner rail
        ctx.beginPath();
        ctx.moveTo(track.x + (radius - distanceBetweenRails / 2) * Math.cos(0), track.y + (radius - distanceBetweenRails / 2) * Math.sin(0));
        ctx.arc(track.x, track.y, radius - distanceBetweenRails / 2, 0, angle * (Math.PI / 180), false);

        if (testInShape && ctx.isPointInPath(x, y))
            return true;

        ctx.stroke();

        // Draw the outer rail
        ctx.beginPath();
        ctx.moveTo(track.x + (radius + distanceBetweenRails / 2) * Math.cos(0), track.y + (radius + distanceBetweenRails / 2) * Math.sin(0));
        ctx.arc(track.x, track.y, radius + distanceBetweenRails / 2, 0, angle * (Math.PI / 180), false);

        if (testInShape && ctx.isPointInPath(x, y))
            return true;

        ctx.stroke();

        ctx.lineWidth /= 2;
        ctx.strokeStyle = bevelColor;

        // Draw bevelled edges for the inner rail
        ctx.beginPath();
        ctx.moveTo(track.x + (radius - distanceBetweenRails / 2 - halfRailWidth) * Math.cos(0), track.y + (radius - distanceBetweenRails / 2 - halfRailWidth) * Math.sin(0));
        ctx.arc(track.x, track.y, radius - distanceBetweenRails / 2 - halfRailWidth, 0, angle * (Math.PI / 180), false);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(track.x + (radius - distanceBetweenRails / 2 + halfRailWidth) * Math.cos(0), track.y + (radius - distanceBetweenRails / 2 + halfRailWidth) * Math.sin(0));
        ctx.arc(track.x, track.y, radius - distanceBetweenRails / 2 + halfRailWidth, 0, angle * (Math.PI / 180), false);
        ctx.stroke();

        // Draw bevelled edges for the outer rail
        ctx.beginPath();
        ctx.moveTo(track.x + (radius + distanceBetweenRails / 2 - halfRailWidth) * Math.cos(0), track.y + (radius + distanceBetweenRails / 2 - halfRailWidth) * Math.sin(0));
        ctx.arc(track.x, track.y, radius + distanceBetweenRails / 2 - halfRailWidth, 0, angle * (Math.PI / 180), false);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(track.x + (radius + distanceBetweenRails / 2 + halfRailWidth) * Math.cos(0), track.y + (radius + distanceBetweenRails / 2 + halfRailWidth) * Math.sin(0));
        ctx.arc(track.x, track.y, radius + distanceBetweenRails / 2 + halfRailWidth, 0, angle * (Math.PI / 180), false);
        ctx.stroke();
    }

    pointInItem(ctx: CanvasRenderingContext2D, track: Curve, x: number, y: number): boolean {
        return this.render(ctx, track, x, y);
    }
}

