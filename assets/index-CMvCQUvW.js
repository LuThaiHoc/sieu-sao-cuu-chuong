(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=(e,t,n,r)=>({id:e,text:t,ans:n,wrongs:r}),t=[{id:`mau-nhan`,title:`Toán có lời văn – Phép nhân`,enabled:!0,createdAt:0,questions:[e(`n1`,`Mỗi hộp có 6 cái bánh. Hỏi 4 hộp như thế có bao nhiêu cái bánh?`,`24`,[`20`,`28`,`10`]),e(`n2`,`Mỗi bàn có 2 bạn ngồi. Lớp có 9 bàn. Hỏi lớp có bao nhiêu bạn?`,`18`,[`11`,`16`,`20`]),e(`n3`,`Một con gà có 2 chân. Hỏi 7 con gà có bao nhiêu chân?`,`14`,[`9`,`12`,`16`]),e(`n4`,`Mỗi túi có 5 quả cam. Hỏi 8 túi như thế có bao nhiêu quả cam?`,`40`,[`13`,`35`,`45`]),e(`n5`,`Một tuần lễ có 7 ngày. Hỏi 3 tuần lễ có bao nhiêu ngày?`,`21`,[`10`,`24`,`14`]),e(`n6`,`Mỗi chiếc xe đạp có 2 bánh. Hỏi 6 chiếc xe đạp có bao nhiêu bánh xe?`,`12`,[`8`,`14`,`10`]),e(`n7`,`Mỗi bó hoa có 9 bông. Hỏi 5 bó hoa có bao nhiêu bông?`,`45`,[`14`,`40`,`54`]),e(`n8`,`Mỗi hàng có 8 cây. Hỏi 4 hàng như thế có bao nhiêu cây?`,`32`,[`12`,`24`,`36`])]},{id:`mau-chia`,title:`Toán có lời văn – Phép chia`,enabled:!0,createdAt:0,questions:[e(`c1`,`Có 24 quyển vở chia đều cho 4 bạn. Hỏi mỗi bạn được mấy quyển?`,`6`,[`20`,`8`,`5`]),e(`c2`,`Có 35 quả táo xếp đều vào 5 đĩa. Hỏi mỗi đĩa có mấy quả?`,`7`,[`30`,`6`,`8`]),e(`c3`,`Có 18 học sinh xếp đều thành 3 hàng. Hỏi mỗi hàng có mấy bạn?`,`6`,[`15`,`9`,`5`]),e(`c4`,`Có 42 cái kẹo chia đều cho 6 bạn. Hỏi mỗi bạn được mấy cái?`,`7`,[`36`,`8`,`6`]),e(`c5`,`Có 56 bông hoa cắm đều vào 8 lọ. Hỏi mỗi lọ có mấy bông?`,`7`,[`48`,`6`,`8`]),e(`c6`,`Có 27 lít nước rót đều vào 9 can. Hỏi mỗi can có mấy lít?`,`3`,[`18`,`4`,`2`]),e(`c7`,`Có 40 cái bánh, xếp vào các hộp, mỗi hộp 8 cái. Hỏi được mấy hộp?`,`5`,[`32`,`6`,`4`]),e(`c8`,`Có 63 ngày. Hỏi có mấy tuần lễ?`,`9`,[`56`,`8`,`7`])]},{id:`mau-gap-giam`,title:`Gấp lên – Giảm đi một số lần`,enabled:!0,createdAt:0,questions:[e(`g1`,`Gấp 7 lên 3 lần được bao nhiêu?`,`21`,[`10`,`4`,`24`]),e(`g2`,`Giảm 36 đi 4 lần được bao nhiêu?`,`9`,[`32`,`8`,`40`]),e(`g3`,`Gấp 8 lên 5 lần được bao nhiêu?`,`40`,[`13`,`3`,`45`]),e(`g4`,`Giảm 45 đi 9 lần được bao nhiêu?`,`5`,[`36`,`6`,`4`]),e(`g5`,`Năm nay con 6 tuổi, tuổi mẹ gấp 5 lần tuổi con. Hỏi mẹ bao nhiêu tuổi?`,`30`,[`11`,`35`,`25`]),e(`g6`,`Thùng có 48 lít dầu, đã dùng 1/6 số dầu. Hỏi đã dùng bao nhiêu lít?`,`8`,[`42`,`6`,`9`]),e(`g7`,`1/4 của 28 kg là bao nhiêu?`,`7 kg`,[`24 kg`,`8 kg`,`6 kg`]),e(`g8`,`Số lớn là 32, số bé là 4. Hỏi số lớn gấp mấy lần số bé?`,`8`,[`28`,`36`,`7`])]}],n=`sieusao-v1`,r=`./api/data`,i=!1,a=null,o=null,s=null,c=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);function l(){return{version:1,adminPin:null,quiz:{},sets:JSON.parse(JSON.stringify(t)),configStamp:0,settings:{music:!0,sfx:!0,musicVol:.55,lastPractice:null,lastRecord:null},students:[],currentId:null,results:[],createdAt:Date.now()}}function u(e){return(e?.students||[]).map(e=>({id:c(),name:e.name,nick:e.nick||e.name.split(` `).slice(-1)[0],char:e.gender===`nu`?`nu`:`nam`}))}function d(e){let t=Object.assign(l(),e||{});return t.settings=Object.assign(l().settings,t.settings||{}),t.students=Array.isArray(t.students)?t.students:[],t.results=Array.isArray(t.results)?t.results:[],t.sets=Array.isArray(t.sets)?t.sets:[],t.quiz=t.quiz&&typeof t.quiz==`object`?t.quiz:{},delete t.pin,t}async function f(){let e=null;try{let t=await fetch(r,{cache:`no-store`});if(t.ok&&(t.headers.get(`content-type`)||``).includes(`json`)){let n=await t.json();n&&n.app===`sieusao`&&(i=!0,a=n.info||null,o=n.classList||null,(e=n.data)||(e=l(),e.students=u(o),o&&(e.profile={},o.className&&(e.profile.className=o.className),o.schoolYear&&(e.profile.schoolYear=o.schoolYear),o.school&&(e.profile.school=o.school))))}}catch{}if(!i){try{e=JSON.parse(localStorage.getItem(n))}catch{e=null}let t={className:`Lớp 3/3`,schoolYear:`2026-2027`,teacher:`Cô Nguyễn Thị Anh Thi`,school:`Trường Tiểu học An Bình Tây`,students:[{name:`Lê Huỳnh Minh Anh`,gender:`nu`,nick:`Minh Anh`},{name:`Nguyễn Phương Tuấn Anh`,gender:`nam`,nick:`Phương Tuấn Anh`},{name:`Nguyễn Tuấn Anh`,gender:`nam`,nick:`Tuấn Anh`},{name:`Nguyễn Gia Bảo`,gender:`nam`,nick:`Bảo`},{name:`Lê Nguyễn An Bình`,gender:`nam`,nick:`Bình`},{name:`Nguyễn Thị Diệu Châu`,gender:`nu`,nick:`Châu`},{name:`Lê Ngọc Linh Đan`,gender:`nu`,nick:`Đan`},{name:`Nguyễn Kim Gia Hân`,gender:`nu`,nick:`Hân`},{name:`Phạm Trần Minh Huy`,gender:`nam`,nick:`Huy`},{name:`Nguyễn An Khang`,gender:`nam`,nick:`Khang`},{name:`Lê Hồ Tuấn Kiệt`,gender:`nam`,nick:`Kiệt`},{name:`Nguyễn Ngọc Thiên Kim`,gender:`nu`,nick:`Kim`},{name:`Nguyễn Tấn Lộc`,gender:`nam`,nick:`Lộc`},{name:`Lê Huỳnh Bảo Ngọc`,gender:`nu`,nick:`Bảo Ngọc`},{name:`Nguyễn Yến Ngọc`,gender:`nu`,nick:`Yến Ngọc`},{name:`Nguyễn Trọng Phát`,gender:`nam`,nick:`Phát`},{name:`Bùi Thanh Phước`,gender:`nam`,nick:`Phước`},{name:`Trương Đăng Quang`,gender:`nam`,nick:`Quang`},{name:`Nguyễn Quốc Thiên`,gender:`nam`,nick:`Thiên`},{name:`Nguyễn Minh Thùy`,gender:`nu`,nick:`Thùy`},{name:`Nguyễn Thị Lan Thy`,gender:`nu`,nick:`Thy`},{name:`Trần Ngọc Mỹ Tiên`,gender:`nu`,nick:`Tiên`},{name:`Cam Thu Trang`,gender:`nu`,nick:`Trang`},{name:`Dương Thiên Tú`,gender:`nam`,nick:`Tú`},{name:`Phan Quang Vinh`,gender:`nam`,nick:`Vinh`},{name:`Nguyễn Hải Yến`,gender:`nu`,nick:`Yến`}]};if(t?.students?.length&&(o=t,!(e||=l()).classSeeded)){let n=new Set((e.students||[]).map(e=>(e.name||``).toLowerCase()));e.students=[...e.students||[],...u(t).filter(e=>!n.has(e.name.toLowerCase()))],e.profile={...e.profile||{},...t.className?{className:t.className}:{},...t.schoolYear?{schoolYear:t.schoolYear}:{},...t.school?{school:t.school}:{}},e.classSeeded=!0}}return s=d(e),g(),s}var p=()=>s,m=null;function h(){clearTimeout(m),m=setTimeout(g,250)}function g(e=!1,t=!1){if(clearTimeout(m),!s)return;s.results.length>6e3&&(s.results=s.results.slice(-6e3));let a=JSON.stringify(s);if(i)e&&navigator.sendBeacon?navigator.sendBeacon(r,new Blob([a],{type:`application/json`})):fetch(r+(t?`?replace=1`:``),{method:`PUT`,headers:{"Content-Type":`application/json`},body:a,keepalive:a.length<6e4}).catch(()=>{});else try{localStorage.setItem(n,a)}catch{}}async function _(){if(i&&s)try{let e=(await(await fetch(r,{cache:`no-store`})).json())?.data;if(!e?.results)return;let t=new Set(s.results.map(e=>e.id)),n=new Set(s.students.map(e=>e.id));for(let r of e.results)!t.has(r.id)&&n.has(r.sid)&&s.results.push(r);s.results.sort((e,t)=>e.at-t.at)}catch{}}function ee(e){s=d(e),g(!1,!0)}var te=()=>g(!1,!0);function ne(e){return!e||e.kind!==`sieusao-config`?!1:(s.quiz=e.quiz||{},s.sets=Array.isArray(e.sets)?e.sets:[],s.configStamp=e.configStamp||Date.now(),g(),!0)}function v(){s.configStamp=Date.now(),h()}function re(){return JSON.stringify(s,null,1)}var y=`sieusao-hoc-sinh`,b=()=>{try{return localStorage.getItem(y)}catch{return null}};function ie(e){try{e?localStorage.setItem(y,e):localStorage.removeItem(y)}catch{}s&&(s.currentId=e||null,h())}var x=()=>{if(!s)return null;let e=b()||(i?null:s.currentId);return s.students.find(t=>t.id===e)||null};typeof window<`u`&&(window.addEventListener(`pagehide`,()=>g(!0)),document.addEventListener(`visibilitychange`,()=>document.hidden&&g(!0)));var S={menu:`./assets/audio/nhac-trang-chu.mp3`,quiz:`./assets/audio/nhac-choi.mp3`,win:`./assets/audio/nhac-chien-thang.mp3`,song:`./assets/audio/bai-hat-chu-de.mp3`},C=1.2,w=null,T=null,E=null,D=null,O=null,ae=new Set,oe=()=>p().settings;function se(){if(!w){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;w=new e,T=w.createGain(),T.gain.value=oe().music?oe().musicVol:0,T.connect(w.destination),E=w.createGain(),E.gain.value=.6,E.connect(w.destination),w.onstatechange=()=>{w.state===`running`&&D&&!O&&tt(D.name,D.opts),ot()}}return w}function k(){se()&&(w.state===`suspended`&&w.resume(),D&&!O&&tt(D.name,D.opts))}var ce=()=>!!w&&w.state===`running`;function le(e,t,n=0){let r=new Audio(S[e]);r.preload=`auto`,r.crossOrigin=`anonymous`;let i=w.createMediaElementSource(r),a=w.createGain();a.gain.value=0,i.connect(a).connect(T);let o={name:e,el:r,gain:a,loop:t,startAt:n};return t?r.addEventListener(`timeupdate`,()=>{O===o&&!o.handedOff&&r.duration&&r.duration-r.currentTime<1.4&&(o.handedOff=!0,et(e,!0,o.startAt))}):r.addEventListener(`ended`,()=>{O===o&&(D=O=null,ot())}),o}function ue(e,t,n=C,r){let i=w.currentTime;e.gain.gain.cancelScheduledValues(i),e.gain.gain.setValueAtTime(e.gain.gain.value,i),e.gain.gain.linearRampToValueAtTime(t,i+n),r&&setTimeout(r,n*1e3+50)}function de(e,t=C){e&&ue(e,0,t,()=>{e.el.pause(),e.el.src=``})}function et(e,t,n=0){let r=O,i=le(e,t,n);if(O=i,n){let e=()=>{try{i.el.currentTime=n}catch{}};i.el.readyState>=1?e():i.el.addEventListener(`loadedmetadata`,e,{once:!0})}i.el.play().catch(()=>{}),ue(i,1,n?.5:C),r&&de(r)}function tt(e,t={}){let n=t.loop!==!1;D=e?{name:e,opts:t}:null,ot(),(!w||w.state!==`running`)&&(w&&w.resume().catch(()=>{}),!w||w.state!==`running`)||(e?(!O||O.name!==e||O.handedOff||t.restart)&&et(e,n,t.startAt||0):(de(O),O=null))}var nt=()=>tt(null),rt=()=>D?.name||null;function it(e){if(oe().music=e,h(),T){let t=w.currentTime;T.gain.cancelScheduledValues(t),T.gain.setTargetAtTime(e?oe().musicVol:0,t,.15)}ot()}function at(e){return ae.add(e),()=>ae.delete(e)}function ot(){ae.forEach(e=>e())}document.addEventListener(`visibilitychange`,()=>{w&&(document.hidden?w.suspend():w.resume())});function A(e,t,n,{type:r=`sine`,vol:i=.5,slideTo:a=null,attack:o=.005}={}){let s=w.currentTime+t,c=w.createOscillator(),l=w.createGain();c.type=r,c.frequency.setValueAtTime(e,s),a&&c.frequency.exponentialRampToValueAtTime(a,s+n),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(i,s+o),l.gain.exponentialRampToValueAtTime(1e-4,s+n),c.connect(l).connect(E),c.start(s),c.stop(s+n+.05)}function st(e,t,n=.3,r=2e3){let i=w.currentTime+e,a=Math.floor(w.sampleRate*t),o=w.createBuffer(1,a,w.sampleRate),s=o.getChannelData(0);for(let e=0;e<a;e++)s[e]=(Math.random()*2-1)*(1-e/a)**2;let c=w.createBufferSource();c.buffer=o;let l=w.createBiquadFilter();l.type=`highpass`,l.frequency.value=r;let u=w.createGain();u.gain.value=n,c.connect(l).connect(u).connect(E),c.start(i)}var ct=e=>523.25*2**(e/12),lt={tap:()=>A(660,0,.07,{type:`triangle`,vol:.25}),correct:()=>{A(ct(7),0,.12,{vol:.4}),A(ct(12),.07,.28,{vol:.4})},wrong:()=>{A(220,0,.22,{type:`square`,vol:.12,slideTo:140})},combo:(e=3)=>{let t=Math.min(e,15);[0,4,7,12].forEach((e,n)=>A(ct(e+t-3),n*.06,.18,{type:`triangle`,vol:.3}))},tick:()=>A(1200,0,.04,{type:`square`,vol:.08}),go:()=>{A(ct(0),0,.15,{type:`triangle`,vol:.35}),A(ct(12),.12,.3,{type:`triangle`,vol:.35})},penalty:()=>{A(330,0,.12,{type:`sawtooth`,vol:.1}),A(260,.1,.18,{type:`sawtooth`,vol:.1})},finish:()=>[0,4,7,12,16].forEach((e,t)=>A(ct(e),t*.09,.35,{type:`triangle`,vol:.32})),record:()=>{[0,4,7,12,7,12,16,19].forEach((e,t)=>A(ct(e),t*.08,.3,{type:`triangle`,vol:.3})),st(.7,.5,.25,3e3),st(.95,.5,.2,2500),st(1.2,.6,.2,2e3)},pop:()=>A(500,0,.09,{vol:.3,slideTo:900})};function j(e,t){if(w&&oe().sfx&&lt[e])try{lt[e](t)}catch{}}typeof window<`u`&&(window.__music=()=>O?{name:O.name,t:+O.el.currentTime.toFixed(1)}:null);var ut=null,dt=e=>{ut=e},M=(e,t={},n={})=>ut(e,t,n),en=null,tn=e=>{en=e},nn=()=>en?.(),rn={name:`Cô Nguyễn Thị Anh Thi`,short:`Cô Anh Thi`,school:`Trường Tiểu học An Bình Tây`},an={className:`Lớp 3/3`,schoolYear:`2026-2027`,teacherTitle:`Cô`,teacherName:`Anh Thi`,school:`Trường Tiểu học An Bình Tây`,showSong:!0,photo:``};function on(){let e=N().photo;return e===`none`?null:e||`./assets/img/anh-giao-vien.jpg`}var sn=()=>{let e=N();return e.teacherName.trim().toLowerCase()===`anh thi`&&e.school===rn.school},N=()=>({...an,...p()?.profile||{}}),P=()=>{let e=N();return[e.teacherTitle,e.teacherName].filter(Boolean).join(` `)},F=()=>(N().teacherTitle||`Cô`).toLowerCase(),I=()=>`Đề của ${F()}`,cn=()=>[N().className,P()].filter(Boolean).join(` – `);function ln(){document.title=`Siêu Sao Cửu Chương – ${N().className}`}var L=(e,t=document)=>t.querySelector(e),R=(e,t=document)=>[...t.querySelectorAll(e)],z=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),B=e=>`./assets/img/${e}.webp`;function un(e,t=``){return B(`hs-${e?.char===`nu`?`nu`:`nam`}${t?`-`+t:``}`)}function V(e){let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild}var H=e=>(e/1e3).toFixed(2).replace(`.`,`,`),dn=e=>e==null?`–`:Math.round(e*100)+`%`,er=e=>new Date(e).toLocaleDateString(`vi-VN`,{day:`2-digit`,month:`2-digit`,year:`numeric`});function tr(e){if(!e)return`–`;let t=Math.round((Date.now()-e)/6e4);if(t<1)return`vừa xong`;if(t<60)return`${t} phút trước`;let n=Math.round(t/60);if(n<24)return`${n} giờ trước`;let r=Math.round(n/24);return r<30?`${r} ngày trước`:er(e)}var nr={back:`<path d="M15 18l-6-6 6-6"/>`,next:`<path d="M9 18l6-6-6-6"/>`,music:`<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>`,musicOff:`<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M2 2l20 20"/>`,gear:`<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>`,trophy:`<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a4 4 0 0 1-4 4M7 5H4v2a4 4 0 0 0 4 4"/>`,target:`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>`,bolt:`<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>`,chart:`<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>`,star:`<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8L12 2z"/>`,users:`<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M17 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,check:`<path d="M5 12l5 5 9-11"/>`,x:`<path d="M6 6l12 12M18 6L6 18"/>`,download:`<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>`,upload:`<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>`,refresh:`<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>`,home:`<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V11z"/>`,fire:`<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-9-1 2-2 3-4 3 0-2-1-4-1-6-3 2-5 6-5 10a7 7 0 0 0 7 9z"/>`,clock:`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,lock:`<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>`,play:`<path d="M7 4l13 8-13 8V4z"/>`,pause:`<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>`,song:`<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M9 9l12-2"/>`,trash:`<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 7V4h6v3"/>`,medal:`<circle cx="12" cy="15" r="6"/><path d="M8 3l4 6 4-6M12 12.5l.9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z"/>`,calendar:`<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>`,user:`<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>`,expand:`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,file:`<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5z"/><path d="M14 3v5h5"/>`,info:`<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>`,search:`<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>`},U=(e,t=``)=>`<svg class="ic ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${nr[e]||``}</svg>`,rr=(e=``,t=!1)=>`<div class="logo-wrap"><h1 class="logo ${e}"><span class="l1">Siêu Sao</span><span class="l2">Cửu Chương</span></h1>${t?`<span class="by">Ứng dụng của Cô Anh Thi</span>`:``}</div>`,ir;function W(e,t=``){let n=L(`#toast`);n||(n=V(`<div id="toast" role="status"></div>`),document.body.append(n)),n.className=`show `+t,n.textContent=e,clearTimeout(ir),ir=setTimeout(()=>n.className=t,2200)}function ar({title:e=``,html:t=``,actions:n=[{label:`Đóng`,value:null}],wide:r=!1,onMount:i}={}){return new Promise(a=>{let o=V(`
      <div class="modal-wrap">
        <div class="modal ${r?`wide`:``}" role="dialog" aria-modal="true">
          ${e?`<h3>${z(e)}</h3>`:``}
          <div class="modal-body">${t}</div>
          <div class="modal-actions">${n.map((e,t)=>`<button class="btn sm ${e.cls||`ghost-d`}" data-i="${t}">${e.label}</button>`).join(``)}</div>
        </div>
      </div>`),s=e=>{o.classList.add(`out`),document.removeEventListener(`keydown`,c),setTimeout(()=>o.remove(),160),a(e)},c=e=>{e.key===`Escape`&&s(null)};o.addEventListener(`click`,e=>{if(e.target===o)return s(null);let t=e.target.closest(`[data-i]`);if(!t)return;let r=n[+t.dataset.i];(!r.validate||r.validate(o))&&s(typeof r.value==`function`?r.value(o):r.value)}),document.addEventListener(`keydown`,c),document.body.append(o),i?.(o,s),o.querySelector(`input,textarea`)?.focus()})}var G=(e,t,n=`Đồng ý`,r=`primary`)=>ar({title:e,html:`<p>${t}</p>`,actions:[{label:`Thôi`,value:!1},{label:n,value:!0,cls:r}]});function or(e=`Nhập mã quản trị`,{len:t=6,sub:n=``,forgot:r=!1}={}){let i=[{label:`Thôi`,value:null}];return r&&i.unshift({label:`Quên mã?`,value:`forgot`,cls:`link`}),ar({title:e,html:`${n?`<p class="center muted">${n}</p>`:``}<div class="pin-dots">${`<i></i>`.repeat(t)}</div>
      <div class="pin-pad">${[1,2,3,4,5,6,7,8,9,``,0,`⌫`].map(e=>`<button class="pin-k" ${e===``?`disabled`:``} data-k="${e}">${e}</button>`).join(``)}</div>`,actions:i,onMount(e,n){let r=``,i=R(`.pin-dots i`,e),a=()=>i.forEach((e,t)=>e.classList.toggle(`on`,t<r.length)),o=e=>{e===`⌫`?r=r.slice(0,-1):/\d/.test(e)&&r.length<t&&(r+=e),a(),r.length===t&&setTimeout(()=>n(r),150)};e.addEventListener(`click`,e=>{let t=e.target.closest(`.pin-k`);t&&o(t.dataset.k)});let s=e=>{/^\d$/.test(e.key)?o(e.key):e.key===`Backspace`&&o(`⌫`)};document.addEventListener(`keydown`,s);let c=new MutationObserver(()=>{e.isConnected||(document.removeEventListener(`keydown`,s),c.disconnect())});c.observe(document.body,{childList:!0})}})}function sr(e,t){let n=URL.createObjectURL(e),r=V(`<a href="${n}" download="${z(t)}" hidden></a>`);document.body.append(r),r.click(),setTimeout(()=>{r.remove(),URL.revokeObjectURL(n)},4e3)}function cr(e){return String(e).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/đ/g,`d`).replace(/Đ/g,`D`).replace(/[^a-zA-Z0-9]+/g,`-`).replace(/^-|-$/g,``).toLowerCase()}function lr(e=document.body,t=70){let n=V(`<div class="confetti" aria-hidden="true"></div>`),r=[`#ffd447`,`#ff7a59`,`#3ddc97`,`#4cc9f0`,`#b388ff`,`#ff5d8f`];for(let e=0;e<t;e++){let t=document.createElement(`i`);t.style.left=Math.random()*100+`%`,t.style.background=r[e%r.length],t.style.animationDelay=Math.random()*.8+`s`,t.style.animationDuration=2.2+Math.random()*1.6+`s`,t.style.setProperty(`--r`,Math.random()*720-360+`deg`),t.style.setProperty(`--x`,Math.random()*120-60+`px`),n.append(t)}e.append(n),setTimeout(()=>n.remove(),4500)}var ur=()=>/zalo/i.test(navigator.userAgent);function K(e,t=``){return e===`nen-trang-chu`&&(t+=` soft`),`<div class="bg ${t}" style="background-image:url(${B(e)}),url(${B(e+`-mo`)})"></div>`}var dr=()=>`<button class="icon-btn" data-act="music" aria-label="Bật/tắt nhạc">${U(p().settings.music?`music`:`musicOff`)}</button>`,ei=7.6,ti=()=>ni()===`song`?{startAt:ei}:{};function ni(){return N().showSong&&p().settings.introSong!==!1?`song`:`menu`}function ri(e){if(!N().showSong)return{html:``,mount(){}};function t(){let t=e.querySelector(`[data-act="songToggle"]`);if(!t)return;let n=p().settings.introSong!==!1,r=n&&!ce();t.classList.toggle(`off`,!n),t.classList.toggle(`wait`,r),t.innerHTML=`${U(n?`song`:`musicOff`)}<span>${n?r?`Chạm để nghe`:`Đang phát`:`Bài hát lớp`}</span>`}return{html:`<button class="song-pill" data-act="songToggle" data-silent="1" aria-label="Bật/tắt bài hát của lớp"></button>`,toggle(){let e=p().settings;e.introSong=e.introSong===!1,h(),e.introSong?(e.music||it(!0),k(),tt(`song`,{restart:!0,startAt:ei})):nt(),t()},mount(){return t(),at(t)}}}function q({back:e=!0,title:t=``,right:n=``}={}){return`<header class="topbar">
    ${e?`<button class="icon-btn" data-act="back" aria-label="Quay lại">${U(`back`)}</button>`:`<span class="icon-sp"></span>`}
    <div class="tb-title">${t}</div>
    <div class="tb-right">${n||`<span class="icon-sp"></span>`}</div>
  </header>`}function J(e,t={}){e.addEventListener(`click`,n=>{let r=n.target.closest(`[data-act]`);if(!r||r.disabled||!e.contains(r))return;let i=r.dataset.act;if(r.dataset.silent||j(`tap`),t[i])return t[i](r,n);if(i===`back`)return t.onBack?t.onBack():M(`home`);i===`music`&&(it(!p().settings.music),r.innerHTML=U(p().settings.music?`music`:`musicOff`))})}var Y=(e,t,n)=>`<div class="seg" role="radiogroup">${t.map(([t,r])=>`<button class="seg-b ${t===n?`on`:``}" data-act="${e}" data-v="${t}" role="radio" aria-checked="${t===n}">${r}</button>`).join(``)}</div>`,ii=(e,t=``)=>`<span class="ava ${t} ${e?.char===`nu`?`nu`:`nam`}"><img src="${B(e?.char===`nu`?`hs-nu`:`hs-nam`)}" alt=""></span>`,ai=e=>z(e?.nick||e?.name||``);function oi(e=``){let t=on(),n=B(`linh-vat`);return`<span class="tava ${e} ${t?``:`owl`}"><img src="${z(t||n)}" alt="${z(P())}"
    onerror="this.onerror=null;this.parentNode.classList.add('owl');this.src='${n}'"></span>`}function si(e=``){let t=N();return`<figure class="tcard ${e}">
    ${oi(`card`)}
    <figcaption>
      <small>Giáo viên chủ nhiệm</small>
      <b>${z(P())}</b>
      <span>${z(t.className)} • ${z(t.school)}</span>
    </figcaption>
  </figure>`}var ci=()=>`<p class="author-line">Ứng dụng do <b>${rn.name}</b> – ${rn.school} thực hiện</p>`,li=e=>`<div class="empty"><img src="${B(`linh-vat`)}" alt=""><p>${e}</p></div>`,ui=()=>`
  <div class="note warn">
    <b>Phụ huynh lưu ý:</b> đang mở trong Zalo. Bấm <b>⋯</b> ở góc trên bên phải → chọn
    <b>Mở bằng trình duyệt</b> (Safari / Chrome) để lưu lại tiến trình của con.
  </div>`,di={nhan:{label:`Phép nhân`,short:`Nhân`,sym:`×`},chia:{label:`Phép chia`,short:`Chia`,sym:`:`},tron:{label:`Nhân + chia`,short:`Nhân + chia`,sym:`×:`}},ea=[1,2,3,4,5,6,7,8,9,10],ta={tables:[2,3,4,5,6,7,8,9],kMin:1,kMax:10,missing:!1,recordCount:20,practiceCounts:[10,20],penaltySec:3,choices:4},X=()=>({...ta,...p()?.quiz||{}}),Z=()=>{let e=X().tables.filter(e=>ea.includes(e)).sort((e,t)=>e-t);return e.length?e:ta.tables},na=e=>{for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e};function ra(e,t,n,r=`thuong`){if(e===`nhan`){let i=`${t} × ${n} = ${t*n}`;return r===`thieu`?{op:e,t,text:`${t} × ? = ${t*n}`,ans:n,full:i,id:`${t}x?${n}`}:{op:e,t,text:`${t} × ${n} = ?`,ans:t*n,full:i,id:`${t}x${n}`}}let i=`${t*n} : ${t} = ${n}`;return r===`thieu`?{op:e,t,text:`${t*n} : ? = ${n}`,ans:t,full:i,id:`${t*n}:?${t}`}:{op:e,t,text:`${t*n} : ${t} = ?`,ans:n,full:i,id:`${t*n}:${t}`}}function ia(e,t){let n=X(),r=[];for(let i of t)for(let t=n.kMin;t<=n.kMax;t++)e!==`chia`&&r.push(ra(`nhan`,i,t)),e!==`nhan`&&r.push(ra(`chia`,i,t));return r}function aa(e,t){let n=e.ans,r=new Set;e.op===`nhan`&&!e.id.includes(`?`)?([n+e.t,n-e.t,n+1,n-1,n+2,n-2,n+10,n-10].forEach(e=>r.add(e)),n>=10&&n%11!=0&&r.add(+String(n).split(``).reverse().join(``))):[n+1,n-1,n+2,n-2,n+3,n-3].forEach(e=>r.add(e));let i=na([...r].filter(e=>Number.isInteger(e)&&e>0&&e!==n)).slice(0,t-1),a=4;for(;i.length<t-1;){let e=n+a++;i.includes(e)||i.push(e)}return na([n,...i])}function oa(e,t,n=20){let r=X(),i=ia(e,t);if(!i.length)return[];let a=e=>e.op===`nhan`?+e.id.split(`x`)[1]:e.ans,o=e=>a(e)===1||a(e)===10,s=[];for(;s.length<n;){let e=na([...i]).sort((e,t)=>o(e)-o(t));for(let t of e){if(s.length>=n)break;s.length&&s[s.length-1].id===t.id||s.push(t)}}return na(s).map(e=>{let t=e.op===`nhan`?+e.id.split(`x`)[1]:e.ans,n=r.missing&&Math.random()<.35?ra(e.op,e.t,t,`thieu`):e;return{...n,options:aa(n,r.choices)}})}function sa(e){let t=X();return na([...e.questions]).map(e=>{let n=String(e.ans).trim(),r=(e.wrongs||[]).map(e=>String(e).trim()).filter(e=>e&&e!==n);if(r.length<t.choices-1&&/^\d+$/.test(n)){let e=aa({ans:+n,op:`chia`,id:``},t.choices).filter(e=>e!==+n).map(String);r=[...new Set([...r,...e])]}let i=na([n,...na(r).slice(0,Math.max(1,t.choices-1))]);return{op:`de`,t:0,text:e.text,ans:n,full:`${e.text} → ${n}`,id:`de:`+e.id,options:i,long:e.text.length>18}})}function ca(e,t){return`${e}:${t}`}function la(e){let[t,n]=e.split(`:`);if(n===`all`){let e=Z(),n=`${e[0]}–${e[e.length-1]}`;return t===`tron`?`Nhân + chia ${n}`:`${di[t].short} ${n}`}return t===`nhan`?`Bảng nhân ${n}`:t===`chia`?`Bảng chia ${n}`:`Nhân + chia ${n}`}var ua=864e5,Q=e=>e.timeMs+(e.penaltyMs||0),da=e=>p().results.filter(t=>t.sid===e);function eo(e,t,n){let r=null;for(let i of p().results)i.sid===e&&i.mode===`kiluc`&&i.key===t&&i.id!==n&&(!r||Q(i)<Q(r))&&(r=i);return r}function to(e){let t={};for(let n of p().results)n.sid===e&&n.mode===`kiluc`&&(!t[n.key]||Q(n)<Q(t[n.key]))&&(t[n.key]=n);return t}function no(e){let t=da(e).filter(e=>e.mode===`kiluc`);if(!t.length)return null;let n=t[t.length-1].key;return{key:n,label:la(n),best:eo(e,n)}}function ro(e=new Date){let t=new Date(e);t.setHours(0,0,0,0);let n=(t.getDay()+6)%7;return t.getTime()-n*ua}function io(e){let t=new Date;return t.setHours(0,0,0,0),p().results.filter(n=>n.sid===e&&n.at>=t.getTime()).length}function ao(e){let t=new Set(da(e).map(e=>new Date(e.at).toDateString())),n=0,r=new Date;for(t.has(r.toDateString())||r.setDate(r.getDate()-1);t.has(r.toDateString());)n++,r.setDate(r.getDate()-1);return n}function oo(e,t=0){let n={nhan:{},chia:{}};for(let e of[`nhan`,`chia`])for(let t of ea)n[e][t]=[0,0];for(let r of p().results)if(!(e&&r.sid!==e||r.at<t||!r.per))for(let[e,[t,i]]of Object.entries(r.per)){let[r,a]=e.split(`:`);n[r]?.[a]&&(n[r][a][0]+=t,n[r][a][1]+=i)}return n}function so(e){let t=oo(e),n=null;for(let e of[`nhan`,`chia`])for(let r of Z()){let[i,a]=t[e][r];if(a<5)continue;let o=i/a;(!n||o<n.acc)&&(n={op:e,t:r,acc:o,n:a})}return n&&n.acc<.95?n:null}function co(e,t=0){let n=0,r=0,i=0,a=0;for(let o of p().results)o.sid!==e||o.at<t||(n++,r+=o.total,i+=o.firstTry??o.correct,a=Math.max(a,o.at));return{plays:n,qs:r,correct:i,acc:r?i/r:null,last:a}}function lo(e,t=8){let n={};for(let t of da(e))for(let e of t.miss||[])n[e]=(n[e]||0)+1;return Object.entries(n).sort((e,t)=>t[1]-e[1]).slice(0,t)}function uo(e){return p().students.map(t=>({s:t,r:eo(t.id,e)})).filter(e=>e.r).sort((e,t)=>Q(e.r)-Q(t.r)).map(e=>({s:e.s,value:Q(e.r),r:e.r}))}function es(e=ro()){return p().students.map(t=>({s:t,...co(t.id,e)})).filter(e=>e.plays>0).sort((e,t)=>t.qs-e.qs||t.plays-e.plays).map(e=>({s:e.s,value:e.qs,plays:e.plays}))}function ts(e=Date.now()-30*ua,t=40){return p().students.map(t=>({s:t,...co(t.id,e)})).filter(e=>e.qs>=t).sort((e,t)=>t.acc-e.acc||t.qs-e.qs).map(e=>({s:e.s,value:e.acc,qs:e.qs}))}function ns(e){let t=oo(e),n=Z(),r=([e,t])=>{if(!t)return`<td class="m0">–</td>`;let n=e/t;return`<td class="${n>=.95?`m4`:n>=.85?`m3`:n>=.7?`m2`:`m1`}" title="${e}/${t} câu đúng">${Math.round(n*100)}</td>`};return`<table class="mastery"><thead><tr><th></th>${n.map(e=>`<th>${e}</th>`).join(``)}</tr></thead>
    <tbody>
      <tr><th>×</th>${n.map(e=>r(t.nhan[e])).join(``)}</tr>
      <tr><th>:</th>${n.map(e=>r(t.chia[e])).join(``)}</tr>
    </tbody></table>
    <p class="legend"><i class="m4"></i>Thành thạo <i class="m3"></i>Khá <i class="m2"></i>Cần luyện <i class="m1"></i>Chưa vững</p>`}function rs(e){let t=Object.values(to(e)).sort((e,t)=>e.key.localeCompare(t.key));return t.length?`<ul class="reclist">${t.map(e=>`<li><span>${z(la(e.key))}</span><b>${H(Q(e))}s</b></li>`).join(``)}</ul>`:`<p class="muted">Chưa có kỉ lục nào.</p>`}async function is(){let e=p();if(!e.adminPin){let t=await or(`Tạo mã quản trị`,{sub:`Lần đầu vào quản trị: cô đặt một mã <b>6 chữ số</b> dễ nhớ.`});if(!t)return;let n=await or(`Nhập lại mã`,{sub:`Nhập lại mã vừa đặt để xác nhận.`});return n===null?void 0:t===n?(e.adminPin=t,h(),W(`Đã tạo mã quản trị!`,`good`),M(`teacher`)):W(`Hai lần nhập không khớp, thử lại nhé`,`bad`)}let t=await or(`Nhập mã quản trị`,{forgot:!0});if(t!==null){if(t===`forgot`)await G(`Đặt lại mã quản trị?`,`Học sinh, câu hỏi và kết quả vẫn được giữ nguyên. Cô sẽ tạo mã mới ngay sau đây.`,`Đặt lại mã`)&&(e.adminPin=null,h(),is());else{if(t!==e.adminPin)return W(`Mã chưa đúng`,`bad`);M(`teacher`)}}}var as=()=>[[`lop`,`Thông tin lớp`],[`hs`,`Học sinh`],[`ch`,`Câu hỏi`],[`de`,I()],[`kq`,`Kết quả`],[`dl`,`Dữ liệu`]];function os(e){let t=String(e||``).trim().toLowerCase();return/^(nữ|nu|n|0|female|gái)$/.test(t)?`nu`:/^(nam|1|male|trai)$/.test(t)?`nam`:null}var ss=e=>e.split(/\t|\|/).map(e=>e.trim());function cs(e){let t=String(e??``);return/[",\n;]/.test(t)?`"${t.replace(/"/g,`""`)}"`:t}var ls=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`},us=e=>String(e).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/đ/gi,`d`).toLowerCase(),ds=[[`nhan`,`× Nhân`],[`chia`,`: Chia`],[`tron`,`×: Cả hai`]],ec=[[3,`Tốt lắm!`],[5,`Tuyệt vời!`],[8,`Xuất sắc!`],[12,`Siêu sao!`],[16,`Không thể cản nổi!`]],tc=e=>ec.filter(([t])=>e>=t).pop()?.[1]||`Đúng rồi!`,nc=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e});function rc(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}function ic(e,t,n,r,{size:i,fill:a=`#ffd447`,stroke:o=`#5a2a00`,sw:s=.16,shadow:c=`#8a4300`,align:l=`left`,weight:u=800,font:d=`Baloo 2`}){e.font=`${u} ${i}px "${d}"`,e.textAlign=l,e.lineJoin=`round`,e.lineWidth=i*s,e.strokeStyle=c,e.strokeText(t,n,r+i*.07),e.strokeStyle=o,e.strokeText(t,n,r),e.fillStyle=a,e.fillText(t,n,r)}function ac(e,t,n,r,i=800,a=`Baloo 2`){let o=r;for(e.font=`${i} ${o}px "${a}"`;e.measureText(t).width>n&&o>30;)o-=4,e.font=`${i} ${o}px "${a}"`;return o}async function oc(e,t){await Promise.all([document.fonts.load(`800 80px "Baloo 2"`,`Siêu Sao Cửu Chương`),document.fonts.load(`700 40px "Nunito"`,`Lớp 3/3 cô Anh Thi`)]).catch(()=>{});let[n,r,i]=await Promise.all([nc(B(`nen-ket-qua`)),nc(un(t,`vui`)),nc(B(`linh-vat`))]),a=on()?await nc(on()).catch(()=>null):null,o=1080,s=1350,c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`),u=Math.max(o/n.width,s/n.height);l.drawImage(n,(o-n.width*u)/2,(s-n.height*u)/2,n.width*u,n.height*u);let d=l.createLinearGradient(0,0,0,s);d.addColorStop(0,`rgba(8,26,48,.82)`),d.addColorStop(.5,`rgba(8,26,48,.55)`),d.addColorStop(1,`rgba(8,26,48,.88)`),l.fillStyle=d,l.fillRect(0,0,o,s),l.strokeStyle=`#e8b931`,l.lineWidth=6,rc(l,40,40,1e3,1270,36),l.stroke(),l.strokeStyle=`rgba(232,185,49,.45)`,l.lineWidth=2,rc(l,58,58,964,1234,26),l.stroke(),ic(l,`Siêu Sao`,100,175,{size:78,fill:`#fff3b0`}),ic(l,`Cửu Chương`,100,270,{size:100}),l.font=`800 34px "Baloo 2"`,l.textAlign=`right`,l.fillStyle=`#ffd447`,l.fillText(`CHỨNG NHẬN`,980,150),l.fillText(`KỈ LỤC`,980,192),l.fillStyle=`#ffd447`,rc(l,100,320,420,64,32),l.fill(),l.fillStyle=`#4a2600`,l.font=`800 34px "Baloo 2"`,l.textAlign=`left`,l.fillText(la(e.key).toUpperCase(),128,364,370),l.fillStyle=`rgba(255,255,255,.75)`,l.font=`700 30px "Nunito"`,l.fillText(`VINH DANH SIÊU SAO`,100,470);let f=t.name,p=ac(l,f,600,92);ic(l,f,100,470+p+6,{size:p,fill:`#ffffff`,stroke:`#0b2433`,shadow:`#06121f`,sw:.1});let m=r.width/r.height*600;l.drawImage(r,o-m-40,560,m,600);let h=H(Q(e));ic(l,h,100,790,{size:190,fill:`#ffd447`,sw:.12}),l.font=`800 190px "Baloo 2"`;let g=l.measureText(h).width;if(l.fillStyle=`#ffd447`,l.font=`800 50px "Baloo 2"`,l.fillText(`giây`,112+g,790),[[`${e.firstTry}/${e.total}`,`ĐÚNG NGAY`],[String(e.wrong),`LẦN CHỌN SAI`],[`+${H(e.penaltyMs||0)}s`,`THỜI GIAN PHẠT`]].forEach(([e,t],n)=>{let r=100+n*205;l.fillStyle=`rgba(255,255,255,.1)`,rc(l,r,850,190,120,20),l.fill(),l.strokeStyle=`rgba(255,255,255,.25)`,l.lineWidth=2,l.stroke(),l.textAlign=`center`,l.fillStyle=`#fff`,l.font=`800 46px "Baloo 2"`,l.fillText(e,r+95,915),l.fillStyle=`rgba(255,255,255,.7)`,l.font=`700 19px "Nunito"`,l.fillText(t,r+95,948)}),a){let e=1114,t=.75,n=a.width,r=a.height,i=0,o=0;n/r>t?(n=r*t,i=(a.width-n)/2):(r=n/t,o=(a.height-r)*.15),l.save(),rc(l,100,e,96,128,14),l.clip(),l.drawImage(a,i,o,n,r,100,e,96,128),l.restore(),rc(l,100,e,96,128,14),l.lineWidth=5,l.strokeStyle=`#ffd447`,l.stroke()}else l.drawImage(i,100,1145,92,92*i.height/i.width);return l.textAlign=`left`,l.fillStyle=`#fff`,l.font=`800 32px "Baloo 2"`,l.fillText(cn(),216,1184,750),l.fillStyle=`rgba(255,255,255,.75)`,l.font=`700 24px "Nunito"`,l.fillText(N().school,216,1222,560),l.fillStyle=`rgba(255,255,255,.75)`,l.font=`700 24px "Nunito"`,l.textAlign=`right`,l.fillText(er(e.at),980,1206),c}var sc=e=>`<span class="switch ${e?`on`:``}"><i></i></span>`,cc=[[`Verse 1`,[`Sáng nay tới lớp vui ghê`,`Cô Anh Thi dạy toán, cả lớp say mê`,`Hai nhân ba là sáu, nhớ chưa nào`,`Ba nhân bốn mười hai, dễ làm sao!`]],[`Điệp khúc`,[`Siêu sao, siêu sao cửu chương`,`Nhân chia thật nhanh, ta cùng lên đường`,`Mỗi ngày một chút, chăm chỉ không ngừng`,`Lớp Ba An Bình Tây, ta là siêu sao!`]],[`Verse 2`,[`Bốn nhân năm hai mươi, năm nhân sáu ba mươi`,`Sáu nhân bảy bốn hai, bạn ơi cùng cười`,`Bảy nhân tám năm sáu, tám nhân chín bảy hai`,`Chín nhân chín tám mốt, ai giỏi hơn ai!`]],[`Bridge`,[`Phép chia cũng dễ thôi mà`,`Hai mươi tư chia ba, bằng tám đó nha`,`Bốn hai chia sáu, bằng bảy đúng rồi`,`Học vui mỗi ngày, ta cùng tiến tới!`]],[`Điệp khúc`,[`Siêu sao, siêu sao cửu chương`,`Nhân chia thật nhanh, ta cùng lên đường`,`Mỗi ngày một chút, chăm chỉ không ngừng`,`Lớp Ba An Bình Tây, ta là siêu sao!`]]],lc=`<em class="g-hand" aria-hidden="true">👆</em>`;function uc(){let e=X();return[{title:`Chọn tên của em`,text:`Bấm <b>Bắt đầu</b>, tìm tên của em rồi bấm vào. Kiểm tra lại tên và bấm <b>Đúng rồi, vào học!</b>`,art:`
        <div class="g-players">
          <span class="g-p"><img src="${B(`hs-nu`)}" alt=""><i>Lan</i></span>
          <span class="g-p on"><img src="${B(`hs-nam`)}" alt=""><i>An</i>${lc}</span>
          <span class="g-p"><img src="${B(`hs-nu`)}" alt=""><i>Hà</i></span>
        </div>
        <span class="g-btn green">${U(`play`)} Đúng rồi, vào học!</span>`},{title:`Ôn tập`,text:`Chọn <b>phép nhân</b> hoặc <b>phép chia</b>, chọn các bảng em muốn luyện, rồi bấm <b>Bắt đầu luyện</b>.`,art:`
        <div class="g-seg"><span class="on">× Nhân</span><span>: Chia</span><span>×: Cả hai</span></div>
        <div class="g-chips"><span class="on">×2</span><span class="on">×3</span><span>×4</span><span class="on">×5${lc}</span></div>
        <span class="g-btn green">Bắt đầu luyện ${U(`next`)}</span>`},{title:`Trả lời thật nhanh`,text:`Đọc phép tính và bấm vào đáp án đúng.${i?` Trên máy tính có thể bấm phím <b>1, 2, 3, 4</b>.`:``} Đúng nhiều câu liền nhau sẽ được <b>🔥 combo</b>!`,art:`
        <div class="g-q">3 × 4 = <b>?</b></div>
        <div class="g-ans"><span>9<i>1</i></span><span class="ok">12<i>2</i>${lc}</span><span>16<i>3</i></span><span>13<i>4</i></span></div>
        <span class="g-pill">${U(`fire`)} x5 · Tuyệt vời!</span>`},{title:`Xác lập kỉ lục`,text:`Làm <b>${e.recordCount} câu</b> càng nhanh càng giỏi. Chọn sai bị cộng <b>${e.penaltySec} giây</b>, nên hãy bình tĩnh và chính xác nhé!`,art:`
        <div class="g-row"><span class="g-pill gold">${U(`clock`)} 25,40s</span><span class="g-pen">+${e.penaltySec} giây</span></div>
        <div class="g-rec">${U(`trophy`)} Kỉ lục mới!</div>
        <img class="g-kid" src="${B(`hs-nam-vui`)}" alt="">`},{title:I(),text:`${z(P())} giao bài ở mục <b>${I()}</b>. Em vào làm từng bộ đề, đúng hết sẽ được dấu ✔.`,art:`
        <div class="g-teacher">${oi(`md`)}<span>${z(P())} giao bài!</span></div>
        <div class="g-set">${U(`file`)}<span><b>Toán có lời văn</b><small>8 câu</small></span><i>${U(`check`)}</i></div>`},{title:`Thành tích & xếp hạng`,text:`Xem <b>Thành tích</b> để biết bảng nào em còn yếu. Xem <b>Xếp hạng lớp</b> để thi đua cùng các bạn. Chơi mỗi ngày để giữ <b>chuỗi ngày 🔥</b>!`,art:`
        <div class="g-podium"><span class="s2">2</span><span class="s1">1</span><span class="s3">3</span></div>
        <div class="g-row"><span class="g-pill">${U(`fire`)} 5 ngày liên tiếp</span><span class="g-pill gold">${U(`medal`)} Thẻ thành tích</span></div>`}]}var dc={intro:function(){let e=V(`
    <section class="s-intro">
      ${K(`nen-trang-chu`)}
      <header class="topbar"><span class="icon-sp"></span><div class="tb-title"></div><div class="tb-right" data-slot="song"></div></header>
      <div class="col center">
        <img class="owl-hero bob" src="${B(`linh-vat`)}" alt="Linh vật cú thông thái">
        ${rr(`xl`)}
        ${si(`intro-card`)}
        <div class="intro-actions">
          <img class="intro-kid left" src="${B(`hs-nam`)}" alt="">
          <div class="intro-btns">
            <button class="btn primary xl pulse" data-act="start">${U(`play`)} Bắt đầu</button>
            <button class="btn ghost-d" data-act="guide">${U(`info`)} Cách chơi</button>
          </div>
          <img class="intro-kid right" src="${B(`hs-nu`)}" alt="">
        </div>
        ${sn()?``:ci()}
        ${!i&&ur()?ui():``}
      </div>
    </section>`),t=ri(e);e.querySelector(`[data-slot="song"]`).innerHTML=t.html;let n=null;return J(e,{songToggle:()=>t.toggle(),guide(){k(),M(`guide`,{from:`intro`})},start(){k(),j(`go`),x()?M(`welcome`):p().students.length?M(`players`):M(`onboard`,{first:!0})}}),{el:e,music:ni(),musicOpts:ti(),mounted(){n=t.mount()},destroy(){n?.()}}},welcome:function({picked:e=!1}={}){let t=x();if(!t)return setTimeout(()=>M(`players`)),{el:V(`<section></section>`)};let n=co(t.id),r=ao(t.id),i=io(t.id),a=no(t.id),o=ai(t),s;s=e?`Đúng là em phải không? Kiểm tra lại tên nhé!`:n.plays?i?`Hôm nay em đã luyện <b>${i} lượt</b>. Thêm lượt nữa nào!`:r?`Em đang có chuỗi <b>${r} ngày</b> liên tiếp – luyện hôm nay để giữ chuỗi nhé!`:`Lần trước em luyện <b>${tr(n.last)}</b>. Mình cùng ôn lại nhé!`:`Hôm nay mình bắt đầu hành trình siêu sao nhé!`;let c=V(`
    <section class="s-welcome">
      ${K(`nen-trang-chu`)}
      <header class="topbar"><span class="icon-sp"></span><div class="tb-title"></div><div class="tb-right" data-slot="song"></div></header>
      <div class="col center">
        <div class="wl-left">
          ${rr(`sm`)}
          <img class="wl-kid bob" src="${un(t,e?``:`vui`)}" alt="">
        </div>
        <div class="wl-right">
          <p class="wl-hi">${function(){let e=new Date().getHours();return e<11?`Chào buổi sáng`:e<13?`Chào buổi trưa`:e<18?`Chào buổi chiều`:`Chào buổi tối`}()}!</p>
          <h2 class="wl-title">${e?`Xin chào`:`Chào mừng`} <span>${o}</span>${e?`!`:` quay lại!`}</h2>
          ${t.name&&t.name!==t.nick?`<p class="wl-full">${U(`user`)} ${z(t.name)}</p>`:``}
          <div class="wl-say">${oi(`sm`)}<p class="wl-line"><small>${z(P())}:</small> ${s}</p></div>
          ${n.plays?`
          <div class="wl-stats">
            <div><span>${U(`fire`)}</span><b>${r}</b><small>ngày liên tiếp</small></div>
            <div><span>${U(`trophy`)}</span><b>${a?.best?H(Q(a.best))+`s`:`—`}</b><small>${a?z(a.label):`kỉ lục`}</small></div>
            <div><span>${U(`target`)}</span><b>${n.plays}</b><small>lượt đã chơi</small></div>
          </div>`:``}
          <button class="btn primary xl block pulse" data-act="enter">${U(`play`)} ${e?`Đúng rồi, vào học!`:`Vào học thôi!`}</button>
          <button class="btn link wl-switch" data-act="switch">Không phải ${o}? <b>Chọn bạn khác</b></button>
          <button class="btn link wl-switch" data-act="guide">${U(`info`)} Xem cách chơi</button>
        </div>
      </div>
    </section>`),l=ri(c);c.querySelector(`[data-slot="song"]`).innerHTML=l.html;let u=null;return J(c,{songToggle:()=>l.toggle(),enter(){k(),j(`go`),M(`home`)},guide(){k(),M(`guide`,{from:`welcome`})},switch(){k(),M(`players`)}}),{el:c,music:ni(),musicOpts:ti(),onBack:()=>M(`players`),mounted(){u=l.mount()},destroy(){u?.()}}},guide:function({from:e}={}){let t=uc(),n=0,r=V(`
    <section class="s-guide">
      ${K(`nen-trang-chu`)}
      ${q({title:`Cách chơi`})}
      <div class="col">
        <div class="g-card">
          <div class="g-step"><span data-n></span>/${t.length}</div>
          <div class="g-art" data-art></div>
          <h2 class="g-title" data-title></h2>
          <p class="g-text" data-text></p>
        </div>
        <div class="g-dots">${t.map((e,t)=>`<button class="g-dot" data-act="dot" data-k="${t}" aria-label="Trang ${t+1}"></button>`).join(``)}</div>
        <div class="g-nav">
          <button class="btn ghost-d" data-act="prev">${U(`back`)} Quay lại</button>
          <button class="btn primary" data-act="next"></button>
        </div>
      </div>
    </section>`);function i(e=0){let i=t[n];L(`[data-n]`,r).textContent=n+1,L(`[data-title]`,r).textContent=i.title,L(`[data-text]`,r).innerHTML=i.text;let a=L(`[data-art]`,r);a.innerHTML=i.art,a.classList.remove(`in-l`,`in-r`),a.offsetWidth,e&&a.classList.add(e>0?`in-r`:`in-l`),R(`.g-dot`,r).forEach((e,t)=>e.classList.toggle(`on`,t===n)),L(`[data-act="prev"]`,r).disabled=n===0,L(`[data-act="next"]`,r).innerHTML=n===t.length-1?`${U(`play`)} Chơi thôi!`:`Tiếp ${U(`next`)}`}let a=()=>M(e||(x()?`home`:`intro`)),o=e=>{let r=n+e;if(!(r<0)){if(r>=t.length)return j(`go`),M(x()?`home`:`intro`);n=r,j(`pop`),i(e)}},s=null;r.addEventListener(`touchstart`,e=>{s=e.touches[0].clientX},{passive:!0}),r.addEventListener(`touchend`,e=>{if(s==null)return;let t=e.changedTouches[0].clientX-s;s=null,Math.abs(t)>50&&o(t<0?1:-1)});let c=e=>{e.key===`ArrowRight`?o(1):e.key===`ArrowLeft`&&o(-1)};return document.addEventListener(`keydown`,c),J(r,{prev:()=>o(-1),next:()=>o(1),dot:e=>{let t=+e.dataset.k;o(t-n)},onBack:a}),i(),{el:r,onBack:a,destroy:()=>document.removeEventListener(`keydown`,c)}},players:function(){let e=p().students,t=x()?.id,n=V(`
    <section class="s-players">
      ${K(`nen-trang-chu`,`dim`)}
      <header class="topbar">
        <button class="icon-btn" data-act="back" aria-label="Về màn hình bắt đầu" title="Về màn hình bắt đầu">${U(`back`)}</button>
        <div class="tb-title"></div>
        <div class="tb-right">${dr()}</div>
      </header>
      <div class="col">
        ${rr(`sm`)}
        <div class="panel">
          <h2 class="panel-title">Ai đang luyện tập nào?</h2>
          ${e.length>8?`<label class="search">${U(`search`)}<input type="search" placeholder="Tìm tên…" aria-label="Tìm tên"></label>`:``}
          <div class="pgrid scroll-area">
            ${e.map(e=>`
              <button class="pcard ${e.id===t?`last`:``}" data-act="pick" data-id="${e.id}" data-q="${z(us(e.nick+` `+e.name))}">
                ${ii(e)}
                <span class="pname">${ai(e)}</span>
                ${e.id===t?`<em>lần trước</em>`:``}
              </button>`).join(``)}
            <button class="pcard add" data-act="add">${U(`plus`)}<span class="pname">Thêm bạn</span></button>
          </div>
        </div>
        <button class="btn ghost sm teacher-link" data-act="teacher">${U(`lock`)} Khu vực ${i?`giáo viên`:`giáo viên / phụ huynh`}</button>
      </div>
    </section>`),r=L(`input`,n);return r?.addEventListener(`input`,()=>{let e=us(r.value.trim());R(`.pcard[data-q]`,n).forEach(t=>t.hidden=e&&!t.dataset.q.includes(e))}),J(n,{pick(e){ie(e.dataset.id),M(`welcome`,{picked:!0})},add:()=>M(`onboard`,{first:!1}),teacher:()=>is(),onBack:()=>M(`intro`)}),{el:n,music:`menu`,layout:`fill`,onBack:()=>M(`intro`)}},onboard:function({first:e=!1}={}){let t=`nam`,n=V(`
    <section class="s-onboard">
      ${K(`nen-choi`)}
      ${e?``:`<header class="topbar"><button class="icon-btn" data-act="back" aria-label="Quay lại">${U(`back`)}</button><div class="tb-title"></div><span class="icon-sp"></span></header>`}
      <div class="col center">
        <div class="glass card-onboard">
          ${rr(`md`)}
          <p class="muted">Nhập tên, chọn nhân vật và bắt đầu hành trình nhé!</p>
          <div class="char-pick">
            <button class="char on" data-act="char" data-v="nam"><img src="${B(`hs-nam`)}" alt=""><span>Học sinh nam</span><i class="tick">${U(`check`)}</i></button>
            <button class="char" data-act="char" data-v="nu"><img src="${B(`hs-nu`)}" alt=""><span>Học sinh nữ</span><i class="tick">${U(`check`)}</i></button>
          </div>
          <label class="field">
            <span>Tên của em</span>
            <input id="ob-name" maxlength="24" autocomplete="off" placeholder="Ví dụ: Bảo Ngọc" enterkeyhint="go">
          </label>
          <button class="btn primary lg block" data-act="go" disabled>Bắt đầu hành trình ${U(`next`)}</button>
          <p class="tiny">Không cần tài khoản • Tiến trình lưu trên thiết bị</p>
        </div>
      </div>
    </section>`),r=L(`#ob-name`,n),i=L(`[data-act="go"]`,n);return r.addEventListener(`input`,()=>i.disabled=!r.value.trim()),r.addEventListener(`keydown`,e=>{e.key===`Enter`&&r.value.trim()&&i.click()}),J(n,{char(e){t=e.dataset.v,R(`.char`,n).forEach(t=>t.classList.toggle(`on`,t===e))},go(){k();let e=r.value.trim().replace(/\s+/g,` `),n={id:c(),name:e,nick:e,char:t};p().students.push(n),ie(n.id),j(`go`),M(`home`)},onBack:()=>M(p().students.length?`players`:`intro`)}),{el:n,music:`menu`,onBack:()=>M(p().students.length?`players`:`intro`)}},home:function(){let e=x(),t=no(e.id),n=p().sets.filter(e=>e.enabled&&e.questions?.length),r=V(`
    <section class="s-home">
      ${K(`nen-trang-chu`)}
      <header class="topbar">
        <div class="brand"><img src="${B(`linh-vat`)}" alt=""><span>${z(N().className)}</span></div>
        <div class="tb-title"></div>
        <div class="tb-right">
          <button class="icon-btn help" data-act="guide" aria-label="Cách chơi" title="Cách chơi">?</button>
          <button class="icon-btn" data-act="players" aria-label="Đổi người chơi" title="Đổi người chơi">${U(`users`)}</button>
          ${dr()}
          <button class="icon-btn" data-act="settings" aria-label="Cài đặt">${U(`gear`)}</button>
        </div>
      </header>
      <div class="col">
        ${rr(`md`)}
        <div class="hello">Chào siêu sao <b>${ai(e)}</b>!</div>
        <div class="stage">
          <img class="hero bob" src="${un(e)}" alt="">
          <div class="badge left">
            <span class="b-ic">${U(`fire`)}</span>
            <span><small>Hôm nay</small><b>${io(e.id)} lượt</b><small>${ao(e.id)} ngày liên tiếp</small></span>
          </div>
          <div class="badge right gold">
            <small>Kỉ lục tốt nhất</small>
            <b>${t?.best?H(Q(t.best))+`s`:`—`}</b>
            ${t?`<small>${t.label}</small>`:`<small>Chưa có</small>`}
          </div>
        </div>
        <nav class="menu">
          <button class="mbtn green" data-act="practice">
            <span class="m-ic">${U(`target`)}</span><span><small>Luyện nhanh – nhớ lâu</small><b>Ôn tập</b></span>${U(`next`,`m-go`)}
          </button>
          <button class="mbtn orange" data-act="record">
            <span class="m-ic">${U(`bolt`)}</span><span><small>Đua thời gian – phá kỉ lục</small><b>Xác lập kỉ lục</b></span>${U(`next`,`m-go`)}
          </button>
          ${n.length?`
          <button class="mbtn pink" data-act="sets">
            <span class="m-ic">${U(`file`)}</span><span><small>${n.length} bộ đề ${F()} giao</small><b>${I()}</b></span>${U(`next`,`m-go`)}
          </button>`:``}
          <div class="mrow">
            <button class="mbtn blue sm" data-act="board"><span class="m-ic">${U(`trophy`)}</span><span><b>Xếp hạng lớp</b></span></button>
            <button class="mbtn purple sm" data-act="me"><span class="m-ic">${U(`chart`)}</span><span><b>Thành tích</b></span></button>
          </div>
        </nav>
        ${!i&&ur()?ui():``}
      </div>
    </section>`);return J(r,{guide:()=>M(`guide`,{from:`home`}),practice:()=>M(`setup`,{mode:`luyen`}),record:()=>M(`setup`,{mode:`kiluc`}),sets:()=>M(`sets`),board:()=>M(`leaderboard`),me:()=>M(`me`),settings:()=>M(`settings`),players:()=>M(i||p().students.length>1?`players`:`onboard`,{first:!1}),onBack:()=>i?M(`players`):null}),{el:r,music:`menu`,onBack:()=>i&&M(`players`)}},setup:function({mode:e=`luyen`}){let t=p().settings,n=X(),r=Z(),i=x(),a=e===`kiluc`,o=(a?t.lastRecord:t.lastPractice)||{},s={op:o.op||`nhan`,tables:(o.tables||r).filter(e=>r.includes(e)),table:r.includes(o.table)||o.table===`all`?o.table:`all`,n:n.practiceCounts.includes(o.n)?o.n:n.practiceCounts[n.practiceCounts.length-1]};s.tables.length||(s.tables=[...r]);let c=V(`
    <section class="s-setup">
      ${K(`nen-trang-chu`,`dim`)}
      ${q({title:a?`Xác lập kỉ lục`:`Ôn tập`})}
      <div class="col">
        <div class="hint ${a?`orange`:`green`}">
          <img src="${B(`linh-vat`)}" alt="">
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
          ${a?U(`bolt`)+` Bắt đầu thử thách`:`Bắt đầu luyện `+U(`next`)}
        </button>
      </div>
    </section>`),l=()=>s.op===`chia`?`:`:s.op===`tron`?`×:`:`×`;function u(){if(L(`[data-slot="op"]`,c).innerHTML=Y(`op`,ds,s.op),a){let e=e=>{let t=eo(i.id,ca(s.op,e));return t?`${H(Q(t))}s`:`Chưa có`};L(`[data-slot="tables"]`,c).innerHTML=`
        <div class="tgrid">${r.map(t=>`
          <button class="tchip rec ${s.table===t?`on`:``}" data-act="pick" data-t="${t}">
            <b><small>${l()}</small>${t}</b><em>${e(t)}</em>
          </button>`).join(``)}
          <button class="tchip rec wide ${s.table===`all`?`on`:``}" data-act="pick" data-t="all">
            <b>Tất cả ${r[0]}–${r[r.length-1]}</b><em>${e(`all`)}</em>
          </button>
        </div>`}else L(`[data-slot="tables"]`,c).innerHTML=`
        <div class="tgrid">${r.map(e=>`
          <button class="tchip ${s.tables.includes(e)?`on`:``}" data-act="toggle" data-t="${e}">
            <b><small>${l()}</small>${e}</b>${s.tables.includes(e)?`<i class="tick">${U(`check`)}</i>`:``}
          </button>`).join(``)}
        </div>`,L(`[data-slot="n"]`,c).innerHTML=Y(`n`,n.practiceCounts.map(e=>[String(e),`${e} câu`]),String(s.n)),L(`[data-act="all"]`,c).textContent=s.tables.length===r.length?`Bỏ chọn`:`Chọn tất cả`;L(`[data-act="start"]`,c).disabled=!a&&!s.tables.length,nn()}return u(),J(c,{op(e){s.op=e.dataset.v,u()},n(e){s.n=+e.dataset.v,u()},pick(e){s.table=e.dataset.t===`all`?`all`:+e.dataset.t,u()},toggle(e){let t=+e.dataset.t;s.tables=s.tables.includes(t)?s.tables.filter(e=>e!==t):[...s.tables,t].sort((e,t)=>e-t),u()},all(){s.tables=s.tables.length===r.length?[]:[...r],u()},start(){a?(t.lastRecord={op:s.op,table:s.table},h(),M(`quiz`,{mode:`kiluc`,key:ca(s.op,s.table)})):(t.lastPractice={op:s.op,tables:s.tables,n:s.n},h(),M(`quiz`,{mode:`luyen`,op:s.op,tables:s.tables,n:s.n}))}}),{el:c,music:`menu`}},quiz:function(e){let{mode:t}=e,n=X(),r=t===`kiluc`,i,a,o,s,l;t===`de`?(l=p().sets.find(t=>t.id===e.setId),i=sa(l),a=`de`,o=[],s=l.title):r?(a=e.key.split(`:`)[0],o=function(e){let t=e.split(`:`)[1];return t===`all`?Z():[+t]}(e.key),i=oa(a,o,n.recordCount),s=la(e.key)):(a=e.op,o=e.tables,i=oa(a,o,e.n),s=`Luyện tập`);let u=i.length,d=V(`
    <section class="s-quiz">
      ${K(`nen-choi`)}
      <header class="topbar quizbar">
        <button class="icon-btn" data-act="back" aria-label="Dừng">${U(`back`)}</button>
        <div class="qprog">
          <div class="qcount">Câu <b data-q>1</b>/${u}</div>
          <div class="bar"><i data-bar></i></div>
        </div>
        <div class="pill ${r?`timer`:`combo`}" data-pill>${r?U(`clock`)+`<span data-time>0,00s</span>`:U(`fire`)+`<span data-combo>x0</span>`}</div>
      </header>
      <div class="col quiz-col">
        <div class="qcard">
          <span class="qtag ${r?`gold`:``}">${U(r?`trophy`:`target`)} ${z(s)}</span>
          <div class="qtext" data-text></div>
          <div class="qfb" data-fb></div>
          <div class="penalty" data-pen></div>
        </div>
        <div class="answers" data-ans></div>
        <p class="kbd-hint">Mẹo: bấm phím 1 – ${n.choices} trên bàn phím để chọn nhanh</p>
      </div>
      ${r?`<div class="countdown" data-cd></div>`:``}
    </section>`),f=0,m=0,g=0,_=0,ee=0,te=0,ne=!1,v=!0,re=0,y=0,b=!1,ie=new Set,S={},C=L(`[data-text]`,d),w=L(`[data-ans]`,d),T=L(`[data-fb]`,d);function E(){let e=i[f];ne=!1,L(`[data-q]`,d).textContent=f+1,L(`[data-bar]`,d).style.width=f/u*100+`%`,C.innerHTML=e.op===`de`?z(e.text):z(e.text).replace(`?`,`<span class="qm">?</span>`),C.classList.toggle(`long`,!!e.long),C.classList.remove(`pop`),C.offsetWidth,C.classList.add(`pop`),T.className=`qfb`,T.textContent=``,w.className=`answers c${e.options.length}${e.long||e.options.some(e=>String(e).length>6)?` wide`:``}`,w.innerHTML=e.options.map((e,t)=>`<button class="ans" data-act="ans" data-silent="1" data-k="${t}"><span>${z(e)}</span><i>${t+1}</i></button>`).join(``),v=!1,(f===0||e.long)&&nn()}function D(e,t){T.className=`qfb show `+t,T.innerHTML=e}function O(e){if(v||b)return;let t=i[f],a=R(`.ans`,w)[e];if(!a||a.disabled)return;let o=t.op===`de`?`de`:`${t.op}:${t.t}`;if(String(t.options[e])===String(t.ans))v=!0,a.classList.add(`ok`),S[o]??=[0,0],S[o][1]++,ne?j(`correct`):(m++,S[o][0]++,_++,ee=Math.max(ee,_),_>=2&&D(`${U(`fire`)} x${_} · ${tc(_)}`,`good`),ec.some(([e])=>e===_)?j(`combo`,_):j(`correct`)),r||(L(`[data-combo]`,d).textContent=`x`+_),setTimeout(ae,ne?500:380);else if(g++,_=0,r||(L(`[data-combo]`,d).textContent=`x0`),ie.add(t.full),ne=!0,a.classList.add(`bad`),a.disabled=!0,j(`wrong`),r){te+=n.penaltySec*1e3,j(`penalty`);let e=L(`[data-pen]`,d);e.textContent=`+${n.penaltySec} giây`,e.classList.remove(`show`),e.offsetWidth,e.classList.add(`show`),D(`Chưa đúng – chọn lại nhé!`,`bad`)}else v=!0,S[o]??=[0,0],S[o][1]++,R(`.ans`,w).forEach((e,n)=>String(t.options[n])===String(t.ans)&&e.classList.add(`reveal`)),D(`Đáp án đúng: <b>${z(t.full)}</b>`,`bad`),setTimeout(ae,1500)}function ae(){if(!b){if(++f>=u)return oe();E()}}function oe(){b=!0,cancelAnimationFrame(y);let n=Math.round(performance.now()-re);L(`[data-bar]`,d).style.width=`100%`;let i={id:c(),sid:x().id,mode:t,op:a,tables:o,key:r?e.key:t===`de`?`de:`+l.id:null,setTitle:l?.title,total:u,correct:r?u:m,firstTry:m,wrong:g,timeMs:n,penaltyMs:te,maxCombo:ee,at:Date.now(),miss:[...ie],per:S};p().results.push(i),h(),setTimeout(()=>M(`result`,{id:i.id,replay:e},{replace:!0}),450)}function se(){let e=performance.now()-re+te;L(`[data-time]`,d).textContent=H(e)+`s`,y=requestAnimationFrame(se)}function k(){re=performance.now(),E(),r&&se()}async function ce(){if(b)return;let e=v;v=!0,await G(`Dừng lượt chơi?`,`Kết quả lượt này sẽ không được lưu.`,`Dừng lại`,`danger`)?(b=!0,cancelAnimationFrame(y),M(t===`de`?`sets`:`setup`,{mode:t})):v=e}let le=e=>{let t=parseInt(e.key,10);t>=1&&t<=9&&O(t-1)};return document.addEventListener(`keydown`,le),J(d,{ans:e=>O(+e.dataset.k),back:ce}),{el:d,music:`quiz`,mounted:function(){if(!u)C.textContent=`Chưa có câu hỏi`;else if(r){let e=L(`[data-cd]`,d),t=3,n=()=>{b||(t>0?(e.innerHTML=`<b>${t}</b>`,j(`tick`),t--,setTimeout(n,700)):(e.innerHTML=`<b class="go">Bắt đầu!</b>`,j(`go`),setTimeout(()=>{e.remove(),k()},500)))};n()}else k()},onBack:ce,destroy(){b=!0,cancelAnimationFrame(y),document.removeEventListener(`keydown`,le)}}},result:function({id:e,replay:t}){let n=p().results.find(t=>t.id===e),r=x();if(!n||!r)return setTimeout(()=>M(`home`)),{el:V(`<section></section>`)};let i=n.mode===`kiluc`,a=n.firstTry/n.total,o,s,c=!1,l=n.miss?.length?`<div class="panel light miss">
        <h4>${U(`star`)} Những câu cần nhớ</h4>
        <div class="chips">${n.miss.map(e=>`<span class="chip">${z(e)}</span>`).join(``)}</div>
      </div>`:``;if(i){let e=eo(r.id,n.key,n.id),t=Q(n),i=!e||t<Q(e);c=i;let a=uo(n.key),u=function(e,t){let n=e.findIndex(e=>e.s.id===t);return n<0?null:n+1}(a,r.id),d=eo(r.id,n.key);o=`
      <div class="res-head">
        <img class="res-kid ${i?`jump`:``}" src="${un(r,i?`vui`:`coglen`)}" alt="">
        <div>
          <span class="kicker">${z(la(n.key))}</span>
          ${i?`<div class="newrec">${U(`trophy`)} Kỉ lục mới!</div>`:`<div class="kicker2">Hoàn thành!</div>`}
          <div class="bigtime">${H(t)}<small>giây</small></div>
          <p class="res-sub">${i?e?`Nhanh hơn kỉ lục cũ <b>${H(Q(e)-t)} giây</b>!`:`Kỉ lục đầu tiên của em!`:`Kỉ lục của em: <b>${H(Q(d))}s</b> – chỉ còn <b>${H(t-Q(d))} giây</b> nữa thôi!`}</p>
          ${a.length>1&&u?`<p class="rank-line">${U(`medal`)} Hạng <b>${u}</b> / ${a.length} trong lớp</p>`:``}
        </div>
      </div>
      <div class="stats4">
        <div><b>${n.firstTry}/${n.total}</b><small>Đúng ngay</small></div>
        <div><b>${n.wrong}</b><small>Lần chọn sai</small></div>
        <div><b>+${H(n.penaltyMs)}s</b><small>Thời gian phạt</small></div>
        <div><b>${H(n.timeMs)}s</b><small>Làm bài</small></div>
      </div>
      ${l}
      <div class="actions">
        <button class="btn primary lg block" data-act="cert">${U(`download`)} Tải thẻ thành tích</button>
        <button class="btn orange lg block" data-act="again">${U(`bolt`)} Thử lại</button>
        <button class="btn ghost block" data-act="home">${U(`home`)} Về trang chủ</button>
      </div>`,s=i?`win`:`menu`,setTimeout(()=>j(i?`record`:`finish`),200)}else{let e=a===1?`Xuất sắc!`:a>=.8?`Giỏi lắm!`:a>=.5?`Khá lắm!`:`Cố lên nào!`,t=a===1?`Em trả lời đúng tất cả các câu. Thử xác lập kỉ lục nhé!`:a>=.8?`Sắp thành siêu sao rồi! Ôn lại vài câu bên dưới nhé.`:a>=.5?`Em đang tiến bộ. Luyện thêm một lượt nữa nào!`:`Không sao cả! Mình học chậm mà chắc, luyện lại nhé.`;c=a>=.8,o=`
      <div class="res-center">
        <img class="res-kid big ${c?`jump`:``}" src="${un(r,c?`vui`:`coglen`)}" alt="">
        <span class="kicker">${n.mode===`de`?z(n.setTitle||I()):`Hoàn thành!`}</span>
        <h2 class="res-title">${e}</h2>
        <p class="res-sub">${t}</p>
      </div>
      <div class="panel light res-card">
        <div class="ring" style="--p:${Math.round(a*100)}"><b>${Math.round(a*100)}%</b><small>chính xác</small></div>
        <div class="stats4">
          <div><b>${n.firstTry}</b><small>Câu đúng</small></div>
          <div><b>${n.total-n.firstTry}</b><small>Câu sai</small></div>
          <div><b>x${n.maxCombo}</b><small>Combo</small></div>
          <div><b>${H(n.timeMs/n.total).replace(/,(\d)\d$/,`,$1`)}s</b><small>TB mỗi câu</small></div>
        </div>
      </div>
      ${l}
      <div class="actions">
        <button class="btn primary lg block" data-act="again">${U(`refresh`)} Luyện lại</button>
        ${n.mode===`luyen`?`<button class="btn orange lg block" data-act="tryrec">${U(`trophy`)} Thử xác lập kỉ lục</button>`:``}
        <button class="btn ghost block" data-act="home">${U(`home`)} Về trang chủ</button>
      </div>`,s=c?`win`:`menu`,setTimeout(()=>j(`finish`),200)}let u=V(`
    <section class="s-result">
      ${K(`nen-ket-qua`)}
      <div class="col">${o}</div>
    </section>`);return J(u,{again:()=>M(`quiz`,t||(i?{mode:`kiluc`,key:n.key}:{mode:`luyen`,op:n.op,tables:n.tables,n:n.total})),tryrec:()=>M(`setup`,{mode:`kiluc`}),home:()=>M(`home`),async cert(e){e.disabled=!0;try{let e=await oc(n,r),t=e.toDataURL(`image/png`),i=`the-thanh-tich-${cr(r.nick||r.name)}-${cr(la(n.key))}.png`,a=()=>e.toBlob(e=>{sr(e,i),W(`Đã lưu thẻ thành tích!`,`good`)},`image/png`);await ar({title:`Thẻ thành tích của em`,wide:!0,html:`<img class="cert-preview" src="${t}" alt="Thẻ thành tích"><p class="tiny center">Trên điện thoại: nhấn giữ vào ảnh để lưu.</p>`,actions:[{label:`Đóng`,value:null},{label:`${U(`download`)} Lưu ảnh`,cls:`primary`,value:()=>a()}]})}catch{W(`Không tạo được thẻ, thử lại nhé!`,`bad`)}finally{e.disabled=!1}}}),{el:u,music:s,musicOpts:s===`win`?{restart:!0}:{},mounted(){c&&lr(u)},onBack:()=>M(`home`)}},leaderboard:function(){let e=x(),t=Z(),n={tab:`fast`,op:`nhan`,table:`all`},r=V(`
    <section class="s-board">
      ${K(`nen-choi`)}
      ${q({title:`Bảng xếp hạng lớp`})}
      <div class="col">
        <div data-slot="tabs"></div>
        <div data-slot="filters"></div>
        <div data-slot="list" class="scroll-area"></div>
      </div>
    </section>`);function i(t,n,r,i=``){return`<li class="lrow ${t.s.id===e?.id?`me`:``}">
      <span class="lrank">${n+1}</span>${ii(t.s,`sm`)}
      <span class="lname">${ai(t.s)}${i?`<small>${i}</small>`:``}</span>
      <span class="lval">${r}</span></li>`}function a(t,n){return`<div class="podium">${[t[1],t[0],t[2]].map((t,r)=>t?`
      <div class="pod p${[2,1,3][r]} ${t.s.id===e?.id?`me`:``}">
        ${ii(t.s,`lg`)}
        <span class="pname">${ai(t.s)}</span>
        <span class="pval">${n(t)}</span>
        <div class="step">${[2,1,3][r]}</div>
      </div>`:`<div class="pod empty"></div>`).join(``)}</div>`}function o(){L(`[data-slot="tabs"]`,r).innerHTML=Y(`tab`,[[`fast`,`Nhanh nhất`],[`dil`,`Chăm chỉ`],[`acc`,`Chính xác`]],n.tab);let e,o,s,c;n.tab===`fast`?(L(`[data-slot="filters"]`,r).innerHTML=`
        ${Y(`op`,[[`nhan`,`× Nhân`],[`chia`,`: Chia`],[`tron`,`×: Cả hai`]],n.op)}
        <div class="tscroll">${[...t,`all`].map(e=>`<button class="tpill ${n.table===e?`on`:``}" data-act="t" data-t="${e}">${e===`all`?`Tất cả`:`Bảng `+e}</button>`).join(``)}</div>`,e=uo(ca(n.op,n.table)),o=e=>H(e.value)+`s`,s=()=>``,c=`Thời gian tốt nhất của mỗi bạn (đã cộng giây phạt).`):n.tab===`dil`?(L(`[data-slot="filters"]`,r).innerHTML=``,e=es(),o=e=>`${e.value} câu`,s=e=>`${e.plays} lượt`,c=`Số câu đã luyện trong tuần này (từ Thứ Hai).`):(L(`[data-slot="filters"]`,r).innerHTML=``,e=ts(),o=e=>dn(e.value),s=e=>`${e.qs} câu`,c=`30 ngày gần đây – cần làm ít nhất 40 câu.`),L(`[data-slot="list"]`,r).innerHTML=e.length?`<div class="board-grid"><div><p class="note-sm">${c}</p>${a(e,o)}</div>
         <ol class="lboard">${e.slice(3).map((e,t)=>i(e,t+3,o(e),s(e))).join(``)}</ol></div>`:li(`Chưa có ai trong bảng này.<br>Hãy là người đầu tiên nhé!`)}return o(),J(r,{tab(e){n.tab=e.dataset.v,o()},op(e){n.op=e.dataset.v,o()},t(e){n.table=e.dataset.t===`all`?`all`:+e.dataset.t,o()}}),{el:r,music:`menu`,layout:`fill`,onBack:()=>M(`home`)}},me:function(){let e=x(),t=co(e.id),n=lo(e.id),r=da(e.id).slice(-8).reverse(),i=e=>e.mode===`kiluc`?la(e.key):e.mode===`de`?e.setTitle||I():`Ôn tập`,a=V(`
    <section class="s-me">
      ${K(`nen-trang-chu`,`dim`)}
      ${q({title:`Thành tích của em`})}
      <div class="col">
        <div class="me-head">${ii(e,`lg`)}<div><b>${ai(e)}</b><small>${z(e.name===e.nick?``:e.name)}</small></div></div>
        <div class="stats4 glass">
          <div><b>${t.plays}</b><small>Lượt chơi</small></div>
          <div><b>${t.qs}</b><small>Câu đã làm</small></div>
          <div><b>${dn(t.acc)}</b><small>Chính xác</small></div>
          <div><b>${ao(e.id)}</b><small>Ngày liên tiếp</small></div>
        </div>
        <div class="me-grid scroll-area">
        <div class="panel light"><h4>${U(`target`)} Độ thành thạo từng bảng (%)</h4>${ns(e.id)}</div>
        <div class="panel light"><h4>${U(`trophy`)} Kỉ lục của em</h4>${rs(e.id)}</div>
        ${n.length?`<div class="panel light"><h4>${U(`star`)} Câu em hay nhầm</h4>
          <div class="chips">${n.map(([e,t])=>`<span class="chip">${z(e)} <em>×${t}</em></span>`).join(``)}</div></div>`:``}
        <div class="panel light"><h4>${U(`clock`)} Gần đây</h4>
          ${r.length?`<ul class="reclist">${r.map(e=>`<li><span>${z(i(e))}<small>${tr(e.at)}</small></span>
            <b>${e.mode===`kiluc`?H(Q(e))+`s`:`${e.firstTry}/${e.total}`}</b></li>`).join(``)}</ul>`:`<p class="muted">Chưa có lượt chơi nào.</p>`}
        </div>
        </div>
      </div>
    </section>`);return J(a),{el:a,music:`menu`,layout:`fill`,onBack:()=>M(`home`)}},sets:function(){let e=x(),t=p().sets.filter(e=>e.enabled&&e.questions?.length),n=t=>{let n=p().results.filter(n=>n.sid===e.id&&n.key===`de:`+t);return n.length?Math.max(...n.map(e=>e.firstTry/e.total)):null},r=V(`
    <section class="s-sets">
      ${K(`nen-trang-chu`,`dim`)}
      ${q({title:I()})}
      <div class="col">
        <div class="hint pink">${oi(`md`)}<div><b>${z(P())} giao bài!</b><p>Chọn một bộ đề để làm nhé.</p></div></div>
        ${t.length?`<div class="setlist">${t.map(e=>{let t=n(e.id);return`<button class="setcard" data-act="open" data-id="${e.id}">
            <span class="m-ic">${U(`file`)}</span>
            <span class="st"><b>${z(e.title)}</b><small>${e.questions.length} câu${t==null?``:` • Tốt nhất: ${Math.round(t*100)}%`}</small></span>
            ${t===1?`<span class="done">${U(`check`)}</span>`:U(`next`,`m-go`)}
          </button>`}).join(``)}</div>`:li(`${F()[0].toUpperCase()+F().slice(1)} chưa giao bộ đề nào.`)}
      </div>
    </section>`);return J(r,{open:e=>M(`quiz`,{mode:`de`,setId:e.dataset.id})}),{el:r,music:`menu`,onBack:()=>M(`home`)}},settings:function(){let e=p().settings,t=V(`
    <section class="s-settings">
      ${K(`nen-trang-chu`,`dim`)}
      ${q({title:`Cài đặt`})}
      <div class="col">
        <div class="panel light list">
          <button class="lrow2" data-act="music">${U(`music`)}<span>Nhạc nền</span>${sc(e.music)}</button>
          <button class="lrow2" data-act="sfx">${U(`bolt`)}<span>Hiệu ứng âm thanh</span>${sc(e.sfx)}</button>
          ${N().showSong?`<button class="lrow2" data-act="song">${U(`song`)}<span>Bài hát của lớp</span>${U(`next`)}</button>`:``}
          ${document.fullscreenEnabled?`<button class="lrow2" data-act="full">${U(`expand`)}<span>Toàn màn hình <small>(hoặc phím F11)</small></span>${U(`next`)}</button>`:``}
        </div>
        <div class="panel light list">
          <button class="lrow2" data-act="toStart">${U(`home`)}<span>Về màn hình bắt đầu <small>(màn có nút “Bắt đầu”)</small></span>${U(`next`)}</button>
          <button class="lrow2" data-act="players">${U(`users`)}<span>${i?`Đổi bạn chơi`:`Đổi / thêm người chơi`}</span>${U(`next`)}</button>
          ${i?``:`
          <button class="lrow2" data-act="backup">${U(`download`)}<span>Sao lưu tiến trình <small>(lưu file về máy)</small></span>${U(`next`)}</button>
          <label class="lrow2">${U(`upload`)}<span>Khôi phục tiến trình <small>(chọn file đã sao lưu)</small></span>${U(`next`)}<input type="file" accept=".json,application/json" hidden data-restore></label>`}
          <button class="lrow2" data-act="admin">${U(`lock`)}<span>Quản trị <small>(dành cho ${F()} chủ nhiệm)</small></span>${U(`next`)}</button>
        </div>
        <p class="about">Siêu Sao Cửu Chương • phiên bản 1.0.0<br>Ứng dụng do <b>Cô Nguyễn Thị Anh Thi</b> thực hiện<br>Trường Tiểu học An Bình Tây</p>
      </div>
    </section>`);return L(`[data-restore]`,t)?.addEventListener(`change`,async e=>{let t=e.target.files[0];if(t){try{let e=JSON.parse(await t.text());if(!Array.isArray(e.students))throw Error(`bad`);await G(`Khôi phục tiến trình?`,`Dữ liệu hiện tại trên máy này sẽ được thay bằng dữ liệu trong file.`,`Khôi phục`)&&(ee(e),W(`Đã khôi phục!`,`good`),M(x()?`home`:`players`))}catch{W(`File không hợp lệ`,`bad`)}e.target.value=``}}),J(t,{music(t){it(!e.music),t.querySelector(`.switch`).classList.toggle(`on`,e.music)},sfx(t){(function(e){oe().sfx=e,h(),ot()})(!e.sfx),t.querySelector(`.switch`).classList.toggle(`on`,e.sfx)},song:()=>M(`song`),toStart:()=>M(`intro`),full:()=>(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),players:()=>M(i||p().students.length>1?`players`:`onboard`,{first:!1}),backup(){let e=new Date;sr(new Blob([re()],{type:`application/json`}),`sieu-sao-sao-luu-${e.getFullYear()}-${e.getMonth()+1}-${e.getDate()}.json`)},admin:()=>is()}),{el:t,music:`menu`,onBack:()=>M(`home`)}},song:function(){let e=V(`
    <section class="s-song">
      ${K(`nen-trang-chu`)}
      ${q({title:`Bài hát của lớp`})}
      <div class="col center">
        <img class="owl-hero sm bob" src="${B(`linh-vat`)}" alt="">
        <h2 class="song-title">Siêu Sao Cửu Chương</h2>
        <button class="btn primary xl round" data-act="toggle" aria-label="Phát / dừng">${U(`pause`)}</button>
        <div class="panel light lyrics scroll-area">
          ${cc.map(([e,t])=>`<h5>${e}</h5>${t.map(e=>`<p>${e}</p>`).join(``)}`).join(``)}
        </div>
      </div>
    </section>`),t=e.querySelector(`[data-act="toggle"]`),n=()=>{t.innerHTML=U(rt()===`song`?`pause`:`play`)},r=at(n);return J(e,{toggle(){rt()===`song`?nt():tt(`song`,{loop:!1,restart:!0}),n()}}),{el:e,music:`song`,layout:`fill`,musicOpts:{loop:!1,restart:!0},onBack:()=>M(`settings`),destroy:r}},teacher:function({tab:e=`lop`}={}){let t=p(),n={tab:e,range:`week`,editing:null},r=V(`
    <section class="s-teacher">
      ${K(`nen-choi`,`dim`)}
      ${q({title:`Quản trị`})}
      <div class="col wide">
        <div class="tscroll tabs" data-slot="tabs"></div>
        <div data-slot="body" class="scroll-area"></div>
      </div>
    </section>`),l=L(`[data-slot="body"]`,r);function d(){L(`.tb-title`,r).textContent=`Quản trị – ${P()}`,L(`[data-slot="tabs"]`,r).innerHTML=as().map(([e,t])=>`<button class="tpill ${n.tab===e?`on`:``}" data-act="tab" data-v="${e}">${t}</button>`).join(``),l.innerHTML={lop:f,hs:_,ch:b,de:C,kq:D,dl:O}[n.tab]()}function f(){let e=N(),t=(t,n,r)=>`<label class="field dark"><span>${n}</span><input class="in" data-p="${t}" value="${z(e[t])}" placeholder="${z(r)}"></label>`;return`
      <div class="panel light form">
        <h4>${U(`info`)} Thông tin lớp</h4>
        <p class="tiny">Dùng cho lớp khác: đổi các thông tin dưới đây, rồi vào mục <b>Học sinh</b> để dán danh sách lớp mới. Thông tin hiện ở màn hình mở đầu, trang chủ, thẻ thành tích và file kết quả.</p>
        <div class="grid2">
          ${t(`className`,`Tên lớp`,`Ví dụ: Lớp 3/3`)}
          ${t(`schoolYear`,`Năm học`,`Ví dụ: 2026-2027`)}
        </div>
        <div class="frow"><label>Ảnh ${F()} (hiện ở màn mở đầu, lời chào, đề của ${F()}, thẻ thành tích)</label>
          <div class="photo-row">
            ${oi(`xl`)}
            <div class="btnrow">
              <label class="btn sm primary">${U(`upload`)} Chọn ảnh khác<input type="file" accept="image/*" hidden data-photo></label>
              ${e.photo?`<button class="btn sm ghost-d" data-act="photoDefault">${U(`refresh`)} Dùng ảnh mặc định</button>`:``}
              ${e.photo===`none`?``:`<button class="btn sm ghost-d" data-act="photoHide">${U(`x`)} Không dùng ảnh</button>`}
            </div>
          </div>
          <p class="tiny">${e.photo===`none`?`Đang ẩn ảnh – app dùng hình chú cú.`:e.photo?`Đang dùng ảnh tự chọn.`:on()?`Đang dùng ảnh mặc định.`:`Chưa có ảnh – app dùng hình chú cú.`} Ảnh được tự cắt khung chân dung dọc (ưu tiên phần khuôn mặt) và thu nhỏ.</p>
        </div>
        <div class="frow"><label>Xưng hô giáo viên</label>${Y(`pTitle`,[[`Cô`,`Cô`],[`Thầy`,`Thầy`]],e.teacherTitle)}</div>
        <div class="grid2">
          ${t(`teacherName`,`Tên giáo viên (tên gọi)`,`Ví dụ: Anh Thi`)}
          ${t(`school`,`Tên trường`,`Ví dụ: Trường Tiểu học An Bình Tây`)}
        </div>
        <div class="frow"><label>Bài hát của lớp</label>
          <button class="lrow2 bare" data-act="pSong"><span>${e.showSong?`Đang hiện trong Cài đặt`:`Đang ẩn`} <small>(bài hát có tên cô Anh Thi và trường An Bình Tây – lớp khác nên ẩn)</small></span><span class="switch ${e.showSong?`on`:``}"><i></i></span></button>
        </div>
        <p class="tiny">Xem trước: <b>${z(e.className)} – ${z(P())} • ${z(e.school)} • Năm học ${z(e.schoolYear)}</b></p>
        <button class="btn sm ghost-d" data-act="pReset">${U(`refresh`)} Về thông tin mặc định</button>
      </div>`}let m=e=>{t.profile={...N(),...e},h(),ln()};r.addEventListener(`input`,e=>{let t=e.target.dataset.p;t&&m({[t]:e.target.value})});async function g(e){let t=URL.createObjectURL(e);try{let e=await new Promise((e,n)=>{let r=new Image;r.onload=()=>e(r),r.onerror=n,r.src=t}),n=e.width,r=e.height,i=0,a=0;n/r>.75?(n=r*3/4,i=(e.width-n)/2):(r=n*4/3,a=(e.height-r)*.15);let o=document.createElement(`canvas`);return o.width=480,o.height=640,o.getContext(`2d`).drawImage(e,i,a,n,r,0,0,480,640),o.toDataURL(`image/jpeg`,.85)}finally{URL.revokeObjectURL(t)}}r.addEventListener(`change`,async e=>{if(!e.target.matches(`[data-photo]`))return;let t=e.target.files[0];if(e.target.value=``,t)try{m({photo:await g(t)}),d(),W(`Đã đổi ảnh`,`good`)}catch{W(`Không đọc được ảnh này`,`bad`)}});function _(){return`
      <div class="panel light">
        <div class="row-between"><h4>${U(`users`)} Danh sách lớp (${t.students.length} học sinh)</h4></div>
        <p class="tiny">Sửa trực tiếp vào ô – tự động lưu. <b>Tên gọi</b> là tên hiện trong trò chơi. Bấm vào hình để đổi nhân vật nam/nữ.</p>
        <div class="btnrow">
          <button class="btn sm primary" data-act="addS">${U(`plus`)} Thêm học sinh</button>
          <button class="btn sm ghost-d" data-act="pasteS">${U(`file`)} Dán danh sách từ Excel</button>
          ${i&&o?.students?.length?`<button class="btn sm ghost-d" data-act="reloadS">${U(`refresh`)} Nạp lại danh sách gốc</button>`:``}
        </div>
        <ol class="slist">${t.students.map((e,n)=>`
          <li data-id="${e.id}">
            <span class="sno">${n+1}</span>
            <button class="ava-btn" data-act="charS" title="Đổi nhân vật">${ii(e,`sm`)}</button>
            <input class="in" data-f="name" value="${z(e.name)}" placeholder="Họ và tên" aria-label="Họ và tên">
            <input class="in short" data-f="nick" value="${z(e.nick)}" placeholder="Tên gọi" aria-label="Tên gọi">
            <span class="ord">
              <button class="icon-btn xs" data-act="upS" title="Lên" ${n===0?`disabled`:``}>▲</button>
              <button class="icon-btn xs" data-act="downS" title="Xuống" ${n===t.students.length-1?`disabled`:``}>▼</button>
            </span>
            <button class="icon-btn xs danger" data-act="delS" title="Xoá">${U(`trash`)}</button>
          </li>`).join(``)}
        </ol>
      </div>`}r.addEventListener(`input`,e=>{let r=e.target,i=r.closest(`.slist li`);if(i&&r.dataset.f){let e=t.students.find(e=>e.id===i.dataset.id);if(!e)return;e[r.dataset.f]=r.value.replace(/\s+/g,` `).trimStart(),r.dataset.f===`name`&&!e.nick&&(e.nick=e.name.split(` `).pop()),h();return}let a=t.sets.find(e=>e.id===n.editing);if(!a)return;if(r.dataset.f===`title`){a.title=r.value,v();return}let o=r.closest(`[data-qid]`);if(o){let e=a.questions.find(e=>e.id===o.dataset.qid),t=r.dataset.f;t===`text`||t===`ans`?e[t]=r.value:t?.startsWith(`w`)&&(e.wrongs=e.wrongs||[],e.wrongs[+t.slice(1)]=r.value),v()}});let y=e=>t.students.find(t=>t.id===e.closest(`li`).dataset.id);function b(){let e=X(),t=(e,t)=>`<option value="${e}" ${e===t?`selected`:``}>${e}</option>`,n=oa(`tron`,Z(),6);return`
      <div class="panel light form">
        <h4>${U(`target`)} Câu hỏi bảng nhân – bảng chia</h4>
        <div class="frow"><label>Các bảng học sinh được luyện</label>
          <div class="tgrid small">${ea.map(t=>`<button class="tchip ${e.tables.includes(t)?`on`:``}" data-act="qTable" data-t="${t}"><b>${t}</b></button>`).join(``)}</div>
        </div>
        <div class="frow inline"><label>Thừa số (số nhân với) từ</label>
          <select class="in sel" data-q="kMin">${ea.map(n=>t(n,e.kMin)).join(``)}</select>
          <span>đến</span>
          <select class="in sel" data-q="kMax">${ea.map(n=>t(n,e.kMax)).join(``)}</select>
        </div>
        <div class="frow"><label>Thêm dạng “tìm số còn thiếu” (ví dụ 3 × ? = 24)</label>
          <button class="lrow2 bare" data-act="qMissing"><span>${e.missing?`Đang bật`:`Đang tắt`}</span><span class="switch ${e.missing?`on`:``}"><i></i></span></button>
        </div>
        <div class="frow"><label>Số đáp án cho mỗi câu</label>${Y(`qChoices`,[[`3`,`3 đáp án`],[`4`,`4 đáp án`]],String(e.choices))}</div>
        <div class="frow"><label>Số câu một lượt “Xác lập kỉ lục”</label>${Y(`qRec`,[10,15,20,30].map(e=>[String(e),e+` câu`]),String(e.recordCount))}
          <p class="tiny">Nên giữ cố định cả năm để các kỉ lục so sánh công bằng.</p></div>
        <div class="frow"><label>Giây phạt khi chọn sai (kỉ lục)</label>${Y(`qPen`,[0,2,3,5].map(e=>[String(e),e+` giây`]),String(e.penaltySec))}</div>
        <div class="frow"><label>Lựa chọn số câu khi “Ôn tập”</label>
          <div class="tgrid small">${[5,10,15,20,30].map(t=>`<button class="tchip ${e.practiceCounts.includes(t)?`on`:``}" data-act="qPractice" data-v="${t}"><b>${t}</b></button>`).join(``)}</div>
        </div>
        <div class="frow"><label>Ví dụ câu hỏi với cài đặt hiện tại</label>
          <div class="chips">${n.map(e=>`<span class="chip">${z(e.text)} <em>→ ${e.ans}</em></span>`).join(``)}</div>
        </div>
        <button class="btn sm ghost-d" data-act="qReset">${U(`refresh`)} Khôi phục mặc định (bảng 2–9, thừa số 1–10)</button>
      </div>`}function S(e){t.quiz={...X(),...e},v(),d()}r.addEventListener(`change`,e=>{let t=e.target.dataset.q;if(!t)return;let{kMin:n,kMax:r}=X();t===`kMin`&&(n=+e.target.value),t===`kMax`&&(r=+e.target.value),n>r&&([n,r]=[r,n]),S({kMin:n,kMax:r})});function C(){let e=t.sets.find(e=>e.id===n.editing);return e?w(e):`
      <div class="panel light">
        <h4>${U(`file`)} Bộ đề của cô</h4>
        <p class="tiny">${F()[0].toUpperCase()+F().slice(1)} tự soạn câu hỏi và đáp án (toán có lời văn, tiếng Việt, tự nhiên – xã hội…). Học sinh làm ở mục <b>“${I()}”</b> trên trang chủ. Chỉ bộ đề đang <b>Giao</b> mới hiện cho học sinh.</p>
        <button class="btn sm primary" data-act="newSet">${U(`plus`)} Tạo bộ đề mới</button>
        ${t.sets.length?`<ul class="setadmin">${t.sets.map(e=>`
          <li data-id="${e.id}">
            <div class="st"><b>${z(e.title||`(chưa đặt tên)`)}</b><small>${e.questions.length} câu</small></div>
            <button class="lrow2 bare mini" data-act="toggleSet"><span>${e.enabled?`Đang giao`:`Chưa giao`}</span><span class="switch ${e.enabled?`on`:``}"><i></i></span></button>
            <button class="btn sm ghost-d" data-act="editSet">Sửa</button>
            <button class="icon-btn xs danger" data-act="delSet" title="Xoá">${U(`trash`)}</button>
          </li>`).join(``)}</ul>`:`<p class="muted">Chưa có bộ đề nào.</p>`}
      </div>`}function w(e){let t=X();return`
      <div class="panel light form">
        <div class="row-between"><h4>${U(`file`)} Soạn bộ đề</h4><button class="btn sm primary" data-act="doneSet">${U(`check`)} Xong</button></div>
        <label class="field dark"><span>Tên bộ đề</span><input class="in" data-f="title" value="${z(e.title)}" placeholder="Ví dụ: Toán có lời văn – Tuần 15"></label>
        <p class="tiny">Mỗi câu cần <b>câu hỏi</b> và <b>đáp án đúng</b>. Đáp án sai có thể để trống nếu đáp án đúng là số – app sẽ tự tạo số gần đúng. Mỗi câu hiện ${t.choices} đáp án.</p>
        <ol class="qedit">${e.questions.map((e,t)=>`
          <li data-qid="${e.id}">
            <div class="row-between"><b>Câu ${t+1}</b><button class="icon-btn xs danger" data-act="delQ" title="Xoá câu">${U(`trash`)}</button></div>
            <textarea class="in area" rows="2" data-f="text" placeholder="Câu hỏi">${z(e.text)}</textarea>
            <div class="qopts">
              <input class="in ok" data-f="ans" value="${z(e.ans)}" placeholder="Đáp án đúng">
              ${[0,1,2].map(t=>`<input class="in" data-f="w${t}" value="${z(e.wrongs?.[t]||``)}" placeholder="Đáp án sai ${t+1}">`).join(``)}
            </div>
          </li>`).join(``)}
        </ol>
        <div class="btnrow">
          <button class="btn sm primary" data-act="addQ">${U(`plus`)} Thêm câu hỏi</button>
          <button class="btn sm ghost-d" data-act="pasteQ">${U(`file`)} Dán nhiều câu từ Excel</button>
        </div>
      </div>`}async function T(e){let t=await ar({title:`Dán nhiều câu hỏi`,wide:!0,html:`<p class="tiny">Mỗi dòng một câu, các cột cách nhau bằng phím Tab (dán từ Excel) hoặc dấu <b>|</b><br>
        <b>Câu hỏi | Đáp án đúng | Sai 1 | Sai 2 | Sai 3</b> (cột sai có thể bỏ trống)</p>
        <textarea class="in area" rows="10" placeholder="Mỗi hộp có 6 cái bánh. 4 hộp có bao nhiêu cái bánh? | 24 | 20 | 28 | 10&#10;Số liền sau của 99 là? | 100"></textarea>`,actions:[{label:`Thôi`,value:null},{label:`Thêm vào bộ đề`,cls:`primary`,value:e=>L(`textarea`,e).value}]});if(!t?.trim())return;let n=0;for(let r of t.split(/\r?\n/)){let[t,i,...a]=ss(r);t&&i&&(e.questions.push({id:c(),text:t,ans:i,wrongs:a.filter(Boolean).slice(0,3)}),n++)}v(),d(),W(`Đã thêm ${n} câu`,n?`good`:`bad`)}function E(){var e=n.range;let r=e===`week`?ro():e===`month`?Date.now()-2592e6:0,i=Z();return t.students.map(e=>{let t=co(e.id,r),n=so(e.id),a=eo(e.id,ca(`nhan`,`all`));return{s:e,sum:t,weak:n?`${n.op===`nhan`?`Nhân`:`Chia`} ${n.t} (${dn(n.acc)})`:``,best:a,tables:i}})}function D(){let e=E();return`
      <div class="panel light">
        <div class="row-between"><h4>${U(`chart`)} Kết quả học sinh</h4>
          <button class="btn sm primary" data-act="csv">${U(`download`)} Xuất Excel</button></div>
        ${Y(`range`,[[`week`,`Tuần này`],[`month`,`30 ngày`],[`all`,`Tất cả`]],n.range)}
        <div class="tablewrap"><table class="rtable">
          <thead><tr><th>#</th><th>Học sinh</th><th>Lượt</th><th>Câu</th><th>Chính xác</th><th>Kỉ lục nhân ${Z()[0]}–${Z().at(-1)}</th><th>Cần luyện</th><th>Lần cuối</th></tr></thead>
          <tbody>${e.map((e,t)=>`
            <tr data-act="detail" data-id="${e.s.id}">
              <td>${t+1}</td><td class="nm">${ii(e.s,`xs`)}${z(e.s.nick)}</td>
              <td>${e.sum.plays}</td><td>${e.sum.qs}</td>
              <td class="${e.sum.acc==null?``:e.sum.acc>=.9?`good`:e.sum.acc<.7?`bad`:``}">${dn(e.sum.acc)}</td>
              <td>${e.best?H(Q(e.best))+`s`:`–`}</td>
              <td>${z(e.weak)||`–`}</td><td>${tr(e.sum.last)}</td>
            </tr>`).join(``)}</tbody>
        </table></div>
        <p class="tiny">Bấm vào một dòng để xem chi tiết từng bảng.</p>
      </div>`}function O(){let e=a;return`
      <div class="panel light list">
        <button class="lrow2" data-act="pin">${U(`lock`)}<span>Đổi mã quản trị (6 số)</span>${U(`next`)}</button>
        <button class="lrow2" data-act="backup">${U(`download`)}<span>Sao lưu toàn bộ dữ liệu <small>(học sinh, câu hỏi, kết quả)</small></span>${U(`next`)}</button>
        <label class="lrow2">${U(`upload`)}<span>Khôi phục từ file sao lưu</span>${U(`next`)}<input type="file" accept=".json" hidden data-file="restore"></label>
      </div>
      <div class="panel light list">
        <button class="lrow2" data-act="expCfg">${U(`file`)}<span>Xuất bộ câu hỏi <small>(cài đặt + đề của cô, để chép sang máy khác / bản web)</small></span>${U(`next`)}</button>
        <label class="lrow2">${U(`upload`)}<span>Nhập bộ câu hỏi từ file</span>${U(`next`)}<input type="file" accept=".json" hidden data-file="cfg"></label>
      </div>
      <div class="panel light list">
        <button class="lrow2 danger" data-act="clearRes">${U(`trash`)}<span>Xoá toàn bộ kết quả <small>(giữ danh sách học sinh và câu hỏi)</small></span>${U(`next`)}</button>
      </div>
      ${e?`<div class="panel light"><h4>${U(`info`)} Thông tin máy</h4>
        <ul class="kv">
          <li><span>Nơi lưu dữ liệu</span><code>${z(e.dataFile)}</code></li>
          <li><span>Địa chỉ nội bộ</span><code>${z(location.origin)}</code></li>
          ${(e.lan||[]).map(e=>`<li><span>Mở trên điện thoại (cùng Wi-Fi)</span><code>${z(e)}</code></li>`).join(``)}
          <li><span>Phiên bản</span><code>${z(e.version)}</code></li>
        </ul></div>`:``}`}return r.addEventListener(`change`,async e=>{let t=e.target.dataset.file;if(!t)return;let n=e.target.files[0];if(e.target.value=``,n)try{let e=JSON.parse(await n.text());if(t===`restore`){if(!Array.isArray(e.students))throw Error();if(!await G(`Khôi phục dữ liệu?`,`Toàn bộ dữ liệu hiện tại sẽ được thay bằng dữ liệu trong file.`,`Khôi phục`,`danger`))return;ee(e),W(`Đã khôi phục dữ liệu`,`good`),M(`teacher`,{tab:`dl`},{replace:!0})}else{let t=e.kind===`sieusao-config`?e:{kind:`sieusao-config`,quiz:e.quiz,sets:e.sets};if(!t.quiz&&!t.sets)throw Error();if(!await G(`Nhập bộ câu hỏi?`,`Cài đặt câu hỏi và ${t.sets?.length||0} bộ đề trong file sẽ thay cho bộ hiện tại.`,`Nhập`))return;ne({...t,configStamp:Date.now()}),W(`Đã nhập bộ câu hỏi`,`good`),d()}}catch{W(`File không hợp lệ`,`bad`)}}),J(r,{tab(e){n.tab=e.dataset.v,n.editing=null,d()},pTitle(e){m({teacherTitle:e.dataset.v}),d()},pSong(){m({showSong:!N().showSong}),d()},photoDefault(){m({photo:``}),d(),W(`Đã dùng lại ảnh mặc định (cô Anh Thi)`,`good`)},photoHide(){m({photo:`none`}),d()},async pReset(){await G(`Về thông tin mặc định?`,`${an.className} – ${an.teacherTitle} ${an.teacherName}, ${an.school}.`,`Đồng ý`)&&(t.profile={...an},h(),ln(),d())},onBack:()=>M(x()?`home`:`players`),addS(){t.students.push({id:c(),name:``,nick:``,char:`nam`}),h(),d(),R(`.slist li`,r).at(-1)?.querySelector(`input`)?.focus()},charS(e){let t=y(e);t.char=t.char===`nu`?`nam`:`nu`,h(),d()},upS(e){let n=t.students.indexOf(y(e));[t.students[n-1],t.students[n]]=[t.students[n],t.students[n-1]],h(),d()},downS(e){let n=t.students.indexOf(y(e));[t.students[n+1],t.students[n]]=[t.students[n],t.students[n+1]],h(),d()},async delS(e){let n=y(e);await G(`Xoá ${n.nick||n.name||`học sinh này`}?`,`Kết quả luyện tập của bạn ấy cũng bị xoá.`,`Xoá`,`danger`)&&(t.students=t.students.filter(e=>e!==n),t.results=t.results.filter(e=>e.sid!==n.id),x()?.id===n.id&&ie(null),h(),d())},pasteS:async function(){let e=await ar({title:`Dán danh sách học sinh`,wide:!0,html:`<p class="tiny">Mỗi dòng một học sinh. Có thể chọn 2 cột trong Excel (<b>Họ và tên</b> và <b>Giới tính: Nam/Nữ</b>) rồi dán vào đây.</p>
        <textarea class="in area" rows="10" placeholder="Nguyễn Văn An&#9;Nam&#10;Trần Thị Bình&#9;Nữ"></textarea>
        <label class="chk"><input type="checkbox" data-replace> Thay toàn bộ danh sách cũ (xoá học sinh cũ và kết quả của họ)</label>`,actions:[{label:`Thôi`,value:null},{label:`Nạp danh sách`,cls:`primary`,value:e=>({text:L(`textarea`,e).value,replace:L(`[data-replace]`,e).checked})}]});if(!e?.text.trim())return;let n=e.text.split(/\r?\n/).map(ss).filter(e=>e[0]&&!/^(stt|họ và tên|ho va ten)$/i.test(e[0])).map(e=>{/^\d+$/.test(e[0])&&e[1]&&(e=e.slice(1));let t=e[0].replace(/\s+/g,` `),n=e.slice(1).map(os).find(Boolean)||`nam`;return{id:c(),name:t,nick:t.split(` `).pop(),char:n}});if(e.replace){if(!await G(`Thay toàn bộ danh sách?`,`Danh sách cũ và kết quả của học sinh cũ sẽ bị xoá. Danh sách mới có ${n.length} học sinh.`,`Thay danh sách`,`danger`))return;t.results=[],t.students=n,ie(null),te()}else{let e=new Set(t.students.map(e=>e.name.toLowerCase()));t.students.push(...n.filter(t=>!e.has(t.name.toLowerCase())))}h(),d(),W(`Đã nạp ${n.length} học sinh`,`good`)},async reloadS(){if(!await G(`Nạp lại danh sách gốc?`,`Các bạn trong danh sách gốc mà chưa có sẽ được thêm vào. Không xoá ai.`,`Nạp`))return;let e=new Set(t.students.map(e=>e.name.toLowerCase())),n=u(o).filter(t=>!e.has(t.name.toLowerCase()));t.students.push(...n),h(),d(),W(`Đã thêm ${n.length} học sinh`,`good`)},qTable(e){let t=+e.dataset.t,n=X().tables,r=n.includes(t)?n.filter(e=>e!==t):[...n,t].sort((e,t)=>e-t);if(!r.length)return W(`Cần ít nhất một bảng`,`bad`);S({tables:r})},qMissing(){S({missing:!X().missing})},qChoices(e){S({choices:+e.dataset.v})},qRec(e){S({recordCount:+e.dataset.v})},qPen(e){S({penaltySec:+e.dataset.v})},qPractice(e){let t=+e.dataset.v,n=X().practiceCounts,r=n.includes(t)?n.filter(e=>e!==t):[...n,t].sort((e,t)=>e-t);if(!r.length)return W(`Cần ít nhất một lựa chọn`,`bad`);S({practiceCounts:r})},async qReset(){await G(`Khôi phục mặc định?`,`Bảng 2–9, thừa số 1–10, 4 đáp án, 20 câu kỉ lục, phạt 3 giây.`,`Khôi phục`)&&(t.quiz={...ta},v(),d())},newSet(){let e={id:c(),title:``,enabled:!1,questions:[{id:c(),text:``,ans:``,wrongs:[]}],createdAt:Date.now()};t.sets.push(e),n.editing=e.id,v(),d(),L(`[data-f="title"]`,r)?.focus()},editSet(e){n.editing=e.closest(`li`).dataset.id,d()},toggleSet(e){let n=t.sets.find(t=>t.id===e.closest(`li`).dataset.id),r=n.questions.filter(e=>e.text.trim()&&String(e.ans).trim());if(!n.enabled&&!r.length)return W(`Bộ đề chưa có câu hỏi hoàn chỉnh`,`bad`);n.enabled=!n.enabled,v(),d()},async delSet(e){let n=t.sets.find(t=>t.id===e.closest(`li`).dataset.id);await G(`Xoá bộ đề?`,`“${z(n.title||`chưa đặt tên`)}” sẽ bị xoá.`,`Xoá`,`danger`)&&(t.sets=t.sets.filter(e=>e!==n),v(),d())},doneSet(){let e=t.sets.find(e=>e.id===n.editing);e&&(e.questions=e.questions.filter(e=>e.text.trim()||String(e.ans).trim()),e.title.trim()||(e.title=`Bộ đề `+er(e.createdAt))),n.editing=null,v(),d()},addQ(){t.sets.find(e=>e.id===n.editing).questions.push({id:c(),text:``,ans:``,wrongs:[]}),v(),d(),R(`.qedit li`,r).at(-1)?.querySelector(`textarea`)?.focus()},delQ(e){let r=t.sets.find(e=>e.id===n.editing);r.questions=r.questions.filter(t=>t.id!==e.closest(`[data-qid]`).dataset.qid),v(),d()},pasteQ(){T(t.sets.find(e=>e.id===n.editing))},range(e){n.range=e.dataset.v,d()},csv:function(){let e=E(),t=[`nhan`,`chia`,`tron`].map(e=>ca(e,`all`));(function(e,t){let n=`﻿`+e.map(e=>e.map(cs).join(`,`)).join(`\r
`);sr(new Blob([n],{type:`text/csv;charset=utf-8`}),t)})([[`STT`,`Họ và tên`,`Tên gọi`,`Số lượt`,`Số câu`,`Chính xác (%)`,...t.map(e=>`Kỉ lục `+la(e)+` (giây)`),`Bảng cần luyện`,`Lần chơi cuối`],...e.map((e,n)=>[n+1,e.s.name,e.s.nick,e.sum.plays,e.sum.qs,e.sum.acc==null?``:Math.round(e.sum.acc*100),...t.map(t=>{let n=eo(e.s.id,t);return n?(Q(n)/1e3).toFixed(2):``}),e.weak,e.sum.last?er(e.sum.last):``])],`ket-qua-${cr(N().className)||`lop`}-${n.range===`week`?`tuan-nay`:n.range===`month`?`30-ngay`:`tat-ca`}-${ls()}.csv`),W(`Đã xuất file kết quả`,`good`)},detail(e){{let n=e.dataset.id,r=t.students.find(e=>e.id===n),i=lo(n,12);ar({title:r.name,wide:!0,html:`<h4>Độ thành thạo từng bảng (%)</h4>${ns(n)}
        <h4>Kỉ lục</h4>${rs(n)}
        ${i.length?`<h4>Câu hay nhầm</h4><div class="chips">${i.map(([e,t])=>`<span class="chip">${z(e)} <em>×${t}</em></span>`).join(``)}</div>`:``}`})}},async pin(){let e=await or(`Mã quản trị mới`,{sub:`Nhập mã 6 chữ số mới.`});if(e){if(e!==await or(`Nhập lại mã mới`))return W(`Hai lần nhập không khớp`,`bad`);t.adminPin=e,h(),W(`Đã đổi mã quản trị`,`good`)}},backup(){sr(new Blob([re()],{type:`application/json`}),`sieu-sao-sao-luu-${ls()}.json`)},expCfg(){sr(new Blob([JSON.stringify({kind:`sieusao-config`,configStamp:s.configStamp||Date.now(),quiz:s.quiz,sets:s.sets},null,1)],{type:`application/json`}),`cau-hinh.json`),W(`Đã xuất bộ câu hỏi (cau-hinh.json)`,`good`)},async clearRes(){await G(`Xoá toàn bộ kết quả?`,`Mọi lượt chơi, kỉ lục và bảng xếp hạng sẽ bị xoá. Nên sao lưu trước.`,`Xoá hết`,`danger`)&&(t.results=[],te(),W(`Đã xoá kết quả`,`good`))}}),d(),{el:r,music:`menu`,layout:`fill`,onBack:()=>M(x()?`home`:`players`)}}},el=new Set([`welcome`,`home`,`setup`,`quiz`,`result`,`leaderboard`,`me`,`sets`]),tl=document.getElementById(`app`),$=null,nl=new Set([`home`,`leaderboard`,`teacher`,`players`,`me`]);async function rl(e,t={}){i&&nl.has(e)&&await Promise.race([_(),new Promise(e=>setTimeout(e,800))]),el.has(e)&&!x()&&(e=p().students.length?`players`:`onboard`);try{$?.view.destroy?.()}catch(e){console.error(e)}let n=dc[e](t),r=n.el;r.classList.add(`screen`,`enter`,n.layout||`fit`),tl.replaceChildren(r),requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.remove(`enter`))),$={name:e,params:t,view:n},n.music!==void 0&&tt(n.music,n.musicOpts||{}),tl.scrollTop=0,n.mounted?.(),il(),r.addEventListener(`load`,()=>il(),!0),document.fonts?.ready.then(()=>$?.view.el===r&&il()),setTimeout(()=>$?.view.el===r&&il(),450)}function il(){if(!$)return;let e=$.view.el,t=parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--z`))||1;if(e.style.setProperty(`--zf`,t),!e.classList.contains(`fit`))return;let n=$.view.fitMin||.6;for(let r=0;r<3;r++){let r=e.scrollHeight,i=e.clientHeight;if(r<=i+1)break;let a=parseFloat(e.style.getPropertyValue(`--zf`))||t,o=Math.max(n,i/r*a*.99);if(e.style.setProperty(`--zf`,o.toFixed(3)),o===n)break}}tn(()=>requestAnimationFrame(il)),dt(rl),window.__go=rl,history.pushState({app:1},``),window.addEventListener(`popstate`,()=>{if(history.pushState({app:1},``),document.querySelector(`.modal-wrap`))return document.querySelector(`.modal-wrap`).click();$?.view.onBack?$.view.onBack():$&&![`home`,`intro`,`players`,`welcome`].includes($.name)&&rl(`home`)});var al=()=>k();window.addEventListener(`pointerdown`,al,{once:!0}),window.addEventListener(`keydown`,al,{once:!0});function ol(){let e=Math.max(1,Math.min(innerHeight/780,innerWidth/640,1.7));document.documentElement.style.setProperty(`--z`,e.toFixed(3))}addEventListener(`resize`,()=>{ol(),il()}),ol(),async function(){if(await f(),!i){try{let e=await fetch(`./cau-hinh.json`,{cache:`no-cache`});if(e.ok){let t=await e.json();(t.configStamp||0)>(p().configStamp||0)&&ne(t)}}catch{}`serviceWorker`in navigator&&(location.protocol===`https:`||location.hostname===`localhost`)&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{})}document.body.classList.toggle(`desktop`,i),ln(),rl(x()?`welcome`:`intro`),se()&&w.resume().catch(()=>{})}();