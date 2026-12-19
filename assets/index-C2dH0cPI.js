(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=(e,t,n,r)=>({id:e,text:t,ans:n,wrongs:r}),t=[{id:`mau-nhan`,title:`Toán có lời văn – Phép nhân`,enabled:!0,createdAt:0,questions:[e(`n1`,`Mỗi hộp có 6 cái bánh. Hỏi 4 hộp như thế có bao nhiêu cái bánh?`,`24`,[`20`,`28`,`10`]),e(`n2`,`Mỗi bàn có 2 bạn ngồi. Lớp có 9 bàn. Hỏi lớp có bao nhiêu bạn?`,`18`,[`11`,`16`,`20`]),e(`n3`,`Một con gà có 2 chân. Hỏi 7 con gà có bao nhiêu chân?`,`14`,[`9`,`12`,`16`]),e(`n4`,`Mỗi túi có 5 quả cam. Hỏi 8 túi như thế có bao nhiêu quả cam?`,`40`,[`13`,`35`,`45`]),e(`n5`,`Một tuần lễ có 7 ngày. Hỏi 3 tuần lễ có bao nhiêu ngày?`,`21`,[`10`,`24`,`14`]),e(`n6`,`Mỗi chiếc xe đạp có 2 bánh. Hỏi 6 chiếc xe đạp có bao nhiêu bánh xe?`,`12`,[`8`,`14`,`10`]),e(`n7`,`Mỗi bó hoa có 9 bông. Hỏi 5 bó hoa có bao nhiêu bông?`,`45`,[`14`,`40`,`54`]),e(`n8`,`Mỗi hàng có 8 cây. Hỏi 4 hàng như thế có bao nhiêu cây?`,`32`,[`12`,`24`,`36`])]},{id:`mau-chia`,title:`Toán có lời văn – Phép chia`,enabled:!0,createdAt:0,questions:[e(`c1`,`Có 24 quyển vở chia đều cho 4 bạn. Hỏi mỗi bạn được mấy quyển?`,`6`,[`20`,`8`,`5`]),e(`c2`,`Có 35 quả táo xếp đều vào 5 đĩa. Hỏi mỗi đĩa có mấy quả?`,`7`,[`30`,`6`,`8`]),e(`c3`,`Có 18 học sinh xếp đều thành 3 hàng. Hỏi mỗi hàng có mấy bạn?`,`6`,[`15`,`9`,`5`]),e(`c4`,`Có 42 cái kẹo chia đều cho 6 bạn. Hỏi mỗi bạn được mấy cái?`,`7`,[`36`,`8`,`6`]),e(`c5`,`Có 56 bông hoa cắm đều vào 8 lọ. Hỏi mỗi lọ có mấy bông?`,`7`,[`48`,`6`,`8`]),e(`c6`,`Có 27 lít nước rót đều vào 9 can. Hỏi mỗi can có mấy lít?`,`3`,[`18`,`4`,`2`]),e(`c7`,`Có 40 cái bánh, xếp vào các hộp, mỗi hộp 8 cái. Hỏi được mấy hộp?`,`5`,[`32`,`6`,`4`]),e(`c8`,`Có 63 ngày. Hỏi có mấy tuần lễ?`,`9`,[`56`,`8`,`7`])]},{id:`mau-gap-giam`,title:`Gấp lên – Giảm đi một số lần`,enabled:!0,createdAt:0,questions:[e(`g1`,`Gấp 7 lên 3 lần được bao nhiêu?`,`21`,[`10`,`4`,`24`]),e(`g2`,`Giảm 36 đi 4 lần được bao nhiêu?`,`9`,[`32`,`8`,`40`]),e(`g3`,`Gấp 8 lên 5 lần được bao nhiêu?`,`40`,[`13`,`3`,`45`]),e(`g4`,`Giảm 45 đi 9 lần được bao nhiêu?`,`5`,[`36`,`6`,`4`]),e(`g5`,`Năm nay con 6 tuổi, tuổi mẹ gấp 5 lần tuổi con. Hỏi mẹ bao nhiêu tuổi?`,`30`,[`11`,`35`,`25`]),e(`g6`,`Thùng có 48 lít dầu, đã dùng 1/6 số dầu. Hỏi đã dùng bao nhiêu lít?`,`8`,[`42`,`6`,`9`]),e(`g7`,`1/4 của 28 kg là bao nhiêu?`,`7 kg`,[`24 kg`,`8 kg`,`6 kg`]),e(`g8`,`Số lớn là 32, số bé là 4. Hỏi số lớn gấp mấy lần số bé?`,`8`,[`28`,`36`,`7`])]}],n=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];function r(e){let t=new TextEncoder().encode(e),r=t.length,i=(r+9>>6)+1<<4,a=new Uint32Array(i);for(let e=0;e<r;e++)a[e>>2]|=t[e]<<24-e%4*8;a[r>>2]|=128<<24-r%4*8,a[i-1]=r*8;let o=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19],s=new Uint32Array(64),c=(e,t)=>e>>>t|e<<32-t;for(let e=0;e<i;e+=16){for(let t=0;t<64;t++)if(t<16)s[t]=a[e+t];else{let e=c(s[t-15],7)^c(s[t-15],18)^s[t-15]>>>3,n=c(s[t-2],17)^c(s[t-2],19)^s[t-2]>>>10;s[t]=s[t-16]+e+s[t-7]+n>>>0}let[t,r,i,l,u,d,f,p]=o;for(let e=0;e<64;e++){let a=p+(c(u,6)^c(u,11)^c(u,25))+(u&d^~u&f)+n[e]+s[e]>>>0,o=(c(t,2)^c(t,13)^c(t,22))+(t&r^t&i^r&i)>>>0;p=f,f=d,d=u,u=l+a>>>0,l=i,i=r,r=t,t=a+o>>>0}o[0]=o[0]+t>>>0,o[1]=o[1]+r>>>0,o[2]=o[2]+i>>>0,o[3]=o[3]+l>>>0,o[4]=o[4]+u>>>0,o[5]=o[5]+d>>>0,o[6]=o[6]+f>>>0,o[7]=o[7]+p>>>0}return o.map(e=>e.toString(16).padStart(8,`0`)).join(``)}var i=e=>r(`sieu-sao-cuu-chuong:`+String(e)),a=`sieusao-v1`,o=`./api/data`,s=!1,c=null,l=null,u=null,d=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);function f(){return{version:1,adminPinHash:null,quiz:{},sets:JSON.parse(JSON.stringify(t)),configStamp:0,settings:{music:!0,sfx:!0,musicVol:.55,lastPractice:null,lastRecord:null},students:[],currentId:null,results:[],createdAt:Date.now()}}function p(e){return(e?.students||[]).map(e=>({id:d(),name:e.name,nick:e.nick||e.name.split(` `).slice(-1)[0],char:e.gender===`nu`?`nu`:`nam`}))}function ee(e){let t=Object.assign(f(),e||{});return t.settings=Object.assign(f().settings,t.settings||{}),t.students=Array.isArray(t.students)?t.students:[],t.results=Array.isArray(t.results)?t.results:[],t.sets=Array.isArray(t.sets)?t.sets:[],t.quiz=t.quiz&&typeof t.quiz==`object`?t.quiz:{},delete t.pin,t.adminPin&&(t.adminPinHash=i(t.adminPin)),delete t.adminPin,t}async function m(){let e=null;try{let t=await fetch(o,{cache:`no-store`});if(t.ok&&(t.headers.get(`content-type`)||``).includes(`json`)){let n=await t.json();n&&n.app===`sieusao`&&(s=!0,c=n.info||null,l=n.classList||null,(e=n.data)||(e=f(),e.students=p(l),l&&(e.profile={},l.className&&(e.profile.className=l.className),l.schoolYear&&(e.profile.schoolYear=l.schoolYear),l.school&&(e.profile.school=l.school))))}}catch{}if(!s){try{e=JSON.parse(localStorage.getItem(a))}catch{e=null}let t={className:`Lớp 3/3`,schoolYear:`2026-2027`,teacher:`Cô Nguyễn Thị Anh Thi`,school:`Trường Tiểu học An Bình Tây`,students:[{name:`Lê Huỳnh Minh Anh`,gender:`nu`,nick:`Minh Anh`},{name:`Nguyễn Phương Tuấn Anh`,gender:`nam`,nick:`Phương Tuấn Anh`},{name:`Nguyễn Tuấn Anh`,gender:`nam`,nick:`Tuấn Anh`},{name:`Nguyễn Gia Bảo`,gender:`nam`,nick:`Bảo`},{name:`Lê Nguyễn An Bình`,gender:`nam`,nick:`Bình`},{name:`Nguyễn Thị Diệu Châu`,gender:`nu`,nick:`Châu`},{name:`Lê Ngọc Linh Đan`,gender:`nu`,nick:`Đan`},{name:`Nguyễn Kim Gia Hân`,gender:`nu`,nick:`Hân`},{name:`Phạm Trần Minh Huy`,gender:`nam`,nick:`Huy`},{name:`Nguyễn An Khang`,gender:`nam`,nick:`Khang`},{name:`Lê Hồ Tuấn Kiệt`,gender:`nam`,nick:`Kiệt`},{name:`Nguyễn Ngọc Thiên Kim`,gender:`nu`,nick:`Kim`},{name:`Nguyễn Tấn Lộc`,gender:`nam`,nick:`Lộc`},{name:`Lê Huỳnh Bảo Ngọc`,gender:`nu`,nick:`Bảo Ngọc`},{name:`Nguyễn Yến Ngọc`,gender:`nu`,nick:`Yến Ngọc`},{name:`Nguyễn Trọng Phát`,gender:`nam`,nick:`Phát`},{name:`Bùi Thanh Phước`,gender:`nam`,nick:`Phước`},{name:`Trương Đăng Quang`,gender:`nam`,nick:`Quang`},{name:`Nguyễn Quốc Thiên`,gender:`nam`,nick:`Thiên`},{name:`Nguyễn Minh Thùy`,gender:`nu`,nick:`Thùy`},{name:`Nguyễn Thị Lan Thy`,gender:`nu`,nick:`Thy`},{name:`Trần Ngọc Mỹ Tiên`,gender:`nu`,nick:`Tiên`},{name:`Cam Thu Trang`,gender:`nu`,nick:`Trang`},{name:`Dương Thiên Tú`,gender:`nam`,nick:`Tú`},{name:`Phan Quang Vinh`,gender:`nam`,nick:`Vinh`},{name:`Nguyễn Hải Yến`,gender:`nu`,nick:`Yến`}]};if(t?.students?.length&&(l=t,!(e||=f()).classSeeded)){let n=new Set((e.students||[]).map(e=>(e.name||``).toLowerCase()));e.students=[...e.students||[],...p(t).filter(e=>!n.has(e.name.toLowerCase()))],e.profile={...e.profile||{},...t.className?{className:t.className}:{},...t.schoolYear?{schoolYear:t.schoolYear}:{},...t.school?{school:t.school}:{}},e.classSeeded=!0}}return u=ee(e),v(),u}var h=()=>u,g=null;function _(){clearTimeout(g),g=setTimeout(v,250)}function v(e=!1,t=!1){if(clearTimeout(g),!u)return;u.results.length>6e3&&(u.results=u.results.slice(-6e3));let n=JSON.stringify(u);if(s)e&&navigator.sendBeacon?navigator.sendBeacon(o,new Blob([n],{type:`application/json`})):fetch(o+(t?`?replace=1`:``),{method:`PUT`,headers:{"Content-Type":`application/json`},body:n,keepalive:n.length<6e4}).catch(()=>{});else try{localStorage.setItem(a,n)}catch{}}async function y(){if(s&&u)try{let e=(await(await fetch(o,{cache:`no-store`})).json())?.data;if(!e?.results)return;let t=new Set(u.results.map(e=>e.id)),n=new Set(u.students.map(e=>e.id));for(let r of e.results)!t.has(r.id)&&n.has(r.sid)&&u.results.push(r);u.results.sort((e,t)=>e.at-t.at)}catch{}}function te(e){let t=u?.adminPinHash||null,n={...e};delete n.adminPin,delete n.adminPinHash,u=ee(n),u.adminPinHash=t,v(!1,!0)}var ne=()=>v(!1,!0);function re(e){return!e||e.kind!==`sieusao-config`?!1:(u.quiz=e.quiz||{},u.sets=Array.isArray(e.sets)?e.sets:[],u.configStamp=e.configStamp||Date.now(),v(),!0)}function b(){u.configStamp=Date.now(),_()}var ie=()=>!!u?.adminPinHash,ae=e=>!!u?.adminPinHash&&i(e)===u.adminPinHash;function x(e){u.adminPinHash=e?i(e):null,_()}var S=`sieusao-hoc-sinh`,oe=()=>{try{return localStorage.getItem(S)}catch{return null}};function se(e){try{e?localStorage.setItem(S,e):localStorage.removeItem(S)}catch{}u&&(u.currentId=e||null,_())}var C=()=>{if(!u)return null;let e=oe()||(s?null:u.currentId);return u.students.find(t=>t.id===e)||null};typeof window<`u`&&(window.addEventListener(`pagehide`,()=>v(!0)),document.addEventListener(`visibilitychange`,()=>document.hidden&&v(!0)));var ce={menu:`./assets/audio/nhac-trang-chu.mp3`,quiz:`./assets/audio/nhac-choi.mp3`,win:`./assets/audio/nhac-chien-thang.mp3`,song:`./assets/audio/bai-hat-chu-de.mp3`},le=1.2,w=null,T=null,ue=null,E=null,D=null,de=new Set,et=()=>h().settings;function tt(){if(!w){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;w=new e,T=w.createGain(),T.gain.value=et().music?et().musicVol:0,T.connect(w.destination),ue=w.createGain(),ue.gain.value=.6,ue.connect(w.destination),w.onstatechange=()=>{w.state===`running`&&E&&!D&&st(E.name,E.opts),en()}}return w}function O(){tt()&&(w.state===`suspended`&&w.resume(),E&&!D&&st(E.name,E.opts))}var nt=()=>!!w&&w.state===`running`;function rt(e,t,n=0){let r=new Audio(ce[e]);r.preload=`auto`,r.crossOrigin=`anonymous`;let i=w.createMediaElementSource(r),a=w.createGain();a.gain.value=0,i.connect(a).connect(T);let o={name:e,el:r,gain:a,loop:t,startAt:n};return t?r.addEventListener(`timeupdate`,()=>{D===o&&!o.handedOff&&r.duration&&r.duration-r.currentTime<1.4&&(o.handedOff=!0,ot(e,!0,o.startAt))}):r.addEventListener(`ended`,()=>{D===o&&(E=D=null,en())}),o}function it(e,t,n=le,r){let i=w.currentTime;e.gain.gain.cancelScheduledValues(i),e.gain.gain.setValueAtTime(e.gain.gain.value,i),e.gain.gain.linearRampToValueAtTime(t,i+n),r&&setTimeout(r,n*1e3+50)}function at(e,t=le){e&&it(e,0,t,()=>{e.el.pause(),e.el.src=``})}function ot(e,t,n=0){let r=D,i=rt(e,t,n);if(D=i,n){let e=()=>{try{i.el.currentTime=n}catch{}};i.el.readyState>=1?e():i.el.addEventListener(`loadedmetadata`,e,{once:!0})}i.el.play().catch(()=>{}),it(i,1,n?.5:le),r&&at(r)}function st(e,t={}){let n=t.loop!==!1;E=e?{name:e,opts:t}:null,en(),(!w||w.state!==`running`)&&(w&&w.resume().catch(()=>{}),!w||w.state!==`running`)||(e?(!D||D.name!==e||D.handedOff||t.restart)&&ot(e,n,t.startAt||0):(at(D),D=null))}var ct=()=>st(null),lt=()=>E?.name||null;function ut(e){if(et().music=e,_(),T){let t=w.currentTime;T.gain.cancelScheduledValues(t),T.gain.setTargetAtTime(e?et().musicVol:0,t,.15)}en()}function dt(e){return de.add(e),()=>de.delete(e)}function en(){de.forEach(e=>e())}document.addEventListener(`visibilitychange`,()=>{w&&(document.hidden?w.suspend():w.resume())});function k(e,t,n,{type:r=`sine`,vol:i=.5,slideTo:a=null,attack:o=.005}={}){let s=w.currentTime+t,c=w.createOscillator(),l=w.createGain();c.type=r,c.frequency.setValueAtTime(e,s),a&&c.frequency.exponentialRampToValueAtTime(a,s+n),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(i,s+o),l.gain.exponentialRampToValueAtTime(1e-4,s+n),c.connect(l).connect(ue),c.start(s),c.stop(s+n+.05)}function tn(e,t,n=.3,r=2e3){let i=w.currentTime+e,a=Math.floor(w.sampleRate*t),o=w.createBuffer(1,a,w.sampleRate),s=o.getChannelData(0);for(let e=0;e<a;e++)s[e]=(Math.random()*2-1)*(1-e/a)**2;let c=w.createBufferSource();c.buffer=o;let l=w.createBiquadFilter();l.type=`highpass`,l.frequency.value=r;let u=w.createGain();u.gain.value=n,c.connect(l).connect(u).connect(ue),c.start(i)}var nn=e=>523.25*2**(e/12),rn={tap:()=>k(660,0,.07,{type:`triangle`,vol:.25}),correct:()=>{k(nn(7),0,.12,{vol:.4}),k(nn(12),.07,.28,{vol:.4})},wrong:()=>{k(220,0,.22,{type:`square`,vol:.12,slideTo:140})},combo:(e=3)=>{let t=Math.min(e,15);[0,4,7,12].forEach((e,n)=>k(nn(e+t-3),n*.06,.18,{type:`triangle`,vol:.3}))},tick:()=>k(1200,0,.04,{type:`square`,vol:.08}),go:()=>{k(nn(0),0,.15,{type:`triangle`,vol:.35}),k(nn(12),.12,.3,{type:`triangle`,vol:.35})},penalty:()=>{k(330,0,.12,{type:`sawtooth`,vol:.1}),k(260,.1,.18,{type:`sawtooth`,vol:.1})},finish:()=>[0,4,7,12,16].forEach((e,t)=>k(nn(e),t*.09,.35,{type:`triangle`,vol:.32})),record:()=>{[0,4,7,12,7,12,16,19].forEach((e,t)=>k(nn(e),t*.08,.3,{type:`triangle`,vol:.3})),tn(.7,.5,.25,3e3),tn(.95,.5,.2,2500),tn(1.2,.6,.2,2e3)},pop:()=>k(500,0,.09,{vol:.3,slideTo:900})};function A(e,t){if(w&&et().sfx&&rn[e])try{rn[e](t)}catch{}}typeof window<`u`&&(window.__music=()=>D?{name:D.name,t:+D.el.currentTime.toFixed(1)}:null);var an=null,on=e=>{an=e},j=(e,t={},n={})=>an(e,t,n),sn=null,cn=e=>{sn=e},ln=()=>sn?.(),un={name:`Cô Nguyễn Thị Anh Thi`,short:`Cô Anh Thi`,school:`Trường Tiểu học An Bình Tây`},dn={className:`Lớp 3/3`,schoolYear:`2026-2027`,teacherTitle:`Cô`,teacherName:`Anh Thi`,school:`Trường Tiểu học An Bình Tây`,showSong:!0,photo:``};function er(){let e=M().photo;return e===`none`?null:e||`./assets/img/anh-giao-vien.jpg`}var tr=()=>{let e=M();return e.teacherName.trim().toLowerCase()===`anh thi`&&e.school===un.school},M=()=>({...dn,...h()?.profile||{}}),N=()=>{let e=M();return[e.teacherTitle,e.teacherName].filter(Boolean).join(` `)},P=()=>(M().teacherTitle||`Cô`).toLowerCase(),F=()=>`Đề của ${P()}`,nr=()=>[M().className,N()].filter(Boolean).join(` – `);function rr(){document.title=`Siêu Sao Cửu Chương – ${M().className}`}var I=(e,t=document)=>t.querySelector(e),L=(e,t=document)=>[...t.querySelectorAll(e)],R=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),z=e=>`./assets/img/${e}.webp`;function ir(e,t=``){return z(`hs-${e?.char===`nu`?`nu`:`nam`}${t?`-`+t:``}`)}function B(e){let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild}var V=e=>(e/1e3).toFixed(2).replace(`.`,`,`),ar=e=>e==null?`–`:Math.round(e*100)+`%`,or=e=>new Date(e).toLocaleDateString(`vi-VN`,{day:`2-digit`,month:`2-digit`,year:`numeric`});function sr(e){if(!e)return`–`;let t=Math.round((Date.now()-e)/6e4);if(t<1)return`vừa xong`;if(t<60)return`${t} phút trước`;let n=Math.round(t/60);if(n<24)return`${n} giờ trước`;let r=Math.round(n/24);return r<30?`${r} ngày trước`:or(e)}var cr={back:`<path d="M15 18l-6-6 6-6"/>`,next:`<path d="M9 18l6-6-6-6"/>`,music:`<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>`,musicOff:`<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M2 2l20 20"/>`,gear:`<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>`,trophy:`<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a4 4 0 0 1-4 4M7 5H4v2a4 4 0 0 0 4 4"/>`,target:`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>`,bolt:`<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>`,chart:`<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>`,star:`<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8L12 2z"/>`,users:`<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M17 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,check:`<path d="M5 12l5 5 9-11"/>`,x:`<path d="M6 6l12 12M18 6L6 18"/>`,download:`<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>`,upload:`<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>`,refresh:`<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>`,home:`<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V11z"/>`,fire:`<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-9-1 2-2 3-4 3 0-2-1-4-1-6-3 2-5 6-5 10a7 7 0 0 0 7 9z"/>`,clock:`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,lock:`<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>`,play:`<path d="M7 4l13 8-13 8V4z"/>`,pause:`<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>`,song:`<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M9 9l12-2"/>`,trash:`<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3"/>`,medal:`<circle cx="12" cy="15" r="6"/><path d="M8 3l4 6 4-6M12 12.5l.9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z"/>`,calendar:`<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>`,user:`<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>`,expand:`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,file:`<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5z"/><path d="M14 3v5h5"/>`,info:`<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>`,search:`<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>`},H=(e,t=``)=>`<svg class="ic ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${cr[e]||``}</svg>`,lr=(e=``,t=!1)=>`<div class="logo-wrap"><h1 class="logo ${e}"><span class="l1">Siêu Sao</span><span class="l2">Cửu Chương</span></h1>${t?`<span class="by">Ứng dụng của Cô Anh Thi</span>`:``}</div>`,ur;function U(e,t=``){let n=I(`#toast`);n||(n=B(`<div id="toast" role="status"></div>`),document.body.append(n)),n.className=`show `+t,n.textContent=e,clearTimeout(ur),ur=setTimeout(()=>n.className=t,2200)}function dr({title:e=``,html:t=``,actions:n=[{label:`Đóng`,value:null}],wide:r=!1,onMount:i}={}){return new Promise(a=>{let o=B(`
      <div class="modal-wrap">
        <div class="modal ${r?`wide`:``}" role="dialog" aria-modal="true">
          ${e?`<h3>${R(e)}</h3>`:``}
          <div class="modal-body">${t}</div>
          <div class="modal-actions">${n.map((e,t)=>`<button class="btn sm ${e.cls||`ghost-d`}" data-i="${t}">${e.label}</button>`).join(``)}</div>
        </div>
      </div>`),s=e=>{o.classList.add(`out`),document.removeEventListener(`keydown`,c),setTimeout(()=>o.remove(),160),a(e)},c=e=>{e.key===`Escape`&&s(null)};o.addEventListener(`click`,e=>{if(e.target===o)return s(null);let t=e.target.closest(`[data-i]`);if(!t)return;let r=n[+t.dataset.i];(!r.validate||r.validate(o))&&s(typeof r.value==`function`?r.value(o):r.value)}),document.addEventListener(`keydown`,c),document.body.append(o),i?.(o,s),o.querySelector(`input,textarea`)?.focus()})}var W=(e,t,n=`Đồng ý`,r=`primary`)=>dr({title:e,html:`<p>${t}</p>`,actions:[{label:`Thôi`,value:!1},{label:n,value:!0,cls:r}]});function ei(e=`Nhập mã quản trị`,{len:t=6,sub:n=``,forgot:r=!1}={}){let i=[{label:`Thôi`,value:null}];return r&&i.unshift({label:`Quên mã?`,value:`forgot`,cls:`link`}),dr({title:e,html:`${n?`<p class="center muted">${n}</p>`:``}<div class="pin-dots">${`<i></i>`.repeat(t)}</div>
      <div class="pin-pad">${[1,2,3,4,5,6,7,8,9,``,0,`⌫`].map(e=>`<button class="pin-k" ${e===``?`disabled`:``} data-k="${e}">${e}</button>`).join(``)}</div>`,actions:i,onMount(e,n){let r=``,i=L(`.pin-dots i`,e),a=()=>i.forEach((e,t)=>e.classList.toggle(`on`,t<r.length)),o=e=>{e===`⌫`?r=r.slice(0,-1):/\d/.test(e)&&r.length<t&&(r+=e),a(),r.length===t&&setTimeout(()=>n(r),150)};e.addEventListener(`click`,e=>{let t=e.target.closest(`.pin-k`);t&&o(t.dataset.k)});let s=e=>{/^\d$/.test(e.key)?o(e.key):e.key===`Backspace`&&o(`⌫`)};document.addEventListener(`keydown`,s);let c=new MutationObserver(()=>{e.isConnected||(document.removeEventListener(`keydown`,s),c.disconnect())});c.observe(document.body,{childList:!0})}})}function ti(e,t){let n=URL.createObjectURL(e),r=B(`<a href="${n}" download="${R(t)}" hidden></a>`);document.body.append(r),r.click(),setTimeout(()=>{r.remove(),URL.revokeObjectURL(n)},4e3)}function ni(e){return String(e).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/đ/g,`d`).replace(/Đ/g,`D`).replace(/[^a-zA-Z0-9]+/g,`-`).replace(/^-|-$/g,``).toLowerCase()}function ri(e=document.body,t=70){let n=B(`<div class="confetti" aria-hidden="true"></div>`),r=[`#ffd447`,`#ff7a59`,`#3ddc97`,`#4cc9f0`,`#b388ff`,`#ff5d8f`];for(let e=0;e<t;e++){let t=document.createElement(`i`);t.style.left=Math.random()*100+`%`,t.style.background=r[e%r.length],t.style.animationDelay=Math.random()*.8+`s`,t.style.animationDuration=2.2+Math.random()*1.6+`s`,t.style.setProperty(`--r`,Math.random()*720-360+`deg`),t.style.setProperty(`--x`,Math.random()*120-60+`px`),n.append(t)}e.append(n),setTimeout(()=>n.remove(),4500)}var ii=()=>/zalo/i.test(navigator.userAgent);function G(e,t=``){return e===`nen-trang-chu`&&(t+=` soft`),`<div class="bg ${t}" style="background-image:url(${z(e)}),url(${z(e+`-mo`)})"></div>`}var ai=()=>`<button class="icon-btn" data-act="music" aria-label="Bật/tắt nhạc">${H(h().settings.music?`music`:`musicOff`)}</button>`,oi=7.6,si=()=>ci()===`song`?{startAt:oi}:{};function ci(){return M().showSong&&h().settings.introSong!==!1?`song`:`menu`}function li(e){if(!M().showSong)return{html:``,mount(){}};function t(){let t=e.querySelector(`[data-act="songToggle"]`);if(!t)return;let n=h().settings.introSong!==!1,r=n&&!nt();t.classList.toggle(`off`,!n),t.classList.toggle(`wait`,r),t.innerHTML=`${H(n?`song`:`musicOff`)}<span>${n?r?`Chạm để nghe`:`Đang phát`:`Bài hát lớp`}</span>`}return{html:`<button class="song-pill" data-act="songToggle" data-silent="1" aria-label="Bật/tắt bài hát của lớp"></button>`,toggle(){let e=h().settings;e.introSong=e.introSong===!1,_(),e.introSong?(e.music||ut(!0),O(),st(`song`,{restart:!0,startAt:oi})):ct(),t()},mount(){return t(),dt(t)}}}function K({back:e=!0,title:t=``,right:n=``}={}){return`<header class="topbar">
    ${e?`<button class="icon-btn" data-act="back" aria-label="Quay lại">${H(`back`)}</button>`:`<span class="icon-sp"></span>`}
    <div class="tb-title">${t}</div>
    <div class="tb-right">${n||`<span class="icon-sp"></span>`}</div>
  </header>`}function q(e,t={}){e.addEventListener(`click`,n=>{let r=n.target.closest(`[data-act]`);if(!r||r.disabled||!e.contains(r))return;let i=r.dataset.act;if(r.dataset.silent||A(`tap`),t[i])return t[i](r,n);if(i===`back`)return t.onBack?t.onBack():j(`home`);i===`music`&&(ut(!h().settings.music),r.innerHTML=H(h().settings.music?`music`:`musicOff`))})}var J=(e,t,n)=>`<div class="seg" role="radiogroup">${t.map(([t,r])=>`<button class="seg-b ${t===n?`on`:``}" data-act="${e}" data-v="${t}" role="radio" aria-checked="${t===n}">${r}</button>`).join(``)}</div>`,ui=(e,t=``)=>`<span class="ava ${t} ${e?.char===`nu`?`nu`:`nam`}"><img src="${z(e?.char===`nu`?`hs-nu`:`hs-nam`)}" alt=""></span>`,di=e=>R(e?.nick||e?.name||``);function ea(e=``){let t=er(),n=z(`linh-vat`);return`<span class="tava ${e} ${t?``:`owl`}"><img src="${R(t||n)}" alt="${R(N())}"
    onerror="this.onerror=null;this.parentNode.classList.add('owl');this.src='${n}'"></span>`}function ta(e=``){let t=M();return`<figure class="tcard ${e}">
    ${ea(`card`)}
    <figcaption>
      <small>Giáo viên chủ nhiệm</small>
      <b>${R(N())}</b>
      <span>${R(t.className)} • ${R(t.school)}</span>
    </figcaption>
  </figure>`}var na=()=>`<p class="author-line">Ứng dụng do <b>${un.name}</b> – ${un.school} thực hiện</p>`,ra=e=>`<div class="empty"><img src="${z(`linh-vat`)}" alt=""><p>${e}</p></div>`,ia=()=>`
  <div class="note warn">
    <b>Phụ huynh lưu ý:</b> đang mở trong Zalo. Bấm <b>⋯</b> ở góc trên bên phải → chọn
    <b>Mở bằng trình duyệt</b> (Safari / Chrome) để lưu lại tiến trình của con.
  </div>`,aa={nhan:{label:`Phép nhân`,short:`Nhân`,sym:`×`},chia:{label:`Phép chia`,short:`Chia`,sym:`:`},tron:{label:`Nhân + chia`,short:`Nhân + chia`,sym:`×:`}},oa=[1,2,3,4,5,6,7,8,9,10],sa={tables:[2,3,4,5,6,7,8,9],kMin:1,kMax:10,missing:!1,recordCount:20,practiceCounts:[10,20],penaltySec:3,choices:4},Y=()=>({...sa,...h()?.quiz||{}}),X=()=>{let e=Y().tables.filter(e=>oa.includes(e)).sort((e,t)=>e-t);return e.length?e:sa.tables},ca=e=>{for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e};function la(e,t,n,r=`thuong`){if(e===`nhan`){let i=`${t} × ${n} = ${t*n}`;return r===`thieu`?{op:e,t,text:`${t} × ? = ${t*n}`,ans:n,full:i,id:`${t}x?${n}`}:{op:e,t,text:`${t} × ${n} = ?`,ans:t*n,full:i,id:`${t}x${n}`}}let i=`${t*n} : ${t} = ${n}`;return r===`thieu`?{op:e,t,text:`${t*n} : ? = ${n}`,ans:t,full:i,id:`${t*n}:?${t}`}:{op:e,t,text:`${t*n} : ${t} = ?`,ans:n,full:i,id:`${t*n}:${t}`}}function ua(e,t){let n=Y(),r=[];for(let i of t)for(let t=n.kMin;t<=n.kMax;t++)e!==`chia`&&r.push(la(`nhan`,i,t)),e!==`nhan`&&r.push(la(`chia`,i,t));return r}function da(e,t){let n=e.ans,r=new Set;e.op===`nhan`&&!e.id.includes(`?`)?([n+e.t,n-e.t,n+1,n-1,n+2,n-2,n+10,n-10].forEach(e=>r.add(e)),n>=10&&n%11!=0&&r.add(+String(n).split(``).reverse().join(``))):[n+1,n-1,n+2,n-2,n+3,n-3].forEach(e=>r.add(e));let i=ca([...r].filter(e=>Number.isInteger(e)&&e>0&&e!==n)).slice(0,t-1),a=4;for(;i.length<t-1;){let e=n+a++;i.includes(e)||i.push(e)}return ca([n,...i])}function eo(e,t,n=20){let r=Y(),i=ua(e,t);if(!i.length)return[];let a=e=>e.op===`nhan`?+e.id.split(`x`)[1]:e.ans,o=e=>a(e)===1||a(e)===10,s=[];for(;s.length<n;){let e=ca([...i]).sort((e,t)=>o(e)-o(t));for(let t of e){if(s.length>=n)break;s.length&&s[s.length-1].id===t.id||s.push(t)}}return ca(s).map(e=>{let t=e.op===`nhan`?+e.id.split(`x`)[1]:e.ans,n=r.missing&&Math.random()<.35?la(e.op,e.t,t,`thieu`):e;return{...n,options:da(n,r.choices)}})}function to(e){let t=Y();return ca([...e.questions]).map(e=>{let n=String(e.ans).trim(),r=(e.wrongs||[]).map(e=>String(e).trim()).filter(e=>e&&e!==n);if(r.length<t.choices-1&&/^\d+$/.test(n)){let e=da({ans:+n,op:`chia`,id:``},t.choices).filter(e=>e!==+n).map(String);r=[...new Set([...r,...e])]}let i=ca([n,...ca(r).slice(0,Math.max(1,t.choices-1))]);return{op:`de`,t:0,text:e.text,ans:n,full:`${e.text} → ${n}`,id:`de:`+e.id,options:i,long:e.text.length>18}})}function no(e,t){return`${e}:${t}`}function Z(e){let[t,n]=e.split(`:`);if(n===`all`){let e=X(),n=`${e[0]}–${e[e.length-1]}`;return t===`tron`?`Nhân + chia ${n}`:`${aa[t].short} ${n}`}return t===`nhan`?`Bảng nhân ${n}`:t===`chia`?`Bảng chia ${n}`:`Nhân + chia ${n}`}var ro=864e5,Q=e=>e.timeMs+(e.penaltyMs||0),io=e=>h().results.filter(t=>t.sid===e);function ao(e,t,n){let r=null;for(let i of h().results)i.sid===e&&i.mode===`kiluc`&&i.key===t&&i.id!==n&&(!r||Q(i)<Q(r))&&(r=i);return r}function oo(e){let t={};for(let n of h().results)n.sid===e&&n.mode===`kiluc`&&(!t[n.key]||Q(n)<Q(t[n.key]))&&(t[n.key]=n);return t}function so(e){let t=io(e).filter(e=>e.mode===`kiluc`);if(!t.length)return null;let n=t[t.length-1].key;return{key:n,label:Z(n),best:ao(e,n)}}function co(e=new Date){let t=new Date(e);t.setHours(0,0,0,0);let n=(t.getDay()+6)%7;return t.getTime()-n*ro}function lo(e){let t=new Date;return t.setHours(0,0,0,0),h().results.filter(n=>n.sid===e&&n.at>=t.getTime()).length}function uo(e){let t=new Set(io(e).map(e=>new Date(e.at).toDateString())),n=0,r=new Date;for(t.has(r.toDateString())||r.setDate(r.getDate()-1);t.has(r.toDateString());)n++,r.setDate(r.getDate()-1);return n}function es(e,t=0){let n={nhan:{},chia:{}};for(let e of[`nhan`,`chia`])for(let t of oa)n[e][t]=[0,0];for(let r of h().results)if(!(e&&r.sid!==e||r.at<t||!r.per))for(let[e,[t,i]]of Object.entries(r.per)){let[r,a]=e.split(`:`);n[r]?.[a]&&(n[r][a][0]+=t,n[r][a][1]+=i)}return n}function ts(e){let t=es(e),n=null;for(let e of[`nhan`,`chia`])for(let r of X()){let[i,a]=t[e][r];if(a<5)continue;let o=i/a;(!n||o<n.acc)&&(n={op:e,t:r,acc:o,n:a})}return n&&n.acc<.95?n:null}function ns(e,t=0){let n=0,r=0,i=0,a=0;for(let o of h().results)o.sid!==e||o.at<t||(n++,r+=o.total,i+=o.firstTry??o.correct,a=Math.max(a,o.at));return{plays:n,qs:r,correct:i,acc:r?i/r:null,last:a}}function rs(e,t=8){let n={};for(let t of io(e))for(let e of t.miss||[])n[e]=(n[e]||0)+1;return Object.entries(n).sort((e,t)=>t[1]-e[1]).slice(0,t)}function is(e){return h().students.map(t=>({s:t,r:ao(t.id,e)})).filter(e=>e.r).sort((e,t)=>Q(e.r)-Q(t.r)).map(e=>({s:e.s,value:Q(e.r),r:e.r}))}function as(e=co()){return h().students.map(t=>({s:t,...ns(t.id,e)})).filter(e=>e.plays>0).sort((e,t)=>t.qs-e.qs||t.plays-e.plays).map(e=>({s:e.s,value:e.qs,plays:e.plays}))}function os(e=Date.now()-30*ro,t=40){return h().students.map(t=>({s:t,...ns(t.id,e)})).filter(e=>e.qs>=t).sort((e,t)=>t.acc-e.acc||t.qs-e.qs).map(e=>({s:e.s,value:e.acc,qs:e.qs}))}function ss(e){let t=es(e),n=X(),r=([e,t])=>{if(!t)return`<td class="m0">–</td>`;let n=e/t;return`<td class="${n>=.95?`m4`:n>=.85?`m3`:n>=.7?`m2`:`m1`}" title="${e}/${t} câu đúng">${Math.round(n*100)}</td>`};return`<table class="mastery"><thead><tr><th></th>${n.map(e=>`<th>${e}</th>`).join(``)}</tr></thead>
    <tbody>
      <tr><th>×</th>${n.map(e=>r(t.nhan[e])).join(``)}</tr>
      <tr><th>:</th>${n.map(e=>r(t.chia[e])).join(``)}</tr>
    </tbody></table>
    <p class="legend"><i class="m4"></i>Thành thạo <i class="m3"></i>Khá <i class="m2"></i>Cần luyện <i class="m1"></i>Chưa vững</p>`}function cs(e){let t=Object.values(oo(e)).sort((e,t)=>e.key.localeCompare(t.key));return t.length?`<ul class="reclist">${t.map(e=>`<li><span>${R(Z(e.key))}</span><b>${V(Q(e))}s</b></li>`).join(``)}</ul>`:`<p class="muted">Chưa có kỉ lục nào.</p>`}async function ls(){if(!ie()){let e=await ei(`Tạo mã quản trị`,{sub:`Lần đầu vào quản trị: cô đặt một mã <b>6 chữ số</b> dễ nhớ.`});if(!e)return;let t=await ei(`Nhập lại mã`,{sub:`Nhập lại mã vừa đặt để xác nhận.`});return t===null?void 0:e===t?(x(e),U(`Đã tạo mã quản trị!`,`good`),j(`teacher`)):U(`Hai lần nhập không khớp, thử lại nhé`,`bad`)}let e=await ei(`Nhập mã quản trị`,{forgot:!0});if(e!==null){if(e===`forgot`)await W(`Đặt lại mã quản trị?`,`Học sinh, câu hỏi và kết quả vẫn được giữ nguyên. Cô sẽ tạo mã mới ngay sau đây.`,`Đặt lại mã`)&&(x(null),ls());else{if(!ae(e))return U(`Mã chưa đúng`,`bad`);j(`teacher`)}}}var us=()=>[[`lop`,`Thông tin lớp`],[`hs`,`Học sinh`],[`ch`,`Câu hỏi`],[`de`,F()],[`kq`,`Kết quả`],[`dl`,`Dữ liệu`]];function ds(e){let t=String(e||``).trim().toLowerCase();return/^(nữ|nu|n|0|female|gái)$/.test(t)?`nu`:/^(nam|1|male|trai)$/.test(t)?`nam`:null}var ec=e=>e.split(/\t|\|/).map(e=>e.trim());function tc(e){let t=String(e??``);return/[",\n;]/.test(t)?`"${t.replace(/"/g,`""`)}"`:t}var nc=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`},rc=e=>String(e).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/đ/gi,`d`).toLowerCase(),ic=[[`nhan`,`× Nhân`],[`chia`,`: Chia`],[`tron`,`×: Cả hai`]],ac=[[3,`Tốt lắm!`],[5,`Tuyệt vời!`],[8,`Xuất sắc!`],[12,`Siêu sao!`],[16,`Không thể cản nổi!`]],oc=e=>ac.filter(([t])=>e>=t).pop()?.[1]||`Đúng rồi!`,sc=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e});function cc(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}function lc(e,t,n,r,{size:i,fill:a=`#ffd447`,stroke:o=`#5a2a00`,sw:s=.16,shadow:c=`#8a4300`,align:l=`left`,weight:u=800,font:d=`Baloo 2`}){e.font=`${u} ${i}px "${d}"`,e.textAlign=l,e.lineJoin=`round`,e.lineWidth=i*s,e.strokeStyle=c,e.strokeText(t,n,r+i*.07),e.strokeStyle=o,e.strokeText(t,n,r),e.fillStyle=a,e.fillText(t,n,r)}function uc(e,t,n,r,i=800,a=`Baloo 2`){let o=r;for(e.font=`${i} ${o}px "${a}"`;e.measureText(t).width>n&&o>30;)o-=4,e.font=`${i} ${o}px "${a}"`;return o}async function dc(e,t){await Promise.all([document.fonts.load(`800 80px "Baloo 2"`,`Siêu Sao Cửu Chương`),document.fonts.load(`700 40px "Nunito"`,`Lớp 3/3 cô Anh Thi`)]).catch(()=>{});let[n,r,i]=await Promise.all([sc(z(`nen-ket-qua`)),sc(ir(t,`vui`)),sc(z(`linh-vat`))]),a=er()?await sc(er()).catch(()=>null):null,o=1080,s=1350,c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`),u=Math.max(o/n.width,s/n.height);l.drawImage(n,(o-n.width*u)/2,(s-n.height*u)/2,n.width*u,n.height*u);let d=l.createLinearGradient(0,0,0,s);d.addColorStop(0,`rgba(8,26,48,.82)`),d.addColorStop(.5,`rgba(8,26,48,.55)`),d.addColorStop(1,`rgba(8,26,48,.88)`),l.fillStyle=d,l.fillRect(0,0,o,s),l.strokeStyle=`#e8b931`,l.lineWidth=6,cc(l,40,40,1e3,1270,36),l.stroke(),l.strokeStyle=`rgba(232,185,49,.45)`,l.lineWidth=2,cc(l,58,58,964,1234,26),l.stroke(),lc(l,`Siêu Sao`,100,175,{size:78,fill:`#fff3b0`}),lc(l,`Cửu Chương`,100,270,{size:100}),l.font=`800 34px "Baloo 2"`,l.textAlign=`right`,l.fillStyle=`#ffd447`,l.fillText(`CHỨNG NHẬN`,980,150),l.fillText(`KỈ LỤC`,980,192),l.fillStyle=`#ffd447`,cc(l,100,320,420,64,32),l.fill(),l.fillStyle=`#4a2600`,l.font=`800 34px "Baloo 2"`,l.textAlign=`left`,l.fillText(Z(e.key).toUpperCase(),128,364,370),l.fillStyle=`rgba(255,255,255,.75)`,l.font=`700 30px "Nunito"`,l.fillText(`VINH DANH SIÊU SAO`,100,470);let f=t.name,p=uc(l,f,600,92);lc(l,f,100,470+p+6,{size:p,fill:`#ffffff`,stroke:`#0b2433`,shadow:`#06121f`,sw:.1});let ee=r.width/r.height*600;l.drawImage(r,o-ee-40,560,ee,600);let m=V(Q(e));lc(l,m,100,790,{size:190,fill:`#ffd447`,sw:.12}),l.font=`800 190px "Baloo 2"`;let h=l.measureText(m).width;if(l.fillStyle=`#ffd447`,l.font=`800 50px "Baloo 2"`,l.fillText(`giây`,112+h,790),[[`${e.firstTry}/${e.total}`,`ĐÚNG NGAY`],[String(e.wrong),`LẦN CHỌN SAI`],[`+${V(e.penaltyMs||0)}s`,`THỜI GIAN PHẠT`]].forEach(([e,t],n)=>{let r=100+n*205;l.fillStyle=`rgba(255,255,255,.1)`,cc(l,r,850,190,120,20),l.fill(),l.strokeStyle=`rgba(255,255,255,.25)`,l.lineWidth=2,l.stroke(),l.textAlign=`center`,l.fillStyle=`#fff`,l.font=`800 46px "Baloo 2"`,l.fillText(e,r+95,915),l.fillStyle=`rgba(255,255,255,.7)`,l.font=`700 19px "Nunito"`,l.fillText(t,r+95,948)}),a){let e=1114,t=.75,n=a.width,r=a.height,i=0,o=0;n/r>t?(n=r*t,i=(a.width-n)/2):(r=n/t,o=(a.height-r)*.15),l.save(),cc(l,100,e,96,128,14),l.clip(),l.drawImage(a,i,o,n,r,100,e,96,128),l.restore(),cc(l,100,e,96,128,14),l.lineWidth=5,l.strokeStyle=`#ffd447`,l.stroke()}else l.drawImage(i,100,1145,92,92*i.height/i.width);return l.textAlign=`left`,l.fillStyle=`#fff`,l.font=`800 32px "Baloo 2"`,l.fillText(nr(),216,1184,750),l.fillStyle=`rgba(255,255,255,.75)`,l.font=`700 24px "Nunito"`,l.fillText(M().school,216,1222,560),l.fillStyle=`rgba(255,255,255,.75)`,l.font=`700 24px "Nunito"`,l.textAlign=`right`,l.fillText(or(e.at),980,1206),c}var el=e=>`<span class="switch ${e?`on`:``}"><i></i></span>`,tl=[[`Verse 1`,[`Sáng nay tới lớp vui ghê`,`Cô Anh Thi dạy toán, cả lớp say mê`,`Hai nhân ba là sáu, nhớ chưa nào`,`Ba nhân bốn mười hai, dễ làm sao!`]],[`Điệp khúc`,[`Siêu sao, siêu sao cửu chương`,`Nhân chia thật nhanh, ta cùng lên đường`,`Mỗi ngày một chút, chăm chỉ không ngừng`,`Lớp Ba An Bình Tây, ta là siêu sao!`]],[`Verse 2`,[`Bốn nhân năm hai mươi, năm nhân sáu ba mươi`,`Sáu nhân bảy bốn hai, bạn ơi cùng cười`,`Bảy nhân tám năm sáu, tám nhân chín bảy hai`,`Chín nhân chín tám mốt, ai giỏi hơn ai!`]],[`Bridge`,[`Phép chia cũng dễ thôi mà`,`Hai mươi tư chia ba, bằng tám đó nha`,`Bốn hai chia sáu, bằng bảy đúng rồi`,`Học vui mỗi ngày, ta cùng tiến tới!`]],[`Điệp khúc`,[`Siêu sao, siêu sao cửu chương`,`Nhân chia thật nhanh, ta cùng lên đường`,`Mỗi ngày một chút, chăm chỉ không ngừng`,`Lớp Ba An Bình Tây, ta là siêu sao!`]]],nl=`<em class="g-hand" aria-hidden="true">👆</em>`;function rl(){let e=Y();return[{title:`Chọn tên của em`,text:`Bấm <b>Bắt đầu</b>, tìm tên của em rồi bấm vào. Kiểm tra lại tên và bấm <b>Đúng rồi, vào học!</b>`,art:`
        <div class="g-players">
          <span class="g-p"><img src="${z(`hs-nu`)}" alt=""><i>Lan</i></span>
          <span class="g-p on"><img src="${z(`hs-nam`)}" alt=""><i>An</i>${nl}</span>
          <span class="g-p"><img src="${z(`hs-nu`)}" alt=""><i>Hà</i></span>
        </div>
        <span class="g-btn green">${H(`play`)} Đúng rồi, vào học!</span>`},{title:`Ôn tập`,text:`Chọn <b>phép nhân</b> hoặc <b>phép chia</b>, chọn các bảng em muốn luyện, rồi bấm <b>Bắt đầu luyện</b>.`,art:`
        <div class="g-seg"><span class="on">× Nhân</span><span>: Chia</span><span>×: Cả hai</span></div>
        <div class="g-chips"><span class="on">×2</span><span class="on">×3</span><span>×4</span><span class="on">×5${nl}</span></div>
        <span class="g-btn green">Bắt đầu luyện ${H(`next`)}</span>`},{title:`Trả lời thật nhanh`,text:`Đọc phép tính và bấm vào đáp án đúng.${s?` Trên máy tính có thể bấm phím <b>1, 2, 3, 4</b>.`:``} Đúng nhiều câu liền nhau sẽ được <b>🔥 combo</b>!`,art:`
        <div class="g-q">3 × 4 = <b>?</b></div>
        <div class="g-ans"><span>9<i>1</i></span><span class="ok">12<i>2</i>${nl}</span><span>16<i>3</i></span><span>13<i>4</i></span></div>
        <span class="g-pill">${H(`fire`)} x5 · Tuyệt vời!</span>`},{title:`Xác lập kỉ lục`,text:`Làm <b>${e.recordCount} câu</b> càng nhanh càng giỏi. Chọn sai bị cộng <b>${e.penaltySec} giây</b>, nên hãy bình tĩnh và chính xác nhé!`,art:`
        <div class="g-row"><span class="g-pill gold">${H(`clock`)} 25,40s</span><span class="g-pen">+${e.penaltySec} giây</span></div>
        <div class="g-rec">${H(`trophy`)} Kỉ lục mới!</div>
        <img class="g-kid" src="${z(`hs-nam-vui`)}" alt="">`},{title:F(),text:`${R(N())} giao bài ở mục <b>${F()}</b>. Em vào làm từng bộ đề, đúng hết sẽ được dấu ✔.`,art:`
        <div class="g-teacher">${ea(`md`)}<span>${R(N())} giao bài!</span></div>
        <div class="g-set">${H(`file`)}<span><b>Toán có lời văn</b><small>8 câu</small></span><i>${H(`check`)}</i></div>`},{title:`Thành tích & xếp hạng`,text:`Xem <b>Thành tích</b> để biết bảng nào em còn yếu. Xem <b>Xếp hạng lớp</b> để thi đua cùng các bạn. Chơi mỗi ngày để giữ <b>chuỗi ngày 🔥</b>!`,art:`
        <div class="g-podium"><span class="s2">2</span><span class="s1">1</span><span class="s3">3</span></div>
        <div class="g-row"><span class="g-pill">${H(`fire`)} 5 ngày liên tiếp</span><span class="g-pill gold">${H(`medal`)} Thẻ thành tích</span></div>`}]}var il={intro:function(){let e=B(`
    <section class="s-intro">
      ${G(`nen-trang-chu`)}
      <header class="topbar"><span class="icon-sp"></span><div class="tb-title"></div><div class="tb-right" data-slot="song"></div></header>
      <div class="col center">
        <img class="owl-hero bob" src="${z(`linh-vat`)}" alt="Linh vật cú thông thái">
        ${lr(`xl`)}
        ${ta(`intro-card`)}
        <div class="intro-actions">
          <img class="intro-kid left" src="${z(`hs-nam`)}" alt="">
          <div class="intro-btns">
            <button class="btn primary xl pulse" data-act="start">${H(`play`)} Bắt đầu</button>
            <button class="btn ghost-d" data-act="guide">${H(`info`)} Cách chơi</button>
          </div>
          <img class="intro-kid right" src="${z(`hs-nu`)}" alt="">
        </div>
        ${tr()?``:na()}
        ${!s&&ii()?ia():``}
      </div>
    </section>`),t=li(e);e.querySelector(`[data-slot="song"]`).innerHTML=t.html;let n=null;return q(e,{songToggle:()=>t.toggle(),guide(){O(),j(`guide`,{from:`intro`})},start(){O(),A(`go`),C()?j(`welcome`):h().students.length?j(`players`):j(`onboard`,{first:!0})}}),{el:e,music:ci(),musicOpts:si(),mounted(){n=t.mount()},destroy(){n?.()}}},welcome:function({picked:e=!1}={}){let t=C();if(!t)return setTimeout(()=>j(`players`)),{el:B(`<section></section>`)};let n=ns(t.id),r=uo(t.id),i=lo(t.id),a=so(t.id),o=di(t),s;s=e?`Đúng là em phải không? Kiểm tra lại tên nhé!`:n.plays?i?`Hôm nay em đã luyện <b>${i} lượt</b>. Thêm lượt nữa nào!`:r?`Em đang có chuỗi <b>${r} ngày</b> liên tiếp – luyện hôm nay để giữ chuỗi nhé!`:`Lần trước em luyện <b>${sr(n.last)}</b>. Mình cùng ôn lại nhé!`:`Hôm nay mình bắt đầu hành trình siêu sao nhé!`;let c=B(`
    <section class="s-welcome">
      ${G(`nen-trang-chu`)}
      <header class="topbar"><span class="icon-sp"></span><div class="tb-title"></div><div class="tb-right" data-slot="song"></div></header>
      <div class="col center">
        <div class="wl-left">
          ${lr(`sm`)}
          <img class="wl-kid bob" src="${ir(t,e?``:`vui`)}" alt="">
        </div>
        <div class="wl-right">
          <p class="wl-hi">${function(){let e=new Date().getHours();return e<11?`Chào buổi sáng`:e<13?`Chào buổi trưa`:e<18?`Chào buổi chiều`:`Chào buổi tối`}()}!</p>
          <h2 class="wl-title">${e?`Xin chào`:`Chào mừng`} <span>${o}</span>${e?`!`:` quay lại!`}</h2>
          ${t.name&&t.name!==t.nick?`<p class="wl-full">${H(`user`)} ${R(t.name)}</p>`:``}
          <div class="wl-say">${ea(`sm`)}<p class="wl-line"><small>${R(N())}:</small> ${s}</p></div>
          ${n.plays?`
          <div class="wl-stats">
            <div><span>${H(`fire`)}</span><b>${r}</b><small>ngày liên tiếp</small></div>
            <div><span>${H(`trophy`)}</span><b>${a?.best?V(Q(a.best))+`s`:`—`}</b><small>${a?R(a.label):`kỉ lục`}</small></div>
            <div><span>${H(`target`)}</span><b>${n.plays}</b><small>lượt đã chơi</small></div>
          </div>`:``}
          <button class="btn primary xl block pulse" data-act="enter">${H(`play`)} ${e?`Đúng rồi, vào học!`:`Vào học thôi!`}</button>
          <button class="btn link wl-switch" data-act="switch">Không phải ${o}? <b>Chọn bạn khác</b></button>
          <button class="btn link wl-switch" data-act="guide">${H(`info`)} Xem cách chơi</button>
        </div>
      </div>
    </section>`),l=li(c);c.querySelector(`[data-slot="song"]`).innerHTML=l.html;let u=null;return q(c,{songToggle:()=>l.toggle(),enter(){O(),A(`go`),j(`home`)},guide(){O(),j(`guide`,{from:`welcome`})},switch(){O(),j(`players`)}}),{el:c,music:ci(),musicOpts:si(),onBack:()=>j(`players`),mounted(){u=l.mount()},destroy(){u?.()}}},guide:function({from:e}={}){let t=rl(),n=0,r=B(`
    <section class="s-guide">
      ${G(`nen-trang-chu`)}
      ${K({title:`Cách chơi`})}
      <div class="col">
        <div class="g-card">
          <div class="g-step"><span data-n></span>/${t.length}</div>
          <div class="g-art" data-art></div>
          <h2 class="g-title" data-title></h2>
          <p class="g-text" data-text></p>
        </div>
        <div class="g-dots">${t.map((e,t)=>`<button class="g-dot" data-act="dot" data-k="${t}" aria-label="Trang ${t+1}"></button>`).join(``)}</div>
        <div class="g-nav">
          <button class="btn ghost-d" data-act="prev">${H(`back`)} Quay lại</button>
          <button class="btn primary" data-act="next"></button>
        </div>
      </div>
    </section>`);function i(e=0){let i=t[n];I(`[data-n]`,r).textContent=n+1,I(`[data-title]`,r).textContent=i.title,I(`[data-text]`,r).innerHTML=i.text;let a=I(`[data-art]`,r);a.innerHTML=i.art,a.classList.remove(`in-l`,`in-r`),a.offsetWidth,e&&a.classList.add(e>0?`in-r`:`in-l`),L(`.g-dot`,r).forEach((e,t)=>e.classList.toggle(`on`,t===n)),I(`[data-act="prev"]`,r).disabled=n===0,I(`[data-act="next"]`,r).innerHTML=n===t.length-1?`${H(`play`)} Chơi thôi!`:`Tiếp ${H(`next`)}`}let a=()=>j(e||(C()?`home`:`intro`)),o=e=>{let r=n+e;if(!(r<0)){if(r>=t.length)return A(`go`),j(C()?`home`:`intro`);n=r,A(`pop`),i(e)}},s=null;r.addEventListener(`touchstart`,e=>{s=e.touches[0].clientX},{passive:!0}),r.addEventListener(`touchend`,e=>{if(s==null)return;let t=e.changedTouches[0].clientX-s;s=null,Math.abs(t)>50&&o(t<0?1:-1)});let c=e=>{e.key===`ArrowRight`?o(1):e.key===`ArrowLeft`&&o(-1)};return document.addEventListener(`keydown`,c),q(r,{prev:()=>o(-1),next:()=>o(1),dot:e=>{let t=+e.dataset.k;o(t-n)},onBack:a}),i(),{el:r,onBack:a,destroy:()=>document.removeEventListener(`keydown`,c)}},players:function(){let e=h().students,t=C()?.id,n=B(`
    <section class="s-players">
      ${G(`nen-trang-chu`,`dim`)}
      <header class="topbar">
        <button class="icon-btn" data-act="back" aria-label="Về màn hình bắt đầu" title="Về màn hình bắt đầu">${H(`back`)}</button>
        <div class="tb-title"></div>
        <div class="tb-right">${ai()}</div>
      </header>
      <div class="col">
        ${lr(`sm`)}
        <div class="panel">
          <h2 class="panel-title">Ai đang luyện tập nào?</h2>
          ${e.length>8?`<label class="search">${H(`search`)}<input type="search" placeholder="Tìm tên…" aria-label="Tìm tên"></label>`:``}
          <div class="pgrid scroll-area">
            ${e.map(e=>`
              <button class="pcard ${e.id===t?`last`:``}" data-act="pick" data-id="${e.id}" data-q="${R(rc(e.nick+` `+e.name))}">
                ${ui(e)}
                <span class="pname">${di(e)}</span>
                ${e.id===t?`<em>lần trước</em>`:``}
              </button>`).join(``)}
            <button class="pcard add" data-act="add">${H(`plus`)}<span class="pname">Thêm bạn</span></button>
          </div>
        </div>
        <button class="btn ghost sm teacher-link" data-act="teacher">${H(`lock`)} Khu vực ${s?`giáo viên`:`giáo viên / phụ huynh`}</button>
      </div>
    </section>`),r=I(`input`,n);return r?.addEventListener(`input`,()=>{let e=rc(r.value.trim());L(`.pcard[data-q]`,n).forEach(t=>t.hidden=e&&!t.dataset.q.includes(e))}),q(n,{pick(e){se(e.dataset.id),j(`welcome`,{picked:!0})},add:()=>j(`onboard`,{first:!1}),teacher:()=>ls(),onBack:()=>j(`intro`)}),{el:n,music:`menu`,layout:`fill`,onBack:()=>j(`intro`)}},onboard:function({first:e=!1}={}){let t=`nam`,n=B(`
    <section class="s-onboard">
      ${G(`nen-choi`)}
      ${e?``:`<header class="topbar"><button class="icon-btn" data-act="back" aria-label="Quay lại">${H(`back`)}</button><div class="tb-title"></div><span class="icon-sp"></span></header>`}
      <div class="col center">
        <div class="glass card-onboard">
          ${lr(`md`)}
          <p class="muted">Nhập tên, chọn nhân vật và bắt đầu hành trình nhé!</p>
          <div class="char-pick">
            <button class="char on" data-act="char" data-v="nam"><img src="${z(`hs-nam`)}" alt=""><span>Học sinh nam</span><i class="tick">${H(`check`)}</i></button>
            <button class="char" data-act="char" data-v="nu"><img src="${z(`hs-nu`)}" alt=""><span>Học sinh nữ</span><i class="tick">${H(`check`)}</i></button>
          </div>
          <label class="field">
            <span>Tên của em</span>
            <input id="ob-name" maxlength="24" autocomplete="off" placeholder="Ví dụ: Bảo Ngọc" enterkeyhint="go">
          </label>
          <button class="btn primary lg block" data-act="go" disabled>Bắt đầu hành trình ${H(`next`)}</button>
          <p class="tiny">Không cần tài khoản • Tiến trình lưu trên thiết bị</p>
        </div>
      </div>
    </section>`),r=I(`#ob-name`,n),i=I(`[data-act="go"]`,n);return r.addEventListener(`input`,()=>i.disabled=!r.value.trim()),r.addEventListener(`keydown`,e=>{e.key===`Enter`&&r.value.trim()&&i.click()}),q(n,{char(e){t=e.dataset.v,L(`.char`,n).forEach(t=>t.classList.toggle(`on`,t===e))},go(){O();let e=r.value.trim().replace(/\s+/g,` `),n={id:d(),name:e,nick:e,char:t};h().students.push(n),se(n.id),A(`go`),j(`home`)},onBack:()=>j(h().students.length?`players`:`intro`)}),{el:n,music:`menu`,onBack:()=>j(h().students.length?`players`:`intro`)}},home:function(){let e=C(),t=so(e.id),n=h().sets.filter(e=>e.enabled&&e.questions?.length),r=B(`
    <section class="s-home">
      ${G(`nen-trang-chu`)}
      <header class="topbar">
        <div class="brand"><img src="${z(`linh-vat`)}" alt=""><span>${R(M().className)}</span></div>
        <div class="tb-title"></div>
        <div class="tb-right">
          <button class="icon-btn help" data-act="guide" aria-label="Cách chơi" title="Cách chơi">?</button>
          <button class="icon-btn" data-act="players" aria-label="Đổi người chơi" title="Đổi người chơi">${H(`users`)}</button>
          ${ai()}
          <button class="icon-btn" data-act="settings" aria-label="Cài đặt">${H(`gear`)}</button>
        </div>
      </header>
      <div class="col">
        ${lr(`md`)}
        <div class="hello">Chào siêu sao <b>${di(e)}</b>!</div>
        <div class="stage">
          <img class="hero bob" src="${ir(e)}" alt="">
          <div class="badge left">
            <span class="b-ic">${H(`fire`)}</span>
            <span><small>Hôm nay</small><b>${lo(e.id)} lượt</b><small>${uo(e.id)} ngày liên tiếp</small></span>
          </div>
          <div class="badge right gold">
            <small>Kỉ lục tốt nhất</small>
            <b>${t?.best?V(Q(t.best))+`s`:`—`}</b>
            ${t?`<small>${t.label}</small>`:`<small>Chưa có</small>`}
          </div>
        </div>
        <nav class="menu">
          <button class="mbtn green" data-act="practice">
            <span class="m-ic">${H(`target`)}</span><span><small>Luyện nhanh – nhớ lâu</small><b>Ôn tập</b></span>${H(`next`,`m-go`)}
          </button>
          <button class="mbtn orange" data-act="record">
            <span class="m-ic">${H(`bolt`)}</span><span><small>Đua thời gian – phá kỉ lục</small><b>Xác lập kỉ lục</b></span>${H(`next`,`m-go`)}
          </button>
          ${n.length?`
          <button class="mbtn pink" data-act="sets">
            <span class="m-ic">${H(`file`)}</span><span><small>${n.length} bộ đề ${P()} giao</small><b>${F()}</b></span>${H(`next`,`m-go`)}
          </button>`:``}
          <div class="mrow">
            <button class="mbtn blue sm" data-act="board"><span class="m-ic">${H(`trophy`)}</span><span><b>Xếp hạng lớp</b></span></button>
            <button class="mbtn purple sm" data-act="me"><span class="m-ic">${H(`chart`)}</span><span><b>Thành tích</b></span></button>
          </div>
        </nav>
        ${!s&&ii()?ia():``}
      </div>
    </section>`);return q(r,{guide:()=>j(`guide`,{from:`home`}),practice:()=>j(`setup`,{mode:`luyen`}),record:()=>j(`setup`,{mode:`kiluc`}),sets:()=>j(`sets`),board:()=>j(`leaderboard`),me:()=>j(`me`),settings:()=>j(`settings`),players:()=>j(s||h().students.length>1?`players`:`onboard`,{first:!1}),onBack:()=>s?j(`players`):null}),{el:r,music:`menu`,onBack:()=>s&&j(`players`)}},setup:function({mode:e=`luyen`}){let t=h().settings,n=Y(),r=X(),i=C(),a=e===`kiluc`,o=(a?t.lastRecord:t.lastPractice)||{},s={op:o.op||`nhan`,tables:(o.tables||r).filter(e=>r.includes(e)),table:r.includes(o.table)||o.table===`all`?o.table:`all`,n:n.practiceCounts.includes(o.n)?o.n:n.practiceCounts[n.practiceCounts.length-1]};s.tables.length||(s.tables=[...r]);let c=B(`
    <section class="s-setup">
      ${G(`nen-trang-chu`,`dim`)}
      ${K({title:a?`Xác lập kỉ lục`:`Ôn tập`})}
      <div class="col">
        <div class="hint ${a?`orange`:`green`}">
          <img src="${z(`linh-vat`)}" alt="">
          <div>
            <b>${a?`${n.recordCount} câu – càng nhanh càng giỏi!`:`Hôm nay mình luyện gì?`}</b>
            <p>${a?`Chọn sai bị cộng <b>${n.penaltySec} giây</b>. Bình tĩnh, chính xác nhé!`:`Chọn phép tính và bảng cửu chương em muốn chinh phục.`}</p>
          </div>
        </div>
        <div class="panel light">
          <h4>1. Phép tính</h4>
          <div data-slot="op"></div>
          <h4 class="row-between">2. ${a?`Chọn hạng mục`:`Bảng cửu chương`}
            ${a?``:`<button class="link" data-act="all">Chọn tất cả</button>`}</h4>
          <div data-slot="tables"></div>
          ${a?``:`<h4>3. Số câu</h4><div data-slot="n"></div>`}
        </div>
        <button class="btn ${a?`orange`:`primary`} lg block sticky-cta" data-act="start">
          ${a?H(`bolt`)+` Bắt đầu thử thách`:`Bắt đầu luyện `+H(`next`)}
        </button>
      </div>
    </section>`),l=()=>s.op===`chia`?`:`:s.op===`tron`?`×:`:`×`;function u(){if(I(`[data-slot="op"]`,c).innerHTML=J(`op`,ic,s.op),a){let e=e=>{let t=ao(i.id,no(s.op,e));return t?`${V(Q(t))}s`:`Chưa có`};I(`[data-slot="tables"]`,c).innerHTML=`
        <div class="tgrid">${r.map(t=>`
          <button class="tchip rec ${s.table===t?`on`:``}" data-act="pick" data-t="${t}">
            <b><small>${l()}</small>${t}</b><em>${e(t)}</em>
          </button>`).join(``)}
          <button class="tchip rec wide ${s.table===`all`?`on`:``}" data-act="pick" data-t="all">
            <b>Tất cả ${r[0]}–${r[r.length-1]}</b><em>${e(`all`)}</em>
          </button>
        </div>`}else I(`[data-slot="tables"]`,c).innerHTML=`
        <div class="tgrid">${r.map(e=>`
          <button class="tchip ${s.tables.includes(e)?`on`:``}" data-act="toggle" data-t="${e}">
            <b><small>${l()}</small>${e}</b>${s.tables.includes(e)?`<i class="tick">${H(`check`)}</i>`:``}
          </button>`).join(``)}
        </div>`,I(`[data-slot="n"]`,c).innerHTML=J(`n`,n.practiceCounts.map(e=>[String(e),`${e} câu`]),String(s.n)),I(`[data-act="all"]`,c).textContent=s.tables.length===r.length?`Bỏ chọn`:`Chọn tất cả`;I(`[data-act="start"]`,c).disabled=!a&&!s.tables.length,ln()}return u(),q(c,{op(e){s.op=e.dataset.v,u()},n(e){s.n=+e.dataset.v,u()},pick(e){s.table=e.dataset.t===`all`?`all`:+e.dataset.t,u()},toggle(e){let t=+e.dataset.t;s.tables=s.tables.includes(t)?s.tables.filter(e=>e!==t):[...s.tables,t].sort((e,t)=>e-t),u()},all(){s.tables=s.tables.length===r.length?[]:[...r],u()},start(){a?(t.lastRecord={op:s.op,table:s.table},_(),j(`quiz`,{mode:`kiluc`,key:no(s.op,s.table)})):(t.lastPractice={op:s.op,tables:s.tables,n:s.n},_(),j(`quiz`,{mode:`luyen`,op:s.op,tables:s.tables,n:s.n}))}}),{el:c,music:`menu`}},quiz:function(e){let{mode:t}=e,n=Y(),r=t===`kiluc`,i,a,o,s,c;t===`de`?(c=h().sets.find(t=>t.id===e.setId),i=to(c),a=`de`,o=[],s=c.title):r?(a=e.key.split(`:`)[0],o=function(e){let t=e.split(`:`)[1];return t===`all`?X():[+t]}(e.key),i=eo(a,o,n.recordCount),s=Z(e.key)):(a=e.op,o=e.tables,i=eo(a,o,e.n),s=`Luyện tập`);let l=i.length,u=B(`
    <section class="s-quiz">
      ${G(`nen-choi`)}
      <header class="topbar quizbar">
        <button class="icon-btn" data-act="back" aria-label="Dừng">${H(`back`)}</button>
        <div class="qprog">
          <div class="qcount">Câu <b data-q>1</b>/${l}</div>
          <div class="bar"><i data-bar></i></div>
        </div>
        <div class="pill ${r?`timer`:`combo`}" data-pill>${r?H(`clock`)+`<span data-time>0,00s</span>`:H(`fire`)+`<span data-combo>x0</span>`}</div>
      </header>
      <div class="col quiz-col">
        <div class="qcard">
          <span class="qtag ${r?`gold`:``}">${H(r?`trophy`:`target`)} ${R(s)}</span>
          <div class="qtext" data-text></div>
          <div class="qfb" data-fb></div>
          <div class="penalty" data-pen></div>
        </div>
        <div class="answers" data-ans></div>
        <p class="kbd-hint">Mẹo: bấm phím 1 – ${n.choices} trên bàn phím để chọn nhanh</p>
      </div>
      ${r?`<div class="countdown" data-cd></div>`:``}
    </section>`),f=0,p=0,ee=0,m=0,g=0,v=0,y=!1,te=!0,ne=0,re=0,b=!1,ie=new Set,ae={},x=I(`[data-text]`,u),S=I(`[data-ans]`,u),oe=I(`[data-fb]`,u);function se(){let e=i[f];y=!1,I(`[data-q]`,u).textContent=f+1,I(`[data-bar]`,u).style.width=f/l*100+`%`,x.innerHTML=e.op===`de`?R(e.text):R(e.text).replace(`?`,`<span class="qm">?</span>`),x.classList.toggle(`long`,!!e.long),x.classList.remove(`pop`),x.offsetWidth,x.classList.add(`pop`),oe.className=`qfb`,oe.textContent=``,S.className=`answers c${e.options.length}${e.long||e.options.some(e=>String(e).length>6)?` wide`:``}`,S.innerHTML=e.options.map((e,t)=>`<button class="ans" data-act="ans" data-silent="1" data-k="${t}"><span>${R(e)}</span><i>${t+1}</i></button>`).join(``),te=!1,(f===0||e.long)&&ln()}function ce(e,t){oe.className=`qfb show `+t,oe.innerHTML=e}function le(e){if(te||b)return;let t=i[f],a=L(`.ans`,S)[e];if(!a||a.disabled)return;let o=t.op===`de`?`de`:`${t.op}:${t.t}`;if(String(t.options[e])===String(t.ans))te=!0,a.classList.add(`ok`),ae[o]??=[0,0],ae[o][1]++,y?A(`correct`):(p++,ae[o][0]++,m++,g=Math.max(g,m),m>=2&&ce(`${H(`fire`)} x${m} · ${oc(m)}`,`good`),ac.some(([e])=>e===m)?A(`combo`,m):A(`correct`)),r||(I(`[data-combo]`,u).textContent=`x`+m),setTimeout(w,y?500:380);else if(ee++,m=0,r||(I(`[data-combo]`,u).textContent=`x0`),ie.add(t.full),y=!0,a.classList.add(`bad`),a.disabled=!0,A(`wrong`),r){v+=n.penaltySec*1e3,A(`penalty`);let e=I(`[data-pen]`,u);e.textContent=`+${n.penaltySec} giây`,e.classList.remove(`show`),e.offsetWidth,e.classList.add(`show`),ce(`Chưa đúng – chọn lại nhé!`,`bad`)}else te=!0,ae[o]??=[0,0],ae[o][1]++,L(`.ans`,S).forEach((e,n)=>String(t.options[n])===String(t.ans)&&e.classList.add(`reveal`)),ce(`Đáp án đúng: <b>${R(t.full)}</b>`,`bad`),setTimeout(w,1500)}function w(){if(!b){if(++f>=l)return T();se()}}function T(){b=!0,cancelAnimationFrame(re);let n=Math.round(performance.now()-ne);I(`[data-bar]`,u).style.width=`100%`;let i={id:d(),sid:C().id,mode:t,op:a,tables:o,key:r?e.key:t===`de`?`de:`+c.id:null,setTitle:c?.title,total:l,correct:r?l:p,firstTry:p,wrong:ee,timeMs:n,penaltyMs:v,maxCombo:g,at:Date.now(),miss:[...ie],per:ae};h().results.push(i),_(),setTimeout(()=>j(`result`,{id:i.id,replay:e},{replace:!0}),450)}function ue(){let e=performance.now()-ne+v;I(`[data-time]`,u).textContent=V(e)+`s`,re=requestAnimationFrame(ue)}function E(){ne=performance.now(),se(),r&&ue()}async function D(){if(b)return;let e=te;te=!0,await W(`Dừng lượt chơi?`,`Kết quả lượt này sẽ không được lưu.`,`Dừng lại`,`danger`)?(b=!0,cancelAnimationFrame(re),j(t===`de`?`sets`:`setup`,{mode:t})):te=e}let de=e=>{let t=parseInt(e.key,10);t>=1&&t<=9&&le(t-1)};return document.addEventListener(`keydown`,de),q(u,{ans:e=>le(+e.dataset.k),back:D}),{el:u,music:`quiz`,mounted:function(){if(!l)x.textContent=`Chưa có câu hỏi`;else if(r){let e=I(`[data-cd]`,u),t=3,n=()=>{b||(t>0?(e.innerHTML=`<b>${t}</b>`,A(`tick`),t--,setTimeout(n,700)):(e.innerHTML=`<b class="go">Bắt đầu!</b>`,A(`go`),setTimeout(()=>{e.remove(),E()},500)))};n()}else E()},onBack:D,destroy(){b=!0,cancelAnimationFrame(re),document.removeEventListener(`keydown`,de)}}},result:function({id:e,replay:t}){let n=h().results.find(t=>t.id===e),r=C();if(!n||!r)return setTimeout(()=>j(`home`)),{el:B(`<section></section>`)};let i=n.mode===`kiluc`,a=n.firstTry/n.total,o,s,c=!1,l=n.miss?.length?`<div class="panel light miss">
        <h4>${H(`star`)} Những câu cần nhớ</h4>
        <div class="chips">${n.miss.map(e=>`<span class="chip">${R(e)}</span>`).join(``)}</div>
      </div>`:``;if(i){let e=ao(r.id,n.key,n.id),t=Q(n),i=!e||t<Q(e);c=i;let a=is(n.key),u=function(e,t){let n=e.findIndex(e=>e.s.id===t);return n<0?null:n+1}(a,r.id),d=ao(r.id,n.key);o=`
      <div class="res-head">
        <img class="res-kid ${i?`jump`:``}" src="${ir(r,i?`vui`:`coglen`)}" alt="">
        <div>
          <span class="kicker">${R(Z(n.key))}</span>
          ${i?`<div class="newrec">${H(`trophy`)} Kỉ lục mới!</div>`:`<div class="kicker2">Hoàn thành!</div>`}
          <div class="bigtime">${V(t)}<small>giây</small></div>
          <p class="res-sub">${i?e?`Nhanh hơn kỉ lục cũ <b>${V(Q(e)-t)} giây</b>!`:`Kỉ lục đầu tiên của em!`:`Kỉ lục của em: <b>${V(Q(d))}s</b> – chỉ còn <b>${V(t-Q(d))} giây</b> nữa thôi!`}</p>
          ${a.length>1&&u?`<p class="rank-line">${H(`medal`)} Hạng <b>${u}</b> / ${a.length} trong lớp</p>`:``}
        </div>
      </div>
      <div class="stats4">
        <div><b>${n.firstTry}/${n.total}</b><small>Đúng ngay</small></div>
        <div><b>${n.wrong}</b><small>Lần chọn sai</small></div>
        <div><b>+${V(n.penaltyMs)}s</b><small>Thời gian phạt</small></div>
        <div><b>${V(n.timeMs)}s</b><small>Làm bài</small></div>
      </div>
      ${l}
      <div class="actions">
        <button class="btn primary lg block" data-act="cert">${H(`download`)} Tải thẻ thành tích</button>
        <button class="btn orange lg block" data-act="again">${H(`bolt`)} Thử lại</button>
        <button class="btn ghost block" data-act="home">${H(`home`)} Về trang chủ</button>
      </div>`,s=i?`win`:`menu`,setTimeout(()=>A(i?`record`:`finish`),200)}else{let e=a===1?`Xuất sắc!`:a>=.8?`Giỏi lắm!`:a>=.5?`Khá lắm!`:`Cố lên nào!`,t=a===1?`Em trả lời đúng tất cả các câu. Thử xác lập kỉ lục nhé!`:a>=.8?`Sắp thành siêu sao rồi! Ôn lại vài câu bên dưới nhé.`:a>=.5?`Em đang tiến bộ. Luyện thêm một lượt nữa nào!`:`Không sao cả! Mình học chậm mà chắc, luyện lại nhé.`;c=a>=.8,o=`
      <div class="res-center">
        <img class="res-kid big ${c?`jump`:``}" src="${ir(r,c?`vui`:`coglen`)}" alt="">
        <span class="kicker">${n.mode===`de`?R(n.setTitle||F()):`Hoàn thành!`}</span>
        <h2 class="res-title">${e}</h2>
        <p class="res-sub">${t}</p>
      </div>
      <div class="panel light res-card">
        <div class="ring" style="--p:${Math.round(a*100)}"><b>${Math.round(a*100)}%</b><small>chính xác</small></div>
        <div class="stats4">
          <div><b>${n.firstTry}</b><small>Câu đúng</small></div>
          <div><b>${n.total-n.firstTry}</b><small>Câu sai</small></div>
          <div><b>x${n.maxCombo}</b><small>Combo</small></div>
          <div><b>${V(n.timeMs/n.total).replace(/,(\d)\d$/,`,$1`)}s</b><small>TB mỗi câu</small></div>
        </div>
      </div>
      ${l}
      <div class="actions">
        <button class="btn primary lg block" data-act="again">${H(`refresh`)} Luyện lại</button>
        ${n.mode===`luyen`?`<button class="btn orange lg block" data-act="tryrec">${H(`trophy`)} Thử xác lập kỉ lục</button>`:``}
        <button class="btn ghost block" data-act="home">${H(`home`)} Về trang chủ</button>
      </div>`,s=c?`win`:`menu`,setTimeout(()=>A(`finish`),200)}let u=B(`
    <section class="s-result">
      ${G(`nen-ket-qua`)}
      <div class="col">${o}</div>
    </section>`);return q(u,{again:()=>j(`quiz`,t||(i?{mode:`kiluc`,key:n.key}:{mode:`luyen`,op:n.op,tables:n.tables,n:n.total})),tryrec:()=>j(`setup`,{mode:`kiluc`}),home:()=>j(`home`),async cert(e){e.disabled=!0;try{let e=await dc(n,r),t=e.toDataURL(`image/png`),i=`the-thanh-tich-${ni(r.nick||r.name)}-${ni(Z(n.key))}.png`,a=()=>e.toBlob(e=>{ti(e,i),U(`Đã lưu thẻ thành tích!`,`good`)},`image/png`);await dr({title:`Thẻ thành tích của em`,wide:!0,html:`<img class="cert-preview" src="${t}" alt="Thẻ thành tích"><p class="tiny center">Trên điện thoại: nhấn giữ vào ảnh để lưu.</p>`,actions:[{label:`Đóng`,value:null},{label:`${H(`download`)} Lưu ảnh`,cls:`primary`,value:()=>a()}]})}catch{U(`Không tạo được thẻ, thử lại nhé!`,`bad`)}finally{e.disabled=!1}}}),{el:u,music:s,musicOpts:s===`win`?{restart:!0}:{},mounted(){c&&ri(u)},onBack:()=>j(`home`)}},leaderboard:function(){let e=C(),t=X(),n={tab:`fast`,op:`nhan`,table:`all`},r=B(`
    <section class="s-board">
      ${G(`nen-choi`)}
      ${K({title:`Bảng xếp hạng lớp`})}
      <div class="col">
        <div data-slot="tabs"></div>
        <div data-slot="filters"></div>
        <div data-slot="list" class="scroll-area"></div>
      </div>
    </section>`);function i(t,n,r,i=``){return`<li class="lrow ${t.s.id===e?.id?`me`:``}">
      <span class="lrank">${n+1}</span>${ui(t.s,`sm`)}
      <span class="lname">${di(t.s)}${i?`<small>${i}</small>`:``}</span>
      <span class="lval">${r}</span></li>`}function a(t,n){return`<div class="podium">${[t[1],t[0],t[2]].map((t,r)=>t?`
      <div class="pod p${[2,1,3][r]} ${t.s.id===e?.id?`me`:``}">
        ${ui(t.s,`lg`)}
        <span class="pname">${di(t.s)}</span>
        <span class="pval">${n(t)}</span>
        <div class="step">${[2,1,3][r]}</div>
      </div>`:`<div class="pod empty"></div>`).join(``)}</div>`}function o(){I(`[data-slot="tabs"]`,r).innerHTML=J(`tab`,[[`fast`,`Nhanh nhất`],[`dil`,`Chăm chỉ`],[`acc`,`Chính xác`]],n.tab);let e,o,s,c;n.tab===`fast`?(I(`[data-slot="filters"]`,r).innerHTML=`
        ${J(`op`,[[`nhan`,`× Nhân`],[`chia`,`: Chia`],[`tron`,`×: Cả hai`]],n.op)}
        <div class="tscroll">${[...t,`all`].map(e=>`<button class="tpill ${n.table===e?`on`:``}" data-act="t" data-t="${e}">${e===`all`?`Tất cả`:`Bảng `+e}</button>`).join(``)}</div>`,e=is(no(n.op,n.table)),o=e=>V(e.value)+`s`,s=()=>``,c=`Thời gian tốt nhất của mỗi bạn (đã cộng giây phạt).`):n.tab===`dil`?(I(`[data-slot="filters"]`,r).innerHTML=``,e=as(),o=e=>`${e.value} câu`,s=e=>`${e.plays} lượt`,c=`Số câu đã luyện trong tuần này (từ Thứ Hai).`):(I(`[data-slot="filters"]`,r).innerHTML=``,e=os(),o=e=>ar(e.value),s=e=>`${e.qs} câu`,c=`30 ngày gần đây – cần làm ít nhất 40 câu.`),I(`[data-slot="list"]`,r).innerHTML=e.length?`<div class="board-grid"><div><p class="note-sm">${c}</p>${a(e,o)}</div>
         <ol class="lboard">${e.slice(3).map((e,t)=>i(e,t+3,o(e),s(e))).join(``)}</ol></div>`:ra(`Chưa có ai trong bảng này.<br>Hãy là người đầu tiên nhé!`)}return o(),q(r,{tab(e){n.tab=e.dataset.v,o()},op(e){n.op=e.dataset.v,o()},t(e){n.table=e.dataset.t===`all`?`all`:+e.dataset.t,o()}}),{el:r,music:`menu`,layout:`fill`,onBack:()=>j(`home`)}},me:function(){let e=C(),t=ns(e.id),n=rs(e.id),r=io(e.id).slice(-8).reverse(),i=e=>e.mode===`kiluc`?Z(e.key):e.mode===`de`?e.setTitle||F():`Ôn tập`,a=B(`
    <section class="s-me">
      ${G(`nen-trang-chu`,`dim`)}
      ${K({title:`Thành tích của em`})}
      <div class="col">
        <div class="me-head">${ui(e,`lg`)}<div><b>${di(e)}</b><small>${R(e.name===e.nick?``:e.name)}</small></div></div>
        <div class="stats4 glass">
          <div><b>${t.plays}</b><small>Lượt chơi</small></div>
          <div><b>${t.qs}</b><small>Câu đã làm</small></div>
          <div><b>${ar(t.acc)}</b><small>Chính xác</small></div>
          <div><b>${uo(e.id)}</b><small>Ngày liên tiếp</small></div>
        </div>
        <div class="me-grid scroll-area">
        <div class="panel light"><h4>${H(`target`)} Độ thành thạo từng bảng (%)</h4>${ss(e.id)}</div>
        <div class="panel light"><h4>${H(`trophy`)} Kỉ lục của em</h4>${cs(e.id)}</div>
        ${n.length?`<div class="panel light"><h4>${H(`star`)} Câu em hay nhầm</h4>
          <div class="chips">${n.map(([e,t])=>`<span class="chip">${R(e)} <em>×${t}</em></span>`).join(``)}</div></div>`:``}
        <div class="panel light"><h4>${H(`clock`)} Gần đây</h4>
          ${r.length?`<ul class="reclist">${r.map(e=>`<li><span>${R(i(e))}<small>${sr(e.at)}</small></span>
            <b>${e.mode===`kiluc`?V(Q(e))+`s`:`${e.firstTry}/${e.total}`}</b></li>`).join(``)}</ul>`:`<p class="muted">Chưa có lượt chơi nào.</p>`}
        </div>
        </div>
      </div>
    </section>`);return q(a),{el:a,music:`menu`,layout:`fill`,onBack:()=>j(`home`)}},sets:function(){let e=C(),t=h().sets.filter(e=>e.enabled&&e.questions?.length),n=t=>{let n=h().results.filter(n=>n.sid===e.id&&n.key===`de:`+t);return n.length?Math.max(...n.map(e=>e.firstTry/e.total)):null},r=B(`
    <section class="s-sets">
      ${G(`nen-trang-chu`,`dim`)}
      ${K({title:F()})}
      <div class="col">
        <div class="hint pink">${ea(`md`)}<div><b>${R(N())} giao bài!</b><p>Chọn một bộ đề để làm nhé.</p></div></div>
        ${t.length?`<div class="setlist">${t.map(e=>{let t=n(e.id);return`<button class="setcard" data-act="open" data-id="${e.id}">
            <span class="m-ic">${H(`file`)}</span>
            <span class="st"><b>${R(e.title)}</b><small>${e.questions.length} câu${t==null?``:` • Tốt nhất: ${Math.round(t*100)}%`}</small></span>
            ${t===1?`<span class="done">${H(`check`)}</span>`:H(`next`,`m-go`)}
          </button>`}).join(``)}</div>`:ra(`${P()[0].toUpperCase()+P().slice(1)} chưa giao bộ đề nào.`)}
      </div>
    </section>`);return q(r,{open:e=>j(`quiz`,{mode:`de`,setId:e.dataset.id})}),{el:r,music:`menu`,onBack:()=>j(`home`)}},settings:function(){let e=h().settings,t=B(`
    <section class="s-settings">
      ${G(`nen-trang-chu`,`dim`)}
      ${K({title:`Cài đặt`})}
      <div class="col">
        <div class="panel light list">
          <button class="lrow2" data-act="music">${H(`music`)}<span>Nhạc nền</span>${el(e.music)}</button>
          <button class="lrow2" data-act="sfx">${H(`bolt`)}<span>Hiệu ứng âm thanh</span>${el(e.sfx)}</button>
          ${M().showSong?`<button class="lrow2" data-act="song">${H(`song`)}<span>Bài hát của lớp</span>${H(`next`)}</button>`:``}
          ${document.fullscreenEnabled?`<button class="lrow2" data-act="full">${H(`expand`)}<span>Toàn màn hình <small>(hoặc phím F11)</small></span>${H(`next`)}</button>`:``}
        </div>
        <div class="panel light list">
          <button class="lrow2" data-act="toStart">${H(`home`)}<span>Về màn hình bắt đầu <small>(màn có nút “Bắt đầu”)</small></span>${H(`next`)}</button>
          <button class="lrow2" data-act="players">${H(`users`)}<span>${s?`Đổi bạn chơi`:`Đổi / thêm người chơi`}</span>${H(`next`)}</button>

          <button class="lrow2" data-act="admin">${H(`lock`)}<span>Quản trị <small>(dành cho ${P()} chủ nhiệm)</small></span>${H(`next`)}</button>
        </div>
        <p class="about">Siêu Sao Cửu Chương • phiên bản 1.0.0<br>Ứng dụng do <b>Cô Nguyễn Thị Anh Thi</b> thực hiện<br>Trường Tiểu học An Bình Tây</p>
      </div>
    </section>`);return q(t,{music(t){ut(!e.music),t.querySelector(`.switch`).classList.toggle(`on`,e.music)},sfx(t){(function(e){et().sfx=e,_(),en()})(!e.sfx),t.querySelector(`.switch`).classList.toggle(`on`,e.sfx)},song:()=>j(`song`),toStart:()=>j(`intro`),full:()=>(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),players:()=>j(s||h().students.length>1?`players`:`onboard`,{first:!1}),admin:()=>ls()}),{el:t,music:`menu`,onBack:()=>j(`home`)}},song:function(){let e=B(`
    <section class="s-song">
      ${G(`nen-trang-chu`)}
      ${K({title:`Bài hát của lớp`})}
      <div class="col center">
        <img class="owl-hero sm bob" src="${z(`linh-vat`)}" alt="">
        <h2 class="song-title">Siêu Sao Cửu Chương</h2>
        <button class="btn primary xl round" data-act="toggle" aria-label="Phát / dừng">${H(`pause`)}</button>
        <div class="panel light lyrics scroll-area">
          ${tl.map(([e,t])=>`<h5>${e}</h5>${t.map(e=>`<p>${e}</p>`).join(``)}`).join(``)}
        </div>
      </div>
    </section>`),t=e.querySelector(`[data-act="toggle"]`),n=()=>{t.innerHTML=H(lt()===`song`?`pause`:`play`)},r=dt(n);return q(e,{toggle(){lt()===`song`?ct():st(`song`,{loop:!1,restart:!0}),n()}}),{el:e,music:`song`,layout:`fill`,musicOpts:{loop:!1,restart:!0},onBack:()=>j(`settings`),destroy:r}},teacher:function({tab:e=`lop`}={}){let t=h(),n={tab:e,range:`week`,editing:null},r=B(`
    <section class="s-teacher">
      ${G(`nen-choi`,`dim`)}
      ${K({title:`Quản trị`})}
      <div class="col wide">
        <div class="tscroll tabs" data-slot="tabs"></div>
        <div data-slot="body" class="scroll-area"></div>
      </div>
    </section>`),i=I(`[data-slot="body"]`,r);function a(){I(`.tb-title`,r).textContent=`Quản trị – ${N()}`,I(`[data-slot="tabs"]`,r).innerHTML=us().map(([e,t])=>`<button class="tpill ${n.tab===e?`on`:``}" data-act="tab" data-v="${e}">${t}</button>`).join(``),i.innerHTML={lop:o,hs:m,ch:v,de:ie,kq:ce,dl:le}[n.tab]()}function o(){let e=M(),t=(t,n,r)=>`<label class="field dark"><span>${n}</span><input class="in" data-p="${t}" value="${R(e[t])}" placeholder="${R(r)}"></label>`;return`
      <div class="panel light form">
        <h4>${H(`info`)} Thông tin lớp</h4>
        <p class="tiny">Dùng cho lớp khác: đổi các thông tin dưới đây, rồi vào mục <b>Học sinh</b> để dán danh sách lớp mới. Thông tin hiện ở màn hình mở đầu, trang chủ, thẻ thành tích và file kết quả.</p>
        <div class="grid2">
          ${t(`className`,`Tên lớp`,`Ví dụ: Lớp 3/3`)}
          ${t(`schoolYear`,`Năm học`,`Ví dụ: 2026-2027`)}
        </div>
        <div class="frow"><label>Ảnh ${P()} (hiện ở màn mở đầu, lời chào, đề của ${P()}, thẻ thành tích)</label>
          <div class="photo-row">
            ${ea(`xl`)}
            <div class="btnrow">
              <label class="btn sm primary">${H(`upload`)} Chọn ảnh khác<input type="file" accept="image/*" hidden data-photo></label>
              ${e.photo?`<button class="btn sm ghost-d" data-act="photoDefault">${H(`refresh`)} Dùng ảnh mặc định</button>`:``}
              ${e.photo===`none`?``:`<button class="btn sm ghost-d" data-act="photoHide">${H(`x`)} Không dùng ảnh</button>`}
            </div>
          </div>
          <p class="tiny">${e.photo===`none`?`Đang ẩn ảnh – app dùng hình chú cú.`:e.photo?`Đang dùng ảnh tự chọn.`:er()?`Đang dùng ảnh mặc định.`:`Chưa có ảnh – app dùng hình chú cú.`} Ảnh được tự cắt khung chân dung dọc (ưu tiên phần khuôn mặt) và thu nhỏ.</p>
        </div>
        <div class="frow"><label>Xưng hô giáo viên</label>${J(`pTitle`,[[`Cô`,`Cô`],[`Thầy`,`Thầy`]],e.teacherTitle)}</div>
        <div class="grid2">
          ${t(`teacherName`,`Tên giáo viên (tên gọi)`,`Ví dụ: Anh Thi`)}
          ${t(`school`,`Tên trường`,`Ví dụ: Trường Tiểu học An Bình Tây`)}
        </div>
        <div class="frow"><label>Bài hát của lớp</label>
          <button class="lrow2 bare" data-act="pSong"><span>${e.showSong?`Đang hiện trong Cài đặt`:`Đang ẩn`} <small>(bài hát có tên cô Anh Thi và trường An Bình Tây – lớp khác nên ẩn)</small></span><span class="switch ${e.showSong?`on`:``}"><i></i></span></button>
        </div>
        <p class="tiny">Xem trước: <b>${R(e.className)} – ${R(N())} • ${R(e.school)} • Năm học ${R(e.schoolYear)}</b></p>
        <button class="btn sm ghost-d" data-act="pReset">${H(`refresh`)} Về thông tin mặc định</button>
      </div>`}let f=e=>{t.profile={...M(),...e},_(),rr()};r.addEventListener(`input`,e=>{let t=e.target.dataset.p;t&&f({[t]:e.target.value})});async function ee(e){let t=URL.createObjectURL(e);try{let e=await new Promise((e,n)=>{let r=new Image;r.onload=()=>e(r),r.onerror=n,r.src=t}),n=e.width,r=e.height,i=0,a=0;n/r>.75?(n=r*3/4,i=(e.width-n)/2):(r=n*4/3,a=(e.height-r)*.15);let o=document.createElement(`canvas`);return o.width=480,o.height=640,o.getContext(`2d`).drawImage(e,i,a,n,r,0,0,480,640),o.toDataURL(`image/jpeg`,.85)}finally{URL.revokeObjectURL(t)}}r.addEventListener(`change`,async e=>{if(!e.target.matches(`[data-photo]`))return;let t=e.target.files[0];if(e.target.value=``,t)try{f({photo:await ee(t)}),a(),U(`Đã đổi ảnh`,`good`)}catch{U(`Không đọc được ảnh này`,`bad`)}});function m(){return`
      <div class="panel light">
        <div class="row-between"><h4>${H(`users`)} Danh sách lớp (${t.students.length} học sinh)</h4></div>
        <p class="tiny">Sửa trực tiếp vào ô – tự động lưu. <b>Tên gọi</b> là tên hiện trong trò chơi. Bấm vào hình để đổi nhân vật nam/nữ.</p>
        <div class="btnrow">
          <button class="btn sm primary" data-act="addS">${H(`plus`)} Thêm học sinh</button>
          <button class="btn sm ghost-d" data-act="pasteS">${H(`file`)} Dán danh sách từ Excel</button>
          ${s&&l?.students?.length?`<button class="btn sm ghost-d" data-act="reloadS">${H(`refresh`)} Nạp lại danh sách gốc</button>`:``}
        </div>
        <ol class="slist">${t.students.map((e,n)=>`
          <li data-id="${e.id}">
            <span class="sno">${n+1}</span>
            <button class="ava-btn" data-act="charS" title="Đổi nhân vật">${ui(e,`sm`)}</button>
            <input class="in" data-f="name" value="${R(e.name)}" placeholder="Họ và tên" aria-label="Họ và tên">
            <input class="in short" data-f="nick" value="${R(e.nick)}" placeholder="Tên gọi" aria-label="Tên gọi">
            <span class="ord">
              <button class="icon-btn xs" data-act="upS" title="Lên" ${n===0?`disabled`:``}>▲</button>
              <button class="icon-btn xs" data-act="downS" title="Xuống" ${n===t.students.length-1?`disabled`:``}>▼</button>
            </span>
            <button class="icon-btn xs danger" data-act="delS" title="Xoá">${H(`trash`)}</button>
          </li>`).join(``)}
        </ol>
      </div>`}r.addEventListener(`input`,e=>{let r=e.target,i=r.closest(`.slist li`);if(i&&r.dataset.f){let e=t.students.find(e=>e.id===i.dataset.id);if(!e)return;e[r.dataset.f]=r.value.replace(/\s+/g,` `).trimStart(),r.dataset.f===`name`&&!e.nick&&(e.nick=e.name.split(` `).pop()),_();return}let a=t.sets.find(e=>e.id===n.editing);if(!a)return;if(r.dataset.f===`title`){a.title=r.value,b();return}let o=r.closest(`[data-qid]`);if(o){let e=a.questions.find(e=>e.id===o.dataset.qid),t=r.dataset.f;t===`text`||t===`ans`?e[t]=r.value:t?.startsWith(`w`)&&(e.wrongs=e.wrongs||[],e.wrongs[+t.slice(1)]=r.value),b()}});let g=e=>t.students.find(t=>t.id===e.closest(`li`).dataset.id);function v(){let e=Y(),t=(e,t)=>`<option value="${e}" ${e===t?`selected`:``}>${e}</option>`,n=eo(`tron`,X(),6);return`
      <div class="panel light form">
        <h4>${H(`target`)} Câu hỏi bảng nhân – bảng chia</h4>
        <div class="frow"><label>Các bảng học sinh được luyện</label>
          <div class="tgrid small">${oa.map(t=>`<button class="tchip ${e.tables.includes(t)?`on`:``}" data-act="qTable" data-t="${t}"><b>${t}</b></button>`).join(``)}</div>
        </div>
        <div class="frow inline"><label>Thừa số (số nhân với) từ</label>
          <select class="in sel" data-q="kMin">${oa.map(n=>t(n,e.kMin)).join(``)}</select>
          <span>đến</span>
          <select class="in sel" data-q="kMax">${oa.map(n=>t(n,e.kMax)).join(``)}</select>
        </div>
        <div class="frow"><label>Thêm dạng “tìm số còn thiếu” (ví dụ 3 × ? = 24)</label>
          <button class="lrow2 bare" data-act="qMissing"><span>${e.missing?`Đang bật`:`Đang tắt`}</span><span class="switch ${e.missing?`on`:``}"><i></i></span></button>
        </div>
        <div class="frow"><label>Số đáp án cho mỗi câu</label>${J(`qChoices`,[[`3`,`3 đáp án`],[`4`,`4 đáp án`]],String(e.choices))}</div>
        <div class="frow"><label>Số câu một lượt “Xác lập kỉ lục”</label>${J(`qRec`,[10,15,20,30].map(e=>[String(e),e+` câu`]),String(e.recordCount))}
          <p class="tiny">Nên giữ cố định cả năm để các kỉ lục so sánh công bằng.</p></div>
        <div class="frow"><label>Giây phạt khi chọn sai (kỉ lục)</label>${J(`qPen`,[0,2,3,5].map(e=>[String(e),e+` giây`]),String(e.penaltySec))}</div>
        <div class="frow"><label>Lựa chọn số câu khi “Ôn tập”</label>
          <div class="tgrid small">${[5,10,15,20,30].map(t=>`<button class="tchip ${e.practiceCounts.includes(t)?`on`:``}" data-act="qPractice" data-v="${t}"><b>${t}</b></button>`).join(``)}</div>
        </div>
        <div class="frow"><label>Ví dụ câu hỏi với cài đặt hiện tại</label>
          <div class="chips">${n.map(e=>`<span class="chip">${R(e.text)} <em>→ ${e.ans}</em></span>`).join(``)}</div>
        </div>
        <button class="btn sm ghost-d" data-act="qReset">${H(`refresh`)} Khôi phục mặc định (bảng 2–9, thừa số 1–10)</button>
      </div>`}function y(e){t.quiz={...Y(),...e},b(),a()}r.addEventListener(`change`,e=>{let t=e.target.dataset.q;if(!t)return;let{kMin:n,kMax:r}=Y();t===`kMin`&&(n=+e.target.value),t===`kMax`&&(r=+e.target.value),n>r&&([n,r]=[r,n]),y({kMin:n,kMax:r})});function ie(){let e=t.sets.find(e=>e.id===n.editing);return e?ae(e):`
      <div class="panel light">
        <h4>${H(`file`)} Bộ đề của cô</h4>
        <p class="tiny">${P()[0].toUpperCase()+P().slice(1)} tự soạn câu hỏi và đáp án (toán có lời văn, tiếng Việt, tự nhiên – xã hội…). Học sinh làm ở mục <b>“${F()}”</b> trên trang chủ. Chỉ bộ đề đang <b>Giao</b> mới hiện cho học sinh.</p>
        <button class="btn sm primary" data-act="newSet">${H(`plus`)} Tạo bộ đề mới</button>
        ${t.sets.length?`<ul class="setadmin">${t.sets.map(e=>`
          <li data-id="${e.id}">
            <div class="st"><b>${R(e.title||`(chưa đặt tên)`)}</b><small>${e.questions.length} câu</small></div>
            <button class="lrow2 bare mini" data-act="toggleSet"><span>${e.enabled?`Đang giao`:`Chưa giao`}</span><span class="switch ${e.enabled?`on`:``}"><i></i></span></button>
            <button class="btn sm ghost-d" data-act="editSet">Sửa</button>
            <button class="icon-btn xs danger" data-act="delSet" title="Xoá">${H(`trash`)}</button>
          </li>`).join(``)}</ul>`:`<p class="muted">Chưa có bộ đề nào.</p>`}
      </div>`}function ae(e){let t=Y();return`
      <div class="panel light form">
        <div class="row-between"><h4>${H(`file`)} Soạn bộ đề</h4><button class="btn sm primary" data-act="doneSet">${H(`check`)} Xong</button></div>
        <label class="field dark"><span>Tên bộ đề</span><input class="in" data-f="title" value="${R(e.title)}" placeholder="Ví dụ: Toán có lời văn – Tuần 15"></label>
        <p class="tiny">Mỗi câu cần <b>câu hỏi</b> và <b>đáp án đúng</b>. Đáp án sai có thể để trống nếu đáp án đúng là số – app sẽ tự tạo số gần đúng. Mỗi câu hiện ${t.choices} đáp án.</p>
        <ol class="qedit">${e.questions.map((e,t)=>`
          <li data-qid="${e.id}">
            <div class="row-between"><b>Câu ${t+1}</b><button class="icon-btn xs danger" data-act="delQ" title="Xoá câu">${H(`trash`)}</button></div>
            <textarea class="in area" rows="2" data-f="text" placeholder="Câu hỏi">${R(e.text)}</textarea>
            <div class="qopts">
              <input class="in ok" data-f="ans" value="${R(e.ans)}" placeholder="Đáp án đúng">
              ${[0,1,2].map(t=>`<input class="in" data-f="w${t}" value="${R(e.wrongs?.[t]||``)}" placeholder="Đáp án sai ${t+1}">`).join(``)}
            </div>
          </li>`).join(``)}
        </ol>
        <div class="btnrow">
          <button class="btn sm primary" data-act="addQ">${H(`plus`)} Thêm câu hỏi</button>
          <button class="btn sm ghost-d" data-act="pasteQ">${H(`file`)} Dán nhiều câu từ Excel</button>
        </div>
      </div>`}async function S(e){let t=await dr({title:`Dán nhiều câu hỏi`,wide:!0,html:`<p class="tiny">Mỗi dòng một câu, các cột cách nhau bằng phím Tab (dán từ Excel) hoặc dấu <b>|</b><br>
        <b>Câu hỏi | Đáp án đúng | Sai 1 | Sai 2 | Sai 3</b> (cột sai có thể bỏ trống)</p>
        <textarea class="in area" rows="10" placeholder="Mỗi hộp có 6 cái bánh. 4 hộp có bao nhiêu cái bánh? | 24 | 20 | 28 | 10&#10;Số liền sau của 99 là? | 100"></textarea>`,actions:[{label:`Thôi`,value:null},{label:`Thêm vào bộ đề`,cls:`primary`,value:e=>I(`textarea`,e).value}]});if(!t?.trim())return;let n=0;for(let r of t.split(/\r?\n/)){let[t,i,...a]=ec(r);t&&i&&(e.questions.push({id:d(),text:t,ans:i,wrongs:a.filter(Boolean).slice(0,3)}),n++)}b(),a(),U(`Đã thêm ${n} câu`,n?`good`:`bad`)}function oe(){var e=n.range;let r=e===`week`?co():e===`month`?Date.now()-2592e6:0,i=X();return t.students.map(e=>{let t=ns(e.id,r),n=ts(e.id),a=ao(e.id,no(`nhan`,`all`));return{s:e,sum:t,weak:n?`${n.op===`nhan`?`Nhân`:`Chia`} ${n.t} (${ar(n.acc)})`:``,best:a,tables:i}})}function ce(){let e=oe();return`
      <div class="panel light">
        <div class="row-between"><h4>${H(`chart`)} Kết quả học sinh</h4>
          <button class="btn sm primary" data-act="csv">${H(`download`)} Xuất Excel</button></div>
        ${J(`range`,[[`week`,`Tuần này`],[`month`,`30 ngày`],[`all`,`Tất cả`]],n.range)}
        <div class="tablewrap"><table class="rtable">
          <thead><tr><th>#</th><th>Học sinh</th><th>Lượt</th><th>Câu</th><th>Chính xác</th><th>Kỉ lục nhân ${X()[0]}–${X().at(-1)}</th><th>Cần luyện</th><th>Lần cuối</th></tr></thead>
          <tbody>${e.map((e,t)=>`
            <tr data-act="detail" data-id="${e.s.id}">
              <td>${t+1}</td><td class="nm">${ui(e.s,`xs`)}${R(e.s.nick)}</td>
              <td>${e.sum.plays}</td><td>${e.sum.qs}</td>
              <td class="${e.sum.acc==null?``:e.sum.acc>=.9?`good`:e.sum.acc<.7?`bad`:``}">${ar(e.sum.acc)}</td>
              <td>${e.best?V(Q(e.best))+`s`:`–`}</td>
              <td>${R(e.weak)||`–`}</td><td>${sr(e.sum.last)}</td>
            </tr>`).join(``)}</tbody>
        </table></div>
        <p class="tiny">Bấm vào một dòng để xem chi tiết từng bảng.</p>
      </div>`}function le(){let e=c;return`
      <div class="panel light list">
        <button class="lrow2" data-act="pin">${H(`lock`)}<span>Đổi mã quản trị (6 số)</span>${H(`next`)}</button>
        <button class="lrow2" data-act="backup">${H(`download`)}<span>Sao lưu toàn bộ dữ liệu <small>(học sinh, câu hỏi, kết quả – không kèm mã quản trị)</small></span>${H(`next`)}</button>
        <label class="lrow2">${H(`upload`)}<span>Khôi phục từ file sao lưu <small>(giữ nguyên mã quản trị đang dùng)</small></span>${H(`next`)}<input type="file" accept=".json" hidden data-file="restore"></label>
      </div>
      <div class="panel light list">
        <button class="lrow2" data-act="expCfg">${H(`file`)}<span>Xuất bộ câu hỏi <small>(cài đặt + đề của cô, để chép sang máy khác / bản web)</small></span>${H(`next`)}</button>
        <label class="lrow2">${H(`upload`)}<span>Nhập bộ câu hỏi từ file</span>${H(`next`)}<input type="file" accept=".json" hidden data-file="cfg"></label>
      </div>
      <div class="panel light list">
        <button class="lrow2 danger" data-act="clearRes">${H(`trash`)}<span>Xoá toàn bộ kết quả <small>(giữ danh sách học sinh và câu hỏi)</small></span>${H(`next`)}</button>
      </div>
      ${e?`<div class="panel light"><h4>${H(`info`)} Thông tin máy</h4>
        <ul class="kv">
          <li><span>Nơi lưu dữ liệu</span><code>${R(e.dataFile)}</code></li>
          <li><span>Địa chỉ nội bộ</span><code>${R(location.origin)}</code></li>
          ${(e.lan||[]).map(e=>`<li><span>Mở trên điện thoại (cùng Wi-Fi)</span><code>${R(e)}</code></li>`).join(``)}
          <li><span>Phiên bản</span><code>${R(e.version)}</code></li>
        </ul></div>`:``}`}return r.addEventListener(`change`,async e=>{let t=e.target.dataset.file;if(!t)return;let n=e.target.files[0];if(e.target.value=``,n)try{let e=JSON.parse(await n.text());if(t===`restore`){if(!Array.isArray(e.students))throw Error();if(!await W(`Khôi phục dữ liệu?`,`Toàn bộ dữ liệu hiện tại sẽ được thay bằng dữ liệu trong file.`,`Khôi phục`,`danger`))return;te(e),U(`Đã khôi phục dữ liệu`,`good`),j(`teacher`,{tab:`dl`},{replace:!0})}else{let t=e.kind===`sieusao-config`?e:{kind:`sieusao-config`,quiz:e.quiz,sets:e.sets};if(!t.quiz&&!t.sets)throw Error();if(!await W(`Nhập bộ câu hỏi?`,`Cài đặt câu hỏi và ${t.sets?.length||0} bộ đề trong file sẽ thay cho bộ hiện tại.`,`Nhập`))return;re({...t,configStamp:Date.now()}),U(`Đã nhập bộ câu hỏi`,`good`),a()}}catch{U(`File không hợp lệ`,`bad`)}}),q(r,{tab(e){n.tab=e.dataset.v,n.editing=null,a()},pTitle(e){f({teacherTitle:e.dataset.v}),a()},pSong(){f({showSong:!M().showSong}),a()},photoDefault(){f({photo:``}),a(),U(`Đã dùng lại ảnh mặc định (cô Anh Thi)`,`good`)},photoHide(){f({photo:`none`}),a()},async pReset(){await W(`Về thông tin mặc định?`,`${dn.className} – ${dn.teacherTitle} ${dn.teacherName}, ${dn.school}.`,`Đồng ý`)&&(t.profile={...dn},_(),rr(),a())},onBack:()=>j(C()?`home`:`players`),addS(){t.students.push({id:d(),name:``,nick:``,char:`nam`}),_(),a(),L(`.slist li`,r).at(-1)?.querySelector(`input`)?.focus()},charS(e){let t=g(e);t.char=t.char===`nu`?`nam`:`nu`,_(),a()},upS(e){let n=t.students.indexOf(g(e));[t.students[n-1],t.students[n]]=[t.students[n],t.students[n-1]],_(),a()},downS(e){let n=t.students.indexOf(g(e));[t.students[n+1],t.students[n]]=[t.students[n],t.students[n+1]],_(),a()},async delS(e){let n=g(e);await W(`Xoá ${n.nick||n.name||`học sinh này`}?`,`Kết quả luyện tập của bạn ấy cũng bị xoá.`,`Xoá`,`danger`)&&(t.students=t.students.filter(e=>e!==n),t.results=t.results.filter(e=>e.sid!==n.id),C()?.id===n.id&&se(null),_(),a())},pasteS:async function(){let e=await dr({title:`Dán danh sách học sinh`,wide:!0,html:`<p class="tiny">Mỗi dòng một học sinh. Có thể chọn 2 cột trong Excel (<b>Họ và tên</b> và <b>Giới tính: Nam/Nữ</b>) rồi dán vào đây.</p>
        <textarea class="in area" rows="10" placeholder="Nguyễn Văn An&#9;Nam&#10;Trần Thị Bình&#9;Nữ"></textarea>
        <label class="chk"><input type="checkbox" data-replace> Thay toàn bộ danh sách cũ (xoá học sinh cũ và kết quả của họ)</label>`,actions:[{label:`Thôi`,value:null},{label:`Nạp danh sách`,cls:`primary`,value:e=>({text:I(`textarea`,e).value,replace:I(`[data-replace]`,e).checked})}]});if(!e?.text.trim())return;let n=e.text.split(/\r?\n/).map(ec).filter(e=>e[0]&&!/^(stt|họ và tên|ho va ten)$/i.test(e[0])).map(e=>{/^\d+$/.test(e[0])&&e[1]&&(e=e.slice(1));let t=e[0].replace(/\s+/g,` `),n=e.slice(1).map(ds).find(Boolean)||`nam`;return{id:d(),name:t,nick:t.split(` `).pop(),char:n}});if(e.replace){if(!await W(`Thay toàn bộ danh sách?`,`Danh sách cũ và kết quả của học sinh cũ sẽ bị xoá. Danh sách mới có ${n.length} học sinh.`,`Thay danh sách`,`danger`))return;t.results=[],t.students=n,se(null),ne()}else{let e=new Set(t.students.map(e=>e.name.toLowerCase()));t.students.push(...n.filter(t=>!e.has(t.name.toLowerCase())))}_(),a(),U(`Đã nạp ${n.length} học sinh`,`good`)},async reloadS(){if(!await W(`Nạp lại danh sách gốc?`,`Các bạn trong danh sách gốc mà chưa có sẽ được thêm vào. Không xoá ai.`,`Nạp`))return;let e=new Set(t.students.map(e=>e.name.toLowerCase())),n=p(l).filter(t=>!e.has(t.name.toLowerCase()));t.students.push(...n),_(),a(),U(`Đã thêm ${n.length} học sinh`,`good`)},qTable(e){let t=+e.dataset.t,n=Y().tables,r=n.includes(t)?n.filter(e=>e!==t):[...n,t].sort((e,t)=>e-t);if(!r.length)return U(`Cần ít nhất một bảng`,`bad`);y({tables:r})},qMissing(){y({missing:!Y().missing})},qChoices(e){y({choices:+e.dataset.v})},qRec(e){y({recordCount:+e.dataset.v})},qPen(e){y({penaltySec:+e.dataset.v})},qPractice(e){let t=+e.dataset.v,n=Y().practiceCounts,r=n.includes(t)?n.filter(e=>e!==t):[...n,t].sort((e,t)=>e-t);if(!r.length)return U(`Cần ít nhất một lựa chọn`,`bad`);y({practiceCounts:r})},async qReset(){await W(`Khôi phục mặc định?`,`Bảng 2–9, thừa số 1–10, 4 đáp án, 20 câu kỉ lục, phạt 3 giây.`,`Khôi phục`)&&(t.quiz={...sa},b(),a())},newSet(){let e={id:d(),title:``,enabled:!1,questions:[{id:d(),text:``,ans:``,wrongs:[]}],createdAt:Date.now()};t.sets.push(e),n.editing=e.id,b(),a(),I(`[data-f="title"]`,r)?.focus()},editSet(e){n.editing=e.closest(`li`).dataset.id,a()},toggleSet(e){let n=t.sets.find(t=>t.id===e.closest(`li`).dataset.id),r=n.questions.filter(e=>e.text.trim()&&String(e.ans).trim());if(!n.enabled&&!r.length)return U(`Bộ đề chưa có câu hỏi hoàn chỉnh`,`bad`);n.enabled=!n.enabled,b(),a()},async delSet(e){let n=t.sets.find(t=>t.id===e.closest(`li`).dataset.id);await W(`Xoá bộ đề?`,`“${R(n.title||`chưa đặt tên`)}” sẽ bị xoá.`,`Xoá`,`danger`)&&(t.sets=t.sets.filter(e=>e!==n),b(),a())},doneSet(){let e=t.sets.find(e=>e.id===n.editing);e&&(e.questions=e.questions.filter(e=>e.text.trim()||String(e.ans).trim()),e.title.trim()||(e.title=`Bộ đề `+or(e.createdAt))),n.editing=null,b(),a()},addQ(){t.sets.find(e=>e.id===n.editing).questions.push({id:d(),text:``,ans:``,wrongs:[]}),b(),a(),L(`.qedit li`,r).at(-1)?.querySelector(`textarea`)?.focus()},delQ(e){let r=t.sets.find(e=>e.id===n.editing);r.questions=r.questions.filter(t=>t.id!==e.closest(`[data-qid]`).dataset.qid),b(),a()},pasteQ(){S(t.sets.find(e=>e.id===n.editing))},range(e){n.range=e.dataset.v,a()},csv:function(){let e=oe(),t=[`nhan`,`chia`,`tron`].map(e=>no(e,`all`));(function(e,t){let n=`﻿`+e.map(e=>e.map(tc).join(`,`)).join(`\r
`);ti(new Blob([n],{type:`text/csv;charset=utf-8`}),t)})([[`STT`,`Họ và tên`,`Tên gọi`,`Số lượt`,`Số câu`,`Chính xác (%)`,...t.map(e=>`Kỉ lục `+Z(e)+` (giây)`),`Bảng cần luyện`,`Lần chơi cuối`],...e.map((e,n)=>[n+1,e.s.name,e.s.nick,e.sum.plays,e.sum.qs,e.sum.acc==null?``:Math.round(e.sum.acc*100),...t.map(t=>{let n=ao(e.s.id,t);return n?(Q(n)/1e3).toFixed(2):``}),e.weak,e.sum.last?or(e.sum.last):``])],`ket-qua-${ni(M().className)||`lop`}-${n.range===`week`?`tuan-nay`:n.range===`month`?`30-ngay`:`tat-ca`}-${nc()}.csv`),U(`Đã xuất file kết quả`,`good`)},detail(e){{let n=e.dataset.id,r=t.students.find(e=>e.id===n),i=rs(n,12);dr({title:r.name,wide:!0,html:`<h4>Độ thành thạo từng bảng (%)</h4>${ss(n)}
        <h4>Kỉ lục</h4>${cs(n)}
        ${i.length?`<h4>Câu hay nhầm</h4><div class="chips">${i.map(([e,t])=>`<span class="chip">${R(e)} <em>×${t}</em></span>`).join(``)}</div>`:``}`})}},async pin(){let e=await ei(`Mã quản trị mới`,{sub:`Nhập mã 6 chữ số mới.`});if(e){if(e!==await ei(`Nhập lại mã mới`))return U(`Hai lần nhập không khớp`,`bad`);x(e),U(`Đã đổi mã quản trị`,`good`)}},backup(){ti(new Blob([function(){let{adminPin:e,adminPinHash:t,...n}=u;return JSON.stringify(n,null,1)}()],{type:`application/json`}),`sieu-sao-sao-luu-${nc()}.json`)},expCfg(){ti(new Blob([JSON.stringify({kind:`sieusao-config`,configStamp:u.configStamp||Date.now(),quiz:u.quiz,sets:u.sets},null,1)],{type:`application/json`}),`cau-hinh.json`),U(`Đã xuất bộ câu hỏi (cau-hinh.json)`,`good`)},async clearRes(){await W(`Xoá toàn bộ kết quả?`,`Mọi lượt chơi, kỉ lục và bảng xếp hạng sẽ bị xoá. Nên sao lưu trước.`,`Xoá hết`,`danger`)&&(t.results=[],ne(),U(`Đã xoá kết quả`,`good`))}}),a(),{el:r,music:`menu`,layout:`fill`,onBack:()=>j(C()?`home`:`players`)}}},al=new Set([`welcome`,`home`,`setup`,`quiz`,`result`,`leaderboard`,`me`,`sets`]),ol=document.getElementById(`app`),$=null,sl=new Set([`home`,`leaderboard`,`teacher`,`players`,`me`]);async function cl(e,t={}){s&&sl.has(e)&&await Promise.race([y(),new Promise(e=>setTimeout(e,800))]),al.has(e)&&!C()&&(e=h().students.length?`players`:`onboard`);try{$?.view.destroy?.()}catch(e){console.error(e)}let n=il[e](t),r=n.el;r.classList.add(`screen`,`enter`,n.layout||`fit`),ol.replaceChildren(r),requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.remove(`enter`))),$={name:e,params:t,view:n},n.music!==void 0&&st(n.music,n.musicOpts||{}),ol.scrollTop=0,n.mounted?.(),ll(),r.addEventListener(`load`,()=>ll(),!0),document.fonts?.ready.then(()=>$?.view.el===r&&ll()),setTimeout(()=>$?.view.el===r&&ll(),450)}function ll(){if(!$)return;let e=$.view.el,t=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--z`))||1;if(e.style.setProperty(`--zf`,t),!e.classList.contains(`fit`))return;let n=$.view.fitMin||.6;for(let r=0;r<3;r++){let r=e.scrollHeight,i=e.clientHeight;if(r<=i+1)break;let a=parseFloat(e.style.getPropertyValue(`--zf`))||t,o=Math.max(n,i/r*a*.99);if(e.style.setProperty(`--zf`,o.toFixed(3)),o===n)break}}cn(()=>requestAnimationFrame(ll)),on(cl),window.__go=cl,history.pushState({app:1},``),window.addEventListener(`popstate`,()=>{if(history.pushState({app:1},``),document.querySelector(`.modal-wrap`))return document.querySelector(`.modal-wrap`).click();$?.view.onBack?$.view.onBack():$&&![`home`,`intro`,`players`,`welcome`].includes($.name)&&cl(`home`)});var ul=()=>O();window.addEventListener(`pointerdown`,ul,{once:!0}),window.addEventListener(`keydown`,ul,{once:!0});function dl(){let e=Math.max(1,Math.min(innerHeight/780,innerWidth/640,1.7));document.documentElement.style.setProperty(`--z`,e.toFixed(3))}addEventListener(`resize`,()=>{dl(),ll()}),dl(),async function(){if(await m(),!s){try{let e=await fetch(`./cau-hinh.json`,{cache:`no-cache`});if(e.ok){let t=await e.json();(t.configStamp||0)>(h().configStamp||0)&&re(t)}}catch{}`serviceWorker`in navigator&&(location.protocol===`https:`||location.hostname===`localhost`)&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{})}document.body.classList.toggle(`desktop`,s),rr(),cl(C()?`welcome`:`intro`),tt()&&w.resume().catch(()=>{})}();