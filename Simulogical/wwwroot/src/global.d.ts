// global.d.ts
interface Window {
    callPost: () => Promise<string>;
    registerDotNetObject: (dotNetObject: any) => void;
    dotNetObject: any;
}

declare var DotNet: {
    invokeMethodAsync: (assemblyName: string, methodName: string, ...args: any[]) => Promise<any>;
};
