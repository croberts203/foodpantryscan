package com.cdrstudios.shell;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.provider.MediaStore;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.util.Base64;
import android.view.ViewGroup;
import android.webkit.CookieManager;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;

/** Shows one CDR Studios web app inside its own window. Links to other sites open in the browser. */
public class MainActivity extends Activity {
  private static final int REQ_FILE = 1, REQ_SAVE = 2, PERM_CAMERA_PAGE = 11, PERM_CAMERA_PHOTO = 12, PERM_LOCATION = 13;

  private FrameLayout root;
  private WebView web;
  private String shim = "";
  private boolean startScript;
  private String retryUrl = BuildConfig.START;

  private ValueCallback<Uri[]> fileCallback;
  private WebChromeClient.FileChooserParams fileParams;
  private Uri photoUri;
  private PermissionRequest pageRequest;
  private String geoOrigin;
  private GeolocationPermissions.Callback geoCallback;
  private byte[] pendingSave;

  private TextToSpeech tts;
  private volatile String voicesJson = "[]";

  @Override protected void onCreate(Bundle state) {
    super.onCreate(state);
    WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
    boolean dark = getResources().getBoolean(R.bool.dark_icons);
    WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView()).setAppearanceLightStatusBars(dark);
    WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView()).setAppearanceLightNavigationBars(dark);
    root = new FrameLayout(this);
    root.setBackgroundColor(getColor(R.color.bar));
    setContentView(root);
    ViewCompat.setOnApplyWindowInsetsListener(root, (v, in) -> {
      Insets i = in.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
      v.setPadding(i.left, i.top, i.right, i.bottom);
      return WindowInsetsCompat.CONSUMED;
    });
    shim = asset("shim.js");
    startTts();
    makeWeb();
    if (state == null || web.restoreState(state) == null) web.loadUrl(target(getIntent(), BuildConfig.START));
  }

  private void makeWeb() {
    web = new WebView(this);
    web.setBackgroundColor(getColor(R.color.bg));
    WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setGeolocationEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
    s.setSupportMultipleWindows(false);
    s.setBuiltInZoomControls(true);
    s.setDisplayZoomControls(false);
    s.setUserAgentString(s.getUserAgentString() + " CDRStudiosApp/" + BuildConfig.VERSION_NAME);
    CookieManager.getInstance().setAcceptCookie(true);
    web.addJavascriptInterface(new Bridge(), "CDRNative");
    startScript = WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT);
    if (startScript) WebViewCompat.addDocumentStartJavaScript(web, shim, Collections.singleton("https://" + BuildConfig.HOST));
    web.setWebViewClient(new Client());
    web.setWebChromeClient(new Chrome());
    root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
  }

  private static boolean ours(Uri u) {
    return u != null && "https".equals(u.getScheme()) && u.getHost() != null
        && (u.getHost().equalsIgnoreCase(BuildConfig.HOST) || u.getHost().equalsIgnoreCase("www." + BuildConfig.HOST));
  }

  private static String target(Intent i, String fallback) {
    Uri u = i == null ? null : i.getData();
    return Intent.ACTION_VIEW.equals(i == null ? null : i.getAction()) && ours(u) ? u.toString() : fallback;
  }

  @Override protected void onNewIntent(Intent i) {
    super.onNewIntent(i);
    String u = target(i, null);
    if (u == null) return;
    // A link that differs only after the # would not reload the page, so ask for that (email sign-in links need it).
    if (u.contains("access_token=") || u.contains("error_description=")) {
      String now = web.getUrl();
      if (now != null && now.split("#")[0].equals(u.split("#")[0])) {
        web.evaluateJavascript("location.replace(" + JSONObject.quote(u) + ");location.reload()", null);
        return;
      }
    }
    web.loadUrl(u);
  }

  private void open(Uri u) {
    try {
      Intent i = new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE);
      startActivity(i);
    } catch (ActivityNotFoundException | SecurityException e) {
      Toast.makeText(this, "No app on this phone can open that link.", Toast.LENGTH_LONG).show();
    }
  }

  private class Client extends WebViewClient {
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
      if (!r.isForMainFrame() || ours(r.getUrl())) return false;
      String s = r.getUrl().getScheme();
      if ("https".equals(s) || "http".equals(s) || "mailto".equals(s) || "tel".equals(s) || "geo".equals(s) || "sms".equals(s)) open(r.getUrl());
      return true;
    }

    @Override public void onPageStarted(WebView v, String url, Bitmap icon) {
      if (!startScript && ours(Uri.parse(url))) v.evaluateJavascript(shim, null);
    }

    @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
      if (!r.isForMainFrame()) return;
      retryUrl = r.getUrl().toString();
      String page = "<!doctype html><meta name=viewport content='width=device-width'><body style='font:18px/1.5 sans-serif;text-align:center;padding:18vh 24px;background:#fff;color:#222'>"
          + "<h1 style='font-size:24px'>No connection</h1><p>" + getString(R.string.app_name) + " needs the internet the first time it opens. Check your connection, then try again.</p>"
          + "<button onclick='CDRNative.retry()' style='font:600 18px sans-serif;padding:14px 28px;border:0;border-radius:10px;background:#222;color:#fff'>Try again</button>";
      v.loadDataWithBaseURL(null, page, "text/html", "utf-8", null);
    }

    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
      root.removeView(v);
      v.destroy();
      makeWeb();
      web.loadUrl(BuildConfig.START);
      return true;
    }
  }

  private boolean has(String p) { return checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED; }

  private class Chrome extends WebChromeClient {
    @Override public void onPermissionRequest(PermissionRequest r) {
      boolean video = false;
      for (String x : r.getResources()) if (PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(x)) video = true;
      if (!video || !ours(r.getOrigin())) { r.deny(); return; }
      if (has(Manifest.permission.CAMERA)) { r.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE}); return; }
      if (pageRequest != null) pageRequest.deny();
      pageRequest = r;
      requestPermissions(new String[]{Manifest.permission.CAMERA}, PERM_CAMERA_PAGE);
    }

    @Override public void onPermissionRequestCanceled(PermissionRequest r) { if (r == pageRequest) pageRequest = null; }

    @Override public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback cb) {
      if (!ours(Uri.parse(origin))) { cb.invoke(origin, false, false); return; }
      if (has(Manifest.permission.ACCESS_COARSE_LOCATION) || has(Manifest.permission.ACCESS_FINE_LOCATION)) { cb.invoke(origin, true, false); return; }
      geoOrigin = origin;
      geoCallback = cb;
      requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, PERM_LOCATION);
    }

    @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
      if (fileCallback != null) fileCallback.onReceiveValue(null);
      fileCallback = cb;
      fileParams = p;
      if (p.isCaptureEnabled() && !has(Manifest.permission.CAMERA)) requestPermissions(new String[]{Manifest.permission.CAMERA}, PERM_CAMERA_PHOTO);
      else pick();
      return true;
    }
  }

  private Intent camera() {
    try {
      File dir = new File(getCacheDir(), "photos");
      dir.mkdirs();
      File[] old = dir.listFiles();
      if (old != null) for (File f : old) if (System.currentTimeMillis() - f.lastModified() > 3600000) f.delete();
      photoUri = FileProvider.getUriForFile(this, getPackageName() + ".files", File.createTempFile("photo", ".jpg", dir));
      Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE).putExtra(MediaStore.EXTRA_OUTPUT, photoUri);
      i.setClipData(ClipData.newRawUri("", photoUri));
      i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
      return i;
    } catch (Exception e) { photoUri = null; return null; }
  }

  private void pick() {
    photoUri = null;
    boolean image = false;
    for (String t : fileParams.getAcceptTypes()) if (t != null && t.startsWith("image/")) image = true;
    Intent get = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(image ? "image/*" : "*/*");
    if (fileParams.getMode() == WebChromeClient.FileChooserParams.MODE_OPEN_MULTIPLE) get.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
    boolean cam = image && getPackageManager().hasSystemFeature(PackageManager.FEATURE_CAMERA_ANY) && has(Manifest.permission.CAMERA);
    try {
      if (cam && fileParams.isCaptureEnabled()) {
        Intent c = camera();
        if (c != null) try { startActivityForResult(c, REQ_FILE); return; } catch (ActivityNotFoundException e) { photoUri = null; }
      }
      Intent choose = Intent.createChooser(get, null);
      if (cam) { Intent c = camera(); if (c != null) choose.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Intent[]{c}); }
      startActivityForResult(choose, REQ_FILE);
    } catch (ActivityNotFoundException e) { finishPick(null); }
  }

  private void finishPick(Uri[] u) {
    if (fileCallback != null) fileCallback.onReceiveValue(u);
    fileCallback = null;
    fileParams = null;
  }

  @Override protected void onActivityResult(int req, int res, Intent data) {
    super.onActivityResult(req, res, data);
    if (req == REQ_FILE) {
      List<Uri> out = new ArrayList<>();
      if (res == RESULT_OK) {
        if (data != null && data.getClipData() != null && data.getClipData().getItemCount() > 0) {
          for (int i = 0; i < data.getClipData().getItemCount(); i++) { Uri u = data.getClipData().getItemAt(i).getUri(); if (u != null) out.add(u); }
        } else if (data != null && data.getData() != null) out.add(data.getData());
        else if (photoUri != null) out.add(photoUri);
      }
      finishPick(out.isEmpty() ? null : out.toArray(new Uri[0]));
    } else if (req == REQ_SAVE) {
      byte[] b = pendingSave;
      pendingSave = null;
      if (res != RESULT_OK || data == null || data.getData() == null || b == null) return;
      try (OutputStream o = getContentResolver().openOutputStream(data.getData())) {
        o.write(b);
        Toast.makeText(this, "Saved.", Toast.LENGTH_SHORT).show();
      } catch (Exception e) { Toast.makeText(this, "The file could not be saved.", Toast.LENGTH_LONG).show(); }
    }
  }

  @Override public void onRequestPermissionsResult(int code, String[] perms, int[] grants) {
    super.onRequestPermissionsResult(code, perms, grants);
    if (code == PERM_CAMERA_PAGE && pageRequest != null) {
      if (has(Manifest.permission.CAMERA)) pageRequest.grant(new String[]{PermissionRequest.RESOURCE_VIDEO_CAPTURE});
      else pageRequest.deny();
      pageRequest = null;
    } else if (code == PERM_CAMERA_PHOTO && fileCallback != null) {
      pick();
    } else if (code == PERM_LOCATION && geoCallback != null) {
      geoCallback.invoke(geoOrigin, has(Manifest.permission.ACCESS_COARSE_LOCATION) || has(Manifest.permission.ACCESS_FINE_LOCATION), false);
      geoCallback = null;
    }
  }

  private void startTts() {
    tts = new TextToSpeech(getApplicationContext(), status -> {
      if (status != TextToSpeech.SUCCESS || tts == null) return;
      tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
        @Override public void onStart(String id) { tell(id, "start"); }
        @Override public void onDone(String id) { tell(id, "end"); }
        @Override public void onError(String id) { tell(id, "error"); }
      });
      try {
        JSONArray a = new JSONArray();
        for (Voice v : tts.getVoices()) {
          if (v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
          a.put(new JSONObject().put("name", v.getName()).put("lang", v.getLocale().toLanguageTag()).put("localService", !v.isNetworkConnectionRequired()).put("default", false).put("voiceURI", v.getName()));
        }
        voicesJson = a.toString();
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript("window.__cdrVoices&&__cdrVoices(" + voicesJson + ")", null); });
      } catch (Exception ignored) { }
    });
  }

  private void tell(String id, String event) {
    runOnUiThread(() -> { if (web != null) web.evaluateJavascript("window.__cdrTts&&__cdrTts(" + JSONObject.quote(id) + ",'" + event + "')", null); });
  }

  /** The few phone features a page in this app may ask for. */
  private class Bridge {
    @JavascriptInterface public void share(String title, String text, String url) {
      String body = (text + (text.isEmpty() || url.isEmpty() ? "" : "\n") + url).trim();
      runOnUiThread(() -> startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain")
          .putExtra(Intent.EXTRA_SUBJECT, title).putExtra(Intent.EXTRA_TEXT, body.isEmpty() ? title : body), null)));
    }

    @JavascriptInterface public void copy(String text) {
      runOnUiThread(() -> getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("", text)));
    }

    @JavascriptInterface public void print() {
      runOnUiThread(() -> {
        String name = getString(R.string.app_name);
        getSystemService(PrintManager.class).print(name, web.createPrintDocumentAdapter(name), new PrintAttributes.Builder().build());
      });
    }

    @JavascriptInterface public void save(String name, String mime, String base64) {
      byte[] b = Base64.decode(base64, Base64.DEFAULT);
      runOnUiThread(() -> {
        pendingSave = b;
        try {
          startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
              .setType(mime.split(";")[0]).putExtra(Intent.EXTRA_TITLE, name), REQ_SAVE);
        } catch (ActivityNotFoundException e) { Toast.makeText(MainActivity.this, "This phone has no place to save files.", Toast.LENGTH_LONG).show(); }
      });
    }

    @JavascriptInterface public void retry() { runOnUiThread(() -> { web.clearHistory(); web.loadUrl(retryUrl); }); }

    @JavascriptInterface public String ttsVoices() { return voicesJson; }

    @JavascriptInterface public void ttsSpeak(String id, String text, String voice, String lang, float rate) {
      runOnUiThread(() -> {
        if (tts == null) { tell(id, "error"); return; }
        try {
          if (!lang.isEmpty()) tts.setLanguage(Locale.forLanguageTag(lang));
          if (!voice.isEmpty()) for (Voice v : tts.getVoices()) if (v.getName().equals(voice)) tts.setVoice(v);
          tts.setSpeechRate(rate);
          if (tts.speak(text, TextToSpeech.QUEUE_ADD, null, id) != TextToSpeech.SUCCESS) tell(id, "error");
        } catch (Exception e) { tell(id, "error"); }
      });
    }

    @JavascriptInterface public void ttsStop() { runOnUiThread(() -> { if (tts != null) tts.stop(); }); }
  }

  private String asset(String name) {
    try (InputStream in = getAssets().open(name)) {
      ByteArrayOutputStream o = new ByteArrayOutputStream();
      byte[] b = new byte[8192];
      for (int n; (n = in.read(b)) > 0; ) o.write(b, 0, n);
      return o.toString("UTF-8");
    } catch (Exception e) { return ""; }
  }

  @Override public void onBackPressed() {
    if (web.canGoBack()) web.goBack(); else super.onBackPressed();
  }

  @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
  @Override protected void onPause() { super.onPause(); web.onPause(); CookieManager.getInstance().flush(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }

  @Override protected void onDestroy() {
    if (tts != null) { tts.stop(); tts.shutdown(); tts = null; }
    root.removeAllViews();
    web.destroy();
    super.onDestroy();
  }
}
