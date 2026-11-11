---
title: "Icons on the map"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/examples/maui-android/icons-on-the-map/"
platform: "maui-android"
content_type: "examples"
fetched_at: "2026-11-03T23:34:11.269Z"
---
# Icons on the map

*The Mobile Maps SDK examples require that you first [complete the initial project set-up](../../guides/getting-started/index.md#installation).*

![Icons on a Map](https://developer.trimblemaps.com/mobile-maps-sdk/img/mobile-maps-icons-on-the-map.png)

### IconsOnMapLayer.xaml

```xml
<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             x:Class="TrimbleMaps.MapSDK.Sample.IconsOnMapLayer"
             Title="Hazard Icon on Map layer" xmlns:TrimbleMaps="clr-namespace:TrimbleMaps.Controls.Forms;assembly=TrimbleMaps.MapsSDK">
    <ContentPage.Content>
       <TrimbleMaps:MapView
    x:Name="Map"
    ShowUserLocation="true"
    UserLocationTracking="None"
    ZoomMaxLevel="21"
    CompassEnabled="True"
    CompassFadeFacingNorth="False"
    />
    </ContentPage.Content>
</ContentPage>
```

### IconsOnMapLayer.xaml.cs

```cs
using TrimbleMaps.Controls.Forms;
using TrimbleMaps.MapsSDK;
using TrimbleMaps.MapsSDK.Annotations;

namespace TrimbleMaps.MapSDK.Sample
{

    public partial class HazardIcon : ContentPage
    {
        const string HAZARD_ICON = "usps_hazard";

        public HazardIcon()
        {
            InitializeComponent();
            Setup();
        }

        private void Setup()
        {
            Map.Center = new TrimbleMaps.MapsSDK.LatLng(40.7135, -74.0066);
            Map.ZoomMinLevel = 10;
            Map.MapStyle = MapStyle.MOBILE_DAY;
            Map.Show3dBuildingLayer = true;

            Map.DidFinishLoadingStyleCommand = new Command<MapStyle>(DidFinishLoadingStyle);
            Map.DidTapOnMarkerCommand = new Command<string>(DidTapOnMarker);
        }

        public void DidFinishLoadingStyle(MapStyle style)
        {
            Map.Functions.AddStyleImage(new IconImageSource()
            {
                Id = HAZARD_ICON,
                Source = ImageSource.FromResource("MapSDK.Sample.Resources.Images.hazard.png")
            });

            var symbol = GetSymbol(new TrimbleMaps.MapsSDK.LatLng(40.7135, -74.0066));

            Map.Annotations = new[] { symbol };
        }

        private void DidTapOnMarker(string id)
        {
            var symbol = Map.Annotations.FirstOrDefault(x => x.Id == id) as SymbolAnnotation;

            if (symbol == null) return;

            var coords = symbol.Coordinates;

            var position = new CameraPosition
            {
                Target = symbol.Coordinates,
                Zoom = 19.0
            };

            Map.Functions.AnimateCamera(position, 300);
        }

        private SymbolAnnotation GetSymbol(TrimbleMaps.MapsSDK.LatLng point)
        {

            return new SymbolAnnotation
            {
                Coordinates = point,
                IconImage = HAZARD_ICON,
                IconSize = 0.6f,
                TextField = "Hazard",
                TextOffset = new[] { 0f, -1.6f },
                TextColor = Color.FromRgb(255, 0, 0),
                TextAnchor = "Bottom",
                TextSize = 16f,
                Id = Guid.NewGuid().ToString()
            };
        }
    }
}
```
