---
title: "Trimble layers"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/examples/android/trimble-layers/"
platform: "android"
content_type: "examples"
fetched_at: "2026-11-03T23:33:28.963Z"
---
# Trimble layers

*The Mobile Maps SDK examples require that you first [complete the initial project set-up](../../guides/getting-started/index.md#installation).*

Add specialized layers to the map, ranging from weather alerts to 3D buildings.

![Trimble Layers](https://developer.trimblemaps.com/mobile-maps-sdk/img/aios-mobile-maps-trimble-layers.png)

#### activity\_sample\_trimble\_layers.xml

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <com.trimblemaps.mapsdk.maps.MapView
        android:id="@+id/mapView"
        android:layout_width="0dp"
        android:layout_height="0dp"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toTopOf="parent" />

    <LinearLayout
        android:id="@+id/linearLayout"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:orientation="vertical"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent">

        <Button
            android:onClick="onClickToggleTrimbleLayer"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Traffic" />

        <Button
            android:onClick="onClickToggleTrimbleLayer"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="3D Buildings" />

        <Button
            android:onClick="onClickToggleTrimbleLayer"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="POIs" />
        <Button
            android:onClick="onClickToggleTrimbleLayer"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Weather Alerts" />
        <Button
            android:onClick="onClickToggleTrimbleLayer"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Weather Radar" />
        <Button
            android:onClick="onClickToggleTrimbleLayer"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="Road Conditions" />

    </LinearLayout>

</androidx.constraintlayout.widget.ConstraintLayout>
```

#### SampleTrimbleLayersActivity.java

Before running the Java or Kotlin code, the theme needs to be set in the `Theme.xml` file as shown below.

```xml
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="Theme.AsyncAcctInit" parent="Theme.AppCompat" />
</resources>
```

**Java**

```java
import android.os.Bundle;
import android.view.View;
import android.widget.Button;

import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;

import com.trimblemaps.account.LicensedFeature;
import com.trimblemaps.account.TrimbleMapsAccountManager;
import com.trimblemaps.account.models.TrimbleMapsAccount;
import com.trimblemaps.mapsdk.TrimbleMaps;
import com.trimblemaps.mapsdk.camera.CameraPosition;
import com.trimblemaps.mapsdk.geometry.LatLng;
import com.trimblemaps.mapsdk.maps.MapView;
import com.trimblemaps.mapsdk.maps.OnMapReadyCallback;
import com.trimblemaps.mapsdk.maps.Style;
import com.trimblemaps.mapsdk.maps.TrimbleMapsMap;

public class SampleTrimbleLayersActivity extends AppCompatActivity {

    private MapView mapView;
    private TrimbleMapsMap map;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Authorize the API key for the session.
        // .apiKey() requires your Trimble Maps API key
        TrimbleMapsAccount trimbleMapsAccount = TrimbleMapsAccount.builder()
                .apiKey("Your-API-key-here")
                .addLicensedFeature(LicensedFeature.MAPS_SDK)
                .build();

        // Initialize the session
        TrimbleMapsAccountManager.initialize(trimbleMapsAccount);
        TrimbleMapsAccountManager.awaitInitialization();

        // Get an instance of the map, done before the layout is set.
        TrimbleMaps.getInstance(this);
        setContentView(R.layout.activity_sample_trimble_layers);

        // Set up the MapView from the layout
        mapView = (MapView) findViewById(R.id.mapView);
        // the onMapReadyCallback is fired when the map is ready to be worked with
        mapView.getMapAsync(new OnMapReadyCallback() {
            @Override
            public void onMapReady(@NonNull TrimbleMapsMap trimbleMapsMap) {
                // The TrimbleMapsMap object is created, now a style can be applied to render a map.
                map = trimbleMapsMap;
                CameraPosition position = new CameraPosition.Builder()
                        .target(new LatLng(40.7584766,-73.9840227))
                        .zoom(13)
                        .build();
                map.setCameraPosition(position);

                map.setStyle(Style.TrimbleMobileStyle.MOBILE_DAY);
            }
        });
    }

    // Function called when a button in the layout is pressed.
    public void onClickToggleTrimbleLayer(View view) {
        // Simple switch statement on the button's text, layers will toggle depending on what was pressed
        // The button's label is used for the switch statement for readability purposes.
        // Toggle's are used here, but these layers can also be implicitly set with boolean values.
        // E.g. map.setTrafficVisibility(true);
        String buttonText = ((Button) view).getText().toString().toLowerCase();
        switch (buttonText) {
            case "traffic":
                map.toggleTrafficVisibility();
                break;
            case "3d buildings":
                map.toggle3dBuildingVisibility();
                break;
            case "pois":
                map.togglePoiVisibility();
                break;
            case "weather alerts":
                map.toggleWeatherAlertVisibility();
                break;
            case "weather radar":
                map.toggleWeatherRadarVisibility();
                break;
            case "road conditions":
                map.toggleRoadSurfaceVisibility();
                break;
        }
    }

    /**
     * Activity Overrides
     */
    @Override
    public void onLowMemory() {
        super.onLowMemory();
        mapView.onLowMemory();
    }
    @Override
    public void onStart() {
        super.onStart();
        mapView.onStart();
    }
    @Override
    public void onResume() {
        super.onResume();
        mapView.onResume();
    }
    @Override
    public void onStop() {
        super.onStop();
        mapView.onStop();
    }
    @Override
    public void onPause() {
        super.onPause();
        mapView.onPause();
    }
    @Override
    public void onDestroy() {
        super.onDestroy();
        mapView.onDestroy();
    }
}
```

**Kotlin**

```Kotlin
import android.app.Activity
import android.os.Bundle
import android.view.View
import android.widget.Button
import com.trimblemaps.account.LicensedFeature
import com.trimblemaps.account.TrimbleMapsAccountManager
import com.trimblemaps.account.models.TrimbleMapsAccount
import com.trimblemaps.mapsdk.TrimbleMaps
import com.trimblemaps.mapsdk.camera.CameraPosition
import com.trimblemaps.mapsdk.geometry.LatLng
import com.trimblemaps.mapsdk.maps.MapView
import com.trimblemaps.mapsdk.maps.Style
import com.trimblemaps.mapsdk.maps.TrimbleMapsMap

class SampleTrimbleLayersActivity : Activity() {
    private var mapView: MapView? = null
    private var map: TrimbleMapsMap? = null
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Authorize the API key for the session.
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
        setContentView(R.layout.activity_sample_trimble_layers)

        // Set up the MapView from the layout
        mapView = findViewById<View>(R.id.mapView) as MapView
        // the onMapReadyCallback is fired when the map is ready to be worked with
        mapView!!.getMapAsync { trimbleMapsMap -> // The TrimbleMapsMap object is created, now a style can be applied to render a map.
            map = trimbleMapsMap
            val position = CameraPosition.Builder()
                .target(LatLng(40.7584766, -73.9840227))
                .zoom(13.0)
                .build()
            map!!.cameraPosition = position
            map!!.setStyle(Style.TrimbleMobileStyle.MOBILE_DAY)
        }
    }

    // Function called when a button in the layout is pressed.
    fun onClickToggleTrimbleLayer(view: View) {
        // Simple switch statement on the button's text, layers will toggle depending on what was pressed
        // The button's label is used for the switch statement for readability purposes.
        // Toggle's are used here, but these layers can also be implicitly set with boolean values.
        // E.g. map.setTrafficVisibility(true);
        when ((view as Button).text.toString().lowercase()) {
            "traffic" -> map!!.toggleTrafficVisibility()
            "3d buildings" -> map!!.toggle3dBuildingVisibility()
            "pois" -> map!!.togglePoiVisibility()
            "weather alerts" -> map!!.toggleWeatherAlertVisibility()
            "weather radar" -> map!!.toggleWeatherRadarVisibility()
            "road conditions" -> map!!.toggleRoadSurfaceVisibility()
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
