// wwwroot/scripts/application/part/PartKey.ts

export enum PartType {
    Track = 'Track',
    Other = 'Other'
}

export class PartKey {
    public id: string;

    constructor(type: PartType, manufacturer: string, range: string, code: string) {
        this.id = `${type}-${manufacturer}-${range}-${code}`;
    }
}
