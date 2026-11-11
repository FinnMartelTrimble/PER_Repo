---
title: "Creating a map view"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maui-android-sdk/map-view-and-style/"
platform: "maui-android"
content_type: "guides"
fetched_at: "2026-11-03T23:35:11.043Z"
---
# Creating a map view

A Trimble Maps map view can be created and used directly in xaml by retrieving the `TrimbleMapsMap`. **Keep in mind that an account [must be initialized](../getting-started/index.md#authentication) before using the map view.**

```xml
<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             x:Class="TrimbleMaps.MapSDK.Sample.BaseLayer"
             Title="BaseLayer" xmlns:TrimbleMaps="clr-namespace:TrimbleMaps.Controls.Forms;assembly=TrimbleMaps.MapsSDK" >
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

Adding **xmlns:TrimbleMaps=“clr-namespace:TrimbleMaps.Controls.Forms;assembly=TrimbleMaps.MapsSDK** to use **TrimbleMaps.MapView** namespace.

After retrieving the map view

```cs
using TrimbleMaps.Controls.Forms;

namespace TrimbleMaps.MapSDK.Sample
{
    public partial class BaseLayer : ContentPage
    {
        public BaseLayer()
        {
            InitializeComponent();
            Setup();
        }

        private void Setup()
        {
            Map.Center = new TrimbleMaps.MapsSDK.LatLng(40.7135, -74.0066);
            Map.ZoomMinLevel = 10;
            Map.MapStyle = MapStyle.MOBILE_DAY;
        }
    }
}
```
