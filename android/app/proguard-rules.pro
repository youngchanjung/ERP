# Keep WebView JavaScript interfaces
-keepattributes JavascriptInterface
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# Keep ViewBinding generated classes
-keep class com.iues.erp.databinding.** { *; }
