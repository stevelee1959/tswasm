import { BaseComponent } from '../basecomponent/basecomponent.js';
import { Ruler } from './ruler.js';
import { Measurement } from '../measurement/measurement.js';
export class Viewport extends BaseComponent {
    constructor() {
        super();
        this.windowDiv = null;
        this.viewDiv = null;
        this.windowViewDiv = null;
        this.topRuler = null;
        this.leftRuler = null;
        this.windowResizeObserver = null;
        this.viewResizeObserver = null;
        this._viewWidthMM = 1000; // Default view width in mm (physical units)
        this._viewHeightMM = 1000; // Default view height in mm (physical units)
        this._displayWidth = 0; // Track the display width in pixels (ruler length)
        this._displayHeight = 0; // Track the display height in pixels (ruler length)
        // Properties to store pixels per mm
        this._pixelsPerMM = 1;
        // Callback to notify when the display size changes
        this.onDisplaySizeChange = null;
        // Debounce timer
        this.resizeTimeout = null;
    }
    static get observedAttributes() {
        return ['scale', 'view-width', 'view-height'];
    }
    // Pixel length of the top ruler between 0 and its end value
    get displayWidth() {
        return this._displayWidth;
    }
    set displayWidth(value) {
        if (this._displayWidth !== value) {
            this._displayWidth = value;
            if (this.onDisplaySizeChange) {
                this.onDisplaySizeChange();
            }
        }
    }
    // Pixel length of the left ruler between 0 and its end value
    get displayHeight() {
        return this._displayHeight;
    }
    set displayHeight(value) {
        if (this._displayHeight !== value) {
            this._displayHeight = value;
            if (this.onDisplaySizeChange) {
                this.onDisplaySizeChange();
            }
        }
    }
    // Public property to get/set the scale attribute
    get scale() {
        return this.getAttribute('scale') ? parseFloat(this.getAttribute('scale')) : 1;
    }
    set scale(value) {
        if (this.scale !== value) {
            this.setAttribute('scale', value.toString());
            this.onDisplayScaleChange();
        }
    }
    // Expose pixels per mm
    get pixelsPerMM() {
        return this._pixelsPerMM;
    }
    // Expose view offsets
    get viewOffsetX() {
        if (this.windowDiv && this.viewDiv) {
            const windowRect = this.windowDiv.getBoundingClientRect();
            const viewRect = this.viewDiv.getBoundingClientRect();
            return viewRect.left - windowRect.left;
        }
        return 0;
    }
    get viewOffsetY() {
        if (this.windowDiv && this.viewDiv) {
            const windowRect = this.windowDiv.getBoundingClientRect();
            const viewRect = this.viewDiv.getBoundingClientRect();
            return viewRect.top - windowRect.top;
        }
        return 0;
    }
    // Public property to get/set the view-width attribute
    get viewWidth() {
        return this.getAttribute('view-width') ?? "1000mm";
    }
    set viewWidth(value) {
        if (value !== null) {
            this.setAttribute('view-width', value);
        }
        else {
            this.removeAttribute('view-width');
        }
        this.viewWidthMM = value ? Measurement.toMM(value) : 1000;
        this.updateView();
    }
    // Public property to get/set the view-height attribute
    get viewHeight() {
        return this.getAttribute('view-height') ?? "1000mm";
    }
    set viewHeight(value) {
        if (value !== null) {
            this.setAttribute('view-height', value);
        }
        else {
            this.removeAttribute('view-height');
        }
        this.viewHeightMM = value ? Measurement.toMM(value) : 1000;
        this.updateView();
    }
    get viewWidthMM() {
        return this._viewWidthMM;
    }
    set viewWidthMM(value) {
        this._viewWidthMM = value;
    }
    get viewHeightMM() {
        return this._viewHeightMM;
    }
    set viewHeightMM(value) {
        this._viewHeightMM = value;
    }
    handleAttributeChange(name, oldValue, newValue) {
        if (['scale', 'view-width', 'view-height'].includes(name)) {
            this.updateView();
        }
    }
    onComponentLoaded() {
        this.windowDiv = this.shadowRoot?.querySelector('.window');
        this.viewDiv = this.shadowRoot?.querySelector('.view');
        this.windowViewDiv = this.shadowRoot?.querySelector('.window-view');
        this.topRuler = this.shadowRoot?.querySelector('.top-ruler');
        this.leftRuler = this.shadowRoot?.querySelector('.left-ruler');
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
    onDisplayScaleChange() {
        this.updateView();
    }
    debouncedUpdateView() {
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
        this.resizeTimeout = window.setTimeout(() => {
            this.updateView();
        }, 50);
    }
    updateView() {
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
            }
            else {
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
    drawRulers(viewWidthMM, viewHeightMM, pixelsPerMM, scrollLeft = 0, scrollTop = 0) {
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
                const viewWidth = viewWidthMM * this.scale / Measurement.unitConversionMap[widthUnit];
                const viewHeight = viewHeightMM * this.scale / Measurement.unitConversionMap[heightUnit];
                const pixelsPerUnit = pixelsPerMM * Measurement.unitConversionMap[widthUnit];
                // Draw the rulers using pixelsPerUnit
                this.displayWidth = Ruler.drawRuler(topRulerCtx, this.topRuler.width, viewWidth, pixelsPerUnit, false, scrollLeft, this.scale);
                this.displayHeight = Ruler.drawRuler(leftRulerCtx, this.leftRuler.height, viewHeight, pixelsPerUnit, true, scrollTop, this.scale);
            }
        }
    }
    updateViewportSizeDisplay(viewDivWidth, viewDivHeight) {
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
Viewport.RULER = 20;
customElements.define('app-viewport', Viewport);
//# sourceMappingURL=viewport.js.map