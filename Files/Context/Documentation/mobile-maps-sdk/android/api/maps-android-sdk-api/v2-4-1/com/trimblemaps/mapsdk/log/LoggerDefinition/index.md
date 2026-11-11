---
title: "Interface LoggerDefinition"
source_url: "https://developer.trimblemaps.com/mobile-maps-sdk/maps-android-sdk-api/v2-4-1/com/trimblemaps/mapsdk/log/LoggerDefinition.html"
platform: "android"
content_type: "api"
fetched_at: "2026-11-03T23:44:39.191Z"
---
Package [com.trimblemaps.mapsdk.log](../package-summary/index.md)

# Interface LoggerDefinition

* * *

public interface LoggerDefinition

Definition of a logger for the TrimbleMaps Maps SDK for Android.

-   ## Method Summary

    | Modifier and Type | Method | Description |
    | --- | --- | --- |
    | `void` | `[d](./index.md#d\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg)` |
    Send a debug log message.

     |
    | `void` | `[d](./index.md#d\(java.lang.String,java.lang.String,java.lang.Throwable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg, [Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") tr)` |

    Send a debug log message and log the exception.

     |
    | `void` | `[e](./index.md#e\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg)` |

    Send an error log message.

     |
    | `void` | `[e](./index.md#e\(java.lang.String,java.lang.String,java.lang.Throwable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg, [Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") tr)` |

    Send an error log message and log the exception.

     |
    | `void` | `[i](./index.md#i\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg)` |

    Send an info log message.

     |
    | `void` | `[i](./index.md#i\(java.lang.String,java.lang.String,java.lang.Throwable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg, [Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") tr)` |

    Send an info log message and log the exception.

     |
    | `void` | `[v](./index.md#v\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg)` |

    Send a verbose log message.

     |
    | `void` | `[v](./index.md#v\(java.lang.String,java.lang.String,java.lang.Throwable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg, [Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") tr)` |

    Send a verbose log message and log the exception.

     |
    | `void` | `[w](./index.md#w\(java.lang.String,java.lang.String\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg)` |

    Send a warning log message.

     |
    | `void` | `[w](./index.md#w\(java.lang.String,java.lang.String,java.lang.Throwable\))([String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") tag, [String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html "class or interface in java.lang") msg, [Throwable](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Throwable.html "class or interface in java.lang") tr)` |

    Send a warning log message and log the exception.

     |

-   ## Method Details

    -   ### v

        ```
        void v(String tag, String msg)
        ```

        Send a verbose log message.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### v

        ```
        void v(String tag, String msg, Throwable tr)
        ```

        Send a verbose log message and log the exception.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### d

        ```
        void d(String tag, String msg)
        ```

        Send a debug log message.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### d

        ```
        void d(String tag, String msg, Throwable tr)
        ```

        Send a debug log message and log the exception.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### i

        ```
        void i(String tag, String msg)
        ```

        Send an info log message.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### i

        ```
        void i(String tag, String msg, Throwable tr)
        ```

        Send an info log message and log the exception.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### w

        ```
        void w(String tag, String msg)
        ```

        Send a warning log message.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### w

        ```
        void w(String tag, String msg, Throwable tr)
        ```

        Send a warning log message and log the exception.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### e

        ```
        void e(String tag, String msg)
        ```

        Send an error log message.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.

    -   ### e

        ```
        void e(String tag, String msg, Throwable tr)
        ```

        Send an error log message and log the exception.

        -   **Parameters:** `tag` - Used to identify the source of a log message. It usually identifies the class or activity where the log call occurs.
