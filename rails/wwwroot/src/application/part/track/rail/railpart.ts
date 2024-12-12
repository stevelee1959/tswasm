// wwwroot/application/track/Rail.ts

export enum RailType {
    Inner,
    Outer
}

export abstract class RailPart {
    type: RailType;
    length: number;

    constructor(type: RailType, length: number) {
        this.type = type;
        this.length = length;
    }
}
