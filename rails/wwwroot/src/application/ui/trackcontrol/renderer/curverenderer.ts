import { Curve } from "../../../layout/track/curve.js";
import { Renderer } from "../../renderer.js";

export class CurveRenderer implements Renderer {

    draw(ctx: CanvasRenderingContext2D, track: Curve): void {
        const radius = track.part.radius;
        const angleInRadians = track.part.angle * Math.PI / 180;
        const railWidth = track.part.range.scale.railWidth;
        const halfRailWidth = railWidth / 2;
        const distanceBetweenRails = track.part.range.scale.distanceBetweenRails;
        const halfDistanceBetweenRails = distanceBetweenRails / 2;
        const outerRadius = radius + halfDistanceBetweenRails;
        const innerRadius = radius - halfDistanceBetweenRails;
        const sleeperLength = track.part.range.scale.sleeperLength;
        const halfSleeperLength = sleeperLength / 2;
        const sleeperWidth = track.part.range.scale.sleeperWidth;
        const sleeperGap = track.part.range.scale.sleeperGap;
        const trackLength = (Math.PI * track.part.radius * track.part.angle) / 180;

        // Determine the color based on selection
        const railColor = track.owner.selected ? 'red' : '#a9a9a9';
        const bevelColor = track.owner.selected ? 'red' : '#808080';
        const sleeperColor = track.owner.selected ? 'red' : '#654321';

        // Calculate the number of sleepers and the offset
        const numberOfSleepers = Math.floor((trackLength + sleeperGap) / (sleeperWidth + sleeperGap));
        const totalSleeperWidth = numberOfSleepers * sleeperWidth + (numberOfSleepers - 1) * sleeperGap;
        const offset = (trackLength - totalSleeperWidth) / 2;

        // Draw the sleepers using lines
        ctx.lineWidth = sleeperWidth;
        ctx.strokeStyle = sleeperColor; // Brown color for sleepers
        for (let i = 0; i < numberOfSleepers; i++) {
            const sleeperAngle = (offset + i * (sleeperWidth + sleeperGap)) / radius;
            const startX = track.x + (radius - halfSleeperLength) * Math.cos(sleeperAngle);
            const startY = track.y + (radius - halfSleeperLength) * Math.sin(sleeperAngle);
            const endX = track.x + (radius + halfSleeperLength) * Math.cos(sleeperAngle);
            const endY = track.y + (radius + halfSleeperLength) * Math.sin(sleeperAngle);
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.stroke();
        }

        ctx.lineWidth = railWidth;
        ctx.lineCap = 'round';
        ctx.strokeStyle = railColor;

        // Draw the inner rail
        ctx.beginPath();
        ctx.moveTo(track.x + innerRadius * Math.cos(0), track.y + innerRadius * Math.sin(0));
        ctx.arc(track.x, track.y, innerRadius, 0, angleInRadians, false);
        ctx.stroke();

        // Draw the outer rail
        ctx.beginPath();
        ctx.moveTo(track.x + outerRadius * Math.cos(0), track.y + outerRadius * Math.sin(0));
        ctx.arc(track.x, track.y, outerRadius, 0, angleInRadians, false);
        ctx.stroke();

        ctx.lineWidth /= 2;
        ctx.strokeStyle = bevelColor;

        // Draw bevelled edges for the inner rail
        ctx.beginPath();
        ctx.moveTo(track.x + (innerRadius - halfRailWidth) * Math.cos(0), track.y + (innerRadius - halfRailWidth) * Math.sin(0));
        ctx.arc(track.x, track.y, innerRadius - halfRailWidth, 0, angleInRadians, false);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(track.x + (innerRadius + halfRailWidth) * Math.cos(0), track.y + (innerRadius + halfRailWidth) * Math.sin(0));
        ctx.arc(track.x, track.y, innerRadius + halfRailWidth, 0, angleInRadians, false);
        ctx.stroke();

        // Draw bevelled edges for the outer rail
        ctx.beginPath();
        ctx.moveTo(track.x + (outerRadius - halfRailWidth) * Math.cos(0), track.y + (outerRadius - halfRailWidth) * Math.sin(0));
        ctx.arc(track.x, track.y, outerRadius - halfRailWidth, 0, angleInRadians, false);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(track.x + (outerRadius + halfRailWidth) * Math.cos(0), track.y + (outerRadius + halfRailWidth) * Math.sin(0));
        ctx.arc(track.x, track.y, outerRadius + halfRailWidth, 0, angleInRadians, false);
        ctx.stroke();
    }

    pointInItem(ctx: CanvasRenderingContext2D, track: Curve, x: number, y: number): boolean {
        const angleInRadians = track.part.angle * Math.PI / 180;
        const halfDistanceBetweenRails = track.part.range.scale.distanceBetweenRails / 2;
        const outerRadius = track.part.radius + halfDistanceBetweenRails;
        const innerRadius = track.part.radius - halfDistanceBetweenRails;
        ctx.beginPath();
        ctx.arc(track.x, track.y, outerRadius, 0, angleInRadians, false);
        ctx.arc(track.x, track.y, innerRadius, angleInRadians, 0, true);
        ctx.closePath();

        if (ctx.isPointInPath(x, y)) {
            return true;
        }
    }
}
