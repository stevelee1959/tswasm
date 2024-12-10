import { BaseComponent } from '../basecomponent/basecomponent.js';
import { Ruler } from './ruler.js';
import { Measurement } from '../measurement/measurement.js';

export class Viewport extends BaseComponent {
    private windowDiv: HTMLElement | null = null;
    protected viewDiv: HTMLElement | null = null;
    private windowViewDiv: HTMLElement | null = null;
    private topRuler: HTMLCanvasElement | null = null;
    private leftRuler: HTMLCanvasElement | null = null;
    private windowResizeObserver: ResizeObserver | null = null;
    private viewResizeObserver: ResizeObserver | null = null;
    private _viewWidthMM: number = 1000; // Default view width in mm (physical units)
    private _viewHeightMM: number = 1000; // Default view height in mm (physical units)
    private _displayWidth: number = 0; // Track the display width in pixels (ruler length)
    private _displayHeight: number = 0; // Track the display height in pixels (ruler length)

    private static readonly RULER: number = 20;

    // Properties to store pixels per mm
    private _pixelsPerMM: number = 1;

    // Callback to notify when the display size changes
    protected onDisplaySizeChange: (() => void) | null = null;

    // Debounce timer
    private resizeTimeout: number | null = null;

    constructor() {
        super();
    }

    static get observedAttributes(): string[] {
        return ['scale', 'view-width', 'view-height'];
    }

    // Pixel length of the top ruler between 0 and its end value
    protected get displayWidth(): number {
        return this._displayWidth;
    }

    protected set displayWidth(value: number) {
        if (this._displayWidth !== value) {
            this._displayWidth = value;
            if (this.onDisplaySizeChange) {
                this.onDisplaySizeChange();
            }
        }
    }

    // Pixel length of the left ruler between 0 and its end value
    protected get displayHeight(): number {
        return this._displayHeight;
    }

    protected set displayHeight(value: number) {
        if (this._displayHeight !== value) {
            this._displayHeight = value;
            if (this.onDisplaySizeChange) {
                this.onDisplaySizeChange();
            }
        }
    }

    // Public property to get/set the scale attribute
    public get scale(): number {
        return this.getAttribute('scale') ? parseFloat(this.getAttribute('scale')!) : 1;
    }

    public set scale(value: number) {
        if (this.scale !== value) {
            this.setAttribute('scale', value.toString());
            this.onDisplayScaleChange();
        }
    }

    // Expose pixels per mm
    protected get pixelsPerMM(): number {
        return this._pixelsPerMM;
    }

    // Expose view offsets
    public get viewOffsetX(): number {
        if (this.windowDiv && this.viewDiv) {
            const windowRect = this.windowDiv.getBoundingClientRect();
            const viewRect = this.viewDiv.getBoundingClientRect();
            return viewRect.left - windowRect.left;
        }
        return 0;
    }

    public get viewOffsetY(): number {
        if (this.windowDiv && this.viewDiv) {
            const windowRect = this.windowDiv.getBoundingClientRect();
            const viewRect = this.viewDiv.getBoundingClientRect();
            return viewRect.top - windowRect.top;
        }
        return 0;
    }

    // Public property to get/set the view-width attribute
    public get viewWidth(): string | null {
        return this.getAttribute('view-width') ?? "1000mm";
    }

    public set viewWidth(value: string | null) {
        if (value !== null) {
            this.setAttribute('view-width', value);
        } else {
            this.removeAttribute('view-width');
        }
        this.viewWidthMM = value ? Measurement.toMM(value) : 1000;
        this.updateView();
    }

    // Public property to get/set the view-height attribute
    public get viewHeight(): string | null {
        return this.getAttribute('view-height') ?? "1000mm";
    }

    public set viewHeight(value: string | null) {
        if (value !== null) {
            this.setAttribute('view-height', value);
        } else {
            this.removeAttribute('view-height');
        }
        this.viewHeightMM = value ? Measurement.toMM(value) : 1000;
        this.updateView();
    }

    public get viewWidthMM(): number {
        return this._viewWidthMM;
    }

    private set viewWidthMM(value: number) {
        this._viewWidthMM = value;
    }

    public get viewHeightMM(): number {
        return this._viewHeightMM;
    }
    private set viewHeightMM(value: number) {
        this._viewHeightMM = value;
    }

    protected handleAttributeChange(name: string, oldValue: string, newValue: string) {
        if (['scale', 'view-width', 'view-height'].includes(name)) {
            this.updateView();
        }
    }

    protected onComponentLoaded(): void {
        this.windowDiv = this.shadowRoot?.querySelector('.window') as HTMLElement;
        this.viewDiv = this.shadowRoot?.querySelector('.view') as HTMLElement;
        this.windowViewDiv = this.shadowRoot?.querySelector('.window-view') as HTMLElement;
        this.topRuler = this.shadowRoot?.querySelector('.top-ruler') as HTMLCanvasElement;
        this.leftRuler = this.shadowRoot?.querySelector('.left-ruler') as HTMLCanvasElement;

        // Initialize the view size
        this.updateView();

        // Observe changes to the window size
        this.windowResizeObserver = new ResizeObserver(() => this.debouncedUpdateView());
        this.windowResizeObserver.observe(this.windowDiv);

        // Observe changes to the view size
        this.viewResizeObserver = new ResizeObserver(() => this.debouncedUpdateView());
        this.viewResizeObserver.observe(this.viewDiv);

        // Add scroll event listener to update rulers on scroll
        if (this.windowViewDiv) {
            this.windowViewDiv.addEventListener('scroll', () => {
                this.drawRulers(this.viewWidthMM, this.viewHeightMM, this._pixelsPerMM, this.windowViewDiv.scrollLeft, this.windowViewDiv.scrollTop);
            });
        }

        // Add resize event listener to update rulers on window resize
        window.addEventListener('resize', () => {
            this.debouncedUpdateView();
            this.drawRulers(this.viewWidthMM, this.viewHeightMM, this._pixelsPerMM, this.windowViewDiv.scrollLeft, this.windowViewDiv.scrollTop);
        });

        this.drawRulers(this.viewWidthMM, this.viewHeightMM, this._pixelsPerMM, this.windowViewDiv.scrollLeft, this.windowViewDiv.scrollTop);
    }

    protected onDisplayScaleChange(): void {
        this.updateView();
    }

    private debouncedUpdateView(): void {
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
        this.resizeTimeout = window.setTimeout(() => {
            this.updateView();
        }, 50);
    }

    protected updateView(): void {
        if (this.windowDiv && this.viewDiv) {
            this.viewWidthMM = Measurement.toMM(this.viewWidth);
            this.viewHeightMM = Measurement.toMM(this.viewHeight);

            // Calculate pixels per mm based on scale and window size
            this._pixelsPerMM = ((this.windowDiv.clientWidth - this.leftRuler.width) / this.viewWidthMM) * this.scale * window.devicePixelRatio;

            // Calculate view dimensions in pixels
            const viewDivWidth = this.viewWidthMM * this._pixelsPerMM;
            const viewDivHeight = this.viewHeightMM * this._pixelsPerMM;

            this.viewDiv.style.width = `${viewDivWidth}px`;
            this.viewDiv.style.height = `${viewDivHeight}px`;

            // Center the view within the window if it's smaller
            if ((this.windowDiv.clientWidth - this.leftRuler.width) >= viewDivWidth && (this.windowDiv.clientHeight - this.topRuler.height) >= viewDivHeight) {
                this.viewDiv.style.position = 'absolute';
                this.viewDiv.style.top = '50%';
                this.viewDiv.style.left = '50%';
                this.viewDiv.style.transform = 'translate(-50%, -50%)';
            } else {
                this.viewDiv.style.position = 'absolute';
                this.viewDiv.style.top = '0';
                this.viewDiv.style.left = '0';
                this.viewDiv.style.transform = 'none';
            }

            // Draw the rulers
            this.drawRulers(this.viewWidthMM, this.viewHeightMM, this._pixelsPerMM);

            // Update the viewport size display
            this.updateViewportSizeDisplay(viewDivWidth, viewDivHeight);
        }
    }

    private drawRulers(viewWidthMM: number, viewHeightMM: number, pixelsPerMM: number, scrollLeft: number = 0, scrollTop: number = 0): void {
        if (this.topRuler && this.leftRuler) {
            const topRulerCtx = this.topRuler.getContext('2d');
            const leftRulerCtx = this.leftRuler.getContext('2d');

            if (topRulerCtx && leftRulerCtx && this.windowDiv && this.viewDiv) {
                let offsetX = 0;
                let offsetY = 0;

                const isX = (this.windowDiv.clientWidth - this.leftRuler.width) > this.viewDiv.clientWidth;
                const isY = (this.windowDiv.clientHeight - this.topRuler.height) > this.viewDiv.clientHeight;

                if (isX || isY) {
                    const windowRect = this.windowDiv.getBoundingClientRect();
                    const viewRect = this.viewDiv.getBoundingClientRect();

                    if (isX) {
                        offsetX = (viewRect.left - windowRect.left) - this.leftRuler.width;
                    }

                    if (isY) {
                        offsetY = (viewRect.top - windowRect.top) - this.topRuler.height;
                    }
                }

                this.topRuler.width = (this.windowDiv.clientWidth - this.leftRuler.width) - 2 * offsetX;
                this.topRuler.height = Viewport.RULER;
                this.leftRuler.width = Viewport.RULER;
                this.leftRuler.height = (this.windowDiv.clientHeight - this.topRuler.height) - 2 * offsetY;

                // Apply the offsets to the ruler canvases
                this.topRuler.style.left = `${offsetX}px`;
                this.leftRuler.style.top = `${offsetY}px`;

                // Convert viewWidthMM and viewHeightMM to the appropriate units
                const viewWidthAttr = this.getAttribute('view-width');
                const viewHeightAttr = this.getAttribute('view-height');
                const widthUnit = viewWidthAttr ? Measurement.getUnit(viewWidthAttr) : 'mm';
                const heightUnit = viewHeightAttr ? Measurement.getUnit(viewHeightAttr) : 'mm';

                const viewWidth = viewWidthMM  * this.scale / Measurement.unitConversionMap[widthUnit];
                const viewHeight = viewHeightMM * this.scale / Measurement.unitConversionMap[heightUnit];
                const pixelsPerUnit = pixelsPerMM * Measurement.unitConversionMap[widthUnit];

                // Draw the rulers using pixelsPerUnit
                this.displayWidth = Ruler.drawRuler(
                    topRulerCtx,
                    this.topRuler.width ,
                    viewWidth,
                    pixelsPerUnit,
                    false,
                    scrollLeft,
                    this.scale
                );
                this.displayHeight = Ruler.drawRuler(
                    leftRulerCtx,
                    this.leftRuler.height ,
                    viewHeight,
                    pixelsPerUnit,
                    true,
                    scrollTop,
                    this.scale
                );
            }
        }
    }

    private updateViewportSizeDisplay(viewDivWidth: number, viewDivHeight: number): void {
        const viewportSizeElement = document.getElementById('viewport-size');
        if (viewportSizeElement) {
            const viewWidthAttr = this.getAttribute('view-width');
            const viewHeightAttr = this.getAttribute('view-height');
            const widthUnit = viewWidthAttr ? Measurement.getUnit(viewWidthAttr) : 'mm';
            const heightUnit = viewHeightAttr ? Measurement.getUnit(viewHeightAttr) : 'mm';

            const widthInUnits = this.viewWidthMM / Measurement.unitConversionMap[widthUnit];
            const heightInUnits = this.viewHeightMM / Measurement.unitConversionMap[heightUnit];

            viewportSizeElement.style.whiteSpace = 'nowrap';
            viewportSizeElement.style.textAlign = 'left';
            viewportSizeElement.style.fontSize = '10pt';
            viewportSizeElement.textContent = `Width: ${widthInUnits.toFixed(2)}${widthUnit}, Height: ${heightInUnits.toFixed(2)}${heightUnit}`;
        }
    }
}

customElements.define('app-viewport', Viewport);
