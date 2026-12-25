const fs=require("node:fs"),path=require("node:path");const base="android/app/src/main";const java=path.join(base,"java/com/wordspring/english/MainActivity.java");fs.writeFileSync(java,`package com.wordspring.english;
import android.os.Bundle;
import android.content.Intent;
import android.speech.RecognizerIntent;
import android.app.Activity;
import org.json.JSONObject;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import com.getcapacitor.BridgeActivity;
import java.util.Locale;
public class MainActivity extends BridgeActivity {
 private TextToSpeech tts; private volatile boolean ready=false; private volatile boolean failed=false;
 @Override public void onCreate(Bundle state){super.onCreate(state);tts=new TextToSpeech(this,status->{if(status==TextToSpeech.SUCCESS){int lang=tts.setLanguage(Locale.US);ready=lang>=0;failed=!ready;tts.setOnUtteranceProgressListener(new UtteranceProgressListener(){public void onStart(String id){} public void onDone(String id){audioEvent(id,"end");} public void onError(String id){audioEvent(id,"error");}else audioEvent(id,"error");});}else failed=true;});getBridge().getWebView().addJavascriptInterface(new AudioBridge(),"WordSpringNativeAudio");}
 private void audioEvent(String id,String type){runOnUiThread(()->getBridge().getWebView().evaluateJavascript("window.WordSpringAudioEvent && window.WordSpringAudioEvent("+JSONObject.quote(id)+","+JSONObject.quote(type)+")",null));}
 private void emit(String type,String value){getBridge().getWebView().evaluateJavascript("window.WordSpringRecognitionEvent && window.WordSpringRecognitionEvent("+JSONObject.quote(type)+","+JSONObject.quote(value)+")",null);}
 @Override protected void onActivityResult(int request,int result,Intent data){super.onActivityResult(request,result,data);if(request!=7301)return;if(result==Activity.RESULT_OK&&data!=null){java.util.ArrayList<String> results=data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);if(results!=null&&!results.isEmpty())emit("result",results.get(0));else emit("error","no-speech");}else emit("error","aborted");emit("end","");}
 public class AudioBridge {
 @JavascriptInterface public void recognize(String lang){runOnUiThread(()->{try{Intent i=new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL,RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);i.putExtra(RecognizerIntent.EXTRA_LANGUAGE,lang);startActivityForResult(i,7301);emit("start","");}catch(Exception e){emit("error","service-unavailable");emit("end","");}});}
 @JavascriptInterface public void stopRecognition(){runOnUiThread(()->{finishActivity(7301);});}
 @JavascriptInterface public String status(){return ready?"ready":failed?"unavailable":"loading";}
 @JavascriptInterface public void speak(String text,float rate,String locale,String id){runOnUiThread(()->{if(ready&&tts!=null){if(tts.setLanguage(Locale.forLanguageTag(locale))<0){if(locale.startsWith("tr")){audioEvent(id,"error");return;}tts.setLanguage(Locale.US);}tts.setSpeechRate(Math.max(.4f,Math.min(2f,rate)));if(tts.speak(text,TextToSpeech.QUEUE_FLUSH,null,id)==TextToSpeech.ERROR)audioEvent(id,"error");}});}
 @JavascriptInterface public void stop(){runOnUiThread(()->{if(tts!=null)tts.stop();});}
 }
 @Override public void onDestroy(){if(tts!=null){tts.stop();tts.shutdown();}super.onDestroy();}
}`);const manifest=path.join(base,"AndroidManifest.xml");let xml=fs.readFileSync(manifest,"utf8");if(!xml.includes("android.intent.action.TTS_SERVICE"))xml=xml.replace(/<application\b/,'<queries><intent><action android:name="android.intent.action.TTS_SERVICE" /></intent></queries>\n<application');fs.writeFileSync(manifest,xml);