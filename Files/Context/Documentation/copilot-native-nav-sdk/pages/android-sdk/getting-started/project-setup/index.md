---
title: "Project setup"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/android-sdk/getting-started/project-setup"
fetched_at: "2026-11-03T23:37:46.748Z"
---

# Project setup

Follow the steps below to get your Android Studio project up and running with the CoPilot Native Nav SDK and its components. You can also view sample projects and code in our [public GitHub repository](https://github.com/trimblemaps/mobile-sdk-sample-apps).

1.  Open your project in Android Studio
2.  Open up your *project-level* `settings.gradle` file (`settings.gradle.kts` file in Kotlin)
3.  If there is already a `dependencyResolutionManagement` block in the `settings.gradle` file, copy the Trimble Maps repository in there:

**Java**

```java
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    	jcenter()
        maven { url "https://trimblemaps.jfrog.io/artifactory/android" }
        maven { url "https://jitpack.io" }
    }
}
```

**Kotlin**

```kotlin
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    	jcenter()
        maven { setUrl("https://trimblemaps.jfrog.io/artifactory/android") }
        maven { setUrl("https://jitpack.io") }
    }
}
```

4.  Open up your *module-level* `build.gradle` file.
5.  Ensure your project’s minSdk version is at API 26 or higher.
6.  Under dependencies, add a new build rule for the latest SDK:

```java
dependencies {
	implementation("com.trimblemaps.navigation:ui:2.2.1")
	implementation("com.trimblemaps.mapsdk:maps-sdk-services:2.2.1")
}
```

7.  Enable **Jetifier** in your `gradle.properties` file.

```java
android.enableJetifier=true
```

8.  Build and synchronize your project.

9.  Enable the [appropriate permissions and authenticate your credentials](../permissions-and-auth/index.md).
