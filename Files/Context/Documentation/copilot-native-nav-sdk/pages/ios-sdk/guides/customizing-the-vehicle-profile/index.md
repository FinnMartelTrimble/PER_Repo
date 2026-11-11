---
title: "Customize the vehicle profile"
source_url: "https://developer.trimblemaps.com/copilot-native-nav-sdk/ios-sdk/guides/customizing-the-vehicle-profile"
fetched_at: "2026-11-03T23:38:03.409Z"
---

# Customize the vehicle profile

The CoPilot Native Nav SDK uses a collection of settings called a **Vehicle Routing Profile** to generate an optimal route based on the size and type of vehicle, as well as your preferences for how that vehicle should be routed.

Routing profiles include default profiles, which are created by Trimble Maps based on the most common types of commercial vehicles, and custom profiles. To fetch all routing profiles `import RoutingProfilesPlugin` at the top of this file:

```swift
import RoutingProfilesPlugin

@Published var companyProfiles: [Profile]

 TMFleetRoutingProfilesClient.shared.fetchFleetRoutingProfiles() { result, error in
                guard let result = result else {
                    self.logger.debug("Error fetching fleet profiles: \(String(describing:error))")
                    return
                }
                self.companyProfiles = result.convertToRoutingProfiles()
            }
```

If you want to select a specific profile for your trip, you can use `trip.routingProfile = profile` in your `ContentView`.

```swift
let routingProfilesModel = RoutingProfilesModel()
let routeProfiles = RoutingProfiles(model: routingProfilesModel, profileSelected: { profile in
print(profile)
})
```

## Custom Profiles

The sample code below shows how to retrieve default profiles from the [Account Manager web tool](https://learn.transportation.trimble.com/discover/result?q=224388&sub=LC%2Fpublic%2Faccountmanageronlinehelp%2F&tl=Account-Manager-Configure-Fleet-Settings-Vehicle-Routing-Profiles) and assign the first one to the trip:

```swift
TMFleetRoutingProfilesClient.shared.fetchFleetRoutingProfiles() { result, error in
                guard let result = result else {
                    self.logger.debug("Error fetching fleet profiles: \(String(describing:error))")
                    return
                }
                self.routingProfiles = result.convertToRoutingProfiles()
            }
```

## Routing Options Constants

Throughout the Profile/Options builder, a lot of the parameters are expecting one of the constants set in the `RoutingOptions` class. These are broken down into a series of subclasses.

### VehicleType

routeOptions.vehicleType.TRUCK
routeOptions.vehicleType.AUTO
routeOptions.vehicleType.LIGHT\_TRUCK
routeOptions.vehicleType.MIDSIZE\_TRUCK
routeOptions.vehicleType.BUS

### Hazardous Materials

routeOptions.hazMat.NONE
routeOptions.hazMat.GENERAL
routeOptions.hazMat.CAUSTIC
routeOptions.hazMat.EXPLOSIVES
routeOptions.hazMat.FLAMMABLE
routeOptions.hazMat.INHALANTS
routeOptions.hazMat.HARMFUL\_TO\_WATER
routeOptions.hazMat.TUNNEL

### Tunnel Category

routeOptions.tunnelCategory.NONE
routeOptions.tunnelCategory.BCDE
routeOptions.tunnelCategory.CDE
routeOptions.tunnelCategory.DE
routeOptions.tunnelCategory.LE

### Toll Roads

routeOptions.tollRoads.USE
routeOptions.tollRoads.AVOID\_IF\_POSSIBLE
routeOptions.tollRoads.ALWAYS\_AVOID

### Ferry

routeOptions.ferries.USE
routeOptions.ferries.DISCOURAGE

### Route Type

routeOptions.routeType.PRACTICAL
routeOptions.routeType.SHORTEST
routeOptions.routeType.FASTEST
