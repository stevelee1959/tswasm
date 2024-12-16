import { TrackPart } from '../../part/track/trackpart.js';
import { StraightPart } from '../../part/track/straightpart.js';
import { CurvedPart } from '../../part/track/curvedpart.js';
import { Application } from '../../application.js';
import { Track } from '../../layout/track/track.js';
import { Straight } from '../../layout/track/straight.js';
import { Curve } from '../../layout/track/curve.js';
import { Layout } from '../../layout/layout.js';
import { BaseShape } from '../../../components/shape/baseshape/baseshape.js';
import { Measurement } from '../../../components/measurement/measurement.js';
import { StraightRenderer } from './renderer/straightrenderer.js';
import { CurveRenderer } from './renderer/curverenderer.js';
import { Renderer } from '../renderer.js';

export class TrackControl extends BaseShape {
    private _manufacturer: string = '';
    private _code: string = '';
    private _range: string = '';
    private _track: Track | null = null;
    private layout: Layout;
    private renderers: Map<Function, Renderer>;

    constructor() {
        super();
        this.renderers = new Map();
        this.renderers.set(Straight, new StraightRenderer());
        this.renderers.set(Curve, new CurveRenderer());
    }

    protected onComponentLoaded() { // override does nothing on purpose to stop the track shape loading twice.
    }

    static get observedAttributes(): string[] {
        return [...BaseShape.observedAttributes, 'cx', 'cy', 'manufacturer', 'code', 'range'];
    }

    static getBasePath(): string {
        return 'src/application/ui';
    }

    get centerX(): number {
        if (!this._centerX) {
            this._centerX = Measurement.toMM(this.cx);
        }
        return this._centerX;
    }

    set centerX(value: number) {
        this.cx = Measurement.deltaFromMM(this.cx, value - this.centerX);
        this._centerX = value;
    }

    get centerY(): number {
        if (!this._centerY) {
            this._centerY = Measurement.toMM(this.cy);
        }
        return this._centerY;
    }

    set centerY(value: number) {
        this.cy = Measurement.deltaFromMM(this.cy, value - this.centerY);
        this._centerY = value;
    }

    get cx(): string | null {
        return this.getAttribute('cx') || '0mm';
    }

    set cx(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('cx', value);
            this.ignoreUpdate = true;
            this._centerX = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('cx');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get cy(): string | null {
        return this.getAttribute('cy') || '0mm';
    }

    set cy(value: string) {
        if (this.ignoreUpdate) {
            return;
        }

        if (value) {
            this.setAttribute('cy', value);
            this.ignoreUpdate = true;
            this._centerY = undefined;
            this.ignoreUpdate = false;
        } else {
            this.removeAttribute('cy');
        }
        if (this.ctx) {
            this.draw(this.ctx);
        }
    }

    get manufacturer(): string {
        return this._manufacturer;
    }

    set manufacturer(value: string) {
        this._manufacturer = value;
        this.setAttribute('manufacturer', value);
        this.updateTrack();
    }

    get code(): string {
        return this._code;
    }

    set code(value: string) {
        this._code = value;
        this.setAttribute('code', value);
        this.updateTrack();
    }

    get range(): string {
        return this._range;
    }

    set range(value: string) {
        this._range = value;
        this.setAttribute('range', value);
        this.updateTrack();
    }

    get track(): Track | null {
        return this._track;
    }

    set track(value: Track | null) {
        this._track = value;
        if (value) {
            this._manufacturer = value.part.manufacturer.name;
            this._range = value.part.range.name;
            this._code = value.part.code;
        }
    }

    updateTrack() {
        const manufacturer = Application.manufacturers.getManufacturer(this._manufacturer);
        if (manufacturer) {
            const range = manufacturer.getRange(this._range);
            if (range) {
                const trackPart = range.trackLibrary.getTrack(this._code);
                if (trackPart) {
                    this._track = this.createTrack(this.layout, trackPart, this.centerX, this.centerY, 0, 0, 0);
                    if (this._track) {
                        this.id = this._track.id;
                    }
                }
            }
        }
    }

    createTrack(layout: Layout, trackPart: TrackPart, x: number, y: number, rotation: number, gradient: number, elevation: number): Track | null {
        this.layout = layout;

        let track: Track | null = null;
        if (trackPart instanceof StraightPart) {
            track = new Straight(this, layout, trackPart, x, y, rotation, gradient, elevation);
        } else if (trackPart instanceof CurvedPart) {
            const angleInRadians = (rotation + trackPart.angle / 2) * (Math.PI / 180);
            const adjustedX = x - trackPart.radius * Math.cos(angleInRadians);
            const adjustedY = y - trackPart.radius * Math.sin(angleInRadians);
            track = new Curve(this, layout, trackPart, adjustedX, adjustedY, rotation, gradient, elevation);
        }
        if (track) {
            this.id = track.id;
        }
        return track;
    }

    protected attributeChangedCallback(name: string, oldValue: string, newValue: string) {
        if (name === 'manufacturer') {
            this._manufacturer = newValue;
        } else if (name === 'code') {
            this._code = newValue;
        } else if (name === 'range') {
            this._range = newValue;
        } else if (name == 'cx') {
            this.cx = newValue;
        } else if (name == 'cy') {
            this.cy = newValue;
        }
    }

    protected render():void {
        if (this.ctx && this.track) {
            const renderer = this.renderers.get(this.track.constructor);
            if (renderer) {
                renderer.draw(this.ctx, this.track);
            }
        }
    }

    isPointInShape(ctx: CanvasRenderingContext2D, x: number, y: number): boolean {
        let result = false;

        if (this.ctx && this.track) {
            const renderer = this.renderers.get(this.track.constructor);
            if (renderer) {
                result = renderer.pointInItem(this.ctx, this.track, x, y);
            }
        }
        return result;
    }

    protected beginDraw(ctx: CanvasRenderingContext2D):void {
    }

    protected endDraw(ctx: CanvasRenderingContext2D): void {
    }
}

customElements.define('rails-track', TrackControl);
