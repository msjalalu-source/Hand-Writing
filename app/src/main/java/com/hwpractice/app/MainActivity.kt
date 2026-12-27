package com.hwpractice.app

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.print.PrintAttributes
import android.print.PrintManager
import android.provider.OpenableColumns
import android.util.Base64
import android.webkit.JavascriptInterface
import android.webkit.WebView
import org.json.JSONArray
import java.io.File
import java.util.zip.ZipInputStream

class MainActivity : Activity() {
    private lateinit var web: WebView
    private val fontDir: File get() = File(filesDir, "fonts").apply { mkdirs() }

    override fun onCreate(b: Bundle?) {
        super.onCreate(b)
        web = WebView(this)
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.builtInZoomControls = true
        web.settings.displayZoomControls = false
        web.addJavascriptInterface(Bridge(), "Android")
        setContentView(web)
        web.loadUrl("file:///android_asset/index.html")
    }

    inner class Bridge {
        @JavascriptInterface
        fun listFonts(lang: String): String {
            val a = JSONArray()
            val built = if (lang == "bn") listOf("KumarkhaliOMJ.ttf", "Galada.ttf", "Atma.ttf", "Bokul.ttf", "Chandrabati.ttf", "F-Hazrat-Abu-Bakar-R-Unicode-Italic.ttf", "Kalpana-UNICODE.ttf", "Keertankhula.ttf") else listOf("PlaywriteUSModernItalic.ttf", "PlaywriteEnglandItalic.ttf", "DancingScript.ttf", "Bustone.otf", "KGFallForYouItalic.ttf")
            built.forEach { a.put(it) }
            (fontDir.listFiles() ?: emptyArray()).map { it.name }.sorted().forEach { a.put(it) }
            return a.toString()
        }

        @JavascriptInterface
        fun getFont(n: String): String {
            val nm = File(n).name
            val f = File(fontDir, nm)
            if (f.exists()) return Base64.encodeToString(f.readBytes(), Base64.NO_WRAP)
            return try {
                assets.open("fonts/" + nm).use { Base64.encodeToString(it.readBytes(), Base64.NO_WRAP) }
            } catch (e: Exception) { "" }
        }

        @JavascriptInterface
        fun addFont() {
            runOnUiThread {
                val i = Intent(Intent.ACTION_GET_CONTENT).setType("*/*").addCategory(Intent.CATEGORY_OPENABLE)
                startActivityForResult(i, 7)
            }
        }

        @JavascriptInterface
        fun printPage(lang: String) {
            runOnUiThread {
                val pm = getSystemService(Context.PRINT_SERVICE) as PrintManager
                val a = PrintAttributes.Builder()
                    .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                    .setMinMargins(PrintAttributes.Margins.NO_MARGINS)
                    .build()
                val d = java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US).format(java.util.Date()); val n = (if (lang == "bn") "হাতের_লেখার_পাতা" else "HandwritingPage") + "_" + d; pm.print(n, web.createPrintDocumentAdapter(n), a)
            }
        }
    }

    @Deprecated("old api")
    override fun onActivityResult(r: Int, c: Int, d: Intent?) {
        super.onActivityResult(r, c, d)
        val u = d?.data
        if (r != 7 || c != RESULT_OK || u == null) return
        try {
            var name = "font"
            contentResolver.query(u, null, null, null, null)?.use { q ->
                if (q.moveToFirst()) {
                    val x = q.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                    if (x >= 0) name = q.getString(x)
                }
            }
            val ins = contentResolver.openInputStream(u) ?: return
            ins.use { s ->
                if (name.lowercase().endsWith(".zip")) {
                    val z = ZipInputStream(s)
                    var e = z.nextEntry
                    while (e != null) {
                        val n = File(e.name).name
                        val l = n.lowercase()
                        if (!e.isDirectory && (l.endsWith(".ttf") || l.endsWith(".otf"))) {
                            File(fontDir, n).outputStream().use { o -> z.copyTo(o) }
                        }
                        e = z.nextEntry
                    }
                } else {
                    File(fontDir, File(name).name).outputStream().use { o -> s.copyTo(o) }
                }
            }
            web.evaluateJavascript("onFontAdded()", null)
        } catch (ex: Exception) {
        }
    }
}
