using Microsoft.JSInterop;
using System.Reflection;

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
        private static IJSRuntime JSRuntime { get; set; }

        private string _property1;

        private bool IgnorePropertyChanged { get; set; }

        public string Property1
        {
            get => _property1;
            set
            {
                if (_property1 != value)
                {
                    _property1 = value;
                    NotifyPropertyChanged(nameof(Property1), value);
                }
            }
        }

        [JSInvokable]
        public Task<string> Method1()
        {
            return Task.FromResult("Method1");
        }

        [JSInvokable]
        public Task<string> Method2()
        {
            return Task.FromResult("Method2");
        }

        [JSInvokable]
        public Task SetProperty(string propertyName, string value)
        {
            PropertyInfo property = GetType().GetProperty(propertyName);

            if (property != null && property.PropertyType == typeof(string))
            {
                try
                {
                    IgnorePropertyChanged = true;

                    property.SetValue(this, value);
                }
                finally
                {
                    IgnorePropertyChanged = false;
                }
            }
            return Task.CompletedTask;
        }

        [JSInvokable]
        public Task<string> GetProperty(string propertyName)
        {
            PropertyInfo property = GetType().GetProperty(propertyName);

            if (property != null && property.PropertyType == typeof(string))
            {
                return Task.FromResult((string)property.GetValue(this));
            }
            return Task.FromResult<string>(null);
        }

        private void NotifyPropertyChanged(string propertyName, string value)
        {
            if (!IgnorePropertyChanged)
            {
                JSRuntime.InvokeVoidAsync("window.dotNetObjectPropertyChanged", propertyName, value).AsTask().Wait();
            }
        }

        public static void RegisterDotNetObject(IJSRuntime jsRuntime)
        {
            JSRuntime = jsRuntime;
            jsRuntime.InvokeVoidAsync("registerDotNetObject", DotNetObjectReference.Create(new Application())).AsTask().Wait();
        }
    }
}