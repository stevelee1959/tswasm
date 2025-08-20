// Ensure the global declarations are included
/// <reference path="./global.d.ts" />

import * as Application from './application/application.js';


async function waitForInitialization() {
    window.callPost = async function () {
        const result = await DotNet.invokeMethodAsync('Pulse.Wasm', 'Ready');
        console.log(result);
        return result;
    }

    let ok: boolean = false;

    while (!ok) {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            const result = await window.callPost();
            console.log(result);
            ok = true;
        } catch {
        }
    }
}

class Main {
    [key: string]: any; // Add index signature

    constructor() {
        return new Proxy(this, {
            get: (target, prop, receiver) => {
                if (typeof prop === 'string' && !(prop in target)) {
                    return async (...args: any[]) => {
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

    async syncProperty(prop: string) {
        const value = await window.dotNetObject.invokeMethodAsync('GetProperty', prop);
        this[prop] = value;
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    await waitForInitialization();

    window.appProxy = new Main(); // Set global reference

    await window.appProxy.syncProperty('Property1'); // Sync initial value of Property1

    const result2 = await window.appProxy.Method1();
    console.log(result2);
    const result3 = await window.appProxy.Method2();
    console.log(result3);

    window.appProxy.Property1 = "blah";

    Application.start();
});

window.registerDotNetObject = function (dotNetObject: any) {
    window.dotNetObject = dotNetObject;
};

window.dotNetObjectPropertyChanged = function (propertyName: string, value: string) {
    if (window.appProxy) {
        window.appProxy[propertyName] = value;
    }
};