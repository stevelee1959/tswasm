// global.d.ts
interface Window {
    callPost: () => Promise<string>;
}

declare var DotNet: {
    invokeMethodAsync: (assemblyName: string, methodName: string, ...args: any[]) => Promise<any>;
};
