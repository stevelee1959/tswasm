export class Ruler {
    static drawRuler(ctx: CanvasRenderingContext2D, maxValue: number, pixelLength: number, pixelsPerUnit: number, vertical: boolean, scrollOffset: number, scale: number): number {

        const adjustedScale = Math.max(1, scale);

        const {
            numberOfGraduations,
            minorStepPixels,
            graduationsPerMajorStep,
            majorStepUnits,
            firstPos
        } = Ruler.calculateGraduations(pixelLength * adjustedScale, pixelsPerUnit, scrollOffset * adjustedScale);

        // Create an offscreen canvas
        const offscreenCanvas = document.createElement('canvas');
        offscreenCanvas.width = ctx.canvas.width;
        offscreenCanvas.height = ctx.canvas.height;
        const offscreenCtx = offscreenCanvas.getContext('2d')!;

        offscreenCtx.clearRect(0, 0, offscreenCtx.canvas.width, offscreenCtx.canvas.height);
        offscreenCtx.font = '10px Arial';
        offscreenCtx.textAlign = 'center';
        offscreenCtx.textBaseline = 'middle';

        let majorStepCount = 0;

        for (let i = 0; i <= numberOfGraduations; i++) {
            const currentPos = firstPos + i * minorStepPixels;
            const isMajor = i % graduationsPerMajorStep === 0;

            const labelValue = (majorStepCount * majorStepUnits);
            if (labelValue > maxValue) {
                break;
            }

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
        }

        // Copy the offscreen canvas to the visible canvas
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.drawImage(offscreenCanvas, 0, 0);

        return pixelLength * adjustedScale;
    }

    private static calculateGraduations(
        pixelLength: number,
        pixelsPerUnit: number,
        scrollOffset: number,
    ): {
        numberOfGraduations: number,
        minorStepPixels: number,
        graduationsPerMajorStep: number,
        majorStepUnits: number,
        firstPos: number
    } {
        const idealGraduationSpacing = 25; // Ideal spacing in pixels between graduations
        const minGraduationSpacing = 10;   // Minimum allowed spacing in pixels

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

        // Calculate the number of graduations
        const numberOfGraduations = Math.ceil(pixelLength / minorStepPixels);

        // Calculate the start position
        const firstPos = -scrollOffset;

        return {
            numberOfGraduations,
            minorStepPixels,
            graduationsPerMajorStep,
            majorStepUnits,
            firstPos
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
