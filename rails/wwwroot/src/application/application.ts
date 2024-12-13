import './ui/trackcontrol/trackcontrol.js';
import './ui/layoutcontrol/layoutcontrol.js';
import './ui/toolbox/toolbox.js';
import './ui/dropdown/manufacturerdropdown.js';

import { Manufacturers } from './manufacturer/manufacturers.js';
import { Hornby } from './manufacturer/hornby/hornby.js';

export class Application {
    private static instance: Application;
    public static readonly manufacturers: Manufacturers = new Manufacturers();

    private constructor() {
       const hornby = new Hornby();
       Application.manufacturers.addManufacturer(hornby);
    }

    public static getInstance(): Application {
        if (!Application.instance) {
            Application.instance = new Application();
        }
        return Application.instance;
    }

    start() {
        // Custom logic for starting the application

        const event = new CustomEvent('application-ready', {
            detail: { message: 'Application is ready' }
        });

        document.dispatchEvent(event);
    }
}

export function start() {
    const app = Application.getInstance();
    app.start();
}
