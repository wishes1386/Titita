(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const i of n.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(o){if(o.ep)return;o.ep=!0;const n=t(o);fetch(o.href,n)}})();const n0="modulepreload",i0=function(s,e){return new URL(s,e).href},Ni={},r0=function(e,t,a){let o=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(p=>Promise.resolve(p).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const i=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),l=r?.nonce||r?.getAttribute("nonce");o=c(t.map(h=>{if(h=i0(h,a),h in Ni)return;Ni[h]=!0;const p=h.endsWith(".css"),f=p?'[rel="stylesheet"]':"";if(a)for(let m=i.length-1;m>=0;m--){const g=i[m];if(g.href===h&&(!p||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const u=document.createElement("link");if(u.rel=p?"stylesheet":n0,p||(u.as="script"),u.crossOrigin="",u.href=h,l&&u.setAttribute("nonce",l),document.head.appendChild(u),p)return new Promise((m,g)=>{u.addEventListener("load",m),u.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${h}`)))})}))}function n(i){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=i,window.dispatchEvent(r),!r.defaultPrevented)throw i}return o.then(i=>{for(const r of i||[])r.status==="rejected"&&n(r.reason);return e().catch(n)})};var Fo,Y,yl,bl,ss,Fi,xl,wl,Zo,po,ba,kl,ii,Cn,Sn,wo={},ko=[],l0=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Da=Array.isArray;function Bt(s,e){for(var t in e)s[t]=e[t];return s}function ri(s){s&&s.parentNode&&s.parentNode.removeChild(s)}function Ws(s,e,t){var a,o,n,i={};for(n in e)n=="key"?a=e[n]:n=="ref"?o=e[n]:i[n]=e[n];if(arguments.length>2&&(i.children=arguments.length>3?Fo.call(arguments,2):t),typeof s=="function"&&s.defaultProps!=null)for(n in s.defaultProps)i[n]===void 0&&(i[n]=s.defaultProps[n]);return mo(s,i,a,o,null)}function mo(s,e,t,a,o){var n={type:s,props:e,key:t,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++yl,__i:-1,__u:0};return o==null&&Y.vnode!=null&&Y.vnode(n),n}function ie(s){return s.children}function Lt(s,e){this.props=s,this.context=e}function _s(s,e){if(e==null)return s.__?_s(s.__,s.__i+1):null;for(var t;e<s.__k.length;e++)if((t=s.__k[e])!=null&&t.__e!=null)return t.__e;return typeof s.type=="function"?_s(s):null}function c0(s){if(s.__P&&s.__d){var e=s.__v,t=e.__e,a=[],o=[],n=Bt({},e);n.__v=e.__v+1,Y.vnode&&Y.vnode(n),li(s.__P,n,e,s.__n,s.__P.namespaceURI,32&e.__u?[t]:null,a,t??_s(e),!!(32&e.__u),o),n.__v=e.__v,n.__.__k[n.__i]=n,Cl(a,n,o),e.__e=e.__=null,n.__e!=t&&_l(n)}}function _l(s){if((s=s.__)!=null&&s.__c!=null)return s.__e=s.__c.base=null,s.__k.some(function(e){if(e!=null&&e.__e!=null)return s.__e=s.__c.base=e.__e}),_l(s)}function Oi(s){(!s.__d&&(s.__d=!0)&&ss.push(s)&&!_o.__r++||Fi!=Y.debounceRendering)&&((Fi=Y.debounceRendering)||xl)(_o)}function _o(){try{for(var s,e=1;ss.length;)ss.length>e&&ss.sort(wl),s=ss.shift(),e=ss.length,c0(s)}finally{ss.length=_o.__r=0}}function Ml(s,e,t,a,o,n,i,r,l,c,h){var p,f,u,m,g,v,x=a&&a.__k||ko,b=e.length;for(l=d0(t,e,x,l,b),p=0;p<b;p++)(u=t.__k[p])!=null&&(f=u.__i!=-1&&x[u.__i]||wo,u.__i=p,v=li(s,u,f,o,n,i,r,l,c,h),m=u.__e,u.ref&&f.ref!=u.ref&&(f.ref&&ci(f.ref,null,u),h.push(u.ref,u.__c||m,u)),g==null&&m!=null&&(g=m),4&u.__u?(l=zl(u,l,s),f.__e&&(f.__e=null)):typeof u.type=="function"&&v!==void 0?l=v:m&&(l=m.nextSibling),u.__u&=-7);return t.__e=g,l}function d0(s,e,t,a,o){var n,i,r,l,c,h=t.length,p=h,f=0;for(s.__k=new Array(o),n=0;n<o;n++)(i=e[n])!=null&&typeof i!="boolean"&&typeof i!="function"?(typeof i=="string"||typeof i=="number"||typeof i=="bigint"||i.constructor==String?i=s.__k[n]=mo(null,i,null,null,null):Da(i)?i=s.__k[n]=mo(ie,{children:i},null,null,null):i.constructor===void 0&&i.__b>0?i=s.__k[n]=mo(i.type,i.props,i.key,i.ref?i.ref:null,i.__v):s.__k[n]=i,l=n+f,i.__=s,i.__b=s.__b+1,r=null,(c=i.__i=h0(i,t,l,p))!=-1&&(p--,(r=t[c])&&(r.__u|=2)),r==null||r.__v==null?(c==-1&&(o>h?f--:o<h&&f++),typeof i.type!="function"&&(i.__u|=4)):c!=l&&(c==l-1?f--:c==l+1?f++:(c>l?f--:f++,i.__u|=4))):s.__k[n]=null;if(p)for(n=0;n<h;n++)(r=t[n])!=null&&(2&r.__u)==0&&(r.__e==a&&(a=_s(r)),Tl(r,r));return a}function zl(s,e,t){var a,o;if(typeof s.type=="function"){for(a=s.__k,o=0;a&&o<a.length;o++)a[o]&&(a[o].__=s,e=zl(a[o],e,t));return e}s.__e!=e&&(e&&s.type&&!e.parentNode&&(e=_s(s)),e=t.insertBefore(s.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function Mo(s,e){return e=e||[],s==null||typeof s=="boolean"||(Da(s)?s.some(function(t){Mo(t,e)}):e.push(s)),e}function h0(s,e,t,a){var o,n,i,r=s.key,l=s.type,c=e[t],h=c!=null&&(2&c.__u)==0;if(c===null&&r==null||h&&r==c.key&&l==c.type)return t;if(a>(h?1:0)){for(o=t-1,n=t+1;o>=0||n<e.length;)if((c=e[i=o>=0?o--:n++])!=null&&(2&c.__u)==0&&r==c.key&&l==c.type)return i}return-1}function Bi(s,e,t){e[0]=="-"?s.setProperty(e,t??""):s[e]=t==null?"":typeof t!="number"||l0.test(e)?t:t+"px"}function Xa(s,e,t,a,o){var n,i;e:if(e=="style")if(typeof t=="string")s.style.cssText=t;else{if(typeof a=="string"&&(s.style.cssText=a=""),a)for(e in a)t&&e in t||Bi(s.style,e,"");if(t)for(e in t)a&&t[e]==a[e]||Bi(s.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")n=e!=(e=e.replace(kl,"$1")),i=e.toLowerCase(),e=i in s||e=="onFocusOut"||e=="onFocusIn"?i.slice(2):e.slice(2),s.l||(s.l={}),s.l[e+n]=t,t?a?t[ba]=a[ba]:(t[ba]=ii,s.addEventListener(e,n?Sn:Cn,n)):s.removeEventListener(e,n?Sn:Cn,n);else{if(o=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in s)try{s[e]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&e[4]!="-"?s.removeAttribute(e):s.setAttribute(e,e=="popover"&&t==1?"":t))}}function ji(s){return function(e){if(this.l){var t=this.l[e.type+s];if(e[po]==null)e[po]=ii++;else if(e[po]<t[ba])return;return t(Y.event?Y.event(e):e)}}}function li(s,e,t,a,o,n,i,r,l,c){var h,p,f,u,m,g,v,x,b,y,k,_,z,E,I,F,O=e.type;if(e.constructor!==void 0)return null;128&t.__u&&(l=!!(32&t.__u),n=[r=e.__e=t.__e]),(h=Y.__b)&&h(e);e:if(typeof O=="function"){p=i.length;try{if(b=e.props,y=O.prototype&&O.prototype.render,k=(h=O.contextType)&&a[h.__c],_=h?k?k.props.value:h.__:a,t.__c?x=(f=e.__c=t.__c).__=f.__E:(y?e.__c=f=new O(b,_):(e.__c=f=new Lt(b,_),f.constructor=O,f.render=f0),k&&k.sub(f),f.state||(f.state={}),f.__n=a,u=f.__d=!0,f.__h=[],f._sb=[]),y&&f.__s==null&&(f.__s=f.state),y&&O.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=Bt({},f.__s)),Bt(f.__s,O.getDerivedStateFromProps(b,f.__s))),m=f.props,g=f.state,f.__v=e,u)y&&O.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),y&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(y&&O.getDerivedStateFromProps==null&&b!==m&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(b,_),e.__v==t.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(b,f.__s,_)===!1){e.__v!=t.__v&&(f.props=b,f.state=f.__s,f.__d=!1),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(G){G&&(G.__=e)}),ko.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&i.push(f),r=_s(t);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(b,f.__s,_),y&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(m,g,v)})}if(f.context=_,f.props=b,f.__P=s,f.__e=!1,z=Y.__r,E=0,y)f.state=f.__s,f.__d=!1,z&&z(e),h=f.render(f.props,f.state,f.context),ko.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,z&&z(e),h=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++E<25);f.state=f.__s,f.getChildContext!=null&&(a=Bt(Bt({},a),f.getChildContext())),y&&!u&&f.getSnapshotBeforeUpdate!=null&&(v=f.getSnapshotBeforeUpdate(m,g)),I=h!=null&&h.type===ie&&h.key==null?Sl(h.props.children):h,r=Ml(s,Da(I)?I:[I],e,t,a,o,n,i,r,l,c),f.base=e.__e,e.__u&=-161,f.__h.length&&i.push(f),x&&(f.__E=f.__=null)}catch(G){if(i.length=p,e.__v=null,l||n!=null){if(G.then){for(e.__u|=l?160:128;r&&r.nodeType==8&&r.nextSibling;)r=r.nextSibling;n!=null&&(n[n.indexOf(r)]=null),e.__e=r}else if(n!=null)for(F=n.length;F--;)ri(n[F])}else e.__e=t.__e;e.__k==null&&(e.__k=t.__k||[]),G.then||Pl(e),Y.__e(G,e,t)}}else n==null&&e.__v==t.__v?(e.__k=t.__k,e.__e=t.__e):r=e.__e=u0(t.__e,e,t,a,o,n,i,l,c);return(h=Y.diffed)&&h(e),128&e.__u?void 0:r}function Pl(s){s&&(s.__c&&(s.__c.__e=!0),s.__k&&s.__k.some(Pl))}function Cl(s,e,t){for(var a=0;a<t.length;a++)ci(t[a],t[++a],t[++a]);Y.__c&&Y.__c(e,s),s.some(function(o){try{s=o.__h,o.__h=[],s.some(function(n){n.call(o)})}catch(n){Y.__e(n,o.__v)}})}function Sl(s){return typeof s!="object"||s==null||s.__b>0?s:Da(s)?s.map(Sl):s.constructor!==void 0?null:Bt({},s)}function u0(s,e,t,a,o,n,i,r,l){var c,h,p,f,u,m,g,v=t.props||wo,x=e.props,b=e.type;if(b=="svg"?o="http://www.w3.org/2000/svg":b=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),n!=null){for(c=0;c<n.length;c++)if((u=n[c])&&"setAttribute"in u==!!b&&(b?u.localName==b:u.nodeType==3)){s=u,n[c]=null;break}}if(s==null){if(b==null)return document.createTextNode(x);s=document.createElementNS(o,b,x.is&&x),r&&(Y.__m&&Y.__m(e,n),r=!1),n=null}if(b==null)v===x||r&&s.data==x||(s.data=x);else{if(n=b=="textarea"&&x.defaultValue!=null?null:n&&Fo.call(s.childNodes),!r&&n!=null)for(v={},c=0;c<s.attributes.length;c++)v[(u=s.attributes[c]).name]=u.value;for(c in v)u=v[c],c=="dangerouslySetInnerHTML"?p=u:c=="children"||c in x||c=="value"&&"defaultValue"in x||c=="checked"&&"defaultChecked"in x||Xa(s,c,null,u,o);for(c in x)u=x[c],c=="children"?f=u:c=="dangerouslySetInnerHTML"?h=u:c=="value"?m=u:c=="checked"?g=u:r&&typeof u!="function"||v[c]===u||Xa(s,c,u,v[c],o);if(h)r||p&&(h.__html==p.__html||h.__html==s.innerHTML)||(s.innerHTML=h.__html),e.__k=[];else if(p&&(s.innerHTML=""),Ml(e.type=="template"?s.content:s,Da(f)?f:[f],e,t,a,b=="foreignObject"?"http://www.w3.org/1999/xhtml":o,n,i,n?n[0]:t.__k&&_s(t,0),r,l),n!=null)for(c=n.length;c--;)ri(n[c]);r&&b!="textarea"||(c="value",b=="progress"&&m==null?s.removeAttribute("value"):m!=null&&(m!==s[c]||b=="progress"&&!m||b=="option"&&m!=v[c])&&Xa(s,c,m,v[c],o),c="checked",g!=null&&g!=s[c]&&Xa(s,c,g,v[c],o))}return s}function ci(s,e,t){try{if(typeof s=="function"){var a=typeof s.__u=="function";a&&s.__u(),a&&e==null||(s.__u=s(e))}else s.current=e}catch(o){Y.__e(o,t)}}function Tl(s,e,t){var a,o;if(Y.unmount&&Y.unmount(s),(a=s.ref)&&(a.current&&a.current!=s.__e||ci(a,null,e)),(a=s.__c)!=null){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(n){Y.__e(n,e)}a.base=a.__P=a.__n=null}if(a=s.__k)for(o=0;o<a.length;o++)a[o]&&Tl(a[o],e,t||typeof s.type!="function");t||ri(s.__e),s.__c=s.__=s.__e=void 0}function f0(s,e,t){return this.constructor(s,t)}function p0(s,e,t){var a,o,n,i;e==document&&(e=document.documentElement),Y.__&&Y.__(s,e),o=(a=!1)?null:e.__k,n=[],i=[],li(e,s=e.__k=Ws(ie,null,[s]),o||wo,wo,e.namespaceURI,o?null:e.firstChild?Fo.call(e.childNodes):null,n,o?o.__e:e.firstChild,a,i),Cl(n,s,i),s.props.children=null}Fo=ko.slice,Y={__e:function(s,e,t,a){for(var o,n,i;e=e.__;)if((o=e.__c)&&!o.__)try{if((n=o.constructor)&&n.getDerivedStateFromError!=null&&(o.setState(n.getDerivedStateFromError(s)),i=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(s,a||{}),i=o.__d),i)return o.__E=o}catch(r){s=r}throw s}},yl=0,bl=function(s){return s!=null&&s.constructor===void 0},Lt.prototype.setState=function(s,e){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Bt({},this.state),typeof s=="function"&&(s=s(Bt({},t),this.props)),s&&Bt(t,s),s!=null&&this.__v&&(e&&this._sb.push(e),Oi(this))},Lt.prototype.forceUpdate=function(s){this.__v&&(this.__e=!0,s&&this.__h.push(s),Oi(this))},Lt.prototype.render=ie,ss=[],xl=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,wl=function(s,e){return s.__v.__b-e.__v.__b},_o.__r=0,Zo=Math.random().toString(8),po="__d"+Zo,ba="__a"+Zo,kl=/(PointerCapture)$|Capture$/i,ii=0,Cn=ji(!1),Sn=ji(!0);const Ui=new URLSearchParams(location.search),m0={touch:Ui.has("touch")?Ui.get("touch")!=="0":matchMedia("(pointer: coarse)").matches},le={TEX:256,CHUNK:32,CELL:4,SEA:0,PROP_HMAX:9.5,VIEW:108,ROAD_L:256},Me={FOV:34,SCALE_MIN:.45,SCALE_MAX:1.5,SCALE_START:.8,SCALE_LITE:.62,ENTITY_DPR_MAX:2,MAX_CASTERS:24,MAX_LIGHTS:8,MAX_BLIPS:32},js={behind:[.36,10.5],above:[.8,15.5]},Rt={SEED:20261123,DAY_SECONDS:720,START_HOUR:9.5,SAVE_KEY:"brushwild.save.v1",MAX_MONSTERS:26,PLAYER_SPEED:5.4},Qo=Math.PI*2,Oe=(s,e,t)=>s<e?e:s>t?t:s,g0=s=>s<0?0:s>1?1:s,J=(s,e,t)=>s+(e-s)*t,j=(s,e,t)=>{const a=g0((t-s)/(e-s));return a*a*(3-2*a)},_t=(s,e,t,a)=>J(s,e,1-Math.exp(-t*a));function v0(s,e){let t=(e-s)%Qo;return t>Math.PI&&(t-=Qo),t<-Math.PI&&(t+=Qo),t}const Vs=(s,e,t,a)=>s+v0(s,e)*(1-Math.exp(-t*a)),Je={sub:(s,e)=>[s[0]-e[0],s[1]-e[1],s[2]-e[2]],add:(s,e)=>[s[0]+e[0],s[1]+e[1],s[2]+e[2]],scale:(s,e)=>[s[0]*e,s[1]*e,s[2]*e],dot:(s,e)=>s[0]*e[0]+s[1]*e[1]+s[2]*e[2],cross:(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],norm:s=>{const e=Math.hypot(s[0],s[1],s[2])||1;return[s[0]/e,s[1]/e,s[2]/e]}},Jo={perspective(s,e,t,a,o){const n=1/Math.tan(e/2),i=1/(a-o);return s.fill(0),s[0]=n/t,s[5]=n,s[10]=(o+a)*i,s[11]=-1,s[14]=2*o*a*i,s},view(s,e,t,a,o){return s[0]=t[0],s[4]=t[1],s[8]=t[2],s[12]=-Je.dot(t,e),s[1]=a[0],s[5]=a[1],s[9]=a[2],s[13]=-Je.dot(a,e),s[2]=-o[0],s[6]=-o[1],s[10]=-o[2],s[14]=Je.dot(o,e),s[3]=0,s[7]=0,s[11]=0,s[15]=1,s},mul(s,e,t){for(let a=0;a<4;a++){const o=t[a*4],n=t[a*4+1],i=t[a*4+2],r=t[a*4+3];s[a*4]=e[0]*o+e[4]*n+e[8]*i+e[12]*r,s[a*4+1]=e[1]*o+e[5]*n+e[9]*i+e[13]*r,s[a*4+2]=e[2]*o+e[6]*n+e[10]*i+e[14]*r,s[a*4+3]=e[3]*o+e[7]*n+e[11]*i+e[15]*r}return s}},Ze=[],El=new Map;function Ue(s){return s.index=Ze.length,s.snow=s.snow||0,s.leaf=s.leaf||[0],Ze.push(s),El.set(s.id,s),s}const Al=s=>El.get(s),y0=[[.455,.659,.353],[.91,.643,.188],[.91,.588,.588],[.33,.533,.463],[.588,.698,.471],[.878,.361,.275],[.957,.804,.376],[.376,.62,.502],[.7,.79,.47],[.53,.65,.51],[.8,.52,.56],[.6,.73,.74]],os=(s,e,t,a=.08)=>j(e-a,e+a,s)*(1-j(t-a,t+a,s));Ue({id:"meadow",name:"雲雀草原",score:()=>.62,ground:[.455,.659,.353],ground2:[.588,.698,.471],rock:[.588,.557,.518],grass:1,sand:0,flowers:.8,leaf:[0,4,6],props:[["tree",.02,.5],["birch",.006,.08],["bush",.03,.1,0],["rock",.012,.02],["stump",.004,.02]],monsters:[["sproutling",6],["reedsnake",1],["emberhog",1],["puffcap",3],["bristlehog",2]],particles:"pollen"});Ue({id:"grove",name:"花瓣林",score:s=>.5+(s.magic-.66)*4.5,ground:[.5,.68,.42],ground2:[.62,.72,.5],rock:[.82,.64,.59],grass:1,sand:0,flowers:1,leaf:[2,2,10,4],props:[["tree",.1,.55],["birch",.02,.06,8],["bush",.04,.1,2],["rock",.01,.02]],monsters:[["wisp",4],["frostwisp",1],["sproutling",3],["puffcap",3]],variant:{prefix:"花瓣",pencil:[232,150,150]},particles:"petals"});Ue({id:"pinewood",name:"深杉林",score:s=>.5+(.4-s.temp)*4+(s.moist-.5)*1.5+j(8,13,s.elev)*.5,ground:[.455,.612,.541],ground2:[.44,.58,.4],rock:[.5,.52,.56],grass:.55,sand:0,flowers:.15,leaf:[3,3,7],props:[["pine",.2,.75,3],["rock",.03,.03],["bush",.02,.05,7],["mushroom",.01,.03],["stump",.01,.03],["deadtree",.005,.02]],monsters:[["bristlehog",5],["ironbeetle",2],["inkbat",2],["emberhog",1],["puffcap",4],["wisp",2]],variant:{prefix:"杉木",pencil:[86,128,112]},particles:"pollen"});Ue({id:"amberwood",name:"琥珀林",score:s=>.5+(s.temp-.66)*3.2+(.5-s.moist)*1,ground:[.86,.76,.46],ground2:[.69,.72,.45],rock:[.69,.5,.33],grass:.85,sand:0,flowers:.3,leaf:[1,5,6],props:[["tree",.07,.6],["bush",.03,.08,1],["rock",.02,.02],["stump",.01,.02],["deadtree",.004,.01]],monsters:[["bristlehog",5],["sproutling",3],["cragling",2]],variant:{prefix:"琥珀",pencil:[240,158,74]},particles:"leaves"});Ue({id:"shore",name:"鹽岸",score:s=>.5+Math.min((1.15-s.elev)*1.8,.9)-j(.66,.8,s.moist)*s.far*.9,ground:[.886,.737,.51],ground2:[.92,.82,.62],rock:[.588,.557,.518],grass:0,sand:1,flowers:0,leaf:[7],props:[["palm",.05,.1,7],["rock",.03,.03],["bush",.01,.02,7],["reeds",.01,.02]],monsters:[["shellsnap",6],["sproutling",1]],variant:{prefix:"潮汐",pencil:[70,150,150]},particles:"pollen"});Ue({id:"highland",name:"天崖",score:s=>.5+(s.elev-15)*.35,ground:[.59,.66,.5],ground2:[.588,.557,.518],rock:[.52,.54,.6],grass:.5,sand:0,flowers:.1,leaf:[3],props:[["rock",.1,.12],["pine",.04,.18,3],["crystal",.012,.012],["cairn",.012,.012]],monsters:[["cragling",6],["mosscrag",2],["wisp",2]],variant:{prefix:"峭壁",pencil:[112,118,140]},particles:"snow"});Ue({id:"wheat",name:"麥浪澤",score:s=>.5+os(s.temp,.46,.66)*os(s.moist,.3,.56)*os(s.wild,0,.42)*s.far*.6-j(6,10,s.elev),ground:[.93,.8,.42],ground2:[.88,.7,.34],rock:[.69,.5,.33],grass:.9,sand:0,flowers:.35,leaf:[0,6],props:[["haystack",.035,.05],["fence",.03,.03],["tree",.012,.1],["scarecrow",.006,.006],["bush",.01,.03,6]],monsters:[["sproutling",5],["bristlehog",4],["puffcap",1]],variant:{prefix:"稻草",pencil:[232,164,48]},particles:"pollen"});Ue({id:"marsh",name:"蘆葦沼澤",score:s=>.5+j(.66,.8,s.moist)*(1-j(3.5,7,s.elev))*s.far*1.1,ground:[.5,.63,.5],ground2:[.6,.66,.44],rock:[.5,.52,.5],grass:.8,sand:0,flowers:.2,leaf:[9,9,7],props:[["reeds",.16,.2],["willow",.05,.3],["deadtree",.02,.04],["mushroom",.02,.04],["bush",.02,.05,9],["stump",.01,.02]],monsters:[["shellsnap",4],["reedsnake",2],["inkjelly",2],["frostwisp",1],["wisp",3],["puffcap",3]],variant:{prefix:"沼澤",pencil:[96,140,120]},particles:"fireflies"});Ue({id:"frost",name:"霜林",score:s=>.5+j(.3,.16,s.temp)*s.far*.9,ground:[.72,.8,.86],ground2:[.62,.72,.8],rock:[.52,.56,.66],grass:.1,sand:0,flowers:0,snow:.92,leaf:[11,3],props:[["pine",.1,.5,11],["deadtree",.02,.04],["rock",.03,.03],["crystal",.012,.02],["stump",.005,.02]],monsters:[["cragling",4],["ironbeetle",2],["inkbat",2],["mosscrag",1],["wisp",3],["bristlehog",3]],variant:{prefix:"寒霜",pencil:[176,198,222]},particles:"snow"});Ue({id:"heath",name:"薔薇荒原",score:s=>.5+os(s.wild,.58,.8)*os(s.temp,.3,.7,.1)*s.far*.6-j(.62,.75,s.moist)*.3,ground:[.78,.6,.62],ground2:[.62,.68,.5],rock:[.6,.56,.58],grass:.75,sand:0,flowers:.6,leaf:[10,8],props:[["bush",.12,.2,10],["stone",.01,.01],["cairn",.012,.012],["rock",.03,.03],["birch",.01,.12,8],["deadtree",.005,.01]],monsters:[["wisp",4],["frostwisp",1],["sproutling",3],["bristlehog",3]],variant:{prefix:"荒原",pencil:[206,124,136]},particles:"petals"});Ue({id:"capwood",name:"菇林",score:s=>.5+j(.34,.2,s.magic)*j(.42,.6,s.moist)*s.far*.9,ground:[.42,.56,.56],ground2:[.5,.58,.46],rock:[.46,.5,.58],grass:.6,sand:0,flowers:.1,leaf:[7,3],props:[["bigcap",.12,.6],["mushroom",.06,.1],["stump",.02,.03],["bush",.02,.04,7],["rock",.015,.02]],monsters:[["puffcap",7],["elderpuff",1],["sproutling",2],["wisp",2]],variant:{prefix:"幽暗",pencil:[84,108,156]},particles:"fireflies"});Ue({id:"birchwood",name:"銀樺林",score:s=>.5+os(s.temp,.28,.46)*os(s.moist,.34,.6)*os(s.magic,.36,.6)*s.far*.5,ground:[.66,.76,.5],ground2:[.74,.78,.52],rock:[.62,.6,.58],grass:1,sand:0,flowers:.7,leaf:[8,6,0],props:[["birch",.12,.7],["bush",.03,.06,8],["rock",.012,.02],["stump",.01,.02],["mushroom",.006,.02]],monsters:[["sproutling",5],["puffcap",3],["wisp",2]],variant:{prefix:"白樺",pencil:[214,204,172]},particles:"leaves"});Ue({id:"cinder",name:"燼丘",score:s=>.5+j(.76,.9,s.wild)*j(.4,.6,s.temp)*s.far*1.2,ground:[.5,.42,.42],ground2:[.62,.46,.38],rock:[.34,.33,.38],grass:.2,sand:0,flowers:0,leaf:[5,1],props:[["deadtree",.08,.2],["rock",.08,.1],["campfire",.012,.012],["cairn",.02,.02],["crystal",.006,.01]],monsters:[["cragling",6],["mosscrag",2],["wisp",3],["bristlehog",2]],variant:{prefix:"燼火",pencil:[122,62,44]},particles:"leaves"});Ue({id:"crypt",name:"墓穴",hidden:!0,score:()=>-10,ground:[.7,.65,.58],ground2:[.62,.59,.54],rock:[.56,.53,.5],grass:0,sand:0,flowers:0,props:[],monsters:[["sproutling",1]],particles:"dust"});Ue({id:"cave",name:"洞窟",hidden:!0,score:()=>-10,ground:[.62,.54,.44],ground2:[.55,.5,.43],rock:[.5,.48,.46],grass:0,sand:.3,flowers:0,props:[],monsters:[["sproutling",1]],particles:"dust"});function va(s,e,t){let a=Math.imul(s|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435761)|0;return a=Math.imul(a^a>>>15,2246822507),a=Math.imul(a^a>>>13,3266489909),(a^a>>>16)>>>0}const he=(s,e,t)=>va(s,e,t)/4294967296,Wa=[1,-1,1,-1,1.4142,-1.4142,0,0],Va=[1,1,-1,-1,0,0,1.4142,-1.4142];function Be(s,e,t=0){const a=Math.floor(s),o=Math.floor(e),n=s-a,i=e-o,r=n*n*n*(n*(n*6-15)+10),l=i*i*i*(i*(i*6-15)+10),c=va(a,o,t)&7,h=va(a+1,o,t)&7,p=va(a,o+1,t)&7,f=va(a+1,o+1,t)&7,u=Wa[c]*n+Va[c]*i,m=Wa[h]*(n-1)+Va[h]*i,g=Wa[p]*n+Va[p]*(i-1),v=Wa[f]*(n-1)+Va[f]*(i-1),x=u+(m-u)*r,b=g+(v-g)*r;return x+(b-x)*l}function lt(s,e,t,a=0,o=2.03,n=.5){let i=1,r=0,l=0;for(let c=0;c<t;c++)r+=i*Be(s,e,a+c*131),l+=i,s*=o,e*=o,i*=n;return r/l}function b0(s,e,t,a=0){let o=1,n=0,i=0,r=1;for(let l=0;l<t;l++){let c=1-Math.abs(Be(s,e,a+l*71));c*=c,n+=c*o*r,i+=o,r=c,s*=2.1,e*=2.1,o*=.5}return n/i}function x0(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const ql=new Map;function Wt(s,e){ql.set(s,typeof e=="function"?e:()=>e)}const w0=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`;function k0(s={}){const e={WORLD_TEX:le.TEX.toFixed(1),CELL:le.CELL.toFixed(1),CELLS:le.TEX/le.CELL|0,SEA:le.SEA.toFixed(2),PROP_HMAX:le.PROP_HMAX.toFixed(2),VIEW_DIST:le.VIEW.toFixed(1),MAX_CASTERS:Me.MAX_CASTERS,MAX_LIGHTS:Me.MAX_LIGHTS,MAX_BLIPS:Me.MAX_BLIPS,...s};return Object.entries(e).map(([t,a])=>`#define ${t} ${a}`).join(`
`)+`
`}function Ki(s,e){const t=new Set,a=o=>o.replace(/^[ \t]*#include <([\w./-]+)>[ \t]*$/gm,(n,i)=>{if(t.has(i))return"";t.add(i);const r=ql.get(i);if(!r)throw new Error(`Unknown shader chunk <${i}>`);return a(r())});return w0+k0(e)+a(s)}const Us=[],Ll=new Map;function se(s){return s.type=Us.length+1,s.scale=s.scale||[1,1],Us.push(s),Ll.set(s.id,s),s}const zo=s=>Ll.get(s);Wt("props",()=>`
struct Prop { int type; vec3 base; float rot; float scale; float seed; float pal; };
${Us.map(s=>s.glsl).join(`
`)}
float propSdf(vec3 q, Prop pr, out float mat) {
  mat = 0.0;
  switch (pr.type) {
${Us.map(s=>`    case ${s.type}: return sdf_${s.id}(q, pr, mat);`).join(`
`)}
  }
  return 1e3;
}
bool propSeeThrough(int type, float mat) {
  if (mat < 0.5 || mat > 1.5) return false;
  return ${Us.filter(s=>s.seeThrough).map(s=>`type == ${s.type}`).join(" || ")||"false"};
}
void propMat(vec3 q, float mat, Prop pr, inout Surf s) {
  switch (pr.type) {
${Us.map(s=>`    case ${s.type}: mat_${s.id}(q, mat, pr, s); break;`).join(`
`)}
  }
}
`);se({id:"tree",seeThrough:!0,reach:1.5,height:4.5,collide:.34,scale:[.82,1.2],map:[.25,.45,.22],glsl:`
float sdf_tree(vec3 q, Prop pr, out float mat) {
q.xz += 0.035 * sin(uTime * 1.2 + pr.seed * 30.0) * max(q.y - 1.2, 0.0) * vec2(0.8, 0.5);
float trunk = sdTaper(q, vec3(0.0), vec3(0.06, 2.3, 0.02), 0.2, 0.1);
float bound = length(q - vec3(0.0, 3.0, 0.0)) - 1.75;
if (bound > 0.7) { mat = trunk < bound ? 0.0 : 1.0; return min(trunk, bound); }
vec3 w = vec3(pr.seed - 0.5, 0.0, fract(pr.seed * 7.3) - 0.5) * 0.3;
float can = length(q - vec3(0.0, 3.0, 0.0)) - 1.05;
can = smin(can, length(q - vec3(0.66, 2.5, 0.3) - w) - 0.78, 0.16);
can = smin(can, length(q - vec3(-0.6, 2.6, -0.4) + w) - 0.76, 0.16);
can = smin(can, length(q - vec3(-0.15, 2.45, 0.74) - w.zyx) - 0.68, 0.16);
can = smin(can, length(q - vec3(0.2, 3.75, -0.2) + w.zyx) - 0.66, 0.16);
can += 0.06 * sin(q.x * 4.7 + pr.seed * 17.0) * sin(q.y * 5.1) * sin(q.z * 4.9 + 1.3);
can += 0.022 * sin(q.x * 10.3 + 2.0) * sin(q.y * 9.1 + pr.seed * 9.0) * sin(q.z * 9.7);
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.7;
}
void leafSurf(vec3 q, Prop pr, inout Surf s, float lo, float hi) {
vec3 leaf = uLeafPal[int(pr.pal + 0.5)];
float clump = vnoise3(q * 2.3 + pr.seed * 10.0);
float lift = smoothstep(lo, hi, q.y);
s.albedo = mix(leaf, mix(leaf, P_BUTTER, 0.45), smoothstep(0.56, 0.66, clump) * mix(0.35, 0.9, lift));
s.cover = mix(0.62, 0.9, clump);
s.soft = 1.0;
s.ink = penLine((clump - 0.44) / 1.9) * 0.42;
s.wrap = 0.5; s.leafy = 1.0;
s.occ = mix(0.55, 1.0, lift) * mix(0.72, 1.0, smoothstep(0.22, 0.42, clump));
}
void barkSurf(vec3 q, Prop pr, inout Surf s) {
float a = atan(q.z, q.x);
float streak = vnoise(vec2(a * 3.0, q.y * 1.6 + pr.seed * 10.0));
s.albedo = mix(P_BARK, P_UMBER, streak * 0.55);
s.cover = 0.78;
s.ink = penLine((abs(fract(a * 1.3 + vnoise(vec2(q.y * 2.0, pr.seed * 7.0)) * 0.8) - 0.5)) / 1.3 * 0.18) * step(0.55, streak) * 0.5;
}
void mat_tree(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
leafSurf(q, pr, s, 2.1, 4.2);
if (fract(pr.seed * 7.13) < 0.3 && pr.pal < 0.5) {
vec2 v = voronoi(q.xy * 2.6 + q.z * 1.9 + pr.seed * 20.0);
float fruit = smoothstep(0.13, 0.09, v.x) * step(0.72, v.y);
s.albedo = mix(s.albedo, P_POPPY, fruit);
s.cover = mix(s.cover, 0.95, fruit);
}
}
`});se({id:"pine",seeThrough:!0,reach:1.42,height:5.7,collide:.3,scale:[.8,1.25],map:[.13,.32,.27],glsl:`
float sdf_pine(vec3 q, Prop pr, out float mat) {
q.xz += 0.02 * sin(uTime * 1.1 + pr.seed * 30.0) * max(q.y - 1.0, 0.0) * vec2(0.7, 0.4);
float trunk = sdCylinder(q, 0.15, 1.6);
float fr = 0.07 * sin(q.x * 5.0 + pr.seed * 20.0) * sin(q.z * 5.0 + q.y * 2.0);
float c1 = sdConeUp(q - vec3(0.0, 0.9, 0.0), 1.3 + fr, 2.3);
float c2 = sdConeUp(q - vec3(0.0, 2.3, 0.0), 1.05 + fr, 2.1);
float c3 = sdConeUp(q - vec3(0.0, 3.6, 0.0), 0.75 + fr, 2.0);
float can = min(c1, min(c2, c3)) - 0.05;
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.82;
}
void mat_pine(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
leafSurf(q, pr, s, 1.0, 5.4);
float tier = fract((q.y - 0.9) / 1.35);
s.occ *= mix(0.6, 1.0, smoothstep(0.0, 0.6, tier));
s.ink = max(s.ink * 0.6, penLine(tier * 1.35) * 0.75);
s.cover = mix(s.cover, 0.12, gSnow * smoothstep(0.55, 0.95, tier));
}
`});se({id:"bush",seeThrough:!0,reach:1,height:1.1,collide:0,scale:[.7,1.25],map:[.3,.5,.25],glsl:`
float sdf_bush(vec3 q, Prop pr, out float mat) {
mat = 1.0;
q.xz += 0.02 * sin(uTime * 1.6 + pr.seed * 30.0) * q.y;
float d = length(q - vec3(0.0, 0.42, 0.0)) - 0.6;
d = smin(d, length(q - vec3(0.48, 0.33, 0.15)) - 0.44, 0.2);
d = smin(d, length(q - vec3(-0.4, 0.36, -0.25)) - 0.48, 0.2);
d += 0.04 * sin(q.x * 7.0 + pr.seed * 9.0) * sin(q.y * 7.5) * sin(q.z * 6.5);
return d * 0.82;
}
void mat_bush(vec3 q, float mat, Prop pr, inout Surf s) {
leafSurf(q, pr, s, 0.1, 0.9);
vec2 v = voronoi(q.xz * 5.0 + q.y * 3.0 + pr.seed * 20.0);
float berry = smoothstep(0.16, 0.1, v.x) * step(0.6, v.y) * step(0.35, q.y);
bool bloom = pr.pal > 1.5 && pr.pal < 2.5;
s.albedo = mix(s.albedo, bloom ? PAPER : P_POPPY, berry);
s.cover = mix(s.cover, bloom ? 0.0 : 0.95, berry);
}
`});se({id:"palm",seeThrough:!0,reach:1.7,height:4,collide:.26,scale:[.85,1.05],map:[.3,.52,.4],glsl:`
float sdf_palm(vec3 q, Prop pr, out float mat) {
vec3 b = vec3(0.22, 1.6, 0.0), c = vec3(0.55, 3.1, 0.0);
float trunk = min(sdTaper(q, vec3(0.0), b, 0.17, 0.12), sdTaper(q, b, c, 0.12, 0.09));
vec3 h = q - c;
h.xz -= 0.04 * sin(uTime * 1.3 + pr.seed * 30.0);
float bound = length(h) - 1.2;
if (bound > 0.6) { mat = 0.0; return min(trunk, bound); }
float sec = TAU / 7.0;
float a = mod(atan(h.z, h.x) + sec * 0.5, sec) - sec * 0.5;
float r = length(h.xz);
vec3 f = vec3(r * cos(a), h.y, r * sin(a));
float droop = 0.35 * f.x - 0.48 * f.x * f.x;
vec3 g = vec3(f.x - 0.57, f.y - droop, f.z);
float frond = sdRoundBox(g, vec3(0.55, 0.025, 0.17 * (1.0 - 0.75 * abs(g.x) / 0.55) + 0.03), 0.02) * 0.6;
float nuts = length(h - vec3(0.0, -0.12, 0.0)) - 0.17;
mat = trunk < min(frond, nuts) ? 0.0 : (frond < nuts ? 1.0 : 2.0);
return min(trunk, min(frond, nuts));
}
void mat_palm(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) {
s.albedo = mix(P_TAN, P_BARK, 0.5);
s.cover = 0.7;
s.ink = penLine((abs(fract(q.y * 2.6) - 0.5)) / 2.6) * 0.6;
} else if (mat < 1.5) {
leafSurf(q, pr, s, 2.2, 3.6);
s.ink = max(s.ink * 0.4, 0.0);
} else { s.albedo = P_UMBER; s.cover = 0.9; }
}
`});se({id:"mushroom",reach:.75,height:1.3,collide:.2,scale:[.7,1.5],map:[.7,.3,.25],glsl:`
float sdf_mushroom(vec3 q, Prop pr, out float mat) {
float stem = sdTaper(q, vec3(0.0), vec3(0.04, 0.72, 0.0), 0.14, 0.09);
vec3 c = q - vec3(0.04, 0.7, 0.0);
float cap = max(length(c * vec3(1.0, 1.55, 1.0)) - 0.6, -c.y - 0.03) * 0.65;
vec3 c2 = q - vec3(-0.42, 0.3, 0.3);
float small = min(sdCapsule(q, vec3(-0.4, 0.0, 0.28), vec3(-0.42, 0.3, 0.3), 0.06),
max(length(c2 * vec3(1.0, 1.5, 1.0)) - 0.26, -c2.y - 0.02) * 0.65);
float caps = min(cap, small);
mat = stem < caps ? 0.0 : 1.0;
return min(stem, caps);
}
void mat_mushroom(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_CREAM; s.cover = 0.3; return; }
vec2 v = voronoi(q.xz * 4.5 + pr.seed * 20.0);
float under = step(q.y, q.x < -0.2 ? 0.3 : 0.69);
float spot = smoothstep(0.22, 0.16, v.x) * (1.0 - under);
s.albedo = mix(pr.seed > 0.5 ? P_POPPY : P_SLATE, P_TAN, under);
s.cover = mix(mix(0.86, 0.35, under), 0.0, spot);
s.ink = max(penLine((v.x - 0.19) / 4.5) * (1.0 - under) * 0.6,
under * smoothstep(0.2, 0.0, abs(fract(atan(q.z, q.x - 0.04) * 3.0) - 0.5)) * 0.5);
s.glow = spot * uNight * 0.8;
}
`});se({id:"rock",reach:1.25,height:1.5,collide:.8,scale:[.5,1.35],map:[.5,.5,.52],glsl:`
const vec3 ROCK_N[5] = vec3[5](vec3(0.83, 0.52, 0.21), vec3(-0.61, 0.61, 0.51), vec3(0.1, 0.7, -0.71),
vec3(-0.5, 0.31, -0.81), vec3(0.3, 0.9, 0.31));
float rockBody(vec3 c, float r, float seed) {
float d = length(c * vec3(1.0, 1.2, 1.0)) - r;
for (int i = 0; i < 5; i++) d = max(d, dot(c, ROCK_N[i]) - r * (0.62 + 0.25 * fract(seed * (7.0 + float(i) * 3.3))));
return d - 0.04;
}
float sdf_rock(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = rockBody(q - vec3(0.0, 0.3, 0.0), 0.95, pr.seed);
vec3 c2 = q - vec3(0.75, 0.1, 0.35);
c2.xz = c2.zx;
return min(d, rockBody(c2, 0.45, pr.seed + 0.37)) * 0.9;
}
void mat_rock(vec3 q, float mat, Prop pr, inout Surf s) {
float strata = vnoise(vec2(q.y * 6.0 + vnoise(q.xz * 2.0) * 2.0, pr.seed * 9.0));
s.albedo = uRockCol;
s.cover = mix(0.5, 0.8, strata);
s.ink = smoothstep(0.04, 0.0, abs(fract(strata * 2.0 + 0.25) - 0.5)) * 0.65;
s.moss = 1.0;
}
`});se({id:"crystal",reach:.9,height:2,collide:.55,scale:[.8,1.5],map:[.5,.8,.95],light:{color:[.35,.75,1],radius:5,y:1,always:!0},glsl:`
float crystalShard(vec3 q, float r, float h) {
float hx = max(abs(q.x) * 0.866 + abs(q.z) * 0.5, abs(q.z));
float d = max(hx - r, -q.y);
return max(d, (q.y - h) * 0.55 + hx * 0.85) * 0.8;
}
float sdf_crystal(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = crystalShard(q, 0.26, 1.9);
vec3 a = q; a.xy = rot2(0.5) * a.xy;
d = min(d, crystalShard(a - vec3(0.12, 0.0, 0.1), 0.18, 1.3));
vec3 b = q; b.zy = rot2(-0.6) * b.zy; b.xy = rot2(-0.35) * b.xy;
d = min(d, crystalShard(b - vec3(-0.1, 0.0, -0.05), 0.16, 1.15));
return d;
}
void mat_crystal(vec3 q, float mat, Prop pr, inout Surf s) {
float band = 0.5 + 0.5 * sin(q.y * 5.0 + q.x * 3.0 + uTime * 1.5);
s.albedo = mix(P_TEAL, P_SKY, band);
s.cover = mix(0.75, 0.1, smoothstep(0.55, 0.9, band));
s.glow = 0.25 + 0.3 * band;
}
`});se({id:"stone",reach:.6,height:2.6,collide:.5,scale:[.9,1.2],map:[.6,.6,.65],glsl:`
float sdf_stone(vec3 q, Prop pr, out float mat) {
mat = 0.0;
q.xy = rot2(0.06 * (pr.seed - 0.5) * 4.0) * q.xy;
float w = 0.42 - 0.06 * q.y;
return sdRoundBox(q - vec3(0.0, 1.2, 0.0), vec3(w, 1.25, 0.22), 0.1) * 0.9;
}
void mat_stone(vec3 q, float mat, Prop pr, inout Surf s) {
float n = vnoise(q.xy * 5.0 + pr.seed * 9.0);
s.albedo = uRockCol;
s.cover = mix(0.5, 0.75, n);
vec2 r = vec2(q.x, q.y - 1.5);
float sp = abs(fract(length(r) * 3.2 - atan(r.y, r.x) / TAU) - 0.5);
float rune = smoothstep(0.1, 0.03, sp) * step(length(r), 0.3) * step(0.15, abs(q.z));
s.albedo = mix(s.albedo, P_TEAL, rune);
s.cover = mix(s.cover, 0.9, rune);
s.glow = rune * uNight * 0.7;
s.ink = smoothstep(0.03, 0.0, abs(fract(n * 2.0) - 0.5)) * 0.4;
s.moss = 0.6;
}
`});se({id:"house",reach:3.4,height:4.5,collide:2.5,map:[.75,.42,.3],light:{color:[1,.72,.4],radius:6,y:1.4,forward:2.3},glsl:`
float sdf_house(vec3 q, Prop pr, out float mat) {
float body = sdBox(q - vec3(0.0, 1.25, 0.0), vec3(2.2, 1.25, 1.7));
vec2 rz = vec2(abs(q.z), q.y);
float side = dot(rz - vec2(2.15, 2.3), vec2(0.572, 0.82));
float roof = max(max(side, 2.3 - q.y), abs(q.x) - 2.5);
float gable = max(max(side + 0.22, 2.3 - q.y), abs(q.x) - 2.2);
float chim = sdBox(q - vec3(1.25, 3.5, 0.7), vec3(0.27, 0.75, 0.27));
float walls = min(body, gable);
float step_ = sdBox(q - vec3(0.0, 0.08, 1.9), vec3(0.6, 0.08, 0.25));
mat = 0.0;
float d = walls;
if (roof < d) { d = roof; mat = 1.0; }
if (chim < d) { d = chim; mat = 2.0; }
if (step_ < d) { d = step_; mat = 2.0; }
return d;
}
void mat_house(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 1.5) {
vec2 pv = pavers(q.xy * 3.0 + q.z * 2.0);
s.albedo = fract(pv.y * 5.3) < 0.5 ? P_PEACH : P_CLAY;
s.cover = mix(0.3, 0.7, pv.y);
s.ink = penLine(0.5 * pv.x / 3.0) * 0.8;
return;
}
if (mat > 0.5) {
float run = abs(q.z) * 3.2 - q.y * 0.4;
float row = fract(run);
if (pr.seed < 0.34) {
s.albedo = mix(P_WOOD, P_HONEY, 0.35); s.cover = 0.72;
float straw = vnoise(vec2(q.x * 9.0, run * 0.7));
s.ink = max(penLine(row / 3.2) * 0.65, penLine((abs(fract(q.x * 3.5 + straw) - 0.5)) / 3.5) * step(0.5, straw) * 0.5);
} else {
s.albedo = pr.seed < 0.67 ? mix(P_BRICK, P_POPPY, 0.4) : P_SLATE;
float col = fract(q.x * 2.4 + floor(run) * 0.5);
s.cover = mix(0.6, 0.9, hash12(vec2(floor(q.x * 2.4 + floor(run) * 0.5), floor(run))));
s.ink = max(penLine(row / 3.2) * 0.75, penLine(col / 2.4) * 0.4);
}
s.cover = mix(s.cover, 0.08, gSnow * 0.85);
return;
}
bool front = abs(q.z) > 1.69;
vec2 f = front ? vec2(q.x, q.y) : vec2(q.z, q.y);
float tim = min(abs(f.y - 2.4) - 0.1, abs(abs(f.x) - (front ? 2.1 : 1.6)) - 0.09);
tim = min(tim, f.y - 0.2);
tim = min(tim, max(abs(f.y - 3.0) - 0.05, 2.5 - f.y));
s.albedo = P_CREAM; s.cover = 0.16;
if (tim < 0.0) { s.albedo = P_BARK; s.cover = 0.85; }
s.ink = penLine(tim) * 0.8;
vec2 w = vec2(abs(f.x) - (front ? 1.25 : 0.0), f.y - 1.45);
float dw = max(abs(w.x) - 0.36, abs(w.y) - 0.42);
float lit = step(0.25, fract(pr.seed * 7.3 + floor(f.x + 3.0) * 0.37 + (front ? 0.0 : 0.5)));
if (dw < 0.0) {
s.albedo = P_SLATE; s.cover = mix(0.7, 0.0, uNight * lit);
s.glow = uNight * lit;
s.ink = max(penLine(w.x), penLine(w.y)) * 0.8;
}
s.ink = max(s.ink, penLine(dw) * 0.9);
if (q.z > 1.69) {
float dd = max(abs(q.x) - 0.42, q.y - 1.55);
if (dd < 0.0) {
s.albedo = mix(P_BARK, P_UMBER, 0.35); s.cover = 0.82; s.glow = 0.0;
s.ink = penLine((abs(fract(q.x * 3.5) - 0.5)) / 3.5) * 0.5;
float knob = step(length(vec2(q.x - 0.27, q.y - 0.8)), 0.06);
s.albedo = mix(s.albedo, P_HONEY, knob); s.cover = mix(s.cover, 0.95, knob);
}
s.ink = max(s.ink, penLine(dd) * 0.9);
}
}
`});se({id:"lamp",reach:.35,height:3,collide:.15,map:[1,.85,.5],light:{color:[1,.7,.36],radius:9,y:2.5},glsl:`
float sdf_lamp(vec3 q, Prop pr, out float mat) {
float post = min(sdCylinder(q, 0.055, 2.35), sdCylinder(q, 0.13, 0.25));
float glass = sdRoundBox(q - vec3(0.0, 2.55, 0.0), vec3(0.15, 0.2, 0.15), 0.04);
float cap = sdConeUp(q - vec3(0.0, 2.74, 0.0), 0.27, 0.22);
float iron = min(post, cap);
mat = glass < iron ? 1.0 : 0.0;
return min(iron, glass);
}
void mat_lamp(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_CHARCOAL; s.cover = 0.9; return; }
s.albedo = P_BUTTER;
s.cover = mix(0.45, 0.0, uNight);
s.glow = uNight;
}
`});se({id:"waystone",reach:1.1,height:3.9,collide:.75,map:[.4,.9,1],light:{color:[.35,.8,1],radius:8,y:3.2,always:!0},glsl:`
float sdf_waystone(vec3 q, Prop pr, out float mat) {
float base = min(sdCylinder(q, 1.05, 0.16), sdCylinder(q, 0.75, 0.32));
float w = 0.4 - 0.065 * q.y;
float mono = sdRoundBox(q - vec3(0.0, 1.7, 0.0), vec3(w, 1.45, w * 0.72), 0.06) * 0.9;
float orb = length(q - vec3(0.0, 3.55 + 0.08 * sin(uTime * 1.4), 0.0)) - 0.2;
float stone = min(base, mono);
mat = orb < stone ? 1.0 : 0.0;
return min(stone, orb);
}
void mat_waystone(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_SKY; s.cover = 0.12; s.glow = 0.8; return; }
float n = vnoise(q.xy * 4.0 + q.z * 3.0);
s.albedo = mix(P_STONE, P_SLATE, 0.3);
s.cover = mix(0.5, 0.78, n);
float lines = smoothstep(0.08, 0.02, abs(fract(q.y * 1.6 + 0.2 * sin(q.x * 9.0)) - 0.5)) * step(0.5, q.y) * step(q.y, 3.0) * step(abs(q.x), 0.2);
float ring = smoothstep(0.06, 0.02, abs(length(q.xz) - 0.9)) * step(q.y, 0.2);
float rune = max(lines, ring);
s.albedo = mix(s.albedo, P_TEAL, rune);
s.cover = mix(s.cover, 0.92, rune);
s.glow = rune * (0.3 + 0.5 * uNight) * (0.6 + 0.4 * sin(uTime * 1.4 - q.y * 2.0));
s.ink = smoothstep(0.03, 0.0, abs(fract(n * 2.0) - 0.5)) * 0.35;
}
`});se({id:"stall",reach:1.75,height:2.6,collide:1.3,map:[.85,.6,.35],glsl:`
float sdf_stall(vec3 q, Prop pr, out float mat) {
float counter = sdBox(q - vec3(0.0, 0.5, 0.0), vec3(1.2, 0.5, 0.55));
vec3 a = vec3(abs(q.x) - 1.18, q.y, abs(q.z) - 0.55);
float posts = sdCylinder(a, 0.05, 2.1);
vec3 r = q - vec3(0.0, 2.2, 0.15);
r.zy = rot2(0.28) * r.zy;
float awn = sdBox(r, vec3(1.4, 0.035, 0.95));
float goods = length(vec3(mod(q.x + 0.3, 0.6) - 0.3, q.y - 1.08, q.z)) - 0.15;
goods = max(goods, abs(q.x) - 1.1);
float wood = min(counter, posts);
mat = 0.0;
float d = wood;
if (awn < d) { d = awn; mat = 1.0; }
if (goods < d) { d = goods; mat = 2.0; }
return d;
}
void mat_stall(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) {
s.albedo = P_WOOD; s.cover = 0.7;
s.ink = penLine((abs(fract(q.y * 3.0 + q.x * 0.6) - 0.5)) / 3.0) * 0.55;
return;
}
if (mat < 1.5) {
float stripe = step(0.5, fract(q.x * 1.6));
s.albedo = pr.seed < 0.5 ? P_BRICK : P_SLATE;
s.cover = mix(0.06, 0.82, stripe);
s.ink = penLine((abs(fract(q.x * 3.2) - 0.5)) / 3.2) * 0.5;
return;
}
float k = floor((q.x + 0.3) / 0.6);
float pick = fract(k * 0.37 + pr.seed);
s.albedo = pick < 0.33 ? P_APRICOT : (pick < 0.66 ? P_LEAF : P_BUTTER);
s.cover = 0.85;
}
`});se({id:"well",reach:1.1,height:2.5,collide:.9,map:[.55,.55,.6],glsl:`
float sdf_well(vec3 q, Prop pr, out float mat) {
float ring = max(sdCylinder(q, 0.78, 0.7), -(length(q.xz) - 0.56));
float water = sdCylinder(q, 0.6, 0.45);
vec3 a = vec3(abs(q.x) - 0.7, q.y, q.z);
float posts = sdCylinder(a, 0.06, 1.9);
float roof = sdConeUp(q - vec3(0.0, 1.85, 0.0), 1.05, 0.62);
mat = 0.0;
float d = ring;
if (posts < d) { d = posts; mat = 1.0; }
if (roof < d) { d = roof; mat = 2.0; }
if (water < d) { d = water; mat = 3.0; }
return d;
}
void mat_well(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) {
vec2 pv = pavers(vec2(atan(q.z, q.x) * 2.2, q.y * 3.2));
s.albedo = fract(pv.y * 5.3) < 0.5 ? P_PEACH : mix(P_STONE, P_CLAY, 0.5);
s.cover = mix(0.3, 0.7, pv.y);
s.ink = penLine(0.5 * pv.x / 3.0 * 0.75) * 0.8;
} else if (mat < 1.5) { s.albedo = P_BARK; s.cover = 0.8; }
else if (mat < 2.5) {
s.albedo = P_SLATE; s.cover = 0.8;
s.ink = penLine((abs(fract(q.y * 6.0) - 0.5)) / 6.0) * 0.5;
} else { s.albedo = P_TEAL; s.cover = 0.6; s.soft = 1.0; }
}
`});se({id:"birch",seeThrough:!0,reach:1.15,height:4.7,collide:.2,scale:[.85,1.2],map:[.6,.72,.45],glsl:`
float sdf_birch(vec3 q, Prop pr, out float mat) {
q.xz += 0.03 * sin(uTime * 1.3 + pr.seed * 30.0) * max(q.y - 1.5, 0.0) * vec2(0.8, 0.5);
float trunk = sdTaper(q, vec3(0.0), vec3(0.16 * (pr.seed - 0.5), 3.6, 0.0), 0.11, 0.05);
float bound = length(q - vec3(0.0, 3.5, 0.0)) - 1.4;
if (bound > 0.6) { mat = trunk < bound ? 0.0 : 1.0; return min(trunk, bound); }
float can = length((q - vec3(0.0, 3.9, 0.0)) * vec3(1.0, 0.8, 1.0)) - 0.76;
can = smin(can, length(q - vec3(0.5, 3.2, 0.2)) - 0.55, 0.14);
can = smin(can, length(q - vec3(-0.45, 3.35, -0.3)) - 0.53, 0.14);
can = smin(can, length(q - vec3(-0.1, 2.85, 0.5)) - 0.45, 0.14);
can += 0.04 * sin(q.x * 6.0 + pr.seed * 17.0) * sin(q.y * 6.3) * sin(q.z * 5.9);
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.75;
}
void mat_birch(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { leafSurf(q, pr, s, 2.6, 4.4); return; }
s.albedo = P_CREAM; s.cover = 0.1;
float dash = step(0.6, vnoise(vec2(atan(q.z, q.x) * 2.0 + pr.seed * 9.0, floor(q.y * 3.3 + pr.seed))));
s.ink = dash * penLine((abs(fract(q.y * 3.3 + pr.seed) - 0.5)) / 3.3) * 0.85;
}
`});se({id:"willow",seeThrough:!0,reach:1.72,height:3.9,collide:.3,scale:[.85,1.08],map:[.4,.55,.42],glsl:`
float sdf_willow(vec3 q, Prop pr, out float mat) {
float trunk = sdTaper(q, vec3(0.0), vec3(0.1, 2.0, 0.05), 0.24, 0.14);
vec3 c = q - vec3(0.0, 2.3, 0.0);
c.xz += 0.04 * sin(uTime * 1.1 + pr.seed * 30.0 + q.y * 1.5) * max(2.3 - q.y, 0.0);
float dome = length(c * vec3(1.0, 0.82, 1.0)) - 1.55;
float hollow = length((c + vec3(0.0, 0.5, 0.0)) * vec3(1.0, 0.7, 1.0)) - 1.25;
float can = max(max(dome, -hollow), 0.55 - q.y);
can += 0.07 * sin(atan(c.z, c.x) * 9.0 + pr.seed * 20.0) * smoothstep(1.6, 0.6, q.y);
mat = trunk < can ? 0.0 : 1.0;
return min(trunk, can) * 0.7;
}
void mat_willow(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
leafSurf(q, pr, s, 1.0, 3.6);
float strand = abs(fract(atan(q.z, q.x) * 4.5 + pr.seed * 3.0) - 0.5) / 4.5 * 1.2;
s.ink = max(s.ink * 0.4, penLine(strand) * smoothstep(2.6, 1.2, q.y) * 0.45);
}
`});se({id:"deadtree",reach:1.12,height:3.5,collide:.22,scale:[.8,1.25],map:[.5,.45,.4],glsl:`
float sdf_deadtree(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = sdTaper(q, vec3(0.0), vec3(0.1, 2.4, 0.0), 0.2, 0.09);
d = min(d, sdTaper(q, vec3(0.06, 1.5, 0.0), vec3(0.9, 2.6, 0.2), 0.08, 0.03));
d = min(d, sdTaper(q, vec3(0.05, 1.9, 0.0), vec3(-0.75, 2.9, -0.25), 0.07, 0.03));
d = min(d, sdTaper(q, vec3(0.1, 2.4, 0.0), vec3(0.25, 3.4, 0.45), 0.06, 0.02));
d = min(d, sdTaper(q, vec3(0.6, 2.25, 0.13), vec3(1.05, 2.3, -0.3), 0.04, 0.02));
return d;
}
void mat_deadtree(vec3 q, float mat, Prop pr, inout Surf s) {
barkSurf(q, pr, s);
s.albedo = mix(s.albedo, P_STONE, 0.5);
s.cover = 0.66;
}
`});se({id:"reeds",reach:.62,height:1.75,collide:0,scale:[.8,1.3],map:[.42,.56,.36],glsl:`
float sdf_reeds(vec3 q, Prop pr, out float mat) {
float sec = TAU / 5.0;
float k = floor(atan(q.z, q.x) / sec + 0.5);
float ca = k * sec;
float h = 1.1 + 0.5 * fract(sin(k * 12.9898 + pr.seed * 78.233) * 43758.5453);
vec3 root = vec3(cos(ca) * 0.26, 0.0, sin(ca) * 0.26);
vec3 top = vec3(root.x * 1.7 + 0.05 * sin(uTime * 1.8 + pr.seed * 30.0 + k), h, root.z * 1.7);
float stem = sdCapsule(q, root, top, 0.026);
float head = sdCapsule(q, mix(root, top, 0.72), mix(root, top, 0.94), 0.058);
mat = head < stem ? 1.0 : 0.0;
return min(stem, head) * 0.8;
}
void mat_reeds(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_UMBER; s.cover = 0.95; }
else { s.albedo = P_GREEN; s.cover = 0.9; }
}
`});se({id:"bigcap",seeThrough:!0,reach:1.66,height:3.8,collide:.36,scale:[.75,1.2],map:[.6,.35,.3],glsl:`
float sdf_bigcap(vec3 q, Prop pr, out float mat) {
float lean = 0.24 * (pr.seed - 0.5);
float stem = sdTaper(q, vec3(0.0), vec3(lean, 2.7, 0.0), 0.3, 0.2);
vec3 c = q - vec3(lean, 2.7, 0.0);
float bound = length(c) - 1.72;
if (bound > 0.6) { mat = stem < bound ? 0.0 : 1.0; return min(stem, bound); }
float cap = max(length(c * vec3(1.0, 1.7, 1.0)) - 1.6, -c.y - 0.05) * 0.58;
mat = stem < cap ? 0.0 : 1.0;
return min(stem, cap);
}
void mat_bigcap(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_CREAM; s.cover = 0.26; s.ink = penLine((abs(fract(atan(q.z, q.x) * 1.6) - 0.5)) / 1.6 * 0.25) * 0.4; return; }
vec3 c = q - vec3(0.24 * (pr.seed - 0.5), 2.7, 0.0);
float under = step(c.y, 0.0);
vec2 v = voronoi(c.xz * 1.7 + pr.seed * 20.0);
float spot = smoothstep(0.26, 0.2, v.x) * (1.0 - under);
float pick = fract(pr.seed * 5.3);
s.albedo = mix(pick < 0.3 ? P_POPPY : (pick < 0.6 ? P_SLATE : (pick < 0.8 ? P_TEAL : P_HONEY)), P_TAN, under);
s.cover = mix(mix(0.86, 0.4, under), 0.0, spot);
s.ink = max(penLine((v.x - 0.23) / 1.7) * (1.0 - under) * 0.6,
under * penLine((abs(fract(atan(c.z, c.x) * 5.0) - 0.5)) / 5.0 * length(c.xz)) * 0.5);
s.soft = 1.0;
s.glow = spot * uNight * 0.8;
}
`});se({id:"stump",reach:.68,height:.5,collide:.4,scale:[.8,1.3],map:[.6,.48,.32],glsl:`
float sdf_stump(vec3 q, Prop pr, out float mat) {
float d = sdCylinder(q, 0.34 + 0.04 * sin(atan(q.z, q.x) * 5.0 + pr.seed * 9.0), 0.42);
float root = sdTaper(vec3(abs(q.x), q.y, abs(q.z)), vec3(0.24, 0.14, 0.24), vec3(0.5, 0.0, 0.5), 0.09, 0.04);
mat = (q.y > 0.4 && d < root) ? 1.0 : 0.0;
return min(d, root) * 0.85;
}
void mat_stump(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { barkSurf(q, pr, s); return; }
s.albedo = P_WOOD; s.cover = 0.5;
s.ink = penLine((abs(fract(length(q.xz) * 9.0 + 0.3) - 0.5)) / 9.0) * 0.6;
}
`});se({id:"cairn",reach:.72,height:1.45,collide:.6,scale:[.8,1.4],map:[.5,.5,.52],glsl:`
float sdf_cairn(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float d = rockBody(q - vec3(0.0, 0.28, 0.0), 0.55, pr.seed);
vec3 b = q - vec3(0.05, 0.75, 0.0);
b.xz = b.zx;
d = min(d, rockBody(b, 0.38, pr.seed + 0.3));
d = min(d, rockBody(q - vec3(-0.03, 1.12, 0.04), 0.24, pr.seed + 0.6));
return d * 0.9;
}
void mat_cairn(vec3 q, float mat, Prop pr, inout Surf s) { mat_rock(q, mat, pr, s); s.moss = 0.4; }
`});se({id:"chest",reach:.8,height:.95,collide:.6,map:[.87,.7,.43],glsl:`
float sdf_chest(vec3 q, Prop pr, out float mat) {
float box = sdRoundBox(q - vec3(0.0, 0.3, 0.0), vec3(0.52, 0.29, 0.36), 0.03);
vec3 l = q - vec3(0.0, 0.58, 0.0);
if (pr.pal > 0.5) { l = q - vec3(0.0, 0.58, -0.36); l.yz = rot2(1.3) * l.yz; l.z -= 0.36; }
float lid = max(max(length(l.yz * vec2(1.0, 0.86)) - 0.31, -l.y), abs(l.x) - 0.54);
float latch = sdRoundBox(q - vec3(0.0, 0.5, 0.38), vec3(0.07, 0.1, 0.03), 0.012);
float d = min(box, lid);
mat = latch < d ? 2.0 : (lid < box ? 1.0 : 0.0);
return min(d, latch) * 0.9;
}
void mat_chest(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 1.5) { s.albedo = P_BUTTER; s.cover = 0.9; return; }
s.albedo = mix(P_WOOD, P_BARK, 0.3 + 0.35 * mat); s.cover = 0.82;
s.ink = max(penLine(abs(abs(q.x) - 0.3) - 0.035), penLine(fract(q.y * 6.0 + 0.2) - 0.5) * 0.35 * (1.0 - mat));
}
`});se({id:"beacon",reach:1.5,height:9.2,collide:1.2,map:[.95,.6,.3],light:{color:[1,.7,.36],radius:13,y:8.4,always:!0},glsl:`
float sdf_beacon(vec3 q, Prop pr, out float mat) {
float tower = sdTaper(q, vec3(0.0, 0.0, 0.0), vec3(0.0, 7.3, 0.0), 1.2, 0.82);
float gallery = sdCylinder(q - vec3(0.0, 7.2, 0.0), 1.2, 0.28);
float bowl = sdCylinder(q - vec3(0.0, 7.48, 0.0), 0.55, 0.32);
float fire = sdEllipsoid(q - vec3(0.0, 8.35, 0.0), vec3(0.42, 0.66, 0.42));
float stone = min(tower, min(gallery, bowl));
mat = fire < stone ? 1.0 : 0.0;
return min(stone, fire) * 0.85;
}
void mat_beacon(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_APRICOT; s.cover = mix(0.5, 0.0, uNight); s.glow = 1.0; return; }
s.albedo = mix(P_STONE, P_TAN, 0.25 + 0.2 * pr.seed); s.cover = 0.72;
float course = fract(q.y / 0.62);
float ang = atan(q.z, q.x) * 3.0 + floor(q.y / 0.62) * 1.7;
s.ink = max(penLine(course - 0.5) * 0.5 * step(q.y, 7.2), penLine(fract(ang) - 0.5) * 0.3 * step(q.y, 7.2));
if (q.z > 0.6 && abs(q.x) < 0.3 && q.y < 1.3) { s.albedo = P_CHARCOAL; s.cover = 0.9; s.ink = 0.0; }
}
`});se({id:"haystack",reach:1,height:1.45,collide:.85,scale:[.8,1.2],map:[.9,.72,.3],glsl:`
float sdf_haystack(vec3 q, Prop pr, out float mat) {
mat = 0.0;
return max(sdEllipsoid(q - vec3(0.0, 0.5, 0.0), vec3(0.95, 0.92, 0.95)), -q.y);
}
void mat_haystack(vec3 q, float mat, Prop pr, inout Surf s) {
s.albedo = mix(P_HONEY, P_WOOD, 0.5); s.cover = 0.78; s.soft = 1.0;
float straw = vnoise(vec2(atan(q.z, q.x) * 6.0 + pr.seed * 9.0, q.y * 2.0));
s.ink = penLine((abs(fract(atan(q.z, q.x) * 3.0 + straw * 0.6) - 0.5)) / 3.0 * 0.6) * step(0.45, straw) * 0.5;
}
`});se({id:"fence",reach:1.28,height:1,collide:0,map:[.7,.55,.35],glsl:`
float sdf_fence(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float posts = min(sdCylinder(vec3(abs(q.x) - 1.1, q.y, q.z), 0.07, 1.0), sdCylinder(q, 0.07, 0.95));
float rails = min(sdBox(q - vec3(0.0, 0.75, 0.0), vec3(1.2, 0.05, 0.03)), sdBox(q - vec3(0.0, 0.4, 0.0), vec3(1.2, 0.05, 0.03)));
return min(posts, rails);
}
void mat_fence(vec3 q, float mat, Prop pr, inout Surf s) {
s.albedo = P_WOOD; s.cover = 0.66;
s.ink = step(0.6, vnoise(q.xy * vec2(3.0, 18.0) + pr.seed * 9.0)) * 0.35;
}
`});se({id:"scarecrow",reach:.82,height:2.25,collide:.2,map:[.7,.4,.3],glsl:`
float sdf_scarecrow(vec3 q, Prop pr, out float mat) {
float pole = min(sdCylinder(q, 0.05, 1.9), sdCapsule(q, vec3(-0.75, 1.35, 0.0), vec3(0.75, 1.35, 0.0), 0.045));
float shirt = min(sdRoundBox(q - vec3(0.0, 1.12, 0.0), vec3(0.3, 0.36, 0.13), 0.08), sdCapsule(q, vec3(-0.62, 1.35, 0.0), vec3(0.62, 1.35, 0.0), 0.1));
float head = length(q - vec3(0.0, 1.78, 0.0)) - 0.2;
float hat = min(sdCylinder(q - vec3(0.0, 1.9, 0.0), 0.36, 0.035), sdConeUp(q - vec3(0.0, 1.9, 0.0), 0.2, 0.3));
mat = 0.0;
float d = pole;
if (shirt < d) { d = shirt; mat = 1.0; }
if (head < d) { d = head; mat = 2.0; }
if (hat < d) { d = hat; mat = 3.0; }
return d;
}
void mat_scarecrow(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_BARK; s.cover = 0.8; }
else if (mat < 1.5) {
s.albedo = pr.seed < 0.5 ? P_BRICK : P_SLATE; s.cover = 0.8;
s.ink = penLine(max(abs(q.x - 0.1) - 0.09, abs(q.y - 1.05) - 0.09)) * 0.7;
} else if (mat < 2.5) {
s.albedo = P_TAN; s.cover = 0.4;
vec2 e = vec2(abs(q.x) - 0.07, q.y - 1.8);
s.ink = max(penLine(abs(e.x) - abs(e.y)) * step(max(abs(e.x), abs(e.y)), 0.04), penLine(q.y - 1.7) * step(abs(q.x), 0.07)) * step(0.0, q.z);
} else { s.albedo = mix(P_WOOD, P_HONEY, 0.4); s.cover = 0.75; }
}
`});se({id:"windmill",reach:2.35,height:6.2,collide:1.25,map:[.85,.8,.7],glsl:`
float sdf_windmill(vec3 q, Prop pr, out float mat) {
float tower = max(sdTaper(q, vec3(0.0), vec3(0.0, 4.2, 0.0), 1.05, 0.7), q.y - 4.2);
float cap = sdConeUp(q - vec3(0.0, 4.2, 0.0), 0.86, 0.9);
vec3 h = q - vec3(0.0, 3.9, 0.9);
h.xy = rot2(floor(uTime * 12.0) / 12.0 * 0.55 + pr.seed * 6.0) * h.xy;
h.xy = abs(h.xy);
if (h.y > h.x) h.xy = h.yx;
float sails = min(sdBox(h - vec3(1.25, 0.15, 0.0), vec3(0.92, 0.2, 0.025)), sdBox(h - vec3(1.1, 0.0, 0.0), vec3(1.15, 0.035, 0.035)));
sails = min(sails, sdCapsule(q, vec3(0.0, 3.9, 0.6), vec3(0.0, 3.9, 0.98), 0.09));
mat = 0.0;
float d = tower;
if (cap < d) { d = cap; mat = 1.0; }
if (sails < d) { d = sails; mat = 2.0; }
return d * 0.85;
}
void mat_windmill(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 1.5) {
vec3 h = q - vec3(0.0, 3.9, 0.9);
h.xy = rot2(floor(uTime * 12.0) / 12.0 * 0.55 + pr.seed * 6.0) * h.xy;
h.xy = abs(h.xy);
if (h.y > h.x) h.xy = h.yx;
s.albedo = P_CREAM; s.cover = 0.14;
s.ink = max(penLine((abs(fract(h.x * 4.0) - 0.5)) / 4.0), penLine(h.y - 0.15)) * 0.6 * step(0.05, h.y);
if (h.y < 0.05) { s.albedo = P_BARK; s.cover = 0.85; }
return;
}
if (mat > 0.5) { s.albedo = pr.seed < 0.5 ? P_SLATE : mix(P_BRICK, P_POPPY, 0.4); s.cover = 0.82; s.ink = penLine((abs(fract(q.y * 5.0) - 0.5)) / 5.0) * 0.5; return; }
s.albedo = P_CREAM; s.cover = 0.14;
float a = atan(q.x, q.z);
vec2 pv = pavers(vec2(a * 3.0, q.y * 2.6));
float foot = smoothstep(1.4, 0.3, q.y);
if (foot > 0.4) { s.albedo = fract(pv.y * 5.3) < 0.5 ? P_PEACH : P_CLAY; s.cover = mix(0.3, 0.65, pv.y); }
s.ink = penLine(0.5 * pv.x / 2.6) * 0.7 * foot;
float door = max(abs(a) * 1.0 - 0.3, q.y - 1.35);
if (door < 0.0) { s.albedo = mix(P_BARK, P_UMBER, 0.35); s.cover = 0.82; }
float win = max(abs(a) - 0.2, abs(q.y - 2.7) - 0.26);
if (win < 0.0) { s.albedo = P_SLATE; s.cover = mix(0.72, 0.0, uNight); s.glow = uNight; }
s.ink = max(s.ink, max(penLine(door * 0.9), penLine(win * 0.8)) * 0.85);
}
`});se({id:"tent",reach:1.62,height:1.5,collide:1.2,map:[.85,.75,.6],glsl:`
float sdf_tent(vec3 q, Prop pr, out float mat) {
float side = dot(vec2(abs(q.z), q.y) - vec2(1.05, 0.0), vec2(0.795, 0.607));
float cloth = max(max(side, -q.y), abs(q.x) - 1.2);
float poles = sdCylinder(vec3(abs(q.x) - 1.2, q.y, q.z), 0.04, 1.52);
mat = poles < cloth ? 1.0 : 0.0;
return min(cloth, poles);
}
void mat_tent(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_BARK; s.cover = 0.85; return; }
float stripe = step(0.5, fract(q.x * 1.25 + 0.25));
s.albedo = pr.seed < 0.4 ? P_BRICK : (pr.seed < 0.75 ? P_SLATE : P_SAGE);
s.cover = mix(0.08, 0.8, stripe);
s.ink = penLine((abs(fract(q.x * 2.5 + 0.5) - 0.5)) / 2.5) * 0.45;
float side = dot(vec2(abs(q.z), q.y) - vec2(1.05, 0.0), vec2(0.795, 0.607));
if (abs(q.x) > 1.19 && side < -0.34) { s.albedo = P_UMBER; s.cover = 0.92; s.ink = 0.0; }
if (abs(q.x) > 1.19) s.ink = max(s.ink, penLine(side + 0.34) * 0.8);
}
`});se({id:"campfire",reach:.68,height:.95,collide:.5,map:[.9,.5,.3],light:{color:[1,.7,.36],radius:8,y:.6,always:!0},glsl:`
float sdf_campfire(vec3 q, Prop pr, out float mat) {
float sec = TAU / 7.0;
float ca = floor(atan(q.z, q.x) / sec + 0.5) * sec;
float stones = length(q - vec3(cos(ca) * 0.5, 0.07, sin(ca) * 0.5)) - 0.13;
float logs = min(sdCapsule(q, vec3(-0.3, 0.1, -0.12), vec3(0.3, 0.16, 0.14), 0.07), sdCapsule(q, vec3(-0.14, 0.12, 0.28), vec3(0.16, 0.16, -0.3), 0.07));
float tk = floor(uTime * 12.0);
float fl = 0.5 + 0.12 * sin(tk * 2.1 + pr.seed * 9.0);
vec3 f = q - vec3(0.03 * sin(tk * 1.7), 0.2, 0.0);
float flame = sdEllipsoid(f - vec3(0.0, fl * 0.5, 0.0), vec3(0.17, fl * 0.55, 0.17));
mat = 0.0;
float d = stones;
if (logs < d) { d = logs; mat = 1.0; }
if (flame < d) { d = flame; mat = 2.0; }
return d * 0.9;
}
void mat_campfire(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = uRockCol; s.cover = 0.7; }
else if (mat < 1.5) { s.albedo = P_UMBER; s.cover = 0.9; }
else {
float rim = smoothstep(0.03, 0.14, length(q.xz));
s.albedo = mix(P_SUN, P_POPPY, smoothstep(0.25, 0.75, q.y));
s.cover = mix(0.08, 0.85, rim);
s.glow = 0.5 * (1.0 - rim);
s.soft = 1.0;
}
}
`});se({id:"pillar",reach:.62,height:3.5,collide:.42,map:[.82,.74,.66],glsl:`
float sdf_pillar(vec3 q, Prop pr, out float mat) {
mat = 0.0;
float h = 1.0 + 2.4 * pr.seed;
float shaft = sdCylinder(q, 0.3 + 0.02 * cos(atan(q.z, q.x) * 10.0), h);
shaft = max(shaft, dot(q - vec3(0.0, h - 0.15, 0.0), vec3(0.432, 0.864, 0.259)));
float base = sdBox(q - vec3(0.0, 0.1, 0.0), vec3(0.42, 0.1, 0.42));
return min(shaft, base) * 0.9;
}
void mat_pillar(vec3 q, float mat, Prop pr, inout Surf s) {
s.albedo = mix(P_PEACH, P_STONE, 0.4 + 0.3 * vnoise(q.xy * 3.0 + pr.seed * 9.0));
s.cover = 0.46;
s.ink = max(penLine((abs(fract(atan(q.z, q.x) * 1.6) - 0.5)) / 1.6 * 0.3) * 0.5 * step(0.2, q.y),
penLine((abs(fract(q.y * 0.9 + pr.seed) - 0.5)) / 0.9) * 0.7);
s.moss = 0.8;
}
`});se({id:"signpost",reach:.78,height:1.75,collide:.15,map:[.7,.55,.35],glsl:`
float sdf_signpost(vec3 q, Prop pr, out float mat) {
float post = sdCylinder(q, 0.06, 1.7);
float boards = min(sdBox(q - vec3(0.28, 1.45, 0.0), vec3(0.42, 0.13, 0.03)), sdBox(q - vec3(-0.25, 1.1, 0.0), vec3(0.38, 0.12, 0.03)));
mat = boards < post ? 1.0 : 0.0;
return min(post, boards);
}
void mat_signpost(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = P_BARK; s.cover = 0.8; return; }
s.albedo = P_WOOD; s.cover = 0.35;
float row = q.y > 1.3 ? q.y - 1.45 : q.y - 1.1;
s.ink = penLine(row + 0.02 * sin(q.x * 40.0)) * step(0.3, fract(q.x * 3.1 + pr.seed)) * 0.8;
}
`});se({id:"delve",reach:2,height:3.3,collide:1.35,map:[.35,.35,.4],glsl:`
float sdf_delve(vec3 q, Prop pr, out float mat) {
mat = 0.0;
vec3 d = q - vec3(0.0, 0.0, 0.95);
float door = min(sdBox(vec3(d.x, d.y - 0.62, 0.0), vec3(0.62, 0.62, 1.0)), length(d.xy - vec2(0.0, 1.22)) - 0.62);
float hole = max(door, abs(d.z) - 0.62);
float body;
if (pr.pal < 0.5) {
body = sdRoundBox(q - vec3(0.0, 1.25, 0.0), vec3(1.6, 1.25, 1.0), 0.06);
body = min(body, sdRoundBox(q - vec3(0.0, 2.62, 0.0), vec3(1.85, 0.16, 1.2), 0.05));
body = min(body, sdRoundBox(q - vec3(0.0, 2.98, 0.0), vec3(0.5, 0.24, 0.5), 0.05));
} else {
body = length((q - vec3(0.0, 0.4, -0.2)) * vec3(0.55, 0.75, 0.72)) - 1.2;
body = smin(body, length((q - vec3(1.0, 0.25, -0.5)) * vec3(0.8, 1.0, 0.9)) - 0.95, 0.45);
body = smin(body, length((q - vec3(-1.05, 0.2, -0.3)) * vec3(0.85, 1.0, 0.9)) - 0.9, 0.45);
body += 0.06 * sin(q.x * 5.1 + pr.seed * 7.0) * sin(q.y * 4.3) * sin(q.z * 4.7);
}
float d0 = max(body, -hole);
if (door < 0.02 && q.z < 0.45) mat = 1.0;
return d0 * 0.85;
}
void mat_delve(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat > 0.5) { s.albedo = P_CHARCOAL; s.cover = 1.0; s.solid = 1.0; s.ink = 0.0; return; }
if (pr.pal < 0.5) {
s.albedo = mix(P_STONE, P_CLAY, 0.2 + 0.25 * vnoise(q.xy * 2.0 + pr.seed * 5.0));
s.cover = 0.55;
float course = abs(fract(q.y * 1.6) - 0.5) / 1.6;
float joint = abs(fract(q.x * 0.9 + step(0.5, fract(q.y * 0.8)) * 0.5) - 0.5) / 0.9;
s.ink = max(penLine(course) * 0.6, penLine(joint) * 0.45 * step(q.y, 2.45));
s.moss = 0.7;
} else {
s.albedo = mix(uRockCol, P_STONE, 0.35);
s.cover = 0.62;
s.ink = penLine(abs(fract(vnoise(q.xz * 1.3 + pr.seed) * 3.0) - 0.5) * 0.3) * 0.4;
s.moss = 0.5;
}
}
`});se({id:"torch",reach:.4,height:2.35,collide:.15,map:[1,.7,.4],light:{color:[1,.7,.36],radius:8,y:2.05,always:!0},glsl:`
float sdf_torch(vec3 q, Prop pr, out float mat) {
float post = sdCylinder(q, 0.055, 1.78);
float cup = sdCylinder(q - vec3(0.0, 1.72, 0.0), 0.16, 0.16) - 0.01;
float flame = length((q - vec3(0.0, 2.08 + 0.03 * sin(uTime * 9.0 + pr.seed * 20.0), 0.0)) * vec3(1.0, 0.6, 1.0)) - 0.14;
float iron = min(post, cup);
mat = flame < iron ? 1.0 : 0.0;
return min(iron, flame);
}
void mat_torch(vec3 q, float mat, Prop pr, inout Surf s) {
if (mat < 0.5) { s.albedo = q.y > 1.68 ? P_CHARCOAL : P_BARK; s.cover = 0.85; return; }
s.albedo = P_APRICOT; s.cover = 0.08; s.glow = 1.0;
}
`});const Zt=le.ROAD_L,Tn=new Map;function Cs(s,e,t=1,a=null){Tn.set(s,{build:e,weight:t,suits:a})}const xs=(s,e,t,a)=>Math.atan2(-(t-s),a-e),Yi=["白楊","赤松","寒泉","石橋","秋葉","青苔","雲杉","霜降","晨星","暮鴉","銀杏","紫藤","蘆葦","楓","鹿角","鷹巢","麥穗","荊棘","月桂","琥珀","燈芯","渡鴉","鐵砧","石楠","海鷗","蒲公","雲夢","落霞","臥龍","斷劍","孤鴻","清風","寒鴉","流螢","青鸞","玄鐵","聽雨","歸燕","飛瀑","懸星","鳴鳳","拂曉","墨竹","殘月","紫電","碧落"],Gi=["村","堡","湖","林","渡","谷","坡","崗","灣","原","井","沼","隘","莊","嶺","閣","亭","關","澗","塢","臺"];function Rl(s,e,t){return Yi[Math.floor(he(s,e,t+601)*Yi.length)]+Gi[Math.floor(he(s,e,t+602)*Gi.length)]}function _0(s,e,t){const a=new Map,o=5;function n(r,l){const c=Math.floor((r+2)/o),h=Math.floor((l+2)/o);return c===0&&h===0?!1:r===c*o-2+Math.floor(he(c,h,s+551)*o)&&l===h*o-2+Math.floor(he(c,h,s+552)*o)}function i(r,l){const c=r+","+l;if(a.has(c))return a.get(c);const h=r*Zt,p=l*Zt,f=e(h,p),u=t(h,p,f);let m=null;if(r===0&&l===0)m="town";else if(n(r,l))m="market";else if(he(r,l,s+501)<.82){const v=[...Tn].filter(([b,y])=>b!=="town"&&b!=="market"&&(!y.suits||y.suits.includes(u)));let x=he(r,l,s+503)*v.reduce((b,[,y])=>b+y.weight,0);for(const[b,y]of v)if(x-=y.weight,x<=0){m=b;break}}let g=null;if(m){const v=x=>he(r*7+x,l*13-x,s+510+x);g=Tn.get(m).build({x:h,z:p,i:r,j:l,natural:f,biome:u,name:Rl(r,l,s),rand:v}),g&&Object.assign(g,{kind:m,x:h,z:p,i:r,j:l,key:c,ground:g.ground||"cobble"})}return a.set(c,g),g}return{siteAt:i,near:(r,l)=>i(Math.round(r/Zt),Math.round(l/Zt)),inRange(r,l,c){const h=[],p=Math.floor((r-c)/Zt),f=Math.ceil((r+c)/Zt),u=Math.floor((l-c)/Zt),m=Math.ceil((l+c)/Zt);for(let g=p;g<=f;g++)for(let v=u;v<=m;v++){const x=i(g,v);x&&Math.hypot(x.x-r,x.z-l)<=c&&h.push(x)}return h}}}const Ha=s=>s.natural>1.6&&s.natural<15;function $l(s,e,t){const a=[{id:"waystone",x:s,z:e,rot:0}];for(let o=0;o<4;o++){for(const i of[-18,18]){const r=(45+o*90+i)*Math.PI/180,l=s+Math.cos(r)*19.5,c=e+Math.sin(r)*19.5;a.push({id:"house",x:l,z:c,rot:xs(l,c,s,e),seed:((o*2+(i>0?1:0))/8+.05+t)%1})}const n=(45+o*90)*Math.PI/180;a.push({id:"lamp",x:s+Math.cos(n)*12.5,z:e+Math.sin(n)*12.5,rot:0})}return a.push({id:"stall",x:s+9.5,z:e-4.5,rot:xs(s+9.5,e-4.5,s,e),seed:(.2+t)%1}),a.push({id:"stall",x:s-9.5,z:e-4.5,rot:xs(s-9.5,e-4.5,s,e),seed:(.8+t)%1}),a.push({id:"well",x:s-6.5,z:e+8.5,rot:.4}),a.push({id:"chest",x:s,z:e-12.5,rot:0}),a}const Il=(s,e,t)=>[{id:"alchemist",name:t[0],role:"alchemist",x:s+10.36,z:e-4.91},{id:"warden",name:t[1],role:"warden",x:s-10.36,z:e-4.91},{id:"smith",name:t[2],role:"smith",x:s+5.5,z:e+9.5},{id:"stash",name:t[3],role:"stash",x:s+1.6,z:e-10.6}];Cs("town",({x:s,z:e})=>({name:"爐邊村",r:26,fade:22,h:3,plaza:13.5,clear:27,safe:30,waystone:!0,town:!0,structures:$l(s,e,0),npcs:Il(s,e,["歐黛特","布拉姆","譚辛","佩爾"])}));const Xi=["艾格妮","瓦特","希爾德","奧斯里克","莫德","艾達","羅夫","伊索爾德","吉爾","貝莎","卡斯伯特","麗絲","奧爾多","奈爾","皮爾斯","伊內斯"];Cs("market",s=>{if(!(s.natural>.9&&s.natural<17))return null;const{x:e,z:t}=s,a=o=>Xi[Math.floor(s.rand(40+o)*Xi.length)];return{name:s.name,r:26,fade:22,h:Math.max(1.6,s.natural),plaza:13.5,clear:27,safe:30,waystone:!0,town:!0,structures:$l(e,t,s.rand(1)),npcs:Il(e,t,[a(1),a(2),a(3),a(4)])}},0);Cs("shrine",s=>{if(!Ha(s))return null;const{x:e,z:t}=s,a=[{id:"waystone",x:e,z:t,rot:s.rand(1)*6.28}];for(let o=0;o<4;o++){if(s.rand(10+o)<.2)continue;const n=(45+o*90)*Math.PI/180,i=e+Math.cos(n)*7.2,r=t+Math.sin(n)*7.2;a.push({id:"stone",x:i,z:r,rot:xs(i,r,e,t),seed:s.rand(20+o)})}return a.push({id:"signpost",x:e+6.4,z:t+1.6,rot:s.rand(2)*6.28}),{name:`${s.name}神龕`,r:9.5,fade:10,h:s.natural,plaza:4.6,clear:10.5,safe:0,waystone:!0,structures:a,npcs:[]}},3);Cs("camp",s=>{if(!Ha(s))return null;const{x:e,z:t}=s,a=[{id:"campfire",x:e,z:t,rot:s.rand(1)*6.28}],o=[[6,6],[-6,6],[6,-6],[-6,-6]],n=Math.floor(s.rand(2)*4);o.forEach(([l,c],h)=>{if(h===n){a.push({id:"stump",x:e+l*.9,z:t+c*.9,rot:s.rand(30+h)*6.28,seed:s.rand(40+h)});return}a.push({id:"tent",x:e+l,z:t+c,rot:xs(e+l,t+c,e,t)+Math.PI/2,seed:s.rand(20+h)})}),a.push({id:"signpost",x:e+1.6,z:t+6.6,rot:s.rand(3)*6.28});const[i,r]=o[n];return{name:`${s.name}營地`,r:11,fade:9,h:s.natural,plaza:3.2,ground:"dirt",clear:12,safe:14,structures:a,npcs:[{id:"tinker",name:`${s.name.slice(0,1)}姥姥,巧匠`,role:"tinker",x:e+i*.45,z:t+r*.45}]}},2);Cs("ruin",s=>{if(!Ha(s))return null;const{x:e,z:t}=s,a=[{id:"cairn",x:e,z:t,rot:s.rand(1)*6.28,scale:1.3}];for(let o=0;o<8;o++){if(s.rand(10+o)<.3)continue;const n=(22.5+o*45)*Math.PI/180;a.push({id:"pillar",x:e+Math.cos(n)*7,z:t+Math.sin(n)*7,rot:s.rand(20+o)*6.28,seed:s.rand(30+o)})}return{name:`${s.name}遺跡`,r:10.5,fade:10,h:s.natural,plaza:8.6,clear:12,safe:0,den:!0,structures:a,npcs:[]}},2);Cs("farm",s=>{if(!Ha(s)||s.natural>9)return null;const{x:e,z:t}=s,a=s.rand(1)<.5?1:-1,o=(h,p)=>[e+h*a,t+p],[n,i]=o(-7,-7),[r,l]=o(8,-8),c=[{id:"house",x:n,z:i,rot:xs(n,i,e,t),seed:s.rand(2)},{id:"windmill",x:r,z:l,rot:xs(r,l,e,t),seed:s.rand(3)},{id:"scarecrow",x:o(-8,7)[0],z:o(-8,7)[1],rot:s.rand(4)*6.28,seed:s.rand(5)},{id:"signpost",x:o(2.2,6.4)[0],z:o(2.2,6.4)[1],rot:s.rand(6)*6.28}];for(const[h,[p,f]]of[[6.5,6],[10.5,10],[6,10.5]].entries()){const[u,m]=o(p,f);c.push({id:"haystack",x:u,z:m,rot:s.rand(10+h)*6.28,seed:s.rand(20+h),scale:.85+.3*s.rand(30+h)})}return{name:`${s.name}農場`,r:13,fade:10,h:s.natural,plaza:5,ground:"dirt",clear:14.5,safe:16,structures:c,npcs:[]}},2,["meadow","wheat","amberwood","birchwood","grove"]);const M0=["pinewood","highland","frost","cinder","capwood","marsh","shore"];Cs("dungeon",s=>{if(!Ha(s))return null;const{x:e,z:t}=s,a=M0.includes(s.biome),o=[{id:"delve",x:e,z:t,rot:0,pal:a?1:0,seed:s.rand(1)},{id:"signpost",x:e+5.2,z:t+4.4,rot:s.rand(2)*6.28},{id:a?"rock":"stone",x:e-6,z:t-3,rot:s.rand(3)*6.28,seed:s.rand(4),scale:.8},{id:a?"rock":"stone",x:e+6.5,z:t-2.5,rot:s.rand(5)*6.28,seed:s.rand(6),scale:.7}];return{name:a?/谷$/.test(s.name)?`${s.name}洞窟`:`${s.name}洞穴`:`${s.name}墓穴`,r:9,fade:9,h:s.natural,plaza:4.5,ground:"dirt",clear:10.5,safe:0,structures:o,npcs:[],delve:a?"cave":"crypt",door:{x:e,z:t+2.1},biome:s.biome}},1.6);const Qt=96,Qe=le.CELL,go={cache:{weight:5,clear:4.5,name:()=>"寶藏",build:(s,e,t)=>[{id:"chest",x:s,z:e,rot:t(1)*6.28},{id:"cairn",x:s+(t(2)<.5?Qe:-Qe),z:e+(t(3)<.5?Qe:0),rot:t(4)*6.28,scale:1.25}]},stones:{weight:3,clear:7,name:s=>`${s}石陣`,build:(s,e,t)=>[{id:"crystal",x:s,z:e,rot:t(1)*6.28,scale:1.3},{id:"stone",x:s+Qe,z:e+Qe,rot:.8,seed:t(2),scale:.62},{id:"stone",x:s-Qe,z:e+Qe,rot:-.8,seed:t(3),scale:.62},{id:"stone",x:s,z:e-Qe,rot:3.14,seed:t(4),scale:.62}]},beacon:{weight:2,clear:8,name:s=>`${s}烽火台`,build:(s,e,t)=>[{id:"beacon",x:s,z:e,rot:t(1)*6.28},{id:"signpost",x:s+Qe,z:e+Qe,rot:t(2)*6.28}]}},z0=Object.values(go).reduce((s,e)=>s+e.weight,0);function P0(s,e,t){const a=new Map;function o(n,i){const r="f"+n+","+i;if(a.has(r))return a.get(r);let l=null;if(he(n,i,s+701)<.62){const c=(Math.floor((n+.2+.6*he(n,i,s+702))*Qt/Qe)+.5)*Qe,h=(Math.floor((i+.2+.6*he(n,i,s+703))*Qt/Qe)+.5)*Qe,p=e(c,h),f=t.near(c,h),u=Math.abs(e(c+3,h)-p)<1.2&&Math.abs(e(c,h+3)-p)<1.2;if(p>1.4&&p<15&&u&&!(f&&Math.hypot(f.x-c,f.z-h)<f.clear+16)){let m=he(n,i,s+704)*z0,g="cache";for(const b in go)if(m-=go[b].weight,m<=0){g=b;break}const v=go[g],x=b=>he(n*5+b,i*11-b,s+710+b);l={key:r,kind:g,x:c,z:h,i:n,j:i,clear:v.clear,name:v.name(Rl(n+400,i-300,s)),structures:v.build(c,h,x)}}}return a.set(r,l),l}return{findAt:o,near:(n,i)=>o(Math.floor(n/Qt),Math.floor(i/Qt)),inRange(n,i,r){const l=[];for(let c=Math.floor((n-r)/Qt);c<=Math.floor((n+r)/Qt);c++)for(let h=Math.floor((i-r)/Qt);h<=Math.floor((i+r)/Qt);h++){const p=o(c,h);p&&Math.hypot(p.x-n,p.z-i)<=r&&l.push(p)}return l}}}const ee=le.CHUNK,Pt=le.CELL,ct=ee/Pt,Jt=le.ROAD_L;function C0(s){const e=s|0;function t(b,y){const k=b+60*Be(b*.003,y*.003,e+1),_=y+60*Be(b*.003+31.7,y*.003-12.3,e+2);return lt(k*.0019,_*.0019,4,e+3)*1.6+.2+.75*Math.exp(-(b*b+y*y)/9e4)}const a=(b,y)=>Oe(.5+.95*lt(b*.0014-500,y*.0014+150,2,e+12),0,1);function o(b,y){const k=t(b,y),_=Math.hypot(b,y);let z=k<0?Math.max(k*14,-7):7*(1-Math.exp(-k*3));const E=j(0,.12,k),I=1+2.6*j(-.2,.5,Be(b*.0031+5.1,y*.0031+9.2,e+4));z+=lt(b*.011,y*.011,4,e+5)*I*E;let F=j(.08,.5,lt(b*.0016+90.1,y*.0016-40.7,3,e+6)+.12);F*=j(.1,.4,k)*j(150,330,_),F>0&&(z+=F*F*(b0(b*.0058,y*.0058,4,e+7)*38+4));const O=Math.abs(lt(b*.0027+200.3,y*.0027+77.7,2,e+8)),G=(1-j(.008,.04,O))*(1-j(5,10,z))*j(70,150,_);G>0&&(z=J(z,Math.min(z,-.55),G));const ge=j(.66,.82,.5+.5*lt(b*.006+70,y*.006-30,2,e+17))*E*j(170,300,_)*(1-F);ge>0&&(z=J(z,Math.min(z,-2.4),ge*.92));const ze=j(.68,.84,a(b,y))*(1-j(3,7.5,z))*E*j(130,250,_);return ze>0&&(z=J(z,.32+1.15*lt(b*.05,y*.05,2,e+16),ze)),z}const n=_0(e,o,(b,y,k)=>Ze[u(p(b,y,k))].id),i=P0(e,(b,y)=>l(b,y),n),r=new Set;function l(b,y){let k=o(b,y);const _=n.near(b,y);if(_){const z=1-j(_.r,_.r+_.fade,Math.hypot(b-_.x,y-_.z));z>0&&(k=J(k,_.h,z))}return k}function c(b,y){const k=b-Math.round(b/Jt)*Jt,_=y-Math.round(y/Jt)*Jt,z=j(24,96,Math.hypot(k,_)),E=b+26*z*Be(b*.007,y*.007,e+9),I=y+26*z*Be(b*.007+50,y*.007+50,e+10);return Math.min(Math.abs(E-Math.round(E/Jt)*Jt),Math.abs(I-Math.round(I/Jt)*Jt))}const h={elev:0,temp:0,moist:0,magic:0,wild:0,far:0};function p(b,y,k){const _=Math.hypot(b,y),z=1-j(110,250,_);return h.elev=k,h.temp=J(Oe(.5+1.05*lt(b*.0013+300,y*.0013+300,2,e+11),0,1),.5,z),h.moist=J(a(b,y),.5,z),h.magic=J(Oe(.5+1*lt(b*.0024+900,y*.0024-900,2,e+13),0,1),.45,z),h.wild=J(Oe(.5+1.05*lt(b*.0019+1300,y*.0019+700,2,e+15),0,1),.45,z),h.far=j(150,330,_),h}const f=new Float32Array(16);function u(b){let y=0,k=-1e9,_=0;for(let z=0;z<Ze.length;z++){const E=Ze[z].score(b);f[z]=E,E>k&&(k=E,y=z)}for(let z=0;z<Ze.length;z++){const E=Math.exp(Math.max(-30,9*(f[z]-k)));f[z]=E,_+=E}for(let z=0;z<Ze.length;z++)f[z]/=_;return y}const m=(b,y)=>j(-.12,.3,lt(b*.009,y*.009,3,e+14));function g(b,y){const k=(b+.5)*Pt,_=(y+.5)*Pt,z=n.near(k,_);if(z&&Math.hypot(k-z.x,_-z.z)<z.clear)return null;const E=i.near(k,_);if(E&&Math.hypot(k-E.x,_-E.z)<E.clear)return null;const I=l(k,_);if(I<.3||c(k,_)<4.2)return null;const F=p(k,_,I);u(F);let O=he(b,y,e+21),G=0;for(;G<Ze.length-1&&(O-=f[G],!(O<=0));G++);const ge=Ze[G].props,ze=m(k,_);let X=he(b,y,e+22),Se=null;for(let L=0;L<ge.length;L++)if(X-=J(ge[L][1],ge[L][2],ze),X<=0){Se=ge[L];break}if(!Se)return null;const Ke=zo(Se[0]),Ls=J(Ke.scale[0],Ke.scale[1],he(b,y,e+23)),Vt=Math.max(0,Pt/2-Ke.reach*Ls-.04),C=k+(he(b,y,e+24)*2-1)*Vt,S=_+(he(b,y,e+25)*2-1)*Vt,$=l(C,S);if($<(Ke.id==="reeds"?.05:.5)||Math.hypot(l(C+1,S)-$,l(C,S+1)-$)>(Ke.id==="rock"?1.1:.62)||Ke.id!=="rock"&&Ke.id!=="crystal"&&Ke.id!=="cairn"&&$>23+3*he(b,y,e+27))return null;let M=Se[3];if(M===void 0){const L=Ze[G].leaf,W=.5+.5*lt(C*.004+40,S*.004-80,2,e+29),N=he(b,y,e+30);M=L[Math.floor((N<.22?he(b,y,e+31):Oe(W*1.6-.3,0,.999))*L.length)]}return{def:Ke,type:Ke.type,x:C,y:$-.06,z:S,scale:Ls,rot:he(b,y,e+26)*6.2832,seed:he(b,y,e+28),pal:M}}function v(b){return b.built||(b.built=b.structures.map((y,k)=>{const _=zo(y.id);return{def:_,type:_.type,x:y.x,y:l(y.x,y.z)-.04,z:y.z,scale:y.scale||1,rot:y.rot||0,seed:y.seed??he(k,b.i*31+b.j,e+40),pal:y.pal||0,site:b,..._.id==="chest"&&r.has(b.key)?{pal:1}:null}})),b.built}function x(b,y){const k=b*ee,_=y*ee,z=ee+2,E=new Float32Array(z*z);let I=1e9,F=-1e9;for(let P=0;P<z;P++)for(let M=0;M<z;M++){const L=l(k+M-1,_+P-1);E[P*z+M]=L,L<I&&(I=L),L>F&&(F=L)}const O=4,G=ee/O+1,ge=new Float32Array(G*G*4);for(let P=0;P<G;P++)for(let M=0;M<G;M++){const L=p(k+M*O,_+P*O,0);ge.set([L.temp,L.moist,L.magic,L.wild],(P*G+M)*4)}const ze=(P,M,L)=>{const W=P/O,N=M/O,Q=Math.min(W|0,G-2),B=Math.min(N|0,G-2),Z=W-Q,D=N-B,K=(B*G+Q)*4+L,oe=J(ge[K],ge[K+4],Z),$e=J(ge[K+G*4],ge[K+G*4+4],Z);return J(oe,$e,D)},X={cx:b,cz:y,minH:I,maxH:F,height:new Float32Array(ee*ee*4),color:new Uint8Array(ee*ee*4),mat:new Uint8Array(ee*ee*4),propsA:new Float32Array(ct*ct*4),propsB:new Uint8Array(ct*ct*4),biome:new Uint8Array(ee*ee),props:[]},Se=n.near(k+ee/2,_+ee/2),Ke=j(150,330,Math.hypot(k+ee/2,_+ee/2));for(let P=0;P<ee;P++)for(let M=0;M<ee;M++){const L=k+M,W=_+P,N=(P*ee+M)*4,Q=E[(P+1)*z+M+1],B=Math.hypot((E[(P+1)*z+M+2]-E[(P+1)*z+M])/2,(E[(P+2)*z+M+1]-E[P*z+M+1])/2);h.elev=Q,h.temp=ze(M,P,0),h.moist=ze(M,P,1),h.magic=ze(M,P,2),h.wild=ze(M,P,3),h.far=Ke,X.biome[P*ee+M]=u(h);const Z=.5+.5*lt(L*.045,W*.045,2,e+30);let D=0,K=0,oe=0,$e=0,it=0,Rs=0,Ka=0,Ya=0,Ga=0,Di=0;for(let Is=0;Is<Ze.length;Is++){const Ye=f[Is];if(Ye<.004)continue;const rt=Ze[Is];D+=Ye*J(rt.ground[0],rt.ground2[0],Z),K+=Ye*J(rt.ground[1],rt.ground2[1],Z),oe+=Ye*J(rt.ground[2],rt.ground2[2],Z),Ka+=Ye*rt.rock[0],Ya+=Ye*rt.rock[1],Ga+=Ye*rt.rock[2],$e+=Ye*rt.grass,it+=Ye*rt.sand,Rs+=Ye*rt.flowers,Di+=Ye*rt.snow}const $s=1-j(.35,1.3,Q);$s>0&&(D=J(D,.886,$s),K=J(K,.76,$s),oe=J(oe,.55,$s)),it=Math.max(it,$s),$e*=1-$s;const ds=j(.62,1,B)*j(.2,1.5,Q);D=J(D,Ka,ds),K=J(K,Ya,ds),oe=J(oe,Ga,ds);const Hi=Be(L*.05,W*.05,e+31),da=Math.max(j(21,26,Q+3*Hi),Di*j(-.75,.1,Hi+(Q>.3?.4:-1)))*(1-ds*.75);D=J(D,.93,da),K=J(K,.95,da),oe=J(oe,1,da);let zt=(1-j(1.3,2.6,c(L,W)))*j(.1,.5,Q)*(1-j(.55,.8,B)),hs=0;if(Se){const Is=Math.hypot(L-Se.x,W-Se.z),Ye=1-j(Se.plaza-1.2,Se.plaza+.6,Is+1.2*Be(L*.3,W*.3,e+32));Se.ground==="dirt"?zt=Math.max(zt,Ye):hs=Ye}zt>0&&(D=J(D,.886,zt*.9),K=J(K,.737,zt*.9),oe=J(oe,.51,zt*.9)),hs>0&&(D=J(D,.925,hs),K=J(K,.78,hs),oe=J(oe,.69,hs)),zt=Math.max(zt*.5,hs);const o0=Math.max(ds,da,Math.max(zt*2,hs));$e*=1-Math.min(1,o0),X.height[N]=Q,X.height[N+2]=Rs*$e,X.height[N+3]=j(.9,0,Q),X.color[N]=D*255,X.color[N+1]=K*255,X.color[N+2]=oe*255,X.color[N+3]=zt*255,X.mat[N]=$e*255,X.mat[N+1]=it*(1-ds)*255,X.mat[N+2]=da*255,X.mat[N+3]=ds*255}const Ls=b*ct,Vt=y*ct,C=P=>{const M=P.def.reach*P.scale*1.35,L=Math.min(.85,.3+P.def.height*.12),W=Math.max(0,Math.floor(P.x-M-k)),N=Math.min(ee-1,Math.ceil(P.x+M-k)),Q=Math.max(0,Math.floor(P.z-M-_)),B=Math.min(ee-1,Math.ceil(P.z+M-_));for(let Z=Q;Z<=B;Z++)for(let D=W;D<=N;D++){const K=L*(1-j(.35*M,M,Math.hypot(k+D-P.x,_+Z-P.z))),oe=(Z*ee+D)*4+1;K>X.height[oe]&&(X.height[oe]=K)}},S=(P,M,L)=>{const W=(L*ct+M)*4;return X.propsA[W+3]!==0?!1:(X.propsA[W]=P.x-(k+(M+.5)*Pt),X.propsA[W+1]=P.z-(_+(L+.5)*Pt),X.propsA[W+2]=P.y,X.propsA[W+3]=P.type,X.propsB[W]=(P.rot/6.2832%1+1)%1*255,X.propsB[W+1]=Oe(P.scale/2,0,1)*255,X.propsB[W+2]=P.seed*255,X.propsB[W+3]=P.pal,!0)},$=[];Se&&Math.hypot(Se.x-(k+ee/2),Se.z-(_+ee/2))<Se.clear+ee&&$.push(Se);for(const P of i.inRange(k+ee/2,_+ee/2,ee))$.push(P);for(const P of $)for(const M of v(P)){const L=M.def.reach*M.scale;if(!(M.x+L<k-2||M.x-L>k+ee+2||M.z+L<_-2||M.z-L>_+ee+2)){C(M),M.x>=k&&M.x<k+ee&&M.z>=_&&M.z<_+ee&&X.props.push(M);for(let W=0;W<ct;W++)for(let N=0;N<ct;N++){const Q=Oe(M.x,k+N*Pt,k+(N+1)*Pt),B=Oe(M.z,_+W*Pt,_+(W+1)*Pt);Math.hypot(Q-M.x,B-M.z)<L&&!S(M,N,W)&&console.warn(`${P.name}: ${M.def.id} overlaps another structure in one cell`)}}}for(let P=-1;P<=ct;P++)for(let M=-1;M<=ct;M++){const L=g(Ls+M,Vt+P);L&&(C(L),!(M<0||P<0||M>=ct||P>=ct)&&S(L,M,P)&&X.props.push(L))}for(const P of X.props)P.y+P.def.height*P.scale>X.maxH&&(X.maxH=P.y+P.def.height*P.scale);return X}return{seed:e,height:l,naturalHeight:o,roadDist:c,sampleClimate:p,biomeWeights:u,generateChunk:x,sites:n,finds:i,opened:r,forest:m}}const _e=le.CHUNK,en=(s,e)=>(s+32768)*65536+(e+32768);class Dl{constructor(e,t){this.seed=e,this.gen=t||C0(e),this.sites=this.gen.sites,this.finds=this.gen.finds,this.chunks=new Map,this.last=null}chunk(e,t){const a=this.last;if(a&&a.cx===e&&a.cz===t)return a;const o=en(e,t);let n=this.chunks.get(o);return n||this.chunks.set(o,n=this.gen.generateChunk(e,t)),this.last=n}openFind(e){this.gen.opened.add(e.key),e.built=null;const t=Math.floor(e.x/_e),a=Math.floor(e.z/_e);return this.chunks.delete(en(t,a)),this.last=null,[t,a]}refreshAt(e,t){const a=Math.floor(e/_e),o=Math.floor(t/_e);return this.chunks.delete(en(a,o)),this.last=null,[a,o]}prune(e,t,a=14){if(this.chunks.size<700)return;const o=Math.floor(e/_e),n=Math.floor(t/_e);for(const[i,r]of this.chunks)(Math.abs(r.cx-o)>a||Math.abs(r.cz-n)>a)&&this.chunks.delete(i);this.last=null}texel(e,t){const a=Math.floor(e/_e),o=Math.floor(t/_e);return this.chunk(a,o).height[((t-o*_e)*_e+(e-a*_e))*4]}height(e,t){const a=Math.floor(e),o=Math.floor(t),n=e-a,i=t-o,r=this.texel(a,o),l=this.texel(a+1,o),c=this.texel(a,o+1),h=this.texel(a+1,o+1);return r+(l-r)*n+(c+(h-c)*n-(r+(l-r)*n))*i}surface(e,t){return Math.max(this.height(e,t),le.SEA)}waterDepth(e,t){return Math.max(0,le.SEA-this.height(e,t))}slope(e,t){return Math.hypot(this.height(e+.6,t)-this.height(e-.6,t),this.height(e,t+.6)-this.height(e,t-.6))/1.2}biome(e,t){const a=Math.round(e),o=Math.round(t),n=Math.floor(a/_e),i=Math.floor(o/_e);return Ze[this.chunk(n,i).biome[(o-i*_e)*_e+(a-n*_e)]]}walkable(e,t){return this.height(e,t)>le.SEA-.75&&this.slope(e,t)<.95}forEachProp(e,t,a,o){const n=a+4,i=Math.floor((e-n)/_e),r=Math.floor((e+n)/_e),l=Math.floor((t-n)/_e),c=Math.floor((t+n)/_e);for(let h=l;h<=c;h++)for(let p=i;p<=r;p++){const f=this.chunk(p,h).props;for(let u=0;u<f.length;u++){const m=f[u],g=m.x-e,v=m.z-t;g*g+v*v<=n*n&&o(m)}}}moveCircle(e,t,a,o,n,i){let r=e+a,l=t+o;return this.walkable(r,l)||(this.walkable(r,t)?l=t:this.walkable(e,l)?r=e:(r=e,l=t)),this.forEachProp(r,l,n,c=>{const h=c.def.collide*c.scale;if(h<=0)return;const p=r-c.x,f=l-c.z,u=Math.hypot(p,f),m=h+n;u<m&&u>1e-4&&(r=c.x+p/u*m,l=c.z+f/u*m)}),i.x=r,i.z=l,i}raycast(e,t,a=220){let o=0;for(let n=0;n<260&&o<a;n++){const i=e[0]+t[0]*o,r=e[1]+t[1]*o,l=e[2]+t[2]*o,c=r-this.surface(i,l);if(c<.02)return{x:i,y:r-c,z:l,t:o};o+=Math.max(.05,c*.45)}return null}}function S0(s){const e=s.getContext("webgl2",{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!e)throw new Error("這個遊戲需要 WebGL2,但此瀏覽器不支援。");const t={floatTargets:!!e.getExtension("EXT_color_buffer_float"),halfFloatTargets:!!e.getExtension("EXT_color_buffer_half_float"),floatLinear:!!e.getExtension("OES_texture_float_linear")};if(!t.floatTargets&&!t.halfFloatTargets)throw new Error("This GPU cannot render to float textures.");return e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.caps=t,{gl:e,caps:t}}function Wi(s,e,t,a){const o=s.createShader(e);if(s.shaderSource(o,t),s.compileShader(o),!s.getShaderParameter(o,s.COMPILE_STATUS)){const n=s.getShaderInfoLog(o)||"",i=t.split(`
`),r=[...n.matchAll(/ERROR: \d+:(\d+)/g)].slice(0,4).map(l=>{const c=+l[1];return i.slice(Math.max(0,c-3),c+1).map((h,p)=>`${Math.max(1,c-2)+p}: ${h}`).join(`
`)}).join(`
---
`);throw new Error(`Shader "${a}" failed to compile:
${n}
${r}`)}return o}const T0={5126:(s,e,t,a)=>a>1||t.length?s.uniform1fv(e,t):s.uniform1f(e,t),35664:(s,e,t)=>s.uniform2fv(e,t),35665:(s,e,t)=>s.uniform3fv(e,t),35666:(s,e,t)=>s.uniform4fv(e,t),5124:(s,e,t,a)=>a>1||t.length?s.uniform1iv(e,t):s.uniform1i(e,t),35676:(s,e,t)=>s.uniformMatrix4fv(e,!1,t),35675:(s,e,t)=>s.uniformMatrix3fv(e,!1,t)};class Aa{constructor(e,t,a,o,n){this.gl=e,this.name=t;const i=this.handle=e.createProgram(),r=Wi(e,e.VERTEX_SHADER,Ki(a,n),t+" (vertex)"),l=Wi(e,e.FRAGMENT_SHADER,Ki(o,n),t+" (fragment)");if(e.attachShader(i,r),e.attachShader(i,l),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))throw new Error(`Program "${t}" failed to link: ${e.getProgramInfoLog(i)}`);e.deleteShader(r),e.deleteShader(l),this.uniforms={};const c=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let h=0;h<c;h++){const p=e.getActiveUniform(i,h),f=p.name.replace(/\[0\]$/,"");this.uniforms[f]={loc:e.getUniformLocation(i,p.name),type:p.type,size:p.size}}this.unit=0}use(){return this.gl.useProgram(this.handle),this.unit=0,this}set(e,t){const a=this.uniforms[e];return a&&T0[a.type](this.gl,a.loc,t,a.size),this}tex(e,t,a=this.gl.TEXTURE_2D){const o=this.uniforms[e];if(!o)return this;const n=this.gl;return n.activeTexture(n.TEXTURE0+this.unit),n.bindTexture(a,t),n.uniform1i(o.loc,this.unit++),this}}function Hl(s,{width:e,height:t,internal:a,format:o,type:n,filter:i=s.NEAREST,wrap:r=s.CLAMP_TO_EDGE,data:l=null}){const c=s.createTexture();return s.bindTexture(s.TEXTURE_2D,c),s.texImage2D(s.TEXTURE_2D,0,a,e,t,0,o,n,l),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,i),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,i),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,r),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,r),c}let tn=class{constructor(e,t,a=!1){this.gl=e,this.spec=t,this.useDepth=a,this.width=0,this.height=0,this.textures=[],this.fbo=null}resize(e,t){const a=this.gl;if(e=Math.max(1,e|0),t=Math.max(1,t|0),e===this.width&&t===this.height)return!1;this.dispose(),this.width=e,this.height=t,this.fbo=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,this.fbo),this.textures=this.spec.map((n,i)=>{const r=n.precise&&a.caps&&a.caps.floatTargets,l=Hl(a,{width:e,height:t,internal:r?a.RGBA32F:a.RGBA16F,format:a.RGBA,type:r?a.FLOAT:a.HALF_FLOAT,filter:n.filter==="nearest"||r?a.NEAREST:a.LINEAR});return a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+i,a.TEXTURE_2D,l,0),l}),this.useDepth&&(this.depth=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,this.depth),a.renderbufferStorage(a.RENDERBUFFER,a.DEPTH_COMPONENT24,e,t),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.RENDERBUFFER,this.depth));const o=a.checkFramebufferStatus(a.FRAMEBUFFER);if(o!==a.FRAMEBUFFER_COMPLETE)throw new Error("Render target incomplete: 0x"+o.toString(16));return a.bindFramebuffer(a.FRAMEBUFFER,null),!0}bind(e=this.textures.length){const t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,this.fbo),t.viewport(0,0,this.width,this.height),t.drawBuffers(this.textures.map((a,o)=>o<e?t.COLOR_ATTACHMENT0+o:t.NONE))}dispose(){const e=this.gl;this.textures.forEach(t=>e.deleteTexture(t)),this.depth&&e.deleteRenderbuffer(this.depth),this.fbo&&e.deleteFramebuffer(this.fbo),this.textures=[],this.depth=null,this.fbo=null}};function E0(s,e,t){s.bindFramebuffer(s.FRAMEBUFFER,null),s.viewport(0,0,e,t)}function En(s){s.drawArrays(s.TRIANGLES,0,3)}Wt("common",`
#define PI 3.14159265
#define TAU 6.2831853
#define saturate(x) clamp(x, 0.0, 1.0)
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) {
vec3 p3 = fract(vec3(p.xyx) * 0.1031);
p3 += dot(p3, p3.yzx + 33.33);
return fract((p3.x + p3.y) * p3.z);
}
vec2 hash22(vec2 p) {
vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
p3 += dot(p3, p3.yzx + 33.33);
return fract((p3.xx + p3.yz) * p3.zy);
}
float hash13(vec3 p3) {
p3 = fract(p3 * 0.1031);
p3 += dot(p3, p3.zyx + 31.32);
return fract((p3.x + p3.y) * p3.z);
}
vec3 hash31(float p) {
vec3 p3 = fract(vec3(p) * vec3(0.1031, 0.1030, 0.0973));
p3 += dot(p3, p3.yzx + 33.33);
return fract((p3.xxy + p3.yzz) * p3.zyx);
}
float vnoise(vec2 p) {
vec2 i = floor(p), f = fract(p);
f = f * f * (3.0 - 2.0 * f);
return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x),
mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
}
float vnoise3(vec3 p) {
vec3 i = floor(p), f = fract(p);
f = f * f * (3.0 - 2.0 * f);
return mix(
mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), f.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), f.x), f.y),
mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), f.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), f.x), f.y),
f.z);
}
float fbm(vec2 p) {
float a = 0.5, s = 0.0;
for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; }
return s / 0.9375;
}
vec2 voronoi(vec2 p) {
vec2 i = floor(p), f = fract(p);
float best = 8.0, id = 0.0;
for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
vec2 g = vec2(float(x), float(y));
vec2 o = hash22(i + g);
float d = length(g + o - f);
if (d < best) { best = d; id = hash12(i + g + 7.7); }
}
return vec2(best, id);
}
vec2 pavers(vec2 p) {
vec2 i = floor(p), f = fract(p);
float f1 = 8.0, f2 = 8.0, id = 0.0;
for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
vec2 g = vec2(float(x), float(y));
float d = length(g + hash22(i + g) * 0.8 + 0.1 - f);
if (d < f1) { f2 = f1; f1 = d; id = hash12(i + g + 7.7); } else if (d < f2) f2 = d;
}
return vec2(f2 - f1, id);
}
mat2 rot2(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float sdSphere(vec3 p, float r) { return length(p) - r; }
float sdEllipsoid(vec3 p, vec3 r) { float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / max(k1, 1e-4); }
float sdBox(vec3 p, vec3 b) { vec3 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0); }
float sdRoundBox(vec3 p, vec3 b, float r) { return sdBox(p, b - r) - r; }
float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
vec3 pa = p - a, ba = b - a;
float h = saturate(dot(pa, ba) / dot(ba, ba));
return length(pa - ba * h) - r;
}
float sdTaper(vec3 p, vec3 a, vec3 b, float ra, float rb) {
vec3 pa = p - a, ba = b - a;
float h = saturate(dot(pa, ba) / dot(ba, ba));
return length(pa - ba * h) - mix(ra, rb, h);
}
float sdCylinder(vec3 p, float r, float h) {
vec2 d = vec2(length(p.xz) - r, abs(p.y - h * 0.5) - h * 0.5);
return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
}
float sdConeUp(vec3 p, float r, float h) {
vec2 w = vec2(length(p.xz), p.y);
vec2 n = normalize(vec2(h, r));
return max(dot(w - vec2(r, 0.0), n), -p.y);
}
float sdTorusY(vec3 p, float R, float r) { return length(vec2(length(p.xz) - R, p.y)) - r; }
vec2 octEncode(vec3 n) {
n /= (abs(n.x) + abs(n.y) + abs(n.z));
vec2 e = n.y >= 0.0 ? n.xz : (1.0 - abs(n.zx)) * vec2(n.x >= 0.0 ? 1.0 : -1.0, n.z >= 0.0 ? 1.0 : -1.0);
return e;
}
vec3 octDecode(vec2 e) {
vec3 n = vec3(e.x, 1.0 - abs(e.x) - abs(e.y), e.y);
float t = max(-n.y, 0.0);
n.x += n.x >= 0.0 ? -t : t;
n.z += n.z >= 0.0 ? -t : t;
return normalize(n);
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`);const An=`
out vec2 vUv;
void main() {
vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
vUv = p;
gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,xa=le.TEX,Nt=le.CHUNK,ve=xa/Nt,Vi=xa/le.CELL,Zi=Nt/le.CELL;class A0{constructor(e,t){this.gl=e,this.world=t;const a=(o,n,i,r)=>Hl(e,{width:o,height:o,internal:n,format:e.RGBA,type:i,filter:r,wrap:e.REPEAT});this.height=a(xa,e.RGBA16F,e.FLOAT,e.LINEAR),this.color=a(xa,e.RGBA8,e.UNSIGNED_BYTE,e.LINEAR),this.mat=a(xa,e.RGBA8,e.UNSIGNED_BYTE,e.LINEAR),this.propsA=a(Vi,e.RGBA16F,e.FLOAT,e.NEAREST),this.propsB=a(Vi,e.RGBA8,e.UNSIGNED_BYTE,e.NEAREST),this.slots=new Array(ve*ve).fill(null),this.maxY=40,this.pending=[]}setWorld(e){this.world=e,this.slots.fill(null)}update(e,t,a=2){const o=Math.floor(e/Nt+.5),n=Math.floor(t/Nt+.5),i=this.pending;i.length=0;let r=-1e9;for(let c=n-ve/2;c<n+ve/2;c++)for(let h=o-ve/2;h<o+ve/2;h++){const p=(c%ve+ve)%ve*ve+(h%ve+ve)%ve,f=this.slots[p];if(f&&f.cx===h&&f.cz===c){f.maxH>r&&(r=f.maxH);continue}i.push({cx:h,cz:c,si:p,d:Math.hypot(h+.5-e/Nt,c+.5-t/Nt)})}i.sort((c,h)=>c.d-h.d);const l=Math.min(a,i.length);for(let c=0;c<l;c++){const h=i[c],p=this.world.chunk(h.cx,h.cz);this.upload(p,h.si),p.maxH>r&&(r=p.maxH)}return this.maxY=r+.5,i.length-l}refresh(e,t){const a=(t%ve+ve)%ve*ve+(e%ve+ve)%ve,o=this.slots[a];o&&o.cx===e&&o.cz===t&&this.upload(this.world.chunk(e,t),a)}upload(e,t){const a=this.gl,o=t%ve,n=t/ve|0,i=(r,l,c,h)=>{a.bindTexture(a.TEXTURE_2D,r),a.texSubImage2D(a.TEXTURE_2D,0,o*l,n*l,l,l,a.RGBA,c,h)};i(this.height,Nt,a.FLOAT,e.height),i(this.color,Nt,a.UNSIGNED_BYTE,e.color),i(this.mat,Nt,a.UNSIGNED_BYTE,e.mat),i(this.propsA,Zi,a.FLOAT,e.propsA),i(this.propsB,Zi,a.UNSIGNED_BYTE,e.propsB),this.slots[t]={cx:e.cx,cz:e.cz,maxH:e.maxH}}bind(e){e.tex("uHeightTex",this.height).tex("uColorTex",this.color).tex("uMatTex",this.mat).tex("uPropTexA",this.propsA).tex("uPropTexB",this.propsB).set("uMaxY",this.maxY)}}Wt("pencil",`
const vec3 PAPER = vec3(0.910, 0.886, 0.831);
const vec3 INK_SEPIA = vec3(0.384, 0.235, 0.118);
const vec3 INK_SOFT = vec3(0.502, 0.376, 0.259);
const vec3 INK_DARK = vec3(0.180, 0.140, 0.150);
const vec3 INK_BLACK = vec3(0.141, 0.137, 0.180);
const vec3 INK_LEAF = vec3(0.180, 0.478, 0.275);
const vec3 INK_WET = vec3(0.227, 0.502, 0.659);
const vec3 P_BUTTER = vec3(0.973, 0.816, 0.361), P_SUN = vec3(0.957, 0.745, 0.243), P_HONEY = vec3(0.910, 0.643, 0.188);
const vec3 P_APRICOT = vec3(0.941, 0.620, 0.290), P_POPPY = vec3(0.878, 0.361, 0.275), P_TAN = vec3(0.886, 0.737, 0.510);
const vec3 P_BARK = vec3(0.690, 0.502, 0.329), P_UMBER = vec3(0.478, 0.243, 0.173), P_CREAM = vec3(0.973, 0.910, 0.745);
const vec3 P_BRICK = vec3(0.737, 0.329, 0.235), P_LEAF = vec3(0.455, 0.659, 0.353), P_GREEN = vec3(0.376, 0.620, 0.329);
const vec3 P_SAGE = vec3(0.588, 0.698, 0.471), P_PINE = vec3(0.455, 0.612, 0.541), P_TEAL = vec3(0.275, 0.588, 0.588);
const vec3 P_SKY = vec3(0.533, 0.706, 0.847), P_SLATE = vec3(0.329, 0.424, 0.612), P_DUSK = vec3(0.259, 0.298, 0.612);
const vec3 P_INDIGO = vec3(0.157, 0.196, 0.502), P_STONE = vec3(0.588, 0.557, 0.518), P_WOOD = vec3(0.871, 0.698, 0.431);
const vec3 P_ROSE = vec3(0.878, 0.439, 0.502), P_PEACH = vec3(0.925, 0.780, 0.690), P_CLAY = vec3(0.820, 0.640, 0.590);
const vec3 P_MUSTARD = vec3(0.886, 0.690, 0.204), P_VERMILION = vec3(0.839, 0.275, 0.204), P_CHARCOAL = vec3(0.290, 0.300, 0.370);
uniform vec4 uPencil;
uniform vec3 uPaperAnchor;
uniform vec3 uPaperRight, uPaperUp, uPaperFwd;
uniform vec3 uPaperRightB, uPaperUpB, uPaperFwdB;
uniform float uPaperMix;
const float SLANT = 1.082;
const float PITCH0 = 1.0 / 64.0;
vec2 pencilLod(float viewDepth) {
float l = max(log2(max(uPencil.x * uPencil.y * viewDepth, 1e-5) / PITCH0), 0.0);
return vec2(floor(l), fract(l));
}
vec2 paperCoords(vec3 worldPos, vec3 right, vec3 up) {
vec3 d = worldPos - uPaperAnchor;
return vec2(dot(d, right), dot(d, up));
}
float pullPressure(float i, float along, vec2 lod, float seed) {
float id = i * exp2(lod.x);
float rh = hash11(id * 0.731 + seed * 57.0);
float pa = vnoise(vec2(along * 0.06, id * 0.37 + seed));
float pb = vnoise(vec2(along * 0.03, id * 0.37 + seed));
float keep = 1.0 - mod(i, 2.0) * smoothstep(0.2, 0.95, lod.y);
return mix(0.82, 1.06, rh) * mix(0.66, 1.12, mix(pa, pb, lod.y)) * keep;
}
float pullWeight(float i, vec2 lod, float seed) {
return mix(0.84, 1.1, hash11(i * exp2(lod.x) * 0.731 + seed * 57.0));
}
float pencilLay(vec2 uv, vec2 lod, float cover, float soft, float ang, float seed) {
if (cover < 0.015) return 0.0;
float pitch = PITCH0 * exp2(lod.x);
float w = lod.y, wide = mix(1.0, 2.0, w);
float tooth = 0.6 * mix(vnoise(uv / (pitch * 0.45) + seed * 3.1), vnoise(uv / (pitch * 0.9) + seed * 3.1), w)
+ 0.4 * mix(vnoise(uv / (pitch * 0.19) + 7.7), vnoise(uv / (pitch * 0.38) + 7.7), w);
vec2 wander = (vec2(vnoise(uv * 1.3 + seed), vnoise(uv * 1.3 + seed + 31.7)) - 0.5) * 0.022;
vec2 dir = vec2(cos(ang), sin(ang));
float along = dot(uv + wander, dir) / pitch;
float across = (dot(uv + wander, vec2(-dir.y, dir.x)) + seed * 0.37) / pitch;
if (soft > 0.5) {
float i0 = floor(across), f = across - i0;
float odd0 = mod(i0, 2.0);
float iE = i0 + odd0, iO = i0 + 1.0 - odd0, iE2 = 2.0 * iO - iE;
float pE = pullWeight(iE, lod, seed), pE2 = pullWeight(iE2, lod, seed);
float pO = mix(pullWeight(iO, lod, seed), 0.5 * (pE + pE2), smoothstep(0.2, 0.95, w));
float t = f * f * (3.0 - 2.0 * f);
float streak = odd0 < 0.5 ? mix(pE, pO, t) : mix(pO, pE, t);
float drift = mix(0.78, 1.12, vnoise(uv * vec2(0.9, 0.9) + dir * dot(uv, dir) * 0.6 + seed * 5.0));
float p = mix(0.36, 1.0, cover) * streak * drift;
return smoothstep(tooth - 0.42, tooth + 0.3, p * 0.86);
}
float i = floor(across + 0.5), fy = across - i;
float rh = hash11(i * exp2(lod.x) * 0.317 + seed * 11.0);
float halfW = 0.5 * mix(0.6, 1.5, cover) * wide * (1.0 - 0.45 * mod(i, 2.0) * w);
float centre = (rh - 0.5) * 0.3 * wide;
float shape = 1.0 - smoothstep(halfW - 0.3 * wide, halfW, abs(fy - centre));
float p = mix(0.45, 1.0, cover) * pullPressure(i, along, lod, seed);
return max(shape, 0.3 * step(0.6, cover)) * smoothstep(tooth - 0.34, tooth + 0.22, p * 0.88);
}
vec3 shadowPencil(vec3 c) {
float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
float sat = (mx - mn) / max(mx, 1e-3);
vec3 deep = mix(c, c * c * 1.15, 0.62);
float warm = saturate((c.r - c.b) * 2.4 - max(c.g - c.r, 0.0) * 6.0);
deep = mix(deep, P_BRICK * (0.62 + 0.45 * mx), warm * 0.5);
float own = mix(smoothstep(0.12, 0.34, sat), smoothstep(0.3, 0.55, sat), warm);
return mix(vec3(0.50, 0.55, 0.69), deep, own);
}
vec3 nightPencil(vec3 c) {
return mix(P_INDIGO * 1.15, c * vec3(0.62, 0.72, 0.95), 0.42);
}
vec3 paperSheet(vec2 px) {
float g = vnoise(px * 0.55) * 0.5 + vnoise(px * 0.13) * 0.3 + hash12(floor(px)) * 0.2;
return PAPER * (1.0 + (g - 0.5) * 0.07);
}
vec3 layOn(vec3 page, vec3 pigment, float density) { return mix(page, pigment * (page / PAPER), density); }
vec3 shadeOn(vec3 page, vec3 pigment, float density) { return page * mix(vec3(1.0), pigment, density); }
vec3 inkOn(vec3 page, vec3 ink, float amount) { return mix(page, ink, amount); }
`);Wt("frame",`
uniform vec3 uCamPos, uCamRight, uCamUp, uCamFwd;
uniform vec2 uTanFov;
uniform vec3 uFocus;
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunDisk, uMoonDisk;
uniform float uNight;
uniform float uGold;
uniform float uCloud;
uniform vec2 uWind;
`);Wt("sky",`
vec3 skyLay(vec3 rd, out float cover, out float ink) {
float h = max(rd.y, 0.0);
ink = 0.0;
vec3 pig = P_SKY;
cover = mix(0.1, 0.5, smoothstep(0.02, 0.5, h));
float low = exp(-h * 6.0);
pig = mix(pig, mix(P_APRICOT, P_ROSE, 0.3), uGold * low * 0.9);
cover = mix(cover, 0.4, uGold * low);
pig = mix(pig, mix(P_INDIGO, P_DUSK, 0.4), uNight);
cover = mix(cover, mix(0.6, 0.86, smoothstep(0.0, 0.5, h)), uNight);
if (rd.y > 0.01) {
vec2 uv = rd.xz / (rd.y + 0.16) * 1.1 + uWind * uTime * 0.012;
float edge = 0.6 - uCloud * 0.28;
float cloud = smoothstep(edge - 0.02, edge + 0.06, fbm(uv)) * smoothstep(0.01, 0.14, rd.y);
cover *= 1.0 - cloud * mix(0.96, 0.5, uNight);
if (uNight > 0.05) {
vec2 sp = rd.xz / (rd.y + 0.35) * 42.0;
vec2 cell = floor(sp);
float star = hash12(cell);
vec2 so = hash22(cell + 3.1) - 0.5;
cover *= 1.0 - smoothstep(0.1, 0.04, length(fract(sp) - 0.5 - so * 0.6)) * step(0.8, star) * uNight;
}
}
cover *= 1.0 - smoothstep(0.9984, 0.9990, dot(rd, uSunDisk)) * (1.0 - uNight) * step(0.0, rd.y);
float md = dot(rd, uMoonDisk);
float moon = smoothstep(0.9986, 0.9991, md) * (1.0 - 0.9 * smoothstep(0.9986, 0.9991, dot(rd, normalize(uMoonDisk + vec3(0.022, 0.013, 0.0)))));
cover *= 1.0 - moon * uNight;
vec2 az = normalize(rd.xz + 1e-5);
float r1 = 0.02 + 0.1 * fbm(az * 2.2 + 4.0);
float r2 = 0.01 + 0.06 * fbm(az * 3.6 + 11.0);
float m1 = smoothstep(r1 + 0.002, r1, rd.y), m2 = smoothstep(r2 + 0.002, r2, rd.y);
vec3 far1 = mix(P_SKY, P_SAGE, 0.4), far2 = mix(P_SAGE, P_PINE, 0.45);
far1 = mix(far1, nightPencil(far1), uNight); far2 = mix(far2, nightPencil(far2), uNight);
pig = mix(pig, far1, m1); cover = mix(cover, mix(0.26, 0.6, uNight), m1);
pig = mix(pig, far2, m2); cover = mix(cover, mix(0.36, 0.72, uNight), m2);
ink = max(smoothstep(0.003, 0.0, abs(rd.y - r1)), smoothstep(0.003, 0.0, abs(rd.y - r2))) * 0.3;
float mist = smoothstep(-0.005, 0.03, rd.y);
cover *= mist; ink *= mist;
return pig;
}
`);Wt("lighting",`
struct Surf { vec3 albedo; float cover; float ink; float soft; float solid; float glow; float wrap; float leafy; float moss; float occ; };
Surf newSurf() { return Surf(P_STONE, 0.8, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0); }
uniform vec4 uLightPos[MAX_LIGHTS];
uniform vec3 uLightCol[MAX_LIGHTS];
uniform int uLightCount;
float gSun = 1.0;
float gPen = 0.02;
float penLine(float d) { return 1.0 - smoothstep(gPen * 0.55, gPen * 1.15, abs(d)); }
float lightPool(vec3 p, vec3 N) {
float acc = 0.0;
for (int i = 0; i < MAX_LIGHTS; i++) {
if (i >= uLightCount) break;
vec3 d = uLightPos[i].xyz - p;
float r = uLightPos[i].w, d2 = dot(d, d);
if (d2 < r * r) {
float att = 1.0 - d2 / (r * r);
float nl = dot(N, d * inversesqrt(d2 + 1e-4)) * 0.5 + 0.5;
acc += uLightCol[i].r * att * att * mix(0.5, 1.0, nl);
}
}
return saturate(acc);
}
float shadeAmount(Surf s, vec3 N, float shadow, float ao) {
float ndl = dot(N, uSunDir);
float i = saturate((ndl + s.wrap) / (1.0 + s.wrap)) * shadow;
float lit = 0.45 * smoothstep(0.015, 0.075, i) + 0.55 * smoothstep(0.3, 0.38, i);
float sh = max(1.0 - lit, (1.0 - ao) * 0.85);
return max(sh, (1.0 - gSun) * 0.9);
}
float sphereShadow(vec3 ro, vec3 rd, vec4 sph, float k) {
vec3 oc = ro - sph.xyz;
float b = dot(oc, rd);
float c = dot(oc, oc) - sph.w * sph.w;
float h = b * b - c;
return (b > 0.0) ? step(-0.0001, c) : smoothstep(0.0, 1.0, h * k / b);
}
`);Wt("terrain",`
uniform sampler2D uHeightTex;
uniform sampler2D uColorTex;
uniform sampler2D uMatTex;
uniform sampler2D uPropTexA;
uniform sampler2D uPropTexB;
uniform float uMaxY;
const float INV_T = 1.0 / WORLD_TEX;
vec4 hSample(vec2 xz) { return textureLod(uHeightTex, (xz + 0.5) * INV_T, 0.0); }
float hAt(vec2 xz) { return textureLod(uHeightTex, (xz + 0.5) * INV_T, 0.0).r; }
vec3 terrainNormal(vec2 xz) {
const float e = 0.7;
return normalize(vec3(hAt(xz - vec2(e, 0.0)) - hAt(xz + vec2(e, 0.0)), 2.0 * e,
hAt(xz - vec2(0.0, e)) - hAt(xz + vec2(0.0, e))));
}
bool cellProp(ivec2 cell, out Prop pr) {
ivec2 tc = cell & (CELLS - 1);
vec4 a = texelFetch(uPropTexA, tc, 0);
pr.type = int(a.w + 0.5);
if (pr.type == 0) return false;
vec4 b = texelFetch(uPropTexB, tc, 0);
vec2 c = (vec2(cell) + 0.5) * CELL + a.xy;
pr.base = vec3(c.x, a.z, c.y);
pr.rot = b.x * TAU; pr.scale = b.y * 2.0; pr.seed = b.z; pr.pal = b.w * 255.0;
return true;
}
mat2 propRot(Prop pr) { return rot2(pr.rot); }
vec3 toProp(vec3 p, Prop pr, mat2 r) { vec3 q = p - pr.base; q.xz = r * q.xz; return q / pr.scale; }
float cellExit(vec2 xz, vec2 dir) {
vec2 f = fract(xz / CELL);
vec2 e = mix(f, 1.0 - f, step(0.0, dir)) * CELL / (abs(dir) + 1e-5);
return min(e.x, e.y) + 0.02;
}
struct Hit { float t; int kind; float mat; Prop pr; ivec2 cell; };
bool gReveal = false;
float gRevealT = 0.0;
void marchScene(vec3 ro, vec3 rd, float tMin, float tMax, out Hit hit) {
hit.kind = 0; hit.t = tMax; hit.mat = 0.0; hit.cell = ivec2(0);
float t = tMin, tPrev = tMin;
ivec2 last = ivec2(-99999);
bool has = false;
Prop pr; mat2 pm;
for (int i = 0; i < MARCH_STEPS; i++) {
vec3 p = ro + rd * t;
float above = p.y - hAt(p.xz);
float eps = 0.0016 * t + 0.003;
if (above < eps) {
float a = tPrev, b = t;
for (int k = 0; k < 5; k++) {
float m = 0.5 * (a + b);
vec3 q = ro + rd * m;
if (q.y - hAt(q.xz) < eps) b = m; else a = m;
}
hit.t = b; hit.kind = 1;
return;
}
float d;
if (above < PROP_HMAX) {
d = above * 0.5;
ivec2 cell = ivec2(floor(p.xz / CELL));
if (cell != last) { last = cell; has = cellProp(cell, pr); if (has) pm = propRot(pr); }
if (has) {
float m;
float dp = propSdf(toProp(p, pr, pm), pr, m) * pr.scale;
if (dp < eps) {
if (!(gReveal && t < gRevealT && propSeeThrough(pr.type, m))) {
hit.t = t; hit.kind = 2; hit.mat = m; hit.pr = pr; hit.cell = cell;
return;
}
dp = 0.3;
}
d = min(d, dp);
}
d = min(d, cellExit(p.xz, rd.xz));
} else {
d = (above - PROP_HMAX) * 0.5 + 0.35;
}
tPrev = t;
t += max(d, 0.02);
if (t > tMax) break;
}
}
float shadowMarch(vec3 p, vec3 L) {
float res = 1.0, t = 0.1;
ivec2 last = ivec2(-99999);
bool has = false;
Prop pr; mat2 pm;
for (int i = 0; i < SHADOW_STEPS; i++) {
vec3 q = p + L * t;
float above = q.y - hAt(q.xz);
if (above < -0.03) return 0.0;
float d = above * 0.6 + 0.06;
if (t > 1.5) res = min(res, 16.0 * above / t);
if (above < PROP_HMAX) {
ivec2 cell = ivec2(floor(q.xz / CELL));
if (cell != last) { last = cell; has = cellProp(cell, pr); if (has) pm = propRot(pr); }
if (has) {
float m;
float dp = propSdf(toProp(q, pr, pm), pr, m) * pr.scale;
if (dp < 0.01) return 0.0;
res = min(res, 11.0 * dp / t);
d = min(d, dp);
}
d = min(d, cellExit(q.xz, L.xz));
}
t += clamp(d, 0.07, 5.0);
if (res < 0.02 || q.y > uMaxY || t > 46.0) break;
}
return saturate(res);
}
float cloudShadow(vec2 xz) {
float d = fbm(xz * 0.011 + uWind * uTime * 0.02);
float edge = 0.66 - uCloud * 0.3;
return 1.0 - 0.3 * smoothstep(edge - 0.08, edge + 0.08, d) * (1.0 - uNight * 0.6);
}
`);Wt("ground",`
float gGrass = 0.0;
void groundSurf(vec3 p, float t, inout vec3 N, out Surf s, out float canopy) {
s = newSurf();
vec2 uv = (p.xz + 0.5) * INV_T;
vec4 ct = textureLod(uColorTex, uv, 0.0);
vec4 mt = textureLod(uMatTex, uv, 0.0);
vec4 hs = textureLod(uHeightTex, uv, 0.0);
canopy = hs.g;
float grass = mt.r, sand = mt.g, snow = mt.b, rock = mt.a, path = ct.a;
float lod = smoothstep(85.0, 24.0, t);
vec3 col = ct.rgb;
float swatch = fbm(p.xz * 0.07);
float swatch2 = fbm(p.xz * 0.023 + 40.0);
col = mix(col, mix(col, P_BUTTER, 0.42), smoothstep(0.5, 0.78, swatch2) * grass * 0.75);
col = mix(col, mix(col, P_PINE, 0.5), smoothstep(0.45, 0.2, swatch2) * grass * 0.6);
s.soft = 1.0;
s.cover = mix(0.4, 0.68, swatch) * mix(0.75, 1.0, grass);
gGrass = grass * lod;
float fl = hs.b * grass * lod;
if (fl > 0.02) {
vec2 fv = voronoi(p.xz * 1.9 + 31.0);
float bloom = smoothstep(0.14, 0.1, fv.x) * step(1.0 - fl * 0.3, fract(fv.y * 3.7));
col = mix(col, fv.y < 0.66 ? P_ROSE : P_SUN, bloom);
s.cover = mix(s.cover, fv.y < 0.33 ? 0.0 : 0.95, bloom);
s.ink = max(s.ink, smoothstep(0.04, 0.02, fv.x) * step(fv.y, 0.33) * bloom * 0.7);
gGrass *= 1.0 - bloom;
}
if (path > 0.03) {
float cob = smoothstep(0.6, 0.85, path);
float on = smoothstep(0.03, 0.3, path);
float pf = mix(2.4, 1.2, cob);
vec2 pv = pavers(p.xz * pf);
float joint = penLine(0.5 * pv.x / pf);
vec3 dirt = mix(P_TAN, P_BARK, 0.25 * pv.y);
float dirtCover = mix(0.16, 0.34, swatch);
float dirtInk = joint * step(0.82, pv.y) * 0.55;
float tone = fract(pv.y * 7.31);
vec3 stone = tone < 0.4 ? P_PEACH : (tone < 0.75 ? P_CLAY : mix(P_STONE, P_CREAM, 0.5));
float stoneCover = mix(0.36, 0.8, fract(pv.y * 3.17));
col = mix(col, mix(dirt, stone, cob), on);
s.cover = mix(s.cover, mix(dirtCover, stoneCover, cob), on);
s.ink = max(s.ink, mix(dirtInk, joint * 0.8, cob) * on * mix(0.4, 1.0, lod));
gGrass *= 1.0 - smoothstep(0.08, 0.35, path);
}
if (sand > 0.04) {
vec2 sv = voronoi(p.xz * 3.1);
col = mix(col, mix(P_TAN, P_CREAM, 0.45), sand);
s.cover = mix(s.cover, 0.14 + 0.3 * hs.a + 0.1 * swatch, sand);
s.ink = max(s.ink, smoothstep(0.07, 0.035, sv.x) * step(0.8, sv.y) * 0.5 * sand * lod);
}
if (rock > 0.04) {
float strata = vnoise(vec2(p.y * 3.2 + vnoise(p.xz * 0.5) * 3.0, dot(p.xz, vec2(0.4, 0.3))));
col = mix(col, uRockCol, rock * 0.85);
s.cover = mix(s.cover, mix(0.5, 0.78, strata), rock);
s.ink = max(s.ink, smoothstep(0.05, 0.0, abs(fract(strata * 3.0) - 0.5)) * 0.6 * rock * lod);
N = normalize(N + vec3(strata - 0.5, 0.0, 0.5 - strata) * 0.5 * rock);
}
if (snow > 0.04) {
float drift = vnoise(vec2(dot(p.xz, vec2(0.8, 0.6)) * 0.22, dot(p.xz, vec2(-0.6, 0.8)) * 1.3));
col = mix(col, mix(P_SKY, P_SLATE, 0.2), snow);
s.cover = mix(s.cover, 0.015 + 0.13 * smoothstep(0.5, 0.15, drift * 0.6 + swatch * 0.6), snow);
}
s.albedo = col;
}
`);const q0=`
in vec2 vUv;
layout(location = 0) out vec4 oLay;
layout(location = 1) out vec4 oGbuf;
layout(location = 2) out vec4 oMark;
layout(location = 3) out vec4 oSheet;
uniform vec3 uRockCol;
uniform vec3 uLeafPal[12];
uniform vec4 uCasters[MAX_CASTERS];
uniform int uCasterCount;
uniform vec4 uReveal;
uniform float uPen;
float gSnow = 0.0;
#include <common>
#include <frame>
#include <pencil>
#include <lighting>
#include <props>
#include <terrain>
#include <ground>
#include <sky>
float casterShadow(vec3 p) {
float s = 1.0;
for (int i = 0; i < MAX_CASTERS; i++) {
if (i >= uCasterCount) break;
s = min(s, sphereShadow(p, uSunDir, uCasters[i], 4.0));
}
return s;
}
float casterContact(vec3 p) {
float o = 0.0;
for (int i = 0; i < MAX_CASTERS; i++) {
if (i >= uCasterCount) break;
vec4 c = uCasters[i];
float flat_ = 1.0 - smoothstep(0.35 * c.w, 1.15 * c.w, length(p.xz - c.xz));
o = max(o, flat_ * (1.0 - smoothstep(0.0, 1.3 * c.w, abs(p.y - (c.y - c.w)))));
}
return o;
}
vec3 propNormal(vec3 q, Prop pr) {
const vec2 e = vec2(1.0, -1.0) * 0.012;
float m;
return normalize(e.xyy * propSdf(q + e.xyy, pr, m) + e.yyx * propSdf(q + e.yyx, pr, m) +
e.yxy * propSdf(q + e.yxy, pr, m) + e.xxx * propSdf(q + e.xxx, pr, m));
}
void lightSurf(inout Surf s, vec3 p, vec3 N, float shadow, float ao, out float shade) {
shade = shadeAmount(s, N, shadow, ao * s.occ);
float facing = smoothstep(0.55, 0.95, dot(N, uSunDir)) * (1.0 - shade);
s.cover *= 1.0 - 0.28 * facing;
float pool = lightPool(p, N);
s.cover *= (1.0 - 0.88 * max(pool, s.glow));
shade *= (1.0 - max(pool, s.glow));
s.albedo = mix(s.albedo, nightPencil(s.albedo), uNight * (1.0 - pool));
s.cover = mix(s.cover, min(1.0, s.cover * 1.22 + 0.08 * step(0.02, s.cover)), uNight * (1.0 - pool) * (1.0 - s.glow));
}
void main() {
vec2 ndc = vUv * 2.0 - 1.0;
vec3 ro = uCamPos;
vec3 rd = normalize(uCamFwd + uCamRight * (ndc.x * uTanFov.x) + uCamUp * (ndc.y * uTanFov.y));
vec2 oc = ro.xz - uFocus.xz;
float qa = dot(rd.xz, rd.xz), qb = dot(oc, rd.xz), qc = dot(oc, oc) - VIEW_DIST * VIEW_DIST;
float disc = qb * qb - qa * qc;
float tMax = (qa > 1e-6 && disc > 0.0) ? min((-qb + sqrt(disc)) / qa, 420.0) : 420.0;
float tMin = 0.05;
if (ro.y > uMaxY) tMin = rd.y < 0.0 ? (uMaxY - ro.y) / rd.y : tMax;
vec2 fromHero = (ndc - uReveal.xy) * vec2(uTanFov.x / uTanFov.y, 1.0);
gReveal = length(fromHero) < uReveal.z * (0.86 + 0.28 * vnoise(vUv * 26.0));
gRevealT = uReveal.w - 0.7;
Hit hit;
hit.kind = 0; hit.t = tMax; hit.mat = 0.0; hit.cell = ivec2(0);
if (tMin < tMax) marchScene(ro, rd, tMin, tMax, hit);
float tw = (rd.y < -1e-4 && ro.y > SEA) ? (SEA - ro.y) / rd.y : 1e9;
bool wet = tw < hit.t;
Surf s = newSurf();
vec3 N = vec3(0.0, 1.0, 0.0);
float depth = hit.t, id = 0.0, shade = 0.0, grass = 0.0, kind = 0.0;
vec2 sheet = vec2(8.0);
if (hit.kind == 0 && !wet) {
float skyInk;
s.albedo = skyLay(rd, s.cover, skyInk);
s.ink = skyInk;
kind = 1.0;
depth = 9000.0;
id = -1.0;
} else {
vec3 p = ro + rd * hit.t;
gPen = max(hit.t * uPen, 0.004);
if (hit.kind == 1) {
N = terrainNormal(p.xz);
vec3 Nd = N;
float canopy;
groundSurf(p, hit.t, Nd, s, canopy);
float sh = wet ? 1.0 : shadowMarch(p + N * 0.05, uSunDir);
gSun = cloudShadow(p.xz);
sh = min(sh, casterShadow(p + N * 0.03));
float ao = (1.0 - 0.3 * canopy) * (1.0 - 0.55 * casterContact(p));
lightSurf(s, p, Nd, sh, ao, shade);
grass = gGrass;
kind = s.soft;
id = 0.02;
sheet = vec2(dot(rd, uPaperFwd), dot(rd, uPaperFwdB)) * hit.t;
} else if (hit.kind == 2) {
mat2 pm = propRot(hit.pr);
vec3 q = toProp(p, hit.pr, pm);
vec3 n = propNormal(q, hit.pr);
vec2 buv = (hit.pr.base.xz + 0.5) * INV_T;
vec4 bm = textureLod(uMatTex, buv, 0.0);
gSnow = bm.b;
propMat(q, hit.mat, hit.pr, s);
vec3 ng = n;
if (s.leafy > 0.5) {
vec3 j = vec3(vnoise3(q * 2.6 + 1.7), vnoise3(q * 2.6 + 5.3), vnoise3(q * 2.6 + 9.1)) - 0.5;
n = normalize(n + j * 1.1 + vec3(0.0, 0.22, 0.0));
}
if (s.moss > 0.0) {
float mossy = smoothstep(0.55, 0.8, n.y) * s.moss * max(bm.r, bm.b);
s.albedo = mix(s.albedo, mix(textureLod(uColorTex, buv, 0.0).rgb, P_SAGE, 0.3), mossy);
}
mat2 back = transpose(pm);
N = vec3(back * n.xz, n.y).xzy;
vec3 Ng = vec3(back * ng.xz, ng.y).xzy;
gSun = cloudShadow(p.xz);
float sh = shadowMarch(p + Ng * 0.08, uSunDir);
float open = saturate(propSdf(q + ng * 0.4, hit.pr, hit.mat) / 0.4);
float ao = (0.6 + 0.4 * saturate(q.y * 0.5)) * mix(0.5, 1.0, open);
lightSurf(s, p, N, sh, ao, shade);
kind = s.soft;
id = 0.1 + 0.9 * hash12(floor(hit.pr.base.xz * 2.0 + 0.5));
vec3 stand = hit.pr.base + vec3(0.0, 1.5 * hit.pr.scale, 0.0) - ro;
sheet = max(vec2(dot(stand, uPaperFwd), dot(stand, uPaperFwdB)), 1.0);
} else {
s.albedo = P_SLATE; s.cover = 0.7;
}
if (wet) {
vec3 wp = ro + rd * tw;
float depthV = max(SEA - hAt(wp.xz), 0.0);
float k = saturate(depthV / 3.0);
float wob = vnoise(wp.xz * 1.3 + uTime * 0.2);
float lip = 1.0 - smoothstep(0.04, 0.14 + 0.1 * wob, depthV);
float band = smoothstep(0.72, 0.9, sin(depthV * 11.0 - uTime * 1.6 + wob * 4.0));
band *= (1.0 - smoothstep(0.3, 1.0, depthV)) * step(0.35, wob + 0.15);
float foam = saturate(lip + band * 0.7);
vec3 water = mix(P_SKY, mix(P_TEAL, P_SLATE, 0.45), k);
s.albedo = mix(mix(s.albedo, water, saturate(0.45 + depthV * 0.9)), nightPencil(water), uNight);
s.cover = mix(0.32, 0.72, k) * (1.0 - foam) * mix(1.0, 1.15, uNight);
s.ink = 0.0;
shade = (1.0 - cloudShadow(wp.xz)) * 0.6 * (1.0 - foam);
N = vec3(0.0, 1.0, 0.0);
depth = tw; p = wp; id = 0.05; grass = 0.0;
sheet = vec2(dot(rd, uPaperFwd), dot(rd, uPaperFwdB)) * tw;
kind = 2.0 - foam;
}
float thin = 1.0 - 0.42 * smoothstep(26.0, 100.0, depth);
float edge = 1.0 - smoothstep(VIEW_DIST * 0.66, VIEW_DIST * 0.97, length(p.xz - uFocus.xz));
s.cover *= thin * edge;
shade *= thin * edge;
s.ink *= mix(1.0, 0.55, smoothstep(26.0, 100.0, depth)) * edge;
grass *= edge;
id = edge < 0.03 ? -1.0 : id;
}
oLay = vec4(s.albedo, s.cover);
oGbuf = vec4(octEncode(N), depth, id);
oMark = vec4(shade, s.ink, grass, kind);
oSheet = vec4(sheet, 0.0, 1.0);
}
`,L0={high:{MARCH_STEPS:120,SHADOW_STEPS:28},low:{MARCH_STEPS:84,SHADOW_STEPS:12}};class R0{constructor(e){this.gl=e,this.programs={}}program(e){return this.programs[e]||(this.programs[e]=new Aa(this.gl,"world:"+e,An,q0,L0[e]))}render(e,t,a,o,n){const i=this.gl,r=this.program(n).use();e.bind(),i.disable(i.DEPTH_TEST),i.disable(i.BLEND),o(r),a.bind(r),r.set("uCasters",t.casters).set("uCasterCount",t.casterCount),r.set("uPen",2*t.camera.tan[1]/e.height*1.3),En(i)}}const di=new Map,Ys=24;function nt(s){return di.set(s.id,s),s}const $0=`
layout(location = 0) in vec4 iPosScale;
layout(location = 1) in vec4 iPose;
layout(location = 2) in vec4 iLook;
layout(location = 3) in vec4 iColA;
layout(location = 4) in vec4 iColB;
layout(location = 5) in vec4 iColC;
uniform mat4 uViewProj;
uniform vec3 uCamRight, uCamUp;
uniform vec2 uBound;
out vec3 vWorld;
flat out vec4 vPosScale, vPose, vLook, vColA, vColB, vColC;
void main() {
vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
float s = iPosScale.w;
vec3 c = iPosScale.xyz + vec3(0.0, uBound.x * s, 0.0);
vec3 wp = c + (uCamRight * corner.x + uCamUp * corner.y) * (uBound.y * s * 1.22 + 0.12);
vWorld = wp;
vPosScale = iPosScale; vPose = iPose; vLook = iLook; vColA = iColA; vColB = iColB; vColC = iColC;
gl_Position = uViewProj * vec4(wp, 1.0);
}
`,I0=s=>`
in vec3 vWorld;
flat in vec4 vPosScale, vPose, vLook, vColA, vColB, vColC;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oAux;
uniform vec2 uBound;
uniform float uFar, uPixel;
#include <common>
#include <frame>
#include <pencil>
#include <lighting>
vec4 ePose, eLook;
vec3 eColA, eColB, eColC;
float eMove, eExtra, eSpare;
${s.glsl}
vec3 entNormal(vec3 p) {
const vec2 e = vec2(1.0, -1.0) * 0.006;
float m;
return normalize(e.xyy * entMap(p + e.xyy, m) + e.yyx * entMap(p + e.yyx, m) +
e.yxy * entMap(p + e.yxy, m) + e.xxx * entMap(p + e.xxx, m));
}
void main() {
ePose = vec4(vPose.yzw, vColA.w); eLook = vLook;
eColA = vColA.rgb; eColB = vColB.rgb; eColC = vColC.rgb;
eMove = vColA.w; eExtra = vColB.w; eSpare = vColC.w;
float scale = vPosScale.w;
mat2 R = rot2(vPose.x);
vec3 rdW = normalize(vWorld - uCamPos);
vec3 lo = (uCamPos - vPosScale.xyz) / scale;
lo.xz = R * lo.xz;
vec3 ld = rdW;
ld.xz = R * ld.xz;
vec3 oc = lo - vec3(0.0, uBound.x, 0.0);
float b = dot(oc, ld), h = b * b - (dot(oc, oc) - uBound.y * uBound.y * 1.21);
if (h < 0.0) discard;
h = sqrt(h);
float t = max(-b - h, 0.0), tEnd = -b + h;
entPose();
float pix = uPixel / scale;
float mat = 0.0, minD = 1e3, tEdge = t, inner = 0.0;
bool hit = false;
float w = max(OUTLINE_PX * pix * t, 0.03);
for (int i = 0; i < ${s.steps||56}; i++) {
float d = entMap(lo + ld * t, mat);
if (d < 0.5 * pix * t) { hit = true; break; }
if (d < minD) { minD = d; tEdge = t; }
else if (minD < w * 0.6 && d > minD + w * 0.5) inner = max(inner, smoothstep(w * 0.6, w * 0.25, minD));
t += d * 0.92;
if (t > tEnd) break;
}
vec3 pe = lo + ld * tEdge;
float press = mix(0.72, 1.0, vnoise(pe.xy * 5.0 + eLook.x * 31.0));
float contour = hit ? 0.0 : smoothstep(w, w * 0.5, minD);
float again = hit ? 0.0 : smoothstep(1.85 * w, 1.65 * w, minD) * smoothstep(1.2 * w, 1.35 * w, minD)
* step(0.76, vnoise(pe.xy * 1.6 + eLook.x * 9.0)) * ${(s.again??.3).toFixed(2)};
float edge = max(max(contour, inner) * press, again);
if (!hit && edge < 0.02) discard;
float flags = eLook.w;
bool hover = mod(flags, 4.0) >= 2.0;
vec3 ink = hover ? P_VERMILION * 0.85 : INK_DARK;
vec3 col = ink;
float alpha = edge, tOut = tEdge, lineOut = edge;
if (hit) {
vec3 p = lo + ld * t;
vec3 n = entNormal(p);
Surf s = newSurf();
gPen = max(pix * t * 1.5 * uPencil.w, 0.006);
entSurf(p, mat, s);
mat2 back = transpose(R);
vec3 N = vec3(back * n.xz, n.y).xzy;
vec3 wp = uCamPos + rdW * (t * scale);
float shade = max(smoothstep(0.2, -0.45, N.y) * 0.85, (1.0 - eLook.z) * 0.75) * s.occ;
float pool = lightPool(wp, N);
float lift = max(s.glow, eLook.y);
vec3 pig = mix(s.albedo, nightPencil(s.albedo), uNight * (1.0 - max(pool, s.glow)) * 0.8);
float cover = s.cover * (1.0 - 0.9 * lift);
shade *= (1.0 - lift) * (1.0 - 0.5 * pool);
float sheet = max(dot(vPosScale.xyz - uCamPos, uCamFwd), 0.5);
vec3 rel = uCamPos + rdW * (sheet / dot(rdW, uCamFwd)) - vPosScale.xyz;
vec2 boil = (hash22(vec2(uPencil.z, eLook.x * 91.0)) - 0.5) * 0.01;
vec2 uv = vec2(dot(rel, uCamRight), dot(rel, uCamUp)) + vec2(eLook.x * 7.3, eLook.x * 3.1) + boil;
vec2 lod = pencilLod(sheet);
vec3 page = paperSheet(gl_FragCoord.xy);
float m1 = mix(pencilLay(uv, lod, cover, s.soft, SLANT, eLook.x), step(0.02, cover), s.solid);
col = layOn(page, pig, m1);
float m2 = mix(pencilLay(uv, lod, shade * 0.8, 0.0, SLANT - 0.105, eLook.x + 5.0), pencilLay(uv, lod, shade * 0.8, 1.0, SLANT - 0.105, eLook.x + 5.0), 0.5) * (1.0 - s.solid);
col = shadeOn(col, shadowPencil(pig), m2);
float marks = max(inner * press, smoothstep(0.25, 0.5, s.ink) * 0.85);
col = inkOn(col, ink, marks);
alpha = 1.0; tOut = t; lineOut = marks;
}
float tw = tOut * scale;
oColor = vec4(col * alpha, alpha);
oAux = vec4(tw, mod(flags, 2.0), hit ? lineOut * 0.5 : edge, 1.0);
gl_FragDepth = clamp(tw / uFar, 0.0, 0.9999);
}
`;class D0{constructor(e){this.gl=e,this.programs=new Map,this.vao=e.createVertexArray(),this.vbo=e.createBuffer(),this.capacity=0,e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.vbo);for(let t=0;t<6;t++)e.enableVertexAttribArray(t),e.vertexAttribPointer(t,4,e.FLOAT,!1,Ys*4,t*16),e.vertexAttribDivisor(t,1);e.bindVertexArray(null)}program(e){let t=this.programs.get(e);if(!t){const a=di.get(e);if(!a)throw new Error(`Unknown archetype "${e}"`);t=new Aa(this.gl,"entity:"+e,$0,I0(a),{OUTLINE_PX:"1.6"}),t.def=a,a.init?.(this.gl),this.programs.set(e,t)}return t}render(e,t,a,o){const n=this.gl;e.bind(),n.clearColor(0,0,0,0),n.clearDepth(1),n.depthMask(!0),n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.bindVertexArray(this.vao),n.bindBuffer(n.ARRAY_BUFFER,this.vbo);for(const[i,r]of a){if(!r.count)continue;const l=this.program(i).use();o(l),l.set("uTime",t.timeTwos),l.set("uViewProj",t.camera.viewProj).set("uBound",[l.def.boundY,l.def.boundR]),l.set("uFar",t.far).set("uPixel",2*t.camera.tan[1]/e.height),l.def.bind?.(l,n);const c=r.count*Ys*4;c>this.capacity&&(this.capacity=c*2,n.bufferData(n.ARRAY_BUFFER,this.capacity,n.DYNAMIC_DRAW)),n.bufferSubData(n.ARRAY_BUFFER,0,r.data,0,r.count*Ys),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,r.count)}n.bindVertexArray(null),n.disable(n.DEPTH_TEST),n.disable(n.BLEND)}}const Po=[],Nl=new Map,wa=16;function fe(s,e){const t={id:s,type:Po.length,glsl:e};return Po.push(t),Nl.set(s,t),t}const H0=s=>Nl.get(s).type,N0=`
layout(location = 0) in vec4 iPosSize;
layout(location = 1) in vec4 iParams;
layout(location = 2) in vec4 iColor;
layout(location = 3) in vec4 iMore;
uniform mat4 uViewProj;
uniform vec3 uCamPos, uCamRight, uCamUp;
uniform float uFar;
out vec2 vUv;
out float vT;
out vec3 vWorld;
flat out vec4 vParams, vColor, vMore, vPosSize;
#include <common>
void main() {
vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
vec3 wp;
if (iMore.x > 1.5) {
float cp = cos(iMore.w);
vec3 ax = vec3(sin(iParams.w) * cp, sin(iMore.w), cos(iParams.w) * cp);
vec3 side = cross(ax, uCamPos - iPosSize.xyz);
side = length(side) > 1e-4 ? normalize(side) : uCamRight;
wp = iPosSize.xyz + (side * corner.x + ax * corner.y * iMore.y) * iPosSize.w;
} else {
vec2 c = rot2(iParams.w) * (corner * (iMore.x > 0.5 ? vec2(1.35, 1.35 * iMore.y) : vec2(1.0)));
wp = iMore.x > 0.5
? iPosSize.xyz + vec3(c.x, 0.0, c.y) * iPosSize.w
: iPosSize.xyz + (uCamRight * c.x + uCamUp * c.y * iMore.y) * iPosSize.w;
}
vUv = corner; vParams = iParams; vColor = iColor; vMore = iMore; vPosSize = iPosSize; vWorld = wp;
gl_Position = uViewProj * vec4(wp, 1.0);
vT = length(wp - uCamPos);
gl_Position.z = (clamp(vT / uFar, 0.0, 0.999) * 2.0 - 1.0) * gl_Position.w;
}
`,F0=()=>`
in vec2 vUv;
in float vT;
in vec3 vWorld;
flat in vec4 vParams, vColor, vMore, vPosSize;
layout(location = 0) out vec4 oColor;
uniform sampler2D uGbuf;
uniform vec2 uInvRes;
uniform vec3 uCamPos;
uniform float uTime, uDpr;
#include <common>
const vec3 FX_PAPER = vec3(0.910, 0.886, 0.831);
const vec3 FX_INK = vec3(0.384, 0.235, 0.118);
float gPx = 0.01;
vec2 gPx2 = vec2(0.01);
float pen(float d) { return 1.0 - smoothstep(1.1 * gPx, 2.1 * gPx, abs(d)); }
float body(float d) { return 1.0 - smoothstep(-gPx, gPx, d); }
vec4 mark(vec3 c, float a) { return vec4(c * a, a); }
vec4 over(vec4 top, vec4 under) { return top + under * (1.0 - top.a); }
float hatch(vec2 uv, float seed) {
float s = dot(uv, vec2(-0.883, 0.469)) / (4.2 * gPx);
return smoothstep(0.3, 0.5, 0.5 + 0.5 * sin(s * 6.2832)) * (0.75 + 0.25 * hash12(floor(uv / (2.0 * gPx)) + seed));
}
float wobbly(vec2 uv, float seed) {
float a = atan(uv.y, uv.x);
return length(uv) * (1.0 - 0.035 * sin(a * 3.0 + seed * 20.0) - 0.02 * sin(a * 7.0 + seed * 9.0));
}
${Po.map(s=>s.glsl).join(`
`)}
void main() {
float sceneT = texture(uGbuf, gl_FragCoord.xy * uInvRes).z;
float soft = saturate((sceneT - vT) * 1.6 + 0.7);
vec2 uv = vUv;
if (vMore.x > 0.5 && vMore.x < 1.5) {
vec3 at = uCamPos + normalize(vWorld - uCamPos) * sceneT;
vec2 d = at.xz - vPosSize.xz;
if (abs(at.y - vPosSize.y) > 0.9 + 0.6 * length(d)) discard;
float c = cos(vParams.w), s = sin(vParams.w);
uv = vec2(c * d.x - s * d.y, s * d.x + c * d.y) / (vPosSize.w * vec2(1.0, vMore.y));
if (max(abs(uv.x), abs(uv.y)) > 1.0) discard;
soft = 1.0;
}
if (soft <= 0.0) discard;
gPx2 = min(fwidth(uv) * uDpr, vec2(0.12));
gPx = min(length(gPx2) * 0.7, 0.09);
float steps = max(vMore.z * 12.0, 2.0);
float life = floor(vParams.y * steps) / steps;
vec4 c = vec4(0.0);
switch (int(vParams.x + 0.5)) {
${Po.map(s=>`    case ${s.type}: c = fx_${s.id}(uv, life, vParams.z, vColor); break;`).join(`
`)}
  }
  c *= step(0.5, soft);
  if (c.a < 0.01) discard;
  oColor = c;
}
`;fe("mote",`
vec4 fx_mote(vec2 uv, float life, float seed, vec4 col) {
float show = step(0.08, life) * step(life, 0.92);
return mark(col.rgb, body(length(uv) - 0.55) * show * min(col.a, 1.0) * 0.85);
}
`);fe("leaf",`
vec4 fx_leaf(vec2 uv, float life, float seed, vec4 col) {
float flip = cos(life * 22.0 + seed * 40.0);
vec2 q = vec2(uv.x, uv.y / max(abs(flip), 0.25));
float d = length(q * vec2(1.0, 1.9)) - 0.8;
float show = step(0.05, life) * step(life, 0.95) * col.a;
return over(mark(FX_INK, pen(d) * 0.7 * show), mark(mix(FX_PAPER, col.rgb, 0.85), body(d) * show));
}
`);fe("spark",`
vec4 fx_spark(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv) / mix(1.0, 0.35, life);
float d = min(a.x * 4.5 + a.y, a.y * 4.5 + a.x) - 0.95;
return over(mark(FX_INK, pen(d) * 0.9), mark(mix(FX_PAPER, col.rgb, 0.55 * hatch(uv, seed)), body(d)));
}
`);fe("burst",`
vec4 fx_burst(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float front = mix(0.4, 0.95, sqrt(life));
float spike = abs(fract(ang * 1.4324 + seed) - 0.5) * 2.0;
float d = r - front * mix(0.5, 1.0, spike);
float rays = step(0.86, fract(ang * 2.2282 + seed * 3.0)) * step(front * 0.95, r) * step(r, front * 1.25 + 0.05);
float show = step(life, 0.8);
vec4 star = over(mark(FX_INK, pen(d)), mark(mix(FX_PAPER, col.rgb, 0.5 * hatch(uv, seed)), body(d)));
return over(mark(FX_INK, rays * 0.9), star) * show;
}
`);fe("slash",`
vec4 fx_slash(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.x, uv.y);
float head = mix(1.9, -1.5, smoothstep(0.0, 0.55, life));
float along = ang - head;
float sweep = step(0.0, along) * step(along, 1.9);
float taper = saturate(1.0 - along / 1.9);
float outer = r - 0.97, inner = (0.97 - 0.3 * taper) - r;
float d = max(outer, inner);
float show = step(life, 0.72) * sweep;
float lines = (pen(r - 0.8) + pen(r - 0.66)) * step(1.0, along) * step(along, 2.6) * step(life, 0.6) * 0.7;
vec4 blade = over(mark(FX_INK, pen(d) * show), mark(mix(FX_PAPER, col.rgb, 0.35 * hatch(uv, seed)), body(d) * show));
return over(blade, mark(FX_INK, lines));
}
`);fe("ring",`
vec4 fx_ring(vec2 uv, float life, float seed, vec4 col) {
float front = mix(0.25, 0.92, 1.0 - (1.0 - life) * (1.0 - life));
float a = pen(wobbly(uv, seed) - front) + pen(wobbly(uv, seed + 0.37) - front * 0.94) * 0.6;
return mark(col.rgb * 0.82, saturate(a) * step(life, 0.9) * min(col.a, 1.0));
}
`);fe("orb",`
vec4 fx_orb(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float turn = floor(uTime * 12.0) * 0.7;
float d = wobbly(uv, seed + turn * 0.1) - 0.55;
float swirl = smoothstep(0.25, 0.1, abs(fract(r * 2.6 - ang / 6.2832 + turn * 0.3) - 0.5));
float rays = step(0.8, fract(ang * 1.2732 + turn * 0.21)) * step(0.68, r) * step(r, 0.95);
vec4 ball = over(mark(FX_INK, pen(d)), mark(mix(FX_PAPER, col.rgb, swirl * 0.9), body(d)));
return over(ball, mark(col.rgb * 0.8, rays * 0.9));
}
`);fe("puff",`
vec4 fx_puff(vec2 uv, float life, float seed, vec4 col) {
float d = length(uv - vec2(0.0, 0.05)) - 0.5;
d = min(d, length(uv - vec2(0.38, -0.1)) - 0.36);
d = min(d, length(uv - vec2(-0.4, -0.08)) - 0.38);
d += 0.5 * smoothstep(0.3, 1.0, life);
float show = step(life, 0.9) * min(col.a * 1.6, 1.0);
return over(mark(FX_INK, pen(d) * 0.8 * show), mark(mix(FX_PAPER, col.rgb, 0.3), body(d) * show));
}
`);fe("heal",`
vec4 fx_heal(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv);
float d = min(max(a.x - 0.22, a.y - 0.75), max(a.y - 0.22, a.x - 0.75));
float show = step(0.08, life) * step(life, 0.85);
return over(mark(FX_INK, pen(d) * show), mark(mix(FX_PAPER, col.rgb, 0.4 + 0.6 * hatch(uv, seed)), body(d) * show));
}
`);fe("mark",`
vec4 fx_mark(vec2 uv, float life, float seed, vec4 col) {
float ang = atan(uv.y, uv.x) + floor(uTime * 6.0) * 0.26;
float dash = step(0.3, abs(fract(ang / 6.2832 * 5.0) - 0.5) * 2.0);
float a = pen(wobbly(uv, seed) - 0.84) * dash + pen(wobbly(uv, seed + 0.5) - 0.7) * 0.35;
return mark(col.rgb * 0.85, saturate(a) * min(col.a, 1.0));
}
`);fe("click",`
vec4 fx_click(vec2 uv, float life, float seed, vec4 col) {
float front = mix(0.9, 0.3, life);
vec2 a = abs(uv);
float m = pen(wobbly(uv, seed) - front) + pen(min(a.x, a.y)) * step(max(a.x, a.y), 0.16);
return mark(FX_INK, saturate(m) * step(life, 0.85));
}
`);fe("beam",`
vec4 fx_beam(vec2 uv, float life, float seed, vec4 col) {
float wide = 0.42 * sin(saturate(life) * 3.1416);
float d = abs(uv.x + 0.03 * sin(uv.y * 5.0 + seed * 9.0)) - wide;
float within = step(-0.95, uv.y) * step(uv.y, 0.98);
float rise = floor(uTime * 12.0) / 12.0;
vec2 tk = vec2(uv.x * 3.0, uv.y * 2.2 - rise * 3.0);
vec2 tc = floor(tk);
float tick = step(0.6, hash12(tc + seed)) * pen((fract(tk.x) - 0.5) / 3.0) * step(abs(fract(tk.y) - 0.5), 0.3) * body(d);
vec4 shaft = over(mark(FX_INK, pen(d) * 0.8 * within), mark(FX_PAPER, body(d) * within * 0.92));
return over(mark(col.rgb * 0.85, tick * within), shaft);
}
`);fe("zone",`
vec4 fx_zone(vec2 uv, float life, float seed, vec4 col) {
float r = wobbly(uv, seed);
float rim = pen(r - 0.93) + pen(wobbly(uv, seed + 0.37) - 0.88) * 0.5;
float fill = body(r - 0.9 * mix(0.12, 1.0, life)) * hatch(uv, seed) * 0.5;
return mark(col.rgb * 0.82, saturate(max(rim, fill)) * min(col.a, 1.0));
}
`);fe("lane",`
vec4 fx_lane(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv);
float sides = (1.0 - smoothstep(1.1 * gPx2.x, 2.1 * gPx2.x, abs(a.x - 0.9))) * step(a.y, 0.98)
+ (1.0 - smoothstep(1.1 * gPx2.y, 2.1 * gPx2.y, abs(a.y - 0.98))) * step(a.x, 0.9) * 0.6;
float along = uv.y * 4.0 - 0.5;
float v = fract(along) - 0.5;
float arrows = pen(abs(uv.x) * 0.55 + v * 0.5 - 0.1) * step(a.x, 0.62) * 0.7;
float fill = step(uv.y, mix(-1.0, 1.0, life)) * step(a.x, 0.9) * hatch(uv * vec2(1.0, 4.0), seed) * 0.42;
return mark(col.rgb * 0.82, saturate(max(max(sides, arrows), fill)) * min(col.a, 1.0));
}
`);fe("cloud",`
vec4 fx_cloud(vec2 uv, float life, float seed, vec4 col) {
float ang = atan(uv.y, uv.x), r = length(uv);
float turn = floor(uTime * 6.0) * 0.21;
float edge = 0.86 + 0.07 * abs(sin(ang * 5.5 + seed * 9.0 + turn));
float fade = smoothstep(0.0, 0.08, life) * (1.0 - smoothstep(0.82, 1.0, life));
float rim = pen(r - edge);
float fill = body(r - edge) * hatch(uv, seed + turn) * 0.34;
vec2 g = uv * 5.0 + vec2(turn, -turn * 0.7);
float specks = body(length(fract(g) - 0.5 - (hash22(floor(g) + seed) - 0.5) * 0.5) - 0.11) * body(r - edge) * step(0.55, hash12(floor(g) + seed * 3.0));
return mark(col.rgb * 0.8, saturate(max(max(rim * 0.8, fill), specks * 0.8)) * fade * min(col.a, 1.0));
}
`);fe("streak",`
vec4 fx_streak(vec2 uv, float life, float seed, vec4 col) {
float along = smoothstep(-1.0, 0.2, uv.y) * (1.0 - smoothstep(0.7, 1.0, uv.y));
float lines = pen(uv.x * 1.6) + pen(uv.x * 1.6 - 0.32 - 0.1 * seed) * 0.5 * step(0.0, -uv.y);
return mark(mix(FX_INK, col.rgb, 0.4), saturate(lines) * along * (1.0 - life) * min(col.a, 1.0));
}
`);fe("ripple",`
vec4 fx_ripple(vec2 uv, float life, float seed, vec4 col) {
float front = mix(0.2, 0.9, life);
return mark(vec3(0.227, 0.502, 0.659), pen(wobbly(uv, seed) - front) * step(life, 0.85) * min(col.a, 1.0));
}
`);fe("laser",`
vec4 fx_laser(vec2 uv, float life, float seed, vec4 col) {
float w = mix(1.0, 0.18, smoothstep(0.3, 1.0, life));
float ends = smoothstep(1.0, 0.82, abs(uv.y));
float x = abs(uv.x + 0.05 * sin(uv.y * 31.0 - uTime * 40.0 + seed * 17.0) * w);
float bands = 0.5 + 0.5 * sin(uv.y * 18.0 - uTime * 30.0 + seed * 5.0);
float rim = 0.95 * w * ends, mid = 0.55 * w * ends, core = 0.22 * w * ends;
vec4 c = mark(col.rgb * 0.75, body(x - rim) * hatch(uv * vec2(1.0, 5.0), seed) * 0.6);
c = over(mark(mix(col.rgb, vec3(1.0), 0.15 + 0.3 * bands), body(x - mid)), c);
c = over(mark(vec3(1.0), body(x - core)), c);
c = over(mark(FX_INK, pen(x - mid) * 0.7), c);
return c * min(col.a, 1.0);
}
`);fe("arc",`
vec4 fx_arc(vec2 uv, float life, float seed, vec4 col) {
float flick = floor(uTime * 20.0 + seed * 7.0);
float k = (uv.y + 1.0) * 5.0;
float i = floor(k), f = fract(k);
float a = hash12(vec2(i, flick + seed * 13.0)) - 0.5, b = hash12(vec2(i + 1.0, flick + seed * 13.0)) - 0.5;
float x = abs(uv.x - mix(a, b, f) * 1.1 * smoothstep(1.0, 0.7, abs(uv.y)));
float fade = 1.0 - smoothstep(0.55, 1.0, life);
vec4 c = mark(col.rgb * 0.75, body(x - 0.42) * hatch(uv * vec2(1.0, 4.0), seed) * 0.5);
c = over(mark(mix(col.rgb, vec3(1.0), 0.55), body(x - 0.15)), c);
c = over(mark(FX_INK, pen(x - 0.15) * 0.8), c);
return c * fade * step(abs(uv.y), 0.99) * min(col.a, 1.0);
}
`);fe("sigil",`
float sgTri(vec2 p, float r) {
float d = -1e3;
for (int i = 0; i < 3; i++) {
float a = float(i) * 2.0944 + 1.5708;
d = max(d, dot(p, vec2(cos(a), sin(a))));
}
return d - r;
}
vec4 fx_sigil(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float spin = uTime * 0.9 + seed * 6.2832;
float grow = smoothstep(0.0, 0.16, life), fade = 1.0 - smoothstep(0.84, 1.0, life);
float s = mix(0.55, 1.0, grow);
float rings = pen(r - 0.95 * s) + pen(r - 0.87 * s) * 0.8 + pen(r - 0.3 * s) * 0.7;
float ticks = step(0.55, fract((ang + spin) / 6.2832 * 36.0)) * step(0.87 * s, r) * step(r, 0.95 * s) * 0.85;
float dashes = pen(r - 0.62 * s) * step(0.4, fract((ang - spin * 1.7) / 6.2832 * 10.0));
float hexa = max(pen(sgTri(rot2(spin * 0.6) * uv, 0.3 * s)), pen(sgTri(rot2(spin * 0.6 + 1.0472) * uv, 0.3 * s))) * step(r, 0.62 * s);
float fill = body(r - 0.95 * s) * hatch(uv, seed) * 0.22;
return mark(mix(col.rgb, vec3(1.0), 0.15), saturate(rings + ticks + dashes + hexa + fill) * grow * fade * min(col.a, 1.0));
}
`);fe("vortex",`
vec4 fx_vortex(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv), ang = atan(uv.y, uv.x);
float grow = smoothstep(0.0, 0.14, life), fade = 1.0 - smoothstep(0.86, 1.0, life);
float sw = ang * 3.0 + 7.0 / (r + 0.25) + uTime * 9.0 + seed * 6.0;
float arms = smoothstep(0.35, 0.8, 0.5 + 0.5 * sin(sw)) * smoothstep(1.0, 0.6, r) * smoothstep(0.08, 0.3, r);
float lines = pen((fract(sw / 6.2832) - 0.5) * 0.25 * r) * smoothstep(1.0, 0.5, r) * step(0.15, r);
float rim = pen(wobbly(uv, seed) - 0.95 * grow);
vec4 c = mark(col.rgb * 0.85, saturate(arms * (0.35 + 0.65 * hatch(uv * 1.5, seed)) + rim));
c = over(mark(FX_INK, saturate(lines * 0.8)), c);
c = over(mark(vec3(0.06, 0.04, 0.1), body(r - 0.2 * grow)), c);
return c * grow * fade * min(col.a, 1.0);
}
`);fe("hex",`
vec4 fx_hex(vec2 uv, float life, float seed, vec4 col) {
float r = length(uv);
float grow = smoothstep(0.0, 0.1, life), fade = 1.0 - smoothstep(0.88, 1.0, life);
vec2 g = uv * 4.5 + vec2(0.0, uTime * 0.6);
vec2 hs = vec2(1.0, 1.7320508);
vec2 a = mod(g, hs) - hs * 0.5, b = mod(g - hs * 0.5, hs) - hs * 0.5;
vec2 h = abs(dot(a, a) < dot(b, b) ? a : b);
float edge = 0.5 - max(dot(h, vec2(0.5, 0.8660254)), h.x);
float inside = body(r - 0.95);
float fres = smoothstep(0.4, 0.95, r) * inside;
float cells = (1.0 - smoothstep(0.0, 0.07, edge)) * inside;
vec4 c = mark(mix(col.rgb, vec3(1.0), 0.25), saturate(cells * (0.3 + 0.7 * fres) + fres * 0.35 * hatch(uv, seed)));
c = over(mark(FX_INK, pen(r - 0.95) * 0.8), c);
return c * grow * fade * min(col.a, 1.0);
}
`);fe("bit",`
vec4 fx_bit(vec2 uv, float life, float seed, vec4 col) {
vec2 a = abs(uv);
float d = max(a.x, a.y) - 0.62;
float show = step(life, 0.92) * step(0.22, hash12(vec2(seed * 91.0, floor(uTime * 14.0))));
vec4 c = mark(mix(col.rgb, vec3(1.0), 0.35 * step(max(a.x, a.y), 0.28)), body(d));
c = over(mark(FX_INK, pen(d) * 0.8), c);
return c * show * min(col.a, 1.0);
}
`);fe("shock",`
vec4 fx_shock(vec2 uv, float life, float seed, vec4 col) {
float r = wobbly(uv, seed);
float front = mix(0.15, 0.95, 1.0 - pow(1.0 - life, 3.0));
float d = abs(r - front) - (0.12 * (1.0 - life) + 0.02);
float ang = atan(uv.y, uv.x);
float streaks = step(0.7, fract(ang / 6.2832 * 28.0 + seed)) * step(r, front) * step(front * 0.55, r) * (1.0 - life) * 0.8;
vec4 c = mark(mix(col.rgb, vec3(1.0), 0.3), body(d) * (0.4 + 0.5 * hatch(uv, seed)));
c = over(mark(FX_INK, pen(d) * 0.85), c);
c = over(mark(col.rgb * 0.8, streaks), c);
return c * step(life, 0.95) * min(col.a, 1.0);
}
`);class O0{constructor(e){this.gl=e,this.compiled=null,this.vao=e.createVertexArray(),this.vbo=e.createBuffer(),this.capacity=0,e.bindVertexArray(this.vao),e.bindBuffer(e.ARRAY_BUFFER,this.vbo);for(let t=0;t<4;t++)e.enableVertexAttribArray(t),e.vertexAttribPointer(t,4,e.FLOAT,!1,wa*4,t*16),e.vertexAttribDivisor(t,1);e.bindVertexArray(null)}program(){return this.compiled||(this.compiled=new Aa(this.gl,"fx",N0,F0()))}render(e,t,a,o,n){if(!o)return;const i=this.gl,r=this.program().use();e.bind(1),i.enable(i.DEPTH_TEST),i.depthFunc(i.LEQUAL),i.depthMask(!1),i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE_MINUS_SRC_ALPHA);const l=t.camera;r.set("uViewProj",l.viewProj).set("uCamPos",l.pos).set("uCamRight",l.right).set("uCamUp",l.up),r.set("uFar",t.far).set("uTime",t.time).set("uInvRes",[1/e.width,1/e.height]).set("uDpr",t.dpr),r.tex("uGbuf",n),i.bindVertexArray(this.vao),i.bindBuffer(i.ARRAY_BUFFER,this.vbo);const c=o*wa*4;c>this.capacity&&(this.capacity=c*2,i.bufferData(i.ARRAY_BUFFER,this.capacity,i.DYNAMIC_DRAW)),i.bufferSubData(i.ARRAY_BUFFER,0,a,0,o*wa),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,o),i.bindVertexArray(null),i.depthMask(!0),i.disable(i.DEPTH_TEST),i.disable(i.BLEND)}}const B0=`
in vec2 vUv;
out vec4 oEdge;
uniform sampler2D uGbuf;
uniform vec2 uTexel;
#include <common>
#include <frame>
float family(float id) { return id < 0.08 ? step(0.0, id) * 0.02 : id; }
void main() {
vec4 gc = texture(uGbuf, vUv);
vec4 n[4];
n[0] = texture(uGbuf, vUv - vec2(uTexel.x, 0.0)); n[1] = texture(uGbuf, vUv + vec2(uTexel.x, 0.0));
n[2] = texture(uGbuf, vUv - vec2(0.0, uTexel.y)); n[3] = texture(uGbuf, vUv + vec2(0.0, uTexel.y));
float fc = family(gc.w);
vec3 n0 = octDecode(gc.xy);
float mean = 0.0, sil = 0.0, fold = 0.0, far = 0.0;
for (int i = 0; i < 4; i++) {
mean += n[i].z * 0.25;
far = max(far, n[i].z);
float fn = family(n[i].w);
bool differ = abs(fn - fc) > 0.004;
bool behind = n[i].z < gc.z * 0.985;
bool level = abs(n[i].z - gc.z) <= gc.z * 0.015;
if (differ && (behind || (level && fn > fc))) sil = 1.0;
fold = max(fold, 1.0 - dot(n0, octDecode(n[i].xy)));
}
float crease = smoothstep(0.02, 0.06, abs(mean - gc.z) * 4.0 / max(gc.z, 1.0)) * step(mean, gc.z);
fold = smoothstep(0.35, 0.8, fold) * step(0.08, gc.w);
float line = max(max(crease, sil), fold * 0.85);
if (gc.z > 5000.0 && far > 5000.0) line = 0.0;
vec2 ndc = vUv * 2.0 - 1.0;
vec3 rd = normalize(uCamFwd + uCamRight * (ndc.x * uTanFov.x) + uCamUp * (ndc.y * uTanFov.y));
float t = min(gc.z, far);
vec3 p = uCamPos + rd * t;
float fade = (1.0 - 0.55 * smoothstep(30.0, 100.0, t)) * (1.0 - smoothstep(VIEW_DIST * 0.7, VIEW_DIST * 0.95, length(p.xz - uFocus.xz)));
oEdge = vec4(line, fract(gc.w * 37.0), fade, 1.0);
}
`,j0=`
in vec2 vUv;
out vec4 oColor;
uniform sampler2D uLay, uGbuf, uMark, uSheet, uEdge, uEnt, uEntAux;
uniform vec2 uRes;
uniform vec2 uInner;
uniform float uHurt, uFade;
#include <common>
#include <frame>
#include <pencil>
#include <minimap>
vec2 sheetAt(vec2 uv) {
vec2 st = uv * uInner - 0.5;
ivec2 i = ivec2(floor(st)), hi = ivec2(uInner) - 1;
vec2 f = fract(st);
vec2 a = texelFetch(uSheet, clamp(i, ivec2(0), hi), 0).rg, b = texelFetch(uSheet, clamp(i + ivec2(1, 0), ivec2(0), hi), 0).rg;
vec2 c = texelFetch(uSheet, clamp(i + ivec2(0, 1), ivec2(0), hi), 0).rg, d = texelFetch(uSheet, clamp(i + ivec2(1, 1), ivec2(0), hi), 0).rg;
vec2 near = f.x < 0.5 ? (f.y < 0.5 ? a : c) : (f.y < 0.5 ? b : d);
float tol = near.x * 0.04;
a = abs(a.x - near.x) > tol ? near : a; b = abs(b.x - near.x) > tol ? near : b;
c = abs(c.x - near.x) > tol ? near : c; d = abs(d.x - near.x) > tol ? near : d;
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float grassTufts(vec2 uv, float amount, float pen) {
if (amount < 0.05) return 0.0;
vec2 g = uv / 0.85;
vec2 cell = floor(g);
vec2 r = hash22(cell);
if (r.x > amount * 0.24) return 0.0;
vec2 q = (g - cell - vec2(0.2 + 0.6 * r.y, 0.12 + 0.3 * fract(r.x * 7.7))) * 0.85;
float m = 0.0;
for (int k = -1; k <= 1; k++) {
float lean = float(k) * 0.55 + (r.y - 0.5) * 0.5;
float h = 0.15 + 0.13 * fract(r.x * 13.0 + float(k) * 0.37);
vec2 b = vec2(lean * h, h);
float tt = clamp(dot(q, b) / dot(b, b), 0.0, 1.0);
m = max(m, (1.0 - smoothstep(pen * 0.5, pen, length(q - b * tt))) * mix(1.0, 0.5, tt));
}
return m;
}
float waveLines(vec2 uv, float amount, float pen) {
if (amount < 0.05) return 0.0;
vec2 g = vec2((uv.x + uTime * 0.12) / 1.7, uv.y / 0.55);
vec2 cell = floor(g);
vec2 r = hash22(cell);
if (r.x > 0.34 * amount) return 0.0;
vec2 q = (g - cell - 0.5) * vec2(1.7, 0.55);
float y = 0.03 * sin(q.x * 13.0 + r.y * 6.0);
return (1.0 - smoothstep(pen * 0.5, pen, abs(q.y - y))) * step(abs(q.x), 0.28 + 0.3 * r.y);
}
vec3 drawLays(vec3 page, vec3 rd, float sheet, vec3 right, vec3 up, vec3 fwd, bool sky, float dpr) {
vec2 uv;
if (sky) {
uv = vec2(atan(rd.x, rd.z), asin(clamp(rd.y, -1.0, 1.0))) * 8.0;
sheet = 8.0;
} else {
uv = paperCoords(uCamPos + rd * (sheet / max(dot(rd, fwd), 0.2)), right, up);
}
vec2 lod = pencilLod(sheet);
float pen = uPencil.x * sheet * 1.5 * dpr;
float kind0 = texture(uMark, vUv).a;
float row = floor((dot(uv, vec2(-sin(SLANT), cos(SLANT)))) / (PITCH0 * exp2(lod.x)) + 0.5);
float ends = (hash11(row * exp2(lod.x) * 0.913 + 4.2) - 0.42) * mix(2.6, 6.5, saturate(kind0)) * dpr;
vec2 at = vUv + vec2(cos(SLANT), sin(SLANT)) * ends / uRes;
vec4 lay = texture(uLay, at);
vec4 mark = texture(uMark, at);
float soft = step(0.5, mark.a);
vec3 col = page;
float base = pencilLay(uv, lod, lay.a * uFade, soft, SLANT, 0.0);
col = layOn(col, lay.rgb, base);
float chroma = max(lay.r, max(lay.g, lay.b)) - min(lay.r, min(lay.g, lay.b));
float shadeCover = mark.r * mix(0.56, 0.82, smoothstep(0.12, 0.4, chroma)) * uFade;
float shade = mix(pencilLay(uv, lod, shadeCover, 0.0, SLANT - 0.105, 5.0), pencilLay(uv, lod, shadeCover, 1.0, SLANT - 0.105, 5.0), 0.5);
col = shadeOn(col, shadowPencil(lay.rgb), shade);
vec3 inkLeaf = mix(INK_LEAF, INK_DARK, uNight * 0.6);
col = inkOn(col, inkLeaf, grassTufts(uv, mark.b, pen) * 0.66 * uFade);
col = inkOn(col, mix(INK_WET, INK_DARK, uNight * 0.5), waveLines(uv, saturate(mark.a - 1.0), pen) * 0.7 * uFade);
return col;
}
void main() {
vec2 px = vUv * uRes;
float dpr = uPencil.w;
vec3 page = paperSheet(px);
vec2 ndc = vUv * 2.0 - 1.0;
vec3 rd = normalize(uCamFwd + uCamRight * (ndc.x * uTanFov.x) + uCamUp * (ndc.y * uTanFov.y));
vec2 sheet = sheetAt(vUv);
bool sky = texture(uGbuf, vUv).z > 5000.0;
vec3 col = drawLays(page, rd, sheet.x, uPaperRight, uPaperUp, uPaperFwd, sky, dpr);
if (uPaperMix > 0.004) col = mix(col, drawLays(page, rd, sheet.y, uPaperRightB, uPaperUpB, uPaperFwdB, sky, dpr), uPaperMix);
vec2 wob = (vec2(vnoise(px * 0.045 / dpr), vnoise(px * 0.045 / dpr + 9.0)) - 0.5) * 2.4 * dpr / uRes;
vec2 h = 0.5 / uInner;
vec4 ed = 0.25 * (texture(uEdge, vUv + wob + vec2(h.x, h.y)) + texture(uEdge, vUv + wob + vec2(-h.x, h.y)) +
texture(uEdge, vUv + wob + vec2(h.x, -h.y)) + texture(uEdge, vUv + wob + vec2(-h.x, -h.y)));
float line = smoothstep(0.3, 0.5, ed.r);
vec2 off = vec2(1.9, -1.4) * dpr / uRes;
float again = smoothstep(0.3, 0.5, texture(uEdge, vUv + wob * 1.7 + off).r) * step(0.74, vnoise(px * 0.011 / dpr + 3.0)) * 0.4;
float pressure = mix(0.55, 0.95, vnoise(px * 0.028 / dpr + ed.g * 40.0));
float marks = smoothstep(0.28, 0.5, texture(uMark, vUv + wob).g);
vec3 ink = mix(INK_SEPIA, INK_DARK, uNight * 0.7);
col = inkOn(col, ink, marks * 0.6 * pressure * uFade);
col = inkOn(col, ink, max(line, again) * pressure * ed.b * uFade);
vec4 e = texture(uEnt, vUv);
if (e.a > 0.003) {
vec4 aux = texture(uEntAux, vUv);
vec2 gt = 1.0 / uInner;
float sd = texture(uGbuf, vUv).z;
sd = max(sd, max(texture(uGbuf, vUv + vec2(gt.x, 0.0)).z, texture(uGbuf, vUv - vec2(gt.x, 0.0)).z));
sd = max(sd, max(texture(uGbuf, vUv + vec2(0.0, gt.y)).z, texture(uGbuf, vUv - vec2(0.0, gt.y)).z));
float hidden = step(sd + 0.05 + 0.006 * sd, aux.r);
vec3 shown = mix(col * (1.0 - e.a) + e.rgb, mix(col, page, e.a), 1.0 - uFade);
vec3 ghost = inkOn(col, INK_SOFT, aux.b * aux.g * 0.8);
col = mix(shown, ghost, hidden);
}
vec2 q = vUv - 0.5;
float hurt = uHurt * smoothstep(0.56, 0.86, length(q));
if (hurt > 0.01) col = layOn(col, P_VERMILION, pencilLay(px / uRes.y * 6.0, vec2(1.0, 0.3), hurt * 0.4, 0.0, SLANT, 9.0));
col = drawMinimap(col, px, page);
oColor = vec4(col, 1.0);
}
`;class U0{constructor(e){this.gl=e,this.ink=new Aa(e,"ink",An,B0),this.final=new Aa(e,"final",An,j0)}runInk(e,t){const a=this.gl,o=this.ink.use();e.edge.bind(),t(o),o.tex("uGbuf",e.scene.textures[1]),o.set("uTexel",[1/e.scene.width,1/e.scene.height]),En(a)}runFinal(e,t,a,o,n,i){const r=this.gl,l=this.final.use();E0(r,a,o),i(l),l.tex("uLay",e.scene.textures[0]).tex("uGbuf",e.scene.textures[1]).tex("uMark",e.scene.textures[2]).tex("uSheet",e.scene.textures[3]).tex("uEdge",e.edge.textures[0]).tex("uEnt",e.ent.textures[0]).tex("uEntAux",e.ent.textures[1]),l.set("uRes",[a,o]).set("uInner",[e.scene.width,e.scene.height]).set("uHurt",t.look.hurt).set("uFade",t.look.fade),n.bind(l,t,o),En(r)}}Wt("minimap",`
uniform sampler2D uHeightTex, uColorTex, uPropTexA;
uniform vec4 uMapRect;
uniform vec3 uMapPlayer;
uniform vec4 uBlips[MAX_BLIPS];
uniform int uBlipCount;
vec3 blipColor(float kind) {
if (kind < 0.5) return P_MUSTARD;
if (kind < 1.5) return P_SLATE;
if (kind < 2.5) return P_TEAL;
if (kind < 3.5) return PAPER;
if (kind < 4.5) return P_VERMILION;
return P_SUN;
}
vec3 drawMinimap(vec3 col, vec2 px, vec3 page) {
if (uMapRect.z < 1.0) return col;
vec2 d = px - uMapRect.xy;
float r = length(d);
if (r > uMapRect.z + 1.0) return col;
float dpr = uPencil.w;
vec2 mapR = normalize(uCamRight.xz), mapF = normalize(uCamFwd.xz + 1e-5);
vec2 off = (mapR * d.x + mapF * d.y) * uMapRect.w;
vec2 w = uMapPlayer.xy + off;
vec2 uv = (w + 0.5) / WORLD_TEX;
float h = textureLod(uHeightTex, uv, 0.0).r;
vec4 ct = textureLod(uColorTex, uv, 0.0);
float stroke = dot(px, vec2(-0.883, 0.469)) / (3.6 * dpr);
float hatch = mix(0.72, 1.0, smoothstep(0.25, 0.6, 0.5 + 0.5 * sin(stroke * 6.2832))) * (0.75 + 0.25 * hash12(floor(px / (1.5 * dpr))));
vec3 m = page;
if (h < SEA) m = mix(m, mix(P_SKY, P_SLATE, saturate(-h / 4.0)), 0.75 * hatch + 0.12);
else m = mix(m, ct.rgb, (0.6 * hatch + 0.08) * (1.0 - ct.a * 0.9));
ivec2 cell = ivec2(floor(w / CELL));
vec4 pa = texelFetch(uPropTexA, cell & (CELLS - 1), 0);
if (pa.w > 0.5) {
vec2 c = (vec2(cell) + 0.5) * CELL + pa.xy;
m = mix(m, INK_SEPIA, smoothstep(1.7, 1.2, length(w - c)) * 0.55);
}
for (int i = 0; i < MAX_BLIPS; i++) {
if (i >= uBlipCount) break;
float bd = length((uBlips[i].xy - w) / uMapRect.w);
float s = uBlips[i].w;
m = mix(m, INK_DARK, smoothstep(s + 2.0 * dpr, s + 1.0 * dpr, bd));
m = mix(m, blipColor(uBlips[i].z), smoothstep(s + 0.6 * dpr, s - 0.2 * dpr, bd));
}
vec2 north = vec2(dot(vec2(0.0, -1.0), mapR), dot(vec2(0.0, -1.0), mapF)) * (uMapRect.z - 9.0 * dpr);
float nd = length(d - north);
m = mix(m, PAPER, smoothstep(8.5 * dpr, 7.5 * dpr, nd));
m = mix(m, INK_SEPIA, smoothstep(8.5 * dpr, 7.5 * dpr, nd) * smoothstep(6.0 * dpr, 7.0 * dpr, nd));
vec2 nq = (d - north) / (3.4 * dpr);
float nGlyph = (abs(nq.y) < 1.0 && abs(nq.x) < 1.0) ? min(abs(abs(nq.x) - 0.8), abs(nq.x + nq.y * 0.8)) : 1.0;
m = mix(m, INK_SEPIA, smoothstep(0.34, 0.2, nGlyph));
vec2 face = vec2(-sin(uMapPlayer.z), cos(uMapPlayer.z));
vec2 a = vec2(dot(off, vec2(face.y, -face.x)), dot(off, face)) / (uMapRect.w * uMapRect.z * 0.085);
float arrow = max(abs(a.x) * 1.5 + a.y * 0.8 - 0.75, -a.y - 0.75 + abs(a.x) * 0.9);
m = mix(m, INK_DARK, smoothstep(0.42, 0.18, arrow));
m = mix(m, P_VERMILION, smoothstep(0.08, -0.1, arrow));
return mix(col, m, smoothstep(uMapRect.z, uMapRect.z - 1.5, r));
}
`);class K0{constructor(e){this.worldTex=e,this.blips=new Float32Array(Me.MAX_BLIPS*4),this.scaled=new Float32Array(Me.MAX_BLIPS*4),this.count=0,this.rect=[0,0,0,.6],this.player=[0,0,0]}clear(){this.count=0}add(e,t,a,o=2.4){this.count>=Me.MAX_BLIPS||this.blips.set([e,t,a,o],this.count++*4)}bind(e,t,a){const o=t.dpr,[n,i,r,l]=this.rect;e.tex("uHeightTex",this.worldTex.height).tex("uColorTex",this.worldTex.color).tex("uPropTexA",this.worldTex.propsA),e.set("uMapRect",[n*o,a-i*o,r*o,l/o]).set("uMapPlayer",this.player);const c=this.scaled;c.set(this.blips);for(let h=0;h<this.count;h++)c[h*4+3]*=o;e.set("uBlips",c).set("uBlipCount",this.count)}}const Fl=`
vec3 hHip, hChest, hHead, hHandL, hHandR, hFootL, hFootR, hBlade;
float hDraw;
bool gCannon = false;
float gearBit(float b) { return mod(floor(eSpare / b + 0.01), 2.0); }
float faceOf() { return floor(eSpare / 8.0 + 0.01); }
bool robed() { return eExtra > 1.5 && eExtra < 2.5; }
float hemY() { return robed() ? hHip.y - 0.3 : hHip.y - 0.11; }
vec3 kneeOf(float side) { return hHip + vec3(0.09 * side, -0.04, 0.0); }
float sdFrustum(vec3 p, float h, float r1, float r2) {
vec2 q = vec2(length(p.xz), p.y);
vec2 k1 = vec2(r2, h), k2 = vec2(r2 - r1, 2.0 * h);
vec2 ca = vec2(q.x - min(q.x, q.y < 0.0 ? r1 : r2), abs(q.y) - h);
vec2 cb = q - k1 + k2 * clamp(dot(k1 - q, k2) / dot(k2, k2), 0.0, 1.0);
float s = cb.x < 0.0 && ca.y < 0.0 ? -1.0 : 1.0;
return s * sqrt(min(dot(ca, ca), dot(cb, cb)));
}
float sdBoot(vec3 p, vec3 foot, vec3 knee, float tall) {
vec3 up = normalize(knee - foot);
float shaft = sdTaper(p, foot + vec3(0.0, -0.02, 0.0), foot + up * tall, 0.066, 0.07);
float toe = max(sdEllipsoid(p - foot - vec3(0.0, -0.018, 0.055), vec3(0.074, 0.052, 0.118)), foot.y - 0.068 - p.y);
float cuff = sdTaper(p, foot + up * (tall - 0.012), foot + up * (tall + 0.03), 0.08, 0.084);
return min(smin(shaft, toe, 0.05), cuff);
}
void basePose() {
float w = ePose.x, act = ePose.y, at = ePose.z, mv = ePose.w;
float s = sin(w), c = cos(w);
hDraw = 0.0;
float idle = sin(uTime * 2.0 + eLook.x * 6.28);
float run = smoothstep(0.8, 1.0, mv);
float apart = s * s;
float bob = mix(abs(c) * 0.05, apart * 0.15 - 0.04, run) * mv + 0.01 * idle * (1.0 - mv);
float lean = mv * mix(0.05, 0.14, run);
hHip = vec3(0.0, 0.47 + bob, 0.0);
hChest = hHip + vec3(0.0, 0.27 - 0.015 * run, lean);
hHead = hChest + vec3(0.0, 0.43 - 0.01 * run, lean * 0.6 - 0.02 * run * apart);
float reach = 0.4 * mv;
float lift = mix(0.1, 0.25, run) * min(1.0, mv * 1.5);
float air = run * mv * apart * 0.11;
float early = 0.6 * run;
hFootL = vec3(-0.12, 0.07 + max(cos(w - early), 0.0) * lift + air, s * reach - 0.05 * run);
hFootR = vec3(0.12, 0.07 + max(-cos(w - early), 0.0) * lift + air, -s * reach - 0.05 * run);
float pump = mix(0.2, 0.32, run) * mv;
float rise = 0.09 * run * mv;
hHandL = hChest + vec3(-0.3 + 0.04 * run, -0.24 + 0.01 * idle + rise * max(-s, 0.0), -s * pump + 0.02);
hHandR = hChest + vec3(0.3 - 0.03 * run, -0.24 + 0.01 * idle + rise * max(s, 0.0), s * pump * 0.7 + 0.02);
hBlade = normalize(vec3(0.25, 0.85 - 0.2 * run, 0.45 - 0.5 * run));
if (act > 0.5 && act < 1.5) {
float wind = smoothstep(0.0, 0.22, at), cut = smoothstep(0.22, 0.5, at), rec = smoothstep(0.62, 1.0, at);
float ang = mix(mix(0.4, 2.2, wind), -1.1, cut);
float lift = wind * (1.0 - cut);
vec3 strike = hChest + vec3(sin(ang) * 0.46, 0.12 + 0.28 * lift, cos(ang) * 0.46);
hBlade = normalize(mix(normalize(vec3(sin(ang), 0.25 + 0.6 * lift, cos(ang))), hBlade, rec));
hHandR = mix(strike, hHandR, rec);
hChest.x += 0.04 * (cut - rec);
hHead.z += 0.04 * cut * (1.0 - rec);
} else if (act > 1.5 && act < 2.5) {
float gather = smoothstep(0.0, 0.38, at) * (1.0 - smoothstep(0.42, 0.52, at));
float push = smoothstep(0.38, 0.5, at) * (1.0 - smoothstep(0.72, 1.0, at));
vec3 gL = hChest + vec3(-0.2, 0.16, 0.1), gR = hChest + vec3(0.2, 0.2, 0.08);
vec3 pL = hChest + vec3(-0.14, 0.1, 0.44), pR = hChest + vec3(0.14, 0.13, 0.44);
hHandL = mix(mix(hHandL, gL, gather), pL, push);
hHandR = mix(mix(hHandR, gR, gather), pR, push);
hChest.z += 0.05 * push - 0.03 * gather;
hHead.z += 0.04 * push - 0.02 * gather;
hBlade = normalize(mix(hBlade, vec3(0.0, 0.5, 0.86), max(gather, push)));
} else if (act > 2.5 && act < 3.5) {
float k = 1.0 - at;
hChest.z -= 0.08 * k; hHead.z -= 0.14 * k;
hHandL.y += 0.1 * k; hHandR.y += 0.1 * k;
} else if (act > 3.5 && act < 4.5) {
hHip = vec3(0.0, 0.4, 0.0);
hChest = hHip + vec3(0.0, 0.24, 0.17);
hHead = hChest + vec3(0.0, 0.4, 0.13);
hFootL = vec3(-0.11, 0.09, 0.46);
hFootR = vec3(0.11, 0.24, -0.5);
hHandL = hChest + vec3(-0.27, -0.08, -0.34);
hHandR = hChest + vec3(0.3, -0.14, -0.3);
hBlade = normalize(vec3(0.2, 0.22, -0.95));
} else if (act > 4.5 && act < 5.5 && gCannon) {
float raise = smoothstep(0.0, 0.14, at) * (1.0 - smoothstep(0.72, 1.0, at));
float kick = smoothstep(0.3, 0.36, at) * (1.0 - smoothstep(0.36, 0.6, at));
hHandR = mix(hHandR, hChest + vec3(0.14, 0.12 + 0.03 * kick, 0.42 - 0.07 * kick), raise);
hHandL = mix(hHandL, hChest + vec3(-0.02, 0.02, 0.3), raise * 0.85);
hChest.z -= 0.025 * kick;
hHead.z -= 0.02 * kick;
hDraw = raise;
} else if (act > 4.5 && act < 5.5) {
float raise = smoothstep(0.0, 0.18, at), rec = smoothstep(0.7, 1.0, at);
float pull = smoothstep(0.1, 0.5, at) * (1.0 - smoothstep(0.52, 0.58, at));
float loose = smoothstep(0.52, 0.6, at) * (1.0 - rec);
hChest.x -= 0.04 * raise * (1.0 - rec);
hHead.x -= 0.03 * raise * (1.0 - rec);
vec3 bowHand = hChest + vec3(-0.06, 0.16, 0.46);
vec3 nock = hChest + vec3(-0.02, 0.17, 0.28);
vec3 cheek = hChest + vec3(0.1, 0.24, -0.04);
vec3 flick = hChest + vec3(0.3, 0.26, -0.12);
hHandL = mix(hHandL, bowHand, raise * (1.0 - rec));
hHandR = mix(hHandR, mix(mix(nock, cheek, pull), flick, loose), raise * (1.0 - rec));
hDraw = pull;
}
}
`;nt({id:"humanoid",boundY:.8,boundR:1.08,steps:60,glsl:`
${Fl}
void entPose() { basePose(); }
float entMap(vec3 p, out float mat) {
vec3 hp = p - hHead;
float d = length(hp) - 0.33;
mat = 0.0;
float hair = length(hp - vec3(0.0, 0.035, -0.035)) - 0.365;
hair = max(hair, hp.z * 0.85 - hp.y * 0.55 - 0.17 - 0.025 * sin(hp.x * 24.0));
hair = smin(hair, length(hp - vec3(0.02, 0.33, -0.1)) - 0.09, 0.1);
float accent = 1e3, wood = 1e3, metal = 1e3, glow = 1e3, shield = 1e3;
if (eExtra < 0.5) {
hair = smin(hair, sdCapsule(hp, vec3(0.0, 0.05, -0.3), vec3(0.0, -0.2, -0.42 - 0.05 * ePose.w), 0.07), 0.08);
vec3 neck = hChest + vec3(0.0, 0.15, 0.0);
accent = sdTorusY(p - neck, 0.13, 0.06);
float sway = sin(uTime * 3.0 + eLook.x * 9.0);
vec3 ta = neck + vec3(0.06, 0.0, -0.13);
vec3 tb = ta + vec3(0.05 + 0.05 * sway, -0.14 + 0.1 * ePose.w, -0.26 - 0.14 * ePose.w);
accent = smin(accent, sdTaper(p, ta, tb, 0.055, 0.035), 0.05);
float big = gearBit(2.0);
metal = sdTaper(p, hHandR + hBlade * 0.1, hHandR + hBlade * mix(0.82, 1.16, big), mix(0.042, 0.056, big), 0.014);
vec3 side = normalize(cross(hBlade, vec3(0.0, 0.0, 1.0)) + 1e-3);
wood = min(sdCapsule(p, hHandR - hBlade * mix(0.07, 0.2, big), hHandR + hBlade * 0.08, 0.03),
sdCapsule(p, hHandR + hBlade * 0.1 - side * 0.1, hHandR + hBlade * 0.1 + side * 0.1, 0.028));
if (gearBit(1.0) > 0.5) {
vec3 sq = p - hHandL - vec3(-0.05, 0.02, 0.07);
shield = max(length(sq.xy * vec2(1.0, 0.86)) - 0.23, abs(sq.z) - 0.028) - 0.008;
}
} else if (eExtra < 1.5) {
accent = min(sdCylinder(hp - vec3(0.0, 0.2, 0.0), 0.52, 0.045), sdConeUp(hp - vec3(0.0, 0.2, 0.0), 0.27, 0.3) - 0.02);
accent = min(accent, sdRoundBox(p - hChest - vec3(0.0, -0.2, 0.15), vec3(0.14, 0.2, 0.035), 0.03));
} else if (eExtra < 2.5) {
float hood = length(hp - vec3(0.0, 0.03, -0.05)) - 0.4;
hood = max(hood, hp.z * 0.9 - hp.y * 0.35 - 0.2);
accent = smin(hood, sdTaper(p, hChest + vec3(0.0, 0.12, -0.08), hHip + vec3(0.0, -0.2, -0.16), 0.2, 0.26), 0.1);
vec3 st = hHandR + vec3(0.02, 0.0, 0.05);
wood = sdCapsule(p, st - vec3(0.0, 0.62, 0.0), st + vec3(0.0, 0.85, 0.0), 0.03);
glow = length(p - st - vec3(0.0, 0.95, 0.0)) - 0.09;
} else {
float hood = length(hp - vec3(0.0, 0.03, -0.05)) - 0.4;
hood = max(hood, hp.z * 0.9 - hp.y * 0.35 - 0.2);
accent = smin(hood, sdTaper(p, hChest + vec3(0.0, 0.12, -0.08), hChest + vec3(0.0, -0.16, -0.22), 0.17, 0.12), 0.08);
if (gearBit(4.0) > 0.5) {
metal = sdTaper(p, hHandR + hBlade * 0.08, hHandR + hBlade * 0.44, 0.032, 0.008);
wood = sdCapsule(p, hHandR - hBlade * 0.05, hHandR + hBlade * 0.07, 0.028);
} else {
vec3 b = p - hHandL;
float bend = 0.55 - 0.08 * hDraw;
float arc = length(vec2(length(b.yz - vec2(0.0, -bend)) - bend, b.x)) - 0.028;
wood = max(arc, -(b.z + 0.3));
vec3 top = hHandL + vec3(0.0, 0.49, -0.3), low = hHandL + vec3(0.0, -0.49, -0.3);
vec3 pullTo = mix((top + low) * 0.5, hHandR, hDraw);
metal = min(sdCapsule(p, top, pullTo, 0.007), sdCapsule(p, pullTo, low, 0.007));
if (hDraw > 0.05) metal = min(metal, sdCapsule(p, hHandR, hHandL + normalize(hHandL - hHandR) * 0.18, 0.011));
}
}
if (hair < d) { d = hair; mat = 1.0; }
float torso = sdTaper(p, hHip + vec3(0.0, 0.1, 0.0), hChest + vec3(0.0, 0.04, 0.0), 0.162, 0.15);
float hemTop = hHip.y + 0.06, hemBot = hemY(), hh = (hemTop - hemBot) * 0.5;
vec3 sp = p - vec3(hHip.x, hemBot + hh, hHip.z);
float wave = 0.011 * sin(atan(sp.x, sp.z) * 5.0 + eLook.x * 6.28 + 2.0 * ePose.x) * smoothstep(hh, -hh, sp.y);
float skirt = sdFrustum(sp, hh, robed() ? 0.24 : 0.19, 0.152) - 0.012 - wave;
float tunic = smin(torso, skirt, 0.04);
tunic = min(tunic, sdTaper(p, hChest + vec3(-0.17, 0.05, 0.0), hHandL, 0.068, 0.055));
tunic = min(tunic, sdTaper(p, hChest + vec3(0.17, 0.05, 0.0), hHandR, 0.068, 0.055));
if (tunic < d) { d = tunic; mat = 2.0; }
float hands = min(length(p - hHandL), length(p - hHandR)) - 0.072;
if (hands < d) { d = hands; mat = 0.0; }
vec3 kneeL = kneeOf(-1.0), kneeR = kneeOf(1.0);
float legs = min(sdTaper(p, kneeL, hFootL + vec3(0.0, 0.06, 0.0), 0.07, 0.056),
sdTaper(p, kneeR, hFootR + vec3(0.0, 0.06, 0.0), 0.07, 0.056));
if (legs < d) { d = legs; mat = 3.0; }
float tall = eExtra > 2.5 ? 0.24 : 0.19;
float boots = min(sdBoot(p, hFootL, kneeL, tall), sdBoot(p, hFootR, kneeR, tall));
if (boots < d) { d = boots; mat = 4.0; }
if (accent < d) { d = accent; mat = 5.0; }
if (metal < d) { d = metal; mat = 6.0; }
if (wood < d) { d = wood; mat = 7.0; }
if (glow < d) { d = glow; mat = 8.0; }
if (shield < d) { d = shield; mat = 9.0; }
return d;
}
vec3 browShape(float face) {
if (face < 0.5) return vec3(0.125, -0.15, 4.0);
if (face < 1.5) return vec3(0.105, 0.42, 1.5);
if (face < 2.5) return vec3(0.12, -0.6, 0.0);
if (face < 3.5) return vec3(0.14, -0.1, 6.0);
if (face < 4.5) return vec3(0.128, -0.55, 1.0);
if (face < 5.5) return vec3(0.16, 0.0, 8.0);
return vec3(0.12, -0.2, 0.0);
}
float browInk(vec3 f) {
if (f.z < 0.05) return 0.0;
float side = f.x < 0.0 ? -1.0 : 1.0;
vec2 e = vec2(f.x - side * 0.125, f.y + 0.015);
vec3 b = browShape(faceOf());
return penLine((e.y - (b.x + b.y * e.x * side - b.z * e.x * e.x)) * 0.75) * step(abs(e.x), 0.05);
}
void entFace(vec3 f, inout Surf s) {
float face = faceOf();
float side = f.x < 0.0 ? -1.0 : 1.0;
vec2 e = vec2(f.x - side * 0.125, f.y + 0.015);
float u = e.x * side;
vec2 mo = vec2(f.x, f.y + 0.118);
float open = face < 1.5 || (face > 3.5 && face < 5.5) ? 1.0 : 0.0;
float blink = step(0.965, fract(uTime * 0.27 + eLook.x)) * open;
vec2 sz = vec2(0.05, 0.08) * (face > 4.5 && face < 5.5 ? 1.2 : 1.0) * (1.0 + 0.06 * side);
float eye = open * (1.0 - blink) * smoothstep(1.0, 0.85, length(e / sz));
float glint = smoothstep(0.024, 0.014, length(e - vec2(-0.016, 0.03))) + smoothstep(0.011, 0.006, length(e - vec2(0.016, -0.03)));
float ink = blink * penLine(e.y + 0.004 - 5.0 * e.x * e.x) * step(abs(e.x), 0.048);
float mouth = 0.0, fill = 0.0, rim = 0.0, tongue = 0.0;
if (face < 0.5) {
mouth = penLine(mo.y - 0.002 - 8.0 * mo.x * mo.x) * step(abs(mo.x), 0.042);
} else if (face < 1.5) {
mouth = penLine(mo.y + 3.0 * mo.x * mo.x) * step(abs(mo.x), 0.03);
} else if (face < 2.5) {
float cu = u + 0.032;
ink = max(ink, penLine(abs(e.y) - 0.7 * cu) * step(0.0, cu) * step(cu, 0.075));
vec2 r = vec2(0.046, 0.024);
fill = step(length(mo / r), 1.0);
rim = penLine((length(mo / r) - 1.0) * r.y);
} else if (face < 3.5) {
ink = max(ink, penLine(e.y - 0.012 + 10.0 * e.x * e.x) * step(abs(e.x), 0.046));
vec2 dm = (mo - vec2(0.0, 0.012)) / vec2(0.052, 0.05);
fill = step(length(dm), 1.0) * step(mo.y, 0.012);
rim = max(penLine((length(dm) - 1.0) * 0.05) * step(mo.y, 0.012), penLine(mo.y - 0.012) * step(abs(mo.x), 0.052));
tongue = step(length((mo - vec2(0.0, -0.026)) / vec2(0.026, 0.014)), 1.0);
} else if (face < 4.5) {
mouth = penLine(mo.y + 0.004 + 7.0 * mo.x * mo.x) * step(abs(mo.x), 0.03);
} else if (face < 5.5) {
vec2 r = vec2(0.019, 0.026);
fill = step(length(mo / r), 1.0);
rim = penLine((length(mo / r) - 1.0) * r.x);
} else {
ink = max(ink, (penLine(e.y - e.x) + penLine(e.y + e.x)) * step(abs(e.x), 0.034) * step(abs(e.y), 0.034));
mouth = penLine(mo.y) * step(abs(mo.x), 0.03);
}
s.ink = max(ink, max(max(browInk(f), mouth), rim));
vec2 c = vec2(abs(f.x) - 0.205, f.y + 0.095);
float ticks = smoothstep(0.3, 0.1, abs(fract((c.x * 0.9 + c.y * 0.45) * 46.0) - 0.5)) * step(length(c * vec2(1.0, 1.7)), 0.055);
if (ticks > 0.1) { s.albedo = P_ROSE; s.cover = ticks * 0.85; }
if (fill > 0.5) { s.albedo = tongue > 0.5 ? P_ROSE : P_UMBER * 0.6; s.cover = 1.0; s.solid = 1.0; s.ink = 0.0; }
if (eye > 0.3) { s.albedo = INK_BLACK; s.cover = 1.0 - min(glint, 1.0); s.solid = 1.0; s.ink = 0.0; }
}
void entSurf(vec3 p, float mat, inout Surf s) {
int m = int(mat + 0.5);
if (m == 0) {
s.albedo = P_APRICOT; s.cover = 0.1; s.wrap = 0.35;
vec3 f = p - hHead;
if (f.z > 0.05 && length(f) < 0.36) entFace(f, s);
} else if (m == 1) {
float streak = vnoise(vec2(atan(p.x - hHead.x, p.z - hHead.z) * 5.0, p.y * 3.0));
s.albedo = eColC; s.cover = mix(0.78, 0.95, streak);
s.ink = max(smoothstep(0.12, 0.0, abs(fract(streak * 3.0) - 0.5)) * 0.55, browInk(p - hHead));
} else if (m == 2) {
s.albedo = eColA; s.cover = 0.84;
float belt = abs(p.y - hHip.y - 0.1) - 0.03;
if (belt < 0.0) {
bool buckle = abs(p.x - hHip.x) < 0.04 && p.z > hHip.z;
s.albedo = buckle ? P_MUSTARD : P_UMBER; s.cover = 0.95;
}
s.ink = penLine(belt) * 0.9;
float low = step(p.y, hHip.y + 0.06);
float trim = p.y - hemY() - 0.04;
if (trim < 0.0 && low > 0.5) { s.albedo = eColB; s.cover = 0.9; }
s.ink = max(s.ink, penLine(trim) * low * 0.8);
float fold = penLine(sin(atan(p.x - hHip.x, p.z - hHip.z) * 3.0 + 1.3) * 0.05);
s.ink = max(s.ink, fold * low * smoothstep(hemY() + 0.12, hemY() + 0.05, p.y) * step(0.0, trim) * 0.4);
} else if (m == 3) { s.albedo = P_STONE; s.cover = 0.72; }
else if (m == 4) {
vec3 foot = length(p - hFootL) < length(p - hFootR) ? hFootL : hFootR;
float along = dot(p - foot, normalize(kneeOf(sign(foot.x)) - foot));
float tall = eExtra > 2.5 ? 0.24 : 0.19;
s.albedo = P_UMBER; s.cover = 0.86;
if (along > tall - 0.014) { s.albedo = P_BARK; s.cover = 0.8; }
s.ink = penLine(along - tall + 0.014) * 0.8;
float sole = p.y - (foot.y - 0.05);
if (sole < 0.0) { s.albedo = INK_DARK; s.cover = 0.9; }
s.ink = max(s.ink, penLine(sole) * 0.9);
if (eExtra > 2.5 && along > 0.06 && along < tall - 0.03 && p.z > foot.z && abs(p.x - foot.x) < 0.035) s.ink = max(s.ink, penLine((fract(along * 30.0) - 0.5) * 0.033) * 0.7);
}
else if (m == 5) {
s.albedo = eColB; s.cover = 0.86;
if (eExtra > 0.5 && eExtra < 1.5 && p.y < hChest.y) { s.albedo = P_CREAM; s.cover = 0.14; }
} else if (m == 6) { s.albedo = P_SLATE; s.cover = 0.1; s.ink = 0.0; }
else if (m == 7) { s.albedo = P_BARK; s.cover = 0.8; }
else if (m == 9) {
vec3 sq = p - hHandL - vec3(-0.05, 0.02, 0.07);
float r = length(sq.xy * vec2(1.0, 0.86));
s.albedo = r < 0.06 ? P_SLATE : eColB;
s.cover = r < 0.06 ? 0.2 : 0.86;
s.ink = max(penLine(r - 0.2) * 0.9, penLine(r - 0.06) * 0.7);
}
else { s.albedo = P_SKY; s.cover = 0.1; s.glow = 1.0; }
}
`});const Ss=`
void paintEyes(inout Surf s, vec3 f, float spread, vec2 size, float seed) {
float blink = step(0.96, fract(uTime * 0.21 + seed));
float side = f.x < 0.0 ? -1.0 : 1.0;
vec2 sz = size * (1.0 + 0.07 * side);
vec2 e = vec2(f.x - side * spread, f.y);
float eye = smoothstep(1.0, 0.85, length(e / vec2(sz.x, mix(sz.y, sz.y * 0.12, blink))));
float glint = smoothstep(sz.x * 0.42, sz.x * 0.26, length(e - vec2(-sz.x * 0.33, sz.y * 0.36))) * (1.0 - blink);
if (eye > 0.3) { s.albedo = INK_BLACK; s.cover = 1.0 - glint; s.solid = 1.0; s.ink = 0.0; }
}
`;nt({id:"sproutling",boundY:.42,boundR:.82,steps:44,glsl:Ss+`
float sHop, sSq, sLunge, sAir;
void entPose() {
float mv = ePose.w, at = ePose.z;
float ht = fract(ePose.x / TAU);
sAir = sin(ht * PI) * mv;
sHop = sAir * 0.24;
sSq = 1.0 - 0.15 * cos(ht * TAU) * mv + 0.03 * sin(uTime * 2.4 + eLook.x * 6.0);
sLunge = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) { sLunge = sin(saturate(at) * PI) * 0.34; sSq += 0.2 * sin(saturate(at) * PI); }
if (ePose.y > 2.5) sSq -= 0.25 * (1.0 - at);
}
float entMap(vec3 p, out float mat) {
p.z -= sLunge; p.y -= sHop;
vec3 r = vec3(0.33 * (1.0 + (1.0 - sSq) * 0.55), 0.3 * sSq, 0.33 * (1.0 + (1.0 - sSq) * 0.55));
vec3 b = p - vec3(0.0, r.y + 0.03, 0.0);
float d = sdEllipsoid(b, r);
mat = 0.0;
float feet = min(length(p - vec3(-0.14, 0.05 - sAir * 0.03, 0.06)), length(p - vec3(0.14, 0.05 - sAir * 0.03, 0.06))) - 0.085;
if (feet < d) { d = feet; mat = 2.0; }
vec3 top = vec3(0.0, r.y * 2.0 + 0.02, 0.0);
float stem = sdCapsule(p, top, top + vec3(0.0, 0.15, 0.0), 0.028);
vec3 l = p - top - vec3(0.0, 0.15, 0.0);
l.x = abs(l.x);
l.xy = rot2(0.55 - sAir * 0.5 + 0.08 * sin(uTime * 3.0 + eLook.x * 5.0)) * l.xy;
vec3 lr = vec3(0.17, 0.035, 0.095);
float leaf = sdEllipsoid(l - vec3(0.15, 0.0, 0.0), lr);
leaf = min(leaf, stem);
if (leaf < d) { d = leaf; mat = 1.0; }
return d * 0.9;
}
void entSurf(vec3 p, float mat, inout Surf s) {
p.z -= sLunge; p.y -= sHop;
if (mat > 1.5) { s.albedo = eColC; s.cover = 0.88; return; }
if (mat > 0.5) {
s.albedo = eColB; s.cover = 0.84; s.wrap = 0.4;
s.ink = penLine(p.z) * 0.7;
return;
}
vec3 f = p - vec3(0.0, 0.33 * sSq + 0.03, 0.0);
float belly = smoothstep(0.02, -0.16, f.y) * step(0.0, f.z);
s.albedo = eColA; s.cover = mix(0.82, 0.12, belly); s.wrap = 0.35;
if (f.z > 0.0) {
paintEyes(s, f - vec3(0.0, 0.05, 0.0), 0.115, vec2(0.042, 0.06), eLook.x);
if (s.solid < 0.5) {
float lid = penLine(f.y - 0.115) * step(abs(abs(f.x) - 0.115), 0.06);
float mouth = penLine(f.y + 0.03) * step(abs(f.x), 0.03);
s.ink = max(lid, mouth);
}
}
}
`});nt({id:"puffcap",boundY:.48,boundR:.85,steps:44,glsl:Ss+`
float pTilt, pLean, pBob;
vec3 puffLocal(vec3 p) {
p.y -= pBob;
p.xy = rot2(pTilt) * p.xy;
p.zy = rot2(pLean) * p.zy;
return p;
}
void entPose() {
float mv = ePose.w;
pTilt = sin(ePose.x) * 0.13 * mv;
pBob = abs(cos(ePose.x)) * 0.04 * mv + 0.012 * sin(uTime * 2.0 + eLook.x * 6.0);
pLean = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) pLean = sin(saturate(ePose.z) * PI) * 0.75;
if (ePose.y > 2.5) pLean = -0.35 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
float s = sin(ePose.x) * ePose.w;
float up = cos(ePose.x) * ePose.w;
float feet = min(length(p - vec3(-0.12, 0.06 + max(up, 0.0) * 0.09, 0.04 + s * 0.12)),
length(p - vec3(0.12, 0.06 + max(-up, 0.0) * 0.09, 0.04 - s * 0.12))) - 0.085;
vec3 q = puffLocal(p);
float body = sdTaper(q, vec3(0.0, 0.14, 0.0), vec3(0.0, 0.42, 0.0), 0.2, 0.165);
vec3 c = q - vec3(0.0, 0.5, 0.0);
float cap = max(length(c * vec3(1.0, 1.4, 1.0)) - 0.46, -c.y - 0.03) * 0.68;
cap = smin(cap, sdTorusY(c, 0.43, 0.05), 0.05);
float arms = min(sdCapsule(q, vec3(-0.19, 0.33, 0.02), vec3(-0.3, 0.24 + 0.05 * s, 0.08), 0.04),
sdCapsule(q, vec3(0.19, 0.33, 0.02), vec3(0.3, 0.24 - 0.05 * s, 0.08), 0.04));
float d = min(body, arms);
mat = 0.0;
if (cap < d) { d = cap; mat = 1.0; }
if (feet < d) { d = feet; mat = 2.0; }
return d;
}
void entSurf(vec3 p, float mat, inout Surf s) {
if (mat > 1.5) { s.albedo = P_TAN; s.cover = 0.7; return; }
vec3 q = puffLocal(p);
if (mat > 0.5) {
vec3 c = q - vec3(0.0, 0.5, 0.0);
float under = step(c.y, 0.005);
float rim = step(c.y, 0.07) * step(0.36, length(c.xz)) * (1.0 - under);
vec2 v = voronoi(c.xz * 4.2 + eLook.x * 20.0);
float spot = smoothstep(0.24, 0.18, v.x) * (1.0 - under) * (1.0 - rim);
s.albedo = mix(eColA, eColB, rim);
s.cover = mix(0.86, 0.0, spot);
s.ink = penLine((v.x - 0.21) / 4.2) * (1.0 - under) * (1.0 - rim) * 0.6;
if (under > 0.5) {
s.albedo = P_TAN; s.cover = 0.4;
s.ink = smoothstep(0.2, 0.0, abs(fract(atan(c.z, c.x) * 3.5) - 0.5)) * 0.5;
}
return;
}
s.albedo = eColC; s.cover = 0.22; s.wrap = 0.3;
vec3 f = q - vec3(0.0, 0.31, 0.0);
if (f.z > 0.0) {
paintEyes(s, f, 0.085, vec2(0.034, 0.05), eLook.x);
if (s.solid < 0.5) {
float brow = penLine(f.y - 0.075 - 0.3 * (abs(f.x) - 0.085)) * step(abs(abs(f.x) - 0.085), 0.055);
float mouth = penLine(f.y + 0.085 + f.x * f.x * 3.0) * step(abs(f.x), 0.04);
s.ink = max(brow, mouth);
}
}
}
`});nt({id:"bristlehog",boundY:.4,boundR:.95,steps:48,glsl:`
float bBob, bCharge, bNod;
void entPose() {
float mv = ePose.w;
bBob = abs(cos(ePose.x)) * 0.06 * mv + 0.01 * sin(uTime * 2.2 + eLook.x * 6.0);
bCharge = 0.0; bNod = 0.06 * sin(uTime * 1.3 + eLook.x * 9.0) * (1.0 - mv) + 0.09 * sin(ePose.x * 2.0) * mv;
if (ePose.y > 0.5 && ePose.y < 1.5) { float k = sin(saturate(ePose.z) * PI); bCharge = k * 0.3; bNod = -k * 0.25; }
if (ePose.y > 2.5) bCharge = -0.1 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
float s = sin(ePose.x) * ePose.w;
vec3 lp = p; lp.z -= bCharge * 0.4;
float sx = sign(lp.x), sz = sign(lp.z);
float ph = s * sx * sz;
vec3 hipJ = vec3(0.15 * sx, 0.26 + bBob, 0.2 * sz);
float lifted = max(cos(ePose.x) * sx * sz, 0.0) * ePose.w;
vec3 foot = vec3(0.16 * sx, 0.05 + lifted * 0.13, 0.21 * sz + ph * 0.2);
float legs = sdTaper(lp, hipJ, foot, 0.07, 0.055);
p.z -= bCharge; p.y -= bBob;
vec3 br = vec3(0.25, 0.225, 0.37);
float body = sdEllipsoid(p - vec3(0.0, 0.38, -0.03), br);
vec3 h = p - vec3(0.0, 0.36, 0.34);
h.zy = rot2(bNod) * h.zy;
float head = length(h) - 0.2;
head = smin(head, sdTaper(h, vec3(0.0, -0.03, 0.1), vec3(0.0, -0.06, 0.3), 0.12, 0.085), 0.08);
float ears = length(vec3(abs(h.x) - 0.14, h.y - 0.17, h.z + 0.02)) - 0.06;
float d = smin(body, head, 0.08);
d = min(d, ears);
mat = 0.0;
if (legs < d) { d = legs; mat = 0.0; }
float tusk = sdTaper(vec3(abs(h.x), h.y, h.z), vec3(0.09, -0.1, 0.22), vec3(0.14, 0.0, 0.3), 0.03, 0.01);
if (tusk < d) { d = tusk; mat = 2.0; }
vec3 q = p - vec3(0.0, 0.57, -0.03);
if (abs(q.z) < 0.34) {
float qz = mod(q.z + 0.055, 0.11) - 0.055;
float lift = 0.03 * (1.0 - abs(q.z) / 0.34) - q.z * q.z * 0.5;
vec3 sp = vec3(q.x, q.y - lift + 0.03, qz);
sp.zy = rot2(-0.5) * sp.zy;
float spike = sdConeUp(sp, 0.05, 0.17) * 0.8;
if (spike < d) { d = spike; mat = 1.0; }
}
float tail = sdCapsule(p, vec3(0.0, 0.42, -0.38), vec3(0.0, 0.52 + 0.03 * sin(uTime * 6.0), -0.47), 0.025);
if (tail < d) { d = tail; mat = 1.0; }
return d * 0.9;
}
void entSurf(vec3 p, float mat, inout Surf s) {
if (mat > 0.5) { s.albedo = eColB; s.cover = 0.9; return; }
p.z -= bCharge; p.y -= bBob;
float belly = smoothstep(0.34, 0.2, p.y);
float stripe = smoothstep(0.1, 0.04, abs(p.x)) * smoothstep(0.4, 0.5, p.y);
s.albedo = eColA;
s.cover = mix(mix(0.82, 0.98, stripe), 0.12, belly);
s.ink = step(0.72, vnoise(p.xz * 26.0 + p.y * 17.0)) * (1.0 - belly) * 0.5;
s.wrap = 0.25;
vec3 h = p - vec3(0.0, 0.36, 0.34);
h.zy = rot2(bNod) * h.zy;
if (h.z > 0.02) {
float snout = smoothstep(0.1, 0.085, length(vec2(h.x, h.y + 0.06))) * step(0.26, h.z);
if (snout > 0.5) { s.albedo = eColC; s.cover = 0.6; s.ink = 0.0; }
float nostril = smoothstep(0.02, 0.012, length(vec2(abs(h.x) - 0.035, h.y + 0.055))) * step(0.3, h.z);
vec2 e = vec2(abs(h.x) - 0.105, h.y - 0.055);
float eye = smoothstep(0.034, 0.026, length(e));
float glint = smoothstep(0.014, 0.008, length(vec2(h.x - sign(h.x) * 0.105 + 0.01, e.y - 0.012)));
if (max(eye, nostril) > 0.5) { s.albedo = INK_BLACK; s.cover = 1.0 - glint * eye; s.solid = 1.0; s.ink = 0.0; }
else s.ink = max(s.ink, penLine(e.y - 0.045 + e.x * 0.5) * step(abs(e.x), 0.055));
}
}
`});nt({id:"wisp",boundY:.85,boundR:.75,steps:40,glsl:Ss+`
vec3 wCore; float wFlap, wPuff;
void entPose() {
float t = uTime * 2.0 + eLook.x * 6.28;
wCore = vec3(0.04 * sin(t * 0.7), 0.88 + 0.1 * sin(t), 0.0);
wFlap = sin(t * 2.4) * 0.35;
wPuff = 1.0;
if (ePose.y > 0.5 && ePose.y < 1.5) { float k = sin(saturate(ePose.z) * PI); wCore.z += k * 0.3; wPuff += k * 0.3; }
if (ePose.y > 2.5) wPuff -= 0.25 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
vec3 c = p - wCore;
float d = length(c) - 0.22 * wPuff;
float t = uTime * 3.0 + eLook.x * 6.28;
vec3 a = vec3(0.0);
for (int i = 1; i <= 4; i++) {
float fi = float(i);
vec3 b = vec3(0.07 * sin(t - fi * 0.9), -0.15 * fi, -0.06 * fi - 0.08 * ePose.w * fi);
d = smin(d, length(c - b) - (0.17 - 0.036 * fi) * wPuff, 0.12);
}
mat = 0.0;
vec3 f = c; f.x = abs(f.x);
f.xy = rot2(-0.3 + wFlap) * (f.xy - vec2(0.18, 0.0));
vec3 fr = vec3(0.17, 0.035, 0.085);
float fin = sdEllipsoid(f - vec3(0.14, 0.0, 0.0), fr);
if (fin < d) { d = fin; mat = 1.0; }
float halo = sdTorusY(c - vec3(0.0, 0.34 + 0.02 * sin(t), 0.0), 0.15, 0.018);
if (halo < d) { d = halo; mat = 2.0; }
return d * 0.85;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec3 c = p - wCore;
if (mat > 1.5) { s.albedo = eColC; s.cover = 0.9; return; }
if (mat > 0.5) { s.albedo = eColB; s.cover = 0.72; s.wrap = 0.6; s.ink = penLine(c.z) * 0.5; return; }
float fall = smoothstep(-0.6, 0.15, c.y);
s.albedo = mix(eColB, eColA, fall);
s.cover = mix(0.7, 0.06, fall);
s.glow = fall * 0.6;
s.wrap = 0.8;
if (c.z > 0.0 && length(c) < 0.3) paintEyes(s, c - vec3(0.0, 0.02, 0.0), 0.085, vec2(0.032, 0.055), eLook.x);
}
`});nt({id:"cragling",boundY:.65,boundR:1.05,steps:52,glsl:`
const vec3 CRAG_N[5] = vec3[5](vec3(0.83, 0.52, 0.21), vec3(-0.61, 0.61, 0.51), vec3(0.1, 0.7, -0.71),
vec3(-0.5, 0.31, -0.81), vec3(0.3, -0.9, 0.31));
float lump(vec3 c, float r, float seed) {
float d = length(c) - r;
for (int i = 0; i < 5; i++) d = max(d, dot(c, CRAG_N[i]) - r * (0.66 + 0.22 * fract(seed * (5.0 + float(i) * 2.7))));
return d - 0.03;
}
vec3 cFistL, cFistR; float cBob, cStomp;
void entPose() {
float s = sin(ePose.x) * ePose.w;
cBob = abs(cos(ePose.x)) * 0.05 * ePose.w + 0.012 * sin(uTime * 1.6 + eLook.x * 6.0);
cStomp = s;
cFistL = vec3(-0.5, 0.4 + cBob, 0.08 - s * 0.2);
cFistR = vec3(0.5, 0.4 + cBob, 0.08 + s * 0.2);
if (ePose.y > 0.5 && ePose.y < 1.5) {
float up = smoothstep(0.0, 0.4, ePose.z), down = smoothstep(0.4, 0.58, ePose.z), rec = smoothstep(0.7, 1.0, ePose.z);
vec3 hi = vec3(0.3, 1.25, 0.1), lo = vec3(0.26, 0.2, 0.62);
vec3 tgt = mix(mix(cFistR, hi, up), lo, down);
tgt = mix(tgt, cFistR, rec);
cFistR = tgt; cFistL = tgt * vec3(-1.0, 1.0, 1.0);
}
if (ePose.y > 2.5) cBob -= 0.06 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
mat = 0.0;
float d = lump(p - vec3(0.0, 0.55 + cBob, 0.0), 0.44, eLook.x);
d = min(d, lump(p - vec3(0.0, 1.02 + cBob, 0.06), 0.25, eLook.x + 0.31));
vec3 fl = p - cFistL; fl.xz = fl.zx;
d = min(d, lump(fl, 0.21, eLook.x + 0.53));
d = min(d, lump(p - cFistR, 0.21, eLook.x + 0.71));
vec3 lg = vec3(abs(p.x) - 0.17, p.y - 0.12 - max(cStomp * sign(p.x), 0.0) * 0.08, p.z - cStomp * sign(p.x) * 0.1);
d = min(d, sdRoundBox(lg, vec3(0.11, 0.12, 0.13), 0.04));
return d * 0.92;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec2 pv = pavers(p.xy * 3.4 + p.z * 2.3 + eLook.x * 20.0);
s.albedo = eColA;
s.cover = mix(0.5, 0.82, pv.y);
s.ink = penLine(0.5 * pv.x / 3.4) * 0.8;
float fist = step(min(length(p - cFistL), length(p - cFistR)), 0.3);
if (fist > 0.5) { s.albedo = eColB; s.cover = mix(0.7, 0.92, pv.y); }
float moss = smoothstep(0.75, 0.85, p.y - cBob) * step(p.y - cBob, 0.92) * step(0.45, vnoise(p.xz * 9.0));
if (moss > 0.5 && fist < 0.5) { s.albedo = P_SAGE; s.cover = 0.8; s.ink *= 0.4; }
vec3 f = p - vec3(0.0, 1.03 + cBob, 0.06);
if (f.z > 0.1) {
vec2 e = vec2(abs(f.x) - 0.09, f.y - 0.02);
float socket = smoothstep(0.055, 0.045, length(e * vec2(1.0, 1.4)));
float pupil = smoothstep(0.024, 0.016, length(e));
if (socket > 0.5) { s.albedo = eColB; s.cover = 0.9; s.ink = 0.0; }
if (pupil > 0.5) { s.albedo = INK_BLACK; s.cover = 1.0; s.solid = 1.0; }
}
}
`});nt({id:"shellsnap",boundY:.25,boundR:.85,steps:48,glsl:`
float cSway, cSnap, cBob;
void entPose() {
cSway = sin(ePose.x * 2.0) * 0.03 * ePose.w;
cBob = 0.012 * sin(uTime * 2.6 + eLook.x * 6.0) + abs(sin(ePose.x * 2.0)) * 0.02 * ePose.w;
cSnap = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) cSnap = sin(saturate(ePose.z) * PI);
if (ePose.y > 2.5) cBob -= 0.05 * (1.0 - ePose.z);
}
float entMap(vec3 p, out float mat) {
vec3 q = p - vec3(cSway, cBob, 0.0);
vec3 sr = vec3(0.37, 0.17, 0.29);
float shell = sdEllipsoid(q - vec3(0.0, 0.24, 0.0), sr);
shell = max(shell, 0.17 - q.y) ;
float under = sdEllipsoid(q - vec3(0.0, 0.2, 0.0), vec3(0.33, 0.1, 0.25));
float d = min(shell, under);
mat = shell < under ? 0.0 : 2.0;
vec3 a = vec3(abs(q.x), q.y, q.z);
float sgn = sign(q.x);
float legs = 1e3;
for (int i = 0; i < 3; i++) {
float z = -0.16 + 0.14 * float(i);
float ph = sin(ePose.x * 2.0 + float(i) * 2.1 + sgn * 1.2) * ePose.w;
vec3 knee = vec3(0.44, 0.24 + max(ph, 0.0) * 0.06, z * 1.3);
vec3 tip = vec3(0.56, 0.0 + max(ph, 0.0) * 0.07 - cBob, z * 1.6 + ph * 0.05);
legs = min(legs, min(sdCapsule(a, vec3(0.28, 0.2, z), knee, 0.035), sdTaper(a, knee, tip, 0.032, 0.015)));
}
if (legs < d) { d = legs; mat = 2.0; }
vec3 cl = vec3(0.38 - 0.1 * cSnap, 0.24 + 0.14 * cSnap, 0.3 + 0.22 * cSnap);
float arm = sdCapsule(a, vec3(0.26, 0.2, 0.18), cl, 0.045);
vec3 cq = a - cl;
float claw = length(cq * vec3(1.0, 1.15, 0.85)) - 0.13;
claw = max(claw, -sdBox(cq - vec3(0.0, 0.0, 0.12), vec3(0.2, 0.02 + 0.03 * (1.0 - cSnap), 0.1)));
claw = min(claw, arm);
if (claw < d) { d = claw; mat = 1.0; }
float stalk = sdCapsule(a, vec3(0.09, 0.3, 0.22), vec3(0.1, 0.46, 0.26), 0.022);
float eye = length(a - vec3(0.1, 0.48, 0.26)) - 0.055;
if (stalk < d) { d = stalk; mat = 2.0; }
if (eye < d) { d = eye; mat = 3.0; }
return d * 0.85;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec3 q = p - vec3(cSway, cBob, 0.0);
if (mat > 2.5) {
s.albedo = P_CREAM; s.cover = 0.06;
vec3 e = vec3(abs(q.x), q.y, q.z) - vec3(0.1, 0.48, 0.26);
if (length(e.xy - vec2(0.0, 0.005)) < 0.03 && e.z > 0.0) { s.albedo = INK_BLACK; s.cover = 1.0; s.solid = 1.0; }
return;
}
if (mat > 1.5) { s.albedo = eColC; s.cover = mix(0.7, 0.15, step(q.y, 0.2) * step(length(q.xz), 0.3)); return; }
if (mat > 0.5) { s.albedo = eColB; s.cover = 0.88; return; }
float r = length(q.xz / vec2(0.37, 0.29));
vec2 v = voronoi(q.xz * 9.0 + eLook.x * 20.0);
float freckle = smoothstep(0.16, 0.1, v.x) * step(0.5, v.y);
s.albedo = eColA;
s.cover = mix(mix(0.78, 0.92, smoothstep(0.5, 1.0, r)), 0.0, freckle);
s.ink = penLine((abs(fract(r * 2.5) - 0.5)) / 2.5 * 0.3) * 0.6;
}
`});nt({id:"drop",boundY:.32,boundR:.42,steps:36,glsl:`
float dBob; mat2 dSpin;
void entPose() {
dBob = 0.2 + 0.05 * sin(uTime * 2.6 + eLook.x * 6.28) + ePose.w;
dSpin = rot2(uTime * 1.8 + eLook.x * 6.28);
}
float entMap(vec3 p, out float mat) {
vec3 q = p - vec3(0.0, dBob, 0.0);
q.xz = dSpin * q.xz;
mat = 0.0;
if (eExtra < 0.5) {
float c1 = max(length(q.xy) - 0.14, abs(q.z) - 0.025);
float c2 = max(length(q.xy - vec2(0.12, -0.06)) - 0.11, abs(q.z + 0.07) - 0.022);
return min(c1, c2) - 0.008;
}
if (eExtra < 1.5) {
float sack = length(q * vec3(1.0, 1.15, 1.0) + vec3(0.0, 0.02, 0.0)) - 0.15;
float neck = sdCapsule(q, vec3(0.0, 0.1, 0.0), vec3(0.0, 0.19, 0.0), 0.05);
float tie = sdTorusY(q - vec3(0.0, 0.13, 0.0), 0.055, 0.016);
float d = smin(sack, neck, 0.05);
if (tie < d) { d = tie; mat = 1.0; }
return d;
}
if (eExtra < 2.5) {
float flask = length(q + vec3(0.0, 0.03, 0.0)) - 0.13;
float neck = sdCylinder(q - vec3(0.0, 0.06, 0.0), 0.045, 0.1);
float cork = sdCylinder(q - vec3(0.0, 0.16, 0.0), 0.05, 0.04);
float d = smin(flask, neck, 0.03);
if (cork < d) { d = cork; mat = 1.0; }
return d;
}
if (eExtra > 3.5) {
if (eExtra < 4.5) {
float blade = sdBox(q - vec3(0.0, 0.08, 0.0), vec3(0.034, 0.19, 0.011)) - 0.006;
blade = max(blade, q.y - 0.27 + abs(q.x) * 1.4);
float guard = sdBox(q - vec3(0.0, -0.12, 0.0), vec3(0.1, 0.018, 0.025));
float grip = sdCapsule(q, vec3(0.0, -0.14, 0.0), vec3(0.0, -0.24, 0.0), 0.022);
float pommel = length(q - vec3(0.0, -0.26, 0.0)) - 0.032;
float hilt = min(min(guard, grip), pommel);
if (hilt < blade) mat = 1.0;
return min(blade, hilt);
}
if (eExtra < 5.5) {
float shaft = sdCapsule(q, vec3(-0.06, -0.26, 0.0), vec3(0.05, 0.22, 0.0), 0.024);
float head = length(q - vec3(0.06, 0.26, 0.0)) - 0.06;
if (head < shaft) mat = 1.0;
return min(shaft, head);
}
if (eExtra < 6.5) {
float body = sdRoundBox(q - vec3(0.0, -0.01, 0.0), vec3(0.11, 0.15, 0.04), 0.03);
float arms = min(sdCapsule(q, vec3(-0.1, 0.1, 0.0), vec3(-0.19, -0.03, 0.0), 0.04), sdCapsule(q, vec3(0.1, 0.1, 0.0), vec3(0.19, -0.03, 0.0), 0.04));
float collar = sdTorusY(q - vec3(0.0, 0.14, 0.0), 0.05, 0.018);
if (collar < min(body, arms)) mat = 1.0;
return min(min(body, arms), collar);
}
if (eExtra < 7.5) {
float band = length(vec2(length(q.xy) - 0.1, q.z)) - 0.022;
float stone = length(q - vec3(0.0, 0.12, 0.0)) - 0.045;
if (stone < band) mat = 1.0;
return min(band, stone);
}
float disc = max(length(q.xy) - 0.17, abs(q.z) - 0.025) - 0.01;
float boss = length(q - vec3(0.0, 0.0, 0.03)) - 0.045;
if (boss < disc) mat = 1.0;
return min(disc, boss);
}
float hx = max(abs(q.x) * 0.866 + abs(q.z) * 0.5, abs(q.z));
return max(hx - 0.12 + abs(q.y) * 0.7, abs(q.y) - 0.17) * 0.8;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec3 q = p - vec3(0.0, dBob, 0.0);
q.xz = dSpin * q.xz;
if (eExtra < 0.5) {
s.albedo = P_SUN; s.cover = 0.85;
s.ink = penLine(length(q.xy) - 0.095) * 0.6;
} else if (eExtra < 1.5) {
s.albedo = mat > 0.5 ? P_BRICK : P_TAN; s.cover = mat > 0.5 ? 0.9 : 0.7;
} else if (eExtra < 2.5) {
s.albedo = mat > 0.5 ? P_BARK : eColA;
s.cover = mat > 0.5 ? 0.85 : mix(0.06, 0.88, step(q.y, 0.0));
s.ink = mat > 0.5 ? 0.0 : penLine(q.y) * 0.7;
} else if (eExtra > 3.5) {
s.albedo = mat > 0.5 ? P_BARK : eColA;
s.cover = mat > 0.5 ? 0.85 : 0.7;
if (eExtra < 4.5 && mat < 0.5) { s.albedo = mix(P_SLATE, eColA, 0.6); s.cover = 0.35; }
if (eExtra > 6.5 && eExtra < 7.5 && mat > 0.5) { s.albedo = eColA; s.cover = 0.9; s.glow = 0.3; }
} else {
s.albedo = eColA; s.cover = mix(0.85, 0.15, step(0.0, q.x * 0.6 + q.y));
s.glow = 0.25;
}
}
`});nt({id:"inkbat",boundY:1.1,boundR:.95,steps:44,glsl:Ss+`
vec3 bCore; float bFlap, bDive, bSq;
float bWing(vec3 q, vec2 r) {
float e = (length(q.xz / r) - 1.0) * min(r.x, r.y);
vec2 w = vec2(e, abs(q.y) - 0.03);
return min(max(w.x, w.y), 0.0) + length(max(w, 0.0));
}
void entPose() {
float t = uTime * 7.0 + eLook.x * 6.28;
bFlap = sin(t) * (0.5 + 0.2 * saturate(ePose.w));
bCore = vec3(0.0, 0.85 + 0.07 * sin(t * 0.5), 0.0);
bDive = 0.0; bSq = 1.0;
if (ePose.y > 0.5 && ePose.y < 1.5) { float k = sin(saturate(ePose.z) * PI); bDive = k; bCore.z += k * 0.35; bCore.y -= k * 0.25; }
if (ePose.y > 2.5) { bCore.y -= 0.6 * (1.0 - ePose.z); bFlap *= ePose.z; bSq = 0.8; }
}
float entMap(vec3 p, out float mat) {
vec3 c = p - bCore;
c.yz = rot2(-0.35 * bDive) * c.yz;
float d = sdEllipsoid(c, vec3(0.17, 0.15, 0.22) * bSq);
mat = 0.0;
d = smin(d, sdEllipsoid(c - vec3(0.0, 0.07, 0.2), vec3(0.11, 0.1, 0.1)), 0.06);
vec3 e = c - vec3(0.0, 0.2, 0.2); e.x = abs(e.x) - 0.07;
float ear = sdTaper(e, vec3(0.0), vec3(0.0, 0.15, -0.04), 0.045, 0.01);
d = smin(d, ear, 0.03);
vec3 f = vec3(abs(c.x), c.y, c.z);
f.xy = rot2(bFlap) * (f.xy - vec2(0.12, 0.04));
float wing = bWing(f - vec3(0.2, 0.0, -0.03), vec2(0.2, 0.13));
float wing2 = bWing(f - vec3(0.36, 0.0, -0.1), vec2(0.13, 0.09));
wing = smin(wing, wing2, 0.08);
if (wing < d) { d = wing; mat = 1.0; }
return d * 0.8;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec3 c = p - bCore;
if (mat > 0.5) {
float rib = penLine(sin(c.x * 22.0 + c.z * 6.0) * 0.5);
s.albedo = mix(eColB, eColA, smoothstep(0.1, 0.5, abs(c.x)));
s.cover = 0.55; s.wrap = 0.5; s.ink = rib * 0.6;
return;
}
s.albedo = mix(eColA, eColB, smoothstep(0.0, 0.2, c.y + 0.1));
s.cover = 0.75; s.wrap = 0.4;
s.ink = penLine(c.z * 3.0 + c.x) * 0.35;
if (c.z > 0.12) {
vec3 f = c - vec3(0.0, 0.1, 0.2);
float fang = smoothstep(0.012, 0.006, length(vec2(abs(f.x) - 0.035, f.y + 0.085))) * step(0.1, f.z);
if (fang > 0.5) { s.albedo = eColC; s.cover = 1.0; s.ink = 0.0; }
paintEyes(s, f, 0.055, vec2(0.03, 0.04), eLook.x);
}
}
`});nt({id:"reedsnake",boundY:.8,boundR:1.3,steps:48,glsl:Ss+`
float rWave, rRise, rLunge;
void entPose() {
rWave = ePose.x * 1.0 + uTime * 1.2;
rRise = 0.34 + 0.04 * sin(uTime * 1.7 + eLook.x * 6.0);
rLunge = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) { float k = sin(saturate(ePose.z) * PI); rRise += 0.2 * k; rLunge = k * 0.5; }
if (ePose.y > 2.5) { rRise = 0.05; }
}
vec3 rPt(float fi) {
float k = fi / 8.0;
float amp = (0.14 + 0.3 * k) * (0.7 + saturate(ePose.w));
vec3 c = vec3(sin(rWave - fi * 0.9) * amp, 0.1, 0.62 + rLunge - fi * 0.19);
float lift = (1.0 - k) * (1.0 - k);
c.y += rRise * lift * 2.2 + 0.05 * sin(fi * 1.7 + rWave);
return c;
}
float entMap(vec3 p, out float mat) {
mat = 0.0;
float d = 1e5;
vec3 prev = rPt(0.0);
for (int i = 1; i < 9; i++) {
float fi = float(i);
vec3 cur = rPt(fi);
float k0 = (fi - 1.0) / 8.0, k1 = fi / 8.0;
d = smin(d, sdTaper(p, prev, cur, mix(0.17, 0.05, k0), mix(0.17, 0.05, k1)), 0.05);
prev = cur;
}
vec3 hp = vec3(sin(rWave) * 0.05 * (0.4 + saturate(ePose.w)), 0.1 + rRise * 2.2, 0.62 + rLunge);
float head = sdEllipsoid(p - hp - vec3(0.0, 0.0, 0.1), vec3(0.15, 0.1, 0.2));
d = smin(d, head, 0.07);
return d * 0.7;
}
void entSurf(vec3 p, float mat, inout Surf s) {
float band = sin(p.z * 18.0 + sin(rWave) * 0.4);
s.albedo = mix(eColA, eColB, smoothstep(-0.2, 0.6, band));
s.cover = 0.7; s.wrap = 0.5;
s.ink = penLine(band * 0.2) * 0.5;
float belly = smoothstep(0.1, -0.02, p.y - 0.08);
s.albedo = mix(s.albedo, eColC, belly * 0.6);
vec3 hp = vec3(0.0, 0.1 + rRise * 2.2, 0.62 + rLunge);
vec3 h = p - hp;
if (h.z > 0.08 && h.y > -0.05 && abs(h.x) < 0.14) {
paintEyes(s, vec3(h.x, h.y - 0.02, h.z), 0.065, vec2(0.026, 0.032), eLook.x);
}
}
`});nt({id:"inkjelly",boundY:.95,boundR:.8,steps:44,glsl:Ss+`
vec3 jCore; float jPulse, jLunge;
void entPose() {
float t = uTime * 2.2 + eLook.x * 6.28;
jPulse = sin(t);
jCore = vec3(0.0, 0.85 + 0.06 * sin(t * 0.5), 0.0);
jLunge = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) { float k = sin(saturate(ePose.z) * PI); jLunge = k; jCore.z += k * 0.3; }
if (ePose.y > 2.5) { jCore.y -= 0.5 * (1.0 - ePose.z); jPulse *= ePose.z; }
}
float entMap(vec3 p, out float mat) {
vec3 c = p - jCore;
float sq = 1.0 + 0.1 * jPulse;
float d = sdEllipsoid(c - vec3(0.0, 0.04, 0.0), vec3(0.3 / sq, 0.22 * sq, 0.3 / sq));
d = max(d, -(c.y + 0.02 - 0.0) + 0.0 * c.x);
mat = 0.0;
float t = uTime * 3.0 + eLook.x * 6.28;
for (int i = 0; i < 5; i++) {
float fi = float(i);
float a = fi * 1.2566;
vec3 root = vec3(cos(a) * 0.17, -0.02, sin(a) * 0.17);
vec3 tip = root + vec3(0.06 * sin(t + fi * 1.3), -0.46 - 0.05 * jPulse - 0.12 * ePose.w * 0.0, -0.05 - 0.12 * saturate(ePose.w) + 0.05 * cos(t + fi));
float ten = sdTaper(c, root, tip, 0.045, 0.012);
if (ten < d) { d = ten; mat = 1.0; }
}
return d * 0.8;
}
void entSurf(vec3 p, float mat, inout Surf s) {
vec3 c = p - jCore;
if (mat > 0.5) {
s.albedo = mix(eColB, eColA, smoothstep(-0.5, 0.0, c.y));
s.cover = 0.5; s.wrap = 0.6; s.ink = penLine(c.y * 9.0 + sin(uTime * 3.0 + c.x * 6.0)) * 0.4;
return;
}
float rim = smoothstep(0.3, 0.0, length(c.xz));
s.albedo = mix(eColB, eColA, rim);
s.cover = mix(0.8, 0.55, rim);
s.glow = 0.3 * rim;
s.wrap = 0.7;
s.ink = penLine(atan(c.z, c.x) * 3.0) * 0.3;
if (c.z > 0.08 && c.y > -0.05) paintEyes(s, c - vec3(0.0, 0.07, 0.0), 0.09, vec2(0.034, 0.05), eLook.x);
}
`});nt({id:"ironbeetle",boundY:.7,boundR:.9,steps:44,glsl:Ss+`
float tPh, tMv, tHead, tCrouch;
void entPose() {
tPh = ePose.x * 1.0;
tMv = saturate(ePose.w);
tHead = 0.0; tCrouch = 0.0;
if (ePose.y > 0.5 && ePose.y < 1.5) { float k = sin(saturate(ePose.z) * PI); tHead = k; tCrouch = k * 0.5; }
if (ePose.y > 2.5) tCrouch = 0.8 * (1.0 - ePose.z) + 0.1;
}
float entMap(vec3 p, out float mat) {
mat = 0.0;
vec3 b = p - vec3(0.0, 0.3 - 0.07 * tCrouch, -0.03);
float d = sdEllipsoid(b, vec3(0.34, 0.22, 0.42));
vec3 h = p - vec3(0.0, 0.26 - 0.08 * tCrouch, 0.4 + 0.08 * tHead);
d = smin(d, sdEllipsoid(h, vec3(0.16, 0.12, 0.15)), 0.05);
vec3 hp = h - vec3(0.0, 0.07, 0.1); hp.yz = rot2(-0.5 - tHead * 0.7) * hp.yz;
float horn = sdTaper(hp, vec3(0.0), vec3(0.0, 0.0, 0.34), 0.05, 0.012);
if (horn < d) { d = horn; mat = 2.0; }
for (int i = 0; i < 3; i++) {
float fi = float(i);
float z = 0.2 - fi * 0.22;
for (int s = 0; s < 2; s++) {
float sg = s == 0 ? 1.0 : -1.0;
float ph = sin(tPh * 2.0 + fi * 2.1 + sg * 1.6) * tMv;
vec3 hip = vec3(sg * 0.28, 0.2, z);
vec3 foot = vec3(sg * 0.5, 0.0, z + ph * 0.12);
vec3 knee = vec3(sg * 0.46, 0.3 + abs(ph) * 0.05, z + ph * 0.05);
float leg = min(sdCapsule(p, hip, knee, 0.025), sdCapsule(p, knee, foot, 0.02));
if (leg < d) { d = leg; mat = 1.0; }
}
}
return d * 0.85;
}
void entSurf(vec3 p, float mat, inout Surf s) {
if (mat > 1.5) { s.albedo = eColC; s.cover = 0.9; s.wrap = 0.4; return; }
if (mat > 0.5) { s.albedo = INK_BLACK * 0.5 + eColB * 0.5; s.cover = 0.8; s.wrap = 0.3; return; }
vec3 b = p - vec3(0.0, 0.3 - 0.07 * tCrouch, -0.03);
float seam = smoothstep(0.012, 0.0, abs(b.x));
float plate = smoothstep(0.015, 0.0, abs(fract(b.z * 3.2 + 0.5) - 0.5) - 0.02);
s.albedo = mix(eColA, eColB, smoothstep(-0.1, 0.3, b.y));
s.albedo = mix(s.albedo, INK_BLACK, max(seam, plate * 0.6) * 0.7);
s.cover = 0.85; s.wrap = 0.35;
s.ink = max(seam, plate) * 0.6;
vec3 h = p - vec3(0.0, 0.26 - 0.08 * tCrouch, 0.4 + 0.08 * tHead);
if (h.z > 0.06) paintEyes(s, h - vec3(0.0, 0.03, 0.0), 0.075, vec2(0.028, 0.034), eLook.x);
}
`});nt({id:"arrow",boundY:0,boundR:.4,steps:40,glsl:`
mat2 aTilt;
void entPose() { aTilt = rot2(-ePose.x); }
float entMap(vec3 p, out float mat) {
vec3 q = p;
q.yz = aTilt * q.yz;
float shaft = sdCapsule(q, vec3(0.0, 0.0, -0.3), vec3(0.0, 0.0, 0.2), 0.017);
vec3 h = q - vec3(0.0, 0.0, 0.18);
float head = max(length(h.xy) - 0.052 * (1.0 - h.z / 0.15), max(-h.z, h.z - 0.15)) * 0.8;
vec3 f = q - vec3(0.0, 0.0, -0.24);
float sweep = 0.5 * clamp(f.z + 0.07, 0.0, 0.14);
float fl = min(sdBox(f, vec3(0.05 - sweep, 0.004, 0.07)), sdBox(f, vec3(0.004, 0.05 - sweep, 0.07)));
mat = 0.0;
float d = shaft;
if (head < d) { d = head; mat = 1.0; }
if (fl < d) { d = fl; mat = 2.0; }
return d;
}
void entSurf(vec3 p, float mat, inout Surf s) {
if (mat < 0.5) { s.albedo = P_BARK; s.cover = 0.75; }
else if (mat < 1.5) { s.albedo = P_SLATE; s.cover = 0.25; }
else { s.albedo = eColA; s.cover = 0.9; }
}
`});const Za={dims:[90,97,91],cube:384,file:"static/cyborg-head"};let jt=null;const Y0=s=>new Promise((e,t)=>{const a=new Image;a.onload=()=>e(a),a.onerror=()=>t(new Error(`Could not load ${s}`)),a.src=s});async function G0(s){const[t,a]=await Promise.all([fetch(`./${Za.file}.bin`).then(h=>{if(!h.ok)throw new Error(`head ${h.status}`);return h.arrayBuffer()}),Y0(`./${Za.file}.jpg`)]),[o,n,i]=Za.dims;if(t.byteLength!==o*n*i)throw new Error("head volume has the wrong size");s.bindTexture(s.TEXTURE_3D,jt.sdf),s.pixelStorei(s.UNPACK_ALIGNMENT,1),s.texImage3D(s.TEXTURE_3D,0,s.R8,o,n,i,0,s.RED,s.UNSIGNED_BYTE,new Uint8Array(t)),s.pixelStorei(s.UNPACK_ALIGNMENT,4);const r=Za.cube,l=document.createElement("canvas");l.width=r*6,l.height=r;const c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(a,0,0),s.bindTexture(s.TEXTURE_CUBE_MAP,jt.col);for(let h=0;h<6;h++){const p=new Uint8Array(c.getImageData(h*r,0,r,r).data.buffer);s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+h,0,s.RGBA,r,r,0,s.RGBA,s.UNSIGNED_BYTE,p)}s.generateMipmap(s.TEXTURE_CUBE_MAP),s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),jt.ready=1}function X0(s){if(jt)return;const e=s.createTexture();s.bindTexture(s.TEXTURE_3D,e),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_3D,s.TEXTURE_MAG_FILTER,s.LINEAR);for(const a of[s.TEXTURE_WRAP_S,s.TEXTURE_WRAP_T,s.TEXTURE_WRAP_R])s.texParameteri(s.TEXTURE_3D,a,s.CLAMP_TO_EDGE);s.texImage3D(s.TEXTURE_3D,0,s.R8,1,1,1,0,s.RED,s.UNSIGNED_BYTE,new Uint8Array([255]));const t=s.createTexture();s.bindTexture(s.TEXTURE_CUBE_MAP,t);for(let a=0;a<6;a++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,new Uint8Array([70,56,50,255]));s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAG_FILTER,s.LINEAR),jt={sdf:e,col:t,ready:0},G0(s).catch(a=>console.warn("Cyborg head unavailable:",a))}function W0(s,e){jt&&(s.tex("uHeadSdf",jt.sdf,e.TEXTURE_3D).tex("uHeadCol",jt.col,e.TEXTURE_CUBE_MAP),s.set("uHeadReady",jt.ready))}nt({id:"cyborg",boundY:.82,boundR:1.12,steps:84,again:0,init:X0,bind:W0,glsl:`
${Fl}
uniform highp sampler3D uHeadSdf;
uniform samplerCube uHeadCol;
uniform float uHeadReady;
const vec3 HEAD_LO = vec3(-0.41336, -0.44391, -0.42063);
const vec3 HEAD_HI = vec3(0.42364, 0.45819, 0.42567);
const vec3 HEAD_LENS = vec3(0.1157, -0.0279, 0.289);
const vec3 HEAD_EYE = vec3(0.0, 0.02, -0.02);
const float HEAD_RANGE = 0.06;
const float HEAD_K = 0.88;
const vec3 CY_GLOW = vec3(0.36, 0.92, 1.0);
const vec3 CY_PLATE = vec3(0.9, 0.91, 0.94);
const vec3 CY_SUIT = vec3(0.19, 0.2, 0.26);
const vec3 CY_METAL = vec3(0.34, 0.36, 0.44);
vec3 cShL, cShR, cElL, cElR, cHipL, cHipR, cKnL, cKnR, cAim, cMuzzle, cHeadAt, cBadge;
float cGlow;
vec3 joint(vec3 a, vec3 b, float la, float lb, vec3 pole) {
vec3 ab = b - a;
float len = max(length(ab), 1e-3);
vec3 dir = ab / len;
float d = min(len, la + lb - 1e-3);
float x = (la * la - lb * lb + d * d) / (2.0 * d);
float h = sqrt(max(la * la - x * x, 0.0));
return a + dir * x + normalize(pole - dir * dot(pole, dir) + 1e-4) * h;
}
void entPose() {
gCannon = true;
basePose();
cShL = hChest + vec3(-0.25, 0.06, -0.01);
cShR = hChest + vec3(0.25, 0.06, -0.01);
cElL = joint(cShL, hHandL, 0.17, 0.18, vec3(-0.35, -0.2, -1.0));
cElR = joint(cShR, hHandR, 0.17, 0.18, vec3(0.35, -0.2, -1.0));
cHipL = hHip + vec3(-0.1, -0.03, 0.0);
cHipR = hHip + vec3(0.1, -0.03, 0.0);
cKnL = joint(cHipL, hFootL + vec3(0.0, 0.09, 0.0), 0.17, 0.17, vec3(0.0, 0.0, 1.0));
cKnR = joint(cHipR, hFootR + vec3(0.0, 0.09, 0.0), 0.17, 0.17, vec3(0.0, 0.0, 1.0));
cAim = normalize(hHandR - cElR);
cMuzzle = hHandR + cAim * 0.14;
cHeadAt = hHead + vec3(0.0, 0.03, 0.0);
cBadge = hChest + vec3(0.0, 0.0, 0.152);
cGlow = 0.6 + 0.4 * hDraw;
}
float headMap(vec3 p) {
vec3 q = (p - cHeadAt) / HEAD_K;
if (uHeadReady < 0.5) return (length(q - vec3(0.0, 0.0, 0.03)) - 0.31) * HEAD_K;
float box = sdBox(q - (HEAD_LO + HEAD_HI) * 0.5, (HEAD_HI - HEAD_LO) * 0.5);
if (box > 0.0) return (box + 0.036) * HEAD_K;
float s = texture(uHeadSdf, (q - HEAD_LO) / (HEAD_HI - HEAD_LO)).r;
return (s - 0.5) * 2.0 * HEAD_RANGE * HEAD_K;
}
float entMap(vec3 p, out float mat) {
float d = headMap(p);
mat = 0.0;
float suit = sdCapsule(p, hChest + vec3(0.0, 0.06, -0.01), cHeadAt + vec3(0.0, -0.22, -0.05), 0.072);
suit = min(suit, sdTaper(p, hHip + vec3(0.0, 0.06, 0.0), hChest + vec3(0.0, -0.1, 0.0), 0.125, 0.15));
suit = min(suit, min(sdCapsule(p, cShL, cElL, 0.05), sdCapsule(p, cShR, cElR, 0.05)));
suit = min(suit, min(length(p - cElL) - 0.058, length(p - cElR) - 0.058));
suit = min(suit, min(sdCapsule(p, cHipL, cKnL, 0.058), sdCapsule(p, cHipR, cKnR, 0.058)));
if (suit < d) { d = suit; mat = 2.0; }
float plate = sdEllipsoid(p - hChest - vec3(0.0, -0.005, 0.005), vec3(0.235, 0.18, 0.158));
plate = min(plate, sdEllipsoid(p - hHip - vec3(0.0, 0.02, 0.0), vec3(0.168, 0.092, 0.132)));
vec3 pl = p - cShL - vec3(-0.035, 0.035, 0.0), pr = p - cShR - vec3(0.035, 0.035, 0.0);
plate = min(plate, max(min(sdEllipsoid(pl, vec3(0.125, 0.092, 0.125)), sdEllipsoid(pr, vec3(0.125, 0.092, 0.125))), hChest.y - 0.05 - p.y));
vec3 fl = normalize(hHandL - cElL);
plate = min(plate, sdTaper(p, cElL + fl * 0.03, hHandL - fl * 0.02, 0.06, 0.068));
plate = min(plate, min(sdTaper(p, cHipL + vec3(0.0, -0.03, 0.012), cKnL, 0.076, 0.064), sdTaper(p, cHipR + vec3(0.0, -0.03, 0.012), cKnR, 0.076, 0.064)));
plate = min(plate, min(sdTaper(p, cKnL, hFootL + vec3(0.0, 0.1, 0.0), 0.064, 0.058), sdTaper(p, cKnR, hFootR + vec3(0.0, 0.1, 0.0), 0.064, 0.058)));
if (plate < d) { d = plate; mat = 1.0; }
vec3 e = p - cBadge;
float badge = max(length(e.xy) - 0.098, abs(e.z) - 0.026) - 0.008;
if (badge < d) { d = badge; mat = 3.0; }
float metal = sdTaper(p, cElR - cAim * 0.02, cMuzzle, 0.082, 0.075);
metal = max(metal, -sdCapsule(p, cMuzzle - cAim * 0.06, cMuzzle + cAim * 0.06, 0.042));
metal = min(metal, length(p - hHandL) - 0.066);
metal = min(metal, min(sdBoot(p, hFootL, cKnL, 0.17), sdBoot(p, hFootR, cKnR, 0.17)));
metal = min(metal, sdTorusY(p - hHip - vec3(0.0, 0.08, 0.0), 0.15, 0.026));
vec3 bp = p - hChest - vec3(0.0, -0.02, -0.17);
metal = min(metal, sdRoundBox(bp, vec3(0.13, 0.15, 0.06), 0.035));
vec2 nz = vec2(abs(bp.x) - 0.075, bp.z);
metal = min(metal, max(length(nz) - 0.038, abs(bp.y + 0.19) - 0.05));
if (metal < d) { d = metal; mat = 5.0; }
float accent = sdTorusY(p - hChest - vec3(0.0, 0.135, -0.005), 0.112, 0.038);
accent = min(accent, min(length(p - cKnL - vec3(0.0, 0.01, 0.05)) - 0.046, length(p - cKnR - vec3(0.0, 0.01, 0.05)) - 0.046));
if (accent < d) { d = accent; mat = 6.0; }
float glow = length(p - cMuzzle + cAim * 0.03) - 0.036;
glow = min(glow, length(p - hHip - vec3(0.0, 0.08, 0.162)) - 0.03);
float burn = 0.05 + 0.16 * eMove + 0.05 * sin(uTime * 37.0 + eLook.x * 11.0);
vec3 fq = vec3(nz.x, bp.y + 0.24, nz.y);
glow = min(glow, sdTaper(fq, vec3(0.0), vec3(0.0, -burn, 0.0), 0.03, 0.006));
if (glow < d) { d = glow; mat = 4.0; }
float lens = length(p - cHeadAt - HEAD_LENS * HEAD_K) - 0.042 * HEAD_K;
if (lens < d) { d = lens; mat = 7.0; }
return d;
}
void entSurf(vec3 p, float mat, inout Surf s) {
int m = int(mat + 0.5);
if (m == 0) {
vec3 dq = (p - cHeadAt) / HEAD_K - HEAD_EYE;
vec3 d = normalize(dq);
vec3 c = uHeadReady > 0.5 ? texture(uHeadCol, d).rgb : P_TAN;
vec3 t1 = normalize(cross(d, abs(d.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
vec3 t2 = cross(d, t1);
float e = gPen * 0.55 / (HEAD_K * max(length(dq), 0.05));
vec3 gx = texture(uHeadCol, normalize(d + t1 * e)).rgb - texture(uHeadCol, normalize(d - t1 * e)).rgb;
vec3 gy = texture(uHeadCol, normalize(d + t2 * e)).rgb - texture(uHeadCol, normalize(d - t2 * e)).rgb;
float lum = dot(c, vec3(0.3, 0.55, 0.15));
s.albedo = c;
s.cover = mix(0.96, 0.8, smoothstep(0.3, 0.75, lum));
s.solid = 0.62; s.wrap = 0.3; s.occ = 0.4;
s.ink = uHeadReady > 0.5 ? smoothstep(0.42, 0.7, length(gx) + length(gy)) * 0.65 : 0.0;
float lens = smoothstep(0.12, 0.3, min(c.g, c.b) - c.r) * step(0.5, c.b);
if (lens > 0.5) { s.albedo = mix(CY_GLOW, vec3(1.0), 0.3 + 0.3 * cGlow); s.cover = 1.0; s.solid = 1.0; s.glow = 1.0; s.ink *= 0.4; }
} else if (m == 1) {
s.albedo = CY_PLATE; s.cover = 0.2; s.wrap = 0.25;
vec3 c = p - hChest;
bool torso = abs(c.y) < 0.19 && length(c.xz) < 0.26;
if (torso) {
float seam = abs(c.y + 0.115) - 0.006;
if (seam < 0.0 && c.z > 0.04) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; }
s.ink = max(penLine(c.y - 0.07) * step(abs(c.x), 0.2) * 0.6, penLine(abs(c.x) - 0.13) * step(0.03, c.z) * step(c.y, 0.07) * 0.5);
}
if (p.y > hChest.y + 0.02 && abs(c.x) > 0.17) {
s.albedo = eColA; s.cover = 0.85;
s.ink = penLine(p.y - hChest.y - 0.1) * 0.7;
}
if (p.y < hHip.y - 0.04) {
vec3 kn = length(p - cKnL) < length(p - cKnR) ? cKnL : cKnR;
float stripe = abs(p.x - kn.x) - 0.011;
if (stripe < 0.0 && p.z > kn.z + 0.03) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; }
s.ink = penLine(p.y - kn.y + 0.01) * 0.6;
}
float fore = dot(p - cElL, normalize(hHandL - cElL));
if (length(p - hHandL) < 0.22 && abs(fore - 0.1) < 0.008) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; }
} else if (m == 2) {
s.albedo = CY_SUIT; s.cover = 0.9;
s.ink = penLine(sin((p.y + p.x * 0.3) * 120.0) * 0.004) * 0.25;
} else if (m == 3) {
vec3 e = p - cBadge;
float r = length(e.xy), ang = atan(e.y, e.x);
vec2 h = abs(rot2(uTime * 0.6) * e.xy);
float hexa = smoothstep(0.007, 0.003, abs(max(dot(h, vec2(0.5, 0.8660254)), h.x) - 0.046));
float ring = smoothstep(0.009, 0.004, abs(r - 0.088));
float ticks = step(0.5, fract(ang / 6.2832 * 12.0 - uTime * 0.4)) * smoothstep(0.006, 0.002, abs(r - 0.069));
float core = smoothstep(0.026, 0.018, r);
float lit = max(max(ring, hexa), max(ticks, core)) * step(0.0, e.z);
s.albedo = INK_BLACK; s.cover = 1.0; s.solid = 1.0;
if (lit > 0.4) { s.albedo = mix(CY_GLOW, vec3(1.0), core * 0.7); s.glow = 0.8 + 0.2 * sin(uTime * 4.0); }
s.ink = penLine(r - 0.104) * 0.9;
} else if (m == 4) {
s.albedo = mix(CY_GLOW, vec3(1.0), 0.3); s.cover = 1.0; s.solid = 1.0; s.glow = 1.0;
} else if (m == 7) {
vec3 l = p - cHeadAt - HEAD_LENS * HEAD_K;
float r = length(l.xy) / (0.042 * HEAD_K);
s.albedo = mix(vec3(1.0), CY_GLOW, smoothstep(0.2, 0.5, r * (1.1 - 0.25 * cGlow)));
if (r > 0.78) s.albedo = CY_GLOW * 0.8;
s.cover = 1.0; s.solid = 1.0; s.glow = 1.0;
s.ink = smoothstep(0.86, 0.94, r) * 0.7;
} else if (m == 5) {
s.albedo = CY_METAL; s.cover = 0.72; s.wrap = 0.2;
float along = dot(p - cElR, cAim);
if (length(p - hHandR) < 0.3) {
s.ink = penLine((fract(along * 12.0) - 0.5) * 0.08) * 0.7;
if (along > length(cMuzzle - cElR) - 0.05) { s.albedo = CY_GLOW; s.cover = 1.0; s.solid = 1.0; s.glow = cGlow; s.ink = 0.0; }
}
} else {
s.albedo = eColA; s.cover = 0.86;
}
}
`});const Qi=.3;class V0{constructor(e,t,a={}){this.canvas=e;const{gl:o}=S0(e);this.gl=o,this.worldTex=new A0(o,t),this.minimap=new K0(this.worldTex),this.worldPass=new R0(o),this.quality=a.lite?"low":"high",this.worldPass.program(this.quality),this.toWarm=null,this.entityPass=new D0(o),this.fxPass=new O0(o),this.post=new U0(o),this.targets={scene:new tn(o,[{},{filter:"nearest",precise:!0},{},{filter:"nearest",precise:!0}]),edge:new tn(o,[{}]),ent:new tn(o,[{},{filter:"nearest"}],!0)},this.vao=o.createVertexArray(),this.leafPal=new Float32Array(y0.flat()),this.pencil=new Float32Array(4),this.paperAnchor=new Float32Array(3),this.paper={a:null,b:null,mix:0,fade:0,still:0,last:null},this.scale=a.lite?Me.SCALE_LITE:Me.SCALE_START,this.perf={ema:16.7,gpu:0,timer:0,calm:0,futile:0,lastDown:0,hold:0},this.gpuTimer=o.getExtension("EXT_disjoint_timer_query_webgl2"),this.query=null,this.timing=!1,this.size={cssW:1,cssH:1,dpr:1,width:1,height:1},this.frameFn=n=>this.applyFrame(n),this.steady=!1}setWorld(e){this.worldTex.setWorld(e)}resize(e,t,a){const o=this.size;o.cssW=e,o.cssH=t,o.dpr=a,o.width=Math.round(e*a),o.height=Math.round(t*a),(this.canvas.width!==o.width||this.canvas.height!==o.height)&&(this.canvas.width=o.width,this.canvas.height=o.height);const n=Math.round(e*this.scale),i=Math.round(t*this.scale);this.targets.scene.resize(n,i),this.targets.edge.resize(n,i);const r=Math.min(a,Me.ENTITY_DPR_MAX);this.targets.ent.resize(Math.round(e*r),Math.round(t*r))}adapt(e){const t=this.perf;if(e>100||(t.ema+=(e-t.ema)*.08,t.timer+=e,t.timer<700))return;t.timer=0;let a=this.scale;this.gpuTimer?(t.gpu>19&&this.scale<=Me.SCALE_MIN+.001&&(this.quality="low"),t.gpu>13?a-=t.gpu>20?.12:.05:t.gpu>0&&t.gpu<8.5&&(a+=.05)):t.ema>21.5?(t.ema>30&&this.scale<=Me.SCALE_MIN+.001&&(this.quality="low"),t.lastDown&&t.lastDown-t.ema<1?++t.futile>=2&&(a=Me.SCALE_START,t.hold=30):(t.futile=0,a-=.06),t.lastDown=t.ema):t.ema<17.6&&++t.calm>=5&&(a+=.05,t.calm=0,t.lastDown=0),t.hold>0&&(t.hold--,a=this.scale),a=Oe(a,Me.SCALE_MIN,Me.SCALE_MAX),Math.abs(a-this.scale)>.001&&(this.scale=a,this.resize(this.size.cssW,this.size.cssH,this.size.dpr))}warm(){this.toWarm||(this.toWarm=[...di.keys()]);const e=this.toWarm.pop();return e?this.entityPass.program(e):this.fxPass.program(),!this.toWarm.length&&!e}beginTiming(){const e=this.gl,t=this.gpuTimer;if(t){if(this.query){if(!e.getQueryParameter(this.query,e.QUERY_RESULT_AVAILABLE))return;if(!e.getParameter(t.GPU_DISJOINT_EXT)){const a=e.getQueryParameter(this.query,e.QUERY_RESULT)/1e6;this.perf.gpu+=(a-this.perf.gpu)*(this.perf.gpu?.15:1)}e.deleteQuery(this.query),this.query=null}this.query=e.createQuery(),e.beginQuery(t.TIME_ELAPSED_EXT,this.query),this.timing=!0}}endTiming(){this.timing&&(this.gl.endQuery(this.gpuTimer.TIME_ELAPSED_EXT),this.timing=!1)}applyFrame(e){const t=this.frame,a=t.camera,o=t.env;e.set("uCamPos",a.pos).set("uCamRight",a.right).set("uCamUp",a.up).set("uCamFwd",a.fwd).set("uTanFov",a.tan),e.set("uFocus",t.focus).set("uTime",t.time).set("uReveal",t.reveal),e.set("uSunDir",o.keyDir).set("uSunDisk",o.sunDir).set("uMoonDisk",o.moonDir),e.set("uNight",o.night).set("uGold",o.gold).set("uCloud",o.cloud).set("uWind",o.wind),e.set("uRockCol",o.rockCol).set("uLeafPal",this.leafPal),e.set("uLightPos",t.lightPos).set("uLightCol",t.lightCol).set("uLightCount",t.lightCount),e.set("uPencil",this.pencil).set("uPaperAnchor",this.paperAnchor);const n=this.paper.a,i=this.paper.b||this.paper.a;e.set("uPaperRight",n.right).set("uPaperUp",n.up).set("uPaperFwd",n.fwd),e.set("uPaperRightB",i.right).set("uPaperUpB",i.up).set("uPaperFwdB",i.fwd).set("uPaperMix",this.paper.mix)}holdPaper(e,t){const a=this.paper,o=c=>({right:[...c.right],up:[...c.up],fwd:[...c.fwd]});if(!a.a){a.a=o(e),a.last=[...e.fwd];return}const n=(c,h)=>c[0]*h[0]+c[1]*h[1]+c[2]*h[2],i=(c,h)=>Math.acos(Math.min(1,Math.max(-1,n(c,h)))),r=i(e.fwd,a.last)/Math.max(t,1e-4);if(a.last=[...e.fwd],a.still=r<.03?a.still+t:0,a.b){a.mix+=t/a.fade,a.mix>=1&&(a.a=a.b,a.b=null,a.mix=0);return}const l=Math.max(i(e.fwd,a.a.fwd),i(e.right,a.a.right));if(l>Qi){const c=Math.min(Qi*.6,r*.3),h=l>1e-4?c/l:0,p={right:[0,0,0],up:[0,0,0],fwd:[0,0,0]};for(const v of["right","fwd"]){let x=0;for(let b=0;b<3;b++)p[v][b]=e[v][b]+(e[v][b]-a.a[v][b])*h,x+=p[v][b]**2;x=Math.sqrt(x);for(let b=0;b<3;b++)p[v][b]/=x}const f=p.right,u=p.fwd,m=n(f,u);let g=0;for(let v=0;v<3;v++)f[v]-=u[v]*m,g+=f[v]**2;g=Math.sqrt(g);for(let v=0;v<3;v++)f[v]/=g;p.up=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]],a.b=p,a.mix=0,a.fade=.2}else l>.012&&a.still>.3&&(a.b=o(e),a.mix=0,a.fade=.45)}render(e){const t=this.gl,a=this.targets,o=this.size;this.holdPaper(e.camera,Math.max(0,e.time-(this.lastTime??e.time))),this.lastTime=e.time,this.frame=e,e.dpr=o.dpr,this.pencil[0]=2*e.camera.tan[1]/o.height,this.pencil[1]=4.6*o.dpr,this.pencil[2]=this.steady?0:Math.floor(e.time*6),this.pencil[3]=o.dpr,this.paperAnchor[0]=Math.floor(e.focus[0]/64)*64,this.paperAnchor[2]=Math.floor(e.focus[2]/64)*64,this.beginTiming(),t.bindVertexArray(this.vao),this.worldPass.render(a.scene,e,this.worldTex,this.frameFn,this.quality),this.post.runInk(a,this.frameFn),this.entityPass.render(a.ent,e,e.batches,this.frameFn),this.fxPass.render(a.ent,e,e.fx.data,e.fx.count,a.scene.textures[1]),t.bindVertexArray(this.vao),this.post.runFinal(a,e,o.width,o.height,this.minimap,this.frameFn),this.endTiming()}}const Z0=1.5;class Q0{constructor(){this.target=[0,0,0],this.yaw=Math.PI*.25,this.pitch=.8,this.distance=15.5,this.goal={yaw:this.yaw,pitch:this.pitch,distance:this.distance},this.fov=Me.FOV*Math.PI/180,this.aspect=1,this.pos=[0,10,10],this.right=[1,0,0],this.up=[0,1,0],this.fwd=[0,0,-1],this.tan=[1,1],this.view=new Float32Array(16),this.proj=new Float32Array(16),this.viewProj=new Float32Array(16),this.shake=0,this.still=!1,this.shift=0,this.portrait=!1}rotate(e,t){this.goal.yaw+=e,this.goal.pitch=Oe(this.goal.pitch+t,.2,1.35)}zoom(e){this.goal.distance=Oe(this.goal.distance*e,7,42)}update(e,t,a,o){this.aspect=a,this.yaw=Vs(this.yaw,this.goal.yaw,12,e),this.pitch=_t(this.pitch,this.goal.pitch,12,e),this.distance=_t(this.distance,this.goal.distance,8,e);for(let f=0;f<3;f++)this.target[f]=_t(this.target[f],t[f],9,e);const n=Math.cos(this.pitch),i=Math.sin(this.pitch),r=[Math.sin(this.yaw)*n,i,Math.cos(this.yaw)*n];let l=this.distance;const c=this.portrait?-.25:Z0*(1-j(.24,.62,this.pitch)),h=[this.target[0]-this.right[0]*this.shift,this.target[1]+c,this.target[2]-this.right[2]*this.shift];if(this.pos=Je.add(h,Je.scale(r,l)),o){const f=o(this.pos[0],this.pos[2])+1.2;this.pos[1]<f&&(this.pos[1]=f)}if(this.shake>0&&!this.still){const f=this.shake*this.shake*.35;this.pos[0]+=(Math.random()-.5)*f,this.pos[1]+=(Math.random()-.5)*f,this.shake=Math.max(0,this.shake-e*2.5)}this.fwd=Je.norm(Je.sub(h,this.pos)),this.right=Je.norm(Je.cross(this.fwd,[0,1,0])),this.up=Je.cross(this.right,this.fwd);const p=Math.tan(this.fov/2);this.tan=[p*a,p],Jo.view(this.view,this.pos,this.right,this.up,this.fwd),Jo.perspective(this.proj,this.fov,a,.2,600),Jo.mul(this.viewProj,this.proj,this.view)}ray(e,t){const a=this.right,o=this.up,n=this.fwd;return{origin:this.pos,dir:Je.norm([n[0]+a[0]*e*this.tan[0]+o[0]*t*this.tan[1],n[1]+a[1]*e*this.tan[0]+o[1]*t*this.tan[1],n[2]+a[2]*e*this.tan[0]+o[2]*t*this.tan[1]])}}project(e,t,a){const o=this.viewProj,n=o[3]*e+o[7]*t+o[11]*a+o[15];return n<=.05?null:{x:(o[0]*e+o[4]*t+o[8]*a+o[12])/n*.5+.5,y:.5-(o[1]*e+o[5]*t+o[9]*a+o[13])/n*.5,w:n}}}class J0{handlers=new Map;on(e,t){let a=this.handlers.get(e);return a||this.handlers.set(e,a=[]),a.push(t),()=>{const o=a.indexOf(t);o>=0&&a.splice(o,1)}}emit(e,...t){const a=this.handlers.get(e);if(!a||!a.length)return;const o=t[0],n=a.length===1?a:a.slice();for(let i=0;i<n.length;i++)try{n[i](o)}catch(r){console.error(`Listener for "${e}" failed:`,r)}}}const Ji=["A","B","X","Y","LB","RB","LT","RT","Back","Start","LS","RS","Up","Down","Left","Right"],ts={moveUp:{label:"向前走",group:"移動"},moveDown:{label:"向後走",group:"移動"},moveLeft:{label:"向左走",group:"移動"},moveRight:{label:"向右走",group:"移動"},evade:{label:"閃避翻滾",group:"移動"},interact:{label:"攻擊最近的 / 交談 / 使用",group:"移動"},slot1:{label:"技能欄位 1(主要)",group:"戰鬥",mouse:!0},slot2:{label:"技能欄位 2",group:"戰鬥",mouse:!0},slot3:{label:"技能欄位 3",group:"戰鬥",mouse:!0},slot4:{label:"技能欄位 4",group:"戰鬥",mouse:!0},slot5:{label:"技能欄位 5",group:"戰鬥",mouse:!0},slot6:{label:"技能欄位 6",group:"戰鬥",mouse:!0},potion:{label:"喝補藥",group:"戰鬥"},nextTarget:{label:"下一個目標",group:"戰鬥"},standStill:{label:"原地不動(原地攻擊)",group:"戰鬥"},camLeft:{label:"向左旋轉視角",group:"視角"},camRight:{label:"向右旋轉視角",group:"視角"},camUp:{label:"視角上傾",group:"視角"},camDown:{label:"視角下傾",group:"視角"},zoomIn:{label:"拉近",group:"視角"},zoomOut:{label:"拉遠",group:"視角"},inventory:{label:"背包",group:"介面"},character:{label:"角色",group:"介面"},skills:{label:"技能樹",group:"介面"},map:{label:"地圖與路標石",group:"介面"},journal:{label:"任務日誌",group:"介面"},view:{label:"視角控制",group:"介面"},showLabels:{label:"顯示所有物品標籤(按住)",group:"介面"},menu:{label:"選單 / 關閉",group:"介面"}},sn=Object.keys(ts),hi={moveUp:["KeyW","ArrowUp"],moveDown:["KeyS","ArrowDown"],moveLeft:["KeyA","ArrowLeft"],moveRight:["KeyD","ArrowRight"],evade:["Space",null],interact:["KeyF",null],slot1:["Mouse0",null],slot2:["Mouse2",null],slot3:["Digit1",null],slot4:["Digit2",null],slot5:["Digit3",null],slot6:["Digit4",null],potion:["KeyR",null],nextTarget:["Tab",null],standStill:["ShiftLeft",null],camLeft:["KeyQ",null],camRight:["KeyE",null],camUp:[null,null],camDown:[null,null],zoomIn:["Equal",null],zoomOut:["Minus",null],inventory:["KeyI","KeyB"],character:["KeyC",null],skills:["KeyK",null],map:["KeyM","KeyT"],journal:["KeyJ",null],view:["KeyV",null],showLabels:["AltLeft",null],menu:["Escape",null]},ui={moveUp:null,moveDown:null,moveLeft:null,moveRight:null,evade:"LT",interact:"A",slot1:null,slot2:"X",slot3:"Y",slot4:"B",slot5:"RB",slot6:"RT",potion:"LB",nextTarget:"Right",standStill:null,camLeft:null,camRight:null,camUp:null,camDown:null,zoomIn:"Up",zoomOut:"Down",inventory:"Back",character:null,skills:"Left",map:null,journal:null,view:null,showLabels:"RS",menu:"Start"},er={Mouse0:"左鍵",Mouse1:"中鍵",Mouse2:"右鍵",Space:"空白鍵",Escape:"Esc",Tab:"Tab",Enter:"Enter",Backquote:"`",ShiftLeft:"Shift",ShiftRight:"右 Shift",ControlLeft:"Ctrl",ControlRight:"右 Ctrl",AltLeft:"Alt",AltRight:"右 Alt",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",CapsLock:"Caps Lock"};function ka(s){return s?er[s]?er[s]:s.startsWith("Key")?s.slice(3):s.startsWith("Digit")?s.slice(5):s.startsWith("Numpad")?"數字鍵 "+s.slice(6):s:""}function Co(s){return s?{Up:"方向鍵 ↑",Down:"方向鍵 ↓",Left:"方向鍵 ←",Right:"方向鍵 →",Back:"檢視",Start:"選單"}[s]??s:""}const tr=10,ed=7,an=.2,td=new Set(["Tab","Enter","NumpadEnter","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);class sd{canvas;keys=new Set;pressed=new Set;mouse={x:0,y:0,nx:0,ny:0,inside:!1,left:!1,right:!1};clicks=[];wheel=0;dragX=0;dragY=0;any=!1;down=null;stick={x:0,y:0};acting=!1;pinch=1;touches=new Map;padConnected=!1;padHeld=new Set;padPressed=new Set;padLeft={x:0,y:0};padRight={x:0,y:0};lastDevice="mouse";keyBindings;padBindings;capture=null;constructor(e,t,a){this.canvas=e,this.keyBindings=t,this.padBindings=a;const o=l=>l.target instanceof HTMLElement&&/INPUT|TEXTAREA|SELECT/.test(l.target.tagName)&&l.target.type!=="range"&&l.target.type!=="checkbox",n=l=>{if(!td.has(l.code))return!1;const c=document.activeElement;return!!c&&c!==document.body&&c!==e&&!!c.closest("#ui, #app")};addEventListener("keydown",l=>{if(this.capture){l.preventDefault();const c=this.capture;this.capture=null,c(l.code,"key");return}o(l)||l.metaKey||l.ctrlKey||n(l)||(this.keys.has(l.code)||this.pressed.add(l.code),this.keys.add(l.code),this.any=!0,this.lastDevice="mouse",/^(Space|Tab|Arrow|Digit|Key|Alt)/.test(l.code)&&l.preventDefault())}),addEventListener("keyup",l=>this.keys.delete(l.code)),addEventListener("blur",()=>this.release());const i=l=>{const c=e.getBoundingClientRect(),h=this.mouse;h.x=l.clientX-c.left,h.y=l.clientY-c.top,h.nx=h.x/c.width*2-1,h.ny=1-h.y/c.height*2};e.addEventListener("pointerdown",l=>{if(this.capture&&l.pointerType!=="touch"){const c=this.capture;this.capture=null,c("Mouse"+l.button,"key");return}i(l);try{e.setPointerCapture(l.pointerId)}catch{}if(this.any=!0,l.pointerType==="touch"){if(this.lastDevice="touch",this.mouse.inside=!1,this.touches.set(l.pointerId,{x:l.clientX,y:l.clientY,moved:0,multi:!1}),this.touches.size>1)for(const c of this.touches.values())c.multi=!0;return}this.lastDevice="mouse",this.down={x:l.clientX,y:l.clientY,button:l.button,moved:0,lx:l.clientX,ly:l.clientY},l.button===0?this.mouse.left=!0:this.mouse.right=!0}),e.addEventListener("pointermove",l=>{if(l.pointerType==="touch"){const h=this.touches.get(l.pointerId);if(!h)return;if(this.touches.size===1)h.moved+=Math.abs(l.clientX-h.x)+Math.abs(l.clientY-h.y),h.moved>tr&&(this.dragX+=l.clientX-h.x,this.dragY+=l.clientY-h.y);else if(this.touches.size===2){let p=null;for(const[f,u]of this.touches)f!==l.pointerId&&(p=u);if(p){const f=Math.hypot(h.x-p.x,h.y-p.y),u=Math.hypot(l.clientX-p.x,l.clientY-p.y);f>24&&u>24&&(this.pinch*=f/u)}}h.x=l.clientX,h.y=l.clientY;return}i(l),this.mouse.inside=!0;const c=this.down;c&&(c.moved+=Math.abs(l.clientX-c.lx)+Math.abs(l.clientY-c.ly),c.button!==0&&(this.dragX+=l.clientX-c.lx,this.dragY+=l.clientY-c.ly),c.lx=l.clientX,c.ly=l.clientY)});const r=l=>{if(l.pointerType==="touch"){const h=this.touches.get(l.pointerId);this.touches.delete(l.pointerId),h&&!h.multi&&h.moved<=tr&&l.type==="pointerup"&&(i(l),this.clicks.push({x:this.mouse.x,y:this.mouse.y,nx:this.mouse.nx,ny:this.mouse.ny,button:0,touch:!0}));return}i(l);const c=this.down;c&&c.moved<ed&&(this.clicks.push({x:this.mouse.x,y:this.mouse.y,nx:this.mouse.nx,ny:this.mouse.ny,button:c.button}),c.button!==0&&this.pressed.add("Mouse"+c.button)),this.down=null,this.mouse.left=this.mouse.right=!1};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",()=>this.mouse.inside=!1),e.addEventListener("contextmenu",l=>l.preventDefault()),e.addEventListener("wheel",l=>{this.wheel+=Math.sign(l.deltaY),l.preventDefault()},{passive:!1}),addEventListener("gamepadconnected",()=>{this.padConnected=!0}),addEventListener("gamepaddisconnected",()=>{this.padConnected=!!navigator.getGamepads?.().some(Boolean)})}release(){this.keys.clear(),this.touches.clear(),this.mouse.left=this.mouse.right=!1,this.down=null,this.stick.x=this.stick.y=0,this.acting=!1}captureNext(e){this.capture=e}get capturing(){return!!this.capture}held(e){return this.keys.has(e)}steering(){return this.mouse.left&&!!this.down&&this.down.button===0}actionHeld(e){const[t,a]=this.keyBindings[e];if(t&&this.keys.has(t)||a&&this.keys.has(a))return!0;const o=this.padBindings[e];return!!o&&this.padHeld.has(o)}actionHit(e){const[t,a]=this.keyBindings[e];if(t&&this.pressed.has(t)||a&&this.pressed.has(a))return!0;const o=this.padBindings[e];return!!o&&this.padPressed.has(o)}mouseButtonOf(e){for(const t of this.keyBindings[e])if(t&&t.startsWith("Mouse"))return+t.slice(5);return-1}poll(){const e=navigator.getGamepads?navigator.getGamepads():[];let t=null;for(const o of e)if(o&&o.connected&&o.mapping==="standard"){t=o;break}if(!t){for(const o of e)if(o&&o.connected){t=o;break}}if(this.padPressed.clear(),!t){this.padHeld.clear(),this.padLeft.x=this.padLeft.y=this.padRight.x=this.padRight.y=0;return}this.padConnected=!0;for(let o=0;o<Ji.length;o++){const n=t.buttons[o],i=Ji[o],r=!!n&&(n.pressed||n.value>.5);if(r&&!this.padHeld.has(i)&&(this.padPressed.add(i),this.any=!0,this.lastDevice="pad",this.capture)){const l=this.capture;this.capture=null,l(i,"pad"),this.padPressed.delete(i)}r?this.padHeld.add(i):this.padHeld.delete(i)}const a=(o,n,i)=>{const r=Math.hypot(n,i);if(r<an){o.x=o.y=0;return}const l=Math.min(1,(r-an)/(1-an))/r;o.x=n*l,o.y=-i*l,this.lastDevice="pad"};a(this.padLeft,t.axes[0]??0,t.axes[1]??0),a(this.padRight,t.axes[2]??0,t.axes[3]??0)}rumble(e,t){const a=navigator.getGamepads?navigator.getGamepads():[];for(const o of a){const n=o?.vibrationActuator;n?.playEffect&&n.playEffect("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6}).catch(()=>{})}}endFrame(){this.pressed.clear(),this.clicks.length=0,this.wheel=0,this.dragX=0,this.dragY=0,this.pinch=1,this.any=!1}}class Tt{s;constructor(e){this.s=e>>>0||2654435769}static hash(e,t=0){let a=(2166136261^t)>>>0;for(let o=0;o<e.length;o++)a^=e.charCodeAt(o),a=Math.imul(a,16777619)>>>0;return a>>>0}next(){this.s=this.s+1831565813>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return e+Math.floor(this.next()*(t-e+1))}chance(e){return this.next()<e}angle(){return this.next()*Math.PI*2}pick(e){return e[Math.floor(this.next()*e.length)]}weighted(e){let t=0;for(const o of e)t+=Math.max(0,o[1]);let a=this.next()*t;for(const o of e)if(a-=Math.max(0,o[1]),a<0)return o[0];return e[e.length-1][0]}shuffle(e){for(let t=e.length-1;t>0;t--){const a=Math.floor(this.next()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}uid(e=""){const t=Math.floor(this.next()*4294967295).toString(36),a=Math.floor(this.next()*4294967295).toString(36);return e+t+a}}const on={version:1,autoPickup:!0,pauseOnMenu:!0,confirmValuable:!0,damageNumbers:"all",damageNumberScale:1,enemyBars:"combat",lootLabels:"magic",aimAssist:.6,uiScale:1,textScale:1,font:"hand",highContrast:!1,colorVision:"none",dangerColor:"mustard",telegraphScale:1,hudOpacity:1,reducedMotion:"system",screenShake:1,hitStop:!0,flashes:!0,steadyLines:!1,smoothFigures:!1,captions:!1,threatIndicators:!0,monoAudio:!1,gameSpeed:1,toastSeconds:1,volMaster:.9,volMusic:.7,volSfx:1,volAmbience:.8,volUi:.8,muteUnfocused:!0,keys:hi,pad:ui,camSensitivity:1,invertCamX:!1,invertCamY:!1,vibration:!0,autoAttack:!0,quality:"auto",fpsCap:0,showFps:!1},Ol="brushwild.settings.v1";function ad(s=globalThis.localStorage??null){let e={};try{e=JSON.parse(s?.getItem(Ol)??"{}")??{}}catch{e={}}const t={...on};for(const a of Object.keys(on)){const o=e[a];o!==void 0&&typeof o==typeof on[a]&&(t[a]=o)}return t.keys={...hi,...e.keys??{}},t.pad={...ui,...e.pad??{}},t}function od(s,e=globalThis.localStorage??null){try{e?.setItem(Ol,JSON.stringify(s))}catch{}}function Bl(s){return s.reducedMotion==="on"?!0:s.reducedMotion==="off"?!1:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches}const Ts={none:{common:"#7a5f48",magic:"#3f64b3",rare:"#b8860b",legendary:"#c8561a",unique:"#8a5a2b"},protanopia:{common:"#7a5f48",magic:"#2f6fd1",rare:"#b89b0b",legendary:"#e07b00",unique:"#6b5aa8"},deuteranopia:{common:"#7a5f48",magic:"#2f6fd1",rare:"#c2a10f",legendary:"#d26a00",unique:"#7a52b0"},tritanopia:{common:"#7a5f48",magic:"#0f7f8a",rare:"#c2185b",legendary:"#d84315",unique:"#5d4037"}},jl={mustard:[226/255,176/255,52/255],magenta:[.86,.2,.62],white:[.97,.96,.92]},st=(s,e)=>Math.atan2(-s,e),nn=s=>[-Math.sin(s),Math.cos(s)],qn=s=>s.map(e=>e.map(t=>t/255));let rn=1;const nd=()=>(rn=rn*16807%2147483647,rn/2147483647);function Zs(s,e){return{id:0,kind:s,archetype:e,x:0,y:0,z:0,yaw:0,scale:1,grow:1,radius:.4,height:1.4,move:0,walk:0,action:0,actionT:0,actionDur:.4,flash:0,shade:1,seed:nd(),colors:[[1,1,1],[1,1,1],[1,1,1]],extra:0,lift:0,ghost:!1,hover:!1,dead:!1,gone:!1,name:"",level:1}}class id{list=[];byId=new Map;nextId=1;add(e){return e.id=this.nextId++,this.list.push(e),this.byId.set(e.id,e),e}sweep(){const e=this.list;let t=0;for(let a=0;a<e.length;a++){const o=e[a];o.gone?this.byId.delete(o.id):e[t++]=o}e.length=t}clear(e){for(const t of this.list)e(t)||(t.gone=!0);this.sweep()}nearest(e,t,a,o,n){let i=null,r=o;for(const l of this.list){if(l.kind!==e||l.dead)continue;const c=l;if(n&&!n(c))continue;const h=Math.hypot(l.x-t,l.z-a);h<r&&(r=h,i=c)}return i}}function rd(){return{hour:12,night:0,gold:0,cloud:.36,wind:[.8,.45],keyDir:[.4,.8,.3],sunDir:[.4,.8,.3],moonDir:[-.4,.6,-.3],rockCol:[.59,.56,.52]}}function ld(s,e,t){s.hour=e;const a=(e-5.5)/15,o=a*Math.PI,n=a>=0&&a<=1;s.sunDir=Je.norm([Math.cos(o)*.9,n?Math.sin(o)*1.05:-.3,n?.42*Math.cos(o*.5)+.2:.4]);const i=n?s.sunDir[1]:-.3,r=(e+24-20.5)%24/9;s.moonDir=Je.norm([-Math.cos(r*Math.PI)*.8,Math.max(.08,Math.sin(r*Math.PI))*.9+.2,-.45]),s.night=1-j(-.08,.12,i),s.gold=(1-j(.1,.5,i))*(1-s.night);const l=s.night>.5?s.moonDir:s.sunDir;return s.keyDir=Je.norm([l[0],Math.max(l[1],.34),l[2]]),s.rockCol=t,s}const ln=900,Le=(s,e,t)=>[s/255,e/255,t/255],ne={GOLD:Le(244,190,62),WHITE:Le(232,226,212),DUST:Le(226,188,130),SKY:Le(136,180,216),LEAFY:Le(116,168,90),RED:Le(214,70,52),FLAME:Le(240,158,74),FROST:Le(150,196,226),INK:Le(74,77,94),POISON:Le(132,170,80)},{GOLD:wt,WHITE:Ee,DUST:vo,SKY:vt,LEAFY:Ln,RED:Rn,FLAME:$n,FROST:cd,INK:So,POISON:dd}=ne,te={CYAN:Le(92,226,255),MAGENTA:Le(236,96,214),VOID:Le(150,104,255),WHITE:Le(244,250,255)},{CYAN:Ge,MAGENTA:us,VOID:Ds}=te,sr={rally:wt,laststand:Rn,bloodrage:Rn,haste:Ee,hawkeye:vt,unstoppable:wt,thorns:vo,overflow:vt,ambush:So,poised:Ee,mending:Ln},et={physical:Ee,fire:$n,frost:cd,storm:wt,poison:dd,shadow:So},hd=s=>[parseInt(s.slice(1,3),16)/255,parseInt(s.slice(3,5),16)/255,parseInt(s.slice(5,7),16)/255];class ud{data=new Float32Array(ln*wa);count=0;pool=[];live=[];lights=[];ambientTimer=0;auraTimer=0;barrierMark=null;T;game;constructor(e){this.game=e;const t=["mote","leaf","spark","burst","slash","ring","orb","puff","heal","mark","click","beam","zone","lane","cloud","ripple","streak","laser","arc","sigil","vortex","hex","bit","shock"];this.T=Object.fromEntries(t.map(a=>[a,H0(a)])),this.wire()}get danger(){return jl[this.game.settings.dangerColor]}rarityPencil(e){return hd(Ts[this.game.settings.colorVision][e])}spawn(e,t,a,o,n={}){if(this.live.length>=ln)return null;const i=this.pool.pop()??{};return i.type=this.T[e],i.x=t,i.y=a,i.z=o,i.vx=n.vx??0,i.vy=n.vy??0,i.vz=n.vz??0,i.size=n.size??.3,i.grow=n.grow??0,i.life=0,i.max=n.life??.5,i.color=n.color??Ee,i.alpha=n.alpha??1,i.gravity=n.gravity??0,i.drag=n.drag??0,i.rot=n.rot??0,i.spin=n.spin??0,i.ground=n.axial?2:n.ground?1:0,i.aspect=n.aspect??1,i.tilt=n.tilt??0,i.follow=n.follow??null,i.dy=n.dy??0,i.hold=n.hold??!1,i.seed=Math.random(),i.sway=n.sway??0,this.live.push(i),i}release(e){e&&(e.hold=!1,e.life=Math.max(e.life,.6))}light(e,t,a,o,n=.25){this.lights.push({x:e,y:t,z:a,r:o,life:n,max:n})}update(e){const t=this.live;let a=0;for(let n=0;n<t.length;n++){const i=t[n];if(i.hold||(i.life+=e/i.max),i.life>=1||i.follow&&i.follow.gone){this.pool.push(i);continue}if(i.follow)i.x=i.follow.x,i.y=i.follow.y+i.dy,i.z=i.follow.z;else{if(i.vy-=i.gravity*e,i.drag){const r=Math.exp(-i.drag*e);i.vx*=r,i.vy*=r,i.vz*=r}i.x+=(i.vx+Math.sin(i.life*9+i.seed*30)*i.sway)*e,i.y+=i.vy*e,i.z+=i.vz*e}i.size+=i.grow*e,i.rot+=i.spin*e,t[a++]=i}t.length=a;let o=0;for(const n of this.lights)n.life-=e,n.life>0&&(this.lights[o++]=n);this.lights.length=o,this.ambient(e),this.hero(e)}hero(e){const t=this.game,a=t.player;if(a){if(a.barrier>0&&!a.dead?this.barrierMark||(this.barrierMark=this.spawn("mark",a.x,a.y+.1,a.z,{size:1.45,color:vt,ground:!0,hold:!0,follow:a,dy:.1,alpha:1.2})):this.barrierMark&&(this.release(this.barrierMark),this.barrierMark=null),(this.auraTimer-=e)<=0&&!a.dead){this.auraTimer=.75;const o=a.statuses.find(n=>sr[n.id]);o&&this.spawn("ring",a.x,a.y+.08,a.z,{size:1.35,life:.6,color:sr[o.id],ground:!0,alpha:.9})}if(!a.dead&&a.statuses.some(o=>o.id==="brand")&&Math.random()<e*16){const[o,n]=[-Math.sin(a.yaw),Math.cos(a.yaw)];this.spawn("spark",a.x+o*.35+n*.25,a.y+.9+Math.random()*.5,a.z+n*.35-o*.25,{size:.15,life:.45,color:$n,vy:1.4,drag:1})}if(a.dash){const o=t.skills.heading(a.x-a.dash.x,a.y+.9,a.z-a.dash.z,a.x,a.y+.9,a.z);this.spawn("streak",a.x-a.dash.x*.5,a.y+.75,a.z-a.dash.z*.5,{size:.75,life:.16,color:Ee,alpha:.85,rot:o}),this.spawn("streak",a.x-a.dash.x*.6,a.y+.35,a.z-a.dash.z*.6,{size:.55,life:.14,color:Ee,alpha:.7,rot:o})}}}clear(){for(const e of this.live)this.pool.push(e);this.live.length=0,this.lights.length=0,this.barrierMark=null}write(){const e=this.data,t=this.live;for(let a=0;a<t.length;a++){const o=t[a],n=a*wa;e[n]=o.x,e[n+1]=o.y,e[n+2]=o.z,e[n+3]=o.size,e[n+4]=o.type,e[n+5]=o.life,e[n+6]=o.seed,e[n+7]=o.rot,e[n+8]=o.color[0],e[n+9]=o.color[1],e[n+10]=o.color[2],e[n+11]=o.alpha,e[n+12]=o.ground,e[n+13]=o.aspect,e[n+14]=o.hold?0:o.max,e[n+15]=o.tilt}this.count=t.length}hit(e,t,a,o=Ee,n=!1){this.spawn("burst",e,t,a,{size:n?1.1:.7,life:.22,color:o,rot:Math.random()*6});const i=n?9:5;for(let r=0;r<i;r++){const l=Math.random()*6.283,c=2.5+Math.random()*3.5;this.spawn("spark",e,t,a,{size:.16+Math.random()*.14,life:.25+Math.random()*.2,color:o,vx:Math.cos(l)*c,vy:1+Math.random()*3,vz:Math.sin(l)*c,gravity:9,drag:2,rot:l})}this.light(e,t,a,n?5:3.5,.14)}slash(e,t,a=Ee){this.spawn("slash",e.x,e.y+.8*e.scale,e.z,{size:t,life:.3,color:a,ground:!0,rot:-e.yaw})}dust(e,t,a,o=2,n=vo){for(let i=0;i<o;i++)this.spawn("puff",e+(Math.random()-.5)*.3,t+.1,a+(Math.random()-.5)*.3,{size:.14+Math.random()*.1,grow:.5,life:.45,color:n,alpha:.55,vx:(Math.random()-.5)*.6,vy:.5+Math.random()*.4,vz:(Math.random()-.5)*.6,drag:2})}poof(e,t=Ee){for(let a=0;a<9;a++){const o=Math.random()*6.283,n=1+Math.random()*1.6;this.spawn("puff",e.x,e.y+e.height*.4,e.z,{size:.3+Math.random()*.25,grow:.8,life:.55,color:t,alpha:.85,vx:Math.cos(o)*n,vy:.6+Math.random()*1.6,vz:Math.sin(o)*n,drag:2.5})}this.spawn("ring",e.x,e.y+.08,e.z,{size:1.5,life:.4,color:t,ground:!0})}levelUp(e){this.spawn("beam",e.x,e.y+2.4,e.z,{size:.42,aspect:5.5,life:1,color:wt,alpha:1.3,follow:e,dy:2.4});for(let t=0;t<3;t++)setTimeout(()=>this.spawn("ring",e.x,e.y+.08,e.z,{size:2.6,life:.7,color:wt,ground:!0}),t*160);for(let t=0;t<26;t++){const a=Math.random()*6.283,o=.3+Math.random()*.8;this.spawn("spark",e.x+Math.cos(a)*o,e.y+Math.random()*.5,e.z+Math.sin(a)*o,{size:.2,life:.8+Math.random()*.7,color:wt,vy:1.5+Math.random()*2.5,drag:.6})}this.light(e.x,e.y+1.5,e.z,9,.9)}heal(e,t=Ln){for(let a=0;a<7;a++)this.spawn("heal",e.x+(Math.random()-.5)*.9,e.y+.3+Math.random()*.8,e.z+(Math.random()-.5)*.9,{size:.16,life:.8+Math.random()*.4,color:t,vy:.9+Math.random()*.6});this.spawn("ring",e.x,e.y+.08,e.z,{size:1.6,life:.5,color:t,ground:!0})}sparkle(e,t,a,o=wt,n=6){for(let i=0;i<n;i++){const r=Math.random()*6.283;this.spawn("spark",e,t,a,{size:.14+Math.random()*.1,life:.4+Math.random()*.3,color:o,vx:Math.cos(r)*1.4,vy:1.5+Math.random()*1.5,vz:Math.sin(r)*1.4,gravity:3,drag:1.5})}}click(e,t,a){this.spawn("click",e,t+.1,a,{size:.75,life:.5,color:Ee,ground:!0})}splash(e,t){this.spawn("ripple",e,.04,t,{size:.9,life:.7,color:vt,alpha:1,ground:!0})}blast(e,t,a,o,n,i=!1){const r=et[n];this.spawn("ring",e,t+.08,a,{size:o,life:.42,color:r,ground:!0}),this.spawn("burst",e,t+.6,a,{size:Math.min(2.2,.6+o*.35),life:.26,color:r,rot:Math.random()*6});const l=Math.round(6+o*3);for(let c=0;c<l;c++){const h=Math.random()*6.283,p=1.5+Math.random()*o*1.2;n==="fire"?this.spawn("spark",e,t+.3,a,{size:.2,life:.5,color:$n,vx:Math.cos(h)*p,vy:2+Math.random()*3,vz:Math.sin(h)*p,gravity:6,drag:1.5}):n==="frost"?this.spawn("mote",e+Math.cos(h)*o*.6,t+.3,a+Math.sin(h)*o*.6,{size:.08,life:.9,color:Ee,vy:1.4+Math.random(),sway:.6}):this.spawn("puff",e+Math.cos(h)*o*.4,t+.1,a+Math.sin(h)*o*.4,{size:.25,grow:.7,life:.5,color:n==="physical"?vo:r,alpha:.7,vx:Math.cos(h)*p*.6,vy:.8,vz:Math.sin(h)*p*.6,drag:2})}n==="storm"&&this.spawn("beam",e,t+2.5,a,{size:.35,aspect:6,life:.35,color:wt}),this.light(e,t+1,a,Math.max(4,o*1.6),.25),i&&this.game.shake(.35)}chain(e,t,a,o,n,i,r){const l=et[r],c=Math.max(3,Math.round(Math.hypot(o-e,i-a)*1.4));for(let h=0;h<=c;h++){const p=h/c,f=(Math.random()-.5)*.35;this.spawn("spark",e+(o-e)*p+f,t+(n-t)*p+Math.abs(f),a+(i-a)*p-f,{size:.18,life:.22,color:l,rot:Math.random()*6})}this.spawn("burst",o,n,i,{size:.6,life:.2,color:l,rot:Math.random()*6}),this.light(o,n,i,4,.12)}nova(e,t,a,o,n){this.spawn("ring",e,t+.08,a,{size:o,life:.45,color:n,ground:!0}),this.spawn("ring",e,t+.08,a,{size:o*.7,life:.35,color:n,ground:!0});for(let i=0;i<14;i++){const r=i/14*6.283;this.spawn("spark",e,t+.5,a,{size:.16,life:.35,color:n,vx:Math.cos(r)*o*2.4,vy:.4,vz:Math.sin(r)*o*2.4,drag:3})}}lootBeam(e,t){const a=t==="unique"||t==="legendary";return this.spawn("beam",e.x,e.y+(a?2.6:1.4),e.z,{size:a?.36:.22,aspect:a?6.5:3.5,life:1,color:this.rarityPencil(t),hold:!0,follow:e,dy:a?2.6:1.4,alpha:1.2})}laser(e,t,a,o,n,i,r=Ge,l=.3,c=.3,h="laser"){const p=o-e,f=n-t,u=i-a,m=Math.max(Math.hypot(p,f,u),.001);return this.spawn(h,e+p/2,t+f/2,a+u/2,{size:l,aspect:m/2/l,rot:Math.atan2(p,u),tilt:Math.asin(Math.max(-1,Math.min(1,f/m))),axial:!0,life:c,color:r})}muzzleOf(e){const t=Math.cos(e.yaw),a=Math.sin(e.yaw),o=e.scale;return[e.x+(t*.15-a*.6)*o,e.y+.9*o,e.z+(a*.15+t*.6)*o]}dronePos(e,t,a){const o=this.game.time,n=o*2.2+e/t*Math.PI*2;return[a.x+Math.cos(n)*1.2,a.y+1.9+.14*Math.sin(o*5+e*1.7),a.z+Math.sin(n)*1.2]}bits(e,t,a,o,n=Ge,i=4){for(let r=0;r<o;r++){const l=Math.random()*6.283,c=i*(.4+Math.random()*.8);this.spawn("bit",e,t,a,{size:.07+Math.random()*.08,life:.35+Math.random()*.45,color:Math.random()<.25?us:n,vx:Math.cos(l)*c,vy:1+Math.random()*i*.6,vz:Math.sin(l)*c,gravity:5,drag:1.6})}}muzzle(e,t=Ge,a=!1){const o=this.muzzleOf(e);return this.spawn("burst",o[0],o[1],o[2],{size:a?.75:.45,life:.16,color:t,rot:Math.random()*6}),this.spawn("ring",o[0],o[1],o[2],{size:a?.6:.35,life:.18,color:t,alpha:.9}),this.bits(o[0],o[1],o[2],a?6:3,t,3),this.light(o[0],o[1],o[2],a?7:4.5,.12),o}shock(e,t,a,o,n=Ge,i=.45){this.spawn("shock",e,t+.09,a,{size:o,life:i,color:n,ground:!0,rot:Math.random()*6})}pillar(e,t,a,o,n=Ge,i=!1){const r=Math.max(.35,o*(i?.42:.3));if(this.laser(e,t+(i?26:16),a,e,t-.2,a,n,r,i?.9:.42),this.laser(e,t+(i?26:16),a,e,t-.2,a,te.WHITE,r*.45,i?.75:.32),this.shock(e,t,a,o*1.15,n,i?.8:.45),i){for(let l=1;l<4;l++)setTimeout(()=>this.shock(e,t,a,o*(1+l*.35),l%2?us:n,.7),l*140);this.spawn("burst",e,t+1.2,a,{size:o*.5,life:.4,color:n,rot:Math.random()*6}),this.spawn("sigil",e,t+.1,a,{size:o*1.05,life:1.2,color:n,ground:!0})}this.bits(e,t+.4,a,i?40:10,n,i?9:5);for(let l=0;l<(i?24:8);l++){const c=Math.random()*6.283,h=(i?8:4)*(.5+Math.random());this.spawn("spark",e,t+.3,a,{size:.2,life:.5,color:n,vx:Math.cos(c)*h,vy:2+Math.random()*4,vz:Math.sin(c)*h,gravity:8,drag:1.2})}this.light(e,t+2,a,i?22:8,i?.9:.3),this.game.shake(i?1:.35),i&&this.game.rumble(1,400)}glitch(e,t,a,o){this.spawn("sigil",e,t+.1,a,{size:o,life:.9,color:us,ground:!0}),this.shock(e,t,a,o,us,.55),setTimeout(()=>this.shock(e,t,a,o*.7,Ge,.45),90);for(let n=0;n<30;n++){const i=Math.random()*6.283,r=o*Math.sqrt(Math.random());this.spawn("bit",e+Math.cos(i)*r,t+.3+Math.random()*2.2,a+Math.sin(i)*r,{size:.08+Math.random()*.14,life:.5+Math.random()*.6,color:Math.random()<.5?us:Ge,vy:.6,sway:1.5})}this.light(e,t+1,a,o*1.6,.35)}hexShield(e,t){this.spawn("hex",e.x,e.y+.95*e.scale,e.z,{size:1.3*e.scale,life:t,color:Ge,follow:e,dy:.95*e.scale,alpha:.9}),this.shock(e.x,e.y,e.z,2.2,Ge,.4),this.bits(e.x,e.y+1,e.z,12,Ge,4)}vortex(e,t,a,o,n){return this.spawn("sigil",e,t+.1,a,{size:o*1.08,life:n,color:Ds,ground:!0}),this.spawn("vortex",e,t+.12,a,{size:o,life:n,color:Ds,ground:!0})}suck(e,t,a,o){for(let n=0;n<4;n++){const i=Math.random()*6.283,r=o*(.6+Math.random()*.4),l=.3+Math.random()*1.6;this.spawn(Math.random()<.5?"bit":"spark",e+Math.cos(i)*r,t+l,a+Math.sin(i)*r,{size:.1+Math.random()*.08,life:.45,color:Math.random()<.6?Ds:us,vx:-Math.cos(i)*r*2.1,vy:-l*1.4,vz:-Math.sin(i)*r*2.1})}}implode(e,t,a,o){this.spawn("burst",e,t+1,a,{size:Math.min(3.5,o*.45),life:.35,color:Ds,rot:Math.random()*6}),this.pillar(e,t,a,o*.6,Ds,!1),this.shock(e,t,a,o*1.3,us,.6),this.bits(e,t+1,a,26,Ds,8),this.game.shake(.7)}overclock(e,t){this.spawn("sigil",e.x,e.y+.1,e.z,{size:1.7,life:t,color:Ge,ground:!0,follow:e,dy:.1}),this.shock(e.x,e.y,e.z,3.4,Ge,.5);for(let a=0;a<6;a++){const o=a/6*6.283;this.laser(e.x+Math.cos(o)*1.4,e.y+.2,e.z+Math.sin(o)*1.4,e.x+Math.cos(o)*.3,e.y+2.6,e.z+Math.sin(o)*.3,Ge,.16,.35,"arc")}this.bits(e.x,e.y+1,e.z,16,Ge,5),this.light(e.x,e.y+1.5,e.z,9,.5)}ambient(e){const t=this.game,a=t.player;if(this.ambientTimer-=e,this.ambientTimer>0||this.live.length>ln-120||!a)return;this.ambientTimer=.09;const o=t.world!==t.overworld,n=o?"dust":t.env.night>.6?"fireflies":t.biome.particles,i=Math.random()*6.283,r=3+Math.random()*22,l=a.x+Math.cos(i)*r,c=a.z+Math.sin(i)*r,h=t.world.surface(l,c),[p,f]=t.env.wind;if(n==="fireflies")this.spawn("mote",l,h+.4+Math.random()*1.6,c,{size:.09,life:3+Math.random()*2,color:Ee,alpha:1,vx:(Math.random()-.5)*.5,vz:(Math.random()-.5)*.5,sway:.5});else if(n==="petals"||n==="leaves"){const u=n==="petals"?Le(232,150,150):Math.random()<.5?Le(232,164,48):Le(224,92,70);this.spawn("leaf",l,h+3+Math.random()*3,c,{size:.09,life:5,color:u,vx:p*.9,vy:-.75,vz:f*.9,sway:.7,rot:Math.random()*6,spin:1.5})}else n==="snow"?this.spawn("mote",l,h+2+Math.random()*5,c,{size:.06,life:5,color:Ee,alpha:1,vx:p*.6,vy:-.9,vz:f*.6,sway:.4}):Math.random()<.6&&this.spawn("mote",l,h+.3+Math.random()*2.2,c,{size:.045,life:4,color:vo,alpha:.7,vx:p*(o?.05:.35),vy:.08,vz:f*(o?.05:.35),sway:.3})}wire(){const e=this.game.bus;e.on("damage",t=>{if(t.dot)return;const a=t.target,o=a.kind==="player"?Rn:t.crit?wt:et[t.element]??Ee;this.hit(a.x,a.y+a.height*.5,a.z,o,t.crit)}),e.on("swing",t=>this.slash(t.entity,t.radius,t.color??Ee)),e.on("cast",t=>{if(t.behavior==="melee"||t.behavior==="dash"||t.behavior==="leap")return;const a=this.game.player,o=et[t.element]??Ee,n=-Math.sin(a.yaw),i=Math.cos(a.yaw),r=a.x+n*.45,l=a.y+1.35,c=a.z+i*.45;this.spawn("burst",r,l,c,{size:.42,life:.18,color:o,rot:Math.random()*6});for(let h=0;h<5;h++){const p=Math.random()*6.283;this.spawn("spark",r,l,c,{size:.12,life:.3,color:o,vx:Math.cos(p)*1.6+n*1.5,vy:.8+Math.random(),vz:Math.sin(p)*1.6+i*1.5,drag:3})}this.light(r,l,c,3.5,.12)}),e.on("monster:died",t=>this.poof(t,[t.colors[0][0],t.colors[0][1],t.colors[0][2]])),e.on("levelup",()=>this.levelUp(this.game.player)),e.on("heal",t=>this.heal(t.entity,t.focus?vt:void 0)),e.on("pickup",t=>this.sparkle(t.x,t.y+.4,t.z,t.rare?vt:wt,t.rare?12:5)),e.on("step",t=>{t.water?this.splash(t.entity.x,t.entity.z):t.entity.kind==="player"&&this.dust(t.entity.x,t.entity.y,t.entity.z,1)}),e.on("moveclick",t=>this.click(t.x,t.y,t.z)),e.on("attune",t=>{this.heal(this.game.player,vt),this.spawn("beam",t.x,t.y+3,t.z,{size:.5,aspect:6,life:1.2,color:vt})}),e.on("dash",t=>{this.dust(t.x,t.y,t.z,5,Ln),this.spawn("ring",t.x,t.y+.08,t.z,{size:1.4,life:.35,color:Ee,ground:!0})}),e.on("evade",t=>{this.dust(t.x,t.y,t.z,4)}),e.on("bolt:hit",t=>{this.hit(t.x,t.y,t.z,et[t.element],!!t.big),t.big&&this.spawn("ring",t.x,t.y,t.z,{size:1.6,life:.35,color:et[t.element]})}),e.on("blast",t=>this.blast(t.x,t.y,t.z,t.r,t.element,t.heavy)),e.on("chain",t=>this.chain(t.from.x,t.from.y,t.from.z,t.to.x,t.to.y,t.to.z,t.element)),e.on("telegraph",t=>{const a=t.color??this.danger;t.lane?this.spawn("lane",t.x,t.y+.1,t.z,{size:t.w/2,aspect:t.len/t.w,rot:Math.atan2(t.dirx,t.dirz),life:t.t,color:a,ground:!0}):this.spawn(t.fill?"zone":"ring",t.x,t.y+.08,t.z,{size:t.r,life:t.t,color:a,alpha:1,ground:!0})}),e.on("hazard:cloud",t=>this.spawn("cloud",t.x,t.y+.12,t.z,{size:t.r,life:t.life,color:t.color??this.danger,ground:!0})),e.on("slam",t=>{this.spawn("ring",t.x,t.y+.08,t.z,{size:t.r,life:.4,color:t.color??Ee,ground:!0}),this.dust(t.x,t.y,t.z,t.heavy?9:4),t.heavy&&this.game.shake(.45)}),e.on("shot:hit",t=>{this.hit(t.x,t.y,t.z,this.danger,!1)}),e.on("found",t=>{t.x!==void 0&&this.sparkle(t.x,(t.y??0)+.6,t.z,wt,10)}),e.on("boon",t=>this.heal(t.entity,vt)),e.on("travel:arrive",t=>{this.spawn("ring",t.x,t.y+.08,t.z,{size:2.2,life:.6,color:vt,ground:!0}),this.sparkle(t.x,t.y+1,t.z,vt,8)}),e.on("charge:dust",t=>this.dust(t.x,t.y,t.z,2)),e.on("guard",t=>this.spawn("mark",t.entity.x,t.entity.y+.1,t.entity.z,{size:t.entity.radius*2.8,life:t.t,color:vt,ground:!0,follow:t.entity,dy:.1})),e.on("boss:spawn",t=>{this.spawn("ring",t.x,t.y+.08,t.z,{size:4,life:.8,color:So,ground:!0}),this.dust(t.x,t.y,t.z,12,So)})}}const w=(s,e,t,a)=>({kind:"param",skill:s,key:e,op:t,value:a}),T=(s,e,t=!1)=>({kind:"stat",stat:s,value:e,more:t}),ce=(s,...e)=>({kind:"trigger",on:"cast",skill:s,actions:e}),fd=(s,e,...t)=>({kind:"trigger",on:"cast",tag:s,chance:e,actions:t}),Ul=(s,...e)=>({kind:"trigger",on:"hit",skill:s,actions:e}),ar=(...s)=>({kind:"trigger",on:"kill",actions:s}),Ae=(s,e,t=0,a=1)=>({do:"status",status:s,duration:e,potency:t,stacks:a,to:"self"}),Gs=s=>({do:"heal",pct:s}),Qs=s=>({do:"resource",amount:s}),Kl=(s,e)=>({do:"barrier",pct:s,duration:e}),fi=[{id:"sword",name:"長劍",kind:"weapon",slot:"weapon",type:"sword",hands:1,dmg:[10,14],speed:1.25,shape:4},{id:"axe",name:"戰斧",kind:"weapon",slot:"weapon",type:"axe",hands:1,dmg:[11,16],speed:1.15,shape:4,implicit:[{stat:"critDamage",value:.08}]},{id:"mace",name:"重錘",kind:"weapon",slot:"weapon",type:"mace",hands:1,dmg:[12,17],speed:1.05,shape:4,implicit:[{stat:"dmgVsCC",value:.1}]},{id:"greatsword",name:"巨劍",kind:"weapon",slot:"weapon",type:"greatsword",hands:2,dmg:[18,26],speed:.95,shape:4},{id:"greataxe",name:"巨斧",kind:"weapon",slot:"weapon",type:"greataxe",hands:2,dmg:[20,28],speed:.9,shape:4,implicit:[{stat:"critDamage",value:.12}]},{id:"staff",name:"法杖",kind:"weapon",slot:"weapon",type:"staff",hands:2,dmg:[15,21],speed:1,shape:5,implicit:[{stat:"resourceMax",value:10}]},{id:"wand",name:"短杖",kind:"weapon",slot:"weapon",type:"wand",hands:1,dmg:[9,13],speed:1.3,shape:5,implicit:[{stat:"critChance",value:.03}]},{id:"shortbow",name:"長弓",kind:"weapon",slot:"weapon",type:"bow",hands:2,dmg:[13,19],speed:1.1,shape:5},{id:"armcannon",name:"臂炮",kind:"weapon",slot:"weapon",type:"cannon",hands:2,dmg:[120,160],speed:1.5,shape:5,special:!0,implicit:[{stat:"critChance",value:.15},{stat:"attackSpeed",value:.25}]},{id:"dagger",name:"匕首",kind:"weapon",slot:"weapon",type:"dagger",hands:1,dmg:[8,12],speed:1.45,shape:4,implicit:[{stat:"critChance",value:.04}]},{id:"shield",name:"盾牌",kind:"offhand",slot:"offhand",type:"shield",armor:10,shape:8,implicit:[{stat:"block",value:.15}]},{id:"focus",name:"法器",kind:"offhand",slot:"offhand",type:"focus",shape:7,implicit:[{stat:"resourceRegen",value:.1},{stat:"critChance",value:.02}]},{id:"quiver",name:"箭袋",kind:"offhand",slot:"offhand",type:"quiver",shape:6,implicit:[{stat:"dmgRanged",value:.08},{stat:"attackSpeed",value:.03}]},{id:"hood",name:"兜帽",kind:"armor",slot:"helm",armor:6,shape:6},{id:"jerkin",name:"皮甲",kind:"armor",slot:"chest",armor:12,shape:6},{id:"plating",name:"賽博護甲",kind:"armor",slot:"chest",armor:160,shape:6,special:!0,implicit:[{stat:"resistAll",value:.25},{stat:"lifePct",value:.5}]},{id:"robe",name:"長袍",kind:"armor",slot:"chest",armor:9,shape:6,implicit:[{stat:"resistAll",value:.03}]},{id:"gloves",name:"手套",kind:"armor",slot:"gloves",armor:5,shape:6},{id:"breeches",name:"護腿褲",kind:"armor",slot:"legs",armor:8,shape:6},{id:"boots",name:"靴子",kind:"armor",slot:"boots",armor:5,shape:6,implicit:[{stat:"moveSpeed",value:.04}]},{id:"amulet",name:"護身符",kind:"jewelry",slot:"amulet",shape:7,implicit:[{stat:"resistAll",value:.04}]},{id:"ring",name:"戒指",kind:"jewelry",slot:"ring",shape:7,implicit:[{stat:"critChance",value:.02}]}],xe=Object.fromEntries(fi.map(s=>[s.id,s])),or=[[1,"粗製"],[10,"精製"],[22,"大師級"],[36,"星鍛"],[55,"墨縛"]],pd=s=>{let e=or[0][1];for(const[t,a]of or)s>=t&&(e=a);return e};function Oo(s){return s.slot==="ring"?["ring1","ring2"]:s.slot==="weapon"?["mainhand"]:[s.slot]}const nr=["helm","chest","gloves","legs","boots"],H=s=>s,Bo=[H({id:"might",stat:"might",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 力量",adj:"強大的",whole:!0}),H({id:"grace",stat:"grace",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 敏捷",adj:"優雅的",whole:!0}),H({id:"vigor",stat:"vigor",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 體魄",adj:"硬朗的",whole:!0}),H({id:"mind",stat:"mind",range:[3,6],scale:"attr",slots:["any"],weight:10,text:"+{v} 心智",adj:"深思的",whole:!0}),H({id:"allAttrs",stat:"allAttrs",range:[2,3],scale:"attr",slots:["amulet"],weight:3,text:"+{v} 全屬性",adj:"天賦的",whole:!0}),H({id:"life",stat:"life",range:[10,20],scale:"flat",slots:["armor","jewelry","offhand"],weight:10,text:"+{v} 最大生命",adj:"壯實的",whole:!0}),H({id:"lifePct",stat:"lifePct",range:[.04,.08],scale:"pct",slots:["helm","chest","amulet"],weight:5,text:"+{v} 最大生命",adj:"強健的"}),H({id:"lifeRegen",stat:"lifeRegen",range:[.6,1.2],scale:"flat",slots:["armor","amulet"],weight:5,text:"+{v} 每秒生命回復",adj:"癒合的"}),H({id:"lifeOnHit",stat:"lifeOnHit",range:[1,3],scale:"flat",slots:["weapon","gloves","ring"],weight:5,text:"+{v} 每次命中回復生命",adj:"嗜血的",whole:!0}),H({id:"lifeOnKill",stat:"lifeOnKill",range:[3,6],scale:"flat",slots:["weapon","ring"],weight:4,text:"+{v} 每次擊殺回復生命",adj:"饗宴的",whole:!0}),H({id:"armor",stat:"armor",range:[6,12],scale:"flat",slots:["armor","offhand"],weight:8,text:"+{v} 護甲",adj:"鉚釘的",whole:!0}),H({id:"armorPct",stat:"armorPct",range:[.06,.12],scale:"pct",slots:["armor","offhand"],weight:5,text:"+{v} 護甲",adj:"鍍甲的"}),H({id:"resistAll",stat:"resistAll",range:[.03,.06],scale:"pct",slots:["jewelry","chest","helm","legs"],weight:4,text:"+{v} 全元素抗性",adj:"守護的",group:"resist"}),H({id:"resistFire",stat:"resistFire",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 火焰抗性",adj:"防火的",group:"resist"}),H({id:"resistFrost",stat:"resistFrost",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 冰霜抗性",adj:"毛裡的",group:"resist"}),H({id:"resistStorm",stat:"resistStorm",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 雷電抗性",adj:"接地的",group:"resist"}),H({id:"resistPoison",stat:"resistPoison",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:4,text:"+{v} 毒素抗性",adj:"解毒的",group:"resist"}),H({id:"resistShadow",stat:"resistShadow",range:[.06,.12],scale:"pct",slots:["armor","jewelry"],weight:3,text:"+{v} 暗影抗性",adj:"燈照的",group:"resist"}),H({id:"dodge",stat:"dodge",range:[.02,.04],scale:"pct",slots:["boots","legs","amulet"],weight:3,text:"+{v} 閃避機率",adj:"敏捷的"}),H({id:"block",stat:"block",range:[.05,.1],scale:"pct",slots:["offhand"],weight:3,text:"+{v} 格擋機率",adj:"堅挺的",classes:["warden"]}),H({id:"thorns",stat:"thorns",range:[4,8],scale:"flat",slots:["chest","legs","offhand"],weight:3,text:"+{v} 荊棘反傷",adj:"荊棘的",whole:!0}),H({id:"damage",stat:"damage",range:[.05,.1],scale:"pct",slots:["weapon","amulet","ring"],weight:6,text:"+{v} 傷害",adj:"兇猛的"}),H({id:"dmgPhysical",stat:"dmgPhysical",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 物理傷害",adj:"磨利的",classes:["warden","strider"]}),H({id:"dmgFire",stat:"dmgFire",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 火焰傷害",adj:"悶燃的",classes:["emberwright","warden"]}),H({id:"dmgFrost",stat:"dmgFrost",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 冰霜傷害",adj:"結霜的",classes:["emberwright"]}),H({id:"dmgStorm",stat:"dmgStorm",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 雷電傷害",adj:"劈啪的",classes:["emberwright"]}),H({id:"dmgPoison",stat:"dmgPoison",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:4,text:"+{v} 毒素傷害",adj:"劇毒的",classes:["strider"]}),H({id:"dmgShadow",stat:"dmgShadow",range:[.08,.15],scale:"pct",slots:["weapon","amulet","gloves","ring"],weight:3,text:"+{v} 暗影傷害",adj:"昏暗的",classes:["strider"]}),H({id:"dmgBasic",stat:"dmgBasic",range:[.1,.18],scale:"pct",slots:["weapon","gloves"],weight:3,text:"+{v} 基礎技能傷害",adj:"熟練的"}),H({id:"dmgCore",stat:"dmgCore",range:[.1,.18],scale:"pct",slots:["weapon","amulet","gloves"],weight:3,text:"+{v} 核心技能傷害",adj:"虔誠的"}),H({id:"dmgMastery",stat:"dmgMastery",range:[.1,.18],scale:"pct",slots:["weapon","amulet","helm"],weight:3,text:"+{v} 精通技能傷害",adj:"精湛的"}),H({id:"dmgDot",stat:"dmgDot",range:[.1,.18],scale:"pct",slots:["weapon","amulet","legs"],weight:3,text:"+{v} 持續傷害",adj:"潰爛的"}),H({id:"dmgVsElite",stat:"dmgVsElite",range:[.08,.15],scale:"pct",slots:["weapon","amulet","ring"],weight:4,text:"+{v} 對菁英傷害",adj:"長者剋星"}),H({id:"dmgVsVulnerable",stat:"dmgVsVulnerable",range:[.1,.18],scale:"pct",slots:["weapon","gloves","ring"],weight:3,text:"+{v} 對易傷敵人傷害",adj:"殘酷的"}),H({id:"dmgVsCC",stat:"dmgVsCC",range:[.1,.18],scale:"pct",slots:["weapon","gloves"],weight:3,text:"+{v} 對暈眩或凍結敵人傷害",adj:"無情的"}),H({id:"dmgVsClose",stat:"dmgVsClose",range:[.08,.15],scale:"pct",slots:["weapon","amulet","legs"],weight:3,text:"+{v} 對近距離敵人傷害",adj:"好鬥的"}),H({id:"dmgVsDistant",stat:"dmgVsDistant",range:[.08,.15],scale:"pct",slots:["weapon","amulet","legs"],weight:3,text:"+{v} 對遠距離敵人傷害",adj:"遠視的"}),H({id:"dmgVsInjured",stat:"dmgVsInjured",range:[.1,.18],scale:"pct",slots:["weapon","ring"],weight:3,text:"+{v} 對受傷敵人傷害",adj:"終結的"}),H({id:"critChance",stat:"critChance",range:[.02,.05],scale:"pct",slots:["gloves","ring","amulet","weapon"],weight:6,text:"+{v} 暴擊機率",adj:"銳利的"}),H({id:"critDamage",stat:"critDamage",range:[.08,.18],scale:"pct",slots:["weapon","gloves","ring"],weight:6,text:"+{v} 暴擊傷害",adj:"兇殘的"}),H({id:"attackSpeed",stat:"attackSpeed",range:[.03,.07],scale:"pct",slots:["gloves","ring","weapon","amulet"],weight:6,text:"+{v} 攻擊速度",adj:"迅捷的"}),H({id:"moveSpeed",stat:"moveSpeed",range:[.04,.09],scale:"pct",slots:["boots","amulet"],weight:6,text:"+{v} 移動速度",adj:"疾行的"}),H({id:"cdr",stat:"cdr",range:[.03,.06],scale:"pct",slots:["helm","amulet","ring"],weight:5,text:"冷卻縮短 {v}",adj:"備戰的"}),H({id:"costReduction",stat:"costReduction",range:[.04,.08],scale:"pct",slots:["amulet","helm","offhand"],weight:4,text:"技能消耗減少 {v}",adj:"節儉的"}),H({id:"resourceGen",stat:"resourceGen",range:[.05,.1],scale:"pct",slots:["ring","amulet","weapon"],weight:4,text:"+{v} 資源獲得",adj:"振奮的"}),H({id:"resourceMax",stat:"resourceMax",range:[5,12],scale:"none",slots:["helm","amulet","offhand"],weight:3,text:"+{v} 資源上限",adj:"深邃的",whole:!0}),H({id:"resourceOnKill",stat:"resourceOnKill",range:[2,4],scale:"none",slots:["weapon","ring"],weight:3,text:"+{v} 每次擊殺獲得資源",adj:"收割的",whole:!0}),H({id:"potionHeal",stat:"potionHeal",range:[.08,.15],scale:"pct",slots:["chest","legs","amulet"],weight:3,text:"補藥多回復 {v}",adj:"釀藥師的"}),H({id:"potionCharges",stat:"potionCharges",range:[1,1],scale:"none",slots:["legs"],weight:1,text:"+{v} 攜帶補藥",adj:"口袋的",whole:!0,minIlvl:15}),H({id:"goldFind",stat:"goldFind",range:[.1,.2],scale:"pct",slots:["helm","ring","amulet"],weight:3,text:"+{v} 閃幣掉落",adj:"喜鵲的"}),H({id:"magicFind",stat:"magicFind",range:[.08,.15],scale:"pct",slots:["helm","ring","amulet"],weight:3,text:"+{v} 機率獲得更好的戰利品",adj:"幸運的"}),H({id:"xpPct",stat:"xpPct",range:[.04,.08],scale:"pct",slots:["helm","amulet"],weight:2,text:"+{v} 經驗值",adj:"好學的"}),H({id:"statusDuration",stat:"statusDuration",range:[.06,.12],scale:"pct",slots:["weapon","gloves","amulet"],weight:2,text:"你造成的效果持續時間延長 {v}",adj:"縈繞的"}),H({id:"rank",stat:"ranks",range:[1,2],scale:"none",slots:["helm","amulet","gloves","weapon"],weight:5,text:"+{v} {skill}",adj:"博學的",whole:!0}),H({id:"rankCore",stat:"ranks",range:[1,1],scale:"none",slots:["amulet"],weight:2,text:"+{v} 核心技能",adj:"學者的",whole:!0,category:"core",minIlvl:20}),H({id:"rankBasic",stat:"ranks",range:[1,1],scale:"none",slots:["amulet","gloves"],weight:2,text:"+{v} 基礎技能",adj:"苦練的",whole:!0,category:"basic",minIlvl:10})],ws=Object.fromEntries(Bo.map(s=>[s.id,s]));function _a(s,e,t){const[a,o]=s.range;let n=a+(o-a)*e;const i=Math.max(0,t-1);return s.scale==="flat"?n*=1+.2*i:s.scale==="attr"?n*=1+.12*i:s.scale==="pct"&&(n*=1+.008*i),s.whole&&(n=Math.max(1,Math.round(n))),n}const Et=["any"],In=[{id:"bulwark",name:"堡壘",desc:"持有護盾時,你造成的傷害提高 {v} (×)。",range:[.1,.2],format:"pct",slots:["chest","offhand","amulet","helm"],effects:s=>[{kind:"stat",stat:"damage",value:s,more:!0,when:"barrier"}]},{id:"wayfarer",name:"旅人的",desc:"+{v} 移動速度。",range:[.1,.18],format:"pct",slots:["boots","amulet","legs"],effects:s=>[T("moveSpeed",s)]},{id:"hearthward",name:"爐火守護",desc:"受到使你生命低於 35% 的攻擊時,獲得相當於 {v} 生命的護盾。每 30 秒一次。",range:[.2,.35],format:"pct",slots:nr,effects:s=>[{kind:"trigger",on:"hurt",when:"injured",icd:30,actions:[{do:"barrier",pct:s,duration:6}]}]},{id:"thirsting",name:"嗜血",desc:"暴擊回復 {v} 生命。",range:[.01,.02],format:"pct",slots:["weapon","gloves","ring"],effects:s=>[{kind:"trigger",on:"crit",icd:.3,actions:[{do:"heal",pct:s}]}]},{id:"elderbane",name:"長者剋星",desc:"你對菁英造成的傷害提高 {v} (×)。",range:[.15,.3],format:"pct",slots:["weapon","amulet","ring","gloves"],effects:s=>[T("dmgVsElite",s,!0)]},{id:"magpie",name:"喜鵲的",desc:"+{v} 閃幣掉落與更好戰利品的機率。",range:[.2,.4],format:"pct",slots:["helm","ring","amulet"],effects:s=>[T("goldFind",s),T("magicFind",s*.6)]},{id:"stormcall",name:"喚雷者的",desc:"暴擊時對目標降下閃電,造成 {v} 武器傷害。",range:[.6,1.2],format:"pct",slots:["weapon","gloves","amulet"],effects:s=>[{kind:"trigger",on:"crit",icd:.5,actions:[{do:"explode",radius:1.6,coef:s,element:"storm"}]}]},{id:"frostbitten",name:"霜咬",desc:"你的攻擊使敵人寒冷 {v}。",range:[.08,.15],format:"pct",slots:["weapon","gloves","ring","boots"],effects:s=>[{kind:"onHit",status:"chill",duration:3,potency:s}]},{id:"kindled",name:"點燃",desc:"你的攻擊有 20% 機率使敵人燃燒,3 秒內造成該擊 {v} 的傷害。",range:[.5,1],format:"pct",slots:["weapon","gloves","ring"],effects:s=>[{kind:"onHit",status:"burn",chance:.2,duration:3,potency:s}]},{id:"twinblade",name:"雙刃",classes:["warden"],desc:"斬擊會再次揮出,造成 {v} 的傷害。",range:[.4,.7],format:"pct",slots:["weapon","gloves","amulet"],effects:s=>[w("cleave","echo","set",s)]},{id:"earthwake",name:"震地",classes:["warden"],desc:"躍擊會留下燃燒的地面,持續 3 秒,每秒兩次造成 {v} 武器傷害。",range:[.3,.6],format:"pct",slots:["boots","legs","weapon"],effects:s=>[w("leap","zoneDur","set",3),w("leap","zoneCoef","set",s),w("leap","zoneFire","set",1)]},{id:"unending",name:"不息旋風",classes:["warden"],desc:"旋風會旋轉兩次,消耗減少 {v}。",range:[.1,.25],format:"pct",slots:["weapon","amulet","chest"],effects:s=>[w("whirl","echo","set",1),w("whirl","cost","mul",1-s)]},{id:"ironbound",name:"鐵縛",classes:["warden"],desc:"鐵膚的護盾強化 {v},並鼓舞你。",range:[.2,.4],format:"pct",slots:nr,effects:s=>[w("ironhide","pct","mul",1+s),ce("ironhide",Ae("rally",5,.2))]},{id:"trefoil",name:"三葉",classes:["emberwright"],desc:"餘燼彈多射出 {v} 顆火星。",range:[1,2],format:"int",slots:["weapon","amulet","gloves"],effects:s=>[w("emberbolt","count","add",Math.round(s))]},{id:"glacier",name:"冰川之心",classes:["emberwright"],desc:"冰槍凍結敵人 {v}。",range:[.8,1.5],format:"sec",slots:["weapon","amulet","helm"],effects:s=>[w("icelance","freeze","set",s)]},{id:"tempest",name:"暴風",classes:["emberwright"],desc:"連鎖閃電多跳 {v} 次。",range:[2,4],format:"int",slots:["weapon","gloves","ring"],effects:s=>[w("chainlightning","jumps","add",Math.round(s))]},{id:"inkwell",name:"墨井",classes:["emberwright"],desc:"墨落在第一滴旁多落下 {v} 滴墨點。",range:[1,2],format:"int",slots:["weapon","amulet","chest"],effects:s=>[w("inkfall","count","add",Math.round(s)),w("inkfall","scatter","set",2.6)]},{id:"splitting",name:"分裂",classes:["strider"],desc:"快射多射出 {v} 支箭。",range:[1,2],format:"int",slots:["weapon","gloves","offhand"],effects:s=>[w("quickshot","count","add",Math.round(s)),w("quickshot","spread","set",.12)]},{id:"hailstorm",name:"冰雹",classes:["strider"],desc:"扇形箭多射出 {v} 支箭,且能穿透一個敵人。",range:[2,3],format:"int",slots:["weapon","offhand","amulet"],effects:s=>[w("arrowfan","count","add",Math.round(s)),w("arrowfan","pierce","add",1)]},{id:"nightstep",name:"夜行",classes:["strider"],desc:"翻滾給予加速:加快 {v},持續 3 秒。",range:[.2,.4],format:"pct",slots:["boots","legs","chest"],effects:s=>[ce("tumble",Ae("haste",3,s))]},{id:"viper",name:"毒蛇",classes:["strider"],desc:"你造成的毒素傷害提高 {v} (×)。",range:[.2,.4],format:"pct",slots:["weapon","gloves","ring"],effects:s=>[T("dmgPoison",s,!0)]}],Yl=Object.fromEntries(In.map(s=>[s.id,s])),pi=[{id:"hearthkeeper",name:"守爐人之盾",base:"shield",classes:["warden"],minIlvl:8,affixes:["might","life","armorPct"],flavor:"在爐邊村的門上掛了一百個冬天。",power:{id:"u_hearthkeeper",name:"",desc:"盾擊會打兩次,暈眩機率提高 {v}。",range:[.15,.3],format:"pct",slots:Et,effects:s=>[w("bash","hits","set",2),w("bash","stunChance","add",s)]}},{id:"ashenstaff",name:"灰燼法杖",base:"staff",classes:["emberwright"],minIlvl:8,affixes:["mind","dmgFire","critChance"],flavor:"即使在雪中握著它也是暖的。",power:{id:"u_ashenstaff",name:"",desc:"你擊殺的敵人會爆成餘燼,造成 {v} 武器傷害。",range:[.8,1.4],format:"pct",slots:Et,effects:s=>[{kind:"trigger",on:"kill",actions:[{do:"explode",radius:2.4,coef:s,element:"fire"}]}]}},{id:"wayboots",name:"長路之靴",base:"boots",minIlvl:5,set:"longroad",affixes:["vigor","moveSpeed","dodge"],flavor:"換過的鞋底多到數不清。",power:{id:"u_wayboots",name:"",desc:"閃避之後,你的下一次攻擊傷害提高 {v} (×)。",range:[.4,.7],format:"pct",slots:Et,effects:s=>[ce("evade",Ae("ambush",3,s,1))]}},{id:"starglass",name:"星玻璃戒指",base:"ring",minIlvl:12,affixes:["critChance","critDamage","grace"],flavor:"一片夜空的碎片,鑲在黃銅裡。",power:{id:"u_starglass",name:"",desc:"暴擊使你的冷卻時間縮短 {v}。",range:[.2,.4],format:"sec",slots:Et,effects:s=>[{kind:"trigger",on:"crit",icd:.4,actions:[{do:"cooldowns",seconds:s}]}]}},{id:"bottomless",name:"無底箭袋",base:"quiver",classes:["strider"],minIlvl:10,affixes:["grace","attackSpeed","dmgVsDistant"],flavor:"沒人見過底部。也沒人認真找過。",power:{id:"u_bottomless",name:"",desc:"你的箭與弩矢多穿透 {v} 個敵人。",range:[1,2],format:"int",slots:Et,effects:s=>[{kind:"param",tag:"projectile",key:"pierce",op:"add",value:Math.round(s)}]}},{id:"longwalk",name:"長途之冠",base:"hood",minIlvl:20,set:"longroad",affixes:["allAttrs","xpPct","lifePct"],flavor:"用每個國度的一根線織成。",power:{id:"u_longwalk",name:"",desc:"+{v} 你所有已學會的技能。",range:[1,1],format:"int",slots:Et,effects:s=>[{kind:"ranks",value:Math.round(s)}]}}];pi.push({id:"wanderpack",name:"旅人行囊",base:"amulet",minIlvl:6,set:"longroad",affixes:["vigor","moveSpeed","magicFind"],flavor:"裡面總是剛好有你需要的東西。",power:{id:"u_wanderpack",name:"",desc:"你獲得的經驗值提高 {v}。",range:[.08,.15],format:"pct",slots:Et,effects:s=>[T("xpPct",s)]}},{id:"inkwipers",name:"拭墨手套",base:"gloves",minIlvl:8,set:"inkend",affixes:["grace","attackSpeed","critChance"],flavor:"指尖永遠沾著洗不掉的灰。",power:{id:"u_inkwipers",name:"",desc:"你對菁英造成的傷害提高 {v} (×)。",range:[.15,.3],format:"pct",slots:Et,effects:s=>[T("dmgVsElite",s,!0)]}},{id:"inkgreaves",name:"淨墨護腿",base:"breeches",minIlvl:8,set:"inkend",affixes:["vigor","armorPct","lifeRegen"],flavor:"踩過的地方,墨會自己退開。",power:{id:"u_inkgreaves",name:"",desc:"護甲提高 {v}。",range:[.1,.2],format:"pct",slots:Et,effects:s=>[T("armorPct",s)]}},{id:"inkbreaker",name:"斷墨之戒",base:"ring",minIlvl:10,set:"inkend",affixes:["critDamage","might","lifeOnHit"],flavor:"戴上它,墨就知道你是認真的。",power:{id:"u_inkbreaker",name:"",desc:"每次擊殺回復 {v} 生命。",range:[4,8],format:"int",slots:Et,effects:s=>[T("lifeOnKill",Math.round(s))]}});const Ma=Object.fromEntries(pi.map(s=>[s.id,s])),Na={common:{name:"普通",affixes:[0,0],sell:1},magic:{name:"魔法",affixes:[1,2],sell:2},rare:{name:"稀有",affixes:[3,4],sell:4},legendary:{name:"傳說",affixes:[3,3],sell:8},unique:{name:"傳奇",affixes:[3,3],sell:10}},md=[{id:"sprout_leaf",name:"嫩芽葉",desc:"還有點蠕動。",value:4,color:[116,168,90]},{id:"puff_spore",name:"噗噗孢子",desc:"別在它旁邊打噴嚏。",value:6,color:[224,92,70]},{id:"hog_bristle",name:"鬃毛豬鬃",desc:"硬得像釘子。",value:9,color:[176,128,84]},{id:"wisp_ember",name:"鬼火餘燼",desc:"摸起來是涼的。",value:12,color:[136,180,216]},{id:"crag_shard",name:"岩塊碎片",desc:"敲擊時會嗡嗡作響。",value:18,color:[150,142,132]},{id:"snap_claw",name:"夾爪",desc:"小心手指。",value:8,color:[226,176,52]},{id:"ember_bristle",name:"餘燼鬃",desc:"還在冒著細細的煙。",value:14,color:[226,120,60]},{id:"bat_wing",name:"墨蝠翼膜",desc:"薄得透光,像一張小小的皮紙。",value:15,color:[110,96,140]},{id:"snake_scale",name:"蘆蛇鱗",desc:"泛著蘆葦般的黃綠。",value:15,color:[150,170,90]},{id:"frost_ember",name:"霜火碎光",desc:"又冷又亮,放在口袋裡會結霜。",value:16,color:[170,210,240]},{id:"moss_shard",name:"苔岩碎塊",desc:"長滿柔軟的苔蘚。",value:20,color:[100,150,96]},{id:"elder_cap",name:"長者菇傘",desc:"蓋子上的斑點會輕輕發亮。",value:12,color:[196,80,90]},{id:"ink_key",name:"墨窟鑰匙",desc:"能打開已清除地城深處的隱藏墨窟。用完即碎。",value:40,color:[74,90,150]},{id:"ink_gel",name:"墨水母凝膠",desc:"滑滑的,會在紙上留下淡紫色的痕跡。",value:16,color:[120,104,190]},{id:"beetle_plate",name:"鐵甲片",desc:"又硬又輕,敲起來像小鐘。",value:22,color:[100,108,130]},{id:"gem_ruby",name:"紅玉",desc:"鑲進裝備:最大生命 +25。",value:30,color:[200,60,70]},{id:"gem_sapphire",name:"藍晶",desc:"鑲進裝備:全元素抗性 +4%。",value:30,color:[70,110,200]},{id:"gem_topaz",name:"黃玉",desc:"鑲進裝備:暴擊率 +2.5%。",value:30,color:[232,190,60]},{id:"gem_emerald",name:"翠石",desc:"鑲進裝備:每秒生命回復 +1.5。",value:30,color:[70,170,110]},{id:"scrap",name:"鐵屑",desc:"普通與魔法裝備剩下的東西。鐵匠需要它。",value:2,color:[150,142,132]},{id:"thread",name:"鍍金線",desc:"從稀有裝備中拆出。用於附魔。",value:6,color:[226,176,52]},{id:"inkstone",name:"墨石",desc:"凝固的一滴黑暗。傳說裝備會留下它。",value:20,color:[74,77,94]}],Ie=Object.fromEntries(md.map(s=>[s.id,s])),gd=["荊棘","幽暗","爐火","灰燼","棘刺","黃昏","餘燼","霜華","風暴","苔蘚","鋼鐵","空洞","鷦鷯","野薔薇","墨","燈籠","煤渣","燭脂","烏鴉","蕨","羽筆","鹽沼","落葉松","紅隼"],vd={weapon:["之咬","鋒刃","之牙","之歌","掠奪者","低語","烙印","怨恨","之刺"],offhand:["守護","堡壘","之牆","之眼","之燈","守衛"],helm:["之冠","罩帽","眉庇","面容","兜帽"],chest:["外衣","披風","外殼","獸皮","甲殼"],gloves:["之握","之抓","之觸","指節","之拳"],legs:["步伐","護腿","綁腿","脛甲"],boots:["踏痕","腳步","之路","足跡","鞋跟"],amulet:["護符","墜盒","之心","信物","符咒"],ring:["之環","指環","盤繞","圓圈","印記"]},Dn={longroad:{id:"longroad",name:"長路旅人",total:3,bonuses:[{n:2,desc:"移動速度 +12%,經驗值 +10%",effects:[T("moveSpeed",.12),T("xpPct",.1)]},{n:3,desc:"全屬性 +6,更好戰利品 +20%,閃幣掉落 +15%",effects:[T("allAttrs",6),T("magicFind",.2),T("goldFind",.15)]}]},inkend:{id:"inkend",name:"終結墨縛",total:3,bonuses:[{n:2,desc:"對菁英的傷害 +20% (×)",effects:[T("dmgVsElite",.2,!0)]},{n:3,desc:"暴擊傷害 +35%,每次擊殺回復 8 生命",effects:[T("critDamage",.35),T("lifeOnKill",8)]}]}},mi={gem_ruby:{stat:"life",value:25},gem_sapphire:{stat:"resistAll",value:.04},gem_topaz:{stat:"critChance",value:.025},gem_emerald:{stat:"lifeRegen",value:1.5}},Gl=Object.keys(mi),Hn=2,yd=78;class bd{game;batches=new Map;frame;lights=[];mark=null;markFollow=null;tick=-1;smooth=!1;constructor(e){this.game=e,this.frame={camera:e.camera,env:e.env,focus:[0,0,0],time:0,timeTwos:0,far:600,dpr:1,look:e.look,casters:new Float32Array(Me.MAX_CASTERS*4),casterCount:0,lightPos:new Float32Array(Me.MAX_LIGHTS*4),lightCol:new Float32Array(Me.MAX_LIGHTS*3),lightCount:0,batches:this.batches,fx:e.fx,reveal:[0,0,0,0]}}batch(e){let t=this.batches.get(e);return t||this.batches.set(e,t={data:new Float32Array(Ys*16),count:0}),t}build(e){const t=this.game,a=t.player,o=this.frame,n=t.camera;for(const f of this.batches.values())f.count=0;const i=t.entities.list,r=[],l=Math.floor(e*12),c=this.smooth||l!==this.tick;this.tick=l,o.timeTwos=this.smooth?e:l/12;const h=t.settings.flashes&&!t.reducedMotion;for(let f=0;f<i.length;f++){const u=i[f],m=Math.hypot(u.x-a.x,u.z-a.z);if(m>yd||u.grow<=.01)continue;const g=t.world.chunk(Math.floor(u.x/le.CHUNK),Math.floor(u.z/le.CHUNK)).height[((Math.floor(u.z)&le.CHUNK-1)*le.CHUNK+(Math.floor(u.x)&le.CHUNK-1))*4+1];u.shade+=(1-g*.75-u.shade)*.12;const v=this.batch(u.archetype);if((v.count+1)*Ys>v.data.length){const E=new Float32Array(v.data.length*2);E.set(v.data),v.data=E}const x=v.data,b=v.count++*Ys,y=u.colors,k=u.scale*u.grow;x[b]=u.x,x[b+1]=u.y+u.lift,x[b+2]=u.z,x[b+3]=k,(c||u.pose===void 0)&&(u.pose=[u.yaw,u.walk,u.action,u.actionT]),x[b+4]=u.pose[0],x[b+5]=u.pose[1],x[b+6]=u.pose[2],x[b+7]=u.pose[3],x[b+8]=u.seed,x[b+9]=h?u.flash:u.flash*.3,x[b+10]=u.shade,x[b+11]=(u.ghost?1:0)+(u.hover||u===a.target?2:0);const _=u.tint,z=_?.45:0;x[b+12]=y[0][0]+(_?(_[0]-y[0][0])*z:0),x[b+13]=y[0][1]+(_?(_[1]-y[0][1])*z:0),x[b+14]=y[0][2]+(_?(_[2]-y[0][2])*z:0),x[b+15]=u.kind==="drop"?0:u.move,x[b+16]=y[1][0],x[b+17]=y[1][1],x[b+18]=y[1][2],x[b+19]=u.extra,x[b+20]=y[2][0],x[b+21]=y[2][1],x[b+22]=y[2][2],x[b+23]=(u.kind==="player"?xd(u):0)+8*(u.face??0),u.kind!=="drop"&&u.kind!=="missile"&&m<45&&r.push({e:u,dist:m})}r.sort((f,u)=>f.dist-u.dist),o.casterCount=Math.min(r.length,Me.MAX_CASTERS);for(let f=0;f<o.casterCount;f++){const u=r[f].e,m=Math.max(u.radius,u.height*.33)*u.scale*u.grow;o.casters.set([u.x,u.y+m*1.05+u.lift+(u.archetype==="wisp"?.6:0),u.z,m],f*4)}this.collectLights(),this.markTarget();const p=n.project(a.x,a.y+.8,a.z);return p&&!t.paused&&!a.dead?(o.reveal[0]=p.x*2-1,o.reveal[1]=1-p.y*2,o.reveal[2]=.3,o.reveal[3]=Math.hypot(n.pos[0]-a.x,n.pos[1]-a.y-.8,n.pos[2]-a.z)):o.reveal[2]=0,o.time=e,o.focus=n.target,t.fx.write(),this.minimap(),o}minimap(){const e=this.game,t=e.player,a=e.renderer.minimap,o=t.char.journey;a.clear(),a.player=[t.x,t.z,t.yaw];const n=Math.max(8,a.rect[2]*a.rect[3]-7),i=(l,c,h,p)=>{const f=l-t.x,u=c-t.z,m=Math.hypot(f,u),g=m>n?n/m:1;a.add(t.x+f*g,t.z+u*g,h,p)};if(e.world===e.overworld){for(const h in o.known)i(o.known[h][0],o.known[h][1],5,2.8);const l=o.bounty;l&&l.x!==void 0&&l.have<l.need&&i(l.x,l.z,4,3.4),o.satchel&&i(o.satchel.x,o.satchel.z,3,3.2);const c=e.discover.lead;c&&!o.known[c.key]&&i(c.x,c.z,5,2.2);for(const h of e.world.sites.inRange(t.x,t.z,110))a.add(h.x,h.z,h.kind==="dungeon"?4:2,h.kind==="town"||h.kind==="dungeon"?4:3.2)}else{const l=e.zones.goal();l&&i(l.x,l.z,4,3.4)}for(const l of e.entities.list)if(l.kind==="npc")a.add(l.x,l.z,1,2.6);else if(l.kind==="monster"&&!l.dead){const c=l,h=o.bounty&&o.bounty.monster===c.defId;a.add(c.x,c.z,h||c.boss?4:0,c.boss?4:c.elite?3:2)}else l.kind==="drop"&&a.add(l.x,l.z,3,l.rarity==="legendary"||l.rarity==="unique"?2.4:1.4)}collectLights(){const e=this.game,t=e.player,a=this.frame,o=e.env.night,n=this.lights;n.length=0,e.world.forEachProp(t.x,t.z,44,i=>{const r=i.def.light;if(!r)return;const l=r.always?.3+.7*o:o;if(l<.05)return;const c=-Math.sin(i.rot),h=Math.cos(i.rot),p=r.forward||0;n.push({x:i.x+c*p,y:i.y+r.y*i.scale,z:i.z+h*p,r:r.radius,k:l*(r.always?.55:1)})});for(const i of e.monsters)i.def.glow&&!i.dead&&o>.05&&n.push({x:i.x,y:i.y+1,z:i.z,r:4.5,k:o*.7});for(const i of e.fx.lights)n.push({x:i.x,y:i.y,z:i.z,r:i.r,k:i.life/i.max*(.25+.75*o)});for(const i of n)i.d=Math.hypot(i.x-t.x,i.z-t.z);n.sort((i,r)=>i.d-r.d),a.lightCount=Math.min(n.length,Me.MAX_LIGHTS);for(let i=0;i<a.lightCount;i++){const r=n[i];a.lightPos.set([r.x,r.y,r.z,r.r],i*4),a.lightCol.set([r.k,0,0],i*3)}}markTarget(){const e=this.game,t=e.player.target;if(this.mark&&(!t||this.markFollow!==t)&&(e.fx.release(this.mark),this.mark=null,this.markFollow=null),t&&!this.mark&&t.kind!=="drop"){const a=t.kind==="monster"?[.84,.28,.2]:[.33,.42,.61];this.mark=e.fx.spawn("mark",t.x,t.y,t.z,{size:t.radius*2.1+.25,color:a,ground:!0,hold:!0,follow:t,dy:.1,alpha:1.2}),this.markFollow=t}}}function xd(s){const e=s.char.equipment.mainhand?xe[s.char.equipment.mainhand.base]:null,t=s.char.equipment.offhand?xe[s.char.equipment.offhand.base]:null;let a=0;return t?.type==="shield"&&(a+=1),e?.hands===2&&(e.type==="greatsword"||e.type==="greataxe")&&(a+=2),s.char.classId==="strider"&&e?.type==="dagger"&&(a+=4),a}const gi=["might","grace","vigor","mind"],wd=["common","magic","rare","legendary","unique"],Xl=["helm","chest","gloves","legs","boots","amulet","ring1","ring2","mainhand","offhand"],Wl={id:"warden",name:"守護者",tagline:"爐火的盾牌",about:"鋼鐵與倔強。守護者近身作戰,每次出手或受擊都累積決意,再用它揮出清空一圈敵人的斬擊。",primary:"might",resource:{name:"決意",max:100,regen:0,startFull:!1,onHurt:1.2,decay:[6,4],color:"#b3341f"},weapons:["sword","axe","mace","greatsword","greataxe"],offhands:["shield"],kit:0,pencils:[[214/255,70/255,52/255],[84/255,108/255,156/255],[122/255,62/255,44/255]],start:["strike","cleave"],gear:["sword","jerkin"],skills:[{id:"strike",name:"打擊",category:"basic",tags:["basic","melee","physical"],element:"physical",icon:"slash",behavior:"melee",anim:"swing",targeting:"enemy",range:1.7,params:{coef:.95,generate:12,castTime:.42,reach:1.9,arc:.3,targets:1,hits:1},desc:"迅速而樸實的一擊,造成 {coef} 武器傷害。產生 {generate} 決意。",enhance:{desc:"多產生 4 決意,且每次命中回復 1% 生命。",effects:[w("strike","generate","add",4),Ul("strike",Gs(.01))]},upgrades:[{name:"碎裂打擊",desc:"打擊使敵人易傷 2 秒。",effects:[w("strike","vuln","set",2)]},{name:"橫掃打擊",desc:"打擊命中你面前寬弧範圍內的所有敵人。",effects:[w("strike","targets","set",8),w("strike","arc","set",-.2)]}]},{id:"bash",name:"盾擊",category:"basic",tags:["basic","melee","physical"],element:"physical",icon:"shield",behavior:"melee",anim:"swing",targeting:"enemy",range:1.6,params:{coef:.75,generate:10,castTime:.46,reach:1.8,arc:.3,targets:1,hits:1,stun:1,stunChance:.25,knock:1.5},desc:"猛擊敵人造成 {coef} 武器傷害,有 {stunChance} 機率使其暈眩 {stun} 秒。產生 {generate} 決意。",enhance:{desc:"暈眩機率提高 20%。",effects:[w("bash","stunChance","add",.2)]},upgrades:[{name:"踉蹌盾擊",desc:"盾擊將敵人擊退很遠。",effects:[w("bash","knock","set",7)]},{name:"堅挺盾擊",desc:"每次盾擊使你獲得相當於 4% 生命的護盾,持續 3 秒。",effects:[ce("bash",Kl(.04,3))]}]},{id:"cleave",name:"劈斬",category:"core",tags:["core","melee","area","physical"],element:"physical",icon:"cleave",behavior:"melee",anim:"swing",targeting:"direction",range:2.6,params:{coef:1.6,cost:30,castTime:.48,hitAt:.5,reach:3,arc:0,targets:12,hits:1,knock:1.8,heavy:1},desc:"寬廣地斬過你面前的一切,造成 {coef} 武器傷害。",enhance:{desc:"劈斬範圍延長五分之一。",effects:[w("cleave","reach","mul",1.2)]},upgrades:[{name:"撕裂劈斬",desc:"被命中的敵人在 4 秒內流血,總傷害為該擊的 60%。",effects:[w("cleave","bleed","set",.6),w("cleave","bleedDur","set",4)]},{name:"環形斬",desc:"劈斬繞你一整圈,傷害降低 10%。",effects:[w("cleave","arc","set",-1),w("cleave","coef","mul",.9)]}]},{id:"whirl",name:"旋風",category:"core",tags:["core","melee","area","physical"],element:"physical",icon:"spiral",behavior:"nova",anim:"swing",targeting:"self",range:0,params:{coef:1.25,cost:32,castTime:.5,hitAt:.5,radius:2.7,knock:1},desc:"伸出武器旋轉,命中周圍所有敵人,造成 {coef} 武器傷害。",enhance:{desc:"旋風範圍延長四分之一。",effects:[w("whirl","radius","mul",1.25)]},upgrades:[{name:"風暴之眼",desc:"旋風將敵人拉向你。",effects:[w("whirl","pull","set",1),w("whirl","knock","set",0)]},{name:"喘息",desc:"旋風每命中一個敵人返還 4 決意。",effects:[w("whirl","genPerHit","add",4)]}]},{id:"rally",name:"鼓舞戰吼",category:"defensive",tags:["defensive","shout","buff"],element:"physical",icon:"horn",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"rally",params:{cooldown:18,castTime:.4,duration:6,potency:.2},desc:"激勵自己的吶喊:受到的傷害減少 {potency},並在 {duration} 秒內多獲得 40% 決意。",enhance:{desc:"冷卻時間縮短 4 秒。",effects:[w("rally","cooldown","add",-4)]},upgrades:[{name:"振奮戰吼",desc:"同時回復 15% 生命。",effects:[ce("rally",Gs(.15))]},{name:"加速戰吼",desc:"同時給予你加速:加快 20%,持續 6 秒。",effects:[ce("rally",Ae("haste",6,.2))]}]},{id:"ironhide",name:"鐵膚",category:"defensive",tags:["defensive","buff"],element:"physical",icon:"armor",behavior:"barrier",anim:"cast",targeting:"self",range:0,params:{cooldown:16,castTime:.35,pct:.25,duration:5},desc:"像老樹皮般硬化:獲得相當於 {pct} 生命的護盾,持續 {duration} 秒。",enhance:{desc:"護盾強度多提高 10% 生命。",effects:[w("ironhide","pct","add",.1)]},upgrades:[{name:"鐵刺",desc:"護盾持續期間,攻擊者會承受每次攻擊一半的傷害。",effects:[ce("ironhide",Ae("thorns",5,.5))]},{name:"不屈",desc:"你在 5 秒內勢不可擋。",effects:[ce("ironhide",Ae("unstoppable",5))]}]},{id:"leap",name:"躍擊",category:"mobility",tags:["mobility","movement","area","physical"],element:"physical",icon:"leap",behavior:"leap",anim:"lunge",targeting:"ground",range:8,params:{cooldown:12,castTime:.55,distance:8,radius:2.6,coef:1.1,knock:2},desc:"躍向最遠 {distance} 步外的地點,落地時在你周圍造成 {coef} 武器傷害。",enhance:{desc:"冷卻時間縮短 3 秒。",effects:[w("leap","cooldown","add",-3)]},upgrades:[{name:"撼地者",desc:"落地時暈眩 1.5 秒。",effects:[w("leap","stun","set",1.5)]},{name:"碾壓落地",desc:"落地使敵人易傷 3 秒。",effects:[w("leap","vuln","set",3)]}]},{id:"charge",name:"衝鋒",category:"mobility",tags:["mobility","movement","physical"],element:"physical",icon:"charge",behavior:"dash",anim:"lunge",targeting:"direction",range:9,params:{cooldown:10,distance:9,speed:24,width:1.3,coef:.8,knock:4,invuln:.3},desc:"一頭衝出 {distance} 步,撞開沿途一切,造成 {coef} 武器傷害。",enhance:{desc:"冷卻時間縮短 2 秒。",effects:[w("charge","cooldown","add",-2)]},upgrades:[{name:"直衝",desc:"衝鋒獲得 20 決意。",effects:[w("charge","generate","add",20)]},{name:"攻城槌",desc:"衝鋒傷害加倍。",effects:[w("charge","coef","mul",2)]}]},{id:"earthsplitter",name:"裂地",category:"mastery",tags:["mastery","area","physical"],element:"physical",icon:"quake",behavior:"blast",anim:"swing",targeting:"ground",range:7,params:{cooldown:9,castTime:.5,radius:3,delay:.45,coef:2.4,knock:2,heavy:1},desc:"劈開你瞄準的地面;片刻後爆發,造成 {coef} 武器傷害。",enhance:{desc:"爆發範圍擴大五分之一。",effects:[w("earthsplitter","radius","mul",1.2)]},upgrades:[{name:"破碎大地",desc:"地面破碎狀態持續 4 秒,使敵人減速 40%。",effects:[w("earthsplitter","zoneDur","set",4),w("earthsplitter","zoneSlow","set",.4)]},{name:"餘震",desc:"地面第二次爆發,傷害為 60%。",effects:[w("earthsplitter","echo","set",.6)]}]},{id:"brand",name:"爐火烙印",category:"mastery",tags:["mastery","buff","fire"],element:"fire",icon:"flame",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"brand",params:{cooldown:20,castTime:.4,duration:8,potency:.2},desc:"讓武器燃起火焰 {duration} 秒:你的攻擊加快 {potency},並使敵人燃燒。",enhance:{desc:"持續時間延長 4 秒。",effects:[w("brand","duration","add",4)]},upgrades:[{name:"灼熱烙印",desc:"你對燃燒的敵人造成的傷害提高 15% (×)。",effects:[T("dmgVsBurning",.15,!0)]},{name:"銳利烙印",desc:"烙印同時給予鷹眼:暴擊機率 +10%,持續 10 秒。",effects:[ce("brand",Ae("hawkeye",10,.1))]}]},{id:"laststand",name:"背水一戰",category:"ultimate",tags:["ultimate","buff"],element:"physical",icon:"banner",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"laststand",params:{cooldown:60,castTime:.5,duration:10,potency:1},desc:"站穩腳步。{duration} 秒內你造成的傷害提高 50% (×),受到的傷害減少 30%。",enhance:{desc:"冷卻時間縮短 15 秒。",effects:[w("laststand","cooldown","add",-15)]},upgrades:[{name:"不死",desc:"同時回復 30% 生命。",effects:[ce("laststand",Gs(.3))]},{name:"不息",desc:"持續時間延長 5 秒。",effects:[w("laststand","duration","add",5)]}]},{id:"avalanche",name:"雪崩",category:"ultimate",tags:["ultimate","area","physical"],element:"physical",icon:"meteor",behavior:"blast",anim:"swing",targeting:"self",range:0,params:{cooldown:50,castTime:.55,radius:2.5,delay:.5,coef:2.6,count:6,scatter:5,stagger:.22,knock:2,heavy:1},desc:"讓山坡崩塌:{count} 顆巨石落在你周圍,每顆造成 {coef} 武器傷害。",enhance:{desc:"多落下兩顆巨石。",effects:[w("avalanche","count","add",2)]},upgrades:[{name:"暈眩落石",desc:"每顆巨石暈眩 2 秒。",effects:[w("avalanche","stun","set",2)]},{name:"碾磨之石",desc:"每顆巨石使敵人易傷 4 秒。",effects:[w("avalanche","vuln","set",4)]}]}],passives:[{id:"toughskin",name:"厚皮",cluster:"basic",max:3,effects:[T("lifePct",.04)],desc:"每級 +4% 最大生命。",icon:"heart"},{id:"quickhands",name:"快手",cluster:"basic",max:3,effects:[T("attackSpeed",.04)],desc:"每級 +4% 攻擊速度。",icon:"hands"},{id:"heavyhand",name:"重拳",cluster:"core",max:3,effects:[T("dmgPhysical",.08)],desc:"每級 +8% 物理傷害。",icon:"fist"},{id:"bloodletter",name:"放血者",cluster:"core",max:3,effects:[T("dmgVsBleeding",.1)],desc:"每級 +10% 對流血敵人傷害。",icon:"drop"},{id:"ironwill",name:"鋼鐵意志",cluster:"defensive",max:3,effects:[T("armorPct",.1)],desc:"每級 +10% 護甲。",icon:"armor"},{id:"stalwart",name:"堅定",cluster:"defensive",max:3,effects:[T("resistAll",.04)],desc:"每級 +4% 全元素抗性。",icon:"shield"},{id:"momentum",name:"動能",cluster:"mobility",max:3,effects:[T("moveSpeed",.04)],desc:"每級 +4% 移動速度。",icon:"boot"},{id:"executioner",name:"處決者",cluster:"mastery",max:3,effects:[T("dmgVsInjured",.12)],desc:"每級 +12% 對生命低於 35% 的敵人傷害。",icon:"skull"},{id:"brute",name:"蠻力",cluster:"mastery",max:3,effects:[T("critDamage",.12)],desc:"每級 +12% 暴擊傷害。",icon:"burst"},{id:"warhorn",name:"古老戰角",cluster:"ultimate",max:3,effects:[T("cdr",.04)],desc:"每級冷卻縮短 4%。",icon:"horn"}],keys:[{id:"unbroken",name:"不破",effects:[{kind:"stat",stat:"damageTaken",value:-.15,more:!0,when:"resourceHigh"}],desc:"決意至少一半時,你受到的傷害減少 15% (×)。",icon:"shield"},{id:"bloodrage",name:"血怒",effects:[ar(Ae("bloodrage",6,0,1))],desc:"每次擊殺獲得血怒 6 秒:傷害提高 5% (×),最多疊 5 層。",icon:"drop"},{id:"wrath",name:"爐火之怒",effects:[ar(Qs(6)),T("dmgCore",.2,!0)],desc:"核心技能傷害提高 20% (×),每次擊殺獲得 6 決意。",icon:"flame"}]},Vl={id:"emberwright",name:"焰匠",tagline:"古老火焰的守護者",about:"從空氣中汲取火、冰與雷。焰匠與敵人保持距離,消耗會自行回復的專注,一次燒、凍、電擊整群敵人。",primary:"mind",resource:{name:"專注",max:100,regen:8,startFull:!0,color:"#48608f"},weapons:["staff","wand"],offhands:["focus"],kit:2,pencils:[[84/255,108/255,156/255],[214/255,70/255,52/255],[226/255,188/255,130/255]],start:["spark","emberbolt"],gear:["staff","robe"],skills:[{id:"spark",name:"火花",category:"basic",tags:["basic","ranged","projectile","storm"],element:"storm",icon:"spark",behavior:"projectile",anim:"cast",targeting:"direction",range:14,params:{coef:1,generate:10,castTime:.6,speed:24,radius:.35,life:.7,count:1,spread:.18,pierce:0},desc:"彈出一粒火花,咬中第一個敵人,造成 {coef} 武器傷害。產生 {generate} 專注。",enhance:{desc:"火花多穿透一個敵人。",effects:[w("spark","pierce","add",1)]},upgrades:[{name:"分岔火花",desc:"三道火花呈扇形射出,各造成 60% 傷害。",effects:[w("spark","count","set",3),w("spark","coef","mul",.6)]},{name:"電弧火花",desc:"火花再跳向附近 2 個敵人。",effects:[w("spark","chain","set",2)]}]},{id:"frostshard",name:"冰霜碎片",category:"basic",tags:["basic","ranged","projectile","frost"],element:"frost",icon:"shard",behavior:"projectile",anim:"cast",targeting:"direction",range:14,params:{coef:1.02,generate:10,castTime:.64,speed:18,radius:.4,life:.8,count:1,spread:.15,pierce:0,chill:.22},desc:"一片冰屑,造成 {coef} 武器傷害並使敵人寒冷 {chill}。寒冷足夠就會凍結。產生 {generate} 專注。",enhance:{desc:"寒冷效果多 15%。",effects:[w("frostshard","chill","add",.15)]},upgrades:[{name:"粉碎",desc:"對凍結或暈眩的敵人傷害提高 40% (×)。",effects:[w("frostshard","moreVsCC","set",.4)]},{name:"碎裂",desc:"命中時爆開,對附近敵人造成 40% 傷害。",effects:[w("frostshard","explode","set",1.5),w("frostshard","explodeCoef","set",.4)]}]},{id:"emberbolt",name:"餘燼彈",category:"core",tags:["core","ranged","projectile","fire"],element:"fire",icon:"bolt",behavior:"projectile",anim:"cast",targeting:"direction",range:14,params:{coef:2.3,cost:26,castTime:.72,speed:17,radius:.5,life:.85,count:1,spread:.13,pierce:0,explode:1.6,explodeCoef:.5,burn:.4,burnDur:3},desc:"擲出一顆火星,在第一個敵人身上爆開,造成 {coef} 武器傷害,並向周圍濺射 {explodeCoef},使敵人燃燒。",enhance:{desc:"爆炸範圍擴大 30%。",effects:[w("emberbolt","explode","mul",1.3)]},upgrades:[{name:"雙餘燼",desc:"擲出兩顆火星,略微分開。",effects:[w("emberbolt","count","set",2)]},{name:"不滅之焰",desc:"燃燒效果加倍,且多持續 2 秒。",effects:[w("emberbolt","burn","mul",2),w("emberbolt","burnDur","add",2)]}]},{id:"icelance",name:"冰槍",category:"core",tags:["core","ranged","projectile","frost"],element:"frost",icon:"lance",behavior:"projectile",anim:"cast",targeting:"direction",range:16,params:{coef:2.15,cost:28,castTime:.74,speed:26,radius:.45,life:.9,count:1,spread:.2,pierce:99,chill:.3},desc:"一道冰槍貫穿直線上所有敵人,造成 {coef} 武器傷害,並使其寒冷 {chill}。",enhance:{desc:"對寒冷的敵人傷害提高 30% (×)。",effects:[w("icelance","moreVsChilled","set",.3)]},upgrades:[{name:"冰槍齊射",desc:"三道冰槍呈扇形射出,各造成 70% 傷害。",effects:[w("icelance","count","set",3),w("icelance","coef","mul",.7)]},{name:"霜華冰槍",desc:"使已經寒冷的敵人凍結 1.2 秒。",effects:[w("icelance","freezeChilled","set",1.2)]}]},{id:"chainlightning",name:"連鎖閃電",category:"core",tags:["core","ranged","storm"],element:"storm",icon:"chain",behavior:"chain",anim:"cast",targeting:"enemy",range:11,params:{coef:1.75,cost:30,castTime:.7,jumps:4,jumpRange:6,falloff:.9},desc:"閃電擊中一個敵人,造成 {coef} 武器傷害,再跳向另外 {jumps} 個敵人。",enhance:{desc:"多跳 2 個敵人。",effects:[w("chainlightning","jumps","add",2)]},upgrades:[{name:"風暴聚集",desc:"每次跳躍的傷害比上一次高 15%,而不是更低。",effects:[w("chainlightning","falloff","set",1.15)]},{name:"過載",desc:"使敵人易傷 2 秒。",effects:[w("chainlightning","vuln","set",2)]}]},{id:"mend",name:"療癒",category:"defensive",tags:["defensive","heal"],element:"poison",icon:"heart",behavior:"heal",anim:"cast",targeting:"self",range:0,params:{cooldown:14,cost:16,castTime:.5,pct:.34,duration:3},desc:"縫合傷口:在 {duration} 秒內回復 {pct} 生命。",enhance:{desc:"多回復三分之一。",effects:[w("mend","pct","mul",1.33)]},upgrades:[{name:"洗淨",desc:"同時使你勢不可擋 2 秒,甩掉任何束縛。",effects:[ce("mend",Ae("unstoppable",2))]},{name:"靜心",desc:"同時回復 30 專注。",effects:[ce("mend",Qs(30))]}]},{id:"frostward",name:"冰霜結界",category:"defensive",tags:["defensive","area","frost"],element:"frost",icon:"snow",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:16,castTime:.4,radius:3.2,coef:.7,freeze:1.2,barrierPct:.2,barrierDur:5},desc:"一圈寒霜:{radius} 步內的敵人受到 {coef} 武器傷害並凍結 {freeze} 秒,你獲得相當於 {barrierPct} 生命的護盾。",enhance:{desc:"冰圈擴大四分之一。",effects:[w("frostward","radius","mul",1.25)]},upgrades:[{name:"厚霜",desc:"護盾強度多提高 15% 生命。",effects:[w("frostward","barrierPct","add",.15)]},{name:"脆化",desc:"被困住的敵人易傷 3 秒。",effects:[w("frostward","vuln","set",3)]}]},{id:"galestep",name:"疾風步",category:"mobility",tags:["mobility","movement","storm"],element:"storm",icon:"step",behavior:"dash",anim:"lunge",targeting:"direction",range:6,params:{cooldown:6,distance:6,speed:30,width:1.3,coef:0,invuln:.35},desc:"乘風移動 {distance} 步,移動期間無法被觸及:穿過衝鋒或躲開重擊的方法。",enhance:{desc:"多帶你前進四分之一距離。",effects:[w("galestep","distance","mul",1.25)]},upgrades:[{name:"離別疾風",desc:"對經過的一切造成 120% 武器傷害。",effects:[w("galestep","coef","set",1.2)]},{name:"第二口氣",desc:"回復 15 專注。",effects:[ce("galestep",Qs(15))]}]},{id:"inkfall",name:"墨落",category:"mastery",tags:["mastery","area","fire"],element:"fire",icon:"meteor",behavior:"blast",anim:"cast",targeting:"ground",range:12,params:{cost:40,castTime:.45,radius:3,delay:.9,coef:3,burn:.5,burnDur:3,zoneDur:3,zoneCoef:.25,heavy:1},desc:"召喚一滴燃燒的墨:片刻後落下,造成 {coef} 武器傷害,並讓地面燃燒。",enhance:{desc:"提早 0.3 秒落下。",effects:[w("inkfall","delay","add",-.3)]},upgrades:[{name:"墨雨",desc:"三滴較小的墨點,各造成 55% 傷害。",effects:[w("inkfall","count","set",3),w("inkfall","scatter","set",2.5),w("inkfall","radius","mul",.7),w("inkfall","coef","mul",.55)]},{name:"焦土",desc:"燃燒的地面多持續 3 秒,且燒得更猛 50%。",effects:[w("inkfall","zoneDur","add",3),w("inkfall","zoneCoef","mul",1.5)]}]},{id:"blizzard",name:"暴風雪",category:"mastery",tags:["mastery","area","frost"],element:"frost",icon:"cloud",behavior:"zone",anim:"cast",targeting:"ground",range:12,params:{cost:40,castTime:.4,radius:4,duration:6,tick:.5,coef:.3,chill:.12},desc:"{radius} 步範圍的冰雹風暴持續 {duration} 秒:每秒兩次造成 {coef} 武器傷害,並使敵人寒冷。",enhance:{desc:"持續時間延長 2 秒。",effects:[w("blizzard","duration","add",2)]},upgrades:[{name:"移動風暴",desc:"風暴跟著你移動。",effects:[w("blizzard","follow","set",1)]},{name:"深寒",desc:"寒冷效果加倍。",effects:[w("blizzard","chill","mul",2)]}]},{id:"firestorm",name:"火焰風暴",category:"ultimate",tags:["ultimate","area","fire"],element:"fire",icon:"flame",behavior:"zone",anim:"cast",targeting:"self",range:0,params:{cooldown:60,castTime:.5,radius:5.5,duration:8,tick:.5,coef:.55,burn:.3,burnDur:2,follow:1},desc:"讓火焰纏繞自身 {duration} 秒:{radius} 步內的一切每秒兩次受到 {coef} 武器傷害並燃燒。",enhance:{desc:"冷卻時間縮短 15 秒。",effects:[w("firestorm","cooldown","add",-15)]},upgrades:[{name:"廣域烈焰",desc:"火焰範圍延伸 30%。",effects:[w("firestorm","radius","mul",1.3)]},{name:"煉獄",desc:"火焰傷害提高 40% (×)。",effects:[w("firestorm","more","add",.4)]}]},{id:"deepfreeze",name:"深凍",category:"ultimate",tags:["ultimate","area","frost"],element:"frost",icon:"snow",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:55,castTime:.55,radius:7,coef:3.2,freeze:2.5,heavy:1},desc:"讓周圍的世界靜止:{radius} 步內的一切受到 {coef} 武器傷害並凍結 {freeze} 秒。",enhance:{desc:"冷卻時間縮短 12 秒。",effects:[w("deepfreeze","cooldown","add",-12)]},upgrades:[{name:"冰川之殼",desc:"同時給予你相當於 40% 生命的護盾,持續 6 秒。",effects:[ce("deepfreeze",Kl(.4,6))]},{name:"碎點",desc:"被困住的一切易傷 6 秒。",effects:[w("deepfreeze","vuln","set",6)]}]}],passives:[{id:"kindling",name:"引火",cluster:"basic",max:3,effects:[T("dmgFire",.08)],desc:"每級 +8% 火焰傷害。",icon:"flame"},{id:"rimecraft",name:"霜工",cluster:"basic",max:3,effects:[T("dmgFrost",.08)],desc:"每級 +8% 冰霜傷害。",icon:"snow"},{id:"stormcraft",name:"雷工",cluster:"core",max:3,effects:[T("dmgStorm",.08)],desc:"每級 +8% 雷電傷害。",icon:"spark"},{id:"deepwell",name:"深井",cluster:"core",max:3,effects:[T("resourceMax",10)],desc:"每級 +10 最大專注。",icon:"orb"},{id:"warding",name:"結界",cluster:"defensive",max:3,effects:[T("resistAll",.04)],desc:"每級 +4% 全元素抗性。",icon:"shield"},{id:"innerfire",name:"內火",cluster:"defensive",max:3,effects:[T("barrierGen",.15)],desc:"你製造的護盾每級強化 15%。",icon:"armor"},{id:"quickening",name:"加速",cluster:"mobility",max:3,effects:[T("cdr",.04)],desc:"每級冷卻縮短 4%。",icon:"hourglass"},{id:"glassmind",name:"玻璃心智",cluster:"mastery",max:3,effects:[T("critDamage",.12)],desc:"每級 +12% 暴擊傷害。",icon:"burst"},{id:"conduit",name:"導管",cluster:"mastery",max:3,effects:[T("resourceRegen",.1)],desc:"每級專注回復快 10%。",icon:"orb"},{id:"elementalist",name:"元素使",cluster:"ultimate",max:3,effects:[T("damage",.05)],desc:"每級 +5% 傷害。",icon:"star"}],keys:[{id:"conflagration",name:"大火",effects:[T("dmgVsBurning",.2,!0)],desc:"燃燒的敵人受到你的傷害提高 20% (×)。",icon:"flame"},{id:"overflow",name:"滿溢",effects:[fd("core",.25,{do:"refund"},Ae("overflow",8))],desc:"核心技能有 25% 機率不消耗資源,並使你的下一個核心技能傷害提高 30% (×)。",icon:"orb"},{id:"shatter",name:"永凍土",effects:[T("dmgVsCC",.25,!0)],desc:"凍結與暈眩的敵人受到你的傷害提高 25% (×)。",icon:"snow"}]},Zl={id:"strider",name:"行者",tagline:"看守道路的人",about:"弓、刀與敏捷的雙腿。行者可遠射也可近身砍,消耗快速回復的氣息,並從每一次瞄準自己的攻擊中翻滾脫身。",primary:"grace",resource:{name:"氣息",max:100,regen:12,startFull:!0,color:"#3d7332"},weapons:["bow","dagger"],offhands:["quiver"],kit:3,pencils:[[94/255,140/255,78/255],[214/255,70/255,52/255],[74/255,77/255,94/255]],start:["quickshot","arrowfan"],gear:["shortbow","jerkin"],skills:[{id:"quickshot",name:"快射",category:"basic",tags:["basic","ranged","projectile","physical"],element:"physical",icon:"arrow",behavior:"projectile",anim:"shoot",targeting:"direction",range:15,params:{coef:.95,generate:10,castTime:.62,speed:28,radius:.35,life:.75,count:1,spread:.07,pierce:0},desc:"射出一支箭,造成 {coef} 武器傷害。產生 {generate} 氣息。",enhance:{desc:"箭多穿透一個敵人。",effects:[w("quickshot","pierce","add",1)]},upgrades:[{name:"雙搭箭",desc:"一次射出兩支箭。",effects:[w("quickshot","count","set",2)]},{name:"銳尖",desc:"快射的暴擊機率 +25%。",effects:[w("quickshot","crit","add",.25)]}]},{id:"twincut",name:"雙斬",category:"basic",tags:["basic","melee","physical"],element:"physical",icon:"daggers",behavior:"melee",anim:"swing",targeting:"enemy",range:1.7,params:{coef:.52,generate:12,castTime:.4,reach:1.9,arc:.3,targets:1,hits:2},desc:"兩記快斬,各造成 {coef} 武器傷害。產生 {generate} 氣息。",enhance:{desc:"多產生 6 氣息。",effects:[w("twincut","generate","add",6)]},upgrades:[{name:"淬毒刃",desc:"每次斬擊使目標中毒,4 秒內造成該擊 50% 的傷害。",effects:[w("twincut","poison","set",.5),w("twincut","poisonDur","set",4)]},{name:"突進",desc:"雙斬會先突進到最遠 5 步外的敵人身邊。",effects:[w("twincut","lunge","set",5)]}]},{id:"arrowfan",name:"扇形箭",category:"core",tags:["core","ranged","projectile","physical"],element:"physical",icon:"fan",behavior:"projectile",anim:"shoot",targeting:"direction",range:13,params:{coef:.62,cost:26,castTime:.7,speed:24,radius:.35,life:.62,count:5,spread:.16,pierce:0},desc:"{count} 支箭呈扇形射出,各造成 {coef} 武器傷害。",enhance:{desc:"多兩支箭。",effects:[w("arrowfan","count","add",2)]},upgrades:[{name:"穿刺扇",desc:"箭能穿透兩個敵人。",effects:[w("arrowfan","pierce","set",2)]},{name:"倒刺扇",desc:"箭使敵人減速 30%,持續 2 秒。",effects:[w("arrowfan","slow","set",.3),w("arrowfan","slowDur","set",2)]}]},{id:"piercingshot",name:"穿透射擊",category:"core",tags:["core","ranged","projectile","physical"],element:"physical",icon:"lance",behavior:"projectile",anim:"shoot",targeting:"direction",range:18,params:{coef:1.8,cost:26,castTime:.76,speed:32,radius:.5,life:.8,count:1,spread:.1,pierce:99},desc:"一支沉重的箭貫穿直線上所有敵人,造成 {coef} 武器傷害。",enhance:{desc:"對易傷敵人傷害提高 30% (×)。",effects:[w("piercingshot","moreVsVulnerable","set",.3)]},upgrades:[{name:"暴露射擊",desc:"使敵人易傷 3 秒。",effects:[w("piercingshot","vuln","set",3)]},{name:"迴響射擊",desc:"片刻後再射出第二支箭,造成 60% 傷害。",effects:[w("piercingshot","echo","set",.6)]}]},{id:"flurry",name:"亂舞",category:"core",tags:["core","melee","physical"],element:"physical",icon:"daggers",behavior:"melee",anim:"swing",targeting:"enemy",range:2,params:{coef:.38,cost:24,castTime:.6,reach:2.3,arc:.1,targets:4,hits:4},desc:"一場斬擊風暴:對你面前最多 {targets} 個敵人打出 {hits} 擊,各造成 {coef} 武器傷害。",enhance:{desc:"多一擊。",effects:[w("flurry","hits","add",1)]},upgrades:[{name:"劇毒亂舞",desc:"每次斬擊使目標中毒,4 秒內造成該擊 25% 的傷害。",effects:[w("flurry","poison","set",.25),w("flurry","poisonDur","set",4)]},{name:"流血亂舞",desc:"每次斬擊使敵人流血,4 秒內造成該擊 40% 的傷害。",effects:[w("flurry","bleed","set",.4),w("flurry","bleedDur","set",4)]}]},{id:"smokepouch",name:"煙霧袋",category:"defensive",tags:["defensive","area","shadow"],element:"shadow",icon:"smoke",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:14,castTime:.3,radius:3.2,coef:0,stun:1.5,invuln:.8,hasteSelf:.25,hasteDur:3},desc:"炸開一袋煙霧:{radius} 步內的敵人暈眩 {stun} 秒,你則悄然脫身,無法被觸及且動作迅速。",enhance:{desc:"冷卻時間縮短 3 秒。",effects:[w("smokepouch","cooldown","add",-3)]},upgrades:[{name:"嗆人濃煙",desc:"被困住的敵人易傷 3 秒。",effects:[w("smokepouch","vuln","set",3)]},{name:"回春草藥",desc:"煙霧回復 12% 生命。",effects:[ce("smokepouch",Gs(.12))]}]},{id:"snaretrap",name:"陷阱",category:"defensive",tags:["defensive","trap","area","physical"],element:"physical",icon:"trap",behavior:"trap",anim:"cast",targeting:"ground",range:9,params:{cooldown:10,castTime:.35,radius:2.4,arm:.6,duration:15,coef:1.2,stun:2},desc:"佈下陷阱。第一個踏近的敵人會觸發它:{radius} 步內的一切受到 {coef} 武器傷害並被困住 {stun} 秒。",enhance:{desc:"陷阱捕捉範圍擴大四分之一。",effects:[w("snaretrap","radius","mul",1.25)]},upgrades:[{name:"毒刺",desc:"5 秒內造成 80% 傷害的毒素。",effects:[w("snaretrap","poison","set",.8),w("snaretrap","poisonDur","set",5)]},{name:"快速裝置",desc:"冷卻時間縮短 4 秒。",effects:[w("snaretrap","cooldown","add",-4)]}]},{id:"tumble",name:"翻滾",category:"mobility",tags:["mobility","movement"],element:"physical",icon:"step",behavior:"dash",anim:"lunge",targeting:"direction",range:5.5,params:{cooldown:5,distance:5.5,speed:28,width:1,coef:0,invuln:.3},desc:"翻滾 {distance} 步,期間無法被觸及。",enhance:{desc:"冷卻時間縮短 1 秒。",effects:[w("tumble","cooldown","add",-1)]},upgrades:[{name:"蓄勢翻滾",desc:"翻滾後你的下一個基礎技能必定暴擊。",effects:[ce("tumble",Ae("poised",4))]},{name:"鐵蒺藜",desc:"在你起點撒下鐵蒺藜,使敵人減速 40%,持續 3 秒。",effects:[w("tumble","zoneDur","set",3),w("tumble","zoneSlow","set",.4),w("tumble","radius","set",2.2)]}]},{id:"rainofarrows",name:"箭雨",category:"mastery",tags:["mastery","ranged","area","physical"],element:"physical",icon:"rain",behavior:"zone",anim:"cast",targeting:"ground",range:13,params:{cost:40,castTime:.4,radius:3.4,duration:3,tick:.25,coef:.32},desc:"箭矢在 {radius} 步範圍內傾瀉 {duration} 秒:每秒四次,每次造成 {coef} 武器傷害。",enhance:{desc:"持續時間延長 1 秒。",effects:[w("rainofarrows","duration","add",1)]},upgrades:[{name:"廣域箭雨",desc:"覆蓋範圍多 30%。",effects:[w("rainofarrows","radius","mul",1.3)]},{name:"火箭",desc:"箭使敵人燃燒。",effects:[w("rainofarrows","burn","set",.3),w("rainofarrows","burnDur","set",2)]}]},{id:"huntersmark",name:"獵人印記",category:"mastery",tags:["mastery","shadow"],element:"shadow",icon:"eye",behavior:"mark",anim:"cast",targeting:"enemy",range:14,status:"marked",params:{cooldown:14,castTime:.3,duration:8,potency:.3,radius:0},desc:"標記一個敵人 {duration} 秒:它受到你的傷害提高 {potency} (×)。",enhance:{desc:"印記持續時間延長 4 秒。",effects:[w("huntersmark","duration","add",4)]},upgrades:[{name:"群獵",desc:"標記目標 4 步內的所有敵人。",effects:[w("huntersmark","radius","set",4)]},{name:"開放傷口",desc:"被標記的敵人再多受到 15% 傷害。",effects:[w("huntersmark","potency","add",.15)]}]},{id:"hundredarrows",name:"百箭齊發",category:"ultimate",tags:["ultimate","ranged","projectile","physical"],element:"physical",icon:"rain",behavior:"zone",anim:"cast",targeting:"self",range:0,params:{cooldown:50,castTime:.4,radius:10,duration:3,tick:.12,coef:.5,follow:1,volley:1},desc:"{duration} 秒內,對 {radius} 步內每個敵人以拉弓的最快速度射箭,各造成 {coef} 武器傷害。",enhance:{desc:"持續時間延長 1 秒。",effects:[w("hundredarrows","duration","add",1)]},upgrades:[{name:"冰雹",desc:"箭矢的傷害提高 30%。",effects:[w("hundredarrows","coef","mul",1.3)]},{name:"再度就緒",desc:"冷卻時間縮短 12 秒。",effects:[w("hundredarrows","cooldown","add",-12)]}]},{id:"hawkseye",name:"鷹眼",category:"ultimate",tags:["ultimate","buff"],element:"physical",icon:"eye",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"hawkeye",params:{cooldown:45,castTime:.3,duration:8,potency:.35},desc:"看穿每張獸皮的每一處縫隙:{duration} 秒內暴擊機率 +{potency}。",enhance:{desc:"持續時間延長 3 秒。",effects:[w("hawkseye","duration","add",3)]},upgrades:[{name:"掠食者",desc:"你接下來的 3 次攻擊傷害同時提高 60% (×)。",effects:[ce("hawkseye",Ae("ambush",8,0,3))]},{name:"穩定呼吸",desc:"同時回復 50 氣息。",effects:[ce("hawkseye",Qs(50))]}]}],passives:[{id:"fleetfoot",name:"快腳",cluster:"basic",max:3,effects:[T("moveSpeed",.04)],desc:"每級 +4% 移動速度。",icon:"boot"},{id:"keeneye",name:"銳眼",cluster:"basic",max:3,effects:[T("critChance",.03)],desc:"每級 +3% 暴擊機率。",icon:"eye"},{id:"sharpened",name:"磨利",cluster:"core",max:3,effects:[T("critDamage",.12)],desc:"每級 +12% 暴擊傷害。",icon:"burst"},{id:"toxicology",name:"毒理學",cluster:"core",max:3,effects:[T("dmgPoison",.1),T("dmgDot",.05)],desc:"每級 +10% 毒素傷害與 +5% 持續傷害。",icon:"drop"},{id:"lightfeet",name:"步履輕盈",cluster:"defensive",max:3,effects:[T("dodge",.03)],desc:"每級 +3% 閃避機率。",icon:"step"},{id:"secondwind",name:"喘息",cluster:"defensive",max:3,effects:[T("resourceOnKill",5)],desc:"每次擊殺每級返還 5 氣息。",icon:"orb"},{id:"closequarters",name:"近身戰",cluster:"mobility",max:3,effects:[T("dmgVsClose",.08)],desc:"每級 +8% 對近距離敵人傷害。",icon:"fist"},{id:"steadyaim",name:"穩穩瞄準",cluster:"mastery",max:3,effects:[T("dmgVsDistant",.08)],desc:"每級 +8% 對遠距離敵人傷害。",icon:"arrow"},{id:"exploit",name:"利用弱點",cluster:"mastery",max:3,effects:[T("dmgVsVulnerable",.1)],desc:"每級 +10% 對易傷敵人傷害。",icon:"skull"},{id:"roadwise",name:"識途",cluster:"ultimate",max:3,effects:[T("damage",.05)],desc:"每級 +5% 傷害。",icon:"star"}],keys:[{id:"precision",name:"精準",effects:[T("dmgVsVulnerable",.2,!0),T("critChance",.05)],desc:"你對易傷敵人造成的傷害提高 20% (×),暴擊機率 +5%。",icon:"eye"},{id:"ambusher",name:"伏擊者",effects:[ce("tumble",Ae("ambush",6,0,3)),ce("smokepouch",Ae("ambush",6,0,3))],desc:"翻滾或煙霧袋之後,你接下來的 3 次攻擊傷害提高 60% (×)。",icon:"smoke"},{id:"venomous",name:"劇毒",effects:[{kind:"onHit",status:"poison",duration:4,potency:.15},kd()],desc:"每次命中使目標中毒,4 秒內造成該擊 15% 的傷害,擊殺給予 3 氣息。",icon:"drop"}]};function kd(){return{kind:"trigger",on:"kill",actions:[Qs(3)]}}const Ql={id:"cyborg",name:"賽博格",tagline:"被餵過所有資料的人",about:"從地圖邊緣之外的某處抵達,99 級,全技能滿級。雷射、軌道打擊與口袋奇點,全都由補充速度超過任何人花費速度的運算力驅動。",primary:"mind",resource:{name:"運算力",max:400,regen:80,startFull:!0,color:"#2fa8c8"},weapons:["cannon"],offhands:[],kit:4,pencils:[[70/255,150/255,150/255],[74/255,77/255,94/255],[54/255,52/255,60/255]],start:["pulselaser","attentionbeam"],gear:["armcannon","plating"],archetype:"cyborg",heroName:"Thariq",startLevel:99,bar:["pulselaser","attentionbeam","gradientdescent","firewall","phaseshift","scalinglaw"],skills:[{id:"pulselaser",name:"脈衝雷射",category:"basic",tags:["basic","ranged","projectile","storm"],element:"storm",icon:"spark",behavior:"projectile",anim:"shoot",targeting:"direction",range:18,params:{coef:2.2,generate:30,castTime:.32,hitAt:.34,speed:62,radius:.5,life:.36,count:3,spread:.06,pierce:99,laser:1},desc:"發射 {count} 道穿透一切的脈衝雷射,各造成 {coef} 武器傷害。產生 {generate} 運算力。",enhance:{desc:"多兩道雷射。",effects:[w("pulselaser","count","add",2)]},upgrades:[{name:"過充電池",desc:"雷射命中時在周圍爆開,造成 120% 武器傷害。",effects:[w("pulselaser","explode","set",2.2),w("pulselaser","explodeCoef","set",1.2)]},{name:"分支邏輯",desc:"雷射電弧跳向另外 3 個敵人。",effects:[w("pulselaser","chain","set",3)]}]},{id:"rocketfist",name:"火箭拳",category:"basic",tags:["basic","melee","area","physical"],element:"physical",icon:"fist",behavior:"melee",anim:"swing",targeting:"enemy",range:3,params:{coef:3.5,generate:40,castTime:.36,reach:3.4,arc:-1,targets:12,hits:2,heavy:1,shock:1},desc:"火箭驅動的一拳砸裂地面:對 {reach} 步內每個敵人打出 {hits} 擊,各造成 {coef} 武器傷害。產生 {generate} 運算力。",enhance:{desc:"暈眩 1 秒。",effects:[w("rocketfist","stun","set",1)]},upgrades:[{name:"活塞連擊",desc:"多一擊。",effects:[w("rocketfist","hits","add",1)]},{name:"動能虹吸",desc:"每擊回復 2% 生命。",effects:[Ul("rocketfist",Gs(.02))]}]},{id:"attentionbeam",name:"注意力光束",category:"core",tags:["core","ranged","area","storm"],element:"storm",icon:"lance",behavior:"beam",anim:"shoot",targeting:"direction",range:22,params:{coef:9,cost:40,castTime:.55,hitAt:.34,length:22,width:1.1,ticks:4,gap:.08},desc:"專注於一條線:長 {length} 步的光束對其中一切命中 {ticks} 次,各造成 {coef} 武器傷害。",enhance:{desc:"光束寬度加倍。",effects:[w("attentionbeam","width","mul",2)]},upgrades:[{name:"多頭注意力",desc:"在第一道光束旁再扇形展開兩道光束。",effects:[w("attentionbeam","heads","set",3)]},{name:"自注意力",desc:"使敵人易傷 6 秒。",effects:[w("attentionbeam","vuln","set",6)]}]},{id:"gradientdescent",name:"梯度下降",category:"core",tags:["core","ranged","area","storm"],element:"storm",icon:"rain",behavior:"blast",anim:"cast",targeting:"ground",range:16,params:{coef:7,cost:45,castTime:.42,radius:2.6,delay:.35,count:9,scatter:5.5,stagger:.06,orbital:1},desc:"雷射從軌道降下:在目標周圍打擊 {count} 次,每次命中 {radius} 步內的一切,造成 {coef} 武器傷害。",enhance:{desc:"多四次打擊。",effects:[w("gradientdescent","count","add",4)]},upgrades:[{name:"學習率",desc:"打擊落下的速度加倍。",effects:[w("gradientdescent","delay","mul",.5),w("gradientdescent","stagger","mul",.5)]},{name:"局部最小值",desc:"每次打擊留下燃燒 3 秒的隕坑。",effects:[w("gradientdescent","zoneDur","set",3),w("gradientdescent","zoneFire","set",1)]}]},{id:"tokenstorm",name:"Token 風暴",category:"core",tags:["core","ranged","storm"],element:"storm",icon:"chain",behavior:"chain",anim:"cast",targeting:"enemy",range:16,params:{coef:6,cost:35,castTime:.38,jumps:16,jumpRange:9,falloff:1,arcs:1},desc:"純由 token 組成的閃電在最多 {jumps} 個敵人間跳躍,每次擊中造成 {coef} 武器傷害且威力不衰減。",enhance:{desc:"多跳八次。",effects:[w("tokenstorm","jumps","add",8)]},upgrades:[{name:"串流輸出",desc:"使每個被擊中的敵人暈眩 1 秒。",effects:[w("tokenstorm","stun","set",1)]},{name:"長上下文",desc:"跳躍距離加倍。",effects:[w("tokenstorm","jumpRange","mul",2)]}]},{id:"firewall",name:"防火牆",category:"defensive",tags:["defensive","area","physical"],element:"physical",icon:"shield",behavior:"barrier",anim:"cast",targeting:"self",range:0,params:{cooldown:6,castTime:.25,pct:1,duration:8,coef:3,radius:4.5,hex:1},desc:"豎起六邊形防火牆:獲得等同全部生命的護盾,持續 {duration} 秒,並釋放脈衝,對 {radius} 步內一切造成 {coef} 武器傷害。",enhance:{desc:"冷卻時間縮短 2 秒。",effects:[w("firewall","cooldown","add",-2)]},upgrades:[{name:"零信任",desc:"同時使你勢不可擋 8 秒。",effects:[ce("firewall",Ae("unstoppable",8))]},{name:"自動修復",desc:"同時回復 30% 生命。",effects:[ce("firewall",Gs(.3))]}]},{id:"hallucination",name:"幻覺",category:"defensive",tags:["defensive","area","shadow"],element:"shadow",icon:"eye",behavior:"nova",anim:"cast",targeting:"self",range:0,params:{cooldown:8,castTime:.3,radius:9,coef:2.5,stun:3,vuln:6,glitch:1},desc:"用自信滿滿的胡說八道灌滿 {radius} 步內每個心智:敵人受到 {coef} 武器傷害,暈眩 {stun} 秒,易傷 {vuln}。",enhance:{desc:"範圍再延伸 4 步。",effects:[w("hallucination","radius","add",4)]},upgrades:[{name:"虛構",desc:"第二波以全力跟上。",effects:[w("hallucination","echo","set",1)]},{name:"提示詞注入",desc:"回復 100 運算力。",effects:[ce("hallucination",Qs(100))]}]},{id:"phaseshift",name:"相位轉移",category:"mobility",tags:["mobility","movement","area","storm"],element:"storm",icon:"leap",behavior:"leap",anim:"lunge",targeting:"ground",range:14,params:{cooldown:2.5,distance:14,air:.24,radius:4.5,coef:6,pillar:1},desc:"穿越空間到最遠 {distance} 步外,以閃電打擊之姿落地,對 {radius} 步內一切造成 {coef} 武器傷害。",enhance:{desc:"冷卻時間縮短 1 秒。",effects:[w("phaseshift","cooldown","add",-1)]},upgrades:[{name:"曲速核心",desc:"給予加速:加快 50%,持續 4 秒。",effects:[ce("phaseshift",Ae("haste",4,.5))]},{name:"量子隧穿",desc:"落地傷害提高 50%。",effects:[w("phaseshift","coef","mul",1.5)]}]},{id:"droneswarm",name:"無人機群",category:"mastery",tags:["mastery","ranged","projectile","storm"],element:"storm",icon:"orb",behavior:"zone",anim:"cast",targeting:"self",range:0,params:{cooldown:12,castTime:.3,radius:14,duration:8,tick:.07,coef:1.8,follow:1,volley:1,laser:1,drones:4,speed:55,life:.45,pierce:2},desc:"部署 {drones} 台戰鬥無人機,持續 {duration} 秒。它們以雷射攻擊 {radius} 步內每個敵人,各造成 {coef} 武器傷害。",enhance:{desc:"無人機多停留 4 秒。",effects:[w("droneswarm","duration","add",4)]},upgrades:[{name:"群體智慧",desc:"無人機開火頻率加倍。",effects:[w("droneswarm","tick","mul",.5)]},{name:"爆裂酬載",desc:"無人機雷射在周圍爆開,造成 80% 武器傷害。",effects:[w("droneswarm","explode","set",1.8),w("droneswarm","explodeCoef","set",.8)]}]},{id:"overclock",name:"超頻",category:"mastery",tags:["mastery","buff","storm"],element:"storm",icon:"charge",behavior:"buff",anim:"cast",targeting:"self",range:0,status:"hawkeye",params:{cooldown:15,castTime:.25,duration:10,potency:.5,sigil:1},desc:"把每顆核心推過極限:{duration} 秒內暴擊機率 +{potency}。",enhance:{desc:"同時給予加速:加快 40%,持續 10 秒。",effects:[ce("overclock",Ae("haste",10,.4))]},upgrades:[{name:"液冷",desc:"重置你所有技能的冷卻。",effects:[ce("overclock",{do:"cooldowns",seconds:99})]},{name:"渦輪增壓",desc:"你接下來的 3 次攻擊傷害提高 60% (×)。",effects:[ce("overclock",Ae("ambush",10,0,3))]}]},{id:"singularity",name:"奇點",category:"mastery",tags:["mastery","area","shadow"],element:"shadow",icon:"spiral",behavior:"zone",anim:"cast",targeting:"ground",range:14,params:{cooldown:10,castTime:.4,radius:7,duration:3.5,tick:.15,coef:1.6,pull:7,implode:1,implodeCoef:30},desc:"開啟口袋奇點 {duration} 秒。它拉入 {radius} 步內每個敵人並研磨它們,造成 {coef} 武器傷害,然後坍縮,造成 {implodeCoef} 武器傷害。",enhance:{desc:"吸引範圍再遠 3 步。",effects:[w("singularity","radius","add",3)]},upgrades:[{name:"事件視界",desc:"範圍內的敵人被牢牢困住。",effects:[w("singularity","stun","set",.3)]},{name:"霍金輻射",desc:"坍縮威力加倍。",effects:[w("singularity","implodeCoef","mul",2)]}]},{id:"scalinglaw",name:"縮放定律",category:"ultimate",tags:["ultimate","ranged","area","storm"],element:"storm",icon:"meteor",behavior:"blast",anim:"cast",targeting:"ground",range:18,params:{cooldown:12,castTime:.5,radius:11,delay:1.1,count:1,coef:80,heavy:1,orbital:2},desc:"更多運算力,更大打擊。降下一道寬 {radius} 步的軌道雷射,對其下一切造成 {coef} 武器傷害。",enhance:{desc:"冷卻時間縮短 4 秒。",effects:[w("scalinglaw","cooldown","add",-4)]},upgrades:[{name:"湧現能力",desc:"第二擊以一半威力跟上。",effects:[w("scalinglaw","echo","set",.5)]},{name:"苦澀的教訓",desc:"打擊威力提高 50%。",effects:[w("scalinglaw","coef","mul",1.5)]}]}],passives:[{id:"titanium",name:"鈦合金骨架",cluster:"basic",max:3,effects:[T("armorPct",.2)],desc:"每級 +20% 護甲。",icon:"armor"},{id:"uplink",name:"神經連結",cluster:"basic",max:3,effects:[T("critChance",.05)],desc:"每級 +5% 暴擊機率。",icon:"eye"},{id:"overvolt",name:"過電壓",cluster:"core",max:3,effects:[T("critDamage",.3)],desc:"每級 +30% 暴擊傷害。",icon:"burst"},{id:"pretrained",name:"預訓練權重",cluster:"core",max:3,effects:[T("damage",.15)],desc:"每級 +15% 傷害。",icon:"star"},{id:"selfrepair",name:"自我修復",cluster:"defensive",max:3,effects:[T("lifePct",.15)],desc:"每級 +15% 最大生命。",icon:"heart"},{id:"heatsinks",name:"散熱片",cluster:"defensive",max:3,effects:[T("cdr",.08)],desc:"每級冷卻恢復快 8%。",icon:"hourglass"},{id:"servos",name:"伺服腿",cluster:"mobility",max:3,effects:[T("moveSpeed",.08)],desc:"每級 +8% 移動速度。",icon:"boot"},{id:"fusion",name:"融合核心",cluster:"mastery",max:3,effects:[T("resourceMax",50)],desc:"每級 +50 最大運算力。",icon:"orb"},{id:"zeroday",name:"零日漏洞",cluster:"mastery",max:3,effects:[T("dmgVsVulnerable",.2)],desc:"每級 +20% 對易傷敵人傷害。",icon:"skull"},{id:"alignment",name:"對齊",cluster:"ultimate",max:3,effects:[T("dmgUltimate",.25)],desc:"每級 +25% 終極技能傷害。",icon:"spark"}],keys:[{id:"emergent",name:"湧現行為",effects:[T("damage",.5,!0)],desc:"你造成的傷害提高 50% (×)。",icon:"star"},{id:"experts",name:"專家混合",effects:[T("critChance",.15),T("critDamage",1)],desc:"+15% 暴擊機率與 +100% 暴擊傷害。",icon:"burst"},{id:"context",name:"無限上下文",effects:[T("cdr",.3),T("resourceMax",200)],desc:"冷卻恢復快 30%,且 +200 最大運算力。",icon:"hourglass"}]},je={warden:Wl,emberwright:Vl,strider:Zl,cyborg:Ql},Jl=[Wl,Vl,Zl,Ql],Nn=new Map;for(const s of Jl)for(const e of s.skills){if(Nn.has(e.id))throw new Error(`Skill id "${e.id}" is used twice`);Nn.set(e.id,e)}const rs=s=>Nn.get(s),_d=["might","grace","vigor","mind","allAttrs","life","lifePct","lifeRegen","lifeOnHit","lifeOnKill","healing","potionHeal","potionCharges","armor","armorPct","resistAll","resistFire","resistFrost","resistStorm","resistPoison","resistShadow","dodge","block","damageTaken","thorns","barrierGen","ccDuration","damage","dmgPhysical","dmgFire","dmgFrost","dmgStorm","dmgPoison","dmgShadow","dmgBasic","dmgCore","dmgDefensive","dmgMobility","dmgMastery","dmgUltimate","dmgMelee","dmgRanged","dmgArea","dmgDot","dmgVsElite","dmgVsVulnerable","dmgVsCC","dmgVsBurning","dmgVsChilled","dmgVsPoisoned","dmgVsBleeding","dmgVsClose","dmgVsDistant","dmgVsInjured","dmgWhileHealthy","dmgVsMarked","critChance","critDamage","attackSpeed","moveSpeed","cdr","resourceMax","resourceRegen","resourceGen","costReduction","resourceOnKill","goldFind","magicFind","xpPct","statusDuration"];class Md{add={};more={};constructor(){for(const e of _d)this.add[e]=0,this.more[e]=1}apply(e,t=1){e.more?this.more[e.stat]*=1+e.value*t:this.add[e.stat]+=e.value*t}}const yo={might:{name:"力量",hint:"護甲。守護者靠它造成更高傷害。"},grace:{name:"敏捷",hint:"閃避與暴擊。行者靠它造成更高傷害。"},vigor:{name:"體魄",hint:"生命與其回復,對所有人都有用。"},mind:{name:"心智",hint:"元素抗性。焰匠靠它造成更高傷害。"}};function zd(s,e){const t={};for(const a of gi)t[a]=7+(a===s?3:0)+(e-1)*(a===s?2:1);return t}const ns=99,To=s=>Math.round(36*Math.pow(s,1.55)),Pd=(s,e)=>Math.max(.1,Math.min(1.2,1-(s-e-2)*.2)),Js=s=>1+Math.floor(Math.max(0,s-60)/95),ir={fire:"resistFire",frost:"resistFrost",storm:"resistStorm",poison:"resistPoison",shadow:"resistShadow"},ec=.7;function Cd(s,e,t,a){const o=s.add,n=s.more,i=zd(e.primary,t),r={};for(const h of gi)r[h]=Math.round((i[h]+o[h]+o.allAttrs)*n[h]);const l={physical:0};for(const h of Object.keys(ir))l[h]=Math.min(ec,o.resistAll+o[ir[h]]+r.mind*.0015);const c=a??{min:2,max:4,speed:1.2};return{attrs:r,maxLife:Math.round((60+t*10+r.vigor*9+o.life)*(1+o.lifePct)*n.life*n.lifePct),lifeRegen:(.5+r.vigor*.08+o.lifeRegen)*n.lifeRegen,armor:(o.armor+r.might*.5+t)*(1+o.armorPct)*n.armor,resist:l,dodge:Math.min(.3,r.grace*.002+o.dodge),block:Math.min(.5,o.block),taken:Math.max(.2,n.damageTaken*(1+o.damageTaken)),thorns:o.thorns,weapon:{min:c.min,max:c.max,speed:c.speed},critChance:Math.min(.75,.05+r.grace*8e-4+o.critChance),critMult:1.5+o.critDamage,attackSpeed:Math.min(2.5,(1+o.attackSpeed)*n.attackSpeed),moveSpeed:Math.max(.35,Math.min(1.75,(1+o.moveSpeed)*n.moveSpeed)),cdr:Math.min(.5,o.cdr),costMul:Math.max(.4,1-o.costReduction),genMul:(1+o.resourceGen)*n.resourceGen,maxResource:Math.round(e.resource.max+o.resourceMax),resourceRegen:e.resource.regen*(1+o.resourceRegen),mainMult:1+r[e.primary]*.01,potionHeal:.45*(1+o.potionHeal),potionCharges:4+Math.round(o.potionCharges),goldFind:1+o.goldFind,magicFind:1+o.magicFind,xpMul:1+o.xpPct,lifeOnHit:o.lifeOnHit,lifeOnKill:o.lifeOnKill,resourceOnKill:o.resourceOnKill,statusDuration:1+o.statusDuration,ccTaken:Math.max(.2,1+o.ccDuration),healing:(1+o.healing)*n.healing,barrierGen:1+o.barrierGen}}const Sd={physical:"dmgPhysical",fire:"dmgFire",frost:"dmgFrost",storm:"dmgStorm",poison:"dmgPoison",shadow:"dmgShadow"},Td={basic:"dmgBasic",core:"dmgCore",defensive:"dmgDefensive",mobility:"dmgMobility",mastery:"dmgMastery",ultimate:"dmgUltimate",melee:"dmgMelee",ranged:"dmgRanged",area:"dmgArea"};function Ed(s,e,t){const a=["damage",Sd[s]];for(const o of e){const n=Td[o];n&&!a.includes(n)&&a.push(n)}return t.dot&&a.push("dmgDot"),t.vsElite&&a.push("dmgVsElite"),t.vulnerable&&a.push("dmgVsVulnerable"),t.cc&&a.push("dmgVsCC"),t.burning&&a.push("dmgVsBurning"),t.chilled&&a.push("dmgVsChilled"),t.poisoned&&a.push("dmgVsPoisoned"),t.bleeding&&a.push("dmgVsBleeding"),t.marked&&a.push("dmgVsMarked"),t.close&&a.push("dmgVsClose"),t.distant&&a.push("dmgVsDistant"),t.injured&&a.push("dmgVsInjured"),t.healthy&&a.push("dmgWhileHealthy"),a}function Ad(s,e){let t=0,a=1;for(const o of e)t+=s.add[o],a*=s.more[o];return{inc:t,more:a}}const qd={common:0,magic:5,rare:10,legendary:20,unique:25},ea=s=>s.ilvl*10+qd[s.rarity],tc=s=>Math.max(1,Math.min(ns,s.ilvl-2)),sc=9,vi=(s,e)=>1+e*(s.plus??0),ac=(s,e)=>1+e*Math.max(0,s-1);function oc(s){if(!s)return null;const e=xe[s.base];if(!e?.dmg)return null;const t=ac(s.ilvl,.28)*vi(s,.08);return{min:Math.round(e.dmg[0]*t),max:Math.round(e.dmg[1]*t),speed:e.speed??1.2}}function nc(s){const e=xe[s.base];return e?.armor?Math.round(e.armor*ac(s.ilvl,.22)*vi(s,.08)):0}function rr(s,e,t){const[a,o]=s.range,n=a+(o-a)*e;return s.format==="int"?Math.round(n):n*(1+.004*Math.max(0,t-1))}function ic(s){if(s.unique){const e=Ma[s.unique];return e?{def:e.power,value:rr(e.power,s.aspect?.roll??.5,s.ilvl)}:null}if(s.aspect){const e=Yl[s.aspect.id];return e?{def:e,value:rr(e,s.aspect.roll,s.ilvl)}:null}return null}function rc(s){const e=new Map;for(const t of Object.values(s)){const a=t?.unique?Ma[t.unique]?.set:void 0;a&&e.set(a,(e.get(a)??0)+1)}return[...e].filter(([t])=>Dn[t]).map(([t,a])=>({def:Dn[t],count:a}))}function Ld(s){const e=[],t=xe[s.base];if(!t)return e;for(const n of t.implicit??[])e.push({kind:"stat",stat:n.stat,value:n.value});const a=nc(s);a&&e.push({kind:"stat",stat:"armor",value:a});for(const n of s.affixes){const i=ws[n.id];if(!i)continue;const r=_a(i,n.roll,s.ilvl)*vi(s,.02);i.stat==="ranks"?e.push({kind:"ranks",value:r,skill:n.skill,category:i.category}):e.push({kind:"stat",stat:i.stat,value:r})}for(const n of s.gems??[]){const i=n&&mi[n];i&&e.push({kind:"stat",stat:i.stat,value:i.value})}const o=ic(s);return o&&e.push(...o.def.effects(o.value)),e}const yi=s=>`${+(s*100).toFixed(s<.1?1:0)}%`;function Rd(s,e){return e==="pct"?yi(s):e==="int"||e==="whole"?String(Math.round(s)):e==="sec"?`${+s.toFixed(1)} 秒`:String(+s.toFixed(1))}function Fn(s,e,t){const a=s.whole||s.scale==="flat"||s.scale==="attr"?String(Math.round(e)):s.stat==="lifeRegen"?e.toFixed(1):yi(e);return s.text.replace("{v}",a).replace("{skill}",t?rs(t)?.name??t:"某個技能")}function $d(s){const e=xe[s.base],t=[];for(const a of e?.implicit??[]){const o=Bo.find(n=>n.stat===a.stat);t.push({text:o?Fn(o,a.value):`${a.stat} ${a.value}`,implicit:!0})}for(const a of s.affixes){const o=ws[a.id];if(!o)continue;const n=_a(o,a.roll,s.ilvl),i=_a(o,0,s.ilvl),r=_a(o,1,s.ilvl),l=c=>o.whole||o.scale==="flat"||o.scale==="attr"?String(Math.round(c)):yi(c);t.push({text:Fn(o,n,a.skill),range:i!==r?`${l(i)}–${l(r)}`:void 0,greater:a.roll>=.9})}return t}function Id(s){const e=ic(s);return e?e.def.desc.replace("{v}",Rd(e.value,e.def.format)):null}function On(s){const e=xe[s.base];return`${pd(s.ilvl)}${e?.name??s.base}`}function ft(s){const e=Dd(s);return s.plus?`+${s.plus} ${e}`:e}function Dd(s){if(s.name)return s.name;const e=xe[s.base];return s.rarity==="magic"&&s.affixes.length?`${ws[s.affixes[0].id]?.adj??""}${On(s)}`.trim():s.rarity==="legendary"&&s.aspect?`${Yl[s.aspect.id]?.name??""}${e?.name??""}`.trim():On(s)}function qa(s){return Math.round((4+s.ilvl*2.2)*Na[s.rarity].sell)}function Bn(s){const e=1+Math.floor(s.ilvl/15);switch(s.rarity){case"common":return[{id:"scrap",n:e}];case"magic":return[{id:"scrap",n:e+1}];case"rare":return[{id:"scrap",n:e+1},{id:"thread",n:e}];default:return[{id:"thread",n:e+1},{id:"inkstone",n:1}]}}function lc(s,e,t){const a=xe[e.base];if(!a)return{ok:!1,reason:"未知物品。"};if(a.kind==="weapon"&&!s.weapons.includes(a.type))return{ok:!1,reason:`${s.name}無法使用${a.name}。`};if(a.kind==="offhand"&&!s.offhands.includes(a.type))return{ok:!1,reason:`${s.name}無法使用${a.name}。`};const o=tc(e);return t<o?{ok:!1,reason:`需要等級 ${o}。`}:{ok:!0}}const cc=(s,e)=>(!e.special||s.gear.includes(e.id))&&(e.kind==="weapon"?s.weapons.includes(e.type):e.kind==="offhand"?s.offhands.includes(e.type):!0),lr=(s,e)=>s.some(t=>t==="any"||t===e.slot||t==="armor"&&e.kind==="armor"||t==="jewelry"&&e.kind==="jewelry"||t==="offhand"&&e.kind==="offhand");function dc(s,e){const t=e.magicFind*(e.rank==="boss"?3:e.rank==="elite"?1.8:e.rank==="chest"?2:1),a=[["common",e.rank==="normal"?50:18],["magic",34],["rare",13*t],["legendary",(e.ilvl>=5?2.2:.8)*t],["unique",e.ilvl>=5?.35*t:0]];return s.weighted(a)}function ta(s,e){const t=Math.max(1,Math.round(e.ilvl)),a=e.classId?je[e.classId]:null;let o=e.rarity??"magic";if(o==="unique"||e.unique){const f=pi.filter(m=>e.unique?m.id===e.unique:m.minIlvl<=t&&(!a||!m.classes||m.classes.includes(a.id))),u=f.length?s.pick(f):null;if(u)return{uid:s.uid("i"),base:u.base,rarity:"unique",ilvl:t,name:u.name,unique:u.id,classId:a?.id,affixes:u.affixes.map(m=>({id:m,roll:s.range(.25,1)})),aspect:{id:u.power.id,roll:s.next()},fresh:!0};o="legendary"}let n;if(e.base&&xe[e.base])n=xe[e.base];else{const f=fi.filter(g=>!g.special),u=a?f.filter(g=>cc(a,g)):f,m=a&&u.length&&s.chance(.75)?u:f;n=s.weighted(m.map(g=>[g,g.kind==="weapon"?.7:g.kind==="offhand"?.6:1]))}const i={uid:s.uid("i"),base:n.id,rarity:o,ilvl:t,affixes:[],classId:a?.id,fresh:!0},[r,l]=Na[o].affixes,c=o==="rare"&&t>=30?4:s.int(r,l),h=new Set,p=new Set;for(let f=0;f<c;f++){const u=Bo.filter(v=>!h.has(v.id)&&(!v.group||!p.has(v.group))&&lr(v.slots,n)&&(v.minIlvl??0)<=t&&(!v.classes||!a||v.classes.includes(a.id))&&(v.id!=="rank"||!!a));if(!u.length)break;const m=s.weighted(u.map(v=>[v,v.weight]));h.add(m.id),m.group&&p.add(m.group);const g={id:m.id,roll:s.next()};m.id==="rank"&&a&&(g.skill=s.pick(a.skills.filter(v=>v.category!=="ultimate")).id),i.affixes.push(g)}if(o==="legendary"){const f=In.filter(m=>lr(m.slots,n)&&(!m.classes||!a||m.classes.includes(a.id))&&(!m.classes||!!a)),u=f.length?s.pick(f):s.pick(In.filter(m=>!m.classes));i.aspect={id:u.id,roll:s.next()}}return o==="rare"&&(i.name=`${s.pick(gd)}${s.pick(vd[n.slot])}`),i}function Hd(s,e,t){return{uid:s.uid("i"),base:e,rarity:"common",ilvl:1,affixes:[],classId:t}}const cr=s=>wd.indexOf(s),Fa=[{id:"basic",name:"基礎",req:0},{id:"core",name:"核心",req:1},{id:"defensive",name:"防禦",req:4},{id:"mobility",name:"機動",req:7},{id:"mastery",name:"精通",req:11},{id:"ultimate",name:"終極",req:16},{id:"key",name:"關鍵被動",req:22}],hc=5,Nd=.1,Fd=2,Eo=new Map(Fa.map((s,e)=>[s.id,e])),dr=new Map;function Es(s){const e=dr.get(s.id);if(e)return e;const t=new Map,a=new Map(Fa.map(i=>[i.id,[]])),o=i=>{t.set(i.id,i),a.get(i.cluster).push(i.id)};for(const i of s.skills)o({id:i.id,kind:"skill",cluster:i.category,max:hc,skill:i.id,name:i.name,desc:i.desc,effects:[],icon:i.icon,exclusive:i.category==="ultimate"?"ultimate":void 0}),o({id:`${i.id}+`,kind:"enhance",cluster:i.category,max:1,requires:i.id,skill:i.id,name:`強化${i.name}`,desc:i.enhance.desc,effects:i.enhance.effects,icon:i.icon}),i.upgrades.forEach((r,l)=>o({id:`${i.id}:${l?"b":"a"}`,kind:"upgrade",cluster:i.category,max:1,requires:`${i.id}+`,exclusive:`${i.id}:up`,skill:i.id,name:r.name,desc:r.desc,effects:r.effects,icon:i.icon}));for(const i of s.passives)o({id:i.id,kind:"passive",cluster:i.cluster,max:i.max,name:i.name,desc:i.desc,effects:i.effects,icon:i.icon});for(const i of s.keys)o({id:i.id,kind:"key",cluster:"key",max:1,exclusive:"key",name:i.name,desc:i.desc,effects:i.effects,icon:i.icon});const n={classId:s.id,nodes:t,byCluster:a};return dr.set(s.id,n),n}const pt=(s,e)=>s[e]??0,Oa=s=>Object.values(s).reduce((e,t)=>e+t,0),Ba=(s,e)=>s-1+Fd+e;function bi(s,e,t){const a=Eo.get(t);let o=0;for(const[n,i]of Object.entries(e)){const r=s.nodes.get(n);r&&Eo.get(r.cluster)<a&&(o+=i)}return o}function xi(s,e,t){return bi(s,e,t)>=Fa[Eo.get(t)].req}function wi(s,e,t,a){const o=s.nodes.get(t);if(!o)return{ok:!1,reason:"沒有這個技能。"};if(a<=0)return{ok:!1,reason:"沒有可用的技能點。升級就會獲得。"};if(pt(e,t)>=o.max)return{ok:!1,reason:"已達最高等級。"};if(!xi(s,e,o.cluster)){const n=Fa[Eo.get(o.cluster)];return{ok:!1,reason:`在上方分支再投入 ${n.req-bi(s,e,o.cluster)} 點,才能開啟${n.name}。`}}if(o.requires&&pt(e,o.requires)<1)return{ok:!1,reason:`需要${s.nodes.get(o.requires).name}。`};if(o.exclusive){for(const n of s.nodes.values())if(n.id!==t&&n.exclusive===o.exclusive&&pt(e,n.id)>0)return{ok:!1,reason:`你已選擇${n.name}。先退還它才能改選這個。`}}return{ok:!0}}function uc(s,e,t,a=[]){if(!s.nodes.get(t)||pt(e,t)<=0)return{ok:!1,reason:"沒有可退還的點數。"};const n={...e,[t]:pt(e,t)-1};if(n[t]===0){delete n[t];for(const i of s.nodes.values())if(i.requires===t&&pt(n,i.id)>0)return{ok:!1,reason:`請先退還${i.name}。`};if(a.includes(t))return{ok:!1,reason:"至少要保留一個基礎技能。"}}for(const[i,r]of Object.entries(n)){if(r<=0)continue;const l=s.nodes.get(i);if(l&&!xi(s,n,l.cluster))return{ok:!1,reason:`${l.name}上方的點數將不足。`}}return{ok:!0}}function fc(s,e){const t=[...s.nodes.values()].filter(a=>a.kind==="skill"&&a.cluster==="basic"&&pt(e,a.id)>0);return t.length===1?[t[0].id]:[]}const jn=s=>s<8?0:Math.round(4+s*2.5),za=33,Ms=6,pc=50,hr={x:0,z:0,name:"爐邊村"};function mc(){return{found:{},known:{},ways:[{...hr}],waystone:{...hr},lands:{},boon:null,satchel:null,tips:{},bounty:null,bountiesDone:0,dungeons:{},deeds:{}}}function Ks(s,e,t=Date.now()){const a=je[s],o=new Tt(t),n=a.startLevel??1,i=a.startLevel?Od(s):{};if(!a.startLevel)for(const c of a.start)i[c]=1;const r={};for(const c of a.gear){const h=Oo(xe[c])[0];r[h]=a.startLevel?{...ta(o,{ilvl:n,rarity:"legendary",base:c,classId:s}),fresh:!1}:Hd(o,c,s)}const l=new Array(Ms).fill(null);return(a.bar??a.start).slice(0,Ms).forEach((c,h)=>l[h]=c),{version:2,id:o.uid("c"),name:e.trim()||a.heroName||a.name,classId:s,created:Date.now(),played:0,level:n,xp:0,gold:a.startLevel?99999:20,tree:i,bonusPoints:Math.max(0,Oa(i)-Ba(n,0)),bar:l,equipment:r,bag:new Array(za).fill(null),materials:{},potions:4,potionTier:0,difficulty:"normal",journey:mc(),quests:{},zone:{kind:"overworld"},pos:{x:3.5,z:6.5},hour:9.5,view:null,hp:1e9,resource:a.resource.startFull?1e9:0,tally:{kills:0,deaths:0,elites:0,bosses:0,dungeons:0,legendaries:0}}}function Od(s){const e=je[s],t={},a=new Set;for(const o of Es(e).nodes.values())o.kind==="key"&&o.id!==e.keys[0]?.id||o.exclusive&&a.has(o.exclusive)||(o.exclusive&&a.add(o.exclusive),t[o.id]=o.max);return t}const cn=["slot1","slot2","slot3","slot4","slot5","slot6"],Bd=[["inventory","inventory"],["character","character"],["skills","skills"],["map","map"],["journal","journal"],["view","view"]];let jd=class{game;hover=null;ground=null;steerTime=0;showLabels=!1;constructor(e){this.game=e}reset(){this.hover=null,this.ground=null,this.steerTime=0}menuKeys(){const e=this.game,t=e.input;if(!t.capturing){for(const[a,o]of Bd)t.actionHit(a)&&e.bus.emit("ui:toggle",o);t.actionHit("menu")&&e.bus.emit("ui:toggle","menu"),this.showLabels=t.actionHeld("showLabels")}}update(e){const t=this.game,a=t.input,o=t.camera,n=t.player,i=t.settings,r=i.camSensitivity,l=i.invertCamX?-1:1,c=i.invertCamY?-1:1;(a.dragX||a.dragY)&&o.rotate(-a.dragX*.006*r*l,a.dragY*.005*r*c),a.wheel&&o.zoom(a.wheel>0?1.12:.89),a.pinch!==1&&o.zoom(a.pinch),a.actionHeld("camLeft")&&o.rotate(1.9*e*r*l,0),a.actionHeld("camRight")&&o.rotate(-1.9*e*r*l,0),a.actionHeld("camUp")&&o.rotate(0,1.2*e*r*c),a.actionHeld("camDown")&&o.rotate(0,-1.2*e*r*c),a.actionHit("zoomIn")&&o.zoom(.85),a.actionHit("zoomOut")&&o.zoom(1.18);const h=a.padRight;(h.x||h.y)&&o.rotate(-h.x*2.4*e*r*l,h.y*1.4*e*r*c);const p=o.ray(a.mouse.nx,a.mouse.ny);this.hover&&(this.hover.hover=!1),this.hover=a.mouse.inside&&!t.paused?this.pick(p):null,this.hover&&(this.hover.hover=!0),this.ground=a.mouse.inside?t.world.raycast(p.origin,p.dir):null,t.canvas.style.cursor=this.hover?"pointer":"default";const f=n.intent;if(f.moveX=0,f.moveZ=0,this.menuKeys(),t.paused||a.capturing)return;let u=a.stick.y+a.padLeft.y,m=a.stick.x+a.padLeft.x;if(a.actionHeld("moveUp")&&(u+=1),a.actionHeld("moveDown")&&(u-=1),a.actionHeld("moveRight")&&(m+=1),a.actionHeld("moveLeft")&&(m-=1),u||m){const v=-Math.sin(o.yaw),x=-Math.cos(o.yaw),b=v*u-x*m,y=x*u+v*m,k=Math.hypot(b,y),_=Math.min(1,k)/k;f.moveX=b*_,f.moveZ=y*_}n.standStill=a.actionHeld("standStill");let g=0;for(let v=0;v<Ms;v++)if(a.mouseButtonOf(cn[v])===0){g=v;break}for(const v of a.clicks){if(v.button!==0)continue;const x=o.ray(v.nx,v.ny),b=this.pick(x,v.touch?1.8:1);if(b&&b.kind==="monster")this.engage(b,g);else if(b)this.setTarget(b,!0);else if(!t.zones.clickInteract(x)){const y=t.world.raycast(o.pos,x.dir);if(!y)continue;if(n.standStill){t.skills.useSlot(g);continue}n.moveTo={x:y.x,z:y.z},n.pursue=!1,n.queued=null,t.bus.emit("moveclick",{x:y.x,y:t.world.surface(y.x,y.z),z:y.z})}}a.steering()&&!this.hover?(this.steerTime+=e,this.steerTime>.22&&this.ground&&(n.standStill?t.skills.useSlot(g,{quiet:!0}):(n.moveTo={x:this.ground.x,z:this.ground.z},n.pursue=!1,n.queued=null))):this.steerTime=0;for(let v=0;v<Ms;v++)v===g&&a.mouseButtonOf(cn[v])===0||a.actionHit(cn[v])&&this.useSlot(v);if(a.actionHit("potion")&&t.playerSystem.drink(),a.actionHit("evade")){const v=f.moveX||f.moveZ?[f.moveX,f.moveZ]:this.ground?[this.ground.x-n.x,this.ground.z-n.z]:null;t.skills.evade(v?.[0],v?.[1])}if(a.actionHit("nextTarget")&&this.cycleTarget(),a.actionHit("interact")&&this.act(),a.acting||a.actionHeld("interact")){const v=n.target;if(v&&v.kind==="monster"&&!v.dead)n.pursue=!0,n.queued??={slot:0};else if(!v||v.dead){const x=t.skills.assistTarget(9);x&&this.engage(x,0)}}}useSlot(e){const t=this.game,a=t.player,o=t.skills.skillInSlot(e);if(!o)return;const n=a.target&&a.target.kind==="monster"&&!a.target.dead?a.target:null;if(o.def.targeting==="enemy"&&n&&Math.hypot(n.x-a.x,n.z-a.z)>o.def.range+n.radius+.3){a.queued={slot:e},a.pursue=!0;return}t.skills.useSlot(e)}engage(e,t){const a=this.game.player;a.target=e,a.pursue=!0,a.moveTo=null,a.queued={slot:t},this.game.bus.emit("target",e)}actTarget(){const e=this.game,t=e.player,a=t.target;return a&&a.kind==="monster"&&!a.dead?a:e.skills.assistTarget(9)??e.entities.nearest("npc",t.x,t.z,7)}act(){if(this.game.zones.interact())return null;const t=this.actTarget();return t&&t.kind==="monster"?this.engage(t,0):t&&this.setTarget(t,!0),t}setTarget(e,t){const a=this.game.player;a.target=e,a.pursue=t,a.moveTo=null,a.queued=null,this.game.bus.emit("target",e)}cycleTarget(){const e=this.game,t=e.player,a=e.monsters.filter(n=>!n.dead&&Math.hypot(n.x-t.x,n.z-t.z)<18).sort((n,i)=>Math.hypot(n.x-t.x,n.z-t.z)-Math.hypot(i.x-t.x,i.z-t.z));if(!a.length)return;const o=a.indexOf(t.target);this.setTarget(a[(o+1)%a.length],!1)}pick(e,t=1){const a=e.origin,o=e.dir;let n=null,i=1e9;for(const r of this.game.entities.list){if(r.kind==="player"||r.kind==="missile"||r.dead||r.gone)continue;const l=Math.max(r.radius*1.35,r.height*.5)*(r.kind==="drop"?1.3:1)*t,c=r.x-a[0],h=r.y+r.height*.5+r.lift-a[1],p=r.z-a[2],f=c*o[0]+h*o[1]+p*o[2];if(f<0)continue;const u=c*c+h*h+p*p-f*f,m=t>1?u/(l*l):f;u<l*l&&m<i&&(i=m,n=r)}return n}};const Un=[{name:"朱紅",rgb:[214,70,52]},{name:"石板灰",rgb:[84,108,156]},{name:"苔綠",rgb:[94,140,78]},{name:"赭黃",rgb:[196,148,52]},{name:"梅紫",rgb:[136,84,120]},{name:"青綠",rgb:[70,150,150]},{name:"炭黑",rgb:[74,77,94]}],Kn=[{name:"棕褐",rgb:[122,62,44]},{name:"麥黃",rgb:[226,188,130]},{name:"墨黑",rgb:[54,52,60]},{name:"赤褐",rgb:[168,76,46]},{name:"銀白",rgb:[196,196,204]},{name:"蜜黃",rgb:[214,154,70]}],ur=s=>[s.rgb[0]/255,s.rgb[1]/255,s.rgb[2]/255],Qa=(s,e,t)=>[s/255,e/255,t/255],ha={frost:Qa(150,196,226),fire:Qa(240,158,74),poison:Qa(116,168,90),shadow:Qa(74,77,94)},Ud=[{id:"burn",name:"燃燒",kind:"debuff",stacking:"refresh",dot:"fire",tint:ha.fire,desc:"隨時間受到火焰傷害。"},{id:"bleed",name:"流血",kind:"debuff",stacking:"refresh",dot:"physical",desc:"隨時間受到物理傷害。"},{id:"poison",name:"中毒",kind:"debuff",stacking:"stack",maxStacks:5,dot:"poison",tint:ha.poison,desc:"隨時間受到毒素傷害。可疊加。"},{id:"chill",name:"寒冷",kind:"debuff",stacking:"stack",maxStacks:99,cc:"slow",tint:ha.frost,mods:s=>[{stat:"moveSpeed",value:-Math.min(.6,s),more:!0},{stat:"attackSpeed",value:-Math.min(.3,s/2),more:!0}],desc:"被寒氣拖慢。寒氣足夠就會凍結。"},{id:"freeze",name:"凍結",kind:"debuff",stacking:"refresh",cc:"stop",tint:ha.frost,desc:"無法移動或行動。"},{id:"stun",name:"暈眩",kind:"debuff",stacking:"refresh",cc:"stop",desc:"無法移動或行動。"},{id:"slow",name:"減速",kind:"debuff",stacking:"refresh",cc:"slow",mods:s=>[{stat:"moveSpeed",value:-Math.min(.7,s),more:!0}],desc:"移動變慢。"},{id:"vulnerable",name:"易傷",kind:"debuff",stacking:"refresh",desc:"受到的傷害提高 20%。"},{id:"marked",name:"標記",kind:"debuff",stacking:"refresh",tint:ha.shadow,desc:"受到標記它的英雄更多傷害。"},{id:"rally",name:"鼓舞",kind:"buff",stacking:"refresh",mods:s=>[{stat:"damageTaken",value:-s,more:!0},{stat:"resourceGen",value:.4}],desc:"受到的傷害減少,並獲得更多決意。"},{id:"haste",name:"加速",kind:"buff",stacking:"refresh",mods:s=>[{stat:"moveSpeed",value:s},{stat:"attackSpeed",value:s/2}],desc:"移動與攻擊更快。"},{id:"unstoppable",name:"勢不可擋",kind:"buff",stacking:"refresh",desc:"不會被暈眩、凍結、寒冷或減速。"},{id:"thorns",name:"鐵刺",kind:"buff",stacking:"refresh",mods:s=>[{stat:"thorns",value:s}],desc:"攻擊你的人會反受其傷。"},{id:"brand",name:"爐火烙印",kind:"buff",stacking:"refresh",mods:s=>[{stat:"attackSpeed",value:s}],desc:"攻擊會使敵人燃燒且更快。"},{id:"laststand",name:"背水一戰",kind:"buff",stacking:"refresh",mods:()=>[{stat:"damage",value:.5,more:!0},{stat:"damageTaken",value:-.3,more:!0}],desc:"造成更多傷害並受到更少傷害。"},{id:"bloodrage",name:"血怒",kind:"buff",stacking:"stack",maxStacks:5,mods:(s,e)=>[{stat:"damage",value:.05*e,more:!0}],desc:"每層:傷害提高 5%。"},{id:"hawkeye",name:"鷹眼",kind:"buff",stacking:"refresh",mods:s=>[{stat:"critChance",value:s}],desc:"大幅提高暴擊。"},{id:"mending",name:"癒合",kind:"buff",stacking:"refresh",desc:"正在回復生命。"},{id:"warded",name:"護盾",kind:"buff",stacking:"refresh",desc:"護盾會先於生命吸收傷害。"},{id:"overflow",name:"滿溢",kind:"buff",stacking:"refresh",castBonus:{tag:"core",more:.3,consume:!0},desc:"你的下一個核心技能傷害提高 30%。"},{id:"ambush",name:"伏擊",kind:"buff",stacking:"stack",maxStacks:3,castBonus:{more:.6,consume:!0},desc:"你接下來的攻擊傷害提高 60%。"},{id:"poised",name:"蓄勢",kind:"buff",stacking:"refresh",castBonus:{tag:"basic",crit:1,consume:!0},desc:"你的下一個基礎技能必定暴擊。"}],La=Object.fromEntries(Ud.map(s=>[s.id,s])),Kd=1,Yd=.2,tt={kindled:{id:"kindled",name:"點燃",desc:"你的傷害提高 20%。",seconds:240,effects:[{kind:"stat",stat:"damage",value:.2,more:!0}]},fleet:{id:"fleet",name:"輕盈",desc:"你跑得快五分之一。",seconds:240,effects:[{kind:"stat",stat:"moveSpeed",value:.2}]},ironbound:{id:"ironbound",name:"鐵骨",desc:"護甲提高 25%。",seconds:240,effects:[{kind:"stat",stat:"armorPct",value:.25}]},keen:{id:"keen",name:"銳眼",desc:"暴擊率提高 10%。",seconds:240,effects:[{kind:"stat",stat:"critChance",value:.1}]},quick:{id:"quick",name:"疾筆",desc:"攻擊速度提高 15%。",seconds:240,effects:[{kind:"stat",stat:"attackSpeed",value:.15}]},siphon:{id:"siphon",name:"汲取",desc:"每次命中回復少量生命。",seconds:240,effects:[{kind:"stat",stat:"lifeOnHit",value:2}]},mending:{id:"mending",name:"癒合",desc:"每秒緩緩回復生命。",seconds:240,effects:[{kind:"stat",stat:"lifeRegen",value:2}]},hale:{id:"hale",name:"硬朗",desc:"生命多四分之一。",seconds:240,effects:[{kind:"stat",stat:"lifePct",value:.25}]}},Ao=20,Yn=3,ki={warden:[{id:"bulwark",name:"爐火壁壘",desc:"護甲 +25%、最大生命 +8%,受到的傷害再減少 8% (×)。",effects:[T("armorPct",.25),T("lifePct",.08),T("damageTaken",-.08,!0)]},{id:"rift",name:"裂地狂戰",desc:"核心技能傷害 +25% (×)、攻擊速度 +10%,最大生命 -10%。",effects:[T("dmgCore",.25,!0),T("attackSpeed",.1),T("lifePct",-.1)]}],strider:[{id:"shadowhunter",name:"影獵手",desc:"暴擊率 +8%、暴擊傷害 +30%,對獵人印記標記的敵人傷害 +15%。",effects:[T("critChance",.08),T("critDamage",.3),T("dmgVsMarked",.15)]},{id:"wildranger",name:"荒野遊俠",desc:"移動速度 +12%,每次擊殺回復氣息,防禦技能(陷阱與煙霧)傷害 +30%。",effects:[T("moveSpeed",.12),T("resourceOnKill",5),T("dmgDefensive",.3)]}],emberwright:[{id:"flamemaster",name:"烈焰宗師",desc:"火焰傷害 +30%,對燃燒中的敵人傷害 +15%。",effects:[T("dmgFire",.3),T("dmgVsBurning",.15)]},{id:"frostthunder",name:"霜雷共鳴",desc:"冰霜與雷電傷害各 +18%,對冰寒敵人傷害 +15%。",effects:[T("dmgFrost",.18),T("dmgStorm",.18),T("dmgVsChilled",.15)]}],cyborg:[{id:"overclockcore",name:"超頻核心",desc:"運算力上限 +100、冷卻縮短 12%。",effects:[T("resourceMax",100),T("cdr",.12)]},{id:"orbital",name:"軌道火力",desc:"範圍技能傷害 +30%。",effects:[T("dmgArea",.3)]}]},Gd={resourceHigh:!1,resourceLow:!1,healthy:!0,injured:!1,barrier:!1};function Xd(s,e=[]){const t=je[s.classId],a=Es(t),o=[];for(const[r,l]of Object.entries(s.tree)){const c=a.nodes.get(r);if(!(!c||l<=0))for(const h of c.effects)o.push([h,c.kind==="passive"&&h.kind==="stat"?l:1])}for(const r of Xl){const l=s.equipment[r];if(l)for(const c of Ld(l))o.push([c,1])}for(const{def:r,count:l}of rc(s.equipment))for(const c of r.bonuses)if(l>=c.n)for(const h of c.effects)o.push([h,1]);const n=ki[s.classId]?.find(r=>r.id===s.journey.path);if(n)for(const r of n.effects)o.push([r,1]);const i=s.journey.boon&&tt[s.journey.boon.id];if(i)for(const r of i.effects)o.push([r,1]);for(const r of e){const l=La[r.id];if(l?.mods)for(const c of l.mods(r.potency,r.stacks))o.push([{kind:"stat",stat:c.stat,value:c.value,more:c.more},1])}return o}const Wd=(s,e,t)=>(e===void 0||e===s.id)&&(t===void 0||s.tags.includes(t));function qo(s){const{char:e}=s,t=je[e.classId],a=Es(t),o={...Gd,...s.when},n=Xd(e,s.statuses),i=new Md,r=new Set,l=[],c=[],h=[],p=[];for(const[m,g]of n)switch(m.kind){case"stat":if(m.when&&(r.add(m.when),!o[m.when]))break;i.apply(m,g);break;case"param":h.push(m);break;case"ranks":p.push(m);break;case"onHit":l.push({skill:m.skill,tag:m.tag,status:m.status,chance:m.chance??1,duration:m.duration,potency:m.potency??0,stacks:m.stacks??1});break;case"trigger":m.when&&r.add(m.when),c.push({id:c.length,on:m.on,skill:m.skill,tag:m.tag,chance:m.chance??1,icd:m.icd??0,when:m.when,actions:m.actions});break}const f=Cd(i,t,e.level,oc(e.equipment.mainhand)),u=new Map;for(const m of t.skills){const g=pt(e.tree,m.id);if(g<=0||!a.nodes.has(m.id))continue;let v=g;for(const y of p)(y.skill===void 0||y.skill===m.id)&&(y.category===void 0||y.category===m.category)&&(v+=y.value);const x={...m.params};for(const y of["set","add","mul"])for(const k of h){if(k.op!==y||!Wd(m,k.skill,k.tag))continue;const _=x[k.key]??(y==="mul"?1:0);x[k.key]=y==="set"?k.value:y==="add"?_+k.value:_*k.value}const b=1+Nd*(v-1);for(const y of Object.keys(x))(y.startsWith("coef")||y==="zoneCoef"||y==="explodeCoef")&&(x[y]*=b);x.cooldown&&(x.cooldown=Math.max(.5,x.cooldown*(1-f.cdr))),x.cost&&(x.cost=Math.round(x.cost*f.costMul)),u.set(m.id,{def:m,rank:v,params:x})}return{cls:t,totals:i,derived:f,skills:u,onHit:l,triggers:c,conds:r,when:o}}function Vd(s,e){for(const t of s.conds)if(s.when[t]!==e[t])return!0;return!1}const Zd=10.4,dn={x:0,z:0};function Qd(s,e){const t=je[e.classId],a=qo({char:e}),o=e.pos.x,n=e.pos.z,i={...Zs("player",t.archetype??"humanoid"),kind:"player",x:o,z:n,y:s.world.surface(o,n),yaw:2.6,radius:.36,height:1.6,ghost:!0,colors:[e.look&&Un[e.look.tunic]?ur(Un[e.look.tunic]):[...t.pencils[0]],[...t.pencils[1]],e.look&&Kn[e.look.hair]?ur(Kn[e.look.hair]):[...t.pencils[2]]],extra:t.kit,name:e.name,level:e.level,char:e,build:a,hp:1,maxHp:1,statuses:[],barrier:0,invuln:0,resource:0,intent:{moveX:0,moveZ:0},target:null,pursue:!1,moveTo:null,queued:null,cast:null,cooldowns:{},dash:null,calm:10,potionCd:0,evadeCd:0,safe:!0,respawn:0,dirty:!1,standStill:!1};return i.maxHp=a.derived.maxLife,i.hp=Math.min(i.maxHp,e.hp),i.resource=Math.min(a.derived.maxResource,Math.max(0,e.resource)),i}class Jd{game;stuck=0;siteName="";when={resourceHigh:!1,resourceLow:!1,healthy:!0,injured:!1,barrier:!1};constructor(e){this.game=e}reset(){this.stuck=0,this.siteName=""}recompile(e=!1){const t=this.game.player,a=this.when,o=t.build.derived.maxResource;if(a.resourceHigh=t.resource>=o*.5,a.resourceLow=t.resource<o*.25,a.healthy=t.hp>t.maxHp*.8,a.injured=t.hp<t.maxHp*.35,a.barrier=t.barrier>0,!e&&!t.dirty&&!Vd(t.build,a))return;const n=t.maxHp>1?t.hp/t.maxHp:1;t.build=qo({char:t.char,statuses:t.statuses,when:{...a}}),t.dirty=!1,t.level=t.char.level;const i=t.maxHp;t.maxHp=t.build.derived.maxLife,t.hp=i>1&&t.maxHp>i?Math.min(t.maxHp,t.hp+(t.maxHp-i)):Math.min(t.maxHp,Math.max(t.hp,i<=1?t.maxHp*n:t.hp)),t.resource=Math.min(t.resource,t.build.derived.maxResource),this.game.bus.emit("build:changed")}drink(){const e=this.game,t=e.player,a=t.char;if(t.dead||t.potionCd>0)return!1;if(a.potions<=0)return e.bus.emit("log",{text:"補藥用完了。路標石可以補充。"}),e.bus.emit("deny"),!1;if(t.hp>=t.maxHp)return!1;a.potions--,t.potionCd=1.2;const o=1+a.potionTier*.25;return e.combat.healHero(t.maxHp*t.build.derived.potionHeal*o,!0),e.status.apply(t,"mending",3,t.maxHp*.1*o/3),e.bus.emit("heal",{entity:t}),e.bus.emit("drink",{item:"tonic"}),!0}update(e){const t=this.game,a=t.player,o=t.world,n=a.intent;if(a.flash=Math.max(0,a.flash-e*5),a.invuln=Math.max(0,a.invuln-e),a.dead)return this.updateDead(e);this.recompile(),a.action&&(a.actionT+=e/a.actionDur,a.actionT>=1&&(a.action=0,a.actionT=0));const i=a.build.derived,r=o.waterDepth(a.x,a.z)>.18,l=Rt.PLAYER_SPEED*i.moveSpeed*(r?.62:1),c=t.status.stopped(a);let h=0,p=0,f=!1;const u=a.target&&!a.target.gone&&!a.target.dead?a.target:a.target=null;if(a.dash){const y=a.dash;y.t-=e,h=y.x*y.speed,p=y.z*y.speed,f=!0,y.leap&&y.total&&(a.lift=Math.sin(Math.max(0,1-y.t/y.total)*Math.PI)*1.8),y.t<=0&&(a.dash=null,a.lift=0,t.skills.dashEnded())}else if(!c){if((n.moveX||n.moveZ)&&!a.standStill)h=n.moveX*l,p=n.moveZ*l,f=!0,a.moveTo=null,a.pursue=!1,a.queued=null;else if(u&&a.pursue){const y=Math.hypot(u.x-a.x,u.z-a.z);let k=.7;if(u.kind==="monster"){const _=t.skills.skillInSlot(a.queued?.slot??0);k=(_?Math.max(1.4,_.def.range):1.6)+u.radius-.2}else u.kind==="npc"&&(k=2.3);y>k&&!a.standStill&&(h=(u.x-a.x)/y*l,p=(u.z-a.z)/y*l,f=!0)}else if(a.moveTo&&!a.standStill){const y=Math.hypot(a.moveTo.x-a.x,a.moveTo.z-a.z);if(y<.25)a.moveTo=null;else{const k=Math.min(l,y/Math.max(e,1e-4));h=(a.moveTo.x-a.x)/y*k,p=(a.moveTo.z-a.z)/y*k,f=!0}}}a.cast&&!a.dash&&a.cast.t<a.cast.hitAt+.08&&(h*=.2,p*=.2);const m=a.x,g=a.z;if(f&&e>0){o.moveCircle(a.x,a.z,h*e,p*e,a.radius,dn),a.x=dn.x,a.z=dn.z;const y=Math.hypot(a.x-m,a.z-g);if(!a.dash&&y<Math.hypot(h,p)*e*.25?(this.stuck+=e,this.stuck>.6&&(a.moveTo=null,this.stuck=0)):this.stuck=0,y>1e-4&&!a.cast&&(a.yaw=Vs(a.yaw,st(a.x-m,a.z-g),16,e)),!a.dash){const k=y/Math.max(e,1e-4),_=a.walk;a.walk+=y*Math.min(4.5,Math.max(1.9,Zd/Math.max(k,.1))),Math.floor(_/Math.PI)!==Math.floor(a.walk/Math.PI)&&t.bus.emit("step",{entity:a,water:r})}}const v=Math.hypot(a.x-m,a.z-g)/Math.max(e,1e-4);if(a.move=_t(a.move,Math.min(1,v/(Rt.PLAYER_SPEED*.8)),14,e),a.dash?.leap||(a.y=_t(a.y,o.surface(a.x,a.z)-(r?.12:0),22,e)),u&&!c){const y=Math.hypot(u.x-a.x,u.z-a.z);if(u.kind==="monster"){const k=a.queued?.slot??0,_=t.skills.skillInSlot(k),z=(_?Math.max(1.4,_.def.range):1.6)+u.radius+.15;if(y<=z&&(a.pursue||!f)&&(a.cast||(a.yaw=Vs(a.yaw,st(u.x-a.x,u.z-a.z),18,e)),a.queued&&!a.cast&&!a.dash)){const E=t.skills.useSlot(k,{target:u,quiet:!0});E&&!t.settings.autoAttack&&(a.queued=null,a.pursue=!1),!E&&_&&!t.skills.canAfford(_)&&k!==0&&(a.queued={slot:0})}}else u.kind==="npc"&&y<=2.6?(a.yaw=st(u.x-a.x,u.z-a.z),u.yaw=st(a.x-u.x,a.z-u.z),a.target=null,a.pursue=!1,t.bus.emit("npc:talk",u)):u.kind==="drop"&&y<=1&&(a.target=null,a.pursue=!1)}a.calm+=e;const x=a.calm>5?4:1;a.hp=Math.min(a.maxHp,a.hp+i.lifeRegen*x*e);const b=a.build.cls.resource;b.regen&&(a.resource=Math.min(i.maxResource,a.resource+i.resourceRegen*(a.calm>5?1.6:1)*e)),b.decay&&a.calm>b.decay[0]&&(a.resource=Math.max(0,a.resource-b.decay[1]*e)),this.visitSites()}visitSites(){const e=this.game,t=e.player,a=t.char.journey;if(e.world!==e.overworld){t.safe=!1;return}const o=e.world.sites.near(t.x,t.z),n=o?Math.hypot(o.x-t.x,o.z-t.z):1e9,i=o&&n<o.clear+6?o.name:"";if(i!==this.siteName&&(this.siteName=i,i&&e.bus.emit("site:enter",{name:o.name,kind:o.kind})),o&&o.waystone&&n<3.2){const r=a.waystone;r.x!==o.x||r.z!==o.z?(a.waystone={x:o.x,z:o.z,name:o.name},t.hp=t.maxHp,t.char.potions=Math.max(t.char.potions,t.build.derived.potionCharges),e.bus.emit("attune",{x:o.x,y:e.world.surface(o.x,o.z),z:o.z,name:o.name})):t.char.potions<t.build.derived.potionCharges&&t.calm>2&&(t.char.potions=t.build.derived.potionCharges,e.bus.emit("log",{text:"你的補藥已補滿。"}))}t.safe=!!(o&&o.safe&&n<o.safe)}updateDead(e){const t=this.game,a=t.player;if(a.grow=Math.max(0,a.grow-e*3),a.move=0,a.respawn-=e,t.look.fadeGoal=a.respawn<1.2?0:1,a.respawn<=0){t.world!==t.overworld&&t.zones.leave(!0);const o=a.char.journey.waystone;a.x=o.x+2.4,a.z=o.z+2.4,a.y=t.world.surface(a.x,a.z),a.statuses=[],a.barrier=0,a.dirty=!0,this.recompile(!0),a.hp=a.maxHp,a.resource=a.build.cls.resource.startFull?a.build.derived.maxResource*.5:0,a.char.potions=Math.max(a.char.potions,a.build.derived.potionCharges),a.dead=!1,a.grow=1,a.invuln=2,a.calm=10,t.look.fadeGoal=1,t.camera.target=[a.x,a.y+1,a.z],t.fillWorld(),t.bus.emit("player:respawn",{name:o.name})}}}const Xs={sproutling:{id:"sproutling",name:"嫩芽怪",archetype:"sproutling",scale:1,radius:.36,height:.95,hp:26,atk:5,speed:2.5,range:1.15,attackTime:.8,cooldown:1.7,aggro:0,xp:9,stride:2,special:{kind:"leap",every:5.5,min:2.2,max:6.5,windup:.6,air:.42,r:1.3,mult:1.3},colors:[[150,178,120],[116,168,90],[226,176,52]],gold:[1,4],mats:[["sprout_leaf",.55,[1,2]]],potion:.05},puffcap:{id:"puffcap",name:"噗噗菇",archetype:"puffcap",scale:1.05,radius:.4,height:1.05,hp:40,atk:7,speed:2,range:1.2,attackTime:.9,cooldown:1.9,aggro:5.5,xp:14,stride:5.5,special:{kind:"cloud",every:9,min:0,max:3.2,windup:.75,r:2.5,life:4.2,mult:.45,tick:.55,element:"poison"},colors:[[224,92,70],[226,176,52],[248,232,190]],gold:[2,6],mats:[["puff_spore",.5,[1,2]]],potion:.06,resist:{poison:.5}},bristlehog:{id:"bristlehog",name:"鬃毛豬",archetype:"bristlehog",scale:1.1,radius:.48,height:1,hp:68,atk:10,speed:3.5,range:1.35,attackTime:.7,cooldown:1.8,aggro:7.5,xp:23,stride:3.1,special:{kind:"charge",every:7,min:3.5,max:10,windup:.8,speed:13,dist:11,mult:1.9,winded:1.4},colors:[[74,77,94],[226,176,52],[226,188,130]],gold:[4,9],mats:[["hog_bristle",.5,[1,2]]],potion:.08},wisp:{id:"wisp",name:"微光鬼火",archetype:"wisp",scale:1,radius:.36,height:1.45,hp:32,atk:9,speed:3,range:1.5,attackTime:.7,cooldown:1.6,aggro:7,xp:18,stride:1,glow:!0,keep:[4.2,7],special:{kind:"shot",every:2.6,min:2.5,max:10.5,windup:.6,speed:8.5,r:.4,life:1.7,mult:1,element:"storm"},colors:[[136,180,216],[70,150,150],[226,176,52]],gold:[3,8],mats:[["wisp_ember",.5,[1,1]]],potion:.08,resist:{storm:.5}},cragling:{id:"cragling",name:"岩小怪",archetype:"cragling",scale:1,radius:.55,height:1.5,hp:125,atk:15,speed:1.9,range:1.5,attackTime:1.15,cooldown:2.4,aggro:6,xp:40,stride:5,special:{kind:"slam",every:6.5,min:0,max:3.2,windup:1.1,r:3.3,mult:1.7,recover:1},colors:[[150,142,132],[226,176,52],[84,108,156]],gold:[8,16],mats:[["crag_shard",.55,[1,2]]],potion:.12,resist:{physical:0}},emberhog:{id:"emberhog",name:"熾鬃豬",archetype:"bristlehog",scale:1.15,radius:.5,height:1.05,hp:84,atk:12,speed:3.8,range:1.4,attackTime:.65,cooldown:1.7,aggro:8,xp:36,stride:3.1,special:{kind:"charge",every:6,min:3.5,max:10,windup:.7,speed:14,dist:12,mult:2.1,winded:1.2},colors:[[196,84,52],[244,170,60],[248,220,150]],gold:[6,12],mats:[["ember_bristle",.5,[1,2]]],potion:.09,resist:{fire:.6,frost:-.2}},frostwisp:{id:"frostwisp",name:"霜光鬼火",archetype:"wisp",scale:1.1,radius:.38,height:1.5,hp:44,atk:11,speed:3.1,range:1.5,attackTime:.7,cooldown:1.6,aggro:8,xp:26,stride:1,glow:!0,keep:[4.5,7.5],special:{kind:"shot",every:2.4,min:2.5,max:11,windup:.6,speed:9,r:.42,life:1.8,mult:1.1,element:"frost"},colors:[[200,226,244],[150,196,226],[255,255,255]],gold:[5,10],mats:[["frost_ember",.5,[1,1]]],potion:.09,resist:{frost:.6,fire:-.2}},mosscrag:{id:"mosscrag",name:"苔岩巨怪",archetype:"cragling",scale:1.15,radius:.62,height:1.7,hp:170,atk:17,speed:1.8,range:1.6,attackTime:1.2,cooldown:2.5,aggro:6,xp:70,stride:5,special:{kind:"cloud",every:8,min:0,max:3.6,windup:1,r:3.2,life:4.5,mult:.5,tick:.55,element:"poison"},colors:[[96,132,92],[180,200,90],[150,142,132]],gold:[12,22],mats:[["moss_shard",.55,[1,2]]],potion:.13,resist:{poison:.5}},elderpuff:{id:"elderpuff",name:"老傘菇",archetype:"puffcap",scale:1.3,radius:.5,height:1.3,hp:80,atk:11,speed:2.1,range:1.3,attackTime:.9,cooldown:2,aggro:6,xp:34,stride:5.5,special:{kind:"cloud",every:7,min:0,max:3.6,windup:.7,r:3,life:5,mult:.55,tick:.5,element:"poison"},colors:[[170,60,90],[236,196,90],[250,236,200]],gold:[8,16],mats:[["elder_cap",.5,[1,2]]],potion:.1,resist:{poison:.6}},inkbat:{id:"inkbat",name:"墨翼蝠",archetype:"inkbat",scale:1.1,radius:.4,height:1.2,hp:52,atk:10,speed:4,range:1.4,attackTime:.6,cooldown:1.5,aggro:9,xp:28,stride:1.2,special:{kind:"charge",every:5,min:3,max:9,windup:.6,speed:12,dist:9,mult:1.6,winded:.9},colors:[[70,64,92],[120,104,140],[240,232,220]],gold:[5,11],mats:[["bat_wing",.5,[1,2]]],potion:.08},reedsnake:{id:"reedsnake",name:"蘆葦蛇",archetype:"reedsnake",scale:1.15,radius:.45,height:.9,hp:66,atk:12,speed:3.2,range:1.5,attackTime:.7,cooldown:1.7,aggro:7,xp:32,stride:2.2,special:{kind:"leap",every:6,min:2.2,max:6,windup:.6,air:.4,r:1.2,mult:1.5},colors:[[104,140,84],[190,176,96],[236,224,180]],gold:[6,12],mats:[["snake_scale",.5,[1,2]]],potion:.09,resist:{poison:.5}},inkjelly:{id:"inkjelly",name:"墨水母",archetype:"inkjelly",scale:1.15,radius:.4,height:1.3,hp:58,atk:10,speed:2.6,range:1.5,attackTime:.7,cooldown:1.7,aggro:9,xp:30,stride:1,glow:!0,keep:[4,7],special:{kind:"shot",every:2.6,min:2.5,max:10,windup:.6,speed:8.5,r:.42,life:1.8,mult:1,element:"shadow"},colors:[[96,84,150],[60,52,110],[210,196,240]],gold:[6,12],mats:[["ink_gel",.5,[1,2]]],potion:.09,resist:{shadow:.5}},ironbeetle:{id:"ironbeetle",name:"鐵甲角蟲",archetype:"ironbeetle",scale:1.15,radius:.55,height:.8,hp:120,atk:13,speed:2,range:1.5,attackTime:.9,cooldown:2,aggro:6,xp:44,stride:3.5,special:{kind:"charge",every:7,min:3,max:9,windup:.8,speed:11,dist:9,mult:1.7,winded:1.3},colors:[[86,92,110],[150,130,70],[214,200,150]],gold:[8,16],mats:[["beetle_plate",.5,[1,2]]],potion:.1,resist:{physical:.2}},shellsnap:{id:"shellsnap",name:"硬殼夾",archetype:"shellsnap",scale:1.05,radius:.48,height:.75,hp:50,atk:8,speed:2.9,range:1.25,attackTime:.6,cooldown:1.5,aggro:5,xp:17,stride:2.2,special:{kind:"guard",every:8,min:0,max:2.4,below:.8,hold:1.5,windup:.55,r:2.3,mult:1.4},colors:[[188,84,60],[226,176,52],[226,188,130]],gold:[3,7],mats:[["snap_claw",.5,[1,1]]],potion:.07,resist:{frost:.3}}},jo={swift:{id:"swift",name:"迅捷",desc:"移動與攻擊更快。",speedMul:1.35,cdMul:.75},stonehide:{id:"stonehide",name:"石皮",desc:"受到的傷害減少三分之一,且不會被擊退。",taken:.65},blazing:{id:"blazing",name:"烈焰",desc:"身後留下燃燒的地面。"},frostbound:{id:"frostbound",name:"冰縛",desc:"它的攻擊會使你寒冷。"},vampiric:{id:"vampiric",name:"吸血",desc:"從命中的攻擊中回復生命。"},venomous:{id:"venomous",name:"劇毒",desc:"它的攻擊會使你中毒。"},volatile:{id:"volatile",name:"爆裂",desc:"倒下時會炸出一片毒霧。"},splitting:{id:"splitting",name:"分裂",desc:"倒下時會分裂成兩隻較弱的小怪。"},blinking:{id:"blinking",name:"瞬移",desc:"會突然出現在你身邊。"},warded:{id:"warded",name:"守護",desc:"受護盾保護,無人打擾時護盾會恢復。"}},eh=Object.keys(jo),gc={normal:{hp:1,atk:1,xp:1,size:1},elite:{hp:2.8,atk:1.45,xp:4,size:1.45},boss:{hp:6.5,atk:1.7,xp:14,size:1.9}},kt={story:{name:"故事",hp:.6,atk:.5,xp:.8,find:.8,telegraph:1.35,desc:"為了故事與漫遊。生物弱很多,警告時間很長。"},normal:{name:"普通",hp:1,atk:1,xp:1,find:1,telegraph:1,desc:"道路本該有的走法。"},veteran:{name:"老手",hp:1.6,atk:1.45,xp:1.3,find:1.3,telegraph:1,desc:"更強的生物、更多經驗值與更好的戰利品。"},nightmare:{name:"夢魘",hp:2.8,atk:2.1,xp:1.7,find:1.8,telegraph:.9,desc:"墨汁很深。多更多的一切,警告更少。"}};function th(s,e,t,a){const o=e-1,n=gc[t],i=kt[a];return{maxHp:Math.round(s.hp*(1+.32*o)*n.hp*i.hp),atk:s.atk*(1+.21*o)*n.atk*i.atk,xp:Math.round(s.xp*(1+.38*o)*n.xp*i.xp),armor:e*1.5}}const ua=s=>s.boss?1.4:s.elite?1.25:1,Hs=(s,e,t)=>t*(e.elite?.85:1)*s.settings.telegraphScale*kt[s.player.char.difficulty].telegraph,Xe={dx:0,dz:0,done:!1},fs={dx:0,dz:0,done:!0},We=(s,e=0)=>typeof s=="number"?s:e,dt=(s,e)=>{s.action=1,s.actionDur=1e3,s.actionT=e},ps=s=>{s.action=0},Ja=(s,e,t)=>{s.yaw=st(e-s.x,t-s.z)},eo=(s,e,t,a,o)=>s.bus.emit("telegraph",{x:e,y:s.world.surface(e,t),z:t,r:a,t:o,fill:!0}),fr={leap:{begin(s,e,t){const a=s.player,o=We(t.r)*ua(e),n=Hs(s,e,t.windup),i=We(t.air,.42);return Ja(e,a.x,a.z),eo(s,a.x,a.z,o,n+i),{phase:0,t:0,wind:n,r:o,vx:(a.x-e.x)/i,vz:(a.z-e.z)/i}},update(s,e,t,a,o){a.t+=o;const n=We(t.air,.42);if(a.phase===0)return dt(e,.18*Math.min(1,a.t/a.wind)),a.t>=a.wind&&(a.phase=1,a.t=0),Xe;if(a.phase===1){const i=Math.min(1,a.t/n);return e.lift=Math.sin(i*Math.PI)*1.5,dt(e,.3+.2*i),i<1?{dx:a.vx,dz:a.vz,done:!1}:(e.lift=0,s.bus.emit("slam",{x:e.x,y:e.y,z:e.z,r:a.r}),Math.hypot(s.player.x-e.x,s.player.z-e.z)<a.r+.2?s.combat.hurtHero(e,t.mult,!1,t.element):s.bus.emit("miss",{target:s.player,text:"閃避"}),a.phase=2,a.t=0,Xe)}return dt(e,.5+.5*Math.min(1,a.t/.35)),a.t<.35?Xe:(ps(e),fs)}},charge:{begin(s,e,t){const a=s.player,o=Math.hypot(a.x-e.x,a.z-e.z)||1,n=(a.x-e.x)/o,i=(a.z-e.z)/o,r=We(t.dist,11)*ua(e),l=e.radius*2+.7,c=Hs(s,e,t.windup);return Ja(e,a.x,a.z),s.bus.emit("telegraph",{lane:!0,x:e.x+n*r/2,y:e.y,z:e.z+i*r/2,dirx:n,dirz:i,len:r,w:l,t:c}),{phase:0,t:0,wind:c,dirx:n,dirz:i,left:r,lx:e.x,lz:e.z,stuck:0}},update(s,e,t,a,o){const n=s.player,i=We(t.speed,13);if(a.t+=o,a.phase===0)return dt(e,.16*Math.min(1,a.t/a.wind)),a.t>=a.wind&&(a.phase=1,a.t=0,a.lx=e.x,a.lz=e.z),Xe;if(a.phase===1){dt(e,.5);const r=Math.hypot(e.x-a.lx,e.z-a.lz);return a.t>o*1.5&&r<i*o*.35?a.stuck+=o:a.stuck=0,a.lx=e.x,a.lz=e.z,a.left-=i*o,!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<e.radius+n.radius+.3?(s.combat.hurtHero(e,t.mult,!1,t.element),a.phase=2,a.t=0,Xe):a.left<=0||a.stuck>.08?(s.bus.emit("miss",{target:e,text:"喘不過氣"}),e.ai.stun=We(t.winded,1.4),ps(e),fs):((a.dust=(a.dust??0)-o)<=0&&(a.dust=.07,s.bus.emit("charge:dust",{x:e.x,y:e.y,z:e.z})),{dx:a.dirx*i,dz:a.dirz*i,done:!1})}return dt(e,.5+.5*Math.min(1,a.t/.4)),a.t<.4?Xe:(ps(e),fs)}},cloud:{begin(s,e,t){const a=We(t.r)*ua(e),o=Hs(s,e,t.windup);return eo(s,e.x,e.z,a,o),{t:0,wind:o,r:a,done:!1}},update(s,e,t,a,o){return a.t+=o,a.done?(dt(e,.5+.5*Math.min(1,a.t/.4)),a.t<.4?Xe:(ps(e),fs)):(dt(e,.45*Math.min(1,a.t/a.wind)),a.t>=a.wind&&(a.done=!0,a.t=0,s.hazards.cloud(e,a.r,We(t.life,4),t.mult,We(t.tick,.55),t.element??"poison")),Xe)}},shot:{begin(s,e,t){const a=Hs(s,e,t.windup);return Ja(e,s.player.x,s.player.z),s.bus.emit("telegraph",{x:e.x,y:e.y+.05,z:e.z,r:.9,t:a}),{t:0,wind:a,r:0,done:!1}},update(s,e,t,a,o){const n=s.player;if(a.t+=o,!a.done){if(Ja(e,n.x,n.z),dt(e,.4*Math.min(1,a.t/a.wind)),a.t>=a.wind){a.done=!0,a.t=0;const i=Math.hypot(n.x-e.x,n.z-e.z)||1;if(s.hazards.shot(e,(n.x-e.x)/i,(n.z-e.z)/i,t),e.boss)for(const r of[-.3,.3]){const l=(n.x-e.x)/i,c=(n.z-e.z)/i,h=Math.cos(r),p=Math.sin(r);s.hazards.shot(e,l*h-c*p,c*h+l*p,t)}}return Xe}return dt(e,.5+.5*Math.min(1,a.t/.3)),a.t<.3?Xe:(ps(e),fs)}},slam:{begin(s,e,t){const a=We(t.r)*ua(e),o=Hs(s,e,t.windup);return eo(s,e.x,e.z,a,o),{t:0,wind:o,r:a,done:!1}},update(s,e,t,a,o){const n=s.player,i=We(t.recover,1);return a.t+=o,a.done?(dt(e,Math.min(1,.45+.55*a.t/i)),a.t<i?Xe:(ps(e),fs)):(dt(e,.4*Math.min(1,a.t/a.wind)),a.t>=a.wind&&(a.done=!0,a.t=0,s.bus.emit("slam",{x:e.x,y:e.y,z:e.z,r:a.r,heavy:!0}),!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<a.r?s.combat.hurtHero(e,t.mult,!1,t.element):!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<a.r+3&&s.bus.emit("miss",{target:n,text:"閃避"})),Xe)}},guard:{begin(s,e,t){e.guard=!0;const a=We(t.hold,1.5)*s.settings.telegraphScale;return s.bus.emit("miss",{target:e,text:"防禦中"}),s.bus.emit("guard",{entity:e,t:a}),{t:0,warned:!1,r:We(t.r)*ua(e),snapped:!1}},update(s,e,t,a,o){const n=s.player,i=We(t.hold,1.5)*s.settings.telegraphScale,r=Hs(s,e,t.windup);return a.t+=o,a.snapped?(dt(e,.5+.5*Math.min(1,a.t/.45)),a.t<.45?Xe:(ps(e),fs)):(e.action=3,e.actionDur=1e3,e.actionT=.2,!a.warned&&a.t>=i-r&&(a.warned=!0,eo(s,e.x,e.z,a.r,r)),a.t>=i&&(a.snapped=!0,a.t=0,e.guard=!1,s.bus.emit("slam",{x:e.x,y:e.y,z:e.z,r:a.r}),!n.dead&&Math.hypot(n.x-e.x,n.z-e.z)<a.r&&s.combat.hurtHero(e,t.mult,!1,t.element)),Xe)}}},sh=.8,ah=.6,oh=3.5,nh=6,It=(s,e)=>s.some(t=>t.id===e);function ih(s,e,t=!1){const a=e.statuses;return{vsElite:e.elite,vulnerable:It(a,"vulnerable"),cc:It(a,"stun")||It(a,"freeze"),burning:It(a,"burn"),chilled:It(a,"chill")||It(a,"freeze"),poisoned:It(a,"poison"),bleeding:It(a,"bleed"),marked:It(a,"marked"),close:e.distance<=oh,distant:e.distance>=nh,injured:e.hpFrac<.35,healthy:s.hpFrac>.8,dot:t}}const rh=(s,e)=>Math.min(sh,Math.max(0,s/(s+40+9*e)));function pr(s,e,t,a){const o=t.element,n=ih(s,e,!!t.dot);if(e.isPlayer&&!t.dot&&e.dodge>0&&a.chance(e.dodge))return{amount:0,crit:!1,dodged:!0,blocked:!1,element:o};let i=t.base*s.mainMult*(1+(t.more??0));if(s.totals){const{inc:h,more:p}=Ad(s.totals,Ed(o,t.tags,n));i*=(1+h)*p}if(n.vulnerable&&(i*=1+Yd),s.isPlayer&&n.marked){const h=e.statuses.find(p=>p.id==="marked");i*=1+(h?.potency??.3)}const r=!t.dot&&t.canCrit&&a.chance(s.critChance+(t.critBonus??0));r&&(i*=s.critMult);const l=o==="physical"?rh(e.armor,s.level):Math.min(.7,e.resist[o]??0);i*=(1-l)*e.taken;const c=!t.dot&&e.block>0&&a.chance(e.block);return c&&(i*=ah),{amount:Math.max(1,Math.round(i)),crit:r,dodged:!1,blocked:c,element:o}}const vc={gold:.6,xp:.3},lh={normal:.1},ch={normal:1,elite:4,boss:12,chest:6};function mr(s,e){const t=[],a=kt[e.difficulty],o=e.magicFind*a.find,n=e.def?.gold??[6,12],i=s.int(n[0],n[1])*(1+(e.level-1)*.3)*ch[e.rank]*e.goldFind*(1+vc.gold*e.night);i>=1&&t.push({type:"gold",n:Math.round(i)});let r=0;e.rank==="normal"?r=s.chance(lh.normal*(.7+.3*o))?1:0:e.rank==="elite"?r=1+(s.chance(.5)?1:0):e.rank==="boss"?r=3+(s.chance(.5)?1:0):r=2+(s.chance(.35)?1:0);for(let p=0;p<r;p++){let f=dc(s,{magicFind:o,rank:e.rank,ilvl:e.level});e.rank==="boss"&&p===0&&(f=s.chance(.15)?"unique":"legendary"),(e.rank==="chest"||e.rank==="boss")&&f==="common"&&(f="magic"),t.push({type:"item",item:ta(s,{ilvl:e.level,rarity:f,classId:s.chance(.85)?e.classId:void 0})})}for(const[p,f,[u,m]]of e.def?.mats??[])s.chance(Math.min(1,f*(e.rank==="normal"?1:2.5)))&&t.push({type:"material",id:p,n:s.int(u,m)});const l=e.rank==="boss"?1:e.rank==="elite"?.25:e.rank==="chest"?.15:0;l&&s.chance(l)&&t.push({type:"material",id:s.pick(Gl),n:e.rank==="boss"?s.int(1,2):1});const c=e.rank==="boss"?s.int(6,10):e.rank==="elite"?s.int(2,4):e.rank==="chest"?s.int(3,6):s.chance(.12)?1:0;c>0&&t.push({type:"material",id:"scrap",n:c});const h=e.rank==="boss"?1:e.rank==="elite"||e.rank==="chest"?.5:e.def?.potion??.05;return s.chance(h)&&t.push({type:"potion",n:1}),t}const fa={hit:.03,crit:.06,kill:.07,elder:.13,taken:.05};class _i{game;constructor(e){this.game=e}heroAttacker(){const e=this.game.player,t=e.build.derived;return{level:e.level,totals:e.build.totals,mainMult:t.mainMult,critChance:t.critChance,critMult:t.critMult,hpFrac:e.hp/e.maxHp,isPlayer:!0}}monsterDefender(e,t){return{level:e.level,armor:e.armor,resist:e.def.resist??{},taken:1-e.dr,dodge:0,block:0,statuses:e.statuses,hpFrac:e.hp/e.maxHp,elite:e.elite,isPlayer:!1,distance:t}}monsterAttacker(e){return{level:e.level,totals:null,mainMult:1,critChance:0,critMult:1,hpFrac:e.hp/e.maxHp,isPlayer:!1}}heroDefender(e){const t=this.game.player,a=t.build.derived;return{level:t.level,armor:a.armor,resist:a.resist,taken:a.taken,dodge:a.dodge,block:a.block,statuses:t.statuses,hpFrac:t.hp/t.maxHp,elite:!1,isPlayer:!0,distance:e}}weaponRoll(){const e=this.game.player.build.derived.weapon;return this.game.rng.range(e.min,e.max+1)}heroHit(e,t){const a=this.game,o=a.player;if(!e||e.dead)return null;const n=Math.hypot(e.x-o.x,e.z-o.z),i=t.params;let r=t.more??0;if(i){const u=m=>e.statuses.some(g=>g.id===m);i.moreVsCC&&(u("stun")||u("freeze"))&&(r+=i.moreVsCC),i.moreVsChilled&&(u("chill")||u("freeze"))&&(r+=i.moreVsChilled),i.moreVsVulnerable&&u("vulnerable")&&(r+=i.moreVsVulnerable),i.moreVsBurning&&u("burn")&&(r+=i.moreVsBurning),i.more&&(r+=i.more)}const l=pr(this.heroAttacker(),this.monsterDefender(e,n),{base:t.base,element:t.element,tags:t.tags,canCrit:!0,critBonus:(t.critBonus??0)+(i?.crit??0),more:r},a.rng),c=e.statuses.some(u=>u.id==="chill");this.damage(e,l.amount,o,l.crit,t.element,l.blocked),i&&this.leaveStatuses(e,i,l.amount,c),this.applyOnHitRules(e,t,l.amount);const h=i?.knock??0,p=i?.pull??0;if((h||p)&&!e.dead&&e.ai.state!=="special"&&!e.guard&&!e.affixes.includes("stonehide")&&!e.boss){const u=e.x-t.fromX,m=e.z-t.fromZ,g=Math.hypot(u,m)||1,v=p?-Math.min(6,g*3):h*(l.crit?1.6:1);e.ai.pushX=u/g*v,e.ai.pushZ=m/g*v}const f=o.build.derived;return f.lifeOnHit&&this.healHero(f.lifeOnHit,!0),i?.genPerHit&&this.gain(i.genPerHit),t.noTriggers||(a.skills.fireTriggers("hit",t.skill?.def??null,e,l.amount),l.crit&&a.skills.fireTriggers("crit",t.skill?.def??null,e,l.amount)),e.dead&&!t.noTriggers&&a.skills.fireTriggers("kill",t.skill?.def??null,e,l.amount),l}touch(e,t){e.dead||(e.ai.target=this.game.player,e.ai.provoked=!0,this.leaveStatuses(e,t,0,e.statuses.some(a=>a.id==="chill")))}leaveStatuses(e,t,a,o){if(e.dead)return;const n=this.game.status,i=this.game.rng,r=this.game.player.build.derived.statusDuration;t.stun&&i.chance(t.stunChance??1)&&n.apply(e,"stun",t.stun*r),t.freeze&&n.apply(e,"freeze",t.freeze*r),t.freezeChilled&&o&&n.apply(e,"freeze",t.freezeChilled*r),t.vuln&&i.chance(t.vulnChance??1)&&n.apply(e,"vulnerable",t.vuln*r),t.burn&&n.applyDot(e,"burn",a,t.burn,(t.burnDur??3)*r),t.bleed&&n.applyDot(e,"bleed",a,t.bleed,(t.bleedDur??4)*r),t.poison&&n.applyDot(e,"poison",a,t.poison,(t.poisonDur??4)*r),t.chill&&n.apply(e,"chill",3*r,t.chill),t.slow&&n.apply(e,"slow",(t.slowDur??2)*r,t.slow)}applyOnHitRules(e,t,a){if(e.dead)return;const o=this.game,n=o.player,i=o.status,r=n.build.derived.statusDuration,l=t.skill?.def;for(const c of n.build.onHit)c.skill&&c.skill!==l?.id||c.tag&&!t.tags.includes(c.tag)||o.rng.chance(c.chance)&&(c.status==="burn"||c.status==="bleed"||c.status==="poison"?i.applyDot(e,c.status,a,c.potency,c.duration*r):i.apply(e,c.status,c.duration*r,c.potency,c.stacks));t.tags.includes("melee")&&n.statuses.some(c=>c.id==="brand")&&i.applyDot(e,"burn",a,.5,3*r)}maul(e){const t=this.game,a=t.player;if(!(a.dead||a.invuln>0)){if(Math.hypot(a.x-e.x,a.z-e.z)>e.def.range+e.radius+.55){t.bus.emit("miss",{target:a,text:"閃避"});return}this.hurtHero(e,1)}}hurtHero(e,t=1,a=!1,o="physical"){const n=this.game,i=n.player;if(i.dead)return!1;if(i.invuln>0)return a||n.bus.emit("miss",{target:i,text:"毫髮無傷"}),!1;const r=1+.2*n.stakes.night(),l=pr(this.monsterAttacker(e),this.heroDefender(Math.hypot(i.x-e.x,i.z-e.z)),{base:e.atk*t*r*(.85+n.rng.next()*.3),element:o,tags:[],canCrit:!1},n.rng);if(l.dodged)return a||n.bus.emit("miss",{target:i,text:"閃避"}),!1;this.damage(i,l.amount,e,!1,o,l.blocked),e.affixes.includes("frostbound")&&n.status.apply(i,"chill",2,.3),e.affixes.includes("venomous")&&n.status.apply(i,"poison",4,.25),e.affixes.includes("vampiric")&&(e.hp=Math.min(e.maxHp,e.hp+l.amount*1.5));const c=i.statuses.find(p=>p.id==="thorns"),h=i.build.derived.thorns+(c?l.amount*c.potency:0);return h>0&&!e.dead&&Math.hypot(i.x-e.x,i.z-e.z)<4&&this.damage(e,Math.round(h),i,!1,"physical"),n.skills.fireTriggers("hurt",null,e,l.amount),!0}damage(e,t,a,o,n,i=!1,r=!1){const l=this.game;if(!e.dead){if(e.guard&&(t=Math.max(1,Math.round(t*.2))),e.barrier>0){const c=Math.min(e.barrier,t);e.barrier-=c,t-=c,e.barrier<=0&&(e.statuses=e.statuses.filter(h=>h.id!=="warded"))}if(e.hp=Math.max(0,e.hp-t),r||(e.flash=1),!r&&e.action!==1&&!(e.kind==="monster"&&e.ai.state==="special")&&(e.action=3,e.actionT=0,e.actionDur=.22),l.bus.emit("damage",{target:e,amount:t,crit:o,source:a,element:n,blocked:i,dot:r}),e.kind==="monster"){const c=e.ai;c.target=l.player,c.provoked=!0,e.calmT=0;const h=e.hp<=0;!r&&!e.guard&&l.hold(h?e.elite?fa.elder:fa.kill:o?fa.crit:fa.hit),!r&&(o||h&&e.elite)&&(l.shake(h&&e.elite?.55:.32),l.rumble(h&&e.elite?.6:.3,90)),h&&this.slay(e)}else{const c=e;if(c.calm=0,r)return void(c.hp<=0&&this.fall(c));const h=t>=c.maxHp*.08;h&&l.hold(fa.taken),l.shake(h?.5:.25),l.rumble(h?.7:.35,h?160:80),l.look.hurt=1;const p=c.build.cls.resource.onHurt;p&&this.gain(t/c.maxHp*100*p,!1),c.hp<=0&&this.fall(c)}}}healHero(e,t=!1){const a=this.game.player;if(a.dead||e<=0)return;const o=a.hp;a.hp=Math.min(a.maxHp,a.hp+e*a.build.derived.healing),!t&&a.hp>o&&this.game.bus.emit("heal",{entity:a,amount:a.hp-o})}gain(e,t=!0){const a=this.game.player;a.resource=Math.min(a.build.derived.maxResource,a.resource+e*(t?a.build.derived.genMul:1))}barrierHero(e,t){const a=this.game.player;a.barrier=Math.max(a.barrier,a.maxHp*e*a.build.derived.barrierGen),this.game.status.apply(a,"warded",t,a.barrier)}slay(e){const t=this.game,a=t.player,o=a.char;e.dead=!0,e.deathT=0,a.target===e&&(a.target=null);const n=Math.max(1,Math.round(e.xp*Pd(a.level,e.level)*(1+vc.xp*t.stakes.night())*a.build.derived.xpMul));o.tally.kills++,e.rank==="elite"&&o.tally.elites++,e.rank==="boss"&&o.tally.bosses++,t.bus.emit("monster:died",e);const i=a.build.derived;if(i.lifeOnKill&&this.healHero(i.lifeOnKill,!0),i.resourceOnKill&&this.gain(i.resourceOnKill,!1),e.practice||t.loot.dropFrom(e),this.grantXp(n),t.bounties.onKill(e),t.zones.onKill(e),e.affixes.includes("blazing")&&t.hazards.patch(e,2.2,3,.35,"fire"),e.affixes.includes("splitting")&&e.level>2)for(let r=0;r<2;r++){const l=t.rng.angle(),c=e.x+Math.cos(l)*1.4,h=e.z+Math.sin(l)*1.4;if(!t.world.walkable(c,h))continue;const p=t.spawner.spawnMonster(e.defId,c,h,Math.max(1,e.level-2),{resident:e.resident});p.ai.provoked=!0,p.ai.state="chase",p.ai.target=a}e.affixes.includes("volatile")&&t.hazards.patch(e,3,3.5,.4,"poison")}grantXp(e){const t=this.game,a=t.player.char;if(!(a.level>=ns)){for(a.xp+=e,t.bus.emit("xp",{amount:e});a.level<ns&&a.xp>=To(a.level);)a.xp-=To(a.level),a.level++,t.playerSystem.recompile(!0),t.player.hp=t.player.maxHp,t.player.resource=Math.max(t.player.resource,t.player.build.cls.resource.startFull?t.player.build.derived.maxResource:0),t.bus.emit("levelup",{level:a.level});a.level>=ns&&(a.xp=0)}}fall(e){const t=this.game;e.dead||(e.dead=!0,e.respawn=3.2,e.target=null,e.moveTo=null,e.cast=null,e.dash=null,e.char.tally.deaths++,t.bus.emit("player:died"))}static affixNumbers(e){let t=1,a=1,o=1;for(const n of e){const i=jo[n];i&&(t*=i.speedMul??1,a*=i.cdMul??1,o*=i.taken??1)}return{speed:t,cd:a,taken:o}}}const dh=24,gr=.5,hn={x:0,z:0},hh=.45;class uh{game;constructor(e){this.game=e}update(e){const t=this.game,a=t.player,o=t.monsters,n=t.stakes.night(),i=t.world===t.overworld?dh:60,r=t.settings.telegraphScale*kt[a.char.difficulty].telegraph;for(let l=0;l<o.length;l++){const c=o[l];if(c.flash=Math.max(0,c.flash-e*5),c.dead){c.deathT+=e,c.grow=Math.max(0,1-c.deathT*3.2),c.deathT>.4&&(c.gone=!0);continue}c.grow=Math.min(1,c.grow+e*3);const h=c.ai,p=c.def,f=p.special,u=t.status.stopped(c);c.action&&!u&&(c.actionT+=e/c.actionDur,c.actionT>=1&&(c.action=0));const m=_i.affixNumbers(c.affixes),g=p.speed*m.speed*t.status.speedMul(c)*(h.phase===2?1.25:1);h.cd-=e,h.scd=(h.scd??1+t.rng.next()*2.5)-e;let v=0,x=0;const b=Math.hypot(a.x-c.x,a.z-c.z),y=Math.hypot(c.x-h.hx,c.z-h.hz),k=!a.dead&&!a.safe;if(this.affixes(c,e,b),u)(h.state==="special"||h.state==="attack")&&(h.state="chase",h.sp=void 0,c.guard=!1,c.lift=0,c.action=0);else if(h.stun>0)h.stun-=e;else if(h.state==="idle"){if(h.timer-=e,h.timer<=0&&(h.timer=2+t.rng.next()*5,t.rng.chance(.7))){const O=t.rng.angle(),G=1.5+t.rng.next()*5;h.gx=h.hx+Math.cos(O)*G,h.gz=h.hz+Math.sin(O)*G,h.going=!0}if(h.going){const O=Math.hypot(h.gx-c.x,h.gz-c.z);O<.3?h.going=!1:(v=(h.gx-c.x)/O*g*.4,x=(h.gz-c.z)/O*g*.4)}const F=p.aggro>0&&b<p.aggro*(c.elite?1.3:1)*(1+hh*n)*(c.resident?1.6:1);k&&(F||h.provoked)&&(h.state="chase",h.target=a,t.bus.emit("monster:alert",c))}else if(h.state==="chase"){const F=p.range+c.radius*.5;if(!k||y>i)h.state="home",h.provoked=!1;else if(p.keep&&b<p.keep[1]){const O=b<p.keep[0]?-.75:0,G=(c.id%2?1:-1)*.35;v=((a.x-c.x)*O-(a.z-c.z)*G)/b*g,x=((a.z-c.z)*O+(a.x-c.x)*G)/b*g}else b>F*.9&&(v=(a.x-c.x)/b*g,x=(a.z-c.z)/b*g);f&&h.state==="chase"&&h.scd<=0&&b>=f.min&&b<=f.max&&(!f.below||c.hp<c.maxHp*f.below)?(h.state="special",h.sp=fr[f.kind].begin(t,c,f),t.bus.emit("monster:special",c)):b<=F&&h.cd<=0&&h.state==="chase"&&(h.state="attack",h.struck=!1,c.action=1,c.actionT=0,c.actionDur=p.attackTime*r,t.bus.emit("telegraph",{x:c.x,y:c.y,z:c.z,r:p.range+c.radius+.4,t:p.attackTime*r*gr})),c.yaw=Vs(c.yaw,st(a.x-c.x,a.z-c.z),9,e)}else if(h.state==="attack")!h.struck&&c.actionT>=gr&&(h.struck=!0,t.combat.maul(c),t.bus.emit("monster:strike",c)),c.action!==1&&(h.state="chase",h.cd=p.cooldown*m.cd*(.8+t.rng.next()*.4));else if(h.state==="special"&&f){const F=fr[f.kind].update(t,c,f,h.sp,e);v=F.dx,x=F.dz,F.done&&(h.state="chase",h.sp=void 0,h.scd=f.every*(c.boss?.45:c.elite?.6:1)*(h.phase===2?.7:1)*(.85+t.rng.next()*.3),h.cd=Math.max(h.cd,.6))}else h.state==="home"&&(c.hp=Math.min(c.maxHp,c.hp+c.maxHp*.25*e),y<1.2?(h.state="idle",h.timer=1):(v=(h.hx-c.x)/y*g,x=(h.hz-c.z)/y*g));if(h.pushX||h.pushZ){v+=h.pushX,x+=h.pushZ;const F=Math.exp(-9*e);h.pushX*=F,h.pushZ*=F,Math.abs(h.pushX)+Math.abs(h.pushZ)<.05&&(h.pushX=h.pushZ=0)}for(let F=0;F<o.length;F++){const O=o[F];if(O===c||O.dead)continue;const G=c.x-O.x,ge=c.z-O.z,ze=Math.hypot(G,ge),X=c.radius+O.radius;ze<X&&ze>.001&&(v+=G/ze*(X-ze)*4,x+=ge/ze*(X-ze)*4)}const _=c.radius+a.radius;b<_&&b>.001&&!a.dead&&(v+=(c.x-a.x)/b*(_-b)*6,x+=(c.z-a.z)/b*(_-b)*6);const z=c.x,E=c.z;(v||x)&&(t.world.moveCircle(c.x,c.z,v*e,x*e,c.radius,hn),c.x=hn.x,c.z=hn.z);const I=Math.hypot(c.x-z,c.z-E);h.state!=="chase"&&h.state!=="attack"&&h.state!=="special"&&I>1e-4&&!h.pushX&&(c.yaw=Vs(c.yaw,st(c.x-z,c.z-E),8,e)),c.walk+=I*p.stride,c.move=_t(c.move,Math.min(1,I/Math.max(e,1e-4)/(p.speed*.5)),10,e),c.lift||(c.y=_t(c.y,t.world.surface(c.x,c.z),18,e))}}affixes(e,t,a){const o=this.game,n=e.ai;if(e.affixes.length){if(n.affixT=(n.affixT??2)-t,n.affixT<=0){n.affixT=3.5;const i=n.state==="chase"||n.state==="attack"||n.state==="special";e.affixes.includes("blazing")&&i&&a<14&&o.hazards.patch(e,1.6,4,.3,"fire"),e.affixes.includes("warded")&&e.barrier<=0&&e.calmT!==void 0&&e.calmT>6&&(e.barrier=e.maxHp*.3)}e.calmT=(e.calmT??0)+t}if(e.affixes.includes("blinking")&&(n.blinkT=(n.blinkT??4)-t,n.blinkT<=0&&n.state==="chase"&&a>7)){n.blinkT=6;const i=o.player,r=o.rng.angle(),l=i.x+Math.cos(r)*3,c=i.z+Math.sin(r)*3;o.world.walkable(l,c)&&(e.x=l,e.z=c,e.y=o.world.surface(l,c),o.shake(.15))}if(e.boss&&!n.mid&&e.hp<e.maxHp*.75)switch(n.mid=!0,o.bus.emit("miss",{target:e,text:"怒吼"}),o.shake(.4),e.def.special.kind){case"charge":o.hazards.patch(e,4.2,5,.4,"fire"),o.bus.emit("log",{text:`<em>${e.name}</em>周身燃起烈火!`});break;case"shot":{const i=o.rng.angle(),r=o.player,l=r.x+Math.cos(i)*3,c=r.z+Math.sin(i)*3;o.world.walkable(l,c)&&(e.x=l,e.z=c,e.y=o.world.surface(l,c)),o.bus.emit("log",{text:`<em>${e.name}</em>瞬間出現在你身邊!`});break}case"cloud":o.hazards.patch(e,4.6,6,.45,"poison"),o.bus.emit("log",{text:`<em>${e.name}</em>吐出一大片毒霧!`});break;default:e.barrier=Math.max(e.barrier,e.maxHp*.2),o.bus.emit("log",{text:`<em>${e.name}</em>披上了一層護盾!`})}e.boss&&n.phase!==2&&e.hp<e.maxHp*.5&&(n.phase=2,o.bus.emit("miss",{target:e,text:"狂怒"}),o.bus.emit("log",{text:`<em>${e.name}</em>呼叫了援軍!`}),o.shake(.6),o.spawner.summonAround(e,3))}}const gt=(s,e,t,a)=>s.game.monsters.filter(o=>!o.dead&&Math.hypot(o.x-e,o.z-t)<a+o.radius);function un(s,e,t){const a=s.game,o=a.player,n=e.P,i=e.aim,r=n.reach??1.9,l=n.arc??.3,c=Math.max(1,Math.round(n.targets??1)),h=[];for(const p of a.monsters){if(p.dead)continue;const f=p.x-o.x,u=p.z-o.z,m=Math.hypot(f,u);m>r+p.radius||m>.6&&(f*i.dirX+u*i.dirZ)/m<l||h.push({m:p,d:p===i.target?-1:m})}h.sort((p,f)=>p.d-f.d);for(const p of h.slice(0,c))s.hit(e,p.m,"coef",t)}const Ns={melee:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=o.shock?te.CYAN:e.def.element==="physical"?o.heavy?ne.GOLD:ne.WHITE:et[e.def.element];a.yaw=st(e.aim.dirX,e.aim.dirZ),o.shock&&(t.fx.shock(a.x,a.y,a.z,o.reach??3,te.CYAN,.4),t.fx.muzzle(a,te.CYAN,!0),t.fx.bits(a.x,a.y+.6,a.z,12,te.CYAN,6),t.bus.emit("slam",{x:a.x,y:a.y,z:a.z,r:o.reach??3,heavy:!0,color:te.CYAN})),t.bus.emit("swing",{entity:a,radius:(o.reach??1.9)*(o.arc!==void 0&&o.arc<-.5?1.05:1),color:n,heavy:!!o.heavy}),o.heavy&&t.shake(.3);const i=Math.max(1,Math.round(o.hits??1));un(s,e,1);for(let r=1;r<i;r++)s.later(.09*r,()=>{t.bus.emit("swing",{entity:a,radius:(o.reach??1.9)*.9,color:n}),un(s,e,1)});o.echo&&s.later(.22,()=>{t.bus.emit("swing",{entity:a,radius:o.reach??1.9,color:ne.GOLD,heavy:!0}),un(s,e,o.echo)})}},projectile:{fire(s,e){const t=s.game.player,a=e.P,o=Math.max(1,Math.round(a.count??1)),n=a.spread??.13,i=r=>{const l=a.laser?s.game.fx.muzzle(t,te.CYAN,o>3):null;for(let c=0;c<o;c++){const h=(c-(o-1)/2)*n,p=Math.cos(h),f=Math.sin(h),u=e.aim.dirX*p-e.aim.dirZ*f,m=e.aim.dirZ*p+e.aim.dirX*f;l?s.launch(e,l[0],l[2],u,m,{mult:r,y:l[1]}):s.launch(e,t.x+u*.6,t.z+m*.6,u,m,{mult:r})}};i(1),a.echo&&s.later(.25,()=>i(a.echo))},onShotHit(s,e,t){const a=s.game,o=e.ctx,n=o.P;if(s.hit(o,t,"coef",e.mult,e.x-e.vx*.05,e.z-e.vz*.05,e.plain),n.laser&&!e.plain&&a.fx.bits(e.x,e.y,e.z,3,te.CYAN,3),n.explode&&!e.plain){a.bus.emit("blast",{x:e.x,y:e.y-.6,z:e.z,r:n.explode,element:o.def.element});for(const i of gt(s,e.x,e.z,n.explode))i!==t&&s.hit(o,i,"explodeCoef",e.mult,e.x,e.z)}if(n.chain&&!e.plain){let i=t;const r=new Set([t.id]);for(let l=0;l<Math.round(n.chain);l++){const c=a.monsters.filter(p=>!p.dead&&!r.has(p.id)&&Math.hypot(p.x-i.x,p.z-i.z)<6).sort((p,f)=>Math.hypot(p.x-i.x,p.z-i.z)-Math.hypot(f.x-i.x,f.z-i.z))[0];if(!c)break;r.add(c.id);const h=i;s.later(.06*(l+1),()=>{n.laser&&a.fx.laser(h.x,h.y+.9,h.z,c.x,c.y+.9,c.z,te.CYAN,.3,.3,"arc"),a.bus.emit("chain",{from:{x:h.x,y:h.y+.9,z:h.z},to:{x:c.x,y:c.y+.9,z:c.z},element:o.def.element}),s.hit(o,c,"coef",e.mult*.7,h.x,h.z)}),i=c}}}},nova:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=o.radius??3,i=r=>{t.fx.nova(a.x,a.y,a.z,n,o.glitch?te.MAGENTA:e.def.element==="physical"?ne.WHITE:et[e.def.element]),o.glitch&&t.fx.glitch(a.x,a.y,a.z,n),e.def.tags.includes("melee")&&t.bus.emit("swing",{entity:a,radius:n,color:ne.GOLD,heavy:!0}),o.heavy&&t.shake(.4);for(const l of gt(s,a.x,a.z,n))s.hit(e,l,"coef",r),o.glitch&&t.fx.bits(l.x,l.y+l.height*.6,l.z,4,te.MAGENTA,3)};i(1),o.echo&&s.later(.35,()=>i(o.echo)),o.barrierPct&&t.combat.barrierHero(o.barrierPct,o.barrierDur??5),o.hasteSelf&&t.status.apply(a,"haste",o.hasteDur??3,o.hasteSelf)}},blast:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=e.aim,i=Math.max(1,Math.round(o.count??1)),r=o.scatter??0,l=o.radius??3,c=e.def.targeting==="self";for(let h=0;h<i;h++){let p=c?a.x:n.x,f=c?a.z:n.z;if(r&&(h>0||c)){const x=t.rng.angle(),b=r*(.35+.65*t.rng.next());p+=Math.cos(x)*b,f+=Math.sin(x)*b}const u=(o.delay??.5)+(o.stagger??0)*h,m=t.world.surface(p,f),g=e.def.element==="physical"?ne.WHITE:et[e.def.element];if(o.orbital){t.fx.spawn("sigil",p,m+.1,f,{size:l*1.1,life:u+.25,color:te.CYAN,ground:!0}),t.fx.laser(p,m+18,f,p,m,f,te.CYAN,o.orbital>1?.14:.05,u,"laser"),s.blasts.push({x:p,z:f,r:l,t:0,delay:u,ctx:e,mult:1,echo:!!o.echo,fall:null});continue}t.fx.spawn("zone",p,m+.08,f,{size:l,life:u,color:g,ground:!0,alpha:.9});const v=e.def.element==="fire"||e.def.icon==="meteor"?t.fx.spawn("orb",p,m+9,f,{size:.5+l*.18,color:e.def.element==="physical"?ne.DUST:g,hold:!0}):null;s.blasts.push({x:p,z:f,r:l,t:0,delay:u,ctx:e,mult:1,echo:!!o.echo,fall:v})}},land(s,e){const t=s.game,a=e.ctx.P,o=t.world.surface(e.x,e.z);a.orbital&&t.fx.pillar(e.x,o,e.z,e.r,te.CYAN,a.orbital>1&&e.mult>=1),t.bus.emit("blast",{x:e.x,y:o,z:e.z,r:e.r,element:e.ctx.def.element,heavy:!!a.heavy}),t.rumble(.5,120);for(const n of gt(s,e.x,e.z,e.r))s.hit(e.ctx,n,"coef",e.mult,e.x,e.z);if(a.zoneDur){const n=a.zoneFire||e.ctx.def.element==="fire";s.zones.push({x:e.x,z:e.z,r:e.r,left:a.zoneDur,tick:.5,next:.5,ctx:e.ctx,coef:a.zoneCoef?1:0,follow:!1,slow:a.zoneSlow??0,volley:!1,element:n?"fire":e.ctx.def.element,particle:t.fx.spawn("cloud",e.x,o+.12,e.z,{size:e.r,life:a.zoneDur,color:n?ne.FLAME:ne.DUST,ground:!0})})}e.echo&&s.blasts.push({x:e.x,z:e.z,r:e.r,t:0,delay:.6,ctx:e.ctx,mult:a.echo,echo:!1})}},zone:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=!!o.follow||e.def.targeting==="self",i=n?a.x:e.aim.x,r=n?a.z:e.aim.z,l=o.radius??4,c=e.def.element==="physical"?ne.WHITE:et[e.def.element],h=t.world.surface(i,r),p=o.duration??4,f=o.drones?Array.from({length:Math.round(o.drones)},(u,m)=>{const g=t.fx.dronePos(m,Math.round(o.drones),a);return t.fx.bits(g[0],g[1],g[2],4,te.CYAN,2),t.fx.spawn("orb",g[0],g[1],g[2],{size:.26,color:te.CYAN,hold:!0})}).filter(u=>u!==null):void 0;o.drones&&t.fx.shock(a.x,a.y,a.z,2.4,te.CYAN,.4),o.pull&&(t.fx.shock(i,h,r,l,te.VOID,.5),t.shake(.3)),s.zones.push({x:i,z:r,r:l,left:p,tick:o.tick??.5,next:.05,ctx:e,coef:1,follow:n,slow:0,volley:!!o.volley,element:e.def.element,drones:f,shot:0,particle:o.pull?t.fx.vortex(i,h,r,l,p):o.volley?null:t.fx.spawn("cloud",i,h+.12,r,{size:l,life:p,color:c,ground:!0,hold:!1})})},tick(s,e){const t=s.game,a=t.player;if(e.volley){const i=gt(s,e.x,e.z,e.r);if(!i.length)return;const r=i[Math.floor(t.rng.next()*i.length)];if(e.drones?.length){const p=(e.shot=(e.shot??0)+1)%e.drones.length,f=t.fx.dronePos(p,e.drones.length,a),u=r.x-f[0],m=r.z-f[2],g=Math.hypot(u,m)||1;t.fx.spawn("burst",f[0],f[1],f[2],{size:.3,life:.12,color:te.CYAN,rot:t.rng.angle()}),s.launch(e.ctx,f[0],f[2],u/g,m/g,{y:f[1]-.45});return}const l=r.x-a.x,c=r.z-a.z,h=Math.hypot(l,c)||1;s.launch(e.ctx,a.x+l/h*.6,a.z+c/h*.6,l/h,c/h);return}const o=t.world.surface(e.x,e.z),n=e.ctx.P.pull??0;if(n){for(const i of gt(s,e.x,e.z,e.r)){const r=e.x-i.x,l=e.z-i.z,c=Math.hypot(r,l);if(c>.5){const h=Math.min(c-.45,n*e.tick);i.x+=r/c*h,i.z+=l/c*h}}t.fx.suck(e.x,o,e.z,e.r)}for(let i=0;i<3;i++){const r=t.rng.angle(),l=e.r*Math.sqrt(t.rng.next()),c=et[e.element];e.element==="frost"?t.fx.spawn("mote",e.x+Math.cos(r)*l,o+2.2,e.z+Math.sin(r)*l,{size:.08,life:.7,color:ne.WHITE,vy:-3}):e.element==="fire"?t.fx.spawn("spark",e.x+Math.cos(r)*l,o+.3,e.z+Math.sin(r)*l,{size:.2,life:.5,color:c,vy:2}):e.coef&&t.fx.spawn("spark",e.x+Math.cos(r)*l,o+1.5,e.z+Math.sin(r)*l,{size:.16,life:.25,color:c,vy:-8})}for(const i of gt(s,e.x,e.z,e.r))e.coef&&s.hit(e.ctx,i,e.ctx.P.zoneCoef&&e.ctx.def.behavior!=="zone"?"zoneCoef":"coef",1,e.x,e.z,e.ctx.def.behavior!=="zone"),e.slow&&t.status.apply(i,"slow",.6,e.slow),e.element==="fire"&&e.ctx.def.behavior!=="zone"&&t.status.apply(i,"burn",1.5,t.player.build.derived.weapon.max*.3)},end(s,e){const t=s.game,a=e.ctx.P;for(const n of e.drones??[])t.fx.bits(n.x,n.y,n.z,4,te.CYAN,2),t.fx.release(n);if(!a.implode)return;const o=t.world.surface(e.x,e.z);t.fx.implode(e.x,o,e.z,e.r),t.bus.emit("blast",{x:e.x,y:o,z:e.z,r:e.r,element:e.ctx.def.element,heavy:!0});for(const n of gt(s,e.x,e.z,e.r))s.hit(e.ctx,n,"implodeCoef",1,e.x,e.z)}},dash:{instant:!0,fire(s,e){const t=s.game,a=t.player,o=e.P,n=o.distance??6,i=o.speed??26;a.dash={x:e.aim.dirX,z:e.aim.dirZ,speed:i,t:n/i,skill:e.def.id,hit:new Set,coef:o.coef??0,width:o.width??1.2},s.dashCtx=e,a.moveTo=null,t.bus.emit("dash",{x:a.x,y:a.y,z:a.z}),o.zoneDur&&s.zones.push({x:a.x,z:a.z,r:o.radius??2.2,left:o.zoneDur,tick:.4,next:.05,ctx:e,coef:0,follow:!1,slow:o.zoneSlow??.4,volley:!1,element:"physical",particle:t.fx.spawn("cloud",a.x,a.y+.12,a.z,{size:o.radius??2.2,life:o.zoneDur,color:ne.DUST,ground:!0})})}},leap:{instant:!0,fire(s,e){const t=s.game,a=t.player,o=e.P,n=e.aim.x-a.x,i=e.aim.z-a.z,r=Math.min(o.distance??8,Math.hypot(n,i)),l=o.air??.5;o.pillar&&(t.fx.shock(a.x,a.y,a.z,2,te.CYAN,.35),t.fx.bits(a.x,a.y+.9,a.z,14,te.CYAN,4),t.fx.laser(a.x,a.y+.9,a.z,a.x+n/(Math.hypot(n,i)||1)*r,a.y+.9,a.z+i/(Math.hypot(n,i)||1)*r,te.CYAN,.22,l+.1,"arc"));const c=Math.hypot(n,i)||1;a.dash={x:n/c,z:i/c,speed:r/l,t:l,skill:e.def.id,leap:!0,total:l},a.invuln=Math.max(a.invuln,l+.05),s.dashCtx=e,s.onDashEnd=()=>{const h=t.world.surface(a.x,a.z);o.pillar&&t.fx.pillar(a.x,h,a.z,o.radius??2.6,te.CYAN),t.bus.emit("blast",{x:a.x,y:h,z:a.z,r:o.radius??2.6,element:e.def.element,heavy:!0}),t.bus.emit("slam",{x:a.x,y:h,z:a.z,r:o.radius??2.6,heavy:!0});for(const p of gt(s,a.x,a.z,o.radius??2.6))s.hit(e,p,"coef",1,a.x,a.z);o.zoneDur&&s.zones.push({x:a.x,z:a.z,r:o.radius??2.6,left:o.zoneDur,tick:.5,next:.5,ctx:e,coef:1,follow:!1,slow:0,volley:!1,element:"fire",particle:t.fx.spawn("cloud",a.x,h+.12,a.z,{size:o.radius??2.6,life:o.zoneDur,color:ne.FLAME,ground:!0})})}}},buff:{fire(s,e){const t=s.game,a=t.player,o=e.P;e.def.status&&t.status.apply(a,e.def.status,o.duration??6,o.potency??0),o.sigil&&t.fx.overclock(a,o.duration??6),t.fx.nova(a.x,a.y,a.z,e.def.tags.includes("shout")?4:2,e.def.element==="physical"?ne.GOLD:et[e.def.element]),e.def.tags.includes("shout")&&t.bus.emit("slam",{x:a.x,y:a.y,z:a.z,r:4,color:ne.GOLD})}},heal:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=o.duration??3;t.status.apply(a,"mending",n,a.maxHp*(o.pct??.3)/n),t.bus.emit("heal",{entity:a})}},barrier:{fire(s,e){const t=s.game,a=t.player,o=e.P;if(t.combat.barrierHero(o.pct??.25,o.duration??5),t.fx.nova(a.x,a.y,a.z,o.hex?o.radius??1.8:1.8,o.hex?te.CYAN:ne.SKY),o.hex&&t.fx.hexShield(a,o.duration??5),o.coef)for(const n of gt(s,a.x,a.z,o.radius??3))s.hit(e,n,"coef",1,a.x,a.z);t.bus.emit("heal",{entity:a,focus:!0})}},chain:{fire(s,e){const t=s.game,a=t.player,o=e.P;let n=e.aim.target&&!e.aim.target.dead?e.aim.target:null;if(n||(n=gt(s,e.aim.x,e.aim.z,4).sort((f,u)=>Math.hypot(f.x-e.aim.x,f.z-e.aim.z)-Math.hypot(u.x-e.aim.x,u.z-e.aim.z))[0]??null),!n||Math.hypot(n.x-a.x,n.z-a.z)>e.def.range+2){t.bus.emit("chain",{from:{x:a.x,y:a.y+1.2,z:a.z},to:{x:e.aim.x,y:t.world.surface(e.aim.x,e.aim.z)+.5,z:e.aim.z},element:e.def.element});return}const i=new Set;let r={x:a.x,y:a.y+1.2,z:a.z},l=1,c=n;const h=Math.round(o.jumps??4),p=o.jumpRange??6;for(let f=0;f<=h&&c;f++){const u=c,m=r,g=l;i.add(u.id),s.later(.05*f,()=>{u.dead||(o.arcs&&(t.fx.laser(m.x,m.y,m.z,u.x,u.y+.9,u.z,te.CYAN,.42,.34,"arc"),t.fx.bits(u.x,u.y+.9,u.z,4,te.CYAN,3)),t.bus.emit("chain",{from:m,to:{x:u.x,y:u.y+.9,z:u.z},element:e.def.element}),s.hit(e,u,"coef",g,m.x,m.z))}),r={x:u.x,y:u.y+.9,z:u.z},l*=o.falloff??.9,c=t.monsters.filter(v=>!v.dead&&!i.has(v.id)&&Math.hypot(v.x-u.x,v.z-u.z)<p).sort((v,x)=>Math.hypot(v.x-u.x,v.z-u.z)-Math.hypot(x.x-u.x,x.z-u.z))[0]??null}}},trap:{fire(s,e){const t=s.game,a=e.P,o=e.aim.x,n=e.aim.z;s.traps.push({x:o,z:n,r:a.radius??2.4,arm:a.arm??.6,left:a.duration??15,ctx:e,particle:t.fx.spawn("mark",o,t.world.surface(o,n)+.1,n,{size:(a.radius??2.4)*.7,color:ne.INK,ground:!0,hold:!0,alpha:1})})},spring(s,e){const t=s.game,a=t.world.surface(e.x,e.z);t.bus.emit("blast",{x:e.x,y:a,z:e.z,r:e.r,element:e.ctx.def.element}),t.bus.emit("slam",{x:e.x,y:a,z:e.z,r:e.r});for(const o of gt(s,e.x,e.z,e.r))s.hit(e.ctx,o,"coef",1,e.x,e.z)}},mark:{fire(s,e){const t=s.game,a=e.P,o=e.aim.target;if(!o||o.dead)return;const n=a.radius?gt(s,o.x,o.z,a.radius):[o];for(const i of n)t.status.apply(i,"marked",a.duration??8,a.potency??.3),t.fx.spawn("mark",i.x,i.y+.1,i.z,{size:i.radius*2.6,life:a.duration??8,color:ne.INK,ground:!0,follow:i,dy:.1});t.bus.emit("chain",{from:{x:t.player.x,y:t.player.y+1.2,z:t.player.z},to:{x:o.x,y:o.y+.9,z:o.z},element:"shadow"})}},beam:{fire(s,e){const t=s.game,a=t.player,o=e.P,n=o.length??e.def.range,i=o.width??1,r=Math.max(1,Math.round(o.heads??1)),l=Math.max(1,Math.round(o.ticks??1)),c=o.gap??.1,h=e.aim.dirX,p=e.aim.dirZ;a.yaw=st(h,p);const f=u=>{if(a.dead)return;const m=t.fx.muzzleOf(a);for(let g=0;g<r;g++){const v=(g-(r-1)/2)*.26,x=Math.cos(v),b=Math.sin(v),y=h*x-p*b,k=p*x+h*b,_=m[0]+y*n,z=m[2]+k*n;t.fx.laser(m[0],m[1],m[2],_,m[1]-.15,z,te.CYAN,i*.62,c*1.8+.14),u===0&&t.fx.laser(m[0],m[1],m[2],_,m[1]-.15,z,te.WHITE,i*.22,l*c+.12);for(let E=1;E<=3;E++)t.fx.light(m[0]+y*n*E/4,m[1],m[2]+k*n*E/4,5,c+.05);for(const E of t.monsters){if(E.dead)continue;const I=E.x-m[0],F=E.z-m[2],O=I*y+F*k;O<-E.radius||O>n+E.radius||Math.abs(I*k-F*y)>i+E.radius||(s.hit(e,E,"coef",1,m[0],m[2]),u===0&&t.fx.bits(E.x,E.y+E.height*.6,E.z,4,te.CYAN,4))}}t.fx.muzzle(a,te.CYAN,!0),t.shake(.16)};f(0);for(let u=1;u<l;u++)s.later(u*c,()=>f(u))}}},fh=.3,ms={distance:4.2,speed:22,invuln:.32,cooldown:4};class ph{game;shots=[];blasts=[];zones=[];traps=[];buffered=null;timers=[];stuck=[];dashCtx=null;onDashEnd=null;icd=new Map;lastDeny="";denyTimer=0;constructor(e){this.game=e}reset(){for(const e of this.shots)this.game.fx.release(e.particle);for(const e of this.zones){this.game.fx.release(e.particle);for(const t of e.drones??[])this.game.fx.release(t)}for(const e of this.traps)this.game.fx.release(e.particle);this.shots=[],this.blasts=[],this.zones=[],this.traps=[],this.stuck=[],this.buffered=null,this.timers=[],this.dashCtx=null,this.onDashEnd=null,this.icd.clear()}later(e,t){this.timers.push({t:e,fn:t})}dashEnded(){const e=this.onDashEnd;this.onDashEnd=null,this.dashCtx=null,e?.()}skillInSlot(e){const t=this.game.player.char.bar[e];return t&&this.game.player.build.skills.get(t)||null}cooldown(e){const t=this.game.player,a=t.cooldowns[e]??0,o=t.build.skills.get(e)?.params.cooldown??0;return{left:a,frac:o>0?Math.min(1,a/o):0}}canAfford(e){return(e.params.cost??0)<=this.game.player.resource+1e-6}useSlot(e,t={}){const a=this.game,o=a.player,n=this.skillInSlot(e);return n?o.cast&&o.cast.t<o.cast.hitAt?(this.buffered={slot:e,left:fh},!1):this.cast(n,t.target??null,t.quiet):!1}cast(e,t,a=!1){const o=this.game,n=o.player,i=e.params,r=e.def;if(n.dead||o.status.stopped(n)||n.dash||(n.cooldowns[r.id]??0)>0)return!1;if(!this.canAfford(e))return a||this.deny(`${n.build.cls.resource.name}不足。`),!1;const l=this.aim(r,t);n.resource-=i.cost??0,i.generate&&o.combat.gain(i.generate),i.cooldown&&(n.cooldowns[r.id]=i.cooldown),n.calm=Math.min(n.calm,2),n.moveTo=null;let c=0,h=0;for(const x of n.statuses){const b=La[x.id].castBonus;!b||x.left<=0||x.stacks<=0||b.tag&&!r.tags.includes(b.tag)||!b.tag&&!r.tags.some(y=>y==="melee"||y==="ranged"||y==="area"||y==="projectile")||(c+=b.more??0,h+=b.crit??0,b.consume&&o.status.consume(x))}const p={skill:e,def:r,P:i,aim:l,more:c,critBonus:h};(r.targeting!=="self"||r.behavior==="nova")&&(n.yaw=st(l.dirX,l.dirZ));const f=r.category==="basic",u=n.build.derived.attackSpeed*(f?n.build.derived.weapon.speed/1.2:1),m=(i.castTime??.4)/Math.max(.3,u);n.action=r.anim==="swing"?1:r.anim==="lunge"?4:r.anim==="shoot"?5:2,n.actionT=0,n.actionDur=m;const g=Ns[r.behavior],v=g.instant?0:m*(i.hitAt??(r.anim==="shoot"?.56:.45));if(n.cast={skill:r.id,t:0,dur:m,hitAt:v,fire:()=>g.fire(this,p)},i.invuln&&(n.invuln=Math.max(n.invuln,i.invuln)),v<=0){const x=n.cast.fire;n.cast.fire=null,x?.()}return o.bus.emit("skill",{id:r.id,element:r.element,behavior:r.behavior,category:r.category}),o.bus.emit("cast",{id:r.id,element:r.element,behavior:r.behavior,category:r.category,x:n.x,y:n.y,z:n.z}),this.fireTriggers("cast",r,null,0),!0}evade(e,t){const a=this.game,o=a.player;if(o.dead||o.evadeCd>0||o.dash||a.status.stopped(o))return!1;let n=e??0,i=t??0;!n&&!i&&([n,i]=nn(o.yaw));const r=Math.hypot(n,i)||1;return n/=r,i/=r,o.cast=null,o.dash={x:n,z:i,speed:ms.speed,t:ms.distance/ms.speed},o.invuln=Math.max(o.invuln,ms.invuln),o.evadeCd=ms.cooldown,o.yaw=st(n,i),o.action=4,o.actionT=0,o.actionDur=ms.distance/ms.speed+.05,o.moveTo=null,a.bus.emit("evade",{x:o.x,y:o.y,z:o.z}),this.fireTriggers("cast",{id:"evade",tags:["mobility","movement"]},null,0),!0}deny(e){this.lastDeny===e&&this.denyTimer>0||(this.lastDeny=e,this.denyTimer=1.5,this.game.bus.emit("log",{text:e}),this.game.bus.emit("deny"))}aim(e,t){const a=this.game,o=a.player;let n=null;const i=f=>!!f&&!f.dead&&!f.gone;i(t)?n=t:o.target&&o.target.kind==="monster"&&i(o.target)&&(n=o.target);let r,l;if(n)r=n.x,l=n.z;else if(a.controls.ground&&a.input.lastDevice==="mouse")r=a.controls.ground.x,l=a.controls.ground.z;else{const f=this.assistTarget(e.range>0?Math.max(8,e.range):11);f&&(n=f,r=f.x,l=f.z)}let c=(r??o.x)-o.x,h=(l??o.z)-o.z,p=Math.hypot(c,h);return p<.2&&([c,h]=nn(o.yaw),p=1,r=o.x+c*3,l=o.z+h*3),e.targeting==="ground"&&e.range>0&&p>e.range&&(r=o.x+c/p*e.range,l=o.z+h/p*e.range),{x:r,z:l,dirX:c/p,dirZ:h/p,target:n}}assistTarget(e){const t=this.game,a=t.player,o=t.settings.aimAssist;if(o<=0)return t.entities.nearest("monster",a.x,a.z,e*.6);const n=a.intent;let i,r;if(n.moveX||n.moveZ){const h=Math.hypot(n.moveX,n.moveZ);i=n.moveX/h,r=n.moveZ/h}else[i,r]=nn(a.yaw);let l=null,c=-1e9;for(const h of t.monsters){if(h.dead)continue;const p=h.x-a.x,f=h.z-a.z,u=Math.hypot(p,f);if(u>e)continue;const m=u>.01?(p*i+f*r)/u:1,g=-u/e+m*o;g>c&&(c=g,l=h)}return l}fireTriggers(e,t,a,o){const n=this.game,i=n.player;for(const r of i.build.triggers)r.on===e&&(r.skill&&r.skill!==t?.id||r.tag&&!t?.tags.includes(r.tag)||r.when&&!i.build.when[r.when]&&!this.whenNow(r)||(this.icd.get(r.id)??0)>n.time||r.chance<1&&!n.rng.chance(r.chance)||(r.icd&&this.icd.set(r.id,n.time+r.icd),this.runActions(r,t,a,o)))}whenNow(e){const t=this.game.player;switch(e.when){case"injured":return t.hp<t.maxHp*.35;case"healthy":return t.hp>t.maxHp*.8;case"barrier":return t.barrier>0;case"resourceHigh":return t.resource>=t.build.derived.maxResource*.5;case"resourceLow":return t.resource<t.build.derived.maxResource*.25;default:return!0}}runActions(e,t,a,o){const n=this.game,i=n.player;for(const r of e.actions)switch(r.do){case"status":r.to==="self"?n.status.apply(i,r.status,r.duration,r.potency??0,r.stacks??1):a&&!a.dead&&n.status.apply(a,r.status,r.duration,r.potency??0,r.stacks??1);break;case"resource":n.combat.gain(r.amount,!1);break;case"heal":n.combat.healHero(i.maxHp*r.pct,r.pct<.05);break;case"barrier":n.combat.barrierHero(r.pct,r.duration);break;case"refund":{const l=t&&i.build.skills.get(t.id);l?.params.cost&&(i.resource=Math.min(i.build.derived.maxResource,i.resource+l.params.cost),n.bus.emit("miss",{target:i,text:"滿溢"}));break}case"cooldowns":for(const l in i.cooldowns)i.cooldowns[l]=Math.max(0,i.cooldowns[l]-r.seconds);break;case"explode":{const l=a??i,c=n.world.surface(l.x,l.z);n.bus.emit("blast",{x:l.x,y:c,z:l.z,r:r.radius,element:r.element});const h=n.combat.weaponRoll()*r.coef;for(const p of n.monsters)p.dead||Math.hypot(p.x-l.x,p.z-l.z)>r.radius+p.radius||n.combat.heroHit(p,{skill:null,base:h,element:r.element,tags:["area",r.element],fromX:l.x,fromZ:l.z,noTriggers:!0});break}}}launch(e,t,a,o,n,i={}){const r=this.game,l=e.P,c=e.def.tags.includes("physical")&&e.def.tags.includes("ranged"),h=i.y??r.world.surface(t,a)+(c?1.25:.95),p=e.def.element,f=l.life??.8,u={x:t,y:h,z:a,vx:o*(l.speed??18),vz:n*(l.speed??18),life:f,radius:l.radius??.45,y0:h,life0:f,arc:c?.45:0,px:t,py:h,pz:a,pierce:Math.round(l.pierce??0),hit:new Set,ctx:e,mult:i.mult??1,element:p,plain:i.plain,kind:c?"arrow":"orb",particle:c?null:l.laser?r.fx.spawn("laser",t,h,a,{size:.15,aspect:6,rot:Math.atan2(o,n),axial:!0,color:te.CYAN,hold:!0}):r.fx.spawn("orb",t,h,a,{size:p==="storm"?.4:.55,color:et[p],hold:!0}),ent:c?r.entities.add({...Zs("missile","arrow"),kind:"missile",x:t,y:h,z:a,yaw:st(o,n),radius:.12,height:.12,colors:[ne.RED,ne.RED,ne.RED]}):null};return c&&!i.plain&&r.fx.spawn("ring",t,h,a,{size:.28,life:.14,color:ne.WHITE,alpha:.8}),this.shots.push(u),u}update(e){const t=this.game,a=t.player;this.denyTimer-=e;for(const r in a.cooldowns)a.cooldowns[r]=Math.max(0,a.cooldowns[r]-e);a.evadeCd=Math.max(0,a.evadeCd-e),a.potionCd=Math.max(0,a.potionCd-e);const o=a.cast;if(o){if(o.t+=e,o.fire&&o.t>=o.hitAt){const r=o.fire;o.fire=null,r()}o.t>=o.dur&&(a.cast=null)}if(this.buffered){if(this.buffered.left-=e,this.buffered.left<=0)this.buffered=null;else if(!a.cast||a.cast.t>=a.cast.hitAt){const r=this.buffered.slot;this.buffered=null,this.useSlot(r,{quiet:!0})}}if(this.timers.length){const r=[];this.timers=this.timers.filter(l=>(l.t-=e)>0?!0:(r.push(l.fn),!1));for(const l of r)l()}const n=a.dash,i=this.dashCtx;if(n&&i&&n.hit&&((n.coef??0)>0||i.P.knock))for(const r of t.monsters)r.dead||n.hit.has(r.id)||Math.hypot(r.x-a.x,r.z-a.z)<(n.width??1.2)+r.radius&&(n.hit.add(r.id),this.hit(i,r,"coef"));this.updateShots(e),this.updateBlasts(e),this.updateZones(e),this.updateTraps(e)}heading(e,t,a,o,n,i){const r=this.game,l=r.camera,c=l.project(e,t,a),h=l.project(o,n,i);if(!c||!h)return 0;const p=r.renderer.size.cssW,f=r.renderer.size.cssH;return Math.atan2((h.x-c.x)*p,-(h.y-c.y)*f)}updateShots(e){const t=this.game;let a=0;for(const o of this.shots){o.px=o.x,o.py=o.y,o.pz=o.z,o.x+=o.vx*e,o.z+=o.vz*e,o.life-=e,o.arc&&(o.y=o.y0+o.arc*Math.sin(Math.PI*Math.min(1,1-o.life/o.life0))-.25*(1-o.life/o.life0));let n=o.life<=0||t.world.surface(o.x,o.z)>o.y-.1;if(!n){for(const i of t.monsters)if(!(i.dead||o.hit.has(i.id))&&!(Math.hypot(i.x-o.x,i.z-o.z)>=i.radius+o.radius)&&(o.hit.add(i.id),Ns.projectile.onShotHit(this,o,i),o.pierce--<=0)){n=!0;break}}if(o.ent){const i=o.ent,r=Math.hypot(o.x-o.px,o.z-o.pz);i.x=o.x,i.y=o.y,i.z=o.z,i.walk=Math.atan2(o.y-o.py,r||1e-4),Math.random()<.5&&t.fx.spawn("streak",o.x-o.vx*.012,o.y,o.z-o.vz*.012,{size:.42,life:.12,color:ne.WHITE,alpha:.45,rot:this.heading(o.px,o.py,o.pz,o.x,o.y,o.z)})}if(o.particle&&(o.particle.x=o.x,o.particle.y=o.y,o.particle.z=o.z,Math.random()<.6&&t.fx.spawn(o.ctx.P.laser?"bit":"spark",o.x,o.y,o.z,{size:o.ctx.P.laser?.06:.15,life:.25,color:o.ctx.P.laser?te.CYAN:et[o.element],vy:.8}),t.fx.light(o.x,o.y,o.z,5,.05)),n){t.fx.release(o.particle),o.ent&&(o.hit.size&&o.pierce<0?o.ent.gone=!0:(o.ent.walk=-.5,o.ent.y=Math.min(o.ent.y,t.world.surface(o.x,o.z)+.12),this.stuck.push({ent:o.ent,left:1.4}))),o.kind==="orb"&&t.bus.emit("bolt:hit",{x:o.x,y:o.y,z:o.z,element:o.element});continue}this.shots[a++]=o}this.shots.length=a,this.stuck=this.stuck.filter(o=>(o.left-=e)>0?!0:(o.ent.gone=!0,!1))}updateBlasts(e){let t=0;for(const a of this.blasts){if(a.t+=e,a.fall){const o=Math.min(1,a.t/a.delay);a.fall.y=this.game.world.surface(a.x,a.z)+9*(1-o*o)+.4}if(a.t<a.delay){this.blasts[t++]=a;continue}this.game.fx.release(a.fall??null),Ns.blast.land(this,a)}this.blasts.length=t}updateZones(e){const t=this.game,a=t.player;let o=0;for(const n of this.zones){for(n.left-=e,n.follow&&(n.x=a.x,n.z=a.z),n.drones&&n.drones.forEach((i,r)=>{const l=t.fx.dronePos(r,n.drones.length,a);i.x=l[0],i.y=l[1],i.z=l[2]}),n.particle&&(n.particle.x=n.x,n.particle.z=n.z,n.particle.y=t.world.surface(n.x,n.z)+.12),n.next-=e;n.next<=0&&n.left>0;)n.next+=n.tick,Ns.zone.tick(this,n);if(n.left<=0){t.fx.release(n.particle),Ns.zone.end?.(this,n);continue}this.zones[o++]=n}this.zones.length=o}updateTraps(e){const t=this.game;let a=0;for(const o of this.traps){o.left-=e,o.arm-=e;let n=!1;if(o.arm<=0){for(const i of t.monsters)if(!i.dead&&Math.hypot(i.x-o.x,i.z-o.z)<o.r*.6+i.radius){n=!0;break}}if(n){Ns.trap.spring(this,o),t.fx.release(o.particle);continue}if(o.left<=0){t.fx.release(o.particle);continue}this.traps[a++]=o}this.traps.length=a}hit(e,t,a,o=1,n,i,r=!1){const l=this.game,c=l.player,h=l.combat.weaponRoll()*(e.P[a]??0)*o;return h<=0?(r||l.combat.touch(t,e.P),null):l.combat.heroHit(t,{skill:e.skill,base:h,element:e.def.element,tags:e.def.tags,critBonus:e.critBonus,more:e.more,fromX:n??c.x,fromZ:i??c.z,params:r?void 0:e.P})}}const fn=.5,vr=["stun","freeze","chill","slow"];class mh{game;fxTimer=0;constructor(e){this.game=e}has(e,t){return e.statuses.some(a=>a.id===t)}stopped(e){return e.statuses.some(t=>t.id==="stun"||t.id==="freeze")}speedMul(e){let t=1;for(const a of e.statuses)a.id==="chill"?t*=1-Math.min(.6,a.potency):a.id==="slow"&&(t*=1-Math.min(.7,a.potency));return t}apply(e,t,a,o=0,n=1,i){if(e.dead||a<=0)return;const r=La[t],l=this.game;if(e.kind==="player"){if(vr.includes(t)&&this.has(e,"unstoppable"))return;(t==="stun"||t==="freeze")&&(a=Math.min(1,a*e.build.derived.ccTaken)),t==="chill"&&(o=Math.min(o,.6)),t==="unstoppable"&&this.clear(e,vr)}else{const h=e;(t==="stun"||t==="freeze")&&h.boss?a*=.35:(t==="stun"||t==="freeze")&&h.elite&&(a*=.6)}let c=e.statuses.find(h=>h.id===t);if(!c)c={id:t,left:a,dur:a,potency:o,stacks:Math.min(n,r.maxStacks??99),tick:fn,src:i},e.statuses.push(c);else if(r.stacking==="stack"){const h=r.maxStacks??99;c.stacks<h?(c.stacks=Math.min(h,c.stacks+n),c.potency+=o):c.potency+=o*.2,c.left=Math.max(c.left,a),c.dur=Math.max(c.dur,a)}else c.potency=Math.max(c.potency,o),c.stacks=Math.max(c.stacks,n),c.left=Math.max(c.left,a),c.dur=Math.max(c.dur,c.left);t==="chill"&&e.kind==="monster"&&c.potency>=Kd&&(this.clear(e,["chill"]),this.apply(e,"freeze",1.5),l.bus.emit("miss",{target:e,text:"凍結"})),e.kind==="player"&&r.mods&&(e.dirty=!0)}applyDot(e,t,a,o,n){if(o<=0||n<=0)return;const i=this.game.player,r=e.kind==="monster"?1+i.build.totals.add.dmgDot:1,l=e.kind==="monster"?i.build.totals.more[t==="poison"?"dmgPoison":t==="burn"?"dmgFire":"dmgPhysical"]:1;this.apply(e,t,n,a*o/n*r*l,1,i.id)}clear(e,t){const a=e.statuses.length;e.statuses=e.statuses.filter(o=>!t.includes(o.id)),e.kind==="player"&&e.statuses.length!==a&&(e.dirty=!0)}consume(e){e.stacks--,e.stacks<=0&&(e.left=0)}update(e){const t=this.game;this.run(t.player,e);for(const a of t.monsters)a.dead||this.run(a,e);if((this.fxTimer-=e)<=0){this.fxTimer=.18;for(const a of t.monsters){if(a.dead||!a.statuses.length)continue;const o=a.y+a.height*a.scale+.1;for(const n of a.statuses)if(n.id==="burn"&&Math.random()<.6)t.fx.spawn("spark",a.x+(Math.random()-.5)*.5,a.y+.5,a.z+(Math.random()-.5)*.5,{size:.15,life:.5,color:ne.FLAME,vy:1.6,drag:1});else if(n.id==="poison"&&Math.random()<.4)t.fx.spawn("mote",a.x+(Math.random()-.5)*.6,a.y+.4,a.z+(Math.random()-.5)*.6,{size:.09,life:.8,color:ne.POISON,vy:.8});else if((n.id==="stun"||n.id==="freeze")&&Math.random()<.5){const i=t.time*6+Math.random();t.fx.spawn("spark",a.x+Math.cos(i)*.4,o,a.z+Math.sin(i)*.4,{size:.14,life:.3,color:n.id==="freeze"?ne.FROST:ne.GOLD})}}}}run(e,t){const a=this.game;let o=!1,n=null,i=0;for(const r of e.statuses){r.left-=t;const l=La[r.id];if(l.dot&&r.potency>0)for(r.tick-=t;r.tick<=0&&!e.dead;){r.tick+=fn;const c=e.kind==="monster"?Math.min(.7,e.def.resist?.[l.dot]??0):e.build.derived.resist[l.dot],h=this.has(e,"vulnerable")?1.2:1,p=Math.max(1,Math.round(r.potency*fn*(1-c)*h*(e.kind==="monster"?1-e.dr:1)));a.combat.damage(e,p,e.kind==="monster"?a.player:null,!1,l.dot,!1,!0)}if(r.id==="mending"&&e.kind==="player"&&a.combat.healHero(r.potency*t,!0),r.left<=0){r.id==="warded"&&(e.barrier=0),e.kind==="player"&&l.mods&&(o=!0);continue}l.tint&&!n&&(n=l.tint),e.statuses[i++]=r}e.statuses.length=i,e.tint=n,o&&e.kind==="player"&&(e.dirty=!0)}}const yr=26,gh=58,vh=82,yh=.08,br={alchemist:{extra:1,colors:[[150,178,120],[222,178,110],[122,62,44]],title:"煉金師"},warden:{extra:2,colors:[[84,108,156],[116,156,138],[150,142,132]],title:"守衛"},smith:{extra:1,colors:[[74,77,94],[176,128,84],[226,188,130]],title:"鐵匠"},stash:{extra:1,colors:[[176,128,84],[226,188,130],[74,77,94]],title:"倉庫管理員"},tinker:{extra:1,colors:[[176,128,84],[116,156,138],[150,142,132]],title:"巧匠"},sage:{extra:2,colors:[[136,90,120],[226,176,52],[232,226,212]],title:"智者"}};class bh{game;timer=0;npcSites=new Set;constructor(e){this.game=e}reset(){this.timer=0,this.npcSites.clear()}update(e){const t=this.game,a=t.player;if(this.timer-=e,this.timer>0)return;if(this.timer=.35,t.world!==t.overworld){t.monsters=t.monsters.filter(u=>!u.gone);return}for(const u of t.monsters)!u.dead&&Math.hypot(u.x-a.x,u.z-a.z)>vh&&u.ai.state!=="chase"&&(u.gone=!0);t.monsters=t.monsters.filter(u=>!u.gone);for(const u of t.world.sites.inRange(a.x,a.z,140)){if(u.den&&!u.denStocked&&Math.hypot(u.x-a.x,u.z-a.z)<70){u.denStocked=!0;const m=t.world.biome(u.x,u.z).monsters[0][0],g=Math.max(1,Js(Math.hypot(u.x,u.z))+1);this.spawnMonster(m,u.x+2.5,u.z+2.5,g,{rank:"elite",affixes:this.rollAffixes(g,1)})}if(!this.npcSites.has(u.key)){this.npcSites.add(u.key);for(const m of u.npcs??[])this.spawnNpc(m,u)}}for(const u of t.world.sites.inRange(a.x,a.z,400))u.denStocked&&Math.hypot(u.x-a.x,u.z-a.z)>200&&(u.denStocked=!1);if(t.monsters.length>=Rt.MAX_MONSTERS||t.paused)return;const o=t.rng.angle(),n=yr+t.rng.next()*(gh-yr),i=a.x+Math.cos(o)*n,r=a.z+Math.sin(o)*n;if(!this.clear(i,r))return;const l=t.world.biome(i,r).monsters,c=t.rng.weighted(l),h=1+Math.floor(t.rng.next()*(c==="cragling"||c==="mosscrag"?1.5:3.2)),p=Math.max(1,Js(Math.hypot(i,r))+(t.rng.chance(.3)?1:0)),f=.05+yh*t.stakes.night()+(a.char.difficulty==="veteran"?.03:a.char.difficulty==="nightmare"?.06:0);for(let u=0;u<h&&t.monsters.length<Rt.MAX_MONSTERS;u++){const m=i+(t.rng.next()-.5)*5,g=r+(t.rng.next()-.5)*5;if(!this.clear(m,g))continue;const v=u===0&&p>=2&&t.rng.chance(f);this.spawnMonster(c,m,g,p,v?{rank:"elite",affixes:this.rollAffixes(p)}:{})}}rollAffixes(e,t=1,a=!1){const o=Math.max(t,1+(e>=15?1:0)+(a&&e>=30?1:0));return this.game.rng.shuffle([...eh]).slice(0,o)}clear(e,t){const a=this.game.world;if(!a.walkable(e,t)||a.waterDepth(e,t)>.1)return!1;const o=a.sites.near(e,t);return!(o&&o.safe&&Math.hypot(e-o.x,t-o.z)<o.safe+6)}spawnMonster(e,t,a,o,n={}){const i=this.game,r=Xs[e]??Xs.sproutling,l=n.rank??"normal",c=n.affixes??[],h=th(r,o,l,i.player.char.difficulty),p=_i.affixNumbers(c),f=i.world.biome(t,a).variant,u=n.hide??(f?f.pencil:r.colors[0]),m=f?`${f.prefix}${r.name}`:r.name,g=gc[l].size,v=l!=="normal",x=l==="boss"?.65:v?.45:0,b=u.map((_,z)=>_*(1-x)+[74,77,94][z]*x),y=n.name??(l==="boss"?`墨縛的${m}`:v?`長者${m}`:m),k={...Zs("monster",r.archetype),kind:"monster",x:t,z:a,y:i.world.surface(t,a),yaw:i.rng.angle(),scale:r.scale*g*(.94+i.rng.next()*.12),grow:0,radius:r.radius*(v?1.4:1)*(l==="boss"?1.25:1),height:r.height*g,colors:qn([b,r.colors[1],r.colors[2]]),name:y,level:o,hp:h.maxHp,maxHp:h.maxHp,atk:h.atk,xp:h.xp,armor:h.armor,dr:1-p.taken+(l==="boss"?.1:0),statuses:[],barrier:c.includes("warded")?h.maxHp*.3:0,invuln:0,def:r,defId:r.id,rank:l,elite:v,affixes:c,boss:l==="boss",resident:n.resident,deathT:0,ai:{state:"idle",hx:t,hz:a,gx:t,gz:a,going:!1,timer:i.rng.next()*3,cd:0,target:null,provoked:!1,pushX:0,pushZ:0,struck:!1,stun:0}};return i.entities.add(k),i.monsters.push(k),k.boss&&i.bus.emit("boss:spawn",k),k}summonAround(e,t){const a=this.game;for(let o=0;o<t;o++){const n=a.rng.angle(),i=e.x+Math.cos(n)*3,r=e.z+Math.sin(n)*3;if(!a.world.walkable(i,r))continue;const l=this.spawnMonster(e.defId,i,r,Math.max(1,e.level-1),{resident:e.resident});l.ai.provoked=!0,l.ai.state="chase",l.ai.target=a.player}}spawnNpc(e,t){const a=this.game,o=br[e.role]??br.warden,n={...Zs("npc","humanoid"),kind:"npc",x:e.x,z:e.z,y:a.world.surface(e.x,e.z),yaw:Math.atan2(e.x-t.x,-(e.z-t.z)),radius:.45,height:1.6,extra:o.extra,colors:qn(o.colors),name:e.name,role:e.role,npcId:e.id,siteKey:t.key,title:o.title};return a.entities.add(n)}}const Kt=s=>({ok:!1,reason:s}),Uo={ok:!0},yc=s=>s.reduce((e,t)=>e+(t?0:1),0),ia=s=>s.findIndex(e=>!e);function Ko(s,e){const t=ia(s.bag);return t>=0&&(s.bag[t]=e),t}function bc(s,e){const t=Oo(xe[e.base]);return t.find(a=>!s.equipment[a])??t[0]}const xr=s=>!!s&&xe[s.base]?.hands===2;function xh(s,e,t){const a=s.bag[e];if(!a)return Kt("那裡什麼都沒有。");const o=je[s.classId],n=lc(o,a,s.level);if(!n.ok)return n;const i=bc(s,a);if(!Oo(xe[a.base]).includes(i))return Kt("它不能放在那裡。");const r=s.equipment[i];let l=null;if(i==="mainhand"&&xr(a)&&s.equipment.offhand&&(l="offhand"),i==="offhand"&&xr(s.equipment.mainhand)&&(l="mainhand"),l&&yc(s.bag)+(r?0:1)<1)return Kt("你的背包太滿,無法卸下另一隻手的裝備。");if(s.bag[e]=r??null,s.equipment[i]=a,a.fresh=!1,l){const c=s.equipment[l];delete s.equipment[l],Ko(s,c)}return Uo}function wh(s,e,t){const a=s.equipment[e];if(!a)return Kt("那個部位沒有穿戴裝備。");const o=ia(s.bag);return o<0?Kt("你的背包滿了。"):(s.bag[o]=a,delete s.equipment[e],Uo)}const wr=["weapon","offhand","helm","chest","gloves","legs","boots","amulet","ring"];function kh(s){const e=s.bag.filter(t=>!!t);e.sort((t,a)=>wr.indexOf(xe[t.base].slot)-wr.indexOf(xe[a.base].slot)||cr(a.rarity)-cr(t.rarity)||ea(a)-ea(t));for(let t=0;t<s.bag.length;t++)s.bag[t]=e[t]??null}function _h(s,e,t){const a=s.bag[t];if(!a)return Kt("那裡什麼都沒有。");const o=ia(e);return o<0?Kt("這個倉庫分頁滿了。"):(e[o]=a,s.bag[t]=null,Uo)}function Mh(s,e,t){const a=e[t];if(!a)return Kt("那裡什麼都沒有。");const o=ia(s.bag);return o<0?Kt("你的背包滿了。"):(s.bag[o]=a,e[t]=null,Uo)}const Ft=(s,e)=>s.materials[e]??0;function ht(s,e,t){s.materials[e]=(s.materials[e]??0)+t}function Ct(s,e,t){return Ft(s,e)<t?!1:(s.materials[e]-=t,s.materials[e]<=0&&delete s.materials[e],!0)}function zh(s,e){const t=Oo(xe[e.base]);if(t.length>1){const a=t.map(o=>s.equipment[o]).filter(o=>!!o);return a.length<t.length?null:a.sort((o,n)=>ea(o)-ea(n))[0]}return s.equipment[t[0]]??null}const kr=[244/255,190/255,62/255],Ph=[198/255,62/255,58/255],Ch=2.6,Sh=.85;class Th{game;drops=[];beams=new Map;constructor(e){this.game=e}reset(){for(const e of this.beams.values())this.game.fx.release(e);this.beams.clear(),this.drops=[]}dropFrom(e){const t=this.game,a=t.player,o={rank:e.rank,level:e.level,classId:a.char.classId,magicFind:a.build.derived.magicFind,goldFind:a.build.derived.goldFind,difficulty:a.char.difficulty,night:t.stakes.night(),def:e.def};this.scatter(mr(t.rng,o),e.x,e.z)}chest(e,t,a,o="chest"){const n=this.game,i=n.player;this.scatter(mr(n.rng,{rank:o,level:a,classId:i.char.classId,magicFind:i.build.derived.magicFind,goldFind:i.build.derived.goldFind,difficulty:i.char.difficulty,night:0}),e,t)}scatter(e,t,a){for(const o of e){const n=this.game.rng.angle(),i=.5+this.game.rng.next()*(e.length>3?1.6:1);this.spawn(o,t,a,t+Math.cos(n)*i,a+Math.sin(n)*i)}}spawn(e,t,a,o,n,i=!1){const r=this.game;let l=kr,c=0,h="",p=null;if(e.type==="gold")h=`${e.n} 閃幣`;else if(e.type==="potion")l=Ph,c=2,h="紅色補藥";else if(e.type==="material"){const u=Ie[e.id];l=u?[u.color[0]/255,u.color[1]/255,u.color[2]/255]:kr,c=1,h=`${u?.name??e.id}${e.n>1?` ×${e.n}`:""}`}else p=e.item.rarity,l=r.fx.rarityPencil(p),c=xe[e.item.base]?.shape??3,h=ft(e.item);const f={...Zs("drop","drop"),kind:"drop",x:t,z:a,y:r.world.surface(t,a),tx:o,tz:n,radius:.4,height:.7,extra:c,colors:[l,l,l],name:h,loot:e,rarity:p,age:i?1:0,grow:i?1:0,keep:i};if(r.entities.add(f),this.drops.push(f),p==="legendary"||p==="unique"||p==="rare"){const u=r.fx.lootBeam(f,p);u&&this.beams.set(f.id,u)}return(p==="legendary"||p==="unique")&&r.bus.emit("item:legendary",{item:e.item}),f}discard(e){const t=this.game.player;this.spawn({type:"item",item:e},t.x,t.z,t.x+.8,t.z+.4,!0)}update(e){const t=this.game,a=t.player,o=t.settings.autoPickup;let n=0;for(const i of this.drops){if(i.gone){this.unbeam(i);continue}i.age+=e,i.grow=Math.min(1,i.grow+e*5);const r=Math.min(1,i.age/.4);i.x+=(i.tx-i.x)*Math.min(1,e*8),i.z+=(i.tz-i.z)*Math.min(1,e*8),i.lift=Math.sin(r*Math.PI)*.6,i.y=t.world.surface(i.x,i.z);const l=Math.hypot(i.x-a.x,i.z-a.z),c=i.loot.type==="item",h=!c||o||a.target===i;if(i.age>.45&&!a.dead&&h&&l<(c?2:Ch)&&(i.tx=a.x,i.tz=a.z,l<Sh+(c?.5:0)&&this.take(i))){i.gone=!0,this.unbeam(i);continue}if(!i.keep&&i.age>(c?600:120)){i.gone=!0,this.unbeam(i);continue}this.drops[n++]=i}this.drops.length=n}unbeam(e){const t=this.beams.get(e.id);t&&(this.game.fx.release(t),this.beams.delete(e.id))}take(e){const t=this.game,a=t.player.char,o=e.loot;let n=e.name,i=!1;if(o.type==="gold")a.gold+=o.n;else if(o.type==="potion"){if(a.potions>=t.player.build.derived.potionCharges)return!1;a.potions++}else if(o.type==="material")ht(a,o.id,o.n),i=!0;else{if(Ko(a,o.item)<0)return e.warned||(e.warned=!0,t.bus.emit("log",{text:"你的背包滿了。"}),t.bus.emit("deny")),!1;i=o.item.rarity!=="common",(o.item.rarity==="legendary"||o.item.rarity==="unique")&&a.tally.legendaries++,n=ft(o.item),t.bus.emit("inventory:changed")}return t.bus.emit("pickup",{x:e.x,y:e.y,z:e.z,item:o.type==="item"?o.item.base:o.type==="material"?o.id:o.type,n:"n"in o?o.n:1,rare:i,name:n,rarity:e.rarity??void 0}),!0}}const pn=["sproutling","puffcap","bristlehog","wisp","shellsnap","cragling","emberhog","frostwisp","elderpuff","mosscrag","inkbat","reedsnake","inkjelly","ironbeetle"],mn=["sprout_leaf","puff_spore","hog_bristle","snap_claw","wisp_ember","crag_shard","ember_bristle","elder_cap","frost_ember","moss_shard"],_r=(s,e)=>`${s} 個${e}`,pa={cull:{offer(s,e,t){const a=e.journey,o=Math.min(pn.length-3,Math.floor(e.level/3)),n=pn[(o+t+a.bountiesDone)%Math.min(pn.length,o+4)],i=Xs[n],r=4+t*2+Math.floor(e.level/2);return{monster:n,name:i.name,need:r,xp:Math.round(i.xp*r*.9*(1+e.level*.25)),glint:Math.round((10+i.xp)*r*.35)}},title:s=>`討伐 ${_r(s.need,s.name)}`,track:s=>`${s.name}:${s.have} / ${s.need}`},gather:{offer(s,e,t){const a=e.journey,o=Math.min(mn.length-2,Math.floor(e.level/3)),n=mn[(o+t+a.bountiesDone)%Math.min(mn.length,o+3)],i=Ie[n],r=3+Math.floor(e.level/3);return{item:n,name:i.name,need:r,xp:Math.round(i.value*r*2.2*(1+e.level*.2)),glint:Math.round(i.value*r*2.5)}},title:s=>`帶回 ${_r(s.need,s.name)}`,track:s=>`${s.name}:${s.have} / ${s.need}`,have:(s,e)=>Math.min(e.need,Ft(s.player.char,e.item)),pay:(s,e)=>{Ct(s.player.char,e.item,e.need)}},elder:{offer(s,e){const t=e.journey,a=s.overworld.sites.inRange(0,0,900).filter(i=>i.den).sort((i,r)=>Math.hypot(i.x,i.z)-Math.hypot(r.x,r.z)),o=a[t.bountiesDone%Math.max(1,Math.min(a.length,2+Math.floor(e.level/2)))];if(!o)return null;const n=Math.hypot(o.x,o.z);return{key:o.key,x:o.x,z:o.z,place:o.name,need:1,xp:Math.round(70+n*.25+e.level*20),glint:Math.round(40+n*.08+e.level*8)}},title:s=>`擊敗${s.place}的長者`,track:s=>s.have?"長者已被擊敗":`${s.place}的長者`},scout:{offer(s,e){const t=e.journey,a=s.overworld.sites.inRange(0,0,1100).filter(i=>!t.found[i.key]).sort((i,r)=>Math.hypot(i.x,i.z)-Math.hypot(r.x,r.z)),o=a[t.bountiesDone%Math.max(1,Math.min(a.length,3))];if(!o)return null;const n=Math.hypot(o.x,o.z);return{key:o.key,x:o.x,z:o.z,place:o.name,need:1,xp:Math.round(30+n*.2+e.level*8),glint:Math.round(20+n*.07)}},title:s=>`找到${s.place}並回報`,track:s=>s.have?`已找到${s.place}`:`尋找${s.place}`,have:(s,e)=>s.player.char.journey.found[e.key]?1:0},delve:{offer(s,e){const t=e.journey,a=s.overworld.sites.inRange(0,0,1400).filter(i=>i.kind==="dungeon"&&!t.dungeons[i.key]).sort((i,r)=>Math.hypot(i.x,i.z)-Math.hypot(r.x,r.z)),o=a[t.bountiesDone%Math.max(1,Math.min(a.length,2))];if(!o)return null;const n=Math.hypot(o.x,o.z);return{key:o.key,x:o.x,z:o.z,place:o.name,need:1,xp:Math.round(120+n*.3+e.level*25),glint:Math.round(60+n*.1+e.level*10)}},title:s=>`清除${s.place}`,track:s=>s.have?`${s.place}已清除`:`清除${s.place}`,have:(s,e)=>s.player.char.journey.dungeons[e.key]?1:0}};class Eh{game;offers=[];timer=0;constructor(e){this.game=e}reset(){this.offers=[],this.timer=0}refresh(){const e=this.game,t=e.player.char,a=t.journey.bountiesDone,o=(i,r)=>{const l=pa[i].offer(e,t,r);return l?{kind:i,have:0,...l}:null},n=["elder","scout","delve"][a%3];return this.offers=[o("cull",0),o(a%2?"cull":"gather",1),o(n,2)||o("scout",2)||o("cull",2)],this.offers}title(e){return pa[e.kind??"cull"].title(e)}track(e){return e.have>=e.need?"完成:回去找守衛":pa[e.kind??"cull"].track(e)}accept(e){const t=this.game.player.char.journey,a=this.offers[e];t.bounty||!a||(t.bounty={...a},this.progress(),this.game.bus.emit("bounty:changed"),this.game.bus.emit("log",{text:`接下懸賞:${this.title(t.bounty)}。`}))}abandon(){this.game.player.char.journey.bounty=null,this.game.bus.emit("bounty:changed")}done(e){e.have=e.need,this.game.bus.emit("bounty:changed"),this.game.bus.emit("log",{text:"懸賞完成。回去找守衛。",big:!0})}onKill(e){const t=this.game.player.char.journey.bounty;!t||t.have>=t.need||((t.kind??"cull")==="cull"&&t.monster===e.defId?(t.have++,t.have>=t.need?this.done(t):this.game.bus.emit("bounty:changed")):t.kind==="elder"&&e.elite&&t.x!==void 0&&Math.hypot(e.x-t.x,e.z-t.z)<40&&this.done(t))}progress(){const e=this.game,t=e.player.char.journey.bounty,a=t&&pa[t.kind??"cull"];if(!t||!a?.have)return;const o=a.have(e,t),n=t.have;o!==n&&(t.have=o,o>=t.need&&n<t.need?this.done(t):e.bus.emit("bounty:changed"))}update(e){(this.timer-=e)>0||(this.timer=.4,this.progress())}claim(){const e=this.game,t=e.player.char,a=t.journey,o=a.bounty;return this.progress(),!o||o.have<o.need?!1:(pa[o.kind??"cull"].pay?.(e,o),a.bounty=null,a.bountiesDone++,t.gold+=o.glint,e.combat.grantXp(o.xp),e.bus.emit("bounty:claimed",o),e.bus.emit("bounty:changed"),this.refresh(),!0)}}const gn=["walk","look","fight","skill","bounty"],to={dodge:{seconds:9,when:s=>s.hazards.warned},tonic:{seconds:12,when:s=>!s.player.dead&&s.player.hp<s.player.maxHp*.45&&s.player.char.potions>0},points:{seconds:12,when:s=>Ba(s.player.char.level,s.player.char.bonusPoints)>Oa(s.player.char.tree)},loot:{seconds:10,when:s=>s.player.char.bag.some(e=>e&&e.rarity!=="common")}};class Ah{game;i=-1;goal=null;mobs=[];t=0;from=null;tip=null;pulse=0;constructor(e){this.game=e;const t=e.bus;t.on("begin",()=>this.begin()),t.on("guide:skip",a=>this.finish(!0,!!(a&&a.quiet))),t.on("guide:restart",()=>{this.clear(),this.go(0)}),t.on("skill",a=>{this.step==="skill"&&a.id===e.player.char.bar[1]&&this.next()}),t.on("bounty:changed",()=>{this.step==="bounty"&&e.player.char.journey.bounty&&this.next()}),t.on("drink",()=>{this.tip?.id==="tonic"&&this.endTip()}),t.on("ui:toggle",a=>{(this.tip?.id==="points"&&a==="skills"||this.tip?.id==="loot"&&a==="inventory")&&this.endTip()})}reset(){this.clear()}get step(){return this.i>=0?gn[this.i]:null}begin(){const e=this.game.player.char,t=e.journey;if(t.guide!=="done"){if(e.level>1||e.xp>0||t.bounty){t.guide="done";return}this.go(0)}}go(e){const t=this.game,a=t.player;this.i=e,this.t=0,this.goal=null,this.endTip();const o=this.step;if(o==="walk")this.goal=this.freeSpot(6.5,.6);else if(o==="look")this.from={...t.camera.goal};else if(o==="fight")this.goal=this.practice(4.2,.9)[0];else if(o==="skill"){this.mobs=this.mobs.filter(i=>!i.dead&&!i.gone);const n=this.practice(3.6,.8,3-Math.min(2,this.mobs.length));this.goal=n[0]||this.mobs[0]||null}else if(o==="bounty"){if(a.char.journey.bounty)return this.next();if(this.goal=t.entities.nearest("npc",a.x,a.z,80,n=>n.role==="warden"),!this.goal)return this.next()}this.announce()}next(){this.game.bus.emit("guide:step",{id:this.step}),this.i+1<gn.length?this.go(this.i+1):this.finish(!1)}finish(e,t=!1){const a=this.game.player.char.journey;this.i<0&&a.guide==="done"||(this.clear(),a.guide="done",this.game.bus.emit("guide",null),this.game.bus.emit("guide:done",{skipped:e,quiet:t}))}clear(){for(const e of this.mobs)e.dead||(e.gone=!0);this.mobs=[],this.i=-1,this.goal=null,this.endTip()}announce(){const e=this.goal,t=!!e&&"kind"in e;this.game.bus.emit("guide",{id:this.step,index:this.i,total:gn.length,at:e&&!t?e:null,entity:t?e:null})}freeSpot(e,t){const a=this.game,o=a.player,n=a.world,i=a.camera.fwd,r=Math.atan2(i[2],i[0]);for(let l=0;l<16;l++){const c=r+(l%2?1:-1)*Math.ceil(l/2)*.39,h=o.x+Math.cos(c)*e,p=o.z+Math.sin(c)*e;if(!n.walkable(h,p)||n.waterDepth(h,p)>.05)continue;let f=!0;n.forEachProp(h,p,t,u=>{u.def.collide>0&&Math.hypot(u.x-h,u.z-p)<u.def.collide*u.scale+t&&(f=!1)});for(const u of a.entities.list)u!==o&&!u.dead&&Math.hypot(u.x-h,u.z-p)<t+u.radius&&(f=!1);if(f)return{x:h,y:n.surface(h,p),z:p}}return{x:o.x+e,y:n.surface(o.x+e,o.z),z:o.z}}practice(e,t,a=1){const o=this.game,n=[],i=this.freeSpot(e,t);for(let r=0;r<a;r++){const l=o.spawner.spawnMonster("sproutling",i.x+(r%2?.9:-.9)*Math.ceil(r/2),i.z+(r?.7:0),1);l.marked=!0,l.practice=!0,this.mobs.push(l),n.push(l)}return n}endTip(){this.tip&&(this.tip=null,this.i<0&&this.game.bus.emit("guide",null))}update(e){const t=this.game,a=t.player,o=a.char.journey;if(t.paused)return;const n=this.step;if(n){this.t+=e;const i=this.goal;if(n==="walk"&&i)(this.pulse-=e)<=0&&(this.pulse=.8,t.fx.click(i.x,i.y,i.z)),Math.hypot(a.x-i.x,a.z-i.z)<1.3&&this.next();else if(n==="look"&&this.from){const r=t.camera.goal,l=this.from;(Math.abs(r.yaw-l.yaw)>.45||Math.abs(r.pitch-l.pitch)>.18||Math.abs(r.distance/l.distance-1)>.14)&&this.next()}else n==="fight"?(!i||i.dead||i.gone)&&this.next():n==="skill"?(!i||i.dead||i.gone)&&(this.goal=this.mobs.find(r=>!r.dead&&!r.gone)||null,this.goal||(this.goal=this.practice(3.6,.8,2)[0]),this.announce()):n==="bounty"&&o.bounty&&this.next();return}if(o.guide==="done"){if(this.tip){this.tip.left-=e,(this.tip.left<=0||!to[this.tip.id].when(t))&&this.endTip();return}for(const i in to)if(!(o.tips[i]||!to[i].when(t))){o.tips[i]=1,this.tip={id:i,left:to[i].seconds},t.bus.emit("guide",{id:"tip:"+i,tip:!0});break}}}}const qh=5,Lh=2.4,Rh=9,$h=.35;class Ih{constructor(e){this.game=e}game;ent=null;cd=1;owned(){return(this.game.player.char.journey.tower?.best??0)>=qh}reset(){this.ent=null}update(e){const t=this.game,a=t.player;if(!this.owned()||a.dead)return;let o=this.ent;(!o||o.gone)&&(o=this.ent=t.entities.add({...Zs("missile","sproutling"),kind:"missile",x:a.x+1,z:a.z+1,y:a.y,radius:.2,height:.5,scale:.7,name:"墨團",colors:qn([[60,60,80],[120,120,150],[250,220,120]])}));const n=a.x-o.x,i=a.z-o.z,r=Math.hypot(n,i);if(r>14)o.x=a.x-1,o.z=a.z-1;else if(r>2.4){const h=Math.min(r*2.2,7)*e/r,p=o.x+n*h,f=o.z+i*h;t.world.walkable(p,f)&&(o.x=p,o.z=f),o.yaw=Vs(o.yaw,st(n,i),8,e),o.move=_t(o.move,1,8,e)}else o.move=_t(o.move,0,8,e);if(o.walk+=o.move*e*5,o.y=_t(o.y,t.world.surface(o.x,o.z),12,e),o.action&&(o.actionT+=e/o.actionDur,o.actionT>=1&&(o.action=0)),this.cd-=e,this.cd>0)return;let l=null,c=Rh;for(const h of t.monsters){if(h.dead||h.gone)continue;const p=Math.hypot(h.x-a.x,h.z-a.z);p<c&&(c=p,l=h)}if(!l){this.cd=.5;return}this.cd=Lh,o.action=1,o.actionT=0,o.actionDur=.35,o.yaw=st(l.x-o.x,l.z-o.z),t.combat.damage(l,Math.max(1,Math.round(t.combat.weaponRoll()*$h)),a,!1,"physical")}}class Dh{game;list=[];warned=!1;constructor(e){this.game=e,e.bus.on("telegraph",t=>{const a=e.player;Math.hypot(t.x-a.x,t.z-a.z)<(t.len??t.r??0)+6&&(this.warned=!0)})}reset(){this.clear()}cloud(e,t,a,o,n,i="poison"){const r=this.game,l=r.world.surface(e.x,e.z);r.bus.emit("hazard:cloud",{x:e.x,y:l,z:e.z,r:t,life:a,color:i==="fire"?ne.FLAME:r.fx.danger}),this.list.push({kind:"cloud",src:e,x:e.x,z:e.z,r:t,left:a,mult:o,tick:n,next:n*.5,element:i})}patch(e,t,a,o,n){this.cloud(e,t,a,o,.5,n)}shot(e,t,a,o){const n=this.game,i=e.y+.9,r=n.fx.spawn("orb",e.x+t*.5,i,e.z+a*.5,{size:.5,color:[e.colors[2][0],e.colors[2][1],e.colors[2][2]],hold:!0}),l=o.speed??8.5;this.list.push({kind:"shot",src:e,x:e.x+t*.5,y:i,z:e.z+a*.5,vx:t*l,vz:a*l,r:o.r??.4,left:o.life??1.7,mult:o.mult,orb:r,element:o.element??"physical"}),n.bus.emit("monster:shot",e)}clear(){for(const e of this.list)e.kind==="shot"&&this.game.fx.release(e.orb);this.list.length=0}update(e){const t=this.game,a=t.player;let o=0;for(const n of this.list){n.left-=e;let i=n.left<=0;n.kind==="cloud"?(n.next-=e,n.next<=0&&(n.next=n.tick,!a.dead&&Math.hypot(a.x-n.x,a.z-n.z)<n.r&&t.combat.hurtHero(n.src,n.mult,!0,n.element))):(n.x+=n.vx*e,n.z+=n.vz*e,n.orb&&(n.orb.x=n.x,n.orb.y=n.y,n.orb.z=n.z),t.fx.light(n.x,n.y,n.z,4,.05),t.world.surface(n.x,n.z)>n.y-.1&&(i=!0),i||t.world.forEachProp(n.x,n.z,1,r=>{r.def.collide>0&&Math.hypot(r.x-n.x,r.z-n.z)<r.def.collide*r.scale+.15&&n.y<r.y+r.def.height*r.scale&&(i=!0)}),!i&&!a.dead&&Math.hypot(a.x-n.x,a.z-n.z)<n.r+a.radius&&(t.combat.hurtHero(n.src,n.mult,!1,n.element),i=!0),i&&(t.bus.emit("shot:hit",{x:n.x,y:n.y,z:n.z}),t.fx.release(n.orb))),!i&&(this.list[o++]=n)}this.list.length=o}}const bo=Ze.filter(s=>!s.hidden),Mr=[4,8,bo.length],zr=["sprout_leaf","puff_spore","hog_bristle","wisp_ember","crag_shard","snap_claw"];class Hh{game;timer=0;trip=null;lead=null;constructor(e){this.game=e,e.bus.on("attune",t=>{const a=e.player.char.journey;a.ways.some(o=>o.x===t.x&&o.z===t.z)||a.ways.push({x:t.x,z:t.z,name:t.name})}),e.bus.on("player:respawn",()=>{this.trip=null})}reset(){const e=this.game,t=e.player.char.journey;this.trip=null,this.lead=null,this.timer=0,t.ways.length||t.ways.push({x:0,z:0,name:"爐邊村"}),t.ways.some(a=>a.x===t.waystone.x&&a.z===t.waystone.z)||t.ways.push({...t.waystone});for(const a in t.found)a[0]==="f"&&e.overworld.gen.opened.add(a)}nextMark(){const e=Object.keys(this.game.player.char.journey.lands).length;return Mr.find(t=>t>e)??0}get totalCountries(){return bo.length}land(e){const t=this.game,a=t.player.char,o=a.journey;if(e.hidden)return;const n=Object.keys(o.lands).length===0;o.lands[e.id]=1;const i=Object.keys(o.lands).length;if(n)return;const r=Mr.includes(i);r&&(a.bonusPoints++,t.bus.emit("tree:changed")),t.combat.grantXp(10+i*6),t.bus.emit("land",{name:e.name,count:i,total:bo.length,mark:r,all:i===bo.length})}count(){return Object.keys(this.game.player.char.journey.found).length}note(e,t,a){const o=this.game,n=o.player.char.journey;n.found[e]=1,delete n.known[e],o.combat.grantXp(6+Js(Math.hypot(t,a))*4)}travel(e){const t=this.game,a=t.player,o=a.char.journey.ways[e];return!o||a.dead||this.trip?!1:a.calm<4?(t.bus.emit("log",{text:"戰鬥中不行。"}),t.bus.emit("deny"),!1):(this.trip={way:o,t:0,moved:!1},t.look.fadeGoal=0,t.bus.emit("travel",{name:o.name}),!0)}update(e){const t=this.game,a=t.player,o=a.char,n=o.journey,i=t.world;if(this.trip){const h=this.trip;h.t+=e,!h.moved&&h.t>.55&&(h.moved=!0,t.world!==t.overworld&&t.zones.leave(!0),a.x=h.way.x+2.4,a.z=h.way.z+2.4,a.y=t.world.surface(a.x,a.z),Object.assign(a,{target:null,pursue:!1,moveTo:null,dash:null,queued:null}),t.camera.target=[a.x,a.y+1,a.z],t.hazards.clear(),t.fillWorld(),t.look.fadeGoal=1,t.bus.emit("travel:arrive",{x:a.x,y:a.y,z:a.z,name:h.way.name})),h.t>1.3&&(this.trip=null);return}if(t.paused||a.dead||(n.boon&&(n.boon.left-=e,n.boon.left<=0&&(t.bus.emit("log",{text:`${tt[n.boon.id]?.name??"祝福"}消退了。`}),n.boon=null,a.dirty=!0)),i!==t.overworld)||(this.timer-=e)>0)return;this.timer=.25;const r=i.biome(a.x,a.z);n.lands[r.id]||this.land(r);let l=null,c=1e9;for(const h of i.sites.inRange(a.x,a.z,420)){const p=Math.hypot(h.x-a.x,h.z-a.z);n.found[h.key]||(p<Math.max(6,h.plaza||0)+3?(this.note(h.key,h.x,h.z),t.bus.emit("found",{kind:h.kind,name:h.name,count:this.count()})):p<c&&(c=p,l=h))}this.lead=l;for(const h of i.finds.inRange(a.x,a.z,8)){const p=Math.hypot(h.x-a.x,h.z-a.z);h.kind==="cache"&&p<2.3&&!n.found[h.key]?this.open(h):h.kind==="stones"&&p<3.4?this.bless(h):h.kind==="beacon"&&p<4.2&&!n.found[h.key]&&this.survey(h)}}open(e){const t=this.game,a=t.player.char,o=Js(Math.hypot(e.x,e.z)),n=t.world.surface(e.x,e.z),i=h=>{const p=Math.sin(e.i*127.1+e.j*311.7+h*74.7)*43758.5453;return p-Math.floor(p)},r=[{type:"gold",n:Math.round(14+o*7+i(1)*12)},{type:"potion",n:1},{type:"material",id:zr[Math.floor(i(3)*zr.length)],n:2+Math.floor(i(4)*2)},{type:"item",item:ta(t.rng,{ilvl:o+1,rarity:i(5)<.08?"legendary":i(5)<.4?"rare":"magic",classId:a.classId})}];t.loot.scatter(r,e.x,e.z),this.note(e.key,e.x,e.z);const[l,c]=t.world.openFind(e);t.renderer.worldTex.refresh(l,c),t.bus.emit("found",{kind:"cache",name:"一處寶藏",count:this.count(),x:e.x,y:n,z:e.z})}bless(e){const t=this.game,a=t.player,o=a.char.journey;if(o.found[e.key]||(this.note(e.key,e.x,e.z),t.bus.emit("found",{kind:"stones",name:e.name,count:this.count()})),o.boon)return;const n=Object.keys(tt),i=n[Math.abs(e.i*3+e.j*5+this.count())%n.length];o.boon={id:i,left:tt[i].seconds},a.dirty=!0,t.playerSystem.recompile(!0),i==="hale"&&(a.hp=Math.min(a.maxHp,a.hp+a.maxHp*.2)),t.bus.emit("boon",{id:i,name:tt[i].name,desc:tt[i].desc,entity:a})}survey(e){const t=this.game,a=t.player.char.journey;this.note(e.key,e.x,e.z);const o=[...t.world.sites.inRange(e.x,e.z,520),...t.world.finds.inRange(e.x,e.z,300)].filter(n=>!a.found[n.key]).sort((n,i)=>Math.hypot(n.x-e.x,n.z-e.z)-Math.hypot(i.x-e.x,i.z-e.z)).slice(0,6);for(const n of o)a.known[n.key]=[n.x,n.z,n.name];t.bus.emit("found",{kind:"beacon",name:e.name,count:this.count(),shown:o.length})}}const Nh=.2;class Fh{game;dark=!1;ambushT=90;constructor(e){this.game=e,e.bus.on("player:died",()=>this.fall())}reset(){const e=this.game.player.char.journey;this.dark=this.night()>.5,e.satchel&&this.game.world===this.game.overworld&&this.leave(e.satchel.x,e.satchel.z,e.satchel.n,!0)}night(){return this.game.world===this.game.overworld&&this.game.env.night||0}fall(){const e=this.game,t=e.player,a=t.char,o=a.journey,n=Math.floor(a.gold*Nh);if(o.satchel){for(const i of e.loot.drops)i.satchel&&(i.gone=!0);o.satchel=null}if(n<1||e.world!==e.overworld){e.bus.emit("fallen",{lost:0});return}a.gold-=n,o.satchel={x:t.x,z:t.z,n},this.leave(t.x,t.z,n,!1),e.bus.emit("fallen",{lost:n})}leave(e,t,a,o){const n=this.game.loot.spawn({type:"gold",n:a},e,t,e,t,!0);n.satchel=!0,n.scale=1.5,n.name=`你的閃幣 ×${a}`,o&&(n.age=1,n.grow=1)}ambush(){const e=this.game,t=e.player,a=e.world.biome(t.x,t.z).monsters,o=Math.max(1,Js(Math.hypot(t.x,t.z))+1);let n=0;for(let i=0;i<12&&n<4;i++){const r=e.rng.angle(),l=9+e.rng.next()*4,c=t.x+Math.cos(r)*l,h=t.z+Math.sin(r)*l;if(!e.world.walkable(c,h)||e.world.waterDepth(c,h)>.1)continue;const p=n===0,f=e.spawner.spawnMonster(e.rng.weighted(a),c,h,o,p?{rank:"elite",affixes:e.spawner.rollAffixes(o)}:{});f.ai.provoked=!0,f.ai.state="chase",f.ai.target=t,n++}n&&e.bus.emit("ambush",{n})}update(e=0){const t=this.game,a=t.player.char.journey;t.world===t.overworld&&!t.paused&&!t.player.dead&&!t.player.safe&&this.night()>.6&&(this.ambushT-=e)<=0&&(this.ambushT=75+t.rng.next()*60,t.rng.chance(.4)&&this.ambush());const o=this.night()>.5;if(o!==this.dark&&(this.dark=o,!t.paused&&t.world===t.overworld&&t.bus.emit(o?"nightfall":"daybreak")),a.satchel&&t.world===t.overworld&&!t.loot.drops.some(n=>n.satchel&&!n.gone)){const n=a.satchel.n;a.satchel=null,t.player.dead||t.bus.emit("recovered",{n})}}}const we=(s,e)=>[Math.min(s,e),e],Mi=[{id:"first",name:"初試筆鋒",desc:"擊倒第一隻生物。",glint:20,prog:s=>we(s.tally.kills,1)},{id:"hunt100",name:"百獸之筆",desc:"擊倒 100 隻生物。",glint:120,prog:s=>we(s.tally.kills,100)},{id:"hunt1000",name:"千獸之筆",desc:"擊倒 1000 隻生物。",glint:900,prog:s=>we(s.tally.kills,1e3)},{id:"elder10",name:"長者剋星",desc:"擊倒 10 隻長者(菁英)。",glint:200,prog:s=>we(s.tally.elites,10)},{id:"elder50",name:"長者終結者",desc:"擊倒 50 隻長者(菁英)。",glint:900,prog:s=>we(s.tally.elites,50)},{id:"boss1",name:"解開墨縛",desc:"擊敗第一隻首領。",glint:150,prog:s=>we(s.tally.bosses,1)},{id:"boss5",name:"墨縛剋星",desc:"擊敗 5 隻首領。",glint:600,prog:s=>we(s.tally.bosses,5)},{id:"dungeon1",name:"初入地城",desc:"清除第一座地城。",glint:150,prog:s=>we(s.tally.dungeons,1)},{id:"dungeon5",name:"地城常客",desc:"清除 5 座地城。",glint:700,prog:s=>we(s.tally.dungeons,5)},{id:"hidden1",name:"墨窟尋蹤",desc:"清除一座隱藏墨窟。",glint:400,prog:s=>we(Object.keys(s.journey.dungeons).filter(e=>e.startsWith("hid:")).length,1)},{id:"legend",name:"傳說在手",desc:"取得一件傳說裝備。",glint:300,prog:s=>we(s.tally.legendaries,1)},{id:"lv10",name:"小有名氣",desc:"達到 10 級。",glint:100,prog:s=>we(s.level,10)},{id:"lv25",name:"聲名遠播",desc:"達到 25 級。",glint:500,prog:s=>we(s.level,25)},{id:"lv50",name:"傳奇筆客",desc:"達到 50 級。",glint:2500,prog:s=>we(s.level,50)},{id:"found20",name:"好奇的旅人",desc:"發現 20 處地點。",glint:150,prog:s=>we(Object.keys(s.journey.found).length,20)},{id:"found100",name:"地圖補完者",desc:"發現 100 處地點。",glint:800,prog:s=>we(Object.keys(s.journey.found).length,100)},{id:"lands",name:"行遍天下",desc:"走遍每一個國度。",glint:1200,prog:(s,e)=>we(Object.keys(s.journey.lands).length,e.lands)},{id:"bounty5",name:"可靠的幫手",desc:"完成 5 件懸賞。",glint:200,prog:s=>we(s.journey.bountiesDone,5)},{id:"bounty25",name:"村裡的招牌",desc:"完成 25 件懸賞。",glint:1e3,prog:s=>we(s.journey.bountiesDone,25)},{id:"fall10",name:"屢敗屢戰",desc:"倒下 10 次,然後再站起來。",glint:100,prog:s=>we(s.tally.deaths,10)},{id:"hours10",name:"十小時的墨跡",desc:"累計遊玩 10 小時。",glint:600,prog:s=>we(Math.floor(s.played/3600),10)}];Object.fromEntries(Mi.map(s=>[s.id,s]));const gs=(s,e)=>[Math.min(s,e),e],Oh=[{id:"c1",title:"第一筆",xp:80,glint:60,mats:[["scrap",4]],ask:"世界原本只是一張白紙,後來有人在上面畫了山、畫了河,也畫了我們。可最近有東西把墨潑在不該潑的地方。去外面清掉十隻墨縛的生物,讓我看看你拿得穩筆。",done:"手還算穩。這是個開始,但墨漬比你想的深。",goal:"擊倒 10 隻生物",prog:s=>gs(s.tally.kills,10)},{id:"c2",title:"路標石的低語",xp:140,glint:100,mats:[["thread",2]],ask:"路標石是最早被畫下的東西,它們記得所有的路。去各處走走,多找幾個地方,石頭會告訴你墨是從哪裡滲出來的。",done:"你走過的路,石頭都記下了。聽說有些長者被墨染得特別嚴重。",goal:"發現 5 處地點",prog:s=>gs(Object.keys(s.journey.found).length,5)},{id:"c3",title:"長者之怒",xp:260,glint:160,mats:[["scrap",6]],ask:"有些生物被墨染了,長得比別的大,脾氣也壞。我們叫它們長者。打倒三隻,它們身上的墨比別處更濃,也許能看出端倪。",done:"果然,墨是從地底來的。下一步,你得下去看看。",goal:"擊倒 3 隻長者(菁英)",prog:s=>gs(s.tally.elites,3)},{id:"c4",title:"地底的墨",xp:480,glint:260,mats:[["thread",3]],gear:"rare",ask:"遺跡和洞穴的深處,有一隻被墨縛住的大傢伙。把它打倒,墨就少一分。小心,每下去一次,下面就更暗一些。",done:"你把一道墨封住了。不過,它不是唯一的。",goal:"清除 1 座地城",prog:s=>gs(s.tally.dungeons,1)},{id:"c5",title:"遠方的邀請",xp:700,glint:360,ask:"這片大地比爐邊村大得多。有人說,每個國度的墨,味道都不一樣。走遍四個國度,把它們的樣子記在心裡。",done:"你見過的世界,比我見過的多了。這份記憶比任何裝備都值錢。",goal:"走過 4 個國度",prog:s=>gs(Object.keys(s.journey.lands).length,4)},{id:"c6",title:"首領的名字",xp:1100,glint:520,mats:[["inkstone",2]],ask:"被墨縛的首領不只一隻。它們有名字,有地盤。擊敗三隻,我就把壓箱底的東西給你。",done:"三隻都倒了。墨在退,不過根源還在更深的地方。",goal:"擊敗 3 隻首領",prog:s=>gs(s.tally.bosses,3)},{id:"c7",title:"最後一筆",xp:2200,glint:1e3,mats:[["inkstone",3]],gear:"legendary",ask:"最後一件事。把你清過的地城再走一遍,越下越深,直到你能一口氣清掉五座。回來時,你已經不是剛來的那個人了。",done:"墨已經不再擴散了。這個世界欠你一份人情。這把筆,你收下吧,它會畫出更好的故事。",goal:"清除 5 座地城,且達到 20 級",prog:s=>gs(Math.min(s.tally.dungeons,5)+(s.level>=20?5:0),10)}],vn=(s,e)=>e.some(t=>(s.materials[t]??0)>0),xc=[{id:"story",title:"守衛有事交代",text:"到村裡的守衛那裡,可以領「旅程」章節任務,完成會有獎勵。",when:s=>s.level>=2},{id:"upgrade",title:"鐵匠能強化裝備",text:"有鐵屑或墨石後,找鐵匠把裝備強化到 +9。越高越容易失敗,失敗會掉一級,+5 以上可能直接損壞。",when:s=>vn(s,["scrap","inkstone"])},{id:"gem",title:"寶石可以鑲嵌",text:"先請鐵匠為裝備打插槽(要閃幣和墨石),再把寶石鑲進去。",when:s=>vn(s,["gem_ruby","gem_sapphire","gem_topaz","gem_emerald"])},{id:"tier",title:"地城會越來越深",text:"清除過的地城再進去,會變成更深的墨層:怪物更強,寶藏更好,最多 5 層。",when:s=>s.tally.dungeons>=1},{id:"key",title:"你有一把墨窟鑰匙",text:"回到已清除過的地城門口,旁邊會多一個選項,能用鑰匙打開隱藏墨窟。",when:s=>vn(s,["ink_key"])},{id:"path",title:"可以選擇流派了",text:`你已經 ${Ao} 級並清除過隱藏墨窟。打開「角色」面板,在「流派」區選一條路。`,when:s=>s.level>=Ao&&Object.keys(s.journey.dungeons).some(e=>e.startsWith("hid:"))},{id:"tower",title:"踢踢塔開張了",text:"村子廣場中央有踢踢塔的入口:一層一層往上打,每 5 層有首領,每 10 層有大獎。",when:s=>s.level>=6},{id:"pet",title:"墨團跟著你",text:"踢踢塔打到第 5 層,小夥伴墨團會一路跟著你,定時幫你咬附近的敵人。",when:s=>(s.journey.tower?.best??0)>=5},{id:"daily",title:"每日挑戰",text:"村子廣場每天換一種規則的挑戰,每天首次通關有額外獎勵。",when:s=>s.level>=4}];class Bh{game;timer=0;constructor(e){this.game=e}totals(){return{found:this.game.discover.count(),lands:this.game.discover.totalCountries}}chapter(){return Oh[this.game.player.char.journey.story??0]??null}chapterDone(){const e=this.chapter();if(!e)return!1;const[t,a]=e.prog(this.game.player.char);return t>=a}claimChapter(){const e=this.game,t=e.player.char,a=this.chapter();if(!a||!this.chapterDone())return!1;if(a.gear&&ia(t.bag)<0)return e.bus.emit("log",{text:"背包滿了,先騰出一格再來領獎。"}),e.bus.emit("deny"),!1;t.journey.story=(t.journey.story??0)+1,t.gold+=a.glint,e.combat.grantXp(a.xp);for(const[o,n]of a.mats??[])ht(t,o,n);return a.gear&&Ko(t,ta(e.rng,{ilvl:Math.max(2,t.level+1),rarity:a.gear,classId:t.classId})),e.bus.emit("chapter",{title:a.title,done:a.done,glint:a.glint,xp:a.xp}),!0}pathUnlocked(){const e=this.game.player.char;return e.level>=Ao&&Object.keys(e.journey.dungeons).some(t=>t.startsWith("hid:"))}choosePath(e){const t=this.game,a=t.player.char,o=a.journey,n=ki[a.classId].find(i=>i.id===e);return!n||!this.pathUnlocked()||o.path===e?!1:o.path&&!Ct(a,"inkstone",Yn)?(t.bus.emit("log",{text:`重選流派需要 ${Yn} 塊墨石。`}),t.bus.emit("deny"),!1):(o.path=e,t.player.dirty=!0,t.playerSystem.recompile(!0),t.bus.emit("build:changed"),t.bus.emit("log",{text:`你選擇了流派:${n.name}。`}),!0)}update(e){const t=this.game;if(t.paused||t.player.dead||(this.timer-=e)>0)return;this.timer=2;const a=t.player.char,o=a.journey,n=this.totals();o.deeds??={},o.hints??={};for(const i of xc)if(!(o.hints[i.id]||!i.when(a))){o.hints[i.id]=1,t.bus.emit("tip",{id:i.id,title:i.title,text:i.text});break}for(const i of Mi){if(o.deeds[i.id])continue;const[r,l]=i.prog(a,n);r<l||(o.deeds[i.id]=1,a.gold+=i.glint,t.bus.emit("deed",{id:i.id,name:i.name,glint:i.glint}))}}}const Ve=le.CHUNK,Pa=le.CELL,Dt=Ve/Pa,bt=Pa,pe=30,yn=2,jh=6.2,ma=0,so=1,Pr=2,Cr={crypt:{biome:"crypt",floor:[.7,.65,.58],floor2:[.62,.59,.54],path:1,sand:0,moss:.05,wobble:0,torch:.9,decor:[["pillar",1],["cairn",.35],["stone",.35]],pools:0},cave:{biome:"cave",floor:[.62,.54,.44],floor2:[.55,.5,.43],path:.5,sand:.35,moss:.25,wobble:1.7,torch:.45,decor:[["rock",1],["crystal",.3],["mushroom",.35],["stump",.15]],pools:2}};function Uh({seed:s,theme:e="crypt"}){const t=s|0,a=Cr[e]||Cr.crypt,o=Al(a.biome).index,n=x0(t),i=new Uint8Array(pe*pe),r=new Int16Array(pe*pe).fill(-1),l=(C,S)=>C<0||S<0||C>=pe||S>=pe?ma:i[S*pe+C],c=[];for(let C=0;C<400&&c.length<9;C++){const S=3+Math.floor(n()*4),$=3+Math.floor(n()*4),P=1+Math.floor(n()*(pe-S-2)),M=1+Math.floor(n()*(pe-$-2));c.some(L=>P<L.x+L.w+1&&P+S+1>L.x&&M<L.z+L.h+1&&M+$+1>L.z)||c.push({x:P,z:M,w:S,h:$,links:0})}c.forEach((C,S)=>{for(let $=C.z;$<C.z+C.h;$++)for(let P=C.x;P<C.x+C.w;P++)i[$*pe+P]=so,r[$*pe+P]=S});const h=C=>[C.x+Math.floor(C.w/2),C.z+Math.floor(C.h/2)],p=(C,S)=>{const[$,P]=h(C),[M,L]=h(S),W=n()<.5,N=(Q,B,Z,D)=>{const K=Math.sign(Z-Q),oe=Math.sign(D-B);let $e=Q,it=B;for(;i[it*pe+$e]===ma&&(i[it*pe+$e]=so),!($e===Z&&it===D);)$e!==Z?$e+=K:it+=oe};W?(N($,P,M,P),N(M,P,M,L)):(N($,P,$,L),N($,L,M,L)),C.links++,S.links++},f=(C,S)=>{const[$,P]=h(C),[M,L]=h(S);return Math.abs($-M)+Math.abs(P-L)},u=[0],m=[];for(;u.length<c.length;){let C=null;for(const S of u)for(let $=0;$<c.length;$++){if(u.includes($))continue;const P=f(c[S],c[$]);(!C||P<C.d)&&(C={i:S,j:$,d:P})}u.push(C.j),m.push([C.i,C.j])}for(const[C,S]of m)p(c[C],c[S]);for(let C=0;C<2&&c.length>4;C++){const S=Math.floor(n()*c.length),$=Math.floor(n()*c.length);S!==$&&f(c[S],c[$])<14&&p(c[S],c[$])}const v=c.map((C,S)=>S).sort((C,S)=>c[S].z+c[S].h-(c[C].z+c[C].h))[0],x=new Int32Array(pe*pe).fill(-1);{const[C,S]=h(c[v]),$=[S*pe+C];x[$[0]]=0;for(let P=0;P<$.length;P++){const M=$[P],L=M%pe,W=M/pe|0;for(const[N,Q]of[[1,0],[-1,0],[0,1],[0,-1]]){const B=L+N,Z=W+Q,D=Z*pe+B;l(B,Z)!==ma&&x[D]<0&&(x[D]=x[M]+1,$.push(D))}}}const b=C=>{const[S,$]=h(c[C]);return x[$*pe+S]};let y=-1,k=-1;c.forEach((C,S)=>{if(S===v)return;const $=b(S)+C.w*C.h*.4;$>k&&(k=$,y=S)});let _=-1,z=-1;c.forEach((C,S)=>{if(S===v||S===y)return;const $=b(S)+(C.links<=1?20:0);$>z&&(z=$,_=S)});let E=a.pools;c.forEach((C,S)=>{if(E<=0||S===v||S===y||S===_||C.w<5||C.h<4)return;E--;const $=C.x+1+Math.floor(n()*(C.w-3)),P=C.z+1+Math.floor(n()*(C.h-3));for(let M=P;M<P+2;M++)for(let L=$;L<$+2;L++)i[M*pe+L]=Pr});const I=c.map((C,S)=>S===v?"entrance":S===y?"boss":S===_?"hoard":"hall"),F=(C,S)=>[C*bt+bt/2,S*bt+bt/2],O=c.map((C,S)=>{const[$,P]=h(C),[M,L]=F($,P);return{kind:I[S],x:M,z:L,x0:C.x*bt,z0:C.z*bt,x1:(C.x+C.w)*bt,z1:(C.z+C.h)*bt,tiles:C.w*C.h,index:S}});function G(C,S){let $=C,P=S;return a.wobble&&($+=Be(C*.19,S*.19,t+3)*a.wobble,P+=Be(C*.19+40,S*.19-17,t+4)*a.wobble),l(Math.floor($/bt),Math.floor(P/bt))}function ge(C,S){const $=G(C,S);return $===ma?jh+Be(C*.3,S*.3,t+5)*.35:$===Pr?-.55:yn+Be(C*.15,S*.15,t+6)*.1}const ze=new Set,X=`d${t}:hoard`;function Se(C,S){if(l(C,S)!==so)return null;const P=r[S*pe+C],M=P>=0?c[P]:null,[L,W]=F(C,S),N=B=>he(C*7+B,S*13-B,t+900+B);if(M){const[B,Z]=h(M);if(C===B&&S===Z)return P===v?{id:"waystone",x:L,z:W,rot:0,scale:.9,seed:.3}:P===_?{id:"chest",x:L,z:W,rot:N(1)*6.28,pal:ze.has(X)?1:0,key:X}:null;if(P===y&&e==="crypt"&&(C===M.x||C===M.x+M.w-1)&&(S===M.z||S===M.z+M.h-1))return{id:"pillar",x:L,z:W,rot:N(2)*6.28,seed:.9}}const Q=[[1,0],[-1,0],[0,1],[0,-1]].filter(([B,Z])=>l(C+B,S+Z)===ma);if(Q.length&&N(3)<a.torch*.42&&(C+S)%2===0){const[B,Z]=Q[Math.floor(N(4)*Q.length)],D=L+B*1.35,K=W+Z*1.35;return{id:"torch",x:D,z:K,rot:Math.atan2(B,-Z),seed:N(5)}}if(M&&Q.length&&N(6)<.28){const[B]=a.decor.find(([,K],oe)=>N(7+oe)<K*.5)||[];if(!B)return null;const Z=zo(B),D=Math.max(0,Pa/2-Z.reach*1-.1);return{id:B,x:L+(N(12)*2-1)*D,z:W+(N(13)*2-1)*D,rot:N(14)*6.28,seed:N(15),scale:J(Z.scale[0],Z.scale[1],N(16))}}return null}function Ke(C,S){const $=C*Ve,P=S*Ve,M={cx:C,cz:S,minH:1e9,maxH:-1e9,height:new Float32Array(Ve*Ve*4),color:new Uint8Array(Ve*Ve*4),mat:new Uint8Array(Ve*Ve*4),propsA:new Float32Array(Dt*Dt*4),propsB:new Uint8Array(Dt*Dt*4),biome:new Uint8Array(Ve*Ve).fill(o),props:[]};for(let N=0;N<Ve;N++)for(let Q=0;Q<Ve;Q++){const B=$+Q,Z=P+N,D=(N*Ve+Q)*4,K=ge(B,Z),oe=K>yn+1.6;let $e=0;if(!oe)for(const[Ya,Ga]of[[2,0],[-2,0],[0,2],[0,-2],[3,3],[-3,-3],[3,-3],[-3,3]])ge(B+Ya,Z+Ga)>yn+1.6&&$e++;const it=.5+.5*Be(B*.09,Z*.09,t+7);M.height[D]=K,M.height[D+1]=oe?0:Math.min(.55,$e*.09),M.height[D+2]=0,M.height[D+3]=K<.6?1:0;const Rs=oe?[.55,.52,.5]:[J(a.floor[0],a.floor2[0],it),J(a.floor[1],a.floor2[1],it),J(a.floor[2],a.floor2[2],it)];M.color[D]=Rs[0]*255,M.color[D+1]=Rs[1]*255,M.color[D+2]=Rs[2]*255,M.color[D+3]=oe||K<.6?0:a.path*255;const Ka=oe?0:Oe(a.moss*(.5+Be(B*.2,Z*.2,t+8)),0,1);M.mat[D]=Ka*255,M.mat[D+1]=oe?0:a.sand*255,M.mat[D+2]=0,M.mat[D+3]=oe?255:0,K<M.minH&&(M.minH=K),K>M.maxH&&(M.maxH=K)}const L=C*Dt,W=S*Dt;for(let N=0;N<Dt;N++)for(let Q=0;Q<Dt;Q++){const B=Se(L+Q,W+N);if(!B)continue;const Z=zo(B.id),D={def:Z,type:Z.type,x:B.x,y:ge(B.x,B.z)-.04,z:B.z,scale:B.scale||1,rot:B.rot||0,seed:B.seed??.5,pal:B.pal||0,key:B.key},K=(N*Dt+Q)*4;M.propsA[K]=D.x-($+(Q+.5)*Pa),M.propsA[K+1]=D.z-(P+(N+.5)*Pa),M.propsA[K+2]=D.y,M.propsA[K+3]=D.type,M.propsB[K]=(D.rot/6.2832%1+1)%1*255,M.propsB[K+1]=Oe(D.scale/2,0,1)*255,M.propsB[K+2]=D.seed*255,M.propsB[K+3]=D.pal,M.props.push(D),M.maxH=Math.max(M.maxH,D.y+Z.height*D.scale)}return M}const Ls={siteAt:()=>null,near:()=>null,inRange:()=>[]},Vt=C=>O.find(S=>S.kind===C);return{seed:t,theme:e,height:ge,generateChunk:Ke,opened:ze,hoardKey:X,sites:Ls,finds:{findAt:()=>null,near:()=>null,inRange:()=>[]},rooms:O,entrance:Vt("entrance"),boss:Vt("boss"),hoard:Vt("hoard"),size:pe*bt,open:(C,S)=>G(C,S)===so&&ge(C,S)>1}}const vs=2.8,Sr=[{id:"swarm",name:"蜂擁日",desc:"怪物數量增加一半。"},{id:"elite",name:"菁英日",desc:"每個大廳都有菁英領頭,數量更多。"},{id:"hoard",name:"寶藏日",desc:"怪物較少,但獎勵加倍。"}],Tr=()=>{const s=new Date;return`${s.getFullYear()}-${s.getMonth()+1}-${s.getDate()}`},ao=s=>Sr[Tt.hash(s,7)%Sr.length];class Kh{game;d=null;trip=null;promptTimer=0;prompt=null;heading=null;cache=new Map;outsideView=null;constructor(e){this.game=e}reset(){this.d=null,this.trip=null,this.prompt=null,this.heading=null,this.game.bus.emit("interact:prompt",null)}get dungeonName(){return this.d?.ref.name??null}get progress(){const e=this.d;return e?{killed:e.killed,total:e.total,cleared:e.cleared,bossAlive:!!e.boss&&!e.boss.dead}:null}goal(){const e=this.d;return e?e.boss&&!e.boss.dead?{x:e.boss.x,z:e.boss.z}:e.gen.entrance?{x:e.gen.entrance.x,z:e.gen.entrance.z}:null:null}interactables(){const e=this.game,t=e.player,a=[];if(!this.d){for(const i of e.world.sites.inRange(t.x,t.z,40)){if(i.kind==="town"){const l=t.char.journey.tower?.best??0;a.push({x:i.x,z:i.z,r:vs+1.4,label:`踢踢塔:從第 1 層開始${l?`(最高 ${l} 層)`:""}`,act:()=>this.enterTower(1,i)});const c=Tr(),h=ao(c),p=t.char.journey.daily===c;a.push({x:i.x+1.6,z:i.z-1.4,r:vs+1.4,label:`每日墨窟:${h.name}(${h.desc})${p?"今日已完成,仍可練習":""}`,act:()=>this.enterDaily(i)}),l>=3&&a.push({x:i.x,z:i.z+1.4,r:vs+1.4,label:`踢踢塔:從第 ${l+1} 層繼續`,act:()=>this.enterTower(l+1,i)});continue}if(i.kind!=="dungeon"||!i.door)continue;const r=!!t.char.journey.dungeons[i.key];if(a.push({x:i.door.x,z:i.door.z,r:vs,label:`進入${i.name}${r?`(已清除 · 墨層 ${this.tierOf(i.key)+1})`:""}`,act:()=>this.enter(i)}),r&&(t.char.materials.ink_key??0)>0){const l=`hid:${i.key}`,c=!!t.char.journey.dungeons[l];a.push({x:i.door.x+1.6,z:i.door.z,r:vs,label:`用墨窟鑰匙開啟${i.name}的隱藏墨窟${c?"(已清除)":""}`,act:()=>this.enter(i,!0),priority:0})}}return a}const o=this.d,n=o.gen;if(n.entrance&&a.push({x:n.entrance.x,z:n.entrance.z,r:vs+.6,label:`離開${o.ref.name}`,act:()=>this.leaveWithFade()}),n.hoard&&!n.opened.has(n.hoardKey)&&a.push({x:n.hoard.x,z:n.hoard.z,r:vs,label:"打開寶藏",act:()=>this.openHoard()}),o.cleared&&o.ref.key.startsWith("tower:")){const i=Number(o.ref.key.slice(6))+1;a.push({x:t.x,z:t.z,r:1e9,label:`登上第 ${i} 層(走到入口可離開)`,act:()=>this.enterTower(i),priority:-.5})}return o.cleared&&a.push({x:t.x,z:t.z,r:1e9,label:`離開${o.ref.name}`,act:()=>this.leaveWithFade(),priority:-1}),a}nearest(){const e=this.game.player;let t=null,a=1e9;for(const o of this.interactables()){const n=Math.hypot(o.x-e.x,o.z-e.z)-(o.priority??0)*1e6;Math.hypot(o.x-e.x,o.z-e.z)<=o.r&&n<a&&(a=n,t=o)}return t}interact(){if(this.trip||this.game.player.dead)return!1;const e=this.nearest();return e?(e.act(),!0):!1}clickInteract(e){const t=this.game,a=t.world.raycast(e.origin,e.dir);if(!a)return!1;for(const o of this.interactables())if(!(o.r>100)&&Math.hypot(a.x-o.x,a.z-o.z)<2.4){this.heading=o;const n=t.player;return n.moveTo={x:o.x,z:o.z},n.pursue=!1,n.target=null,n.queued=null,!0}return!1}update(e){const t=this.game,a=t.player;if(this.trip){const n=this.trip;n.t+=e,!n.moved&&n.t>.55&&(n.moved=!0,n.go(),t.look.fadeGoal=1),n.t>1.3&&(this.trip=null);return}if(t.paused)return;if(this.heading&&Math.hypot(this.heading.x-a.x,this.heading.z-a.z)<=this.heading.r){const n=this.heading;this.heading=null,n.act()}else this.heading&&!a.moveTo&&(this.heading=null);if((this.promptTimer-=e)<=0){this.promptTimer=.12;const n=a.dead?null:this.nearest();if(n!==this.prompt&&n?.label!==this.prompt?.label){this.prompt=n;const i=t.settings,r=t.input.lastDevice==="pad"?Co(i.pad.interact):t.touch?"輕觸":ka(i.keys.interact[0]);t.bus.emit("interact:prompt",n?{text:n.label,key:r}:null)}}const o=this.d;o&&o.boss&&o.boss.gone&&!o.cleared&&!o.boss.dead&&(o.boss=null)}dressEnv(e){this.d&&(e.night=.62,e.gold=0,e.cloud=.6,e.keyDir=[.12,.98,.16],e.sunDir=[.12,.98,.16],e.moonDir=[.12,.98,.16])}fade(e){this.trip={t:0,moved:!1,go:e},this.game.look.fadeGoal=0}tierOf(e){return Math.min(5,this.game.player.char.journey.dungeons[e]?.cleared??0)}enter(e,t=!1){const a=this.game,o=a.player;if(o.calm<1.5&&a.monsters.some(h=>!h.dead&&h.ai.state==="chase")){a.bus.emit("log",{text:"有生物緊追在後時不行。"}),a.bus.emit("deny");return}if(t&&!Ct(o.char,"ink_key",1))return;const n=t?`hid:${e.key}`:e.key,i=this.tierOf(n),r=Math.max(1,Js(Math.hypot(e.x,e.z))+1)+i*2+(t?5:0),l=t?`隱藏墨窟·${e.name}`:e.name,c={kind:"dungeon",key:n,name:i?`${l}·墨層 ${i+1}`:l,theme:t?e.delve==="cave"?"crypt":"cave":e.delve??"crypt",level:r,seed:Tt.hash(n,a.seed),x:e.x,z:e.z};a.bus.emit("travel",{name:e.name}),this.fade(()=>this.build(c,e.biome??a.overworld.biome(e.x,e.z).id))}enterTower(e,t){const a=this.game,o=a.player;if(o.calm<1.5&&a.monsters.some(l=>!l.dead&&l.ai.state==="chase")){a.bus.emit("log",{text:"有生物緊追在後時不行。"}),a.bus.emit("deny");return}const n=t??(this.d?{x:this.d.ref.x,z:this.d.ref.z}:{x:0,z:0}),i=["meadow","pinewood","marsh","frost","heath","capwood","cinder","birchwood","amberwood","highland"],r={kind:"dungeon",key:`tower:${e}`,name:`踢踢塔 第 ${e} 層`,theme:e%3===0?"cave":"crypt",level:Math.max(1,o.char.level)+Math.floor(e/2),seed:Tt.hash(`tower:${e}`,a.seed),x:n.x,z:n.z};a.bus.emit("travel",{name:r.name}),this.fade(()=>this.build(r,i[(e-1)%i.length]))}enterDaily(e){const t=this.game,a=t.player;if(a.calm<1.5&&t.monsters.some(i=>!i.dead&&i.ai.state==="chase")){t.bus.emit("log",{text:"有生物緊追在後時不行。"}),t.bus.emit("deny");return}const o=Tr(),n={kind:"dungeon",key:`daily:${o}`,name:`每日墨窟·${ao(o).name}`,theme:Tt.hash(o,3)%2?"cave":"crypt",level:Math.max(3,a.char.level)+2,seed:Tt.hash(`daily:${o}`,t.seed),x:e.x,z:e.z};t.bus.emit("travel",{name:n.name}),this.fade(()=>this.build(n,["meadow","pinewood","marsh","frost","heath","capwood","cinder"][Tt.hash(o,5)%7]))}build(e,t){const a=this.game,o=a.player;let n=this.cache.get(e.key);if(!n){const l=Uh({seed:e.seed,theme:e.theme});n=new Dl(e.seed,l),this.cache.size>3&&this.cache.delete(this.cache.keys().next().value),this.cache.set(e.key,n)}const i=n.gen;this.clearStage(),a.useWorld(n),o.char.zone=e;const r=i.entrance??i.rooms[0];o.x=r.x+2.2,o.z=r.z+2.2,o.y=n.surface(o.x,o.z),a.camera.target=[o.x,o.y+1,o.z],this.outsideView=[a.camera.goal.pitch,a.camera.goal.distance],a.camera.goal.pitch=Math.max(a.camera.goal.pitch,1.02),a.camera.goal.distance=Math.min(a.camera.goal.distance,15),a.fillWorld(),this.d={ref:e,world:n,gen:i,total:0,killed:0,boss:null,cleared:!1},this.stock(this.d,t),a.bus.emit("zone:enter",{zone:e,name:e.name}),a.bus.emit("travel:arrive",{x:o.x,y:o.y,z:o.z,name:e.name}),a.save()}stock(e,t){const a=this.game,o=new Tt(e.ref.seed^1540483477),n=(Al(t)?.monsters??[["sproutling",1]]).filter(([c])=>Xs[c]),i=e.ref.level,r=a.spawner;let l=1+(i>=12?1:0)+this.tierOf(e.ref.key);for(const c of e.gen.rooms){if(c.kind==="entrance")continue;const h=()=>{for(let g=0;g<20;g++){const v=c.x0+1.5+o.next()*(c.x1-c.x0-3),x=c.z0+1.5+o.next()*(c.z1-c.z0-3);if(e.gen.open(v,x))return[v,x]}return[c.x,c.z]},p=e.ref.key.startsWith("tower:")?Number(e.ref.key.slice(6)):0;if(c.kind==="boss"){const g=[...n].sort((x,b)=>Xs[b[0]].hp-Xs[x[0]].hp)[0][0],v=!p||p%5===0;e.boss=r.spawnMonster(v?g:o.weighted(n),c.x,c.z,i,v?{rank:"boss",affixes:r.rollAffixes(i,p&&p%10===0?2:1,!0),resident:!0}:{rank:"elite",affixes:r.rollAffixes(i,1),resident:!0});for(let x=0;x<2;x++){const[b,y]=h();this.resident(r.spawnMonster(o.weighted(n),b,y,i,{resident:!0}))}e.total+=3;continue}const f=e.ref.key.startsWith("daily:")?ao(e.ref.key.slice(6)).id:"",u=Math.max(2,Math.min(10,Math.round(c.tiles*.32*(f==="swarm"?1.5:f==="elite"?1.2:f==="hoard"?.6:1)))),m=(l>0||f==="elite")&&c.kind==="hall"&&(f==="elite"||o.chance(.5));m&&l--;for(let g=0;g<u;g++){const[v,x]=h(),b=r.spawnMonster(o.weighted(n),v,x,i,g===0&&m?{rank:"elite",affixes:r.rollAffixes(i),resident:!0}:{resident:!0});this.resident(b)}e.total+=u}}resident(e){e.resident=!0}onKill(e){const t=this.d,a=this.game;if(!(!t||!e.resident)&&(t.killed++,e===t.boss&&!t.cleared)){t.cleared=!0;const o=a.player.char.journey;if(t.ref.key.startsWith("tower:")){this.towerCleared(Number(t.ref.key.slice(6)));return}if(t.ref.key.startsWith("daily:")){this.dailyCleared(t.ref.key.slice(6));return}const n=!o.dungeons[t.ref.key];if(o.dungeons[t.ref.key]={cleared:(o.dungeons[t.ref.key]?.cleared??0)+1},n&&(a.player.char.tally.dungeons++,a.combat.grantXp(Math.round(60+t.ref.level*30))),t.ref.key.startsWith("hid:")){const r=["gem_ruby","gem_sapphire","gem_topaz","gem_emerald"];for(let l=0;l<2;l++)ht(a.player.char,a.rng.pick(r),1);ht(a.player.char,"inkstone",1),a.loot.chest(t.boss.x,t.boss.z+1.2,t.ref.level+2,"boss"),a.bus.emit("log",{text:"隱藏墨窟的寶藏:2 顆寶石與 1 塊墨石已放進你的背包。"})}else a.rng.chance(n?.4:.8)&&(ht(a.player.char,"ink_key",1),a.bus.emit("log",{text:"首領身上掉出一把墨窟鑰匙。"}));a.bounties.progress(),a.bus.emit("dungeon:cleared",{name:t.ref.name,first:n})}}dailyCleared(e){const t=this.game,a=t.player.char,o=this.d;if(a.journey.daily===e){t.bus.emit("log",{text:"今天的每日獎勵已經領過了。"});return}a.journey.daily=e;const n=ao(e).id==="hoard"?2:1,i=["gem_ruby","gem_sapphire","gem_topaz","gem_emerald"];for(let r=0;r<2*n;r++)ht(a,t.rng.pick(i),1);ht(a,"inkstone",n),t.rng.chance(.5*n)&&ht(a,"ink_key",1);for(let r=0;r<n;r++)t.loot.chest(o.boss.x,o.boss.z+1.2,o.ref.level+1,"boss");t.combat.grantXp(Math.round(60+o.ref.level*20)),t.bus.emit("log",{text:"每日墨窟完成:寶石、墨石與寶箱已到手。明天再來。"}),t.save()}towerCleared(e){const t=this.game,a=t.player.char,o=this.d,n=a.journey.tower??={best:0},i=e>n.best;i&&(n.best=e),a.gold+=10+e*6,t.combat.grantXp(Math.round(20+e*12)),e%5===0&&t.loot.chest(o.boss.x,o.boss.z+1.2,o.ref.level+1,"boss"),e%10===0&&(ht(a,"ink_key",1),ht(a,"inkstone",2),t.bus.emit("log",{text:"第 "+e+" 層的大獎:1 把墨窟鑰匙與 2 塊墨石。"})),t.bounties.progress(),t.bus.emit("tower",{floor:e,record:i}),t.save()}openHoard(){const e=this.d,t=this.game;if(!e||!e.gen.hoard||e.gen.opened.has(e.gen.hoardKey))return;e.gen.opened.add(e.gen.hoardKey);const[a,o]=e.world.refreshAt(e.gen.hoard.x,e.gen.hoard.z);t.renderer.worldTex.refresh(a,o),t.loot.chest(e.gen.hoard.x,e.gen.hoard.z+1.2,e.ref.level,"chest"),t.bus.emit("found",{kind:"cache",name:"寶藏",count:t.discover.count(),x:e.gen.hoard.x,y:e.world.surface(e.gen.hoard.x,e.gen.hoard.z),z:e.gen.hoard.z})}leaveWithFade(){this.game.bus.emit("travel",{name:"戶外"}),this.fade(()=>this.leave(!1))}leave(e){const t=this.game,a=t.player,o=this.d;o&&(this.clearStage(),this.d=null,t.useWorld(t.overworld),a.char.zone={kind:"overworld"},a.x=o.ref.x+1.5,a.z=o.ref.z+4.2,a.y=t.world.surface(a.x,a.z),t.camera.target=[a.x,a.y+1,a.z],this.outsideView&&([t.camera.goal.pitch,t.camera.goal.distance]=this.outsideView,this.outsideView=null),t.spawner.reset(),t.fillWorld(),t.bus.emit("zone:enter",{zone:a.char.zone,name:t.world.biome(a.x,a.z).name}),t.bus.emit("interact:prompt",null))}clearStage(){const e=this.game,t=e.player;e.entities.clear(a=>a===t),e.monsters=[],e.loot.reset(),e.skills.reset(),e.hazards.clear(),e.fx.clear(),t.target=null,t.pursue=!1,t.moveTo=null,t.dash=null,t.cast=null,t.queued=null,this.prompt=null,this.heading=null}}const re=s=>({ok:!1,reason:s}),wc=[{name:"紅色補藥",heal:"45%",needs:{},glint:0},{name:"強效補藥",heal:"56%",needs:{sprout_leaf:6,puff_spore:4},glint:120},{name:"特效補藥",heal:"67%",needs:{hog_bristle:6,wisp_ember:4},glint:600},{name:"爐火補藥",heal:"79%",needs:{crag_shard:8,snap_claw:6,inkstone:1},glint:2400},{name:"長者補藥",heal:"90%",needs:{crag_shard:14,wisp_ember:10,inkstone:3},glint:9e3}],Yh=[{id:"weapon",name:"武器",slot:"weapon"},{id:"offhand",name:"副手",slot:"offhand"},{id:"helm",name:"頭盔",slot:"helm"},{id:"chest",name:"胸甲",slot:"chest"},{id:"gloves",name:"手套",slot:"gloves"},{id:"legs",name:"腿甲",slot:"legs"},{id:"boots",name:"靴子",slot:"boots"},{id:"amulet",name:"護身符",slot:"amulet"},{id:"ring",name:"戒指",slot:"ring"}];class Ut{game;constructor(e){this.game=e}changed(){this.game.bus.emit("inventory:changed")}sell(e){const t=this.game.player.char,a=t.bag[e];if(!a)return re("那裡什麼都沒有。");t.bag[e]=null;const o=qa(a);return t.gold+=o,this.game.bus.emit("trade",{sold:a.base,total:o}),this.changed(),{ok:!0}}sellJunk(){const e=this.game.player.char;let t=0;return e.bag.forEach((a,o)=>{a?.junk&&(t+=qa(a),e.bag[o]=null)}),t&&(e.gold+=t,this.game.bus.emit("trade",{total:t}),this.changed()),t}salvage(e){const t=this.game.player.char,a=t.bag[e];if(!a)return re("那裡什麼都沒有。");t.bag[e]=null;for(const o of Bn(a))ht(t,o.id,o.n);return this.game.bus.emit("trade",{made:"salvage"}),this.game.bus.emit("log",{text:`拆解獲得:${Bn(a).map(o=>`${o.n} 個${Ie[o.id].name}`).join("、")}。`}),this.changed(),{ok:!0}}sellMaterials(){const e=this.game.player.char;let t=0;for(const a of Object.keys(e.materials))["scrap","thread","inkstone"].includes(a)||a.startsWith("gem_")||(t+=(Ie[a]?.value??1)*e.materials[a],delete e.materials[a]);return t&&(e.gold+=t,this.game.bus.emit("trade",{total:t}),this.changed()),t}nextTonic(){return wc[this.game.player.char.potionTier+1]??null}brewTonic(){const e=this.game,t=e.player.char,a=this.nextTonic();if(!a)return re("你的補藥已經強到不能再強了。");if(t.gold<a.glint)return re("閃幣不足。");for(const[o,n]of Object.entries(a.needs))if(Ft(t,o)<n)return re(`你需要 ${n} 個${Ie[o].name}。`);for(const[o,n]of Object.entries(a.needs))Ct(t,o,n);return t.gold-=a.glint,t.potionTier++,t.potions=e.player.build.derived.potionCharges,e.bus.emit("trade",{made:"tonic"}),e.bus.emit("log",{text:`你的補藥現在是<em>${a.name}</em>。`}),this.changed(),{ok:!0}}refill(){const e=this.game.player;return e.char.potions=e.build.derived.potionCharges,this.game.bus.emit("drink",{item:"refill"}),{ok:!0}}gamblePrice(){return Math.round(60+this.game.player.char.level*14)}gamble(e){const t=this.game,a=t.player.char,o=this.gamblePrice();if(a.gold<o)return re("閃幣不足。");if(ia(a.bag)<0)return re("你的背包滿了。");const n=t.player.build.cls,i=fi.filter(c=>c.slot===e&&cc(n,c));if(!i.length)return re("鐵匠沒有這類東西可以給你。");const r=dc(t.rng,{magicFind:1.4,rank:"chest",ilvl:a.level}),l=ta(t.rng,{ilvl:a.level,rarity:r==="common"?"magic":r,classId:a.classId,base:t.rng.pick(i).id});return a.gold-=o,Ko(a,l),t.bus.emit("trade",{bought:l.base}),this.changed(),{ok:!0}}enchantCost(e){return{glint:Math.round(40+e.ilvl*9),thread:e.rarity==="legendary"||e.rarity==="unique"?3:1}}enchant(e,t){const a=this.game,o=a.player.char,n=e.bag!==void 0?o.bag[e.bag]:e.slot?o.equipment[e.slot]:null;if(!n)return re("那裡什麼都沒有。");if(n.rarity==="unique")return re("傳奇裝備無法更改。");if(!n.affixes[t])return re("沒有這個詞綴。");const r=this.enchantCost(n);if(o.gold<r.glint)return re("閃幣不足。");if(Ft(o,"thread")<r.thread)return re(`你需要 ${r.thread} 條鍍金線。`);const l=ta(a.rng,{ilvl:n.ilvl,rarity:"rare",base:n.base,classId:o.classId}),c=new Set(n.affixes.map(f=>f.id)),h=new Set(n.affixes.filter((f,u)=>u!==t).map(f=>ws[f.id]?.group).filter(Boolean)),p=l.affixes.find(f=>!c.has(f.id)&&!(ws[f.id]?.group&&h.has(ws[f.id].group)))??{id:Bo[0].id,roll:a.rng.next()};return o.gold-=r.glint,Ct(o,"thread",r.thread),n.affixes[t]=p,e.slot&&(a.player.dirty=!0),a.bus.emit("trade",{made:"enchant"}),this.changed(),{ok:!0}}static BREWS=[{mat:"hog_bristle",n:4,boon:"fleet"},{mat:"wisp_ember",n:4,boon:"quick"},{mat:"crag_shard",n:3,boon:"hale"},{mat:"puff_spore",n:4,boon:"siphon"},{mat:"ember_bristle",n:3,boon:"kindled"},{mat:"frost_ember",n:3,boon:"keen"},{mat:"moss_shard",n:3,boon:"ironbound"},{mat:"elder_cap",n:3,boon:"mending"}];brewCost(){return Math.round(20+this.game.player.char.level*3)}brewBoon(e){const t=this.game,a=t.player.char,o=Ut.BREWS[e];return o?a.gold<this.brewCost()?re("閃幣不足。"):Ft(a,o.mat)<o.n?re(`你需要 ${o.n} 份${Ie[o.mat].name}。`):(a.gold-=this.brewCost(),Ct(a,o.mat,o.n),a.journey.boon={id:o.boon,left:tt[o.boon].seconds},t.player.dirty=!0,t.playerSystem.recompile(!0),o.boon==="hale"&&(t.player.hp=Math.min(t.player.maxHp,t.player.hp+t.player.maxHp*.2)),t.bus.emit("boon",{id:o.boon,name:tt[o.boon].name,desc:tt[o.boon].desc,entity:t.player}),this.changed(),{ok:!0}):re("沒有這個配方。")}static KEY_RECIPE=[["bat_wing",3],["snake_scale",3],["inkstone",1]];forgeKey(){const e=this.game,t=e.player.char;for(const[a,o]of Ut.KEY_RECIPE)if(Ft(t,a)<o)return re(`你需要 ${o} 份${Ie[a].name}。`);for(const[a,o]of Ut.KEY_RECIPE)Ct(t,a,o);return ht(t,"ink_key",1),this.changed(),{ok:!0}}socketCost(e){return{glint:Math.round(60+e.ilvl*12)*((e.sockets??0)+1),ink:(e.sockets??0)+1}}addSocket(e){const t=this.game,a=t.player.char,o=a.equipment[e];if(!o)return re("那裡什麼都沒有。");if((o.sockets??0)>=Hn)return re("孔已經開滿了。");const n=this.socketCost(o);return a.gold<n.glint?re("閃幣不足。"):Ft(a,"inkstone")<n.ink?re(`你需要 ${n.ink} 塊墨石。`):(a.gold-=n.glint,Ct(a,"inkstone",n.ink),o.sockets=(o.sockets??0)+1,o.gems=[...o.gems??[],null].slice(0,o.sockets),t.bus.emit("trade",{made:"socket"}),this.changed(),{ok:!0})}socketGem(e,t,a){const o=this.game,n=o.player.char,i=n.equipment[e];if(!i||t>=(i.sockets??0))return re("沒有這個孔。");if(!mi[a])return re("那不是寶石。");if(Ft(n,a)<1)return re("你沒有這種寶石。");Ct(n,a,1);const r=[...i.gems??[]];for(;r.length<(i.sockets??0);)r.push(null);return r[t]=a,i.gems=r,o.player.dirty=!0,o.bus.emit("trade",{made:"gem"}),this.changed(),{ok:!0}}static PLUS_ODDS=[1,1,1,.8,.65,.5,.4,.3,.2];plusCost(e){const t=e.plus??0;return{glint:Math.round((30+e.ilvl*6)*(t+1)),scrap:2*(t+1),odds:Math.min(1,(Ut.PLUS_ODDS[t]??0)+(t>=3&&this.game.player.char.journey.hardForge?.1:0))}}upgrade(e){const t=this.game,a=t.player.char,o=a.equipment[e];if(!o)return re("那裡什麼都沒有。");const n=o.plus??0;if(n>=sc)return re("已經強化到頂了。");const i=this.plusCost(o);if(a.gold<i.glint)return re("閃幣不足。");if(Ft(a,"scrap")<i.scrap)return re(`你需要 ${i.scrap} 份鐵屑。`);a.gold-=i.glint,Ct(a,"scrap",i.scrap);const r=t.rng.next()<i.odds;if(r)o.plus=n+1;else if(n>=5){if(a.journey.hardForge)return delete a.equipment[e],ht(a,"inkstone",1),t.bus.emit("trade",{made:"upgrade-break"}),t.player.dirty=!0,this.changed(),{ok:!0,success:!1};o.plus=n-1}return t.player.dirty=!0,t.bus.emit("trade",{made:r?"upgrade":"upgrade-fail"}),this.changed(),{ok:!0,success:r}}deposit(e,t){const a=_h(this.game.player.char,this.game.stash[t],e);return a.ok&&(this.changed(),this.game.persistAccount()),a}withdraw(e,t){const a=Mh(this.game.player.char,this.game.stash[t],e);return a.ok&&(this.changed(),this.game.persistAccount()),a}}const Te={content:0,focused:1,hurt:2,joy:3,worried:4,surprised:5,fallen:6},Er={0:0,1:1,4:2,3:3,5:4,2:5,6:6};class Gh{game;moment=Te.content;left=0;cheer=new Map;constructor(e){this.game=e;const t=e.bus;t.on("damage",a=>{a.target===e.player&&!a.dot&&!a.blocked&&a.amount>0&&this.feel(Te.hurt,.55)}),t.on("levelup",()=>this.feel(Te.joy,2.4)),t.on("item:legendary",()=>this.feel(Te.joy,1.8)),t.on("dungeon:cleared",()=>this.feel(Te.joy,2.4)),t.on("bounty:claimed",()=>this.feel(Te.joy,1.8)),t.on("boon",()=>this.feel(Te.joy,1.4)),t.on("evade",()=>this.feel(Te.surprised,.4)),t.on("boss:spawn",()=>this.feel(Te.surprised,1.4)),t.on("npc:talk",a=>this.cheer.set(a,2.6))}feel(e,t){this.left>0&&Er[e]<Er[this.moment]||(this.moment=e,this.left=t)}reset(){this.moment=Te.content,this.left=0,this.cheer.clear()}update(e){const t=this.game.player;this.left=Math.max(0,this.left-e),t.face=t.dead?Te.fallen:this.left>0?this.moment:t.cast?Te.focused:t.hp<t.maxHp*.3?Te.worried:Te.content;for(const[a,o]of this.cheer){const n=o-e;n<=0||a.gone?(a.face=Te.content,this.cheer.delete(a)):(a.face=Te.joy,this.cheer.set(a,n))}}}const Xh=.14,Wh=.06,Ar=.3;class Vh{canvas;bus=new J0;input;rng;seed;settings;touch;reducedMotion=!1;world;overworld;renderer;camera;env;entities=new id;monsters=[];player;hour=Rt.START_HOUR;biome;look={hurt:0,fade:0,fadeGoal:1};stop=0;low=!1;paused=!0;started=!1;menuPause=!1;time=0;saveTimer=8;warmed=!1;lastFrame=0;fps=60;persist;stash;persistAccount;fx;combat;skills;status;loot;bounties;controls;spawner;view;tutorial;hazards;discover;stakes;deeds;zones;vendors;playerSystem;faces;systems;constructor(e,t){this.canvas=e,this.settings=t.settings,this.touch=t.touch,this.persist=t.persist,this.stash=t.stash,this.persistAccount=t.persistAccount,this.seed=t.seed,this.rng=new Tt(Date.now()^t.seed),this.input=new sd(e,t.settings.keys,t.settings.pad),this.overworld=new Dl(t.seed),this.world=this.overworld,this.renderer=new V0(e,this.world,{lite:t.touch||t.settings.quality==="low"}),t.settings.quality==="high"&&(this.renderer.quality="high"),this.camera=new Q0,this.env=rd(),this.biome=this.world.biome(0,0),this.fx=new ud(this),this.combat=new _i(this),this.status=new mh(this),this.loot=new Th(this),this.skills=new ph(this),this.bounties=new Eh(this),this.controls=new jd(this),this.spawner=new bh(this),this.view=new bd(this),this.tutorial=new Ah(this),this.hazards=new Dh(this),this.discover=new Hh(this),this.stakes=new Fh(this),this.deeds=new Bh(this),this.zones=new Kh(this),this.vendors=new Ut(this),this.playerSystem=new Jd(this),this.faces=new Gh(this),this.systems=[this.controls,this.playerSystem,new uh(this),this.hazards,this.skills,this.status,this.loot,this.spawner,this.discover,this.zones,this.bounties,this.stakes,this.deeds,this.tutorial,this.faces,new Ih(this),this.fx],this.loadCharacter(t.char),this.applySettings(t.settings),this.resize(),addEventListener("resize",()=>this.resize()),addEventListener("beforeunload",()=>this.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.save()})}loadCharacter(e){this.player&&this.save(),this.entities.clear(()=>!1),this.monsters=[],this.world!==this.overworld&&this.useWorld(this.overworld),e.zone.kind==="dungeon"&&(e.pos={x:e.zone.x+1.5,z:e.zone.z+4.2},e.zone={kind:"overworld"}),this.player=this.entities.add(Qd(this,e)),this.hour=e.hour;for(const t of this.systems)t.reset?.();this.playerSystem.recompile(!0),this.biome=this.world.biome(this.player.x,this.player.z),this.camera.target=[this.player.x,this.player.y+1,this.player.z],this.fillWorld(),this.bus.emit("character:loaded",this.player)}useWorld(e){this.world=e,this.renderer.setWorld(e)}fillWorld(){const e=this.player;for(;this.renderer.worldTex.update(e.x,e.z,16)>0;);}applySettings(e){this.settings=e,this.input.keyBindings=e.keys,this.input.padBindings=e.pad,this.reducedMotion=Bl(e),e.quality!=="auto"&&(this.renderer.quality=e.quality),this.renderer.steady=e.steadyLines,this.view.smooth=e.smoothFigures}resize(){const e=this.canvas.getBoundingClientRect();this.renderer.resize(Math.max(1,Math.round(e.width)),Math.max(1,Math.round(e.height)),Math.min(devicePixelRatio||1,2))}start(){let e=performance.now();const t=a=>{requestAnimationFrame(t);const o=this.settings.fpsCap;if(o&&a-this.lastFrame<1e3/o-1.5)return;this.lastFrame=a;const n=a-e;e=a,this.fps+=(1e3/Math.max(1,n)-this.fps)*.05,this.frame(Math.min(n/1e3,.05),n)};requestAnimationFrame(t)}hold(e){this.reducedMotion||!this.settings.hitStop||(this.stop=Math.max(this.stop,Math.min(e,Xh)))}shake(e){this.reducedMotion||(this.camera.shake=Math.min(1,this.camera.shake+e*this.settings.screenShake))}rumble(e,t){this.settings.vibration&&this.input.lastDevice==="pad"&&this.input.rumble(e,t)}get frozen(){return this.menuPause&&this.started}frame(e,t){const a=this.player,o=this.world;this.input.poll();let n=e*this.settings.gameSpeed;if(this.stop>0&&(this.stop-=e,n*=Wh),this.frozen)this.controls.menuKeys();else{this.time+=n,!this.paused&&o===this.overworld&&(this.hour=(this.hour+n*24/Rt.DAY_SECONDS)%24);for(const l of this.systems)l.update(n);a.char.played+=n}this.entities.sweep(),this.bus.emit("frame",e),this.biome=o.biome(a.x,a.z),ld(this.env,this.hour,this.biome.rock),this.zones.dressEnv(this.env),o===this.overworld&&(this.env.cloud=.36+.24*Math.sin(this.time/83+a.x*.002)*Math.cos(this.time/131+a.z*.0017));const i=!a.dead&&a.hp<a.maxHp*(this.low?Ar+.08:Ar);i!==this.low&&(this.low=i,i&&!this.paused&&this.bus.emit("lowhealth"));const r=i?.56+(this.reducedMotion?0:.14*Math.sin(this.time*3.2)):0;this.look.hurt=Math.max(r,this.look.hurt-e*2.2),this.look.fade=_t(this.look.fade,this.look.fadeGoal,3,e),this.renderer.worldTex.update(a.x,a.z,2),o.prune(a.x,a.z),this.camera.still=this.reducedMotion,this.camera.update(e,[a.x,a.y+1,a.z],this.renderer.size.cssW/this.renderer.size.cssH,(l,c)=>o.surface(l,c)),this.warmed||(this.warmed=this.renderer.warm()),this.settings.quality==="auto"&&this.renderer.adapt(t),this.renderer.render(this.view.build(this.time)),this.input.endFrame(),this.saveTimer-=e,this.saveTimer<=0&&(this.saveTimer=8,this.save())}save(){const e=this.player;if(!e||!this.started)return;const t=e.char;this.world===this.overworld&&(t.pos={x:e.x,z:e.z}),t.hour=this.hour,t.hp=e.hp,t.resource=e.resource,t.view=[this.camera.goal.pitch,this.camera.goal.distance],this.persist(t)}begin(){this.started=!0,this.paused=!1,this.bus.emit("begin")}}const bn={charm_might:"might",charm_grace:"grace",charm_vigor:"vigor",charm_mind:"mind"},Zh=new Set(["sprout_leaf","puff_spore","hog_bristle","wisp_ember","crag_shard","snap_claw"]);function Qh(s){const e=s.sheet??{},t=Ks("warden","旅人",(s.seed??1)^47),a=new Tt((s.seed??1)^81);t.level=Math.max(1,Math.min(ns,e.level??1)),t.xp=Math.max(0,e.xp??0),t.gold=Math.max(0,e.glint??0);const o=t.journey;Object.assign(o,{found:e.found??{},known:e.known??{},lands:e.lands??{},tips:e.tips??{},ways:e.ways?.length?e.ways:o.ways,waystone:e.waystone??o.waystone,boon:e.boon&&["kindled","fleet","hale"].includes(e.boon.id)?e.boon:null,satchel:e.satchel??null,guide:e.guide,bountiesDone:e.bountiesDone??0,bounty:e.bounty&&e.bounty.need?{kind:"cull",have:0,xp:0,glint:0,need:1,...e.bounty}:null});for(const r of e.bag??[])Zh.has(r.id)?t.materials[r.id]=(t.materials[r.id]??0)+r.n:(r.id==="tonic"||r.id==="draught")&&(t.potions=Math.min(6,t.potions+r.n));const i=[...e.charms??[],...(e.bag??[]).filter(r=>bn[r.id]).flatMap(r=>Array(r.n).fill(r.id))].filter(r=>bn[r]).map(r=>({uid:a.uid("i"),base:"ring",rarity:"magic",ilvl:Math.max(1,t.level-2),classId:"warden",affixes:[{id:bn[r],roll:1}]}));i[0]&&(t.equipment.ring1=i[0]),i[1]&&(t.equipment.ring2=i[1]);for(const r of i.slice(2)){const l=t.bag.findIndex(c=>!c);l>=0&&(t.bag[l]=r)}return t.pos={x:Number.isFinite(s.x)?s.x:3.5,z:Number.isFinite(s.z)?s.z:6.5},t.hour=s.hour??9.5,t.view=s.view??null,t.hp=s.hp??1e9,t}function qr(s){if(!s||typeof s!="object")return null;const e=s,t=e.classId&&je[e.classId]?e.classId:"warden",a=Ks(t,e.name??"旅人",1),o={...a,...e,classId:t,version:2};o.journey={...mc(),...e.journey??{}},o.tally={...a.tally,...e.tally??{}},o.materials={...e.materials??{}},o.quests={...e.quests??{}},o.bag=Array.from({length:za},(i,r)=>e.bag?.[r]??null),o.bar=Array.from({length:Ms},(i,r)=>e.bar?.[r]??null),o.equipment={};for(const i of Xl)e.equipment?.[i]&&(o.equipment[i]=e.equipment[i]);const n=Es(je[t]);o.tree={};for(const[i,r]of Object.entries(e.tree??a.tree))n.nodes.has(i)&&r>0&&(o.tree[i]=Math.min(r,n.nodes.get(i).max));return Object.keys(o.tree).length||(o.tree=a.tree),o.bar=o.bar.map(i=>i&&o.tree[i]?i:null),o.bar.some(Boolean)||(o.bar=a.bar),(!o.pos||!Number.isFinite(o.pos.x)||!Number.isFinite(o.pos.z))&&(o.pos=a.pos),(!o.zone||o.zone.kind!=="overworld"&&o.zone.kind!=="dungeon")&&(o.zone={kind:"overworld"}),o.level=Math.max(1,Math.min(ns,Math.round(o.level||1))),o.gold=Math.max(0,Math.round(o.gold||0)),o}const xn="brushwild.v2.account",Fs=s=>`brushwild.v2.hero.${s}`,Jh=Rt.SAVE_KEY,zi=3,eu=()=>Array.from({length:zi},()=>new Array(pc).fill(null));class tu{kv;failed=!1;constructor(e=su()){this.kv=e}read(e){try{const t=this.kv?.getItem(e);return t?JSON.parse(t):null}catch{return null}}write(e,t){try{return this.kv?.setItem(e,JSON.stringify(t)),!0}catch{return this.failed=!0,!1}}loadAccount(){const e=this.read(xn);if(e&&e.version===2)return{version:2,seed:e.seed??Rt.SEED,created:e.created??Date.now(),heroes:(e.heroes??[]).filter(o=>this.read(Fs(o))),stash:Array.from({length:zi},(o,n)=>Array.from({length:pc},(i,r)=>e.stash?.[n]?.[r]??null))};const t={version:2,seed:Rt.SEED,created:Date.now(),heroes:[],stash:eu()},a=this.read(Jh);if(a&&a.sheet){t.seed=a.seed??Rt.SEED;const o=Qh(a);this.saveCharacter(o,t)}return this.saveAccount(t),t}saveAccount(e){this.write(xn,e)}loadCharacter(e){return qr(this.read(Fs(e)))}saveCharacter(e,t){this.write(Fs(e.id),e),t&&t.heroes[0]!==e.id&&(t.heroes=[e.id,...t.heroes.filter(a=>a!==e.id)],this.saveAccount(t))}deleteCharacter(e,t){try{this.kv?.removeItem(Fs(e))}catch{}t.heroes=t.heroes.filter(a=>a!==e),this.saveAccount(t)}summaries(e){return e.heroes.map(t=>this.loadCharacter(t)).filter(t=>!!t).map(t=>({id:t.id,name:t.name,classId:t.classId,level:t.level,played:t.played,difficulty:t.difficulty}))}exportAll(e){const t=e.heroes.map(a=>this.read(Fs(a))).filter(Boolean);return JSON.stringify({brushwild:2,exported:new Date().toISOString(),account:e,heroes:t},null,1)}importAll(e){let t;try{t=JSON.parse(e)}catch{return!1}if(t.brushwild!==2||!t.account||!Array.isArray(t.heroes))return!1;const a=t.heroes.map(qr).filter(o=>!!o);for(const o of a)this.write(Fs(o.id),o);return this.write(xn,{...t.account,heroes:a.map(o=>o.id)}),!0}}function su(){try{return globalThis.localStorage??null}catch{return null}}var sa,ye,wn,Lr,Lo=0,kc=[],ke=Y,Rr=ke.__b,$r=ke.__r,Ir=ke.diffed,Dr=ke.__c,Hr=ke.unmount,Nr=ke.__;function Yo(s,e){ke.__h&&ke.__h(ye,s,Lo||e),Lo=0;var t=ye.__H||(ye.__H={__:[],__h:[]});return s>=t.__.length&&t.__.push({}),t.__[s]}function be(s){return Lo=1,au(Mc,s)}function au(s,e,t){var a=Yo(sa++,2);if(a.t=s,!a.__c&&(a.__=[t?t(e):Mc(void 0,e),function(r){var l=a.__N?a.__N[0]:a.__[0],c=a.t(l,r);l!==c&&(a.__N=[c,a.__[1]],a.__c.setState({}))}],a.__c=ye,!ye.__f)){var o=function(r,l,c){if(!a.__c.__H)return!0;var h=!1,p=a.__c.props!==r;if(a.__c.__H.__.some(function(u){if(u.__N){h=!0;var m=u.__[0];u.__=u.__N,u.__N=void 0,m!==u.__[0]&&(p=!0)}}),n){var f=n.call(this,r,l,c);return h?f||p:f}return!h||p};ye.__f=!0;var n=ye.shouldComponentUpdate,i=ye.componentWillUpdate;ye.componentWillUpdate=function(r,l,c){if(this.__e){var h=n;n=void 0,o(r,l,c),n=h}i&&i.call(this,r,l,c)},ye.shouldComponentUpdate=o}return a.__N||a.__}function De(s,e){var t=Yo(sa++,3);!ke.__s&&Ci(t.__H,e)&&(t.__=s,t.u=e,ye.__H.__h.push(t))}function _c(s,e){var t=Yo(sa++,4);!ke.__s&&Ci(t.__H,e)&&(t.__=s,t.u=e,ye.__h.push(t))}function $t(s){return Lo=5,Pi(function(){return{current:s}},[])}function Pi(s,e){var t=Yo(sa++,7);return Ci(t.__H,e)&&(t.__=s(),t.__H=e,t.__h=s),t.__}function ou(){for(var s;s=kc.shift();){var e=s.__H;if(s.__P&&e)try{e.__h.some(xo),e.__h.some(Gn),e.__h=[]}catch(t){e.__h=[],ke.__e(t,s.__v)}}}ke.__b=function(s){ye=null,Rr&&Rr(s)},ke.__=function(s,e){s&&e.__k&&e.__k.__m&&(s.__m=e.__k.__m),Nr&&Nr(s,e)},ke.__r=function(s){$r&&$r(s),sa=0;var e=(ye=s.__c).__H;e&&(wn===ye?(e.__h=[],ye.__h=[],e.__.some(function(t){t.__N&&(t.__=t.__N),t.u=t.__N=void 0})):(e.__h.some(xo),e.__h.some(Gn),e.__h=[],sa=0)),wn=ye},ke.diffed=function(s){Ir&&Ir(s);var e=s.__c;e&&e.__H&&(e.__H.__h.length&&(kc.push(e)!==1&&Lr===ke.requestAnimationFrame||((Lr=ke.requestAnimationFrame)||nu)(ou)),e.__H.__.some(function(t){t.u&&(t.__H=t.u,t.u=void 0)})),wn=ye=null},ke.__c=function(s,e){e.some(function(t){try{t.__h.some(xo),t.__h=t.__h.filter(function(a){return!a.__||Gn(a)})}catch(a){e.some(function(o){o.__h&&(o.__h=[])}),e=[],ke.__e(a,t.__v)}}),Dr&&Dr(s,e)},ke.unmount=function(s){Hr&&Hr(s);var e,t=s.__c;t&&t.__H&&(t.__H.__.some(function(a){try{xo(a)}catch(o){e=o}}),t.__H=void 0,e&&ke.__e(e,t.__v))};var Fr=typeof requestAnimationFrame=="function";function nu(s){var e,t=function(){clearTimeout(a),Fr&&cancelAnimationFrame(e),setTimeout(s)},a=setTimeout(t,35);Fr&&(e=requestAnimationFrame(t))}function xo(s){var e=ye,t=s.__c;typeof t=="function"&&(s.__c=void 0,t()),ye=e}function Gn(s){var e=ye;s.__c=s.__(),ye=e}function Ci(s,e){return!s||s.length!==e.length||e.some(function(t,a){return t!==s[a]})}function Mc(s,e){return typeof e=="function"?e(s):e}var iu=Symbol.for("preact-signals");function Go(){if(Yt>1)Yt--;else{var s,e=!1;for((function(){var o=$o;for($o=void 0;o!==void 0;){var n=o.S;if(n.v===o.v)for(var i=n.t;i!==void 0;i=i.x)i.i===o.i&&(i.i=n.i);o=o.o}})();Sa!==void 0;){var t=Sa;for(Sa=void 0,Ro++;t!==void 0;){var a=t.u;if(t.u=void 0,t.f&=-3,!(8&t.f)&&Pc(t))try{t.c()}catch(o){e||(s=o,e=!0)}t=a}}if(Ro=0,Yt--,e)throw s}}function ru(s){if(Yt>0)return s();Xn=++lu,Yt++;try{return s()}finally{Go()}}var Ca,ue=void 0;function Xo(s){var e=ue,t=Ca;ue=void 0,Ca=void 0;try{return s()}finally{ue=e,Ca=t}}var Sa=void 0,Yt=0,Ro=0,lu=0,Xn=0,$o=void 0,Io=0;function zc(s){if(ue!==void 0){var e=s.n;if(e===void 0||e.t!==ue)return e={i:0,S:s,p:ue.s,n:void 0,t:ue,e:void 0,x:void 0,r:e},ue.s!==void 0&&(ue.s.n=e),ue.s=e,s.n=e,32&ue.f&&s.S(e),e;if(e.i===-1)return e.i=0,e.n!==void 0&&(e.n.p=e.p,e.p!==void 0&&(e.p.n=e.n),e.p=ue.s,e.n=void 0,ue.s.n=e,ue.s=e),e}}function Re(s,e){this.v=s,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=e?.watched,this.Z=e?.unwatched,this.name=e?.name}Re.prototype.brand=iu;Re.prototype.h=function(){return!0};Re.prototype.S=function(s){var e=this,t=this.t;t!==s&&s.e===void 0&&(s.x=t,this.t=s,t!==void 0?t.e=s:Xo(function(){var a;(a=e.W)==null||a.call(e)}))};Re.prototype.U=function(s){var e=this;if(this.t!==void 0){var t=s.e,a=s.x;t!==void 0&&(t.x=a,s.e=void 0),a!==void 0&&(a.e=t,s.x=void 0),s===this.t&&(this.t=a,a===void 0&&Xo(function(){var o;(o=e.Z)==null||o.call(e)}))}};Re.prototype.subscribe=function(s){var e=this;return ja(function(){var t=e.value;Xo(function(){return s(t)})},{name:"sub"})};Re.prototype.valueOf=function(){return this.value};Re.prototype.toString=function(){return this.value+""};Re.prototype.toJSON=function(){return this.value};Re.prototype.peek=function(){var s=this;return Xo(function(){return s.value})};Object.defineProperty(Re.prototype,"value",{get:function(){var s=zc(this);return s!==void 0&&(s.i=this.i),this.v},set:function(s){if(s!==this.v){if(Ro>100)throw new Error("Cycle detected");(function(t){Yt!==0&&Ro===0&&t.l!==Xn&&(t.l=Xn,$o={S:t,v:t.v,i:t.i,o:$o})})(this),this.v=s,this.i++,Io++,Yt++;try{for(var e=this.t;e!==void 0;e=e.x)e.t.N()}finally{Go()}}}});function Ne(s,e){return new Re(s,e)}function Pc(s){for(var e=s.s;e!==void 0;e=e.n)if(e.S.i!==e.i||!e.S.h()||e.S.i!==e.i)return!0;return!1}function Cc(s){for(var e=s.s;e!==void 0;e=e.n){var t=e.S.n;if(t!==void 0&&(e.r=t),e.S.n=e,e.i=-1,e.n===void 0){s.s=e;break}}}function Sc(s){for(var e=s.s,t=void 0;e!==void 0;){var a=e.p;e.i===-1?(e.S.U(e),a!==void 0&&(a.n=e.n),e.n!==void 0&&(e.n.p=a)):t=e,e.S.n=e.r,e.r!==void 0&&(e.r=void 0),e=a}s.s=t}function As(s,e){Re.call(this,void 0,e),this.x=s,this.s=void 0,this.g=Io-1,this.f=4}As.prototype=new Re;As.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===Io))return!0;if(this.g=Io,this.f|=1,this.i>0&&!Pc(this))return this.f&=-2,!0;var s=ue;try{Cc(this),ue=this;var e=this.x();(16&this.f||this.v!==e||this.i===0)&&(this.v=e,this.f&=-17,this.i++)}catch(t){this.v=t,this.f|=16,this.i++}return ue=s,Sc(this),this.f&=-2,!0};As.prototype.S=function(s){if(this.t===void 0){this.f|=36;for(var e=this.s;e!==void 0;e=e.n)e.S.S(e)}Re.prototype.S.call(this,s)};As.prototype.U=function(s){if(this.t!==void 0&&(Re.prototype.U.call(this,s),this.t===void 0)){this.f&=-33;for(var e=this.s;e!==void 0;e=e.n)e.S.U(e)}};As.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var s=this.t;s!==void 0;s=s.x)s.t.N()}};Object.defineProperty(As.prototype,"value",{get:function(){if(1&this.f)throw new Error("Cycle detected");var s=zc(this);if(this.h(),s!==void 0&&(s.i=this.i),16&this.f)throw this.v;return this.v}});function Or(s,e){return new As(s,e)}function Tc(s){var e=s.j;if(s.j=void 0,typeof e=="function"){Yt++;var t=ue;ue=void 0;try{e()}catch(a){throw s.f&=-2,s.f|=8,Si(s),a}finally{ue=t,Go()}}}function Si(s){for(var e=s.s;e!==void 0;e=e.n)e.S.U(e);s.x=void 0,s.s=void 0,Tc(s)}function cu(s){if(ue!==this)throw new Error("Out-of-order effect");Sc(this),ue=s,this.f&=-2;try{8&this.f&&Si(this)}finally{Go()}}function ra(s,e){this.x=s,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=e?.name,Ca&&Ca.push(this)}ra.prototype.c=function(){var s=this.S();try{if(8&this.f||this.x===void 0)return;var e=this.x();typeof e=="function"&&(this.j=e)}finally{s()}};ra.prototype.S=function(){if(1&this.f)throw new Error("Cycle detected");this.f|=1,this.f&=-9,Tc(this),Cc(this),Yt++;var s=ue;return ue=this,cu.bind(this,s)};ra.prototype.N=function(){2&this.f||(this.f|=2,this.u=Sa,Sa=this)};ra.prototype.d=function(){this.f|=8,1&this.f||Si(this)};ra.prototype.dispose=function(){this.d()};function ja(s,e){var t=new ra(s,e);try{t.c()}catch(o){throw t.d(),o}var a=t.d.bind(t);return a[Symbol.dispose]=a,a}var Ec,oo,du=typeof window<"u"&&!!window.__PREACT_SIGNALS_DEVTOOLS__,Ac=[];ja(function(){Ec=this.N})();function la(s,e){Y[s]=e.bind(null,Y[s]||function(){})}function Ra(s){if(oo){var e=oo;oo=void 0,e()}oo=s&&s.S()}function qc(s){var e=this,t=s.data,a=uu(t);a.name="ReactiveDom",a.value=t;var o=Pi(function(){for(var r=e,l=e.__v;l=l.__;)if(l.__c){l.__c.__$f|=4;break}var c=Or(function(){var u=a.value.value;return u===0?0:u===!0?"":u||""}),h=Or(function(){return!Array.isArray(c.value)&&!bl(c.value)}),p=ja(function(){if(this.N=Lc,h.value){var u=c.value;r.__v&&r.__v.__e&&r.__v.__e.nodeType===3&&(r.__v.__e.data=u)}}),f=e.__$u.d;return e.__$u.d=function(){p(),f.call(this)},[h,c]},[]),n=o[0],i=o[1];return n.value?i.peek():i.value}qc.displayName="ReactiveTextNode";Object.defineProperties(Re.prototype,{constructor:{configurable:!0,value:Ws(ie,null).constructor},type:{configurable:!0,value:qc},props:{configurable:!0,get:function(){var s=this;return{data:{get value(){return s.value}}}}},__b:{configurable:!0,value:1}});la("__b",function(s,e){if(Ra(),typeof e.type=="string"){var t,a=e.props;for(var o in a)if(o!=="children"){var n=a[o];n instanceof Re&&(t||(e.__np=t={}),t[o]=n,a[o]=n.peek())}}s(e)});la("__r",function(s,e){if(s(e),e.type!==ie){Ra();var t,a=e.__c;a&&(a.__$f&=-2,(t=a.__$u)===void 0&&(a.__$u=t=(function(o,n){var i;return ja(function(){i=this},{name:n}),i.c=o,i})((function(o){return function(){var n;du&&((n=this.y)==null||n.call(this)),o.__$f|=1,o.setState({})}})(a),typeof e.type=="function"?e.type.displayName||e.type.name:""))),Ra(t)}});la("__e",function(s,e,t,a){Ra(),s(e,t,a)});la("diffed",function(s,e){Ra();var t;if(typeof e.type=="string"&&(t=e.__e)){var a=e.__np,o=e.props,n=t.U;if(n)for(var i in n){var r=n[i];r===void 0||a&&i in a||(r.d(),n[i]=void 0)}if(a){n||(n={},t.U=n);for(var l in a){var c=n[l],h=a[l];c===void 0?(c=hu(t,l,h,o),n[l]=c):c.o(h,o)}}}s(e)});function hu(s,e,t,a){var o=e in s&&s.ownerSVGElement===void 0,n=Ne(t);return{o:function(i,r){n.value=i,a=r},d:ja(function(){this.N=Lc;var i=n.value.value;a[e]!==i&&(a[e]=i,o?s[e]=i:i!=null&&(i!==!1||e[4]==="-")?s.setAttribute(e,i):s.removeAttribute(e))})}}la("unmount",function(s,e){if(typeof e.type=="string"){var t=e.__e;if(t){var a=t.U;if(a){t.U=void 0;for(var o in a){var n=a[o];n&&n.d()}}}var i=e.__np;if(i){var r=e.props;for(var l in i)r[l]=i[l]}e.__np=void 0}else{var c=e.__c;if(c){c.__$f|=8;var h=c.__$u;h&&(c.__$u=void 0,h.d())}}s(e)});la("__h",function(s,e,t,a){a<3&&(e.__$f|=2),s(e,t,a)});Lt.prototype.shouldComponentUpdate=function(s,e){if(this.__R)return!0;var t=this.__$u,a=t&&t.s!==void 0;for(var o in e)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){var n=2&this.__$f;if(!(a||n||4&this.__$f)||1&this.__$f)return!0}else if(!(a||4&this.__$f)||3&this.__$f)return!0;for(var i in s)if(i!=="__source"&&s[i]!==this.props[i])return!0;for(var r in this.props)if(!(r in s))return!0;return!1};function uu(s,e){return Pi(function(){return Ne(s,e)},[])}var fu=function(s){queueMicrotask(function(){queueMicrotask(s)})};function pu(){ru(function(){for(var s;s=Ac.shift();)Ec.call(s)})}function Lc(){Ac.push(this)===1&&(Y.requestAnimationFrame||fu)(pu)}const zs=Ne(null);let Do=null;function Rc(s){const e=document.documentElement,t=document.body;e.style.setProperty("--ui-scale",String(s.uiScale)),e.style.setProperty("--ts",String(s.textScale)),e.style.setProperty("--hud-opacity",String(s.hudOpacity));for(const[a,o]of Object.entries(Ts[s.colorVision]))e.style.setProperty(`--r-${a}`,o);e.style.setProperty("--danger-pencil",`rgb(${jl[s.dangerColor].map(a=>Math.round(a*255)).join(",")})`),t.classList.toggle("font-legible",s.font==="legible"),t.classList.toggle("contrast",s.highContrast),t.classList.toggle("calm",Bl(s)),t.dataset.vision=s.colorVision}function mu(s,e){zs.value=s,Do=e,Rc(s),e&&Ti(s,e)}function gu(s){Do=s,zs.value&&Ti(zs.value,s)}function Ti(s,e){e.applySettings(s),e.bus.emit("audio:mix",{master:s.volMaster,music:s.volMusic,sfx:s.volSfx,ambience:s.volAmbience,ui:s.volUi,mono:s.monoAudio,muteHidden:s.muteUnfocused}),e.bus.emit("settings:changed")}function ys(s){const e={...zs.value,...s};zs.value=e,od(e),Rc(e),Do&&Ti(e,Do)}const vu={town:"安全的爐邊",market:"安全的爐邊,有鐵匠、煉金師與你的倉庫",shrine:"這裡有一塊路標石",camp:"一位巧匠在火堆旁做生意",ruin:"有古老的東西住在這裡",farm:"田野與寧靜",dungeon:"通往黑暗深處的路"};function yu(s){const e=s.bus;e.on("log",t=>t.big?ae("懸賞完成","回到任何一位守衛那裡領取報酬。"):V(t.text)),e.on("pickup",t=>{if(t.item==="gold"||t.item==="potion")return;const a=t.rarity?Ts[s.settings.colorVision][t.rarity]:"";V(`拾取了<em${a?` style="color:${a}"`:""}>${t.name??t.item}</em>`)}),e.on("levelup",t=>ae(`${t.level} 級`,"你有一個技能點可以在技能樹上使用。",3.6)),e.on("site:enter",t=>ae(t.name,vu[t.kind]??"")),e.on("attune",t=>V(`已與<em>${t.name}</em>共鳴。你會回到這裡,它的路標石會補滿你的補藥。`)),e.on("fallen",t=>ae("你倒下了",t.lost?`${t.lost} 閃幣掉在你倒下的地方。在再次倒下前回去拿回來。`:`正在回到${s.player.char.journey.waystone.name}…`,4)),e.on("recovered",t=>V(`你拿回了 <em>${t.n} 閃幣</em>。`)),e.on("nightfall",()=>ae("夜幕降臨","天黑後荒野變得更大膽,也更富饒。",4)),e.on("daybreak",()=>V("天亮了。荒野平靜下來。")),e.on("trade",t=>{t.made==="socket"?ae("開孔完成","可以鑲寶石了。"):t.made==="gem"?ae("鑲嵌完成","寶石嵌進了裝備。"):t.made==="upgrade"?ae("強化成功","裝備變強了。"):t.made==="upgrade-break"?ae("裝備碎了","只留下一塊墨石。",3.6):t.made==="upgrade-fail"&&ae("強化失敗","材料化成了灰。")}),e.on("trade",t=>{t.total&&V(`賣得 <em>${t.total} 閃幣</em>。`)}),e.on("bounty:claimed",t=>ae("懸賞報酬",`+${t.xp} 經驗 · +${t.glint} 閃幣`)),e.on("monster:died",t=>{t.elite&&V(`你擊倒了<em>${t.name}</em>。`)}),e.on("ambush",()=>{ae("夜襲!","黑暗中有東西圍了上來。",3.6),V("<em>夜襲!</em>一群生物從黑暗中撲向你。")}),e.on("chapter",t=>{ae(`章節完成:${t.title}`,`+${t.xp} 經驗 · +${t.glint} 閃幣`,4),V(`<em>布拉姆</em>:「${t.done}」`)}),e.on("tower",t=>ae(`踢踢塔第 ${t.floor} 層完成`,t.record?"新紀錄!走到原地可以直接登上下一層。":"走到原地可以直接登上下一層。",4)),e.on("tip",t=>ae(t.title,t.text,6)),e.on("deed",t=>ae(`筆跡:${t.name}`,`+${t.glint} 閃幣`,3.6)),e.on("boon",t=>ae(t.name,`${t.desc} 石頭會把它借給你幾分鐘。`,3.6)),e.on("travel:arrive",t=>V(`已前往<em>${t.name}</em>。`)),e.on("zone:enter",t=>{t.zone.kind==="dungeon"&&ae(t.name,"一隻墨縛生物在最深的廳堂等著。",3.6)}),e.on("dungeon:cleared",t=>ae("地城已清除",t.first?"寶藏歸你了,你可以從這裡任何地方離開。":"再次清除。可以從這裡任何地方離開。",4)),e.on("found",t=>{t.kind==="cache"?ae(t.name,"某個再也沒回來取的人,把它留在石堆下。",3.2):t.kind==="beacon"?ae(t.name,t.shown?`周圍 ${t.shown} 個地點已標在你的地圖上。`:"從這裡看不到新的東西。",3.6):t.kind==="stones"?V(`發現了<em>${t.name}</em>。`):V(`發現了<em>${t.name}</em>。目前共 ${t.count} 處。`)}),e.on("land",t=>{t.all?ae("長途漫步完成","你已踏遍每個國度。道路教你最後一個技能點。",5):t.mark?ae(`已走過 ${t.count} 個國度`,"道路教你一個技能點。",4):V(`新國度:<em>${t.name}</em>。已走 ${t.count} / ${t.total}。`)})}const Wn=["skills","settings","menu","help"],A={screen:Ne("title"),open:Ne([]),npc:Ne(null),tip:Ne(null),toast:Ne(null),log:Ne([]),prompt:Ne(null),confirm:Ne(null),rev:Ne(0),frame:Ne(0),heroes:Ne(0),guide:Ne(null)};let Ps=null;const U=()=>Ps,bu=()=>{A.rev.value++};let xu=0,wu=0;function ae(s,e="",t=2.8){const a=Ps,o=a?a.settings.toastSeconds:1;A.toast.value={id:++xu,title:s,sub:e,seconds:t*o}}function V(s){const e={id:++wu,html:s,old:!1};A.log.value=[...A.log.value.slice(-4),e];const t=Ps?Ps.settings.toastSeconds:1;setTimeout(()=>{A.log.value=A.log.value.map(a=>a.id===e.id?{...a,old:!0}:a)},5200*t),setTimeout(()=>{A.log.value=A.log.value.filter(a=>a.id!==e.id)},6200*t)}function $c(s){return A.open.value.includes(s)}function ut(s){const e=Ps;if(Wn.includes(s))A.open.value=[s];else{const t=A.open.value.filter(a=>!Wn.includes(a)&&Br(a)!==Br(s)&&innerWidth>=760);A.open.value=[...t,s]}e.bus.emit("ui:click"),Ai()}function qs(s){A.open.value=A.open.value.filter(e=>e!==s),(s==="vendor"||s==="stash"||s==="bounty")&&(A.npc.value=null),A.tip.value=null,Ai()}function Ei(s){$c(s)?qs(s):ut(s)}function aa(){A.open.value=[],A.npc.value=null,A.tip.value=null,Ai()}function Br(s){return s==="inventory"||s==="map"||s==="view"?"right":Wn.includes(s)?"center":"left"}function Ai(){const s=Ps;if(!s)return;const t=A.open.value.length>0&&A.screen.value==="game"&&(s.settings.pauseOnMenu||A.open.value.some(a=>a==="menu"||a==="settings"));t!==s.menuPause&&(s.menuPause=t,t&&s.input.release())}function ku(s){Ps=s;const e=s.bus;yu(s);for(const t of["inventory:changed","equipment:changed","tree:changed","build:changed","levelup","trade","bounty:changed","xp","attune","found","chapter","deed","boon","pickup","drink","land","dungeon:cleared","zone:enter","character:loaded","settings:changed","travel:arrive"])e.on(t,bu);e.on("frame",()=>{A.frame.value++}),e.on("guide",t=>{A.guide.value=t}),e.on("interact:prompt",t=>{A.prompt.value=t}),e.on("npc:talk",t=>{A.npc.value=t,t.role==="warden"?(s.bounties.offers.length||s.bounties.refresh(),ut("bounty")):t.role==="stash"?(ut("stash"),ut("inventory")):(ut("vendor"),ut("inventory"))}),e.on("ui:toggle",t=>{if(A.screen.value==="game"){if(t==="menu"){if(A.confirm.value){A.confirm.value=null;return}A.open.value.length?aa():ut("menu");return}Ei(t)}})}var _u=0;function d(s,e,t,a,o,n){e||(e={});var i,r,l=e;if("ref"in l)for(r in l={},e)r=="ref"?i=e[r]:l[r]=e[r];var c={type:s,props:l,key:t,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--_u,__i:-1,__u:0,__source:o,__self:n};if(typeof s=="function"&&(i=s.defaultProps))for(r in i)l[r]===void 0&&(l[r]=i[r]);return Y.vnode&&Y.vnode(c),c}function Mu(s,e){for(var t in e)s[t]=e[t];return s}function Vn(s,e){for(var t in s)if(t!=="__source"&&!(t in e))return!0;for(var a in e)if(a!=="__source"&&s[a]!==e[a])return!0;return!1}function jr(s,e){this.props=s,this.context=e}function Ic(s,e){function t(o){var n=this.props.ref;return n!=o.ref&&n&&(typeof n=="function"?n(null):n.current=null),e?!e(this.props,o)||n!=o.ref:Vn(this.props,o)}function a(o){return this.shouldComponentUpdate=t,Ws(s,o)}return a.displayName="Memo("+(s.displayName||s.name)+")",a.__f=a.prototype.isReactComponent=!0,a.type=s,a}(jr.prototype=new Lt).isPureReactComponent=!0,jr.prototype.shouldComponentUpdate=function(s,e){return Vn(this.props,s)||Vn(this.state,e)};var Ur=Y.__b;Y.__b=function(s){s.type&&s.type.__f&&s.ref&&(s.props.ref=s.ref,s.ref=null),Ur&&Ur(s)};var zu=Y.__e;Y.__e=function(s,e,t,a){if(s.then){for(var o,n=e;n=n.__;)if((o=n.__c)&&o.__c)return e.__e==null&&(e.__e=t.__e,e.__k=t.__k||[]),o.__c(s,e)}zu(s,e,t,a)};var Kr=Y.unmount;function Dc(s,e,t){return s&&(s.__c&&s.__c.__H&&(s.__c.__H.__.forEach(function(a){typeof a.__c=="function"&&a.__c()}),s.__c.__H=null),(s=Mu({},s)).__c!=null&&(s.__c.__P===t&&(s.__c.__P=e),s.__c.__e=!0,s.__c=null),s.__k=s.__k&&s.__k.map(function(a){return Dc(a,e,t)})),s}function Hc(s,e,t){return s&&t&&(s.__v=null,s.__k=s.__k&&s.__k.map(function(a){return Hc(a,e,t)}),s.__c&&s.__c.__P===e&&(s.__e&&t.appendChild(s.__e),s.__c.__e=!0,s.__c.__P=t)),s}function kn(){this.__u=0,this.o=null,this.__b=null}function Nc(s){var e=s.__&&s.__.__c;return e&&e.__a&&e.__a(s)}function no(){this.i=null,this.l=null}Y.unmount=function(s){var e=s.__c;e&&(e.__z=!0),e&&e.__R&&e.__R(),e&&32&s.__u&&(s.type=null),Kr&&Kr(s)},(kn.prototype=new Lt).__c=function(s,e){var t=e.__c,a=this;a.o==null&&(a.o=[]),a.o.push(t);var o=Nc(a.__v),n=!1,i=function(){n||a.__z||(n=!0,t.__R=null,o?o(l):l())};t.__R=i;var r=t.__P;t.__P=null;var l=function(){if(!--a.__u){if(a.state.__a){var c=a.state.__a;a.__v.__k[0]=Hc(c,c.__c.__P,c.__c.__O)}var h;for(a.setState({__a:a.__b=null});h=a.o.pop();)h.__P=r,h.forceUpdate()}};a.__u++||32&e.__u||a.setState({__a:a.__b=a.__v.__k[0]}),s.then(i,i)},kn.prototype.componentWillUnmount=function(){this.o=[]},kn.prototype.render=function(s,e){if(this.__b){if(this.__v.__k){var t=document.createElement("div"),a=this.__v.__k[0].__c;this.__v.__k[0]=Dc(this.__b,t,a.__O=a.__P)}this.__b=null}var o=e.__a&&Ws(ie,null,s.fallback);return o&&(o.__u&=-33),[Ws(ie,null,e.__a?null:s.children),o]};var Yr=function(s,e,t){if(++t[1]===t[0]&&s.l.delete(e),s.props.revealOrder&&(s.props.revealOrder[0]!=="t"||!s.l.size))for(t=s.i;t;){for(;t.length>3;)t.pop()();if(t[1]<t[0])break;s.i=t=t[2]}};(no.prototype=new Lt).__a=function(s){var e=this,t=Nc(e.__v),a=e.l.get(s);return a[0]++,function(o){var n=function(){e.props.revealOrder?(a.push(o),Yr(e,s,a)):o()};t?t(n):n()}},no.prototype.render=function(s){this.i=null,this.l=new Map;var e=Mo(s.children);s.revealOrder&&s.revealOrder[0]==="b"&&e.reverse();for(var t=e.length;t--;)this.l.set(e[t],this.i=[1,0,this.i]);return s.children},no.prototype.componentDidUpdate=no.prototype.componentDidMount=function(){var s=this;this.l.forEach(function(e,t){Yr(s,t,e)})};var Pu=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,Cu=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Su=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,Tu=/[A-Z0-9]/g,Eu=typeof document<"u",Au=function(s){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(s)};Lt.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(s){Object.defineProperty(Lt.prototype,s,{configurable:!0,get:function(){return this["UNSAFE_"+s]},set:function(e){Object.defineProperty(this,s,{configurable:!0,writable:!0,value:e})}})});var Gr=Y.event;Y.event=function(s){return Gr&&(s=Gr(s)),s.persist=function(){},s.isPropagationStopped=function(){return this.cancelBubble},s.isDefaultPrevented=function(){return this.defaultPrevented},s.nativeEvent=s};var qu={configurable:!0,get:function(){return this.class}},Xr=Y.vnode;Y.vnode=function(s){typeof s.type=="string"&&(function(e){var t=e.props,a=e.type,o={},n=a.indexOf("-")==-1;for(var i in t){var r=t[i];if(!(i==="value"&&"defaultValue"in t&&r==null||Eu&&i==="children"&&a==="noscript"||i==="class"||i==="className")){var l=i.toLowerCase();i==="defaultValue"&&"value"in t&&t.value==null?i="value":i==="download"&&r===!0?r="":l==="translate"&&r==="no"?r=!1:l[0]==="o"&&l[1]==="n"?l==="ondoubleclick"?i="ondblclick":l!=="onchange"||a!=="input"&&a!=="textarea"||Au(t.type)?l==="onfocus"?i="onfocusin":l==="onblur"?i="onfocusout":Su.test(i)&&(i=l):l=i="oninput":n&&Cu.test(i)?i=i.replace(Tu,"-$&").toLowerCase():r===null&&(r=void 0),l==="oninput"&&o[i=l]&&(i="oninputCapture"),o[i]=r}}a=="select"&&(o.multiple&&Array.isArray(o.value)&&(o.value=Mo(t.children).forEach(function(c){c.props.selected=o.value.indexOf(c.props.value)!=-1})),o.defaultValue!=null&&(o.value=Mo(t.children).forEach(function(c){c.props.selected=o.multiple?o.defaultValue.indexOf(c.props.value)!=-1:o.defaultValue==c.props.value}))),t.class&&!t.className?(o.class=t.class,Object.defineProperty(o,"className",qu)):t.className&&(o.class=o.className=t.className),e.props=o})(s),s.$$typeof=Pu,Xr&&Xr(s)};var Wr=Y.__r;Y.__r=function(s){Wr&&Wr(s),s.__c};var Vr=Y.diffed;Y.diffed=function(s){Vr&&Vr(s);var e=s.props,t=s.__e;t!=null&&s.type==="textarea"&&"value"in e&&e.value!==t.value&&(t.value=e.value==null?"":e.value)};function Zn(s){const e=s.derived,t=s.totals;return(e.weapon.min+e.weapon.max)/2*e.mainMult*(1+t.add.damage)*t.more.damage*(1+e.critChance*(e.critMult-1))*e.attackSpeed}function Qn(s){const e=s.derived,t=(e.resist.fire+e.resist.frost+e.resist.storm+e.resist.poison+e.resist.shadow)/5,a=e.armor/(e.armor+40+180);return e.maxLife/((1-a*.6)*(1-t*.4)*e.taken*(1-e.dodge)*(1-e.block*.4))}function Lu(s,e,t){const a=bc(s,e),o=qo({char:s}),n={...s.equipment,[a]:e};a==="mainhand"&&xe[e.base]?.hands===2&&delete n.offhand;const i=qo({char:{...s,equipment:n}}),r=o.derived,l=i.derived;return[{label:"傷害",before:Zn(o),after:Zn(i),fmt:"int",better:!0},{label:"耐久",before:Qn(o),after:Qn(i),fmt:"int",better:!0},{label:"生命",before:r.maxLife,after:l.maxLife,fmt:"int",better:!0},{label:"護甲",before:r.armor,after:l.armor,fmt:"int",better:!0},{label:"暴擊機率",before:r.critChance,after:l.critChance,fmt:"pct",better:!0},{label:"暴擊傷害",before:r.critMult,after:l.critMult,fmt:"pct",better:!0},{label:"攻擊速度",before:r.attackSpeed,after:l.attackSpeed,fmt:"pct",better:!0},{label:"移動速度",before:r.moveSpeed,after:l.moveSpeed,fmt:"pct",better:!0},{label:"冷卻",before:r.cdr,after:l.cdr,fmt:"pct",better:!0},{label:"資源",before:r.maxResource,after:l.maxResource,fmt:"int",better:!0}].filter(h=>Math.abs(h.after-h.before)>(h.fmt==="pct"?5e-4:.5))}function Ru(s){const e=s.after-s.before,t=e>0?"+":"−";return s.fmt==="pct"?`${t}${Math.abs(e*100).toFixed(1)}%`:s.label==="傷害"||s.label==="耐久"?`${t}${Math.abs(s.before?e/s.before*100:0).toFixed(1)}%`:`${t}${Math.round(Math.abs(e))}`}const ya="#623c1e",St="#f1ebdc",es="#d64634",At=(s,e="")=>`<svg viewBox="0 0 40 40" aria-hidden="true" ${e?`class="${e}"`:""} fill="none" stroke="${ya}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`,$u={physical:"#e2bc82",fire:"#f09e4a",frost:"#88b4d8",storm:"#f4be3e",poison:"#86c06a",shadow:"#8a7aa8"},Zr={slash:s=>`<path d="M7 33L31 9" stroke-width="5" stroke="${s}"/><path d="M7 33L31 9"/><path d="M26 7l7 0 0 7"/><path d="M10 24l-4 6 6-4"/>`,cleave:s=>`<path d="M6 31C9 15 21 6 35 7 25 12 17 21 15 34z" fill="${s}"/><path d="M9 25c4-8 10-13 18-15" stroke-width="1.4"/><path d="M27 30l6 4M30 26l5 2" stroke="${es}"/>`,shield:s=>`<path d="M20 5l12 4v9c0 9-6 14-12 17C14 32 8 27 8 18V9z" fill="${s}"/><path d="M20 9v22M12 17h16" stroke-width="1.4"/>`,spiral:s=>`<circle cx="20" cy="20" r="13" fill="${s}"/><path d="M20 20c3 0 4 3 2 5s-7 1-7-4 5-9 10-7 8 9 4 13" stroke-width="1.6"/>`,horn:s=>`<path d="M6 26c8-1 16-8 22-18l5 3c-3 10-11 20-24 21z" fill="${s}"/><path d="M31 9c2 2 3 4 2 6"/><path d="M8 33l-2 3M12 34l0 3" stroke="${es}"/>`,armor:s=>`<path d="M12 7l8 3 8-3 6 6-4 5v15H10V18l-4-5z" fill="${s}"/><path d="M20 10v23M14 18h12" stroke-width="1.4"/>`,leap:s=>`<path d="M6 32c6-18 18-24 28-22" stroke-dasharray="3 3"/><circle cx="31" cy="11" r="5" fill="${s}"/><path d="M4 34h12" stroke-width="2.6"/>`,charge:s=>`<path d="M6 20h18l-5-7M24 20l-5 7" stroke-width="3" stroke="${s}"/><path d="M6 20h18l-5-7M24 20l-5 7"/><path d="M28 12v16M33 14v12" stroke="${es}"/>`,quake:s=>`<path d="M4 28h32" stroke-width="2.4"/><path d="M20 28l-4-8 5-4-3-8" stroke="${es}" stroke-width="2.4"/><path d="M8 28c2-6 6-8 8-8M32 28c-2-6-6-8-9-8" fill="${s}"/>`,flame:s=>`<path d="M20 35c-8 0-12-6-10-12 2-5 6-7 6-13 5 3 6 7 6 10 2-2 3-4 3-6 4 4 6 8 5 12-1 5-5 9-10 9z" fill="${s}"/><path d="M20 33c-3 0-5-3-4-6 1-2 3-3 3-6 3 2 5 5 4 8-1 2-1 4-3 4z" fill="${St}"/>`,banner:s=>`<path d="M11 5v32"/><path d="M11 7h20l-5 6 5 6H11" fill="${s}"/>`,meteor:s=>`<circle cx="25" cy="25" r="8" fill="${s}"/><path d="M5 5l14 14M10 4l10 10M4 10l10 10" stroke="${es}"/>`,spark:s=>`<path d="M22 4L10 22h9l-3 14 14-19h-9z" fill="${s}"/>`,shard:s=>`<path d="M8 32L28 6l5 5L12 34z" fill="${s}"/><path d="M14 26l10-12" stroke-width="1.3"/><path d="M30 26l4 2M32 21l4-1" stroke="#88b4d8"/>`,bolt:s=>`<circle cx="24" cy="16" r="9.5" fill="${s}"/><path d="M24 11c3 1 4 4 3 6s-4 3-6 1 0-5 3-3" stroke-width="1.5"/><path d="M5 35l9-9M9 27l5-2M13 35l3-6" stroke="${es}"/>`,lance:s=>`<path d="M5 35L33 7" stroke-width="5" stroke="${s}"/><path d="M5 35L33 7"/><path d="M27 6l7 0 0 7z" fill="${s}"/>`,chain:s=>`<path d="M6 8l9 9-4 2 10 9-3 2 12 6-8-11 3-1-9-9 3-2z" fill="${s}"/>`,heart:s=>`<path d="M20 34C8 25 6 18 9 13c3-5 9-4 11 0 2-4 8-5 11 0 3 5 1 12-11 21z" fill="${s}"/><path d="M20 15v10M15 20h10" stroke="${St}" stroke-width="3.2"/>`,snow:s=>`<circle cx="20" cy="20" r="14" fill="${s}"/><path d="M20 8v24M9.6 14l20.8 12M9.6 26l20.8-12" stroke="${St}" stroke-width="2.4"/><path d="M20 8v24M9.6 14l20.8 12M9.6 26l20.8-12" stroke-width="1"/>`,step:s=>`<path d="M8 10l11 10L8 30M20 10l11 10-11 10" stroke="${s==="#e2bc82"?"#546c9c":s}" stroke-width="4.2"/><path d="M4 16h6M3 24h6" stroke-width="1.5"/>`,cloud:s=>`<path d="M10 26a6 6 0 0 1 1-12 9 9 0 0 1 17 2 5 5 0 0 1 2 10z" fill="${s}"/><path d="M13 31l-2 4M20 31l-2 4M27 31l-2 4" stroke="#88b4d8"/>`,arrow:s=>`<path d="M6 34L30 10" stroke-width="2.2"/><path d="M24 8l9-1-1 9z" fill="${s}"/><path d="M6 34l1-6M6 34l6-1M10 30l1-6M10 30l6-1" stroke="${es}"/>`,daggers:s=>`<path d="M9 31L24 12l3 3L12 34z" fill="${s}"/><path d="M31 31L16 12l-3 3 15 19z" fill="${s}"/><path d="M7 33l3-3M33 33l-3-3" stroke-width="3"/>`,fan:s=>`<path d="M20 34L8 8M20 34L20 6M20 34L32 8" stroke-width="1.8"/><path d="M6 6l4 1-1 4zM18 4h4l-2 4zM34 6l-4 1 1 4z" fill="${s}"/>`,smoke:s=>`<path d="M8 28a6 6 0 0 1 3-11 8 8 0 0 1 15-2 6 6 0 0 1 6 9 5 5 0 0 1-4 6H12a5 5 0 0 1-4-2z" fill="${s}"/><path d="M14 22c2-2 5-2 7 0" stroke-width="1.4"/>`,trap:s=>`<path d="M6 26h28" stroke-width="2.4"/><path d="M9 26l3-12 3 12M17 26l3-14 3 14M25 26l3-12 3 12" fill="${s}"/>`,rain:s=>`<path d="M8 6l-3 9M16 4l-3 9M24 6l-3 9M32 4l-3 9M12 20l-3 9M20 18l-3 9M28 20l-3 9" stroke="${s==="#e2bc82"?ya:s}" stroke-width="2.2"/><path d="M4 34h32" stroke-width="2"/>`,eye:s=>`<path d="M4 20c5-8 11-11 16-11s11 3 16 11c-5 8-11 11-16 11S9 28 4 20z" fill="${St}"/><circle cx="20" cy="20" r="6" fill="${s}"/><circle cx="20" cy="20" r="2" fill="${ya}"/>`,hands:s=>`<path d="M10 30V14l3-2 3 2v-4l3-2 3 2v4l3-1 3 2v15z" fill="${s}"/>`,fist:s=>`<path d="M10 14h18l4 6v8l-6 6H14l-4-6z" fill="${s}"/><path d="M15 14v8M21 14v8M27 15v7" stroke-width="1.4"/>`,drop:s=>`<path d="M20 5c6 9 11 15 11 21a11 11 0 0 1-22 0c0-6 5-12 11-21z" fill="${s==="#e2bc82"?"#d8584a":s}"/><path d="M15 26a5 5 0 0 0 4 5" stroke="${St}" stroke-width="2.4"/>`,boot:s=>`<path d="M12 6h10v16l10 5v6H8V24l4-2z" fill="${s}"/><path d="M8 29h24" stroke-width="1.4"/>`,skull:s=>`<path d="M8 18a12 12 0 0 1 24 0v6l-4 2v6H12v-6l-4-2z" fill="${s}"/><circle cx="15" cy="19" r="3" fill="${ya}"/><circle cx="25" cy="19" r="3" fill="${ya}"/>`,burst:s=>`<path d="M20 3l4 10 11-4-7 9 9 6-11 1 1 11-7-8-7 8 1-11-11-1 9-6-7-9 11 4z" fill="${s}"/>`,orb:s=>`<circle cx="20" cy="20" r="13" fill="${s}"/><path d="M14 16a7 7 0 0 1 7-5" stroke="${St}" stroke-width="3"/>`,hourglass:s=>`<path d="M10 5h20M10 35h20M12 5c0 9 8 10 8 15s-8 6-8 15M28 5c0 9-8 10-8 15s8 6 8 15"/><path d="M13 33c2-5 5-7 7-8 2 1 5 3 7 8z" fill="${s}"/>`,star:s=>`<path d="M20 4l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z" fill="${s}"/>`,sword:s=>`<path d="M24 6l10 0 0 10L14 26l-4-4z" fill="${s}"/><path d="M8 20l12 12M6 34l7-7" stroke-width="3"/>`,helm:s=>`<path d="M8 26a12 12 0 0 1 24 0v6H8z" fill="${s}"/><path d="M20 14v18M8 26h24" stroke-width="1.4"/>`,chest:s=>`<path d="M12 7l8 3 8-3 6 6-4 5v15H10V18l-4-5z" fill="${s}"/><path d="M20 10v23" stroke-width="1.4"/>`,gloves:s=>`<path d="M12 34V16l2-6 3 1 1-4 3 1 1 4 3-1 2 6v18z" fill="${s}"/><path d="M12 28h16" stroke-width="1.4"/>`,legs:s=>`<path d="M11 6h18l-1 28h-6l-2-16-2 16h-6z" fill="${s}"/><path d="M11 10h18" stroke-width="1.4"/>`,boots:s=>`<path d="M12 6h10v16l10 5v6H8V24l4-2z" fill="${s}"/><path d="M8 29h24" stroke-width="1.4"/>`,amulet:s=>`<path d="M10 6c0 10 4 14 10 14s10-4 10-14" stroke-width="1.6"/><path d="M20 18l7 8-7 10-7-10z" fill="${s}"/>`,ring:s=>`<circle cx="20" cy="24" r="10" stroke-width="3.4" stroke="${s}"/><circle cx="20" cy="24" r="10"/><path d="M20 6l5 6-5 5-5-5z" fill="${s}"/>`,flask:s=>`<path d="M12.5 24h15l3.5 6a3 3 0 0 1-3 5H12a3 3 0 0 1-3-5z" fill="${s}" stroke="none"/><path d="M16 8v7L9 27a5 5 0 0 0 4 8h14a5 5 0 0 0 4-8l-7-12V8"/><rect x="15" y="4" width="10" height="4" rx="1.5" fill="#b08054"/>`,pouch:s=>`<path d="M12 14c-6 6-8 20 8 20s14-14 8-20z" fill="${s}"/><path d="M13 14c2-3 1-6-1-8h16c-2 2-3 5-1 8z" fill="${St}"/><path d="M12 14h16" stroke="${es}" stroke-width="2.4"/>`,gem:s=>`<path d="M20 4l12 10-12 22L8 14z" fill="${s}"/><path d="M8 14h24M20 36V14M20 4l-5 10M20 4l5 10" stroke-width="1.4"/>`};function ls(s,e,t=""){return At((Zr[s]??Zr.star)(e),t)}const Wo=(s,e)=>ls(s,$u[e]),Iu={character:At(`<circle cx="20" cy="13" r="7" fill="${St}"/><path d="M7 35c0-9 6-13 13-13s13 4 13 13z" fill="#d64634"/>`),inventory:At('<path d="M9 16h22l2 17a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="#e2bc82"/><path d="M14 16v-3a6 6 0 0 1 12 0v3"/>'),skills:At('<path d="M20 35V20M20 20l-9-9M20 20l9-9M20 27l-7-4M20 27l7-4" stroke-width="2.2"/><circle cx="11" cy="10" r="4" fill="#f4be3e"/><circle cx="29" cy="10" r="4" fill="#f4be3e"/><circle cx="20" cy="20" r="4" fill="#d64634"/>'),journal:At('<path d="M9 6h20a2 2 0 0 1 2 2v26H11a2 2 0 0 1-2-2z" fill="#e2bc82"/><path d="M14 13h12M14 19h12M14 25h8" stroke-width="1.6"/>'),menu:At('<path d="M8 12h24M8 20h24M8 28h24" stroke-width="3"/>')},Ho={attack:At(`<path d="M14 23L29 6h5v5L17 26z" fill="${St}"/><path d="M17.5 22.5L30 10" stroke-width="1.4"/><path d="M10 19l11 11" stroke-width="3"/><path d="M13.5 26.5L8 32" stroke="#d64634" stroke-width="4"/><circle cx="6.5" cy="33.5" r="2" fill="#e2b034"/>`,"i-attack"),talk:At(`<path d="M6 8h28v18H20l-8 7v-7H6z" fill="${St}"/><path d="M12 14.5h16M12 20h10" stroke-width="1.6"/>`,"i-talk"),next:At('<circle cx="20" cy="20" r="4.5" fill="#d64634"/><path d="M8 17a12.5 12.5 0 0 1 22-6M32 23a12.5 12.5 0 0 1-22 6"/><path d="M31 4v8h-8M9 36v-8h8"/>'),evade:At('<path d="M6 28c8 2 16-2 22-12" stroke-dasharray="3 3"/><path d="M24 10l8 4-4 8" stroke-width="2.6"/><circle cx="10" cy="26" r="4" fill="#88b4d8"/>')},me="#3b2414",Fc="#f6f0e1",at="#fffaf0",Jn=-1.08,io={x:.62,y:.78};function No(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function $a(s){let e=2166136261;for(let t=0;t<s.length;t++)e^=s.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e>>>0}function Oc(s,e){const t=parseInt(s.slice(1),16),a=o=>Math.max(0,Math.min(255,Math.round(e<0?o*(1+e):o+(255-o)*e))).toString(16).padStart(2,"0");return`#${a(t>>16)}${a(t>>8&255)}${a(t&255)}`}const Du=(s,e)=>e[Math.floor(s()*e.length)],oa=s=>({base:s,deep:Oc(s,-.45)}),Vo=s=>Oc(s.base,.45),_n=s=>"#"+s.map(e=>Math.round(e*255).toString(16).padStart(2,"0")).join(""),Ua=s=>s==="legendary"||s==="unique",Qr=(s,e)=>{const t=parseInt(s.slice(1),16);return`rgba(${t>>16},${t>>8&255},${t&255},${e})`},Bc=(s,e,t)=>{const a=Math.max(0,Math.min(1,(t-s)/(e-s)));return a*a*(3-2*a)},mt={base:"#b7c0cc",deep:"#5d6879"},Ia={base:"#8f97a3",deep:"#474e5a"},Mt={base:"#c58e57",deep:"#70462a"},ot={base:"#a46d47",deep:"#523321"},jc={base:"#e9bd48",deep:"#946618"},Hu={base:"#ccab55",deep:"#7a5d1c"},qi={base:"#f2a04a",deep:"#c9501e"},Uc={base:"#ffe28c",deep:"#f2a04a"},Nu={base:"#abcde8",deep:"#5a83ad"},Fu={base:"#88b268",deep:"#4b7838"},Kc={base:"#d64634",deep:"#8c261b"},as={base:"#5ce2ff",deep:"#1f8fb0"},Ou={base:"#e8ecf2",deep:"#8a94a6"},Jr={base:"#4c5263",deep:"#23262f"},el={base:"#24232e",deep:"#0d0c12"},Yc={base:"#f4fbff",deep:"#9fdcf0"},Bu=["#b84a3a","#4f6c9e","#5e8c4e","#c49434","#885478","#469696","#4a4d5e","#c8b48a"],Li=s=>s.stack[s.stack.length-1];function Ce(s,e,t){s.stack.push(Li(s).multiply(e)),t(),s.stack.pop()}const Fe=(s,e=50,t=50)=>new DOMMatrix().translate(e,t).rotate(s).translate(-e,-t),ei=(s,e=50,t=50)=>new DOMMatrix().translate(e,t).scale(s).translate(-e,-t),qt=(s,e)=>new DOMMatrix().translate(s,e);function q(s,e,t,a=.3,o=2){s.prims.push({t:"shape",d:e,m:Li(s),mat:t,shade:a,pen:o})}function R(s,e,t=1.4,a=me,o=1){s.prims.push({t:"line",d:e,m:Li(s),w:t,color:a,alpha:o})}const Ri=(s,e,t,a=t)=>`M${s-t} ${e}a${t} ${a} 0 1 0 ${t*2} 0a${t} ${a} 0 1 0 ${-t*2} 0z`;function de(s,e,t,a,o,n=.25,i=2){q(s,Ri(e,t,a),o,n,i)}function cs(s,e,t,a){q(s,`M${e} ${t-a}L${e+a} ${t}L${e} ${t+a}L${e-a} ${t}Z`,s.gem,.1,1.4),R(s,`M${e-a*.45} ${t-a*.15}l${a*.35} ${-a*.35}`,1.1,at,.9)}function ti(s,e){const t=s.r,a=(e?7.5:5.5)+t()*2,o=e?6:14,n=e?64:62;q(s,`M${50-a} ${n}L${50-a*.85} ${o+12}L50 ${o}L${50+a*.85} ${o+12}L${50+a} ${n}Z`,mt,.16),R(s,`M50 ${n-4}L50 ${o+14}`,1.1,me,.45),R(s,`M${50-a*.5} ${n-6}L${50-a*.42} ${o+16}`,1.4,at,.85);const i=Math.floor(t()*3);i===0?q(s,`M33 ${n}h34v6h-34z`,s.trim,.25):i===1?q(s,`M30 ${n-3}q20 14 40 0l-2 7q-18 8 -36 0z`,s.trim,.25):q(s,`M30 ${n-6}l8 6h24l8 -6l-3 11h-34z`,s.trim,.25);const r=e?22:16;q(s,`M46.5 ${n+6}h7v${r}h-7z`,ot,.2);for(let c=n+9;c<n+6+r;c+=4)R(s,`M46.5 ${c}l7 2`,1);const l=n+6+r+4;t()<.5?de(s,50,l,4.5,s.trim):q(s,`M50 ${l-6}l5 6l-5 6l-5 -6z`,s.trim,.2),s.rarity!=="common"&&s.rarity!=="magic"&&cs(s,50,n+3,3.5)}function ju(s){const e=s.r,t=5+e()*2;q(s,`M${50-t} 60L${50-t*.6} 30Q50 14 ${50+t*.6} 30L${50+t} 60Z`,mt,.16),R(s,"M50 58L50 30",1.1,me,.45),R(s,`M${50-t*.4} 56L${50-t*.3} 32`,1.3,at,.85),e()<.5?q(s,"M37 60h26v5h-26z",s.trim,.2):q(s,"M36 57q14 10 28 0l-2 7q-12 6 -24 0z",s.trim,.2),q(s,"M47 65h6v16h-6z",ot,.2),R(s,"M47 69l6 2M47 74l6 2M47 79l6 2",1),de(s,50,85,4,s.trim),s.rarity!=="common"&&cs(s,50,62.5,3)}function tl(s,e){const t=s.r,a=e?10:22;q(s,`M47 ${a}h6v${90-a}h-6z`,Mt,.25);for(let n=74;n<88;n+=4)R(s,`M47 ${n}l6 2`,1);const o=e?2:Math.floor(t()*2);o===0?(q(s,"M52 24q20 -8 26 6q-1 14 -7 24q-9 -7 -19 -9z",mt,.18),R(s,"M72 28q4 11 -1 21",1.3,at,.85)):o===1?(q(s,"M52 22q18 -10 28 6q3 12 -4 24q-7 -9 -24 -11z",mt,.18),R(s,"M76 30q2 9 -2 17",1.3,at,.85)):(q(s,"M53 14q22 -8 28 8q2 14 -6 26q-8 -8 -22 -10zM47 14q-22 -8 -28 8q-2 14 6 26q8 -8 22 -10z",mt,.18),R(s,"M76 20q4 10 -1 20M24 20q-4 10 1 20",1.3,at,.85)),q(s,`M45.5 ${a-2}h9v9h-9z`,s.trim,.2),Ua(s.rarity)&&cs(s,50,a+3,3)}function Uu(s){const e=s.r;q(s,"M47 34h6v56h-6z",Mt,.25),R(s,"M47 76l6 2M47 80l6 2M47 84l6 2",1);const t=Math.floor(e()*3);if(t===0){let a="";for(let o=0;o<8;o++){const n=o/8*Math.PI*2,i=n+Math.PI/8;a+=`${o?"L":"M"}${50+Math.cos(n)*18} ${24+Math.sin(n)*18}L${50+Math.cos(i)*9} ${24+Math.sin(i)*9}`}q(s,a+"Z",mt,.18)}else if(t===1){for(let a=0;a<8;a++){const o=a/8*Math.PI*2;q(s,`M${50+Math.cos(o-.28)*11} ${24+Math.sin(o-.28)*11}L${50+Math.cos(o)*20} ${24+Math.sin(o)*20}L${50+Math.cos(o+.28)*11} ${24+Math.sin(o+.28)*11}Z`,mt,.1,1.4)}de(s,50,24,12,Ia)}else{de(s,50,24,14,Ia);for(let a=0;a<6;a++){const o=a/6*Math.PI*2;de(s,50+Math.cos(o)*8.5,24+Math.sin(o)*8.5,2.2,s.trim,0,1.2)}R(s,"M42 16q4 -4 9 -4",1.3,at,.8)}q(s,"M44.5 34h11v5h-11z",s.trim,.2)}function Gc(s){const e=s.r;q(s,"M48 26h5l-1 68h-3z",Mt,.25),R(s,"M50.5 40q1 20 0 50",1,me,.3),q(s,"M46.5 36h8v7h-8z",s.cloth,.2),R(s,"M48 43q-4 8 -2 14M53 43q3 6 2 12",1.4,s.cloth.base);const t=Math.floor(e()*3);if(t===0)R(s,"M44 28q-7 -10 2 -17M57 28q7 -10 -2 -17",4.4),R(s,"M44 28q-7 -10 2 -17M57 28q7 -10 -2 -17",2.4,Mt.base),de(s,50.5,16,7.5,s.gem,.1),R(s,"M47 13q3 -2 6 0",1.3,at,.9);else if(t===1)q(s,"M50.5 2l8 14l-8 12l-8 -12z",s.gem,.1),R(s,"M50.5 4v22M43.5 16h14",.9,me,.35),q(s,"M44.5 26h12l-2 5h-8z",s.trim,.2);else{const a="M51 28q14 -4 10 -16q-4 -10 -14 -6q-8 4 -2 10q4 3 6 -1";R(s,a,5),R(s,a,2.8,Mt.base),de(s,52,13,3.6,s.gem,0,1.4)}}function Ku(s){const e=s.r;if(q(s,"M48 36h4l-0.5 54h-3z",Mt,.25),q(s,"M47 74h6v14h-6z",ot,.2),R(s,"M47 78l6 2M47 83l6 2",1),e()<.5){let t="";for(let a=0;a<10;a++){const o=-Math.PI/2+a/10*Math.PI*2,n=a%2?6:14;t+=`${a?"L":"M"}${50+Math.cos(o)*n} ${24+Math.sin(o)*n}`}q(s,t+"Z",s.gem,.1)}else q(s,"M50 9l7 14l-7 13l-7 -13z",s.gem,.1),q(s,"M45 34h10l-2 4h-6z",s.trim,.2);for(let t=0;t<3;t++){const a=e()*Math.PI*2;de(s,50+Math.cos(a)*20,24+Math.sin(a)*18,1.6,s.gem,0,.8)}}function Xc(s){const e=s.r,t=70+e()*10,a=20+t/2,o=`M40 8Q${t} 50 40 92`;R(s,"M40 8L40 92",1.3,me,.9),R(s,o,9.6),R(s,o,6.4,Mt.base),R(s,o,2,Vo(Mt),.9),R(s,"M40 8q6 -5 12 -4M40 92q6 5 12 4",4.4),R(s,"M40 8q6 -5 12 -4M40 92q6 5 12 4",2,Mt.deep),q(s,`M${a-5} 42h10v16h-10z`,ot,.25),R(s,`M${a-5} 46l10 2M${a-5} 51l10 2M${a-5} 56l10 2`,1),s.rarity!=="common"&&R(s,"M47 22q4 6 6 12M47 78q4 -6 6 -12",1.8,s.trim.base),Ua(s.rarity)&&cs(s,a,50,3.5)}function Wc(s,e=Math.floor(s.r()*3),t=Math.floor(s.r()*5)){const a=e===0?"M22 16h56v28q0 30 -28 44q-28 -14 -28 -44z":e===1?"M50 12a38 38 0 1 0 0.01 0z":"M50 8l28 18q0 40 -28 66q-28 -26 -28 -66z";q(s,a,s.cloth,.22,2.4),Ce(s,ei(.88),()=>R(s,a,4.5,s.trim.base)),Ce(s,ei(.8),()=>R(s,a,1,me,.5));const o=oa(Vo(s.trim));if(t===0)q(s,"M32 54l18 -14l18 14l-4 6l-14 -10l-14 10z",o,.15,1.4);else if(t===1)q(s,"M46 26h8v18h16v8h-16v22h-8v-22h-16v-8h16z",o,.15,1.4);else if(t===2){de(s,50,48,9,o,.1,1.6);for(let n=0;n<8;n++){const i=n/8*Math.PI*2;R(s,`M${50+Math.cos(i)*12} ${48+Math.sin(i)*12}L${50+Math.cos(i)*18} ${48+Math.sin(i)*18}`,2.2)}}else t===3?q(s,"M50 30l5 12l13 1l-10 8l3 13l-11 -7l-11 7l3 -13l-10 -8l13 -1z",o,.15,1.4):(q(s,"M50 26q16 14 9 30q-3 8 -9 10q-6 -2 -9 -10q-7 -16 9 -30z",qi,.12,1.4),q(s,"M50 42q7 7 3 14q-1 4 -3 5q-2 -1 -3 -5q-4 -7 3 -14z",Uc,0,1.1));e===1&&de(s,50,50,5,mt,0,1.6)}function Yu(s){const e="M40 74q-18 -16 -10 -42q2 -6 6 -8M60 74q18 -16 10 -42q-2 -6 -6 -8";R(s,e,5.4),R(s,e,3,s.trim.base),q(s,"M36 74q14 -10 28 0l-4 14h-20z",s.trim,.25),de(s,50,47,16,s.gem,.1),R(s,"M42 41q7 -9 16 -2",1.7,at,.85),R(s,"M39 54q11 8 22 0",1,me,.35);for(let t=0;t<4;t++){const a=-Math.PI/2+(t-1.5)*.6;R(s,`M${50+Math.cos(a)*20} ${47+Math.sin(a)*20}l${Math.cos(a)*5} ${Math.sin(a)*5}`,1.6,s.gem.base,.8)}}function Gu(s){const e=s.r;for(let t=0;t<4;t++){const a=42+t*6+e()*2;R(s,`M${a} 30L${a-3} 10`,1.8,Mt.deep),q(s,`M${a-3} 10l-4 -3l1 9zM${a-3} 10l4 -3l-1 9z`,t%2?s.cloth:Kc,.1,1)}q(s,"M36 28h30l-4 62h-22z",ot,.25,2.2),q(s,"M35 25h32v7h-32z",s.trim,.2),R(s,"M40 46h22M41 72h19",1.4,me,.55),R(s,"M66 32q16 22 -2 56",2.6,ot.deep),s.rarity!=="common"&&de(s,51,59,4,s.trim,0,1.4)}function Xu(s){const e=s.r,t=s.rarity==="common"?0:s.rarity==="magic"?e()<.5?0:1:e()<.3?1:2;if(t===0){q(s,"M24 78q-4 -46 26 -60q30 14 26 60l-11 4q-2 -28 -15 -32q-13 4 -15 32z",s.cloth,.25,2.2),R(s,"M50 18q-6 20 0 32",1.2,me,.4),q(s,"M28 76q22 12 44 0l-2 9q-20 9 -40 0z",s.cloth,.35),R(s,"M36 30q-6 14 -6 30",1.2,at,.5);return}if(t===1){q(s,"M24 62q0 -40 26 -42q26 2 26 42z",ot,.25,2.2),q(s,"M20 60h60v8h-60z",ot,.35),R(s,"M50 20v40M36 26q-4 14 -4 34M64 26q4 14 4 34",1.2,me,.5),de(s,50,40,4,s.trim,0,1.4);return}q(s,"M24 68q-2 -46 26 -50q28 4 26 50l-8 12h-36z",mt,.16,2.2),q(s,"M47 40h6v36h-6z",Ia,.2),q(s,"M27 46h46v6h-46z",s.trim,.2),R(s,"M34 59h10M56 59h10",3.4),R(s,"M34 26q-6 10 -6 22",1.3,at,.8),Ua(s.rarity)&&(q(s,"M30 24l6 -14l6 10l8 -14l8 14l6 -10l6 14q-20 -6 -40 0z",s.trim,.2),cs(s,50,32,4))}function sl(s,e){const t=s.r;if(e){q(s,"M36 12q14 8 28 0l14 14l-6 10l-4 -4v60h-36v-60l-4 4l-6 -10z",s.cloth,.25,2.2),q(s,"M42 12q8 14 16 0l-4 22h-8z",oa(s.cloth.deep),.3),q(s,"M32 52h36v7h-36z",s.trim,.2),R(s,"M50 59v33",1.4,me,.5),R(s,"M34 90h32",2.6,s.trim.base),R(s,"M40 66q-2 12 0 22M60 66q2 12 0 22",1,me,.35);return}const a=Math.floor(t()*3);if(q(s,"M34 14l8 -4q8 6 16 0l8 4l14 12l-6 14l-6 -4v52h-40v-52l-6 4l-6 -14z",a===2?mt:ot,.25,2.2),q(s,"M42 10q8 10 16 0l-2 8q-6 6 -12 0z",s.cloth,.2,1.4),a===0)for(let o=26;o<66;o+=8)R(s,`M46 ${o}l8 4M54 ${o}l-8 4`,1.4);else if(a===1)for(let o=30;o<68;o+=10)for(let n=36;n<66;n+=8)de(s,n,o,1.6,s.trim,0,1);else for(let o=30;o<68;o+=9)R(s,`M30 ${o}q20 4 40 0`,1.2,me,.6);q(s,"M28 70h44v7h-44z",ot,.3),q(s,"M46.5 69h7v9h-7z",s.trim,.1,1.2),R(s,"M32 20q-4 4 -8 10",1.2,at,.6)}function Wu(s){const e=s.rarity!=="common"&&s.r()<.5;q(s,"M32 88v-30l-4 -16q0 -6 5 -4l5 14v-30q1 -6 6 -5l2 26v-30q2 -5 6 -4l1 30l2 -26q3 -5 6 -3l-1 28l4 -18q4 -4 6 1l-4 28l-4 14v25z",e?mt:ot,.25,2.2),q(s,"M29 72h36v18h-36z",s.cloth,.25),R(s,"M29 81h36",1,me,.5),e&&R(s,"M38 50l18 2M37 58l20 1",1.4,me,.6),s.rarity!=="common"&&de(s,47,81,3,s.trim,0,1.2)}function Vu(s){q(s,"M30 16h40l4 76h-16l-8 -52l-8 52h-16z",s.cloth,.25,2.2),q(s,"M29 13h42v9h-42z",ot,.3),q(s,"M46 13h8v9h-8z",s.trim,.1,1.2),R(s,"M40 26l-4 60M60 26l4 60",1,me,.3),s.rarity!=="common"&&q(s,"M30 52h14v11h-14zM56 52h14v11h-14z",mt,.16,1.4)}function Zu(s){const e=s.r;q(s,"M34 10h22v52l20 12q4 4 0 10h-46l-2 -10z",ot,.25,2.2),q(s,"M28 84h50v6h-50z",Ia,.2),q(s,"M32 9h26v12h-26z",e()<.5?s.cloth:ot,.3),R(s,"M36 40h18M36 50h18",2.2,s.trim.deep),de(s,52,40,2,s.trim,0,1),de(s,52,50,2,s.trim,0,1),R(s,"M38 24q-2 16 0 34",1.2,at,.55)}function Qu(s){const e=s.r;R(s,"M20 8Q50 70 80 8",2.8),R(s,"M20 8Q50 70 80 8",1.4,Vo(s.trim));const t=Math.floor(e()*3);t===0?(q(s,"M50 38q15 18 0 46q-15 -28 0 -46z",s.trim,.2),cs(s,50,62,7)):t===1?(de(s,50,62,16,s.trim),de(s,50,62,9,s.gem,.1,1.6),R(s,"M45 57q3 -3 7 -2",1.2,at,.9)):(q(s,"M50 40l15 22l-15 22l-15 -22z",s.trim,.2),cs(s,50,62,7)),de(s,50,39,2.6,s.trim,0,1.2)}function Ju(s){const e=Ri(50,62,24,16);R(s,e,11),R(s,e,7,s.trim.base),R(s,e,2,Vo(s.trim),.9),q(s,"M39 48h22l-3 -9h-16z",s.trim,.2),cs(s,50,35,9)}function Vc(s){q(s,"M16 40h44q6 0 8 4v12q-2 4 -8 4h-44q-4 0 -4 -4v-12q0 -4 4 -4z",Jr,.35),q(s,"M20 37h24q3 0 3 3v20q0 3 -3 3h-24q-3 0 -3 -3v-20q0 -3 3 -3z",Ou,.25),R(s,"M22 50h20",2.2,as.base,.95);for(const e of[51,56,61])R(s,`M${e} 41v18`,1.2,me,.7);q(s,"M67 43h11v14h-11z",Jr,.3),de(s,80,50,6,as,.1,1.6),de(s,80,50,2.6,Yc,0,.8)}function ef(s,e,t,a){de(s,e,t,a,el,.1,1.8),q(s,Ri(e,t,a*.86),as,0,.9),de(s,e,t,a*.8,el,0,.6);const o=Array.from({length:6},(n,i)=>{const r=Math.PI/6+i*Math.PI/3;return`${(e+Math.cos(r)*a*.52).toFixed(2)} ${(t+Math.sin(r)*a*.52).toFixed(2)}`});R(s,`M${o.join("L")}Z`,1.8,as.base,.95),de(s,e,t,a*.24,Yc,0,.9)}const ro=ei(1.1),al={sword:s=>Ce(s,Fe(38).multiply(qt(0,-2)).multiply(ro),()=>ti(s,!1)),greatsword:s=>Ce(s,Fe(38).multiply(qt(0,-3)).multiply(new DOMMatrix().scale(1,.95)),()=>ti(s,!0)),dagger:s=>Ce(s,Fe(38).multiply(ro),()=>ju(s)),axe:s=>Ce(s,Fe(32),()=>tl(s,!1)),greataxe:s=>Ce(s,Fe(32),()=>tl(s,!0)),mace:s=>Ce(s,Fe(32).multiply(ro),()=>Uu(s)),staff:s=>Ce(s,Fe(30),()=>Gc(s)),wand:s=>Ce(s,Fe(34).multiply(ro),()=>Ku(s)),bow:s=>Ce(s,Fe(30).multiply(qt(2,0)),()=>Xc(s)),cannon:s=>Ce(s,Fe(-28).multiply(qt(4,0)),()=>Vc(s)),quiver:s=>Ce(s,Fe(14),()=>Gu(s)),shield:s=>Wc(s),chest:s=>sl(s,!1),robe:s=>sl(s,!0),ring:Ju,focus:Yu,helm:Xu,gloves:Wu,legs:Vu,boots:Zu,amulet:Qu};function tf(s){const e=xe[s];return e?e.slot==="chest"?e.id==="robe"?"robe":"chest":e.slot==="weapon"||e.slot==="offhand"?e.type??"sword":e.slot:"ring"}let Os=null;const lo=new Map;function sf(s){const e=lo.get(s);if(e)return e;if(!Os){const a=document.createElementNS("http://www.w3.org/2000/svg","svg");a.setAttribute("aria-hidden","true"),a.style.cssText="position:absolute;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none",Os=document.createElementNS("http://www.w3.org/2000/svg","path"),a.appendChild(Os),document.body.appendChild(a)}const t=[];for(const a of s.split(/(?=M)/)){const o=a.trim();if(!o)continue;Os.setAttribute("d",o);const n=Os.getTotalLength(),i=Math.max(6,Math.min(260,Math.ceil(n/1.1))),r=[];for(let l=0;l<=i;l++){const c=Os.getPointAtLength(n*l/i);r.push({x:c.x,y:c.y})}t.push({pts:r,closed:/z\s*$/i.test(o)})}return lo.size>4e3&&lo.clear(),lo.set(s,t),t}function ol(s){const e=Array.from({length:64},()=>s()*2-1);return t=>{const a=Math.floor(t),o=t-a,n=o*o*(3-2*o),i=e[(a%64+64)%64],r=e[((a+1)%64+64)%64];return i+(r-i)*n}}function Ta(s,e,t,a,o,n,i,r){const l=e.length;if(l<2)return;const c=ol(r),h=ol(r),p=[];for(let u=0;u<l;u++){const m=e[Math.max(0,u-1)],g=e[Math.min(l-1,u+1)],v=g.x-m.x,x=g.y-m.y,b=Math.hypot(v,x)||1,y=i*c(u*.09);p.push({x:e[u].x-x/b*y,y:e[u].y+v/b*y})}if(t){const u=Math.min(l-1,2+Math.floor(r()*4));for(let m=1;m<=u;m++)p.push({x:p[m].x+(r()-.5)*i,y:p[m].y+(r()-.5)*i})}s.strokeStyle=o,s.lineCap="round",s.lineJoin="round";const f=6;for(let u=0;u<p.length-1;u+=f){s.globalAlpha=n*(.84+.16*h(u*.05+7)),s.lineWidth=a*(.74+.4*(h(u*.04)*.5+.5)),s.beginPath(),s.moveTo(p[u].x,p[u].y);for(let m=u+1;m<=Math.min(p.length-1,u+f);m++)s.lineTo(p[m].x,p[m].y);s.stroke()}}function si(s,e,t,a,o,n,i,r,l,c){const h=Math.cos(a),p=Math.sin(a),f=-p,u=h,m=(e.x0+e.x1)/2,g=(e.y0+e.y1)/2,v=Math.hypot(e.x1-e.x0,e.y1-e.y0)/2+t,x=[new Path2D,new Path2D,new Path2D],b=t*2.4;for(let y=-v;y<=v;y+=t){if(c()>o)continue;const k=y+(c()-.5)*t*.6,_=m+f*k,z=g+u*k,E=x[Math.floor(c()*3)];let I=-v-c()*t*2,F=!1;for(;I<v;){const O=I+b*(.7+c()*.6),G=(I+O)/2;n(_+h*G,z+p*G)>c()?(F||E.moveTo(_+h*I,z+p*I),E.lineTo(_+h*O+(c()-.5)*t*.18,z+p*O+(c()-.5)*t*.18),F=!0):F=!1,I=O}}s.strokeStyle=i,s.lineCap="round",x.forEach((y,k)=>{s.globalAlpha=r*(.6+k*.2),s.lineWidth=l*(.8+k*.22),s.stroke(y)})}function af(s){const e={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};for(const t of s)for(const a of t.pts)e.x0=Math.min(e.x0,a.x),e.y0=Math.min(e.y0,a.y),e.x1=Math.max(e.x1,a.x),e.y1=Math.max(e.y1,a.y);return e}function of(s,e,t,a,o){const n=new Path2D;n.addPath(new Path2D(e.d),e.m),s.save(),s.translate(a.mis,a.mis*.8),s.clip(n),s.globalAlpha=.2,s.fillStyle=e.mat.base,s.fill(n),si(s,t,a.gap,Jn,.96,()=>.93,e.mat.base,.92,a.lw,o);const i=(t.x0+t.x1)/2,r=(t.y0+t.y1)/2,l=((t.x1-t.x0)*io.x+(t.y1-t.y0)*io.y)/2||1,c=.45+e.shade;si(s,t,a.gap*1.12,Jn+.16,.92,(h,p)=>Bc(-.2,.5,((h-i)*io.x+(p-r)*io.y)/l)*c,e.mat.deep,.8,a.lw,o),s.restore()}function nl(s,e,t=10){return Array.from({length:t+1},(a,o)=>({x:s.x+(e.x-s.x)*o/t,y:s.y+(e.y-s.y)*o/t}))}function nf(s,e,t,a,o,n){s.globalAlpha=1,s.fillStyle=Fc,s.fillRect(0,0,e,t);const i={common:0,magic:.55,rare:.7,legendary:.9,unique:.9}[a.rarity],r=e/2,l=t*.47,c=Math.min(e,t)*.48;if(i){for(let h=0;h<5;h++){const p=r+(n()-.5)*c*.25,f=l+(n()-.5)*c*.25,u=c*(.7+n()*.35),m=s.createRadialGradient(p,f,0,p,f,u);m.addColorStop(0,Qr(a.rc,.13*i)),m.addColorStop(1,Qr(a.rc,0)),s.globalAlpha=1,s.fillStyle=m,s.fillRect(0,0,e,t)}si(s,{x0:0,y0:0,x1:e,y1:t},o.gap*1.1,Jn,1,(h,p)=>i*Bc(c*.95,c*.2,Math.hypot(h-r,p-l)),a.rc,.34,o.lw*1.15,n)}if(Ua(a.rarity))for(let h=0;h<10;h++){const p=h/10*Math.PI*2+.3+n()*.12,f=c*.72,u=c*(h%2?.86:.96);Ta(s,nl({x:r+Math.cos(p)*f,y:l+Math.sin(p)*f},{x:r+Math.cos(p)*u,y:l+Math.sin(p)*u}),!1,o.pen*.6,a.rc,.45,o.wob,n)}for(let h=0;h<4;h++){const p=t-12+h*1.3,f=e*(.22-h*.04)*(.85+n()*.3);Ta(s,nl({x:r-f,y:p},{x:r+f,y:p+(n()-.5)}),!1,o.lw*1.2,me,.16,o.wob,n)}}function rf(s,e,t,a){const o=Math.floor(e*t/28);s.fillStyle=me;for(let n=0;n<o;n++){s.globalAlpha=.02+a()*.05;const i=.3+a()*.5;s.fillRect(a()*e,a()*t,i,i*(.5+a()))}s.fillStyle=Fc;for(let n=0;n<o*.6;n++){s.globalAlpha=.2+a()*.35;const i=.25+a()*.45;s.fillRect(a()*e,a()*t,i,i)}s.globalAlpha=1}function lf(s){const e=Math.min(2.8,Math.max(1.25,s*1.6));return{gap:e/s,lw:e*.62/s,pen:Math.min(2.6,Math.max(.95,s*1.4))/s,wob:.55,mis:.45,minW:.75/s}}function Zc(s,e,t,a,o,n){const i=document.createElement("canvas");i.width=e,i.height=t;const r=i.getContext("2d");if(!r)return i;const l=e/a;r.setTransform(l,0,0,l,0,0);const c=lf(l),h=No(n^2654435769);nf(r,a,o,s,c,h);for(const p of s.prims){const f=sf(p.d).map(u=>({closed:u.closed,pts:u.pts.map(m=>{const g=p.m.transformPoint(new DOMPoint(m.x,m.y));return{x:g.x,y:g.y}})}));if(p.t==="shape"){of(r,p,af(f),c,h);for(const u of f)Ta(r,u.pts,u.closed,c.pen*p.pen/2,me,1,c.wob,h);if(h()<.4)for(const u of f)Ta(r,u.pts,u.closed,c.pen*p.pen*.22,me,.32,c.wob*1.8,h)}else{const u=No($a(p.d)^n);for(const m of f)Ta(r,m.pts,!1,Math.max(p.w,c.minW),p.color,p.alpha,c.wob*.8,u)}}return rf(r,a,o,h),i}function Qc(s,e,t,a,o,n){return{r:s,rarity:e,rc:t,cloth:a,trim:o,gem:n,prims:[],stack:[new DOMMatrix]}}const co=new Map;function Jc(s,e){const t=co.get(s);if(t)return t;const a=e();return co.size>300&&co.clear(),co.set(s,a),a}function e0(s,e,t){return Jc(`${s.uid}|${s.base}|${s.rarity}|${e}|${t}`,()=>{const a=No($a(s.uid+s.base)),o=Ts[e][s.rarity],n=oa(s.rarity==="unique"?"#7a3e6e":Du(a,Bu)),i=Ua(s.rarity)?jc:s.rarity==="rare"?Hu:Ia,r=Qc(a,s.rarity,o,n,i,oa(s.rarity==="common"?"#b9c1cc":o));return(al[tf(s.base)]??al.ring)(r),Zc(r,t,t,100,100,$a(s.uid))})}function il(s,e,t,a){Ce(s,qt(e,t).multiply(new DOMMatrix().scale(a)),()=>{q(s,"M0 -26q16 12 11 26q-3 8 -11 10q-8 -2 -11 -10q-5 -14 11 -26z",qi,.12,1.6),q(s,"M0 -10q7 7 4 13q-1 4 -4 5q-3 -1 -4 -5q-3 -6 4 -13z",Uc,0,1.2)})}const cf={warden:s=>{Ce(s,qt(20,-2).multiply(Fe(-32)),()=>ti(s,!1)),Ce(s,qt(10,18).multiply(new DOMMatrix().scale(.72)),()=>Wc(s,0,4)),il(s,100,76,.7)},emberwright:s=>{Ce(s,qt(6,2).multiply(Fe(-14)),()=>Gc(s));for(let e=0;e<7;e++){const t=e/7*Math.PI*2+.4,a=78+Math.cos(t)*22,o=44+Math.sin(t)*26;e%2?q(s,`M${a} ${o-5}l3.4 5l-3.4 5l-3.4 -5z`,Nu,.1,1.2):de(s,a,o,3.4,qi,0,1.4)}il(s,78,54,.62)},cyborg:s=>{R(s,"M86 46L119 38",7,as.base,.45),R(s,"M86 46L119 38",2.2,"#ffffff",.95),Ce(s,qt(-2,0).multiply(Fe(-14)),()=>Vc(s)),ef(s,84,74,18);for(const[e,t]of[[30,22],[44,14],[104,22],[18,80]])q(s,`M${e} ${t-5}l3 5l-3 5l-3 -5z`,as,.05,1.1);R(s,"M10 30h10l6 -6h12",1.3,as.deep,.8),R(s,"M58 92h12l5 -5",1.3,as.deep,.8)},strider:s=>{Ce(s,qt(18,0).multiply(Fe(-6)),()=>Xc(s)),R(s,"M28 50L104 50",2.2,Mt.deep),q(s,"M104 50l-9 -5v10z",mt,.1,1.4),q(s,"M28 50l-7 -5l3 5l-3 5z",Kc,.1,1.2),q(s,"M90 84q4 -14 18 -14q-2 14 -18 14z",Fu,.2,1.4),R(s,"M90 84l12 -9",1,me,.6)}};function df(s,e){return Jc(`class|${s}|${e}`,()=>{const t=je[s].pencils,a=Qc(No($a(s)),"legendary",_n(t[0]),oa(_n(t[0])),jc,oa(_n(t[1])));return cf[s](a),Zc(a,e,Math.round(e*100/120),120,100,$a(s))})}const Gt=({svg:s,class:e})=>d("span",{class:`ico ${e??""}`,"aria-hidden":"true",dangerouslySetInnerHTML:{__html:s}}),ca=s=>Ts[U().settings.colorVision][s];function $i({paint:s,deps:e,class:t}){const a=$t(null);return _c(()=>{const o=a.current;if(!o)return;const n=Math.max(24,Math.round((o.clientWidth||64)*Math.min(3,window.devicePixelRatio||1))),i=s(n);o.width!==i.width&&(o.width=i.width),o.height!==i.height&&(o.height=i.height);const r=o.getContext("2d");r&&(r.clearRect(0,0,o.width,o.height),r.drawImage(i,0,0))},[e]),d("canvas",{ref:a,class:t,"aria-hidden":"true"})}function Xt(s){const e=$t(null);return De(()=>{const t=e.current?.querySelector("[data-autofocus], .body button:not(:disabled), .body input, .body select");t&&U().input.lastDevice!=="mouse"&&t.focus({preventScroll:!0})},[]),d("section",{ref:e,class:`panel plate ${s.side??""} ${s.wide?"wide":""} p-${s.id}`,role:"dialog","aria-label":s.title,children:[d("header",{children:[d("h2",{children:s.title}),d("div",{class:"head-actions",children:[s.actions,d("button",{type:"button",class:"x","aria-label":`關閉${s.title}`,onClick:()=>qs(s.id),children:"×"})]})]}),d("div",{class:"body",children:s.children})]})}function t0(s,e=!1){return{onPointerEnter:t=>{A.tip.value={rect:t.currentTarget.getBoundingClientRect(),render:s,wide:e}},onPointerLeave:()=>{A.tip.value=null},onFocus:t=>{A.tip.value={rect:t.currentTarget.getBoundingClientRect(),render:s,wide:e}},onBlur:()=>{A.tip.value=null}}}function hf(){const s=A.tip.value,e=$t(null),[t,a]=be({x:-9999,y:-9999});return _c(()=>{if(!s||!e.current)return;const o=s.rect,n=e.current.getBoundingClientRect();let i=o.right+10,r=o.top;i+n.width>innerWidth-8&&(i=o.left-n.width-10),i<8&&(i=Math.max(8,Math.min(innerWidth-n.width-8,o.left))),(i===o.left||i<o.left&&i+n.width>o.left)&&(r=o.bottom+8),r+n.height>innerHeight-8&&(r=Math.max(8,innerHeight-n.height-8)),a({x:i,y:r})},[s]),s?d("div",{ref:e,class:`tooltip plate ${s.wide?"wide":""}`,role:"tooltip",style:{left:`${t.x}px`,top:`${t.y}px`},children:s.render()}):null}function s0({item:s,compare:e=!0,worn:t=!1}){const a=U(),o=a.player.char,n=xe[s.base],i=oc(s),r=nc(s),l=$d(s),c=Id(s),h=lc(je[o.classId],s,o.level),p=a.controls.showLabels||a.input.held("AltLeft"),f=e&&!t?zh(o,s):null,u=e&&!t&&h.ok?Lu(o,s):[],m=s.unique?Ma[s.unique]:null;return d("div",{class:"itip",style:{"--rc":ca(s.rarity)},children:[d("div",{class:"itip-head",children:[d($i,{class:"itip-art",deps:`${s.uid}|${s.rarity}|${a.settings.colorVision}`,paint:g=>e0(s,a.settings.colorVision,g)}),d("div",{children:[d("div",{class:"itip-name",children:ft(s)}),d("div",{class:"itip-type",children:[Na[s.rarity].name," ",On(s),n?.hands===2?" · 雙手":""]}),d("div",{class:"itip-power",children:["物品強度 ",ea(s)]})]})]}),i&&d("div",{class:"itip-main",children:["每擊 ",d("b",{children:[i.min,"–",i.max]})," 傷害 · 每秒 ",i.speed.toFixed(2)," 次攻擊"]}),r>0&&d("div",{class:"itip-main",children:[d("b",{children:r})," 護甲"]}),l.length>0&&d("ul",{class:"itip-affixes",children:l.map(g=>d("li",{class:g.implicit?"implicit":g.greater?"greater":"",children:[g.text,p&&g.range?d("span",{class:"dim",children:[" [",g.range,"]"]}):null,g.greater?d("span",{class:"sr",children:" (近乎完美的數值)"}):null]}))}),c&&d("p",{class:"itip-legend",children:c}),s.unique&&Ma[s.unique]?.set&&d("p",{class:"itip-legend",children:["套裝:",Dn[Ma[s.unique].set]?.name]}),(s.sockets??0)>0&&d("p",{class:"itip-legend",children:Array.from({length:s.sockets},(g,v)=>`◇ ${s.gems?.[v]?Ie[s.gems[v]]?.name:"空孔"}`).join("  ")}),m&&d("p",{class:"itip-flavor",children:["“",m.flavor,"”"]}),d("div",{class:"itip-foot",children:[d("span",{class:h.ok?"dim":"bad",children:h.ok?`需要等級 ${tc(s)}`:h.reason}),d("span",{class:"coin",children:qa(s)})]}),s.junk&&d("div",{class:"bad",children:"已標記為垃圾"}),u.length>0&&d("div",{class:"itip-compare",children:[d("div",{class:"label",children:f?`與${ft(f)}比較`:"若穿戴"}),d("ul",{children:u.map(g=>d("li",{class:g.after>g.before===g.better?"good":"bad",children:[Ru(g)," ",g.label]}))})]}),!p&&l.some(g=>g.range)&&d("div",{class:"dim small",children:"按住 Alt 查看每一行可能的數值範圍。"})]})}function ai(s){const{item:e}=s,t=t0(()=>e?d(s0,{item:e,worn:s.worn}):d("span",{children:s.empty??"空"}),!0);return e?d("button",{type:"button",class:`cell r-${e.rarity} ${s.selected?"sel":""} ${s.worn?"worn":""} ${e.junk?"junk":""} ${s.dim?"dim":""}`,style:{"--rc":ca(e.rarity)},"aria-label":`${s.label?s.label+": ":""}${ft(e)}, ${Na[e.rarity].name}, 物品強度 ${ea(e)}`,"aria-pressed":s.selected,"data-index":s.index,onClick:s.onClick,onDblClick:s.onUse,onContextMenu:a=>{a.preventDefault(),s.onUse?.()},...t,children:[d($i,{class:"art",deps:`${e.uid}|${e.rarity}|${U().settings.colorVision}`,paint:a=>e0(e,U().settings.colorVision,a)}),e.fresh&&d("span",{class:"new","aria-hidden":"true",children:"✦"})]}):d("button",{type:"button",class:`cell empty ${s.selected?"sel":""}`,"aria-label":s.label?`${s.label}:空`:"空",onClick:s.onClick,"data-index":s.index,children:s.empty&&d(Gt,{svg:ls(s.empty,"#e8e2d4"),class:"ghost"})})}function qe({label:s,hint:e,value:t,onChange:a}){return d("label",{class:"setting toggle",children:[d("span",{children:[d("strong",{children:s}),e&&d("small",{children:e})]}),d("input",{type:"checkbox",role:"switch",checked:t,onChange:o=>a(o.currentTarget.checked)}),d("i",{"aria-hidden":"true"})]})}function He({label:s,hint:e,value:t,min:a,max:o,step:n,onChange:i,fmt:r}){const l=r?r(t):`${Math.round(t*100)}%`;return d("label",{class:"setting slider",children:[d("span",{children:[d("strong",{children:s}),e&&d("small",{children:e})]}),d("input",{type:"range",min:a,max:o,step:n,value:t,"aria-valuetext":l,onInput:c=>i(+c.currentTarget.value)}),d("output",{children:l})]})}function xt({label:s,hint:e,value:t,options:a,onChange:o}){return d("div",{class:"setting choice",role:"radiogroup","aria-label":s,children:[d("span",{children:[d("strong",{children:s}),e&&d("small",{children:e})]}),d("div",{class:"chips",children:a.map(([n,i])=>d("button",{type:"button",role:"radio","aria-checked":n===t,class:`chip ${n===t?"on":""}`,onClick:()=>o(n),children:i}))})]})}function uf({tabs:s,value:e,onChange:t,label:a}){return d("div",{class:"tabs",role:"tablist","aria-label":a,children:s.map(([o,n])=>d("button",{type:"button",role:"tab","aria-selected":o===e,class:`tab ${o===e?"on":""}`,onClick:()=>t(o),onKeyDown:i=>{const r=s.findIndex(([l])=>l===e);(i.key==="ArrowDown"||i.key==="ArrowRight")&&(i.preventDefault(),t(s[(r+1)%s.length][0])),(i.key==="ArrowUp"||i.key==="ArrowLeft")&&(i.preventDefault(),t(s[(r-1+s.length)%s.length][0]))},children:n}))})}function ff(){const s=A.confirm.value,e=$t(null);return De(()=>{e.current?.focus()},[s]),s?d("div",{class:"scrim",onClick:t=>{t.target===t.currentTarget&&(A.confirm.value=null)},children:d("section",{class:"confirm plate",role:"alertdialog","aria-modal":"true","aria-label":s.title,children:[d("h2",{children:s.title}),d("p",{children:s.body}),d("div",{class:"pair",children:[d("button",{type:"button",class:"btn",onClick:()=>A.confirm.value=null,children:s.no??"取消"}),d("button",{ref:e,type:"button",class:`btn ${s.danger?"danger":"primary"}`,onClick:()=>{A.confirm.value=null,s.onYes()},children:s.yes})]})]})}):null}const is=(s,e,t,a,o=!1)=>{A.confirm.value={title:s,body:e,yes:t,onYes:a,danger:o}};function pf(s){const e=U(),t=e.player.char,a=e.touch,o=e.input.lastDevice==="pad",n=rs(t.bar[0]??"")?.name??"你的第一個技能",i=rs(t.bar[1]??"")?.name??"你的第二個技能",r=yt;switch(s){case"walk":return a?"推搖桿走向光圈,或輕觸那裡的地面。":o?"推左搖桿走向光圈。":"點擊地面走向光圈。也可以用 W A S D 行走。";case"look":return a?"拖曳畫面旋轉視角。雙指縮放。":o?"推右搖桿旋轉視角。":"按住滑鼠右鍵拖曳來旋轉視角。滾輪可縮放。";case"fight":return a?`輕觸大按鈕,用${n}攻擊嫩芽怪。`:o?`按 ${r("interact")},用${n}攻擊嫩芽怪。`:`點擊嫩芽怪,用${n}攻擊它。`;case"skill":return a?`輕觸有圈的按鈕:${i}。`:`按 ${r("slot2")} 使用${i}。`;case"bounty":return a?"輕觸守衛,從他們的告示板接下一個懸賞。":"點擊守衛,從他們的告示板接下一個懸賞。";case"tip:dodge":return`地上的斜線代表那裡即將受到攻擊。走出去,或按${a?"閃避按鈕":r("evade")}翻滾穿過。`;case"tip:tonic":return a?"生命很低:輕觸紅色藥瓶。":`生命很低:按 ${r("potion")} 喝補藥。`;case"tip:points":return a?"有技能點可用:打開技能樹。":`有技能點可用:按 ${r("skills")} 打開技能樹。`;case"tip:loot":return a?"你找到裝備了:打開背包穿上它。":`你找到裝備了:按 ${r("inventory")} 比較並穿上它。`;default:return""}}const rl={fight:[null,".slot.act"],skill:[".slot.s1",".slot.s0"],"tip:tonic":[".slot.d0",".slot.d0"],"tip:dodge":[".slot.d1",".slot.d1"],"tip:points":["#menu button:nth-child(3)","#menu button:nth-child(3)"],"tip:loot":["#menu button:nth-child(2)","#menu button:nth-child(2)"]};function ll(){const s=U(),e=A.guide.value;return De(()=>{document.body.classList.toggle("guiding",!!e);const t=e&&rl[e.id]&&rl[e.id][s.touch?1:0],a=t?document.querySelector(t):null;return a?.setAttribute("data-hint","1"),()=>a?.removeAttribute("data-hint")},[e]),De(()=>s.bus.on("guide:done",t=>{t.quiet||(t.skipped?V("已跳過入門步驟。選單裡還找得到。"):ae("你已經上手了","按 Esc 開啟選單與遊玩說明。",4))}),[]),e?d("section",{id:"guide",class:`plate ${e.tip?"tip":""}`,"aria-label":"接下來可以試試",children:[d("div",{class:"words",children:[!e.tip&&d("div",{class:"label",children:["入門步驟 · ",(e.index??0)+1," / ",e.total]}),d("p",{role:"status","aria-live":"polite",children:pf(e.id)})]}),!e.tip&&d("button",{type:"button",class:"btn","aria-label":"跳過入門步驟",onClick:()=>s.bus.emit("guide:skip"),children:"跳過"})]}):null}function mf(){const s=U(),[e,t]=be(null);return De(()=>s.bus.on("frame",()=>{const a=A.guide.value,o=a&&(a.entity||a.at);if(!o){Bs.current&&t(Bs.current=null);return}const n=s.camera,i=s.renderer.size.cssW,r=s.renderer.size.cssH,l=n.project(o.x,o.y+(o.height||0)*.6,o.z);if(l&&l.x>.07&&l.x<.93&&l.y>.12&&l.y<.9){Bs.current&&t(Bs.current=null);return}let c,h;if(l)c=(l.x-.5)*i,h=(l.y-.5)*r;else{const m=s.player,g=o.x-m.x,v=o.z-m.z,x=n.fwd,b=Math.hypot(x[0],x[2])||1;c=g*n.right[0]+v*n.right[2],h=-(g*x[0]+v*x[2])/b}const p=Math.hypot(c,h)||1,f=Math.min((i/2-46)/Math.abs(c/p||1e-6),(r/2-46)/Math.abs(h/p||1e-6)),u=`translate(${(i/2+c/p*f).toFixed(1)}px, ${(r/2+h/p*f).toFixed(1)}px) translate(-50%, -50%) rotate(${Math.atan2(h,c).toFixed(3)}rad)`;u!==Bs.current&&t(Bs.current=u)}),[]),e?d("div",{id:"guide-arrow","aria-hidden":"true",style:{transform:e},children:d("svg",{viewBox:"0 0 44 44",children:[d("path",{d:"M6 22h26M22 10l12 12-12 12",fill:"none",stroke:"#f1ebdc","stroke-width":"9","stroke-linecap":"round","stroke-linejoin":"round"}),d("path",{d:"M6 22h26M22 10l12 12-12 12",fill:"none",stroke:"#d64634","stroke-width":"4.5","stroke-linecap":"round","stroke-linejoin":"round"})]})}):null}const Bs={current:null},gf=[[5,"黎明"],[8,"早晨"],[12,"正午"],[17,"下午"],[20,"黃昏"],[24,"夜晚"]],vf=["slot1","slot2","slot3","slot4","slot5","slot6"],bs=s=>`scaleX(${Math.max(0,Math.min(1,s)).toFixed(3)})`;function yt(s){const e=U();if(e.input.lastDevice==="pad")return Co(e.settings.pad[s]);const t=e.settings.keys[s][0];return t==="Mouse0"?"左":t==="Mouse2"?"右":t==="Mouse1"?"中":ka(t)}function yf(){const s=U(),e=s.player,t=e.char,a=e.build.cls.resource,o=t.level>=ns?1:t.xp/To(t.level),n=t.journey.boon,i=e.statuses.filter(r=>r.id!=="warded"||e.barrier>0);return d("section",{id:"status",class:"plate","aria-label":"你的英雄",children:[d("div",{class:"badge",title:"等級",children:t.level}),d("div",{class:"bars",children:[d("div",{class:"who",children:[d("span",{id:"pname",children:t.name}),n&&d("span",{class:"boon",children:[tt[n.id]?.name," ",Math.floor(n.left/60),":",String(Math.max(0,Math.ceil(n.left)%60)).padStart(2,"0")]}),d("span",{class:"coin",title:"閃幣",children:t.gold})]}),d("div",{class:"meter",children:[d(Gt,{svg:ls("heart","#d8584a")}),d("div",{class:`bar hp ${s.low?"low":""}`,role:"meter","aria-label":"生命","aria-valuemin":0,"aria-valuemax":e.maxHp,"aria-valuenow":Math.ceil(e.hp),children:[d("i",{style:{transform:bs(e.hp/e.maxHp)}}),e.barrier>0&&d("i",{class:"ward",style:{transform:bs(e.barrier/e.maxHp)}})]}),d("b",{children:[Math.ceil(e.hp)," / ",e.maxHp]})]}),d("div",{class:"meter",children:[d(Gt,{svg:ls("orb",a.color)}),d("div",{class:"bar res",style:{"--res":a.color},role:"meter","aria-label":a.name,"aria-valuemin":0,"aria-valuemax":e.build.derived.maxResource,"aria-valuenow":Math.floor(e.resource),children:d("i",{style:{transform:bs(e.resource/e.build.derived.maxResource)}})}),d("b",{children:[Math.floor(e.resource)," ",a.name]})]}),d("div",{class:"bar xp",role:"meter","aria-label":"距離下一級的經驗","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o*100),children:d("i",{style:{transform:bs(o)}})}),i.length>0&&d("ul",{class:"buffs","aria-label":"你身上的效果",children:i.map(r=>{const l=La[r.id];return d("li",{class:l.kind,title:`${l.name}: ${l.desc}`,children:[d("span",{class:"nm",children:[l.name,r.stacks>1?` ×${r.stacks}`:""]}),d("span",{class:"t",style:{transform:bs(r.left/r.dur)}})]})})})]})]})}function bf(){const s=U(),e=s.player,t=e.target&&e.target.kind==="monster"&&!e.target.dead?e.target:null,o=s.monsters.find(i=>i.boss&&!i.dead&&i.ai.provoked)??t;if(!o)return null;const n=o.affixes.map(i=>jo[i]?.name).filter(Boolean).join(" · ");return d("section",{id:"target",class:`plate ${o.boss?"boss":""}`,"aria-label":"你的目標",children:[d("div",{class:"who",children:[d("span",{children:o.name}),d("span",{class:"dim",children:[o.level," 級"]})]}),n&&d("div",{class:"affixes",children:n}),d("div",{class:"bar hp",role:"meter","aria-label":`${o.name}生命`,"aria-valuemin":0,"aria-valuemax":o.maxHp,"aria-valuenow":Math.ceil(o.hp),children:[d("i",{style:{transform:bs(o.hp/o.maxHp)}}),o.barrier>0&&d("i",{class:"ward",style:{transform:bs(o.barrier/o.maxHp)}})]})]})}function xf(){const s=U(),e=s.player,t=s.zones.progress;let a=s.biome.name;if(t)a=s.zones.dungeonName??a;else{const n=s.world.sites.near(e.x,e.z);n&&Math.hypot(n.x-e.x,n.z-e.z)<n.clear+6&&(a=n.name)}const o=t?t.cleared?"已清除":`剩 ${Math.max(0,t.total-t.killed)} 隻`:gf.find(n=>s.hour<n[0])?.[1]??"夜晚";return d("section",{id:"compass","aria-label":"地圖與地點",children:[d("button",{type:"button",id:"map-ring",title:"地圖與路標石","aria-label":`地圖:已發現的路標石與地點,按鍵 ${yt("map")}`,onClick:n=>{Ei("map"),n.detail&&n.currentTarget.blur()}}),d("div",{id:"place",class:"plate small",children:[d("span",{id:"zone",children:a}),d("span",{id:"clock",class:"dim",children:o})]})]})}function cl(){const s=U(),e=s.player.char.journey,t=s.zones.progress,a=[];return t&&a.push(t.cleared?"首領已被擊敗。準備好就離開。":t.bossAlive?"找到並擊敗墨縛生物":"清除廳堂"),e.bounty&&a.push(s.bounties.track(e.bounty)),a.length?d("section",{id:"tracker",class:"plate small","aria-label":"目標",children:[d("div",{class:"label",children:t?"地城":"懸賞"}),a.map(o=>d("div",{class:"tracker-text",children:o}))]}):null}function dl(){return d("section",{id:"log",role:"log","aria-live":"polite","aria-label":"訊息",children:A.log.value.map(s=>d("p",{class:s.old?"old":"",dangerouslySetInnerHTML:{__html:s.html}},s.id))})}function wf(){const s=A.toast.value,[e,t]=be(0);return De(()=>{if(!s)return;t(s.id);const a=setTimeout(()=>t(0),s.seconds*1e3);return()=>clearTimeout(a)},[s?.id]),d("div",{id:"toast",class:`plate ${s&&e===s.id?"show":""}`,role:"status","aria-live":"polite",children:s&&d(ie,{children:[d("strong",{children:s.title}),s.sub&&d("span",{children:s.sub})]})})}function hl(){const s=A.prompt.value;return s?d("section",{id:"prompt",class:"plate","aria-live":"polite",children:[d("button",{type:"button",class:"key",onClick:()=>U().zones.interact(),children:s.key})," ",s.text]}):null}function ho(s){const e=$t(-1e9);return s.hidden?null:d("button",{type:"button",class:`slot ${s.cls} ${s.state??""}`,title:s.title,"aria-label":`${s.title}, ${s.keyLabel}`,onPointerDown:t=>{t.pointerType==="touch"&&(e.current=performance.now(),U().input.any=!0,s.onUse())},onClick:t=>{performance.now()-e.current<800||(s.onUse(),t.detail&&t.currentTarget.blur())},onContextMenu:t=>t.preventDefault(),children:[d(Gt,{svg:s.icon}),d("span",{class:"cool",style:{"--left":`${Math.round((s.cooldown??0)*100)}%`}}),d("span",{class:"key",children:s.keyLabel}),s.count!==void 0&&d("span",{class:"count",children:s.count})]})}function kf(){const s=U(),e=s.player,t=e.char,a=s.touch?s.controls.actTarget():null,o=!!a&&a.kind==="npc",n=i=>s.controls.useSlot(i);return d("section",{id:"hotbar","aria-label":"技能與補藥",children:[Array.from({length:Ms},(i,r)=>{const l=s.skills.skillInSlot(r);if(s.touch&&r===0)return null;const c=l?s.skills.cooldown(l.def.id):{frac:0},h=l?s.skills.canAfford(l)?"":"dry":"locked";return d(ho,{cls:`s${s.touch?r-1:r}`,icon:l?Wo(l.def.icon,l.def.element):ls("star","#e8e2d4"),keyLabel:yt(vf[r]),title:l?`${l.def.name}${l.params.cost?` (${l.params.cost} ${e.build.cls.resource.name})`:""}`:`空欄位 ${r+1}:從技能樹把技能放到這裡`,onUse:()=>l?n(r):Ei("skills"),cooldown:c.frac,state:h})}),d("div",{class:"sep"}),d(ho,{cls:"d0",icon:ls("flask","#c63e3a"),keyLabel:yt("potion"),title:"喝補藥",onUse:()=>s.playerSystem.drink(),count:t.potions,cooldown:e.potionCd/1.2,state:t.potions?"":"empty"}),d(ho,{cls:"d1",icon:Ho.evade,keyLabel:yt("evade"),title:"閃避翻滾",onUse:()=>s.skills.evade(e.intent.moveX,e.intent.moveZ),cooldown:e.evadeCd/4}),s.touch&&d(_f,{talk:o,idle:!a}),s.touch&&d(ho,{cls:"next",icon:Ho.next,keyLabel:"Tab",title:"下一個目標",onUse:()=>s.controls.cycleTarget()})]})}function _f({talk:s,idle:e}){const t=U(),a=t.skills.skillInSlot(0);return d("button",{type:"button",class:`slot act ${s?"talk":e?"idle":""}`,title:s?"交談":"攻擊","aria-label":s?"交談":"攻擊最近的生物",onPointerDown:o=>{t.input.acting=!0,t.controls.act();try{o.currentTarget.setPointerCapture(o.pointerId)}catch{}},onPointerUp:()=>t.input.acting=!1,onPointerCancel:()=>t.input.acting=!1,onLostPointerCapture:()=>t.input.acting=!1,onClick:o=>{o.detail===0&&t.controls.act()},children:d("span",{class:"ico","aria-hidden":"true",dangerouslySetInnerHTML:{__html:(a?Wo(a.def.icon,a.def.element).replace("<svg ",'<svg class="i-attack" '):Ho.attack)+Ho.talk}})})}function Mf(){const s=U(),e=s.player.char,t=Ba(e.level,e.bonusPoints)-Oa(e.tree),a=[["character","角色",yt("character"),!1],["inventory","背包",yt("inventory"),e.bag.some(o=>o?.fresh)],["skills","技能樹",yt("skills"),t>0],["journal","日誌",yt("journal"),!1],["menu","選單","Esc",!1]];return d("nav",{id:"menu","aria-label":"選單",children:a.map(([o,n,i,r])=>d("button",{type:"button",class:`${r?"alert":""} ${$c(o)?"on":""}`,title:`${n} (${i})`,"aria-label":`${n},按鍵 ${i}${r?",有新東西":""}`,onClick:l=>{s.bus.emit("ui:toggle",o),l.detail&&l.currentTarget.blur()},children:d(Gt,{svg:Iu[o]})}))})}function zf(){const s=U(),[e]=be([]);De(()=>s.bus.on("telegraph",r=>{s.settings.threatIndicators&&(e.push({x:r.x,z:r.z,until:s.time+r.t+.2}),e.length>12&&e.shift())}),[]);const t=s.renderer.size.cssW,a=s.renderer.size.cssH,o=s.camera,n=s.player,i=[];for(let r=e.length-1;r>=0;r--){const l=e[r];if(l.until<s.time){e.splice(r,1);continue}if(Math.hypot(l.x-n.x,l.z-n.z)>22)continue;const c=o.project(l.x,s.world.surface(l.x,l.z),l.z);if(c&&c.x>.04&&c.x<.96&&c.y>.06&&c.y<.94)continue;let h,p;if(c)h=(c.x-.5)*t,p=(c.y-.5)*a;else{const z=l.x-n.x,E=l.z-n.z,I=o.fwd,F=Math.hypot(I[0],I[2])||1;h=z*o.right[0]+E*o.right[2],p=-(z*I[0]+E*I[2])/F}const f=s.touch?40:370,u=t-(s.touch?40:230),m=110,g=a-(s.touch?200:250),v=(f+u)/2,x=(m+g)/2,b=Math.max(20,(u-f)/2),y=Math.max(20,(g-m)/2),k=Math.hypot(h,p)||1,_=Math.min(b/Math.abs(h/k||1e-6),y/Math.abs(p/k||1e-6));i.push(d("div",{class:"threat",style:{transform:`translate(${(v+h/k*_).toFixed(0)}px, ${(x+p/k*_).toFixed(0)}px) translate(-50%, -50%) rotate(${Math.atan2(p,h).toFixed(2)}rad)`}}))}return d("div",{id:"threats","aria-hidden":"true",children:i})}function Pf(){De(()=>{const s=U(),e=(o,n)=>{const i=s.player,r=s.camera,l=o-i.x,c=n-i.z,h=l*r.right[0]+c*r.right[2],p=-(l*r.fwd[0]+c*r.fwd[2]);return Math.abs(h)>Math.abs(p)?h>0?"右方":"左方":p>0?"前方":"後方"},t=o=>{s.settings.captions&&V(`<span class="caption">[${o}]</span>`)},a=[s.bus.on("monster:special",o=>t(`${o.name}在${e(o.x,o.z)}蓄力`)),s.bus.on("lowhealth",()=>t("你的心跳加速:生命很低")),s.bus.on("boss:spawn",o=>t(`${o.name}甦醒了`)),s.bus.on("nightfall",()=>t("夜晚的聲響升起")),s.bus.on("item:legendary",()=>t("鐘聲響起:有稀罕的東西掉落了")),s.bus.on("monster:alert",o=>{o.elite&&t(`${o.name}在${e(o.x,o.z)}發現了你`)})];return()=>a.forEach(o=>o())},[])}function Cf(){const s=U();return s.settings.showFps?d("div",{id:"fps","aria-hidden":"true",children:[Math.round(s.fps)," fps · ",Math.round(s.renderer.scale*100),"%"]}):null}const Sf='<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 5h5l1 4.2 3.2 1.4 3.7-2.3 3.5 3.5-2.3 3.7 1.4 3.2L37 19.5v5l-4.2 1 -1.4 3.2 2.3 3.7-3.5 3.5-3.7-2.3-3.2 1.4-1 4.2h-5l-1-4.2-3.2-1.4-3.7 2.3-3.5-3.5 2.3-3.7-1.4-3.2L3 24.5v-5l4.2-1 1.4-3.2-2.3-3.7 3.5-3.5 3.7 2.3 3.2-1.4z" fill="#e2bc82" transform="translate(-0.5 -0.5)"/><circle cx="20" cy="20" r="5.5" fill="#f6efdc"/></svg>';function Tf(){const s=U();return d("button",{type:"button",id:"gear",title:"設定與存檔","aria-label":"設定與存檔",onClick:e=>{s.save(),V("已存檔。"),ut("settings"),e.detail&&e.currentTarget.blur()},children:d(Gt,{svg:Sf})})}function Ef(){A.frame.value,Pf();const s=U().touch&&innerHeight>=innerWidth;return d(ie,{children:[d("div",{class:"hud-col hud-left",children:[d(yf,{}),!s&&d(dl,{})]}),d("div",{class:"hud-col hud-center",children:[d(bf,{}),d(wf,{})]}),d("div",{class:"hud-col hud-right",children:[d(xf,{}),!s&&d(cl,{}),d(Cf,{})]}),s&&d("div",{class:"hud-notes",children:[d(cl,{}),d(ll,{}),d(dl,{}),d(hl,{})]}),d("div",{class:"hud-dock",children:[!s&&d(ll,{}),!s&&d(hl,{}),d("div",{class:"hud-row",children:[d(kf,{}),d(Mf,{})]})]}),d(Tf,{}),d(zf,{}),d(mf,{})]})}const Ht=4,Af=44,uo={"":[27,22],hurt:[27,22],crit:[38,30],heal:[22,18],xp:[20,18],miss:[20,18],dot:[19,16]},Mn={common:0,magic:1,rare:2,legendary:3,unique:4},fo=s=>s.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);class qf{game;root;floatRoot;nodes=new Map;floaters=[];pool=[];hud=[];hudAge=99;constructor(e,t,a){this.game=e,this.root=t,this.floatRoot=a;const o=e.bus;o.on("damage",n=>{const i=e.settings.damageNumbers;i==="off"||i==="crits"&&!n.crit&&n.target.kind!=="player"||n.dot&&n.target.kind==="monster"&&i!=="all"||this.float(n.target,String(n.amount),n.target.kind==="player"?"hurt":n.dot?"dot":n.crit?"crit":"")}),o.on("miss",n=>{e.settings.damageNumbers!=="off"&&this.float(n.target,n.text,"miss")}),o.on("xp",n=>{const i=e.player;e.settings.damageNumbers==="all"&&this.floatAt(i.x,i.y+2.5,i.z,`+${n.amount} 經驗`,"xp")}),o.on("heal",n=>{n.entity.kind==="player"&&!n.focus&&n.amount&&n.amount>2&&this.floatAt(n.entity.x,n.entity.y+2.1,n.entity.z,`+${Math.round(n.amount)}`,"heal")}),o.on("zone:enter",()=>this.clear()),o.on("character:loaded",()=>this.clear())}clear(){for(const e of this.nodes.values())e.el.remove();this.nodes.clear();for(const e of this.floaters)e.el&&(e.el.style.display="none",this.pool.push(e.el));this.floaters=[]}float(e,t,a){let o=0;for(const i of this.floaters)i.e===e&&i.t<.5&&o++;const n=o?(o%2?1:-1)*Math.ceil(o/2)*36:0;this.push({e,text:t,cls:a,dx:n,ph:0,t:0,life:0,w:0,h:0,up:0})}floatAt(e,t,a,o,n){this.push({e:null,x:e,y:t,z:a,text:o,cls:n,dx:0,ph:0,t:0,life:0,w:0,h:0,up:0})}push(e){const t=this.pool.pop()||this.floatRoot.appendChild(document.createElement("div"));t.className="fl "+e.cls,t.textContent=e.text,t.style.display="";const a=this.game.settings.damageNumberScale;t.style.fontSize="",a!==1&&(t.style.fontSize=`${Math.round((uo[e.cls]||uo[""])[this.game.touch?1:0]*a)}px`);const o=(uo[e.cls]||uo[""])[this.game.touch?1:0]*a;e.el=t,e.t=0,e.life=e.cls==="crit"?1.1:.9,e.w=e.text.length*o*.58+8,e.h=o+2,e.up=0,this.floaters.push(e)}readHud(){const e=this.hud;e.length=0;const t=a=>{if(a.hidden)return;const o=a.getBoundingClientRect();o.width>2&&o.height>2&&e.push({l:o.left,t:o.top,r:o.right,b:o.bottom,hud:!0})};for(const a of document.querySelectorAll("#ui section:not(#log), #ui nav, #log p, #toast.show, #place, body.touch #hotbar .slot, #panels .panel"))t(a)}wantsSlip(e,t,a){if(t>40)return!1;if(e.marked||e.hover||e===a.target||e.boss)return!0;const o=this.game.settings.enemyBars;return o==="off"?e.elite:o==="always"?!0:e.hp<e.maxHp||e.elite||e.ai.state==="chase"||e.ai.state==="attack"}update(e){const t=this.game,a=t.camera,o=t.player,n=t.renderer.size.cssW,i=t.renderer.size.cssH;(this.hudAge+=e)>.25&&(this.hudAge=0,this.readHud());const r=[],l=(m,g,v,x,b)=>{const y=x-v,k=y-b;for(const _ of this.hud)if(m<_.r+Ht&&g>_.l-Ht&&k<_.b+Ht&&y>_.t-Ht)return _;for(const _ of r)if(m<_.r+Ht&&g>_.l-Ht&&k<_.b+Ht&&y>_.t-Ht)return _;return null},c=Mn[t.settings.lootLabels==="all"?"common":t.settings.lootLabels],h=t.controls.showLabels,p=[];for(const m of t.entities.list){if(m.kind==="player"||m.dead||m.grow<.6)continue;const g=Math.hypot(m.x-o.x,m.z-o.z);let v=!1;if(m.kind==="npc")v=g<30;else if(m.kind==="monster")v=this.wantsSlip(m,g,o);else if(m.kind==="drop"){const k=m.rarity?Mn[m.rarity]:-1;v=m.age>.4&&(g<9||k>=3&&g<30)&&(h||m.loot.type!=="item"||k>=c||m===o.target)}if(!v)continue;const x=a.project(m.x,m.y+m.height+.25+m.lift,m.z);if(!x||x.x<-.1||x.x>1.1||x.y<-.1||x.y>1.1)continue;const b=m,y=m===o.target?0:m.marked?.5:m.hover?1:m.kind==="monster"&&b.boss?1.5:m.kind==="npc"?2+g*.01:m.kind==="drop"?200+g-(m.rarity?Mn[m.rarity]*20:0):(b.elite?5:10)+g;p.push({e:m,x:x.x*n,y:x.y*i,rank:y})}p.sort((m,g)=>m.rank-g.rank);const f=new Set;for(const m of p){const g=m.e;f.add(g.id);let v=this.nodes.get(g.id);if(!v){const z=this.root.appendChild(document.createElement("div"));if(g.kind==="monster"){const E=g;z.className="np"+(E.boss?" boss":E.elite?" elite":"");const I=E.affixes.map(F=>jo[F]?.name).filter(Boolean).join(" · ");z.innerHTML=`${fo(E.name)}<small>${E.level} 級</small>${I?`<em>${fo(I)}</em>`:""}<span class="mini"><i></i><b></b></span>`}else if(g.kind==="npc")z.className="np npc",z.innerHTML=`${fo(g.name)}<small>${fo(g.title)}</small>`;else{const E=g;z.className="np loot"+(E.rarity?` r-${E.rarity}`:"")+(E.loot.type==="gold"?" gold":""),E.rarity&&z.style.setProperty("--rc",Ts[t.settings.colorVision][E.rarity]),z.textContent=g.name}v={el:z,fill:z.querySelector("i"),hp:-1,w:z.offsetWidth,h:z.offsetHeight,lift:0,shown:!0},this.nodes.set(g.id,v)}v.goal!==!!g.marked&&(v.goal=!!g.marked,v.el.classList.toggle("goal",v.goal));const x=m.x-v.w/2,b=m.x+v.w/2;let y=0,k=!1;for(let z=0;z<6&&!k;z++){const E=l(x,b,y,m.y,v.h);if(!E)k=!0;else{if(E.hud||y>90)break;y=m.y-E.t+Ht}}if(k!==v.shown&&(v.shown=k,v.el.style.visibility=k?"":"hidden",k||(v.lift=0)),!k)continue;let _=y;if(v.lift>y&&(_=Math.max(y,v.lift-120*e),l(x,b,_,m.y,v.h)&&(_=y)),v.lift=_,r.push({l:x,r:b,t:m.y-_-v.h,b:m.y-_}),v.el.style.transform=`translate(${m.x.toFixed(1)}px, ${(m.y-v.lift).toFixed(1)}px) translate(-50%, -100%)`,v.fill&&g.kind==="monster"){const z=g,E=z.hp+z.barrier*1e3;if(v.hp!==E){v.hp=E,v.fill.style.transform=`scaleX(${Math.max(0,z.hp/z.maxHp).toFixed(3)})`;const I=v.el.querySelector("b");I&&(I.style.transform=`scaleX(${Math.min(1,z.barrier/z.maxHp).toFixed(3)})`)}}}for(const[m,g]of this.nodes)f.has(m)||(g.el.remove(),this.nodes.delete(m));let u=0;for(const m of this.floaters){m.t+=e;const g=m.t/m.life;if(g>=1){m.el.style.display="none",this.pool.push(m.el);continue}let v=0,x=0,b;if(m.e){const y=m.e,k=this.nodes.get(y.id);k&&(m.ph=k.shown?k.h+k.lift:0),b=a.project(y.x,y.y+y.height+.25+(y.lift||0),y.z),b&&(v=b.x*n+m.dx,x=b.y*i-m.ph-3-g*Af)}else b=a.project(m.x,m.y+g*1.1,m.z),b&&(v=b.x*n,x=b.y*i+m.h/2);if(b){const y=v-m.w/2,k=v+m.w/2;for(let _=0;_<6;_++){const z=x-m.up,E=z-m.h;let I=null;for(const F of r)if(y<F.r+2&&k>F.l-2&&E<F.b+2&&z>F.t-2){I=F;break}if(!I)break;m.up=x-I.t+3}r.push({l:y,r:k,t:x-m.up-m.h,b:x-m.up}),m.el.style.transform=`translate(${v.toFixed(1)}px, ${(x-m.up).toFixed(1)}px) translate(-50%, -100%)`,m.el.style.opacity=g<.6?"1":(1-(g-.6)/.4).toFixed(2)}else m.el.style.opacity="0";this.floaters[u++]=m}this.floaters.length=u}}const zn=.16;function Lf(s,e){const t=()=>{s.touch=!0,document.body.classList.add("touch"),e()};s.touch?t():addEventListener("pointerdown",function a(o){o.pointerType==="touch"&&(removeEventListener("pointerdown",a,!0),t())},!0),addEventListener("touchstart",()=>{},{passive:!0})}function Rf(s,e){const t=e.firstElementChild,a=t.firstElementChild,o=s.input.stick;let n=null,i=0,r=0,l=40;const c=u=>{if(u.pointerId!==n)return;const m=u.clientX-i,g=u.clientY-r,v=Math.hypot(m,g),x=v>l?l/v:1;a.style.transform=`translate(${(m*x).toFixed(1)}px, ${(g*x).toFixed(1)}px)`;const b=Math.min(1,v/l),y=b<zn?0:.42+.58*(b-zn)/(1-zn);o.x=v?m/v*y:0,o.y=v?-g/v*y:0},h=u=>{u&&u.pointerId!==n||(n=null,o.x=o.y=0,t.style.left=t.style.top=t.style.right=t.style.bottom="",a.style.transform="",e.classList.remove("held"))},p=u=>{if(n!==null)return;n=u.pointerId;try{e.setPointerCapture(n)}catch{}const m=e.getBoundingClientRect(),g=t.offsetWidth/2;l=g*.62,i=Oe(u.clientX,m.left+g,Math.max(m.left+g,m.right-g)),r=Oe(u.clientY,m.top+g,Math.max(m.top+g,m.bottom-g)),Object.assign(t.style,{left:`${i-m.left-g}px`,top:`${r-m.top-g}px`,right:"auto",bottom:"auto"}),e.classList.add("held"),s.input.any=!0,c(u),u.preventDefault()},f=()=>h();e.addEventListener("pointerdown",p),e.addEventListener("pointermove",c);for(const u of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(u,h);return addEventListener("blur",f),()=>{e.removeEventListener("pointerdown",p),e.removeEventListener("pointermove",c),removeEventListener("blur",f)}}const ul={smith:["把你不要的東西帶來。我能用它做點什麼。","好鐵要多敲幾下才聽話,人也一樣。","你的裝備?嗯,還行。再磨磨就更好了。","強化這種事,運氣有三分,耐心有七分。","別急著賣,碎鐵屑拿來強化比銅板值錢。","最近墨漬越來越多,刀子鈍得也快。","你上次帶來的那件,我還記得。好東西。"],alchemist:["新鮮補藥,價格公道。","喝多了也不會變強,只會尿頻。","那些怪的孢子別亂聞,我試過了。","來點紅的?回血最快,不過味道嘛……","材料送來我就幫你煮,放心,不收冤枉錢。","有人說墨是毒,我倒覺得是調色盤打翻了。"],tinker:["零碎與瓶罐,童叟無欺。","路上撿的東西,別丟,我都收。","我這攤子雖小,五臟俱全。","又來了?我這把老骨頭還撐得住。","外頭的世界變了,不過銅板的重量沒變。"],stash:["東西放這裡,誰也拿不走。","你的寶貝我都登記了,不會少一件。","倉庫不大,別把什麼都塞進來。","我替每位英雄管著這些。放心。"]};function $f(s,e){const t=ul[s]??ul.tinker,a=(e.tally.kills+(e.journey.story??0)*3+e.level+(e.journey.bountiesDone??0))%t.length;return t[a]}const Pe=(s,e=0)=>`${(s*100).toFixed(e)}%`;function Ot(s,e){const t=U();return s.ok?(e&&V(e),t.player.dirty=!0,t.playerSystem.recompile(!0),t.bus.emit("equipment:changed"),t.bus.emit("inventory:changed"),t.bus.emit("ui:click"),!0):(s.reason&&V(s.reason),t.bus.emit("deny"),!1)}const If=[["helm","頭盔","helm"],["amulet","護身符","amulet"],["mainhand","武器","sword"],["chest","胸甲","chest"],["offhand","副手","shield"],["gloves","手套","gloves"],["legs","腿甲","legs"],["ring1","戒指","ring"],["boots","靴子","boots"],["ring2","戒指","ring"]];function Df(){A.rev.value;const s=U(),e=s.player.char,[t,a]=be(null),o=A.npc.value,n=o&&(o.role==="smith"||o.role==="alchemist"||o.role==="tinker")?o:null,i=o?.role==="stash",[r]=be(0),l=t?t.where==="bag"?e.bag[t.i]:e.equipment[t.slot]??null:null,c=g=>{const v=e.bag[g];if(v){if(i){Ot(s.vendors.deposit(g,r));return}Ot(xh(e,g),`你穿上了${ft(v)}。`)&&a(null)}},h=g=>{Ot(wh(e,g))&&a(null)},p=g=>{const v=e.bag[g];if(!v)return;const x=()=>{Ot(s.vendors.sell(g))&&a(null)};s.settings.confirmValuable&&(v.rarity==="legendary"||v.rarity==="unique")?is("要賣掉嗎?",`${ft(v)}是${Na[v.rarity].name}品質。可賣 ${qa(v)} 閃幣,且無法買回。`,"賣掉",x,!0):x()},f=g=>{const v=e.bag[g];if(!v)return;const x=()=>{Ot(s.vendors.salvage(g))&&a(null)};s.settings.confirmValuable&&(v.rarity==="legendary"||v.rarity==="unique")?is("要拆解嗎?",`${ft(v)}將變成${Bn(v).map(b=>`${b.n} 個${Ie[b.id].name}`).join("與")}。此動作無法復原。`,"拆解",x,!0):x()},u=g=>{const v=e.bag[g];if(!v)return;const x=()=>{e.bag[g]=null,s.loot.discard(v),Ot({ok:!0}),a(null)};v.rarity!=="common"&&s.settings.confirmValuable?is("要丟棄嗎?",`${ft(v)}會被留在這裡的地上。`,"丟棄",x):x()},m=g=>{const v=g.target,x=Number(v.dataset.index);if(!Number.isFinite(x))return;const b={ArrowRight:1,ArrowLeft:-1,ArrowDown:11,ArrowUp:-11};if(b[g.key]!==void 0){g.preventDefault();const y=Math.max(0,Math.min(za-1,x+b[g.key]));v.parentElement.children[y]?.focus()}else if(g.key==="Delete"||g.key==="Backspace")g.preventDefault(),u(x);else if(g.key.toLowerCase()==="j"){const y=e.bag[x];y&&(y.junk=!y.junk,s.bus.emit("inventory:changed"))}};return d(Xt,{id:"inventory",title:"背包",side:"right",wide:!0,actions:d("button",{type:"button",class:"btn small",onClick:()=>{kh(e),a(null),s.bus.emit("inventory:changed")},children:"排序"}),children:[d("div",{class:"doll-row",children:[d("div",{class:"doll","aria-label":"已穿戴",children:If.map(([g,v,x])=>d("div",{class:`doll-slot d-${g}`,children:d(ai,{item:e.equipment[g],label:v,empty:x,worn:!0,selected:t?.where==="worn"&&t.slot===g,onClick:()=>a(e.equipment[g]?{where:"worn",slot:g}:null),onUse:()=>h(g)})}))}),d("div",{class:"doll-side",children:[d("div",{class:"sheet small",children:[d("div",{children:[d("span",{children:"傷害"}),Math.round(Zn(s.player.build))]}),d("div",{children:[d("span",{children:"耐久"}),Math.round(Qn(s.player.build))]}),d("div",{children:[d("span",{children:"生命"}),s.player.maxHp]}),d("div",{children:[d("span",{children:"護甲"}),Math.round(s.player.build.derived.armor)]})]}),d("div",{class:"row",children:[d("span",{class:"coin",children:[e.gold," 閃幣"]}),d("span",{children:[e.potions," 瓶",wc[e.potionTier].name]})]})]})]}),d("div",{class:"row",children:[d("div",{class:"label",children:["背包 · ",za-yc(e.bag)," / ",za]}),n&&d("button",{type:"button",class:"btn small",disabled:!e.bag.some(g=>g?.junk),onClick:()=>{const g=s.vendors.sellJunk();g&&V(`賣掉垃圾,獲得 <em>${g} 閃幣</em>。`)},children:"賣出垃圾"})]}),d("div",{class:"bag",role:"grid","aria-label":"背包",onKeyDown:m,children:e.bag.map((g,v)=>d(ai,{item:g,index:v,selected:t?.where==="bag"&&t.i===v,onClick:()=>{g?(g.fresh=!1,a({where:"bag",i:v})):a(null)},onUse:()=>n&&n.role!=="alchemist"?p(v):c(v)}))}),l&&t&&d("div",{class:"sel-actions","aria-label":"要如何處理",children:[d("div",{class:"sel-name",style:{color:ca(l.rarity)},children:ft(l)}),d("div",{class:"btns",children:[t.where==="bag"&&!i&&d("button",{type:"button",class:"btn primary",onClick:()=>c(t.i),children:"穿戴"}),t.where==="worn"&&d("button",{type:"button",class:"btn",onClick:()=>h(t.slot),children:"脫下"}),t.where==="bag"&&i&&d("button",{type:"button",class:"btn primary",onClick:()=>{Ot(s.vendors.deposit(t.i,r)),a(null)},children:"放進倉庫"}),t.where==="bag"&&n&&d("button",{type:"button",class:"btn",onClick:()=>p(t.i),children:["Sell · ",qa(l)]}),t.where==="bag"&&n&&n.role!=="alchemist"&&d("button",{type:"button",class:"btn",onClick:()=>f(t.i),children:"拆解"}),t.where==="bag"&&d("button",{type:"button",class:"btn","aria-pressed":!!l.junk,onClick:()=>{l.junk=!l.junk,s.bus.emit("inventory:changed")},children:l.junk?"取消垃圾標記":"標為垃圾"}),t.where==="bag"&&d("button",{type:"button",class:"btn",onClick:()=>u(t.i),children:"丟棄"})]})]}),d(Hf,{}),d("p",{class:"hint dim",children:s.touch?"輕觸選擇;連點兩下穿戴。":"點擊選擇,右鍵穿戴或脫下。方向鍵移動,J 標記垃圾,Delete 丟棄。"})]})}function Hf(){const s=U().player.char,e=Object.keys(s.materials).filter(t=>s.materials[t]>0);return e.length?d("div",{class:"mats","aria-label":"材料",children:e.map(t=>{const a=Ie[t];return d("span",{class:"mat",title:a?.desc,children:[d(Gt,{svg:ls(t==="scrap"||t==="thread"||t==="inkstone"||t.startsWith("gem_")?"gem":"pouch",`rgb(${(a?.color??[200,200,200]).join(",")})`)}),a?.name??t," ×",s.materials[t]]})})}):null}function Nf(){A.rev.value;const s=U(),e=s.player,t=e.char,a=e.build.derived,o=e.build.cls,n=e.build.derived.attrs,i=a.resist,r=(i.fire+i.frost+i.storm+i.poison+i.shadow)/5;return d(Xt,{id:"character",title:"角色",side:"left",children:[d("div",{class:"row",children:[d("p",{children:[d("strong",{children:t.name})," · ",t.level," 級",o.name]}),d("p",{class:"dim",children:t.level>=ns?"最高等級":`${t.xp} / ${To(t.level)} 經驗`})]}),d("div",{class:"attrs",children:gi.map(l=>d("div",{class:`attr ${l===o.primary?"primary":""}`,children:[d("div",{children:[d("strong",{children:yo[l].name}),d("small",{children:yo[l].hint})]}),d("div",{class:"val",children:n[l]})]}))}),d("div",{class:"label",children:"攻擊"}),d("div",{class:"sheet",children:[d("div",{children:[d("span",{children:"武器"}),a.weapon.min,"–",a.weapon.max]}),d("div",{children:[d("span",{children:[yo[o.primary].name,"加成"]}),"×",a.mainMult.toFixed(2)]}),d("div",{children:[d("span",{children:"暴擊機率"}),Pe(a.critChance,1)]}),d("div",{children:[d("span",{children:"暴擊傷害"}),"+",Pe(a.critMult-1)]}),d("div",{children:[d("span",{children:"攻擊速度"}),Pe(a.attackSpeed-1,1)]}),d("div",{children:[d("span",{children:"傷害加成"}),"+",Pe(e.build.totals.add.damage)]}),d("div",{children:[d("span",{children:"冷卻縮短"}),Pe(a.cdr)]}),d("div",{children:[d("span",{children:o.resource.name}),a.maxResource]})]}),d("div",{class:"label",children:"防禦"}),d("div",{class:"sheet",children:[d("div",{children:[d("span",{children:"生命"}),e.maxHp]}),d("div",{children:[d("span",{children:"每秒生命回復"}),a.lifeRegen.toFixed(1)]}),d("div",{children:[d("span",{children:"護甲"}),Math.round(a.armor)]}),d("div",{children:[d("span",{children:"閃避"}),Pe(a.dodge,1)]}),d("div",{children:[d("span",{children:"格擋"}),Pe(a.block)]}),d("div",{children:[d("span",{children:"受到傷害"}),Pe(a.taken)]}),d("div",{title:`火焰 ${Pe(i.fire)}、冰霜 ${Pe(i.frost)}、雷電 ${Pe(i.storm)}、毒素 ${Pe(i.poison)}、暗影 ${Pe(i.shadow)}。每種最高可達 ${Pe(ec)}。`,children:[d("span",{children:"抗性"}),Pe(r)]}),d("div",{children:[d("span",{children:"荊棘反傷"}),Math.round(a.thorns)]})]}),rc(t.equipment).map(({def:l,count:c})=>d("div",{children:[d("div",{class:"label",children:["套裝:",l.name,"(",c," / ",l.total,")"]}),d("div",{class:"sheet",children:l.bonuses.map(h=>d("div",{style:{opacity:c>=h.n?1:.5},children:[d("span",{children:[h.n," 件"]}),h.desc]}))})]})),d("div",{class:"label",children:"運氣"}),d("div",{class:"sheet",children:[d("div",{children:[d("span",{children:"移動"}),Pe(a.moveSpeed-1)]}),d("div",{children:[d("span",{children:"閃幣掉落"}),"+",Pe(a.goldFind-1)]}),d("div",{children:[d("span",{children:"更好戰利品"}),"+",Pe(a.magicFind-1)]}),d("div",{children:[d("span",{children:"經驗值"}),"+",Pe(a.xpMul-1)]})]}),d(xt,{label:"難度",hint:e.safe?kt[t.difficulty].desc:"請在城鎮或其他安全的地方更改。",value:t.difficulty,options:Object.entries(kt).map(([l,c])=>[l,c.name]),onChange:l=>{if(!e.safe){V("請在城鎮或其他安全的地方選擇難度。"),s.bus.emit("deny");return}t.difficulty=l,ae(`${kt[l].name}`,kt[l].desc,3.4),s.bus.emit("build:changed")}}),d("div",{class:"label",children:"流派"}),d("div",{class:"sheet",children:[ki[t.classId].map(l=>d("div",{title:l.desc,style:"display:block;text-align:left;grid-column:1 / -1",children:[d("strong",{children:[t.journey.path===l.id?"✓ ":"",l.name]}),d("small",{style:"display:block",children:l.desc}),t.journey.path!==l.id&&d("button",{type:"button",class:"btn",disabled:!s.deeds.pathUnlocked(),onClick:()=>s.deeds.choosePath(l.id),children:t.journey.path?`改選(${Yn} 墨石)`:"選擇"})]})),!s.deeds.pathUnlocked()&&d("small",{children:["需要 ",Ao," 級,並清除過一座隱藏墨窟。"]})]}),d("div",{class:"label",children:"筆跡"}),d("div",{class:"sheet",children:Mi.map(l=>{const[c,h]=l.prog(t,s.deeds.totals()),p=!!t.journey.deeds?.[l.id];return d("div",{title:l.desc,children:[d("span",{children:[p?"✓ ":"",l.name]}),p?`+${l.glint}`:`${c} / ${h}`]})})}),d("div",{class:"label",children:"旅程"}),d("div",{class:"sheet",children:[d("div",{children:[d("span",{children:"擊倒生物"}),t.tally.kills]}),d("div",{children:[d("span",{children:"菁英"}),t.tally.elites]}),d("div",{children:[d("span",{children:"首領"}),t.tally.bosses]}),d("div",{children:[d("span",{children:"清除地城"}),t.tally.dungeons]}),d("div",{children:[d("span",{children:"倒下次數"}),t.tally.deaths]}),d("div",{children:[d("span",{children:"遊玩時間"}),Math.floor(t.played/3600)," 小時 ",Math.floor(t.played/60)%60," 分"]})]})]})}function Ff(){A.rev.value;const s=U(),e=s.player.char,t=A.npc.value;if(!t)return null;const a=t.role==="smith"||t.role==="tinker",o=t.role==="alchemist"||t.role==="tinker",n=s.vendors.nextTonic(),i=(l,c)=>{l.ok?c&&V(c):(V(l.reason??"No."),s.bus.emit("deny"))},r=Object.keys(e.materials).filter(l=>!["scrap","thread","inkstone"].includes(l)&&!l.startsWith("gem_")).reduce((l,c)=>l+(Ie[c]?.value??0)*e.materials[c],0);return d(Xt,{id:"vendor",title:`${t.name}, ${t.title}`,side:"left",children:[d("p",{children:["“",$f(t.role,e),"”"]}),d("div",{class:"row",children:[d("span",{class:"coin",children:[e.gold," 閃幣"]}),d("span",{class:"dim",children:"在背包中選一件物品來賣掉或拆解。"})]}),o&&d(ie,{children:[d("div",{class:"label",children:"補藥"}),d("div",{class:"offer",children:[d("strong",{children:"補滿你的補藥"}),d("small",{children:["攜帶 ",e.potions," / ",s.player.build.derived.potionCharges,"。任何城鎮都免費補充。"]}),d("button",{type:"button",class:"btn",disabled:e.potions>=s.player.build.derived.potionCharges,onClick:()=>i(s.vendors.refill(),"你的補藥已滿。"),children:"補充"})]}),n?d("div",{class:"offer",children:[d("strong",{children:["釀造",n.name]}),d("small",{children:["回復 ",n.heal," 生命 · ",Object.entries(n.needs).map(([l,c])=>`${Ie[l].name} ${Math.min(e.materials[l]??0,c)}/${c}`).join("、")]}),d("button",{type:"button",class:"btn primary",disabled:e.gold<n.glint,onClick:()=>i(s.vendors.brewTonic()),children:["釀造 · ",n.glint]})]}):d("p",{class:"dim",children:"你的補藥已經強到不能再強了。"}),d("div",{class:"label",children:["祝福酒 · ",s.vendors.brewCost()," 閃幣"]}),d("p",{class:"dim small",children:"用怪物材料調一杯酒,喝下去得到幾分鐘的祝福,效果與路標石相同。"}),d("div",{class:"offer",children:[d("strong",{children:"墨窟鑰匙"}),d("small",{children:["能打開已清除地城的隱藏墨窟,裡面有寶石與墨石。需要 ",Ut.KEY_RECIPE.map(([l,c])=>`${Ie[l].name} ${Math.min(e.materials[l]??0,c)}/${c}`).join("、"),"。(首領也有機會掉落)"]}),d("button",{type:"button",class:"btn",disabled:Ut.KEY_RECIPE.some(([l,c])=>(e.materials[l]??0)<c),onClick:()=>i(s.vendors.forgeKey()),children:"打造"})]}),Ut.BREWS.map((l,c)=>d("div",{class:"offer",children:[d("strong",{children:tt[l.boon].name}),d("small",{children:[tt[l.boon].desc," 需要 ",Ie[l.mat].name," ",Math.min(e.materials[l.mat]??0,l.n),"/",l.n]}),d("button",{type:"button",class:"btn",disabled:e.gold<s.vendors.brewCost()||(e.materials[l.mat]??0)<l.n,onClick:()=>i(s.vendors.brewBoon(c)),children:"調製"})]})),d("div",{class:"offer",children:[d("strong",{children:"賣出材料"}),d("small",{children:"生物身上帶的一切。鐵匠需要的鐵屑、鍍金線與墨石會保留。"}),d("button",{type:"button",class:"btn",disabled:!r,onClick:()=>{const l=s.vendors.sellMaterials();l&&V(`賣出材料,獲得 <em>${l} 閃幣</em>。`)},children:["賣出 · ",r]})]})]}),a&&d(ie,{children:[d("div",{class:"label",children:["一件包好的東西 · ",s.vendors.gamblePrice()," 閃幣"]}),d("p",{class:"dim small",children:"一件你能用的東西,種類由你選。品質如何,誰也說不準。"}),d("div",{class:"gamble",children:Yh.map(l=>d("button",{type:"button",class:"btn small",disabled:e.gold<s.vendors.gamblePrice(),onClick:()=>i(s.vendors.gamble(l.slot)),children:l.name}))}),d(Of,{}),d(Bf,{}),d(jf,{})]})]})}function Of(){const s=U(),e=s.player.char,[t,a]=be(null),o=Object.keys(e.equipment).filter(r=>e.equipment[r]),n=t?e.equipment[t]:null,i=n?s.vendors.plusCost(n):null;return d("div",{class:"enchant",children:[d("div",{class:"label",children:"強化 · 把穿戴的裝備從 +1 磨到 +9"}),d("div",{class:"gamble",children:o.map(r=>d("button",{type:"button",class:`btn small ${r===t?"on":""}`,style:{color:ca(e.equipment[r].rarity)},"aria-pressed":r===t,onClick:()=>a(r),children:ft(e.equipment[r])}))}),n&&t&&i&&d(ie,{children:[d("p",{class:"dim small",children:["目前 +",n.plus??0,"。每級基礎數值 +8%、詞綴 +2%。失敗只損失材料;+6 以上失敗會退一級,裝備不會損毀。"]}),d("button",{type:"button",class:`btn small ${e.journey.hardForge?"on":""}`,"aria-pressed":!!e.journey.hardForge,onClick:()=>{e.journey.hardForge=!e.journey.hardForge,s.bus.emit("build:changed")},children:e.journey.hardForge?"碎裝模式:開(+4 起成功率 +10%,+6 以上失敗會碎裝)":"碎裝模式:關(點擊開啟)"}),(n.plus??0)>=sc?d("p",{class:"dim small",children:"已經強化到頂了。"}):d(ie,{children:[d("p",{class:"dim small",children:["成功率 ",Math.round(i.odds*100),"% · 需要 ",i.glint," 閃幣與 ",i.scrap," 份鐵屑(你有 ",e.materials.scrap??0," 份)。"]}),d("button",{type:"button",class:"btn primary",onClick:()=>{const r=s.vendors.upgrade(t);r.ok||(V(r.reason),s.bus.emit("deny"))},children:["強化到 +",(n.plus??0)+1]})]})]}),!o.length&&d("p",{class:"dim small",children:"先穿上裝備才能強化。"})]})}function Bf(){const s=U(),e=s.player.char,[t,a]=be(null),o=Object.keys(e.equipment).filter(l=>e.equipment[l]),n=t?e.equipment[t]:null,i=Gl.filter(l=>(e.materials[l]??0)>0),r=n?s.vendors.socketCost(n):null;return d("div",{class:"enchant",children:[d("div",{class:"label",children:"鑲嵌 · 在裝備上開孔,鑲入寶石"}),d("div",{class:"gamble",children:o.map(l=>d("button",{type:"button",class:`btn small ${l===t?"on":""}`,style:{color:ca(e.equipment[l].rarity)},"aria-pressed":l===t,onClick:()=>a(l),children:[ft(e.equipment[l]),e.equipment[l].sockets?` ◇${e.equipment[l].sockets}`:""]}))}),n&&t&&r&&d(ie,{children:[d("p",{class:"dim small",children:["孔 ",n.sockets??0," / ",Hn,"。寶石由菁英、首領與寶箱掉落。鑲入新寶石會讓舊的碎掉。"]}),(n.sockets??0)<Hn&&d("button",{type:"button",class:"btn",onClick:()=>{const l=s.vendors.addSocket(t);l.ok||(V(l.reason),s.bus.emit("deny"))},children:["開一個孔 · ",r.glint," 閃幣、",r.ink," 塊墨石(你有 ",e.materials.inkstone??0," 塊)"]}),Array.from({length:n.sockets??0},(l,c)=>d("div",{class:"offer",children:[d("strong",{children:["第 ",c+1," 孔:",n.gems?.[c]?Ie[n.gems[c]].name:"空"]}),d("div",{class:"gamble",children:[i.map(h=>d("button",{type:"button",class:"btn small",onClick:()=>{const p=s.vendors.socketGem(t,c,h);p.ok||(V(p.reason),s.bus.emit("deny"))},children:["鑲 ",Ie[h].name," ×",e.materials[h]]})),!i.length&&d("small",{class:"dim",children:"你沒有寶石。"})]})]}))]}),!o.length&&d("p",{class:"dim small",children:"先穿上裝備才能鑲嵌。"})]})}function jf(){const s=U(),e=s.player.char,[t,a]=be(null),o=Object.keys(e.equipment).filter(i=>e.equipment[i]&&e.equipment[i].rarity!=="unique"&&e.equipment[i].affixes.length),n=t?e.equipment[t]:null;return d("div",{class:"enchant",children:[d("div",{class:"label",children:"附魔 · 更改你身上穿戴物的一行詞綴"}),d("div",{class:"gamble",children:o.map(i=>d("button",{type:"button",class:`btn small ${i===t?"on":""}`,style:{color:ca(e.equipment[i].rarity)},"aria-pressed":i===t,onClick:()=>a(i),children:ft(e.equipment[i])}))}),n&&t&&d(ie,{children:[d("p",{class:"dim small",children:["需要 ",s.vendors.enchantCost(n).glint," 閃幣與 ",s.vendors.enchantCost(n).thread," 條鍍金線(你有 ",e.materials.thread??0," 條)。選擇要更改的詞綴:"]}),n.affixes.map((i,r)=>d(Uf,{item:n,index:r,onDo:()=>{const l=s.vendors.enchant({slot:t},r);l.ok||(V(l.reason),s.bus.emit("deny"))}}))]}),!o.length&&d("p",{class:"dim small",children:"穿上有詞綴的裝備才能附魔。"})]})}function Uf({item:s,index:e,onDo:t}){const a=t0(()=>d(s0,{item:s,compare:!1,worn:!0}),!0),o=s.affixes[e],n=ws[o.id],i=n?Fn(n,_a(n,o.roll,s.ilvl),o.skill):o.id;return d("button",{type:"button",class:"btn line",...a,onClick:t,children:["更改「",i,"」"]})}function Kf(){A.rev.value;const s=U(),[e,t]=be(0),a=s.stash[e];return d(Xt,{id:"stash",title:"倉庫",side:"left",children:[d("p",{class:"dim",children:"由你所有的英雄共用。點擊物品取出;在背包中選一件放進這裡。"}),d("div",{class:"tabs row",role:"tablist","aria-label":"倉庫分頁",children:Array.from({length:zi},(o,n)=>d("button",{type:"button",role:"tab","aria-selected":n===e,class:`tab ${n===e?"on":""}`,onClick:()=>t(n),children:["分頁 ",n+1]}))}),d("div",{class:"bag stash","aria-label":`倉庫分頁 ${e+1}`,children:a.map((o,n)=>d(ai,{item:o,index:n,onClick:()=>{o&&Ot(s.vendors.withdraw(n,e))},onUse:()=>{o&&Ot(s.vendors.withdraw(n,e))}}))})]})}function fl(){const s=U(),e=s.player.char,t=s.deeds.chapter();if(!t)return d("p",{class:"dim small",children:"守衛的託付全部完成了。世界安靜了許多。"});const[a,o]=t.prog(e),n=a>=o;return d("div",{class:"offer",children:[d("strong",{children:["第 ",(e.journey.story??0)+1," 章 · ",t.title]}),d("small",{children:["「",t.ask,"」"]}),d("small",{children:[t.goal,":",a," / ",o," · 報酬 ",t.xp," 經驗、",t.glint," 閃幣",t.gear?"、一件裝備":""]}),n&&d("button",{type:"button",class:"btn primary",onClick:()=>{s.deeds.claimChapter()},children:"回報"})]})}function Yf(){A.rev.value;const s=U(),e=s.player.char.journey,t=e.bounty,a=A.npc.value;if(t){const o=t.have>=t.need;return d(Xt,{id:"bounty",title:a?`${a.name}的告示板`:"懸賞",side:"left",children:[d(fl,{}),d("p",{children:["“",o?"幹得好。這是你的報酬。":"還在忙嗎?完成再回來。","”"]}),d("div",{class:"offer",children:[d("strong",{children:s.bounties.title(t)}),d("small",{children:[t.need>1?`${t.have} / ${t.need} · `:"","報酬 ",t.xp," 經驗、",t.glint," 閃幣"]}),o?d("button",{type:"button",class:"btn primary","data-autofocus":!0,onClick:()=>{s.bounties.claim()},children:"領取"}):d("button",{type:"button",class:"btn",onClick:()=>is("要放棄這個懸賞嗎?","為它收集的東西會留在你身上。","放棄",()=>s.bounties.abandon()),children:"放棄"})]})]})}return d(Xt,{id:"bounty",title:a?`${a.name}的告示板`:"懸賞",side:"left",children:[d(fl,{}),d("p",{children:"「英雄永遠有活要幹。接個工作吧。」"}),s.bounties.offers.filter(Boolean).map((o,n)=>d("div",{class:"offer",children:[d("strong",{children:s.bounties.title(o)}),d("small",{children:["報酬 ",o.xp," 經驗、",o.glint," 閃幣",o.x!==void 0?" · 已用紅色標在你的地圖上":""]}),d("button",{type:"button",class:"btn",onClick:()=>{s.bounties.accept(n),qs("bounty")},children:"接受"})]}))]})}function Gf(){A.rev.value;const s=U(),e=s.player,t=e.char.journey,a=t.ways.map((r,l)=>({w:r,i:l,d:Math.hypot(r.x-e.x,r.z-e.z)})).sort((r,l)=>r.d-l.d),o=Object.keys(t.known).length,n=s.overworld.sites.inRange(e.x,e.z,700).filter(r=>r.kind==="dungeon"&&t.found[r.key]),i=Object.keys(t.lands).length;return d(Xt,{id:"map",title:"地圖與路標石",side:"right",children:[d("div",{class:"row",children:[d("p",{children:["已發現 ",s.discover.count()," 處"]}),d("p",{class:"dim",children:o?`地圖上還標有 ${o} 處`:""})]}),d("div",{class:"label",children:["長途漫步:",i," / ",s.discover.totalCountries," 個國度"]}),d("p",{class:"dim",children:s.discover.nextMark()?`發現到 ${s.discover.nextMark()} 處時,道路會教你一個技能點。`:"你已經全部走過了。"}),t.boon&&d("p",{children:[tt[t.boon.id]?.name,": ",tt[t.boon.id]?.desc]}),d("div",{class:"label",children:"已共鳴的路標石"}),a.map(({w:r,i:l,d:c})=>d("div",{class:"way",children:[d("strong",{children:r.name}),d("small",{children:c<12?"你在這裡":`距離 ${Math.round(c)} 步`}),d("button",{type:"button",class:"btn",disabled:c<12,onClick:()=>{s.discover.travel(l)&&qs("map")},children:"前往"})]})),d("p",{class:"dim",children:a.length<2?"走近路標石就能與它共鳴。每個城鎮與神龕都有一塊。":"傳送需要一點時間,戰鬥中不能進行。"}),n.length>0&&d(ie,{children:[d("div",{class:"label",children:"已發現的地城"}),n.map(r=>d("div",{class:"way",children:[d("strong",{children:r.name}),d("small",{children:[t.dungeons[r.key]?`已清除 ${t.dungeons[r.key].cleared} 次`:"尚未清除"," · ",Math.round(Math.hypot(r.x-e.x,r.z-e.z))," 步"]})]}))]})]})}function Xf(){A.rev.value;const s=U(),e=s.player.char,t=e.journey;return d(Xt,{id:"journal",title:"日誌",side:"left",children:[d("div",{class:"label",children:"懸賞"}),d("p",{children:t.bounty?`${s.bounties.title(t.bounty)} — ${s.bounties.track(t.bounty)}`:"尚未接受。每個城鎮的守衛都有一塊告示板。"}),d("div",{class:"label",children:"該做什麼"}),d("ul",{class:"todo",children:[d("li",{children:["變強:把技能點花在",d("button",{type:"button",class:"link",onClick:()=>ut("skills"),children:"技能樹"})," ,並穿上你找到的裝備。"]}),d("li",{children:"找出其他城鎮:每個都有路標石、鐵匠、煉金師、守衛與你的倉庫。"}),d("li",{children:"深入墓穴與洞穴。每個最深處都有一隻墨縛生物等著,還有一份寶藏。"}),d("li",{children:["走遍每個國度完成長途漫步(",Object.keys(t.lands).length," / ",s.discover.totalCountries,")。"]}),d("li",{children:"在角色頁提高難度,可獲得更多經驗與更好的戰利品。"})]}),d("div",{class:"label",children:"完成的懸賞"}),d("p",{children:t.bountiesDone})]})}function Wf(){const s=U(),e=s.camera,t=(o,n)=>d("button",{type:"button",class:"btn",onClick:()=>{n(),s.bus.emit("ui:click")},children:o}),a=document;return d(Xt,{id:"view",title:"視角",side:"right",children:[d("div",{class:"pair",children:[t("英雄背後",()=>Object.assign(e.goal,{pitch:js.behind[0],distance:js.behind[1]})),t("從上方",()=>Object.assign(e.goal,{pitch:js.above[0],distance:js.above[1]}))]}),d("div",{class:"pair",children:[t("向左轉",()=>e.rotate(.5,0)),t("向右轉",()=>e.rotate(-.5,0))]}),d("div",{class:"pair",children:[t("從更高處看",()=>e.rotate(0,.16)),t("從更低處看",()=>e.rotate(0,-.16))]}),d("div",{class:"pair",children:[t("更近",()=>e.zoom(.84)),t("更遠",()=>e.zoom(1.19))]}),document.fullscreenEnabled&&d("div",{class:"pair",children:t("切換全螢幕",()=>{(a.fullscreenElement?a.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})})}),d("p",{class:"dim",children:s.touch?"你也可以拖曳畫面來旋轉,雙指縮放。":"你也可以按住滑鼠右鍵拖曳、用 Q 和 E 旋轉、用滾輪縮放。"})]})}const pl=["slot1","slot2","slot3","slot4","slot5","slot6"],Vf=new Set(["stunChance","potency","pct","barrierPct","chill","slow","burn","bleed","poison","explodeCoef","zoneCoef","echo","crit","vulnChance","hasteSelf","falloff","implodeCoef"]),Zf=new Set(["duration","cooldown","stun","freeze","delay","vuln","burnDur","bleedDur","poisonDur","zoneDur","arm","barrierDur","slowDur"]),Qf={basic:"基礎",core:"核心",defensive:"防禦",mobility:"機動",mastery:"精通",ultimate:"終極"},Jf={physical:"物理",fire:"火焰",frost:"冰霜",storm:"雷電",poison:"毒素",shadow:"暗影"};function ep(s,e){const t=e??s.params;return s.desc.replace(/\{(\w+)\}/g,(a,o)=>{const n=t[o];return n===void 0?"?":o.startsWith("coef")?`${Math.round(n*100)}%`:Vf.has(o)?`${Math.round(n*100)}%`:Zf.has(o)?`${+n.toFixed(1)}`:`${+n.toFixed(1)}`})}function tp(){A.rev.value;const s=U(),e=s.player,t=e.char,a=e.build.cls,o=Es(a),n=t.tree,i=Oa(n),r=Ba(t.level,t.bonusPoints),l=r-i,[c,h]=be(t.bar[0]??a.start[0]),p=o.nodes.get(c),f=fc(o,n),u=()=>{e.dirty=!0,s.playerSystem.recompile(!0),s.bus.emit("tree:changed")},m=y=>{const k=wi(o,n,y,l);if(!k.ok){V(k.reason),s.bus.emit("deny");return}if(n[y]=pt(n,y)+1,o.nodes.get(y).kind==="skill"&&n[y]===1&&!t.bar.includes(y)){const z=t.bar.indexOf(null);z>=0&&(t.bar[z]=y)}s.bus.emit("ui:click"),u()},g=y=>{const k=uc(o,n,y,f);if(!k.ok){V(k.reason),s.bus.emit("deny");return}const _=jn(t.level);if(t.gold<_){V(`退還一點需要 ${_} 閃幣。`),s.bus.emit("deny");return}t.gold-=_,n[y]=pt(n,y)-1,n[y]<=0&&(delete n[y],t.bar=t.bar.map(z=>z===y?null:z)),u()},v=()=>{const y=jn(t.level)*Math.max(0,i-a.start.length);is("要退還所有點數嗎?",`所有點數都會還給你${y?`,需要 ${y} 閃幣`:""},起始技能除外。你的技能列只會保留起始技能。`,"全部退還",()=>{if(t.gold<y){V(`這需要 ${y} 閃幣。`);return}t.gold-=y;for(const k of Object.keys(n))delete n[k];for(const k of a.start)n[k]=1;t.bar=t.bar.map(k=>k&&n[k]?k:null),u()})},x=(y,k)=>{if(!pt(n,k)){V("請先學會這個技能。"),s.bus.emit("deny");return}const _=t.bar.indexOf(k);_>=0&&(t.bar[_]=t.bar[y]),t.bar[y]=k,u()},b=y=>{y.key==="Enter"||y.key===" "||(y.key==="Backspace"||y.key==="-"?(y.preventDefault(),g(c)):y.key==="+"||y.key==="="?(y.preventDefault(),m(c)):/^[1-6]$/.test(y.key)&&p.kind==="skill"&&(y.preventDefault(),x(+y.key-1,c)))};return d("section",{class:"overlay plate skilltree",role:"dialog","aria-label":`${a.name} skill tree`,onKeyDown:b,children:[d("header",{children:[d("h2",{children:[a.name,"技能"]}),d("div",{class:"head-actions",children:[d("span",{class:l>0?"points":"dim","aria-live":"polite",children:l>0?`有 ${l} 點可用`:`已用 ${i} 點`}),d("button",{type:"button",class:"btn small",onClick:v,children:"全部退還"}),d("button",{type:"button",class:"x","aria-label":"關閉技能樹",onClick:()=>qs("skills"),children:"×"})]})]}),d("div",{class:"tree-layout",children:[d("div",{class:"branches",children:Fa.map(y=>{const k=xi(o,n,y.id),_=o.byCluster.get(y.id)??[],z=_.filter(I=>o.nodes.get(I).kind==="skill"),E=_.filter(I=>["passive","key"].includes(o.nodes.get(I).kind));return d("section",{class:`branch ${k?"open":"shut"}`,"aria-label":`${y.name}${k?"":`,上方需要 ${y.req} 點才能開啟`}`,children:[d("h3",{children:[y.name,!k&&d("small",{children:[" · 上方還需 ",y.req-bi(o,n,y.id)," 點才能開啟"]})]}),d("div",{class:"nodes",children:[z.map(I=>d("div",{class:"skill-group",children:[d(ga,{node:o.nodes.get(I),sel:c,onSel:h,onLearn:m,big:!0}),d("div",{class:"subs",children:[d(ga,{node:o.nodes.get(`${I}+`),sel:c,onSel:h,onLearn:m}),d(ga,{node:o.nodes.get(`${I}:a`),sel:c,onSel:h,onLearn:m}),d(ga,{node:o.nodes.get(`${I}:b`),sel:c,onSel:h,onLearn:m})]})]})),E.map(I=>d(ga,{node:o.nodes.get(I),sel:c,onSel:h,onLearn:m}))]})]})})}),d("aside",{class:"detail","aria-live":"polite",children:d(sp,{node:p,onLearn:m,onRefund:g,onAssign:x,left:l})})]})]})}function ga({node:s,sel:e,onSel:t,onLearn:a,big:o=!1}){const n=U(),i=n.player.char,r=Es(n.player.build.cls),l=pt(i.tree,s.id),c=wi(r,i.tree,s.id,Ba(i.level,i.bonusPoints)-Oa(i.tree)).ok,h=s.skill?rs(s.skill):null,p=h?Wo(h.icon,h.element):ls(s.icon,s.kind==="key"?"#d64634":"#e2bc82"),f=s.kind==="enhance"?"+":s.kind==="upgrade"?s.id.endsWith(":a")?"A":"B":"";return d("button",{type:"button",class:`node k-${s.kind} ${o?"big":""} ${l>0?"has":""} ${c?"can":""} ${e===s.id?"sel":""}`,"aria-label":`${s.name}, ${s.kind==="skill"?"技能":s.kind==="key"?"關鍵被動":s.kind==="enhance"?"強化":s.kind==="upgrade"?"升級":"被動"}, 等級 ${l} / ${s.max}${c?",可學習":""}`,"aria-pressed":e===s.id,onClick:()=>{e===s.id&&c?a(s.id):t(s.id)},onDblClick:()=>a(s.id),onFocus:()=>t(s.id),children:[d(Gt,{svg:p}),f&&d("span",{class:"tag",children:f}),s.max>1&&d("span",{class:"rank",children:[l,"/",s.max]})]})}function sp({node:s,onLearn:e,onRefund:t,onAssign:a,left:o}){const n=U(),i=n.player,r=i.char,l=Es(i.build.cls),c=pt(r.tree,s.id),h=s.skill?rs(s.skill):null,p=s.skill?i.build.skills.get(s.skill):null,f=wi(l,r.tree,s.id,o),u=uc(l,r.tree,s.id,fc(l,r.tree)),m=jn(r.level);return d("div",{class:"node-detail",children:[d("h3",{children:s.name}),d("div",{class:"dim",children:[s.kind==="skill"&&h?`${Qf[h.category]??h.category}技能 · ${Jf[h.element]??h.element}`:s.kind==="enhance"?"強化":s.kind==="upgrade"?"升級(二選一)":s.kind==="key"?"關鍵被動(三選一)":"被動",s.max>1?` · 等級 ${c} / ${s.max}`:c?" · 已學會":""]}),h&&s.kind==="skill"?d(ie,{children:[d("p",{children:ep(h,p?.params??null)}),d("div",{class:"sheet small",children:[p?.params.cost?d("div",{children:[d("span",{children:"消耗"}),p.params.cost," ",i.build.cls.resource.name]}):null,p?.params.generate||h.params.generate?d("div",{children:[d("span",{children:"獲得"}),p?.params.generate??h.params.generate," ",i.build.cls.resource.name]}):null,p?.params.cooldown??h.params.cooldown?d("div",{children:[d("span",{children:"冷卻"}),(p?.params.cooldown??h.params.cooldown).toFixed(1)," 秒"]}):null,p&&p.rank>c?d("div",{children:[d("span",{children:"等級"}),p.rank,"(裝備提供 ",p.rank-c,")"]}):null]}),c<hc&&d("p",{class:"dim small",children:"每級:傷害提高 10%。"})]}):d("p",{children:s.desc}),d("div",{class:"pair",children:[d("button",{type:"button",class:"btn primary",disabled:!f.ok,onClick:()=>e(s.id),children:c?"加一點":"學習"}),d("button",{type:"button",class:"btn",disabled:!u.ok,onClick:()=>t(s.id),children:["退還",m?` · ${m}`:""]})]}),!f.ok&&d("p",{class:"dim small",children:f.reason}),s.kind==="skill"&&c>0&&d(ie,{children:[d("div",{class:"label",children:"放到技能列"}),d("div",{class:"bar-slots",children:Array.from({length:Ms},(g,v)=>{const x=r.bar[v],b=x?rs(x):null;return d("button",{type:"button",class:`btn slotpick ${x===s.id?"on":""}`,"aria-label":`欄位 ${v+1}(${yt(pl[v])}):${b?b.name:"空"}`,onClick:()=>a(v,s.id),children:[d("b",{children:yt(pl[v])}),d("span",{children:b?b.name:"—"})]})})})]})]})}const ap=s=>new Promise(e=>setTimeout(()=>e(null),s));async function na(s){try{const e=globalThis.claude;return e?.use?await Promise.race([e.use(s),ap(5e3)])??null:null}catch{return null}}async function op(s,e){const t=await na("downloads");if(t)try{return await t.save({filename:s,data:e}),"saved"}catch{}try{const a=document.createElement("a");return a.href=URL.createObjectURL(new Blob([e],{type:"application/json"})),a.download=s,a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),2e3),"saved"}catch{return"failed"}}const np=9e5;async function Ii(){const s=await na("db"),e=await na("user");if(!s||!e)return null;const t=await e.id();return s.collection(`data/users/${t}`).doc("save")}async function ml(){try{const s=await Ii();if(!s)return null;const e=await s.get();if(!e.exists)return{at:"",heroes:0};const t=e.data();return{at:String(t.at??""),heroes:Number(t.heroes??0)}}catch{return null}}async function ip(s,e){try{const t=JSON.stringify(JSON.parse(s));if(t.length>np)return"toobig";const a=await Ii();return a?(await a.set({json:t,at:new Date().toISOString(),heroes:e}),"ok"):"failed"}catch{return"failed"}}async function rp(){try{const s=await Ii();if(!s)return null;const e=await s.get();return e.exists&&String(e.data().json??"")||null}catch{return null}}let ks=null;const lp=new Promise(s=>{addEventListener("beforeinstallprompt",e=>{e.preventDefault(),ks=e,s()}),addEventListener("appinstalled",()=>{ks=null})}),cp=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,oi=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;async function Ea(){try{const s=await na("desktop");if(s?.install){const e=await s.install.state();return e==="available"||e==="installed"?e:null}}catch{}return cp()?null:(!ks&&!oi()&&await Promise.race([lp,new Promise(s=>setTimeout(s,1500))]),ks||oi()?"available":null)}async function ni(){try{const s=await na("desktop");if(s?.install){await s.install.request();return}}catch{return}if(ks){const s=ks;ks=null;try{await s.prompt()}catch{}return}oi()&&alert("在 Safari 按下方的「分享」按鈕,選「加入主畫面」,就會像 App 一樣出現在桌面。")}async function a0(){try{await(await na("desktop"))?.install?.open?.()}catch{}}const dp={common:"普通",magic:"魔法",rare:"稀有",legendary:"傳說",unique:"傳奇"},hp=[["gameplay","遊戲"],["access","無障礙"],["audio","音訊"],["controls","操作"],["graphics","畫面"],["data","存檔"]];function up(s){const e=zs.value,[t,a]=be("gameplay"),o=i=>ys(i);return d("section",{class:"overlay plate settings",role:"dialog","aria-label":"設定",children:[d("header",{children:[d("h2",{children:"設定"}),d("div",{class:"head-actions",children:d("button",{type:"button",class:"x","aria-label":"關閉設定",onClick:()=>s.onClose?s.onClose():qs("settings"),children:"×"})})]}),d("div",{class:"settings-layout",children:[d(uf,{tabs:hp,value:t,onChange:a,label:"設定分類"}),d("div",{class:"settings-body",role:"tabpanel",children:[t==="gameplay"&&d(ie,{children:[d(qe,{label:"走過去就撿起裝備",hint:"關閉時:需點擊裝備才會撿起。閃幣、補藥與材料一律自動撿起。",value:e.autoPickup,onChange:i=>o({autoPickup:i})}),d(qe,{label:"持續攻擊點擊的生物",hint:"關閉時:每次點擊只攻擊一次。",value:e.autoAttack,onChange:i=>o({autoAttack:i})}),d(qe,{label:"開啟選單時暫停遊戲",hint:"暫停選單與設定一律會暫停。",value:e.pauseOnMenu,onChange:i=>o({pauseOnMenu:i})}),d(qe,{label:"賣出或丟棄好東西前先詢問",value:e.confirmValuable,onChange:i=>o({confirmValuable:i})}),d(xt,{label:"傷害數字",value:e.damageNumbers,options:[["all","全部"],["crits","只顯示暴擊"],["off","關閉"]],onChange:i=>o({damageNumbers:i})}),d(He,{label:"傷害數字大小",value:e.damageNumberScale,min:.75,max:1.6,step:.05,onChange:i=>o({damageNumberScale:i})}),d(xt,{label:"生物血條",hint:"何時在生物頭上顯示名稱與生命。",value:e.enemyBars,options:[["always","一律"],["combat","戰鬥中"],["off","僅菁英"]],onChange:i=>o({enemyBars:i})}),d(xt,{label:"標示地上戰利品",hint:"按住 Alt(或右搖桿)可標示全部。",value:e.lootLabels,options:[["all","全部"],["magic","魔法以上"],["rare","稀有以上"],["legendary","僅傳說以上"]],onChange:i=>o({lootLabels:i})}),d(He,{label:"瞄準輔助",hint:"沒有游標時使用技能,會多強地轉向你面對的生物。",value:e.aimAssist,min:0,max:1,step:.05,onChange:i=>o({aimAssist:i})}),d("h3",{children:"遊戲指南"}),xc.map(i=>d("p",{children:[d("strong",{children:i.title}),d("br",{}),d("small",{children:i.text})]}))]}),t==="access"&&d(ie,{children:[d("h3",{children:"視覺"}),d(He,{label:"介面大小",value:e.uiScale,min:.8,max:1.5,step:.05,onChange:i=>o({uiScale:i})}),d(He,{label:"文字大小",hint:"面板、提示與訊息中的文字。",value:e.textScale,min:.9,max:1.6,step:.05,onChange:i=>o({textScale:i})}),d(xt,{label:"字體",hint:"Atkinson Hyperlegible 的設計讓字母一眼就能分辨。",value:e.font,options:[["hand","手寫風"],["legible","Atkinson Hyperlegible"]],onChange:i=>o({font:i})}),d(qe,{label:"高對比介面",hint:"純白面板與黑色文字。",value:e.highContrast,onChange:i=>o({highContrast:i})}),d(xt,{label:"色覺",hint:"改變稀有度與警告的顏色。稀有度也一定會用文字標出。",value:e.colorVision,options:[["none","一般"],["protanopia","紅色盲"],["deuteranopia","綠色盲"],["tritanopia","藍色盲"]],onChange:i=>o({colorVision:i})}),d("div",{class:"rarity-key",children:Object.entries(Ts[e.colorVision]).map(([i,r])=>d("span",{style:{color:r},children:dp[i]??i}))}),d(xt,{label:"地面警告的顏色",value:e.dangerColor,options:[["mustard","芥黃"],["magenta","洋紅"],["white","白色"]],onChange:i=>o({dangerColor:i})}),d(He,{label:"介面不透明度",value:e.hudOpacity,min:.5,max:1,step:.05,onChange:i=>o({hudOpacity:i})}),d("h3",{children:"動態與閃爍"}),d(xt,{label:"減少動態",hint:"除非你選擇,否則跟隨你的裝置。",value:e.reducedMotion,options:[["system","跟隨裝置"],["on","開啟"],["off","關閉"]],onChange:i=>o({reducedMotion:i})}),d(He,{label:"畫面震動",value:e.screenShake,min:0,max:1,step:.05,onChange:i=>o({screenShake:i})}),d(qe,{label:"命中時短暫定格",hint:"幾百分之一秒的頓挫。",value:e.hitStop,onChange:i=>o({hitStop:i})}),d(qe,{label:"生物被擊中時閃爍",value:e.flashes,onChange:i=>o({flashes:i})}),d(qe,{label:"穩定的鉛筆線",hint:"斜線通常每秒重畫六次,像手繪動畫。開啟後會保持不動。",value:e.steadyLines,onChange:i=>o({steadyLines:i})}),d(qe,{label:"平滑角色動作",hint:"角色通常每秒畫十二格,像手繪動畫。開啟後每一幀都會畫。",value:e.smoothFigures,onChange:i=>o({smoothFigures:i})}),d("h3",{children:"聽覺"}),d(qe,{label:"聲音字幕",hint:"重要的聲音會寫在訊息紀錄中,並標明來源方向。",value:e.captions,onChange:i=>o({captions:i})}),d(qe,{label:"畫面外攻擊的箭頭指示",value:e.threatIndicators,onChange:i=>o({threatIndicators:i})}),d(qe,{label:"單聲道",value:e.monoAudio,onChange:i=>o({monoAudio:i})}),d("h3",{children:"時間"}),d(He,{label:"遊戲速度",hint:"讓一切變慢,包括戰鬥。",value:e.gameSpeed,min:.5,max:1,step:.05,onChange:i=>o({gameSpeed:i})}),d(He,{label:"更長的預警",hint:"生物出招前蓄力的時間。",value:e.telegraphScale,min:1,max:1.8,step:.05,onChange:i=>o({telegraphScale:i}),fmt:i=>`×${i.toFixed(2)}`}),d(He,{label:"訊息停留時間",value:e.toastSeconds,min:1,max:3,step:.25,onChange:i=>o({toastSeconds:i}),fmt:i=>`×${i.toFixed(2)}`})]}),t==="audio"&&d(ie,{children:[d(He,{label:"全部",value:e.volMaster,min:0,max:1,step:.05,onChange:i=>o({volMaster:i})}),d(He,{label:"音樂",value:e.volMusic,min:0,max:1,step:.05,onChange:i=>o({volMusic:i})}),d(He,{label:"音效",value:e.volSfx,min:0,max:1,step:.05,onChange:i=>o({volSfx:i})}),d(He,{label:"環境音",hint:"風聲、水聲、鳥鳴與蟋蟀。",value:e.volAmbience,min:0,max:1,step:.05,onChange:i=>o({volAmbience:i})}),d(He,{label:"介面",value:e.volUi,min:0,max:1,step:.05,onChange:i=>o({volUi:i})}),d(qe,{label:"遊戲在背景時靜音",value:e.muteUnfocused,onChange:i=>o({muteUnfocused:i})})]}),t==="controls"&&d(fp,{}),t==="graphics"&&d(ie,{children:[d(xt,{label:"繪製品質",hint:"自動會在你的機器能維持流暢畫面的前提下盡量畫細緻。",value:e.quality,options:[["auto","自動"],["high","高"],["low","輕量"]],onChange:i=>o({quality:i})}),d(xt,{label:"幀率上限",value:e.fpsCap,options:[[0,"無"],[60,"60"],[30,"30"]],onChange:i=>o({fpsCap:i})}),d(qe,{label:"顯示幀率",value:e.showFps,onChange:i=>o({showFps:i})})]}),t==="data"&&d(pp,{store:s.store,account:s.account})]})]})]})}function fp(){const s=zs.value,e=U(),[t,a]=be(null),o=(i,r)=>{a(`${i}:${r}`),e.input.captureNext((l,c)=>{if(a(null),l==="Escape")return;const h={...s.keys},p={...s.pad};if(r==="pad"){if(c!=="pad"){V("請按下手把上的按鈕。");return}for(const f of sn)p[f]===l&&f!==i&&ts[f].group!=="介面"&&(p[f]=null);p[i]=l}else{if(c!=="key"){V("請按下鍵盤按鍵或滑鼠按鈕。");return}if(l.startsWith("Mouse")&&!("mouse"in ts[i])){V("這個動作需要鍵盤按鍵。");return}for(const u of sn){const m=h[u];u!==i&&(m[0]===l||m[1]===l)&&(h[u]=[m[0]===l?null:m[0],m[1]===l?null:m[1]],ae("已移動",`${ka(l)} 不再負責「${ts[u].label}」。`))}const f=h[i];h[i]=r===0?[l,f[1]]:[f[0],l]}ys({keys:h,pad:p})})};return d(ie,{children:[d("p",{class:"dim",children:"先選一個格子,再按下要綁定的按鍵、滑鼠按鈕或手把按鈕。按 Esc 保持原樣。"}),["移動","戰鬥","視角","介面"].map(i=>d("div",{class:"bindings",children:[d("h3",{children:i}),sn.filter(r=>ts[r].group===i).map(r=>d("div",{class:"binding",children:[d("span",{children:ts[r].label}),[0,1].map(l=>d("button",{type:"button",class:`key ${t===`${r}:${l}`?"wait":""}`,onClick:()=>o(r,l),"aria-label":`${ts[r].label},${l?"第二":"第一"}按鍵:${ka(s.keys[r][l])||"無"}`,children:t===`${r}:${l}`?"請按…":ka(s.keys[r][l])||"—"})),d("button",{type:"button",class:`key pad ${t===`${r}:pad`?"wait":""}`,onClick:()=>o(r,"pad"),"aria-label":`${ts[r].label},手把:${Co(s.pad[r])||"無"}`,children:t===`${r}:pad`?"請按…":Co(s.pad[r])||"—"})]}))]})),d("div",{class:"row",children:d("button",{type:"button",class:"btn",onClick:()=>ys({keys:hi,pad:ui}),children:"還原所有操作"})}),d("h3",{children:"視角"}),d(He,{label:"旋轉速度",value:s.camSensitivity,min:.3,max:2.5,step:.05,onChange:i=>ys({camSensitivity:i}),fmt:i=>`×${i.toFixed(2)}`}),d(qe,{label:"反向旋轉",value:s.invertCamX,onChange:i=>ys({invertCamX:i})}),d(qe,{label:"反向傾斜",value:s.invertCamY,onChange:i=>ys({invertCamY:i})}),d(qe,{label:"手把震動",value:s.vibration,onChange:i=>ys({vibration:i})})]})}function pp({store:s,account:e}){if(!s||!e)return d("p",{class:"dim",children:"存檔可以在標題畫面管理。"});const[t,a]=be(null),[o,n]=be(null),[i,r]=be(!1);De(()=>{ml().then(a),Ea().then(n)},[]);const l=()=>new Date().toISOString().slice(0,10),c=async()=>{await op(`save-${l()}.json`,s.exportAll(e))==="failed"&&V("這裡無法下載檔案。請改用雲端存檔。")},h=async()=>{r(!0);const u=await ip(s.exportAll(e),e.heroes.length);r(!1),u==="ok"?(ae("已上傳到雲端","其他裝置登入同一個帳號就能下載。",3.4),ml().then(a)):V(u==="toobig"?"存檔太大,無法上傳到雲端。":"上傳失敗,請稍後再試。")},p=()=>{is("要用雲端存檔取代這台裝置的存檔嗎?","這裡所有的英雄與倉庫都會被雲端的內容取代。","取代",async()=>{r(!0);const u=await rp();r(!1),u&&s.importAll(u)?(ae("雲端存檔已載入","重新載入中…"),setTimeout(()=>location.reload(),900)):V("雲端沒有可用的存檔。")},!0)},f=u=>{const m=u.currentTarget.files?.[0];m&&m.text().then(g=>{is("要取代你的存檔嗎?","這裡所有的英雄與倉庫都會被檔案中的內容取代。","取代",()=>{s.importAll(g)?(ae("存檔已載入","重新載入中…"),setTimeout(()=>location.reload(),900)):V("那個檔案不是遊戲存檔。")},!0)})};return d(ie,{children:[d("p",{children:"你的英雄與倉庫保存在這個瀏覽器裡。要換裝置玩,可以用下面的雲端存檔,或另存成檔案。"}),t&&d(ie,{children:[d("p",{class:"dim",children:["雲端存檔:",t.at?`${new Date(t.at).toLocaleString()} · ${t.heroes} 位英雄`:"還沒有"]}),d("div",{class:"pair",children:[d("button",{type:"button",class:"btn",disabled:i,onClick:h,children:"上傳到雲端"}),d("button",{type:"button",class:"btn",disabled:i||!t.at,onClick:p,children:"從雲端下載"})]}),d("p",{class:"dim",children:"兩台裝置請輪流玩:下載會取代這台的存檔,上傳會取代雲端的存檔。"})]}),o==="available"&&d("div",{class:"pair",children:d("button",{type:"button",class:"btn",onClick:()=>ni().then(()=>Ea().then(n)),children:"安裝成 App"})}),o==="installed"&&d("div",{class:"pair",children:d("button",{type:"button",class:"btn",onClick:()=>a0(),children:"開啟已安裝的 App"})}),d("div",{class:"pair",children:[d("button",{type:"button",class:"btn",onClick:c,children:"將存檔另存成檔案"}),d("label",{class:"btn file",children:["從檔案載入",d("input",{type:"file",accept:"application/json,.json",onChange:f})]})]}),s.failed&&d("p",{class:"bad",children:"這個瀏覽器拒絕儲存(可能是無痕視窗,或儲存空間已滿)。請把存檔另存成檔案。"})]})}const gl={warden:{tunic:0,hair:0},emberwright:{tunic:1,hair:1},strider:{tunic:2,hair:2},cyborg:{tunic:5,hair:2}};function mp({session:s}){A.heroes.value;const e=s.heroes(),t=$t(null);De(()=>{t.current?.focus({preventScroll:!0})},[]);const a=e[0],[o,n]=be(null),[i,r]=be(()=>{try{return!!localStorage.getItem("tt-install-tip")}catch{return!1}});return De(()=>{Ea().then(n)},[]),d("div",{id:"title",children:d("div",{class:"title-card",children:[d("h1",{children:"踢踢塔的異想世界"}),d("p",{class:"tag",children:"一個以鋼筆與色鉛筆繪成的開放世界"}),d("div",{class:"title-actions",children:[a?d("button",{ref:t,type:"button",class:"primary",onClick:()=>s.play(a.id),children:["繼續 · ",a.name,",",a.level," 級",je[a.classId].name]}):d("button",{ref:t,type:"button",class:"primary",onClick:()=>A.screen.value="create",children:"開始旅程"}),e.length>0&&d("button",{type:"button",onClick:()=>A.screen.value="heroes",children:"選擇英雄"}),e.length>0&&d("button",{type:"button",onClick:()=>A.screen.value="create",children:"新英雄"}),d("button",{type:"button",onClick:()=>ut("settings"),children:"設定"})]}),o==="available"&&!i&&d("p",{class:"keys",children:["想下次直接點圖示就玩?",d("button",{type:"button",onClick:()=>ni().then(()=>Ea().then(n)),children:"加到主畫面"}),d("button",{type:"button",onClick:()=>{try{localStorage.setItem("tt-install-tip","1")}catch{}r(!0)},children:"不用了"})]}),o==="available"&&i&&d("p",{class:"keys",children:d("button",{type:"button",onClick:()=>ni().then(()=>Ea().then(n)),children:"安裝成 App"})}),o==="installed"&&d("p",{class:"keys",children:d("button",{type:"button",onClick:()=>a0(),children:"開啟已安裝的 App"})}),d("p",{class:"keys",children:U().touch?"輕觸移動與戰鬥 · 搖桿行走 · 拖曳畫面旋轉視角":"點擊移動與戰鬥 · WASD 行走 · 空白鍵閃避 · 1–4 與右鍵使用技能"})]})})}function gp({session:s}){A.heroes.value;const e=s.heroes();return d("div",{id:"title",children:d("section",{class:"title-card heroes",role:"dialog","aria-label":"選擇英雄",children:[d("h2",{children:"你的英雄"}),d("ul",{class:"hero-list",children:e.map(t=>d("li",{class:"hero",children:[d("button",{type:"button",class:"hero-play",onClick:()=>s.play(t.id),children:[d("strong",{children:t.name}),d("span",{children:[t.level," 級",je[t.classId].name," · ",kt[t.difficulty]?.name??"普通"," · ",Math.floor(t.played/3600)," 小時 ",Math.floor(t.played/60)%60," 分"]})]}),d("button",{type:"button",class:"btn danger small","aria-label":`讓${t.name}離去`,onClick:()=>is(`要讓${t.name}離去嗎?`,`${t.name}(${t.level} 級)與其身上的一切將永遠消失。倉庫會保留。`,"讓他離去",()=>s.remove(t.id),!0),children:"離去"})]}))}),d("div",{class:"pair",children:[d("button",{type:"button",class:"btn",onClick:()=>A.screen.value="title",children:"返回"}),d("button",{type:"button",class:"btn primary",onClick:()=>A.screen.value="create",children:"新英雄"})]})]})})}function vp({session:s}){const[e,t]=be("warden"),[a,o]=be(gl.warden),[n,i]=be(""),[r,l]=be("normal"),c=je[e];De(()=>{s.preview(e,a)},[e,a.tunic,a.hair]),De(()=>()=>s.endPreview(),[]);const h=f=>{t(f),o(gl[f])},p=()=>{A.screen.value=s.heroes().length?"heroes":"title"};return d("div",{id:"title",class:"side",children:d("section",{class:"title-card create",role:"dialog","aria-label":"新英雄",children:[d("h2",{children:"新英雄"}),d("div",{class:"classes",role:"radiogroup","aria-label":"職業",children:Jl.map(f=>d("button",{type:"button",role:"radio","aria-checked":f.id===e,class:`class-card ${f.id===e?"on":""}`,onClick:()=>h(f.id),children:[d($i,{class:"class-art",deps:f.id,paint:u=>df(f.id,u)}),d("strong",{children:[f.name,f.startLevel?d("em",{class:"class-level",children:[f.startLevel," 級"]}):null]}),d("small",{children:f.tagline}),d("span",{class:"class-skills",children:f.start.map(u=>{const m=rs(u);return d(Gt,{svg:Wo(m.icon,m.element)})})})]}))}),d("p",{class:"about",children:c.about}),d("div",{class:"sheet",children:[d("div",{children:[d("span",{children:"主屬性"}),yo[c.primary].name]}),d("div",{children:[d("span",{children:"戰鬥資源"}),c.resource.name]}),d("div",{children:[d("span",{children:"使用武器"}),c.weapons.map(f=>yp[f]??f).join("、")]}),c.startLevel?d("div",{children:[d("span",{children:"起始等級"}),c.startLevel," 級,所有技能滿級"]}):d("div",{children:[d("span",{children:"起始技能"}),c.start.map(f=>rs(f).name).join("與")]})]}),d(vl,{label:e==="emberwright"?"長袍":e==="cyborg"?"裝甲":"外衣",list:Un,value:a.tunic,onPick:f=>o({...a,tunic:f})}),e!=="cyborg"&&d(vl,{label:"髮色",list:Kn,value:a.hair,onPick:f=>o({...a,hair:f})}),d("label",{class:"name-field",children:[d("span",{children:"名字"}),d("input",{type:"text",maxLength:20,value:n,placeholder:c.heroName??c.name,onInput:f=>i(f.currentTarget.value)})]}),d(xt,{label:"難度",hint:kt[r].desc+" 之後可以在城鎮中更改。",value:r,options:Object.entries(kt).filter(([f])=>f!=="nightmare").map(([f,u])=>[f,u.name]),onChange:l}),d("div",{class:"pair",children:[d("button",{type:"button",class:"btn",onClick:p,children:"返回"}),d("button",{type:"button",class:"btn primary",onClick:()=>s.create(e,n,r,a),children:"開始"})]})]})})}function vl({label:s,list:e,value:t,onPick:a}){return d("div",{class:"swatches",role:"radiogroup","aria-label":s,children:[d("span",{children:s}),e.map((o,n)=>d("button",{type:"button",role:"radio","aria-checked":n===t,"aria-label":o.name,title:o.name,class:`swatch ${n===t?"on":""}`,style:{background:`rgb(${o.rgb.join(",")})`},onClick:()=>a(n)}))]})}const yp={sword:"長劍",axe:"戰斧",mace:"重錘",greatsword:"巨劍",greataxe:"巨斧",staff:"法杖",wand:"短杖",bow:"長弓",cannon:"臂炮",dagger:"匕首"};function bp({session:s}){const e=$t(null);return De(()=>{e.current?.focus()},[]),d("section",{class:"overlay plate menu",role:"dialog","aria-label":"選單",children:[d("h2",{children:"已暫停"}),d("button",{ref:e,type:"button",class:"btn primary",onClick:()=>aa(),children:"回到遊戲"}),d("button",{type:"button",class:"btn",onClick:()=>ut("skills"),children:"技能樹"}),d("button",{type:"button",class:"btn",onClick:()=>ut("settings"),children:"設定"}),d("button",{type:"button",class:"btn",onClick:()=>ut("help"),children:"遊玩說明"}),d("button",{type:"button",class:"btn",onClick:()=>{aa(),U().bus.emit("guide:restart")},children:"再給我看一次入門步驟"}),d("button",{type:"button",class:"btn",onClick:()=>s.quitToTitle(),children:"存檔並回到標題"})]})}function xp(){const s=U(),e=yt,t=s.touch?[["搖桿","用左手拇指行走。推到一半就是漫步。"],["輕觸","輕觸畫面,走到該處、攻擊生物或和鎮民交談。"],["大按鈕","對最近的生物使用第一個技能、交談或開門。按住可持續戰鬥。"],["圓形按鈕","你的其他技能、補藥與閃避。"],["拖曳 / 雙指","旋轉、傾斜視角與縮放。"]]:[["左鍵",`行走;點擊生物就用第一個技能(${e("slot1")})攻擊。`],[`${e("slot2")}, ${e("slot3")}–${e("slot6")}`,"你的其他技能。會瞄準你的目標或游標位置。"],[e("evade"),"閃避:快速翻滾,期間無法被觸及。每位英雄都有。"],[e("potion"),"喝補藥。路標石可以補充。"],[e("interact"),"攻擊最近的生物、交談或開門。"],["W A S D","手動行走。"],[`${e("standStill")} + 點擊`,"原地朝指向處攻擊。"],["右鍵拖曳、Q / E、滾輪","旋轉、傾斜與縮放視角。"],[`${e("inventory")} · ${e("character")} · ${e("skills")}`,"背包、角色頁、技能樹。"],[`${e("map")} · ${e("journal")} · Esc`,"地圖與路標石、日誌、選單。"],[e("showLabels"),"按住可標示地上每件物品,並在提示中看到每一行的可能範圍。"]];return d("section",{class:"overlay plate help",role:"dialog","aria-label":"遊玩說明",children:[d("header",{children:[d("h2",{children:"遊玩說明"}),d("div",{class:"head-actions",children:d("button",{type:"button",class:"x","aria-label":"關閉",onClick:()=>qs("help"),children:"×"})})]}),d("div",{class:"body",children:[d("div",{class:"keys-list",children:t.map(([a,o])=>d(ie,{children:[d("kbd",{children:a}),d("span",{children:o})]}))}),d("p",{class:"dim",children:"每升一級會得到一個技能點,用於技能樹。基礎技能累積資源,核心技能消耗資源。每個技能可以強化,再二選一升級。"}),d("p",{class:"dim",children:"裝備有五種稀有度:普通、魔法、稀有、傳說(帶有專屬威能)與傳奇。可在提示中比較;鐵匠會拆解你不要的,並為你留下的附魔。"}),d("p",{class:"dim",children:"地上出現芥黃色斜線代表那裡即將受到攻擊:走出去,或翻滾穿過。離爐邊村越遠,荒野越強;墓穴與洞穴裡有一隻墨縛生物與一份寶藏。"})]})]})}const wp=Ic(()=>{const s=$t(null),e=$t(null);return De(()=>{const t=U(),a=new qf(t,s.current,e.current);return t.bus.on("frame",o=>{A.screen.value==="game"&&a.update(o)})},[]),d(ie,{children:[d("div",{id:"plates",ref:s,"aria-hidden":"true"}),d("div",{id:"floaters",ref:e,"aria-hidden":"true"})]})},()=>!0),kp=Ic(()=>{const s=$t(null);return De(()=>Rf(U(),s.current),[]),d("div",{id:"stick",ref:s,"aria-hidden":"true",children:d("div",{class:"base",children:d("div",{class:"nub"})})})},()=>!0);function _p({session:s,store:e,account:t}){const a=A.screen.value,o=A.open.value,n=r=>o.includes(r),i=a==="game";return d(ie,{children:[d("div",{id:"ui",children:[d(wp,{}),d(kp,{}),i&&d(Ef,{})]}),d("div",{id:"panels",children:[i&&n("character")&&d(Nf,{}),i&&n("journal")&&d(Xf,{}),i&&n("vendor")&&d(Ff,{}),i&&n("stash")&&d(Kf,{}),i&&n("bounty")&&d(Yf,{}),i&&n("inventory")&&d(Df,{}),i&&n("map")&&d(Gf,{}),i&&n("view")&&d(Wf,{}),i&&n("skills")&&d(tp,{}),i&&n("menu")&&d(bp,{session:s}),i&&n("help")&&d(xp,{}),n("settings")&&d(up,{store:e,account:t})]}),a==="title"&&!n("settings")&&d(mp,{session:s}),a==="heroes"&&d(gp,{session:s}),a==="create"&&d(vp,{session:s}),d(hf,{}),d(ff,{})]})}const Mp='button:not(:disabled), input, select, [tabindex="0"]',zp=.18;function Pp(s){let e=0,t="";s.bus.on("frame",a=>{if(!(A.screen.value!=="game"||A.open.value.length>0||!!A.confirm.value)||s.input.lastDevice!=="pad")return;const n=s.input.padPressed,i=s.input.padHeld,r=s.input.padLeft;let l="";i.has("Up")||r.y>.6?l="up":i.has("Down")||r.y<-.6?l="down":i.has("Left")||r.x<-.6?l="left":(i.has("Right")||r.x>.6)&&(l="right"),l&&(l!==t||(e+=a)>zp)&&(e=0,Cp(l)),l||(e=0),t=l;const c=document.activeElement;if(n.has("A")&&c&&c!==document.body&&c.click(),n.has("B")&&(A.confirm.value?A.confirm.value=null:A.open.value.length&&aa()),n.has("RB")||n.has("LB")){const h=[...document.querySelectorAll('[role="tab"]')],p=h.findIndex(u=>u.getAttribute("aria-selected")==="true"),f=h[(p+(n.has("RB")?1:-1)+h.length)%h.length];f?.click(),f?.focus()}})}function Cp(s){const t=[...(document.querySelector(".scrim")??document.querySelector(".overlay")??document.querySelector("#panels .panel, #title")??document.body).querySelectorAll(Mp)].filter(c=>c.offsetParent!==null);if(!t.length)return;const a=document.activeElement;if(!a||!t.includes(a)){t[0].focus();return}const o=a.getBoundingClientRect(),n=o.left+o.width/2,i=o.top+o.height/2;let r=null,l=1e9;for(const c of t){if(c===a)continue;const h=c.getBoundingClientRect(),p=h.left+h.width/2,f=h.top+h.height/2,u=p-n,m=f-i,g=s==="up"?-m:s==="down"?m:s==="left"?-u:u,v=Math.abs(s==="up"||s==="down"?u:m);if(g<=2)continue;const x=g+v*2.2;x<l&&(l=x,r=c)}r?.focus(),r?.scrollIntoView({block:"nearest"})}const Pn=document.getElementById("view");function Sp(s){console.error(s);const e=document.getElementById("fatal");e.hidden=!1,e.querySelector("p").textContent=String(s?.message||s)}try{let s=function(){r.resize();const u=document.getElementById("map-ring"),m=Pn.getBoundingClientRect();if(!u){r.renderer.minimap.rect=[0,0,0,0];return}const g=u.getBoundingClientRect(),v=A.screen.value==="game";r.renderer.minimap.rect=[g.left-m.left+g.width/2,g.top-m.top+g.height/2,v?g.width/2-3:0,.62*Math.max(1,150/Math.max(g.width,1))]};const e=ad(),t=new tu,a=t.loadAccount(),o=new URLSearchParams(location.search).has("new");o&&history.replaceState(null,"",location.pathname+location.hash);const n=a.heroes[0],i=n&&t.loadCharacter(n)||Ks("warden","旅人",a.seed),r=new Vh(Pn,{seed:a.seed,touch:m0.touch,settings:e,char:i,persist:u=>t.saveCharacter(u,a),stash:a.stash,persistAccount:()=>t.saveAccount(a)});window.__game=r,mu(e,r),ku(r);const l=()=>{Object.assign(r.camera.goal,{pitch:.3,distance:32}),Object.assign(r.camera,{pitch:.3,distance:32}),r.look.fadeGoal=1};let c=!1,h=0;const p=u=>{c=!1,r.camera.shift=0,r.camera.portrait=!1,r.loadCharacter(u),aa(),document.body.classList.remove("titled"),A.screen.value="game",r.begin();const[m,g]=u.view??[js.behind[0],js.behind[1]*(r.touch?.9:1)];Object.assign(r.camera.goal,{pitch:m,distance:g}),r.player.yaw=Math.PI-r.camera.goal.yaw,setTimeout(s,30),t.failed&&ae("這個瀏覽器無法保存你的旅程","可能是無痕視窗,或儲存空間已滿。可在「設定 › 存檔」把存檔另存成檔案。",6)};p0(Ws(_p,{session:{heroes:()=>t.summaries(a),play(u){const m=t.loadCharacter(u);m&&p(m)},create(u,m,g,v){const x=Ks(u,m,Date.now()^a.seed);x.difficulty=g,x.look=v,t.saveCharacter(x,a),A.heroes.value++,p(x)},remove(u){t.deleteCharacter(u,a),A.heroes.value++},preview(u,m){const g=Ks(u,je[u].name,a.seed);g.look=m,g.pos={x:0,z:4.2},r.loadCharacter(g);const v=5.2;Object.assign(r.camera.goal,{pitch:.16,distance:v,yaw:0}),c||Object.assign(r.camera,{yaw:0,pitch:.3,distance:9}),r.camera.portrait=!0;const x=innerWidth,b=innerHeight,y=Math.min(64,Math.max(16,x*.04))+Math.min(540,x-32),k=x>=760?((y+x)/2-x/2)/(x/2):0;r.camera.shift=k*v*Math.tan(17*Math.PI/180)*(x/b),c=!0,h=1.4},endPreview(){if(!c||r.started)return;c=!1,r.camera.shift=0,r.camera.portrait=!1;const u=a.heroes[0],m=u&&t.loadCharacter(u);r.loadCharacter(m||Ks("warden","旅人",a.seed)),l()},quitToTitle(){r.save(),aa(),r.started=!1,r.paused=!0,document.body.classList.add("titled"),A.screen.value="title",A.heroes.value++,l()}},store:t,account:a}),document.getElementById("app")),(o||!a.heroes.length)&&(A.screen.value=o?"create":"title"),l(),r.bus.on("frame",u=>{r.started||!r.paused||(c?(r.player.yaw=-r.camera.yaw+.5*Math.sin(r.time*.5),h=Math.max(0,h-u),r.player.face=h>0?Te.joy:Te.content):r.reducedMotion||(r.camera.goal.yaw+=u*.06))}),r.bus.on("begin",()=>document.body.classList.remove("titled")),Lf(r,()=>{r.resize(),A.rev.value++}),Pp(r),addEventListener("resize",s),new ResizeObserver(s).observe(Pn),r.bus.on("frame",()=>{A.frame.value%30===0&&s()}),r0(()=>import("./audio-C38nEeI6.js"),[],import.meta.url).then(u=>{u.createAudio(r),gu(r)}).catch(u=>console.warn("Audio unavailable:",u)),r.start()}catch(s){Sp(s)}
//# sourceMappingURL=index-ilcUiz6S.js.map
