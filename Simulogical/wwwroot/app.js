// app.ts
// Ensure the global declarations are included
/// <reference path="./global.d.ts" />
async function waitForBlazor() {
    var ok = false;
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
document.addEventListener('DOMContentLoaded', () => {
    waitForBlazor();
});
window.callPost = async function () {
    const result = await DotNet.invokeMethodAsync('Simulogical.Wasm', 'Post');
    console.log(result);
    return result;
};
//# sourceMappingURL=app.js.map