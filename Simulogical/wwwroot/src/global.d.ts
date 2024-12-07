// global.d.ts
interface Window {
    callPost: () => Promise<boolean>;
    registerDotNetObject: (dotNetObject: any) => void;
    dotNetObject: any;
    dotNetObjectPropertyChanged: (propertyName: string, value: string) => void;
    appProxy: Application;
}

declare var DotNet: {
    invokeMethodAsync: (assemblyName: string, methodName: string, ...args: any[]) => Promise<any>;
};
