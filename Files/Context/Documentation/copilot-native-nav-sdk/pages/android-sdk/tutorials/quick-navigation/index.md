---
title: "Quick navigation"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/android-sdk/tutorials/quick-navigation"
fetched_at: "2026-11-03T23:37:54.753Z"
---

# Quick navigation

Contents

-   -   [Step 1: Set the layout](#step-1-set-the-layout)
    -   [Step 2: Initialize the NavigationView and some Stops](#step-2-initialize-the-navigationview-and-some-stops)
    -   [Step 3: Implementing onNavigationReadyCallback and NavigationListener](#step-3-implementing-onnavigationreadycallback-and-navigationlistener)
    -   [Step 4: Navigate](#step-4-navigate)
    -   [Step 5: Set behavior when navigation is canceled](#step-5-set-behavior-when-navigation-is-canceled)
    -   [Step 6: Activate the trip preview and search screen buttons](#step-6-activate-the-trip-preview-and-search-screen-buttons)
    -   [Full code for all steps](#full-code-for-all-steps)

The guide takes you through the basic steps needed to create a route and begin navigation.

Before getting started, make sure [your project is set up](../../getting-started/project-setup/index.md) correctly, [permissions are granted, and authentication is completed](../../getting-started/permissions-and-auth/index.md).

### Step 1: Set the layout

In this tutorial, we are going to create a dedicated activity for the Navigation UI. As part of this, a `NavigationView` view will be added to the layout for rendering and visual purposes. We will just name this activity `NavigationSampleActivity` and the layout file ‘activity\_navigation\_sample’.

Inside of the layout file, add the following view to the xml.

```xml
<com.trimblemaps.navigation.ui.NavigationView
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:id="@+id/navigation_view" />
```

This view is where the navigation UI and components will be attached and rendered.

### Step 2: Initialize the NavigationView and some Stops

The `NavigationView` effectively brings the navigation experience and UI to the screen, attaching to the view we made above. In this example, it’s being set up in the activity’s `OnCreate` method.

First, add an instance of `NavigationView` as a class instance variable.

**Java**

```java
private NavigationView navigationView;
```

**Kotlin**

```kotlin
private var navigationView: NavigationView? = null
```

In preparation for the route calculation, create two stops—your origin and destination. (Typically, you would set the user’s current location as the first stop.)

**Java**

```java
// Create our origin point (most would use the user's current location)
// Points are in longitude, latitude format
Point originPoint = Point.fromLngLat(-74.599677, 40.361341);

// Create our destination
Point destinationPoint = Point.fromLngLat(-74.661750, 40.309824);
```

**Kotlin**

```kotlin
// Create our origin point (most would use the user's current location)
// Points are in longitude, latitude format
val originPoint = Point.fromLngLat(-74.599677, 40.361341)

// Create our destination
val destinationPoint = Point.fromLngLat(-74.661750, 40.309824)
```

Besides adding the coordinates of the stops manually, you can retrieve the coordinates (latitude and longitude) of a location using geocoding. For more information on how to do this, refer to the [Geocoding Example](https://developer.trimblemaps.com/mobile-maps-sdk/examples/android/geocoding).

Next, it’s time to find the `NavigationView` from the layout file and do some initialization.

**Java**

```java
// Grab the NavigationView from the layout and put the instance state into the view's OnCreate()
navigationView = (NavigationView) findViewById(R.id.navigation_view);
navigationView.onCreate(savedInstanceState);

/**
* Initialize the navigation view
* At this point you can also set the initial camera position of the navigation
* In this case, the origin point location can be used for our initial position
* The activity is being used for the onNavigationReadyCallback,
* so this activity needs to implement OnNavigationReadyCallback and the onNavigationReady function
*/
navigationView.initialize(this,
    new CameraPosition.Builder()
        .target(new LatLng(originPoint.latitude(), originPoint.longitude()))
        .zoom(18)
        .build());
```

**Kotlin**

```kotlin
// Grab the NavigationView from the layout and put the instance state into the view's OnCreate()
navigationView = findViewById<View>(R.id.navigation_view) as NavigationView
navigationView!!.onCreate(savedInstanceState)

/**
 * Initialize the navigation view
 * At this point you can also set the initial camera position of the navigation
 * In this case, the origin point location can be used for our initial position
 * The activity is being used for the onNavigationReadyCallback,
 * so this activity needs to implement OnNavigationReadyCallback and the onNavigationReady function
 */
navigationView!!.initialize(
    this,
    CameraPosition.Builder()
        .target(LatLng(originPoint.latitude(), originPoint.longitude()))
        .zoom(18.0)
        .build()
)
```

If you use the code above, you will likely see an error with passing in `this` as the first parameter for `navigationView.initialize()`. In [Step 3 of this tutorial](#step-3-implementing-onnavigationreadycallback-and-navigationlistener), we will implement the `onNavigationReadyCallback` for this Activity. For the final step of this section, we will use the `Point` objects we created before to plan our trip.

**Java**

```java
/**
 * We're going to create the trip, in this case we will build our trip stops using the
 * coordinates we set earlier
 */

// Origin
TrimbleMapsTrip trimbleMapsTrip = TrimbleMapsTripProvider.create();
trimbleMapsTrip.addStop(new TripStop(TrimbleMapsLocation.builder()
    .coords(originPoint)
    .build())
);

// Destination
trimbleMapsTrip.addStop(new TripStop(TrimbleMapsLocation.builder()
    .coords(destinationPoint)
    .build())
);

trimbleMapsTrip.getOptions().setVoiceUnits(getUnitTypeForLocale(inferDeviceLocale(this)));
```

**Kotlin**

```kotlin
/**
 * We're going to create the trip, in this case we will build our trip stops using the
 * coordinates we set earlier
 */

TrimbleMapsTripProvider.create().apply {
    // Origin
    addStop(
        TripStop(
            TrimbleMapsLocation.builder()
            .coords(originPoint)
            .build()
        )
    )

    // Destination
    addStop(
        TripStop(
            TrimbleMapsLocation.builder()
                .coords(destinationPoint)
                .build()
        )
    )
    options.apply {
        voiceUnits = inferDeviceLocale().getUnitTypeForLocale()
    }
}
```

At this point, the `NavigationView` has been set up and you’ve planned your trip. Your code should look something like this:

**Java**

```java
import static com.trimblemaps.navigation.base.internal.extensions.ContextEx.inferDeviceLocale;
import static com.trimblemaps.navigation.base.internal.extensions.LocaleEx.getUnitTypeForLocale;
import android.os.Bundle;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.ContextCompat;
import com.trimblemaps.account.LicensedFeature;
import com.trimblemaps.account.TrimbleMapsAccountManager;
import com.trimblemaps.account.models.TrimbleMapsAccount;
import com.trimblemaps.android.core.permissions.PermissionsListener;
import com.trimblemaps.android.core.permissions.PermissionsManager;
import com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation;
import com.trimblemaps.geojson.Point;
import com.trimblemaps.mapsdk.TrimbleMaps;
import com.trimblemaps.mapsdk.camera.CameraPosition;
import com.trimblemaps.mapsdk.geometry.LatLng;
import com.trimblemaps.navigation.core.TrimbleMapsNavigationProvider;
import com.trimblemaps.navigation.core.TrimbleMapsTrip;
import com.trimblemaps.navigation.core.TrimbleMapsTripProvider;
import com.trimblemaps.navigation.core.trip.model.TripStop;
import com.trimblemaps.navigation.ui.NavigationView;
import com.trimblemaps.navigation.ui.NavigationViewOptions;
import com.trimblemaps.navigation.ui.OnNavigationReadyCallback;
import com.trimblemaps.navigation.ui.listeners.NavigationListener;
import org.jetbrains.annotations.NotNull;
import java.util.List;
import kotlin.collections.ArraysKt;
import kotlin.jvm.internal.Intrinsics;

public class NavigationSampleActivity extends AppCompatActivity implements OnNavigationReadyCallback, NavigationListener {
    private NavigationView navigationView;

    private final PermissionsManager permissionsManager = new PermissionsManager(null);
    private final PermissionsListener permissionsListener = new PermissionsListener() {
        @Override
        public void onExplanationNeeded(List<String> permissionsToExplain) {
        }

        @Override
        public void onPermissionResult(boolean granted) {
            if (granted && PermissionsManager.isAndroidElevenPlus() && !PermissionsManager.areLocationPermissionsGranted(NavigationSampleActivity.this)) {
                permissionsManager.requestBackgroundLocationPermissions(NavigationSampleActivity.this);
            }
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        TrimbleMapsAccount account = TrimbleMapsAccount.builder()
            .apiKey("YOUR-API-KEY-HERE")
            .addLicensedFeature(LicensedFeature.NAVIGATION_SDK)
            .addLicensedFeature(LicensedFeature.MAPS_SDK)
            .companyId("YOUR-COMPANY-ID-HERE")
            .assetId("YOUR-ASSET-ID-HERE")
            .product("CoPilot")
            .build();
        TrimbleMapsAccountManager.initialize(account);
        TrimbleMapsAccountManager.awaitInitialization();
        TrimbleMaps.getInstance(this);

        if ((!PermissionsManager.isAndroidElevenPlus() ||
                ContextCompat.checkSelfPermission(this, android.Manifest.permission.ACCESS_BACKGROUND_LOCATION) != 0) &&
                ContextCompat.checkSelfPermission(this, android.Manifest.permission.ACCESS_FINE_LOCATION) != 0) {
            this.permissionsManager.setListener(permissionsListener);
            this.permissionsManager.requestLocationPermissions(this);
        } else {
        }

        setContentView(R.layout.activity_navigation_sample);

        // Create our origin point (most would use the user's current location)
        // Points are in longitude, latitude format
        Point originPoint = Point.fromLngLat(-74.599677, 40.361341);

        // Create our destination
        Point destinationPoint = Point.fromLngLat(-74.661750, 40.309824);

        // Grab the NavigationView from the layout and put the instance state into the view's OnCreate()
        navigationView = (NavigationView) findViewById(R.id.navigation_view);
        navigationView.onCreate(savedInstanceState);

        /**
         * Initialize the navigation view
         * At this point you can also set the initial camera position of the navigation
         * In this case, the origin point location can be used for our initial position
         * The activity is being used for the onNavigationReadyCallback,
         * so this activity needs to implement OnNavigationReadyCallback and the onNavigationReady function
         */
        navigationView.initialize(this,
            new CameraPosition.Builder()
                .target(new LatLng(originPoint.latitude(), originPoint.longitude()))
                .zoom(18)
                .build());

        /**
         * We're going to create the trip, in this case we will build our trip stops using the
         * coordinates we set earlier
         */
        // Origin
        TrimbleMapsTrip trimbleMapsTrip = TrimbleMapsTripProvider.create();
        trimbleMapsTrip.addStop(new TripStop(TrimbleMapsLocation.builder()
            .coords(originPoint)
            .build())
        );

        // Destination
        trimbleMapsTrip.addStop(new TripStop(TrimbleMapsLocation.builder()
            .coords(destinationPoint)
            .build())
        );
		trimbleMapsTrip.getOptions().setVoiceUnits(getUnitTypeForLocale(inferDeviceLocale(this)));
    }

    public void onRequestPermissionsResult(int requestCode, @NotNull String[] permissions, @NotNull int[] grantResults) {
        Intrinsics.checkNotNullParameter(permissions, "permissions");
        Intrinsics.checkNotNullParameter(grantResults, "grantResults");
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);

        if (PermissionsManager.isAndroidElevenPlus()) {
            if (ArraysKt.contains(permissions, android.Manifest.permission.ACCESS_FINE_LOCATION) &&
                    !PermissionsManager.areLocationPermissionsGranted(this)) {
                permissionsManager.requestBackgroundLocationPermissions(this);
            }
            else if (ArraysKt.contains(permissions, android.Manifest.permission.ACCESS_BACKGROUND_LOCATION)) {
            }
        } else if (permissions.length != 0 && ArraysKt.contains(permissions, android.Manifest.permission.ACCESS_FINE_LOCATION)) {
        }
    }
}
```

**Kotlin**

```kotlin
import android.os.Bundle
import android.view.View
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import com.trimblemaps.account.LicensedFeature
import com.trimblemaps.account.TrimbleMapsAccountManager
import com.trimblemaps.account.models.TrimbleMapsAccount
import com.trimblemaps.android.core.permissions.PermissionsListener
import com.trimblemaps.android.core.permissions.PermissionsManager
import com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation
import com.trimblemaps.geojson.Point
import com.trimblemaps.mapsdk.TrimbleMaps
import com.trimblemaps.mapsdk.camera.CameraPosition
import com.trimblemaps.mapsdk.geometry.LatLng
import com.trimblemaps.navigation.base.internal.extensions.LocaleEx.getUnitTypeForLocale
import com.trimblemaps.navigation.base.internal.extensions.inferDeviceLocale
import com.trimblemaps.navigation.core.TrimbleMapsNavigationProvider
import com.trimblemaps.navigation.core.TrimbleMapsTripProvider
import com.trimblemaps.navigation.core.trip.model.TripStop
import com.trimblemaps.navigation.ui.NavigationView
import com.trimblemaps.navigation.ui.NavigationViewOptions
import com.trimblemaps.navigation.ui.OnNavigationReadyCallback
import com.trimblemaps.navigation.ui.listeners.NavigationListener

class NavigationSampleActivity : AppCompatActivity(), OnNavigationReadyCallback, NavigationListener {
    private var navigationView: NavigationView? = null

    private val permissionsManager = PermissionsManager(null)
    private val permissionsListener = object: PermissionsListener {
        override fun onExplanationNeeded(permissionsToExplain: MutableList<String>?) {
        }

        override fun onPermissionResult(granted: Boolean) {
            if(granted && PermissionsManager.isAndroidElevenPlus() &&
                !PermissionsManager.areLocationPermissionsGranted(this@NavigationSampleActivity)) {
                permissionsManager.requestBackgroundLocationPermissions(this@NavigationSampleActivity)
            }
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val account = TrimbleMapsAccount.builder()
            .apiKey("YOUR-API-KEY-HERE")
            .addLicensedFeature(LicensedFeature.NAVIGATION_SDK)
            .addLicensedFeature(LicensedFeature.MAPS_SDK)
            .companyId("YOUR-COMPANY-ID-HERE")
            .assetId("YOUR-ASSET-ID-HERE")
            .product("CoPilot")
            .build()
        TrimbleMapsAccountManager.initialize(account)
        TrimbleMapsAccountManager.awaitInitialization()
        TrimbleMaps.getInstance(this)

        if ((PermissionsManager.isAndroidElevenPlus() && ContextCompat.checkSelfPermission(this,
                android.Manifest.permission.ACCESS_BACKGROUND_LOCATION
            ) == 0)
            || ContextCompat.checkSelfPermission(this, android.Manifest.permission.ACCESS_FINE_LOCATION) == 0) {
        }
        else {
            permissionsManager.listener = permissionsListener
            permissionsManager.requestLocationPermissions(this)
        }

        setContentView(R.layout.activity_navigation_sample)

        // Create our origin point (most would use the user's current location)
        // Points are in longitude, latitude format
        val originPoint = Point.fromLngLat(-74.599677, 40.361341)

        // Create our destination
        val destinationPoint = Point.fromLngLat(-74.661750, 40.309824)

        // Grab the NavigationView from the layout and put the instance state into the view's OnCreate()
        navigationView = findViewById<View>(R.id.navigation_view) as NavigationView
        navigationView!!.onCreate(savedInstanceState)

        /**
        * Initialize the navigation view
        * At this point you can also set the initial camera position of the navigation
        * In this case, the origin point location can be used for our initial position
        * The activity is being used for the onNavigationReadyCallback,
        * so this activity needs to implement OnNavigationReadyCallback and the onNavigationReady function
        */
        navigationView!!.initialize(
            this,
            CameraPosition.Builder()
                .target(LatLng(originPoint.latitude(), originPoint.longitude()))
                .zoom(18.0)
                .build()
        )

        /**
        * We're going to create the trip, in this case we will build our trip stops using the
        * coordinates we set earlier
        */
        TrimbleMapsTripProvider.create().apply {
            // Origin
            addStop(
                TripStop(
                    TrimbleMapsLocation.builder()
                        .coords(originPoint)
                        .build()
                )
            )

            // Destination
            addStop(
                TripStop(
                    TrimbleMapsLocation.builder()
                        .coords(destinationPoint)
                        .build()
                )
            )
            options.apply {
                voiceUnits = inferDeviceLocale().getUnitTypeForLocale()
            }
        }
    }

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        permissionsManager.onRequestPermissionsResult(requestCode, permissions, grantResults)

        if(PermissionsManager.isAndroidElevenPlus()) {
            if(permissions.isNotEmpty() && permissions.contains(android.Manifest.permission.ACCESS_BACKGROUND_LOCATION)) {
            }
        } else if (permissions.isNotEmpty() && permissions.contains(android.Manifest.permission.ACCESS_FINE_LOCATION)) {
        }
    }
}
```

Next, we will need to implement some methods.

### Step 3: Implementing onNavigationReadyCallback and NavigationListener

In the previous section, you will have likely received an error in your code when trying to pass `this` into `navigationView.initialize()`. To resolve this error, you’ll need to implement the `OnNavigationReadyCallback` in your activity. In this section, we also want to implement the `NavigationListener` for the activity. This will be used later.

**Java**

```java
public class NavigationSampleActivity extends AppCompatActivity implements OnNavigationReadyCallback, NavigationListener {}
```

**Kotlin**

```kotlin
class NavigationSampleActivity : AppCompatActivity(), OnNavigationReadyCallback, NavigationListener {}
```

Typically an IDE like Android Studio will help you import the methods you need into your Activity to meet the implemented classes requirements. You can also add the below yourself:

**Java**

```java
@Override
public void onNavigationReady(boolean isRunning) {}

@Override
public void onCancelNavigation() {}

@Override
public void onNavigationFinished() {}

@Override
public void onNavigationRunning() {}
```

**Kotlin**

```kotlin
override fun onNavigationReady(isRunning: Boolean) {}

override fun onCancelNavigation() {}

override fun onNavigationFinished() {}

override fun onNavigationRunning() {}
```

This is also a good place to implement the Android activity lifecycle methods to ensure the navigation adheres to Android’s lifecycle. See below:

**Java**

```java
/**
 * Activity Overrides
 */

@Override
public void onLowMemory() {
	super.onLowMemory();
	navigationView.onLowMemory();
}

@Override
public void onStart() {
	super.onStart();
	navigationView.onStart();
}

@Override
public void onResume() {
	super.onResume();
	navigationView.onResume();
}

@Override
public void onStop() {
	super.onStop();
	navigationView.onStop();
}

@Override
public void onPause() {
	super.onPause();
	navigationView.onPause();
}

@Override
public void onDestroy() {
	navigationView.onDestroy();
	super.onDestroy();
}

@Override
public void onSaveInstanceState(Bundle outState) {
	navigationView.onSaveInstanceState(outState);
	super.onSaveInstanceState(outState);
}

@Override
public void onRestoreInstanceState(Bundle savedInstanceState) {
	super.onRestoreInstanceState(savedInstanceState);
	navigationView.onRestoreInstanceState(savedInstanceState);
}
```

**Kotlin**

```kotlin
override fun onLowMemory() {
    super.onLowMemory()
    navigationView!!.onLowMemory()
}

public override fun onStart() {
    super.onStart()
    navigationView!!.onStart()
}

public override fun onResume() {
    super.onResume()
    navigationView!!.onResume()
}

public override fun onStop() {
    super.onStop()
    navigationView!!.onStop()
}

public override fun onPause() {
    super.onPause()
    navigationView!!.onPause()
}

public override fun onDestroy() {
    navigationView!!.onDestroy()
    super.onDestroy()
}

public override fun onSaveInstanceState(outState: Bundle) {
    navigationView!!.onSaveInstanceState(outState)
    super.onSaveInstanceState(outState)
}

public override fun onRestoreInstanceState(savedInstanceState: Bundle) {
    super.onRestoreInstanceState(savedInstanceState)
    navigationView!!.onRestoreInstanceState(savedInstanceState)
}
```

### Step 4: Navigate

With the methods implemented, it’s time to actually start navigation. This can be done from within the `onNavigationReady` method that was implemented earlier.

**Java**

```java
@Override
public void onNavigationReady(boolean isRunning) {
	/**
 	* We need to create some navigation view options.
 	* We can retrieve the trip we made earlier from the trip provider and pass that in
 	* Additionally, we will use this activity for the navigation listener meaning we will need
 	* to implement the NavigationListener class and it's required functions
 	*/

	NavigationViewOptions navigationViewOptions = NavigationViewOptions.builder(this)
        .trip(TrimbleMapsTripProvider.retrieve())
        .navigationListener(this)
        .build();

	// Start the navigation
	navigationView.startNavigation(navigationViewOptions);
}
```

**Kotlin**

```kotlin
    override fun onNavigationReady(isRunning: Boolean) {
        /**
        * We need to create some navigation view options.
        * We can retrieve the trip we made earlier from the trip provider and pass that in
        * Additionally, we will use this activity for the navigation listener meaning we will need
        * to implement the NavigationListener class and it's required functions
        */

    val navigationViewOptions = NavigationViewOptions.builder(this)
        .trip(TrimbleMapsTripProvider.retrieve())
        .navigationListener(this)
        .shouldSimulateRoute(true)
        .build()

    // Start the navigation
    navigationView!!.startNavigation(navigationViewOptions)
    }
```

The code above creates the options we’ll be passing into the navigation. Most importantly, the trip we created earlier with the provider is retrieved and passed in. We also set the `NavigationListener` to `this`, which were the other methods implemented previously. Finally, navigation starts.

Before running the code in Simulator, make sure to setup the theme as below in values/themes.xml.

```xml
<resources>
   <style name="Theme.Example" parent="Theme.AppCompat" />
</resources>
```

![Quick Navigation](https://developer.trimblemaps.com/copilot-native-nav-sdk/img/quick-navigation.png)

At this point, we now have an app with embedded navigation taking the user from A to B.

### Step 5: Set behavior when navigation is canceled

The user is now navigating to their destination, but there’s one other small piece that can be added—controlling what happens when navigation is canceled.

Should the user press the end navigation button ![End Navigation](https://developer.trimblemaps.com/copilot-native-nav-sdk/img/end-nav.png), this will trigger the `onCancelNavigation()` method that was implemented earlier. Here, code can be added to stop navigation and kill the current activity.

**Java**

```java
@Override
public void onCancelNavigation() {
    // Fired when navigation is canceled
    navigationView.stopNavigation();
    TrimbleMapsNavigationProvider.destroy();
	finish();
}
```

**Kotlin**

```kotlin
override fun onCancelNavigation() {
    // Fired when navigation is canceled
    navigationView!!.stopNavigation()
    TrimbleMapsNavigationProvider.destroy()
    finish()
}
```

### Step 6: Activate the trip preview and search screen buttons

Trip preview and location search buttons are displayed by default on the navigation screen. The following code demonstrates how to activate them.

![Quick Navigation](https://developer.trimblemaps.com/copilot-native-nav-sdk/img/quick-navigation-2.png)

Trip preview (1) and location search (2) buttons

#### Trip preview

```kotlin
/** We can set custom behavior in the onCreate for the navigation screen's trip preview button
 *  to bring the user to the current trip's trip preview.
 *  isNavigating is used to differentiate behavior while on the route and default behavior.
 *  This button can also be hidden using navigationView.hideTripPreviewButton()
 */
navigationView.retrieveTripPreviewBtn().setOnClickListener {
    val intent = Intent(this, TripPreviewActivity::class.java)
    intent.putExtra("isNavigating", true)
    startActivity(intent)
}

// Trip Preview XML

<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    tools:context=".TripPreviewActivity">

    <com.trimblemaps.navigation.ui.components.trippreview.TripPreviewScreen
        android:id="@+id/trip_preview_screen"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        app:trimblemaps_uiCompass="false"/>

</androidx.constraintlayout.widget.ConstraintLayout>

// Trip Preview

import android.content.Intent
import android.location.Location
import androidx.appcompat.app.AppCompatActivity
import android.os.Bundle
import com.trimblemaps.api.directions.v1.models.DirectionsResponse
import com.trimblemaps.api.directions.v1.models.RouteOptions
import com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation
import com.trimblemaps.api.poi.v1.models.PoisResponse
import com.trimblemaps.geojson.Point
import com.trimblemaps.mapsdk.geometry.LatLng
import com.trimblemaps.mapsdk.plugins.route.RouteRequestCallback
import com.trimblemaps.navigation.base.internal.extensions.LocaleEx.getUnitTypeForLocale
import com.trimblemaps.navigation.base.internal.extensions.inferDeviceLocale
import com.trimblemaps.navigation.core.TrimbleMapsTrip
import com.trimblemaps.navigation.core.TrimbleMapsTripProvider
import com.trimblemaps.navigation.core.trip.model.TripStop
import com.trimblemaps.navigation.core.trip.model.toTripStop
import com.trimblemaps.navigation.plugins.poisonroute.ui.PoisOnRouteCallback
import com.trimblemaps.navigation.ui.components.trippreview.*

// Databinding from the XML
import com.your_app_name.databinding.ActivityTripPreviewBinding

class TripPreviewActivity : AppCompatActivity() {

    private lateinit var tripPreview: TripPreviewScreen
    private var isNavigating = false

    companion object {
        var directionsResponse: DirectionsResponse? = null
    }

    private lateinit var binding: ActivityTripPreviewBinding
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityTripPreviewBinding.inflate(layoutInflater)
        val view = binding.root
        setContentView(view)

        isNavigating = intent.getBooleanExtra("isNavigating", false)
        initViews()
        tripPreview.onCreate(savedInstanceState)
        tripPreview.setPoisOnRouteCallback(object : PoisOnRouteCallback {
            override fun onResponse(response: PoisResponse?) {
            }

            override fun onFailure(throwable: Throwable?) {
            }
        })

        val locations = intent.getSerializableExtra("locations") as? ArrayList<TrimbleMapsLocation>
        if(locations != null && !TrimbleMapsTripProvider.isActive()) {
            TrimbleMapsTripProvider.create(). apply {
                locations.forEach { stop -> addStop(stop.toTripStop())}
                options.apply {
                    language = inferDeviceLocale().toString()
                    voiceUnits = inferDeviceLocale().getUnitTypeForLocale()
                    alternatives = false
                }
            }
        }
        if (tripPreview.trip == null)
            tripPreview.trip = TrimbleMapsTripProvider.retrieve()

    }

    public override fun onResume() {
        super.onResume()
        tripPreview.onResume()
    }

    public override fun onPause() {
        super.onPause()
        tripPreview.onPause()
    }

    override fun onStart() {
        super.onStart()
        tripPreview.onStart()
    }

    override fun onStop() {
        super.onStop()
        tripPreview.onStop()
    }

    override fun onLowMemory() {
        super.onLowMemory()
        tripPreview.onLowMemory()
    }

    override fun onDestroy() {
        super.onDestroy()
        // tripPreview may not be initialized if the Activity was restarted but the OS process had been
        //  killed/restarted and we redirected to LaunchActivity
        if (::tripPreview.isInitialized) {
            tripPreview.onDestroy()
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
    }

    override fun onRestoreInstanceState(savedInstanceState: Bundle) {
        super.onRestoreInstanceState(savedInstanceState)
    }

    private fun initViews() {
        tripPreview = findViewById(R.id.trip_preview_screen)
        tripPreview.routeRequestCallback = routeRequestCallback
        tripPreview.setCallbackListeners(directionsCallback)
        tripPreview.startButtonCallback = startCallback
        tripPreview.stopListChangedCallback = stopsListChangedCallback
        tripPreview.backButtonCallback = tripPreviewCallback
    }

    private val routeRequestCallback = object : RouteRequestCallback {
        override fun onRouteReady(route: DirectionsResponse?) {
        }

        override fun onRequestFailure(throwable: Throwable, routeOptions: RouteOptions) {
        }
    }

    /**
     * User changed the stops list
     */
    private val stopsListChangedCallback = object : OnStopsListChangedCallback {

        override fun addStop(stop: TripStop) {
        }

        override fun deleteStop(index: Int) {
        }

        override fun moveStop(from: Int, to: Int) {
        }

        override fun insertStop(stop: TripStop, atIndex: Int) {
        }
    }

    private val directionsCallback = object: OnTripPreviewSummarySheetDirectionsButtonCallback {
        override fun onTripPreviewSummarySheetDirectionsButtonPressed() {}
    }

    private val startCallback = object: TripPreviewScreen.StartButtonListener {

        override fun onStartButtonPressed(trip: TrimbleMapsTrip?, isChanged: Boolean) {
            if (isChanged && trip != null)
                TrimbleMapsTripProvider.retrieve().updateTrip(trip)

            if (!isNavigating) {
                val intent = Intent(this@TripPreviewActivity, NavigationActivity::class.java)
                // Can't send this in an Intent as it is too large, just put it somewhere
                //  where NavigationActivity can get it
                directionsResponse = tripPreview.directions
                startActivity(intent)
            }
            finish()
        }
    }

    private val tripPreviewCallback = object: OnExitTripPreviewCallback {
        override fun onExit(trip: TrimbleMapsTrip?, isChanged: Boolean) {
            if (isChanged && trip != null)
                TrimbleMapsTripProvider.retrieve().updateTrip(trip)

            // If we aren't navigating, we need to return to the search screen
            if (!isNavigating) {
                val intent = Intent(this@TripPreviewActivity, SearchActivity::class.java)
                startActivity(intent)
            }
            finish()
        }
    }
}

// Extensions to other classes
fun Location.toPoint(): Point = Point.fromLngLat(this.longitude, this.latitude)
fun TripStop.toPoint(): Point = Point.fromLngLat(this.trimbleMapsLocation.coords().lon().toDouble(), this.trimbleMapsLocation.coords().lat().toDouble())

fun LatLng.toPoint(): Point = Point.fromLngLat(this.longitude, this.latitude)
```

#### Search

```kotlin
/** We can set custom behavior in the onCreate for the navigation screen's search button
 *  to bring the user to the search screen.
 *  This allows the user to search for POIs along the route
 *  isNavigating is used to differentiate behavior while on the route and default behavior.
 *  This button can also be hidden using navigationView.hideSearchButton()
 */
navigationView.retrieveSearchBtn().setOnClickListener {
    val intent = Intent(this, PoiActivity::class.java)
    intent.putExtra("isNavigating", true)
    startActivity(intent)
}

// PoiActivity XML

<?xml version="1.0" encoding="utf-8"?>
<androidx.constraintlayout.widget.ConstraintLayout
    xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    tools:context=".SearchActivity">

    <androidx.fragment.app.FragmentContainerView
        android:id="@+id/searchFragment"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toTopOf="parent"/>

</androidx.constraintlayout.widget.ConstraintLayout>

// PoiActivity
import android.annotation.SuppressLint
import android.content.Intent
import android.location.Location
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.fragment.app.FragmentTransaction
import androidx.fragment.app.commit
import com.microsoft.appcenter.crashes.Crashes
import com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation
import com.trimblemaps.mapsdk.camera.CameraUpdateFactory
import com.trimblemaps.mapsdk.location.modes.CameraMode
import com.trimblemaps.mapsdk.location.modes.RenderMode
import com.trimblemaps.mapsdk.maps.Style
import com.trimblemaps.mapsdk.plugins.places.autocomplete.model.PlaceOptions
import com.trimblemaps.mapsdk.plugins.places.autocomplete.ui.PlaceSelectionListener
import com.trimblemaps.navigation.plugins.poisonroute.model.PoisOnRouteOptions
import com.trimblemaps.navigation.plugins.poisonroute.ui.PoisOnRouteFragment
import com.trimblemaps.mapsdk.style.layers.PropertyFactory.*

import com.trimblemaps.android.core.permissions.PermissionsManager
import com.trimblemaps.api.poi.v1.models.PoisResponse
import com.trimblemaps.mapsdk.location.LocationComponentActivationOptions
import com.trimblemaps.mapsdk.plugins.places.searchflow.ui.SearchFlowFragment
import com.trimblemaps.navigation.core.TrimbleMapsNavigation
import com.trimblemaps.navigation.core.TrimbleMapsNavigationProvider
import com.trimblemaps.navigation.core.TrimbleMapsTrip
import com.trimblemaps.navigation.core.TrimbleMapsTripProvider
import com.trimblemaps.navigation.core.trip.model.TripStop
import com.trimblemaps.navigation.core.trip.model.toTripStop
import com.trimblemaps.navigation.plugins.poisonroute.ui.PoisOnRouteCallback
import java.security.AccessController.getContext

// Databinding from the XML
import com.your_app_name.databinding.ActivitySearchBinding

class PoiActivity : AppCompatActivity() {

    private var currentLocation: Location? = null
    private val placeOptions = PlaceOptions.builder()
        .viewMode(PlaceOptions.MODE_FLOATING)
        .historyCount(0) // Don't show recents
        .hideMenuIcon(true)
        .includeTrimblePlaceIds(true)
        .useCustomPlaces(true)

    lateinit var fragment: PoisOnRouteFragment
    lateinit var trip: TrimbleMapsTrip
    lateinit var trimbleMapsNavigation: TrimbleMapsNavigation

    private lateinit var binding: ActivitySearchBinding
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        binding = ActivitySearchBinding.inflate(layoutInflater)
        val view = binding.root
        setContentView(view)

        trip = TrimbleMapsTripProvider.retrieve()
        trimbleMapsNavigation = TrimbleMapsNavigationProvider.retrieve()

        if (savedInstanceState == null) {
            initSearch()
        } else {
            fragment = supportFragmentManager.findFragmentByTag(PoisOnRouteFragment.TAG) as PoisOnRouteFragment
            fragment.setOnPlaceSelectedListener(placeSelectionListener)
            fragment.setOnStyleLoadedListener(onStyleLoadedCallback)
        }
    }

    @SuppressLint("MissingPermission")
    private val onStyleLoadedCallback = Style.OnStyleLoaded { style ->
        fragment.map?.apply {
            moveCamera(CameraUpdateFactory.zoomTo(14.0))
        }
        if (PermissionsManager.isForegroundLocationPermissionsGranted(this)) {
            fragment.map?.locationComponent?.apply {
                // Activate with options
                activateLocationComponent(
                    LocationComponentActivationOptions.builder(this@PoiActivity, style).build()
                )

                // Enable to make component visible
                isLocationComponentEnabled = true
                cameraMode = CameraMode.TRACKING_GPS_NORTH
                renderMode = RenderMode.COMPASS
            }
        }
    }

    private fun initSearch() {
        currentLocation = trip.lastRawLocation
        currentLocation?.let {
            placeOptions.center(it.toPoint())
        }
        val options: PoisOnRouteOptions = PoisOnRouteOptions.builder()
            .viewMode(PoisOnRouteOptions.MODE_FULLSCREEN)
            .placeOptions(placeOptions.build())
            .routeOptions(trip.remainingTripRouteOptions())
            .tripId(trimbleMapsNavigation.getRouteUUID())
            .geometryIndex(trimbleMapsNavigation.getRouteProgress()?.currentLegProgress?.geometryIndex)
            .legIndex(trimbleMapsNavigation.getRouteProgress()?.currentLegProgress?.legIndex)
            .maxDistanceAhead(trimbleMapsNavigation.getRouteProgress()?.currentLegProgress?.distanceRemaining?.toDouble())
            .directions(trimbleMapsNavigation.getRoutes())
            .build()

        fragment = PoisOnRouteFragment.newInstance(options)
        fragment.setOnPlaceSelectedListener(placeSelectionListener)
        fragment.setOnStyleLoadedListener(onStyleLoadedCallback)
        fragment.setPoisOnRouteCallback(object : PoisOnRouteCallback {
            override fun onResponse(response: PoisResponse?) {
            }

            override fun onFailure(throwable: Throwable?) {
            }
        })

        supportFragmentManager.commit {
            setReorderingAllowed(true)
            add(binding.searchFragment.id, fragment, PoisOnRouteFragment.TAG)
            setTransition(FragmentTransaction.TRANSIT_FRAGMENT_FADE)
        }
    }

    private val placeSelectionListener = object : PlaceSelectionListener {
        override fun onPlaceSelected(feature: TrimbleMapsLocation) {
            updateRouteWithStop(feature)
            supportFragmentManager.beginTransaction().remove(fragment).commit()
        }

        override fun onCancel() {
            supportFragmentManager.beginTransaction().remove(fragment).commit()
            finish()
        }
    }

    private fun updateRouteWithStop(location: TrimbleMapsLocation) {
        // Insert this stop into the trip
        // First, find the next open (not completed) stop
        val nextOpenStop = trip.nextOpenStop
        // Figure out the stop index for that stop
        val stopIndex = trip.stops.indexOf(nextOpenStop)
        if (stopIndex <= 0 ) {
            trip.addStop(location.toTripStop())
        } else {
            trip.insertStop(location.toTripStop(), stopIndex)
        }
        finish()
    }
}
```

### Full code for all steps

**Java**

```java
public class NavigationSampleActivity extends AppCompatActivity implements OnNavigationReadyCallback, NavigationListener {
    private NavigationView navigationView;

    private final PermissionsManager permissionsManager = new PermissionsManager(null);
    private final PermissionsListener permissionsListener = new PermissionsListener() {
        @Override
        public void onExplanationNeeded(List<String> permissionsToExplain) {
        }

        @Override
        public void onPermissionResult(boolean granted) {
            if (granted && PermissionsManager.isAndroidElevenPlus() && !PermissionsManager.areLocationPermissionsGranted(NavigationSampleActivity.this)) {
                permissionsManager.requestBackgroundLocationPermissions(NavigationSampleActivity.this);
            }
        }
    };
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        TrimbleMapsAccount account = TrimbleMapsAccount.builder()
            .apiKey("YOUR-API-KEY-HERE")
            .addLicensedFeature(LicensedFeature.NAVIGATION_SDK)
            .addLicensedFeature(LicensedFeature.MAPS_SDK)
            .companyId("YOUR-COMPANY-ID-HERE")
            .assetId("YOUR-ASSET-ID-HERE")
            .product("CoPilot")
            .build();
        TrimbleMapsAccountManager.initialize(account);
        TrimbleMapsAccountManager.awaitInitialization();
        TrimbleMaps.getInstance(this);

        if ((!PermissionsManager.isAndroidElevenPlus() ||
                ContextCompat.checkSelfPermission(this, android.Manifest.permission.ACCESS_BACKGROUND_LOCATION) != 0) &&
                ContextCompat.checkSelfPermission(this, android.Manifest.permission.ACCESS_FINE_LOCATION) != 0) {
            this.permissionsManager.setListener(permissionsListener);
            this.permissionsManager.requestLocationPermissions(this);
        } else {
        }

        setContentView(R.layout.activity_navigation_sample);

        // Create our origin point (most would use the user's current location)
        // Points are in longitude, latitude format
        Point originPoint = Point.fromLngLat(-74.599677, 40.361341);
        // Create our destination
        Point destinationPoint = Point.fromLngLat(-74.661750, 40.309824);
        // Grab the NavigationView from the layout and put the instance state into the view's OnCreate()
        navigationView = (NavigationView) findViewById(R.id.navigation_view);
        navigationView.onCreate(savedInstanceState);

        /**
         * Initialize the navigation view
         * At this point you can also set the initial camera position of the navigation
         * In this case, the origin point location can be used for our initial position
         * The activity is being used for the onNavigationReadyCallback,
         * so this activity needs to implement OnNavigationReadyCallback and the onNavigationReady function
         */
        navigationView.initialize(this,
            new CameraPosition.Builder()
                .target(new LatLng(originPoint.latitude(), originPoint.longitude()))
                .zoom(18)
                .build());

        /**
         * We're going to create the trip, in this case we will build our trip stops using the
         * coordinates we set earlier
         */
        // Origin
        TrimbleMapsTrip trimbleMapsTrip = TrimbleMapsTripProvider.create();
        trimbleMapsTrip.addStop(new TripStop(TrimbleMapsLocation.builder()
            .coords(originPoint)
            .build())
        );
        // Destination
        trimbleMapsTrip.addStop(new TripStop(TrimbleMapsLocation.builder()
            .coords(destinationPoint)
            .build())
        );
        trimbleMapsTrip.getOptions().setVoiceUnits(getUnitTypeForLocale(inferDeviceLocale(this)));
    }

    public void onRequestPermissionsResult(int requestCode, @NotNull String[] permissions, @NotNull int[] grantResults) {
        Intrinsics.checkNotNullParameter(permissions, "permissions");
        Intrinsics.checkNotNullParameter(grantResults, "grantResults");
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);

        if (PermissionsManager.isAndroidElevenPlus()) {
            if (ArraysKt.contains(permissions, android.Manifest.permission.ACCESS_FINE_LOCATION) &&
                    !PermissionsManager.areLocationPermissionsGranted(this)) {
                permissionsManager.requestBackgroundLocationPermissions(this);
            }
            else if (ArraysKt.contains(permissions, android.Manifest.permission.ACCESS_BACKGROUND_LOCATION)) {
            }
        } else if (permissions.length != 0 && ArraysKt.contains(permissions, android.Manifest.permission.ACCESS_FINE_LOCATION)) {
        }
    }

    /**
     * Callbacks and overrides
     */

    @Override
    public void onNavigationReady(boolean isRunning) {
        /**
         * We need to create some navigation view options.
         * We can retrieve the trip we made earlier from the trip provider and pass that in
         * Additionally, we will use this activity for the navigation listener meaning we will need
         * to implement the NavigationListener class and it's required functions
         */
        NavigationViewOptions navigationViewOptions = NavigationViewOptions.builder(this)
            .trip(TrimbleMapsTripProvider.retrieve())
            .navigationListener(this)
            .shouldSimulateRoute(true)
            .build();
        // Start the navigation
        navigationView.startNavigation(navigationViewOptions);
    }

    @Override
    public void onCancelNavigation() {
        // Fired when navigation is canceled
        navigationView.stopNavigation();
        TrimbleMapsNavigationProvider.destroy();
        finish();
    }

    @Override
    public void onNavigationFinished() {
    }

    @Override
    public void onNavigationRunning() {
    }

    /**
     * Activity Overrides
     */

    @Override
    public void onLowMemory() {
        super.onLowMemory();
        navigationView.onLowMemory();
    }

    @Override
    public void onStart() {
        super.onStart();
        navigationView.onStart();
    }

    @Override
    public void onResume() {
        super.onResume();
        navigationView.onResume();
    }

    @Override
    public void onStop() {
        super.onStop();
        navigationView.onStop();
    }

    @Override
    public void onPause() {
        super.onPause();
        navigationView.onPause();
    }

    @Override
    public void onDestroy() {
        navigationView.onDestroy();
        super.onDestroy();
    }

    @Override
    public void onSaveInstanceState(Bundle outState) {
        navigationView.onSaveInstanceState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override
    public void onRestoreInstanceState(Bundle savedInstanceState) {
        super.onRestoreInstanceState(savedInstanceState);
        navigationView.onRestoreInstanceState(savedInstanceState);
    }
}
```

**Kotlin**

```kotlin
class NavigationSampleActivity : AppCompatActivity(), OnNavigationReadyCallback, NavigationListener {
    private var navigationView: NavigationView? = null

    private val permissionsManager = PermissionsManager(null)
    private val permissionsListener = object: PermissionsListener {
        override fun onExplanationNeeded(permissionsToExplain: MutableList<String>?) {
        }

        override fun onPermissionResult(granted: Boolean) {
            if(granted && PermissionsManager.isAndroidElevenPlus() &&
                !PermissionsManager.areLocationPermissionsGranted(this@NavigationSampleActivity)) {
                permissionsManager.requestBackgroundLocationPermissions(this@NavigationSampleActivity)
            }
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val account = TrimbleMapsAccount.builder()
            .apiKey("YOUR-API-KEY-HERE")
            .addLicensedFeature(LicensedFeature.NAVIGATION_SDK)
            .addLicensedFeature(LicensedFeature.MAPS_SDK)
            .companyId("YOUR-COMPANY-ID-HERE")
            .assetId("YOUR-ASSET-ID-HERE")
            .product("CoPilot")
            .build()
        TrimbleMapsAccountManager.initialize(account)
        TrimbleMapsAccountManager.awaitInitialization()
        TrimbleMaps.getInstance(this)

        if ((PermissionsManager.isAndroidElevenPlus() && ContextCompat.checkSelfPermission(this,
                android.Manifest.permission.ACCESS_BACKGROUND_LOCATION
            ) == 0)
            || ContextCompat.checkSelfPermission(this, android.Manifest.permission.ACCESS_FINE_LOCATION) == 0) {
        }
        else {
            permissionsManager.listener = permissionsListener
            permissionsManager.requestLocationPermissions(this)
        }

        setContentView(R.layout.activity_navigation_sample)

        // Create our origin point (most would use the user's current location)
        // Points are in longitude, latitude format
        val originPoint = Point.fromLngLat(-74.599677, 40.361341)

        // Create our destination
        val destinationPoint = Point.fromLngLat(-74.661750, 40.309824)

        // Grab the NavigationView from the layout and put the instance state into the view's OnCreate()
        navigationView = findViewById<View>(R.id.navigation_view) as NavigationView
        navigationView!!.onCreate(savedInstanceState)

        /**
         * Initialize the navigation view
         * At this point you can also set the initial camera position of the navigation
         * In this case, the origin point location can be used for our initial position
         * The activity is being used for the onNavigationReadyCallback,
         * so this activity needs to implement OnNavigationReadyCallback and the onNavigationReady function
         */
        navigationView!!.initialize(
            this,
            CameraPosition.Builder()
                .target(LatLng(originPoint.latitude(), originPoint.longitude()))
                .zoom(18.0)
                .build()
        )

        /**
         * We're going to create the trip, in this case we will build our trip stops using the
         * coordinates we set earlier
         */

        TrimbleMapsTripProvider.create().apply {
            // Origin
            addStop(
                TripStop(
                    TrimbleMapsLocation.builder()
                        .coords(originPoint)
                        .build()
                )
            )

            // Destination
            addStop(
                TripStop(
                    TrimbleMapsLocation.builder()
                        .coords(destinationPoint)
                        .build()
                )
            )
            options.apply {
                voiceUnits = inferDeviceLocale().getUnitTypeForLocale()
            }
        }
    }

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        permissionsManager.onRequestPermissionsResult(requestCode, permissions, grantResults)

        if(PermissionsManager.isAndroidElevenPlus()) {
            if(permissions.isNotEmpty() && permissions.contains(android.Manifest.permission.ACCESS_BACKGROUND_LOCATION)) {
            }
        } else if (permissions.isNotEmpty() && permissions.contains(android.Manifest.permission.ACCESS_FINE_LOCATION)) {
        }
    }

    /**
     * Callbacks and overrides
     */
    override fun onNavigationReady(isRunning: Boolean) {
        /**
         * We need to create some navigation view options.
         * We can retrieve the trip we made earlier from the trip provider and pass that in
         * Additionally, we will use this activity for the navigation listener meaning we will need
         * to implement the NavigationListener class and it's required functions
         */
        val navigationViewOptions = NavigationViewOptions.builder(this)
            .trip(TrimbleMapsTripProvider.retrieve())
            .navigationListener(this)
            .shouldSimulateRoute(true)
            .build()

        // Start the navigation
        navigationView!!.startNavigation(navigationViewOptions)
    }

    override fun onCancelNavigation() {
        // Fired when navigation is canceled
        navigationView!!.stopNavigation()
        TrimbleMapsNavigationProvider.destroy()
        finish()
    }

    override fun onNavigationFinished() {}
    override fun onNavigationRunning() {}

    /**
     * Activity Overrides
     */
    override fun onLowMemory() {
        super.onLowMemory()
        navigationView!!.onLowMemory()
    }

    public override fun onStart() {
        super.onStart()
        navigationView!!.onStart()
    }

    public override fun onResume() {
        super.onResume()
        navigationView!!.onResume()
    }

    public override fun onStop() {
        super.onStop()
        navigationView!!.onStop()
    }

    public override fun onPause() {
        super.onPause()
        navigationView!!.onPause()
    }

    public override fun onDestroy() {
        navigationView!!.onDestroy()
        super.onDestroy()
    }

    public override fun onSaveInstanceState(outState: Bundle) {
        navigationView!!.onSaveInstanceState(outState)
        super.onSaveInstanceState(outState)
    }

    public override fun onRestoreInstanceState(savedInstanceState: Bundle) {
        super.onRestoreInstanceState(savedInstanceState)
        navigationView!!.onRestoreInstanceState(savedInstanceState)
    }
}
```
