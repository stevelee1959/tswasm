// wwwroot/application/scale/Scale.ts

export class Scale {
    name: string;
    scaleFactor: string;
    trackCenter: number;
    railWidth: number;
    distanceBetweenRails: number;
    sleeperWidth: number;
    sleeperLength: number;
    sleeperGap: number;

    constructor(name: string, scaleFactor: string, trackCenter: number, railWidth: number, distanceBetweenRails: number, sleeperWidth: number, sleeperLength: number, sleeperGap: number) {
        this.name = name;
        this.scaleFactor = scaleFactor;
        this.trackCenter = trackCenter;
        this.railWidth = railWidth;
        this.distanceBetweenRails = distanceBetweenRails;
        this.sleeperWidth = sleeperWidth;
        this.sleeperLength = sleeperLength;
        this.sleeperGap = sleeperGap;
    }
}


