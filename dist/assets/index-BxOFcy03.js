(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function BE(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var ep={exports:{}},Ol={};var xy;function FE(){if(xy)return Ol;xy=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return Ol.Fragment=t,Ol.jsx=i,Ol.jsxs=i,Ol}var Sy;function HE(){return Sy||(Sy=1,ep.exports=FE()),ep.exports}var E=HE(),np={exports:{}},fe={};var My;function GE(){if(My)return fe;My=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),S=Symbol.iterator;function b(G){return G===null||typeof G!="object"?null:(G=S&&G[S]||G["@@iterator"],typeof G=="function"?G:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function U(G,dt,et){this.props=G,this.context=dt,this.refs=x,this.updater=et||T}U.prototype.isReactComponent={},U.prototype.setState=function(G,dt){if(typeof G!="object"&&typeof G!="function"&&G!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,G,dt,"setState")},U.prototype.forceUpdate=function(G){this.updater.enqueueForceUpdate(this,G,"forceUpdate")};function L(){}L.prototype=U.prototype;function R(G,dt,et){this.props=G,this.context=dt,this.refs=x,this.updater=et||T}var B=R.prototype=new L;B.constructor=R,M(B,U.prototype),B.isPureReactComponent=!0;var P=Array.isArray;function z(){}var H={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function C(G,dt,et){var st=et.ref;return{$$typeof:o,type:G,key:dt,ref:st!==void 0?st:null,props:et}}function k(G,dt){return C(G.type,dt,G.props)}function Q(G){return typeof G=="object"&&G!==null&&G.$$typeof===o}function lt(G){var dt={"=":"=0",":":"=2"};return"$"+G.replace(/[=:]/g,function(et){return dt[et]})}var gt=/\/+/g;function ft(G,dt){return typeof G=="object"&&G!==null&&G.key!=null?lt(""+G.key):dt.toString(36)}function q(G){switch(G.status){case"fulfilled":return G.value;case"rejected":throw G.reason;default:switch(typeof G.status=="string"?G.then(z,z):(G.status="pending",G.then(function(dt){G.status==="pending"&&(G.status="fulfilled",G.value=dt)},function(dt){G.status==="pending"&&(G.status="rejected",G.reason=dt)})),G.status){case"fulfilled":return G.value;case"rejected":throw G.reason}}throw G}function ot(G,dt,et,st,wt){var At=typeof G;(At==="undefined"||At==="boolean")&&(G=null);var Ct=!1;if(G===null)Ct=!0;else switch(At){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(G.$$typeof){case o:case t:Ct=!0;break;case _:return Ct=G._init,ot(Ct(G._payload),dt,et,st,wt)}}if(Ct)return wt=wt(G),Ct=st===""?"."+ft(G,0):st,P(wt)?(et="",Ct!=null&&(et=Ct.replace(gt,"$&/")+"/"),ot(wt,dt,et,"",function(F){return F})):wt!=null&&(Q(wt)&&(wt=k(wt,et+(wt.key==null||G&&G.key===wt.key?"":(""+wt.key).replace(gt,"$&/")+"/")+Ct)),dt.push(wt)),1;Ct=0;var bt=st===""?".":st+":";if(P(G))for(var kt=0;kt<G.length;kt++)st=G[kt],At=bt+ft(st,kt),Ct+=ot(st,dt,et,At,wt);else if(kt=b(G),typeof kt=="function")for(G=kt.call(G),kt=0;!(st=G.next()).done;)st=st.value,At=bt+ft(st,kt++),Ct+=ot(st,dt,et,At,wt);else if(At==="object"){if(typeof G.then=="function")return ot(q(G),dt,et,st,wt);throw dt=String(G),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(G).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function J(G,dt,et){if(G==null)return G;var st=[],wt=0;return ot(G,st,"","",function(At){return dt.call(et,At,wt++)}),st}function St(G){if(G._status===-1){var dt=G._result,et=dt();et.then(function(st){(G._status===0||G._status===-1)&&(G._status=1,G._result=st,et.status===void 0&&(et.status="fulfilled",et.value=st))},function(st){(G._status===0||G._status===-1)&&(G._status=2,G._result=st,et.status===void 0&&(et.status="rejected",et.reason=st))}),G._status===-1&&(G._status=0,G._result=et)}if(G._status===1)return G._result.default;throw G._result}var Tt=typeof reportError=="function"?reportError:function(G){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof G=="object"&&G!==null&&typeof G.message=="string"?String(G.message):String(G),error:G});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",G);return}console.error(G)};function Bt(G){var dt=H.T,et={};et.types=dt!==null?dt.types:null,H.T=et;try{var st=G(),wt=H.S;wt!==null&&wt(et,st),typeof st=="object"&&st!==null&&typeof st.then=="function"&&st.then(z,Tt)}catch(At){Tt(At)}finally{dt!==null&&et.types!==null&&(dt.types=et.types),H.T=dt}}function ie(G){var dt=H.T;if(dt!==null){var et=dt.types;et===null?dt.types=[G]:et.indexOf(G)===-1&&et.push(G)}else Bt(ie.bind(null,G))}var be={map:J,forEach:function(G,dt,et){J(G,function(){dt.apply(this,arguments)},et)},count:function(G){var dt=0;return J(G,function(){dt++}),dt},toArray:function(G){return J(G,function(dt){return dt})||[]},only:function(G){if(!Q(G))throw Error("React.Children.only expected to receive a single React element child.");return G}};return fe.Activity=m,fe.Children=be,fe.Component=U,fe.Fragment=i,fe.Profiler=l,fe.PureComponent=R,fe.StrictMode=s,fe.Suspense=g,fe.ViewTransition=v,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,fe.__COMPILER_RUNTIME={__proto__:null,c:function(G){return H.H.useMemoCache(G)}},fe.addTransitionType=ie,fe.cache=function(G){return function(){return G.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(G,dt,et){if(G==null)throw Error("The argument must be a React element, but you passed "+G+".");var st=M({},G.props),wt=G.key;if(dt!=null)for(At in dt.key!==void 0&&(wt=""+dt.key),dt)!N.call(dt,At)||At==="key"||At==="__self"||At==="__source"||At==="ref"&&dt.ref===void 0||(st[At]=dt[At]);var At=arguments.length-2;if(At===1)st.children=et;else if(1<At){for(var Ct=Array(At),bt=0;bt<At;bt++)Ct[bt]=arguments[bt+2];st.children=Ct}return C(G.type,wt,st)},fe.createContext=function(G){return G={$$typeof:h,_currentValue:G,_currentValue2:G,_threadCount:0,Provider:null,Consumer:null},G.Provider=G,G.Consumer={$$typeof:c,_context:G},G},fe.createElement=function(G,dt,et){var st,wt={},At=null;if(dt!=null)for(st in dt.key!==void 0&&(At=""+dt.key),dt)N.call(dt,st)&&st!=="key"&&st!=="__self"&&st!=="__source"&&(wt[st]=dt[st]);var Ct=arguments.length-2;if(Ct===1)wt.children=et;else if(1<Ct){for(var bt=Array(Ct),kt=0;kt<Ct;kt++)bt[kt]=arguments[kt+2];wt.children=bt}if(G&&G.defaultProps)for(st in Ct=G.defaultProps,Ct)wt[st]===void 0&&(wt[st]=Ct[st]);return C(G,At,wt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(G){return{$$typeof:d,render:G}},fe.isValidElement=Q,fe.lazy=function(G){return{$$typeof:_,_payload:{_status:-1,_result:G},_init:St}},fe.memo=function(G,dt){return{$$typeof:p,type:G,compare:dt===void 0?null:dt}},fe.startTransition=Bt,fe.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},fe.use=function(G){return H.H.use(G)},fe.useActionState=function(G,dt,et){return H.H.useActionState(G,dt,et)},fe.useCallback=function(G,dt){return H.H.useCallback(G,dt)},fe.useContext=function(G){return H.H.useContext(G)},fe.useDebugValue=function(){},fe.useDeferredValue=function(G,dt){return H.H.useDeferredValue(G,dt)},fe.useEffect=function(G,dt){return H.H.useEffect(G,dt)},fe.useEffectEvent=function(G){return H.H.useEffectEvent(G)},fe.useId=function(){return H.H.useId()},fe.useImperativeHandle=function(G,dt,et){return H.H.useImperativeHandle(G,dt,et)},fe.useInsertionEffect=function(G,dt){return H.H.useInsertionEffect(G,dt)},fe.useLayoutEffect=function(G,dt){return H.H.useLayoutEffect(G,dt)},fe.useMemo=function(G,dt){return H.H.useMemo(G,dt)},fe.useOptimistic=function(G,dt){return H.H.useOptimistic(G,dt)},fe.useReducer=function(G,dt,et){return H.H.useReducer(G,dt,et)},fe.useRef=function(G){return H.H.useRef(G)},fe.useState=function(G){return H.H.useState(G)},fe.useSyncExternalStore=function(G,dt,et){return H.H.useSyncExternalStore(G,dt,et)},fe.useTransition=function(){return H.H.useTransition()},fe.version="19.3.1",fe}var Ey;function Gm(){return Ey||(Ey=1,np.exports=GE()),np.exports}var re=Gm();const VE=BE(re);var ip={exports:{}},zl={},ap={exports:{}},sp={};var by;function kE(){return by||(by=1,(function(o){function t(q,ot){var J=q.length;q.push(ot);t:for(;0<J;){var St=J-1>>>1,Tt=q[St];if(0<l(Tt,ot))q[St]=ot,q[J]=Tt,J=St;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var ot=q[0],J=q.pop();if(J!==ot){q[0]=J;t:for(var St=0,Tt=q.length,Bt=Tt>>>1;St<Bt;){var ie=2*(St+1)-1,be=q[ie],G=ie+1,dt=q[G];if(0>l(be,J))G<Tt&&0>l(dt,be)?(q[St]=dt,q[G]=J,St=G):(q[St]=be,q[ie]=J,St=ie);else if(G<Tt&&0>l(dt,J))q[St]=dt,q[G]=J,St=G;else break t}}return ot}function l(q,ot){var J=q.sortIndex-ot.sortIndex;return J!==0?J:q.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var g=[],p=[],_=1,m=null,v=3,S=!1,b=!1,T=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function R(q){for(var ot=i(p);ot!==null;){if(ot.callback===null)s(p);else if(ot.startTime<=q)s(p),ot.sortIndex=ot.expirationTime,t(g,ot);else break;ot=i(p)}}function B(q){if(T=!1,R(q),!b)if(i(g)!==null)b=!0,P||(P=!0,Q());else{var ot=i(p);ot!==null&&ft(B,ot.startTime-q)}}var P=!1,z=-1,H=5,N=-1;function C(){return M?!0:!(o.unstable_now()-N<H)}function k(){if(M=!1,P){var q=o.unstable_now();N=q;var ot=!0;try{t:{b=!1,T&&(T=!1,U(z),z=-1),S=!0;var J=v;try{e:{for(R(q),m=i(g);m!==null&&!(m.expirationTime>q&&C());){var St=m.callback;if(typeof St=="function"){m.callback=null,v=m.priorityLevel;var Tt=St(m.expirationTime<=q);if(q=o.unstable_now(),typeof Tt=="function"){m.callback=Tt,R(q),ot=!0;break e}m===i(g)&&s(g),R(q)}else s(g);m=i(g)}if(m!==null)ot=!0;else{var Bt=i(p);Bt!==null&&ft(B,Bt.startTime-q),ot=!1}}break t}finally{m=null,v=J,S=!1}ot=void 0}}finally{ot?Q():P=!1}}}var Q;if(typeof L=="function")Q=function(){L(k)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,gt=lt.port2;lt.port1.onmessage=k,Q=function(){gt.postMessage(null)}}else Q=function(){x(k,0)};function ft(q,ot){z=x(function(){q(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(q){switch(v){case 1:case 2:case 3:var ot=3;break;default:ot=v}var J=v;v=ot;try{return q()}finally{v=J}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,ot){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var J=v;v=q;try{return ot()}finally{v=J}},o.unstable_scheduleCallback=function(q,ot,J){var St=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?St+J:St):J=St,q){case 1:var Tt=-1;break;case 2:Tt=250;break;case 5:Tt=1073741823;break;case 4:Tt=1e4;break;default:Tt=5e3}return Tt=J+Tt,q={id:_++,callback:ot,priorityLevel:q,startTime:J,expirationTime:Tt,sortIndex:-1},J>St?(q.sortIndex=J,t(p,q),i(g)===null&&q===i(p)&&(T?(U(z),z=-1):T=!0,ft(B,J-St))):(q.sortIndex=Tt,t(g,q),b||S||(b=!0,P||(P=!0,Q()))),q},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(q){var ot=v;return function(){var J=v;v=ot;try{return q.apply(this,arguments)}finally{v=J}}}})(sp)),sp}var Ty;function jE(){return Ty||(Ty=1,ap.exports=kE()),ap.exports}var rp={exports:{}},Hn={};var Ay;function XE(){if(Ay)return Hn;Ay=1;var o=Gm();function t(_){var m="https://react.dev/errors/"+_;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)m+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,m,v){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:_,containerInfo:m,implementation:v}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(_,m){if(_==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Hn.browser=function(_){return{$$typeof:c,_reason:_}},Hn.createPortal=function(_,m){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return d(_,m,null,v)},Hn.flushSync=function(_){var m=g.T,v=s.p;try{if(g.T=null,s.p=2,_)return _()}finally{g.T=m,s.p=v,s.d.f()}},Hn.preconnect=function(_,m){typeof _=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(_,m))},Hn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Hn.preinit=function(_,m){if(typeof _=="string"&&m&&typeof m.as=="string"){var v=m.as,S=p(v,m.crossOrigin),b=typeof m.integrity=="string"?m.integrity:void 0,T=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;v==="style"?s.d.S(_,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:S,integrity:b,fetchPriority:T}):v==="script"&&s.d.X(_,{crossOrigin:S,integrity:b,fetchPriority:T,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Hn.preinitModule=function(_,m){if(typeof _=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var v=p(m.as,m.crossOrigin);s.d.M(_,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(_)},Hn.preload=function(_,m){if(typeof _=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var v=m.as,S=p(v,m.crossOrigin);s.d.L(_,v,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Hn.preloadModule=function(_,m){if(typeof _=="string")if(m){var v=p(m.as,m.crossOrigin);s.d.m(_,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(_)},Hn.requestFormReset=function(_){s.d.r(_)},Hn.unstable_batchedUpdates=function(_,m){return _(m)},Hn.useFormState=function(_,m,v){return g.H.useFormState(_,m,v)},Hn.useFormStatus=function(){return g.H.useHostTransitionStatus()},Hn.version="19.3.1",Hn}var wy;function qE(){if(wy)return rp.exports;wy=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),rp.exports=XE(),rp.exports}var Ry;function YE(){if(Ry)return zl;Ry=1;var o=jE(),t=Gm(),i=qE();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function g(e){if(c(e)!==e)throw Error(s(188))}function p(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return g(u),e;if(f===r)return g(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var y=!1,A=u.child;A;){if(A===a){y=!0,a=u,r=f;break}if(A===r){y=!0,r=u,a=f;break}A=A.sibling}if(!y){for(A=f.child;A;){if(A===a){y=!0,a=f,r=u;break}if(A===r){y=!0,r=f,a=u;break}A=A.sibling}if(!y)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function m(e,n,a,r,u,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,u,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&m(e.child,n,a,r,u,f))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function S(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function b(e){var n=[null,null],a=v(e);return a===null||T(n,e,a.child,{foundSelf:!1}),n}function T(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&T(e,n,a.child,r))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,U=null;function L(e,n,a){return e===a?!0:e===n?(x=e,!0):!1}function R(e,n,a){return e===a?(U=e,!1):e===n?(U!==null&&(x=e),!0):!1}function B(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function P(e,n,a){for(var r=0,u=e;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)e=a(e),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var z=Object.assign,H=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),Tt=Symbol.for("react.lazy"),Bt=Symbol.for("react.activity"),ie=Symbol.for("react.legacy_hidden"),be=Symbol.for("react.memo_cache_sentinel"),G=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),et=Symbol.iterator;function st(e){return e===null||typeof e!="object"?null:(e=et&&e[et]||e["@@iterator"],typeof e=="function"?e:null)}var wt=Symbol.for("react.client.reference");function At(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===wt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case k:return"Fragment";case lt:return"Profiler";case Q:return"StrictMode";case ot:return"Suspense";case J:return"SuspenseList";case Bt:return"Activity";case G:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case C:return"Portal";case ft:return e.displayName||"Context";case gt:return(e._context.displayName||"Context")+".Consumer";case q:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case St:return n=e.displayName||null,n!==null?n:At(e.type)||"Memo";case Tt:n=e._payload,e=e._init;try{return At(e(n))}catch{}}return null}var Ct=Array.isArray,bt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,kt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F={pending:!1,data:null,method:null,action:null},ze=[],Jt=-1;function Zt(e){return{current:e}}function Ut(e){0>Jt||(e.current=ze[Jt],ze[Jt]=null,Jt--)}function ae(e,n){Jt++,ze[Jt]=e.current,e.current=n}var Gt=Zt(null),ue=Zt(null),ye=Zt(null),We=Zt(null);function O(e,n){switch(ae(ye,n),ae(ue,e),ae(Gt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Cv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Cv(n),e=Dv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ut(Gt),ae(Gt,e)}function w(){Ut(Gt),Ut(ue),Ut(ye)}function it(e){var n=e.memoizedState;n!==null&&(lo._currentValue=n.memoizedState,ae(We,e)),n=Gt.current;var a=Dv(n,e.type);n!==a&&(ae(ue,e),ae(Gt,a))}function ht(e){ue.current===e&&(Ut(Gt),Ut(ue)),We.current===e&&(Ut(We),lo._currentValue=F)}var xt,pt;function Xt(e){if(xt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);xt=n&&n[1]||"",pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+xt+e+pt}var Y=!1;function Mt(e,n){if(!e||Y)return"";Y=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(Pt){var W=Pt}Reflect.construct(e,[],_t)}else{try{_t.call()}catch(Pt){W=Pt}_t=!1;try{var at=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new e}finally{_t&&(at!==void 0?Object.defineProperty(e.prototype,"props",at):delete e.prototype.props)}}}else{try{throw Error()}catch(Pt){W=Pt}(_t=e())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(Pt){if(Pt&&W&&typeof Pt.stack=="string")return[Pt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),y=f[0],A=f[1];if(y&&A){var I=y.split(`
`),K=A.split(`
`);for(u=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;u<K.length&&!K[u].includes("DetermineComponentFrameRoot");)u++;if(r===I.length||u===K.length)for(r=I.length-1,u=K.length-1;1<=r&&0<=u&&I[r]!==K[u];)u--;for(;1<=r&&0<=u;r--,u--)if(I[r]!==K[u]){if(r!==1||u!==1)do if(r--,u--,0>u||I[r]!==K[u]){var rt=`
`+I[r].replace(" at new "," at ");return e.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",e.displayName)),rt}while(1<=r&&0<=u);break}}}finally{Y=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Xt(a):""}function yt(e,n){switch(e.tag){case 26:case 27:case 5:return Xt(e.type);case 16:return Xt("Lazy");case 13:return e.child!==n&&n!==null?Xt("Suspense Fallback"):Xt("Suspense");case 19:return Xt("SuspenseList");case 0:case 15:return Mt(e.type,!1);case 11:return Mt(e.type.render,!1);case 1:return Mt(e.type,!0);case 31:return Xt("Activity");case 30:return Xt("ViewTransition");default:return""}}function Et(e){try{var n="",a=null;do n+=yt(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Lt=Object.prototype.hasOwnProperty,oe=o.unstable_scheduleCallback,$t=o.unstable_cancelCallback,Ft=o.unstable_shouldYield,pe=o.unstable_requestPaint,X=o.unstable_now,Nt=o.unstable_getCurrentPriorityLevel,zt=o.unstable_ImmediatePriority,qt=o.unstable_UserBlockingPriority,Rt=o.unstable_NormalPriority,vt=o.unstable_LowPriority,Kt=o.unstable_IdlePriority,he=o.log,Ze=o.unstable_setDisableYieldValue,we=null,ln=null;function Mn(e){if(typeof he=="function"&&Ze(e),ln&&typeof ln.setStrictMode=="function")try{ln.setStrictMode(we,e)}catch{}}var jn=Math.clz32?Math.clz32:oc,xa=Math.log,jo=Math.LN2;function oc(e){return e>>>=0,e===0?32:31-(xa(e)/jo|0)|0}var Os=256,Sa=262144,zs=4194304;function Ti(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ps(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,f=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var A=r&134217727;return A!==0?(r=A&~f,r!==0?u=Ti(r):(y&=A,y!==0?u=Ti(y):a||(a=A&~e,a!==0&&(u=Ti(a))))):(A=r&~f,A!==0?u=Ti(A):y!==0?u=Ti(y):a||(a=r&~e,a!==0&&(u=Ti(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ya(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function lc(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-jn(a),u=1<<r;n|=e[r],a&=~u}return n}function Cf(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cc(){var e=zs;return zs<<=1,(zs&62914560)===0&&(zs=4194304),e}function Xo(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Is(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Df(e,n,a,r,u,f){var y=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var A=e.entanglements,I=e.expirationTimes,K=e.hiddenUpdates;for(a=y&~a;0<a;){var rt=31-jn(a),_t=1<<rt;A[rt]=0,I[rt]=-1;var W=K[rt];if(W!==null)for(K[rt]=null,rt=0;rt<W.length;rt++){var at=W[rt];at!==null&&(at.lane&=-536870913)}a&=~_t}r!==0&&D(e,r,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(y&~n))}function D(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-jn(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function $(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-jn(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function ct(e,n){var a=n&-n;return a=(a&42)!==0?1:ut(a),(a&(e.suspendedLanes|n))!==0?0:a}function ut(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function tt(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Dt(){var e=kt.p;return e!==0?e:(e=window.event,e===void 0?32:dy(e.type))}function Ht(e,n){var a=kt.p;try{return kt.p=e,n()}finally{kt.p=a}}var Vt=Math.random().toString(36).slice(2),Ot="__reactFiber$"+Vt,Yt="__reactProps$"+Vt,se="__reactContainer$"+Vt,ee="__reactEvents$"+Vt,Ee="__reactListeners$"+Vt,Ge="__reactHandles$"+Vt,sn="__reactResources$"+Vt,Pe="__reactMarker$"+Vt,Ne="__reactLoad$"+Vt;function ne(e){delete e[Ot],delete e[Yt],delete e[Ee],delete e[Ge]}function Ie(e){var n;if(n=e[Ot])return n;for(var a=e.parentNode;a;){if(n=a[se]||a[Ot]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Yv(e);e!==null;){if(a=e[Ot])return a;e=Yv(e)}return n}e=a,a=e.parentNode}return null}function Se(e){if(e=e[Ot]||e[se]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function En(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function di(e){var n=e[sn];return n||(n=e[sn]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ue(e){e[Pe]=!0}function Wa(e){e[Ne]=void 0}var en=new Set,Zn={};function gn(e,n){fn(e,n),fn(e+"Capture",n)}function fn(e,n){for(Zn[e]=n,e=0;e<n.length;e++)en.add(n[e])}var Xn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Tr={},$i={};function iS(e){return Lt.call($i,e)?!0:Lt.call(Tr,e)?!1:Xn.test(e)?$i[e]=!0:(Tr[e]=!0,!1)}var Le=!1;function m0(){var e=Le;return Le=!1,e}function uc(e,n,a){if(iS(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function fc(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function Ma(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function pi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function g0(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function aS(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(y){a=""+y,f.call(this,y)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(y){a=""+y},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Nf(e){if(!e._valueTracker){var n=g0(e)?"checked":"value";e._valueTracker=aS(e,n,""+e[n])}}function _0(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=g0(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var sS=/[\n"\\]/g;function Ai(e){return e.replace(sS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Uf(e,n,a,r,u,f,y,A){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),n!=null?y==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+pi(n)):e.value!==""+pi(n)&&(e.value=""+pi(n)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),n!=null?y==="number"&&e.value==n?Lf(e,pi(e.value)):Lf(e,pi(n)):a!=null?Lf(e,pi(a)):r!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+pi(A):e.removeAttribute("name")}function v0(e,n,a,r,u,f,y,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Nf(e);return}a=a!=null?""+pi(a):"",n=n!=null?""+pi(n):a,A||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=A?e.checked:!!r,e.defaultChecked=!!r,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),Nf(e)}function Lf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Ar(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+pi(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function y0(e,n,a){if(n!=null&&(n=""+pi(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+pi(a):""}function x0(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=pi(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),Nf(e)}function wr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var rS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function S0(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||rS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function M0(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",Le=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(S0(e,u,r),Le=!0)}else for(var f in n)n.hasOwnProperty(f)&&S0(e,f,n[f])}function Of(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var oS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function hc(e){return lS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ta(){}var zf=null;function Pf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Rr=null,Cr=null;function E0(e){var n=Se(e);if(n&&(e=n.stateNode)){var a=e[Yt]||null;t:switch(e=n.stateNode,n.type){case"input":if(Uf(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ai(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[Yt]||null;if(!u)throw Error(s(90));Uf(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&_0(r)}break t;case"textarea":y0(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Ar(e,!!a.multiple,n,!1)}}}var If=!1;function b0(e,n,a){if(If)return e(n,a);If=!0;try{var r=e(n);return r}finally{if(If=!1,(Rr!==null||Cr!==null)&&(hu(),Rr&&(n=Rr,e=Cr,Cr=Rr=null,E0(n),e)))for(n=0;n<e.length;n++)E0(e[n])}}function qo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[Yt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Bf=!1;if(Ea)try{var Yo={};Object.defineProperty(Yo,"passive",{get:function(){Bf=!0}}),window.addEventListener("test",Yo,Yo),window.removeEventListener("test",Yo,Yo)}catch{Bf=!1}var Za=null,Ff=null,dc=null;function T0(){if(dc)return dc;var e,n=Ff,a=n.length,r,u="value"in Za?Za.value:Za.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var y=a-e;for(r=1;r<=y&&n[a-r]===u[f-r];r++);return dc=u.slice(e,1<r?1-r:void 0)}function pc(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function mc(){return!0}function A0(){return!1}function Kn(e){function n(a,r,u,f,y){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=y,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(a=e[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?mc:A0,this.isPropagationStopped=A0,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=mc)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=mc)},persist:function(){},isPersistent:mc}),n}var Ka={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gc=Kn(Ka),Wo=z({},Ka,{view:0,detail:0}),cS=Kn(Wo),Hf,Gf,Zo,_c=z({},Wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:kf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Zo&&(Zo&&e.type==="mousemove"?(Hf=e.screenX-Zo.screenX,Gf=e.screenY-Zo.screenY):Gf=Hf=0,Zo=e),Hf)},movementY:function(e){return"movementY"in e?e.movementY:Gf}}),w0=Kn(_c),uS=z({},_c,{dataTransfer:0}),fS=Kn(uS),hS=z({},Wo,{relatedTarget:0}),Vf=Kn(hS),dS=z({},Ka,{animationName:0,elapsedTime:0,pseudoElement:0}),pS=Kn(dS),mS=z({},Ka,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),gS=Kn(mS),_S=z({},Ka,{data:0}),R0=Kn(_S),vS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function SS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=xS[e])?!!n[e]:!1}function kf(){return SS}var MS=z({},Wo,{key:function(e){if(e.key){var n=vS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=pc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?yS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:kf,charCode:function(e){return e.type==="keypress"?pc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?pc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ES=Kn(MS),bS=z({},_c,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),C0=Kn(bS),TS=z({},Ka,{submitter:0}),AS=Kn(TS),wS=z({},Wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:kf}),RS=Kn(wS),CS=z({},Ka,{propertyName:0,elapsedTime:0,pseudoElement:0}),DS=Kn(CS),NS=z({},_c,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),US=Kn(NS),LS=z({},Ka,{newState:0,oldState:0,source:0}),OS=Kn(LS),zS=[9,13,27,32],jf=Ea&&"CompositionEvent"in window,Ko=null;Ea&&"documentMode"in document&&(Ko=document.documentMode);var PS=Ea&&"TextEvent"in window&&!Ko,D0=Ea&&(!jf||Ko&&8<Ko&&11>=Ko),N0=" ",U0=!1;function L0(e,n){switch(e){case"keyup":return zS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function O0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Dr=!1;function IS(e,n){switch(e){case"compositionend":return O0(n);case"keypress":return n.which!==32?null:(U0=!0,N0);case"textInput":return e=n.data,e===N0&&U0?null:e;default:return null}}function BS(e,n){if(Dr)return e==="compositionend"||!jf&&L0(e,n)?(e=T0(),dc=Ff=Za=null,Dr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return D0&&n.locale!=="ko"?null:n.data;default:return null}}var FS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function z0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!FS[e.type]:n==="textarea"}function P0(e,n,a,r){Rr?Cr?Cr.push(r):Cr=[r]:Rr=r,n=vu(n,"onChange"),0<n.length&&(a=new gc("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Qo=null,Jo=null;function HS(e){Ev(e,0)}function vc(e){var n=En(e);if(_0(n))return e}function I0(e,n){if(e==="change")return n}var B0=!1;if(Ea){var Xf;if(Ea){var qf="oninput"in document;if(!qf){var F0=document.createElement("div");F0.setAttribute("oninput","return;"),qf=typeof F0.oninput=="function"}Xf=qf}else Xf=!1;B0=Xf&&(!document.documentMode||9<document.documentMode)}function H0(){Qo&&(Qo.detachEvent("onpropertychange",G0),Jo=Qo=null)}function G0(e){if(e.propertyName==="value"&&vc(Jo)){var n=[];P0(n,Jo,e,Pf(e)),b0(HS,n)}}function GS(e,n,a){e==="focusin"?(H0(),Qo=n,Jo=a,Qo.attachEvent("onpropertychange",G0)):e==="focusout"&&H0()}function VS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return vc(Jo)}function kS(e,n){if(e==="click")return vc(n)}function jS(e,n){if(e==="input"||e==="change")return vc(n)}function XS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var mi=typeof Object.is=="function"?Object.is:XS;function $o(e,n){if(mi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Lt.call(n,u)||!mi(e[u],n[u]))return!1}return!0}function Yf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function V0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function k0(e,n){var a=V0(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=V0(a)}}function j0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?j0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function X0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Yf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Yf(e.document)}return n}function Wf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var qS=Ea&&"documentMode"in document&&11>=document.documentMode,Nr=null,Zf=null,tl=null,Kf=!1;function q0(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Kf||Nr==null||Nr!==Yf(r)||(r=Nr,"selectionStart"in r&&Wf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),tl&&$o(tl,r)||(tl=r,r=vu(Zf,"onSelect"),0<r.length&&(n=new gc("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=Nr)))}function Bs(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Ur={animationend:Bs("Animation","AnimationEnd"),animationiteration:Bs("Animation","AnimationIteration"),animationstart:Bs("Animation","AnimationStart"),transitionrun:Bs("Transition","TransitionRun"),transitionstart:Bs("Transition","TransitionStart"),transitioncancel:Bs("Transition","TransitionCancel"),transitionend:Bs("Transition","TransitionEnd")},Qf={},Y0={};Ea&&(Y0=document.createElement("div").style,"AnimationEvent"in window||(delete Ur.animationend.animation,delete Ur.animationiteration.animation,delete Ur.animationstart.animation),"TransitionEvent"in window||delete Ur.transitionend.transition);function Fs(e){if(Qf[e])return Qf[e];if(!Ur[e])return e;var n=Ur[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Y0)return Qf[e]=n[a];return e}var W0=Fs("animationend"),Z0=Fs("animationiteration"),K0=Fs("animationstart"),YS=Fs("transitionrun"),WS=Fs("transitionstart"),ZS=Fs("transitioncancel"),Q0=Fs("transitionend"),J0=new Map,Jf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Jf.push("scrollEnd");function Fi(e,n){J0.set(e,n),gn(n,[e])}var KS=0;function ba(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=ki.identifierPrefix;var a=KS++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function $0(e){if(e==null||typeof e=="string")return e;var n=null,a=Jr;if(a!==null)for(var r=0;r<a.length;r++){var u=e[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function Ta(e,n){return e=$0(e),n=$0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var yc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},wi=[],Lr=0,$f=0;function xc(){for(var e=Lr,n=$f=Lr=0;n<e;){var a=wi[n];wi[n++]=null;var r=wi[n];wi[n++]=null;var u=wi[n];wi[n++]=null;var f=wi[n];if(wi[n++]=null,r!==null&&u!==null){var y=r.pending;y===null?u.next=u:(u.next=y.next,y.next=u),r.pending=u}f!==0&&tg(a,u,f)}}function Sc(e,n,a,r){wi[Lr++]=e,wi[Lr++]=n,wi[Lr++]=a,wi[Lr++]=r,$f|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function th(e,n,a,r){return Sc(e,n,a,r),Mc(e)}function Hs(e,n){return Sc(e,null,null,n),Mc(e)}function tg(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-jn(a),e=f.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Mc(e){if(50<Ml)throw Ml=0,fu=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Or={};function QS(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(e,n,a,r){return new QS(e,n,a,r)}function eh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Aa(e,n){var a=e.alternate;return a===null?(a=si(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function eg(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Ec(e,n,a,r,u,f){var y=0;if(r=e,typeof r=="function")eh(r)&&(y=1);else if(typeof r=="string")y=TE(e,a,Gt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(r){case Bt:return e=si(31,a,n,u),e.elementType=Bt,e.lanes=f,e;case k:return Gs(a.children,u,f,n);case Q:y=8,u|=24;break;case lt:return e=si(12,a,n,u|2),e.elementType=lt,e.lanes=f,e;case ot:return e=si(13,a,n,u),e.elementType=ot,e.lanes=f,e;case J:return e=si(19,a,n,u),e.elementType=J,e.lanes=f,e;case ie:case G:return e=u|32,e=si(30,a,n,e),e.elementType=G,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ft:y=10;break t;case gt:y=9;break t;case q:y=11;break t;case St:y=14;break t;case Tt:y=16,r=null;break t}y=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=si(y,a,n,u),n.elementType=e,n.type=r,n.lanes=f,n}function Gs(e,n,a,r){return e=si(7,e,r,n),e.lanes=a,e}function nh(e,n,a){return e=si(6,e,null,n),e.lanes=a,e}function ng(e){var n=si(18,null,null,0);return n.stateNode=e,n}function ih(e,n,a){return n=si(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var ig=new WeakMap;function Ri(e,n){if(typeof e=="object"&&e!==null){var a=ig.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Et(n)},ig.set(e,n),n)}return{value:e,source:n,stack:Et(n)}}var zr=[],Pr=0,bc=null,el=0,Ci=[],Di=0,Qa=null,ea=1,na="";function wa(e,n){zr[Pr++]=el,zr[Pr++]=bc,bc=e,el=n}function ag(e,n,a){Ci[Di++]=ea,Ci[Di++]=na,Ci[Di++]=Qa,Qa=e;var r=ea;e=na;var u=32-jn(r)-1;r&=~(1<<u),a+=1;var f=32-jn(n)+u;if(30<f){var y=u-u%5;f=(r&(1<<y)-1).toString(32),r>>=y,u-=y,ea=1<<32-jn(n)+u|a<<u|r,na=f+e}else ea=1<<f|a<<u|r,na=e}function Tc(e){e.return!==null&&(wa(e,1),ag(e,1,0))}function ah(e){for(;e===bc;)bc=zr[--Pr],zr[Pr]=null,el=zr[--Pr],zr[Pr]=null;for(;e===Qa;)Qa=Ci[--Di],Ci[Di]=null,na=Ci[--Di],Ci[Di]=null,ea=Ci[--Di],Ci[Di]=null}function sg(e,n){Ci[Di++]=ea,Ci[Di++]=na,Ci[Di++]=Qa,ea=n.id,na=n.overflow,Qa=e}var Cn=null,nn=null,Me=!1,Ja=null,Ni=!1,sh=Error(s(519));function $a(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw nl(Ri(n,e)),sh}function rg(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Ot]=e,n[Yt]=r,a){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(a=0;a<bl.length;a++)Ae(bl[a],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),v0(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),x0(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||wv(n.textContent,a)?(r.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),r.onScroll!=null&&Ae("scroll",n),r.onScrollEnd!=null&&Ae("scrollend",n),r.onClick!=null&&(n.onclick=ta),n=!0):n=!1,n||$a(e,!0)}function Ac(e){for(Cn=e.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:Ni=!1;return;case 27:case 3:Ni=!0;return;default:Cn=Cn.return}}function Ir(e){if(e!==Cn)return!1;if(!Me)return Ac(e),Me=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||zd(e.type,e.memoizedProps)),a=!a),a&&nn&&$a(e),Ac(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));nn=qv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));nn=qv(e)}else n===27?(n=nn,ms(e.type)?(e=jd,jd=null,nn=e):nn=n):nn=Cn?Li(e.stateNode.nextSibling):null;return!0}function Vs(){nn=Cn=null,Me=!1}function rh(){var e=Ja;return e!==null&&(li===null?li=e:li.push.apply(li,e),Ja=null),e}function nl(e){Ja===null?Ja=[e]:Ja.push(e)}var oh=Zt(null),ks=null,Ra=null;function ts(e,n,a){ae(oh,n._currentValue),n._currentValue=a}function Ca(e){e._currentValue=oh.current,Ut(oh)}function wc(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function lh(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var y=u.child;f=f.firstContext;t:for(;f!==null;){var A=f;f=u;for(var I=0;I<n.length;I++)if(A.context===n[I]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),wc(f.return,a,e),r||(y=null);break t}f=A.next}}else if(u.tag===18){if(y=u.return,y===null)throw Error(s(341));y.lanes|=a,f=y.alternate,f!==null&&(f.lanes|=a),wc(y,a,e),y=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,y=u.alternate,y!==null&&(y.lanes|=a),wc(u.return,a,e),y=u.child,y=y!==null?y.sibling:null):y=u.child;if(y!==null)y.return=u;else for(y=u;y!==null;){if(y===e){y=null;break}if(u=y.sibling,u!==null){u.return=y.return,y=u;break}y=y.return}u=y}}function js(e,n,a,r){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var y=u.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var A=u.type;mi(u.pendingProps.value,y.value)||(e!==null?e.push(A):e=[A])}}else if(u===We.current){if(y=u.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(lo):e=[lo])}u=u.return}return e!==null&&lh(n,e,a,r),n.flags|=262144,e!==null}function Rc(e){for(e=e.firstContext;e!==null;){if(!mi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Xs(e){ks=e,Ra=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function zn(e){return og(ks,e)}function Cc(e,n){return ks===null&&Xs(e),og(e,n)}function og(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ra===null){if(e===null)throw Error(s(308));Ra=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ra=Ra.next=n;return a}var JS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},$S=o.unstable_scheduleCallback,tM=o.unstable_NormalPriority,_n={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ch(){return{controller:new JS,data:new Map,refCount:0}}function il(e){e.refCount--,e.refCount===0&&$S(tM,function(){e.controller.abort()})}function lg(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var al=null;function eM(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var sl=null,uh=0,qs=0,Br=null;function nM(e,n){if(sl===null){var a=sl=[];uh=0,qs=Ad(),Br={status:"pending",value:void 0,then:function(r){a.push(r)}}}return uh++,n.then(cg,cg),n}function cg(){if(--uh===0&&(al=null,sl!==null)){Br!==null&&(Br.status="fulfilled");var e=sl;sl=null,qs=0,Br=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function iM(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var ug=bt.S;bt.S=function(e,n){if(nv=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&nM(e,n),al!==null)for(var a=no;a!==null;)lg(a,al),a=a.next;if(a=e.types,a!==null){for(var r=no;r!==null;)lg(r,a),r=r.next;if(qs!==0){r=al,r===null&&(r=al=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}ug!==null&&ug(e,n)};var Ys=Zt(null);function fh(){var e=Ys.current;return e!==null?e:$e.pooledCache}function Dc(e,n){n===null?ae(Ys,Ys.current):ae(Ys,n.pool)}function fg(){var e=fh();return e===null?null:{parent:_n._currentValue,pool:e}}var Fr=Error(s(460)),hh=Error(s(474)),Nc=Error(s(542)),Uc={then:function(){}};function hg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function dg(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(ta,ta),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,mg(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(ta,ta);else{if(e=$e,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,mg(e),e}throw Zs=n,Fr}}function Ws(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Zs=a,Fr):a}}var Zs=null;function pg(){if(Zs===null)throw Error(s(459));var e=Zs;return Zs=null,e}function mg(e){if(e===Fr||e===Nc)throw Error(s(483))}var Hr=null,rl=0;function Lc(e){var n=rl;return rl+=1,Hr===null&&(Hr=[]),dg(Hr,e,n)}function es(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Oc(e,n){throw n.$$typeof===H?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function gg(e){function n(Z,j){if(e){var nt=Z.deletions;nt===null?(Z.deletions=[j],Z.flags|=16):nt.push(j)}}function a(Z,j){if(!e)return null;for(;j!==null;)n(Z,j),j=j.sibling;return null}function r(Z){for(var j=new Map;Z!==null;)Z.key===null?j.set(Z.index,Z):j.set(Z.key,Z),Z=Z.sibling;return j}function u(Z,j){return Z=Aa(Z,j),Z.index=0,Z.sibling=null,Z}function f(Z,j,nt){return Z.index=nt,e?(nt=Z.alternate,nt!==null?(nt=nt.index,nt<j?(Z.flags|=2,j):nt):(Z.flags|=134217730,j)):(Z.flags|=1048576,j)}function y(Z){return e&&Z.alternate===null&&(Z.flags|=134217730),Z}function A(Z,j,nt,mt){return j===null||j.tag!==6?(j=nh(nt,Z.mode,mt),j.return=Z,j):(j=u(j,nt),j.return=Z,j)}function I(Z,j,nt,mt){var jt=nt.type;return jt===k?(Z=rt(Z,j,nt.props.children,mt,nt.key),es(Z,nt),Z):j!==null&&(j.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===Tt&&Ws(jt)===j.type)?(j=u(j,nt.props),es(j,nt),j.return=Z,j):(j=Ec(nt.type,nt.key,nt.props,null,Z.mode,mt),es(j,nt),j.return=Z,j)}function K(Z,j,nt,mt){return j===null||j.tag!==4||j.stateNode.containerInfo!==nt.containerInfo||j.stateNode.implementation!==nt.implementation?(j=ih(nt,Z.mode,mt),j.return=Z,j):(j=u(j,nt.children||[]),j.return=Z,j)}function rt(Z,j,nt,mt,jt){return j===null||j.tag!==7?(j=Gs(nt,Z.mode,mt,jt),j.return=Z,j):(j=u(j,nt),j.return=Z,j)}function _t(Z,j,nt){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=nh(""+j,Z.mode,nt),j.return=Z,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case N:return nt=Ec(j.type,j.key,j.props,null,Z.mode,nt),es(nt,j),nt.return=Z,nt;case C:return j=ih(j,Z.mode,nt),j.return=Z,j;case Tt:return j=Ws(j),_t(Z,j,nt)}if(Ct(j)||st(j))return j=Gs(j,Z.mode,nt,null),j.return=Z,j;if(typeof j.then=="function")return _t(Z,Lc(j),nt);if(j.$$typeof===ft)return _t(Z,Cc(Z,j),nt);Oc(Z,j)}return null}function W(Z,j,nt,mt){var jt=j!==null?j.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return jt!==null?null:A(Z,j,""+nt,mt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case N:return nt.key===jt?I(Z,j,nt,mt):null;case C:return nt.key===jt?K(Z,j,nt,mt):null;case Tt:return nt=Ws(nt),W(Z,j,nt,mt)}if(Ct(nt)||st(nt))return jt!==null?null:rt(Z,j,nt,mt,null);if(typeof nt.then=="function")return W(Z,j,Lc(nt),mt);if(nt.$$typeof===ft)return W(Z,j,Cc(Z,nt),mt);Oc(Z,nt)}return null}function at(Z,j,nt,mt,jt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Z=Z.get(nt)||null,A(j,Z,""+mt,jt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case N:return Z=Z.get(mt.key===null?nt:mt.key)||null,I(j,Z,mt,jt);case C:return Z=Z.get(mt.key===null?nt:mt.key)||null,K(j,Z,mt,jt);case Tt:return mt=Ws(mt),at(Z,j,nt,mt,jt)}if(Ct(mt)||st(mt))return Z=Z.get(nt)||null,rt(j,Z,mt,jt,null);if(typeof mt.then=="function")return at(Z,j,nt,Lc(mt),jt);if(mt.$$typeof===ft)return at(Z,j,nt,Cc(j,mt),jt);Oc(j,mt)}return null}function Pt(Z,j,nt,mt){for(var jt=null,Ce=null,te=j,ce=j=0,xn=null;te!==null&&ce<nt.length;ce++){te.index>ce?(xn=te,te=null):xn=te.sibling;var De=W(Z,te,nt[ce],mt);if(De===null){te===null&&(te=xn);break}e&&te&&De.alternate===null&&n(Z,te),j=f(De,j,ce),Ce===null?jt=De:Ce.sibling=De,Ce=De,te=xn}if(ce===nt.length)return a(Z,te),Me&&wa(Z,ce),jt;if(te===null){for(;ce<nt.length;ce++)te=_t(Z,nt[ce],mt),te!==null&&(j=f(te,j,ce),Ce===null?jt=te:Ce.sibling=te,Ce=te);return Me&&wa(Z,ce),jt}for(te=r(te);ce<nt.length;ce++)xn=at(te,Z,ce,nt[ce],mt),xn!==null&&(e&&(De=xn.alternate,De!==null&&te.delete(De.key===null?ce:De.key)),j=f(xn,j,ce),Ce===null?jt=xn:Ce.sibling=xn,Ce=xn);return e&&te.forEach(function(xs){return n(Z,xs)}),Me&&wa(Z,ce),jt}function Wt(Z,j,nt,mt){if(nt==null)throw Error(s(151));for(var jt=null,Ce=null,te=j,ce=j=0,xn=null,De=nt.next();te!==null&&!De.done;ce++,De=nt.next()){te.index>ce?(xn=te,te=null):xn=te.sibling;var xs=W(Z,te,De.value,mt);if(xs===null){te===null&&(te=xn);break}e&&te&&xs.alternate===null&&n(Z,te),j=f(xs,j,ce),Ce===null?jt=xs:Ce.sibling=xs,Ce=xs,te=xn}if(De.done)return a(Z,te),Me&&wa(Z,ce),jt;if(te===null){for(;!De.done;ce++,De=nt.next())De=_t(Z,De.value,mt),De!==null&&(j=f(De,j,ce),Ce===null?jt=De:Ce.sibling=De,Ce=De);return Me&&wa(Z,ce),jt}for(te=r(te);!De.done;ce++,De=nt.next())De=at(te,Z,ce,De.value,mt),De!==null&&(e&&(xn=De.alternate,xn!==null&&te.delete(xn.key===null?ce:xn.key)),j=f(De,j,ce),Ce===null?jt=De:Ce.sibling=De,Ce=De);return e&&te.forEach(function(IE){return n(Z,IE)}),Me&&wa(Z,ce),jt}function ge(Z,j,nt,mt){if(typeof nt=="object"&&nt!==null&&nt.type===k&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case N:t:{for(var jt=nt.key;j!==null;){if(j.key===jt){if(jt=nt.type,jt===k){if(j.tag===7){a(Z,j.sibling),mt=u(j,nt.props.children),es(mt,nt),mt.return=Z,Z=mt;break t}}else if(j.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===Tt&&Ws(jt)===j.type){a(Z,j.sibling),mt=u(j,nt.props),es(mt,nt),mt.return=Z,Z=mt;break t}a(Z,j);break}else n(Z,j);j=j.sibling}nt.type===k?(mt=Gs(nt.props.children,Z.mode,mt,nt.key),es(mt,nt),mt.return=Z,Z=mt):(mt=Ec(nt.type,nt.key,nt.props,null,Z.mode,mt),es(mt,nt),mt.return=Z,Z=mt)}return y(Z);case C:t:{for(jt=nt.key;j!==null;){if(j.key===jt)if(j.tag===4&&j.stateNode.containerInfo===nt.containerInfo&&j.stateNode.implementation===nt.implementation){a(Z,j.sibling),mt=u(j,nt.children||[]),mt.return=Z,Z=mt;break t}else{a(Z,j);break}else n(Z,j);j=j.sibling}mt=ih(nt,Z.mode,mt),mt.return=Z,Z=mt}return y(Z);case Tt:return nt=Ws(nt),ge(Z,j,nt,mt)}if(Ct(nt))return Pt(Z,j,nt,mt);if(st(nt)){if(jt=st(nt),typeof jt!="function")throw Error(s(150));return nt=jt.call(nt),Wt(Z,j,nt,mt)}if(typeof nt.then=="function")return ge(Z,j,Lc(nt),mt);if(nt.$$typeof===ft)return ge(Z,j,Cc(Z,nt),mt);Oc(Z,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,j!==null&&j.tag===6?(a(Z,j.sibling),mt=u(j,nt),mt.return=Z,Z=mt):(a(Z,j),mt=nh(nt,Z.mode,mt),mt.return=Z,Z=mt),y(Z)):a(Z,j)}return function(Z,j,nt,mt){try{rl=0;var jt=ge(Z,j,nt,mt);return Hr=null,jt}catch(te){if(te===Fr||te===Nc)throw te;var Ce=si(29,te,null,Z.mode);return Ce.lanes=mt,Ce.return=Z,Ce}}}var Ks=gg(!0),_g=gg(!1),ns=!1;function dh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ph(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function is(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function as(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Be&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Mc(e),tg(e,null,a),n}return Sc(e,r,n,a),Mc(e)}function ol(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,$(e,a)}}function mh(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var y={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=y:f=f.next=y,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var gh=!1;function ll(){if(gh){var e=Br;if(e!==null)throw e}}function cl(e,n,a,r){gh=!1;var u=e.updateQueue;ns=!1;var f=u.firstBaseUpdate,y=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var I=A,K=I.next;I.next=null,y===null?f=K:y.next=K,y=I;var rt=e.alternate;rt!==null&&(rt=rt.updateQueue,A=rt.lastBaseUpdate,A!==y&&(A===null?rt.firstBaseUpdate=K:A.next=K,rt.lastBaseUpdate=I))}if(f!==null){var _t=u.baseState;y=0,rt=K=I=null,A=f;do{var W=A.lane&-536870913,at=W!==A.lane;if(at?(Re&W)===W:(r&W)===W){W!==0&&W===qs&&(gh=!0),rt!==null&&(rt=rt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Pt=e,Wt=A;W=n;var ge=a;switch(Wt.tag){case 1:if(Pt=Wt.payload,typeof Pt=="function"){_t=Pt.call(ge,_t,W);break t}_t=Pt;break t;case 3:Pt.flags=Pt.flags&-65537|128;case 0:if(Pt=Wt.payload,W=typeof Pt=="function"?Pt.call(ge,_t,W):Pt,W==null)break t;_t=z({},_t,W);break t;case 2:ns=!0}}W=A.callback,W!==null&&(e.flags|=64,at&&(e.flags|=8192),at=u.callbacks,at===null?u.callbacks=[W]:at.push(W))}else at={lane:W,tag:A.tag,payload:A.payload,callback:A.callback,next:null},rt===null?(K=rt=at,I=_t):rt=rt.next=at,y|=W;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;at=A,A=at.next,at.next=null,u.lastBaseUpdate=at,u.shared.pending=null}}while(!0);rt===null&&(I=_t),u.baseState=I,u.firstBaseUpdate=K,u.lastBaseUpdate=rt,f===null&&(u.shared.lanes=0),fs|=y,e.lanes=y,e.memoizedState=_t}}function vg(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function yg(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)vg(a[e],n)}var ss=Zt(null),zc=Zt(0);function xg(e,n){e=Oa,ae(zc,e),ae(ss,n),Oa=e|n.baseLanes}function _h(){ae(zc,Oa),ae(ss,ss.current)}function vh(){Oa=zc.current,Ut(ss),Ut(zc)}var Pn=Zt(null),qn=null;function rs(e){var n=e.alternate;ae(In,In.current&1),ae(Pn,e),qn===null&&(n===null||ss.current!==null||n.memoizedState!==null)&&(qn=e)}function yh(e){ae(In,In.current),ae(Pn,e),qn===null&&(qn=e)}function Sg(e){e.tag===22?(ae(In,In.current),ae(Pn,e),qn===null&&(qn=e)):os()}function os(){ae(In,In.current),ae(Pn,Pn.current)}function gi(e){Ut(Pn),qn===e&&(qn=null),Ut(In)}var In=Zt(0);function ul(e,n){ae(Pn,Pn.current),ae(In,n)}function xh(e){Ut(In),Ut(Pn),qn===e&&(qn=null)}function Pc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Vd(a)||kd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Da=0,me=null,Ke=null,vn=null,Ic=!1,Gr=!1,Qs=!1,Bc=0,fl=0,Vr=null,aM=0;function hn(){throw Error(s(321))}function Sh(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!mi(e[a],n[a]))return!1;return!0}function Mh(e,n,a,r,u,f){return Da=f,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=e===null||e.memoizedState===null?a_:s_,Qs=!1,f=a(r,u),Qs=!1,Gr&&(f=Eg(n,a,r,u)),Mg(e),f}function Mg(e){bt.H=Xc;var n=Ke!==null&&Ke.next!==null;if(Da=0,vn=Ke=me=null,Ic=!1,fl=0,Vr=null,n)throw Error(s(300));e===null||yn||(e=e.dependencies,e!==null&&Rc(e)&&(yn=!0))}function Eg(e,n,a,r){me=e;var u=0;do{if(Gr&&(Vr=null),fl=0,Gr=!1,25<=u)throw Error(s(301));if(u+=1,vn=Ke=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}bt.H=hM,f=n(a,r)}while(Gr);return f}function sM(){var e=bt.H,n=e.useState()[0];return n=typeof n.then=="function"?hl(n):n,e=e.useState()[0],(Ke!==null?Ke.memoizedState:null)!==e&&(me.flags|=1024),n}function Eh(){var e=Bc!==0;return Bc=0,e}function bh(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Th(e){if(Ic){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Ic=!1}Da=0,vn=Ke=me=null,Gr=!1,fl=Bc=0,Vr=null}function Qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?me.memoizedState=vn=e:vn=vn.next=e,vn}function mn(){if(Ke===null){var e=me.alternate;e=e!==null?e.memoizedState:null}else e=Ke.next;var n=vn===null?me.memoizedState:vn.next;if(n!==null)vn=n,Ke=e;else{if(e===null)throw me.alternate===null?Error(s(467)):Error(s(310));Ke=e,e={memoizedState:Ke.memoizedState,baseState:Ke.baseState,baseQueue:Ke.baseQueue,queue:Ke.queue,next:null},vn===null?me.memoizedState=vn=e:vn=vn.next=e}return vn}function Fc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function hl(e){var n=fl;return fl+=1,Vr===null&&(Vr=[]),e=dg(Vr,e,n),n=me,(vn===null?n.memoizedState:vn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?a_:s_),e}function Hc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return hl(e);if(e.$$typeof===dt)return;if(e.$$typeof===ft)return zn(e)}throw Error(s(438,String(e)))}function Ah(e){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=me.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Fc(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=be;return n.index++,a}function Na(e,n){return typeof n=="function"?n(e):n}function Gc(e){var n=mn();return wh(n,Ke,e)}function wh(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,f=r.pending;if(f!==null){if(u!==null){var y=u.next;u.next=f.next,f.next=y}n.baseQueue=u=f,r.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var A=y=null,I=null,K=n,rt=!1;do{var _t=K.lane&-536870913;if(_t!==K.lane?(Re&_t)===_t:(Da&_t)===_t){var W=K.revertLane;if(W===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),_t===qs&&(rt=!0);else if((Da&W)===W){K=K.next,W===qs&&(rt=!0);continue}else _t={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},I===null?(A=I=_t,y=f):I=I.next=_t,me.lanes|=W,fs|=W;_t=K.action,Qs&&a(f,_t),f=K.hasEagerState?K.eagerState:a(f,_t)}else W={lane:_t,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},I===null?(A=I=W,y=f):I=I.next=W,me.lanes|=_t,fs|=_t;K=K.next}while(K!==null&&K!==n);if(I===null?y=f:I.next=A,!mi(f,e.memoizedState)&&(yn=!0,rt&&(a=Br,a!==null)))throw a;e.memoizedState=f,e.baseState=y,e.baseQueue=I,r.lastRenderedState=f}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Rh(e){var n=mn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var y=u=u.next;do f=e(f,y.action),y=y.next;while(y!==u);mi(f,n.memoizedState)||(yn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function bg(e,n,a){var r=me,u=mn(),f=Me;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var y=!mi((Ke||u).memoizedState,a);if(y&&(u.memoizedState=a,yn=!0),u=u.queue,Nh(wg.bind(null,r,u,e),[e]),e=u.getSnapshot!==n||y||vn!==null&&(vn.memoizedState.tag&1)!==0,kr(e?9:8,{destroy:void 0},Ag.bind(null,r,u,a,n),null),e){if(r.flags|=2048,$e===null)throw Error(s(349));f||(Da&127)!==0||Tg(r,n,a)}return a}function Tg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=Fc(),me.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Ag(e,n,a,r){n.value=a,n.getSnapshot=r,Rg(n)&&Cg(e)}function wg(e,n,a){return a(function(){Rg(n)&&Cg(e)})}function Rg(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!mi(e,a)}catch{return!0}}function Cg(e){var n=Hs(e,2);n!==null&&ci(n,e,2)}function Ch(e){var n=Qn();if(typeof e=="function"){var a=e;if(e=a(),Qs){Mn(!0);try{a()}finally{Mn(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:e},n}function Dg(e,n,a,r){return e.baseState=a,wh(e,Ke,typeof r=="function"?r:Na)}function rM(e,n,a,r,u){if(jc(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){f.listeners.push(y)}};bt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Ng(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Ng(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var f=bt.T,y={};y.types=f!==null?f.types:null,bt.T=y;try{var A=a(u,r),I=bt.S;I!==null&&I(y,A),Ug(e,n,A)}catch(K){Dh(e,n,K)}finally{f!==null&&y.types!==null&&(f.types=y.types),bt.T=f}}else try{f=a(u,r),Ug(e,n,f)}catch(K){Dh(e,n,K)}}function Ug(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Lg(e,n,r)},function(r){return Dh(e,n,r)}):Lg(e,n,a)}function Lg(e,n,a){n.status="fulfilled",n.value=a,Og(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Ng(e,a)))}function Dh(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Og(n),n=n.next;while(n!==r)}e.action=null}function Og(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function zg(e,n){return n}function Pg(e,n){if(Me){var a=$e.formState;if(a!==null){t:{var r=me;if(Me){if(nn){e:{for(var u=nn,f=Ni;u.nodeType!==8;){if(!f){u=null;break e}if(u=Li(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){nn=Li(u.nextSibling),r=u.data==="F!";break t}}$a(r)}r=!1}r&&(n=a[0])}}return a=Qn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zg,lastRenderedState:n},a.queue=r,a=e_.bind(null,me,r),r.dispatch=a,r=Ch(!1),f=Ph.bind(null,me,!1,r.queue),r=Qn(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=rM.bind(null,me,u,f,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function Ig(e){var n=mn();return Bg(n,Ke,e)}function Bg(e,n,a){if(n=wh(e,n,zg)[0],e=Gc(Na)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=hl(n)}catch(y){throw y===Fr?Nc:y}else r=n;n=mn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(me.flags|=2048,kr(9,{destroy:void 0},oM.bind(null,u,a),null)),[r,f,e]}function oM(e,n){e.action=n}function Fg(e){var n=mn(),a=Ke;if(a!==null)return Bg(n,a,e);mn(),n=n.memoizedState,a=mn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function kr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=me.updateQueue,n===null&&(n=Fc(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function Hg(){return mn().memoizedState}function Vc(e,n,a,r){var u=Qn();me.flags|=e,u.memoizedState=kr(1|n,{destroy:void 0},a,r===void 0?null:r)}function kc(e,n,a,r){var u=mn();r=r===void 0?null:r;var f=u.memoizedState.inst;Ke!==null&&r!==null&&Sh(r,Ke.memoizedState.deps)?u.memoizedState=kr(n,f,a,r):(me.flags|=e,u.memoizedState=kr(1|n,f,a,r))}function Gg(e,n){Vc(8390656,8,e,n)}function Nh(e,n){kc(2048,8,e,n)}function lM(e){me.flags|=4;var n=me.updateQueue;if(n===null)n=Fc(),me.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function Vg(e){var n=mn().memoizedState;return lM({ref:n,nextImpl:e}),function(){if((Be&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function kg(e,n){return kc(4,2,e,n)}function jg(e,n){return kc(4,4,e,n)}function Xg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function qg(e,n,a){a=a!=null?a.concat([e]):null,kc(4,4,Xg.bind(null,n,e),a)}function Uh(){}function Yg(e,n){var a=mn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Sh(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function Wg(e,n){var a=mn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Sh(n,r[1]))return r[0];if(r=e(),Qs){Mn(!0);try{e()}finally{Mn(!1)}}return a.memoizedState=[r,n],r}function Lh(e,n,a){return a===void 0||(Da&1073741824)!==0&&(Re&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=av(),me.lanes|=e,fs|=e,a)}function Zg(e,n,a,r){return mi(a,n)?a:ss.current!==null?(e=Lh(e,a,r),mi(e,n)||(yn=!0),e):(Da&106)===0||(Da&1073741824)!==0&&(Re&261930)===0?(yn=!0,e.memoizedState=a):(e=av(),me.lanes|=e,fs|=e,n)}function Kg(e,n,a,r,u){var f=kt.p;kt.p=f!==0&&8>f?f:8;var y=bt.T,A={};A.types=y!==null?y.types:null,bt.T=A,Ph(e,!1,n,a);try{var I=u(),K=bt.S;if(K!==null&&K(A,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var rt=iM(I,r);dl(e,n,rt,xi(e))}else dl(e,n,r,xi(e))}catch(_t){dl(e,n,{then:function(){},status:"rejected",reason:_t},xi())}finally{kt.p=f,y!==null&&A.types!==null&&(y.types=A.types),bt.T=y}}function cM(){}function Oh(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=Qg(e).queue;Kg(e,u,n,F,a===null?cM:function(){return Jg(e),a(r)})}function Qg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:F,baseState:F,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:F},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Jg(e){var n=Qg(e);n.next===null&&(n=e.alternate.memoizedState),dl(e,n.next.queue,{},xi())}function zh(){return zn(lo)}function $g(){return mn().memoizedState}function t_(){return mn().memoizedState}function uM(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=xi();e=is(a);var r=as(n,e,a);r!==null&&(ci(r,n,a),ol(r,n,a)),n={cache:ch()},e.payload=n;return}n=n.return}}function fM(e,n,a){var r=xi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},jc(e)?n_(n,a):(a=th(e,n,a,r),a!==null&&(ci(a,e,r),i_(a,n,r)))}function e_(e,n,a){var r=xi();dl(e,n,a,r)}function dl(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(jc(e))n_(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var y=n.lastRenderedState,A=f(y,a);if(u.hasEagerState=!0,u.eagerState=A,mi(A,y))return Sc(e,n,u,0),$e===null&&xc(),!1}catch{}if(a=th(e,n,u,r),a!==null)return ci(a,e,r),i_(a,n,r),!0}return!1}function Ph(e,n,a,r){if(r={lane:2,revertLane:Ad(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},jc(e)){if(n)throw Error(s(479))}else n=th(e,a,r,2),n!==null&&ci(n,e,2)}function jc(e){var n=e.alternate;return e===me||n!==null&&n===me}function n_(e,n){Gr=Ic=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function i_(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,$(e,a)}}var Xc={readContext:zn,use:Hc,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useLayoutEffect:hn,useInsertionEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useSyncExternalStore:hn,useId:hn,useHostTransitionStatus:hn,useFormState:hn,useActionState:hn,useOptimistic:hn,useMemoCache:hn,useCacheRefresh:hn,useEffectEvent:hn},a_={readContext:zn,use:Hc,useCallback:function(e,n){return Qn().memoizedState=[e,n===void 0?null:n],e},useContext:zn,useEffect:Gg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Vc(4194308,4,Xg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Vc(4194308,4,e,n)},useInsertionEffect:function(e,n){Vc(4,2,e,n)},useMemo:function(e,n){var a=Qn();n=n===void 0?null:n;var r=e();if(Qs){Mn(!0);try{e()}finally{Mn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Qn();if(a!==void 0){var u=a(n);if(Qs){Mn(!0);try{a(n)}finally{Mn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=fM.bind(null,me,e),[r.memoizedState,e]},useRef:function(e){var n=Qn();return e={current:e},n.memoizedState=e},useState:function(e){e=Ch(e);var n=e.queue,a=e_.bind(null,me,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Uh,useDeferredValue:function(e,n){var a=Qn();return Lh(a,e,n)},useTransition:function(){var e=Ch(!1);return e=Kg.bind(null,me,e.queue,!0,!1),Qn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=me,u=Qn();if(Me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),$e===null)throw Error(s(349));(Re&127)!==0||Tg(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Gg(wg.bind(null,r,f,e),[e]),r.flags|=2048,kr(9,{destroy:void 0},Ag.bind(null,r,f,a,n),null),a},useId:function(){var e=Qn(),n=$e.identifierPrefix;if(Me){var a=na,r=ea;a=(r&~(1<<32-jn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Bc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=aM++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:zh,useFormState:Pg,useActionState:Pg,useOptimistic:function(e){var n=Qn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Ph.bind(null,me,!0,a),a.dispatch=n,[e,n]},useMemoCache:Ah,useCacheRefresh:function(){return Qn().memoizedState=uM.bind(null,me)},useEffectEvent:function(e){var n=Qn(),a={impl:e};return n.memoizedState=a,function(){if((Be&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},s_={readContext:zn,use:Hc,useCallback:Yg,useContext:zn,useEffect:Nh,useImperativeHandle:qg,useInsertionEffect:kg,useLayoutEffect:jg,useMemo:Wg,useReducer:Gc,useRef:Hg,useState:function(){return Gc(Na)},useDebugValue:Uh,useDeferredValue:function(e,n){var a=mn();return Zg(a,Ke.memoizedState,e,n)},useTransition:function(){var e=Gc(Na)[0],n=mn().memoizedState;return[typeof e=="boolean"?e:hl(e),n]},useSyncExternalStore:bg,useId:$g,useHostTransitionStatus:zh,useFormState:Ig,useActionState:Ig,useOptimistic:function(e,n){var a=mn();return Dg(a,Ke,e,n)},useMemoCache:Ah,useCacheRefresh:t_,useEffectEvent:Vg},hM={readContext:zn,use:Hc,useCallback:Yg,useContext:zn,useEffect:Nh,useImperativeHandle:qg,useInsertionEffect:kg,useLayoutEffect:jg,useMemo:Wg,useReducer:Rh,useRef:Hg,useState:function(){return Rh(Na)},useDebugValue:Uh,useDeferredValue:function(e,n){var a=mn();return Ke===null?Lh(a,e,n):Zg(a,Ke.memoizedState,e,n)},useTransition:function(){var e=Rh(Na)[0],n=mn().memoizedState;return[typeof e=="boolean"?e:hl(e),n]},useSyncExternalStore:bg,useId:$g,useHostTransitionStatus:zh,useFormState:Fg,useActionState:Fg,useOptimistic:function(e,n){var a=mn();return Ke!==null?Dg(a,Ke,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ah,useCacheRefresh:t_,useEffectEvent:Vg};function Ih(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:z({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Bh={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=xi(),u=is(r);u.payload=n,a!=null&&(u.callback=a),n=as(e,u,r),n!==null&&(ci(n,e,r),ol(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=xi(),u=is(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=as(e,u,r),n!==null&&(ci(n,e,r),ol(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=xi(),r=is(a);r.tag=2,n!=null&&(r.callback=n),n=as(e,r,a),n!==null&&(ci(n,e,a),ol(n,e,a))}};function r_(e,n,a,r,u,f,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,y):n.prototype&&n.prototype.isPureReactComponent?!$o(a,r)||!$o(u,f):!0}function o_(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&Bh.enqueueReplaceState(n,n.state,null)}function Js(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=z({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function l_(e){yc(e)}function c_(e){console.error(e)}function u_(e){yc(e)}function qc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function f_(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Fh(e,n,a){return a=is(a),a.tag=3,a.payload={element:null},a.callback=function(){qc(e,n)},a}function h_(e){return e=is(e),e.tag=3,e}function d_(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;e.payload=function(){return u(f)},e.callback=function(){f_(n,a,r)}}var y=a.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){f_(n,a,r),typeof u!="function"&&(hs===null?hs=new Set([this]):hs.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function dM(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&js(n,a,u,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return qn===null?du():a.alternate===null&&dn===0&&(dn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===Uc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Ed(e,r,u)),!1;case 22:return a.flags|=65536,r===Uc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Ed(e,r,u)),!1}throw Error(s(435,a.tag))}return Ed(e,r,u),du(),!1}if(Me)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==sh&&(e=Error(s(422),{cause:r}),nl(Ri(e,a)))):(r!==sh&&(n=Error(s(423),{cause:r}),nl(Ri(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=Ri(r,a),u=Fh(e.stateNode,r,u),mh(e,u),dn!==4&&(dn=2)),!1;var f=Error(s(520),{cause:r});if(f=Ri(f,a),Sl===null?Sl=[f]:Sl.push(f),dn!==4&&(dn=2),n===null)return!0;r=Ri(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Fh(a.stateNode,r,e),mh(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(hs===null||!hs.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=h_(u),d_(u,e,a,r),mh(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Hh=Error(s(461)),yn=!1;function bn(e,n,a,r){n.child=e===null?_g(n,null,a,r):Ks(n,e.child,a,r)}function p_(e,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var y={};for(var A in r)A!=="ref"&&(y[A]=r[A])}else y=r;return Xs(n),r=Mh(e,n,a,y,f,u),A=Eh(),e!==null&&!yn?(bh(e,n,u),Ua(e,n,u)):(Me&&A&&Tc(n),n.flags|=1,bn(e,n,r,u),n.child)}function m_(e,n,a,r,u){if(e===null){var f=a.type;return typeof f=="function"&&!eh(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,g_(e,n,f,r,u)):(e=Ec(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Wh(e,u)){var y=f.memoizedProps;if(a=a.compare,a=a!==null?a:$o,a(y,r)&&e.ref===n.ref)return Ua(e,n,u)}return n.flags|=1,e=Aa(f,r),e.ref=n.ref,e.return=n,n.child=e}function g_(e,n,a,r,u){if(e!==null){var f=e.memoizedProps;if($o(f,r)&&e.ref===n.ref)if(yn=!1,n.pendingProps=r=f,Wh(e,u))(e.flags&131072)!==0&&(yn=!0);else return n.lanes=e.lanes,Ua(e,n,u)}return Gh(e,n,a,r,u)}function __(e,n,a,r){var u=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return v_(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Dc(n,f!==null?f.cachePool:null),f!==null?xg(n,f):_h(),Sg(n);else return r=n.lanes=536870912,v_(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Dc(n,f.cachePool),xg(n,f),os(),n.memoizedState=null):(e!==null&&Dc(n,null),_h(),os());return bn(e,n,u,a),n.child}function pl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function v_(e,n,a,r,u){var f=fh();return f=f===null?null:{parent:_n._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&Dc(n,null),_h(),Sg(n),e!==null&&js(e,n,r,!0),n.childLanes=u,null}function Yc(e,n){return n=Wc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function y_(e,n,a){return Ks(n,e.child,null,a),e=Yc(n,n.pendingProps),e.flags|=2,gi(n),n.memoizedState=null,e}function pM(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Me){if(r.mode==="hidden")return e=Yc(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},pl(null,e);if(yh(n),(e=nn)?(e=Xv(e,Ni),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Qa!==null?{id:ea,overflow:na}:null,retryLane:536870912,hydrationErrors:null},a=ng(e),a.return=n,n.child=a,Cn=n,nn=null)):e=null,e===null)throw $a(n);return n.lanes=536870912,null}return Yc(n,r)}var f=e.memoizedState;if(f!==null){var y=f.dehydrated;if(yh(n),u)if(n.flags&256)n.flags&=-257,n=y_(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(yn||js(e,n,a,!1),u=(a&e.childLanes)!==0,yn||u){if(ss.current===null){if(r=$e,r!==null&&(y=ct(r,a),y!==0&&y!==f.retryLane))throw f.retryLane=y,Hs(e,y),ci(r,e,y),Hh;du()}n=y_(e,n,a)}else e=f.treeContext,nn=Li(y.nextSibling),Cn=n,Me=!0,Ja=null,Ni=!1,e!==null&&sg(n,e),n=Yc(n,r),n.flags|=134221824;return n}return e=Aa(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function jr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Gh(e,n,a,r,u){return Xs(n),a=Mh(e,n,a,r,void 0,u),r=Eh(),e!==null&&!yn?(bh(e,n,u),Ua(e,n,u)):(Me&&r&&Tc(n),n.flags|=1,bn(e,n,a,u),n.child)}function x_(e,n,a,r,u,f){return Xs(n),n.updateQueue=null,a=Eg(n,r,a,u),Mg(e),r=Eh(),e!==null&&!yn?(bh(e,n,f),Ua(e,n,f)):(Me&&r&&Tc(n),n.flags|=1,bn(e,n,a,f),n.child)}function S_(e,n,a,r,u){if(Xs(n),n.stateNode===null){var f=Or,y=a.contextType;typeof y=="object"&&y!==null&&(f=zn(y)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Bh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},dh(n),y=a.contextType,f.context=typeof y=="object"&&y!==null?zn(y):Or,f.state=n.memoizedState,y=a.getDerivedStateFromProps,typeof y=="function"&&(Ih(n,a,y,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(y=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),y!==f.state&&Bh.enqueueReplaceState(f,f.state,null),cl(n,r,f,u),ll(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var A=n.memoizedProps,I=Js(a,A);f.props=I;var K=f.context,rt=a.contextType;y=Or,typeof rt=="object"&&rt!==null&&(y=zn(rt));var _t=a.getDerivedStateFromProps;rt=typeof _t=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,rt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||K!==y)&&o_(n,f,r,y),ns=!1;var W=n.memoizedState;f.state=W,cl(n,r,f,u),ll(),K=n.memoizedState,A||W!==K||ns?(typeof _t=="function"&&(Ih(n,a,_t,r),K=n.memoizedState),(I=ns||r_(n,a,I,r,W,K,y))?(rt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=K),f.props=r,f.state=K,f.context=y,r=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,ph(e,n),y=n.memoizedProps,rt=Js(a,y),f.props=rt,_t=n.pendingProps,W=f.context,K=a.contextType,I=Or,typeof K=="object"&&K!==null&&(I=zn(K)),A=a.getDerivedStateFromProps,(K=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(y!==_t||W!==I)&&o_(n,f,r,I),ns=!1,W=n.memoizedState,f.state=W,cl(n,r,f,u),ll();var at=n.memoizedState;y!==_t||W!==at||ns||e!==null&&e.dependencies!==null&&Rc(e.dependencies)?(typeof A=="function"&&(Ih(n,a,A,r),at=n.memoizedState),(rt=ns||r_(n,a,rt,r,W,at,I)||e!==null&&e.dependencies!==null&&Rc(e.dependencies))?(K||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,at,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,at,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||y===e.memoizedProps&&W===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&W===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),f.props=r,f.state=at,f.context=I,r=rt):(typeof f.componentDidUpdate!="function"||y===e.memoizedProps&&W===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&W===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,jr(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=Ks(n,e.child,null,u),n.child=Ks(n,null,a,u)):bn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Ua(e,n,u),e}function M_(e,n,a,r){return Vs(),n.flags|=256,bn(e,n,a,r),n.child}var Vh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function kh(e){return{baseLanes:e,cachePool:fg()}}function jh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=yi),e}function E_(e,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,y;if((y=f)||(y=e!==null&&e.memoizedState===null?!1:(In.current&2)!==0),y&&(u=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,e===null){if(Me){if(u?rs(n):os(),(e=nn)?(e=Xv(e,Ni),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Qa!==null?{id:ea,overflow:na}:null,retryLane:536870912,hydrationErrors:null},a=ng(e),a.return=n,n.child=a,Cn=n,nn=null)):e=null,e===null)throw $a(n);return kd(e)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(os(),u=n.mode,f=Wc({mode:"hidden",children:f},u),r=Gs(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=kh(a),r.childLanes=jh(e,y,a),n.memoizedState=Vh,pl(null,r)):(rs(n),Xh(n,f))}var A=e.memoizedState;if(A!==null){var I=A.dehydrated;if(I!==null)return mM(e,n,f,y,r,I,A,a)}return u?(os(),u=r.fallback,f=n.mode,A=e.child,I=A.sibling,r=Aa(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,I!==null?u=Aa(I,u):(u=Gs(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,pl(null,r),r=n.child,u=e.child.memoizedState,u===null?u=kh(a):(f=u.cachePool,f!==null?(A=_n._currentValue,f=f.parent!==A?{parent:A,pool:A}:f):f=fg(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=jh(e,y,a),n.memoizedState=Vh,pl(e.child,r)):(rs(n),a=e.child,e=a.sibling,a=Aa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(y=n.deletions,y===null?(n.deletions=[e],n.flags|=16):y.push(e)),n.child=a,n.memoizedState=null,a)}function Xh(e,n){return n=Wc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Wc(e,n){return e=si(22,e,null,n),e.lanes=0,e}function Zc(e,n,a){return Ks(n,e.child,null,a),e=Xh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function mM(e,n,a,r,u,f,y,A){if(a)return n.flags&256?(rs(n),n.flags&=-257,Zc(e,n,A)):n.memoizedState!==null?(os(),n.child=e.child,n.flags|=128,null):(os(),f=u.fallback,y=n.mode,u=Wc({mode:"visible",children:u.children},y),f=Gs(f,y,A,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Ks(n,e.child,null,A),u=n.child,u.memoizedState=kh(A),u.childLanes=jh(e,r,A),n.memoizedState=Vh,pl(null,u));if(rs(n),kd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,nl({value:u,source:null,stack:null})),Zc(e,n,A)}if(yn||js(e,n,A,!1),r=(A&e.childLanes)!==0,yn||r){if(ss.current!==null)return Zc(e,n,A);if(r=$e,r!==null&&(u=ct(r,A),u!==0&&u!==y.retryLane))throw y.retryLane=u,Hs(e,u),ci(r,e,u),Hh;return Vd(f)||du(),Zc(e,n,A)}return Vd(f)?(n.flags|=192,n.child=e.child,null):(e=y.treeContext,nn=Li(f.nextSibling),Cn=n,Me=!0,Ja=null,Ni=!1,e!==null&&sg(n,e),n=Xh(n,u.children),n.flags|=134221824,n)}function b_(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),wc(e.return,n,a)}function T_(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&Pc(a)===null&&(n=e),e=e.sibling}return n}function Kc(e,n,a,r,u,f){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=r,y.tail=a,y.tailMode=u,y.treeForkCount=f)}function qh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Yh(e,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var y=In.current;if(n.flags&128)return ul(n,y),null;var A=(y&2)!==0;if(A?(y=y&1|2,n.flags|=128):y&=1,ul(n,y),u==="backwards"&&e!==null?(qh(e),bn(e,n,r,a),qh(e)):bn(e,n,r,a),r=Me?el:0,!A&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&b_(e,a,n);else if(e.tag===19)b_(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=T_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,qh(n)),Kc(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&Pc(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Kc(n,!0,a,null,f,r);break;case"together":Kc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=T_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Kc(n,!1,u,a,f,r)}return n.child}function A_(e,n,a){var r=n.pendingProps;return ts(n,n.type,r.value),bn(e,n,r.children,a),n.child}function Ua(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),fs|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(js(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Aa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Aa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Wh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&Rc(e)))}function gM(e,n,a){switch(n.tag){case 3:O(n,n.stateNode.containerInfo),ts(n,_n,e.memoizedState.cache),Vs();break;case 27:case 5:it(n);break;case 4:O(n,n.stateNode.containerInfo);break;case 10:ts(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,yh(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return rs(n),n.flags|=128,null;r=js(e,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?E_(e,n,a):(rs(n),e=Ua(e,n,a),e!==null?e.sibling:null)}rs(n);break;case 19:if(n.flags&128)return Yh(e,n,a);if(u=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(js(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Yh(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ul(n,In.current),r)break;return null;case 22:return n.lanes=0,__(e,n,a,n.pendingProps);case 24:ts(n,_n,e.memoizedState.cache)}return Ua(e,n,a)}function w_(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)yn=!0;else{if(!Wh(e,a)&&(n.flags&128)===0)return yn=!1,gM(e,n,a);yn=(e.flags&131072)!==0}else yn=!1,Me&&(n.flags&1048576)!==0&&ag(n,el,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=Ws(n.elementType),n.type=e,typeof e=="function")eh(e)?(r=Js(e,r),n.tag=1,n=S_(null,n,e,r,a)):(n.tag=0,n=Gh(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===q){n.tag=11,n=p_(null,n,e,r,a);break t}else if(u===St){n.tag=14,n=m_(null,n,e,r,a);break t}else if(u===ft){n.tag=10,n.type=e,n=A_(null,n,a);break t}}throw n=At(e)||e,Error(s(306,n,""))}}return n;case 0:return Gh(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Js(r,n.pendingProps),S_(e,n,r,u,a);case 3:t:{if(O(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,ph(e,n),cl(n,r,null,a);var y=n.memoizedState;if(r=y.cache,ts(n,_n,r),r!==f.cache&&lh(n,[_n],a,!0),ll(),r=y.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=M_(e,n,r,a);break t}else if(r!==u){u=Ri(Error(s(424)),n),nl(u),n=M_(e,n,r,a);break t}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,nn=Li(e.firstChild),Cn=n,Me=!0,Ja=null,Ni=!0,a=_g(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Vs(),r===u){n=Ua(e,n,a);break t}bn(e,n,r,a)}n=n.child}return n;case 26:return jr(e,n),e===null?(a=Jv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Me||(n.stateNode=Nv(n.type,n.pendingProps,ye.current,n)):n.memoizedState=Jv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return it(n),e===null&&Me&&(r=n.stateNode=Wv(n.type,n.pendingProps,ye.current),Cn=n,Ni=!0,u=nn,ms(n.type)?(jd=u,nn=Li(r.firstChild)):nn=u),bn(e,n,n.pendingProps.children,a),jr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Me&&((u=r=nn)&&(r=uE(r,n.type,n.pendingProps,Ni),r!==null?(n.stateNode=r,Cn=n,nn=Li(r.firstChild),Ni=!1,u=!0):u=!1),u||$a(n)),it(n),u=n.type,f=n.pendingProps,y=e!==null?e.memoizedProps:null,r=f.children,zd(u,f)?r=null:y!==null&&zd(u,y)&&(n.flags|=32),n.memoizedState!==null&&(u=Mh(e,n,sM,null,null,a),lo._currentValue=u),jr(e,n),bn(e,n,r,a),n.child;case 6:return e===null&&Me&&((e=a=nn)&&(a=fE(a,n.pendingProps,Ni),a!==null?(n.stateNode=a,Cn=n,nn=null,e=!0):e=!1),e||$a(n)),null;case 13:return E_(e,n,a);case 4:return O(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Ks(n,null,r,a):bn(e,n,r,a),n.child;case 11:return p_(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,jr(e,n),bn(e,n,r,a),n.child;case 8:return bn(e,n,n.pendingProps.children,a),n.child;case 12:return bn(e,n,n.pendingProps.children,a),n.child;case 10:return A_(e,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Xs(n),u=zn(u),r=r(u),n.flags|=1,bn(e,n,r,a),n.child;case 14:return m_(e,n,n.type,n.pendingProps,a);case 15:return g_(e,n,n.type,n.pendingProps,a);case 19:return Yh(e,n,a);case 31:return pM(e,n,a);case 22:return __(e,n,a,n.pendingProps);case 24:return Xs(n),r=zn(_n),e===null?(u=fh(),u===null&&(u=$e,f=ch(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},dh(n),ts(n,_n,u)):((e.lanes&a)!==0&&(ph(e,n),cl(n,null,null,a),ll()),u=e.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ts(n,_n,r)):(r=f.cache,ts(n,_n,r),r!==u.cache&&lh(n,[_n],a,!0))),bn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:Me&&Tc(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:jr(e,n),bn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function La(e){e.flags|=4}function Zh(e,n,a,r,u){var f;if((f=(e.mode&32)!==0)&&(f=a===null?ny(n,r):ny(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(lv())e.flags|=8192;else throw Zs=Uc,hh}else e.flags&=-16777217}function R_(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!iy(n))if(lv())e.flags|=8192;else throw Zs=Uc,hh}function Qc(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?cc():536870912,e.lanes|=n,Zr|=n)}function ml(e,n){if(!Me)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function an(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function _M(e,n,a){var r=n.pendingProps;switch(ah(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(n),null;case 1:return an(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ca(_n),w(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ir(n)?La(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,rh())),an(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(La(n),f!==null?(an(n),R_(n,f)):(an(n),Zh(n,u,null,r,a))):f?f!==e.memoizedState?(La(n),an(n),R_(n,f)):(an(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&La(n),an(n),Zh(n,u,e,r,a)),null;case 27:if(ht(n),a=ye.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&La(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return an(n),n.subtreeFlags&=-33554433,null}e=Gt.current,Ir(n)?rg(n):(e=Wv(u,r,a),n.stateNode=e,La(n))}return an(n),n.subtreeFlags&=-33554433,null;case 5:if(ht(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&La(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return an(n),n.subtreeFlags&=-33554433,null}if(f=Gt.current,Ir(n))rg(n);else{var y=Al(ye.current);switch(f){case 1:f=y.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=y.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=y.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=y.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?y.createElement("select",{is:r.is}):y.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?y.createElement(u,{is:r.is}):y.createElement(u)}}f[Ot]=n,f[Yt]=r;t:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)f.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break t;for(;y.sibling===null;){if(y.return===null||y.return===n)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=f;t:switch(Fn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&La(n)}}return an(n),n.subtreeFlags&=-33554433,Zh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&La(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=ye.current,Ir(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=Cn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[Ot]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||wv(e.nodeValue,a)),e||$a(n,!0)}else e=Al(e).createTextNode(r),e[Ot]=n,n.stateNode=e}return an(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Ir(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Ot]=n}else Vs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;an(n),e=!1}else a=rh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(gi(n),n):(gi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return an(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Ir(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ot]=n}else Vs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;an(n),u=!1}else u=rh(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(gi(n),n):(gi(n),null)}return gi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Qc(n,n.updateQueue),an(n),null);case 4:return w(),e===null&&Dd(n.stateNode.containerInfo),n.flags|=67108864,an(n),null;case 10:return Ca(n.type),an(n),null;case 19:if(xh(n),r=n.memoizedState,r===null)return an(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)ml(r,!1);else{if(dn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=Pc(e),f!==null){for(n.flags|=128,ml(r,!1),e=f.updateQueue,n.updateQueue=e,Qc(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)eg(a,e),a=a.sibling;return ul(n,In.current&1|2),Me&&wa(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&X()>cu&&(n.flags|=128,u=!0,ml(r,!1),n.lanes=4194304)}else{if(!u)if(e=Pc(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Qc(n,e),ml(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Me)return an(n),null}else 2*X()-r.renderingStartTime>cu&&a!==536870912&&(n.flags|=128,u=!0,ml(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){e=r.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=X(),e.sibling=null,f=In.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Me?ul(n,f):(a=f,ae(Pn,n),ae(In,a),qn===null&&(qn=n)),Me&&wa(n,r.treeForkCount),e}return an(n),null;case 22:case 23:return gi(n),vh(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(an(n),n.subtreeFlags&6&&(n.flags|=8192)):an(n),a=n.updateQueue,a!==null&&Qc(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&Ut(Ys),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ca(_n),an(n),null;case 25:return null;case 30:return n.flags|=33554432,an(n),null}throw Error(s(156,n.tag))}function vM(e,n){switch(ah(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ca(_n),w(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return ht(n),null;case 31:if(n.memoizedState!==null){if(gi(n),n.alternate===null)throw Error(s(340));Vs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(gi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Vs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return xh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return w(),null;case 10:return Ca(n.type),null;case 22:case 23:return gi(n),vh(),e!==null&&Ut(Ys),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ca(_n),null;case 25:return null;default:return null}}function C_(e,n){switch(ah(n),n.tag){case 3:Ca(_n),w();break;case 26:case 27:case 5:ht(n);break;case 4:w();break;case 31:n.memoizedState!==null&&gi(n);break;case 13:gi(n);break;case 19:xh(n);break;case 10:Ca(n.type);break;case 22:case 23:gi(n),vh(),e!==null&&Ut(Ys);break;case 24:Ca(_n)}}function gl(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var f=a.create,y=a.inst;r=f(),y.destroy=r}a=a.next}while(a!==u)}}catch(A){je(n,n.return,A)}}function ls(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&e)===e){var y=r.inst,A=y.destroy;if(A!==void 0){y.destroy=void 0,u=n;var I=a,K=A;try{K()}catch(rt){je(u,I,rt)}}}r=r.next}while(r!==f)}}catch(rt){je(n,n.return,rt)}}function D_(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{yg(n,a)}catch(r){je(e,e.return,r)}}}function N_(e,n,a){a.props=Js(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){je(e,n,r)}}function ia(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var u=e.stateNode,f=ba(e.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Bv(f)),r=u.ref;break;case 7:if(e.stateNode===null){var y=new Si(e);m(e.child,!1,lE,y,void 0,void 0),e.stateNode=y}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(A){je(e,n,A)}}function Bn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){je(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){je(e,n,u)}else a.current=null}function Jc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)jv(e.stateNode,n[a])}function U_(e){for(var n=e.return;n!==null&&(Qh(n)&&jv(e.stateNode,n.stateNode),!Kh(n));)n=n.return}function _l(e){for(var n=e.return;n!==null&&(Qh(n)&&cE(e.stateNode,n.stateNode),!Kh(n));)n=n.return}function Kh(e){return e.tag===5||e.tag===3||e.tag===27}function Qh(e){return e&&e.tag===7&&e.stateNode!==null}function Jh(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){je(e,e.return,u)}}function $h(e,n,a){try{var r=e.stateNode;jM(r,e.type,a,n),r[Yt]=n}catch(u){je(e,e.return,u)}}function L_(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ms(e.type)||e.tag===4}function td(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||L_(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ms(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ed(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ta)),Jc(e,r),Le=!0;else if(u!==4&&(u===27&&(Jc(e,r),r=null,ms(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(ed(e,n,a,r),e=e.sibling;e!==null;)ed(e,n,a,r),e=e.sibling}function $c(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Jc(e,r),Le=!0;else if(u!==4&&(u===27&&(Jc(e,r),r=null,ms(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for($c(e,n,a,r),e=e.sibling;e!==null;)$c(e,n,a,r),e=e.sibling}function O_(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Fn(n,r,a),n[Ot]=e,n[Yt]=a}catch(f){je(e,e.return,f)}}var tu=!1,_i=null;function z_(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(tu=!0)}var aa=null;function P_(){var e=aa;return aa=null,e}var ri=0;function Xr(e,n,a,r,u){return ri=0,I_(e.child,n,a,r,u)}function I_(e,n,a,r,u){for(var f=!1;e!==null;){if(e.tag===5){var y=e.stateNode;if(r!==null){var A=Bd(y);r.push(A),A.view&&(f=!0)}else f||Bd(y).view&&(f=!0);tu=!0,Pv(y,ri===0?n:n+"_"+ri,a),ri++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||I_(e.child,n,a,r,u)&&(f=!0));e=e.sibling}return f}function sa(e,n){for(;e!==null;)e.tag===5?Iv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||sa(e.child,n)),e=e.sibling}function eu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(eu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ta(n.default,n.share),n!=="none"&&(Xr(e,a,n,null,!1)||sa(e.child,!1))}e=e.sibling}}function nd(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,u=ba(r,a),f=Ta(r.default,a.paired?r.share:r.enter);f!=="none"?Xr(e,u,f,null,!1)?(eu(e),a.paired||n||$r(e,r.onEnter)):sa(e.child,!1):eu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)nd(e,n),e=e.sibling;else eu(e)}function id(e){if(_i!==null&&_i.size!==0){var n=_i;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=Ta(a.default,a.share);if(f!=="none"&&(Xr(e,r,f,null,!1)?(f=e.stateNode,u.paired=f,f.paired=u,$r(e,a.onShare)):sa(e.child,!1)),n.delete(r),n.size===0)break}}}id(e)}e=e.sibling}}}function ad(e){if(e.tag===30){var n=e.memoizedProps,a=ba(n,e.stateNode),r=_i!==null?_i.get(a):void 0,u=Ta(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Xr(e,a,u,null,!1)?r!==void 0?(u=e.stateNode,r.paired=u,u.paired=r,_i.delete(a),$r(e,n.onShare)):$r(e,n.onExit):sa(e.child,!1)),_i!==null&&id(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ad(e),e=e.sibling;else _i!==null&&id(e)}function B_(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ba(n,e.stateNode);n=Ta(n.default,n.update),e.flags&=-5,n!=="none"&&Xr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&B_(e);e=e.sibling}}function sd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,sa(e.child,!1))}sd(e)}e=e.sibling}}function nu(e){if(e.tag===30)e.stateNode.paired=null,sa(e.child,!1),sd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)nu(e),e=e.sibling;else sd(e)}function F_(e){for(e=e.child;e!==null;)e.tag===30?sa(e.child,!1):(e.subtreeFlags&33554432)!==0&&F_(e),e=e.sibling}function rd(e,n,a,r,u,f,y){for(var A=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(f!==null&&ri<f.length){var K=f[ri],rt=Bd(I);(K.view||rt.view)&&(A=!0);var _t;if(_t=(e.flags&4)===0)if(rt.clip)_t=!0;else{_t=K.rect;var W=rt.rect;_t=_t.y!==W.y||_t.x!==W.x||_t.height!==W.height||_t.width!==W.width}_t&&(e.flags|=4),rt.abs?rt=!K.abs:(K=K.rect,rt=rt.rect,rt=K.height!==rt.height||K.width!==rt.width),rt&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Pv(I,ri===0?a:a+"_"+ri,u),A&&(e.flags&4)!==0||(aa===null&&(aa=[]),aa.push(I,ri===0?r:r+"_"+ri,n.memoizedProps)),ri++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&y?e.flags|=n.flags&32:rd(e,n.child,a,r,u,f,y)&&(A=!0));n=n.sibling}return A}function H_(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,u=ba(a,r),f=Ta(a.default,a.update),y;y=e.memoizedState,e.memoizedState=null,r=e;var A=e.child;ri=0,u=rd(r,A,u,u,f,y,!1),(e.flags&4)!==0&&u&&$r(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&H_(e);e=e.sibling}}var Dn=!1,Ve=!1,ra=!1,od=!1,G_=typeof WeakSet=="function"?WeakSet:Set,Nn=null,oa=!1,vl=!1,iu=!1,ld=!1;function yM(e,n,a){if(e=e.containerInfo,Ld=co,e=X0(e),Wf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,y=u.focusNode;u=u.focusOffset;try{r.nodeType,y.nodeType}catch{r=null;break t}var A=0,I=-1,K=-1,rt=0,_t=0,W=e,at=null;e:for(;;){for(var Pt;W!==r||f!==0&&W.nodeType!==3||(I=A+f),W!==y||u!==0&&W.nodeType!==3||(K=A+u),W.nodeType===3&&(A+=W.nodeValue.length),(Pt=W.firstChild)!==null;)at=W,W=Pt;for(;;){if(W===e)break e;if(at===r&&++rt===f&&(I=A),at===y&&++_t===u&&(K=A),(Pt=W.nextSibling)!==null)break;W=at,at=W.parentNode}W=Pt}r=I===-1||K===-1?null:{start:I,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(Od={focusedElem:e,selectionRange:r},co=!1,a=(a&335544064)===a,Nn=n,n=a?9270:1024;Nn!==null;){if(e=Nn,a&&(r=e.deletions,r!==null))for(f=0;f<r.length;f++)a&&ad(r[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&z_(e),au(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&ad(r),au(a);continue}else if(r!==null&&r.memoizedState!==null){a&&z_(e),au(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Nn=r):(a&&B_(e),au(a))}}_i=null}function au(e){for(;Nn!==null;){var n=Nn,a=e,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var y=Js(n.type,u);a=f.getSnapshotBeforeUpdate(y,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(A){je(n,n.return,A)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Gd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Gd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ba(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=Ta(u.default,u.update),u!=="none"&&Xr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Nn=r;break}Nn=n.return}}function V_(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:la(e,a),r&4&&gl(5,a);break;case 1:if(la(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(y){je(a,a.return,y)}else{var u=Js(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(y){je(a,a.return,y)}}r&64&&D_(a),r&512&&ia(a,a.return);break;case 3:if(la(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{yg(e,n)}catch(y){je(a,a.return,y)}}break;case 27:n===null&&r&4&&O_(a);case 26:case 5:la(e,a),n===null&&r&4&&Jh(a),r&512&&ia(a,a.return);break;case 12:la(e,a);break;case 31:la(e,a),r&4&&q_(e,a);break;case 13:la(e,a),r&4&&Y_(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=NM.bind(null,a),hE(e,a))));break;case 22:if(r=a.memoizedState!==null||Dn,!r){var f=n!==null&&n.memoizedState!==null||Ve;n=Dn,u=Ve,Dn=r,(Ve=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Vi(e,a,r)):la(e,a),Dn=n,Ve=u}break;case 30:la(e,a),r&512&&ia(a,a.return);break;case 7:r&512&&ia(a,a.return);default:la(e,a)}}function cd(e,n){for(e=e.child;e!==null;)k_(e,n),e=e.sibling}function k_(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=e.stateNode,f=e.memoizedProps.style,y=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(I){je(e,e.return,I)}ud(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Le=!0}catch(I){je(e,e.return,I)}break;case 18:try{var A=e.stateNode;n?zv(A,!0):zv(e.stateNode,!1)}catch(I){je(e,e.return,I)}break;case 22:case 23:e.memoizedState===null&&cd(e,n);break;default:cd(e,n)}}function ud(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,r=n;switch(a.tag){case 4:k_(a,r);break t;case 22:a.memoizedState===null&&ud(a,r);break t;default:ud(a,r)}}e=e.sibling}}function j_(e){var n=e.alternate;n!==null&&(e.alternate=null,j_(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ne(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var on=null,oi=!1;function Hi(e,n,a){for(a=a.child;a!==null;)X_(e,n,a),a=a.sibling}function X_(e,n,a){if(ln&&typeof ln.onCommitFiberUnmount=="function")try{ln.onCommitFiberUnmount(we,a)}catch{}switch(a.tag){case 26:Ve||Bn(a,n),Hi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ve&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ve||Bn(a,n),_l(a);var r=on,u=oi;ms(a.type)&&(on=a.stateNode,oi=!1),Hi(e,n,a),Zv(a.stateNode,a.type,a.memoizedProps),on=r,oi=u;break;case 5:Ve||Bn(a,n),_l(a);case 6:if(a.tag===6&&_l(a),r=on,u=oi,on=null,Hi(e,n,a),on=r,oi=u,on!==null)if(oi)try{(on.nodeType===9?on.body:on.nodeName==="HTML"?on.ownerDocument.body:on).removeChild(a.stateNode),Le=!0}catch(f){je(a,n,f)}else try{on.removeChild(a.stateNode),Le=!0}catch(f){je(a,n,f)}break;case 18:on!==null&&(oi?(e=on,Ov(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),uo(e)):Ov(on,a.stateNode));break;case 4:r=on,u=oi,on=a.stateNode.containerInfo,oi=!0,Hi(e,n,a),on=r,oi=u;break;case 0:case 11:case 14:case 15:ls(2,a,n),Ve||ls(4,a,n),Hi(e,n,a);break;case 1:Ve||(Bn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&N_(a,n,r)),Hi(e,n,a);break;case 21:Hi(e,n,a);break;case 22:Ve=(r=Ve)||a.memoizedState!==null,Hi(e,n,a),Ve=r;break;case 30:Bn(a,n),Hi(e,n,a);break;case 7:Ve||Bn(a,n),Hi(e,n,a);break;default:Hi(e,n,a)}}function q_(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{uo(e)}catch(a){je(n,n.return,a)}}}function Y_(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{uo(e)}catch(a){je(n,n.return,a)}}function xM(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new G_),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new G_),n;default:throw Error(s(435,e.tag))}}function su(e,n){var a=xM(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=UM.bind(null,e,r);r.then(u,u)}})}function Jn(e,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],y=e,A=n,I=A;t:for(;I!==null;){switch(I.tag){case 27:if(ms(I.type)){on=I.stateNode,oi=!1;break t}break;case 5:on=I.stateNode,oi=!1;break t;case 3:case 4:on=I.stateNode.containerInfo,oi=!0;break t}I=I.return}if(on===null)throw Error(s(160));X_(y,A,f),on=null,oi=!1,y=f.alternate,y!==null&&(y.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)W_(n,e,a),n=n.sibling}var Gi=null;function W_(e,n,a){var r=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var y=r[f];y.ref.impl=y.nextImpl}Jn(n,e,a),$n(e),u&4&&(ls(3,e,e.return),gl(3,e),ls(5,e,e.return));break;case 1:Jn(n,e,a),$n(e),u&512&&(Ve||r===null||Bn(r,r.return)),u&64&&Dn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Gi,Jn(n,e,a),$n(e),u&512&&(Ve||r===null||Bn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Dn)e.stateNode=Nv(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Pe]||r[Ot]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Fn(r,n,a),r[Ot]=e,Ue(r),n=r;break t;case"link":if(f=ey("link","href",u).get(n+(a.href||""))){for(y=0;y<f.length;y++)if(r=f[y],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(y,1);break e}}r=u.createElement(n),Fn(r,n,a),u.head.appendChild(r);break;case"meta":if(f=ey("meta","content",u).get(n+(a.content||""))){for(y=0;y<f.length;y++)if(r=f[y],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(y,1);break e}}r=u.createElement(n),Fn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ot]=e,Ue(r),n=r}e.stateNode=n}else Dn||Wd(f,e.type,e.stateNode);else e.stateNode=ty(f,a,e.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Ve||n.parentNode.removeChild(n)):u.count--,a===null?Dn||Wd(f,e.type,e.stateNode):ty(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&$h(e,e.memoizedProps,r.memoizedProps);break;case 27:Jn(n,e,a),$n(e),u&512&&(Ve||r===null||Bn(r,r.return)),r!==null&&u&4&&$h(e,e.memoizedProps,r.memoizedProps);break;case 5:if(f=ra,ra=!1,Jn(n,e,a),ra=f,$n(e),u&512&&(Ve||r===null||Bn(r,r.return)),e.flags&32){n=e.stateNode;try{wr(n,""),Le=!0}catch(rt){je(e,e.return,rt)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,$h(e,n,r!==null?r.memoizedProps:n)),u&1024&&(od=!0);break;case 6:if(Jn(n,e,a),$n(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,Le=!0}catch(rt){je(e,e.return,rt)}}break;case 3:if(Le=!1,xu=null,f=Gi,Gi=wl(n.containerInfo),Jn(n,e,a),Gi=f,$n(e),u&4&&r!==null&&r.memoizedState.isDehydrated)try{uo(n.containerInfo)}catch(rt){je(e,e.return,rt)}od&&(od=!1,Z_(e)),Le=!1;break;case 4:u=ra,ra=Dn,r=m0(),f=Gi,Gi=wl(e.stateNode.containerInfo),Jn(n,e,a),$n(e),Gi=f,Le&&vl&&(iu=!0),Le=r,ra=u;break;case 12:Jn(n,e,a),$n(e);break;case 31:Jn(n,e,a),$n(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,su(e,n)));break;case 13:Jn(n,e,a),$n(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(lu=X()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,su(e,n)));break;case 22:f=e.memoizedState!==null,y=r!==null&&r.memoizedState!==null;var A=Dn,I=Ve,K=ra;Dn=A||f,ra=K||f,Ve=I||y,Jn(n,e,a),Ve=I,ra=K,Dn=A,$n(e),u&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||y||Dn||Ve||(n=y||Ve,a=Dn,r=Ve,Dn=f||Dn,Ve=n,cs(e,2),Dn=a,Ve=r),!f&&ra||cd(e,f)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,su(e,a))));break;case 19:Jn(n,e,a),$n(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,su(e,n)));break;case 30:u&512&&(Ve||r===null||Bn(r,r.return)),u=m0(),f=vl,y=(a&335544064)===a,A=e.memoizedProps,vl=y&&Ta(A.default,A.update)!=="none",Jn(n,e,a),$n(e),y&&r!==null&&Le&&(e.flags|=4),vl=f,Le=u;break;case 21:break;case 7:u&512&&(Ve||r===null||Bn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Jn(n,e,a),$n(e)}}function $n(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(L_(r)){a=r;break}r=r.return}r=null;for(var u=e.return;u!==null;){if(Qh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(Kh(u))break;u=u.return}var y=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,I=td(e);$c(e,I,A,y);break;case 5:var K=a.stateNode;a.flags&32&&(wr(K,""),a.flags&=-33);var rt=td(e);$c(e,rt,K,y);break;case 3:case 4:var _t=a.stateNode.containerInfo,W=td(e);ed(e,W,_t,y);break;default:throw Error(s(161))}}catch(at){je(e,e.return,at)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Z_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Z_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,co=!0,n.reset(),co=!1),e=e.sibling}}function qr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)K_(n,e),n=n.sibling;else H_(n)}function K_(e,n){var a=e.alternate;if(a===null)nd(e,!1);else switch(e.tag){case 3:if(ld=oa=!1,P_(),qr(n,e),!oa&&!iu){if(e=aa,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var u=e[r+1];Iv(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ld=!0}aa=null;break;case 5:qr(n,e);break;case 4:r=oa,oa=!1,qr(n,e),oa&&(iu=!0),oa=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?nd(e,!1):qr(n,e));break;case 30:r=oa,u=P_(),oa=!1,qr(n,e),oa&&(e.flags|=4);var f=e.memoizedProps,y=e.stateNode;n=ba(f,y),y=ba(a.memoizedProps,y);var A=Ta(f.default,f.update);A==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,ri=0,n=rd(e,a,n,y,A,f,!0),ri!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?($r(e,e.memoizedProps.onUpdate),aa=u):u!==null&&(u.push.apply(u,aa),aa=u),oa=(e.flags&32)!==0?!0:r;break;default:qr(n,e)}}function la(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)V_(e,n.alternate,n),n=n.sibling}function cs(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ls(4,a,a.return),cs(a,r);break;case 1:Bn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&N_(a,a.return,u),cs(a,r);break;case 27:(r&2)!==0&&Zv(a.stateNode,a.type,a.memoizedProps);case 5:Bn(a,a.return),a.tag!==5&&a.tag!==27||_l(a),cs(a,r);break;case 6:_l(a);break;case 26:Bn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ve||u.parentNode.removeChild(u),cs(a,r);break;case 22:a.memoizedState===null&&cs(a,r);break;case 30:Bn(a,a.return),cs(a,r);break;case 7:Bn(a,a.return);default:cs(a,r)}e=e.sibling}}function Vi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=e,f=n,y=f.flags,A=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Vi(u,f,a),gl(4,f);break;case 1:if(Vi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(rt){je(r,r.return,rt)}if(r=f,u=r.updateQueue,u!==null){var I=r.stateNode;try{var K=u.shared.hiddenCallbacks;if(K!==null)for(u.shared.hiddenCallbacks=null,u=0;u<K.length;u++)vg(K[u],I)}catch(rt){je(r,r.return,rt)}}A&&y&64&&D_(f),ia(f,f.return);break;case 27:(a&2)!==0&&O_(f);case 5:f.tag!==5&&f.tag!==27||U_(f),Vi(u,f,a),A&&r===null&&y&4&&Jh(f),ia(f,f.return);break;case 6:U_(f);break;case 26:I=f.stateNode,f.memoizedState!==null||I===null||Dn||Wd(wl(I.ownerDocument),f.type,I),Vi(u,f,a),A&&r===null&&y&4&&Jh(f),ia(f,f.return);break;case 12:Vi(u,f,a);break;case 31:Vi(u,f,a),A&&y&4&&q_(u,f);break;case 13:Vi(u,f,a),A&&y&4&&Y_(u,f);break;case 22:f.memoizedState===null&&Vi(u,f,a),ia(f,f.return);break;case 30:Vi(u,f,a),ia(f,f.return);break;case 7:ia(f,f.return);default:Vi(u,f,a)}n=n.sibling}}function fd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&il(a))}function hd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&il(e))}function Ui(e,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Q_(e,n,a,r),n=n.sibling;else u&&F_(n)}function Q_(e,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&nu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ui(e,n,a,r),f&2048&&gl(9,n);break;case 1:Ui(e,n,a,r);break;case 3:Ui(e,n,a,r),u&&ld&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&il(f)));break;case 12:if(f&2048){Ui(e,n,a,r),f=n.stateNode;try{var y=n.memoizedProps,A=y.id,I=y.onPostCommit;typeof I=="function"&&I(A,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(K){je(n,n.return,K)}}else Ui(e,n,a,r);break;case 31:Ui(e,n,a,r);break;case 13:Ui(e,n,a,r);break;case 23:break;case 22:y=n.stateNode,A=n.alternate,n.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&nu(A),y._visibility&2?Ui(e,n,a,r):yl(e,n)):(u&&A!==null&&A.memoizedState!==null&&nu(n),y._visibility&2?Ui(e,n,a,r):(y._visibility|=2,Yr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&fd(A,n);break;case 24:Ui(e,n,a,r),f&2048&&hd(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(sa(f.child,!0),sa(n.child,!0))),Ui(e,n,a,r);break;default:Ui(e,n,a,r)}}function Yr(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,y=n,A=a,I=r,K=y.flags;switch(y.tag){case 0:case 11:case 15:Yr(f,y,A,I,u),gl(8,y);break;case 23:break;case 22:var rt=y.stateNode;y.memoizedState!==null?rt._visibility&2?Yr(f,y,A,I,u):yl(f,y):(rt._visibility|=2,Yr(f,y,A,I,u)),u&&K&2048&&fd(y.alternate,y);break;case 24:Yr(f,y,A,I,u),u&&K&2048&&hd(y.alternate,y);break;default:Yr(f,y,A,I,u)}n=n.sibling}}function yl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:yl(a,r),u&2048&&fd(r.alternate,r);break;case 24:yl(a,r),u&2048&&hd(r.alternate,r);break;default:yl(a,r)}n=n.sibling}}var $s=8192;function tr(e,n,a){if(e.subtreeFlags&$s)for(e=e.child;e!==null;)J_(e,n,a),e=e.sibling}function J_(e,n,a){switch(e.tag){case 26:tr(e,n,a),e.flags&$s&&(e.memoizedState!==null?AE(a,Gi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&sy(a,e)));break;case 5:tr(e,n,a),e.flags&$s&&(e=e.stateNode,(n&335544128)===n&&sy(a,e));break;case 3:case 4:var r=Gi;Gi=wl(e.stateNode.containerInfo),tr(e,n,a),Gi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=$s,$s=16777216,tr(e,n,a),$s=r):tr(e,n,a));break;case 30:if((e.flags&$s)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var u=e.stateNode;u.paired=null,_i===null&&(_i=new Map),_i.set(r,u)}tr(e,n,a);break;default:tr(e,n,a)}}function $_(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function xl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Nn=r,ev(r,e)}$_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)tv(e),e=e.sibling}function tv(e){switch(e.tag){case 0:case 11:case 15:xl(e),e.flags&2048&&ls(9,e,e.return);break;case 3:xl(e);break;case 12:xl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,ru(e)):xl(e);break;default:xl(e)}}function ru(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Nn=r,ev(r,e)}$_(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ls(8,n,n.return),ru(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,ru(n));break;default:ru(n)}e=e.sibling}}function ev(e,n){for(;Nn!==null;){var a=Nn;switch(a.tag){case 0:case 11:case 15:ls(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:il(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Nn=r;else t:for(a=e;Nn!==null;){r=Nn;var u=r.sibling,f=r.return;if(j_(r),r===a){Nn=null;break t}if(u!==null){u.return=f,Nn=u;break t}Nn=f}}}var SM={getCacheForType:function(e){var n=zn(_n),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return zn(_n).controller.signal}},MM=typeof WeakMap=="function"?WeakMap:Map,Be=0,$e=null,Te=null,Re=0,ke=0,vi=null,us=!1,Wr=!1,dd=!1,Oa=0,dn=0,fs=0,er=0,ou=0,yi=0,Zr=0,Sl=null,li=null,pd=!1,lu=0,nv=0,cu=1/0,uu=null,hs=null,cn=0,ki=null,nr=null,ca=0,md=0,gd=null,iv=null,Kr=null,Qr=null,Jr=null,Ml=0,fu=null;function xi(){return(Be&2)!==0&&Re!==0?Re&-Re:bt.T!==null?Ad():Dt()}function av(){if(yi===0)if((Re&536870912)===0||Me){var e=Sa;Sa<<=1,(Sa&3932160)===0&&(Sa=262144),yi=e}else yi=536870912;return e=Pn.current,e!==null&&(e.flags|=32),yi}function $r(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=Bv(ba(e.memoizedProps,a))),Qr===null&&(Qr=[]),Qr.push(n.bind(null,r))}}function ci(e,n,a){(e===$e&&(ke===2||ke===9)||e.cancelPendingCommit!==null)&&(to(e,0),ds(e,Re,yi,!1)),Is(e,a),((Be&2)===0||e!==$e)&&(e===$e&&((Be&2)===0&&(er|=a),dn===4&&ds(e,Re,yi,!1)),ua(e))}function sv(e,n,a){if((Be&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ya(e,n),u=r?TM(e,n):vd(e,n,!0),f=r;do{if(u===0){Wr&&!r&&ds(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!EM(a)){u=vd(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;t:{var A=e;u=Sl;var I=A.current.memoizedState.isDehydrated;if(I&&(to(A,y).flags|=256),y=vd(A,y,!1),y!==2&&y!==6){if(dd&&!I){A.errorRecoveryDisabledLanes|=f,er|=f,u=4;break t}f=li,li=u,f!==null&&(li===null?li=f:li.push.apply(li,f))}u=y}if(f=!1,u!==2)continue}}if(u===1){to(e,0),ds(e,n,0,!0);break}t:{switch(r=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ds(r,n,yi,!us);break t;case 2:li=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=lu+300-X(),10<u)){if(ds(r,n,yi,!us),Ps(r,0,!0)!==0)break t;ca=n,r.timeoutHandle=Id(rv.bind(null,r,a,li,uu,pd,n,yi,er,Zr,us,f,"Throttled",-0,0),u);break t}rv(r,a,li,uu,pd,n,yi,er,Zr,us,f,null,-0,0)}}break}while(!0);ua(e)}function rv(e,n,a,r,u,f,y,A,I,K,rt,_t,W,at){e.timeoutHandle=-1;var Pt=n.subtreeFlags,Wt=(f&335544064)===f;if(_t=null,(Wt||Pt&8192||(Pt&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ta},_i=null,J_(n,f,_t),Wt&&(Pt=_t,Wt=e.containerInfo,Wt=(Wt.nodeType===9?Wt:Wt.ownerDocument).__reactViewTransition,Wt!=null&&(Pt.count++,Pt.waitingForViewTransition=!0,Pt=Dl.bind(Pt),Wt.finished.then(Pt,Pt))),Pt=(f&62914560)===f?lu-X():(f&4194048)===f?nv-X():0,Pt=wE(_t,Pt),Pt!==null)){ca=f,e.cancelPendingCommit=Pt(pv.bind(null,e,n,f,a,r,u,y,A,I,K,rt,_t,null,W,at)),ds(e,f,y,!K);return}pv(e,n,f,a,r,u,y,A,I,K,rt,_t)}function EM(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!mi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ds(e,n,a,r){n=lc(e,n),n&=~ou,n&=~er,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var f=31-jn(u),y=1<<f;r[f]=-1,u&=~y}a!==0&&D(e,a,n)}function hu(){return(Be&6)===0?(El(0),!1):!0}function _d(){if(Te!==null){if(ke===0)var e=Te.return;else e=Te,Ra=ks=null,Th(e),Hr=null,rl=0,e=Te;for(;e!==null;)C_(e.alternate,e),e=e.return;Te=null}}function to(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,YM(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ca=0,_d(),$e=e,Te=a=Aa(e.current,null),Re=n,ke=0,vi=null,us=!1,Wr=Ya(e,n),dd=!1,Zr=yi=ou=er=fs=dn=0,li=Sl=null,pd=!1,Oa=lc(e,n),xc(),a}function ov(e,n){me=null,bt.H=Xc,n===Fr||n===Nc?(n=pg(),ke=3):n===hh?(n=pg(),ke=4):ke=n===Hh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,vi=n,Te===null&&(dn=1,qc(e,Ri(n,e.current)))}function lv(){var e=Pn.current;return e===null?!0:(Re&4194048)===Re?qn===null:(Re&62914560)===Re||(Re&536870912)!==0?e===qn:!1}function cv(){var e=bt.H;return bt.H=Xc,e===null?Xc:e}function uv(){var e=bt.A;return bt.A=SM,e}function du(){dn=4,us||(Re&4194048)!==Re&&Pn.current!==null||(Wr=!0),(fs&134217727)===0&&(er&134217727)===0||$e===null||ds($e,Re,yi,!1)}function vd(e,n,a){var r=Be;Be|=2;var u=cv(),f=uv();($e!==e||Re!==n)&&(uu=null,to(e,n)),n=!1;var y=dn;t:do try{if(ke!==0&&Te!==null){var A=Te,I=vi;switch(ke){case 8:_d(),y=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var K=ke;if(ke=0,vi=null,eo(e,A,I,K),a&&Wr){y=0;break t}break;default:K=ke,ke=0,vi=null,eo(e,A,I,K)}}bM(),y=dn;break}catch(rt){ov(e,rt)}while(!0);return n&&e.shellSuspendCounter++,Ra=ks=null,Be=r,bt.H=u,bt.A=f,Te===null&&($e=null,Re=0,xc()),y}function bM(){for(;Te!==null;)fv(Te)}function TM(e,n){var a=Be;Be|=2;var r=cv(),u=uv();$e!==e||Re!==n?(uu=null,cu=X()+500,to(e,n)):Wr=Ya(e,n);t:do try{if(ke!==0&&Te!==null){n=Te;var f=vi;e:switch(ke){case 1:ke=0,vi=null,eo(e,n,f,1);break;case 2:case 9:if(hg(f)){ke=0,vi=null,hv(n);break}n=function(){ke!==2&&ke!==9||$e!==e||(ke=7),ua(e)},f.then(n,n);break t;case 3:ke=7;break t;case 4:ke=5;break t;case 7:hg(f)?(ke=0,vi=null,hv(n)):(ke=0,vi=null,eo(e,n,f,7));break;case 5:var y=null;switch(Te.tag){case 26:y=Te.memoizedState;case 5:case 27:var A=Te;if(y?iy(y):A.stateNode.complete){ke=0,vi=null;var I=A.sibling;if(I!==null)Te=I;else{var K=A.return;K!==null?(Te=K,pu(K)):Te=null}break e}}ke=0,vi=null,eo(e,n,f,5);break;case 6:ke=0,vi=null,eo(e,n,f,6);break;case 8:_d(),dn=6;break t;default:throw Error(s(462))}}AM();break}catch(rt){ov(e,rt)}while(!0);return Ra=ks=null,bt.H=r,bt.A=u,Be=a,Te!==null?0:($e=null,Re=0,xc(),dn)}function AM(){for(;Te!==null&&!Ft();)fv(Te)}function fv(e){var n=w_(e.alternate,e,Oa);e.memoizedProps=e.pendingProps,n===null?pu(e):Te=n}function hv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=x_(a,n,n.pendingProps,n.type,void 0,Re);break;case 11:n=x_(a,n,n.pendingProps,n.type.render,n.ref,Re);break;case 5:Th(n);var r=n;r===Cn&&(Me?(Ac(r),r.tag===5&&r.stateNode!=null&&(nn=r.stateNode)):(Ac(r),Me=!0));default:C_(a,n),n=Te=eg(n,Oa),n=w_(a,n,Oa)}e.memoizedProps=e.pendingProps,n===null?pu(e):Te=n}function eo(e,n,a,r){Ra=ks=null,Th(n),Hr=null,rl=0;var u=n.return;try{if(dM(e,u,n,a,Re)){dn=1,qc(e,Ri(a,e.current)),Te=null;return}}catch(f){if(u!==null)throw Te=u,f;dn=1,qc(e,Ri(a,e.current)),Te=null;return}n.flags&32768?(Me||r===1?e=!0:Wr||(Re&536870912)!==0?e=!1:(us=e=!0,(r===2||r===9||r===3||r===6)&&(r=Pn.current,r!==null&&r.tag===13&&(r.flags|=16384))),dv(n,e)):pu(n)}function pu(e){var n=e;do{if((n.flags&32768)!==0){dv(n,us);return}e=n.return;var a=_M(n.alternate,n,Oa);if(a!==null){Te=a;return}if(n=n.sibling,n!==null){Te=n;return}Te=n=e}while(n!==null);dn===0&&(dn=5)}function dv(e,n){do{var a=vM(e.alternate,e);if(a!==null){a.flags&=32767,Te=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Te=e;return}Te=e=a}while(e!==null);dn=6,Te=null}function pv(e,n,a,r,u,f,y,A,I,K,rt,_t){e.cancelPendingCommit=null;do mu();while(cn!==0);if((Be&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===$e&&(Te=$e=null,Re=0),nr=n,ki=e,ca=a,gd=u,iv=r,wM(e,n,a,y,A,I,_t)}}function wM(e,n,a,r,u,f,y){var A=n.lanes|n.childLanes;if(md=A,A|=$f,Df(e,a,A,r,u,f),Qr=null,(a&335544064)===a?(Jr=eM(e),r=10262):(Jr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,LM(Rt,function(){return Md(),null})):(e.callbackNode=null,e.callbackPriority=0),tu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null,u=kt.p,kt.p=2,f=Be,Be|=4;try{yM(e,n,a)}finally{Be=f,kt.p=u,bt.T=r}}cn=1,tu?Kr=$M(y,e.containerInfo,Jr,yd,xd,CM,Sd,Md,RM):(yd(),xd(),Sd())}function RM(e){if(cn!==0){var n=ki.onRecoverableError;n(e,{componentStack:null})}}function CM(){cn===3&&(cn=0,K_(nr,ki),cn=4)}function yd(){if(cn===1){cn=0;var e=ki,n=nr,a=ca,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null;var u=kt.p;kt.p=2;var f=Be;Be|=4;try{vl=iu=!1,W_(n,e,a),a=Od;var y=X0(e.containerInfo),A=a.focusedElem,I=a.selectionRange;if(y!==A&&A&&A.ownerDocument&&j0(A.ownerDocument.documentElement,A)){if(I!==null&&Wf(A)){var K=I.start,rt=I.end;if(rt===void 0&&(rt=K),"selectionStart"in A)A.selectionStart=K,A.selectionEnd=Math.min(rt,A.value.length);else{var _t=A.ownerDocument||document,W=_t&&_t.defaultView||window;if(W.getSelection){var at=W.getSelection(),Pt=A.textContent.length,Wt=Math.min(I.start,Pt),ge=I.end===void 0?Wt:Math.min(I.end,Pt);!at.extend&&Wt>ge&&(y=ge,ge=Wt,Wt=y);var Z=k0(A,Wt),j=k0(A,ge);if(Z&&j&&(at.rangeCount!==1||at.anchorNode!==Z.node||at.anchorOffset!==Z.offset||at.focusNode!==j.node||at.focusOffset!==j.offset)){var nt=_t.createRange();nt.setStart(Z.node,Z.offset),at.removeAllRanges(),Wt>ge?(at.addRange(nt),at.extend(j.node,j.offset)):(nt.setEnd(j.node,j.offset),at.addRange(nt))}}}}for(_t=[],at=A;at=at.parentNode;)at.nodeType===1&&_t.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<_t.length;A++){var mt=_t[A];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}co=!!Ld,Od=Ld=null}finally{Be=f,kt.p=u,bt.T=r}}e.current=n,cn=2}}function xd(){if(cn===2){cn=0;var e=ki,n=nr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var r=kt.p;kt.p=2;var u=Be;Be|=4;try{V_(e,n.alternate,n)}finally{Be=u,kt.p=r,bt.T=a}}cn=3}}function Sd(){if(cn===4||cn===3){cn=0;var e=Kr;Kr=null,pe();var n=ki,a=nr,r=ca,u=iv,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?cn=5:(cn=0,nr=ki=null,mv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(hs=null),tt(r),a=a.stateNode,ln&&typeof ln.onCommitFiberRoot=="function")try{ln.onCommitFiberRoot(we,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=bt.T,f=kt.p,kt.p=2,bt.T=null;try{for(var y=n.onRecoverableError,A=0;A<u.length;A++){var I=u[A];y(I.value,{componentStack:I.stack})}}finally{bt.T=a,kt.p=f}}if(u=Qr,y=Jr,Jr=null,u!==null&&(Qr=null,y===null&&(y=[]),e!==null))for(I=0;I<u.length;I++)a=(0,u[I])(y),a!==void 0&&e.finished.finally(a);(ca&3)!==0&&mu(),ua(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===fu?Ml++:(Ml=0,fu=n):(Ml=0,fu=null),El(0)}}function mv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,il(n)))}function mu(){return Kr!==null&&(Kr.skipTransition(),Kr=null),yd(),xd(),Sd(),Md()}function Md(){if(cn!==5)return!1;var e=ki,n=md;md=0;var a=tt(ca),r=bt.T,u=kt.p;try{kt.p=32>a?32:a,bt.T=null,a=gd,gd=null;var f=ki,y=ca;if(cn=0,nr=ki=null,ca=0,(Be&6)!==0)throw Error(s(331));var A=Be;if(Be|=4,tv(f.current),Q_(f,f.current,y,a),Be=A,El(0,!1),ln&&typeof ln.onPostCommitFiberRoot=="function")try{ln.onPostCommitFiberRoot(we,f)}catch{}return!0}finally{kt.p=u,bt.T=r,mv(e,n)}}function gv(e,n,a){n=Ri(a,n),n=Fh(e.stateNode,n,2),e=as(e,n,2),e!==null&&(Is(e,2),ua(e))}function je(e,n,a){if(e.tag===3)gv(e,e,a);else for(;n!==null;){if(n.tag===3){gv(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(hs===null||!hs.has(r))){e=Ri(a,e),a=h_(2),r=as(n,a,2),r!==null&&(d_(a,r,n,e),Is(r,2),ua(r));break}}n=n.return}}function Ed(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new MM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(dd=!0,u.add(a),e=DM.bind(null,e,n,a),n.then(e,e))}function DM(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,$e===e&&(Re&a)===a&&((dn===4||dn===3&&(Re&62914560)===Re&&300>X()-lu)&&(Be&2)===0?to(e,0):ou|=a,Zr===Re&&(Zr=0)),ua(e)}function _v(e,n){n===0&&(n=cc()),e=Hs(e,n),e!==null&&(Is(e,n),ua(e))}function NM(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),_v(e,a)}function UM(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),_v(e,a)}function LM(e,n){return oe(e,n)}var no=null,io=null,bd=!1,gu=!1,Td=!1,ps=0;function ua(e){e!==io&&e.next===null&&(io===null?no=io=e:io=io.next=e),gu=!0,bd||(bd=!0,zM())}function El(e,n){if(!Td&&gu){Td=!0;do for(var a=!1,r=no;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var y=r.suspendedLanes,A=r.pingedLanes;f=(1<<31-jn(42|e)+1)-1,f&=u&~(y&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Sv(r,f))}else f=Re,f=Ps(r,r===$e?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ya(r,f)||(a=!0,Sv(r,f));r=r.next}while(a);Td=!1}}function OM(){vv()}function vv(){gu=bd=!1;var e=0;ps!==0&&qM()&&(e=ps);for(var n=X(),a=null,r=no;r!==null;){var u=r.next,f=yv(r,n);f===0?(r.next=null,a===null?no=u:a.next=u,u===null&&(io=a)):(a=r,(e!==0||(f&3)!==0)&&(gu=!0)),r=u}cn!==0&&cn!==5||El(e),ps!==0&&(ps=0)}function yv(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var y=31-jn(f),A=1<<y,I=u[y];I===-1?((A&a)===0||(A&r)!==0)&&(u[y]=Cf(A,n)):I<=n&&(e.expiredLanes|=A),f&=~A}if(n=$e,a=Re,a=Ps(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(ke===2||ke===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&$t(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ya(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&$t(r),tt(a)){case 2:case 8:a=qt;break;case 32:a=Rt;break;case 268435456:a=Kt;break;default:a=Rt}return r=xv.bind(null,e),a=oe(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&$t(r),e.callbackPriority=2,e.callbackNode=null,2}function xv(e,n){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(mu()&&e.callbackNode!==a)return null;var r=Re;return r=Ps(e,e===$e?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(sv(e,r,n),yv(e,X()),e.callbackNode!=null&&e.callbackNode===a?xv.bind(null,e):null)}function Sv(e,n){if(mu())return null;sv(e,n,!0)}function zM(){WM(function(){(Be&6)!==0?oe(zt,OM):vv()})}function Ad(){if(ps===0){var e=qs;e===0&&(e=Os,Os<<=1,(Os&261888)===0&&(Os=256)),ps=e}return ps}function Mv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:hc(e)}function PM(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=Mv((u[Yt]||null).action),y=r.submitter;y&&(n=(n=y[Yt]||null)?Mv(n.formAction):y.getAttribute("formAction"),n!==null&&(f=n,y=null));var A=new gc("action","action",null,r,u);e.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ps!==0){var I=new FormData(u,y);Oh(a,{pending:!0,data:I,method:u.method,action:f},null,I)}}else typeof f=="function"&&(A.preventDefault(),I=new FormData(u,y),Oh(a,{pending:!0,data:I,method:u.method,action:f},f,I))},currentTarget:u}]})}}for(var wd=0;wd<Jf.length;wd++){var Rd=Jf[wd],IM=Rd.toLowerCase(),BM=Rd[0].toUpperCase()+Rd.slice(1);Fi(IM,"on"+BM)}Fi(W0,"onAnimationEnd"),Fi(Z0,"onAnimationIteration"),Fi(K0,"onAnimationStart"),Fi("dblclick","onDoubleClick"),Fi("focusin","onFocus"),Fi("focusout","onBlur"),Fi(YS,"onTransitionRun"),Fi(WS,"onTransitionStart"),Fi(ZS,"onTransitionCancel"),Fi(Q0,"onTransitionEnd"),fn("onMouseEnter",["mouseout","mouseover"]),fn("onMouseLeave",["mouseout","mouseover"]),fn("onPointerEnter",["pointerout","pointerover"]),fn("onPointerLeave",["pointerout","pointerover"]),gn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),gn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),gn("onBeforeInput",["compositionend","keypress","textInput","paste"]),gn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),gn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),gn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),FM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bl));function Ev(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var y=r.length-1;0<=y;y--){var A=r[y],I=A.instance,K=A.currentTarget;if(A=A.listener,I!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=K;try{f(u)}catch(rt){yc(rt)}u.currentTarget=null,f=I}else for(y=0;y<r.length;y++){if(A=r[y],I=A.instance,K=A.currentTarget,A=A.listener,I!==f&&u.isPropagationStopped())break t;f=A,u.currentTarget=K;try{f(u)}catch(rt){yc(rt)}u.currentTarget=null,f=I}}}}function Ae(e,n){var a=n[ee];a===void 0&&(a=n[ee]=new Set);var r=e+"__bubble";a.has(r)||(bv(n,e,2,!1),a.add(r))}function Cd(e,n,a){var r=0;n&&(r|=4),bv(a,e,r,n)}var _u="_reactListening"+Math.random().toString(36).slice(2);function Dd(e){if(!e[_u]){e[_u]=!0,en.forEach(function(a){a!=="selectionchange"&&(FM.has(a)||Cd(a,!1,e),Cd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[_u]||(n[_u]=!0,Cd("selectionchange",!1,n))}}function bv(e,n,a,r){switch(dy(n)){case 2:var u=NE;break;case 8:u=UE;break;default:u=Kd}a=u.bind(null,n,a,e),u=void 0,!Bf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Nd(e,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var y=r.tag;if(y===3||y===4){var A=r.stateNode.containerInfo;if(A===u)break;if(y===4)for(y=r.return;y!==null;){var I=y.tag;if((I===3||I===4)&&y.stateNode.containerInfo===u)return;y=y.return}for(;A!==null;){if(y=Ie(A),y===null)return;if(I=y.tag,I===5||I===6||I===26||I===27){r=f=y;continue t}A=A.parentNode}}r=r.return}b0(function(){var K=f,rt=Pf(a),_t=[];t:{var W=J0.get(e);if(W!==void 0){var at=gc,Pt=e;switch(e){case"keypress":if(pc(a)===0)break t;case"keydown":case"keyup":at=ES;break;case"focusin":Pt="focus",at=Vf;break;case"focusout":Pt="blur",at=Vf;break;case"beforeblur":case"afterblur":at=Vf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=w0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=fS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=RS;break;case W0:case Z0:case K0:at=pS;break;case Q0:at=DS;break;case"scroll":case"scrollend":at=cS;break;case"wheel":at=US;break;case"copy":case"cut":case"paste":at=gS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=C0;break;case"submit":at=AS;break;case"toggle":case"beforetoggle":at=OS}var Wt=(n&4)!==0,ge=!Wt&&(e==="scroll"||e==="scrollend"),Z=Wt?W!==null?W+"Capture":null:W;Wt=[];for(var j=K,nt;j!==null;){var mt=j;if(nt=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||nt===null||Z===null||(mt=qo(j,Z),mt!=null&&Wt.push(Tl(j,mt,nt))),ge)break;j=j.return}0<Wt.length&&(W=new at(W,Pt,null,a,rt),_t.push({event:W,listeners:Wt}))}}if((n&7)===0){t:{if(at=e==="mouseover"||e==="pointerover",W=e==="mouseout"||e==="pointerout",at&&a!==zf&&(Pt=a.relatedTarget||a.fromElement)&&(Ie(Pt)||Pt[se]))break t;(W||at)&&(Pt=rt.window===rt?rt:(at=rt.ownerDocument)?at.defaultView||at.parentWindow:window,W?(at=a.relatedTarget||a.toElement,W=K,at=at?Ie(at):null,at!==null&&(ge=c(at),Wt=at.tag,at!==ge||Wt!==5&&Wt!==27&&Wt!==6)&&(at=null)):(W=null,at=K),W!==at&&(Wt=w0,mt="onMouseLeave",Z="onMouseEnter",j="mouse",(e==="pointerout"||e==="pointerover")&&(Wt=C0,mt="onPointerLeave",Z="onPointerEnter",j="pointer"),ge=W==null?Pt:En(W),nt=at==null?Pt:En(at),Pt=new Wt(mt,j+"leave",W,a,rt),Pt.target=ge,Pt.relatedTarget=nt,mt=null,Ie(rt)===K&&(Wt=new Wt(Z,j+"enter",at,a,rt),Wt.target=nt,Wt.relatedTarget=ge,mt=Wt),ge=mt,Wt=W&&at?P(W,at,HM):null,W!==null&&Tv(_t,Pt,W,Wt,!1),at!==null&&ge!==null&&Tv(_t,ge,at,Wt,!0)))}t:{if(W=K?En(K):window,at=W.nodeName&&W.nodeName.toLowerCase(),at==="select"||at==="input"&&W.type==="file")var jt=I0;else if(z0(W))if(B0)jt=jS;else{jt=VS;var Ce=GS}else at=W.nodeName,!at||at.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?K&&Of(K.elementType)&&(jt=I0):jt=kS;if(jt&&(jt=jt(e,K))){P0(_t,jt,a,rt);break t}Ce&&Ce(e,W,K)}switch(Ce=K?En(K):window,e){case"focusin":(z0(Ce)||Ce.contentEditable==="true")&&(Nr=Ce,Zf=K,tl=null);break;case"focusout":tl=Zf=Nr=null;break;case"mousedown":Kf=!0;break;case"contextmenu":case"mouseup":case"dragend":Kf=!1,q0(_t,a,rt);break;case"selectionchange":if(qS)break;case"keydown":case"keyup":q0(_t,a,rt)}var te;if(jf)t:{switch(e){case"compositionstart":var ce="onCompositionStart";break t;case"compositionend":ce="onCompositionEnd";break t;case"compositionupdate":ce="onCompositionUpdate";break t}ce=void 0}else Dr?L0(e,a)&&(ce="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ce="onCompositionStart");ce&&(D0&&a.locale!=="ko"&&(Dr||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&Dr&&(te=T0()):(Za=rt,Ff="value"in Za?Za.value:Za.textContent,Dr=!0)),Ce=vu(K,ce),0<Ce.length&&(ce=new R0(ce,e,null,a,rt),_t.push({event:ce,listeners:Ce}),te?ce.data=te:(te=O0(a),te!==null&&(ce.data=te)))),(te=PS?IS(e,a):BS(e,a))&&(ce=vu(K,"onBeforeInput"),0<ce.length&&(Ce=new R0("onBeforeInput","beforeinput",null,a,rt),_t.push({event:Ce,listeners:ce}),Ce.data=te)),PM(_t,e,K,a,rt)}Ev(_t,n)})}function Tl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function vu(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=qo(e,a),u!=null&&r.unshift(Tl(e,u,f)),u=qo(e,n),u!=null&&r.push(Tl(e,u,f))),e.tag===3)return r;e=e.return}return[]}function HM(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Tv(e,n,a,r,u){for(var f=n._reactName,y=[];a!==null&&a!==r;){var A=a,I=A.alternate,K=A.stateNode;if(A=A.tag,I!==null&&I===r)break;A!==5&&A!==26&&A!==27||K===null||(I=K,u?(K=qo(a,f),K!=null&&y.unshift(Tl(a,K,I))):u||(K=qo(a,f),K!=null&&y.push(Tl(a,K,I)))),a=a.return}y.length!==0&&e.push({event:n,listeners:y})}var GM=/\r\n?/g,VM=/\u0000|\uFFFD/g;function Av(e){return(typeof e=="string"?e:""+e).replace(GM,`
`).replace(VM,"")}function wv(e,n){return n=Av(n),Av(e)===n}function Xe(e,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||wr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&wr(e,""+r);else return;break;case"className":fc(e,"class",r);break;case"tabIndex":fc(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":fc(e,a,r);break;case"style":M0(e,r,f);return;case"data":if(n!=="object"){fc(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=hc(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Xe(e,n,"name",u.name,u,null),Xe(e,n,"formEncType",u.formEncType,u,null),Xe(e,n,"formMethod",u.formMethod,u,null),Xe(e,n,"formTarget",u.formTarget,u,null)):(Xe(e,n,"encType",u.encType,u,null),Xe(e,n,"method",u.method,u,null),Xe(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=hc(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=ta);return;case"onScroll":r!=null&&Ae("scroll",e);return;case"onScrollEnd":r!=null&&Ae("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=hc(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Ae("beforetoggle",e),Ae("toggle",e),uc(e,"popover",r);break;case"xlinkActuate":Ma(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ma(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ma(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ma(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ma(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ma(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ma(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ma(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ma(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":uc(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=oS.get(a)||a,uc(e,a,r);else return}Le=!0}function Ud(e,n,a,r,u,f){switch(a){case"style":M0(e,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")wr(e,r);else if(typeof r=="number"||typeof r=="bigint")wr(e,""+r);else return;break;case"onScroll":r!=null&&Ae("scroll",e);return;case"onScrollEnd":r!=null&&Ae("scrollend",e);return;case"onClick":r!=null&&(e.onclick=ta);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Zn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=e[Yt]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,r,u);break t}Le=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):uc(e,a,r)}return}Le=!0}function Fn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",e),Ae("load",e);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var y=a[f];if(y!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Xe(e,n,f,y,a,null)}}u&&Xe(e,n,"srcSet",a.srcSet,a,null),r&&Xe(e,n,"src",a.src,a,null);return;case"input":Ae("invalid",e);var A=f=y=u=null,I=null,K=null;for(r in a)if(a.hasOwnProperty(r)){var rt=a[r];if(rt!=null)switch(r){case"name":u=rt;break;case"type":y=rt;break;case"checked":I=rt;break;case"defaultChecked":K=rt;break;case"value":f=rt;break;case"defaultValue":A=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:Xe(e,n,r,rt,a,null)}}v0(e,f,A,I,K,y,u,!1);return;case"select":Ae("invalid",e),r=y=f=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":f=A;break;case"defaultValue":y=A;break;case"multiple":r=A;default:Xe(e,n,u,A,a,null)}n=f,a=y,e.multiple=!!r,n!=null?Ar(e,!!r,n,!1):a!=null&&Ar(e,!!r,a,!0);return;case"textarea":Ae("invalid",e),f=u=r=null;for(y in a)if(a.hasOwnProperty(y)&&(A=a[y],A!=null))switch(y){case"value":r=A;break;case"defaultValue":u=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Xe(e,n,y,A,a,null)}x0(e,r,u,f);return;case"option":for(I in a)a.hasOwnProperty(I)&&(r=a[I],r!=null)&&(I==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":Xe(e,n,I,r,a,null));return;case"dialog":Ae("beforetoggle",e),Ae("toggle",e),Ae("cancel",e),Ae("close",e);break;case"iframe":case"object":Ae("load",e);break;case"video":case"audio":for(r=0;r<bl.length;r++)Ae(bl[r],e);break;case"image":Ae("error",e),Ae("load",e);break;case"details":Ae("toggle",e);break;case"embed":case"source":case"link":Ae("error",e),Ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(r=a[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Xe(e,n,K,r,a,null)}return;default:if(Of(n)){for(rt in a)a.hasOwnProperty(rt)&&(r=a[rt],r!==void 0&&Ud(e,n,rt,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Xe(e,n,A,r,a,null))}var kM={};function jM(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,y=null,A=null,I=null,K=null,rt=null;for(at in a){var _t=a[at];if(a.hasOwnProperty(at)&&_t!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":I=_t;default:r.hasOwnProperty(at)||Xe(e,n,at,null,r,_t)}}for(var W in r){var at=r[W];if(_t=a[W],r.hasOwnProperty(W)&&(at!=null||_t!=null))switch(W){case"type":at!==_t&&(Le=!0),f=at;break;case"name":at!==_t&&(Le=!0),u=at;break;case"checked":at!==_t&&(Le=!0),K=at;break;case"defaultChecked":at!==_t&&(Le=!0),rt=at;break;case"value":at!==_t&&(Le=!0),y=at;break;case"defaultValue":at!==_t&&(Le=!0),A=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==_t&&Xe(e,n,W,at,r,_t)}}Uf(e,y,A,I,K,rt,f,u);return;case"select":at=y=A=W=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":at=I;default:r.hasOwnProperty(f)||Xe(e,n,f,null,r,I)}for(u in r)if(f=r[u],I=a[u],r.hasOwnProperty(u)&&(f!=null||I!=null))switch(u){case"value":f!==I&&(Le=!0),W=f;break;case"defaultValue":f!==I&&(Le=!0),A=f;break;case"multiple":f!==I&&(Le=!0),y=f;default:f!==I&&Xe(e,n,u,f,r,I)}n=A,a=y,r=at,W!=null?Ar(e,!!a,W,!1):!!r!=!!a&&(n!=null?Ar(e,!!a,n,!0):Ar(e,!!a,a?[]:"",!1));return;case"textarea":at=W=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Xe(e,n,A,null,r,u)}for(y in r)if(u=r[y],f=a[y],r.hasOwnProperty(y)&&(u!=null||f!=null))switch(y){case"value":u!==f&&(Le=!0),W=u;break;case"defaultValue":u!==f&&(Le=!0),at=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Xe(e,n,y,u,r,f)}y0(e,W,at);return;case"option":for(var Pt in a)W=a[Pt],a.hasOwnProperty(Pt)&&W!=null&&!r.hasOwnProperty(Pt)&&(Pt==="selected"?e.selected=!1:Xe(e,n,Pt,null,r,W));for(I in r)W=r[I],at=a[I],r.hasOwnProperty(I)&&W!==at&&(W!=null||at!=null)&&(I==="selected"?(W!==at&&(Le=!0),e.selected=W&&typeof W!="function"&&typeof W!="symbol"):Xe(e,n,I,W,r,at));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Wt in a)W=a[Wt],a.hasOwnProperty(Wt)&&W!=null&&!r.hasOwnProperty(Wt)&&Xe(e,n,Wt,null,r,W);for(K in r)if(W=r[K],at=a[K],r.hasOwnProperty(K)&&W!==at&&(W!=null||at!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:Xe(e,n,K,W,r,at)}return;default:if(Of(n)){for(var ge in a)W=a[ge],a.hasOwnProperty(ge)&&W!==void 0&&!r.hasOwnProperty(ge)&&Ud(e,n,ge,void 0,r,W);for(rt in r)W=r[rt],at=a[rt],!r.hasOwnProperty(rt)||W===at||W===void 0&&at===void 0||Ud(e,n,rt,W,r,at);return}}for(var Z in a)W=a[Z],a.hasOwnProperty(Z)&&W!=null&&!r.hasOwnProperty(Z)&&Xe(e,n,Z,null,r,W);for(_t in r)W=r[_t],at=a[_t],!r.hasOwnProperty(_t)||W===at||W==null&&at==null||Xe(e,n,_t,W,r,at)}function Rv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function XM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,y=u.initiatorType,A=u.duration;if(f&&A&&Rv(y)){for(y=0,A=u.responseEnd,r+=1;r<a.length;r++){var I=a[r],K=I.startTime;if(K>A)break;var rt=I.transferSize,_t=I.initiatorType;rt&&Rv(_t)&&(I=I.responseEnd,y+=rt*(I<A?1:(A-K)/(I-K)))}if(--r,n+=8*(f+y)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ld=null,Od=null;function Al(e){return e.nodeType===9?e:e.ownerDocument}function Cv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Dv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Nv(e,n,a,r){return a=Al(a).createElement(e),a[Ot]=r,a[Yt]=n,Fn(a,e,n),Ue(a),a}function zd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Pd=null;function qM(){var e=window.event;return e&&e.type==="popstate"?e===Pd?!1:(Pd=e,!0):(Pd=null,!1)}var Id=typeof setTimeout=="function"?setTimeout:void 0,YM=typeof clearTimeout=="function"?clearTimeout:void 0,Uv=typeof Promise=="function"?Promise:void 0,Lv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Id,WM=typeof queueMicrotask=="function"?queueMicrotask:typeof Uv<"u"?function(e){return Uv.resolve(null).then(e).catch(ZM)}:Id;function ZM(e){setTimeout(function(){throw e})}function ms(e){return e==="head"}function Ov(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),uo(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Xd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Xd(a);for(var f=a.firstChild;f;){var y=f.nextSibling,A=f.nodeName;f[Pe]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=y}}else a==="body"&&Xd(e.ownerDocument.body);a=u}while(a);uo(n)}function zv(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function Pv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Iv(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function KM(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Bd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return KM(n,a,e)}function QM(e){return e.documentElement.clientHeight}function JM(e){this.addEventListener("load",e),this.addEventListener("error",e)}function $M(e,n,a,r,u,f,y,A,I){var K=n.nodeType===9?n:n.ownerDocument;try{var rt=K.startViewTransition({update:function(){var W=K.defaultView,at=W.navigation&&W.navigation.transition,Pt=K.fonts.status;r();var Wt=[];if(Pt==="loaded"&&(QM(K),K.fonts.status==="loading"&&Wt.push(K.fonts.ready)),Pt=Wt.length,e!==null)for(var ge=e.suspenseyImages,Z=0,j=0;j<ge.length;j++){var nt=ge[j];if(!nt.complete){var mt=nt.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<W.innerHeight&&mt.left<W.innerWidth){if(Z+=ay(nt),Z>Su){Wt.length=Pt;break}nt=new Promise(JM.bind(nt)),Wt.push(nt)}}}if(0<Wt.length)return W=Promise.race([Promise.all(Wt),new Promise(function(jt){return setTimeout(jt,500)})]).then(u,u),(at?Promise.allSettled([at.finished,W]):W).then(f,f);if(u(),at)return at.finished.then(f,f);f()},types:a});K.__reactViewTransition=rt;var _t=[];return rt.ready.then(function(){for(var W=K.documentElement.getAnimations({subtree:!0}),at=0;at<W.length;at++){var Pt=W[at],Wt=Pt.effect,ge=Wt.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){_t.push(Pt),Pt=Wt.getKeyframes();for(var Z=ge=void 0,j=!0,nt=0;nt<Pt.length;nt++){var mt=Pt[nt],jt=mt.width;if(ge===void 0)ge=jt;else if(ge!==jt){j=!1;break}if(jt=mt.height,Z===void 0)Z=jt;else if(Z!==jt){j=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}j&&ge!==void 0&&Z!==void 0&&(Wt.setKeyframes(Pt),j=getComputedStyle(Wt.target,Wt.pseudoElement),j.width!==ge||j.height!==Z)&&(j=Pt[0],j.width=ge,j.height=Z,j=Pt[Pt.length-1],j.width=ge,j.height=Z,Wt.setKeyframes(Pt))}}y()},function(W){K.__reactViewTransition===rt&&(K.__reactViewTransition=null);try{typeof W=="object"&&W!==null&&W.name==="InvalidStateError"&&(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null),W!==null&&I(W)}finally{r(),u(),y()}}),rt.finished.finally(function(){for(var W=0;W<_t.length;W++)_t[W].cancel();K.__reactViewTransition===rt&&(K.__reactViewTransition=null),A()}),rt}catch{return r(),u(),y(),null}}function ir(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}ir.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},ir.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===e&&f.pseudoElement===n&&r.push(a[u])}return r},ir.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Bv(e){return{name:e,group:new ir("group",e),imagePair:new ir("image-pair",e),old:new ir("old",e),new:new ir("new",e)}}function Si(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Si.prototype.addEventListener=function(e,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Hv(f,e,n,a)===-1){var y=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(I){y.removeEventListener(e,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(u=y.removeEventListener.bind(y,e,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=ao(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:u}),m(this._fragmentFiber.child,!1,tE,e,A,r)}this._eventListeners=f}};function tE(e,n,a,r){return M(e).addEventListener(n,a,r),!1}Si.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=Hv(r,e,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=ao(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,eE,e,a,u),r.splice(n,1),f!==null&&f()}};function eE(e,n,a,r){return M(e).removeEventListener(n,a,r),!1}function ao(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Fv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Hv(e,n,a,r){if(e.length===0)return-1;r=Fv(r);for(var u=0;u<e.length;u++){var f=e[u];if(f.type===n&&f.listener===a&&Fv(f.optionsOrUseCapture)===r)return u}return-1}Si.prototype.dispatchEvent=function(e){var n=v(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,ao(f.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,ao(f.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},Si.prototype.focus=function(e){m(this._fragmentFiber.child,!0,Gv,e,void 0,void 0)};function Gv(e,n){return e.tag===6?!1:(e=M(e),dE(e,n))}Si.prototype.focusLast=function(e){var n=[];m(this._fragmentFiber.child,!0,Fd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Gv(n[a],e);a--);};function Fd(e,n){return n.push(e),!1}Si.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=M(e),e=Al(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,nE,e,void 0,void 0))};function nE(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Si.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,iE,e,void 0,void 0)};function iE(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}Si.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),m(this._fragmentFiber.child,!1,aE,e,void 0,void 0);for(var a=n=0;a<ji.length;a++){var r=ji[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):ji[n++]=r}ji.length=n}};function aE(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var ji=[],Hd=!1;function sE(e,n,a){ji.push({fragmentInstance:e,observer:n,instance:a}),Hd||(Hd=!0,pE(function(){Hd=!1;var r=ji;ji=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}Si.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,rE,e,void 0,void 0),e};function rE(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}Si.prototype.getRootNode=function(e){var n=v(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},Si.prototype.compareDocumentPosition=function(e){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Fd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=n.compareDocumentPosition(e),A=u.compareDocumentPosition(e),I=y&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&f&&y&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||f&&u===e||I||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!f&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||oE(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function oE(e,n,a,r,u){var f=Ie(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=v(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=P(a,f,B),n===null?n=!1:(m(n,!0,L,f,a),f=x,x=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=P(r,f,B),n===null?n=!1:(m(n,!0,R,f,r),f=x,U=x=null,n=f!==null)),n):!1}function Vv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Si.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,Fd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=M(r),Vv(e,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),Vv(u,a)):M(u).scrollIntoView(e),r+=a?-1:1}};function lE(e,n){return e=M(e),kv(e,n),!1}function kv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function jv(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.addEventListener(u.type,u.attachedListener,ao(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var y=0,A=0;A<ji.length;A++){var I=ji[A];(I.fragmentInstance!==n||I.observer!==f||I.instance!==e)&&(ji[y++]=I)}ji.length=y,f.observe(e)}),kv(e,n))}function cE(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.removeEventListener(u.type,u.attachedListener,ao(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?sE(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Gd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Gd(a),ne(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function uE(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Pe])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Li(e.nextSibling),e===null)break}return null}function fE(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Li(e.nextSibling),e===null))return null;return e}function Xv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Li(e.nextSibling),e===null))return null;return e}function Vd(e){return e.data==="$?"||e.data==="$~"}function kd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function hE(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Li(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var jd=null;function qv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Li(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Yv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function dE(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function pE(e){Lv(function(){Lv(function(n){return e(n)})})}function Wv(e,n,a){switch(n=Al(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Zv(e,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Xe(e,n,r,null,kM,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ta&&(e.onclick=null),ne(e)}function Xd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ne(e)}var Oi=new Map,Kv=new Set;function wl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var za=kt.d;kt.d={f:mE,r:gE,D:_E,C:vE,L:yE,m:xE,X:ME,S:SE,M:EE};function mE(){var e=za.f(),n=hu();return e||n}function gE(e){var n=Se(e);n!==null&&n.tag===5&&n.type==="form"?Jg(n):za.r(e)}var so=typeof document>"u"?null:document;function Qv(e,n,a){var r=so;if(r&&typeof n=="string"&&n){var u=Ai(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Kv.has(u)||(Kv.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Fn(n,"link",e),Ue(n),r.head.appendChild(n)))}}function _E(e){za.D(e),Qv("dns-prefetch",e,null)}function vE(e,n){za.C(e,n),Qv("preconnect",e,n)}function yE(e,n,a){za.L(e,n,a);var r=so;if(r&&e&&n){var u='link[rel="preload"][as="'+Ai(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Ai(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Ai(a.imageSizes)+'"]')):u+='[href="'+Ai(e)+'"]';var f=u;switch(n){case"style":f=ro(e);break;case"script":f=oo(e)}if(!(Oi.has(f)||(e=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Oi.set(f,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(Rl(f))||n==="script"&&r.querySelector(Cl(f))))){var y=r.createElement("link");Fn(y,"link",e),n==="style"&&(y[Ne]=!0,y.onload=y.onerror=function(){Wa(y)}),Ue(y),r.head.appendChild(y)}}}function xE(e,n){za.m(e,n);var a=so;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Ai(r)+'"][href="'+Ai(e)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=oo(e)}if(!Oi.has(f)&&(e=z({rel:"modulepreload",href:e},n),Oi.set(f,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Cl(f)))return}r=a.createElement("link"),Fn(r,"link",e),Ue(r),a.head.appendChild(r)}}}function SE(e,n,a){za.S(e,n,a);var r=so;if(r&&e){var u=di(r).hoistableStyles,f=ro(e);n=n||"default";var y=u.get(f);if(!y){var A={loading:0,preload:null};if(y=r.querySelector(Rl(f)))A.loading=5;else{e=z({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Oi.get(f))&&qd(e,a);var I=y=r.createElement("link");Ue(I),Fn(I,"link",e),I._p=new Promise(function(K,rt){I.onload=K,I.onerror=rt}),I.addEventListener("load",function(){A.loading|=1}),I.addEventListener("error",function(){A.loading|=2}),A.loading|=4,yu(y,n,r)}y={type:"stylesheet",instance:y,count:1,state:A},u.set(f,y)}}}function ME(e,n){za.X(e,n);var a=so;if(a&&e){var r=di(a).hoistableScripts,u=oo(e),f=r.get(u);f||(f=a.querySelector(Cl(u)),f||(e=z({src:e,async:!0},n),(n=Oi.get(u))&&Yd(e,n),f=a.createElement("script"),Ue(f),Fn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function EE(e,n){za.M(e,n);var a=so;if(a&&e){var r=di(a).hoistableScripts,u=oo(e),f=r.get(u);f||(f=a.querySelector(Cl(u)),f||(e=z({src:e,async:!0,type:"module"},n),(n=Oi.get(u))&&Yd(e,n),f=a.createElement("script"),Ue(f),Fn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Jv(e,n,a,r){var u=(u=ye.current)?wl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=ro(a.href),n=di(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ro(a.href);var f=di(u).hoistableStyles,y=f.get(e);if(y||(u=u.ownerDocument||u,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,y),(f=u.querySelector(Rl(e)))?f._p||(y.instance=f,y.state.loading=5):(f=Oi.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Oi.set(e,f)),bE(u,e,f,y.state))),n&&r===null)throw Error(s(528,""));return y}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=oo(a),n=di(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function ro(e){return'href="'+Ai(e)+'"'}function Rl(e){return'link[rel="stylesheet"]['+e+"]"}function $v(e){return z({},e,{"data-precedence":e.precedence,precedence:null})}function bE(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ne]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[Ne]=!0,n.onload=n.onerror=Wa.bind(null,n),Fn(n,"link",a),Ue(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function oo(e){return'[src="'+Ai(e)+'"]'}function Cl(e){return"script[async]"+e}function ty(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+Ai(a.href)+'"]');if(r)return n.instance=r,Ue(r),r;var u=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Ue(r),Fn(r,"style",u),yu(r,a.precedence,e),n.instance=r;case"stylesheet":u=ro(a.href);var f=e.querySelector(Rl(u));if(f)return n.state.loading|=4,n.instance=f,Ue(f),f;r=$v(a),(u=Oi.get(u))&&qd(r,u),f=(e.ownerDocument||e).createElement("link"),Ue(f);var y=f;return y._p=new Promise(function(A,I){y.onload=A,y.onerror=I}),Fn(f,"link",r),n.state.loading|=4,yu(f,a.precedence,e),n.instance=f;case"script":return f=oo(a.src),(u=e.querySelector(Cl(f)))?(n.instance=u,Ue(u),u):(r=a,(u=Oi.get(f))&&(r=z({},a),Yd(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),Ue(u),Fn(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,yu(r,a.precedence,e));return n.instance}function yu(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,y=0;y<r.length;y++){var A=r[y];if(A.dataset.precedence===n)f=A;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function qd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Yd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var xu=null;function ey(e,n,a){if(xu===null){var r=new Map,u=xu=new Map;u.set(a,r)}else u=xu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Pe]||f[Ot]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var y=f.getAttribute(n)||"";y=e+y;var A=r.get(y);A?A.push(f):r.set(y,[f])}}return r}function Wd(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function TE(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ny(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function iy(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ay(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function sy(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=ay(n),e.suspenseyImages.push(n)),e=RE.bind(e),n.decode().then(e,e))}function AE(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=ro(r.href),f=n.querySelector(Rl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Dl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Ue(f);return}f=n.ownerDocument||n,r=$v(r),(u=Oi.get(u))&&qd(r,u),f=f.createElement("link"),Ue(f);var y=f;y._p=new Promise(function(A,I){y.onload=A,y.onerror=I}),Fn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Dl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Su=0;function wE(e,n){return e.stylesheets&&e.count===0&&Eu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Eu(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Su===0&&(Su=62500*XM());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Eu(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Su?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function ry(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Eu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Dl(){this.count--,ry(this)}function RE(){this.imgCount--,ry(this)}var Mu=null;function Eu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Mu=new Map,n.forEach(CE,e),Mu=null,Dl.call(e))}function CE(e,n){if(!(n.state.loading&4)){var a=Mu.get(e);if(a)var r=a.get(null);else{a=new Map,Mu.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var y=u[f];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(a.set(y.dataset.precedence,y),r=y)}r&&a.set(null,r)}u=n.instance,y=u.getAttribute("data-precedence"),f=a.get(y)||r,f===r&&a.set(null,u),a.set(y,u),this.count++,r=Dl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var lo={$$typeof:ft,Provider:null,Consumer:null,_currentValue:F,_currentValue2:F,_threadCount:0};function DE(e,n,a,r,u,f,y,A,I){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Xo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xo(0),this.hiddenUpdates=Xo(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function oy(e,n,a,r,u,f,y,A,I,K,rt,_t){return e=new DE(e,n,a,y,I,K,rt,_t,A),n=1,f===!0&&(n|=24),f=si(3,null,null,n),e.current=f,f.stateNode=e,n=ch(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},dh(f),e}function ly(e){return e?(e=Or,e):Or}function cy(e,n,a,r,u,f){u=ly(u),r.context===null?r.context=u:r.pendingContext=u,r=is(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=as(e,r,n),a!==null&&(ci(a,e,n),ol(a,e,n))}function uy(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Zd(e,n){uy(e,n),(e=e.alternate)&&uy(e,n)}function fy(e){if(e.tag===13||e.tag===31){var n=Hs(e,67108864);n!==null&&ci(n,e,67108864),Zd(e,67108864)}}function hy(e){if(e.tag===13||e.tag===31){var n=xi();n=ut(n);var a=Hs(e,n);a!==null&&ci(a,e,n),Zd(e,n)}}var co=!0;function NE(e,n,a,r){var u=bt.T;bt.T=null;var f=kt.p;try{kt.p=2,Kd(e,n,a,r)}finally{kt.p=f,bt.T=u}}function UE(e,n,a,r){var u=bt.T;bt.T=null;var f=kt.p;try{kt.p=8,Kd(e,n,a,r)}finally{kt.p=f,bt.T=u}}function Kd(e,n,a,r){if(co){var u=Qd(r);if(u===null)Nd(e,n,r,bu,a),py(e,r);else if(OE(u,e,n,a,r))r.stopPropagation();else if(py(e,r),n&4&&-1<LE.indexOf(e)){for(;u!==null;){var f=Se(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var y=Ti(f.pendingLanes);if(y!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;y;){var I=1<<31-jn(y);A.entanglements[1]|=I,y&=~I}ua(f),(Be&6)===0&&(cu=X()+500,El(0))}}break;case 31:case 13:A=Hs(f,2),A!==null&&ci(A,f,2),hu(),Zd(f,2)}if(f=Qd(r),f===null&&Nd(e,n,r,bu,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Nd(e,n,r,null,a)}}function Qd(e){return e=Pf(e),Jd(e)}var bu=null;function Jd(e){if(bu=null,e=Ie(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return bu=e,null}function dy(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Nt()){case zt:return 2;case qt:return 8;case Rt:case vt:return 32;case Kt:return 268435456;default:return 32}default:return 32}}var $d=!1,gs=null,_s=null,vs=null,Nl=new Map,Ul=new Map,ys=[],LE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function py(e,n){switch(e){case"focusin":case"focusout":gs=null;break;case"dragenter":case"dragleave":_s=null;break;case"mouseover":case"mouseout":vs=null;break;case"pointerover":case"pointerout":Nl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ul.delete(n.pointerId)}}function Ll(e,n,a,r,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Se(n),n!==null&&fy(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function OE(e,n,a,r,u){switch(n){case"focusin":return gs=Ll(gs,e,n,a,r,u),!0;case"dragenter":return _s=Ll(_s,e,n,a,r,u),!0;case"mouseover":return vs=Ll(vs,e,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return Nl.set(f,Ll(Nl.get(f)||null,e,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,Ul.set(f,Ll(Ul.get(f)||null,e,n,a,r,u)),!0}return!1}function my(e){var n=Ie(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,Ht(e.priority,function(){hy(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,Ht(e.priority,function(){hy(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Tu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Qd(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);zf=r,a.target.dispatchEvent(r),zf=null}else return n=Se(a),n!==null&&fy(n),e.blockedOn=a,!1;n.shift()}return!0}function gy(e,n,a){Tu(e)&&a.delete(n)}function zE(){$d=!1,gs!==null&&Tu(gs)&&(gs=null),_s!==null&&Tu(_s)&&(_s=null),vs!==null&&Tu(vs)&&(vs=null),Nl.forEach(gy),Ul.forEach(gy)}function Au(e,n){e.blockedOn===n&&(e.blockedOn=null,$d||($d=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,zE)))}var wu=null;function _y(e){wu!==e&&(wu=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){wu===e&&(wu=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(Jd(r||a)===null)continue;break}var f=Se(a);f!==null&&(e.splice(n,3),n-=3,Oh(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function uo(e){function n(I){return Au(I,e)}gs!==null&&Au(gs,e),_s!==null&&Au(_s,e),vs!==null&&Au(vs,e),Nl.forEach(n),Ul.forEach(n);for(var a=0;a<ys.length;a++){var r=ys[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<ys.length&&(a=ys[0],a.blockedOn===null);)my(a),a.blockedOn===null&&ys.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],y=u[Yt]||null;if(typeof f=="function")y||_y(a);else if(y){var A=null;if(f&&f.hasAttribute("formAction")){if(u=f,y=f[Yt]||null)A=y.formAction;else if(Jd(u)!==null)continue}else A=y.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),_y(a)}}}function vy(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(y){return u=y})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function tp(e){this._internalRoot=e}Ru.prototype.render=tp.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=xi();cy(a,r,e,n,null,null)},Ru.prototype.unmount=tp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;cy(e.current,2,null,e,null,null),hu(),n[se]=null}};function Ru(e){this._internalRoot=e}Ru.prototype.unstable_scheduleHydration=function(e){if(e){var n=Dt();e={blockedOn:null,target:e,priority:n};for(var a=0;a<ys.length&&n!==0&&n<ys[a].priority;a++);ys.splice(a,0,e),a===0&&my(e)}};var yy=t.version;if(yy!=="19.3.1")throw Error(s(527,yy,"19.3.1"));kt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var PE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Cu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Cu.isDisabled&&Cu.supportsFiber)try{we=Cu.inject(PE),ln=Cu}catch{}}return zl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=l_,f=c_,y=u_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=oy(e,1,!1,null,null,a,r,null,u,f,y,vy),e[se]=n.current,Dd(e),new tp(n)},zl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",f=l_,y=c_,A=u_,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(y=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=oy(e,1,!0,n,a??null,r,u,I,f,y,A,vy),n.context=ly(null),a=n.current,r=xi(),r=ut(r),u=is(r),u.callback=null,as(a,u,r),a=r,n.current.lanes=a,Is(n,a),ua(n),e[se]=n.current,Dd(e),new Ru(n)},zl.version="19.3.1",zl}var Cy;function WE(){if(Cy)return ip.exports;Cy=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),ip.exports=YE(),ip.exports}var ZE=WE();const KE=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),QE=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,i,s)=>s?s.toUpperCase():i.toLowerCase()),Dy=o=>{const t=QE(o);return t.charAt(0).toUpperCase()+t.slice(1)},t1=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim(),JE=o=>{for(const t in o)if(t.startsWith("aria-")||t==="role"||t==="title")return!0};var $E={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const tb=re.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:h,...d},g)=>re.createElement("svg",{ref:g,...$E,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:t1("lucide",l),...!c&&!JE(d)&&{"aria-hidden":"true"},...d},[...h.map(([p,_])=>re.createElement(p,_)),...Array.isArray(c)?c:[c]]));const Qt=(o,t)=>{const i=re.forwardRef(({className:s,...l},c)=>re.createElement(tb,{ref:c,iconNode:t,className:t1(`lucide-${KE(Dy(o))}`,`lucide-${o}`,s),...l}));return i.displayName=Dy(o),i};const eb=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],Vm=Qt("activity",eb);const nb=[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]],ib=Qt("arrow-down-to-line",nb);const ab=[["path",{d:"m18 9-6-6-6 6",key:"kcunyi"}],["path",{d:"M12 3v14",key:"7cf3v8"}],["path",{d:"M5 21h14",key:"11awu3"}]],sb=Qt("arrow-up-from-line",ab);const rb=[["path",{d:"M2 10v3",key:"1fnikh"}],["path",{d:"M6 6v11",key:"11sgs0"}],["path",{d:"M10 3v18",key:"yhl04a"}],["path",{d:"M14 8v7",key:"3a1oy3"}],["path",{d:"M18 5v13",key:"123xd1"}],["path",{d:"M22 10v3",key:"154ddg"}]],ob=Qt("audio-lines",rb);const lb=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]],km=Qt("box",lb);const cb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],ub=Qt("camera",cb);const fb=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Po=Qt("check",fb);const hb=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],jp=Qt("chevron-down",hb);const db=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],pb=Qt("chevron-right",db);const mb=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],e1=Qt("code-xml",mb);const gb=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],_b=Qt("compass",gb);const vb=[["path",{d:"M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z",key:"1t2lqe"}],["path",{d:"M10 21.9V14L2.1 9.1",key:"o7czzq"}],["path",{d:"m10 14 11.9-6.9",key:"zm5e20"}],["path",{d:"M14 19.8v-8.1",key:"159ecu"}],["path",{d:"M18 17.5V9.4",key:"11uown"}]],yb=Qt("container",vb);const xb=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],n1=Qt("cpu",xb);const Sb=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5",key:"aqi0yr"}]],Mb=Qt("cylinder",Sb);const Eb=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],jl=Qt("download",Eb);const bb=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54",key:"1djwo0"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",key:"1tzkfa"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",key:"14pb5j"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Tb=Qt("earth",bb);const Ab=[["path",{d:"m15 15 6 6",key:"1s409w"}],["path",{d:"m15 9 6-6",key:"ko1vev"}],["path",{d:"M21 16v5h-5",key:"1ck2sf"}],["path",{d:"M21 8V3h-5",key:"1qoq8a"}],["path",{d:"M3 16v5h5",key:"1t08am"}],["path",{d:"m3 21 6-6",key:"wwnumi"}],["path",{d:"M3 8V3h5",key:"1ln10m"}],["path",{d:"M9 9 3 3",key:"v551iv"}]],wb=Qt("expand",Ab);const Rb=[["path",{d:"M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4",key:"1pf5j1"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m5 12-3 3 3 3",key:"oke12k"}],["path",{d:"m9 18 3-3-3-3",key:"112psh"}]],Cb=Qt("file-code-2",Rb);const Db=[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]],Nb=Qt("focus",Db);const Ub=[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]],i1=Qt("gauge",Ub);const Lb=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Ob=Qt("layers",Lb);const zb=[["line",{x1:"2",x2:"5",y1:"12",y2:"12",key:"bvdh0s"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12",key:"1tbv5k"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5",key:"11lu5j"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}],["circle",{cx:"12",cy:"12",r:"7",key:"fim9np"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Pb=Qt("locate-fixed",zb);const Ib=[["path",{d:"m12 15 4 4",key:"lnac28"}],["path",{d:"M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z",key:"nlhkjb"}],["path",{d:"m5 8 4 4",key:"j6kj7e"}]],Bb=Qt("magnet",Ib);const Fb=[["path",{d:"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0",key:"11u0oz"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["path",{d:"M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712",key:"q8zwxj"}]],Hb=Qt("map-pinned",Fb);const Gb=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]],a1=Qt("map",Gb);const Vb=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],kb=Qt("maximize",Vb);const jb=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],Xb=Qt("minimize",jb);const qb=[["path",{d:"M5 12h14",key:"1ays0h"}]],Yb=Qt("minus",qb);const Wb=[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z",key:"otkl63"}]],Zb=Qt("mountain",Wb);const Kb=[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]],s1=Qt("mouse-pointer-2",Kb);const Qb=[["path",{d:"M5 3v16h16",key:"1mqmf9"}],["path",{d:"m5 19 6-6",key:"jh6hbb"}],["path",{d:"m2 6 3-3 3 3",key:"tkyvxa"}],["path",{d:"m18 16 3 3-3 3",key:"1d4glt"}]],Jb=Qt("move-3d",Qb);const $b=[["path",{d:"M8 18L12 22L16 18",key:"cskvfv"}],["path",{d:"M12 2V22",key:"r89rzk"}]],tT=Qt("move-down",$b);const eT=[["path",{d:"M8 6L12 2L16 6",key:"1yvkyx"}],["path",{d:"M12 2V22",key:"r89rzk"}]],nT=Qt("move-up",eT);const iT=[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]],aT=Qt("move",iT);const sT=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85",key:"1enhxb"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152",key:"1crzgf"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}]],r1=Qt("orbit",sT);const rT=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}]],oT=Qt("panel-left",rT);const lT=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}]],cT=Qt("panel-right",lT);const uT=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],fT=Qt("pause",uT);const hT=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],dT=Qt("pencil",hT);const pT=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",key:"1v9wt8"}]],mT=Qt("plane",pT);const gT=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],_T=Qt("play",gT);const vT=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Xp=Qt("plus",vT);const yT=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],o1=Qt("radio",yT);const xT=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],ST=Qt("rotate-ccw",xT);const MT=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],l1=Qt("route",MT);const ET=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5",key:"dzhfyz"}],["path",{d:"M16.5 7.5 19 5",key:"1ltcjm"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5",key:"nfoymv"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z",key:"nv9zqy"}]],bT=Qt("satellite",ET);const TT=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],AT=Qt("save",TT);const wT=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]],RT=Qt("scan-line",wT);const CT=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]],c1=Qt("scan",CT);const DT=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],NT=Qt("settings",DT);const UT=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],LT=Qt("share-2",UT);const OT=[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]],zT=Qt("sliders-horizontal",OT);const PT=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],IT=Qt("square",PT);const BT=[["path",{d:"M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",key:"1ystz2"}],["path",{d:"M3 4v16",key:"1ph11n"}]],FT=Qt("step-forward",BT);const HT=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],GT=Qt("terminal",HT);const VT=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],bf=Qt("trash-2",VT);const kT=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Ny=Qt("triangle-alert",kT);const jT=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],XT=Qt("undo-2",jT);const qT=[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]],u1=Qt("upload",qT);const YT=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]],WT=Qt("video",YT);const ZT=[["circle",{cx:"12",cy:"4.5",r:"2.5",key:"r5ysbb"}],["path",{d:"m10.2 6.3-3.9 3.9",key:"1nzqf6"}],["circle",{cx:"4.5",cy:"12",r:"2.5",key:"jydg6v"}],["path",{d:"M7 12h10",key:"b7w52i"}],["circle",{cx:"19.5",cy:"12",r:"2.5",key:"1piiel"}],["path",{d:"m13.8 17.7 3.9-3.9",key:"1wyg1y"}],["circle",{cx:"12",cy:"19.5",r:"2.5",key:"13o1pw"}]],KT=Qt("waypoints",ZT);const QT=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],JT=Qt("x",QT);const $T=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],t2=Qt("zap",$T);class e2{ws;cfg;frame;ready=!1;playing=!1;speed=1;selected="";inspect="";onScene=t=>{};onFrame=t=>{};onStatus=()=>{};log=(t,i="info")=>{};error=t=>{};interval=0;timer=0;prev=0;ticks=0;busy=!1;pending;loading;refresh=!1;py;waiting=!1;timeout=0;commands;file;async start(){const t=localStorage.getItem("aero-scene");try{let i=t?JSON.parse(t):await fetch("/api/demo/canyon").then(s=>s.json());if(t&&!localStorage.getItem("aero-layout-v3")&&["yard","canyon","grid"].includes(i.terrain))try{const s="/api/demo/"+i.terrain,l=localStorage.getItem("aero-layout-v2")?"?layout=2":"?original=true",c=await fetch(s+l).then(h=>h.json());if(JSON.stringify(i)===JSON.stringify(c)){const h=await fetch(s);h.ok&&(i=await h.json())}}catch{}this.pending=i}catch{this.error("场景加载失败，请刷新重试");return}this.connect(),this.interval=window.setInterval(()=>this.advance(performance.now()),16)}connect(){const t=this.ws=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/ws");t.onopen=()=>{this.ready=!0,this.busy=!1,this.pending=this.cfg??this.pending,this.log("仿真服务已连接","success"),this.onStatus()},t.onclose=()=>{this.ready=!1,this.pause(),this.log("连接中断，正在重连","warn"),this.timer=window.setTimeout(()=>this.connect(),1500)},t.onmessage=i=>{const s=JSON.parse(i.data);if(this.busy=!1,s.error){this.pause(),this.error(s.error),this.cfg||(localStorage.removeItem("aero-scene"),fetch("/api/demo/canyon").then(l=>l.json()).then(l=>this.pending=l));return}if(!this.pending){if(s.loaded&&this.loading){this.cfg=this.loading,this.loading=void 0,this.frame=void 0,this.commands=void 0,this.ticks=0,this.clearWorker(),this.onScene(this.cfg);try{localStorage.setItem("aero-scene",JSON.stringify({...this.cfg,algorithm:this.cfg.algorithm==="custom"?"hover":this.cfg.algorithm})),localStorage.setItem("aero-layout-v3","1")}catch{}}s.contact&&!this.frame?.contact&&(this.pause(),this.log(s.contact.join(" 与 ")+" 碰撞","warn")),s.blocked&&!this.frame?.blocked&&(this.pause(),this.log("编队没有安全通路，请调整障碍物或航点","warn")),s.finished&&!this.frame?.finished&&(this.pause(),this.log("任务航点已全部到达","success")),this.frame&&s.target!==this.frame.target&&!s.finished&&this.log("前往航点 "+(s.target+1)),this.frame=s,this.onFrame(s),this.ticks>=1&&this.advance(performance.now())}}}advance=t=>{const i=Math.min(1e3,t-this.prev);if(this.prev=t,!this.ready||(this.playing&&this.frame&&(this.ticks=Math.min(this.ticks+i*this.frame.physicsHz/1e3*this.speed,this.frame.physicsHz*2)),this.busy))return;const s={selected:this.selected,inspect:this.inspect};if(this.pending)this.loading=s.scene=this.pending,this.pending=void 0;else if(this.ticks>=1&&this.frame){if(this.frame.needControl&&!this.commands){this.waiting||this.ask();return}const l=this.cfg?.algorithm==="custom"?this.frame.controlTicks-this.frame.tick%this.frame.controlTicks:40;s.steps=Math.min(Math.floor(this.ticks),l),s.commands=this.commands,this.commands=void 0,this.ticks-=s.steps}else if(!this.refresh)return;this.refresh=!1,this.ws.send(JSON.stringify(s)),this.busy=!0};clearWorker(){clearTimeout(this.timeout),this.py?.terminate(),this.py=void 0,this.waiting=!1}ask(){if(!this.file||!this.cfg){this.pause(),this.error("请重新导入 Python 文件");return}this.waiting=!0;const t=l=>{this.pause(),this.clearWorker(),this.error(l)},i=()=>{clearTimeout(this.timeout),this.timeout=window.setTimeout(()=>t("step 运行超时，请检查算法。"),2500);const{waypoints:l,obstacles:c,cruise:h,loop:d}=this.cfg;this.py.postMessage({...this.frame,dt:this.frame.controlTicks/this.frame.physicsHz,waypoints:l,obstacles:c,cruise:h,loop:d})};if(this.py){i();return}this.log("正在初始化 Python 算法");const s=this.py=new Worker("/algorithm.js");this.timeout=window.setTimeout(()=>t("Python 初始化超时"),3e4),s.onerror=l=>t(l.message||"Python 运行失败"),s.onmessage=({data:l})=>{if(l.ready){this.ticks=1,i();return}if(l.error||!l.commands||typeof l.commands!="object"||Array.isArray(l.commands)){t(l.error||"step 必须返回字典");return}clearTimeout(this.timeout),this.commands=l.commands,this.waiting=!1},s.postMessage({code:this.file.code})}configure(t){this.pause(),this.pending=t}watch(t,i){this.selected=t,this.inspect=i,this.refresh=!0}pause(){this.playing=!1,this.ticks=0,this.onStatus()}play(){this.prev=performance.now(),this.playing=!0,this.onStatus()}step(){this.pause(),this.ticks=1}close(){clearInterval(this.interval),clearTimeout(this.timer),this.clearWorker(),this.ws&&(this.ws.onclose=null,this.ws.close())}}const f1="aero-render-limit",lf=1,cf=240;function n2(){try{const o=JSON.parse(localStorage.getItem(f1)??"null");if(typeof o?.enabled=="boolean"&&Number.isInteger(o.value)&&o.value>=lf&&o.value<=cf)return o}catch{}return{enabled:!0,value:60}}class i2{interval=0;next=null;setLimit(t){this.interval=t.enabled?1e3/t.value:0,this.next=null}allow(t){if(!this.interval)return!0;if(this.next!==null&&t+.25<this.next)return!1;const i=this.next??t;return this.next=(t-i>=this.interval?t:i)+this.interval,!0}}class a2{since=0;lastTick=0;frames=0;reset(t,i){this.since=t,this.lastTick=i,this.frames=0}drawn(){this.frames++}sample(t,i){const s=(t-this.since)/1e3,l=s>0?Math.round(this.frames/s):0,c=s>0?Math.round(Math.max(0,i-this.lastTick)/s):0;return this.reset(t,i),{fps:l,steps:c}}}const jm="180",_r={ROTATE:0,DOLLY:1,PAN:2},Do={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},s2=0,Uy=1,r2=2,h1=1,d1=2,Va=3,Us=0,ni=1,Bi=2,Ds=0,Uo=1,Ly=2,Oy=3,zy=4,o2=5,fr=100,l2=101,c2=102,u2=103,f2=104,h2=200,d2=201,p2=202,m2=203,qp=204,Yp=205,g2=206,_2=207,v2=208,y2=209,x2=210,S2=211,M2=212,E2=213,b2=214,Wp=0,Zp=1,Kp=2,Io=3,Qp=4,Jp=5,$p=6,tm=7,Xm=0,T2=1,A2=2,Ns=0,w2=1,R2=2,C2=3,D2=4,N2=5,U2=6,L2=7,p1=300,Bo=301,Fo=302,em=303,nm=304,Tf=306,gf=1e3,dr=1001,im=1002,Qi=1003,O2=1004,Du=1005,ma=1006,op=1007,pr=1008,_a=1009,m1=1010,g1=1011,Wl=1012,qm=1013,yr=1014,ja=1015,nc=1016,Ym=1017,Wm=1018,Zl=1020,_1=35902,v1=35899,y1=1021,x1=1022,Ki=1023,Kl=1026,Ql=1027,S1=1028,Zm=1029,M1=1030,Km=1031,Qm=1033,uf=33776,ff=33777,hf=33778,df=33779,am=35840,sm=35841,rm=35842,om=35843,lm=36196,cm=37492,um=37496,fm=37808,hm=37809,dm=37810,pm=37811,mm=37812,gm=37813,_m=37814,vm=37815,ym=37816,xm=37817,Sm=37818,Mm=37819,Em=37820,bm=37821,Tm=36492,Am=36494,wm=36495,Rm=36283,Cm=36284,Dm=36285,Nm=36286,z2=3200,P2=3201,Jm=0,I2=1,ws="",bi="srgb",Ho="srgb-linear",_f="linear",Qe="srgb",fo=7680,Py=519,B2=512,F2=513,H2=514,E1=515,G2=516,V2=517,k2=518,j2=519,Um=35044,Iy="300 es",ga=2e3,vf=2001;class Mr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let By=1234567;const Xl=Math.PI/180,Jl=180/Math.PI;function Xa(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Yn[o&255]+Yn[o>>8&255]+Yn[o>>16&255]+Yn[o>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[i&63|128]+Yn[i>>8&255]+"-"+Yn[i>>16&255]+Yn[i>>24&255]+Yn[s&255]+Yn[s>>8&255]+Yn[s>>16&255]+Yn[s>>24&255]).toLowerCase()}function de(o,t,i){return Math.max(t,Math.min(i,o))}function $m(o,t){return(o%t+t)%t}function X2(o,t,i,s,l){return s+(o-t)*(l-s)/(i-t)}function q2(o,t,i){return o!==t?(i-o)/(t-o):0}function ql(o,t,i){return(1-i)*o+i*t}function Y2(o,t,i,s){return ql(o,t,1-Math.exp(-i*s))}function W2(o,t=1){return t-Math.abs($m(o,t*2)-t)}function Z2(o,t,i){return o<=t?0:o>=i?1:(o=(o-t)/(i-t),o*o*(3-2*o))}function K2(o,t,i){return o<=t?0:o>=i?1:(o=(o-t)/(i-t),o*o*o*(o*(o*6-15)+10))}function Q2(o,t){return o+Math.floor(Math.random()*(t-o+1))}function J2(o,t){return o+Math.random()*(t-o)}function $2(o){return o*(.5-Math.random())}function tA(o){o!==void 0&&(By=o);let t=By+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function eA(o){return o*Xl}function nA(o){return o*Jl}function iA(o){return(o&o-1)===0&&o!==0}function aA(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function sA(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function rA(o,t,i,s,l){const c=Math.cos,h=Math.sin,d=c(i/2),g=h(i/2),p=c((t+s)/2),_=h((t+s)/2),m=c((t-s)/2),v=h((t-s)/2),S=c((s-t)/2),b=h((s-t)/2);switch(l){case"XYX":o.set(d*_,g*m,g*v,d*p);break;case"YZY":o.set(g*v,d*_,g*m,d*p);break;case"ZXZ":o.set(g*m,g*v,d*_,d*p);break;case"XZX":o.set(d*_,g*b,g*S,d*p);break;case"YXY":o.set(g*S,d*_,g*b,d*p);break;case"ZYZ":o.set(g*b,g*S,d*_,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Wi(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ye(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const $l={DEG2RAD:Xl,RAD2DEG:Jl,generateUUID:Xa,clamp:de,euclideanModulo:$m,mapLinear:X2,inverseLerp:q2,lerp:ql,damp:Y2,pingpong:W2,smoothstep:Z2,smootherstep:K2,randInt:Q2,randFloat:J2,randFloatSpread:$2,seededRandom:tA,degToRad:eA,radToDeg:nA,isPowerOfTwo:iA,ceilPowerOfTwo:aA,floorPowerOfTwo:sA,setQuaternionFromProperEuler:rA,normalize:Ye,denormalize:Wi};class le{constructor(t=0,i=0){le.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=de(this.x,t.x,i.x),this.y=de(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=de(this.x,t,i),this.y=de(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(de(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(de(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xr{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let g=s[l+0],p=s[l+1],_=s[l+2],m=s[l+3];const v=c[h+0],S=c[h+1],b=c[h+2],T=c[h+3];if(d===0){t[i+0]=g,t[i+1]=p,t[i+2]=_,t[i+3]=m;return}if(d===1){t[i+0]=v,t[i+1]=S,t[i+2]=b,t[i+3]=T;return}if(m!==T||g!==v||p!==S||_!==b){let M=1-d;const x=g*v+p*S+_*b+m*T,U=x>=0?1:-1,L=1-x*x;if(L>Number.EPSILON){const B=Math.sqrt(L),P=Math.atan2(B,x*U);M=Math.sin(M*P)/B,d=Math.sin(d*P)/B}const R=d*U;if(g=g*M+v*R,p=p*M+S*R,_=_*M+b*R,m=m*M+T*R,M===1-d){const B=1/Math.sqrt(g*g+p*p+_*_+m*m);g*=B,p*=B,_*=B,m*=B}}t[i]=g,t[i+1]=p,t[i+2]=_,t[i+3]=m}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],g=s[l+1],p=s[l+2],_=s[l+3],m=c[h],v=c[h+1],S=c[h+2],b=c[h+3];return t[i]=d*b+_*m+g*S-p*v,t[i+1]=g*b+_*v+p*m-d*S,t[i+2]=p*b+_*S+d*v-g*m,t[i+3]=_*b-d*m-g*v-p*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,g=Math.sin,p=d(s/2),_=d(l/2),m=d(c/2),v=g(s/2),S=g(l/2),b=g(c/2);switch(h){case"XYZ":this._x=v*_*m+p*S*b,this._y=p*S*m-v*_*b,this._z=p*_*b+v*S*m,this._w=p*_*m-v*S*b;break;case"YXZ":this._x=v*_*m+p*S*b,this._y=p*S*m-v*_*b,this._z=p*_*b-v*S*m,this._w=p*_*m+v*S*b;break;case"ZXY":this._x=v*_*m-p*S*b,this._y=p*S*m+v*_*b,this._z=p*_*b+v*S*m,this._w=p*_*m-v*S*b;break;case"ZYX":this._x=v*_*m-p*S*b,this._y=p*S*m+v*_*b,this._z=p*_*b-v*S*m,this._w=p*_*m+v*S*b;break;case"YZX":this._x=v*_*m+p*S*b,this._y=p*S*m+v*_*b,this._z=p*_*b-v*S*m,this._w=p*_*m-v*S*b;break;case"XZY":this._x=v*_*m-p*S*b,this._y=p*S*m-v*_*b,this._z=p*_*b+v*S*m,this._w=p*_*m+v*S*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],g=i[9],p=i[2],_=i[6],m=i[10],v=s+d+m;if(v>0){const S=.5/Math.sqrt(v+1);this._w=.25/S,this._x=(_-g)*S,this._y=(c-p)*S,this._z=(h-l)*S}else if(s>d&&s>m){const S=2*Math.sqrt(1+s-d-m);this._w=(_-g)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+p)/S}else if(d>m){const S=2*Math.sqrt(1+d-s-m);this._w=(c-p)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(g+_)/S}else{const S=2*Math.sqrt(1+m-s-d);this._w=(h-l)/S,this._x=(c+p)/S,this._y=(g+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,g=i._y,p=i._z,_=i._w;return this._x=s*_+h*d+l*p-c*g,this._y=l*_+h*g+c*d-s*p,this._z=c*_+h*p+s*g-l*d,this._w=h*_-s*d-l*g-c*p,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*t._w+s*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const g=1-d*d;if(g<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const p=Math.sqrt(g),_=Math.atan2(p,d),m=Math.sin((1-i)*_)/p,v=Math.sin(i*_)/p;return this._w=h*m+this._w*v,this._x=s*m+this._x*v,this._y=l*m+this._y*v,this._z=c*m+this._z*v,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(t=0,i=0,s=0){V.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Fy.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Fy.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,g=t.w,p=2*(h*l-d*s),_=2*(d*i-c*l),m=2*(c*s-h*i);return this.x=i+g*p+h*m-d*_,this.y=s+g*_+d*p-c*m,this.z=l+g*m+c*_-h*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=de(this.x,t.x,i.x),this.y=de(this.y,t.y,i.y),this.z=de(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=de(this.x,t,i),this.y=de(this.y,t,i),this.z=de(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(de(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,g=i.z;return this.x=l*g-c*d,this.y=c*h-s*g,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return lp.copy(this).projectOnVector(t),this.sub(lp)}reflect(t){return this.sub(lp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(de(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lp=new V,Fy=new xr;class ve{constructor(t,i,s,l,c,h,d,g,p){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,g,p)}set(t,i,s,l,c,h,d,g,p){const _=this.elements;return _[0]=t,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=g,_[6]=s,_[7]=h,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],g=s[6],p=s[1],_=s[4],m=s[7],v=s[2],S=s[5],b=s[8],T=l[0],M=l[3],x=l[6],U=l[1],L=l[4],R=l[7],B=l[2],P=l[5],z=l[8];return c[0]=h*T+d*U+g*B,c[3]=h*M+d*L+g*P,c[6]=h*x+d*R+g*z,c[1]=p*T+_*U+m*B,c[4]=p*M+_*L+m*P,c[7]=p*x+_*R+m*z,c[2]=v*T+S*U+b*B,c[5]=v*M+S*L+b*P,c[8]=v*x+S*R+b*z,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],g=t[6],p=t[7],_=t[8];return i*h*_-i*d*p-s*c*_+s*d*g+l*c*p-l*h*g}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],g=t[6],p=t[7],_=t[8],m=_*h-d*p,v=d*g-_*c,S=p*c-h*g,b=i*m+s*v+l*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=m*T,t[1]=(l*p-_*s)*T,t[2]=(d*s-l*h)*T,t[3]=v*T,t[4]=(_*i-l*g)*T,t[5]=(l*c-d*i)*T,t[6]=S*T,t[7]=(s*g-p*i)*T,t[8]=(h*i-s*c)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const g=Math.cos(c),p=Math.sin(c);return this.set(s*g,s*p,-s*(g*h+p*d)+h+t,-l*p,l*g,-l*(-p*h+g*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(cp.makeScale(t,i)),this}rotate(t){return this.premultiply(cp.makeRotation(-t)),this}translate(t,i){return this.premultiply(cp.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const cp=new ve;function b1(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function yf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function oA(){const o=yf("canvas");return o.style.display="block",o}const Hy={};function tc(o){o in Hy||(Hy[o]=!0,console.warn(o))}function lA(o,t,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const Gy=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vy=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cA(){const o={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Qe&&(l.r=qa(l.r),l.g=qa(l.g),l.b=qa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Qe&&(l.r=Lo(l.r),l.g=Lo(l.g),l.b=Lo(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ws?_f:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return tc("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return tc("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Ho]:{primaries:t,whitePoint:s,transfer:_f,toXYZ:Gy,fromXYZ:Vy,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:bi},outputColorSpaceConfig:{drawingBufferColorSpace:bi}},[bi]:{primaries:t,whitePoint:s,transfer:Qe,toXYZ:Gy,fromXYZ:Vy,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:bi}}}),o}const Oe=cA();function qa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Lo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ho;class uA{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{ho===void 0&&(ho=yf("canvas")),ho.width=t.width,ho.height=t.height;const l=ho.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=ho}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=yf("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=qa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(qa(i[s]/255)*255):i[s]=qa(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fA=0;class t0{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fA++}),this.uuid=Xa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?t.set(i.displayHeight,i.displayWidth,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(up(l[h].image)):c.push(up(l[h]))}else c=up(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function up(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?uA.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hA=0;const fp=new V;class ii extends Mr{constructor(t=ii.DEFAULT_IMAGE,i=ii.DEFAULT_MAPPING,s=dr,l=dr,c=ma,h=pr,d=Ki,g=_a,p=ii.DEFAULT_ANISOTROPY,_=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hA++}),this.uuid=Xa(),this.name="",this.source=new t0(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=g,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(fp).x}get height(){return this.source.getSize(fp).y}get depth(){return this.source.getSize(fp).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==p1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gf:t.x=t.x-Math.floor(t.x);break;case dr:t.x=t.x<0?0:1;break;case im:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gf:t.y=t.y-Math.floor(t.y);break;case dr:t.y=t.y<0?0:1;break;case im:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=p1;ii.DEFAULT_ANISOTROPY=1;class tn{constructor(t=0,i=0,s=0,l=1){tn.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const g=t.elements,p=g[0],_=g[4],m=g[8],v=g[1],S=g[5],b=g[9],T=g[2],M=g[6],x=g[10];if(Math.abs(_-v)<.01&&Math.abs(m-T)<.01&&Math.abs(b-M)<.01){if(Math.abs(_+v)<.1&&Math.abs(m+T)<.1&&Math.abs(b+M)<.1&&Math.abs(p+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(p+1)/2,R=(S+1)/2,B=(x+1)/2,P=(_+v)/4,z=(m+T)/4,H=(b+M)/4;return L>R&&L>B?L<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(L),l=P/s,c=z/s):R>B?R<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(R),s=P/l,c=H/l):B<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(B),s=z/c,l=H/c),this.set(s,l,c,i),this}let U=Math.sqrt((M-b)*(M-b)+(m-T)*(m-T)+(v-_)*(v-_));return Math.abs(U)<.001&&(U=1),this.x=(M-b)/U,this.y=(m-T)/U,this.z=(v-_)/U,this.w=Math.acos((p+S+x-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=de(this.x,t.x,i.x),this.y=de(this.y,t.y,i.y),this.z=de(this.z,t.z,i.z),this.w=de(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=de(this.x,t,i),this.y=de(this.y,t,i),this.z=de(this.z,t,i),this.w=de(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(de(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dA extends Mr{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ma,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new tn(0,0,t,i),this.scissorTest=!1,this.viewport=new tn(0,0,t,i);const l={width:t,height:i,depth:s.depth},c=new ii(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(t={}){const i={minFilter:ma,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new t0(l)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sr extends dA{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class T1 extends ii{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pA extends ii{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ya{constructor(t=new V(1/0,1/0,1/0),i=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Xi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Xi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Xi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,Xi):Xi.fromBufferAttribute(c,h),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nu.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Nu.copy(s.boundingBox)),Nu.applyMatrix4(t.matrixWorld),this.union(Nu)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pl),Uu.subVectors(this.max,Pl),po.subVectors(t.a,Pl),mo.subVectors(t.b,Pl),go.subVectors(t.c,Pl),Ss.subVectors(mo,po),Ms.subVectors(go,mo),ar.subVectors(po,go);let i=[0,-Ss.z,Ss.y,0,-Ms.z,Ms.y,0,-ar.z,ar.y,Ss.z,0,-Ss.x,Ms.z,0,-Ms.x,ar.z,0,-ar.x,-Ss.y,Ss.x,0,-Ms.y,Ms.x,0,-ar.y,ar.x,0];return!hp(i,po,mo,go,Uu)||(i=[1,0,0,0,1,0,0,0,1],!hp(i,po,mo,go,Uu))?!1:(Lu.crossVectors(Ss,Ms),i=[Lu.x,Lu.y,Lu.z],hp(i,po,mo,go,Uu))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Pa=[new V,new V,new V,new V,new V,new V,new V,new V],Xi=new V,Nu=new ya,po=new V,mo=new V,go=new V,Ss=new V,Ms=new V,ar=new V,Pl=new V,Uu=new V,Lu=new V,sr=new V;function hp(o,t,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){sr.fromArray(o,c);const d=l.x*Math.abs(sr.x)+l.y*Math.abs(sr.y)+l.z*Math.abs(sr.z),g=t.dot(sr),p=i.dot(sr),_=s.dot(sr);if(Math.max(-Math.max(g,p,_),Math.min(g,p,_))>d)return!1}return!0}const mA=new ya,Il=new V,dp=new V;class Er{constructor(t=new V,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):mA.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Il.subVectors(t,this.center);const i=Il.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Il,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Il.copy(t.center).add(dp)),this.expandByPoint(Il.copy(t.center).sub(dp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ia=new V,pp=new V,Ou=new V,Es=new V,mp=new V,zu=new V,gp=new V;class ic{constructor(t=new V,i=new V(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ia)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ia.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ia.copy(this.origin).addScaledVector(this.direction,i),Ia.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){pp.copy(t).add(i).multiplyScalar(.5),Ou.copy(i).sub(t).normalize(),Es.copy(this.origin).sub(pp);const c=t.distanceTo(i)*.5,h=-this.direction.dot(Ou),d=Es.dot(this.direction),g=-Es.dot(Ou),p=Es.lengthSq(),_=Math.abs(1-h*h);let m,v,S,b;if(_>0)if(m=h*g-d,v=h*d-g,b=c*_,m>=0)if(v>=-b)if(v<=b){const T=1/_;m*=T,v*=T,S=m*(m+h*v+2*d)+v*(h*m+v+2*g)+p}else v=c,m=Math.max(0,-(h*v+d)),S=-m*m+v*(v+2*g)+p;else v=-c,m=Math.max(0,-(h*v+d)),S=-m*m+v*(v+2*g)+p;else v<=-b?(m=Math.max(0,-(-h*c+d)),v=m>0?-c:Math.min(Math.max(-c,-g),c),S=-m*m+v*(v+2*g)+p):v<=b?(m=0,v=Math.min(Math.max(-c,-g),c),S=v*(v+2*g)+p):(m=Math.max(0,-(h*c+d)),v=m>0?c:Math.min(Math.max(-c,-g),c),S=-m*m+v*(v+2*g)+p);else v=h>0?-c:c,m=Math.max(0,-(h*v+d)),S=-m*m+v*(v+2*g)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(pp).addScaledVector(Ou,v),S}intersectSphere(t,i){Ia.subVectors(t.center,this.origin);const s=Ia.dot(this.direction),l=Ia.dot(Ia)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,g=s+h;return g<0?null:d<0?this.at(g,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,g;const p=1/this.direction.x,_=1/this.direction.y,m=1/this.direction.z,v=this.origin;return p>=0?(s=(t.min.x-v.x)*p,l=(t.max.x-v.x)*p):(s=(t.max.x-v.x)*p,l=(t.min.x-v.x)*p),_>=0?(c=(t.min.y-v.y)*_,h=(t.max.y-v.y)*_):(c=(t.max.y-v.y)*_,h=(t.min.y-v.y)*_),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),m>=0?(d=(t.min.z-v.z)*m,g=(t.max.z-v.z)*m):(d=(t.max.z-v.z)*m,g=(t.min.z-v.z)*m),s>g||d>l)||((d>s||s!==s)&&(s=d),(g<l||l!==l)&&(l=g),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ia)!==null}intersectTriangle(t,i,s,l,c){mp.subVectors(i,t),zu.subVectors(s,t),gp.crossVectors(mp,zu);let h=this.direction.dot(gp),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Es.subVectors(this.origin,t);const g=d*this.direction.dot(zu.crossVectors(Es,zu));if(g<0)return null;const p=d*this.direction.dot(mp.cross(Es));if(p<0||g+p>h)return null;const _=-d*Es.dot(gp);return _<0?null:this.at(_/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn{constructor(t,i,s,l,c,h,d,g,p,_,m,v,S,b,T,M){rn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,g,p,_,m,v,S,b,T,M)}set(t,i,s,l,c,h,d,g,p,_,m,v,S,b,T,M){const x=this.elements;return x[0]=t,x[4]=i,x[8]=s,x[12]=l,x[1]=c,x[5]=h,x[9]=d,x[13]=g,x[2]=p,x[6]=_,x[10]=m,x[14]=v,x[3]=S,x[7]=b,x[11]=T,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rn().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/_o.setFromMatrixColumn(t,0).length(),c=1/_o.setFromMatrixColumn(t,1).length(),h=1/_o.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),g=Math.cos(l),p=Math.sin(l),_=Math.cos(c),m=Math.sin(c);if(t.order==="XYZ"){const v=h*_,S=h*m,b=d*_,T=d*m;i[0]=g*_,i[4]=-g*m,i[8]=p,i[1]=S+b*p,i[5]=v-T*p,i[9]=-d*g,i[2]=T-v*p,i[6]=b+S*p,i[10]=h*g}else if(t.order==="YXZ"){const v=g*_,S=g*m,b=p*_,T=p*m;i[0]=v+T*d,i[4]=b*d-S,i[8]=h*p,i[1]=h*m,i[5]=h*_,i[9]=-d,i[2]=S*d-b,i[6]=T+v*d,i[10]=h*g}else if(t.order==="ZXY"){const v=g*_,S=g*m,b=p*_,T=p*m;i[0]=v-T*d,i[4]=-h*m,i[8]=b+S*d,i[1]=S+b*d,i[5]=h*_,i[9]=T-v*d,i[2]=-h*p,i[6]=d,i[10]=h*g}else if(t.order==="ZYX"){const v=h*_,S=h*m,b=d*_,T=d*m;i[0]=g*_,i[4]=b*p-S,i[8]=v*p+T,i[1]=g*m,i[5]=T*p+v,i[9]=S*p-b,i[2]=-p,i[6]=d*g,i[10]=h*g}else if(t.order==="YZX"){const v=h*g,S=h*p,b=d*g,T=d*p;i[0]=g*_,i[4]=T-v*m,i[8]=b*m+S,i[1]=m,i[5]=h*_,i[9]=-d*_,i[2]=-p*_,i[6]=S*m+b,i[10]=v-T*m}else if(t.order==="XZY"){const v=h*g,S=h*p,b=d*g,T=d*p;i[0]=g*_,i[4]=-m,i[8]=p*_,i[1]=v*m+T,i[5]=h*_,i[9]=S*m-b,i[2]=b*m-S,i[6]=d*_,i[10]=T*m+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gA,t,_A)}lookAt(t,i,s){const l=this.elements;return Mi.subVectors(t,i),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),bs.crossVectors(s,Mi),bs.lengthSq()===0&&(Math.abs(s.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),bs.crossVectors(s,Mi)),bs.normalize(),Pu.crossVectors(Mi,bs),l[0]=bs.x,l[4]=Pu.x,l[8]=Mi.x,l[1]=bs.y,l[5]=Pu.y,l[9]=Mi.y,l[2]=bs.z,l[6]=Pu.z,l[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],g=s[8],p=s[12],_=s[1],m=s[5],v=s[9],S=s[13],b=s[2],T=s[6],M=s[10],x=s[14],U=s[3],L=s[7],R=s[11],B=s[15],P=l[0],z=l[4],H=l[8],N=l[12],C=l[1],k=l[5],Q=l[9],lt=l[13],gt=l[2],ft=l[6],q=l[10],ot=l[14],J=l[3],St=l[7],Tt=l[11],Bt=l[15];return c[0]=h*P+d*C+g*gt+p*J,c[4]=h*z+d*k+g*ft+p*St,c[8]=h*H+d*Q+g*q+p*Tt,c[12]=h*N+d*lt+g*ot+p*Bt,c[1]=_*P+m*C+v*gt+S*J,c[5]=_*z+m*k+v*ft+S*St,c[9]=_*H+m*Q+v*q+S*Tt,c[13]=_*N+m*lt+v*ot+S*Bt,c[2]=b*P+T*C+M*gt+x*J,c[6]=b*z+T*k+M*ft+x*St,c[10]=b*H+T*Q+M*q+x*Tt,c[14]=b*N+T*lt+M*ot+x*Bt,c[3]=U*P+L*C+R*gt+B*J,c[7]=U*z+L*k+R*ft+B*St,c[11]=U*H+L*Q+R*q+B*Tt,c[15]=U*N+L*lt+R*ot+B*Bt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],g=t[9],p=t[13],_=t[2],m=t[6],v=t[10],S=t[14],b=t[3],T=t[7],M=t[11],x=t[15];return b*(+c*g*m-l*p*m-c*d*v+s*p*v+l*d*S-s*g*S)+T*(+i*g*S-i*p*v+c*h*v-l*h*S+l*p*_-c*g*_)+M*(+i*p*m-i*d*S-c*h*m+s*h*S+c*d*_-s*p*_)+x*(-l*d*_-i*g*m+i*d*v+l*h*m-s*h*v+s*g*_)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],g=t[6],p=t[7],_=t[8],m=t[9],v=t[10],S=t[11],b=t[12],T=t[13],M=t[14],x=t[15],U=m*M*p-T*v*p+T*g*S-d*M*S-m*g*x+d*v*x,L=b*v*p-_*M*p-b*g*S+h*M*S+_*g*x-h*v*x,R=_*T*p-b*m*p+b*d*S-h*T*S-_*d*x+h*m*x,B=b*m*g-_*T*g-b*d*v+h*T*v+_*d*M-h*m*M,P=i*U+s*L+l*R+c*B;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/P;return t[0]=U*z,t[1]=(T*v*c-m*M*c-T*l*S+s*M*S+m*l*x-s*v*x)*z,t[2]=(d*M*c-T*g*c+T*l*p-s*M*p-d*l*x+s*g*x)*z,t[3]=(m*g*c-d*v*c-m*l*p+s*v*p+d*l*S-s*g*S)*z,t[4]=L*z,t[5]=(_*M*c-b*v*c+b*l*S-i*M*S-_*l*x+i*v*x)*z,t[6]=(b*g*c-h*M*c-b*l*p+i*M*p+h*l*x-i*g*x)*z,t[7]=(h*v*c-_*g*c+_*l*p-i*v*p-h*l*S+i*g*S)*z,t[8]=R*z,t[9]=(b*m*c-_*T*c-b*s*S+i*T*S+_*s*x-i*m*x)*z,t[10]=(h*T*c-b*d*c+b*s*p-i*T*p-h*s*x+i*d*x)*z,t[11]=(_*d*c-h*m*c-_*s*p+i*m*p+h*s*S-i*d*S)*z,t[12]=B*z,t[13]=(_*T*l-b*m*l+b*s*v-i*T*v-_*s*M+i*m*M)*z,t[14]=(b*d*l-h*T*l-b*s*g+i*T*g+h*s*M-i*d*M)*z,t[15]=(h*m*l-_*d*l+_*s*g-i*m*g-h*s*v+i*d*v)*z,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,g=t.z,p=c*h,_=c*d;return this.set(p*h+s,p*d-l*g,p*g+l*d,0,p*d+l*g,_*d+s,_*g-l*h,0,p*g-l*d,_*g+l*h,c*g*g+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,g=i._w,p=c+c,_=h+h,m=d+d,v=c*p,S=c*_,b=c*m,T=h*_,M=h*m,x=d*m,U=g*p,L=g*_,R=g*m,B=s.x,P=s.y,z=s.z;return l[0]=(1-(T+x))*B,l[1]=(S+R)*B,l[2]=(b-L)*B,l[3]=0,l[4]=(S-R)*P,l[5]=(1-(v+x))*P,l[6]=(M+U)*P,l[7]=0,l[8]=(b+L)*z,l[9]=(M-U)*z,l[10]=(1-(v+T))*z,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=_o.set(l[0],l[1],l[2]).length();const h=_o.set(l[4],l[5],l[6]).length(),d=_o.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],qi.copy(this);const p=1/c,_=1/h,m=1/d;return qi.elements[0]*=p,qi.elements[1]*=p,qi.elements[2]*=p,qi.elements[4]*=_,qi.elements[5]*=_,qi.elements[6]*=_,qi.elements[8]*=m,qi.elements[9]*=m,qi.elements[10]*=m,i.setFromRotationMatrix(qi),s.x=c,s.y=h,s.z=d,this}makePerspective(t,i,s,l,c,h,d=ga,g=!1){const p=this.elements,_=2*c/(i-t),m=2*c/(s-l),v=(i+t)/(i-t),S=(s+l)/(s-l);let b,T;if(g)b=c/(h-c),T=h*c/(h-c);else if(d===ga)b=-(h+c)/(h-c),T=-2*h*c/(h-c);else if(d===vf)b=-h/(h-c),T=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=m,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=ga,g=!1){const p=this.elements,_=2/(i-t),m=2/(s-l),v=-(i+t)/(i-t),S=-(s+l)/(s-l);let b,T;if(g)b=1/(h-c),T=h/(h-c);else if(d===ga)b=-2/(h-c),T=-(h+c)/(h-c);else if(d===vf)b=-1/(h-c),T=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=m,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=b,p[14]=T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const _o=new V,qi=new rn,gA=new V(0,0,0),_A=new V(1,1,1),bs=new V,Pu=new V,Mi=new V,ky=new rn,jy=new xr;class Ji{constructor(t=0,i=0,s=0,l=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],g=l[1],p=l[5],_=l[9],m=l[2],v=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-de(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(g,p)):(this._y=Math.atan2(-m,c),this._z=0);break;case"ZXY":this._x=Math.asin(de(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-m,S),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(g,c));break;case"ZYX":this._y=Math.asin(-de(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(v,S),this._z=Math.atan2(g,c)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(de(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-m,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return ky.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ky,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return jy.setFromEuler(this),this.setFromQuaternion(jy,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class e0{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vA=0;const Xy=new V,vo=new xr,Ba=new rn,Iu=new V,Bl=new V,yA=new V,xA=new xr,qy=new V(1,0,0),Yy=new V(0,1,0),Wy=new V(0,0,1),Zy={type:"added"},SA={type:"removed"},yo={type:"childadded",child:null},_p={type:"childremoved",child:null};class An extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vA++}),this.uuid=Xa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const t=new V,i=new Ji,s=new xr,l=new V(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new rn},normalMatrix:{value:new ve}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new e0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return vo.setFromAxisAngle(t,i),this.quaternion.multiply(vo),this}rotateOnWorldAxis(t,i){return vo.setFromAxisAngle(t,i),this.quaternion.premultiply(vo),this}rotateX(t){return this.rotateOnAxis(qy,t)}rotateY(t){return this.rotateOnAxis(Yy,t)}rotateZ(t){return this.rotateOnAxis(Wy,t)}translateOnAxis(t,i){return Xy.copy(t).applyQuaternion(this.quaternion),this.position.add(Xy.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(qy,t)}translateY(t){return this.translateOnAxis(Yy,t)}translateZ(t){return this.translateOnAxis(Wy,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ba.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?Iu.copy(t):Iu.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ba.lookAt(Bl,Iu,this.up):Ba.lookAt(Iu,Bl,this.up),this.quaternion.setFromRotationMatrix(Ba),l&&(Ba.extractRotation(l.matrixWorld),vo.setFromRotationMatrix(Ba),this.quaternion.premultiply(vo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zy),yo.child=t,this.dispatchEvent(yo),yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(SA),_p.child=t,this.dispatchEvent(_p),_p.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ba.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ba.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ba),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zy),yo.child=t,this.dispatchEvent(yo),yo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bl,t,yA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bl,xA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,g){return d[g.uuid]===void 0&&(d[g.uuid]=g.toJSON(t)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const g=d.shapes;if(Array.isArray(g))for(let p=0,_=g.length;p<_;p++){const m=g[p];c(t.shapes,m)}else c(t.shapes,g)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let g=0,p=this.material.length;g<p;g++)d.push(c(t.materials,this.material[g]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const g=this.animations[d];l.animations.push(c(t.animations,g))}}if(i){const d=h(t.geometries),g=h(t.materials),p=h(t.textures),_=h(t.images),m=h(t.shapes),v=h(t.skeletons),S=h(t.animations),b=h(t.nodes);d.length>0&&(s.geometries=d),g.length>0&&(s.materials=g),p.length>0&&(s.textures=p),_.length>0&&(s.images=_),m.length>0&&(s.shapes=m),v.length>0&&(s.skeletons=v),S.length>0&&(s.animations=S),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const g=[];for(const p in d){const _=d[p];delete _.metadata,g.push(_)}return g}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}An.DEFAULT_UP=new V(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yi=new V,Fa=new V,vp=new V,Ha=new V,xo=new V,So=new V,Ky=new V,yp=new V,xp=new V,Sp=new V,Mp=new tn,Ep=new tn,bp=new tn;class Zi{constructor(t=new V,i=new V,s=new V){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Yi.subVectors(t,i),l.cross(Yi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Yi.subVectors(l,i),Fa.subVectors(s,i),vp.subVectors(t,i);const h=Yi.dot(Yi),d=Yi.dot(Fa),g=Yi.dot(vp),p=Fa.dot(Fa),_=Fa.dot(vp),m=h*p-d*d;if(m===0)return c.set(0,0,0),null;const v=1/m,S=(p*g-d*_)*v,b=(h*_-d*g)*v;return c.set(1-S-b,b,S)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Ha)===null?!1:Ha.x>=0&&Ha.y>=0&&Ha.x+Ha.y<=1}static getInterpolation(t,i,s,l,c,h,d,g){return this.getBarycoord(t,i,s,l,Ha)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(c,Ha.x),g.addScaledVector(h,Ha.y),g.addScaledVector(d,Ha.z),g)}static getInterpolatedAttribute(t,i,s,l,c,h){return Mp.setScalar(0),Ep.setScalar(0),bp.setScalar(0),Mp.fromBufferAttribute(t,i),Ep.fromBufferAttribute(t,s),bp.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(Mp,c.x),h.addScaledVector(Ep,c.y),h.addScaledVector(bp,c.z),h}static isFrontFacing(t,i,s,l){return Yi.subVectors(s,i),Fa.subVectors(t,i),Yi.cross(Fa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),Fa.subVectors(this.a,this.b),Yi.cross(Fa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Zi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Zi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return Zi.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return Zi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Zi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;xo.subVectors(l,s),So.subVectors(c,s),yp.subVectors(t,s);const g=xo.dot(yp),p=So.dot(yp);if(g<=0&&p<=0)return i.copy(s);xp.subVectors(t,l);const _=xo.dot(xp),m=So.dot(xp);if(_>=0&&m<=_)return i.copy(l);const v=g*m-_*p;if(v<=0&&g>=0&&_<=0)return h=g/(g-_),i.copy(s).addScaledVector(xo,h);Sp.subVectors(t,c);const S=xo.dot(Sp),b=So.dot(Sp);if(b>=0&&S<=b)return i.copy(c);const T=S*p-g*b;if(T<=0&&p>=0&&b<=0)return d=p/(p-b),i.copy(s).addScaledVector(So,d);const M=_*b-S*m;if(M<=0&&m-_>=0&&S-b>=0)return Ky.subVectors(c,l),d=(m-_)/(m-_+(S-b)),i.copy(l).addScaledVector(Ky,d);const x=1/(M+T+v);return h=T*x,d=v*x,i.copy(s).addScaledVector(xo,h).addScaledVector(So,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const A1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},Bu={h:0,s:0,l:0};function Tp(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class _e{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=bi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Oe.workingColorSpace){return this.r=t,this.g=i,this.b=s,Oe.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Oe.workingColorSpace){if(t=$m(t,1),i=de(i,0,1),s=de(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Tp(h,c,t+1/3),this.g=Tp(h,c,t),this.b=Tp(h,c,t-1/3)}return Oe.colorSpaceToWorking(this,l),this}setStyle(t,i=bi){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=bi){const s=A1[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qa(t.r),this.g=qa(t.g),this.b=qa(t.b),this}copyLinearToSRGB(t){return this.r=Lo(t.r),this.g=Lo(t.g),this.b=Lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bi){return Oe.workingToColorSpace(Wn.copy(this),t),Math.round(de(Wn.r*255,0,255))*65536+Math.round(de(Wn.g*255,0,255))*256+Math.round(de(Wn.b*255,0,255))}getHexString(t=bi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Oe.workingColorSpace){Oe.workingToColorSpace(Wn.copy(this),i);const s=Wn.r,l=Wn.g,c=Wn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let g,p;const _=(d+h)/2;if(d===h)g=0,p=0;else{const m=h-d;switch(p=_<=.5?m/(h+d):m/(2-h-d),h){case s:g=(l-c)/m+(l<c?6:0);break;case l:g=(c-s)/m+2;break;case c:g=(s-l)/m+4;break}g/=6}return t.h=g,t.s=p,t.l=_,t}getRGB(t,i=Oe.workingColorSpace){return Oe.workingToColorSpace(Wn.copy(this),i),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=bi){Oe.workingToColorSpace(Wn.copy(this),t);const i=Wn.r,s=Wn.g,l=Wn.b;return t!==bi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+i,Ts.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Ts),t.getHSL(Bu);const s=ql(Ts.h,Bu.h,i),l=ql(Ts.s,Bu.s,i),c=ql(Ts.l,Bu.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new _e;_e.NAMES=A1;let MA=0;class Ls extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:MA++}),this.uuid=Xa(),this.name="",this.type="Material",this.blending=Uo,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qp,this.blendDst=Yp,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Py,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Uo&&(s.blending=this.blending),this.side!==Us&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==qp&&(s.blendSrc=this.blendSrc),this.blendDst!==Yp&&(s.blendDst=this.blendDst),this.blendEquation!==fr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Io&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Py&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fo&&(s.stencilFail=this.stencilFail),this.stencilZFail!==fo&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==fo&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const g=c[d];delete g.metadata,h.push(g)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Oo extends Ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Xm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Sn=new V,Fu=new le;let EA=0;class ai{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:EA++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=Um,this.updateRanges=[],this.gpuType=ja,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Fu.fromBufferAttribute(this,i),Fu.applyMatrix3(t),this.setXY(i,Fu.x,Fu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix3(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyMatrix4(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.applyNormalMatrix(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)Sn.fromBufferAttribute(this,i),Sn.transformDirection(t),this.setXYZ(i,Sn.x,Sn.y,Sn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Wi(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Ye(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Wi(i,this.array)),i}setX(t,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Wi(i,this.array)),i}setY(t,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Wi(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Wi(i,this.array)),i}setW(t,i){return this.normalized&&(i=Ye(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Ye(i,this.array),s=Ye(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Ye(i,this.array),s=Ye(s,this.array),l=Ye(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=Ye(i,this.array),s=Ye(s,this.array),l=Ye(l,this.array),c=Ye(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Um&&(t.usage=this.usage),t}}class w1 extends ai{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class R1 extends ai{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class He extends ai{constructor(t,i,s){super(new Float32Array(t),i,s)}}let bA=0;const zi=new rn,Ap=new An,Mo=new V,Ei=new ya,Fl=new ya,Un=new V;class un extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bA++}),this.uuid=Xa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(b1(t)?R1:w1)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ve().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,i,s){return zi.makeTranslation(t,i,s),this.applyMatrix4(zi),this}scale(t,i,s){return zi.makeScale(t,i,s),this.applyMatrix4(zi),this}lookAt(t){return Ap.lookAt(t),Ap.updateMatrix(),this.applyMatrix4(Ap.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new He(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ya);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Ei.setFromBufferAttribute(c),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const s=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Fl.setFromBufferAttribute(d),this.morphTargetsRelative?(Un.addVectors(Ei.min,Fl.min),Ei.expandByPoint(Un),Un.addVectors(Ei.max,Fl.max),Ei.expandByPoint(Un)):(Ei.expandByPoint(Fl.min),Ei.expandByPoint(Fl.max))}Ei.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)Un.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(Un));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],g=this.morphTargetsRelative;for(let p=0,_=d.count;p<_;p++)Un.fromBufferAttribute(d,p),g&&(Mo.fromBufferAttribute(t,p),Un.add(Mo)),l=Math.max(l,s.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ai(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],g=[];for(let H=0;H<s.count;H++)d[H]=new V,g[H]=new V;const p=new V,_=new V,m=new V,v=new le,S=new le,b=new le,T=new V,M=new V;function x(H,N,C){p.fromBufferAttribute(s,H),_.fromBufferAttribute(s,N),m.fromBufferAttribute(s,C),v.fromBufferAttribute(c,H),S.fromBufferAttribute(c,N),b.fromBufferAttribute(c,C),_.sub(p),m.sub(p),S.sub(v),b.sub(v);const k=1/(S.x*b.y-b.x*S.y);isFinite(k)&&(T.copy(_).multiplyScalar(b.y).addScaledVector(m,-S.y).multiplyScalar(k),M.copy(m).multiplyScalar(S.x).addScaledVector(_,-b.x).multiplyScalar(k),d[H].add(T),d[N].add(T),d[C].add(T),g[H].add(M),g[N].add(M),g[C].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let H=0,N=U.length;H<N;++H){const C=U[H],k=C.start,Q=C.count;for(let lt=k,gt=k+Q;lt<gt;lt+=3)x(t.getX(lt+0),t.getX(lt+1),t.getX(lt+2))}const L=new V,R=new V,B=new V,P=new V;function z(H){B.fromBufferAttribute(l,H),P.copy(B);const N=d[H];L.copy(N),L.sub(B.multiplyScalar(B.dot(N))).normalize(),R.crossVectors(P,N);const k=R.dot(g[H])<0?-1:1;h.setXYZW(H,L.x,L.y,L.z,k)}for(let H=0,N=U.length;H<N;++H){const C=U[H],k=C.start,Q=C.count;for(let lt=k,gt=k+Q;lt<gt;lt+=3)z(t.getX(lt+0)),z(t.getX(lt+1)),z(t.getX(lt+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ai(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,S=s.count;v<S;v++)s.setXYZ(v,0,0,0);const l=new V,c=new V,h=new V,d=new V,g=new V,p=new V,_=new V,m=new V;if(t)for(let v=0,S=t.count;v<S;v+=3){const b=t.getX(v+0),T=t.getX(v+1),M=t.getX(v+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),_.subVectors(h,c),m.subVectors(l,c),_.cross(m),d.fromBufferAttribute(s,b),g.fromBufferAttribute(s,T),p.fromBufferAttribute(s,M),d.add(_),g.add(_),p.add(_),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(T,g.x,g.y,g.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let v=0,S=i.count;v<S;v+=3)l.fromBufferAttribute(i,v+0),c.fromBufferAttribute(i,v+1),h.fromBufferAttribute(i,v+2),_.subVectors(h,c),m.subVectors(l,c),_.cross(m),s.setXYZ(v+0,_.x,_.y,_.z),s.setXYZ(v+1,_.x,_.y,_.z),s.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Un.fromBufferAttribute(t,i),Un.normalize(),t.setXYZ(i,Un.x,Un.y,Un.z)}toNonIndexed(){function t(d,g){const p=d.array,_=d.itemSize,m=d.normalized,v=new p.constructor(g.length*_);let S=0,b=0;for(let T=0,M=g.length;T<M;T++){d.isInterleavedBufferAttribute?S=g[T]*d.data.stride+d.offset:S=g[T]*_;for(let x=0;x<_;x++)v[b++]=p[S++]}return new ai(v,_,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new un,s=this.index.array,l=this.attributes;for(const d in l){const g=l[d],p=t(g,s);i.setAttribute(d,p)}const c=this.morphAttributes;for(const d in c){const g=[],p=c[d];for(let _=0,m=p.length;_<m;_++){const v=p[_],S=t(v,s);g.push(S)}i.morphAttributes[d]=g}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,g=h.length;d<g;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const g=this.parameters;for(const p in g)g[p]!==void 0&&(t[p]=g[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const g in s){const p=s[g];t.data.attributes[g]=p.toJSON(t.data)}const l={};let c=!1;for(const g in this.morphAttributes){const p=this.morphAttributes[g],_=[];for(let m=0,v=p.length;m<v;m++){const S=p[m];_.push(S.toJSON(t.data))}_.length>0&&(l[g]=_,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const p in l){const _=l[p];this.setAttribute(p,_.clone(i))}const c=t.morphAttributes;for(const p in c){const _=[],m=c[p];for(let v=0,S=m.length;v<S;v++)_.push(m[v].clone(i));this.morphAttributes[p]=_}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let p=0,_=h.length;p<_;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const g=t.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qy=new rn,rr=new ic,Hu=new Er,Jy=new V,Gu=new V,Vu=new V,ku=new V,wp=new V,ju=new V,$y=new V,Xu=new V;class pn extends An{constructor(t=new un,i=new Oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){ju.set(0,0,0);for(let g=0,p=c.length;g<p;g++){const _=d[g],m=c[g];_!==0&&(wp.fromBufferAttribute(m,t),h?ju.addScaledVector(wp,_):ju.addScaledVector(wp.sub(i),_))}i.add(ju)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Hu.copy(s.boundingSphere),Hu.applyMatrix4(c),rr.copy(t.ray).recast(t.near),!(Hu.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Hu,Jy)===null||rr.origin.distanceToSquared(Jy)>(t.far-t.near)**2))&&(Qy.copy(c).invert(),rr.copy(t.ray).applyMatrix4(Qy),!(s.boundingBox!==null&&rr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,rr)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,g=c.attributes.position,p=c.attributes.uv,_=c.attributes.uv1,m=c.attributes.normal,v=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,T=v.length;b<T;b++){const M=v[b],x=h[M.materialIndex],U=Math.max(M.start,S.start),L=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let R=U,B=L;R<B;R+=3){const P=d.getX(R),z=d.getX(R+1),H=d.getX(R+2);l=qu(this,x,t,s,p,_,m,P,z,H),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),T=Math.min(d.count,S.start+S.count);for(let M=b,x=T;M<x;M+=3){const U=d.getX(M),L=d.getX(M+1),R=d.getX(M+2);l=qu(this,h,t,s,p,_,m,U,L,R),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(g!==void 0)if(Array.isArray(h))for(let b=0,T=v.length;b<T;b++){const M=v[b],x=h[M.materialIndex],U=Math.max(M.start,S.start),L=Math.min(g.count,Math.min(M.start+M.count,S.start+S.count));for(let R=U,B=L;R<B;R+=3){const P=R,z=R+1,H=R+2;l=qu(this,x,t,s,p,_,m,P,z,H),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),T=Math.min(g.count,S.start+S.count);for(let M=b,x=T;M<x;M+=3){const U=M,L=M+1,R=M+2;l=qu(this,h,t,s,p,_,m,U,L,R),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function TA(o,t,i,s,l,c,h,d){let g;if(t.side===ni?g=s.intersectTriangle(h,c,l,!0,d):g=s.intersectTriangle(l,c,h,t.side===Us,d),g===null)return null;Xu.copy(d),Xu.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Xu);return p<i.near||p>i.far?null:{distance:p,point:Xu.clone(),object:o}}function qu(o,t,i,s,l,c,h,d,g,p){o.getVertexPosition(d,Gu),o.getVertexPosition(g,Vu),o.getVertexPosition(p,ku);const _=TA(o,t,i,s,Gu,Vu,ku,$y);if(_){const m=new V;Zi.getBarycoord($y,Gu,Vu,ku,m),l&&(_.uv=Zi.getInterpolatedAttribute(l,d,g,p,m,new le)),c&&(_.uv1=Zi.getInterpolatedAttribute(c,d,g,p,m,new le)),h&&(_.normal=Zi.getInterpolatedAttribute(h,d,g,p,m,new V),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:g,c:p,normal:new V,materialIndex:0};Zi.getNormal(Gu,Vu,ku,v.normal),_.face=v,_.barycoord=m}return _}class br extends un{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const g=[],p=[],_=[],m=[];let v=0,S=0;b("z","y","x",-1,-1,s,i,t,h,c,0),b("z","y","x",1,-1,s,i,-t,h,c,1),b("x","z","y",1,1,t,s,i,l,h,2),b("x","z","y",1,-1,t,s,-i,l,h,3),b("x","y","z",1,-1,t,i,s,l,c,4),b("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(g),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(_,3)),this.setAttribute("uv",new He(m,2));function b(T,M,x,U,L,R,B,P,z,H,N){const C=R/z,k=B/H,Q=R/2,lt=B/2,gt=P/2,ft=z+1,q=H+1;let ot=0,J=0;const St=new V;for(let Tt=0;Tt<q;Tt++){const Bt=Tt*k-lt;for(let ie=0;ie<ft;ie++){const be=ie*C-Q;St[T]=be*U,St[M]=Bt*L,St[x]=gt,p.push(St.x,St.y,St.z),St[T]=0,St[M]=0,St[x]=P>0?1:-1,_.push(St.x,St.y,St.z),m.push(ie/z),m.push(1-Tt/H),ot+=1}}for(let Tt=0;Tt<H;Tt++)for(let Bt=0;Bt<z;Bt++){const ie=v+Bt+ft*Tt,be=v+Bt+ft*(Tt+1),G=v+(Bt+1)+ft*(Tt+1),dt=v+(Bt+1)+ft*Tt;g.push(ie,be,dt),g.push(be,G,dt),J+=6}d.addGroup(S,J,N),S+=J,v+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Go(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function ei(o){const t={};for(let i=0;i<o.length;i++){const s=Go(o[i]);for(const l in s)t[l]=s[l]}return t}function AA(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function C1(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}const n0={clone:Go,merge:ei};var wA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class va extends Ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wA,this.fragmentShader=RA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Go(t.uniforms),this.uniformsGroups=AA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class D1 extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=ga,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const As=new V,tx=new le,ex=new le;class Ii extends D1{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Jl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,i){return this.getViewBounds(t,tx,ex),i.subVectors(ex,tx)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Xl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const g=h.fullWidth,p=h.fullHeight;c+=h.offsetX*l/g,i-=h.offsetY*s/p,l*=h.width/g,s*=h.height/p}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Eo=-90,bo=1;class CA extends An{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ii(Eo,bo,t,i);l.layers=this.layers,this.add(l);const c=new Ii(Eo,bo,t,i);c.layers=this.layers,this.add(c);const h=new Ii(Eo,bo,t,i);h.layers=this.layers,this.add(h);const d=new Ii(Eo,bo,t,i);d.layers=this.layers,this.add(d);const g=new Ii(Eo,bo,t,i);g.layers=this.layers,this.add(g);const p=new Ii(Eo,bo,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,g]=i;for(const p of i)this.remove(p);if(t===ga)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(t===vf)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,g,p,_]=this.children,m=t.getRenderTarget(),v=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,h),t.setRenderTarget(s,2,l),t.render(i,d),t.setRenderTarget(s,3,l),t.render(i,g),t.setRenderTarget(s,4,l),t.render(i,p),s.texture.generateMipmaps=T,t.setRenderTarget(s,5,l),t.render(i,_),t.setRenderTarget(m,v,S),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class N1 extends ii{constructor(t=[],i=Bo,s,l,c,h,d,g,p,_){super(t,i,s,l,c,h,d,g,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class DA extends Sr{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new N1(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new br(5,5,5),c=new va({name:"CubemapFromEquirect",uniforms:Go(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ni,blending:Ds});c.uniforms.tEquirect.value=i;const h=new pn(l,c),d=i.minFilter;return i.minFilter===pr&&(i.minFilter=ma),new CA(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}class On extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const NA={type:"move"};class Rp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,g=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){h=!0;for(const T of t.hand.values()){const M=i.getJointPose(T,s),x=this._getHandJoint(p,T);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const _=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],v=_.position.distanceTo(m.position),S=.02,b=.005;p.inputState.pinching&&v>S+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&v<=S-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else g!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(g.matrix.fromArray(c.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,c.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(c.linearVelocity)):g.hasLinearVelocity=!1,c.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(c.angularVelocity)):g.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(NA)))}return d!==null&&(d.visible=l!==null),g!==null&&(g.visible=c!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new On;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}class i0{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(t),this.density=i}clone(){return new i0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class U1 extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class UA{constructor(t,i){this.isInterleavedBuffer=!0,this.array=t,this.stride=i,this.count=t!==void 0?t.length/i:0,this.usage=Um,this.updateRanges=[],this.version=0,this.uuid=Xa()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,i,s){t*=this.stride,s*=i.stride;for(let l=0,c=this.stride;l<c;l++)this.array[t+l]=i.array[s+l];return this}set(t,i=0){return this.array.set(t,i),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xa()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ti=new V;class Rs{constructor(t,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,s=this.data.count;i<s;i++)ti.fromBufferAttribute(this,i),ti.applyMatrix4(t),this.setXYZ(i,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)ti.fromBufferAttribute(this,i),ti.applyNormalMatrix(t),this.setXYZ(i,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)ti.fromBufferAttribute(this,i),ti.transformDirection(t),this.setXYZ(i,ti.x,ti.y,ti.z);return this}getComponent(t,i){let s=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(s=Wi(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Ye(s,this.array)),this.data.array[t*this.data.stride+this.offset+i]=s,this}setX(t,i){return this.normalized&&(i=Ye(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Ye(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Wi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Wi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Wi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Wi(i,this.array)),i}setXY(t,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ye(i,this.array),s=Ye(s,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this}setXYZ(t,i,s,l){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ye(i,this.array),s=Ye(s,this.array),l=Ye(l,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ye(i,this.array),s=Ye(s,this.array),l=Ye(l,this.array),c=Ye(c,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=s,this.data.array[t+2]=l,this.data.array[t+3]=c,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return new ai(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Rs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)i.push(this.data.array[l+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Cp=new V,LA=new V,OA=new ve;class ka{constructor(t=new V(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Cp.subVectors(s,i).cross(LA.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(Cp),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||OA.getNormalMatrix(t),l=this.coplanarPoint(Cp).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const or=new Er,zA=new le(.5,.5),Yu=new V;class a0{constructor(t=new ka,i=new ka,s=new ka,l=new ka,c=new ka,h=new ka){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=ga,s=!1){const l=this.planes,c=t.elements,h=c[0],d=c[1],g=c[2],p=c[3],_=c[4],m=c[5],v=c[6],S=c[7],b=c[8],T=c[9],M=c[10],x=c[11],U=c[12],L=c[13],R=c[14],B=c[15];if(l[0].setComponents(p-h,S-_,x-b,B-U).normalize(),l[1].setComponents(p+h,S+_,x+b,B+U).normalize(),l[2].setComponents(p+d,S+m,x+T,B+L).normalize(),l[3].setComponents(p-d,S-m,x-T,B-L).normalize(),s)l[4].setComponents(g,v,M,R).normalize(),l[5].setComponents(p-g,S-v,x-M,B-R).normalize();else if(l[4].setComponents(p-g,S-v,x-M,B-R).normalize(),i===ga)l[5].setComponents(p+g,S+v,x+M,B+R).normalize();else if(i===vf)l[5].setComponents(g,v,M,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),or.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);const i=zA.distanceTo(t.center);return or.radius=.7071067811865476+i,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Yu.x=l.normal.x>0?t.max.x:t.min.x,Yu.y=l.normal.y>0?t.max.y:t.min.y,Yu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Yu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ac extends Ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xf=new V,Sf=new V,nx=new rn,Hl=new ic,Wu=new Er,Dp=new V,ix=new V;class L1 extends An{constructor(t=new un,i=new ac){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)xf.fromBufferAttribute(i,l-1),Sf.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=xf.distanceTo(Sf);t.setAttribute("lineDistance",new He(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Wu.copy(s.boundingSphere),Wu.applyMatrix4(l),Wu.radius+=c,t.ray.intersectsSphere(Wu)===!1)return;nx.copy(l).invert(),Hl.copy(t.ray).applyMatrix4(nx);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,p=this.isLineSegments?2:1,_=s.index,v=s.attributes.position;if(_!==null){const S=Math.max(0,h.start),b=Math.min(_.count,h.start+h.count);for(let T=S,M=b-1;T<M;T+=p){const x=_.getX(T),U=_.getX(T+1),L=Zu(this,t,Hl,g,x,U,T);L&&i.push(L)}if(this.isLineLoop){const T=_.getX(b-1),M=_.getX(S),x=Zu(this,t,Hl,g,T,M,b-1);x&&i.push(x)}}else{const S=Math.max(0,h.start),b=Math.min(v.count,h.start+h.count);for(let T=S,M=b-1;T<M;T+=p){const x=Zu(this,t,Hl,g,T,T+1,T);x&&i.push(x)}if(this.isLineLoop){const T=Zu(this,t,Hl,g,b-1,S,b-1);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Zu(o,t,i,s,l,c,h){const d=o.geometry.attributes.position;if(xf.fromBufferAttribute(d,l),Sf.fromBufferAttribute(d,c),i.distanceSqToSegment(xf,Sf,Dp,ix)>s)return;Dp.applyMatrix4(o.matrixWorld);const p=t.ray.origin.distanceTo(Dp);if(!(p<t.near||p>t.far))return{distance:p,point:ix.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const ax=new V,sx=new V;class O1 extends L1{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)ax.fromBufferAttribute(i,l),sx.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+ax.distanceTo(sx);t.setAttribute("lineDistance",new He(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class z1 extends Ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const rx=new rn,Lm=new ic,Ku=new Er,Qu=new V;class PA extends An{constructor(t=new un,i=new z1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ku.copy(s.boundingSphere),Ku.applyMatrix4(l),Ku.radius+=c,t.ray.intersectsSphere(Ku)===!1)return;rx.copy(l).invert(),Lm.copy(t.ray).applyMatrix4(rx);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),g=d*d,p=s.index,m=s.attributes.position;if(p!==null){const v=Math.max(0,h.start),S=Math.min(p.count,h.start+h.count);for(let b=v,T=S;b<T;b++){const M=p.getX(b);Qu.fromBufferAttribute(m,M),ox(Qu,M,g,l,t,i,this)}}else{const v=Math.max(0,h.start),S=Math.min(m.count,h.start+h.count);for(let b=v,T=S;b<T;b++)Qu.fromBufferAttribute(m,b),ox(Qu,b,g,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function ox(o,t,i,s,l,c,h){const d=Lm.distanceSqToPoint(o);if(d<i){const g=new V;Lm.closestPointToPoint(o,g),g.applyMatrix4(s);const p=l.ray.origin.distanceTo(g);if(p<l.near||p>l.far)return;c.push({distance:p,distanceToRay:Math.sqrt(d),point:g,index:t,face:null,faceIndex:null,barycoord:null,object:h})}}class IA extends ii{constructor(t,i,s,l,c,h,d,g,p){super(t,i,s,l,c,h,d,g,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class P1 extends ii{constructor(t,i,s=yr,l,c,h,d=Qi,g=Qi,p,_=Kl,m=1){if(_!==Kl&&_!==Ql)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:i,depth:m};super(v,l,c,h,d,g,_,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new t0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class I1 extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class s0 extends un{constructor(t=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const c=[],h=[],d=[],g=[],p=new V,_=new le;h.push(0,0,0),d.push(0,0,1),g.push(.5,.5);for(let m=0,v=3;m<=i;m++,v+=3){const S=s+m/i*l;p.x=t*Math.cos(S),p.y=t*Math.sin(S),h.push(p.x,p.y,p.z),d.push(0,0,1),_.x=(h[v]/t+1)/2,_.y=(h[v+1]/t+1)/2,g.push(_.x,_.y)}for(let m=1;m<=i;m++)c.push(m,m+1,0);this.setIndex(c),this.setAttribute("position",new He(h,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s0(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class r0 extends un{constructor(t=1,i=1,s=1,l=32,c=1,h=!1,d=0,g=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:g};const p=this;l=Math.floor(l),c=Math.floor(c);const _=[],m=[],v=[],S=[];let b=0;const T=[],M=s/2;let x=0;U(),h===!1&&(t>0&&L(!0),i>0&&L(!1)),this.setIndex(_),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(v,3)),this.setAttribute("uv",new He(S,2));function U(){const R=new V,B=new V;let P=0;const z=(i-t)/s;for(let H=0;H<=c;H++){const N=[],C=H/c,k=C*(i-t)+t;for(let Q=0;Q<=l;Q++){const lt=Q/l,gt=lt*g+d,ft=Math.sin(gt),q=Math.cos(gt);B.x=k*ft,B.y=-C*s+M,B.z=k*q,m.push(B.x,B.y,B.z),R.set(ft,z,q).normalize(),v.push(R.x,R.y,R.z),S.push(lt,1-C),N.push(b++)}T.push(N)}for(let H=0;H<l;H++)for(let N=0;N<c;N++){const C=T[N][H],k=T[N+1][H],Q=T[N+1][H+1],lt=T[N][H+1];(t>0||N!==0)&&(_.push(C,k,lt),P+=3),(i>0||N!==c-1)&&(_.push(k,Q,lt),P+=3)}p.addGroup(x,P,0),x+=P}function L(R){const B=b,P=new le,z=new V;let H=0;const N=R===!0?t:i,C=R===!0?1:-1;for(let Q=1;Q<=l;Q++)m.push(0,M*C,0),v.push(0,C,0),S.push(.5,.5),b++;const k=b;for(let Q=0;Q<=l;Q++){const gt=Q/l*g+d,ft=Math.cos(gt),q=Math.sin(gt);z.x=N*q,z.y=M*C,z.z=N*ft,m.push(z.x,z.y,z.z),v.push(0,C,0),P.x=ft*.5+.5,P.y=q*.5*C+.5,S.push(P.x,P.y),b++}for(let Q=0;Q<l;Q++){const lt=B+Q,gt=k+Q;R===!0?_.push(gt,gt+1,lt):_.push(gt+1,gt,lt),H+=3}p.addGroup(x,H,R===!0?1:2),x+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r0(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Af extends un{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const c=[],h=[];d(l),p(s),_(),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(c.slice(),3)),this.setAttribute("uv",new He(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(U){const L=new V,R=new V,B=new V;for(let P=0;P<i.length;P+=3)S(i[P+0],L),S(i[P+1],R),S(i[P+2],B),g(L,R,B,U)}function g(U,L,R,B){const P=B+1,z=[];for(let H=0;H<=P;H++){z[H]=[];const N=U.clone().lerp(R,H/P),C=L.clone().lerp(R,H/P),k=P-H;for(let Q=0;Q<=k;Q++)Q===0&&H===P?z[H][Q]=N:z[H][Q]=N.clone().lerp(C,Q/k)}for(let H=0;H<P;H++)for(let N=0;N<2*(P-H)-1;N++){const C=Math.floor(N/2);N%2===0?(v(z[H][C+1]),v(z[H+1][C]),v(z[H][C])):(v(z[H][C+1]),v(z[H+1][C+1]),v(z[H+1][C]))}}function p(U){const L=new V;for(let R=0;R<c.length;R+=3)L.x=c[R+0],L.y=c[R+1],L.z=c[R+2],L.normalize().multiplyScalar(U),c[R+0]=L.x,c[R+1]=L.y,c[R+2]=L.z}function _(){const U=new V;for(let L=0;L<c.length;L+=3){U.x=c[L+0],U.y=c[L+1],U.z=c[L+2];const R=M(U)/2/Math.PI+.5,B=x(U)/Math.PI+.5;h.push(R,1-B)}b(),m()}function m(){for(let U=0;U<h.length;U+=6){const L=h[U+0],R=h[U+2],B=h[U+4],P=Math.max(L,R,B),z=Math.min(L,R,B);P>.9&&z<.1&&(L<.2&&(h[U+0]+=1),R<.2&&(h[U+2]+=1),B<.2&&(h[U+4]+=1))}}function v(U){c.push(U.x,U.y,U.z)}function S(U,L){const R=U*3;L.x=t[R+0],L.y=t[R+1],L.z=t[R+2]}function b(){const U=new V,L=new V,R=new V,B=new V,P=new le,z=new le,H=new le;for(let N=0,C=0;N<c.length;N+=9,C+=6){U.set(c[N+0],c[N+1],c[N+2]),L.set(c[N+3],c[N+4],c[N+5]),R.set(c[N+6],c[N+7],c[N+8]),P.set(h[C+0],h[C+1]),z.set(h[C+2],h[C+3]),H.set(h[C+4],h[C+5]),B.copy(U).add(L).add(R).divideScalar(3);const k=M(B);T(P,C+0,U,k),T(z,C+2,L,k),T(H,C+4,R,k)}}function T(U,L,R,B){B<0&&U.x===1&&(h[L]=U.x-1),R.x===0&&R.z===0&&(h[L]=B/2/Math.PI+.5)}function M(U){return Math.atan2(U.z,-U.x)}function x(U){return Math.atan2(-U.y,Math.sqrt(U.x*U.x+U.z*U.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Af(t.vertices,t.indices,t.radius,t.details)}}class o0 extends Af{constructor(t=1,i=0){const s=(1+Math.sqrt(5))/2,l=1/s,c=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-s,0,-l,s,0,l,-s,0,l,s,-l,-s,0,-l,s,0,l,-s,0,l,s,0,-s,0,-l,s,0,-l,-s,0,l,s,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(c,h,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new o0(t.radius,t.detail)}}class Mf extends Af{constructor(t=1,i=0){const s=(1+Math.sqrt(5))/2,l=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],c=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(l,c,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Mf(t.radius,t.detail)}}class sc extends un{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),g=Math.floor(l),p=d+1,_=g+1,m=t/d,v=i/g,S=[],b=[],T=[],M=[];for(let x=0;x<_;x++){const U=x*v-h;for(let L=0;L<p;L++){const R=L*m-c;b.push(R,-U,0),T.push(0,0,1),M.push(L/d),M.push(1-x/g)}}for(let x=0;x<g;x++)for(let U=0;U<d;U++){const L=U+p*x,R=U+p*(x+1),B=U+1+p*(x+1),P=U+1+p*x;S.push(L,R,P),S.push(R,B,P)}this.setIndex(S),this.setAttribute("position",new He(b,3)),this.setAttribute("normal",new He(T,3)),this.setAttribute("uv",new He(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.width,t.height,t.widthSegments,t.heightSegments)}}class rc extends un{constructor(t=.5,i=1,s=32,l=1,c=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],g=[],p=[],_=[];let m=t;const v=(i-t)/l,S=new V,b=new le;for(let T=0;T<=l;T++){for(let M=0;M<=s;M++){const x=c+M/s*h;S.x=m*Math.cos(x),S.y=m*Math.sin(x),g.push(S.x,S.y,S.z),p.push(0,0,1),b.x=(S.x/i+1)/2,b.y=(S.y/i+1)/2,_.push(b.x,b.y)}m+=v}for(let T=0;T<l;T++){const M=T*(s+1);for(let x=0;x<s;x++){const U=x+M,L=U,R=U+s+1,B=U+s+2,P=U+1;d.push(L,R,P),d.push(R,B,P)}}this.setIndex(d),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class wf extends un{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const g=Math.min(h+d,Math.PI);let p=0;const _=[],m=new V,v=new V,S=[],b=[],T=[],M=[];for(let x=0;x<=s;x++){const U=[],L=x/s;let R=0;x===0&&h===0?R=.5/i:x===s&&g===Math.PI&&(R=-.5/i);for(let B=0;B<=i;B++){const P=B/i;m.x=-t*Math.cos(l+P*c)*Math.sin(h+L*d),m.y=t*Math.cos(h+L*d),m.z=t*Math.sin(l+P*c)*Math.sin(h+L*d),b.push(m.x,m.y,m.z),v.copy(m).normalize(),T.push(v.x,v.y,v.z),M.push(P+R,1-L),U.push(p++)}_.push(U)}for(let x=0;x<s;x++)for(let U=0;U<i;U++){const L=_[x][U+1],R=_[x][U],B=_[x+1][U],P=_[x+1][U+1];(x!==0||h>0)&&S.push(L,R,P),(x!==s-1||g<Math.PI)&&S.push(R,B,P)}this.setIndex(S),this.setAttribute("position",new He(b,3)),this.setAttribute("normal",new He(T,3)),this.setAttribute("uv",new He(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wf(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class BA extends un{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const i=[],s=new Set,l=new V,c=new V;if(t.index!==null){const h=t.attributes.position,d=t.index;let g=t.groups;g.length===0&&(g=[{start:0,count:d.count,materialIndex:0}]);for(let p=0,_=g.length;p<_;++p){const m=g[p],v=m.start,S=m.count;for(let b=v,T=v+S;b<T;b+=3)for(let M=0;M<3;M++){const x=d.getX(b+M),U=d.getX(b+(M+1)%3);l.fromBufferAttribute(h,x),c.fromBufferAttribute(h,U),lx(l,c,s)===!0&&(i.push(l.x,l.y,l.z),i.push(c.x,c.y,c.z))}}}else{const h=t.attributes.position;for(let d=0,g=h.count/3;d<g;d++)for(let p=0;p<3;p++){const _=3*d+p,m=3*d+(p+1)%3;l.fromBufferAttribute(h,_),c.fromBufferAttribute(h,m),lx(l,c,s)===!0&&(i.push(l.x,l.y,l.z),i.push(c.x,c.y,c.z))}}this.setAttribute("position",new He(i,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function lx(o,t,i){const s=`${o.x},${o.y},${o.z}-${t.x},${t.y},${t.z}`,l=`${t.x},${t.y},${t.z}-${o.x},${o.y},${o.z}`;return i.has(s)===!0||i.has(l)===!0?!1:(i.add(s),i.add(l),!0)}class B1 extends Ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jm,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Om extends Ls{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jm,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Xm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class FA extends Ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class HA extends Ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class GA extends ac{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class F1 extends An{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class H1 extends F1{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}}const Np=new rn,cx=new V,ux=new V;class VA{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=_a,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new a0,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;cx.setFromMatrixPosition(t.matrixWorld),i.position.copy(cx),ux.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(ux),i.updateMatrixWorld(),Np.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Np,i.coordinateSystem,i.reversedDepth),i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Np)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class l0 extends D1{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,g=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,h=c+p*this.view.width,d-=_*this.view.offsetY,g=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class kA extends VA{constructor(){super(new l0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zm extends F1{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new kA}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jA extends un{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class XA extends Ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Pm extends UA{constructor(t,i,s=1){super(t,i),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const i=super.clone(t);return i.meshPerAttribute=this.meshPerAttribute,i}toJSON(t){const i=super.toJSON(t);return i.isInstancedInterleavedBuffer=!0,i.meshPerAttribute=this.meshPerAttribute,i}}const fx=new rn;class qA{constructor(t,i,s=0,l=1/0){this.ray=new ic(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new e0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return fx.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fx),this}intersectObject(t,i=!0,s=[]){return Im(t,this,s,i),s.sort(hx),s}intersectObjects(t,i=!0,s=[]){for(let l=0,c=t.length;l<c;l++)Im(t[l],this,s,i);return s.sort(hx),s}}function hx(o,t){return o.distance-t.distance}function Im(o,t,i,s){let l=!0;if(o.layers.test(t.layers)&&o.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)Im(c[h],t,i,!0)}}class dx{constructor(t=1,i=0,s=0){this.radius=t,this.phi=i,this.theta=s}set(t,i,s){return this.radius=t,this.phi=i,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=de(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,i,s){return this.radius=Math.sqrt(t*t+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(de(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const px=new V,Ju=new V,To=new V,Ao=new V,Up=new V,YA=new V,WA=new V;class ZA{constructor(t=new V,i=new V){this.start=t,this.end=i}set(t,i){return this.start.copy(t),this.end.copy(i),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,i){return this.delta(i).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,i){px.subVectors(t,this.start),Ju.subVectors(this.end,this.start);const s=Ju.dot(Ju);let c=Ju.dot(px)/s;return i&&(c=de(c,0,1)),c}closestPointToPoint(t,i,s){const l=this.closestPointToPointParameter(t,i);return this.delta(s).multiplyScalar(l).add(this.start)}distanceSqToLine3(t,i=YA,s=WA){const l=10000000000000001e-32;let c,h;const d=this.start,g=t.start,p=this.end,_=t.end;To.subVectors(p,d),Ao.subVectors(_,g),Up.subVectors(d,g);const m=To.dot(To),v=Ao.dot(Ao),S=Ao.dot(Up);if(m<=l&&v<=l)return i.copy(d),s.copy(g),i.sub(s),i.dot(i);if(m<=l)c=0,h=S/v,h=de(h,0,1);else{const b=To.dot(Up);if(v<=l)h=0,c=de(-b/m,0,1);else{const T=To.dot(Ao),M=m*v-T*T;M!==0?c=de((T*S-b*v)/M,0,1):c=0,h=(T*c+S)/v,h<0?(h=0,c=de(-b/m,0,1)):h>1&&(h=1,c=de((T-b)/m,0,1))}}return i.copy(d).add(To.multiplyScalar(c)),s.copy(g).add(Ao.multiplyScalar(h)),i.sub(s),i.dot(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class KA extends O1{constructor(t=10,i=10,s=4473924,l=8947848){s=new _e(s),l=new _e(l);const c=i/2,h=t/i,d=t/2,g=[],p=[];for(let v=0,S=0,b=-d;v<=i;v++,b+=h){g.push(-d,0,b,d,0,b),g.push(b,0,-d,b,0,d);const T=v===c?s:l;T.toArray(p,S),S+=3,T.toArray(p,S),S+=3,T.toArray(p,S),S+=3,T.toArray(p,S),S+=3}const _=new un;_.setAttribute("position",new He(g,3)),_.setAttribute("color",new He(p,3));const m=new ac({vertexColors:!0,toneMapped:!1});super(_,m),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const $u=new ya;class QA extends O1{constructor(t,i=16776960){const s=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),l=new Float32Array(24),c=new un;c.setIndex(new ai(s,1)),c.setAttribute("position",new ai(l,3)),super(c,new ac({color:i,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&$u.setFromObject(this.object),$u.isEmpty())return;const t=$u.min,i=$u.max,s=this.geometry.attributes.position,l=s.array;l[0]=i.x,l[1]=i.y,l[2]=i.z,l[3]=t.x,l[4]=i.y,l[5]=i.z,l[6]=t.x,l[7]=t.y,l[8]=i.z,l[9]=i.x,l[10]=t.y,l[11]=i.z,l[12]=i.x,l[13]=i.y,l[14]=t.z,l[15]=t.x,l[16]=i.y,l[17]=t.z,l[18]=t.x,l[19]=t.y,l[20]=t.z,l[21]=i.x,l[22]=t.y,l[23]=t.z,s.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,i){return super.copy(t,i),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}let JA=class extends Mr{constructor(t,i=null){super(),this.object=t,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function mx(o,t,i,s){const l=$A(s);switch(i){case y1:return o*t;case S1:return o*t/l.components*l.byteLength;case Zm:return o*t/l.components*l.byteLength;case M1:return o*t*2/l.components*l.byteLength;case Km:return o*t*2/l.components*l.byteLength;case x1:return o*t*3/l.components*l.byteLength;case Ki:return o*t*4/l.components*l.byteLength;case Qm:return o*t*4/l.components*l.byteLength;case uf:case ff:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case hf:case df:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case sm:case om:return Math.max(o,16)*Math.max(t,8)/4;case am:case rm:return Math.max(o,8)*Math.max(t,8)/2;case lm:case cm:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case um:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case fm:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case hm:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case dm:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case pm:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case mm:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case gm:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case _m:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case vm:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case ym:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case xm:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Sm:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Mm:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Em:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case bm:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Tm:case Am:case wm:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Rm:case Cm:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Dm:case Nm:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function $A(o){switch(o){case _a:case m1:return{byteLength:1,components:1};case Wl:case g1:case nc:return{byteLength:2,components:1};case Ym:case Wm:return{byteLength:2,components:4};case yr:case qm:case ja:return{byteLength:4,components:1};case _1:case v1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jm);function G1(){let o=null,t=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function tw(o){const t=new WeakMap;function i(d,g){const p=d.array,_=d.usage,m=p.byteLength,v=o.createBuffer();o.bindBuffer(g,v),o.bufferData(g,p,_),d.onUploadCallback();let S;if(p instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=o.SHORT;else if(p instanceof Uint32Array)S=o.UNSIGNED_INT;else if(p instanceof Int32Array)S=o.INT;else if(p instanceof Int8Array)S=o.BYTE;else if(p instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,g,p){const _=g.array,m=g.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,_);else{m.sort((S,b)=>S.start-b.start);let v=0;for(let S=1;S<m.length;S++){const b=m[v],T=m[S];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++v,m[v]=T)}m.length=v+1;for(let S=0,b=m.length;S<b;S++){const T=m[S];o.bufferSubData(p,T.start*_.BYTES_PER_ELEMENT,_,T.start,T.count)}g.clearUpdateRanges()}g.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const g=t.get(d);g&&(o.deleteBuffer(g.buffer),t.delete(d))}function h(d,g){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=t.get(d);if(p===void 0)t.set(d,i(d,g));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,g),p.version=d.version}}return{get:l,remove:c,update:h}}var ew=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nw=`#ifdef USE_ALPHAHASH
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
#endif`,iw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,aw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ow=`#ifdef USE_AOMAP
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
#endif`,lw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cw=`#ifdef USE_BATCHING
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
#endif`,uw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pw=`#ifdef USE_IRIDESCENCE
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
#endif`,mw=`#ifdef USE_BUMPMAP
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
#endif`,gw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_w=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ew=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bw=`#define PI 3.141592653589793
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
} // validated`,Tw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Aw=`vec3 transformedNormal = objectNormal;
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
#endif`,ww=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lw=`#ifdef USE_ENVMAP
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
#endif`,Ow=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zw=`#ifdef USE_ENVMAP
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
#endif`,Pw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iw=`#ifdef USE_ENVMAP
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
#endif`,Bw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vw=`#ifdef USE_GRADIENTMAP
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
}`,kw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qw=`uniform bool receiveShadow;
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
#endif`,Yw=`#ifdef USE_ENVMAP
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
#endif`,Ww=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jw=`PhysicalMaterial material;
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
#endif`,$w=`struct PhysicalMaterial {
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
}`,t3=`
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
#endif`,e3=`#if defined( RE_IndirectDiffuse )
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
#endif`,n3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u3=`#if defined( USE_POINTS_UV )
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
#endif`,f3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g3=`#ifdef USE_MORPHTARGETS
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
#endif`,_3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E3=`#ifdef USE_NORMALMAP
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
#endif`,b3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,I3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F3=`float getShadowMask() {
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
}`,H3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G3=`#ifdef USE_SKINNING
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
#endif`,V3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k3=`#ifdef USE_SKINNING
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
#endif`,j3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W3=`#ifdef USE_TRANSMISSION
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
#endif`,Z3=`#ifdef USE_TRANSMISSION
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
#endif`,K3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eR=`uniform sampler2D t2D;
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
}`,nR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iR=`#ifdef ENVMAP_TYPE_CUBE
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
}`,aR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rR=`#include <common>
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
}`,oR=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lR=`#define DISTANCE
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
}`,cR=`#define DISTANCE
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
}`,uR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hR=`uniform float scale;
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
}`,dR=`uniform vec3 diffuse;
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
}`,pR=`#include <common>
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
}`,mR=`uniform vec3 diffuse;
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
}`,gR=`#define LAMBERT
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
}`,_R=`#define LAMBERT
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
}`,vR=`#define MATCAP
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
}`,yR=`#define MATCAP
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
}`,xR=`#define NORMAL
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
}`,SR=`#define NORMAL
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
}`,MR=`#define PHONG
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
}`,ER=`#define PHONG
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
}`,bR=`#define STANDARD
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
}`,TR=`#define STANDARD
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
}`,AR=`#define TOON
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
}`,wR=`#define TOON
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
}`,RR=`uniform float size;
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
}`,CR=`uniform vec3 diffuse;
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
}`,DR=`#include <common>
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
}`,NR=`uniform vec3 color;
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
}`,UR=`uniform float rotation;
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
}`,LR=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:ew,alphahash_pars_fragment:nw,alphamap_fragment:iw,alphamap_pars_fragment:aw,alphatest_fragment:sw,alphatest_pars_fragment:rw,aomap_fragment:ow,aomap_pars_fragment:lw,batching_pars_vertex:cw,batching_vertex:uw,begin_vertex:fw,beginnormal_vertex:hw,bsdfs:dw,iridescence_fragment:pw,bumpmap_pars_fragment:mw,clipping_planes_fragment:gw,clipping_planes_pars_fragment:_w,clipping_planes_pars_vertex:vw,clipping_planes_vertex:yw,color_fragment:xw,color_pars_fragment:Sw,color_pars_vertex:Mw,color_vertex:Ew,common:bw,cube_uv_reflection_fragment:Tw,defaultnormal_vertex:Aw,displacementmap_pars_vertex:ww,displacementmap_vertex:Rw,emissivemap_fragment:Cw,emissivemap_pars_fragment:Dw,colorspace_fragment:Nw,colorspace_pars_fragment:Uw,envmap_fragment:Lw,envmap_common_pars_fragment:Ow,envmap_pars_fragment:zw,envmap_pars_vertex:Pw,envmap_physical_pars_fragment:Yw,envmap_vertex:Iw,fog_vertex:Bw,fog_pars_vertex:Fw,fog_fragment:Hw,fog_pars_fragment:Gw,gradientmap_pars_fragment:Vw,lightmap_pars_fragment:kw,lights_lambert_fragment:jw,lights_lambert_pars_fragment:Xw,lights_pars_begin:qw,lights_toon_fragment:Ww,lights_toon_pars_fragment:Zw,lights_phong_fragment:Kw,lights_phong_pars_fragment:Qw,lights_physical_fragment:Jw,lights_physical_pars_fragment:$w,lights_fragment_begin:t3,lights_fragment_maps:e3,lights_fragment_end:n3,logdepthbuf_fragment:i3,logdepthbuf_pars_fragment:a3,logdepthbuf_pars_vertex:s3,logdepthbuf_vertex:r3,map_fragment:o3,map_pars_fragment:l3,map_particle_fragment:c3,map_particle_pars_fragment:u3,metalnessmap_fragment:f3,metalnessmap_pars_fragment:h3,morphinstance_vertex:d3,morphcolor_vertex:p3,morphnormal_vertex:m3,morphtarget_pars_vertex:g3,morphtarget_vertex:_3,normal_fragment_begin:v3,normal_fragment_maps:y3,normal_pars_fragment:x3,normal_pars_vertex:S3,normal_vertex:M3,normalmap_pars_fragment:E3,clearcoat_normal_fragment_begin:b3,clearcoat_normal_fragment_maps:T3,clearcoat_pars_fragment:A3,iridescence_pars_fragment:w3,opaque_fragment:R3,packing:C3,premultiplied_alpha_fragment:D3,project_vertex:N3,dithering_fragment:U3,dithering_pars_fragment:L3,roughnessmap_fragment:O3,roughnessmap_pars_fragment:z3,shadowmap_pars_fragment:P3,shadowmap_pars_vertex:I3,shadowmap_vertex:B3,shadowmask_pars_fragment:F3,skinbase_vertex:H3,skinning_pars_vertex:G3,skinning_vertex:V3,skinnormal_vertex:k3,specularmap_fragment:j3,specularmap_pars_fragment:X3,tonemapping_fragment:q3,tonemapping_pars_fragment:Y3,transmission_fragment:W3,transmission_pars_fragment:Z3,uv_pars_fragment:K3,uv_pars_vertex:Q3,uv_vertex:J3,worldpos_vertex:$3,background_vert:tR,background_frag:eR,backgroundCube_vert:nR,backgroundCube_frag:iR,cube_vert:aR,cube_frag:sR,depth_vert:rR,depth_frag:oR,distanceRGBA_vert:lR,distanceRGBA_frag:cR,equirect_vert:uR,equirect_frag:fR,linedashed_vert:hR,linedashed_frag:dR,meshbasic_vert:pR,meshbasic_frag:mR,meshlambert_vert:gR,meshlambert_frag:_R,meshmatcap_vert:vR,meshmatcap_frag:yR,meshnormal_vert:xR,meshnormal_frag:SR,meshphong_vert:MR,meshphong_frag:ER,meshphysical_vert:bR,meshphysical_frag:TR,meshtoon_vert:AR,meshtoon_frag:wR,points_vert:RR,points_frag:CR,shadow_vert:DR,shadow_frag:NR,sprite_vert:UR,sprite_frag:LR},It={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},hi={basic:{uniforms:ei([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:ei([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new _e(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:ei([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:ei([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:ei([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new _e(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:ei([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:ei([It.points,It.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:ei([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:ei([It.common,It.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:ei([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:ei([It.sprite,It.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:ei([It.common,It.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:ei([It.lights,It.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};hi.physical={uniforms:ei([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const tf={r:0,b:0,g:0},lr=new Ji,OR=new rn;function zR(o,t,i,s,l,c,h){const d=new _e(0);let g=c===!0?0:1,p,_,m=null,v=0,S=null;function b(L){let R=L.isScene===!0?L.background:null;return R&&R.isTexture&&(R=(L.backgroundBlurriness>0?i:t).get(R)),R}function T(L){let R=!1;const B=b(L);B===null?x(d,g):B&&B.isColor&&(x(B,1),R=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?s.buffers.color.setClear(0,0,0,1,h):P==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||R)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(L,R){const B=b(R);B&&(B.isCubeTexture||B.mapping===Tf)?(_===void 0&&(_=new pn(new br(1,1,1),new va({name:"BackgroundCubeMaterial",uniforms:Go(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(P,z,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(_)),lr.copy(R.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),_.material.uniforms.envMap.value=B,_.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(OR.makeRotationFromEuler(lr)),_.material.toneMapped=Oe.getTransfer(B.colorSpace)!==Qe,(m!==B||v!==B.version||S!==o.toneMapping)&&(_.material.needsUpdate=!0,m=B,v=B.version,S=o.toneMapping),_.layers.enableAll(),L.unshift(_,_.geometry,_.material,0,0,null)):B&&B.isTexture&&(p===void 0&&(p=new pn(new sc(2,2),new va({name:"BackgroundMaterial",uniforms:Go(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=B,p.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,p.material.toneMapped=Oe.getTransfer(B.colorSpace)!==Qe,B.matrixAutoUpdate===!0&&B.updateMatrix(),p.material.uniforms.uvTransform.value.copy(B.matrix),(m!==B||v!==B.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,m=B,v=B.version,S=o.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null))}function x(L,R){L.getRGB(tf,C1(o)),s.buffers.color.setClear(tf.r,tf.g,tf.b,R,h)}function U(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(L,R=1){d.set(L),g=R,x(d,g)},getClearAlpha:function(){return g},setClearAlpha:function(L){g=L,x(d,g)},render:T,addToRenderList:M,dispose:U}}function PR(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=v(null);let c=l,h=!1;function d(C,k,Q,lt,gt){let ft=!1;const q=m(lt,Q,k);c!==q&&(c=q,p(c.object)),ft=S(C,lt,Q,gt),ft&&b(C,lt,Q,gt),gt!==null&&t.update(gt,o.ELEMENT_ARRAY_BUFFER),(ft||h)&&(h=!1,R(C,k,Q,lt),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(gt).buffer))}function g(){return o.createVertexArray()}function p(C){return o.bindVertexArray(C)}function _(C){return o.deleteVertexArray(C)}function m(C,k,Q){const lt=Q.wireframe===!0;let gt=s[C.id];gt===void 0&&(gt={},s[C.id]=gt);let ft=gt[k.id];ft===void 0&&(ft={},gt[k.id]=ft);let q=ft[lt];return q===void 0&&(q=v(g()),ft[lt]=q),q}function v(C){const k=[],Q=[],lt=[];for(let gt=0;gt<i;gt++)k[gt]=0,Q[gt]=0,lt[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:Q,attributeDivisors:lt,object:C,attributes:{},index:null}}function S(C,k,Q,lt){const gt=c.attributes,ft=k.attributes;let q=0;const ot=Q.getAttributes();for(const J in ot)if(ot[J].location>=0){const Tt=gt[J];let Bt=ft[J];if(Bt===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(Bt=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(Bt=C.instanceColor)),Tt===void 0||Tt.attribute!==Bt||Bt&&Tt.data!==Bt.data)return!0;q++}return c.attributesNum!==q||c.index!==lt}function b(C,k,Q,lt){const gt={},ft=k.attributes;let q=0;const ot=Q.getAttributes();for(const J in ot)if(ot[J].location>=0){let Tt=ft[J];Tt===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(Tt=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(Tt=C.instanceColor));const Bt={};Bt.attribute=Tt,Tt&&Tt.data&&(Bt.data=Tt.data),gt[J]=Bt,q++}c.attributes=gt,c.attributesNum=q,c.index=lt}function T(){const C=c.newAttributes;for(let k=0,Q=C.length;k<Q;k++)C[k]=0}function M(C){x(C,0)}function x(C,k){const Q=c.newAttributes,lt=c.enabledAttributes,gt=c.attributeDivisors;Q[C]=1,lt[C]===0&&(o.enableVertexAttribArray(C),lt[C]=1),gt[C]!==k&&(o.vertexAttribDivisor(C,k),gt[C]=k)}function U(){const C=c.newAttributes,k=c.enabledAttributes;for(let Q=0,lt=k.length;Q<lt;Q++)k[Q]!==C[Q]&&(o.disableVertexAttribArray(Q),k[Q]=0)}function L(C,k,Q,lt,gt,ft,q){q===!0?o.vertexAttribIPointer(C,k,Q,gt,ft):o.vertexAttribPointer(C,k,Q,lt,gt,ft)}function R(C,k,Q,lt){T();const gt=lt.attributes,ft=Q.getAttributes(),q=k.defaultAttributeValues;for(const ot in ft){const J=ft[ot];if(J.location>=0){let St=gt[ot];if(St===void 0&&(ot==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),ot==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),St!==void 0){const Tt=St.normalized,Bt=St.itemSize,ie=t.get(St);if(ie===void 0)continue;const be=ie.buffer,G=ie.type,dt=ie.bytesPerElement,et=G===o.INT||G===o.UNSIGNED_INT||St.gpuType===qm;if(St.isInterleavedBufferAttribute){const st=St.data,wt=st.stride,At=St.offset;if(st.isInstancedInterleavedBuffer){for(let Ct=0;Ct<J.locationSize;Ct++)x(J.location+Ct,st.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ct=0;Ct<J.locationSize;Ct++)M(J.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,be);for(let Ct=0;Ct<J.locationSize;Ct++)L(J.location+Ct,Bt/J.locationSize,G,Tt,wt*dt,(At+Bt/J.locationSize*Ct)*dt,et)}else{if(St.isInstancedBufferAttribute){for(let st=0;st<J.locationSize;st++)x(J.location+st,St.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let st=0;st<J.locationSize;st++)M(J.location+st);o.bindBuffer(o.ARRAY_BUFFER,be);for(let st=0;st<J.locationSize;st++)L(J.location+st,Bt/J.locationSize,G,Tt,Bt*dt,Bt/J.locationSize*st*dt,et)}}else if(q!==void 0){const Tt=q[ot];if(Tt!==void 0)switch(Tt.length){case 2:o.vertexAttrib2fv(J.location,Tt);break;case 3:o.vertexAttrib3fv(J.location,Tt);break;case 4:o.vertexAttrib4fv(J.location,Tt);break;default:o.vertexAttrib1fv(J.location,Tt)}}}}U()}function B(){H();for(const C in s){const k=s[C];for(const Q in k){const lt=k[Q];for(const gt in lt)_(lt[gt].object),delete lt[gt];delete k[Q]}delete s[C]}}function P(C){if(s[C.id]===void 0)return;const k=s[C.id];for(const Q in k){const lt=k[Q];for(const gt in lt)_(lt[gt].object),delete lt[gt];delete k[Q]}delete s[C.id]}function z(C){for(const k in s){const Q=s[k];if(Q[C.id]===void 0)continue;const lt=Q[C.id];for(const gt in lt)_(lt[gt].object),delete lt[gt];delete Q[C.id]}}function H(){N(),h=!0,c!==l&&(c=l,p(c.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:H,resetDefaultState:N,dispose:B,releaseStatesOfGeometry:P,releaseStatesOfProgram:z,initAttributes:T,enableAttribute:M,disableUnusedAttributes:U}}function IR(o,t,i){let s;function l(p){s=p}function c(p,_){o.drawArrays(s,p,_),i.update(_,s,1)}function h(p,_,m){m!==0&&(o.drawArraysInstanced(s,p,_,m),i.update(_,s,m))}function d(p,_,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,_,0,m);let S=0;for(let b=0;b<m;b++)S+=_[b];i.update(S,s,1)}function g(p,_,m,v){if(m===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let b=0;b<p.length;b++)h(p[b],_[b],v[b]);else{S.multiDrawArraysInstancedWEBGL(s,p,0,_,0,v,0,m);let b=0;for(let T=0;T<m;T++)b+=_[T]*v[T];i.update(b,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=g}function BR(o,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(z){return!(z!==Ki&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const H=z===nc&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==_a&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ja&&!H)}function g(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const _=g(p);_!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const m=i.logarithmicDepthBuffer===!0,v=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),R=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),B=b>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:g,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:v,maxTextures:S,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:R,vertexTextures:B,maxSamples:P}}function FR(o){const t=this;let i=null,s=0,l=!1,c=!1;const h=new ka,d=new ve,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(m,v){const S=m.length!==0||v||s!==0||l;return l=v,s=m.length,S},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(m,v){i=_(m,v,0)},this.setState=function(m,v,S){const b=m.clippingPlanes,T=m.clipIntersection,M=m.clipShadows,x=o.get(m);if(!l||b===null||b.length===0||c&&!M)c?_(null):p();else{const U=c?0:s,L=U*4;let R=x.clippingState||null;g.value=R,R=_(b,v,L,S);for(let B=0;B!==L;++B)R[B]=i[B];x.clippingState=R,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=U}};function p(){g.value!==i&&(g.value=i,g.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function _(m,v,S,b){const T=m!==null?m.length:0;let M=null;if(T!==0){if(M=g.value,b!==!0||M===null){const x=S+T*4,U=v.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<x)&&(M=new Float32Array(x));for(let L=0,R=S;L!==T;++L,R+=4)h.copy(m[L]).applyMatrix4(U,d),h.normal.toArray(M,R),M[R+3]=h.constant}g.value=M,g.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,M}}function HR(o){let t=new WeakMap;function i(h,d){return d===em?h.mapping=Bo:d===nm&&(h.mapping=Fo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===em||d===nm)if(t.has(h)){const g=t.get(h).texture;return i(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const p=new DA(g.height);return p.fromEquirectangularTexture(o,h),t.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}const No=4,gx=[.125,.215,.35,.446,.526,.582],hr=20,Lp=new l0,_x=new _e;let Op=null,zp=0,Pp=0,Ip=!1;const ur=(1+Math.sqrt(5))/2,wo=1/ur,vx=[new V(-ur,wo,0),new V(ur,wo,0),new V(-wo,0,ur),new V(wo,0,ur),new V(0,ur,-wo),new V(0,ur,wo),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],GR=new V;class yx{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=GR}=c;Op=this._renderer.getRenderTarget(),zp=this._renderer.getActiveCubeFace(),Pp=this._renderer.getActiveMipmapLevel(),Ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const g=this._allocateTargets();return g.depthBuffer=!0,this._sceneToCubeUV(t,s,l,g,d),i>0&&this._blur(g,0,0,i),this._applyPMREM(g),this._cleanup(g),g}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Op,zp,Pp),this._renderer.xr.enabled=Ip,t.scissorTest=!1,ef(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===Bo||t.mapping===Fo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Op=this._renderer.getRenderTarget(),zp=this._renderer.getActiveCubeFace(),Pp=this._renderer.getActiveMipmapLevel(),Ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ma,minFilter:ma,generateMipmaps:!1,type:nc,format:Ki,colorSpace:Ho,depthBuffer:!1},l=xx(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xx(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=VR(c)),this._blurMaterial=kR(c,t,i)}return l}_compileMaterial(t){const i=new pn(this._lodPlanes[0],t);this._renderer.compile(i,Lp)}_sceneToCubeUV(t,i,s,l,c){const g=new Ii(90,1,i,s),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],m=this._renderer,v=m.autoClear,S=m.toneMapping;m.getClearColor(_x),m.toneMapping=Ns,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null));const T=new Oo({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),M=new pn(new br,T);let x=!1;const U=t.background;U?U.isColor&&(T.color.copy(U),t.background=null,x=!0):(T.color.copy(_x),x=!0);for(let L=0;L<6;L++){const R=L%3;R===0?(g.up.set(0,p[L],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x+_[L],c.y,c.z)):R===1?(g.up.set(0,0,p[L]),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y+_[L],c.z)):(g.up.set(0,p[L],0),g.position.set(c.x,c.y,c.z),g.lookAt(c.x,c.y,c.z+_[L]));const B=this._cubeSize;ef(l,R*B,L>2?B:0,B,B),m.setRenderTarget(l),x&&m.render(M,g),m.render(t,g)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=S,m.autoClear=v,t.background=U}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===Bo||t.mapping===Fo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mx()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sx());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new pn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const g=this._cubeSize;ef(i,0,0,3*g,2*g),s.setRenderTarget(i),s.render(h,Lp)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=vx[(l-c-1)%vx.length];this._blur(t,c-1,c,h,d)}i.autoClear=s}_blur(t,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,s,l,"latitudinal",c),this._halfBlur(h,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,h,d){const g=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,m=new pn(this._lodPlanes[l],p),v=p.uniforms,S=this._sizeLods[s]-1,b=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*hr-1),T=c/b,M=isFinite(c)?1+Math.floor(_*T):hr;M>hr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${hr}`);const x=[];let U=0;for(let z=0;z<hr;++z){const H=z/T,N=Math.exp(-H*H/2);x.push(N),z===0?U+=N:z<M&&(U+=2*N)}for(let z=0;z<x.length;z++)x[z]=x[z]/U;v.envMap.value=t.texture,v.samples.value=M,v.weights.value=x,v.latitudinal.value=h==="latitudinal",d&&(v.poleAxis.value=d);const{_lodMax:L}=this;v.dTheta.value=b,v.mipInt.value=L-s;const R=this._sizeLods[l],B=3*R*(l>L-No?l-L+No:0),P=4*(this._cubeSize-R);ef(i,B,P,3*R,2*R),g.setRenderTarget(i),g.render(m,Lp)}}function VR(o){const t=[],i=[],s=[];let l=o;const c=o-No+1+gx.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let g=1/d;h>o-No?g=gx[h-o+No-1]:h===0&&(g=0),s.push(g);const p=1/(d-2),_=-p,m=1+p,v=[_,_,m,_,m,m,_,_,m,m,_,m],S=6,b=6,T=3,M=2,x=1,U=new Float32Array(T*b*S),L=new Float32Array(M*b*S),R=new Float32Array(x*b*S);for(let P=0;P<S;P++){const z=P%3*2/3-1,H=P>2?0:-1,N=[z,H,0,z+2/3,H,0,z+2/3,H+1,0,z,H,0,z+2/3,H+1,0,z,H+1,0];U.set(N,T*b*P),L.set(v,M*b*P);const C=[P,P,P,P,P,P];R.set(C,x*b*P)}const B=new un;B.setAttribute("position",new ai(U,T)),B.setAttribute("uv",new ai(L,M)),B.setAttribute("faceIndex",new ai(R,x)),t.push(B),l>No&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function xx(o,t,i){const s=new Sr(o,t,i);return s.texture.mapping=Tf,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function ef(o,t,i,s,l){o.viewport.set(t,i,s,l),o.scissor.set(t,i,s,l)}function kR(o,t,i){const s=new Float32Array(hr),l=new V(0,1,0);return new va({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:c0(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Sx(){return new va({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:c0(),fragmentShader:`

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
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function Mx(){return new va({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:c0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ds,depthTest:!1,depthWrite:!1})}function c0(){return`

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
	`}function jR(o){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const g=d.mapping,p=g===em||g===nm,_=g===Bo||g===Fo;if(p||_){let m=t.get(d);const v=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new yx(o)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const S=d.image;return p&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new yx(o)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function l(d){let g=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&g++;return g===p}function c(d){const g=d.target;g.removeEventListener("dispose",c);const p=t.get(g);p!==void 0&&(t.delete(g),p.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function XR(o){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&tc("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function qR(o,t,i,s){const l={},c=new WeakMap;function h(m){const v=m.target;v.index!==null&&t.remove(v.index);for(const b in v.attributes)t.remove(v.attributes[b]);v.removeEventListener("dispose",h),delete l[v.id];const S=c.get(v);S&&(t.remove(S),c.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function d(m,v){return l[v.id]===!0||(v.addEventListener("dispose",h),l[v.id]=!0,i.memory.geometries++),v}function g(m){const v=m.attributes;for(const S in v)t.update(v[S],o.ARRAY_BUFFER)}function p(m){const v=[],S=m.index,b=m.attributes.position;let T=0;if(S!==null){const U=S.array;T=S.version;for(let L=0,R=U.length;L<R;L+=3){const B=U[L+0],P=U[L+1],z=U[L+2];v.push(B,P,P,z,z,B)}}else if(b!==void 0){const U=b.array;T=b.version;for(let L=0,R=U.length/3-1;L<R;L+=3){const B=L+0,P=L+1,z=L+2;v.push(B,P,P,z,z,B)}}else return;const M=new(b1(v)?R1:w1)(v,1);M.version=T;const x=c.get(m);x&&t.remove(x),c.set(m,M)}function _(m){const v=c.get(m);if(v){const S=m.index;S!==null&&v.version<S.version&&p(m)}else p(m);return c.get(m)}return{get:d,update:g,getWireframeAttribute:_}}function YR(o,t,i){let s;function l(v){s=v}let c,h;function d(v){c=v.type,h=v.bytesPerElement}function g(v,S){o.drawElements(s,S,c,v*h),i.update(S,s,1)}function p(v,S,b){b!==0&&(o.drawElementsInstanced(s,S,c,v*h,b),i.update(S,s,b))}function _(v,S,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,c,v,0,b);let M=0;for(let x=0;x<b;x++)M+=S[x];i.update(M,s,1)}function m(v,S,b,T){if(b===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<v.length;x++)p(v[x]/h,S[x],T[x]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,c,v,0,T,0,b);let x=0;for(let U=0;U<b;U++)x+=S[U]*T[U];i.update(x,s,1)}}this.setMode=l,this.setIndex=d,this.render=g,this.renderInstances=p,this.renderMultiDraw=_,this.renderMultiDrawInstances=m}function WR(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function ZR(o,t,i){const s=new WeakMap,l=new tn;function c(h,d,g){const p=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=_!==void 0?_.length:0;let v=s.get(d);if(v===void 0||v.count!==m){let C=function(){H.dispose(),s.delete(d),d.removeEventListener("dispose",C)};var S=C;v!==void 0&&v.texture.dispose();const b=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let R=0;b===!0&&(R=1),T===!0&&(R=2),M===!0&&(R=3);let B=d.attributes.position.count*R,P=1;B>t.maxTextureSize&&(P=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const z=new Float32Array(B*P*4*m),H=new T1(z,B,P,m);H.type=ja,H.needsUpdate=!0;const N=R*4;for(let k=0;k<m;k++){const Q=x[k],lt=U[k],gt=L[k],ft=B*P*4*k;for(let q=0;q<Q.count;q++){const ot=q*N;b===!0&&(l.fromBufferAttribute(Q,q),z[ft+ot+0]=l.x,z[ft+ot+1]=l.y,z[ft+ot+2]=l.z,z[ft+ot+3]=0),T===!0&&(l.fromBufferAttribute(lt,q),z[ft+ot+4]=l.x,z[ft+ot+5]=l.y,z[ft+ot+6]=l.z,z[ft+ot+7]=0),M===!0&&(l.fromBufferAttribute(gt,q),z[ft+ot+8]=l.x,z[ft+ot+9]=l.y,z[ft+ot+10]=l.z,z[ft+ot+11]=gt.itemSize===4?l.w:1)}}v={count:m,texture:H,size:new le(B,P)},s.set(d,v),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let M=0;M<p.length;M++)b+=p[M];const T=d.morphTargetsRelative?1:1-b;g.getUniforms().setValue(o,"morphTargetBaseInfluence",T),g.getUniforms().setValue(o,"morphTargetInfluences",p)}g.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),g.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:c}}function KR(o,t,i,s){let l=new WeakMap;function c(g){const p=s.render.frame,_=g.geometry,m=t.get(g,_);if(l.get(m)!==p&&(t.update(m),l.set(m,p)),g.isInstancedMesh&&(g.hasEventListener("dispose",d)===!1&&g.addEventListener("dispose",d),l.get(g)!==p&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),l.set(g,p))),g.isSkinnedMesh){const v=g.skeleton;l.get(v)!==p&&(v.update(),l.set(v,p))}return m}function h(){l=new WeakMap}function d(g){const p=g.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:c,dispose:h}}const V1=new ii,Ex=new P1(1,1),k1=new T1,j1=new pA,X1=new N1,bx=[],Tx=[],Ax=new Float32Array(16),wx=new Float32Array(9),Rx=new Float32Array(4);function ko(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=bx[l];if(c===void 0&&(c=new Float32Array(l),bx[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(c,d)}return c}function wn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Rn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Rf(o,t){let i=Tx[t];i===void 0&&(i=new Int32Array(t),Tx[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function QR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function JR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(wn(i,t))return;o.uniform2fv(this.addr,t),Rn(i,t)}}function $R(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(wn(i,t))return;o.uniform3fv(this.addr,t),Rn(i,t)}}function tC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(wn(i,t))return;o.uniform4fv(this.addr,t),Rn(i,t)}}function eC(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(wn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Rn(i,t)}else{if(wn(i,s))return;Rx.set(s),o.uniformMatrix2fv(this.addr,!1,Rx),Rn(i,s)}}function nC(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(wn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Rn(i,t)}else{if(wn(i,s))return;wx.set(s),o.uniformMatrix3fv(this.addr,!1,wx),Rn(i,s)}}function iC(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(wn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Rn(i,t)}else{if(wn(i,s))return;Ax.set(s),o.uniformMatrix4fv(this.addr,!1,Ax),Rn(i,s)}}function aC(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function sC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(wn(i,t))return;o.uniform2iv(this.addr,t),Rn(i,t)}}function rC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(wn(i,t))return;o.uniform3iv(this.addr,t),Rn(i,t)}}function oC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(wn(i,t))return;o.uniform4iv(this.addr,t),Rn(i,t)}}function lC(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function cC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(wn(i,t))return;o.uniform2uiv(this.addr,t),Rn(i,t)}}function uC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(wn(i,t))return;o.uniform3uiv(this.addr,t),Rn(i,t)}}function fC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(wn(i,t))return;o.uniform4uiv(this.addr,t),Rn(i,t)}}function hC(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Ex.compareFunction=E1,c=Ex):c=V1,i.setTexture2D(t||c,l)}function dC(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||j1,l)}function pC(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||X1,l)}function mC(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||k1,l)}function gC(o){switch(o){case 5126:return QR;case 35664:return JR;case 35665:return $R;case 35666:return tC;case 35674:return eC;case 35675:return nC;case 35676:return iC;case 5124:case 35670:return aC;case 35667:case 35671:return sC;case 35668:case 35672:return rC;case 35669:case 35673:return oC;case 5125:return lC;case 36294:return cC;case 36295:return uC;case 36296:return fC;case 35678:case 36198:case 36298:case 36306:case 35682:return hC;case 35679:case 36299:case 36307:return dC;case 35680:case 36300:case 36308:case 36293:return pC;case 36289:case 36303:case 36311:case 36292:return mC}}function _C(o,t){o.uniform1fv(this.addr,t)}function vC(o,t){const i=ko(t,this.size,2);o.uniform2fv(this.addr,i)}function yC(o,t){const i=ko(t,this.size,3);o.uniform3fv(this.addr,i)}function xC(o,t){const i=ko(t,this.size,4);o.uniform4fv(this.addr,i)}function SC(o,t){const i=ko(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function MC(o,t){const i=ko(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function EC(o,t){const i=ko(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function bC(o,t){o.uniform1iv(this.addr,t)}function TC(o,t){o.uniform2iv(this.addr,t)}function AC(o,t){o.uniform3iv(this.addr,t)}function wC(o,t){o.uniform4iv(this.addr,t)}function RC(o,t){o.uniform1uiv(this.addr,t)}function CC(o,t){o.uniform2uiv(this.addr,t)}function DC(o,t){o.uniform3uiv(this.addr,t)}function NC(o,t){o.uniform4uiv(this.addr,t)}function UC(o,t,i){const s=this.cache,l=t.length,c=Rf(i,l);wn(s,c)||(o.uniform1iv(this.addr,c),Rn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||V1,c[h])}function LC(o,t,i){const s=this.cache,l=t.length,c=Rf(i,l);wn(s,c)||(o.uniform1iv(this.addr,c),Rn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||j1,c[h])}function OC(o,t,i){const s=this.cache,l=t.length,c=Rf(i,l);wn(s,c)||(o.uniform1iv(this.addr,c),Rn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||X1,c[h])}function zC(o,t,i){const s=this.cache,l=t.length,c=Rf(i,l);wn(s,c)||(o.uniform1iv(this.addr,c),Rn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||k1,c[h])}function PC(o){switch(o){case 5126:return _C;case 35664:return vC;case 35665:return yC;case 35666:return xC;case 35674:return SC;case 35675:return MC;case 35676:return EC;case 5124:case 35670:return bC;case 35667:case 35671:return TC;case 35668:case 35672:return AC;case 35669:case 35673:return wC;case 5125:return RC;case 36294:return CC;case 36295:return DC;case 36296:return NC;case 35678:case 36198:case 36298:case 36306:case 35682:return UC;case 35679:case 36299:case 36307:return LC;case 35680:case 36300:case 36308:case 36293:return OC;case 36289:case 36303:case 36311:case 36292:return zC}}class IC{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=gC(i.type)}}class BC{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=PC(i.type)}}class FC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const Bp=/(\w+)(\])?(\[|\.)?/g;function Cx(o,t){o.seq.push(t),o.map[t.id]=t}function HC(o,t,i){const s=o.name,l=s.length;for(Bp.lastIndex=0;;){const c=Bp.exec(s),h=Bp.lastIndex;let d=c[1];const g=c[2]==="]",p=c[3];if(g&&(d=d|0),p===void 0||p==="["&&h+2===l){Cx(i,p===void 0?new IC(d,o,t):new BC(d,o,t));break}else{let m=i.map[d];m===void 0&&(m=new FC(d),Cx(i,m)),i=m}}}class pf{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),h=t.getUniformLocation(i,c.name);HC(c,h,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],g=s[d.id];g.needsUpdate!==!1&&d.setValue(t,g.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function Dx(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const GC=37297;let VC=0;function kC(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Nx=new ve;function jC(o){Oe._getMatrix(Nx,Oe.workingColorSpace,o);const t=`mat3( ${Nx.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case _f:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Ux(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),c=(o.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+kC(o.getShaderSource(t),d)}else return c}function XC(o,t){const i=jC(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function qC(o,t){let i;switch(t){case w2:i="Linear";break;case R2:i="Reinhard";break;case C2:i="Cineon";break;case D2:i="ACESFilmic";break;case U2:i="AgX";break;case L2:i="Neutral";break;case N2:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const nf=new V;function YC(){Oe.getLuminanceCoefficients(nf);const o=nf.x.toFixed(4),t=nf.y.toFixed(4),i=nf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kl).join(`
`)}function ZC(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function KC(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function kl(o){return o!==""}function Lx(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ox(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const QC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bm(o){return o.replace(QC,$C)}const JC=new Map;function $C(o,t){let i=xe[t];if(i===void 0){const s=JC.get(t);if(s!==void 0)i=xe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return Bm(i)}const tD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zx(o){return o.replace(tD,eD)}function eD(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Px(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function nD(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===h1?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===d1?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Va&&(t="SHADOWMAP_TYPE_VSM"),t}function iD(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Bo:case Fo:t="ENVMAP_TYPE_CUBE";break;case Tf:t="ENVMAP_TYPE_CUBE_UV";break}return t}function aD(o){let t="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Fo&&(t="ENVMAP_MODE_REFRACTION"),t}function sD(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Xm:t="ENVMAP_BLENDING_MULTIPLY";break;case T2:t="ENVMAP_BLENDING_MIX";break;case A2:t="ENVMAP_BLENDING_ADD";break}return t}function rD(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function oD(o,t,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const g=nD(i),p=iD(i),_=aD(i),m=sD(i),v=rD(i),S=WC(i),b=ZC(c),T=l.createProgram();let M,x,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(kl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(kl).join(`
`),x.length>0&&(x+=`
`)):(M=[Px(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kl).join(`
`),x=[Px(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+_:"",i.envMap?"#define "+m:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+g:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ns?"#define TONE_MAPPING":"",i.toneMapping!==Ns?xe.tonemapping_pars_fragment:"",i.toneMapping!==Ns?qC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,XC("linearToOutputTexel",i.outputColorSpace),YC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(kl).join(`
`)),h=Bm(h),h=Lx(h,i),h=Ox(h,i),d=Bm(d),d=Lx(d,i),d=Ox(d,i),h=zx(h),d=zx(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===Iy?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Iy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=U+M+h,R=U+x+d,B=Dx(l,l.VERTEX_SHADER,L),P=Dx(l,l.FRAGMENT_SHADER,R);l.attachShader(T,B),l.attachShader(T,P),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function z(k){if(o.debug.checkShaderErrors){const Q=l.getProgramInfoLog(T)||"",lt=l.getShaderInfoLog(B)||"",gt=l.getShaderInfoLog(P)||"",ft=Q.trim(),q=lt.trim(),ot=gt.trim();let J=!0,St=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(J=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,B,P);else{const Tt=Ux(l,B,"vertex"),Bt=Ux(l,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+ft+`
`+Tt+`
`+Bt)}else ft!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ft):(q===""||ot==="")&&(St=!1);St&&(k.diagnostics={runnable:J,programLog:ft,vertexShader:{log:q,prefix:M},fragmentShader:{log:ot,prefix:x}})}l.deleteShader(B),l.deleteShader(P),H=new pf(l,T),N=KC(l,T)}let H;this.getUniforms=function(){return H===void 0&&z(this),H};let N;this.getAttributes=function(){return N===void 0&&z(this),N};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(T,GC)),C},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=VC++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=B,this.fragmentShader=P,this}let lD=0;class cD{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new uD(t),i.set(t,s)),s}}class uD{constructor(t){this.id=lD++,this.code=t,this.usedTimes=0}}function fD(o,t,i,s,l,c,h){const d=new e0,g=new cD,p=new Set,_=[],m=l.logarithmicDepthBuffer,v=l.vertexTextures;let S=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(N){return p.add(N),N===0?"uv":`uv${N}`}function M(N,C,k,Q,lt){const gt=Q.fog,ft=lt.geometry,q=N.isMeshStandardMaterial?Q.environment:null,ot=(N.isMeshStandardMaterial?i:t).get(N.envMap||q),J=ot&&ot.mapping===Tf?ot.image.height:null,St=b[N.type];N.precision!==null&&(S=l.getMaxPrecision(N.precision),S!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",S,"instead."));const Tt=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Bt=Tt!==void 0?Tt.length:0;let ie=0;ft.morphAttributes.position!==void 0&&(ie=1),ft.morphAttributes.normal!==void 0&&(ie=2),ft.morphAttributes.color!==void 0&&(ie=3);let be,G,dt,et;if(St){const we=hi[St];be=we.vertexShader,G=we.fragmentShader}else be=N.vertexShader,G=N.fragmentShader,g.update(N),dt=g.getVertexShaderID(N),et=g.getFragmentShaderID(N);const st=o.getRenderTarget(),wt=o.state.buffers.depth.getReversed(),At=lt.isInstancedMesh===!0,Ct=lt.isBatchedMesh===!0,bt=!!N.map,kt=!!N.matcap,F=!!ot,ze=!!N.aoMap,Jt=!!N.lightMap,Zt=!!N.bumpMap,Ut=!!N.normalMap,ae=!!N.displacementMap,Gt=!!N.emissiveMap,ue=!!N.metalnessMap,ye=!!N.roughnessMap,We=N.anisotropy>0,O=N.clearcoat>0,w=N.dispersion>0,it=N.iridescence>0,ht=N.sheen>0,xt=N.transmission>0,pt=We&&!!N.anisotropyMap,Xt=O&&!!N.clearcoatMap,Y=O&&!!N.clearcoatNormalMap,Mt=O&&!!N.clearcoatRoughnessMap,yt=it&&!!N.iridescenceMap,Et=it&&!!N.iridescenceThicknessMap,Lt=ht&&!!N.sheenColorMap,oe=ht&&!!N.sheenRoughnessMap,$t=!!N.specularMap,Ft=!!N.specularColorMap,pe=!!N.specularIntensityMap,X=xt&&!!N.transmissionMap,Nt=xt&&!!N.thicknessMap,zt=!!N.gradientMap,qt=!!N.alphaMap,Rt=N.alphaTest>0,vt=!!N.alphaHash,Kt=!!N.extensions;let he=Ns;N.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(he=o.toneMapping);const Ze={shaderID:St,shaderType:N.type,shaderName:N.name,vertexShader:be,fragmentShader:G,defines:N.defines,customVertexShaderID:dt,customFragmentShaderID:et,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:S,batching:Ct,batchingColor:Ct&&lt._colorsTexture!==null,instancing:At,instancingColor:At&&lt.instanceColor!==null,instancingMorph:At&&lt.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:st===null?o.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ho,alphaToCoverage:!!N.alphaToCoverage,map:bt,matcap:kt,envMap:F,envMapMode:F&&ot.mapping,envMapCubeUVHeight:J,aoMap:ze,lightMap:Jt,bumpMap:Zt,normalMap:Ut,displacementMap:v&&ae,emissiveMap:Gt,normalMapObjectSpace:Ut&&N.normalMapType===I2,normalMapTangentSpace:Ut&&N.normalMapType===Jm,metalnessMap:ue,roughnessMap:ye,anisotropy:We,anisotropyMap:pt,clearcoat:O,clearcoatMap:Xt,clearcoatNormalMap:Y,clearcoatRoughnessMap:Mt,dispersion:w,iridescence:it,iridescenceMap:yt,iridescenceThicknessMap:Et,sheen:ht,sheenColorMap:Lt,sheenRoughnessMap:oe,specularMap:$t,specularColorMap:Ft,specularIntensityMap:pe,transmission:xt,transmissionMap:X,thicknessMap:Nt,gradientMap:zt,opaque:N.transparent===!1&&N.blending===Uo&&N.alphaToCoverage===!1,alphaMap:qt,alphaTest:Rt,alphaHash:vt,combine:N.combine,mapUv:bt&&T(N.map.channel),aoMapUv:ze&&T(N.aoMap.channel),lightMapUv:Jt&&T(N.lightMap.channel),bumpMapUv:Zt&&T(N.bumpMap.channel),normalMapUv:Ut&&T(N.normalMap.channel),displacementMapUv:ae&&T(N.displacementMap.channel),emissiveMapUv:Gt&&T(N.emissiveMap.channel),metalnessMapUv:ue&&T(N.metalnessMap.channel),roughnessMapUv:ye&&T(N.roughnessMap.channel),anisotropyMapUv:pt&&T(N.anisotropyMap.channel),clearcoatMapUv:Xt&&T(N.clearcoatMap.channel),clearcoatNormalMapUv:Y&&T(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&T(N.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&T(N.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&T(N.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&T(N.sheenColorMap.channel),sheenRoughnessMapUv:oe&&T(N.sheenRoughnessMap.channel),specularMapUv:$t&&T(N.specularMap.channel),specularColorMapUv:Ft&&T(N.specularColorMap.channel),specularIntensityMapUv:pe&&T(N.specularIntensityMap.channel),transmissionMapUv:X&&T(N.transmissionMap.channel),thicknessMapUv:Nt&&T(N.thicknessMap.channel),alphaMapUv:qt&&T(N.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(Ut||We),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!ft.attributes.uv&&(bt||qt),fog:!!gt,useFog:N.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:N.flatShading===!0&&N.wireframe===!1,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:wt,skinning:lt.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&k.length>0,shadowMapType:o.shadowMap.type,toneMapping:he,decodeVideoTexture:bt&&N.map.isVideoTexture===!0&&Oe.getTransfer(N.map.colorSpace)===Qe,decodeVideoTextureEmissive:Gt&&N.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(N.emissiveMap.colorSpace)===Qe,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Bi,flipSided:N.side===ni,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:Kt&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&N.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return Ze.vertexUv1s=p.has(1),Ze.vertexUv2s=p.has(2),Ze.vertexUv3s=p.has(3),p.clear(),Ze}function x(N){const C=[];if(N.shaderID?C.push(N.shaderID):(C.push(N.customVertexShaderID),C.push(N.customFragmentShaderID)),N.defines!==void 0)for(const k in N.defines)C.push(k),C.push(N.defines[k]);return N.isRawShaderMaterial===!1&&(U(C,N),L(C,N),C.push(o.outputColorSpace)),C.push(N.customProgramCacheKey),C.join()}function U(N,C){N.push(C.precision),N.push(C.outputColorSpace),N.push(C.envMapMode),N.push(C.envMapCubeUVHeight),N.push(C.mapUv),N.push(C.alphaMapUv),N.push(C.lightMapUv),N.push(C.aoMapUv),N.push(C.bumpMapUv),N.push(C.normalMapUv),N.push(C.displacementMapUv),N.push(C.emissiveMapUv),N.push(C.metalnessMapUv),N.push(C.roughnessMapUv),N.push(C.anisotropyMapUv),N.push(C.clearcoatMapUv),N.push(C.clearcoatNormalMapUv),N.push(C.clearcoatRoughnessMapUv),N.push(C.iridescenceMapUv),N.push(C.iridescenceThicknessMapUv),N.push(C.sheenColorMapUv),N.push(C.sheenRoughnessMapUv),N.push(C.specularMapUv),N.push(C.specularColorMapUv),N.push(C.specularIntensityMapUv),N.push(C.transmissionMapUv),N.push(C.thicknessMapUv),N.push(C.combine),N.push(C.fogExp2),N.push(C.sizeAttenuation),N.push(C.morphTargetsCount),N.push(C.morphAttributeCount),N.push(C.numDirLights),N.push(C.numPointLights),N.push(C.numSpotLights),N.push(C.numSpotLightMaps),N.push(C.numHemiLights),N.push(C.numRectAreaLights),N.push(C.numDirLightShadows),N.push(C.numPointLightShadows),N.push(C.numSpotLightShadows),N.push(C.numSpotLightShadowsWithMaps),N.push(C.numLightProbes),N.push(C.shadowMapType),N.push(C.toneMapping),N.push(C.numClippingPlanes),N.push(C.numClipIntersection),N.push(C.depthPacking)}function L(N,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),C.gradientMap&&d.enable(22),N.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reversedDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),N.push(d.mask)}function R(N){const C=b[N.type];let k;if(C){const Q=hi[C];k=n0.clone(Q.uniforms)}else k=N.uniforms;return k}function B(N,C){let k;for(let Q=0,lt=_.length;Q<lt;Q++){const gt=_[Q];if(gt.cacheKey===C){k=gt,++k.usedTimes;break}}return k===void 0&&(k=new oD(o,C,N,c),_.push(k)),k}function P(N){if(--N.usedTimes===0){const C=_.indexOf(N);_[C]=_[_.length-1],_.pop(),N.destroy()}}function z(N){g.remove(N)}function H(){g.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:R,acquireProgram:B,releaseProgram:P,releaseShaderCache:z,programs:_,dispose:H}}function hD(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,g){o.get(h)[d]=g}function c(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function dD(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function Ix(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Bx(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(m,v,S,b,T,M){let x=o[t];return x===void 0?(x={id:m.id,object:m,geometry:v,material:S,groupOrder:b,renderOrder:m.renderOrder,z:T,group:M},o[t]=x):(x.id=m.id,x.object=m,x.geometry=v,x.material=S,x.groupOrder=b,x.renderOrder=m.renderOrder,x.z=T,x.group=M),t++,x}function d(m,v,S,b,T,M){const x=h(m,v,S,b,T,M);S.transmission>0?s.push(x):S.transparent===!0?l.push(x):i.push(x)}function g(m,v,S,b,T,M){const x=h(m,v,S,b,T,M);S.transmission>0?s.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function p(m,v){i.length>1&&i.sort(m||dD),s.length>1&&s.sort(v||Ix),l.length>1&&l.sort(v||Ix)}function _(){for(let m=t,v=o.length;m<v;m++){const S=o[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:g,finish:_,sort:p}}function pD(){let o=new WeakMap;function t(s,l){const c=o.get(s);let h;return c===void 0?(h=new Bx,o.set(s,[h])):l>=c.length?(h=new Bx,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function mD(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new V,color:new _e};break;case"SpotLight":i={position:new V,direction:new V,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new V,color:new _e,distance:0,decay:0};break;case"HemisphereLight":i={direction:new V,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":i={color:new _e,position:new V,halfWidth:new V,halfHeight:new V};break}return o[t.id]=i,i}}}function gD(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let _D=0;function vD(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function yD(o){const t=new mD,i=gD(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new V);const l=new V,c=new rn,h=new rn;function d(p){let _=0,m=0,v=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let S=0,b=0,T=0,M=0,x=0,U=0,L=0,R=0,B=0,P=0,z=0;p.sort(vD);for(let N=0,C=p.length;N<C;N++){const k=p[N],Q=k.color,lt=k.intensity,gt=k.distance,ft=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)_+=Q.r*lt,m+=Q.g*lt,v+=Q.b*lt;else if(k.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(k.sh.coefficients[q],lt);z++}else if(k.isDirectionalLight){const q=t.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const ot=k.shadow,J=i.get(k);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,s.directionalShadow[S]=J,s.directionalShadowMap[S]=ft,s.directionalShadowMatrix[S]=k.shadow.matrix,U++}s.directional[S]=q,S++}else if(k.isSpotLight){const q=t.get(k);q.position.setFromMatrixPosition(k.matrixWorld),q.color.copy(Q).multiplyScalar(lt),q.distance=gt,q.coneCos=Math.cos(k.angle),q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),q.decay=k.decay,s.spot[T]=q;const ot=k.shadow;if(k.map&&(s.spotLightMap[B]=k.map,B++,ot.updateMatrices(k),k.castShadow&&P++),s.spotLightMatrix[T]=ot.matrix,k.castShadow){const J=i.get(k);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,s.spotShadow[T]=J,s.spotShadowMap[T]=ft,R++}T++}else if(k.isRectAreaLight){const q=t.get(k);q.color.copy(Q).multiplyScalar(lt),q.halfWidth.set(k.width*.5,0,0),q.halfHeight.set(0,k.height*.5,0),s.rectArea[M]=q,M++}else if(k.isPointLight){const q=t.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),q.distance=k.distance,q.decay=k.decay,k.castShadow){const ot=k.shadow,J=i.get(k);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,J.shadowCameraNear=ot.camera.near,J.shadowCameraFar=ot.camera.far,s.pointShadow[b]=J,s.pointShadowMap[b]=ft,s.pointShadowMatrix[b]=k.shadow.matrix,L++}s.point[b]=q,b++}else if(k.isHemisphereLight){const q=t.get(k);q.skyColor.copy(k.color).multiplyScalar(lt),q.groundColor.copy(k.groundColor).multiplyScalar(lt),s.hemi[x]=q,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=m,s.ambient[2]=v;const H=s.hash;(H.directionalLength!==S||H.pointLength!==b||H.spotLength!==T||H.rectAreaLength!==M||H.hemiLength!==x||H.numDirectionalShadows!==U||H.numPointShadows!==L||H.numSpotShadows!==R||H.numSpotMaps!==B||H.numLightProbes!==z)&&(s.directional.length=S,s.spot.length=T,s.rectArea.length=M,s.point.length=b,s.hemi.length=x,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=R+B-P,s.spotLightMap.length=B,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=z,H.directionalLength=S,H.pointLength=b,H.spotLength=T,H.rectAreaLength=M,H.hemiLength=x,H.numDirectionalShadows=U,H.numPointShadows=L,H.numSpotShadows=R,H.numSpotMaps=B,H.numLightProbes=z,s.version=_D++)}function g(p,_){let m=0,v=0,S=0,b=0,T=0;const M=_.matrixWorldInverse;for(let x=0,U=p.length;x<U;x++){const L=p[x];if(L.isDirectionalLight){const R=s.directional[m];R.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),R.direction.sub(l),R.direction.transformDirection(M),m++}else if(L.isSpotLight){const R=s.spot[S];R.position.setFromMatrixPosition(L.matrixWorld),R.position.applyMatrix4(M),R.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),R.direction.sub(l),R.direction.transformDirection(M),S++}else if(L.isRectAreaLight){const R=s.rectArea[b];R.position.setFromMatrixPosition(L.matrixWorld),R.position.applyMatrix4(M),h.identity(),c.copy(L.matrixWorld),c.premultiply(M),h.extractRotation(c),R.halfWidth.set(L.width*.5,0,0),R.halfHeight.set(0,L.height*.5,0),R.halfWidth.applyMatrix4(h),R.halfHeight.applyMatrix4(h),b++}else if(L.isPointLight){const R=s.point[v];R.position.setFromMatrixPosition(L.matrixWorld),R.position.applyMatrix4(M),v++}else if(L.isHemisphereLight){const R=s.hemi[T];R.direction.setFromMatrixPosition(L.matrixWorld),R.direction.transformDirection(M),T++}}}return{setup:d,setupView:g,state:s}}function Fx(o){const t=new yD(o),i=[],s=[];function l(_){p.camera=_,i.length=0,s.length=0}function c(_){i.push(_)}function h(_){s.push(_)}function d(){t.setup(i)}function g(_){t.setupView(i,_)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:g,pushLight:c,pushShadow:h}}function xD(o){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new Fx(o),t.set(l,[d])):c>=h.length?(d=new Fx(o),h.push(d)):d=h[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const SD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MD=`uniform sampler2D shadow_pass;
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
}`;function ED(o,t,i){let s=new a0;const l=new le,c=new le,h=new tn,d=new FA({depthPacking:P2}),g=new HA,p={},_=i.maxTextureSize,m={[Us]:ni,[ni]:Us,[Bi]:Bi},v=new va({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:SD,fragmentShader:MD}),S=v.clone();S.defines.HORIZONTAL_PASS=1;const b=new un;b.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new pn(b,v),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=h1;let x=this.type;this.render=function(P,z,H){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;const N=o.getRenderTarget(),C=o.getActiveCubeFace(),k=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(Ds),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const lt=x!==Va&&this.type===Va,gt=x===Va&&this.type!==Va;for(let ft=0,q=P.length;ft<q;ft++){const ot=P[ft],J=ot.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;l.copy(J.mapSize);const St=J.getFrameExtents();if(l.multiply(St),c.copy(J.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/St.x),l.x=c.x*St.x,J.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/St.y),l.y=c.y*St.y,J.mapSize.y=c.y)),J.map===null||lt===!0||gt===!0){const Bt=this.type!==Va?{minFilter:Qi,magFilter:Qi}:{};J.map!==null&&J.map.dispose(),J.map=new Sr(l.x,l.y,Bt),J.map.texture.name=ot.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const Tt=J.getViewportCount();for(let Bt=0;Bt<Tt;Bt++){const ie=J.getViewport(Bt);h.set(c.x*ie.x,c.y*ie.y,c.x*ie.z,c.y*ie.w),Q.viewport(h),J.updateMatrices(ot,Bt),s=J.getFrustum(),R(z,H,J.camera,ot,this.type)}J.isPointLightShadow!==!0&&this.type===Va&&U(J,H),J.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(N,C,k)};function U(P,z){const H=t.update(T);v.defines.VSM_SAMPLES!==P.blurSamples&&(v.defines.VSM_SAMPLES=P.blurSamples,S.defines.VSM_SAMPLES=P.blurSamples,v.needsUpdate=!0,S.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Sr(l.x,l.y)),v.uniforms.shadow_pass.value=P.map.texture,v.uniforms.resolution.value=P.mapSize,v.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(z,null,H,v,T,null),S.uniforms.shadow_pass.value=P.mapPass.texture,S.uniforms.resolution.value=P.mapSize,S.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(z,null,H,S,T,null)}function L(P,z,H,N){let C=null;const k=H.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(k!==void 0)C=k;else if(C=H.isPointLight===!0?g:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const Q=C.uuid,lt=z.uuid;let gt=p[Q];gt===void 0&&(gt={},p[Q]=gt);let ft=gt[lt];ft===void 0&&(ft=C.clone(),gt[lt]=ft,z.addEventListener("dispose",B)),C=ft}if(C.visible=z.visible,C.wireframe=z.wireframe,N===Va?C.side=z.shadowSide!==null?z.shadowSide:z.side:C.side=z.shadowSide!==null?z.shadowSide:m[z.side],C.alphaMap=z.alphaMap,C.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,C.map=z.map,C.clipShadows=z.clipShadows,C.clippingPlanes=z.clippingPlanes,C.clipIntersection=z.clipIntersection,C.displacementMap=z.displacementMap,C.displacementScale=z.displacementScale,C.displacementBias=z.displacementBias,C.wireframeLinewidth=z.wireframeLinewidth,C.linewidth=z.linewidth,H.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const Q=o.properties.get(C);Q.light=H}return C}function R(P,z,H,N,C){if(P.visible===!1)return;if(P.layers.test(z.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&C===Va)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,P.matrixWorld);const lt=t.update(P),gt=P.material;if(Array.isArray(gt)){const ft=lt.groups;for(let q=0,ot=ft.length;q<ot;q++){const J=ft[q],St=gt[J.materialIndex];if(St&&St.visible){const Tt=L(P,St,N,C);P.onBeforeShadow(o,P,z,H,lt,Tt,J),o.renderBufferDirect(H,null,lt,Tt,P,J),P.onAfterShadow(o,P,z,H,lt,Tt,J)}}}else if(gt.visible){const ft=L(P,gt,N,C);P.onBeforeShadow(o,P,z,H,lt,ft,null),o.renderBufferDirect(H,null,lt,ft,P,null),P.onAfterShadow(o,P,z,H,lt,ft,null)}}const Q=P.children;for(let lt=0,gt=Q.length;lt<gt;lt++)R(Q[lt],z,H,N,C)}function B(P){P.target.removeEventListener("dispose",B);for(const H in p){const N=p[H],C=P.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}const bD={[Wp]:Zp,[Kp]:$p,[Qp]:tm,[Io]:Jp,[Zp]:Wp,[$p]:Kp,[tm]:Qp,[Jp]:Io};function TD(o,t){function i(){let X=!1;const Nt=new tn;let zt=null;const qt=new tn(0,0,0,0);return{setMask:function(Rt){zt!==Rt&&!X&&(o.colorMask(Rt,Rt,Rt,Rt),zt=Rt)},setLocked:function(Rt){X=Rt},setClear:function(Rt,vt,Kt,he,Ze){Ze===!0&&(Rt*=he,vt*=he,Kt*=he),Nt.set(Rt,vt,Kt,he),qt.equals(Nt)===!1&&(o.clearColor(Rt,vt,Kt,he),qt.copy(Nt))},reset:function(){X=!1,zt=null,qt.set(-1,0,0,0)}}}function s(){let X=!1,Nt=!1,zt=null,qt=null,Rt=null;return{setReversed:function(vt){if(Nt!==vt){const Kt=t.get("EXT_clip_control");vt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Nt=vt;const he=Rt;Rt=null,this.setClear(he)}},getReversed:function(){return Nt},setTest:function(vt){vt?st(o.DEPTH_TEST):wt(o.DEPTH_TEST)},setMask:function(vt){zt!==vt&&!X&&(o.depthMask(vt),zt=vt)},setFunc:function(vt){if(Nt&&(vt=bD[vt]),qt!==vt){switch(vt){case Wp:o.depthFunc(o.NEVER);break;case Zp:o.depthFunc(o.ALWAYS);break;case Kp:o.depthFunc(o.LESS);break;case Io:o.depthFunc(o.LEQUAL);break;case Qp:o.depthFunc(o.EQUAL);break;case Jp:o.depthFunc(o.GEQUAL);break;case $p:o.depthFunc(o.GREATER);break;case tm:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}qt=vt}},setLocked:function(vt){X=vt},setClear:function(vt){Rt!==vt&&(Nt&&(vt=1-vt),o.clearDepth(vt),Rt=vt)},reset:function(){X=!1,zt=null,qt=null,Rt=null,Nt=!1}}}function l(){let X=!1,Nt=null,zt=null,qt=null,Rt=null,vt=null,Kt=null,he=null,Ze=null;return{setTest:function(we){X||(we?st(o.STENCIL_TEST):wt(o.STENCIL_TEST))},setMask:function(we){Nt!==we&&!X&&(o.stencilMask(we),Nt=we)},setFunc:function(we,ln,Mn){(zt!==we||qt!==ln||Rt!==Mn)&&(o.stencilFunc(we,ln,Mn),zt=we,qt=ln,Rt=Mn)},setOp:function(we,ln,Mn){(vt!==we||Kt!==ln||he!==Mn)&&(o.stencilOp(we,ln,Mn),vt=we,Kt=ln,he=Mn)},setLocked:function(we){X=we},setClear:function(we){Ze!==we&&(o.clearStencil(we),Ze=we)},reset:function(){X=!1,Nt=null,zt=null,qt=null,Rt=null,vt=null,Kt=null,he=null,Ze=null}}}const c=new i,h=new s,d=new l,g=new WeakMap,p=new WeakMap;let _={},m={},v=new WeakMap,S=[],b=null,T=!1,M=null,x=null,U=null,L=null,R=null,B=null,P=null,z=new _e(0,0,0),H=0,N=!1,C=null,k=null,Q=null,lt=null,gt=null;const ft=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ot=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=ot>=2);let St=null,Tt={};const Bt=o.getParameter(o.SCISSOR_BOX),ie=o.getParameter(o.VIEWPORT),be=new tn().fromArray(Bt),G=new tn().fromArray(ie);function dt(X,Nt,zt,qt){const Rt=new Uint8Array(4),vt=o.createTexture();o.bindTexture(X,vt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Kt=0;Kt<zt;Kt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Nt,0,o.RGBA,1,1,qt,0,o.RGBA,o.UNSIGNED_BYTE,Rt):o.texImage2D(Nt+Kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Rt);return vt}const et={};et[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),et[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),et[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),st(o.DEPTH_TEST),h.setFunc(Io),Zt(!1),Ut(Uy),st(o.CULL_FACE),ze(Ds);function st(X){_[X]!==!0&&(o.enable(X),_[X]=!0)}function wt(X){_[X]!==!1&&(o.disable(X),_[X]=!1)}function At(X,Nt){return m[X]!==Nt?(o.bindFramebuffer(X,Nt),m[X]=Nt,X===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Nt),X===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Nt),!0):!1}function Ct(X,Nt){let zt=S,qt=!1;if(X){zt=v.get(Nt),zt===void 0&&(zt=[],v.set(Nt,zt));const Rt=X.textures;if(zt.length!==Rt.length||zt[0]!==o.COLOR_ATTACHMENT0){for(let vt=0,Kt=Rt.length;vt<Kt;vt++)zt[vt]=o.COLOR_ATTACHMENT0+vt;zt.length=Rt.length,qt=!0}}else zt[0]!==o.BACK&&(zt[0]=o.BACK,qt=!0);qt&&o.drawBuffers(zt)}function bt(X){return b!==X?(o.useProgram(X),b=X,!0):!1}const kt={[fr]:o.FUNC_ADD,[l2]:o.FUNC_SUBTRACT,[c2]:o.FUNC_REVERSE_SUBTRACT};kt[u2]=o.MIN,kt[f2]=o.MAX;const F={[h2]:o.ZERO,[d2]:o.ONE,[p2]:o.SRC_COLOR,[qp]:o.SRC_ALPHA,[x2]:o.SRC_ALPHA_SATURATE,[v2]:o.DST_COLOR,[g2]:o.DST_ALPHA,[m2]:o.ONE_MINUS_SRC_COLOR,[Yp]:o.ONE_MINUS_SRC_ALPHA,[y2]:o.ONE_MINUS_DST_COLOR,[_2]:o.ONE_MINUS_DST_ALPHA,[S2]:o.CONSTANT_COLOR,[M2]:o.ONE_MINUS_CONSTANT_COLOR,[E2]:o.CONSTANT_ALPHA,[b2]:o.ONE_MINUS_CONSTANT_ALPHA};function ze(X,Nt,zt,qt,Rt,vt,Kt,he,Ze,we){if(X===Ds){T===!0&&(wt(o.BLEND),T=!1);return}if(T===!1&&(st(o.BLEND),T=!0),X!==o2){if(X!==M||we!==N){if((x!==fr||R!==fr)&&(o.blendEquation(o.FUNC_ADD),x=fr,R=fr),we)switch(X){case Uo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ly:o.blendFunc(o.ONE,o.ONE);break;case Oy:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case zy:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Uo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ly:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Oy:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zy:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}U=null,L=null,B=null,P=null,z.set(0,0,0),H=0,M=X,N=we}return}Rt=Rt||Nt,vt=vt||zt,Kt=Kt||qt,(Nt!==x||Rt!==R)&&(o.blendEquationSeparate(kt[Nt],kt[Rt]),x=Nt,R=Rt),(zt!==U||qt!==L||vt!==B||Kt!==P)&&(o.blendFuncSeparate(F[zt],F[qt],F[vt],F[Kt]),U=zt,L=qt,B=vt,P=Kt),(he.equals(z)===!1||Ze!==H)&&(o.blendColor(he.r,he.g,he.b,Ze),z.copy(he),H=Ze),M=X,N=!1}function Jt(X,Nt){X.side===Bi?wt(o.CULL_FACE):st(o.CULL_FACE);let zt=X.side===ni;Nt&&(zt=!zt),Zt(zt),X.blending===Uo&&X.transparent===!1?ze(Ds):ze(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),c.setMask(X.colorWrite);const qt=X.stencilWrite;d.setTest(qt),qt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Gt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?st(o.SAMPLE_ALPHA_TO_COVERAGE):wt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(X){C!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),C=X)}function Ut(X){X!==s2?(st(o.CULL_FACE),X!==k&&(X===Uy?o.cullFace(o.BACK):X===r2?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):wt(o.CULL_FACE),k=X}function ae(X){X!==Q&&(q&&o.lineWidth(X),Q=X)}function Gt(X,Nt,zt){X?(st(o.POLYGON_OFFSET_FILL),(lt!==Nt||gt!==zt)&&(o.polygonOffset(Nt,zt),lt=Nt,gt=zt)):wt(o.POLYGON_OFFSET_FILL)}function ue(X){X?st(o.SCISSOR_TEST):wt(o.SCISSOR_TEST)}function ye(X){X===void 0&&(X=o.TEXTURE0+ft-1),St!==X&&(o.activeTexture(X),St=X)}function We(X,Nt,zt){zt===void 0&&(St===null?zt=o.TEXTURE0+ft-1:zt=St);let qt=Tt[zt];qt===void 0&&(qt={type:void 0,texture:void 0},Tt[zt]=qt),(qt.type!==X||qt.texture!==Nt)&&(St!==zt&&(o.activeTexture(zt),St=zt),o.bindTexture(X,Nt||et[X]),qt.type=X,qt.texture=Nt)}function O(){const X=Tt[St];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function w(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Y(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Et(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Lt(X){be.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),be.copy(X))}function oe(X){G.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),G.copy(X))}function $t(X,Nt){let zt=p.get(Nt);zt===void 0&&(zt=new WeakMap,p.set(Nt,zt));let qt=zt.get(X);qt===void 0&&(qt=o.getUniformBlockIndex(Nt,X.name),zt.set(X,qt))}function Ft(X,Nt){const qt=p.get(Nt).get(X);g.get(Nt)!==qt&&(o.uniformBlockBinding(Nt,qt,X.__bindingPointIndex),g.set(Nt,qt))}function pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},St=null,Tt={},m={},v=new WeakMap,S=[],b=null,T=!1,M=null,x=null,U=null,L=null,R=null,B=null,P=null,z=new _e(0,0,0),H=0,N=!1,C=null,k=null,Q=null,lt=null,gt=null,be.set(0,0,o.canvas.width,o.canvas.height),G.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:st,disable:wt,bindFramebuffer:At,drawBuffers:Ct,useProgram:bt,setBlending:ze,setMaterial:Jt,setFlipSided:Zt,setCullFace:Ut,setLineWidth:ae,setPolygonOffset:Gt,setScissorTest:ue,activeTexture:ye,bindTexture:We,unbindTexture:O,compressedTexImage2D:w,compressedTexImage3D:it,texImage2D:yt,texImage3D:Et,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:Y,texStorage3D:Mt,texSubImage2D:ht,texSubImage3D:xt,compressedTexSubImage2D:pt,compressedTexSubImage3D:Xt,scissor:Lt,viewport:oe,reset:pe}}function AD(o,t,i,s,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new le,_=new WeakMap;let m;const v=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,w){return S?new OffscreenCanvas(O,w):yf("canvas")}function T(O,w,it){let ht=1;const xt=We(O);if((xt.width>it||xt.height>it)&&(ht=it/Math.max(xt.width,xt.height)),ht<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const pt=Math.floor(ht*xt.width),Xt=Math.floor(ht*xt.height);m===void 0&&(m=b(pt,Xt));const Y=w?b(pt,Xt):m;return Y.width=pt,Y.height=Xt,Y.getContext("2d").drawImage(O,0,0,pt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+pt+"x"+Xt+")."),Y}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),O;return O}function M(O){return O.generateMipmaps}function x(O){o.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(O,w,it,ht,xt=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let pt=w;if(w===o.RED&&(it===o.FLOAT&&(pt=o.R32F),it===o.HALF_FLOAT&&(pt=o.R16F),it===o.UNSIGNED_BYTE&&(pt=o.R8)),w===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.R8UI),it===o.UNSIGNED_SHORT&&(pt=o.R16UI),it===o.UNSIGNED_INT&&(pt=o.R32UI),it===o.BYTE&&(pt=o.R8I),it===o.SHORT&&(pt=o.R16I),it===o.INT&&(pt=o.R32I)),w===o.RG&&(it===o.FLOAT&&(pt=o.RG32F),it===o.HALF_FLOAT&&(pt=o.RG16F),it===o.UNSIGNED_BYTE&&(pt=o.RG8)),w===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RG8UI),it===o.UNSIGNED_SHORT&&(pt=o.RG16UI),it===o.UNSIGNED_INT&&(pt=o.RG32UI),it===o.BYTE&&(pt=o.RG8I),it===o.SHORT&&(pt=o.RG16I),it===o.INT&&(pt=o.RG32I)),w===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),it===o.UNSIGNED_INT&&(pt=o.RGB32UI),it===o.BYTE&&(pt=o.RGB8I),it===o.SHORT&&(pt=o.RGB16I),it===o.INT&&(pt=o.RGB32I)),w===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),it===o.UNSIGNED_INT&&(pt=o.RGBA32UI),it===o.BYTE&&(pt=o.RGBA8I),it===o.SHORT&&(pt=o.RGBA16I),it===o.INT&&(pt=o.RGBA32I)),w===o.RGB&&(it===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),it===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),w===o.RGBA){const Xt=xt?_f:Oe.getTransfer(ht);it===o.FLOAT&&(pt=o.RGBA32F),it===o.HALF_FLOAT&&(pt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(pt=Xt===Qe?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function R(O,w){let it;return O?w===null||w===yr||w===Zl?it=o.DEPTH24_STENCIL8:w===ja?it=o.DEPTH32F_STENCIL8:w===Wl&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===yr||w===Zl?it=o.DEPTH_COMPONENT24:w===ja?it=o.DEPTH_COMPONENT32F:w===Wl&&(it=o.DEPTH_COMPONENT16),it}function B(O,w){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Qi&&O.minFilter!==ma?Math.log2(Math.max(w.width,w.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?w.mipmaps.length:1}function P(O){const w=O.target;w.removeEventListener("dispose",P),H(w),w.isVideoTexture&&_.delete(w)}function z(O){const w=O.target;w.removeEventListener("dispose",z),C(w)}function H(O){const w=s.get(O);if(w.__webglInit===void 0)return;const it=O.source,ht=v.get(it);if(ht){const xt=ht[w.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&N(O),Object.keys(ht).length===0&&v.delete(it)}s.remove(O)}function N(O){const w=s.get(O);o.deleteTexture(w.__webglTexture);const it=O.source,ht=v.get(it);delete ht[w.__cacheKey],h.memory.textures--}function C(O){const w=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(w.__webglFramebuffer[ht]))for(let xt=0;xt<w.__webglFramebuffer[ht].length;xt++)o.deleteFramebuffer(w.__webglFramebuffer[ht][xt]);else o.deleteFramebuffer(w.__webglFramebuffer[ht]);w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer[ht])}else{if(Array.isArray(w.__webglFramebuffer))for(let ht=0;ht<w.__webglFramebuffer.length;ht++)o.deleteFramebuffer(w.__webglFramebuffer[ht]);else o.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&o.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&o.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ht=0;ht<w.__webglColorRenderbuffer.length;ht++)w.__webglColorRenderbuffer[ht]&&o.deleteRenderbuffer(w.__webglColorRenderbuffer[ht]);w.__webglDepthRenderbuffer&&o.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const it=O.textures;for(let ht=0,xt=it.length;ht<xt;ht++){const pt=s.get(it[ht]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),h.memory.textures--),s.remove(it[ht])}s.remove(O)}let k=0;function Q(){k=0}function lt(){const O=k;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),k+=1,O}function gt(O){const w=[];return w.push(O.wrapS),w.push(O.wrapT),w.push(O.wrapR||0),w.push(O.magFilter),w.push(O.minFilter),w.push(O.anisotropy),w.push(O.internalFormat),w.push(O.format),w.push(O.type),w.push(O.generateMipmaps),w.push(O.premultiplyAlpha),w.push(O.flipY),w.push(O.unpackAlignment),w.push(O.colorSpace),w.join()}function ft(O,w){const it=s.get(O);if(O.isVideoTexture&&ue(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&it.__version!==O.version){const ht=O.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(it,O,w);return}}else O.isExternalTexture&&(it.__webglTexture=O.sourceTexture?O.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+w)}function q(O,w){const it=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){et(it,O,w);return}i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+w)}function ot(O,w){const it=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){et(it,O,w);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+w)}function J(O,w){const it=s.get(O);if(O.version>0&&it.__version!==O.version){st(it,O,w);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+w)}const St={[gf]:o.REPEAT,[dr]:o.CLAMP_TO_EDGE,[im]:o.MIRRORED_REPEAT},Tt={[Qi]:o.NEAREST,[O2]:o.NEAREST_MIPMAP_NEAREST,[Du]:o.NEAREST_MIPMAP_LINEAR,[ma]:o.LINEAR,[op]:o.LINEAR_MIPMAP_NEAREST,[pr]:o.LINEAR_MIPMAP_LINEAR},Bt={[B2]:o.NEVER,[j2]:o.ALWAYS,[F2]:o.LESS,[E1]:o.LEQUAL,[H2]:o.EQUAL,[k2]:o.GEQUAL,[G2]:o.GREATER,[V2]:o.NOTEQUAL};function ie(O,w){if(w.type===ja&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ma||w.magFilter===op||w.magFilter===Du||w.magFilter===pr||w.minFilter===ma||w.minFilter===op||w.minFilter===Du||w.minFilter===pr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,St[w.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,St[w.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,St[w.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,Tt[w.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,Tt[w.minFilter]),w.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qi||w.minFilter!==Du&&w.minFilter!==pr||w.type===ja&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){const it=t.get("EXT_texture_filter_anisotropic");o.texParameterf(O,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,l.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function be(O,w){let it=!1;O.__webglInit===void 0&&(O.__webglInit=!0,w.addEventListener("dispose",P));const ht=w.source;let xt=v.get(ht);xt===void 0&&(xt={},v.set(ht,xt));const pt=gt(w);if(pt!==O.__cacheKey){xt[pt]===void 0&&(xt[pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),xt[pt].usedTimes++;const Xt=xt[O.__cacheKey];Xt!==void 0&&(xt[O.__cacheKey].usedTimes--,Xt.usedTimes===0&&N(w)),O.__cacheKey=pt,O.__webglTexture=xt[pt].texture}return it}function G(O,w,it){return Math.floor(Math.floor(O/it)/w)}function dt(O,w,it,ht){const pt=O.updateRanges;if(pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,w.width,w.height,it,ht,w.data);else{pt.sort((Et,Lt)=>Et.start-Lt.start);let Xt=0;for(let Et=1;Et<pt.length;Et++){const Lt=pt[Xt],oe=pt[Et],$t=Lt.start+Lt.count,Ft=G(oe.start,w.width,4),pe=G(Lt.start,w.width,4);oe.start<=$t+1&&Ft===pe&&G(oe.start+oe.count-1,w.width,4)===Ft?Lt.count=Math.max(Lt.count,oe.start+oe.count-Lt.start):(++Xt,pt[Xt]=oe)}pt.length=Xt+1;const Y=o.getParameter(o.UNPACK_ROW_LENGTH),Mt=o.getParameter(o.UNPACK_SKIP_PIXELS),yt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,w.width);for(let Et=0,Lt=pt.length;Et<Lt;Et++){const oe=pt[Et],$t=Math.floor(oe.start/4),Ft=Math.ceil(oe.count/4),pe=$t%w.width,X=Math.floor($t/w.width),Nt=Ft,zt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,pe),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),i.texSubImage2D(o.TEXTURE_2D,0,pe,X,Nt,zt,it,ht,w.data)}O.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Y),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Mt),o.pixelStorei(o.UNPACK_SKIP_ROWS,yt)}}function et(O,w,it){let ht=o.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ht=o.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ht=o.TEXTURE_3D);const xt=be(O,w),pt=w.source;i.bindTexture(ht,O.__webglTexture,o.TEXTURE0+it);const Xt=s.get(pt);if(pt.version!==Xt.__version||xt===!0){i.activeTexture(o.TEXTURE0+it);const Y=Oe.getPrimaries(Oe.workingColorSpace),Mt=w.colorSpace===ws?null:Oe.getPrimaries(w.colorSpace),yt=w.colorSpace===ws||Y===Mt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Et=T(w.image,!1,l.maxTextureSize);Et=ye(w,Et);const Lt=c.convert(w.format,w.colorSpace),oe=c.convert(w.type);let $t=L(w.internalFormat,Lt,oe,w.colorSpace,w.isVideoTexture);ie(ht,w);let Ft;const pe=w.mipmaps,X=w.isVideoTexture!==!0,Nt=Xt.__version===void 0||xt===!0,zt=pt.dataReady,qt=B(w,Et);if(w.isDepthTexture)$t=R(w.format===Ql,w.type),Nt&&(X?i.texStorage2D(o.TEXTURE_2D,1,$t,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,$t,Et.width,Et.height,0,Lt,oe,null));else if(w.isDataTexture)if(pe.length>0){X&&Nt&&i.texStorage2D(o.TEXTURE_2D,qt,$t,pe[0].width,pe[0].height);for(let Rt=0,vt=pe.length;Rt<vt;Rt++)Ft=pe[Rt],X?zt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,Ft.width,Ft.height,Lt,oe,Ft.data):i.texImage2D(o.TEXTURE_2D,Rt,$t,Ft.width,Ft.height,0,Lt,oe,Ft.data);w.generateMipmaps=!1}else X?(Nt&&i.texStorage2D(o.TEXTURE_2D,qt,$t,Et.width,Et.height),zt&&dt(w,Et,Lt,oe)):i.texImage2D(o.TEXTURE_2D,0,$t,Et.width,Et.height,0,Lt,oe,Et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){X&&Nt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,qt,$t,pe[0].width,pe[0].height,Et.depth);for(let Rt=0,vt=pe.length;Rt<vt;Rt++)if(Ft=pe[Rt],w.format!==Ki)if(Lt!==null)if(X){if(zt)if(w.layerUpdates.size>0){const Kt=mx(Ft.width,Ft.height,w.format,w.type);for(const he of w.layerUpdates){const Ze=Ft.data.subarray(he*Kt/Ft.data.BYTES_PER_ELEMENT,(he+1)*Kt/Ft.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,he,Ft.width,Ft.height,1,Lt,Ze)}w.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,Ft.width,Ft.height,Et.depth,Lt,Ft.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Rt,$t,Ft.width,Ft.height,Et.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?zt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Rt,0,0,0,Ft.width,Ft.height,Et.depth,Lt,oe,Ft.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Rt,$t,Ft.width,Ft.height,Et.depth,0,Lt,oe,Ft.data)}else{X&&Nt&&i.texStorage2D(o.TEXTURE_2D,qt,$t,pe[0].width,pe[0].height);for(let Rt=0,vt=pe.length;Rt<vt;Rt++)Ft=pe[Rt],w.format!==Ki?Lt!==null?X?zt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Rt,0,0,Ft.width,Ft.height,Lt,Ft.data):i.compressedTexImage2D(o.TEXTURE_2D,Rt,$t,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?zt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,Ft.width,Ft.height,Lt,oe,Ft.data):i.texImage2D(o.TEXTURE_2D,Rt,$t,Ft.width,Ft.height,0,Lt,oe,Ft.data)}else if(w.isDataArrayTexture)if(X){if(Nt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,qt,$t,Et.width,Et.height,Et.depth),zt)if(w.layerUpdates.size>0){const Rt=mx(Et.width,Et.height,w.format,w.type);for(const vt of w.layerUpdates){const Kt=Et.data.subarray(vt*Rt/Et.data.BYTES_PER_ELEMENT,(vt+1)*Rt/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,vt,Et.width,Et.height,1,Lt,oe,Kt)}w.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Lt,oe,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,$t,Et.width,Et.height,Et.depth,0,Lt,oe,Et.data);else if(w.isData3DTexture)X?(Nt&&i.texStorage3D(o.TEXTURE_3D,qt,$t,Et.width,Et.height,Et.depth),zt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Lt,oe,Et.data)):i.texImage3D(o.TEXTURE_3D,0,$t,Et.width,Et.height,Et.depth,0,Lt,oe,Et.data);else if(w.isFramebufferTexture){if(Nt)if(X)i.texStorage2D(o.TEXTURE_2D,qt,$t,Et.width,Et.height);else{let Rt=Et.width,vt=Et.height;for(let Kt=0;Kt<qt;Kt++)i.texImage2D(o.TEXTURE_2D,Kt,$t,Rt,vt,0,Lt,oe,null),Rt>>=1,vt>>=1}}else if(pe.length>0){if(X&&Nt){const Rt=We(pe[0]);i.texStorage2D(o.TEXTURE_2D,qt,$t,Rt.width,Rt.height)}for(let Rt=0,vt=pe.length;Rt<vt;Rt++)Ft=pe[Rt],X?zt&&i.texSubImage2D(o.TEXTURE_2D,Rt,0,0,Lt,oe,Ft):i.texImage2D(o.TEXTURE_2D,Rt,$t,Lt,oe,Ft);w.generateMipmaps=!1}else if(X){if(Nt){const Rt=We(Et);i.texStorage2D(o.TEXTURE_2D,qt,$t,Rt.width,Rt.height)}zt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Lt,oe,Et)}else i.texImage2D(o.TEXTURE_2D,0,$t,Lt,oe,Et);M(w)&&x(ht),Xt.__version=pt.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function st(O,w,it){if(w.image.length!==6)return;const ht=be(O,w),xt=w.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+it);const pt=s.get(xt);if(xt.version!==pt.__version||ht===!0){i.activeTexture(o.TEXTURE0+it);const Xt=Oe.getPrimaries(Oe.workingColorSpace),Y=w.colorSpace===ws?null:Oe.getPrimaries(w.colorSpace),Mt=w.colorSpace===ws||Xt===Y?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,w.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,w.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const yt=w.isCompressedTexture||w.image[0].isCompressedTexture,Et=w.image[0]&&w.image[0].isDataTexture,Lt=[];for(let vt=0;vt<6;vt++)!yt&&!Et?Lt[vt]=T(w.image[vt],!0,l.maxCubemapSize):Lt[vt]=Et?w.image[vt].image:w.image[vt],Lt[vt]=ye(w,Lt[vt]);const oe=Lt[0],$t=c.convert(w.format,w.colorSpace),Ft=c.convert(w.type),pe=L(w.internalFormat,$t,Ft,w.colorSpace),X=w.isVideoTexture!==!0,Nt=pt.__version===void 0||ht===!0,zt=xt.dataReady;let qt=B(w,oe);ie(o.TEXTURE_CUBE_MAP,w);let Rt;if(yt){X&&Nt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,pe,oe.width,oe.height);for(let vt=0;vt<6;vt++){Rt=Lt[vt].mipmaps;for(let Kt=0;Kt<Rt.length;Kt++){const he=Rt[Kt];w.format!==Ki?$t!==null?X?zt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,0,0,he.width,he.height,$t,he.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,pe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,0,0,he.width,he.height,$t,Ft,he.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt,pe,he.width,he.height,0,$t,Ft,he.data)}}}else{if(Rt=w.mipmaps,X&&Nt){Rt.length>0&&qt++;const vt=We(Lt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,qt,pe,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Et){X?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Lt[vt].width,Lt[vt].height,$t,Ft,Lt[vt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pe,Lt[vt].width,Lt[vt].height,0,$t,Ft,Lt[vt].data);for(let Kt=0;Kt<Rt.length;Kt++){const Ze=Rt[Kt].image[vt].image;X?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,0,0,Ze.width,Ze.height,$t,Ft,Ze.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,pe,Ze.width,Ze.height,0,$t,Ft,Ze.data)}}else{X?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,$t,Ft,Lt[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pe,$t,Ft,Lt[vt]);for(let Kt=0;Kt<Rt.length;Kt++){const he=Rt[Kt];X?zt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,0,0,$t,Ft,he.image[vt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Kt+1,pe,$t,Ft,he.image[vt])}}}M(w)&&x(o.TEXTURE_CUBE_MAP),pt.__version=xt.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function wt(O,w,it,ht,xt,pt){const Xt=c.convert(it.format,it.colorSpace),Y=c.convert(it.type),Mt=L(it.internalFormat,Xt,Y,it.colorSpace),yt=s.get(w),Et=s.get(it);if(Et.__renderTarget=w,!yt.__hasExternalTextures){const Lt=Math.max(1,w.width>>pt),oe=Math.max(1,w.height>>pt);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?i.texImage3D(xt,pt,Mt,Lt,oe,w.depth,0,Xt,Y,null):i.texImage2D(xt,pt,Mt,Lt,oe,0,Xt,Y,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Gt(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ht,xt,Et.__webglTexture,0,ae(w)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ht,xt,Et.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function At(O,w,it){if(o.bindRenderbuffer(o.RENDERBUFFER,O),w.depthBuffer){const ht=w.depthTexture,xt=ht&&ht.isDepthTexture?ht.type:null,pt=R(w.stencilBuffer,xt),Xt=w.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Y=ae(w);Gt(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Y,pt,w.width,w.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Y,pt,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,pt,w.width,w.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Xt,o.RENDERBUFFER,O)}else{const ht=w.textures;for(let xt=0;xt<ht.length;xt++){const pt=ht[xt],Xt=c.convert(pt.format,pt.colorSpace),Y=c.convert(pt.type),Mt=L(pt.internalFormat,Xt,Y,pt.colorSpace),yt=ae(w);it&&Gt(w)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,yt,Mt,w.width,w.height):Gt(w)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,yt,Mt,w.width,w.height):o.renderbufferStorage(o.RENDERBUFFER,Mt,w.width,w.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(O,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=s.get(w.depthTexture);ht.__renderTarget=w,(!ht.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ft(w.depthTexture,0);const xt=ht.__webglTexture,pt=ae(w);if(w.depthTexture.format===Kl)Gt(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(w.depthTexture.format===Ql)Gt(w)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function bt(O){const w=s.get(O),it=O.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==O.depthTexture){const ht=O.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ht){const xt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ht.removeEventListener("dispose",xt)};ht.addEventListener("dispose",xt),w.__depthDisposeCallback=xt}w.__boundDepthTexture=ht}if(O.depthTexture&&!w.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const ht=O.texture.mipmaps;ht&&ht.length>0?Ct(w.__webglFramebuffer[0],O):Ct(w.__webglFramebuffer,O)}else if(it){w.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[ht]),w.__webglDepthbuffer[ht]===void 0)w.__webglDepthbuffer[ht]=o.createRenderbuffer(),At(w.__webglDepthbuffer[ht],O,!1);else{const xt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer[ht];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,pt)}}else{const ht=O.texture.mipmaps;if(ht&&ht.length>0?i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=o.createRenderbuffer(),At(w.__webglDepthbuffer,O,!1);else{const xt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,pt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function kt(O,w,it){const ht=s.get(O);w!==void 0&&wt(ht.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&bt(O)}function F(O){const w=O.texture,it=s.get(O),ht=s.get(w);O.addEventListener("dispose",z);const xt=O.textures,pt=O.isWebGLCubeRenderTarget===!0,Xt=xt.length>1;if(Xt||(ht.__webglTexture===void 0&&(ht.__webglTexture=o.createTexture()),ht.__version=w.version,h.memory.textures++),pt){it.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(w.mipmaps&&w.mipmaps.length>0){it.__webglFramebuffer[Y]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)it.__webglFramebuffer[Y][Mt]=o.createFramebuffer()}else it.__webglFramebuffer[Y]=o.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){it.__webglFramebuffer=[];for(let Y=0;Y<w.mipmaps.length;Y++)it.__webglFramebuffer[Y]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Xt)for(let Y=0,Mt=xt.length;Y<Mt;Y++){const yt=s.get(xt[Y]);yt.__webglTexture===void 0&&(yt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Gt(O)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Y=0;Y<xt.length;Y++){const Mt=xt[Y];it.__webglColorRenderbuffer[Y]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Y]);const yt=c.convert(Mt.format,Mt.colorSpace),Et=c.convert(Mt.type),Lt=L(Mt.internalFormat,yt,Et,Mt.colorSpace,O.isXRRenderTarget===!0),oe=ae(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,oe,Lt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Y,o.RENDERBUFFER,it.__webglColorRenderbuffer[Y])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),At(it.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,ht.__webglTexture),ie(o.TEXTURE_CUBE_MAP,w);for(let Y=0;Y<6;Y++)if(w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)wt(it.__webglFramebuffer[Y][Mt],O,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt);else wt(it.__webglFramebuffer[Y],O,w,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);M(w)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Xt){for(let Y=0,Mt=xt.length;Y<Mt;Y++){const yt=xt[Y],Et=s.get(yt);let Lt=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Lt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,Et.__webglTexture),ie(Lt,yt),wt(it.__webglFramebuffer,O,yt,o.COLOR_ATTACHMENT0+Y,Lt,0),M(yt)&&x(Lt)}i.unbindTexture()}else{let Y=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Y=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Y,ht.__webglTexture),ie(Y,w),w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)wt(it.__webglFramebuffer[Mt],O,w,o.COLOR_ATTACHMENT0,Y,Mt);else wt(it.__webglFramebuffer,O,w,o.COLOR_ATTACHMENT0,Y,0);M(w)&&x(Y),i.unbindTexture()}O.depthBuffer&&bt(O)}function ze(O){const w=O.textures;for(let it=0,ht=w.length;it<ht;it++){const xt=w[it];if(M(xt)){const pt=U(O),Xt=s.get(xt).__webglTexture;i.bindTexture(pt,Xt),x(pt),i.unbindTexture()}}}const Jt=[],Zt=[];function Ut(O){if(O.samples>0){if(Gt(O)===!1){const w=O.textures,it=O.width,ht=O.height;let xt=o.COLOR_BUFFER_BIT;const pt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Xt=s.get(O),Y=w.length>1;if(Y)for(let yt=0;yt<w.length;yt++)i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+yt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+yt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);const Mt=O.texture.mipmaps;Mt&&Mt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let yt=0;yt<w.length;yt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),Y){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[yt]);const Et=s.get(w[yt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Et,0)}o.blitFramebuffer(0,0,it,ht,0,0,it,ht,xt,o.NEAREST),g===!0&&(Jt.length=0,Zt.length=0,Jt.push(o.COLOR_ATTACHMENT0+yt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Jt.push(pt),Zt.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Zt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Jt))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Y)for(let yt=0;yt<w.length;yt++){i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+yt,o.RENDERBUFFER,Xt.__webglColorRenderbuffer[yt]);const Et=s.get(w[yt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Xt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+yt,o.TEXTURE_2D,Et,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&g){const w=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[w])}}}function ae(O){return Math.min(l.maxSamples,O.samples)}function Gt(O){const w=s.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ue(O){const w=h.render.frame;_.get(O)!==w&&(_.set(O,w),O.update())}function ye(O,w){const it=O.colorSpace,ht=O.format,xt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||it!==Ho&&it!==ws&&(Oe.getTransfer(it)===Qe?(ht!==Ki||xt!==_a)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),w}function We(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(p.width=O.naturalWidth||O.width,p.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(p.width=O.displayWidth,p.height=O.displayHeight):(p.width=O.width,p.height=O.height),p}this.allocateTextureUnit=lt,this.resetTextureUnits=Q,this.setTexture2D=ft,this.setTexture2DArray=q,this.setTexture3D=ot,this.setTextureCube=J,this.rebindTextures=kt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Gt}function wD(o,t){function i(s,l=ws){let c;const h=Oe.getTransfer(l);if(s===_a)return o.UNSIGNED_BYTE;if(s===Ym)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Wm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===_1)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===v1)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===m1)return o.BYTE;if(s===g1)return o.SHORT;if(s===Wl)return o.UNSIGNED_SHORT;if(s===qm)return o.INT;if(s===yr)return o.UNSIGNED_INT;if(s===ja)return o.FLOAT;if(s===nc)return o.HALF_FLOAT;if(s===y1)return o.ALPHA;if(s===x1)return o.RGB;if(s===Ki)return o.RGBA;if(s===Kl)return o.DEPTH_COMPONENT;if(s===Ql)return o.DEPTH_STENCIL;if(s===S1)return o.RED;if(s===Zm)return o.RED_INTEGER;if(s===M1)return o.RG;if(s===Km)return o.RG_INTEGER;if(s===Qm)return o.RGBA_INTEGER;if(s===uf||s===ff||s===hf||s===df)if(h===Qe)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===uf)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===ff)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===hf)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===df)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===uf)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===ff)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===hf)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===df)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===am||s===sm||s===rm||s===om)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===am)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===sm)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===rm)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===om)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===lm||s===cm||s===um)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===lm||s===cm)return h===Qe?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===um)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===fm||s===hm||s===dm||s===pm||s===mm||s===gm||s===_m||s===vm||s===ym||s===xm||s===Sm||s===Mm||s===Em||s===bm)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===fm)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===hm)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===dm)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===pm)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===mm)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===gm)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===_m)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===vm)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===ym)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===xm)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Sm)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Mm)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Em)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===bm)return h===Qe?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Tm||s===Am||s===wm)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Tm)return h===Qe?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Am)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===wm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Rm||s===Cm||s===Dm||s===Nm)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Rm)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Cm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Dm)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Nm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Zl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const RD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CD=`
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

}`;class DD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new I1(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new va({vertexShader:RD,fragmentShader:CD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new pn(new sc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ND extends Mr{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",g=1,p=null,_=null,m=null,v=null,S=null,b=null;const T=typeof XRWebGLBinding<"u",M=new DD,x={},U=i.getContextAttributes();let L=null,R=null;const B=[],P=[],z=new le;let H=null;const N=new Ii;N.viewport=new tn;const C=new Ii;C.viewport=new tn;const k=[N,C],Q=new XA;let lt=null,gt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let st=B[et];return st===void 0&&(st=new Rp,B[et]=st),st.getTargetRaySpace()},this.getControllerGrip=function(et){let st=B[et];return st===void 0&&(st=new Rp,B[et]=st),st.getGripSpace()},this.getHand=function(et){let st=B[et];return st===void 0&&(st=new Rp,B[et]=st),st.getHandSpace()};function ft(et){const st=P.indexOf(et.inputSource);if(st===-1)return;const wt=B[st];wt!==void 0&&(wt.update(et.inputSource,et.frame,p||h),wt.dispatchEvent({type:et.type,data:et.inputSource}))}function q(){l.removeEventListener("select",ft),l.removeEventListener("selectstart",ft),l.removeEventListener("selectend",ft),l.removeEventListener("squeeze",ft),l.removeEventListener("squeezestart",ft),l.removeEventListener("squeezeend",ft),l.removeEventListener("end",q),l.removeEventListener("inputsourceschange",ot);for(let et=0;et<B.length;et++){const st=P[et];st!==null&&(P[et]=null,B[et].disconnect(st))}lt=null,gt=null,M.reset();for(const et in x)delete x[et];t.setRenderTarget(L),S=null,v=null,m=null,l=null,R=null,dt.stop(),s.isPresenting=!1,t.setPixelRatio(H),t.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){c=et,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){d=et,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(et){p=et},this.getBaseLayer=function(){return v!==null?v:S},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(et){if(l=et,l!==null){if(L=t.getRenderTarget(),l.addEventListener("select",ft),l.addEventListener("selectstart",ft),l.addEventListener("selectend",ft),l.addEventListener("squeeze",ft),l.addEventListener("squeezestart",ft),l.addEventListener("squeezeend",ft),l.addEventListener("end",q),l.addEventListener("inputsourceschange",ot),U.xrCompatible!==!0&&await i.makeXRCompatible(),H=t.getPixelRatio(),t.getSize(z),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,At=null,Ct=null;U.depth&&(Ct=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,wt=U.stencil?Ql:Kl,At=U.stencil?Zl:yr);const bt={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:c};m=this.getBinding(),v=m.createProjectionLayer(bt),l.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),R=new Sr(v.textureWidth,v.textureHeight,{format:Ki,type:_a,depthTexture:new P1(v.textureWidth,v.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:U.stencil,colorSpace:t.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const wt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,wt),l.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),R=new Sr(S.framebufferWidth,S.framebufferHeight,{format:Ki,type:_a,colorSpace:t.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(g),p=null,h=await l.requestReferenceSpace(d),dt.setContext(l),dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ot(et){for(let st=0;st<et.removed.length;st++){const wt=et.removed[st],At=P.indexOf(wt);At>=0&&(P[At]=null,B[At].disconnect(wt))}for(let st=0;st<et.added.length;st++){const wt=et.added[st];let At=P.indexOf(wt);if(At===-1){for(let bt=0;bt<B.length;bt++)if(bt>=P.length){P.push(wt),At=bt;break}else if(P[bt]===null){P[bt]=wt,At=bt;break}if(At===-1)break}const Ct=B[At];Ct&&Ct.connect(wt)}}const J=new V,St=new V;function Tt(et,st,wt){J.setFromMatrixPosition(st.matrixWorld),St.setFromMatrixPosition(wt.matrixWorld);const At=J.distanceTo(St),Ct=st.projectionMatrix.elements,bt=wt.projectionMatrix.elements,kt=Ct[14]/(Ct[10]-1),F=Ct[14]/(Ct[10]+1),ze=(Ct[9]+1)/Ct[5],Jt=(Ct[9]-1)/Ct[5],Zt=(Ct[8]-1)/Ct[0],Ut=(bt[8]+1)/bt[0],ae=kt*Zt,Gt=kt*Ut,ue=At/(-Zt+Ut),ye=ue*-Zt;if(st.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(ye),et.translateZ(ue),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Ct[10]===-1)et.projectionMatrix.copy(st.projectionMatrix),et.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const We=kt+ue,O=F+ue,w=ae-ye,it=Gt+(At-ye),ht=ze*F/O*We,xt=Jt*F/O*We;et.projectionMatrix.makePerspective(w,it,ht,xt,We,O),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function Bt(et,st){st===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(st.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(l===null)return;let st=et.near,wt=et.far;M.texture!==null&&(M.depthNear>0&&(st=M.depthNear),M.depthFar>0&&(wt=M.depthFar)),Q.near=C.near=N.near=st,Q.far=C.far=N.far=wt,(lt!==Q.near||gt!==Q.far)&&(l.updateRenderState({depthNear:Q.near,depthFar:Q.far}),lt=Q.near,gt=Q.far),Q.layers.mask=et.layers.mask|6,N.layers.mask=Q.layers.mask&3,C.layers.mask=Q.layers.mask&5;const At=et.parent,Ct=Q.cameras;Bt(Q,At);for(let bt=0;bt<Ct.length;bt++)Bt(Ct[bt],At);Ct.length===2?Tt(Q,N,C):Q.projectionMatrix.copy(N.projectionMatrix),ie(et,Q,At)};function ie(et,st,wt){wt===null?et.matrix.copy(st.matrixWorld):(et.matrix.copy(wt.matrixWorld),et.matrix.invert(),et.matrix.multiply(st.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(st.projectionMatrix),et.projectionMatrixInverse.copy(st.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Jl*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(v===null&&S===null))return g},this.setFoveation=function(et){g=et,v!==null&&(v.fixedFoveation=et),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=et)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(Q)},this.getCameraTexture=function(et){return x[et]};let be=null;function G(et,st){if(_=st.getViewerPose(p||h),b=st,_!==null){const wt=_.views;S!==null&&(t.setRenderTargetFramebuffer(R,S.framebuffer),t.setRenderTarget(R));let At=!1;wt.length!==Q.cameras.length&&(Q.cameras.length=0,At=!0);for(let F=0;F<wt.length;F++){const ze=wt[F];let Jt=null;if(S!==null)Jt=S.getViewport(ze);else{const Ut=m.getViewSubImage(v,ze);Jt=Ut.viewport,F===0&&(t.setRenderTargetTextures(R,Ut.colorTexture,Ut.depthStencilTexture),t.setRenderTarget(R))}let Zt=k[F];Zt===void 0&&(Zt=new Ii,Zt.layers.enable(F),Zt.viewport=new tn,k[F]=Zt),Zt.matrix.fromArray(ze.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(ze.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),F===0&&(Q.matrix.copy(Zt.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),At===!0&&Q.cameras.push(Zt)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&T){m=s.getBinding();const F=m.getDepthInformation(wt[0]);F&&F.isValid&&F.texture&&M.init(F,l.renderState)}if(Ct&&Ct.includes("camera-access")&&T){t.state.unbindTexture(),m=s.getBinding();for(let F=0;F<wt.length;F++){const ze=wt[F].camera;if(ze){let Jt=x[ze];Jt||(Jt=new I1,x[ze]=Jt);const Zt=m.getCameraImage(ze);Jt.sourceTexture=Zt}}}}for(let wt=0;wt<B.length;wt++){const At=P[wt],Ct=B[wt];At!==null&&Ct!==void 0&&Ct.update(At,st,p||h)}be&&be(et,st),st.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:st}),b=null}const dt=new G1;dt.setAnimationLoop(G),this.setAnimationLoop=function(et){be=et},this.dispose=function(){}}}const cr=new Ji,UD=new rn;function LD(o,t){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,C1(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,U,L,R){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),m(M,x)):x.isMeshPhongMaterial?(c(M,x),_(M,x)):x.isMeshStandardMaterial?(c(M,x),v(M,x),x.isMeshPhysicalMaterial&&S(M,x,R)):x.isMeshMatcapMaterial?(c(M,x),b(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),T(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(h(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?g(M,x,U,L):x.isSpriteMaterial?p(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===ni&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===ni&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const U=t.get(x),L=U.envMap,R=U.envMapRotation;L&&(M.envMap.value=L,cr.copy(R),cr.x*=-1,cr.y*=-1,cr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),M.envMapRotation.value.setFromMatrix4(UD.makeRotationFromEuler(cr)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function h(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function g(M,x,U,L){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*U,M.scale.value=L*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function _(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function m(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function v(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,U){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ni&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,x){x.matcap&&(M.matcap.value=x.matcap)}function T(M,x){const U=t.get(x).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function OD(o,t,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function g(U,L){const R=L.program;s.uniformBlockBinding(U,R)}function p(U,L){let R=l[U.id];R===void 0&&(b(U),R=_(U),l[U.id]=R,U.addEventListener("dispose",M));const B=L.program;s.updateUBOMapping(U,B);const P=t.render.frame;c[U.id]!==P&&(v(U),c[U.id]=P)}function _(U){const L=m();U.__bindingPointIndex=L;const R=o.createBuffer(),B=U.__size,P=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,R),o.bufferData(o.UNIFORM_BUFFER,B,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,R),R}function m(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(U){const L=l[U.id],R=U.uniforms,B=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let P=0,z=R.length;P<z;P++){const H=Array.isArray(R[P])?R[P]:[R[P]];for(let N=0,C=H.length;N<C;N++){const k=H[N];if(S(k,P,N,B)===!0){const Q=k.__offset,lt=Array.isArray(k.value)?k.value:[k.value];let gt=0;for(let ft=0;ft<lt.length;ft++){const q=lt[ft],ot=T(q);typeof q=="number"||typeof q=="boolean"?(k.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,Q+gt,k.__data)):q.isMatrix3?(k.__data[0]=q.elements[0],k.__data[1]=q.elements[1],k.__data[2]=q.elements[2],k.__data[3]=0,k.__data[4]=q.elements[3],k.__data[5]=q.elements[4],k.__data[6]=q.elements[5],k.__data[7]=0,k.__data[8]=q.elements[6],k.__data[9]=q.elements[7],k.__data[10]=q.elements[8],k.__data[11]=0):(q.toArray(k.__data,gt),gt+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Q,k.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(U,L,R,B){const P=U.value,z=L+"_"+R;if(B[z]===void 0)return typeof P=="number"||typeof P=="boolean"?B[z]=P:B[z]=P.clone(),!0;{const H=B[z];if(typeof P=="number"||typeof P=="boolean"){if(H!==P)return B[z]=P,!0}else if(H.equals(P)===!1)return H.copy(P),!0}return!1}function b(U){const L=U.uniforms;let R=0;const B=16;for(let z=0,H=L.length;z<H;z++){const N=Array.isArray(L[z])?L[z]:[L[z]];for(let C=0,k=N.length;C<k;C++){const Q=N[C],lt=Array.isArray(Q.value)?Q.value:[Q.value];for(let gt=0,ft=lt.length;gt<ft;gt++){const q=lt[gt],ot=T(q),J=R%B,St=J%ot.boundary,Tt=J+St;R+=St,Tt!==0&&B-Tt<ot.storage&&(R+=B-Tt),Q.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=R,R+=ot.storage}}}const P=R%B;return P>0&&(R+=B-P),U.__size=R,U.__cache={},this}function T(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),L}function M(U){const L=U.target;L.removeEventListener("dispose",M);const R=h.indexOf(L.__bindingPointIndex);h.splice(R,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function x(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},c={}}return{bind:g,update:p,dispose:x}}class q1{constructor(t={}){const{canvas:i=oA(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:v=!1}=t;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const b=new Uint32Array(4),T=new Int32Array(4);let M=null,x=null;const U=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let B=!1;this._outputColorSpace=bi;let P=0,z=0,H=null,N=-1,C=null;const k=new tn,Q=new tn;let lt=null;const gt=new _e(0);let ft=0,q=i.width,ot=i.height,J=1,St=null,Tt=null;const Bt=new tn(0,0,q,ot),ie=new tn(0,0,q,ot);let be=!1;const G=new a0;let dt=!1,et=!1;const st=new rn,wt=new V,At=new tn,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function kt(){return H===null?J:1}let F=s;function ze(D,$){return i.getContext(D,$)}try{const D={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:g,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${jm}`),i.addEventListener("webglcontextlost",zt,!1),i.addEventListener("webglcontextrestored",qt,!1),i.addEventListener("webglcontextcreationerror",Rt,!1),F===null){const $="webgl2";if(F=ze($,D),F===null)throw ze($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Jt,Zt,Ut,ae,Gt,ue,ye,We,O,w,it,ht,xt,pt,Xt,Y,Mt,yt,Et,Lt,oe,$t,Ft,pe;function X(){Jt=new XR(F),Jt.init(),$t=new wD(F,Jt),Zt=new BR(F,Jt,t,$t),Ut=new TD(F,Jt),Zt.reversedDepthBuffer&&v&&Ut.buffers.depth.setReversed(!0),ae=new WR(F),Gt=new hD,ue=new AD(F,Jt,Ut,Gt,Zt,$t,ae),ye=new HR(R),We=new jR(R),O=new tw(F),Ft=new PR(F,O),w=new qR(F,O,ae,Ft),it=new KR(F,w,O,ae),Et=new ZR(F,Zt,ue),Y=new FR(Gt),ht=new fD(R,ye,We,Jt,Zt,Ft,Y),xt=new LD(R,Gt),pt=new pD,Xt=new xD(Jt),yt=new zR(R,ye,We,Ut,it,S,g),Mt=new ED(R,it,Zt),pe=new OD(F,ae,Zt,Ut),Lt=new IR(F,Jt,ae),oe=new YR(F,Jt,ae),ae.programs=ht.programs,R.capabilities=Zt,R.extensions=Jt,R.properties=Gt,R.renderLists=pt,R.shadowMap=Mt,R.state=Ut,R.info=ae}X();const Nt=new ND(R,F);this.xr=Nt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const D=Jt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Jt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(D){D!==void 0&&(J=D,this.setSize(q,ot,!1))},this.getSize=function(D){return D.set(q,ot)},this.setSize=function(D,$,ct=!0){if(Nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=D,ot=$,i.width=Math.floor(D*J),i.height=Math.floor($*J),ct===!0&&(i.style.width=D+"px",i.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(q*J,ot*J).floor()},this.setDrawingBufferSize=function(D,$,ct){q=D,ot=$,J=ct,i.width=Math.floor(D*ct),i.height=Math.floor($*ct),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(k)},this.getViewport=function(D){return D.copy(Bt)},this.setViewport=function(D,$,ct,ut){D.isVector4?Bt.set(D.x,D.y,D.z,D.w):Bt.set(D,$,ct,ut),Ut.viewport(k.copy(Bt).multiplyScalar(J).round())},this.getScissor=function(D){return D.copy(ie)},this.setScissor=function(D,$,ct,ut){D.isVector4?ie.set(D.x,D.y,D.z,D.w):ie.set(D,$,ct,ut),Ut.scissor(Q.copy(ie).multiplyScalar(J).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(D){Ut.setScissorTest(be=D)},this.setOpaqueSort=function(D){St=D},this.setTransparentSort=function(D){Tt=D},this.getClearColor=function(D){return D.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,ct=!0){let ut=0;if(D){let tt=!1;if(H!==null){const Dt=H.texture.format;tt=Dt===Qm||Dt===Km||Dt===Zm}if(tt){const Dt=H.texture.type,Ht=Dt===_a||Dt===yr||Dt===Wl||Dt===Zl||Dt===Ym||Dt===Wm,Vt=yt.getClearColor(),Ot=yt.getClearAlpha(),Yt=Vt.r,se=Vt.g,ee=Vt.b;Ht?(b[0]=Yt,b[1]=se,b[2]=ee,b[3]=Ot,F.clearBufferuiv(F.COLOR,0,b)):(T[0]=Yt,T[1]=se,T[2]=ee,T[3]=Ot,F.clearBufferiv(F.COLOR,0,T))}else ut|=F.COLOR_BUFFER_BIT}$&&(ut|=F.DEPTH_BUFFER_BIT),ct&&(ut|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",zt,!1),i.removeEventListener("webglcontextrestored",qt,!1),i.removeEventListener("webglcontextcreationerror",Rt,!1),yt.dispose(),pt.dispose(),Xt.dispose(),Gt.dispose(),ye.dispose(),We.dispose(),it.dispose(),Ft.dispose(),pe.dispose(),ht.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Mn),Nt.removeEventListener("sessionend",jn),xa.stop()};function zt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const D=ae.autoReset,$=Mt.enabled,ct=Mt.autoUpdate,ut=Mt.needsUpdate,tt=Mt.type;X(),ae.autoReset=D,Mt.enabled=$,Mt.autoUpdate=ct,Mt.needsUpdate=ut,Mt.type=tt}function Rt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function vt(D){const $=D.target;$.removeEventListener("dispose",vt),Kt($)}function Kt(D){he(D),Gt.remove(D)}function he(D){const $=Gt.get(D).programs;$!==void 0&&($.forEach(function(ct){ht.releaseProgram(ct)}),D.isShaderMaterial&&ht.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,ct,ut,tt,Dt){$===null&&($=Ct);const Ht=tt.isMesh&&tt.matrixWorld.determinant()<0,Vt=lc(D,$,ct,ut,tt);Ut.setMaterial(ut,Ht);let Ot=ct.index,Yt=1;if(ut.wireframe===!0){if(Ot=w.getWireframeAttribute(ct),Ot===void 0)return;Yt=2}const se=ct.drawRange,ee=ct.attributes.position;let Ee=se.start*Yt,Ge=(se.start+se.count)*Yt;Dt!==null&&(Ee=Math.max(Ee,Dt.start*Yt),Ge=Math.min(Ge,(Dt.start+Dt.count)*Yt)),Ot!==null?(Ee=Math.max(Ee,0),Ge=Math.min(Ge,Ot.count)):ee!=null&&(Ee=Math.max(Ee,0),Ge=Math.min(Ge,ee.count));const sn=Ge-Ee;if(sn<0||sn===1/0)return;Ft.setup(tt,ut,Vt,ct,Ot);let Pe,Ne=Lt;if(Ot!==null&&(Pe=O.get(Ot),Ne=oe,Ne.setIndex(Pe)),tt.isMesh)ut.wireframe===!0?(Ut.setLineWidth(ut.wireframeLinewidth*kt()),Ne.setMode(F.LINES)):Ne.setMode(F.TRIANGLES);else if(tt.isLine){let ne=ut.linewidth;ne===void 0&&(ne=1),Ut.setLineWidth(ne*kt()),tt.isLineSegments?Ne.setMode(F.LINES):tt.isLineLoop?Ne.setMode(F.LINE_LOOP):Ne.setMode(F.LINE_STRIP)}else tt.isPoints?Ne.setMode(F.POINTS):tt.isSprite&&Ne.setMode(F.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)tc("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ne=tt._multiDrawStarts,Ie=tt._multiDrawCounts,Se=tt._multiDrawCount,En=Ot?O.get(Ot).bytesPerElement:1,di=Gt.get(ut).currentProgram.getUniforms();for(let Ue=0;Ue<Se;Ue++)di.setValue(F,"_gl_DrawID",Ue),Ne.render(ne[Ue]/En,Ie[Ue])}else if(tt.isInstancedMesh)Ne.renderInstances(Ee,sn,tt.count);else if(ct.isInstancedBufferGeometry){const ne=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Ie=Math.min(ct.instanceCount,ne);Ne.renderInstances(Ee,sn,Ie)}else Ne.render(Ee,sn)};function Ze(D,$,ct){D.transparent===!0&&D.side===Bi&&D.forceSinglePass===!1?(D.side=ni,D.needsUpdate=!0,Ti(D,$,ct),D.side=Us,D.needsUpdate=!0,Ti(D,$,ct),D.side=Bi):Ti(D,$,ct)}this.compile=function(D,$,ct=null){ct===null&&(ct=D),x=Xt.get(ct),x.init($),L.push(x),ct.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),D!==ct&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(x.pushLight(tt),tt.castShadow&&x.pushShadow(tt))}),x.setupLights();const ut=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Dt=tt.material;if(Dt)if(Array.isArray(Dt))for(let Ht=0;Ht<Dt.length;Ht++){const Vt=Dt[Ht];Ze(Vt,ct,tt),ut.add(Vt)}else Ze(Dt,ct,tt),ut.add(Dt)}),x=L.pop(),ut},this.compileAsync=function(D,$,ct=null){const ut=this.compile(D,$,ct);return new Promise(tt=>{function Dt(){if(ut.forEach(function(Ht){Gt.get(Ht).currentProgram.isReady()&&ut.delete(Ht)}),ut.size===0){tt(D);return}setTimeout(Dt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let we=null;function ln(D){we&&we(D)}function Mn(){xa.stop()}function jn(){xa.start()}const xa=new G1;xa.setAnimationLoop(ln),typeof self<"u"&&xa.setContext(self),this.setAnimationLoop=function(D){we=D,Nt.setAnimationLoop(D),D===null?xa.stop():xa.start()},Nt.addEventListener("sessionstart",Mn),Nt.addEventListener("sessionend",jn),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera($),$=Nt.getCamera()),D.isScene===!0&&D.onBeforeRender(R,D,$,H),x=Xt.get(D,L.length),x.init($),L.push(x),st.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),G.setFromProjectionMatrix(st,ga,$.reversedDepth),et=this.localClippingEnabled,dt=Y.init(this.clippingPlanes,et),M=pt.get(D,U.length),M.init(),U.push(M),Nt.enabled===!0&&Nt.isPresenting===!0){const Dt=R.xr.getDepthSensingMesh();Dt!==null&&jo(Dt,$,-1/0,R.sortObjects)}jo(D,$,0,R.sortObjects),M.finish(),R.sortObjects===!0&&M.sort(St,Tt),bt=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,bt&&yt.addToRenderList(M,D),this.info.render.frame++,dt===!0&&Y.beginShadows();const ct=x.state.shadowsArray;Mt.render(ct,D,$),dt===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=M.opaque,tt=M.transmissive;if(x.setupLights(),$.isArrayCamera){const Dt=$.cameras;if(tt.length>0)for(let Ht=0,Vt=Dt.length;Ht<Vt;Ht++){const Ot=Dt[Ht];Os(ut,tt,D,Ot)}bt&&yt.render(D);for(let Ht=0,Vt=Dt.length;Ht<Vt;Ht++){const Ot=Dt[Ht];oc(M,D,Ot,Ot.viewport)}}else tt.length>0&&Os(ut,tt,D,$),bt&&yt.render(D),oc(M,D,$);H!==null&&z===0&&(ue.updateMultisampleRenderTarget(H),ue.updateRenderTargetMipmap(H)),D.isScene===!0&&D.onAfterRender(R,D,$),Ft.resetDefaultState(),N=-1,C=null,L.pop(),L.length>0?(x=L[L.length-1],dt===!0&&Y.setGlobalState(R.clippingPlanes,x.state.camera)):x=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function jo(D,$,ct,ut){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)ct=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)x.pushLight(D),D.castShadow&&x.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||G.intersectsSprite(D)){ut&&At.setFromMatrixPosition(D.matrixWorld).applyMatrix4(st);const Ht=it.update(D),Vt=D.material;Vt.visible&&M.push(D,Ht,Vt,ct,At.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||G.intersectsObject(D))){const Ht=it.update(D),Vt=D.material;if(ut&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),At.copy(D.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),At.copy(Ht.boundingSphere.center)),At.applyMatrix4(D.matrixWorld).applyMatrix4(st)),Array.isArray(Vt)){const Ot=Ht.groups;for(let Yt=0,se=Ot.length;Yt<se;Yt++){const ee=Ot[Yt],Ee=Vt[ee.materialIndex];Ee&&Ee.visible&&M.push(D,Ht,Ee,ct,At.z,ee)}}else Vt.visible&&M.push(D,Ht,Vt,ct,At.z,null)}}const Dt=D.children;for(let Ht=0,Vt=Dt.length;Ht<Vt;Ht++)jo(Dt[Ht],$,ct,ut)}function oc(D,$,ct,ut){const tt=D.opaque,Dt=D.transmissive,Ht=D.transparent;x.setupLightsView(ct),dt===!0&&Y.setGlobalState(R.clippingPlanes,ct),ut&&Ut.viewport(k.copy(ut)),tt.length>0&&Sa(tt,$,ct),Dt.length>0&&Sa(Dt,$,ct),Ht.length>0&&Sa(Ht,$,ct),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Os(D,$,ct,ut){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ut.id]===void 0&&(x.state.transmissionRenderTarget[ut.id]=new Sr(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?nc:_a,minFilter:pr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Dt=x.state.transmissionRenderTarget[ut.id],Ht=ut.viewport||k;Dt.setSize(Ht.z*R.transmissionResolutionScale,Ht.w*R.transmissionResolutionScale);const Vt=R.getRenderTarget(),Ot=R.getActiveCubeFace(),Yt=R.getActiveMipmapLevel();R.setRenderTarget(Dt),R.getClearColor(gt),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),bt&&yt.render(ct);const se=R.toneMapping;R.toneMapping=Ns;const ee=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),x.setupLightsView(ut),dt===!0&&Y.setGlobalState(R.clippingPlanes,ut),Sa(D,ct,ut),ue.updateMultisampleRenderTarget(Dt),ue.updateRenderTargetMipmap(Dt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ge=0,sn=$.length;Ge<sn;Ge++){const Pe=$[Ge],Ne=Pe.object,ne=Pe.geometry,Ie=Pe.material,Se=Pe.group;if(Ie.side===Bi&&Ne.layers.test(ut.layers)){const En=Ie.side;Ie.side=ni,Ie.needsUpdate=!0,zs(Ne,ct,ut,ne,Ie,Se),Ie.side=En,Ie.needsUpdate=!0,Ee=!0}}Ee===!0&&(ue.updateMultisampleRenderTarget(Dt),ue.updateRenderTargetMipmap(Dt))}R.setRenderTarget(Vt,Ot,Yt),R.setClearColor(gt,ft),ee!==void 0&&(ut.viewport=ee),R.toneMapping=se}function Sa(D,$,ct){const ut=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,Dt=D.length;tt<Dt;tt++){const Ht=D[tt],Vt=Ht.object,Ot=Ht.geometry,Yt=Ht.group;let se=Ht.material;se.allowOverride===!0&&ut!==null&&(se=ut),Vt.layers.test(ct.layers)&&zs(Vt,$,ct,Ot,se,Yt)}}function zs(D,$,ct,ut,tt,Dt){D.onBeforeRender(R,$,ct,ut,tt,Dt),D.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(R,$,ct,ut,D,Dt),tt.transparent===!0&&tt.side===Bi&&tt.forceSinglePass===!1?(tt.side=ni,tt.needsUpdate=!0,R.renderBufferDirect(ct,$,ut,tt,D,Dt),tt.side=Us,tt.needsUpdate=!0,R.renderBufferDirect(ct,$,ut,tt,D,Dt),tt.side=Bi):R.renderBufferDirect(ct,$,ut,tt,D,Dt),D.onAfterRender(R,$,ct,ut,tt,Dt)}function Ti(D,$,ct){$.isScene!==!0&&($=Ct);const ut=Gt.get(D),tt=x.state.lights,Dt=x.state.shadowsArray,Ht=tt.state.version,Vt=ht.getParameters(D,tt.state,Dt,$,ct),Ot=ht.getProgramCacheKey(Vt);let Yt=ut.programs;ut.environment=D.isMeshStandardMaterial?$.environment:null,ut.fog=$.fog,ut.envMap=(D.isMeshStandardMaterial?We:ye).get(D.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,Yt===void 0&&(D.addEventListener("dispose",vt),Yt=new Map,ut.programs=Yt);let se=Yt.get(Ot);if(se!==void 0){if(ut.currentProgram===se&&ut.lightsStateVersion===Ht)return Ya(D,Vt),se}else Vt.uniforms=ht.getUniforms(D),D.onBeforeCompile(Vt,R),se=ht.acquireProgram(Vt,Ot),Yt.set(Ot,se),ut.uniforms=Vt.uniforms;const ee=ut.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ee.clippingPlanes=Y.uniform),Ya(D,Vt),ut.needsLights=cc(D),ut.lightsStateVersion=Ht,ut.needsLights&&(ee.ambientLightColor.value=tt.state.ambient,ee.lightProbe.value=tt.state.probe,ee.directionalLights.value=tt.state.directional,ee.directionalLightShadows.value=tt.state.directionalShadow,ee.spotLights.value=tt.state.spot,ee.spotLightShadows.value=tt.state.spotShadow,ee.rectAreaLights.value=tt.state.rectArea,ee.ltc_1.value=tt.state.rectAreaLTC1,ee.ltc_2.value=tt.state.rectAreaLTC2,ee.pointLights.value=tt.state.point,ee.pointLightShadows.value=tt.state.pointShadow,ee.hemisphereLights.value=tt.state.hemi,ee.directionalShadowMap.value=tt.state.directionalShadowMap,ee.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ee.spotShadowMap.value=tt.state.spotShadowMap,ee.spotLightMatrix.value=tt.state.spotLightMatrix,ee.spotLightMap.value=tt.state.spotLightMap,ee.pointShadowMap.value=tt.state.pointShadowMap,ee.pointShadowMatrix.value=tt.state.pointShadowMatrix),ut.currentProgram=se,ut.uniformsList=null,se}function Ps(D){if(D.uniformsList===null){const $=D.currentProgram.getUniforms();D.uniformsList=pf.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function Ya(D,$){const ct=Gt.get(D);ct.outputColorSpace=$.outputColorSpace,ct.batching=$.batching,ct.batchingColor=$.batchingColor,ct.instancing=$.instancing,ct.instancingColor=$.instancingColor,ct.instancingMorph=$.instancingMorph,ct.skinning=$.skinning,ct.morphTargets=$.morphTargets,ct.morphNormals=$.morphNormals,ct.morphColors=$.morphColors,ct.morphTargetsCount=$.morphTargetsCount,ct.numClippingPlanes=$.numClippingPlanes,ct.numIntersection=$.numClipIntersection,ct.vertexAlphas=$.vertexAlphas,ct.vertexTangents=$.vertexTangents,ct.toneMapping=$.toneMapping}function lc(D,$,ct,ut,tt){$.isScene!==!0&&($=Ct),ue.resetTextureUnits();const Dt=$.fog,Ht=ut.isMeshStandardMaterial?$.environment:null,Vt=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ho,Ot=(ut.isMeshStandardMaterial?We:ye).get(ut.envMap||Ht),Yt=ut.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,se=!!ct.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),ee=!!ct.morphAttributes.position,Ee=!!ct.morphAttributes.normal,Ge=!!ct.morphAttributes.color;let sn=Ns;ut.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(sn=R.toneMapping);const Pe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ne=Pe!==void 0?Pe.length:0,ne=Gt.get(ut),Ie=x.state.lights;if(dt===!0&&(et===!0||D!==C)){const fn=D===C&&ut.id===N;Y.setState(ut,D,fn)}let Se=!1;ut.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Ie.state.version||ne.outputColorSpace!==Vt||tt.isBatchedMesh&&ne.batching===!1||!tt.isBatchedMesh&&ne.batching===!0||tt.isBatchedMesh&&ne.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ne.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ne.instancing===!1||!tt.isInstancedMesh&&ne.instancing===!0||tt.isSkinnedMesh&&ne.skinning===!1||!tt.isSkinnedMesh&&ne.skinning===!0||tt.isInstancedMesh&&ne.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ne.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ne.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ne.instancingMorph===!1&&tt.morphTexture!==null||ne.envMap!==Ot||ut.fog===!0&&ne.fog!==Dt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Y.numPlanes||ne.numIntersection!==Y.numIntersection)||ne.vertexAlphas!==Yt||ne.vertexTangents!==se||ne.morphTargets!==ee||ne.morphNormals!==Ee||ne.morphColors!==Ge||ne.toneMapping!==sn||ne.morphTargetsCount!==Ne)&&(Se=!0):(Se=!0,ne.__version=ut.version);let En=ne.currentProgram;Se===!0&&(En=Ti(ut,$,tt));let di=!1,Ue=!1,Wa=!1;const en=En.getUniforms(),Zn=ne.uniforms;if(Ut.useProgram(En.program)&&(di=!0,Ue=!0,Wa=!0),ut.id!==N&&(N=ut.id,Ue=!0),di||C!==D){Ut.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),en.setValue(F,"projectionMatrix",D.projectionMatrix),en.setValue(F,"viewMatrix",D.matrixWorldInverse);const Xn=en.map.cameraPosition;Xn!==void 0&&Xn.setValue(F,wt.setFromMatrixPosition(D.matrixWorld)),Zt.logarithmicDepthBuffer&&en.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&en.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),C!==D&&(C=D,Ue=!0,Wa=!0)}if(tt.isSkinnedMesh){en.setOptional(F,tt,"bindMatrix"),en.setOptional(F,tt,"bindMatrixInverse");const fn=tt.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),en.setValue(F,"boneTexture",fn.boneTexture,ue))}tt.isBatchedMesh&&(en.setOptional(F,tt,"batchingTexture"),en.setValue(F,"batchingTexture",tt._matricesTexture,ue),en.setOptional(F,tt,"batchingIdTexture"),en.setValue(F,"batchingIdTexture",tt._indirectTexture,ue),en.setOptional(F,tt,"batchingColorTexture"),tt._colorsTexture!==null&&en.setValue(F,"batchingColorTexture",tt._colorsTexture,ue));const gn=ct.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&Et.update(tt,ct,En),(Ue||ne.receiveShadow!==tt.receiveShadow)&&(ne.receiveShadow=tt.receiveShadow,en.setValue(F,"receiveShadow",tt.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Zn.envMap.value=Ot,Zn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&$.environment!==null&&(Zn.envMapIntensity.value=$.environmentIntensity),Ue&&(en.setValue(F,"toneMappingExposure",R.toneMappingExposure),ne.needsLights&&Cf(Zn,Wa),Dt&&ut.fog===!0&&xt.refreshFogUniforms(Zn,Dt),xt.refreshMaterialUniforms(Zn,ut,J,ot,x.state.transmissionRenderTarget[D.id]),pf.upload(F,Ps(ne),Zn,ue)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(pf.upload(F,Ps(ne),Zn,ue),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&en.setValue(F,"center",tt.center),en.setValue(F,"modelViewMatrix",tt.modelViewMatrix),en.setValue(F,"normalMatrix",tt.normalMatrix),en.setValue(F,"modelMatrix",tt.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const fn=ut.uniformsGroups;for(let Xn=0,Tr=fn.length;Xn<Tr;Xn++){const $i=fn[Xn];pe.update($i,En),pe.bind($i,En)}}return En}function Cf(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function cc(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(D,$,ct){const ut=Gt.get(D);ut.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Gt.get(D.texture).__webglTexture=$,Gt.get(D.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:ct,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){const ct=Gt.get(D);ct.__webglFramebuffer=$,ct.__useDefaultFramebuffer=$===void 0};const Xo=F.createFramebuffer();this.setRenderTarget=function(D,$=0,ct=0){H=D,P=$,z=ct;let ut=!0,tt=null,Dt=!1,Ht=!1;if(D){const Ot=Gt.get(D);if(Ot.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(F.FRAMEBUFFER,null),ut=!1;else if(Ot.__webglFramebuffer===void 0)ue.setupRenderTarget(D);else if(Ot.__hasExternalTextures)ue.rebindTextures(D,Gt.get(D.texture).__webglTexture,Gt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ee=D.depthTexture;if(Ot.__boundDepthTexture!==ee){if(ee!==null&&Gt.has(ee)&&(D.width!==ee.image.width||D.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(D)}}const Yt=D.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ht=!0);const se=Gt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(se[$])?tt=se[$][ct]:tt=se[$],Dt=!0):D.samples>0&&ue.useMultisampledRTT(D)===!1?tt=Gt.get(D).__webglMultisampledFramebuffer:Array.isArray(se)?tt=se[ct]:tt=se,k.copy(D.viewport),Q.copy(D.scissor),lt=D.scissorTest}else k.copy(Bt).multiplyScalar(J).floor(),Q.copy(ie).multiplyScalar(J).floor(),lt=be;if(ct!==0&&(tt=Xo),Ut.bindFramebuffer(F.FRAMEBUFFER,tt)&&ut&&Ut.drawBuffers(D,tt),Ut.viewport(k),Ut.scissor(Q),Ut.setScissorTest(lt),Dt){const Ot=Gt.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ot.__webglTexture,ct)}else if(Ht){const Ot=$;for(let Yt=0;Yt<D.textures.length;Yt++){const se=Gt.get(D.textures[Yt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Yt,se.__webglTexture,ct,Ot)}}else if(D!==null&&ct!==0){const Ot=Gt.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ot.__webglTexture,ct)}N=-1},this.readRenderTargetPixels=function(D,$,ct,ut,tt,Dt,Ht,Vt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Gt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ot=Ot[Ht]),Ot){Ut.bindFramebuffer(F.FRAMEBUFFER,Ot);try{const Yt=D.textures[Vt],se=Yt.format,ee=Yt.type;if(!Zt.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-ut&&ct>=0&&ct<=D.height-tt&&(D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Vt),F.readPixels($,ct,ut,tt,$t.convert(se),$t.convert(ee),Dt))}finally{const Yt=H!==null?Gt.get(H).__webglFramebuffer:null;Ut.bindFramebuffer(F.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(D,$,ct,ut,tt,Dt,Ht,Vt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=Gt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ot=Ot[Ht]),Ot)if($>=0&&$<=D.width-ut&&ct>=0&&ct<=D.height-tt){Ut.bindFramebuffer(F.FRAMEBUFFER,Ot);const Yt=D.textures[Vt],se=Yt.format,ee=Yt.type;if(!Zt.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.bufferData(F.PIXEL_PACK_BUFFER,Dt.byteLength,F.STREAM_READ),D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Vt),F.readPixels($,ct,ut,tt,$t.convert(se),$t.convert(ee),0);const Ge=H!==null?Gt.get(H).__webglFramebuffer:null;Ut.bindFramebuffer(F.FRAMEBUFFER,Ge);const sn=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await lA(F,sn,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ee),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Dt),F.deleteBuffer(Ee),F.deleteSync(sn),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,ct=0){const ut=Math.pow(2,-ct),tt=Math.floor(D.image.width*ut),Dt=Math.floor(D.image.height*ut),Ht=$!==null?$.x:0,Vt=$!==null?$.y:0;ue.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,ct,0,0,Ht,Vt,tt,Dt),Ut.unbindTexture()};const Is=F.createFramebuffer(),Df=F.createFramebuffer();this.copyTextureToTexture=function(D,$,ct=null,ut=null,tt=0,Dt=null){Dt===null&&(tt!==0?(tc("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Dt=tt,tt=0):Dt=0);let Ht,Vt,Ot,Yt,se,ee,Ee,Ge,sn;const Pe=D.isCompressedTexture?D.mipmaps[Dt]:D.image;if(ct!==null)Ht=ct.max.x-ct.min.x,Vt=ct.max.y-ct.min.y,Ot=ct.isBox3?ct.max.z-ct.min.z:1,Yt=ct.min.x,se=ct.min.y,ee=ct.isBox3?ct.min.z:0;else{const gn=Math.pow(2,-tt);Ht=Math.floor(Pe.width*gn),Vt=Math.floor(Pe.height*gn),D.isDataArrayTexture?Ot=Pe.depth:D.isData3DTexture?Ot=Math.floor(Pe.depth*gn):Ot=1,Yt=0,se=0,ee=0}ut!==null?(Ee=ut.x,Ge=ut.y,sn=ut.z):(Ee=0,Ge=0,sn=0);const Ne=$t.convert($.format),ne=$t.convert($.type);let Ie;$.isData3DTexture?(ue.setTexture3D($,0),Ie=F.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ue.setTexture2DArray($,0),Ie=F.TEXTURE_2D_ARRAY):(ue.setTexture2D($,0),Ie=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,$.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,$.unpackAlignment);const Se=F.getParameter(F.UNPACK_ROW_LENGTH),En=F.getParameter(F.UNPACK_IMAGE_HEIGHT),di=F.getParameter(F.UNPACK_SKIP_PIXELS),Ue=F.getParameter(F.UNPACK_SKIP_ROWS),Wa=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Pe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Yt),F.pixelStorei(F.UNPACK_SKIP_ROWS,se),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ee);const en=D.isDataArrayTexture||D.isData3DTexture,Zn=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){const gn=Gt.get(D),fn=Gt.get($),Xn=Gt.get(gn.__renderTarget),Tr=Gt.get(fn.__renderTarget);Ut.bindFramebuffer(F.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,Tr.__webglFramebuffer);for(let $i=0;$i<Ot;$i++)en&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get(D).__webglTexture,tt,ee+$i),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Gt.get($).__webglTexture,Dt,sn+$i)),F.blitFramebuffer(Yt,se,Ht,Vt,Ee,Ge,Ht,Vt,F.DEPTH_BUFFER_BIT,F.NEAREST);Ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(tt!==0||D.isRenderTargetTexture||Gt.has(D)){const gn=Gt.get(D),fn=Gt.get($);Ut.bindFramebuffer(F.READ_FRAMEBUFFER,Is),Ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,Df);for(let Xn=0;Xn<Ot;Xn++)en?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gn.__webglTexture,tt,ee+Xn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gn.__webglTexture,tt),Zn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fn.__webglTexture,Dt,sn+Xn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fn.__webglTexture,Dt),tt!==0?F.blitFramebuffer(Yt,se,Ht,Vt,Ee,Ge,Ht,Vt,F.COLOR_BUFFER_BIT,F.NEAREST):Zn?F.copyTexSubImage3D(Ie,Dt,Ee,Ge,sn+Xn,Yt,se,Ht,Vt):F.copyTexSubImage2D(Ie,Dt,Ee,Ge,Yt,se,Ht,Vt);Ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Zn?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(Ie,Dt,Ee,Ge,sn,Ht,Vt,Ot,Ne,ne,Pe.data):$.isCompressedArrayTexture?F.compressedTexSubImage3D(Ie,Dt,Ee,Ge,sn,Ht,Vt,Ot,Ne,Pe.data):F.texSubImage3D(Ie,Dt,Ee,Ge,sn,Ht,Vt,Ot,Ne,ne,Pe):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Dt,Ee,Ge,Ht,Vt,Ne,ne,Pe.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Dt,Ee,Ge,Pe.width,Pe.height,Ne,Pe.data):F.texSubImage2D(F.TEXTURE_2D,Dt,Ee,Ge,Ht,Vt,Ne,ne,Pe);F.pixelStorei(F.UNPACK_ROW_LENGTH,Se),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,En),F.pixelStorei(F.UNPACK_SKIP_PIXELS,di),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Wa),Dt===0&&$.generateMipmaps&&F.generateMipmap(Ie),Ut.unbindTexture()},this.initRenderTarget=function(D){Gt.get(D).__webglFramebuffer===void 0&&ue.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ue.setTextureCube(D,0):D.isData3DTexture?ue.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ue.setTexture2DArray(D,0):ue.setTexture2D(D,0),Ut.unbindTexture()},this.resetState=function(){P=0,z=0,H=null,Ut.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ga}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const Hx=new ya,af=new V;class Y1 extends jA{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],i=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],s=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(s),this.setAttribute("position",new He(t,3)),this.setAttribute("uv",new He(i,2))}applyMatrix4(t){const i=this.attributes.instanceStart,s=this.attributes.instanceEnd;return i!==void 0&&(i.applyMatrix4(t),s.applyMatrix4(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let i;t instanceof Float32Array?i=t:Array.isArray(t)&&(i=new Float32Array(t));const s=new Pm(i,6,1);return this.setAttribute("instanceStart",new Rs(s,3,0)),this.setAttribute("instanceEnd",new Rs(s,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let i;t instanceof Float32Array?i=t:Array.isArray(t)&&(i=new Float32Array(t));const s=new Pm(i,6,1);return this.setAttribute("instanceColorStart",new Rs(s,3,0)),this.setAttribute("instanceColorEnd",new Rs(s,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new BA(t.geometry)),this}fromLineSegments(t){const i=t.geometry;return this.setPositions(i.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ya);const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;t!==void 0&&i!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Hx.setFromBufferAttribute(i),this.boundingBox.union(Hx))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;if(t!==void 0&&i!==void 0){const s=this.boundingSphere.center;this.boundingBox.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)af.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(af)),af.fromBufferAttribute(i,c),l=Math.max(l,s.distanceToSquared(af));this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}It.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new le(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};hi.line={uniforms:n0.merge([It.common,It.fog,It.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class u0 extends va{constructor(t){super({type:"LineMaterial",uniforms:n0.clone(hi.line.uniforms),vertexShader:hi.line.vertexShader,fragmentShader:hi.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Fp=new tn,Gx=new V,Vx=new V,Gn=new tn,Vn=new tn,fa=new tn,Hp=new V,Gp=new rn,kn=new ZA,kx=new V,sf=new ya,rf=new Er,ha=new tn;let pa,vr;function jx(o,t,i){return ha.set(0,0,-t,1).applyMatrix4(o.projectionMatrix),ha.multiplyScalar(1/ha.w),ha.x=vr/i.width,ha.y=vr/i.height,ha.applyMatrix4(o.projectionMatrixInverse),ha.multiplyScalar(1/ha.w),Math.abs(Math.max(ha.x,ha.y))}function zD(o,t){const i=o.matrixWorld,s=o.geometry,l=s.attributes.instanceStart,c=s.attributes.instanceEnd,h=Math.min(s.instanceCount,l.count);for(let d=0,g=h;d<g;d++){kn.start.fromBufferAttribute(l,d),kn.end.fromBufferAttribute(c,d),kn.applyMatrix4(i);const p=new V,_=new V;pa.distanceSqToSegment(kn.start,kn.end,_,p),_.distanceTo(p)<vr*.5&&t.push({point:_,pointOnLine:p,distance:pa.origin.distanceTo(_),object:o,face:null,faceIndex:d,uv:null,uv1:null})}}function PD(o,t,i){const s=t.projectionMatrix,c=o.material.resolution,h=o.matrixWorld,d=o.geometry,g=d.attributes.instanceStart,p=d.attributes.instanceEnd,_=Math.min(d.instanceCount,g.count),m=-t.near;pa.at(1,fa),fa.w=1,fa.applyMatrix4(t.matrixWorldInverse),fa.applyMatrix4(s),fa.multiplyScalar(1/fa.w),fa.x*=c.x/2,fa.y*=c.y/2,fa.z=0,Hp.copy(fa),Gp.multiplyMatrices(t.matrixWorldInverse,h);for(let v=0,S=_;v<S;v++){if(Gn.fromBufferAttribute(g,v),Vn.fromBufferAttribute(p,v),Gn.w=1,Vn.w=1,Gn.applyMatrix4(Gp),Vn.applyMatrix4(Gp),Gn.z>m&&Vn.z>m)continue;if(Gn.z>m){const L=Gn.z-Vn.z,R=(Gn.z-m)/L;Gn.lerp(Vn,R)}else if(Vn.z>m){const L=Vn.z-Gn.z,R=(Vn.z-m)/L;Vn.lerp(Gn,R)}Gn.applyMatrix4(s),Vn.applyMatrix4(s),Gn.multiplyScalar(1/Gn.w),Vn.multiplyScalar(1/Vn.w),Gn.x*=c.x/2,Gn.y*=c.y/2,Vn.x*=c.x/2,Vn.y*=c.y/2,kn.start.copy(Gn),kn.start.z=0,kn.end.copy(Vn),kn.end.z=0;const T=kn.closestPointToPointParameter(Hp,!0);kn.at(T,kx);const M=$l.lerp(Gn.z,Vn.z,T),x=M>=-1&&M<=1,U=Hp.distanceTo(kx)<vr*.5;if(x&&U){kn.start.fromBufferAttribute(g,v),kn.end.fromBufferAttribute(p,v),kn.start.applyMatrix4(h),kn.end.applyMatrix4(h);const L=new V,R=new V;pa.distanceSqToSegment(kn.start,kn.end,R,L),i.push({point:R,pointOnLine:L,distance:pa.origin.distanceTo(R),object:o,face:null,faceIndex:v,uv:null,uv1:null})}}}class ID extends pn{constructor(t=new Y1,i=new u0({color:Math.random()*16777215})){super(t,i),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,i=t.attributes.instanceStart,s=t.attributes.instanceEnd,l=new Float32Array(2*i.count);for(let h=0,d=0,g=i.count;h<g;h++,d+=2)Gx.fromBufferAttribute(i,h),Vx.fromBufferAttribute(s,h),l[d]=d===0?0:l[d-1],l[d+1]=l[d]+Gx.distanceTo(Vx);const c=new Pm(l,2,1);return t.setAttribute("instanceDistanceStart",new Rs(c,1,0)),t.setAttribute("instanceDistanceEnd",new Rs(c,1,1)),this}raycast(t,i){const s=this.material.worldUnits,l=t.camera;l===null&&!s&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const c=t.params.Line2!==void 0&&t.params.Line2.threshold||0;pa=t.ray;const h=this.matrixWorld,d=this.geometry,g=this.material;vr=g.linewidth+c,d.boundingSphere===null&&d.computeBoundingSphere(),rf.copy(d.boundingSphere).applyMatrix4(h);let p;if(s)p=vr*.5;else{const m=Math.max(l.near,rf.distanceToPoint(pa.origin));p=jx(l,m,g.resolution)}if(rf.radius+=p,pa.intersectsSphere(rf)===!1)return;d.boundingBox===null&&d.computeBoundingBox(),sf.copy(d.boundingBox).applyMatrix4(h);let _;if(s)_=vr*.5;else{const m=Math.max(l.near,sf.distanceToPoint(pa.origin));_=jx(l,m,g.resolution)}sf.expandByScalar(_),pa.intersectsBox(sf)!==!1&&(s?zD(this,i):PD(this,l,i))}onBeforeRender(t){const i=this.material.uniforms;i&&i.resolution&&(t.getViewport(Fp),this.material.uniforms.resolution.value.set(Fp.z,Fp.w))}}class W1 extends Y1{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const i=t.length-3,s=new Float32Array(2*i);for(let l=0;l<i;l+=3)s[2*l]=t[l],s[2*l+1]=t[l+1],s[2*l+2]=t[l+2],s[2*l+3]=t[l+3],s[2*l+4]=t[l+4],s[2*l+5]=t[l+5];return super.setPositions(s),this}setColors(t){const i=t.length-3,s=new Float32Array(2*i);for(let l=0;l<i;l+=3)s[2*l]=t[l],s[2*l+1]=t[l+1],s[2*l+2]=t[l+2],s[2*l+3]=t[l+3],s[2*l+4]=t[l+4],s[2*l+5]=t[l+5];return super.setColors(s),this}setFromPoints(t){const i=t.length-1,s=new Float32Array(6*i);for(let l=0;l<i;l++)s[6*l]=t[l].x,s[6*l+1]=t[l].y,s[6*l+2]=t[l].z||0,s[6*l+3]=t[l+1].x,s[6*l+4]=t[l+1].y,s[6*l+5]=t[l+1].z||0;return super.setPositions(s),this}fromLine(t){const i=t.geometry;return this.setPositions(i.attributes.position.array),this}}class BD extends ID{constructor(t=new W1,i=new u0({color:Math.random()*16777215})){super(t,i),this.isLine2=!0,this.type="Line2"}}const Xx={type:"change"},f0={type:"start"},Z1={type:"end"},of=new ic,qx=new ka,FD=Math.cos(70*$l.DEG2RAD),Tn=new V,ui=2*Math.PI,Je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vp=1e-6;class HD extends JA{constructor(t,i=null){super(t,i),this.state=Je.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_r.ROTATE,MIDDLE:_r.DOLLY,RIGHT:_r.PAN},this.touches={ONE:Do.ROTATE,TWO:Do.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new xr,this._lastTargetPosition=new V,this._quat=new xr().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new dx,this._sphericalDelta=new dx,this._scale=1,this._panOffset=new V,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new V,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VD.bind(this),this._onPointerDown=GD.bind(this),this._onPointerUp=kD.bind(this),this._onContextMenu=KD.bind(this),this._onMouseWheel=qD.bind(this),this._onKeyDown=YD.bind(this),this._onTouchStart=WD.bind(this),this._onTouchMove=ZD.bind(this),this._onMouseDown=jD.bind(this),this._onMouseMove=XD.bind(this),this._interceptControlDown=QD.bind(this),this._interceptControlUp=JD.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xx),this.update(),this.state=Je.NONE}update(t=null){const i=this.object.position;Tn.copy(i).sub(this.target),Tn.applyQuaternion(this._quat),this._spherical.setFromVector3(Tn),this.autoRotate&&this.state===Je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ui:s>Math.PI&&(s-=ui),l<-Math.PI?l+=ui:l>Math.PI&&(l-=ui),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=h!=this._spherical.radius}if(Tn.setFromSpherical(this._spherical),Tn.applyQuaternion(this._quatInverse),i.copy(this.target).add(Tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=Tn.length();h=this._clampDistance(d*this._scale);const g=d-h;this.object.position.addScaledVector(this._dollyDirection,g),this.object.updateMatrixWorld(),c=!!g}else if(this.object.isOrthographicCamera){const d=new V(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const g=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=g!==this.object.zoom;const p=new V(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),h=Tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(of.origin.copy(this.object.position),of.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(of.direction))<FD?this.object.lookAt(this.target):(qx.setFromNormalAndCoplanarPoint(this.object.up,this.target),of.intersectPlane(qx,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>Vp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vp||this._lastTargetPosition.distanceToSquared(this.target)>Vp?(this.dispatchEvent(Xx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ui/60*this.autoRotateSpeed*t:ui/60/60*this.autoRotateSpeed}_getZoomScale(t){const i=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,i){Tn.setFromMatrixColumn(i,0),Tn.multiplyScalar(-t),this._panOffset.add(Tn)}_panUp(t,i){this.screenSpacePanning===!0?Tn.setFromMatrixColumn(i,1):(Tn.setFromMatrixColumn(i,0),Tn.crossVectors(this.object.up,Tn)),Tn.multiplyScalar(t),this._panOffset.add(Tn)}_pan(t,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;Tn.copy(l).sub(this.target);let c=Tn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/s.clientHeight,this.object.matrix),this._panUp(2*i*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=t-s.left,c=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/i.clientHeight),this._rotateUp(ui*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let i=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ui*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),l=.5*(t.pageX+s.x),c=.5*(t.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ui*this._rotateDelta.x/i.clientHeight),this._rotateUp(ui*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(t.pageX+i.x)*.5,d=(t.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(t){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId)return!0;return!1}_trackPointer(t){let i=this._pointerPositions[t.pointerId];i===void 0&&(i=new le,this._pointerPositions[t.pointerId]=i),i.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const i=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(t){const i=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function GD(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function VD(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function kD(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Z1),this.state=Je.NONE;break;case 1:const t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function jD(o){let t;switch(o.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _r.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Je.DOLLY;break;case _r.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Je.ROTATE}break;case _r.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Je.PAN}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(f0)}function XD(o){switch(this.state){case Je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function qD(o){this.enabled===!1||this.enableZoom===!1||this.state!==Je.NONE||(o.preventDefault(),this.dispatchEvent(f0),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Z1))}function YD(o){this.enabled!==!1&&this._handleKeyDown(o)}function WD(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Do.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Je.TOUCH_ROTATE;break;case Do.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Je.TOUCH_PAN;break;default:this.state=Je.NONE}break;case 2:switch(this.touches.TWO){case Do.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Je.TOUCH_DOLLY_PAN;break;case Do.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Je.TOUCH_DOLLY_ROTATE;break;default:this.state=Je.NONE}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(f0)}function ZD(o){switch(this._trackPointer(o),this.state){case Je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Je.NONE}}function KD(o){this.enabled!==!1&&o.preventDefault()}function QD(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function JD(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $D(o,t=!1){const i=o[0].index!==null,s=new Set(Object.keys(o[0].attributes)),l=new Set(Object.keys(o[0].morphAttributes)),c={},h={},d=o[0].morphTargetsRelative,g=new un;let p=0;for(let _=0;_<o.length;++_){const m=o[_];let v=0;if(i!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const S in m.attributes){if(!s.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;c[S]===void 0&&(c[S]=[]),c[S].push(m.attributes[S]),v++}if(v!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". Make sure all geometries have the same number of attributes."),null;if(d!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const S in m.morphAttributes){if(!l.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+".  .morphAttributes must be consistent throughout all geometries."),null;h[S]===void 0&&(h[S]=[]),h[S].push(m.morphAttributes[S])}if(t){let S;if(i)S=m.index.count;else if(m.attributes.position!==void 0)S=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". The geometry must have either an index or a position attribute"),null;g.addGroup(p,S,_),p+=S}}if(i){let _=0;const m=[];for(let v=0;v<o.length;++v){const S=o[v].index;for(let b=0;b<S.count;++b)m.push(S.getX(b)+_);_+=o[v].attributes.position.count}g.setIndex(m)}for(const _ in c){const m=Yx(c[_]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" attribute."),null;g.setAttribute(_,m)}for(const _ in h){const m=h[_][0].length;if(m===0)break;g.morphAttributes=g.morphAttributes||{},g.morphAttributes[_]=[];for(let v=0;v<m;++v){const S=[];for(let T=0;T<h[_].length;++T)S.push(h[_][T][v]);const b=Yx(S);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" morphAttribute."),null;g.morphAttributes[_].push(b)}}return g}function Yx(o){let t,i,s,l=-1,c=0;for(let p=0;p<o.length;++p){const _=o[p];if(t===void 0&&(t=_.array.constructor),t!==_.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(i===void 0&&(i=_.itemSize),i!==_.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=_.normalized),s!==_.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(l===-1&&(l=_.gpuType),l!==_.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;c+=_.count*i}const h=new t(c),d=new ai(h,i,s);let g=0;for(let p=0;p<o.length;++p){const _=o[p];if(_.isInterleavedBufferAttribute){const m=g/i;for(let v=0,S=_.count;v<S;v++)for(let b=0;b<i;b++){const T=_.getComponent(v,b);d.setComponent(v+m,b,T)}}else h.set(_.array,g);g+=_.count*i}return l!==void 0&&(d.gpuType=l),d}const Gl=new V;function Pi(o,t,i,s,l,c){const h=2*Math.PI*l/4,d=Math.max(c-2*l,0),g=Math.PI/4;Gl.copy(t),Gl[s]=0,Gl.normalize();const p=.5*h/(h+d),_=1-Gl.angleTo(o)/g;return Math.sign(Gl[i])===1?_*p:d/(h+d)+p+p*(1-_)}class h0 extends br{constructor(t=1,i=1,s=1,l=2,c=.1){const h=l*2+1;if(c=Math.min(t/2,i/2,s/2,c),super(1,1,1,h,h,h),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:s,segments:l,radius:c},h===1)return;const d=this.toNonIndexed();this.index=null,this.attributes.position=d.attributes.position,this.attributes.normal=d.attributes.normal,this.attributes.uv=d.attributes.uv;const g=new V,p=new V,_=new V(t,i,s).divideScalar(2).subScalar(c),m=this.attributes.position.array,v=this.attributes.normal.array,S=this.attributes.uv.array,b=m.length/6,T=new V,M=.5/h;for(let x=0,U=0;x<m.length;x+=3,U+=2)switch(g.fromArray(m,x),p.copy(g),p.x-=Math.sign(p.x)*M,p.y-=Math.sign(p.y)*M,p.z-=Math.sign(p.z)*M,p.normalize(),m[x+0]=_.x*Math.sign(g.x)+p.x*c,m[x+1]=_.y*Math.sign(g.y)+p.y*c,m[x+2]=_.z*Math.sign(g.z)+p.z*c,v[x+0]=p.x,v[x+1]=p.y,v[x+2]=p.z,Math.floor(x/b)){case 0:T.set(1,0,0),S[U+0]=Pi(T,p,"z","y",c,s),S[U+1]=1-Pi(T,p,"y","z",c,i);break;case 1:T.set(-1,0,0),S[U+0]=1-Pi(T,p,"z","y",c,s),S[U+1]=1-Pi(T,p,"y","z",c,i);break;case 2:T.set(0,1,0),S[U+0]=1-Pi(T,p,"x","z",c,t),S[U+1]=Pi(T,p,"z","x",c,s);break;case 3:T.set(0,-1,0),S[U+0]=1-Pi(T,p,"x","z",c,t),S[U+1]=1-Pi(T,p,"z","x",c,s);break;case 4:T.set(0,0,1),S[U+0]=1-Pi(T,p,"x","y",c,t),S[U+1]=1-Pi(T,p,"y","x",c,i);break;case 5:T.set(0,0,-1),S[U+0]=Pi(T,p,"x","y",c,t),S[U+1]=1-Pi(T,p,"y","x",c,i);break}}static fromJSON(t){return new h0(t.width,t.height,t.depth,t.segments,t.radius)}}const tN={modelScale:.5,motorOffset:.27,rotorRadius:.21,lidarHeight:.13},eN={box:{w:3,d:2,h:3},column:{w:1.2,d:1.2,h:5},rock:{w:5,d:5,h:6},container:{w:6.06,d:2.44,h:2.59}},K1={aircraft:tN,obstacles:eN},fi=K1.aircraft,Q1=2*(fi.motorOffset+fi.rotorRadius),J1=K1.obstacles,qe=200,Ro={canyon:"峡谷试验场",grid:"空白网格",yard:"物流园区",slalom:"错列墙避障"},mr={box:"长方体",column:"圆柱体",container:"集装箱",rock:"岩柱"},Fm={front:"前",back:"后",left:"左",right:"右",up:"上",down:"下"},zo={tof:"ToF 测距",lidar:"3D 激光雷达",imu:"IMU 惯性单元",flow:"光流传感器",alt:"下视测距",neighbors:"邻机感知",radio:"无线通信",rgb:"RGB 相机",depth:"深度相机",uwb:"UWB 测距",vision:"外部视觉定位",gps:"GPS / GNSS",baro:"气压计",mag:"磁力计"},nN={lidar:"顶部全向",imu:"机身中心",flow:"下方",alt:"下方",neighbors:"全向",radio:"全向",uwb:"全向",vision:"场景上方 · 全局",gps:"顶部",baro:"机身",mag:"机身"},Co={labels:"编号标签",grid:"地面网格",paths:"任务航线",trails:"飞行轨迹",shadows:"地面阴影",cloud:"激光点云"},iN=o=>[Math.floor(o/3600),Math.floor(o/60)%60,Math.floor(o)%60].map(t=>String(t).padStart(2,"0")).join(":");function d0(o){return()=>(o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296)}function Yl(o,t,i,s,l,c){const h=new pn(t,new B1({color:i,roughness:.75}));return h.position.set(s,l,c),o.add(h),h}function Fe(o,t,i,s,l,c,h,d,g=0){return Yl(o,g?new h0(c,h,d,1,g):new br(c,h,d),t,i,s,l)}function Ln(o,t,i,s,l,c,h,d=16,g=c){return Yl(o,new r0(c,g,h,d),t,i,s,l)}function mf(o,t,i,s,l){const c=new V(...i),h=new V(...s),d=c.clone().lerp(h,.5),g=Ln(o,t,d.x,d.y,d.z,l,h.distanceTo(c),8);return g.quaternion.setFromUnitVectors(new V(0,1,0),h.sub(c).normalize()),g}function Ef(o,t=!1){const i=[];o.updateMatrixWorld(),o.traverse(l=>{if(!(l instanceof pn))return;const c=l.geometry.index?l.geometry.toNonIndexed():l.geometry;c.applyMatrix4(l.matrixWorld),c.deleteAttribute("uv"),t&&c.computeVertexNormals();const h=new Float32Array(c.attributes.position.count*3);for(let d=0;d<h.length;d+=3)l.material.color.toArray(h,d);c.setAttribute("color",new ai(h,3)),i.push(c)});const s=new pn($D(i),new B1({vertexColors:!0,roughness:.8}));return s.castShadow=s.receiveShadow=!0,s}function $1(){const o=new On,t=new On,i=1053980,s=3752785,l=14279141,c=15922936,h=55201;Fe(o,s,0,0,0,.86,.24,.448,.09),Fe(o,i,0,-.076,0,.81,.17,.47,.065),Fe(o,l,-.015,.088,0,.88,.17,.47,.077),Fe(o,c,.052,.158,0,.59,.1,.385,.05),Fe(o,s,-.165,.197,0,.23,.04,.32,.025);for(let _=0;_<4;_++)Fe(o,i,-.23+_*.044,.22,0,.018,.01,.205);Fe(o,h,.197,.21,0,.054,.009,.345),Fe(o,i,.402,.018,0,.057,.147,.34,.028),Fe(o,i,.277,-.184,0,.145,.15,.13,.032),Fe(o,s,.32,-.238,0,.21,.178,.252,.042);for(const[_,m,v]of[[.427,.083,i],[.45,.063,4346983],[.465,.05,i],[.477,.031,3629954]])Ln(o,v,_,-.24,0,m,.027).rotation.z=Math.PI/2;const d=fi.lidarHeight/fi.modelScale;Ln(o,i,0,d-.02,0,.094,.055),Ln(o,h,0,d,0,.096,.014),Ln(o,s,0,d+.016,0,.09,.018);const g=fi.motorOffset/fi.modelScale,p=fi.rotorRadius/fi.modelScale;for(const _ of[-1,1]){for(const m of[-1,1]){const v=_*g,S=m*g,b=Fe(o,s,v*.74,0,S*.67,.57,.103,.115,.022);b.rotation.y=-_*m*.885,Fe(o,i,v*.74,-.046,S*.67,.56,.063,.116,.02).rotation.y=-_*m*.885,Fe(o,l,v*.62,.043,S*.51,.22,.057,.124,.015).rotation.y=-_*m*.885,Ln(o,i,v,.03,S,.115,.175,16,.085),Ln(o,s,v,.123,S,.106,.086),Ln(o,i,v,.166,S,.078,.042),Ln(o,_>0?h:16731448,v,-.04,S,.094,.032),Fe(o,h,v*.87,.064,S*.83,.032,.014,.117).rotation.y=-_*m*.885,mf(o,i,[v*.55,-.07,m*.185],[v*.57,-.32,m*.29],.026),mf(o,i,[v*.23,-.07,m*.195],[v*.5,-.32,m*.29],.018),Ln(o,1382686,v,.204,S,.044,.068),Ln(o,l,v,.24,S,.021,.011);const T=_*m*.46+_*.34+.55,M=new On;for(const B of[-1,1]){const P=Fe(M,1382944,Math.cos(T)*.209*B,.198,Math.sin(T)*.209*B,.406,.017,.057,.008);P.rotation.y=-T-.047*B;const z=Fe(M,12042693,Math.cos(T)*.37*B,.208,Math.sin(T)*.37*B,.024,.005,.058);z.rotation.y=-T}const x=Ef(M);x.position.set(v,0,S),x.name="rotor",x.userData.spin=_*m,t.add(x);const U=new pn(new s0(p,48),new Oo({color:1515819,transparent:!0,opacity:.19,depthWrite:!1,side:Bi}));U.rotation.x=-Math.PI/2,U.position.set(v,.2,S),t.add(U);const L=new pn(new rc(p-.018,p,48),new Oo({color:1185821,transparent:!0,opacity:.38,side:Bi,depthWrite:!1}));L.rotation.x=-Math.PI/2,L.position.set(v,.2,S),t.add(L);const R=new pn(new wf(.037,8,6),new Oo({color:_>0?2162619:16730411}));R.position.set(v,-.062,S),t.add(R)}mf(o,i,[-.39,-.32,_*.29],[.4,-.32,_*.29],.026),Ln(o,i,.443,.035,_*.104,.046,.023).rotation.z=Math.PI/2,Ln(o,4314045,.458,.035,_*.104,.026,.01).rotation.z=Math.PI/2,Fe(o,i,.018,.06,_*.236,.24,.042,.011);for(let m=0;m<5;m++)Fe(o,s,-.09+m*.044,.06,_*.243,.012,.05,.011)}return t.add(Ef(o)),t.scale.setScalar(fi.modelScale),t}function tS(o,t,i,s,l,c,h=!1){const d=h?10:32,g=Array.from({length:d},(U,L)=>(L+(h?c()*.54:0))*Math.PI*2/d),p=g.map(()=>.88+c()*.18),_=g.map(()=>.88+c()*.13),m=h?[[-.1,1.24],[.65,.83],[.92,.73],[1,.58]]:[[0,1],[.14,1.02],[.32,.9],[.355,.83],[.41,.86],[.62,.8],[.69,.69],[.74,.72],[.94,.69],[1,.59]],v=h?[12224369,13012592,13802360]:[12943702,14060384,16038020,12216133,14123346,15178342,12020294,14320984,15971200],S=[],b=[];let T=[];for(let U=0;U<m.length;U++){const[L,R]=m[U],B=g.map((P,z)=>{const H=U===0||U===m.length-1,N=h?(p[z]*R+(.5-c())*.08)*s:s*(H?1:.968+(R-.59)*.038+c()*.015),C=h?_[z]*L+(c()-.5)*.028:L+(H?0:Math.sin(3*P)*.038+(c()-.5)*.024);return new V(t+N*Math.cos(P)+(h?L*s*.1:0),l*C,i+N*Math.sin(P))});for(let P=0;P<d&&U>0;P++){const z=(P+1)%d,H=new _e(v[U-1]).multiplyScalar(.89+c()*.22);for(const N of[T[P],B[P],T[z],T[z],B[P],B[z]])S.push(...N.toArray()),b.push(...H.toArray());if(U===m.length-1)for(const N of[B[P],new V(t,h?l*.96:l,i),B[z]])S.push(...N.toArray()),b.push(...new _e(15248505).toArray())}T=B}const M=new un;M.setAttribute("position",new He(S,3)),M.setAttribute("color",new He(b,3)),M.computeVertexNormals();const x=new pn(M,new Om({vertexColors:!0}));x.castShadow=!h,x.receiveShadow=!0,o.add(x)}function aN(o){const t=new On,i=new On,{w:s,d:l,h:c}=o;if(o.kind==="rock")tS(i,0,0,s/2,c,d0(100+Math.round(o.x*19)));else if(o.kind==="column"){Ln(t,9673634,0,c/2,0,s/2,c,32);for(const h of[.08,.82,.91])Ln(t,15112754,0,c*h,0,s*.505,.048*c,32)}else if(o.kind==="box"){Fe(t,4545652,0,c/2,0,s,c,l,.025);const h=s>=l;for(const d of[-1,1]){const g=d*.47;Fe(t,15907938,h?g*s:0,c,h?0:g*l,s*(h?.056:.94),.008*c,l*(h?.94:.056))}for(const d of[.08,.92])Fe(t,15907938,0,c*d,0,s+.018,.05*c,l+.018)}else{const h=Math.max(s,l),d=Math.min(s,l),g=o.y>10&&o.x>0||o.z>0,p=g?4354176:13391910,_=g?2310226:8863012,m=g?6788259:15562810;Fe(t,p,0,c/2,0,h,c,d,.022);for(const v of[-1,1]){for(let S=-h/2+.16;S<h/2-.07;S+=.24)Fe(t,m,S,c/2,v*d/2,.136,c*.88,.079),v>0&&Fe(t,m,S,c+.006,0,.136,.035,d*.82);for(const S of[-1,1]){Fe(t,_,v*(h/2-.045),c/2,S*(d/2-.045),.14,c,.14),Fe(t,p,v*h/2,c/2,S*d*.235,.085,c*.92,d*.454);for(const b of[.13,.37])Fe(t,6706506,v*(h/2+.05),c/2,S*d*b,.055,c*.92,.038);for(const b of[.025,.975])Fe(t,_,0,b*c,S*d/2,h,.05*c,.075),Fe(t,6702649,v*(h/2-.04),b*c,S*(d/2-.04),.16,.055*c,.16)}Fe(t,16112295,-h*.29,c*.66,v*(d/2+.05),h*.18,c*.18,.012);for(let S=0;S<3;S++)Fe(t,_,-h*.29,c*(.7-.04*S),v*(d/2+.06),h*.15,c*.014,.012)}}if(t.children.length){const h=Ef(t);o.kind==="container"&&s<l&&(h.rotation.y=Math.PI/2);const d=new ya().setFromObject(h),g=d.getSize(new V),p=d.getCenter(new V);i.scale.set(s/g.x,c/g.y,(o.kind==="column"?s:l)/g.z),h.position.set(-p.x,-d.min.y,-p.z),i.add(h)}return i.position.set(o.x,o.z,-o.y),i}function sN(){const o=new On,t=new On,i=d0(27);for(let d=0;d<65;d++){const g=d*2.4,p=Math.SQRT2*qe+55+i()*65;tS(o,Math.sin(g)*p,Math.cos(g)*p,16+i()*22,5+i()*12,i,!0)}function s(d,g,p){const _=[12351572,13866343,10187099,15314552,12682074][Math.floor(i()*5)],m=Yl(t,new o0(p,0),_,d,p*.18,g);m.scale.set(1,.33+i()*.64,.54+i()*.3),m.rotation.y=i()*5}function l(d,g,p){for(let _=0;_<9;_++){const m=2.4*_;Ln(t,i()<.5?8749891:10656337,d+Math.cos(m)*p*.27,p*.34,g+Math.sin(m)*p*.27,.001,p*(.75+i()*.65),4,p*.16).rotation.set(Math.sin(m)*.91,0,-Math.cos(m)*.9)}}function c(d,g,p){const m=p*.082;Ln(t,6261086,d,p*.5,g,m,p,8,m*1.12),Yl(t,new Mf(m),6261086,d,p,g);for(const v of[-1,1]){const S=(v===1?.48:.29)*p,b=.21*p;mf(t,6261086,[d,S,g],[d+v*b,S+.05*p,g],m*.69),Ln(t,6261086,d+v*b,S+p*.171,g,m*.69,p*.32,8),Yl(t,new Mf(m*.69),6261086,d+v*b,S+p*.33,g)}}for(let d=0;d<720;d++){const g=(i()-.5)*93,p=32-i()*94,_=Math.abs(g)>9||p<-20,m=(_?.75:.18)*i()+.025;(_||i()<.29)&&s(g,p,m),d%4===0&&(_||i()<.39)&&l(g+.4,p,.17+i()*(_?.64:.22))}for(const[d,g,p]of[[-7.8,4.5,1.7],[8,2,1.8],[-10,-10,2.2],[5.3,-13,1.85],[-4,-9,1.1],[11,-6,2.1],[-4,7.7,.82],[7,7.2,1.2],[4,-26,2.6]])c(d,g,p),l(d+.45,g,p*.25),s(d-.35,g+.2,p*.19);for(let d=0;d<410;d++){const g=(i()*2-1)*qe,p=(i()*2-1)*qe;Math.abs(g)<46&&Math.abs(p)<48||(s(g,p,.22+i()*.82),d%5===0&&l(g+1,p,.65),d%9===0&&c(g-1.6,p,1.3+i()*1.3))}const h=Ef(t,!0);return h.scale.setScalar(.5),o.add(h),o}function Wx(o,t){const i=o==="canyon",s=document.createElement("canvas");s.width=s.height=1024;const l=s.getContext("2d"),c=d0(121);if(l.fillStyle=i?"#e9b883":o==="slalom"?"#526371":"#89949a",l.fillRect(0,0,1024,1024),i)for(let _=0;_<18e3;_++)l.fillStyle=c()<.64?"rgba(152,68,30,.13)":"rgba(255,233,196,.32)",l.fillRect(c()*1024,c()*1024,c()*4,c()*2);if(t){l.strokeStyle=i?"rgba(255,250,224,.66)":"rgba(233,251,255,.35)";for(let _=0;_<=1024;_+=128)l.lineWidth=_%512===0?2.2:1.2,l.beginPath(),l.moveTo(0,_),l.lineTo(1024,_),l.moveTo(_,0),l.lineTo(_,1024),l.stroke()}const h=new IA(s);h.wrapS=h.wrapT=gf;const d=2*qe;h.repeat.set(d/16,d/16),h.colorSpace=bi,h.anisotropy=8;const g=new pn(new sc(d,d),new Om({map:h}));g.rotation.x=-Math.PI/2,g.receiveShadow=!0;const p=new pn(new rc(qe*Math.SQRT2,1500,4,1,Math.PI/4),new Om({color:i?11172179:5398377}));return g.add(p),g}const Ga=([o,t,i])=>new V(o,i,-t),Zx=new V(0,1,0),Kx=qe*1.32/Math.tan($l.degToRad(24));function da(o){const t=new Set;o.traverse(i=>{i.geometry?.dispose(),i.material?.map&&t.add(i.material.map),i.material?.dispose()}),t.forEach(i=>i.dispose()),o.clear()}function Vl(o,t,i=!1,s=!0){const l=new L1(new un().setFromPoints(o),i?new GA({color:t,dashSize:.16,gapSize:.12,depthTest:s}):new ac({color:t,depthTest:s}));return i&&l.computeLineDistances(),l}function gr(o,t,i,s,l=1,c=Math.PI*2,h=0){const d=new pn(new rc(o-t,o,96,1,h,c),new Oo({color:s,opacity:l,transparent:!0,depthWrite:!1,side:Bi}));return d.rotation.x=-Math.PI/2,d.position.y=i,d}function rN(){const o=new On;o.add(gr(1.53,.045,0,2359246),gr(1.48,1.48,0,61106,.11));for(let t=0;t<4;t++)o.add(gr(1.64,.083,0,327618,1,.46,t*Math.PI/2-.23));return o}function oN(o){o.add(new H1(16774896,16767674,1.68));const t=new zm(16774369,2.06);return t.position.set(-19,32,11),t.castShadow=!0,t.shadow.mapSize.set(1536,1536),Object.assign(t.shadow.camera,{top:29,bottom:-28,left:-29,right:29,near:.5,far:94}),t.shadow.bias=-32e-5,t.shadow.normalBias=.019,o.add(t,t.target),t}class lN{constructor(t){this.host=t;const i=this.renderer;i.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),i.shadowMap.enabled=!0,i.shadowMap.type=d1,t.append(i.domElement,this.tagLayer),this.tagLayer.className="tags",this.scaleNote.className="mapScale hud",this.scaleNote.hidden=!0,t.append(this.scaleNote),this.largeGrid.position.y=.022,this.largeGrid.material.transparent=!0,this.largeGrid.material.depthWrite=!1,this.largeGrid.material.opacity=.3,this.largeGrid.material.fog=!1,this.boundary.renderOrder=3,this.scene.add(this.largeGrid,this.boundary);const s=i.domElement;s.addEventListener("contextmenu",c=>c.stopImmediatePropagation()),s.addEventListener("pointerdown",c=>{c.button===1&&c.preventDefault(),c.button===2&&c.stopImmediatePropagation()}),s.addEventListener("auxclick",c=>{c.button===1&&c.preventDefault()}),this.orbit=new HD(this.camera,s),this.orbit.mouseButtons.MIDDLE=_r.PAN,this.orbit.mouseButtons.RIGHT=null,this.marker.scale.setScalar(fi.modelScale),this.drop.scale.x=this.drop.scale.z=fi.modelScale,this.orbit.enableDamping=!0,this.orbit.dampingFactor=.12,this.orbit.maxPolarAngle=Math.PI*.493,this.orbit.minDistance=3,this.orbit.maxDistance=qe*3.6,this.orbit.screenSpacePanning=!1,this.orbit.zoomToCursor=!0,this.orbit.addEventListener("change",()=>this.dirty=!0),this.orbit.addEventListener("change",()=>{this.view==="overview"&&(Math.abs(this.orbit.getDistance()-Kx)>.5||this.orbit.target.length()>.1||this.orbit.getPolarAngle()>.002)&&(this.view="orbit",this.cameraMode("orbit"))}),this.orbit.addEventListener("start",()=>{this.view!=="orbit"&&this.view!=="overview"&&(this.view="orbit",this.cameraMode("orbit"))}),this.observer=new ResizeObserver(()=>{this.resize(),this.dirty=!0}),this.observer.observe(t),this.resize(),this.scene.add(this.root,this.marker,this.drop,this.route,this.planned,this.corners,this.trailObjects,this.cloud),this.drop.add(Vl([new V,new V(0,-1,0)],313757,!0),gr(.49,.055,-1,649913),gr(.43,.43,-1,126654,.36)),this.cloud.frustumCulled=!1,this.cloud.renderOrder=100,i.domElement.addEventListener("pointerdown",c=>this.down=[c.clientX,c.clientY]),i.domElement.addEventListener("pointerup",c=>{if(c.button||Math.hypot(c.clientX-this.down[0],c.clientY-this.down[1])>4)return;const h=t.getBoundingClientRect(),d=new qA;if(d.setFromCamera(new le((c.clientX-h.left)*2/h.width-1,1-(c.clientY-h.top)*2/h.height),this.camera),this.mode!=="route"){const p=this.mode==="map"?this.objects:this.vehicles,_=d.intersectObjects(p,!0)[0];if(_){let m=_.object;for(;m.parent&&m.parent!==this.root;)m=m.parent;const v=p.findIndex(S=>S===m);v>=0&&(this.mode==="sim"?this.select(v):this.edit(v));return}}if(this.mode==="sim")return;const g=d.ray.intersectPlane(new ka(Zx,0),new V);if(!g||Math.max(Math.abs(g.x),Math.abs(g.z))>qe){this.outside();return}this.edit(-1,[+g.x.toFixed(1),+(-g.z).toFixed(1)])}),this.changeView("orbit");const l=c=>{this.raf=requestAnimationFrame(l),this.orbit.update(),!(!this.dirty||!this.frame||!this.pacer.allow(c))&&(this.dirty=!1,this.render(),this.meter.drawn())};this.raf=requestAnimationFrame(l)}host;scene=new U1;renderer=new q1({antialias:!0,preserveDrawingBuffer:!0});camera=new Ii(48,1,.1,2200);orbit;sun=oN(this.scene);root=new On;tagLayer=document.createElement("div");marker=rN();drop=new On;objects=[];vehicles=[];tags=[];routeTags=[];route=new On;planned=new On;planKey="";corners=new On;trails=[];trailObjects=new On;cloud=new PA(new un,new z1({size:.095,color:65504,depthTest:!1}));clock=0;view="orbit";mode="sim";layers={grid:!0,labels:!0,trails:!0,paths:!1,shadows:!0,cloud:!1};cfg;frame;selected=0;focusObstacle=-1;outside=()=>{};largeGrid=new KA(qe*2,8,3425872,5334644);boundary=Vl([new V(-qe,.05,-qe),new V(qe,.05,-qe),new V(qe,.05,qe),new V(-qe,.05,qe),new V(-qe,.05,-qe)],1139537);scaleNote=document.createElement("span");cameraMode=t=>{};select=t=>{};edit=(t,i)=>{};pacer=new i2;meter=new a2;trailsChanged=!1;cloudChanged=!1;down=[0,0];observer;raf=0;dirty=!0;plane;resize(){const{clientWidth:t,clientHeight:i}=this.host;this.camera.aspect=t/i,this.camera.fov=$l.radToDeg(2*Math.atan(Math.tan($l.degToRad(24))*Math.max(1,1/this.camera.aspect))),this.camera.updateProjectionMatrix(),this.renderer.setSize(t,i)}zoom(t){this.camera.position.sub(this.orbit.target).multiplyScalar(t).add(this.orbit.target),this.orbit.update(),this.dirty=!0}changeView(t){this.view=t;const i=this.orbit.target;i.set(0,3.7,0),this.camera.position.set(.1,9.6,16.3),this.cfg?.terrain==="slalom"&&(i.set(0,2,0),this.camera.position.set(0,33,12)),t==="overview"&&(i.set(0,0,0),this.camera.position.set(0,Kx,.01)),t==="top"&&(i.set(0,0,-2),this.camera.position.set(0,38,-1.995)),t==="front"&&(i.set(0,4,0),this.camera.position.set(0,6,20)),t==="follow"&&(i.copy(this.vehicles[this.selected]?.position??new V),this.camera.position.copy(i).add(new V(1.8,1.8,3.6))),this.orbit.update(),this.cameraMode(t),this.dirty=!0}setScene(t){const i=this.cfg&&this.cfg.terrain===t.terrain&&JSON.stringify(this.cfg.obstacles)===JSON.stringify(t.obstacles),s=this.cfg?.terrain!==t.terrain,l=this.cfg?.algorithm!=="avoid"&&t.algorithm==="avoid";this.cfg=t,s?(this.layers.paths=t.terrain==="slalom"||t.algorithm==="avoid",this.changeView("orbit")):l&&(this.layers.paths=!0);const c=t.terrain==="canyon";if(this.tagLayer.replaceChildren(),i){for(const d of this.vehicles)this.root.remove(d);this.vehicles.length&&da(this.vehicles[0])}else{if(da(this.root),this.scene.background=new _e(c?10474482:13556963),this.scene.fog=new i0(c?16640982:14280429,c?.013:.008),this.plane=Wx(t.terrain,this.layers.grid),this.root.add(this.plane),c){this.root.add(sN());const d=new pn(new wf(1200,32,16),new va({side:ni,depthWrite:!1,vertexShader:`varying vec3 v;
      void main(){v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`varying vec3 v;
      void main(){
        vec3 d=normalize(v-cameraPosition);
        vec3 col=mix(vec3(0.96,0.89,0.74), vec3(0.24,0.62,0.96),smoothstep(-0.095,0.12,d.y));
        gl_FragColor=vec4(col,1.0);
        #include <colorspace_fragment>
      }`}));d.renderOrder=-100,this.root.add(d)}this.objects=t.obstacles.map(aN);for(const d of this.objects)this.root.add(d)}const h=$1();this.vehicles=t.drones.map(d=>{const g=h.clone();return g.position.copy(Ga(d.start)),g.rotation.y=d.yaw,g}),this.tags=t.drones.map((d,g)=>{const p=document.createElement("button");return p.textContent=d.id,p.title=d.id,p.dataset.short=d.id.slice(-2),p.className="airTag",p.onclick=()=>this.select(g),this.tagLayer.append(p),p});for(const d of this.vehicles)this.root.add(d);if(this.frame=void 0,this.routeTags=[],this.trails=t.drones.map(()=>[]),this.clock=-1,da(this.trailObjects),da(this.route),t.waypoints.forEach((d,g)=>{const p=Ga(d),_=document.createElement("button");this.tagLayer.append(_),_.className="routeTag",_.textContent=String(g+1).padStart(2,"0"),_.onclick=()=>this.edit(g),this.routeTags.push(_),this.route.add(Vl([p,new V(d[0],.01,-d[1])],16777215,!0));const m=gr(.45,.08,.03,16757814);m.position.set(d[0],.03,-d[1]),this.route.add(m)}),t.waypoints.length){const d=[t.drones[0].start,...t.waypoints].map(Ga);t.loop&&d.push(d[1]),this.route.add(Vl(d,t.terrain==="slalom"?16757307:16774863,!0,!1))}this.selectObject(-1),this.dirty=!0}selectObject(t){this.focusObstacle=t,da(this.corners);const i=this.objects[t];if(i){const s=new QA(i,524242);s.material.depthTest=!1,s.renderOrder=15,this.corners.add(s)}this.dirty=!0}setLayer(t,i){this.layers[t]=i,t==="grid"&&this.plane&&(this.root.remove(this.plane),da(this.plane),this.plane=Wx(this.cfg.terrain,i),this.root.add(this.plane)),t==="shadows"&&(this.sun.castShadow=i),this.dirty=!0}update(t){this.frame=t,this.dirty=!0;const i=JSON.stringify(t.plan);if(i!==this.planKey&&(this.planKey=i,da(this.planned),t.plan.length>1)){const s=new W1().setPositions(t.plan.flatMap(l=>Ga(l).toArray()));this.planned.add(new BD(s,new u0({color:65486,linewidth:2.5})));for(const l of t.plan.slice(1,-1)){const c=gr(.19,.085,0,65488);c.position.copy(Ga(l)),this.planned.add(c)}}t.drones.forEach((s,l)=>{const c=this.vehicles[l];if(!c)return;c.position.copy(Ga(s.position));for(const p of c.children)p.name==="rotor"&&(p.rotation.y=p.userData.spin*t.time*23);const[h,d,g]=s.rpy;c.rotation.set(h,g,-d,"YZX")}),(t.time-this.clock>=.08||t.time<this.clock)&&(this.trailsChanged=!0,this.clock=t.time,this.trails.forEach((s,l)=>{t.time||(s.length=0),s.push(this.vehicles[l].position.clone()),s.length>240&&s.shift()})),this.cloudChanged=!0}refreshGeometry(){this.trailsChanged&&(da(this.trailObjects),this.trails.forEach((i,s)=>{i.length>=2&&this.trailObjects.add(Vl(i,s===this.selected?1114049:16774631))}),this.trailsChanged=!1);const t=this.frame;if(this.cloudChanged&&this.layers.cloud&&t?.detail?.points){this.cloudChanged=!1;const i=Ga(t.detail.origin);this.cloud.geometry.dispose(),this.cloud.geometry=new un().setFromPoints(t.detail.points.map(s=>Ga(s).add(i)))}}render(){const t=this.vehicles[this.selected];if(!t)return;this.refreshGeometry(),this.view==="follow"&&(this.camera.position.add(t.position.clone().sub(this.orbit.target)),this.orbit.target.copy(t.position),this.orbit.update()),this.camera.updateMatrixWorld();const i=this.orbit.getDistance(),s=this.cfg.terrain==="canyon",l=this.scene.fog;l.density=Math.min(s?.009:.006,.31/i),this.largeGrid.visible=i>100&&this.layers.grid,this.scaleNote.hidden=i<180,this.scaleNote.textContent=`${qe*2} × ${qe*2} m`+(this.layers.grid?"  ·  50 m / 格":""),this.tagLayer.classList.toggle("distant",i>108);const c=this.orbit.target,h=Math.max(Math.abs(c.x),Math.abs(c.z))>qe-65;this.boundary.visible=i>100||h,this.boundary.material.depthTest=this.orbit.getPolarAngle()>.15;const d=Math.max(36,i*.62);this.sun.target.position.set(c.x,0,c.z),this.sun.position.set(-19,32,11).multiplyScalar(d/28).add(this.sun.target.position);const g=this.sun.shadow.camera;g.right!==d&&(Object.assign(g,{top:d,right:d,left:-d,bottom:-d,far:3.5*d}),g.updateProjectionMatrix()),this.route.visible=this.mode==="route"||this.layers.paths,this.planned.visible=this.route.visible,this.trailObjects.visible=this.layers.trails,this.corners.visible=this.mode==="map",this.cloud.visible=this.layers.cloud&&!!this.frame?.detail?.points,this.marker.visible=this.drop.visible=this.mode!=="map",this.marker.position.copy(t.position),this.marker.position.y-=.37*fi.modelScale,this.drop.position.copy(this.marker.position),this.drop.scale.y=Math.max(.01,this.marker.position.y-.025);const p=(m,v,S)=>{v.project(this.camera),m.hidden=!S||v.z>1||v.z<-1,m.style.left=(v.x+1)*50+"%",m.style.top=(1-v.y)*50+"%"};this.tagLayer.classList.toggle("compact",this.host.clientWidth<540&&i>24),this.tags.forEach((m,v)=>{m.className="airTag"+(v===this.selected?" chosen":""),p(m,this.vehicles[v].position.clone().addScaledVector(Zx,.5*fi.modelScale),this.layers.labels&&this.mode==="sim")}),this.routeTags.forEach((m,v)=>{const S=Ga(this.cfg.waypoints[v]),b=this.mode!=="route"&&this.vehicles.some(T=>T.position.distanceToSquared(S)<.81);p(m,S,this.route.visible&&this.mode!=="map"&&!b)});const _=this.host.parentElement?.querySelector(".compass");_&&(_.style.transform="rotate("+this.orbit.getAzimuthalAngle()*180/Math.PI+"deg)"),this.renderer.render(this.scene,this.camera)}dispose(){cancelAnimationFrame(this.raf),this.observer.disconnect(),this.orbit.dispose(),da(this.scene),this.sun.shadow.dispose(),this.renderer.dispose(),this.host.replaceChildren()}}function cN(o){const t=new U1,i=new q1({canvas:o,alpha:!0,antialias:!0});i.setSize(560,280,!1);const s=new l0(-1.84,1.84,.92,-.92,.01,30);s.position.set(3.4,2.27,5),s.zoom=1/fi.modelScale,s.updateProjectionMatrix(),s.lookAt(0,0,0),t.add(new H1(16777215,12835824,2.1));const l=new zm(16777215,2.7);l.position.set(4,6,-1),t.add(l);const c=new zm(9035519,3);c.position.set(-3,3,-4),t.add(c);const h=$1();return h.children.forEach(d=>{d instanceof pn&&d.material.transparent&&d.material.color.setHex(10007497)}),t.add(h),i.render(t,s),()=>{da(t),i.dispose()}}const eS={tof:RT,lidar:r1,imu:Jb,flow:Nb,alt:ib,neighbors:LT,radio:o1,rgb:ub,depth:c1,uwb:ob,vision:Tb,gps:bT,baro:i1,mag:Bb};function uN({size:o=23}){return E.jsxs("svg",{width:o,height:o,viewBox:"0 0 28 28",fill:"none",stroke:"currentColor",strokeWidth:"1.65",strokeLinecap:"round",children:[E.jsx("path",{d:"M6 6l16 16m0-16L6 22"}),E.jsx("rect",{x:"10.5",y:"9",width:"7",height:"10",rx:"2.6",fill:"currentColor"}),[6,22].map(t=>[6,22].map(i=>E.jsx("circle",{cx:t,cy:i,r:"4.3"},t+"_"+i)))]})}function nS(o,t){const i=URL.createObjectURL(o),s=document.createElement("a");s.href=i,s.download=t,s.click(),setTimeout(()=>URL.revokeObjectURL(i),3e4)}function Hm(o,t){nS(new Blob([JSON.stringify(o,null,2)],{type:"application/json"}),t+".json")}function Cs({title:o,children:t,close:i,wide:s=!1}){return E.jsx("div",{className:"veil",onMouseDown:l=>{l.target===l.currentTarget&&i()},children:E.jsxs("section",{className:"modal"+(s?" wide":""),role:"dialog","aria-label":o,children:[E.jsxs("header",{children:[E.jsx("h2",{children:o}),E.jsx("button",{className:"ico",onClick:i,title:"关闭",children:E.jsx(JT,{})})]}),t]})})}function ec({on:o,toggle:t,title:i}){return E.jsx("button",{type:"button",role:"switch","aria-label":i,"aria-checked":o,className:"switch"+(o?" on":""),onClick:t,children:E.jsx("i",{})})}function Vo({label:o,n:t,set:i,min:s=-100,max:l=100,step:c=.1,unit:h="m"}){return E.jsxs("label",{className:"num",children:[o,E.jsxs("span",{children:[E.jsx("input",{type:"number",defaultValue:+t.toFixed(3),min:s,max:l,step:c,onBlur:d=>{const g=Math.max(s,Math.min(l,+d.target.value));d.target.value=String(g),i(g)},onKeyDown:d=>{d.key==="Enter"&&(d.preventDefault(),d.currentTarget.blur())}},t),E.jsx("small",{children:h})]})]})}function p0({v:o,set:t,min:i=.4}){return E.jsx("div",{className:"fields",children:o.map((s,l)=>E.jsx(Vo,{label:"XYZ"[l],n:s,min:l===2?i:-qe,max:l===2?60:qe,set:c=>{const h=[...o];h[l]=c,t(h)}},l))})}function fN({cfg:o,d:t,save:i,close:s}){const[l,c]=re.useState({...t.sensors,vision:o.vision}),[h,d]=re.useState(!1),g=(p,_)=>c(m=>({...m,[p]:{...m[p],..._}}));return E.jsxs(Cs,{title:t.id+" · 传感器配置",close:s,wide:!0,children:[E.jsx("div",{className:"body",children:Object.keys(zo).map((p,_)=>{const m=l[p],v=eS[p],S=p==="tof"?6:4;return E.jsxs(VE.Fragment,{children:[[0,7,11].includes(_)&&E.jsx("h4",{children:_===0?"P0 · 基础感知":_===7?"P1 · 视觉与定位":"P2 · 导航与环境"}),E.jsxs("div",{className:"configRow",children:[E.jsxs("span",{className:"row",children:[E.jsx(v,{}),zo[p]]}),m.directions.length?E.jsx("div",{className:"directions",children:Object.keys(Fm).map(b=>{const T=m.directions.includes(b);return E.jsx("button",{disabled:T?m.directions.length===1:m.directions.length>=S,className:T?"sel":"",onClick:()=>g(p,{directions:T?m.directions.filter(M=>M!==b):[...m.directions,b]}),children:Fm[b]},b)})}):E.jsx("small",{children:nN[p]}),E.jsx(Vo,{n:m.hz,label:"",set:b=>g(p,{hz:Math.round(b)}),min:1,max:200,step:1,unit:"Hz"}),E.jsx(ec,{on:m.enabled,toggle:()=>g(p,{enabled:!m.enabled}),title:zo[p]})]})]},p)})}),E.jsxs("footer",{children:[E.jsxs("label",{className:"row",children:[E.jsx("input",{type:"checkbox",checked:h,onChange:p=>d(p.target.checked)}),"同步至全部无人机"]}),E.jsx("button",{className:"primary",onClick:()=>{const{vision:p,..._}=l;i({...o,vision:p,drones:o.drones.map(m=>m.id===t.id||h?{...m,sensors:_}:m)})},children:"保存并重置仿真"})]})]})}function Qx({data:o,keyName:t}){const i=re.useRef(null);return re.useEffect(()=>{const s=i.current.getContext("2d");if(t==="lidar"){s.fillStyle="#10151a",s.fillRect(0,0,320,240),s.fillStyle="#38deb5";for(const l of o)s.fillRect(l[0]*4+160,120-l[1]*4,2,2);s.fillStyle="white",s.fillRect(157,117,6,6)}else o.forEach((l,c)=>l.forEach((h,d)=>{s.fillStyle=Array.isArray(h)?"rgb("+h.join(",")+")":"hsl("+(220-h*3)+" 80% "+(h?56:5)+"%)",s.fillRect(d*10,c*10,10,10)}))},[o,t]),E.jsx("canvas",{width:320,height:240,ref:i})}function hN({id:o,name:t,data:i,close:s}){const l=i?.images||{},[c,h]=re.useState("");return E.jsxs(Cs,{title:o+" · "+zo[t],close:s,children:[E.jsxs("div",{className:"body",children:[i?.points&&E.jsx(Qx,{keyName:t,data:i.points}),i?.images&&E.jsxs(E.Fragment,{children:[E.jsx("div",{className:"directions",children:Object.keys(l).map(d=>E.jsx("button",{onClick:()=>h(d),className:d===(c||Object.keys(l)[0])?"sel":"",children:Fm[d]},d))}),E.jsx(Qx,{data:l[c]||Object.values(l)[0],keyName:t})]}),E.jsx("pre",{children:i?JSON.stringify(i,null,2).slice(0,3600):"正在读取…"})]}),E.jsxs("footer",{children:[E.jsxs("small",{children:["仿真时间 ",i?.time?.toFixed(3)," s"]}),E.jsxs("button",{className:"primary",disabled:!i,onClick:()=>Hm(i,o+"-"+t),children:[E.jsx(jl,{}),"导出数据"]})]})]})}function dN({cfg:o,src:t,save:i,close:s}){let l=1;const c=()=>"UAV-"+String(l).padStart(2,"0");for(;o.drones.some(p=>p.id===c());)l++;const[h,d]=re.useState(t??{...o.drones[0],start:[-3+3*((l-1)%3),-8-3*Math.floor((l-1)/3),5],id:c(),battery:100}),g=t?o.drones.indexOf(t):o.drones.length;return E.jsxs(Cs,{title:(t?"编辑无人机":"添加无人机")+" · "+h.id,close:s,children:[E.jsxs("div",{className:"body",children:[E.jsx("h4",{children:"初始位置"}),E.jsx(p0,{v:h.start,set:p=>d({...h,start:p})}),E.jsxs("div",{className:"fields",children:[E.jsx(Vo,{label:"偏航角",n:h.yaw*180/Math.PI,min:-360,max:360,unit:"°",set:p=>d({...h,yaw:p*Math.PI/180})}),E.jsx(Vo,{label:"初始电量",n:h.battery,min:0,unit:"%",set:p=>d({...h,battery:p})})]}),E.jsx("p",{children:"修改后将重置仿真。第一架无人机作为编队领机。"})]}),E.jsxs("footer",{children:[t?E.jsxs("button",{disabled:o.drones.length===1,className:"danger",onClick:()=>i({...o,drones:o.drones.filter(p=>p!==t)},0),children:[E.jsx(bf,{}),"移除"]}):E.jsx("small",{children:"沿用领机传感器配置"}),E.jsxs("button",{className:"primary",onClick:()=>{const p=[...o.drones];p[g]=h,i({...o,drones:p},g)},children:[E.jsx(Po,{}),"确认"]})]})]})}const Jx={box:km,column:Mb,rock:Zb,container:yb};function pN({cfg:o,choose:t,tool:i,pick:s,index:l}){return E.jsxs(E.Fragment,{children:[E.jsxs("section",{className:"pad",children:[E.jsx("h2",{children:"添加障碍物"}),E.jsx("div",{className:"toolgrid",children:Object.keys(mr).map(c=>{const h=Jx[c],{w:d,d:g,h:p}=J1[c];return E.jsxs("button",{title:d+" × "+g+" × "+p+" m",className:i===c?"picked":"",onClick:()=>s(i===c?null:c),children:[E.jsx(h,{}),mr[c]]},c)})}),E.jsxs("p",{children:["含桨机宽 ",Q1.toFixed(2)," m · 近景网格 2 m"]}),E.jsx("p",{children:i?"点击空地放置"+mr[i]:"选择一种障碍物后，点击地面放置。"})]}),E.jsxs("section",{className:"pad scroll",children:[E.jsxs("h2",{children:["障碍物列表 ",E.jsx("b",{children:o.obstacles.length})]}),o.obstacles.map((c,h)=>{const d=Jx[c.kind];return E.jsxs("button",{className:"listitem "+(l===h?"picked":""),onClick:()=>t(h),children:[E.jsx(d,{}),mr[c.kind],E.jsx("small",{children:c.id})]},c.id)})]})]})}function mN({item:o,save:t,remove:i}){const[s,l]=re.useState(o);if(!s)return E.jsxs("section",{className:"pad",children:[E.jsx("h2",{children:"障碍物属性"}),E.jsxs("p",{className:"row",children:[E.jsx(s1,{}),"请选中一个障碍物"]})]});const c=s.kind==="rock"||s.kind==="column";return E.jsxs("section",{className:"pad scroll",children:[E.jsxs("h2",{children:[mr[s.kind]," · ",s.id]}),E.jsx("h4",{children:"底面中心"}),E.jsx(p0,{min:0,v:[s.x,s.y,s.z],set:([h,d,g])=>l({...s,x:h,y:d,z:g})}),E.jsx("h4",{children:"几何尺寸"}),E.jsx("div",{className:"fields",children:["w","d","h"].filter(h=>!c||h!=="d").map(h=>E.jsx(Vo,{step:.01,label:{w:c?"直径":"宽度",h:"高度",d:"深度"}[h],min:.1,max:80,n:s[h],set:d=>l(c&&h==="w"?{...s,w:d,d}:{...s,[h]:d})},h))}),E.jsxs("p",{children:[c?"直径":"宽度","约为含桨机宽的 ",(s.w/Q1).toFixed(1)," ","倍。应用更改会重置飞行时间。"]}),E.jsxs("div",{className:"actions",children:[E.jsxs("button",{className:"danger",onClick:i,children:[E.jsx(bf,{}),"删除"]}),E.jsxs("button",{className:"primary",onClick:()=>t(s),children:[E.jsx(AT,{}),"应用更改"]})]})]})}function gN({cfg:o,index:t,select:i,add:s}){return E.jsxs("section",{className:"pad scroll",children:[E.jsxs("div",{className:"split",children:[E.jsxs("h2",{children:["任务航点 ",E.jsx("b",{children:o.waypoints.length})]}),E.jsx("button",{className:"ico",title:"添加航点",onClick:s,children:E.jsx(Xp,{})})]}),E.jsx("p",{children:"点击地面添加航点，编队以领机为基准保持初始间距。"}),o.waypoints.map((l,c)=>E.jsxs("button",{className:"listitem "+(c===t?"picked":""),onClick:()=>i(c),children:[E.jsx("strong",{children:String(c+1).padStart(2,"0")}),"航点 ",c+1,E.jsxs("small",{children:[l[2].toFixed(1)," m"]})]},c))]})}function _N({cfg:o,i:t,save:i}){const[s,l]=re.useState(o),c=s.waypoints[t];function h(d){const g=s.waypoints.slice();g.splice(t,1),g.splice(d,0,c),i({...s,waypoints:g},d)}return E.jsxs("section",{className:"pad scroll",children:[E.jsx("h2",{children:"航线设置"}),c&&E.jsxs(E.Fragment,{children:[E.jsxs("h4",{children:["航点 ",t+1," · 位置"]}),E.jsx(p0,{v:c,set:d=>l({...s,waypoints:s.waypoints.map((g,p)=>t===p?d:g)})}),E.jsxs("div",{className:"actions",children:[E.jsxs("button",{className:"sub",onClick:()=>h(t-1),disabled:t===0,children:[E.jsx(nT,{}),"上移"]}),E.jsxs("button",{className:"sub",disabled:t>=s.waypoints.length-1,onClick:()=>h(t+1),children:[E.jsx(tT,{}),"下移"]}),E.jsx("button",{className:"danger",onClick:()=>i({...s,waypoints:s.waypoints.filter((d,g)=>g!==t)},Math.max(0,t-1)),title:"删除航点",children:E.jsx(bf,{})})]})]}),E.jsx("h4",{children:s.algorithm==="avoid"?"编队避障":"编队巡航"}),E.jsx(Vo,{label:"巡航速度",n:s.cruise,unit:"m/s",set:d=>l({...s,cruise:d}),min:.1,max:10}),E.jsxs("div",{className:"split setting",children:["循环执行",E.jsx(ec,{title:"循环执行",on:s.loop,toggle:()=>l({...s,loop:!s.loop})})]}),E.jsxs("p",{children:["坐标为东、北、上方向的米数。应用后将使用",s.algorithm==="avoid"?"编队避障":"编队巡航","并重置仿真。"]}),E.jsxs("button",{className:"primary block",onClick:()=>i({...s,algorithm:s.algorithm==="avoid"?"avoid":"formation"},t),children:[E.jsx(Po,{}),"应用航线"]})]})}function vN({cfg:o,client:t,apply:i,close:s}){const[l,c]=re.useState(o.algorithm),[h,d]=re.useState(t.file),[g,p]=re.useState("");return E.jsxs(Cs,{title:"算法管理",close:s,children:[E.jsxs("div",{className:"body",children:[["formation","avoid","hover","custom"].map((_,m)=>{const v=[KT,l1,mT,Cb][m];return E.jsxs("button",{className:"choice "+(l===_?"picked":""),onClick:()=>c(_),children:[E.jsx(v,{}),E.jsxs("span",{children:[["编队巡航","编队避障","定点悬停",h?.name||"自定义 Python 算法"][m],E.jsx("small",{children:["保持队形直飞航点，不主动避障","按静态地图规划整队绕行路线，限速 3 m/s","速度指令归零，保持悬停","调用 step(state)，每秒更新 10 次"][m]})]}),l===_&&E.jsx(Po,{})]},_)}),E.jsxs("div",{className:"actions",children:[E.jsxs("label",{className:"sub",children:[E.jsx(u1,{}),"导入 .py 文件",E.jsx("input",{hidden:!0,type:"file",accept:".py",onChange:async _=>{const m=_.target.files?.[0];if(m){if(!m.name.endsWith(".py")||m.size>2e5){p("请选择小于 200 KB 的 Python 文件");return}d({code:await m.text(),name:m.name}),p(""),c("custom")}}})]}),E.jsxs("a",{className:"sub",href:"/api/example",download:!0,children:[E.jsx(jl,{}),"示例算法"]})]}),g&&E.jsx("p",{className:"red",children:g}),h&&l==="custom"&&E.jsx("pre",{children:h.code}),E.jsx("p",{children:"在浏览器中使用 Pyodide 运行，仅导入可信的单文件脚本。支持 Python 标准库。自定义算法刷新后需重新导入。"})]}),E.jsxs("footer",{children:[E.jsxs("button",{className:"sub",onClick:s,children:[E.jsx(XT,{}),"取消"]}),E.jsx("button",{className:"primary",disabled:l==="custom"&&!h,onClick:()=>{t.file=h,i({...o,algorithm:l})},children:"应用并重置仿真"})]})]})}const kp={orbit:"自由视角",top:"俯视视角",overview:"全图视角",follow:"跟随视角",front:"正面视角"},yN=[["sim","仿真视图",km],["map","地图编辑",a1],["route","任务航点",l1],["algo","算法管理",e1]];function xN(){const o=re.useRef(null);return re.useEffect(()=>cN(o.current),[]),E.jsx("div",{className:"portrait",children:E.jsx("canvas",{ref:o})})}function $x({events:o}){return E.jsx("div",{className:"logs",children:o.map((t,i)=>E.jsxs("div",{className:t.kind,children:[E.jsx("time",{children:t.time}),E.jsx("span",{children:t.text})]},i))})}function SN({d:o}){const t=[[sb,"飞行高度",o.position[2].toFixed(2),"m"],[i1,"飞行速度",Math.hypot(...o.velocity).toFixed(2),"m/s"],[_b,"航向角",((90-o.rpy[2]*180/Math.PI+3600)%360).toFixed(1),"°"],[t2,"剩余电量",Math.round(o.battery),"%"]];return E.jsxs("section",{className:"telemetry pad",children:[E.jsxs("h3",{children:[E.jsx(Vm,{}),"实时遥测"]}),E.jsx("div",{className:"metrics",children:t.map(([i,s,l,c])=>E.jsxs("div",{children:[E.jsxs("small",{children:[E.jsx(i,{}),s]}),E.jsx("strong",{children:l}),E.jsx("em",{children:c})]},s))}),E.jsxs("div",{className:"position",children:[o.position.map((i,s)=>E.jsxs("span",{children:[E.jsx("b",{children:"XYZ"[s]}),i.toFixed(2)]},s)),E.jsx("small",{children:"m"})]})]})}function MN({client:o,frame:t,chooseSpeed:i,run:s,reset:l,menu:c,toggle:h}){const d=!!t.contact||t.blocked||t.finished||!o.ready;return E.jsxs("div",{className:"control hud",children:[E.jsx("button",{title:"重置仿真",onClick:l,children:E.jsx(ST,{})}),E.jsx("button",{className:"play",onClick:s,title:o.playing?"暂停仿真":"开始仿真",disabled:d,children:o.playing?E.jsx(fT,{fill:"currentColor"}):E.jsx(_T,{fill:"currentColor"})}),E.jsx("button",{title:"单步前进",disabled:d,onClick:()=>o.step(),children:E.jsx(FT,{fill:"currentColor"})}),E.jsx("div",{className:"divider"}),E.jsxs("span",{className:"clock",title:t.time.toFixed(3)+" s",children:[iN(t.time),E.jsxs("small",{children:[".",String(Math.round(t.time*1e3)%1e3).padStart(3,"0")]})]}),E.jsxs("div",{className:"anchor",children:[E.jsxs("button",{className:"speed",onClick:()=>h("speed"),children:[o.speed,"×",E.jsx(jp,{})]}),c==="speed"&&E.jsx("div",{className:"menu above",children:[.25,.5,1,2,4].map(g=>E.jsxs("button",{onClick:()=>i(g),children:[g,"× ",g===o.speed&&E.jsx(Po,{})]},g))})]})]})}function EN({limit:o,change:t,rates:i,physicsHz:s,speed:l}){const[c,h]=re.useState(String(o.value)),d=p=>{h(String(p)),t({...o,value:p})},g=Number.isInteger(Number(c))&&Number(c)>=lf&&Number(c)<=cf;return E.jsxs(E.Fragment,{children:[E.jsx("h4",{children:"渲染与仿真"}),E.jsxs("section",{className:"ratePanel",children:[E.jsxs("div",{className:"rateReadings",children:[E.jsxs("div",{children:[E.jsxs("small",{children:[E.jsx(Vm,{}),"渲染帧率"]}),E.jsx("strong",{children:i.fps})," 帧/秒"]}),E.jsxs("div",{children:[E.jsxs("small",{children:[E.jsx(n1,{}),"仿真步频"]}),E.jsx("strong",{children:i.steps})," 步/秒"]})]}),E.jsxs("div",{className:"split setting",children:["帧率限制",E.jsx(ec,{title:"帧率限制",on:o.enabled,toggle:()=>t({...o,enabled:!o.enabled})})]}),E.jsxs("div",{className:"rateControls",children:[E.jsx("div",{className:"ratePresets",role:"group","aria-label":"常用帧率",children:[15,30,60,120].map(p=>E.jsx("button",{disabled:!o.enabled,"aria-pressed":o.enabled&&o.value===p,onClick:()=>d(p),children:p},p))}),E.jsx("label",{className:"num rateInput",children:E.jsxs("span",{children:[E.jsx("input",{"aria-label":"帧率上限",type:"number",inputMode:"numeric",min:lf,max:cf,step:1,value:c,"aria-invalid":!g,disabled:!o.enabled,onChange:p=>{const _=p.currentTarget;h(_.value),_.validity.valid&&Number.isInteger(_.valueAsNumber)&&t({...o,value:_.valueAsNumber})},onBlur:()=>h(String(o.value)),onKeyDown:p=>{p.key==="Enter"&&p.currentTarget.blur()}}),E.jsx("small",{children:"帧/秒"})]})})]}),o.enabled&&!g&&E.jsxs("small",{className:"red",role:"alert",children:["请输入 ",lf," 至 ",cf," 的整数"]}),E.jsxs("div",{className:"rateDetail",children:[E.jsx("span",{children:o.enabled?"渲染上限 "+o.value+" 帧/秒":"渲染不限帧"}),E.jsxs("span",{children:[l,"× 目标 ",s*l," 步/秒"]})]})]}),E.jsxs("p",{className:"rateHelp",children:["每个仿真秒固定推进 ",s," 步。限帧只影响三维画面，静止时按需渲染。"]})]})}function bN(){const[o]=re.useState(()=>new e2),t=re.useRef(null),i=re.useRef(null),[s,l]=re.useState(),[c,h]=re.useState(),[d,g]=re.useState("sim"),[p,_]=re.useState(0),[m,v]=re.useState(0),[S,b]=re.useState(null),[T,M]=re.useState("orbit"),[x,U]=re.useState(""),[L,R]=re.useState(""),[B,P]=re.useState(""),[z,H]=re.useState([]),[N,C]=re.useState(""),[k,Q]=re.useState(""),[lt,gt]=re.useState(!1),[,ft]=re.useState(0),[q,ot]=re.useState(n2),[J,St]=re.useState({fps:0,steps:0}),[Tt,Bt]=re.useState(""),[ie,be]=re.useState(!1);re.useEffect(()=>{if(!ie)return;const Y=window.setInterval(()=>{i.current&&!o.playing&&(i.current.dirty=!0)},200);return()=>clearInterval(Y)},[ie]);const G=re.useRef(null),dt=re.useRef(null),et=re.useRef(null),[st,wt]=re.useState("canyon"),At=i.current,Ct=Math.min(p,(s?.drones.length??1)-1),bt=s?.drones[Ct],kt=c?.drones[Ct],F=At?.layers,ze=s?.algorithm==="formation"?"编队巡航":s?.algorithm==="avoid"?"编队避障":s?.algorithm==="hover"?"定点悬停":o.file?.name??"Python";function Jt(Y,Mt="info"){H(yt=>[...yt.slice(-149),{text:Y,time:new Date().toTimeString().slice(0,8),kind:Mt}])}function Zt(Y){U(Y===x?"":Y)}function Ut(){R(""),P(""),Q("")}function ae(Y){Y!==d&&Y!=="sim"?(o.pause(),v(0),Bt("left")):Bt(""),g(Y),U(""),b(null)}function Gt(){!o.ready||c?.contact||c?.blocked||c?.finished||(o.playing?(o.pause(),Jt("仿真已暂停","warn")):(o.play(),Jt("仿真开始 · "+ze,"success")))}function ue(){s&&(o.configure(s),Jt("仿真已重置"),C("已恢复初始状态"))}function ye(Y,Mt,yt){yt!==void 0&&_(yt),o.configure(Y),Jt(Mt,"success"),Ut(),U("")}function We(){if(ie){G.current?.stop();return}try{const Y=At.renderer.domElement.captureStream(30),Mt=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(Lt=>MediaRecorder.isTypeSupported(Lt));if(!Mt)throw new Error;const yt=G.current=new MediaRecorder(Y,{mimeType:Mt,videoBitsPerSecond:8e6}),Et=[];yt.ondataavailable=Lt=>{Lt.data.size&&Et.push(Lt.data)},yt.onstop=()=>{Y.getTracks().forEach(Lt=>Lt.stop()),be(!1),Et.length?(nS(new Blob(Et,{type:"video/webm"}),"AeroSwarm-"+Date.now()+".webm"),Jt("视频已导出","success")):Q("未捕获视频帧，请重试")},yt.start(500),At.dirty=!0,be(!0),Jt("开始录制三维视图"),C("录制中 · 再次点击可停止并导出 WebM")}catch{Q("当前浏览器无法录制 WebM，请使用新版 Chrome 或 Edge。")}}re.useEffect(()=>{let Y;try{Y=i.current=new lN(t.current)}catch(yt){Q("无法启动 WebGL 2，请检查硬件加速设置。"+String(yt));return}Y.cameraMode=M,Y.outside=()=>C(`请在地图内放置，X、Y 范围为 ±${qe} m`);const Mt=window.setInterval(()=>{if(!Y.frame)return;const yt=Y.meter.sample(performance.now(),Y.frame.tick);St(Et=>Et.fps===yt.fps&&Et.steps===yt.steps?Et:yt)},1e3);return o.log=Jt,o.error=yt=>{Q(yt),Jt("操作失败","warn")},o.onStatus=()=>ft(yt=>yt+1),o.onScene=yt=>{const Et=!Y.cfg;Y.meter.reset(performance.now(),0),St({fps:0,steps:0}),Y.setScene(yt),l(yt),Et&&(Jt("已加载"+Ro[yt.terrain]),Jt("已初始化 "+yt.drones.length+" 架无人机"),Jt("传感器就绪","success"))},o.onFrame=yt=>{Y.update(yt),h(yt)},o.start(),()=>{window.clearInterval(Mt),o.close(),Y.dispose()}},[]),re.useEffect(()=>{i.current?.pacer.setLimit(q);try{localStorage.setItem(f1,JSON.stringify(q))}catch{}},[q]),re.useEffect(()=>{dt.current&&(dt.current.scrollTop=dt.current.scrollHeight)},[z]),re.useEffect(()=>{const Y=setTimeout(()=>C(""),3e3);return()=>clearTimeout(Y)},[N]),re.useEffect(()=>{!At||!s||(At.mode=d,At.selected=Ct,At.selectObject(d==="map"?m:-1),At.select=Y=>{_(Y),Y!==Ct&&Bt("")},At.edit=(Y,Mt)=>{if(Y>=0){v(Y),Bt("right"),d==="sim"&&g("route");return}if(Mt)if(d==="map"&&S){if(s.obstacles.length>=100){C("最多 100 个障碍物");return}let yt=1;for(;s.obstacles.some(Lt=>Lt.id==="OBJ-"+yt);)yt++;const Et=[...s.obstacles,{kind:S,x:Mt[0],y:Mt[1],z:0,...J1[S],id:"OBJ-"+yt}];v(Et.length-1),ye({...s,obstacles:Et},"已添加"+mr[S])}else d==="route"&&O(Mt)},At.dirty=!0)},[s,d,m,Ct,S]),re.useEffect(()=>{o.watch(bt?.id??"",B||(F?.cloud?"lidar":""))},[Ct,B,F?.cloud,s]),re.useEffect(()=>{const Y=yt=>{yt.key==="Escape"&&(Ut(),U(""),Bt(""),L||gt(!1)),yt.code==="Space"&&!L&&!B&&yt.target===document.body&&(yt.preventDefault(),Gt())},Mt=yt=>{yt.target.closest(".anchor")||U("")};return window.addEventListener("keydown",Y),window.addEventListener("mousedown",Mt),()=>{window.removeEventListener("keydown",Y),window.removeEventListener("mousedown",Mt)}});function O(Y){if(Y=Y.map(Mt=>Math.max(-qe,Math.min(Mt,qe))),!!s){if(s.waypoints.length>=60){C("最多 60 个任务航点");return}v(s.waypoints.length),ye({...s,waypoints:[...s.waypoints,[Y[0],Y[1],s.waypoints.at(-1)?.[2]??5]]},"已添加任务航点")}}function w(Y){if(At){if(Y==="cloud"&&!At.layers.cloud&&!bt?.sensors.lidar.enabled){C("请先启用 3D 激光雷达");return}At.setLayer(Y,!At.layers[Y]),ft(Mt=>Mt+1)}}function it(Y){At?.changeView(Y),U("")}const ht=s&&c&&bt&&kt&&At,xt=bt&&s?{...bt.sensors,vision:s.vision}:{},pt=Object.keys(zo).filter(Y=>xt[Y]?.enabled),Xt=o.ready?c?.contact?"发生碰撞":c?.blocked?"无安全通路":c?.finished?"任务完成":o.playing?"运行中":c?.time?"已暂停":"就绪":"连接中";return E.jsxs("div",{className:"app "+(lt?"full ":"")+(Tt?"show-"+Tt:""),children:[E.jsxs("header",{className:"top",children:[E.jsxs("div",{className:"brand",children:[E.jsx("img",{width:"36",src:"/mark.svg"}),E.jsx("span",{children:"AeroSwarm"})]}),E.jsx("nav",{children:yN.map(([Y,Mt,yt])=>E.jsxs("button",{className:d===Y?"active":"",onClick:()=>Y==="algo"?R("algo"):ae(Y),children:[E.jsx(yt,{}),Mt]},Y))}),E.jsxs("div",{className:"rightTools",children:[E.jsxs("span",{className:"connection "+(o.ready?"":"off"),children:[E.jsx("i",{}),o.ready?"已连接":"未连接"]}),E.jsxs("button",{className:"record "+(ie?"recording":""),onClick:We,title:ie?"停止并导出视频":"录制视频",disabled:!ht,children:[ie?E.jsx(IT,{fill:"currentColor"}):E.jsx(WT,{}),E.jsx("span",{children:ie?"停止导出":"录制视频"})]}),E.jsx("button",{className:"ico",title:"仿真设置",onClick:()=>R("settings"),children:E.jsx(NT,{})})]})]}),E.jsxs("div",{className:"layout",children:[Tt&&E.jsx("div",{className:"backdrop",onClick:()=>Bt("")}),E.jsxs("aside",{className:"left",ref:et,children:[ht&&d==="sim"&&E.jsxs(E.Fragment,{children:[E.jsxs("section",{className:"fleet",children:[E.jsxs("div",{className:"split",children:[E.jsxs("h2",{children:["无人机集群 ",E.jsx("b",{children:s.drones.length})]}),E.jsx("button",{title:"添加无人机",disabled:s.drones.length>=24,className:"ico plus",onClick:()=>R("add"),children:E.jsx(Xp,{})})]}),E.jsx("div",{className:"drones",children:c.drones.map((Y,Mt)=>E.jsxs("button",{className:"drone "+(Mt===Ct?"active":""),onClick:()=>{_(Mt),Bt("")},onDoubleClick:()=>R("edit"),children:[E.jsx(uN,{}),E.jsx("strong",{children:Y.id}),E.jsx("span",{className:"bars",title:xt&&s.drones[Mt].sensors.radio.enabled?"无线通信已启用":"无线通信已关闭",children:[1,2,3,4].map(yt=>E.jsx("i",{style:{height:2+yt*2.6,opacity:s.drones[Mt].sensors.radio.enabled?1:.2}},yt))}),E.jsx("span",{className:"power",children:E.jsx("i",{style:{width:Y.battery+"%"}})}),E.jsxs("span",{className:"percent",children:[Math.round(Y.battery),"%"]})]},Y.id))})]}),E.jsxs("section",{className:"pad algorithm",children:[E.jsx("h3",{children:"当前算法"}),E.jsxs("button",{onClick:()=>R("algo"),children:[E.jsx("span",{className:"fileicon",children:E.jsx(e1,{})}),E.jsx("span",{children:ze}),E.jsx(pb,{})]})]}),E.jsxs("section",{className:"events",children:[E.jsxs("div",{className:"split",children:[E.jsxs("h3",{children:[E.jsx(GT,{}),"事件日志"]}),E.jsx("button",{className:"ico",title:"展开日志",onClick:()=>R("logs"),children:E.jsx(wb,{})})]}),E.jsx("div",{ref:dt,className:"logScroll",children:E.jsx($x,{events:z})})]})]}),ht&&d==="map"&&E.jsx(pN,{cfg:s,index:m,choose:v,pick:b,tool:S}),ht&&d==="route"&&E.jsx(gN,{cfg:s,index:m,select:v,add:()=>O([0,Number((s.waypoints.at(-1)?.[1]??0)+2)])})]}),E.jsxs("main",{className:"viewport",children:[E.jsx("div",{className:"viewport3d "+(d==="route"||d==="map"&&S?"placing":""),ref:t}),ht?E.jsxs(E.Fragment,{children:[E.jsxs("div",{className:"hudTop",children:[E.jsx("button",{className:"hud mobile",title:"打开左栏",onClick:()=>Bt("left"),children:E.jsx(oT,{})}),E.jsxs("div",{className:"anchor",children:[E.jsxs("button",{className:"hud",onClick:()=>Zt("map"),children:[E.jsx(a1,{}),Ro[s.terrain],E.jsx(jp,{})]}),x==="map"&&E.jsx("div",{className:"menu",children:Object.keys(Ro).map(Y=>E.jsxs("button",{onClick:()=>{wt(Y),U(""),R("terrain")},children:[Ro[Y],Y===s.terrain&&E.jsx(Po,{})]},Y))})]}),E.jsx("div",{className:"spacer"}),E.jsxs("div",{className:"anchor",children:[E.jsxs("button",{className:"hud",onClick:()=>Zt("cam"),title:"切换视角",children:[E.jsx(km,{}),E.jsx("span",{children:kp[T]}),E.jsx(jp,{})]}),x==="cam"&&E.jsx("div",{className:"menu end",children:Object.keys(kp).map(Y=>E.jsxs("button",{onClick:()=>it(Y),children:[kp[Y],Y===T&&E.jsx(Po,{})]},Y))})]}),E.jsxs("div",{className:"anchor",children:[E.jsx("button",{className:"hud",title:"显示图层",onClick:()=>Zt("layer"),children:E.jsx(Ob,{})}),x==="layer"&&E.jsx("div",{className:"menu end",children:Object.keys(Co).map(Y=>E.jsxs("div",{className:"split",children:[Co[Y],E.jsx(ec,{title:Co[Y],on:At.layers[Y],toggle:()=>w(Y)})]},Y))})]}),E.jsx("button",{className:"hud maximize",title:lt?"退出全屏":"全屏视图",onClick:()=>gt(!lt),children:lt?E.jsx(Xb,{}):E.jsx(kb,{})}),E.jsx("button",{className:"hud mobile",title:"打开右栏",onClick:()=>Bt("right"),children:E.jsx(cT,{})})]}),d!=="sim"&&E.jsxs("div",{className:"editHint hud",children:[d==="map"?S?"点击地面放置"+mr[S]:"选择障碍物进行编辑":"点击地面添加航点",E.jsx("button",{onClick:()=>ae("sim"),children:"完成"})]}),s.terrain==="slalom"&&d==="sim"&&(s.algorithm==="avoid"||s.algorithm==="formation")&&E.jsxs("div",{className:"trial hud",role:"group","aria-label":"避障对照",children:[E.jsxs("button",{"aria-pressed":s.algorithm==="avoid",onClick:()=>ye({...s,algorithm:"avoid"},"已重置 · 编队避障"),children:[E.jsx("i",{}),"编队避障"]}),E.jsxs("button",{"aria-pressed":s.algorithm==="formation",onClick:()=>ye({...s,algorithm:"formation"},"已重置 · 直飞对照"),children:[E.jsx("i",{}),"直飞对照"]})]}),c.blocked&&d==="sim"&&E.jsxs("div",{className:"warning",children:[E.jsx(Ny,{})," 无安全通路，请调整障碍物或航点"]}),c.contact&&E.jsxs("div",{className:"warning",children:[E.jsx(Ny,{}),c.contact.join(" · ")," 发生碰撞，仿真已停止"]}),E.jsxs("div",{className:"cameraBar",children:[E.jsxs("div",{className:"hud",children:[E.jsx("button",{title:"放大",onClick:()=>At.zoom(.8),children:E.jsx(Xp,{})}),E.jsx("button",{title:"缩小",onClick:()=>At.zoom(1.25),children:E.jsx(Yb,{})})]}),E.jsx("button",{className:"hud",title:`全图视角 · ${qe*2} × ${qe*2} m`,onClick:()=>it("overview"),children:E.jsx(Hb,{})}),E.jsx("button",{className:"hud",title:"重置视角",onClick:()=>it("orbit"),children:E.jsx(c1,{})})]}),E.jsx("button",{className:"compassOuter",title:"朝北",onClick:()=>it("orbit"),children:E.jsxs("div",{className:"compass",children:[E.jsx("b",{children:"N"}),E.jsx("i",{})]})}),E.jsx(MN,{client:o,frame:c,menu:x,toggle:Zt,run:Gt,reset:ue,chooseSpeed:Y=>{o.speed=Y,U("")}}),N&&E.jsx("div",{className:"toast",children:N})]}):E.jsx("div",{className:"loading",children:k||"正在初始化三维仿真…"})]}),E.jsxs("aside",{className:"right",children:[ht&&d==="sim"&&E.jsxs(E.Fragment,{children:[E.jsxs("section",{className:"profile",children:[E.jsxs("div",{className:"split",children:[E.jsxs("h2",{children:[kt.id,E.jsxs("span",{className:"badge "+(c.contact?.includes(kt.id)?"hit":""),children:[E.jsx("i",{}),c.contact?.includes(kt.id)?"碰撞":o.playing?"飞行中":"在线"]})]}),E.jsxs("div",{className:"row",children:[E.jsx("button",{title:"编辑无人机",className:"ico",onClick:()=>R("edit"),children:E.jsx(dT,{})}),E.jsx("button",{title:"跟随无人机",className:"ico",onClick:()=>it("follow"),children:E.jsx(Pb,{})})]})]}),E.jsx(xN,{})]}),E.jsx(SN,{d:kt}),E.jsxs("section",{className:"sensorList pad",children:[E.jsxs("div",{className:"split",children:[E.jsxs("h3",{children:[E.jsx(o1,{}),"机载传感器 ",E.jsx("b",{children:pt.length})]}),E.jsxs("button",{className:"config",title:"配置传感器",onClick:()=>R("sensors"),children:[E.jsx(zT,{}),"配置"]})]}),pt.map(Y=>{const Mt=eS[Y];return E.jsxs("button",{className:"sensor",onClick:()=>P(Y),children:[E.jsx(Mt,{}),zo[Y],E.jsxs("small",{children:[xt[Y].hz," Hz"]}),E.jsx("i",{})]},Y)}),!pt.length&&E.jsx("p",{children:"暂无启用的传感器"})]})]}),ht&&d==="map"&&E.jsx(mN,{item:s.obstacles[m],save:Y=>ye({...s,obstacles:s.obstacles.map((Mt,yt)=>m===yt?Y:Mt)},"已更新障碍物"),remove:()=>{ye({...s,obstacles:s.obstacles.filter((Y,Mt)=>m!==Mt)},"已移除障碍物"),v(Math.max(0,m-1))}},JSON.stringify(s.obstacles[m])),ht&&d==="route"&&E.jsx(_N,{i:m,cfg:s,save:(Y,Mt)=>{ye(Y,"已更新任务航线"),v(Mt)}},m+"-"+JSON.stringify(s.waypoints))]})]}),E.jsxs("footer",{className:"status",children:[E.jsxs("span",{className:c?.contact?"red":"mint",children:[E.jsx("i",{}),Xt]}),E.jsxs("button",{className:"rateStatus",title:"仿真实测 / 目标步频",onClick:()=>R("settings"),disabled:!ht,children:[E.jsx(n1,{}),E.jsx("em",{children:"仿真"}),E.jsxs("strong",{children:[J.steps," / ",c?c.physicsHz*o.speed:"—"," 步/秒"]})]}),E.jsxs("button",{className:"rateStatus",title:"渲染实测 / 帧率上限",onClick:()=>R("settings"),disabled:!ht,children:[E.jsx(Vm,{}),E.jsx("em",{children:"渲染"}),E.jsxs("strong",{children:[J.fps,q.enabled?" / "+q.value:""," 帧/秒",q.enabled?"":" · 不限"]})]}),E.jsx("div",{className:"spacer"}),E.jsxs("span",{children:[E.jsx(s1,{}),"左键旋转"]}),E.jsxs("span",{children:[E.jsx(aT,{}),"中键平移"]}),E.jsxs("span",{children:[E.jsx(r1,{}),"滚轮缩放"]})]}),ht&&E.jsxs(E.Fragment,{children:[L==="logs"&&E.jsxs(Cs,{title:"事件日志",close:Ut,children:[E.jsx("div",{className:"body",children:E.jsx($x,{events:z})}),E.jsxs("footer",{children:[E.jsxs("button",{className:"danger",onClick:()=>H([]),children:[E.jsx(bf,{}),"清空"]}),E.jsxs("button",{className:"sub",onClick:()=>Hm(z,"events"),children:[E.jsx(jl,{}),"导出日志"]})]})]}),L==="sensors"&&E.jsx(fN,{cfg:s,d:bt,save:Y=>ye(Y,"已更新传感器配置"),close:Ut}),(L==="add"||L==="edit")&&E.jsx(dN,{cfg:s,src:L==="edit"?bt:void 0,save:(Y,Mt)=>ye(Y,"已更新无人机集群",Mt),close:Ut}),L==="algo"&&E.jsx(vN,{client:o,cfg:s,apply:Y=>ye(Y,"算法已更新"),close:Ut}),B&&E.jsx(hN,{id:kt.id,name:B,data:c.detail,close:Ut}),L==="terrain"&&E.jsxs(Cs,{title:"切换场景",close:Ut,children:[E.jsxs("div",{className:"body",children:[st==="slalom"&&E.jsx("p",{children:"三架无人机保持队形，前往 18 米外的唯一航点。青色线为规划路线，橙色虚线为直飞路线。切换对照模式后，按播放观察结果。"}),E.jsxs("p",{children:["加载「",Ro[st],"」默认配置将替换当前地图、集群和任务。可先在设置中导出场景。"]})]}),E.jsxs("footer",{children:[E.jsx("button",{className:"sub",onClick:Ut,children:"取消"}),E.jsx("button",{className:"primary",onClick:async()=>{const Y=await fetch("/api/demo/"+st).then(Mt=>Mt.json());v(0),st==="slalom"&&(ae("sim"),At.setLayer("paths",!0)),ye(Y,"已加载"+Ro[st],0),it("orbit")},children:"加载场景"})]})]}),L==="settings"&&E.jsxs(Cs,{title:"仿真设置",close:Ut,children:[E.jsxs("div",{className:"body",children:[E.jsx(EN,{limit:q,change:ot,rates:J,physicsHz:c.physicsHz,speed:o.speed}),E.jsx("h4",{children:"场景配置"}),E.jsx("p",{children:"场景、无人机、传感器和航点自动保存在当前浏览器。导入将替换当前配置，Python 文件需单独导入。"}),E.jsxs("div",{className:"actions",children:[E.jsxs("button",{className:"sub",onClick:()=>Hm({...s,algorithm:s.algorithm==="custom"?"hover":s.algorithm},"AeroSwarm"),children:[E.jsx(jl,{}),"导出场景"]}),E.jsxs("label",{className:"sub",children:[E.jsx(u1,{}),"导入场景",E.jsx("input",{type:"file",hidden:!0,accept:".json",onChange:async Y=>{const Mt=Y.target.files?.[0];if(Mt)try{const yt=JSON.parse(await Mt.text());if(!yt||yt.algorithm==="custom")throw Error();v(0),ye(yt,"已请求加载场景",0)}catch{Q("请导入有效的场景 JSON 文件。")}}})]})]}),E.jsx("h4",{children:"图层显示"}),Object.keys(Co).map(Y=>E.jsxs("div",{className:"split setting",children:[Co[Y],E.jsx(ec,{title:Co[Y],on:At.layers[Y],toggle:()=>w(Y)})]},Y))]}),E.jsxs("footer",{children:[E.jsx("small",{children:"AeroSwarm v1.0"}),E.jsxs("a",{className:"sub",href:"/api/download",download:!0,children:[E.jsx(jl,{}),"下载项目源码"]})]})]})]}),k&&E.jsx(Cs,{title:"操作失败",close:Ut,children:E.jsx("div",{className:"body",children:E.jsx("pre",{children:k})})})]})}ZE.createRoot(document.getElementById("root")).render(E.jsx(bN,{}));
