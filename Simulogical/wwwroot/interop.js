
async function waitForBlazor() {
    var ok = false;
    while (!ok) {
        try {
            await new Promise(resolve => setTimeout(resolve, 100));
            const result = await callTestMethod();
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

window.callTestMethod = async function () {
    const result = await DotNet.invokeMethodAsync('Simulogical.Wasm', 'TestMethod');
    console.log(result);
    return result;
}