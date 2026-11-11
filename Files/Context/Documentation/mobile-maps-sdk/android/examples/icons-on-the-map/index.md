---
title: "Icons on the Map"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/examples/android/icons-on-the-map/"
platform: "android"
content_type: "examples"
fetched_at: "2026-11-03T23:33:17.739Z"
---
# Icons on the Map

*The Mobile Maps SDK examples require that you first [complete the initial project set-up](../../guides/getting-started/index.md#installation).*

Display an icon at a location.

![Display Icons](https://developer.trimblemaps.com/mobile-maps-sdk/img/mobile-maps-icons-on-the-map.png)

### activity\_sample\_icons\_on\_map.xml

```xml
<FrameLayout xmlns:android="http://schemas.android.com/apk/res/android" android:layout_height="match_parent" android:layout_width="match_parent">
<com.trimblemaps.mapsdk.maps.MapView android:id="@+id/mapView" android:layout_width="match_parent" android:layout_height="match_parent"/>
</FrameLayout>
```

### Sample Code

Before running the Java or Kotlin code, the theme needs to be set in the `Theme.xml` file as shown below.

```xml
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="Theme.AsyncAcctInit" parent="Theme.AppCompat" />
</resources>
```

**Java**

```Java
package com.trimblemaps.navigationexamples;

import android.content.Context;
import android.graphics.Bitmap;
import android.os.Bundle;

import androidx.appcompat.app.AppCompatActivity;

import com.trimblemaps.account.LicensedFeature;
import com.trimblemaps.account.TrimbleMapsAccountManager;
import com.trimblemaps.account.models.TrimbleMapsAccount;
import com.trimblemaps.geojson.Feature;
import com.trimblemaps.geojson.FeatureCollection;
import com.trimblemaps.geojson.Geometry;
import com.trimblemaps.geojson.Point;
import com.trimblemaps.mapsdk.TrimbleMaps;
import com.trimblemaps.mapsdk.R.drawable;
import com.trimblemaps.mapsdk.camera.CameraPosition;
import com.trimblemaps.mapsdk.geometry.LatLng;
import com.trimblemaps.mapsdk.maps.MapView;
import com.trimblemaps.mapsdk.maps.OnMapReadyCallback;
import com.trimblemaps.mapsdk.maps.Style;
import com.trimblemaps.mapsdk.maps.TrimbleMapsMap;
import com.trimblemaps.mapsdk.style.expressions.Expression;
import com.trimblemaps.mapsdk.style.layers.Layer;
import com.trimblemaps.mapsdk.style.layers.PropertyFactory;
import com.trimblemaps.mapsdk.style.layers.PropertyValue;
import com.trimblemaps.mapsdk.style.layers.SymbolLayer;
import com.trimblemaps.mapsdk.style.sources.GeoJsonSource;
import com.trimblemaps.mapsdk.style.sources.Source;
import com.trimblemaps.mapsdk.utils.BitmapUtils;

import java.util.Collections;
import java.util.Enumeration;
import java.util.List;
import java.util.Vector;

import org.jetbrains.annotations.NotNull;
import org.jetbrains.annotations.Nullable;

public final class SampleIconsOnMapActivity extends AppCompatActivity {
    private MapView mapView;
    private TrimbleMapsMap map;

    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        TrimbleMapsAccount trimbleMapsAccount = TrimbleMapsAccount.builder().apiKey("Your-API-key-here").addLicensedFeature(LicensedFeature.MAPS_SDK).build();
        TrimbleMapsAccountManager.initialize(trimbleMapsAccount);
        TrimbleMapsAccountManager.awaitInitialization();
        TrimbleMaps.getInstance((Context) this);
        setContentView(R.layout.activity_sample_icons_on_map);
        final String sourceLayerId = "myIconSample";
        final String iconId = "myIcon";

        Vector<Feature> vectorFeature = new Vector<Feature>();
        Feature feature = Feature.fromGeometry((Geometry) Point.fromLngLat(-115.9107003346756, 33.837139214173405));
        feature.addStringProperty("name", "Redwood National Park");
        vectorFeature.add(feature);

        feature = Feature.fromGeometry((Geometry) Point.fromLngLat(-119.54168883187751, 37.86132968939011));
        feature.addStringProperty("name", "Yosemite National Park");
        vectorFeature.add(feature);

        feature = Feature.fromGeometry((Geometry) Point.fromLngLat(-118.56866072531929, 36.48423806412702));
        feature.addStringProperty("name", "Sequoia National Park");
        vectorFeature.add(feature);

        feature = Feature.fromGeometry((Geometry) Point.fromLngLat(-117.08631663205512, 36.50272677393764));
        feature.addStringProperty("name", "Death Valley National Park");
        vectorFeature.add(feature);

        feature = Feature.fromGeometry((Geometry) Point.fromLngLat(-115.9107003346756, 33.837139214173405));
        feature.addStringProperty("name", "Joshua Tree National Park");
        vectorFeature.add(feature);

        Enumeration<Feature> e = vectorFeature.elements();
        final List features = Collections.list(e);
        this.mapView = (MapView) this.findViewById(R.id.mapView);
        if (this.mapView != null) {
            this.mapView.getMapAsync((OnMapReadyCallback) (new OnMapReadyCallback() {
                public final void onMapReady(@NotNull TrimbleMapsMap trimbleMapsMap) {
                    map = trimbleMapsMap;

                    Style.Builder styleBuilder = (new Style.Builder()).fromUri(Style.TrimbleMobileStyle.MOBILE_DAY);

                    trimbleMapsMap.setStyle(styleBuilder.withImage(iconId, BitmapUtils.getBitmapFromDrawable(SampleIconsOnMapActivity.this.getDrawable(drawable.trimblemaps_marker_icon_default))).withSource((Source) (new GeoJsonSource(sourceLayerId, FeatureCollection.fromFeatures(features)))).withLayer((Layer) (new SymbolLayer(sourceLayerId, sourceLayerId)).withProperties(new PropertyValue[]{PropertyFactory.iconImage(iconId), PropertyFactory.iconSize(1.0F), PropertyFactory.iconIgnorePlacement(true), PropertyFactory.iconAllowOverlap(true), PropertyFactory.textField(Expression.get("name")), PropertyFactory.textSize(12.0F), PropertyFactory.textColor(-12303292),
                            PropertyFactory.textOffset(new Float[]{0f, 1f})})));
                    if (map != null) {
                        map.setCameraPosition((new CameraPosition.Builder()).target(new LatLng(37.226304283326805, -120.7503389562311)).zoom(4.5).build());
                    }

                }
            }));
        }

    }

    protected void onStart() {
        super.onStart();

        if (this.mapView != null) {
            this.mapView.onStart();
        }

    }

    protected void onResume() {
        super.onResume();

        if (this.mapView != null) {
            this.mapView.onResume();
        }

    }

    protected void onPause() {
        super.onPause();

        if (this.mapView != null) {
            this.mapView.onPause();
        }

    }

    protected void onStop() {
        super.onStop();

        if (this.mapView != null) {
            this.mapView.onStop();
        }

    }

    public void onLowMemory() {
        super.onLowMemory();

        if (this.mapView != null) {
            this.mapView.onLowMemory();
        }

    }

    protected void onDestroy() {
        super.onDestroy();

        if (this.mapView != null) {
            this.mapView.onDestroy();
        }

    }
}
```

**Kotlin**

```Kotlin
package com.trimblemaps.kotlinsamples.samples

import android.graphics.Color
import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import com.trimblemaps.account.LicensedFeature
import com.trimblemaps.account.TrimbleMapsAccountManager
import com.trimblemaps.account.models.TrimbleMapsAccount
import com.trimblemaps.geojson.Feature
import com.trimblemaps.geojson.FeatureCollection
import com.trimblemaps.geojson.Point
import com.trimblemaps.mapsdk.TrimbleMaps
import com.trimblemaps.mapsdk.camera.CameraPosition
import com.trimblemaps.mapsdk.geometry.LatLng
import com.trimblemaps.mapsdk.maps.MapView
import com.trimblemaps.mapsdk.maps.Style
import com.trimblemaps.mapsdk.maps.TrimbleMapsMap
import com.trimblemaps.mapsdk.style.expressions.Expression.get
import com.trimblemaps.mapsdk.style.layers.PropertyFactory.iconAllowOverlap
import com.trimblemaps.mapsdk.style.layers.PropertyFactory.iconIgnorePlacement
import com.trimblemaps.mapsdk.style.layers.PropertyFactory.iconImage
import com.trimblemaps.mapsdk.style.layers.PropertyFactory.iconSize
import com.trimblemaps.mapsdk.style.layers.PropertyFactory.textColor
import com.trimblemaps.mapsdk.style.layers.PropertyFactory.textField
import com.trimblemaps.mapsdk.style.layers.PropertyFactory.textOffset
import com.trimblemaps.mapsdk.style.layers.PropertyFactory.textSize
import com.trimblemaps.mapsdk.style.layers.SymbolLayer
import com.trimblemaps.mapsdk.style.sources.GeoJsonSource
import com.trimblemaps.mapsdk.utils.BitmapUtils

class SampleIconsOnMapActivity : AppCompatActivity() {
    private var mapView: MapView? = null
    private var map: TrimbleMapsMap? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Authorize the api key for the session.
        // .apiKey() requires your Trimble Maps API key
        val trimbleMapsAccount = TrimbleMapsAccount.builder()
            .apiKey("Your-API-key-here")
            .addLicensedFeature(LicensedFeature.MAPS_SDK)
            .build()

        // Initialize the session
        TrimbleMapsAccountManager.initialize(trimbleMapsAccount)
        TrimbleMapsAccountManager.awaitInitialization()

        // Get an instance of the map, done before the layout is set.
        TrimbleMaps.getInstance(this)

        setContentView(R.layout.activity_sample_icons_on_map)

        // Content for the map, source with geojson and a symbol layer to display the icons on the map
        val sourceLayerId = "myIconSample"
        val iconId = "myIcon"
        val features = listOf(
            Feature.fromGeometry(
                Point.fromLngLat(
                    -124.04248631027056,
                    41.399886315073665
                )
            ).apply{addStringProperty("name", "Redwood National Park")},
            Feature.fromGeometry(
                Point.fromLngLat(
                    -119.54168883187751,
                    37.86132968939011
                )
            ).apply{addStringProperty("name", "Yosemite National Park")},
            Feature.fromGeometry(
                Point.fromLngLat(
                    -118.56866072531929,
                    36.48423806412702
                )
            ).apply{addStringProperty("name", "Sequoia National Park")},
            Feature.fromGeometry(
                Point.fromLngLat(
                    -117.08631663205512,
                    36.50272677393764
                )
            ).apply{addStringProperty("name", "Death Valley National Park")},
            Feature.fromGeometry(
                Point.fromLngLat(
                    -115.9107003346756,
                    33.837139214173405
                )
            ).apply{addStringProperty("name", "Joshua Tree National Park")}
        )

        // Set up the MapView from the layout
        mapView = findViewById(R.id.mapView)
        // the onMapReadyCallback is fired when the map is ready to be worked with
        mapView?.getMapAsync { trimbleMapsMap ->
            map = trimbleMapsMap

            trimbleMapsMap.setStyle(
                Style
                    .Builder()
                    .fromUri(Style.TrimbleMobileStyle.MOBILE_DAY)
                    // Add the image to the map so it can be referenced by our source and layers later
                    .withImage(
                        iconId, BitmapUtils.getBitmapFromDrawable(
                            getDrawable(com.trimblemaps.mapsdk.R.drawable.trimblemaps_marker_icon_default)
                        )!!
                    )
                    .withSource(
                        GeoJsonSource(
                            sourceLayerId,
                            FeatureCollection.fromFeatures(features)
                        )
                    )
                    .withLayer(
                        SymbolLayer(sourceLayerId, sourceLayerId).withProperties(
                            iconImage(iconId),
                            iconSize(1f),
                            iconIgnorePlacement(true),
                            iconAllowOverlap(true),
                            textField(get("name")), // use the name property of the feature as the label
                            textSize(12f),
                            textColor(Color.DKGRAY),
                            textOffset(floatArrayOf(0f, 1f).toTypedArray()) // Offset the text to be under the icon
                        )
                    )
            )

            map?.cameraPosition = CameraPosition.Builder()
                .target(LatLng(37.226304283326805, -120.7503389562311))
                .zoom(4.5)
                .build()
        }
    }

    /**
     * Activity Overrides
     */
    override fun onStart() {
        super.onStart()
        mapView?.onStart()
    }

    override fun onResume() {
        super.onResume()
        mapView?.onResume()
    }

    override fun onPause() {
        super.onPause()
        mapView?.onPause()
    }

    override fun onStop() {
        super.onStop()
        mapView?.onStop()
    }

    override fun onLowMemory() {
        super.onLowMemory()
        mapView?.onLowMemory()
    }

    override fun onDestroy() {
        super.onDestroy()
        mapView?.onDestroy()
    }
}
```
