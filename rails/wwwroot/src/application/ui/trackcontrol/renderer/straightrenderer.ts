import { Straight } from "../../../layout/track/straight";
import { Renderer } from "../../renderer";

export class StraightRenderer implements Renderer {

    draw(ctx: CanvasRenderingContext2D, track: Straight): void {
        this.render(ctx, track, undefined, undefined);
    }

    private render(ctx: CanvasRenderingContext2D, track: Straight, x:number, y:number): boolean {
        const halfLength = track.part.rails[0].length / 2;
        const railWidth = track.part.range.scale.railWidth;
        const halfRailWidth = railWidth / 2;
        const distanceBetweenRails = track.part.range.scale.distanceBetweenRails;
        const sleeperLength = track.part.range.scale.sleeperLength;
        const sleeperWidth = track.part.range.scale.sleeperWidth;
        const sleeperGap = track.part.range.scale.sleeperGap;
        const trackLength = track.part.rails[0].length;

        // Determine the color based on selection
        const railColor = track.owner.selected ? 'red' : '#a9a9a9';
        const bevelColor = track.owner.selected ? 'red' : '#808080';
        const sleeperColor = track.owner.selected ? 'red' : '#654321';

        // Calculate the coordinates for the inner rail
        const innerRailY = track.y - distanceBetweenRails / 2;
        const outerRailY = track.y + distanceBetweenRails / 2;

        // Calculate the number of sleepers and the offset
        const numberOfSleepers = Math.floor((trackLength + sleeperGap) / (sleeperWidth + sleeperGap));
        const totalSleeperWidth = numberOfSleepers * sleeperWidth + (numberOfSleepers - 1) * sleeperGap;
        const offset = (trackLength - totalSleeperWidth) / 2 + sleeperWidth / 2;

        const testInShape = x & y;

        ctx.beginPath();

        // Draw the sleepers using lines
        ctx.lineWidth = sleeperWidth;
        ctx.strokeStyle = sleeperColor; // Brown color for sleepers

        for (let i = 0; i < numberOfSleepers; i++) {
            const sleeperX = track.x - halfLength + offset + i * (sleeperWidth + sleeperGap);
            ctx.moveTo(sleeperX, track.y - sleeperLength / 2);
            ctx.lineTo(sleeperX, track.y + sleeperLength / 2);

            if (testInShape) {
                if (ctx.isPointInPath(x, y)) {
                    return true;
                }
            } else {
                ctx.stroke();
            }
        }

        ctx.lineWidth = railWidth;
        ctx.lineCap = 'round';
        ctx.strokeStyle = railColor;

        // Draw the inner rail
//        ctx.beginPath();
        ctx.moveTo(track.x - halfLength, innerRailY);
        ctx.lineTo(track.x + halfLength, innerRailY);

        if (testInShape) {
            if (ctx.isPointInPath(x, y, )) {
                return true;
            }
        } else {
            ctx.stroke();
        }

        // Draw the outer rail
  //      ctx.beginPath();
        ctx.moveTo(track.x - halfLength, outerRailY);
        ctx.lineTo(track.x + halfLength, outerRailY);

        if (testInShape) {
            if (ctx.isPointInPath(x, y)) {
                return true;
            } else {
                return false;
            }
        } else {
            ctx.stroke();
        }

        ctx.lineWidth /= 2;
        ctx.strokeStyle = bevelColor;

        // Draw bevelled edges for the inner rail
    //    ctx.beginPath();
        ctx.moveTo(track.x - halfLength, innerRailY - halfRailWidth);
        ctx.lineTo(track.x + halfLength, innerRailY - halfRailWidth);
        ctx.moveTo(track.x - halfLength, innerRailY + halfRailWidth);
        ctx.lineTo(track.x + halfLength, innerRailY + halfRailWidth);
        ctx.stroke();

        // Draw bevelled edges for the outer rail
//        ctx.beginPath();
        ctx.moveTo(track.x - halfLength, outerRailY - halfRailWidth);
        ctx.lineTo(track.x + halfLength, outerRailY - halfRailWidth);
        ctx.moveTo(track.x - halfLength, outerRailY + halfRailWidth);
        ctx.lineTo(track.x + halfLength, outerRailY + halfRailWidth);
        ctx.stroke();

        return false;
    }

    pointInItem(ctx: CanvasRenderingContext2D, track: Straight, x: number, y: number): boolean {
        return this.render(ctx, track, x, y);
    }
}


