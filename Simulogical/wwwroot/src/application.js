// application.ts
// Ensure the global declarations are included
/// <reference path="./global.d.ts" />
async function waitForWasmInitialization() {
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
document.addEventListener('DOMContentLoaded', async () => {
    await waitForWasmInitialization();
    const result2 = await applicationProxy.Method1();
    console.log(result2);
});
window.registerDotNetObject = function (dotNetObject) {
    window.dotNetObject = dotNetObject;
};
const applicationProxy = new Proxy({}, {
    get: function (target, prop) {
        return async function (...args) {
            return await window.dotNetObject.invokeMethodAsync(prop, ...args);
        };
    }
});
//# sourceMappingURL=application.js.map