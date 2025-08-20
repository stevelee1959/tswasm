
export class Application {
    private static instance: Application;

    private constructor() {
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
