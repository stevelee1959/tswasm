import { Surface } from '../../../components/surface/surface.js';
import { PartKey, PartType } from '../../part/partkey.js';
import { TrackPart } from '../../part/track/trackpart.js';
import { Application } from '../../application.js';
import { TrackControl } from '../trackcontrol/trackcontrol.js';
import { Layout } from '../../layout/layout.js';
import { Connection, ConnectionType, ConnectionState } from '../../layout/state/connection.js';
import { isTrack } from '../../layout/track/track.js';
import { BaseShape } from '../../../components/shape/baseshape/baseshape.js';
import { Curve } from '../../layout/track/curve.js';
import { Straight } from '../../layout/track/straight.js';
import { CurvedPart } from '../../part/track/curvedpart.js';
import { StraightPart } from '../../part/track/straightpart.js';

export class LayoutControl extends Surface {
    protected layout: Layout;
    static readonly defaultAccuracy: number = 3;
    static readonly defaultProximity: number = 20;
    private intersectingConnections: [Connection, Connection][] = [];

    constructor() {
        super();
        this.layout = new Layout(this);
    }
    
    static get observedAttributes(): string[] {
        return [...Surface.observedAttributes, 'accuracy', 'proximity'];
    }

    static getBasePath(): string {
        return 'src/application/ui';
    }

    get accuracy(): number {
        return Number(this.getAttribute('accuracy')) || LayoutControl.defaultAccuracy;
    }

    set accuracy(value: number) {
        this.setAttribute('accuracy', value.toString());
    }

    get proximity(): number {
        return Number(this.getAttribute('proximity')) || LayoutControl.defaultProximity;
    }

    set proximity(value: number) {
        this.setAttribute('proximity', value.toString());
    }

    protected handleDragOver(event: DragEvent) {
        super.handleDragOver(event);
        event.dataTransfer!.dropEffect = 'copy'; // Show that it's legal to drop
    }

    protected handleDrop(event: DragEvent) {
        super.handleDrop(event);
        try {
            const data = event.dataTransfer?.getData('application/json');
            if (data) {
                const partKey = JSON.parse(data) as PartKey;
                const trackPart = this.getTrackPartFromKey(partKey);
                if (trackPart) {
                    const trackControl = document.createElement('rails-track') as TrackControl; // Create a new TrackControl element
                    this.appendChild(trackControl); // Append the TrackControl as a child of LayoutControl
                    trackControl.track = trackControl.createTrack(this.layout, trackPart, this.mmX, this.mmY, 0, 0, 0);
                    this.dropShape(trackControl as BaseShape);
                    if (trackControl.track) {
                        this.layout.add(trackControl.track);
                    }
                }
            }
        } catch (error) {
            console.error('Error handling drop event:', error);
        }
    }

    protected shapeMove(shape: BaseShape) {
        if (shape instanceof HTMLElement && shape.tagName === 'RAILS-TRACK' && (shape as TrackControl).track) {
            const trackControl = shape as TrackControl;

            if (trackControl.track instanceof StraightPart) {
                trackControl.track.x = trackControl.centerX;
                trackControl.track.y = trackControl.centerY;
            } else if (trackControl.track instanceof CurvedPart) {
                const angleInRadians = (trackControl.track.rotation + trackControl.track.angle / 2) * (Math.PI / 180);
                trackControl.track.x = trackControl.centerX - trackControl.track.radius * Math.cos(angleInRadians);
                trackControl.track.y = trackControl.centerY - trackControl.track.radius * Math.sin(angleInRadians);
            }

            // Check for intersections
            const connections: Connection[] = [];
            this.layout.getAll().forEach(item => {
                if (isTrack(item) && item !== trackControl.track) {
                    item.rails.forEach(rail => {
                        connections.push(rail.source);
                        connections.push(rail.sink);
                    });
                }
            });

            this.intersectingConnections = [];
            trackControl.track.rails.forEach(rail => {
                connections.forEach(otherConnection => {
                    if (rail.source.intersects(otherConnection)) {
                        this.addUniqueIntersection(rail.source, otherConnection);
                    }
                    if (rail.sink.intersects(otherConnection)) {
                        this.addUniqueIntersection(rail.sink, otherConnection);
                    }
                });
            });

            console.log("");

            // Output the intersecting connections
            this.intersectingConnections.forEach(([proposed, target]) => {
                console.log(`Rail: ${proposed.owner.owner.part.code}, isSource: ${proposed.type === ConnectionType.Source}, railType: ${proposed.owner.type}, x: ${proposed.x.toFixed(2)}, y: ${proposed.y.toFixed(2)}  -  Rail: ${target.owner.owner.part.code}, isSource: ${target.type === ConnectionType.Source}, railType: ${target.owner.type}, x: ${target.x.toFixed(2)}, y: ${target.y.toFixed(2)}`);
            });

            console.log("");

            // Clear intersectingConnections if its length is not 2
            if (this.intersectingConnections.length !== 2) {
                this.intersectingConnections = [];
            }

            // Draw circles at all connection points and intersecting connections
            if (this.ctx) {
                this.ctx.save();
                this.ctx.scale(this.pixelsPerMM, this.pixelsPerMM);

                // Draw blue circles at intersecting connections
                this.ctx.strokeStyle = 'blue';
                this.intersectingConnections.forEach(([proposed, target]) => {
                    const railWidth1 = proposed.owner.owner.part.range.scale.railWidth;
                    this.ctx.beginPath();
                    this.ctx.arc(proposed.x, proposed.y, 4 * railWidth1, 0, 2 * Math.PI);
                    this.ctx.stroke();

                    const railWidth2 = target.owner.owner.part.range.scale.railWidth;
                    this.ctx.beginPath();
                    this.ctx.arc(target.x, target.y, 4 * railWidth2, 0, 2 * Math.PI);
                    this.ctx.stroke();
                });

                this.ctx.restore();
            }
        }
    }

    private addUniqueIntersection(proposed: Connection, target: Connection) {
        const exists = this.intersectingConnections.some(
            ([c1, c2]) => (c1 === proposed && c2 === target) || (c1 === target && c2 === proposed)
        );
        if (!exists && proposed.owner.type === target.owner.type) {
            this.intersectingConnections.push([proposed, target]);
        }
    }

    protected shapeGrab(shape: BaseShape) {
        if (shape instanceof HTMLElement && shape.tagName === 'RAILS-TRACK' && (shape as TrackControl).track) {
            this.intersectingConnections = [];
            // Additional logic for handling the track grab can be added here
        }
    }

    protected shapeRelease(shape: BaseShape) {
        if (shape instanceof HTMLElement && shape.tagName === 'RAILS-TRACK' && (shape as TrackControl).track) {

            // Call the join method if intersectingConnections is not undefined or null and its length is greater than 0
            if (this.intersectingConnections && this.intersectingConnections.length > 0) {
                this.layout.join(this.intersectingConnections);
            }
        }
    }

    private getTrackPartFromKey(partKey: PartKey): TrackPart | null {
        const [type, manufacturer, range, code] = partKey.id.split('-');
        if (type === PartType.Track) {
            const manufacturerObj = Application.manufacturers.getManufacturer(manufacturer);
            if (manufacturerObj) {
                const rangeObj = manufacturerObj.getRange(range);
                if (rangeObj) {
                    return rangeObj.trackLibrary.getTrack(code);
                }
            }
        }
        return null;
    }   
}

customElements.define('rails-layout', LayoutControl);
