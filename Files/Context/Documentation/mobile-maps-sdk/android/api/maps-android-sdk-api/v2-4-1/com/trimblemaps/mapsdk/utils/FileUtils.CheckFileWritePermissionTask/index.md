---
title: "Class FileUtils.CheckFileWritePermissionTask"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/utils/FileUtils.CheckFileWritePermissionTask.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:46:43.595Z"
---
Package [com.trimblemaps.mapsdk.utils](../package-summary/index.md)

# Class FileUtils.CheckFileWritePermissionTask

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

android.os.AsyncTask<[File](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/File.html "class or interface in java.io"),[Void](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Void.html "class or interface in java.lang"),[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")\>

com.trimblemaps.mapsdk.utils.FileUtils.CheckFileWritePermissionTask

-   **Enclosing class:** [FileUtils](../FileUtils/index.md)

* * *

public static class FileUtils.CheckFileWritePermissionTask extends android.os.AsyncTask<[File](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/File.html "class or interface in java.io"),[Void](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Void.html "class or interface in java.lang"),[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")\>

Task checking whether app's process can write to a file.

The callback reference is **strongly kept** throughout the process, so it needs to be wrapped in a weak reference or released on the client side if necessary.

-   ## Nested Class Summary

    ## Nested classes/interfaces inherited from class android.os.AsyncTask

    `android.os.AsyncTask.Status`

-   ## Field Summary

    ### Fields inherited from class android.os.AsyncTask

    `SERIAL_EXECUTOR, THREAD_POOL_EXECUTOR`

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[CheckFileWritePermissionTask](./index.md#%3Cinit%3E\(com.trimblemaps.mapsdk.utils.FileUtils.OnCheckFileWritePermissionListener\))([FileUtils.OnCheckFileWritePermissionListener](../FileUtils.OnCheckFileWritePermissionListener/index.md) listener)` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `protected [Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")` | `[doInBackground](./index.md#doInBackground\(java.io.File...\))([File](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/File.html "class or interface in java.io")... files)` |   |
    | `protected void` | `[onCancelled](./index.md#onCancelled\(\))()` |   |
    | `protected void` | `[onPostExecute](./index.md#onPostExecute\(java.lang.Boolean\))([Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang") result)` |   |

    ### Methods inherited from class android.os.AsyncTask

    `cancel, execute, execute, executeOnExecutor, get, get, getStatus, isCancelled, onCancelled, onPreExecute, onProgressUpdate, publishProgress`

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Constructor Details

    -   ### CheckFileWritePermissionTask

        ```
        public CheckFileWritePermissionTask(@NonNull FileUtils.OnCheckFileWritePermissionListener listener)
        ```

-   ## Method Details

    -   ### doInBackground

        ```
        protected Boolean doInBackground(File... files)
        ```

        -   **Specified by:** `doInBackground` in class `android.os.AsyncTask<[File](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/File.html "class or interface in java.io"),[Void](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Void.html "class or interface in java.lang"),[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>`

    -   ### onCancelled

        ```
        protected void onCancelled()
        ```

        -   **Overrides:** `onCancelled` in class `android.os.AsyncTask<[File](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/File.html "class or interface in java.io"),[Void](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Void.html "class or interface in java.lang"),[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>`

    -   ### onPostExecute

        ```
        protected void onPostExecute(Boolean result)
        ```

        -   **Overrides:** `onPostExecute` in class `android.os.AsyncTask<[File](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/io/File.html "class or interface in java.io"),[Void](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Void.html "class or interface in java.lang"),[Boolean](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Boolean.html "class or interface in java.lang")>`
