# Android production upload signing

The CI release bundle is an unsigned validation artifact, not a Play-ready release. The owner must create or reuse the correct upload key. Never commit a keystore, passwords, or private keys to the public repository. If the app already exists in Play Console, confirm its registered upload certificate and version code before proceeding.

For a new app only, generate an upload key locally using JDK keytool (interactive passwords):

```sh
keytool -genkeypair -v -keystore wordspring-upload.jks -alias wordspring-upload -keyalg RSA -keysize 2048 -validity 10000
```

Keep encrypted backups outside the repository. For an unsigned AAB, sign locally using the owner-controlled key:

```sh
jarsigner -keystore wordspring-upload.jks -signedjar wordspring-release-signed.aab app-release.aab wordspring-upload
jarsigner -verify -verbose -certs wordspring-release-signed.aab
keytool -list -v -keystore wordspring-upload.jks -alias wordspring-upload
```

Compare the signing certificate fingerprint with the intended Play upload certificate. Use Play App Signing for distribution; upload signing and app signing keys are distinct. Validate the bundle, current target SDK requirements, version code, permissions, privacy disclosures and physical device tests before internal testing. No keys have been generated or registered by this change. Never send passwords in chat or logs.
