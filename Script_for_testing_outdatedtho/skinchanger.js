// ==UserScript==
// @name         Tanki X turrets, ап boxes
// @version      4.0.0
// @description  from github repo
// @author       N3onTechF0X
// @icon         https://lh3.googleusercontent.com/xMe18jtsWMLrb9CT8eJrzkZOHoFIRqNndpW9ogczT7rU8tIBcrpzy-ExBxs-E5_SXHyeuhuhfDF4Qeii7ABLpB00iw
// @require      https://raw.githubusercontent.com/N3onTechF0X/Overrider/refs/heads/main/overrider.src.js
// @match        https://*.tankionline.com/*
// @grant        GM_xmlhttpRequest
// ==/UserScript==

const overrider = new ResourceOverrider();
overrider.addRule({ //Smoky SD
    from: "566/114246/64/4/31656243507152/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/smoky/XTX/lightmap.webp",
}, {
    from: "566/114246/64/4/31656243507152/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/smoky/XTX/object.a3d",
}, { //Firebird SD
    from: "573/113511/153/137/31656243506040/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/firebird/DN/lightmap.webp",
}, {
    from: "573/113511/153/137/31656243506040/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/firebird/DN/object.a3d",
}, { //Freeze SD
    from: "575/153310/123/250/31656243506073/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/freeze/ICY/lightmap.webp",
}, {
    from: "575/153310/123/250/31656243506073/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/freeze/ICY/object.a3d",
},/*{ //Isida SD
    from: "605/12650/334/263/31656243506410/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/isida/bumblebee-83/lightmap.webp",
}, {
    from: "605/12650/334/263/31656243506410/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/isida/bumblebee-83/object.a3d",
}, { //Tesla SD
    from: "567/20040/100/57/31656243507255/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/tesla/default/lightmap.webp",
}, {
    from: "567/20040/100/57/31656243507255/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/tesla/default/object.a3d",
},*/{ //Hammer SD
    from: "611/147301/37/333/31656243506307/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/hammer/XS/lightmap.webp",
}, {
    from: "611/147301/37/333/31656243506307/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/hammer/XS/object.a3d",
}, { //Twins SD
    from: "575/4122/336/247/31656243507444/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/twins/SP2/lightmap.webp",
}, {
    from: "575/4122/336/247/31656243507444/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/twins/SP2/object.a3d",
}, { //Ricochet SD
    from: "603/121326/210/264/31656243506666/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/ricochet/XS/lightmap.webp",
}, {
    from: "603/121326/210/264/31656243506666/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/ricochet/XS/object.a3d",
}, { //Vulcan SD
    from: "622/107753/242/303/31656243506460/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/vulcan/XS/lightmap.webp",
}, {
    from: "622/107753/242/303/31656243506460/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/vulcan/XS/object.a3d",
},/*{ //Striker SD
    from: "626/176167/41/146/31656243506763/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/striker/default/lightmap.webp",
}, {
    from: "626/176167/41/146/31656243506763/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/striker/default/object.a3d",
},*/ { //Thunder SD
    from: "601/105644/16/124/31656243507323/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/thunder/DN/lightmap.webp",
}, {
    from: "601/105644/16/124/31656243507323/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/thunder/DN/object.a3d",
},/*{ //Tsunami SD
    from: "633/52060/272/135/31611334125505/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/tsunami/default/lightmap.webp",
}, {
    from: "633/52060/272/135/31611334125505/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/tsunami/default/object.a3d",
}, { //Scorpion SD
    from: "600/40107/4/364/31656243507022/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/scorpion/default/lightmap.webp",
}, {
    from: "600/40107/4/364/31656243507022/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/scorpion/default/object.a3d",
}, { //Magnum SD
    from: "632/22546/164/130/31656243506526/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/magnum/default/lightmap.webp",
}, {
    from: "632/22546/164/130/31656243506526/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/magnum/default/object.a3d",
},*/{ //Railgun SD
    from: "567/105205/202/122/31656243506574/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/railgun/X/lightmap.webp",
}, {
    from: "567/105205/202/122/31656243506574/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/railgun/X/object.a3d",
}, { //Gauss SD
    from: "611/61722/256/76/31656243506250/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/gauss/default/lightmap.webp",
}, {
    from: "611/61722/256/76/31656243506250/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/gauss/default/object.a3d",
}, { //Shaft SD
    from: "622/21305/321/374/31656243507077/lightmap.webp",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/shaft/XS/lightmap.webp",
}, {
    from: "622/21305/321/374/31656243507077/object.a3d",
    to: "https://raw.githubusercontent.com/lord688/TankiTextures/refs/heads/main/turrets/shaft/XS/object.a3d",
}, { //ап Double Damage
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
});
