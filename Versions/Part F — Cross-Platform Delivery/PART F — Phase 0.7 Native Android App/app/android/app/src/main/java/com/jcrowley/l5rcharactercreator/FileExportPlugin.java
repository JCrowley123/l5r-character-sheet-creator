// ============ PART F PHASE 0.7.1: ANDROID FILE EXPORT ============
//
// Lets the sheet's Export JSON, Save PDF and Open PDF to print work inside the Android app.
// Documented in "Versions/Part F — Cross-Platform Delivery/PART F — Phase 0.7.1 Android File
// Export/" (README.md, ROLLBACK.md). The owner's choices, 16 December 2026: a file the sheet hands
// out opens Android's Save screen; a PDF opened to print opens Android's print screen.
//
// Android's web view has no Web Share, no save picker and nowhere for a download to go, so on its
// own it drops every file the sheet hands out. This plugin gives the page a way through:
//
//   - res/raw/l5r_file_export.js, run in the page, catches the sheet's three ways of handing out
//     a file and passes the file here, through the "L5RAndroidFileExport" JavaScript interface;
//   - save() opens Android's Save screen (ACTION_CREATE_DOCUMENT: Downloads, Drive, any folder)
//     and writes the file where the player chose;
//   - print() opens Android's print screen with the PDF the sheet made (a printer, or Save as PDF);
//     on a phone that cannot print, Android says so in a short message instead;
//   - settle() tells the page how it ended, so the sheet's own messages ("Export cancelled.",
//     "PDF shared or saved.") come out right.
//
// The page itself is not changed: the app still ships the website's page byte for byte.
// Needs no permission: the Save screen hands back a place to write, and printing needs none.
//
// Removable: MainActivity.java registers this class by name inside its PART F PHASE 0.7.1 block,
// so deleting this file and res/raw/l5r_file_export.js leaves the app as Phase 0.7 built it.
// The switch below turns it off without removing anything.

package com.jcrowley.l5rcharactercreator;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.res.Resources;
import android.net.Uri;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.Handler;
import android.os.Looper;
import android.os.ParcelFileDescriptor;
import android.print.PageRange;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintDocumentInfo;
import android.print.PrintJob;
import android.print.PrintManager;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.Toast;

import androidx.activity.result.ActivityResult;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;

import com.getcapacitor.Plugin;
import com.getcapacitor.WebViewListener;
import com.getcapacitor.annotation.CapacitorPlugin;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@CapacitorPlugin(name = "L5RFileExport")
public class FileExportPlugin extends Plugin {

    // The switch. false: nothing is added to the page and the app behaves as Phase 0.7 built it.
    static final boolean FILE_EXPORT_ENABLED = true;

    // The name the page's half looks for (res/raw/l5r_file_export.js, BRIDGE_NAME).
    static final String BRIDGE_NAME = "L5RAndroidFileExport";
    static final String VERSION = "0.7.1";

    private static final String JSON = "application/json";
    private static final String PDF = "application/pdf";

    private final Handler main = new Handler(Looper.getMainLooper());
    private final ExecutorService io = Executors.newSingleThreadExecutor();

    private ActivityResultLauncher<Intent> saveLauncher;
    // One file at a time is waiting for the Save screen. Read and written on the main thread only.
    private Waiting waiting;
    // Runs the page's half; handed to the bridge once, in handleOnStart (see there for why not load).
    private WebViewListener pageListener;
    private boolean listening;

    private static final class Waiting {
        final String id;
        final byte[] bytes;

        Waiting(String id, byte[] bytes) {
            this.id = id;
            this.bytes = bytes;
        }
    }

    @Override
    public void load() {
        if (!FILE_EXPORT_ENABLED) return;
        final String script = readScript();
        if (script == null) return;

        // Registered while the activity is being created, as Android requires.
        saveLauncher = getActivity().registerForActivityResult(
            new ActivityResultContracts.StartActivityForResult(), this::onSaveResult);

        // Plugins load before the bridge loads the page, so the interface is there for the first page.
        WebView webView = getBridge().getWebView();
        webView.addJavascriptInterface(new PageInterface(), BRIDGE_NAME);

        // Run the page's half as soon as the page appears, and again once it has loaded. The script
        // installs itself once; the second run is for a web view that misses the first. Either is in
        // place long before a player can reach an export.
        pageListener = new WebViewListener() {
            @Override
            public void onPageCommitVisible(WebView view, String url) {
                view.evaluateJavascript(script, null);
            }

            @Override
            public void onPageLoaded(WebView view) {
                view.evaluateJavascript(script, null);
            }
        };
    }

    // The page listener is handed over here, not in load(). Capacitor 8.5.1 loads plugins inside the
    // bridge's constructor, and its Bridge.Builder.create() then REPLACES the bridge's listener list
    // with its own (setWebViewListeners), so a listener added in load() is dropped without a word:
    // that is why 1.0.1008 did nothing on a device (found 16 December 2026, in BlueStacks).
    // onStart comes in the same step as onCreate, before the web view can report the page, so the
    // first page is still caught; `listening` stops a second copy each time the app comes back from
    // the Save or print screen.
    @Override
    protected void handleOnStart() {
        if (pageListener == null || listening) return;
        getBridge().addWebViewListener(pageListener);
        listening = true;
    }

    private String readScript() {
        try (InputStream in = getContext().getResources().openRawResource(R.raw.l5r_file_export)) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buffer = new byte[8192];
            int read;
            while ((read = in.read(buffer)) != -1) out.write(buffer, 0, read);
            return out.toString("UTF-8");
        } catch (IOException | Resources.NotFoundException e) {
            return null;
        }
    }

    // ---- What the page can call. These run on the web view's own thread, never the main one. ----
    private final class PageInterface {

        @JavascriptInterface
        public String version() {
            return VERSION;
        }

        @JavascriptInterface
        public void save(final String id, final String name, final String mime, final String data) {
            final byte[] bytes = decode(data);
            main.post(() -> startSave(id, name, mime, bytes));
        }

        @JavascriptInterface
        public void print(final String id, final String name, final String data) {
            final byte[] bytes = decode(data);
            main.post(() -> startPrint(id, name, bytes));
        }
    }

    private static byte[] decode(String data) {
        if (data == null) return null;
        try {
            return Base64.decode(data, Base64.DEFAULT);
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    // ---- Save: Android's Save screen, then the file written where the player chose ----
    private void startSave(String id, String name, String mime, byte[] bytes) {
        if (bytes == null) {
            settle(id, "error", "The file could not be read.");
            return;
        }
        if (waiting != null) {
            settle(id, "error", "Another file is being saved. Finish that first.");
            return;
        }
        String type = PDF.equals(mime) ? PDF : JSON;
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType(type);
        intent.putExtra(Intent.EXTRA_TITLE, cleanName(name, PDF.equals(type) ? ".pdf" : ".json"));
        waiting = new Waiting(id, bytes);
        try {
            saveLauncher.launch(intent);
        } catch (ActivityNotFoundException e) {
            waiting = null;
            settle(id, "error", "This phone has no Save screen to save the file with.");
        }
    }

    private void onSaveResult(ActivityResult result) {
        final Waiting done = waiting;
        waiting = null;
        if (done == null) return;   // the app was restarted while the Save screen was open
        Intent data = result.getData();
        final Uri uri = data == null ? null : data.getData();
        if (result.getResultCode() != Activity.RESULT_OK || uri == null) {
            settle(done.id, "cancelled", null);
            return;
        }
        final Context context = getContext();
        io.execute(() -> {
            try (OutputStream out = context.getContentResolver().openOutputStream(uri, "w")) {
                if (out == null) throw new IOException("no stream");
                out.write(done.bytes);
                out.flush();
                settle(done.id, "saved", null);
            } catch (IOException | SecurityException | IllegalArgumentException e) {
                settle(done.id, "error", "The file could not be saved there. Try another folder.");
            }
        });
    }

    // ---- Print: Android's print screen, with the PDF the sheet made ----
    private void startPrint(String id, String name, byte[] bytes) {
        if (bytes == null) {
            cannotPrint(id, "The PDF could not be read. Prepare it again.");
            return;
        }
        Activity activity = getActivity();
        PrintManager printManager = activity == null ? null : (PrintManager) activity.getSystemService(Context.PRINT_SERVICE);
        if (printManager == null) {
            cannotPrint(id, CANNOT_PRINT);
            return;
        }
        String fileName = cleanName(name, ".pdf");
        String jobName = fileName.substring(0, fileName.length() - ".pdf".length());
        try {
            // No print job means no print screen: a phone without printing (BlueStacks' Android 13,
            // 16 December 2026) logs "Feature android.software.print not available" and returns none.
            PrintJob job = printManager.print(jobName, new PdfPrintAdapter(fileName, bytes), null);
            if (job == null) {
                cannotPrint(id, CANNOT_PRINT);
                return;
            }
            settle(id, "printing", null);
        } catch (RuntimeException e) {
            cannotPrint(id, "The print screen could not be opened. Use Save PDF instead.");
        }
    }

    private static final String CANNOT_PRINT = "This phone cannot print. Use Save PDF instead.";

    // The sheet has already said "PDF opened. Use the PDF viewer's Print command." by the time
    // Android answers (window.open must answer at once), so the page cannot show this; Android says
    // it instead, in a short message over the app (the owner's choice, 16 December 2026).
    private void cannotPrint(String id, String message) {
        Activity activity = getActivity();
        if (activity != null) Toast.makeText(activity, message, Toast.LENGTH_LONG).show();
        settle(id, "error", message);
    }

    // Hands the finished PDF to the print screen as it is: the sheet has already laid out its pages.
    private static final class PdfPrintAdapter extends PrintDocumentAdapter {
        private final String fileName;
        private final byte[] bytes;

        PdfPrintAdapter(String fileName, byte[] bytes) {
            this.fileName = fileName;
            this.bytes = bytes;
        }

        @Override
        public void onLayout(PrintAttributes oldAttributes, PrintAttributes newAttributes,
                             CancellationSignal cancellationSignal, LayoutResultCallback callback,
                             Bundle extras) {
            if (cancellationSignal.isCanceled()) {
                callback.onLayoutCancelled();
                return;
            }
            PrintDocumentInfo info = new PrintDocumentInfo.Builder(fileName)
                .setContentType(PrintDocumentInfo.CONTENT_TYPE_DOCUMENT)
                .setPageCount(PrintDocumentInfo.PAGE_COUNT_UNKNOWN)
                .build();
            callback.onLayoutFinished(info, true);
        }

        @Override
        public void onWrite(PageRange[] pages, ParcelFileDescriptor destination,
                            CancellationSignal cancellationSignal, WriteResultCallback callback) {
            if (cancellationSignal.isCanceled()) {
                callback.onWriteCancelled();
                return;
            }
            try (FileOutputStream out = new FileOutputStream(destination.getFileDescriptor())) {
                out.write(bytes);
                callback.onWriteFinished(new PageRange[] { PageRange.ALL_PAGES });
            } catch (IOException e) {
                callback.onWriteFailed(e.getMessage());
            }
        }
    }

    // ---- Telling the page how it ended ----
    private void settle(final String id, final String outcome, final String detail) {
        final String js = "window.__L5R_ANDROID_EXPORT__&&window.__L5R_ANDROID_EXPORT__.settle("
            + JSONObject.quote(id) + "," + JSONObject.quote(outcome) + ","
            + (detail == null ? "null" : JSONObject.quote(detail)) + ")";
        main.post(() -> {
            WebView webView = getBridge() == null ? null : getBridge().getWebView();
            if (webView != null) webView.evaluateJavascript(js, null);
        });
    }

    // The sheet already makes safe names; this only guards against an empty or odd one.
    static String cleanName(String name, String extension) {
        String clean = name == null ? "" : name.trim();
        clean = clean.replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]+", "_");
        if (clean.length() > 120) clean = clean.substring(0, 120);
        if (clean.isEmpty() || clean.equalsIgnoreCase(extension)) clean = "character" + extension;
        if (!clean.toLowerCase(java.util.Locale.ROOT).endsWith(extension)) clean = clean + extension;
        return clean;
    }
}
