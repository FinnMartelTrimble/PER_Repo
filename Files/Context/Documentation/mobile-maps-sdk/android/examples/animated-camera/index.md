---
title: "Animated Camera"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/examples/android/animated-camera/"
platform: "android"
content_type: "examples"
fetched_at: "2026-11-03T23:32:54.661Z"
---
# Animated Camera

*The Mobile Maps SDK examples require that you first [complete the initial project set-up](../../guides/getting-started/index.md#installation).*

Fly to a location on the map.

### activity\_sample\_animated\_camera.xml

```xml
<FrameLayout xmlns:android="http://schemas.android.com/apk/res/android" android:layout_height="match_parent" android:layout_width="match_parent">
<com.trimblemaps.mapsdk.maps.MapView android:id="@+id/mapView" android:layout_width="match_parent" android:layout_height="match_parent"/>
<Button android:id="@+id/btn_randomAnimation" android:layout_height="wrap_content" android:layout_width="wrap_content" android:text="Fly Somewhere"/>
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
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import androidx.appcompat.app.AppCompatActivity;
import com.trimblemaps.account.LicensedFeature;
import com.trimblemaps.account.TrimbleMapsAccountManager;
import com.trimblemaps.account.models.TrimbleMapsAccount;
import com.trimblemaps.mapsdk.TrimbleMaps;
import com.trimblemaps.mapsdk.camera.CameraPosition;
import com.trimblemaps.mapsdk.camera.CameraUpdate;
import com.trimblemaps.mapsdk.camera.CameraUpdateFactory;
import com.trimblemaps.mapsdk.geometry.LatLng;
import com.trimblemaps.mapsdk.maps.MapView;
import com.trimblemaps.mapsdk.maps.OnMapReadyCallback;
import com.trimblemaps.mapsdk.maps.TrimbleMapsMap;
import java.util.Arrays;
import java.util.List;
import java.util.Random;
import org.jetbrains.annotations.NotNull;
import org.jetbrains.annotations.Nullable;
import com.trimblemaps.mapsdk.maps.Style;

public final class SampleAnimatedCameraActivity extends AppCompatActivity {
    private MapView mapView;
    private TrimbleMapsMap map;
    private final List<LatLng> cities = Arrays.asList(new LatLng[]{new LatLng(39.765654371695554, -104.97953028057314), new LatLng(36.17154274531701, -115.15669159394326), new LatLng(33.45718847708079, -112.074932293209), new LatLng(40.75525433174506, -111.88587090500303)});

    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        TrimbleMapsAccount trimbleMapsAccount = TrimbleMapsAccount.builder().apiKey("Your-API-key-here").addLicensedFeature(LicensedFeature.MAPS_SDK).build();
        TrimbleMapsAccountManager.initialize(trimbleMapsAccount);
        TrimbleMapsAccountManager.awaitInitialization();
        TrimbleMaps.getInstance((Context) this);
        setContentView(R.layout.activity_sample_animated_camera);

        Button btn_randomAnimation = findViewById(R.id.btn_randomAnimation);
        btn_randomAnimation.setOnClickListener((View.OnClickListener) (new View.OnClickListener() {
            public final void onClick(View it) {

                double min = 10.0; // Lower bound (inclusive)
                double max = 12.0; // Upper bound (exclusive)

                Random random = new Random();
                double randomZoom = min + (max - min) * random.nextDouble();
                LatLng randomCity = (LatLng) cities.get(random.nextInt(cities.size()));
                CameraUpdate cameraUpdate = CameraUpdateFactory.newLatLngZoom(randomCity, randomZoom);
                // Animate the camera and provide an (optional) duration for the change in milliseconds
                map.animateCamera(cameraUpdate, 1000);

            }
        }));
        // Set up the MapView from the layout
        mapView = findViewById(R.id.mapView);

        mapView.getMapAsync((OnMapReadyCallback) (new OnMapReadyCallback() {
            public final void onMapReady(@NotNull TrimbleMapsMap trimbleMapsMap) {
                map = trimbleMapsMap;
                trimbleMapsMap.setStyle(Style.TrimbleMobileStyle.MOBILE_DAY);
                if (map != null) {
                    map.setCameraPosition((new CameraPosition.Builder()).target((LatLng) cities.get(0)).zoom(11.0).build());
                }
            }
        }));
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

import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import android.widget.Button
import com.trimblemaps.account.LicensedFeature
import com.trimblemaps.account.TrimbleMapsAccountManager
import com.trimblemaps.account.models.TrimbleMapsAccount
import com.trimblemaps.mapsdk.TrimbleMaps
import com.trimblemaps.mapsdk.camera.CameraPosition
import com.trimblemaps.mapsdk.camera.CameraUpdateFactory
import com.trimblemaps.mapsdk.geometry.LatLng
import com.trimblemaps.mapsdk.maps.MapView
import com.trimblemaps.mapsdk.maps.Style
import com.trimblemaps.mapsdk.maps.TrimbleMapsMap
import kotlin.random.Random

class SampleAnimatedCameraActivity : AppCompatActivity() {
    private var mapView: MapView? = null
    private var map: TrimbleMapsMap? = null
    private val cities : List<LatLng>  =listOf(
        LatLng(39.765654371695554, -104.97953028057314), // Denver, CO
        LatLng(36.17154274531701, -115.15669159394326), // Las Vegas, NV
        LatLng(33.45718847708079, -112.074932293209), // Phoenix, AZ,
        LatLng(40.75525433174506, -111.88587090500303) // Salt Lake City, UT
    )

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

        setContentView(R.layout.activity_sample_animated_camera)

        // When the button is clicked, toggle the Animated Camera feature
        findViewById<Button>(R.id.btn_randomAnimation).setOnClickListener {
            // Find a random location and zoom for our update
            val randomZoom = Random.nextDouble(from = 10.0, until = 12.0)
            val randomCity = cities[Random.nextInt(cities.size)]

            // Create a camera update using the factory.
            // Variety of choices with CameraUpdateFactor such as, newLatLngZoom, newLatLngBounds etc
            val cameraUpdate = CameraUpdateFactory.newLatLngZoom(randomCity, randomZoom)
            // Animate the camera and provide an (optional) duration for the change in milliseconds
            map?.animateCamera(cameraUpdate, 1000)

        }

        // Set up the MapView from the layout
        mapView = findViewById(R.id.mapView)
        // the onMapReadyCallback is fired when the map is ready to be worked with
        mapView?.getMapAsync { trimbleMapsMap ->
            map = trimbleMapsMap
            // The TrimbleMapsMap object is created, now a style can be applied to render a map.
            trimbleMapsMap.setStyle(Style.TrimbleMobileStyle.MOBILE_DAY)

            // Set the initial position of the camera.
            map?.cameraPosition = CameraPosition.Builder()
                .target(cities[0])
                .zoom(11.0)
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
