---
title: "Deprecated API"
source_url: "https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/deprecated-api/"
section: "native-dotnet"
fetched_at: "2026-11-03T23:33:44.031Z"
---

# Deprecated API

Below is a mapping between deprecated APIs and their recommended replacements.

| Old API | New API |
| --- | --- |
| License.activate() | [LicenseMgr.activateLicense(License)](../api-functions/license/index.md#licensemgractivatelicense-license-key) |
| License.activate(String) | [LicenseMgr.activateLicense(License, String)](../api-functions/license/index.md#licensemgractivatelicense-license-key-and-device-id) |
| License.deactivate() | [LicenseMgr.deactivateLicense(License)](../api-functions/license/index.md) |
| License.getLicenseStatus() | [LicenseMgr.getLicenseStatus(License)](../api-functions/license/index.md) |
| License.isLicensingReady() | [LicenseMgr.isLicensingReady ()](../api-functions/license/index.md#licensemgrislicensingready) |
| License() | [License(String)](../api-functions/license/index.md) |
| License.setLicenseKey(String) | [License(String)](../api-functions/license/index.md) |
| LicenseActivationStatus | [LicenseActivationResponse](../api-functions/license/index.md) |
| MapDataMgr.getInstalledMapList() | [MapDataMgr.getInstalledMaps()](../api-functions/mapdatamgr/index.md#mapdatamgrgetinstalledmaps) |
| Mapdata.isInstalled() | [MapDataMgr.getInstalledMaps()](../api-functions/mapdatamgr/index.md#mapdatamgrgetinstalledmaps) |
| MapData.getInstalledMapList() | [MapDataMgr.getInstalledMaps()](../api-functions/mapdatamgr/index.md#mapdatamgrgetinstalledmaps) |
| MapDataMgr. deleteMap(MapRegion set, int year, int quarter) | [MapDataMgr.deleteMap(MapRegion set)](../api-functions/mapdatamgr/index.md#mapdatamgrdeletemap) |
| MapDataMgr.getMapDownloadStatus(MapRegion set) | [MapDataListener.onMapdataUpdate(MapInfo mapSet, DownloadStatus downloadStatus)](../hooks-and-callbacks/index.md#mapdatalistener) |
| MapDataMgr.downloadMap(MapRegion set) | [MapDataMgr.downloadMap(List mapRegionList, null, false)](../api-functions/mapdatamgr/index.md#MapDataMgrdownloadMap) |
| MapDataMgr.downloadMap(MapRegion set, int year, int quarter) | [MapDataMgr.downloadMap(List mapRegionList, null, year, quarter, null, false)](../api-functions/mapdatamgr/index.md#MapDataMgrdownloadMap) |
| Trip.setActiveRoutingProfile(RoutingProfile) | See [RouteMgr APIs](../api-functions/routemgr/index.md#routemgr) |
| Trip.setActiveRoutingProfile(TruckRoutingProfile) | See [RouteMgr APIs](../api-functions/routemgr/index.md#routemgr) |
| Trip.setActiveTruckRoutingProfile(TruckRoutingProfile) | See [RouteMgr APIs](../api-functions/routemgr/index.md#routemgr) |
| Trip.getActiveTruckRoutingProfile() | See [RouteMgr APIs](../api-functions/routemgr/index.md#routemgr) |
| Trip.getActiveRoutingProfile() | See [RouteMgr APIs](../api-functions/routemgr/index.md#routemgr) |
| Trip.optimizeStops(boolean) | [RouteMgr.optimizeStops(boolean)](../api-functions/routemgr/index.md#routemgroptimizestop) |
| Trip.addStop() | See [RouteMgr APIs](../api-functions/routemgr/index.md#routemgraddstop) |
| Trip.addStops() | See [RouteMgr APIs](../api-functions/routemgr/index.md#routemgraddstops) |
| Trip.addStopAsync() | See [RouteMgr APIs](../api-functions/routemgr/index.md#routemgraddstop) |
| Trip.addStopsAsync() | See [RouteMgr APIs](../api-functions/routemgr/index.md#routemgraddstops) |
| Trip.addStopFromGeoUri() | See [RouteMgr APIs](../api-functions/routemgr/index.md#routemgraddstop) |
| Trip.pickStopFromGeoUri() | [RouteMgr.pickStopFromGeoUri()](../api-functions/routemgr/index.md#RouteMgr.pickStopFromGeoUri) |
| Trip.calculateRoute() | [RouteMgr.calculateRoute()](../api-functions/routemgr/index.md#RouteMgrcalculateRoute) |
| Trip.hasDestination() | [RouteMgr.hasDestination()](../api-functions/routemgr/index.md#RouteMgrhasDestination) |
| Trip.removeAllStops() | [RouteMgr.removeAllStops()](../api-functions/routemgr/index.md#RouteMgr.removeAllStops) |
| Trip.getStopList() | [RouteMgr.getStopList()](../api-functions/routemgr/index.md#RouteMgr.getStopList) |
| Trip.latLonAheadOnRoute() | [RouteMgr.latLonAheadOnRoute()](../api-functions/routemgr/index.md#routemgrlatlonaheadonroute) |
| Trip.adjustRoadPriority() | [RouteMgr.adjustRoadPriority()](../api-functions/routemgr/index.md#RouteMgr.adjustRoadPriority_%28_%29) |
| Trip.isCopilotReadyToAddStops() | [RouteMgr.isCopilotReadyToAddStops()](../api-functions/routemgr/index.md#routemgriscopilotreadytoaddstops) |
| Trip.isReceivingGPSSignal() | [RouteMgr.isReceivingGPSSignal()](../api-functions/routemgr/index.md#routemgrisreceivinggpssignal) |
| RouteSync.sendManagedRoute(String, ComplianceLevel, double) | [route.RouteSync.sendManagedRoute(String, ComplianceLevel, double)](../api-functions/routemgr/index.md#routesync) |
| RouteSync.sendManagedRoute(byte\[\]) | [route.RouteSync.sendManagedRoute(byte\[\])](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/routemgr/#routesyncsendmanagedroute) |
| Speech.playSpeechSample(int) | [SpeechMgr.playSpeechSample(int)](../api-functions/speechmgr/index.md#SpeechMgrplaySpeechSample) |
| Speech.playTTSMessage(String, int, Boolean, Boolean) | [SpeechMgr.playTTSMessage(String, int, boolean, boolean)](../api-functions/speechmgr/index.md#SpeechMgrplayTTSMessage) |
| Speech.getLanguages() | [SpeechMgr.getLanguages()](../api-functions/speechmgr/index.md#SpeechMgrgetLanguages) |
| Speech.getCurrentLanguage() | [SpeechMgr.getCurrentLanguage()](../api-functions/speechmgr/index.md#SpeechMgrgetCurrentLanguage) |
| Speech.getCurrentVoice() | [SpeechMgr.getCurrentVoice()](../api-functions/speechmgr/index.md#SpeechMgr.getCurrentVoice) |
| Speech.getLanguageInfo(Locale) | [SpeechMgr.getLanguageInfo(Locale)](../api-functions/speechmgr/index.md#SpeechMgrgetLanguageInfo) |
| Speech.setLanguageAndVoice(Locale, String) | [SpeechMgr.setLanguageAndVoice(Locale, String)](../api-functions/speechmgr/index.md#SpeechMgrsetLanguageAndVoice) |
| Speech.cancelVoiceMessage() | [SpeechMgr.cancelVoiceMessage()](../api-functions/speechmgr/index.md#SpeechMgrcancelVoiceMessage) |
| Copilot.setUnitsOfMeasure() | [CopilotMgr.setUnitsOfMeasure()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrsetUnitsOfMeasure) |
| Copilot.getUnitsOfMeasure() | [CopilotMgr.getUnitsOfMeasure()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrgetUnitsOfMeasure) |
| Copilot.enableMotionLock() | [CopilotMgr.setMotionLockMode()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrsetmotionlockmode) |
| Copilot.getMotionLockEnabled() | [CopilotMgr.getMotionLockMode()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrgetmotionlockmode) |
| Copilot.setMotionLockSpeedThreshold() | [CopilotMgr.setMotionLockSpeedThreshold()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrsetmotionlockspeedthreshold) |
| Copilot.getMotionLockSpeedThreshold() | [CopilotMgr.getMotionLockSpeedThreshold()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotgetmotionlockspeedthreshold) |
| Copilot.getTimeFormat() | [CopilotMgr.getTimeFormat()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrgettimeformat) |
| Copilot.setTimeFormat() | [CopilotMgr.setTimeFormat()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CoPilotMgrsetTimeFormat) |
| Copilot.getVersionInfo() | [CopilotMgr.getVersionInfo()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrgetversion) |
| Copilot.viewStopOnMap() | [MapDrawer.viewOnMap()](../api-functions/mapdrawer/index.md#mapdrawerviewonmap) |
| Copilot.getInstalledMapList() | [MapDataMgr.getInstalledMapList()](../api-functions/mapdatamgr/index.md#MapDataMgrgetInstalledMapList) |
| Copilot.isMapDataInstalled | [MapDataMgr.getInstalledMapList()](../api-functions/mapdatamgr/index.md#MapDataMgrgetInstalledMapList) |
| Copilot.setTurnInstructionCallbackDelay() | [CopilotMgr.setTurnInstructionCallbackDelay()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrsetturninstructioncallbackdelay) |
| Copilot.getTurnInstructionCallbackDelay() | [CopilotMgr.getTurnInstructionCallbackDelay()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrgetturninstructioncallbackdelay) |
| Copilot.setCopilotStartupParameters() | [CopilotMgr.setCopilotStartupParameter()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrsetCopilotStartupParameters) |
| Copilot.allowCellularDataForGlobalUsage() | [CopilotMgr.allowCellularDataForGlobalUsage()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrallowCellularDataForGlobalUsage) |
| Copilot.allowCellularDataForFeedback() | [CopilotMgr.allowCellularDataForFeedback()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrallowCellularDataForFeedback) |
| Copilot.allowCellularDataForMapDownloads() | [CopilotMgr.allowCellularDataForMapDownloads()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrallowcellulardataformapdownloads) |
| Copilot.allowCellularDataForNewsAndUpdates() | [CopilotMgr.allowCellularDataForNewsAndUpdates()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrallowCellularDataForNewsandupdates) |
| Copilot.allowCellularDataForSearch() | [CopilotMgr.allowCellularDataForSearch()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrallowCellularDataForSearch) |
| Copilot.allowCellularDataForSocial() | [CopilotMgr.allowCellularDataForSocial()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrallowCellularDataForSocial) |
| Copilot.allowCellularDataForSystemFiles() | [CopilotMgr.allowCellularDataForSystemFiles()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgr._allowCellularDataForSys) |
| Copilot.allowCellularDataForTrafficServices() | [CopilotMgr.allowCellularDataForTrafficServices()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgr._allowCellularDataForTrafficservices) |
| Copilot.isAllowingallowCellularDataForGlobalUsage() | [CopilotMgr.isAllowingallowCellularDataForGlobalUsage()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrisAllowingCellularDataForglobalusage) |
| Copilot.isAllowingallowCellularDataForFeedback() | [CopilotMgr.isAllowingallowCellularDataForFeedback()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrisallowingcellulardatafeedback) |
| Copilot.isAllowingallowCellularDataForMapDownloads() | [CopilotMgr.isAllowingallowCellularDataForMapDownloads()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrisAllowingCellularDataformapdownloads) |
| Copilot.isAllowingallowCellularDataForNewsAndUpdates() | [CopilotMgr.isAllowingallowCellularDataForNewsAndUpdates()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrisAllowingCellularDataForNewsandupdates) |
| Copilot.isAllowingallowCellularDataForSearch() | [CopilotMgr.isAllowingallowCellularDataForSearch()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrisallowingcellulardataforsearch) |
| Copilot.isAllowingallowCellularDataForSocial() | [CopilotMgr.isAllowingallowCellularDataForSocial()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrisallowingcellulardataforsocial) |
| Copilot.isAllowingallowCellularDataForSystemFiles() | [CopilotMgr.isAllowingallowCellularDataForSystemFiles()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrisallowingcellulardataforsystemfiles) |
| Copilot.isAllowingallowCellularDataForTrafficServices() | [CopilotMgr.isAllowingallowCellularDataForTrafficServices ()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrisallowingcellulardatafortrafficservices) |
| Copilot.setVolume() | [SpeechMgr.setVolume()](../api-functions/speechmgr/index.md#SpeechMgrsetVolume) |
| Copilot.getVolume() | [SpeechMgr.getVolume()](../api-functions/speechmgr/index.md#speechmgrgetvolume) |
| Copilot.getView() | [CopilotMgr.getView()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CoPilotMgrgetView) |
| Copilot.isActive() | [CopilotMgr.isActive()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CoPilotMgrisActive) |
| Copilot.suspendGPSProcessing() | [CopilotMgr.disableGPS()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrdisableGPS) |
| Copilot.resumeGPSProcessing() | [CopilotMgr.enableGPS()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrenablegps) |
| Copilot.setBillingProvider() | [CopilotMgr.setBillingProvider()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrsetbillingprovider) |
| UIEvent.showNavigationScreen() | [UIMgr.showDialog(Dialog)](../api-functions/mapdrawer/index.md#uimgrshowdialog) |
| UIEvent.openMainMenu() | [UIMgr.showDialog(Dialog)](../api-functions/mapdrawer/index.md#uimgrshowdialog) |
| UIEvent.openDrivingMenu() | [UIMgr.showDialog(Dialog)](../api-functions/mapdrawer/index.md#uimgrshowDialog) |
| UIEvent.showDialog(Dialog) | [UIMgr.showDialog(Dialog)](../api-functions/mapdrawer/index.md#uimgrshowdialog) |
| MapDrawing.drawImageAtCoordinates() | [MapDrawer.drawImages()](../api-functions/mapdatamgr/index.md#MapDrawerdrawImages) |
| MapDrawing.removeImageAtCoordinates() | [MapDrawer.removeAllImages()](../api-functions/mapdatamgr/index.md#MapDrawerremoveAllImages) |
| MapDrawing.removeCategoryImagesFromMap() | [MapDrawer.removeImageSet()](../api-functions/mapdatamgr/index.md#mapdrawerremoveimageset) |
| MapDrawing.setMapOrientation() | [MapDrawer.setMapOrientation()](../api-functions/mapdatamgr/index.md#mapdrawersetmaporientation) |
| MapDrawing.mapZoom() | [MapDrawer.mapZoom()](../api-functions/mapdatamgr/index.md#mapdrawermapzoom) |
| MapDrawing.getMapZoomLevel() | [MapDrawer.getMapZoomLevel()](../api-functions/mapdatamgr/index.md#mapdrawergetmapzoomlevel) |
| MapDrawing.toggleMapView() | [MapDrawer.setMapView()](../api-functions/mapdatamgr/index.md#mapdrawersetmapview) |
| MapDrawing.getMapView() | [MapDrawer.getMapView()](../api-functions/mapdatamgr/index.md#mapdrawergetmapview) |
| MapDrawing.centerMapToCopilotStop() | [MapDrawer.viewOnMap()](../api-functions/mapdatamgr/index.md#MapDrawerviewOnMap) |
| MapDrawing.setMapFrame() | [MapDrawer.setMapFrame()](../api-functions/mapdatamgr/index.md#MapDrawersetMapFrame) |
| MapDrawing.locktoCurrentLocation() | [MapDrawer.lockToChevron()](../api-functions/mapdatamgr/index.md#mapdrawerlocktochevron) |
| MapDrawing.setCurrentNavView() | [MapDrawer.setMapView()](../api-functions/mapdatamgr/index.md#mapdrawersetmapview) |
| MapDrawing.setPOIDisplaySetting() | [UIMgr.setPOIDisplaySetting()](../api-functions/mapdrawer/index.md#uimgrsetpoidisplaysetting) |
| MapDrawing.getPOIDisplaySetting() | [UIMgr.getPOIDisplaySetting()](../api-functions/mapdrawer/index.md#uimgrgetpoidisplaysetting) |
| MapDrawing.setInfoLeftBarSetting() | [UIMgr.setInfoLeftBarSetting()](../api-functions/mapdrawer/index.md#uimgrsetinfoleftbarsetting) |
| MapDrawing.setInfoRightBarSetting() | [UIMgr.setInfoRightBarSetting()](../api-functions/mapdrawer/index.md#uimgrsetinforightbarsetting) |
| MapDrawing.getInfoLeftBarSetting() | [UIMgr.getInfoLeftBarSetting()](../api-functions/mapdrawer/index.md#uimgrgetinfoleftbarsetting) |
| MapDrawing.getInfoRightBarSetting() | [UIMgr.getInfoRightBarSetting()](../api-functions/mapdrawer/index.md#uimgrgetinforightbarsetting) |
| MapDrawing.mapSetXmlData(String) | [GeofenceMgr.addGeofencesXML(String)](../api-functions/geofencemgr/index.md#geofencemgraddgeofencesxml) |
| MapImageSet.MapImageSet(String setName, Bitmap setImage, AbstractList listOfPoints) throws InvalidParameterException () | [MapImageSet.MapImageSet(String setName, Bitmap setImage, MapImageInfoList listOfMapImages) throws InvalidParameterException](../api-functions/mapdrawer/index.md#mapimageset) |
| MapImageSet.getCoordinateList () | [MapImageSet.getMapImageInfoList()](../api-functions/mapdrawer/index.md#getMapImageInfoList) |
| Guidance.finishExternalGPSProcessing | [GPSDevice.close()](../api-functions/gpsdevice/index.md#gpsdeviceclose) |
| Guidance.prepareForExternalGPSLocations() | [GPSDevice.open()](../api-functions/gpsdevice/index.md#gpsdeviceopen) |
| Guidance.sendGPSLocation() | [GPSDevice.sendGPSLocation()](../api-functions/gpsdevice/index.md#gpsdevicesendgpslocation) |
| Guidance.sendNMEASentence() | [GPSDevice.sendNMEASentence()](../api-functions/gpsdevice/index.md#gpsdevicesendnmeasentence) |
| Guidance.getCurrentLink() | [GuidanceMgr.getCurrentRoad()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrgetcurrentroad) |
| Guidance.getCurrentGrid() | [GuidanceMgr.getCurrentRoad()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrgetcurrentroad) |
| Guidance.roadInfo() | [GuidanceMgr.getCurrentRoad()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrgetcurrentroad) |
| Guidance.truckRoadInfo() | [GuidanceMgr.getCurrentRoad()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrgetcurrentroad) |
| Guidance.routeCoordinates() | [GuidanceMgr.getRouteCoordinates()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidanceroutecoordinates) |
| Guidance.routeTmcCodes() | [GuidanceMgr.getRouteTmcCodes()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidancerouteTmcCodes) |
| Guidance.routeTmcCodes(boolean) | [GuidanceMgr.getRouteTmcCodes(boolean)](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidancerouteTmcCodes) |
| Guidance.RoadPriority | [Route.RoadPriority](../api-functions/routemgr/index.md#roadpriority) |
| Guidance.adjustRoadPriority() | [RouteMgr.adjustRoadPriority()](../api-functions/routemgr/index.md#Method_RouteMgr._adjustRoadPriority) |
| Guidance.turnInstruction() | [GuidanceMgr.getTurnInstruction()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidanceMgr.getTurnInstruction) |
| Guidance.laneAssist() | [GuidanceMgr.getLaneAssist()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidanceMgr.getLaneAssist) |
| Guidance.safetyCamera() | [GuidanceMgr.getCurrentSafetyCamera()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancegetcurrentsafetycam) |
| Guidance.position() | [GuidanceMgr.getCurrentPosition()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidancegetCurrentPosition) |
| Guidance.ETA() | [GuidanceMgr.getETA()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#Method_Guidance.getETA) |
| Guidance.distanceToDestination() | [GuidanceMgr.getDistanceToDestination()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrgetdistancetodestination) |
| Guidance.setDistanceToSayTurnNow() | [GuidanceSettings.setDistanceToSayTurnNow()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetDistanceToSayTurnNow) |
| Guidance.getDistanceToSayTurnNow() | [GuidanceSettings.getDistanceToSayTurnNow()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingsgetDistanceToSayTurnNow) |
| Guidance.setChevronDisplaySetting() | [CopilotMgr.setConfigurationSetting](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrsetconfigurationsetting) |
| Guidance.getChevronDisplaySetting() | [CopilotMgr.setConfigurationSetting](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrsetconfigurationsetting) |
| Guidance.enableEarlyTurnWarning() | [GuidanceMgr.enableEarlyTurnWarning()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrenableearlyturnwarning) |
| Guidance.disableEarlyTurnWarning() | [GuidanceMgr.enableEarlyTurnWarning()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidanceMgr.enableEarlyTurnWarning) |
| Guidance.isEarlyTurnWarningEnabled() | [GuidanceMgr.isEarlyTurnWarningEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrisearlyturnwarningenabled) |
| Guidance.enableFarTurnWarning() | [GuidanceMgr.enableFarTurnWarning()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrenablefarturnwarning) |
| Guidance.disableFarTurnWarning() | [GuidanceMgr.enableFarTurnWarning()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrenablefarturnwarning) |
| Guidance.isFarTurnWarningEnabled() | [GuidanceMgr.isFarTurnWarningEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidanceMgr.isFarTurnWarningEnabled) |
| Guidance.enableNearTurnWarning() | [GuidanceMgr.enableNearTurnWarning()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrenablenearturnwarning) |
| Guidance.disableNearTurnWarning() | [GuidanceMgr.enableNearTurnWarning()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrenablenearturnwarning) |
| Guidance.isNearTurnWarningEnabled() | [GuidanceMgr.isNearTurnWarningEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrisnearturnwarningenabled) |
| Guidance.enableTurnRestrictions() | [GuidanceMgr.enableTurnRestrictions()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrenableturnrestrictions) |
| Guidance.enableClearTurnView() | [GuidanceMgr.enableClearTurnView()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrenableclearturnview) |
| Guidance.enableClearTurnViewHighways() | [GuidanceMgr.enableClearTurnViewOnlyHighways()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrenableclearturnviewonlyhighways) |
| Guidance.setClearTurnInstructionDrawDistance() | [GuidanceMgr.setClearTurnInstructionDrawDistance()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrsetclearturninstruction) |
| Guidance.setClearTurnInstructionHideDistance() | [GuidanceMgr.setClearTurnInstructionHideDistance()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrsetclearturninstruction) |
| Guidance.showTurnAfterNext() | [GuidanceMgr.showTurnAfterNext()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrshowturnafternext) |
| Guidance.isTurnRestrictionEnabled() | [GuidanceMgr.isTurnRestrictionEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidanceMgr.isturnrestrictionenabled) |
| Guidance.isClearTurnViewEnabled() | [GuidanceMgr.isClearTurnViewEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrisclearturnviewenabled) |
| Guidance.isClearTurnViewEnabledOnlyForHighways() | [GuidanceMgr.isClearTurnViewEnabledOnlyForHighways()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrisclearturnviewenabledonlyforhighways) |
| Guidance.getClearTurnInstructionDrawDistance() | [GuidanceMgr.getClearTurnInstructionDrawDistance()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrgetclearturninstructiondrawdistance) |
| Guidance.getClearTurnInstructionHideDistance() | [GuidanceMgr.getClearTurnInstructionHideDistance()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrgetclearturninstruction) |
| Guidance.isNearTurnWarningEnabled() | [GuidanceMgr.isNearTurnWarningEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrisnearturnwarningenabled) |
| Guidance.isTurnAfterNextEnabled() | [GuidanceMgr.isTurnAfterNextEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgristurnafternextenabled) |
| GPSDevice.open() | [GPSDevice.open()](../api-functions/gpsdevice/index.md#gpsdeviceopen) |
| GPSDevice.open(boolean) | [GPSDevice.open(boolean)](../api-functions/gpsdevice/index.md#gpsdeviceopen) |
| GPSDevice.close() | [GPSDevice.close()](../api-functions/gpsdevice/index.md#gpsdeviceclose) |
| GPSDevice.update(Location) | [GPSDevice.sendGPSLocation(Location)](../api-functions/gpsdevice/index.md#GPSDevicesendGPSLocation) |
| GPSDevice.update(NMEASentence) | [GPSDevice.sendNMEASentenceWithOverride()](../api-functions/gpsdevice/index.md#GPSDevicesendNMEASentenceWithOverride) |
| Guidance.getDistanceToDest() | [GuidanceMgr.getDistanceToDestination()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidanceMgrgetDistanceToDestination) |
| Guidance.getCurrentRoadInfo() | [GuidanceMgr.getCurrentRoad()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrgetcurrentroad) |
| Guidance.getCurrentTruckRoadInfo() | [GuidanceMgr.getCurrentRoad()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancemgrgetcurrentroad) |
| Guidance.getTurnInfo() | [GuidanceMgr.getTurnInstruction()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidanceMgrgetTurnInstruction) |
| Guidance.getCurrentLocation() | [GuidanceMgr.getCurrentPosition()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidancegetCurrentPosition) |
| Guidance.getLaneAssistInfo() | [GuidanceMgr.getLaneAssist()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#GuidanceMgrgetLaneAssist) |
| Guidance.enableSafetyCameraAlerts() | [GuidanceSettings.setSafetyCameraAlert()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetSafetyCameraAlert) |
| Guidance.areSafetyCameraAlertsEnabled() | [GuidanceSettings.isSafetyCameraAlertEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingsissafetycameraalertenabled) |
| Guidance.getSafetyCameraLookaheadLevel() | [GuidanceSettings.getSafetyCameraAlertRange()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingsgetsafetycameralertrange) |
| Guidance.setSafetyCameraLookaheadLevel() | [GuidanceSettings.setSafetyCameraAlertRange()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetsafetycameralookaheadlevel) |
| Guidance.getShowSpeedLimitOnMap() | [GuidanceSettings.isSpeedLimitOnMap()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingsisSpeedLimitonMap) |
| Guidance.enableShowSpeedLimitOnMap() | [GuidanceSettings.setSpeedLimitOnMap()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetSpeedLimitonmap) |
| Guidance.getSpeedLimitAlertEnabled() | [GuidanceSettings.isSpeedAlertEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingsisSpeedAlertenabled) |
| Guidance.enableSpeedLimitAlert() | [GuidanceSettings.setSpeedAlert()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetSpeedAlert) |
| Guidance.getSpeedLimitAudioAlertEnabled() | [GuidanceSettings.isSpeedAlertAudioEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingsisSpeedAlertAudioEnabled) |
| Guidance.enableSpeedLimitAudioAlert() | [GuidanceSettings.setSpeedAlertAudio()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingsisSpeedAlertAudio) |
| Guidance.getSpeedLimitWarningWarningThreshold() | [GuidanceSettings.getSpeedLimitThreshold()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingsgetSpeedLimitthreshold) |
| Guidance.setSpeedLimitWarningThreshold() | [GuidanceSettings.setThreshold()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetThreshold) |
| ConfigEditor.getDayNightMode | [GuidanceSettings.getMapMode](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingsgetMapMode) |
| ConfigEditor.setMapToNightBackground | [GuidanceSettings.setMapMode](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetMapMode) |
| ConfigEditor.setMapToDayBackground | [GuidanceSettings.setMapMode](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetMapMode) |
| ConfigEditor.setMapToAutoBackground | [GuidanceSettings.setMapMode](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetMapMode) |
| ConfigEditor.setUnitsToMetric | [CopilotMgr.setUnitsOfMeasure()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrsetUnitsOfMeasure) |
| ConfigEditor.setUnitsToImperial | [CopilotMgr.setUnitsOfMeasure()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CopilotMgrsetUnitsOfMeasure) |
| ConfigEditor.inMetric | [CopilotMgr.getUnitsOfMeasure](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#CoPilotgetUnitsOfMeasure) |
| ConfigEditor.setAudioStream | [SpeechMgr.setAudioStream](../api-functions/speechmgr/index.md#Method_SpeechMgr.setAudioStream%28Aud) |
| ConfigEditor.setVolume | [SpeechMgr.setVolume](../api-functions/speechmgr/index.md#speechmgrsetvolume) |
| ConfigEditor.getVolume | [SpeechMgr.getVolume](../api-functions/speechmgr/index.md#speechmgrgetvolume) |
| ConfigEditor.setMuteState | [SpeechMgr.setMuteState](../api-functions/speechmgr/index.md#speechmgrsetmutestate) |
| ConfigEditor.isMuted | [SpeechMgr.isMuted](../api-functions/speechmgr/index.md#speechmgrismuted) |
| ConfigEditor.setTurnInstructionCallbackDelay | [CopilotMgr.setTurnInstructionCallbackDelay](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrsetturninstructioncallbackdelay) |
| ConfigEditor.getTurnInstructionCallbackDelay | [CopilotMgr.getTurnInstructionCallbackDelay](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/copilotversion/#copilotmgrgetturninstructioncallbackdelay) |
| GuidanceSettings.safetyCameraAlerts | [GuidanceSettings](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettings) |
| GuidanceSettings.setSafetyCameraAlerts | [GuidanceSettings](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettings) |
| GuidanceSettings.speedLimitAlerts | [GuidanceSettings](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettings) |
| GuidanceSettings.setSpeedLimitAlerts | [GuidanceSettings](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettings) |
| LanguageAndVoiceSettings.getLanguages | [SpeechMgr.getLanguages](../api-functions/speechmgr/index.md#speechmgrgetlanguages) |
| LanguageAndVoiceSettings.getCurrentLanguage | [SpeechMgr.getCurrentLanguage](../api-functions/speechmgr/index.md#getcurrentlanguage) |
| LanguageAndVoiceSettings.getCurrentVoice | [SpeechMgr.getCurrentVoice](../api-functions/speechmgr/index.md#speechmgrgetcurrentvoice) |
| LanguageAndVoiceSettings.getLanguageInfo | [SpeechMgr.getLanguageInfo](../api-functions/speechmgr/index.md#SpeechmgrgetLanguageInfo) |
| LanguageAndVoiceSettings.setLanguageAndVoice | [SpeechMgr.setLanguageAndVoice](../api-functions/speechmgr/index.md#speechmgrsetlanguageandvoice) |
| SpeedLimitSettings.showSpeedLimitOnMap() | [GuidanceSettings.setSpeedLimitOnMap()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetSpeedLimitonmap) |
| SpeedLimitSettings.isSpeedLimitOnMap() | [GuidanceSettings.isSpeedAlertEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingsisSpeedAlertenabled) |
| SpeedLimitSettings.isSpeedAlertEnabled() | [GuidanceSettings.isSpeedAlertEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetSpeedAlertenabled) |
| SpeedLimitSettings.enableSpeedAlerts() | [GuidanceSettings.setSpeedAlertEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetspeedalertenabled) |
| SpeedLimitSettings.isAudioEnabled() | [GuidanceSettings.isSpeedAlertAudioEnabled()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetspeedalertaudioenabled) |
| SpeedLimitSettings.enableAudio() | [GuidanceSetting.setSpeedAlertAudio()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetspeedalertaudio) |
| SpeedLimitSettings.threshold() | [GuidanceSettings.getSpeedLimitThreshold()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingsgetspeedlimitthreshold) |
| SpeedLimitSettings.setThreshold() | [GuidanceSettings.setThreshold()](https://developer.trimblemaps.com/copilot-navigation/cpik-libraries/native-and-dot-net/api-functions/guidancemgr/#guidancesettingssetThreshold) |
| MapDrawer.drawShapes(File) | [GeofenceMgr.addGeofencesXML(String)](../api-functions/geofencemgr/index.md) |
| AbstractCopilotEventListener.onMapStopClicked() | [CopilotListener.onMapStopClicked()](../hooks-and-callbacks/index.md#copilotlistener) |
| AbstractCopilotEventListener.onCPStartup() | [CopilotListener.onCPStartup()](../hooks-and-callbacks/index.md#copilotlistener) |
| AbstractCopilotEventListener.onCPShutdown() | [CopilotListener.onCPShutdown()](../hooks-and-callbacks/index.md#copilotlistener) |
| AbstractCopilotEventListener.beforeSpeakTurnInstruction() | [SpeechListener.onReadyToSpeakTurnInstruction()](../hooks-and-callbacks/index.md#speechlistener) |
| AbstractCopilotEventListener.afterSpeakTurnInstruction() | [SpeechListener.onSpeakTurnInstructionComplete()](../hooks-and-callbacks/index.md#speechlistener) |
| AbstractCopilotEventListener.beganCalculatingRoute() | [RouteListener.onStartRouteCalculation()](../hooks-and-callbacks/index.md#routelistener) |
| AbstractCopilotEventListener.finishedCalculatingRoute() | [RouteListener.onCompleteRouteCalculation()](../hooks-and-callbacks/index.md#routelistener) |
| AbstractCopilotEventListener.onMinimize() | [CopilotListener.onMinimize()](../hooks-and-callbacks/index.md#copilotlistener) |
| GuidanceListener.onSafetyCamUpdate() | [GuidanceListener.onSafetyCamUpdate()](../hooks-and-callbacks/index.md#guidancelistener) |
| GuidanceListener.onTruckWarningUpdate() | [GuidanceListener.onTruckWarningUpdate()](../hooks-and-callbacks/index.md#guidancelistener) |
| GuidanceListener.onLaneAssistUpdate() | [GuidanceListener.onShowLaneAssist()](../hooks-and-callbacks/index.md#guidancelistener) |
| GuidanceListener.onLaneAssistUpdate() | [GuidanceListener.onHideLaneAssist()](../hooks-and-callbacks/index.md#guidancelistener) |
| GuidanceListener.onTurnInstructionUpdate() | [GuidanceListener.onTurnInstructionEvent()](../hooks-and-callbacks/index.md#guidancelistener) |
| GuidanceListener.onGuidanceUpdate() | [GuidanceListener.onTurnInstructionEvent()](../hooks-and-callbacks/index.md#guidancelistener) |
| GuidanceListener.onArrivedAtDestination() | [GuidanceListener.onArrivedAtStop()](../hooks-and-callbacks/index.md#guidancelistener) |
| GuidanceListener.onArrivedAtStop() | [GuidanceListener.onArrivedAtStop()](../hooks-and-callbacks/index.md#guidancelistener) |
| LicenseEventListener.onFeatureActivated() | [LicenseListener.onFeatureActivated()](../hooks-and-callbacks/index.md#licenselistener) |
| LicenseEventListener.onInAppPurchase() | [LicenseListener.onInAppPurchase()](../hooks-and-callbacks/index.md#licenselistener) |
| LicenseEventListener.onLicensingReady() | [LicenseListener.onLicensingReady()](../hooks-and-callbacks/index.md#licenselistener) |
| TripListener.onGPSFixChanged() | [RouteListener.onGPSFixChanged()](../hooks-and-callbacks/index.md#routelistener) |
| TripListener.onStopsAdded() | [RouteListener.onStopsAdded()](../hooks-and-callbacks/index.md#routelistener) |
| TripListener.onStopsDeleted() | [RouteListener.onStopsDeleted()](../hooks-and-callbacks/index.md#routelistener) |
| TripListener.onStopsMoved() | [RouteListener.onStopsMoved()](../hooks-and-callbacks/index.md#routelistener) |
| TripListener.onStopsReplaced() | [RouteListener.onStopsReplaced()](../hooks-and-callbacks/index.md#routelistener) |
| TripListener.onReadyToAddStops() | [RouteListener.onReadyToAddStops()](../hooks-and-callbacks/index.md#routelistener) |
| TripListener.onStartChangeVehicleType() | [RouteListener.onStartChangeVehicleType()](../hooks-and-callbacks/index.md#routelistener) |
| TripListener.onFinishChangeVehicleType() | [RouteListener.onFinishChangeVehicleType()](../hooks-and-callbacks/index.md#routelistener) |
| RouteSyncListener.onOutOfRoute() | [RouteListener.onOutOfRoute()](../hooks-and-callbacks/index.md#routelistener) |
| RouteSyncListener.onRejoinRoute() | [RouteListener.onRejoinRoute()](../hooks-and-callbacks/index.md#routelistener) |
| UIEventListener.onShowNavigationScreen() | [UIListener.onShowNavigationScreen()](../hooks-and-callbacks/index.md#uilistener) |
| UIEventListener.onShowItineraryScreen() | [UIListener.onShowItineraryScreen()](../hooks-and-callbacks/index.md#uilistener) |
| UIEventListener.onShowSafetyViewScreen() | [UIListener.onShowSafetyViewScreen()](../hooks-and-callbacks/index.md#uilistener) |
| UIEventListener.onStartingPoiWizard() | [UIListener.onStartingPoiWizard()](../hooks-and-callbacks/index.md#uilistener) |
| RouteMgr.addStop(AddStopPurpose, Stop) | [RouteMgr.addStop(AddStopPurpose, Stop, Boolean)](../api-functions/routemgr/index.md#routemgraddstop) |
| RouteMgr.addStops(AddStopPurpose, StopList) | [RouteMgr.addStops(AddStopPurpose, StopList, Boolean)](../api-functions/routemgr/index.md#routemgraddstops) |
| RouteMgr.get53FootRouting() | RouteMgr.getFavorStateAndNationalNetwork() |
| RouteMgr.set53FootRouting(boolean) | RouteMgr.setFavorStateAndNationalNetwork(boolean) |
| RouteSync.sendManagedRoute (byte) | [RouteSync.sendManagedRouteJSON(String)](../api-functions/routemgr/index.md#routesyncsendmanagedroutejson) |
| RouteSync.sendMangedRoute(String, ComplianceLevel, double) | [RouteSync.sendManagedRouteJSON(String)](../api-functions/routemgr/index.md#routesyncsendmanagedroutejson) |
| RouteSync.sendManagedRoute(List <​RouteSyncLocation>, ComplianceLevel, double) | [RouteSync.sendManagedRouteJSON(String)](../api-functions/routemgr/index.md#routesyncsendmanagedroutejson) |
| RouteMgr.getActiveRoutingProfile RouteMgr.setActiveRoutingProfile RouteMgr.getActiveTruckRoutingProfile RouteMgr.getActiveProfileType RouteMgr.getRoutingProfiles RouteMgr.getTruckRoutingProfiles RouteMgr.addRoutingProfile RouteMgr.addTruckRoutingProfile RouteMgr.selectActiveRoutingProfile RouteMgr.addStop RouteMgr.addStops RouteMgr.adjustRoadPriority | See [RouteMgr APIs](../api-functions/routemgr/index.md#routemgr) |
| VehicleRoutingProfile.getFavorStateAndNationalNetwork() |  |
| VehicleRoutingProfile.setFavorStateAndNationalNetwork(boolean) |  |
| License.getLicenseKey() LicenseMgr.isLicensingReady LicenseMgr.activateLicense (License key) LicenseMgr.activateLicense (License Key and Device ID) LicenseMgr.getLicenseStatus LicenseFeature.getFeatureStatus LicenseFeature.getDaysRemaining LicenseMgr.deactivateLicense License.getLicenseKey LicenseListener | All APIs related to product key licensing are deprecated in CoPilot 11.2 and later. Use Account Manager licensing instead. |
|  |  |
