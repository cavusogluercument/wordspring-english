const fs=require("node:fs");
const path="android/app/build.gradle";
const name=process.env.WS_VERSION_NAME||"2.0.0";
const code=process.env.WS_VERSION_CODE||"20000";
if(!/^\d+\.\d+\.\d+$/.test(name)||!/^[1-9]\d*$/.test(code)||Number(code)>2100000000)throw new Error("Invalid Android version");
let src=fs.readFileSync(path,"utf8");
for(const [pattern,value] of [[/\bversionCode\s+\d+\b/g,"versionCode "+code],[/\bversionName\s+["'][^"']+["']/g,'versionName "'+name+'"']]){
 if([...src.matchAll(pattern)].length!==1)throw new Error("Expected exactly one version declaration: "+pattern);
 src=src.replace(pattern,value);
}
fs.writeFileSync(path,src);
console.log("Android versionName="+name+" versionCode="+code);
