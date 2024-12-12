// wwwroot/application/manufacturer/Hornby.ts

import { Manufacturer } from '../manufacturer.js';
import { HornbyOO } from '../../range/oo/hornbyoo.js';

export class Hornby extends Manufacturer {
    constructor() {
        super('Hornby');
        this.addRange(new HornbyOO(this));
    }
}
