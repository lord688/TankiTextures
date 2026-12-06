// ==UserScript==
// @name         ап boxes
// @version      4.0.0
// @description  from github repo
// @author       WSK
// @icon         https://lh3.googleusercontent.com/xMe18jtsWMLrb9CT8eJrzkZOHoFIRqNndpW9ogczT7rU8tIBcrpzy-ExBxs-E5_SXHyeuhuhfDF4Qeii7ABLpB00iw
// @require      https://raw.githubusercontent.com/N3onTechF0X/Overrider/refs/heads/main/overrider.src.js
// @match        https://*.tankionline.com/*
// @grant        GM_xmlhttpRequest
// ==/UserScript==

const overrider = new ResourceOverrider();
overrider.addRule({ //ап Double Damage
    from: "577/106265/316/64/31656243504335/texture.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/double_damage/an/texture.webp",
}, {
    from: "577/106265/316/64/31656243504335/object.3ds",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/double_damage/an/object.3ds",
}, { //ап Double Speed
    from: "577/106265/316/60/31656243504355/texture.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/double_speed/an/texture.webp",
}, {
    from: "577/106265/316/60/31656243504355/object.3ds",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/double_speed/an/object.3ds",
}, { //ап Double Armour
    from: "577/106265/316/66/31656243504331/texture.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/double_armour/an/texture.webp",
}, {
    from: "577/106265/316/66/31656243504331/object.3ds",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/double_armour/an/object.3ds",
}, { //ап Repair Kit
    from: "577/106251/221/365/31656243504340/texture.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/repair_kit/an/texture.webp",
}, {
    from: "577/106251/221/365/31656243504340/object.3ds",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/repair_kit/an/object.3ds",
}, { //ап Nuker
    from: "577/106265/316/61/31656243504360/texture.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/nuke/an/texture.webp",
}, {
    from: "577/106265/316/61/31656243504360/object.3ds",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/nuke/an/object.3ds",
}, { //ап Newbie Crystal Box
    from: "577/106265/316/65/31656243504325/texture.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/crystal_newbie/an/texture.webp",
}, {
    from: "577/106265/316/65/31656243504325/object.3ds",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/crystal_newbie/an/object.3ds",
}, { //ап Goldbox
    from: "577/106265/316/62/31656243504345/texture.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/crystal_goldbox/an/texture.webp",
}, {
    from: "577/106265/316/62/31656243504345/object.3ds",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/crystal_goldbox/an/object.3ds",
}, { //ап Megagold
    from: "602/63652/40/74/31656243504347/texture.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/crystal_megagold/an/texture.webp",
}, {
    from: "602/63652/40/74/31656243504347/object.3ds",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/crystal_megagold/an/object.3ds",
}, { //ап Rubygold
    from: "622/134414/344/22/31656243504352/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/crystal_rubybox/an/lightmap.webp",
}, {
    from: "622/134414/344/22/31656243504352/object.3ds",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/bonuses/crystal_rubybox/an/object.3ds",
});
