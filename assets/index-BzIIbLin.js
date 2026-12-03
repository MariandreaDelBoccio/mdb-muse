var lE=Object.defineProperty;var uE=(o,t,i)=>t in o?lE(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i;var re=(o,t,i)=>uE(o,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var dd={exports:{}},ul={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y_;function cE(){if(y_)return ul;y_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return ul.Fragment=t,ul.jsx=i,ul.jsxs=i,ul}var M_;function fE(){return M_||(M_=1,dd.exports=cE()),dd.exports}var _t=fE(),pd={exports:{}},ue={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E_;function hE(){if(E_)return ue;E_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),g=Symbol.for("react.view_transition"),y=Symbol.iterator;function b(F){return F===null||typeof F!="object"?null:(F=y&&F[y]||F["@@iterator"],typeof F=="function"?F:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function U(F,mt,Rt){this.props=F,this.context=mt,this.refs=S,this.updater=Rt||w}U.prototype.isReactComponent={},U.prototype.setState=function(F,mt){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,mt,"setState")},U.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function B(){}B.prototype=U.prototype;function R(F,mt,Rt){this.props=F,this.context=mt,this.refs=S,this.updater=Rt||w}var N=R.prototype=new B;N.constructor=R,M(N,U.prototype),N.isPureReactComponent=!0;var D=Array.isArray;function O(){}var T={H:null,A:null,T:null,S:null},L=Object.prototype.hasOwnProperty;function I(F,mt,Rt){var J=Rt.ref;return{$$typeof:o,type:F,key:mt,ref:J!==void 0?J:null,props:Rt}}function G(F,mt){return I(F.type,mt,F.props)}function W(F){return typeof F=="object"&&F!==null&&F.$$typeof===o}function nt(F){var mt={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Rt){return mt[Rt]})}var Z=/\/+/g;function tt(F,mt){return typeof F=="object"&&F!==null&&F.key!=null?nt(""+F.key):mt.toString(36)}function Y(F){switch(F.status){case"fulfilled":return F.value;case"rejected":throw F.reason;default:switch(typeof F.status=="string"?F.then(O,O):(F.status="pending",F.then(function(mt){F.status==="pending"&&(F.status="fulfilled",F.value=mt)},function(mt){F.status==="pending"&&(F.status="rejected",F.reason=mt)})),F.status){case"fulfilled":return F.value;case"rejected":throw F.reason}}throw F}function Q(F,mt,Rt,J,ht){var bt=typeof F;(bt==="undefined"||bt==="boolean")&&(F=null);var zt=!1;if(F===null)zt=!0;else switch(bt){case"bigint":case"string":case"number":zt=!0;break;case"object":switch(F.$$typeof){case o:case t:zt=!0;break;case x:return zt=F._init,Q(zt(F._payload),mt,Rt,J,ht)}}if(zt)return ht=ht(F),zt=J===""?"."+tt(F,0):J,D(ht)?(Rt="",zt!=null&&(Rt=zt.replace(Z,"$&/")+"/"),Q(ht,mt,Rt,"",function(Xe){return Xe})):ht!=null&&(W(ht)&&(ht=G(ht,Rt+(ht.key==null||F&&F.key===ht.key?"":(""+ht.key).replace(Z,"$&/")+"/")+zt)),mt.push(ht)),1;zt=0;var vt=J===""?".":J+":";if(D(F))for(var Ct=0;Ct<F.length;Ct++)J=F[Ct],bt=vt+tt(J,Ct),zt+=Q(J,mt,Rt,bt,ht);else if(Ct=b(F),typeof Ct=="function")for(F=Ct.call(F),Ct=0;!(J=F.next()).done;)J=J.value,bt=vt+tt(J,Ct++),zt+=Q(J,mt,Rt,bt,ht);else if(bt==="object"){if(typeof F.then=="function")return Q(Y(F),mt,Rt,J,ht);throw mt=String(F),Error("Objects are not valid as a React child (found: "+(mt==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":mt)+"). If you meant to render a collection of children, use an array instead.")}return zt}function ft(F,mt,Rt){if(F==null)return F;var J=[],ht=0;return Q(F,J,"","",function(bt){return mt.call(Rt,bt,ht++)}),J}function lt(F){if(F._status===-1){var mt=F._result,Rt=mt();Rt.then(function(J){(F._status===0||F._status===-1)&&(F._status=1,F._result=J,Rt.status===void 0&&(Rt.status="fulfilled",Rt.value=J))},function(J){(F._status===0||F._status===-1)&&(F._status=2,F._result=J,Rt.status===void 0&&(Rt.status="rejected",Rt.reason=J))}),F._status===-1&&(F._status=0,F._result=Rt)}if(F._status===1)return F._result.default;throw F._result}var dt=typeof reportError=="function"?reportError:function(F){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var mt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof F=="object"&&F!==null&&typeof F.message=="string"?String(F.message):String(F),error:F});if(!window.dispatchEvent(mt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",F);return}console.error(F)};function Et(F){var mt=T.T,Rt={};Rt.types=mt!==null?mt.types:null,T.T=Rt;try{var J=F(),ht=T.S;ht!==null&&ht(Rt,J),typeof J=="object"&&J!==null&&typeof J.then=="function"&&J.then(O,dt)}catch(bt){dt(bt)}finally{mt!==null&&Rt.types!==null&&(mt.types=Rt.types),T.T=mt}}function Jt(F){var mt=T.T;if(mt!==null){var Rt=mt.types;Rt===null?mt.types=[F]:Rt.indexOf(F)===-1&&Rt.push(F)}else Et(Jt.bind(null,F))}var Zt={map:ft,forEach:function(F,mt,Rt){ft(F,function(){mt.apply(this,arguments)},Rt)},count:function(F){var mt=0;return ft(F,function(){mt++}),mt},toArray:function(F){return ft(F,function(mt){return mt})||[]},only:function(F){if(!W(F))throw Error("React.Children.only expected to receive a single React element child.");return F}};return ue.Activity=v,ue.Children=Zt,ue.Component=U,ue.Fragment=i,ue.Profiler=l,ue.PureComponent=R,ue.StrictMode=s,ue.Suspense=p,ue.ViewTransition=g,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,ue.__COMPILER_RUNTIME={__proto__:null,c:function(F){return T.H.useMemoCache(F)}},ue.addTransitionType=Jt,ue.cache=function(F){return function(){return F.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(F,mt,Rt){if(F==null)throw Error("The argument must be a React element, but you passed "+F+".");var J=M({},F.props),ht=F.key;if(mt!=null)for(bt in mt.key!==void 0&&(ht=""+mt.key),mt)!L.call(mt,bt)||bt==="key"||bt==="__self"||bt==="__source"||bt==="ref"&&mt.ref===void 0||(J[bt]=mt[bt]);var bt=arguments.length-2;if(bt===1)J.children=Rt;else if(1<bt){for(var zt=Array(bt),vt=0;vt<bt;vt++)zt[vt]=arguments[vt+2];J.children=zt}return I(F.type,ht,J)},ue.createContext=function(F){return F={$$typeof:h,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null},F.Provider=F,F.Consumer={$$typeof:c,_context:F},F},ue.createElement=function(F,mt,Rt){var J,ht={},bt=null;if(mt!=null)for(J in mt.key!==void 0&&(bt=""+mt.key),mt)L.call(mt,J)&&J!=="key"&&J!=="__self"&&J!=="__source"&&(ht[J]=mt[J]);var zt=arguments.length-2;if(zt===1)ht.children=Rt;else if(1<zt){for(var vt=Array(zt),Ct=0;Ct<zt;Ct++)vt[Ct]=arguments[Ct+2];ht.children=vt}if(F&&F.defaultProps)for(J in zt=F.defaultProps,zt)ht[J]===void 0&&(ht[J]=zt[J]);return I(F,bt,ht)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(F){return{$$typeof:d,render:F}},ue.isValidElement=W,ue.lazy=function(F){return{$$typeof:x,_payload:{_status:-1,_result:F},_init:lt}},ue.memo=function(F,mt){return{$$typeof:m,type:F,compare:mt===void 0?null:mt}},ue.startTransition=Et,ue.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},ue.use=function(F){return T.H.use(F)},ue.useActionState=function(F,mt,Rt){return T.H.useActionState(F,mt,Rt)},ue.useCallback=function(F,mt){return T.H.useCallback(F,mt)},ue.useContext=function(F){return T.H.useContext(F)},ue.useDebugValue=function(){},ue.useDeferredValue=function(F,mt){return T.H.useDeferredValue(F,mt)},ue.useEffect=function(F,mt){return T.H.useEffect(F,mt)},ue.useEffectEvent=function(F){return T.H.useEffectEvent(F)},ue.useId=function(){return T.H.useId()},ue.useImperativeHandle=function(F,mt,Rt){return T.H.useImperativeHandle(F,mt,Rt)},ue.useInsertionEffect=function(F,mt){return T.H.useInsertionEffect(F,mt)},ue.useLayoutEffect=function(F,mt){return T.H.useLayoutEffect(F,mt)},ue.useMemo=function(F,mt){return T.H.useMemo(F,mt)},ue.useOptimistic=function(F,mt){return T.H.useOptimistic(F,mt)},ue.useReducer=function(F,mt,Rt){return T.H.useReducer(F,mt,Rt)},ue.useRef=function(F){return T.H.useRef(F)},ue.useState=function(F){return T.H.useState(F)},ue.useSyncExternalStore=function(F,mt,Rt){return T.H.useSyncExternalStore(F,mt,Rt)},ue.useTransition=function(){return T.H.useTransition()},ue.version="19.3.0",ue}var T_;function qp(){return T_||(T_=1,pd.exports=hE()),pd.exports}var Pe=qp(),md={exports:{}},cl={},gd={exports:{}},vd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var b_;function dE(){return b_||(b_=1,(function(o){function t(Y,Q){var ft=Y.length;Y.push(Q);t:for(;0<ft;){var lt=ft-1>>>1,dt=Y[lt];if(0<l(dt,Q))Y[lt]=Q,Y[ft]=dt,ft=lt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var Q=Y[0],ft=Y.pop();if(ft!==Q){Y[0]=ft;t:for(var lt=0,dt=Y.length,Et=dt>>>1;lt<Et;){var Jt=2*(lt+1)-1,Zt=Y[Jt],F=Jt+1,mt=Y[F];if(0>l(Zt,ft))F<dt&&0>l(mt,Zt)?(Y[lt]=mt,Y[F]=ft,lt=F):(Y[lt]=Zt,Y[Jt]=ft,lt=Jt);else if(F<dt&&0>l(mt,ft))Y[lt]=mt,Y[F]=ft,lt=F;else break t}}return Q}function l(Y,Q){var ft=Y.sortIndex-Q.sortIndex;return ft!==0?ft:Y.id-Q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],x=1,v=null,g=3,y=!1,b=!1,w=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function R(Y){for(var Q=i(m);Q!==null;){if(Q.callback===null)s(m);else if(Q.startTime<=Y)s(m),Q.sortIndex=Q.expirationTime,t(p,Q);else break;Q=i(m)}}function N(Y){if(w=!1,R(Y),!b)if(i(p)!==null)b=!0,D||(D=!0,W());else{var Q=i(m);Q!==null&&tt(N,Q.startTime-Y)}}var D=!1,O=-1,T=5,L=-1;function I(){return M?!0:!(o.unstable_now()-L<T)}function G(){if(M=!1,D){var Y=o.unstable_now();L=Y;var Q=!0;try{t:{b=!1,w&&(w=!1,U(O),O=-1),y=!0;var ft=g;try{e:{for(R(Y),v=i(p);v!==null&&!(v.expirationTime>Y&&I());){var lt=v.callback;if(typeof lt=="function"){v.callback=null,g=v.priorityLevel;var dt=lt(v.expirationTime<=Y);if(Y=o.unstable_now(),typeof dt=="function"){v.callback=dt,R(Y),Q=!0;break e}v===i(p)&&s(p),R(Y)}else s(p);v=i(p)}if(v!==null)Q=!0;else{var Et=i(m);Et!==null&&tt(N,Et.startTime-Y),Q=!1}}break t}finally{v=null,g=ft,y=!1}Q=void 0}}finally{Q?W():D=!1}}}var W;if(typeof B=="function")W=function(){B(G)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,Z=nt.port2;nt.port1.onmessage=G,W=function(){Z.postMessage(null)}}else W=function(){S(G,0)};function tt(Y,Q){O=S(function(){Y(o.unstable_now())},Q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return g},o.unstable_next=function(Y){switch(g){case 1:case 2:case 3:var Q=3;break;default:Q=g}var ft=g;g=Q;try{return Y()}finally{g=ft}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(Y,Q){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var ft=g;g=Y;try{return Q()}finally{g=ft}},o.unstable_scheduleCallback=function(Y,Q,ft){var lt=o.unstable_now();switch(typeof ft=="object"&&ft!==null?(ft=ft.delay,ft=typeof ft=="number"&&0<ft?lt+ft:lt):ft=lt,Y){case 1:var dt=-1;break;case 2:dt=250;break;case 5:dt=1073741823;break;case 4:dt=1e4;break;default:dt=5e3}return dt=ft+dt,Y={id:x++,callback:Q,priorityLevel:Y,startTime:ft,expirationTime:dt,sortIndex:-1},ft>lt?(Y.sortIndex=ft,t(m,Y),i(p)===null&&Y===i(m)&&(w?(U(O),O=-1):w=!0,tt(N,ft-lt))):(Y.sortIndex=dt,t(p,Y),b||y||(b=!0,D||(D=!0,W()))),Y},o.unstable_shouldYield=I,o.unstable_wrapCallback=function(Y){var Q=g;return function(){var ft=g;g=Q;try{return Y.apply(this,arguments)}finally{g=ft}}}})(vd)),vd}var A_;function pE(){return A_||(A_=1,gd.exports=dE()),gd.exports}var _d={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R_;function mE(){if(R_)return On;R_=1;var o=qp();function t(x){var v="https://react.dev/errors/"+x;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)v+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+x+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(x,v,g){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:x,containerInfo:v,implementation:g}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(x,v){if(x==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(x){return{$$typeof:c,_reason:x}},On.createPortal=function(x,v){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(t(299));return d(x,v,null,g)},On.flushSync=function(x){var v=p.T,g=s.p;try{if(p.T=null,s.p=2,x)return x()}finally{p.T=v,s.p=g,s.d.f()}},On.preconnect=function(x,v){typeof x=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,s.d.C(x,v))},On.prefetchDNS=function(x){typeof x=="string"&&s.d.D(x)},On.preinit=function(x,v){if(typeof x=="string"&&v&&typeof v.as=="string"){var g=v.as,y=m(g,v.crossOrigin),b=typeof v.integrity=="string"?v.integrity:void 0,w=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;g==="style"?s.d.S(x,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:y,integrity:b,fetchPriority:w}):g==="script"&&s.d.X(x,{crossOrigin:y,integrity:b,fetchPriority:w,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},On.preinitModule=function(x,v){if(typeof x=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var g=m(v.as,v.crossOrigin);s.d.M(x,{crossOrigin:g,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&s.d.M(x)},On.preload=function(x,v){if(typeof x=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var g=v.as,y=m(g,v.crossOrigin);s.d.L(x,g,{crossOrigin:y,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},On.preloadModule=function(x,v){if(typeof x=="string")if(v){var g=m(v.as,v.crossOrigin);s.d.m(x,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:g,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else s.d.m(x)},On.requestFormReset=function(x){s.d.r(x)},On.unstable_batchedUpdates=function(x,v){return x(v)},On.useFormState=function(x,v,g){return p.H.useFormState(x,v,g)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.0",On}var C_;function gE(){if(C_)return _d.exports;C_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),_d.exports=mE(),_d.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w_;function vE(){if(w_)return cl;w_=1;var o=pE(),t=qp(),i=gE();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,C=u.child;C;){if(C===a){_=!0,a=u,r=f;break}if(C===r){_=!0,r=u,a=f;break}C=C.sibling}if(!_){for(C=f.child;C;){if(C===a){_=!0,a=f,r=u;break}if(C===r){_=!0,r=f,a=u;break}C=C.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function x(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=x(e),n!==null)return n;e=e.sibling}return null}function v(e,n,a,r,u,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,u,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&v(e.child,n,a,r,u,f))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function y(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function b(e){var n=[null,null],a=g(e);return a===null||w(n,e,a.child,{foundSelf:!1}),n}function w(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&w(e,n,a.child,r))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,U=null;function B(e,n,a){return e===a?!0:e===n?(S=e,!0):!1}function R(e,n,a){return e===a?(U=e,!1):e===n?(U!==null&&(S=e),!0):!1}function N(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function D(e,n,a){for(var r=0,u=e;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)e=a(e),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var O=Object.assign,T=Symbol.for("react.element"),L=Symbol.for("react.transitional.element"),I=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),nt=Symbol.for("react.profiler"),Z=Symbol.for("react.consumer"),tt=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),ft=Symbol.for("react.suspense_list"),lt=Symbol.for("react.memo"),dt=Symbol.for("react.lazy"),Et=Symbol.for("react.activity"),Jt=Symbol.for("react.legacy_hidden"),Zt=Symbol.for("react.memo_cache_sentinel"),F=Symbol.for("react.view_transition"),mt=Symbol.for("react.recoverable"),Rt=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=Rt&&e[Rt]||e["@@iterator"],typeof e=="function"?e:null)}var ht=Symbol.for("react.client.reference");function bt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ht?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case G:return"Fragment";case nt:return"Profiler";case W:return"StrictMode";case Q:return"Suspense";case ft:return"SuspenseList";case Et:return"Activity";case F:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case I:return"Portal";case tt:return e.displayName||"Context";case Z:return(e._context.displayName||"Context")+".Consumer";case Y:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case lt:return n=e.displayName||null,n!==null?n:bt(e.type)||"Memo";case dt:n=e._payload,e=e._init;try{return bt(e(n))}catch{}}return null}var zt=Array.isArray,vt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ct=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xe={pending:!1,data:null,method:null,action:null},ge=[],_e=-1;function Te(e){return{current:e}}function ne(e){0>_e||(e.current=ge[_e],ge[_e]=null,_e--)}function ae(e,n){_e++,ge[_e]=e.current,e.current=n}var ke=Te(null),dn=Te(null),Be=Te(null),en=Te(null);function k(e,n){switch(ae(Be,n),ae(dn,e),ae(ke,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Nv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Nv(n),e=Dv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ne(ke),ae(ke,e)}function sn(){ne(ke),ne(dn),ne(Be)}function Ie(e){var n=e.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,ae(en,e)),n=ke.current;var a=Dv(n,e.type);n!==a&&(ae(dn,e),ae(ke,a))}function P(e){dn.current===e&&(ne(ke),ne(dn)),en.current===e&&(ne(en),Hr._currentValue=Xe)}var E,et;function ot(e){if(E===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);E=n&&n[1]||"",et=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+E+e+et}var pt=!1;function At(e,n){if(!e||pt)return"";pt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var St=function(){throw Error()};if(Object.defineProperty(St.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(St,[])}catch(Ot){var K=Ot}Reflect.construct(e,[],St)}else{try{St.call()}catch(Ot){K=Ot}St=!1;try{var rt=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),St=!0,new e}finally{St&&(rt!==void 0?Object.defineProperty(e.prototype,"props",rt):delete e.prototype.props)}}}else{try{throw Error()}catch(Ot){K=Ot}(St=e())&&typeof St.catch=="function"&&St.catch(function(){})}}catch(Ot){if(Ot&&K&&typeof Ot.stack=="string")return[Ot.stack,K.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],C=f[1];if(_&&C){var z=_.split(`
`),$=C.split(`
`);for(u=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;u<$.length&&!$[u].includes("DetermineComponentFrameRoot");)u++;if(r===z.length||u===$.length)for(r=z.length-1,u=$.length-1;1<=r&&0<=u&&z[r]!==$[u];)u--;for(;1<=r&&0<=u;r--,u--)if(z[r]!==$[u]){if(r!==1||u!==1)do if(r--,u--,0>u||z[r]!==$[u]){var ut=`
`+z[r].replace(" at new "," at ");return e.displayName&&ut.includes("<anonymous>")&&(ut=ut.replace("<anonymous>",e.displayName)),ut}while(1<=r&&0<=u);break}}}finally{pt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ot(a):""}function Dt(e,n){switch(e.tag){case 26:case 27:case 5:return ot(e.type);case 16:return ot("Lazy");case 13:return e.child!==n&&n!==null?ot("Suspense Fallback"):ot("Suspense");case 19:return ot("SuspenseList");case 0:case 15:return At(e.type,!1);case 11:return At(e.type.render,!1);case 1:return At(e.type,!0);case 31:return ot("Activity");case 30:return ot("ViewTransition");default:return""}}function gt(e){try{var n="",a=null;do n+=Dt(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Mt=Object.prototype.hasOwnProperty,Nt=o.unstable_scheduleCallback,$t=o.unstable_cancelCallback,It=o.unstable_shouldYield,Pt=o.unstable_requestPaint,Xt=o.unstable_now,ie=o.unstable_getCurrentPriorityLevel,ce=o.unstable_ImmediatePriority,X=o.unstable_UserBlockingPriority,wt=o.unstable_NormalPriority,yt=o.unstable_LowPriority,Ut=o.unstable_IdlePriority,Vt=o.log,Tt=o.unstable_setDisableYieldValue,jt=null,Gt=null;function De(e){if(typeof Vt=="function"&&Tt(e),Gt&&typeof Gt.setStrictMode=="function")try{Gt.setStrictMode(jt,e)}catch{}}var fe=Math.clz32?Math.clz32:Gc,ii=Math.log,vi=Math.LN2;function Gc(e){return e>>>=0,e===0?32:31-(ii(e)/vi|0)|0}var nr=256,Ms=262144,Ha=4194304;function pa(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Es(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,f=e.suspendedLanes,_=e.pingedLanes;e=e.warmLanes;var C=r&134217727;return C!==0?(r=C&~f,r!==0?u=pa(r):(_&=C,_!==0?u=pa(_):a||(a=C&~e,a!==0&&(u=pa(a))))):(C=r&~f,C!==0?u=pa(C):_!==0?u=pa(_):a||(a=r&~e,a!==0&&(u=pa(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ga(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Wi(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-fe(a),u=1<<r;n|=e[r],a&=~u}return n}function mo(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function go(){var e=Ha;return Ha<<=1,(Ha&62914560)===0&&(Ha=4194304),e}function ir(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Yi(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Pl(e,n,a,r,u,f){var _=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var C=e.entanglements,z=e.expirationTimes,$=e.hiddenUpdates;for(a=_&~a;0<a;){var ut=31-fe(a),St=1<<ut;C[ut]=0,z[ut]=-1;var K=$[ut];if(K!==null)for($[ut]=null,ut=0;ut<K.length;ut++){var rt=K[ut];rt!==null&&(rt.lane&=-536870913)}a&=~St}r!==0&&Ts(e,r,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(_&~n))}function Ts(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-fe(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function vo(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-fe(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function _o(e,n){var a=n&-n;return a=(a&42)!==0?1:xo(a),(a&(e.suspendedLanes|n))!==0?0:a}function xo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function So(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Il(){var e=Ct.p;return e!==0?e:(e=window.event,e===void 0?32:p_(e.type))}function zl(e,n){var a=Ct.p;try{return Ct.p=e,n()}finally{Ct.p=a}}var _i=Math.random().toString(36).slice(2),A="__reactFiber$"+_i,H="__reactProps$"+_i,ct="__reactContainer$"+_i,at="__reactEvents$"+_i,st="__reactListeners$"+_i,Bt="__reactHandles$"+_i,kt="__reactResources$"+_i,Lt="__reactMarker$"+_i,qt="__reactLoad$"+_i;function Kt(e){delete e[A],delete e[H],delete e[st],delete e[Bt]}function oe(e){var n;if(n=e[A])return n;for(var a=e.parentNode;a;){if(n=a[ct]||a[A]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Zv(e);e!==null;){if(a=e[A])return a;e=Zv(e)}return n}e=a,a=e.parentNode}return null}function he(e){if(e=e[A]||e[ct]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Wt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function be(e){var n=e[kt];return n||(n=e[kt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function xe(e){e[Lt]=!0}function Ke(e){e[qt]=void 0}var Ge=new Set,xn={};function Ft(e,n){ln(e,n),ln(e+"Capture",n)}function ln(e,n){for(xn[e]=n,e=0;e<n.length;e++)Ge.add(n[e])}var Ue=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Xn={},ai={};function qi(e){return Mt.call(ai,e)?!0:Mt.call(Xn,e)?!1:Ue.test(e)?ai[e]=!0:(Xn[e]=!0,!1)}var Se=!1;function Fe(){var e=Se;return Se=!1,e}function je(e,n,a){if(qi(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function si(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function Ce(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function un(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ma(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Bl(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Vc(e){if(!e._valueTracker){var n=ma(e)?"checked":"value";e._valueTracker=Bl(e,n,""+e[n])}}function _m(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=ma(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var wS=/[\n"\\]/g;function xi(e){return e.replace(wS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xc(e,n,a,r,u,f,_,C){e.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?e.type=_:e.removeAttribute("type"),n!=null?_==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+un(n)):e.value!==""+un(n)&&(e.value=""+un(n)):_!=="submit"&&_!=="reset"||e.removeAttribute("value"),n!=null?_==="number"&&e.value==n?kc(e,un(e.value)):kc(e,un(n)):a!=null?kc(e,un(a)):r!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?e.name=""+un(C):e.removeAttribute("name")}function xm(e,n,a,r,u,f,_,C){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Vc(e);return}a=a!=null?""+un(a):"",n=n!=null?""+un(n):a,C||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=C?e.checked:!!r,e.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(e.name=_),Vc(e)}function kc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function ar(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+un(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Sm(e,n,a){if(n!=null&&(n=""+un(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+un(a):""}function ym(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(zt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=un(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),Vc(e)}function sr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var NS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Mm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||NS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Em(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",Se=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Mm(e,u,r),Se=!0)}else for(var f in n)n.hasOwnProperty(f)&&Mm(e,f,n[f])}function Wc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var DS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),US=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Fl(e){return US.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Zi(){}var Yc=null;function qc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var rr=null,or=null;function Tm(e){var n=he(e);if(n&&(e=n.stateNode)){var a=e[H]||null;t:switch(e=n.stateNode,n.type){case"input":if(Xc(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+xi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[H]||null;if(!u)throw Error(s(90));Xc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&_m(r)}break t;case"textarea":Sm(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(e,!!a.multiple,n,!1)}}}var Zc=!1;function bm(e,n,a){if(Zc)return e(n,a);Zc=!0;try{var r=e(n);return r}finally{if(Zc=!1,(rr!==null||or!==null)&&(Fu(),rr&&(n=rr,e=or,or=rr=null,Tm(n),e)))for(n=0;n<e.length;n++)Tm(e[n])}}function yo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[H]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ga=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Kc=!1;if(ga)try{var Mo={};Object.defineProperty(Mo,"passive",{get:function(){Kc=!0}}),window.addEventListener("test",Mo,Mo),window.removeEventListener("test",Mo,Mo)}catch{Kc=!1}var Va=null,Qc=null,Hl=null;function Am(){if(Hl)return Hl;var e,n=Qc,a=n.length,r,u="value"in Va?Va.value:Va.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var _=a-e;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return Hl=u.slice(e,1<r?1-r:void 0)}function Gl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Vl(){return!0}function Rm(){return!1}function kn(e){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var C in e)e.hasOwnProperty(C)&&(a=e[C],this[C]=a?a(f):f[C]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Vl:Rm,this.isPropagationStopped=Rm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Vl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Vl)},persist:function(){},isPersistent:Vl}),n}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xl=kn(Xa),Eo=O({},Xa,{view:0,detail:0}),LS=kn(Eo),Jc,jc,To,kl=O({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==To&&(To&&e.type==="mousemove"?(Jc=e.screenX-To.screenX,jc=e.screenY-To.screenY):jc=Jc=0,To=e),Jc)},movementY:function(e){return"movementY"in e?e.movementY:jc}}),Cm=kn(kl),OS=O({},kl,{dataTransfer:0}),PS=kn(OS),IS=O({},Eo,{relatedTarget:0}),$c=kn(IS),zS=O({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),BS=kn(zS),FS=O({},Xa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),HS=kn(FS),GS=O({},Xa,{data:0}),wm=kn(GS),VS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},XS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function WS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=kS[e])?!!n[e]:!1}function tf(){return WS}var YS=O({},Eo,{key:function(e){if(e.key){var n=VS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Gl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?XS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(e){return e.type==="keypress"?Gl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Gl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),qS=kn(YS),ZS=O({},kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nm=kn(ZS),KS=O({},Xa,{submitter:0}),QS=kn(KS),JS=O({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),jS=kn(JS),$S=O({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),ty=kn($S),ey=O({},kl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ny=kn(ey),iy=O({},Xa,{newState:0,oldState:0,source:0}),ay=kn(iy),sy=[9,13,27,32],ef=ga&&"CompositionEvent"in window,bo=null;ga&&"documentMode"in document&&(bo=document.documentMode);var ry=ga&&"TextEvent"in window&&!bo,Dm=ga&&(!ef||bo&&8<bo&&11>=bo),Um=" ",Lm=!1;function Om(e,n){switch(e){case"keyup":return sy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var lr=!1;function oy(e,n){switch(e){case"compositionend":return Pm(n);case"keypress":return n.which!==32?null:(Lm=!0,Um);case"textInput":return e=n.data,e===Um&&Lm?null:e;default:return null}}function ly(e,n){if(lr)return e==="compositionend"||!ef&&Om(e,n)?(e=Am(),Hl=Qc=Va=null,lr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Dm&&n.locale!=="ko"?null:n.data;default:return null}}var uy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Im(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!uy[e.type]:n==="textarea"}function zm(e,n,a,r){rr?or?or.push(r):or=[r]:rr=r,n=Wu(n,"onChange"),0<n.length&&(a=new Xl("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Ao=null,Ro=null;function cy(e){Tv(e,0)}function Wl(e){var n=Wt(e);if(_m(n))return e}function Bm(e,n){if(e==="change")return n}var Fm=!1;if(ga){var nf;if(ga){var af="oninput"in document;if(!af){var Hm=document.createElement("div");Hm.setAttribute("oninput","return;"),af=typeof Hm.oninput=="function"}nf=af}else nf=!1;Fm=nf&&(!document.documentMode||9<document.documentMode)}function Gm(){Ao&&(Ao.detachEvent("onpropertychange",Vm),Ro=Ao=null)}function Vm(e){if(e.propertyName==="value"&&Wl(Ro)){var n=[];zm(n,Ro,e,qc(e)),bm(cy,n)}}function fy(e,n,a){e==="focusin"?(Gm(),Ao=n,Ro=a,Ao.attachEvent("onpropertychange",Vm)):e==="focusout"&&Gm()}function hy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Wl(Ro)}function dy(e,n){if(e==="click")return Wl(n)}function py(e,n){if(e==="input"||e==="change")return Wl(n)}function my(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ri=typeof Object.is=="function"?Object.is:my;function Co(e,n){if(ri(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Mt.call(n,u)||!ri(e[u],n[u]))return!1}return!0}function sf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Xm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function km(e,n){var a=Xm(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Xm(a)}}function Wm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Wm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Ym(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=sf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=sf(e.document)}return n}function rf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var gy=ga&&"documentMode"in document&&11>=document.documentMode,ur=null,of=null,wo=null,lf=!1;function qm(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;lf||ur==null||ur!==sf(r)||(r=ur,"selectionStart"in r&&rf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),wo&&Co(wo,r)||(wo=r,r=Wu(of,"onSelect"),0<r.length&&(n=new Xl("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=ur)))}function bs(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var cr={animationend:bs("Animation","AnimationEnd"),animationiteration:bs("Animation","AnimationIteration"),animationstart:bs("Animation","AnimationStart"),transitionrun:bs("Transition","TransitionRun"),transitionstart:bs("Transition","TransitionStart"),transitioncancel:bs("Transition","TransitionCancel"),transitionend:bs("Transition","TransitionEnd")},uf={},Zm={};ga&&(Zm=document.createElement("div").style,"AnimationEvent"in window||(delete cr.animationend.animation,delete cr.animationiteration.animation,delete cr.animationstart.animation),"TransitionEvent"in window||delete cr.transitionend.transition);function As(e){if(uf[e])return uf[e];if(!cr[e])return e;var n=cr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Zm)return uf[e]=n[a];return e}var Km=As("animationend"),Qm=As("animationiteration"),Jm=As("animationstart"),vy=As("transitionrun"),_y=As("transitionstart"),xy=As("transitioncancel"),jm=As("transitionend"),$m=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function Ni(e,n){$m.set(e,n),Ft(n,[e])}var Sy=0;function va(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Oi.identifierPrefix;var a=Sy++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function t0(e){if(e==null||typeof e=="string")return e;var n=null,a=Nr;if(a!==null)for(var r=0;r<a.length;r++){var u=e[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function _a(e,n){return e=t0(e),n=t0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Yl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Si=[],fr=0,ff=0;function ql(){for(var e=fr,n=ff=fr=0;n<e;){var a=Si[n];Si[n++]=null;var r=Si[n];Si[n++]=null;var u=Si[n];Si[n++]=null;var f=Si[n];if(Si[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&e0(a,u,f)}}function Zl(e,n,a,r){Si[fr++]=e,Si[fr++]=n,Si[fr++]=a,Si[fr++]=r,ff|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function hf(e,n,a,r){return Zl(e,n,a,r),Kl(e)}function Rs(e,n){return Zl(e,null,null,n),Kl(e)}function e0(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-fe(a),e=f.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Kl(e){if(50<Jo)throw Jo=0,Bu=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var hr={};function yy(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(e,n,a,r){return new yy(e,n,a,r)}function df(e){return e=e.prototype,!(!e||!e.isReactComponent)}function xa(e,n){var a=e.alternate;return a===null?(a=Qn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function n0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Ql(e,n,a,r,u,f){var _=0;if(r=e,typeof r=="function")df(r)&&(_=1);else if(typeof r=="string")_=KM(e,a,ke.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(r){case Et:return e=Qn(31,a,n,u),e.elementType=Et,e.lanes=f,e;case G:return Cs(a.children,u,f,n);case W:_=8,u|=24;break;case nt:return e=Qn(12,a,n,u|2),e.elementType=nt,e.lanes=f,e;case Q:return e=Qn(13,a,n,u),e.elementType=Q,e.lanes=f,e;case ft:return e=Qn(19,a,n,u),e.elementType=ft,e.lanes=f,e;case Jt:case F:return e=u|32,e=Qn(30,a,n,e),e.elementType=F,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case tt:_=10;break t;case Z:_=9;break t;case Y:_=11;break t;case lt:_=14;break t;case dt:_=16,r=null;break t}_=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=Qn(_,a,n,u),n.elementType=e,n.type=r,n.lanes=f,n}function Cs(e,n,a,r){return e=Qn(7,e,r,n),e.lanes=a,e}function pf(e,n,a){return e=Qn(6,e,null,n),e.lanes=a,e}function i0(e){var n=Qn(18,null,null,0);return n.stateNode=e,n}function mf(e,n,a){return n=Qn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var a0=new WeakMap;function yi(e,n){if(typeof e=="object"&&e!==null){var a=a0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:gt(n)},a0.set(e,n),n)}return{value:e,source:n,stack:gt(n)}}var dr=[],pr=0,Jl=null,No=0,Mi=[],Ei=0,ka=null,Ki=1,Qi="";function Sa(e,n){dr[pr++]=No,dr[pr++]=Jl,Jl=e,No=n}function s0(e,n,a){Mi[Ei++]=Ki,Mi[Ei++]=Qi,Mi[Ei++]=ka,ka=e;var r=Ki;e=Qi;var u=32-fe(r)-1;r&=~(1<<u),a+=1;var f=32-fe(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Ki=1<<32-fe(n)+u|a<<u|r,Qi=f+e}else Ki=1<<f|a<<u|r,Qi=e}function jl(e){e.return!==null&&(Sa(e,1),s0(e,1,0))}function gf(e){for(;e===Jl;)Jl=dr[--pr],dr[pr]=null,No=dr[--pr],dr[pr]=null;for(;e===ka;)ka=Mi[--Ei],Mi[Ei]=null,Qi=Mi[--Ei],Mi[Ei]=null,Ki=Mi[--Ei],Mi[Ei]=null}function r0(e,n){Mi[Ei++]=Ki,Mi[Ei++]=Qi,Mi[Ei++]=ka,Ki=n.id,Qi=n.overflow,ka=e}var En=null,$e=null,ye=!1,Wa=null,Ti=!1,vf=Error(s(519));function Ya(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Do(yi(n,e)),vf}function o0(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[A]=e,n[H]=r,a){case"dialog":Re("cancel",n),Re("close",n);break;case"iframe":case"object":case"embed":Re("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)Re($o[a],n);break;case"source":Re("error",n);break;case"img":case"image":case"link":Re("error",n),Re("load",n);break;case"details":Re("toggle",n);break;case"input":Re("invalid",n),xm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Re("invalid",n);break;case"textarea":Re("invalid",n),ym(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Cv(n.textContent,a)?(r.popover!=null&&(Re("beforetoggle",n),Re("toggle",n)),r.onScroll!=null&&Re("scroll",n),r.onScrollEnd!=null&&Re("scrollend",n),r.onClick!=null&&(n.onclick=Zi),n=!0):n=!1,n||Ya(e,!0)}function $l(e){for(En=e.return;En;)switch(En.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:En=En.return}}function mr(e){if(e!==En)return!1;if(!ye)return $l(e),ye=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||qh(e.type,e.memoizedProps)),a=!a),a&&$e&&Ya(e),$l(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));$e=qv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));$e=qv(e)}else n===27?(n=$e,ls(e.type)?(e=nd,nd=null,$e=e):$e=n):$e=En?Ai(e.stateNode.nextSibling):null;return!0}function ws(){$e=En=null,ye=!1}function _f(){var e=Wa;return e!==null&&($n===null?$n=e:$n.push.apply($n,e),Wa=null),e}function Do(e){Wa===null?Wa=[e]:Wa.push(e)}var xf=Te(null),Ns=null,ya=null;function qa(e,n,a){ae(xf,n._currentValue),n._currentValue=a}function Ma(e){e._currentValue=xf.current,ne(xf)}function tu(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Sf(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var C=f;f=u;for(var z=0;z<n.length;z++)if(C.context===n[z]){f.lanes|=a,C=f.alternate,C!==null&&(C.lanes|=a),tu(f.return,a,e),r||(_=null);break t}f=C.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),tu(_,a,e),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),tu(u.return,a,e),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===e){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Ds(e,n,a,r){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var C=u.type;ri(u.pendingProps.value,_.value)||(e!==null?e.push(C):e=[C])}}else if(u===en.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Hr):e=[Hr])}u=u.return}return e!==null&&Sf(n,e,a,r),n.flags|=262144,e!==null}function eu(e){for(e=e.firstContext;e!==null;){if(!ri(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Us(e){Ns=e,ya=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function wn(e){return l0(Ns,e)}function nu(e,n){return Ns===null&&Us(e),l0(e,n)}function l0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ya===null){if(e===null)throw Error(s(308));ya=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else ya=ya.next=n;return a}var My=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},Ey=o.unstable_scheduleCallback,Ty=o.unstable_NormalPriority,pn={$$typeof:tt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new My,data:new Map,refCount:0}}function Uo(e){e.refCount--,e.refCount===0&&Ey(Ty,function(){e.controller.abort()})}function u0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Lo=null;function by(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Oo=null,Mf=0,Ls=0,gr=null;function Ay(e,n){if(Oo===null){var a=Oo=[];Mf=0,Ls=Bh(),gr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Mf++,n.then(c0,c0),n}function c0(){if(--Mf===0&&(Lo=null,Oo!==null)){gr!==null&&(gr.status="fulfilled");var e=Oo;Oo=null,Ls=0,gr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Ry(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var f0=vt.S;vt.S=function(e,n){if(iv=Xt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ay(e,n),Lo!==null)for(var a=Or;a!==null;)u0(a,Lo),a=a.next;if(a=e.types,a!==null){for(var r=Or;r!==null;)u0(r,a),r=r.next;if(Ls!==0){r=Lo,r===null&&(r=Lo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}f0!==null&&f0(e,n)};var Os=Te(null);function Ef(){var e=Os.current;return e!==null?e:Je.pooledCache}function iu(e,n){n===null?ae(Os,Os.current):ae(Os,n.pool)}function h0(){var e=Ef();return e===null?null:{parent:pn._currentValue,pool:e}}var vr=Error(s(460)),Tf=Error(s(474)),au=Error(s(542)),su={then:function(){}};function d0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function p0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Zi,Zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,g0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(Zi,Zi);else{if(e=Je,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,g0(e),e}throw Is=n,vr}}function Ps(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Is=a,vr):a}}var Is=null;function m0(){if(Is===null)throw Error(s(459));var e=Is;return Is=null,e}function g0(e){if(e===vr||e===au)throw Error(s(483))}var _r=null,Po=0;function ru(e){var n=Po;return Po+=1,_r===null&&(_r=[]),p0(_r,e,n)}function Za(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function ou(e,n){throw n.$$typeof===T?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function v0(e){function n(j,V){if(e){var it=j.deletions;it===null?(j.deletions=[V],j.flags|=16):it.push(V)}}function a(j,V){if(!e)return null;for(;V!==null;)n(j,V),V=V.sibling;return null}function r(j){for(var V=new Map;j!==null;)j.key===null?V.set(j.index,j):V.set(j.key,j),j=j.sibling;return V}function u(j,V){return j=xa(j,V),j.index=0,j.sibling=null,j}function f(j,V,it){return j.index=it,e?(it=j.alternate,it!==null?(it=it.index,it<V?(j.flags|=2,V):it):(j.flags|=134217730,V)):(j.flags|=1048576,V)}function _(j){return e&&j.alternate===null&&(j.flags|=134217730),j}function C(j,V,it,xt){return V===null||V.tag!==6?(V=pf(it,j.mode,xt),V.return=j,V):(V=u(V,it),V.return=j,V)}function z(j,V,it,xt){var Yt=it.type;return Yt===G?(j=ut(j,V,it.props.children,xt,it.key),Za(j,it),j):V!==null&&(V.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===dt&&Ps(Yt)===V.type)?(V=u(V,it.props),Za(V,it),V.return=j,V):(V=Ql(it.type,it.key,it.props,null,j.mode,xt),Za(V,it),V.return=j,V)}function $(j,V,it,xt){return V===null||V.tag!==4||V.stateNode.containerInfo!==it.containerInfo||V.stateNode.implementation!==it.implementation?(V=mf(it,j.mode,xt),V.return=j,V):(V=u(V,it.children||[]),V.return=j,V)}function ut(j,V,it,xt,Yt){return V===null||V.tag!==7?(V=Cs(it,j.mode,xt,Yt),V.return=j,V):(V=u(V,it),V.return=j,V)}function St(j,V,it){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=pf(""+V,j.mode,it),V.return=j,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case L:return it=Ql(V.type,V.key,V.props,null,j.mode,it),Za(it,V),it.return=j,it;case I:return V=mf(V,j.mode,it),V.return=j,V;case dt:return V=Ps(V),St(j,V,it)}if(zt(V)||J(V))return V=Cs(V,j.mode,it,null),V.return=j,V;if(typeof V.then=="function")return St(j,ru(V),it);if(V.$$typeof===tt)return St(j,nu(j,V),it);ou(j,V)}return null}function K(j,V,it,xt){var Yt=V!==null?V.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return Yt!==null?null:C(j,V,""+it,xt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case L:return it.key===Yt?z(j,V,it,xt):null;case I:return it.key===Yt?$(j,V,it,xt):null;case dt:return it=Ps(it),K(j,V,it,xt)}if(zt(it)||J(it))return Yt!==null?null:ut(j,V,it,xt,null);if(typeof it.then=="function")return K(j,V,ru(it),xt);if(it.$$typeof===tt)return K(j,V,nu(j,it),xt);ou(j,it)}return null}function rt(j,V,it,xt,Yt){if(typeof xt=="string"&&xt!==""||typeof xt=="number"||typeof xt=="bigint")return j=j.get(it)||null,C(V,j,""+xt,Yt);if(typeof xt=="object"&&xt!==null){switch(xt.$$typeof){case L:return j=j.get(xt.key===null?it:xt.key)||null,z(V,j,xt,Yt);case I:return j=j.get(xt.key===null?it:xt.key)||null,$(V,j,xt,Yt);case dt:return xt=Ps(xt),rt(j,V,it,xt,Yt)}if(zt(xt)||J(xt))return j=j.get(it)||null,ut(V,j,xt,Yt,null);if(typeof xt.then=="function")return rt(j,V,it,ru(xt),Yt);if(xt.$$typeof===tt)return rt(j,V,it,nu(V,xt),Yt);ou(V,xt)}return null}function Ot(j,V,it,xt){for(var Yt=null,Ne=null,te=V,se=V=0,vn=null;te!==null&&se<it.length;se++){te.index>se?(vn=te,te=null):vn=te.sibling;var Oe=K(j,te,it[se],xt);if(Oe===null){te===null&&(te=vn);break}e&&te&&Oe.alternate===null&&n(j,te),V=f(Oe,V,se),Ne===null?Yt=Oe:Ne.sibling=Oe,Ne=Oe,te=vn}if(se===it.length)return a(j,te),ye&&Sa(j,se),Yt;if(te===null){for(;se<it.length;se++)te=St(j,it[se],xt),te!==null&&(V=f(te,V,se),Ne===null?Yt=te:Ne.sibling=te,Ne=te);return ye&&Sa(j,se),Yt}for(te=r(te);se<it.length;se++)vn=rt(te,j,se,it[se],xt),vn!==null&&(e&&(Oe=vn.alternate,Oe!==null&&te.delete(Oe.key===null?se:Oe.key)),V=f(vn,V,se),Ne===null?Yt=vn:Ne.sibling=vn,Ne=vn);return e&&te.forEach(function(ds){return n(j,ds)}),ye&&Sa(j,se),Yt}function Qt(j,V,it,xt){if(it==null)throw Error(s(151));for(var Yt=null,Ne=null,te=V,se=V=0,vn=null,Oe=it.next();te!==null&&!Oe.done;se++,Oe=it.next()){te.index>se?(vn=te,te=null):vn=te.sibling;var ds=K(j,te,Oe.value,xt);if(ds===null){te===null&&(te=vn);break}e&&te&&ds.alternate===null&&n(j,te),V=f(ds,V,se),Ne===null?Yt=ds:Ne.sibling=ds,Ne=ds,te=vn}if(Oe.done)return a(j,te),ye&&Sa(j,se),Yt;if(te===null){for(;!Oe.done;se++,Oe=it.next())Oe=St(j,Oe.value,xt),Oe!==null&&(V=f(Oe,V,se),Ne===null?Yt=Oe:Ne.sibling=Oe,Ne=Oe);return ye&&Sa(j,se),Yt}for(te=r(te);!Oe.done;se++,Oe=it.next())Oe=rt(te,j,se,Oe.value,xt),Oe!==null&&(e&&(vn=Oe.alternate,vn!==null&&te.delete(vn.key===null?se:vn.key)),V=f(Oe,V,se),Ne===null?Yt=Oe:Ne.sibling=Oe,Ne=Oe);return e&&te.forEach(function(oE){return n(j,oE)}),ye&&Sa(j,se),Yt}function me(j,V,it,xt){if(typeof it=="object"&&it!==null&&it.type===G&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case L:t:{for(var Yt=it.key;V!==null;){if(V.key===Yt){if(Yt=it.type,Yt===G){if(V.tag===7){a(j,V.sibling),xt=u(V,it.props.children),Za(xt,it),xt.return=j,j=xt;break t}}else if(V.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===dt&&Ps(Yt)===V.type){a(j,V.sibling),xt=u(V,it.props),Za(xt,it),xt.return=j,j=xt;break t}a(j,V);break}else n(j,V);V=V.sibling}it.type===G?(xt=Cs(it.props.children,j.mode,xt,it.key),Za(xt,it),xt.return=j,j=xt):(xt=Ql(it.type,it.key,it.props,null,j.mode,xt),Za(xt,it),xt.return=j,j=xt)}return _(j);case I:t:{for(Yt=it.key;V!==null;){if(V.key===Yt)if(V.tag===4&&V.stateNode.containerInfo===it.containerInfo&&V.stateNode.implementation===it.implementation){a(j,V.sibling),xt=u(V,it.children||[]),xt.return=j,j=xt;break t}else{a(j,V);break}else n(j,V);V=V.sibling}xt=mf(it,j.mode,xt),xt.return=j,j=xt}return _(j);case dt:return it=Ps(it),me(j,V,it,xt)}if(zt(it))return Ot(j,V,it,xt);if(J(it)){if(Yt=J(it),typeof Yt!="function")throw Error(s(150));return it=Yt.call(it),Qt(j,V,it,xt)}if(typeof it.then=="function")return me(j,V,ru(it),xt);if(it.$$typeof===tt)return me(j,V,nu(j,it),xt);ou(j,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,V!==null&&V.tag===6?(a(j,V.sibling),xt=u(V,it),xt.return=j,j=xt):(a(j,V),xt=pf(it,j.mode,xt),xt.return=j,j=xt),_(j)):a(j,V)}return function(j,V,it,xt){try{Po=0;var Yt=me(j,V,it,xt);return _r=null,Yt}catch(te){if(te===vr||te===au)throw te;var Ne=Qn(29,te,null,j.mode);return Ne.lanes=xt,Ne.return=j,Ne}finally{}}}var zs=v0(!0),_0=v0(!1),Ka=!1;function bf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Af(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Qa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ja(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(He&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Kl(e),e0(e,null,a),n}return Zl(e,r,n,a),Kl(e)}function Io(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,vo(e,a)}}function Rf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Cf=!1;function zo(){if(Cf){var e=gr;if(e!==null)throw e}}function Bo(e,n,a,r){Cf=!1;var u=e.updateQueue;Ka=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,C=u.shared.pending;if(C!==null){u.shared.pending=null;var z=C,$=z.next;z.next=null,_===null?f=$:_.next=$,_=z;var ut=e.alternate;ut!==null&&(ut=ut.updateQueue,C=ut.lastBaseUpdate,C!==_&&(C===null?ut.firstBaseUpdate=$:C.next=$,ut.lastBaseUpdate=z))}if(f!==null){var St=u.baseState;_=0,ut=$=z=null,C=f;do{var K=C.lane&-536870913,rt=K!==C.lane;if(rt?(we&K)===K:(r&K)===K){K!==0&&K===Ls&&(Cf=!0),ut!==null&&(ut=ut.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});t:{var Ot=e,Qt=C;K=n;var me=a;switch(Qt.tag){case 1:if(Ot=Qt.payload,typeof Ot=="function"){St=Ot.call(me,St,K);break t}St=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Qt.payload,K=typeof Ot=="function"?Ot.call(me,St,K):Ot,K==null)break t;St=O({},St,K);break t;case 2:Ka=!0}}K=C.callback,K!==null&&(e.flags|=64,rt&&(e.flags|=8192),rt=u.callbacks,rt===null?u.callbacks=[K]:rt.push(K))}else rt={lane:K,tag:C.tag,payload:C.payload,callback:C.callback,next:null},ut===null?($=ut=rt,z=St):ut=ut.next=rt,_|=K;if(C=C.next,C===null){if(C=u.shared.pending,C===null)break;rt=C,C=rt.next,rt.next=null,u.lastBaseUpdate=rt,u.shared.pending=null}}while(!0);ut===null&&(z=St),u.baseState=z,u.firstBaseUpdate=$,u.lastBaseUpdate=ut,f===null&&(u.shared.lanes=0),as|=_,e.lanes=_,e.memoizedState=St}}function x0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function S0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)x0(a[e],n)}var ja=Te(null),lu=Te(0);function y0(e,n){e=Ra,ae(lu,e),ae(ja,n),Ra=e|n.baseLanes}function wf(){ae(lu,Ra),ae(ja,ja.current)}function Nf(){Ra=lu.current,ne(ja),ne(lu)}var Nn=Te(null),Bn=null;function $a(e){var n=e.alternate;ae(Dn,Dn.current&1),ae(Nn,e),Bn===null&&(n===null||ja.current!==null||n.memoizedState!==null)&&(Bn=e)}function Df(e){ae(Dn,Dn.current),ae(Nn,e),Bn===null&&(Bn=e)}function M0(e){e.tag===22?(ae(Dn,Dn.current),ae(Nn,e),Bn===null&&(Bn=e)):ts()}function ts(){ae(Dn,Dn.current),ae(Nn,Nn.current)}function oi(e){ne(Nn),Bn===e&&(Bn=null),ne(Dn)}var Dn=Te(0);function Fo(e,n){ae(Nn,Nn.current),ae(Dn,n)}function Uf(e){ne(Dn),ne(Nn),Bn===e&&(Bn=null)}function uu(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||td(a)||ed(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ea=0,pe=null,Qe=null,mn=null,cu=!1,xr=!1,Bs=!1,fu=0,Ho=0,Sr=null,Cy=0;function cn(){throw Error(s(321))}function Lf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!ri(e[a],n[a]))return!1;return!0}function Of(e,n,a,r,u,f){return Ea=f,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,vt.H=e===null||e.memoizedState===null?sg:rg,Bs=!1,f=a(r,u),Bs=!1,xr&&(f=T0(n,a,r,u)),E0(e),f}function E0(e){vt.H=_u;var n=Qe!==null&&Qe.next!==null;if(Ea=0,mn=Qe=pe=null,cu=!1,Ho=0,Sr=null,n)throw Error(s(300));e===null||gn||(e=e.dependencies,e!==null&&eu(e)&&(gn=!0))}function T0(e,n,a,r){pe=e;var u=0;do{if(xr&&(Sr=null),Ho=0,xr=!1,25<=u)throw Error(s(301));if(u+=1,mn=Qe=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}vt.H=Iy,f=n(a,r)}while(xr);return f}function wy(){var e=vt.H,n=e.useState()[0];return n=typeof n.then=="function"?Go(n):n,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(pe.flags|=1024),n}function Pf(){var e=fu!==0;return fu=0,e}function If(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function zf(e){if(cu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}cu=!1}Ea=0,mn=Qe=pe=null,xr=!1,Ho=fu=0,Sr=null}function Wn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?pe.memoizedState=mn=e:mn=mn.next=e,mn}function hn(){if(Qe===null){var e=pe.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var n=mn===null?pe.memoizedState:mn.next;if(n!==null)mn=n,Qe=e;else{if(e===null)throw pe.alternate===null?Error(s(467)):Error(s(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},mn===null?pe.memoizedState=mn=e:mn=mn.next=e}return mn}function hu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(e){var n=Ho;return Ho+=1,Sr===null&&(Sr=[]),e=p0(Sr,e,n),n=pe,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,vt.H=n===null||n.memoizedState===null?sg:rg),e}function du(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Go(e);if(e.$$typeof===mt)return;if(e.$$typeof===tt)return wn(e)}throw Error(s(438,String(e)))}function Bf(e){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=hu(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=Zt;return n.index++,a}function Ta(e,n){return typeof n=="function"?n(e):n}function pu(e){var n=hn();return Ff(n,Qe,e)}function Ff(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var C=_=null,z=null,$=n,ut=!1;do{var St=$.lane&-536870913;if(St!==$.lane?(we&St)===St:(Ea&St)===St){var K=$.revertLane;if(K===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),St===Ls&&(ut=!0);else if((Ea&K)===K){$=$.next,K===Ls&&(ut=!0);continue}else St={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},z===null?(C=z=St,_=f):z=z.next=St,pe.lanes|=K,as|=K;St=$.action,Bs&&a(f,St),f=$.hasEagerState?$.eagerState:a(f,St)}else K={lane:St,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},z===null?(C=z=K,_=f):z=z.next=K,pe.lanes|=St,as|=St;$=$.next}while($!==null&&$!==n);if(z===null?_=f:z.next=C,!ri(f,e.memoizedState)&&(gn=!0,ut&&(a=gr,a!==null)))throw a;e.memoizedState=f,e.baseState=_,e.baseQueue=z,r.lastRenderedState=f}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Hf(e){var n=hn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=e(f,_.action),_=_.next;while(_!==u);ri(f,n.memoizedState)||(gn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function b0(e,n,a){var r=pe,u=hn(),f=ye;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ri((Qe||u).memoizedState,a);if(_&&(u.memoizedState=a,gn=!0),u=u.queue,Xf(C0.bind(null,r,u,e),[e]),e=u.getSnapshot!==n||_||mn!==null&&(mn.memoizedState.tag&1)!==0,yr(e?9:8,{destroy:void 0},R0.bind(null,r,u,a,n),null),e){if(r.flags|=2048,Je===null)throw Error(s(349));f||(Ea&127)!==0||A0(r,n,a)}return a}function A0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=hu(),pe.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function R0(e,n,a,r){n.value=a,n.getSnapshot=r,w0(n)&&N0(e)}function C0(e,n,a){return a(function(){w0(n)&&N0(e)})}function w0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!ri(e,a)}catch{return!0}}function N0(e){var n=Rs(e,2);n!==null&&ti(n,e,2)}function Gf(e){var n=Wn();if(typeof e=="function"){var a=e;if(e=a(),Bs){De(!0);try{a()}finally{De(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:e},n}function D0(e,n,a,r){return e.baseState=a,Ff(e,Qe,typeof r=="function"?r:Ta)}function Ny(e,n,a,r,u){if(vu(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};vt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,U0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function U0(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var f=vt.T,_={};_.types=f!==null?f.types:null,vt.T=_;try{var C=a(u,r),z=vt.S;z!==null&&z(_,C),L0(e,n,C)}catch($){Vf(e,n,$)}finally{f!==null&&_.types!==null&&(f.types=_.types),vt.T=f}}else try{f=a(u,r),L0(e,n,f)}catch($){Vf(e,n,$)}}function L0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){O0(e,n,r)},function(r){return Vf(e,n,r)}):O0(e,n,a)}function O0(e,n,a){n.status="fulfilled",n.value=a,P0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,U0(e,a)))}function Vf(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,P0(n),n=n.next;while(n!==r)}e.action=null}function P0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function I0(e,n){return n}function z0(e,n){if(ye){var a=Je.formState;if(a!==null){t:{var r=pe;if(ye){if($e){e:{for(var u=$e,f=Ti;u.nodeType!==8;){if(!f){u=null;break e}if(u=Ai(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){$e=Ai(u.nextSibling),r=u.data==="F!";break t}}Ya(r)}r=!1}r&&(n=a[0])}}return a=Wn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:I0,lastRenderedState:n},a.queue=r,a=ng.bind(null,pe,r),r.dispatch=a,r=Gf(!1),f=Zf.bind(null,pe,!1,r.queue),r=Wn(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=Ny.bind(null,pe,u,f,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function B0(e){var n=hn();return F0(n,Qe,e)}function F0(e,n,a){if(n=Ff(e,n,I0)[0],e=pu(Ta)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Go(n)}catch(_){throw _===vr?au:_}else r=n;n=hn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,yr(9,{destroy:void 0},Dy.bind(null,u,a),null)),[r,f,e]}function Dy(e,n){e.action=n}function H0(e){var n=hn(),a=Qe;if(a!==null)return F0(n,a,e);hn(),n=n.memoizedState,a=hn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function yr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=hu(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function G0(){return hn().memoizedState}function mu(e,n,a,r){var u=Wn();pe.flags|=e,u.memoizedState=yr(1|n,{destroy:void 0},a,r===void 0?null:r)}function gu(e,n,a,r){var u=hn();r=r===void 0?null:r;var f=u.memoizedState.inst;Qe!==null&&r!==null&&Lf(r,Qe.memoizedState.deps)?u.memoizedState=yr(n,f,a,r):(pe.flags|=e,u.memoizedState=yr(1|n,f,a,r))}function V0(e,n){mu(8390656,8,e,n)}function Xf(e,n){gu(2048,8,e,n)}function Uy(e){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=hu(),pe.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function X0(e){var n=hn().memoizedState;return Uy({ref:n,nextImpl:e}),function(){if((He&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function k0(e,n){return gu(4,2,e,n)}function W0(e,n){return gu(4,4,e,n)}function Y0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function q0(e,n,a){a=a!=null?a.concat([e]):null,gu(4,4,Y0.bind(null,n,e),a)}function kf(){}function Z0(e,n){var a=hn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Lf(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function K0(e,n){var a=hn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Lf(n,r[1]))return r[0];if(r=e(),Bs){De(!0);try{e()}finally{De(!1)}}return a.memoizedState=[r,n],r}function Wf(e,n,a){return a===void 0||(Ea&1073741824)!==0&&(we&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=sv(),pe.lanes|=e,as|=e,a)}function Q0(e,n,a,r){return ri(a,n)?a:ja.current!==null?(e=Wf(e,a,r),ri(e,n)||(gn=!0),e):(Ea&106)===0||(Ea&1073741824)!==0&&(we&261930)===0?(gn=!0,e.memoizedState=a):(e=sv(),pe.lanes|=e,as|=e,n)}function J0(e,n,a,r,u){var f=Ct.p;Ct.p=f!==0&&8>f?f:8;var _=vt.T,C={};C.types=_!==null?_.types:null,vt.T=C,Zf(e,!1,n,a);try{var z=u(),$=vt.S;if($!==null&&$(C,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var ut=Ry(z,r);Vo(e,n,ut,fi(e))}else Vo(e,n,r,fi(e))}catch(St){Vo(e,n,{then:function(){},status:"rejected",reason:St},fi())}finally{Ct.p=f,_!==null&&C.types!==null&&(_.types=C.types),vt.T=_}}function Ly(){}function Yf(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=j0(e).queue;J0(e,u,n,Xe,a===null?Ly:function(){return $0(e),a(r)})}function j0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Xe,baseState:Xe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:Xe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function $0(e){var n=j0(e);n.next===null&&(n=e.alternate.memoizedState),Vo(e,n.next.queue,{},fi())}function qf(){return wn(Hr)}function tg(){return hn().memoizedState}function eg(){return hn().memoizedState}function Oy(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=fi();e=Qa(a);var r=Ja(n,e,a);r!==null&&(ti(r,n,a),Io(r,n,a)),n={cache:yf()},e.payload=n;return}n=n.return}}function Py(e,n,a){var r=fi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},vu(e)?ig(n,a):(a=hf(e,n,a,r),a!==null&&(ti(a,e,r),ag(a,n,r)))}function ng(e,n,a){var r=fi();Vo(e,n,a,r)}function Vo(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(vu(e))ig(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,C=f(_,a);if(u.hasEagerState=!0,u.eagerState=C,ri(C,_))return Zl(e,n,u,0),Je===null&&ql(),!1}catch{}finally{}if(a=hf(e,n,u,r),a!==null)return ti(a,e,r),ag(a,n,r),!0}return!1}function Zf(e,n,a,r){if(r={lane:2,revertLane:Bh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},vu(e)){if(n)throw Error(s(479))}else n=hf(e,a,r,2),n!==null&&ti(n,e,2)}function vu(e){var n=e.alternate;return e===pe||n!==null&&n===pe}function ig(e,n){xr=cu=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function ag(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,vo(e,a)}}var _u={readContext:wn,use:du,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useLayoutEffect:cn,useInsertionEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useSyncExternalStore:cn,useId:cn,useHostTransitionStatus:cn,useFormState:cn,useActionState:cn,useOptimistic:cn,useMemoCache:cn,useCacheRefresh:cn,useEffectEvent:cn},sg={readContext:wn,use:du,useCallback:function(e,n){return Wn().memoizedState=[e,n===void 0?null:n],e},useContext:wn,useEffect:V0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,mu(4194308,4,Y0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return mu(4194308,4,e,n)},useInsertionEffect:function(e,n){mu(4,2,e,n)},useMemo:function(e,n){var a=Wn();n=n===void 0?null:n;var r=e();if(Bs){De(!0);try{e()}finally{De(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Wn();if(a!==void 0){var u=a(n);if(Bs){De(!0);try{a(n)}finally{De(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=Py.bind(null,pe,e),[r.memoizedState,e]},useRef:function(e){var n=Wn();return e={current:e},n.memoizedState=e},useState:function(e){e=Gf(e);var n=e.queue,a=ng.bind(null,pe,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:kf,useDeferredValue:function(e,n){var a=Wn();return Wf(a,e,n)},useTransition:function(){var e=Gf(!1);return e=J0.bind(null,pe,e.queue,!0,!1),Wn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=pe,u=Wn();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Je===null)throw Error(s(349));(we&127)!==0||A0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,V0(C0.bind(null,r,f,e),[e]),r.flags|=2048,yr(9,{destroy:void 0},R0.bind(null,r,f,a,n),null),a},useId:function(){var e=Wn(),n=Je.identifierPrefix;if(ye){var a=Qi,r=Ki;a=(r&~(1<<32-fe(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=fu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Cy++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:qf,useFormState:z0,useActionState:z0,useOptimistic:function(e){var n=Wn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Zf.bind(null,pe,!0,a),a.dispatch=n,[e,n]},useMemoCache:Bf,useCacheRefresh:function(){return Wn().memoizedState=Oy.bind(null,pe)},useEffectEvent:function(e){var n=Wn(),a={impl:e};return n.memoizedState=a,function(){if((He&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},rg={readContext:wn,use:du,useCallback:Z0,useContext:wn,useEffect:Xf,useImperativeHandle:q0,useInsertionEffect:k0,useLayoutEffect:W0,useMemo:K0,useReducer:pu,useRef:G0,useState:function(){return pu(Ta)},useDebugValue:kf,useDeferredValue:function(e,n){var a=hn();return Q0(a,Qe.memoizedState,e,n)},useTransition:function(){var e=pu(Ta)[0],n=hn().memoizedState;return[typeof e=="boolean"?e:Go(e),n]},useSyncExternalStore:b0,useId:tg,useHostTransitionStatus:qf,useFormState:B0,useActionState:B0,useOptimistic:function(e,n){var a=hn();return D0(a,Qe,e,n)},useMemoCache:Bf,useCacheRefresh:eg,useEffectEvent:X0},Iy={readContext:wn,use:du,useCallback:Z0,useContext:wn,useEffect:Xf,useImperativeHandle:q0,useInsertionEffect:k0,useLayoutEffect:W0,useMemo:K0,useReducer:Hf,useRef:G0,useState:function(){return Hf(Ta)},useDebugValue:kf,useDeferredValue:function(e,n){var a=hn();return Qe===null?Wf(a,e,n):Q0(a,Qe.memoizedState,e,n)},useTransition:function(){var e=Hf(Ta)[0],n=hn().memoizedState;return[typeof e=="boolean"?e:Go(e),n]},useSyncExternalStore:b0,useId:tg,useHostTransitionStatus:qf,useFormState:H0,useActionState:H0,useOptimistic:function(e,n){var a=hn();return Qe!==null?D0(a,Qe,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Bf,useCacheRefresh:eg,useEffectEvent:X0};function Kf(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:O({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Qf={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=fi(),u=Qa(r);u.payload=n,a!=null&&(u.callback=a),n=Ja(e,u,r),n!==null&&(ti(n,e,r),Io(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=fi(),u=Qa(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ja(e,u,r),n!==null&&(ti(n,e,r),Io(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=fi(),r=Qa(a);r.tag=2,n!=null&&(r.callback=n),n=Ja(e,r,a),n!==null&&(ti(n,e,a),Io(n,e,a))}};function og(e,n,a,r,u,f,_){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!Co(a,r)||!Co(u,f):!0}function lg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&Qf.enqueueReplaceState(n,n.state,null)}function Fs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=O({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function ug(e){Yl(e)}function cg(e){console.error(e)}function fg(e){Yl(e)}function xu(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function hg(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Jf(e,n,a){return a=Qa(a),a.tag=3,a.payload={element:null},a.callback=function(){xu(e,n)},a}function dg(e){return e=Qa(e),e.tag=3,e}function pg(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;e.payload=function(){return u(f)},e.callback=function(){hg(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(e.callback=function(){hg(n,a,r),typeof u!="function"&&(ss===null?ss=new Set([this]):ss.add(this));var C=r.stack;this.componentDidCatch(r.value,{componentStack:C!==null?C:""})})}function zy(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ds(n,a,u,!0),a=Nn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Hu():a.alternate===null&&fn===0&&(fn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===su?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Ph(e,r,u)),!1;case 22:return a.flags|=65536,r===su?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Ph(e,r,u)),!1}throw Error(s(435,a.tag))}return Ph(e,r,u),Hu(),!1}if(ye)return n=Nn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==vf&&(e=Error(s(422),{cause:r}),Do(yi(e,a)))):(r!==vf&&(n=Error(s(423),{cause:r}),Do(yi(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=yi(r,a),u=Jf(e.stateNode,r,u),Rf(e,u),fn!==4&&(fn=2)),!1;var f=Error(s(520),{cause:r});if(f=yi(f,a),Qo===null?Qo=[f]:Qo.push(f),fn!==4&&(fn=2),n===null)return!0;r=yi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Jf(a.stateNode,r,e),Rf(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ss===null||!ss.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=dg(u),pg(u,e,a,r),Rf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var jf=Error(s(461)),gn=!1;function Sn(e,n,a,r){n.child=e===null?_0(n,null,a,r):zs(n,e.child,a,r)}function mg(e,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var C in r)C!=="ref"&&(_[C]=r[C])}else _=r;return Us(n),r=Of(e,n,a,_,f,u),C=Pf(),e!==null&&!gn?(If(e,n,u),ba(e,n,u)):(ye&&C&&jl(n),n.flags|=1,Sn(e,n,r,u),n.child)}function gg(e,n,a,r,u){if(e===null){var f=a.type;return typeof f=="function"&&!df(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,vg(e,n,f,r,u)):(e=Ql(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!rh(e,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(_,r)&&e.ref===n.ref)return ba(e,n,u)}return n.flags|=1,e=xa(f,r),e.ref=n.ref,e.return=n,n.child=e}function vg(e,n,a,r,u){if(e!==null){var f=e.memoizedProps;if(Co(f,r)&&e.ref===n.ref)if(gn=!1,n.pendingProps=r=f,rh(e,u))(e.flags&131072)!==0&&(gn=!0);else return n.lanes=e.lanes,ba(e,n,u)}return $f(e,n,a,r,u)}function _g(e,n,a,r){var u=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return xg(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&iu(n,f!==null?f.cachePool:null),f!==null?y0(n,f):wf(),M0(n);else return r=n.lanes=536870912,xg(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(iu(n,f.cachePool),y0(n,f),ts(),n.memoizedState=null):(e!==null&&iu(n,null),wf(),ts());return Sn(e,n,u,a),n.child}function Xo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function xg(e,n,a,r,u){var f=Ef();return f=f===null?null:{parent:pn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&iu(n,null),wf(),M0(n),e!==null&&Ds(e,n,r,!0),n.childLanes=u,null}function Su(e,n){return n=yu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Sg(e,n,a){return zs(n,e.child,null,a),e=Su(n,n.pendingProps),e.flags|=2,oi(n),n.memoizedState=null,e}function By(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(ye){if(r.mode==="hidden")return e=Su(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Xo(null,e);if(Df(n),(e=$e)?(e=Yv(e,Ti),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ka!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},a=i0(e),a.return=n,n.child=a,En=n,$e=null)):e=null,e===null)throw Ya(n);return n.lanes=536870912,null}return Su(n,r)}var f=e.memoizedState;if(f!==null){var _=f.dehydrated;if(Df(n),u)if(n.flags&256)n.flags&=-257,n=Sg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(gn||Ds(e,n,a,!1),u=(a&e.childLanes)!==0,gn||u){if(ja.current===null){if(r=Je,r!==null&&(_=_o(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Rs(e,_),ti(r,e,_),jf;Hu()}n=Sg(e,n,a)}else e=f.treeContext,$e=Ai(_.nextSibling),En=n,ye=!0,Wa=null,Ti=!1,e!==null&&r0(n,e),n=Su(n,r),n.flags|=134221824;return n}return e=xa(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Mr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function $f(e,n,a,r,u){return Us(n),a=Of(e,n,a,r,void 0,u),r=Pf(),e!==null&&!gn?(If(e,n,u),ba(e,n,u)):(ye&&r&&jl(n),n.flags|=1,Sn(e,n,a,u),n.child)}function yg(e,n,a,r,u,f){return Us(n),n.updateQueue=null,a=T0(n,r,a,u),E0(e),r=Pf(),e!==null&&!gn?(If(e,n,f),ba(e,n,f)):(ye&&r&&jl(n),n.flags|=1,Sn(e,n,a,f),n.child)}function Mg(e,n,a,r,u){if(Us(n),n.stateNode===null){var f=hr,_=a.contextType;typeof _=="object"&&_!==null&&(f=wn(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Qf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},bf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?wn(_):hr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Kf(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&Qf.enqueueReplaceState(f,f.state,null),Bo(n,r,f,u),zo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var C=n.memoizedProps,z=Fs(a,C);f.props=z;var $=f.context,ut=a.contextType;_=hr,typeof ut=="object"&&ut!==null&&(_=wn(ut));var St=a.getDerivedStateFromProps;ut=typeof St=="function"||typeof f.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,ut||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(C||$!==_)&&lg(n,f,r,_),Ka=!1;var K=n.memoizedState;f.state=K,Bo(n,r,f,u),zo(),$=n.memoizedState,C||K!==$||Ka?(typeof St=="function"&&(Kf(n,a,St,r),$=n.memoizedState),(z=Ka||og(n,a,z,r,K,$,_))?(ut||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=_,r=z):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Af(e,n),_=n.memoizedProps,ut=Fs(a,_),f.props=ut,St=n.pendingProps,K=f.context,$=a.contextType,z=hr,typeof $=="object"&&$!==null&&(z=wn($)),C=a.getDerivedStateFromProps,($=typeof C=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==St||K!==z)&&lg(n,f,r,z),Ka=!1,K=n.memoizedState,f.state=K,Bo(n,r,f,u),zo();var rt=n.memoizedState;_!==St||K!==rt||Ka||e!==null&&e.dependencies!==null&&eu(e.dependencies)?(typeof C=="function"&&(Kf(n,a,C,r),rt=n.memoizedState),(ut=Ka||og(n,a,ut,r,K,rt,z)||e!==null&&e.dependencies!==null&&eu(e.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,rt,z),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,rt,z)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&K===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&K===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=rt),f.props=r,f.state=rt,f.context=z,r=ut):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&K===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&K===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,Mr(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=zs(n,e.child,null,u),n.child=zs(n,null,a,u)):Sn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=ba(e,n,u),e}function Eg(e,n,a,r){return ws(),n.flags|=256,Sn(e,n,a,r),n.child}var th={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function eh(e){return{baseLanes:e,cachePool:h0()}}function nh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=ci),e}function Tg(e,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=e!==null&&e.memoizedState===null?!1:(Dn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,e===null){if(ye){if(u?$a(n):ts(),(e=$e)?(e=Yv(e,Ti),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ka!==null?{id:Ki,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},a=i0(e),a.return=n,n.child=a,En=n,$e=null)):e=null,e===null)throw Ya(n);return ed(e)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(ts(),u=n.mode,f=yu({mode:"hidden",children:f},u),r=Cs(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=eh(a),r.childLanes=nh(e,_,a),n.memoizedState=th,Xo(null,r)):($a(n),ih(n,f))}var C=e.memoizedState;if(C!==null){var z=C.dehydrated;if(z!==null)return Fy(e,n,f,_,r,z,C,a)}return u?(ts(),u=r.fallback,f=n.mode,C=e.child,z=C.sibling,r=xa(C,{mode:"hidden",children:r.children}),r.subtreeFlags=C.subtreeFlags&1206910976,z!==null?u=xa(z,u):(u=Cs(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Xo(null,r),r=n.child,u=e.child.memoizedState,u===null?u=eh(a):(f=u.cachePool,f!==null?(C=pn._currentValue,f=f.parent!==C?{parent:C,pool:C}:f):f=h0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=nh(e,_,a),n.memoizedState=th,Xo(e.child,r)):($a(n),a=e.child,e=a.sibling,a=xa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(_=n.deletions,_===null?(n.deletions=[e],n.flags|=16):_.push(e)),n.child=a,n.memoizedState=null,a)}function ih(e,n){return n=yu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function yu(e,n){return e=Qn(22,e,null,n),e.lanes=0,e}function Mu(e,n,a){return zs(n,e.child,null,a),e=ih(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Fy(e,n,a,r,u,f,_,C){if(a)return n.flags&256?($a(n),n.flags&=-257,Mu(e,n,C)):n.memoizedState!==null?(ts(),n.child=e.child,n.flags|=128,null):(ts(),f=u.fallback,_=n.mode,u=yu({mode:"visible",children:u.children},_),f=Cs(f,_,C,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,zs(n,e.child,null,C),u=n.child,u.memoizedState=eh(C),u.childLanes=nh(e,r,C),n.memoizedState=th,Xo(null,u));if($a(n),ed(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Do({value:u,source:null,stack:null})),Mu(e,n,C)}if(gn||Ds(e,n,C,!1),r=(C&e.childLanes)!==0,gn||r){if(ja.current!==null)return Mu(e,n,C);if(r=Je,r!==null&&(u=_o(r,C),u!==0&&u!==_.retryLane))throw _.retryLane=u,Rs(e,u),ti(r,e,u),jf;return td(f)||Hu(),Mu(e,n,C)}return td(f)?(n.flags|=192,n.child=e.child,null):(e=_.treeContext,$e=Ai(f.nextSibling),En=n,ye=!0,Wa=null,Ti=!1,e!==null&&r0(n,e),n=ih(n,u.children),n.flags|=134221824,n)}function bg(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),tu(e.return,n,a)}function Ag(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&uu(a)===null&&(n=e),e=e.sibling}return n}function Eu(e,n,a,r,u,f){var _=e.memoizedState;_===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function ah(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function sh(e,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=Dn.current;if(n.flags&128)return Fo(n,_),null;var C=(_&2)!==0;if(C?(_=_&1|2,n.flags|=128):_&=1,Fo(n,_),u==="backwards"&&e!==null?(ah(e),Sn(e,n,r,a),ah(e)):Sn(e,n,r,a),r=ye?No:0,!C&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&bg(e,a,n);else if(e.tag===19)bg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=Ag(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,ah(n)),Eu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&uu(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Eu(n,!0,a,null,f,r);break;case"together":Eu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Ag(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Eu(n,!1,u,a,f,r)}return n.child}function Rg(e,n,a){var r=n.pendingProps;return qa(n,n.type,r.value),Sn(e,n,r.children,a),n.child}function ba(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),as|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Ds(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=xa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=xa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function rh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&eu(e)))}function Hy(e,n,a){switch(n.tag){case 3:k(n,n.stateNode.containerInfo),qa(n,pn,e.memoizedState.cache),ws();break;case 27:case 5:Ie(n);break;case 4:k(n,n.stateNode.containerInfo);break;case 10:qa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Df(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return $a(n),n.flags|=128,null;r=Ds(e,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?Tg(e,n,a):($a(n),e=ba(e,n,a),e!==null?e.sibling:null)}$a(n);break;case 19:if(n.flags&128)return sh(e,n,a);if(u=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ds(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return sh(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Fo(n,Dn.current),r)break;return null;case 22:return n.lanes=0,_g(e,n,a,n.pendingProps);case 24:qa(n,pn,e.memoizedState.cache)}return ba(e,n,a)}function Cg(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)gn=!0;else{if(!rh(e,a)&&(n.flags&128)===0)return gn=!1,Hy(e,n,a);gn=(e.flags&131072)!==0}else gn=!1,ye&&(n.flags&1048576)!==0&&s0(n,No,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=Ps(n.elementType),n.type=e,typeof e=="function")df(e)?(r=Fs(e,r),n.tag=1,n=Mg(null,n,e,r,a)):(n.tag=0,n=$f(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===Y){n.tag=11,n=mg(null,n,e,r,a);break t}else if(u===lt){n.tag=14,n=gg(null,n,e,r,a);break t}else if(u===tt){n.tag=10,n.type=e,n=Rg(null,n,a);break t}}throw n=bt(e)||e,Error(s(306,n,""))}}return n;case 0:return $f(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Fs(r,n.pendingProps),Mg(e,n,r,u,a);case 3:t:{if(k(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Af(e,n),Bo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,qa(n,pn,r),r!==f.cache&&Sf(n,[pn],a,!0),zo(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Eg(e,n,r,a);break t}else if(r!==u){u=yi(Error(s(424)),n),Do(u),n=Eg(e,n,r,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for($e=Ai(e.firstChild),En=n,ye=!0,Wa=null,Ti=!0,a=_0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(ws(),r===u){n=ba(e,n,a);break t}Sn(e,n,r,a)}n=n.child}return n;case 26:return Mr(e,n),e===null?(a=$v(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=Uv(n.type,n.pendingProps,Be.current,n)):n.memoizedState=$v(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Ie(n),e===null&&ye&&(r=n.stateNode=Kv(n.type,n.pendingProps,Be.current),En=n,Ti=!0,u=$e,ls(n.type)?(nd=u,$e=Ai(r.firstChild)):$e=u),Sn(e,n,n.pendingProps.children,a),Mr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&ye&&((u=r=$e)&&(r=OM(r,n.type,n.pendingProps,Ti),r!==null?(n.stateNode=r,En=n,$e=Ai(r.firstChild),Ti=!1,u=!0):u=!1),u||Ya(n)),Ie(n),u=n.type,f=n.pendingProps,_=e!==null?e.memoizedProps:null,r=f.children,qh(u,f)?r=null:_!==null&&qh(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Of(e,n,wy,null,null,a),Hr._currentValue=u),Mr(e,n),Sn(e,n,r,a),n.child;case 6:return e===null&&ye&&((e=a=$e)&&(a=PM(a,n.pendingProps,Ti),a!==null?(n.stateNode=a,En=n,$e=null,e=!0):e=!1),e||Ya(n)),null;case 13:return Tg(e,n,a);case 4:return k(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=zs(n,null,r,a):Sn(e,n,r,a),n.child;case 11:return mg(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Mr(e,n),Sn(e,n,r,a),n.child;case 8:return Sn(e,n,n.pendingProps.children,a),n.child;case 12:return Sn(e,n,n.pendingProps.children,a),n.child;case 10:return Rg(e,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Us(n),u=wn(u),r=r(u),n.flags|=1,Sn(e,n,r,a),n.child;case 14:return gg(e,n,n.type,n.pendingProps,a);case 15:return vg(e,n,n.type,n.pendingProps,a);case 19:return sh(e,n,a);case 31:return By(e,n,a);case 22:return _g(e,n,a,n.pendingProps);case 24:return Us(n),r=wn(pn),e===null?(u=Ef(),u===null&&(u=Je,f=yf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},bf(n),qa(n,pn,u)):((e.lanes&a)!==0&&(Af(e,n),Bo(n,null,null,a),zo()),u=e.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),qa(n,pn,r)):(r=f.cache,qa(n,pn,r),r!==u.cache&&Sf(n,[pn],a,!0))),Sn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:ye&&jl(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Mr(e,n),Sn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Aa(e){e.flags|=4}function oh(e,n,a,r,u){var f;if((f=(e.mode&32)!==0)&&(f=a===null?i_(n,r):i_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(uv())e.flags|=8192;else throw Is=su,Tf}else e.flags&=-16777217}function wg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!a_(n))if(uv())e.flags|=8192;else throw Is=su,Tf}function Tu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?go():536870912,e.lanes|=n,Rr|=n)}function ko(e,n){if(!ye)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function tn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function Gy(e,n,a){var r=n.pendingProps;switch(gf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(n),null;case 1:return tn(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ma(pn),sn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(mr(n)?Aa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),tn(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Aa(n),f!==null?(tn(n),wg(n,f)):(tn(n),oh(n,u,null,r,a))):f?f!==e.memoizedState?(Aa(n),tn(n),wg(n,f)):(tn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Aa(n),tn(n),oh(n,u,e,r,a)),null;case 27:if(P(n),a=Be.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Aa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return tn(n),n.subtreeFlags&=-33554433,null}e=ke.current,mr(n)?o0(n):(e=Kv(u,r,a),n.stateNode=e,Aa(n))}return tn(n),n.subtreeFlags&=-33554433,null;case 5:if(P(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Aa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return tn(n),n.subtreeFlags&=-33554433,null}if(f=ke.current,mr(n))o0(n);else{var _=el(Be.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[A]=n,f[H]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Ln(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Aa(n)}}return tn(n),n.subtreeFlags&=-33554433,oh(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Aa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=Be.current,mr(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=En,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[A]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Cv(e.nodeValue,a)),e||Ya(n,!0)}else e=el(e).createTextNode(r),e[A]=n,n.stateNode=e}return tn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=mr(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[A]=n}else ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),e=!1}else a=_f(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(oi(n),n):(oi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return tn(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=mr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[A]=n}else ws(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),u=!1}else u=_f(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(oi(n),n):(oi(n),null)}return oi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Tu(n,n.updateQueue),tn(n),null);case 4:return sn(),e===null&&Vh(n.stateNode.containerInfo),n.flags|=67108864,tn(n),null;case 10:return Ma(n.type),tn(n),null;case 19:if(Uf(n),r=n.memoizedState,r===null)return tn(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)ko(r,!1);else{if(fn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=uu(e),f!==null){for(n.flags|=128,ko(r,!1),e=f.updateQueue,n.updateQueue=e,Tu(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)n0(a,e),a=a.sibling;return Fo(n,Dn.current&1|2),ye&&Sa(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&Xt()>Iu&&(n.flags|=128,u=!0,ko(r,!1),n.lanes=4194304)}else{if(!u)if(e=uu(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Tu(n,e),ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!ye)return tn(n),null}else 2*Xt()-r.renderingStartTime>Iu&&a!==536870912&&(n.flags|=128,u=!0,ko(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){e=r.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Xt(),e.sibling=null,f=Dn.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ye?Fo(n,f):(a=f,ae(Nn,n),ae(Dn,a),Bn===null&&(Bn=n)),ye&&Sa(n,r.treeForkCount),e}return tn(n),null;case 22:case 23:return oi(n),Nf(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(tn(n),n.subtreeFlags&6&&(n.flags|=8192)):tn(n),a=n.updateQueue,a!==null&&Tu(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&ne(Os),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ma(pn),tn(n),null;case 25:return null;case 30:return n.flags|=33554432,tn(n),null}throw Error(s(156,n.tag))}function Vy(e,n){switch(gf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ma(pn),sn(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return P(n),null;case 31:if(n.memoizedState!==null){if(oi(n),n.alternate===null)throw Error(s(340));ws()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(oi(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));ws()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Uf(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return sn(),null;case 10:return Ma(n.type),null;case 22:case 23:return oi(n),Nf(),e!==null&&ne(Os),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ma(pn),null;case 25:return null;default:return null}}function Ng(e,n){switch(gf(n),n.tag){case 3:Ma(pn),sn();break;case 26:case 27:case 5:P(n);break;case 4:sn();break;case 31:n.memoizedState!==null&&oi(n);break;case 13:oi(n);break;case 19:Uf(n);break;case 10:Ma(n.type);break;case 22:case 23:oi(n),Nf(),e!==null&&ne(Os);break;case 24:Ma(pn)}}function Wo(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(C){Ye(n,n.return,C)}}function es(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&e)===e){var _=r.inst,C=_.destroy;if(C!==void 0){_.destroy=void 0,u=n;var z=a,$=C;try{$()}catch(ut){Ye(u,z,ut)}}}r=r.next}while(r!==f)}}catch(ut){Ye(n,n.return,ut)}}function Dg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{S0(n,a)}catch(r){Ye(e,e.return,r)}}}function Ug(e,n,a){a.props=Fs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Ye(e,n,r)}}function Ji(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var u=e.stateNode,f=va(e.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Fv(f)),r=u.ref;break;case 7:if(e.stateNode===null){var _=new hi(e);v(e.child,!1,UM,_,void 0,void 0),e.stateNode=_}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(C){Ye(e,n,C)}}function Un(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ye(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ye(e,n,u)}else a.current=null}function bu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Wv(e.stateNode,n[a])}function Lg(e){for(var n=e.return;n!==null&&(uh(n)&&Wv(e.stateNode,n.stateNode),!lh(n));)n=n.return}function Yo(e){for(var n=e.return;n!==null&&(uh(n)&&LM(e.stateNode,n.stateNode),!lh(n));)n=n.return}function lh(e){return e.tag===5||e.tag===3||e.tag===27}function uh(e){return e&&e.tag===7&&e.stateNode!==null}function ch(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ye(e,e.return,u)}}function fh(e,n,a){try{var r=e.stateNode;pM(r,e.type,a,n),r[H]=n}catch(u){Ye(e,e.return,u)}}function Og(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ls(e.type)||e.tag===4}function hh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Og(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ls(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function dh(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zi)),bu(e,r),Se=!0;else if(u!==4&&(u===27&&(bu(e,r),r=null,ls(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(dh(e,n,a,r),e=e.sibling;e!==null;)dh(e,n,a,r),e=e.sibling}function Au(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),bu(e,r),Se=!0;else if(u!==4&&(u===27&&(bu(e,r),r=null,ls(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Au(e,n,a,r),e=e.sibling;e!==null;)Au(e,n,a,r),e=e.sibling}function Pg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Ln(n,r,a),n[A]=e,n[H]=a}catch(f){Ye(e,e.return,f)}}var Ru=!1,li=null;function Ig(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ru=!0)}var ji=null;function zg(){var e=ji;return ji=null,e}var Jn=0;function Er(e,n,a,r,u){return Jn=0,Bg(e.child,n,a,r,u)}function Bg(e,n,a,r,u){for(var f=!1;e!==null;){if(e.tag===5){var _=e.stateNode;if(r!==null){var C=Qh(_);r.push(C),C.view&&(f=!0)}else f||Qh(_).view&&(f=!0);Ru=!0,zv(_,Jn===0?n:n+"_"+Jn,a),Jn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||Bg(e.child,n,a,r,u)&&(f=!0));e=e.sibling}return f}function $i(e,n){for(;e!==null;)e.tag===5?Bv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||$i(e.child,n)),e=e.sibling}function Cu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Cu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=_a(n.default,n.share),n!=="none"&&(Er(e,a,n,null,!1)||$i(e.child,!1))}e=e.sibling}}function ph(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,u=va(r,a),f=_a(r.default,a.paired?r.share:r.enter);f!=="none"?Er(e,u,f,null,!1)?(Cu(e),a.paired||n||Dr(e,r.onEnter)):$i(e.child,!1):Cu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ph(e,n),e=e.sibling;else Cu(e)}function mh(e){if(li!==null&&li.size!==0){var n=li;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=_a(a.default,a.share);if(f!=="none"&&(Er(e,r,f,null,!1)?(f=e.stateNode,u.paired=f,f.paired=u,Dr(e,a.onShare)):$i(e.child,!1)),n.delete(r),n.size===0)break}}}mh(e)}e=e.sibling}}}function gh(e){if(e.tag===30){var n=e.memoizedProps,a=va(n,e.stateNode),r=li!==null?li.get(a):void 0,u=_a(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Er(e,a,u,null,!1)?r!==void 0?(u=e.stateNode,r.paired=u,u.paired=r,li.delete(a),Dr(e,n.onShare)):Dr(e,n.onExit):$i(e.child,!1)),li!==null&&mh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gh(e),e=e.sibling;else li!==null&&mh(e)}function Fg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=va(n,e.stateNode);n=_a(n.default,n.update),e.flags&=-5,n!=="none"&&Er(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Fg(e);e=e.sibling}}function vh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,$i(e.child,!1))}vh(e)}e=e.sibling}}function wu(e){if(e.tag===30)e.stateNode.paired=null,$i(e.child,!1),vh(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)wu(e),e=e.sibling;else vh(e)}function Hg(e){for(e=e.child;e!==null;)e.tag===30?$i(e.child,!1):(e.subtreeFlags&33554432)!==0&&Hg(e),e=e.sibling}function _h(e,n,a,r,u,f,_){for(var C=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(f!==null&&Jn<f.length){var $=f[Jn],ut=Qh(z);($.view||ut.view)&&(C=!0);var St;if(St=(e.flags&4)===0)if(ut.clip)St=!0;else{St=$.rect;var K=ut.rect;St=St.y!==K.y||St.x!==K.x||St.height!==K.height||St.width!==K.width}St&&(e.flags|=4),ut.abs?ut=!$.abs:($=$.rect,ut=ut.rect,ut=$.height!==ut.height||$.width!==ut.width),ut&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&zv(z,Jn===0?a:a+"_"+Jn,u),C&&(e.flags&4)!==0||(ji===null&&(ji=[]),ji.push(z,Jn===0?r:r+"_"+Jn,n.memoizedProps)),Jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?e.flags|=n.flags&32:_h(e,n.child,a,r,u,f,_)&&(C=!0));n=n.sibling}return C}function Gg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,u=va(a,r),f=_a(a.default,a.update),_;_=e.memoizedState,e.memoizedState=null,r=e;var C=e.child;Jn=0,u=_h(r,C,u,u,f,_,!1),(e.flags&4)!==0&&u&&Dr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Gg(e);e=e.sibling}}var Tn=!1,Ve=!1,ta=!1,xh=!1,Vg=typeof WeakSet=="function"?WeakSet:Set,bn=null,ea=!1,qo=!1,Nu=!1,Sh=!1;function Xy(e,n,a){if(e=e.containerInfo,Wh=Gr,e=Ym(e),rf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var C=0,z=-1,$=-1,ut=0,St=0,K=e,rt=null;e:for(;;){for(var Ot;K!==r||f!==0&&K.nodeType!==3||(z=C+f),K!==_||u!==0&&K.nodeType!==3||($=C+u),K.nodeType===3&&(C+=K.nodeValue.length),(Ot=K.firstChild)!==null;)rt=K,K=Ot;for(;;){if(K===e)break e;if(rt===r&&++ut===f&&(z=C),rt===_&&++St===u&&($=C),(Ot=K.nextSibling)!==null)break;K=rt,rt=K.parentNode}K=Ot}r=z===-1||$===-1?null:{start:z,end:$}}else r=null}r=r||{start:0,end:0}}else r=null;for(Yh={focusedElem:e,selectionRange:r},Gr=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(e=bn,a&&(r=e.deletions,r!==null))for(f=0;f<r.length;f++)a&&gh(r[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&Ig(e),Du(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&gh(r),Du(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Ig(e),Du(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,bn=r):(a&&Fg(e),Du(a))}}li=null}function Du(e){for(;bn!==null;){var n=bn,a=e,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var _=Fs(n.type,u);a=f.getSnapshotBeforeUpdate(_,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(C){Ye(n,n.return,C)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)$h(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":$h(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=va(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=_a(u.default,u.update),u!=="none"&&Er(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function Xg(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:na(e,a),r&4&&Wo(5,a);break;case 1:if(na(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(_){Ye(a,a.return,_)}else{var u=Fs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(_){Ye(a,a.return,_)}}r&64&&Dg(a),r&512&&Ji(a,a.return);break;case 3:if(na(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{S0(e,n)}catch(_){Ye(a,a.return,_)}}break;case 27:n===null&&r&4&&Pg(a);case 26:case 5:na(e,a),n===null&&r&4&&ch(a),r&512&&Ji(a,a.return);break;case 12:na(e,a);break;case 31:na(e,a),r&4&&qg(e,a);break;case 13:na(e,a),r&4&&Zg(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=eM.bind(null,a),IM(e,a))));break;case 22:if(r=a.memoizedState!==null||Tn,!r){var f=n!==null&&n.memoizedState!==null||Ve;n=Tn,u=Ve,Tn=r,(Ve=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Li(e,a,r)):na(e,a),Tn=n,Ve=u}break;case 30:na(e,a),r&512&&Ji(a,a.return);break;case 7:r&512&&Ji(a,a.return);default:na(e,a)}}function yh(e,n){for(e=e.child;e!==null;)kg(e,n),e=e.sibling}function kg(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=e.stateNode,f=e.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(z){Ye(e,e.return,z)}Mh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Se=!0}catch(z){Ye(e,e.return,z)}break;case 18:try{var C=e.stateNode;n?Iv(C,!0):Iv(e.stateNode,!1)}catch(z){Ye(e,e.return,z)}break;case 22:case 23:e.memoizedState===null&&yh(e,n);break;default:yh(e,n)}}function Mh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,r=n;switch(a.tag){case 4:kg(a,r);break t;case 22:a.memoizedState===null&&Mh(a,r);break t;default:Mh(a,r)}}e=e.sibling}}function Wg(e){var n=e.alternate;n!==null&&(e.alternate=null,Wg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Kt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var nn=null,jn=!1;function Di(e,n,a){for(a=a.child;a!==null;)Yg(e,n,a),a=a.sibling}function Yg(e,n,a){if(Gt&&typeof Gt.onCommitFiberUnmount=="function")try{Gt.onCommitFiberUnmount(jt,a)}catch{}switch(a.tag){case 26:Ve||Un(a,n),Di(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ve&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ve||Un(a,n),Yo(a);var r=nn,u=jn;ls(a.type)&&(nn=a.stateNode,jn=!1),Di(e,n,a),Qv(a.stateNode,a.type,a.memoizedProps),nn=r,jn=u;break;case 5:Ve||Un(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),r=nn,u=jn,nn=null,Di(e,n,a),nn=r,jn=u,nn!==null)if(jn)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),Se=!0}catch(f){Ye(a,n,f)}else try{nn.removeChild(a.stateNode),Se=!0}catch(f){Ye(a,n,f)}break;case 18:nn!==null&&(jn?(e=nn,Pv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Vr(e)):Pv(nn,a.stateNode));break;case 4:r=nn,u=jn,nn=a.stateNode.containerInfo,jn=!0,Di(e,n,a),nn=r,jn=u;break;case 0:case 11:case 14:case 15:es(2,a,n),Ve||es(4,a,n),Di(e,n,a);break;case 1:Ve||(Un(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Ug(a,n,r)),Di(e,n,a);break;case 21:Di(e,n,a);break;case 22:Ve=(r=Ve)||a.memoizedState!==null,Di(e,n,a),Ve=r;break;case 30:Un(a,n),Di(e,n,a);break;case 7:Ve||Un(a,n),Di(e,n,a);break;default:Di(e,n,a)}}function qg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Vr(e)}catch(a){Ye(n,n.return,a)}}}function Zg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Vr(e)}catch(a){Ye(n,n.return,a)}}function ky(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Vg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Vg),n;default:throw Error(s(435,e.tag))}}function Uu(e,n){var a=ky(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=nM.bind(null,e,r);r.then(u,u)}})}function Yn(e,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],_=e,C=n,z=C;t:for(;z!==null;){switch(z.tag){case 27:if(ls(z.type)){nn=z.stateNode,jn=!1;break t}break;case 5:nn=z.stateNode,jn=!1;break t;case 3:case 4:nn=z.stateNode.containerInfo,jn=!0;break t}z=z.return}if(nn===null)throw Error(s(160));Yg(_,C,f),nn=null,jn=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Kg(n,e,a),n=n.sibling}var Ui=null;function Kg(e,n,a){var r=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var _=r[f];_.ref.impl=_.nextImpl}Yn(n,e,a),qn(e),u&4&&(es(3,e,e.return),Wo(3,e),es(5,e,e.return));break;case 1:Yn(n,e,a),qn(e),u&512&&(Ve||r===null||Un(r,r.return)),u&64&&Tn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ui,Yn(n,e,a),qn(e),u&512&&(Ve||r===null||Un(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Tn)e.stateNode=Uv(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Lt]||r[A]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Ln(r,n,a),r[A]=e,xe(r),n=r;break t;case"link":if(f=n_("link","href",u).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;case"meta":if(f=n_("meta","content",u).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[A]=e,xe(r),n=r}e.stateNode=n}else Tn||rd(f,e.type,e.stateNode);else e.stateNode=e_(f,a,e.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Ve||n.parentNode.removeChild(n)):u.count--,a===null?Tn||rd(f,e.type,e.stateNode):e_(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&fh(e,e.memoizedProps,r.memoizedProps);break;case 27:Yn(n,e,a),qn(e),u&512&&(Ve||r===null||Un(r,r.return)),r!==null&&u&4&&fh(e,e.memoizedProps,r.memoizedProps);break;case 5:if(f=ta,ta=!1,Yn(n,e,a),ta=f,qn(e),u&512&&(Ve||r===null||Un(r,r.return)),e.flags&32){n=e.stateNode;try{sr(n,""),Se=!0}catch(ut){Ye(e,e.return,ut)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,fh(e,n,r!==null?r.memoizedProps:n)),u&1024&&(xh=!0);break;case 6:if(Yn(n,e,a),qn(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,Se=!0}catch(ut){Ye(e,e.return,ut)}}break;case 3:if(Se=!1,qu=null,f=Ui,Ui=nl(n.containerInfo),Yn(n,e,a),Ui=f,qn(e),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(ut){Ye(e,e.return,ut)}xh&&(xh=!1,Qg(e)),Se=!1;break;case 4:u=ta,ta=Tn,r=Fe(),f=Ui,Ui=nl(e.stateNode.containerInfo),Yn(n,e,a),qn(e),Ui=f,Se&&qo&&(Nu=!0),Se=r,ta=u;break;case 12:Yn(n,e,a),qn(e);break;case 31:Yn(n,e,a),qn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Uu(e,n)));break;case 13:Yn(n,e,a),qn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Pu=Xt()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Uu(e,n)));break;case 22:f=e.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var C=Tn,z=Ve,$=ta;Tn=C||f,ta=$||f,Ve=z||_,Yn(n,e,a),Ve=z,ta=$,Tn=C,qn(e),u&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||_||Tn||Ve||(n=_||Ve,a=Tn,r=Ve,Tn=f||Tn,Ve=n,ns(e,2),Tn=a,Ve=r),!f&&ta||yh(e,f)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Uu(e,a))));break;case 19:Yn(n,e,a),qn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Uu(e,n)));break;case 30:u&512&&(Ve||r===null||Un(r,r.return)),u=Fe(),f=qo,_=(a&335544064)===a,C=e.memoizedProps,qo=_&&_a(C.default,C.update)!=="none",Yn(n,e,a),qn(e),_&&r!==null&&Se&&(e.flags|=4),qo=f,Se=u;break;case 21:break;case 7:u&512&&(Ve||r===null||Un(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Yn(n,e,a),qn(e)}}function qn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(Og(r)){a=r;break}r=r.return}r=null;for(var u=e.return;u!==null;){if(uh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(lh(u))break;u=u.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var C=a.stateNode,z=hh(e);Au(e,z,C,_);break;case 5:var $=a.stateNode;a.flags&32&&(sr($,""),a.flags&=-33);var ut=hh(e);Au(e,ut,$,_);break;case 3:case 4:var St=a.stateNode.containerInfo,K=hh(e);dh(e,K,St,_);break;default:throw Error(s(161))}}catch(rt){Ye(e,e.return,rt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Qg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Qg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),e=e.sibling}}function Tr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Jg(n,e),n=n.sibling;else Gg(n)}function Jg(e,n){var a=e.alternate;if(a===null)ph(e,!1);else switch(e.tag){case 3:if(Sh=ea=!1,zg(),Tr(n,e),!ea&&!Nu){if(e=ji,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var u=e[r+1];Bv(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sh=!0}ji=null;break;case 5:Tr(n,e);break;case 4:r=ea,ea=!1,Tr(n,e),ea&&(Nu=!0),ea=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?ph(e,!1):Tr(n,e));break;case 30:r=ea,u=zg(),ea=!1,Tr(n,e),ea&&(e.flags|=4);var f=e.memoizedProps,_=e.stateNode;n=va(f,_),_=va(a.memoizedProps,_);var C=_a(f.default,f.update);C==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,Jn=0,n=_h(e,a,n,_,C,f,!0),Jn!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Dr(e,e.memoizedProps.onUpdate),ji=u):u!==null&&(u.push.apply(u,ji),ji=u),ea=(e.flags&32)!==0?!0:r;break;default:Tr(n,e)}}function na(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Xg(e,n.alternate,n),n=n.sibling}function ns(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:es(4,a,a.return),ns(a,r);break;case 1:Un(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Ug(a,a.return,u),ns(a,r);break;case 27:(r&2)!==0&&Qv(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),ns(a,r);break;case 6:Yo(a);break;case 26:Un(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ve||u.parentNode.removeChild(u),ns(a,r);break;case 22:a.memoizedState===null&&ns(a,r);break;case 30:Un(a,a.return),ns(a,r);break;case 7:Un(a,a.return);default:ns(a,r)}e=e.sibling}}function Li(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=e,f=n,_=f.flags,C=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Li(u,f,a),Wo(4,f);break;case 1:if(Li(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ut){Ye(r,r.return,ut)}if(r=f,u=r.updateQueue,u!==null){var z=r.stateNode;try{var $=u.shared.hiddenCallbacks;if($!==null)for(u.shared.hiddenCallbacks=null,u=0;u<$.length;u++)x0($[u],z)}catch(ut){Ye(r,r.return,ut)}}C&&_&64&&Dg(f),Ji(f,f.return);break;case 27:(a&2)!==0&&Pg(f);case 5:f.tag!==5&&f.tag!==27||Lg(f),Li(u,f,a),C&&r===null&&_&4&&ch(f),Ji(f,f.return);break;case 6:Lg(f);break;case 26:z=f.stateNode,f.memoizedState!==null||z===null||Tn||rd(nl(z.ownerDocument),f.type,z),Li(u,f,a),C&&r===null&&_&4&&ch(f),Ji(f,f.return);break;case 12:Li(u,f,a);break;case 31:Li(u,f,a),C&&_&4&&qg(u,f);break;case 13:Li(u,f,a),C&&_&4&&Zg(u,f);break;case 22:f.memoizedState===null&&Li(u,f,a),Ji(f,f.return);break;case 30:Li(u,f,a),Ji(f,f.return);break;case 7:Ji(f,f.return);default:Li(u,f,a)}n=n.sibling}}function Eh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Uo(a))}function Th(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Uo(e))}function bi(e,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)jg(e,n,a,r),n=n.sibling;else u&&Hg(n)}function jg(e,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&wu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:bi(e,n,a,r),f&2048&&Wo(9,n);break;case 1:bi(e,n,a,r);break;case 3:bi(e,n,a,r),u&&Sh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Uo(f)));break;case 12:if(f&2048){bi(e,n,a,r),f=n.stateNode;try{var _=n.memoizedProps,C=_.id,z=_.onPostCommit;typeof z=="function"&&z(C,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch($){Ye(n,n.return,$)}}else bi(e,n,a,r);break;case 31:bi(e,n,a,r);break;case 13:bi(e,n,a,r);break;case 23:break;case 22:_=n.stateNode,C=n.alternate,n.memoizedState!==null?(u&&C!==null&&C.memoizedState===null&&wu(C),_._visibility&2?bi(e,n,a,r):Zo(e,n)):(u&&C!==null&&C.memoizedState!==null&&wu(n),_._visibility&2?bi(e,n,a,r):(_._visibility|=2,br(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Eh(C,n);break;case 24:bi(e,n,a,r),f&2048&&Th(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&($i(f.child,!0),$i(n.child,!0))),bi(e,n,a,r);break;default:bi(e,n,a,r)}}function br(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,_=n,C=a,z=r,$=_.flags;switch(_.tag){case 0:case 11:case 15:br(f,_,C,z,u),Wo(8,_);break;case 23:break;case 22:var ut=_.stateNode;_.memoizedState!==null?ut._visibility&2?br(f,_,C,z,u):Zo(f,_):(ut._visibility|=2,br(f,_,C,z,u)),u&&$&2048&&Eh(_.alternate,_);break;case 24:br(f,_,C,z,u),u&&$&2048&&Th(_.alternate,_);break;default:br(f,_,C,z,u)}n=n.sibling}}function Zo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:Zo(a,r),u&2048&&Eh(r.alternate,r);break;case 24:Zo(a,r),u&2048&&Th(r.alternate,r);break;default:Zo(a,r)}n=n.sibling}}var Hs=8192;function Gs(e,n,a){if(e.subtreeFlags&Hs)for(e=e.child;e!==null;)$g(e,n,a),e=e.sibling}function $g(e,n,a){switch(e.tag){case 26:Gs(e,n,a),e.flags&Hs&&(e.memoizedState!==null?QM(a,Ui,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&r_(a,e)));break;case 5:Gs(e,n,a),e.flags&Hs&&(e=e.stateNode,(n&335544128)===n&&r_(a,e));break;case 3:case 4:var r=Ui;Ui=nl(e.stateNode.containerInfo),Gs(e,n,a),Ui=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Hs,Hs=16777216,Gs(e,n,a),Hs=r):Gs(e,n,a));break;case 30:if((e.flags&Hs)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var u=e.stateNode;u.paired=null,li===null&&(li=new Map),li.set(r,u)}Gs(e,n,a);break;default:Gs(e,n,a)}}function tv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Ko(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,nv(r,e)}tv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ev(e),e=e.sibling}function ev(e){switch(e.tag){case 0:case 11:case 15:Ko(e),e.flags&2048&&es(9,e,e.return);break;case 3:Ko(e);break;case 12:Ko(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Lu(e)):Ko(e);break;default:Ko(e)}}function Lu(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,nv(r,e)}tv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:es(8,n,n.return),Lu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Lu(n));break;default:Lu(n)}e=e.sibling}}function nv(e,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:es(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Uo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=e;bn!==null;){r=bn;var u=r.sibling,f=r.return;if(Wg(r),r===a){bn=null;break t}if(u!==null){u.return=f,bn=u;break t}bn=f}}}var Wy={getCacheForType:function(e){var n=wn(pn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return wn(pn).controller.signal}},Yy=typeof WeakMap=="function"?WeakMap:Map,He=0,Je=null,Ae=null,we=0,We=0,ui=null,is=!1,Ar=!1,bh=!1,Ra=0,fn=0,as=0,Vs=0,Ou=0,ci=0,Rr=0,Qo=null,$n=null,Ah=!1,Pu=0,iv=0,Iu=1/0,zu=null,ss=null,rn=0,Oi=null,Xs=null,ia=0,Rh=0,Ch=null,av=null,Cr=null,wr=null,Nr=null,Jo=0,Bu=null;function fi(){return(He&2)!==0&&we!==0?we&-we:vt.T!==null?Bh():Il()}function sv(){if(ci===0)if((we&536870912)===0||ye){var e=Ms;Ms<<=1,(Ms&3932160)===0&&(Ms=262144),ci=e}else ci=536870912;return e=Nn.current,e!==null&&(e.flags|=32),ci}function Dr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=Fv(va(e.memoizedProps,a))),wr===null&&(wr=[]),wr.push(n.bind(null,r))}}function ti(e,n,a){(e===Je&&(We===2||We===9)||e.cancelPendingCommit!==null)&&(Ur(e,0),rs(e,we,ci,!1)),Yi(e,a),((He&2)===0||e!==Je)&&(e===Je&&((He&2)===0&&(Vs|=a),fn===4&&rs(e,we,ci,!1)),aa(e))}function rv(e,n,a){if((He&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ga(e,n),u=r?Ky(e,n):Nh(e,n,!0),f=r;do{if(u===0){Ar&&!r&&rs(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!qy(a)){u=Nh(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var _=0;else _=e.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var C=e;u=Qo;var z=C.current.memoizedState.isDehydrated;if(z&&(Ur(C,_).flags|=256),_=Nh(C,_,!1),_!==2&&_!==6){if(bh&&!z){C.errorRecoveryDisabledLanes|=f,Vs|=f,u=4;break t}f=$n,$n=u,f!==null&&($n===null?$n=f:$n.push.apply($n,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Ur(e,0),rs(e,n,0,!0);break}t:{switch(r=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:rs(r,n,ci,!is);break t;case 2:$n=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Pu+300-Xt(),10<u)){if(rs(r,n,ci,!is),Es(r,0,!0)!==0)break t;ia=n,r.timeoutHandle=Kh(ov.bind(null,r,a,$n,zu,Ah,n,ci,Vs,Rr,is,f,"Throttled",-0,0),u);break t}ov(r,a,$n,zu,Ah,n,ci,Vs,Rr,is,f,null,-0,0)}}break}while(!0);aa(e)}function ov(e,n,a,r,u,f,_,C,z,$,ut,St,K,rt){e.timeoutHandle=-1;var Ot=n.subtreeFlags,Qt=(f&335544064)===f;if(St=null,(Qt||Ot&8192||(Ot&16785408)===16785408)&&(St={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},li=null,$g(n,f,St),Qt&&(Ot=St,Qt=e.containerInfo,Qt=(Qt.nodeType===9?Qt:Qt.ownerDocument).__reactViewTransition,Qt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=sl.bind(Ot),Qt.finished.then(Ot,Ot))),Ot=(f&62914560)===f?Pu-Xt():(f&4194048)===f?iv-Xt():0,Ot=JM(St,Ot),Ot!==null)){ia=f,e.cancelPendingCommit=Ot(mv.bind(null,e,n,f,a,r,u,_,C,z,$,ut,St,null,K,rt)),rs(e,f,_,!$);return}mv(e,n,f,a,r,u,_,C,z,$,ut,St)}function qy(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ri(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function rs(e,n,a,r){n=Wi(e,n),n&=~Ou,n&=~Vs,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var f=31-fe(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&Ts(e,a,n)}function Fu(){return(He&6)===0?(jo(0),!1):!0}function wh(){if(Ae!==null){if(We===0)var e=Ae.return;else e=Ae,ya=Ns=null,zf(e),_r=null,Po=0,e=Ae;for(;e!==null;)Ng(e.alternate,e),e=e.return;Ae=null}}function Ur(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,vM(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ia=0,wh(),Je=e,Ae=a=xa(e.current,null),we=n,We=0,ui=null,is=!1,Ar=Ga(e,n),bh=!1,Rr=ci=Ou=Vs=as=fn=0,$n=Qo=null,Ah=!1,Ra=Wi(e,n),ql(),a}function lv(e,n){pe=null,vt.H=_u,n===vr||n===au?(n=m0(),We=3):n===Tf?(n=m0(),We=4):We=n===jf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ui=n,Ae===null&&(fn=1,xu(e,yi(n,e.current)))}function uv(){var e=Nn.current;return e===null?!0:(we&4194048)===we?Bn===null:(we&62914560)===we||(we&536870912)!==0?e===Bn:!1}function cv(){var e=vt.H;return vt.H=_u,e===null?_u:e}function fv(){var e=vt.A;return vt.A=Wy,e}function Hu(){fn=4,is||(we&4194048)!==we&&Nn.current!==null||(Ar=!0),(as&134217727)===0&&(Vs&134217727)===0||Je===null||rs(Je,we,ci,!1)}function Nh(e,n,a){var r=He;He|=2;var u=cv(),f=fv();(Je!==e||we!==n)&&(zu=null,Ur(e,n)),n=!1;var _=fn;t:do try{if(We!==0&&Ae!==null){var C=Ae,z=ui;switch(We){case 8:wh(),_=6;break t;case 3:case 2:case 9:case 6:Nn.current===null&&(n=!0);var $=We;if(We=0,ui=null,Lr(e,C,z,$),a&&Ar){_=0;break t}break;default:$=We,We=0,ui=null,Lr(e,C,z,$)}}Zy(),_=fn;break}catch(ut){lv(e,ut)}while(!0);return n&&e.shellSuspendCounter++,ya=Ns=null,He=r,vt.H=u,vt.A=f,Ae===null&&(Je=null,we=0,ql()),_}function Zy(){for(;Ae!==null;)hv(Ae)}function Ky(e,n){var a=He;He|=2;var r=cv(),u=fv();Je!==e||we!==n?(zu=null,Iu=Xt()+500,Ur(e,n)):Ar=Ga(e,n);t:do try{if(We!==0&&Ae!==null){n=Ae;var f=ui;e:switch(We){case 1:We=0,ui=null,Lr(e,n,f,1);break;case 2:case 9:if(d0(f)){We=0,ui=null,dv(n);break}n=function(){We!==2&&We!==9||Je!==e||(We=7),aa(e)},f.then(n,n);break t;case 3:We=7;break t;case 4:We=5;break t;case 7:d0(f)?(We=0,ui=null,dv(n)):(We=0,ui=null,Lr(e,n,f,7));break;case 5:var _=null;switch(Ae.tag){case 26:_=Ae.memoizedState;case 5:case 27:var C=Ae;if(_?a_(_):C.stateNode.complete){We=0,ui=null;var z=C.sibling;if(z!==null)Ae=z;else{var $=C.return;$!==null?(Ae=$,Gu($)):Ae=null}break e}}We=0,ui=null,Lr(e,n,f,5);break;case 6:We=0,ui=null,Lr(e,n,f,6);break;case 8:wh(),fn=6;break t;default:throw Error(s(462))}}Qy();break}catch(ut){lv(e,ut)}while(!0);return ya=Ns=null,vt.H=r,vt.A=u,He=a,Ae!==null?0:(Je=null,we=0,ql(),fn)}function Qy(){for(;Ae!==null&&!It();)hv(Ae)}function hv(e){var n=Cg(e.alternate,e,Ra);e.memoizedProps=e.pendingProps,n===null?Gu(e):Ae=n}function dv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=yg(a,n,n.pendingProps,n.type,void 0,we);break;case 11:n=yg(a,n,n.pendingProps,n.type.render,n.ref,we);break;case 5:zf(n);var r=n;r===En&&(ye?($l(r),r.tag===5&&r.stateNode!=null&&($e=r.stateNode)):($l(r),ye=!0));default:Ng(a,n),n=Ae=n0(n,Ra),n=Cg(a,n,Ra)}e.memoizedProps=e.pendingProps,n===null?Gu(e):Ae=n}function Lr(e,n,a,r){ya=Ns=null,zf(n),_r=null,Po=0;var u=n.return;try{if(zy(e,u,n,a,we)){fn=1,xu(e,yi(a,e.current)),Ae=null;return}}catch(f){if(u!==null)throw Ae=u,f;fn=1,xu(e,yi(a,e.current)),Ae=null;return}n.flags&32768?(ye||r===1?e=!0:Ar||(we&536870912)!==0?e=!1:(is=e=!0,(r===2||r===9||r===3||r===6)&&(r=Nn.current,r!==null&&r.tag===13&&(r.flags|=16384))),pv(n,e)):Gu(n)}function Gu(e){var n=e;do{if((n.flags&32768)!==0){pv(n,is);return}e=n.return;var a=Gy(n.alternate,n,Ra);if(a!==null){Ae=a;return}if(n=n.sibling,n!==null){Ae=n;return}Ae=n=e}while(n!==null);fn===0&&(fn=5)}function pv(e,n){do{var a=Vy(e.alternate,e);if(a!==null){a.flags&=32767,Ae=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Ae=e;return}Ae=e=a}while(e!==null);fn=6,Ae=null}function mv(e,n,a,r,u,f,_,C,z,$,ut,St){e.cancelPendingCommit=null;do Vu();while(rn!==0);if((He&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===Je&&(Ae=Je=null,we=0),Xs=n,Oi=e,ia=a,Ch=u,av=r,Jy(e,n,a,_,C,z,St)}}function Jy(e,n,a,r,u,f,_){var C=n.lanes|n.childLanes;if(Rh=C,C|=ff,Pl(e,a,C,r,u,f),wr=null,(a&335544064)===a?(Nr=by(e),r=10262):(Nr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,iM(wt,function(){return Oh(),null})):(e.callbackNode=null,e.callbackPriority=0),Ru=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=vt.T,vt.T=null,u=Ct.p,Ct.p=2,f=He,He|=4;try{Xy(e,n,a)}finally{He=f,Ct.p=u,vt.T=r}}rn=1,Ru?Cr=EM(_,e.containerInfo,Nr,Dh,Uh,$y,Lh,Oh,jy):(Dh(),Uh(),Lh())}function jy(e){if(rn!==0){var n=Oi.onRecoverableError;n(e,{componentStack:null})}}function $y(){rn===3&&(rn=0,Jg(Xs,Oi),rn=4)}function Dh(){if(rn===1){rn=0;var e=Oi,n=Xs,a=ia,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=vt.T,vt.T=null;var u=Ct.p;Ct.p=2;var f=He;He|=4;try{qo=Nu=!1,Kg(n,e,a),a=Yh;var _=Ym(e.containerInfo),C=a.focusedElem,z=a.selectionRange;if(_!==C&&C&&C.ownerDocument&&Wm(C.ownerDocument.documentElement,C)){if(z!==null&&rf(C)){var $=z.start,ut=z.end;if(ut===void 0&&(ut=$),"selectionStart"in C)C.selectionStart=$,C.selectionEnd=Math.min(ut,C.value.length);else{var St=C.ownerDocument||document,K=St&&St.defaultView||window;if(K.getSelection){var rt=K.getSelection(),Ot=C.textContent.length,Qt=Math.min(z.start,Ot),me=z.end===void 0?Qt:Math.min(z.end,Ot);!rt.extend&&Qt>me&&(_=me,me=Qt,Qt=_);var j=km(C,Qt),V=km(C,me);if(j&&V&&(rt.rangeCount!==1||rt.anchorNode!==j.node||rt.anchorOffset!==j.offset||rt.focusNode!==V.node||rt.focusOffset!==V.offset)){var it=St.createRange();it.setStart(j.node,j.offset),rt.removeAllRanges(),Qt>me?(rt.addRange(it),rt.extend(V.node,V.offset)):(it.setEnd(V.node,V.offset),rt.addRange(it))}}}}for(St=[],rt=C;rt=rt.parentNode;)rt.nodeType===1&&St.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<St.length;C++){var xt=St[C];xt.element.scrollLeft=xt.left,xt.element.scrollTop=xt.top}}Gr=!!Wh,Yh=Wh=null}finally{He=f,Ct.p=u,vt.T=r}}e.current=n,rn=2}}function Uh(){if(rn===2){rn=0;var e=Oi,n=Xs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=vt.T,vt.T=null;var r=Ct.p;Ct.p=2;var u=He;He|=4;try{Xg(e,n.alternate,n)}finally{He=u,Ct.p=r,vt.T=a}}rn=3}}function Lh(){if(rn===4||rn===3){rn=0;var e=Cr;Cr=null,Pt();var n=Oi,a=Xs,r=ia,u=av,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?rn=5:(rn=0,Xs=Oi=null,gv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ss=null),So(r),a=a.stateNode,Gt&&typeof Gt.onCommitFiberRoot=="function")try{Gt.onCommitFiberRoot(jt,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=vt.T,f=Ct.p,Ct.p=2,vt.T=null;try{for(var _=n.onRecoverableError,C=0;C<u.length;C++){var z=u[C];_(z.value,{componentStack:z.stack})}}finally{vt.T=a,Ct.p=f}}if(u=wr,_=Nr,Nr=null,u!==null&&(wr=null,_===null&&(_=[]),e!==null))for(z=0;z<u.length;z++)a=(0,u[z])(_),a!==void 0&&e.finished.finally(a);(ia&3)!==0&&Vu(),aa(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Bu?Jo++:(Jo=0,Bu=n):(Jo=0,Bu=null),jo(0)}}function gv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Uo(n)))}function Vu(){return Cr!==null&&(Cr.skipTransition(),Cr=null),Dh(),Uh(),Lh(),Oh()}function Oh(){if(rn!==5)return!1;var e=Oi,n=Rh;Rh=0;var a=So(ia),r=vt.T,u=Ct.p;try{Ct.p=32>a?32:a,vt.T=null,a=Ch,Ch=null;var f=Oi,_=ia;if(rn=0,Xs=Oi=null,ia=0,(He&6)!==0)throw Error(s(331));var C=He;if(He|=4,ev(f.current),jg(f,f.current,_,a),He=C,jo(0,!1),Gt&&typeof Gt.onPostCommitFiberRoot=="function")try{Gt.onPostCommitFiberRoot(jt,f)}catch{}return!0}finally{Ct.p=u,vt.T=r,gv(e,n)}}function vv(e,n,a){n=yi(a,n),n=Jf(e.stateNode,n,2),e=Ja(e,n,2),e!==null&&(Yi(e,2),aa(e))}function Ye(e,n,a){if(e.tag===3)vv(e,e,a);else for(;n!==null;){if(n.tag===3){vv(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ss===null||!ss.has(r))){e=yi(a,e),a=dg(2),r=Ja(n,a,2),r!==null&&(pg(a,r,n,e),Yi(r,2),aa(r));break}}n=n.return}}function Ph(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new Yy;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(bh=!0,u.add(a),e=tM.bind(null,e,n,a),n.then(e,e))}function tM(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Je===e&&(we&a)===a&&((fn===4||fn===3&&(we&62914560)===we&&300>Xt()-Pu)&&(He&2)===0?Ur(e,0):Ou|=a,Rr===we&&(Rr=0)),aa(e)}function _v(e,n){n===0&&(n=go()),e=Rs(e,n),e!==null&&(Yi(e,n),aa(e))}function eM(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),_v(e,a)}function nM(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),_v(e,a)}function iM(e,n){return Nt(e,n)}var Or=null,Pr=null,Ih=!1,Xu=!1,zh=!1,os=0;function aa(e){e!==Pr&&e.next===null&&(Pr===null?Or=Pr=e:Pr=Pr.next=e),Xu=!0,Ih||(Ih=!0,sM())}function jo(e,n){if(!zh&&Xu){zh=!0;do for(var a=!1,r=Or;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,C=r.pingedLanes;f=(1<<31-fe(42|e)+1)-1,f&=u&~(_&~C),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Mv(r,f))}else f=we,f=Es(r,r===Je?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ga(r,f)||(a=!0,Mv(r,f));r=r.next}while(a);zh=!1}}function aM(){xv()}function xv(){Xu=Ih=!1;var e=0;os!==0&&gM()&&(e=os);for(var n=Xt(),a=null,r=Or;r!==null;){var u=r.next,f=Sv(r,n);f===0?(r.next=null,a===null?Or=u:a.next=u,u===null&&(Pr=a)):(a=r,(e!==0||(f&3)!==0)&&(Xu=!0)),r=u}rn!==0&&rn!==5||jo(e),os!==0&&(os=0)}function Sv(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var _=31-fe(f),C=1<<_,z=u[_];z===-1?((C&a)===0||(C&r)!==0)&&(u[_]=mo(C,n)):z<=n&&(e.expiredLanes|=C),f&=~C}if(n=Je,a=we,a=Es(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(We===2||We===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&$t(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ga(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&$t(r),So(a)){case 2:case 8:a=X;break;case 32:a=wt;break;case 268435456:a=Ut;break;default:a=wt}return r=yv.bind(null,e),a=Nt(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&$t(r),e.callbackPriority=2,e.callbackNode=null,2}function yv(e,n){if(rn!==0&&rn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Vu()&&e.callbackNode!==a)return null;var r=we;return r=Es(e,e===Je?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(rv(e,r,n),Sv(e,Xt()),e.callbackNode!=null&&e.callbackNode===a?yv.bind(null,e):null)}function Mv(e,n){if(Vu())return null;rv(e,n,!0)}function sM(){_M(function(){(He&6)!==0?Nt(ce,aM):xv()})}function Bh(){if(os===0){var e=Ls;e===0&&(e=nr,nr<<=1,(nr&261888)===0&&(nr=256)),os=e}return os}function Ev(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Fl(e)}function rM(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=Ev((u[H]||null).action),_=r.submitter;_&&(n=(n=_[H]||null)?Ev(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var C=new Xl("action","action",null,r,u);e.push({event:C,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(os!==0){var z=new FormData(u,_);Yf(a,{pending:!0,data:z,method:u.method,action:f},null,z)}}else typeof f=="function"&&(C.preventDefault(),z=new FormData(u,_),Yf(a,{pending:!0,data:z,method:u.method,action:f},f,z))},currentTarget:u}]})}}for(var Fh=0;Fh<cf.length;Fh++){var Hh=cf[Fh],oM=Hh.toLowerCase(),lM=Hh[0].toUpperCase()+Hh.slice(1);Ni(oM,"on"+lM)}Ni(Km,"onAnimationEnd"),Ni(Qm,"onAnimationIteration"),Ni(Jm,"onAnimationStart"),Ni("dblclick","onDoubleClick"),Ni("focusin","onFocus"),Ni("focusout","onBlur"),Ni(vy,"onTransitionRun"),Ni(_y,"onTransitionStart"),Ni(xy,"onTransitionCancel"),Ni(jm,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),Ft("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ft("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ft("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ft("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ft("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ft("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function Tv(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var C=r[_],z=C.instance,$=C.currentTarget;if(C=C.listener,z!==f&&u.isPropagationStopped())break t;f=C,u.currentTarget=$;try{f(u)}catch(ut){Yl(ut)}u.currentTarget=null,f=z}else for(_=0;_<r.length;_++){if(C=r[_],z=C.instance,$=C.currentTarget,C=C.listener,z!==f&&u.isPropagationStopped())break t;f=C,u.currentTarget=$;try{f(u)}catch(ut){Yl(ut)}u.currentTarget=null,f=z}}}}function Re(e,n){var a=n[at];a===void 0&&(a=n[at]=new Set);var r=e+"__bubble";a.has(r)||(bv(n,e,2,!1),a.add(r))}function Gh(e,n,a){var r=0;n&&(r|=4),bv(a,e,r,n)}var ku="_reactListening"+Math.random().toString(36).slice(2);function Vh(e){if(!e[ku]){e[ku]=!0,Ge.forEach(function(a){a!=="selectionchange"&&(uM.has(a)||Gh(a,!1,e),Gh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[ku]||(n[ku]=!0,Gh("selectionchange",!1,n))}}function bv(e,n,a,r){switch(p_(n)){case 2:var u=eE;break;case 8:u=nE;break;default:u=ld}a=u.bind(null,n,a,e),u=void 0,!Kc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Xh(e,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var C=r.stateNode.containerInfo;if(C===u)break;if(_===4)for(_=r.return;_!==null;){var z=_.tag;if((z===3||z===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;C!==null;){if(_=oe(C),_===null)return;if(z=_.tag,z===5||z===6||z===26||z===27){r=f=_;continue t}C=C.parentNode}}r=r.return}bm(function(){var $=f,ut=qc(a),St=[];t:{var K=$m.get(e);if(K!==void 0){var rt=Xl,Ot=e;switch(e){case"keypress":if(Gl(a)===0)break t;case"keydown":case"keyup":rt=qS;break;case"focusin":Ot="focus",rt=$c;break;case"focusout":Ot="blur",rt=$c;break;case"beforeblur":case"afterblur":rt=$c;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=Cm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=PS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=jS;break;case Km:case Qm:case Jm:rt=BS;break;case jm:rt=ty;break;case"scroll":case"scrollend":rt=LS;break;case"wheel":rt=ny;break;case"copy":case"cut":case"paste":rt=HS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=Nm;break;case"submit":rt=QS;break;case"toggle":case"beforetoggle":rt=ay}var Qt=(n&4)!==0,me=!Qt&&(e==="scroll"||e==="scrollend"),j=Qt?K!==null?K+"Capture":null:K;Qt=[];for(var V=$,it;V!==null;){var xt=V;if(it=xt.stateNode,xt=xt.tag,xt!==5&&xt!==26&&xt!==27||it===null||j===null||(xt=yo(V,j),xt!=null&&Qt.push(tl(V,xt,it))),me)break;V=V.return}0<Qt.length&&(K=new rt(K,Ot,null,a,ut),St.push({event:K,listeners:Qt}))}}if((n&7)===0){t:{if(rt=e==="mouseover"||e==="pointerover",K=e==="mouseout"||e==="pointerout",rt&&a!==Yc&&(Ot=a.relatedTarget||a.fromElement)&&(oe(Ot)||Ot[ct]))break t;(K||rt)&&(Ot=ut.window===ut?ut:(rt=ut.ownerDocument)?rt.defaultView||rt.parentWindow:window,K?(rt=a.relatedTarget||a.toElement,K=$,rt=rt?oe(rt):null,rt!==null&&(me=c(rt),Qt=rt.tag,rt!==me||Qt!==5&&Qt!==27&&Qt!==6)&&(rt=null)):(K=null,rt=$),K!==rt&&(Qt=Cm,xt="onMouseLeave",j="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(Qt=Nm,xt="onPointerLeave",j="onPointerEnter",V="pointer"),me=K==null?Ot:Wt(K),it=rt==null?Ot:Wt(rt),Ot=new Qt(xt,V+"leave",K,a,ut),Ot.target=me,Ot.relatedTarget=it,xt=null,oe(ut)===$&&(Qt=new Qt(j,V+"enter",rt,a,ut),Qt.target=it,Qt.relatedTarget=me,xt=Qt),me=xt,Qt=K&&rt?D(K,rt,cM):null,K!==null&&Av(St,Ot,K,Qt,!1),rt!==null&&me!==null&&Av(St,me,rt,Qt,!0)))}t:{if(K=$?Wt($):window,rt=K.nodeName&&K.nodeName.toLowerCase(),rt==="select"||rt==="input"&&K.type==="file")var Yt=Bm;else if(Im(K))if(Fm)Yt=py;else{Yt=hy;var Ne=fy}else rt=K.nodeName,!rt||rt.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?$&&Wc($.elementType)&&(Yt=Bm):Yt=dy;if(Yt&&(Yt=Yt(e,$))){zm(St,Yt,a,ut);break t}Ne&&Ne(e,K,$)}switch(Ne=$?Wt($):window,e){case"focusin":(Im(Ne)||Ne.contentEditable==="true")&&(ur=Ne,of=$,wo=null);break;case"focusout":wo=of=ur=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,qm(St,a,ut);break;case"selectionchange":if(gy)break;case"keydown":case"keyup":qm(St,a,ut)}var te;if(ef)t:{switch(e){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else lr?Om(e,a)&&(se="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(Dm&&a.locale!=="ko"&&(lr||se!=="onCompositionStart"?se==="onCompositionEnd"&&lr&&(te=Am()):(Va=ut,Qc="value"in Va?Va.value:Va.textContent,lr=!0)),Ne=Wu($,se),0<Ne.length&&(se=new wm(se,e,null,a,ut),St.push({event:se,listeners:Ne}),te?se.data=te:(te=Pm(a),te!==null&&(se.data=te)))),(te=ry?oy(e,a):ly(e,a))&&(se=Wu($,"onBeforeInput"),0<se.length&&(Ne=new wm("onBeforeInput","beforeinput",null,a,ut),St.push({event:Ne,listeners:se}),Ne.data=te)),rM(St,e,$,a,ut)}Tv(St,n)})}function tl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Wu(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=yo(e,a),u!=null&&r.unshift(tl(e,u,f)),u=yo(e,n),u!=null&&r.push(tl(e,u,f))),e.tag===3)return r;e=e.return}return[]}function cM(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Av(e,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var C=a,z=C.alternate,$=C.stateNode;if(C=C.tag,z!==null&&z===r)break;C!==5&&C!==26&&C!==27||$===null||(z=$,u?($=yo(a,f),$!=null&&_.unshift(tl(a,$,z))):u||($=yo(a,f),$!=null&&_.push(tl(a,$,z)))),a=a.return}_.length!==0&&e.push({event:n,listeners:_})}var fM=/\r\n?/g,hM=/\u0000|\uFFFD/g;function Rv(e){return(typeof e=="string"?e:""+e).replace(fM,`
`).replace(hM,"")}function Cv(e,n){return n=Rv(n),Rv(e)===n}function qe(e,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||sr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&sr(e,""+r);else return;break;case"className":si(e,"class",r);break;case"tabIndex":si(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":si(e,a,r);break;case"style":Em(e,r,f);return;case"data":if(n!=="object"){si(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Fl(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&qe(e,n,"name",u.name,u,null),qe(e,n,"formEncType",u.formEncType,u,null),qe(e,n,"formMethod",u.formMethod,u,null),qe(e,n,"formTarget",u.formTarget,u,null)):(qe(e,n,"encType",u.encType,u,null),qe(e,n,"method",u.method,u,null),qe(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Fl(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Zi);return;case"onScroll":r!=null&&Re("scroll",e);return;case"onScrollEnd":r!=null&&Re("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Fl(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Re("beforetoggle",e),Re("toggle",e),je(e,"popover",r);break;case"xlinkActuate":Ce(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ce(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ce(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ce(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ce(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ce(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ce(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ce(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ce(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":je(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=DS.get(a)||a,je(e,a,r);else return}Se=!0}function kh(e,n,a,r,u,f){switch(a){case"style":Em(e,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")sr(e,r);else if(typeof r=="number"||typeof r=="bigint")sr(e,""+r);else return;break;case"onScroll":r!=null&&Re("scroll",e);return;case"onScrollEnd":r!=null&&Re("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!xn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=e[H]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,r,u);break t}Se=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):je(e,a,r)}return}Se=!0}function Ln(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Re("error",e),Re("load",e);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:qe(e,n,f,_,a,null)}}u&&qe(e,n,"srcSet",a.srcSet,a,null),r&&qe(e,n,"src",a.src,a,null);return;case"input":Re("invalid",e);var C=f=_=u=null,z=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var ut=a[r];if(ut!=null)switch(r){case"name":u=ut;break;case"type":_=ut;break;case"checked":z=ut;break;case"defaultChecked":$=ut;break;case"value":f=ut;break;case"defaultValue":C=ut;break;case"children":case"dangerouslySetInnerHTML":if(ut!=null)throw Error(s(137,n));break;default:qe(e,n,r,ut,a,null)}}xm(e,f,C,z,$,_,u,!1);return;case"select":Re("invalid",e),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(C=a[u],C!=null))switch(u){case"value":f=C;break;case"defaultValue":_=C;break;case"multiple":r=C;default:qe(e,n,u,C,a,null)}n=f,a=_,e.multiple=!!r,n!=null?ar(e,!!r,n,!1):a!=null&&ar(e,!!r,a,!0);return;case"textarea":Re("invalid",e),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(C=a[_],C!=null))switch(_){case"value":r=C;break;case"defaultValue":u=C;break;case"children":f=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(s(91));break;default:qe(e,n,_,C,a,null)}ym(e,r,u,f);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(r=a[z],r!=null))switch(z){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:qe(e,n,z,r,a,null)}return;case"dialog":Re("beforetoggle",e),Re("toggle",e),Re("cancel",e),Re("close",e);break;case"iframe":case"object":Re("load",e);break;case"video":case"audio":for(r=0;r<$o.length;r++)Re($o[r],e);break;case"image":Re("error",e),Re("load",e);break;case"details":Re("toggle",e);break;case"embed":case"source":case"link":Re("error",e),Re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:qe(e,n,$,r,a,null)}return;default:if(Wc(n)){for(ut in a)a.hasOwnProperty(ut)&&(r=a[ut],r!==void 0&&kh(e,n,ut,r,a,void 0));return}}for(C in a)a.hasOwnProperty(C)&&(r=a[C],r!=null&&qe(e,n,C,r,a,null))}var dM={};function pM(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,C=null,z=null,$=null,ut=null;for(rt in a){var St=a[rt];if(a.hasOwnProperty(rt)&&St!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":z=St;default:r.hasOwnProperty(rt)||qe(e,n,rt,null,r,St)}}for(var K in r){var rt=r[K];if(St=a[K],r.hasOwnProperty(K)&&(rt!=null||St!=null))switch(K){case"type":rt!==St&&(Se=!0),f=rt;break;case"name":rt!==St&&(Se=!0),u=rt;break;case"checked":rt!==St&&(Se=!0),$=rt;break;case"defaultChecked":rt!==St&&(Se=!0),ut=rt;break;case"value":rt!==St&&(Se=!0),_=rt;break;case"defaultValue":rt!==St&&(Se=!0),C=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==St&&qe(e,n,K,rt,r,St)}}Xc(e,_,C,z,$,ut,f,u);return;case"select":rt=_=C=K=null;for(f in a)if(z=a[f],a.hasOwnProperty(f)&&z!=null)switch(f){case"value":break;case"multiple":rt=z;default:r.hasOwnProperty(f)||qe(e,n,f,null,r,z)}for(u in r)if(f=r[u],z=a[u],r.hasOwnProperty(u)&&(f!=null||z!=null))switch(u){case"value":f!==z&&(Se=!0),K=f;break;case"defaultValue":f!==z&&(Se=!0),C=f;break;case"multiple":f!==z&&(Se=!0),_=f;default:f!==z&&qe(e,n,u,f,r,z)}n=C,a=_,r=rt,K!=null?ar(e,!!a,K,!1):!!r!=!!a&&(n!=null?ar(e,!!a,n,!0):ar(e,!!a,a?[]:"",!1));return;case"textarea":rt=K=null;for(C in a)if(u=a[C],a.hasOwnProperty(C)&&u!=null&&!r.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:qe(e,n,C,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":u!==f&&(Se=!0),K=u;break;case"defaultValue":u!==f&&(Se=!0),rt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&qe(e,n,_,u,r,f)}Sm(e,K,rt);return;case"option":for(var Ot in a)if(K=a[Ot],a.hasOwnProperty(Ot)&&K!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":e.selected=!1;break;default:qe(e,n,Ot,null,r,K)}for(z in r)if(K=r[z],rt=a[z],r.hasOwnProperty(z)&&K!==rt&&(K!=null||rt!=null))switch(z){case"selected":K!==rt&&(Se=!0),e.selected=K&&typeof K!="function"&&typeof K!="symbol";break;default:qe(e,n,z,K,r,rt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in a)K=a[Qt],a.hasOwnProperty(Qt)&&K!=null&&!r.hasOwnProperty(Qt)&&qe(e,n,Qt,null,r,K);for($ in r)if(K=r[$],rt=a[$],r.hasOwnProperty($)&&K!==rt&&(K!=null||rt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(s(137,n));break;default:qe(e,n,$,K,r,rt)}return;default:if(Wc(n)){for(var me in a)K=a[me],a.hasOwnProperty(me)&&K!==void 0&&!r.hasOwnProperty(me)&&kh(e,n,me,void 0,r,K);for(ut in r)K=r[ut],rt=a[ut],!r.hasOwnProperty(ut)||K===rt||K===void 0&&rt===void 0||kh(e,n,ut,K,r,rt);return}}for(var j in a)K=a[j],a.hasOwnProperty(j)&&K!=null&&!r.hasOwnProperty(j)&&qe(e,n,j,null,r,K);for(St in r)K=r[St],rt=a[St],!r.hasOwnProperty(St)||K===rt||K==null&&rt==null||qe(e,n,St,K,r,rt)}function wv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,C=u.duration;if(f&&C&&wv(_)){for(_=0,C=u.responseEnd,r+=1;r<a.length;r++){var z=a[r],$=z.startTime;if($>C)break;var ut=z.transferSize,St=z.initiatorType;ut&&wv(St)&&(z=z.responseEnd,_+=ut*(z<C?1:(C-$)/(z-$)))}if(--r,n+=8*(f+_)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Wh=null,Yh=null;function el(e){return e.nodeType===9?e:e.ownerDocument}function Nv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Dv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Uv(e,n,a,r){return a=el(a).createElement(e),a[A]=r,a[H]=n,Ln(a,e,n),xe(a),a}function qh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Zh=null;function gM(){var e=window.event;return e&&e.type==="popstate"?e===Zh?!1:(Zh=e,!0):(Zh=null,!1)}var Kh=typeof setTimeout=="function"?setTimeout:void 0,vM=typeof clearTimeout=="function"?clearTimeout:void 0,Lv=typeof Promise=="function"?Promise:void 0,Ov=typeof requestAnimationFrame=="function"?requestAnimationFrame:Kh,_M=typeof queueMicrotask=="function"?queueMicrotask:typeof Lv<"u"?function(e){return Lv.resolve(null).then(e).catch(xM)}:Kh;function xM(e){setTimeout(function(){throw e})}function ls(e){return e==="head"}function Pv(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),Vr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")id(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,id(a);for(var f=a.firstChild;f;){var _=f.nextSibling,C=f.nodeName;f[Lt]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&id(e.ownerDocument.body);a=u}while(a);Vr(n)}function Iv(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function zv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Bv(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function SM(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Qh(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return SM(n,a,e)}function yM(e){return e.documentElement.clientHeight}function MM(e){this.addEventListener("load",e),this.addEventListener("error",e)}function EM(e,n,a,r,u,f,_,C,z){var $=n.nodeType===9?n:n.ownerDocument;try{var ut=$.startViewTransition({update:function(){var K=$.defaultView,rt=K.navigation&&K.navigation.transition,Ot=$.fonts.status;r();var Qt=[];if(Ot==="loaded"&&(yM($),$.fonts.status==="loading"&&Qt.push($.fonts.ready)),Ot=Qt.length,e!==null)for(var me=e.suspenseyImages,j=0,V=0;V<me.length;V++){var it=me[V];if(!it.complete){var xt=it.getBoundingClientRect();if(0<xt.bottom&&0<xt.right&&xt.top<K.innerHeight&&xt.left<K.innerWidth){if(j+=s_(it),j>Zu){Qt.length=Ot;break}it=new Promise(MM.bind(it)),Qt.push(it)}}}if(0<Qt.length)return K=Promise.race([Promise.all(Qt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(u,u),(rt?Promise.allSettled([rt.finished,K]):K).then(f,f);if(u(),rt)return rt.finished.then(f,f);f()},types:a});$.__reactViewTransition=ut;var St=[];return ut.ready.then(function(){for(var K=$.documentElement.getAnimations({subtree:!0}),rt=0;rt<K.length;rt++){var Ot=K[rt],Qt=Ot.effect,me=Qt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){St.push(Ot),Ot=Qt.getKeyframes();for(var j=me=void 0,V=!0,it=0;it<Ot.length;it++){var xt=Ot[it],Yt=xt.width;if(me===void 0)me=Yt;else if(me!==Yt){V=!1;break}if(Yt=xt.height,j===void 0)j=Yt;else if(j!==Yt){V=!1;break}delete xt.width,delete xt.height,xt.transform==="none"&&delete xt.transform}V&&me!==void 0&&j!==void 0&&(Qt.setKeyframes(Ot),V=getComputedStyle(Qt.target,Qt.pseudoElement),V.width!==me||V.height!==j)&&(V=Ot[0],V.width=me,V.height=j,V=Ot[Ot.length-1],V.width=me,V.height=j,Qt.setKeyframes(Ot))}}_()},function(K){$.__reactViewTransition===ut&&($.__reactViewTransition=null);try{if(typeof K=="object"&&K!==null)switch(K.name){case"InvalidStateError":(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null)}K!==null&&z(K)}finally{r(),u(),_()}}),ut.finished.finally(function(){for(var K=0;K<St.length;K++)St[K].cancel();$.__reactViewTransition===ut&&($.__reactViewTransition=null),C()}),ut}catch{return r(),u(),_(),null}}function ks(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}ks.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},ks.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===e&&f.pseudoElement===n&&r.push(a[u])}return r},ks.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Fv(e){return{name:e,group:new ks("group",e),imagePair:new ks("image-pair",e),old:new ks("old",e),new:new ks("new",e)}}function hi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}hi.prototype.addEventListener=function(e,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Gv(f,e,n,a)===-1){var _=this,C=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(C=function(z){_.removeEventListener(e,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(u=_.removeEventListener.bind(_,e,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Ir(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:C,cleanup:u}),v(this._fragmentFiber.child,!1,TM,e,C,r)}this._eventListeners=f}};function TM(e,n,a,r){return M(e).addEventListener(n,a,r),!1}hi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=Gv(r,e,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Ir(u.optionsOrUseCapture),v(this._fragmentFiber.child,!1,bM,e,a,u),r.splice(n,1),f!==null&&f()}};function bM(e,n,a,r){return M(e).removeEventListener(n,a,r),!1}function Ir(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Hv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Gv(e,n,a,r){if(e.length===0)return-1;r=Hv(r);for(var u=0;u<e.length;u++){var f=e[u];if(f.type===n&&f.listener===a&&Hv(f.optionsOrUseCapture)===r)return u}return-1}hi.prototype.dispatchEvent=function(e){var n=g(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Ir(f.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Ir(f.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},hi.prototype.focus=function(e){v(this._fragmentFiber.child,!0,Vv,e,void 0,void 0)};function Vv(e,n){return e.tag===6?!1:(e=M(e),zM(e,n))}hi.prototype.focusLast=function(e){var n=[];v(this._fragmentFiber.child,!0,Jh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Vv(n[a],e);a--);};function Jh(e,n){return n.push(e),!1}hi.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=M(e),e=el(e).activeElement,e!==null&&v(this._fragmentFiber.child,!1,AM,e,void 0,void 0))};function AM(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}hi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),v(this._fragmentFiber.child,!1,RM,e,void 0,void 0)};function RM(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}hi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),v(this._fragmentFiber.child,!1,CM,e,void 0,void 0);for(var a=n=0;a<Pi.length;a++){var r=Pi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Pi[n++]=r}Pi.length=n}};function CM(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Pi=[],jh=!1;function wM(e,n,a){Pi.push({fragmentInstance:e,observer:n,instance:a}),jh||(jh=!0,BM(function(){jh=!1;var r=Pi;Pi=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}hi.prototype.getClientRects=function(){var e=[];return v(this._fragmentFiber.child,!1,NM,e,void 0,void 0),e};function NM(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}hi.prototype.getRootNode=function(e){var n=g(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},hi.prototype.compareDocumentPosition=function(e){var n=g(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,Jh,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(e),C=u.compareDocumentPosition(e),z=_&Node.DOCUMENT_POSITION_CONTAINED_BY||C&Node.DOCUMENT_POSITION_CONTAINED_BY;return C=r&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&C&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||f&&u===e||z||C?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!f&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||DM(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function DM(e,n,a,r,u){var f=oe(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=g(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=D(a,f,N),n===null?n=!1:(v(n,!0,B,f,a),f=S,S=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=D(r,f,N),n===null?n=!1:(v(n,!0,R,f,r),f=S,U=S=null,n=f!==null)),n):!1}function Xv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}hi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];v(this._fragmentFiber.child,!1,Jh,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=M(r),Xv(e,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),Xv(u,a)):M(u).scrollIntoView(e),r+=a?-1:1}};function UM(e,n){return e=M(e),kv(e,n),!1}function kv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Wv(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.addEventListener(u.type,u.attachedListener,Ir(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,C=0;C<Pi.length;C++){var z=Pi[C];(z.fragmentInstance!==n||z.observer!==f||z.instance!==e)&&(Pi[_++]=z)}Pi.length=_,f.observe(e)}),kv(e,n))}function LM(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.removeEventListener(u.type,u.attachedListener,Ir(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?wM(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function $h(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":$h(a),Kt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function OM(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Lt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Ai(e.nextSibling),e===null)break}return null}function PM(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ai(e.nextSibling),e===null))return null;return e}function Yv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ai(e.nextSibling),e===null))return null;return e}function td(e){return e.data==="$?"||e.data==="$~"}function ed(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function IM(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Ai(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var nd=null;function qv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ai(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Zv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function zM(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function BM(e){Ov(function(){Ov(function(n){return e(n)})})}function Kv(e,n,a){switch(n=el(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Qv(e,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&qe(e,n,r,null,dM,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Zi&&(e.onclick=null),Kt(e)}function id(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Kt(e)}var Ri=new Map,Jv=new Set;function nl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ca=Ct.d;Ct.d={f:FM,r:HM,D:GM,C:VM,L:XM,m:kM,X:YM,S:WM,M:qM};function FM(){var e=Ca.f(),n=Fu();return e||n}function HM(e){var n=he(e);n!==null&&n.tag===5&&n.type==="form"?$0(n):Ca.r(e)}var zr=typeof document>"u"?null:document;function jv(e,n,a){var r=zr;if(r&&typeof n=="string"&&n){var u=xi(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Jv.has(u)||(Jv.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Ln(n,"link",e),xe(n),r.head.appendChild(n)))}}function GM(e){Ca.D(e),jv("dns-prefetch",e,null)}function VM(e,n){Ca.C(e,n),jv("preconnect",e,n)}function XM(e,n,a){Ca.L(e,n,a);var r=zr;if(r&&e&&n){var u='link[rel="preload"][as="'+xi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+xi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+xi(a.imageSizes)+'"]')):u+='[href="'+xi(e)+'"]';var f=u;switch(n){case"style":f=Br(e);break;case"script":f=Fr(e)}if(!(Ri.has(f)||(e=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ri.set(f,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(il(f))||n==="script"&&r.querySelector(al(f))))){var _=r.createElement("link");Ln(_,"link",e),n==="style"&&(_[qt]=!0,_.onload=_.onerror=function(){Ke(_)}),xe(_),r.head.appendChild(_)}}}function kM(e,n){Ca.m(e,n);var a=zr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+xi(r)+'"][href="'+xi(e)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Fr(e)}if(!Ri.has(f)&&(e=O({rel:"modulepreload",href:e},n),Ri.set(f,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(f)))return}r=a.createElement("link"),Ln(r,"link",e),xe(r),a.head.appendChild(r)}}}function WM(e,n,a){Ca.S(e,n,a);var r=zr;if(r&&e){var u=be(r).hoistableStyles,f=Br(e);n=n||"default";var _=u.get(f);if(!_){var C={loading:0,preload:null};if(_=r.querySelector(il(f)))C.loading=5;else{e=O({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ri.get(f))&&ad(e,a);var z=_=r.createElement("link");xe(z),Ln(z,"link",e),z._p=new Promise(function($,ut){z.onload=$,z.onerror=ut}),z.addEventListener("load",function(){C.loading|=1}),z.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Yu(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:C},u.set(f,_)}}}function YM(e,n){Ca.X(e,n);var a=zr;if(a&&e){var r=be(a).hoistableScripts,u=Fr(e),f=r.get(u);f||(f=a.querySelector(al(u)),f||(e=O({src:e,async:!0},n),(n=Ri.get(u))&&sd(e,n),f=a.createElement("script"),xe(f),Ln(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function qM(e,n){Ca.M(e,n);var a=zr;if(a&&e){var r=be(a).hoistableScripts,u=Fr(e),f=r.get(u);f||(f=a.querySelector(al(u)),f||(e=O({src:e,async:!0,type:"module"},n),(n=Ri.get(u))&&sd(e,n),f=a.createElement("script"),xe(f),Ln(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function $v(e,n,a,r){var u=(u=Be.current)?nl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=be(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Br(a.href);var f=be(u).hoistableStyles,_=f.get(e);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,_),(f=u.querySelector(il(e)))?f._p||(_.instance=f,_.state.loading=5):(f=Ri.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ri.set(e,f)),ZM(u,e,f,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=be(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Br(e){return'href="'+xi(e)+'"'}function il(e){return'link[rel="stylesheet"]['+e+"]"}function t_(e){return O({},e,{"data-precedence":e.precedence,precedence:null})}function ZM(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[qt]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[qt]=!0,n.onload=n.onerror=Ke.bind(null,n),Ln(n,"link",a),xe(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Fr(e){return'[src="'+xi(e)+'"]'}function al(e){return"script[async]"+e}function e_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+xi(a.href)+'"]');if(r)return n.instance=r,xe(r),r;var u=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),xe(r),Ln(r,"style",u),Yu(r,a.precedence,e),n.instance=r;case"stylesheet":u=Br(a.href);var f=e.querySelector(il(u));if(f)return n.state.loading|=4,n.instance=f,xe(f),f;r=t_(a),(u=Ri.get(u))&&ad(r,u),f=(e.ownerDocument||e).createElement("link"),xe(f);var _=f;return _._p=new Promise(function(C,z){_.onload=C,_.onerror=z}),Ln(f,"link",r),n.state.loading|=4,Yu(f,a.precedence,e),n.instance=f;case"script":return f=Fr(a.src),(u=e.querySelector(al(f)))?(n.instance=u,xe(u),u):(r=a,(u=Ri.get(f))&&(r=O({},a),sd(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),xe(u),Ln(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Yu(r,a.precedence,e));return n.instance}function Yu(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var C=r[_];if(C.dataset.precedence===n)f=C;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function ad(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function sd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var qu=null;function n_(e,n,a){if(qu===null){var r=new Map,u=qu=new Map;u.set(a,r)}else u=qu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Lt]||f[A]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=e+_;var C=r.get(_);C?C.push(f):r.set(_,[f])}}return r}function rd(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function KM(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function i_(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function a_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function s_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function r_(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=s_(n),e.suspenseyImages.push(n)),e=jM.bind(e),n.decode().then(e,e))}function QM(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Br(r.href),f=n.querySelector(il(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=sl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,xe(f);return}f=n.ownerDocument||n,r=t_(r),(u=Ri.get(u))&&ad(r,u),f=f.createElement("link"),xe(f);var _=f;_._p=new Promise(function(C,z){_.onload=C,_.onerror=z}),Ln(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=sl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Zu=0;function JM(e,n){return e.stylesheets&&e.count===0&&Qu(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Qu(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Zu===0&&(Zu=62500*mM());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Qu(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Zu?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function o_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Qu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function sl(){this.count--,o_(this)}function jM(){this.imgCount--,o_(this)}var Ku=null;function Qu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ku=new Map,n.forEach($M,e),Ku=null,sl.call(e))}function $M(e,n){if(!(n.state.loading&4)){var a=Ku.get(e);if(a)var r=a.get(null);else{a=new Map,Ku.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=sl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Hr={$$typeof:tt,Provider:null,Consumer:null,_currentValue:Xe,_currentValue2:Xe,_threadCount:0};function tE(e,n,a,r,u,f,_,C,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ir(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ir(0),this.hiddenUpdates=ir(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function l_(e,n,a,r,u,f,_,C,z,$,ut,St){return e=new tE(e,n,a,_,z,$,ut,St,C),n=1,f===!0&&(n|=24),f=Qn(3,null,null,n),e.current=f,f.stateNode=e,n=yf(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},bf(f),e}function u_(e){return e?(e=hr,e):hr}function c_(e,n,a,r,u,f){u=u_(u),r.context===null?r.context=u:r.pendingContext=u,r=Qa(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Ja(e,r,n),a!==null&&(ti(a,e,n),Io(a,e,n))}function f_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function od(e,n){f_(e,n),(e=e.alternate)&&f_(e,n)}function h_(e){if(e.tag===13||e.tag===31){var n=Rs(e,67108864);n!==null&&ti(n,e,67108864),od(e,67108864)}}function d_(e){if(e.tag===13||e.tag===31){var n=fi();n=xo(n);var a=Rs(e,n);a!==null&&ti(a,e,n),od(e,n)}}var Gr=!0;function eE(e,n,a,r){var u=vt.T;vt.T=null;var f=Ct.p;try{Ct.p=2,ld(e,n,a,r)}finally{Ct.p=f,vt.T=u}}function nE(e,n,a,r){var u=vt.T;vt.T=null;var f=Ct.p;try{Ct.p=8,ld(e,n,a,r)}finally{Ct.p=f,vt.T=u}}function ld(e,n,a,r){if(Gr){var u=ud(r);if(u===null)Xh(e,n,r,Ju,a),m_(e,r);else if(aE(u,e,n,a,r))r.stopPropagation();else if(m_(e,r),n&4&&-1<iE.indexOf(e)){for(;u!==null;){var f=he(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=pa(f.pendingLanes);if(_!==0){var C=f;for(C.pendingLanes|=2,C.entangledLanes|=2;_;){var z=1<<31-fe(_);C.entanglements[1]|=z,_&=~z}aa(f),(He&6)===0&&(Iu=Xt()+500,jo(0))}}break;case 31:case 13:C=Rs(f,2),C!==null&&ti(C,f,2),Fu(),od(f,2)}if(f=ud(r),f===null&&Xh(e,n,r,Ju,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Xh(e,n,r,null,a)}}function ud(e){return e=qc(e),cd(e)}var Ju=null;function cd(e){if(Ju=null,e=oe(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Ju=e,null}function p_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ie()){case ce:return 2;case X:return 8;case wt:case yt:return 32;case Ut:return 268435456;default:return 32}default:return 32}}var fd=!1,us=null,cs=null,fs=null,rl=new Map,ol=new Map,hs=[],iE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function m_(e,n){switch(e){case"focusin":case"focusout":us=null;break;case"dragenter":case"dragleave":cs=null;break;case"mouseover":case"mouseout":fs=null;break;case"pointerover":case"pointerout":rl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(e,n,a,r,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=he(n),n!==null&&h_(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function aE(e,n,a,r,u){switch(n){case"focusin":return us=ll(us,e,n,a,r,u),!0;case"dragenter":return cs=ll(cs,e,n,a,r,u),!0;case"mouseover":return fs=ll(fs,e,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return rl.set(f,ll(rl.get(f)||null,e,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,ol.set(f,ll(ol.get(f)||null,e,n,a,r,u)),!0}return!1}function g_(e){var n=oe(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,zl(e.priority,function(){d_(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,zl(e.priority,function(){d_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ju(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=ud(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Yc=r,a.target.dispatchEvent(r),Yc=null}else return n=he(a),n!==null&&h_(n),e.blockedOn=a,!1;n.shift()}return!0}function v_(e,n,a){ju(e)&&a.delete(n)}function sE(){fd=!1,us!==null&&ju(us)&&(us=null),cs!==null&&ju(cs)&&(cs=null),fs!==null&&ju(fs)&&(fs=null),rl.forEach(v_),ol.forEach(v_)}function $u(e,n){e.blockedOn===n&&(e.blockedOn=null,fd||(fd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,sE)))}var tc=null;function __(e){tc!==e&&(tc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){tc===e&&(tc=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(cd(r||a)===null)continue;break}var f=he(a);f!==null&&(e.splice(n,3),n-=3,Yf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Vr(e){function n(z){return $u(z,e)}us!==null&&$u(us,e),cs!==null&&$u(cs,e),fs!==null&&$u(fs,e),rl.forEach(n),ol.forEach(n);for(var a=0;a<hs.length;a++){var r=hs[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<hs.length&&(a=hs[0],a.blockedOn===null);)g_(a),a.blockedOn===null&&hs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[H]||null;if(typeof f=="function")_||__(a);else if(_){var C=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[H]||null)C=_.formAction;else if(cd(u)!==null)continue}else C=_.action;typeof C=="function"?a[r+1]=C:(a.splice(r,3),r-=3),__(a)}}}function x_(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function hd(e){this._internalRoot=e}ec.prototype.render=hd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=fi();c_(a,r,e,n,null,null)},ec.prototype.unmount=hd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;c_(e.current,2,null,e,null,null),Fu(),n[ct]=null}};function ec(e){this._internalRoot=e}ec.prototype.unstable_scheduleHydration=function(e){if(e){var n=Il();e={blockedOn:null,target:e,priority:n};for(var a=0;a<hs.length&&n!==0&&n<hs[a].priority;a++);hs.splice(a,0,e),a===0&&g_(e)}};var S_=t.version;if(S_!=="19.3.0")throw Error(s(527,S_,"19.3.0"));Ct.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?x(e):null,e=e===null?null:e.stateNode,e};var rE={bundleType:0,version:"19.3.0",rendererPackageName:"react-dom",currentDispatcherRef:vt,reconcilerVersion:"19.3.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nc.isDisabled&&nc.supportsFiber)try{jt=nc.inject(rE),Gt=nc}catch{}}return cl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=ug,f=cg,_=fg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=l_(e,1,!1,null,null,a,r,null,u,f,_,x_),e[ct]=n.current,Vh(e),new hd(n)},cl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",f=ug,_=cg,C=fg,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(C=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=l_(e,1,!0,n,a??null,r,u,z,f,_,C,x_),n.context=u_(null),a=n.current,r=fi(),r=xo(r),u=Qa(r),u.callback=null,Ja(a,u,r),a=r,n.current.lanes=a,Yi(n,a),aa(n),e[ct]=n.current,Vh(e),new ec(n)},cl.version="19.3.0",cl}var N_;function _E(){if(N_)return md.exports;N_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),md.exports=vE(),md.exports}var xE=_E();const SE={es:{locale:"es-ES",nav:{pieces:"Prendas",fabrics:"Tejidos"},bag:"Bolsa",kicker:"Otoño · seis piezas, seis tejidos",title:"Ropa que se elige por cómo cae.",lede:"Cada prenda cuelga aquí con el peso y la caída de su tela. Pasa el cursor: es aire. Arrastra una prenda: es tu mano.",ledeTouch:"Cada prenda cuelga aquí con el peso y la caída de su tela. Desliza el dedo: es aire. Toca una prenda para verla de cerca.",sort:"Ordenar",sorts:{drape:"Más fluida",weight:"Más ligera",price:"Precio"},filter:"Peso",filters:{all:"Todo",light:"Ligero",mid:"Medio",heavy:"Pesado",sheer:"Translúcido"},gust:"Ráfaga de aire",hint:"Toca una prenda para ver su ficha",legendTitle:"Cómo leer una tela",legend:[["Gramaje","Lo que pesa un metro cuadrado. Por debajo de 120 g/m² la tela flota; por encima de 300 abriga y cae recta."],["Caída","Cuánto se dobla bajo su propio peso. Fluida: sigue al cuerpo. Estructurada: mantiene la forma que le da el corte."],["Aire","Cuánto la mueve una corriente. Es lo que notas al andar, al abrir una ventana o en una terraza en septiembre."]],meters:{weight:"Peso",drape:"Caída",air:"Aire"},meterEnds:{weight:["ligera","pesada"],drape:["estructurada","fluida"],air:["quieta","vuela"]},composition:"Composición",origin:"Origen",care:"Cuidado",gsm:"Gramaje",size:"Talla",add:"Añadir a la bolsa",added:"Añadida",compare:"Comparar la caída con",compareNone:"Nada",close:"Cerrar",bagTitle:"Tu bolsa",bagEmpty:"Tu bolsa está vacía. Las prendas siguen en el perchero.",remove:"Quitar",total:"Total",checkout:"Pagar",checkoutNote:"Demo: no se realiza ningún cobro.",footer:"MUSE es una marca ficticia. Las telas son simulaciones físicas ilustrativas; las prendas no existen.",noGL:"Tu navegador no muestra 3D, así que ves las prendas en lista."},en:{locale:"en-GB",nav:{pieces:"Pieces",fabrics:"Fabrics"},bag:"Bag",kicker:"Autumn · six pieces, six fabrics",title:"Clothes you choose by how they fall.",lede:"Every piece hangs here with the weight and drape of its fabric. Move the cursor: that's air. Drag a garment: that's your hand.",ledeTouch:"Every piece hangs here with the weight and drape of its fabric. Swipe: that's air. Tap a garment to see it up close.",sort:"Sort",sorts:{drape:"Most fluid",weight:"Lightest",price:"Price"},filter:"Weight",filters:{all:"All",light:"Light",mid:"Medium",heavy:"Heavy",sheer:"Sheer"},gust:"Gust of air",hint:"Tap a garment to see its details",legendTitle:"How to read a fabric",legend:[["Weight","What a square metre weighs. Under 120 g/m² a fabric floats; over 300 it keeps you warm and falls straight."],["Drape","How much it folds under its own weight. Fluid follows the body. Structured holds the shape of the cut."],["Air","How much a draught moves it. It's what you notice walking, opening a window, or on a terrace in September."]],meters:{weight:"Weight",drape:"Drape",air:"Air"},meterEnds:{weight:["light","heavy"],drape:["structured","fluid"],air:["still","flies"]},composition:"Composition",origin:"Origin",care:"Care",gsm:"Weight",size:"Size",add:"Add to bag",added:"Added",compare:"Compare the drape with",compareNone:"None",close:"Close",bagTitle:"Your bag",bagEmpty:"Your bag is empty. The pieces are still on the rail.",remove:"Remove",total:"Total",checkout:"Check out",checkoutNote:"Demo: nothing is charged.",footer:"MUSE is a fictional brand. Fabrics are illustrative physical simulations; the garments do not exist.",noGL:"Your browser can't show 3D, so the pieces are listed instead."}},Xr={silk:{id:"silk",name:{es:"Crepé de seda",en:"Silk crepe de chine"},composition:{es:"100 % seda",en:"100% silk"},origin:{es:"Tejido en Como, Italia",en:"Woven in Como, Italy"},care:{es:"Lavado a mano en frío",en:"Cold hand wash"},gsm:85,drape:.92,sheer:!1,weave:"crepe"},linen:{id:"linen",name:{es:"Lino lavado",en:"Washed linen"},composition:{es:"100 % lino",en:"100% linen"},origin:{es:"Tejido en Flandes, Bélgica",en:"Woven in Flanders, Belgium"},care:{es:"Lavadora a 30 °C",en:"Machine wash 30 °C"},gsm:165,drape:.42,sheer:!1,weave:"plain"},wool:{id:"wool",name:{es:"Lana doble faz",en:"Double-face wool"},composition:{es:"90 % lana, 10 % cachemira",en:"90% wool, 10% cashmere"},origin:{es:"Tejido en Biella, Italia",en:"Woven in Biella, Italy"},care:{es:"Limpieza en seco",en:"Dry clean"},gsm:540,drape:.16,sheer:!1,weave:"doubleface"},merino:{id:"merino",name:{es:"Punto de merino",en:"Merino knit"},composition:{es:"100 % lana merino extrafina",en:"100% extra-fine merino"},origin:{es:"Tricotado en Oporto, Portugal",en:"Knitted in Porto, Portugal"},care:{es:"Lavado a mano, secar en plano",en:"Hand wash, dry flat"},gsm:280,drape:.5,sheer:!1,knit:!0,weave:"knit"},organza:{id:"organza",name:{es:"Organza de seda",en:"Silk organza"},composition:{es:"100 % seda",en:"100% silk"},origin:{es:"Tejido en Lyon, Francia",en:"Woven in Lyon, France"},care:{es:"Limpieza en seco",en:"Dry clean"},gsm:38,drape:.58,sheer:!0,weave:"organza"},satin:{id:"satin",name:{es:"Satén de viscosa",en:"Viscose satin"},composition:{es:"100 % viscosa de origen certificado",en:"100% certified viscose"},origin:{es:"Tejido en Guimarães, Portugal",en:"Woven in Guimarães, Portugal"},care:{es:"Lavado a mano en frío",en:"Cold hand wash"},gsm:120,drape:.86,sheer:!1,weave:"satin"}},Ss=[{id:"wrap",name:{es:"Vestido cruzado",en:"Wrap dress"},note:{es:"Cae pegado al cuerpo y se mueve un paso después que tú.",en:"Falls close to the body and moves a step after you."},price:290,color:"#9a4a30",fabric:Xr.silk,silhouette:"dress"},{id:"shirt",name:{es:"Camisa de lino",en:"Linen shirt"},note:{es:"Se arruga con intención y mantiene el aire entre tela y piel.",en:"Creases on purpose and keeps air between cloth and skin."},price:140,color:"#a9b8c6",fabric:Xr.linen,silhouette:"shirt"},{id:"coat",name:{es:"Abrigo largo",en:"Long coat"},note:{es:"Cae recto, pesa lo justo y no se inmuta con el viento.",en:"Falls straight, weighs just enough and ignores the wind."},price:590,color:"#a0774d",fabric:Xr.wool,silhouette:"coat"},{id:"sweater",name:{es:"Jersey de merino",en:"Merino sweater"},note:{es:"Cede y vuelve: el punto se estira con el gesto.",en:"Gives and returns: the knit stretches with every gesture."},price:180,color:"#6d7a62",fabric:Xr.merino,silhouette:"sweater"},{id:"blouse",name:{es:"Blusa de organza",en:"Organza blouse"},note:{es:"Casi no pesa: la luz y el aire la atraviesan.",en:"Almost weightless: light and air pass straight through."},price:210,color:"#dcb3a6",fabric:Xr.organza,silhouette:"blouse"},{id:"skirt",name:{es:"Falda al bies",en:"Bias-cut skirt"},note:{es:"Cortada en diagonal para que el satén caiga como agua.",en:"Cut on the diagonal so the satin falls like water."},price:160,color:"#1f2840",fabric:Xr.satin,silhouette:"skirt"}];function yE(o){return{wind:Math.pow(100/o.gsm,.7),damping:.012+.03*Math.min(1,o.gsm/540),bend:1-o.drape,stretch:o.knit?.72:1,iterations:14}}const ME=o=>({weight:Math.min(1,o.gsm/540),drape:o.drape,air:Math.min(1,Math.pow(100/o.gsm,.7)/2)}),EE=o=>o<120?"light":o<=300?"mid":"heavy";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zp="186",TE=0,D_=1,bE=2,Sl=1,AE=2,vl=3,js=0,ni=1,Hi=2,Ia=0,yl=1,U_=2,L_=3,O_=4,RE=5,io=100,CE=101,wE=102,NE=103,DE=104,UE=200,LE=201,OE=202,PE=203,Hx=204,Gx=205,IE=206,zE=207,BE=208,FE=209,HE=210,GE=211,VE=212,XE=213,kE=214,np=0,ip=1,ap=2,Al=3,sp=4,rp=5,op=6,lp=7,Vx=0,WE=1,YE=2,ca=0,Xx=1,kx=2,Wx=3,Kp=4,Yx=5,qx=6,Zx=7,Kx=300,$s=301,lo=302,xd=303,Sd=304,zc=306,up=1e3,Pa=1001,cp=1002,Pn=1003,qE=1004,ic=1005,Gn=1006,yd=1007,Qs=1008,mi=1009,Qx=1010,Jx=1011,Rl=1012,Qp=1013,fa=1014,la=1015,ha=1016,Jp=1017,jp=1018,Cl=1020,jx=35902,$x=35899,tS=1021,eS=1022,Vi=1023,Ba=1026,Js=1027,nS=1028,$p=1029,tr=1030,tm=1031,em=1033,bc=33776,Ac=33777,Rc=33778,Cc=33779,fp=35840,hp=35841,dp=35842,pp=35843,mp=36196,gp=37492,vp=37496,_p=37488,xp=37489,Nc=37490,Sp=37491,yp=37808,Mp=37809,Ep=37810,Tp=37811,bp=37812,Ap=37813,Rp=37814,Cp=37815,wp=37816,Np=37817,Dp=37818,Up=37819,Lp=37820,Op=37821,Pp=36492,Ip=36494,zp=36495,Bp=36283,Fp=36284,Dc=36285,Hp=36286,ZE=3200,KE=3201,Gp=0,QE=1,xs="",ei="srgb",Uc="srgb-linear",Lc="linear",Ze="srgb",Md=7680,JE=519,jE=512,$E=513,tT=514,nm=515,eT=516,nT=517,im=518,iT=519,aT=35044,sT=35048,P_="300 es",ua=2e3,wl=2001;function rT(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Oc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function oT(){const o=Oc("canvas");return o.style.display="block",o}const I_={};function z_(...o){const t="THREE."+o.shift();console.log(t,...o)}function iS(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function le(...o){o=iS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function ze(...o){o=iS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function ro(...o){const t=o.join(" ");t in I_||(I_[t]=!0,le(...o))}function lT(o,t,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const uT={[np]:ip,[ap]:op,[sp]:lp,[Al]:rp,[ip]:np,[op]:ap,[lp]:sp,[rp]:Al};class er{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let B_=1234567;const Ml=Math.PI/180,Nl=180/Math.PI;function co(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]).toLowerCase()}function Me(o,t,i){return Math.max(t,Math.min(i,o))}function am(o,t){return(o%t+t)%t}function cT(o,t,i,s,l){return s+(o-t)*(l-s)/(i-t)}function fT(o,t,i){return o!==t?(i-o)/(t-o):0}function El(o,t,i){return(1-i)*o+i*t}function hT(o,t,i,s){return El(o,t,1-Math.exp(-i*s))}function dT(o,t=1){return t-Math.abs(am(o,t*2)-t)}function pT(o,t,i){return o<=t?0:o>=i?1:(o=(o-t)/(i-t),o*o*(3-2*o))}function mT(o,t,i){return o<=t?0:o>=i?1:(o=(o-t)/(i-t),o*o*o*(o*(o*6-15)+10))}function gT(o,t){return o+Math.floor(Math.random()*(t-o+1))}function vT(o,t){return o+Math.random()*(t-o)}function _T(o){return o*(.5-Math.random())}function xT(o){o!==void 0&&(B_=o);let t=B_+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ST(o){return o*Ml}function yT(o){return o*Nl}function MT(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function ET(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function TT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function bT(o,t,i,s,l){const c=Math.cos,h=Math.sin,d=c(i/2),p=h(i/2),m=c((t+s)/2),x=h((t+s)/2),v=c((t-s)/2),g=h((t-s)/2),y=c((s-t)/2),b=h((s-t)/2);switch(l){case"XYX":o.set(d*x,p*v,p*g,d*m);break;case"YZY":o.set(p*g,d*x,p*v,d*m);break;case"ZXZ":o.set(p*v,p*g,d*x,d*m);break;case"XZX":o.set(d*x,p*b,p*y,d*m);break;case"YXY":o.set(p*y,d*x,p*b,d*m);break;case"ZYZ":o.set(p*b,p*y,d*x,d*m);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function ao(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:case Uint8ClampedArray:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Zn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const AT={DEG2RAD:Ml,RAD2DEG:Nl,generateUUID:co,clamp:Me,euclideanModulo:am,mapLinear:cT,inverseLerp:fT,lerp:El,damp:hT,pingpong:dT,smoothstep:pT,smootherstep:mT,randInt:gT,randFloat:vT,randFloatSpread:_T,seededRandom:xT,degToRad:ST,radToDeg:yT,isPowerOfTwo:MT,ceilPowerOfTwo:ET,floorPowerOfTwo:TT,setQuaternionFromProperEuler:bT,normalize:Zn,denormalize:ao},dm=class dm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Me(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dm.prototype.isVector2=!0;let ee=dm;class fo{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let p=s[l+0],m=s[l+1],x=s[l+2],v=s[l+3],g=c[h+0],y=c[h+1],b=c[h+2],w=c[h+3];if(v!==w||p!==g||m!==y||x!==b){let M=p*g+m*y+x*b+v*w;M<0&&(g=-g,y=-y,b=-b,w=-w,M=-M);let S=1-d;if(M<.9995){const U=Math.acos(M),B=Math.sin(U);S=Math.sin(S*U)/B,d=Math.sin(d*U)/B,p=p*S+g*d,m=m*S+y*d,x=x*S+b*d,v=v*S+w*d}else{p=p*S+g*d,m=m*S+y*d,x=x*S+b*d,v=v*S+w*d;const U=1/Math.sqrt(p*p+m*m+x*x+v*v);p*=U,m*=U,x*=U,v*=U}}t[i]=p,t[i+1]=m,t[i+2]=x,t[i+3]=v}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],p=s[l+1],m=s[l+2],x=s[l+3],v=c[h],g=c[h+1],y=c[h+2],b=c[h+3];return t[i]=d*b+x*v+p*y-m*g,t[i+1]=p*b+x*g+m*v-d*y,t[i+2]=m*b+x*y+d*g-p*v,t[i+3]=x*b-d*v-p*g-m*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(s/2),x=d(l/2),v=d(c/2),g=p(s/2),y=p(l/2),b=p(c/2);switch(h){case"XYZ":this._x=g*x*v+m*y*b,this._y=m*y*v-g*x*b,this._z=m*x*b+g*y*v,this._w=m*x*v-g*y*b;break;case"YXZ":this._x=g*x*v+m*y*b,this._y=m*y*v-g*x*b,this._z=m*x*b-g*y*v,this._w=m*x*v+g*y*b;break;case"ZXY":this._x=g*x*v-m*y*b,this._y=m*y*v+g*x*b,this._z=m*x*b+g*y*v,this._w=m*x*v-g*y*b;break;case"ZYX":this._x=g*x*v-m*y*b,this._y=m*y*v+g*x*b,this._z=m*x*b-g*y*v,this._w=m*x*v+g*y*b;break;case"YZX":this._x=g*x*v+m*y*b,this._y=m*y*v+g*x*b,this._z=m*x*b-g*y*v,this._w=m*x*v-g*y*b;break;case"XZY":this._x=g*x*v-m*y*b,this._y=m*y*v-g*x*b,this._z=m*x*b+g*y*v,this._w=m*x*v+g*y*b;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],x=i[6],v=i[10],g=s+d+v;if(g>0){const y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(x-p)*y,this._y=(c-m)*y,this._z=(h-l)*y}else if(s>d&&s>v){const y=2*Math.sqrt(1+s-d-v);this._w=(x-p)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(c+m)/y}else if(d>v){const y=2*Math.sqrt(1+d-s-v);this._w=(c-m)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(p+x)/y}else{const y=2*Math.sqrt(1+v-s-d);this._w=(h-l)/y,this._x=(c+m)/y,this._y=(p+x)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,p=i._y,m=i._z,x=i._w;return this._x=s*x+h*d+l*m-c*p,this._y=l*x+h*p+c*d-s*m,this._z=c*x+h*m+s*p-l*d,this._w=h*x-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,c=t._z,h=t._w,d=this.dot(t);d<0&&(s=-s,l=-l,c=-c,h=-h,d=-d);let p=1-i;if(d<.9995){const m=Math.acos(d),x=Math.sin(m);p=Math.sin(p*m)/x,i=Math.sin(i*m)/x,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+h*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pm=class pm{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(F_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(F_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*s),x=2*(d*i-c*l),v=2*(c*s-h*i);return this.x=i+p*m+h*v-d*x,this.y=s+p*x+d*m-c*v,this.z=l+p*v+c*x-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this.z=Me(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this.z=Me(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Ed.copy(this).projectOnVector(t),this.sub(Ed)}reflect(t){return this.sub(Ed.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Me(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pm.prototype.isVector3=!0;let q=pm;const Ed=new q,F_=new fo,mm=class mm{constructor(t,i,s,l,c,h,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m)}set(t,i,s,l,c,h,d,p,m){const x=this.elements;return x[0]=t,x[1]=l,x[2]=d,x[3]=i,x[4]=c,x[5]=p,x[6]=s,x[7]=h,x[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],x=s[4],v=s[7],g=s[2],y=s[5],b=s[8],w=l[0],M=l[3],S=l[6],U=l[1],B=l[4],R=l[7],N=l[2],D=l[5],O=l[8];return c[0]=h*w+d*U+p*N,c[3]=h*M+d*B+p*D,c[6]=h*S+d*R+p*O,c[1]=m*w+x*U+v*N,c[4]=m*M+x*B+v*D,c[7]=m*S+x*R+v*O,c[2]=g*w+y*U+b*N,c[5]=g*M+y*B+b*D,c[8]=g*S+y*R+b*O,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],x=t[8];return i*h*x-i*d*m-s*c*x+s*d*p+l*c*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],x=t[8],v=x*h-d*m,g=d*p-x*c,y=m*c-h*p,b=i*v+s*g+l*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=v*w,t[1]=(l*m-x*s)*w,t[2]=(d*s-l*h)*w,t[3]=g*w,t[4]=(x*i-l*p)*w,t[5]=(l*c-d*i)*w,t[6]=y*w,t[7]=(s*p-m*i)*w,t[8]=(h*i-s*c)*w,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return ro("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Td.makeScale(t,i)),this}rotate(t){return ro("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Td.makeRotation(-t)),this}translate(t,i){return ro("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Td.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mm.prototype.isMatrix3=!0;let de=mm;const Td=new de,H_=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G_=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function RT(){const o={enabled:!0,workingColorSpace:Uc,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Ze&&(l.r=za(l.r),l.g=za(l.g),l.b=za(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ze&&(l.r=oo(l.r),l.g=oo(l.g),l.b=oo(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===xs?Lc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,c){return ro("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,c)},toWorkingColorSpace:function(l,c){return ro("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,c)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Uc]:{primaries:t,whitePoint:s,transfer:Lc,toXYZ:H_,fromXYZ:G_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:t,whitePoint:s,transfer:Ze,toXYZ:H_,fromXYZ:G_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),o}const Le=RT();function za(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function oo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let kr;class CT{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{kr===void 0&&(kr=Oc("canvas")),kr.width=t.width,kr.height=t.height;const l=kr.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=kr}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Oc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=za(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(za(i[s]/255)*255):i[s]=za(i[s]);return{data:i,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wT=0;class sm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wT++}),this.uuid=co(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(bd(l[h].image)):c.push(bd(l[h]))}else c=bd(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?CT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}let NT=0;const Ad=new q;class In extends er{constructor(t=In.DEFAULT_IMAGE,i=In.DEFAULT_MAPPING,s=Pa,l=Pa,c=Gn,h=Qs,d=Vi,p=mi,m=In.DEFAULT_ANISOTROPY,x=xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:NT++}),this.uuid=co(),this.name="",this.source=new sm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ad).x}get height(){return this.source.getSize(Ad).y}get depth(){return this.source.getSize(Ad).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){le(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){le(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kx)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case up:t.x=t.x-Math.floor(t.x);break;case Pa:t.x=t.x<0?0:1;break;case cp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case up:t.y=t.y-Math.floor(t.y);break;case Pa:t.y=t.y<0?0:1;break;case cp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Kx;In.DEFAULT_ANISOTROPY=1;const gm=class gm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],x=p[4],v=p[8],g=p[1],y=p[5],b=p[9],w=p[2],M=p[6],S=p[10];if(Math.abs(x-g)<.01&&Math.abs(v-w)<.01&&Math.abs(b-M)<.01){if(Math.abs(x+g)<.1&&Math.abs(v+w)<.1&&Math.abs(b+M)<.1&&Math.abs(m+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const B=(m+1)/2,R=(y+1)/2,N=(S+1)/2,D=(x+g)/4,O=(v+w)/4,T=(b+M)/4;return B>R&&B>N?B<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(B),l=D/s,c=O/s):R>N?R<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(R),s=D/l,c=T/l):N<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(N),s=O/c,l=T/c),this.set(s,l,c,i),this}let U=Math.sqrt((M-b)*(M-b)+(v-w)*(v-w)+(g-x)*(g-x));return Math.abs(U)<.001&&(U=1),this.x=(M-b)/U,this.y=(v-w)/U,this.z=(g-x)/U,this.w=Math.acos((m+y+S-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this.z=Me(this.z,t.z,i.z),this.w=Me(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this.z=Me(this.z,t,i),this.w=Me(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gm.prototype.isVector4=!0;let on=gm;class DT extends er{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new on(0,0,t,i),this.scissorTest=!1,this.viewport=new on(0,0,t,i),this.textures=[];const l={width:t,height:i,depth:s.depth},c=new In(l),h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new sm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends DT{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class aS extends In{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class UT extends In{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ic=class Ic{constructor(t,i,s,l,c,h,d,p,m,x,v,g,y,b,w,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m,x,v,g,y,b,w,M)}set(t,i,s,l,c,h,d,p,m,x,v,g,y,b,w,M){const S=this.elements;return S[0]=t,S[4]=i,S[8]=s,S[12]=l,S[1]=c,S[5]=h,S[9]=d,S[13]=p,S[2]=m,S[6]=x,S[10]=v,S[14]=g,S[3]=y,S[7]=b,S[11]=w,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ic().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/Wr.setFromMatrixColumn(t,0).length(),c=1/Wr.setFromMatrixColumn(t,1).length(),h=1/Wr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),x=Math.cos(c),v=Math.sin(c);if(t.order==="XYZ"){const g=h*x,y=h*v,b=d*x,w=d*v;i[0]=p*x,i[4]=-p*v,i[8]=m,i[1]=y+b*m,i[5]=g-w*m,i[9]=-d*p,i[2]=w-g*m,i[6]=b+y*m,i[10]=h*p}else if(t.order==="YXZ"){const g=p*x,y=p*v,b=m*x,w=m*v;i[0]=g+w*d,i[4]=b*d-y,i[8]=h*m,i[1]=h*v,i[5]=h*x,i[9]=-d,i[2]=y*d-b,i[6]=w+g*d,i[10]=h*p}else if(t.order==="ZXY"){const g=p*x,y=p*v,b=m*x,w=m*v;i[0]=g-w*d,i[4]=-h*v,i[8]=b+y*d,i[1]=y+b*d,i[5]=h*x,i[9]=w-g*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const g=h*x,y=h*v,b=d*x,w=d*v;i[0]=p*x,i[4]=b*m-y,i[8]=g*m+w,i[1]=p*v,i[5]=w*m+g,i[9]=y*m-b,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const g=h*p,y=h*m,b=d*p,w=d*m;i[0]=p*x,i[4]=w-g*v,i[8]=b*v+y,i[1]=v,i[5]=h*x,i[9]=-d*x,i[2]=-m*x,i[6]=y*v+b,i[10]=g-w*v}else if(t.order==="XZY"){const g=h*p,y=h*m,b=d*p,w=d*m;i[0]=p*x,i[4]=-v,i[8]=m*x,i[1]=g*v+w,i[5]=h*x,i[9]=y*v-b,i[2]=b*v-y,i[6]=d*x,i[10]=w*v+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(LT,t,OT)}lookAt(t,i,s){const l=this.elements;return di.subVectors(t,i),di.lengthSq()===0&&(di.z=1),di.normalize(),ps.crossVectors(s,di),ps.lengthSq()===0&&(Math.abs(s.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),ps.crossVectors(s,di)),ps.normalize(),ac.crossVectors(di,ps),l[0]=ps.x,l[4]=ac.x,l[8]=di.x,l[1]=ps.y,l[5]=ac.y,l[9]=di.y,l[2]=ps.z,l[6]=ac.z,l[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],x=s[1],v=s[5],g=s[9],y=s[13],b=s[2],w=s[6],M=s[10],S=s[14],U=s[3],B=s[7],R=s[11],N=s[15],D=l[0],O=l[4],T=l[8],L=l[12],I=l[1],G=l[5],W=l[9],nt=l[13],Z=l[2],tt=l[6],Y=l[10],Q=l[14],ft=l[3],lt=l[7],dt=l[11],Et=l[15];return c[0]=h*D+d*I+p*Z+m*ft,c[4]=h*O+d*G+p*tt+m*lt,c[8]=h*T+d*W+p*Y+m*dt,c[12]=h*L+d*nt+p*Q+m*Et,c[1]=x*D+v*I+g*Z+y*ft,c[5]=x*O+v*G+g*tt+y*lt,c[9]=x*T+v*W+g*Y+y*dt,c[13]=x*L+v*nt+g*Q+y*Et,c[2]=b*D+w*I+M*Z+S*ft,c[6]=b*O+w*G+M*tt+S*lt,c[10]=b*T+w*W+M*Y+S*dt,c[14]=b*L+w*nt+M*Q+S*Et,c[3]=U*D+B*I+R*Z+N*ft,c[7]=U*O+B*G+R*tt+N*lt,c[11]=U*T+B*W+R*Y+N*dt,c[15]=U*L+B*nt+R*Q+N*Et,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],p=t[9],m=t[13],x=t[2],v=t[6],g=t[10],y=t[14],b=t[3],w=t[7],M=t[11],S=t[15],U=p*y-m*g,B=d*y-m*v,R=d*g-p*v,N=h*y-m*x,D=h*g-p*x,O=h*v-d*x;return i*(w*U-M*B+S*R)-s*(b*U-M*N+S*D)+l*(b*B-w*N+S*O)-c*(b*R-w*D+M*O)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[1],h=t[5],d=t[9],p=t[2],m=t[6],x=t[10];return i*(h*x-d*m)-s*(c*x-d*p)+l*(c*m-h*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],x=t[8],v=t[9],g=t[10],y=t[11],b=t[12],w=t[13],M=t[14],S=t[15],U=i*d-s*h,B=i*p-l*h,R=i*m-c*h,N=s*p-l*d,D=s*m-c*d,O=l*m-c*p,T=x*w-v*b,L=x*M-g*b,I=x*S-y*b,G=v*M-g*w,W=v*S-y*w,nt=g*S-y*M,Z=U*nt-B*W+R*G+N*I-D*L+O*T;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const tt=1/Z;return t[0]=(d*nt-p*W+m*G)*tt,t[1]=(l*W-s*nt-c*G)*tt,t[2]=(w*O-M*D+S*N)*tt,t[3]=(g*D-v*O-y*N)*tt,t[4]=(p*I-h*nt-m*L)*tt,t[5]=(i*nt-l*I+c*L)*tt,t[6]=(M*R-b*O-S*B)*tt,t[7]=(x*O-g*R+y*B)*tt,t[8]=(h*W-d*I+m*T)*tt,t[9]=(s*I-i*W-c*T)*tt,t[10]=(b*D-w*R+S*U)*tt,t[11]=(v*R-x*D-y*U)*tt,t[12]=(d*L-h*G-p*T)*tt,t[13]=(i*G-s*L+l*T)*tt,t[14]=(w*B-b*N-M*U)*tt,t[15]=(x*N-v*B+g*U)*tt,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,p=t.z,m=c*h,x=c*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,x*d+s,x*p-l*h,0,m*p-l*d,x*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,x=h+h,v=d+d,g=c*m,y=c*x,b=c*v,w=h*x,M=h*v,S=d*v,U=p*m,B=p*x,R=p*v,N=s.x,D=s.y,O=s.z;return l[0]=(1-(w+S))*N,l[1]=(y+R)*N,l[2]=(b-B)*N,l[3]=0,l[4]=(y-R)*D,l[5]=(1-(g+S))*D,l[6]=(M+U)*D,l[7]=0,l[8]=(b+B)*O,l[9]=(M-U)*O,l[10]=(1-(g+w))*O,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let h=Wr.set(l[0],l[1],l[2]).length();const d=Wr.set(l[4],l[5],l[6]).length(),p=Wr.set(l[8],l[9],l[10]).length();c<0&&(h=-h),Ii.copy(this);const m=1/h,x=1/d,v=1/p;return Ii.elements[0]*=m,Ii.elements[1]*=m,Ii.elements[2]*=m,Ii.elements[4]*=x,Ii.elements[5]*=x,Ii.elements[6]*=x,Ii.elements[8]*=v,Ii.elements[9]*=v,Ii.elements[10]*=v,i.setFromRotationMatrix(Ii),s.x=h,s.y=d,s.z=p,this}makePerspective(t,i,s,l,c,h,d=ua,p=!1){const m=this.elements,x=2*c/(i-t),v=2*c/(s-l),g=(i+t)/(i-t),y=(s+l)/(s-l);let b,w;if(p)b=c/(h-c),w=h*c/(h-c);else if(d===ua)b=-(h+c)/(h-c),w=-2*h*c/(h-c);else if(d===wl)b=-h/(h-c),w=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=x,m[4]=0,m[8]=g,m[12]=0,m[1]=0,m[5]=v,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=w,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=ua,p=!1){const m=this.elements,x=2/(i-t),v=2/(s-l),g=-(i+t)/(i-t),y=-(s+l)/(s-l);let b,w;if(p)b=1/(h-c),w=h/(h-c);else if(d===ua)b=-2/(h-c),w=-(h+c)/(h-c);else if(d===wl)b=-1/(h-c),w=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=x,m[4]=0,m[8]=0,m[12]=g,m[1]=0,m[5]=v,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=b,m[14]=w,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Ic.prototype.isMatrix4=!0;let an=Ic;const Wr=new q,Ii=new an,LT=new q(0,0,0),OT=new q(1,1,1),ps=new q,ac=new q,di=new q,V_=new an,X_=new fo;class ys{constructor(t=0,i=0,s=0,l=ys.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],x=l[9],v=l[2],g=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,y),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(g,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Me(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,y),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Me(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Me(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-x,m),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(g,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-x,y),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return V_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(V_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return X_.setFromEuler(this),this.setFromQuaternion(X_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ys.DEFAULT_ORDER="XYZ";class rm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let PT=0;const k_=new q,Yr=new fo,wa=new an,sc=new q,fl=new q,IT=new q,zT=new fo,W_=new q(1,0,0),Y_=new q(0,1,0),q_=new q(0,0,1),Z_={type:"added"},BT={type:"removed"},qr={type:"childadded",child:null},Rd={type:"childremoved",child:null};class zn extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:PT++}),this.uuid=co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();const t=new q,i=new ys,s=new fo,l=new q(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new an},normalMatrix:{value:new de}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Yr.setFromAxisAngle(t,i),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,i){return Yr.setFromAxisAngle(t,i),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(W_,t)}rotateY(t){return this.rotateOnAxis(Y_,t)}rotateZ(t){return this.rotateOnAxis(q_,t)}translateOnAxis(t,i){return k_.copy(t).applyQuaternion(this.quaternion),this.position.add(k_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(W_,t)}translateY(t){return this.translateOnAxis(Y_,t)}translateZ(t){return this.translateOnAxis(q_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wa.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?sc.copy(t):sc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wa.lookAt(fl,sc,this.up):wa.lookAt(sc,fl,this.up),this.quaternion.setFromRotationMatrix(wa),l&&(wa.extractRotation(l.matrixWorld),Yr.setFromRotationMatrix(wa),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Z_),qr.child=t,this.dispatchEvent(qr),qr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(BT),Rd.child=t,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wa.multiply(t.parent.matrixWorld)),t.applyMatrix4(wa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Z_),qr.child=t,this.dispatchEvent(qr),qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,t,IT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fl,zT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let h=0,d=c.length;h<d;h++)c[h].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,x=p.length;m<x;m++){const v=p[m];c(t.shapes,v)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),x=h(t.images),v=h(t.shapes),g=h(t.skeletons),y=h(t.animations),b=h(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),x.length>0&&(s.images=x),v.length>0&&(s.shapes=v),g.length>0&&(s.skeletons=g),y.length>0&&(s.animations=y),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const p=[];for(const m in d){const x=d[m];delete x.metadata,p.push(x)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}zn.DEFAULT_UP=new q(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class _l extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const FT={type:"move"};class Cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _l,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _l,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _l,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const w of t.hand.values()){const M=i.getJointPose(w,s),S=this._getHandJoint(m,w);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const x=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],g=x.position.distanceTo(v.position),y=.02,b=.005;m.inputState.pinching&&g>y+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&g<=y-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(FT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new _l;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const sS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},rc={h:0,s:0,l:0};function wd(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Ee{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=ei){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Le.workingColorSpace){return this.r=t,this.g=i,this.b=s,Le.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Le.workingColorSpace){if(t=am(t,1),i=Me(i,0,1),s=Me(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=wd(h,c,t+1/3),this.g=wd(h,c,t),this.b=wd(h,c,t-1/3)}return Le.colorSpaceToWorking(this,l),this}setStyle(t,i=ei){function s(c){c!==void 0&&parseFloat(c)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:le("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=ei){const s=sS[t.toLowerCase()];return s!==void 0?this.setHex(s,i):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=za(t.r),this.g=za(t.g),this.b=za(t.b),this}copyLinearToSRGB(t){return this.r=oo(t.r),this.g=oo(t.g),this.b=oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ei){return Le.workingToColorSpace(Hn.copy(this),t),Math.round(Me(Hn.r*255,0,255))*65536+Math.round(Me(Hn.g*255,0,255))*256+Math.round(Me(Hn.b*255,0,255))}getHexString(t=ei){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Le.workingColorSpace){Le.workingToColorSpace(Hn.copy(this),i);const s=Hn.r,l=Hn.g,c=Hn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const x=(d+h)/2;if(d===h)p=0,m=0;else{const v=h-d;switch(m=x<=.5?v/(h+d):v/(2-h-d),h){case s:p=(l-c)/v+(l<c?6:0);break;case l:p=(c-s)/v+2;break;case c:p=(s-l)/v+4;break}p/=6}return t.h=p,t.s=m,t.l=x,t}getRGB(t,i=Le.workingColorSpace){return Le.workingToColorSpace(Hn.copy(this),i),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=ei){Le.workingToColorSpace(Hn.copy(this),t);const i=Hn.r,s=Hn.g,l=Hn.b;return t!==ei?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+i,ms.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(ms),t.getHSL(rc);const s=El(ms.h,rc.h,i),l=El(ms.s,rc.s,i),c=El(ms.l,rc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Ee;Ee.NAMES=sS;class HT extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const zi=new q,Na=new q,Nd=new q,Da=new q,Zr=new q,Kr=new q,K_=new q,Dd=new q,Ud=new q,Ld=new q,Od=new on,Pd=new on,Id=new on;class Gi{constructor(t=new q,i=new q,s=new q){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),zi.subVectors(t,i),l.cross(zi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){zi.subVectors(l,i),Na.subVectors(s,i),Nd.subVectors(t,i);const h=zi.dot(zi),d=zi.dot(Na),p=zi.dot(Nd),m=Na.dot(Na),x=Na.dot(Nd),v=h*m-d*d;if(v===0)return c.set(0,0,0),null;const g=1/v,y=(m*p-d*x)*g,b=(h*x-d*p)*g;return c.set(1-y-b,b,y)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Da)===null?!1:Da.x>=0&&Da.y>=0&&Da.x+Da.y<=1}static getInterpolation(t,i,s,l,c,h,d,p){return this.getBarycoord(t,i,s,l,Da)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Da.x),p.addScaledVector(h,Da.y),p.addScaledVector(d,Da.z),p)}static getInterpolatedAttribute(t,i,s,l,c,h){return Od.setScalar(0),Pd.setScalar(0),Id.setScalar(0),Od.fromBufferAttribute(t,i),Pd.fromBufferAttribute(t,s),Id.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(Od,c.x),h.addScaledVector(Pd,c.y),h.addScaledVector(Id,c.z),h}static isFrontFacing(t,i,s,l){return zi.subVectors(s,i),Na.subVectors(t,i),zi.cross(Na).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),Na.subVectors(this.a,this.b),zi.cross(Na).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Gi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return Gi.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return Gi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;Zr.subVectors(l,s),Kr.subVectors(c,s),Dd.subVectors(t,s);const p=Zr.dot(Dd),m=Kr.dot(Dd);if(p<=0&&m<=0)return i.copy(s);Ud.subVectors(t,l);const x=Zr.dot(Ud),v=Kr.dot(Ud);if(x>=0&&v<=x)return i.copy(l);const g=p*v-x*m;if(g<=0&&p>=0&&x<=0)return h=p/(p-x),i.copy(s).addScaledVector(Zr,h);Ld.subVectors(t,c);const y=Zr.dot(Ld),b=Kr.dot(Ld);if(b>=0&&y<=b)return i.copy(c);const w=y*m-p*b;if(w<=0&&m>=0&&b<=0)return d=m/(m-b),i.copy(s).addScaledVector(Kr,d);const M=x*b-y*v;if(M<=0&&v-x>=0&&y-b>=0)return K_.subVectors(c,l),d=(v-x)/(v-x+(y-b)),i.copy(l).addScaledVector(K_,d);const S=1/(M+w+g);return h=w*S,d=g*S,i.copy(s).addScaledVector(Zr,h).addScaledVector(Kr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ul{constructor(t=new q(1/0,1/0,1/0),i=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Bi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Bi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Bi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,Bi):Bi.fromBufferAttribute(c,h),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),oc.copy(s.boundingBox)),oc.applyMatrix4(t.matrixWorld),this.union(oc)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hl),lc.subVectors(this.max,hl),Qr.subVectors(t.a,hl),Jr.subVectors(t.b,hl),jr.subVectors(t.c,hl),gs.subVectors(Jr,Qr),vs.subVectors(jr,Jr),Ws.subVectors(Qr,jr);let i=[0,-gs.z,gs.y,0,-vs.z,vs.y,0,-Ws.z,Ws.y,gs.z,0,-gs.x,vs.z,0,-vs.x,Ws.z,0,-Ws.x,-gs.y,gs.x,0,-vs.y,vs.x,0,-Ws.y,Ws.x,0];return!zd(i,Qr,Jr,jr,lc)||(i=[1,0,0,0,1,0,0,0,1],!zd(i,Qr,Jr,jr,lc))?!1:(uc.crossVectors(gs,vs),i=[uc.x,uc.y,uc.z],zd(i,Qr,Jr,jr,lc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ua[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ua[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ua[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ua[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ua[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ua[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ua[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ua[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ua),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ua=[new q,new q,new q,new q,new q,new q,new q,new q],Bi=new q,oc=new Ul,Qr=new q,Jr=new q,jr=new q,gs=new q,vs=new q,Ws=new q,hl=new q,lc=new q,uc=new q,Ys=new q;function zd(o,t,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){Ys.fromArray(o,c);const d=l.x*Math.abs(Ys.x)+l.y*Math.abs(Ys.y)+l.z*Math.abs(Ys.z),p=t.dot(Ys),m=i.dot(Ys),x=s.dot(Ys);if(Math.max(-Math.max(p,m,x),Math.min(p,m,x))>d)return!1}return!0}const _n=new q,cc=new ee;let GT=0;class ki extends er{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:GT++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=aT,this.updateRanges=[],this.gpuType=la,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)cc.fromBufferAttribute(this,i),cc.applyMatrix3(t),this.setXY(i,cc.x,cc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix3(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix4(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.applyNormalMatrix(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.transformDirection(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=ao(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Zn(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=ao(i,this.array)),i}setX(t,i){return this.normalized&&(i=Zn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=ao(i,this.array)),i}setY(t,i){return this.normalized&&(i=Zn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=ao(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Zn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=ao(i,this.array)),i}setW(t,i){return this.normalized&&(i=Zn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Zn(i,this.array),s=Zn(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Zn(i,this.array),s=Zn(s,this.array),l=Zn(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=Zn(i,this.array),s=Zn(s,this.array),l=Zn(l,this.array),c=Zn(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class rS extends ki{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class oS extends ki{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Cn extends ki{constructor(t,i,s){super(new Float32Array(t),i,s)}}const VT=new Ul,dl=new q,Bd=new q;class om{constructor(t=new q,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):VT.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dl.subVectors(t,this.center);const i=dl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(dl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dl.copy(t.center).add(Bd)),this.expandByPoint(dl.copy(t.center).sub(Bd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let XT=0;const Ci=new an,Fd=new zn,$r=new q,pi=new Ul,pl=new Ul,An=new q;class gi extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XT++}),this.uuid=co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rT(t)?oS:rS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new de().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,i,s){return Ci.makeTranslation(t,i,s),this.applyMatrix4(Ci),this}scale(t,i,s){return Ci.makeScale(t,i,s),this.applyMatrix4(Ci),this}lookAt(t){return Fd.lookAt(t),Fd.updateMatrix(),this.applyMatrix4(Fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Cn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ul);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];pi.setFromBufferAttribute(c),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new om);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const s=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];pl.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(pi.min,pl.min),pi.expandByPoint(An),An.addVectors(pi.max,pl.max),pi.expandByPoint(An)):(pi.expandByPoint(pl.min),pi.expandByPoint(pl.max))}pi.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)An.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(An));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,x=d.count;m<x;m++)An.fromBufferAttribute(d,m),p&&($r.fromBufferAttribute(t,m),An.add($r)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new ki(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],p=[];for(let T=0;T<s.count;T++)d[T]=new q,p[T]=new q;const m=new q,x=new q,v=new q,g=new ee,y=new ee,b=new ee,w=new q,M=new q;function S(T,L,I){m.fromBufferAttribute(s,T),x.fromBufferAttribute(s,L),v.fromBufferAttribute(s,I),g.fromBufferAttribute(c,T),y.fromBufferAttribute(c,L),b.fromBufferAttribute(c,I),x.sub(m),v.sub(m),y.sub(g),b.sub(g);const G=1/(y.x*b.y-b.x*y.y);isFinite(G)&&(w.copy(x).multiplyScalar(b.y).addScaledVector(v,-y.y).multiplyScalar(G),M.copy(v).multiplyScalar(y.x).addScaledVector(x,-b.x).multiplyScalar(G),d[T].add(w),d[L].add(w),d[I].add(w),p[T].add(M),p[L].add(M),p[I].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let T=0,L=U.length;T<L;++T){const I=U[T],G=I.start,W=I.count;for(let nt=G,Z=G+W;nt<Z;nt+=3)S(t.getX(nt+0),t.getX(nt+1),t.getX(nt+2))}const B=new q,R=new q,N=new q,D=new q;function O(T){N.fromBufferAttribute(l,T),D.copy(N);const L=d[T];B.copy(L),B.sub(N.multiplyScalar(N.dot(L))).normalize(),R.crossVectors(D,L);const G=R.dot(p[T])<0?-1:1;h.setXYZW(T,B.x,B.y,B.z,G)}for(let T=0,L=U.length;T<L;++T){const I=U[T],G=I.start,W=I.count;for(let nt=G,Z=G+W;nt<Z;nt+=3)O(t.getX(nt+0)),O(t.getX(nt+1)),O(t.getX(nt+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new ki(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let g=0,y=s.count;g<y;g++)s.setXYZ(g,0,0,0);const l=new q,c=new q,h=new q,d=new q,p=new q,m=new q,x=new q,v=new q;if(t)for(let g=0,y=t.count;g<y;g+=3){const b=t.getX(g+0),w=t.getX(g+1),M=t.getX(g+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),x.subVectors(h,c),v.subVectors(l,c),x.cross(v),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,M),d.add(x),p.add(x),m.add(x),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(w,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let g=0,y=i.count;g<y;g+=3)l.fromBufferAttribute(i,g+0),c.fromBufferAttribute(i,g+1),h.fromBufferAttribute(i,g+2),x.subVectors(h,c),v.subVectors(l,c),x.cross(v),s.setXYZ(g+0,x.x,x.y,x.z),s.setXYZ(g+1,x.x,x.y,x.z),s.setXYZ(g+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)An.fromBufferAttribute(t,i),An.normalize(),t.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function t(d,p){const m=d.array,x=d.itemSize,v=d.normalized,g=new m.constructor(p.length*x);let y=0,b=0;for(let w=0,M=p.length;w<M;w++){d.isInterleavedBufferAttribute?y=p[w]*d.data.stride+d.offset:y=p[w]*x;for(let S=0;S<x;S++)g[b++]=m[y++]}return new ki(g,x,v)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new gi,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let x=0,v=m.length;x<v;x++){const g=m[x],y=t(g,s);p.push(y)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],x=[];for(let v=0,g=m.length;v<g;v++){const y=m[v];x.push(y.toJSON(t.data))}x.length>0&&(l[p]=x,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const x=l[m];this.setAttribute(m,x.clone(i))}const c=t.morphAttributes;for(const m in c){const x=[],v=c[m];for(let g=0,y=v.length;g<y;g++)x.push(v[g].clone(i));this.morphAttributes[m]=x}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,x=h.length;m<x;m++){const v=h[m];this.addGroup(v.start,v.count,v.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hd=new q,kT=new q,WT=new de;class Oa{constructor(t=new q(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Hd.subVectors(s,i).cross(kT.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(Hd),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/c;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||WT.getNormalMatrix(t),l=this.coplanarPoint(Hd).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let YT=0;class Ll extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:YT++}),this.uuid=co(),this.name="",this.type="Material",this.blending=yl,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hx,this.blendDst=Gx,this.blendEquation=io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Al,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=JE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Md,this.stencilZFail=Md,this.stencilZPass=Md,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){le(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){le(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Oa().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new ee().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const La=new q,Gd=new q,fc=new q,hc=new q;class lS{constructor(t=new q,i=new q(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,La)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=La.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(La.copy(this.origin).addScaledVector(this.direction,i),La.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Gd.copy(t).add(i).multiplyScalar(.5),fc.copy(i).sub(t).normalize(),hc.copy(this.origin).sub(Gd);const c=t.distanceTo(i)*.5,h=-this.direction.dot(fc),d=hc.dot(this.direction),p=-hc.dot(fc),m=hc.lengthSq(),x=Math.abs(1-h*h);let v,g,y,b;if(x>0)if(v=h*p-d,g=h*d-p,b=c*x,v>=0)if(g>=-b)if(g<=b){const w=1/x;v*=w,g*=w,y=v*(v+h*g+2*d)+g*(h*v+g+2*p)+m}else g=c,v=Math.max(0,-(h*g+d)),y=-v*v+g*(g+2*p)+m;else g=-c,v=Math.max(0,-(h*g+d)),y=-v*v+g*(g+2*p)+m;else g<=-b?(v=Math.max(0,-(-h*c+d)),g=v>0?-c:Math.min(Math.max(-c,-p),c),y=-v*v+g*(g+2*p)+m):g<=b?(v=0,g=Math.min(Math.max(-c,-p),c),y=g*(g+2*p)+m):(v=Math.max(0,-(h*c+d)),g=v>0?c:Math.min(Math.max(-c,-p),c),y=-v*v+g*(g+2*p)+m);else g=h>0?-c:c,v=Math.max(0,-(h*g+d)),y=-v*v+g*(g+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(Gd).addScaledVector(fc,g),y}intersectSphere(t,i){if(t.radius<0)return null;La.subVectors(t.center,this.origin);const s=La.dot(this.direction),l=La.dot(La)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,p;const m=1/this.direction.x,x=1/this.direction.y,v=1/this.direction.z,g=this.origin;return m>=0?(s=(t.min.x-g.x)*m,l=(t.max.x-g.x)*m):(s=(t.max.x-g.x)*m,l=(t.min.x-g.x)*m),x>=0?(c=(t.min.y-g.y)*x,h=(t.max.y-g.y)*x):(c=(t.max.y-g.y)*x,h=(t.min.y-g.y)*x),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),v>=0?(d=(t.min.z-g.z)*v,p=(t.max.z-g.z)*v):(d=(t.max.z-g.z)*v,p=(t.min.z-g.z)*v),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,La)!==null}intersectTriangle(t,i,s,l,c){const h=this.origin,d=this.direction,p=d.x,m=d.y,x=d.z,v=t.x-h.x,g=t.y-h.y,y=t.z-h.z,b=i.x-h.x,w=i.y-h.y,M=i.z-h.z,S=s.x-h.x,U=s.y-h.y,B=s.z-h.z,R=Math.abs(p),N=Math.abs(m),D=Math.abs(x);let O,T,L,I,G,W,nt,Z,tt,Y,Q,ft;if(R>=N&&R>=D?(L=p,W=v,tt=b,ft=S,p>=0?(O=m,T=x,I=g,G=y,nt=w,Z=M,Y=U,Q=B):(O=x,T=m,I=y,G=g,nt=M,Z=w,Y=B,Q=U)):N>=D?(L=m,W=g,tt=w,ft=U,m>=0?(O=x,T=p,I=y,G=v,nt=M,Z=b,Y=B,Q=S):(O=p,T=x,I=v,G=y,nt=b,Z=M,Y=S,Q=B)):(L=x,W=y,tt=M,ft=B,x>=0?(O=p,T=m,I=v,G=g,nt=b,Z=w,Y=S,Q=U):(O=m,T=p,I=g,G=v,nt=w,Z=b,Y=U,Q=S)),L===0)return null;const lt=O/L,dt=T/L,Et=1/L,Jt=I-lt*W,Zt=G-dt*W,F=nt-lt*tt,mt=Z-dt*tt,Rt=Y-lt*ft,J=Q-dt*ft,ht=Rt*mt-J*F,bt=Jt*J-Zt*Rt,zt=F*Zt-mt*Jt;if(l){if(ht<0||bt<0||zt<0)return null}else if((ht<0||bt<0||zt<0)&&(ht>0||bt>0||zt>0))return null;const vt=ht+bt+zt;if(vt===0)return null;const Ct=Et*(ht*W+bt*tt+zt*ft);return(vt>0?Ct<0:Ct>0)?null:this.at(Ct/vt,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class uS extends Ll{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Vx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Q_=new an,qs=new lS,dc=new om,J_=new q,pc=new q,mc=new q,gc=new q,Vd=new q,vc=new q,j_=new q,_c=new q;class Vn extends zn{constructor(t=new gi,i=new uS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){vc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const x=d[p],v=c[p];x!==0&&(Vd.fromBufferAttribute(v,t),h?vc.addScaledVector(Vd,x):vc.addScaledVector(Vd.sub(i),x))}i.add(vc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),dc.copy(s.boundingSphere),dc.applyMatrix4(c),qs.copy(t.ray).recast(t.near),!(dc.containsPoint(qs.origin)===!1&&(qs.intersectSphere(dc,J_)===null||qs.origin.distanceToSquared(J_)>(t.far-t.near)**2))&&(Q_.copy(c).invert(),qs.copy(t.ray).applyMatrix4(Q_),!(s.boundingBox!==null&&qs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,qs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,x=c.attributes.uv1,v=c.attributes.normal,g=c.groups,y=c.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,w=g.length;b<w;b++){const M=g[b],S=h[M.materialIndex],U=Math.max(M.start,y.start),B=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let R=U,N=B;R<N;R+=3){const D=d.getX(R),O=d.getX(R+1),T=d.getX(R+2);l=xc(this,S,t,s,m,x,v,D,O,T),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),w=Math.min(d.count,y.start+y.count);for(let M=b,S=w;M<S;M+=3){const U=d.getX(M),B=d.getX(M+1),R=d.getX(M+2);l=xc(this,h,t,s,m,x,v,U,B,R),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let b=0,w=g.length;b<w;b++){const M=g[b],S=h[M.materialIndex],U=Math.max(M.start,y.start),B=Math.min(p.count,Math.min(M.start+M.count,y.start+y.count));for(let R=U,N=B;R<N;R+=3){const D=R,O=R+1,T=R+2;l=xc(this,S,t,s,m,x,v,D,O,T),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,y.start),w=Math.min(p.count,y.start+y.count);for(let M=b,S=w;M<S;M+=3){const U=M,B=M+1,R=M+2;l=xc(this,h,t,s,m,x,v,U,B,R),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function qT(o,t,i,s,l,c,h,d){let p;if(t.side===ni?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,t.side===js,d),p===null)return null;_c.copy(d),_c.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(_c);return m<i.near||m>i.far?null:{distance:m,point:_c.clone(),object:o}}function xc(o,t,i,s,l,c,h,d,p,m){o.getVertexPosition(d,pc),o.getVertexPosition(p,mc),o.getVertexPosition(m,gc);const x=qT(o,t,i,s,pc,mc,gc,j_);if(x){const v=new q;Gi.getBarycoord(j_,pc,mc,gc,v),l&&(x.uv=Gi.getInterpolatedAttribute(l,d,p,m,v,new ee)),c&&(x.uv1=Gi.getInterpolatedAttribute(c,d,p,m,v,new ee)),h&&(x.normal=Gi.getInterpolatedAttribute(h,d,p,m,v,new q),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const g={a:d,b:p,c:m,normal:new q,materialIndex:0};Gi.getNormal(pc,mc,gc,g.normal),x.face=g,x.barycoord=v}return x}class ZT extends In{constructor(t=null,i=1,s=1,l,c,h,d,p,m=Pn,x=Pn,v,g){super(null,h,d,p,m,x,l,c,v,g),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Zs=new om,KT=new ee(.5,.5),Sc=new q;class lm{constructor(t=new Oa,i=new Oa,s=new Oa,l=new Oa,c=new Oa,h=new Oa){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=ua,s=!1){const l=this.planes,c=t.elements,h=c[0],d=c[1],p=c[2],m=c[3],x=c[4],v=c[5],g=c[6],y=c[7],b=c[8],w=c[9],M=c[10],S=c[11],U=c[12],B=c[13],R=c[14],N=c[15];if(l[0].setComponents(m-h,y-x,S-b,N-U).normalize(),l[1].setComponents(m+h,y+x,S+b,N+U).normalize(),l[2].setComponents(m+d,y+v,S+w,N+B).normalize(),l[3].setComponents(m-d,y-v,S-w,N-B).normalize(),s)l[4].setComponents(p,g,M,R).normalize(),l[5].setComponents(m-p,y-g,S-M,N-R).normalize();else if(l[4].setComponents(m-p,y-g,S-M,N-R).normalize(),i===ua)l[5].setComponents(m+p,y+g,S+M,N+R).normalize();else if(i===wl)l[5].setComponents(p,g,M,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Zs.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);const i=KT.distanceTo(t.center);return Zs.radius=.7071067811865476+i,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Sc.x=l.normal.x>0?t.max.x:t.min.x,Sc.y=l.normal.y>0?t.max.y:t.min.y,Sc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cS extends In{constructor(t=[],i=$s,s,l,c,h,d,p,m,x){super(t,i,s,l,c,h,d,p,m,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xd extends In{constructor(t,i,s,l,c,h,d,p,m){super(t,i,s,l,c,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dl extends In{constructor(t,i,s=fa,l,c,h,d=Pn,p=Pn,m,x=Ba,v=1){if(x!==Ba&&x!==Js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:t,height:i,depth:v};super(g,l,c,h,d,p,x,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class QT extends Dl{constructor(t,i=fa,s=$s,l,c,h=Pn,d=Pn,p,m=Ba){const x={width:t,height:t,depth:1},v=[x,x,x,x,x,x];super(t,t,i,s,l,c,h,d,p,m),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class fS extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ho extends gi{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],x=[],v=[];let g=0,y=0;b("z","y","x",-1,-1,s,i,t,h,c,0),b("z","y","x",1,-1,s,i,-t,h,c,1),b("x","z","y",1,1,t,s,i,l,h,2),b("x","z","y",1,-1,t,s,-i,l,h,3),b("x","y","z",1,-1,t,i,s,l,c,4),b("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new Cn(m,3)),this.setAttribute("normal",new Cn(x,3)),this.setAttribute("uv",new Cn(v,2));function b(w,M,S,U,B,R,N,D,O,T,L){const I=R/O,G=N/T,W=R/2,nt=N/2,Z=D/2,tt=O+1,Y=T+1;let Q=0,ft=0;const lt=new q;for(let dt=0;dt<Y;dt++){const Et=dt*G-nt;for(let Jt=0;Jt<tt;Jt++){const Zt=Jt*I-W;lt[w]=Zt*U,lt[M]=Et*B,lt[S]=Z,m.push(lt.x,lt.y,lt.z),lt[w]=0,lt[M]=0,lt[S]=D>0?1:-1,x.push(lt.x,lt.y,lt.z),v.push(Jt/O),v.push(1-dt/T),Q+=1}}for(let dt=0;dt<T;dt++)for(let Et=0;Et<O;Et++){const Jt=g+Et+tt*dt,Zt=g+Et+tt*(dt+1),F=g+(Et+1)+tt*(dt+1),mt=g+(Et+1)+tt*dt;p.push(Jt,Zt,mt),p.push(Zt,F,mt),ft+=6}d.addGroup(y,ft,L),y+=ft,g+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ho(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Bc extends gi{constructor(t=1,i=1,s=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const x=[],v=[],g=[],y=[];let b=0;const w=[],M=s/2;let S=0;U(),h===!1&&(t>0&&B(!0),i>0&&B(!1)),this.setIndex(x),this.setAttribute("position",new Cn(v,3)),this.setAttribute("normal",new Cn(g,3)),this.setAttribute("uv",new Cn(y,2));function U(){const R=new q,N=new q;let D=0;const O=(i-t)/s;for(let T=0;T<=c;T++){const L=[],I=T/c,G=I*(i-t)+t;for(let W=0;W<=l;W++){const nt=W/l,Z=nt*p+d,tt=Math.sin(Z),Y=Math.cos(Z);N.x=G*tt,N.y=-I*s+M,N.z=G*Y,v.push(N.x,N.y,N.z),R.set(tt,O,Y).normalize(),g.push(R.x,R.y,R.z),y.push(nt,1-I),L.push(b++)}w.push(L)}for(let T=0;T<l;T++)for(let L=0;L<c;L++){const I=w[L][T],G=w[L+1][T],W=w[L+1][T+1],nt=w[L][T+1];(t>0||L!==0)&&(x.push(I,G,nt),D+=3),(i>0||L!==c-1)&&(x.push(G,W,nt),D+=3)}m.addGroup(S,D,0),S+=D}function B(R){const N=b,D=new ee,O=new q;let T=0;const L=R===!0?t:i,I=R===!0?1:-1;for(let W=1;W<=l;W++)v.push(0,M*I,0),g.push(0,I,0),y.push(.5,.5),b++;const G=b;for(let W=0;W<=l;W++){const Z=W/l*p+d,tt=Math.cos(Z),Y=Math.sin(Z);O.x=L*Y,O.y=M*I,O.z=L*tt,v.push(O.x,O.y,O.z),g.push(0,I,0),D.x=tt*.5+.5,D.y=Y*.5*I+.5,y.push(D.x,D.y),b++}for(let W=0;W<l;W++){const nt=N+W,Z=G+W;R===!0?x.push(Z,Z+1,nt):x.push(Z+1,Z,nt),T+=3}m.addGroup(S,T,R===!0?1:2),S+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fa{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,i){const s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=t;h++)s=this.getPoint(h/t),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const s=this.getLengths();let l=0;const c=s.length;let h;i?h=i:h=t*s[c-1];let d=0,p=c-1,m;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),m=s[l]-h,m<0)d=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,s[l]===h)return l/(c-1);const x=s[l],g=s[l+1]-x,y=(h-x)/g;return(l+y)/(c-1)}getTangent(t,i){let l=t-1e-4,c=t+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),p=i||(h.isVector2?new ee:new q);return p.copy(d).sub(h).normalize(),p}getTangentAt(t,i){const s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i=!1){const s=new q,l=[],c=[],h=[],d=new q,p=new an;for(let y=0;y<=t;y++){const b=y/t;l[y]=this.getTangentAt(b,new q)}c[0]=new q,h[0]=new q;let m=Number.MAX_VALUE;const x=Math.abs(l[0].x),v=Math.abs(l[0].y),g=Math.abs(l[0].z);x<=m&&(m=x,s.set(1,0,0)),v<=m&&(m=v,s.set(0,1,0)),g<=m&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let y=1;y<=t;y++){if(c[y]=c[y-1].clone(),h[y]=h[y-1].clone(),d.crossVectors(l[y-1],l[y]),d.length()>Number.EPSILON){d.normalize();const b=Math.acos(Me(l[y-1].dot(l[y]),-1,1));c[y].applyMatrix4(p.makeRotationAxis(d,b))}h[y].crossVectors(l[y],c[y])}if(i===!0){let y=Math.acos(Me(c[0].dot(c[t]),-1,1));y/=t,l[0].dot(d.crossVectors(c[0],c[t]))>0&&(y=-y);for(let b=1;b<=t;b++)c[b].applyMatrix4(p.makeRotationAxis(l[b],y*b)),h[b].crossVectors(l[b],c[b])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hS extends Fa{constructor(t=0,i=0,s=1,l=1,c=0,h=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=p}getPoint(t,i=new ee){const s=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const h=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(h?c=0:c=l),this.aClockwise===!0&&!h&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+t*c;let p=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const x=Math.cos(this.aRotation),v=Math.sin(this.aRotation),g=p-this.aX,y=m-this.aY;p=g*x-y*v+this.aX,m=g*v+y*x+this.aY}return s.set(p,m)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class JT extends hS{constructor(t,i,s,l,c,h){super(t,i,s,s,l,c,h),this.isArcCurve=!0,this.type="ArcCurve"}}function um(){let o=0,t=0,i=0,s=0;function l(c,h,d,p){o=c,t=d,i=-3*c+3*h-2*d-p,s=2*c-2*h+d+p}return{initCatmullRom:function(c,h,d,p,m){l(h,d,m*(d-c),m*(p-h))},initNonuniformCatmullRom:function(c,h,d,p,m,x,v){let g=(h-c)/m-(d-c)/(m+x)+(d-h)/x,y=(d-h)/x-(p-h)/(x+v)+(p-d)/v;g*=x,y*=x,l(h,d,g,y)},calc:function(c){const h=c*c,d=h*c;return o+t*c+i*h+s*d}}}const $_=new q,tx=new q,kd=new um,Wd=new um,Yd=new um;class dS extends Fa{constructor(t=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=l}getPoint(t,i=new q){const s=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*t;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:p===0&&d===c-1&&(d=c-2,p=1);let m,x;this.closed||d>0?m=l[(d-1)%c]:(tx.subVectors(l[0],l[1]).add(l[0]),m=tx);const v=l[d%c],g=l[(d+1)%c];if(this.closed||d+2<c?x=l[(d+2)%c]:($_.subVectors(l[c-1],l[c-2]).add(l[c-1]),x=$_),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let b=Math.pow(m.distanceToSquared(v),y),w=Math.pow(v.distanceToSquared(g),y),M=Math.pow(g.distanceToSquared(x),y);w<1e-4&&(w=1),b<1e-4&&(b=w),M<1e-4&&(M=w),kd.initNonuniformCatmullRom(m.x,v.x,g.x,x.x,b,w,M),Wd.initNonuniformCatmullRom(m.y,v.y,g.y,x.y,b,w,M),Yd.initNonuniformCatmullRom(m.z,v.z,g.z,x.z,b,w,M)}else this.curveType==="catmullrom"&&(kd.initCatmullRom(m.x,v.x,g.x,x.x,this.tension),Wd.initCatmullRom(m.y,v.y,g.y,x.y,this.tension),Yd.initCatmullRom(m.z,v.z,g.z,x.z,this.tension));return s.set(kd.calc(p),Wd.calc(p),Yd.calc(p)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new q().fromArray(l))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ex(o,t,i,s,l){const c=(s-t)*.5,h=(l-i)*.5,d=o*o,p=o*d;return(2*i-2*s+c+h)*p+(-3*i+3*s-2*c-h)*d+c*o+i}function jT(o,t){const i=1-o;return i*i*t}function $T(o,t){return 2*(1-o)*o*t}function tb(o,t){return o*o*t}function Tl(o,t,i,s){return jT(o,t)+$T(o,i)+tb(o,s)}function eb(o,t){const i=1-o;return i*i*i*t}function nb(o,t){const i=1-o;return 3*i*i*o*t}function ib(o,t){return 3*(1-o)*o*o*t}function ab(o,t){return o*o*o*t}function bl(o,t,i,s,l){return eb(o,t)+nb(o,i)+ib(o,s)+ab(o,l)}class sb extends Fa{constructor(t=new ee,i=new ee,s=new ee,l=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new ee){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(bl(t,l.x,c.x,h.x,d.x),bl(t,l.y,c.y,h.y,d.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rb extends Fa{constructor(t=new q,i=new q,s=new q,l=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new q){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(bl(t,l.x,c.x,h.x,d.x),bl(t,l.y,c.y,h.y,d.y),bl(t,l.z,c.z,h.z,d.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ob extends Fa{constructor(t=new ee,i=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new ee){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new ee){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lb extends Fa{constructor(t=new q,i=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new q){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new q){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ub extends Fa{constructor(t=new ee,i=new ee,s=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new ee){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(Tl(t,l.x,c.x,h.x),Tl(t,l.y,c.y,h.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pS extends Fa{constructor(t=new q,i=new q,s=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new q){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(Tl(t,l.x,c.x,h.x),Tl(t,l.y,c.y,h.y),Tl(t,l.z,c.z,h.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cb extends Fa{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new ee){const s=i,l=this.points,c=(l.length-1)*t,h=Math.floor(c),d=c-h,p=l[h===0?h:h-1],m=l[h],x=l[h>l.length-2?l.length-1:h+1],v=l[h>l.length-3?l.length-1:h+2];return s.set(ex(d,p.x,m.x,x.x,v.x),ex(d,p.y,m.y,x.y,v.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new ee().fromArray(l))}return this}}var fb=Object.freeze({__proto__:null,ArcCurve:JT,CatmullRomCurve3:dS,CubicBezierCurve:sb,CubicBezierCurve3:rb,EllipseCurve:hS,LineCurve:ob,LineCurve3:lb,QuadraticBezierCurve:ub,QuadraticBezierCurve3:pS,SplineCurve:cb});class Ol extends gi{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,x=p+1,v=t/d,g=i/p,y=[],b=[],w=[],M=[];for(let S=0;S<x;S++){const U=S*g-h;for(let B=0;B<m;B++){const R=B*v-c;b.push(R,-U,0),w.push(0,0,1),M.push(B/d),M.push(1-S/p)}}for(let S=0;S<p;S++)for(let U=0;U<d;U++){const B=U+m*S,R=U+m*(S+1),N=U+1+m*(S+1),D=U+1+m*S;y.push(B,R,D),y.push(R,N,D)}this.setIndex(y),this.setAttribute("position",new Cn(b,3)),this.setAttribute("normal",new Cn(w,3)),this.setAttribute("uv",new Cn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.width,t.height,t.widthSegments,t.heightSegments)}}class cm extends gi{constructor(t=1,i=.4,s=12,l=48,c=Math.PI*2,h=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:c,thetaStart:h,thetaLength:d},s=Math.floor(s),l=Math.floor(l);const p=[],m=[],x=[],v=[],g=new q,y=new q,b=new q;for(let w=0;w<=s;w++){const M=h+w/s*d;for(let S=0;S<=l;S++){const U=S/l*c;y.x=(t+i*Math.cos(M))*Math.cos(U),y.y=(t+i*Math.cos(M))*Math.sin(U),y.z=i*Math.sin(M),m.push(y.x,y.y,y.z),g.x=t*Math.cos(U),g.y=t*Math.sin(U),b.subVectors(y,g).normalize(),x.push(b.x,b.y,b.z),v.push(S/l),v.push(w/s)}}for(let w=1;w<=s;w++)for(let M=1;M<=l;M++){const S=(l+1)*w+M-1,U=(l+1)*(w-1)+M-1,B=(l+1)*(w-1)+M,R=(l+1)*w+M;p.push(S,U,R),p.push(U,B,R)}this.setIndex(p),this.setAttribute("position",new Cn(m,3)),this.setAttribute("normal",new Cn(x,3)),this.setAttribute("uv",new Cn(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cm(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class fm extends gi{constructor(t=new pS(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),i=64,s=1,l=8,c=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:s,radialSegments:l,closed:c};const h=t.computeFrenetFrames(i,c);this.tangents=h.tangents,this.normals=h.normals,this.binormals=h.binormals;const d=new q,p=new q,m=new ee;let x=new q;const v=[],g=[],y=[],b=[];w(),this.setIndex(b),this.setAttribute("position",new Cn(v,3)),this.setAttribute("normal",new Cn(g,3)),this.setAttribute("uv",new Cn(y,2));function w(){for(let B=0;B<i;B++)M(B);M(c===!1?i:0),U(),S()}function M(B){x=t.getPointAt(B/i,x);const R=h.normals[B],N=h.binormals[B];for(let D=0;D<=l;D++){const O=D/l*Math.PI*2,T=Math.sin(O),L=-Math.cos(O);p.x=L*R.x+T*N.x,p.y=L*R.y+T*N.y,p.z=L*R.z+T*N.z,p.normalize(),g.push(p.x,p.y,p.z),d.x=x.x+s*p.x,d.y=x.y+s*p.y,d.z=x.z+s*p.z,v.push(d.x,d.y,d.z)}}function S(){for(let B=1;B<=i;B++)for(let R=1;R<=l;R++){const N=(l+1)*(B-1)+(R-1),D=(l+1)*B+(R-1),O=(l+1)*B+R,T=(l+1)*(B-1)+R;b.push(N,D,T),b.push(D,O,T)}}function U(){for(let B=0;B<=i;B++)for(let R=0;R<=l;R++)m.x=B/i,m.y=R/l,y.push(m.x,m.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new fm(new fb[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function uo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(nx(l))l.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(nx(l[0])){const c=[];for(let h=0,d=l.length;h<d;h++)c[h]=l[h].clone();t[i][s]=c}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Kn(o){const t={};for(let i=0;i<o.length;i++){const s=uo(o[i]);for(const l in s)t[l]=s[l]}return t}function nx(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function hb(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function mS(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}const db={clone:uo,merge:Kn};var pb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class da extends Ll{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pb,this.fragmentShader=mb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=uo(t.uniforms),this.uniformsGroups=hb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Ee().setHex(l.value);break;case"v2":this.uniforms[s].value=new ee().fromArray(l.value);break;case"v3":this.uniforms[s].value=new q().fromArray(l.value);break;case"v4":this.uniforms[s].value=new on().fromArray(l.value);break;case"m3":this.uniforms[s].value=new de().fromArray(l.value);break;case"m4":this.uniforms[s].value=new an().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class gb extends da{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pc extends Ll{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gp,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vb extends Pc{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class gS extends Ll{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ZE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _b extends Ll{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class vS extends zn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class xb extends vS{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const qd=new an,ix=new q,ax=new q;class Sb{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new an,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lm,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;ix.setFromMatrixPosition(t.matrixWorld),i.position.copy(ix),ax.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(ax),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){qd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(qd,t.coordinateSystem,t.reversedDepth);const c=this._frameExtents,h=l?l.z/c.x:1,d=l?l.w/c.y:1,p=l?l.x/c.x:0,m=l?l.y/c.y:0;t.coordinateSystem===wl||t.reversedDepth?i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,.5,.5,0,0,0,1),i.multiply(qd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yc=new q,Mc=new fo,sa=new q;class _S extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=ua,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yc,Mc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,sa.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(yc,Mc,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,sa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _s=new q,sx=new ee,rx=new ee;class wi extends _S{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Nl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nl*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,i){return this.getViewBounds(t,sx,rx),i.subVectors(rx,sx)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Ml*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class hm extends _S{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=x*this.view.offsetY,p=d-x*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class yb extends Sb{constructor(){super(new hm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ox extends vS{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new yb}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const to=-90,eo=1;class Mb extends zn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new wi(to,eo,t,i);l.layers=this.layers,this.add(l);const c=new wi(to,eo,t,i);c.layers=this.layers,this.add(c);const h=new wi(to,eo,t,i);h.layers=this.layers,this.add(h);const d=new wi(to,eo,t,i);d.layers=this.layers,this.add(d);const p=new wi(to,eo,t,i);p.layers=this.layers,this.add(p);const m=new wi(to,eo,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(t===ua)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===wl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,x]=this.children,v=t.getRenderTarget(),g=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),t.setRenderTarget(s,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.generateMipmaps=w,t.setRenderTarget(s,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,x),t.setRenderTarget(v,g,y),t.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Eb extends wi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const lx=new an;class Tb{constructor(t,i,s=0,l=1/0){this.ray=new lS(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new rm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):ze("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return lx.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lx),this}intersectObject(t,i=!0,s=[]){return Vp(t,this,s,i),s.sort(ux),s}intersectObjects(t,i=!0,s=[]){for(let l=0,c=t.length;l<c;l++)Vp(t[l],this,s,i);return s.sort(ux),s}}function ux(o,t){return o.distance-t.distance}function Vp(o,t,i,s){let l=!0;if(o.layers.test(t.layers)&&o.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)Vp(c[h],t,i,!0)}}const vm=class vm{constructor(t,i,s,l){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let s=0;s<4;s++)this.elements[s]=t[s+i];return this}set(t,i,s,l){const c=this.elements;return c[0]=t,c[2]=i,c[1]=s,c[3]=l,this}};vm.prototype.isMatrix2=!0;let cx=vm;function fx(o,t,i,s){const l=bb(s);switch(i){case tS:return o*t;case nS:return o*t/l.components*l.byteLength;case $p:return o*t/l.components*l.byteLength;case tr:return o*t*2/l.components*l.byteLength;case tm:return o*t*2/l.components*l.byteLength;case eS:return o*t*3/l.components*l.byteLength;case Vi:return o*t*4/l.components*l.byteLength;case em:return o*t*4/l.components*l.byteLength;case bc:case Ac:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Cc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case hp:case pp:return Math.max(o,16)*Math.max(t,8)/4;case fp:case dp:return Math.max(o,8)*Math.max(t,8)/2;case mp:case gp:case _p:case xp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case vp:case Nc:case Sp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case yp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Ep:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case bp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case wp:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Np:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Up:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Op:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Pp:case Ip:case zp:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Bp:case Fp:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Dc:case Hp:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function bb(o){switch(o){case mi:case Qx:return{byteLength:1,components:1};case Rl:case Jx:case ha:return{byteLength:2,components:1};case Jp:case jp:return{byteLength:2,components:4};case fa:case Qp:case la:return{byteLength:4,components:1};case jx:case $x:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zp}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xS(){let o=null,t=!1,i=null,s=null;function l(c,h){s=o.requestAnimationFrame(l),i(c,h)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function Ab(o){const t=new WeakMap;function i(d,p){const m=d.array,x=d.usage,v=m.byteLength,g=o.createBuffer();o.bindBuffer(p,g),o.bufferData(p,m,x),d.onUploadCallback();let y;if(m instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=o.SHORT;else if(m instanceof Uint32Array)y=o.UNSIGNED_INT;else if(m instanceof Int32Array)y=o.INT;else if(m instanceof Int8Array)y=o.BYTE;else if(m instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:g,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:v}}function s(d,p,m){const x=p.array,v=p.updateRanges;if(o.bindBuffer(m,d),v.length===0)o.bufferSubData(m,0,x);else{v.sort((y,b)=>y.start-b.start);let g=0;for(let y=1;y<v.length;y++){const b=v[g],w=v[y];w.start<=b.start+b.count+1?b.count=Math.max(b.count,w.start+w.count-b.start):(++g,v[g]=w)}v.length=g+1;for(let y=0,b=v.length;y<b;y++){const w=v[y];o.bufferSubData(m,w.start*x.BYTES_PER_ELEMENT,x,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(o.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=t.get(d);(!x||x.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}var Rb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cb=`#ifdef USE_ALPHAHASH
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
#endif`,wb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Db=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ub=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lb=`#ifdef USE_AOMAP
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
#endif`,Ob=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pb=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ib=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hb=`#ifdef USE_IRIDESCENCE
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
#endif`,Gb=`#ifdef USE_BUMPMAP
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
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Qb=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Jb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jb=`vec3 transformedNormal = objectNormal;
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
#endif`,$b=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i1="gl_FragColor = linearToOutputTexel( gl_FragColor );",a1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,r1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,o1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,c1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p1=`#ifdef USE_GRADIENTMAP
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
}`,m1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_1=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,x1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,S1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,b1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,A1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,R1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,C1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z1=`#if defined( USE_POINTS_UV )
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
#endif`,B1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`#ifdef USE_MORPHTARGETS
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
#endif`,k1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q1=`#ifdef USE_NORMALMAP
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
#endif`,J1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,iA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,fA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,hA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,dA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pA=`#ifdef USE_SKINNING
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
#endif`,mA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gA=`#ifdef USE_SKINNING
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
#endif`,vA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_A=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yA=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,MA=`#ifdef USE_TRANSMISSION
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
#endif`,EA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CA=`uniform sampler2D t2D;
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
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LA=`#include <common>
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
}`,OA=`#if DEPTH_PACKING == 3200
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
}`,PA=`#define DISTANCE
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
}`,IA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FA=`uniform float scale;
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
}`,HA=`uniform vec3 diffuse;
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
}`,GA=`#include <common>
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
}`,VA=`uniform vec3 diffuse;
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
}`,XA=`#define LAMBERT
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
}`,kA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,WA=`#define MATCAP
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
}`,YA=`#define MATCAP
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
}`,qA=`#define NORMAL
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
}`,ZA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,KA=`#define PHONG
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
}`,QA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,JA=`#define STANDARD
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
}`,jA=`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,$A=`#define TOON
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
}`,tR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,eR=`uniform float size;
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
}`,nR=`uniform vec3 diffuse;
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
}`,iR=`#include <common>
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
}`,aR=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sR=`uniform float rotation;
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
}`,rR=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:Rb,alphahash_pars_fragment:Cb,alphamap_fragment:wb,alphamap_pars_fragment:Nb,alphatest_fragment:Db,alphatest_pars_fragment:Ub,aomap_fragment:Lb,aomap_pars_fragment:Ob,batching_pars_vertex:Pb,batching_vertex:Ib,begin_vertex:zb,beginnormal_vertex:Bb,bsdfs:Fb,iridescence_fragment:Hb,bumpmap_pars_fragment:Gb,clipping_planes_fragment:Vb,clipping_planes_pars_fragment:Xb,clipping_planes_pars_vertex:kb,clipping_planes_vertex:Wb,color_fragment:Yb,color_pars_fragment:qb,color_pars_vertex:Zb,color_vertex:Kb,common:Qb,cube_uv_reflection_fragment:Jb,defaultnormal_vertex:jb,displacementmap_pars_vertex:$b,displacementmap_vertex:t1,emissivemap_fragment:e1,emissivemap_pars_fragment:n1,colorspace_fragment:i1,colorspace_pars_fragment:a1,envmap_fragment:s1,envmap_common_pars_fragment:r1,envmap_pars_fragment:o1,envmap_pars_vertex:l1,envmap_physical_pars_fragment:x1,envmap_vertex:u1,fog_vertex:c1,fog_pars_vertex:f1,fog_fragment:h1,fog_pars_fragment:d1,gradientmap_pars_fragment:p1,lightmap_pars_fragment:m1,lights_lambert_fragment:g1,lights_lambert_pars_fragment:v1,lights_pars_begin:_1,lights_toon_fragment:S1,lights_toon_pars_fragment:y1,lights_phong_fragment:M1,lights_phong_pars_fragment:E1,lights_physical_fragment:T1,lights_physical_pars_fragment:b1,lights_fragment_begin:A1,lights_fragment_maps:R1,lights_fragment_end:C1,lightprobes_pars_fragment:w1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:D1,logdepthbuf_pars_vertex:U1,logdepthbuf_vertex:L1,map_fragment:O1,map_pars_fragment:P1,map_particle_fragment:I1,map_particle_pars_fragment:z1,metalnessmap_fragment:B1,metalnessmap_pars_fragment:F1,morphinstance_vertex:H1,morphcolor_vertex:G1,morphnormal_vertex:V1,morphtarget_pars_vertex:X1,morphtarget_vertex:k1,normal_fragment_begin:W1,normal_fragment_maps:Y1,normal_pars_fragment:q1,normal_pars_vertex:Z1,normal_vertex:K1,normalmap_pars_fragment:Q1,clearcoat_normal_fragment_begin:J1,clearcoat_normal_fragment_maps:j1,clearcoat_pars_fragment:$1,iridescence_pars_fragment:tA,opaque_fragment:eA,packing:nA,premultiplied_alpha_fragment:iA,project_vertex:aA,dithering_fragment:sA,dithering_pars_fragment:rA,roughnessmap_fragment:oA,roughnessmap_pars_fragment:lA,shadowmap_pars_fragment:uA,shadowmap_pars_vertex:cA,shadowmap_vertex:fA,shadowmask_pars_fragment:hA,skinbase_vertex:dA,skinning_pars_vertex:pA,skinning_vertex:mA,skinnormal_vertex:gA,specularmap_fragment:vA,specularmap_pars_fragment:_A,tonemapping_fragment:xA,tonemapping_pars_fragment:SA,transmission_fragment:yA,transmission_pars_fragment:MA,uv_pars_fragment:EA,uv_pars_vertex:TA,uv_vertex:bA,worldpos_vertex:AA,background_vert:RA,background_frag:CA,backgroundCube_vert:wA,backgroundCube_frag:NA,cube_vert:DA,cube_frag:UA,depth_vert:LA,depth_frag:OA,distance_vert:PA,distance_frag:IA,equirect_vert:zA,equirect_frag:BA,linedashed_vert:FA,linedashed_frag:HA,meshbasic_vert:GA,meshbasic_frag:VA,meshlambert_vert:XA,meshlambert_frag:kA,meshmatcap_vert:WA,meshmatcap_frag:YA,meshnormal_vert:qA,meshnormal_frag:ZA,meshphong_vert:KA,meshphong_frag:QA,meshphysical_vert:JA,meshphysical_frag:jA,meshtoon_vert:$A,meshtoon_frag:tR,points_vert:eR,points_frag:nR,shadow_vert:iR,shadow_frag:aR,sprite_vert:sR,sprite_frag:rR},Ht={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new q},probesMax:{value:new q},probesResolution:{value:new q}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},oa={basic:{uniforms:Kn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Kn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Kn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Kn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Kn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Kn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Kn([Ht.points,Ht.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Kn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Kn([Ht.common,Ht.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Kn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Kn([Ht.sprite,Ht.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Kn([Ht.common,Ht.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Kn([Ht.lights,Ht.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};oa.physical={uniforms:Kn([oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Ec={r:0,b:0,g:0},oR=new an,SS=new de;SS.set(-1,0,0,0,1,0,0,0,1);function lR(o,t,i,s,l,c){const h=new Ee(0);let d=l===!0?0:1,p,m,x=null,v=0,g=null;function y(U){let B=U.isScene===!0?U.background:null;if(B&&B.isTexture){const R=U.backgroundBlurriness>0;B=t.get(B,R)}return B}function b(U){let B=!1;const R=y(U);R===null?M(h,d):R&&R.isColor&&(M(R,1),B=!0);const N=o.xr.getEnvironmentBlendMode();N==="additive"?i.buffers.color.setClear(0,0,0,1,c):N==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||B)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function w(U,B){const R=y(B);R&&(R.isCubeTexture||R.mapping===zc)?(m===void 0&&(m=new Vn(new ho(1,1,1),new da({name:"BackgroundCubeMaterial",uniforms:uo(oa.backgroundCube.uniforms),vertexShader:oa.backgroundCube.vertexShader,fragmentShader:oa.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(N,D,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=R,m.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(oR.makeRotationFromEuler(B.backgroundRotation)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(SS),m.material.toneMapped=Le.getTransfer(R.colorSpace)!==Ze,(x!==R||v!==R.version||g!==o.toneMapping)&&(m.material.needsUpdate=!0,x=R,v=R.version,g=o.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null)):R&&R.isTexture&&(p===void 0&&(p=new Vn(new Ol(2,2),new da({name:"BackgroundMaterial",uniforms:uo(oa.background.uniforms),vertexShader:oa.background.vertexShader,fragmentShader:oa.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=R,p.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,p.material.toneMapped=Le.getTransfer(R.colorSpace)!==Ze,R.matrixAutoUpdate===!0&&R.updateMatrix(),p.material.uniforms.uvTransform.value.copy(R.matrix),(x!==R||v!==R.version||g!==o.toneMapping)&&(p.material.needsUpdate=!0,x=R,v=R.version,g=o.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function M(U,B){U.getRGB(Ec,mS(o)),i.buffers.color.setClear(Ec.r,Ec.g,Ec.b,B,c)}function S(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(U,B=1){h.set(U),d=B,M(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(U){d=U,M(h,d)},render:b,addToRenderList:w,dispose:S}}function uR(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=g(null);let c=l,h=!1;function d(G,W,nt,Z,tt){let Y=!1;const Q=v(G,Z,nt,W);c!==Q&&(c=Q,m(c.object)),Y=y(G,Z,nt,tt),Y&&b(G,Z,nt,tt),tt!==null&&t.update(tt,o.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,R(G,W,nt,Z),tt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function p(){return o.createVertexArray()}function m(G){return o.bindVertexArray(G)}function x(G){return o.deleteVertexArray(G)}function v(G,W,nt,Z){const tt=Z.wireframe===!0;let Y=s[W.id];Y===void 0&&(Y={},s[W.id]=Y);const Q=G.isInstancedMesh===!0?G.id:0;let ft=Y[Q];ft===void 0&&(ft={},Y[Q]=ft);let lt=ft[nt.id];lt===void 0&&(lt={},ft[nt.id]=lt);let dt=lt[tt];return dt===void 0&&(dt=g(p()),lt[tt]=dt),dt}function g(G){const W=[],nt=[],Z=[];for(let tt=0;tt<i;tt++)W[tt]=0,nt[tt]=0,Z[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:nt,attributeDivisors:Z,object:G,attributes:{},index:null}}function y(G,W,nt,Z){const tt=c.attributes,Y=W.attributes;let Q=0;const ft=nt.getAttributes();for(const lt in ft)if(ft[lt].location>=0){const Et=tt[lt];let Jt=Y[lt];if(Jt===void 0&&(lt==="instanceMatrix"&&G.instanceMatrix&&(Jt=G.instanceMatrix),lt==="instanceColor"&&G.instanceColor&&(Jt=G.instanceColor)),Et===void 0||Et.attribute!==Jt||Jt&&Et.data!==Jt.data)return!0;Q++}return c.attributesNum!==Q||c.index!==Z}function b(G,W,nt,Z){const tt={},Y=W.attributes;let Q=0;const ft=nt.getAttributes();for(const lt in ft)if(ft[lt].location>=0){let Et=Y[lt];Et===void 0&&(lt==="instanceMatrix"&&G.instanceMatrix&&(Et=G.instanceMatrix),lt==="instanceColor"&&G.instanceColor&&(Et=G.instanceColor));const Jt={};Jt.attribute=Et,Et&&Et.data&&(Jt.data=Et.data),tt[lt]=Jt,Q++}c.attributes=tt,c.attributesNum=Q,c.index=Z}function w(){const G=c.newAttributes;for(let W=0,nt=G.length;W<nt;W++)G[W]=0}function M(G){S(G,0)}function S(G,W){const nt=c.newAttributes,Z=c.enabledAttributes,tt=c.attributeDivisors;nt[G]=1,Z[G]===0&&(o.enableVertexAttribArray(G),Z[G]=1),tt[G]!==W&&(o.vertexAttribDivisor(G,W),tt[G]=W)}function U(){const G=c.newAttributes,W=c.enabledAttributes;for(let nt=0,Z=W.length;nt<Z;nt++)W[nt]!==G[nt]&&(o.disableVertexAttribArray(nt),W[nt]=0)}function B(G,W,nt,Z,tt,Y,Q){Q===!0?o.vertexAttribIPointer(G,W,nt,tt,Y):o.vertexAttribPointer(G,W,nt,Z,tt,Y)}function R(G,W,nt,Z){w();const tt=Z.attributes,Y=nt.getAttributes(),Q=W.defaultAttributeValues;for(const ft in Y){const lt=Y[ft];if(lt.location>=0){let dt=tt[ft];if(dt===void 0&&(ft==="instanceMatrix"&&G.instanceMatrix&&(dt=G.instanceMatrix),ft==="instanceColor"&&G.instanceColor&&(dt=G.instanceColor)),dt!==void 0){const Et=dt.normalized,Jt=dt.itemSize,Zt=t.get(dt);if(Zt===void 0)continue;const F=Zt.buffer,mt=Zt.type,Rt=Zt.bytesPerElement,J=mt===o.INT||mt===o.UNSIGNED_INT||dt.gpuType===Qp;if(dt.isInterleavedBufferAttribute){const ht=dt.data,bt=ht.stride,zt=dt.offset;if(ht.isInstancedInterleavedBuffer){for(let vt=0;vt<lt.locationSize;vt++)S(lt.location+vt,ht.meshPerAttribute);G.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let vt=0;vt<lt.locationSize;vt++)M(lt.location+vt);o.bindBuffer(o.ARRAY_BUFFER,F);for(let vt=0;vt<lt.locationSize;vt++)B(lt.location+vt,Jt/lt.locationSize,mt,Et,bt*Rt,(zt+Jt/lt.locationSize*vt)*Rt,J)}else{if(dt.isInstancedBufferAttribute){for(let ht=0;ht<lt.locationSize;ht++)S(lt.location+ht,dt.meshPerAttribute);G.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ht=0;ht<lt.locationSize;ht++)M(lt.location+ht);o.bindBuffer(o.ARRAY_BUFFER,F);for(let ht=0;ht<lt.locationSize;ht++)B(lt.location+ht,Jt/lt.locationSize,mt,Et,Jt*Rt,Jt/lt.locationSize*ht*Rt,J)}}else if(Q!==void 0){const Et=Q[ft];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(lt.location,Et);break;case 3:o.vertexAttrib3fv(lt.location,Et);break;case 4:o.vertexAttrib4fv(lt.location,Et);break;default:o.vertexAttrib1fv(lt.location,Et)}}}}U()}function N(){L();for(const G in s){const W=s[G];for(const nt in W){const Z=W[nt];for(const tt in Z){const Y=Z[tt];for(const Q in Y)x(Y[Q].object),delete Y[Q];delete Z[tt]}}delete s[G]}}function D(G){if(s[G.id]===void 0)return;const W=s[G.id];for(const nt in W){const Z=W[nt];for(const tt in Z){const Y=Z[tt];for(const Q in Y)x(Y[Q].object),delete Y[Q];delete Z[tt]}}delete s[G.id]}function O(G){for(const W in s){const nt=s[W];for(const Z in nt){const tt=nt[Z];if(tt[G.id]===void 0)continue;const Y=tt[G.id];for(const Q in Y)x(Y[Q].object),delete Y[Q];delete tt[G.id]}}}function T(G){for(const W in s){const nt=s[W],Z=G.isInstancedMesh===!0?G.id:0,tt=nt[Z];if(tt!==void 0){for(const Y in tt){const Q=tt[Y];for(const ft in Q)x(Q[ft].object),delete Q[ft];delete tt[Y]}delete nt[Z],Object.keys(nt).length===0&&delete s[W]}}}function L(){I(),h=!0,c!==l&&(c=l,m(c.object))}function I(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:L,resetDefaultState:I,dispose:N,releaseStatesOfGeometry:D,releaseStatesOfObject:T,releaseStatesOfProgram:O,initAttributes:w,enableAttribute:M,disableUnusedAttributes:U}}function cR(o,t,i){let s;function l(p){s=p}function c(p,m){o.drawArrays(s,p,m),i.update(m,s,1)}function h(p,m,x){x!==0&&(o.drawArraysInstanced(s,p,m,x),i.update(m,s,x))}function d(p,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,x);let g=0;for(let y=0;y<x;y++)g+=m[y];i.update(g,s,1)}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function fR(o,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Vi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const T=O===ha&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==mi&&O!==la&&!T&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const x=p(m);x!==m&&(le("WebGLRenderer:",m,"not supported, using",x,"instead."),m=x);const v=i.logarithmicDepthBuffer===!0,g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control");i.reversedDepthBuffer===!0&&g===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),B=o.getParameter(o.MAX_VARYING_VECTORS),R=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),N=o.getParameter(o.MAX_SAMPLES),D=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:b,maxTextureSize:w,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:U,maxVaryings:B,maxFragmentUniforms:R,maxSamples:N,samples:D}}function hR(o){const t=this;let i=null,s=0,l=!1,c=!1;const h=new Oa,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){const y=v.length!==0||g||s!==0||l;return l=g,s=v.length,y},this.beginShadows=function(){c=!0,x(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,g){i=x(v,g,0)},this.setState=function(v,g,y){const b=v.clippingPlanes,w=v.clipIntersection,M=v.clipShadows,S=o.get(v);if(!l||b===null||b.length===0||c&&!M)c?x(null):m();else{const U=c?0:s,B=U*4;let R=S.clippingState||null;p.value=R,R=x(b,g,B,y);for(let N=0;N!==B;++N)R[N]=i[N];S.clippingState=R,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=U}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function x(v,g,y,b){const w=v!==null?v.length:0;let M=null;if(w!==0){if(M=p.value,b!==!0||M===null){const S=y+w*4,U=g.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<S)&&(M=new Float32Array(S));for(let B=0,R=y;B!==w;++B,R+=4)h.copy(v[B]).applyMatrix4(U,d),h.normal.toArray(M,R),M[R+3]=h.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,M}}const so=4,dR=6,pR=20,mR=256,ml=new hm,hx=new Ee;let Zd=null,Kd=0,Qd=0,Jd=!1;const gR=new q,Ks=new q;class dx{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=gR}=c;Zd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(t,s,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Zd,Kd,Qd),this._renderer.xr.enabled=Jd,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===$s||t.mapping===lo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:ha,format:Vi,colorSpace:Uc,depthBuffer:!1},l=px(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=px(t,i,s);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=vR(c)),this._blurMaterial=xR(c,t,i),this._ggxMaterial=_R(c,t,i)}return l}_compileMaterial(t){const i=new Vn(new gi,t);this._renderer.compile(i,ml)}_sceneToCubeUV(t,i,s,l,c){const p=new wi(90,1,i,s),m=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,y=v.toneMapping;v.getClearColor(hx),v.toneMapping=ca,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(l),v.clearDepth(),v.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Vn(new ho,new uS({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1})));const w=this._backgroundBox,M=w.material;let S=!1;const U=t.background;U?U.isColor&&(M.color.copy(U),t.background=null,S=!0):(M.color.copy(hx),S=!0);for(let B=0;B<6;B++){const R=B%3;R===0?(p.up.set(0,m[B],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+x[B],c.y,c.z)):R===1?(p.up.set(0,0,m[B]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+x[B],c.z)):(p.up.set(0,m[B],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+x[B]));const N=this._cubeSize;no(l,R*N,B>2?N:0,N,N),v.setRenderTarget(l),S&&v.render(w,p),v.render(t,p)}v.toneMapping=y,v.autoClear=g,t.background=U}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===$s||t.mapping===lo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=gx()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mx());const c=l?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=c;const d=c.uniforms;d.envMap.value=t;const p=this._cubeSize;no(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,ml)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let c=1;c<l;c++)this._applyGGXFilter(t,c-1,c);i.autoClear=s}_applyGGXFilter(t,i,s){const l=this._renderer,c=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[s];d.material=h;const p=h.uniforms,m=s/(this._lodMeshes.length-1),x=i/(this._lodMeshes.length-1),v=Math.sqrt(m*m-x*x),g=m*1.25,y=v*g,{_lodMax:b}=this,w=this._sizeLods[s],M=3*w*(s>b-so?s-b+so:0),S=4*(this._cubeSize-w);p.envMap.value=t.texture,p.roughness.value=y,p.mipInt.value=b-i,no(c,M,S,3*w,2*w),l.setRenderTarget(c),l.render(d,ml),p.envMap.value=c.texture,p.roughness.value=0,p.mipInt.value=b-s,no(t,M,S,3*w,2*w),l.setRenderTarget(t),l.render(d,ml)}_blur(t,i,s,l){const c=this._pingPongRenderTarget,h=Math.min(l,Math.PI)/Math.SQRT2;this._blurPass(t,c,i,s,h),this._blurPass(c,t,s,s,h)}_blurPass(t,i,s,l,c){const h=this._renderer,d=this._blurMaterial,p=this._lodMeshes[l];p.material=d;const m=d.uniforms;m.envMap.value=t.texture,m.sigma.value=c,m.mipInt.value=this._lodMax-s;const x=this._sizeLods[l],v=3*x*(l>this._lodMax-so?l-this._lodMax+so:0),g=4*(this._cubeSize-x);no(i,v,g,3*x,2*x),h.setRenderTarget(i),h.render(p,ml)}}function vR(o){const t=[],i=[];let s=o;const l=o-so+1+dR;for(let c=0;c<l;c++){const h=Math.pow(2,s);t.push(h);const d=1/(h-2),p=-d,m=1+d,x=[p,p,m,p,m,m,p,p,m,m,p,m],v=6,g=6,y=3,b=new Float32Array(y*g*v),w=new Float32Array(y*g*v);for(let S=0;S<v;S++){const U=S%3*2/3-1,B=S>2?0:-1,R=[U,B,0,U+2/3,B,0,U+2/3,B+1,0,U,B,0,U+2/3,B+1,0,U,B+1,0];b.set(R,y*g*S);for(let N=0;N<g;N++){const D=x[N*2]*2-1,O=x[N*2+1]*2-1;S===0?Ks.set(1,O,D):S===1?Ks.set(-D,1,-O):S===2?Ks.set(-D,O,1):S===3?Ks.set(-1,O,-D):S===4?Ks.set(-D,-1,O):Ks.set(D,O,-1),Ks.toArray(w,(S*g+N)*y)}}const M=new gi;M.setAttribute("position",new ki(b,y)),M.setAttribute("outputDirection",new ki(w,y)),i.push(new Vn(M,null)),s>so&&s--}return{lodMeshes:i,sizeLods:t}}function px(o,t,i){const s=new Xi(o,t,i);return s.texture.mapping=zc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function no(o,t,i,s,l){o.viewport.set(t,i,s,l),o.scissor.set(t,i,s,l)}function _R(o,t,i){return new da({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:mR,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ia,depthTest:!1,depthWrite:!1})}function xR(o,t,i){return new da({name:"SphericalGaussianBlur",defines:{SAMPLES:pR,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Fc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Ia,depthTest:!1,depthWrite:!1})}function mx(){return new da({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Ia,depthTest:!1,depthWrite:!1})}function gx(){return new da({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ia,depthTest:!1,depthWrite:!1})}function Fc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class yS extends Xi{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new cS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ho(5,5,5),c=new da({name:"CubemapFromEquirect",uniforms:uo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ni,blending:Ia});c.uniforms.tEquirect.value=i;const h=new Vn(l,c),d=i.minFilter;return i.minFilter===Qs&&(i.minFilter=Gn),new Mb(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}function SR(o){let t=new WeakMap,i=new WeakMap,s=null;function l(g,y=!1){return g==null?null:y?h(g):c(g)}function c(g){if(g&&g.isTexture){const y=g.mapping;if(y===xd||y===Sd)if(t.has(g)){const b=t.get(g).texture;return d(b,g.mapping)}else{const b=g.image;if(b&&b.height>0){const w=new yS(b.height);return w.fromEquirectangularTexture(o,g),t.set(g,w),g.addEventListener("dispose",m),d(w.texture,g.mapping)}else return null}}return g}function h(g){if(g&&g.isTexture){const y=g.mapping,b=y===xd||y===Sd,w=y===$s||y===lo;if(b||w){let M=i.get(g);const S=M!==void 0?M.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return s===null&&(s=new dx(o)),M=b?s.fromEquirectangular(g,M):s.fromCubemap(g,M),M.texture.pmremVersion=g.pmremVersion,i.set(g,M),M.texture;if(M!==void 0)return M.texture;{const U=g.image;return b&&U&&U.height>0||w&&U&&p(U)?(s===null&&(s=new dx(o)),M=b?s.fromEquirectangular(g):s.fromCubemap(g),M.texture.pmremVersion=g.pmremVersion,i.set(g,M),g.addEventListener("dispose",x),M.texture):null}}}return g}function d(g,y){return y===xd?g.mapping=$s:y===Sd&&(g.mapping=lo),g}function p(g){let y=0;const b=6;for(let w=0;w<b;w++)g[w]!==void 0&&y++;return y===b}function m(g){const y=g.target;y.removeEventListener("dispose",m);const b=t.get(y);b!==void 0&&(t.delete(y),b.dispose())}function x(g){const y=g.target;y.removeEventListener("dispose",x);const b=i.get(y);b!==void 0&&(i.delete(y),b.dispose())}function v(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:v}}function yR(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&ro("WebGLRenderer: "+s+" extension not supported."),l}}}function MR(o,t,i,s){const l={},c=new WeakMap;function h(v){const g=v.target;g.index!==null&&t.remove(g.index);for(const b in g.attributes)t.remove(g.attributes[b]);g.removeEventListener("dispose",h),delete l[g.id];const y=c.get(g);y&&(t.remove(y),c.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function d(v,g){return l[g.id]===!0||(g.addEventListener("dispose",h),l[g.id]=!0,i.memory.geometries++),g}function p(v){const g=v.attributes;for(const y in g)t.update(g[y],o.ARRAY_BUFFER)}function m(v){const g=[],y=v.index,b=v.attributes.position;let w=0;if(b===void 0)return;if(y!==null){const U=y.array;w=y.version;for(let B=0,R=U.length;B<R;B+=3){const N=U[B+0],D=U[B+1],O=U[B+2];g.push(N,D,D,O,O,N)}}else{const U=b.array;w=b.version;for(let B=0,R=U.length/3-1;B<R;B+=3){const N=B+0,D=B+1,O=B+2;g.push(N,D,D,O,O,N)}}const M=new(b.count>=65535?oS:rS)(g,1);M.version=w;const S=c.get(v);S&&t.remove(S),c.set(v,M)}function x(v){const g=c.get(v);if(g){const y=v.index;y!==null&&g.version<y.version&&m(v)}else m(v);return c.get(v)}return{get:d,update:p,getWireframeAttribute:x}}function ER(o,t,i){let s;function l(v){s=v}let c,h;function d(v){c=v.type,h=v.bytesPerElement}function p(v,g){o.drawElements(s,g,c,v*h),i.update(g,s,1)}function m(v,g,y){y!==0&&(o.drawElementsInstanced(s,g,c,v*h,y),i.update(g,s,y))}function x(v,g,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,g,0,c,v,0,y);let w=0;for(let M=0;M<y;M++)w+=g[M];i.update(w,s,1)}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=x}function TR(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:ze("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function bR(o,t,i){const s=new WeakMap,l=new on;function c(h,d,p){const m=h.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=x!==void 0?x.length:0;let g=s.get(d);if(g===void 0||g.count!==v){let I=function(){T.dispose(),s.delete(d),d.removeEventListener("dispose",I)};var y=I;g!==void 0&&g.texture.dispose();const b=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],B=d.morphAttributes.color||[];let R=0;b===!0&&(R=1),w===!0&&(R=2),M===!0&&(R=3);let N=d.attributes.position.count*R,D=1;N>t.maxTextureSize&&(D=Math.ceil(N/t.maxTextureSize),N=t.maxTextureSize);const O=new Float32Array(N*D*4*v),T=new aS(O,N,D,v);T.type=la,T.needsUpdate=!0;const L=R*4;for(let G=0;G<v;G++){const W=S[G],nt=U[G],Z=B[G],tt=N*D*4*G;for(let Y=0;Y<W.count;Y++){const Q=Y*L;b===!0&&(l.fromBufferAttribute(W,Y),O[tt+Q+0]=l.x,O[tt+Q+1]=l.y,O[tt+Q+2]=l.z,O[tt+Q+3]=0),w===!0&&(l.fromBufferAttribute(nt,Y),O[tt+Q+4]=l.x,O[tt+Q+5]=l.y,O[tt+Q+6]=l.z,O[tt+Q+7]=0),M===!0&&(l.fromBufferAttribute(Z,Y),O[tt+Q+8]=l.x,O[tt+Q+9]=l.y,O[tt+Q+10]=l.z,O[tt+Q+11]=Z.itemSize===4?l.w:1)}}g={count:v,texture:T,size:new ee(N,D)},s.set(d,g),d.addEventListener("dispose",I)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let M=0;M<m.length;M++)b+=m[M];const w=d.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",w),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",g.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",g.size)}return{update:c}}function AR(o,t,i,s,l){let c=new WeakMap;function h(m){const x=l.render.frame,v=m.geometry,g=t.get(m,v);if(c.get(g)!==x&&(t.update(g),c.set(g,x)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),c.get(m)!==x&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),c.set(m,x))),m.isSkinnedMesh){const y=m.skeleton;c.get(y)!==x&&(y.update(),c.set(y,x))}return g}function d(){c=new WeakMap}function p(m){const x=m.target;x.removeEventListener("dispose",p),s.releaseStatesOfObject(x),i.remove(x.instanceMatrix),x.instanceColor!==null&&i.remove(x.instanceColor)}return{update:h,dispose:d}}const RR={[Xx]:"LINEAR_TONE_MAPPING",[kx]:"REINHARD_TONE_MAPPING",[Wx]:"CINEON_TONE_MAPPING",[Kp]:"ACES_FILMIC_TONE_MAPPING",[qx]:"AGX_TONE_MAPPING",[Zx]:"NEUTRAL_TONE_MAPPING",[Yx]:"CUSTOM_TONE_MAPPING"};function CR(o,t,i,s,l,c){const h=new Xi(t,i,{type:o,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null;const m=new gi;m.setAttribute("position",new Cn([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Cn([0,2,0,0,2,0],2));const x=new gb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new Vn(m,x),g=new hm(-1,1,1,-1,0,1);let y=null,b=null,w=!1,M,S=null,U=[],B=!1;this.setSize=function(R,N){h.setSize(R,N),d!==null&&d.setSize(R,N),p!==null&&p.setSize(R,N);for(let D=0;D<U.length;D++){const O=U[D];O.setSize&&O.setSize(R,N)}},this.setEffects=function(R){U=R,B=U.length>0&&U[0].isRenderPass===!0;const N=h.width,D=h.height;U.length>0&&d===null&&(d=new Xi(N,D,{type:ha,depthBuffer:!1,stencilBuffer:!1}),p=new Xi(N,D,{type:ha,depthBuffer:!1,stencilBuffer:!1}));for(let O=0;O<U.length;O++){const T=U[O];T.setSize&&T.setSize(N,D)}},this.begin=function(R,N){if(w||R.toneMapping===ca&&U.length===0)return!1;if(S=N,N!==null){const D=N.width,O=N.height;(h.width!==D||h.height!==O)&&this.setSize(D,O)}return B===!1&&R.setRenderTarget(h),M=R.toneMapping,R.toneMapping=ca,!0},this.hasRenderPass=function(){return B},this.end=function(R,N){R.toneMapping=M,w=!0;let D=h,O=d;for(let T=0;T<U.length;T++){const L=U[T];L.enabled!==!1&&(L.render(R,O,D,N),L.needsSwap!==!1&&(D=O,O=O===d?p:d))}if(y!==R.outputColorSpace||b!==R.toneMapping){y=R.outputColorSpace,b=R.toneMapping,x.defines={},Le.getTransfer(y)===Ze&&(x.defines.SRGB_TRANSFER="");const T=RR[b];T&&(x.defines[T]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=D.texture,R.setRenderTarget(S),R.render(v,g),S=null,w=!1},this.isCompositing=function(){return w},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),m.dispose(),x.dispose()}}const MS=new In,Xp=new Dl(1,1),ES=new aS,TS=new UT,bS=new cS,vx=[],_x=[],xx=new Float32Array(16),Sx=new Float32Array(9),yx=new Float32Array(4);function po(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=vx[l];if(c===void 0&&(c=new Float32Array(l),vx[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(c,d)}return c}function yn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Mn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Hc(o,t){let i=_x[t];i===void 0&&(i=new Int32Array(t),_x[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function wR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function NR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;o.uniform2fv(this.addr,t),Mn(i,t)}}function DR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(yn(i,t))return;o.uniform3fv(this.addr,t),Mn(i,t)}}function UR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;o.uniform4fv(this.addr,t),Mn(i,t)}}function LR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(yn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Mn(i,t)}else{if(yn(i,s))return;yx.set(s),o.uniformMatrix2fv(this.addr,!1,yx),Mn(i,s)}}function OR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(yn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Mn(i,t)}else{if(yn(i,s))return;Sx.set(s),o.uniformMatrix3fv(this.addr,!1,Sx),Mn(i,s)}}function PR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(yn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Mn(i,t)}else{if(yn(i,s))return;xx.set(s),o.uniformMatrix4fv(this.addr,!1,xx),Mn(i,s)}}function IR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function zR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;o.uniform2iv(this.addr,t),Mn(i,t)}}function BR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yn(i,t))return;o.uniform3iv(this.addr,t),Mn(i,t)}}function FR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;o.uniform4iv(this.addr,t),Mn(i,t)}}function HR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function GR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;o.uniform2uiv(this.addr,t),Mn(i,t)}}function VR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yn(i,t))return;o.uniform3uiv(this.addr,t),Mn(i,t)}}function XR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;o.uniform4uiv(this.addr,t),Mn(i,t)}}function kR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(Xp.compareFunction=i.isReversedDepthBuffer()?im:nm,c=Xp):c=MS,i.setTexture2D(t||c,l)}function WR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||TS,l)}function YR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||bS,l)}function qR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||ES,l)}function ZR(o){switch(o){case 5126:return wR;case 35664:return NR;case 35665:return DR;case 35666:return UR;case 35674:return LR;case 35675:return OR;case 35676:return PR;case 5124:case 35670:return IR;case 35667:case 35671:return zR;case 35668:case 35672:return BR;case 35669:case 35673:return FR;case 5125:return HR;case 36294:return GR;case 36295:return VR;case 36296:return XR;case 35678:case 36198:case 36298:case 36306:case 35682:return kR;case 35679:case 36299:case 36307:return WR;case 35680:case 36300:case 36308:case 36293:return YR;case 36289:case 36303:case 36311:case 36292:return qR}}function KR(o,t){o.uniform1fv(this.addr,t)}function QR(o,t){const i=po(t,this.size,2);o.uniform2fv(this.addr,i)}function JR(o,t){const i=po(t,this.size,3);o.uniform3fv(this.addr,i)}function jR(o,t){const i=po(t,this.size,4);o.uniform4fv(this.addr,i)}function $R(o,t){const i=po(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function t3(o,t){const i=po(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function e3(o,t){const i=po(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function n3(o,t){o.uniform1iv(this.addr,t)}function i3(o,t){o.uniform2iv(this.addr,t)}function a3(o,t){o.uniform3iv(this.addr,t)}function s3(o,t){o.uniform4iv(this.addr,t)}function r3(o,t){o.uniform1uiv(this.addr,t)}function o3(o,t){o.uniform2uiv(this.addr,t)}function l3(o,t){o.uniform3uiv(this.addr,t)}function u3(o,t){o.uniform4uiv(this.addr,t)}function c3(o,t,i){const s=this.cache,l=t.length,c=Hc(i,l);yn(s,c)||(o.uniform1iv(this.addr,c),Mn(s,c));let h;this.type===o.SAMPLER_2D_SHADOW?h=Xp:h=MS;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||h,c[d])}function f3(o,t,i){const s=this.cache,l=t.length,c=Hc(i,l);yn(s,c)||(o.uniform1iv(this.addr,c),Mn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||TS,c[h])}function h3(o,t,i){const s=this.cache,l=t.length,c=Hc(i,l);yn(s,c)||(o.uniform1iv(this.addr,c),Mn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||bS,c[h])}function d3(o,t,i){const s=this.cache,l=t.length,c=Hc(i,l);yn(s,c)||(o.uniform1iv(this.addr,c),Mn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||ES,c[h])}function p3(o){switch(o){case 5126:return KR;case 35664:return QR;case 35665:return JR;case 35666:return jR;case 35674:return $R;case 35675:return t3;case 35676:return e3;case 5124:case 35670:return n3;case 35667:case 35671:return i3;case 35668:case 35672:return a3;case 35669:case 35673:return s3;case 5125:return r3;case 36294:return o3;case 36295:return l3;case 36296:return u3;case 35678:case 36198:case 36298:case 36306:case 35682:return c3;case 35679:case 36299:case 36307:return f3;case 35680:case 36300:case 36308:case 36293:return h3;case 36289:case 36303:case 36311:case 36292:return d3}}class m3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=ZR(i.type)}}class g3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=p3(i.type)}}class v3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function Mx(o,t){o.seq.push(t),o.map[t.id]=t}function _3(o,t,i){const s=o.name,l=s.length;for(jd.lastIndex=0;;){const c=jd.exec(s),h=jd.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){Mx(i,m===void 0?new m3(d,o,t):new g3(d,o,t));break}else{let v=i.map[d];v===void 0&&(v=new v3(d),Mx(i,v)),i=v}}}class wc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=t.getActiveUniform(i,h),p=t.getUniformLocation(i,d.name);_3(d,p,this)}const l=[],c=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):c.push(h);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function Ex(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const x3=37297;let S3=0;function y3(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Tx=new de;function M3(o){Le._getMatrix(Tx,Le.workingColorSpace,o);const t=`mat3( ${Tx.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Lc:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function bx(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),c=(o.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+y3(o.getShaderSource(t),d)}else return c}function E3(o,t){const i=M3(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const T3={[Xx]:"Linear",[kx]:"Reinhard",[Wx]:"Cineon",[Kp]:"ACESFilmic",[qx]:"AgX",[Zx]:"Neutral",[Yx]:"Custom"};function b3(o,t){const i=T3[t];return i===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Tc=new q;function A3(){Le.getLuminanceCoefficients(Tc);const o=Tc.x.toFixed(4),t=Tc.y.toFixed(4),i=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function C3(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function w3(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function xl(o){return o!==""}function Ax(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rx(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const N3=/^[ \t]*#include +<([\w\d./]+)>/gm;function kp(o){return o.replace(N3,U3)}const D3=new Map;function U3(o,t){let i=ve[t];if(i===void 0){const s=D3.get(t);if(s!==void 0)i=ve[s],le('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return kp(i)}const L3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cx(o){return o.replace(L3,O3)}function O3(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function wx(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}const P3={[Sl]:"SHADOWMAP_TYPE_PCF",[vl]:"SHADOWMAP_TYPE_VSM"};function I3(o){return P3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const z3={[$s]:"ENVMAP_TYPE_CUBE",[lo]:"ENVMAP_TYPE_CUBE",[zc]:"ENVMAP_TYPE_CUBE_UV"};function B3(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":z3[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const F3={[lo]:"ENVMAP_MODE_REFRACTION"};function H3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":F3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const G3={[Vx]:"ENVMAP_BLENDING_MULTIPLY",[WE]:"ENVMAP_BLENDING_MIX",[YE]:"ENVMAP_BLENDING_ADD"};function V3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":G3[o.combine]||"ENVMAP_BLENDING_NONE"}function X3(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function k3(o,t,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=I3(i),m=B3(i),x=H3(i),v=V3(i),g=X3(i),y=R3(i),b=C3(c),w=l.createProgram();let M,S,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(xl).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(xl).join(`
`),S.length>0&&(S+=`
`)):(M=[wx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+x:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),S=[wx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+x:"",i.envMap?"#define "+v:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ca?"#define TONE_MAPPING":"",i.toneMapping!==ca?ve.tonemapping_pars_fragment:"",i.toneMapping!==ca?b3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,E3("linearToOutputTexel",i.outputColorSpace),A3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(xl).join(`
`)),h=kp(h),h=Ax(h,i),h=Rx(h,i),d=kp(d),d=Ax(d,i),d=Rx(d,i),h=Cx(h),d=Cx(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===P_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===P_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const B=U+M+h,R=U+S+d,N=Ex(l,l.VERTEX_SHADER,B),D=Ex(l,l.FRAGMENT_SHADER,R);l.attachShader(w,N),l.attachShader(w,D),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function O(G){if(o.debug.checkShaderErrors){const W=l.getProgramInfoLog(w)||"",nt=l.getShaderInfoLog(N)||"",Z=l.getShaderInfoLog(D)||"",tt=W.trim(),Y=nt.trim(),Q=Z.trim();let ft=!0,lt=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(ft=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,w,N,D);else{const dt=bx(l,N,"vertex"),Et=bx(l,D,"fragment");ze("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+tt+`
`+dt+`
`+Et)}else tt!==""?le("WebGLProgram: Program Info Log:",tt):(Y===""||Q==="")&&(lt=!1);lt&&(G.diagnostics={runnable:ft,programLog:tt,vertexShader:{log:Y,prefix:M},fragmentShader:{log:Q,prefix:S}})}l.deleteShader(N),l.deleteShader(D),T=new wc(l,w),L=w3(l,w)}let T;this.getUniforms=function(){return T===void 0&&O(this),T};let L;this.getAttributes=function(){return L===void 0&&O(this),L};let I=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=l.getProgramParameter(w,x3)),I},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=S3++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=N,this.fragmentShader=D,this}let W3=0;class Y3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new q3(t),i.set(t,s)),s}}class q3{constructor(t){this.id=W3++,this.code=t,this.usedTimes=0}}function Z3(o){return o===tr||o===Nc||o===Dc}function K3(o,t,i,s,l,c){const h=new rm,d=new Y3,p=new Set,m=[],x=new Map,v=s.logarithmicDepthBuffer;let g=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return p.add(T),T===0?"uv":`uv${T}`}function w(T,L,I,G,W,nt){const Z=G.fog,tt=W.geometry,Y=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,Q=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,ft=t.get(T.envMap||Y,Q),lt=ft&&ft.mapping===zc?ft.image.height:null,dt=y[T.type];T.precision!==null&&(g=s.getMaxPrecision(T.precision),g!==T.precision&&le("WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));const Et=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Jt=Et!==void 0?Et.length:0;let Zt=0;tt.morphAttributes.position!==void 0&&(Zt=1),tt.morphAttributes.normal!==void 0&&(Zt=2),tt.morphAttributes.color!==void 0&&(Zt=3);let F,mt,Rt,J;if(dt){const De=oa[dt];F=De.vertexShader,mt=De.fragmentShader}else{F=T.vertexShader,mt=T.fragmentShader;const De=d.getVertexShaderStage(T),fe=d.getFragmentShaderStage(T);d.update(T,De,fe),Rt=De.id,J=fe.id}const ht=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),zt=W.isInstancedMesh===!0,vt=W.isBatchedMesh===!0,Ct=!!T.map,Xe=!!T.matcap,ge=!!ft,_e=!!T.aoMap,Te=!!T.lightMap,ne=!!T.bumpMap&&T.wireframe===!1,ae=!!T.normalMap,ke=!!T.displacementMap,dn=!!T.emissiveMap,Be=!!T.metalnessMap,en=!!T.roughnessMap,k=T.anisotropy>0,sn=T.clearcoat>0,Ie=T.dispersion>0,P=T.retroreflectivity>0,E=T.iridescence>0,et=T.sheen>0,ot=T.transmission>0,pt=k&&!!T.anisotropyMap,At=sn&&!!T.clearcoatMap,Dt=sn&&!!T.clearcoatNormalMap,gt=sn&&!!T.clearcoatRoughnessMap,Mt=E&&!!T.iridescenceMap,Nt=E&&!!T.iridescenceThicknessMap,$t=et&&!!T.sheenColorMap,It=et&&!!T.sheenRoughnessMap,Pt=!!T.specularMap,Xt=!!T.specularColorMap,ie=!!T.specularIntensityMap,ce=ot&&!!T.transmissionMap,X=ot&&!!T.thicknessMap,wt=!!T.gradientMap,yt=!!T.alphaMap,Ut=T.alphaTest>0,Vt=!!T.alphaHash,Tt=!!T.extensions;let jt=ca;T.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(jt=o.toneMapping);const Gt={shaderID:dt,shaderType:T.type,shaderName:T.name,vertexShader:F,fragmentShader:mt,defines:T.defines,customVertexShaderID:Rt,customFragmentShaderID:J,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:vt,batchingColor:vt&&W._colorsTexture!==null,instancing:zt,instancingColor:zt&&W.instanceColor!==null,instancingMorph:zt&&W.morphTexture!==null,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:Ct,matcap:Xe,envMap:ge,envMapMode:ge&&ft.mapping,envMapCubeUVHeight:lt,aoMap:_e,lightMap:Te,bumpMap:ne,normalMap:ae,displacementMap:ke,emissiveMap:dn,normalMapObjectSpace:ae&&T.normalMapType===QE,normalMapTangentSpace:ae&&T.normalMapType===Gp,packedNormalMap:ae&&T.normalMapType===Gp&&Z3(T.normalMap.format),metalnessMap:Be,roughnessMap:en,anisotropy:k,anisotropyMap:pt,clearcoat:sn,clearcoatMap:At,clearcoatNormalMap:Dt,clearcoatRoughnessMap:gt,dispersion:Ie,retroreflection:P,iridescence:E,iridescenceMap:Mt,iridescenceThicknessMap:Nt,sheen:et,sheenColorMap:$t,sheenRoughnessMap:It,specularMap:Pt,specularColorMap:Xt,specularIntensityMap:ie,transmission:ot,transmissionMap:ce,thicknessMap:X,gradientMap:wt,opaque:T.transparent===!1&&T.blending===yl&&T.alphaToCoverage===!1,alphaMap:yt,alphaTest:Ut,alphaHash:Vt,combine:T.combine,mapUv:Ct&&b(T.map.channel),aoMapUv:_e&&b(T.aoMap.channel),lightMapUv:Te&&b(T.lightMap.channel),bumpMapUv:ne&&b(T.bumpMap.channel),normalMapUv:ae&&b(T.normalMap.channel),displacementMapUv:ke&&b(T.displacementMap.channel),emissiveMapUv:dn&&b(T.emissiveMap.channel),metalnessMapUv:Be&&b(T.metalnessMap.channel),roughnessMapUv:en&&b(T.roughnessMap.channel),anisotropyMapUv:pt&&b(T.anisotropyMap.channel),clearcoatMapUv:At&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:It&&b(T.sheenRoughnessMap.channel),specularMapUv:Pt&&b(T.specularMap.channel),specularColorMapUv:Xt&&b(T.specularColorMap.channel),specularIntensityMapUv:ie&&b(T.specularIntensityMap.channel),transmissionMapUv:ce&&b(T.transmissionMap.channel),thicknessMapUv:X&&b(T.thicknessMap.channel),alphaMapUv:yt&&b(T.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(ae||k),vertexNormals:!!tt.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!tt.attributes.uv&&(Ct||yt),fog:!!Z,useFog:T.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||tt.attributes.normal===void 0&&ae===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:bt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:tt.attributes.position!==void 0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:Jt,morphTextureStride:Zt,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:nt.length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:T.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:jt,decodeVideoTexture:Ct&&T.map.isVideoTexture===!0&&Le.getTransfer(T.map.colorSpace)===Ze,decodeVideoTextureEmissive:dn&&T.emissiveMap.isVideoTexture===!0&&Le.getTransfer(T.emissiveMap.colorSpace)===Ze,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Hi,flipSided:T.side===ni,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Tt&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&T.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Gt.vertexUv1s=p.has(1),Gt.vertexUv2s=p.has(2),Gt.vertexUv3s=p.has(3),p.clear(),Gt}function M(T){const L=[];if(T.shaderID?L.push(T.shaderID):(L.push(T.customVertexShaderID),L.push(T.customFragmentShaderID)),T.defines!==void 0)for(const I in T.defines)L.push(I),L.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(S(L,T),U(L,T),L.push(o.outputColorSpace)),L.push(T.customProgramCacheKey),L.join()}function S(T,L){T.push(L.precision),T.push(L.outputColorSpace),T.push(L.envMapMode),T.push(L.envMapCubeUVHeight),T.push(L.mapUv),T.push(L.alphaMapUv),T.push(L.lightMapUv),T.push(L.aoMapUv),T.push(L.bumpMapUv),T.push(L.normalMapUv),T.push(L.displacementMapUv),T.push(L.emissiveMapUv),T.push(L.metalnessMapUv),T.push(L.roughnessMapUv),T.push(L.anisotropyMapUv),T.push(L.clearcoatMapUv),T.push(L.clearcoatNormalMapUv),T.push(L.clearcoatRoughnessMapUv),T.push(L.iridescenceMapUv),T.push(L.iridescenceThicknessMapUv),T.push(L.sheenColorMapUv),T.push(L.sheenRoughnessMapUv),T.push(L.specularMapUv),T.push(L.specularColorMapUv),T.push(L.specularIntensityMapUv),T.push(L.transmissionMapUv),T.push(L.thicknessMapUv),T.push(L.combine),T.push(L.fogExp2),T.push(L.sizeAttenuation),T.push(L.morphTargetsCount),T.push(L.morphAttributeCount),T.push(L.numSunLights),T.push(L.numDirLights),T.push(L.numPointLights),T.push(L.numSpotLights),T.push(L.numSpotLightMaps),T.push(L.numHemiLights),T.push(L.numRectAreaLights),T.push(L.numSunLightShadows),T.push(L.numDirLightShadows),T.push(L.numPointLightShadows),T.push(L.numSpotLightShadows),T.push(L.numSpotLightShadowsWithMaps),T.push(L.numLightProbes),T.push(L.shadowMapType),T.push(L.toneMapping),T.push(L.numClippingPlanes),T.push(L.numClipIntersection),T.push(L.depthPacking)}function U(T,L){h.disableAll(),L.instancing&&h.enable(0),L.instancingColor&&h.enable(1),L.instancingMorph&&h.enable(2),L.matcap&&h.enable(3),L.envMap&&h.enable(4),L.normalMapObjectSpace&&h.enable(5),L.normalMapTangentSpace&&h.enable(6),L.clearcoat&&h.enable(7),L.iridescence&&h.enable(8),L.alphaTest&&h.enable(9),L.vertexColors&&h.enable(10),L.vertexAlphas&&h.enable(11),L.vertexUv1s&&h.enable(12),L.vertexUv2s&&h.enable(13),L.vertexUv3s&&h.enable(14),L.vertexTangents&&h.enable(15),L.anisotropy&&h.enable(16),L.alphaHash&&h.enable(17),L.batching&&h.enable(18),L.dispersion&&h.enable(19),L.retroreflection&&h.enable(24),L.batchingColor&&h.enable(20),L.gradientMap&&h.enable(21),L.packedNormalMap&&h.enable(22),L.vertexNormals&&h.enable(23),T.push(h.mask),h.disableAll(),L.fog&&h.enable(0),L.useFog&&h.enable(1),L.flatShading&&h.enable(2),L.logarithmicDepthBuffer&&h.enable(3),L.reversedDepthBuffer&&h.enable(4),L.skinning&&h.enable(5),L.morphTargets&&h.enable(6),L.morphNormals&&h.enable(7),L.morphColors&&h.enable(8),L.premultipliedAlpha&&h.enable(9),L.shadowMapEnabled&&h.enable(10),L.doubleSided&&h.enable(11),L.flipSided&&h.enable(12),L.useDepthPacking&&h.enable(13),L.dithering&&h.enable(14),L.transmission&&h.enable(15),L.sheen&&h.enable(16),L.opaque&&h.enable(17),L.pointsUvs&&h.enable(18),L.decodeVideoTexture&&h.enable(19),L.decodeVideoTextureEmissive&&h.enable(20),L.alphaToCoverage&&h.enable(21),L.numLightProbeGrids>0&&h.enable(22),L.hasPositionAttribute&&h.enable(23),T.push(h.mask)}function B(T){const L=y[T.type];let I;if(L){const G=oa[L];I=db.clone(G.uniforms)}else I=T.uniforms;return I}function R(T,L){let I=x.get(L);return I!==void 0?++I.usedTimes:(I=new k3(o,L,T,l),m.push(I),x.set(L,I)),I}function N(T){if(--T.usedTimes===0){const L=m.indexOf(T);m[L]=m[m.length-1],m.pop(),x.delete(T.cacheKey),T.destroy()}}function D(T){d.remove(T)}function O(){d.dispose()}return{getParameters:w,getProgramCacheKey:M,getUniforms:B,acquireProgram:R,releaseProgram:N,releaseShaderCache:D,programs:m,dispose:O}}function Q3(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function J3(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function Nx(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Dx(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(g){let y=0;return g.isInstancedMesh&&(y+=2),g.isSkinnedMesh&&(y+=1),y}function d(g,y,b,w,M,S){let U=o[t];return U===void 0?(U={id:g.id,object:g,geometry:y,material:b,materialVariant:h(g),groupOrder:w,renderOrder:g.renderOrder,z:M,group:S},o[t]=U):(U.id=g.id,U.object=g,U.geometry=y,U.material=b,U.materialVariant=h(g),U.groupOrder=w,U.renderOrder=g.renderOrder,U.z=M,U.group=S),t++,U}function p(g,y,b,w,M,S,U){U.reversedDepth===!0&&(M=-M);const B=d(g,y,b,w,M,S);b.transmission>0?s.push(B):b.transparent===!0?l.push(B):i.push(B)}function m(g,y,b,w,M,S){const U=d(g,y,b,w,M,S);b.transmission>0?s.unshift(U):b.transparent===!0?l.unshift(U):i.unshift(U)}function x(g,y){i.length>1&&i.sort(g||J3),s.length>1&&s.sort(y||Nx),l.length>1&&l.sort(y||Nx)}function v(){for(let g=t,y=o.length;g<y;g++){const b=o[g];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:p,unshift:m,finish:v,sort:x}}function j3(){let o=new WeakMap;function t(s,l){const c=o.get(s);let h;return c===void 0?(h=new Dx,o.set(s,[h])):l>=c.length?(h=new Dx,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function $3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new q,color:new Ee};break;case"SpotLight":i={position:new q,direction:new q,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new q,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":i={direction:new q,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":i={color:new Ee,position:new q,halfWidth:new q,halfHeight:new q};break}return o[t.id]=i,i}}}function tC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let eC=0;function nC(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function iC(o){const t=new $3,i=tC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new q);const l=new q,c=new an,h=new an;function d(m){let x=0,v=0,g=0;for(let W=0;W<9;W++)s.probe[W].set(0,0,0);let y=0,b=0,w=0,M=0,S=0,U=0,B=0,R=0,N=0,D=0,O=0,T=0,L=0,I=0;m.sort(nC);for(let W=0,nt=m.length;W<nt;W++){const Z=m[W],tt=Z.color,Y=Z.intensity,Q=Z.distance;let ft=null;if(Z.shadow&&Z.shadow.map&&(Z.shadow.map.texture.format===tr?ft=Z.shadow.map.texture:ft=Z.shadow.map.depthTexture||Z.shadow.map.texture),Z.isAmbientLight)x+=tt.r*Y,v+=tt.g*Y,g+=tt.b*Y;else if(Z.isLightProbe){for(let lt=0;lt<9;lt++)s.probe[lt].addScaledVector(Z.sh.coefficients[lt],Y);I++}else if(Z.isSunLight){const lt=t.get(Z);if(lt.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){const dt=Z.shadow,Et=i.get(Z);Et.shadowIntensity=dt.intensity,Et.shadowBias=dt.bias,Et.shadowNormalBias=dt.normalBias,Et.shadowRadius=dt.radius,Et.shadowMapSize.copy(dt.mapSize).multiply(dt.getFrameExtents()),s.sunShadow[b]=Et,s.sunShadowMap[b]=ft;const Jt=dt.getViewportCount();for(let Zt=0;Zt<Jt;Zt++)s.sunShadowMatrix[w+Zt]=dt.getMatrix(Zt),s.sunShadowCascade[w+Zt]=dt._cascadeData[Zt];w+=Jt,b++}s.sun[y]=lt,y++}else if(Z.isDirectionalLight){const lt=t.get(Z);if(lt.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){const dt=Z.shadow,Et=i.get(Z);Et.shadowIntensity=dt.intensity,Et.shadowBias=dt.bias,Et.shadowNormalBias=dt.normalBias,Et.shadowRadius=dt.radius,Et.shadowMapSize=dt.mapSize,s.directionalShadow[M]=Et,s.directionalShadowMap[M]=ft,s.directionalShadowMatrix[M]=Z.shadow.matrix,N++}s.directional[M]=lt,M++}else if(Z.isSpotLight){const lt=t.get(Z);lt.position.setFromMatrixPosition(Z.matrixWorld),lt.color.copy(tt).multiplyScalar(Y),lt.distance=Q,lt.coneCos=Math.cos(Z.angle),lt.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),lt.decay=Z.decay,s.spot[U]=lt;const dt=Z.shadow;if(Z.map&&(s.spotLightMap[T]=Z.map,T++,dt.updateMatrices(Z),Z.castShadow&&L++),s.spotLightMatrix[U]=dt.matrix,Z.castShadow){const Et=i.get(Z);Et.shadowIntensity=dt.intensity,Et.shadowBias=dt.bias,Et.shadowNormalBias=dt.normalBias,Et.shadowRadius=dt.radius,Et.shadowMapSize=dt.mapSize,s.spotShadow[U]=Et,s.spotShadowMap[U]=ft,O++}U++}else if(Z.isRectAreaLight){const lt=t.get(Z);lt.color.copy(tt).multiplyScalar(Y),lt.halfWidth.set(Z.width*.5,0,0),lt.halfHeight.set(0,Z.height*.5,0),s.rectArea[B]=lt,B++}else if(Z.isPointLight){const lt=t.get(Z);if(lt.color.copy(Z.color).multiplyScalar(Z.intensity),lt.distance=Z.distance,lt.decay=Z.decay,Z.castShadow){const dt=Z.shadow,Et=i.get(Z);Et.shadowIntensity=dt.intensity,Et.shadowBias=dt.bias,Et.shadowNormalBias=dt.normalBias,Et.shadowRadius=dt.radius,Et.shadowMapSize=dt.mapSize,Et.shadowCameraNear=dt.camera.near,Et.shadowCameraFar=dt.camera.far,s.pointShadow[S]=Et,s.pointShadowMap[S]=ft,s.pointShadowMatrix[S]=Z.shadow.matrix,D++}s.point[S]=lt,S++}else if(Z.isHemisphereLight){const lt=t.get(Z);lt.skyColor.copy(Z.color).multiplyScalar(Y),lt.groundColor.copy(Z.groundColor).multiplyScalar(Y),s.hemi[R]=lt,R++}}B>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=v,s.ambient[2]=g;const G=s.hash;(G.sunLength!==y||G.directionalLength!==M||G.pointLength!==S||G.spotLength!==U||G.rectAreaLength!==B||G.hemiLength!==R||G.numSunShadows!==b||G.numDirectionalShadows!==N||G.numPointShadows!==D||G.numSpotShadows!==O||G.numSpotMaps!==T||G.numLightProbes!==I)&&(s.sun.length=y,s.directional.length=M,s.spot.length=U,s.rectArea.length=B,s.point.length=S,s.hemi.length=R,s.sunShadow.length=b,s.sunShadowMap.length=b,s.sunShadowMatrix.length=w,s.sunShadowCascade.length=w,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.directionalShadowMatrix.length=N,s.pointShadow.length=D,s.pointShadowMap.length=D,s.pointShadowMatrix.length=D,s.spotShadow.length=O,s.spotShadowMap.length=O,s.spotLightMatrix.length=O+T-L,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=I,G.sunLength=y,G.directionalLength=M,G.pointLength=S,G.spotLength=U,G.rectAreaLength=B,G.hemiLength=R,G.numSunShadows=b,G.numDirectionalShadows=N,G.numPointShadows=D,G.numSpotShadows=O,G.numSpotMaps=T,G.numLightProbes=I,s.version=eC++)}function p(m,x){let v=0,g=0,y=0,b=0,w=0,M=0;const S=x.matrixWorldInverse;for(let U=0,B=m.length;U<B;U++){const R=m[U];if(R.isSunLight){const N=s.sun[v];N.direction.setFromMatrixPosition(R.matrixWorld),N.direction.transformDirection(S),v++}else if(R.isDirectionalLight){const N=s.directional[g];N.direction.setFromMatrixPosition(R.matrixWorld),l.setFromMatrixPosition(R.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),g++}else if(R.isSpotLight){const N=s.spot[b];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(S),N.direction.setFromMatrixPosition(R.matrixWorld),l.setFromMatrixPosition(R.target.matrixWorld),N.direction.sub(l),N.direction.transformDirection(S),b++}else if(R.isRectAreaLight){const N=s.rectArea[w];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(S),h.identity(),c.copy(R.matrixWorld),c.premultiply(S),h.extractRotation(c),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),N.halfWidth.applyMatrix4(h),N.halfHeight.applyMatrix4(h),w++}else if(R.isPointLight){const N=s.point[y];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(S),y++}else if(R.isHemisphereLight){const N=s.hemi[M];N.direction.setFromMatrixPosition(R.matrixWorld),N.direction.transformDirection(S),M++}}}return{setup:d,setupView:p,state:s}}function Ux(o){const t=new iC(o),i=[],s=[],l=[];function c(g){v.camera=g,i.length=0,s.length=0,l.length=0}function h(g){i.push(g)}function d(g){s.push(g)}function p(g){l.push(g)}function m(){t.setup(i)}function x(g){t.setupView(i,g)}const v={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:v,setupLights:m,setupLightsView:x,pushLight:h,pushShadow:d,pushLightProbeGrid:p}}function aC(o){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new Ux(o),t.set(l,[d])):c>=h.length?(d=new Ux(o),h.push(d)):d=h[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const sC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,oC=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],lC=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Lx=new an,gl=new q,$d=new q;function uC(o,t,i){let s=new lm;const l=new ee,c=new ee,h=new on,d=new gS,p=new _b,m={},x=i.maxTextureSize,v={[js]:ni,[ni]:js,[Hi]:Hi},g=new da({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:sC,fragmentShader:rC}),y=g.clone();y.defines.HORIZONTAL_PASS=1;const b=new gi;b.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Vn(b,g),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let S=this.type;this.render=function(D,O,T){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||D.length===0)return;this.type===AE&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sl);const L=o.getRenderTarget(),I=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),W=o.state;W.setBlending(Ia),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const nt=S!==this.type;nt&&O.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(tt=>tt.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,tt=D.length;Z<tt;Z++){const Y=D[Z],Q=Y.shadow;if(Q===void 0){le("WebGLShadowMap:",Y,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const ft=Q.getFrameExtents();l.multiply(ft),c.copy(Q.mapSize),(l.x>x||l.y>x)&&(l.x>x&&(c.x=Math.floor(x/ft.x),l.x=c.x*ft.x,Q.mapSize.x=c.x),l.y>x&&(c.y=Math.floor(x/ft.y),l.y=c.y*ft.y,Q.mapSize.y=c.y));const lt=o.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=lt,Q.map===null||nt===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===vl){if(Y.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Xi(l.x,l.y,{format:tr,type:ha,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),Q.map.texture.name=Y.name+".shadowMap",Q.map.depthTexture=new Dl(l.x,l.y,la),Q.map.depthTexture.name=Y.name+".shadowMapDepth",Q.map.depthTexture.format=Ba,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Pn,Q.map.depthTexture.magFilter=Pn}else Y.isPointLight?(Q.map=new yS(l.x),Q.map.depthTexture=new QT(l.x,fa)):(Q.map=new Xi(l.x,l.y),Q.map.depthTexture=new Dl(l.x,l.y,fa)),Q.map.depthTexture.name=Y.name+".shadowMap",Q.map.depthTexture.format=Ba,this.type===Sl?(Q.map.depthTexture.compareFunction=lt?im:nm,Q.map.depthTexture.minFilter=Gn,Q.map.depthTexture.magFilter=Gn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Pn,Q.map.depthTexture.magFilter=Pn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==l.x||Q.map.height!==l.y)&&Q.map.setSize(l.x,l.y);const dt=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();Y.isPointLight!==!0&&Q.updateMatrices(Y,T);for(let Et=0;Et<dt;Et++){const Jt=Q.getCamera(Et);if(Y.isPointLight){const Zt=Q.camera,F=Q.matrix,mt=Y.distance||Zt.far;mt!==Zt.far&&(Zt.far=mt,Zt.updateProjectionMatrix()),gl.setFromMatrixPosition(Y.matrixWorld),Zt.position.copy(gl),$d.copy(Zt.position),$d.add(oC[Et]),Zt.up.copy(lC[Et]),Zt.lookAt($d),Zt.updateMatrixWorld(),F.makeTranslation(-gl.x,-gl.y,-gl.z),Lx.multiplyMatrices(Zt.projectionMatrix,Zt.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Lx,Zt.coordinateSystem,Zt.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)o.setRenderTarget(Q.map,Et),o.clear();else{Et===0&&(o.setRenderTarget(Q.map),o.clear());const Zt=Q.getViewport(Et);h.set(c.x*Zt.x,c.y*Zt.y,c.x*Zt.z,c.y*Zt.w),W.viewport(h)}s=Q.getFrustum(Et),R(O,T,Jt,Y,this.type)}Q.isPointLightShadow!==!0&&this.type===vl&&U(Q,T),Q.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(L,I,G)};function U(D,O){const T=t.update(w);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,y.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),D.mapPass===null?D.mapPass=new Xi(l.x,l.y,{format:tr,type:ha}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,o.setRenderTarget(D.mapPass),o.clear(),o.renderBufferDirect(O,null,T,g,w,null),y.uniforms.shadow_pass.value=D.mapPass.texture,y.uniforms.resolution.value.set(D.map.width,D.map.height),y.uniforms.radius.value=D.radius,o.setRenderTarget(D.map),o.clear(),o.renderBufferDirect(O,null,T,y,w,null)}function B(D,O,T,L){let I=null;const G=T.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(G!==void 0)I=G;else if(I=T.isPointLight===!0?p:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const W=I.uuid,nt=O.uuid;let Z=m[W];Z===void 0&&(Z={},m[W]=Z);let tt=Z[nt];tt===void 0&&(tt=I.clone(),Z[nt]=tt,O.addEventListener("dispose",N)),I=tt}if(I.visible=O.visible,I.wireframe=O.wireframe,L===vl?I.side=O.shadowSide!==null?O.shadowSide:O.side:I.side=O.shadowSide!==null?O.shadowSide:v[O.side],I.alphaMap=O.alphaMap,I.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,I.map=O.map,I.clipShadows=O.clipShadows,I.clippingPlanes=O.clippingPlanes,I.clipIntersection=O.clipIntersection,I.displacementMap=O.displacementMap,I.displacementScale=O.displacementScale,I.displacementBias=O.displacementBias,I.wireframeLinewidth=O.wireframeLinewidth,I.linewidth=O.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const W=o.properties.get(I);W.light=T}return I}function R(D,O,T,L,I){if(D.visible===!1)return;if(D.layers.test(O.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&I===vl)&&(!D.frustumCulled||D.intersectsFrustum(s))){D.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,D.matrixWorld);const nt=t.update(D),Z=D.material;if(Array.isArray(Z)){const tt=nt.groups;for(let Y=0,Q=tt.length;Y<Q;Y++){const ft=tt[Y],lt=Z[ft.materialIndex];if(lt&&lt.visible){const dt=B(D,lt,L,I);D.onBeforeShadow(o,D,O,T,nt,dt,ft),o.renderBufferDirect(T,null,nt,dt,D,ft),D.onAfterShadow(o,D,O,T,nt,dt,ft)}}}else if(Z.visible){const tt=B(D,Z,L,I);D.onBeforeShadow(o,D,O,T,nt,tt,null),o.renderBufferDirect(T,null,nt,tt,D,null),D.onAfterShadow(o,D,O,T,nt,tt,null)}}const W=D.children;for(let nt=0,Z=W.length;nt<Z;nt++)R(W[nt],O,T,L,I)}function N(D){D.target.removeEventListener("dispose",N);for(const T in m){const L=m[T],I=D.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function cC(o,t){function i(){let X=!1;const wt=new on;let yt=null;const Ut=new on(0,0,0,0);return{setMask:function(Vt){yt!==Vt&&!X&&(o.colorMask(Vt,Vt,Vt,Vt),yt=Vt)},setLocked:function(Vt){X=Vt},setClear:function(Vt,Tt,jt,Gt,De){De===!0&&(Vt*=Gt,Tt*=Gt,jt*=Gt),wt.set(Vt,Tt,jt,Gt),Ut.equals(wt)===!1&&(o.clearColor(Vt,Tt,jt,Gt),Ut.copy(wt))},reset:function(){X=!1,yt=null,Ut.set(-1,0,0,0)}}}function s(){let X=!1,wt=!1,yt=null,Ut=null,Vt=null;return{setReversed:function(Tt){if(wt!==Tt){const jt=t.get("EXT_clip_control");Tt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),wt=Tt;const Gt=Vt;Vt=null,this.setClear(Gt)}},getReversed:function(){return wt},setTest:function(Tt){Tt?ht(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(Tt){yt!==Tt&&!X&&(o.depthMask(Tt),yt=Tt)},setFunc:function(Tt){if(wt&&(Tt=uT[Tt]),Ut!==Tt){switch(Tt){case np:o.depthFunc(o.NEVER);break;case ip:o.depthFunc(o.ALWAYS);break;case ap:o.depthFunc(o.LESS);break;case Al:o.depthFunc(o.LEQUAL);break;case sp:o.depthFunc(o.EQUAL);break;case rp:o.depthFunc(o.GEQUAL);break;case op:o.depthFunc(o.GREATER);break;case lp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ut=Tt}},setLocked:function(Tt){X=Tt},setClear:function(Tt){Vt!==Tt&&(Vt=Tt,wt&&(Tt=1-Tt),o.clearDepth(Tt))},reset:function(){X=!1,yt=null,Ut=null,Vt=null,wt=!1}}}function l(){let X=!1,wt=null,yt=null,Ut=null,Vt=null,Tt=null,jt=null,Gt=null,De=null;return{setTest:function(fe){X||(fe?ht(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(fe){wt!==fe&&!X&&(o.stencilMask(fe),wt=fe)},setFunc:function(fe,ii,vi){(yt!==fe||Ut!==ii||Vt!==vi)&&(o.stencilFunc(fe,ii,vi),yt=fe,Ut=ii,Vt=vi)},setOp:function(fe,ii,vi){(Tt!==fe||jt!==ii||Gt!==vi)&&(o.stencilOp(fe,ii,vi),Tt=fe,jt=ii,Gt=vi)},setLocked:function(fe){X=fe},setClear:function(fe){De!==fe&&(o.clearStencil(fe),De=fe)},reset:function(){X=!1,wt=null,yt=null,Ut=null,Vt=null,Tt=null,jt=null,Gt=null,De=null}}}const c=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let x={},v={},g={},y=new WeakMap,b=[],w=null,M=!1,S=null,U=null,B=null,R=null,N=null,D=null,O=null,T=new Ee(0,0,0),L=0,I=!1,G=null,W=null,nt=null,Z=null,tt=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,ft=0;const lt=o.getParameter(o.VERSION);lt.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(lt)[1]),Q=ft>=1):lt.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),Q=ft>=2);let dt=null,Et={};const Jt=o.getParameter(o.SCISSOR_BOX),Zt=o.getParameter(o.VIEWPORT),F=new on().fromArray(Jt),mt=new on().fromArray(Zt);function Rt(X,wt,yt,Ut){const Vt=new Uint8Array(4),Tt=o.createTexture();o.bindTexture(X,Tt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<yt;jt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,Ut,0,o.RGBA,o.UNSIGNED_BYTE,Vt):o.texImage2D(wt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Vt);return Tt}const J={};J[o.TEXTURE_2D]=Rt(o.TEXTURE_2D,o.TEXTURE_2D,1),J[o.TEXTURE_CUBE_MAP]=Rt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[o.TEXTURE_2D_ARRAY]=Rt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),J[o.TEXTURE_3D]=Rt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ht(o.DEPTH_TEST),h.setFunc(Al),ne(!1),ae(D_),ht(o.CULL_FACE),_e(Ia);function ht(X){x[X]!==!0&&(o.enable(X),x[X]=!0)}function bt(X){x[X]!==!1&&(o.disable(X),x[X]=!1)}function zt(X,wt){return g[X]!==wt?(o.bindFramebuffer(X,wt),g[X]=wt,X===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=wt),X===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function vt(X,wt){let yt=b,Ut=!1;if(X){yt=y.get(wt),yt===void 0&&(yt=[],y.set(wt,yt));const Vt=X.textures;if(yt.length!==Vt.length||yt[0]!==o.COLOR_ATTACHMENT0){for(let Tt=0,jt=Vt.length;Tt<jt;Tt++)yt[Tt]=o.COLOR_ATTACHMENT0+Tt;yt.length=Vt.length,Ut=!0}}else yt[0]!==o.BACK&&(yt[0]=o.BACK,Ut=!0);Ut&&o.drawBuffers(yt)}function Ct(X){return w!==X?(o.useProgram(X),w=X,!0):!1}const Xe={[io]:o.FUNC_ADD,[CE]:o.FUNC_SUBTRACT,[wE]:o.FUNC_REVERSE_SUBTRACT};Xe[NE]=o.MIN,Xe[DE]=o.MAX;const ge={[UE]:o.ZERO,[LE]:o.ONE,[OE]:o.SRC_COLOR,[Hx]:o.SRC_ALPHA,[HE]:o.SRC_ALPHA_SATURATE,[BE]:o.DST_COLOR,[IE]:o.DST_ALPHA,[PE]:o.ONE_MINUS_SRC_COLOR,[Gx]:o.ONE_MINUS_SRC_ALPHA,[FE]:o.ONE_MINUS_DST_COLOR,[zE]:o.ONE_MINUS_DST_ALPHA,[GE]:o.CONSTANT_COLOR,[VE]:o.ONE_MINUS_CONSTANT_COLOR,[XE]:o.CONSTANT_ALPHA,[kE]:o.ONE_MINUS_CONSTANT_ALPHA};function _e(X,wt,yt,Ut,Vt,Tt,jt,Gt,De,fe){if(X===Ia){M===!0&&(bt(o.BLEND),M=!1);return}if(M===!1&&(ht(o.BLEND),M=!0),X!==RE){if(X!==S||fe!==I){if((U!==io||N!==io)&&(o.blendEquation(o.FUNC_ADD),U=io,N=io),fe)switch(X){case yl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case U_:o.blendFunc(o.ONE,o.ONE);break;case L_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case O_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:ze("WebGLState: Invalid blending: ",X);break}else switch(X){case yl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case U_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case L_:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case O_:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",X);break}B=null,R=null,D=null,O=null,T.set(0,0,0),L=0,S=X,I=fe}return}Vt=Vt||wt,Tt=Tt||yt,jt=jt||Ut,(wt!==U||Vt!==N)&&(o.blendEquationSeparate(Xe[wt],Xe[Vt]),U=wt,N=Vt),(yt!==B||Ut!==R||Tt!==D||jt!==O)&&(o.blendFuncSeparate(ge[yt],ge[Ut],ge[Tt],ge[jt]),B=yt,R=Ut,D=Tt,O=jt),(Gt.equals(T)===!1||De!==L)&&(o.blendColor(Gt.r,Gt.g,Gt.b,De),T.copy(Gt),L=De),S=X,I=!1}function Te(X,wt){X.side===Hi?bt(o.CULL_FACE):ht(o.CULL_FACE);let yt=X.side===ni;wt&&(yt=!yt),ne(yt),X.blending===yl&&X.transparent===!1?_e(Ia):_e(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),c.setMask(X.colorWrite);const Ut=X.stencilWrite;d.setTest(Ut),Ut&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),dn(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ne(X){G!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),G=X)}function ae(X){X!==TE?(ht(o.CULL_FACE),X!==W&&(X===D_?o.cullFace(o.BACK):X===bE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),W=X}function ke(X){X!==nt&&(Q&&o.lineWidth(X),nt=X)}function dn(X,wt,yt){X?(ht(o.POLYGON_OFFSET_FILL),(Z!==wt||tt!==yt)&&(Z=wt,tt=yt,h.getReversed()&&(wt=-wt),o.polygonOffset(wt,yt))):bt(o.POLYGON_OFFSET_FILL)}function Be(X){X?ht(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function en(X){X===void 0&&(X=o.TEXTURE0+Y-1),dt!==X&&(o.activeTexture(X),dt=X)}function k(X,wt,yt){yt===void 0&&(dt===null?yt=o.TEXTURE0+Y-1:yt=dt);let Ut=Et[yt];Ut===void 0&&(Ut={type:void 0,texture:void 0},Et[yt]=Ut),(Ut.type!==X||Ut.texture!==wt)&&(dt!==yt&&(o.activeTexture(yt),dt=yt),o.bindTexture(X,wt||J[X]),Ut.type=X,Ut.texture=wt)}function sn(){const X=Et[dt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Ie(){try{o.compressedTexImage2D(...arguments)}catch(X){ze("WebGLState:",X)}}function P(){try{o.compressedTexImage3D(...arguments)}catch(X){ze("WebGLState:",X)}}function E(){try{o.texSubImage2D(...arguments)}catch(X){ze("WebGLState:",X)}}function et(){try{o.texSubImage3D(...arguments)}catch(X){ze("WebGLState:",X)}}function ot(){try{o.compressedTexSubImage2D(...arguments)}catch(X){ze("WebGLState:",X)}}function pt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){ze("WebGLState:",X)}}function At(){try{o.texStorage2D(...arguments)}catch(X){ze("WebGLState:",X)}}function Dt(){try{o.texStorage3D(...arguments)}catch(X){ze("WebGLState:",X)}}function gt(){try{o.texImage2D(...arguments)}catch(X){ze("WebGLState:",X)}}function Mt(){try{o.texImage3D(...arguments)}catch(X){ze("WebGLState:",X)}}function Nt(X){return v[X]!==void 0?v[X]:o.getParameter(X)}function $t(X,wt){v[X]!==wt&&(o.pixelStorei(X,wt),v[X]=wt)}function It(X){F.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),F.copy(X))}function Pt(X){mt.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),mt.copy(X))}function Xt(X,wt){let yt=m.get(wt);yt===void 0&&(yt=new WeakMap,m.set(wt,yt));let Ut=yt.get(X);Ut===void 0&&(Ut=o.getUniformBlockIndex(wt,X.name),yt.set(X,Ut))}function ie(X,wt){const Ut=m.get(wt).get(X);p.get(wt)!==Ut&&(o.uniformBlockBinding(wt,Ut,X.__bindingPointIndex),p.set(wt,Ut))}function ce(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),x={},v={},dt=null,Et={},g={},y=new WeakMap,b=[],w=null,M=!1,S=null,U=null,B=null,R=null,N=null,D=null,O=null,T=new Ee(0,0,0),L=0,I=!1,G=null,W=null,nt=null,Z=null,tt=null,F.set(0,0,o.canvas.width,o.canvas.height),mt.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:ht,disable:bt,bindFramebuffer:zt,drawBuffers:vt,useProgram:Ct,setBlending:_e,setMaterial:Te,setFlipSided:ne,setCullFace:ae,setLineWidth:ke,setPolygonOffset:dn,setScissorTest:Be,activeTexture:en,bindTexture:k,unbindTexture:sn,compressedTexImage2D:Ie,compressedTexImage3D:P,texImage2D:gt,texImage3D:Mt,pixelStorei:$t,getParameter:Nt,updateUBOMapping:Xt,uniformBlockBinding:ie,texStorage2D:At,texStorage3D:Dt,texSubImage2D:E,texSubImage3D:et,compressedTexSubImage2D:ot,compressedTexSubImage3D:pt,scissor:It,viewport:Pt,reset:ce}}function fC(o,t,i,s,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ee,x=new WeakMap,v=new Set;let g;const y=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(P,E){return b?new OffscreenCanvas(P,E):Oc("canvas")}function M(P,E,et){let ot=1;const pt=Ie(P);if((pt.width>et||pt.height>et)&&(ot=et/Math.max(pt.width,pt.height)),ot<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const At=Math.floor(ot*pt.width),Dt=Math.floor(ot*pt.height);g===void 0&&(g=w(At,Dt));const gt=E?w(At,Dt):g;return gt.width=At,gt.height=Dt,gt.getContext("2d").drawImage(P,0,0,At,Dt),le("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+At+"x"+Dt+")."),gt}else return"data"in P&&le("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),P;return P}function S(P){return P.generateMipmaps}function U(P){o.generateMipmap(P)}function B(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function R(P,E,et,ot,pt,At=!1){if(P!==null){if(o[P]!==void 0)return o[P];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Dt;ot&&(Dt=t.get("EXT_texture_norm16"),Dt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=E;if(E===o.RED&&(et===o.FLOAT&&(gt=o.R32F),et===o.HALF_FLOAT&&(gt=o.R16F),et===o.UNSIGNED_BYTE&&(gt=o.R8),et===o.UNSIGNED_SHORT&&Dt&&(gt=Dt.R16_EXT),et===o.SHORT&&Dt&&(gt=Dt.R16_SNORM_EXT)),E===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.R8UI),et===o.UNSIGNED_SHORT&&(gt=o.R16UI),et===o.UNSIGNED_INT&&(gt=o.R32UI),et===o.BYTE&&(gt=o.R8I),et===o.SHORT&&(gt=o.R16I),et===o.INT&&(gt=o.R32I)),E===o.RG&&(et===o.FLOAT&&(gt=o.RG32F),et===o.HALF_FLOAT&&(gt=o.RG16F),et===o.UNSIGNED_BYTE&&(gt=o.RG8),et===o.UNSIGNED_SHORT&&Dt&&(gt=Dt.RG16_EXT),et===o.SHORT&&Dt&&(gt=Dt.RG16_SNORM_EXT)),E===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.RG8UI),et===o.UNSIGNED_SHORT&&(gt=o.RG16UI),et===o.UNSIGNED_INT&&(gt=o.RG32UI),et===o.BYTE&&(gt=o.RG8I),et===o.SHORT&&(gt=o.RG16I),et===o.INT&&(gt=o.RG32I)),E===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),et===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),et===o.UNSIGNED_INT&&(gt=o.RGB32UI),et===o.BYTE&&(gt=o.RGB8I),et===o.SHORT&&(gt=o.RGB16I),et===o.INT&&(gt=o.RGB32I)),E===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),et===o.UNSIGNED_INT&&(gt=o.RGBA32UI),et===o.BYTE&&(gt=o.RGBA8I),et===o.SHORT&&(gt=o.RGBA16I),et===o.INT&&(gt=o.RGBA32I)),E===o.RGB&&(et===o.UNSIGNED_SHORT&&Dt&&(gt=Dt.RGB16_EXT),et===o.SHORT&&Dt&&(gt=Dt.RGB16_SNORM_EXT),et===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(gt=o.R11F_G11F_B10F)),E===o.RGBA){const Mt=At?Lc:Le.getTransfer(pt);et===o.FLOAT&&(gt=o.RGBA32F),et===o.HALF_FLOAT&&(gt=o.RGBA16F),et===o.UNSIGNED_BYTE&&(gt=Mt===Ze?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT&&Dt&&(gt=Dt.RGBA16_EXT),et===o.SHORT&&Dt&&(gt=Dt.RGBA16_SNORM_EXT),et===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function N(P,E){let et;return P?E===null||E===fa||E===Cl?et=o.DEPTH24_STENCIL8:E===la?et=o.DEPTH32F_STENCIL8:E===Rl&&(et=o.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===fa||E===Cl?et=o.DEPTH_COMPONENT24:E===la?et=o.DEPTH_COMPONENT32F:E===Rl&&(et=o.DEPTH_COMPONENT16),et}function D(P,E){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pn&&P.minFilter!==Gn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function O(P){const E=P.target;E.removeEventListener("dispose",O),L(E),E.isVideoTexture&&x.delete(E),E.isHTMLTexture&&v.delete(E)}function T(P){const E=P.target;E.removeEventListener("dispose",T),G(E)}function L(P){const E=s.get(P);if(E.__webglInit===void 0)return;const et=P.source,ot=y.get(et);if(ot){const pt=ot[E.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&I(P),Object.keys(ot).length===0&&y.delete(et)}s.remove(P)}function I(P){const E=s.get(P);o.deleteTexture(E.__webglTexture);const et=P.source,ot=y.get(et);delete ot[E.__cacheKey],h.memory.textures--}function G(P){const E=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(E.__webglFramebuffer[ot]))for(let pt=0;pt<E.__webglFramebuffer[ot].length;pt++)o.deleteFramebuffer(E.__webglFramebuffer[ot][pt]);else o.deleteFramebuffer(E.__webglFramebuffer[ot]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[ot])}else{if(Array.isArray(E.__webglFramebuffer))for(let ot=0;ot<E.__webglFramebuffer.length;ot++)o.deleteFramebuffer(E.__webglFramebuffer[ot]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ot=0;ot<E.__webglColorRenderbuffer.length;ot++)E.__webglColorRenderbuffer[ot]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[ot]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const et=P.textures;for(let ot=0,pt=et.length;ot<pt;ot++){const At=s.get(et[ot]);At.__webglTexture&&(o.deleteTexture(At.__webglTexture),h.memory.textures--),s.remove(et[ot])}s.remove(P)}let W=0;function nt(){W=0}function Z(){return W}function tt(P){W=P}function Y(){const P=W;return P>=l.maxTextures&&le("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+l.maxTextures),W+=1,P}function Q(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function ft(P,E){const et=s.get(P);if(P.isVideoTexture&&k(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&et.__version!==P.version){const ot=P.image;if(ot===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(et,P,E);return}}else P.isExternalTexture&&(et.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+E)}function lt(P,E){const et=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&et.__version!==P.version){bt(et,P,E);return}else P.isExternalTexture&&(et.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+E)}function dt(P,E){const et=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&et.__version!==P.version){bt(et,P,E);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+E)}function Et(P,E){const et=s.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&et.__version!==P.version){zt(et,P,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+E)}const Jt={[up]:o.REPEAT,[Pa]:o.CLAMP_TO_EDGE,[cp]:o.MIRRORED_REPEAT},Zt={[Pn]:o.NEAREST,[qE]:o.NEAREST_MIPMAP_NEAREST,[ic]:o.NEAREST_MIPMAP_LINEAR,[Gn]:o.LINEAR,[yd]:o.LINEAR_MIPMAP_NEAREST,[Qs]:o.LINEAR_MIPMAP_LINEAR},F={[jE]:o.NEVER,[iT]:o.ALWAYS,[$E]:o.LESS,[nm]:o.LEQUAL,[tT]:o.EQUAL,[im]:o.GEQUAL,[eT]:o.GREATER,[nT]:o.NOTEQUAL};function mt(P,E){if(E.type===la&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Gn||E.magFilter===yd||E.magFilter===ic||E.magFilter===Qs||E.minFilter===Gn||E.minFilter===yd||E.minFilter===ic||E.minFilter===Qs)&&le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,Jt[E.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,Jt[E.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,Jt[E.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,Zt[E.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,Zt[E.minFilter]),E.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,F[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pn||E.minFilter!==ic&&E.minFilter!==Qs||E.type===la&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const et=t.get("EXT_texture_filter_anisotropic");o.texParameterf(P,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function Rt(P,E){let et=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",O));const ot=E.source;let pt=y.get(ot);pt===void 0&&(pt={},y.set(ot,pt));const At=Q(E);if(At!==P.__cacheKey){pt[At]===void 0&&(pt[At]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),pt[At].usedTimes++;const Dt=pt[P.__cacheKey];Dt!==void 0&&(pt[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&I(E)),P.__cacheKey=At,P.__webglTexture=pt[At].texture}return et}function J(P,E,et){return Math.floor(Math.floor(P/et)/E)}function ht(P,E,et,ot){const At=P.updateRanges;if(At.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,et,ot,E.data);else{At.sort(($t,It)=>$t.start-It.start);let Dt=0;for(let $t=1;$t<At.length;$t++){const It=At[Dt],Pt=At[$t],Xt=It.start+It.count,ie=J(Pt.start,E.width,4),ce=J(It.start,E.width,4);Pt.start<=Xt+1&&ie===ce&&J(Pt.start+Pt.count-1,E.width,4)===ie?It.count=Math.max(It.count,Pt.start+Pt.count-It.start):(++Dt,At[Dt]=Pt)}At.length=Dt+1;const gt=i.getParameter(o.UNPACK_ROW_LENGTH),Mt=i.getParameter(o.UNPACK_SKIP_PIXELS),Nt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let $t=0,It=At.length;$t<It;$t++){const Pt=At[$t],Xt=Math.floor(Pt.start/4),ie=Math.ceil(Pt.count/4),ce=Xt%E.width,X=Math.floor(Xt/E.width),wt=ie,yt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,ce),i.pixelStorei(o.UNPACK_SKIP_ROWS,X),i.texSubImage2D(o.TEXTURE_2D,0,ce,X,wt,yt,et,ot,E.data)}P.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,gt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Nt)}}function bt(P,E,et){let ot=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=o.TEXTURE_3D);const pt=Rt(P,E),At=E.source;i.bindTexture(ot,P.__webglTexture,o.TEXTURE0+et);const Dt=s.get(At);if(At.version!==Dt.__version||pt===!0){if(i.activeTexture(o.TEXTURE0+et),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const yt=Le.getPrimaries(Le.workingColorSpace),Ut=E.colorSpace===xs?null:Le.getPrimaries(E.colorSpace),Vt=E.colorSpace===xs||yt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}i.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment);let Mt=M(E.image,!1,l.maxTextureSize);Mt=sn(E,Mt);const Nt=c.convert(E.format,E.colorSpace),$t=c.convert(E.type);let It=R(E.internalFormat,Nt,$t,E.normalized,E.colorSpace,E.isVideoTexture);mt(ot,E);let Pt;const Xt=E.mipmaps,ie=E.isVideoTexture!==!0,ce=Dt.__version===void 0||pt===!0,X=At.dataReady,wt=D(E,Mt);if(E.isDepthTexture)It=N(E.format===Js,E.type),ce&&(ie?i.texStorage2D(o.TEXTURE_2D,1,It,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,It,Mt.width,Mt.height,0,Nt,$t,null));else if(E.isDataTexture)if(Xt.length>0){ie&&ce&&i.texStorage2D(o.TEXTURE_2D,wt,It,Xt[0].width,Xt[0].height);for(let yt=0,Ut=Xt.length;yt<Ut;yt++)Pt=Xt[yt],ie?X&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Nt,$t,Pt.data):i.texImage2D(o.TEXTURE_2D,yt,It,Pt.width,Pt.height,0,Nt,$t,Pt.data);E.generateMipmaps=!1}else ie?(ce&&i.texStorage2D(o.TEXTURE_2D,wt,It,Mt.width,Mt.height),X&&ht(E,Mt,Nt,$t)):i.texImage2D(o.TEXTURE_2D,0,It,Mt.width,Mt.height,0,Nt,$t,Mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ie&&ce&&i.texStorage3D(o.TEXTURE_2D_ARRAY,wt,It,Xt[0].width,Xt[0].height,Mt.depth);for(let yt=0,Ut=Xt.length;yt<Ut;yt++)if(Pt=Xt[yt],E.format!==Vi)if(Nt!==null)if(ie){if(X)if(E.layerUpdates.size>0){const Vt=fx(Pt.width,Pt.height,E.format,E.type);for(const Tt of E.layerUpdates){const jt=Pt.data.subarray(Tt*Vt/Pt.data.BYTES_PER_ELEMENT,(Tt+1)*Vt/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,Tt,Pt.width,Pt.height,1,Nt,jt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,Pt.width,Pt.height,Mt.depth,Nt,Pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,yt,It,Pt.width,Pt.height,Mt.depth,0,Pt.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?X&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,Pt.width,Pt.height,Mt.depth,Nt,$t,Pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,yt,It,Pt.width,Pt.height,Mt.depth,0,Nt,$t,Pt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ie&&ce&&i.texStorage2D(o.TEXTURE_2D,wt,It,Xt[0].width,Xt[0].height);for(let yt=0,Ut=Xt.length;yt<Ut;yt++)Pt=Xt[yt],E.format!==Vi?Nt!==null?ie?X&&i.compressedTexSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Nt,Pt.data):i.compressedTexImage2D(o.TEXTURE_2D,yt,It,Pt.width,Pt.height,0,Pt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?X&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Nt,$t,Pt.data):i.texImage2D(o.TEXTURE_2D,yt,It,Pt.width,Pt.height,0,Nt,$t,Pt.data)}else if(E.isDataArrayTexture)if(ie){if(ce&&i.texStorage3D(o.TEXTURE_2D_ARRAY,wt,It,Mt.width,Mt.height,Mt.depth),X)if(E.layerUpdates.size>0){const yt=fx(Mt.width,Mt.height,E.format,E.type);for(const Ut of E.layerUpdates){const Vt=Mt.data.subarray(Ut*yt/Mt.data.BYTES_PER_ELEMENT,(Ut+1)*yt/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ut,Mt.width,Mt.height,1,Nt,$t,Vt)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Nt,$t,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,It,Mt.width,Mt.height,Mt.depth,0,Nt,$t,Mt.data);else if(E.isData3DTexture)ie?(ce&&i.texStorage3D(o.TEXTURE_3D,wt,It,Mt.width,Mt.height,Mt.depth),X&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Nt,$t,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,It,Mt.width,Mt.height,Mt.depth,0,Nt,$t,Mt.data);else if(E.isFramebufferTexture){if(ce)if(ie)i.texStorage2D(o.TEXTURE_2D,wt,It,Mt.width,Mt.height);else{let yt=Mt.width,Ut=Mt.height;for(let Vt=0;Vt<wt;Vt++)i.texImage2D(o.TEXTURE_2D,Vt,It,yt,Ut,0,Nt,$t,null),yt>>=1,Ut>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in o){const yt=o.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),Mt.parentNode!==yt){yt.appendChild(Mt),v.add(E),yt.onpaint=Ut=>{const Vt=Ut.changedElements;for(const Tt of v)Vt.includes(Tt.image)&&(Tt.needsUpdate=!0)},yt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,Mt);else{const Vt=o.RGBA,Tt=o.RGBA,jt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,Vt,Tt,jt,Mt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Xt.length>0){if(ie&&ce){const yt=Ie(Xt[0]);i.texStorage2D(o.TEXTURE_2D,wt,It,yt.width,yt.height)}for(let yt=0,Ut=Xt.length;yt<Ut;yt++)Pt=Xt[yt],ie?X&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,Nt,$t,Pt):i.texImage2D(o.TEXTURE_2D,yt,It,Nt,$t,Pt);E.generateMipmaps=!1}else if(ie){if(ce){const yt=Ie(Mt);i.texStorage2D(o.TEXTURE_2D,wt,It,yt.width,yt.height)}X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Nt,$t,Mt)}else i.texImage2D(o.TEXTURE_2D,0,It,Nt,$t,Mt);S(E)&&U(ot),Dt.__version=At.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function zt(P,E,et){if(E.image.length!==6)return;const ot=Rt(P,E),pt=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+et);const At=s.get(pt);if(pt.version!==At.__version||ot===!0){i.activeTexture(o.TEXTURE0+et);const Dt=Le.getPrimaries(Le.workingColorSpace),gt=E.colorSpace===xs?null:Le.getPrimaries(E.colorSpace),Mt=E.colorSpace===xs||Dt===gt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Nt=E.isCompressedTexture||E.image[0].isCompressedTexture,$t=E.image[0]&&E.image[0].isDataTexture,It=[];for(let Tt=0;Tt<6;Tt++)!Nt&&!$t?It[Tt]=M(E.image[Tt],!0,l.maxCubemapSize):It[Tt]=$t?E.image[Tt].image:E.image[Tt],It[Tt]=sn(E,It[Tt]);const Pt=It[0],Xt=c.convert(E.format,E.colorSpace),ie=c.convert(E.type),ce=R(E.internalFormat,Xt,ie,E.normalized,E.colorSpace),X=E.isVideoTexture!==!0,wt=At.__version===void 0||ot===!0,yt=pt.dataReady;let Ut=D(E,Pt);mt(o.TEXTURE_CUBE_MAP,E);let Vt;if(Nt){X&&wt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ut,ce,Pt.width,Pt.height);for(let Tt=0;Tt<6;Tt++){Vt=It[Tt].mipmaps;for(let jt=0;jt<Vt.length;jt++){const Gt=Vt[jt];E.format!==Vi?Xt!==null?X?yt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,0,0,Gt.width,Gt.height,Xt,Gt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,ce,Gt.width,Gt.height,0,Gt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?yt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,0,0,Gt.width,Gt.height,Xt,ie,Gt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt,ce,Gt.width,Gt.height,0,Xt,ie,Gt.data)}}}else{if(Vt=E.mipmaps,X&&wt){Vt.length>0&&Ut++;const Tt=Ie(It[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ut,ce,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if($t){X?yt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,It[Tt].width,It[Tt].height,Xt,ie,It[Tt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ce,It[Tt].width,It[Tt].height,0,Xt,ie,It[Tt].data);for(let jt=0;jt<Vt.length;jt++){const De=Vt[jt].image[Tt].image;X?yt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,0,0,De.width,De.height,Xt,ie,De.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,ce,De.width,De.height,0,Xt,ie,De.data)}}else{X?yt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Xt,ie,It[Tt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ce,Xt,ie,It[Tt]);for(let jt=0;jt<Vt.length;jt++){const Gt=Vt[jt];X?yt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,0,0,Xt,ie,Gt.image[Tt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,jt+1,ce,Xt,ie,Gt.image[Tt])}}}S(E)&&U(o.TEXTURE_CUBE_MAP),At.__version=pt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function vt(P,E,et,ot,pt,At){const Dt=c.convert(et.format,et.colorSpace),gt=c.convert(et.type),Mt=R(et.internalFormat,Dt,gt,et.normalized,et.colorSpace),Nt=s.get(E),$t=s.get(et);if($t.__renderTarget=E,!Nt.__hasExternalTextures){const It=Math.max(1,E.width>>At),Pt=Math.max(1,E.height>>At);pt===o.TEXTURE_3D||pt===o.TEXTURE_2D_ARRAY?i.texImage3D(pt,At,Mt,It,Pt,E.depth,0,Dt,gt,null):i.texImage2D(pt,At,Mt,It,Pt,0,Dt,gt,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),en(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ot,pt,$t.__webglTexture,0,Be(E)):(pt===o.TEXTURE_2D||pt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ot,pt,$t.__webglTexture,At),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(P,E,et){if(o.bindRenderbuffer(o.RENDERBUFFER,P),E.depthBuffer){const ot=E.depthTexture,pt=ot&&ot.isDepthTexture?ot.type:null,At=N(E.stencilBuffer,pt),Dt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;en(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Be(E),At,E.width,E.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Be(E),At,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,At,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Dt,o.RENDERBUFFER,P)}else{const ot=E.textures;for(let pt=0;pt<ot.length;pt++){const At=ot[pt],Dt=c.convert(At.format,At.colorSpace),gt=c.convert(At.type),Mt=R(At.internalFormat,Dt,gt,At.normalized,At.colorSpace);en(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Be(E),Mt,E.width,E.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Be(E),Mt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Mt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Xe(P,E,et){const ot=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pt=s.get(E.depthTexture);if(pt.__renderTarget=E,(!pt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ot){if(pt.__webglInit===void 0&&(pt.__webglInit=!0,E.depthTexture.addEventListener("dispose",O)),pt.__webglTexture===void 0){pt.__webglTexture=o.createTexture(),i.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),mt(o.TEXTURE_CUBE_MAP,E.depthTexture);const Nt=c.convert(E.depthTexture.format),$t=c.convert(E.depthTexture.type);let It;E.depthTexture.format===Ba?It=o.DEPTH_COMPONENT24:E.depthTexture.format===Js&&(It=o.DEPTH24_STENCIL8);for(let Pt=0;Pt<6;Pt++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,It,E.width,E.height,0,Nt,$t,null)}}else ft(E.depthTexture,0);const At=pt.__webglTexture,Dt=Be(E),gt=ot?o.TEXTURE_CUBE_MAP_POSITIVE_X+et:o.TEXTURE_2D,Mt=E.depthTexture.format===Js?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ba)en(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Mt,gt,At,0,Dt):o.framebufferTexture2D(o.FRAMEBUFFER,Mt,gt,At,0);else if(E.depthTexture.format===Js)en(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Mt,gt,At,0,Dt):o.framebufferTexture2D(o.FRAMEBUFFER,Mt,gt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(P){const E=s.get(P),et=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const ot=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){const pt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",pt)};ot.addEventListener("dispose",pt),E.__depthDisposeCallback=pt}E.__boundDepthTexture=ot}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(et)for(let ot=0;ot<6;ot++)Xe(E.__webglFramebuffer[ot],P,ot);else{const ot=P.texture.mipmaps;ot&&ot.length>0?Xe(E.__webglFramebuffer[0],P,0):Xe(E.__webglFramebuffer,P,0)}else if(et){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=o.createRenderbuffer(),Ct(E.__webglDepthbuffer[ot],P,!1);else{const pt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,At=E.__webglDepthbuffer[ot];o.bindRenderbuffer(o.RENDERBUFFER,At),o.framebufferRenderbuffer(o.FRAMEBUFFER,pt,o.RENDERBUFFER,At)}}else{const ot=P.texture.mipmaps;if(ot&&ot.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Ct(E.__webglDepthbuffer,P,!1);else{const pt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,At=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,At),o.framebufferRenderbuffer(o.FRAMEBUFFER,pt,o.RENDERBUFFER,At)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function _e(P,E,et){const ot=s.get(P);E!==void 0&&vt(ot.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&ge(P)}function Te(P){const E=P.texture,et=s.get(P),ot=s.get(E);P.addEventListener("dispose",T);const pt=P.textures,At=P.isWebGLCubeRenderTarget===!0,Dt=pt.length>1;if(Dt||(ot.__webglTexture===void 0&&(ot.__webglTexture=o.createTexture()),ot.__version=E.version,h.memory.textures++),At){et.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[gt]=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)et.__webglFramebuffer[gt][Mt]=o.createFramebuffer()}else et.__webglFramebuffer[gt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let gt=0;gt<E.mipmaps.length;gt++)et.__webglFramebuffer[gt]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Dt)for(let gt=0,Mt=pt.length;gt<Mt;gt++){const Nt=s.get(pt[gt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=o.createTexture(),h.memory.textures++)}if(P.samples>0&&en(P)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let gt=0;gt<pt.length;gt++){const Mt=pt[gt];et.__webglColorRenderbuffer[gt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[gt]);const Nt=c.convert(Mt.format,Mt.colorSpace),$t=c.convert(Mt.type),It=R(Mt.internalFormat,Nt,$t,Mt.normalized,Mt.colorSpace,P.isXRRenderTarget===!0),Pt=Be(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,It,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+gt,o.RENDERBUFFER,et.__webglColorRenderbuffer[gt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),Ct(et.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(At){i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture),mt(o.TEXTURE_CUBE_MAP,E);for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)vt(et.__webglFramebuffer[gt][Mt],P,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Mt);else vt(et.__webglFramebuffer[gt],P,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);S(E)&&U(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Dt){for(let gt=0,Mt=pt.length;gt<Mt;gt++){const Nt=pt[gt],$t=s.get(Nt);let It=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(It=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,$t.__webglTexture),mt(It,Nt),vt(et.__webglFramebuffer,P,Nt,o.COLOR_ATTACHMENT0+gt,It,0),S(Nt)&&U(It)}i.unbindTexture()}else{let gt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(gt,ot.__webglTexture),mt(gt,E),E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)vt(et.__webglFramebuffer[Mt],P,E,o.COLOR_ATTACHMENT0,gt,Mt);else vt(et.__webglFramebuffer,P,E,o.COLOR_ATTACHMENT0,gt,0);S(E)&&U(gt),i.unbindTexture()}P.depthBuffer&&ge(P)}function ne(P){const E=P.textures;for(let et=0,ot=E.length;et<ot;et++){const pt=E[et];if(S(pt)){const At=B(P),Dt=s.get(pt).__webglTexture;i.bindTexture(At,Dt),U(At),i.unbindTexture()}}}const ae=[],ke=[];function dn(P){if(P.samples>0){if(en(P)===!1){const E=P.textures,et=P.width,ot=P.height;let pt=o.COLOR_BUFFER_BIT;const At=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=s.get(P),gt=E.length>1;if(gt)for(let Nt=0;Nt<E.length;Nt++)i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Mt=P.texture.mipmaps;Mt&&Mt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<E.length;Nt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(pt|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(pt|=o.STENCIL_BUFFER_BIT)),gt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);const $t=s.get(E[Nt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,$t,0)}o.blitFramebuffer(0,0,et,ot,0,0,et,ot,pt,o.NEAREST),p===!0&&(ae.length=0,ke.length=0,ae.push(o.COLOR_ATTACHMENT0+Nt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(ae.push(At),ke.push(At),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,ke)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ae))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),gt)for(let Nt=0;Nt<E.length;Nt++){i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);const $t=s.get(E[Nt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,$t,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&p){const E=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function Be(P){return Math.min(l.maxSamples,P.samples)}function en(P){const E=s.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function k(P){const E=h.render.frame;x.get(P)!==E&&(x.set(P,E),P.update())}function sn(P,E){const et=P.colorSpace,ot=P.format,pt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||et!==Uc&&et!==xs&&(Le.getTransfer(et)===Ze?(ot!==Vi||pt!==mi)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",et)),E}function Ie(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(m.width=P.naturalWidth||P.width,m.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(m.width=P.displayWidth,m.height=P.displayHeight):(m.width=P.width,m.height=P.height),m}this.allocateTextureUnit=Y,this.resetTextureUnits=nt,this.getTextureUnits=Z,this.setTextureUnits=tt,this.setTexture2D=ft,this.setTexture2DArray=lt,this.setTexture3D=dt,this.setTextureCube=Et,this.rebindTextures=_e,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=en,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function hC(o,t){function i(s,l=xs){let c;const h=Le.getTransfer(l);if(s===mi)return o.UNSIGNED_BYTE;if(s===Jp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===jp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===jx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===$x)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Qx)return o.BYTE;if(s===Jx)return o.SHORT;if(s===Rl)return o.UNSIGNED_SHORT;if(s===Qp)return o.INT;if(s===fa)return o.UNSIGNED_INT;if(s===la)return o.FLOAT;if(s===ha)return o.HALF_FLOAT;if(s===tS)return o.ALPHA;if(s===eS)return o.RGB;if(s===Vi)return o.RGBA;if(s===Ba)return o.DEPTH_COMPONENT;if(s===Js)return o.DEPTH_STENCIL;if(s===nS)return o.RED;if(s===$p)return o.RED_INTEGER;if(s===tr)return o.RG;if(s===tm)return o.RG_INTEGER;if(s===em)return o.RGBA_INTEGER;if(s===bc||s===Ac||s===Rc||s===Cc)if(h===Ze)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===bc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ac)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Rc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Cc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===bc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ac)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Rc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Cc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===fp||s===hp||s===dp||s===pp)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===fp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===hp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===dp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===pp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===mp||s===gp||s===vp||s===_p||s===xp||s===Nc||s===Sp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===mp||s===gp)return h===Ze?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===vp)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===_p)return c.COMPRESSED_R11_EAC;if(s===xp)return c.COMPRESSED_SIGNED_R11_EAC;if(s===Nc)return c.COMPRESSED_RG11_EAC;if(s===Sp)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===yp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===Cp||s===wp||s===Np||s===Dp||s===Up||s===Lp||s===Op)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===yp)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Mp)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ep)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Tp)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===bp)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ap)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Rp)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Cp)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===wp)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Np)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Dp)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Up)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Lp)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Op)return h===Ze?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Pp||s===Ip||s===zp)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Pp)return h===Ze?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ip)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===zp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Bp||s===Fp||s===Dc||s===Hp)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Bp)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Fp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Dc)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Hp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Cl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const dC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pC=`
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

}`;class mC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new fS(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new da({vertexShader:dC,fragmentShader:pC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Vn(new Ol(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gC extends er{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,x=null,v=null,g=null,y=null,b=null;const w=typeof XRWebGLBinding<"u",M=new mC,S={},U=i.getContextAttributes();let B=null,R=null;const N=[],D=[],O=new ee;let T=null,L=null;const I=new wi;I.viewport=new on;const G=new wi;G.viewport=new on;const W=[I,G],nt=new Eb;let Z=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ht=N[J];return ht===void 0&&(ht=new Cd,N[J]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(J){let ht=N[J];return ht===void 0&&(ht=new Cd,N[J]=ht),ht.getGripSpace()},this.getHand=function(J){let ht=N[J];return ht===void 0&&(ht=new Cd,N[J]=ht),ht.getHandSpace()};function Y(J){const ht=D.indexOf(J.inputSource);if(ht===-1)return;const bt=N[ht];bt!==void 0&&(bt.update(J.inputSource,J.frame,m||h),bt.dispatchEvent({type:J.type,data:J.inputSource}))}function Q(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",Q),l.removeEventListener("inputsourceschange",ft);for(let J=0;J<N.length;J++){const ht=D[J];ht!==null&&(D[J]=null,N[J].disconnect(ht))}Z=null,tt=null,M.reset();for(const J in S)delete S[J];if(t.setRenderTarget(B),y=null,g=null,v=null,l=null,R=null,Rt.stop(),s.isPresenting=!1,t.setPixelRatio(T),t.setSize(O.width,O.height,!1),L!==null){const J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){c=J,s.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,s.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(J){m=J},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return v===null&&w&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(J){if(l=J,l!==null){if(B=t.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",Q),l.addEventListener("inputsourceschange",ft),U.xrCompatible!==!0&&await i.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(O),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,zt=null,vt=null;U.depth&&(vt=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,bt=U.stencil?Js:Ba,zt=U.stencil?Cl:fa);const Ct={colorFormat:i.RGBA8,depthFormat:vt,scaleFactor:c};v=this.getBinding(),g=v.createProjectionLayer(Ct),l.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),R=new Xi(g.textureWidth,g.textureHeight,{format:Vi,type:mi,depthTexture:new Dl(g.textureWidth,g.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:U.stencil,colorSpace:t.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const bt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:c};y=new XRWebGLLayer(l,i,bt),l.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),R=new Xi(y.framebufferWidth,y.framebufferHeight,{format:Vi,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),Rt.setContext(l),Rt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ft(J){for(let ht=0;ht<J.removed.length;ht++){const bt=J.removed[ht],zt=D.indexOf(bt);zt>=0&&(D[zt]=null,N[zt].disconnect(bt))}for(let ht=0;ht<J.added.length;ht++){const bt=J.added[ht];let zt=D.indexOf(bt);if(zt===-1){for(let Ct=0;Ct<N.length;Ct++)if(Ct>=D.length){D.push(bt),zt=Ct;break}else if(D[Ct]===null){D[Ct]=bt,zt=Ct;break}if(zt===-1)break}const vt=N[zt];vt&&vt.connect(bt)}}const lt=new q,dt=new q;function Et(J,ht,bt){lt.setFromMatrixPosition(ht.matrixWorld),dt.setFromMatrixPosition(bt.matrixWorld);const zt=lt.distanceTo(dt),vt=ht.projectionMatrix.elements,Ct=bt.projectionMatrix.elements,Xe=vt[14]/(vt[10]-1),ge=vt[14]/(vt[10]+1),_e=(vt[9]+1)/vt[5],Te=(vt[9]-1)/vt[5],ne=(vt[8]-1)/vt[0],ae=(Ct[8]+1)/Ct[0],ke=Xe*ne,dn=Xe*ae,Be=zt/(-ne+ae),en=Be*-ne;if(ht.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(en),J.translateZ(Be),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),vt[10]===-1)J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const k=Xe+Be,sn=ge+Be,Ie=ke-en,P=dn+(zt-en),E=_e*ge/sn*k,et=Te*ge/sn*k;J.projectionMatrix.makePerspective(Ie,P,E,et,k,sn),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Jt(J,ht){ht===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ht.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(l===null)return;let ht=J.near,bt=J.far;M.texture!==null&&(M.depthNear>0&&(ht=M.depthNear),M.depthFar>0&&(bt=M.depthFar)),nt.near=G.near=I.near=ht,nt.far=G.far=I.far=bt,(Z!==nt.near||tt!==nt.far)&&(l.updateRenderState({depthNear:nt.near,depthFar:nt.far}),Z=nt.near,tt=nt.far),nt.layers.mask=J.layers.mask|6,I.layers.mask=nt.layers.mask&-5,G.layers.mask=nt.layers.mask&-3;const zt=J.parent,vt=nt.cameras;Jt(nt,zt);for(let Ct=0;Ct<vt.length;Ct++)Jt(vt[Ct],zt);vt.length===2?Et(nt,I,G):nt.projectionMatrix.copy(I.projectionMatrix),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),Zt(J,nt,zt)};function Zt(J,ht,bt){bt===null?J.matrix.copy(ht.matrixWorld):(J.matrix.copy(bt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ht.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Nl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(g===null&&y===null))return p},this.setFoveation=function(J){p=J,g!==null&&(g.fixedFoveation=J),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=J)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(nt)},this.getCameraTexture=function(J){return S[J]};let F=null;function mt(J,ht){if(x=ht.getViewerPose(m||h),b=ht,x!==null){const bt=x.views;y!==null&&(t.setRenderTargetFramebuffer(R,y.framebuffer),t.setRenderTarget(R));let zt=!1;bt.length!==nt.cameras.length&&(nt.cameras.length=0,zt=!0);for(let ge=0;ge<bt.length;ge++){const _e=bt[ge];let Te=null;if(y!==null)Te=y.getViewport(_e);else{const ae=v.getViewSubImage(g,_e);Te=ae.viewport,ge===0&&(t.setRenderTargetTextures(R,ae.colorTexture,ae.depthStencilTexture),t.setRenderTarget(R))}let ne=W[ge];ne===void 0&&(ne=new wi,ne.layers.enable(ge),ne.viewport=new on,W[ge]=ne),ne.matrix.fromArray(_e.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(_e.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Te.x,Te.y,Te.width,Te.height),ge===0&&(nt.matrix.copy(ne.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),zt===!0&&nt.cameras.push(ne)}const vt=l.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&w){v=s.getBinding();const ge=v.getDepthInformation(bt[0]);ge&&ge.isValid&&ge.texture&&M.init(ge,l.renderState)}if(vt&&vt.includes("camera-access")&&w){t.state.unbindTexture(),v=s.getBinding();for(let ge=0;ge<bt.length;ge++){const _e=bt[ge].camera;if(_e){let Te=S[_e];Te||(Te=new fS,S[_e]=Te);const ne=v.getCameraImage(_e);Te.sourceTexture=ne}}}}for(let bt=0;bt<N.length;bt++){const zt=D[bt],vt=N[bt];zt!==null&&vt!==void 0&&vt.update(zt,ht,m||h)}F&&F(J,ht),ht.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ht}),b=null}const Rt=new xS;Rt.setAnimationLoop(mt),this.setAnimationLoop=function(J){F=J},this.dispose=function(){}}}const vC=new an,AS=new de;AS.set(-1,0,0,0,1,0,0,0,1);function _C(o,t){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,mS(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,U,B,R){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?c(M,S):S.isMeshLambertMaterial?(c(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(c(M,S),v(M,S)):S.isMeshPhongMaterial?(c(M,S),x(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(c(M,S),g(M,S),S.isMeshPhysicalMaterial&&y(M,S,R)):S.isMeshMatcapMaterial?(c(M,S),b(M,S)):S.isMeshDepthMaterial?c(M,S):S.isMeshDistanceMaterial?(c(M,S),w(M,S)):S.isMeshNormalMaterial?c(M,S):S.isLineBasicMaterial?(h(M,S),S.isLineDashedMaterial&&d(M,S)):S.isPointsMaterial?p(M,S,U,B):S.isSpriteMaterial?m(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function c(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ni&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ni&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const U=t.get(S),B=U.envMap,R=U.envMapRotation;B&&(M.envMap.value=B,M.envMapRotation.value.setFromMatrix4(vC.makeRotationFromEuler(R)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(AS),M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function h(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function d(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function p(M,S,U,B){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*U,M.scale.value=B*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function m(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function x(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function v(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function g(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,U){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ni&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.retroreflectivity>0&&(M.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,S){S.matcap&&(M.matcap.value=S.matcap)}function w(M,S){const U=t.get(S).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function xC(o,t,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(R,N){const D=N.program;s.uniformBlockBinding(R,D)}function m(R,N){let D=l[R.id];D===void 0&&(M(R),D=x(R),l[R.id]=D,R.addEventListener("dispose",U));const O=N.program;s.updateUBOMapping(R,O);const T=t.render.frame;c[R.id]!==T&&(g(R),c[R.id]=T)}function x(R){const N=v();R.__bindingPointIndex=N;const D=o.createBuffer(),O=R.__size,T=R.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,O,T),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function v(){for(let R=0;R<d;R++)if(h.indexOf(R)===-1)return h.push(R),R;return ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(R){const N=l[R.id],D=R.uniforms,O=R.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let T=0,L=D.length;T<L;T++){const I=D[T];if(Array.isArray(I))for(let G=0,W=I.length;G<W;G++)y(I[G],T,G,O);else y(I,T,0,O)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(R,N,D,O){if(w(R,N,D,O)===!0){const T=R.__offset,L=R.value;if(Array.isArray(L)){let I=0;for(let G=0;G<L.length;G++){const W=L[G],nt=S(W);b(W,R.__data,I),typeof W!="number"&&typeof W!="boolean"&&!W.isMatrix3&&!ArrayBuffer.isView(W)&&(I+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}}else b(L,R.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,T,R.__data)}}function b(R,N,D){typeof R=="number"||typeof R=="boolean"?N[0]=R:R.isMatrix3?(N[0]=R.elements[0],N[1]=R.elements[1],N[2]=R.elements[2],N[3]=0,N[4]=R.elements[3],N[5]=R.elements[4],N[6]=R.elements[5],N[7]=0,N[8]=R.elements[6],N[9]=R.elements[7],N[10]=R.elements[8],N[11]=0):ArrayBuffer.isView(R)?N.set(new R.constructor(R.buffer,R.byteOffset,N.length)):R.toArray(N,D)}function w(R,N,D,O){const T=R.value,L=N+"_"+D;if(O[L]===void 0)return typeof T=="number"||typeof T=="boolean"?O[L]=T:ArrayBuffer.isView(T)?O[L]=T.slice():O[L]=T.clone(),!0;{const I=O[L];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return O[L]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(I.equals(T)===!1)return I.copy(T),!0}}return!1}function M(R){const N=R.uniforms;let D=0;const O=16;for(let L=0,I=N.length;L<I;L++){const G=Array.isArray(N[L])?N[L]:[N[L]];for(let W=0,nt=G.length;W<nt;W++){const Z=G[W],tt=Array.isArray(Z.value)?Z.value:[Z.value];for(let Y=0,Q=tt.length;Y<Q;Y++){const ft=tt[Y],lt=S(ft),dt=D%O,Et=dt%lt.boundary,Jt=dt+Et;D+=Et,Jt!==0&&O-Jt<lt.storage&&(D+=O-Jt),Z.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=D,D+=lt.storage}}}const T=D%O;return T>0&&(D+=O-T),R.__size=D,R.__cache={},this}function S(R){const N={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(N.boundary=4,N.storage=4):R.isVector2?(N.boundary=8,N.storage=8):R.isVector3||R.isColor?(N.boundary=16,N.storage=12):R.isVector4?(N.boundary=16,N.storage=16):R.isMatrix3?(N.boundary=48,N.storage=48):R.isMatrix4?(N.boundary=64,N.storage=64):R.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(N.boundary=16,N.storage=R.byteLength):le("WebGLRenderer: Unsupported uniform value type.",R),N}function U(R){const N=R.target;N.removeEventListener("dispose",U);const D=h.indexOf(N.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete c[N.id]}function B(){for(const R in l)o.deleteBuffer(l[R]);h=[],l={},c={}}return{bind:p,update:m,dispose:B}}const SC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ra=null;function yC(){return ra===null&&(ra=new ZT(SC,16,16,tr,ha),ra.name="DFG_LUT",ra.minFilter=Gn,ra.magFilter=Gn,ra.wrapS=Pa,ra.wrapT=Pa,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}class MC{constructor(t={}){const{canvas:i=oT(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:g=!1,outputBufferType:y=mi}=t;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=h;const w=y,M=new Set([em,tm,$p]),S=new Set([mi,fa,Rl,Cl,Jp,jp]),U=new Uint32Array(4),B=new Int32Array(4),R=new q;let N=null,D=null;const O=[],T=[];let L=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ca,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let G=!1,W=null,nt=null,Z=null,tt=null;this._outputColorSpace=ei;let Y=0,Q=0,ft=null,lt=-1,dt=null;const Et=new on,Jt=new on;let Zt=null;const F=new Ee(0);let mt=0,Rt=i.width,J=i.height,ht=1,bt=null,zt=null;const vt=new on(0,0,Rt,J),Ct=new on(0,0,Rt,J);let Xe=!1;const ge=new lm;let _e=!1,Te=!1;const ne=new an,ae=new q,ke=new on,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function en(){return ft===null?ht:1}let k=s;function sn(A,H){return i.getContext(A,H)}let Ie,P,E,et,ot,pt,At,Dt,gt,Mt,Nt,$t,It,Pt,Xt,ie,ce,X,wt,yt,Ut,Vt,Tt;try{const A={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:x,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Zp}`),i.addEventListener("webglcontextlost",De,!1),i.addEventListener("webglcontextrestored",fe,!1),i.addEventListener("webglcontextcreationerror",ii,!1),k===null){const H="webgl2";if(k=sn(H,A),k===null)throw sn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(A){throw i.removeEventListener("webglcontextlost",De,!1),i.removeEventListener("webglcontextrestored",fe,!1),i.removeEventListener("webglcontextcreationerror",ii,!1),ze("WebGLRenderer: "+A.message),A}function jt(){Ie=new yR(k),Ie.init(),Ut=new hC(k,Ie),P=new fR(k,Ie,t,Ut),E=new cC(k,Ie),P.reversedDepthBuffer&&g&&E.buffers.depth.setReversed(!0),nt=k.createFramebuffer(),Z=k.createFramebuffer(),tt=k.createFramebuffer(),et=new TR(k),ot=new Q3,pt=new fC(k,Ie,E,ot,P,Ut,et),At=new SR(I),Dt=new Ab(k),Vt=new uR(k,Dt),gt=new MR(k,Dt,et,Vt),Mt=new AR(k,gt,Dt,Vt,et),X=new bR(k,P,pt),Xt=new hR(ot),Nt=new K3(I,At,Ie,P,Vt,Xt),$t=new _C(I,ot),It=new j3,Pt=new aC(Ie),ce=new lR(I,At,E,Mt,b,p),ie=new uC(I,Mt,P),Tt=new xC(k,et,P,E),wt=new cR(k,Ie,et),yt=new ER(k,Ie,et),et.programs=Nt.programs,I.capabilities=P,I.extensions=Ie,I.properties=ot,I.renderLists=It,I.shadowMap=ie,I.state=E,I.info=et}w!==mi&&(L=new CR(w,i.width,i.height,d,l,c));const Gt=new gC(I,k);this.xr=Gt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=Ie.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ie.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(A){A!==void 0&&(ht=A,this.setSize(Rt,J,!1))},this.getSize=function(A){return A.set(Rt,J)},this.setSize=function(A,H,ct=!0){if(Gt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=A,J=H,i.width=Math.floor(A*ht),i.height=Math.floor(H*ht),ct===!0&&(i.style.width=A+"px",i.style.height=H+"px"),L!==null&&L.setSize(i.width,i.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Rt*ht,J*ht).floor()},this.setDrawingBufferSize=function(A,H,ct){Rt=A,J=H,ht=ct,i.width=Math.floor(A*ct),i.height=Math.floor(H*ct),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(w===mi){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Et)},this.getViewport=function(A){return A.copy(vt)},this.setViewport=function(A,H,ct,at){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,H,ct,at),E.viewport(Et.copy(vt).multiplyScalar(ht).round())},this.getScissor=function(A){return A.copy(Ct)},this.setScissor=function(A,H,ct,at){A.isVector4?Ct.set(A.x,A.y,A.z,A.w):Ct.set(A,H,ct,at),E.scissor(Jt.copy(Ct).multiplyScalar(ht).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(A){E.setScissorTest(Xe=A)},this.setOpaqueSort=function(A){bt=A},this.setTransparentSort=function(A){zt=A},this.getClearColor=function(A){return A.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,ct=!0){let at=0;if(A){let st=!1;if(ft!==null){const Bt=ft.texture.format;st=M.has(Bt)}if(st){const Bt=ft.texture.type,kt=S.has(Bt),Lt=ce.getClearColor(),qt=ce.getClearAlpha(),Kt=Lt.r,oe=Lt.g,he=Lt.b;kt?(U[0]=Kt,U[1]=oe,U[2]=he,U[3]=qt,k.clearBufferuiv(k.COLOR,0,U)):(B[0]=Kt,B[1]=oe,B[2]=he,B[3]=qt,k.clearBufferiv(k.COLOR,0,B))}else at|=k.COLOR_BUFFER_BIT}H&&(at|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(at|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&k.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),W=A},this.dispose=function(){i.removeEventListener("webglcontextlost",De,!1),i.removeEventListener("webglcontextrestored",fe,!1),i.removeEventListener("webglcontextcreationerror",ii,!1),ce.dispose(),It.dispose(),Pt.dispose(),ot.dispose(),At.dispose(),Mt.dispose(),Vt.dispose(),Tt.dispose(),Nt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",Es),Gt.removeEventListener("sessionend",Ga),Wi.stop()};function De(A){A.preventDefault(),z_("WebGLRenderer: Context Lost."),G=!0}function fe(){z_("WebGLRenderer: Context Restored."),G=!1;const A=et.autoReset,H=ie.enabled,ct=ie.autoUpdate,at=ie.needsUpdate,st=ie.type;jt(),et.autoReset=A,ie.enabled=H,ie.autoUpdate=ct,ie.needsUpdate=at,ie.type=st}function ii(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function vi(A){const H=A.target;H.removeEventListener("dispose",vi),Gc(H)}function Gc(A){nr(A),ot.remove(A)}function nr(A){const H=ot.get(A).programs;H!==void 0&&(H.forEach(function(ct){Nt.releaseProgram(ct)}),A.isShaderMaterial&&Nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ct,at,st,Bt){H===null&&(H=dn);const kt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Lt=So(A,H,ct,at,st);E.setMaterial(at,kt);let qt=ct.index,Kt=1;if(at.wireframe===!0){if(qt=gt.getWireframeAttribute(ct),qt===void 0)return;Kt=2}const oe=ct.drawRange,he=ct.attributes.position;let Wt=oe.start*Kt,be=(oe.start+oe.count)*Kt;Bt!==null&&(Wt=Math.max(Wt,Bt.start*Kt),be=Math.min(be,(Bt.start+Bt.count)*Kt)),qt!==null?(Wt=Math.max(Wt,0),be=Math.min(be,qt.count)):he!=null&&(Wt=Math.max(Wt,0),be=Math.min(be,he.count));const xe=be-Wt;if(xe<0||xe===1/0)return;Vt.setup(st,at,Lt,ct,qt);let Ke,Ge=wt;if(qt!==null&&(Ke=Dt.get(qt),Ge=yt,Ge.setIndex(Ke)),st.isMesh)at.wireframe===!0?(E.setLineWidth(at.wireframeLinewidth*en()),Ge.setMode(k.LINES)):Ge.setMode(k.TRIANGLES);else if(st.isLine){let xn=at.linewidth;xn===void 0&&(xn=1),E.setLineWidth(xn*en()),st.isLineSegments?Ge.setMode(k.LINES):st.isLineLoop?Ge.setMode(k.LINE_LOOP):Ge.setMode(k.LINE_STRIP)}else st.isPoints?Ge.setMode(k.POINTS):st.isSprite&&Ge.setMode(k.TRIANGLES);if(st.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))Ge.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const xn=st._multiDrawStarts,Ft=st._multiDrawCounts,ln=st._multiDrawCount,Ue=qt?Dt.get(qt).bytesPerElement:1,Xn=ot.get(at).currentProgram.getUniforms();for(let ai=0;ai<ln;ai++)Xn.setValue(k,"_gl_DrawID",ai),Ge.render(xn[ai]/Ue,Ft[ai])}else if(st.isInstancedMesh)Ge.renderInstances(Wt,xe,st.count);else if(ct.isInstancedBufferGeometry){const xn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Ft=Math.min(ct.instanceCount,xn);Ge.renderInstances(Wt,xe,Ft)}else Ge.render(Wt,xe)};function Ms(A,H,ct,at){W!==null&&A.isNodeMaterial&&W.setObject(at,A),_e===!0&&Xt.setState(A,ct,!1),A.transparent===!0&&A.side===Hi&&A.forceSinglePass===!1?(A.side=ni,A.needsUpdate=!0,Ts(A,H,at),A.side=js,A.needsUpdate=!0,Ts(A,H,at),A.side=Hi):Ts(A,H,at)}this.compile=function(A,H,ct=null){ct===null&&(ct=A),W!==null&&W.renderStart(A,H,ct),D=Pt.get(ct),D.init(H),T.push(D),ct.traverseVisible(function(st){st.isLight&&st.layers.test(H.layers)&&(D.pushLight(st),st.castShadow&&D.pushShadow(st))}),A!==ct&&A.traverseVisible(function(st){st.isLight&&st.layers.test(H.layers)&&(D.pushLight(st),st.castShadow&&D.pushShadow(st))}),D.setupLights(),W!==null&&W.updateLights(D.state.lightsArray),Te=this.localClippingEnabled,_e=Xt.init(this.clippingPlanes,Te),_e===!0&&Xt.setGlobalState(this.clippingPlanes,H),W!==null&&ie.render(D.state.shadowsArray,ct,H);const at=new Set;return A.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Bt=st.material;if(Bt)if(Array.isArray(Bt))for(let kt=0;kt<Bt.length;kt++){const Lt=Bt[kt];Ms(Lt,ct,H,st),at.add(Lt)}else Ms(Bt,ct,H,st),at.add(Bt)}),D=T.pop(),W!==null&&W.renderEnd(),at},this.compileAsync=function(A,H,ct=null){const at=this.compile(A,H,ct);return new Promise(st=>{function Bt(){if(at.forEach(function(kt){const qt=ot.get(kt).currentProgram;(qt===void 0||qt.isReady())&&at.delete(kt)}),at.size===0){st(A);return}setTimeout(Bt,10)}Ie.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Ha=null;function pa(A){Ha&&Ha(A)}function Es(){Wi.stop()}function Ga(){Wi.start()}const Wi=new xS;Wi.setAnimationLoop(pa),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(A){Ha=A,Gt.setAnimationLoop(A),A===null?Wi.stop():Wi.start()},Gt.addEventListener("sessionstart",Es),Gt.addEventListener("sessionend",Ga),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;W!==null&&W.renderStart(A,H);const ct=Gt.enabled===!0&&Gt.isPresenting===!0,at=L!==null&&(ft===null||ct)&&L.begin(I,ft);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(H),H=Gt.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,H,ft),D=Pt.get(A,T.length),D.init(H),D.state.textureUnits=pt.getTextureUnits(),T.push(D),ne.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ge.setFromProjectionMatrix(ne,ua,H.reversedDepth),Te=this.localClippingEnabled,_e=Xt.init(this.clippingPlanes,Te),N=It.get(A,O.length),N.init(),O.push(N),Gt.enabled===!0&&Gt.isPresenting===!0){const kt=I.xr.getDepthSensingMesh();kt!==null&&mo(kt,H,-1/0,I.sortObjects)}mo(A,H,0,I.sortObjects),N.finish(),W!==null&&W.updateLights(D.state.lightsArray),I.sortObjects===!0&&N.sort(bt,zt),Be=Gt.enabled===!1||Gt.isPresenting===!1||Gt.hasDepthSensing()===!1,Be&&ce.addToRenderList(N,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),_e===!0&&Xt.beginShadows();const st=D.state.shadowsArray;if(ie.render(st,A,H),_e===!0&&Xt.endShadows(),(at&&L.hasRenderPass())===!1){const kt=N.opaque,Lt=N.transmissive;if(D.setupLights(),H.isArrayCamera){const qt=H.cameras;if(Lt.length>0)for(let Kt=0,oe=qt.length;Kt<oe;Kt++){const he=qt[Kt];ir(kt,Lt,A,he)}Be&&ce.render(A);for(let Kt=0,oe=qt.length;Kt<oe;Kt++){const he=qt[Kt];go(N,A,he,he.viewport)}}else Lt.length>0&&ir(kt,Lt,A,H),Be&&ce.render(A),go(N,A,H)}ft!==null&&Q===0&&(pt.updateMultisampleRenderTarget(ft),pt.updateRenderTargetMipmap(ft)),at&&L.end(I),A.isScene===!0&&A.onAfterRender(I,A,H),Vt.resetDefaultState(),lt=-1,dt=null,T.pop(),T.length>0?(D=T[T.length-1],pt.setTextureUnits(D.state.textureUnits),_e===!0&&Xt.setGlobalState(I.clippingPlanes,D.state.camera)):D=null,O.pop(),O.length>0?N=O[O.length-1]:N=null,W!==null&&W.renderEnd()};function mo(A,H,ct,at){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ct=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLightProbeGrid)D.pushLightProbeGrid(A);else if(A.isLight)D.pushLight(A),A.castShadow&&D.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(ge)){at&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ne);const kt=Mt.update(A),Lt=A.material;Lt.visible&&N.push(A,kt,Lt,ct,ke.z,null,H)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(ge))){const kt=Mt.update(A),Lt=A.material;if(at&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),ke.copy(kt.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(ne)),Array.isArray(Lt)){const qt=kt.groups;for(let Kt=0,oe=qt.length;Kt<oe;Kt++){const he=qt[Kt],Wt=Lt[he.materialIndex];Wt&&Wt.visible&&N.push(A,kt,Wt,ct,ke.z,he,H)}}else Lt.visible&&N.push(A,kt,Lt,ct,ke.z,null,H)}}const Bt=A.children;for(let kt=0,Lt=Bt.length;kt<Lt;kt++)mo(Bt[kt],H,ct,at)}function go(A,H,ct,at){const{opaque:st,transmissive:Bt,transparent:kt}=A;D.setupLightsView(ct),_e===!0&&Xt.setGlobalState(I.clippingPlanes,ct),at&&E.viewport(Et.copy(at)),st.length>0&&Yi(st,H,ct),Bt.length>0&&Yi(Bt,H,ct),kt.length>0&&Yi(kt,H,ct),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function ir(A,H,ct,at){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[at.id]===void 0){const Wt=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[at.id]=new Xi(1,1,{generateMipmaps:!0,type:Wt?ha:mi,minFilter:Qs,samples:Math.max(4,P.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}const Bt=D.state.transmissionRenderTarget[at.id],kt=at.viewport||Et;Bt.setSize(kt.z*I.transmissionResolutionScale,kt.w*I.transmissionResolutionScale);const Lt=I.getRenderTarget(),qt=I.getActiveCubeFace(),Kt=I.getActiveMipmapLevel();I.setRenderTarget(Bt),I.getClearColor(F),mt=I.getClearAlpha(),mt<1&&I.setClearColor(16777215,.5),I.clear(),Be&&ce.render(ct);const oe=I.toneMapping;I.toneMapping=ca;const he=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),D.setupLightsView(at),_e===!0&&Xt.setGlobalState(I.clippingPlanes,at),Yi(A,ct,at),pt.updateMultisampleRenderTarget(Bt),pt.updateRenderTargetMipmap(Bt),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let be=0,xe=H.length;be<xe;be++){const Ke=H[be],{object:Ge,geometry:xn,material:Ft,group:ln}=Ke;if(Ft.side===Hi&&Ge.layers.test(at.layers)){const Ue=Ft.side;Ft.side=ni,Ft.needsUpdate=!0,Pl(Ge,ct,at,xn,Ft,ln),Ft.side=Ue,Ft.needsUpdate=!0,Wt=!0}}Wt===!0&&(pt.updateMultisampleRenderTarget(Bt),pt.updateRenderTargetMipmap(Bt))}I.setRenderTarget(Lt,qt,Kt),I.setClearColor(F,mt),he!==void 0&&(at.viewport=he),I.toneMapping=oe}function Yi(A,H,ct){const at=H.isScene===!0?H.overrideMaterial:null;for(let st=0,Bt=A.length;st<Bt;st++){const kt=A[st],{object:Lt,geometry:qt,group:Kt}=kt;let oe=kt.material;oe.allowOverride===!0&&at!==null&&(oe=at),Lt.layers.test(ct.layers)&&Pl(Lt,H,ct,qt,oe,Kt)}}function Pl(A,H,ct,at,st,Bt){W!==null&&st.isNodeMaterial&&W.setObject(A,st),A.onBeforeRender(I,H,ct,at,st,Bt),A.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),st.onBeforeRender(I,H,ct,at,A,Bt),st.transparent===!0&&st.side===Hi&&st.forceSinglePass===!1?(st.side=ni,st.needsUpdate=!0,I.renderBufferDirect(ct,H,at,st,A,Bt),st.side=js,st.needsUpdate=!0,I.renderBufferDirect(ct,H,at,st,A,Bt),st.side=Hi):I.renderBufferDirect(ct,H,at,st,A,Bt),A.onAfterRender(I,H,ct,at,st,Bt)}function Ts(A,H,ct){H.isScene!==!0&&(H=dn);const at=ot.get(A),st=D.state.lights,Bt=D.state.shadowsArray,kt=st.state.version,Lt=Nt.getParameters(A,st.state,Bt,H,ct,D.state.lightProbeGridArray),qt=Nt.getProgramCacheKey(Lt);let Kt=at.programs;at.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,at.fog=H.fog;const oe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;at.envMap=At.get(A.envMap||at.environment,oe),at.envMapRotation=at.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Kt===void 0&&(A.addEventListener("dispose",vi),Kt=new Map,at.programs=Kt);let he=Kt.get(qt);if(he!==void 0){if(at.currentProgram===he&&at.lightsStateVersion===kt)return _o(A,Lt),he}else Lt.uniforms=Nt.getUniforms(A),W!==null&&A.isNodeMaterial&&W.build(A,ct,Lt),A.onBeforeCompile(Lt,I),he=Nt.acquireProgram(Lt,qt),Kt.set(qt,he),at.uniforms=Lt.uniforms;const Wt=at.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Wt.clippingPlanes=Xt.uniform),_o(A,Lt),at.needsLights=zl(A),at.lightsStateVersion=kt,at.needsLights&&(Wt.ambientLightColor.value=st.state.ambient,Wt.lightProbe.value=st.state.probe,Wt.sunLights.value=st.state.sun,Wt.sunLightShadows.value=st.state.sunShadow,Wt.directionalLights.value=st.state.directional,Wt.directionalLightShadows.value=st.state.directionalShadow,Wt.spotLights.value=st.state.spot,Wt.spotLightShadows.value=st.state.spotShadow,Wt.rectAreaLights.value=st.state.rectArea,Wt.ltc_1.value=st.state.rectAreaLTC1,Wt.ltc_2.value=st.state.rectAreaLTC2,Wt.pointLights.value=st.state.point,Wt.pointLightShadows.value=st.state.pointShadow,Wt.hemisphereLights.value=st.state.hemi,Wt.sunShadowMatrix.value=st.state.sunShadowMatrix,Wt.sunShadowCascade.value=st.state.sunShadowCascade,Wt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Wt.spotLightMatrix.value=st.state.spotLightMatrix,Wt.spotLightMap.value=st.state.spotLightMap,Wt.pointShadowMatrix.value=st.state.pointShadowMatrix),at.lightProbeGrid=D.state.lightProbeGridArray.length>0,at.currentProgram=he,at.uniformsList=null,he}function vo(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=wc.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function _o(A,H){const ct=ot.get(A);ct.outputColorSpace=H.outputColorSpace,ct.batching=H.batching,ct.batchingColor=H.batchingColor,ct.instancing=H.instancing,ct.instancingColor=H.instancingColor,ct.instancingMorph=H.instancingMorph,ct.skinning=H.skinning,ct.morphTargets=H.morphTargets,ct.morphNormals=H.morphNormals,ct.morphColors=H.morphColors,ct.morphTargetsCount=H.morphTargetsCount,ct.numClippingPlanes=H.numClippingPlanes,ct.numIntersection=H.numClipIntersection,ct.vertexAlphas=H.vertexAlphas,ct.vertexTangents=H.vertexTangents,ct.toneMapping=H.toneMapping}function xo(A,H){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;R.setFromMatrixPosition(H.matrixWorld);for(let ct=0,at=A.length;ct<at;ct++){const st=A[ct];if(st.texture!==null&&st.boundingBox.containsPoint(R))return st}return null}function So(A,H,ct,at,st){H.isScene!==!0&&(H=dn),pt.resetTextureUnits();const Bt=H.fog,kt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?H.environment:null,Lt=ft===null?I.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Le.workingColorSpace,qt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Kt=At.get(at.envMap||kt,qt),oe=at.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,he=!!ct.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Wt=!!ct.morphAttributes.position,be=!!ct.morphAttributes.normal,xe=!!ct.morphAttributes.color;let Ke=ca;at.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ke=I.toneMapping);const Ge=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,xn=Ge!==void 0?Ge.length:0,Ft=ot.get(at),ln=D.state.lights;if(_e===!0&&(Te===!0||A!==dt)){const Ce=A===dt&&at.id===lt;Xt.setState(at,A,Ce)}let Ue=!1;at.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ln.state.version||Ft.outputColorSpace!==Lt||st.isBatchedMesh&&Ft.batching===!1||!st.isBatchedMesh&&Ft.batching===!0||st.isBatchedMesh&&Ft.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Ft.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Ft.instancing===!1||!st.isInstancedMesh&&Ft.instancing===!0||st.isSkinnedMesh&&Ft.skinning===!1||!st.isSkinnedMesh&&Ft.skinning===!0||st.isInstancedMesh&&Ft.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Ft.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Ft.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Ft.instancingMorph===!1&&st.morphTexture!==null||Ft.envMap!==Kt||at.fog===!0&&Ft.fog!==Bt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Xt.numPlanes||Ft.numIntersection!==Xt.numIntersection)||Ft.vertexAlphas!==oe||Ft.vertexTangents!==he||Ft.morphTargets!==Wt||Ft.morphNormals!==be||Ft.morphColors!==xe||Ft.toneMapping!==Ke||Ft.morphTargetsCount!==xn||!!Ft.lightProbeGrid!=D.state.lightProbeGridArray.length>0)&&(Ue=!0):(Ue=!0,Ft.__version=at.version);let Xn=Ft.currentProgram;Ue===!0&&(Xn=Ts(at,H,st),W&&at.isNodeMaterial&&W.onUpdateProgram(at,Xn,Ft));let ai=!1,qi=!1,Se=!1;const Fe=Xn.getUniforms(),je=Ft.uniforms;if(E.useProgram(Xn.program)&&(ai=!0,qi=!0,Se=!0),at.id!==lt&&(lt=at.id,qi=!0),Ft.needsLights){const Ce=xo(D.state.lightProbeGridArray,st);Ft.lightProbeGrid!==Ce&&(Ft.lightProbeGrid=Ce,qi=!0)}if(ai||dt!==A){E.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Fe.setValue(k,"projectionMatrix",A.projectionMatrix),Fe.setValue(k,"viewMatrix",A.matrixWorldInverse);const un=Fe.map.cameraPosition;un!==void 0&&un.setValue(k,ae.setFromMatrixPosition(A.matrixWorld)),P.logarithmicDepthBuffer&&Fe.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Fe.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),dt!==A&&(dt=A,qi=!0,Se=!0)}if(Ft.needsLights&&(ln.state.sunShadowMap.length>0&&Fe.setValue(k,"sunShadowMap",ln.state.sunShadowMap,pt),ln.state.directionalShadowMap.length>0&&Fe.setValue(k,"directionalShadowMap",ln.state.directionalShadowMap,pt),ln.state.spotShadowMap.length>0&&Fe.setValue(k,"spotShadowMap",ln.state.spotShadowMap,pt),ln.state.pointShadowMap.length>0&&Fe.setValue(k,"pointShadowMap",ln.state.pointShadowMap,pt)),st.isSkinnedMesh){Fe.setOptional(k,st,"bindMatrix"),Fe.setOptional(k,st,"bindMatrixInverse");const Ce=st.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),Fe.setValue(k,"boneTexture",Ce.boneTexture,pt))}st.isBatchedMesh&&(Fe.setOptional(k,st,"batchingTexture"),Fe.setValue(k,"batchingTexture",st._matricesTexture,pt),Fe.setOptional(k,st,"batchingIdTexture"),Fe.setValue(k,"batchingIdTexture",st._indirectTexture,pt),Fe.setOptional(k,st,"batchingColorTexture"),st._colorsTexture!==null&&Fe.setValue(k,"batchingColorTexture",st._colorsTexture,pt));const si=ct.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&X.update(st,ct,Xn),(qi||Ft.receiveShadow!==st.receiveShadow)&&(Ft.receiveShadow=st.receiveShadow,Fe.setValue(k,"receiveShadow",st.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&H.environment!==null&&(je.envMapIntensity.value=H.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=yC()),qi){if(Fe.setValue(k,"toneMappingExposure",I.toneMappingExposure),Ft.needsLights&&Il(je,Se),Bt&&at.fog===!0&&$t.refreshFogUniforms(je,Bt),$t.refreshMaterialUniforms(je,at,ht,J,D.state.transmissionRenderTarget[A.id]),Ft.needsLights&&Ft.lightProbeGrid){const Ce=Ft.lightProbeGrid;je.probesSH.value=Ce.texture,je.probesMin.value.copy(Ce.boundingBox.min),je.probesMax.value.copy(Ce.boundingBox.max),je.probesResolution.value.copy(Ce.resolution)}wc.upload(k,vo(Ft),je,pt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(wc.upload(k,vo(Ft),je,pt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Fe.setValue(k,"center",st.center),Fe.setValue(k,"modelViewMatrix",st.modelViewMatrix),Fe.setValue(k,"normalMatrix",st.normalMatrix),Fe.setValue(k,"modelMatrix",st.matrixWorld),at.uniformsGroups!==void 0){const Ce=at.uniformsGroups;for(let un=0,ma=Ce.length;un<ma;un++){const Bl=Ce[un];Tt.update(Bl,Xn),Tt.bind(Bl,Xn)}}return Xn}function Il(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function zl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(A,H,ct){const at=ot.get(A);at.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),ot.get(A.texture).__webglTexture=H,ot.get(A.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ct,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const ct=ot.get(A);ct.__webglFramebuffer=H,ct.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,ct=0){ft=A,Y=H,Q=ct;let at=null,st=!1,Bt=!1;if(A){const Lt=ot.get(A);if(Lt.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(k.FRAMEBUFFER,Lt.__webglFramebuffer),Et.copy(A.viewport),Jt.copy(A.scissor),Zt=A.scissorTest,E.viewport(Et),E.scissor(Jt),E.setScissorTest(Zt),lt=-1;return}else if(Lt.__webglFramebuffer===void 0)pt.setupRenderTarget(A);else if(Lt.__hasExternalTextures)pt.rebindTextures(A,ot.get(A.texture).__webglTexture,ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const oe=A.depthTexture;if(Lt.__boundDepthTexture!==oe){if(oe!==null&&ot.has(oe)&&(A.width!==oe.image.width||A.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(A)}}const qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Bt=!0);const Kt=ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Kt[H])?at=Kt[H][ct]:at=Kt[H],st=!0):A.samples>0&&pt.useMultisampledRTT(A)===!1?at=ot.get(A).__webglMultisampledFramebuffer:Array.isArray(Kt)?at=Kt[ct]:at=Kt,Et.copy(A.viewport),Jt.copy(A.scissor),Zt=A.scissorTest}else Et.copy(vt).multiplyScalar(ht).floor(),Jt.copy(Ct).multiplyScalar(ht).floor(),Zt=Xe;if(ct!==0&&(at=nt),E.bindFramebuffer(k.FRAMEBUFFER,at)&&E.drawBuffers(A,at),E.viewport(Et),E.scissor(Jt),E.setScissorTest(Zt),st){const Lt=ot.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,Lt.__webglTexture,ct)}else if(Bt){const Lt=H;for(let qt=0;qt<A.textures.length;qt++){const Kt=ot.get(A.textures[qt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+qt,Kt.__webglTexture,ct,Lt)}}else if(A!==null&&ct!==0){const Lt=ot.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Lt.__webglTexture,ct)}lt=-1};function _i(A){const H=ot.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=P.textureFormatReadable(A.format),H.__typeReadable=P.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,ct,at,st,Bt,kt,Lt=0){if(!(A&&A.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&kt!==void 0&&(qt=qt[kt]),qt){E.bindFramebuffer(k.FRAMEBUFFER,qt);try{const Kt=A.textures[Lt],oe=Kt.format,he=Kt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Lt);const Wt=_i(Kt);if(Wt.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-at&&ct>=0&&ct<=A.height-st&&k.readPixels(H,ct,at,st,Ut.convert(oe),Ut.convert(he),Bt)}finally{const Kt=ft!==null?ot.get(ft).__webglFramebuffer:null;E.bindFramebuffer(k.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(A,H,ct,at,st,Bt,kt,Lt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&kt!==void 0&&(qt=qt[kt]),qt)if(H>=0&&H<=A.width-at&&ct>=0&&ct<=A.height-st){E.bindFramebuffer(k.FRAMEBUFFER,qt);const Kt=A.textures[Lt],oe=Kt.format,he=Kt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Lt);const Wt=_i(Kt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const be=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,be),k.bufferData(k.PIXEL_PACK_BUFFER,Bt.byteLength,k.STREAM_READ),k.readPixels(H,ct,at,st,Ut.convert(oe),Ut.convert(he),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const xe=ft!==null?ot.get(ft).__webglFramebuffer:null;E.bindFramebuffer(k.FRAMEBUFFER,xe);const Ke=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await lT(k,Ke,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,be),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Bt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(be),k.deleteSync(Ke),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,ct=0){const at=Math.pow(2,-ct),st=Math.floor(A.image.width*at),Bt=Math.floor(A.image.height*at),kt=H!==null?H.x:0,Lt=H!==null?H.y:0;pt.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,ct,0,0,kt,Lt,st,Bt),E.unbindTexture()},this.copyTextureToTexture=function(A,H,ct=null,at=null,st=0,Bt=0){let kt,Lt,qt,Kt,oe,he,Wt,be,xe;const Ke=A.isCompressedTexture?A.mipmaps[Bt]:A.image;if(ct!==null)kt=ct.max.x-ct.min.x,Lt=ct.max.y-ct.min.y,qt=ct.isBox3?ct.max.z-ct.min.z:1,Kt=ct.min.x,oe=ct.min.y,he=ct.isBox3?ct.min.z:0;else{const je=Math.pow(2,-st);kt=Math.floor(Ke.width*je),Lt=Math.floor(Ke.height*je),A.isDataArrayTexture?qt=Ke.depth:A.isData3DTexture?qt=Math.floor(Ke.depth*je):qt=1,Kt=0,oe=0,he=0}at!==null?(Wt=at.x,be=at.y,xe=at.z):(Wt=0,be=0,xe=0);const Ge=Ut.convert(H.format),xn=Ut.convert(H.type);let Ft;H.isData3DTexture?(pt.setTexture3D(H,0),Ft=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(pt.setTexture2DArray(H,0),Ft=k.TEXTURE_2D_ARRAY):(pt.setTexture2D(H,0),Ft=k.TEXTURE_2D),E.activeTexture(k.TEXTURE0),E.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),E.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),E.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);const ln=E.getParameter(k.UNPACK_ROW_LENGTH),Ue=E.getParameter(k.UNPACK_IMAGE_HEIGHT),Xn=E.getParameter(k.UNPACK_SKIP_PIXELS),ai=E.getParameter(k.UNPACK_SKIP_ROWS),qi=E.getParameter(k.UNPACK_SKIP_IMAGES);E.pixelStorei(k.UNPACK_ROW_LENGTH,Ke.width),E.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ke.height),E.pixelStorei(k.UNPACK_SKIP_PIXELS,Kt),E.pixelStorei(k.UNPACK_SKIP_ROWS,oe),E.pixelStorei(k.UNPACK_SKIP_IMAGES,he);const Se=A.isDataArrayTexture||A.isData3DTexture,Fe=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const je=ot.get(A),si=ot.get(H),Ce=ot.get(je.__renderTarget),un=ot.get(si.__renderTarget);E.bindFramebuffer(k.READ_FRAMEBUFFER,Ce.__webglFramebuffer),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let ma=0;ma<qt;ma++)Se&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ot.get(A).__webglTexture,st,he+ma),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ot.get(H).__webglTexture,Bt,xe+ma)),k.blitFramebuffer(Kt,oe,kt,Lt,Wt,be,kt,Lt,k.DEPTH_BUFFER_BIT,k.NEAREST);E.bindFramebuffer(k.READ_FRAMEBUFFER,null),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(st!==0||A.isRenderTargetTexture||ot.has(A)){const je=ot.get(A),si=ot.get(H);E.bindFramebuffer(k.READ_FRAMEBUFFER,Z),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,tt);for(let Ce=0;Ce<qt;Ce++)Se?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.__webglTexture,st,he+Ce):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,je.__webglTexture,st),Fe?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,si.__webglTexture,Bt,xe+Ce):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,si.__webglTexture,Bt),st!==0?k.blitFramebuffer(Kt,oe,kt,Lt,Wt,be,kt,Lt,k.COLOR_BUFFER_BIT,k.NEAREST):Fe?k.copyTexSubImage3D(Ft,Bt,Wt,be,xe+Ce,Kt,oe,kt,Lt):k.copyTexSubImage2D(Ft,Bt,Wt,be,Kt,oe,kt,Lt);E.bindFramebuffer(k.READ_FRAMEBUFFER,null),E.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Fe?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Ft,Bt,Wt,be,xe,kt,Lt,qt,Ge,xn,Ke.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Ft,Bt,Wt,be,xe,kt,Lt,qt,Ge,Ke.data):k.texSubImage3D(Ft,Bt,Wt,be,xe,kt,Lt,qt,Ge,xn,Ke):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Bt,Wt,be,kt,Lt,Ge,xn,Ke.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Bt,Wt,be,Ke.width,Ke.height,Ge,Ke.data):k.texSubImage2D(k.TEXTURE_2D,Bt,Wt,be,kt,Lt,Ge,xn,Ke);E.pixelStorei(k.UNPACK_ROW_LENGTH,ln),E.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ue),E.pixelStorei(k.UNPACK_SKIP_PIXELS,Xn),E.pixelStorei(k.UNPACK_SKIP_ROWS,ai),E.pixelStorei(k.UNPACK_SKIP_IMAGES,qi),Bt===0&&H.generateMipmaps&&k.generateMipmap(Ft),E.unbindTexture()},this.initRenderTarget=function(A){ot.get(A).__webglFramebuffer===void 0&&pt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pt.setTextureCube(A,0):A.isData3DTexture?pt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pt.setTexture2DArray(A,0):pt.setTexture2D(A,0),E.unbindTexture()},this.resetState=function(){Y=0,Q=0,ft=null,E.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ua}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),i.unpackColorSpace=Le._getUnpackColorSpace()}}const EC=-9.8,Ox=.55;class TC{constructor(t,i,s,l,c,h,d){re(this,"nx");re(this,"ny");re(this,"count");re(this,"pos");re(this,"prev");re(this,"inv");re(this,"ca");re(this,"cb");re(this,"rest");re(this,"stiff");re(this,"nC",0);re(this,"pins",[]);re(this,"grabbed",-1);re(this,"grab",new Float32Array(3));re(this,"ax",0);re(this,"ay",0);re(this,"az",0);this.w=t,this.h=i,this.phys=c,this.nx=s,this.ny=l;const p=s+1,m=l+1;this.count=p*m,this.pos=new Float32Array(this.count*3),this.prev=new Float32Array(this.count*3),this.inv=new Float32Array(this.count).fill(1),[this.ax,this.ay,this.az]=d;for(let w=0;w<m;w++)for(let M=0;M<p;M++){const S=w*p+M,U=M/s,B=w/l,R=w===0?h(U):null,N=(U-.5)*t,D=(R??0)-B*i;this.pos[S*3]=this.prev[S*3]=this.ax+N,this.pos[S*3+1]=this.prev[S*3+1]=this.ay+D,this.pos[S*3+2]=this.prev[S*3+2]=this.az+(Math.random()-.5)*.002,R!==null&&(this.pins.push({i:S,x:N,y:R}),this.inv[S]=0)}const x=p*m*4;this.ca=new Uint16Array(x),this.cb=new Uint16Array(x),this.rest=new Float32Array(x),this.stiff=new Float32Array(x);const v=t/s,g=i/l,y=(w,M,S,U)=>{this.ca[this.nC]=w,this.cb[this.nC]=M,this.rest[this.nC]=S,this.stiff[this.nC]=U,this.nC++},b=.04+c.bend*.9;for(let w=0;w<m;w++)for(let M=0;M<p;M++){const S=w*p+M;M+1<p&&y(S,S+1,v,c.stretch),w+1<m&&y(S,S+p,g,c.stretch),M+2<p&&y(S,S+2,v*2,b),w+2<m&&y(S,S+p*2,g*2,b)}}shift(t,i){for(let s=0;s<this.count;s++)this.pos[s*3]+=t,this.pos[s*3+1]+=i,this.prev[s*3]+=t,this.prev[s*3+1]+=i}nearest(t,i,s){let l=-1,c=1/0;for(let h=0;h<this.count;h++){const d=this.pos[h*3]-t,p=this.pos[h*3+1]-i,m=this.pos[h*3+2]-s,x=d*d+p*p+m*m;x<c&&(c=x,l=h)}return l}step(t,i,s){const{pos:l,prev:c,inv:h,phys:d}=this,p=1-d.damping,m=t*t,x=d.wind;for(let g=0;g<this.count;g++){if(h[g]===0||g===this.grabbed)continue;const y=g*3,b=l[y],w=l[y+1],M=l[y+2];let S=i.breeze*.35*Math.sin(i.t*.6+w*1.4),U=0,B=-i.breeze*(.55+.45*Math.sin(i.t*.9+b*.8+w*1.7));if(i.pointer){const O=b-i.px,T=w-i.py,L=Math.sqrt(O*O+T*T);if(L<Ox){const I=(1-L/Ox)**2,G=Math.min(14,Math.hypot(i.pvx,i.pvy));S+=i.pvx*I*3.2,U+=i.pvy*I*1.6,B-=G*I*3.4}}if(i.gustStr>0){const O=Math.exp(-((b-i.gustX)**2)/.6)*i.gustStr;B-=O*1.1,S+=O*.7}const R=b+(b-c[y])*p+S*x*m,N=w+(w-c[y+1])*p+(EC+U*x)*m,D=M+(M-c[y+2])*p+B*x*m;c[y]=b,c[y+1]=w,c[y+2]=M,l[y]=R,l[y+1]=N,l[y+2]=D}const v=this.grabbed;for(let g=0;g<d.iterations;g++){for(let y=0;y<this.nC;y++){const b=this.ca[y],w=this.cb[y],M=b===v?0:h[b],S=w===v?0:h[w],U=M+S;if(U===0)continue;const B=b*3,R=w*3,N=l[R]-l[B],D=l[R+1]-l[B+1],O=l[R+2]-l[B+2],T=Math.sqrt(N*N+D*D+O*O)||1e-6,L=(T-this.rest[y])/(T*U)*this.stiff[y];l[B]+=N*L*M,l[B+1]+=D*L*M,l[B+2]+=O*L*M,l[R]-=N*L*S,l[R+1]-=D*L*S,l[R+2]-=O*L*S}this.applyPins()}for(let g=0;g<this.count;g++)l[g*3+2]<s&&(l[g*3+2]=s)}applyPins(){const{pos:t}=this;for(const i of this.pins)t[i.i*3]=this.ax+i.x,t[i.i*3+1]=this.ay+i.y,t[i.i*3+2]=this.az;if(this.grabbed>=0){const i=this.grabbed*3;t[i]=this.grab[0],t[i+1]=this.grab[1],t[i+2]=this.grab[2]}}}const Wp={shirt:{w:1.25,h:1.4,pinFrom:.22,pinTo:.78,slope:.13,hanger:"shoulder",sleeves:!0,half:[[.5,.085],[.535,.05],[.56,.012],[.78,.018],[.93,.035],[.975,.6],[.86,.62],[.845,.2],[.8,.215],[.795,.9],[.72,.95],[.62,.985],[.5,.99]]},sweater:{w:1.25,h:1.15,pinFrom:.2,pinTo:.8,slope:.13,hanger:"shoulder",sleeves:!0,half:[[.5,.065],[.545,.055],[.572,.025],[.58,.012],[.8,.02],[.93,.04],[.97,.86],[.85,.88],[.835,.24],[.81,.25],[.815,.975],[.5,.98]]},blouse:{w:1.3,h:1.25,pinFrom:.24,pinTo:.76,slope:.12,hanger:"shoulder",sleeves:!0,half:[[.5,.09],[.55,.075],[.58,.03],[.59,.012],[.76,.018],[.94,.04],[.99,.6],[.92,.66],[.83,.64],[.84,.22],[.79,.235],[.81,.93],[.66,.955],[.5,.96]]},coat:{w:1.4,h:1.95,pinFrom:.2,pinTo:.8,slope:.14,hanger:"shoulder",sleeves:!0,half:[[.5,.33],[.53,.2],[.555,.1],[.58,.012],[.8,.02],[.94,.04],[.985,.62],[.85,.64],[.845,.2],[.81,.21],[.825,.985],[.5,.99]]},dress:{w:1.2,h:1.7,pinFrom:.32,pinTo:.68,slope:.08,hanger:"shoulder",sleeves:!1,half:[[.5,.3],[.6,.08],[.635,.01],[.675,.012],[.685,.12],[.7,.22],[.665,.4],[.8,.7],[.95,.965],[.82,.99],[.66,.975],[.5,.99]]},skirt:{w:1.15,h:1.15,pinFrom:.26,pinTo:.74,slope:0,hanger:"clip",sleeves:!1,half:[[.5,0],[.74,0],[.745,.07],[.96,.97],[.75,.99],[.5,.985]]}};function bC(o){return t=>{const i=(o.pinTo-o.pinFrom)/2,s=Math.abs(t-.5)/i;return-o.slope*(o.sleeves?s:Math.min(1,s))}}const Rn=512;function AC(o,t){const i=[...t].reverse().map(([l,c])=>[1-l,c]),s=[...t,...i];o.beginPath(),s.forEach(([l,c],h)=>h?o.lineTo(l*Rn,c*Rn):o.moveTo(l*Rn,c*Rn)),o.closePath()}function Yp(o=Rn){const t=document.createElement("canvas");return t.width=t.height=o,t}function RC(o){let t=o;return()=>((t=t*16807%2147483647)-1)/2147483646}function CC(o){const t=Yp(64),i=t.getContext("2d"),s=RC(o.length*977+13);i.fillStyle="rgb(236,236,236)",i.fillRect(0,0,64,64);const l=(c,h,d,p,m,x,v=!0)=>{i.strokeStyle=v?`rgba(0,0,0,${m})`:`rgba(255,255,255,${m})`,i.lineWidth=x,i.beginPath(),i.moveTo(c,h),i.lineTo(d,p),i.stroke()};switch(o){case"plain":for(let c=0;c<64;c+=4)l(0,c+1,64,c+1,.06+s()*.1,1+s()*1.6);for(let c=0;c<64;c+=4)l(c+1,0,c+1,64,.05+s()*.08,1+s()*1.2);for(let c=0;c<6;c++){const h=Math.floor(s()*16)*4+1,d=s()*64;l(d,h,d+6+s()*10,h,.12,2.4)}break;case"crepe":for(let c=0;c<700;c++)i.fillStyle=`rgba(0,0,0,${.03+s()*.05})`,i.fillRect(s()*64,s()*64,1,1);break;case"satin":for(let c=0;c<64;c+=2)l(0,c,64,c,.02+s()*.03,1);break;case"doubleface":for(let c=0;c<260;c++){const h=s()*64,d=s()*64,p=s()*Math.PI*2;l(h,d,h+Math.cos(p)*3,d+Math.sin(p)*3,.05+s()*.05,1)}break;case"knit":for(let c=0;c<64;c+=8)for(let h=0;h<64;h+=6)l(c+1,h,c+4,h+6,.16,2),l(c+7,h,c+4,h+6,.16,2),l(c+2,h+1,c+4,h+5,.18,1,!1);break;case"organza":for(let c=0;c<64;c+=3)l(0,c,64,c,.07,.6);for(let c=0;c<64;c+=3)l(c,0,c,64,.07,.6);break}return t}function wC(o,t,i){const s=(h,d=.28,p=2,m=[])=>{o.strokeStyle=`rgba(0,0,0,${d*i})`,o.lineWidth=p,o.setLineDash(m),o.beginPath(),h.forEach(([x,v],g)=>g?o.lineTo(x*Rn,v*Rn):o.moveTo(x*Rn,v*Rn)),o.stroke(),o.setLineDash([])},l=(h,d,p=5)=>{o.fillStyle="rgba(255,255,255,0.55)",o.beginPath(),o.arc(h*Rn,d*Rn,p,0,Math.PI*2),o.fill(),o.strokeStyle=`rgba(0,0,0,${.35*i})`,o.lineWidth=1.2,o.stroke()},c=(h,d,p,m)=>{for(let x=h;x<=d;x+=.008)s([[x,p],[x,m]],.18,1.2)};switch(t){case"shirt":s([[.485,.085],[.485,.985]]),s([[.515,.085],[.515,.985]]),[.15,.28,.41,.54,.67,.8].forEach(h=>l(.5,h)),s([[.25,.11],[.5,.125],[.75,.11]],.2,1.5,[5,4]),s([[.87,.56],[.97,.545]],.3),s([[.13,.56],[.03,.545]],.3);break;case"sweater":c(.19,.81,.9,.975),c(.84,.965,.8,.875),c(.035,.16,.8,.875),s([[.42,.03],[.5,.075],[.58,.03]],.25,4);break;case"blouse":for(let h=.3;h<=.7;h+=.05)s([[h,.12],[h,.3]],.12,1);s([[.84,.6],[.98,.58]],.25,1.5,[3,3]),s([[.16,.6],[.02,.58]],.25,1.5,[3,3]);break;case"coat":s([[.5,.33],[.5,.99]],.4,2.5),s([[.5,.33],[.43,.1],[.42,.015]],.3),s([[.5,.33],[.57,.1],[.58,.015]],.3),l(.535,.46,7),l(.535,.6,7),s([[.6,.62],[.74,.6]],.3,2.5),s([[.4,.62],[.26,.6]],.3,2.5);break;case"dress":s([[.62,.06],[.36,.4]],.32,2.5),s([[.36,.4],[.22,.97]],.22,2),s([[.33,.38],[.67,.38]],.25,1.5),s([[.33,.42],[.67,.42]],.25,1.5),s([[.66,.42],[.69,.62]],.3,6),s([[.665,.42],[.63,.58]],.3,6);break;case"skirt":s([[.26,.07],[.74,.07]],.35,2);for(let h=0;h<7;h++)s([[.3+h*.06,.1],[.12+h*.12,.98]],.06,3);break}}function NC(o,t){const i=Wp[o],s=CC(t),l=Yp(),c=l.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,Rn,Rn),c.fillStyle="#fff",c.lineJoin="round",AC(c,i.half),c.fill();const h=d=>{const p=Yp(),m=p.getContext("2d");return m.fillStyle=m.createPattern(s,"repeat"),m.fillRect(0,0,Rn,Rn),m.lineCap="round",m.lineJoin="round",wC(m,o,d),p};return{color:h(1),bump:h(1.6),alpha:l,alphaData:c.getImageData(0,0,Rn,Rn).data}}const tp=Rn,DC=20,UC=28,Px=1.55,Ix=.75,Fi=.16,zx=-.55,RS="#a8844f";function LC(o,t){const i=o.fabric,s=new Xd(t.color);s.colorSpace=ei,s.anisotropy=4;const l=new Xd(t.bump),c=new Xd(t.alpha),h=new Ee(o.color),d=h.clone().lerp(new Ee("#ffffff"),.45),p=new vb({color:h,map:s,bumpMap:l,alphaMap:c,alphaTest:.5,side:Hi,roughness:.9,sheen:.4,sheenColor:d,sheenRoughness:.6});switch(i.weave){case"crepe":Object.assign(p,{roughness:.48,sheen:1,sheenRoughness:.3,bumpScale:.6,anisotropy:.4});break;case"satin":Object.assign(p,{roughness:.26,sheen:.7,sheenRoughness:.25,bumpScale:.3,anisotropy:.75});break;case"plain":Object.assign(p,{roughness:.92,sheen:.25,bumpScale:2.2});break;case"doubleface":Object.assign(p,{roughness:1,sheen:.9,sheenRoughness:.9,bumpScale:1.2});break;case"knit":Object.assign(p,{roughness:.95,sheen:.6,sheenRoughness:.8,bumpScale:3});break;case"organza":Object.assign(p,{roughness:.4,sheen:.8,sheenRoughness:.3,bumpScale:.6,transparent:!0,opacity:.58,depthWrite:!1,alphaTest:.3});break}return p}function OC(o){const t=o.nx+1,i=o.ny+1,s=new gi;s.setAttribute("position",new ki(o.pos,3).setUsage(sT));const l=new Float32Array(t*i*2);for(let h=0;h<i;h++)for(let d=0;d<t;d++){const p=h*t+d;l[p*2]=d/o.nx,l[p*2+1]=1-h/o.ny}s.setAttribute("uv",new ki(l,2));const c=[];for(let h=0;h<o.ny;h++)for(let d=0;d<o.nx;d++){const p=h*t+d;c.push(p,p+t,p+1,p+1,p+t,p+t+1)}return s.setIndex(c),s.computeVertexNormals(),s}function PC(o){const t=new _l,i=new Pc({color:RS,metalness:.9,roughness:.35}),s=new Vn(new cm(.045,.008,8,24,Math.PI*1.3),i);s.rotation.z=-Math.PI*.15,s.position.set(0,0,0),t.add(s);const l=new Vn(new Bc(.008,.008,Fi-.04,8),i);l.position.y=-.12/2-.04,t.add(l);const c=(o.pinTo-o.pinFrom)/2*o.w+.03,h=o.hanger==="clip"?[new q(-c,-Fi,.01),new q(c,-Fi,.01)]:[new q(-c,-Fi-o.slope-.01,.01),new q(0,-Fi+.005,.01),new q(c,-Fi-o.slope-.01,.01)],d=new Vn(new fm(new dS(h,!1,"catmullrom",.1),24,.012,8),i);if(t.add(d),o.hanger==="clip")for(const p of[-1,1]){const m=new Vn(new ho(.05,.07,.03),i);m.position.set(p*(c-.04),-Fi-.02,.02),t.add(m)}return t.traverse(p=>p.castShadow=!0),t}class IC{constructor(t,i){re(this,"renderer");re(this,"scene",new HT);re(this,"camera",new wi(26,1,.1,100));re(this,"items",[]);re(this,"rails",[]);re(this,"key");re(this,"wall");re(this,"raf",0);re(this,"running",!0);re(this,"visible",!0);re(this,"t",0);re(this,"last",performance.now());re(this,"acc",0);re(this,"env",{t:0,breeze:.35,px:0,py:0,pvx:0,pvy:0,pointer:!1,gustX:0,gustStr:0});re(this,"gust",{active:!1,x:0,to:0});re(this,"ray",new Tb);re(this,"ndc",new ee);re(this,"plane",new Oa(new q(0,0,1),0));re(this,"lastPointer",null);re(this,"drag",null);re(this,"hoverId",null);re(this,"ro");re(this,"io");re(this,"width",1);re(this,"height",1);re(this,"canvas");re(this,"opts");re(this,"onMove",t=>{var l,c;const i=this.toWorld(t),s=performance.now();if(i){if(this.lastPointer){const h=Math.max(.008,(s-this.lastPointer.t)/1e3),d=.35;this.env.pvx=this.env.pvx*(1-d)+(i.x-this.lastPointer.x)/h*d,this.env.pvy=this.env.pvy*(1-d)+(i.y-this.lastPointer.y)/h*d}this.lastPointer={x:i.x,y:i.y,t:s},this.env.px=i.x,this.env.py=i.y,this.env.pointer=!0}if(this.drag){const h=this.drag.item.cloth,d=this.toWorld(t,h.grab[2]);d&&(h.grab[0]=d.x,h.grab[1]=d.y),Math.hypot(t.clientX-this.drag.startX,t.clientY-this.drag.startY)>6&&(this.drag.moved=!0);return}if(t.pointerType==="mouse"){const h=this.pick(t),d=h?h.item.g.id:null;d!==this.hoverId&&(this.hoverId=d,this.canvas.style.cursor=d?"grab":"default",(c=(l=this.opts).onHover)==null||c.call(l,d))}});re(this,"onDown",t=>{const i=this.pick(t);if(!i)return;const s=i.item.cloth,l=s.nearest(i.point.x,i.point.y,i.point.z);t.pointerType!=="touch"&&(s.grabbed=l,s.grab.set([s.pos[l*3],s.pos[l*3+1],s.pos[l*3+2]]),this.canvas.setPointerCapture(t.pointerId),this.canvas.style.cursor="grabbing"),this.drag={item:i.item,startX:t.clientX,startY:t.clientY,t:performance.now(),moved:!1}});re(this,"onUp",t=>{var s,l;if(!this.drag)return;const i=this.drag;i.item.cloth.grabbed=-1,this.drag=null,this.canvas.style.cursor=this.hoverId?"grab":"default",!i.moved&&performance.now()-i.t<400&&((l=(s=this.opts).onSelect)==null||l.call(s,i.item.g.id)),this.canvas.hasPointerCapture(t.pointerId)&&this.canvas.releasePointerCapture(t.pointerId)});re(this,"onLeave",()=>{var t,i;this.env.pointer=!1,this.lastPointer=null,this.hoverId&&(this.hoverId=null,(i=(t=this.opts).onHover)==null||i.call(t,null))});re(this,"frame",t=>{var c,h;this.raf=requestAnimationFrame(this.frame);const i=Math.min(.05,(t-this.last)/1e3);if(this.last=t,!this.running||!this.visible)return;this.t+=i,this.env.t=this.t,this.env.pvx*=.88,this.env.pvy*=.88,this.gust.active&&(this.gust.x+=i*4.2,this.env.gustX=this.gust.x,this.env.gustStr=this.opts.reduced?1.2:2.6,this.gust.x>this.gust.to&&(this.gust.active=!1,this.env.gustStr=0));for(const d of this.items){const p=(d.tx-d.x)*40-d.vx*11;d.vx+=p*i,d.x+=d.vx*i,d.y+=(d.ty-d.y)*Math.min(1,i*8),this.moveCloth(d),d.hanger.position.set(d.x,d.y,d.z);const m=d.dim?.2:1;d.fade+=(m-d.fade)*Math.min(1,i*6);const x=d.g.fabric.sheer?.58:1,v=d.fade*x;d.mat.alphaTest=(d.g.fabric.sheer?.3:.5)*Math.min(1,v),d.mesh.castShadow=d.fade>.6;const g=v<.999;d.mat.transparent!==g&&(d.mat.transparent=g,d.mat.needsUpdate=!0),d.mat.opacity=v,d.mat.depthWrite=v>.95}const s=1/60;for(this.acc=Math.min(this.acc+i,s*3);this.acc>=s;){for(const d of this.items)d.cloth.step(s,this.env,zx+.05);this.acc-=s}const l=new q;for(const d of this.items){const p=d.mesh.geometry;p.attributes.position.needsUpdate=!0,p.computeVertexNormals();const m=(h=(c=this.opts).label)==null?void 0:h.call(c,d.g.id);if(m){l.set(d.x,d.labelY,0).project(this.camera);const x=(l.x*.5+.5)*this.width,v=(-l.y*.5+.5)*this.height;m.style.transform=`translate(${x.toFixed(1)}px, ${v.toFixed(1)}px) translate(-50%, 0)`}}this.renderer.render(this.scene,this.camera)});this.canvas=t,this.opts=i,this.renderer=new MC({canvas:t,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=ei,this.renderer.toneMapping=Kp,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Sl,this.env.breeze=i.reduced?0:.35,this.scene.add(new xb("#fff6ea","#b4a691",1.1)),this.key=new ox("#fff1dc",2.4),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.radius=6,this.key.shadow.bias=-4e-4,this.key.shadow.intensity=.6,this.scene.add(this.key,this.key.target);const s=new ox("#e6edf5",.55);s.position.set(6,1,4),this.scene.add(s),this.wall=new Vn(new Ol(60,30),new Pc({color:"#ddd5c9",roughness:1})),this.wall.position.z=zx-.05,this.wall.receiveShadow=!0,this.scene.add(this.wall),i.garments.forEach((l,c)=>this.addItem(l,c)),this.layout(i.order??i.garments.map(l=>l.id),new Set,!0),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.io=new IntersectionObserver(([l])=>this.visible=l.isIntersecting),this.io.observe(t),this.resize(),this.bind(),this.raf=requestAnimationFrame(this.frame)}addItem(t,i){const s=Wp[t.silhouette],l=NC(t.silhouette,t.fabric.weave),c=(i%2?1:-1)*.03,h=new TC(s.w,s.h,DC,UC,yE(t.fabric),bC(s),[0,-Fi,c]),d=LC(t,l),p=new Vn(OC(h),d);p.castShadow=!0,p.receiveShadow=!0,p.frustumCulled=!1,p.customDepthMaterial=new gS({depthPacking:KE,alphaMap:d.alphaMap,alphaTest:.5,side:Hi}),p.userData.id=t.id;const m=PC(s);this.scene.add(p,m),this.items.push({g:t,cut:s,cloth:h,mesh:p,mat:d,hanger:m,alphaData:l.alphaData,x:0,y:0,vx:0,tx:0,ty:0,dim:!1,fade:1,z:c,labelY:0})}layout(t,i,s=!1){const l=this.width/this.height||2,c=t.length,h=this.opts.large||c<=3||l>=1.3?c:l>=.8?3:2,d=Math.ceil(c/h),p=R=>{const N=t.slice(R*h,R*h+h);return Math.max(...N.map(D=>Wp[this.items.find(O=>O.g.id===D).g.silhouette].h))+Fi+Ix};let m=0;const x=[],v=[];for(let R=0;R<d;R++)x.push(m),v.push(m-(p(R)-Ix)*1.1-.04),m-=p(R);const g=-m,y=h*Px;t.forEach((R,N)=>{const D=this.items.find(I=>I.g.id===R),O=Math.floor(N/h),T=N%h,L=Math.min(h,c-O*h);D.tx=(T-(L-1)/2)*Px,D.ty=x[O],D.labelY=v[O],D.dim=i.has(R),s&&(D.x=D.tx,D.y=D.ty,this.moveCloth(D,!0))}),this.rails.forEach(R=>this.scene.remove(R)),this.rails=x.map(R=>{const N=new Vn(new Bc(.018,.018,y+.4,16),new Pc({color:RS,metalness:.9,roughness:.3}));return N.rotation.z=Math.PI/2,N.position.set(0,R+.02,0),N.castShadow=!0,this.scene.add(N),N});const b=-g/2+.12,w=AT.degToRad(this.camera.fov),M=(g+.3)/(2*Math.tan(w/2)),S=(y+.3)/(2*Math.tan(w/2)*l),U=Math.max(M,S);this.camera.position.set(0,b,U),this.camera.lookAt(0,b,0),this.camera.updateProjectionMatrix(),this.key.position.set(-2.5,b+4,5),this.key.target.position.set(0,b,0);const B=this.key.shadow.camera;B.left=-y/2-1,B.right=y/2+1,B.top=g/2+2,B.bottom=-g/2-2,B.near=.5,B.far=20,B.updateProjectionMatrix(),this.wall.position.y=b}gustNow(){const t=this.items.map(i=>i.x);this.gust={active:!0,x:Math.min(...t)-2,to:Math.max(...t)+2}}setPaused(t){this.running=!t}moveCloth(t,i=!1){const s=t.x-t.cloth.ax,l=t.y-Fi-t.cloth.ay;t.cloth.ax=t.x,t.cloth.ay=t.y-Fi,t.cloth.az=t.z,i&&t.cloth.shift(s,l)}resize(){const t=this.canvas.getBoundingClientRect();if(!t.width||!t.height)return;this.width=t.width,this.height=t.height,this.renderer.setSize(t.width,t.height,!1),this.camera.aspect=t.width/t.height;const i=[...this.items].sort((s,l)=>l.ty-s.ty||s.tx-l.tx).map(s=>s.g.id);this.layout(i,new Set(this.items.filter(s=>s.dim).map(s=>s.g.id)),!0)}toWorld(t,i=0){const s=this.canvas.getBoundingClientRect();this.ndc.set((t.clientX-s.left)/s.width*2-1,-((t.clientY-s.top)/s.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera),this.plane.constant=-i;const l=new q;return this.ray.ray.intersectPlane(this.plane,l)?l:null}pick(t){this.toWorld(t);const i=this.items.filter(l=>!l.dim).map(l=>l.mesh);i.forEach(l=>l.geometry.computeBoundingSphere());const s=this.ray.intersectObjects(i,!1);for(const l of s){if(!l.uv)continue;const c=this.items.find(p=>p.mesh===l.object),h=Math.floor(l.uv.x*(tp-1)),d=Math.floor((1-l.uv.y)*(tp-1));if(c.alphaData[(d*tp+h)*4]>128)return{item:c,point:l.point}}return null}bind(){this.canvas.addEventListener("pointermove",this.onMove),this.canvas.addEventListener("pointerdown",this.onDown),this.canvas.addEventListener("pointerup",this.onUp),this.canvas.addEventListener("pointercancel",this.onUp),this.canvas.addEventListener("pointerleave",this.onLeave)}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),this.io.disconnect(),this.canvas.removeEventListener("pointermove",this.onMove),this.canvas.removeEventListener("pointerdown",this.onDown),this.canvas.removeEventListener("pointerup",this.onUp),this.canvas.removeEventListener("pointercancel",this.onUp),this.canvas.removeEventListener("pointerleave",this.onLeave),this.scene.traverse(t=>{const i=t;i.geometry&&i.geometry.dispose();const s=i.material;s&&(Object.values(s).forEach(l=>l instanceof In&&l.dispose()),s.dispose())}),this.renderer.dispose()}}const CS=Pe.forwardRef(function({garments:t,order:i,dimmed:s,reduced:l,large:c,paused:h,className:d,labels:p,onSelect:m,onHover:x,onFail:v,autoGust:g},y){const b=Pe.useRef(null),w=Pe.useRef(null),M=Pe.useRef({onSelect:m,onHover:x});return M.current={onSelect:m,onHover:x},Pe.useEffect(()=>{let S;try{S=new IC(b.current,{garments:t,order:i,reduced:l,large:c,onSelect:B=>{var R,N;return(N=(R=M.current).onSelect)==null?void 0:N.call(R,B)},onHover:B=>{var R,N;return(N=(R=M.current).onHover)==null?void 0:N.call(R,B)},label:B=>p==null?void 0:p.current.get(B)})}catch{v==null||v();return}w.current=S;const U=g&&!l?window.setTimeout(()=>S.gustNow(),900):0;return()=>{window.clearTimeout(U),S.dispose(),w.current=null}},[t.map(S=>S.id).join(","),l,c]),Pe.useEffect(()=>{var S;(S=w.current)==null||S.layout(i,s)},[i.join(","),[...s].join(",")]),Pe.useEffect(()=>{var S;(S=w.current)==null||S.setPaused(!!h)},[h]),Pe.useImperativeHandle(y,()=>({gust:()=>{var S;return(S=w.current)==null?void 0:S.gustNow()}}),[]),_t.jsx("canvas",{ref:b,className:d,"aria-hidden":"true"})}),zC=["XS","S","M","L","XL"];function Bx(o){const[t,i]=Pe.useState(()=>window.matchMedia(o).matches);return Pe.useEffect(()=>{const s=window.matchMedia(o),l=()=>i(s.matches);return s.addEventListener("change",l),()=>s.removeEventListener("change",l)},[o]),t}const Fx=(o,t)=>t==="all"?!0:t==="sheer"?o.fabric.sheer:EE(o.fabric.gsm)===t,BC={drape:(o,t)=>t.fabric.drape-o.fabric.drape,weight:(o,t)=>o.fabric.gsm-t.fabric.gsm,price:(o,t)=>o.price-t.price};function ep({label:o,value:t,ends:i}){return _t.jsxs("div",{className:"meter",children:[_t.jsx("div",{className:"meter-head",children:_t.jsx("span",{children:o})}),_t.jsx("div",{className:"meter-track",role:"img","aria-label":`${o}: ${Math.round(t*100)} / 100`,children:_t.jsx("i",{style:{left:`${t*100}%`}})}),_t.jsxs("div",{className:"meter-ends",children:[_t.jsx("span",{children:i[0]}),_t.jsx("span",{children:i[1]})]})]})}function FC({g:o,c:t,lang:i,reduced:s,eur:l,onClose:c,onAdd:h}){const[d,p]=Pe.useState("M"),[m,x]=Pe.useState(null),[v,g]=Pe.useState(!1),y=Pe.useRef(null),b=Pe.useRef(new Map),w=Pe.useRef(null),M=Pe.useMemo(()=>[o,...Ss.filter(U=>U.id===m)],[o,m]),S=ME(o.fabric);return Pe.useEffect(()=>{var U;return(U=w.current)==null?void 0:U.focus()},[]),_t.jsxs("div",{className:"drawer-wrap",role:"dialog","aria-modal":"true","aria-labelledby":"detail-title",children:[_t.jsx("div",{className:"scrim",onClick:c}),_t.jsxs("section",{className:"detail",children:[_t.jsxs("div",{className:"detail-stage",children:[_t.jsx(CS,{ref:y,garments:M,order:M.map(U=>U.id),dimmed:new Set,reduced:s,large:!0,autoGust:!0,labels:b,className:"stage-canvas"},M.map(U=>U.id).join("+")),M.length>1&&_t.jsx("div",{className:"labels",children:M.map(U=>_t.jsx("span",{className:"mini-label",ref:B=>{B?b.current.set(U.id,B):b.current.delete(U.id)},children:U.fabric.name[i]},U.id))}),_t.jsxs("button",{className:"gust-btn",onClick:()=>{var U;return(U=y.current)==null?void 0:U.gust()},children:[_t.jsx("span",{"aria-hidden":"true",children:"≋"})," ",t.gust]})]}),_t.jsxs("div",{className:"detail-info",children:[_t.jsx("button",{ref:w,className:"close",onClick:c,"aria-label":t.close,children:"×"}),_t.jsx("p",{className:"eyebrow",children:o.fabric.name[i]}),_t.jsx("h2",{id:"detail-title",children:o.name[i]}),_t.jsx("p",{className:"price",children:l(o.price)}),_t.jsx("p",{className:"note",children:o.note[i]}),_t.jsxs("div",{className:"meters",children:[_t.jsx(ep,{label:t.meters.weight,value:S.weight,ends:t.meterEnds.weight}),_t.jsx(ep,{label:t.meters.drape,value:S.drape,ends:t.meterEnds.drape}),_t.jsx(ep,{label:t.meters.air,value:S.air,ends:t.meterEnds.air})]}),_t.jsxs("dl",{className:"spec",children:[_t.jsxs("div",{children:[_t.jsx("dt",{children:t.gsm}),_t.jsxs("dd",{children:[o.fabric.gsm," g/m²"]})]}),_t.jsxs("div",{children:[_t.jsx("dt",{children:t.composition}),_t.jsx("dd",{children:o.fabric.composition[i]})]}),_t.jsxs("div",{children:[_t.jsx("dt",{children:t.origin}),_t.jsx("dd",{children:o.fabric.origin[i]})]}),_t.jsxs("div",{children:[_t.jsx("dt",{children:t.care}),_t.jsx("dd",{children:o.fabric.care[i]})]})]}),_t.jsxs("fieldset",{className:"compare",children:[_t.jsx("legend",{children:t.compare}),_t.jsxs("div",{className:"chips",children:[_t.jsx("button",{"aria-pressed":m===null,onClick:()=>x(null),children:t.compareNone}),Ss.filter(U=>U.id!==o.id).map(U=>_t.jsx("button",{"aria-pressed":m===U.id,onClick:()=>x(U.id),children:U.fabric.name[i]},U.id))]})]}),_t.jsxs("fieldset",{className:"sizes",children:[_t.jsx("legend",{children:t.size}),_t.jsx("div",{className:"size-row",children:zC.map(U=>_t.jsx("button",{"aria-pressed":d===U,onClick:()=>p(U),children:U},U))})]}),_t.jsx("button",{className:"primary",onClick:()=>{h(d),g(!0),window.setTimeout(()=>g(!1),1400)},children:v?`✓ ${t.added}`:`${t.add} · ${l(o.price)}`})]})]})]})}function HC({lines:o,c:t,lang:i,eur:s,onClose:l,onRemove:c}){const h=Pe.useRef(null);Pe.useEffect(()=>{var p;return(p=h.current)==null?void 0:p.focus()},[]);const d=o.reduce((p,m)=>p+Ss.find(x=>x.id===m.id).price,0);return _t.jsxs("div",{className:"drawer-wrap",role:"dialog","aria-modal":"true","aria-labelledby":"bag-title",children:[_t.jsx("div",{className:"scrim",onClick:l}),_t.jsxs("section",{className:"bag",children:[_t.jsxs("div",{className:"bag-head",children:[_t.jsx("h2",{id:"bag-title",children:t.bagTitle}),_t.jsx("button",{ref:h,className:"close",onClick:l,"aria-label":t.close,children:"×"})]}),o.length===0?_t.jsx("p",{className:"empty",children:t.bagEmpty}):_t.jsxs(_t.Fragment,{children:[_t.jsx("ul",{children:o.map((p,m)=>{const x=Ss.find(v=>v.id===p.id);return _t.jsxs("li",{children:[_t.jsx("span",{className:"swatch",style:{background:x.color},"aria-hidden":"true"}),_t.jsxs("div",{children:[_t.jsx("strong",{children:x.name[i]}),_t.jsxs("span",{children:[x.fabric.name[i]," · ",p.size]})]}),_t.jsx("span",{className:"num",children:s(x.price)}),_t.jsx("button",{className:"link",onClick:()=>c(m),children:t.remove})]},m)})}),_t.jsxs("div",{className:"bag-total",children:[_t.jsx("span",{children:t.total}),_t.jsx("strong",{className:"num",children:s(d)})]}),_t.jsx("button",{className:"primary",disabled:!0,children:t.checkout}),_t.jsx("p",{className:"fine",children:t.checkoutNote})]})]})]})}function GC(){const[o,t]=Pe.useState(()=>{var I;return(I=navigator.language)!=null&&I.startsWith("es")?"es":"en"}),[i,s]=Pe.useState("drape"),[l,c]=Pe.useState("all"),[h,d]=Pe.useState(null),[p,m]=Pe.useState(!1),[x,v]=Pe.useState([]),[g,y]=Pe.useState(null),[b,w]=Pe.useState(!1),M=Bx("(prefers-reduced-motion: reduce)"),S=Bx("(pointer: coarse)"),U=Pe.useRef(null),B=Pe.useRef(new Map),R=SE[o],N=I=>new Intl.NumberFormat(R.locale,{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(I),{order:D,dimmed:O}=Pe.useMemo(()=>{const I=[...Ss].sort(BC[i]),G=I.filter(nt=>Fx(nt,l)),W=I.filter(nt=>!Fx(nt,l));return{order:[...G,...W].map(nt=>nt.id),dimmed:new Set(W.map(nt=>nt.id))}},[i,l]),T=h!==null||p;Pe.useEffect(()=>{document.documentElement.lang=o},[o]),Pe.useEffect(()=>{document.body.style.overflow=T?"hidden":"";const I=G=>{G.key==="Escape"&&(d(null),m(!1))};return window.addEventListener("keydown",I),()=>window.removeEventListener("keydown",I)},[T]);const L=Ss.find(I=>I.id===h);return _t.jsxs(_t.Fragment,{children:[_t.jsxs("header",{className:"top",inert:T,children:[_t.jsx("a",{className:"wordmark",href:"#top",children:"MUSE"}),_t.jsxs("nav",{"aria-label":"Main",children:[_t.jsx("a",{href:"#rail",children:R.nav.pieces}),_t.jsx("a",{href:"#fabrics",children:R.nav.fabrics})]}),_t.jsxs("div",{className:"top-right",children:[_t.jsx("div",{className:"lang",role:"group","aria-label":"Language",children:["es","en"].map(I=>_t.jsx("button",{"aria-pressed":o===I,onClick:()=>t(I),children:I.toUpperCase()},I))}),_t.jsxs("button",{className:"bag-btn",onClick:()=>m(!0),children:[R.bag," ",_t.jsxs("span",{className:"num",children:["(",x.length,")"]})]})]})]}),_t.jsxs("main",{id:"top",inert:T,children:[_t.jsxs("section",{className:"hero",children:[_t.jsx("p",{className:"eyebrow",children:R.kicker}),_t.jsx("h1",{children:R.title}),_t.jsx("p",{className:"lede",children:S?R.ledeTouch:R.lede})]}),_t.jsxs("section",{className:"controls","aria-label":`${R.sort} · ${R.filter}`,children:[_t.jsxs("div",{className:"control",children:[_t.jsx("span",{className:"control-label",children:R.sort}),_t.jsx("div",{className:"chips",children:Object.keys(R.sorts).map(I=>_t.jsx("button",{"aria-pressed":i===I,onClick:()=>s(I),children:R.sorts[I]},I))})]}),_t.jsxs("div",{className:"control",children:[_t.jsx("span",{className:"control-label",children:R.filter}),_t.jsx("div",{className:"chips",children:Object.keys(R.filters).map(I=>_t.jsx("button",{"aria-pressed":l===I,onClick:()=>c(I),children:R.filters[I]},I))})]}),!b&&_t.jsxs("button",{className:"gust-btn",onClick:()=>{var I;return(I=U.current)==null?void 0:I.gust()},children:[_t.jsx("span",{"aria-hidden":"true",children:"≋"})," ",R.gust]})]}),_t.jsxs("section",{id:"rail",className:`rail ${b?"no-gl":""}`,children:[b?_t.jsx("p",{className:"fine",children:R.noGL}):_t.jsx(CS,{ref:U,garments:Ss,order:D,dimmed:O,reduced:M,paused:T,autoGust:!0,labels:B,onSelect:d,onHover:y,onFail:()=>w(!0),className:"stage-canvas"}),_t.jsx("ul",{className:"labels",children:D.map(I=>{const G=Ss.find(W=>W.id===I);return _t.jsx("li",{ref:W=>{W?B.current.set(I,W):B.current.delete(I)},className:`label ${O.has(I)?"dim":""} ${g===I?"hover":""}`,children:_t.jsxs("button",{onClick:()=>d(I),tabIndex:O.has(I)?-1:0,children:[_t.jsx("strong",{children:G.name[o]}),_t.jsxs("span",{children:[G.fabric.name[o]," · ",_t.jsxs("span",{className:"num",children:[G.fabric.gsm," g/m²"]})]}),_t.jsx("span",{className:"num price-tag",children:N(G.price)})]})},I)})})]}),!b&&_t.jsx("p",{className:"rail-hint",children:R.hint}),_t.jsxs("section",{id:"fabrics",className:"legend",children:[_t.jsx("h2",{children:R.legendTitle}),_t.jsx("ol",{children:R.legend.map(([I,G],W)=>_t.jsxs("li",{children:[_t.jsxs("span",{className:"num idx",children:["0",W+1]}),_t.jsx("h3",{children:I}),_t.jsx("p",{children:G})]},I))})]})]}),_t.jsxs("footer",{className:"foot",inert:T,children:[_t.jsx("span",{className:"wordmark small",children:"MUSE"}),_t.jsx("p",{children:R.footer})]}),L&&_t.jsx(FC,{g:L,c:R,lang:o,reduced:M,eur:N,onClose:()=>d(null),onAdd:I=>v(G=>[...G,{id:L.id,size:I}])},L.id),p&&_t.jsx(HC,{lines:x,c:R,lang:o,eur:N,onClose:()=>m(!1),onRemove:I=>v(G=>G.filter((W,nt)=>nt!==I))})]})}xE.createRoot(document.getElementById("root")).render(_t.jsx(Pe.StrictMode,{children:_t.jsx(GC,{})}));
