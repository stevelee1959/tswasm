// scripts/application/layout/Layout.ts

import { Item } from './item.js';
import { LayoutControl } from '../ui/layoutcontrol/layoutcontrol.js';
import { Connection, ConnectionState, ConnectionType } from './state/connection.js';
import { Straight } from './track/straight.js';
import { Curve } from './track/curve.js';
import { Track } from './track/track.js';

export class Layout {
    private items: Map<string, Item>;
    public owner: LayoutControl;

    constructor(owner: LayoutControl) {
        this.items = new Map<string, Item>();
        this.owner = owner;
    }

    add(item: Item): void {
        this.items.set(item.id, item);
    }

    remove(itemOrId: string | Item): void {
        const itemId = typeof itemOrId === 'string' ? itemOrId : itemOrId.id;
        this.items.delete(itemId);
    }

    get(itemId: string): Item | undefined {
        return this.items.get(itemId);
    }

    getAll(): Item[] {
        return Array.from(this.items.values());
    }

    join(connections: [Connection, Connection][]): void {
        const processedTracks = new Set<Track>();

        connections.forEach(([proposed, target]) => {
            const proposedTrack = proposed.owner.owner;
            const isCurve = proposedTrack instanceof Curve;

            // Skip if the track has already been processed
            if (!processedTracks.has(proposedTrack)) {
                let dx = target.x - proposed.x;
                let dy = target.y - proposed.y;

                if (target.type === ConnectionType.Sink && proposed.type === ConnectionType.Source) {
                    // Apply delta to proposed owner's rail's owner track's x & y
                    if (isCurve) {
                        const startAngleRad = 0 * Math.PI / 180;
                        const orgX = proposedTrack.x + proposedTrack.radius * Math.cos(startAngleRad);
                        const orgY = proposedTrack.y + proposedTrack.radius * Math.sin(startAngleRad);

                        const angleInRadians = (-90 + proposedTrack.angle / 2) * (Math.PI / 180);
                        const centerX = proposedTrack.owner.centerX - proposedTrack.radius * Math.cos(angleInRadians);
                        const centerY = proposedTrack.owner.centerY - proposedTrack.radius * Math.sin(angleInRadians);
                        
                        const rotatedAngleRad = (-90) * Math.PI / 180;
                        const newX = centerX + proposedTrack.radius * Math.cos(rotatedAngleRad);
                        const newY = centerY + proposedTrack.radius * Math.sin(rotatedAngleRad);

                        const movX = orgX - newX;
                        const movY = newY - orgY;


                        proposedTrack.x += dx + movY;
                        proposedTrack.y += dy + movX;
                        proposedTrack.owner.rotate = -90;
                    }
                    else {
                        proposedTrack.x += dx;
                        proposedTrack.y += dy;
                    }
                } else if (target.type === ConnectionType.Sink && proposed.type === ConnectionType.Sink) {
                    if (isCurve) {
                        const xOffset = proposedTrack.rails[0].source.x - proposedTrack.rails[0].sink.x;
                        const yOffset = proposedTrack.rails[0].sink.y - proposedTrack.rails[0].source.y;

                        proposedTrack.x += dx - xOffset + proposedTrack.part.range.scale.distanceBetweenRails ;
                        proposedTrack.y += dy + yOffset ;
                        proposedTrack.owner.flipHorizontal = true;
                        proposedTrack.owner.rotate = 90;
                    }
                    else {
                        proposedTrack.x += dx + proposed.owner.part.length;
                        proposedTrack.y += dy;
                    }
                    // Apply delta as dx + proposed.rail.length, dy
                } else if (target.type === ConnectionType.Source && proposed.type === ConnectionType.Source) {
                    if (isCurve) {

                        const xOffset = proposedTrack.rails[0].source.x - proposedTrack.rails[0].sink.x;
                        const yOffset = proposedTrack.rails[1].sink.y - proposedTrack.rails[1].source.y;
                        proposedTrack.x += dx - yOffset + proposedTrack.part.range.scale.distanceBetweenRails;
                        proposedTrack.y += dy - xOffset;
                        proposedTrack.owner.flipHorizontal = true;
                        proposedTrack.owner.rotate = 45;
                    } else {
                        // Apply delta as dx - proposed.rail.length, dy
                        proposedTrack.x += dx - proposed.owner.part.length;
                        proposedTrack.y += dy;
                    }
                } else if (target.type === ConnectionType.Source && proposed.type === ConnectionType.Sink) {
                    if (isCurve) {

                        proposedTrack.x = proposed.x + dx;
                        proposedTrack.y = proposed.y + dy + proposedTrack.part.range.scale.distanceBetweenRails;

                        proposedTrack.owner.flipHorizontal = true;
                        proposedTrack.owner.rotate = -90;
                    } else {
                        // Add delta from proposed
                        proposedTrack.x += dx;
                        proposedTrack.y += dy;
                    }
                } else {
                    return; // Invalid connection type, skip this join
                }

                // Mark the track as processed
                processedTracks.add(proposedTrack);

                // Move the track to its new position (doesn't seem to need the imageOffset x & y)
                //proposedTrack.owner.moveTo(proposedTrack.x, proposedTrack.y);

                // Redraw the layout
                this.owner.drawShapes();
            }

            // Update the target properties
            proposed.target = target;
            proposed.state = ConnectionState.Connected;
            target.target = proposed;
            target.state = ConnectionState.Connected;

            // Log the join operation
            console.log(`Joining ${proposed.owner.owner.part.code} to ${target.owner.owner.part.code} at (${proposed.x}, ${proposed.y})`);
        });
    }
}











