(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const _={Air:0,Asphalt:1,CrosswalkWhite:2,SidewalkTile:3,Concrete:4,DarkSteel:5,GlassTower:6,WarmWindow:7,TowerRed:8,TowerWhite:9,NeonPink:10,NeonCyan:11,NeonGold:12,LanternRed:13,ToriiVermilion:14,RoofTile:15,Wood:16,Grass:17,SakuraLeaves:18,Water:19,TrackRail:20,SignalGreen:21,CoolWindow:22,NeonEmerald:23,TactileYellow:24,SakuraLight:25,ShojiWall:26,PlasterWhite:27,BambooGreen:28,TatamiGold:29,OnsenTeal:30,ZenGravel:31,BannerCrimson:32},_e={[_.Air]:{name:"Air",labelZh:"空气",swatchColor:"#11192b",solid:!1,transparent:!0,emissive:!1},[_.Asphalt]:{name:"Asphalt",labelZh:"柏油",swatchColor:"#34394b",solid:!0,transparent:!1,emissive:!1},[_.CrosswalkWhite]:{name:"Crosswalk White",labelZh:"斑马线",swatchColor:"#e3dfd4",solid:!0,transparent:!1,emissive:!1},[_.SidewalkTile]:{name:"Sidewalk Tile",labelZh:"步道砖",swatchColor:"#777685",solid:!0,transparent:!1,emissive:!1},[_.Concrete]:{name:"Concrete",labelZh:"混凝土",swatchColor:"#727d91",solid:!0,transparent:!1,emissive:!1},[_.DarkSteel]:{name:"Dark Steel",labelZh:"深色钢",swatchColor:"#303b50",solid:!0,transparent:!1,emissive:!1},[_.GlassTower]:{name:"Glass Tower",labelZh:"幕墙玻璃",swatchColor:"#529aba",solid:!0,transparent:!0,emissive:!1},[_.WarmWindow]:{name:"Warm Window",labelZh:"暖光窗",swatchColor:"#ffca80",solid:!0,transparent:!1,emissive:!0},[_.TowerRed]:{name:"Tower Red",labelZh:"东京塔红",swatchColor:"#ea5048",solid:!0,transparent:!1,emissive:!1},[_.TowerWhite]:{name:"Tower White",labelZh:"东京塔白",swatchColor:"#e6e5e9",solid:!0,transparent:!1,emissive:!1},[_.NeonPink]:{name:"Neon Pink",labelZh:"霓虹粉",swatchColor:"#ff53ac",solid:!0,transparent:!1,emissive:!0},[_.NeonCyan]:{name:"Neon Cyan",labelZh:"霓虹青",swatchColor:"#50e9f4",solid:!0,transparent:!1,emissive:!0},[_.NeonGold]:{name:"Neon Gold",labelZh:"霓虹金",swatchColor:"#ffc153",solid:!0,transparent:!1,emissive:!0},[_.LanternRed]:{name:"Lantern Red",labelZh:"赤提灯",swatchColor:"#ff6340",solid:!0,transparent:!1,emissive:!0},[_.ToriiVermilion]:{name:"Torii Vermilion",labelZh:"鸟居朱",swatchColor:"#cf3b2d",solid:!0,transparent:!1,emissive:!1},[_.RoofTile]:{name:"Roof Tile",labelZh:"瓦片",swatchColor:"#41445d",solid:!0,transparent:!1,emissive:!1},[_.Wood]:{name:"Wood",labelZh:"和木",swatchColor:"#9a654c",solid:!0,transparent:!1,emissive:!1},[_.Grass]:{name:"Grass",labelZh:"青草",swatchColor:"#49866a",solid:!0,transparent:!1,emissive:!1},[_.SakuraLeaves]:{name:"Sakura Leaves",labelZh:"樱花枝叶",swatchColor:"#ed86af",solid:!0,transparent:!1,emissive:!1},[_.Water]:{name:"Water",labelZh:"运河水",swatchColor:"#326f9c",solid:!1,transparent:!0,emissive:!1},[_.TrackRail]:{name:"Track Rail",labelZh:"钢轨",swatchColor:"#8a9dae",solid:!0,transparent:!1,emissive:!1},[_.SignalGreen]:{name:"Signal Green",labelZh:"信号绿",swatchColor:"#5bfdad",solid:!0,transparent:!1,emissive:!0},[_.CoolWindow]:{name:"Cool Window",labelZh:"冷光窗",swatchColor:"#9ce5f7",solid:!0,transparent:!1,emissive:!0},[_.NeonEmerald]:{name:"Neon Emerald",labelZh:"翡翠霓虹",swatchColor:"#53ff97",solid:!0,transparent:!1,emissive:!0},[_.TactileYellow]:{name:"Tactile Yellow",labelZh:"黄色盲道砖",swatchColor:"#e4b93a",solid:!0,transparent:!1,emissive:!1},[_.SakuraLight]:{name:"Sakura Light",labelZh:"浅粉樱花",swatchColor:"#f5bed6",solid:!0,transparent:!1,emissive:!1},[_.ShojiWall]:{name:"Shoji Wall",labelZh:"障子纸窗",swatchColor:"#f2bf7c",solid:!0,transparent:!1,emissive:!0},[_.PlasterWhite]:{name:"Shikkui Plaster",labelZh:"白漆灰墙",swatchColor:"#eee5d3",solid:!0,transparent:!1,emissive:!1},[_.BambooGreen]:{name:"Green Bamboo",labelZh:"翠竹",swatchColor:"#719c55",solid:!0,transparent:!1,emissive:!1},[_.TatamiGold]:{name:"Tatami Gold",labelZh:"榻榻米",swatchColor:"#c9a769",solid:!0,transparent:!1,emissive:!1},[_.OnsenTeal]:{name:"Onsen Water",labelZh:"温泉碧水",swatchColor:"#70bdad",solid:!1,transparent:!0,emissive:!1},[_.ZenGravel]:{name:"Zen Gravel",labelZh:"枯山水白砂",swatchColor:"#d9d2c1",solid:!0,transparent:!1,emissive:!1},[_.BannerCrimson]:{name:"Matsuri Noren",labelZh:"祭典赤布",swatchColor:"#a32e40",solid:!0,transparent:!1,emissive:!1}},ca=Object.keys(_e).length,mc=[_.TowerRed,_.TowerWhite,_.NeonPink,_.NeonCyan,_.NeonEmerald,_.LanternRed,_.ToriiVermilion,_.ShojiWall,_.BannerCrimson];function fh(n){return typeof n=="number"&&Number.isInteger(n)&&n>=0&&n<ca}const _u={timeOfDay:"night",weather:"sakura"};function Od(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)}function kd(n){return n==="night"||n==="dusk"||n==="day"}function Bd(n){return n==="sakura"||n==="rain"||n==="clear"}const xa=3,zd=65535;function Gd(n){const t=[];for(let e=0;e<n.length;){const i=n[e];let s=1;for(;s<zd&&e+s<n.length&&n[e+s]===i;)s++;t.push(s&255,s>>>8,i),e+=s}return Uint8Array.from(t)}function Hd(n,t){if(n.length%xa!==0)throw new Error("Incomplete RLE record");if(!Number.isSafeInteger(t)||t<0)throw new RangeError("Invalid RLE output length");let e=0;for(let o=0;o<n.length;o+=xa){const r=n[o]|n[o+1]<<8;if(r===0)throw new Error("Zero-length RLE run");if(e+=r,e>t)throw new RangeError("RLE output exceeds the expected size")}if(e!==t)throw new RangeError("RLE output length mismatch");const i=new Uint8Array(e);let s=0;for(let o=0;o<n.length;o+=xa){const r=n[o]|n[o+1]<<8;i.fill(n[o+2],s,s+r),s+=r}return i}const Rt=288,Ee=80,zt=288,Ho=Rt*Ee*zt,wn=16,Ni=Rt/wn,gc=zt/wn,Or=Ni*gc,lt={min:134,max:153,center:144,nearCrosswalk:131,farCrosswalk:156,nearStop:129,farStop:158,signalY:6},uh=[lt.min+3.5,lt.min+7.5],dh=[lt.max-6.5,lt.max-2.5],Ko=[{axis:"x",direction:1,stop:lt.nearStop,centers:uh},{axis:"x",direction:-1,stop:lt.farStop,centers:dh},{axis:"z",direction:1,stop:lt.nearStop,centers:dh},{axis:"z",direction:-1,stop:lt.farStop,centers:uh}],Yt={x:62,z:72,mainDeckY:34,topDeckY:54,top:74,minX:29,maxX:89,minZ:39,maxZ:106},je={hachiko:{x:123,z:164},media:{x:157,z:110,width:16,depth:16,roofY:42}},Ie={minX:178,maxX:246,minZ:36,maxZ:122,axisX:212,gateZ:115,gateEaveY:13,pagodaZ:57,tiers:[{y:5,radius:10,eave:11,rise:4},{y:13,radius:8,eave:19,rise:4},{y:21,radius:7,eave:27,rise:4},{y:29,radius:6,eave:35,rise:3},{y:37,radius:4,eave:42,rise:3}],finialTop:49},Le={minX:158,maxX:194,minZ:168,maxZ:236,x:176,z:202,stageY:6,stallX:[161,185],stallZ:[175,186,213,224]},Pe={minX:12,maxX:84,minZ:204,maxZ:276,entrance:{x:38,z:260,eave:8},pool:{x:65,z:231,rx:10,rz:8,waterY:1},garden:{minX:55,maxX:78,minZ:251,maxZ:269},bamboo:{minX:17,maxX:45,minZ:209,maxZ:222}},gi={minX:14,maxX:87,minZ:158,maxZ:198,brookZ:177,walkZ:181},ae={minX:99,maxX:122,minZ:179,maxZ:195,z:187},Ut={minX:88,maxX:130,minZ:204,maxZ:278,x:107,z:257,frontZ:253,gates:[211,217,223,229,235,241,247],lanterns:[214,220,226,232,238,244],pond:{x:123,z:263}},ye={minX:198,maxX:248,minZ:202,maxZ:276,x:225,z:239,tiers:[{y:11,radius:10,eave:18,rise:5},{y:21,radius:8,eave:27,rise:4},{y:30,radius:6,eave:35,rise:4}]};({...ae,minX:ae.minX-2,maxX:ae.maxX+2});const Ue={minZ:8,maxZ:22,deckY:13,railY:14,tracks:[{z:11.5,rails:[10,12]},{z:19.5,rails:[18,20]}],station:{minX:124,maxX:164,minZ:14,maxZ:16,canopyY:20},piers:[2,20,39,58,77,96,115,131,156,176,195,214,233,250,281,286]},Ct={minX:256,maxX:278,waterY:0,bankX:255,promenadeX:252,bridge:{minZ:lt.min,maxZ:lt.max,firstRiseX:249,secondRiseX:252,archStartX:254,deckY:3},taikobashi:{minX:249,maxX:284,minZ:196,maxZ:206,centerZ:201},streamerPosts:[173,183,215,225]},Yn={x:130.5,y:2,z:156.5,yaw:Math.atan2(-13.5,12.5)},jn={x:283,z:78,hubY:22,radius:13,minX:280,maxX:286,minZ:63,maxZ:93},Gn={minX:34,maxX:54,minZ:115,maxZ:129,domeX:[39,49],domeZ:121,top:16},dl=[{axis:"z",minX:23,maxX:27,minZ:25,maxZ:133},{axis:"x",minX:0,maxX:91,minZ:107,maxZ:111},{axis:"z",minX:243,maxX:247,minZ:25,maxZ:130},{axis:"z",minX:89,maxX:93,minZ:155,maxZ:203},{axis:"x",minX:0,maxX:133,minZ:199,maxZ:203},{axis:"x",minX:195,maxX:246,minZ:195,maxZ:199},{axis:"x",minX:154,maxX:197,minZ:238,maxZ:242},{axis:"z",minX:193,maxX:197,minZ:237,maxZ:287}],_c=[[94,6,211],[95,8,224],[95,7,241],[95,8,254],[96,7,269],[106,7,273],[122,6,210],[123,7,223],[124,7,236],[123,8,272],...[33,64,94,117,169,232,269].map(n=>[Ct.promenadeX,6+n%2,n])],vc=[[ae.minX+7,ae.z-2,1],[ae.minX+15,ae.z+3,-1],[ae.maxX,ae.z-2,1]];function fs(n,t,e){return Number.isInteger(n)&&n>=0&&n<Rt&&Number.isInteger(t)&&t>=0&&t<Ee&&Number.isInteger(e)&&e>=0&&e<zt}function Se(n,t,e){return n+Rt*(e+zt*t)}function Ye(n,t,e,i){return t<0||t>=Rt||e<0||e>=Ee||i<0||i>=zt?_.Air:n[Se(t,e,i)]??_.Air}function Rn(n,t){const{bridge:e}=Ct;return t<e.minZ||t>=e.maxZ+1||n<e.firstRiseX||n>=Ct.maxX+6?1:n<e.secondRiseX||n>=Ct.maxX+3?2:e.deckY}function kn(n,t,e){let i=Math.imul(n+1,73856093)^Math.imul(t+1,19349663)^Math.imul(e+1,83492791);return i=Math.imul(i^i>>>16,2246822519),(i^i>>>13)>>>0}function U(n,t,e,i,s,o,r,l){for(let a=e;a<=o;a++)for(let c=i;c<=r;c++)for(let f=t;f<=s;f++)n(f,a,c,l)}function Wd(n,t,e,i){const{min:s,max:o,center:r,nearCrosswalk:l,farCrosswalk:a,nearStop:c,farStop:f}=lt;if(e&&i){const p=n+t,x=n-t,M=Math.abs(x)<=2&&(p-2*s)%8<4,y=Math.abs(p-s-o)<=2&&(x+o-s)%8<4;return M||y?_.CrosswalkWhite:_.Asphalt}const h=e?t:n,u=e?n:t,g=(Math.abs(h-l)<=1||Math.abs(h-a)<=1)&&(u-s)%4<2,m=e?u>=r:u<r,v=h===(m?c:f),d=u===r-1&&h%10<4||(u===s+5||u===o-5)&&h%12<3;return g||v||d?_.CrosswalkWhite:_.Asphalt}function Vd(n){const{min:t,max:e,nearCrosswalk:i,farCrosswalk:s}=lt;U(n,0,0,0,Ct.bankX,0,zt-1,_.DarkSteel),U(n,Ct.maxX+1,0,0,Rt-1,0,zt-1,_.Concrete),U(n,Ct.minX,Ct.waterY,0,Ct.maxX,Ct.waterY,zt-1,_.Water);for(let o=0;o<zt;o++)for(let r=0;r<Rt;r++){const l=r>=t&&r<=e,a=o>=t&&o<=e,c=r>=Ct.minX&&r<=Ct.maxX;if(c&&!a)continue;let f=r===Ct.bankX||r>Ct.maxX?_.Concrete:_.SidewalkTile;const h=Rn(r,o);if(l||a)f=a&&r>=Ct.bridge.firstRiseX&&(o<=t+1||o>=e-1)?_.SidewalkTile:Wd(r,o,l,a),c||U(n,r,1,o,r,h-1,o,_.Concrete);else{const u=Math.abs(r-i)<=1||Math.abs(r-s)<=1,g=Math.abs(o-i)<=1||Math.abs(o-s)<=1;(r===t-2||r===e+2||o===t-2||o===e+2||u&&(o===t-1||o===e+1)||g&&(r===t-1||r===e+1))&&(f=_.TactileYellow)}n(r,h,o,f)}}function Xd(n){for(const{axis:e,stop:i,centers:s}of Ko){const o=(r,l,a)=>{e==="x"?n(i,l,r,a):n(r,l,i,a)};for(let r=lt.min-2;r<=lt.max+2;r++)o(r,lt.signalY+1,_.DarkSteel);for(const r of[lt.min-2,lt.max+2]){o(r,2,_.Concrete);for(let l=3;l<=lt.signalY;l++)o(r,l,_.DarkSteel)}for(const r of s)o(Math.floor(r),lt.signalY,_.DarkSteel)}const t=[];for(const e of[31,60,91,115,170,198,229,261])t.push([lt.min-1,e,1,0],[lt.max+1,e,-1,0]),e<Ct.bridge.firstRiseX&&t.push([e,lt.min-1,0,1],[e,lt.max+1,0,-1]);for(const[e,i,s,o]of t)n(e,2,i,_.Concrete),U(n,e,3,i,e,6,i,_.DarkSteel),n(e+s,6,i+o,_.DarkSteel),n(e+2*s,6,i+2*o,_.NeonGold)}function Zd(n){const{x:t,z:e}=Yt;U(n,t-15,1,e-15,t+15,1,e+15,_.Concrete),U(n,t-11,2,e-10,t+11,2,e+10,_.Concrete);for(let i=3;i<=8;i++)for(let s=-10;s<=10;s++)for(let o=-11;o<=11;o++){const r=Math.abs(o)===11;if(!r&&Math.abs(s)!==10||s===10&&Math.abs(o)<=2&&i<=5)continue;const l=r?s+10:o+11,a=i===6||l%4===0?_.TowerWhite:i<6?_.ShojiWall:l%3===0?_.CoolWindow:_.GlassTower;n(t+o,i,e+s,a)}U(n,t-12,9,e-11,t+12,9,e+11,_.DarkSteel);for(const i of[-1,1])U(n,t-11,10,e+i*10,t+11,10,e+i*10,_.TowerWhite),U(n,t+i*11,10,e-10,t+i*11,10,e+10,_.TowerWhite);U(n,t-5,2,e+10,t+5,2,e+12,_.SidewalkTile),U(n,t-5,6,e+10,t+5,6,e+12,_.TowerRed),U(n,t-3,6,e+13,t+3,6,e+13,_.NeonGold);for(const i of[-1,1])for(const s of[-1,1]){const o=t+13*i,r=e+13*s;U(n,o-1,2,r-1,o+1,2,r+1,_.DarkSteel)}}function ph(n,t,e,i){const{x:s,z:o}=Yt,r=t+i*3+ +(i===1);for(let l=-e;l<=e;l++)for(let a=-e;a<=e;a++){if(Math.abs(a)===e&&Math.abs(l)===e)continue;const c=Math.max(Math.abs(a),Math.abs(l))===e,f=Math.abs(a)===e?l:a;n(s+a,t,o+l,_.TowerWhite),n(s+a,r,o+l,_.TowerRed);for(let h=t+1;h<r;h++)i===2&&h===t+3?n(s+a,h,o+l,_.DarkSteel):c&&n(s+a,h,o+l,Math.abs(f)%4===2?_.DarkSteel:h>=t+4?_.CoolWindow:_.WarmWindow)}U(n,s-1,t+1,o-1,s+1,r,o+1,_.DarkSteel)}function Yd(n){const{x:t,z:e,mainDeckY:i,topDeckY:s,top:o}=Yt,r=c=>Math.max(1,Math.round(1+12*(1-(c-3)/57)**1.52)),l=c=>Math.floor((c-3)/7)%2===0?_.TowerRed:_.TowerWhite,a=c=>Math.round(r(c)*(1-((c-9)/14)**1.65));Zd(n);for(let c=3;c<=60;c++){const f=r(c),h=r(Math.max(3,c-1)),u=l(c);for(const g of[-1,1]){for(const p of[-1,1]){const x=t+g*f,M=t+g*h,y=e+p*f,S=e+p*h;U(n,Math.min(x,M),c,Math.min(y,S),Math.max(x,M),c,Math.max(y,S),u),c<18&&n(t+g*(f-1),c,y,u)}if(c<9)continue;const m=(c-23)%7;if(c>=23&&m===0){U(n,t-f,c,e+g*f,t+f,c,e+g*f,u),U(n,t+g*f,c,e-f,t+g*f,c,e+f,u);continue}const v=c<23?a(c):Math.round(f*(1-2*m/7)),d=c<23?a(Math.max(9,c-1)):Math.round(h*(1-2*(m-1)/7));for(const p of[-1,1]){const x=Math.min(v*p,d*p),M=Math.max(v*p,d*p);U(n,t+x,c,e+g*f,t+M,c,e+g*f,u),U(n,t+g*f,c,e+x,t+g*f,c,e+M,u)}}}ph(n,i,8,2),ph(n,s,4,1);for(let c=59;c<=o;c++)n(t,c,e,Math.floor((c-59)/3)%2===0?_.TowerRed:_.TowerWhite);for(const c of[59,60,63,67])for(const f of[-1,1])n(t+f,c,e,_.TowerWhite),n(t,c,e+f,_.TowerWhite);n(t,o,e,_.TowerRed)}function qd(n){const{x:t,z:e}=je.hachiko;U(n,t-8,1,e-4,t+4,1,e+7,_.SidewalkTile),U(n,t-4,2,e-3,t+3,2,e+3,_.Concrete),U(n,t-3,3,e-2,t+2,3,e+2,_.DarkSteel),n(t+3,3,e,_.TrackRail),U(n,t-2,4,e-1,t+1,5,e+1,_.Wood),U(n,t,4,e-1,t+2,6,e+1,_.Wood),U(n,t+2,4,e,t+2,6,e,_.TowerWhite),U(n,t+1,7,e-1,t+2,8,e+1,_.Wood),n(t+3,7,e,_.TowerWhite),n(t+4,7,e,_.DarkSteel);for(const i of[-1,1])n(t+1,9,e+i,_.ToriiVermilion),n(t+2,8,e+i,_.DarkSteel),n(t+2,4,e+i,_.Wood);U(n,t-3,4,e+1,t-3,6,e+1,_.Wood),n(t-2,6,e+1,_.ToriiVermilion);for(const i of[t-7,t+2])U(n,i,2,e+6,i+2,2,e+6,_.Wood),n(i,2,e+7,_.DarkSteel),n(i+2,2,e+7,_.DarkSteel)}function jd(n){const{x:t,z:e,width:i,depth:s,roofY:o}=je.media,r=t+i-1,l=e+s-1;for(let a=2;a<=o;a++){const c=a>=31?2:a>=24?1:0,f=4-c,h=(g,m)=>{const v=Math.max(t+c+f-g,g-(r-c-f),0),d=Math.max(e+c+f-m,m-(l-c-f),0);return v*v+d*d<=f*f},u=a===2||a===23||a===30||a===o;for(let g=e+c;g<=l-c;g++)for(let m=t+c;m<=r-c;m++){if(!h(m,g))continue;if(u){n(m,a,g,_.DarkSteel);continue}const v=!h(m,g+1),d=!h(m-1,g),p=!h(m,g-1),x=!h(m+1,g);if(!v&&!d&&!p&&!x)continue;const M=v||p?m-t:g-e,y=M%4===0||a%5===3?_.DarkSteel:(a+M)%5<2?_.CoolWindow:_.GlassTower;if(n(m,a,g,y),v&&a>=9&&a<=21){const S=a===9||a===21||M===0||M===i-1,T=a>=17?_.NeonPink:M<5?_.NeonGold:M<10?_.NeonCyan:_.NeonEmerald;n(m,a,g+1,S?_.DarkSteel:T)}if(d&&g>=e+3&&g<=l-2&&a>=7&&a<=19){const S=a===7||a===19||g===e+3||g===l-2;n(m-1,a,g,S?_.DarkSteel:a<12?_.NeonPink:_.NeonCyan)}}}U(n,t+5,o+1,e+5,t+10,o+2,e+9,_.DarkSteel),U(n,t+5,o+2,e+9,t+10,o+2,e+9,_.NeonEmerald),n(t+8,o+3,e+7,_.LanternRed)}const Kd=[...[28,43,58,73,88].flatMap(n=>[[95,n,13,11],[114,n+3,14,11]]),...[28,66].map(n=>[158,n,15,15]),[158,157,10,8],[171,157,10,8],[184,157,11,8],...[199,211,223].map(n=>[n,157,10,12]),...[28,43,58,73].map(n=>[2,n,9,12]),...[28,43,58].map(n=>[12,n,9,12])],Cn=[_.NeonCyan,_.NeonPink,_.NeonGold,_.NeonEmerald],mh=["tank","hvac","helipad","hvac"],ha=Kd.map(([n,t,e,i],s)=>[n,t,e,i,s===0?20:s===1?58:23+s*13%35,Cn[s%Cn.length],t===157?"north":n===158?"west":"east",mh[s%mh.length]]);function $d(n,t){const[e,i,s,o,r,l,a,c]=t,f=e+s-1,h=i+o-1,u=r+1,g=Math.floor(r*.7),m=s>=7&&o>=7,v=Number(m);for(let b=2;b<=u;b++){const E=m&&b>g?1:0,C=b===2||b===u||m&&b===g,L=Math.floor((b-3)/4);for(let D=i+E;D<=h-E;D++)for(let N=e+E;N<=f-E;N++){const B=N===e+E||N===f-E,O=D===i+E||D===h-E;if(C)n(N,b,D,b===u?_.DarkSteel:_.Concrete);else if(B||O){const V=B?D-i-E:N-e-E,G=kn(B?N:Math.floor(N/2),L,O?D:Math.floor(D/2))%11,K=B&&O||(b-3)%4===3?_.Concrete:V%4===0?_.DarkSteel:b<=4?_.ShojiWall:G<7?L%2===0?_.WarmWindow:_.CoolWindow:_.GlassTower;n(N,b,D,K)}}}const d=e+v,p=f-v,x=i+v,M=h-v;for(const b of[x,M])U(n,d,u+1,b,p,u+1,b,_.Concrete);for(const b of[d,p])U(n,b,u+1,x,b,u+1,M,_.Concrete);if(c==="helipad"){const b=Math.floor((e+f)/2),E=Math.floor((i+h)/2);for(const C of[b-2,b+2])U(n,C,u,E-2,C,u,E+2,_.CrosswalkWhite);U(n,b-2,u,E,b+2,u,E,_.CrosswalkWhite);for(const C of[d,p])for(const L of[x,M])n(C,u+2,L,_.NeonCyan)}else if(c==="tank")U(n,d+1,u+1,x+1,d+3,u+1,x+2,_.DarkSteel),U(n,d+1,u+2,x+1,d+3,u+3,x+2,_.Concrete),U(n,d+1,u+4,x+1,d+3,u+4,x+2,_.TrackRail);else for(const b of[x+1,x+3])U(n,d+1,u+1,b,d+2,u+1,b,_.DarkSteel),U(n,d+1,u+2,b,d+2,u+2,b,_.TrackRail);U(n,p-1,u+1,M-1,p-1,u+3,M-1,_.DarkSteel),n(p-1,u+4,M-1,_.LanternRed);const y=a==="east"||a==="west",S=y?a==="east"?f:e:e+2,T=y?h-2:a==="south"?h:i,w=Math.floor(r/2),A=Math.min(g-1,w+6);for(let b=w;b<=A;b++)n(S,b,T,b===w||b===A?_.DarkSteel:l),b%2===0&&n(S+ +!y,b,T+Number(y),l)}function Ti(n,t,e,i,s,o,r,l=!1){const a=l?2:1,c=e-a,f=s+a,h=Math.floor((f-c)/2),u=g=>Math.round(r*(g/h)**1.6);for(let g=c;g<=f;g++){const m=Math.min(g-c,f-g),v=u(m),d=t-a+Math.floor(v/2),p=i+a-Math.floor(v/2),x=o+v;U(n,d,o+u(Math.max(0,m-1)),g,p,x,g,_.RoofTile),v>0&&g>=e&&g<=s&&(U(n,t,o,g,t,x-1,g,_.Wood),U(n,i,o,g,i,x-1,g,_.Wood)),l&&m<=1&&(n(d,x+1,g,_.RoofTile),n(p,x+1,g,_.RoofTile)),l&&m===h&&(U(n,d,x+1,g,p,x+1,g,_.NeonGold),n(d,x+2,g,_.NeonGold),n(p,x+2,g,_.NeonGold))}}function gh(n,t,e,i,s,o){const r=t+5,l=e+4,a=i===1?l:e,c=5+2*s;U(n,t,2,e,r,2,l,_.SidewalkTile);for(let f=3;f<c;f++)for(let h=e;h<=l;h++)for(let u=t;u<=r;u++){const g=u===t||u===r;if(!g&&!(h===e||h===l)||h===a&&u>=t+2&&u<=t+3&&f<=4)continue;const d=!g&&f%3!==2;n(u,f,h,d?_.ShojiWall:_.Wood)}Ti(n,t,e,r,l,c,2),U(n,t,6,a+i,r,6,a+i,_.RoofTile);for(const f of[t,r])n(f,5,a+i,_.LanternRed);U(n,t+2,7,a+i,t+3,7,a+i,o)}function Jd(n){const{minX:t,maxX:e,z:i}=ae;U(n,t-1,1,i-1,e+2,1,i+2,_.Concrete);for(const[s,o]of[_.NeonGold,_.NeonPink,_.NeonEmerald].entries()){const r=t+1+s*8;gh(n,r,i-6,1,2+s%2,o),gh(n,r,i+3,-1,3-s%2,o);let l=9;for(let a=-2;a<=3;a++){const c=8+Math.round((a-.5)**2/4.5);U(n,r+3,Math.min(c,l),i+a,r+3,Math.max(c,l),i+a,_.DarkSteel),a>=-1&&a<=2&&n(r+3,c-1,i+a,_.LanternRed),l=c}}for(const[s,o,r]of vc)U(n,s,2,o,s+1,4,o,_.DarkSteel),n(s,3,o+r,_.CoolWindow),n(s+1,3,o+r,_.NeonGold),U(n,s,4,o,s+1,4,o,_.NeonCyan)}function $o(n,t,e,i){n(t,1,e,_.Grass);for(const[s,o,r,l,a]of[[0,0,0,3,2],[-2,0,1,2,2],[2,1,0,2,2],[0,1,-2,2,2],[0,2,1,2,1]])for(let c=-l;c<=l;c++)for(let f=-a;f<=a;f++)for(let h=-l;h<=l;h++){const u=(h*h+c*c)/(l*l)+f*f/(a*a),g=t+s+h,m=i+o+f,v=e+r+c,d=kn(g,m,v)%10;u>1.12||u>.78&&d<2||n(g,m,v,m>=i&&d>2||d===9?_.SakuraLight:_.SakuraLeaves)}U(n,t,2,e,t,i,e,_.Wood),n(t-1,i-2,e,_.Wood),n(t-2,i-1,e+1,_.Wood),n(t+1,i-1,e,_.Wood),n(t+2,i,e,_.Wood),n(t,i-1,e-1,_.Wood)}function Qd(n,t,e,i){for(const s of[-1,1]){const o=t+s*4;n(o,2,e,_.DarkSteel),U(n,o,3,e,o,i,e,_.ToriiVermilion),n(o+s,3,e,_.ToriiVermilion),n(t+s*6,i+1,e,_.RoofTile),n(t+s*6,i+2,e,_.RoofTile)}U(n,t-5,i-2,e,t+5,i-2,e,_.ToriiVermilion),U(n,t-5,i,e,t+5,i,e,_.ToriiVermilion),U(n,t-5,i+1,e,t+5,i+1,e,_.RoofTile),n(t,i-1,e,_.NeonGold)}function tp(n){const{x:t,z:e}=Ut.pond;for(let i=-6;i<=6;i++)for(let s=-5;s<=5;s++){const o=s*s/25+i*i/36;o<=1.12&&n(t+s,1,e+i,o>.77?_.Concrete:_.Water)}for(const[i,s]of[[-2,-2],[2,3],[1,-3],[-1,3]])n(t+i,0,e+s,_.TowerRed),n(t+i,0,e+s+1,_.TowerWhite);for(let i=-5;i<=5;i++){const s=Math.abs(i)<=1?2:Math.abs(i)<=3?1:0;U(n,t+i,2+s,e-1,t+i,2+s,e+1,_.Wood);for(const o of[-1,1])n(t+i,3+s,e+o,_.ToriiVermilion),i%2===0&&n(t+i,4+s,e+o,_.Wood)}}function ep(n){const{x:t,z:e,frontZ:i,gates:s}=Ut;U(n,Ut.minX,1,Ut.minZ,Ut.maxX,1,Ut.maxZ,_.Grass),U(n,t-2,1,Ut.minZ,t+2,1,i,_.SidewalkTile),U(n,t-6,1,i-3,Ut.maxX,1,i-2,_.SidewalkTile);for(const[a,c]of s.entries())Qd(n,t,c,a===0?9:8);for(const a of[t-8,t+8])for(const c of Ut.lanterns)n(a,2,c,_.Concrete),n(a,3,c,_.DarkSteel),n(a,4,c,_.WarmWindow),n(a,5,c,_.RoofTile);const o=t-7,r=t+7,l=e+5;U(n,o-2,2,i-1,r+2,3,l+2,_.Concrete),U(n,t-4,2,i-4,t+4,2,i-1,_.Concrete),U(n,t-4,3,i-2,t+4,3,i-1,_.SidewalkTile),U(n,o-1,4,i-1,r+1,4,l+1,_.Wood);for(let a=5;a<=10;a++)for(let c=i;c<=l;c++)for(let f=o;f<=r;f++){if(f!==o&&f!==r&&c!==i&&c!==l)continue;const h=c===i||c===l?f-o:c-i;c===i&&Math.abs(f-t)<=1&&a<=7||n(f,a,c,a===10||h%4===0?_.ToriiVermilion:_.ShojiWall)}Ti(n,o,i,r,l,11,5,!0),U(n,t-3,9,i-1,t+3,9,i-1,_.TrackRail);for(const a of[-1,1])U(n,t+a*5,5,i-1,t+a*5,10,i-1,_.ToriiVermilion),n(t+a*5,8,i-2,_.LanternRed);tp(n)}function qr(n,t,e,i,s){n(t,1,e,_.Grass),U(n,t,2,e,t,i-1,e,s?_.BambooGreen:_.Wood);for(let o=i-4;o<i;o++){const r=s||o>=i-2?1:2;U(n,t-r,o,e,t+r,o,e,s?_.BambooGreen:_.Grass),U(n,t,o,e-r,t,o,e+r,s?_.BambooGreen:_.Grass),r===2&&U(n,t-1,o,e-1,t+1,o,e+1,_.Grass)}n(t,i,e,s?_.BambooGreen:_.Grass)}function np(n){for(const t of[Ut.minX+3,Ut.maxX-3])for(let e=Ut.minZ+4;e<=Ut.frontZ-8;e+=5)qr(n,t,e,10+kn(t,0,e)%4,e%2===0);for(const t of[92,99,113,120,127])qr(n,t,Ut.maxZ-3,12,t%2===0)}function ip(n){const{minZ:t,maxZ:e,deckY:i,railY:s,tracks:o,station:r}=Ue,{piers:l}=Ue;for(const a of l)U(n,a-1,2,t+3,a+1,2,e-3,_.DarkSteel),U(n,a,3,t+3,a,i-2,e-3,_.Concrete),U(n,a-1,i-3,t+2,a+1,i-1,e-2,_.Concrete);for(let a=1;a<l.length;a++){const c=l[a-1],f=l[a];for(let h=c;h<=f;h++){const u=2*(h-c)/(f-c)-1,g=7+Math.round(5*(1-u*u));U(n,h,g,t+2,h,i-1,e-2,_.Concrete),n(h,g,t+1,_.DarkSteel),n(h,g,e-1,_.DarkSteel)}}U(n,0,i,t,Rt-1,i,e,_.Concrete);for(const a of[t,e]){U(n,0,i,a,Rt-1,i,a,_.DarkSteel),U(n,0,s,a,Rt-1,s,a,_.Concrete);for(let c=3;c<Rt;c+=7)n(c,s,a,_.NeonGold)}for(const{rails:a,z:c}of o){for(let f=0;f<Rt;f+=2)U(n,f,s,a[0]-1,f,s,a[1]+1,_.DarkSteel);for(const f of a)U(n,0,s,f,Rt-1,s,f,_.TrackRail);U(n,0,20,Math.floor(c),Rt-1,20,Math.floor(c),_.DarkSteel)}for(let a=4;a<Rt;a+=12){for(const c of[t,e])U(n,a,s+1,c,a,21,c,_.DarkSteel);U(n,a,21,t,a,21,e,_.DarkSteel)}U(n,r.minX,s,r.minZ,r.maxX,s,r.maxZ,_.SidewalkTile);for(const a of[r.minZ,r.maxZ])U(n,r.minX,s,a,r.maxX,s,a,_.TactileYellow),U(n,r.minX,r.canopyY,a,r.maxX,r.canopyY,a,_.GlassTower);U(n,r.minX,r.canopyY+1,r.minZ+1,r.maxX,r.canopyY+1,r.maxZ-1,_.GlassTower);for(let a=r.minX;a<=r.maxX;a+=6)U(n,a,s+1,r.minZ+1,a,r.canopyY,r.minZ+1,_.DarkSteel),U(n,a,r.canopyY+1,r.minZ,a,r.canopyY+1,r.maxZ,_.DarkSteel),n(a+1,r.canopyY-1,r.minZ+1,_.CoolWindow),n(a+2,r.canopyY-2,r.maxZ,_.NeonEmerald),U(n,a+1,s+1,r.minZ+2,a+3,s+1,r.minZ+2,_.Wood);for(const a of[r.minX,r.maxX])n(a,s+2,r.maxZ,_.SignalGreen)}function sp(n){const{bankX:t,promenadeX:e,bridge:i}=Ct,s=Rt-1,{taikobashi:o}=Ct;for(const[l,a]of[[0,i.minZ-1],[i.maxZ+1,o.minZ-1],[o.maxZ+1,zt-1]]){U(n,e,1,l,t-1,1,a,_.SidewalkTile);for(const c of[t,s]){U(n,c,2,l,c,2,a,_.DarkSteel);for(let f=l+4;f<=a;f+=6)n(c,2,f,_.TowerWhite),n(c,3,f,c===t?_.NeonCyan:_.NeonGold)}}for(const l of[i.minZ,i.maxZ])for(let a=i.secondRiseX;a<=s;a++)n(a,Rn(a,l)+1,l,a%3===0?_.NeonCyan:_.DarkSteel);const r=l=>i.deckY+1+Math.round(11*Math.sin(Math.PI*(l-i.archStartX)/(s-i.archStartX)));for(const l of[i.minZ+1,i.maxZ-1])for(let a=i.archStartX;a<=s;a++){const c=r(a),f=r(Math.max(i.archStartX,a-1));U(n,a,Math.min(c,f),l,a,Math.max(c,f),l,_.TowerWhite),a%2===0&&n(a,Math.max(c,f)+1,l,_.NeonCyan),(a-i.archStartX)%4===0&&c>i.deckY+2&&(U(n,a,i.deckY+1,l,a,c-1,l,_.TrackRail),n(a,i.deckY+1,l,_.NeonGold))}}function op(n){const{x:t,z:e,minX:i,minZ:s,maxX:o,maxZ:r}=Yt;U(n,i,1,s,o,1,r,_.Grass);for(const l of[t-18,t+16])U(n,l,1,s,l+2,1,r,_.SidewalkTile);for(const l of[e-18,e+17])U(n,i,1,l,o,1,l+2,_.SidewalkTile);for(const l of[-25,22])for(const a of[-24,-6,8,26])$o(n,t+l,e+a,6+Math.abs(a)%3);U(n,t-3,1,e+14,t+3,1,r,_.SidewalkTile),Yd(n)}function ls(n,t,e,i,s,o,r){const l=t+i-1,a=e+s-1,c=r===1?a:e,f=t+Math.floor(i/2);U(n,t,2,e,l,2,a,_.TatamiGold);for(let h=3;h<o;h++)for(let u=e;u<=a;u++)for(let g=t;g<=l;g++){if(g!==t&&g!==l&&u!==e&&u!==a||u===c&&Math.abs(g-f)<=1&&h<=4)continue;const v=(u===e||u===a?g-t:u-e)%4===0||h%5===2?_.Wood:h<o-2&&(u===e||u===a)?_.ShojiWall:_.PlasterWhite;n(g,h,u,v)}U(n,t,2,c+r,l,2,c+r,_.TatamiGold),U(n,f-1,5,c+r,f+1,5,c+r,_.BannerCrimson),n(f-2,5,c+r,_.LanternRed),n(f+2,5,c+r,_.LanternRed),Ti(n,t,e,l,a,o,3)}function vu(n,t,e,i,s){const{y:o,radius:r,eave:l,rise:a}=i;U(n,t-r,o,e-r,t+r,o,e+r,_.Wood);for(let c=o+1;c<l;c++)for(let f=-r;f<=r;f++){const h=f%4===0||Math.abs(f)===r,u=c===l-1?_.Wood:s?c>=o+3&&c<=o+4&&Math.abs(f)%5===2?_.ShojiWall:_.PlasterWhite:h?_.ToriiVermilion:c===o+1?_.PlasterWhite:_.ShojiWall;for(const g of[-1,1])n(t+f,c,e+g*r,u),n(t+g*r,c,e+f,u)}Ti(n,t-r,e-r,t+r,e+r,l,a,!0)}function rp(n){const{axisX:t,gateZ:e,gateEaveY:i,pagodaZ:s,tiers:o,finialTop:r}=Ie;U(n,t-5,1,s+10,t+5,1,Ie.maxZ,_.Concrete),U(n,t-16,1,s-16,t+16,1,s+16,_.SidewalkTile);for(const l of[-1,1]){const a=t+l*8;U(n,a-1,2,e-2,a+1,11,e+2,_.ToriiVermilion),U(n,a-1,2,e-2,a+1,3,e+2,_.DarkSteel),U(n,a-3,10,e-3,a+3,12,e+3,_.Wood),n(t+l*5,8,e+2,_.LanternRed);for(const c of[73,83,93,103]){const f=t+l*8;ls((u,g,m,v)=>n(f+l*m,g,c+u,v),0,0,8,8,7,-1)}for(const c of[46,65,87,109])$o(n,t+l*26,c,6+c%3)}U(n,t-11,11,e-3,t+11,12,e+3,_.ToriiVermilion),Ti(n,t-11,e-3,t+11,e+3,i,4,!0);for(let l=5;l<=10;l++)for(let a=-1;a<=1;a++){const c=l===5||l===10?1:2;U(n,t-c,l,e+a,t+c,l,e+a,_.LanternRed)}n(t,11,e,_.NeonGold),U(n,t-11,2,s-11,t+11,4,s+11,_.Concrete);for(const l of o)vu(n,t,s,l,!1);U(n,t,45,s,t,r,s,_.NeonGold)}function ap(n){const{x:t,z:e,stageY:i,stallX:s,stallZ:o}=Le;U(n,Le.minX,1,Le.minZ,Le.maxX,1,Le.maxZ,_.Concrete),U(n,t-5,2,e-5,t+5,2,e+5,_.Wood),U(n,t-4,i,e-4,t+4,i,e+4,_.TatamiGold);for(let r=0;r<=3;r++)U(n,t-1,i-r-1,e+5+r,t+1,i-r-1,e+5+r,_.Wood);for(const r of[-4,4])for(const l of[-4,4]){for(let a=3;a<13;a++)n(t+r,a,e+l,a%4<2?_.TowerWhite:_.ToriiVermilion);n(t+r,10,e+l+Math.sign(l),_.LanternRed)}U(n,t-2,7,e-1,t+2,9,e+1,_.Wood),U(n,t-2,8,e+2,t+2,9,e+2,_.PlasterWhite),Ti(n,t-4,e-4,t+4,e+4,13,3,!0);for(const r of[-1,1])for(const l of[-1,1]){const a=t+r*15,c=e+l*9;U(n,a,2,c,a,8,c,_.Wood);for(let f=2;f<=14;f+=2)n(t+r*f,14-Math.round(f*.42),e+l*Math.round(f*9/15),_.LanternRed)}for(const[r,l]of s.entries())for(const[a,c]of o.entries()){const f=l+(r===0?5:0);for(const h of[0,5])for(const u of[0,4])U(n,l+h,2,c+u,l+h,5,c+u,_.Wood);U(n,f,3,c+1,f,3,c+3,_.WarmWindow),U(n,f,5,c+1,f,5,c+3,_.BannerCrimson);for(let h=0;h<5;h++)U(n,l,6,c+h,l+5,6,c+h,h%2===0?_.PlasterWhite:Cn[a])}}const xu=[[-9,-3,1.45],[-6,-7,1.65],[1,-8,1.1],[7,-5,1.5],[9,1,1.7],[5,6,1.25],[-3,7,1.2],[-8,4,1.4]],Mu=Array.from({length:24},(n,t)=>[Pe.bamboo.minX+2+t%8*3+Math.floor(t/8)%2,Pe.bamboo.minZ+2+Math.floor(t/8)*4+t%2,5+t*7%6]);function lp(n){const{minX:t,minZ:e,maxX:i,maxZ:s,entrance:o,pool:r,garden:l}=Pe;U(n,t,1,e,i,1,s,_.Grass),U(n,o.x-2,1,o.z,o.x+2,1,s,_.SidewalkTile),U(n,42,1,243,76,1,247,_.SidewalkTile),ls(n,20,228,30,14,10,1),ls(n,23,245,13,11,9,1),ls(n,40,245,12,11,9,1),U(n,o.x-4,2,o.z-2,o.x+4,2,o.z+2,_.TatamiGold);for(const a of[-4,4])U(n,o.x+a,3,o.z-1,o.x+a,7,o.z+1,_.Wood);Ti(n,o.x-4,o.z-1,o.x+4,o.z+1,o.eave,2,!0),U(n,o.x-3,6,o.z+2,o.x+3,7,o.z+2,_.BannerCrimson),n(o.x-5,5,o.z+1,_.LanternRed);for(let a=-r.rz;a<=r.rz;a++)for(let c=-r.rx;c<=r.rx;c++){const f=(c/r.rx)**2+(a/r.rz)**2;f<=1.08&&n(r.x+c,r.waterY,r.z+a,f<=.85?_.OnsenTeal:_.Concrete)}for(const[a,c,f]of xu){const h=r.x+a,u=r.z+c;U(n,h-1,2,u,h+1,2,u,_.DarkSteel),n(h,Math.round(f+1),u,_.Grass)}for(let a=51;a<=78;a++)a>=59&&a<=62||U(n,a,2,220,a,a%4===0?4:3,220,_.BambooGreen);for(let a=222;a<=243;a++)a>=232&&a<=235||U(n,78,2,a,78,a%4===0?4:3,a,a%4===0?_.Wood:_.BambooGreen);U(n,l.minX,1,l.minZ,l.maxX,1,l.maxZ,_.ZenGravel);for(const[a,c]of[[61,258],[66,263],[72,257]])U(n,a-1,1,c-1,a+1,1,c+1,_.Grass),U(n,a,2,c,a,4,c,_.DarkSteel),n(a-1,2,c,_.Concrete);for(const[a,c,f]of Mu)U(n,a,2,c,a,f+1,c,_.BambooGreen)}function cp(n){const{minX:t,maxX:e,brookZ:i,walkZ:s}=gi;for(let o=t;o<=e;o++){const r=i+Math.round(1.2*Math.sin((o-t)/8));U(n,o,1,r-1,o,1,r+1,_.Water),n(o,1,r-2,_.Grass),n(o,1,r+2,_.Grass),n(o,1,s,_.Concrete),o%16<=2&&U(n,o,1,r-2,o,1,r+2,_.Wood)}for(const o of[17,30,43,56,69,79])ls(n,o,161,8,7,9+o%2,1),ls(n,o,184,8,9,9+(o+1)%2,-1);for(const[o,r]of[[23,173],[47,172],[72,173]])$o(n,o,r,7);for(const o of[33,61,80]){U(n,o,2,173,o,7,173,_.Wood);for(let r=-2;r<=2;r++)U(n,o+r,4+(2-Math.abs(r)),174,o+r,7,174,_.Grass)}}function hp(n){const{x:t,z:e,minX:i,maxX:s,minZ:o,maxZ:r,tiers:l}=ye;U(n,i,1,o,s,1,r,_.Grass),U(n,i+2,1,o+9,s-2,1,r-10,_.Water),U(n,t-15,1,e-18,t+15,1,e+18,_.Grass),U(n,t-2,1,o,t+2,1,e-15,_.SidewalkTile),U(n,t-2,1,o,s,1,o+2,_.SidewalkTile),U(n,t-2,2,o+8,t+2,2,e-15,_.Wood);for(let a=2;a<=10;a++){const c=15-Math.floor((a-2)/2);for(let f=-c;f<=c;f++)for(const h of[-1,1]){const u=kn(f+t,a,e)%5===0?_.Concrete:_.DarkSteel;n(t+f,a,e+h*c,u),n(t+h*c,a,e+f,u)}}for(let a=0;a<9;a++)U(n,t-2,a+2,e-17+a,t+2,a+2,e-17+a,_.Concrete);for(const a of l)vu(n,t,e,a,!0);for(const[a,c]of[[-18,-31],[16,-30],[-18,32],[-5,32],[8,32],[17,31]])$o(n,t+a,e+c,6+Math.abs(a)%3)}function pl(n){const{minX:t,maxX:e}=Ct.taikobashi,i=Math.max(0,Math.min(1,(n-t)/(e-t)));return 1+5*Math.sin(Math.PI*i)}function fp(n){const{minX:t,maxX:e,minZ:i,maxZ:s}=Ct.taikobashi;for(let o=t;o<=e;o++){const r=Math.round(pl(o));U(n,o,r,i,o,r,s,_.Wood);for(const l of[i,s])n(o,r+1,l,_.ToriiVermilion),(o-t)%4===0&&n(o,r+2,l,_.ToriiVermilion)}for(const o of Ct.streamerPosts)U(n,Ct.bankX-1,2,o,Ct.bankX-1,11,o,_.Wood)}function up(n,t,e,i,s){const o=e-2,r=i-2,l=s%2===0;U(n,1,2,1,t-1,2,e,_.Wood),U(n,2,2,o,t-2,2,e,_.TatamiGold);for(let a=3;a<r;a++){for(const c of[1,t-1])for(let f=1;f<=o;f++)n(c,a,f,f%3===1?_.Wood:_.GlassTower);for(let c=2;c<t-1;c++){const f=c%4===1;n(c,a,1,f?_.Wood:_.PlasterWhite),n(c,a,o,f?_.Wood:l?_.ShojiWall:a===3?_.WarmWindow:_.GlassTower)}}U(n,0,r,0,t,r,e-1,l?_.RoofTile:_.DarkSteel),U(n,t-2,r+1,1,t-1,r+1,2,_.Grass),n(t-2,i,1,l?_.SakuraLeaves:_.BambooGreen)}function dp(n,t,e,i,s){const o=e-1,r=s%2===0,l=r?2:Math.min(3,i-7),a=i-l,c=Math.floor(t/2);U(n,1,2,1,t-1,2,e,_.TatamiGold);for(let f=3;f<a;f++)for(let h=1;h<=o;h++)for(let u=1;u<t;u++){const g=u===1||u===t-1;!g&&h!==1&&h!==o||(!g&&h===o&&f<=4&&u===c?n(u,f,h-1,_.Wood):!g&&h===o&&f>=5?f===5?(n(u,f,h,_.Wood),n(u,f,h+1,_.DarkSteel)):n(u,f,h-1,_.WarmWindow):n(u,f,h,f===5||g&&(h===1||h===o)?_.Wood:f===4||f===6?_.ShojiWall:_.PlasterWhite))}if(n(c-1,4,o+1,_.LanternRed),r)Ti(n,1,1,t-1,o,a,l);else{for(let f=0;f<=e;f++){const h=a+Math.floor(l*f/e),u=a+Math.floor(l*Math.max(0,f-1)/e);U(n,0,u,f,t,h,f,_.DarkSteel),f>=1&&f<=o&&(U(n,1,a,f,1,u-1,f,_.Wood),U(n,t-1,a,f,t-1,u-1,f,_.Wood))}U(n,1,a,o,t-1,i-1,o,_.PlasterWhite)}}function pp(n,t,e,i,s){const o=t-3;U(n,0,1,0,t,1,e,_.Grass);for(const f of[0,t])U(n,f,2,0,f,3,e,_.PlasterWhite);U(n,0,2,0,t,3,0,_.PlasterWhite),U(n,0,2,e,t,3,e,_.PlasterWhite);for(const f of[0,t])U(n,f,4,0,f,4,e,_.RoofTile);for(const f of[0,e])U(n,0,4,f,t,4,f,_.RoofTile);U(n,o-1,2,e,o+1,4,e,_.Air);for(const f of[o-2,o+2])U(n,f,2,e,f,5,e,_.Wood);U(n,o-2,5,e,o+2,5,e,_.RoofTile),U(n,o,1,5,o,1,e,_.SidewalkTile),U(n,6,1,e-4,o-1,1,e-3,_.OnsenTeal),kr(n,t-2,e-4,s%2===0);const r=e-2,l=4,a=4,c=i-2;for(let f=1;f<=r;f++)for(let h=1;h<t;h++){if(h>a&&f>l||(n(h,2,f,_.Wood),!(h===1||f===1||h===t-1||f===r||h===a&&f>l||f===l&&h>a)))continue;const g=h===a&&f>l||f===l&&h>a;for(let m=3;m<c;m++){const v=m===6||(h+f)%4===0;n(h,m,f,v?_.Wood:g?m<=5?_.ShojiWall:_.WarmWindow:_.PlasterWhite)}}U(n,1,2,l+1,t-1,2,l+1,_.TatamiGold),U(n,a+1,2,l+1,a+1,2,r,_.TatamiGold),Ti(n,1,1,t-1,l,c,2),U(n,0,c,l+1,a+1,c,r+1,_.RoofTile),U(n,1,c+1,l+1,a-1,c+1,r,_.DarkSteel)}function cs(n,t,e,i,s,o,r,l,a){U(n,t,o,i,e,o,s,a);for(let c=o+1;c<=r;c++)for(let f=i;f<=s;f++)for(let h=t;h<=e;h++){const u=h===t||h===e,g=f===i||f===s;if(!u&&!g)continue;const m=g?h-t:f-i,v=c<=5&&f===s?_.WarmWindow:(Math.floor(c/4)+Math.floor(m/3)+l%3)%3===0?_.CoolWindow:_.GlassTower;n(h,c,f,u&&g||m%4===0||c%5===0?a:v)}}function mp(n,t,e,i,s){const o=Math.floor(i*2/3),r=Math.floor((t-3)/2);cs(n,0,t,0,e,2,6,s,_.Concrete),cs(n,1,t-1,1,e-1,7,o-1,s,_.Concrete),U(n,1,o,1,t-1,o,e-1,_.Concrete);for(const[c,f]of[[0,r],[t-r,t]]){cs(n,c,f,1,e-1,o,i-2,s,_.Concrete),U(n,c,i-1,1,f,i-1,e-1,_.DarkSteel),U(n,c+1,i,2,f-1,i,e-2,_.Concrete);for(const h of[c,f])U(n,h,o,e-2,h,i-1,e-2,_.PlasterWhite)}const l=o+Math.floor((i-o)/2),a=Math.floor(e/2);U(n,r,l,a-1,t-r,l+2,a+1,_.GlassTower),U(n,r,l,a-1,t-r,l,a-1,_.NeonCyan),U(n,r,l,a+1,t-r,l,a+1,_.NeonCyan)}function gp(n,t,e,i,s){const o=s%2===0,r=i-t,l=Cn[s%Cn.length];cs(n,0,t,0,e,2,r-1,s,_.DarkSteel);for(let a=0;a<=t;a++){const c=r+(o?a:t-a);for(const f of[0,e])U(n,a,r,f,a,c-1,f,a%4===0?_.DarkSteel:_.CoolWindow),n(a,c,f,l);(a===0||a===t)&&U(n,a,r,1,a,c-1,e-1,_.GlassTower),U(n,a,c-1,1,a,c,e-1,a%4===0?_.DarkSteel:_.GlassTower)}}function _p(n,t,e,i,s){const o=Math.floor(i/3),r=Math.floor(i*2/3);cs(n,0,t,0,e,2,o-1,s,_.Concrete),cs(n,0,t-2,0,e-3,o,r-1,s,_.DarkSteel),cs(n,2,t-2,0,e-5,r,i-2,s,_.DarkSteel);for(const[l,a,c]of[[o,e,t],[r,e-3,t-2]]){U(n,0,l,a-2,c,l,a,_.Concrete),U(n,1,l+1,a-1,c-1,l+1,a-1,_.Grass);for(let f=2;f<c;f+=4){const h=f%3===0?_.SakuraLeaves:_.Grass;n(f,l+2,a-1,_.Wood),U(n,f-1,l+3,a-1,f+1,l+3,a-1,h)}U(n,0,l+1,a,c,l+1,a,_.GlassTower),U(n,2,l+2,a-(l===o?3:2),c-2,l+2,a-(l===o?3:2),_.WarmWindow)}U(n,2,i-2,0,t-2,i-2,e-5,_.DarkSteel),n(Math.floor(t/2),i-1,1,_.DarkSteel),n(Math.floor(t/2),i,1,_.NeonGold)}function vp(n,t,e,i,s,o){const r=s?o%3===0?_.Concrete:_.PlasterWhite:_.DarkSteel,l=Math.floor(t/2),a=[_.NeonCyan,_.NeonEmerald,_.NeonGold];U(n,0,2,0,t,2,e,r);for(let c=3;c<i;c++)for(let f=0;f<=e;f++)for(let h=0;h<=t;h++){const u=h===0||h===t,g=f===0||f===e;if(!u&&!g)continue;const m=g?h:f,v=f===e&&!u;if(c<=5&&v){c===5?n(h,c,f,s?a[Math.floor(3*h/(t+1))]:Cn[o%Cn.length]):h!==l&&n(h,c,f,c===3?_.WarmWindow:_.GlassTower);continue}const p=(Math.floor(m/3)+Math.floor(c/4)+o%7)%3===0?_.CoolWindow:s?_.WarmWindow:_.GlassTower,x=u&&g||m%3===0||c%4===0;s&&v&&!x?(n(h,c,f-1,p),c%4===1&&n(h,c,f,_.GlassTower)):!s&&v&&(h===1&&c%7!==0||h>=3&&c%5===0)?n(h,c,f,Cn[(Math.floor(c/5)+o%Cn.length)%Cn.length]):n(h,c,f,x?r:p)}U(n,0,i-1,0,t,i-1,e,_.DarkSteel),s?U(n,1,i,e,3,i,e,r):n(t-1,i,e-1,_.LanternRed)}function xp(n,t,e,i,s,o){const r=o?1+2*(s%2):s%4,l=[_.PlasterWhite,_.Wood,_.DarkSteel,_.TowerRed][r],a=e-1,c=Math.floor(t/2),f=r===2?Math.max(10,i):i-(r===3?2:0);U(n,0,2,0,t,2,a,_.Concrete);for(let h=3;h<f;h++){const u=r===3&&h%3===0?_.Concrete:l;for(const g of[0,t])for(let m=0;m<=a;m++){const v=r===3&&g===t&&m>=a-2&&h<=4;n(g,h,m,v?_.GlassTower:u)}for(let g=1;g<t;g++){n(g,h,0,u);const m=h>=7&&h%3!==0&&g%3!==0;n(g,h,a,m?r===2?_.CoolWindow:_.WarmWindow:u)}}U(n,0,f,0,t,f,a,r===1?_.RoofTile:_.Concrete);for(let h=1;h<t;h++)for(let u=r===0?2:3;u<=4;u++)(h!==c||u===2)&&n(h,u,a,r===1?_.WarmWindow:_.GlassTower);switch(U(n,c,3,a,c,4,a,_.Air),U(n,c-1,2,e,c+1,2,e,r===1?_.Wood:_.Concrete),r){case 0:for(const[h,u]of[_.NeonCyan,_.ShojiWall,_.NeonGold].entries())U(n,0,5+h,a,t,5+h,a,u);U(n,1,3,1,t-1,3,1,_.Wood),U(n,1,4,1,t-1,4,1,_.WarmWindow),U(n,1,3,3,2,3,3,_.ShojiWall);break;case 1:U(n,0,6,a,t,6,e,_.RoofTile),U(n,c-1,5,e,c+1,5,e,_.BannerCrimson);for(const h of[0,t])U(n,h,3,a,h,5,a,_.DarkSteel),n(h,5,e,_.LanternRed);n(c,5,a,_.WarmWindow);break;case 2:for(let h=5;h<f;h++){const u=Cn[Math.floor((h-5)/2)%3];U(n,0,h,a,1,h,e,u),n(0,h,a-1,u),h%3!==0&&n(t-1,h,a,_.CoolWindow)}break;case 3:U(n,0,5,a,t,5,e,_.Wood),U(n,t,5,a-2,t,5,a,_.Wood),U(n,t-2,f+1,1,t-1,f+1,2,_.Grass),n(t-2,i,1,_.SakuraLight);break}}function Mp(n,t,e,i,s,o,r,l){const{minX:a,maxX:c,minZ:f,maxZ:h}=t,u=i==="west"||i==="east",g=u?h-f:c-a,m=u?c-a:h-f,v=(d,p,x,M)=>{switch(i){case"north":return n(c-d,p,h-x,M);case"west":return n(c-x,p,f+d,M);case"east":return n(a+x,p,h-d,M);case"south":return n(a+d,p,f+x,M)}};switch(e){case"hiraya":return up(v,g,m,s,o);case"kodate":return dp(v,g,m,s,o);case"villa":return pp(v,g,m,s,o);case"shop":return xp(v,g,m,s,o,r);case"machiya":ls(v,1,1,g-1,m-1,s-3,1),U(v,1,6,m,g-1,6,m,_.RoofTile);return;case"cbd_twin":return mp(v,g,m,s,o);case"cbd_slant":gp(v,g,m,s,o);break;case"cbd_terrace":_p(v,g,m,s,o);break;case"zakkyo":case"mansion":vp(v,g,m,s,e==="mansion",o);break}if(l){const d=Math.floor(g/2);U(v,0,5,m,g,5,m,_.Wood),U(v,1,3,m,g-1,4,m,_.GlassTower),U(v,d,3,m,d,4,m,_.Air);for(const p of[1,g-1])v(p,5,m,_.LanternRed)}}function yp(n){const{x:t,z:e,hubY:i,radius:s,minX:o,maxX:r,minZ:l,maxZ:a}=jn;U(n,o,1,l,r,1,a,_.SidewalkTile);for(const f of[-1,1])for(const h of[-1,1])for(let u=2;u<=i;u++){const g=(u-2)/(i-2),m=t+f*(u<i-4?2:1),v=e+h*Math.round((s-1)*(1-g)),d=e+h*Math.round((s-1)*(1-Math.max(0,u-3)/(i-2))),p=u===i-4?t+f*2:m;U(n,Math.min(m,p),u,Math.min(v,d),Math.max(m,p),u,Math.max(v,d),_.DarkSteel)}const c=[_.NeonPink,_.NeonCyan,_.NeonGold];for(let f=0;f<12;f++){const h=f*Math.PI/6;for(let u=0;u<=s;u++)n(t,i+Math.round(u*Math.sin(h)),e+Math.round(u*Math.cos(h)),_.DarkSteel)}for(let f=-s;f<=s;f++)for(let h=-s;h<=s;h++){if(Math.abs(Math.hypot(f,h)-s)>=.8)continue;n(t,i+f,e+h,_.TowerWhite);const u=Math.floor((Math.atan2(f,h)+Math.PI)*6/Math.PI);n(t-1,i+f,e+h,c[u%c.length])}U(n,t-2,i,e,t+2,i,e,_.NeonGold);for(let f=0;f<12;f++){const h=f*Math.PI/6,u=i+Math.round(s*Math.sin(h)),g=e+Math.round(s*Math.cos(h)),m=c[f%c.length];n(t,u-1,g,_.DarkSteel),U(n,t-1,u-2,g-1,t+1,u-2,g+1,_.GlassTower),U(n,t-1,u-3,g-1,t+1,u-3,g+1,m),n(t-1,u-2,g,m),n(t+1,u-2,g,m)}}function Sp(n){const{minX:t,maxX:e,minZ:i,maxZ:s,domeX:o,domeZ:r,top:l}=Gn,a=t+1,c=e-1,f=i+2,h=s-3,u=t+e>>1;U(n,t,1,i,e,1,s,_.SidewalkTile),U(n,a,2,f,c,2,h+1,_.PlasterWhite);for(let g=3;g<=9;g++)for(let m=f;m<=h;m++)for(let v=a;v<=c;v++){const d=v===a||v===c,p=m===h;if(!d&&!p&&m!==f)continue;const x=p||m===f?(v-a+1)%5:(m-f+1)%5,M=d&&(m===f||p)||p&&x===0,y=g===4||g===5?x>=1&&x<=3:g===6&&x===2;if(p&&Math.abs(v-u)<=1&&g<=4)continue;const S=(v+m+g)%4===0?_.TowerRed:_.ToriiVermilion;n(v,g,m,g===3||g===7||M?_.PlasterWhite:y?_.WarmWindow:S)}U(n,t,10,f-1,e,10,h+1,_.PlasterWhite),U(n,a,11,f,c,11,h,_.RoofTile);for(const g of o){for(let m=3;m>=1;m--){const v=l-1-m;for(let d=-m;d<=m;d++)for(let p=-m;p<=m;p++)Math.abs(p)+Math.abs(d)>m+1||n(g+p,v,r+d,Math.abs(p)===m||Math.abs(d)===m?_.DarkSteel:_.RoofTile)}n(g,l-1,r,_.DarkSteel),n(g,l,r,_.NeonGold)}}const ml={hiraya:[8,10,8,9],kodate:[6,8,9,11],villa:[11,13,10,13],machiya:[6,11,10,13],shop:[6,10,8,12],cbd_twin:[11,15,38,54],cbd_slant:[8,12,28,38],cbd_terrace:[9,13,24,32],zakkyo:[6,8,16,22],mansion:[8,12,14,26]},bp=["cbd_twin","cbd_slant","cbd_terrace","cbd_terrace","zakkyo","zakkyo","shop","mansion"],Tp=["machiya","machiya","kodate","hiraya","hiraya","shop","zakkyo","cbd_terrace","mansion"],_h=["villa","villa","hiraya","hiraya","kodate","machiya","shop"],Ep=["machiya","machiya","hiraya","kodate","shop"],wp=["hiraya","machiya","shop"],Ap=[[95,104,12,12,"cbd_twin"],[95,118,12,12,"cbd_terrace"],[114,104,13,12,"cbd_slant"],[114,118,13,12,"cbd_twin"],[158,47,14,14,"cbd_slant"],[158,86,14,14,"cbd_terrace"],[158,101,13,8,"cbd_terrace"],[12,73,10,12,"cbd_terrace"],[235,157,12,12,"cbd_terrace"]];function vh(n,t,e,i){const[,,s,o]=ml[n];if(n==="cbd_terrace"&&!e)return s;const r=e&&(n==="zakkyo"||n==="mansion")?22:s,l=Math.min(i,n==="mansion"&&!e?20:o);return r+(t>>>12)%(l-r+1)}function xh(n,t,e,i){return t>=196&&i>=175?"park":t>=178&&e<=132?"asakusa":i>=175||n<=132&&i>=156?"sacred":null}function kr(n,t,e,i){n(t,1,e,_.Grass);const s=i?_.SakuraLeaves:_.Grass;U(n,t-1,4,e,t+1,5,e,s),U(n,t,4,e-1,t,5,e+1,s),n(t,6,e,i?_.SakuraLight:s),U(n,t,2,e,t,4,e,_.Wood)}function Mh(n,t,e){const{minX:i,maxX:s,minZ:o,maxZ:r}=t,l=Math.floor((i+s)/2),a=Math.floor((o+r)/2),c=[{front:"south",x:l,z:r,dx:0,dz:1},{front:"north",x:l,z:o,dx:0,dz:-1},{front:"west",x:i,z:a,dx:-1,dz:0},{front:"east",x:s,z:a,dx:1,dz:0}];for(let f=1;f<=16;f++)for(const h of c){const u=Ye(n,h.x+f*h.dx,1,h.z+f*h.dz);if(u===_.Asphalt||u===_.CrosswalkWhite||h.z+f*h.dz===Ue.maxZ)return h.front}return c[e%c.length].front}const yh=[["11111","00100","11111"],["01110","11011","01110"],["10101","11111","10101"]];function yu(n,t,e){const i=yh[e%yh.length],s=Cn[e%3],o=Math.floor((t-5)/2);for(let r=0;r<t;r++){n(r,0,_.Concrete);for(let l=0;l<i.length;l++){const a=i[l][r-o];n(r,l+1,a==="1"||a===void 0&&l===1?s:_.DarkSteel)}}}function Sh(n,t,e,i,s,o){const r=i==="east"||i==="west",l=r?e.maxZ-e.minZ+1:e.maxX-e.minX+1,a=r?e.maxX-e.minX+1:e.maxZ-e.minZ+1,c=i==="east"?e.maxX:i==="west"?e.minX:i==="south"?e.maxZ:e.minZ,f=i==="east"||i==="south"?-1:1;for(let h=1;h<a-1;h++)for(let u=Math.min(9,l-2);u>=5;u--){const g=(r?e.minZ:e.minX)+Math.floor((l-u)/2),m=c+f*h,v=p=>r?[m,g+p]:[g+p,m];let d=s+5<Ee;for(let p=0;d&&p<u;p++){const[x,M]=v(p),y=Ye(t,x,s,M);d=y===_.DarkSteel||y===_.Concrete||y===_.CrosswalkWhite;for(let S=s+1;d&&S<=s+5;S++)d=Ye(t,x,S,M)===_.Air}if(d){for(const p of[0,u-1]){const[x,M]=v(p);n(x,s+1,M,_.DarkSteel)}return yu((p,x,M)=>{const[y,S]=v(p);n(y,s+2+x,S,M)},u,o),!0}}return!1}function Cp(n,t){const e=new Uint8Array(Rt*zt),i=(d,p,x,M)=>{const y=Math.max(0,d),S=Math.min(Rt-1,p);for(let T=Math.max(0,x);T<=Math.min(zt-1,M);T++)e.fill(1,Se(y,0,T),Se(S,0,T)+1)},s=(d,p,x,M)=>{if(!fs(d,0,x)||!fs(p,0,M))return!1;for(let y=x;y<=M;y++)for(let S=d;S<=p;S++)if(e[Se(S,0,y)])return!1;return!0};for(let d=Ue.maxZ+2;d<zt;d++)for(let p=0;p<Rt;p++){const x=Ye(t,p,1,d);(x===_.Water||x===_.OnsenTeal||x===_.ZenGravel)&&i(p,p,d,d);for(let M=2;M<Ee;M++)if(Ye(t,p,M,d)!==_.Air){i(p-1,p+1,d-1,d+1);break}}i(0,Rt-1,0,Ue.maxZ+2),i(250,279,0,zt-1),i(247,Rt-1,Ct.bridge.minZ-3,Ct.bridge.maxZ+3),i(247,Rt-1,Ct.taikobashi.minZ-2,Ct.taikobashi.maxZ+2),i(126,133,154,160);for(const{minX:d,maxX:p,minZ:x,maxZ:M}of[jn,Gn])i(d-1,p+1,x-1,M+1);i(Yt.minX,Yt.maxX,Yt.minZ,Yt.maxZ);const o=je.hachiko;i(o.x-8,o.x+8,o.z-4,o.z+8);const{axisX:r,pagodaZ:l}=Ie;i(r-8,r+8,Ie.minZ,Ie.maxZ),i(r-16,r+16,l-16,l+16),i(160,192,170,234),i(51,79,220,243);for(const d of[Pe.bamboo,Pe.garden])i(d.minX,d.maxX,d.minZ,d.maxZ);i(42,76,243,247),i(Pe.entrance.x-2,Pe.entrance.x+2,Pe.entrance.z,Pe.maxZ),i(gi.minX,gi.maxX,172,184),i(ae.minX-1,ae.maxX+2,ae.z-1,ae.z+2),i(Ut.x-9,Ut.x+9,Ut.minZ,Ut.frontZ),i(Ut.x-9,Ut.maxX,Ut.frontZ-3,Ut.z+15),i(204,246,208,270),i(ye.x-2,ye.maxX,ye.minZ,ye.minZ+2),i(ye.x-2,ye.x+2,ye.minZ,ye.z-15);for(const{axis:d,minX:p,maxX:x,minZ:M,maxZ:y}of dl){const S=d==="x"?M+y>>1:p+x>>1;for(let T=M;T<=y;T++)for(let w=p;w<=x;w++)n(w,1,T,(d==="x"?T:w)===S&&(d==="x"?w:T)%8<3?_.CrosswalkWhite:_.Asphalt);i(p,x,M,y)}for(const{axis:d,minX:p,maxX:x,minZ:M,maxZ:y}of dl){const S=d==="x"?p:M,T=d==="x"?x:y,w=d==="x"?M-1:p-1,A=d==="x"?y+1:x+1;for(let b=S+5;b<=T-5;b+=17){const E=(b-S-5)%34===0?w:A,C=d==="x"?b:E,L=d==="x"?E:b,D=+(d==="x"),N=+(d==="z");s(C-D,C+D,L-N,L+N)&&(U(n,C,2,L,C,4,L,_.DarkSteel),n(C,5,L,_.NeonGold))}d==="x"?(i(p,x,w,w),i(p,x,A,A)):(i(w,w,M,y),i(A,A,M,y))}let a=0;for(const[d,p,x,M,y,,S]of ha){const T={minX:d,maxX:d+x-1,minZ:p,maxZ:p+M-1};Sh(n,t,T,S,y+1,kn(d,y,p))&&a++}const c=[...[29,46,63,79,97,112].flatMap(d=>[[lt.min-3,d,0,1],[lt.max+3,d,0,1]]),...[94,108,120,165,180,194,208,222,236].map(d=>[d,lt.min-3,1,0]),...[165,179,192,207,220,233].map(d=>[d,lt.max+3,1,0])];for(const[d,p,x,M]of c)d===lt.min-3&&p>=104||s(d-x,d+x,p-M,p+M)&&([-1,0,1].some(y=>Ye(t,d+y*x,1,p+y*M)!==_.SidewalkTile)||(n(d,2,p,_.DarkSteel),yu((y,S,T)=>{n(d+(y-1)*x,3+S,p+(y-1)*M,T)},3,kn(d,0,p)),x===0&&p<=46&&(U(n,d,2,p-1,d,2,p+1,_.Concrete),U(n,d,6,p-1,d,6,p+1,_.DarkSteel),n(d,3,p,_.GlassTower)),i(d-x,d+x,p-M,p+M),a++));for(let d=37;d<=242;d+=17){if(d>=122&&d<=165)continue;const p=lt.min-3,x=lt.max+3;for(const[M,y]of[[p,d],[x,d],[d,p],[d,x]]){if(M===p&&(y>=104&&y<=129||y>=158&&y<=175)||Ye(t,M,1,y)!==_.SidewalkTile||!s(M-1,M+1,y-1,y+1))continue;const T=kn(M,0,y);T%5===0?(U(n,M,2,y,M,4,y,_.DarkSteel),n(M,3,y,_.CoolWindow),n(M,4,y,_.NeonCyan)):kr(n,M,y,T%3===0),i(M-1,M+1,y-1,y+1)}}i(lt.min-3,lt.max+3,0,zt-1),i(0,Rt-1,lt.min-3,lt.max+3);const f={hiraya:0,kodate:0,villa:0,machiya:0,shop:0,cbd_twin:0,cbd_slant:0,cbd_terrace:0,zakkyo:0,mansion:0},h=(d,p,x,M,y,S={})=>{if(Mp(n,d,p,x,y,M,S.traditionalShop??!1,S.riverwalkShops??!1),S.cbd&&(p==="cbd_terrace"||p==="zakkyo")){const T=y-(p==="cbd_terrace"?2:1);Sh(n,t,d,x,T,M)&&a++}f[p]++,i(d.minX-1,d.maxX+1,d.minZ-1,d.maxZ+1)};for(const[d,p,x,M,y]of Ap){const S={minX:d,maxX:d+x-1,minZ:p,maxZ:p+M-1};if(!s(S.minX,S.maxX,S.minZ,S.maxZ))continue;const T=kn(d,0,p);h(S,y,Mh(t,S,T>>>5),T,vh(y,T,!0,Ee-1),{cbd:!0})}const u={boardwalk:_.SidewalkTile,styles:["hiraya","shop"],top:10,midtown:!1},g={boardwalk:_.SidewalkTile,styles:["cbd_terrace","mansion","cbd_slant"],top:28,midtown:!0},m={boardwalk:_.Wood,styles:["machiya","hiraya","kodate"],top:12,midtown:!1},v=[[25,jn.minZ-2,u],[jn.maxZ+2,130,u],[157,193,g],[209,286,m]];U(n,279,1,jn.minZ-1,279,1,jn.maxZ+1,u.boardwalk);for(const[d,p,x]of v){U(n,279,1,d,279,1,p,x.boardwalk);let M=0;for(let y=d;y+7<=p;){const S=x.styles[M%x.styles.length],T=kn(280,0,y),w=Math.min(x.midtown?11:8+T%3,p-y+1),A={minX:280,maxX:285,minZ:y,maxZ:y+w-1};if(!s(A.minX,A.maxX,A.minZ,A.maxZ)){y++;continue}const b=x.midtown?21:ml[S][2],E=b+(T>>>12)%(x.top-b+1);h(A,S,"west",T,E,{traditionalShop:!x.midtown,riverwalkShops:x.midtown}),M++,y+=w+1,!x.midtown&&y+3<=p&&s(280,284,y,y+2)&&(M%2===0?qr(n,282,y+1,8,!0):kr(n,282,y+1,!0),i(280,284,y,y+2),y+=3)}}i(280,Rt-1,0,zt-1);for(let d=Ue.maxZ+3;d<zt;d++)for(let p=0;p<250;p++){if(e[Se(p,0,d)])continue;const x=kn(p,0,d),M=xh(p,p,d,d);if(M==="park"&&(p%15!==1||d%13!==7))continue;const y=p<91,S=M===null&&(p>=92&&p<=175&&d<=130||p>=2&&p<=21&&d<=86||p>=156&&d>=157&&d<=169),T=M!=="park"&&(d<=34||Math.abs(p-lt.center)<=23||Math.abs(d-lt.center)<=23||M==="asakusa"&&Math.abs(p-Ie.axisX)<=23),w=M==="park"?wp:M==="asakusa"?Ep:M==="sacred"?_h:S?bp:y?_h:Tp,A=x%w.length,b=M===null&&p>=29&&p<Yt.maxX&&d<=27,E=M==="park"?[]:[y||M?"machiya":"zakkyo","kodate"],C=new Set([...b?["cbd_terrace"]:[],...T&&x%3===0?["shop"]:[],...w.slice(A),...w.slice(0,A),...E]);for(const L of C){const[D,N]=ml[L],B=N-D+1,O=N-(x>>>4)%Math.min(B,3),V=N-(x>>>8)%Math.min(B,3);let G=0,K=0,$=O;for(let ft=0;ft<V&&$>=D;ft++){for(;$>=D&&(!s(p,p+$-1,d+ft,d+ft)||xh(p,p+$-1,d,d+ft)!==M);)$--;ft+1>=D&&$>=D&&$*(ft+1)>G*K&&(G=$,K=ft+1)}if(G===0)continue;const tt={minX:p,maxX:p+G-1,minZ:d,maxZ:d+K-1},ht=vh(L,x,S,M===null?Ee-1:13);h(tt,L,Mh(t,tt,x>>>5),x,ht,{cbd:S,traditionalShop:M!==null});break}}for(let d=175;d<zt;d++)for(let p=196;p<250;p++)e[Se(p,0,d)]||n(p,1,d,_.Grass);for(let d=27;d<zt-2;d+=5)for(let p=2;p<248;p+=4){const x=kn(p,1,d),M=p>=198&&d>=177,y=M&&x%3!==0?2:1;!M&&x%3!==0||!s(p-y,p+y,d-y,d+y)||(U(n,p-y,1,d-y,p+y,1,d+y,_.Grass),y===2?qr(n,p,d,8+x%6,!1):kr(n,p,d,x%2===0),i(p-y,p+y,d-y,d+y))}return{styleCounts:Object.freeze(f),billboardCount:a}}function Rp(){const n=new Uint8Array(Ho),t=(i,s,o,r)=>{fs(i,s,o)&&(n[Se(i,s,o)]=r)};Vd(t),Xd(t),op(t),qd(t),jd(t);for(const i of ha)$d(t,i);rp(t),ap(t),lp(t),cp(t),Jd(t),ep(t),hp(t),sp(t),fp(t);for(const[i,s,o]of _c){const r=i===Ct.promenadeX;$o(r?(l,a,c,f)=>{l>=Ct.bridge.firstRiseX&&l<Ct.bankX&&t(l,a,c,f)}:t,i,o,s)}np(t),ip(t);const e=Cp(t,n);return yp(t),Sp(t),{world:n,...e}}const{world:Pp,styleCounts:Dp}=Rp(),Lp=Dp;Object.values(Lp).reduce((n,t)=>n+t,0);function Ip(){return Pp.slice()}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xc="174",Zs={ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Up=0,bh=1,Np=2,Su=1,bu=2,ui=3,zi=0,cn=1,Bn=2,vi=0,Ys=1,jr=2,Th=3,Eh=4,Fp=5,is=100,Op=101,kp=102,Bp=103,zp=104,Gp=200,Hp=201,Wp=202,Vp=203,gl=204,_l=205,Xp=206,Zp=207,Yp=208,qp=209,jp=210,Kp=211,$p=212,Jp=213,Qp=214,vl=0,xl=1,Ml=2,$s=3,yl=4,Sl=5,bl=6,Tl=7,Mc=0,tm=1,em=2,ki=0,Tu=1,Eu=2,wu=3,Au=4,Cu=5,yc=6,Ru=7,Pu=300,Js=301,Qs=302,El=303,wl=304,fa=306,Al=1e3,$n=1001,Cl=1002,hn=1003,nm=1004,er=1005,ln=1006,Ma=1007,Fi=1008,Vn=1009,Du=1010,Lu=1011,Wo=1012,Sc=1013,us=1014,Jn=1015,Qn=1016,bc=1017,Tc=1018,to=1020,Iu=35902,Uu=1021,Nu=1022,Pn=1023,Fu=1024,Ou=1025,qs=1026,eo=1027,ua=1028,Ec=1029,ku=1030,wc=1031,Ac=1033,Br=33776,zr=33777,Gr=33778,Hr=33779,Rl=35840,Pl=35841,Dl=35842,Ll=35843,Il=36196,Ul=37492,Nl=37496,Fl=37808,Ol=37809,kl=37810,Bl=37811,zl=37812,Gl=37813,Hl=37814,Wl=37815,Vl=37816,Xl=37817,Zl=37818,Yl=37819,ql=37820,jl=37821,Wr=36492,Kl=36494,$l=36495,Bu=36283,Jl=36284,Ql=36285,tc=36286,im=3200,zu=3201,Cc=0,sm=1,Kn="",an="srgb",no="srgb-linear",Kr="linear",he="srgb",_s=7680,wh=519,om=512,rm=513,am=514,Gu=515,lm=516,cm=517,hm=518,fm=519,ec=35044,nr=35048,Ah="300 es",_i=2e3,$r=2001;class ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ch=1234567;const js=Math.PI/180,Vo=180/Math.PI;function xi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function Rc(n,t){return(n%t+t)%t}function um(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function dm(n,t,e){return n!==t?(e-n)/(t-n):0}function Io(n,t,e){return(1-e)*n+e*t}function pm(n,t,e,i){return Io(n,t,1-Math.exp(-e*i))}function mm(n,t=1){return t-Math.abs(Rc(n,t*2)-t)}function gm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function _m(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function vm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function xm(n,t){return n+Math.random()*(t-n)}function Mm(n){return n*(.5-Math.random())}function ym(n){n!==void 0&&(Ch=n);let t=Ch+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sm(n){return n*js}function bm(n){return n*Vo}function Tm(n){return(n&n-1)===0&&n!==0}function Em(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function wm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Am(n,t,e,i,s){const o=Math.cos,r=Math.sin,l=o(e/2),a=r(e/2),c=o((t+i)/2),f=r((t+i)/2),h=o((t-i)/2),u=r((t-i)/2),g=o((i-t)/2),m=r((i-t)/2);switch(s){case"XYX":n.set(l*f,a*h,a*u,l*c);break;case"YZY":n.set(a*u,l*f,a*h,l*c);break;case"ZXZ":n.set(a*h,a*u,l*f,l*c);break;case"XZX":n.set(l*f,a*m,a*g,l*c);break;case"YXY":n.set(a*g,l*f,a*m,l*c);break;case"ZYZ":n.set(a*m,a*g,l*f,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const se={DEG2RAD:js,RAD2DEG:Vo,generateUUID:xi,clamp:Zt,euclideanModulo:Rc,mapLinear:um,inverseLerp:dm,lerp:Io,damp:pm,pingpong:mm,smoothstep:gm,smootherstep:_m,randInt:vm,randFloat:xm,randFloatSpread:Mm,seededRandom:ym,degToRad:Sm,radToDeg:bm,isPowerOfTwo:Tm,ceilPowerOfTwo:Em,floorPowerOfTwo:wm,setQuaternionFromProperEuler:Am,normalize:fe,denormalize:zn};class yt{constructor(t=0,e=0){yt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,i,s,o,r,l,a,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,l,a,c)}set(t,e,i,s,o,r,l,a,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=o,f[5]=a,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],l=i[3],a=i[6],c=i[1],f=i[4],h=i[7],u=i[2],g=i[5],m=i[8],v=s[0],d=s[3],p=s[6],x=s[1],M=s[4],y=s[7],S=s[2],T=s[5],w=s[8];return o[0]=r*v+l*x+a*S,o[3]=r*d+l*M+a*T,o[6]=r*p+l*y+a*w,o[1]=c*v+f*x+h*S,o[4]=c*d+f*M+h*T,o[7]=c*p+f*y+h*w,o[2]=u*v+g*x+m*S,o[5]=u*d+g*M+m*T,o[8]=u*p+g*y+m*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],l=t[5],a=t[6],c=t[7],f=t[8];return e*r*f-e*l*c-i*o*f+i*l*a+s*o*c-s*r*a}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],l=t[5],a=t[6],c=t[7],f=t[8],h=f*r-l*c,u=l*a-f*o,g=c*o-r*a,m=e*h+i*u+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(s*c-f*i)*v,t[2]=(l*i-s*r)*v,t[3]=u*v,t[4]=(f*e-s*a)*v,t[5]=(s*o-l*e)*v,t[6]=g*v,t[7]=(i*a-c*e)*v,t[8]=(r*e-i*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,l){const a=Math.cos(o),c=Math.sin(o);return this.set(i*a,i*c,-i*(a*r+c*l)+r+t,-s*c,s*a,-s*(-c*r+a*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(ya.makeScale(t,e)),this}rotate(t){return this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ya=new Ht;function Hu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cm(){const n=Jr("canvas");return n.style.display="block",n}const Rh={};function ts(n){n in Rh||(Rh[n]=!0,console.warn(n))}function Rm(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function Pm(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Dm(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ph=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lm(){const n={enabled:!0,workingColorSpace:no,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===he&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===he&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Kr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[no]:{primaries:t,whitePoint:i,transfer:Kr,toXYZ:Ph,fromXYZ:Dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:i,transfer:he,toXYZ:Ph,fromXYZ:Dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}const ee=Lm();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let vs;class Im{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=Jr("canvas")),vs.width=t.width,vs.height=t.height;const i=vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vs}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Mi(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Um=0;class Pc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,l=s.length;r<l;r++)s[r].isDataTexture?o.push(Sa(s[r].image)):o.push(Sa(s[r]))}else o=Sa(s);i.url=o}return e||(t.images[this.uuid]=i),i}}function Sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Im.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nm=0;class en extends ds{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,i=$n,s=$n,o=ln,r=Fi,l=Pn,a=Vn,c=en.DEFAULT_ANISOTROPY,f=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=xi(),this.name="",this.source=new Pc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Al:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Al:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Pu;en.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o;const a=t.elements,c=a[0],f=a[4],h=a[8],u=a[1],g=a[5],m=a[9],v=a[2],d=a[6],p=a[10];if(Math.abs(f-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-d)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+d)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(g+1)/2,S=(p+1)/2,T=(f+u)/4,w=(h+v)/4,A=(m+d)/4;return M>y&&M>S?M<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(M),s=T/i,o=w/i):y>S?y<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),i=T/s,o=A/s):S<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(S),i=w/o,s=A/o),this.set(i,s,o,e),this}let x=Math.sqrt((d-m)*(d-m)+(h-v)*(h-v)+(u-f)*(u-f));return Math.abs(x)<.001&&(x=1),this.x=(d-m)/x,this.y=(h-v)/x,this.z=(u-f)/x,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fm extends ds{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const o=new en(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);o.flipY=!1,o.generateMipmaps=i.generateMipmaps,o.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let l=0;l<r;l++)this.textures[l]=o.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends Fm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Wu extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vu extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,l){let a=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3];const u=o[r+0],g=o[r+1],m=o[r+2],v=o[r+3];if(l===0){t[e+0]=a,t[e+1]=c,t[e+2]=f,t[e+3]=h;return}if(l===1){t[e+0]=u,t[e+1]=g,t[e+2]=m,t[e+3]=v;return}if(h!==v||a!==u||c!==g||f!==m){let d=1-l;const p=a*u+c*g+f*m+h*v,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const S=Math.sqrt(M),T=Math.atan2(S,p*x);d=Math.sin(d*T)/S,l=Math.sin(l*T)/S}const y=l*x;if(a=a*d+u*y,c=c*d+g*y,f=f*d+m*y,h=h*d+v*y,d===1-l){const S=1/Math.sqrt(a*a+c*c+f*f+h*h);a*=S,c*=S,f*=S,h*=S}}t[e]=a,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,o,r){const l=i[s],a=i[s+1],c=i[s+2],f=i[s+3],h=o[r],u=o[r+1],g=o[r+2],m=o[r+3];return t[e]=l*m+f*h+a*g-c*u,t[e+1]=a*m+f*u+c*h-l*g,t[e+2]=c*m+f*g+l*u-a*h,t[e+3]=f*m-l*h-a*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,o=t._z,r=t._order,l=Math.cos,a=Math.sin,c=l(i/2),f=l(s/2),h=l(o/2),u=a(i/2),g=a(s/2),m=a(o/2);switch(r){case"XYZ":this._x=u*f*h+c*g*m,this._y=c*g*h-u*f*m,this._z=c*f*m+u*g*h,this._w=c*f*h-u*g*m;break;case"YXZ":this._x=u*f*h+c*g*m,this._y=c*g*h-u*f*m,this._z=c*f*m-u*g*h,this._w=c*f*h+u*g*m;break;case"ZXY":this._x=u*f*h-c*g*m,this._y=c*g*h+u*f*m,this._z=c*f*m+u*g*h,this._w=c*f*h-u*g*m;break;case"ZYX":this._x=u*f*h-c*g*m,this._y=c*g*h+u*f*m,this._z=c*f*m-u*g*h,this._w=c*f*h+u*g*m;break;case"YZX":this._x=u*f*h+c*g*m,this._y=c*g*h+u*f*m,this._z=c*f*m-u*g*h,this._w=c*f*h-u*g*m;break;case"XZY":this._x=u*f*h-c*g*m,this._y=c*g*h-u*f*m,this._z=c*f*m+u*g*h,this._w=c*f*h+u*g*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],l=e[5],a=e[9],c=e[2],f=e[6],h=e[10],u=i+l+h;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(f-a)*g,this._y=(o-c)*g,this._z=(r-s)*g}else if(i>l&&i>h){const g=2*Math.sqrt(1+i-l-h);this._w=(f-a)/g,this._x=.25*g,this._y=(s+r)/g,this._z=(o+c)/g}else if(l>h){const g=2*Math.sqrt(1+l-i-h);this._w=(o-c)/g,this._x=(s+r)/g,this._y=.25*g,this._z=(a+f)/g}else{const g=2*Math.sqrt(1+h-i-l);this._w=(r-s)/g,this._x=(o+c)/g,this._y=(a+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,o=t._z,r=t._w,l=e._x,a=e._y,c=e._z,f=e._w;return this._x=i*f+r*l+s*c-o*a,this._y=s*f+r*a+o*l-i*c,this._z=o*f+r*c+i*a-s*l,this._w=r*f-i*l-s*a-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,o=this._z,r=this._w;let l=r*t._w+i*t._x+s*t._y+o*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=r,this._x=i,this._y=s,this._z=o,this;const a=1-l*l;if(a<=Number.EPSILON){const g=1-e;return this._w=g*r+e*this._w,this._x=g*i+e*this._x,this._y=g*s+e*this._y,this._z=g*o+e*this._z,this.normalize(),this}const c=Math.sqrt(a),f=Math.atan2(c,l),h=Math.sin((1-e)*f)/c,u=Math.sin(e*f)/c;return this._w=r*h+this._w*u,this._x=i*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,i=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,l=t.z,a=t.w,c=2*(r*s-l*i),f=2*(l*e-o*s),h=2*(o*i-r*e);return this.x=e+a*c+r*h-l*f,this.y=i+a*f+l*c-o*h,this.z=s+a*h+o*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,o=t.z,r=e.x,l=e.y,a=e.z;return this.x=s*a-o*l,this.y=o*r-i*a,this.z=i*l-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ba.copy(this).projectOnVector(t),this.sub(ba)}reflect(t){return this.sub(ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ba=new k,Lh=new Gi;class ps{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,l=o.count;r<l;r++)t.isMesh===!0?t.getVertexPosition(r,Un):Un.fromBufferAttribute(o,r),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ir.copy(i.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(go),sr.subVectors(this.max,go),xs.subVectors(t.a,go),Ms.subVectors(t.b,go),ys.subVectors(t.c,go),Ei.subVectors(Ms,xs),wi.subVectors(ys,Ms),Xi.subVectors(xs,ys);let e=[0,-Ei.z,Ei.y,0,-wi.z,wi.y,0,-Xi.z,Xi.y,Ei.z,0,-Ei.x,wi.z,0,-wi.x,Xi.z,0,-Xi.x,-Ei.y,Ei.x,0,-wi.y,wi.x,0,-Xi.y,Xi.x,0];return!Ta(e,xs,Ms,ys,sr)||(e=[1,0,0,0,1,0,0,0,1],!Ta(e,xs,Ms,ys,sr))?!1:(or.crossVectors(Ei,wi),e=[or.x,or.y,or.z],Ta(e,xs,Ms,ys,sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ri=[new k,new k,new k,new k,new k,new k,new k,new k],Un=new k,ir=new ps,xs=new k,Ms=new k,ys=new k,Ei=new k,wi=new k,Xi=new k,go=new k,sr=new k,or=new k,Zi=new k;function Ta(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Zi.fromArray(n,o);const l=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),a=t.dot(Zi),c=e.dot(Zi),f=i.dot(Zi);if(Math.max(-Math.max(a,c,f),Math.min(a,c,f))>l)return!1}return!0}const Om=new ps,_o=new k,Ea=new k;class co{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Om.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);const e=_o.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_o,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(Ea)),this.expandByPoint(_o.copy(t.center).sub(Ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new k,wa=new k,rr=new k,Ai=new k,Aa=new k,ar=new k,Ca=new k;class Dc{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wa.copy(t).add(e).multiplyScalar(.5),rr.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(wa);const o=t.distanceTo(e)*.5,r=-this.direction.dot(rr),l=Ai.dot(this.direction),a=-Ai.dot(rr),c=Ai.lengthSq(),f=Math.abs(1-r*r);let h,u,g,m;if(f>0)if(h=r*a-l,u=r*l-a,m=o*f,h>=0)if(u>=-m)if(u<=m){const v=1/f;h*=v,u*=v,g=h*(h+r*u+2*l)+u*(r*h+u+2*a)+c}else u=o,h=Math.max(0,-(r*u+l)),g=-h*h+u*(u+2*a)+c;else u=-o,h=Math.max(0,-(r*u+l)),g=-h*h+u*(u+2*a)+c;else u<=-m?(h=Math.max(0,-(-r*o+l)),u=h>0?-o:Math.min(Math.max(-o,-a),o),g=-h*h+u*(u+2*a)+c):u<=m?(h=0,u=Math.min(Math.max(-o,-a),o),g=u*(u+2*a)+c):(h=Math.max(0,-(r*o+l)),u=h>0?o:Math.min(Math.max(-o,-a),o),g=-h*h+u*(u+2*a)+c);else u=r>0?-o:o,h=Math.max(0,-(r*u+l)),g=-h*h+u*(u+2*a)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wa).addScaledVector(rr,u),g}intersectSphere(t,e){ai.subVectors(t.center,this.origin);const i=ai.dot(this.direction),s=ai.dot(ai)-i*i,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),l=i-r,a=i+r;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,l,a;const c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(o=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(o=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),h>=0?(l=(t.min.z-u.z)*h,a=(t.max.z-u.z)*h):(l=(t.max.z-u.z)*h,a=(t.min.z-u.z)*h),i>a||l>s)||((l>i||i!==i)&&(i=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,i,s,o){Aa.subVectors(e,t),ar.subVectors(i,t),Ca.crossVectors(Aa,ar);let r=this.direction.dot(Ca),l;if(r>0){if(s)return null;l=1}else if(r<0)l=-1,r=-r;else return null;Ai.subVectors(this.origin,t);const a=l*this.direction.dot(ar.crossVectors(Ai,ar));if(a<0)return null;const c=l*this.direction.dot(Aa.cross(Ai));if(c<0||a+c>r)return null;const f=-l*Ai.dot(Ca);return f<0?null:this.at(f/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(t,e,i,s,o,r,l,a,c,f,h,u,g,m,v,d){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,l,a,c,f,h,u,g,m,v,d)}set(t,e,i,s,o,r,l,a,c,f,h,u,g,m,v,d){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=o,p[5]=r,p[9]=l,p[13]=a,p[2]=c,p[6]=f,p[10]=h,p[14]=u,p[3]=g,p[7]=m,p[11]=v,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),o=1/Ss.setFromMatrixColumn(t,1).length(),r=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),l=Math.sin(i),a=Math.cos(s),c=Math.sin(s),f=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*f,g=r*h,m=l*f,v=l*h;e[0]=a*f,e[4]=-a*h,e[8]=c,e[1]=g+m*c,e[5]=u-v*c,e[9]=-l*a,e[2]=v-u*c,e[6]=m+g*c,e[10]=r*a}else if(t.order==="YXZ"){const u=a*f,g=a*h,m=c*f,v=c*h;e[0]=u+v*l,e[4]=m*l-g,e[8]=r*c,e[1]=r*h,e[5]=r*f,e[9]=-l,e[2]=g*l-m,e[6]=v+u*l,e[10]=r*a}else if(t.order==="ZXY"){const u=a*f,g=a*h,m=c*f,v=c*h;e[0]=u-v*l,e[4]=-r*h,e[8]=m+g*l,e[1]=g+m*l,e[5]=r*f,e[9]=v-u*l,e[2]=-r*c,e[6]=l,e[10]=r*a}else if(t.order==="ZYX"){const u=r*f,g=r*h,m=l*f,v=l*h;e[0]=a*f,e[4]=m*c-g,e[8]=u*c+v,e[1]=a*h,e[5]=v*c+u,e[9]=g*c-m,e[2]=-c,e[6]=l*a,e[10]=r*a}else if(t.order==="YZX"){const u=r*a,g=r*c,m=l*a,v=l*c;e[0]=a*f,e[4]=v-u*h,e[8]=m*h+g,e[1]=h,e[5]=r*f,e[9]=-l*f,e[2]=-c*f,e[6]=g*h+m,e[10]=u-v*h}else if(t.order==="XZY"){const u=r*a,g=r*c,m=l*a,v=l*c;e[0]=a*f,e[4]=-h,e[8]=c*f,e[1]=u*h+v,e[5]=r*f,e[9]=g*h-m,e[2]=m*h-g,e[6]=l*f,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(km,t,Bm)}lookAt(t,e,i){const s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ci.crossVectors(i,_n),Ci.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ci.crossVectors(i,_n)),Ci.normalize(),lr.crossVectors(_n,Ci),s[0]=Ci.x,s[4]=lr.x,s[8]=_n.x,s[1]=Ci.y,s[5]=lr.y,s[9]=_n.y,s[2]=Ci.z,s[6]=lr.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,o=this.elements,r=i[0],l=i[4],a=i[8],c=i[12],f=i[1],h=i[5],u=i[9],g=i[13],m=i[2],v=i[6],d=i[10],p=i[14],x=i[3],M=i[7],y=i[11],S=i[15],T=s[0],w=s[4],A=s[8],b=s[12],E=s[1],C=s[5],L=s[9],D=s[13],N=s[2],B=s[6],O=s[10],V=s[14],G=s[3],K=s[7],$=s[11],tt=s[15];return o[0]=r*T+l*E+a*N+c*G,o[4]=r*w+l*C+a*B+c*K,o[8]=r*A+l*L+a*O+c*$,o[12]=r*b+l*D+a*V+c*tt,o[1]=f*T+h*E+u*N+g*G,o[5]=f*w+h*C+u*B+g*K,o[9]=f*A+h*L+u*O+g*$,o[13]=f*b+h*D+u*V+g*tt,o[2]=m*T+v*E+d*N+p*G,o[6]=m*w+v*C+d*B+p*K,o[10]=m*A+v*L+d*O+p*$,o[14]=m*b+v*D+d*V+p*tt,o[3]=x*T+M*E+y*N+S*G,o[7]=x*w+M*C+y*B+S*K,o[11]=x*A+M*L+y*O+S*$,o[15]=x*b+M*D+y*V+S*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],l=t[5],a=t[9],c=t[13],f=t[2],h=t[6],u=t[10],g=t[14],m=t[3],v=t[7],d=t[11],p=t[15];return m*(+o*a*h-s*c*h-o*l*u+i*c*u+s*l*g-i*a*g)+v*(+e*a*g-e*c*u+o*r*u-s*r*g+s*c*f-o*a*f)+d*(+e*c*h-e*l*g-o*r*h+i*r*g+o*l*f-i*c*f)+p*(-s*l*f-e*a*h+e*l*u+s*r*h-i*r*u+i*a*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],l=t[5],a=t[6],c=t[7],f=t[8],h=t[9],u=t[10],g=t[11],m=t[12],v=t[13],d=t[14],p=t[15],x=h*d*c-v*u*c+v*a*g-l*d*g-h*a*p+l*u*p,M=m*u*c-f*d*c-m*a*g+r*d*g+f*a*p-r*u*p,y=f*v*c-m*h*c+m*l*g-r*v*g-f*l*p+r*h*p,S=m*h*a-f*v*a-m*l*u+r*v*u+f*l*d-r*h*d,T=e*x+i*M+s*y+o*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return t[0]=x*w,t[1]=(v*u*o-h*d*o-v*s*g+i*d*g+h*s*p-i*u*p)*w,t[2]=(l*d*o-v*a*o+v*s*c-i*d*c-l*s*p+i*a*p)*w,t[3]=(h*a*o-l*u*o-h*s*c+i*u*c+l*s*g-i*a*g)*w,t[4]=M*w,t[5]=(f*d*o-m*u*o+m*s*g-e*d*g-f*s*p+e*u*p)*w,t[6]=(m*a*o-r*d*o-m*s*c+e*d*c+r*s*p-e*a*p)*w,t[7]=(r*u*o-f*a*o+f*s*c-e*u*c-r*s*g+e*a*g)*w,t[8]=y*w,t[9]=(m*h*o-f*v*o-m*i*g+e*v*g+f*i*p-e*h*p)*w,t[10]=(r*v*o-m*l*o+m*i*c-e*v*c-r*i*p+e*l*p)*w,t[11]=(f*l*o-r*h*o-f*i*c+e*h*c+r*i*g-e*l*g)*w,t[12]=S*w,t[13]=(f*v*s-m*h*s+m*i*u-e*v*u-f*i*d+e*h*d)*w,t[14]=(m*l*s-r*v*s-m*i*a+e*v*a+r*i*d-e*l*d)*w,t[15]=(r*h*s-f*l*s+f*i*a-e*h*a-r*i*u+e*l*u)*w,this}scale(t){const e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,l=t.y,a=t.z,c=o*r,f=o*l;return this.set(c*r+i,c*l-s*a,c*a+s*l,0,c*l+s*a,f*l+i,f*a-s*r,0,c*a-s*l,f*a+s*r,o*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,o=e._x,r=e._y,l=e._z,a=e._w,c=o+o,f=r+r,h=l+l,u=o*c,g=o*f,m=o*h,v=r*f,d=r*h,p=l*h,x=a*c,M=a*f,y=a*h,S=i.x,T=i.y,w=i.z;return s[0]=(1-(v+p))*S,s[1]=(g+y)*S,s[2]=(m-M)*S,s[3]=0,s[4]=(g-y)*T,s[5]=(1-(u+p))*T,s[6]=(d+x)*T,s[7]=0,s[8]=(m+M)*w,s[9]=(d-x)*w,s[10]=(1-(u+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let o=Ss.set(s[0],s[1],s[2]).length();const r=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Nn.copy(this);const c=1/o,f=1/r,h=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=f,Nn.elements[5]*=f,Nn.elements[6]*=f,Nn.elements[8]*=h,Nn.elements[9]*=h,Nn.elements[10]*=h,e.setFromRotationMatrix(Nn),i.x=o,i.y=r,i.z=l,this}makePerspective(t,e,i,s,o,r,l=_i){const a=this.elements,c=2*o/(e-t),f=2*o/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s);let g,m;if(l===_i)g=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(l===$r)g=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=c,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=f,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=g,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,i,s,o,r,l=_i){const a=this.elements,c=1/(e-t),f=1/(i-s),h=1/(r-o),u=(e+t)*c,g=(i+s)*f;let m,v;if(l===_i)m=(r+o)*h,v=-2*h;else if(l===$r)m=o*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-u,a[1]=0,a[5]=2*f,a[9]=0,a[13]=-g,a[2]=0,a[6]=0,a[10]=v,a[14]=-m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ss=new k,Nn=new Jt,km=new k(0,0,0),Bm=new k(1,1,1),Ci=new k,lr=new k,_n=new k,Ih=new Jt,Uh=new Gi;class Xn{constructor(t=0,e=0,i=0,s=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,o=s[0],r=s[4],l=s[8],a=s[1],c=s[5],f=s[9],h=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(a,o));break;case"ZYX":this._y=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(a,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-f,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class Xu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zm=0;const Nh=new k,bs=new Gi,li=new Jt,cr=new k,vo=new k,Gm=new k,Hm=new Gi,Fh=new k(1,0,0),Oh=new k(0,1,0),kh=new k(0,0,1),Bh={type:"added"},Wm={type:"removed"},Ts={type:"childadded",child:null},Ra={type:"childremoved",child:null};class De extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new k,e=new Xn,i=new Gi,s=new k(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Ht}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Fh,t)}rotateY(t){return this.rotateOnAxis(Oh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Nh.copy(t).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fh,t)}translateY(t){return this.translateOnAxis(Oh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?cr.copy(t):cr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(vo,cr,this.up):li.lookAt(cr,vo,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(li),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wm),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,Gm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Hm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const a=l.shapes;if(Array.isArray(a))for(let c=0,f=a.length;c<f;c++){const h=a[c];o(t.shapes,h)}else o(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(o(t.materials,this.material[a]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const a=this.animations[l];s.animations.push(o(t.animations,a))}}if(e){const l=r(t.geometries),a=r(t.materials),c=r(t.textures),f=r(t.images),h=r(t.shapes),u=r(t.skeletons),g=r(t.animations),m=r(t.nodes);l.length>0&&(i.geometries=l),a.length>0&&(i.materials=a),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),g.length>0&&(i.animations=g),m.length>0&&(i.nodes=m)}return i.object=s,i;function r(l){const a=[];for(const c in l){const f=l[c];delete f.metadata,a.push(f)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}De.DEFAULT_UP=new k(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new k,ci=new k,Pa=new k,hi=new k,Es=new k,ws=new k,zh=new k,Da=new k,La=new k,Ia=new k,Ua=new de,Na=new de,Fa=new de;class yn{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Fn.subVectors(s,e),ci.subVectors(i,e),Pa.subVectors(t,e);const r=Fn.dot(Fn),l=Fn.dot(ci),a=Fn.dot(Pa),c=ci.dot(ci),f=ci.dot(Pa),h=r*c-l*l;if(h===0)return o.set(0,0,0),null;const u=1/h,g=(c*a-l*f)*u,m=(r*f-l*a)*u;return o.set(1-g-m,m,g)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,i,s,o,r,l,a){return this.getBarycoord(t,e,i,s,hi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(o,hi.x),a.addScaledVector(r,hi.y),a.addScaledVector(l,hi.z),a)}static getInterpolatedAttribute(t,e,i,s,o,r){return Ua.setScalar(0),Na.setScalar(0),Fa.setScalar(0),Ua.fromBufferAttribute(t,e),Na.fromBufferAttribute(t,i),Fa.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ua,o.x),r.addScaledVector(Na,o.y),r.addScaledVector(Fa,o.z),r}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),ci.subVectors(t,e),Fn.cross(ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Fn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return yn.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,o=this.c;let r,l;Es.subVectors(s,i),ws.subVectors(o,i),Da.subVectors(t,i);const a=Es.dot(Da),c=ws.dot(Da);if(a<=0&&c<=0)return e.copy(i);La.subVectors(t,s);const f=Es.dot(La),h=ws.dot(La);if(f>=0&&h<=f)return e.copy(s);const u=a*h-f*c;if(u<=0&&a>=0&&f<=0)return r=a/(a-f),e.copy(i).addScaledVector(Es,r);Ia.subVectors(t,o);const g=Es.dot(Ia),m=ws.dot(Ia);if(m>=0&&g<=m)return e.copy(o);const v=g*c-a*m;if(v<=0&&c>=0&&m<=0)return l=c/(c-m),e.copy(i).addScaledVector(ws,l);const d=f*m-g*h;if(d<=0&&h-f>=0&&g-m>=0)return zh.subVectors(o,s),l=(h-f)/(h-f+(g-m)),e.copy(s).addScaledVector(zh,l);const p=1/(d+v+u);return r=v*p,l=u*p,e.copy(i).addScaledVector(Es,r).addScaledVector(ws,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Oa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class At{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ee.workingColorSpace){if(t=Rc(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Oa(r,o,t+1/3),this.g=Oa(r,o,t),this.b=Oa(r,o,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=an){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],l=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){const i=Zu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return ee.fromWorkingColorSpace(Qe.copy(this),t),Math.round(Zt(Qe.r*255,0,255))*65536+Math.round(Zt(Qe.g*255,0,255))*256+Math.round(Zt(Qe.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Qe.copy(this),e);const i=Qe.r,s=Qe.g,o=Qe.b,r=Math.max(i,s,o),l=Math.min(i,s,o);let a,c;const f=(l+r)/2;if(l===r)a=0,c=0;else{const h=r-l;switch(c=f<=.5?h/(r+l):h/(2-r-l),r){case i:a=(s-o)/h+(s<o?6:0);break;case s:a=(o-i)/h+2;break;case o:a=(i-s)/h+4;break}a/=6}return t.h=a,t.s=c,t.l=f,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=an){ee.fromWorkingColorSpace(Qe.copy(this),t);const e=Qe.r,i=Qe.g,s=Qe.b;return t!==an?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(hr);const i=Io(Ri.h,hr.h,e),s=Io(Ri.s,hr.s,e),o=Io(Ri.l,hr.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qe=new At;At.NAMES=Zu;let Vm=0;class Hi extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Ys,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=_l,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gl&&(i.blendSrc=this.blendSrc),this.blendDst!==_l&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const r=[];for(const l in o){const a=o[l];delete a.metadata,r.push(a)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class xn extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new k,fr=new yt;let Xm=0;class fn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ec,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),o=fe(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ec&&(t.usage=this.usage),t}}class Zm extends fn{constructor(t,e,i){super(new Int8Array(t),e,i)}}class Yu extends fn{constructor(t,e,i){super(new Uint8Array(t),e,i)}}class Ym extends fn{constructor(t,e,i){super(new Int16Array(t),e,i)}}class qu extends fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ju extends fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Fe extends fn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let qm=0;const En=new Jt,ka=new De,As=new k,vn=new ps,xo=new ps,Ze=new k;class un extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?ju:qu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Ht().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,i){return En.makeTranslation(t,e,i),this.applyMatrix4(En),this}scale(t,e,i){return En.makeScale(t,e,i),this.applyMatrix4(En),this}lookAt(t){return ka.lookAt(t),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Fe(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const o=e[i];vn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const l=e[o];xo.setFromBufferAttribute(l),this.morphTargetsRelative?(Ze.addVectors(vn.min,xo.min),vn.expandByPoint(Ze),Ze.addVectors(vn.max,xo.max),vn.expandByPoint(Ze)):(vn.expandByPoint(xo.min),vn.expandByPoint(xo.max))}vn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)Ze.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Ze));if(e)for(let o=0,r=e.length;o<r;o++){const l=e[o],a=this.morphTargetsRelative;for(let c=0,f=l.count;c<f;c++)Ze.fromBufferAttribute(l,c),a&&(As.fromBufferAttribute(t,c),Ze.add(As)),s=Math.max(s,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),l=[],a=[];for(let A=0;A<i.count;A++)l[A]=new k,a[A]=new k;const c=new k,f=new k,h=new k,u=new yt,g=new yt,m=new yt,v=new k,d=new k;function p(A,b,E){c.fromBufferAttribute(i,A),f.fromBufferAttribute(i,b),h.fromBufferAttribute(i,E),u.fromBufferAttribute(o,A),g.fromBufferAttribute(o,b),m.fromBufferAttribute(o,E),f.sub(c),h.sub(c),g.sub(u),m.sub(u);const C=1/(g.x*m.y-m.x*g.y);isFinite(C)&&(v.copy(f).multiplyScalar(m.y).addScaledVector(h,-g.y).multiplyScalar(C),d.copy(h).multiplyScalar(g.x).addScaledVector(f,-m.x).multiplyScalar(C),l[A].add(v),l[b].add(v),l[E].add(v),a[A].add(d),a[b].add(d),a[E].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,b=x.length;A<b;++A){const E=x[A],C=E.start,L=E.count;for(let D=C,N=C+L;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new k,y=new k,S=new k,T=new k;function w(A){S.fromBufferAttribute(s,A),T.copy(S);const b=l[A];M.copy(b),M.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(T,b);const C=y.dot(a[A])<0?-1:1;r.setXYZW(A,M.x,M.y,M.z,C)}for(let A=0,b=x.length;A<b;++A){const E=x[A],C=E.start,L=E.count;for(let D=C,N=C+L;D<N;D+=3)w(t.getX(D+0)),w(t.getX(D+1)),w(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,g=i.count;u<g;u++)i.setXYZ(u,0,0,0);const s=new k,o=new k,r=new k,l=new k,a=new k,c=new k,f=new k,h=new k;if(t)for(let u=0,g=t.count;u<g;u+=3){const m=t.getX(u+0),v=t.getX(u+1),d=t.getX(u+2);s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,d),f.subVectors(r,o),h.subVectors(s,o),f.cross(h),l.fromBufferAttribute(i,m),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,d),l.add(f),a.add(f),c.add(f),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),f.subVectors(r,o),h.subVectors(s,o),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(l,a){const c=l.array,f=l.itemSize,h=l.normalized,u=new c.constructor(a.length*f);let g=0,m=0;for(let v=0,d=a.length;v<d;v++){l.isInterleavedBufferAttribute?g=a[v]*l.data.stride+l.offset:g=a[v]*f;for(let p=0;p<f;p++)u[m++]=c[g++]}return new fn(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new un,i=this.index.array,s=this.attributes;for(const l in s){const a=s[l],c=t(a,i);e.setAttribute(l,c)}const o=this.morphAttributes;for(const l in o){const a=[],c=o[l];for(let f=0,h=c.length;f<h;f++){const u=c[f],g=t(u,i);a.push(g)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let l=0,a=r.length;l<a;l++){const c=r[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const a=this.parameters;for(const c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const a in i){const c=i[a];t.data.attributes[a]=c.toJSON(t.data)}const s={};let o=!1;for(const a in this.morphAttributes){const c=this.morphAttributes[a],f=[];for(let h=0,u=c.length;h<u;h++){const g=c[h];f.push(g.toJSON(t.data))}f.length>0&&(s[a]=f,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const o=t.morphAttributes;for(const c in o){const f=[],h=o[c];for(let u=0,g=h.length;u<g;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,f=r.length;c<f;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gh=new Jt,Yi=new Dc,ur=new co,Hh=new k,dr=new k,pr=new k,mr=new k,Ba=new k,gr=new k,Wh=new k,_r=new k;class Ne extends De{constructor(t=new un,e=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(o&&l){gr.set(0,0,0);for(let a=0,c=o.length;a<c;a++){const f=l[a],h=o[a];f!==0&&(Ba.fromBufferAttribute(h,t),r?gr.addScaledVector(Ba,f):gr.addScaledVector(Ba.sub(e),f))}e.add(gr)}return e}raycast(t,e){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere),ur.applyMatrix4(o),Yi.copy(t.ray).recast(t.near),!(ur.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ur,Hh)===null||Yi.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(Gh.copy(o).invert(),Yi.copy(t.ray).applyMatrix4(Gh),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,i){let s;const o=this.geometry,r=this.material,l=o.index,a=o.attributes.position,c=o.attributes.uv,f=o.attributes.uv1,h=o.attributes.normal,u=o.groups,g=o.drawRange;if(l!==null)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const d=u[m],p=r[d.materialIndex],x=Math.max(d.start,g.start),M=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let y=x,S=M;y<S;y+=3){const T=l.getX(y),w=l.getX(y+1),A=l.getX(y+2);s=vr(this,p,t,i,c,f,h,T,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const m=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let d=m,p=v;d<p;d+=3){const x=l.getX(d),M=l.getX(d+1),y=l.getX(d+2);s=vr(this,r,t,i,c,f,h,x,M,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const d=u[m],p=r[d.materialIndex],x=Math.max(d.start,g.start),M=Math.min(a.count,Math.min(d.start+d.count,g.start+g.count));for(let y=x,S=M;y<S;y+=3){const T=y,w=y+1,A=y+2;s=vr(this,p,t,i,c,f,h,T,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const m=Math.max(0,g.start),v=Math.min(a.count,g.start+g.count);for(let d=m,p=v;d<p;d+=3){const x=d,M=d+1,y=d+2;s=vr(this,r,t,i,c,f,h,x,M,y),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function jm(n,t,e,i,s,o,r,l){let a;if(t.side===cn?a=i.intersectTriangle(r,o,s,!0,l):a=i.intersectTriangle(s,o,r,t.side===zi,l),a===null)return null;_r.copy(l),_r.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:n}}function vr(n,t,e,i,s,o,r,l,a,c){n.getVertexPosition(l,dr),n.getVertexPosition(a,pr),n.getVertexPosition(c,mr);const f=jm(n,t,e,i,dr,pr,mr,Wh);if(f){const h=new k;yn.getBarycoord(Wh,dr,pr,mr,h),s&&(f.uv=yn.getInterpolatedAttribute(s,l,a,c,h,new yt)),o&&(f.uv1=yn.getInterpolatedAttribute(o,l,a,c,h,new yt)),r&&(f.normal=yn.getInterpolatedAttribute(r,l,a,c,h,new k),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a:l,b:a,c,normal:new k,materialIndex:0};yn.getNormal(dr,pr,mr,u.normal),f.face=u,f.barycoord=h}return f}class ti extends un{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};const l=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const a=[],c=[],f=[],h=[];let u=0,g=0;m("z","y","x",-1,-1,i,e,t,r,o,0),m("z","y","x",1,-1,i,e,-t,r,o,1),m("x","z","y",1,1,t,i,e,s,r,2),m("x","z","y",1,-1,t,i,-e,s,r,3),m("x","y","z",1,-1,t,e,i,s,o,4),m("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(a),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(f,3)),this.setAttribute("uv",new Fe(h,2));function m(v,d,p,x,M,y,S,T,w,A,b){const E=y/w,C=S/A,L=y/2,D=S/2,N=T/2,B=w+1,O=A+1;let V=0,G=0;const K=new k;for(let $=0;$<O;$++){const tt=$*C-D;for(let ht=0;ht<B;ht++){const ft=ht*E-L;K[v]=ft*x,K[d]=tt*M,K[p]=N,c.push(K.x,K.y,K.z),K[v]=0,K[d]=0,K[p]=T>0?1:-1,f.push(K.x,K.y,K.z),h.push(ht/w),h.push(1-$/A),V+=1}}for(let $=0;$<A;$++)for(let tt=0;tt<w;tt++){const ht=u+tt+B*$,ft=u+tt+B*($+1),q=u+(tt+1)+B*($+1),st=u+(tt+1)+B*$;a.push(ht,ft,st),a.push(ft,q,st),G+=6}l.addGroup(g,G,b),g+=G,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function io(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function rn(n){const t={};for(let e=0;e<n.length;e++){const i=io(n[e]);for(const s in i)t[s]=i[s]}return t}function Km(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ku(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Xo={clone:io,merge:rn};var $m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=io(t.uniforms),this.uniformsGroups=Km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class $u extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new k,Vh=new yt,Xh=new yt;class Mn extends $u{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Vh,Xh),e.subVectors(Xh,Vh)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(js*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const a=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/a,e-=r.offsetY*i/c,s*=r.width/a,i*=r.height/c}const l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Cs=-90,Rs=1;class Qm extends De{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(Cs,Rs,t,e);s.layers=this.layers,this.add(s);const o=new Mn(Cs,Rs,t,e);o.layers=this.layers,this.add(o);const r=new Mn(Cs,Rs,t,e);r.layers=this.layers,this.add(r);const l=new Mn(Cs,Rs,t,e);l.layers=this.layers,this.add(l);const a=new Mn(Cs,Rs,t,e);a.layers=this.layers,this.add(a);const c=new Mn(Cs,Rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,l,a]=e;for(const c of e)this.remove(c);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,l,a,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,o),t.setRenderTarget(i,1,s),t.render(e,r),t.setRenderTarget(i,2,s),t.render(e,l),t.setRenderTarget(i,3,s),t.render(e,a),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,f),t.setRenderTarget(h,u,g),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Ju extends en{constructor(t,e,i,s,o,r,l,a,c,f){t=t!==void 0?t:[],e=e!==void 0?e:Js,super(t,e,i,s,o,r,l,a,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class t0 extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ju(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ti(5,5,5),o=new Ke({name:"CubemapFromEquirect",uniforms:io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:vi});o.uniforms.tEquirect.value=e;const r=new Ne(s,o),l=e.minFilter;return e.minFilter===Fi&&(e.minFilter=ln),new Qm(1,10,this).update(t,r),e.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}}class Hn extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const e0={type:"move"};class za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null;const l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const d=e.getJointPose(v,i),p=this._getHandJoint(c,v);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),g=.02,m=.005;c.inputState.pinching&&u>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Lc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new Lc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qu extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class n0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ec,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new k;class Qr{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=zn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),o=fe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class td extends Hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ps;const Mo=new k,Ds=new k,Ls=new k,Is=new yt,yo=new yt,ed=new Jt,xr=new k,So=new k,Mr=new k,Zh=new yt,Ga=new yt,Yh=new yt;class i0 extends De{constructor(t=new td){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new un;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new n0(e,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new Qr(i,3,0,!1)),Ps.setAttribute("uv",new Qr(i,2,3,!1))}this.geometry=Ps,this.material=t,this.center=new yt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),ed.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ls.z);const i=this.material.rotation;let s,o;i!==0&&(o=Math.cos(i),s=Math.sin(i));const r=this.center;yr(xr.set(-.5,-.5,0),Ls,r,Ds,s,o),yr(So.set(.5,-.5,0),Ls,r,Ds,s,o),yr(Mr.set(.5,.5,0),Ls,r,Ds,s,o),Zh.set(0,0),Ga.set(1,0),Yh.set(1,1);let l=t.ray.intersectTriangle(xr,So,Mr,!1,Mo);if(l===null&&(yr(So.set(-.5,.5,0),Ls,r,Ds,s,o),Ga.set(0,1),l=t.ray.intersectTriangle(xr,Mr,So,!1,Mo),l===null))return;const a=t.ray.origin.distanceTo(Mo);a<t.near||a>t.far||e.push({distance:a,point:Mo.clone(),uv:yn.getInterpolation(Mo,xr,So,Mr,Zh,Ga,Yh,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function yr(n,t,e,i,s,o){Is.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(yo.x=o*Is.x-s*Is.y,yo.y=s*Is.x+o*Is.y):yo.copy(Is),n.copy(t),n.x+=yo.x,n.y+=yo.y,n.applyMatrix4(ed)}class Ic extends en{constructor(t=null,e=1,i=1,s,o,r,l,a,c=hn,f=hn,h,u){super(null,r,l,a,c,f,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qh extends fn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Us=new Jt,jh=new Jt,Sr=[],Kh=new ps,s0=new Jt,bo=new Ne,To=new co;class es extends Ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ps),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),Kh.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Kh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new co),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),To.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let l=0;l<i.length;l++)i[l]=s[r+l]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(i),t.ray.intersectsSphere(To)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Us),jh.multiplyMatrices(i,Us),bo.matrixWorld=jh,bo.raycast(t,Sr);for(let r=0,l=Sr.length;r<l;r++){const a=Sr[r];a.instanceId=o,a.object=this,e.push(a)}Sr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new qh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ic(new Float32Array(s*this.count),s,this.count,ua,Jn));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const l=this.geometry.morphTargetsRelative?1:1-r,a=s*t;o[a]=l,o.set(i,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ha=new k,o0=new k,r0=new Ht;class Ui{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Ha.subVectors(i,e).cross(o0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ha),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||r0.getNormalMatrix(t),s=this.coplanarPoint(Ha).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new co,br=new k;class Uc{constructor(t=new Ui,e=new Ui,i=new Ui,s=new Ui,o=new Ui,r=new Ui){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(o),l[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i){const i=this.planes,s=t.elements,o=s[0],r=s[1],l=s[2],a=s[3],c=s[4],f=s[5],h=s[6],u=s[7],g=s[8],m=s[9],v=s[10],d=s[11],p=s[12],x=s[13],M=s[14],y=s[15];if(i[0].setComponents(a-o,u-c,d-g,y-p).normalize(),i[1].setComponents(a+o,u+c,d+g,y+p).normalize(),i[2].setComponents(a+r,u+f,d+m,y+x).normalize(),i[3].setComponents(a-r,u-f,d-m,y-x).normalize(),i[4].setComponents(a-l,u-h,d-v,y-M).normalize(),e===_i)i[5].setComponents(a+l,u+h,d+v,y+M).normalize();else if(e===$r)i[5].setComponents(l,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){return qi.center.set(0,0,0),qi.radius=.7071067811865476,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(br.x=s.normal.x>0?t.max.x:t.min.x,br.y=s.normal.y>0?t.max.y:t.min.y,br.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(br)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nd extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ta=new k,ea=new k,$h=new Jt,Eo=new Dc,Tr=new co,Wa=new k,Jh=new k;class a0 extends De{constructor(t=new un,e=new nd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)ta.fromBufferAttribute(e,s-1),ea.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new Fe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(s),Tr.radius+=o,t.ray.intersectsSphere(Tr)===!1)return;$h.copy(s).invert(),Eo.copy(t.ray).applyMatrix4($h);const l=o/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){const g=Math.max(0,r.start),m=Math.min(f.count,r.start+r.count);for(let v=g,d=m-1;v<d;v+=c){const p=f.getX(v),x=f.getX(v+1),M=Er(this,t,Eo,a,p,x,v);M&&e.push(M)}if(this.isLineLoop){const v=f.getX(m-1),d=f.getX(g),p=Er(this,t,Eo,a,v,d,m-1);p&&e.push(p)}}else{const g=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let v=g,d=m-1;v<d;v+=c){const p=Er(this,t,Eo,a,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Er(this,t,Eo,a,m-1,g,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}}function Er(n,t,e,i,s,o,r){const l=n.geometry.attributes.position;if(ta.fromBufferAttribute(l,s),ea.fromBufferAttribute(l,o),e.distanceSqToSegment(ta,ea,Wa,Jh)>i)return;Wa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Wa);if(!(c<t.near||c>t.far))return{distance:c,point:Jh.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Qh=new k,tf=new k;class l0 extends a0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)Qh.fromBufferAttribute(e,s),tf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Qh.distanceTo(tf);t.setAttribute("lineDistance",new Fe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Nc extends en{constructor(t,e,i,s,o,r,l,a,c){super(t,e,i,s,o,r,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class id extends en{constructor(t,e,i,s,o,r,l,a,c,f=qs){if(f!==qs&&f!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===qs&&(i=us),i===void 0&&f===eo&&(i=to),super(null,s,o,r,l,a,f,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=l!==void 0?l:hn,this.minFilter=a!==void 0?a:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fc extends un{constructor(t=1,e=1,i=1,s=32,o=1,r=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:l,thetaLength:a};const c=this;s=Math.floor(s),o=Math.floor(o);const f=[],h=[],u=[],g=[];let m=0;const v=[],d=i/2;let p=0;x(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new Fe(h,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(g,2));function x(){const y=new k,S=new k;let T=0;const w=(e-t)/i;for(let A=0;A<=o;A++){const b=[],E=A/o,C=E*(e-t)+t;for(let L=0;L<=s;L++){const D=L/s,N=D*a+l,B=Math.sin(N),O=Math.cos(N);S.x=C*B,S.y=-E*i+d,S.z=C*O,h.push(S.x,S.y,S.z),y.set(B,w,O).normalize(),u.push(y.x,y.y,y.z),g.push(D,1-E),b.push(m++)}v.push(b)}for(let A=0;A<s;A++)for(let b=0;b<o;b++){const E=v[b][A],C=v[b+1][A],L=v[b+1][A+1],D=v[b][A+1];(t>0||b!==0)&&(f.push(E,C,D),T+=3),(e>0||b!==o-1)&&(f.push(C,L,D),T+=3)}c.addGroup(p,T,0),p+=T}function M(y){const S=m,T=new yt,w=new k;let A=0;const b=y===!0?t:e,E=y===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,d*E,0),u.push(0,E,0),g.push(.5,.5),m++;const C=m;for(let L=0;L<=s;L++){const N=L/s*a+l,B=Math.cos(N),O=Math.sin(N);w.x=b*O,w.y=d*E,w.z=b*B,h.push(w.x,w.y,w.z),u.push(0,E,0),T.x=B*.5+.5,T.y=O*.5*E+.5,g.push(T.x,T.y),m++}for(let L=0;L<s;L++){const D=S+L,N=C+L;y===!0?f.push(N,N+1,D):f.push(N+1,N,D),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const wr=new k,Ar=new k,Va=new k,Cr=new yn;class c0 extends un{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),o=Math.cos(js*e),r=t.getIndex(),l=t.getAttribute("position"),a=r?r.count:l.count,c=[0,0,0],f=["a","b","c"],h=new Array(3),u={},g=[];for(let m=0;m<a;m+=3){r?(c[0]=r.getX(m),c[1]=r.getX(m+1),c[2]=r.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:v,b:d,c:p}=Cr;if(v.fromBufferAttribute(l,c[0]),d.fromBufferAttribute(l,c[1]),p.fromBufferAttribute(l,c[2]),Cr.getNormal(Va),h[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,h[1]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let x=0;x<3;x++){const M=(x+1)%3,y=h[x],S=h[M],T=Cr[f[x]],w=Cr[f[M]],A=`${y}_${S}`,b=`${S}_${y}`;b in u&&u[b]?(Va.dot(u[b].normal)<=o&&(g.push(T.x,T.y,T.z),g.push(w.x,w.y,w.z)),u[b]=null):A in u||(u[A]={index0:c[x],index1:c[M],normal:Va.clone()})}}for(const m in u)if(u[m]){const{index0:v,index1:d}=u[m];wr.fromBufferAttribute(l,v),Ar.fromBufferAttribute(l,d),g.push(wr.x,wr.y,wr.z),g.push(Ar.x,Ar.y,Ar.z)}this.setAttribute("position",new Fe(g,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ho extends un{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const o=t/2,r=e/2,l=Math.floor(i),a=Math.floor(s),c=l+1,f=a+1,h=t/l,u=e/a,g=[],m=[],v=[],d=[];for(let p=0;p<f;p++){const x=p*u-r;for(let M=0;M<c;M++){const y=M*h-o;m.push(y,-x,0),v.push(0,0,1),d.push(M/l),d.push(1-p/a)}}for(let p=0;p<a;p++)for(let x=0;x<l;x++){const M=x+c*p,y=x+c*(p+1),S=x+1+c*(p+1),T=x+1+c*p;g.push(M,y,T),g.push(y,S,T)}this.setIndex(g),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ho(t.width,t.height,t.widthSegments,t.heightSegments)}}class na extends un{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const a=Math.min(r+l,Math.PI);let c=0;const f=[],h=new k,u=new k,g=[],m=[],v=[],d=[];for(let p=0;p<=i;p++){const x=[],M=p/i;let y=0;p===0&&r===0?y=.5/e:p===i&&a===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){const T=S/e;h.x=-t*Math.cos(s+T*o)*Math.sin(r+M*l),h.y=t*Math.cos(r+M*l),h.z=t*Math.sin(s+T*o)*Math.sin(r+M*l),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),d.push(T+y,1-M),x.push(c++)}f.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const M=f[p][x+1],y=f[p][x],S=f[p+1][x],T=f[p+1][x+1];(p!==0||r>0)&&g.push(M,y,T),(p!==i-1||a<Math.PI)&&g.push(y,S,T)}this.setIndex(g),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(v,3)),this.setAttribute("uv",new Fe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class h0 extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bi extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nc extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sd extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class f0 extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Oc extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class u0 extends Oc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Xa=new Jt,ef=new k,nf=new k;class od{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uc,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ef.setFromMatrixPosition(t.matrixWorld),e.position.copy(ef),nf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nf),e.updateMatrixWorld(),Xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const sf=new Jt,wo=new k,Za=new k;class d0 extends od{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new yt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,o=t.distance||i.far;o!==i.far&&(i.far=o,i.updateProjectionMatrix()),wo.setFromMatrixPosition(t.matrixWorld),i.position.copy(wo),Za.copy(i.position),Za.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Za),i.updateMatrixWorld(),s.makeTranslation(-wo.x,-wo.y,-wo.z),sf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sf)}}class p0 extends Oc{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new d0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class kc extends $u{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-t,r=i+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,l-=f*this.view.offsetY,a=l-f*this.view.height}this.projectionMatrix.makeOrthographic(o,r,l,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class m0 extends od{constructor(){super(new kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class of extends Oc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new m0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class g0 extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class _0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=rf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=rf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function rf(){return performance.now()}class af{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class v0 extends ds{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function lf(n,t,e,i){const s=x0(i);switch(e){case Uu:return n*t;case Fu:return n*t;case Ou:return n*t*2;case ua:return n*t/s.components*s.byteLength;case Ec:return n*t/s.components*s.byteLength;case ku:return n*t*2/s.components*s.byteLength;case wc:return n*t*2/s.components*s.byteLength;case Nu:return n*t*3/s.components*s.byteLength;case Pn:return n*t*4/s.components*s.byteLength;case Ac:return n*t*4/s.components*s.byteLength;case Br:case zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Ll:return Math.max(n,16)*Math.max(t,8)/4;case Rl:case Dl:return Math.max(n,8)*Math.max(t,8)/2;case Il:case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wr:case Kl:case $l:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bu:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ql:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x0(n){switch(n){case Vn:case Du:return{byteLength:1,components:1};case Wo:case Lu:case Qn:return{byteLength:2,components:1};case bc:case Tc:return{byteLength:2,components:4};case us:case Sc:case Jn:return{byteLength:4,components:1};case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function rd(){let n=null,t=!1,e=null,i=null;function s(o,r){e(o,r),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function M0(n){const t=new WeakMap;function e(l,a){const c=l.array,f=l.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(a,u),n.bufferData(a,c,f),l.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,a,c){const f=a.array,h=a.updateRanges;if(n.bindBuffer(c,l),h.length===0)n.bufferSubData(c,0,f);else{h.sort((g,m)=>g.start-m.start);let u=0;for(let g=1;g<h.length;g++){const m=h[u],v=h[g];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let g=0,m=h.length;g<m;g++){const v=h[g];n.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const a=t.get(l);a&&(n.deleteBuffer(a.buffer),t.delete(l))}function r(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=t.get(l);if(c===void 0)t.set(l,e(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,a),c.version=l.version}}return{get:s,remove:o,update:r}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,U0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,N0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,V0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Z0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,d1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,x1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,M1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,P1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,B1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,W1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,V1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,og=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ug=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ag=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ig=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ug=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ng=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Og=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Bg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Gg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Xg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vt={alphahash_fragment:y0,alphahash_pars_fragment:S0,alphamap_fragment:b0,alphamap_pars_fragment:T0,alphatest_fragment:E0,alphatest_pars_fragment:w0,aomap_fragment:A0,aomap_pars_fragment:C0,batching_pars_vertex:R0,batching_vertex:P0,begin_vertex:D0,beginnormal_vertex:L0,bsdfs:I0,iridescence_fragment:U0,bumpmap_pars_fragment:N0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:B0,color_fragment:z0,color_pars_fragment:G0,color_pars_vertex:H0,color_vertex:W0,common:V0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:Y0,displacementmap_vertex:q0,emissivemap_fragment:j0,emissivemap_pars_fragment:K0,colorspace_fragment:$0,colorspace_pars_fragment:J0,envmap_fragment:Q0,envmap_common_pars_fragment:t1,envmap_pars_fragment:e1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:d1,envmap_vertex:i1,fog_vertex:s1,fog_pars_vertex:o1,fog_fragment:r1,fog_pars_fragment:a1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:h1,lights_lambert_pars_fragment:f1,lights_pars_begin:u1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:_1,lights_physical_fragment:v1,lights_physical_pars_fragment:x1,lights_fragment_begin:M1,lights_fragment_maps:y1,lights_fragment_end:S1,logdepthbuf_fragment:b1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:E1,logdepthbuf_vertex:w1,map_fragment:A1,map_pars_fragment:C1,map_particle_fragment:R1,map_particle_pars_fragment:P1,metalnessmap_fragment:D1,metalnessmap_pars_fragment:L1,morphinstance_vertex:I1,morphcolor_vertex:U1,morphnormal_vertex:N1,morphtarget_pars_vertex:F1,morphtarget_vertex:O1,normal_fragment_begin:k1,normal_fragment_maps:B1,normal_pars_fragment:z1,normal_pars_vertex:G1,normal_vertex:H1,normalmap_pars_fragment:W1,clearcoat_normal_fragment_begin:V1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:Z1,iridescence_pars_fragment:Y1,opaque_fragment:q1,packing:j1,premultiplied_alpha_fragment:K1,project_vertex:$1,dithering_fragment:J1,dithering_pars_fragment:Q1,roughnessmap_fragment:tg,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:og,skinbase_vertex:rg,skinning_pars_vertex:ag,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:fg,tonemapping_fragment:ug,tonemapping_pars_fragment:dg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:_g,uv_vertex:vg,worldpos_vertex:xg,background_vert:Mg,background_frag:yg,backgroundCube_vert:Sg,backgroundCube_frag:bg,cube_vert:Tg,cube_frag:Eg,depth_vert:wg,depth_frag:Ag,distanceRGBA_vert:Cg,distanceRGBA_frag:Rg,equirect_vert:Pg,equirect_frag:Dg,linedashed_vert:Lg,linedashed_frag:Ig,meshbasic_vert:Ug,meshbasic_frag:Ng,meshlambert_vert:Fg,meshlambert_frag:Og,meshmatcap_vert:kg,meshmatcap_frag:Bg,meshnormal_vert:zg,meshnormal_frag:Gg,meshphong_vert:Hg,meshphong_frag:Wg,meshphysical_vert:Vg,meshphysical_frag:Xg,meshtoon_vert:Zg,meshtoon_frag:Yg,points_vert:qg,points_frag:jg,shadow_vert:Kg,shadow_frag:$g,sprite_vert:Jg,sprite_frag:Qg},pt={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},qn={basic:{uniforms:rn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:rn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new At(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:rn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:rn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:rn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new At(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:rn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:rn([pt.points,pt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:rn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:rn([pt.common,pt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:rn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:rn([pt.sprite,pt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:rn([pt.common,pt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:rn([pt.lights,pt.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};qn.physical={uniforms:rn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Rr={r:0,b:0,g:0},ji=new Xn,t_=new Jt;function e_(n,t,e,i,s,o,r){const l=new At(0);let a=o===!0?0:1,c,f,h=null,u=0,g=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1;const S=m(M);S===null?p(l,a):S&&S.isColor&&(p(S,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(M,y){const S=m(y);S&&(S.isCubeTexture||S.mapping===fa)?(f===void 0&&(f=new Ne(new ti(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:io(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ji.copy(y.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(ji)),f.material.toneMapped=ee.getTransfer(S.colorSpace)!==he,(h!==S||u!==S.version||g!==n.toneMapping)&&(f.material.needsUpdate=!0,h=S,u=S.version,g=n.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ne(new ho(2,2),new Ke({name:"BackgroundMaterial",uniforms:io(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ee.getTransfer(S.colorSpace)!==he,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,g=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(Rr,Ku(n)),i.buffers.color.setClear(Rr.r,Rr.g,Rr.b,y,r)}function x(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(M,y=1){l.set(M),a=y,p(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,p(l,a)},render:v,addToRenderList:d,dispose:x}}function n_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let o=s,r=!1;function l(E,C,L,D,N){let B=!1;const O=h(D,L,C);o!==O&&(o=O,c(o.object)),B=g(E,D,L,N),B&&m(E,D,L,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,y(E,C,L,D),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function a(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function f(E){return n.deleteVertexArray(E)}function h(E,C,L){const D=L.wireframe===!0;let N=i[E.id];N===void 0&&(N={},i[E.id]=N);let B=N[C.id];B===void 0&&(B={},N[C.id]=B);let O=B[D];return O===void 0&&(O=u(a()),B[D]=O),O}function u(E){const C=[],L=[],D=[];for(let N=0;N<e;N++)C[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:D,object:E,attributes:{},index:null}}function g(E,C,L,D){const N=o.attributes,B=C.attributes;let O=0;const V=L.getAttributes();for(const G in V)if(V[G].location>=0){const $=N[G];let tt=B[G];if(tt===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(tt=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(tt=E.instanceColor)),$===void 0||$.attribute!==tt||tt&&$.data!==tt.data)return!0;O++}return o.attributesNum!==O||o.index!==D}function m(E,C,L,D){const N={},B=C.attributes;let O=0;const V=L.getAttributes();for(const G in V)if(V[G].location>=0){let $=B[G];$===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&($=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&($=E.instanceColor));const tt={};tt.attribute=$,$&&$.data&&(tt.data=$.data),N[G]=tt,O++}o.attributes=N,o.attributesNum=O,o.index=D}function v(){const E=o.newAttributes;for(let C=0,L=E.length;C<L;C++)E[C]=0}function d(E){p(E,0)}function p(E,C){const L=o.newAttributes,D=o.enabledAttributes,N=o.attributeDivisors;L[E]=1,D[E]===0&&(n.enableVertexAttribArray(E),D[E]=1),N[E]!==C&&(n.vertexAttribDivisor(E,C),N[E]=C)}function x(){const E=o.newAttributes,C=o.enabledAttributes;for(let L=0,D=C.length;L<D;L++)C[L]!==E[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function M(E,C,L,D,N,B,O){O===!0?n.vertexAttribIPointer(E,C,L,N,B):n.vertexAttribPointer(E,C,L,D,N,B)}function y(E,C,L,D){v();const N=D.attributes,B=L.getAttributes(),O=C.defaultAttributeValues;for(const V in B){const G=B[V];if(G.location>=0){let K=N[V];if(K===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(K=E.instanceColor)),K!==void 0){const $=K.normalized,tt=K.itemSize,ht=t.get(K);if(ht===void 0)continue;const ft=ht.buffer,q=ht.type,st=ht.bytesPerElement,ut=q===n.INT||q===n.UNSIGNED_INT||K.gpuType===Sc;if(K.isInterleavedBufferAttribute){const rt=K.data,ot=rt.stride,dt=K.offset;if(rt.isInstancedInterleavedBuffer){for(let _t=0;_t<G.locationSize;_t++)p(G.location+_t,rt.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let _t=0;_t<G.locationSize;_t++)d(G.location+_t);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let _t=0;_t<G.locationSize;_t++)M(G.location+_t,tt/G.locationSize,q,$,ot*st,(dt+tt/G.locationSize*_t)*st,ut)}else{if(K.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)p(G.location+rt,K.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let rt=0;rt<G.locationSize;rt++)d(G.location+rt);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let rt=0;rt<G.locationSize;rt++)M(G.location+rt,tt/G.locationSize,q,$,tt*st,tt/G.locationSize*rt*st,ut)}}else if(O!==void 0){const $=O[V];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(G.location,$);break;case 3:n.vertexAttrib3fv(G.location,$);break;case 4:n.vertexAttrib4fv(G.location,$);break;default:n.vertexAttrib1fv(G.location,$)}}}}x()}function S(){A();for(const E in i){const C=i[E];for(const L in C){const D=C[L];for(const N in D)f(D[N].object),delete D[N];delete C[L]}delete i[E]}}function T(E){if(i[E.id]===void 0)return;const C=i[E.id];for(const L in C){const D=C[L];for(const N in D)f(D[N].object),delete D[N];delete C[L]}delete i[E.id]}function w(E){for(const C in i){const L=i[C];if(L[E.id]===void 0)continue;const D=L[E.id];for(const N in D)f(D[N].object),delete D[N];delete L[E.id]}}function A(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:d,disableUnusedAttributes:x}}function i_(n,t,e){let i;function s(c){i=c}function o(c,f){n.drawArrays(i,c,f),e.update(f,i,1)}function r(c,f,h){h!==0&&(n.drawArraysInstanced(i,c,f,h),e.update(f,i,h))}function l(c,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,h);let g=0;for(let m=0;m<h;m++)g+=f[m];e.update(g,i,1)}function a(c,f,h,u){if(h===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<c.length;m++)r(c[m],f[m],u[m]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=f[v]*u[v];e.update(m,i,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function s_(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==Pn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(w){const A=w===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Vn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Jn&&!A)}function a(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=a(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:a,textureFormatReadable:r,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:g,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:S,maxSamples:T}}function o_(n){const t=this;let e=null,i=0,s=!1,o=!1;const r=new Ui,l=new Ht,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const g=h.length!==0||u||i!==0||s;return s=u,i=h.length,g},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,g){const m=h.clippingPlanes,v=h.clipIntersection,d=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||o&&!d)o?f(null):c();else{const x=o?0:i,M=x*4;let y=p.clippingState||null;a.value=y,y=f(m,u,M,g);for(let S=0;S!==M;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,g,m){const v=h!==null?h.length:0;let d=null;if(v!==0){if(d=a.value,m!==!0||d===null){const p=g+v*4,x=u.matrixWorldInverse;l.getNormalMatrix(x),(d===null||d.length<p)&&(d=new Float32Array(p));for(let M=0,y=g;M!==v;++M,y+=4)r.copy(h[M]).applyMatrix4(x,l),r.normal.toArray(d,y),d[y+3]=r.constant}a.value=d,a.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function r_(n){let t=new WeakMap;function e(r,l){return l===El?r.mapping=Js:l===wl&&(r.mapping=Qs),r}function i(r){if(r&&r.isTexture){const l=r.mapping;if(l===El||l===wl)if(t.has(r)){const a=t.get(r).texture;return e(a,r.mapping)}else{const a=r.image;if(a&&a.height>0){const c=new t0(a.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const l=r.target;l.removeEventListener("dispose",s);const a=t.get(l);a!==void 0&&(t.delete(l),a.dispose())}function o(){t=new WeakMap}return{get:i,dispose:o}}const Vs=4,cf=[.125,.215,.35,.446,.526,.582],ss=20,Ya=new kc,hf=new At;let qa=null,ja=0,Ka=0,$a=!1;const ns=(1+Math.sqrt(5))/2,Ns=1/ns,ff=[new k(-ns,Ns,0),new k(ns,Ns,0),new k(-Ns,0,ns),new k(Ns,0,ns),new k(0,ns,-Ns),new k(0,ns,Ns),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],a_=new k;class ic{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,o={}){const{size:r=256,position:l=a_}=o;qa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,s,a,l),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qa,ja,Ka),this._renderer.xr.enabled=$a,t.scissorTest=!1,Pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qa=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Qn,format:Pn,colorSpace:no,depthBuffer:!1},s=uf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uf(t,e,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l_(o)),this._blurMaterial=c_(o,t,e)}return s}_compileMaterial(t){const e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Ya)}_sceneToCubeUV(t,e,i,s,o){const a=new Mn(90,1,e,i),c=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,g=h.toneMapping;h.getClearColor(hf),h.toneMapping=ki,h.autoClear=!1;const m=new xn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),v=new Ne(new ti,m);let d=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,d=!0):(m.color.copy(hf),d=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(a.up.set(0,c[x],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x+f[x],o.y,o.z)):M===1?(a.up.set(0,0,c[x]),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y+f[x],o.z)):(a.up.set(0,c[x],0),a.position.set(o.x,o.y,o.z),a.lookAt(o.x,o.y,o.z+f[x]));const y=this._cubeSize;Pr(s,M*y,x>2?y:0,y,y),h.setRenderTarget(s),d&&h.render(v,a),h.render(t,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=g,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Js||t.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=df());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Ne(this._lodPlanes[0],o),l=o.uniforms;l.envMap.value=t;const a=this._cubeSize;Pr(e,0,0,3*a,2*a),i.setRenderTarget(e),i.render(r,Ya)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),l=ff[(s-o-1)%ff.length];this._blur(t,o-1,o,r,l)}e.autoClear=i}_blur(t,e,i,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,s,"latitudinal",o),this._halfBlur(r,t,i,i,s,"longitudinal",o)}_halfBlur(t,e,i,s,o,r,l){const a=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new Ne(this._lodPlanes[s],c),u=c.uniforms,g=this._sizeLods[i]-1,m=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*ss-1),v=o/m,d=isFinite(o)?1+Math.floor(f*v):ss;d>ss&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ss}`);const p=[];let x=0;for(let w=0;w<ss;++w){const A=w/v,b=Math.exp(-A*A/2);p.push(b),w===0?x+=b:w<d&&(x+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=p,u.latitudinal.value=r==="latitudinal",l&&(u.poleAxis.value=l);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-i;const y=this._sizeLods[s],S=3*y*(s>M-Vs?s-M+Vs:0),T=4*(this._cubeSize-y);Pr(e,S,T,3*y,2*y),a.setRenderTarget(e),a.render(h,Ya)}}function l_(n){const t=[],e=[],i=[];let s=n;const o=n-Vs+1+cf.length;for(let r=0;r<o;r++){const l=Math.pow(2,s);e.push(l);let a=1/l;r>n-Vs?a=cf[r-n+Vs-1]:r===0&&(a=0),i.push(a);const c=1/(l-2),f=-c,h=1+c,u=[f,f,h,f,h,h,f,f,h,h,f,h],g=6,m=6,v=3,d=2,p=1,x=new Float32Array(v*m*g),M=new Float32Array(d*m*g),y=new Float32Array(p*m*g);for(let T=0;T<g;T++){const w=T%3*2/3-1,A=T>2?0:-1,b=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];x.set(b,v*m*T),M.set(u,d*m*T);const E=[T,T,T,T,T,T];y.set(E,p*m*T)}const S=new un;S.setAttribute("position",new fn(x,v)),S.setAttribute("uv",new fn(M,d)),S.setAttribute("faceIndex",new fn(y,p)),t.push(S),s>Vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function uf(n,t,e){const i=new Dn(n,t,e);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function c_(n,t,e){const i=new Float32Array(ss),s=new k(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function df(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function pf(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Bc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function h_(n){let t=new WeakMap,e=null;function i(l){if(l&&l.isTexture){const a=l.mapping,c=a===El||a===wl,f=a===Js||a===Qs;if(c||f){let h=t.get(l);const u=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==u)return e===null&&(e=new ic(n)),h=c?e.fromEquirectangular(l,h):e.fromCubemap(l,h),h.texture.pmremVersion=l.pmremVersion,t.set(l,h),h.texture;if(h!==void 0)return h.texture;{const g=l.image;return c&&g&&g.height>0||f&&g&&s(g)?(e===null&&(e=new ic(n)),h=c?e.fromEquirectangular(l):e.fromCubemap(l),h.texture.pmremVersion=l.pmremVersion,t.set(l,h),l.addEventListener("dispose",o),h.texture):null}}}return l}function s(l){let a=0;const c=6;for(let f=0;f<c;f++)l[f]!==void 0&&a++;return a===c}function o(l){const a=l.target;a.removeEventListener("dispose",o);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function f_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ts("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function u_(n,t,e,i){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",r),delete s[u.id];const g=o.get(u);g&&(t.remove(g),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function l(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function a(h){const u=h.attributes;for(const g in u)t.update(u[g],n.ARRAY_BUFFER)}function c(h){const u=[],g=h.index,m=h.attributes.position;let v=0;if(g!==null){const x=g.array;v=g.version;for(let M=0,y=x.length;M<y;M+=3){const S=x[M+0],T=x[M+1],w=x[M+2];u.push(S,T,T,w,w,S)}}else if(m!==void 0){const x=m.array;v=m.version;for(let M=0,y=x.length/3-1;M<y;M+=3){const S=M+0,T=M+1,w=M+2;u.push(S,T,T,w,w,S)}}else return;const d=new(Hu(u)?ju:qu)(u,1);d.version=v;const p=o.get(h);p&&t.remove(p),o.set(h,d)}function f(h){const u=o.get(h);if(u){const g=h.index;g!==null&&u.version<g.version&&c(h)}else c(h);return o.get(h)}return{get:l,update:a,getWireframeAttribute:f}}function d_(n,t,e){let i;function s(u){i=u}let o,r;function l(u){o=u.type,r=u.bytesPerElement}function a(u,g){n.drawElements(i,g,o,u*r),e.update(g,i,1)}function c(u,g,m){m!==0&&(n.drawElementsInstanced(i,g,o,u*r,m),e.update(g,i,m))}function f(u,g,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,o,u,0,m);let d=0;for(let p=0;p<m;p++)d+=g[p];e.update(d,i,1)}function h(u,g,m,v){if(m===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)c(u[p]/r,g[p],v[p]);else{d.multiDrawElementsInstancedWEBGL(i,g,0,o,u,0,v,0,m);let p=0;for(let x=0;x<m;x++)p+=g[x]*v[x];e.update(p,i,1)}}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function p_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,l){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=l*(o/3);break;case n.LINES:e.lines+=l*(o/2);break;case n.LINE_STRIP:e.lines+=l*(o-1);break;case n.LINE_LOOP:e.lines+=l*o;break;case n.POINTS:e.points+=l*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function m_(n,t,e){const i=new WeakMap,s=new de;function o(r,l,a){const c=r.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=f!==void 0?f.length:0;let u=i.get(l);if(u===void 0||u.count!==h){let E=function(){A.dispose(),i.delete(l),l.removeEventListener("dispose",E)};var g=E;u!==void 0&&u.texture.dispose();const m=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,d=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],M=l.morphAttributes.color||[];let y=0;m===!0&&(y=1),v===!0&&(y=2),d===!0&&(y=3);let S=l.attributes.position.count*y,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const w=new Float32Array(S*T*4*h),A=new Wu(w,S,T,h);A.type=Jn,A.needsUpdate=!0;const b=y*4;for(let C=0;C<h;C++){const L=p[C],D=x[C],N=M[C],B=S*T*4*C;for(let O=0;O<L.count;O++){const V=O*b;m===!0&&(s.fromBufferAttribute(L,O),w[B+V+0]=s.x,w[B+V+1]=s.y,w[B+V+2]=s.z,w[B+V+3]=0),v===!0&&(s.fromBufferAttribute(D,O),w[B+V+4]=s.x,w[B+V+5]=s.y,w[B+V+6]=s.z,w[B+V+7]=0),d===!0&&(s.fromBufferAttribute(N,O),w[B+V+8]=s.x,w[B+V+9]=s.y,w[B+V+10]=s.z,w[B+V+11]=N.itemSize===4?s.w:1)}}u={count:h,texture:A,size:new yt(S,T)},i.set(l,u),l.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let m=0;for(let d=0;d<c.length;d++)m+=c[d];const v=l.morphTargetsRelative?1:1-m;a.getUniforms().setValue(n,"morphTargetBaseInfluence",v),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),a.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function g_(n,t,e,i){let s=new WeakMap;function o(a){const c=i.render.frame,f=a.geometry,h=t.get(a,f);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),s.get(a)!==c&&(e.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,n.ARRAY_BUFFER),s.set(a,c))),a.isSkinnedMesh){const u=a.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function r(){s=new WeakMap}function l(a){const c=a.target;c.removeEventListener("dispose",l),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const ad=new en,mf=new id(1,1),ld=new Wu,cd=new Vu,hd=new Ju,gf=[],_f=[],vf=new Float32Array(16),xf=new Float32Array(9),Mf=new Float32Array(4);function fo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let o=gf[s];if(o===void 0&&(o=new Float32Array(s),gf[s]=o),t!==0){i.toArray(o,0);for(let r=1,l=0;r!==t;++r)l+=e,n[r].toArray(o,l)}return o}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function da(n,t){let e=_f[t];e===void 0&&(e=new Int32Array(t),_f[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function __(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function v_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function x_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function M_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function y_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(We(e,i))return;Mf.set(i),n.uniformMatrix2fv(this.addr,!1,Mf),Ve(e,i)}}function S_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(We(e,i))return;xf.set(i),n.uniformMatrix3fv(this.addr,!1,xf),Ve(e,i)}}function b_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(We(e,i))return;vf.set(i),n.uniformMatrix4fv(this.addr,!1,vf),Ve(e,i)}}function T_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function E_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function w_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function A_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function C_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function R_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function P_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function D_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function L_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?(mf.compareFunction=Gu,o=mf):o=ad,e.setTexture2D(t||o,s)}function I_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||cd,s)}function U_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||hd,s)}function N_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ld,s)}function F_(n){switch(n){case 5126:return __;case 35664:return v_;case 35665:return x_;case 35666:return M_;case 35674:return y_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return w_;case 35669:case 35673:return A_;case 5125:return C_;case 36294:return R_;case 36295:return P_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return N_}}function O_(n,t){n.uniform1fv(this.addr,t)}function k_(n,t){const e=fo(t,this.size,2);n.uniform2fv(this.addr,e)}function B_(n,t){const e=fo(t,this.size,3);n.uniform3fv(this.addr,e)}function z_(n,t){const e=fo(t,this.size,4);n.uniform4fv(this.addr,e)}function G_(n,t){const e=fo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function H_(n,t){const e=fo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function W_(n,t){const e=fo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function V_(n,t){n.uniform1iv(this.addr,t)}function X_(n,t){n.uniform2iv(this.addr,t)}function Z_(n,t){n.uniform3iv(this.addr,t)}function Y_(n,t){n.uniform4iv(this.addr,t)}function q_(n,t){n.uniform1uiv(this.addr,t)}function j_(n,t){n.uniform2uiv(this.addr,t)}function K_(n,t){n.uniform3uiv(this.addr,t)}function $_(n,t){n.uniform4uiv(this.addr,t)}function J_(n,t,e){const i=this.cache,s=t.length,o=da(e,s);We(i,o)||(n.uniform1iv(this.addr,o),Ve(i,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||ad,o[r])}function Q_(n,t,e){const i=this.cache,s=t.length,o=da(e,s);We(i,o)||(n.uniform1iv(this.addr,o),Ve(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||cd,o[r])}function tv(n,t,e){const i=this.cache,s=t.length,o=da(e,s);We(i,o)||(n.uniform1iv(this.addr,o),Ve(i,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||hd,o[r])}function ev(n,t,e){const i=this.cache,s=t.length,o=da(e,s);We(i,o)||(n.uniform1iv(this.addr,o),Ve(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||ld,o[r])}function nv(n){switch(n){case 5126:return O_;case 35664:return k_;case 35665:return B_;case 35666:return z_;case 35674:return G_;case 35675:return H_;case 35676:return W_;case 5124:case 35670:return V_;case 35667:case 35671:return X_;case 35668:case 35672:return Z_;case 35669:case 35673:return Y_;case 5125:return q_;case 36294:return j_;case 36295:return K_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}class iv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=F_(e.type)}}class sv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nv(e.type)}}class ov{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const l=s[o];l.setValue(t,e[l.id],i)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function yf(n,t){n.seq.push(t),n.map[t.id]=t}function rv(n,t,e){const i=n.name,s=i.length;for(Ja.lastIndex=0;;){const o=Ja.exec(i),r=Ja.lastIndex;let l=o[1];const a=o[2]==="]",c=o[3];if(a&&(l=l|0),c===void 0||c==="["&&r+2===s){yf(e,c===void 0?new iv(l,n,t):new sv(l,n,t));break}else{let h=e.map[l];h===void 0&&(h=new ov(l),yf(e,h)),e=h}}}class Vr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);rv(o,r,this)}}setValue(t,e,i,s){const o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){const l=e[o],a=i[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&i.push(r)}return i}}function Sf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const av=37297;let lv=0;function cv(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const l=r+1;i.push(`${l===t?">":" "} ${l}: ${e[r]}`)}return i.join(`
`)}const bf=new Ht;function hv(n){ee._getMatrix(bf,ee.workingColorSpace,n);const t=`mat3( ${bf.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(n)){case Kr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Tf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+cv(n.getShaderSource(t),r)}else return s}function fv(n,t){const e=hv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function uv(n,t){let e;switch(t){case Tu:e="Linear";break;case Eu:e="Reinhard";break;case wu:e="Cineon";break;case Au:e="ACESFilmic";break;case yc:e="AgX";break;case Ru:e="Neutral";break;case Cu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Dr=new k;function dv(){ee.getLuminanceCoefficients(Dr);const n=Dr.x.toFixed(4),t=Dr.y.toFixed(4),e=Dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function mv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function gv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=n.getActiveAttrib(t,s),r=o.name;let l=1;o.type===n.FLOAT_MAT2&&(l=2),o.type===n.FLOAT_MAT3&&(l=3),o.type===n.FLOAT_MAT4&&(l=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:l}}return e}function Po(n){return n!==""}function Ef(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _v=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(n){return n.replace(_v,xv)}const vv=new Map;function xv(n,t){let e=Vt[t];if(e===void 0){const i=vv.get(t);if(i!==void 0)e=Vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sc(e)}const Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(n){return n.replace(Mv,yv)}function yv(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Cf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Sv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function bv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case Qs:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tv(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qs:t="ENVMAP_MODE_REFRACTION";break}return t}function Ev(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mc:t="ENVMAP_BLENDING_MULTIPLY";break;case tm:t="ENVMAP_BLENDING_MIX";break;case em:t="ENVMAP_BLENDING_ADD";break}return t}function wv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Av(n,t,e,i){const s=n.getContext(),o=e.defines;let r=e.vertexShader,l=e.fragmentShader;const a=Sv(e),c=bv(e),f=Tv(e),h=Ev(e),u=wv(e),g=pv(e),m=mv(o),v=s.createProgram();let d,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Po).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Po).join(`
`),p.length>0&&(p+=`
`)):(d=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),p=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Vt.tonemapping_pars_fragment:"",e.toneMapping!==ki?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,fv("linearToOutputTexel",e.outputColorSpace),dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),r=sc(r),r=Ef(r,e),r=wf(r,e),l=sc(l),l=Ef(l,e),l=wf(l,e),r=Af(r),l=Af(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+d+r,y=x+p+l,S=Sf(s,s.VERTEX_SHADER,M),T=Sf(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(C){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(S).trim(),N=s.getShaderInfoLog(T).trim();let B=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,S,T);else{const V=Tf(s,S,"vertex"),G=Tf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+V+`
`+G)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||N==="")&&(O=!1);O&&(C.diagnostics={runnable:B,programLog:L,vertexShader:{log:D,prefix:d},fragmentShader:{log:N,prefix:p}})}s.deleteShader(S),s.deleteShader(T),A=new Vr(s,v),b=gv(s,v)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,av)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=T,this}let Cv=0;class Rv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Pv(t),e.set(t,i)),i}}class Pv{constructor(t){this.id=Cv++,this.code=t,this.usedTimes=0}}function Dv(n,t,e,i,s,o,r){const l=new Xu,a=new Rv,c=new Set,f=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let g=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function d(b,E,C,L,D){const N=L.fog,B=D.geometry,O=b.isMeshStandardMaterial?L.environment:null,V=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),G=V&&V.mapping===fa?V.image.height:null,K=m[b.type];b.precision!==null&&(g=s.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,tt=$!==void 0?$.length:0;let ht=0;B.morphAttributes.position!==void 0&&(ht=1),B.morphAttributes.normal!==void 0&&(ht=2),B.morphAttributes.color!==void 0&&(ht=3);let ft,q,st,ut;if(K){const ce=qn[K];ft=ce.vertexShader,q=ce.fragmentShader}else ft=b.vertexShader,q=b.fragmentShader,a.update(b),st=a.getVertexShaderID(b),ut=a.getFragmentShaderID(b);const rt=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),dt=D.isInstancedMesh===!0,_t=D.isBatchedMesh===!0,qt=!!b.map,me=!!b.matcap,Xt=!!V,F=!!b.aoMap,Xe=!!b.lightMap,jt=!!b.bumpMap,Kt=!!b.normalMap,Lt=!!b.displacementMap,Me=!!b.emissiveMap,Dt=!!b.metalnessMap,I=!!b.roughnessMap,R=b.anisotropy>0,Z=b.clearcoat>0,et=b.dispersion>0,it=b.iridescence>0,Q=b.sheen>0,Pt=b.transmission>0,vt=R&&!!b.anisotropyMap,bt=Z&&!!b.clearcoatMap,Qt=Z&&!!b.clearcoatNormalMap,ct=Z&&!!b.clearcoatRoughnessMap,Tt=it&&!!b.iridescenceMap,Ft=it&&!!b.iridescenceThicknessMap,Ot=Q&&!!b.sheenColorMap,Et=Q&&!!b.sheenRoughnessMap,$t=!!b.specularMap,Wt=!!b.specularColorMap,ge=!!b.specularIntensityMap,H=Pt&&!!b.transmissionMap,mt=Pt&&!!b.thicknessMap,J=!!b.gradientMap,nt=!!b.alphaMap,Mt=b.alphaTest>0,xt=!!b.alphaHash,Gt=!!b.extensions;let Ae=ki;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Ae=n.toneMapping);const $e={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:ft,fragmentShader:q,defines:b.defines,customVertexShaderID:st,customFragmentShaderID:ut,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:_t,batchingColor:_t&&D._colorsTexture!==null,instancing:dt,instancingColor:dt&&D.instanceColor!==null,instancingMorph:dt&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:no,alphaToCoverage:!!b.alphaToCoverage,map:qt,matcap:me,envMap:Xt,envMapMode:Xt&&V.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:Xe,bumpMap:jt,normalMap:Kt,displacementMap:u&&Lt,emissiveMap:Me,normalMapObjectSpace:Kt&&b.normalMapType===sm,normalMapTangentSpace:Kt&&b.normalMapType===Cc,metalnessMap:Dt,roughnessMap:I,anisotropy:R,anisotropyMap:vt,clearcoat:Z,clearcoatMap:bt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ct,dispersion:et,iridescence:it,iridescenceMap:Tt,iridescenceThicknessMap:Ft,sheen:Q,sheenColorMap:Ot,sheenRoughnessMap:Et,specularMap:$t,specularColorMap:Wt,specularIntensityMap:ge,transmission:Pt,transmissionMap:H,thicknessMap:mt,gradientMap:J,opaque:b.transparent===!1&&b.blending===Ys&&b.alphaToCoverage===!1,alphaMap:nt,alphaTest:Mt,alphaHash:xt,combine:b.combine,mapUv:qt&&v(b.map.channel),aoMapUv:F&&v(b.aoMap.channel),lightMapUv:Xe&&v(b.lightMap.channel),bumpMapUv:jt&&v(b.bumpMap.channel),normalMapUv:Kt&&v(b.normalMap.channel),displacementMapUv:Lt&&v(b.displacementMap.channel),emissiveMapUv:Me&&v(b.emissiveMap.channel),metalnessMapUv:Dt&&v(b.metalnessMap.channel),roughnessMapUv:I&&v(b.roughnessMap.channel),anisotropyMapUv:vt&&v(b.anisotropyMap.channel),clearcoatMapUv:bt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Et&&v(b.sheenRoughnessMap.channel),specularMapUv:$t&&v(b.specularMap.channel),specularColorMapUv:Wt&&v(b.specularColorMap.channel),specularIntensityMapUv:ge&&v(b.specularIntensityMap.channel),transmissionMapUv:H&&v(b.transmissionMap.channel),thicknessMapUv:mt&&v(b.thicknessMap.channel),alphaMapUv:nt&&v(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Kt||R),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(qt||nt),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ot,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ht,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:qt&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:Me&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Bn,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Gt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&b.extensions.multiDraw===!0||_t)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function p(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)E.push(C),E.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(E,b),M(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function x(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function M(b,E){l.disableAll(),E.supportsVertexTextures&&l.enable(0),E.instancing&&l.enable(1),E.instancingColor&&l.enable(2),E.instancingMorph&&l.enable(3),E.matcap&&l.enable(4),E.envMap&&l.enable(5),E.normalMapObjectSpace&&l.enable(6),E.normalMapTangentSpace&&l.enable(7),E.clearcoat&&l.enable(8),E.iridescence&&l.enable(9),E.alphaTest&&l.enable(10),E.vertexColors&&l.enable(11),E.vertexAlphas&&l.enable(12),E.vertexUv1s&&l.enable(13),E.vertexUv2s&&l.enable(14),E.vertexUv3s&&l.enable(15),E.vertexTangents&&l.enable(16),E.anisotropy&&l.enable(17),E.alphaHash&&l.enable(18),E.batching&&l.enable(19),E.dispersion&&l.enable(20),E.batchingColor&&l.enable(21),b.push(l.mask),l.disableAll(),E.fog&&l.enable(0),E.useFog&&l.enable(1),E.flatShading&&l.enable(2),E.logarithmicDepthBuffer&&l.enable(3),E.reverseDepthBuffer&&l.enable(4),E.skinning&&l.enable(5),E.morphTargets&&l.enable(6),E.morphNormals&&l.enable(7),E.morphColors&&l.enable(8),E.premultipliedAlpha&&l.enable(9),E.shadowMapEnabled&&l.enable(10),E.doubleSided&&l.enable(11),E.flipSided&&l.enable(12),E.useDepthPacking&&l.enable(13),E.dithering&&l.enable(14),E.transmission&&l.enable(15),E.sheen&&l.enable(16),E.opaque&&l.enable(17),E.pointsUvs&&l.enable(18),E.decodeVideoTexture&&l.enable(19),E.decodeVideoTextureEmissive&&l.enable(20),E.alphaToCoverage&&l.enable(21),b.push(l.mask)}function y(b){const E=m[b.type];let C;if(E){const L=qn[E];C=Xo.clone(L.uniforms)}else C=b.uniforms;return C}function S(b,E){let C;for(let L=0,D=f.length;L<D;L++){const N=f[L];if(N.cacheKey===E){C=N,++C.usedTimes;break}}return C===void 0&&(C=new Av(n,E,b,o),f.push(C)),C}function T(b){if(--b.usedTimes===0){const E=f.indexOf(b);f[E]=f[f.length-1],f.pop(),b.destroy()}}function w(b){a.remove(b)}function A(){a.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:T,releaseShaderCache:w,programs:f,dispose:A}}function Lv(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let l=n.get(r);return l===void 0&&(l={},n.set(r,l)),l}function i(r){n.delete(r)}function s(r,l,a){n.get(r)[l]=a}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Iv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Rf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pf(){const n=[];let t=0;const e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(h,u,g,m,v,d){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:g,groupOrder:m,renderOrder:h.renderOrder,z:v,group:d},n[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=g,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=d),t++,p}function l(h,u,g,m,v,d){const p=r(h,u,g,m,v,d);g.transmission>0?i.push(p):g.transparent===!0?s.push(p):e.push(p)}function a(h,u,g,m,v,d){const p=r(h,u,g,m,v,d);g.transmission>0?i.unshift(p):g.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,u){e.length>1&&e.sort(h||Iv),i.length>1&&i.sort(u||Rf),s.length>1&&s.sort(u||Rf)}function f(){for(let h=t,u=n.length;h<u;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:a,finish:f,sort:c}}function Uv(){let n=new WeakMap;function t(i,s){const o=n.get(i);let r;return o===void 0?(r=new Pf,n.set(i,[r])):s>=o.length?(r=new Pf,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Nv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new At};break;case"SpotLight":e={position:new k,direction:new k,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Fv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Ov=0;function kv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Bv(n){const t=new Nv,e=Fv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);const s=new k,o=new Jt,r=new Jt;function l(c){let f=0,h=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let g=0,m=0,v=0,d=0,p=0,x=0,M=0,y=0,S=0,T=0,w=0;c.sort(kv);for(let b=0,E=c.length;b<E;b++){const C=c[b],L=C.color,D=C.intensity,N=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)f+=L.r*D,h+=L.g*D,u+=L.b*D;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],D);w++}else if(C.isDirectionalLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,G=e.get(C);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,i.directionalShadow[g]=G,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=C.shadow.matrix,x++}i.directional[g]=O,g++}else if(C.isSpotLight){const O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(L).multiplyScalar(D),O.distance=N,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[v]=O;const V=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,V.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[v]=V.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=B,y++}v++}else if(C.isRectAreaLight){const O=t.get(C);O.color.copy(L).multiplyScalar(D),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[d]=O,d++}else if(C.isPointLight){const O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const V=C.shadow,G=e.get(C);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=O,m++}else if(C.isHemisphereLight){const O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(D),O.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[p]=O,p++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;const A=i.hash;(A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==d||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==M||A.numSpotShadows!==y||A.numSpotMaps!==S||A.numLightProbes!==w)&&(i.directional.length=g,i.spot.length=v,i.rectArea.length=d,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=d,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=M,A.numSpotShadows=y,A.numSpotMaps=S,A.numLightProbes=w,i.version=Ov++)}function a(c,f){let h=0,u=0,g=0,m=0,v=0;const d=f.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),h++}else if(M.isSpotLight){const y=i.spot[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),g++}else if(M.isRectAreaLight){const y=i.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),r.identity(),o.copy(M.matrixWorld),o.premultiply(d),r.extractRotation(o),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(d),u++}else if(M.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(d),v++}}}return{setup:l,setupView:a,state:i}}function Df(n){const t=new Bv(n),e=[],i=[];function s(f){c.camera=f,e.length=0,i.length=0}function o(f){e.push(f)}function r(f){i.push(f)}function l(){t.setup(e)}function a(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:a,pushLight:o,pushShadow:r}}function zv(n){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let l;return r===void 0?(l=new Df(n),t.set(s,[l])):o>=r.length?(l=new Df(n),r.push(l)):l=r[o],l}function i(){t=new WeakMap}return{get:e,dispose:i}}const Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Wv(n,t,e){let i=new Uc;const s=new yt,o=new yt,r=new de,l=new sd({depthPacking:zu}),a=new f0,c={},f=e.maxTextureSize,h={[zi]:cn,[cn]:zi,[Bn]:Bn},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Gv,fragmentShader:Hv}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const m=new un;m.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ne(m,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Su;let p=this.type;this.render=function(T,w,A){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;const b=n.getRenderTarget(),E=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(vi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=p!==ui&&this.type===ui,N=p===ui&&this.type!==ui;for(let B=0,O=T.length;B<O;B++){const V=T[B],G=V.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const K=G.getFrameExtents();if(s.multiply(K),o.copy(G.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(o.x=Math.floor(f/K.x),s.x=o.x*K.x,G.mapSize.x=o.x),s.y>f&&(o.y=Math.floor(f/K.y),s.y=o.y*K.y,G.mapSize.y=o.y)),G.map===null||D===!0||N===!0){const tt=this.type!==ui?{minFilter:hn,magFilter:hn}:{};G.map!==null&&G.map.dispose(),G.map=new Dn(s.x,s.y,tt),G.map.texture.name=V.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const $=G.getViewportCount();for(let tt=0;tt<$;tt++){const ht=G.getViewport(tt);r.set(o.x*ht.x,o.y*ht.y,o.x*ht.z,o.y*ht.w),L.viewport(r),G.updateMatrices(V,tt),i=G.getFrustum(),y(w,A,G.camera,V,this.type)}G.isPointLightShadow!==!0&&this.type===ui&&x(G,A),G.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(b,E,C)};function x(T,w){const A=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Dn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(w,null,A,u,v,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(w,null,A,g,v,null)}function M(T,w,A,b){let E=null;const C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)E=C;else if(E=A.isPointLight===!0?a:l,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const L=E.uuid,D=w.uuid;let N=c[L];N===void 0&&(N={},c[L]=N);let B=N[D];B===void 0&&(B=E.clone(),N[D]=B,w.addEventListener("dispose",S)),E=B}if(E.visible=w.visible,E.wireframe=w.wireframe,b===ui?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:h[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const L=n.properties.get(E);L.light=A}return E}function y(T,w,A,b,E){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===ui)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const D=t.update(T),N=T.material;if(Array.isArray(N)){const B=D.groups;for(let O=0,V=B.length;O<V;O++){const G=B[O],K=N[G.materialIndex];if(K&&K.visible){const $=M(T,K,b,E);T.onBeforeShadow(n,T,w,A,D,$,G),n.renderBufferDirect(A,null,D,$,T,G),T.onAfterShadow(n,T,w,A,D,$,G)}}}else if(N.visible){const B=M(T,N,b,E);T.onBeforeShadow(n,T,w,A,D,B,null),n.renderBufferDirect(A,null,D,B,T,null),T.onAfterShadow(n,T,w,A,D,B,null)}}const L=T.children;for(let D=0,N=L.length;D<N;D++)y(L[D],w,A,b,E)}function S(T){T.target.removeEventListener("dispose",S);for(const A in c){const b=c[A],E=T.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const Vv={[vl]:xl,[Ml]:bl,[yl]:Tl,[$s]:Sl,[xl]:vl,[bl]:Ml,[Tl]:yl,[Sl]:$s};function Xv(n,t){function e(){let H=!1;const mt=new de;let J=null;const nt=new de(0,0,0,0);return{setMask:function(Mt){J!==Mt&&!H&&(n.colorMask(Mt,Mt,Mt,Mt),J=Mt)},setLocked:function(Mt){H=Mt},setClear:function(Mt,xt,Gt,Ae,$e){$e===!0&&(Mt*=Ae,xt*=Ae,Gt*=Ae),mt.set(Mt,xt,Gt,Ae),nt.equals(mt)===!1&&(n.clearColor(Mt,xt,Gt,Ae),nt.copy(mt))},reset:function(){H=!1,J=null,nt.set(-1,0,0,0)}}}function i(){let H=!1,mt=!1,J=null,nt=null,Mt=null;return{setReversed:function(xt){if(mt!==xt){const Gt=t.get("EXT_clip_control");mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const Ae=Mt;Mt=null,this.setClear(Ae)}mt=xt},getReversed:function(){return mt},setTest:function(xt){xt?rt(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(xt){J!==xt&&!H&&(n.depthMask(xt),J=xt)},setFunc:function(xt){if(mt&&(xt=Vv[xt]),nt!==xt){switch(xt){case vl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case Tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=xt}},setLocked:function(xt){H=xt},setClear:function(xt){Mt!==xt&&(mt&&(xt=1-xt),n.clearDepth(xt),Mt=xt)},reset:function(){H=!1,J=null,nt=null,Mt=null,mt=!1}}}function s(){let H=!1,mt=null,J=null,nt=null,Mt=null,xt=null,Gt=null,Ae=null,$e=null;return{setTest:function(ce){H||(ce?rt(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(ce){mt!==ce&&!H&&(n.stencilMask(ce),mt=ce)},setFunc:function(ce,Ln,oi){(J!==ce||nt!==Ln||Mt!==oi)&&(n.stencilFunc(ce,Ln,oi),J=ce,nt=Ln,Mt=oi)},setOp:function(ce,Ln,oi){(xt!==ce||Gt!==Ln||Ae!==oi)&&(n.stencilOp(ce,Ln,oi),xt=ce,Gt=Ln,Ae=oi)},setLocked:function(ce){H=ce},setClear:function(ce){$e!==ce&&(n.clearStencil(ce),$e=ce)},reset:function(){H=!1,mt=null,J=null,nt=null,Mt=null,xt=null,Gt=null,Ae=null,$e=null}}}const o=new e,r=new i,l=new s,a=new WeakMap,c=new WeakMap;let f={},h={},u=new WeakMap,g=[],m=null,v=!1,d=null,p=null,x=null,M=null,y=null,S=null,T=null,w=new At(0,0,0),A=0,b=!1,E=null,C=null,L=null,D=null,N=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,V=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=V>=2);let K=null,$={};const tt=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),ft=new de().fromArray(tt),q=new de().fromArray(ht);function st(H,mt,J,nt){const Mt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(H,xt),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<J;Gt++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(mt+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return xt}const ut={};ut[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),ut[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ut[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),l.setClear(0),rt(n.DEPTH_TEST),r.setFunc($s),jt(!1),Kt(bh),rt(n.CULL_FACE),F(vi);function rt(H){f[H]!==!0&&(n.enable(H),f[H]=!0)}function ot(H){f[H]!==!1&&(n.disable(H),f[H]=!1)}function dt(H,mt){return h[H]!==mt?(n.bindFramebuffer(H,mt),h[H]=mt,H===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=mt),H===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=mt),!0):!1}function _t(H,mt){let J=g,nt=!1;if(H){J=u.get(mt),J===void 0&&(J=[],u.set(mt,J));const Mt=H.textures;if(J.length!==Mt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Gt=Mt.length;xt<Gt;xt++)J[xt]=n.COLOR_ATTACHMENT0+xt;J.length=Mt.length,nt=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,nt=!0);nt&&n.drawBuffers(J)}function qt(H){return m!==H?(n.useProgram(H),m=H,!0):!1}const me={[is]:n.FUNC_ADD,[Op]:n.FUNC_SUBTRACT,[kp]:n.FUNC_REVERSE_SUBTRACT};me[Bp]=n.MIN,me[zp]=n.MAX;const Xt={[Gp]:n.ZERO,[Hp]:n.ONE,[Wp]:n.SRC_COLOR,[gl]:n.SRC_ALPHA,[jp]:n.SRC_ALPHA_SATURATE,[Yp]:n.DST_COLOR,[Xp]:n.DST_ALPHA,[Vp]:n.ONE_MINUS_SRC_COLOR,[_l]:n.ONE_MINUS_SRC_ALPHA,[qp]:n.ONE_MINUS_DST_COLOR,[Zp]:n.ONE_MINUS_DST_ALPHA,[Kp]:n.CONSTANT_COLOR,[$p]:n.ONE_MINUS_CONSTANT_COLOR,[Jp]:n.CONSTANT_ALPHA,[Qp]:n.ONE_MINUS_CONSTANT_ALPHA};function F(H,mt,J,nt,Mt,xt,Gt,Ae,$e,ce){if(H===vi){v===!0&&(ot(n.BLEND),v=!1);return}if(v===!1&&(rt(n.BLEND),v=!0),H!==Fp){if(H!==d||ce!==b){if((p!==is||y!==is)&&(n.blendEquation(n.FUNC_ADD),p=is,y=is),ce)switch(H){case Ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jr:n.blendFunc(n.ONE,n.ONE);break;case Th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,M=null,S=null,T=null,w.set(0,0,0),A=0,d=H,b=ce}return}Mt=Mt||mt,xt=xt||J,Gt=Gt||nt,(mt!==p||Mt!==y)&&(n.blendEquationSeparate(me[mt],me[Mt]),p=mt,y=Mt),(J!==x||nt!==M||xt!==S||Gt!==T)&&(n.blendFuncSeparate(Xt[J],Xt[nt],Xt[xt],Xt[Gt]),x=J,M=nt,S=xt,T=Gt),(Ae.equals(w)===!1||$e!==A)&&(n.blendColor(Ae.r,Ae.g,Ae.b,$e),w.copy(Ae),A=$e),d=H,b=!1}function Xe(H,mt){H.side===Bn?ot(n.CULL_FACE):rt(n.CULL_FACE);let J=H.side===cn;mt&&(J=!J),jt(J),H.blending===Ys&&H.transparent===!1?F(vi):F(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),o.setMask(H.colorWrite);const nt=H.stencilWrite;l.setTest(nt),nt&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Me(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function jt(H){E!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),E=H)}function Kt(H){H!==Up?(rt(n.CULL_FACE),H!==C&&(H===bh?n.cullFace(n.BACK):H===Np?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),C=H}function Lt(H){H!==L&&(O&&n.lineWidth(H),L=H)}function Me(H,mt,J){H?(rt(n.POLYGON_OFFSET_FILL),(D!==mt||N!==J)&&(n.polygonOffset(mt,J),D=mt,N=J)):ot(n.POLYGON_OFFSET_FILL)}function Dt(H){H?rt(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function I(H){H===void 0&&(H=n.TEXTURE0+B-1),K!==H&&(n.activeTexture(H),K=H)}function R(H,mt,J){J===void 0&&(K===null?J=n.TEXTURE0+B-1:J=K);let nt=$[J];nt===void 0&&(nt={type:void 0,texture:void 0},$[J]=nt),(nt.type!==H||nt.texture!==mt)&&(K!==J&&(n.activeTexture(J),K=J),n.bindTexture(H,mt||ut[H]),nt.type=H,nt.texture=mt)}function Z(){const H=$[K];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function et(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Tt(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ft(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ot(H){ft.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),ft.copy(H))}function Et(H){q.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),q.copy(H))}function $t(H,mt){let J=c.get(mt);J===void 0&&(J=new WeakMap,c.set(mt,J));let nt=J.get(H);nt===void 0&&(nt=n.getUniformBlockIndex(mt,H.name),J.set(H,nt))}function Wt(H,mt){const nt=c.get(mt).get(H);a.get(mt)!==nt&&(n.uniformBlockBinding(mt,nt,H.__bindingPointIndex),a.set(mt,nt))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},K=null,$={},h={},u=new WeakMap,g=[],m=null,v=!1,d=null,p=null,x=null,M=null,y=null,S=null,T=null,w=new At(0,0,0),A=0,b=!1,E=null,C=null,L=null,D=null,N=null,ft.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),l.reset()}return{buffers:{color:o,depth:r,stencil:l},enable:rt,disable:ot,bindFramebuffer:dt,drawBuffers:_t,useProgram:qt,setBlending:F,setMaterial:Xe,setFlipSided:jt,setCullFace:Kt,setLineWidth:Lt,setPolygonOffset:Me,setScissorTest:Dt,activeTexture:I,bindTexture:R,unbindTexture:Z,compressedTexImage2D:et,compressedTexImage3D:it,texImage2D:Tt,texImage3D:Ft,updateUBOMapping:$t,uniformBlockBinding:Wt,texStorage2D:Qt,texStorage3D:ct,texSubImage2D:Q,texSubImage3D:Pt,compressedTexSubImage2D:vt,compressedTexSubImage3D:bt,scissor:Ot,viewport:Et,reset:ge}}function Zv(n,t,e,i,s,o,r){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,f=new WeakMap;let h;const u=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,R){return g?new OffscreenCanvas(I,R):Jr("canvas")}function v(I,R,Z){let et=1;const it=Dt(I);if((it.width>Z||it.height>Z)&&(et=Z/Math.max(it.width,it.height)),et<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Q=Math.floor(et*it.width),Pt=Math.floor(et*it.height);h===void 0&&(h=m(Q,Pt));const vt=R?m(Q,Pt):h;return vt.width=Q,vt.height=Pt,vt.getContext("2d").drawImage(I,0,0,Q,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Pt+")."),vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function d(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,R,Z,et,it=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=R;if(R===n.RED&&(Z===n.FLOAT&&(Q=n.R32F),Z===n.HALF_FLOAT&&(Q=n.R16F),Z===n.UNSIGNED_BYTE&&(Q=n.R8)),R===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Q=n.R8UI),Z===n.UNSIGNED_SHORT&&(Q=n.R16UI),Z===n.UNSIGNED_INT&&(Q=n.R32UI),Z===n.BYTE&&(Q=n.R8I),Z===n.SHORT&&(Q=n.R16I),Z===n.INT&&(Q=n.R32I)),R===n.RG&&(Z===n.FLOAT&&(Q=n.RG32F),Z===n.HALF_FLOAT&&(Q=n.RG16F),Z===n.UNSIGNED_BYTE&&(Q=n.RG8)),R===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Q=n.RG8UI),Z===n.UNSIGNED_SHORT&&(Q=n.RG16UI),Z===n.UNSIGNED_INT&&(Q=n.RG32UI),Z===n.BYTE&&(Q=n.RG8I),Z===n.SHORT&&(Q=n.RG16I),Z===n.INT&&(Q=n.RG32I)),R===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),Z===n.UNSIGNED_INT&&(Q=n.RGB32UI),Z===n.BYTE&&(Q=n.RGB8I),Z===n.SHORT&&(Q=n.RGB16I),Z===n.INT&&(Q=n.RGB32I)),R===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),Z===n.UNSIGNED_INT&&(Q=n.RGBA32UI),Z===n.BYTE&&(Q=n.RGBA8I),Z===n.SHORT&&(Q=n.RGBA16I),Z===n.INT&&(Q=n.RGBA32I)),R===n.RGB&&Z===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),R===n.RGBA){const Pt=it?Kr:ee.getTransfer(et);Z===n.FLOAT&&(Q=n.RGBA32F),Z===n.HALF_FLOAT&&(Q=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(Q=Pt===he?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(I,R){let Z;return I?R===null||R===us||R===to?Z=n.DEPTH24_STENCIL8:R===Jn?Z=n.DEPTH32F_STENCIL8:R===Wo&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===us||R===to?Z=n.DEPTH_COMPONENT24:R===Jn?Z=n.DEPTH_COMPONENT32F:R===Wo&&(Z=n.DEPTH_COMPONENT16),Z}function S(I,R){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==hn&&I.minFilter!==ln?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function T(I){const R=I.target;R.removeEventListener("dispose",T),A(R),R.isVideoTexture&&f.delete(R)}function w(I){const R=I.target;R.removeEventListener("dispose",w),E(R)}function A(I){const R=i.get(I);if(R.__webglInit===void 0)return;const Z=I.source,et=u.get(Z);if(et){const it=et[R.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(I),Object.keys(et).length===0&&u.delete(Z)}i.remove(I)}function b(I){const R=i.get(I);n.deleteTexture(R.__webglTexture);const Z=I.source,et=u.get(Z);delete et[R.__cacheKey],r.memory.textures--}function E(I){const R=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(R.__webglFramebuffer[et]))for(let it=0;it<R.__webglFramebuffer[et].length;it++)n.deleteFramebuffer(R.__webglFramebuffer[et][it]);else n.deleteFramebuffer(R.__webglFramebuffer[et]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[et])}else{if(Array.isArray(R.__webglFramebuffer))for(let et=0;et<R.__webglFramebuffer.length;et++)n.deleteFramebuffer(R.__webglFramebuffer[et]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let et=0;et<R.__webglColorRenderbuffer.length;et++)R.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[et]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Z=I.textures;for(let et=0,it=Z.length;et<it;et++){const Q=i.get(Z[et]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),r.memory.textures--),i.remove(Z[et])}i.remove(I)}let C=0;function L(){C=0}function D(){const I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function N(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function B(I,R){const Z=i.get(I);if(I.isVideoTexture&&Lt(I),I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){const et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(Z,I,R);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+R)}function O(I,R){const Z=i.get(I);if(I.version>0&&Z.__version!==I.version){q(Z,I,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+R)}function V(I,R){const Z=i.get(I);if(I.version>0&&Z.__version!==I.version){q(Z,I,R);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+R)}function G(I,R){const Z=i.get(I);if(I.version>0&&Z.__version!==I.version){st(Z,I,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+R)}const K={[Al]:n.REPEAT,[$n]:n.CLAMP_TO_EDGE,[Cl]:n.MIRRORED_REPEAT},$={[hn]:n.NEAREST,[nm]:n.NEAREST_MIPMAP_NEAREST,[er]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[Ma]:n.LINEAR_MIPMAP_NEAREST,[Fi]:n.LINEAR_MIPMAP_LINEAR},tt={[om]:n.NEVER,[fm]:n.ALWAYS,[rm]:n.LESS,[Gu]:n.LEQUAL,[am]:n.EQUAL,[hm]:n.GEQUAL,[lm]:n.GREATER,[cm]:n.NOTEQUAL};function ht(I,R){if(R.type===Jn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===ln||R.magFilter===Ma||R.magFilter===er||R.magFilter===Fi||R.minFilter===ln||R.minFilter===Ma||R.minFilter===er||R.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,K[R.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,K[R.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,K[R.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,$[R.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,$[R.minFilter]),R.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,tt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===hn||R.minFilter!==er&&R.minFilter!==Fi||R.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ft(I,R){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",T));const et=R.source;let it=u.get(et);it===void 0&&(it={},u.set(et,it));const Q=N(R);if(Q!==I.__cacheKey){it[Q]===void 0&&(it[Q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),it[Q].usedTimes++;const Pt=it[I.__cacheKey];Pt!==void 0&&(it[I.__cacheKey].usedTimes--,Pt.usedTimes===0&&b(R)),I.__cacheKey=Q,I.__webglTexture=it[Q].texture}return Z}function q(I,R,Z){let et=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(et=n.TEXTURE_3D);const it=ft(I,R),Q=R.source;e.bindTexture(et,I.__webglTexture,n.TEXTURE0+Z);const Pt=i.get(Q);if(Q.version!==Pt.__version||it===!0){e.activeTexture(n.TEXTURE0+Z);const vt=ee.getPrimaries(ee.workingColorSpace),bt=R.colorSpace===Kn?null:ee.getPrimaries(R.colorSpace),Qt=R.colorSpace===Kn||vt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ct=v(R.image,!1,s.maxTextureSize);ct=Me(R,ct);const Tt=o.convert(R.format,R.colorSpace),Ft=o.convert(R.type);let Ot=M(R.internalFormat,Tt,Ft,R.colorSpace,R.isVideoTexture);ht(et,R);let Et;const $t=R.mipmaps,Wt=R.isVideoTexture!==!0,ge=Pt.__version===void 0||it===!0,H=Q.dataReady,mt=S(R,ct);if(R.isDepthTexture)Ot=y(R.format===eo,R.type),ge&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,Ot,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Ot,ct.width,ct.height,0,Tt,Ft,null));else if(R.isDataTexture)if($t.length>0){Wt&&ge&&e.texStorage2D(n.TEXTURE_2D,mt,Ot,$t[0].width,$t[0].height);for(let J=0,nt=$t.length;J<nt;J++)Et=$t[J],Wt?H&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Et.width,Et.height,Tt,Ft,Et.data):e.texImage2D(n.TEXTURE_2D,J,Ot,Et.width,Et.height,0,Tt,Ft,Et.data);R.generateMipmaps=!1}else Wt?(ge&&e.texStorage2D(n.TEXTURE_2D,mt,Ot,ct.width,ct.height),H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,Tt,Ft,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Ot,ct.width,ct.height,0,Tt,Ft,ct.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Wt&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ot,$t[0].width,$t[0].height,ct.depth);for(let J=0,nt=$t.length;J<nt;J++)if(Et=$t[J],R.format!==Pn)if(Tt!==null)if(Wt){if(H)if(R.layerUpdates.size>0){const Mt=lf(Et.width,Et.height,R.format,R.type);for(const xt of R.layerUpdates){const Gt=Et.data.subarray(xt*Mt/Et.data.BYTES_PER_ELEMENT,(xt+1)*Mt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,xt,Et.width,Et.height,1,Tt,Gt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ct.depth,Tt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Ot,Et.width,Et.height,ct.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Et.width,Et.height,ct.depth,Tt,Ft,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,Ot,Et.width,Et.height,ct.depth,0,Tt,Ft,Et.data)}else{Wt&&ge&&e.texStorage2D(n.TEXTURE_2D,mt,Ot,$t[0].width,$t[0].height);for(let J=0,nt=$t.length;J<nt;J++)Et=$t[J],R.format!==Pn?Tt!==null?Wt?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Et.width,Et.height,Tt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,J,Ot,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?H&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Et.width,Et.height,Tt,Ft,Et.data):e.texImage2D(n.TEXTURE_2D,J,Ot,Et.width,Et.height,0,Tt,Ft,Et.data)}else if(R.isDataArrayTexture)if(Wt){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Ot,ct.width,ct.height,ct.depth),H)if(R.layerUpdates.size>0){const J=lf(ct.width,ct.height,R.format,R.type);for(const nt of R.layerUpdates){const Mt=ct.data.subarray(nt*J/ct.data.BYTES_PER_ELEMENT,(nt+1)*J/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ct.width,ct.height,1,Tt,Ft,Mt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Ft,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ot,ct.width,ct.height,ct.depth,0,Tt,Ft,ct.data);else if(R.isData3DTexture)Wt?(ge&&e.texStorage3D(n.TEXTURE_3D,mt,Ot,ct.width,ct.height,ct.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Ft,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Ot,ct.width,ct.height,ct.depth,0,Tt,Ft,ct.data);else if(R.isFramebufferTexture){if(ge)if(Wt)e.texStorage2D(n.TEXTURE_2D,mt,Ot,ct.width,ct.height);else{let J=ct.width,nt=ct.height;for(let Mt=0;Mt<mt;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,Ot,J,nt,0,Tt,Ft,null),J>>=1,nt>>=1}}else if($t.length>0){if(Wt&&ge){const J=Dt($t[0]);e.texStorage2D(n.TEXTURE_2D,mt,Ot,J.width,J.height)}for(let J=0,nt=$t.length;J<nt;J++)Et=$t[J],Wt?H&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Tt,Ft,Et):e.texImage2D(n.TEXTURE_2D,J,Ot,Tt,Ft,Et);R.generateMipmaps=!1}else if(Wt){if(ge){const J=Dt(ct);e.texStorage2D(n.TEXTURE_2D,mt,Ot,J.width,J.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Ft,ct)}else e.texImage2D(n.TEXTURE_2D,0,Ot,Tt,Ft,ct);d(R)&&p(et),Pt.__version=Q.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function st(I,R,Z){if(R.image.length!==6)return;const et=ft(I,R),it=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+Z);const Q=i.get(it);if(it.version!==Q.__version||et===!0){e.activeTexture(n.TEXTURE0+Z);const Pt=ee.getPrimaries(ee.workingColorSpace),vt=R.colorSpace===Kn?null:ee.getPrimaries(R.colorSpace),bt=R.colorSpace===Kn||Pt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Qt=R.isCompressedTexture||R.image[0].isCompressedTexture,ct=R.image[0]&&R.image[0].isDataTexture,Tt=[];for(let nt=0;nt<6;nt++)!Qt&&!ct?Tt[nt]=v(R.image[nt],!0,s.maxCubemapSize):Tt[nt]=ct?R.image[nt].image:R.image[nt],Tt[nt]=Me(R,Tt[nt]);const Ft=Tt[0],Ot=o.convert(R.format,R.colorSpace),Et=o.convert(R.type),$t=M(R.internalFormat,Ot,Et,R.colorSpace),Wt=R.isVideoTexture!==!0,ge=Q.__version===void 0||et===!0,H=it.dataReady;let mt=S(R,Ft);ht(n.TEXTURE_CUBE_MAP,R);let J;if(Qt){Wt&&ge&&e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,$t,Ft.width,Ft.height);for(let nt=0;nt<6;nt++){J=Tt[nt].mipmaps;for(let Mt=0;Mt<J.length;Mt++){const xt=J[Mt];R.format!==Pn?Ot!==null?Wt?H&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,xt.width,xt.height,Ot,xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,$t,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,0,0,xt.width,xt.height,Ot,Et,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt,$t,xt.width,xt.height,0,Ot,Et,xt.data)}}}else{if(J=R.mipmaps,Wt&&ge){J.length>0&&mt++;const nt=Dt(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,mt,$t,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ct){Wt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Tt[nt].width,Tt[nt].height,Ot,Et,Tt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,Tt[nt].width,Tt[nt].height,0,Ot,Et,Tt[nt].data);for(let Mt=0;Mt<J.length;Mt++){const Gt=J[Mt].image[nt].image;Wt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Gt.width,Gt.height,Ot,Et,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,$t,Gt.width,Gt.height,0,Ot,Et,Gt.data)}}else{Wt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ot,Et,Tt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,$t,Ot,Et,Tt[nt]);for(let Mt=0;Mt<J.length;Mt++){const xt=J[Mt];Wt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,0,0,Ot,Et,xt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Mt+1,$t,Ot,Et,xt.image[nt])}}}d(R)&&p(n.TEXTURE_CUBE_MAP),Q.__version=it.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ut(I,R,Z,et,it,Q){const Pt=o.convert(Z.format,Z.colorSpace),vt=o.convert(Z.type),bt=M(Z.internalFormat,Pt,vt,Z.colorSpace),Qt=i.get(R),ct=i.get(Z);if(ct.__renderTarget=R,!Qt.__hasExternalTextures){const Tt=Math.max(1,R.width>>Q),Ft=Math.max(1,R.height>>Q);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,bt,Tt,Ft,R.depth,0,Pt,vt,null):e.texImage2D(it,Q,bt,Tt,Ft,0,Pt,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Kt(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,it,ct.__webglTexture,0,jt(R)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,it,ct.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(I,R,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),R.depthBuffer){const et=R.depthTexture,it=et&&et.isDepthTexture?et.type:null,Q=y(R.stencilBuffer,it),Pt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=jt(R);Kt(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,Q,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,Q,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Q,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,I)}else{const et=R.textures;for(let it=0;it<et.length;it++){const Q=et[it],Pt=o.convert(Q.format,Q.colorSpace),vt=o.convert(Q.type),bt=M(Q.internalFormat,Pt,vt,Q.colorSpace),Qt=jt(R);Z&&Kt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,bt,R.width,R.height):Kt(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt,bt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,bt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(R.depthTexture);et.__renderTarget=R,(!et.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),B(R.depthTexture,0);const it=et.__webglTexture,Q=jt(R);if(R.depthTexture.format===qs)Kt(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(R.depthTexture.format===eo)Kt(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function dt(I){const R=i.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const et=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),et){const it=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,et.removeEventListener("dispose",it)};et.addEventListener("dispose",it),R.__depthDisposeCallback=it}R.__boundDepthTexture=et}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");ot(R.__webglFramebuffer,I)}else if(Z){R.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[et]),R.__webglDepthbuffer[et]===void 0)R.__webglDepthbuffer[et]=n.createRenderbuffer(),rt(R.__webglDepthbuffer[et],I,!1);else{const it=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=R.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),rt(R.__webglDepthbuffer,I,!1);else{const et=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(I,R,Z){const et=i.get(I);R!==void 0&&ut(et.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&dt(I)}function qt(I){const R=I.texture,Z=i.get(I),et=i.get(R);I.addEventListener("dispose",w);const it=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Pt=it.length>1;if(Pt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=R.version,r.memory.textures++),Q){Z.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[vt]=[];for(let bt=0;bt<R.mipmaps.length;bt++)Z.__webglFramebuffer[vt][bt]=n.createFramebuffer()}else Z.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let vt=0;vt<R.mipmaps.length;vt++)Z.__webglFramebuffer[vt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let vt=0,bt=it.length;vt<bt;vt++){const Qt=i.get(it[vt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&Kt(I)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let vt=0;vt<it.length;vt++){const bt=it[vt];Z.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[vt]);const Qt=o.convert(bt.format,bt.colorSpace),ct=o.convert(bt.type),Tt=M(bt.internalFormat,Qt,ct,bt.colorSpace,I.isXRRenderTarget===!0),Ft=jt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,Tt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),ht(n.TEXTURE_CUBE_MAP,R);for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0)for(let bt=0;bt<R.mipmaps.length;bt++)ut(Z.__webglFramebuffer[vt][bt],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,bt);else ut(Z.__webglFramebuffer[vt],I,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);d(R)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let vt=0,bt=it.length;vt<bt;vt++){const Qt=it[vt],ct=i.get(Qt);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),ht(n.TEXTURE_2D,Qt),ut(Z.__webglFramebuffer,I,Qt,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,0),d(Qt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,et.__webglTexture),ht(vt,R),R.mipmaps&&R.mipmaps.length>0)for(let bt=0;bt<R.mipmaps.length;bt++)ut(Z.__webglFramebuffer[bt],I,R,n.COLOR_ATTACHMENT0,vt,bt);else ut(Z.__webglFramebuffer,I,R,n.COLOR_ATTACHMENT0,vt,0);d(R)&&p(vt),e.unbindTexture()}I.depthBuffer&&dt(I)}function me(I){const R=I.textures;for(let Z=0,et=R.length;Z<et;Z++){const it=R[Z];if(d(it)){const Q=x(I),Pt=i.get(it).__webglTexture;e.bindTexture(Q,Pt),p(Q),e.unbindTexture()}}}const Xt=[],F=[];function Xe(I){if(I.samples>0){if(Kt(I)===!1){const R=I.textures,Z=I.width,et=I.height;let it=n.COLOR_BUFFER_BIT;const Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(I),vt=R.length>1;if(vt)for(let bt=0;bt<R.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let bt=0;bt<R.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);const Qt=i.get(R[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qt,0)}n.blitFramebuffer(0,0,Z,et,0,0,Z,et,it,n.NEAREST),a===!0&&(Xt.length=0,F.length=0,Xt.push(n.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Xt.push(Q),F.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let bt=0;bt<R.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);const Qt=i.get(R[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&a){const R=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function jt(I){return Math.min(s.maxSamples,I.samples)}function Kt(I){const R=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Lt(I){const R=r.render.frame;f.get(I)!==R&&(f.set(I,R),I.update())}function Me(I,R){const Z=I.colorSpace,et=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==no&&Z!==Kn&&(ee.getTransfer(Z)===he?(et!==Pn||it!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function Dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=G,this.rebindTextures=_t,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=Kt}function Yv(n,t){function e(i,s=Kn){let o;const r=ee.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Du)return n.BYTE;if(i===Lu)return n.SHORT;if(i===Wo)return n.UNSIGNED_SHORT;if(i===Sc)return n.INT;if(i===us)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Qn)return n.HALF_FLOAT;if(i===Uu)return n.ALPHA;if(i===Nu)return n.RGB;if(i===Pn)return n.RGBA;if(i===Fu)return n.LUMINANCE;if(i===Ou)return n.LUMINANCE_ALPHA;if(i===qs)return n.DEPTH_COMPONENT;if(i===eo)return n.DEPTH_STENCIL;if(i===ua)return n.RED;if(i===Ec)return n.RED_INTEGER;if(i===ku)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Ac)return n.RGBA_INTEGER;if(i===Br||i===zr||i===Gr||i===Hr)if(r===he)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Br)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Br)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rl||i===Pl||i===Dl||i===Ll)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Rl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Il||i===Ul||i===Nl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Il||i===Ul)return r===he?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Nl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Fl||i===Ol||i===kl||i===Bl||i===zl||i===Gl||i===Hl||i===Wl||i===Vl||i===Xl||i===Zl||i===Yl||i===ql||i===jl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Fl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ql)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return r===he?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wr||i===Kl||i===$l)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Wr)return r===he?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bu||i===Jl||i===Ql||i===tc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Wr)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Jl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===to?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new en,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ke({vertexShader:qv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new ho(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $v extends ds{constructor(t,e){super();const i=this;let s=null,o=1,r=null,l="local-floor",a=1,c=null,f=null,h=null,u=null,g=null,m=null;const v=new Kv,d=e.getContextAttributes();let p=null,x=null;const M=[],y=[],S=new yt;let T=null;const w=new Mn;w.viewport=new de;const A=new Mn;A.viewport=new de;const b=[w,A],E=new g0;let C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let st=M[q];return st===void 0&&(st=new za,M[q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(q){let st=M[q];return st===void 0&&(st=new za,M[q]=st),st.getGripSpace()},this.getHand=function(q){let st=M[q];return st===void 0&&(st=new za,M[q]=st),st.getHandSpace()};function D(q){const st=y.indexOf(q.inputSource);if(st===-1)return;const ut=M[st];ut!==void 0&&(ut.update(q.inputSource,q.frame,c||r),ut.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",B);for(let q=0;q<M.length;q++){const st=y[q];st!==null&&(y[q]=null,M[q].disconnect(st))}C=null,L=null,v.reset(),t.setRenderTarget(p),g=null,u=null,h=null,s=null,x=null,ft.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",B),d.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,rt=null,ot=null;d.depth&&(ot=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=d.stencil?eo:qs,rt=d.stencil?to:us);const dt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Dn(u.textureWidth,u.textureHeight,{format:Pn,type:Vn,depthTexture:new id(u.textureWidth,u.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ut={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),x=new Dn(g.framebufferWidth,g.framebufferHeight,{format:Pn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(a),c=null,r=await s.requestReferenceSpace(l),ft.setContext(s),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(q){for(let st=0;st<q.removed.length;st++){const ut=q.removed[st],rt=y.indexOf(ut);rt>=0&&(y[rt]=null,M[rt].disconnect(ut))}for(let st=0;st<q.added.length;st++){const ut=q.added[st];let rt=y.indexOf(ut);if(rt===-1){for(let dt=0;dt<M.length;dt++)if(dt>=y.length){y.push(ut),rt=dt;break}else if(y[dt]===null){y[dt]=ut,rt=dt;break}if(rt===-1)break}const ot=M[rt];ot&&ot.connect(ut)}}const O=new k,V=new k;function G(q,st,ut){O.setFromMatrixPosition(st.matrixWorld),V.setFromMatrixPosition(ut.matrixWorld);const rt=O.distanceTo(V),ot=st.projectionMatrix.elements,dt=ut.projectionMatrix.elements,_t=ot[14]/(ot[10]-1),qt=ot[14]/(ot[10]+1),me=(ot[9]+1)/ot[5],Xt=(ot[9]-1)/ot[5],F=(ot[8]-1)/ot[0],Xe=(dt[8]+1)/dt[0],jt=_t*F,Kt=_t*Xe,Lt=rt/(-F+Xe),Me=Lt*-F;if(st.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Me),q.translateZ(Lt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),ot[10]===-1)q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Dt=_t+Lt,I=qt+Lt,R=jt-Me,Z=Kt+(rt-Me),et=me*qt/I*Dt,it=Xt*qt/I*Dt;q.projectionMatrix.makePerspective(R,Z,et,it,Dt,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function K(q,st){st===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(st.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let st=q.near,ut=q.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(ut=v.depthFar)),E.near=A.near=w.near=st,E.far=A.far=w.far=ut,(C!==E.near||L!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,L=E.far),w.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,E.layers.mask=w.layers.mask|A.layers.mask;const rt=q.parent,ot=E.cameras;K(E,rt);for(let dt=0;dt<ot.length;dt++)K(ot[dt],rt);ot.length===2?G(E,w,A):E.projectionMatrix.copy(w.projectionMatrix),$(q,E,rt)};function $(q,st,ut){ut===null?q.matrix.copy(st.matrixWorld):(q.matrix.copy(ut.matrixWorld),q.matrix.invert(),q.matrix.multiply(st.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Vo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&g===null))return a},this.setFoveation=function(q){a=q,u!==null&&(u.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)};let tt=null;function ht(q,st){if(f=st.getViewerPose(c||r),m=st,f!==null){const ut=f.views;g!==null&&(t.setRenderTargetFramebuffer(x,g.framebuffer),t.setRenderTarget(x));let rt=!1;ut.length!==E.cameras.length&&(E.cameras.length=0,rt=!0);for(let _t=0;_t<ut.length;_t++){const qt=ut[_t];let me=null;if(g!==null)me=g.getViewport(qt);else{const F=h.getViewSubImage(u,qt);me=F.viewport,_t===0&&(t.setRenderTargetTextures(x,F.colorTexture,u.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(x))}let Xt=b[_t];Xt===void 0&&(Xt=new Mn,Xt.layers.enable(_t),Xt.viewport=new de,b[_t]=Xt),Xt.matrix.fromArray(qt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(qt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(me.x,me.y,me.width,me.height),_t===0&&(E.matrix.copy(Xt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),rt===!0&&E.cameras.push(Xt)}const ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const _t=h.getDepthInformation(ut[0]);_t&&_t.isValid&&_t.texture&&v.init(t,_t,s.renderState)}}for(let ut=0;ut<M.length;ut++){const rt=y[ut],ot=M[ut];rt!==null&&ot!==void 0&&ot.update(rt,st,c||r)}tt&&tt(q,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}const ft=new rd;ft.setAnimationLoop(ht),this.setAnimationLoop=function(q){tt=q},this.dispose=function(){}}}const Ki=new Xn,Jv=new Jt;function Qv(n,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,Ku(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,x,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(d,p):p.isMeshToonMaterial?(o(d,p),h(d,p)):p.isMeshPhongMaterial?(o(d,p),f(d,p)):p.isMeshStandardMaterial?(o(d,p),u(d,p),p.isMeshPhysicalMaterial&&g(d,p,y)):p.isMeshMatcapMaterial?(o(d,p),m(d,p)):p.isMeshDepthMaterial?o(d,p):p.isMeshDistanceMaterial?(o(d,p),v(d,p)):p.isMeshNormalMaterial?o(d,p):p.isLineBasicMaterial?(r(d,p),p.isLineDashedMaterial&&l(d,p)):p.isPointsMaterial?a(d,p,x,M):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===cn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===cn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,y=x.envMapRotation;M&&(d.envMap.value=M,Ki.copy(y),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),d.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(Ki)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function r(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function l(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function a(d,p,x,M){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*x,d.scale.value=M*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function f(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function h(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function g(d,p,x){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,p){p.matcap&&(d.matcap.value=p.matcap)}function v(d,p){const x=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tx(n,t,e,i){let s={},o={},r=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(x,M){const y=M.program;i.uniformBlockBinding(x,y)}function c(x,M){let y=s[x.id];y===void 0&&(m(x),y=f(x),s[x.id]=y,x.addEventListener("dispose",d));const S=M.program;i.updateUBOMapping(x,S);const T=t.render.frame;o[x.id]!==T&&(u(x),o[x.id]=T)}function f(x){const M=h();x.__bindingPointIndex=M;const y=n.createBuffer(),S=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function h(){for(let x=0;x<l;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const M=s[x.id],y=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,w=y.length;T<w;T++){const A=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,E=A.length;b<E;b++){const C=A[b];if(g(C,T,b,S)===!0){const L=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let N=0;for(let B=0;B<D.length;B++){const O=D[B],V=v(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,L+N,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,N),N+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(x,M,y,S){const T=x.value,w=M+"_"+y;if(S[w]===void 0)return typeof T=="number"||typeof T=="boolean"?S[w]=T:S[w]=T.clone(),!0;{const A=S[w];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return S[w]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(x){const M=x.uniforms;let y=0;const S=16;for(let w=0,A=M.length;w<A;w++){const b=Array.isArray(M[w])?M[w]:[M[w]];for(let E=0,C=b.length;E<C;E++){const L=b[E],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,B=D.length;N<B;N++){const O=D[N],V=v(O),G=y%S,K=G%V.boundary,$=G+K;y+=K,$!==0&&S-$<V.storage&&(y+=S-$),L.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=V.storage}}}const T=y%S;return T>0&&(y+=S-T),x.__size=y,x.__cache={},this}function v(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function d(x){const M=x.target;M.removeEventListener("dispose",d);const y=r.indexOf(M.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function p(){for(const x in s)n.deleteBuffer(s[x]);r=[],s={},o={}}return{bind:a,update:c,dispose:p}}class ex{constructor(t={}){const{canvas:e=Cm(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;const m=new Uint32Array(4),v=new Int32Array(4);let d=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=ki,this.toneMappingExposure=1;const y=this;let S=!1,T=0,w=0,A=null,b=-1,E=null;const C=new de,L=new de;let D=null;const N=new At(0);let B=0,O=e.width,V=e.height,G=1,K=null,$=null;const tt=new de(0,0,O,V),ht=new de(0,0,O,V);let ft=!1;const q=new Uc;let st=!1,ut=!1;this.transmissionResolutionScale=1;const rt=new Jt,ot=new Jt,dt=new k,_t=new de,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Xt(){return A===null?G:1}let F=i;function Xe(P,W){return e.getContext(P,W)}try{const P={alpha:!0,depth:s,stencil:o,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xc}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),F===null){const W="webgl2";if(F=Xe(W,P),F===null)throw Xe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let jt,Kt,Lt,Me,Dt,I,R,Z,et,it,Q,Pt,vt,bt,Qt,ct,Tt,Ft,Ot,Et,$t,Wt,ge,H;function mt(){jt=new f_(F),jt.init(),Wt=new Yv(F,jt),Kt=new s_(F,jt,t,Wt),Lt=new Xv(F,jt),Kt.reverseDepthBuffer&&u&&Lt.buffers.depth.setReversed(!0),Me=new p_(F),Dt=new Lv,I=new Zv(F,jt,Lt,Dt,Kt,Wt,Me),R=new r_(y),Z=new h_(y),et=new M0(F),ge=new n_(F,et),it=new u_(F,et,Me,ge),Q=new g_(F,it,et,Me),Ot=new m_(F,Kt,I),ct=new o_(Dt),Pt=new Dv(y,R,Z,jt,Kt,ge,ct),vt=new Qv(y,Dt),bt=new Uv,Qt=new zv(jt),Ft=new e_(y,R,Z,Lt,Q,g,a),Tt=new Wv(y,Q,Kt),H=new tx(F,Me,Kt,Lt),Et=new i_(F,jt,Me),$t=new d_(F,jt,Me),Me.programs=Pt.programs,y.capabilities=Kt,y.extensions=jt,y.properties=Dt,y.renderLists=bt,y.shadowMap=Tt,y.state=Lt,y.info=Me}mt();const J=new $v(y,F);this.xr=J,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const P=jt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=jt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(P){P!==void 0&&(G=P,this.setSize(O,V,!1))},this.getSize=function(P){return P.set(O,V)},this.setSize=function(P,W,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,V=W,e.width=Math.floor(P*G),e.height=Math.floor(W*G),Y===!0&&(e.style.width=P+"px",e.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(O*G,V*G).floor()},this.setDrawingBufferSize=function(P,W,Y){O=P,V=W,G=Y,e.width=Math.floor(P*Y),e.height=Math.floor(W*Y),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(tt)},this.setViewport=function(P,W,Y,j){P.isVector4?tt.set(P.x,P.y,P.z,P.w):tt.set(P,W,Y,j),Lt.viewport(C.copy(tt).multiplyScalar(G).round())},this.getScissor=function(P){return P.copy(ht)},this.setScissor=function(P,W,Y,j){P.isVector4?ht.set(P.x,P.y,P.z,P.w):ht.set(P,W,Y,j),Lt.scissor(L.copy(ht).multiplyScalar(G).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(P){Lt.setScissorTest(ft=P)},this.setOpaqueSort=function(P){K=P},this.setTransparentSort=function(P){$=P},this.getClearColor=function(P){return P.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,Y=!0){let j=0;if(P){let X=!1;if(A!==null){const at=A.texture.format;X=at===Ac||at===wc||at===Ec}if(X){const at=A.texture.type,gt=at===Vn||at===us||at===Wo||at===to||at===bc||at===Tc,St=Ft.getClearColor(),wt=Ft.getClearAlpha(),kt=St.r,Bt=St.g,It=St.b;gt?(m[0]=kt,m[1]=Bt,m[2]=It,m[3]=wt,F.clearBufferuiv(F.COLOR,0,m)):(v[0]=kt,v[1]=Bt,v[2]=It,v[3]=wt,F.clearBufferiv(F.COLOR,0,v))}else j|=F.COLOR_BUFFER_BIT}W&&(j|=F.DEPTH_BUFFER_BIT),Y&&(j|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ft.dispose(),bt.dispose(),Qt.dispose(),Dt.dispose(),R.dispose(),Z.dispose(),Q.dispose(),ge.dispose(),H.dispose(),Pt.dispose(),J.dispose(),J.removeEventListener("sessionstart",sh),J.removeEventListener("sessionend",oh),Wi.stop()};function nt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const P=Me.autoReset,W=Tt.enabled,Y=Tt.autoUpdate,j=Tt.needsUpdate,X=Tt.type;mt(),Me.autoReset=P,Tt.enabled=W,Tt.autoUpdate=Y,Tt.needsUpdate=j,Tt.type=X}function xt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Gt(P){const W=P.target;W.removeEventListener("dispose",Gt),Ae(W)}function Ae(P){$e(P),Dt.remove(P)}function $e(P){const W=Dt.get(P).programs;W!==void 0&&(W.forEach(function(Y){Pt.releaseProgram(Y)}),P.isShaderMaterial&&Pt.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,Y,j,X,at){W===null&&(W=qt);const gt=X.isMesh&&X.matrixWorld.determinant()<0,St=Dd(P,W,Y,j,X);Lt.setMaterial(j,gt);let wt=Y.index,kt=1;if(j.wireframe===!0){if(wt=it.getWireframeAttribute(Y),wt===void 0)return;kt=2}const Bt=Y.drawRange,It=Y.attributes.position;let te=Bt.start*kt,oe=(Bt.start+Bt.count)*kt;at!==null&&(te=Math.max(te,at.start*kt),oe=Math.min(oe,(at.start+at.count)*kt)),wt!==null?(te=Math.max(te,0),oe=Math.min(oe,wt.count)):It!=null&&(te=Math.max(te,0),oe=Math.min(oe,It.count));const Oe=oe-te;if(Oe<0||Oe===1/0)return;ge.setup(X,j,St,Y,wt);let Ce,ne=Et;if(wt!==null&&(Ce=et.get(wt),ne=$t,ne.setIndex(Ce)),X.isMesh)j.wireframe===!0?(Lt.setLineWidth(j.wireframeLinewidth*Xt()),ne.setMode(F.LINES)):ne.setMode(F.TRIANGLES);else if(X.isLine){let Nt=j.linewidth;Nt===void 0&&(Nt=1),Lt.setLineWidth(Nt*Xt()),X.isLineSegments?ne.setMode(F.LINES):X.isLineLoop?ne.setMode(F.LINE_LOOP):ne.setMode(F.LINE_STRIP)}else X.isPoints?ne.setMode(F.POINTS):X.isSprite&&ne.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ne.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(jt.get("WEBGL_multi_draw"))ne.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Nt=X._multiDrawStarts,qe=X._multiDrawCounts,re=X._multiDrawCount,In=wt?et.get(wt).bytesPerElement:1,gs=Dt.get(j).currentProgram.getUniforms();for(let gn=0;gn<re;gn++)gs.setValue(F,"_gl_DrawID",gn),ne.render(Nt[gn]/In,qe[gn])}else if(X.isInstancedMesh)ne.renderInstances(te,Oe,X.count);else if(Y.isInstancedBufferGeometry){const Nt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,qe=Math.min(Y.instanceCount,Nt);ne.renderInstances(te,Oe,qe)}else ne.render(te,Oe)};function ce(P,W,Y){P.transparent===!0&&P.side===Bn&&P.forceSinglePass===!1?(P.side=cn,P.needsUpdate=!0,tr(P,W,Y),P.side=zi,P.needsUpdate=!0,tr(P,W,Y),P.side=Bn):tr(P,W,Y)}this.compile=function(P,W,Y=null){Y===null&&(Y=P),p=Qt.get(Y),p.init(W),M.push(p),Y.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),P!==Y&&P.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const j=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const at=X.material;if(at)if(Array.isArray(at))for(let gt=0;gt<at.length;gt++){const St=at[gt];ce(St,Y,X),j.add(St)}else ce(at,Y,X),j.add(at)}),p=M.pop(),j},this.compileAsync=function(P,W,Y=null){const j=this.compile(P,W,Y);return new Promise(X=>{function at(){if(j.forEach(function(gt){Dt.get(gt).currentProgram.isReady()&&j.delete(gt)}),j.size===0){X(P);return}setTimeout(at,10)}jt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Ln=null;function oi(P){Ln&&Ln(P)}function sh(){Wi.stop()}function oh(){Wi.start()}const Wi=new rd;Wi.setAnimationLoop(oi),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(P){Ln=P,J.setAnimationLoop(P),P===null?Wi.stop():Wi.start()},J.addEventListener("sessionstart",sh),J.addEventListener("sessionend",oh),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(W),W=J.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,W,A),p=Qt.get(P,M.length),p.init(W),M.push(p),ot.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),q.setFromProjectionMatrix(ot),ut=this.localClippingEnabled,st=ct.init(this.clippingPlanes,ut),d=bt.get(P,x.length),d.init(),x.push(d),J.enabled===!0&&J.isPresenting===!0){const at=y.xr.getDepthSensingMesh();at!==null&&_a(at,W,-1/0,y.sortObjects)}_a(P,W,0,y.sortObjects),d.finish(),y.sortObjects===!0&&d.sort(K,$),me=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,me&&Ft.addToRenderList(d,P),this.info.render.frame++,st===!0&&ct.beginShadows();const Y=p.state.shadowsArray;Tt.render(Y,P,W),st===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=d.opaque,X=d.transmissive;if(p.setupLights(),W.isArrayCamera){const at=W.cameras;if(X.length>0)for(let gt=0,St=at.length;gt<St;gt++){const wt=at[gt];ah(j,X,P,wt)}me&&Ft.render(P);for(let gt=0,St=at.length;gt<St;gt++){const wt=at[gt];rh(d,P,wt,wt.viewport)}}else X.length>0&&ah(j,X,P,W),me&&Ft.render(P),rh(d,P,W);A!==null&&w===0&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(y,P,W),ge.resetDefaultState(),b=-1,E=null,M.pop(),M.length>0?(p=M[M.length-1],st===!0&&ct.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?d=x[x.length-1]:d=null};function _a(P,W,Y,j){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)Y=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||q.intersectsSprite(P)){j&&_t.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ot);const gt=Q.update(P),St=P.material;St.visible&&d.push(P,gt,St,Y,_t.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||q.intersectsObject(P))){const gt=Q.update(P),St=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),_t.copy(P.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),_t.copy(gt.boundingSphere.center)),_t.applyMatrix4(P.matrixWorld).applyMatrix4(ot)),Array.isArray(St)){const wt=gt.groups;for(let kt=0,Bt=wt.length;kt<Bt;kt++){const It=wt[kt],te=St[It.materialIndex];te&&te.visible&&d.push(P,gt,te,Y,_t.z,It)}}else St.visible&&d.push(P,gt,St,Y,_t.z,null)}}const at=P.children;for(let gt=0,St=at.length;gt<St;gt++)_a(at[gt],W,Y,j)}function rh(P,W,Y,j){const X=P.opaque,at=P.transmissive,gt=P.transparent;p.setupLightsView(Y),st===!0&&ct.setGlobalState(y.clippingPlanes,Y),j&&Lt.viewport(C.copy(j)),X.length>0&&Qo(X,W,Y),at.length>0&&Qo(at,W,Y),gt.length>0&&Qo(gt,W,Y),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function ah(P,W,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Dn(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float")?Qn:Vn,minFilter:Fi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const at=p.state.transmissionRenderTarget[j.id],gt=j.viewport||C;at.setSize(gt.z*y.transmissionResolutionScale,gt.w*y.transmissionResolutionScale);const St=y.getRenderTarget();y.setRenderTarget(at),y.getClearColor(N),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),me&&Ft.render(Y);const wt=y.toneMapping;y.toneMapping=ki;const kt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),st===!0&&ct.setGlobalState(y.clippingPlanes,j),Qo(P,Y,j),I.updateMultisampleRenderTarget(at),I.updateRenderTargetMipmap(at),jt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let It=0,te=W.length;It<te;It++){const oe=W[It],Oe=oe.object,Ce=oe.geometry,ne=oe.material,Nt=oe.group;if(ne.side===Bn&&Oe.layers.test(j.layers)){const qe=ne.side;ne.side=cn,ne.needsUpdate=!0,lh(Oe,Y,j,Ce,ne,Nt),ne.side=qe,ne.needsUpdate=!0,Bt=!0}}Bt===!0&&(I.updateMultisampleRenderTarget(at),I.updateRenderTargetMipmap(at))}y.setRenderTarget(St),y.setClearColor(N,B),kt!==void 0&&(j.viewport=kt),y.toneMapping=wt}function Qo(P,W,Y){const j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,at=P.length;X<at;X++){const gt=P[X],St=gt.object,wt=gt.geometry,kt=j===null?gt.material:j,Bt=gt.group;St.layers.test(Y.layers)&&lh(St,W,Y,wt,kt,Bt)}}function lh(P,W,Y,j,X,at){P.onBeforeRender(y,W,Y,j,X,at),P.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(y,W,Y,j,P,at),X.transparent===!0&&X.side===Bn&&X.forceSinglePass===!1?(X.side=cn,X.needsUpdate=!0,y.renderBufferDirect(Y,W,j,X,P,at),X.side=zi,X.needsUpdate=!0,y.renderBufferDirect(Y,W,j,X,P,at),X.side=Bn):y.renderBufferDirect(Y,W,j,X,P,at),P.onAfterRender(y,W,Y,j,X,at)}function tr(P,W,Y){W.isScene!==!0&&(W=qt);const j=Dt.get(P),X=p.state.lights,at=p.state.shadowsArray,gt=X.state.version,St=Pt.getParameters(P,X.state,at,W,Y),wt=Pt.getProgramCacheKey(St);let kt=j.programs;j.environment=P.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(P.isMeshStandardMaterial?Z:R).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,kt===void 0&&(P.addEventListener("dispose",Gt),kt=new Map,j.programs=kt);let Bt=kt.get(wt);if(Bt!==void 0){if(j.currentProgram===Bt&&j.lightsStateVersion===gt)return hh(P,St),Bt}else St.uniforms=Pt.getUniforms(P),P.onBeforeCompile(St,y),Bt=Pt.acquireProgram(St,wt),kt.set(wt,Bt),j.uniforms=St.uniforms;const It=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(It.clippingPlanes=ct.uniform),hh(P,St),j.needsLights=Id(P),j.lightsStateVersion=gt,j.needsLights&&(It.ambientLightColor.value=X.state.ambient,It.lightProbe.value=X.state.probe,It.directionalLights.value=X.state.directional,It.directionalLightShadows.value=X.state.directionalShadow,It.spotLights.value=X.state.spot,It.spotLightShadows.value=X.state.spotShadow,It.rectAreaLights.value=X.state.rectArea,It.ltc_1.value=X.state.rectAreaLTC1,It.ltc_2.value=X.state.rectAreaLTC2,It.pointLights.value=X.state.point,It.pointLightShadows.value=X.state.pointShadow,It.hemisphereLights.value=X.state.hemi,It.directionalShadowMap.value=X.state.directionalShadowMap,It.directionalShadowMatrix.value=X.state.directionalShadowMatrix,It.spotShadowMap.value=X.state.spotShadowMap,It.spotLightMatrix.value=X.state.spotLightMatrix,It.spotLightMap.value=X.state.spotLightMap,It.pointShadowMap.value=X.state.pointShadowMap,It.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Bt,j.uniformsList=null,Bt}function ch(P){if(P.uniformsList===null){const W=P.currentProgram.getUniforms();P.uniformsList=Vr.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function hh(P,W){const Y=Dt.get(P);Y.outputColorSpace=W.outputColorSpace,Y.batching=W.batching,Y.batchingColor=W.batchingColor,Y.instancing=W.instancing,Y.instancingColor=W.instancingColor,Y.instancingMorph=W.instancingMorph,Y.skinning=W.skinning,Y.morphTargets=W.morphTargets,Y.morphNormals=W.morphNormals,Y.morphColors=W.morphColors,Y.morphTargetsCount=W.morphTargetsCount,Y.numClippingPlanes=W.numClippingPlanes,Y.numIntersection=W.numClipIntersection,Y.vertexAlphas=W.vertexAlphas,Y.vertexTangents=W.vertexTangents,Y.toneMapping=W.toneMapping}function Dd(P,W,Y,j,X){W.isScene!==!0&&(W=qt),I.resetTextureUnits();const at=W.fog,gt=j.isMeshStandardMaterial?W.environment:null,St=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:no,wt=(j.isMeshStandardMaterial?Z:R).get(j.envMap||gt),kt=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Bt=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),It=!!Y.morphAttributes.position,te=!!Y.morphAttributes.normal,oe=!!Y.morphAttributes.color;let Oe=ki;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Oe=y.toneMapping);const Ce=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ne=Ce!==void 0?Ce.length:0,Nt=Dt.get(j),qe=p.state.lights;if(st===!0&&(ut===!0||P!==E)){const sn=P===E&&j.id===b;ct.setState(j,P,sn)}let re=!1;j.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==qe.state.version||Nt.outputColorSpace!==St||X.isBatchedMesh&&Nt.batching===!1||!X.isBatchedMesh&&Nt.batching===!0||X.isBatchedMesh&&Nt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Nt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Nt.instancing===!1||!X.isInstancedMesh&&Nt.instancing===!0||X.isSkinnedMesh&&Nt.skinning===!1||!X.isSkinnedMesh&&Nt.skinning===!0||X.isInstancedMesh&&Nt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Nt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Nt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Nt.instancingMorph===!1&&X.morphTexture!==null||Nt.envMap!==wt||j.fog===!0&&Nt.fog!==at||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ct.numPlanes||Nt.numIntersection!==ct.numIntersection)||Nt.vertexAlphas!==kt||Nt.vertexTangents!==Bt||Nt.morphTargets!==It||Nt.morphNormals!==te||Nt.morphColors!==oe||Nt.toneMapping!==Oe||Nt.morphTargetsCount!==ne)&&(re=!0):(re=!0,Nt.__version=j.version);let In=Nt.currentProgram;re===!0&&(In=tr(j,W,X));let gs=!1,gn=!1,mo=!1;const be=In.getUniforms(),bn=Nt.uniforms;if(Lt.useProgram(In.program)&&(gs=!0,gn=!0,mo=!0),j.id!==b&&(b=j.id,gn=!0),gs||E!==P){Lt.buffers.depth.getReversed()?(rt.copy(P.projectionMatrix),Pm(rt),Dm(rt),be.setValue(F,"projectionMatrix",rt)):be.setValue(F,"projectionMatrix",P.projectionMatrix),be.setValue(F,"viewMatrix",P.matrixWorldInverse);const dn=be.map.cameraPosition;dn!==void 0&&dn.setValue(F,dt.setFromMatrixPosition(P.matrixWorld)),Kt.logarithmicDepthBuffer&&be.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&be.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,gn=!0,mo=!0)}if(X.isSkinnedMesh){be.setOptional(F,X,"bindMatrix"),be.setOptional(F,X,"bindMatrixInverse");const sn=X.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),be.setValue(F,"boneTexture",sn.boneTexture,I))}X.isBatchedMesh&&(be.setOptional(F,X,"batchingTexture"),be.setValue(F,"batchingTexture",X._matricesTexture,I),be.setOptional(F,X,"batchingIdTexture"),be.setValue(F,"batchingIdTexture",X._indirectTexture,I),be.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&be.setValue(F,"batchingColorTexture",X._colorsTexture,I));const Tn=Y.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&Ot.update(X,Y,In),(gn||Nt.receiveShadow!==X.receiveShadow)&&(Nt.receiveShadow=X.receiveShadow,be.setValue(F,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(bn.envMap.value=wt,bn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(bn.envMapIntensity.value=W.environmentIntensity),gn&&(be.setValue(F,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&Ld(bn,mo),at&&j.fog===!0&&vt.refreshFogUniforms(bn,at),vt.refreshMaterialUniforms(bn,j,G,V,p.state.transmissionRenderTarget[P.id]),Vr.upload(F,ch(Nt),bn,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Vr.upload(F,ch(Nt),bn,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&be.setValue(F,"center",X.center),be.setValue(F,"modelViewMatrix",X.modelViewMatrix),be.setValue(F,"normalMatrix",X.normalMatrix),be.setValue(F,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const sn=j.uniformsGroups;for(let dn=0,va=sn.length;dn<va;dn++){const Vi=sn[dn];H.update(Vi,In),H.bind(Vi,In)}}return In}function Ld(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function Id(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,W,Y){Dt.get(P.texture).__webglTexture=W,Dt.get(P.depthTexture).__webglTexture=Y;const j=Dt.get(P);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Y===void 0,j.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,W){const Y=Dt.get(P);Y.__webglFramebuffer=W,Y.__useDefaultFramebuffer=W===void 0};const Ud=F.createFramebuffer();this.setRenderTarget=function(P,W=0,Y=0){A=P,T=W,w=Y;let j=!0,X=null,at=!1,gt=!1;if(P){const wt=Dt.get(P);if(wt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(F.FRAMEBUFFER,null),j=!1;else if(wt.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(wt.__hasExternalTextures)I.rebindTextures(P,Dt.get(P.texture).__webglTexture,Dt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const It=P.depthTexture;if(wt.__boundDepthTexture!==It){if(It!==null&&Dt.has(It)&&(P.width!==It.image.width||P.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}const kt=P.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(gt=!0);const Bt=Dt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Bt[W])?X=Bt[W][Y]:X=Bt[W],at=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?X=Dt.get(P).__webglMultisampledFramebuffer:Array.isArray(Bt)?X=Bt[Y]:X=Bt,C.copy(P.viewport),L.copy(P.scissor),D=P.scissorTest}else C.copy(tt).multiplyScalar(G).floor(),L.copy(ht).multiplyScalar(G).floor(),D=ft;if(Y!==0&&(X=Ud),Lt.bindFramebuffer(F.FRAMEBUFFER,X)&&j&&Lt.drawBuffers(P,X),Lt.viewport(C),Lt.scissor(L),Lt.setScissorTest(D),at){const wt=Dt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,wt.__webglTexture,Y)}else if(gt){const wt=Dt.get(P.texture),kt=W;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.__webglTexture,Y,kt)}else if(P!==null&&Y!==0){const wt=Dt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wt.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(P,W,Y,j,X,at,gt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Dt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){Lt.bindFramebuffer(F.FRAMEBUFFER,St);try{const wt=P.texture,kt=wt.format,Bt=wt.type;if(!Kt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-j&&Y>=0&&Y<=P.height-X&&F.readPixels(W,Y,j,X,Wt.convert(kt),Wt.convert(Bt),at)}finally{const wt=A!==null?Dt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(P,W,Y,j,X,at,gt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Dt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){const wt=P.texture,kt=wt.format,Bt=wt.type;if(!Kt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=P.width-j&&Y>=0&&Y<=P.height-X){Lt.bindFramebuffer(F.FRAMEBUFFER,St);const It=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,It),F.bufferData(F.PIXEL_PACK_BUFFER,at.byteLength,F.STREAM_READ),F.readPixels(W,Y,j,X,Wt.convert(kt),Wt.convert(Bt),0);const te=A!==null?Dt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(F.FRAMEBUFFER,te);const oe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Rm(F,oe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,It),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,at),F.deleteBuffer(It),F.deleteSync(oe),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,W=null,Y=0){P.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,P=arguments[1]);const j=Math.pow(2,-Y),X=Math.floor(P.image.width*j),at=Math.floor(P.image.height*j),gt=W!==null?W.x:0,St=W!==null?W.y:0;I.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,gt,St,X,at),Lt.unbindTexture()};const Nd=F.createFramebuffer(),Fd=F.createFramebuffer();this.copyTextureToTexture=function(P,W,Y=null,j=null,X=0,at=null){P.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1],W=arguments[2],at=arguments[3]||0,Y=null),at===null&&(X!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=X,X=0):at=0);let gt,St,wt,kt,Bt,It,te,oe,Oe;const Ce=P.isCompressedTexture?P.mipmaps[at]:P.image;if(Y!==null)gt=Y.max.x-Y.min.x,St=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,Bt=Y.min.y,It=Y.isBox3?Y.min.z:0;else{const Tn=Math.pow(2,-X);gt=Math.floor(Ce.width*Tn),St=Math.floor(Ce.height*Tn),P.isDataArrayTexture?wt=Ce.depth:P.isData3DTexture?wt=Math.floor(Ce.depth*Tn):wt=1,kt=0,Bt=0,It=0}j!==null?(te=j.x,oe=j.y,Oe=j.z):(te=0,oe=0,Oe=0);const ne=Wt.convert(W.format),Nt=Wt.convert(W.type);let qe;W.isData3DTexture?(I.setTexture3D(W,0),qe=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(I.setTexture2DArray(W,0),qe=F.TEXTURE_2D_ARRAY):(I.setTexture2D(W,0),qe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);const re=F.getParameter(F.UNPACK_ROW_LENGTH),In=F.getParameter(F.UNPACK_IMAGE_HEIGHT),gs=F.getParameter(F.UNPACK_SKIP_PIXELS),gn=F.getParameter(F.UNPACK_SKIP_ROWS),mo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ce.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,kt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,It);const be=P.isDataArrayTexture||P.isData3DTexture,bn=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){const Tn=Dt.get(P),sn=Dt.get(W),dn=Dt.get(Tn.__renderTarget),va=Dt.get(sn.__renderTarget);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,dn.__webglFramebuffer),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,va.__webglFramebuffer);for(let Vi=0;Vi<wt;Vi++)be&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(P).__webglTexture,X,It+Vi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(W).__webglTexture,at,Oe+Vi)),F.blitFramebuffer(kt,Bt,gt,St,te,oe,gt,St,F.DEPTH_BUFFER_BIT,F.NEAREST);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||Dt.has(P)){const Tn=Dt.get(P),sn=Dt.get(W);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,Nd),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Fd);for(let dn=0;dn<wt;dn++)be?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tn.__webglTexture,X,It+dn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tn.__webglTexture,X),bn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,at,Oe+dn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,at),X!==0?F.blitFramebuffer(kt,Bt,gt,St,te,oe,gt,St,F.COLOR_BUFFER_BIT,F.NEAREST):bn?F.copyTexSubImage3D(qe,at,te,oe,Oe+dn,kt,Bt,gt,St):F.copyTexSubImage2D(qe,at,te,oe,kt,Bt,gt,St);Lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else bn?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(qe,at,te,oe,Oe,gt,St,wt,ne,Nt,Ce.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(qe,at,te,oe,Oe,gt,St,wt,ne,Ce.data):F.texSubImage3D(qe,at,te,oe,Oe,gt,St,wt,ne,Nt,Ce):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,at,te,oe,gt,St,ne,Nt,Ce.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,at,te,oe,Ce.width,Ce.height,ne,Ce.data):F.texSubImage2D(F.TEXTURE_2D,at,te,oe,gt,St,ne,Nt,Ce);F.pixelStorei(F.UNPACK_ROW_LENGTH,re),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,In),F.pixelStorei(F.UNPACK_SKIP_PIXELS,gs),F.pixelStorei(F.UNPACK_SKIP_ROWS,gn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,mo),at===0&&W.generateMipmaps&&F.generateMipmap(qe),Lt.unbindTexture()},this.copyTextureToTexture3D=function(P,W,Y=null,j=null,X=0){return P.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,j=arguments[1]||null,P=arguments[2],W=arguments[3],X=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,W,Y,j,X)},this.initRenderTarget=function(P){Dt.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),Lt.unbindTexture()},this.resetState=function(){T=0,w=0,A=null,Lt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const z=128,An=16,so=z+2*An,ia=10,pa={top:0,side:1,bottom:2},Zo=["top","side","bottom"],zc=[{block:_.NeonPink,face:"side"},{block:_.NeonGold,face:"side"},{block:_.TactileYellow,face:"top"},{block:_.DarkSteel,face:"side"},{block:_.DarkSteel,face:"top"},{block:_.GlassTower,face:"side"},{block:_.WarmWindow,face:"side"},{block:_.CoolWindow,face:"side"},{block:_.ShojiWall,face:"side"},{block:_.LanternRed,face:"side"},{block:_.LanternRed,face:"top"},{block:_.LanternRed,face:"bottom"},{block:_.TrackRail,face:"side"},{block:_.TrackRail,face:"top"},{block:_.TowerRed,face:"side"},{block:_.ToriiVermilion,face:"side"}],Uo=ca*Zo.length+zc.length,fd=Uo+1,nx=new Map(zc.map(({block:n,face:t},e)=>[n*Zo.length+pa[t],ca*Zo.length+e])),No=ia*so,Fo=Math.ceil(fd/ia)*so,ud=Array.from({length:fd},(n,t)=>{const{x:e,y:i}=Gc(t);return{u0:(e+.5)/No,u1:(e+z-.5)/No,v0:1-(i+z-.5)/Fo,v1:1-(i+.5)/Fo}}),ix={東:[[0,2,10,2],[5,0,5,11],[2,4,8,4],[2,4,2,8],[8,4,8,8],[2,6,8,6],[2,8,8,8],[4,8,0,11],[6,8,10,11]],京:[[4,0,5,1],[0,2,10,2],[2,4,8,4],[2,4,2,7],[8,4,8,7],[2,7,8,7],[5,7,5,11],[5,11,4,11],[3,9,0,11],[7,9,10,11]],渋:[[0,1,2,2],[0,4,2,5],[2,8,0,11],[7,0,7,6],[7,3,10,3],[4,3,4,6],[3,6,10,6],[4,8,5,9],[9,8,8,9],[6,9,4,11],[8,10,10,11]],谷:[[4,0,1,3],[6,0,9,3],[5,3,0,7],[5,3,10,7],[2,7,8,7],[2,7,2,11],[8,7,8,11],[2,11,8,11]],桜:[[2,0,2,11],[0,4,4,4],[2,5,0,8],[2,5,4,7],[5,0,6,2],[7,0,7,2],[10,0,9,2],[7,3,5,8],[5,6,10,6],[9,6,8,9],[8,9,5,11],[5,8,10,11]],酒:[[0,0,2,1],[0,4,2,5],[2,8,0,11],[4,1,10,1],[4,4,10,4],[4,4,4,11],[10,4,10,11],[6,1,6,6],[6,6,5,7],[8,1,8,7],[8,7,9,7],[4,9,10,9],[4,11,10,11]],電:[[1,0,9,0],[5,0,5,5],[0,2,10,2],[0,2,0,4],[10,2,10,4],[2,3,3,3],[7,3,8,3],[2,5,3,5],[7,5,8,5],[2,6,8,6],[2,6,2,9],[8,6,8,9],[2,8,8,8],[2,9,8,9],[5,6,5,11],[5,11,10,11]],ラ:[[2,2,8,2],[1,5,9,5],[9,5,7,9],[7,9,4,11]],ー:[[1,6,9,6]],メ:[[8,2,6,7],[6,7,2,11],[2,4,8,9]],ン:[[1,3,4,5],[9,4,7,8],[7,8,2,11]]},sx={[_.NeonPink]:{panel:"#29132d",halo:"#7f265a",glyphs:["渋","谷"],alternate:["桜"]},[_.NeonCyan]:{panel:"#0d2639",halo:"#155c70",glyphs:["東","京"]},[_.NeonGold]:{panel:"#332319",halo:"#925823",glyphs:["ラ","ー","メ","ン"],alternate:["酒"]},[_.NeonEmerald]:{panel:"#102c29",halo:"#1d7755",glyphs:["電"]}};let Lr;const Lf=new Map,ox={[_.GlassTower]:.1,[_.Water]:.12,[_.OnsenTeal]:.12,[_.TrackRail]:.28,[_.DarkSteel]:.34,[_.RoofTile]:.36,[_.TowerRed]:.4,[_.TowerWhite]:.4,[_.Wood]:.68,[_.SidewalkTile]:.73,[_.Concrete]:.76,[_.Asphalt]:.8,[_.CrosswalkWhite]:.79,[_.TactileYellow]:.71,[_.PlasterWhite]:.88,[_.Grass]:.88,[_.SakuraLeaves]:.84,[_.SakuraLight]:.82,[_.ZenGravel]:.9,[_.TatamiGold]:.82,[_.BannerCrimson]:.85};function Gc(n){return{x:n%ia*so+An,y:Math.floor(n/ia)*so+An}}function Hc(n,t,e){const i=n*Zo.length+pa[t];return e?nx.get(i)??i:i}function ks(n,t){const e=document.createElement("canvas");e.width=n,e.height=t;const i=e.getContext("2d");if(!i)throw new Error("Canvas 2D is unavailable");return i.imageSmoothingEnabled=!0,{canvas:e,context:i}}function rx(n,t,e,i){const{panel:s,halo:o,glyphs:r,alternate:l}=sx[t],a=_e[t].swatchColor,c=n.createLinearGradient(0,0,0,z);if(c.addColorStop(0,"#465065"),c.addColorStop(.2,"#242c3a"),c.addColorStop(1,"#111620"),n.fillStyle=c,n.fillRect(0,0,z,z),n.save(),n.scale(z/32,z/32),n.beginPath(),n.roundRect(1.5,1.5,29,29,1.4),n.fillStyle=s,n.fill(),n.lineWidth=.55,n.strokeStyle="#526077",n.stroke(),n.lineCap="round",n.lineJoin="round",n.beginPath(),e==="side"){n.moveTo(5,3.5),n.lineTo(27,3.5),n.moveTo(5,28.5),n.lineTo(27,28.5);const f=i&&l?l:r,h=f.length===4?[[4.8,4.5],[17,4.5],[4.8,16.5],[17,16.5]]:f.length===2?[[4.5,10],[17,10]]:[[7,6]],u=f.length===1?1.75:1;f.forEach((g,m)=>{const[v,d]=h[m];for(const[p,x,M,y]of ix[g])n.moveTo(v+p*u,d+x*u),n.lineTo(v+M*u,d+y*u)})}else n.moveTo(11,16),n.lineTo(21,16);n.shadowColor=a,n.shadowBlur=10,n.strokeStyle=o,n.lineWidth=2.4,n.stroke(),n.strokeStyle=a,n.lineWidth=1.35,n.stroke(),n.shadowBlur=0,n.strokeStyle="#fff6e9",n.lineWidth=.42,n.stroke(),n.restore()}function Do(n){const t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)}function ax(n,t,e,i,s){if(e===_.Air)return;const o=(m,v,d,p,x)=>{n.fillStyle=m,n.fillRect(v,d,p,x)},r=(m,v,d,p,x,M=!1)=>{const y=n.createLinearGradient(m,v,m+(M?d:0),v+(M?0:p));x.forEach((S,T)=>y.addColorStop(T/(x.length-1),S)),n.fillStyle=y,n.fillRect(m,v,d,p)},l=(m,v,d,p,x)=>{for(let M=v;M<Math.min(z,v+p);M++)t.fill(x,M*z+m,M*z+Math.min(z,m+d))},a=(m,v,d,p,x,M)=>{o(x,m,v,d,p),d>p?o(M,m,v+p,d,1):o(M,m+d,v,1,p),l(m,v,d,p,.47)},c=(m,v,d,p,x,M=!1)=>{const y=n.createLinearGradient(m,v-d,m,v+d);y.addColorStop(0,M?x:p),y.addColorStop(1,M?p:x),n.beginPath(),n.arc(m,v,d,0,Math.PI*2),n.fillStyle=y,n.fill();for(let S=-d;S<=d;S++)for(let T=-d;T<=d;T++){const w=Do(1-Math.hypot(T,S)/d);t[(v+S)*z+m+T]+=(M?.15:-.18)*w}};let f=(e+1)*75283+pa[i]*893;const h=()=>(f=Math.imul(f,1664525)+1013904223>>>0,f/4294967296),u=(m,v=!1)=>{for(let d=0;d<m;d++){const p=h()*z,x=h()*z,M=d%2===0;o(M?"rgba(255,255,245,0.075)":"rgba(15,17,25,0.085)",p,x,v?4+h()*33:.6+h()*1.5,v?.55:.7+h())}},g=_e[e].swatchColor;switch(o(g,0,0,z,z),e){case _.Asphalt:case _.CrosswalkWhite:r(0,0,z,z,e===_.Asphalt?["#383c49","#3b3e4b","#373b47"]:["#eeeae0","#e5e1d9","#ddd9d0"]),u(e===_.Asphalt?2200:550),i==="side"&&a(0,125,z,2,"#30333f","#545762");return;case _.SidewalkTile:if(i!=="top"){r(0,0,z,z,["#9394a0","#777985","#626574"]),a(0,11,z,2,"#666977","#8e909b");return}for(let m=0;m<z;m+=32)for(let v=0;v<z;v+=32){const d=Math.round(125+h()*9);o("rgb("+d+","+(d+1)+","+(d+11)+")",v,m,32,32)}for(let m=0;m<z;m+=32)a(m,0,2,z,"#656775","#9698a5"),a(0,m,z,2,"#656775","#9698a5");u(450);return;case _.Concrete:if(r(0,0,z,63,["#858f9e","#7c8696","#7d8794"]),r(0,63,z,65,["#828c9c","#7a8594","#7b8492"]),r(0,0,z,z,["rgba(42,54,72,0.06)","rgba(236,229,218,0.12)","rgba(42,54,72,0.09)"],!0),a(0,0,z,3,"#4c5766","#a8b0ba"),a(0,63,z,2,"#576475","#a1aab5"),a(62,2,2,61,"#5a6677","#9ea7b2"),a(0,65,2,63,"#576475","#9ea7b2"),u(520),i==="side")for(const m of[14,76])for(const v of[14,49,80,115])c(v,m,3,"#4f5966","#acb4be");return;case _.PlasterWhite:r(0,0,z,z,["#f4ecdc","#ebe2d0","#e3d9c6"]),r(0,0,z,z,["rgba(255,252,244,0.12)","rgba(255,255,255,0)","rgba(92,72,48,0.08)"],!0),u(420);for(let m=0;m<42;m++){const v=h()*z,d=h()*z,p=12+h()*26,x=4+h()*8;o(m%2===0?"rgba(255,252,246,0.06)":"rgba(128,110,88,0.055)",v,d,p,x);const M=m%2===0?.035:-.03,y=Math.max(0,Math.floor(v)),S=Math.min(z,Math.ceil(v+p)),T=Math.max(0,Math.floor(d)),w=Math.min(z,Math.ceil(d+x));for(let A=T;A<w;A++)for(let b=y;b<S;b++)t[A*z+b]+=M}if(i==="side"){a(0,0,z,3,"#7b634e","#f8f2e4"),r(0,110,z,18,["#835e45","#6e4e3a","#4d372b"]);for(let m=0;m<z;m+=16)a(m,110,2,18,"#3f2c22","#9b7456");a(0,108,z,3,"#523b2e","#b99371"),l(0,110,z,18,.72)}return;case _.DarkSteel:case _.TrackRail:case _.TowerRed:case _.TowerWhite:case _.ToriiVermilion:{if(s&&(e===_.TowerRed||e===_.ToriiVermilion)){o("#ae8d7e",0,0,z,z),t.fill(.45);for(let p=0;p<z;p+=16)for(let x=p%32?-16:0;x<z;x+=32){const M=Math.max(0,x+1),y=Math.min(z,x+31)-M;r(M,p+2,y,13,["#b8725a",h()<.5?"#a65444":"#ad614b","#854b3d"]),l(M,p+2,y,13,.66)}return}const m=e===_.TrackRail,v=e===_.TowerRed?"#f27e71":e===_.TowerWhite?"#f9f3eb":e===_.ToriiVermilion?"#eb764e":m?"#ced7df":"#4e5d70",d=e===_.TowerRed?"#983835":e===_.TowerWhite?"#a4a8b3":e===_.ToriiVermilion?"#7e302c":m?"#526579":"#1d2633";if(r(0,0,z,z,[d,v,g,d]),u(370,!0),m&&!s&&(r(0,34,z,61,[d,v,"#a6b6c4",d]),l(0,34,z,61,.7)),(!m||!s)&&(a(0,5,z,2,d,v),a(0,121,z,2,d,v)),!s&&!m&&(a(5,7,2,114,d,v),a(121,7,2,114,d,v)),i!=="bottom"&&!s)for(const p of[13,115])for(const x of[14,113])c(p,x,3,d,v,!0);return}case _.RoofTile:{if(i==="side"){r(0,0,z,z,["#262c3d","#191d2a","#11141e"]),o("#0c0e16",0,102,z,26),t.fill(.42);for(let v=16;v<z;v+=32){const M=n.createLinearGradient(v,18,v,98);M.addColorStop(0,"#6a7490"),M.addColorStop(.45,"#3b435a"),M.addColorStop(1,"#1a1f2d"),n.fillStyle=M,n.beginPath(),n.ellipse(v,58,12,40,0,0,Math.PI*2),n.fill(),n.fillStyle="#252b3c",n.beginPath(),n.ellipse(v,60,9,31,0,0,Math.PI*2),n.fill(),n.fillStyle="rgba(182,196,226,0.34)",n.beginPath(),n.ellipse(v,56,5,20,0,0,Math.PI*2),n.fill();for(let y=-40;y<=40;y++)for(let S=-12;S<=12;S++){const T=Math.hypot(S/12,y/40);T<1&&(t[(58+y)*z+v+S]+=.34*Do(1-T))}}return}const m=32;for(let v=0;v<z;v+=32){for(let d=0;d<z;d+=m)r(d,v,m,32,["#111520","#23293a","#4a546e","#2d3448","#111520"],!0),o("rgba(196,210,238,0.16)",d+13,v+3,5,25);o("rgba(5,7,14,0.74)",0,v,z,4),o("rgba(176,192,224,0.30)",0,v+28,z,2),o("rgba(12,15,24,0.42)",0,v+30,z,2);for(let d=v;d<v+32;d++){const p=d-v,x=p<4?-.18*(1-p/4):p>27?.14*((p-27)/4):0,M=p/31*.08;for(let y=0;y<z;y++){const S=Math.sin(Math.PI*(y%m)/(m-1));t[d*z+y]=.32+.42*S*S+x+M}}}u(220),i==="bottom"&&o("rgba(10,12,19,0.35)",0,0,z,z);return}case _.Wood:for(let m=0;m<z;m+=32){const v=m%64===0;r(0,m,z,32,v?["#985f41","#b47852","#7e4c36"]:["#a26949","#be845b","#87533b"]),i==="side"&&(a(0,m,z,3,"#4c3024","#d4a377"),l(0,m+3,z,29,v?.63:.6))}if(i==="side")for(let m=0;m<4;m++){const v=(m*53+22)%(z-16)+8;a(v,m*32+3,2,29,"#573829","#c6936a")}u(420,!0),n.strokeStyle="rgba(62,33,19,0.24)",n.lineWidth=.85;for(let m=0;m<42;m++){const v=h()*z;n.beginPath(),n.moveTo(0,v),n.bezierCurveTo(33,v-2.5,72,v+3.2,z,v+h()*4-2),n.stroke()}return;case _.GlassTower:case _.WarmWindow:case _.CoolWindow:case _.ShojiWall:{const m=e===_.GlassTower,v=e===_.ShojiWall,d=e===_.CoolWindow,p=m?"#344e66":v?"#80543e":"#3b2c35",x=m?["#b1d5e1","#669bb4","#345575"]:d?["#c7f6ff","#8ad1e9","#4c789a"]:["#fff0c1","#eabd82","#a3694c"];o(p,0,0,z,z),t.fill(s?.54:.68);const M=s?0:6;if(r(M,M,z-2*M,z-2*M,x),l(M,M,z-2*M,z-2*M,.5),v){for(const y of[30,63,96])a(M,y,z-2*M,3,p,"#d9a676");for(const y of s?[63]:[43,84])a(y,M,3,z-2*M,p,"#d9a676")}else{for(let y=16;y<56;y+=4)o("rgba(28,30,45,0.12)",M,y,z-2*M,1);r(M,87,z-2*M,30,["rgba(22,25,43,0)","rgba(22,25,43,0.25)"]),s||(a(62,M,3,z-2*M,p,"#77868d"),a(M,64,z-2*M,3,p,"#77868d")),m&&(n.beginPath(),n.moveTo(M,67),n.lineTo(z-M,21),n.strokeStyle="rgba(226,245,250,0.26)",n.lineWidth=1.5,n.stroke())}return}case _.NeonPink:case _.NeonCyan:case _.NeonGold:case _.NeonEmerald:rx(n,e,i,s);return;case _.TactileYellow:if(r(0,0,z,z,["#f3c44e","#e3ae36","#dfac36"]),i==="top")for(const m of[16,40,64,88,112])if(s)r(8,m-4,112,9,["#fff0a5","#f6cb4c","#b6842d"]),l(8,m-4,112,9,.77);else for(const v of[16,40,64,88,112])c(v,m,6,"#b98024","#fff0a5",!0);else a(0,103,z,4,"#aa792c","#f3c353");return;case _.Water:case _.OnsenTeal:{const m=e===_.OnsenTeal;r(0,0,z,z,m?["#9dd7ca","#76bfb3","#5ea89e"]:["#3d7697","#32688a","#295677"]);for(let v=0;v<z;v++)for(let d=0;d<z;d++){const p=Math.sin(d*.11+v*.27)+Math.sin(d*.17-v*.15);t[v*z+d]=.55+p*.022}n.lineCap="round",n.strokeStyle=m?"rgba(214,249,228,0.27)":"rgba(181,226,240,0.22)";for(let v=0;v<19;v++){const d=h()*z,p=h()*z,x=8+h()*24;n.lineWidth=.7+h()*.8,n.beginPath(),n.moveTo(d,p),n.bezierCurveTo(d+x*.33,p-3,d+x*.67,p+3,d+x,p),n.stroke()}return}case _.Grass:{const m=["#295742","#356d4f","#46845d","#5d9a6c","#74ad77"],v=(d,p,x,M,y,S,T)=>{n.save(),n.translate(d,p),n.rotate(y),n.fillStyle=S,n.beginPath(),n.ellipse(0,0,x,M,0,0,Math.PI*2),n.fill(),n.restore();const w=Math.ceil(Math.max(x,M)),A=Math.max(0,Math.floor(d-w)),b=Math.min(z-1,Math.ceil(d+w)),E=Math.max(0,Math.floor(p-w)),C=Math.min(z-1,Math.ceil(p+w));for(let L=E;L<=C;L++)for(let D=A;D<=b;D++){const N=Math.hypot((D-d)/Math.max(1,x),(L-p)/Math.max(1,M));N<1&&(t[L*z+D]+=T*Do(1-N))}};if(i==="bottom"){r(0,0,z,z,["#534337","#46382e","#3a2e26"]),u(900);return}if(i==="side"){r(0,0,z,z,["#4c3d32","#3f332a","#352a23"]),t.fill(.46),u(850);for(let d=0;d<190;d++){const p=h()*z,x=24+18*Math.sin(p*.14)+h()*24,M=h()*x,y=m[Math.floor(h()*m.length)];v(p,M,4+h()*6,3+h()*5,h()*Math.PI,y,.14)}return}r(0,0,z,z,["#2f6248","#3c7755","#346a4c"]),t.fill(.46);for(let d=0;d<360;d++){const p=h()*z,x=h()*z,M=Math.floor(h()*m.length);v(p,x,3.2+h()*6.5,2.4+h()*4.2,h()*Math.PI,m[M],M>=3?.16:.08)}return}case _.SakuraLeaves:case _.SakuraLight:{const m=e===_.SakuraLight;r(0,0,z,z,m?["#c684a7","#d89ab9","#be7c9e"]:["#933d6b","#ad4f7f","#893662"]),t.fill(.38),n.strokeStyle=m?"rgba(112,60,86,0.34)":"rgba(72,26,52,0.42)",n.lineWidth=1.6;for(let d=0;d<14;d++){const p=h()*z,x=h()*z;n.beginPath(),n.moveTo(p,x),n.lineTo(p+(h()-.5)*28,x+(h()-.5)*28),n.stroke()}const v=m?["#dca0be","#ebb4cf","#f7cde0","#ffddeb","#fff1f7"]:["#b85889","#d270a1","#e88eb8","#f5b0ce","#ffd5e6"];for(let d=0;d<210;d++){const p=h()*z,x=h()*z,M=Math.floor(h()*v.length),y=3.5+h()*7.2;n.fillStyle=v[M];for(let C=0;C<5;C++){const L=C*(Math.PI*2/5)+d*.7;n.beginPath(),n.arc(p+Math.cos(L)*y*.45,x+Math.sin(L)*y*.45,y*.56,0,Math.PI*2),n.fill()}M>=3&&(n.fillStyle=m?"#fff9fb":"#ffe8f1",n.beginPath(),n.arc(p,x,y*.24,0,Math.PI*2),n.fill());const S=Math.ceil(y),T=Math.max(0,Math.floor(p-S)),w=Math.min(z-1,Math.ceil(p+S)),A=Math.max(0,Math.floor(x-S)),b=Math.min(z-1,Math.ceil(x+S)),E=.08+M*.055;for(let C=A;C<=b;C++)for(let L=T;L<=w;L++){const D=Math.hypot(L-p,C-x)/y;D<1&&(t[C*z+L]=Math.min(.95,t[C*z+L]+E*Do(1-D)))}}i==="bottom"&&o(m?"rgba(104,52,82,0.22)":"rgba(68,20,46,0.28)",0,0,z,z);return}case _.ZenGravel:if(r(0,0,z,z,["#dfd7c6","#d6cebd","#cec5b4"]),t.fill(.5),i==="top")for(let m=0;m<z;m++)for(let v=0;v<z;v++){const d=Math.sin((m+6*Math.sin(v*Math.PI/64))*Math.PI/8);t[m*z+v]=.5+.24*d;const p=d>0?`rgba(255,250,238,${(d*.22).toFixed(3)})`:`rgba(88,80,68,${(-d*.24).toFixed(3)})`;v&1||o(p,v,m,2,1)}u(1400);return;case _.TatamiGold:r(0,0,z,z,["#cfb278","#c5a569","#bc9b5f"]),t.fill(.52);for(let m=0;m<z;m+=3){o(m%6===0?"rgba(130,98,52,0.28)":"rgba(245,228,180,0.22)",0,m,z,1);for(let v=0;v<z;v++)t[m*z+v]+=m%6===0?-.06:.06}for(const m of[0,z-11]){r(m,0,11,z,["#2b3b34","#3d5148","#25332d"],!0),l(m,0,11,z,.58);for(let v=4;v<z;v+=10)o("#9f9968",m+4,v,3,4)}return;case _.BannerCrimson:{r(0,0,z,z,["#9e2d3f","#b4374a","#8c2437"],!0),t.fill(.5);for(let m=0;m<z;m++)for(let v=0;v<z;v++){const d=Math.sin(v*Math.PI/21)*.14;t[m*z+v]=.5+d}for(const m of[42,85])a(m,22,3,z-22,"#3b1019","#c95062");r(0,0,z,10,["#f3cf84","#d8a656","#9d6d33"]),o("#c69254",0,108,z,4),n.strokeStyle="#f8d98e",n.lineWidth=4.5,n.beginPath(),n.arc(64,60,22,0,Math.PI*2),n.stroke(),n.fillStyle="#f8d98e";for(let m=0;m<3;m++){const v=m*(Math.PI*2/3)-Math.PI/2;n.beginPath(),n.arc(64+Math.cos(v)*9,60+Math.sin(v)*9,6.5,0,Math.PI*2),n.fill()}for(let m=12;m<z;m+=20)o("#d5a45f",m,114,4,14);u(360);return}default:lx(n,e,i,s)}}function lx(n,t,e,i){n.save(),n.scale(z/32,z/32);const s=32,o=(c,f,h,u=1,g=1)=>{n.fillStyle=c,n.fillRect(f,h,u,g)};let r=(t+1)*75283+pa[e]*893;const l=c=>(r=Math.imul(r,1664525)+1013904223>>>0,(r>>>12)%c),a=(c,f)=>{for(let h=0;h<f;h++)o(c[l(c.length)],l(s),l(s),1+l(2))};switch(t){case _.LanternRed:if(i){if(o(e==="side"?"#f66c4a":"#d7533d",0,0,s,s),o("#ff945d",5,0,22,s),o("#ffaf70",10,0,12,s),e==="side")for(let c=2;c<s;c+=5)o("#e07551",0,c,s);break}if(o("#261c2b",0,0,s,s),e!=="side"){o("#784040",5,5,22,22),o("#dd6435",8,8,16,16),o("#552c35",11,11,10,10),o("#ffdd83",14,14,4,4);break}for(let c=4;c<28;c++){const f=4+Math.floor(Math.abs(c-15.5)**2/33),h=s-f*2;o(c%3===0?"#ba382e":"#f35331",f,c,h),o(c%3===0?"#e66237":"#ff9250",f+3,c,h-6),o(c%3===0?"#f9a755":"#ffe3a0",13,c,6)}o("#b5834b",10,1,12,3),o("#593644",9,28,14,2),o("#c29658",12,30,8,2);break;case _.Grass:e!=="top"&&o("#655443",0,e==="bottom"?0:8,s,s),a(e==="bottom"?["#685443","#75604b","#564a41"]:["#3a715b","#559674","#6fa076","#427662"],244);break;case _.SakuraLeaves:case _.SakuraLight:{const c=t===_.SakuraLight;o(c?"#db9dbb":"#bb5a89",0,0,s,s);const f=c?["#f8d8e5","#ffdcea","#ecb0ca","#e5a1c0","#e9b9ce"]:["#eb8db2","#f1a6c4","#d877a5","#c26594","#a65081"];for(let h=0;h<124;h++){const u=l(s),g=l(s),m=f[l(f.length)];o(m,u,g-1,2,4),o(m,u-1,g,4,2),h%3===0&&o(c?"#ef9ca8":"#fbbed2",u,g)}e==="bottom"&&a(c?["#bf83a4","#d492b0"]:["#a65382","#b65a8b"],45);break}case _.SignalGreen:o("#203638",0,0,s,s),o("#315a4f",3,4,26,24);for(let c=6;c<26;c++){const f=6+Math.floor((c-15.5)**2/19);o("#69e89e",f,c,s-f*2),c%3===0&&o("#bcffc3",f+2,c,s-f*2-4)}break;case _.BambooGreen:if(e!=="side"){for(const[c,f]of[["#41633d",2],["#9db46a",5],["#c9cd8f",8],["#556e44",12]])o(c,f,f,s-f*2,s-f*2);break}for(const c of[0,11,23]){o("#38543b",c,0,1,s),o("#6e9b52",c+1,0,9,s),o("#97b567",c+3,0,2,s),o("#b7c982",c+3,0,1,s),o("#536e43",c+8,0,2,s);for(const f of[5+c%4,21+c%3])o("#405e40",c+1,f+2,9,2),o("#b6c177",c+1,f,9,2)}a(["#a1b56a","#678951"],23);break;case _.TatamiGold:for(let c=0;c<s;c++){o(c%3===0?"#b29057":"#d4b77d",0,c,s);for(let f=c%2;f<s;f+=4)o("#e0c791",f,c,2)}for(const c of[0,29]){o("#435149",c,0,3,s);for(let f=1;f<s;f+=4)o("#a6a274",c+1,f,1,2)}break;case _.ZenGravel:if(a(["#e6decd","#cfc7b6","#bcb6aa","#f5ecdb"],105),e==="top")for(let c=1;c<s-1;c+=4)for(let f=0;f<s;f++){const h=Math.round(2*Math.sin((f+c)*Math.PI/16));o("#bdb6a7",f,c+h),o("#f0e9d8",f,c+h+1)}break;case _.BannerCrimson:for(const[c,f]of[[0,"#702839"],[4,"#b73c4d"],[11,"#a33347"],[22,"#be4353"],[29,"#76243a"]])o(f,c,0,3,s);o("#f4d088",0,2,s,2),o("#c29157",0,27,s);for(let c=9;c<=22;c++)for(let f=9;f<=22;f++){const h=f-15.5,u=c-15.5,g=Math.hypot(h,u);(g>5.4&&g<7.1||g<4.5&&Math.cos(Math.atan2(u,h)*3+g)>.2)&&o("#f5cf79",f,c)}for(const c of[3,8,13,18,23,28])o("#d3a25d",c,29,1,3);break}n.restore()}function cx(n,t){n.fillStyle="#303b48",n.fillRect(0,0,z,z);for(const e of[16,48,80,112]){n.fillStyle="#222a35",n.fillRect(e-2,0,5,z),n.fillStyle="#4e5a68",n.fillRect(e-1,0,2,z);for(let i=0;i<z;i++){const s=i*z+e;t[s-2]=.48,t[s-1]=.74,t[s]=.85,t[s+1]=.65}}}function hx(n){for(let e=0;e<z;e++)for(let i=0;i<z;i++){const s=Math.min(i,e,z-1-i,z-1-e);s<4&&(n[e*z+i]-=.19*(1-Do(s/4)))}}function fx(n,t){for(let e=0;e<z;e++){const i=Math.max(0,e-1)*z,s=e*z,o=Math.min(z-1,e+1)*z;for(let r=0;r<z;r++){const l=Math.max(0,r-1),a=Math.min(z-1,r+1),c=n[i+l],f=n[i+a],h=n[o+l],u=n[o+a],g=(f+2*n[s+a]+u-c-2*n[s+l]-h)*.48,m=(h+2*n[o+r]+u-c-2*n[i+r]-f)*.48,v=127.5/Math.hypot(g,m,1),d=4*(s+r);t[d]=127.5-g*v,t[d+1]=127.5+m*v,t[d+2]=127.5+v,t[d+3]=255}}}function If(n,t,e,i){n.drawImage(t,e,i),n.imageSmoothingEnabled=!1;for(const[s,o]of[[0,-An],[z-1,z]]){n.drawImage(t,s,0,1,z,e+o,i,An,z),n.drawImage(t,0,s,z,1,e,i+o,z,An);for(const[r,l]of[[0,-An],[z-1,z]])n.drawImage(t,s,r,1,1,e+o,i+l,An,An)}n.imageSmoothingEnabled=!0}function Qa(n,t){const e=new Nc(n);return e.magFilter=ln,e.minFilter=Fi,e.colorSpace=t,e.generateMipmaps=!0,e}function ma(){if(Lr)return Lr;const n=ks(No,Fo),t=ks(No,Fo),e=ks(No,Fo),i=ks(z,z),s=ks(z,z),o=s.context.createImageData(z,z),r=new Float32Array(z*z),l=(a,c,f,h=Hc(a,c,f))=>{i.context.clearRect(0,0,z,z),r.fill(.6),h===Uo?cx(i.context,r):ax(i.context,r,a,c,f),h!==Uo&&(a===_.Concrete||a===_.PlasterWhite||a===_.Wood||a===_.DarkSteel||a===_.RoofTile&&c==="side"||f&&(a===_.TowerRed||a===_.ToriiVermilion))&&hx(r),fx(r,o.data),s.context.putImageData(o,0,0);const{x:u,y:g}=Gc(h);If(n.context,i.canvas,u,g),If(t.context,s.canvas,u,g);const m=Math.round(255*(f&&(a===_.TowerRed||a===_.ToriiVermilion)?.81:ox[a]??.75));e.context.fillStyle="rgb("+m+","+m+","+m+")",e.context.fillRect(u-An,g-An,so,so)};for(let a=0;a<ca;a++)for(const c of Zo)l(a,c,!1);for(const{block:a,face:c}of zc)l(a,c,!0);return l(_.DarkSteel,"top",!1,Uo),Lr={map:Qa(n.canvas,an),normalMap:Qa(t.canvas,Kn),roughnessMap:Qa(e.canvas,Kn)},Lr}function ux(){return ma().map}function dx(n){const t=Math.max(1,Math.min(Math.floor(n),8));for(const e of Object.values(ma()))e.anisotropy!==t&&(e.anisotropy=t,e.needsUpdate=!0)}function px(n){if(!("TEXTURE_MAX_LEVEL"in n))return;const t=Math.log2(2*An);for(const e of Object.values(ma()))e.onUpdate=()=>n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAX_LEVEL,t)}function dd(n,t,e=!1){return ud[Hc(n,t,e)]}function mx(){return ud[Uo]}function gx(n){const t=Lf.get(n);if(t)return t;const{canvas:e,context:i}=ks(z,z),{x:s,y:o}=Gc(Hc(n,"side",!1));i.drawImage(ux().image,s,o,z,z,0,0,z,z);const r=e.toDataURL("image/png");return Lf.set(n,r),r}const Uf={type:"change"},Wc={type:"start"},pd={type:"end"},Ir=new Dc,Nf=new Ui,_x=Math.cos(70*se.DEG2RAD),Ge=new k,pn=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},tl=1e-6;class vx extends v0{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zs.ROTATE,MIDDLE:Zs.DOLLY,RIGHT:Zs.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Gi,this._lastTargetPosition=new k,this._quat=new Gi().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new af,this._sphericalDelta=new af,this._scale=1,this._panOffset=new k,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new k,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mx.bind(this),this._onPointerDown=xx.bind(this),this._onPointerUp=yx.bind(this),this._onContextMenu=Cx.bind(this),this._onMouseWheel=Tx.bind(this),this._onKeyDown=Ex.bind(this),this._onTouchStart=wx.bind(this),this._onTouchMove=Ax.bind(this),this._onMouseDown=Sx.bind(this),this._onMouseMove=bx.bind(this),this._interceptControlDown=Rx.bind(this),this._interceptControlUp=Px.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Uf),this.update(),this.state=ue.NONE}update(t=null){const e=this.object.position;Ge.copy(e).sub(this.target),Ge.applyQuaternion(this._quat),this._spherical.setFromVector3(Ge),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=pn:i>Math.PI&&(i-=pn),s<-Math.PI?s+=pn:s>Math.PI&&(s-=pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(Ge.setFromSpherical(this._spherical),Ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const l=Ge.length();r=this._clampDistance(l*this._scale);const a=l-r;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),o=!!a}else if(this.object.isOrthographicCamera){const l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object);const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=a!==this.object.zoom;const c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),r=Ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Ir.origin.copy(this.object.position),Ir.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ir.direction))<_x?this.object.lookAt(this.target):(Nf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ir.intersectPlane(Nf,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>tl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>tl||this._lastTargetPosition.distanceToSquared(this.target)>tl?(this.dispatchEvent(Uf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ge.setFromMatrixColumn(e,0),Ge.multiplyScalar(-t),this._panOffset.add(Ge)}_panUp(t,e){this.screenSpacePanning===!0?Ge.setFromMatrixColumn(e,1):(Ge.setFromMatrixColumn(e,0),Ge.crossVectors(this.object.up,Ge)),Ge.multiplyScalar(t),this._panOffset.add(Ge)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ge.copy(s).sub(this.target);let o=Ge.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,r=i.width,l=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(r,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function xx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Mx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function yx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pd),this.state=ue.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Sx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ue.DOLLY;break;case Zs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}break;case Zs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Wc)}function bx(n){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Tx(n){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(n.preventDefault(),this.dispatchEvent(Wc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(pd))}function Ex(n){this.enabled!==!1&&this._handleKeyDown(n)}function wx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ue.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ue.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Wc)}function Ax(n){switch(this._trackPointer(n),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ue.NONE}}function Cx(n){this.enabled!==!1&&n.preventDefault()}function Rx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Px(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const md={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class uo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Dx=new kc(-1,1,1,-1,0,1);class Lx extends un{constructor(){super(),this.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Fe([0,2,0,0,2,0],2))}}const Ix=new Lx;class Vc{constructor(t){this._mesh=new Ne(Ix,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Dx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class oc extends uo{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Xo.clone(t.uniforms),this.material=new Ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Vc(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ff extends uo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(l),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class Ux extends uo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Nx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new yt);this._width=i.width,this._height=i.height,e=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oc(md),this.copyPass.material.blending=vi,this.clock=new _0}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Ff!==void 0&&(r instanceof Ff?i=!0:r instanceof Ux&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new yt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Fx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ox extends uo{constructor(){super();const t=Fx;this.uniforms=Xo.clone(t.uniforms),this.material=new h0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Vc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===he&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Eu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Au?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ru?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Cu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class kx extends uo{constructor(t,e,i=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new At}render(t,e,i){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const Bx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new At(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class oo extends uo{constructor(t,e,i,s){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new yt(t.x,t.y):new yt(256,256),this.clearColor=new At(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(o,r,{type:Qn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Dn(o,r,{type:Qn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const g=new Dn(o,r,{type:Qn});g.texture.name="UnrealBloomPass.v"+h,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),o=Math.round(o/2),r=Math.round(r/2)}const l=Bx;this.highPassUniforms=Xo.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ke({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const a=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(a[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new yt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const f=md;this.copyUniforms=Xo.clone(f.uniforms),this.blendMaterial=new Ke({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:jr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new At,this.oldClearAlpha=1,this.basic=new xn,this.fsQuad=new Vc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new yt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this.fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=oo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[a]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=oo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[a]),t.clear(),this.fsQuad.render(t),l=this.renderTargetsVertical[a];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ke({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new yt(.5,.5)},direction:{value:new yt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}oo.BlurDirectionX=new yt(1,0);oo.BlurDirectionY=new yt(0,1);const Of=48,kf=35,zx=33,Lo=6,Bf=6.65,Ur=8,el=54,nl=42,zf=1100,Gf=1600,Hf={night:1,dusk:.55,day:0},Gx=Ko.flatMap(({axis:n,direction:t,stop:e,centers:i})=>i.map(s=>{const o=n==="x"?Rt:zt;return{axis:n,center:s,direction:t,length:o,stop:t===1?e+.5:o-e-.5}})),gd={taxi:{length:2.9,width:1.26,cabinLength:1.46,cabinHeight:.39,windows:2},kei:{length:2.15,width:1.03,cabinLength:1.35,cabinHeight:.5,windows:2},van:{length:3.28,width:1.34,cabinLength:2.34,cabinHeight:.61,windows:3},bus:{length:4.55,width:1.55,cabinLength:4.32,cabinHeight:.84,windows:5},sedan:{length:2.77,width:1.25,cabinLength:1.47,cabinHeight:.36,windows:2}},Wf=[["taxi",15643211],["kei",7716299],["bus",6662037],["sedan",4478072],["van",14077137],["taxi",3884635],["kei",16303981],["sedan",7891370],["taxi",15907666],["van",6720932],["bus",11779474],["kei",14649741],["sedan",11818600],["taxi",6464650],["van",12426877],["kei",12761035]];function Di(n,t){return(n%t+t)%t}function il(n,t){return n==="x"?t<9:t>=16&&t<25}function Hx(n){const e=typeof document>"u"?null:document.createElement("canvas");e&&(e.width=e.height=64);const i=e?.getContext("2d"),s=i?.createImageData(64,64),o=s?.data??new Uint8Array(64*64*4);for(let l=0;l<64;l++){const a=1-l/63;for(let c=0;c<64;c++){const f=c/63*2-1;let h=0;if(n){const g=.36+a*.64,m=((f+.32*g)/(.64*g))**2,v=((f-.32*g)/(.64*g))**2,d=Math.max(Math.max(0,1-m),Math.max(0,1-v)),p=Math.min(1,a*9)*(1-a)**1.55;h=148*d*d*p}else{const g=.62+a*.38,m=((f+.36)/(.52*g))**2,v=((f-.36)/(.52*g))**2,d=Math.max(Math.max(0,1-m),Math.max(0,1-v)),p=Math.min(1,a*7)*(1-a)**2.15;h=94*d*d*p}const u=(l*64+c)*4;o[u]=o[u+1]=o[u+2]=255,o[u+3]=Math.round(h)}}if(e&&i&&s){i.putImageData(s,0,0);const l=new Nc(e);return l.generateMipmaps=!1,l.minFilter=ln,l}const r=new Ic(new Uint8Array(o),64,64);return r.flipY=!0,r.minFilter=r.magFilter=ln,r.needsUpdate=!0,r}function Vf(n,t){const e=n==="shinkansen",i=t===0?1:t===Lo-1?-1:0,s=e&&i!==0,o=s?5.23:6.24,r=s?-.47*i:0,l=e?2.54:2.37,a=e?15788784:12372945,c=e?3302831:8438857,f=[[r,.24,0,o-.1,.41,l-.45,3160395],[r,.94,0,o,1.25,l,a],[r,1.64,0,o-.18,.21,l-.2,e?15001582:9346732],[r,1.8,0,o-.43,.11,l-.6,e?13884392:6321796],[r,.38,0,6.58,.29,.54,3622233]];for(const h of[-1,1]){const u=h*(l/2+.012);f.push([r,.64,u,o,e?.19:.25,.027,c]),f.push([r,1.48,u,o,.1,.027,c]);for(const g of[r-1.65,r+1.65])f.push([g,.19,h*.83,1.16,.35,.39,2172983]);for(const g of[-2,-1,0,1,2]){const m=r+g*(s?.9:1.12);f.push([m,1.13,u,.87,.46,.045,3295583]),f.push([m,1.16,u+h*.025,.69,.28,.029,e?12446206:16766615,1.33])}}if(s?f.push([i*2.32,.89,0,.61,1.16,2.16,a],[i*2.77,.75,0,.55,.75,1.64,a],[i*3.13,.63,0,.4,.42,1.17,a],[i*2.47,1.36,0,.24,.26,1.39,2702163],[i*2.96,.64,0,.4,.12,1.32,c]):i!==0?f.push([i*3.12,1.11,0,.1,.57,2.12,3362138],[i*3.18,1.15,0,.05,.36,1.85,7508380],[i*3.16,.64,0,.1,.24,2.31,c]):f.push([0,1.91,0,1.31,.12,1.23,e?9873338:6058368]),i!==0)for(const h of e?[-.37,.37]:[-.78,.78])f.push([i*3.35,.65,h,.05,.15,.2,i===1?16772029:16730471,3]);return f}function Wx(n,t){const{length:e,width:i,cabinLength:s,cabinHeight:o,windows:r}=gd[n],l=n==="van"||n==="bus",a=n==="bus"?0:-.12,c=e/2,f=.55+o/2,h=l?4019816:4283506,u=[[0,.37,0,e,.42,i,t],[a,f,0,s,o,i-.16,h],[a,.61+o,0,s-.06,.13,i-.11,t],[c,.28,0,.1,.13,i-.02,9543082],[-c,.28,0,.1,.13,i-.02,7829895],[-c-.06,.4,0,.035,.12,.27,16174713]];for(const g of[-1,1]){const m=g*i/2;for(const v of[-e*.3,e*.3])u.push([v,.21,m,.47,.36,.23,2106932]),u.push([v,.21,m+g*.117,.2,.16,.013,9016481]);for(let v=1;v<r;v++)u.push([a-s/2+v*s/r,f,m-g*.07,.063,o,.035,t]);u.push([c+.025,.46,m*.76,.07,.14,.21,16771515,2.7]),u.push([-c-.025,.46,m*.76,.07,.14,.2,16726877,2.55]),(n==="bus"||n==="taxi")&&u.push([0,.5,m+g*.012,e-.24,.08,.026,15134439])}return n==="taxi"&&u.push([a,.76+o,0,.4,.15,.43,16121757,2.3]),n==="bus"&&u.push([c-.16,f+.21,0,.06,.19,.78,16765536,1.9]),u}function Xf(){const n=[[0,.12,0,7.18,.24,1.88,4731714],[0,.32,0,6.67,.34,2.32,7424317],[0,.53,0,6.4,.16,2.34,11895642],[0,1,0,5.13,.82,1.74,5585208],[0,1.46,0,5.54,.13,2.27,4013140],[0,1.6,0,5.17,.17,1.55,6114140],[3.4,.3,0,1,.33,1.19,9789508],[-3.46,.31,0,.9,.33,1.39,8804933]];for(const t of[-1,1]){n.push([0,.4,t*1.17,6.4,.09,.04,14592613]);for(let e=-2;e<=2;e++){const i=e*.94;n.push([i,1.01,t*.881,.76,.56,.034,16761990,1.72]),n.push([i,1,t*.906,.055,.53,.025,9528386]),n.push([i,1.25,t*1.02,.24,.33,.24,16739135,2.4])}n.push([-3.48,.04,t*1.23,2.13,.026,.095,10340828])}return n}class Vx{root=new Hn;cube=new ti(1,1,1);models=new Hn;solidParts=[];glowParts=[];solid;glow;headlights;taillights;groundLightTransform=new De;groundLightLevel=Hf.night;hiddenMatrix=new Jt().makeTranslation(0,-Ee*8,0);instanceMatrix=new Jt;trains;cars=[];pedestrians=[];signals;boats;steam;festival;beacon=new Ne(this.cube,new xn);beaconColor=new At(16725594);petals;rain;particles;particleTransform=new De;elapsed=0;constructor(){this.trains=[{cars:Array.from({length:Lo},(S,T)=>this.model(Vf("yamanote",T))),direction:1,z:Ue.tracks[0].z,speed:6.4,offset:70},{cars:Array.from({length:Lo},(S,T)=>this.model(Vf("shinkansen",T))),direction:-1,z:Ue.tracks[1].z,speed:10.3,offset:50}],Gx.forEach((S,T)=>{for(let w=0;w<3;w++){const A=T*3+w,[b,E]=Wf[A*5%Wf.length],C=this.model(Wx(b,E));C.rotation.y=S.axis==="x"?S.direction===1?0:Math.PI:-S.direction*Math.PI/2,this.cars.push({model:C,lane:S,halfLength:gd[b].length/2+.09,distance:8+w*81+T*3.4,speed:4.1,cruise:(b==="bus"?5.65:6.3)+A%4*.38})}}),this.signals=Ko.map(({axis:S,direction:T,stop:w,centers:A})=>{const b=(D,N,B,O=0)=>{const V=w+.5-T*(O>0?.303:.278),G=(K,$,tt)=>S==="x"?[V,N,K,.039,tt,$,B,O]:[K,N,V,$,tt,.039,B,O];return[G(D,.122,.146),G(D-.086,.05,.095),G(D+.086,.05,.095)]},E=lt.signalY+.715,C=lt.signalY+.515,L=lt.signalY+.315;return this.model(A.flatMap(D=>[...b(D,E,6566973),...b(D,C,6706231),...b(D,L,3102028)])),{axis:S,stop:this.model(A.flatMap(D=>b(D,E,16731479,2.5))),amber:this.model(A.flatMap(D=>b(D,C,16762463,2.4))),go:this.model(A.flatMap(D=>b(D,L,6356909,2.25)))}});const t=lt.nearCrosswalk+.5,e=lt.farCrosswalk+.5,i=[[[t,t],[e,e]],[[e,t],[t,e]],[[t,t],[e,t]],[[e,e],[t,e]],[[t,e],[t,t]],[[e,t],[e,e]],[[t,t+1.6],[e-1.6,e]],[[e-1.6,t],[t,e-1.6]]],s=Ie.gateZ,o=Ie.axisX,r=Le.z,l=Le.x,a=Ut.gates[0],c=Ut.x,f=gi.walkZ,h=je.hachiko.x,u=[[[131.5,106.5],[131.5,128]],[[155.5,104.5],[155.5,129.5]],[[131.5,159.5],[131.5,175.5]],[[h+7.5,172.5],[h-5.5,172.5]],[[o-2.5,s+6.5],[o-2.5,s-43.5]],[[o+2.5,s+6.5],[o+2.5,s-43.5]],[[o-4.5,s-3.5],[o-4.5,s-33.5]],[[o+4.5,s-33.5],[o+4.5,s-7.5]],[[l-7.5,r-29.5],[l-7.5,r+27.5]],[[l+7.5,r-29.5],[l+7.5,r+27.5]],[[l-6.5,r+10.5],[l+6.5,r+10.5]],[[l-6.5,r-9.5],[l+6.5,r-9.5]],[[gi.minX+3.5,f+.5],[gi.maxX-2.5,f+.5]],[[gi.minX+7.5,f+1.5],[gi.maxX-6.5,f+1.5]],[[ae.minX+.5,ae.z+.5],[ae.maxX+2.5,ae.z+.5]],[[ae.minX+2.5,ae.z+1.5],[ae.maxX+.5,ae.z+1.5]],[[c-.5,a-4.5],[c-.5,Ut.frontZ-4.5]],[[c+1.5,a-4.5],[c+1.5,Ut.frontZ-4.5]],[[Ct.promenadeX+1.5,lt.max+3.5],[Ct.promenadeX+1.5,Ct.taikobashi.minZ-2.5]],[[Ct.promenadeX+1.5,Ct.taikobashi.maxZ+2.5],[Ct.promenadeX+1.5,264.5]]];i.forEach(([S,T],w)=>{const A=T[0]-S[0],b=T[1]-S[1],E=.42/Math.hypot(A,b);this.addPedestrian([S[0]-b*E,S[1]+A*E],[T[0]-b*E,T[1]+A*E],!0,w*2),this.addPedestrian([S[0]+b*E,S[1]-A*E],[T[0]+b*E,T[1]-A*E],!0,w*2+1)}),u.forEach(([S,T],w)=>{this.addPedestrian(S,T,!1,w);const A=[(S[0]+T[0])/2,(S[1]+T[1])/2];this.addPedestrian(T,A,!1,w+u.length)}),this.boats=[this.model(Xf()),this.model(Xf())],this.solid=this.createBatch(this.solidParts,new nc),this.glow=this.createBatch(this.glowParts,new xn);const g=new ho(1,1).rotateX(-Math.PI/2).rotateY(-Math.PI/2),m=(S,T)=>{const w=new xn({map:Hx(S),color:T,blending:jr,transparent:!0,depthWrite:!1,toneMapped:!1}),A=new es(g,w,this.cars.length+this.trains.length);return A.instanceMatrix.setUsage(nr),A.frustumCulled=!1,A.visible=!1,A.renderOrder=2,A};this.headlights=m(!0,16767656),this.taillights=m(!1,15213614),this.root.add(this.solid,this.glow,this.headlights,this.taillights),this.beacon.position.set(Yt.x+.5,Yt.top+1.12,Yt.z+.5),this.root.add(this.beacon);const v=new xn({transparent:!0,opacity:.88,depthWrite:!1}),d=new xn({color:10409471,transparent:!0,opacity:.5,depthWrite:!1});this.petals=new es(this.cube,v,zf),this.rain=new es(this.cube,d,Gf);for(const S of[this.petals,this.rain])S.instanceMatrix.setUsage(nr),S.frustumCulled=!1,this.root.add(S);let p=49157;const x=()=>(p=Math.imul(p,1664525)+1013904223>>>0,p/4294967296);this.steam=new es(this.cube,new xn({color:14086120,opacity:.18,transparent:!0,depthWrite:!1}),el),this.festival=new es(this.cube,new xn,nl);for(const S of[this.steam,this.festival])S.instanceMatrix.setUsage(nr),S.frustumCulled=!1,this.root.add(S);const M=[16741738,16761467,16768922,16751027].map(S=>new At(S).multiplyScalar(1.9));for(let S=0;S<nl;S++)this.festival.setColorAt(S,M[S%M.length]);this.particles=Array.from({length:Gf},()=>({x:x()*Rt,y:x(),z:x()*zt,speed:x(),phase:x()*Math.PI*2,size:x()}));const y=[16760525,15563700,16750781,16437733,14707879].map(S=>new At(S));for(let S=0;S<zf;S++)this.petals.setColorAt(S,y[S%y.length])}update(t,e,i){this.elapsed+=t;const s=(this.elapsed+kf)%Of,o=this.elapsed%2.15/.11,r=Math.exp(-(o*o));this.beacon.material.color.copy(this.beaconColor).multiplyScalar(.7+r*4.7),this.beacon.scale.setScalar(.4+r*.11),this.updateTrains(),this.updateCars(t,s),this.updateGroundLights(t,e,i),this.updatePedestrians(s),this.updateBoats();for(const{axis:l,stop:a,amber:c,go:f}of this.signals)f.visible=il(l,s),c.visible=!f.visible&&il(l,s-1.9),a.visible=!f.visible&&!c.visible;this.models.updateMatrixWorld(),this.updateBatch(this.solid,this.solidParts),this.updateBatch(this.glow,this.glowParts),this.updateWeather(e),this.updateFestivalAndSteam(i)}model(t){const e=new De;this.models.add(e);for(const[i,s,o,r,l,a,c,f=0]of t)(f>0?this.glowParts:this.solidParts).push({model:e,local:new Jt().makeScale(r,l,a).setPosition(i,s,o),color:new At(c).multiplyScalar(f>0?f:1)});return e}createBatch(t,e){const i=new es(this.cube,e,t.length);return i.instanceMatrix.setUsage(nr),i.frustumCulled=!1,t.forEach(({color:s},o)=>i.setColorAt(o,s)),i}updateBatch(t,e){for(let i=0;i<e.length;i++){const{model:s,local:o}=e[i],r=s.visible?this.instanceMatrix.multiplyMatrices(s.matrixWorld,o):this.hiddenMatrix;t.setMatrixAt(i,r)}t.instanceMatrix.needsUpdate=!0}addPedestrian(t,e,i,s){const o=[16089768,7576553,16041084,7847091,11305166,15764587,14343644,3624802],r=[15052690,13142896,15779238,11105122][s%4],l=o[(s+(i?0:3))%o.length],a=s%4===0?7229297:3682114,c=this.model([[0,.73,0,.38,.48,.31,l],[0,1.09,0,.28,.29,.27,r],[0,1.24,-.02,.3,.13,.29,a],[0,1.08,.141,.16,.043,.014,4865864],[-.245,.66,.012,.11,.38,.17,l],[.245,.66,-.012,.11,.38,.17,l],[0,.77,-.18,.21,.27,.09,a]]),f=()=>this.model([[0,-.19,0,.14,.36,.17,3355207],[0,-.37,.04,.16,.12,.24,2172988]]),h=[f(),f()];h[0].position.set(-.105,.45,0),h[1].position.set(.105,.45,0),c.add(...h),this.pedestrians.push({model:c,legs:h,start:t,end:e,crossing:i,offset:s*(i?.14:3.7),duration:i?11.8:Math.hypot(e[0]-t[0],e[1]-t[1])/(1.55+s%3*.12)})}updateTrains(){const e=Rt+(Lo-1)*Bf+10;for(const{cars:i,direction:s,z:o,speed:r,offset:l}of this.trains){const a=Di(this.elapsed*r+l,e)-5,c=s===1?a:Rt-a;i.forEach((f,h)=>{const u=c-s*h*Bf;f.position.set(u,Ue.railY+1.02,o),f.rotation.y=s===1?0:Math.PI,f.visible=u>-3.4&&u<Rt+3.4})}}updateCars(t,e){if(t>0)for(const i of this.cars){const s=i.lane.stop+.15-i.halfLength;let o=!il(i.lane.axis,e)&&i.distance<=s+1e-4?Math.max(0,s-i.distance):1/0;for(const a of this.cars){if(a===i||a.lane!==i.lane)continue;const c=Di(a.distance-i.distance,i.lane.length+2*Ur);o=Math.min(o,Math.max(0,c-i.halfLength-a.halfLength-.85))}const r=Math.min(i.cruise,Math.sqrt(o*11)),l=i.speed+Math.max(-9*t,Math.min(3.4*t,r-i.speed));i.speed=Math.min(l,o/t)}for(const i of this.cars){const{axis:s,center:o,direction:r,length:l}=i.lane;i.distance=Di(i.distance+i.speed*t+Ur,l+2*Ur)-Ur;const a=r===1?i.distance:l-i.distance,c=s==="x"?a:o,f=s==="z"?a:o,h=Rn(c,f),u=(Rn(c+1,f)-h)*(c-Math.floor(c));i.model.position.set(c,h+.86+u,f),i.model.visible=a>-i.halfLength&&a<l+i.halfLength}}updateGroundLights(t,e,i){const s=Hf[i]*(e==="rain"?1.19:1);this.groundLightLevel+=(s-this.groundLightLevel)*(1-Math.exp(-5*t));const o=Ue.railY+1;for(const[r,l,a,c]of[[this.headlights,!0,2.9,.9],[this.taillights,!1,1.12,.52]]){if(r.material.opacity=this.groundLightLevel*c,r.visible=this.groundLightLevel>.005,!r.visible)continue;const f=(h,u,g,m,v)=>{if(!u.visible){r.setMatrixAt(h,this.hiddenMatrix);return}const d=this.groundLightTransform,p=u.rotation.y+(l?0:Math.PI),x=Math.cos(p),M=-Math.sin(p),y=l?g-.05:Math.max(.2,g-.16),S=u.position.x+x*y,T=u.position.z+M*y,w=v?o:Rn(S,T)+.86;let A=a;for(let b=0;b<=a+.2;b+=.2){const E=S+x*Math.min(b,a),C=T+M*Math.min(b,a);if(E<0||E>=Rt||C<0||C>=zt||!v&&Rn(E,C)+.86!==w){A=Math.max(0,b-.2);break}}if(A<.24){r.setMatrixAt(h,this.hiddenMatrix);return}d.position.set(S+x*A/2,w+.04,T+M*A/2),d.rotation.y=p,d.scale.set(A,1,m),d.updateMatrix(),r.setMatrixAt(h,d.matrix)};this.cars.forEach(({model:h,halfLength:u},g)=>f(g,h,u,l?2.15:1.38,!1)),this.trains.forEach(({cars:h},u)=>f(this.cars.length+u,h[l?0:Lo-1],3.38,l?2.6:2.1,!0)),r.instanceMatrix.needsUpdate=!0}}updatePedestrians(t){for(const{model:e,legs:i,start:s,end:o,crossing:r,offset:l,duration:a}of this.pedestrians){const c=this.elapsed+l,f=Math.floor(r?(this.elapsed+kf)/Of:c/a),h=r?Math.min(1,Math.max(0,(t-zx-l)/a)):c%a/a,u=f%2!==0,g=u?1-h:h,m=u?-1:1,v=o[0]-s[0],d=o[1]-s[1],p=h>0&&h<1?Math.sin(this.elapsed*(r?12:9)+l):0;e.position.set(s[0]+v*g,2+Math.abs(p)*.032,s[1]+d*g),e.rotation.y=Math.atan2(v*m,d*m),i[0].rotation.x=p*.54,i[1].rotation.x=-p*.54}}updateBoats(){const t=(Ct.minX+Ct.maxX+1)/2,e=zt/2-11;this.boats.forEach((i,s)=>{const o=this.elapsed*(s===0?.035:.029)+s*Math.PI+.44,r=t+(s===0?-5:5)+1.25*Math.cos(o),l=zt/2+e*Math.sin(o);i.position.set(r,Ct.waterY+.84+Math.sin(this.elapsed*1.7+s)*.035,l),i.rotation.set(Math.sin(this.elapsed*1.2+s)*.027,Math.atan2(-e*Math.cos(o),-1.25*Math.sin(o)),0)})}updateFestivalAndSteam(t){const e=this.particleTransform,i=Pe.pool;for(let s=0;s<el;s++){const{y:o,phase:r,speed:l,size:a}=this.particles[s],c=(o+this.elapsed*(.07+l*.07))%1,f=s%9*Math.PI*2/9,h=Math.sin(Math.PI*c);e.position.set(i.x+.5+Math.cos(f)*i.rx*.43+c*1.8,i.waterY+.87+c*(2.8+a),i.z+.5+Math.sin(f)*i.rz*.43+.58*Math.sin(r+c*4)),e.rotation.set(r,this.elapsed*.2+r,c),e.scale.set(h*(.23+.55*c),h*.15,h*(.19+.52*c)),e.updateMatrix(),this.steam.setMatrixAt(s,e.matrix)}if(this.steam.instanceMatrix.needsUpdate=!0,this.festival.visible=t==="night",!!this.festival.visible){for(let s=0;s<nl;s++){const{x:o,y:r,z:l,speed:a,phase:c,size:f}=this.particles[el+s],h=(r+this.elapsed*(.04+a*.045))%1,u=Math.sin(Math.PI*h)*(.68+.32*Math.sin(c+this.elapsed*3));e.position.set(Le.x+.5+(o/Rt-.5)*22+Math.sin(c+h*3)*1.7,5.5+h*(9.5+9*f),Le.z+.5+(l/zt-.5)*35+h*1.5),e.rotation.set(.2,c+h,.17),e.scale.setScalar(u*(s%7===0?.29:.12)),e.updateMatrix(),this.festival.setMatrixAt(s,e.matrix)}this.festival.instanceMatrix.needsUpdate=!0}}updateWeather(t){if(this.petals.visible=t==="sakura",this.rain.visible=t==="rain",t==="clear")return;const e=t==="rain",i=e?this.rain:this.petals,s=this.particleTransform,o=this.elapsed;for(let r=0;r<i.count;r++){const{x:l,y:a,z:c,speed:f,phase:h,size:u}=this.particles[r];if(e){const g=Ee+6;s.position.set(Di(l+1.8*o,Rt+6)-3,Di(a*g-o*(15+f*9),g)+1.8,c),s.rotation.set(0,0,.13),s.scale.set(.025+u*.025,.55+u*.72,.027)}else{const g=r%3===0?Ee:25;s.position.set(Di(l+o*(.42+f*.62)+Math.sin(o*.71+h)*1.5,Rt+4)-2,Di(a*g-o*(.6+f*1.06),g)+2,Di(c+Math.cos(o*.63+h)*1.25+o*.11,zt+4)-2),s.rotation.set(o*1.35+h,h-o*.63,h+o),s.scale.set(.1+u*.16,.07+u*.13,.025)}s.updateMatrix(),i.setMatrixAt(r,s.matrix)}i.instanceMatrix.needsUpdate=!0}}const Xx=["metal","accent","glow","wire"],Be=3423822,fi=6648962,Zf=16759650,Zx=13232895,Yf=16721225,sl=9132862,qf=[16732067,3335935,16760650,3928226,16734786,16773334],jf={night:2.7,dusk:1.65,day:.54},Yx=new k(0,1,0),qx=new Jt().makeTranslation(0,-Ee*8,0),jx=[Yt,Ut,Pe,ye,Le,gi,Gn,ae],Kx={minX:je.media.x,maxX:je.media.x+je.media.width-1,minZ:je.media.z,maxZ:je.media.z+je.media.depth-1},$x={minX:je.hachiko.x-4,maxX:je.hachiko.x+5,minZ:je.hachiko.z-3,maxZ:je.hachiko.z+3},Jx=ha.map(([n,t,e,i])=>({minX:n,minZ:t,maxX:n+e-1,maxZ:t+i-1}));function Bs(n,t,e,i=0){return n>=e.minX-i&&n<=e.maxX+i&&t>=e.minZ-i&&t<=e.maxZ+i}function Ao(n,t,e=!0){return n<1||t<1||n>=Ct.bridge.firstRiseX||t>=zt-1||t>=Ue.minZ-2&&t<=Ue.maxZ+2||Bs(n,t,Ie,1)&&Math.abs(n-Ie.axisX)<=15||Bs(n,t,Kx,2)||Bs(n,t,$x,1)||jx.some(i=>Bs(n,t,i,1))||e&&Jx.some(i=>Bs(n,t,i,2))}function Kf(n,t,e=0){return n>=lt.min-e&&n<=lt.max+e||t>=lt.min-e&&t<=lt.max+e}function Re({axis:n,along:t,across:e,toward:i},s,o,r){const l=t+.5+s,a=e+.5+i*r;return n==="x"?[l,o,a]:[a,o,l]}function Ii(n,[t,e,i],[s,o,r],l,a=!1){return{layer:n,matrix:new Jt().makeScale(s,o,r).setPosition(t,e,i),color:l,beacon:a}}function ie(n,t,e,i,s,o,r,l,a){return Ii(a,Re(n,t,e,i),n.axis==="x"?[s,o,r]:[r,o,s],l)}function Co(n,t,e,i){const s=new k(...n),o=new k(...t).sub(s),r=o.length();return s.addScaledVector(o,.5),{layer:"wire",color:i,matrix:new Jt().compose(s,new Gi().setFromUnitVectors(Yx,o.divideScalar(r)),new k(e,r+.008,e))}}class Qx{root=new Hn;cube=new ti(1,1,1);cylinder=new Fc(.43,.5,1,8);metal=new Bi({roughness:.58,metalness:.26});accent=new Bi({roughness:.82});glow=new xn;wire=new Bi({roughness:.69,metalness:.18});materials={metal:this.metal,accent:this.accent,glow:this.glow,wire:this.wire};batches=new Map;placementsByCell=new Map;beacons=[];color=new At;previousElapsed=0;previousTime="night";glowLevel=jf.night;beaconFrame=-1;constructor(t){this.root.name="city props",this.rebuild(t)}rebuild(t){this.clearBatches();const e=new Uint8Array(Rt*zt),i=(x,M,y)=>x<0||M<0||y<0||x>=Rt||M>=Ee||y>=zt?_.Air:t[Se(x,M,y)]??_.Air,s=(x,M)=>e[x+M*Rt];for(let x=0;x<zt;x++)for(let M=0;M<Rt;M++)for(let y=Ee-1;y>0;y--)if(i(M,y,x)!==_.Air){e[M+x*Rt]=y;break}const o={metal:[],accent:[],glow:[],wire:[]},r=new Set,l=x=>new Map(x.map(([M,y,S])=>[Se(Math.floor(M),y,Math.floor(S)),i(Math.floor(M),y,Math.floor(S))])),a=(x,M,y=[],S=!1)=>{const T=new Set;for(const{matrix:{elements:A}}of x){const b=.5*(Math.abs(A[0])+Math.abs(A[4])+Math.abs(A[8])),E=.5*(Math.abs(A[1])+Math.abs(A[5])+Math.abs(A[9])),C=.5*(Math.abs(A[2])+Math.abs(A[6])+Math.abs(A[10]));for(let L=Math.floor(A[14]-C+1e-6);L<=Math.floor(A[14]+C-1e-6);L++)for(let D=Math.floor(A[12]-b+1e-6);D<=Math.floor(A[12]+b-1e-6);D++){if(Ao(D,L,!S))return;for(let N=Math.floor(A[13]-E+1e-6);N<=Math.floor(A[13]+E-1e-6);N++){if(N<2||N>=Ee||i(D,N,L)!==_.Air)return;const B=Se(D,N,L);if(r.has(B)&&!y.some(O=>O.cells.has(B)))return;T.add(B)}}}for(const A of T)r.add(A);for(const A of y){for(const b of A.cells)T.add(b);for(const[b,E]of A.supports)M.set(b,E)}const w={cells:T,supports:M,parts:x,visible:!0};for(const A of[...T,...M.keys()]){const b=this.placementsByCell.get(A);b?b.push(w):this.placementsByCell.set(A,[w])}for(const A of x)A.index=o[A.layer].length,o[A.layer].push(A);return w},c=(x,M=0,y=0)=>{const[S,,T]=Re(x,M,1,y);return i(Math.floor(S),1,Math.floor(T))},f=(x,M)=>M.every(y=>{const[S,,T]=Re(x,y,1,0);return!Ao(Math.floor(S),Math.floor(T))&&c(x,y)===_.SidewalkTile&&c(x,y,1)===_.Asphalt&&(x.avenue?c(x,y,-1)===_.TactileYellow:!Kf(S,T,4))}),h=(x,M)=>Math.min(Math.abs(x-lt.nearCrosswalk),Math.abs(x-lt.farCrosswalk))<=M,u=x=>{if(!f(x,[-1,0,1]))return;const M=Re(x,0,2,.06),y=[[.06,5.69],[.1,5.99],[.2,6.24],[.34,6.43],[.49,6.55],[.64,6.57]],S=[ie(x,0,2.095,.06,.28,.19,.28,Be,"metal"),Co([M[0],2.1,M[2]],Re(x,0,y[0][1]+.025,y[0][0]),.128,Be)];for(let T=1;T<y.length;T++)S.push(Co(Re(x,0,y[T-1][1],y[T-1][0]),Re(x,0,y[T][1],y[T][0]),.093-T*.004,Be));S.push(ie(x,0,6.55,.76,.25,.13,.43,Be,"metal"),ie(x,0,6.598,.77,.2,.029,.34,fi,"accent"),ie(x,0,6.477,.78,.19,.022,.33,x.avenue?Zx:Zf,"glow")),a(S,l([Re(x,0,1,0)]))};for(const x of["x","z"])for(const M of[-1,1]){const y=M===1?lt.min-1:lt.max+1,S=x==="x"?Rt:zt;for(let T=4;T<S-4;T++){const w={axis:x,along:T,across:y,toward:M,avenue:!0};T%19===(M>0?5:12)&&!h(T,4)&&u(w),!h(T,2)&&(h(T,5)&&T%3===1&&f(w,[-1,0,1])?a([ie(w,0,2.38,.29,.15,.76,.15,Be,"metal"),ie(w,0,2.69,.29,.154,.075,.154,12691580,"accent")],l([Re(w,0,1,0)])):T%9===2&&!h(T,6)&&f(w,[-2,-1,0,1,2])&&a([...[-1.05,1.05].map(A=>ie(w,A,2.48,.29,.105,.96,.105,Be,"metal")),...[2.39,2.86].map(A=>ie(w,0,A,.29,2.25,.081,.088,Be,"metal"))],l([-1,1].map(A=>Re(w,A,1,0)))))}}const g=new Set([_.PlasterWhite,_.Wood,_.Concrete,_.GlassTower,_.WarmWindow,_.CoolWindow,_.ShojiWall]),m=x=>{if(c(x)!==_.SidewalkTile||c(x,0,1)!==_.SidewalkTile)return;const[M,,y]=Re(x,0,2,-1),S=Math.floor(M),T=Math.floor(y);if(!g.has(i(S,2,T))||!g.has(i(S,3,T)))return;const w=(x.along+x.across)%3!==0,A=l([Re(x,0,1,0),[M,2,y],[M,3,y]]);a([ie(x,0,2.85,-.225,.77,1.7,.55,w?12002365:2578820,"accent"),ie(x,0,3.286,.057,.665,.63,.03,15070719,"glow"),...[-.19,0,.19].map((b,E)=>ie(x,b,3.195,.082,.15,.12,.025,E===1?4823551:16731733,"glow")),ie(x,.239,2.8,.071,.14,.16,.045,fi,"metal"),ie(x,-.07,2.28,.07,.4,.13,.047,Be,"metal")],A)};for(const{axis:x,minX:M,maxX:y,minZ:S,maxZ:T}of dl)for(const w of[-1,1]){const A=x==="x"?M:S,b=x==="x"?y:T,E=x==="x"?w>0?S-1:T+1:w>0?M-1:y+1;let C;for(let L=A+3;L<=b-3;L++){const D={axis:x,along:L,across:E,toward:w,avenue:!1};if((L-A)%17===(w>0?12:8)&&u(D),(L-A)%14===6&&m({...D,across:E-w*2}),(L-A)%18===(w>0?3:11)&&f(D,[-1,0,1])?a([ie(D,0,2.09,-.05,.38,.18,.38,fi,"metal"),ie(D,0,2.48,-.05,.24,.58,.24,Zf,"glow"),...[-.125,.125].flatMap(K=>[-.125,.125].map($=>ie(D,K,2.48,-.05+$,.045,.62,.045,sl,"accent"))),ie(D,0,2.83,-.05,.42,.09,.42,Be,"metal"),ie(D,0,2.9,-.05,.24,.07,.24,Be,"metal")],l([Re(D,0,1,0)])):(L-A)%24===(w>0?15:4)&&f(D,[-1,0,1])&&a([...[-.56,.56].map(K=>ie(D,K,2.19,-.1,.09,.38,.36,Be,"metal")),ie(D,0,2.4,-.09,1.46,.075,.4,sl,"accent"),ie(D,0,2.68,-.26,1.46,.22,.065,sl,"accent"),...[-.56,.56].map(K=>ie(D,K,2.57,-.26,.07,.36,.07,Be,"metal"))],l([Re(D,0,1,0)])),(L-A)%16!==7||!f(D,[-1,0,1]))continue;const[N,,B]=Re(D,0,2,0);if(B<175&&!Bs(N,B,Ie,2))continue;let O=!0;for(let K=-3;K<=3&&O;K++)for(let $=-3;$<=3;$++)s(Math.floor(N)+K,Math.floor(B)+$)>=15&&(O=!1);if(!O)continue;const V=[ie(D,0,2.1,-.1,.28,.2,.28,fi,"metal"),Co(Re(D,0,2.08,-.1),Re(D,0,8.58,-.1),.19,6904144),...[8,8.4].map(K=>ie(D,0,K,-.1,.1,.1,.68,Be,"metal")),...[-.36,-.1,.16].map(K=>ie(D,0,8.5,K,.084,.13,.09,12041658,"accent"))],G=a(V,l([Re(D,0,1,0)]));if(G){if(C&&L-C.curb.along<=32){const K=L-C.curb.along;let $=!0;for(let tt=0;tt<=K&&$;tt++){const[ht,,ft]=Re(C.curb,tt,0,0);$=!Kf(ht,ft,3)&&s(Math.floor(ht),Math.floor(ft))<9}if($){const tt=C.curb,ht=[],ft=Math.cosh(1.2),q=(.45+K*.021)/(ft-1);for(const[st,ut]of[[8.56,-.36],[8.56,.16],[8.02,-.1]]){const rt=dt=>Re(tt,K*dt,st-q*(ft-Math.cosh((dt-.5)*2.4)),ut),ot=Math.ceil(K/2);for(let dt=0;dt<ot;dt++)ht.push(Co(rt(dt/ot),rt((dt+1)/ot),.023,2238259))}a(ht,new Map,[C.placement,G])}}C={curb:D,placement:G}}}}const v=new Set([_.Concrete,_.DarkSteel,_.GlassTower,_.WarmWindow,_.CoolWindow,_.PlasterWhite]);for(const x of["x","z"])for(const M of[-1,1]){for(let y=25;y<246;y+=3)if(!(h(y,5)||(y+M*3)%7>2))for(let S=3;S<=5;S++)m({axis:x,along:y,across:M>0?lt.min-S:lt.max+S,toward:M});for(let y=30;y<240;y+=4)if(!(h(y,2)||Math.abs(y-lt.nearStop)<=1||Math.abs(y-lt.farStop)<=1))for(let S=3;S<=6;S++){const T=M>0?lt.min-S:lt.max+S,w={axis:x,along:y,across:T,toward:M},[A,,b]=Re(w,0,7,-1),E=Math.floor(A),C=Math.floor(b);if(Ao(E,C,!1))break;const L=s(E,C);if(L<13)continue;const D=L>=24&&(y+S)%2===0?[6,12]:[7+(y*3+(M>0?1:4))%2*4];let N=!1;for(const[B,O]of D.entries()){const V=L>=20&&(y+S+B)%3!==0?4:3;if(O+V>L-2)continue;let G=!0;const K=[];for(let dt=0;dt<V;dt++){const _t=i(E,O+dt,C);if(!v.has(_t)){G=!1;break}K.push([E,O+dt,C])}if(!G)continue;const[$,,tt]=Re(w,0,O,1),ht=Math.floor($),ft=Math.floor(tt);let q=!0;for(let dt=0;dt<V;dt++)if(i(ht,O+dt,ft)!==_.Air){q=!1;break}if(!q)continue;const st=qf[(y*5+S*3+B*2+(M>0?0:2)+(x==="x"?0:1))%qf.length],ut=O+V*.5,rt=V-.16,ot=[ie(w,0,O+.36,-.36,.09,.11,.28,Be,"metal"),ie(w,0,O+V-.36,-.36,.09,.11,.28,Be,"metal"),ie(w,0,ut,.08,.17,rt,.78,Be,"metal"),ie(w,0,O+V-.06,.08,.21,.09,.84,fi,"accent"),ie(w,0,O+.06,.08,.21,.09,.84,fi,"accent"),ie(w,0,ut,.08,.205,rt-.22,.62,st,"glow")];for(let dt=1;dt<V;dt++)ot.push(ie(w,0,O+dt,.08,.225,.085,.68,Be,"metal"));a(ot,l(K),[],!0)&&(N=!0)}if(N)break}}const d=x=>x===_.Concrete||x===_.DarkSteel,p=new Set;for(let x=5;x<zt-5;x++)for(let M=5;M<Ct.bridge.firstRiseX-5;M++){const y=s(M,x);if(y<15||y>Ee-5||!d(i(M,y,x))||Ao(M,x)||p.has(M+x*Rt))continue;let S=!0;const T=new Map;for(let C=-2;C<=2&&S;C++)for(let L=-2;L<=2;L++){const D=M+L,N=x+C,B=s(D,N),O=i(D,y,N);if(Ao(D,N)||B>y+2||!d(O)){S=!1;break}T.set(Se(D,y,N),O);for(let V=y+1;V<=B;V++)if(!d(i(D,V,N))){S=!1;break}}if(!S)continue;const w=y+1,A=M+.5,b=x+.5,E=[Ii("metal",[A,w+.26,b+.13],[.87,.52,.57],9543079),Ii("metal",[A,w+.545,b+.13],[.92,.08,.62],fi),...[-.22,.22].map(C=>Ii("accent",[A+C,w+.6,b+.13],[.32,.026,.38],Be)),...[.13,.23,.33,.43].map(C=>Ii("accent",[A,w+C,b+.424],[.72,.048,.048],Be)),Ii("metal",[A+.23,w+.1,b-.32],[.26,.2,.27],fi),Co([A+.23,w+.15,b-.32],[A+.23,w+2.53,b-.32],.083,Be),...[1.3,1.75,2.15].map(C=>Ii("metal",[A+.17,w+C,b-.32],[.56,.045,.09],fi)),Ii("glow",[A+.23,w+2.57,b-.32],[.14,.14,.14],Yf,!0)];if(a(E,T))for(let C=-6;C<=6;C++)for(let L=-6;L<=6;L++)p.add(M+L+(x+C)*Rt)}for(const x of Xx){const M=o[x];if(!M.length)continue;const y=new es(x==="wire"?this.cylinder:this.cube,this.materials[x],M.length);y.name=x,y.receiveShadow=x!=="glow",y.castShadow=x!=="glow",M.forEach(({matrix:S,color:T,beacon:w},A)=>{y.setMatrixAt(A,S),y.setColorAt(A,this.color.setHex(T)),w&&this.beacons.push(A)}),y.computeBoundingSphere(),this.batches.set(x,y),this.root.add(y)}this.beaconFrame=-1,this.update(this.previousElapsed,this.previousTime)}updateBlock(t,e){let i=!1;for(const s of this.placementsByCell.get(e)??[]){const o=[...s.cells].every(r=>t[r]===_.Air)&&[...s.supports].every(([r,l])=>t[r]===l);if(o!==s.visible){s.visible=o,i=!0;for(const{layer:r,index:l,matrix:a}of s.parts){const c=this.batches.get(r);c.setMatrixAt(l,o?a:qx),c.instanceMatrix.needsUpdate=!0}}}return i}update(t,e){const i=Math.max(0,t-this.previousElapsed);this.previousElapsed=t,this.previousTime=e,this.glowLevel+=(jf[e]-this.glowLevel)*(1-Math.exp(-4*i)),this.glow.color.setScalar(this.glowLevel);const s=this.batches.get("glow"),o=Math.floor(t*30);if(!(!s?.instanceColor||!this.beacons.length||this.beaconFrame===o)){this.beaconFrame=o;for(const r of this.beacons){const l=(.5+.5*Math.cos(t*3.4+r*.63))**9;s.setColorAt(r,this.color.setHex(Yf).multiplyScalar((.15+l*3.2)/this.glowLevel))}s.instanceColor.needsUpdate=!0}}clearBatches(){for(const t of this.batches.values())t.removeFromParent(),t.dispose();this.batches.clear(),this.placementsByCell.clear(),this.beacons.length=0}dispose(){this.clearBatches(),this.cube.dispose(),this.cylinder.dispose();for(const t of Object.values(this.materials))t.dispose();this.root.removeFromParent()}}const pi=Rt>>1,di=Ee>>1,os=zt>>1,$i=pi*di*os,_d=[1,1,2,1,2],vd=_d.reduce((n,t)=>n+t,0),Fs=2*vd;function t2(n){switch(n){case _.NeonPink:return[1.45,.24,.92];case _.NeonCyan:return[.16,1.18,1.42];case _.NeonGold:return[1.35,.88,.22];case _.NeonEmerald:return[.18,1.24,.72];case _.LanternRed:return[1.48,.42,.14];case _.WarmWindow:case _.ShojiWall:return[.85,.58,.26];case _.CoolWindow:return[.42,.62,.88];default:return null}}function Os(n,t,e){return n+pi*(e+os*t)}class e2{data=new Uint8Array($i*4);texture;solidity=new Float32Array($i);emission=new Float32Array($i*3);rgbA=new Float32Array($i*3);rgbB=new Float32Array($i*3);skyA=new Float32Array($i);skyB=new Float32Array($i);constructor(t){this.texture=new Vu(this.data,pi,os,di),this.texture.format=Pn,this.texture.type=Vn,this.texture.minFilter=ln,this.texture.magFilter=ln,this.texture.wrapS=$n,this.texture.wrapT=$n,this.texture.wrapR=$n,this.texture.generateMipmaps=!1,this.rebuild(t)}rebuild(t){this.computeBounds(t,[0,pi-1,0,di-1,0,os-1],0)}updateRegion(t,e,i,s){const o=Math.floor(e/2),r=Math.floor(i/2),l=Math.floor(s/2);this.computeBounds(t,[Math.max(0,o-Fs),Math.min(pi-1,o+Fs),Math.max(0,r-Fs),Math.min(di-1,r+Fs),Math.max(0,l-Fs),Math.min(os-1,l+Fs)],vd)}computeBounds(t,e,i){const[s,o,r,l,a,c]=e;for(let x=r;x<=l;x++){const M=x*2;for(let y=a;y<=c;y++){const S=y*2;for(let T=s;T<=o;T++){const w=T*2;let A=0,b=0,E=0,C=0;for(let B=0;B<2;B++)for(let O=0;O<2;O++)for(let V=0;V<2;V++){const G=w+V,K=M+B,$=S+O;if(!fs(G,K,$))continue;const tt=Ye(t,G,K,$);if(tt===_.Air)continue;if(K===2&&tt===_.Concrete&&Ye(t,G,1,$)===_.SidewalkTile){const q=G===lt.min-1?1:G===lt.max+1?-1:0,st=$===lt.min-1?1:$===lt.max+1?-1:0;(q||st)&&Ye(t,G,3,$)===_.DarkSteel&&Ye(t,G+2*q,6,$+2*st)===_.NeonGold&&(b+=.44,E+=.25,C+=.075)}const ht=_e[tt];!ht.transparent&&!ht.emissive&&tt!==_.TrackRail&&A++;const ft=t2(tt);ft&&(b+=ft[0],E+=ft[1],C+=ft[2])}const L=Os(T,x,y);this.solidity[L]=A/8;const D=Math.min(.44,2.6/Math.max(b,E,C)),N=L*3;this.rgbA[N]=this.emission[N]=b*D,this.rgbA[N+1]=this.emission[N+1]=E*D,this.rgbA[N+2]=this.emission[N+2]=C*D}}}for(let x=a;x<=c;x++)for(let M=s;M<=o;M++){let y=1;for(let S=di-1;S>=0;S--){const T=Os(M,S,x),w=this.solidity[T];y*=1-w*.44,this.skyA[T]=Math.max(.16,y)}}this.diffuseScalarX(this.skyA,this.skyB,s,o,0,di-1,a,c,.28),this.diffuseScalarZ(this.skyB,this.skyA,s,o,0,di-1,a,c,.28);let f=this.rgbA,h=this.rgbB;for(const x of _d)this.diffuseRgbPass(f,h,e,x),[f,h]=[h,f];const u=s===0?s:s+i,g=o===pi-1?o:o-i,m=r===0?r:r+i,v=l===di-1?l:l-i,d=a===0?a:a+i,p=c===os-1?c:c-i;for(let x=0;x<di;x++){const M=x>=m&&x<=v;for(let y=d;y<=p;y++)for(let S=u;S<=g;S++){const T=Os(S,x,y),w=T*4;if(M){const A=f[T*3],b=f[T*3+1],E=f[T*3+2],C=Math.max(A,b,E),L=1/(1+C*.44),D=255*Math.min(L,1/C);this.data[w]=Math.round(A*D),this.data[w+1]=Math.round(b*D),this.data[w+2]=Math.round(E*D)}this.data[w+3]=Math.min(255,Math.round(255*this.skyA[T]))}}this.texture.needsUpdate=!0}diffuseScalarX(t,e,i,s,o,r,l,a,c){const f=1-c,h=c*.5;for(let u=o;u<=r;u++)for(let g=l;g<=a;g++)for(let m=i;m<=s;m++){const v=Os(m,u,g),d=m>i?t[v-1]:t[v],p=m<s?t[v+1]:t[v];e[v]=t[v]*f+(d+p)*h}}diffuseScalarZ(t,e,i,s,o,r,l,a,c){const f=1-c,h=c*.5,u=pi;for(let g=o;g<=r;g++)for(let m=l;m<=a;m++)for(let v=i;v<=s;v++){const d=Os(v,g,m),p=m>l?t[d-u]:t[d],x=m<a?t[d+u]:t[d];e[d]=t[d]*f+(p+x)*h}}diffuseRgbPass(t,e,i,s){this.diffuseRgbAxis(t,e,i,s,"x"),this.diffuseRgbAxis(e,t,i,s,"z"),this.diffuseRgbAxis(t,e,i,s,"y")}diffuseRgbAxis(t,e,[i,s,o,r,l,a],c,f){const h=f==="y",u=c*3*(f==="x"?1:h?pi*os:pi),g=f==="x"?i:h?o:l,m=f==="x"?s:h?r:a,v=h?c===1?.22:.17:c===1?.32:.36,d=.99-2*v,p=h?.8:.74,x=this.emission;for(let M=o;M<=r;M++)for(let y=l;y<=a;y++)for(let S=i;S<=s;S++){const T=Os(S,M,y),w=T*3,A=f==="x"?S:h?M:y,b=A-c>=g?w-u:w,E=A+c<=m?w+u:w,C=v*(1-this.solidity[T]*p),L=t[w]*d+(t[b]+t[E])*C,D=t[w+1]*d+(t[b+1]+t[E+1])*C,N=t[w+2]*d+(t[b+2]+t[E+2])*C;e[w]=h?Math.max(L,x[w]*.62):L,e[w+1]=h?Math.max(D,x[w+1]*.62):D,e[w+2]=h?Math.max(N,x[w+2]*.62):N}}dispose(){this.texture.dispose()}}const $f=`
  uniform highp sampler3D uCityLightField;
  vec3 cityFieldUVW(vec3 worldPos) {
    return worldPos.xzy / vec3(${Rt.toFixed(1)}, ${zt.toFixed(1)}, ${Ee.toFixed(1)});
  }
`;function n2(n,t){const e={uCityLightField:{value:t.texture},uCityGiIntensity:{value:1.3},uCitySkyOcc:{value:.66},uCityWetness:{value:0},uCityTime:{value:0},uCitySkyTop:{value:new At(592924)},uCitySkyHorizon:{value:new At(2761542)},uCityWeathering:{value:1}};return n.opaque.customProgramCacheKey=()=>"voxel-tokyo-opaque-v9",n.opaque.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCityPos;
varying vec3 vCityNormal;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vCityNormal = normalize(mat3(modelMatrix) * objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCityPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`
        #include <common>
        ${$f}
        uniform float uCityGiIntensity;
        uniform float uCitySkyOcc;
        uniform float uCityWetness;
        uniform float uCityTime;
        uniform vec3 uCitySkyTop;
        uniform vec3 uCitySkyHorizon;
        uniform float uCityWeathering;
        varying vec3 vCityPos;
        varying vec3 vCityNormal;
        float cityHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float cityNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(cityHash(i), cityHash(i + vec2(1.0, 0.0)), u.x),
            mix(cityHash(i + vec2(0.0, 1.0)), cityHash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float cityPuddleMask(vec2 xz) {
          float n = cityNoise(xz * 0.14 + 4.3) * 0.56 + cityNoise(xz * 0.37 - 1.7) * 0.30 + cityNoise(xz * 0.88 + 9.1) * 0.14;
          return smoothstep(0.46, 0.69, n);
        }
        vec3 sampleCityRefl(vec3 worldPos) {
          vec3 uvw = cityFieldUVW(worldPos);
          vec3 edge = smoothstep(vec3(0.0), vec3(0.02), min(uvw, 1.0 - uvw));
          return texture(uCityLightField, uvw).rgb * (edge.x * edge.y * edge.z);
        }
        vec3 sampleCityReflTap(vec3 origin, vec3 ray, vec3 across, float distance, float jitter) {
          vec3 center = origin + ray * (distance + jitter);
          vec3 light = sampleCityRefl(center);
          if (uCityWeathering < 0.5) return light;
          // Stretch rain reflections softly down the view ray while keeping lateral spread crisp.
          vec3 offset = ray * (0.65 + distance * 0.06) + across * (0.22 + distance * 0.018);
          return light * 0.52 + (sampleCityRefl(center - offset) + sampleCityRefl(center + offset)) * 0.24;
        }
      `).replace("#include <color_fragment>",`
        #include <color_fragment>
        float verticalWall = 1.0 - abs(normalize(vCityNormal).y);
        float groundContact = smoothstep(1.85, 2.03, vCityPos.y) * (1.0 - smoothstep(2.08, 2.65, vCityPos.y));
        diffuseColor.rgb *= 1.0 - 0.15 * verticalWall * groundContact;
        if (uCityWeathering > 0.01) {
          float upward = smoothstep(0.55, 0.95, vCityNormal.y);
          float macroTex = cityNoise(vCityPos.xz * 0.24 + vCityPos.y * 0.09);
          float streak = cityNoise(vec2(vCityPos.x + vCityPos.z, vCityPos.y * 0.32) * 1.15);
          float groundGrime = verticalWall * (1.0 - smoothstep(1.8, 5.2, vCityPos.y)) * (0.10 + 0.08 * macroTex);
          float wallWeather = verticalWall * (streak - 0.5) * 0.0425;
          float roofWear = upward * (macroTex - 0.5) * 0.055;
          float shadeShift = 1.0 - groundGrime + wallWeather + roofWear;
          diffuseColor.rgb *= mix(1.0, shadeShift, uCityWeathering);
          if (uCityWetness > 0.01 && upward > 0.5) {
            float puddle = cityPuddleMask(vCityPos.xz);
            diffuseColor.rgb *= mix(1.0, 0.48, uCityWetness * (0.35 + 0.65 * puddle));
          }
        }
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        float cityPuddle = 0.0;
        if (uCityWetness > 0.01 && vCityNormal.y > 0.72) {
          cityPuddle = cityPuddleMask(vCityPos.xz);
          float wetRough = mix(0.38, 0.21, cityPuddle);
          roughnessFactor = mix(roughnessFactor, wetRough, uCityWetness);
        }
      `).replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        vec3 cityFieldCoord = cityFieldUVW(vCityPos + vCityNormal * 0.68);
        vec4 cityLf = texture(uCityLightField, cityFieldCoord);
        reflectedLight.indirectDiffuse *= mix(1.0, 0.28 + 0.72 * cityLf.a, uCitySkyOcc);
        float normalLift = 0.72 + 0.28 * max(0.0, vCityNormal.y);
        reflectedLight.indirectDiffuse += cityLf.rgb * diffuseColor.rgb * uCityGiIntensity * normalLift;
        if (uCityWetness > 0.01 && vCityNormal.y > 0.72) {
          float wetStreetMask = uCityWetness * smoothstep(0.72, 0.92, vCityNormal.y);
          // Tame harsh blue rimLight/envMap GGX mirror hotspots on wet flat asphalt so colorful neon pops cleanly.
          reflectedLight.directSpecular *= mix(1.0, 0.30, wetStreetMask);
          reflectedLight.indirectSpecular *= mix(1.0, 0.35, wetStreetMask);
          vec3 cityN = normalize(vCityNormal);
          vec3 cityV = normalize(cameraPosition - vCityPos);
          float fresnel = pow(1.0 - clamp(dot(cityN, cityV), 0.0, 1.0), 4.0);
          vec3 refl = reflect(-cityV, cityN);
          float ripple = sin(dot(vCityPos.xz, vec2(0.58, 0.92)) - uCityTime * 2.1);
          float crossRipple = sin(dot(vCityPos.xz, vec2(-0.96, 0.41)) + uCityTime * 1.6);
          float microDrop = cityNoise(vCityPos.xz * 2.1 + vec2(uCityTime * 0.9, -uCityTime * 0.7)) - 0.5;
          refl.xz += (vec2(ripple, crossRipple) + vec2(microDrop, -microDrop) * 1.4) * mix(0.036, 0.014, cityPuddle);
          refl.y = max(refl.y, 0.17);
          refl = normalize(refl);
          vec3 reflNeon = vec3(0.0);
          float street = 1.0 - smoothstep(4.0, 12.0, vCityPos.y);
          if (street > 0.0) {
            vec3 across = vec3(-refl.z, 0.0, refl.x);
            vec3 origin = vCityPos + cityN * 0.3;
            reflNeon = sampleCityReflTap(origin, refl, across, 5.5, ripple * 0.35) * 0.46
              + sampleCityReflTap(origin, refl, across, 13.0, crossRipple * 0.55) * 0.34
              + sampleCityReflTap(origin, refl, across, 23.0, ripple * 0.72) * 0.20;
          }
          vec3 skyRefl = mix(uCitySkyHorizon, uCitySkyTop, 0.42 + 0.44 * fresnel);
          // Physical Fresnel keeps top-down puddles deep wet charcoal while glazing reflections at low angles.
          float glance = 0.24 + 0.76 * fresnel;
          float sheen = uCityWetness * mix(0.22, 0.86, cityPuddle) * glance;
          float neonReflScale = street * uCityGiIntensity * mix(0.32, 1.35, cityPuddle);
          // Emphasize colorful neon chroma and soft-compress below bloom threshold so puddles never turn milky.
          float neonLuma = dot(reflNeon, vec3(0.299, 0.587, 0.114));
          vec3 chromaNeon = mix(vec3(neonLuma), reflNeon, 1.28);
          vec3 rawSpec = skyRefl * (0.08 + 0.26 * fresnel) + max(chromaNeon, vec3(0.0)) * neonReflScale;
          vec3 boundedSpec = rawSpec / (vec3(1.0) + rawSpec * 1.15);
          reflectedLight.indirectSpecular += boundedSpec * sheen;
        }
      `)},n.transparent.customProgramCacheKey=()=>"voxel-tokyo-transparent-v7",n.transparent.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCityPos;
varying vec3 vCityNormal;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vCityNormal = normalize(mat3(modelMatrix) * objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCityPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`
        #include <common>
        ${$f}
        uniform float uCityGiIntensity;
        uniform float uCityTime;
        uniform vec3 uCitySkyTop;
        uniform vec3 uCitySkyHorizon;
        varying vec3 vCityPos;
        varying vec3 vCityNormal;
      `).replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        vec3 waterFieldCoord = cityFieldUVW(vCityPos + vec3(0.0, 0.6, 0.0));
        vec4 waterLf = texture(uCityLightField, waterFieldCoord);
        if (vCityNormal.y > 0.78) {
          vec3 vDir = normalize(cameraPosition - vCityPos);
          float fresnel = pow(1.0 - clamp(dot(normalize(vCityNormal), vDir), 0.0, 1.0), 3.6);
          float waveA = sin(vCityPos.x * 1.45 + uCityTime * 1.3 + vCityPos.z * 0.6);
          float waveB = cos(vCityPos.z * 1.85 - uCityTime * 1.05 + vCityPos.x * 0.5);
          float crest = smoothstep(0.55, 1.0, (waveA + waveB) * 0.5);
          vec3 skyEnv = mix(uCitySkyHorizon, uCitySkyTop, 0.25 + 0.5 * fresnel);
          reflectedLight.indirectSpecular += skyEnv * (0.28 + 0.72 * fresnel) + crest * 0.10 * uCitySkyHorizon;
          reflectedLight.indirectSpecular += waterLf.rgb * (0.55 + 0.95 * uCityGiIntensity) * (0.45 + 0.55 * fresnel);
        } else {
          reflectedLight.indirectDiffuse += waterLf.rgb * 0.35 * uCityGiIntensity;
        }
      `)},n.opaque.needsUpdate=!0,n.transparent.needsUpdate=!0,e}const i2=["opaque","glass","emissive"],pe=[-1,1],sa=[{normal:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],shade:.85},{normal:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],shade:.94},{normal:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],shade:1},{normal:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],shade:.59},{normal:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],shade:.92},{normal:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],shade:.76}],oa=(1<<sa.length)-1,Nr=15355976,tn=15920616,mn=3423568,Oo=13781045,hs=16629601,ol=2048;function Jo(n,t,e){const i=Math.imul(n,73856093)^Math.imul(t,19349663)^Math.imul(e,83492791);return(Math.imul(i^i>>>13,1597334677)>>>8&255)/255}class s2{buffers={opaque:{positions:[],colors:[],normals:[],indices:[]},glass:{positions:[],colors:[],normals:[],indices:[]},emissive:{positions:[],colors:[],normals:[],indices:[]}};palette=new Map;covered=new Set;addBox(t,e,i,s,o,r,l,a="opaque",c=oa){const{positions:f,colors:h,normals:u,indices:g}=this.buffers[a];let m=this.palette.get(l);m||(m=new At(l),this.palette.set(l,m));const v=.94+.11*Jo(Math.round(t*19),Math.round(e*19),Math.round(i*19));for(let d=0;d<sa.length;d++){if(!(c&1<<d))continue;const p=sa[d],x=v*(a==="emissive"?.85+.15*p.shade:p.shade),M=f.length/3;for(const[y,S,T]of p.corners)f.push(t+y*s,e+S*o,i+T*r),u.push(p.normal[0],p.normal[1],p.normal[2]),h.push(Math.round(255*Math.min(1,m.r*x)),Math.round(255*Math.min(1,m.g*x)),Math.round(255*Math.min(1,m.b*x)));g.push(M,M+1,M+2,M,M+2,M+3)}for(let d=Math.max(0,Math.floor(e+1e-5));d<Math.min(Ee,Math.ceil(e+o-1e-5));d++)for(let p=Math.max(0,Math.floor(i+1e-5));p<Math.min(zt,Math.ceil(i+r-1e-5));p++)for(let x=Math.max(0,Math.floor(t+1e-5));x<Math.min(Rt,Math.ceil(t+s-1e-5));x++)this.covered.add(Se(x,d,p))}geometry(t){const e=this.buffers[t],i=new un;return i.setAttribute("position",new Fe(e.positions,3)),i.setAttribute("normal",new Zm(e.normals,3)),i.setAttribute("color",new Yu(e.colors,3,!0)),i.setIndex(e.indices),i.computeBoundingSphere(),i}}function ve(n,[t,e,i],s,o,r="opaque"){const l=s/2;n.addBox(t-l,e-l,i-l,s,s,s,o,r)}function Wn(n,t,e,i,s){const o=e[0]-t[0],r=e[1]-t[1],l=e[2]-t[2],a=[Math.abs(o),Math.abs(r),Math.abs(l)],c=Math.max(...a),f=a.indexOf(c),h=Math.max(1,Math.ceil(c/i)),u=[i,i,i];u[f]=c/h||i;const[g,m,v]=u;for(let d=0;d<h;d++){const p=(d+.5)/h;n.addBox(t[0]+o*p-g/2,t[1]+r*p-m/2,t[2]+l*p-v/2,g,m,v,s)}}function ro(n,t,e,i,s,o,r,l=.82){const a=(f,h,u,g,m)=>{n.addBox(t+(o?f:-m/2),e+h,i+(o?-m/2:f),o?u:m,g,o?m:u,r)};for(const f of[l*.37,l-.1])a(0,f,s,.09,.1);const c=Math.ceil(s/1.4);for(let f=0;f<=c;f++){const h=Math.min(s-.12,f*s/c);a(h,0,.12,l,.12),a(h-.035,0,.19,.09,.19)}}function o2(n){const t=Yt.x+.5,e=Yt.z+.5,i=a=>1+12*Math.max(0,1-(a-3)/57)**1.52,s=a=>Math.floor((a-3)/7)%2===0?Nr:tn,o=(a,c,f)=>[t+c*i(a),a,e+f*i(a)];for(const[a,c]of[[10,Yt.mainDeckY],[40,Yt.topDeckY],[58,60]])for(const f of pe)for(const h of pe)for(let u=a;u<c;u+=.25){const[g,,m]=o(u+.125,f,h),v=u<34?.9-(u-10)*.016:.43-(u-40)*.009;n.addBox(g-v/2,u,m-v/2,v,.25,v,s(u)),u%1===0&&ve(n,[g,u+.125,m],v+.13,s(u))}for(const[a,c]of[[11,34],[40,54]])for(let f=a;f<c;f+=4){const h=Math.min(c,f+4),u=i(f);for(const g of pe){for(const m of pe)Wn(n,o(f,m,g),o(h,-m,g),.25,s(f+1)),Wn(n,o(f,g,m),o(h,g,-m),.25,s(f+1));n.addBox(t-u,f-.11,e+g*u-.14,2*u,.25,.28,s(f)),n.addBox(t+g*u-.14,f-.11,e-u,.28,.25,2*u,s(f))}}for(const a of pe)for(let c=0;c<88;c++){const f=(c+.5)/88*2-1,h=12+9*(1-f*f),u=f*i(12);ve(n,[t+u,h,e+a*i(h)],.43,s(h)),ve(n,[t+a*i(h),h,e+u],.43,s(h))}const r=(a,c,f,h)=>{n.addBox(t-c+.5,a,e-c,2*c-1,f,2*c,h);for(const u of pe)n.addBox(t+u*(c-.25)-.25,a,e-c+.5,.5,f,2*c-1,h,"opaque",oa^(u<0?1:2))},l=(a,c,f,h)=>{r(a,c-.18,.24,mn),r(a+.24,c,.24,tn),r(a+.48,c-.15,.2,Nr),r(f-.35,c-.32,.2,tn),r(f-.15,c-.55,.22,Nr);const u=a+.68,g=c-.94,m=f-.35-u;for(const v of pe){const d=t+v*g,p=e+v*g,x=Math.round(2*g/.65),M=(2*g-.24)/x;for(let y=0;y<x;y++){const S=-g+.12+y*M,T=(y+v+Math.floor(a))%5!==0,w=T?h:5398912,A=T?"emissive":"opaque";n.addBox(t+S,u,p-.055,.1,m,.11,mn),n.addBox(d-.055,u,e+S,.11,m,.1,mn),n.addBox(t+S+.1,u+.05,p-.024,M-.1,m-.1,.048,8636909,"glass"),n.addBox(d-.024,u+.05,e+S+.1,.048,m-.1,M-.1,8636909,"glass"),n.addBox(t+S+.15,u+.19,p-v*.25-.03,M-.2,m-.36,.06,w,A),n.addBox(d-v*.25-.03,u+.19,e+S+.15,.06,m-.36,M-.2,w,A)}ro(n,t-c+.45,u,e+v*(c-.23),2*c-.9,!0,tn,.62),ro(n,t+v*(c-.23),u,e-c+.45,2*c-.9,!1,tn,.62)}n.addBox(t-1.1,u,e-1.1,2.2,m,2.2,h,"emissive")};l(Yt.mainDeckY,8.55,37.05,16760178),l(37.05,7.6,40,16766862),l(Yt.topDeckY,4.55,58,16764805);for(const[a,c]of[[-1,45],[1,48],[-1,61]]){const f=e+a*(i(c)+1.05);n.addBox(t-.11,c-.1,Math.min(f,e+a*i(c)),.22,.2,1.05,mn);for(let h=-4;h<=4;h++)for(let u=-4;u<=4;u++){const g=h*h+u*u;g>18||ve(n,[t+h*.22,c+u*.22,f+a*g*.018],.23,g>12?tn:10791346)}n.addBox(t-.05,c-.05,f+(a<0?-.48:0),.1,.1,.48,mn)}for(let a=58;a<Yt.top+1;a+=.25){const c=Math.max(.15,1.22-(a-58)*.067);n.addBox(t-c/2,a,e-c/2,c,.25,c,Math.floor((a-58)/2.8)%2===0?Nr:tn),a<70&&a%2===0&&ve(n,[t,a+.12,e],c+.38,tn)}}function ze(n,t,e,i,s,o,r){const l=s/2,a=l*.59;n.addBox(t-l,e,i-a,s,o,a*2,r),n.addBox(t-a,e,i-l,a*2,o,l-a,r,"opaque",oa^16),n.addBox(t-a,e,i+a,a*2,o,l-a,r,"opaque",oa^32)}function r2(n){const t=Ut.x+.5;for(const[h,u]of Ut.gates.entries()){const g=u+.5,m=h===0?9:8;for(const v of pe){const d=t+v*4;ze(n,d,2,g,1.38,.22,5857393),ze(n,d,2.22,g,1.12,.82,3484727);for(let p=3.04;p<m;p+=.2){const x=.99-(p-3)*.034;ze(n,d-v*(p-3)*.042,p,g,x,.2,Oo)}ze(n,t+v*3.75,m-.35,g,1.16,.39,15492944)}n.addBox(t-5.65,m-2,g-.31,11.3,.43,.62,Oo),n.addBox(t-5.9,m-1.94,g-.23,11.8,.2,.46,15231568);for(let v=-31;v<=31;v++){const d=Math.abs(v)/31,p=m+.77+1.14*d**3.7,x=t+v*.2-.1;n.addBox(x+.001,p-.53,g-.43,.198,.58,.86,Oo),n.addBox(x,p-.12,g-.57,.199,.31,1.14,7876918),n.addBox(x,p+.17,g-.66,.199,.21,1.32,3749190)}n.addBox(t-.4,m-1.49,g-.48,.8,1.12,.34,5912116),n.addBox(t-.32,m-1.39,g-.51,.64,.91,.08,14853701);for(const v of[m-1.15,m-.91,m-.67])n.addBox(t-.16,v,g-.54,.32,.072,.04,7226413)}const e=Ut.frontZ-1.94,i=Ut.z+7.94,s=(e+i)/2,o=(i-e)/2,r=Math.ceil(o/.22),l=o/r,a=[4343384,4869474,5132905,5658990];for(const h of pe)for(let u=0;u<r;u++){const g=(u+.5)/r,m=s+h*(o-(u+.5)*l)-l/2,v=11.25+5.38*g**1.7+.23*(1-g)**10,d=9.28-2.78*g**1.2,p=.43*(1-g)**3,x=Math.ceil(d*2/.22),M=d*2/x;n.addBox(t-d+.14,v-.28,m,2*d-.28,.53,l,3553611);for(let y=0;y<x;y++){const S=t-d+y*M,T=p*(Math.abs(S+M/2-t)/d)**10,w=a[Math.min(3,Math.floor(Jo(y,u,h)*4))];n.addBox(S,v+T,m+.008,M-.012,.27,l-.012,w),n.addBox(S+M*.21,v+T+.27,m+.008,M*.58,.067,l-.012,w)}for(const y of pe)if(n.addBox(t+y*(d-.11)-.11,v+p-.14,m,.22,.19,l,tn),g>.38){const S=t+y*(d-.41);n.addBox(S-.18,11.02,m+.005,.36,v-11.02,l-.01,u%4<2?14731441:10186857)}}for(let h=-29;h<=29;h++){const u=t+h*.22,g=.61*(Math.abs(h)/29)**6;n.addBox(u-.11,16.6+g,s-.24,.219,.36,.48,3159108),n.addBox(u-.085,16.96+g,s-.12,.17,.12,.24,12027218)}for(const h of pe){const u=t+h*6.34;ve(n,[u,17.55,s],.37,hs),ve(n,[u+h*.18,17.78,s],.22,15715190,"emissive")}const c=Ut.frontZ-.49,f=h=>8.72+.76*h*h;for(let h=-22;h<=22;h++){const u=h/22,g=h*.9;for(const m of pe)ve(n,[t+h*.167,f(u)+m*.115*Math.sin(g),c+m*.12*Math.cos(g)],.23,m<0?14530682:12093779)}for(const h of[-2.6,-1.3,0,1.3,2.6])for(let u=0;u<4;u++)ve(n,[t+h+u*.064,f(h/3.67)-.18-u*.16,c-.16],.21,tn);for(const h of pe)for(const u of Ut.lanterns){const g=t+h*8,m=u+.5;ze(n,g,2,m,1.3,.25,7501193),ze(n,g,2.25,m,1.05,.22,9341581),ze(n,g,2.47,m,.49,1.42,8026757),ze(n,g,3.89,m,.79,.22,9539990);for(const v of pe)for(const d of pe)n.addBox(g+v*.35-.1,4.11,m+d*.35-.1,.2,.75,.2,8487308);ve(n,[g,4.42,m],.34,16755282,"emissive");for(let v=0;v<5;v++)ze(n,g,4.86+v*.17,m,1.35-v*.22,.17,7303807);ve(n,[g,5.85,m],.24,9079444)}}function On(n,t,e,i,s,o){return(n/i)**2+(t/s)**2+(e/o)**2}function po(n,t,e,i,s,o="opaque"){const[r,l,a]=t,[c,f,h]=e.map(d=>Math.ceil(d/i)+2),u=c*h,g=new Uint32Array(u*f),m=(d,p,x)=>d+x*c+p*u,v=[1,-1,u,-u,c,-c];for(let d=1;d<f-1;d++)for(let p=1;p<h-1;p++)for(let x=1;x<c-1;x++)g[m(x,d,p)]=s(r+(x-.5)*i,l+(d-.5)*i,a+(p-.5)*i,Jo(x+Math.round(r),d,p+Math.round(a)));for(let d=1;d<f-1;d++)for(let p=1;p<h-1;p++)for(let x=1;x<c-1;x++){const M=m(x,d,p);if(g[M]===0)continue;let y=0;for(let S=0;S<sa.length;S++)g[M+v[S]]===0&&(y|=1<<S);y&&n.addBox(r+(x-1)*i,l+(d-1)*i,a+(p-1)*i,i,i,i,g[M],o,y)}}function a2(n){const t=[6833734,8279638,9658457],e=[13198998,14317734,15175605,15903172,16237010,16572637];for(const[i,s,o]of _c){const r=i+.5,l=o+.5,a=i===Ct.promenadeX?.61:1,c=Jo(i,s,o)-.5,f=[r-c*.72,s-2.15,l+.32],h=[[r,2,l],[r+c*.56,2.9,l-.14],f,[r+c*.9,s+.15,l-.38]];for(let g=1;g<h.length;g++)Wn(n,h[g-1],h[g],.5-g*.077,t[g-1]);const u=[[0,.2,0,2.55,1.53,2.36],[-2.12,.32+c,.94,1.67,1.33,1.58],[2.24,.88,-.12+c,1.5,1.36,1.82],[.1,1.28,-2.03,1.59,1.29,1.48],[.54,2.02,1.02,1.64,1.14,1.62],[-1.12,-.38,-1.37,1.36,1.22,1.3],[1.28,-.38,1.84,1.37,1.06,1.05]];for(const[g,m,v]of u.slice(1)){const d=[r+g*.55,s-.95+m*.29,l+v*.61];Wn(n,f,d,.24,t[1]),Wn(n,d,[r+g*a,s+m,l+v],.22,t[2]),Wn(n,d,[r+g*.62,s+m+.39,l+v*1.13],.19,t[1])}po(n,[r-4.1*a,s-2,l-3.75],[8.05*a,5.4,7.5],.27,(g,m,v,d)=>{const p=(g-r)/a,x=m-s,M=v-l,S=.94+.08*Math.sin(p*4+M*2)*Math.sin(x*4.3-M*2.2)+.16*(d-.5);return u.some(([w,A,b,E,C,L])=>On(p-w,x-A,M-b,E,C,L)<=S)?e[Math.min(5,Math.max(0,Math.floor(2.05+x*.8+(d-.5)*2.65)))]:0})}}function l2(n){const t=je.hachiko.x+.5,e=je.hachiko.z+.5,i=[6969674,8546899,9861210,11309159,6586487];n.addBox(t-3.5,3,e-2.3,6.4,.19,4.6,5065815),n.addBox(t-3.26,3.19,e-2.12,5.93,.53,4.24,7104627),n.addBox(t-3.4,3.72,e-2.24,6.24,.25,4.48,9340297),n.addBox(t+2.685,3.33,e-.71,.085,.32,1.42,11832151);for(let r=0;r<6;r++)n.addBox(t+2.77,3.42+r%2*.055,e-.48+r*.18,.015,.085,.08,6707015);const s=3.93,o=[[-1.7,1,.32],[-2.16,1.45,.75],[-2.42,2.06,.83],[-2.21,2.51,.79],[-1.81,2.57,.69],[-1.55,2.31,.57]];po(n,[t-3.12,s,e-1.64],[6.9,6.37,3.3],.18,(r,l,a,c)=>{const f=r-t,h=l-s,u=a-e,g=On(f+.94,h-1.17,u,1.48,1.47,1.25),m=On(f-.56,h-2.12,u,1.15,1.88,.98),v=On(f-1.05,h-3.13,u,.79,1.48,.89),d=On(f-1.34,h-4.37,u,1.14,1.04,1.04),p=On(f-2.3,h-4.04,u,.88,.44,.67),x=On(f-1.2,h-1,Math.abs(u)-.57,.39,1.16,.32),M=On(f-1.49,h-.13,Math.abs(u)-.57,.58,.29,.36),y=(h-4.9)/1.12,S=y>0&&y<1&&Math.abs(f-1.08+y*.25)<.43*(1-y)+.055&&Math.abs(Math.abs(u)-.68-y*.13)<.4*(1-y)+.055,T=o.some(([w,A,b])=>On(f-w,h-A,u-b,.49,.49,.47)<1);return Math.min(g,m,v,d,p,x,M)>1&&!S&&!T?0:v<1&&h>3.24+.15*f&&h<3.52+.15*f?5326911:S&&Math.abs(u)>.69&&f>1-y*.24?6967366:p<1&&f>2.93&&h>3.97?4340026:h>4.4&&h<4.62&&f>1.82&&f<2.17&&Math.abs(u)>.71?4142389:c<.16&&h<2?i[4]:i[Math.min(3,Math.floor(c*2+(h>3.6?1.5:.7)))]}),ve(n,[t+1.82,s+3.6,e],.24,12951660)}function c2(n){const t=lt.min-1.5,e=lt.max+2.5,i=lt.signalY;for(const{axis:s,direction:o,stop:r,centers:l}of Ko){const a=r+.5,c=(u,g,m=0)=>s==="x"?[a+m,g,u]:[u,g,a+m];for(const u of[t,e]){const[g,,m]=c(u,0);ze(n,g,2,m,.65,.43,8091777),ze(n,g,2.43,m,.22,i-1.11,mn)}const[f,,h]=c(t,0);n.addBox(f-(s==="x"?.11:0),i+1.12,h-(s==="z"?.11:0),s==="x"?.22:e-t,.25,s==="x"?e-t:.22,mn);for(const u of l){const[g,,m]=c(u,0),v=(d,p,x,M,y,S)=>{const[T,w,A]=c(u,M,y);n.addBox(T-(s==="x"?x:d)/2,w,A-(s==="x"?d:x)/2,s==="x"?x:d,p,s==="x"?d:x,S)};n.addBox(g-.075,i+.72,m-.075,.15,.45,.15,mn),v(.49,.67,.36,i+.17,0,4278609),v(.43,.61,.1,i+.2,-o*.22,2567992);for(const d of[.4,.6,.8])v(.44,.062,.15,i+d,-o*.33,3226179)}}for(const s of pe)for(const o of pe){const r=s<0?lt.nearCrosswalk-3.3:lt.farCrosswalk+1.55,l=o<0?lt.nearCrosswalk-3.3:lt.farCrosswalk+1.55;ro(n,s<0?r-1.68:r+1.9,2,l+.7,2.75,!0,tn),ro(n,r+.7,2,o<0?l-1.68:l+1.9,2.75,!1,tn);const a=r+(s<0?-2.7:2.7),c=l+(o<0?-1.5:1.5);for(const f of[0,9.5]){const h=c+o*f;ze(n,a,2,h,.36,.64,6447737),ze(n,a,2.64,h,.23,6.8,5592682),n.addBox(a-.61,9.02,h-.08,1.22,.13,.16,mn);for(const u of[-.42,.42])ve(n,[a+u,9.21,h],.17,11513791)}for(const f of[-.42,.42]){const h=u=>[a+f,9.21-2.52*u*(1-u),c+o*9.5*u];for(let u=0;u<28;u++)Wn(n,h(u/28),h((u+1)/28),.062,4540254)}}}function h2(n){for(let t=0;t<3;t++){const e=ae.minX+1+t*8;for(const s of pe){const o=ae.z+(s===1?-1:3),r=f=>6.46-.26*f;for(let f=0;f<30;f++)for(let h=0;h<7;h++){const u=h*.2;n.addBox(e+f*.2,r(u),o+s*u-(s<0?.2:0),.199,f%2===0?.18:.11,.2,f%2===0?6840697:5591402)}const l=o+s*1.37;n.addBox(e-.06,6.09,l-.055,6.12,.12,.13,8550793);const a=o+s*.27;n.addBox(e+1.85,4.93,a-.04,2.3,.09,.08,6441037);const c=[9455704,5400462,8868172];for(let f=0;f<3;f++){for(let h=0;h<4;h++){const u=.055*((h+f)%3);n.addBox(e+1.99+f*.69+h*.156,4.06+u,a+s*u,.154,.9-u,.08,c[(t+f)%c.length])}ve(n,[e+2.31+f*.69,4.61,a+s*.105],.13,14862509)}}const i=s=>[e+3.45,9.1-3.46*s*(1-s),ae.z-1.05+s*4.22];for(let s=0;s<20;s++)Wn(n,i(s/20),i((s+1)/20),.067,mn);for(const s of[.18,.4,.63,.84]){const[o,r,l]=i(s);n.addBox(o-.05,r-.24,l-.05,.1,.25,.1,mn),ze(n,o,r-.33,l,.25,.12,6308414),ze(n,o,r-.92,l,.25,.12,6308414);for(let a=0;a<5;a++){const c=.31+Math.sin(Math.PI*(a+.5)/5)*.24;n.addBox(o-c/2,r-.81+a*.1,l-c*.39,c,.1,c*.78,a%2===0?16741710:16750176,"emissive")}}}for(const[t,e,i]of vc){const s=e+(i>0?1:0),o=(l,a,c,f,h,u,g,m="opaque")=>{n.addBox(t+l,a,s+(i>0?c:-c-u),f,h,u,g,m)};n.addBox(t+.09,2,e+.18,1.82,2.28,.64,6531001),o(.09,2.12,-.25,1.82,2.1,.23,12176085),o(.2,2.62,-.02,1.06,1.31,.04,3755881);const r=[16219256,15911786,6543285,10014697,15314137,15460823];for(let l=0;l<3;l++)for(let a=0;a<6;a++){const c=.245+a*.163,f=2.78+l*.395;o(c,f,.03,.1,.21,.08,r[(a+l*2)%r.length],"emissive"),o(c+.012,f+.18,.033,.075,.035,.075,tn),o(c,f-.055,.03,.161,.04,.09,12702943)}o(.21,2.64,.125,1.035,1.28,.018,10476791,"glass"),o(1.43,3.44,0,.34,.22,.061,9434339,"emissive");for(let l=0;l<3;l++)o(1.43+l*.1,3.3,.01,.065,.06,.06,16570505,"emissive");o(.35,2.29,.01,.8,.23,.08,mn),o(.2,4,0,1.6,.19,.07,8644335,"emissive")}}function f2(n,t,e){for(const[i,s,o,r,l,,,a]of ha){const c=+(o>=7&&r>=7),f=l+3,h=i+c+1,u=s+r-1-c;if(ro(n,i+c+.22,f,u+.55,o-2*c-.48,!0,10398138,.72),a==="hvac"){for(const g of[s+c+1,s+c+3])if(Ye(t,h,f,g)===_.TrackRail){e.add(Se(h,f,g)),e.add(Se(h+1,f,g)),n.addBox(h+.1,f,g+.05,1.8,.91,.9,11513782),n.addBox(h+.15,f+.06,g+.93,1.7,.76,.06,5068390);for(const m of[h+.6,h+1.4])for(let v=-3;v<=3;v++)for(let d=-3;d<=3;d++){const p=v*v+d*d;p>12||p<7&&(v+d)%3!==0||n.addBox(m+v*.108-.05,f+.46+d*.108,g+.99,.105,.091,.048,p>=7?9148321:6647937)}}}}}function u2(n){const{bridge:t}=Ct,e=[16737439,16759410,16771975,7072699,6478335,10782718],i=t.archStartX+.5,s=Rt-.22,o=s-i,r=l=>{const a=(l-i)/o;return Rn(l,t.minZ)+1.52+10.85*4*a*(1-a)};for(const[l,a]of[t.minZ+1.5,t.maxZ-.5].entries()){const c=l===0?t.minZ+.35:t.maxZ+.65;for(const[u,g]of[[t.secondRiseX,Ct.maxX+3],[Ct.maxX+3,Ct.maxX+6],[Ct.maxX+6,Rt]])ro(n,u+.02,Rn(u,t.minZ)+1,c,g-u-.04,!0,tn,.9);const f=Math.ceil(o/.22),h=o/f;for(let u=0;u<f;u++){const g=i+u*h,m=r(g),v=r(g+h),d=Math.min(m,v)-.22;n.addBox(g,d,a-.29,h,Math.abs(v-m)+.44,.58,tn),n.addBox(g+.01,d+Math.abs(v-m)+.45,a-.16,h-.02,.1,.32,e[Math.min(e.length-1,Math.floor(u*e.length/f))],"emissive")}for(let u=1;u<13;u++){const g=i+u*o/13,m=Rn(g,t.minZ)+1;n.addBox(g-.05,m+.11,a-.05,.1,r(g)-m-.24,.1,13029599),n.addBox(g-.18,m,a-.2,.36,.13,.4,mn),n.addBox(g-.13,m+.38,c-.12,.26,.11,.1,e[u%e.length],"emissive")}for(const u of[i,s-.2])n.addBox(u-.49,Rn(u,t.minZ)+1,a-.48,.7,.3,.96,mn)}}function Yo(n,t,e,i,s,o,r,l){const a=s+2.5,c=o+2.5;for(let x=r;x<=r+l+2;x++)for(let M=i-o-2;M<=i+o+2;M++)for(let y=e-s-2;y<=e+s+2;y++)t(y,x,M,_.RoofTile),x<=r+l-1&&Math.abs(y-e)===s&&Math.abs(M-i)<=o&&t(y,x,M,_.Wood),Math.abs(M-i)<=1&&t(y,x,M,_.NeonGold);const f=e+.5,h=i+.5,u=Math.ceil(c/.23),g=c/u,m=9,v=.22,d=[3553094,4079697,4737888,5132387];for(const x of pe)for(let M=0;M<u;M++){const y=(M+.5)/u,S=h+x*(c-(M+.5)*g)-g/2,T=r+l*y**1.8,w=r+l*((M+1)/u)**1.8,A=a-.83*y,b=A-m*v,E=w-T+.21,C=d[(M+Math.abs(x))%d.length];n.addBox(f-b,T-.12,S,b*2,E,g,C);for(const L of pe)for(let D=0;D<m;D++){const N=b+(D+.5)*v,B=(.76+.24*(1-y))*(N/A)**7*(1-y)**2.4,O=f+L*N-v/2,V=d[Math.min(3,Math.floor(Jo(D,M,L)*4))];n.addBox(O,T+B-.12,S,v,E+.06,g,V),M<2&&n.addBox(O+.03,T+B+.13,S+.02,v-.06,.09,g-.04,6580347)}if(M===0)for(let L=f-b+.14;L<f+b-.14;L+=.43)n.addBox(L,T-.26,S,.18,.23,g+.18,9591875)}const p=a-1.3;n.addBox(f-p,r+l+.12,h-.23,p*2,.25,.46,3487304);for(const x of pe)for(let M=0;M<6;M++)ve(n,[f+x*(p-.62+M*.18),r+l+.31+M**2*.022,h],.25,7565440)}function d2(n,t){const{axisX:e,gateZ:i,gateEaveY:s,pagodaZ:o,tiers:r,finialTop:l}=Ie;Yo(n,t,e,i,11,3,s,4);for(const h of r)Yo(n,t,e,o,h.radius,h.radius,h.eave,h.rise);const a=e+.5,c=i+.5;for(let h=5;h<=10;h++)for(let u=-2;u<=2;u++)for(let g=-1;g<=1;g++)t(e+u,h,i+g,_.LanternRed);t(e,11,i,_.NeonGold),po(n,[a-2.55,4.85,c-1.72],[5.1,6.25,3.44],.23,(h,u,g,m)=>{const v=h-a,d=u-8,p=g-c;return On(v,d,p,2.48,3.07,1.66)>1?0:Math.abs(d)>2.6?5644335:Math.abs(v)<.92&&Math.abs(p)>1.16&&(Math.abs(d-.62)<.15||Math.abs(d+.45)<.16||Math.abs(v+.24)<.12)?3479589:Math.floor((u-4.85)/.23)%3===0?12794678:m<.45?15484214:16732480},"emissive");for(const h of[4.95,10.91])n.addBox(a-1.18,h,c-.83,2.36,.18,1.66,hs);n.addBox(a-.13,11,c-.13,.26,1.16,.26,6177084);for(let h=45;h<=l;h++)t(e,h,o,_.NeonGold);const f=o+.5;n.addBox(a-.12,44.95,f-.12,.24,l-44.28,.24,hs);for(let h=0;h<9;h++)ze(n,a,45.28+h*.45,f,1.42-h*.105,.16,hs);ve(n,[a,l+.62,f],.46,16767354,"emissive")}function p2(n,t){const{x:e,z:i,stallX:s,stallZ:o}=Le;Yo(n,t,e,i,4,4,13,3);for(let l=7;l<=9;l++)for(let a=-2;a<=2;a++)for(let c=-1;c<=2;c++)t(e+a,l,i+c,_.Wood,_.PlasterWhite);po(n,[e-2.02,7,i-1],[5.04,3.78,3.8],.23,(l,a,c,f)=>{const h=Math.hypot((l-e-.5)/2.16,(a-8.9)/1.62),u=Math.abs(c-i-.75);return h>1+.07*(1-u/1.75)||u>1.75?0:u>1.52&&h<.9?h<.68?16178361:13477503:f>.79?12027225:7947059});for(const l of[-1.35,1.35])n.addBox(e+l+.25,7,i-.86,.47,.89,2.7,5453115);for(const l of pe)for(const a of pe){const c=[e+.5,14.7,i+.5],f=h=>[c[0]+l*15*h,14.7-6.2*h-2.1*h*(1-h),c[2]+a*9*h];for(let h=0;h<16;h++)Wn(n,f(h/16),f((h+1)/16),.22,5650754);for(let h=2;h<=14;h+=2){t(e+l*h,14-Math.round(h*.42),i+a*Math.round(h*9/15),_.LanternRed);const[u,g,m]=f(h/15),v=h%4===0?16746337:16765842;ve(n,[u,g-.17,m],.22,7616834),n.addBox(u-.28,g-.63,m-.26,.56,.45,.52,v,"emissive"),ve(n,[u,g-.65,m],.24,10111565)}}const r=[12729171,3767961,4422497,13009982];for(const[l,a]of s.entries())for(const[c,f]of o.entries()){for(let h=0;h<5;h++)for(let u=0;u<6;u++)t(a+u,6,f+h,_.PlasterWhite,_.NeonCyan,_.NeonPink,_.NeonGold,_.NeonEmerald);for(let h=0;h<24;h++){const u=a+(l===0?5.65:.35),g=h%8<4?r[c]:15981512;n.addBox(a-.2,6.08,f-.11+h*.22,6.4,.2,.219,g),n.addBox(u-.12,5.8-(h%4===2?.08:0),f-.11+h*.22,.25,.38,.219,g)}}}function m2(n,t){const{entrance:e,pool:i}=Pe;Yo(n,t,e.x,e.z,4,1,e.eave,2);const s=e.x+.5,o=e.z+2.95;for(let r=-3;r<=3;r++)for(let l=6;l<=7;l++)t(e.x+r,l,e.z+2,_.BannerCrimson);n.addBox(s-3.5,7.9,o-.22,7,.16,.27,6439482);for(let r=-15;r<=15;r++){const l=.12*Math.sin(r*.8);n.addBox(s+r*.22-.1,6.06+l,o+l-.15,.209,1.86-l,.19,r%5===0?9975372:6695495)}for(const r of[-.38,0,.38])for(let l=0;l<5;l++)ve(n,[s+r+.1*Math.sin(l*1.5),6.7+l*.18,o+.21],.19,16243880);for(let r=0;r<=8;r++){const l=Math.PI*r/8;ve(n,[s+.75*Math.cos(l),6.6-.27*Math.sin(l),o+.2],.19,16243880)}for(const[r,l,a]of xu){const c=i.x+r,f=i.z+l;for(let h=-1;h<=1;h++)t(c+h,2,f,_.DarkSteel,_.Grass);t(c,3,f,_.Grass),po(n,[c+.5-a,1.76,f+.5-a],[2*a,a*1.5,2*a],.22,(h,u,g,m)=>On(h-c-.5,u-1.88,g-f-.5,a,a*.91,a*.84)>.91+m*.14?0:u>2.52&&m>.25?m<.7?6457432:9149534:5725540)}for(const[r,l,a]of Mu){const c=(r%3-1)*.42;for(let f=2;f<=a+1;f++)t(r,f,l,_.BambooGreen);for(let f=0;f<a;f++){const h=r+.5+f/a*c,u=.29-.011*f;if(ze(n,h,2+f,l+.5,u,1,f%2===0?5867603:7511122),ze(n,h,2.88+f,l+.5,u+.08,.12,10138982),!(f<a-3||f%2===0))for(const g of pe){const m=[h+g*.82,f+3.44,l+.77];Wn(n,[h,f+2.92,l+.5],m,.18,4946768),n.addBox(m[0]-.28,m[1],m[2]-.1,.55,.14,.32,6788688)}}}}function g2(n,t){const{x:e,z:i,tiers:s}=ye;for(const o of s){Yo(n,t,e,i,o.radius,o.radius,o.eave,o.rise);const r=o.eave+o.rise+.38;for(const l of pe){const a=e+.5+l*(o.radius+.18);for(let c=0;c<9;c++){const f=c/8,h=a+l*(1.01*f-.38*f**3),u=r+1.33*f;if(ve(n,[h,u,i+.5],.4-f*.16,hs),c>5)for(const g of pe)ve(n,[h,u+.12,i+.5+g*(c-5)*.11],.22,hs)}ve(n,[a-l*.18,r+.22,i+.5],.46,15313478),ve(n,[a-l*.3,r+.28,i+.76],.13,5912108)}}}function _2(n,t){const{minX:e,maxX:i,minZ:s,maxZ:o}=Ct.taikobashi;for(const r of[s,o]){const l=r+.5;for(let a=e;a<=i;a++){const c=Math.round(pl(a));t(a,c+1,r,_.ToriiVermilion),t(a,c+2,r,_.ToriiVermilion),((a-e)%3===0||a===i)&&(ze(n,a+.5,c+.96,l,.44,1.3,Oo),ve(n,[a+.5,c+2.31,l],.42,5387585));for(let f=0;f<4;f++){const h=a+f*.25,u=pl(h)-.14;n.addBox(h,u-.27,l-.29,.247,.7,.58,8666425),n.addBox(h,u+1.52,l-.13,.247,.19,.26,Oo),n.addBox(h,u+2.02,l-.19,.247,.2,.38,14838352)}}}for(const[r,l]of Ct.streamerPosts.entries()){const a=Ct.bankX-.5;for(let f=2;f<=11;f++)t(Ct.bankX-1,f,l,_.Wood);ze(n,a,2,l+.5,.33,10,7754305),ve(n,[a,12.03,l+.5],.4,hs);const c=[12929881,4623286,7824807,4365432];for(let f=0;f<3;f++){const h=10.7-f*1.42,u=5.4-f*.8,g=a+.61,m=c[(r+f)%c.length];Wn(n,[a,h,l+.5],[g,h,l+.5],.18,14138513),po(n,[g,h-.65,l-.12],[u,1.3,1.48],.21,(v,d,p,x)=>{const M=(v-g)/u,y=d-h-.19*Math.sin(M*9),S=p-l-.5-.32*Math.sin(M*6),T=.48*(1-M)+.07,w=(y/T)**2+(S/(T*.84))**2<1,A=M>.75&&Math.abs(S)<.12&&Math.abs(y)>(M-.75)*.76&&Math.abs(y)<.13+M*.34;return!w&&!A?0:M<.11||M<.3&&Math.abs(y-.04)<.19&&Math.abs(S)>.2?M>.16&&M<.23&&Math.abs(y)<.13?3287098:tn:x>.85&&Math.abs(y)<.23?15780995:m})}}}function v2(n){const t=new Set,e=(o,r,l,...a)=>{a.includes(Ye(n,o,r,l))&&t.add(Se(o,r,l))};for(let o=10;o<=Yt.top;o++)for(let r=-11;r<=11;r++)for(let l=-11;l<=11;l++)o===10&&(Math.abs(r)!==11||Math.abs(l)<10)||e(Yt.x+l,o,Yt.z+r,_.TowerRed,_.TowerWhite,_.WarmWindow,_.CoolWindow,_.DarkSteel);for(const o of Ut.gates)for(let r=Ut.x-6;r<=Ut.x+6;r++)for(let l=2;l<=11;l++)e(r,l,o,_.ToriiVermilion,_.DarkSteel,_.RoofTile,_.NeonGold);for(let o=11;o<=18;o++)for(let r=Ut.frontZ-2;r<=Ut.z+7;r++)for(let l=Ut.x-9;l<=Ut.x+9;l++)e(l,o,r,_.RoofTile,_.Wood,_.NeonGold);for(let o=Ut.x-3;o<=Ut.x+3;o++)e(o,9,Ut.frontZ-1,_.TrackRail);for(const o of pe)for(const r of Ut.lanterns){const l=Ut.x+o*8;e(l,2,r,_.Concrete),e(l,3,r,_.DarkSteel),e(l,4,r,_.WarmWindow),e(l,5,r,_.RoofTile)}for(const[o,r,l]of _c){for(let a=r-2;a<=r+3;a++)for(let c=-4;c<=4;c++)for(let f=-4;f<=4;f++)e(o+f,a,l+c,_.SakuraLeaves,_.SakuraLight);for(let a=2;a<=r;a++)e(o,a,l,_.Wood);for(const[a,c,f]of[[-1,-2,0],[-2,-1,1],[1,-1,0],[2,0,0],[0,-1,-1]])e(o+a,r+c,l+f,_.Wood)}const i=je.hachiko;for(let o=i.x-3;o<=i.x+4;o++)for(let r=i.z-2;r<=i.z+2;r++)for(let l=3;l<=9;l++)e(o,l,r,_.DarkSteel,_.TrackRail,_.Wood,_.ToriiVermilion,_.TowerWhite);for(const{axis:o,stop:r,centers:l}of Ko){const a=(c,f,h)=>{o==="x"?e(r,f,c,h):e(c,f,r,h)};for(let c=lt.min-2;c<=lt.max+2;c++)a(c,lt.signalY+1,_.DarkSteel);for(const c of[lt.min-2,lt.max+2]){a(c,2,_.Concrete);for(let f=3;f<=lt.signalY;f++)a(c,f,_.DarkSteel)}for(const c of l)a(Math.floor(c),lt.signalY,_.DarkSteel)}for(let o=0;o<3;o++){const r=ae.minX+1+o*8;for(const l of[ae.z-1,ae.z+2])for(let a=0;a<6;a++)e(r+a,6,l,_.RoofTile);for(let l=-2;l<=3;l++)for(let a=7;a<=10;a++)e(r+3,a,ae.z+l,_.DarkSteel,_.LanternRed)}for(const[o,r,l]of vc)for(let a=0;a<=1;a++){for(let c=2;c<=4;c++)e(o+a,c,r,_.DarkSteel);e(o+a,3,r+l,a===0?_.CoolWindow:_.NeonGold),e(o+a,4,r+l,_.NeonCyan)}const s=Ct.bridge;for(let o=s.secondRiseX;o<Rt;o++){for(const r of[s.minZ,s.maxZ])e(o,Rn(o,r)+1,r,_.DarkSteel,_.NeonCyan);if(!(o<s.archStartX))for(const r of[s.minZ+1,s.maxZ-1])for(let l=Rn(o,r)+1;l<=s.deckY+13;l++)e(o,l,r,_.TowerWhite,_.TrackRail,_.NeonCyan,_.NeonGold)}return t}function x2(n){const t=new s2,e=v2(n);o2(t),r2(t),a2(t),l2(t),c2(t),h2(t),f2(t,n,e),u2(t);const i=(m,v,d,...p)=>{p.includes(Ye(n,m,v,d))&&e.add(Se(m,v,d))};d2(t,i),p2(t,i),m2(t,i),g2(t,i),_2(t,i);const s=new Hn;s.name="Micro City";const o={opaque:new Bi({vertexColors:!0,roughness:.85,metalness:.06}),glass:new Bi({vertexColors:!0,transparent:!0,opacity:.47,roughness:.18,metalness:.36,depthWrite:!1,side:Bn,forceSinglePass:!0}),emissive:new xn({vertexColors:!0})},r=new sd({depthPacking:zu}),l=Math.ceil(Ho/ol),a=new Uint8Array(ol*l),c=new Ic(a,ol,l,ua,Vn);c.needsUpdate=!0;const f={value:0};for(const m of[...Object.values(o),r])m.onBeforeCompile=v=>{v.uniforms.microEdits={value:c},v.uniforms.microEditCount=f,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMicroPosition;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMicroPosition = position - normal * 0.0001;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",["#include <common>","varying vec3 vMicroPosition;","uniform highp sampler2D microEdits;","uniform int microEditCount;"].join(`
`)).replace("#include <clipping_planes_fragment>",["#include <clipping_planes_fragment>","  if (microEditCount > 0) {","    ivec3 cell = ivec3(floor(vMicroPosition));",`    if (all(greaterThanEqual(cell, ivec3(0))) && all(lessThan(cell, ivec3(${Rt}, ${Ee}, ${zt})))) {`,`      int idx = cell.x + ${Rt} * (cell.z + ${zt} * cell.y);`,"      ivec2 uv = ivec2(idx & 2047, idx >> 11);","      if (texelFetch(microEdits, uv, 0).r > 0.5) discard;","    }","  }"].join(`
`))};const h=i2.map(m=>{const v=new Ne(t.geometry(m),o[m]);return v.name=m,v.castShadow=m==="opaque",v.receiveShadow=m!=="emissive",v.castShadow&&(v.customDepthMaterial=r),s.add(v),v}),{covered:u}=t,g=(m,v)=>{if(!u.has(m))return!1;const d=n[m]===v?0:255;return a[m]===d?!1:(a[m]=d,f.value+=d===0?-1:1,!0)};return{root:s,glass:o.glass,emissive:o.emissive,isHiddenByMicro(m,v,d,p){const x=Se(m,v,d);return e.has(x)&&n[x]===p&&fs(m,v,d)},syncEdits(m){let v=!1;for(const d of u)g(d,m[d])&&(v=!0);v&&(c.needsUpdate=!0)},updateEdit(m,v){return g(m,v)?(c.needsUpdate=!0,!0):!1},dispose(){s.removeFromParent();for(const m of h)m.geometry.dispose();s.clear();for(const m of Object.values(o))m.dispose();r.dispose(),c.dispose()}}}const M2={uniforms:{tDiffuse:{value:null},uResolution:{value:new yt(1280,720)},uFocusY:{value:.5},uFocusBand:{value:.14},uBlurFalloff:{value:.28},uBlurStrength:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uFocusY;
    uniform float uFocusBand;
    uniform float uBlurFalloff;
    uniform float uBlurStrength;
    varying vec2 vUv;

    void main() {
      if (uBlurStrength <= 0.001) {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
      }
      float dist = abs(vUv.y - uFocusY);
      float blur = smoothstep(uFocusBand, uFocusBand + uBlurFalloff, dist) * uBlurStrength;
      if (blur <= 0.01) {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
      }
      vec2 stepX = vec2(blur * 2.1 / max(1.0, uResolution.x), 0.0);
      vec4 center = texture2D(tDiffuse, vUv) * 0.227027
        + (texture2D(tDiffuse, vUv + stepX * 1.3846) + texture2D(tDiffuse, vUv - stepX * 1.3846)) * 0.316216
        + (texture2D(tDiffuse, vUv + stepX * 3.2308) + texture2D(tDiffuse, vUv - stepX * 3.2308)) * 0.070270;
      gl_FragColor = center;
    }
  `},y2={uniforms:{tDiffuse:{value:null},uResolution:{value:new yt(1280,720)},uFocusY:{value:.5},uFocusBand:{value:.14},uBlurFalloff:{value:.28},uBlurStrength:{value:1},uVignette:{value:.28},uChroma:{value:.0011},uGrain:{value:.018},uSaturation:{value:1.12},uContrast:{value:1.05},uGradeTint:{value:new At(16774399)},uShadowTint:{value:new At(724512)},uSunScreenPos:{value:new yt(.5,.5)},uShaftStrength:{value:0},uShaftColor:{value:new At(16757621)},uTime:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uFocusY;
    uniform float uFocusBand;
    uniform float uBlurFalloff;
    uniform float uBlurStrength;
    uniform float uVignette;
    uniform float uChroma;
    uniform float uGrain;
    uniform float uSaturation;
    uniform float uContrast;
    uniform vec3 uGradeTint;
    uniform vec3 uShadowTint;
    uniform vec2 uSunScreenPos;
    uniform float uShaftStrength;
    uniform vec3 uShaftColor;
    uniform float uTime;
    varying vec2 vUv;

    float filmHash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime * 19.3) * 43758.5453);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float r2 = dot(centered, centered);
      vec2 ca = centered * (r2 * uChroma * 4.0);

      vec4 color = texture2D(tDiffuse, vUv);
      if (uBlurStrength > 0.001) {
        float dist = abs(vUv.y - uFocusY);
        float blur = smoothstep(uFocusBand, uFocusBand + uBlurFalloff, dist) * uBlurStrength;
        if (blur > 0.01) {
          vec2 stepY = vec2(0.0, blur * 2.1 / max(1.0, uResolution.y));
          color = texture2D(tDiffuse, vUv) * 0.227027
            + (texture2D(tDiffuse, vUv + stepY * 1.3846) + texture2D(tDiffuse, vUv - stepY * 1.3846)) * 0.316216
            + (texture2D(tDiffuse, vUv + stepY * 3.2308) + texture2D(tDiffuse, vUv - stepY * 3.2308)) * 0.070270;
        }
      }

      if (uChroma > 0.00001) {
        float rChan = texture2D(tDiffuse, clamp(vUv + ca, 0.001, 0.999)).r;
        float bChan = texture2D(tDiffuse, clamp(vUv - ca, 0.001, 0.999)).b;
        color.r = mix(color.r, rChan, 0.48);
        color.b = mix(color.b, bChan, 0.48);
      }

      // Split-tone grade + contrast + vibrance
      vec3 rgb = color.rgb;
      float luma = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
      rgb = mix(vec3(luma), rgb, uSaturation);
      rgb = (rgb - 0.5) * uContrast + 0.5;
      rgb = mix(rgb + uShadowTint * 0.08, rgb * uGradeTint, smoothstep(0.18, 0.85, luma));

      if (uShaftStrength > 0.001) {
        vec2 ray = uSunScreenPos - vUv;
        vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
        float spread = 1.0 - smoothstep(0.10, 0.66, length(ray * aspect));
        if (spread > 0.0) {
          float light = 0.0;
          for (int i = 1; i <= 8; i++) {
            float t = float(i) / 8.0;
            vec2 sampleUv = vUv + ray * (t * 0.92);
            vec2 edge = smoothstep(vec2(0.0), vec2(0.04), min(sampleUv, 1.0 - sampleUv));
            vec3 sampleColor = texture2D(tDiffuse, clamp(sampleUv, 0.001, 0.999)).rgb;
            float brightness = dot(sampleColor, vec3(0.2126, 0.7152, 0.0722));
            light += smoothstep(0.23, 0.76, brightness) * edge.x * edge.y;
          }
          float halo = exp(-12.0 * dot(ray * aspect, ray * aspect)) * smoothstep(0.12, 0.45, luma);
          rgb += uShaftColor * (light * 0.125 + halo * 0.17) * spread * uShaftStrength;
        }
      }

      // Optical vignette + subtle grain
      float vig = 1.0 - smoothstep(0.26, 0.82, r2 * 1.55) * uVignette;
      rgb *= vig;
      if (uGrain > 0.0005) {
        rgb += (filmHash(vUv * uResolution) - 0.5) * uGrain;
      }

      gl_FragColor = vec4(clamp(rgb, 0.0, 1.0), color.a);
    }
  `};function S2(){const n=new oc(M2),t=new oc(y2),e=new At,i=new At,s=new At;return{tiltShiftH:n,tiltShiftVGrade:t,setSize(o,r){n.uniforms.uResolution.value.set(o,r),t.uniforms.uResolution.value.set(o,r)},update(o){o.focusY!==void 0&&(n.uniforms.uFocusY.value=o.focusY,t.uniforms.uFocusY.value=o.focusY),o.blurStrength!==void 0&&(n.uniforms.uBlurStrength.value=o.blurStrength,t.uniforms.uBlurStrength.value=o.blurStrength),o.vignette!==void 0&&(t.uniforms.uVignette.value=o.vignette),o.chroma!==void 0&&(t.uniforms.uChroma.value=o.chroma),o.grain!==void 0&&(t.uniforms.uGrain.value=o.grain),o.saturation!==void 0&&(t.uniforms.uSaturation.value=o.saturation),o.contrast!==void 0&&(t.uniforms.uContrast.value=o.contrast),o.gradeTint!==void 0&&t.uniforms.uGradeTint.value.lerp(e.setHex(o.gradeTint),.14),o.shadowTint!==void 0&&t.uniforms.uShadowTint.value.lerp(i.setHex(o.shadowTint),.14),o.sunScreenPos&&t.uniforms.uSunScreenPos.value.copy(o.sunScreenPos),o.shaftStrength!==void 0&&(t.uniforms.uShaftStrength.value=o.shaftStrength),o.shaftColor!==void 0&&t.uniforms.uShaftColor.value.lerp(s.setHex(o.shaftColor),.14),o.time!==void 0&&(t.uniforms.uTime.value=o.time)}}}const nn=[{normal:[1,0,0],origin:[1,0,1],u:[0,0,-1],v:[0,1,0],shade:.77,texture:"side"},{normal:[-1,0,0],origin:[0,0,0],u:[0,0,1],v:[0,1,0],shade:.88,texture:"side"},{normal:[0,1,0],origin:[0,1,1],u:[1,0,0],v:[0,0,-1],shade:1,texture:"top"},{normal:[0,-1,0],origin:[0,0,0],u:[1,0,0],v:[0,0,1],shade:.56,texture:"bottom"},{normal:[0,0,1],origin:[0,0,1],u:[1,0,0],v:[0,1,0],shade:.92,texture:"side"},{normal:[0,0,-1],origin:[1,0,0],u:[-1,0,0],v:[0,1,0],shade:.69,texture:"side"}],Jf=[[0,0],[1,0],[1,1],[0,1]],b2=[1,.86,.72,.54],T2=[0,0,0,1,1,1],[ni,Si,yi,,ii,bi]=nn,ei=32767,Xr=1,Zr=2;function E2(){const{map:n,normalMap:t,roughnessMap:e}=ma();return{opaque:new Bi({map:n,normalMap:t,normalScale:new yt(1.18,1.18),roughnessMap:e,vertexColors:!0,roughness:1,metalness:.14}),transparent:new Bi({map:n,normalMap:t,normalScale:new yt(.45,.45),roughnessMap:e,vertexColors:!0,transparent:!0,opacity:.76,roughness:1,metalness:.35,depthWrite:!1,side:Bn,forceSinglePass:!0}),emissive:new xn({map:n,vertexColors:!0})}}function rl(){return{positions:[],normals:[],uvs:[],colors:[],indices:[]}}function Oi(n){switch(n){case _.Asphalt:case _.CrosswalkWhite:return .86;case _.Water:case _.OnsenTeal:return .82;case _.Air:case _.LanternRed:case _.TrackRail:return 0;default:return 1}}function al(n,t,e,i){const s=n(t,e,i);return!_e[s].transparent&&Oi(s)>0?1:0}function w2(n,t,e,i,s,o,r,l){const a=r*s[0],c=r*s[1],f=r*s[2],h=l*o[0],u=l*o[1],g=l*o[2],m=al(n,t+a,e+c,i+f),v=al(n,t+h,e+u,i+g);return m&&v?3:m+v+al(n,t+a+h,e+c+u,i+f+g)}function He(n,t,e,i,s,o,r,l,a=!1,c=!1,f=0,h=1){const{normal:u,origin:g,u:m,v}=s,d=dd(o,s.texture,a),[p,x,M,y,S,T]=r,w=_e[o].emissive,A=n.positions.length/3;let b=0;for(let E=0;E<Jf.length;E++){const[C,L]=Jf[E],D=b2[l?.(C*2-1,L*2-1)??0];b+=E%2===0?D:-D;const N=Math.round(255*(w?.81+.19*D:D*(.3+.7*s.shade)));n.positions.push(t+p+(g[0]+C*m[0]+L*v[0])*(y-p),e+x+(g[1]+C*m[1]+L*v[1])*(S-x),i+M+(g[2]+C*m[2]+L*v[2])*(T-M)),n.normals.push(u[0]*ei,u[1]*ei,u[2]*ei);const B=(c?1-C:L)?h:f;n.uvs.push((c?L:C)?d.u1:d.u0,d.v0+(d.v1-d.v0)*B),n.colors.push(N,N,N)}b>0?n.indices.push(A,A+1,A+3,A+1,A+2,A+3):n.indices.push(A,A+1,A+2,A,A+2,A+3)}function Xs(n){return n===_.WarmWindow||n===_.CoolWindow||n===_.GlassTower||n===_.ShojiWall}function ll(n){return n===_.Concrete||n===_.DarkSteel||n===_.PlasterWhite}function Yr(n,t,e,i){return(n===_.TowerRed||n===_.ToriiVermilion)&&e>=3&&e<=9&&t>=Gn.minX&&t<=Gn.maxX&&i>=Gn.minZ&&i<=Gn.maxZ}function Xc(n,t,e){return t<=10&&n>=ye.x-16&&n<=ye.x+16&&e>=ye.z-16&&e<=ye.z+16}function Zc(n,t){return n>=jn.minX&&n<=jn.maxX&&t>=jn.minZ&&t<=jn.maxZ}function ra(n,t,e){return t>=11&&n>=Gn.minX&&n<=Gn.maxX&&e>=Gn.minZ&&e<=Gn.maxZ}function Yc(n){return n>=Ue.minZ&&n<=Ue.maxZ}function A2(n){return n===_.NeonPink||n===_.NeonCyan||n===_.NeonGold||n===_.NeonEmerald}function ko(n,t,e,i,s,o,r){const{origin:l,u:a,normal:c}=n,f=l[0]+t*a[0]+o*c[0],h=l[2]+t*a[2]+o*c[2],u=l[0]+e*a[0]+r*c[0],g=l[2]+e*a[2]+r*c[2];return[Math.min(f,u),i,Math.min(h,g),Math.max(f,u),s,Math.max(h,g)]}function Qf(n,t,e,i,s,o,r,l,a,c,f,h=0,u=1){const g=ko(s,h,u,r,l,0,a);for(const m of nn){const v=m.normal[0]*s.u[0]+m.normal[2]*s.u[2];(m===s||m.normal[1]!==0||v<0&&c||v>0&&f)&&He(n,t,e,i,m,o,g,void 0,!0,!1,m===s&&r>=0?r:0,m===s&&r>=0?l:1)}}function C2(n,t,e,i,s,o,r,l){const u=[[0,1,0,.06],[0,1,.94,1],[0,.06,.06,.94],[.94,1,.06,.94]];for(const[g,m,v,d]of u){const p=ko(o,g,m,v,d,0,.055),x=ko(o,g,m,v,d,.03,.055);He(n,e,i,s,o,_.DarkSteel,p,void 0,!0);for(const M of nn){const y=M.normal[0]*o.u[0]+M.normal[2]*o.u[2],S=M.normal[1],T=y<0&&g===0||y>0&&m===1||S<0&&v===0||S>0&&d===1,w=y>0&&m===.06||y<0&&g===.94||S>0&&d===.06||S<0&&v===.94;(T||w)&&He(n,e,i,s,M,_.DarkSteel,T?p:x,void 0,!0)}}He(t,e,i,s,o,r,ko(o,.06,.94,.06,.94,.03,.03),void 0,l)}const xd=["x","z"],ao=[ni,Si,ii,bi],lo=10,R2=2*lo+2,Bo=[[0,1],[1,1]],P2=[[0,1/0],[1,1/0]],we=1e-7;function rs(n,t){for(let e=1;e<n.length;e++){const[i,s]=n[e-1],[o,r]=n[e];if(t<=o||e===n.length-1)return s===r?s:s+(r-s)*(t-i)/(o-i)}return n[0][1]}function D2(n){return n===_.RoofTile||n===_.DarkSteel}function zo(n){return _e[n].solid&&n!==_.LanternRed&&n!==_.BannerCrimson}function rc(n,t){return n===t||!!n&&!!t&&n.min===t.min&&n.max===t.max&&n.eave===t.eave&&n.peak===t.peak&&n.highAtMax===t.highAtMax}function zs(n,t,e,i,s){if(n(e,i+1,s)===t&&n(e,i+2,s)!==t&&(t===_.RoofTile||n(e,i+2,s)===_.Air))return i+1;if(n(e,i,s)===t&&n(e,i+1,s)!==t&&(t===_.RoofTile||n(e,i+1,s)===_.Air))return i;if(n(e,i-1,s)===t&&(t===_.RoofTile?n(e,i,s)!==t:n(e,i,s)===_.Air))return i-1}function ac(n,t){if(!t)return!0;if(n.peak!==t.peak)return n.peak>t.peak;if(n.eave!==t.eave)return n.eave<t.eave;const e=n.max-n.min,i=t.max-t.min;return e===i?n.min<t.min:e>i}function L2(n,t,e,i,s,o){const r=t===_.RoofTile,l=o==="x"?e:s,a=(u,g)=>zs(n,t,o==="x"?u:e,g,o==="z"?u:s),c=(u,g,m)=>{let v=u,d=g,p=u,x=u;for(let M=1;M<=lo;M++){const y=u+m*M,S=a(y,d);if(S===void 0)break;if(S>d){if(d===g)return;const T=Math.ceil((p+v)/2);return{end:m>0?T-1:T,low:d,ridgeEnd:x,valley:!0}}S<d&&(p=y),S===g&&(x=y),v=y,d=S}return{end:v,low:d,ridgeEnd:x,valley:!1}};let f,h=1/0;for(const u of[-1,1]){let g=l,m=i;for(let S=1;S<=lo;S++){const T=l+u*S,w=a(T,m);if(w===void 0||w<m)break;w>m&&(g=T),m=w}if(g===h)continue;h=g;const v=c(g,m,-1),d=c(g,m,1);if(!v||!d)continue;let p=v.end,x=d.end;const M=Math.min(v.low,d.low);if(r){if(v.low===m||d.low===m)continue;const S=v.ridgeEnd-p,T=x-d.ridgeEnd;if(!v.valley&&!d.valley&&v.low===d.low&&Math.abs(S-T)>1){const w=Math.min(S,T),A=S>T?v.ridgeEnd-w:d.ridgeEnd+w;a(A,M)===M&&(S>T?p=A:x=A)}}else if(m-M<2||m-M>4||M<6||m>13||v.low!==m&&d.low!==m||x-p<4)continue;if(l<p||l>x)continue;const y={min:p,max:x,eave:M,peak:m,highAtMax:!r&&d.low===m};ac(y,f)&&(f=y)}return f}function I2(n,t,e,i,s){const o=(n.min+n.max+1)*.5,r=(n.max-n.min+1)*.5,l=c=>{if(i){const h=(c-n.min)/(2*r);return n.eave+.22+(n.peak-n.eave+.56)*(n.highAtMax?h:1-h)}const f=Math.max(0,1-Math.abs(c-o)/r);return n.eave+.22+(n.peak-n.eave+.62)*f**1.48},a=[[0,l(t)-e]];return!i&&t<o&&o<t+1&&a.push([o-t,l(o)-e]),a.push([1,l(t+1)-e]),s&&t===n.min&&a.unshift([-.18,n.eave+.27-e]),s&&t===n.max&&a.push([1.18,n.eave+.27-e]),a}function tu(n,t,e,i=1,s=0){const r=c=>e+(t-e)*c/(i+.16),l=s===i-1?1.16:1,a=[[0,r(s)],[l,r(s+l)]];return n<0?a.reverse().map(([c,f])=>[1-c,f]):a}function U2(n,t,e,i,s){const o=s===_.RoofTile,r=(p,x)=>n(t+p,e,i+x)===s&&n(t+p,e+1,i+x)!==s,l=(p,x)=>n(t+p,e+1,i+x),a=p=>zo(p)&&(!_e[p].emissive||p===_.WarmWindow||p===_.CoolWindow||p===_.ShojiWall)&&p!==_.RoofTile&&p!==_.Grass&&p!==_.SakuraLeaves&&p!==_.SakuraLight&&p!==_.BambooGreen,c=(p,x)=>{const M=l(p,x);return a(M)&&(M!==_.DarkSteel||a(n(t+p,e,i+x))||a(n(t+p,e+2,i+x)))},f=(p,x)=>n(t+p,e,i+x)===_.Air,h=(p,x)=>n(t+p,e-1,i+x),u=(p,x)=>zo(h(p,x)),g=(p,x)=>u(p,x)&&h(p,x)!==_.DarkSteel,m=u(0,0),v={block:s,x:Bo,z:Bo,topY:e,thickness:.18};if(n(t,e-1,i)===s)return null;for(const{normal:[p,,x]}of o?ao:[]){const M=p?"x":"z",y=p||x;if(f(p,x)&&!g(0,0)&&c(-p,-x)){const S=Number(r(-p,-x));return v[M]=tu(y,.22,.66,1+S,S),{...v,thickness:.2}}if(c(0,0)&&r(p,x)&&!g(p,x)&&l(p,x)!==_.Grass&&f(2*p,2*x))return v[M]=tu(y,.22,.66,2),{...v,thickness:.2,upperWall:l(0,0)}}if(a(l(0,0)))return null;const d=[[0,.3],[1,.3]];for(const{normal:[p,,x],u:[M,,y]}of o?[ni,ii]:[])if(!(!f(p,x)||!f(-p,-x)||![-1,1].some(S=>r(S*M,S*y)))&&(m||[-2,-1,1,2].some(S=>r(S*M,S*y)&&u(S*M,S*y))))return{...v,x:d,z:d,thickness:m?0:.22};if(m){for(const p of o?[-1,1]:[])for(const x of[-1,1])if(f(p,0)&&f(0,x)&&r(-p,0)&&r(0,-x)&&!r(-p,-x))return{...v,x:d,z:d,thickness:0};return{...v,support:h(0,0)}}if(l(0,0)===_.Grass||l(0,0)===_.SakuraLeaves)return v;for(const{normal:[p,,x]}of ao){if(!f(p,x)||!r(-p,-x))continue;const M=[-1,1].some(S=>{const T=x*S,w=p*S;return f(T,w)&&r(-p-T,-x-w)&&u(-p-T,-x-w)});if(!u(-p,-x)&&!M)continue;const y=[[0,.96],[1.16,.78]];v[p?"x":"z"]=p+x>0?y:y.slice().reverse().map(([S,T])=>[1-S,T])}return v}function N2(n,t,e,i){const s=(o,r)=>{if(n(o,e,r)!==_.DarkSteel)return!1;const l=n(o,e+1,r);return l===_.Air||l===_.Grass};for(const o of[-1,1])for(let r=o===-1?0:1;r<=lo&&s(t+r*o,i);r++){const l=t+r*o;if(n(l,e+1,i)===_.Grass)return!0;for(const a of[-1,1])for(let c=1;c<=lo&&s(l,i+c*a);c++)if(n(l,e+1,i+c*a)===_.Grass)return!0}return!1}function F2(n){const t=new Map,e={x:new Map,z:new Map},i=(h,u,g,m,v)=>{const d=e[v],p=Se(u,g,m);return d.has(p)||d.set(p,L2(n,h,u,g,m,v)),d.get(p)},s=(h,u)=>!u||h.max-h.min>u.max-u.min||h.max-h.min===u.max-u.min&&ac(h,u),o=(h,u,g,m,v)=>{let d=i(h,u,g,m,v);const p=v==="x"?u:m,x=h===_.DarkSteel;for(const M of[-1,1]){const y=v==="z"?M:0,S=v==="x"?M:0;let T=g;for(let w=1;w<=lo;w++){const A=u+y*w,b=m+S*w,E=zs(n,h,A,T,b);if(E===void 0||E<T||x&&E!==T)break;T=E;const C=i(h,A,T,b,v);C&&p>=C.min&&p<=C.max&&g>=C.eave&&g<=C.peak&&(x?s(C,d):ac(C,d))&&(d=C)}}if(x&&d){const{min:M,max:y,highAtMax:S,eave:T}=d,w=S?M:y,A=v==="x"?w:u,b=v==="z"?w:m,E=v==="z"?1:0,C=v==="x"?1:0;let L=1;for(const D of[-1,1])for(let N=1;N<=3&&zs(n,h,A+D*E*N,T,b+D*C*N)===T;N++)L++;if(L<3)return}return d},r=(h,u,g,m,v,d)=>{const p=h===_.DarkSteel,x=(M,y)=>{if(!y)return P2;const S=M==="x"?u:m,T=S===y.min?-1:S===y.max?1:0,w=!p&&T!==0&&zs(n,h,u+(M==="x"?T:0),g,m+(M==="z"?T:0))===void 0;return I2(y,S,g,p,w)};return{block:h,x:x("x",v),z:x("z",d),topY:g,thickness:p?.2:.24,xSpan:v,zSpan:d,eaveY:Math.min(v?.eave??1/0,d?.eave??1/0)}},l=(h,u,g,m)=>{const v=u;for(;n(h,u+1,g)===m;)if(u++,m===_.DarkSteel&&u>v+1)return null;if(Xc(h,u,g)||Zc(h,g)||Yc(g)||ra(h,u,g)&&u>=12)return null;const d=n(h,u+1,g);if(m===_.DarkSteel&&d!==_.Air&&d!==_.Grass)return null;const p=Se(h,u,g),x=t.get(p);if(x!==void 0)return x;const M=m===_.DarkSteel,y=!ra(h,u,g)&&(!M||d===_.Air&&u>=6&&u<=13);let S=y?o(m,h,u,g,"x"):void 0,T=y?o(m,h,u,g,"z"):void 0;M&&S&&T&&(s(S,T)?T=void 0:S=void 0);const w=S||T?r(m,h,u,g,S,T):!M||N2(n,h,u,g)?U2(n,h,u,g,m):null;return t.set(p,w),w},a=(h,u,g,m)=>{if(D2(m))return l(h,u,g,m);if(m!==_.PlasterWhite||n(h,u+1,g)!==_.Air)return null;const v=Se(h,u,g),d=t.get(v);if(d!==void 0)return d;let p=null;for(const x of xd){const M=+(x==="x"),y=+(x==="z"),S=_.DarkSteel,T=zs(n,S,h-M,u,g-y),w=zs(n,S,h+M,u,g+y);if(T===void 0||w===void 0)continue;const A=l(h-M,T,g-y,S),b=l(h+M,w,g+y,S),E=x==="x"?A?.xSpan:A?.zSpan;if(!(!E||!rc(E,x==="x"?b?.xSpan:b?.zSpan))){p=r(S,h,u,g,x==="x"?E:void 0,x==="z"?E:void 0);break}}return t.set(v,p),p},c=new Map;return{profileAt:a,clippedWallAt:(h,u,g,m)=>{if(m!==_.Wood&&m!==_.PlasterWhite)return null;const v=Se(h,u,g),d=c.get(v);if(d!==void 0)return d;let p=u,x;do x=n(h,++p,g);while(x===_.Wood||x===_.PlasterWhite);const M=a(h,p,g,x)??a(h,p-1,g,n(h,p-1,g)),y=M?.eaveY!==void 0&&u>=M.eaveY&&(m===_.Wood||M.block===_.DarkSteel)?M:null;return c.set(v,y),y}}}function Sn(n,t,e,i,s,o,r,l,a){if(s.length<3)return;const[c,f,h]=s,u=[f[0]-c[0],f[1]-c[1],f[2]-c[2]],g=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],m=u[1]*g[2]-u[2]*g[1],v=u[2]*g[0]-u[0]*g[2],d=u[0]*g[1]-u[1]*g[0],p=Math.hypot(m,v,d);if(p<we)return;const x=ei/p,{origin:M,u:y,v:S}=o,T=r===_.DarkSteel&&o.texture==="top"?mx():dd(r,o.texture),w=Math.round(255*(_e[r].emissive?1:.3+.7*o.shade)),A=n.positions.length/3;for(const[b,E]of s.entries()){const[C,L,D]=E;n.positions.push(t+C,e+L,i+D);const[N,B,O]=a?.(E)??[m*x,v*x,d*x];n.normals.push(Math.round(N),Math.round(B),Math.round(O));const[V,G]=l?.[b]??[(C-M[0])*y[0]+(D-M[2])*y[2],(C-M[0])*S[0]+(L-M[1])*S[1]+(D-M[2])*S[2]];n.uvs.push(T.u0+Math.max(0,Math.min(1,V))*(T.u1-T.u0),T.v0+Math.max(0,Math.min(1,G))*(T.v1-T.v0)),n.colors.push(w,w,w)}for(let b=1;b<s.length-1;b++)n.indices.push(A,A+b,A+b+1)}function O2(n,t,e,i,s,o,r,l){for(let a=1;a<o.x.length;a++)for(let c=1;c<o.z.length;c++){const[f,h]=o.x[a-1],[u,g]=o.x[a],[m,v]=o.z[c-1],[d,p]=o.z[c],x=[[f,h,d,p],[u,g,d,p],[u,g,m,v],[f,h,m,v]],M=x.map(([,T,,w])=>T-w),y=M.some(T=>T<-we),S=M.some(T=>T>we);for(const T of y&&S?xd:[y?"x":"z"]){const w=[],A=T==="x"?1:-1;for(let B=0;B<x.length;B++){const[O,V,G,K]=x[B],$=(B+1)%x.length,tt=A*M[B],ht=A*M[$],ft=T==="x"?V:K;if(tt<=we&&w.push([O,ft,G]),tt<-we&&ht>we||tt>we&&ht<-we){const[q,st,ut,rt]=x[$],ot=tt/(tt-ht);w.push([O+(q-O)*ot,ft+((T==="x"?st:rt)-ft)*ot,G+(ut-G)*ot])}}const b=T==="x"?g>=h?Si:ni:p>=v?bi:ii,E={...yi,origin:b.origin,u:b.u,v:[-b.normal[0],0,-b.normal[2]]},C=T==="x"?o.xSpan:o.zSpan,L=T==="x"?f:m,D=T==="x"?u:d;let N;if(s===_.RoofTile&&C&&L>=0&&D<=1){const B=T==="x"?r:l,O=(C.min+C.max+1)*.5,V=(C.max-C.min+1)*.5,K=(B+(L+D)*.5<O?1:-1)*(C.peak-C.eave+.62)*1.48/V;N=$=>{const tt=B+$[T==="x"?0:2],ht=Math.max(0,1-Math.abs(tt-O)/V),ft=K*ht**.48,q=ei/Math.hypot(1,ft);return T==="x"?[-ft*q,q,0]:[0,q,-ft*q]}}if(Sn(n,t,e,i,w,E,s,void 0,N),o.thickness&&!o.support){const B=w.reverse().map(([O,V,G])=>[O,V-o.thickness,G]);Sn(n,t,e,i,B,nn[3],_.Wood,void 0,N&&(O=>{const[V,G,K]=N(O);return[-V,-G,-K]}))}}}}function cl(n,t,e=!1){const i=t.normal[0]?0:2,s=i===0?2:0,o=i===0?n.x:n.z,r=s===0?n.x:n.z,[l,a]=o[t.normal[i]>0!==e?o.length-1:0];if(e&&Math.abs(l-t.origin[i]+t.normal[i])>we)return null;const c=[];for(let f=0;f<r.length;f++){const[h,u]=r[f],g=r[f-1];if(g&&(g[1]-a)*(u-a)<-we){const m=g[0]+(h-g[0])*(a-g[1])/(u-g[1]);c.push([(m-t.origin[s])*t.u[s],a])}c.push([(h-t.origin[s])*t.u[s],Math.min(u,a)])}return t.u[s]<0?c.reverse():c}function Ji(n,t,e,i,s,o,r,l,a,c,f=0,h=0){if(c&&h===0&&a===f&&l.length===c.length&&l.every(([M,y],S)=>M===c[S][0]&&Math.abs(y-c[S][1])<we))return;const u=l[0][0],g=l[l.length-1][0],m=c?.[0][0]??0,v=c?.[c.length-1][0]??0,d=l.map(([M])=>M);for(const[M]of c??[])M>u&&M<g&&!d.includes(M)&&d.push(M);d.sort((M,y)=>M-y);const p=(M,y)=>[s.origin[0]+M*s.u[0]+r*s.normal[0],y,s.origin[2]+M*s.u[2]+r*s.normal[2]],x=(M,y,S,T,w,A)=>{const b=w-S,E=A-T;if(b<=we&&E<=we)return;const C=b===E?0:Math.max(0,Math.min(1,b/(b-E))),L=M+(y-M)*C,D=S+(T-S)*C,N=b<=we?[p(L,D),p(y,T),p(y,A)]:E<=we?[p(M,S),p(L,D),p(M,w)]:[p(M,S),p(y,T),p(y,A),p(M,w)],B=b<=we?[[L,0],[y,0],[y,1]]:E<=we?[[M,0],[L,0],[M,1]]:[[M,0],[y,0],[y,1],[M,1]];Sn(n,t,e,i,N,s,o,a&&o===_.RoofTile?B:void 0)};for(let M=1;M<d.length;M++){const y=d[M-1],S=d[M];if(S-y<we)continue;const T=rs(l,y),w=rs(l,S),A=a?T-a:0,b=a?w-a:0;if(!c||S<=m||y>=v){x(y,S,A,b,T,w);continue}const E=h+rs(c,y),C=h+rs(c,S),L=f?E-f:h,D=f?C-f:h,N=[0,1];for(const[B,O]of[[T-L,w-D],[A-E,b-C]])B*O<-we&&N.splice(1,0,B/(B-O));N.sort((B,O)=>B-O);for(let B=1;B<N.length;B++){const O=N[B-1],V=N[B],G=y+(S-y)*O,K=y+(S-y)*V,$=(ft,q,st)=>ft+(q-ft)*st,tt=ft=>Math.min($(T,w,ft),$(L,D,ft)),ht=ft=>Math.max($(A,b,ft),$(E,C,ft));x(G,K,$(A,b,O),$(A,b,V),tt(O),tt(V)),x(G,K,ht(O),ht(V),$(T,w,O),$(T,w,V))}}}function k2(n,t,e,i,s,o,r){const l=s.xSpan??s.zSpan,a=!!s.xSpan,c=a?s.x:s.z,f=a?bi:Si,h=a?ii:ni,u=r(f),g=r(h),m=(S,T,w,A,b,E,C,L)=>{const D=Math.max(0,o-S),N=Math.min(1,o+S);if(N-D<we||w-T<we)return;const B=a?[D,T,A,N,w,b]:[A,T,D,b,w,N];for(const O of nn){if(O===nn[3]||O===f&&!C||O===h&&!L)continue;const V=O.normal[a?0:2];V<0&&o-S<0||V>0&&o+S>1||He(n,t,e,i,O,E,B,void 0,!1,!a)}},v=Math.max(0,o-.14),d=Math.min(1,o+.14);if(d-v<we)return;const p=u?0:-.06,x=g?1:1.06,M=Math.min(rs(c,v),rs(c,d)),y=l.peak+.99-e;m(.14,M,y,p,x,_.RoofTile,!u,!g),m(.08,y,y+.09,p,x,_.RoofTile,!u,!g),u||(m(.17,M+.02,y+.19,-.1,.04,_.RoofTile,!0,!0),m(.11,y+.19,y+.27,-.09,.01,_.DarkSteel,!0,!0)),g||(m(.17,M+.02,y+.19,.96,1.1,_.RoofTile,!0,!0),m(.11,y+.19,y+.27,.99,1.09,_.DarkSteel,!0,!0))}function eu(n,t,e,i,s,o){if(i<5||Xc(e,i,s)||Zc(e,s)||Yc(s)||ra(e,i,s)&&i>=12||!(ll(t)||Yr(t,e,i,s)))return 0;const r=n(e,i-1,s);if(!_e[r].solid)return 0;const l=n(e,i+1,s),a=ll(r)||Xs(r)||Yr(r,e,i-1,s),c=i>=6&&l===_.Air&&a?Xr:0;if(i%4!==0)return c;const{u:f}=o,h=Xs(l)||ll(l)||Yr(l,e,i+1,s)||Xs(n(e+f[0],i,s+f[2]))||Xs(n(e-f[0],i,s-f[2]));return c|(h?Zr:0)}function B2(n,t,e,i,s,o,r,l,a,c,f){const{origin:h,u,normal:g}=o,m=(p,x,M,y,S,T=-.11)=>{const w=h[0]+p*u[0]+T*g[0],A=h[2]+p*u[2]+T*g[2],b=h[0]+M*u[0]+S*g[0],E=h[2]+M*u[2]+S*g[2];return[Math.min(w,b),x,Math.min(A,E),Math.max(w,b),y,Math.max(A,E)]},v=r===_.ShojiWall?_.Wood:_.DarkSteel,d=(p,x,M,y,S,T,w,A)=>{const b=m(p,x,M,y,.12);for(const E of nn){const[C,L,D]=E.normal,N=C*u[0]+D*u[2];if(E===o||N<0&&S||N>0&&T||L<0&&w||L>0&&A){const B=N<0&&p===0||N>0&&M===1||L<0&&x===0||L>0&&y===1;He(n,e,i,s,E,v,B?m(p,x,M,y,.12,0):b,void 0,!0)}}};d(0,0,1,.12,l,a,c,!0),d(0,.88,1,1,l,a,!0,f),d(0,.12,.1,.88,l,!0,!1,!1),d(.9,.12,1,.88,!0,a,!1,!1),d(.475,.12,.525,.88,!0,!0,!1,!1),He(t,e,i,s,o,r,m(.1,.12,.9,.88,-.11),void 0,!0)}function z2(n,t,e,i,s){const o=[[.31,.04,.14,_.Wood],[.24,.14,.24,_.LanternRed],[.18,.24,.69,_.LanternRed],[.24,.69,.79,_.LanternRed],[.31,.79,.89,_.Wood],[.43,.89,1,_.DarkSteel]];for(const[r,l,a,c]of o){const f=c===_.LanternRed?t:n,h=1-r,u=Math.min(.11,(h-r)/4),g=r+u,m=h-u,v=[[g,l,r,m,a,h],[r,l,g,g,a,m],[m,l,g,h,a,m]];for(const[d,p]of v.entries())for(const x of nn)d===1&&x.normal[0]===1||d===2&&x.normal[0]===-1||(d===0&&x.normal[0]!==0?(He(f,e,i,s,x,c,[g,l,r,m,a,g],void 0,!0),He(f,e,i,s,x,c,[g,l,m,m,a,h],void 0,!0)):He(f,e,i,s,x,c,p,void 0,!0))}}function nu(n,t,e,i){return!(n(t-1,e,i)===_.TrackRail||n(t+1,e,i)===_.TrackRail)&&(n(t,e,i-1)===_.TrackRail||n(t,e,i+1)===_.TrackRail)}function G2(n,t,e,i,s,o,r){const l=nu(t,e,i,s),a=(c,f,h,u,g,m,v)=>{const d=l?[h,g,c,u,m,f]:[c,g,h,f,m,u];for(const p of nn){const[x,M,y]=p.normal,S=l?y:x;M===-1&&g===0&&Oi(t(e,i-1,s))===1||v===_.TrackRail&&S!==0&&t(e+x,i,s+y)===v&&nu(t,e+x,i,s+y)===l||He(n,e-o,i,s-r,p,v,d,void 0,!0)}};for(const c of[.12,.62])a(c,c+.22,.04,.96,0,.12,_.DarkSteel);for(const c of[.22,.64])a(0,1,c,c+.14,.12,.3,_.TrackRail)}function iu(n){return n===_.SakuraLeaves||n===_.SakuraLight}function qo(n,t,e,i,s){if(iu(s))return!0;if(s!==_.Grass||e<3)return!1;let o=e-1;for(;o>=2&&n(t,o,i)===_.Grass;)o--;const r=n(t,o,i);return r===_.Air||r===_.Wood||r===_.BambooGreen||iu(r)}function su(n,t,e,i,s){if(s!==_.Wood||e<2||ao.some(({normal:[l,,a]})=>n(t+l,e,i+a)!==_.Air))return!1;let o=e;for(;o<Ee-1&&n(t,o+1,i)===_.Wood;)o++;const r=n(t,o+1,i);return r===_.BambooGreen||qo(n,t,o+1,i,r)?!0:ao.some(({normal:[l,,a]})=>qo(n,t+l,o,i+a,n(t+l,o,i+a)))}const H2=Array.from({length:8},(n,t)=>[Math.cos((t+.5)*Math.PI/4),Math.sin((t+.5)*Math.PI/4)]),W2=[ii,ii,Si,Si,bi,bi,ni,ni],V2=[bi,ni,ii,Si].map(n=>({...n,texture:"top"})),X2={...nn[3],texture:"top"};function hl(n,t,e,i,s,o,r,l,a,c){const f=(l+1)%o.length,h=o[l],u=r[l],g=r[f],m=o[f],v=(p,x)=>p[0]===x[0]&&p[1]===x[1]&&p[2]===x[2],d=[h,u,g,m].filter((p,x,M)=>!v(p,M[(x+1)%M.length]));d.length<3||(d.length===4&&(h[0]!==u[0]||h[2]!==u[2]||g[0]!==m[0]||g[2]!==m[2])?(Sn(n,t,e,i,[h,u,g],a,s,void 0,c),Sn(n,t,e,i,[h,g,m],a,s,void 0,c)):Sn(n,t,e,i,d,a,s,void 0,c))}function Z2(n,t,e,i,s,o,r,l){const a=n(e,i+1,s),c=n(e,i-1,s),f=qo(n,e,i+1,s,a),h=qo(n,e,i-1,s,c),u=(B,O,V=0)=>Oi(n(e+B,i+V,s+O))<1,g=[u(0,-1),u(1,0),u(0,1),u(-1,0)],m=a===_.Air,v=!h&&(Oi(c)<1||c===_.Wood||c===_.BambooGreen);if(!g.some(Boolean)&&!m&&!v)return;const d=l===_.Grass?V2:[bi,ni,ii,Si],p=l===_.Grass?X2:nn[3],x=[[0,0],[1,0],[1,1],[0,1]],y=((Math.imul(e+17,73856093)^Math.imul(i+11,19349663)^Math.imul(s+23,83492791))>>>0>>>8&255)/255,S=(B,O,V)=>{const G=[];for(let K=0;K<4;K++){const $=(K+3)%4,[tt,ht]=x[K],[ft,q]=x[$],[st,ut]=x[(K+1)%4],rt=O===0||[$,K].every(qt=>u(d[qt].normal[0],d[qt].normal[2],O)),ot=g[$]&&g[K]&&rt,dt=ot?.31:0,_t=V!==0&&ot?B+V:B;G.push([tt+(ft-tt)*dt,_t,ht+(q-ht)*dt],[tt+(st-tt)*dt,_t,ht+(ut-ht)*dt])}return G},T=S(0,h?-1:0,v?.22:0),w=v?S(0,0,0).map(([B,O,V],G)=>T[G][1]>0?[B+(.5-B)*.28,O+.04,V+(.5-V)*.28]:[B,O,V]):T,A=S(1,f?1:0,m?-.28:0),b=m?S(1,0,0).map(([B,O,V],G)=>A[G][1]<1?[B+(.5-B)*.3,O,V+(.5-V)*.3]:[B,O,V]):A,E=1.11+y*.09,C=v&&c===_.Air?-.05-y*.04:0,L=B=>O=>{const V=O[0]-.5,G=(O[1]-.45)*1.15,K=O[2]-.5,$=Math.hypot(V,G,K)||1,tt=B.normal[0]*.48+V/$*.52,ht=B.normal[1]*.48+G/$*.52,ft=B.normal[2]*.48+K/$*.52,q=Math.hypot(tt,ht,ft)||1;return[tt/q*ei,ht/q*ei,ft/q*ei]},D=L(yi),N=L(p);for(let B=0;B<8;B++){const O=B>>1,V=(B%2||g[(O+3)%4])&&g[O],G=L(d[O]);V&&hl(t,o,i,r,l,T,A,B,d[O],G),m&&hl(t,o,i,r,l,A,b,B,yi,D),v&&hl(t,o,i,r,l,w,T,B,p,N);const K=(B+1)%8;(!_e[a].solid||a===_.BambooGreen)&&Sn(t,o,i,r,[[.5,m?E:1,.5],b[K],b[B]],yi,l,void 0,D),v&&Sn(t,o,i,r,[[.5,C,.5],w[B],w[K]],p,l,void 0,N)}}function ou(n,t,e,i){return H2.map(([s,o])=>[n+s*i,t,e+o*i])}function Md(n,t,e,i,s,o,r,l,a){let c=ou(s,r[0][0],o,r[0][1]);l&&Sn(n,t,e,i,c,nn[3],r[0][2]);const f=h=>{const u=h[0]-s,g=h[2]-o,m=Math.hypot(u,g)||1;return[u/m*ei,0,g/m*ei]};for(let h=1;h<r.length;h++){const[u,g,m]=r[h],v=ou(s,u,o,g),d=[[0,r[h-1][0]],[0,u],[1,u],[1,r[h-1][0]]];for(let p=0;p<8;p++){const x=(p+1)%8;Sn(n,t,e,i,[c[p],v[p],v[x],c[x]],W2[p],m,d,f)}c=v}a&&Sn(n,t,e,i,c.reverse(),yi,r[r.length-1][2])}function Y2(n,t,e,i,s,o,r){const l=n(e,i-1,s),a=n(e,i+1,s),c=(Math.imul(e+1,73856093)^Math.imul(s+1,19349663))>>>0,f=c/4294967296*Math.PI*2;for(let h=0;h<3;h++){const u=f+h*Math.PI*2/3,g=.5+Math.cos(u)*.23,m=.5+Math.sin(u)*.23,v=.071+.002*(c>>>h*4&7),d=_.BambooGreen,p=_.Grass;if(Md(t,o,i,r,g,m,[[0,v*1.08,p],[.021,v*1.08,p],[.041,v,d],[.48,v,d],[.49,v*1.08,d],[.52,v*1.08,p],[.54,v,d],[.98,v,d],[1,v*1.08,p]],l!==d,a!==d),a===_.Air)for(let x=0;x<3;x++){const M=u+x*2.4,y=Math.cos(M),S=Math.sin(M),T=.78+x*.095,w=[g,T,m],A=[g+y*.37,T+.12,m+S*.37],b=[g+y*.17,T+.12,m+S*.17];for(const E of[-1,1]){const C=[b[0]-S*.065*E,T+.078,b[2]+y*.065*E];for(const L of[[w,C,b],[b,C,A]])Sn(t,o,i,r,L,yi,d),Sn(t,o,i,r,L.reverse(),yi,d)}}}}function ru(n,t,e,i,s){return e<6||s!==_.Concrete&&s!==_.DarkSteel||Xc(t,e,i)||Zc(t,i)||Yc(i)||ra(t,e,i)||!_e[n(t,e-1,i)].solid||!_e[n(t,e-2,i)].solid?!1:ao.some(({normal:[o,,r]})=>_e[n(t+o,e,i+r)].solid)}function q2(n,t,e,i,s,o,r,l){if(ru(n,e,i,s,l)){for(const a of[-1,1])if(n(e+a,i,s)===_.Air)for(const c of[-1,1]){if(n(e,i,s+c)!==_.Air||n(e+a,i,s+c)!==_.Air)continue;const f=(a+1)*.5,h=(c+1)*.5,u=f-a*.11,g=h-c*.11,m=f+a*.045,v=h+c*.045,d=(p,x,M,y)=>[Math.min(p,x),0,Math.min(M,y),Math.max(p,x),1,Math.max(M,y)];He(t,o,i,r,a>0?ni:Si,l,d(u,m,g,v),void 0,!0),He(t,o,i,r,c>0?ii:bi,l,d(u,m,g,v),void 0,!0),He(t,o,i,r,a>0?Si:ni,l,d(u,m,h,v),void 0,!0),He(t,o,i,r,c>0?bi:ii,l,d(f,m,g,v),void 0,!0);for(const p of[-1,1])ru(n,e,i+p,s,n(e,i+p,s))&&n(e+a,i+p,s)===_.Air&&n(e,i+p,s+c)===_.Air&&n(e+a,i+p,s+c)===_.Air||(He(t,o,i,r,p>0?yi:nn[3],l,d(u,m,h,v),void 0,!0),He(t,o,i,r,p>0?yi:nn[3],l,d(f,m,g,h),void 0,!0))}}}function j2(n,t,e,i,s){const o={opaque:rl(),transparent:rl(),emissive:rl()},r=t*wn,l=e*wn,a=(m,v,d)=>{const p=Ye(n,m,v,d);return p!==_.Air&&s?.(m,v,d,p)?_.Air:p},{profileAt:c,clippedWallAt:f}=F2(a),h=(m,v,d)=>{for(const p of[0,1,-1]){const x=c(m,v+p,d,a(m,v+p,d));if(x)return x}return null};let u=Ee-1;t:for(;u>=0;u--){let m=Se(r,u,l);for(let v=0;v<wn;v++,m+=Rt)for(let d=0;d<wn;d++)if(n[m+d])break t}for(let m=0;m<=u;m++){let v=Se(r,m,l);for(let d=l;d<l+wn;d++,v+=Rt)for(let p=0;p<wn;p++){const x=r+p,M=n[v+p]??_.Air;if(M===_.Air||s?.(x,m,d,M))continue;if(M===_.LanternRed){z2(o.opaque,o.emissive,x-r,m,d-l);continue}if(M===_.TrackRail){G2(o.opaque,a,x,m,d,r,l);continue}const y=_e[M],S=o[y.emissive?"emissive":y.transparent?"transparent":"opaque"],T=Oi(M),w=x-r,A=d-l;if(M===_.BambooGreen){Y2(a,S,x,m,d,w,A);continue}if(qo(a,x,m,d,M)){Z2(a,S,x,m,d,w,A,M);continue}if(su(a,x,m,d,M)){const E=a(x,m-1,d),C=a(x,m+1,d),L=Math.max(.246,.292-(m-2)*.005),D=Math.max(.246,.292-(m-1)*.005);Md(S,w,m,A,.5,.5,[[0,L,M],[1,D,M]],!_e[E].solid||E===_.BambooGreen,!_e[C].solid||C===_.BambooGreen);continue}const b=c(x,m,d,M);if(b){if(m<b.topY)continue;O2(S,w,m,A,b.block,b,x,d);const E=C=>!!C&&b.eaveY!==void 0&&b.block===C.block&&rc(b.xSpan,C.xSpan)&&rc(b.zSpan,C.zSpan);for(const C of ao){const[L,,D]=C.normal,N=L?0:2,B=L?b.x:b.z,V=(B[C.normal[N]>0?B.length-1:0][0]-C.origin[N])*C.normal[N],G=cl(b,C),K=x+L,$=d+D,tt=a(K,m,$),ht=h(K,m,$),ft=E(ht);let q=null,st=0,ut=0;if(Math.abs(V)<=we){if(ft)q=G,st=b.thickness;else if(ht)q=cl(ht,C,!0),st=ht.thickness,ut=ht.topY-m;else if(!_e[tt].transparent&&!f(K,m,$,tt)){const ot=Oi(tt);ot>0&&(q=ot===1?Bo:[[0,ot],[1,ot]])}}if(!q&&b.block===_.RoofTile&&b.eaveY!==void 0){Ji(S,w,m,A,C,b.block,V,G,.18,null);const ot=G.map(([dt,_t])=>[dt,_t-.18]);Ji(S,w,m,A,C,_.Wood,V,ot,.06,null)}else Ji(S,w,m,A,C,b.block,V,G,b.thickness,q,st,ut);const rt=b.eaveY;if(rt!==void 0&&zo(a(x,rt-1,d))&&(!ft||!zo(a(K,rt-1,$)))){const dt=[0,...G.filter(([_t])=>_t>0&&_t<1).map(([_t])=>_t),1].map(_t=>[_t,rs(G,_t)+m-rt-b.thickness]);Ji(S,w,rt,A,C,_.Wood,0,dt,0,null)}else if(b.support&&!ht?.support&&(ht||!zo(tt))){const ot=G.map(([_t,qt])=>[_t,qt-b.thickness]),dt=_e[b.support].transparent||_e[b.support].emissive?_.Wood:b.support;Ji(S,w,m,A,C,dt,0,ot,0,null)}if(b.upperWall&&!ht?.upperWall){const ot=_e[b.upperWall].emissive||_e[b.upperWall].transparent?_.Wood:b.upperWall;Ji(S,w,m,A,C,ot,0,Bo,0,G)}}if(b.block===_.RoofTile&&!!b.xSpan!=!!b.zSpan){const C=b.xSpan??b.zSpan,L=(C.min+C.max+1)*.5-(b.xSpan?x:d);k2(S,w,m,A,b,L,({normal:[D,,N]})=>E(h(x+D,m,d+N)))}continue}if(!f(x,m,d,M)){q2(a,o.opaque,x,m,d,w,A,M);for(const E of nn){const[C,L,D]=E.normal,N=x+C,B=m+L,O=d+D,V=a(N,B,O),G=V===_.BambooGreen||L!==0&&su(a,N,B,O,V)||f(N,B,O,V)?_.Air:V,K=Oi(G),$=K>0&&(!_e[G].transparent||y.transparent&&M>=G);if(L===0){const ot=c(x+C,m,d+D,G);if(ot){Ji(S,w,m,A,E,M,0,T===1?Bo:[[0,T],[1,T]],0,cl(ot,E,!0),ot.thickness,ot.topY-m);continue}}const tt=L===0&&$?K:0;if(L===0&&tt>=T||L===-1&&$&&K===1||L===1&&$&&T===1)continue;if(L===0&&tt===0&&Xs(M)){const{u:ot}=E,dt=(Xt,F,Xe)=>Xs(a(x+Xt,m+F,d+Xe))&&Oi(a(x+Xt+C,m+F,d+Xe+D))===0,_t=!dt(-ot[0],0,-ot[2]),qt=!dt(ot[0],0,ot[2]),me=!dt(0,-1,0);if(B2(o.opaque,S,w,m,A,E,M,_t,qt,me,!dt(0,1,0)),m>=3&&me){const Xt=ko(E,_t?.025:0,qt?.975:1,.008,.068,.12,.17);for(const F of nn){const Xe=F.normal[0]*ot[0]+F.normal[2]*ot[2];(F===E||F.normal[1]||Xe<0&&_t||Xe>0&&qt)&&He(o.opaque,w,m,A,F,M===_.ShojiWall?_.Wood:_.DarkSteel,Xt,void 0,!0)}}continue}let ht=L===0&&Yr(M,x,m,d),ft=!1;if(M===_.TactileYellow&&L===1){const ot=a(x-1,m,d)===M&&a(x+1,m,d)===M,dt=a(x,m,d-1)===M&&a(x,m,d+1)===M;ht=ot!==dt,ft=dt&&!ot}else(M===_.NeonPink||M===_.NeonGold)&&L===0&&(ht=((x>>2)+(d>>2))%2===1);if(L===0&&G===_.Air&&A2(M)){C2(o.opaque,S,w,m,A,E,M,ht);continue}if(He(S,w,m,A,E,M,T===1&&tt===0?T2:[0,tt,0,1,T,1],tt===0?(ot,dt)=>w2(a,x+C,m+L,d+D,E.u,E.v,ot,dt):void 0,ht,ft,L===0?tt:0,L===0?T:1),L!==0)continue;const ut=eu(a,M,x,m,d,E);if(!ut)continue;const rt=(ot,dt)=>{const _t=x+ot*E.u[0],qt=d+ot*E.u[2];return a(_t+C,m,qt+D)!==_.Air||!(eu(a,a(_t,m,qt),_t,m,qt,E)&dt)};ut&Xr&&Qf(S,w,m,A,E,M,Math.max(tt,.84),1,.07,rt(-1,Xr),rt(1,Xr)),ut&Zr&&tt<.14&&Qf(S,w,m,A,E,M,tt,.14,.045,rt(-1,Zr),rt(1,Zr))}}}}const g=new Hn;g.position.set(r,0,l);for(const m of["opaque","transparent","emissive"]){const v=o[m];if(v.indices.length===0)continue;const d=new un;d.setAttribute("position",new Fe(v.positions,3)),d.setAttribute("normal",new Ym(v.normals,3,!0)),d.setAttribute("uv",new Fe(v.uvs,2)),d.setAttribute("color",new Yu(v.colors,3,!0)),d.setIndex(v.indices),d.computeBoundingSphere();const p=new Ne(d,i[m]);p.castShadow=m==="opaque",p.receiveShadow=m!=="emissive",g.add(p)}return g}function K2(n){for(const t of n.children)t instanceof Ne&&t.geometry.dispose();n.removeFromParent()}const Gs={overview:{eye:[-88,225,364],target:[Rt/2,9,zt/2],walk:[Yn.x,Yn.y,Yn.z],look:[lt.center,3.5,lt.center],fly:!1},shibuya:{eye:[lt.center-31,34,lt.center+36],target:[lt.center+2,7,lt.center-2],walk:[Yn.x,Yn.y,Yn.z],look:[lt.center+15,9,lt.center-12],fly:!1},tower:{eye:[Yt.x-78,53,Yt.z+64],target:[Yt.x+.5,Yt.mainDeckY+1,Yt.z+.5],walk:[Yt.x+.5,2,Yt.z+16.5],look:[Yt.x+.5,24,Yt.z+.5],fly:!1},asakusa:{eye:[Ie.axisX+46,44,lt.center],target:[Ie.axisX,21,Ie.pagodaZ+28],walk:[Ie.axisX+.5,2,Ie.maxZ+.5],look:[Ie.axisX+.5,8,Ie.gateZ],fly:!1},matsuri:{eye:[Le.x-28,24,Le.z+28],target:[Le.x,8,Le.z],walk:[Le.x+.5,2,Le.maxZ-2.5],look:[Le.x+.5,7,Le.z],fly:!1},onsen:{eye:[Pe.maxX+23,43,Pe.maxZ+19],target:[Pe.pool.x-11,4,Pe.pool.z+11],walk:[Pe.entrance.x+.5,2,Pe.entrance.z+7.5],look:[Pe.entrance.x+.5,6.6,Pe.entrance.z],fly:!1},hanamachi:{eye:[Ut.x-62,58,lt.center+2],target:[Ut.x-24,5,Ut.minZ-7],walk:[Ut.x+.5,2,Ut.gates[0]-1.5],look:[Ut.x+.5,6,Ut.frontZ],fly:!1},castle:{eye:[ye.x+52,43,ye.z-46],target:[ye.x,15,ye.z],walk:[ye.x+.5,2,ye.minZ+1.5],look:[ye.x+.5,18,ye.z],fly:!1},train:{eye:[Ue.station.minX-35,31,-32],target:[lt.center,Ue.railY+2,Ue.station.minZ],walk:[lt.center+.5,Ue.railY+4,Ue.station.minZ+1.5],look:[lt.center+10,Ue.railY+2,Ue.tracks[0].z],fly:!0},river:{eye:[Ct.maxX-3,38,Ct.taikobashi.centerZ+27],target:[(Ct.minX+Ct.maxX)/2,7,(lt.center+Ct.taikobashi.centerZ)/2],walk:[Ct.bankX-1.5,2,Ct.taikobashi.centerZ-7.5],look:[Ct.minX+10.5,5,Ct.taikobashi.centerZ],fly:!1}};function $2(n){return n!==void 0&&Object.hasOwn(Gs,n)}const Te={night:{top:592924,horizon:2827080,fog:1578799,sky:9415148,ground:3618910,key:11585279,density:.0022,ambient:.44,sun:1.54,glow:2.55,bloom:.56,bloomThreshold:.96,bloomRadius:.42,pools:1.13,stars:1,exposure:1.1,gi:1.52,sunOffset:[-126,104,72],rimColor:5143295,rim:.58,shafts:.07,shaftColor:8558847,moon:1,cityLights:1,gradeTint:16379647,shadowTint:790566,saturation:1.15,contrast:1.07},dusk:{top:2896988,horizon:15107174,fog:9395571,sky:10267100,ground:5588574,key:16759427,density:.0019,ambient:.86,sun:4.15,glow:2.2,bloom:.46,bloomThreshold:.9,bloomRadius:.4,pools:.66,stars:.24,exposure:1.06,gi:.85,sunOffset:[-168,46,84],rimColor:10383064,rim:.62,shafts:.22,shaftColor:16759922,moon:0,cityLights:.53,gradeTint:16773344,shadowTint:1774116,saturation:1.12,contrast:1.05},day:{top:4951764,horizon:14214901,fog:12176608,sky:14478591,ground:10065579,key:16773590,density:.0013,ambient:1.16,sun:4,glow:1.05,bloom:.16,bloomThreshold:1.05,bloomRadius:.26,pools:.1,stars:0,exposure:1.02,gi:.22,sunOffset:[-122,134,68],rimColor:9225471,rim:.64,shafts:.1,shaftColor:16770234,moon:0,cityLights:.1,gradeTint:16776180,shadowTint:1054758,saturation:1.05,contrast:1.03}},qc=new k(.36,.36,-.86).normalize(),J2=[{position:[lt.center-.5,8,lt.center+1.5],color:16415172,power:145,distance:24},{position:[Yt.x+.5,Yt.mainDeckY-1,Yt.z+5],color:16755810,power:152,distance:19},{position:[Ie.axisX+3,11,Ie.pagodaZ+9],color:16750682,power:140,distance:26},{position:[Le.x+.5,8,Le.z+1],color:16757624,power:105,distance:24},{position:[Pe.pool.x,4,Pe.pool.z],color:10349527,power:28,distance:14},{position:[ye.x+2,14,ye.z-10],color:16768177,power:130,distance:29}];function au(n){const t=n%Ni+.5-Ni/2,e=Math.floor(n/Ni)+.5-gc/2;return t*t+e*e}const lu=Array.from({length:Or},(n,t)=>t).sort((n,t)=>au(n)-au(t)),Q2=14,tM=6,cu=1.53,hu=1.73,Li=.27,eM=8,nM=Ee+12,Qi=1e-4,iM=new Set(["KeyW","KeyA","KeyS","KeyD","Space","ShiftLeft","ShiftRight","KeyF"]);function fl(n,t,e){return e>0?(n+1-t)/e:e<0?(n-t)/e:1/0}function sM(n,t,e){let i=Math.floor(t.x),s=Math.floor(t.y),o=Math.floor(t.z),r=fl(i,t.x,e.x),l=fl(s,t.y,e.y),a=fl(o,t.z,e.z);const c=Math.sign(e.x),f=Math.sign(e.y),h=Math.sign(e.z),u=Math.abs(1/e.x),g=Math.abs(1/e.y),m=Math.abs(1/e.z);let v=0,d=null;for(;v<=eM;){if(Ye(n,i,s,o)!==_.Air)return{block:{x:i,y:s,z:o},previous:d};d={x:i,y:s,z:o},r<=l&&r<=a?(i+=c,v=r,r+=u):l<=a?(s+=f,v=l,l+=g):(o+=h,v=a,a+=m)}return null}function oM(){const n={top:{value:new At(Te.night.top)},horizon:{value:new At(Te.night.horizon)},fog:{value:new At(Te.night.fog)},sunDir:{value:new k(...Te.night.sunOffset).normalize()},moonDir:{value:qc},nightMix:{value:Te.night.moon},cityLights:{value:Te.night.cityLights},stars:{value:1},time:{value:0},rain:{value:0}},t=`
    varying vec3 vDirection;
    void main() {
      vDirection = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,e=`
    varying vec3 vDirection;
    uniform vec3 top;
    uniform vec3 horizon;
    uniform vec3 fog;
    uniform vec3 sunDir;
    uniform vec3 moonDir;
    uniform float nightMix;
    uniform float cityLights;
    uniform float stars;
    uniform float time;
    uniform float rain;

    float skyHash(float n) { return fract(sin(n) * 43758.5453); }
    float skyNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(skyHash(i.x + i.y * 57.0), skyHash(i.x + 1.0 + i.y * 57.0), u.x),
        mix(skyHash(i.x + (i.y + 1.0) * 57.0), skyHash(i.x + 1.0 + (i.y + 1.0) * 57.0), u.x),
        u.y
      );
    }

    float skyFbm(vec2 p) {
      return skyNoise(p) * 0.57 + skyNoise(p * 2.13 + 9.4) * 0.28 + skyNoise(p * 4.37 - 3.2) * 0.15;
    }

    float fujiHeight(float delta) {
      float flank = exp(-max(0.0, abs(delta) - 0.038) * 6.6);
      float crater = (delta + 0.006) / 0.018;
      float caldera = exp(-crater * crater);
      return max(0.0, (flank - 0.072) * 0.108 - caldera * 0.0046);
    }

    float skylineHeight(vec2 column, float cluster, float nearLayer) {
      float id = column.x;
      float seed = skyHash(id * 19.13 + nearLayer * 43.0);
      float arch = skyHash(id * 31.71 + nearLayer * 17.3 + 5.1);
      float gap = step(0.11, skyHash(id * 11.37 + nearLayer * 71.0));
      float width = mix(0.24, 0.49, skyHash(id * 5.78 + 4.2));
      float body = (1.0 - smoothstep(width - 0.035, width, abs(column.y))) * gap;
      float tower = mix(0.008, 0.031, pow(seed, 0.85) * cluster);
      float crown = 0.0;
      if (arch > 0.92) {
        // Rare slender Tokyo broadcast / needle spire crown.
        crown = (1.0 - smoothstep(0.010, 0.028, abs(column.y))) * 0.012;
      } else if (arch > 0.78) {
        // Modern slanted architectural roof wedge.
        float dir = arch > 0.85 ? 1.0 : -1.0;
        crown = clamp((column.y * dir + width) / max(2.0 * width, 0.1), 0.0, 1.0) * 0.0075;
      } else if (arch > 0.56) {
        // Asymmetric single-side setback penthouse.
        float shift = arch > 0.67 ? 0.10 : -0.10;
        crown = (1.0 - smoothstep(width * 0.48, width * 0.56, abs(column.y - shift))) * 0.0055;
      } else if (seed > 0.62) {
        // Low flat mechanical penthouse box.
        crown = (1.0 - smoothstep(width * 0.54, width * 0.60, abs(column.y))) * 0.0024;
      }
      return body * mix(tower * 0.56, tower + crown, nearLayer);
    }

    void main() {
      vec3 direction = normalize(vDirection);
      float height = smoothstep(-0.08, 0.68, direction.y);
      vec3 color = mix(horizon, top, height);

      // Mie glow around sun/moon axis
      float sunDot = max(0.0, dot(direction, normalize(mix(sunDir, moonDir, nightMix))));
      vec3 sunGlow = mix(vec3(1.0, 0.62, 0.38), vec3(0.45, 0.56, 0.92), nightMix);
      color += sunGlow * pow(sunDot, 7.0) * (0.28 * (1.0 - rain * 0.6));

      // Drifting upper atmosphere clouds
      if (direction.y > 0.02) {
        vec2 cloudUv = direction.xz / (direction.y + 0.22) * 1.45 + vec2(time * 0.008, -time * 0.004);
        float c = skyNoise(cloudUv * 2.2) * 0.6 + skyNoise(cloudUv * 4.7 + 3.1) * 0.4;
        float cloudMask = smoothstep(0.50 - rain * 0.16, 0.84, c) * smoothstep(0.02, 0.28, direction.y) * (1.0 - smoothstep(0.22, 0.85, direction.y));
        vec3 cloudCol = mix(horizon * 1.15, vec3(0.95, 0.88, 0.92), 0.35 + 0.45 * pow(sunDot, 3.0));
        color = mix(color, cloudCol, cloudMask * (0.36 + 0.24 * rain));
      }

      // Stars & crescent moon glow
      vec3 cell = floor(direction * 172.0);
      float starNoise = fract(sin(dot(cell, vec3(43.73, 81.41, 21.37))) * 43758.5453);
      float star = step(0.9980, starNoise) * smoothstep(0.04, 0.48, direction.y);
      float moonDistance = length(direction - moonDir);
      float halo = max(0.0, 0.14 - moonDistance) * 0.52;
      float disc = 1.0 - smoothstep(0.020, 0.023, moonDistance);
      color += vec3(0.68, 0.80, 1.0) * (star * 0.26 * stars + (halo + disc * 0.62) * nightMix) * (1.0 - rain * 0.85);

      float elevation = direction.y;
      float edge = clamp(fwidth(elevation), 0.0006, 0.006);
      if (elevation > -0.04 && elevation < 0.115) {
        float az = atan(direction.z, direction.x);
        float delta = mod(az + 1.04 + 3.14159, 6.28318) - 3.14159;
        float summit = fujiHeight(delta);
        if (elevation < summit + edge && summit > 0.0) {
          float slope = (fujiHeight(delta + 0.004) - fujiHeight(delta - 0.004)) / 0.008;
          float relief = skyFbm(vec2(delta * 89.0 + abs(delta) * elevation * 270.0, elevation * 31.0));
          vec3 front = vec3(-0.506, 0.0, 0.862);
          vec3 along = vec3(0.862, 0.0, 0.506);
          vec3 ridgeNormal = normalize(front * 0.63 + vec3(0.0, 0.74, 0.0) + along * (-slope * 1.65 + (relief - 0.5) * 0.8));
          float sunward = smoothstep(0.17, 0.94, dot(ridgeNormal, sunDir));
          vec3 rockShade = mix(vec3(0.10, 0.092, 0.18), vec3(0.028, 0.023, 0.062), nightMix);
          vec3 rockLight = mix(vec3(0.37, 0.18, 0.21), vec3(0.085, 0.085, 0.17), nightMix);
          vec3 rock = mix(rockShade, rockLight, sunward * 0.72) * (0.78 + relief * 0.44);
          float snowEdge = 0.064 + abs(delta) * 0.048 + (relief - 0.5) * 0.021;
          float snow = smoothstep(snowEdge - 0.002, snowEdge + 0.003, elevation);
          vec3 snowShade = mix(vec3(0.28, 0.31, 0.50), vec3(0.105, 0.13, 0.25), nightMix);
          vec3 snowLight = mix(vec3(0.93, 0.68, 0.56), vec3(0.29, 0.36, 0.55), nightMix);
          vec3 mountain = mix(rock, mix(snowShade, snowLight, sunward), snow);
          float mountainMask = (1.0 - smoothstep(summit - edge, summit + edge, elevation)) * smoothstep(-0.014, 0.033, elevation);
          color = mix(color, mix(mountain, fog, rain * 0.38), mountainMask);
        }

        vec2 columns = (az + 3.14159) / 6.28318 * vec2(188.0, 126.0) + vec2(0.5, 0.1);
        vec2 ids = mod(floor(columns), vec2(188.0, 126.0));
        vec2 local = fract(columns) - 0.5;
        float cluster = 0.42 + 0.58 * skyNoise(vec2(ids.y * 0.14, 2.3));
        float farRoof = skylineHeight(vec2(ids.x, local.x), 0.9, 0.0);
        float nearRoof = skylineHeight(vec2(ids.y, local.y), cluster, 1.0);
        float farMask = (1.0 - smoothstep(farRoof - edge * 1.6, farRoof + edge * 1.6, elevation)) * smoothstep(-0.022, 0.004, elevation);
        float nearMask = (1.0 - smoothstep(nearRoof - edge, nearRoof + edge, elevation)) * smoothstep(-0.017, 0.001, elevation);
        color = mix(color, mix(fog, top, 0.30), farMask * 0.62);

        vec2 windows = vec2((local.y + 0.5) * 4.5, elevation * 330.0);
        vec2 windowDist = abs(fract(windows) - 0.5);
        float winSeed = skyHash(ids.y * 29.7 + floor(windows.x) * 13.1 + floor(windows.y) * 5.3);
        float lit = step(0.68, winSeed);
        float dots = (1.0 - smoothstep(0.10, 0.28, windowDist.x)) * (1.0 - smoothstep(0.12, 0.38, windowDist.y));
        float windowMask = lit * dots * smoothstep(0.003, 0.008, elevation) * (1.0 - smoothstep(nearRoof - 0.005, nearRoof - 0.002, elevation));
        vec3 winTint = mix(vec3(0.95, 0.58, 0.28), vec3(0.62, 0.80, 1.0), step(0.88, winSeed));
        vec3 buildings = mix(fog * 0.72, top * 0.56, 0.42) + winTint * windowMask * cityLights * 0.28;
        color = mix(color, buildings, nearMask * (0.86 - rain * 0.42));
      }

      // The mist only covers the narrow band where the bay meets the sky.
      float lower = 1.0 - smoothstep(-0.048, 0.019, elevation);
      color = mix(color, fog, lower);

      gl_FragColor = vec4(color, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,i=new Ke({uniforms:n,side:cn,depthWrite:!1,fog:!1,vertexShader:t,fragmentShader:e}),s=new Ne(new na(560,40,24),i);s.renderOrder=-100,s.frustumCulled=!1;const o=new Qu,r=new Ne(new na(20,24,16),i);return o.add(r),{mesh:s,uniforms:n,probeScene:o}}function rM(n){const t=document.createElement("canvas");t.width=256,t.height=48;const e=t.getContext("2d");e&&(e.fillStyle="#121529",e.fillRect(3,4,250,40),e.strokeStyle=`#${n.color.toString(16).padStart(6,"0")}`,e.lineWidth=2,e.strokeRect(3,4,250,40),e.fillStyle="#f2edf8",e.font='600 23px "Segoe UI", "Microsoft YaHei", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n.name,128,24,231));const i=new Nc(t);i.colorSpace=an,i.magFilter=hn,i.minFilter=hn,i.generateMipmaps=!1;const s=new i0(new td({map:i,transparent:!0,depthWrite:!1,toneMapped:!1}));return s.scale.set(2.7,.51,1),s}function aM(){const n={uTime:{value:0},uSkyTop:{value:new At(Te.night.top)},uSkyHorizon:{value:new At(Te.night.horizon)},uFogColor:{value:new At(Te.night.fog)},uSunColor:{value:new At(Te.night.key)},uSunDir:{value:new k(...Te.night.sunOffset).normalize()},uMoonDir:{value:qc},uFogDensity:{value:Te.night.density},uNightMix:{value:Te.night.moon},uCityLights:{value:Te.night.cityLights},uRain:{value:0}},t=new Ke({uniforms:n,fog:!1,vertexShader:`
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec3 vWorldPos;
      uniform float uTime;
      uniform vec3 uSkyTop;
      uniform vec3 uSkyHorizon;
      uniform vec3 uFogColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform vec3 uMoonDir;
      uniform float uFogDensity;
      uniform float uNightMix;
      uniform float uCityLights;
      uniform float uRain;

      float oceanHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float oceanNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(oceanHash(i), oceanHash(i + vec2(1.0, 0.0)), u.x),
          mix(oceanHash(i + vec2(0.0, 1.0)), oceanHash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float oceanHeight(vec2 p, float detailFade) {
        mat2 rot1 = mat2(0.80, -0.60, 0.60, 0.80);
        mat2 rot2 = mat2(-0.42, 0.91, -0.91, -0.42);
        vec2 q1 = p * 0.036 + vec2(uTime * 0.14, -uTime * 0.09);
        vec2 q2 = (rot1 * p) * 0.095 + vec2(-uTime * 0.26, uTime * 0.19);
        vec2 q3 = (rot2 * p) * 0.24 + vec2(uTime * 0.48, uTime * 0.34);
        float h = (oceanNoise(q1) - 0.5) * 0.46;
        h += (oceanNoise(q2) - 0.5) * 0.24 * detailFade;
        h += (oceanNoise(q3) - 0.5) * (0.10 + 0.05 * uRain) * detailFade * detailFade;
        return h;
      }

      float glitter(vec3 n, vec3 viewDir, vec3 lightDir, float roughness, float microBreak) {
        vec3 halfDir = normalize(viewDir + lightDir);
        float alignment = max(dot(n, halfDir), 0.0);
        vec2 bearing = normalize(-viewDir.xz + vec2(0.00001));
        vec2 lightBearing = normalize(lightDir.xz);
        float path = pow(max(dot(bearing, lightBearing), 0.0), 42.0);
        float core = pow(alignment, roughness * 4.4) * (0.35 + 1.25 * microBreak);
        float skirt = pow(alignment, roughness * 0.72) * 0.12;
        return (core + skirt) * (0.10 + 0.90 * path);
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float dist = length(cameraPosition - vWorldPos);
        float aa = 1.0 - smoothstep(160.0, 620.0, dist);
        float eps = mix(0.95, 2.2, smoothstep(120.0, 520.0, dist));
        float hC = oceanHeight(p, aa);
        float hX = oceanHeight(p + vec2(eps, 0.0), aa);
        float hZ = oceanHeight(p + vec2(0.0, eps), aa);
        vec2 slope = vec2(hX - hC, hZ - hC) / eps * (0.58 + 0.22 * aa);
        vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));

        vec3 v = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(0.0, dot(n, v)), 4.2);
        vec3 reflDir = reflect(-v, n);
        vec3 deepWater = mix(vec3(0.026, 0.072, 0.118), vec3(0.009, 0.017, 0.041), uNightMix);
        vec3 reflSky = mix(uSkyHorizon, uSkyTop, smoothstep(0.05, 0.78, reflDir.y));
        vec3 color = mix(deepWater, reflSky, 0.14 + 0.66 * fresnel);

        float microBreak = oceanNoise(p * 0.42 + slope * 14.0 + vec2(uTime * 0.7, -uTime * 0.5));
        float sunGlitter = glitter(n, v, uSunDir, 56.0, microBreak) * (1.0 - uNightMix);
        float moonGlitter = glitter(n, v, uMoonDir, 44.0, microBreak) * uNightMix;
        vec3 glitterColor = uSunColor * vec3(1.35, 0.96, 0.54) * sunGlitter + vec3(0.46, 0.62, 0.95) * moonGlitter * 0.72;
        color += glitterColor * (1.0 - uRain * 0.72);

        // Ground the diorama island with shoreline shadow and soft close-range city bounce.
        vec2 halfCity = vec2(${(Rt*.5).toFixed(1)}, ${(zt*.5).toFixed(1)});
        vec2 outside = max(abs(p - halfCity) - halfCity, 0.0);
        float rimDist = length(outside);
        float plinthAo = smoothstep(0.0, 5.2, rimDist);
        color *= mix(0.42, 1.0, plinthAo);
        if (rimDist < 42.0) {
          float rimFalloff = exp(-rimDist * 0.095) * (1.0 - smoothstep(26.0, 42.0, rimDist));
          float shimmer = oceanNoise(p * 0.16 + slope * 18.0 + vec2(0.0, uTime * 0.55));
          float warmCool = oceanNoise(p * 0.055 + 3.1);
          vec3 cityTint = mix(vec3(0.88, 0.48, 0.22), vec3(0.30, 0.50, 0.88), smoothstep(0.32, 0.72, warmCool));
          color += cityTint * rimFalloff * (0.45 + 0.75 * shimmer) * uCityLights * (0.14 + 0.28 * fresnel);
        }

        float fogAmt = 1.0 - exp(-pow(dist * uFogDensity, 1.65));
        color = mix(color, uFogColor, clamp(fogAmt, 0.0, 1.0));
        gl_FragColor = vec4(color, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),e=new Ne(new ho(1800,1800),t);return e.rotation.x=-Math.PI/2,e.position.set(Rt/2,-2.88,zt/2),e.renderOrder=-20,{mesh:e,uniforms:n}}class lM{constructor(t,e,i){if(this.onEdit=i,this.container=t,this.baseWorld=e.slice(),this.world=e,this.cityProps=new Qx(e),this.lightField=new e2(e),this.shaderUniforms=n2(this.materials,this.lightField),this.renderer=new ex({antialias:!0,powerPreference:"high-performance"}),dx(Math.min(8,this.renderer.capabilities.getMaxAnisotropy())),px(this.renderer.getContext()),this.renderer.outputColorSpace=an,this.renderer.toneMapping=yc,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=bu,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.canvas.tabIndex=-1,this.canvas.setAttribute("aria-label","可互动的体素东京三维城市"),t.append(this.canvas),this.renderer.extensions.has("EXT_color_buffer_float")||this.renderer.extensions.has("EXT_color_buffer_half_float")){const r=this.renderer.getContext(),a=(typeof WebGL2RenderingContext<"u"&&r instanceof WebGL2RenderingContext?r.getInternalformatParameter(r.RENDERBUFFER,r.RGBA16F,r.SAMPLES):null)?.find(f=>f<=4)??0,c=new Dn(1,1,{type:Qn,samples:a});this.composer=new Nx(this.renderer,c),this.composer.addPass(new kx(this.scene,this.camera)),this.bloom=new oo(new yt(1,1),Te.night.bloom,Te.night.bloomRadius,Te.night.bloomThreshold),this.composer.addPass(this.bloom),this.composer.addPass(new Ox),this.postfx=S2(),this.composer.addPass(this.postfx.tiltShiftH),this.composer.addPass(this.postfx.tiltShiftVGrade)}else this.composer=null,this.bloom=null,this.postfx=null;this.microCity=this.createMicroLayer(),this.rebuildSkyEnvMap(this.atmosphere.timeOfDay),this.scene.fog=this.fog,this.sun.castShadow=!0,this.sun.shadow.mapSize.set(4096,4096),Object.assign(this.sun.shadow.camera,{left:-115,right:115,top:115,bottom:-115,near:10,far:420}),this.sun.shadow.camera.updateProjectionMatrix(),this.sun.shadow.bias=-24e-5,this.sun.shadow.normalBias=.032,this.rimLight.castShadow=!1,this.rimLight.target=this.sun.target,this.scene.add(this.hemisphere,this.sun,this.sun.target,this.rimLight,this.sky.mesh,this.ocean.mesh,this.city.root,this.cityProps.root,this.microCity.root);for(const{light:r}of this.lightPools)this.scene.add(r);this.addDioramaBase();const o=new ti(1.015,1.015,1.015);this.highlight=new l0(new c0(o),new nd({color:16764135,transparent:!0,opacity:.9})),o.dispose(),this.highlight.visible=!1,this.highlight.renderOrder=4,this.scene.add(this.highlight),this.camera.position.copy(this.orbitEye),this.controls=new vx(this.camera,this.canvas),this.controls.target.copy(this.orbitTarget),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.rotateSpeed=.63,this.controls.zoomSpeed=.85,this.controls.panSpeed=.72,this.controls.minDistance=6,this.controls.maxDistance=420,this.controls.maxPolarAngle=Math.PI*.495,this.controls.update(),this.updateShadowFocus(),this.applyLighting(1),this.bindInput(),this.resize(t),window.addEventListener("resize",()=>this.resize(t)),this.renderer.setAnimationLoop(r=>this.frame(r))}scene=new Qu;camera=new Mn(43,1,.12,1100);renderer;composer;bloom;postfx;controls;sky=oM();ocean=aM();fog=new Lc(Te.night.fog,Te.night.density);hemisphere=new u0;sun=new of;rimLight=new of;lightPools=J2.map(({position:t,color:e,distance:i,power:s})=>{const o=new p0(e,0,i,2);return o.position.set(...t),{light:o,power:s}});lightColor=new At;tempVec=new k;city=new Vx;cityProps;shaftDir=new k;sunScreenPos=new yt(.5,.5);shaftStrength=0;materials=E2();lightField;shaderUniforms;chunks=new Map;pendingChunks=new Set(lu);dirtyChunks=new Set;visitors=new Map;droneCube=new ti(1,1,1);droneTrim=new nc({color:2438731});highlight;explorer=new k(Yn.x,Yn.y,Yn.z);viewDirection=new k;orbitEye=new k(...Gs.overview.eye);orbitTarget=new k(...Gs.overview.target);keys=new Set;baseWorld;world;microCity;skyEnvTarget=null;envTimeOfDay=null;quality="high";container=null;introPlayed=!1;shadowRadius=115;atmosphere={..._u};currentMode="orbit";selectedBlock=mc[0];transition=null;drag=null;yaw=Yn.yaw;pitch=0;flying=!1;verticalSpeed=0;jumpQueued=!1;lastFrame=0;frames=0;frameTime=0;elapsed=0;fps=0;get mode(){return this.currentMode}get isFlying(){return this.flying}get canvas(){return this.renderer.domElement}get loadedChunks(){return this.chunks.size}get pose(){const{x:t,y:e,z:i}=this.explorer;return{x:t,y:e,z:i,yaw:this.yaw,mode:this.currentMode}}setMode(t){if(this.currentMode===t){t==="explore"&&this.lockPointer();return}this.keys.clear(),this.jumpQueued=!1,this.drag=null,this.transition=null,this.currentMode=t,this.controls.enabled=t==="orbit",t==="explore"?(this.orbitEye.copy(this.camera.position),this.orbitTarget.copy(this.controls.target),this.positionExplorerCamera(),this.lockPointer()):(this.releasePointer(),this.camera.position.copy(this.orbitEye),this.controls.target.copy(this.orbitTarget),this.controls.update(),this.highlight.visible=!1),this.updateProjection()}releasePointer(){document.pointerLockElement===this.canvas&&document.exitPointerLock(),this.keys.clear(),this.jumpQueued=!1}lockPointer(){if(this.canvas.focus({preventScroll:!0}),document.pointerLockElement!==this.canvas)try{Promise.resolve(this.canvas.requestPointerLock()).catch(()=>{})}catch{}}showLandmark(t){const e=Gs[t];if(this.currentMode==="explore"){this.explorer.set(...e.walk);const i=this.viewDirection.set(...e.look).sub(this.explorer);i.y-=cu,this.yaw=Math.atan2(-i.x,-i.z),this.pitch=Math.atan2(i.y,Math.hypot(i.x,i.z)),this.verticalSpeed=0,this.flying=e.fly,this.positionExplorerCamera();return}this.transition={fromEye:this.camera.position.clone(),fromTarget:this.controls.target.clone(),eye:new k(...e.eye),target:new k(...e.target),elapsed:0},this.controls.enabled=!1}setAtmosphere(t){this.atmosphere={...t},this.rebuildSkyEnvMap(this.atmosphere.timeOfDay)}setQuality(t){if(this.quality===t)return;this.quality=t;const e=this.sun.shadow,i=t==="high"?4096:1024;e.mapSize.set(i,i),e.map?.dispose(),e.map=null,e.mapPass?.dispose(),e.mapPass=null,this.renderer.shadowMap.needsUpdate=!0,this.shaderUniforms.uCityWeathering.value=t==="high"?1:0,this.container&&this.resize(this.container)}playIntroReveal(){this.introPlayed||this.currentMode!=="orbit"||this.transition||(this.introPlayed=!0,this.camera.position.set(-124,276,408),this.controls.target.set(Rt/2,16,zt/2),this.transition={fromEye:this.camera.position.clone(),fromTarget:this.controls.target.clone(),eye:new k(...Gs.overview.eye),target:new k(...Gs.overview.target),elapsed:0},this.controls.enabled=!1)}selectBlock(t){this.selectedBlock=t}replaceWorld(t){const e=this.world;if(this.world=t,e!==t&&t.some((i,s)=>i!==e[s])){this.microCity.syncEdits(t),this.cityProps.rebuild(t),this.lightField.rebuild(t),this.renderer.shadowMap.needsUpdate=!0,this.dirtyChunks.clear(),this.pendingChunks.clear();for(const i of lu)this.pendingChunks.add(i)}}updateBlock({x:t,y:e,z:i},s){if(!fs(t,e,i))return;const o=Se(t,e,i),r=this.world[o];if(r===s)return;this.world[o]=s,this.lightField.updateRegion(this.world,t,e,i);const l=this.cityProps.updateBlock(this.world,o);(this.microCity.updateEdit(o,s)||l)&&(this.renderer.shadowMap.needsUpdate=!0);const c=[r,s,Ye(this.world,t,e-1,i)].some(m=>m===_.RoofTile||m===_.DarkSteel)?R2:2,f=Math.max(0,Math.floor((t-c)/wn)),h=Math.min(Ni-1,Math.floor((t+c)/wn)),u=Math.max(0,Math.floor((i-c)/wn)),g=Math.min(gc-1,Math.floor((i+c)/wn));for(let m=u;m<=g;m++)for(let v=f;v<=h;v++){const d=v+m*Ni;this.pendingChunks.delete(d),this.dirtyChunks.add(d)}}syncVisitors(t,e){const i=new Set;for(const s of t){if(s.id===e)continue;i.add(s.id);const o=this.visitors.get(s.id);o?o.player=s:this.addVisitor(s)}for(const[s,o]of this.visitors)i.has(s)||(o.label.material.map?.dispose(),o.label.material.dispose(),o.tint.dispose(),o.model.removeFromParent(),this.visitors.delete(s))}addDioramaBase(){const t=(e,i,s,o,r=.42,l=.24)=>{const a=new Ne(new ti(Rt+e,s,zt+e),new Bi({color:o,roughness:r,metalness:l}));a.position.set(Rt/2,i,zt/2),a.receiveShadow=!0,this.scene.add(a)};t(.2,-.68,1.36,1382178,.46,.22),t(.75,-1.48,.2,13214812,.34,.72),t(1.3,-2.06,.96,1119004,.4,.28),t(1.7,-2.68,.28,2500922,.48,.3)}bindInput(){const t=this.canvas,e=()=>{this.currentMode!=="orbit"||!this.transition||(this.transition=null,this.controls.enabled=!0)};t.addEventListener("pointerdown",e,!0),t.addEventListener("wheel",e,{capture:!0,passive:!0}),t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("pointerdown",i=>{this.currentMode!=="explore"||i.button!==0&&i.button!==2||(i.preventDefault(),t.focus({preventScroll:!0}),document.pointerLockElement===t?this.edit(i.button):(this.drag={pointerId:i.pointerId,button:i.button,x:i.clientX,y:i.clientY,travel:0},t.setPointerCapture(i.pointerId)))}),t.addEventListener("pointermove",i=>{const s=this.drag;if(!s||i.pointerId!==s.pointerId||this.currentMode!=="explore")return;const o=i.clientX-s.x,r=i.clientY-s.y;s.x=i.clientX,s.y=i.clientY,s.travel+=Math.hypot(o,r),s.travel>4&&this.turn(o,r)}),t.addEventListener("pointerup",i=>{const s=this.drag;!s||s.pointerId!==i.pointerId||(this.drag=null,s.travel<=4&&this.edit(s.button))}),t.addEventListener("lostpointercapture",()=>{this.drag=null}),document.addEventListener("mousemove",i=>{this.currentMode==="explore"&&document.pointerLockElement===t&&this.turn(i.movementX,i.movementY)}),document.addEventListener("pointerlockchange",()=>{this.drag=null,this.currentMode==="orbit"&&this.releasePointer()}),window.addEventListener("keydown",i=>{const s=i.target;this.currentMode!=="explore"||!iM.has(i.code)||s instanceof HTMLElement&&(s.isContentEditable||s.matches("input, textarea, select, button, summary"))||(i.preventDefault(),i.code==="KeyF"&&!i.repeat&&(this.flying=!this.flying,this.verticalSpeed=0),i.code==="Space"&&!i.repeat&&(this.jumpQueued=!0),this.keys.add(i.code))}),window.addEventListener("keyup",i=>this.keys.delete(i.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.jumpQueued=!1})}resize(t){const e=Math.max(1,t.clientWidth),i=Math.max(1,t.clientHeight),s=this.quality==="low"?1:e<700?1.25:1.5,o=Math.min(window.devicePixelRatio||1,s);this.camera.aspect=e/i,this.updateProjection(),this.renderer.setPixelRatio(o),this.renderer.setSize(e,i,!1),this.quality==="high"&&this.composer&&(this.composer.setPixelRatio(o),this.composer.setSize(e,i),this.postfx?.setSize(e*o,i*o))}updateProjection(){this.camera.fov=this.currentMode==="explore"?63:43+Math.min(30,Math.max(0,1-this.camera.aspect)*61),this.camera.updateProjectionMatrix()}rebuildSkyEnvMap(t){if(!this.composer||this.envTimeOfDay===t)return;this.envTimeOfDay=t;const e=Te[t],i=this.sky.uniforms.top.value.clone(),s=this.sky.uniforms.horizon.value.clone(),o=this.sky.uniforms.fog.value.clone(),r=this.sky.uniforms.sunDir.value.clone(),l=this.sky.uniforms.nightMix.value,a=this.sky.uniforms.cityLights.value,c=this.sky.uniforms.stars.value;this.sky.uniforms.top.value.setHex(e.top),this.sky.uniforms.horizon.value.setHex(e.horizon),this.sky.uniforms.fog.value.setHex(e.fog),this.sky.uniforms.sunDir.value.set(...e.sunOffset).normalize(),this.sky.uniforms.nightMix.value=e.moon,this.sky.uniforms.cityLights.value=e.cityLights,this.sky.uniforms.stars.value=e.stars;const f=new ic(this.renderer),h=f.fromScene(this.sky.probeScene,.04);f.dispose(),this.sky.uniforms.top.value.copy(i),this.sky.uniforms.horizon.value.copy(s),this.sky.uniforms.fog.value.copy(o),this.sky.uniforms.sunDir.value.copy(r),this.sky.uniforms.nightMix.value=l,this.sky.uniforms.cityLights.value=a,this.sky.uniforms.stars.value=c,this.skyEnvTarget?.dispose(),this.skyEnvTarget=h,this.materials.transparent.envMap=h.texture,this.materials.transparent.envMapIntensity=.65,this.materials.opaque.envMap=h.texture,this.materials.opaque.envMapIntensity=this.atmosphere.weather==="rain"?.48:.22,this.microCity.glass.envMap=h.texture,this.microCity.glass.envMapIntensity=.62}applyLighting(t){const e=Te[this.atmosphere.timeOfDay],i=this.atmosphere.weather==="rain",s=this.quality==="low",o=(m,v)=>{m.lerp(this.lightColor.setHex(v),t)},r=i&&this.atmosphere.timeOfDay==="day"?6057606:e.top,l=i&&this.atmosphere.timeOfDay==="day"?9807292:e.horizon;o(this.sky.uniforms.top.value,r),o(this.sky.uniforms.horizon.value,l),o(this.sky.uniforms.fog.value,e.fog),o(this.fog.color,e.fog),o(this.hemisphere.color,e.sky),o(this.hemisphere.groundColor,e.ground),o(this.sun.color,e.key),o(this.rimLight.color,e.rimColor),this.sky.uniforms.stars.value=se.lerp(this.sky.uniforms.stars.value,i?0:e.stars,t),this.sky.uniforms.rain.value=se.lerp(this.sky.uniforms.rain.value,i?1:0,t),this.sky.uniforms.nightMix.value=se.lerp(this.sky.uniforms.nightMix.value,e.moon,t),this.sky.uniforms.cityLights.value=se.lerp(this.sky.uniforms.cityLights.value,e.cityLights,t);const a=this.tempVec.set(...e.sunOffset).normalize();this.sky.uniforms.sunDir.value.lerp(a,t).normalize();const c=this.currentMode==="orbit"?this.controls.target:this.explorer,f=this.camera.position.distanceTo(c),h=se.lerp(1,.46,se.clamp((f-80)/240,0,1)),u=(e.density+(i?28e-5:0))*h;this.fog.density=se.lerp(this.fog.density,u,t),this.hemisphere.intensity=se.lerp(this.hemisphere.intensity,e.ambient,t),this.sun.intensity=se.lerp(this.sun.intensity,e.sun*(i?.62:1),t),this.rimLight.intensity=se.lerp(this.rimLight.intensity,e.rim,t);for(const{light:m,power:v}of this.lightPools)m.intensity=se.lerp(m.intensity,v*e.pools,t);const g=se.lerp(this.materials.emissive.color.r,e.glow*(s?.89:1),t);this.materials.emissive.color.setScalar(g),this.microCity.emissive.color.setScalar(g),this.shaderUniforms.uCityGiIntensity.value=se.lerp(this.shaderUniforms.uCityGiIntensity.value,e.gi*(s?.9:1),t),this.shaderUniforms.uCityWetness.value=se.lerp(this.shaderUniforms.uCityWetness.value,i?1:0,t),this.shaderUniforms.uCitySkyTop.value.copy(this.sky.uniforms.top.value),this.shaderUniforms.uCitySkyHorizon.value.copy(this.sky.uniforms.horizon.value),this.materials.opaque.envMapIntensity=se.lerp(this.materials.opaque.envMapIntensity,i?.48:.22,t),this.ocean.uniforms.uSkyTop.value.copy(this.sky.uniforms.top.value),this.ocean.uniforms.uSkyHorizon.value.copy(this.sky.uniforms.horizon.value),this.ocean.uniforms.uFogColor.value.copy(this.fog.color),this.ocean.uniforms.uSunColor.value.copy(this.sun.color),this.ocean.uniforms.uSunDir.value.copy(this.sky.uniforms.sunDir.value),this.ocean.uniforms.uFogDensity.value=this.fog.density,this.ocean.uniforms.uNightMix.value=this.sky.uniforms.nightMix.value,this.ocean.uniforms.uCityLights.value=this.sky.uniforms.cityLights.value,this.ocean.uniforms.uRain.value=this.sky.uniforms.rain.value,this.bloom&&(this.bloom.strength=se.lerp(this.bloom.strength,e.bloom,t),this.bloom.threshold=se.lerp(this.bloom.threshold,e.bloomThreshold,t),this.bloom.radius=se.lerp(this.bloom.radius,e.bloomRadius,t)),this.renderer.toneMappingExposure=se.lerp(this.renderer.toneMappingExposure,e.exposure,t)}turn(t,e){this.yaw=se.euclideanModulo(this.yaw-t*.0025+Math.PI,Math.PI*2)-Math.PI,this.pitch=se.clamp(this.pitch-e*.0025,-1.54,1.54),this.positionExplorerCamera()}blocked(t,e,i){const s=Math.floor(t-Li+Qi),o=Math.floor(t+Li-Qi),r=Math.floor(i-Li+Qi),l=Math.floor(i+Li-Qi);if(s<0||o>=Rt||r<0||l>=zt||e<0||e>nM)return!0;const a=Math.floor(e+Qi),c=Math.min(Ee-1,Math.floor(e+hu-Qi));for(let f=a;f<=c;f++)for(let h=r;h<=l;h++)for(let u=s;u<=o;u++)if(_e[Ye(this.world,u,f,h)].solid)return!0;return!1}moveAxis(t,e){if(e===0)return!0;const i=this.explorer,s=i[t];if(i[t]+=e,!this.blocked(i.x,i.y,i.z))return!0;let o=0,r=1;for(let l=0;l<8;l++){const a=(o+r)/2;i[t]=s+a*e,this.blocked(i.x,i.y,i.z)?r=a:o=a}return i[t]=s+o*e,!1}updateExplorer(t){const e=this.explorer;for(;e.y<Ee&&this.blocked(e.x,e.y,e.z);)e.y=Math.floor(e.y)+1;const i=Number(this.keys.has("KeyW"))-Number(this.keys.has("KeyS")),s=Number(this.keys.has("KeyD"))-Number(this.keys.has("KeyA")),o=(this.flying?8:4.6)*t/(Math.hypot(i,s)||1),r=Math.cos(this.yaw),l=Math.sin(this.yaw);if(this.moveAxis("x",(s*r-i*l)*o),this.moveAxis("z",(-s*l-i*r)*o),this.flying){const c=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");this.moveAxis("y",(Number(this.keys.has("Space"))-Number(c))*t*6.5)}else this.jumpQueued&&this.blocked(e.x,e.y-.06,e.z)&&(this.verticalSpeed=7.25),this.verticalSpeed=Math.max(-16,this.verticalSpeed-20.6*t),this.moveAxis("y",this.verticalSpeed*t)||(this.verticalSpeed=0);this.jumpQueued=!1,this.positionExplorerCamera();const a=this.selection();this.highlight.visible=a!==null,a&&this.highlight.position.set(a.block.x+.5,a.block.y+.5,a.block.z+.5)}positionExplorerCamera(){const{x:t,y:e,z:i}=this.explorer;this.camera.position.set(t,e+cu,i),this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ")}selection(){return sM(this.world,this.camera.position,this.camera.getWorldDirection(this.viewDirection))}edit(t){if(this.currentMode!=="explore")return;const e=this.selection();if(e){if(t===0)this.onEdit(e.block,_.Air);else if(e.previous){const{x:i,y:s,z:o}=e.previous,r=this.explorer;!(i+1>r.x-Li&&i<r.x+Li&&o+1>r.z-Li&&o<r.z+Li&&s+1>r.y+Qi&&s<r.y+hu)&&fs(i,s,o)&&this.onEdit(e.previous,this.selectedBlock)}}}updateOrbit(t){if(this.transition){const e=this.transition;e.elapsed+=t;const i=Math.min(1,e.elapsed/.95),s=i*i*(3-2*i);this.camera.position.lerpVectors(e.fromEye,e.eye,s),this.controls.target.lerpVectors(e.fromTarget,e.target,s),i===1&&(this.transition=null,this.controls.enabled=!0)}this.controls.update()}addVisitor(t){const e=new Hn,i=new Hn,s=new nc({color:t.color,emissive:t.color,emissiveIntensity:.34}),o=(l,a,c)=>{const f=new Ne(this.droneCube,l);f.position.set(...a),f.scale.set(...c),i.add(f)};o(s,[0,0,0],[.68,.46,.5]),o(this.droneTrim,[0,.035,-.275],[.43,.23,.085]),o(s,[0,.03,-.334],[.18,.1,.065]);for(const l of[-1,1])o(this.droneTrim,[l*.48,.025,0],[.36,.1,.19]),o(s,[l*.59,.108,0],[.28,.065,.31]);const r=rM(t);e.add(i,r),e.position.set(t.x,t.y,t.z),this.scene.add(e),this.visitors.set(t.id,{model:e,body:i,label:r,tint:s,player:t,phase:t.color%97/10})}updateVisitors(t){const e=1-Math.exp(-14*t);for(const{model:i,body:s,label:o,player:r,phase:l}of this.visitors.values()){const a=r.mode==="orbit",c=a?Math.cos(this.elapsed*.65+l)*.65:0,f=a?Math.sin(this.elapsed*.65+l)*.65:0;i.position.x=se.lerp(i.position.x,r.x+c,e),i.position.y=se.lerp(i.position.y,r.y,e),i.position.z=se.lerp(i.position.z,r.z+f,e);const h=r.yaw-s.rotation.y;s.rotation.y+=Math.atan2(Math.sin(h),Math.cos(h))*e,s.position.y=(a?1.85:1.22)+Math.sin(this.elapsed*2.4+l)*.18,o.position.y=s.position.y+.61}}hideMicroBlock=(t,e,i,s)=>{const o=Se(t,e,i);return this.world[o]===this.baseWorld[o]&&this.microCity.isHiddenByMicro(t,e,i,s)};createMicroLayer(){const t=x2(this.baseWorld);return t.glass.envMap=this.skyEnvTarget?.texture??null,t.glass.envMapIntensity=.62,t}buildChunks(){const t=performance.now();for(let e=0;e<Q2;e++){const i=this.dirtyChunks.size>0?this.dirtyChunks:this.pendingChunks,s=i.values().next().value;if(s===void 0)return;i.delete(s);const o=j2(this.world,s%Ni,Math.floor(s/Ni),this.materials,this.hideMicroBlock),r=this.chunks.get(s);if(r&&K2(r),this.chunks.set(s,o),this.scene.add(o),this.renderer.shadowMap.needsUpdate=!0,performance.now()-t>=tM)return}}updateShadowFocus(){const t=this.currentMode==="orbit"?this.controls.target:this.explorer,e=Math.round(t.x/2)*2,i=Math.round(t.y/2)*2,s=Math.round(t.z/2)*2,o=this.camera.position.distanceTo(t),r=se.clamp(o*.42,65,178);let l=!1;Math.abs(r-this.shadowRadius)>6&&(this.shadowRadius=r,Object.assign(this.sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r}),this.sun.shadow.camera.updateProjectionMatrix(),l=!0);const[a,c,f]=Te[this.atmosphere.timeOfDay].sunOffset,h=this.sun.target.position;h.x!==e||h.y!==i||h.z!==s||l?(h.set(e,i,s),this.sun.position.set(e+a,i+c,s+f),this.renderer.shadowMap.needsUpdate=!0):(this.sun.position.x!==e+a||this.sun.position.y!==i+c||this.sun.position.z!==s+f)&&(this.sun.position.set(e+a,i+c,s+f),this.renderer.shadowMap.needsUpdate=!0),this.rimLight.position.set(e-a,i+c*.68,s-f)}updateLightShafts(t){if(!this.postfx)return;const e=Te[this.atmosphere.timeOfDay];let i=0;if(this.quality==="high"){this.camera.updateMatrixWorld();const s=this.shaftDir.copy(this.sky.uniforms.sunDir.value).lerp(qc,this.sky.uniforms.nightMix.value).normalize(),o=this.camera.getWorldDirection(this.tempVec).dot(s);if(o>.055){this.tempVec.copy(this.camera.position).addScaledVector(s,400).project(this.camera);const r=this.tempVec.x*.5+.5,l=this.tempVec.y*.5+.5,a=Math.max(-r,r-1,-l,l-1);i=e.shafts*se.smoothstep(o,.055,.27)*(1-se.smoothstep(a,.04,.3))*(this.atmosphere.weather==="rain"?.23:1),this.sunScreenPos.set(r,l)}}this.shaftStrength=se.lerp(this.shaftStrength,i,1-Math.exp(-7*t)),this.postfx.update({sunScreenPos:this.sunScreenPos,shaftStrength:this.shaftStrength,shaftColor:e.shaftColor})}frame(t){const e=this.lastFrame===0?.016666666666666666:(t-this.lastFrame)/1e3;this.lastFrame=t;const i=se.clamp(e,0,.05);if(this.elapsed+=i,this.frames++,this.frameTime+=e,this.frameTime>=.5&&(this.fps=Math.round(this.frames/this.frameTime),this.frames=0,this.frameTime=0),(this.dirtyChunks.size||this.pendingChunks.size)&&this.buildChunks(),this.currentMode==="orbit"?this.updateOrbit(i):this.updateExplorer(i),this.updateShadowFocus(),this.updateVisitors(i),this.city.update(i,this.atmosphere.weather,this.atmosphere.timeOfDay),this.cityProps.update(this.elapsed,this.atmosphere.timeOfDay),this.sky.mesh.position.copy(this.camera.position),this.sky.uniforms.time.value=this.elapsed,this.ocean.uniforms.uTime.value=this.elapsed,this.shaderUniforms.uCityTime.value=this.elapsed,this.applyLighting(1-Math.exp(-4*i)),this.updateLightShafts(i),this.quality==="high"&&this.composer){const s=Te[this.atmosphere.timeOfDay];let o=.48;this.currentMode==="orbit"&&(this.tempVec.copy(this.controls.target).project(this.camera),o=se.clamp(this.tempVec.y*.5+.5,.25,.72));const r=this.camera.position.distanceTo(this.controls.target),l=this.currentMode==="orbit"?se.clamp((r-40)/220,.16,.72):0;this.postfx?.update({focusY:o,blurStrength:l,vignette:.28,chroma:8e-4,grain:.013,saturation:s.saturation,contrast:s.contrast,gradeTint:s.gradeTint,shadowTint:s.shadowTint,time:this.elapsed}),this.composer.render(i)}else this.renderer.render(this.scene,this.camera)}}function xe(n){const t=document.getElementById(n);if(!t)throw new Error(`Missing interface element #${n}`);return t}const jc=xe("hud"),cM=xe("connection"),hM=xe("connection-label"),yd=xe("online-count"),Sd=xe("ping-value"),fM=xe("fps-value"),lc=xe("chunk-progress"),cc=xe("loading-curtain"),uM=xe("loading-fill"),hc=xe("telemetry-toggle"),fu=xe("telemetry-drawer"),Fr=xe("quality-toggle"),dM=xe("quality-label"),pM=xe("rle-ratio"),mM=xe("rle-size"),gM=xe("hotbar"),_M=xe("active-block"),ul=xe("toast"),jo=xe("chat"),vM=xe("chat-form"),Zn=xe("chat-log"),aa=xe("chat-input"),fc=xe("chat-unread"),Kc=[...document.querySelectorAll("button[data-camera]")],ga=[...document.querySelectorAll("button[data-landmark]")].flatMap(n=>{const t=n.dataset.landmark;return $2(t)?[{button:n,landmark:t}]:[]}),bd=[...document.querySelectorAll("button[data-time]")],Td=[...document.querySelectorAll("button[data-weather]")],uu=xe("vertical-help"),Ed=Ip(),$c=window.location.hostname.endsWith(".github.io")||window.location.protocol==="file:",as=new Map,xM=new Intl.DateTimeFormat("zh-CN",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});let le=null,Go=null,si=null,mi=null,Hs={..._u},wd=0,uc=0,du,pu,mu=!1,Ro="high";const Jc={orbit:"overview",explore:"overview"},MM={out_of_bounds:"此位置超出了城市范围。",invalid_block:"此方块不可用。",rate_limited:"建造太快了，稍等一下。"};function Qc(n){window.clearTimeout(pu),ul.textContent=n,ul.hidden=!1,pu=window.setTimeout(()=>{ul.hidden=!0},2750)}function la(n){const t={connecting:"正在连接",online:"联机已连接",offline:"离线预览 · 正在重连",standalone:"独立展陈"};cM.dataset.state=n==="standalone"?"online":n,hM.textContent=t[n]}function th({rawBytes:n,compressedBytes:t,compressionRatio:e}){pM.textContent=`${e.toFixed(1)}×`,mM.textContent=`${(n/1024).toFixed(0)} → ${(t/1024).toFixed(1)} KiB`}function dc(n){Hs={timeOfDay:n.timeOfDay,weather:n.weather},le?.setAtmosphere(Hs),jc.dataset.time=Hs.timeOfDay;for(const t of bd)t.setAttribute("aria-pressed",String(t.dataset.time===Hs.timeOfDay));for(const t of Td)t.setAttribute("aria-pressed",String(t.dataset.weather===Hs.weather))}function Ad(n){(!si||!ms({type:"atmosphere_set",...n}))&&dc({...Hs,...n})}function ms(n){return Go?.readyState!==WebSocket.OPEN?!1:(Go.send(JSON.stringify(n)),!0)}function pc(){yd.textContent=String(as.size),le?.syncVisitors(as.values(),si)}function yM(n){const t=Zn.scrollHeight-Zn.clientHeight-Zn.scrollTop<=20,e=document.createElement("li"),i=document.createElement("span");i.className="chat-sender",i.textContent=n.from,n.color!==null&&(i.style.color=`#${n.color.toString(16).padStart(6,"0")}`);const s=document.createElement("span");s.className="chat-text",s.textContent=n.text;const o=document.createElement("time");o.textContent=xM.format(n.sentAt),e.append(i,s,o),Zn.append(e),Zn.childElementCount>80&&Zn.firstElementChild?.remove(),t&&(Zn.scrollTop=Zn.scrollHeight),jo.open||(fc.textContent=String(++uc>99?"99+":uc),fc.hidden=!1)}function SM(n){switch(n.type){case"welcome":{const t=Uint8Array.from(atob(n.world),i=>i.charCodeAt(0)),e=Hd(t,Ho);if(e.some(i=>!fh(i)))throw new Error("Invalid block in world snapshot");si=n.id,le?.replaceWorld(e),as.clear();for(const i of n.players)as.set(i.id,i);pc(),th(n.metrics),dc(n.atmosphere),la("online"),mi=null,wd=0,ms({type:"ping",sentAt:performance.now()});break}case"players_delta":for(const t of n.removed)as.delete(t);for(const t of n.players)as.set(t.id,t);pc();break;case"block_update":fh(n.blockId)&&le?.updateBlock(n,n.blockId);break;case"block_rejected":Qc(MM[n.reason]??"方块更新未通过。");break;case"atmosphere_update":dc(n);break;case"chat":yM(n);break;case"pong":Sd.textContent=`${Math.max(0,Math.round(performance.now()-n.sentAt))} ms`;break}}function bM(){const n="voxel-tokyo-visitor",t=`访客 ${Math.floor(1e3+Math.random()*9e3)}`;try{const e=sessionStorage.getItem(n);if(e)return e;sessionStorage.setItem(n,t)}catch{}return t}const TM=bM();function Cd(){la("connecting");const n=new URL("/ws",window.location.href);n.protocol=window.location.protocol==="https:"?"wss:":"ws:";const t=new WebSocket(n);Go=t,t.addEventListener("open",()=>ms({type:"join",name:TM})),t.addEventListener("message",e=>{if(typeof e.data=="string")try{const i=JSON.parse(e.data);Od(i)&&typeof i.type=="string"&&SM(i)}catch(i){console.error("Could not apply the server update",i),t.close(4001,"Invalid server update")}}),t.addEventListener("close",()=>{if(Go!==t)return;Go=null,si=null,mi=null,as.clear(),pc(),Sd.textContent="—",la("offline");const e=Math.min(8e3,700*2**wd++);window.setTimeout(Cd,e+Math.random()*200)})}function EM(){if(!si||!le)return;const n=le.pose;mi&&mi.mode===n.mode&&Math.abs(mi.yaw-n.yaw)<.008&&Math.abs(mi.x-n.x)<.012&&Math.abs(mi.y-n.y)<.012&&Math.abs(mi.z-n.z)<.012||ms({type:"move",pose:n})&&(mi=n)}async function wM(){const n=si;if(n)try{const t=await fetch("/api/stats",{cache:"no-store"});if(t.ok){const e=await t.json();si===n&&th(e)}}catch{}}function AM(n,t){if($c){le?.updateBlock(n,t);return}(!si||!ms({type:"block_set",...n,blockId:t}))&&Qc("连接后即可与其他访客一起建造。")}function eh(){const n=le?.isFlying??!1;if(n===du)return;du=n;const t=document.createElement("kbd");if(t.textContent="Space",uu.replaceChildren(t,n?" 上升 / ":" 跳跃"),n){const e=document.createElement("kbd");e.textContent="Shift",uu.append(e," 下降")}}function nh(){const n=Jc[le?.mode??"orbit"];for(const{button:t,landmark:e}of ga)t.setAttribute("aria-pressed",String(e===n))}function Rd(n){if(le){le.setMode(n),nh(),jc.dataset.mode=n;for(const t of Kc)t.setAttribute("aria-pressed",String(t.dataset.camera===n));eh()}}const CM=mc.map((n,t)=>{const e=_e[n],i=document.createElement("button");i.type="button",i.className="hotbar-slot",i.title=`${t+1} · ${e.labelZh}`,i.setAttribute("aria-label",i.title);const s=document.createElement("img");s.src=gx(n),s.alt="",s.width=z,s.height=z;const o=document.createElement("span");return o.textContent=String(t+1),o.setAttribute("aria-hidden","true"),i.append(s,o),i.addEventListener("click",r=>{r.detail>0&&i.blur(),ih(t)}),gM.append(i),i});function ih(n){const t=mc[n];t!==void 0&&(le?.selectBlock(t),_M.textContent=_e[t].labelZh,CM.forEach((e,i)=>e.setAttribute("aria-pressed",String(i===n))))}try{le=new lM(xe("scene"),Ed,AM)}catch(n){console.error("Could not start the Tokyo renderer",n),cc.classList.add("is-done"),xe("graphics-error").hidden=!1,lc.hidden=!0;for(const t of[...Kc,...ga.map(({button:e})=>e)])t.disabled=!0}ih(0);const gu=Gd(Ed).byteLength;th({rawBytes:Ho,compressedBytes:gu,compressionRatio:Ho/gu});for(const n of bd)n.addEventListener("click",t=>{kd(n.dataset.time)&&Ad({timeOfDay:n.dataset.time}),t.detail>0&&n.blur()});for(const n of Td)n.addEventListener("click",t=>{Bd(n.dataset.weather)&&Ad({weather:n.dataset.weather}),t.detail>0&&n.blur()});for(const n of Kc)n.addEventListener("click",t=>{t.detail>0&&n.blur(),Rd(n.dataset.camera==="explore"?"explore":"orbit")});for(const{button:n,landmark:t}of ga)n.addEventListener("click",e=>{le&&(e.detail>0&&n.blur(),Jc[le.mode]=t,le.showLandmark(t),nh(),eh())});jo.addEventListener("toggle",()=>{jo.open&&(le?.releasePointer(),uc=0,fc.hidden=!0,Zn.scrollTop=Zn.scrollHeight)});aa.addEventListener("focus",()=>le?.releasePointer());vM.addEventListener("submit",n=>{n.preventDefault();const t=aa.value.trim();t&&(si&&ms({type:"chat",text:t})?aa.value="":Qc("聊天将在联机后启用。"))});function Pd(){const n=fu.hidden;fu.hidden=!n,hc.setAttribute("aria-expanded",String(n))}hc.addEventListener("click",n=>{n.detail>0&&hc.blur(),Pd()});Fr.addEventListener("click",n=>{n.detail>0&&Fr.blur(),Ro=Ro==="high"?"low":"high",le?.setQuality(Ro),jc.dataset.quality=Ro;const t=Ro==="high";dM.textContent=t?"电影":"流畅",Fr.title=t?"电影 · 切换到流畅":"流畅 · 切换到电影",Fr.setAttribute("aria-pressed",String(t))});window.addEventListener("keydown",n=>{const t=n.target;if(!(n.isComposing||t instanceof HTMLElement&&(t.isContentEditable||t.matches("input, textarea, select"))))if(n.code==="Backquote"&&!n.repeat)n.preventDefault(),Pd();else if(n.altKey&&/^Digit[0-9]$/u.test(n.code)&&(le?.mode??"orbit")==="orbit"){const e=Number(n.code.slice(-1)),i=e===0?9:e-1,s=ga[i];s&&le&&(n.preventDefault(),Jc[le.mode]=s.landmark,le.showLandmark(s.landmark),nh())}else n.code==="KeyV"&&!n.repeat?(n.preventDefault(),t instanceof HTMLElement&&t.blur(),Rd(le?.mode==="explore"?"orbit":"explore")):n.code==="Enter"&&!$c&&!(t instanceof HTMLElement&&t.matches("button, summary"))?(n.preventDefault(),le?.releasePointer(),jo.open=!0,aa.focus()):!n.altKey&&/^Digit[1-9]$/u.test(n.code)&&ih(Number(n.code.slice(-1))-1)});window.setInterval(EM,50);window.setInterval(()=>{si&&ms({type:"ping",sentAt:performance.now()})},2500);window.setInterval(()=>{wM()},8e3);window.setInterval(()=>{if(fM.textContent=le?.fps?String(le.fps):"—",le&&!cc.classList.contains("is-done")){const n=le.loadedChunks;uM.style.width=`${Math.round(n/Or*100)}%`,lc.textContent=`正在绘制街区 ${n} / ${Or}`,n>=Or&&!mu&&(mu=!0,lc.hidden=!0,cc.classList.add("is-done"),le.playIntroReveal())}eh()},180);$c?(la("standalone"),yd.textContent="1",jo.hidden=!0):Cd();
