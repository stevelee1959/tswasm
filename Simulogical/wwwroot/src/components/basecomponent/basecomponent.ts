
export abstract class BaseComponent extends HTMLElement {
    private shadowDomReady: boolean = false;
    private pendingAttributeChanges: { name: string; oldValue: string; newValue: string }[] = [];
    private applicationReadyPromise: Promise<void>;
    private shadowDomReadyPromise: Promise<void>;
    private resolveShadowDomReady: () => void;
    private childrenReady: Set<BaseComponent> = new Set();
    private static shapeClasses: Set<string> = new Set(["Arc", "Line", "Bezier", "Polygon", "Rect", "Ellipse", "Circle", "FilledShape", "LineShape", "BaseShape"]);

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });

        // Create a promise that resolves when the application-ready event is fired
        this.applicationReadyPromise = new Promise<void>((resolve) => {
            document.addEventListener('application-ready', () => {
                resolve();
            });
        });

        // Create a promise that resolves when shadowDomReady becomes true
        this.shadowDomReadyPromise = new Promise<void>((resolve) => {
            this.resolveShadowDomReady = resolve;
        });
    }

    protected connectedCallback(): void {
        this.loadComponentStyles().then(() => {
            this.loadTemplate(this.getTemplateFileName(this.constructor.name)).then(html => {
                const fragment: HTMLTemplateElement = document.createElement('template');
                fragment.innerHTML = html;
                fragment.content.childNodes?.forEach(child => this.shadowRoot?.appendChild(child));
                this.shadowDomReady = true;
                this.onComponentLoaded();
                this.processPendingAttributeChanges();
                this.resolveShadowDomReady();
            });
        });

        // Call applicationReady when both promises complete
        Promise.all([this.applicationReadyPromise, this.shadowDomReadyPromise]).then(() => {
            this.applicationReady();
        });
    }

    protected onComponentLoaded(): void {
        // This method can be overridden by subclasses to perform actions after the component is loaded
    }

    protected applicationReady(): void {
        // This method can be overridden by subclasses to perform actions when the application is ready
        const parentElement = this.parentElement;
        if (parentElement instanceof BaseComponent) {
            parentElement.notifyChildReady(this);
            if (parentElement.areAllChildrenReady()) {
                parentElement.notifyAllChildrenReady();
            }
        }
    }

    protected notifyChildReady(child: BaseComponent): void {
        this.childrenReady.add(child);
    }

    protected notifyAllChildrenReady(): void {
        // This method can be overridden by subclasses to handle all children ready notifications
    }

    private areAllChildrenReady(): boolean {
        const children = Array.from(this.children).filter(child => child instanceof BaseComponent) as BaseComponent[];
        return children.every(child => this.childrenReady.has(child));
    }

    protected getTemplateFileName(className: string): string {
        return `${className}.html`;
    }

    protected getStylesFileName(className: string): string {
        return `${className}.css`;
    }

    static getBasePath(): string {
        return 'src/components';
    }

    protected async loadTemplate(fileName: string): Promise<string> {
        let currentClass: any = this.constructor;
        while (currentClass && currentClass.name !== 'BaseComponent') {
            const templateFileName = this.getTemplateFileName(currentClass.name);
            const basePath = this.getBasePathForClass(currentClass);
            const templateExists = await this.fileExists(basePath, templateFileName);
            if (templateExists) {
                return this.fetchFile(basePath, templateFileName);
            }
            currentClass = Object.getPrototypeOf(currentClass);
        }
        throw new Error('Template file not found in any ancestor class');
    }

    protected async loadComponentStyles(): Promise<void> {
        const styles: string[] = [];
        let currentClass: any = this.constructor;

        while (currentClass && currentClass.name !== 'HTMLElement') {
            const stylesFileName = this.getStylesFileName(currentClass.name);
            const basePath = this.getBasePathForClass(currentClass);
            const stylesExist = await this.fileExists(basePath, stylesFileName);
            if (stylesExist) {
                const css = await this.loadStyles(basePath, stylesFileName);
                styles.push(css);
            }
            currentClass = Object.getPrototypeOf(currentClass);
        }

        styles.reverse().forEach(css => {
            const style: HTMLStyleElement = document.createElement('style');
            style.appendChild(document.createTextNode(css));
            this.shadowRoot?.appendChild(style);
        });
    }

    protected loadStyles(path: string, fileName: string): Promise<string> {
        return this.fetchFile(path, fileName);
    }

    private fetchFile(path: string, fileName: string): Promise<string> {
        return fetch(`${path}/${fileName}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('File not found');
                }
                return response.text();
            });
    }

    private fileExists(path: string, fileName: string): Promise<boolean> {
        return fetch(`${path}/${fileName}`, { method: 'HEAD' })
            .then(response => response.ok)
            .catch(() => false);
    }

    private getBasePathForClass(currentClass: any): string {
        if (BaseComponent.shapeClasses.has(currentClass.name)) {
            return `${BaseComponent.getBasePath()}/shape/${currentClass.name}`;
        }
        return `${(currentClass.getBasePath ? currentClass.getBasePath() : BaseComponent.getBasePath())}/${currentClass.name}`;
    }

    static get observedAttributes(): string[] {
        return [];
    }

    protected attributeChangedCallback(name: string, oldValue: string, newValue: string) {
        if (this.shadowDomReady) {
            this.handleAttributeChange(name, oldValue, newValue);
        } else {
            this.pendingAttributeChanges.push({ name, oldValue, newValue });
        }
    }

    protected handleAttributeChange(name: string, oldValue: string, newValue: string) {
        // This method should be overridden by subclasses to handle attribute changes
    }

    private processPendingAttributeChanges() {
        this.pendingAttributeChanges.forEach(({ name, oldValue, newValue }) => {
            this.handleAttributeChange(name, oldValue, newValue);
        });
        this.pendingAttributeChanges = [];
    }
}
