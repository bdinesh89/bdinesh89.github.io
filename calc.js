// Offline approximate Tamil solar calendar (IST, Lahiri ayanamsa)
const R=Math.PI/180, norm=x=>((x%360)+360)%360;
const days=ms=>ms/864e5+2440587.5-2451545;
function sun(d){const g=norm(357.529+.98560028*d)*R;return norm(280.459+.98564736*d+1.915*Math.sin(g)+.02*Math.sin(2*g))}
const aya=d=>23.853+d*3.824e-5;
const sid=ms=>{const d=days(ms);return norm(sun(d)-aya(d))};
function moon(d){const L=218.316+13.176396*d,M=(134.963+13.064993*d)*R,D=(297.85+12.190749*d)*R,S=(357.529+.985600*d)*R,F=(93.272+13.22935*d)*R;
return norm(L+6.289*Math.sin(M)+1.274*Math.sin(2*D-M)+.658*Math.sin(2*D)+.214*Math.sin(2*M)-.186*Math.sin(S)-.114*Math.sin(2*F))}
const IST=(y,m,d,h)=>Date.UTC(y,m,d,h)-5.5*36e5;
const MONTHS="சித்திரை வைகாசி ஆனி ஆடி ஆவணி புரட்டாசி ஐப்பசி கார்த்திகை மார்கழி தை மாசி பங்குனி".split(" ");
const YEARS="பிரபவ விபவ சுக்ல பிரமோதூத பிரசோற்பத்தி ஆங்கீரச ஸ்ரீமுக பவ யுவ தாது ஈஸ்வர வெகுதானிய பிரமாதி விக்கிரம விஷு சித்திரபானு சுபானு தாரண பார்த்திப விய சர்வஜித் சர்வதாரி விரோதி விக்ருதி கர நந்தன விஜய ஜய மன்மத துன்முகி ஹேவிளம்பி விளம்பி விகாரி சார்வரி பிலவ சுபகிருது சோபகிருது குரோதி விசுவாவசு பராபவ பிலவங்க கீலக சௌமிய சாதாரண விரோதகிருது பரிதாபி பிரமாதீச ஆனந்த ராட்சச நள பிங்கள காளயுக்தி சித்தார்த்தி ரௌத்திரி துன்மதி துந்துபி ருத்ரோத்காரி ரக்தாட்சி குரோதன அட்சய".split(" ");
const STARS="அசுவினி பரணி கார்த்திகை ரோகிணி மிருகசீரிடம் திருவாதிரை புனர்பூசம் பூசம் ஆயில்யம் மகம் பூரம் உத்திரம் அஸ்தம் சித்திரை சுவாதி விசாகம் அனுஷம் கேட்டை மூலம் பூராடம் உத்திராடம் திருவோணம் அவிட்டம் சதயம் பூரட்டாதி உத்திரட்டாதி ரேவதி".split(" ");
const TITHI="பிரதமை துவிதியை திருதியை சதுர்த்தி பஞ்சமி சஷ்டி சப்தமி அஷ்டமி நவமி தசமி ஏகாதசி துவாதசி திரயோதசி சதுர்த்தசி".split(" ");
let AT=IST; // app can switch to city time
function tamil(y,m,d){
 const sign=k=>Math.floor(sid(AT(y,m,d-k,18))/30);
 const s=sign(0);let n=1;while(n<33&&sign(n)===s)n++;
 let ty=(m<3||(m===3&&s===11))?y-1:y;
 const t=days(AT(y,m,d,6)),ml=moon(t),ti=Math.floor(norm(ml-sun(t))/12);
 return{month:MONTHS[s],day:n,year:YEARS[((ty-1987)%60+60)%60],
  star:STARS[Math.floor(norm(ml-aya(t))/(360/27))],
  tithi:ti===14?"பௌர்ணமி":ti===29?"அமாவாசை":(ti<15?"வளர்பிறை ":"தேய்பிறை ")+TITHI[ti%15]};
}
if(typeof module!=="undefined")module.exports=tamil;
