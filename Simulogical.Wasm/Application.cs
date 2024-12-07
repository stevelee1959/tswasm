using Microsoft.JSInterop;
using System.Threading.Tasks;

namespace Simulogical.Wasm
{
    public static class Post
    {
        [JSInvokable]
        public static Task<bool> Ready()
        {
            return Task.FromResult(true);
        }
    }

    public class Application
    {


        [JSInvokable]
        public Task<string> Method1()
        {
            return Task.FromResult("Method1");
        }

        public static void RegisterDotNetObject(IJSRuntime jsRuntime)
        {
            jsRuntime.InvokeVoidAsync("registerDotNetObject", DotNetObjectReference.Create(new Application()));
        }
    }
}
