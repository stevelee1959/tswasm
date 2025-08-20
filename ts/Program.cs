using Microsoft.AspNetCore.Components.Web;
using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using Microsoft.JSInterop;
using TSWASM.Wasm;

namespace TSWASM
{
    public class Program
    {
        public static async Task Main(string[] args)
        {
            WebAssemblyHostBuilder builder = WebAssemblyHostBuilder.CreateDefault(args);
            builder.RootComponents.Add<HeadOutlet>("head::after");

            builder.Services.AddScoped(sp => new HttpClient { BaseAddress = new Uri(builder.HostEnvironment.BaseAddress) });

            WebAssemblyHost host = builder.Build();
            IJSRuntime jsRuntime = host.Services.GetRequiredService<IJSRuntime>();

            Application.RegisterDotNetObject(jsRuntime);

            await host.RunAsync();
        }
    }
}