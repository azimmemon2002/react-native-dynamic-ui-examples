package com.dynamicuiexamples

import android.content.ComponentName
import android.content.pm.PackageManager
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class IconSwitcherModule(
  reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String = "IconSwitcher"

  @ReactMethod
  fun changeIcon(iconName: String, promise: Promise) {
    try {
      val context = reactApplicationContext
      val packageName = context.packageName
      val pm: PackageManager = context.packageManager

      val aliases = arrayOf(
        "$packageName.MainActivityWinter",
        "$packageName.MainActivitySummer"
      )

      // Disable all aliases
      for (alias in aliases) {
        pm.setComponentEnabledSetting(
          ComponentName(packageName, alias),
          PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
          PackageManager.DONT_KILL_APP
        )
      }

      val selectedAlias = when (iconName.lowercase()) {
        "winter" -> "$packageName.MainActivityWinter"
        "summer" -> "$packageName.MainActivitySummer"
        "default" -> {
          promise.resolve("Switched to default icon")
          return
        }
        else -> {
          promise.reject("INVALID_ICON", "Icon name not recognized")
          return
        }
      }

      pm.setComponentEnabledSetting(
        ComponentName(packageName, selectedAlias),
        PackageManager.COMPONENT_ENABLED_STATE_ENABLED,
        PackageManager.DONT_KILL_APP
      )

      promise.resolve("Icon changed to: $iconName")
    } catch (e: Exception) {
      promise.reject("ICON_CHANGE_ERROR", e.message, e)
    }
  }
}
