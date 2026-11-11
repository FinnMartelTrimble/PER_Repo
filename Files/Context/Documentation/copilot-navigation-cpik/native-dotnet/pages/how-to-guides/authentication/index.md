---
title: "Authentication (CPIK Libraries)"
source_url: "https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/how-to-guides/authentication/"
section: "native-dotnet"
fetched_at: "2026-11-03T23:26:42.376Z"
---

# Authentication (CPIK Libraries)

CoPilot authentication is managed via Trimble Account Manager, a web-based platform used by fleets to assign CoPilot licenses to vehicles, devices, or drivers. To activate navigation features, configure your Account Manager credentials as shown below.

## Account Manager Credentials

You’ll need your [Account Manager unique Asset ID and Company ID](https://learn.transportation.trimble.com/discover/result/?sub=LC/public/accountmanageronlinehelp/&tl=Account-Manager-Assets-Licenses-How-IDs-are-used-Licensing-Logging-in&q=258234&__hstc=96702592.0855ddcf529cd6afa543cf96345e7a7d.1793748385383.1793748385383.1793748385383.1&__hssc=96702592.7.1793748385383&__hsfp=a861058ce24f7b1c00ef7cdebf551df1) to authenticate CoPilot on each device.

## Java

```java
// Set your Account Manager credentials
public static final String AMS_ASSET_ID = "YOUR_ASSET_ID";
public static final String AMS_COMPANY_ID = "YOUR_COMPANY_ID";

// License hook listener for authentication
private class LicenseHookListener extends LicenseListener {
    @Override
    public LicenseMgtInfo licenseMgtCredentialHook() {
        return new LicenseMgtInfo(AMS_ASSET_ID, AMS_COMPANY_ID);
    }

    @Override
    public void onLicenseMgtLogin(LicenseActivationResponse activationStatus, LicenseMgtInfo loginInfo) {
        // Handle authentication response
        if (activationStatus.isSuccess()) {
            // Authentication successful
        } else {
            // Handle authentication failure. You can check activationStatus for the specific error.
            // For example: if (activationStatus == LicenseActivationResponse.FAILED_LOGIN_INVALID_CREDS) { /* ... */ }
        }
    }
}
```

## Objective-C

```objc
// Set your Account Manager credentials
static NSString * const AMS_ASSET_ID = @"YOUR_ASSET_ID";
static NSString * const AMS_COMPANY_ID = @"YOUR_COMPANY_ID";

// License hook listener for authentication
@interface LicenseHookListener : LicenseListener
@end

@implementation LicenseHookListener

- (LicenseMgtInfo *)licenseMgtCredentialHook {
  return [[LicenseMgtInfo alloc] initWithAssetId:AMS_ASSET_ID companyId:AMS_COMPANY_ID];
}

- (void)onLicenseMgtLogin:(LicenseActivationResponse *)activationStatus loginInfo:(LicenseMgtInfo *)loginInfo {
  // Handle authentication response
  if ([activationStatus isSuccess]) {
    // Authentication successful
  } else {
    // Handle authentication failure. You can check activationStatus for the specific error.
    // For example: if (activationStatus == LicenseActivationResponseFailedLoginInvalidCreds) { /* ... */ }
  }
}

@end
```
