// Ensure the global declarations are included
/// <reference path="./global.d.ts" />
async function waitForInitialization() {
    window.callPost = async function () {
        const result = await DotNet.invokeMethodAsync('Simulogical.Wasm', 'Ready');
        console.log(result);
        return result;
    };
    let ok = false;
    while (!ok) {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            const result = await window.callPost();
            console.log(result);
            ok = true;
        }
        catch {
        }
    }
}
class Application {
    constructor() {
        return new Proxy(this, {
            get: (target, prop, receiver) => {
                if (typeof prop === 'string' && !(prop in target)) {
                    return async (...args) => {
                        return await window.dotNetObject.invokeMethodAsync(prop, ...args);
                    };
                }
                return Reflect.get(target, prop, receiver);
            },
            set: (target, prop, value) => {
                if (typeof prop === 'string') {
                    window.dotNetObject.invokeMethodAsync('SetProperty', prop, value);
                }
                return Reflect.set(target, prop, value);
            }
        });
    }
    async syncProperty(prop) {
        const value = await window.dotNetObject.invokeMethodAsync('GetProperty', prop);
        this[prop] = value;
    }
}
document.addEventListener('DOMContentLoaded', async () => {
    await waitForInitialization();
    const appProxy = new Application();
    window.appProxy = appProxy; // Set global reference
    await appProxy.syncProperty('Property1'); // Sync initial value of Property1
    const result2 = await appProxy.Method1();
    console.log(result2);
    const result3 = await appProxy.Method2();
    console.log(result3);
    appProxy.Property1 = "blah";
});
window.registerDotNetObject = function (dotNetObject) {
    window.dotNetObject = dotNetObject;
};
window.dotNetObjectPropertyChanged = function (propertyName, value) {
    if (window.appProxy) {
        window.appProxy[propertyName] = value;
    }
};
//# sourceMappingURL=application.js.map