export class BaseComponent extends HTMLElement {
    constructor() {
        super();
        this.shadowDomReady = false;
        this.pendingAttributeChanges = [];
        this.childrenReady = new Set();
        this.attachShadow({ mode: 'open' });
        // Create a promise that resolves when the application-ready event is fired
        this.applicationReadyPromise = new Promise((resolve) => {
            document.addEventListener('application-ready', () => {
                resolve();
            });
        });
        // Create a promise that resolves when shadowDomReady becomes true
        this.shadowDomReadyPromise = new Promise((resolve) => {
            this.resolveShadowDomReady = resolve;
        });
    }
    connectedCallback() {
        this.loadComponentStyles().then(() => {
            this.loadTemplate(this.getTemplateFileName(this.constructor.name)).then(html => {
                const fragment = document.createElement('template');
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
    onComponentLoaded() {
        // This method can be overridden by subclasses to perform actions after the component is loaded
    }
    applicationReady() {
        // This method can be overridden by subclasses to perform actions when the application is ready
        const parentElement = this.parentElement;
        if (parentElement instanceof BaseComponent) {
            parentElement.notifyChildReady(this);
            if (parentElement.areAllChildrenReady()) {
                parentElement.notifyAllChildrenReady();
            }
        }
    }
    notifyChildReady(child) {
        this.childrenReady.add(child);
    }
    notifyAllChildrenReady() {
        // This method can be overridden by subclasses to handle all children ready notifications
    }
    areAllChildrenReady() {
        const children = Array.from(this.children).filter(child => child instanceof BaseComponent);
        return children.every(child => this.childrenReady.has(child));
    }
    getTemplateFileName(className) {
        return `${className}.html`;
    }
    getStylesFileName(className) {
        return `${className}.css`;
    }
    static getBasePath() {
        return 'src/components';
    }
    async loadTemplate(fileName) {
        let currentClass = this.constructor;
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
    async loadComponentStyles() {
        const styles = [];
        let currentClass = this.constructor;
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
            const style = document.createElement('style');
            style.appendChild(document.createTextNode(css));
            this.shadowRoot?.appendChild(style);
        });
    }
    loadStyles(path, fileName) {
        return this.fetchFile(path, fileName);
    }
    fetchFile(path, fileName) {
        return fetch(`${path}/${fileName}`)
            .then(response => {
            if (!response.ok) {
                throw new Error('File not found');
            }
            return response.text();
        });
    }
    fileExists(path, fileName) {
        return fetch(`${path}/${fileName}`, { method: 'HEAD' })
            .then(response => response.ok)
            .catch(() => false);
    }
    getBasePathForClass(currentClass) {
        if (BaseComponent.shapeClasses.has(currentClass.name)) {
            return `${BaseComponent.getBasePath()}/shape/${currentClass.name}`;
        }
        return `${(currentClass.getBasePath ? currentClass.getBasePath() : BaseComponent.getBasePath())}/${currentClass.name}`;
    }
    static get observedAttributes() {
        return [];
    }
    attributeChangedCallback(name, oldValue, newValue) {
        if (this.shadowDomReady) {
            this.handleAttributeChange(name, oldValue, newValue);
        }
        else {
            this.pendingAttributeChanges.push({ name, oldValue, newValue });
        }
    }
    handleAttributeChange(name, oldValue, newValue) {
        // This method should be overridden by subclasses to handle attribute changes
    }
    processPendingAttributeChanges() {
        this.pendingAttributeChanges.forEach(({ name, oldValue, newValue }) => {
            this.handleAttributeChange(name, oldValue, newValue);
        });
        this.pendingAttributeChanges = [];
    }
}
BaseComponent.shapeClasses = new Set(["Arc", "Line", "Bezier", "Polygon", "Rect", "Ellipse", "Circle", "FilledShape", "LineShape", "BaseShape"]);
//# sourceMappingURL=basecomponent.js.map