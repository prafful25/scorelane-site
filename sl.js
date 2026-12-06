(function(){var d=document,w=window,n=navigator,s=d.currentScript;if(!s||n.doNotTrack=="1"||n.doNotTrack=="yes"||w.doNotTrack=="1"||n.globalPrivacyControl)return;
var H=s.dataset.host,W=s.dataset.site,V=s.dataset.env,L=location,B=d.body,P=L.pathname,S=B.dataset.section||"site",q=[],t=0,own=/[?&]sl_own=1/.test(L.search);try{if(own)sessionStorage.setItem("sl_own","1");else own=sessionStorage.getItem("sl_own")=="1"}catch(e){}
function z(m,x,r){try{var o={website:W,hostname:L.hostname,screen:w.screen.width+"x"+w.screen.height,language:n.language,title:d.title,url:P+L.search,referrer:r===undefined?d.referrer:r};if(own)o.tag="own";
if(m){o.name=m;o.data={label:String(x||"").slice(0,120),path:P,section:S,env:V}}else o.data={env:V};
fetch(H+"/api/send",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"event",payload:o}),keepalive:true,credentials:"omit"}).catch(function(){})}catch(e){}}
w.slTrack=function(m,x){z(m,x&&(x.tool||x.form)?[x.tool||x.form,x.mode,x.result].filter(Boolean).join(":"):"")};
z();if(B.dataset.page=="404")z("not_found",P);
d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-track]");if(!a||a.tagName=="SUMMARY"||a.tagName=="SELECT"||a.tagName=="INPUT"&&a.type!="submit"&&a.type!="button")return;
var k=a.dataset.track,p=k.split(":")[0];z(p+"_click",k)},true);
d.addEventListener("change",function(e){var a=e.target.closest&&e.target.closest("[data-track]");if(a&&/tool|capture/.test(a.dataset.track))z("control_change",a.dataset.track)},true);
d.addEventListener("toggle",function(e){var a=e.target;var m=a.tagName=="DETAILS"&&a.querySelector("summary[data-track]");if(m){var k=m.dataset.track;z(k.split(":")[0]+"_"+(a.open?"open":"close"),k)}},true);
var D={},f=0;function sc(){f=0;var h=d.documentElement,r=(w.scrollY+w.innerHeight)/h.scrollHeight;[25,50,75,100].forEach(function(m){if(!D[m]&&r*100>=(m==100?98:m)){D[m]=1;z("scroll_"+m,m)}})}
w.addEventListener("scroll",function(){f||(f=requestAnimationFrame(sc))},{passive:true});w.addEventListener("load",sc);
var a=0,E={10:1,30:1,60:1,180:1};function act(){a=Date.now()}["scroll","keydown","touchstart","mousemove"].forEach(function(v){w.addEventListener(v,act,{passive:true})});
setInterval(function(){if(d.visibilityState=="visible"&&Date.now()-a<5e3){t++;if(E[t])z("engaged_"+t+"s",t)}},1e3);
w.addEventListener("error",function(e){z("js_error",e.message)});w.addEventListener("unhandledrejection",function(e){z("js_error",e.reason&&e.reason.message||"rejection")});
})();
