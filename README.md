An offline Tamil calendar web app, ready to package for Android.

Features

• Tamil year, month and date
• Month view
• Tithi and nakshatra
• Rahu kalam and yamagandam

Files

File 	Purpose
index.html 	App screen
calc.js 	Calendar calculations
manifest.json 	App name and icons
sw.js 	Offline support
icon-192.png, icon-512.png 	App icons
privacy.html 	Privacy policy

Publish

1. Host these files with GitHub Pages, and add an empty .nojekyll file.
2. Package for Android at pwabuilder.com.
3. Add .well-known/assetlinks.json.
4. Upload the .aab file to Google Play Console.

After changing app files, change tc-v1 in sw.js (for example to tc-v2) so installed apps fetch the update on a later launch.

Accuracy

Calculations are approximate and use IST. Tithi and nakshatra are taken at 6 AM. Rahu kalam and yamagandam assume a 6 AM to 6 PM day. Check a panchangam before fixing auspicious events.

Contact

dineshonliest@gmail.com
