---
title: "Class PlacePickerActivity"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/com/trimblemaps/mapsdk/plugins/places/picker/ui/PlacePickerActivity.html"
fetched_at: "2026-11-04T00:02:04.956Z"
---

Package [com.trimblemaps.mapsdk.plugins.places.picker.ui](./package-summary.md)

# Class PlacePickerActivity

[java.lang.Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

android.content.Context

android.content.ContextWrapper

android.view.ContextThemeWrapper

android.app.Activity

androidx.core.app.ComponentActivity

androidx.activity.ComponentActivity

androidx.fragment.app.FragmentActivity

androidx.appcompat.app.AppCompatActivity

com.trimblemaps.mapsdk.plugins.places.picker.ui.PlacePickerActivity

**All Implemented Interfaces:**

`android.content.ComponentCallbacks`, `android.content.ComponentCallbacks2`, `android.view.KeyEvent.Callback`, `android.view.LayoutInflater.Factory`, `android.view.LayoutInflater.Factory2`, `android.view.View.OnCreateContextMenuListener`, `android.view.Window.Callback`, `androidx.activity.contextaware.ContextAware`, `androidx.activity.FullyDrawnReporterOwner`, `androidx.activity.OnBackPressedDispatcherOwner`, `androidx.activity.result.ActivityResultCaller`, `androidx.activity.result.ActivityResultRegistryOwner`, `androidx.appcompat.app.ActionBarDrawerToggle.DelegateProvider`, `androidx.appcompat.app.AppCompatCallback`, `androidx.core.app.ActivityCompat.OnRequestPermissionsResultCallback`, `androidx.core.app.ActivityCompat.RequestPermissionsRequestCodeValidator`, `androidx.core.app.OnMultiWindowModeChangedProvider`, `androidx.core.app.OnNewIntentProvider`, `androidx.core.app.OnPictureInPictureModeChangedProvider`, `androidx.core.app.TaskStackBuilder.SupportParentable`, `androidx.core.content.OnConfigurationChangedProvider`, `androidx.core.content.OnTrimMemoryProvider`, `androidx.core.view.KeyEventDispatcher.Component`, `androidx.core.view.MenuHost`, `androidx.lifecycle.HasDefaultViewModelProviderFactory`, `androidx.lifecycle.LifecycleOwner`, `androidx.lifecycle.Observer<com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation>`, `androidx.lifecycle.ViewModelStoreOwner`, `androidx.savedstate.SavedStateRegistryOwner`, `com.trimblemaps.android.core.permissions.PermissionsListener`, `com.trimblemaps.mapsdk.maps.OnMapReadyCallback`, `com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraIdleListener`, `com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraMoveStartedListener`

* * *

public class PlacePickerActivity extends androidx.appcompat.app.AppCompatActivity implements com.trimblemaps.mapsdk.maps.OnMapReadyCallback, com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraMoveStartedListener, com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraIdleListener, androidx.lifecycle.Observer<com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation>, com.trimblemaps.android.core.permissions.PermissionsListener

Do not use this class directly, instead create an intent using the [`PlacePicker.IntentBuilder`](../PlacePicker.IntentBuilder.md "class in com.trimblemaps.mapsdk.plugins.places.picker") inside the [`PlacePicker`](../PlacePicker.md "class in com.trimblemaps.mapsdk.plugins.places.picker") class.

**Since:**

0.2.0

-   ## Nested Class Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-class-summary)

    ## Nested classes/interfaces inherited from class androidx.core.app.ComponentActivity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-classes-inherited-from-class-androidx.core.app.ComponentActivity)

    `androidx.core.app.ComponentActivity.ExtraData`

    ## Nested classes/interfaces inherited from class android.app.Activity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-classes-inherited-from-class-android.app.Activity)

    `android.app.Activity.ScreenCaptureCallback`

    ## Nested classes/interfaces inherited from class android.content.Context [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#nested-classes-inherited-from-class-android.content.Context)

    `android.content.Context.BindServiceFlags`

-   ## Field Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#field-summary)

    ### Fields inherited from class android.app.Activity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fields-inherited-from-class-android.app.Activity)

    `DEFAULT_KEYS_DIALER, DEFAULT_KEYS_DISABLE, DEFAULT_KEYS_SEARCH_GLOBAL, DEFAULT_KEYS_SEARCH_LOCAL, DEFAULT_KEYS_SHORTCUT, FOCUSED_STATE_SET, FULLSCREEN_MODE_REQUEST_ENTER, FULLSCREEN_MODE_REQUEST_EXIT, OVERRIDE_TRANSITION_CLOSE, OVERRIDE_TRANSITION_OPEN, RESULT_CANCELED, RESULT_FIRST_USER, RESULT_OK`

    ### Fields inherited from class android.content.Context [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fields-inherited-from-class-android.content.Context)

    `ACCESSIBILITY_SERVICE, ACCOUNT_SERVICE, ACTIVITY_SERVICE, ALARM_SERVICE, APP_OPS_SERVICE, APP_SEARCH_SERVICE, APPWIDGET_SERVICE, AUDIO_SERVICE, BATTERY_SERVICE, BIND_ABOVE_CLIENT, BIND_ADJUST_WITH_ACTIVITY, BIND_ALLOW_ACTIVITY_STARTS, BIND_ALLOW_OOM_MANAGEMENT, BIND_AUTO_CREATE, BIND_DEBUG_UNBIND, BIND_EXTERNAL_SERVICE, BIND_EXTERNAL_SERVICE_LONG, BIND_IMPORTANT, BIND_INCLUDE_CAPABILITIES, BIND_NOT_FOREGROUND, BIND_NOT_PERCEPTIBLE, BIND_PACKAGE_ISOLATED_PROCESS, BIND_SHARED_ISOLATED_PROCESS, BIND_WAIVE_PRIORITY, BIOMETRIC_SERVICE, BLOB_STORE_SERVICE, BLUETOOTH_SERVICE, BUGREPORT_SERVICE, CAMERA_SERVICE, CAPTIONING_SERVICE, CARRIER_CONFIG_SERVICE, CLIPBOARD_SERVICE, COMPANION_DEVICE_SERVICE, CONNECTIVITY_DIAGNOSTICS_SERVICE, CONNECTIVITY_SERVICE, CONSUMER_IR_SERVICE, CONTACT_KEYS_SERVICE, CONTEXT_IGNORE_SECURITY, CONTEXT_INCLUDE_CODE, CONTEXT_RESTRICTED, CREDENTIAL_SERVICE, CROSS_PROFILE_APPS_SERVICE, DEVICE_ID_DEFAULT, DEVICE_ID_INVALID, DEVICE_LOCK_SERVICE, DEVICE_POLICY_SERVICE, DISPLAY_HASH_SERVICE, DISPLAY_SERVICE, DOMAIN_VERIFICATION_SERVICE, DOWNLOAD_SERVICE, DROPBOX_SERVICE, EUICC_SERVICE, FILE_INTEGRITY_SERVICE, FINGERPRINT_SERVICE, GAME_SERVICE, GRAMMATICAL_INFLECTION_SERVICE, HARDWARE_PROPERTIES_SERVICE, HEALTHCONNECT_SERVICE, INPUT_METHOD_SERVICE, INPUT_SERVICE, IPSEC_SERVICE, JOB_SCHEDULER_SERVICE, KEYGUARD_SERVICE, LAUNCHER_APPS_SERVICE, LAYOUT_INFLATER_SERVICE, LOCALE_SERVICE, LOCATION_SERVICE, MEDIA_COMMUNICATION_SERVICE, MEDIA_METRICS_SERVICE, MEDIA_PROJECTION_SERVICE, MEDIA_ROUTER_SERVICE, MEDIA_SESSION_SERVICE, MIDI_SERVICE, MODE_APPEND, MODE_ENABLE_WRITE_AHEAD_LOGGING, MODE_MULTI_PROCESS, MODE_NO_LOCALIZED_COLLATORS, MODE_PRIVATE, MODE_WORLD_READABLE, MODE_WORLD_WRITEABLE, NETWORK_STATS_SERVICE, NFC_SERVICE, NOTIFICATION_SERVICE, NSD_SERVICE, OVERLAY_SERVICE, PEOPLE_SERVICE, PERFORMANCE_HINT_SERVICE, PERSISTENT_DATA_BLOCK_SERVICE, POWER_SERVICE, PRINT_SERVICE, PROFILING_SERVICE, RECEIVER_EXPORTED, RECEIVER_NOT_EXPORTED, RECEIVER_VISIBLE_TO_INSTANT_APPS, RESTRICTIONS_SERVICE, ROLE_SERVICE, SEARCH_SERVICE, SECURITY_STATE_SERVICE, SENSOR_SERVICE, SHORTCUT_SERVICE, STATUS_BAR_SERVICE, STORAGE_SERVICE, STORAGE_STATS_SERVICE, SYSTEM_HEALTH_SERVICE, TELECOM_SERVICE, TELEPHONY_IMS_SERVICE, TELEPHONY_SERVICE, TELEPHONY_SUBSCRIPTION_SERVICE, TEXT_CLASSIFICATION_SERVICE, TEXT_SERVICES_MANAGER_SERVICE, TV_INPUT_SERVICE, TV_INTERACTIVE_APP_SERVICE, UI_MODE_SERVICE, USAGE_STATS_SERVICE, USB_SERVICE, USER_SERVICE, VIBRATOR_MANAGER_SERVICE, VIBRATOR_SERVICE, VIRTUAL_DEVICE_SERVICE, VPN_MANAGEMENT_SERVICE, WALLPAPER_SERVICE, WIFI_AWARE_SERVICE, WIFI_P2P_SERVICE, WIFI_RTT_RANGING_SERVICE, WIFI_SERVICE, WINDOW_SERVICE`

    ### Fields inherited from interface android.content.ComponentCallbacks2 [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fields-inherited-from-class-android.content.ComponentCallbacks2)

    `TRIM_MEMORY_BACKGROUND, TRIM_MEMORY_COMPLETE, TRIM_MEMORY_MODERATE, TRIM_MEMORY_RUNNING_CRITICAL, TRIM_MEMORY_RUNNING_LOW, TRIM_MEMORY_RUNNING_MODERATE, TRIM_MEMORY_UI_HIDDEN`

    ### Fields inherited from interface com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraMoveStartedListener [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#fields-inherited-from-class-com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraMoveStartedListener)

    `REASON_API_ANIMATION, REASON_API_GESTURE, REASON_DEVELOPER_ANIMATION`

-   ## Constructor Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-summary)

    Constructors

    Constructor

    Description

    `[PlacePickerActivity](#%3Cinit%3E\(\))()`

-   ## Method Summary [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-summary)

    All MethodsInstance MethodsConcrete Methods

    Modifier and Type

    Method

    Description

    `void`

    `[onCameraIdle](#onCameraIdle\(\))()`

    `void`

    `[onCameraMoveStarted](#onCameraMoveStarted\(int\))(int reason)`

    `void`

    `[onChanged](#onChanged\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location)`

    `protected void`

    `[onCreate](#onCreate\(android.os.Bundle\))(android.os.Bundle savedInstanceState)`

    `protected void`

    `[onDestroy](#onDestroy\(\))()`

    `void`

    `[onExplanationNeeded](#onExplanationNeeded\(java.util.List\))([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")> permissionsToExplain)`

    `void`

    `[onLowMemory](#onLowMemory\(\))()`

    `void`

    `[onMapReady](#onMapReady\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))(com.trimblemaps.mapsdk.maps.TrimbleMapsMap map)`

    `protected void`

    `[onPause](#onPause\(\))()`

    `void`

    `[onPermissionResult](#onPermissionResult\(boolean\))(boolean granted)`

    `void`

    `[onRequestPermissionsResult](#onRequestPermissionsResult\(int,java.lang.String%5B%5D,int%5B%5D\))(int requestCode, [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")[] permissions, int[] grantResults)`

    `protected void`

    `[onResume](#onResume\(\))()`

    `protected void`

    `[onSaveInstanceState](#onSaveInstanceState\(android.os.Bundle\))(android.os.Bundle outState)`

    `protected void`

    `[onStart](#onStart\(\))()`

    `protected void`

    `[onStop](#onStop\(\))()`

    ### Methods inherited from class androidx.appcompat.app.AppCompatActivity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.appcompat.app.AppCompatActivity)

    `addContentView, attachBaseContext, closeOptionsMenu, dispatchKeyEvent, findViewById, getDelegate, getDrawerToggleDelegate, getMenuInflater, getResources, getSupportActionBar, getSupportParentActivityIntent, invalidateOptionsMenu, onConfigurationChanged, onContentChanged, onCreateSupportNavigateUpTaskStack, onKeyDown, onMenuItemSelected, onMenuOpened, onNightModeChanged, onPanelClosed, onPostCreate, onPostResume, onPrepareSupportNavigateUpTaskStack, onSupportActionModeFinished, onSupportActionModeStarted, onSupportContentChanged, onSupportNavigateUp, onTitleChanged, onWindowStartingSupportActionMode, openOptionsMenu, setContentView, setContentView, setContentView, setSupportActionBar, setSupportProgress, setSupportProgressBarIndeterminate, setSupportProgressBarIndeterminateVisibility, setSupportProgressBarVisibility, setTheme, startSupportActionMode, supportInvalidateOptionsMenu, supportNavigateUpTo, supportRequestWindowFeature, supportShouldUpRecreateTask`

    ### Methods inherited from class androidx.fragment.app.FragmentActivity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.fragment.app.FragmentActivity)

    `dump, getSupportFragmentManager, getSupportLoaderManager, onActivityResult, onAttachFragment, onCreateView, onCreateView, onResumeFragments, onStateNotSaved, setEnterSharedElementCallback, setExitSharedElementCallback, startActivityFromFragment, startActivityFromFragment, startIntentSenderFromFragment, supportFinishAfterTransition, supportPostponeEnterTransition, supportStartPostponedEnterTransition, validateRequestPermissionsRequestCode`

    ### Methods inherited from class androidx.activity.ComponentActivity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.activity.ComponentActivity)

    `addMenuProvider, addMenuProvider, addMenuProvider, addOnConfigurationChangedListener, addOnContextAvailableListener, addOnMultiWindowModeChangedListener, addOnNewIntentListener, addOnPictureInPictureModeChangedListener, addOnTrimMemoryListener, getActivityResultRegistry, getDefaultViewModelCreationExtras, getDefaultViewModelProviderFactory, getFullyDrawnReporter, getLastCustomNonConfigurationInstance, getLifecycle, getOnBackPressedDispatcher, getSavedStateRegistry, getViewModelStore, invalidateMenu, onBackPressed, onCreatePanelMenu, onMultiWindowModeChanged, onMultiWindowModeChanged, onNewIntent, onPictureInPictureModeChanged, onPictureInPictureModeChanged, onPreparePanel, onRetainCustomNonConfigurationInstance, onRetainNonConfigurationInstance, onTrimMemory, peekAvailableContext, registerForActivityResult, registerForActivityResult, removeMenuProvider, removeOnConfigurationChangedListener, removeOnContextAvailableListener, removeOnMultiWindowModeChangedListener, removeOnNewIntentListener, removeOnPictureInPictureModeChangedListener, removeOnTrimMemoryListener, reportFullyDrawn, startActivityForResult, startActivityForResult, startIntentSenderForResult, startIntentSenderForResult`

    ### Methods inherited from class androidx.core.app.ComponentActivity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-androidx.core.app.ComponentActivity)

    `dispatchKeyShortcutEvent, getExtraData, putExtraData, shouldDumpInternalState, superDispatchKeyEvent`

    ### Methods inherited from class android.app.Activity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-android.app.Activity)

    `clearOverrideActivityTransition, closeContextMenu, createPendingResult, dismissDialog, dismissKeyboardShortcutsHelper, dispatchGenericMotionEvent, dispatchPopulateAccessibilityEvent, dispatchTouchEvent, dispatchTrackballEvent, enterPictureInPictureMode, enterPictureInPictureMode, finish, finishActivity, finishActivityFromChild, finishAffinity, finishAfterTransition, finishAndRemoveTask, finishFromChild, getActionBar, getApplication, getCaller, getCallingActivity, getCallingPackage, getChangingConfigurations, getComponentName, getContentScene, getContentTransitionManager, getCurrentCaller, getCurrentFocus, getFragmentManager, getInitialCaller, getIntent, getLastNonConfigurationInstance, getLaunchedFromPackage, getLaunchedFromUid, getLayoutInflater, getLoaderManager, getLocalClassName, getMaxNumPictureInPictureActions, getMediaController, getOnBackInvokedDispatcher, getParent, getParentActivityIntent, getPreferences, getReferrer, getRequestedOrientation, getSearchEvent, getSplashScreen, getSystemService, getTaskId, getTitle, getTitleColor, getVoiceInteractor, getVolumeControlStream, getWindow, getWindowManager, hasWindowFocus, isActivityTransitionRunning, isChangingConfigurations, isChild, isDestroyed, isFinishing, isImmersive, isInMultiWindowMode, isInPictureInPictureMode, isLaunchedFromBubble, isLocalVoiceInteractionSupported, isTaskRoot, isVoiceInteraction, isVoiceInteractionRoot, managedQuery, moveTaskToBack, navigateUpTo, navigateUpToFromChild, onActionModeFinished, onActionModeStarted, onActivityReenter, onActivityResult, onApplyThemeResource, onAttachedToWindow, onAttachFragment, onChildTitleChanged, onContextItemSelected, onContextMenuClosed, onCreate, onCreateContextMenu, onCreateDescription, onCreateDialog, onCreateDialog, onCreateNavigateUpTaskStack, onCreateOptionsMenu, onCreatePanelView, onCreateThumbnail, onDetachedFromWindow, onEnterAnimationComplete, onGenericMotionEvent, onGetDirectActions, onKeyLongPress, onKeyMultiple, onKeyShortcut, onKeyUp, onLocalVoiceInteractionStarted, onLocalVoiceInteractionStopped, onNavigateUp, onNavigateUpFromChild, onNewIntent, onOptionsItemSelected, onOptionsMenuClosed, onPerformDirectAction, onPictureInPictureRequested, onPictureInPictureUiStateChanged, onPostCreate, onPrepareDialog, onPrepareDialog, onPrepareNavigateUpTaskStack, onPrepareOptionsMenu, onProvideAssistContent, onProvideAssistData, onProvideKeyboardShortcuts, onProvideReferrer, onRequestPermissionsResult, onRestart, onRestoreInstanceState, onRestoreInstanceState, onSaveInstanceState, onSearchRequested, onSearchRequested, onTopResumedActivityChanged, onTouchEvent, onTrackballEvent, onUserInteraction, onUserLeaveHint, onVisibleBehindCanceled, onWindowAttributesChanged, onWindowFocusChanged, onWindowStartingActionMode, onWindowStartingActionMode, openContextMenu, overrideActivityTransition, overrideActivityTransition, overridePendingTransition, overridePendingTransition, postponeEnterTransition, recreate, registerActivityLifecycleCallbacks, registerComponentCallbacks, registerForContextMenu, registerScreenCaptureCallback, releaseInstance, removeDialog, requestDragAndDropPermissions, requestFullscreenMode, requestPermissions, requestPermissions, requestShowKeyboardShortcuts, requestVisibleBehind, requestWindowFeature, requireViewById, runOnUiThread, setActionBar, setAllowCrossUidActivitySwitchFromBelow, setContentTransitionManager, setDefaultKeyMode, setEnterSharedElementCallback, setExitSharedElementCallback, setFeatureDrawable, setFeatureDrawableAlpha, setFeatureDrawableResource, setFeatureDrawableUri, setFinishOnTouchOutside, setImmersive, setInheritShowWhenLocked, setIntent, setIntent, setLocusContext, setMediaController, setPictureInPictureParams, setProgress, setProgressBarIndeterminate, setProgressBarIndeterminateVisibility, setProgressBarVisibility, setRecentsScreenshotEnabled, setRequestedOrientation, setResult, setResult, setSecondaryProgress, setShouldDockBigOverlays, setShowWhenLocked, setTaskDescription, setTitle, setTitle, setTitleColor, setTranslucent, setTurnScreenOn, setVisible, setVolumeControlStream, setVrModeEnabled, shouldDockBigOverlays, shouldShowRequestPermissionRationale, shouldShowRequestPermissionRationale, shouldUpRecreateTask, showAssist, showDialog, showDialog, showLockTaskEscapeMessage, startActionMode, startActionMode, startActivities, startActivities, startActivity, startActivity, startActivityFromChild, startActivityFromChild, startActivityFromFragment, startActivityFromFragment, startActivityIfNeeded, startActivityIfNeeded, startIntentSender, startIntentSender, startIntentSenderFromChild, startIntentSenderFromChild, startLocalVoiceInteraction, startLockTask, startManagingCursor, startNextMatchingActivity, startNextMatchingActivity, startPostponedEnterTransition, startSearch, stopLocalVoiceInteraction, stopLockTask, stopManagingCursor, takeKeyEvents, triggerSearch, unregisterActivityLifecycleCallbacks, unregisterComponentCallbacks, unregisterForContextMenu, unregisterScreenCaptureCallback`

    ### Methods inherited from class android.view.ContextThemeWrapper [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-android.view.ContextThemeWrapper)

    `applyOverrideConfiguration, getAssets, getTheme, setTheme`

    ### Methods inherited from class android.content.ContextWrapper [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-android.content.ContextWrapper)

    `bindIsolatedService, bindService, bindService, bindService, bindService, bindServiceAsUser, bindServiceAsUser, checkCallingOrSelfPermission, checkCallingOrSelfUriPermission, checkCallingOrSelfUriPermissions, checkCallingPermission, checkCallingUriPermission, checkCallingUriPermissions, checkContentUriPermissionFull, checkPermission, checkSelfPermission, checkUriPermission, checkUriPermission, checkUriPermissions, clearWallpaper, createAttributionContext, createConfigurationContext, createContext, createContextForSplit, createDeviceContext, createDeviceProtectedStorageContext, createDisplayContext, createPackageContext, createWindowContext, createWindowContext, databaseList, deleteDatabase, deleteFile, deleteSharedPreferences, enforceCallingOrSelfPermission, enforceCallingOrSelfUriPermission, enforceCallingPermission, enforceCallingUriPermission, enforcePermission, enforceUriPermission, enforceUriPermission, fileList, getApplicationContext, getApplicationInfo, getAttributionSource, getAttributionTag, getBaseContext, getCacheDir, getClassLoader, getCodeCacheDir, getContentResolver, getDatabasePath, getDataDir, getDeviceId, getDir, getDisplay, getExternalCacheDir, getExternalCacheDirs, getExternalFilesDir, getExternalFilesDirs, getExternalMediaDirs, getFilesDir, getFileStreamPath, getMainExecutor, getMainLooper, getNoBackupFilesDir, getObbDir, getObbDirs, getOpPackageName, getPackageCodePath, getPackageManager, getPackageName, getPackageResourcePath, getParams, getSharedPreferences, getSystemServiceName, getWallpaper, getWallpaperDesiredMinimumHeight, getWallpaperDesiredMinimumWidth, grantUriPermission, isDeviceProtectedStorage, isRestricted, isUiContext, moveDatabaseFrom, moveSharedPreferencesFrom, openFileInput, openFileOutput, openOrCreateDatabase, openOrCreateDatabase, peekWallpaper, registerDeviceIdChangeListener, registerReceiver, registerReceiver, registerReceiver, registerReceiver, removeStickyBroadcast, removeStickyBroadcastAsUser, revokeSelfPermissionsOnKill, revokeUriPermission, revokeUriPermission, sendBroadcast, sendBroadcast, sendBroadcast, sendBroadcastAsUser, sendBroadcastAsUser, sendOrderedBroadcast, sendOrderedBroadcast, sendOrderedBroadcast, sendOrderedBroadcast, sendOrderedBroadcast, sendOrderedBroadcast, sendOrderedBroadcastAsUser, sendStickyBroadcast, sendStickyBroadcast, sendStickyBroadcastAsUser, sendStickyOrderedBroadcast, sendStickyOrderedBroadcastAsUser, setWallpaper, setWallpaper, startForegroundService, startInstrumentation, startService, stopService, unbindService, unregisterDeviceIdChangeListener, unregisterReceiver, updateServiceGroup`

    ### Methods inherited from class android.content.Context [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-android.content.Context)

    `bindIsolatedService, getColor, getColorStateList, getDrawable, getString, getString, getSystemService, getText, obtainStyledAttributes, obtainStyledAttributes, obtainStyledAttributes, obtainStyledAttributes, revokeSelfPermissionOnKill, sendBroadcastWithMultiplePermissions`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html "class or interface in java.lang") [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-java.lang.Object)

    `[clone](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

    ### Methods inherited from interface android.view.Window.Callback [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#methods-inherited-from-class-android.view.Window.Callback)

    `onPointerCaptureChanged`

-   ## Constructor Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#constructor-detail)

    -   ### PlacePickerActivity [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#\<init\>\(\))

        public PlacePickerActivity()

-   ## Method Details [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#method-detail)

    -   ### onCreate [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onCreate\(android.os.Bundle\))

        protected void onCreate(@Nullable android.os.Bundle savedInstanceState)

        **Overrides:**

        `onCreate` in class `androidx.appcompat.app.AppCompatActivity`

    -   ### onMapReady [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onMapReady\(com.trimblemaps.mapsdk.maps.TrimbleMapsMap\))

        public void onMapReady(com.trimblemaps.mapsdk.maps.TrimbleMapsMap map)

        **Specified by:**

        `onMapReady` in interface `com.trimblemaps.mapsdk.maps.OnMapReadyCallback`

    -   ### onRequestPermissionsResult [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onRequestPermissionsResult\(int,java.lang.String[],int[]\))

        public void onRequestPermissionsResult(int requestCode, @NonNull [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\[\] permissions, @NonNull int\[\] grantResults)

        **Specified by:**

        `onRequestPermissionsResult` in interface `androidx.core.app.ActivityCompat.OnRequestPermissionsResultCallback`

        **Overrides:**

        `onRequestPermissionsResult` in class `androidx.fragment.app.FragmentActivity`

    -   ### onExplanationNeeded [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onExplanationNeeded\(java.util.List\))

        public void onExplanationNeeded([List](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/List.html "class or interface in java.util")<[String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html "class or interface in java.lang")\> permissionsToExplain)

        **Specified by:**

        `onExplanationNeeded` in interface `com.trimblemaps.android.core.permissions.PermissionsListener`

    -   ### onPermissionResult [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onPermissionResult\(boolean\))

        public void onPermissionResult(boolean granted)

        **Specified by:**

        `onPermissionResult` in interface `com.trimblemaps.android.core.permissions.PermissionsListener`

    -   ### onCameraMoveStarted [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onCameraMoveStarted\(int\))

        public void onCameraMoveStarted(int reason)

        **Specified by:**

        `onCameraMoveStarted` in interface `com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraMoveStartedListener`

    -   ### onCameraIdle [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onCameraIdle\(\))

        public void onCameraIdle()

        **Specified by:**

        `onCameraIdle` in interface `com.trimblemaps.mapsdk.maps.TrimbleMapsMap.OnCameraIdleListener`

    -   ### onChanged [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onChanged\(com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation\))

        public void onChanged(@Nullable com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation location)

        **Specified by:**

        `onChanged` in interface `androidx.lifecycle.Observer<com.trimblemaps.api.geocoding.v1.models.TrimbleMapsLocation>`

    -   ### onStart [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onStart\(\))

        protected void onStart()

        **Overrides:**

        `onStart` in class `androidx.appcompat.app.AppCompatActivity`

    -   ### onResume [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onResume\(\))

        protected void onResume()

        **Overrides:**

        `onResume` in class `androidx.fragment.app.FragmentActivity`

    -   ### onPause [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onPause\(\))

        protected void onPause()

        **Overrides:**

        `onPause` in class `androidx.fragment.app.FragmentActivity`

    -   ### onStop [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onStop\(\))

        protected void onStop()

        **Overrides:**

        `onStop` in class `androidx.appcompat.app.AppCompatActivity`

    -   ### onSaveInstanceState [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onSaveInstanceState\(android.os.Bundle\))

        protected void onSaveInstanceState(android.os.Bundle outState)

        **Overrides:**

        `onSaveInstanceState` in class `androidx.appcompat.app.AppCompatActivity`

    -   ### onDestroy [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onDestroy\(\))

        protected void onDestroy()

        **Overrides:**

        `onDestroy` in class `androidx.appcompat.app.AppCompatActivity`

    -   ### onLowMemory [![Link icon](https://developer.trimblemaps.com/copilot-native-nav-sdk/api/reference/trimblemaps-plugins-android/plugin-places/link.svg)](#onLowMemory\(\))

        public void onLowMemory()

        **Specified by:**

        `onLowMemory` in interface `android.content.ComponentCallbacks`

        **Overrides:**

        `onLowMemory` in class `android.app.Activity`
