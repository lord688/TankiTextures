// ==UserScript==
// @name         an emotes
// @version      an.an.an.an
// @description  Goods
// @author       wordskill, an num
// @icon         https://lh3.googleusercontent.com/xMe18jtsWMLrb9CT8eJrzkZOHoFIRqNndpW9ogczT7rU8tIBcrpzy-ExBxs-E5_SXHyeuhuhfDF4Qeii7ABLpB00iw
// @require      https://raw.githubusercontent.com/N3onTechF0X/Overrider/refs/heads/main/overrider.src.js
// @match        https://*.tankionline.com/*
// @grant        GM_xmlhttpRequest
// ==/UserScript==

const overrider = new ResourceOverrider();
overrider.addRule(
   //an emotes (only positive ones are replaced (+red, yellow, green)
   { //an yellow heart
    from: "636/103671/305/204/32053676500407/image.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/emotes/an/love/image.webp",
}, { //an madlad
    from: "636/62007/137/374/32053677210645/image.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/emotes/an/madlad/image.webp",
}, { //an happy
    from: "636/62007/254/51/32053677164066/image.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/emotes/an/happy/image.webp",
});
