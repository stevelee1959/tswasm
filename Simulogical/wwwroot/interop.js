async function waitForBlazor() {
    var ok = false;
    while (!ok) {
        try {
            const result = await callTestMethod();
            console.log(result);
            ok = true;
        } catch (e) {
            console.error(e);
            await new Promise(resolve => setTimeout(resolve, 100));
        }

    }

}

waitForBlazor();


window.callTestMethod = async function () {
    const result = await DotNet.invokeMethodAsync('Simulogical.Wasm', 'TestMethod');
    console.log(result);
    return result;
}