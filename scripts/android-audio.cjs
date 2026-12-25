const fs=require("node:fs"),path=require("node:path");const base="android/app/src/main";const java=path.join(base,"java/com/wordspring/english/MainActivity.java");fs.writeFileSync(java,`package com.wordspring.english;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import com.getcapacitor.BridgeActivity;
import java.util.Locale;
public class MainActivity extends BridgeActivity {
 private TextToSpeech tts; private volatile boolean ready=false; private volatile boolean failed=false;
 @Override public void onCreate(Bundle state){super.onCreate(state);tts=new TextToSpeech(this,status->{if(status==TextToSpeech.SUCCESS){int lang=tts.setLanguage(Locale.US);ready=lang>=0;failed=!ready;}else failed=true;});getBridge().getWebView().addJavascriptInterface(new AudioBridge(),"WordSpringNativeAudio");}
 public class AudioBridge {
 @JavascriptInterface public String status(){return ready?"ready":failed?"unavailable":"loading";}
 @JavascriptInterface public void speak(String text,float rate){runOnUiThread(()->{if(ready&&tts!=null){tts.setSpeechRate(Math.max(.4f,Math.min(2f,rate)));tts.speak(text,TextToSpeech.QUEUE_FLUSH,null,"wordspring-"+System.nanoTime());}});}
 @JavascriptInterface public void stop(){runOnUiThread(()->{if(tts!=null)tts.stop();});}
 }
 @Override public void onDestroy(){if(tts!=null){tts.stop();tts.shutdown();}super.onDestroy();}
}`);const manifest=path.join(base,"AndroidManifest.xml");let xml=fs.readFileSync(manifest,"utf8");if(!xml.includes("android.intent.action.TTS_SERVICE"))xml=xml.replace(/<application\b/,'<queries><intent><action android:name="android.intent.action.TTS_SERVICE" /></intent></queries>\n<application');fs.writeFileSync(manifest,xml);