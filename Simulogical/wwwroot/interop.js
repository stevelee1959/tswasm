window.callTestMethod = async function () {
    const result = await DotNet.invokeMethodAsync('Simulogical.Wasm', 'TestMethod');
    console.log(result);
    return result;
}