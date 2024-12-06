using Microsoft.JSInterop;
using System.Threading.Tasks;

namespace Simulogical.Wasm
{
    public static class Interop
    {
        [JSInvokable]
        public static Task<string> Post()
        {
            return Task.FromResult("Hello from C#");
        }
    }
}

