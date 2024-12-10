export class Ruler {
    static drawRuler(
        ctx: CanvasRenderingContext2D,
        pixelLength: number,        // Length of the ruler in pixels
        physicalLength: number,     // Physical length in units
        pixelsPerUnit: number,      // Pixels per unit
        vertical: boolean,
        scrollOffset: number,
        scale: number               // scaling factor
    ): number {

        const {
            firstPos,
            lastPos,
            minorStepPixels,
            graduationsPerMajorStep,
            majorStepUnits
        } = Ruler.calculateGraduations(pixelLength, physicalLength, pixelsPerUnit, scrollOffset, scale);

        // Create an offscreen canvas
        const offscreenCanvas = document.createElement('canvas');
        offscreenCanvas.width = ctx.canvas.width;
        offscreenCanvas.height = ctx.canvas.height;
        const offscreenCtx = offscreenCanvas.getContext('2d')!;

        offscreenCtx.clearRect(0, 0, offscreenCtx.canvas.width, offscreenCtx.canvas.height);
        offscreenCtx.font = '10px Arial';
        offscreenCtx.textAlign = 'center';
        offscreenCtx.textBaseline = 'middle';

        let count = 0;
        let majorStepCount = 0;
        let currentPos = firstPos;

        while (currentPos <= lastPos) {
            const isMajor = count % graduationsPerMajorStep === 0;

            offscreenCtx.beginPath();
            if (isMajor) {
                offscreenCtx.strokeStyle = 'black';
                offscreenCtx.lineWidth = 1;
                if (vertical) {
                    offscreenCtx.moveTo(0, currentPos);
                    offscreenCtx.lineTo(20, currentPos);
                } else {
                    offscreenCtx.moveTo(currentPos, 0);
                    offscreenCtx.lineTo(currentPos, 20);
                }
                offscreenCtx.stroke();

                const labelValue = (majorStepCount * majorStepUnits);
                const label = labelValue.toFixed(0);

                if (vertical) {
                    offscreenCtx.save();
                    offscreenCtx.translate(10, currentPos);
                    offscreenCtx.rotate(-Math.PI / 2);
                    offscreenCtx.fillText(label, 0, 0);
                    offscreenCtx.restore();
                } else {
                    offscreenCtx.fillText(label, currentPos, 10);
                }
                majorStepCount++;
            } else {
                offscreenCtx.strokeStyle = 'gray';
                offscreenCtx.lineWidth = 0.5;
                if (vertical) {
                    offscreenCtx.moveTo(10, currentPos);
                    offscreenCtx.lineTo(20, currentPos);
                } else {
                    offscreenCtx.moveTo(currentPos, 10);
                    offscreenCtx.lineTo(currentPos, 20);
                }
                offscreenCtx.stroke();
            }
            currentPos += minorStepPixels;
            count++;
        }

        // Copy the offscreen canvas to the visible canvas
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.drawImage(offscreenCanvas, 0, 0);

        return lastPos - firstPos;
    }

    private static calculateGraduations(
        pixelLength: number,
        physicalLength: number,
        pixelsPerUnit: number,
        scrollOffset: number,
        scale: number
    ): {
        firstPos: number,
        lastPos: number,
        minorStepPixels: number,
        graduationsPerMajorStep: number,
        majorStepUnits: number
    } {
        const idealGraduationSpacing = 25; // Ideal spacing in pixels between graduations
        const minGraduationSpacing = 10;   // Minimum allowed spacing in pixels

        // Adjust physical length based on scale
        const adjustedPhysicalLength = physicalLength * scale;

        // Determine minor step in physical units
        let minorStepUnits = Ruler.calculateStepSize(idealGraduationSpacing / pixelsPerUnit);

        // Calculate minor step in pixels
        let minorStepPixels = minorStepUnits * pixelsPerUnit;

        // Adjust if spacing is too small
        while (minorStepPixels < minGraduationSpacing) {
            minorStepUnits *= 2;
            minorStepPixels = minorStepUnits * pixelsPerUnit;
        }

        // Determine major step
        const graduationsPerMajorStep = 10;
        const majorStepUnits = minorStepUnits * graduationsPerMajorStep;

        // Calculate the start and end positions
        const firstPos = -scrollOffset * Math.max(1, scale);
        const lastPos = (pixelLength - scrollOffset) * Math.max(1, scale);

        return {
            firstPos,
            lastPos,
            minorStepPixels,
            graduationsPerMajorStep,
            majorStepUnits
        };
    }

    private static calculateStepSize(step: number): number {
        // Determine the order of magnitude of the step
        const exponent = Math.floor(Math.log10(step));
        const magnitude = Math.pow(10, exponent);

        // Normalize the step to [1, 10)
        let normalized = step / magnitude;

        // Choose a nice number
        if (normalized < 1.5) {
            normalized = 1;
        } else if (normalized < 3) {
            normalized = 2;
        } else if (normalized < 7) {
            normalized = 5;
        } else {
            normalized = 10;
        }

        return normalized * magnitude;
    }
}
