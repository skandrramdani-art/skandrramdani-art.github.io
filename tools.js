// أدوات نص عربية — دوال نقية تعمل في المتصفح وNode للاختبار
(function (global) {
'use strict';
var DIACRITICS = /[\u064B-\u065F\u0670\u0640]/g;
function stripDiacritics(t){ return (t||'').replace(DIACRITICS,'');}
function countText(t){
t = t||'';
var words = t.trim()? t.trim().split(/\s+/).length: 0;
return { chars: t.length, charsNoSpaces: t.replace(/\s/g,'').length,
words: words, lines: t? t.split(/\n/).length: 0,
sentences: (t.match(/[.!؟?。]+/g)||[]).length,
readingMinutes: Math.max(0, Math.round(words/180*10)/10)};
}
function cleanText(t){
return (t||'').replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n')
.split('\n').map(function(l){return l.trim();}).join('\n').trim();
}
function dedupeLines(t){
var seen={}, out=[];
(t||'').split('\n').forEach(function(l){ var k=l.trim();
if(k &&!seen[k]){ seen[k]=1; out.push(l);}});
return out.join('\n');
}
function toArabicDigits(t){ return (t||'').replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d];});}
function toLatinDigits(t){ return (t||'').replace(/[٠-٩]/g,function(d){return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d));})
.replace(/[۰-۹]/g,function(d){return String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d));});}
function reverseText(t){ return Array.from(t||'').reverse().join('');}
function decorate(name){
var n=(name||'').trim(); if(!n) return [];
var spaced=n.split('').join('ـ');
return [
'✦ '+n+' ✦','꧁ '+n+' ꧂','༺ '+n+' ༻','★ '+n+' ★','♛ '+n+' ♛',
'『 '+n+' 』','','•°• '+n+' •°•','ـ• '+n+' •ـ',
'✿ '+n+' ✿','❀ '+n+' ❀','⚜ '+n+' ⚜','☾ '+n+' ☽','♡ '+n+' ♡',
'»» '+n+' ««','§ '+n+' §','✧'+spaced+'✧','꧁༺ '+n+' ༻꧂',
'👑 '+n,'🔥 '+n+' 🔥','✨ '+n+' ✨','🌙 '+n+' 🌙'
];
}
function slugify(t){ return stripDiacritics((t||'').toLowerCase().trim())
.replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-+|-+$/g,'');}
// --- Premium (500 Telegram Stars, one-time) ---
var PREMIUM_PRICE_STARS=500;
function decoratePremium(name){
var n=(name||'').trim(); if(!n) return [];
var spaced=n.split('').join(' ');
var kashida=n.split('').join('ـ');
return [
'꧁༺✦ '+n+' ✦༻꧂','♛༺ '+n+' ༻♛','👑✦ '+n+' ✦👑','⚜️ '+kashida+' ⚜️',
'༺♡ '+n+' ♡༻','✧･ﾟ: *✧･ﾟ:* '+n+' *:･ﾟ✧*:･ﾟ✧','【 '+n+' 】','◥ '+n+' ◤',
'✿༺ '+n+' ༻✿','🌙✦ '+n+' ✦🌙','🔥༺ '+n+' ༻🔥','💎 '+n+' 💎',
'★彡 '+n+' 彡★','꧁ '+spaced+' ꧂','༺ '+kashida+' ༻','✦ '+spaced+' ✦',
'♡ '+kashida+' ♡','👑 '+kashida+' 👑','✨༺ '+n+' ༻✨','⚡ '+n+' ⚡',
'🌹 '+n+' 🌹','🦁 '+n+' 🦁','🏆 '+n+' 🏆','✈️ '+n+' ✈️'
];
}
function bioLines(name,role){
var n=(name||'').trim(), r=(role||'').trim(); if(!n) return [];
return [
'✦ '+n+(r?' | '+r:'')+' ✦',
'👑 '+n+(r?' — '+r:''),
'🌙 '+n+(r?' • '+r:'')+' 🌙',
'✨ '+n+(r?'\n'+r:'')+' ✨'
];
}
function hashtagify(t){
return (t||'').split(/[\s,،]+/).map(function(w){return w.trim();}).filter(Boolean)
.map(function(w){return '#'+w.replace(/^#+/,'');}).join(' ');
}
var api={stripDiacritics:stripDiacritics,countText:countText,cleanText:cleanText,
dedupeLines:dedupeLines,toArabicDigits:toArabicDigits,toLatinDigits:toLatinDigits,
reverseText:reverseText,decorate:decorate,slugify:slugify,
PREMIUM_PRICE_STARS:PREMIUM_PRICE_STARS,decoratePremium:decoratePremium,
bioLines:bioLines,hashtagify:hashtagify};
if (typeof module!=='undefined' && module.exports) module.exports=api;
global.ArabicTools=api;
})(typeof window!=='undefined'?window:globalThis);
