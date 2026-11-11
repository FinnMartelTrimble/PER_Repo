---
title: "Class Logger"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/log/Logger.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:37.993Z"
---
Package [com.trimblemaps.mapsdk.log](../package-summary/index.md)

# Class Logger

[java.lang.Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

com.trimblemaps.mapsdk.log.Logger

* * *

public final class Logger extends [Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

Logger for the TrimbleMaps Maps SDK for Android

Default implementation relies on `Log`. Alternative implementations can be set with [`setLoggerDefinition(LoggerDefinition)`](./index.md#setLoggerDefinition\(com.trimblemaps.mapsdk.log.LoggerDefinition\)).

-   ## Nested Class Summary

    Nested Classes

    | Modifier and Type | Class | Description |
    | --- | --- | --- |
    | `static @interface`  | `[Logger.LogLevel](../Logger.LogLevel/index.md)` |
    Log level indicates which logs are allowed to be emitted by the TrimbleMaps Maps SDK for Android.

     |

-   ## Field Summary

    Fields

    | Modifier and Type | Field | Description |
    | --- | --- | --- |
    | `static final int` | `[DEBUG](./index.md#DEBUG)` |
    Priority constant for the println method; use Logger.d.

     |
    | `static final int` | `[ERROR](./index.md#ERROR)` |

    Priority constant for the println method; use Logger.e.

     |
    | `static final int` | `[INFO](./index.md#INFO)` |

    Priority constant for the println method; use Logger.i.

     |
    | `static final int` | `[NONE](./index.md#NONE)` |

    Priority constant for the println method.

     |
    | `static final int` | `[VERBOSE](./index.md#VERBOSE)` |

    Priority constant for the println method; use Logger.v

     |
    | `static final int` | `[WARN](./index.md#WARN)` |

    Priority constant for the println method; use Logger.w.

     |

-   ## Constructor Summary

    Constructors

    | Constructor | Description |
    | --- | --- |
    | `[Logger](./index.md#%3Cinit%3E\(\))()` |   |

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `static void` | `[d](./index.md#d\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg)` |
    Send a debug log message.

     |
    | `static void` | `[d](./index.md#d\(java.lang.String,java.lang.String,java.lang.Throwable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg, [Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") tr)` |

    Send a debug log message and log the exception.

     |
    | `static void` | `[e](./index.md#e\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg)` |

    Send an error log message.

     |
    | `static void` | `[e](./index.md#e\(java.lang.String,java.lang.String,java.lang.Throwable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg, [Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") tr)` |

    Send an error log message and log the exception.

     |
    | `static void` | `[i](./index.md#i\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg)` |

    Send an info log message.

     |
    | `static void` | `[i](./index.md#i\(java.lang.String,java.lang.String,java.lang.Throwable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg, [Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") tr)` |

    Send an info log message and log the exception.

     |
    | `static void` | `[log](./index.md#log\(int,java.lang.String,java.lang.String\))(int severity, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") message)` |

    Send a log message based on severity.

     |
    | `static void` | `[setLoggerDefinition](./index.md#setLoggerDefinition\(com.trimblemaps.mapsdk.log.LoggerDefinition\))([LoggerDefinition](../LoggerDefinition/index.md) loggerDefinition)` |

    Replace the current used logger definition.

     |
    | `static void` | `[setVerbosity](./index.md#setVerbosity\(int\))(int logLevel)` |

    Set the verbosity of the Logger.

     |
    | `static void` | `[v](./index.md#v\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg)` |

    Send a verbose log message.

     |
    | `static void` | `[v](./index.md#v\(java.lang.String,java.lang.String,java.lang.Throwable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg, [Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") tr)` |

    Send a verbose log message and log the exception.

     |
    | `static void` | `[w](./index.md#w\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg)` |

    Send a warning log message.

     |
    | `static void` | `[w](./index.md#w\(java.lang.String,java.lang.String,java.lang.Throwable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg, [Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") tr)` |

    Send a warning log message and log the exception.

     |

    ### Methods inherited from class java.lang.[Object](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html "class or interface in java.lang")

    `[clone](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#clone\(\) "class or interface in java.lang"), [equals](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#equals\(java.lang.Object\) "class or interface in java.lang"), [finalize](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#finalize\(\) "class or interface in java.lang"), [getClass](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#getClass\(\) "class or interface in java.lang"), [hashCode](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#hashCode\(\) "class or interface in java.lang"), [notify](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notify\(\) "class or interface in java.lang"), [notifyAll](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#notifyAll\(\) "class or interface in java.lang"), [toString](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#toString\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long\) "class or interface in java.lang"), [wait](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html#wait\(long,int\) "class or interface in java.lang")`

-   ## Field Details

    -   ### VERBOSE

        ```
        public static final int VERBOSE
        ```

        Priority constant for the println method; use Logger.v

        This log level will print all logs.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.log.Logger.VERBOSE)

    -   ### DEBUG

        ```
        public static final int DEBUG
        ```

        Priority constant for the println method; use Logger.d.

        This log level will print all logs except verbose.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.log.Logger.DEBUG)

    -   ### INFO

        ```
        public static final int INFO
        ```

        Priority constant for the println method; use Logger.i.

        This log level will print all logs except verbose and debug.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.log.Logger.INFO)

    -   ### WARN

        ```
        public static final int WARN
        ```

        Priority constant for the println method; use Logger.w.

        This log level will print only warn and error logs.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.log.Logger.WARN)

    -   ### ERROR

        ```
        public static final int ERROR
        ```

        Priority constant for the println method; use Logger.e.

        This log level will print only error logs.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.log.Logger.ERROR)

    -   ### NONE

        ```
        public static final int NONE
        ```

        Priority constant for the println method.

        This log level won't print any logs.

        -   **See Also:**
            -   [Constant Field Values](../../../../../constant-values/index.md#com.trimblemaps.mapsdk.log.Logger.NONE)

-   ## Constructor Details

    -   ### Logger

        ```
        public Logger()
        ```

-   ## Method Details

    -   ### setVerbosity

        ```
        public static void setVerbosity(int logLevel)
        ```

        Set the verbosity of the Logger.

        This configuration can be used to have more granular control over which logs are emitted by the TrimbleMaps Maps SDK for Android.

        -   **Parameters:** `logLevel` - the verbosity level

    -   ### setLoggerDefinition

        ```
        public static void setLoggerDefinition(LoggerDefinition loggerDefinition)
        ```

        Replace the current used logger definition.

        -   **Parameters:** `loggerDefinition` - the definition of the logger

    -   ### v

        ```
        public static void v(String tag, String msg)
        ```

        Send a verbose log message.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### v

        ```
        public static void v(String tag, String msg, Throwable tr)
        ```

        Send a verbose log message and log the exception.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### d

        ```
        public static void d(String tag, String msg)
        ```

        Send a debug log message.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### d

        ```
        public static void d(String tag, String msg, Throwable tr)
        ```

        Send a debug log message and log the exception.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### i

        ```
        public static void i(String tag, String msg)
        ```

        Send an info log message.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### i

        ```
        public static void i(String tag, String msg, Throwable tr)
        ```

        Send an info log message and log the exception.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### w

        ```
        public static void w(String tag, String msg)
        ```

        Send a warning log message.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### w

        ```
        public static void w(String tag, String msg, Throwable tr)
        ```

        Send a warning log message and log the exception.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### e

        ```
        public static void e(String tag, String msg)
        ```

        Send an error log message.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### e

        ```
        public static void e(String tag, String msg, Throwable tr)
        ```

        Send an error log message and log the exception.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### log

        ```
        public static void log(int severity, String tag, String message)
        ```

        Send a log message based on severity.

        -   **Parameters:** `severity` - the log severity
