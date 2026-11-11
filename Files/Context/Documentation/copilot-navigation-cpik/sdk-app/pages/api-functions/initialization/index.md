---
title: "Initialization"
source_url: "https://developer.trimblemaps.com/copilot-navigation/sdk-app/api-functions/initialization/"
section: "sdk-app"
fetched_at: "2026-11-03T23:34:28.453Z"
---

# Initialization

## Msg\_HasStarted

Determines whether the messaging layer has been initialized by a call to Msg\_StartUp(). In most scenarios, this should the first API called.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_HasStarted(void);
```

**Return Value**

-   Less than 0 - Error
-   Greater than 0 - Messaging started
-   Equal to 0 - Messaging not yet started, need to call Msg\_StartUp to start messaging

Notes: In most instances this will be the first API called. This API only starts the messaging component inside the SDK and does not provide status whether it is connected to CoPilot. The client application will need to use Msg\_IsConnected to check whether SDK and CoPilot connection is established.

* * *

## Msg\_StartUp

Starts up messaging communications using [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) \[ConnectionInfo1\] file for Connection parameters

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_StartUp (void* pCommCallback,
  callingConvention convention = convention_default);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pCommCallback` | Callback function to be called upon connection status changes/events. See CommCallback below. |
| `pConfigDir` | Msg\_StartUp looks in the DLL’s working directory. |
| `bIsProLicensed` | Always pass true. |
| `bIsSDKLicensed` | Always pass true. |
| `bStartConnection` | Always pass true. |
| `callingConvention` | Calling convention for callback functions, use default value. |

**Syntax** (Prototyped in alkmsg.java)

```java
long Msg_StartUp (String functionName,
   String configDir,
   boolean isProLicensed,
   boolean isSDKLicensed,
   boolean bStartConnection,
   int convention,
   Object callBackObj);
```

| functionName: | Name of the function to call when message arrives |
| --- | --- |
| `configDir` | Always pass NULL |
| `bIsProLicensed` | Always pass true. |
| `bIsSDKLicensed` | Always pass true. |
| `bStartConnection` | Always pass true. |
| `convention` | Calling convention for callback functions, use default value. It is ignore for Android. |
| `callBackObj` | Pass the object of the class which implemented **functionName** method so JNI layer will call this method once message arrived. |

Return Value

-   Less than or equal 0 - Failed
-   Greater than 0 - Successful

Enum

```java
enum callingConvention {
  convention_default,
  convention_cdecl,
  convention_stdcall
};

enum ConnEventType {
  // States
  CET_First,
  CET_Connecting = CET_First,
  CET_Connected,
  CET_Disconnecting,
  CET_Disconnected,

  // Activities
  CET_Receiving,
  CET_Sending
  CET_LoggedIn,
  CET_Forwarding,
  CET_Count
  };
```

**Callback Function Syntax for C++**

```c++
void CommCallback(ConnEventType status, unsigned long connID)
```

**Callback Function Syntax for Java**

```java
void CommCallback(int status, int connID)
```

**Parameters**

status: Connection Status. See ConnEventType in **alkmsg.h** or **alkmsg.java**
connID: User ID who generated the connection event.

Notes: Following ConnEventType are not used by SDK, but are required for working with CoPilot. CET\_LoggedIn, CET\_Forwarding

* * *

## Msg\_IsConnected

Determines if the application layer is connected to the CoPilot application. Use this API to check that the application communication is established, after Msg\_Startup has been called.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_IsConnected(void);
```

**Return Value**

-   Less than 0 - Error
-   Equal to 0 - Messaging not yet started
-   Greater than 0 - Messaging started

* * *

## ALK\_StartCoPilot

The call to launch CoPilot, this offers a simple launch with options to show/hide. This call does not initiate messaging between client application and CoPilot.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```java
long ALK_StartCoPilot(const char *pszCoPilotDirectory, bool iShow, PM_PROCEVTFUNC pCoPilotProcEventCB, int iNumRestart);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pszCoPilotDirectory` | Fully qualified directory path of CoPilot. |
| `iShow` | TRUE : Show CoPilot after launching. FALSE: Hide CoPilot after launching. |
| `pCoPilotProcEventCB` | Pass NULL (Not used). |
| `iNumRestart` | Pass 0 (Not Used). |

Notes: The list of return values can be found in alkmsg.h.

**Return Value**

-   < 0 - Failed
-   ≥ 0 - Successful

**Return codes**

```java
// SDK process to monitor error messages

#define PM_E_UNKNOWN                 -2001  Unknown error
#define PM_E_PROC_CREATE_FAIL        -2003  Error starting process
#define PM_E_NAMETOOLONG             -2007  Process or directory name too long
#define PM_E_NOENT                   -2008  File or directory does not exist
#define PM_E_COPILOT_ALREADY_RUNNING -2009  Specific to SDK:Process already running
#define PM_E_INVALID_PARAM           -2012  Invalid parameters
#define PM_E_CMDTOOLONG              -2014  Command too long
```

Success:

```java
#define PM_OK                        0       No Error
```

**Monitor Process**

If you want to monitor that CoPilot is running. This can be done with the following options within a Windows OS.

**Sample Code**

### C#

```c#
[DllImport("coredll.dll")]
public static extern int FindWindow(string CoPilotWndClass, string CoPilotTitle);

int cpWindow = FindWindow (“CoPilot WndCls”, “CoPilot”);

If(cpWindow == null)
 a. //CoPilot is not present
else
 b. //CoPilot is running
```

### C++

```c++
HWND cpWindow = ::FindWindow (L“CoPilot WndCls”, L“CoPilot”);

If(cpWindow == NULL)
 c. //CoPilot is not present
else
 d. //CoPilot is running
```

## ALK\_StartCoPilotEx

Launch CoPilot including show/hide mode but with advance option to define the window parameter CoPilot will run within.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```java
long ALK_StartCoPilotEx(const char *pszCoPilotDirectory,
   bool bShow,
   PM_PROCEVTFUNC pClientCB,
   int iNumRestart,
   const char *forcedims=NULL,
   const char* listenerWnd = NULL,
   bool bSIPControl = false)
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `pszCoPilotDirectory` | Fully qualified directory path of CoPilot. |
| `iShow` | Pass always TRUE to show CoPilot, FALSE to hide the CoPilot. |
| `pCoPilotProcEventCB` | Pass NULL (Not used). |
| `iNumRestart` | Pass 0 (Not used). |
| `forcedims` | Forced dimension in following format “forcedims=top,left, height, width” e.g “forcedims=200,100,300,600”, It will force CoPilot to launch in given dimension. |

**Return Value**

-   Less than 0 - Failed
-   Greater than or equal to 0 - Successful

**Error code**

```java
// SDK process to monitor error messages
#define PM_E_UNKNOWN                  -2001  Unknown error
#define PM_E_PROC_CREATE_FAIL         -2003  Error starting process
#define PM_E_NAMETOOLONG              -2007  Process or directory name too long
#define PM_E_NOENT                    -2008  File or directory does not exist
#define PM_E_COPILOT_ALREADY_RUNNING  -2009  Specific to SDK:Process already running
#define PM_E_INVALID_PARAM            -2012  Invalid parameters
#define PM_E_CMDTOOLONG               -2014  Command too long
```

Success

```java
#define PM_OK  0   No Error
```

**Notes**

*Please note CoPilot is not designed to launch into any window size.*

The length and width should only be **even** numbers (odd number are not supported).

Also please set the following in [user.cfg](https://developer.trimblemaps.com/copilot-navigation/feature-guide/operating-features/configuration-options/#usercfg) in copilot directory to enable image scaling based on your resolution (if not using standard resolution).

`[Image]`
`"AllowSquish"=1`

Please also refer to Msg\_ResizeCoPilotReq documentation for more information on resizing the CoPilot window.

*Monitor Process*

If you want to monitor that CoPilot is running, this can be done with the following options within a Windows OS:

```C#
[DllImport("coredll.dll")]
public static extern int FindWindow(string CoPilotWndClass, string CoPilotTitle);

int cpWindow = FindWindow (“CoPilot WndCls”, “CoPilot”);

If(cpWindow == null)
a.  //CoPilot is not present
else
b.  //CoPilot is running

HWND cpWindow = ::FindWindow (L“CoPilot WndCls”, L“CoPilot”);

If(cpWindow == NULL)
c.  //CoPilot is not present
else
d.  //CoPilot is running
```

*Launching twice*

Some low end Windows devices launching CoPilot via the SDK, quickly minimizing CoPilot and trying to relaunch via the CoPilot icon can lead to an error with the second launch.

* * *

## ALK\_ExitCoPilot

Send message for CoPilot to exit properly within timeout period if messaging is connected. If messaging is not connected or CoPilot does not exit within timeout period, then it will close the CoPilot process forcefully.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```c
long ALK_ExitCoPilot(long lConfirm,
                     long lTimeout = 15000);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `lConfirm` | Unused |
| `lTimeout` | Used to specify timeout interval in milliseconds |

**Return Value**

-   Less than 0 - Failed
-   Greater than or equal to 0 - Successful

**Error code**

| Parameter | Description |  |
| --- | --- | --- |
| #define PM\_OK | 0 | No Error |
| #define PM\_FAILED | \-1 | Failed |
| #define PM\_TIMEOUT | 1 | Message sent but not yet processed |

* * *

## ALK\_GetCoPilotWindow

It will retrieve CoPilot window handle.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```c
unsigned long ALK_GetCoPilotWindow();
```

**Return Value**

-   Less than or equal to 0 - Failed
-   Greater than 0 - Window handle of CoPilot. Cast it accordingly

* * *

## Msg\_SendAppExit

Send message to CoPilot to exit the application properly. If it is not possible to exit properly, CoPilot will not exit. We recommend using ALK\_ExitCoPilot rather than this API.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_SendAppExit(long lConfirm = 1,
   long lDestID = CONN_ID_NONE);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `lConfirm` | Unused. |
| `lDestID` | Destination ID received in the callback function established for handling connection event change messages (this callback function is the first parameter passed to Msg\_Startup call). Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |

**Return Value**

-   Less than or equal to 0 - Failed
-   Greater than 0 - Successful

* * *

## Msg\_Shutdown

Shuts down the messaging communications between the two applications. This function must be the last function before the client application exits.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```c
long Msg_Shutdown (void)
```

**Return Value**

-   Less than or equal to 0 - Failed
-   Greater than 0 - Successful

Notes: Do not call any other SDK API after calling Msg\_ShutDown.

```
This should be the last SDK call that the client application makes before it
exits, as this will clean up resources.
```

* * *

## Msg\_SetCallback

Set a callback function for a particular message type. Used in conjunction with subscription-based messages. We recommend using Msg\_UpdateOptions instead of Msg\_SetCallback.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h )

```java
long Msg_SetCallback(unsigned long MsgID,
   void *pfnProcessMsg,
   char *pDescription = NULL,
   callingConvention convention = convention_default);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `MsgID` | Identifier for Message. |
| `pfnProcessMsg` | Address of function to call when message arrives. |
| `pDescription` | Brief description of incoming message type. For example, “Response” for response message ID. |
| `convention` | Calling convention Managed Apps (.Net client application) should use convention\_stdcall Other apps including native should use convention\_default |

For Android and using JNI layer

**Syntax** (Prototyped in AlkMsg.java)

```java
long Msg_SetCallback(int MsgID,
   String callbackFunctionName,
   String description,
   int convention,
   Object callBackObj);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `MsgID` | Identifier for Message. |
| `callbackFunctionName` | Name of the function to call when message arrives. |
| `Description` | Brief description of incoming message type. For example, “Response” for response message ID. |
| `convention` | Calling convention. Should use convention\_default. |
| `callBackObj` | Pass the object of the class which implemented **CallbackFunctionName** method so JNI layer will call this method once message arrived. |

Callback Function Syntax for C++

```c++
void (*pfnProcessMsg)(const char *pBuf, const unsigned long lBufLen)
Callback Function Syntax for Java Client
void CallbackFunctionName (int buffer, int len)
```

**Return Value**

-   Less than or equal to 0 - Failed

-   Greater than 0 - Successful

```java
enum callingConvention {
  convention_default,
  convention_cdecl,
  convention_stdcall
};
```

* * *

## Msg\_UpdateOptions

Updates the options for different ALK messages. Primarily used for setting callback function. Using Msg\_UpdateOptions is recommended instead of Msg\_SetCallback.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_UpdateOptions(unsigned long MsgID,
    bool bEnabled,
    bool bQueue,
    void *pfnProccesMsg,
    callingConvention convention = convention_default);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `MsgID` | Identifier for Message. |
| `bEnabled` | Specifies whether the message is enabled or disabled. Pass this parameter as “true” to enable the message. |
| `bQueue` | Specifies whether the message is added to the message queue or not. If client application is using callback then pass this parameter false. |
| `pfnProccesMsg` | Callback function to be called upon message receipt. |
| `Convention` | Calling convention Managed Apps (.Net client application) should use convention\_stdcall Other apps including native should use convention\_default |

**For Android and using JNI layer**

**Syntax** (Prototyped in AlkMsg.java)

```java
long Msg_**UpdateOptions** (**unsigned long** MsgID,
   boolean bEnabled,
   Boolean bQueue,
   String callbackFunctionName,
   int convention,
   Object callBackObj);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `MsgID` | Identifier for Message. |
| `bEnabled` | Specifies whether the message is enabled or disabled. Pass this parameter as “true” to enable the message. |
| `bQueue` | Specifies whether the message is added to the message queue or not. If client application is using callback then pass this parameter false. |
| `callbackFunctionName` | Name of the function to call when message arrives. |
| `convention` | Calling convention. Should use convention\_default. |
| `callBackObj` | Pass the object of the class which implemented **CallbackFunctionName** method so JNI layer will call this method once message arrived. |

Callback Function Syntax for C++

```c++
void (*pfnProcessMsg)(const char *pBuf, const unsigned long lBufLen)
Callback Function Syntax for Java Client
void CallbackFunctionName (int buffer, int len)
```

**Return Value**

-   Less than or equal to 0 - Failed
-   Greater than 0 - Successful

Enum

```java
enum callingConvention {
  convention_default,
  convention_cdecl,
  convention_stdcall
};
```

* * *

## Msg\_Subscribe

Subscribe to event-based notification of real-time information from the CoPilot application. Registers a subscription with the remote process for the specified message type. Msg\_Subscribe() should be used in conjunction with Msg\_UpdateOptions() to set an event handler. Within the handler function, the appropriate parsing function (Msg\_Getxxx()) should be used to extract data from the message buffer.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_Subscribe(unsigned long msgID,
   long lPosterID = CONN_ID_NONE,
   long lMyID = CONN_ID_NONE);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `msgID` | The message to which you are subscribing. Valid values are Msg\_ID\_TurnDist, Msg\_ID\_TurnInstructions, Msg\_ID\_GuidanceMap, Msg\_ID\_RoutingEvents, Msg\_ID\_GenericEvent , Msg\_ID\_TruckWarning, Msg\_ID\_TruckAlert, Msg\_ID\_OverSpeedLimitEvent, Msg\_ID\_CurrentSpeedLimitEvent, Msg\_ID\_CountryBorderEvent, Msg\_ID\_VoiceEvent and Msg\_ID\_GeofenceRoutingEvent. |
| `lPosterID` | Destination ID received in the callback function established for handling connection event change messages (this callback function is the first parameter passed to Msg\_Startup call). Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |
| `lMyID` | Unique ID of the sender of the message Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |

**Return Value**

-   Less than or equal to ≤ 0 - Failed
-   Greater than 0 - Successful

Note: Special case for the Msg\_ID\_OverSpeedLimitEvent, Msg\_ID\_CurrentSpeedLimitEvent and Msg\_ID\_VoiceEvent

* * *

## Msg\_Unsubscribe

Unsubscribe to event-based notification of real-time information from CoPilot application.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
long Msg_Unsubscribe(unsigned long msgID,
   long lPosterID = CONN_ID_NONE,
   long lMyID = CONN_ID_NONE);
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `msgID` | The message to which you are un-subscribing. Valid values are Msg\_ID\_TurnDist, Msg\_ID\_TurnInstructions, Msg\_ID\_GuidanceMap, Msg\_ID\_RoutingEvents, Msg\_ID\_GenericEvent, Msg\_ID\_TruckWarning, Msg\_ID\_TruckAlert, Msg\_ID\_OverSpeedLimitEvent,Msg\_ID\_VoiceEvent and Msg\_ID\_GeofenceRoutingEvent. |
| `lPosterID` | Destination ID received in the callback function established for handling connection event change messages (this callback function is the first parameter passed to Msg\_Startup call). Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |
| `lMyID` | Unique ID of the sender of the message. Omit or set to CONN\_ID\_NONE when sending CoPilot control commands to same local machine. |

**Return Value**

-   Less than or equal to 0 = Failed
-   Greater than 0 = Successful

* * *

## Msg\_ParserDelete

Delete a previously-allocated message buffer handle and free associated resources. Frees resources associated with a previously allocated message handle created by Msg\_TextLoad, Msg\_TripLoad, Msg\_CreateGenericInformation, Msg\_GenericInformationParse, Msg\_POIParse, Msg\_SearchParse, Msg\_MultiStopParse.

| Supported Since | Minimum Operating System |
| --- | --- |
| CoPilot 9.2.0 | Windows 10, Android 7 |

**Syntax** (Prototyped in alkmsg.h)

```java
void ParserDelete(long ID)
```

**Parameters**

| Parameter | Description |
| --- | --- |
| `ID` | Message buffer handle created in the Msg\_TextLoad, Msg\_TripLoad, or other similar function. |
