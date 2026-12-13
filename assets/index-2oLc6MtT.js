var lE=Object.defineProperty;var cE=(o,t,i)=>t in o?lE(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i;var se=(o,t,i)=>cE(o,typeof t!="symbol"?t+"":t,i);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var md={exports:{}},ul={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y_;function uE(){if(y_)return ul;y_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return ul.Fragment=t,ul.jsx=i,ul.jsxs=i,ul}var M_;function fE(){return M_||(M_=1,md.exports=uE()),md.exports}var _t=fE(),gd={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E_;function hE(){if(E_)return ce;E_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),y=Symbol.iterator;function T(H){return H===null||typeof H!="object"?null:(H=y&&H[y]||H["@@iterator"],typeof H=="function"?H:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function D(H,mt,Rt){this.props=H,this.context=mt,this.refs=S,this.updater=Rt||w}D.prototype.isReactComponent={},D.prototype.setState=function(H,mt){if(typeof H!="object"&&typeof H!="function"&&H!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,H,mt,"setState")},D.prototype.forceUpdate=function(H){this.updater.enqueueForceUpdate(this,H,"forceUpdate")};function B(){}B.prototype=D.prototype;function C(H,mt,Rt){this.props=H,this.context=mt,this.refs=S,this.updater=Rt||w}var U=C.prototype=new B;U.constructor=C,M(U,D.prototype),U.isPureReactComponent=!0;var L=Array.isArray;function O(){}var b={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function P(H,mt,Rt){var J=Rt.ref;return{$$typeof:o,type:H,key:mt,ref:J!==void 0?J:null,props:Rt}}function F(H,mt){return P(H.type,mt,H.props)}function X(H){return typeof H=="object"&&H!==null&&H.$$typeof===o}function nt(H){var mt={"=":"=0",":":"=2"};return"$"+H.replace(/[=:]/g,function(Rt){return mt[Rt]})}var Y=/\/+/g;function tt(H,mt){return typeof H=="object"&&H!==null&&H.key!=null?nt(""+H.key):mt.toString(36)}function q(H){switch(H.status){case"fulfilled":return H.value;case"rejected":throw H.reason;default:switch(typeof H.status=="string"?H.then(O,O):(H.status="pending",H.then(function(mt){H.status==="pending"&&(H.status="fulfilled",H.value=mt)},function(mt){H.status==="pending"&&(H.status="rejected",H.reason=mt)})),H.status){case"fulfilled":return H.value;case"rejected":throw H.reason}}throw H}function Q(H,mt,Rt,J,ht){var Tt=typeof H;(Tt==="undefined"||Tt==="boolean")&&(H=null);var zt=!1;if(H===null)zt=!0;else switch(Tt){case"bigint":case"string":case"number":zt=!0;break;case"object":switch(H.$$typeof){case o:case t:zt=!0;break;case _:return zt=H._init,Q(zt(H._payload),mt,Rt,J,ht)}}if(zt)return ht=ht(H),zt=J===""?"."+tt(H,0):J,L(ht)?(Rt="",zt!=null&&(Rt=zt.replace(Y,"$&/")+"/"),Q(ht,mt,Rt,"",function(Xe){return Xe})):ht!=null&&(X(ht)&&(ht=F(ht,Rt+(ht.key==null||H&&H.key===ht.key?"":(""+ht.key).replace(Y,"$&/")+"/")+zt)),mt.push(ht)),1;zt=0;var vt=J===""?".":J+":";if(L(H))for(var Ct=0;Ct<H.length;Ct++)J=H[Ct],Tt=vt+tt(J,Ct),zt+=Q(J,mt,Rt,Tt,ht);else if(Ct=T(H),typeof Ct=="function")for(H=Ct.call(H),Ct=0;!(J=H.next()).done;)J=J.value,Tt=vt+tt(J,Ct++),zt+=Q(J,mt,Rt,Tt,ht);else if(Tt==="object"){if(typeof H.then=="function")return Q(q(H),mt,Rt,J,ht);throw mt=String(H),Error("Objects are not valid as a React child (found: "+(mt==="[object Object]"?"object with keys {"+Object.keys(H).join(", ")+"}":mt)+"). If you meant to render a collection of children, use an array instead.")}return zt}function ft(H,mt,Rt){if(H==null)return H;var J=[],ht=0;return Q(H,J,"","",function(Tt){return mt.call(Rt,Tt,ht++)}),J}function lt(H){if(H._status===-1){var mt=H._result,Rt=mt();Rt.then(function(J){(H._status===0||H._status===-1)&&(H._status=1,H._result=J,Rt.status===void 0&&(Rt.status="fulfilled",Rt.value=J))},function(J){(H._status===0||H._status===-1)&&(H._status=2,H._result=J,Rt.status===void 0&&(Rt.status="rejected",Rt.reason=J))}),H._status===-1&&(H._status=0,H._result=Rt)}if(H._status===1)return H._result.default;throw H._result}var dt=typeof reportError=="function"?reportError:function(H){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var mt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof H=="object"&&H!==null&&typeof H.message=="string"?String(H.message):String(H),error:H});if(!window.dispatchEvent(mt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",H);return}console.error(H)};function Et(H){var mt=b.T,Rt={};Rt.types=mt!==null?mt.types:null,b.T=Rt;try{var J=H(),ht=b.S;ht!==null&&ht(Rt,J),typeof J=="object"&&J!==null&&typeof J.then=="function"&&J.then(O,dt)}catch(Tt){dt(Tt)}finally{mt!==null&&Rt.types!==null&&(mt.types=Rt.types),b.T=mt}}function Jt(H){var mt=b.T;if(mt!==null){var Rt=mt.types;Rt===null?mt.types=[H]:Rt.indexOf(H)===-1&&Rt.push(H)}else Et(Jt.bind(null,H))}var Zt={map:ft,forEach:function(H,mt,Rt){ft(H,function(){mt.apply(this,arguments)},Rt)},count:function(H){var mt=0;return ft(H,function(){mt++}),mt},toArray:function(H){return ft(H,function(mt){return mt})||[]},only:function(H){if(!X(H))throw Error("React.Children.only expected to receive a single React element child.");return H}};return ce.Activity=g,ce.Children=Zt,ce.Component=D,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=C,ce.StrictMode=s,ce.Suspense=p,ce.ViewTransition=v,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=b,ce.__COMPILER_RUNTIME={__proto__:null,c:function(H){return b.H.useMemoCache(H)}},ce.addTransitionType=Jt,ce.cache=function(H){return function(){return H.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(H,mt,Rt){if(H==null)throw Error("The argument must be a React element, but you passed "+H+".");var J=M({},H.props),ht=H.key;if(mt!=null)for(Tt in mt.key!==void 0&&(ht=""+mt.key),mt)!N.call(mt,Tt)||Tt==="key"||Tt==="__self"||Tt==="__source"||Tt==="ref"&&mt.ref===void 0||(J[Tt]=mt[Tt]);var Tt=arguments.length-2;if(Tt===1)J.children=Rt;else if(1<Tt){for(var zt=Array(Tt),vt=0;vt<Tt;vt++)zt[vt]=arguments[vt+2];J.children=zt}return P(H.type,ht,J)},ce.createContext=function(H){return H={$$typeof:h,_currentValue:H,_currentValue2:H,_threadCount:0,Provider:null,Consumer:null},H.Provider=H,H.Consumer={$$typeof:u,_context:H},H},ce.createElement=function(H,mt,Rt){var J,ht={},Tt=null;if(mt!=null)for(J in mt.key!==void 0&&(Tt=""+mt.key),mt)N.call(mt,J)&&J!=="key"&&J!=="__self"&&J!=="__source"&&(ht[J]=mt[J]);var zt=arguments.length-2;if(zt===1)ht.children=Rt;else if(1<zt){for(var vt=Array(zt),Ct=0;Ct<zt;Ct++)vt[Ct]=arguments[Ct+2];ht.children=vt}if(H&&H.defaultProps)for(J in zt=H.defaultProps,zt)ht[J]===void 0&&(ht[J]=zt[J]);return P(H,Tt,ht)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(H){return{$$typeof:d,render:H}},ce.isValidElement=X,ce.lazy=function(H){return{$$typeof:_,_payload:{_status:-1,_result:H},_init:lt}},ce.memo=function(H,mt){return{$$typeof:m,type:H,compare:mt===void 0?null:mt}},ce.startTransition=Et,ce.unstable_useCacheRefresh=function(){return b.H.useCacheRefresh()},ce.use=function(H){return b.H.use(H)},ce.useActionState=function(H,mt,Rt){return b.H.useActionState(H,mt,Rt)},ce.useCallback=function(H,mt){return b.H.useCallback(H,mt)},ce.useContext=function(H){return b.H.useContext(H)},ce.useDebugValue=function(){},ce.useDeferredValue=function(H,mt){return b.H.useDeferredValue(H,mt)},ce.useEffect=function(H,mt){return b.H.useEffect(H,mt)},ce.useEffectEvent=function(H){return b.H.useEffectEvent(H)},ce.useId=function(){return b.H.useId()},ce.useImperativeHandle=function(H,mt,Rt){return b.H.useImperativeHandle(H,mt,Rt)},ce.useInsertionEffect=function(H,mt){return b.H.useInsertionEffect(H,mt)},ce.useLayoutEffect=function(H,mt){return b.H.useLayoutEffect(H,mt)},ce.useMemo=function(H,mt){return b.H.useMemo(H,mt)},ce.useOptimistic=function(H,mt){return b.H.useOptimistic(H,mt)},ce.useReducer=function(H,mt,Rt){return b.H.useReducer(H,mt,Rt)},ce.useRef=function(H){return b.H.useRef(H)},ce.useState=function(H){return b.H.useState(H)},ce.useSyncExternalStore=function(H,mt,Rt){return b.H.useSyncExternalStore(H,mt,Rt)},ce.useTransition=function(){return b.H.useTransition()},ce.version="19.3.0",ce}var b_;function qp(){return b_||(b_=1,gd.exports=hE()),gd.exports}var Pe=qp(),vd={exports:{}},fl={},_d={exports:{}},xd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T_;function dE(){return T_||(T_=1,(function(o){function t(q,Q){var ft=q.length;q.push(Q);t:for(;0<ft;){var lt=ft-1>>>1,dt=q[lt];if(0<l(dt,Q))q[lt]=Q,q[ft]=dt,ft=lt;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var Q=q[0],ft=q.pop();if(ft!==Q){q[0]=ft;t:for(var lt=0,dt=q.length,Et=dt>>>1;lt<Et;){var Jt=2*(lt+1)-1,Zt=q[Jt],H=Jt+1,mt=q[H];if(0>l(Zt,ft))H<dt&&0>l(mt,Zt)?(q[lt]=mt,q[H]=ft,lt=H):(q[lt]=Zt,q[Jt]=ft,lt=Jt);else if(H<dt&&0>l(mt,ft))q[lt]=mt,q[H]=ft,lt=H;else break t}}return Q}function l(q,Q){var ft=q.sortIndex-Q.sortIndex;return ft!==0?ft:q.id-Q.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],_=1,g=null,v=3,y=!1,T=!1,w=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,B=typeof setImmediate<"u"?setImmediate:null;function C(q){for(var Q=i(m);Q!==null;){if(Q.callback===null)s(m);else if(Q.startTime<=q)s(m),Q.sortIndex=Q.expirationTime,t(p,Q);else break;Q=i(m)}}function U(q){if(w=!1,C(q),!T)if(i(p)!==null)T=!0,L||(L=!0,X());else{var Q=i(m);Q!==null&&tt(U,Q.startTime-q)}}var L=!1,O=-1,b=5,N=-1;function P(){return M?!0:!(o.unstable_now()-N<b)}function F(){if(M=!1,L){var q=o.unstable_now();N=q;var Q=!0;try{t:{T=!1,w&&(w=!1,D(O),O=-1),y=!0;var ft=v;try{e:{for(C(q),g=i(p);g!==null&&!(g.expirationTime>q&&P());){var lt=g.callback;if(typeof lt=="function"){g.callback=null,v=g.priorityLevel;var dt=lt(g.expirationTime<=q);if(q=o.unstable_now(),typeof dt=="function"){g.callback=dt,C(q),Q=!0;break e}g===i(p)&&s(p),C(q)}else s(p);g=i(p)}if(g!==null)Q=!0;else{var Et=i(m);Et!==null&&tt(U,Et.startTime-q),Q=!1}}break t}finally{g=null,v=ft,y=!1}Q=void 0}}finally{Q?X():L=!1}}}var X;if(typeof B=="function")X=function(){B(F)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,Y=nt.port2;nt.port1.onmessage=F,X=function(){Y.postMessage(null)}}else X=function(){S(F,0)};function tt(q,Q){O=S(function(){q(o.unstable_now())},Q)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(q){switch(v){case 1:case 2:case 3:var Q=3;break;default:Q=v}var ft=v;v=Q;try{return q()}finally{v=ft}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,Q){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var ft=v;v=q;try{return Q()}finally{v=ft}},o.unstable_scheduleCallback=function(q,Q,ft){var lt=o.unstable_now();switch(typeof ft=="object"&&ft!==null?(ft=ft.delay,ft=typeof ft=="number"&&0<ft?lt+ft:lt):ft=lt,q){case 1:var dt=-1;break;case 2:dt=250;break;case 5:dt=1073741823;break;case 4:dt=1e4;break;default:dt=5e3}return dt=ft+dt,q={id:_++,callback:Q,priorityLevel:q,startTime:ft,expirationTime:dt,sortIndex:-1},ft>lt?(q.sortIndex=ft,t(m,q),i(p)===null&&q===i(m)&&(w?(D(O),O=-1):w=!0,tt(U,ft-lt))):(q.sortIndex=dt,t(p,q),T||y||(T=!0,L||(L=!0,X()))),q},o.unstable_shouldYield=P,o.unstable_wrapCallback=function(q){var Q=v;return function(){var ft=v;v=Q;try{return q.apply(this,arguments)}finally{v=ft}}}})(xd)),xd}var A_;function pE(){return A_||(A_=1,_d.exports=dE()),_d.exports}var Sd={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R_;function mE(){if(R_)return Ln;R_=1;var o=qp();function t(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)g+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,v){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:y==null?null:y===h?h:""+y,children:_,containerInfo:g,implementation:v}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Ln.browser=function(_){return{$$typeof:u,_reason:_}},Ln.createPortal=function(_,g){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(_,g,null,v)},Ln.flushSync=function(_){var g=p.T,v=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=g,s.p=v,s.d.f()}},Ln.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},Ln.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Ln.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var v=g.as,y=m(v,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,w=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;v==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:y,integrity:T,fetchPriority:w}):v==="script"&&s.d.X(_,{crossOrigin:y,integrity:T,fetchPriority:w,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Ln.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var v=m(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},Ln.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var v=g.as,y=m(v,g.crossOrigin);s.d.L(_,v,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Ln.preloadModule=function(_,g){if(typeof _=="string")if(g){var v=m(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:v,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},Ln.requestFormReset=function(_){s.d.r(_)},Ln.unstable_batchedUpdates=function(_,g){return _(g)},Ln.useFormState=function(_,g,v){return p.H.useFormState(_,g,v)},Ln.useFormStatus=function(){return p.H.useHostTransitionStatus()},Ln.version="19.3.0",Ln}var C_;function gE(){if(C_)return Sd.exports;C_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Sd.exports=mE(),Sd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w_;function vE(){if(w_)return fl;w_=1;var o=pE(),t=qp(),i=gE();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),e;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var x=!1,R=c.child;R;){if(R===a){x=!0,a=c,r=f;break}if(R===r){x=!0,r=c,a=f;break}R=R.sibling}if(!x){for(R=f.child;R;){if(R===a){x=!0,a=f,r=c;break}if(R===r){x=!0,r=f,a=c;break}R=R.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,r,c,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,c,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,r,c,f))return!0;e=e.sibling}return!1}function v(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function y(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],a=v(e);return a===null||w(n,e,a.child,{foundSelf:!1}),n}function w(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&w(e,n,a.child,r))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,D=null;function B(e,n,a){return e===a?!0:e===n?(S=e,!0):!1}function C(e,n,a){return e===a?(D=e,!1):e===n?(D!==null&&(S=e),!0):!1}function U(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function L(e,n,a){for(var r=0,c=e;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)e=a(e),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var O=Object.assign,b=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),P=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),X=Symbol.for("react.strict_mode"),nt=Symbol.for("react.profiler"),Y=Symbol.for("react.consumer"),tt=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),ft=Symbol.for("react.suspense_list"),lt=Symbol.for("react.memo"),dt=Symbol.for("react.lazy"),Et=Symbol.for("react.activity"),Jt=Symbol.for("react.legacy_hidden"),Zt=Symbol.for("react.memo_cache_sentinel"),H=Symbol.for("react.view_transition"),mt=Symbol.for("react.recoverable"),Rt=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=Rt&&e[Rt]||e["@@iterator"],typeof e=="function"?e:null)}var ht=Symbol.for("react.client.reference");function Tt(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ht?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case F:return"Fragment";case nt:return"Profiler";case X:return"StrictMode";case Q:return"Suspense";case ft:return"SuspenseList";case Et:return"Activity";case H:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case P:return"Portal";case tt:return e.displayName||"Context";case Y:return(e._context.displayName||"Context")+".Consumer";case q:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case lt:return n=e.displayName||null,n!==null?n:Tt(e.type)||"Memo";case dt:n=e._payload,e=e._init;try{return Tt(e(n))}catch{}}return null}var zt=Array.isArray,vt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ct=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xe={pending:!1,data:null,method:null,action:null},ge=[],_e=-1;function be(e){return{current:e}}function ne(e){0>_e||(e.current=ge[_e],ge[_e]=null,_e--)}function ae(e,n){_e++,ge[_e]=e.current,e.current=n}var ke=be(null),dn=be(null),Be=be(null),en=be(null);function W(e,n){switch(ae(Be,n),ae(dn,e),ae(ke,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Nv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Nv(n),e=Dv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}ne(ke),ae(ke,e)}function sn(){ne(ke),ne(dn),ne(Be)}function Ie(e){var n=e.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,ae(en,e)),n=ke.current;var a=Dv(n,e.type);n!==a&&(ae(dn,e),ae(ke,a))}function I(e){dn.current===e&&(ne(ke),ne(dn)),en.current===e&&(ne(en),Hr._currentValue=Xe)}var E,et;function ot(e){if(E===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);E=n&&n[1]||"",et=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+E+e+et}var pt=!1;function At(e,n){if(!e||pt)return"";pt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var St=function(){throw Error()};if(Object.defineProperty(St.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(St,[])}catch(Ot){var K=Ot}Reflect.construct(e,[],St)}else{try{St.call()}catch(Ot){K=Ot}St=!1;try{var rt=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),St=!0,new e}finally{St&&(rt!==void 0?Object.defineProperty(e.prototype,"props",rt):delete e.prototype.props)}}}else{try{throw Error()}catch(Ot){K=Ot}(St=e())&&typeof St.catch=="function"&&St.catch(function(){})}}catch(Ot){if(Ot&&K&&typeof Ot.stack=="string")return[Ot.stack,K.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],R=f[1];if(x&&R){var z=x.split(`
`),$=R.split(`
`);for(c=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;c<$.length&&!$[c].includes("DetermineComponentFrameRoot");)c++;if(r===z.length||c===$.length)for(r=z.length-1,c=$.length-1;1<=r&&0<=c&&z[r]!==$[c];)c--;for(;1<=r&&0<=c;r--,c--)if(z[r]!==$[c]){if(r!==1||c!==1)do if(r--,c--,0>c||z[r]!==$[c]){var ct=`
`+z[r].replace(" at new "," at ");return e.displayName&&ct.includes("<anonymous>")&&(ct=ct.replace("<anonymous>",e.displayName)),ct}while(1<=r&&0<=c);break}}}finally{pt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?ot(a):""}function Dt(e,n){switch(e.tag){case 26:case 27:case 5:return ot(e.type);case 16:return ot("Lazy");case 13:return e.child!==n&&n!==null?ot("Suspense Fallback"):ot("Suspense");case 19:return ot("SuspenseList");case 0:case 15:return At(e.type,!1);case 11:return At(e.type.render,!1);case 1:return At(e.type,!0);case 31:return ot("Activity");case 30:return ot("ViewTransition");default:return""}}function gt(e){try{var n="",a=null;do n+=Dt(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Mt=Object.prototype.hasOwnProperty,Nt=o.unstable_scheduleCallback,$t=o.unstable_cancelCallback,It=o.unstable_shouldYield,Pt=o.unstable_requestPaint,Xt=o.unstable_now,ie=o.unstable_getCurrentPriorityLevel,ue=o.unstable_ImmediatePriority,k=o.unstable_UserBlockingPriority,wt=o.unstable_NormalPriority,yt=o.unstable_LowPriority,Ut=o.unstable_IdlePriority,Vt=o.log,bt=o.unstable_setDisableYieldValue,jt=null,Gt=null;function De(e){if(typeof Vt=="function"&&bt(e),Gt&&typeof Gt.setStrictMode=="function")try{Gt.setStrictMode(jt,e)}catch{}}var fe=Math.clz32?Math.clz32:Xu,ni=Math.log,gi=Math.LN2;function Xu(e){return e>>>=0,e===0?32:31-(ni(e)/gi|0)|0}var nr=256,ys=262144,Fa=4194304;function da(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ms(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,f=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var R=r&134217727;return R!==0?(r=R&~f,r!==0?c=da(r):(x&=R,x!==0?c=da(x):a||(a=R&~e,a!==0&&(c=da(a))))):(R=r&~f,R!==0?c=da(R):x!==0?c=da(x):a||(a=r&~e,a!==0&&(c=da(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Ha(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Xi(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-fe(a),c=1<<r;n|=e[r],a&=~c}return n}function go(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vo(){var e=Fa;return Fa<<=1,(Fa&62914560)===0&&(Fa=4194304),e}function ir(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function ki(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function zl(e,n,a,r,c,f){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var R=e.entanglements,z=e.expirationTimes,$=e.hiddenUpdates;for(a=x&~a;0<a;){var ct=31-fe(a),St=1<<ct;R[ct]=0,z[ct]=-1;var K=$[ct];if(K!==null)for($[ct]=null,ct=0;ct<K.length;ct++){var rt=K[ct];rt!==null&&(rt.lane&=-536870913)}a&=~St}r!==0&&Es(e,r,0),f!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=f&~(x&~n))}function Es(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-fe(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function _o(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-fe(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function xo(e,n){var a=n&-n;return a=(a&42)!==0?1:So(a),(a&(e.suspendedLanes|n))!==0?0:a}function So(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function yo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Bl(){var e=Ct.p;return e!==0?e:(e=window.event,e===void 0?32:p_(e.type))}function Fl(e,n){var a=Ct.p;try{return Ct.p=e,n()}finally{Ct.p=a}}var vi=Math.random().toString(36).slice(2),A="__reactFiber$"+vi,G="__reactProps$"+vi,ut="__reactContainer$"+vi,at="__reactEvents$"+vi,st="__reactListeners$"+vi,Bt="__reactHandles$"+vi,kt="__reactResources$"+vi,Lt="__reactMarker$"+vi,Yt="__reactLoad$"+vi;function Kt(e){delete e[A],delete e[G],delete e[st],delete e[Bt]}function oe(e){var n;if(n=e[A])return n;for(var a=e.parentNode;a;){if(n=a[ut]||a[A]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Zv(e);e!==null;){if(a=e[A])return a;e=Zv(e)}return n}e=a,a=e.parentNode}return null}function he(e){if(e=e[A]||e[ut]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Wt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Te(e){var n=e[kt];return n||(n=e[kt]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function xe(e){e[Lt]=!0}function Ke(e){e[Yt]=void 0}var Ge=new Set,xn={};function Ft(e,n){ln(e,n),ln(e+"Capture",n)}function ln(e,n){for(xn[e]=n,e=0;e<n.length;e++)Ge.add(n[e])}var Ue=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Vn={},ii={};function Wi(e){return Mt.call(ii,e)?!0:Mt.call(Vn,e)?!1:Ue.test(e)?ii[e]=!0:(Vn[e]=!0,!1)}var Se=!1;function Fe(){var e=Se;return Se=!1,e}function je(e,n,a){if(Wi(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function ai(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function Ce(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function cn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function pa(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Hl(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function ku(e){if(!e._valueTracker){var n=pa(e)?"checked":"value";e._valueTracker=Hl(e,n,""+e[n])}}function _m(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=pa(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var wS=/[\n"\\]/g;function _i(e){return e.replace(wS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Wu(e,n,a,r,c,f,x,R){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+cn(n)):e.value!==""+cn(n)&&(e.value=""+cn(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?x==="number"&&e.value==n?qu(e,cn(e.value)):qu(e,cn(n)):a!=null?qu(e,cn(a)):r!=null&&e.removeAttribute("value"),c==null&&f!=null&&(e.defaultChecked=!!f),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?e.name=""+cn(R):e.removeAttribute("name")}function xm(e,n,a,r,c,f,x,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){ku(e);return}a=a!=null?""+cn(a):"",n=n!=null?""+cn(n):a,R||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=R?e.checked:!!r,e.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),ku(e)}function qu(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function ar(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+cn(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function Sm(e,n,a){if(n!=null&&(n=""+cn(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+cn(a):""}function ym(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(zt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=cn(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),ku(e)}function sr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var NS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Mm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||NS.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Em(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",Se=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Mm(e,c,r),Se=!0)}else for(var f in n)n.hasOwnProperty(f)&&Mm(e,f,n[f])}function Yu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var DS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),US=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gl(e){return US.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function qi(){}var Zu=null;function Ku(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var rr=null,or=null;function bm(e){var n=he(e);if(n&&(e=n.stateNode)){var a=e[G]||null;t:switch(e=n.stateNode,n.type){case"input":if(Wu(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_i(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[G]||null;if(!c)throw Error(s(90));Wu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&_m(r)}break t;case"textarea":Sm(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(e,!!a.multiple,n,!1)}}}var Qu=!1;function Tm(e,n,a){if(Qu)return e(n,a);Qu=!0;try{var r=e(n);return r}finally{if(Qu=!1,(rr!==null||or!==null)&&(Gc(),rr&&(n=rr,e=or,or=rr=null,bm(n),e)))for(n=0;n<e.length;n++)bm(e[n])}}function Mo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[G]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ma=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ju=!1;if(ma)try{var Eo={};Object.defineProperty(Eo,"passive",{get:function(){Ju=!0}}),window.addEventListener("test",Eo,Eo),window.removeEventListener("test",Eo,Eo)}catch{Ju=!1}var Ga=null,ju=null,Vl=null;function Am(){if(Vl)return Vl;var e,n=ju,a=n.length,r,c="value"in Ga?Ga.value:Ga.textContent,f=c.length;for(e=0;e<a&&n[e]===c[e];e++);var x=a-e;for(r=1;r<=x&&n[a-r]===c[f-r];r++);return Vl=c.slice(e,1<r?1-r:void 0)}function Xl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function kl(){return!0}function Rm(){return!1}function Xn(e){function n(a,r,c,f,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var R in e)e.hasOwnProperty(R)&&(a=e[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?kl:Rm,this.isPropagationStopped=Rm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=kl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=kl)},persist:function(){},isPersistent:kl}),n}var Va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wl=Xn(Va),bo=O({},Va,{view:0,detail:0}),LS=Xn(bo),$u,tf,To,ql=O({},bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==To&&(To&&e.type==="mousemove"?($u=e.screenX-To.screenX,tf=e.screenY-To.screenY):tf=$u=0,To=e),$u)},movementY:function(e){return"movementY"in e?e.movementY:tf}}),Cm=Xn(ql),OS=O({},ql,{dataTransfer:0}),PS=Xn(OS),IS=O({},bo,{relatedTarget:0}),ef=Xn(IS),zS=O({},Va,{animationName:0,elapsedTime:0,pseudoElement:0}),BS=Xn(zS),FS=O({},Va,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),HS=Xn(FS),GS=O({},Va,{data:0}),wm=Xn(GS),VS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},XS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function WS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=kS[e])?!!n[e]:!1}function nf(){return WS}var qS=O({},bo,{key:function(e){if(e.key){var n=VS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Xl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?XS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nf,charCode:function(e){return e.type==="keypress"?Xl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),YS=Xn(qS),ZS=O({},ql,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nm=Xn(ZS),KS=O({},Va,{submitter:0}),QS=Xn(KS),JS=O({},bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nf}),jS=Xn(JS),$S=O({},Va,{propertyName:0,elapsedTime:0,pseudoElement:0}),ty=Xn($S),ey=O({},ql,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),ny=Xn(ey),iy=O({},Va,{newState:0,oldState:0,source:0}),ay=Xn(iy),sy=[9,13,27,32],af=ma&&"CompositionEvent"in window,Ao=null;ma&&"documentMode"in document&&(Ao=document.documentMode);var ry=ma&&"TextEvent"in window&&!Ao,Dm=ma&&(!af||Ao&&8<Ao&&11>=Ao),Um=" ",Lm=!1;function Om(e,n){switch(e){case"keyup":return sy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var lr=!1;function oy(e,n){switch(e){case"compositionend":return Pm(n);case"keypress":return n.which!==32?null:(Lm=!0,Um);case"textInput":return e=n.data,e===Um&&Lm?null:e;default:return null}}function ly(e,n){if(lr)return e==="compositionend"||!af&&Om(e,n)?(e=Am(),Vl=ju=Ga=null,lr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Dm&&n.locale!=="ko"?null:n.data;default:return null}}var cy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Im(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!cy[e.type]:n==="textarea"}function zm(e,n,a,r){rr?or?or.push(r):or=[r]:rr=r,n=Yc(n,"onChange"),0<n.length&&(a=new Wl("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Ro=null,Co=null;function uy(e){bv(e,0)}function Yl(e){var n=Wt(e);if(_m(n))return e}function Bm(e,n){if(e==="change")return n}var Fm=!1;if(ma){var sf;if(ma){var rf="oninput"in document;if(!rf){var Hm=document.createElement("div");Hm.setAttribute("oninput","return;"),rf=typeof Hm.oninput=="function"}sf=rf}else sf=!1;Fm=sf&&(!document.documentMode||9<document.documentMode)}function Gm(){Ro&&(Ro.detachEvent("onpropertychange",Vm),Co=Ro=null)}function Vm(e){if(e.propertyName==="value"&&Yl(Co)){var n=[];zm(n,Co,e,Ku(e)),Tm(uy,n)}}function fy(e,n,a){e==="focusin"?(Gm(),Ro=n,Co=a,Ro.attachEvent("onpropertychange",Vm)):e==="focusout"&&Gm()}function hy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yl(Co)}function dy(e,n){if(e==="click")return Yl(n)}function py(e,n){if(e==="input"||e==="change")return Yl(n)}function my(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var si=typeof Object.is=="function"?Object.is:my;function wo(e,n){if(si(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!Mt.call(n,c)||!si(e[c],n[c]))return!1}return!0}function of(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Xm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function km(e,n){var a=Xm(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Xm(a)}}function Wm(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Wm(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function qm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=of(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=of(e.document)}return n}function lf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var gy=ma&&"documentMode"in document&&11>=document.documentMode,cr=null,cf=null,No=null,uf=!1;function Ym(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;uf||cr==null||cr!==of(r)||(r=cr,"selectionStart"in r&&lf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),No&&wo(No,r)||(No=r,r=Yc(cf,"onSelect"),0<r.length&&(n=new Wl("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=cr)))}function bs(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var ur={animationend:bs("Animation","AnimationEnd"),animationiteration:bs("Animation","AnimationIteration"),animationstart:bs("Animation","AnimationStart"),transitionrun:bs("Transition","TransitionRun"),transitionstart:bs("Transition","TransitionStart"),transitioncancel:bs("Transition","TransitionCancel"),transitionend:bs("Transition","TransitionEnd")},ff={},Zm={};ma&&(Zm=document.createElement("div").style,"AnimationEvent"in window||(delete ur.animationend.animation,delete ur.animationiteration.animation,delete ur.animationstart.animation),"TransitionEvent"in window||delete ur.transitionend.transition);function Ts(e){if(ff[e])return ff[e];if(!ur[e])return e;var n=ur[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Zm)return ff[e]=n[a];return e}var Km=Ts("animationend"),Qm=Ts("animationiteration"),Jm=Ts("animationstart"),vy=Ts("transitionrun"),_y=Ts("transitionstart"),xy=Ts("transitioncancel"),jm=Ts("transitionend"),$m=new Map,hf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hf.push("scrollEnd");function wi(e,n){$m.set(e,n),Ft(n,[e])}var Sy=0;function ga(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Li.identifierPrefix;var a=Sy++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function t0(e){if(e==null||typeof e=="string")return e;var n=null,a=Nr;if(a!==null)for(var r=0;r<a.length;r++){var c=e[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function va(e,n){return e=t0(e),n=t0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Zl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},xi=[],fr=0,df=0;function Kl(){for(var e=fr,n=df=fr=0;n<e;){var a=xi[n];xi[n++]=null;var r=xi[n];xi[n++]=null;var c=xi[n];xi[n++]=null;var f=xi[n];if(xi[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}f!==0&&e0(a,c,f)}}function Ql(e,n,a,r){xi[fr++]=e,xi[fr++]=n,xi[fr++]=a,xi[fr++]=r,df|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function pf(e,n,a,r){return Ql(e,n,a,r),Jl(e)}function As(e,n){return Ql(e,null,null,n),Jl(e)}function e0(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(c=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,c&&n!==null&&(c=31-fe(a),e=f.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function Jl(e){if(50<jo)throw jo=0,Hc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var hr={};function yy(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(e,n,a,r){return new yy(e,n,a,r)}function mf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _a(e,n){var a=e.alternate;return a===null?(a=Kn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function n0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function jl(e,n,a,r,c,f){var x=0;if(r=e,typeof r=="function")mf(r)&&(x=1);else if(typeof r=="string")x=KM(e,a,ke.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(r){case Et:return e=Kn(31,a,n,c),e.elementType=Et,e.lanes=f,e;case F:return Rs(a.children,c,f,n);case X:x=8,c|=24;break;case nt:return e=Kn(12,a,n,c|2),e.elementType=nt,e.lanes=f,e;case Q:return e=Kn(13,a,n,c),e.elementType=Q,e.lanes=f,e;case ft:return e=Kn(19,a,n,c),e.elementType=ft,e.lanes=f,e;case Jt:case H:return e=c|32,e=Kn(30,a,n,e),e.elementType=H,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case tt:x=10;break t;case Y:x=9;break t;case q:x=11;break t;case lt:x=14;break t;case dt:x=16,r=null;break t}x=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=Kn(x,a,n,c),n.elementType=e,n.type=r,n.lanes=f,n}function Rs(e,n,a,r){return e=Kn(7,e,r,n),e.lanes=a,e}function gf(e,n,a){return e=Kn(6,e,null,n),e.lanes=a,e}function i0(e){var n=Kn(18,null,null,0);return n.stateNode=e,n}function vf(e,n,a){return n=Kn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var a0=new WeakMap;function Si(e,n){if(typeof e=="object"&&e!==null){var a=a0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:gt(n)},a0.set(e,n),n)}return{value:e,source:n,stack:gt(n)}}var dr=[],pr=0,$l=null,Do=0,yi=[],Mi=0,Xa=null,Yi=1,Zi="";function xa(e,n){dr[pr++]=Do,dr[pr++]=$l,$l=e,Do=n}function s0(e,n,a){yi[Mi++]=Yi,yi[Mi++]=Zi,yi[Mi++]=Xa,Xa=e;var r=Yi;e=Zi;var c=32-fe(r)-1;r&=~(1<<c),a+=1;var f=32-fe(n)+c;if(30<f){var x=c-c%5;f=(r&(1<<x)-1).toString(32),r>>=x,c-=x,Yi=1<<32-fe(n)+c|a<<c|r,Zi=f+e}else Yi=1<<f|a<<c|r,Zi=e}function tc(e){e.return!==null&&(xa(e,1),s0(e,1,0))}function _f(e){for(;e===$l;)$l=dr[--pr],dr[pr]=null,Do=dr[--pr],dr[pr]=null;for(;e===Xa;)Xa=yi[--Mi],yi[Mi]=null,Zi=yi[--Mi],yi[Mi]=null,Yi=yi[--Mi],yi[Mi]=null}function r0(e,n){yi[Mi++]=Yi,yi[Mi++]=Zi,yi[Mi++]=Xa,Yi=n.id,Zi=n.overflow,Xa=e}var En=null,$e=null,ye=!1,ka=null,Ei=!1,xf=Error(s(519));function Wa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Uo(Si(n,e)),xf}function o0(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[A]=e,n[G]=r,a){case"dialog":Re("cancel",n),Re("close",n);break;case"iframe":case"object":case"embed":Re("load",n);break;case"video":case"audio":for(a=0;a<tl.length;a++)Re(tl[a],n);break;case"source":Re("error",n);break;case"img":case"image":case"link":Re("error",n),Re("load",n);break;case"details":Re("toggle",n);break;case"input":Re("invalid",n),xm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Re("invalid",n);break;case"textarea":Re("invalid",n),ym(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Cv(n.textContent,a)?(r.popover!=null&&(Re("beforetoggle",n),Re("toggle",n)),r.onScroll!=null&&Re("scroll",n),r.onScrollEnd!=null&&Re("scrollend",n),r.onClick!=null&&(n.onclick=qi),n=!0):n=!1,n||Wa(e,!0)}function ec(e){for(En=e.return;En;)switch(En.tag){case 5:case 31:case 13:Ei=!1;return;case 27:case 3:Ei=!0;return;default:En=En.return}}function mr(e){if(e!==En)return!1;if(!ye)return ec(e),ye=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Kh(e.type,e.memoizedProps)),a=!a),a&&$e&&Wa(e),ec(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));$e=Yv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));$e=Yv(e)}else n===27?(n=$e,os(e.type)?(e=ad,ad=null,$e=e):$e=n):$e=En?Ti(e.stateNode.nextSibling):null;return!0}function Cs(){$e=En=null,ye=!1}function Sf(){var e=ka;return e!==null&&(jn===null?jn=e:jn.push.apply(jn,e),ka=null),e}function Uo(e){ka===null?ka=[e]:ka.push(e)}var yf=be(null),ws=null,Sa=null;function qa(e,n,a){ae(yf,n._currentValue),n._currentValue=a}function ya(e){e._currentValue=yf.current,ne(yf)}function nc(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Mf(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var f=c.dependencies;if(f!==null){var x=c.child;f=f.firstContext;t:for(;f!==null;){var R=f;f=c;for(var z=0;z<n.length;z++)if(R.context===n[z]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),nc(f.return,a,e),r||(x=null);break t}f=R.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),nc(x,a,e),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),nc(c.return,a,e),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===e){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Ns(e,n,a,r){e=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var R=c.type;si(c.pendingProps.value,x.value)||(e!==null?e.push(R):e=[R])}}else if(c===en.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Hr):e=[Hr])}c=c.return}return e!==null&&Mf(n,e,a,r),n.flags|=262144,e!==null}function ic(e){for(e=e.firstContext;e!==null;){if(!si(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ds(e){ws=e,Sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Cn(e){return l0(ws,e)}function ac(e,n){return ws===null&&Ds(e),l0(e,n)}function l0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Sa===null){if(e===null)throw Error(s(308));Sa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Sa=Sa.next=n;return a}var My=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},Ey=o.unstable_scheduleCallback,by=o.unstable_NormalPriority,pn={$$typeof:tt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ef(){return{controller:new My,data:new Map,refCount:0}}function Lo(e){e.refCount--,e.refCount===0&&Ey(by,function(){e.controller.abort()})}function c0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Oo=null;function Ty(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Po=null,bf=0,Us=0,gr=null;function Ay(e,n){if(Po===null){var a=Po=[];bf=0,Us=Hh(),gr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return bf++,n.then(u0,u0),n}function u0(){if(--bf===0&&(Oo=null,Po!==null)){gr!==null&&(gr.status="fulfilled");var e=Po;Po=null,Us=0,gr=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Ry(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var f0=vt.S;vt.S=function(e,n){if(iv=Xt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ay(e,n),Oo!==null)for(var a=Or;a!==null;)c0(a,Oo),a=a.next;if(a=e.types,a!==null){for(var r=Or;r!==null;)c0(r,a),r=r.next;if(Us!==0){r=Oo,r===null&&(r=Oo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}f0!==null&&f0(e,n)};var Ls=be(null);function Tf(){var e=Ls.current;return e!==null?e:Je.pooledCache}function sc(e,n){n===null?ae(Ls,Ls.current):ae(Ls,n.pool)}function h0(){var e=Tf();return e===null?null:{parent:pn._currentValue,pool:e}}var vr=Error(s(460)),Af=Error(s(474)),rc=Error(s(542)),oc={then:function(){}};function d0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function p0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(qi,qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,g0(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(qi,qi);else{if(e=Je,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,g0(e),e}throw Ps=n,vr}}function Os(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ps=a,vr):a}}var Ps=null;function m0(){if(Ps===null)throw Error(s(459));var e=Ps;return Ps=null,e}function g0(e){if(e===vr||e===rc)throw Error(s(483))}var _r=null,Io=0;function lc(e){var n=Io;return Io+=1,_r===null&&(_r=[]),p0(_r,e,n)}function Ya(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function cc(e,n){throw n.$$typeof===b?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function v0(e){function n(j,V){if(e){var it=j.deletions;it===null?(j.deletions=[V],j.flags|=16):it.push(V)}}function a(j,V){if(!e)return null;for(;V!==null;)n(j,V),V=V.sibling;return null}function r(j){for(var V=new Map;j!==null;)j.key===null?V.set(j.index,j):V.set(j.key,j),j=j.sibling;return V}function c(j,V){return j=_a(j,V),j.index=0,j.sibling=null,j}function f(j,V,it){return j.index=it,e?(it=j.alternate,it!==null?(it=it.index,it<V?(j.flags|=2,V):it):(j.flags|=134217730,V)):(j.flags|=1048576,V)}function x(j){return e&&j.alternate===null&&(j.flags|=134217730),j}function R(j,V,it,xt){return V===null||V.tag!==6?(V=gf(it,j.mode,xt),V.return=j,V):(V=c(V,it),V.return=j,V)}function z(j,V,it,xt){var qt=it.type;return qt===F?(j=ct(j,V,it.props.children,xt,it.key),Ya(j,it),j):V!==null&&(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===dt&&Os(qt)===V.type)?(V=c(V,it.props),Ya(V,it),V.return=j,V):(V=jl(it.type,it.key,it.props,null,j.mode,xt),Ya(V,it),V.return=j,V)}function $(j,V,it,xt){return V===null||V.tag!==4||V.stateNode.containerInfo!==it.containerInfo||V.stateNode.implementation!==it.implementation?(V=vf(it,j.mode,xt),V.return=j,V):(V=c(V,it.children||[]),V.return=j,V)}function ct(j,V,it,xt,qt){return V===null||V.tag!==7?(V=Rs(it,j.mode,xt,qt),V.return=j,V):(V=c(V,it),V.return=j,V)}function St(j,V,it){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=gf(""+V,j.mode,it),V.return=j,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case N:return it=jl(V.type,V.key,V.props,null,j.mode,it),Ya(it,V),it.return=j,it;case P:return V=vf(V,j.mode,it),V.return=j,V;case dt:return V=Os(V),St(j,V,it)}if(zt(V)||J(V))return V=Rs(V,j.mode,it,null),V.return=j,V;if(typeof V.then=="function")return St(j,lc(V),it);if(V.$$typeof===tt)return St(j,ac(j,V),it);cc(j,V)}return null}function K(j,V,it,xt){var qt=V!==null?V.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return qt!==null?null:R(j,V,""+it,xt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case N:return it.key===qt?z(j,V,it,xt):null;case P:return it.key===qt?$(j,V,it,xt):null;case dt:return it=Os(it),K(j,V,it,xt)}if(zt(it)||J(it))return qt!==null?null:ct(j,V,it,xt,null);if(typeof it.then=="function")return K(j,V,lc(it),xt);if(it.$$typeof===tt)return K(j,V,ac(j,it),xt);cc(j,it)}return null}function rt(j,V,it,xt,qt){if(typeof xt=="string"&&xt!==""||typeof xt=="number"||typeof xt=="bigint")return j=j.get(it)||null,R(V,j,""+xt,qt);if(typeof xt=="object"&&xt!==null){switch(xt.$$typeof){case N:return j=j.get(xt.key===null?it:xt.key)||null,z(V,j,xt,qt);case P:return j=j.get(xt.key===null?it:xt.key)||null,$(V,j,xt,qt);case dt:return xt=Os(xt),rt(j,V,it,xt,qt)}if(zt(xt)||J(xt))return j=j.get(it)||null,ct(V,j,xt,qt,null);if(typeof xt.then=="function")return rt(j,V,it,lc(xt),qt);if(xt.$$typeof===tt)return rt(j,V,it,ac(V,xt),qt);cc(V,xt)}return null}function Ot(j,V,it,xt){for(var qt=null,Ne=null,te=V,re=V=0,vn=null;te!==null&&re<it.length;re++){te.index>re?(vn=te,te=null):vn=te.sibling;var Oe=K(j,te,it[re],xt);if(Oe===null){te===null&&(te=vn);break}e&&te&&Oe.alternate===null&&n(j,te),V=f(Oe,V,re),Ne===null?qt=Oe:Ne.sibling=Oe,Ne=Oe,te=vn}if(re===it.length)return a(j,te),ye&&xa(j,re),qt;if(te===null){for(;re<it.length;re++)te=St(j,it[re],xt),te!==null&&(V=f(te,V,re),Ne===null?qt=te:Ne.sibling=te,Ne=te);return ye&&xa(j,re),qt}for(te=r(te);re<it.length;re++)vn=rt(te,j,re,it[re],xt),vn!==null&&(e&&(Oe=vn.alternate,Oe!==null&&te.delete(Oe.key===null?re:Oe.key)),V=f(vn,V,re),Ne===null?qt=vn:Ne.sibling=vn,Ne=vn);return e&&te.forEach(function(hs){return n(j,hs)}),ye&&xa(j,re),qt}function Qt(j,V,it,xt){if(it==null)throw Error(s(151));for(var qt=null,Ne=null,te=V,re=V=0,vn=null,Oe=it.next();te!==null&&!Oe.done;re++,Oe=it.next()){te.index>re?(vn=te,te=null):vn=te.sibling;var hs=K(j,te,Oe.value,xt);if(hs===null){te===null&&(te=vn);break}e&&te&&hs.alternate===null&&n(j,te),V=f(hs,V,re),Ne===null?qt=hs:Ne.sibling=hs,Ne=hs,te=vn}if(Oe.done)return a(j,te),ye&&xa(j,re),qt;if(te===null){for(;!Oe.done;re++,Oe=it.next())Oe=St(j,Oe.value,xt),Oe!==null&&(V=f(Oe,V,re),Ne===null?qt=Oe:Ne.sibling=Oe,Ne=Oe);return ye&&xa(j,re),qt}for(te=r(te);!Oe.done;re++,Oe=it.next())Oe=rt(te,j,re,Oe.value,xt),Oe!==null&&(e&&(vn=Oe.alternate,vn!==null&&te.delete(vn.key===null?re:vn.key)),V=f(Oe,V,re),Ne===null?qt=Oe:Ne.sibling=Oe,Ne=Oe);return e&&te.forEach(function(oE){return n(j,oE)}),ye&&xa(j,re),qt}function me(j,V,it,xt){if(typeof it=="object"&&it!==null&&it.type===F&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case N:t:{for(var qt=it.key;V!==null;){if(V.key===qt){if(qt=it.type,qt===F){if(V.tag===7){a(j,V.sibling),xt=c(V,it.props.children),Ya(xt,it),xt.return=j,j=xt;break t}}else if(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===dt&&Os(qt)===V.type){a(j,V.sibling),xt=c(V,it.props),Ya(xt,it),xt.return=j,j=xt;break t}a(j,V);break}else n(j,V);V=V.sibling}it.type===F?(xt=Rs(it.props.children,j.mode,xt,it.key),Ya(xt,it),xt.return=j,j=xt):(xt=jl(it.type,it.key,it.props,null,j.mode,xt),Ya(xt,it),xt.return=j,j=xt)}return x(j);case P:t:{for(qt=it.key;V!==null;){if(V.key===qt)if(V.tag===4&&V.stateNode.containerInfo===it.containerInfo&&V.stateNode.implementation===it.implementation){a(j,V.sibling),xt=c(V,it.children||[]),xt.return=j,j=xt;break t}else{a(j,V);break}else n(j,V);V=V.sibling}xt=vf(it,j.mode,xt),xt.return=j,j=xt}return x(j);case dt:return it=Os(it),me(j,V,it,xt)}if(zt(it))return Ot(j,V,it,xt);if(J(it)){if(qt=J(it),typeof qt!="function")throw Error(s(150));return it=qt.call(it),Qt(j,V,it,xt)}if(typeof it.then=="function")return me(j,V,lc(it),xt);if(it.$$typeof===tt)return me(j,V,ac(j,it),xt);cc(j,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,V!==null&&V.tag===6?(a(j,V.sibling),xt=c(V,it),xt.return=j,j=xt):(a(j,V),xt=gf(it,j.mode,xt),xt.return=j,j=xt),x(j)):a(j,V)}return function(j,V,it,xt){try{Io=0;var qt=me(j,V,it,xt);return _r=null,qt}catch(te){if(te===vr||te===rc)throw te;var Ne=Kn(29,te,null,j.mode);return Ne.lanes=xt,Ne.return=j,Ne}finally{}}}var Is=v0(!0),_0=v0(!1),Za=!1;function Rf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Cf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ka(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Qa(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(He&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Jl(e),e0(e,null,a),n}return Ql(e,r,n,a),Jl(e)}function zo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,_o(e,a)}}function wf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Nf=!1;function Bo(){if(Nf){var e=gr;if(e!==null)throw e}}function Fo(e,n,a,r){Nf=!1;var c=e.updateQueue;Za=!1;var f=c.firstBaseUpdate,x=c.lastBaseUpdate,R=c.shared.pending;if(R!==null){c.shared.pending=null;var z=R,$=z.next;z.next=null,x===null?f=$:x.next=$,x=z;var ct=e.alternate;ct!==null&&(ct=ct.updateQueue,R=ct.lastBaseUpdate,R!==x&&(R===null?ct.firstBaseUpdate=$:R.next=$,ct.lastBaseUpdate=z))}if(f!==null){var St=c.baseState;x=0,ct=$=z=null,R=f;do{var K=R.lane&-536870913,rt=K!==R.lane;if(rt?(we&K)===K:(r&K)===K){K!==0&&K===Us&&(Nf=!0),ct!==null&&(ct=ct.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var Ot=e,Qt=R;K=n;var me=a;switch(Qt.tag){case 1:if(Ot=Qt.payload,typeof Ot=="function"){St=Ot.call(me,St,K);break t}St=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Qt.payload,K=typeof Ot=="function"?Ot.call(me,St,K):Ot,K==null)break t;St=O({},St,K);break t;case 2:Za=!0}}K=R.callback,K!==null&&(e.flags|=64,rt&&(e.flags|=8192),rt=c.callbacks,rt===null?c.callbacks=[K]:rt.push(K))}else rt={lane:K,tag:R.tag,payload:R.payload,callback:R.callback,next:null},ct===null?($=ct=rt,z=St):ct=ct.next=rt,x|=K;if(R=R.next,R===null){if(R=c.shared.pending,R===null)break;rt=R,R=rt.next,rt.next=null,c.lastBaseUpdate=rt,c.shared.pending=null}}while(!0);ct===null&&(z=St),c.baseState=z,c.firstBaseUpdate=$,c.lastBaseUpdate=ct,f===null&&(c.shared.lanes=0),is|=x,e.lanes=x,e.memoizedState=St}}function x0(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function S0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)x0(a[e],n)}var Ja=be(null),uc=be(0);function y0(e,n){e=Aa,ae(uc,e),ae(Ja,n),Aa=e|n.baseLanes}function Df(){ae(uc,Aa),ae(Ja,Ja.current)}function Uf(){Aa=uc.current,ne(Ja),ne(uc)}var wn=be(null),zn=null;function ja(e){var n=e.alternate;ae(Nn,Nn.current&1),ae(wn,e),zn===null&&(n===null||Ja.current!==null||n.memoizedState!==null)&&(zn=e)}function Lf(e){ae(Nn,Nn.current),ae(wn,e),zn===null&&(zn=e)}function M0(e){e.tag===22?(ae(Nn,Nn.current),ae(wn,e),zn===null&&(zn=e)):$a()}function $a(){ae(Nn,Nn.current),ae(wn,wn.current)}function ri(e){ne(wn),zn===e&&(zn=null),ne(Nn)}var Nn=be(0);function Ho(e,n){ae(wn,wn.current),ae(Nn,n)}function Of(e){ne(Nn),ne(wn),zn===e&&(zn=null)}function fc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||nd(a)||id(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ma=0,pe=null,Qe=null,mn=null,hc=!1,xr=!1,zs=!1,dc=0,Go=0,Sr=null,Cy=0;function un(){throw Error(s(321))}function Pf(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!si(e[a],n[a]))return!1;return!0}function If(e,n,a,r,c,f){return Ma=f,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,vt.H=e===null||e.memoizedState===null?sg:rg,zs=!1,f=a(r,c),zs=!1,xr&&(f=b0(n,a,r,c)),E0(e),f}function E0(e){vt.H=Sc;var n=Qe!==null&&Qe.next!==null;if(Ma=0,mn=Qe=pe=null,hc=!1,Go=0,Sr=null,n)throw Error(s(300));e===null||gn||(e=e.dependencies,e!==null&&ic(e)&&(gn=!0))}function b0(e,n,a,r){pe=e;var c=0;do{if(xr&&(Sr=null),Go=0,xr=!1,25<=c)throw Error(s(301));if(c+=1,mn=Qe=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}vt.H=Iy,f=n(a,r)}while(xr);return f}function wy(){var e=vt.H,n=e.useState()[0];return n=typeof n.then=="function"?Vo(n):n,e=e.useState()[0],(Qe!==null?Qe.memoizedState:null)!==e&&(pe.flags|=1024),n}function zf(){var e=dc!==0;return dc=0,e}function Bf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Ff(e){if(hc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}hc=!1}Ma=0,mn=Qe=pe=null,xr=!1,Go=dc=0,Sr=null}function kn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mn===null?pe.memoizedState=mn=e:mn=mn.next=e,mn}function hn(){if(Qe===null){var e=pe.alternate;e=e!==null?e.memoizedState:null}else e=Qe.next;var n=mn===null?pe.memoizedState:mn.next;if(n!==null)mn=n,Qe=e;else{if(e===null)throw pe.alternate===null?Error(s(467)):Error(s(310));Qe=e,e={memoizedState:Qe.memoizedState,baseState:Qe.baseState,baseQueue:Qe.baseQueue,queue:Qe.queue,next:null},mn===null?pe.memoizedState=mn=e:mn=mn.next=e}return mn}function pc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(e){var n=Go;return Go+=1,Sr===null&&(Sr=[]),e=p0(Sr,e,n),n=pe,(mn===null?n.memoizedState:mn.next)===null&&(n=n.alternate,vt.H=n===null||n.memoizedState===null?sg:rg),e}function mc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Vo(e);if(e.$$typeof===mt)return;if(e.$$typeof===tt)return Cn(e)}throw Error(s(438,String(e)))}function Hf(e){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=pc(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=Zt;return n.index++,a}function Ea(e,n){return typeof n=="function"?n(e):n}function gc(e){var n=hn();return Gf(n,Qe,e)}function Gf(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,f=r.pending;if(f!==null){if(c!==null){var x=c.next;c.next=f.next,f.next=x}n.baseQueue=c=f,r.pending=null}if(f=e.baseState,c===null)e.memoizedState=f;else{n=c.next;var R=x=null,z=null,$=n,ct=!1;do{var St=$.lane&-536870913;if(St!==$.lane?(we&St)===St:(Ma&St)===St){var K=$.revertLane;if(K===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),St===Us&&(ct=!0);else if((Ma&K)===K){$=$.next,K===Us&&(ct=!0);continue}else St={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},z===null?(R=z=St,x=f):z=z.next=St,pe.lanes|=K,is|=K;St=$.action,zs&&a(f,St),f=$.hasEagerState?$.eagerState:a(f,St)}else K={lane:St,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},z===null?(R=z=K,x=f):z=z.next=K,pe.lanes|=St,is|=St;$=$.next}while($!==null&&$!==n);if(z===null?x=f:z.next=R,!si(f,e.memoizedState)&&(gn=!0,ct&&(a=gr,a!==null)))throw a;e.memoizedState=f,e.baseState=x,e.baseQueue=z,r.lastRenderedState=f}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Vf(e){var n=hn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do f=e(f,x.action),x=x.next;while(x!==c);si(f,n.memoizedState)||(gn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function T0(e,n,a){var r=pe,c=hn(),f=ye;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!si((Qe||c).memoizedState,a);if(x&&(c.memoizedState=a,gn=!0),c=c.queue,Wf(C0.bind(null,r,c,e),[e]),e=c.getSnapshot!==n||x||mn!==null&&(mn.memoizedState.tag&1)!==0,yr(e?9:8,{destroy:void 0},R0.bind(null,r,c,a,n),null),e){if(r.flags|=2048,Je===null)throw Error(s(349));f||(Ma&127)!==0||A0(r,n,a)}return a}function A0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=pc(),pe.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function R0(e,n,a,r){n.value=a,n.getSnapshot=r,w0(n)&&N0(e)}function C0(e,n,a){return a(function(){w0(n)&&N0(e)})}function w0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!si(e,a)}catch{return!0}}function N0(e){var n=As(e,2);n!==null&&$n(n,e,2)}function Xf(e){var n=kn();if(typeof e=="function"){var a=e;if(e=a(),zs){De(!0);try{a()}finally{De(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:e},n}function D0(e,n,a,r){return e.baseState=a,Gf(e,Qe,typeof r=="function"?r:Ea)}function Ny(e,n,a,r,c){if(xc(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};vt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,U0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function U0(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var f=vt.T,x={};x.types=f!==null?f.types:null,vt.T=x;try{var R=a(c,r),z=vt.S;z!==null&&z(x,R),L0(e,n,R)}catch($){kf(e,n,$)}finally{f!==null&&x.types!==null&&(f.types=x.types),vt.T=f}}else try{f=a(c,r),L0(e,n,f)}catch($){kf(e,n,$)}}function L0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){O0(e,n,r)},function(r){return kf(e,n,r)}):O0(e,n,a)}function O0(e,n,a){n.status="fulfilled",n.value=a,P0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,U0(e,a)))}function kf(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,P0(n),n=n.next;while(n!==r)}e.action=null}function P0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function I0(e,n){return n}function z0(e,n){if(ye){var a=Je.formState;if(a!==null){t:{var r=pe;if(ye){if($e){e:{for(var c=$e,f=Ei;c.nodeType!==8;){if(!f){c=null;break e}if(c=Ti(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){$e=Ti(c.nextSibling),r=c.data==="F!";break t}}Wa(r)}r=!1}r&&(n=a[0])}}return a=kn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:I0,lastRenderedState:n},a.queue=r,a=ng.bind(null,pe,r),r.dispatch=a,r=Xf(!1),f=Qf.bind(null,pe,!1,r.queue),r=kn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=Ny.bind(null,pe,c,f,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function B0(e){var n=hn();return F0(n,Qe,e)}function F0(e,n,a){if(n=Gf(e,n,I0)[0],e=gc(Ea)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Vo(n)}catch(x){throw x===vr?rc:x}else r=n;n=hn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,yr(9,{destroy:void 0},Dy.bind(null,c,a),null)),[r,f,e]}function Dy(e,n){e.action=n}function H0(e){var n=hn(),a=Qe;if(a!==null)return F0(n,a,e);hn(),n=n.memoizedState,a=hn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function yr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=pc(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function G0(){return hn().memoizedState}function vc(e,n,a,r){var c=kn();pe.flags|=e,c.memoizedState=yr(1|n,{destroy:void 0},a,r===void 0?null:r)}function _c(e,n,a,r){var c=hn();r=r===void 0?null:r;var f=c.memoizedState.inst;Qe!==null&&r!==null&&Pf(r,Qe.memoizedState.deps)?c.memoizedState=yr(n,f,a,r):(pe.flags|=e,c.memoizedState=yr(1|n,f,a,r))}function V0(e,n){vc(8390656,8,e,n)}function Wf(e,n){_c(2048,8,e,n)}function Uy(e){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=pc(),pe.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function X0(e){var n=hn().memoizedState;return Uy({ref:n,nextImpl:e}),function(){if((He&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function k0(e,n){return _c(4,2,e,n)}function W0(e,n){return _c(4,4,e,n)}function q0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Y0(e,n,a){a=a!=null?a.concat([e]):null,_c(4,4,q0.bind(null,n,e),a)}function qf(){}function Z0(e,n){var a=hn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Pf(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function K0(e,n){var a=hn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Pf(n,r[1]))return r[0];if(r=e(),zs){De(!0);try{e()}finally{De(!1)}}return a.memoizedState=[r,n],r}function Yf(e,n,a){return a===void 0||(Ma&1073741824)!==0&&(we&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=sv(),pe.lanes|=e,is|=e,a)}function Q0(e,n,a,r){return si(a,n)?a:Ja.current!==null?(e=Yf(e,a,r),si(e,n)||(gn=!0),e):(Ma&106)===0||(Ma&1073741824)!==0&&(we&261930)===0?(gn=!0,e.memoizedState=a):(e=sv(),pe.lanes|=e,is|=e,n)}function J0(e,n,a,r,c){var f=Ct.p;Ct.p=f!==0&&8>f?f:8;var x=vt.T,R={};R.types=x!==null?x.types:null,vt.T=R,Qf(e,!1,n,a);try{var z=c(),$=vt.S;if($!==null&&$(R,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var ct=Ry(z,r);Xo(e,n,ct,ui(e))}else Xo(e,n,r,ui(e))}catch(St){Xo(e,n,{then:function(){},status:"rejected",reason:St},ui())}finally{Ct.p=f,x!==null&&R.types!==null&&(x.types=R.types),vt.T=x}}function Ly(){}function Zf(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=j0(e).queue;J0(e,c,n,Xe,a===null?Ly:function(){return $0(e),a(r)})}function j0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Xe,baseState:Xe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:Xe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function $0(e){var n=j0(e);n.next===null&&(n=e.alternate.memoizedState),Xo(e,n.next.queue,{},ui())}function Kf(){return Cn(Hr)}function tg(){return hn().memoizedState}function eg(){return hn().memoizedState}function Oy(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=ui();e=Ka(a);var r=Qa(n,e,a);r!==null&&($n(r,n,a),zo(r,n,a)),n={cache:Ef()},e.payload=n;return}n=n.return}}function Py(e,n,a){var r=ui();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},xc(e)?ig(n,a):(a=pf(e,n,a,r),a!==null&&($n(a,e,r),ag(a,n,r)))}function ng(e,n,a){var r=ui();Xo(e,n,a,r)}function Xo(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(xc(e))ig(n,c);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,R=f(x,a);if(c.hasEagerState=!0,c.eagerState=R,si(R,x))return Ql(e,n,c,0),Je===null&&Kl(),!1}catch{}finally{}if(a=pf(e,n,c,r),a!==null)return $n(a,e,r),ag(a,n,r),!0}return!1}function Qf(e,n,a,r){if(r={lane:2,revertLane:Hh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},xc(e)){if(n)throw Error(s(479))}else n=pf(e,a,r,2),n!==null&&$n(n,e,2)}function xc(e){var n=e.alternate;return e===pe||n!==null&&n===pe}function ig(e,n){xr=hc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function ag(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,_o(e,a)}}var Sc={readContext:Cn,use:mc,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},sg={readContext:Cn,use:mc,useCallback:function(e,n){return kn().memoizedState=[e,n===void 0?null:n],e},useContext:Cn,useEffect:V0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,vc(4194308,4,q0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return vc(4194308,4,e,n)},useInsertionEffect:function(e,n){vc(4,2,e,n)},useMemo:function(e,n){var a=kn();n=n===void 0?null:n;var r=e();if(zs){De(!0);try{e()}finally{De(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=kn();if(a!==void 0){var c=a(n);if(zs){De(!0);try{a(n)}finally{De(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=Py.bind(null,pe,e),[r.memoizedState,e]},useRef:function(e){var n=kn();return e={current:e},n.memoizedState=e},useState:function(e){e=Xf(e);var n=e.queue,a=ng.bind(null,pe,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:qf,useDeferredValue:function(e,n){var a=kn();return Yf(a,e,n)},useTransition:function(){var e=Xf(!1);return e=J0.bind(null,pe,e.queue,!0,!1),kn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=pe,c=kn();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Je===null)throw Error(s(349));(we&127)!==0||A0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,V0(C0.bind(null,r,f,e),[e]),r.flags|=2048,yr(9,{destroy:void 0},R0.bind(null,r,f,a,n),null),a},useId:function(){var e=kn(),n=Je.identifierPrefix;if(ye){var a=Zi,r=Yi;a=(r&~(1<<32-fe(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=dc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Cy++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Kf,useFormState:z0,useActionState:z0,useOptimistic:function(e){var n=kn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Qf.bind(null,pe,!0,a),a.dispatch=n,[e,n]},useMemoCache:Hf,useCacheRefresh:function(){return kn().memoizedState=Oy.bind(null,pe)},useEffectEvent:function(e){var n=kn(),a={impl:e};return n.memoizedState=a,function(){if((He&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},rg={readContext:Cn,use:mc,useCallback:Z0,useContext:Cn,useEffect:Wf,useImperativeHandle:Y0,useInsertionEffect:k0,useLayoutEffect:W0,useMemo:K0,useReducer:gc,useRef:G0,useState:function(){return gc(Ea)},useDebugValue:qf,useDeferredValue:function(e,n){var a=hn();return Q0(a,Qe.memoizedState,e,n)},useTransition:function(){var e=gc(Ea)[0],n=hn().memoizedState;return[typeof e=="boolean"?e:Vo(e),n]},useSyncExternalStore:T0,useId:tg,useHostTransitionStatus:Kf,useFormState:B0,useActionState:B0,useOptimistic:function(e,n){var a=hn();return D0(a,Qe,e,n)},useMemoCache:Hf,useCacheRefresh:eg,useEffectEvent:X0},Iy={readContext:Cn,use:mc,useCallback:Z0,useContext:Cn,useEffect:Wf,useImperativeHandle:Y0,useInsertionEffect:k0,useLayoutEffect:W0,useMemo:K0,useReducer:Vf,useRef:G0,useState:function(){return Vf(Ea)},useDebugValue:qf,useDeferredValue:function(e,n){var a=hn();return Qe===null?Yf(a,e,n):Q0(a,Qe.memoizedState,e,n)},useTransition:function(){var e=Vf(Ea)[0],n=hn().memoizedState;return[typeof e=="boolean"?e:Vo(e),n]},useSyncExternalStore:T0,useId:tg,useHostTransitionStatus:Kf,useFormState:H0,useActionState:H0,useOptimistic:function(e,n){var a=hn();return Qe!==null?D0(a,Qe,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Hf,useCacheRefresh:eg,useEffectEvent:X0};function Jf(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:O({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var jf={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=ui(),c=Ka(r);c.payload=n,a!=null&&(c.callback=a),n=Qa(e,c,r),n!==null&&($n(n,e,r),zo(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=ui(),c=Ka(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Qa(e,c,r),n!==null&&($n(n,e,r),zo(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=ui(),r=Ka(a);r.tag=2,n!=null&&(r.callback=n),n=Qa(e,r,a),n!==null&&($n(n,e,a),zo(n,e,a))}};function og(e,n,a,r,c,f,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!wo(a,r)||!wo(c,f):!0}function lg(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&jf.enqueueReplaceState(n,n.state,null)}function Bs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=O({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function cg(e){Zl(e)}function ug(e){console.error(e)}function fg(e){Zl(e)}function yc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function hg(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function $f(e,n,a){return a=Ka(a),a.tag=3,a.payload={element:null},a.callback=function(){yc(e,n)},a}function dg(e){return e=Ka(e),e.tag=3,e}function pg(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;e.payload=function(){return c(f)},e.callback=function(){hg(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){hg(n,a,r),typeof c!="function"&&(as===null?as=new Set([this]):as.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})})}function zy(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ns(n,a,c,!0),a=wn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?Vc():a.alternate===null&&fn===0&&(fn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===oc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),zh(e,r,c)),!1;case 22:return a.flags|=65536,r===oc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),zh(e,r,c)),!1}throw Error(s(435,a.tag))}return zh(e,r,c),Vc(),!1}if(ye)return n=wn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==xf&&(e=Error(s(422),{cause:r}),Uo(Si(e,a)))):(r!==xf&&(n=Error(s(423),{cause:r}),Uo(Si(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=Si(r,a),c=$f(e.stateNode,r,c),wf(e,c),fn!==4&&(fn=2)),!1;var f=Error(s(520),{cause:r});if(f=Si(f,a),Jo===null?Jo=[f]:Jo.push(f),fn!==4&&(fn=2),n===null)return!0;r=Si(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=$f(a.stateNode,r,e),wf(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(as===null||!as.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=dg(c),pg(c,e,a,r),wf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var th=Error(s(461)),gn=!1;function Sn(e,n,a,r){n.child=e===null?_0(n,null,a,r):Is(n,e.child,a,r)}function mg(e,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var R in r)R!=="ref"&&(x[R]=r[R])}else x=r;return Ds(n),r=If(e,n,a,x,f,c),R=zf(),e!==null&&!gn?(Bf(e,n,c),ba(e,n,c)):(ye&&R&&tc(n),n.flags|=1,Sn(e,n,r,c),n.child)}function gg(e,n,a,r,c){if(e===null){var f=a.type;return typeof f=="function"&&!mf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,vg(e,n,f,r,c)):(e=jl(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!lh(e,c)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:wo,a(x,r)&&e.ref===n.ref)return ba(e,n,c)}return n.flags|=1,e=_a(f,r),e.ref=n.ref,e.return=n,n.child=e}function vg(e,n,a,r,c){if(e!==null){var f=e.memoizedProps;if(wo(f,r)&&e.ref===n.ref)if(gn=!1,n.pendingProps=r=f,lh(e,c))(e.flags&131072)!==0&&(gn=!0);else return n.lanes=e.lanes,ba(e,n,c)}return eh(e,n,a,r,c)}function _g(e,n,a,r){var c=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return xg(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&sc(n,f!==null?f.cachePool:null),f!==null?y0(n,f):Df(),M0(n);else return r=n.lanes=536870912,xg(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(sc(n,f.cachePool),y0(n,f),$a(),n.memoizedState=null):(e!==null&&sc(n,null),Df(),$a());return Sn(e,n,c,a),n.child}function ko(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function xg(e,n,a,r,c){var f=Tf();return f=f===null?null:{parent:pn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&sc(n,null),Df(),M0(n),e!==null&&Ns(e,n,r,!0),n.childLanes=c,null}function Mc(e,n){return n=Ec({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Sg(e,n,a){return Is(n,e.child,null,a),e=Mc(n,n.pendingProps),e.flags|=2,ri(n),n.memoizedState=null,e}function By(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(ye){if(r.mode==="hidden")return e=Mc(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ko(null,e);if(Lf(n),(e=$e)?(e=qv(e,Ei),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Xa!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=i0(e),a.return=n,n.child=a,En=n,$e=null)):e=null,e===null)throw Wa(n);return n.lanes=536870912,null}return Mc(n,r)}var f=e.memoizedState;if(f!==null){var x=f.dehydrated;if(Lf(n),c)if(n.flags&256)n.flags&=-257,n=Sg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(gn||Ns(e,n,a,!1),c=(a&e.childLanes)!==0,gn||c){if(Ja.current===null){if(r=Je,r!==null&&(x=xo(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,As(e,x),$n(r,e,x),th;Vc()}n=Sg(e,n,a)}else e=f.treeContext,$e=Ti(x.nextSibling),En=n,ye=!0,ka=null,Ei=!1,e!==null&&r0(n,e),n=Mc(n,r),n.flags|=134221824;return n}return e=_a(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Mr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function eh(e,n,a,r,c){return Ds(n),a=If(e,n,a,r,void 0,c),r=zf(),e!==null&&!gn?(Bf(e,n,c),ba(e,n,c)):(ye&&r&&tc(n),n.flags|=1,Sn(e,n,a,c),n.child)}function yg(e,n,a,r,c,f){return Ds(n),n.updateQueue=null,a=b0(n,r,a,c),E0(e),r=zf(),e!==null&&!gn?(Bf(e,n,f),ba(e,n,f)):(ye&&r&&tc(n),n.flags|=1,Sn(e,n,a,f),n.child)}function Mg(e,n,a,r,c){if(Ds(n),n.stateNode===null){var f=hr,x=a.contextType;typeof x=="object"&&x!==null&&(f=Cn(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=jf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Rf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Cn(x):hr,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(Jf(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&jf.enqueueReplaceState(f,f.state,null),Fo(n,r,f,c),Bo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var R=n.memoizedProps,z=Bs(a,R);f.props=z;var $=f.context,ct=a.contextType;x=hr,typeof ct=="object"&&ct!==null&&(x=Cn(ct));var St=a.getDerivedStateFromProps;ct=typeof St=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,ct||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||$!==x)&&lg(n,f,r,x),Za=!1;var K=n.memoizedState;f.state=K,Fo(n,r,f,c),Bo(),$=n.memoizedState,R||K!==$||Za?(typeof St=="function"&&(Jf(n,a,St,r),$=n.memoizedState),(z=Za||og(n,a,z,r,K,$,x))?(ct||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=x,r=z):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Cf(e,n),x=n.memoizedProps,ct=Bs(a,x),f.props=ct,St=n.pendingProps,K=f.context,$=a.contextType,z=hr,typeof $=="object"&&$!==null&&(z=Cn($)),R=a.getDerivedStateFromProps,($=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==St||K!==z)&&lg(n,f,r,z),Za=!1,K=n.memoizedState,f.state=K,Fo(n,r,f,c),Bo();var rt=n.memoizedState;x!==St||K!==rt||Za||e!==null&&e.dependencies!==null&&ic(e.dependencies)?(typeof R=="function"&&(Jf(n,a,R,r),rt=n.memoizedState),(ct=Za||og(n,a,ct,r,K,rt,z)||e!==null&&e.dependencies!==null&&ic(e.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,rt,z),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,rt,z)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&K===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&K===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=rt),f.props=r,f.state=rt,f.context=z,r=ct):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&K===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&K===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,Mr(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=Is(n,e.child,null,c),n.child=Is(n,null,a,c)):Sn(e,n,a,c),n.memoizedState=f.state,e=n.child):e=ba(e,n,c),e}function Eg(e,n,a,r){return Cs(),n.flags|=256,Sn(e,n,a,r),n.child}var nh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ih(e){return{baseLanes:e,cachePool:h0()}}function ah(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=ci),e}function bg(e,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=e!==null&&e.memoizedState===null?!1:(Nn.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(ye){if(c?ja(n):$a(),(e=$e)?(e=qv(e,Ei),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Xa!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=i0(e),a.return=n,n.child=a,En=n,$e=null)):e=null,e===null)throw Wa(n);return id(e)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?($a(),c=n.mode,f=Ec({mode:"hidden",children:f},c),r=Rs(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=ih(a),r.childLanes=ah(e,x,a),n.memoizedState=nh,ko(null,r)):(ja(n),sh(n,f))}var R=e.memoizedState;if(R!==null){var z=R.dehydrated;if(z!==null)return Fy(e,n,f,x,r,z,R,a)}return c?($a(),c=r.fallback,f=n.mode,R=e.child,z=R.sibling,r=_a(R,{mode:"hidden",children:r.children}),r.subtreeFlags=R.subtreeFlags&1206910976,z!==null?c=_a(z,c):(c=Rs(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,ko(null,r),r=n.child,c=e.child.memoizedState,c===null?c=ih(a):(f=c.cachePool,f!==null?(R=pn._currentValue,f=f.parent!==R?{parent:R,pool:R}:f):f=h0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=ah(e,x,a),n.memoizedState=nh,ko(e.child,r)):(ja(n),a=e.child,e=a.sibling,a=_a(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function sh(e,n){return n=Ec({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Ec(e,n){return e=Kn(22,e,null,n),e.lanes=0,e}function bc(e,n,a){return Is(n,e.child,null,a),e=sh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Fy(e,n,a,r,c,f,x,R){if(a)return n.flags&256?(ja(n),n.flags&=-257,bc(e,n,R)):n.memoizedState!==null?($a(),n.child=e.child,n.flags|=128,null):($a(),f=c.fallback,x=n.mode,c=Ec({mode:"visible",children:c.children},x),f=Rs(f,x,R,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Is(n,e.child,null,R),c=n.child,c.memoizedState=ih(R),c.childLanes=ah(e,r,R),n.memoizedState=nh,ko(null,c));if(ja(n),id(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Uo({value:c,source:null,stack:null})),bc(e,n,R)}if(gn||Ns(e,n,R,!1),r=(R&e.childLanes)!==0,gn||r){if(Ja.current!==null)return bc(e,n,R);if(r=Je,r!==null&&(c=xo(r,R),c!==0&&c!==x.retryLane))throw x.retryLane=c,As(e,c),$n(r,e,c),th;return nd(f)||Vc(),bc(e,n,R)}return nd(f)?(n.flags|=192,n.child=e.child,null):(e=x.treeContext,$e=Ti(f.nextSibling),En=n,ye=!0,ka=null,Ei=!1,e!==null&&r0(n,e),n=sh(n,c.children),n.flags|=134221824,n)}function Tg(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),nc(e.return,n,a)}function Ag(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&fc(a)===null&&(n=e),e=e.sibling}return n}function Tc(e,n,a,r,c,f){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=f)}function rh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function oh(e,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var x=Nn.current;if(n.flags&128)return Ho(n,x),null;var R=(x&2)!==0;if(R?(x=x&1|2,n.flags|=128):x&=1,Ho(n,x),c==="backwards"&&e!==null?(rh(e),Sn(e,n,r,a),rh(e)):Sn(e,n,r,a),r=ye?Do:0,!R&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Tg(e,a,n);else if(e.tag===19)Tg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=Ag(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,rh(n)),Tc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&fc(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}Tc(n,!0,a,null,f,r);break;case"together":Tc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Ag(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Tc(n,!1,c,a,f,r)}return n.child}function Rg(e,n,a){var r=n.pendingProps;return qa(n,n.type,r.value),Sn(e,n,r.children,a),n.child}function ba(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),is|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Ns(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=_a(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=_a(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function lh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&ic(e)))}function Hy(e,n,a){switch(n.tag){case 3:W(n,n.stateNode.containerInfo),qa(n,pn,e.memoizedState.cache),Cs();break;case 27:case 5:Ie(n);break;case 4:W(n,n.stateNode.containerInfo);break;case 10:qa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Lf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ja(n),n.flags|=128,null;r=Ns(e,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?bg(e,n,a):(ja(n),e=ba(e,n,a),e!==null?e.sibling:null)}ja(n);break;case 19:if(n.flags&128)return oh(e,n,a);if(c=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ns(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return oh(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Ho(n,Nn.current),r)break;return null;case 22:return n.lanes=0,_g(e,n,a,n.pendingProps);case 24:qa(n,pn,e.memoizedState.cache)}return ba(e,n,a)}function Cg(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)gn=!0;else{if(!lh(e,a)&&(n.flags&128)===0)return gn=!1,Hy(e,n,a);gn=(e.flags&131072)!==0}else gn=!1,ye&&(n.flags&1048576)!==0&&s0(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=Os(n.elementType),n.type=e,typeof e=="function")mf(e)?(r=Bs(e,r),n.tag=1,n=Mg(null,n,e,r,a)):(n.tag=0,n=eh(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===q){n.tag=11,n=mg(null,n,e,r,a);break t}else if(c===lt){n.tag=14,n=gg(null,n,e,r,a);break t}else if(c===tt){n.tag=10,n.type=e,n=Rg(null,n,a);break t}}throw n=Tt(e)||e,Error(s(306,n,""))}}return n;case 0:return eh(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Bs(r,n.pendingProps),Mg(e,n,r,c,a);case 3:t:{if(W(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,Cf(e,n),Fo(n,r,null,a);var x=n.memoizedState;if(r=x.cache,qa(n,pn,r),r!==f.cache&&Mf(n,[pn],a,!0),Bo(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Eg(e,n,r,a);break t}else if(r!==c){c=Si(Error(s(424)),n),Uo(c),n=Eg(e,n,r,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for($e=Ti(e.firstChild),En=n,ye=!0,ka=null,Ei=!0,a=_0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Cs(),r===c){n=ba(e,n,a);break t}Sn(e,n,r,a)}n=n.child}return n;case 26:return Mr(e,n),e===null?(a=$v(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=Uv(n.type,n.pendingProps,Be.current,n)):n.memoizedState=$v(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Ie(n),e===null&&ye&&(r=n.stateNode=Kv(n.type,n.pendingProps,Be.current),En=n,Ei=!0,c=$e,os(n.type)?(ad=c,$e=Ti(r.firstChild)):$e=c),Sn(e,n,n.pendingProps.children,a),Mr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&ye&&((c=r=$e)&&(r=OM(r,n.type,n.pendingProps,Ei),r!==null?(n.stateNode=r,En=n,$e=Ti(r.firstChild),Ei=!1,c=!0):c=!1),c||Wa(n)),Ie(n),c=n.type,f=n.pendingProps,x=e!==null?e.memoizedProps:null,r=f.children,Kh(c,f)?r=null:x!==null&&Kh(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=If(e,n,wy,null,null,a),Hr._currentValue=c),Mr(e,n),Sn(e,n,r,a),n.child;case 6:return e===null&&ye&&((e=a=$e)&&(a=PM(a,n.pendingProps,Ei),a!==null?(n.stateNode=a,En=n,$e=null,e=!0):e=!1),e||Wa(n)),null;case 13:return bg(e,n,a);case 4:return W(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Is(n,null,r,a):Sn(e,n,r,a),n.child;case 11:return mg(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Mr(e,n),Sn(e,n,r,a),n.child;case 8:return Sn(e,n,n.pendingProps.children,a),n.child;case 12:return Sn(e,n,n.pendingProps.children,a),n.child;case 10:return Rg(e,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Ds(n),c=Cn(c),r=r(c),n.flags|=1,Sn(e,n,r,a),n.child;case 14:return gg(e,n,n.type,n.pendingProps,a);case 15:return vg(e,n,n.type,n.pendingProps,a);case 19:return oh(e,n,a);case 31:return By(e,n,a);case 22:return _g(e,n,a,n.pendingProps);case 24:return Ds(n),r=Cn(pn),e===null?(c=Tf(),c===null&&(c=Je,f=Ef(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},Rf(n),qa(n,pn,c)):((e.lanes&a)!==0&&(Cf(e,n),Fo(n,null,null,a),Bo()),c=e.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),qa(n,pn,r)):(r=f.cache,qa(n,pn,r),r!==c.cache&&Mf(n,[pn],a,!0))),Sn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:ye&&tc(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Mr(e,n),Sn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ta(e){e.flags|=4}function ch(e,n,a,r,c){var f;if((f=(e.mode&32)!==0)&&(f=a===null?i_(n,r):i_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(cv())e.flags|=8192;else throw Ps=oc,Af}else e.flags&=-16777217}function wg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!a_(n))if(cv())e.flags|=8192;else throw Ps=oc,Af}function Ac(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?vo():536870912,e.lanes|=n,Rr|=n)}function Wo(e,n){if(!ye)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function tn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function Gy(e,n,a){var r=n.pendingProps;switch(_f(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(n),null;case 1:return tn(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ya(pn),sn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(mr(n)?Ta(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Sf())),tn(n),null;case 26:var c=n.type,f=n.memoizedState;return e===null?(Ta(n),f!==null?(tn(n),wg(n,f)):(tn(n),ch(n,c,null,r,a))):f?f!==e.memoizedState?(Ta(n),tn(n),wg(n,f)):(tn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Ta(n),tn(n),ch(n,c,e,r,a)),null;case 27:if(I(n),a=Be.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return tn(n),n.subtreeFlags&=-33554433,null}e=ke.current,mr(n)?o0(n):(e=Kv(c,r,a),n.stateNode=e,Ta(n))}return tn(n),n.subtreeFlags&=-33554433,null;case 5:if(I(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return tn(n),n.subtreeFlags&=-33554433,null}if(f=ke.current,mr(n))o0(n);else{var x=nl(Be.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}f[A]=n,f[G]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(Un(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ta(n)}}return tn(n),n.subtreeFlags&=-33554433,ch(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=Be.current,mr(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=En,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[A]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Cv(e.nodeValue,a)),e||Wa(n,!0)}else e=nl(e).createTextNode(r),e[A]=n,n.stateNode=e}return tn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=mr(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[A]=n}else Cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),e=!1}else a=Sf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(ri(n),n):(ri(n),null);if((n.flags&128)!==0)throw Error(s(558))}return tn(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=mr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[A]=n}else Cs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),c=!1}else c=Sf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ri(n),n):(ri(n),null)}return ri(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Ac(n,n.updateQueue),tn(n),null);case 4:return sn(),e===null&&kh(n.stateNode.containerInfo),n.flags|=67108864,tn(n),null;case 10:return ya(n.type),tn(n),null;case 19:if(Of(n),r=n.memoizedState,r===null)return tn(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)Wo(r,!1);else{if(fn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=fc(e),f!==null){for(n.flags|=128,Wo(r,!1),e=f.updateQueue,n.updateQueue=e,Ac(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)n0(a,e),a=a.sibling;return Ho(n,Nn.current&1|2),ye&&xa(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&Xt()>Bc&&(n.flags|=128,c=!0,Wo(r,!1),n.lanes=4194304)}else{if(!c)if(e=fc(f),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Ac(n,e),Wo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!ye)return tn(n),null}else 2*Xt()-r.renderingStartTime>Bc&&a!==536870912&&(n.flags|=128,c=!0,Wo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){e=r.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Xt(),e.sibling=null,f=Nn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ye?Ho(n,f):(a=f,ae(wn,n),ae(Nn,a),zn===null&&(zn=n)),ye&&xa(n,r.treeForkCount),e}return tn(n),null;case 22:case 23:return ri(n),Uf(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(tn(n),n.subtreeFlags&6&&(n.flags|=8192)):tn(n),a=n.updateQueue,a!==null&&Ac(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&ne(Ls),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ya(pn),tn(n),null;case 25:return null;case 30:return n.flags|=33554432,tn(n),null}throw Error(s(156,n.tag))}function Vy(e,n){switch(_f(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ya(pn),sn(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return I(n),null;case 31:if(n.memoizedState!==null){if(ri(n),n.alternate===null)throw Error(s(340));Cs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ri(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Cs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Of(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return sn(),null;case 10:return ya(n.type),null;case 22:case 23:return ri(n),Uf(),e!==null&&ne(Ls),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ya(pn),null;case 25:return null;default:return null}}function Ng(e,n){switch(_f(n),n.tag){case 3:ya(pn),sn();break;case 26:case 27:case 5:I(n);break;case 4:sn();break;case 31:n.memoizedState!==null&&ri(n);break;case 13:ri(n);break;case 19:Of(n);break;case 10:ya(n.type);break;case 22:case 23:ri(n),Uf(),e!==null&&ne(Ls);break;case 24:ya(pn)}}function qo(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==c)}}catch(R){qe(n,n.return,R)}}function ts(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&e)===e){var x=r.inst,R=x.destroy;if(R!==void 0){x.destroy=void 0,c=n;var z=a,$=R;try{$()}catch(ct){qe(c,z,ct)}}}r=r.next}while(r!==f)}}catch(ct){qe(n,n.return,ct)}}function Dg(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{S0(n,a)}catch(r){qe(e,e.return,r)}}}function Ug(e,n,a){a.props=Bs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){qe(e,n,r)}}function Ki(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var c=e.stateNode,f=ga(e.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Fv(f)),r=c.ref;break;case 7:if(e.stateNode===null){var x=new fi(e);g(e.child,!1,UM,x,void 0,void 0),e.stateNode=x}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(R){qe(e,n,R)}}function Dn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){qe(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){qe(e,n,c)}else a.current=null}function Rc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Wv(e.stateNode,n[a])}function Lg(e){for(var n=e.return;n!==null&&(fh(n)&&Wv(e.stateNode,n.stateNode),!uh(n));)n=n.return}function Yo(e){for(var n=e.return;n!==null&&(fh(n)&&LM(e.stateNode,n.stateNode),!uh(n));)n=n.return}function uh(e){return e.tag===5||e.tag===3||e.tag===27}function fh(e){return e&&e.tag===7&&e.stateNode!==null}function hh(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){qe(e,e.return,c)}}function dh(e,n,a){try{var r=e.stateNode;pM(r,e.type,a,n),r[G]=n}catch(c){qe(e,e.return,c)}}function Og(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&os(e.type)||e.tag===4}function ph(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Og(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&os(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function mh(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=qi)),Rc(e,r),Se=!0;else if(c!==4&&(c===27&&(Rc(e,r),r=null,os(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(mh(e,n,a,r),e=e.sibling;e!==null;)mh(e,n,a,r),e=e.sibling}function Cc(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Rc(e,r),Se=!0;else if(c!==4&&(c===27&&(Rc(e,r),r=null,os(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Cc(e,n,a,r),e=e.sibling;e!==null;)Cc(e,n,a,r),e=e.sibling}function Pg(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Un(n,r,a),n[A]=e,n[G]=a}catch(f){qe(e,e.return,f)}}var wc=!1,oi=null;function Ig(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(wc=!0)}var Qi=null;function zg(){var e=Qi;return Qi=null,e}var Qn=0;function Er(e,n,a,r,c){return Qn=0,Bg(e.child,n,a,r,c)}function Bg(e,n,a,r,c){for(var f=!1;e!==null;){if(e.tag===5){var x=e.stateNode;if(r!==null){var R=jh(x);r.push(R),R.view&&(f=!0)}else f||jh(x).view&&(f=!0);wc=!0,zv(x,Qn===0?n:n+"_"+Qn,a),Qn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||Bg(e.child,n,a,r,c)&&(f=!0));e=e.sibling}return f}function Ji(e,n){for(;e!==null;)e.tag===5?Bv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Ji(e.child,n)),e=e.sibling}function Nc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Nc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=va(n.default,n.share),n!=="none"&&(Er(e,a,n,null,!1)||Ji(e.child,!1))}e=e.sibling}}function gh(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,c=ga(r,a),f=va(r.default,a.paired?r.share:r.enter);f!=="none"?Er(e,c,f,null,!1)?(Nc(e),a.paired||n||Dr(e,r.onEnter)):Ji(e.child,!1):Nc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gh(e,n),e=e.sibling;else Nc(e)}function vh(e){if(oi!==null&&oi.size!==0){var n=oi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=va(a.default,a.share);if(f!=="none"&&(Er(e,r,f,null,!1)?(f=e.stateNode,c.paired=f,f.paired=c,Dr(e,a.onShare)):Ji(e.child,!1)),n.delete(r),n.size===0)break}}}vh(e)}e=e.sibling}}}function _h(e){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode),r=oi!==null?oi.get(a):void 0,c=va(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Er(e,a,c,null,!1)?r!==void 0?(c=e.stateNode,r.paired=c,c.paired=r,oi.delete(a),Dr(e,n.onShare)):Dr(e,n.onExit):Ji(e.child,!1)),oi!==null&&vh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)_h(e),e=e.sibling;else oi!==null&&vh(e)}function Fg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode);n=va(n.default,n.update),e.flags&=-5,n!=="none"&&Er(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Fg(e);e=e.sibling}}function xh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Ji(e.child,!1))}xh(e)}e=e.sibling}}function Dc(e){if(e.tag===30)e.stateNode.paired=null,Ji(e.child,!1),xh(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Dc(e),e=e.sibling;else xh(e)}function Hg(e){for(e=e.child;e!==null;)e.tag===30?Ji(e.child,!1):(e.subtreeFlags&33554432)!==0&&Hg(e),e=e.sibling}function Sh(e,n,a,r,c,f,x){for(var R=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(f!==null&&Qn<f.length){var $=f[Qn],ct=jh(z);($.view||ct.view)&&(R=!0);var St;if(St=(e.flags&4)===0)if(ct.clip)St=!0;else{St=$.rect;var K=ct.rect;St=St.y!==K.y||St.x!==K.x||St.height!==K.height||St.width!==K.width}St&&(e.flags|=4),ct.abs?ct=!$.abs:($=$.rect,ct=ct.rect,ct=$.height!==ct.height||$.width!==ct.width),ct&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&zv(z,Qn===0?a:a+"_"+Qn,c),R&&(e.flags&4)!==0||(Qi===null&&(Qi=[]),Qi.push(z,Qn===0?r:r+"_"+Qn,n.memoizedProps)),Qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?e.flags|=n.flags&32:Sh(e,n.child,a,r,c,f,x)&&(R=!0));n=n.sibling}return R}function Gg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,c=ga(a,r),f=va(a.default,a.update),x;x=e.memoizedState,e.memoizedState=null,r=e;var R=e.child;Qn=0,c=Sh(r,R,c,c,f,x,!1),(e.flags&4)!==0&&c&&Dr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Gg(e);e=e.sibling}}var bn=!1,Ve=!1,ji=!1,yh=!1,Vg=typeof WeakSet=="function"?WeakSet:Set,Tn=null,$i=!1,Zo=!1,Uc=!1,Mh=!1;function Xy(e,n,a){if(e=e.containerInfo,Yh=Gr,e=qm(e),lf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break t}var R=0,z=-1,$=-1,ct=0,St=0,K=e,rt=null;e:for(;;){for(var Ot;K!==r||f!==0&&K.nodeType!==3||(z=R+f),K!==x||c!==0&&K.nodeType!==3||($=R+c),K.nodeType===3&&(R+=K.nodeValue.length),(Ot=K.firstChild)!==null;)rt=K,K=Ot;for(;;){if(K===e)break e;if(rt===r&&++ct===f&&(z=R),rt===x&&++St===c&&($=R),(Ot=K.nextSibling)!==null)break;K=rt,rt=K.parentNode}K=Ot}r=z===-1||$===-1?null:{start:z,end:$}}else r=null}r=r||{start:0,end:0}}else r=null;for(Zh={focusedElem:e,selectionRange:r},Gr=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(e=Tn,a&&(r=e.deletions,r!==null))for(f=0;f<r.length;f++)a&&_h(r[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&Ig(e),Lc(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&_h(r),Lc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Ig(e),Lc(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Tn=r):(a&&Fg(e),Lc(a))}}oi=null}function Lc(e){for(;Tn!==null;){var n=Tn,a=e,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var x=Bs(n.type,c);a=f.getSnapshotBeforeUpdate(x,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(R){qe(n,n.return,R)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)ed(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ed(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ga(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=va(c.default,c.update),c!=="none"&&Er(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Tn=r;break}Tn=n.return}}function Xg(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ta(e,a),r&4&&qo(5,a);break;case 1:if(ta(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){qe(a,a.return,x)}else{var c=Bs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){qe(a,a.return,x)}}r&64&&Dg(a),r&512&&Ki(a,a.return);break;case 3:if(ta(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{S0(e,n)}catch(x){qe(a,a.return,x)}}break;case 27:n===null&&r&4&&Pg(a);case 26:case 5:ta(e,a),n===null&&r&4&&hh(a),r&512&&Ki(a,a.return);break;case 12:ta(e,a);break;case 31:ta(e,a),r&4&&Yg(e,a);break;case 13:ta(e,a),r&4&&Zg(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=eM.bind(null,a),IM(e,a))));break;case 22:if(r=a.memoizedState!==null||bn,!r){var f=n!==null&&n.memoizedState!==null||Ve;n=bn,c=Ve,bn=r,(Ve=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ui(e,a,r)):ta(e,a),bn=n,Ve=c}break;case 30:ta(e,a),r&512&&Ki(a,a.return);break;case 7:r&512&&Ki(a,a.return);default:ta(e,a)}}function Eh(e,n){for(e=e.child;e!==null;)kg(e,n),e=e.sibling}function kg(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=e.stateNode,f=e.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(z){qe(e,e.return,z)}bh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Se=!0}catch(z){qe(e,e.return,z)}break;case 18:try{var R=e.stateNode;n?Iv(R,!0):Iv(e.stateNode,!1)}catch(z){qe(e,e.return,z)}break;case 22:case 23:e.memoizedState===null&&Eh(e,n);break;default:Eh(e,n)}}function bh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,r=n;switch(a.tag){case 4:kg(a,r);break t;case 22:a.memoizedState===null&&bh(a,r);break t;default:bh(a,r)}}e=e.sibling}}function Wg(e){var n=e.alternate;n!==null&&(e.alternate=null,Wg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Kt(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var nn=null,Jn=!1;function Ni(e,n,a){for(a=a.child;a!==null;)qg(e,n,a),a=a.sibling}function qg(e,n,a){if(Gt&&typeof Gt.onCommitFiberUnmount=="function")try{Gt.onCommitFiberUnmount(jt,a)}catch{}switch(a.tag){case 26:Ve||Dn(a,n),Ni(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ve&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ve||Dn(a,n),Yo(a);var r=nn,c=Jn;os(a.type)&&(nn=a.stateNode,Jn=!1),Ni(e,n,a),Qv(a.stateNode,a.type,a.memoizedProps),nn=r,Jn=c;break;case 5:Ve||Dn(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),r=nn,c=Jn,nn=null,Ni(e,n,a),nn=r,Jn=c,nn!==null)if(Jn)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),Se=!0}catch(f){qe(a,n,f)}else try{nn.removeChild(a.stateNode),Se=!0}catch(f){qe(a,n,f)}break;case 18:nn!==null&&(Jn?(e=nn,Pv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Vr(e)):Pv(nn,a.stateNode));break;case 4:r=nn,c=Jn,nn=a.stateNode.containerInfo,Jn=!0,Ni(e,n,a),nn=r,Jn=c;break;case 0:case 11:case 14:case 15:ts(2,a,n),Ve||ts(4,a,n),Ni(e,n,a);break;case 1:Ve||(Dn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Ug(a,n,r)),Ni(e,n,a);break;case 21:Ni(e,n,a);break;case 22:Ve=(r=Ve)||a.memoizedState!==null,Ni(e,n,a),Ve=r;break;case 30:Dn(a,n),Ni(e,n,a);break;case 7:Ve||Dn(a,n),Ni(e,n,a);break;default:Ni(e,n,a)}}function Yg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Vr(e)}catch(a){qe(n,n.return,a)}}}function Zg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Vr(e)}catch(a){qe(n,n.return,a)}}function ky(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Vg),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Vg),n;default:throw Error(s(435,e.tag))}}function Oc(e,n){var a=ky(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=nM.bind(null,e,r);r.then(c,c)}})}function Wn(e,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],x=e,R=n,z=R;t:for(;z!==null;){switch(z.tag){case 27:if(os(z.type)){nn=z.stateNode,Jn=!1;break t}break;case 5:nn=z.stateNode,Jn=!1;break t;case 3:case 4:nn=z.stateNode.containerInfo,Jn=!0;break t}z=z.return}if(nn===null)throw Error(s(160));qg(x,R,f),nn=null,Jn=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Kg(n,e,a),n=n.sibling}var Di=null;function Kg(e,n,a){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var x=r[f];x.ref.impl=x.nextImpl}Wn(n,e,a),qn(e),c&4&&(ts(3,e,e.return),qo(3,e),ts(5,e,e.return));break;case 1:Wn(n,e,a),qn(e),c&512&&(Ve||r===null||Dn(r,r.return)),c&64&&bn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Di,Wn(n,e,a),qn(e),c&512&&(Ve||r===null||Dn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(bn)e.stateNode=Uv(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Lt]||r[A]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Un(r,n,a),r[A]=e,xe(r),n=r;break t;case"link":if(f=n_("link","href",c).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}r=c.createElement(n),Un(r,n,a),c.head.appendChild(r);break;case"meta":if(f=n_("meta","content",c).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}r=c.createElement(n),Un(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[A]=e,xe(r),n=r}e.stateNode=n}else bn||ld(f,e.type,e.stateNode);else e.stateNode=e_(f,a,e.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Ve||n.parentNode.removeChild(n)):c.count--,a===null?bn||ld(f,e.type,e.stateNode):e_(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&dh(e,e.memoizedProps,r.memoizedProps);break;case 27:Wn(n,e,a),qn(e),c&512&&(Ve||r===null||Dn(r,r.return)),r!==null&&c&4&&dh(e,e.memoizedProps,r.memoizedProps);break;case 5:if(f=ji,ji=!1,Wn(n,e,a),ji=f,qn(e),c&512&&(Ve||r===null||Dn(r,r.return)),e.flags&32){n=e.stateNode;try{sr(n,""),Se=!0}catch(ct){qe(e,e.return,ct)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,dh(e,n,r!==null?r.memoizedProps:n)),c&1024&&(yh=!0);break;case 6:if(Wn(n,e,a),qn(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,Se=!0}catch(ct){qe(e,e.return,ct)}}break;case 3:if(Se=!1,Kc=null,f=Di,Di=il(n.containerInfo),Wn(n,e,a),Di=f,qn(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(ct){qe(e,e.return,ct)}yh&&(yh=!1,Qg(e)),Se=!1;break;case 4:c=ji,ji=bn,r=Fe(),f=Di,Di=il(e.stateNode.containerInfo),Wn(n,e,a),qn(e),Di=f,Se&&Zo&&(Uc=!0),Se=r,ji=c;break;case 12:Wn(n,e,a),qn(e);break;case 31:Wn(n,e,a),qn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oc(e,n)));break;case 13:Wn(n,e,a),qn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(zc=Xt()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oc(e,n)));break;case 22:f=e.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var R=bn,z=Ve,$=ji;bn=R||f,ji=$||f,Ve=z||x,Wn(n,e,a),Ve=z,ji=$,bn=R,qn(e),c&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||x||bn||Ve||(n=x||Ve,a=bn,r=Ve,bn=f||bn,Ve=n,es(e,2),bn=a,Ve=r),!f&&ji||Eh(e,f)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Oc(e,a))));break;case 19:Wn(n,e,a),qn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oc(e,n)));break;case 30:c&512&&(Ve||r===null||Dn(r,r.return)),c=Fe(),f=Zo,x=(a&335544064)===a,R=e.memoizedProps,Zo=x&&va(R.default,R.update)!=="none",Wn(n,e,a),qn(e),x&&r!==null&&Se&&(e.flags|=4),Zo=f,Se=c;break;case 21:break;case 7:c&512&&(Ve||r===null||Dn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Wn(n,e,a),qn(e)}}function qn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(Og(r)){a=r;break}r=r.return}r=null;for(var c=e.return;c!==null;){if(fh(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(uh(c))break;c=c.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var R=a.stateNode,z=ph(e);Cc(e,z,R,x);break;case 5:var $=a.stateNode;a.flags&32&&(sr($,""),a.flags&=-33);var ct=ph(e);Cc(e,ct,$,x);break;case 3:case 4:var St=a.stateNode.containerInfo,K=ph(e);mh(e,K,St,x);break;default:throw Error(s(161))}}catch(rt){qe(e,e.return,rt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Qg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Qg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),e=e.sibling}}function br(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Jg(n,e),n=n.sibling;else Gg(n)}function Jg(e,n){var a=e.alternate;if(a===null)gh(e,!1);else switch(e.tag){case 3:if(Mh=$i=!1,zg(),br(n,e),!$i&&!Uc){if(e=Qi,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var c=e[r+1];Bv(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Mh=!0}Qi=null;break;case 5:br(n,e);break;case 4:r=$i,$i=!1,br(n,e),$i&&(Uc=!0),$i=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?gh(e,!1):br(n,e));break;case 30:r=$i,c=zg(),$i=!1,br(n,e),$i&&(e.flags|=4);var f=e.memoizedProps,x=e.stateNode;n=ga(f,x),x=ga(a.memoizedProps,x);var R=va(f.default,f.update);R==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,Qn=0,n=Sh(e,a,n,x,R,f,!0),Qn!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Dr(e,e.memoizedProps.onUpdate),Qi=c):c!==null&&(c.push.apply(c,Qi),Qi=c),$i=(e.flags&32)!==0?!0:r;break;default:br(n,e)}}function ta(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Xg(e,n.alternate,n),n=n.sibling}function es(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ts(4,a,a.return),es(a,r);break;case 1:Dn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Ug(a,a.return,c),es(a,r);break;case 27:(r&2)!==0&&Qv(a.stateNode,a.type,a.memoizedProps);case 5:Dn(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),es(a,r);break;case 6:Yo(a);break;case 26:Dn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ve||c.parentNode.removeChild(c),es(a,r);break;case 22:a.memoizedState===null&&es(a,r);break;case 30:Dn(a,a.return),es(a,r);break;case 7:Dn(a,a.return);default:es(a,r)}e=e.sibling}}function Ui(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=e,f=n,x=f.flags,R=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ui(c,f,a),qo(4,f);break;case 1:if(Ui(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ct){qe(r,r.return,ct)}if(r=f,c=r.updateQueue,c!==null){var z=r.stateNode;try{var $=c.shared.hiddenCallbacks;if($!==null)for(c.shared.hiddenCallbacks=null,c=0;c<$.length;c++)x0($[c],z)}catch(ct){qe(r,r.return,ct)}}R&&x&64&&Dg(f),Ki(f,f.return);break;case 27:(a&2)!==0&&Pg(f);case 5:f.tag!==5&&f.tag!==27||Lg(f),Ui(c,f,a),R&&r===null&&x&4&&hh(f),Ki(f,f.return);break;case 6:Lg(f);break;case 26:z=f.stateNode,f.memoizedState!==null||z===null||bn||ld(il(z.ownerDocument),f.type,z),Ui(c,f,a),R&&r===null&&x&4&&hh(f),Ki(f,f.return);break;case 12:Ui(c,f,a);break;case 31:Ui(c,f,a),R&&x&4&&Yg(c,f);break;case 13:Ui(c,f,a),R&&x&4&&Zg(c,f);break;case 22:f.memoizedState===null&&Ui(c,f,a),Ki(f,f.return);break;case 30:Ui(c,f,a),Ki(f,f.return);break;case 7:Ki(f,f.return);default:Ui(c,f,a)}n=n.sibling}}function Th(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Lo(a))}function Ah(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Lo(e))}function bi(e,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)jg(e,n,a,r),n=n.sibling;else c&&Hg(n)}function jg(e,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Dc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:bi(e,n,a,r),f&2048&&qo(9,n);break;case 1:bi(e,n,a,r);break;case 3:bi(e,n,a,r),c&&Mh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Lo(f)));break;case 12:if(f&2048){bi(e,n,a,r),f=n.stateNode;try{var x=n.memoizedProps,R=x.id,z=x.onPostCommit;typeof z=="function"&&z(R,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch($){qe(n,n.return,$)}}else bi(e,n,a,r);break;case 31:bi(e,n,a,r);break;case 13:bi(e,n,a,r);break;case 23:break;case 22:x=n.stateNode,R=n.alternate,n.memoizedState!==null?(c&&R!==null&&R.memoizedState===null&&Dc(R),x._visibility&2?bi(e,n,a,r):Ko(e,n)):(c&&R!==null&&R.memoizedState!==null&&Dc(n),x._visibility&2?bi(e,n,a,r):(x._visibility|=2,Tr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Th(R,n);break;case 24:bi(e,n,a,r),f&2048&&Ah(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(Ji(f.child,!0),Ji(n.child,!0))),bi(e,n,a,r);break;default:bi(e,n,a,r)}}function Tr(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,x=n,R=a,z=r,$=x.flags;switch(x.tag){case 0:case 11:case 15:Tr(f,x,R,z,c),qo(8,x);break;case 23:break;case 22:var ct=x.stateNode;x.memoizedState!==null?ct._visibility&2?Tr(f,x,R,z,c):Ko(f,x):(ct._visibility|=2,Tr(f,x,R,z,c)),c&&$&2048&&Th(x.alternate,x);break;case 24:Tr(f,x,R,z,c),c&&$&2048&&Ah(x.alternate,x);break;default:Tr(f,x,R,z,c)}n=n.sibling}}function Ko(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:Ko(a,r),c&2048&&Th(r.alternate,r);break;case 24:Ko(a,r),c&2048&&Ah(r.alternate,r);break;default:Ko(a,r)}n=n.sibling}}var Fs=8192;function Hs(e,n,a){if(e.subtreeFlags&Fs)for(e=e.child;e!==null;)$g(e,n,a),e=e.sibling}function $g(e,n,a){switch(e.tag){case 26:Hs(e,n,a),e.flags&Fs&&(e.memoizedState!==null?QM(a,Di,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&r_(a,e)));break;case 5:Hs(e,n,a),e.flags&Fs&&(e=e.stateNode,(n&335544128)===n&&r_(a,e));break;case 3:case 4:var r=Di;Di=il(e.stateNode.containerInfo),Hs(e,n,a),Di=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Fs,Fs=16777216,Hs(e,n,a),Fs=r):Hs(e,n,a));break;case 30:if((e.flags&Fs)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var c=e.stateNode;c.paired=null,oi===null&&(oi=new Map),oi.set(r,c)}Hs(e,n,a);break;default:Hs(e,n,a)}}function tv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Qo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Tn=r,nv(r,e)}tv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ev(e),e=e.sibling}function ev(e){switch(e.tag){case 0:case 11:case 15:Qo(e),e.flags&2048&&ts(9,e,e.return);break;case 3:Qo(e);break;case 12:Qo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Pc(e)):Qo(e);break;default:Qo(e)}}function Pc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Tn=r,nv(r,e)}tv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ts(8,n,n.return),Pc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Pc(n));break;default:Pc(n)}e=e.sibling}}function nv(e,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:ts(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Lo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Tn=r;else t:for(a=e;Tn!==null;){r=Tn;var c=r.sibling,f=r.return;if(Wg(r),r===a){Tn=null;break t}if(c!==null){c.return=f,Tn=c;break t}Tn=f}}}var Wy={getCacheForType:function(e){var n=Cn(pn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Cn(pn).controller.signal}},qy=typeof WeakMap=="function"?WeakMap:Map,He=0,Je=null,Ae=null,we=0,We=0,li=null,ns=!1,Ar=!1,Rh=!1,Aa=0,fn=0,is=0,Gs=0,Ic=0,ci=0,Rr=0,Jo=null,jn=null,Ch=!1,zc=0,iv=0,Bc=1/0,Fc=null,as=null,rn=0,Li=null,Vs=null,ea=0,wh=0,Nh=null,av=null,Cr=null,wr=null,Nr=null,jo=0,Hc=null;function ui(){return(He&2)!==0&&we!==0?we&-we:vt.T!==null?Hh():Bl()}function sv(){if(ci===0)if((we&536870912)===0||ye){var e=ys;ys<<=1,(ys&3932160)===0&&(ys=262144),ci=e}else ci=536870912;return e=wn.current,e!==null&&(e.flags|=32),ci}function Dr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=Fv(ga(e.memoizedProps,a))),wr===null&&(wr=[]),wr.push(n.bind(null,r))}}function $n(e,n,a){(e===Je&&(We===2||We===9)||e.cancelPendingCommit!==null)&&(Ur(e,0),ss(e,we,ci,!1)),ki(e,a),((He&2)===0||e!==Je)&&(e===Je&&((He&2)===0&&(Gs|=a),fn===4&&ss(e,we,ci,!1)),na(e))}function rv(e,n,a){if((He&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ha(e,n),c=r?Ky(e,n):Uh(e,n,!0),f=r;do{if(c===0){Ar&&!r&&ss(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Yy(a)){c=Uh(e,n,!1),f=!1;continue}if(c===2){if(f=n,e.errorRecoveryDisabledLanes&f)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var R=e;c=Jo;var z=R.current.memoizedState.isDehydrated;if(z&&(Ur(R,x).flags|=256),x=Uh(R,x,!1),x!==2&&x!==6){if(Rh&&!z){R.errorRecoveryDisabledLanes|=f,Gs|=f,c=4;break t}f=jn,jn=c,f!==null&&(jn===null?jn=f:jn.push.apply(jn,f))}c=x}if(f=!1,c!==2)continue}}if(c===1){Ur(e,0),ss(e,n,0,!0);break}t:{switch(r=e,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ss(r,n,ci,!ns);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=zc+300-Xt(),10<c)){if(ss(r,n,ci,!ns),Ms(r,0,!0)!==0)break t;ea=n,r.timeoutHandle=Jh(ov.bind(null,r,a,jn,Fc,Ch,n,ci,Gs,Rr,ns,f,"Throttled",-0,0),c);break t}ov(r,a,jn,Fc,Ch,n,ci,Gs,Rr,ns,f,null,-0,0)}}break}while(!0);na(e)}function ov(e,n,a,r,c,f,x,R,z,$,ct,St,K,rt){e.timeoutHandle=-1;var Ot=n.subtreeFlags,Qt=(f&335544064)===f;if(St=null,(Qt||Ot&8192||(Ot&16785408)===16785408)&&(St={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:qi},oi=null,$g(n,f,St),Qt&&(Ot=St,Qt=e.containerInfo,Qt=(Qt.nodeType===9?Qt:Qt.ownerDocument).__reactViewTransition,Qt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=rl.bind(Ot),Qt.finished.then(Ot,Ot))),Ot=(f&62914560)===f?zc-Xt():(f&4194048)===f?iv-Xt():0,Ot=JM(St,Ot),Ot!==null)){ea=f,e.cancelPendingCommit=Ot(mv.bind(null,e,n,f,a,r,c,x,R,z,$,ct,St,null,K,rt)),ss(e,f,x,!$);return}mv(e,n,f,a,r,c,x,R,z,$,ct,St)}function Yy(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!si(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ss(e,n,a,r){n=Xi(e,n),n&=~Ic,n&=~Gs,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var f=31-fe(c),x=1<<f;r[f]=-1,c&=~x}a!==0&&Es(e,a,n)}function Gc(){return(He&6)===0?($o(0),!1):!0}function Dh(){if(Ae!==null){if(We===0)var e=Ae.return;else e=Ae,Sa=ws=null,Ff(e),_r=null,Io=0,e=Ae;for(;e!==null;)Ng(e.alternate,e),e=e.return;Ae=null}}function Ur(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,vM(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ea=0,Dh(),Je=e,Ae=a=_a(e.current,null),we=n,We=0,li=null,ns=!1,Ar=Ha(e,n),Rh=!1,Rr=ci=Ic=Gs=is=fn=0,jn=Jo=null,Ch=!1,Aa=Xi(e,n),Kl(),a}function lv(e,n){pe=null,vt.H=Sc,n===vr||n===rc?(n=m0(),We=3):n===Af?(n=m0(),We=4):We=n===th?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,li=n,Ae===null&&(fn=1,yc(e,Si(n,e.current)))}function cv(){var e=wn.current;return e===null?!0:(we&4194048)===we?zn===null:(we&62914560)===we||(we&536870912)!==0?e===zn:!1}function uv(){var e=vt.H;return vt.H=Sc,e===null?Sc:e}function fv(){var e=vt.A;return vt.A=Wy,e}function Vc(){fn=4,ns||(we&4194048)!==we&&wn.current!==null||(Ar=!0),(is&134217727)===0&&(Gs&134217727)===0||Je===null||ss(Je,we,ci,!1)}function Uh(e,n,a){var r=He;He|=2;var c=uv(),f=fv();(Je!==e||we!==n)&&(Fc=null,Ur(e,n)),n=!1;var x=fn;t:do try{if(We!==0&&Ae!==null){var R=Ae,z=li;switch(We){case 8:Dh(),x=6;break t;case 3:case 2:case 9:case 6:wn.current===null&&(n=!0);var $=We;if(We=0,li=null,Lr(e,R,z,$),a&&Ar){x=0;break t}break;default:$=We,We=0,li=null,Lr(e,R,z,$)}}Zy(),x=fn;break}catch(ct){lv(e,ct)}while(!0);return n&&e.shellSuspendCounter++,Sa=ws=null,He=r,vt.H=c,vt.A=f,Ae===null&&(Je=null,we=0,Kl()),x}function Zy(){for(;Ae!==null;)hv(Ae)}function Ky(e,n){var a=He;He|=2;var r=uv(),c=fv();Je!==e||we!==n?(Fc=null,Bc=Xt()+500,Ur(e,n)):Ar=Ha(e,n);t:do try{if(We!==0&&Ae!==null){n=Ae;var f=li;e:switch(We){case 1:We=0,li=null,Lr(e,n,f,1);break;case 2:case 9:if(d0(f)){We=0,li=null,dv(n);break}n=function(){We!==2&&We!==9||Je!==e||(We=7),na(e)},f.then(n,n);break t;case 3:We=7;break t;case 4:We=5;break t;case 7:d0(f)?(We=0,li=null,dv(n)):(We=0,li=null,Lr(e,n,f,7));break;case 5:var x=null;switch(Ae.tag){case 26:x=Ae.memoizedState;case 5:case 27:var R=Ae;if(x?a_(x):R.stateNode.complete){We=0,li=null;var z=R.sibling;if(z!==null)Ae=z;else{var $=R.return;$!==null?(Ae=$,Xc($)):Ae=null}break e}}We=0,li=null,Lr(e,n,f,5);break;case 6:We=0,li=null,Lr(e,n,f,6);break;case 8:Dh(),fn=6;break t;default:throw Error(s(462))}}Qy();break}catch(ct){lv(e,ct)}while(!0);return Sa=ws=null,vt.H=r,vt.A=c,He=a,Ae!==null?0:(Je=null,we=0,Kl(),fn)}function Qy(){for(;Ae!==null&&!It();)hv(Ae)}function hv(e){var n=Cg(e.alternate,e,Aa);e.memoizedProps=e.pendingProps,n===null?Xc(e):Ae=n}function dv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=yg(a,n,n.pendingProps,n.type,void 0,we);break;case 11:n=yg(a,n,n.pendingProps,n.type.render,n.ref,we);break;case 5:Ff(n);var r=n;r===En&&(ye?(ec(r),r.tag===5&&r.stateNode!=null&&($e=r.stateNode)):(ec(r),ye=!0));default:Ng(a,n),n=Ae=n0(n,Aa),n=Cg(a,n,Aa)}e.memoizedProps=e.pendingProps,n===null?Xc(e):Ae=n}function Lr(e,n,a,r){Sa=ws=null,Ff(n),_r=null,Io=0;var c=n.return;try{if(zy(e,c,n,a,we)){fn=1,yc(e,Si(a,e.current)),Ae=null;return}}catch(f){if(c!==null)throw Ae=c,f;fn=1,yc(e,Si(a,e.current)),Ae=null;return}n.flags&32768?(ye||r===1?e=!0:Ar||(we&536870912)!==0?e=!1:(ns=e=!0,(r===2||r===9||r===3||r===6)&&(r=wn.current,r!==null&&r.tag===13&&(r.flags|=16384))),pv(n,e)):Xc(n)}function Xc(e){var n=e;do{if((n.flags&32768)!==0){pv(n,ns);return}e=n.return;var a=Gy(n.alternate,n,Aa);if(a!==null){Ae=a;return}if(n=n.sibling,n!==null){Ae=n;return}Ae=n=e}while(n!==null);fn===0&&(fn=5)}function pv(e,n){do{var a=Vy(e.alternate,e);if(a!==null){a.flags&=32767,Ae=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Ae=e;return}Ae=e=a}while(e!==null);fn=6,Ae=null}function mv(e,n,a,r,c,f,x,R,z,$,ct,St){e.cancelPendingCommit=null;do kc();while(rn!==0);if((He&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===Je&&(Ae=Je=null,we=0),Vs=n,Li=e,ea=a,Nh=c,av=r,Jy(e,n,a,x,R,z,St)}}function Jy(e,n,a,r,c,f,x){var R=n.lanes|n.childLanes;if(wh=R,R|=df,zl(e,a,R,r,c,f),wr=null,(a&335544064)===a?(Nr=Ty(e),r=10262):(Nr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,iM(wt,function(){return Ih(),null})):(e.callbackNode=null,e.callbackPriority=0),wc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=vt.T,vt.T=null,c=Ct.p,Ct.p=2,f=He,He|=4;try{Xy(e,n,a)}finally{He=f,Ct.p=c,vt.T=r}}rn=1,wc?Cr=EM(x,e.containerInfo,Nr,Lh,Oh,$y,Ph,Ih,jy):(Lh(),Oh(),Ph())}function jy(e){if(rn!==0){var n=Li.onRecoverableError;n(e,{componentStack:null})}}function $y(){rn===3&&(rn=0,Jg(Vs,Li),rn=4)}function Lh(){if(rn===1){rn=0;var e=Li,n=Vs,a=ea,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=vt.T,vt.T=null;var c=Ct.p;Ct.p=2;var f=He;He|=4;try{Zo=Uc=!1,Kg(n,e,a),a=Zh;var x=qm(e.containerInfo),R=a.focusedElem,z=a.selectionRange;if(x!==R&&R&&R.ownerDocument&&Wm(R.ownerDocument.documentElement,R)){if(z!==null&&lf(R)){var $=z.start,ct=z.end;if(ct===void 0&&(ct=$),"selectionStart"in R)R.selectionStart=$,R.selectionEnd=Math.min(ct,R.value.length);else{var St=R.ownerDocument||document,K=St&&St.defaultView||window;if(K.getSelection){var rt=K.getSelection(),Ot=R.textContent.length,Qt=Math.min(z.start,Ot),me=z.end===void 0?Qt:Math.min(z.end,Ot);!rt.extend&&Qt>me&&(x=me,me=Qt,Qt=x);var j=km(R,Qt),V=km(R,me);if(j&&V&&(rt.rangeCount!==1||rt.anchorNode!==j.node||rt.anchorOffset!==j.offset||rt.focusNode!==V.node||rt.focusOffset!==V.offset)){var it=St.createRange();it.setStart(j.node,j.offset),rt.removeAllRanges(),Qt>me?(rt.addRange(it),rt.extend(V.node,V.offset)):(it.setEnd(V.node,V.offset),rt.addRange(it))}}}}for(St=[],rt=R;rt=rt.parentNode;)rt.nodeType===1&&St.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<St.length;R++){var xt=St[R];xt.element.scrollLeft=xt.left,xt.element.scrollTop=xt.top}}Gr=!!Yh,Zh=Yh=null}finally{He=f,Ct.p=c,vt.T=r}}e.current=n,rn=2}}function Oh(){if(rn===2){rn=0;var e=Li,n=Vs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=vt.T,vt.T=null;var r=Ct.p;Ct.p=2;var c=He;He|=4;try{Xg(e,n.alternate,n)}finally{He=c,Ct.p=r,vt.T=a}}rn=3}}function Ph(){if(rn===4||rn===3){rn=0;var e=Cr;Cr=null,Pt();var n=Li,a=Vs,r=ea,c=av,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?rn=5:(rn=0,Vs=Li=null,gv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(as=null),yo(r),a=a.stateNode,Gt&&typeof Gt.onCommitFiberRoot=="function")try{Gt.onCommitFiberRoot(jt,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=vt.T,f=Ct.p,Ct.p=2,vt.T=null;try{for(var x=n.onRecoverableError,R=0;R<c.length;R++){var z=c[R];x(z.value,{componentStack:z.stack})}}finally{vt.T=a,Ct.p=f}}if(c=wr,x=Nr,Nr=null,c!==null&&(wr=null,x===null&&(x=[]),e!==null))for(z=0;z<c.length;z++)a=(0,c[z])(x),a!==void 0&&e.finished.finally(a);(ea&3)!==0&&kc(),na(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Hc?jo++:(jo=0,Hc=n):(jo=0,Hc=null),$o(0)}}function gv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Lo(n)))}function kc(){return Cr!==null&&(Cr.skipTransition(),Cr=null),Lh(),Oh(),Ph(),Ih()}function Ih(){if(rn!==5)return!1;var e=Li,n=wh;wh=0;var a=yo(ea),r=vt.T,c=Ct.p;try{Ct.p=32>a?32:a,vt.T=null,a=Nh,Nh=null;var f=Li,x=ea;if(rn=0,Vs=Li=null,ea=0,(He&6)!==0)throw Error(s(331));var R=He;if(He|=4,ev(f.current),jg(f,f.current,x,a),He=R,$o(0,!1),Gt&&typeof Gt.onPostCommitFiberRoot=="function")try{Gt.onPostCommitFiberRoot(jt,f)}catch{}return!0}finally{Ct.p=c,vt.T=r,gv(e,n)}}function vv(e,n,a){n=Si(a,n),n=$f(e.stateNode,n,2),e=Qa(e,n,2),e!==null&&(ki(e,2),na(e))}function qe(e,n,a){if(e.tag===3)vv(e,e,a);else for(;n!==null;){if(n.tag===3){vv(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(as===null||!as.has(r))){e=Si(a,e),a=dg(2),r=Qa(n,a,2),r!==null&&(pg(a,r,n,e),ki(r,2),na(r));break}}n=n.return}}function zh(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new qy;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Rh=!0,c.add(a),e=tM.bind(null,e,n,a),n.then(e,e))}function tM(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Je===e&&(we&a)===a&&((fn===4||fn===3&&(we&62914560)===we&&300>Xt()-zc)&&(He&2)===0?Ur(e,0):Ic|=a,Rr===we&&(Rr=0)),na(e)}function _v(e,n){n===0&&(n=vo()),e=As(e,n),e!==null&&(ki(e,n),na(e))}function eM(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),_v(e,a)}function nM(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),_v(e,a)}function iM(e,n){return Nt(e,n)}var Or=null,Pr=null,Bh=!1,Wc=!1,Fh=!1,rs=0;function na(e){e!==Pr&&e.next===null&&(Pr===null?Or=Pr=e:Pr=Pr.next=e),Wc=!0,Bh||(Bh=!0,sM())}function $o(e,n){if(!Fh&&Wc){Fh=!0;do for(var a=!1,r=Or;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var x=r.suspendedLanes,R=r.pingedLanes;f=(1<<31-fe(42|e)+1)-1,f&=c&~(x&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Mv(r,f))}else f=we,f=Ms(r,r===Je?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ha(r,f)||(a=!0,Mv(r,f));r=r.next}while(a);Fh=!1}}function aM(){xv()}function xv(){Wc=Bh=!1;var e=0;rs!==0&&gM()&&(e=rs);for(var n=Xt(),a=null,r=Or;r!==null;){var c=r.next,f=Sv(r,n);f===0?(r.next=null,a===null?Or=c:a.next=c,c===null&&(Pr=a)):(a=r,(e!==0||(f&3)!==0)&&(Wc=!0)),r=c}rn!==0&&rn!==5||$o(e),rs!==0&&(rs=0)}function Sv(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var x=31-fe(f),R=1<<x,z=c[x];z===-1?((R&a)===0||(R&r)!==0)&&(c[x]=go(R,n)):z<=n&&(e.expiredLanes|=R),f&=~R}if(n=Je,a=we,a=Ms(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(We===2||We===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&$t(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ha(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&$t(r),yo(a)){case 2:case 8:a=k;break;case 32:a=wt;break;case 268435456:a=Ut;break;default:a=wt}return r=yv.bind(null,e),a=Nt(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&$t(r),e.callbackPriority=2,e.callbackNode=null,2}function yv(e,n){if(rn!==0&&rn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(kc()&&e.callbackNode!==a)return null;var r=we;return r=Ms(e,e===Je?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(rv(e,r,n),Sv(e,Xt()),e.callbackNode!=null&&e.callbackNode===a?yv.bind(null,e):null)}function Mv(e,n){if(kc())return null;rv(e,n,!0)}function sM(){_M(function(){(He&6)!==0?Nt(ue,aM):xv()})}function Hh(){if(rs===0){var e=Us;e===0&&(e=nr,nr<<=1,(nr&261888)===0&&(nr=256)),rs=e}return rs}function Ev(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Gl(e)}function rM(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=Ev((c[G]||null).action),x=r.submitter;x&&(n=(n=x[G]||null)?Ev(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var R=new Wl("action","action",null,r,c);e.push({event:R,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(rs!==0){var z=new FormData(c,x);Zf(a,{pending:!0,data:z,method:c.method,action:f},null,z)}}else typeof f=="function"&&(R.preventDefault(),z=new FormData(c,x),Zf(a,{pending:!0,data:z,method:c.method,action:f},f,z))},currentTarget:c}]})}}for(var Gh=0;Gh<hf.length;Gh++){var Vh=hf[Gh],oM=Vh.toLowerCase(),lM=Vh[0].toUpperCase()+Vh.slice(1);wi(oM,"on"+lM)}wi(Km,"onAnimationEnd"),wi(Qm,"onAnimationIteration"),wi(Jm,"onAnimationStart"),wi("dblclick","onDoubleClick"),wi("focusin","onFocus"),wi("focusout","onBlur"),wi(vy,"onTransitionRun"),wi(_y,"onTransitionStart"),wi(xy,"onTransitionCancel"),wi(jm,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),Ft("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Ft("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Ft("onBeforeInput",["compositionend","keypress","textInput","paste"]),Ft("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Ft("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Ft("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tl));function bv(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var R=r[x],z=R.instance,$=R.currentTarget;if(R=R.listener,z!==f&&c.isPropagationStopped())break t;f=R,c.currentTarget=$;try{f(c)}catch(ct){Zl(ct)}c.currentTarget=null,f=z}else for(x=0;x<r.length;x++){if(R=r[x],z=R.instance,$=R.currentTarget,R=R.listener,z!==f&&c.isPropagationStopped())break t;f=R,c.currentTarget=$;try{f(c)}catch(ct){Zl(ct)}c.currentTarget=null,f=z}}}}function Re(e,n){var a=n[at];a===void 0&&(a=n[at]=new Set);var r=e+"__bubble";a.has(r)||(Tv(n,e,2,!1),a.add(r))}function Xh(e,n,a){var r=0;n&&(r|=4),Tv(a,e,r,n)}var qc="_reactListening"+Math.random().toString(36).slice(2);function kh(e){if(!e[qc]){e[qc]=!0,Ge.forEach(function(a){a!=="selectionchange"&&(cM.has(a)||Xh(a,!1,e),Xh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[qc]||(n[qc]=!0,Xh("selectionchange",!1,n))}}function Tv(e,n,a,r){switch(p_(n)){case 2:var c=eE;break;case 8:c=nE;break;default:c=ud}a=c.bind(null,n,a,e),c=void 0,!Ju||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function Wh(e,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var R=r.stateNode.containerInfo;if(R===c)break;if(x===4)for(x=r.return;x!==null;){var z=x.tag;if((z===3||z===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;R!==null;){if(x=oe(R),x===null)return;if(z=x.tag,z===5||z===6||z===26||z===27){r=f=x;continue t}R=R.parentNode}}r=r.return}Tm(function(){var $=f,ct=Ku(a),St=[];t:{var K=$m.get(e);if(K!==void 0){var rt=Wl,Ot=e;switch(e){case"keypress":if(Xl(a)===0)break t;case"keydown":case"keyup":rt=YS;break;case"focusin":Ot="focus",rt=ef;break;case"focusout":Ot="blur",rt=ef;break;case"beforeblur":case"afterblur":rt=ef;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=Cm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=PS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=jS;break;case Km:case Qm:case Jm:rt=BS;break;case jm:rt=ty;break;case"scroll":case"scrollend":rt=LS;break;case"wheel":rt=ny;break;case"copy":case"cut":case"paste":rt=HS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=Nm;break;case"submit":rt=QS;break;case"toggle":case"beforetoggle":rt=ay}var Qt=(n&4)!==0,me=!Qt&&(e==="scroll"||e==="scrollend"),j=Qt?K!==null?K+"Capture":null:K;Qt=[];for(var V=$,it;V!==null;){var xt=V;if(it=xt.stateNode,xt=xt.tag,xt!==5&&xt!==26&&xt!==27||it===null||j===null||(xt=Mo(V,j),xt!=null&&Qt.push(el(V,xt,it))),me)break;V=V.return}0<Qt.length&&(K=new rt(K,Ot,null,a,ct),St.push({event:K,listeners:Qt}))}}if((n&7)===0){t:{if(rt=e==="mouseover"||e==="pointerover",K=e==="mouseout"||e==="pointerout",rt&&a!==Zu&&(Ot=a.relatedTarget||a.fromElement)&&(oe(Ot)||Ot[ut]))break t;(K||rt)&&(Ot=ct.window===ct?ct:(rt=ct.ownerDocument)?rt.defaultView||rt.parentWindow:window,K?(rt=a.relatedTarget||a.toElement,K=$,rt=rt?oe(rt):null,rt!==null&&(me=u(rt),Qt=rt.tag,rt!==me||Qt!==5&&Qt!==27&&Qt!==6)&&(rt=null)):(K=null,rt=$),K!==rt&&(Qt=Cm,xt="onMouseLeave",j="onMouseEnter",V="mouse",(e==="pointerout"||e==="pointerover")&&(Qt=Nm,xt="onPointerLeave",j="onPointerEnter",V="pointer"),me=K==null?Ot:Wt(K),it=rt==null?Ot:Wt(rt),Ot=new Qt(xt,V+"leave",K,a,ct),Ot.target=me,Ot.relatedTarget=it,xt=null,oe(ct)===$&&(Qt=new Qt(j,V+"enter",rt,a,ct),Qt.target=it,Qt.relatedTarget=me,xt=Qt),me=xt,Qt=K&&rt?L(K,rt,uM):null,K!==null&&Av(St,Ot,K,Qt,!1),rt!==null&&me!==null&&Av(St,me,rt,Qt,!0)))}t:{if(K=$?Wt($):window,rt=K.nodeName&&K.nodeName.toLowerCase(),rt==="select"||rt==="input"&&K.type==="file")var qt=Bm;else if(Im(K))if(Fm)qt=py;else{qt=hy;var Ne=fy}else rt=K.nodeName,!rt||rt.toLowerCase()!=="input"||K.type!=="checkbox"&&K.type!=="radio"?$&&Yu($.elementType)&&(qt=Bm):qt=dy;if(qt&&(qt=qt(e,$))){zm(St,qt,a,ct);break t}Ne&&Ne(e,K,$)}switch(Ne=$?Wt($):window,e){case"focusin":(Im(Ne)||Ne.contentEditable==="true")&&(cr=Ne,cf=$,No=null);break;case"focusout":No=cf=cr=null;break;case"mousedown":uf=!0;break;case"contextmenu":case"mouseup":case"dragend":uf=!1,Ym(St,a,ct);break;case"selectionchange":if(gy)break;case"keydown":case"keyup":Ym(St,a,ct)}var te;if(af)t:{switch(e){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else lr?Om(e,a)&&(re="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(re="onCompositionStart");re&&(Dm&&a.locale!=="ko"&&(lr||re!=="onCompositionStart"?re==="onCompositionEnd"&&lr&&(te=Am()):(Ga=ct,ju="value"in Ga?Ga.value:Ga.textContent,lr=!0)),Ne=Yc($,re),0<Ne.length&&(re=new wm(re,e,null,a,ct),St.push({event:re,listeners:Ne}),te?re.data=te:(te=Pm(a),te!==null&&(re.data=te)))),(te=ry?oy(e,a):ly(e,a))&&(re=Yc($,"onBeforeInput"),0<re.length&&(Ne=new wm("onBeforeInput","beforeinput",null,a,ct),St.push({event:Ne,listeners:re}),Ne.data=te)),rM(St,e,$,a,ct)}bv(St,n)})}function el(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Yc(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Mo(e,a),c!=null&&r.unshift(el(e,c,f)),c=Mo(e,n),c!=null&&r.push(el(e,c,f))),e.tag===3)return r;e=e.return}return[]}function uM(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Av(e,n,a,r,c){for(var f=n._reactName,x=[];a!==null&&a!==r;){var R=a,z=R.alternate,$=R.stateNode;if(R=R.tag,z!==null&&z===r)break;R!==5&&R!==26&&R!==27||$===null||(z=$,c?($=Mo(a,f),$!=null&&x.unshift(el(a,$,z))):c||($=Mo(a,f),$!=null&&x.push(el(a,$,z)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var fM=/\r\n?/g,hM=/\u0000|\uFFFD/g;function Rv(e){return(typeof e=="string"?e:""+e).replace(fM,`
`).replace(hM,"")}function Cv(e,n){return n=Rv(n),Rv(e)===n}function Ye(e,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||sr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&sr(e,""+r);else return;break;case"className":ai(e,"class",r);break;case"tabIndex":ai(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":ai(e,a,r);break;case"style":Em(e,r,f);return;case"data":if(n!=="object"){ai(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Gl(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ye(e,n,"name",c.name,c,null),Ye(e,n,"formEncType",c.formEncType,c,null),Ye(e,n,"formMethod",c.formMethod,c,null),Ye(e,n,"formTarget",c.formTarget,c,null)):(Ye(e,n,"encType",c.encType,c,null),Ye(e,n,"method",c.method,c,null),Ye(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Gl(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=qi);return;case"onScroll":r!=null&&Re("scroll",e);return;case"onScrollEnd":r!=null&&Re("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Gl(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Re("beforetoggle",e),Re("toggle",e),je(e,"popover",r);break;case"xlinkActuate":Ce(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ce(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ce(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ce(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ce(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ce(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ce(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ce(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ce(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":je(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=DS.get(a)||a,je(e,a,r);else return}Se=!0}function qh(e,n,a,r,c,f){switch(a){case"style":Em(e,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")sr(e,r);else if(typeof r=="number"||typeof r=="bigint")sr(e,""+r);else return;break;case"onScroll":r!=null&&Re("scroll",e);return;case"onScrollEnd":r!=null&&Re("scrollend",e);return;case"onClick":r!=null&&(e.onclick=qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!xn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=e[G]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,r,c);break t}Se=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):je(e,a,r)}return}Se=!0}function Un(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Re("error",e),Re("load",e);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ye(e,n,f,x,a,null)}}c&&Ye(e,n,"srcSet",a.srcSet,a,null),r&&Ye(e,n,"src",a.src,a,null);return;case"input":Re("invalid",e);var R=f=x=c=null,z=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var ct=a[r];if(ct!=null)switch(r){case"name":c=ct;break;case"type":x=ct;break;case"checked":z=ct;break;case"defaultChecked":$=ct;break;case"value":f=ct;break;case"defaultValue":R=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(s(137,n));break;default:Ye(e,n,r,ct,a,null)}}xm(e,f,R,z,$,x,c,!1);return;case"select":Re("invalid",e),r=x=f=null;for(c in a)if(a.hasOwnProperty(c)&&(R=a[c],R!=null))switch(c){case"value":f=R;break;case"defaultValue":x=R;break;case"multiple":r=R;default:Ye(e,n,c,R,a,null)}n=f,a=x,e.multiple=!!r,n!=null?ar(e,!!r,n,!1):a!=null&&ar(e,!!r,a,!0);return;case"textarea":Re("invalid",e),f=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(R=a[x],R!=null))switch(x){case"value":r=R;break;case"defaultValue":c=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:Ye(e,n,x,R,a,null)}ym(e,r,c,f);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(r=a[z],r!=null))switch(z){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ye(e,n,z,r,a,null)}return;case"dialog":Re("beforetoggle",e),Re("toggle",e),Re("cancel",e),Re("close",e);break;case"iframe":case"object":Re("load",e);break;case"video":case"audio":for(r=0;r<tl.length;r++)Re(tl[r],e);break;case"image":Re("error",e),Re("load",e);break;case"details":Re("toggle",e);break;case"embed":case"source":case"link":Re("error",e),Re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ye(e,n,$,r,a,null)}return;default:if(Yu(n)){for(ct in a)a.hasOwnProperty(ct)&&(r=a[ct],r!==void 0&&qh(e,n,ct,r,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(r=a[R],r!=null&&Ye(e,n,R,r,a,null))}var dM={};function pM(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,x=null,R=null,z=null,$=null,ct=null;for(rt in a){var St=a[rt];if(a.hasOwnProperty(rt)&&St!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":z=St;default:r.hasOwnProperty(rt)||Ye(e,n,rt,null,r,St)}}for(var K in r){var rt=r[K];if(St=a[K],r.hasOwnProperty(K)&&(rt!=null||St!=null))switch(K){case"type":rt!==St&&(Se=!0),f=rt;break;case"name":rt!==St&&(Se=!0),c=rt;break;case"checked":rt!==St&&(Se=!0),$=rt;break;case"defaultChecked":rt!==St&&(Se=!0),ct=rt;break;case"value":rt!==St&&(Se=!0),x=rt;break;case"defaultValue":rt!==St&&(Se=!0),R=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==St&&Ye(e,n,K,rt,r,St)}}Wu(e,x,R,z,$,ct,f,c);return;case"select":rt=x=R=K=null;for(f in a)if(z=a[f],a.hasOwnProperty(f)&&z!=null)switch(f){case"value":break;case"multiple":rt=z;default:r.hasOwnProperty(f)||Ye(e,n,f,null,r,z)}for(c in r)if(f=r[c],z=a[c],r.hasOwnProperty(c)&&(f!=null||z!=null))switch(c){case"value":f!==z&&(Se=!0),K=f;break;case"defaultValue":f!==z&&(Se=!0),R=f;break;case"multiple":f!==z&&(Se=!0),x=f;default:f!==z&&Ye(e,n,c,f,r,z)}n=R,a=x,r=rt,K!=null?ar(e,!!a,K,!1):!!r!=!!a&&(n!=null?ar(e,!!a,n,!0):ar(e,!!a,a?[]:"",!1));return;case"textarea":rt=K=null;for(R in a)if(c=a[R],a.hasOwnProperty(R)&&c!=null&&!r.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:Ye(e,n,R,null,r,c)}for(x in r)if(c=r[x],f=a[x],r.hasOwnProperty(x)&&(c!=null||f!=null))switch(x){case"value":c!==f&&(Se=!0),K=c;break;case"defaultValue":c!==f&&(Se=!0),rt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Ye(e,n,x,c,r,f)}Sm(e,K,rt);return;case"option":for(var Ot in a)if(K=a[Ot],a.hasOwnProperty(Ot)&&K!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":e.selected=!1;break;default:Ye(e,n,Ot,null,r,K)}for(z in r)if(K=r[z],rt=a[z],r.hasOwnProperty(z)&&K!==rt&&(K!=null||rt!=null))switch(z){case"selected":K!==rt&&(Se=!0),e.selected=K&&typeof K!="function"&&typeof K!="symbol";break;default:Ye(e,n,z,K,r,rt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Qt in a)K=a[Qt],a.hasOwnProperty(Qt)&&K!=null&&!r.hasOwnProperty(Qt)&&Ye(e,n,Qt,null,r,K);for($ in r)if(K=r[$],rt=a[$],r.hasOwnProperty($)&&K!==rt&&(K!=null||rt!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(K!=null)throw Error(s(137,n));break;default:Ye(e,n,$,K,r,rt)}return;default:if(Yu(n)){for(var me in a)K=a[me],a.hasOwnProperty(me)&&K!==void 0&&!r.hasOwnProperty(me)&&qh(e,n,me,void 0,r,K);for(ct in r)K=r[ct],rt=a[ct],!r.hasOwnProperty(ct)||K===rt||K===void 0&&rt===void 0||qh(e,n,ct,K,r,rt);return}}for(var j in a)K=a[j],a.hasOwnProperty(j)&&K!=null&&!r.hasOwnProperty(j)&&Ye(e,n,j,null,r,K);for(St in r)K=r[St],rt=a[St],!r.hasOwnProperty(St)||K===rt||K==null&&rt==null||Ye(e,n,St,K,r,rt)}function wv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,x=c.initiatorType,R=c.duration;if(f&&R&&wv(x)){for(x=0,R=c.responseEnd,r+=1;r<a.length;r++){var z=a[r],$=z.startTime;if($>R)break;var ct=z.transferSize,St=z.initiatorType;ct&&wv(St)&&(z=z.responseEnd,x+=ct*(z<R?1:(R-$)/(z-$)))}if(--r,n+=8*(f+x)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Yh=null,Zh=null;function nl(e){return e.nodeType===9?e:e.ownerDocument}function Nv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Dv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Uv(e,n,a,r){return a=nl(a).createElement(e),a[A]=r,a[G]=n,Un(a,e,n),xe(a),a}function Kh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Qh=null;function gM(){var e=window.event;return e&&e.type==="popstate"?e===Qh?!1:(Qh=e,!0):(Qh=null,!1)}var Jh=typeof setTimeout=="function"?setTimeout:void 0,vM=typeof clearTimeout=="function"?clearTimeout:void 0,Lv=typeof Promise=="function"?Promise:void 0,Ov=typeof requestAnimationFrame=="function"?requestAnimationFrame:Jh,_M=typeof queueMicrotask=="function"?queueMicrotask:typeof Lv<"u"?function(e){return Lv.resolve(null).then(e).catch(xM)}:Jh;function xM(e){setTimeout(function(){throw e})}function os(e){return e==="head"}function Pv(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),Vr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")sd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,sd(a);for(var f=a.firstChild;f;){var x=f.nextSibling,R=f.nodeName;f[Lt]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&sd(e.ownerDocument.body);a=c}while(a);Vr(n)}function Iv(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function zv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Bv(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function SM(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function jh(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return SM(n,a,e)}function yM(e){return e.documentElement.clientHeight}function MM(e){this.addEventListener("load",e),this.addEventListener("error",e)}function EM(e,n,a,r,c,f,x,R,z){var $=n.nodeType===9?n:n.ownerDocument;try{var ct=$.startViewTransition({update:function(){var K=$.defaultView,rt=K.navigation&&K.navigation.transition,Ot=$.fonts.status;r();var Qt=[];if(Ot==="loaded"&&(yM($),$.fonts.status==="loading"&&Qt.push($.fonts.ready)),Ot=Qt.length,e!==null)for(var me=e.suspenseyImages,j=0,V=0;V<me.length;V++){var it=me[V];if(!it.complete){var xt=it.getBoundingClientRect();if(0<xt.bottom&&0<xt.right&&xt.top<K.innerHeight&&xt.left<K.innerWidth){if(j+=s_(it),j>Qc){Qt.length=Ot;break}it=new Promise(MM.bind(it)),Qt.push(it)}}}if(0<Qt.length)return K=Promise.race([Promise.all(Qt),new Promise(function(qt){return setTimeout(qt,500)})]).then(c,c),(rt?Promise.allSettled([rt.finished,K]):K).then(f,f);if(c(),rt)return rt.finished.then(f,f);f()},types:a});$.__reactViewTransition=ct;var St=[];return ct.ready.then(function(){for(var K=$.documentElement.getAnimations({subtree:!0}),rt=0;rt<K.length;rt++){var Ot=K[rt],Qt=Ot.effect,me=Qt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){St.push(Ot),Ot=Qt.getKeyframes();for(var j=me=void 0,V=!0,it=0;it<Ot.length;it++){var xt=Ot[it],qt=xt.width;if(me===void 0)me=qt;else if(me!==qt){V=!1;break}if(qt=xt.height,j===void 0)j=qt;else if(j!==qt){V=!1;break}delete xt.width,delete xt.height,xt.transform==="none"&&delete xt.transform}V&&me!==void 0&&j!==void 0&&(Qt.setKeyframes(Ot),V=getComputedStyle(Qt.target,Qt.pseudoElement),V.width!==me||V.height!==j)&&(V=Ot[0],V.width=me,V.height=j,V=Ot[Ot.length-1],V.width=me,V.height=j,Qt.setKeyframes(Ot))}}x()},function(K){$.__reactViewTransition===ct&&($.__reactViewTransition=null);try{if(typeof K=="object"&&K!==null)switch(K.name){case"InvalidStateError":(K.message==="View transition was skipped because document visibility state is hidden."||K.message==="Skipping view transition because document visibility state has become hidden."||K.message==="Skipping view transition because viewport size changed."||K.message==="Transition was aborted because of invalid state")&&(K=null)}K!==null&&z(K)}finally{r(),c(),x()}}),ct.finished.finally(function(){for(var K=0;K<St.length;K++)St[K].cancel();$.__reactViewTransition===ct&&($.__reactViewTransition=null),R()}),ct}catch{return r(),c(),x(),null}}function Xs(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Xs.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Xs.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===e&&f.pseudoElement===n&&r.push(a[c])}return r},Xs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Fv(e){return{name:e,group:new Xs("group",e),imagePair:new Xs("image-pair",e),old:new Xs("old",e),new:new Xs("new",e)}}function fi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}fi.prototype.addEventListener=function(e,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Gv(f,e,n,a)===-1){var x=this,R=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(R=function(z){x.removeEventListener(e,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(c=x.removeEventListener.bind(x,e,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Ir(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:R,cleanup:c}),g(this._fragmentFiber.child,!1,bM,e,R,r)}this._eventListeners=f}};function bM(e,n,a,r){return M(e).addEventListener(n,a,r),!1}fi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=Gv(r,e,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=Ir(c.optionsOrUseCapture),g(this._fragmentFiber.child,!1,TM,e,a,c),r.splice(n,1),f!==null&&f()}};function TM(e,n,a,r){return M(e).removeEventListener(n,a,r),!1}function Ir(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Hv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Gv(e,n,a,r){if(e.length===0)return-1;r=Hv(r);for(var c=0;c<e.length;c++){var f=e[c];if(f.type===n&&f.listener===a&&Hv(f.optionsOrUseCapture)===r)return c}return-1}fi.prototype.dispatchEvent=function(e){var n=v(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,Ir(f.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,Ir(f.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},fi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,Vv,e,void 0,void 0)};function Vv(e,n){return e.tag===6?!1:(e=M(e),zM(e,n))}fi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,$h,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Vv(n[a],e);a--);};function $h(e,n){return n.push(e),!1}fi.prototype.blur=function(){var e=v(this._fragmentFiber);e!==null&&(e=M(e),e=nl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,AM,e,void 0,void 0))};function AM(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}fi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,RM,e,void 0,void 0)};function RM(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}fi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,CM,e,void 0,void 0);for(var a=n=0;a<Oi.length;a++){var r=Oi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Oi[n++]=r}Oi.length=n}};function CM(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Oi=[],td=!1;function wM(e,n,a){Oi.push({fragmentInstance:e,observer:n,instance:a}),td||(td=!0,BM(function(){td=!1;var r=Oi;Oi=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}fi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,NM,e,void 0,void 0),e};function NM(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}fi.prototype.getRootNode=function(e){var n=v(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},fi.prototype.compareDocumentPosition=function(e){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,$h,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=y(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(e),R=c.compareDocumentPosition(e),z=x&Node.DOCUMENT_POSITION_CONTAINED_BY||R&Node.DOCUMENT_POSITION_CONTAINED_BY;return R=r&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&R&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||f&&c===e||z||R?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!f&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||DM(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function DM(e,n,a,r,c){var f=oe(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=v(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=L(a,f,U),n===null?n=!1:(g(n,!0,B,f,a),f=S,S=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=L(r,f,U),n===null?n=!1:(g(n,!0,C,f,r),f=S,D=S=null,n=f!==null)),n):!1}function Xv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,$h,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=M(r),Xv(e,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),Xv(c,a)):M(c).scrollIntoView(e),r+=a?-1:1}};function UM(e,n){return e=M(e),kv(e,n),!1}function kv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Wv(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.addEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,R=0;R<Oi.length;R++){var z=Oi[R];(z.fragmentInstance!==n||z.observer!==f||z.instance!==e)&&(Oi[x++]=z)}Oi.length=x,f.observe(e)}),kv(e,n))}function LM(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.removeEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?wM(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function ed(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ed(a),Kt(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function OM(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Lt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Ti(e.nextSibling),e===null)break}return null}function PM(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ti(e.nextSibling),e===null))return null;return e}function qv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ti(e.nextSibling),e===null))return null;return e}function nd(e){return e.data==="$?"||e.data==="$~"}function id(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function IM(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Ti(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var ad=null;function Yv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ti(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Zv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function zM(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function BM(e){Ov(function(){Ov(function(n){return e(n)})})}function Kv(e,n,a){switch(n=nl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Qv(e,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Ye(e,n,r,null,dM,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===qi&&(e.onclick=null),Kt(e)}function sd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Kt(e)}var Ai=new Map,Jv=new Set;function il(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ra=Ct.d;Ct.d={f:FM,r:HM,D:GM,C:VM,L:XM,m:kM,X:qM,S:WM,M:YM};function FM(){var e=Ra.f(),n=Gc();return e||n}function HM(e){var n=he(e);n!==null&&n.tag===5&&n.type==="form"?$0(n):Ra.r(e)}var zr=typeof document>"u"?null:document;function jv(e,n,a){var r=zr;if(r&&typeof n=="string"&&n){var c=_i(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Jv.has(c)||(Jv.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Un(n,"link",e),xe(n),r.head.appendChild(n)))}}function GM(e){Ra.D(e),jv("dns-prefetch",e,null)}function VM(e,n){Ra.C(e,n),jv("preconnect",e,n)}function XM(e,n,a){Ra.L(e,n,a);var r=zr;if(r&&e&&n){var c='link[rel="preload"][as="'+_i(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+_i(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+_i(a.imageSizes)+'"]')):c+='[href="'+_i(e)+'"]';var f=c;switch(n){case"style":f=Br(e);break;case"script":f=Fr(e)}if(!(Ai.has(f)||(e=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ai.set(f,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(al(f))||n==="script"&&r.querySelector(sl(f))))){var x=r.createElement("link");Un(x,"link",e),n==="style"&&(x[Yt]=!0,x.onload=x.onerror=function(){Ke(x)}),xe(x),r.head.appendChild(x)}}}function kM(e,n){Ra.m(e,n);var a=zr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+_i(r)+'"][href="'+_i(e)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Fr(e)}if(!Ai.has(f)&&(e=O({rel:"modulepreload",href:e},n),Ai.set(f,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(sl(f)))return}r=a.createElement("link"),Un(r,"link",e),xe(r),a.head.appendChild(r)}}}function WM(e,n,a){Ra.S(e,n,a);var r=zr;if(r&&e){var c=Te(r).hoistableStyles,f=Br(e);n=n||"default";var x=c.get(f);if(!x){var R={loading:0,preload:null};if(x=r.querySelector(al(f)))R.loading=5;else{e=O({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ai.get(f))&&rd(e,a);var z=x=r.createElement("link");xe(z),Un(z,"link",e),z._p=new Promise(function($,ct){z.onload=$,z.onerror=ct}),z.addEventListener("load",function(){R.loading|=1}),z.addEventListener("error",function(){R.loading|=2}),R.loading|=4,Zc(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:R},c.set(f,x)}}}function qM(e,n){Ra.X(e,n);var a=zr;if(a&&e){var r=Te(a).hoistableScripts,c=Fr(e),f=r.get(c);f||(f=a.querySelector(sl(c)),f||(e=O({src:e,async:!0},n),(n=Ai.get(c))&&od(e,n),f=a.createElement("script"),xe(f),Un(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function YM(e,n){Ra.M(e,n);var a=zr;if(a&&e){var r=Te(a).hoistableScripts,c=Fr(e),f=r.get(c);f||(f=a.querySelector(sl(c)),f||(e=O({src:e,async:!0,type:"module"},n),(n=Ai.get(c))&&od(e,n),f=a.createElement("script"),xe(f),Un(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function $v(e,n,a,r){var c=(c=Be.current)?il(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=Te(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Br(a.href);var f=Te(c).hoistableStyles,x=f.get(e);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,x),(f=c.querySelector(al(e)))?f._p||(x.instance=f,x.state.loading=5):(f=Ai.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ai.set(e,f)),ZM(c,e,f,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=Te(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Br(e){return'href="'+_i(e)+'"'}function al(e){return'link[rel="stylesheet"]['+e+"]"}function t_(e){return O({},e,{"data-precedence":e.precedence,precedence:null})}function ZM(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Yt]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[Yt]=!0,n.onload=n.onerror=Ke.bind(null,n),Un(n,"link",a),xe(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Fr(e){return'[src="'+_i(e)+'"]'}function sl(e){return"script[async]"+e}function e_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+_i(a.href)+'"]');if(r)return n.instance=r,xe(r),r;var c=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),xe(r),Un(r,"style",c),Zc(r,a.precedence,e),n.instance=r;case"stylesheet":c=Br(a.href);var f=e.querySelector(al(c));if(f)return n.state.loading|=4,n.instance=f,xe(f),f;r=t_(a),(c=Ai.get(c))&&rd(r,c),f=(e.ownerDocument||e).createElement("link"),xe(f);var x=f;return x._p=new Promise(function(R,z){x.onload=R,x.onerror=z}),Un(f,"link",r),n.state.loading|=4,Zc(f,a.precedence,e),n.instance=f;case"script":return f=Fr(a.src),(c=e.querySelector(sl(f)))?(n.instance=c,xe(c),c):(r=a,(c=Ai.get(f))&&(r=O({},a),od(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),xe(c),Un(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Zc(r,a.precedence,e));return n.instance}function Zc(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,x=0;x<r.length;x++){var R=r[x];if(R.dataset.precedence===n)f=R;else if(f!==c)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function rd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function od(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Kc=null;function n_(e,n,a){if(Kc===null){var r=new Map,c=Kc=new Map;c.set(a,r)}else c=Kc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var f=a[c];if(!(f[Lt]||f[A]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=e+x;var R=r.get(x);R?R.push(f):r.set(x,[f])}}return r}function ld(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function KM(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function i_(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function a_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function s_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function r_(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=s_(n),e.suspenseyImages.push(n)),e=jM.bind(e),n.decode().then(e,e))}function QM(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Br(r.href),f=n.querySelector(al(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=rl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,xe(f);return}f=n.ownerDocument||n,r=t_(r),(c=Ai.get(c))&&rd(r,c),f=f.createElement("link"),xe(f);var x=f;x._p=new Promise(function(R,z){x.onload=R,x.onerror=z}),Un(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=rl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Qc=0;function JM(e,n){return e.stylesheets&&e.count===0&&jc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&jc(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Qc===0&&(Qc=62500*mM());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&jc(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Qc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function o_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)jc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function rl(){this.count--,o_(this)}function jM(){this.imgCount--,o_(this)}var Jc=null;function jc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Jc=new Map,n.forEach($M,e),Jc=null,rl.call(e))}function $M(e,n){if(!(n.state.loading&4)){var a=Jc.get(e);if(a)var r=a.get(null);else{a=new Map,Jc.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var x=c[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,c),a.set(x,c),this.count++,r=rl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Hr={$$typeof:tt,Provider:null,Consumer:null,_currentValue:Xe,_currentValue2:Xe,_threadCount:0};function tE(e,n,a,r,c,f,x,R,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ir(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ir(0),this.hiddenUpdates=ir(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function l_(e,n,a,r,c,f,x,R,z,$,ct,St){return e=new tE(e,n,a,x,z,$,ct,St,R),n=1,f===!0&&(n|=24),f=Kn(3,null,null,n),e.current=f,f.stateNode=e,n=Ef(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Rf(f),e}function c_(e){return e?(e=hr,e):hr}function u_(e,n,a,r,c,f){c=c_(c),r.context===null?r.context=c:r.pendingContext=c,r=Ka(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Qa(e,r,n),a!==null&&($n(a,e,n),zo(a,e,n))}function f_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function cd(e,n){f_(e,n),(e=e.alternate)&&f_(e,n)}function h_(e){if(e.tag===13||e.tag===31){var n=As(e,67108864);n!==null&&$n(n,e,67108864),cd(e,67108864)}}function d_(e){if(e.tag===13||e.tag===31){var n=ui();n=So(n);var a=As(e,n);a!==null&&$n(a,e,n),cd(e,n)}}var Gr=!0;function eE(e,n,a,r){var c=vt.T;vt.T=null;var f=Ct.p;try{Ct.p=2,ud(e,n,a,r)}finally{Ct.p=f,vt.T=c}}function nE(e,n,a,r){var c=vt.T;vt.T=null;var f=Ct.p;try{Ct.p=8,ud(e,n,a,r)}finally{Ct.p=f,vt.T=c}}function ud(e,n,a,r){if(Gr){var c=fd(r);if(c===null)Wh(e,n,r,$c,a),m_(e,r);else if(aE(c,e,n,a,r))r.stopPropagation();else if(m_(e,r),n&4&&-1<iE.indexOf(e)){for(;c!==null;){var f=he(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=da(f.pendingLanes);if(x!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;x;){var z=1<<31-fe(x);R.entanglements[1]|=z,x&=~z}na(f),(He&6)===0&&(Bc=Xt()+500,$o(0))}}break;case 31:case 13:R=As(f,2),R!==null&&$n(R,f,2),Gc(),cd(f,2)}if(f=fd(r),f===null&&Wh(e,n,r,$c,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else Wh(e,n,r,null,a)}}function fd(e){return e=Ku(e),hd(e)}var $c=null;function hd(e){if($c=null,e=oe(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return $c=e,null}function p_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ie()){case ue:return 2;case k:return 8;case wt:case yt:return 32;case Ut:return 268435456;default:return 32}default:return 32}}var dd=!1,ls=null,cs=null,us=null,ol=new Map,ll=new Map,fs=[],iE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function m_(e,n){switch(e){case"focusin":case"focusout":ls=null;break;case"dragenter":case"dragleave":cs=null;break;case"mouseover":case"mouseout":us=null;break;case"pointerover":case"pointerout":ol.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(n.pointerId)}}function cl(e,n,a,r,c,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=he(n),n!==null&&h_(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function aE(e,n,a,r,c){switch(n){case"focusin":return ls=cl(ls,e,n,a,r,c),!0;case"dragenter":return cs=cl(cs,e,n,a,r,c),!0;case"mouseover":return us=cl(us,e,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return ol.set(f,cl(ol.get(f)||null,e,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,ll.set(f,cl(ll.get(f)||null,e,n,a,r,c)),!0}return!1}function g_(e){var n=oe(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,Fl(e.priority,function(){d_(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,Fl(e.priority,function(){d_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function tu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=fd(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Zu=r,a.target.dispatchEvent(r),Zu=null}else return n=he(a),n!==null&&h_(n),e.blockedOn=a,!1;n.shift()}return!0}function v_(e,n,a){tu(e)&&a.delete(n)}function sE(){dd=!1,ls!==null&&tu(ls)&&(ls=null),cs!==null&&tu(cs)&&(cs=null),us!==null&&tu(us)&&(us=null),ol.forEach(v_),ll.forEach(v_)}function eu(e,n){e.blockedOn===n&&(e.blockedOn=null,dd||(dd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,sE)))}var nu=null;function __(e){nu!==e&&(nu=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){nu===e&&(nu=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(hd(r||a)===null)continue;break}var f=he(a);f!==null&&(e.splice(n,3),n-=3,Zf(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Vr(e){function n(z){return eu(z,e)}ls!==null&&eu(ls,e),cs!==null&&eu(cs,e),us!==null&&eu(us,e),ol.forEach(n),ll.forEach(n);for(var a=0;a<fs.length;a++){var r=fs[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<fs.length&&(a=fs[0],a.blockedOn===null);)g_(a),a.blockedOn===null&&fs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],x=c[G]||null;if(typeof f=="function")x||__(a);else if(x){var R=null;if(f&&f.hasAttribute("formAction")){if(c=f,x=f[G]||null)R=x.formAction;else if(hd(c)!==null)continue}else R=x.action;typeof R=="function"?a[r+1]=R:(a.splice(r,3),r-=3),__(a)}}}function x_(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function pd(e){this._internalRoot=e}iu.prototype.render=pd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=ui();u_(a,r,e,n,null,null)},iu.prototype.unmount=pd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;u_(e.current,2,null,e,null,null),Gc(),n[ut]=null}};function iu(e){this._internalRoot=e}iu.prototype.unstable_scheduleHydration=function(e){if(e){var n=Bl();e={blockedOn:null,target:e,priority:n};for(var a=0;a<fs.length&&n!==0&&n<fs[a].priority;a++);fs.splice(a,0,e),a===0&&g_(e)}};var S_=t.version;if(S_!=="19.3.0")throw Error(s(527,S_,"19.3.0"));Ct.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var rE={bundleType:0,version:"19.3.0",rendererPackageName:"react-dom",currentDispatcherRef:vt,reconcilerVersion:"19.3.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var au=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!au.isDisabled&&au.supportsFiber)try{jt=au.inject(rE),Gt=au}catch{}}return fl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=cg,f=ug,x=fg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=l_(e,1,!1,null,null,a,r,null,c,f,x,x_),e[ut]=n.current,kh(e),new pd(n)},fl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",f=cg,x=ug,R=fg,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=l_(e,1,!0,n,a??null,r,c,z,f,x,R,x_),n.context=c_(null),a=n.current,r=ui(),r=So(r),c=Ka(r),c.callback=null,Qa(a,c,r),a=r,n.current.lanes=a,ki(n,a),na(n),e[ut]=n.current,kh(e),new iu(n)},fl.version="19.3.0",fl}var N_;function _E(){if(N_)return vd.exports;N_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),vd.exports=vE(),vd.exports}var xE=_E();const SE={es:{locale:"es-ES",nav:{pieces:"Prendas",fabrics:"Tejidos"},bag:"Bolsa",kicker:"Otoño · seis piezas, seis tejidos",title:"Ropa que se elige por cómo cae.",lede:"Cada prenda cuelga aquí con el peso y la caída de su tela. Pasa el cursor: es aire. Arrastra una prenda: es tu mano.",ledeTouch:"Cada prenda cuelga aquí con el peso y la caída de su tela. Desliza el dedo: es aire. Toca una prenda para verla de cerca.",sort:"Ordenar",sorts:{drape:"Más fluida",weight:"Más ligera",price:"Precio"},filter:"Peso",filters:{all:"Todo",light:"Ligero",mid:"Medio",heavy:"Pesado",sheer:"Translúcido"},gust:"Ráfaga de aire",hint:"Toca una prenda para ver su ficha",legendTitle:"Cómo leer una tela",legend:[["Gramaje","Lo que pesa un metro cuadrado. Por debajo de 120 g/m² la tela flota; por encima de 300 abriga y cae recta."],["Caída","Cuánto se dobla bajo su propio peso. Fluida: sigue al cuerpo. Estructurada: mantiene la forma que le da el corte."],["Aire","Cuánto la mueve una corriente. Es lo que notas al andar, al abrir una ventana o en una terraza en septiembre."]],meters:{weight:"Peso",drape:"Caída",air:"Aire"},meterEnds:{weight:["ligera","pesada"],drape:["estructurada","fluida"],air:["quieta","vuela"]},composition:"Composición",origin:"Origen",care:"Cuidado",gsm:"Gramaje",size:"Talla",add:"Añadir a la bolsa",added:"Añadida",compare:"Comparar la caída con",compareNone:"Nada",close:"Cerrar",bagTitle:"Tu bolsa",bagEmpty:"Tu bolsa está vacía. Las prendas siguen en el perchero.",remove:"Quitar",total:"Total",checkout:"Pagar",checkoutNote:"Demo: no se realiza ningún cobro.",footer:"MUSE es una marca ficticia. Las telas son simulaciones físicas ilustrativas; las prendas no existen.",noGL:"Tu navegador no muestra 3D, así que ves las prendas en lista."},en:{locale:"en-GB",nav:{pieces:"Pieces",fabrics:"Fabrics"},bag:"Bag",kicker:"Autumn · six pieces, six fabrics",title:"Clothes you choose by how they fall.",lede:"Every piece hangs here with the weight and drape of its fabric. Move the cursor: that's air. Drag a garment: that's your hand.",ledeTouch:"Every piece hangs here with the weight and drape of its fabric. Swipe: that's air. Tap a garment to see it up close.",sort:"Sort",sorts:{drape:"Most fluid",weight:"Lightest",price:"Price"},filter:"Weight",filters:{all:"All",light:"Light",mid:"Medium",heavy:"Heavy",sheer:"Sheer"},gust:"Gust of air",hint:"Tap a garment to see its details",legendTitle:"How to read a fabric",legend:[["Weight","What a square metre weighs. Under 120 g/m² a fabric floats; over 300 it keeps you warm and falls straight."],["Drape","How much it folds under its own weight. Fluid follows the body. Structured holds the shape of the cut."],["Air","How much a draught moves it. It's what you notice walking, opening a window, or on a terrace in September."]],meters:{weight:"Weight",drape:"Drape",air:"Air"},meterEnds:{weight:["light","heavy"],drape:["structured","fluid"],air:["still","flies"]},composition:"Composition",origin:"Origin",care:"Care",gsm:"Weight",size:"Size",add:"Add to bag",added:"Added",compare:"Compare the drape with",compareNone:"None",close:"Close",bagTitle:"Your bag",bagEmpty:"Your bag is empty. The pieces are still on the rail.",remove:"Remove",total:"Total",checkout:"Check out",checkoutNote:"Demo: nothing is charged.",footer:"MUSE is a fictional brand. Fabrics are illustrative physical simulations; the garments do not exist.",noGL:"Your browser can't show 3D, so the pieces are listed instead."}},Xr={silk:{id:"silk",name:{es:"Crepé de seda",en:"Silk crepe de chine"},composition:{es:"100 % seda",en:"100% silk"},origin:{es:"Tejido en Como, Italia",en:"Woven in Como, Italy"},care:{es:"Lavado a mano en frío",en:"Cold hand wash"},gsm:85,drape:.92,sheer:!1,weave:"crepe"},linen:{id:"linen",name:{es:"Lino lavado",en:"Washed linen"},composition:{es:"100 % lino",en:"100% linen"},origin:{es:"Tejido en Flandes, Bélgica",en:"Woven in Flanders, Belgium"},care:{es:"Lavadora a 30 °C",en:"Machine wash 30 °C"},gsm:165,drape:.42,sheer:!1,weave:"plain"},wool:{id:"wool",name:{es:"Lana doble faz",en:"Double-face wool"},composition:{es:"90 % lana, 10 % cachemira",en:"90% wool, 10% cashmere"},origin:{es:"Tejido en Biella, Italia",en:"Woven in Biella, Italy"},care:{es:"Limpieza en seco",en:"Dry clean"},gsm:540,drape:.16,sheer:!1,weave:"doubleface"},merino:{id:"merino",name:{es:"Punto de merino",en:"Merino knit"},composition:{es:"100 % lana merino extrafina",en:"100% extra-fine merino"},origin:{es:"Tricotado en Oporto, Portugal",en:"Knitted in Porto, Portugal"},care:{es:"Lavado a mano, secar en plano",en:"Hand wash, dry flat"},gsm:280,drape:.5,sheer:!1,knit:!0,weave:"knit"},organza:{id:"organza",name:{es:"Organza de seda",en:"Silk organza"},composition:{es:"100 % seda",en:"100% silk"},origin:{es:"Tejido en Lyon, Francia",en:"Woven in Lyon, France"},care:{es:"Limpieza en seco",en:"Dry clean"},gsm:38,drape:.58,sheer:!0,weave:"organza"},satin:{id:"satin",name:{es:"Satén de viscosa",en:"Viscose satin"},composition:{es:"100 % viscosa de origen certificado",en:"100% certified viscose"},origin:{es:"Tejido en Guimarães, Portugal",en:"Woven in Guimarães, Portugal"},care:{es:"Lavado a mano en frío",en:"Cold hand wash"},gsm:120,drape:.86,sheer:!1,weave:"satin"}},xs=[{id:"wrap",name:{es:"Vestido cruzado",en:"Wrap dress"},note:{es:"Cae pegado al cuerpo y se mueve un paso después que tú.",en:"Falls close to the body and moves a step after you."},price:290,color:"#bb432d",fabric:Xr.silk,silhouette:"dress"},{id:"shirt",name:{es:"Camisa de lino",en:"Linen shirt"},note:{es:"Se arruga con intención y mantiene el aire entre tela y piel.",en:"Creases on purpose and keeps air between cloth and skin."},price:140,color:"#abc0e1",fabric:Xr.linen,silhouette:"shirt"},{id:"coat",name:{es:"Abrigo largo",en:"Long coat"},note:{es:"Cae recto, pesa lo justo y no se inmuta con el viento.",en:"Falls straight, weighs just enough and ignores the wind."},price:590,color:"#b88258",fabric:Xr.wool,silhouette:"coat"},{id:"sweater",name:{es:"Jersey de merino",en:"Merino sweater"},note:{es:"Cede y vuelve: el punto se estira con el gesto.",en:"Gives and returns: the knit stretches with every gesture."},price:180,color:"#7f8a6c",fabric:Xr.merino,silhouette:"sweater"},{id:"blouse",name:{es:"Blusa de organza",en:"Organza blouse"},note:{es:"Casi no pesa: la luz y el aire la atraviesan.",en:"Almost weightless: light and air pass straight through."},price:210,color:"#e3aab8",fabric:Xr.organza,silhouette:"blouse"},{id:"skirt",name:{es:"Falda al bies",en:"Bias-cut skirt"},note:{es:"Cortada en diagonal para que el satén caiga como agua.",en:"Cut on the diagonal so the satin falls like water."},price:160,color:"#26283f",fabric:Xr.satin,silhouette:"skirt"}];function yE(o){return{wind:Math.pow(100/o.gsm,.7),damping:.012+.03*Math.min(1,o.gsm/540),bend:1-o.drape,stretch:o.knit?.72:1,iterations:14}}const ME=o=>({weight:Math.min(1,o.gsm/540),drape:o.drape,air:Math.min(1,Math.pow(100/o.gsm,.7)/2)}),EE=o=>o<120?"light":o<=300?"mid":"heavy";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yp="186",bE=0,D_=1,TE=2,yl=1,AE=2,_l=3,js=0,ei=1,Bi=2,Pa=0,Ml=1,U_=2,L_=3,O_=4,RE=5,ao=100,CE=101,wE=102,NE=103,DE=104,UE=200,LE=201,OE=202,PE=203,Hx=204,Gx=205,IE=206,zE=207,BE=208,FE=209,HE=210,GE=211,VE=212,XE=213,kE=214,ip=0,ap=1,sp=2,Rl=3,rp=4,op=5,lp=6,cp=7,Vx=0,WE=1,qE=2,ca=0,Xx=1,kx=2,Wx=3,Zp=4,qx=5,Yx=6,Zx=7,Kx=300,$s=301,co=302,yd=303,Md=304,Fu=306,up=1e3,Oa=1001,fp=1002,On=1003,YE=1004,su=1005,Hn=1006,Ed=1007,Qs=1008,pi=1009,Qx=1010,Jx=1011,Cl=1012,Kp=1013,ua=1014,oa=1015,fa=1016,Qp=1017,Jp=1018,wl=1020,jx=35902,$x=35899,tS=1021,eS=1022,Hi=1023,za=1026,Js=1027,nS=1028,jp=1029,tr=1030,$p=1031,tm=1033,Cu=33776,wu=33777,Nu=33778,Du=33779,hp=35840,dp=35841,pp=35842,mp=35843,gp=36196,vp=37492,_p=37496,xp=37488,Sp=37489,Lu=37490,yp=37491,Mp=37808,Ep=37809,bp=37810,Tp=37811,Ap=37812,Rp=37813,Cp=37814,wp=37815,Np=37816,Dp=37817,Up=37818,Lp=37819,Op=37820,Pp=37821,Ip=36492,zp=36494,Bp=36495,Fp=36283,Hp=36284,Ou=36285,Gp=36286,ZE=3200,KE=3201,Vp=0,QE=1,_s="",ti="srgb",Pu="srgb-linear",Iu="linear",Ze="srgb",bd=7680,JE=519,jE=512,$E=513,t1=514,em=515,e1=516,n1=517,nm=518,i1=519,a1=35044,s1=35048,P_="300 es",la=2e3,Nl=2001;function r1(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Dl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function o1(){const o=Dl("canvas");return o.style.display="block",o}const I_={};function z_(...o){const t="THREE."+o.shift();console.log(t,...o)}function iS(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function le(...o){o=iS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function ze(...o){o=iS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function oo(...o){const t=o.join(" ");t in I_||(I_[t]=!0,le(...o))}function l1(o,t,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const c1={[ip]:ap,[sp]:lp,[rp]:cp,[Rl]:op,[ap]:ip,[lp]:sp,[cp]:rp,[op]:Rl};class er{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,t);t.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let B_=1234567;const El=Math.PI/180,Ul=180/Math.PI;function fo(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Bn[o&255]+Bn[o>>8&255]+Bn[o>>16&255]+Bn[o>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[i&63|128]+Bn[i>>8&255]+"-"+Bn[i>>16&255]+Bn[i>>24&255]+Bn[s&255]+Bn[s>>8&255]+Bn[s>>16&255]+Bn[s>>24&255]).toLowerCase()}function Me(o,t,i){return Math.max(t,Math.min(i,o))}function im(o,t){return(o%t+t)%t}function u1(o,t,i,s,l){return s+(o-t)*(l-s)/(i-t)}function f1(o,t,i){return o!==t?(i-o)/(t-o):0}function bl(o,t,i){return(1-i)*o+i*t}function h1(o,t,i,s){return bl(o,t,1-Math.exp(-i*s))}function d1(o,t=1){return t-Math.abs(im(o,t*2)-t)}function p1(o,t,i){return o<=t?0:o>=i?1:(o=(o-t)/(i-t),o*o*(3-2*o))}function m1(o,t,i){return o<=t?0:o>=i?1:(o=(o-t)/(i-t),o*o*o*(o*(o*6-15)+10))}function g1(o,t){return o+Math.floor(Math.random()*(t-o+1))}function v1(o,t){return o+Math.random()*(t-o)}function _1(o){return o*(.5-Math.random())}function x1(o){o!==void 0&&(B_=o);let t=B_+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function S1(o){return o*El}function y1(o){return o*Ul}function M1(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function E1(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function b1(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function T1(o,t,i,s,l){const u=Math.cos,h=Math.sin,d=u(i/2),p=h(i/2),m=u((t+s)/2),_=h((t+s)/2),g=u((t-s)/2),v=h((t-s)/2),y=u((s-t)/2),T=h((s-t)/2);switch(l){case"XYX":o.set(d*_,p*g,p*v,d*m);break;case"YZY":o.set(p*v,d*_,p*g,d*m);break;case"ZXZ":o.set(p*g,p*v,d*_,d*m);break;case"XZX":o.set(d*_,p*T,p*y,d*m);break;case"YXY":o.set(p*y,d*_,p*T,d*m);break;case"ZYZ":o.set(p*T,p*y,d*_,d*m);break;default:le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function so(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:case Uint8ClampedArray:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Yn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const A1={DEG2RAD:El,RAD2DEG:Ul,generateUUID:fo,clamp:Me,euclideanModulo:im,mapLinear:u1,inverseLerp:f1,lerp:bl,damp:h1,pingpong:d1,smoothstep:p1,smootherstep:m1,randInt:g1,randFloat:v1,randFloatSpread:_1,seededRandom:x1,degToRad:S1,radToDeg:y1,isPowerOfTwo:M1,ceilPowerOfTwo:E1,floorPowerOfTwo:b1,setQuaternionFromProperEuler:T1,normalize:Yn,denormalize:so},dm=class dm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Me(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-t.x,h=this.y-t.y;return this.x=u*s-h*l+t.x,this.y=u*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dm.prototype.isVector2=!0;let ee=dm;class ho{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,u,h,d){let p=s[l+0],m=s[l+1],_=s[l+2],g=s[l+3],v=u[h+0],y=u[h+1],T=u[h+2],w=u[h+3];if(g!==w||p!==v||m!==y||_!==T){let M=p*v+m*y+_*T+g*w;M<0&&(v=-v,y=-y,T=-T,w=-w,M=-M);let S=1-d;if(M<.9995){const D=Math.acos(M),B=Math.sin(D);S=Math.sin(S*D)/B,d=Math.sin(d*D)/B,p=p*S+v*d,m=m*S+y*d,_=_*S+T*d,g=g*S+w*d}else{p=p*S+v*d,m=m*S+y*d,_=_*S+T*d,g=g*S+w*d;const D=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=D,m*=D,_*=D,g*=D}}t[i]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,u,h){const d=s[l],p=s[l+1],m=s[l+2],_=s[l+3],g=u[h],v=u[h+1],y=u[h+2],T=u[h+3];return t[i]=d*T+_*g+p*y-m*v,t[i+1]=p*T+_*v+m*g-d*y,t[i+2]=m*T+_*y+d*v-p*g,t[i+3]=_*T-d*g-p*v-m*y,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,u=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(s/2),_=d(l/2),g=d(u/2),v=p(s/2),y=p(l/2),T=p(u/2);switch(h){case"XYZ":this._x=v*_*g+m*y*T,this._y=m*y*g-v*_*T,this._z=m*_*T+v*y*g,this._w=m*_*g-v*y*T;break;case"YXZ":this._x=v*_*g+m*y*T,this._y=m*y*g-v*_*T,this._z=m*_*T-v*y*g,this._w=m*_*g+v*y*T;break;case"ZXY":this._x=v*_*g-m*y*T,this._y=m*y*g+v*_*T,this._z=m*_*T+v*y*g,this._w=m*_*g-v*y*T;break;case"ZYX":this._x=v*_*g-m*y*T,this._y=m*y*g+v*_*T,this._z=m*_*T-v*y*g,this._w=m*_*g+v*y*T;break;case"YZX":this._x=v*_*g+m*y*T,this._y=m*y*g+v*_*T,this._z=m*_*T-v*y*g,this._w=m*_*g-v*y*T;break;case"XZY":this._x=v*_*g-m*y*T,this._y=m*y*g-v*_*T,this._z=m*_*T+v*y*g,this._w=m*_*g+v*y*T;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],m=i[2],_=i[6],g=i[10],v=s+d+g;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(_-p)*y,this._y=(u-m)*y,this._z=(h-l)*y}else if(s>d&&s>g){const y=2*Math.sqrt(1+s-d-g);this._w=(_-p)/y,this._x=.25*y,this._y=(l+h)/y,this._z=(u+m)/y}else if(d>g){const y=2*Math.sqrt(1+d-s-g);this._w=(u-m)/y,this._x=(l+h)/y,this._y=.25*y,this._z=(p+_)/y}else{const y=2*Math.sqrt(1+g-s-d);this._w=(h-l)/y,this._x=(u+m)/y,this._y=(p+_)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,u=t._z,h=t._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+h*d+l*m-u*p,this._y=l*_+h*p+u*d-s*m,this._z=u*_+h*m+s*p-l*d,this._w=h*_-s*d-l*p-u*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,u=t._z,h=t._w,d=this.dot(t);d<0&&(s=-s,l=-l,u=-u,h=-h,d=-d);let p=1-i;if(d<.9995){const m=Math.acos(d),_=Math.sin(m);p=Math.sin(p*m)/_,i=Math.sin(i*m)/_,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const pm=class pm{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(F_.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(F_.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=t.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,u=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*s),_=2*(d*i-u*l),g=2*(u*s-h*i);return this.x=i+p*m+h*g-d*_,this.y=s+p*_+d*m-u*g,this.z=l+p*g+u*_-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this.z=Me(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this.z=Me(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,u=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-s*p,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return Td.copy(this).projectOnVector(t),this.sub(Td)}reflect(t){return this.sub(Td.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Me(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pm.prototype.isVector3=!0;let Z=pm;const Td=new Z,F_=new ho,mm=class mm{constructor(t,i,s,l,u,h,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,p,m)}set(t,i,s,l,u,h,d,p,m){const _=this.elements;return _[0]=t,_[1]=l,_[2]=d,_[3]=i,_[4]=u,_[5]=p,_[6]=s,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],_=s[4],g=s[7],v=s[2],y=s[5],T=s[8],w=l[0],M=l[3],S=l[6],D=l[1],B=l[4],C=l[7],U=l[2],L=l[5],O=l[8];return u[0]=h*w+d*D+p*U,u[3]=h*M+d*B+p*L,u[6]=h*S+d*C+p*O,u[1]=m*w+_*D+g*U,u[4]=m*M+_*B+g*L,u[7]=m*S+_*C+g*O,u[2]=v*w+y*D+T*U,u[5]=v*M+y*B+T*L,u[8]=v*S+y*C+T*O,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],_=t[8];return i*h*_-i*d*m-s*u*_+s*d*p+l*u*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=_*h-d*m,v=d*p-_*u,y=m*u-h*p,T=i*g+s*v+l*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/T;return t[0]=g*w,t[1]=(l*m-_*s)*w,t[2]=(d*s-l*h)*w,t[3]=v*w,t[4]=(_*i-l*p)*w,t[5]=(l*u-d*i)*w,t[6]=y*w,t[7]=(s*p-m*i)*w,t[8]=(h*i-s*u)*w,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,u,h,d){const p=Math.cos(u),m=Math.sin(u);return this.set(s*p,s*m,-s*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ad.makeScale(t,i)),this}rotate(t){return oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ad.makeRotation(-t)),this}translate(t,i){return oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ad.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mm.prototype.isMatrix3=!0;let de=mm;const Ad=new de,H_=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G_=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R1(){const o={enabled:!0,workingColorSpace:Pu,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===Ze&&(l.r=Ia(l.r),l.g=Ia(l.g),l.b=Ia(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ze&&(l.r=lo(l.r),l.g=lo(l.g),l.b=lo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===_s?Iu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return oo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return oo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,u)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Pu]:{primaries:t,whitePoint:s,transfer:Iu,toXYZ:H_,fromXYZ:G_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:t,whitePoint:s,transfer:Ze,toXYZ:H_,fromXYZ:G_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),o}const Le=R1();function Ia(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function lo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let kr;class C1{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{kr===void 0&&(kr=Dl("canvas")),kr.width=t.width,kr.height=t.height;const l=kr.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=kr}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Dl("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Ia(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ia(i[s]/255)*255):i[s]=Ia(i[s]);return{data:i,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let w1=0;class am{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=fo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width,i.height,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Rd(l[h].image)):u.push(Rd(l[h]))}else u=Rd(l);s.url=u}return i||(t.images[this.uuid]=s),s}}function Rd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?C1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}let N1=0;const Cd=new Z;class Pn extends er{constructor(t=Pn.DEFAULT_IMAGE,i=Pn.DEFAULT_MAPPING,s=Oa,l=Oa,u=Hn,h=Qs,d=Hi,p=pi,m=Pn.DEFAULT_ANISOTROPY,_=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=fo(),this.name="",this.source=new am(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Cd).x}get height(){return this.source.getSize(Cd).y}get depth(){return this.source.getSize(Cd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){le(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){le(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kx)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case up:t.x=t.x-Math.floor(t.x);break;case Oa:t.x=t.x<0?0:1;break;case fp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case up:t.y=t.y-Math.floor(t.y);break;case Oa:t.y=t.y<0?0:1;break;case fp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Kx;Pn.DEFAULT_ANISOTROPY=1;const gm=class gm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,u;const p=t.elements,m=p[0],_=p[4],g=p[8],v=p[1],y=p[5],T=p[9],w=p[2],M=p[6],S=p[10];if(Math.abs(_-v)<.01&&Math.abs(g-w)<.01&&Math.abs(T-M)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+w)<.1&&Math.abs(T+M)<.1&&Math.abs(m+y+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const B=(m+1)/2,C=(y+1)/2,U=(S+1)/2,L=(_+v)/4,O=(g+w)/4,b=(T+M)/4;return B>C&&B>U?B<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(B),l=L/s,u=O/s):C>U?C<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),s=L/l,u=b/l):U<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(U),s=O/u,l=b/u),this.set(s,l,u,i),this}let D=Math.sqrt((M-T)*(M-T)+(g-w)*(g-w)+(v-_)*(v-_));return Math.abs(D)<.001&&(D=1),this.x=(M-T)/D,this.y=(g-w)/D,this.z=(v-_)/D,this.w=Math.acos((m+y+S-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Me(this.x,t.x,i.x),this.y=Me(this.y,t.y,i.y),this.z=Me(this.z,t.z,i.z),this.w=Me(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Me(this.x,t,i),this.y=Me(this.y,t,i),this.z=Me(this.z,t,i),this.w=Me(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gm.prototype.isVector4=!0;let on=gm;class D1 extends er{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new on(0,0,t,i),this.scissorTest=!1,this.viewport=new on(0,0,t,i),this.textures=[];const l={width:t,height:i,depth:s.depth},u=new Pn(l),h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new am(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends D1{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class aS extends Pn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=On,this.minFilter=On,this.wrapR=Oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class U1 extends Pn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=On,this.minFilter=On,this.wrapR=Oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Bu=class Bu{constructor(t,i,s,l,u,h,d,p,m,_,g,v,y,T,w,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,p,m,_,g,v,y,T,w,M)}set(t,i,s,l,u,h,d,p,m,_,g,v,y,T,w,M){const S=this.elements;return S[0]=t,S[4]=i,S[8]=s,S[12]=l,S[1]=u,S[5]=h,S[9]=d,S[13]=p,S[2]=m,S[6]=_,S[10]=g,S[14]=v,S[3]=y,S[7]=T,S[11]=w,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bu().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/Wr.setFromMatrixColumn(t,0).length(),u=1/Wr.setFromMatrixColumn(t,1).length(),h=1/Wr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,u=t.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),_=Math.cos(u),g=Math.sin(u);if(t.order==="XYZ"){const v=h*_,y=h*g,T=d*_,w=d*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=y+T*m,i[5]=v-w*m,i[9]=-d*p,i[2]=w-v*m,i[6]=T+y*m,i[10]=h*p}else if(t.order==="YXZ"){const v=p*_,y=p*g,T=m*_,w=m*g;i[0]=v+w*d,i[4]=T*d-y,i[8]=h*m,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=y*d-T,i[6]=w+v*d,i[10]=h*p}else if(t.order==="ZXY"){const v=p*_,y=p*g,T=m*_,w=m*g;i[0]=v-w*d,i[4]=-h*g,i[8]=T+y*d,i[1]=y+T*d,i[5]=h*_,i[9]=w-v*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const v=h*_,y=h*g,T=d*_,w=d*g;i[0]=p*_,i[4]=T*m-y,i[8]=v*m+w,i[1]=p*g,i[5]=w*m+v,i[9]=y*m-T,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const v=h*p,y=h*m,T=d*p,w=d*m;i[0]=p*_,i[4]=w-v*g,i[8]=T*g+y,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=y*g+T,i[10]=v-w*g}else if(t.order==="XZY"){const v=h*p,y=h*m,T=d*p,w=d*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=v*g+w,i[5]=h*_,i[9]=y*g-T,i[2]=T*g-y,i[6]=d*_,i[10]=w*g+v}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(L1,t,O1)}lookAt(t,i,s){const l=this.elements;return hi.subVectors(t,i),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),ds.crossVectors(s,hi),ds.lengthSq()===0&&(Math.abs(s.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),ds.crossVectors(s,hi)),ds.normalize(),ru.crossVectors(hi,ds),l[0]=ds.x,l[4]=ru.x,l[8]=hi.x,l[1]=ds.y,l[5]=ru.y,l[9]=hi.y,l[2]=ds.z,l[6]=ru.z,l[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],_=s[1],g=s[5],v=s[9],y=s[13],T=s[2],w=s[6],M=s[10],S=s[14],D=s[3],B=s[7],C=s[11],U=s[15],L=l[0],O=l[4],b=l[8],N=l[12],P=l[1],F=l[5],X=l[9],nt=l[13],Y=l[2],tt=l[6],q=l[10],Q=l[14],ft=l[3],lt=l[7],dt=l[11],Et=l[15];return u[0]=h*L+d*P+p*Y+m*ft,u[4]=h*O+d*F+p*tt+m*lt,u[8]=h*b+d*X+p*q+m*dt,u[12]=h*N+d*nt+p*Q+m*Et,u[1]=_*L+g*P+v*Y+y*ft,u[5]=_*O+g*F+v*tt+y*lt,u[9]=_*b+g*X+v*q+y*dt,u[13]=_*N+g*nt+v*Q+y*Et,u[2]=T*L+w*P+M*Y+S*ft,u[6]=T*O+w*F+M*tt+S*lt,u[10]=T*b+w*X+M*q+S*dt,u[14]=T*N+w*nt+M*Q+S*Et,u[3]=D*L+B*P+C*Y+U*ft,u[7]=D*O+B*F+C*tt+U*lt,u[11]=D*b+B*X+C*q+U*dt,u[15]=D*N+B*nt+C*Q+U*Et,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[12],h=t[1],d=t[5],p=t[9],m=t[13],_=t[2],g=t[6],v=t[10],y=t[14],T=t[3],w=t[7],M=t[11],S=t[15],D=p*y-m*v,B=d*y-m*g,C=d*v-p*g,U=h*y-m*_,L=h*v-p*_,O=h*g-d*_;return i*(w*D-M*B+S*C)-s*(T*D-M*U+S*L)+l*(T*B-w*U+S*O)-u*(T*C-w*L+M*O)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[1],h=t[5],d=t[9],p=t[2],m=t[6],_=t[10];return i*(h*_-d*m)-s*(u*_-d*p)+l*(u*m-h*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=t[9],v=t[10],y=t[11],T=t[12],w=t[13],M=t[14],S=t[15],D=i*d-s*h,B=i*p-l*h,C=i*m-u*h,U=s*p-l*d,L=s*m-u*d,O=l*m-u*p,b=_*w-g*T,N=_*M-v*T,P=_*S-y*T,F=g*M-v*w,X=g*S-y*w,nt=v*S-y*M,Y=D*nt-B*X+C*F+U*P-L*N+O*b;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const tt=1/Y;return t[0]=(d*nt-p*X+m*F)*tt,t[1]=(l*X-s*nt-u*F)*tt,t[2]=(w*O-M*L+S*U)*tt,t[3]=(v*L-g*O-y*U)*tt,t[4]=(p*P-h*nt-m*N)*tt,t[5]=(i*nt-l*P+u*N)*tt,t[6]=(M*C-T*O-S*B)*tt,t[7]=(_*O-v*C+y*B)*tt,t[8]=(h*X-d*P+m*b)*tt,t[9]=(s*P-i*X-u*b)*tt,t[10]=(T*L-w*C+S*D)*tt,t[11]=(g*C-_*L-y*D)*tt,t[12]=(d*N-h*F-p*b)*tt,t[13]=(i*F-s*N+l*b)*tt,t[14]=(w*B-T*U-M*D)*tt,t[15]=(_*U-g*B+v*D)*tt,this}scale(t){const i=this.elements,s=t.x,l=t.y,u=t.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=t.x,d=t.y,p=t.z,m=u*h,_=u*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,_*d+s,_*p-l*h,0,m*p-l*d,_*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,u,h){return this.set(1,s,u,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,m=u+u,_=h+h,g=d+d,v=u*m,y=u*_,T=u*g,w=h*_,M=h*g,S=d*g,D=p*m,B=p*_,C=p*g,U=s.x,L=s.y,O=s.z;return l[0]=(1-(w+S))*U,l[1]=(y+C)*U,l[2]=(T-B)*U,l[3]=0,l[4]=(y-C)*L,l[5]=(1-(v+S))*L,l[6]=(M+D)*L,l[7]=0,l[8]=(T+B)*O,l[9]=(M-D)*O,l[10]=(1-(v+w))*O,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let h=Wr.set(l[0],l[1],l[2]).length();const d=Wr.set(l[4],l[5],l[6]).length(),p=Wr.set(l[8],l[9],l[10]).length();u<0&&(h=-h),Pi.copy(this);const m=1/h,_=1/d,g=1/p;return Pi.elements[0]*=m,Pi.elements[1]*=m,Pi.elements[2]*=m,Pi.elements[4]*=_,Pi.elements[5]*=_,Pi.elements[6]*=_,Pi.elements[8]*=g,Pi.elements[9]*=g,Pi.elements[10]*=g,i.setFromRotationMatrix(Pi),s.x=h,s.y=d,s.z=p,this}makePerspective(t,i,s,l,u,h,d=la,p=!1){const m=this.elements,_=2*u/(i-t),g=2*u/(s-l),v=(i+t)/(i-t),y=(s+l)/(s-l);let T,w;if(p)T=u/(h-u),w=h*u/(h-u);else if(d===la)T=-(h+u)/(h-u),w=-2*h*u/(h-u);else if(d===Nl)T=-h/(h-u),w=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=g,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=w,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,u,h,d=la,p=!1){const m=this.elements,_=2/(i-t),g=2/(s-l),v=-(i+t)/(i-t),y=-(s+l)/(s-l);let T,w;if(p)T=1/(h-u),w=h/(h-u);else if(d===la)T=-2/(h-u),w=-(h+u)/(h-u);else if(d===Nl)T=-1/(h-u),w=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=g,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=T,m[14]=w,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Bu.prototype.isMatrix4=!0;let an=Bu;const Wr=new Z,Pi=new an,L1=new Z(0,0,0),O1=new Z(1,1,1),ds=new Z,ru=new Z,hi=new Z,V_=new an,X_=new ho;class Ss{constructor(t=0,i=0,s=0,l=Ss.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,u=l[0],h=l[4],d=l[8],p=l[1],m=l[5],_=l[9],g=l[2],v=l[6],y=l[10];switch(i){case"XYZ":this._y=Math.asin(Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,y),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,u),this._z=0);break;case"ZXY":this._x=Math.asin(Me(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,y),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Me(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Me(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,u)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-_,y),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return V_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(V_,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return X_.setFromEuler(this),this.setFromQuaternion(X_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ss.DEFAULT_ORDER="XYZ";class sm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let P1=0;const k_=new Z,qr=new ho,Ca=new an,ou=new Z,hl=new Z,I1=new Z,z1=new ho,W_=new Z(1,0,0),q_=new Z(0,1,0),Y_=new Z(0,0,1),Z_={type:"added"},B1={type:"removed"},Yr={type:"childadded",child:null},wd={type:"childremoved",child:null};class In extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const t=new Z,i=new Ss,s=new ho,l=new Z(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new an},normalMatrix:{value:new de}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return qr.setFromAxisAngle(t,i),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,i){return qr.setFromAxisAngle(t,i),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(W_,t)}rotateY(t){return this.rotateOnAxis(q_,t)}rotateZ(t){return this.rotateOnAxis(Y_,t)}translateOnAxis(t,i){return k_.copy(t).applyQuaternion(this.quaternion),this.position.add(k_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(W_,t)}translateY(t){return this.translateOnAxis(q_,t)}translateZ(t){return this.translateOnAxis(Y_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?ou.copy(t):ou.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),hl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(hl,ou,this.up):Ca.lookAt(ou,hl,this.up),this.quaternion.setFromRotationMatrix(Ca),l&&(Ca.extractRotation(l.matrixWorld),qr.setFromRotationMatrix(Ca),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(ze("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Z_),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(B1),wd.child=t,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ca.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ca),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Z_),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,t,I1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,z1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let h=0,d=u.length;h<d;h++)u[h].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];u(t.shapes,g)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(u(t.materials,this.material[p]));l.material=d}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),_=h(t.images),g=h(t.shapes),v=h(t.skeletons),y=h(t.animations),T=h(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),v.length>0&&(s.skeletons=v),y.length>0&&(s.animations=y),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}In.DEFAULT_UP=new Z(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class xl extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const F1={type:"move"};class Nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const w of t.hand.values()){const M=i.getJointPose(w,s),S=this._getHandJoint(m,w);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],v=_.position.distanceTo(g.position),y=.02,T=.005;m.inputState.pinching&&v>y+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&v<=y-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new xl;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const sS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},lu={h:0,s:0,l:0};function Dd(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Ee{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Le.workingColorSpace){return this.r=t,this.g=i,this.b=s,Le.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Le.workingColorSpace){if(t=im(t,1),i=Me(i,0,1),s=Me(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=Dd(h,u,t+1/3),this.g=Dd(h,u,t),this.b=Dd(h,u,t-1/3)}return Le.colorSpaceToWorking(this,l),this}setStyle(t,i=ti){function s(u){u!==void 0&&parseFloat(u)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:le("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=ti){const s=sS[t.toLowerCase()];return s!==void 0?this.setHex(s,i):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ia(t.r),this.g=Ia(t.g),this.b=Ia(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ti){return Le.workingToColorSpace(Fn.copy(this),t),Math.round(Me(Fn.r*255,0,255))*65536+Math.round(Me(Fn.g*255,0,255))*256+Math.round(Me(Fn.b*255,0,255))}getHexString(t=ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Le.workingColorSpace){Le.workingToColorSpace(Fn.copy(this),i);const s=Fn.r,l=Fn.g,u=Fn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let p,m;const _=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=_<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-u)/g+(l<u?6:0);break;case l:p=(u-s)/g+2;break;case u:p=(s-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=_,t}getRGB(t,i=Le.workingColorSpace){return Le.workingToColorSpace(Fn.copy(this),i),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=ti){Le.workingToColorSpace(Fn.copy(this),t);const i=Fn.r,s=Fn.g,l=Fn.b;return t!==ti?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+i,ps.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(ps),t.getHSL(lu);const s=bl(ps.h,lu.h,i),l=bl(ps.s,lu.s,i),u=bl(ps.l,lu.l,i);return this.setHSL(s,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new Ee;Ee.NAMES=sS;class H1 extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ss,this.environmentIntensity=1,this.environmentRotation=new Ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ii=new Z,wa=new Z,Ud=new Z,Na=new Z,Zr=new Z,Kr=new Z,K_=new Z,Ld=new Z,Od=new Z,Pd=new Z,Id=new on,zd=new on,Bd=new on;class Fi{constructor(t=new Z,i=new Z,s=new Z){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Ii.subVectors(t,i),l.cross(Ii);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,s,l,u){Ii.subVectors(l,i),wa.subVectors(s,i),Ud.subVectors(t,i);const h=Ii.dot(Ii),d=Ii.dot(wa),p=Ii.dot(Ud),m=wa.dot(wa),_=wa.dot(Ud),g=h*m-d*d;if(g===0)return u.set(0,0,0),null;const v=1/g,y=(m*p-d*_)*v,T=(h*_-d*p)*v;return u.set(1-y-T,T,y)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Na)===null?!1:Na.x>=0&&Na.y>=0&&Na.x+Na.y<=1}static getInterpolation(t,i,s,l,u,h,d,p){return this.getBarycoord(t,i,s,l,Na)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Na.x),p.addScaledVector(h,Na.y),p.addScaledVector(d,Na.z),p)}static getInterpolatedAttribute(t,i,s,l,u,h){return Id.setScalar(0),zd.setScalar(0),Bd.setScalar(0),Id.fromBufferAttribute(t,i),zd.fromBufferAttribute(t,s),Bd.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(Id,u.x),h.addScaledVector(zd,u.y),h.addScaledVector(Bd,u.z),h}static isFrontFacing(t,i,s,l){return Ii.subVectors(s,i),wa.subVectors(t,i),Ii.cross(wa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),Ii.cross(wa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Fi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,u){return Fi.getInterpolation(t,this.a,this.b,this.c,i,s,l,u)}containsPoint(t){return Fi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,u=this.c;let h,d;Zr.subVectors(l,s),Kr.subVectors(u,s),Ld.subVectors(t,s);const p=Zr.dot(Ld),m=Kr.dot(Ld);if(p<=0&&m<=0)return i.copy(s);Od.subVectors(t,l);const _=Zr.dot(Od),g=Kr.dot(Od);if(_>=0&&g<=_)return i.copy(l);const v=p*g-_*m;if(v<=0&&p>=0&&_<=0)return h=p/(p-_),i.copy(s).addScaledVector(Zr,h);Pd.subVectors(t,u);const y=Zr.dot(Pd),T=Kr.dot(Pd);if(T>=0&&y<=T)return i.copy(u);const w=y*m-p*T;if(w<=0&&m>=0&&T<=0)return d=m/(m-T),i.copy(s).addScaledVector(Kr,d);const M=_*T-y*g;if(M<=0&&g-_>=0&&y-T>=0)return K_.subVectors(u,l),d=(g-_)/(g-_+(y-T)),i.copy(l).addScaledVector(K_,d);const S=1/(M+w+v);return h=w*S,d=v*S,i.copy(s).addScaledVector(Zr,h).addScaledVector(Kr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Ol{constructor(t=new Z(1/0,1/0,1/0),i=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(zi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(zi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=zi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,zi):zi.fromBufferAttribute(u,h),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cu.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),cu.copy(s.boundingBox)),cu.applyMatrix4(t.matrixWorld),this.union(cu)}const l=t.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dl),uu.subVectors(this.max,dl),Qr.subVectors(t.a,dl),Jr.subVectors(t.b,dl),jr.subVectors(t.c,dl),ms.subVectors(Jr,Qr),gs.subVectors(jr,Jr),ks.subVectors(Qr,jr);let i=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-ks.z,ks.y,ms.z,0,-ms.x,gs.z,0,-gs.x,ks.z,0,-ks.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-ks.y,ks.x,0];return!Fd(i,Qr,Jr,jr,uu)||(i=[1,0,0,0,1,0,0,0,1],!Fd(i,Qr,Jr,jr,uu))?!1:(fu.crossVectors(ms,gs),i=[fu.x,fu.y,fu.z],Fd(i,Qr,Jr,jr,uu))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Da),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Da=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],zi=new Z,cu=new Ol,Qr=new Z,Jr=new Z,jr=new Z,ms=new Z,gs=new Z,ks=new Z,dl=new Z,uu=new Z,fu=new Z,Ws=new Z;function Fd(o,t,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){Ws.fromArray(o,u);const d=l.x*Math.abs(Ws.x)+l.y*Math.abs(Ws.y)+l.z*Math.abs(Ws.z),p=t.dot(Ws),m=i.dot(Ws),_=s.dot(Ws);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const _n=new Z,hu=new ee;let G1=0;class Vi extends er{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G1++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=a1,this.updateRanges=[],this.gpuType=oa,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)hu.fromBufferAttribute(this,i),hu.applyMatrix3(t),this.setXY(i,hu.x,hu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix3(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.applyMatrix4(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.applyNormalMatrix(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)_n.fromBufferAttribute(this,i),_n.transformDirection(t),this.setXYZ(i,_n.x,_n.y,_n.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=so(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Yn(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=so(i,this.array)),i}setX(t,i){return this.normalized&&(i=Yn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=so(i,this.array)),i}setY(t,i){return this.normalized&&(i=Yn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=so(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Yn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=so(i,this.array)),i}setW(t,i){return this.normalized&&(i=Yn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t*=this.itemSize,this.normalized&&(i=Yn(i,this.array),s=Yn(s,this.array),l=Yn(l,this.array),u=Yn(u,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class rS extends Vi{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class oS extends Vi{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Rn extends Vi{constructor(t,i,s){super(new Float32Array(t),i,s)}}const V1=new Ol,pl=new Z,Hd=new Z;class rm{constructor(t=new Z,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):V1.setFromPoints(t).getCenter(s);let l=0;for(let u=0,h=t.length;u<h;u++)l=Math.max(l,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pl.subVectors(t,this.center);const i=pl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(pl,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pl.copy(t.center).add(Hd)),this.expandByPoint(pl.copy(t.center).sub(Hd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let X1=0;const Ri=new an,Gd=new In,$r=new Z,di=new Ol,ml=new Ol,An=new Z;class mi extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(r1(t)?oS:rS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new de().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,i,s){return Ri.makeTranslation(t,i,s),this.applyMatrix4(Ri),this}scale(t,i,s){return Ri.makeScale(t,i,s),this.applyMatrix4(Ri),this}lookAt(t){return Gd.lookAt(t),Gd.updateMatrix(),this.applyMatrix4(Gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Rn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const u=t[l];i.setXYZ(l,u.x,u.y,u.z||0)}t.length>i.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ol);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];di.setFromBufferAttribute(u),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rm);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const s=this.boundingSphere.center;if(di.setFromBufferAttribute(t),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];ml.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(di.min,ml.min),di.expandByPoint(An),An.addVectors(di.max,ml.max),di.expandByPoint(An)):(di.expandByPoint(ml.min),di.expandByPoint(ml.max))}di.getCenter(s);let l=0;for(let u=0,h=t.count;u<h;u++)An.fromBufferAttribute(t,u),l=Math.max(l,s.distanceToSquared(An));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)An.fromBufferAttribute(d,m),p&&($r.fromBufferAttribute(t,m),An.add($r)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new Vi(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],p=[];for(let b=0;b<s.count;b++)d[b]=new Z,p[b]=new Z;const m=new Z,_=new Z,g=new Z,v=new ee,y=new ee,T=new ee,w=new Z,M=new Z;function S(b,N,P){m.fromBufferAttribute(s,b),_.fromBufferAttribute(s,N),g.fromBufferAttribute(s,P),v.fromBufferAttribute(u,b),y.fromBufferAttribute(u,N),T.fromBufferAttribute(u,P),_.sub(m),g.sub(m),y.sub(v),T.sub(v);const F=1/(y.x*T.y-T.x*y.y);isFinite(F)&&(w.copy(_).multiplyScalar(T.y).addScaledVector(g,-y.y).multiplyScalar(F),M.copy(g).multiplyScalar(y.x).addScaledVector(_,-T.x).multiplyScalar(F),d[b].add(w),d[N].add(w),d[P].add(w),p[b].add(M),p[N].add(M),p[P].add(M))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let b=0,N=D.length;b<N;++b){const P=D[b],F=P.start,X=P.count;for(let nt=F,Y=F+X;nt<Y;nt+=3)S(t.getX(nt+0),t.getX(nt+1),t.getX(nt+2))}const B=new Z,C=new Z,U=new Z,L=new Z;function O(b){U.fromBufferAttribute(l,b),L.copy(U);const N=d[b];B.copy(N),B.sub(U.multiplyScalar(U.dot(N))).normalize(),C.crossVectors(L,N);const F=C.dot(p[b])<0?-1:1;h.setXYZW(b,B.x,B.y,B.z,F)}for(let b=0,N=D.length;b<N;++b){const P=D[b],F=P.start,X=P.count;for(let nt=F,Y=F+X;nt<Y;nt+=3)O(t.getX(nt+0)),O(t.getX(nt+1)),O(t.getX(nt+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Vi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let v=0,y=s.count;v<y;v++)s.setXYZ(v,0,0,0);const l=new Z,u=new Z,h=new Z,d=new Z,p=new Z,m=new Z,_=new Z,g=new Z;if(t)for(let v=0,y=t.count;v<y;v+=3){const T=t.getX(v+0),w=t.getX(v+1),M=t.getX(v+2);l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),_.subVectors(h,u),g.subVectors(l,u),_.cross(g),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,M),d.add(_),p.add(_),m.add(_),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(w,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let v=0,y=i.count;v<y;v+=3)l.fromBufferAttribute(i,v+0),u.fromBufferAttribute(i,v+1),h.fromBufferAttribute(i,v+2),_.subVectors(h,u),g.subVectors(l,u),_.cross(g),s.setXYZ(v+0,_.x,_.y,_.z),s.setXYZ(v+1,_.x,_.y,_.z),s.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)An.fromBufferAttribute(t,i),An.normalize(),t.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function t(d,p){const m=d.array,_=d.itemSize,g=d.normalized,v=new m.constructor(p.length*_);let y=0,T=0;for(let w=0,M=p.length;w<M;w++){d.isInterleavedBufferAttribute?y=p[w]*d.data.stride+d.offset:y=p[w]*_;for(let S=0;S<_;S++)v[T++]=m[y++]}return new Vi(v,_,g)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new mi,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const u=this.morphAttributes;for(const d in u){const p=[],m=u[d];for(let _=0,g=m.length;_<g;_++){const v=m[_],y=t(v,s);p.push(y)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let u=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,v=m.length;g<v;g++){const y=m[g];_.push(y.toJSON(t.data))}_.length>0&&(l[p]=_,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const u=t.morphAttributes;for(const m in u){const _=[],g=u[m];for(let v=0,y=g.length;v<y;v++)_.push(g[v].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,_=h.length;m<_;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vd=new Z,k1=new Z,W1=new de;class La{constructor(t=new Z(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Vd.subVectors(s,i).cross(k1.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(Vd),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/u;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||W1.getNormalMatrix(t),l=this.coplanarPoint(Vd).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let q1=0;class Pl extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=Ml,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hx,this.blendDst=Gx,this.blendEquation=ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Rl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=JE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bd,this.stencilZFail=bd,this.stencilZPass=bd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){le(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){le(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(t.textures),h=l(t.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new La().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new ee().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Ua=new Z,Xd=new Z,du=new Z,pu=new Z;class lS{constructor(t=new Z,i=new Z(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ua)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Ua.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Ua.copy(this.origin).addScaledVector(this.direction,i),Ua.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){Xd.copy(t).add(i).multiplyScalar(.5),du.copy(i).sub(t).normalize(),pu.copy(this.origin).sub(Xd);const u=t.distanceTo(i)*.5,h=-this.direction.dot(du),d=pu.dot(this.direction),p=-pu.dot(du),m=pu.lengthSq(),_=Math.abs(1-h*h);let g,v,y,T;if(_>0)if(g=h*p-d,v=h*d-p,T=u*_,g>=0)if(v>=-T)if(v<=T){const w=1/_;g*=w,v*=w,y=g*(g+h*v+2*d)+v*(h*g+v+2*p)+m}else v=u,g=Math.max(0,-(h*v+d)),y=-g*g+v*(v+2*p)+m;else v=-u,g=Math.max(0,-(h*v+d)),y=-g*g+v*(v+2*p)+m;else v<=-T?(g=Math.max(0,-(-h*u+d)),v=g>0?-u:Math.min(Math.max(-u,-p),u),y=-g*g+v*(v+2*p)+m):v<=T?(g=0,v=Math.min(Math.max(-u,-p),u),y=v*(v+2*p)+m):(g=Math.max(0,-(h*u+d)),v=g>0?u:Math.min(Math.max(-u,-p),u),y=-g*g+v*(v+2*p)+m);else v=h>0?-u:u,g=Math.max(0,-(h*v+d)),y=-g*g+v*(v+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Xd).addScaledVector(du,v),y}intersectSphere(t,i){if(t.radius<0)return null;Ua.subVectors(t.center,this.origin);const s=Ua.dot(this.direction),l=Ua.dot(Ua)-s*s,u=t.radius*t.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,u,h,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return m>=0?(s=(t.min.x-v.x)*m,l=(t.max.x-v.x)*m):(s=(t.max.x-v.x)*m,l=(t.min.x-v.x)*m),_>=0?(u=(t.min.y-v.y)*_,h=(t.max.y-v.y)*_):(u=(t.max.y-v.y)*_,h=(t.min.y-v.y)*_),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),g>=0?(d=(t.min.z-v.z)*g,p=(t.max.z-v.z)*g):(d=(t.max.z-v.z)*g,p=(t.min.z-v.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Ua)!==null}intersectTriangle(t,i,s,l,u){const h=this.origin,d=this.direction,p=d.x,m=d.y,_=d.z,g=t.x-h.x,v=t.y-h.y,y=t.z-h.z,T=i.x-h.x,w=i.y-h.y,M=i.z-h.z,S=s.x-h.x,D=s.y-h.y,B=s.z-h.z,C=Math.abs(p),U=Math.abs(m),L=Math.abs(_);let O,b,N,P,F,X,nt,Y,tt,q,Q,ft;if(C>=U&&C>=L?(N=p,X=g,tt=T,ft=S,p>=0?(O=m,b=_,P=v,F=y,nt=w,Y=M,q=D,Q=B):(O=_,b=m,P=y,F=v,nt=M,Y=w,q=B,Q=D)):U>=L?(N=m,X=v,tt=w,ft=D,m>=0?(O=_,b=p,P=y,F=g,nt=M,Y=T,q=B,Q=S):(O=p,b=_,P=g,F=y,nt=T,Y=M,q=S,Q=B)):(N=_,X=y,tt=M,ft=B,_>=0?(O=p,b=m,P=g,F=v,nt=T,Y=w,q=S,Q=D):(O=m,b=p,P=v,F=g,nt=w,Y=T,q=D,Q=S)),N===0)return null;const lt=O/N,dt=b/N,Et=1/N,Jt=P-lt*X,Zt=F-dt*X,H=nt-lt*tt,mt=Y-dt*tt,Rt=q-lt*ft,J=Q-dt*ft,ht=Rt*mt-J*H,Tt=Jt*J-Zt*Rt,zt=H*Zt-mt*Jt;if(l){if(ht<0||Tt<0||zt<0)return null}else if((ht<0||Tt<0||zt<0)&&(ht>0||Tt>0||zt>0))return null;const vt=ht+Tt+zt;if(vt===0)return null;const Ct=Et*(ht*X+Tt*tt+zt*ft);return(vt>0?Ct<0:Ct>0)?null:this.at(Ct/vt,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cS extends Pl{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.combine=Vx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Q_=new an,qs=new lS,mu=new rm,J_=new Z,gu=new Z,vu=new Z,_u=new Z,kd=new Z,xu=new Z,j_=new Z,Su=new Z;class Gn extends In{constructor(t=new mi,i=new cS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(u&&d){xu.set(0,0,0);for(let p=0,m=u.length;p<m;p++){const _=d[p],g=u[p];_!==0&&(kd.fromBufferAttribute(g,t),h?xu.addScaledVector(kd,_):xu.addScaledVector(kd.sub(i),_))}i.add(xu)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),mu.copy(s.boundingSphere),mu.applyMatrix4(u),qs.copy(t.ray).recast(t.near),!(mu.containsPoint(qs.origin)===!1&&(qs.intersectSphere(mu,J_)===null||qs.origin.distanceToSquared(J_)>(t.far-t.near)**2))&&(Q_.copy(u).invert(),qs.copy(t.ray).applyMatrix4(Q_),!(s.boundingBox!==null&&qs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,qs)))}_computeIntersections(t,i,s){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,m=u.attributes.uv,_=u.attributes.uv1,g=u.attributes.normal,v=u.groups,y=u.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,w=v.length;T<w;T++){const M=v[T],S=h[M.materialIndex],D=Math.max(M.start,y.start),B=Math.min(d.count,Math.min(M.start+M.count,y.start+y.count));for(let C=D,U=B;C<U;C+=3){const L=d.getX(C),O=d.getX(C+1),b=d.getX(C+2);l=yu(this,S,t,s,m,_,g,L,O,b),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),w=Math.min(d.count,y.start+y.count);for(let M=T,S=w;M<S;M+=3){const D=d.getX(M),B=d.getX(M+1),C=d.getX(M+2);l=yu(this,h,t,s,m,_,g,D,B,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,w=v.length;T<w;T++){const M=v[T],S=h[M.materialIndex],D=Math.max(M.start,y.start),B=Math.min(p.count,Math.min(M.start+M.count,y.start+y.count));for(let C=D,U=B;C<U;C+=3){const L=C,O=C+1,b=C+2;l=yu(this,S,t,s,m,_,g,L,O,b),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,y.start),w=Math.min(p.count,y.start+y.count);for(let M=T,S=w;M<S;M+=3){const D=M,B=M+1,C=M+2;l=yu(this,h,t,s,m,_,g,D,B,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function Y1(o,t,i,s,l,u,h,d){let p;if(t.side===ei?p=s.intersectTriangle(h,u,l,!0,d):p=s.intersectTriangle(l,u,h,t.side===js,d),p===null)return null;Su.copy(d),Su.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Su);return m<i.near||m>i.far?null:{distance:m,point:Su.clone(),object:o}}function yu(o,t,i,s,l,u,h,d,p,m){o.getVertexPosition(d,gu),o.getVertexPosition(p,vu),o.getVertexPosition(m,_u);const _=Y1(o,t,i,s,gu,vu,_u,j_);if(_){const g=new Z;Fi.getBarycoord(j_,gu,vu,_u,g),l&&(_.uv=Fi.getInterpolatedAttribute(l,d,p,m,g,new ee)),u&&(_.uv1=Fi.getInterpolatedAttribute(u,d,p,m,g,new ee)),h&&(_.normal=Fi.getInterpolatedAttribute(h,d,p,m,g,new Z),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const v={a:d,b:p,c:m,normal:new Z,materialIndex:0};Fi.getNormal(gu,vu,_u,v.normal),_.face=v,_.barycoord=g}return _}class Z1 extends Pn{constructor(t=null,i=1,s=1,l,u,h,d,p,m=On,_=On,g,v){super(null,h,d,p,m,_,l,u,g,v),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ys=new rm,K1=new ee(.5,.5),Mu=new Z;class om{constructor(t=new La,i=new La,s=new La,l=new La,u=new La,h=new La){this.planes=[t,i,s,l,u,h]}set(t,i,s,l,u,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=la,s=!1){const l=this.planes,u=t.elements,h=u[0],d=u[1],p=u[2],m=u[3],_=u[4],g=u[5],v=u[6],y=u[7],T=u[8],w=u[9],M=u[10],S=u[11],D=u[12],B=u[13],C=u[14],U=u[15];if(l[0].setComponents(m-h,y-_,S-T,U-D).normalize(),l[1].setComponents(m+h,y+_,S+T,U+D).normalize(),l[2].setComponents(m+d,y+g,S+w,U+B).normalize(),l[3].setComponents(m-d,y-g,S-w,U-B).normalize(),s)l[4].setComponents(p,v,M,C).normalize(),l[5].setComponents(m-p,y-v,S-M,U-C).normalize();else if(l[4].setComponents(m-p,y-v,S-M,U-C).normalize(),i===la)l[5].setComponents(m+p,y+v,S+M,U+C).normalize();else if(i===Nl)l[5].setComponents(p,v,M,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);const i=K1.distanceTo(t.center);return Ys.radius=.7071067811865476+i,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Mu.x=l.normal.x>0?t.max.x:t.min.x,Mu.y=l.normal.y>0?t.max.y:t.min.y,Mu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Mu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class uS extends Pn{constructor(t=[],i=$s,s,l,u,h,d,p,m,_){super(t,i,s,l,u,h,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ll extends Pn{constructor(t,i,s=ua,l,u,h,d=On,p=On,m,_=za,g=1){if(_!==za&&_!==Js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:t,height:i,depth:g};super(v,l,u,h,d,p,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new am(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class Q1 extends Ll{constructor(t,i=ua,s=$s,l,u,h=On,d=On,p,m=za){const _={width:t,height:t,depth:1},g=[_,_,_,_,_,_];super(t,t,i,s,l,u,h,d,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class fS extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class po extends mi{constructor(t=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],m=[],_=[],g=[];let v=0,y=0;T("z","y","x",-1,-1,s,i,t,h,u,0),T("z","y","x",1,-1,s,i,-t,h,u,1),T("x","z","y",1,1,t,s,i,l,h,2),T("x","z","y",1,-1,t,s,-i,l,h,3),T("x","y","z",1,-1,t,i,s,l,u,4),T("x","y","z",-1,-1,t,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new Rn(m,3)),this.setAttribute("normal",new Rn(_,3)),this.setAttribute("uv",new Rn(g,2));function T(w,M,S,D,B,C,U,L,O,b,N){const P=C/O,F=U/b,X=C/2,nt=U/2,Y=L/2,tt=O+1,q=b+1;let Q=0,ft=0;const lt=new Z;for(let dt=0;dt<q;dt++){const Et=dt*F-nt;for(let Jt=0;Jt<tt;Jt++){const Zt=Jt*P-X;lt[w]=Zt*D,lt[M]=Et*B,lt[S]=Y,m.push(lt.x,lt.y,lt.z),lt[w]=0,lt[M]=0,lt[S]=L>0?1:-1,_.push(lt.x,lt.y,lt.z),g.push(Jt/O),g.push(1-dt/b),Q+=1}}for(let dt=0;dt<b;dt++)for(let Et=0;Et<O;Et++){const Jt=v+Et+tt*dt,Zt=v+Et+tt*(dt+1),H=v+(Et+1)+tt*(dt+1),mt=v+(Et+1)+tt*dt;p.push(Jt,Zt,mt),p.push(Zt,H,mt),ft+=6}d.addGroup(y,ft,N),y+=ft,v+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new po(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Hu extends mi{constructor(t=1,i=1,s=1,l=32,u=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),u=Math.floor(u);const _=[],g=[],v=[],y=[];let T=0;const w=[],M=s/2;let S=0;D(),h===!1&&(t>0&&B(!0),i>0&&B(!1)),this.setIndex(_),this.setAttribute("position",new Rn(g,3)),this.setAttribute("normal",new Rn(v,3)),this.setAttribute("uv",new Rn(y,2));function D(){const C=new Z,U=new Z;let L=0;const O=(i-t)/s;for(let b=0;b<=u;b++){const N=[],P=b/u,F=P*(i-t)+t;for(let X=0;X<=l;X++){const nt=X/l,Y=nt*p+d,tt=Math.sin(Y),q=Math.cos(Y);U.x=F*tt,U.y=-P*s+M,U.z=F*q,g.push(U.x,U.y,U.z),C.set(tt,O,q).normalize(),v.push(C.x,C.y,C.z),y.push(nt,1-P),N.push(T++)}w.push(N)}for(let b=0;b<l;b++)for(let N=0;N<u;N++){const P=w[N][b],F=w[N+1][b],X=w[N+1][b+1],nt=w[N][b+1];(t>0||N!==0)&&(_.push(P,F,nt),L+=3),(i>0||N!==u-1)&&(_.push(F,X,nt),L+=3)}m.addGroup(S,L,0),S+=L}function B(C){const U=T,L=new ee,O=new Z;let b=0;const N=C===!0?t:i,P=C===!0?1:-1;for(let X=1;X<=l;X++)g.push(0,M*P,0),v.push(0,P,0),y.push(.5,.5),T++;const F=T;for(let X=0;X<=l;X++){const Y=X/l*p+d,tt=Math.cos(Y),q=Math.sin(Y);O.x=N*q,O.y=M*P,O.z=N*tt,g.push(O.x,O.y,O.z),v.push(0,P,0),L.x=tt*.5+.5,L.y=q*.5*P+.5,y.push(L.x,L.y),T++}for(let X=0;X<l;X++){const nt=U+X,Y=F+X;C===!0?_.push(Y,Y+1,nt):_.push(Y+1,Y,nt),b+=3}m.addGroup(S,b,C===!0?1:2),S+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ba{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,i){const s=this.getUtoTmapping(t);return this.getPoint(s,i)}getPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPoint(s/t));return i}getSpacedPoints(t=5){const i=[];for(let s=0;s<=t;s++)i.push(this.getPointAt(s/t));return i}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),u=0;i.push(0);for(let h=1;h<=t;h++)s=this.getPoint(h/t),u+=s.distanceTo(l),i.push(u),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,i=null){const s=this.getLengths();let l=0;const u=s.length;let h;i?h=i:h=t*s[u-1];let d=0,p=u-1,m;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),m=s[l]-h,m<0)d=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,s[l]===h)return l/(u-1);const _=s[l],v=s[l+1]-_,y=(h-_)/v;return(l+y)/(u-1)}getTangent(t,i){let l=t-1e-4,u=t+1e-4;l<0&&(l=0),u>1&&(u=1);const h=this.getPoint(l),d=this.getPoint(u),p=i||(h.isVector2?new ee:new Z);return p.copy(d).sub(h).normalize(),p}getTangentAt(t,i){const s=this.getUtoTmapping(t);return this.getTangent(s,i)}computeFrenetFrames(t,i=!1){const s=new Z,l=[],u=[],h=[],d=new Z,p=new an;for(let y=0;y<=t;y++){const T=y/t;l[y]=this.getTangentAt(T,new Z)}u[0]=new Z,h[0]=new Z;let m=Number.MAX_VALUE;const _=Math.abs(l[0].x),g=Math.abs(l[0].y),v=Math.abs(l[0].z);_<=m&&(m=_,s.set(1,0,0)),g<=m&&(m=g,s.set(0,1,0)),v<=m&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),u[0].crossVectors(l[0],d),h[0].crossVectors(l[0],u[0]);for(let y=1;y<=t;y++){if(u[y]=u[y-1].clone(),h[y]=h[y-1].clone(),d.crossVectors(l[y-1],l[y]),d.length()>Number.EPSILON){d.normalize();const T=Math.acos(Me(l[y-1].dot(l[y]),-1,1));u[y].applyMatrix4(p.makeRotationAxis(d,T))}h[y].crossVectors(l[y],u[y])}if(i===!0){let y=Math.acos(Me(u[0].dot(u[t]),-1,1));y/=t,l[0].dot(d.crossVectors(u[0],u[t]))>0&&(y=-y);for(let T=1;T<=t;T++)u[T].applyMatrix4(p.makeRotationAxis(l[T],y*T)),h[T].crossVectors(l[T],u[T])}return{tangents:l,normals:u,binormals:h}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hS extends Ba{constructor(t=0,i=0,s=1,l=1,u=0,h=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=u,this.aEndAngle=h,this.aClockwise=d,this.aRotation=p}getPoint(t,i=new ee){const s=i,l=Math.PI*2;let u=this.aEndAngle-this.aStartAngle;const h=Math.abs(u)<Number.EPSILON;for(;u<0;)u+=l;for(;u>l;)u-=l;u<Number.EPSILON&&(h?u=0:u=l),this.aClockwise===!0&&!h&&(u===l?u=-l:u=u-l);const d=this.aStartAngle+t*u;let p=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const _=Math.cos(this.aRotation),g=Math.sin(this.aRotation),v=p-this.aX,y=m-this.aY;p=v*_-y*g+this.aX,m=v*g+y*_+this.aY}return s.set(p,m)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class J1 extends hS{constructor(t,i,s,l,u,h){super(t,i,s,s,l,u,h),this.isArcCurve=!0,this.type="ArcCurve"}}function lm(){let o=0,t=0,i=0,s=0;function l(u,h,d,p){o=u,t=d,i=-3*u+3*h-2*d-p,s=2*u-2*h+d+p}return{initCatmullRom:function(u,h,d,p,m){l(h,d,m*(d-u),m*(p-h))},initNonuniformCatmullRom:function(u,h,d,p,m,_,g){let v=(h-u)/m-(d-u)/(m+_)+(d-h)/_,y=(d-h)/_-(p-h)/(_+g)+(p-d)/g;v*=_,y*=_,l(h,d,v,y)},calc:function(u){const h=u*u,d=h*u;return o+t*u+i*h+s*d}}}const $_=new Z,tx=new Z,Wd=new lm,qd=new lm,Yd=new lm;class dS extends Ba{constructor(t=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=i,this.curveType=s,this.tension=l}getPoint(t,i=new Z){const s=i,l=this.points,u=l.length,h=(u-(this.closed?0:1))*t;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/u)+1)*u:p===0&&d===u-1&&(d=u-2,p=1);let m,_;this.closed||d>0?m=l[(d-1)%u]:(tx.subVectors(l[0],l[1]).add(l[0]),m=tx);const g=l[d%u],v=l[(d+1)%u];if(this.closed||d+2<u?_=l[(d+2)%u]:($_.subVectors(l[u-1],l[u-2]).add(l[u-1]),_=$_),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let T=Math.pow(m.distanceToSquared(g),y),w=Math.pow(g.distanceToSquared(v),y),M=Math.pow(v.distanceToSquared(_),y);w<1e-4&&(w=1),T<1e-4&&(T=w),M<1e-4&&(M=w),Wd.initNonuniformCatmullRom(m.x,g.x,v.x,_.x,T,w,M),qd.initNonuniformCatmullRom(m.y,g.y,v.y,_.y,T,w,M),Yd.initNonuniformCatmullRom(m.z,g.z,v.z,_.z,T,w,M)}else this.curveType==="catmullrom"&&(Wd.initCatmullRom(m.x,g.x,v.x,_.x,this.tension),qd.initCatmullRom(m.y,g.y,v.y,_.y,this.tension),Yd.initCatmullRom(m.z,g.z,v.z,_.z,this.tension));return s.set(Wd.calc(p),qd.calc(p),Yd.calc(p)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new Z().fromArray(l))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ex(o,t,i,s,l){const u=(s-t)*.5,h=(l-i)*.5,d=o*o,p=o*d;return(2*i-2*s+u+h)*p+(-3*i+3*s-2*u-h)*d+u*o+i}function j1(o,t){const i=1-o;return i*i*t}function $1(o,t){return 2*(1-o)*o*t}function tb(o,t){return o*o*t}function Tl(o,t,i,s){return j1(o,t)+$1(o,i)+tb(o,s)}function eb(o,t){const i=1-o;return i*i*i*t}function nb(o,t){const i=1-o;return 3*i*i*o*t}function ib(o,t){return 3*(1-o)*o*o*t}function ab(o,t){return o*o*o*t}function Al(o,t,i,s,l){return eb(o,t)+nb(o,i)+ib(o,s)+ab(o,l)}class sb extends Ba{constructor(t=new ee,i=new ee,s=new ee,l=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new ee){const s=i,l=this.v0,u=this.v1,h=this.v2,d=this.v3;return s.set(Al(t,l.x,u.x,h.x,d.x),Al(t,l.y,u.y,h.y,d.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rb extends Ba{constructor(t=new Z,i=new Z,s=new Z,l=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=i,this.v2=s,this.v3=l}getPoint(t,i=new Z){const s=i,l=this.v0,u=this.v1,h=this.v2,d=this.v3;return s.set(Al(t,l.x,u.x,h.x,d.x),Al(t,l.y,u.y,h.y,d.y),Al(t,l.z,u.z,h.z,d.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ob extends Ba{constructor(t=new ee,i=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=i}getPoint(t,i=new ee){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new ee){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lb extends Ba{constructor(t=new Z,i=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=i}getPoint(t,i=new Z){const s=i;return t===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(t).add(this.v1)),s}getPointAt(t,i){return this.getPoint(t,i)}getTangent(t,i=new Z){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,i){return this.getTangent(t,i)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cb extends Ba{constructor(t=new ee,i=new ee,s=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new ee){const s=i,l=this.v0,u=this.v1,h=this.v2;return s.set(Tl(t,l.x,u.x,h.x),Tl(t,l.y,u.y,h.y)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pS extends Ba{constructor(t=new Z,i=new Z,s=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=i,this.v2=s}getPoint(t,i=new Z){const s=i,l=this.v0,u=this.v1,h=this.v2;return s.set(Tl(t,l.x,u.x,h.x),Tl(t,l.y,u.y,h.y),Tl(t,l.z,u.z,h.z)),s}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ub extends Ba{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,i=new ee){const s=i,l=this.points,u=(l.length-1)*t,h=Math.floor(u),d=u-h,p=l[h===0?h:h-1],m=l[h],_=l[h>l.length-2?l.length-1:h+1],g=l[h>l.length-3?l.length-1:h+2];return s.set(ex(d,p.x,m.x,_.x,g.x),ex(d,p.y,m.y,_.y,g.y)),s}copy(t){super.copy(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(l.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];t.points.push(l.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let i=0,s=t.points.length;i<s;i++){const l=t.points[i];this.points.push(new ee().fromArray(l))}return this}}var fb=Object.freeze({__proto__:null,ArcCurve:J1,CatmullRomCurve3:dS,CubicBezierCurve:sb,CubicBezierCurve3:rb,EllipseCurve:hS,LineCurve:ob,LineCurve3:lb,QuadraticBezierCurve:cb,QuadraticBezierCurve3:pS,SplineCurve:ub});class Il extends mi{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const u=t/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,_=p+1,g=t/d,v=i/p,y=[],T=[],w=[],M=[];for(let S=0;S<_;S++){const D=S*v-h;for(let B=0;B<m;B++){const C=B*g-u;T.push(C,-D,0),w.push(0,0,1),M.push(B/d),M.push(1-S/p)}}for(let S=0;S<p;S++)for(let D=0;D<d;D++){const B=D+m*S,C=D+m*(S+1),U=D+1+m*(S+1),L=D+1+m*S;y.push(B,C,L),y.push(C,U,L)}this.setIndex(y),this.setAttribute("position",new Rn(T,3)),this.setAttribute("normal",new Rn(w,3)),this.setAttribute("uv",new Rn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Il(t.width,t.height,t.widthSegments,t.heightSegments)}}class cm extends mi{constructor(t=1,i=.4,s=12,l=48,u=Math.PI*2,h=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:u,thetaStart:h,thetaLength:d},s=Math.floor(s),l=Math.floor(l);const p=[],m=[],_=[],g=[],v=new Z,y=new Z,T=new Z;for(let w=0;w<=s;w++){const M=h+w/s*d;for(let S=0;S<=l;S++){const D=S/l*u;y.x=(t+i*Math.cos(M))*Math.cos(D),y.y=(t+i*Math.cos(M))*Math.sin(D),y.z=i*Math.sin(M),m.push(y.x,y.y,y.z),v.x=t*Math.cos(D),v.y=t*Math.sin(D),T.subVectors(y,v).normalize(),_.push(T.x,T.y,T.z),g.push(S/l),g.push(w/s)}}for(let w=1;w<=s;w++)for(let M=1;M<=l;M++){const S=(l+1)*w+M-1,D=(l+1)*(w-1)+M-1,B=(l+1)*(w-1)+M,C=(l+1)*w+M;p.push(S,D,C),p.push(D,B,C)}this.setIndex(p),this.setAttribute("position",new Rn(m,3)),this.setAttribute("normal",new Rn(_,3)),this.setAttribute("uv",new Rn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cm(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class um extends mi{constructor(t=new pS(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),i=64,s=1,l=8,u=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:s,radialSegments:l,closed:u};const h=t.computeFrenetFrames(i,u);this.tangents=h.tangents,this.normals=h.normals,this.binormals=h.binormals;const d=new Z,p=new Z,m=new ee;let _=new Z;const g=[],v=[],y=[],T=[];w(),this.setIndex(T),this.setAttribute("position",new Rn(g,3)),this.setAttribute("normal",new Rn(v,3)),this.setAttribute("uv",new Rn(y,2));function w(){for(let B=0;B<i;B++)M(B);M(u===!1?i:0),D(),S()}function M(B){_=t.getPointAt(B/i,_);const C=h.normals[B],U=h.binormals[B];for(let L=0;L<=l;L++){const O=L/l*Math.PI*2,b=Math.sin(O),N=-Math.cos(O);p.x=N*C.x+b*U.x,p.y=N*C.y+b*U.y,p.z=N*C.z+b*U.z,p.normalize(),v.push(p.x,p.y,p.z),d.x=_.x+s*p.x,d.y=_.y+s*p.y,d.z=_.z+s*p.z,g.push(d.x,d.y,d.z)}}function S(){for(let B=1;B<=i;B++)for(let C=1;C<=l;C++){const U=(l+1)*(B-1)+(C-1),L=(l+1)*B+(C-1),O=(l+1)*B+C,b=(l+1)*(B-1)+C;T.push(U,L,b),T.push(L,O,b)}}function D(){for(let B=0;B<=i;B++)for(let C=0;C<=l;C++)m.x=B/i,m.y=C/l,y.push(m.x,m.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new um(new fb[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function uo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(nx(l))l.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(nx(l[0])){const u=[];for(let h=0,d=l.length;h<d;h++)u[h]=l[h].clone();t[i][s]=u}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Zn(o){const t={};for(let i=0;i<o.length;i++){const s=uo(o[i]);for(const l in s)t[l]=s[l]}return t}function nx(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function hb(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function mS(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}const db={clone:uo,merge:Zn};var pb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ha extends Pl{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pb,this.fragmentShader=mb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=uo(t.uniforms),this.uniformsGroups=hb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Ee().setHex(l.value);break;case"v2":this.uniforms[s].value=new ee().fromArray(l.value);break;case"v3":this.uniforms[s].value=new Z().fromArray(l.value);break;case"v4":this.uniforms[s].value=new on().fromArray(l.value);break;case"m3":this.uniforms[s].value=new de().fromArray(l.value);break;case"m4":this.uniforms[s].value=new an().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class gb extends ha{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zu extends Pl{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vp,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vb extends zu{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class gS extends Pl{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ZE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _b extends Pl{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Zd={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(ix(o)||(this.files[o]=t))},get:function(o){if(this.enabled!==!1&&!ix(o))return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};function ix(o){try{const t=o.slice(o.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class xb{constructor(t,i,s){const l=this;let u=!1,h=0,d=0,p;const m=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this._abortController=null,this.itemStart=function(_){d++,u===!1&&l.onStart!==void 0&&l.onStart(_,h,d),u=!0},this.itemEnd=function(_){h++,l.onProgress!==void 0&&l.onProgress(_,h,d),h===d&&(u=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(_){l.onError!==void 0&&l.onError(_)},this.resolveURL=function(_){return _=_.normalize("NFC"),p?p(_):_},this.setURLModifier=function(_){return p=_,this},this.addHandler=function(_,g){return m.push(_,g),this},this.removeHandler=function(_){const g=m.indexOf(_);return g!==-1&&m.splice(g,2),this},this.getHandler=function(_){for(let g=0,v=m.length;g<v;g+=2){const y=m[g],T=m[g+1];if(y.global&&(y.lastIndex=0),y.test(_))return T}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Sb=new xb;class fm{constructor(t){this.manager=t!==void 0?t:Sb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,i){const s=this;return new Promise(function(l,u){s.load(t,l,i,u)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}fm.DEFAULT_MATERIAL_NAME="__DEFAULT";const to=new WeakMap;class yb extends fm{constructor(t){super(t)}load(t,i,s,l){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const u=this,h=Zd.get(`image:${t}`);if(h!==void 0){if(h.complete===!0)u.manager.itemStart(t),setTimeout(function(){i&&i(h),u.manager.itemEnd(t)},0);else{let g=to.get(h);g===void 0&&(g=[],to.set(h,g)),g.push({onLoad:i,onError:l})}return h}const d=Dl("img");function p(){_(),i&&i(this);const g=to.get(this)||[];for(let v=0;v<g.length;v++){const y=g[v];y.onLoad&&y.onLoad(this)}to.delete(this),u.manager.itemEnd(t)}function m(g){_(),l&&l(g),Zd.remove(`image:${t}`);const v=to.get(this)||[];for(let y=0;y<v.length;y++){const T=v[y];T.onError&&T.onError(g)}to.delete(this),u.manager.itemError(t),u.manager.itemEnd(t)}function _(){d.removeEventListener("load",p,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",p,!1),d.addEventListener("error",m,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),Zd.add(`image:${t}`,d),u.manager.itemStart(t),d.src=t,d}}class Mb extends fm{constructor(t){super(t)}load(t,i,s,l){const u=new Pn,h=new yb(this.manager);return h.setCrossOrigin(this.crossOrigin),h.setPath(this.path),h.load(t,function(d){u.image=d,u.needsUpdate=!0,i!==void 0&&i(u)},s,l),u}}class vS extends In{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class Eb extends vS{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const Kd=new an,ax=new Z,sx=new Z;class bb{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new an,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new om,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;ax.setFromMatrixPosition(t.matrixWorld),i.position.copy(ax),sx.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(sx),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){Kd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Kd,t.coordinateSystem,t.reversedDepth);const u=this._frameExtents,h=l?l.z/u.x:1,d=l?l.w/u.y:1,p=l?l.x/u.x:0,m=l?l.y/u.y:0;t.coordinateSystem===Nl||t.reversedDepth?i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,.5,.5,0,0,0,1),i.multiply(Kd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Eu=new Z,bu=new ho,ia=new Z;class _S extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=la,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eu,bu,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eu,bu,ia.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(Eu,bu,ia),ia.x===1&&ia.y===1&&ia.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eu,bu,ia.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const vs=new Z,rx=new ee,ox=new ee;class Ci extends _S{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Ul*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,i){return this.getViewBounds(t,rx,ox),i.subVectors(ox,rx)}setViewOffset(t,i,s,l,u,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(El*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(u+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class hm extends _S{constructor(t=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-t,h=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=m*this.view.offsetX,h=u+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class Tb extends bb{constructor(){super(new hm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lx extends vS{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Tb}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const eo=-90,no=1;class Ab extends In{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ci(eo,no,t,i);l.layers=this.layers,this.add(l);const u=new Ci(eo,no,t,i);u.layers=this.layers,this.add(u);const h=new Ci(eo,no,t,i);h.layers=this.layers,this.add(h);const d=new Ci(eo,no,t,i);d.layers=this.layers,this.add(d);const p=new Ci(eo,no,t,i);p.layers=this.layers,this.add(p);const m=new Ci(eo,no,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,p]=i;for(const m of i)this.remove(m);if(t===la)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Nl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,m,_]=this.children,g=t.getRenderTarget(),v=t.getActiveCubeFace(),y=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,u),t.setRenderTarget(s,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.generateMipmaps=w,t.setRenderTarget(s,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,_),t.setRenderTarget(g,v,y),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Rb extends Ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const cx=new an;class Cb{constructor(t,i,s=0,l=1/0){this.ray=new lS(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new sm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):ze("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return cx.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cx),this}intersectObject(t,i=!0,s=[]){return Xp(t,this,s,i),s.sort(ux),s}intersectObjects(t,i=!0,s=[]){for(let l=0,u=t.length;l<u;l++)Xp(t[l],this,s,i);return s.sort(ux),s}}function ux(o,t){return o.distance-t.distance}function Xp(o,t,i,s){let l=!0;if(o.layers.test(t.layers)&&o.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)Xp(u[h],t,i,!0)}}const vm=class vm{constructor(t,i,s,l){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let s=0;s<4;s++)this.elements[s]=t[s+i];return this}set(t,i,s,l){const u=this.elements;return u[0]=t,u[2]=i,u[1]=s,u[3]=l,this}};vm.prototype.isMatrix2=!0;let fx=vm;function hx(o,t,i,s){const l=wb(s);switch(i){case tS:return o*t;case nS:return o*t/l.components*l.byteLength;case jp:return o*t/l.components*l.byteLength;case tr:return o*t*2/l.components*l.byteLength;case $p:return o*t*2/l.components*l.byteLength;case eS:return o*t*3/l.components*l.byteLength;case Hi:return o*t*4/l.components*l.byteLength;case tm:return o*t*4/l.components*l.byteLength;case Cu:case wu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Nu:case Du:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case dp:case mp:return Math.max(o,16)*Math.max(t,8)/4;case hp:case pp:return Math.max(o,8)*Math.max(t,8)/2;case gp:case vp:case xp:case Sp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case _p:case Lu:case yp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Mp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Ep:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case bp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Ap:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case wp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case Up:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case Op:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case Pp:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Ip:case zp:case Bp:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Fp:case Hp:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Ou:case Gp:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function wb(o){switch(o){case pi:case Qx:return{byteLength:1,components:1};case Cl:case Jx:case fa:return{byteLength:2,components:1};case Qp:case Jp:return{byteLength:2,components:4};case ua:case Kp:case oa:return{byteLength:4,components:1};case jx:case $x:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yp}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xS(){let o=null,t=!1,i=null,s=null;function l(u,h){s=o.requestAnimationFrame(l),i(u,h)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function Nb(o){const t=new WeakMap;function i(d,p){const m=d.array,_=d.usage,g=m.byteLength,v=o.createBuffer();o.bindBuffer(p,v),o.bufferData(p,m,_),d.onUploadCallback();let y;if(m instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=o.SHORT;else if(m instanceof Uint32Array)y=o.UNSIGNED_INT;else if(m instanceof Int32Array)y=o.INT;else if(m instanceof Int8Array)y=o.BYTE;else if(m instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const _=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,_);else{g.sort((y,T)=>y.start-T.start);let v=0;for(let y=1;y<g.length;y++){const T=g[v],w=g[y];w.start<=T.start+T.count+1?T.count=Math.max(T.count,w.start+w.count-T.start):(++v,g[v]=w)}g.length=v+1;for(let y=0,T=g.length;y<T;y++){const w=g[y];o.bufferSubData(m,w.start*_.BYTES_PER_ELEMENT,_,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(o.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:u,update:h}}var Db=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ub=`#ifdef USE_ALPHAHASH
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
#endif`,Lb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ob=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ib=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zb=`#ifdef USE_AOMAP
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
#endif`,Bb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fb=`#ifdef USE_BATCHING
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
#endif`,Hb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kb=`#ifdef USE_IRIDESCENCE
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
#endif`,Wb=`#ifdef USE_BUMPMAP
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
#endif`,qb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tT=`#define PI 3.141592653589793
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
} // validated`,eT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nT=`vec3 transformedNormal = objectNormal;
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
#endif`,iT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oT="gl_FragColor = linearToOutputTexel( gl_FragColor );",lT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cT=`#ifdef USE_ENVMAP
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
#endif`,uT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,fT=`#ifdef USE_ENVMAP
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
#endif`,hT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dT=`#ifdef USE_ENVMAP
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
#endif`,pT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_T=`#ifdef USE_GRADIENTMAP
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
}`,xT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ST=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ET=`#ifdef USE_ENVMAP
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
#endif`,bT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CT=`PhysicalMaterial material;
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
#endif`,wT=`uniform sampler2D dfgLUT;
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
}`,NT=`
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
#endif`,DT=`#if defined( RE_IndirectDiffuse )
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
#endif`,UT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LT=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,OT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,FT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,HT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,GT=`#if defined( USE_POINTS_UV )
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
#endif`,VT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,WT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YT=`#ifdef USE_MORPHTARGETS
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
#endif`,ZT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,QT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$T=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tA=`#ifdef USE_NORMALMAP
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
#endif`,eA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gA=`float getShadowMask() {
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
}`,vA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_A=`#ifdef USE_SKINNING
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
#endif`,xA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,SA=`#ifdef USE_SKINNING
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
#endif`,yA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,MA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,EA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TA=`#ifdef USE_TRANSMISSION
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
#endif`,AA=`#ifdef USE_TRANSMISSION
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
#endif`,RA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const DA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UA=`uniform sampler2D t2D;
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
}`,LA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,PA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zA=`#include <common>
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
}`,BA=`#if DEPTH_PACKING == 3200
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
}`,FA=`#define DISTANCE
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
}`,HA=`#define DISTANCE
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
}`,GA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XA=`uniform float scale;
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
}`,kA=`uniform vec3 diffuse;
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
}`,WA=`#include <common>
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
}`,qA=`uniform vec3 diffuse;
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
}`,YA=`#define LAMBERT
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
}`,ZA=`#define LAMBERT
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
}`,KA=`#define MATCAP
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
}`,QA=`#define MATCAP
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
}`,JA=`#define NORMAL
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
}`,jA=`#define NORMAL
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
}`,$A=`#define PHONG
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
}`,tR=`#define PHONG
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
}`,eR=`#define STANDARD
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
}`,nR=`#define STANDARD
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
}`,iR=`#define TOON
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
}`,aR=`#define TOON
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
}`,sR=`uniform float size;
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
}`,rR=`uniform vec3 diffuse;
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
}`,oR=`#include <common>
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
}`,lR=`uniform vec3 color;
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
}`,cR=`uniform float rotation;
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
}`,uR=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:Db,alphahash_pars_fragment:Ub,alphamap_fragment:Lb,alphamap_pars_fragment:Ob,alphatest_fragment:Pb,alphatest_pars_fragment:Ib,aomap_fragment:zb,aomap_pars_fragment:Bb,batching_pars_vertex:Fb,batching_vertex:Hb,begin_vertex:Gb,beginnormal_vertex:Vb,bsdfs:Xb,iridescence_fragment:kb,bumpmap_pars_fragment:Wb,clipping_planes_fragment:qb,clipping_planes_pars_fragment:Yb,clipping_planes_pars_vertex:Zb,clipping_planes_vertex:Kb,color_fragment:Qb,color_pars_fragment:Jb,color_pars_vertex:jb,color_vertex:$b,common:tT,cube_uv_reflection_fragment:eT,defaultnormal_vertex:nT,displacementmap_pars_vertex:iT,displacementmap_vertex:aT,emissivemap_fragment:sT,emissivemap_pars_fragment:rT,colorspace_fragment:oT,colorspace_pars_fragment:lT,envmap_fragment:cT,envmap_common_pars_fragment:uT,envmap_pars_fragment:fT,envmap_pars_vertex:hT,envmap_physical_pars_fragment:ET,envmap_vertex:dT,fog_vertex:pT,fog_pars_vertex:mT,fog_fragment:gT,fog_pars_fragment:vT,gradientmap_pars_fragment:_T,lightmap_pars_fragment:xT,lights_lambert_fragment:ST,lights_lambert_pars_fragment:yT,lights_pars_begin:MT,lights_toon_fragment:bT,lights_toon_pars_fragment:TT,lights_phong_fragment:AT,lights_phong_pars_fragment:RT,lights_physical_fragment:CT,lights_physical_pars_fragment:wT,lights_fragment_begin:NT,lights_fragment_maps:DT,lights_fragment_end:UT,lightprobes_pars_fragment:LT,logdepthbuf_fragment:OT,logdepthbuf_pars_fragment:PT,logdepthbuf_pars_vertex:IT,logdepthbuf_vertex:zT,map_fragment:BT,map_pars_fragment:FT,map_particle_fragment:HT,map_particle_pars_fragment:GT,metalnessmap_fragment:VT,metalnessmap_pars_fragment:XT,morphinstance_vertex:kT,morphcolor_vertex:WT,morphnormal_vertex:qT,morphtarget_pars_vertex:YT,morphtarget_vertex:ZT,normal_fragment_begin:KT,normal_fragment_maps:QT,normal_pars_fragment:JT,normal_pars_vertex:jT,normal_vertex:$T,normalmap_pars_fragment:tA,clearcoat_normal_fragment_begin:eA,clearcoat_normal_fragment_maps:nA,clearcoat_pars_fragment:iA,iridescence_pars_fragment:aA,opaque_fragment:sA,packing:rA,premultiplied_alpha_fragment:oA,project_vertex:lA,dithering_fragment:cA,dithering_pars_fragment:uA,roughnessmap_fragment:fA,roughnessmap_pars_fragment:hA,shadowmap_pars_fragment:dA,shadowmap_pars_vertex:pA,shadowmap_vertex:mA,shadowmask_pars_fragment:gA,skinbase_vertex:vA,skinning_pars_vertex:_A,skinning_vertex:xA,skinnormal_vertex:SA,specularmap_fragment:yA,specularmap_pars_fragment:MA,tonemapping_fragment:EA,tonemapping_pars_fragment:bA,transmission_fragment:TA,transmission_pars_fragment:AA,uv_pars_fragment:RA,uv_pars_vertex:CA,uv_vertex:wA,worldpos_vertex:NA,background_vert:DA,background_frag:UA,backgroundCube_vert:LA,backgroundCube_frag:OA,cube_vert:PA,cube_frag:IA,depth_vert:zA,depth_frag:BA,distance_vert:FA,distance_frag:HA,equirect_vert:GA,equirect_frag:VA,linedashed_vert:XA,linedashed_frag:kA,meshbasic_vert:WA,meshbasic_frag:qA,meshlambert_vert:YA,meshlambert_frag:ZA,meshmatcap_vert:KA,meshmatcap_frag:QA,meshnormal_vert:JA,meshnormal_frag:jA,meshphong_vert:$A,meshphong_frag:tR,meshphysical_vert:eR,meshphysical_frag:nR,meshtoon_vert:iR,meshtoon_frag:aR,points_vert:sR,points_frag:rR,shadow_vert:oR,shadow_frag:lR,sprite_vert:cR,sprite_frag:uR},Ht={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Z},probesMax:{value:new Z},probesResolution:{value:new Z}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},sa={basic:{uniforms:Zn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Zn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Zn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Zn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Zn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Ee(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Zn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Zn([Ht.points,Ht.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Zn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Zn([Ht.common,Ht.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Zn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Zn([Ht.sprite,Ht.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Zn([Ht.common,Ht.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Zn([Ht.lights,Ht.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};sa.physical={uniforms:Zn([sa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Tu={r:0,b:0,g:0},fR=new an,SS=new de;SS.set(-1,0,0,0,1,0,0,0,1);function hR(o,t,i,s,l,u){const h=new Ee(0);let d=l===!0?0:1,p,m,_=null,g=0,v=null;function y(D){let B=D.isScene===!0?D.background:null;if(B&&B.isTexture){const C=D.backgroundBlurriness>0;B=t.get(B,C)}return B}function T(D){let B=!1;const C=y(D);C===null?M(h,d):C&&C.isColor&&(M(C,1),B=!0);const U=o.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,u):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||B)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function w(D,B){const C=y(B);C&&(C.isCubeTexture||C.mapping===Fu)?(m===void 0&&(m=new Gn(new po(1,1,1),new ha({name:"BackgroundCubeMaterial",uniforms:uo(sa.backgroundCube.uniforms),vertexShader:sa.backgroundCube.vertexShader,fragmentShader:sa.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(U,L,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=C,m.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(fR.makeRotationFromEuler(B.backgroundRotation)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(SS),m.material.toneMapped=Le.getTransfer(C.colorSpace)!==Ze,(_!==C||g!==C.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,_=C,g=C.version,v=o.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):C&&C.isTexture&&(p===void 0&&(p=new Gn(new Il(2,2),new ha({name:"BackgroundMaterial",uniforms:uo(sa.background.uniforms),vertexShader:sa.background.vertexShader,fragmentShader:sa.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=C,p.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,p.material.toneMapped=Le.getTransfer(C.colorSpace)!==Ze,C.matrixAutoUpdate===!0&&C.updateMatrix(),p.material.uniforms.uvTransform.value.copy(C.matrix),(_!==C||g!==C.version||v!==o.toneMapping)&&(p.material.needsUpdate=!0,_=C,g=C.version,v=o.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function M(D,B){D.getRGB(Tu,mS(o)),i.buffers.color.setClear(Tu.r,Tu.g,Tu.b,B,u)}function S(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(D,B=1){h.set(D),d=B,M(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(D){d=D,M(h,d)},render:T,addToRenderList:w,dispose:S}}function dR(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=v(null);let u=l,h=!1;function d(F,X,nt,Y,tt){let q=!1;const Q=g(F,Y,nt,X);u!==Q&&(u=Q,m(u.object)),q=y(F,Y,nt,tt),q&&T(F,Y,nt,tt),tt!==null&&t.update(tt,o.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,C(F,X,nt,Y),tt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function p(){return o.createVertexArray()}function m(F){return o.bindVertexArray(F)}function _(F){return o.deleteVertexArray(F)}function g(F,X,nt,Y){const tt=Y.wireframe===!0;let q=s[X.id];q===void 0&&(q={},s[X.id]=q);const Q=F.isInstancedMesh===!0?F.id:0;let ft=q[Q];ft===void 0&&(ft={},q[Q]=ft);let lt=ft[nt.id];lt===void 0&&(lt={},ft[nt.id]=lt);let dt=lt[tt];return dt===void 0&&(dt=v(p()),lt[tt]=dt),dt}function v(F){const X=[],nt=[],Y=[];for(let tt=0;tt<i;tt++)X[tt]=0,nt[tt]=0,Y[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:nt,attributeDivisors:Y,object:F,attributes:{},index:null}}function y(F,X,nt,Y){const tt=u.attributes,q=X.attributes;let Q=0;const ft=nt.getAttributes();for(const lt in ft)if(ft[lt].location>=0){const Et=tt[lt];let Jt=q[lt];if(Jt===void 0&&(lt==="instanceMatrix"&&F.instanceMatrix&&(Jt=F.instanceMatrix),lt==="instanceColor"&&F.instanceColor&&(Jt=F.instanceColor)),Et===void 0||Et.attribute!==Jt||Jt&&Et.data!==Jt.data)return!0;Q++}return u.attributesNum!==Q||u.index!==Y}function T(F,X,nt,Y){const tt={},q=X.attributes;let Q=0;const ft=nt.getAttributes();for(const lt in ft)if(ft[lt].location>=0){let Et=q[lt];Et===void 0&&(lt==="instanceMatrix"&&F.instanceMatrix&&(Et=F.instanceMatrix),lt==="instanceColor"&&F.instanceColor&&(Et=F.instanceColor));const Jt={};Jt.attribute=Et,Et&&Et.data&&(Jt.data=Et.data),tt[lt]=Jt,Q++}u.attributes=tt,u.attributesNum=Q,u.index=Y}function w(){const F=u.newAttributes;for(let X=0,nt=F.length;X<nt;X++)F[X]=0}function M(F){S(F,0)}function S(F,X){const nt=u.newAttributes,Y=u.enabledAttributes,tt=u.attributeDivisors;nt[F]=1,Y[F]===0&&(o.enableVertexAttribArray(F),Y[F]=1),tt[F]!==X&&(o.vertexAttribDivisor(F,X),tt[F]=X)}function D(){const F=u.newAttributes,X=u.enabledAttributes;for(let nt=0,Y=X.length;nt<Y;nt++)X[nt]!==F[nt]&&(o.disableVertexAttribArray(nt),X[nt]=0)}function B(F,X,nt,Y,tt,q,Q){Q===!0?o.vertexAttribIPointer(F,X,nt,tt,q):o.vertexAttribPointer(F,X,nt,Y,tt,q)}function C(F,X,nt,Y){w();const tt=Y.attributes,q=nt.getAttributes(),Q=X.defaultAttributeValues;for(const ft in q){const lt=q[ft];if(lt.location>=0){let dt=tt[ft];if(dt===void 0&&(ft==="instanceMatrix"&&F.instanceMatrix&&(dt=F.instanceMatrix),ft==="instanceColor"&&F.instanceColor&&(dt=F.instanceColor)),dt!==void 0){const Et=dt.normalized,Jt=dt.itemSize,Zt=t.get(dt);if(Zt===void 0)continue;const H=Zt.buffer,mt=Zt.type,Rt=Zt.bytesPerElement,J=mt===o.INT||mt===o.UNSIGNED_INT||dt.gpuType===Kp;if(dt.isInterleavedBufferAttribute){const ht=dt.data,Tt=ht.stride,zt=dt.offset;if(ht.isInstancedInterleavedBuffer){for(let vt=0;vt<lt.locationSize;vt++)S(lt.location+vt,ht.meshPerAttribute);F.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let vt=0;vt<lt.locationSize;vt++)M(lt.location+vt);o.bindBuffer(o.ARRAY_BUFFER,H);for(let vt=0;vt<lt.locationSize;vt++)B(lt.location+vt,Jt/lt.locationSize,mt,Et,Tt*Rt,(zt+Jt/lt.locationSize*vt)*Rt,J)}else{if(dt.isInstancedBufferAttribute){for(let ht=0;ht<lt.locationSize;ht++)S(lt.location+ht,dt.meshPerAttribute);F.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ht=0;ht<lt.locationSize;ht++)M(lt.location+ht);o.bindBuffer(o.ARRAY_BUFFER,H);for(let ht=0;ht<lt.locationSize;ht++)B(lt.location+ht,Jt/lt.locationSize,mt,Et,Jt*Rt,Jt/lt.locationSize*ht*Rt,J)}}else if(Q!==void 0){const Et=Q[ft];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(lt.location,Et);break;case 3:o.vertexAttrib3fv(lt.location,Et);break;case 4:o.vertexAttrib4fv(lt.location,Et);break;default:o.vertexAttrib1fv(lt.location,Et)}}}}D()}function U(){N();for(const F in s){const X=s[F];for(const nt in X){const Y=X[nt];for(const tt in Y){const q=Y[tt];for(const Q in q)_(q[Q].object),delete q[Q];delete Y[tt]}}delete s[F]}}function L(F){if(s[F.id]===void 0)return;const X=s[F.id];for(const nt in X){const Y=X[nt];for(const tt in Y){const q=Y[tt];for(const Q in q)_(q[Q].object),delete q[Q];delete Y[tt]}}delete s[F.id]}function O(F){for(const X in s){const nt=s[X];for(const Y in nt){const tt=nt[Y];if(tt[F.id]===void 0)continue;const q=tt[F.id];for(const Q in q)_(q[Q].object),delete q[Q];delete tt[F.id]}}}function b(F){for(const X in s){const nt=s[X],Y=F.isInstancedMesh===!0?F.id:0,tt=nt[Y];if(tt!==void 0){for(const q in tt){const Q=tt[q];for(const ft in Q)_(Q[ft].object),delete Q[ft];delete tt[q]}delete nt[Y],Object.keys(nt).length===0&&delete s[X]}}}function N(){P(),h=!0,u!==l&&(u=l,m(u.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:N,resetDefaultState:P,dispose:U,releaseStatesOfGeometry:L,releaseStatesOfObject:b,releaseStatesOfProgram:O,initAttributes:w,enableAttribute:M,disableUnusedAttributes:D}}function pR(o,t,i){let s;function l(p){s=p}function u(p,m){o.drawArrays(s,p,m),i.update(m,s,1)}function h(p,m,_){_!==0&&(o.drawArraysInstanced(s,p,m,_),i.update(m,s,_))}function d(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,_);let v=0;for(let y=0;y<_;y++)v+=m[y];i.update(v,s,1)}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function mR(o,t,i,s){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const O=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==Hi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const b=O===fa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(O!==pi&&O!==oa&&!b&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(le("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.logarithmicDepthBuffer===!0,v=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control");i.reversedDepthBuffer===!0&&v===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),B=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),U=o.getParameter(o.MAX_SAMPLES),L=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:y,maxVertexTextures:T,maxTextureSize:w,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:D,maxVaryings:B,maxFragmentUniforms:C,maxSamples:U,samples:L}}function gR(o){const t=this;let i=null,s=0,l=!1,u=!1;const h=new La,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const y=g.length!==0||v||s!==0||l;return l=v,s=g.length,y},this.beginShadows=function(){u=!0,_(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(g,v){i=_(g,v,0)},this.setState=function(g,v,y){const T=g.clippingPlanes,w=g.clipIntersection,M=g.clipShadows,S=o.get(g);if(!l||T===null||T.length===0||u&&!M)u?_(null):m();else{const D=u?0:s,B=D*4;let C=S.clippingState||null;p.value=C,C=_(T,v,B,y);for(let U=0;U!==B;++U)C[U]=i[U];S.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=D}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function _(g,v,y,T){const w=g!==null?g.length:0;let M=null;if(w!==0){if(M=p.value,T!==!0||M===null){const S=y+w*4,D=v.matrixWorldInverse;d.getNormalMatrix(D),(M===null||M.length<S)&&(M=new Float32Array(S));for(let B=0,C=y;B!==w;++B,C+=4)h.copy(g[B]).applyMatrix4(D,d),h.normal.toArray(M,C),M[C+3]=h.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,M}}const ro=4,vR=6,_R=20,xR=256,gl=new hm,dx=new Ee;let Qd=null,Jd=0,jd=0,$d=!1;const SR=new Z,Zs=new Z;class px{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=SR}=u;Qd=this._renderer.getRenderTarget(),Jd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(t,s,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Qd,Jd,jd),this._renderer.xr.enabled=$d,t.scissorTest=!1,io(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===$s||t.mapping===co?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qd=this._renderer.getRenderTarget(),Jd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:fa,format:Hi,colorSpace:Pu,depthBuffer:!1},l=mx(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mx(t,i,s);const{_lodMax:u}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=yR(u)),this._blurMaterial=ER(u,t,i),this._ggxMaterial=MR(u,t,i)}return l}_compileMaterial(t){const i=new Gn(new mi,t);this._renderer.compile(i,gl)}_sceneToCubeUV(t,i,s,l,u){const p=new Ci(90,1,i,s),m=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,y=g.toneMapping;g.getClearColor(dx),g.toneMapping=ca,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(l),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Gn(new po,new cS({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1})));const w=this._backgroundBox,M=w.material;let S=!1;const D=t.background;D?D.isColor&&(M.color.copy(D),t.background=null,S=!0):(M.color.copy(dx),S=!0);for(let B=0;B<6;B++){const C=B%3;C===0?(p.up.set(0,m[B],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x+_[B],u.y,u.z)):C===1?(p.up.set(0,0,m[B]),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y+_[B],u.z)):(p.up.set(0,m[B],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y,u.z+_[B]));const U=this._cubeSize;io(l,C*U,B>2?U:0,U,U),g.setRenderTarget(l),S&&g.render(w,p),g.render(t,p)}g.toneMapping=y,g.autoClear=v,t.background=D}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===$s||t.mapping===co;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=vx()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gx());const u=l?this._cubemapMaterial:this._equirectMaterial,h=this._lodMeshes[0];h.material=u;const d=u.uniforms;d.envMap.value=t;const p=this._cubeSize;io(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,gl)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let u=1;u<l;u++)this._applyGGXFilter(t,u-1,u);i.autoClear=s}_applyGGXFilter(t,i,s){const l=this._renderer,u=this._pingPongRenderTarget,h=this._ggxMaterial,d=this._lodMeshes[s];d.material=h;const p=h.uniforms,m=s/(this._lodMeshes.length-1),_=i/(this._lodMeshes.length-1),g=Math.sqrt(m*m-_*_),v=m*1.25,y=g*v,{_lodMax:T}=this,w=this._sizeLods[s],M=3*w*(s>T-ro?s-T+ro:0),S=4*(this._cubeSize-w);p.envMap.value=t.texture,p.roughness.value=y,p.mipInt.value=T-i,io(u,M,S,3*w,2*w),l.setRenderTarget(u),l.render(d,gl),p.envMap.value=u.texture,p.roughness.value=0,p.mipInt.value=T-s,io(t,M,S,3*w,2*w),l.setRenderTarget(t),l.render(d,gl)}_blur(t,i,s,l){const u=this._pingPongRenderTarget,h=Math.min(l,Math.PI)/Math.SQRT2;this._blurPass(t,u,i,s,h),this._blurPass(u,t,s,s,h)}_blurPass(t,i,s,l,u){const h=this._renderer,d=this._blurMaterial,p=this._lodMeshes[l];p.material=d;const m=d.uniforms;m.envMap.value=t.texture,m.sigma.value=u,m.mipInt.value=this._lodMax-s;const _=this._sizeLods[l],g=3*_*(l>this._lodMax-ro?l-this._lodMax+ro:0),v=4*(this._cubeSize-_);io(i,g,v,3*_,2*_),h.setRenderTarget(i),h.render(p,gl)}}function yR(o){const t=[],i=[];let s=o;const l=o-ro+1+vR;for(let u=0;u<l;u++){const h=Math.pow(2,s);t.push(h);const d=1/(h-2),p=-d,m=1+d,_=[p,p,m,p,m,m,p,p,m,m,p,m],g=6,v=6,y=3,T=new Float32Array(y*v*g),w=new Float32Array(y*v*g);for(let S=0;S<g;S++){const D=S%3*2/3-1,B=S>2?0:-1,C=[D,B,0,D+2/3,B,0,D+2/3,B+1,0,D,B,0,D+2/3,B+1,0,D,B+1,0];T.set(C,y*v*S);for(let U=0;U<v;U++){const L=_[U*2]*2-1,O=_[U*2+1]*2-1;S===0?Zs.set(1,O,L):S===1?Zs.set(-L,1,-O):S===2?Zs.set(-L,O,1):S===3?Zs.set(-1,O,-L):S===4?Zs.set(-L,-1,O):Zs.set(L,O,-1),Zs.toArray(w,(S*v+U)*y)}}const M=new mi;M.setAttribute("position",new Vi(T,y)),M.setAttribute("outputDirection",new Vi(w,y)),i.push(new Gn(M,null)),s>ro&&s--}return{lodMeshes:i,sizeLods:t}}function mx(o,t,i){const s=new Gi(o,t,i);return s.texture.mapping=Fu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function io(o,t,i,s,l){o.viewport.set(t,i,s,l),o.scissor.set(t,i,s,l)}function MR(o,t,i){return new ha({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:xR,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function ER(o,t,i){return new ha({name:"SphericalGaussianBlur",defines:{SAMPLES:_R,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function gx(){return new ha({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function vx(){return new ha({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pa,depthTest:!1,depthWrite:!1})}function Gu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class yS extends Gi{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new uS(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new po(5,5,5),u=new ha({name:"CubemapFromEquirect",uniforms:uo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:Pa});u.uniforms.tEquirect.value=i;const h=new Gn(l,u),d=i.minFilter;return i.minFilter===Qs&&(i.minFilter=Hn),new Ab(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const u=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(u)}}function bR(o){let t=new WeakMap,i=new WeakMap,s=null;function l(v,y=!1){return v==null?null:y?h(v):u(v)}function u(v){if(v&&v.isTexture){const y=v.mapping;if(y===yd||y===Md)if(t.has(v)){const T=t.get(v).texture;return d(T,v.mapping)}else{const T=v.image;if(T&&T.height>0){const w=new yS(T.height);return w.fromEquirectangularTexture(o,v),t.set(v,w),v.addEventListener("dispose",m),d(w.texture,v.mapping)}else return null}}return v}function h(v){if(v&&v.isTexture){const y=v.mapping,T=y===yd||y===Md,w=y===$s||y===co;if(T||w){let M=i.get(v);const S=M!==void 0?M.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==S)return s===null&&(s=new px(o)),M=T?s.fromEquirectangular(v,M):s.fromCubemap(v,M),M.texture.pmremVersion=v.pmremVersion,i.set(v,M),M.texture;if(M!==void 0)return M.texture;{const D=v.image;return T&&D&&D.height>0||w&&D&&p(D)?(s===null&&(s=new px(o)),M=T?s.fromEquirectangular(v):s.fromCubemap(v),M.texture.pmremVersion=v.pmremVersion,i.set(v,M),v.addEventListener("dispose",_),M.texture):null}}}return v}function d(v,y){return y===yd?v.mapping=$s:y===Md&&(v.mapping=co),v}function p(v){let y=0;const T=6;for(let w=0;w<T;w++)v[w]!==void 0&&y++;return y===T}function m(v){const y=v.target;y.removeEventListener("dispose",m);const T=t.get(y);T!==void 0&&(t.delete(y),T.dispose())}function _(v){const y=v.target;y.removeEventListener("dispose",_);const T=i.get(y);T!==void 0&&(i.delete(y),T.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function TR(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&oo("WebGLRenderer: "+s+" extension not supported."),l}}}function AR(o,t,i,s){const l={},u=new WeakMap;function h(g){const v=g.target;v.index!==null&&t.remove(v.index);for(const T in v.attributes)t.remove(v.attributes[T]);v.removeEventListener("dispose",h),delete l[v.id];const y=u.get(v);y&&(t.remove(y),u.delete(v)),s.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function d(g,v){return l[v.id]===!0||(v.addEventListener("dispose",h),l[v.id]=!0,i.memory.geometries++),v}function p(g){const v=g.attributes;for(const y in v)t.update(v[y],o.ARRAY_BUFFER)}function m(g){const v=[],y=g.index,T=g.attributes.position;let w=0;if(T===void 0)return;if(y!==null){const D=y.array;w=y.version;for(let B=0,C=D.length;B<C;B+=3){const U=D[B+0],L=D[B+1],O=D[B+2];v.push(U,L,L,O,O,U)}}else{const D=T.array;w=T.version;for(let B=0,C=D.length/3-1;B<C;B+=3){const U=B+0,L=B+1,O=B+2;v.push(U,L,L,O,O,U)}}const M=new(T.count>=65535?oS:rS)(v,1);M.version=w;const S=u.get(g);S&&t.remove(S),u.set(g,M)}function _(g){const v=u.get(g);if(v){const y=g.index;y!==null&&v.version<y.version&&m(g)}else m(g);return u.get(g)}return{get:d,update:p,getWireframeAttribute:_}}function RR(o,t,i){let s;function l(g){s=g}let u,h;function d(g){u=g.type,h=g.bytesPerElement}function p(g,v){o.drawElements(s,v,u,g*h),i.update(v,s,1)}function m(g,v,y){y!==0&&(o.drawElementsInstanced(s,v,u,g*h,y),i.update(v,s,y))}function _(g,v,y){if(y===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,u,g,0,y);let w=0;for(let M=0;M<y;M++)w+=v[M];i.update(w,s,1)}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_}function CR(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:ze("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function wR(o,t,i){const s=new WeakMap,l=new on;function u(h,d,p){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let v=s.get(d);if(v===void 0||v.count!==g){let P=function(){b.dispose(),s.delete(d),d.removeEventListener("dispose",P)};var y=P;v!==void 0&&v.texture.dispose();const T=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],D=d.morphAttributes.normal||[],B=d.morphAttributes.color||[];let C=0;T===!0&&(C=1),w===!0&&(C=2),M===!0&&(C=3);let U=d.attributes.position.count*C,L=1;U>t.maxTextureSize&&(L=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const O=new Float32Array(U*L*4*g),b=new aS(O,U,L,g);b.type=oa,b.needsUpdate=!0;const N=C*4;for(let F=0;F<g;F++){const X=S[F],nt=D[F],Y=B[F],tt=U*L*4*F;for(let q=0;q<X.count;q++){const Q=q*N;T===!0&&(l.fromBufferAttribute(X,q),O[tt+Q+0]=l.x,O[tt+Q+1]=l.y,O[tt+Q+2]=l.z,O[tt+Q+3]=0),w===!0&&(l.fromBufferAttribute(nt,q),O[tt+Q+4]=l.x,O[tt+Q+5]=l.y,O[tt+Q+6]=l.z,O[tt+Q+7]=0),M===!0&&(l.fromBufferAttribute(Y,q),O[tt+Q+8]=l.x,O[tt+Q+9]=l.y,O[tt+Q+10]=l.z,O[tt+Q+11]=Y.itemSize===4?l.w:1)}}v={count:g,texture:b,size:new ee(U,L)},s.set(d,v),d.addEventListener("dispose",P)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let M=0;M<m.length;M++)T+=m[M];const w=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",w),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",v.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:u}}function NR(o,t,i,s,l){let u=new WeakMap;function h(m){const _=l.render.frame,g=m.geometry,v=t.get(m,g);if(u.get(v)!==_&&(t.update(v),u.set(v,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),u.get(m)!==_&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),u.set(m,_))),m.isSkinnedMesh){const y=m.skeleton;u.get(y)!==_&&(y.update(),u.set(y,_))}return v}function d(){u=new WeakMap}function p(m){const _=m.target;_.removeEventListener("dispose",p),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:h,dispose:d}}const DR={[Xx]:"LINEAR_TONE_MAPPING",[kx]:"REINHARD_TONE_MAPPING",[Wx]:"CINEON_TONE_MAPPING",[Zp]:"ACES_FILMIC_TONE_MAPPING",[Yx]:"AGX_TONE_MAPPING",[Zx]:"NEUTRAL_TONE_MAPPING",[qx]:"CUSTOM_TONE_MAPPING"};function UR(o,t,i,s,l,u){const h=new Gi(t,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null;const m=new mi;m.setAttribute("position",new Rn([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Rn([0,2,0,0,2,0],2));const _=new gb({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Gn(m,_),v=new hm(-1,1,1,-1,0,1);let y=null,T=null,w=!1,M,S=null,D=[],B=!1;this.setSize=function(C,U){h.setSize(C,U),d!==null&&d.setSize(C,U),p!==null&&p.setSize(C,U);for(let L=0;L<D.length;L++){const O=D[L];O.setSize&&O.setSize(C,U)}},this.setEffects=function(C){D=C,B=D.length>0&&D[0].isRenderPass===!0;const U=h.width,L=h.height;D.length>0&&d===null&&(d=new Gi(U,L,{type:fa,depthBuffer:!1,stencilBuffer:!1}),p=new Gi(U,L,{type:fa,depthBuffer:!1,stencilBuffer:!1}));for(let O=0;O<D.length;O++){const b=D[O];b.setSize&&b.setSize(U,L)}},this.begin=function(C,U){if(w||C.toneMapping===ca&&D.length===0)return!1;if(S=U,U!==null){const L=U.width,O=U.height;(h.width!==L||h.height!==O)&&this.setSize(L,O)}return B===!1&&C.setRenderTarget(h),M=C.toneMapping,C.toneMapping=ca,!0},this.hasRenderPass=function(){return B},this.end=function(C,U){C.toneMapping=M,w=!0;let L=h,O=d;for(let b=0;b<D.length;b++){const N=D[b];N.enabled!==!1&&(N.render(C,O,L,U),N.needsSwap!==!1&&(L=O,O=O===d?p:d))}if(y!==C.outputColorSpace||T!==C.toneMapping){y=C.outputColorSpace,T=C.toneMapping,_.defines={},Le.getTransfer(y)===Ze&&(_.defines.SRGB_TRANSFER="");const b=DR[T];b&&(_.defines[b]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=L.texture,C.setRenderTarget(S),C.render(g,v),S=null,w=!1},this.isCompositing=function(){return w},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),m.dispose(),_.dispose()}}const MS=new Pn,kp=new Ll(1,1),ES=new aS,bS=new U1,TS=new uS,_x=[],xx=[],Sx=new Float32Array(16),yx=new Float32Array(9),Mx=new Float32Array(4);function mo(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let u=_x[l];if(u===void 0&&(u=new Float32Array(l),_x[l]=u),t!==0){s.toArray(u,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(u,d)}return u}function yn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Mn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Vu(o,t){let i=xx[t];i===void 0&&(i=new Int32Array(t),xx[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function LR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function OR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;o.uniform2fv(this.addr,t),Mn(i,t)}}function PR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(yn(i,t))return;o.uniform3fv(this.addr,t),Mn(i,t)}}function IR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;o.uniform4fv(this.addr,t),Mn(i,t)}}function zR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(yn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Mn(i,t)}else{if(yn(i,s))return;Mx.set(s),o.uniformMatrix2fv(this.addr,!1,Mx),Mn(i,s)}}function BR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(yn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Mn(i,t)}else{if(yn(i,s))return;yx.set(s),o.uniformMatrix3fv(this.addr,!1,yx),Mn(i,s)}}function FR(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(yn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Mn(i,t)}else{if(yn(i,s))return;Sx.set(s),o.uniformMatrix4fv(this.addr,!1,Sx),Mn(i,s)}}function HR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function GR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;o.uniform2iv(this.addr,t),Mn(i,t)}}function VR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yn(i,t))return;o.uniform3iv(this.addr,t),Mn(i,t)}}function XR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;o.uniform4iv(this.addr,t),Mn(i,t)}}function kR(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function WR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(yn(i,t))return;o.uniform2uiv(this.addr,t),Mn(i,t)}}function qR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(yn(i,t))return;o.uniform3uiv(this.addr,t),Mn(i,t)}}function YR(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(yn(i,t))return;o.uniform4uiv(this.addr,t),Mn(i,t)}}function ZR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(kp.compareFunction=i.isReversedDepthBuffer()?nm:em,u=kp):u=MS,i.setTexture2D(t||u,l)}function KR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||bS,l)}function QR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||TS,l)}function JR(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||ES,l)}function jR(o){switch(o){case 5126:return LR;case 35664:return OR;case 35665:return PR;case 35666:return IR;case 35674:return zR;case 35675:return BR;case 35676:return FR;case 5124:case 35670:return HR;case 35667:case 35671:return GR;case 35668:case 35672:return VR;case 35669:case 35673:return XR;case 5125:return kR;case 36294:return WR;case 36295:return qR;case 36296:return YR;case 35678:case 36198:case 36298:case 36306:case 35682:return ZR;case 35679:case 36299:case 36307:return KR;case 35680:case 36300:case 36308:case 36293:return QR;case 36289:case 36303:case 36311:case 36292:return JR}}function $R(o,t){o.uniform1fv(this.addr,t)}function t3(o,t){const i=mo(t,this.size,2);o.uniform2fv(this.addr,i)}function e3(o,t){const i=mo(t,this.size,3);o.uniform3fv(this.addr,i)}function n3(o,t){const i=mo(t,this.size,4);o.uniform4fv(this.addr,i)}function i3(o,t){const i=mo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function a3(o,t){const i=mo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function s3(o,t){const i=mo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function r3(o,t){o.uniform1iv(this.addr,t)}function o3(o,t){o.uniform2iv(this.addr,t)}function l3(o,t){o.uniform3iv(this.addr,t)}function c3(o,t){o.uniform4iv(this.addr,t)}function u3(o,t){o.uniform1uiv(this.addr,t)}function f3(o,t){o.uniform2uiv(this.addr,t)}function h3(o,t){o.uniform3uiv(this.addr,t)}function d3(o,t){o.uniform4uiv(this.addr,t)}function p3(o,t,i){const s=this.cache,l=t.length,u=Vu(i,l);yn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));let h;this.type===o.SAMPLER_2D_SHADOW?h=kp:h=MS;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||h,u[d])}function m3(o,t,i){const s=this.cache,l=t.length,u=Vu(i,l);yn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||bS,u[h])}function g3(o,t,i){const s=this.cache,l=t.length,u=Vu(i,l);yn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||TS,u[h])}function v3(o,t,i){const s=this.cache,l=t.length,u=Vu(i,l);yn(s,u)||(o.uniform1iv(this.addr,u),Mn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||ES,u[h])}function _3(o){switch(o){case 5126:return $R;case 35664:return t3;case 35665:return e3;case 35666:return n3;case 35674:return i3;case 35675:return a3;case 35676:return s3;case 5124:case 35670:return r3;case 35667:case 35671:return o3;case 35668:case 35672:return l3;case 35669:case 35673:return c3;case 5125:return u3;case 36294:return f3;case 36295:return h3;case 36296:return d3;case 35678:case 36198:case 36298:case 36306:case 35682:return p3;case 35679:case 36299:case 36307:return m3;case 35680:case 36300:case 36308:case 36293:return g3;case 36289:case 36303:case 36311:case 36292:return v3}}class x3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=jR(i.type)}}class S3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=_3(i.type)}}class y3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(t,i[d.id],s)}}}const tp=/(\w+)(\])?(\[|\.)?/g;function Ex(o,t){o.seq.push(t),o.map[t.id]=t}function M3(o,t,i){const s=o.name,l=s.length;for(tp.lastIndex=0;;){const u=tp.exec(s),h=tp.lastIndex;let d=u[1];const p=u[2]==="]",m=u[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){Ex(i,m===void 0?new x3(d,o,t):new S3(d,o,t));break}else{let g=i.map[d];g===void 0&&(g=new y3(d),Ex(i,g)),i=g}}}class Uu{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=t.getActiveUniform(i,h),p=t.getUniformLocation(i,d.name);M3(d,p,this)}const l=[],u=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):u.push(h);l.length>0&&(this.seq=l.concat(u))}setValue(t,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,u=t.length;l!==u;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function bx(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const E3=37297;let b3=0;function T3(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Tx=new de;function A3(o){Le._getMatrix(Tx,Le.workingColorSpace,o);const t=`mat3( ${Tx.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Iu:return[t,"LinearTransferOETF"];case Ze:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function Ax(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),u=(o.getShaderInfoLog(t)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+T3(o.getShaderSource(t),d)}else return u}function R3(o,t){const i=A3(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const C3={[Xx]:"Linear",[kx]:"Reinhard",[Wx]:"Cineon",[Zp]:"ACESFilmic",[Yx]:"AgX",[Zx]:"Neutral",[qx]:"Custom"};function w3(o,t){const i=C3[t];return i===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Au=new Z;function N3(){Le.getLuminanceCoefficients(Au);const o=Au.x.toFixed(4),t=Au.y.toFixed(4),i=Au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function U3(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function L3(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(t,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function Sl(o){return o!==""}function Rx(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cx(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const O3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wp(o){return o.replace(O3,I3)}const P3=new Map;function I3(o,t){let i=ve[t];if(i===void 0){const s=P3.get(t);if(s!==void 0)i=ve[s],le('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Wp(i)}const z3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wx(o){return o.replace(z3,B3)}function B3(o,t,i,s){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Nx(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}const F3={[yl]:"SHADOWMAP_TYPE_PCF",[_l]:"SHADOWMAP_TYPE_VSM"};function H3(o){return F3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const G3={[$s]:"ENVMAP_TYPE_CUBE",[co]:"ENVMAP_TYPE_CUBE",[Fu]:"ENVMAP_TYPE_CUBE_UV"};function V3(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":G3[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const X3={[co]:"ENVMAP_MODE_REFRACTION"};function k3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":X3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const W3={[Vx]:"ENVMAP_BLENDING_MULTIPLY",[WE]:"ENVMAP_BLENDING_MIX",[qE]:"ENVMAP_BLENDING_ADD"};function q3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":W3[o.combine]||"ENVMAP_BLENDING_NONE"}function Y3(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function Z3(o,t,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=H3(i),m=V3(i),_=k3(i),g=q3(i),v=Y3(i),y=D3(i),T=U3(u),w=l.createProgram();let M,S,D=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Sl).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Sl).join(`
`),S.length>0&&(S+=`
`)):(M=[Nx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),S=[Nx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ca?"#define TONE_MAPPING":"",i.toneMapping!==ca?ve.tonemapping_pars_fragment:"",i.toneMapping!==ca?w3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,R3("linearToOutputTexel",i.outputColorSpace),N3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Sl).join(`
`)),h=Wp(h),h=Rx(h,i),h=Cx(h,i),d=Wp(d),d=Rx(d,i),d=Cx(d,i),h=wx(h),d=wx(d),i.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,M=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===P_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===P_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const B=D+M+h,C=D+S+d,U=bx(l,l.VERTEX_SHADER,B),L=bx(l,l.FRAGMENT_SHADER,C);l.attachShader(w,U),l.attachShader(w,L),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function O(F){if(o.debug.checkShaderErrors){const X=l.getProgramInfoLog(w)||"",nt=l.getShaderInfoLog(U)||"",Y=l.getShaderInfoLog(L)||"",tt=X.trim(),q=nt.trim(),Q=Y.trim();let ft=!0,lt=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(ft=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,w,U,L);else{const dt=Ax(l,U,"vertex"),Et=Ax(l,L,"fragment");ze("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+tt+`
`+dt+`
`+Et)}else tt!==""?le("WebGLProgram: Program Info Log:",tt):(q===""||Q==="")&&(lt=!1);lt&&(F.diagnostics={runnable:ft,programLog:tt,vertexShader:{log:q,prefix:M},fragmentShader:{log:Q,prefix:S}})}l.deleteShader(U),l.deleteShader(L),b=new Uu(l,w),N=L3(l,w)}let b;this.getUniforms=function(){return b===void 0&&O(this),b};let N;this.getAttributes=function(){return N===void 0&&O(this),N};let P=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=l.getProgramParameter(w,E3)),P},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=b3++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=U,this.fragmentShader=L,this}let K3=0;class Q3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new J3(t),i.set(t,s)),s}}class J3{constructor(t){this.id=K3++,this.code=t,this.usedTimes=0}}function j3(o){return o===tr||o===Lu||o===Ou}function $3(o,t,i,s,l,u){const h=new sm,d=new Q3,p=new Set,m=[],_=new Map,g=s.logarithmicDepthBuffer;let v=s.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(b){return p.add(b),b===0?"uv":`uv${b}`}function w(b,N,P,F,X,nt){const Y=F.fog,tt=X.geometry,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,Q=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,ft=t.get(b.envMap||q,Q),lt=ft&&ft.mapping===Fu?ft.image.height:null,dt=y[b.type];b.precision!==null&&(v=s.getMaxPrecision(b.precision),v!==b.precision&&le("WebGLProgram.getParameters:",b.precision,"not supported, using",v,"instead."));const Et=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Jt=Et!==void 0?Et.length:0;let Zt=0;tt.morphAttributes.position!==void 0&&(Zt=1),tt.morphAttributes.normal!==void 0&&(Zt=2),tt.morphAttributes.color!==void 0&&(Zt=3);let H,mt,Rt,J;if(dt){const De=sa[dt];H=De.vertexShader,mt=De.fragmentShader}else{H=b.vertexShader,mt=b.fragmentShader;const De=d.getVertexShaderStage(b),fe=d.getFragmentShaderStage(b);d.update(b,De,fe),Rt=De.id,J=fe.id}const ht=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),zt=X.isInstancedMesh===!0,vt=X.isBatchedMesh===!0,Ct=!!b.map,Xe=!!b.matcap,ge=!!ft,_e=!!b.aoMap,be=!!b.lightMap,ne=!!b.bumpMap&&b.wireframe===!1,ae=!!b.normalMap,ke=!!b.displacementMap,dn=!!b.emissiveMap,Be=!!b.metalnessMap,en=!!b.roughnessMap,W=b.anisotropy>0,sn=b.clearcoat>0,Ie=b.dispersion>0,I=b.retroreflectivity>0,E=b.iridescence>0,et=b.sheen>0,ot=b.transmission>0,pt=W&&!!b.anisotropyMap,At=sn&&!!b.clearcoatMap,Dt=sn&&!!b.clearcoatNormalMap,gt=sn&&!!b.clearcoatRoughnessMap,Mt=E&&!!b.iridescenceMap,Nt=E&&!!b.iridescenceThicknessMap,$t=et&&!!b.sheenColorMap,It=et&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,Xt=!!b.specularColorMap,ie=!!b.specularIntensityMap,ue=ot&&!!b.transmissionMap,k=ot&&!!b.thicknessMap,wt=!!b.gradientMap,yt=!!b.alphaMap,Ut=b.alphaTest>0,Vt=!!b.alphaHash,bt=!!b.extensions;let jt=ca;b.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(jt=o.toneMapping);const Gt={shaderID:dt,shaderType:b.type,shaderName:b.name,vertexShader:H,fragmentShader:mt,defines:b.defines,customVertexShaderID:Rt,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:v,batching:vt,batchingColor:vt&&X._colorsTexture!==null,instancing:zt,instancingColor:zt&&X.instanceColor!==null,instancingMorph:zt&&X.morphTexture!==null,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ct,matcap:Xe,envMap:ge,envMapMode:ge&&ft.mapping,envMapCubeUVHeight:lt,aoMap:_e,lightMap:be,bumpMap:ne,normalMap:ae,displacementMap:ke,emissiveMap:dn,normalMapObjectSpace:ae&&b.normalMapType===QE,normalMapTangentSpace:ae&&b.normalMapType===Vp,packedNormalMap:ae&&b.normalMapType===Vp&&j3(b.normalMap.format),metalnessMap:Be,roughnessMap:en,anisotropy:W,anisotropyMap:pt,clearcoat:sn,clearcoatMap:At,clearcoatNormalMap:Dt,clearcoatRoughnessMap:gt,dispersion:Ie,retroreflection:I,iridescence:E,iridescenceMap:Mt,iridescenceThicknessMap:Nt,sheen:et,sheenColorMap:$t,sheenRoughnessMap:It,specularMap:Pt,specularColorMap:Xt,specularIntensityMap:ie,transmission:ot,transmissionMap:ue,thicknessMap:k,gradientMap:wt,opaque:b.transparent===!1&&b.blending===Ml&&b.alphaToCoverage===!1,alphaMap:yt,alphaTest:Ut,alphaHash:Vt,combine:b.combine,mapUv:Ct&&T(b.map.channel),aoMapUv:_e&&T(b.aoMap.channel),lightMapUv:be&&T(b.lightMap.channel),bumpMapUv:ne&&T(b.bumpMap.channel),normalMapUv:ae&&T(b.normalMap.channel),displacementMapUv:ke&&T(b.displacementMap.channel),emissiveMapUv:dn&&T(b.emissiveMap.channel),metalnessMapUv:Be&&T(b.metalnessMap.channel),roughnessMapUv:en&&T(b.roughnessMap.channel),anisotropyMapUv:pt&&T(b.anisotropyMap.channel),clearcoatMapUv:At&&T(b.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&T(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&T(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&T(b.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&T(b.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&T(b.sheenColorMap.channel),sheenRoughnessMapUv:It&&T(b.sheenRoughnessMap.channel),specularMapUv:Pt&&T(b.specularMap.channel),specularColorMapUv:Xt&&T(b.specularColorMap.channel),specularIntensityMapUv:ie&&T(b.specularIntensityMap.channel),transmissionMapUv:ue&&T(b.transmissionMap.channel),thicknessMapUv:k&&T(b.thicknessMap.channel),alphaMapUv:yt&&T(b.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(ae||W),vertexNormals:!!tt.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!tt.attributes.uv&&(Ct||yt),fog:!!Y,useFog:b.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||tt.attributes.normal===void 0&&ae===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Tt,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:tt.attributes.position!==void 0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:Jt,morphTextureStride:Zt,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:nt.length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&P.length>0,shadowMapType:o.shadowMap.type,toneMapping:jt,decodeVideoTexture:Ct&&b.map.isVideoTexture===!0&&Le.getTransfer(b.map.colorSpace)===Ze,decodeVideoTextureEmissive:dn&&b.emissiveMap.isVideoTexture===!0&&Le.getTransfer(b.emissiveMap.colorSpace)===Ze,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Bi,flipSided:b.side===ei,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:bt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&b.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Gt.vertexUv1s=p.has(1),Gt.vertexUv2s=p.has(2),Gt.vertexUv3s=p.has(3),p.clear(),Gt}function M(b){const N=[];if(b.shaderID?N.push(b.shaderID):(N.push(b.customVertexShaderID),N.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)N.push(P),N.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(S(N,b),D(N,b),N.push(o.outputColorSpace)),N.push(b.customProgramCacheKey),N.join()}function S(b,N){b.push(N.precision),b.push(N.outputColorSpace),b.push(N.envMapMode),b.push(N.envMapCubeUVHeight),b.push(N.mapUv),b.push(N.alphaMapUv),b.push(N.lightMapUv),b.push(N.aoMapUv),b.push(N.bumpMapUv),b.push(N.normalMapUv),b.push(N.displacementMapUv),b.push(N.emissiveMapUv),b.push(N.metalnessMapUv),b.push(N.roughnessMapUv),b.push(N.anisotropyMapUv),b.push(N.clearcoatMapUv),b.push(N.clearcoatNormalMapUv),b.push(N.clearcoatRoughnessMapUv),b.push(N.iridescenceMapUv),b.push(N.iridescenceThicknessMapUv),b.push(N.sheenColorMapUv),b.push(N.sheenRoughnessMapUv),b.push(N.specularMapUv),b.push(N.specularColorMapUv),b.push(N.specularIntensityMapUv),b.push(N.transmissionMapUv),b.push(N.thicknessMapUv),b.push(N.combine),b.push(N.fogExp2),b.push(N.sizeAttenuation),b.push(N.morphTargetsCount),b.push(N.morphAttributeCount),b.push(N.numSunLights),b.push(N.numDirLights),b.push(N.numPointLights),b.push(N.numSpotLights),b.push(N.numSpotLightMaps),b.push(N.numHemiLights),b.push(N.numRectAreaLights),b.push(N.numSunLightShadows),b.push(N.numDirLightShadows),b.push(N.numPointLightShadows),b.push(N.numSpotLightShadows),b.push(N.numSpotLightShadowsWithMaps),b.push(N.numLightProbes),b.push(N.shadowMapType),b.push(N.toneMapping),b.push(N.numClippingPlanes),b.push(N.numClipIntersection),b.push(N.depthPacking)}function D(b,N){h.disableAll(),N.instancing&&h.enable(0),N.instancingColor&&h.enable(1),N.instancingMorph&&h.enable(2),N.matcap&&h.enable(3),N.envMap&&h.enable(4),N.normalMapObjectSpace&&h.enable(5),N.normalMapTangentSpace&&h.enable(6),N.clearcoat&&h.enable(7),N.iridescence&&h.enable(8),N.alphaTest&&h.enable(9),N.vertexColors&&h.enable(10),N.vertexAlphas&&h.enable(11),N.vertexUv1s&&h.enable(12),N.vertexUv2s&&h.enable(13),N.vertexUv3s&&h.enable(14),N.vertexTangents&&h.enable(15),N.anisotropy&&h.enable(16),N.alphaHash&&h.enable(17),N.batching&&h.enable(18),N.dispersion&&h.enable(19),N.retroreflection&&h.enable(24),N.batchingColor&&h.enable(20),N.gradientMap&&h.enable(21),N.packedNormalMap&&h.enable(22),N.vertexNormals&&h.enable(23),b.push(h.mask),h.disableAll(),N.fog&&h.enable(0),N.useFog&&h.enable(1),N.flatShading&&h.enable(2),N.logarithmicDepthBuffer&&h.enable(3),N.reversedDepthBuffer&&h.enable(4),N.skinning&&h.enable(5),N.morphTargets&&h.enable(6),N.morphNormals&&h.enable(7),N.morphColors&&h.enable(8),N.premultipliedAlpha&&h.enable(9),N.shadowMapEnabled&&h.enable(10),N.doubleSided&&h.enable(11),N.flipSided&&h.enable(12),N.useDepthPacking&&h.enable(13),N.dithering&&h.enable(14),N.transmission&&h.enable(15),N.sheen&&h.enable(16),N.opaque&&h.enable(17),N.pointsUvs&&h.enable(18),N.decodeVideoTexture&&h.enable(19),N.decodeVideoTextureEmissive&&h.enable(20),N.alphaToCoverage&&h.enable(21),N.numLightProbeGrids>0&&h.enable(22),N.hasPositionAttribute&&h.enable(23),b.push(h.mask)}function B(b){const N=y[b.type];let P;if(N){const F=sa[N];P=db.clone(F.uniforms)}else P=b.uniforms;return P}function C(b,N){let P=_.get(N);return P!==void 0?++P.usedTimes:(P=new Z3(o,N,b,l),m.push(P),_.set(N,P)),P}function U(b){if(--b.usedTimes===0){const N=m.indexOf(b);m[N]=m[m.length-1],m.pop(),_.delete(b.cacheKey),b.destroy()}}function L(b){d.remove(b)}function O(){d.dispose()}return{getParameters:w,getProgramCacheKey:M,getUniforms:B,acquireProgram:C,releaseProgram:U,releaseShaderCache:L,programs:m,dispose:O}}function tC(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function u(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:u}}function eC(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function Dx(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function Ux(){const o=[];let t=0;const i=[],s=[],l=[];function u(){t=0,i.length=0,s.length=0,l.length=0}function h(v){let y=0;return v.isInstancedMesh&&(y+=2),v.isSkinnedMesh&&(y+=1),y}function d(v,y,T,w,M,S){let D=o[t];return D===void 0?(D={id:v.id,object:v,geometry:y,material:T,materialVariant:h(v),groupOrder:w,renderOrder:v.renderOrder,z:M,group:S},o[t]=D):(D.id=v.id,D.object=v,D.geometry=y,D.material=T,D.materialVariant=h(v),D.groupOrder=w,D.renderOrder=v.renderOrder,D.z=M,D.group=S),t++,D}function p(v,y,T,w,M,S,D){D.reversedDepth===!0&&(M=-M);const B=d(v,y,T,w,M,S);T.transmission>0?s.push(B):T.transparent===!0?l.push(B):i.push(B)}function m(v,y,T,w,M,S){const D=d(v,y,T,w,M,S);T.transmission>0?s.unshift(D):T.transparent===!0?l.unshift(D):i.unshift(D)}function _(v,y){i.length>1&&i.sort(v||eC),s.length>1&&s.sort(y||Dx),l.length>1&&l.sort(y||Dx)}function g(){for(let v=t,y=o.length;v<y;v++){const T=o[v];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:m,finish:g,sort:_}}function nC(){let o=new WeakMap;function t(s,l){const u=o.get(s);let h;return u===void 0?(h=new Ux,o.set(s,[h])):l>=u.length?(h=new Ux,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function iC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new Z,color:new Ee};break;case"SpotLight":i={position:new Z,direction:new Z,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Z,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Z,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":i={color:new Ee,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return o[t.id]=i,i}}}function aC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let sC=0;function rC(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function oC(o){const t=new iC,i=aC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new Z);const l=new Z,u=new an,h=new an;function d(m){let _=0,g=0,v=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let y=0,T=0,w=0,M=0,S=0,D=0,B=0,C=0,U=0,L=0,O=0,b=0,N=0,P=0;m.sort(rC);for(let X=0,nt=m.length;X<nt;X++){const Y=m[X],tt=Y.color,q=Y.intensity,Q=Y.distance;let ft=null;if(Y.shadow&&Y.shadow.map&&(Y.shadow.map.texture.format===tr?ft=Y.shadow.map.texture:ft=Y.shadow.map.depthTexture||Y.shadow.map.texture),Y.isAmbientLight)_+=tt.r*q,g+=tt.g*q,v+=tt.b*q;else if(Y.isLightProbe){for(let lt=0;lt<9;lt++)s.probe[lt].addScaledVector(Y.sh.coefficients[lt],q);P++}else if(Y.isSunLight){const lt=t.get(Y);if(lt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){const dt=Y.shadow,Et=i.get(Y);Et.shadowIntensity=dt.intensity,Et.shadowBias=dt.bias,Et.shadowNormalBias=dt.normalBias,Et.shadowRadius=dt.radius,Et.shadowMapSize.copy(dt.mapSize).multiply(dt.getFrameExtents()),s.sunShadow[T]=Et,s.sunShadowMap[T]=ft;const Jt=dt.getViewportCount();for(let Zt=0;Zt<Jt;Zt++)s.sunShadowMatrix[w+Zt]=dt.getMatrix(Zt),s.sunShadowCascade[w+Zt]=dt._cascadeData[Zt];w+=Jt,T++}s.sun[y]=lt,y++}else if(Y.isDirectionalLight){const lt=t.get(Y);if(lt.color.copy(Y.color).multiplyScalar(Y.intensity),Y.castShadow){const dt=Y.shadow,Et=i.get(Y);Et.shadowIntensity=dt.intensity,Et.shadowBias=dt.bias,Et.shadowNormalBias=dt.normalBias,Et.shadowRadius=dt.radius,Et.shadowMapSize=dt.mapSize,s.directionalShadow[M]=Et,s.directionalShadowMap[M]=ft,s.directionalShadowMatrix[M]=Y.shadow.matrix,U++}s.directional[M]=lt,M++}else if(Y.isSpotLight){const lt=t.get(Y);lt.position.setFromMatrixPosition(Y.matrixWorld),lt.color.copy(tt).multiplyScalar(q),lt.distance=Q,lt.coneCos=Math.cos(Y.angle),lt.penumbraCos=Math.cos(Y.angle*(1-Y.penumbra)),lt.decay=Y.decay,s.spot[D]=lt;const dt=Y.shadow;if(Y.map&&(s.spotLightMap[b]=Y.map,b++,dt.updateMatrices(Y),Y.castShadow&&N++),s.spotLightMatrix[D]=dt.matrix,Y.castShadow){const Et=i.get(Y);Et.shadowIntensity=dt.intensity,Et.shadowBias=dt.bias,Et.shadowNormalBias=dt.normalBias,Et.shadowRadius=dt.radius,Et.shadowMapSize=dt.mapSize,s.spotShadow[D]=Et,s.spotShadowMap[D]=ft,O++}D++}else if(Y.isRectAreaLight){const lt=t.get(Y);lt.color.copy(tt).multiplyScalar(q),lt.halfWidth.set(Y.width*.5,0,0),lt.halfHeight.set(0,Y.height*.5,0),s.rectArea[B]=lt,B++}else if(Y.isPointLight){const lt=t.get(Y);if(lt.color.copy(Y.color).multiplyScalar(Y.intensity),lt.distance=Y.distance,lt.decay=Y.decay,Y.castShadow){const dt=Y.shadow,Et=i.get(Y);Et.shadowIntensity=dt.intensity,Et.shadowBias=dt.bias,Et.shadowNormalBias=dt.normalBias,Et.shadowRadius=dt.radius,Et.shadowMapSize=dt.mapSize,Et.shadowCameraNear=dt.camera.near,Et.shadowCameraFar=dt.camera.far,s.pointShadow[S]=Et,s.pointShadowMap[S]=ft,s.pointShadowMatrix[S]=Y.shadow.matrix,L++}s.point[S]=lt,S++}else if(Y.isHemisphereLight){const lt=t.get(Y);lt.skyColor.copy(Y.color).multiplyScalar(q),lt.groundColor.copy(Y.groundColor).multiplyScalar(q),s.hemi[C]=lt,C++}}B>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=v;const F=s.hash;(F.sunLength!==y||F.directionalLength!==M||F.pointLength!==S||F.spotLength!==D||F.rectAreaLength!==B||F.hemiLength!==C||F.numSunShadows!==T||F.numDirectionalShadows!==U||F.numPointShadows!==L||F.numSpotShadows!==O||F.numSpotMaps!==b||F.numLightProbes!==P)&&(s.sun.length=y,s.directional.length=M,s.spot.length=D,s.rectArea.length=B,s.point.length=S,s.hemi.length=C,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=w,s.sunShadowCascade.length=w,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.directionalShadowMatrix.length=U,s.pointShadow.length=L,s.pointShadowMap.length=L,s.pointShadowMatrix.length=L,s.spotShadow.length=O,s.spotShadowMap.length=O,s.spotLightMatrix.length=O+b-N,s.spotLightMap.length=b,s.numSpotLightShadowsWithMaps=N,s.numLightProbes=P,F.sunLength=y,F.directionalLength=M,F.pointLength=S,F.spotLength=D,F.rectAreaLength=B,F.hemiLength=C,F.numSunShadows=T,F.numDirectionalShadows=U,F.numPointShadows=L,F.numSpotShadows=O,F.numSpotMaps=b,F.numLightProbes=P,s.version=sC++)}function p(m,_){let g=0,v=0,y=0,T=0,w=0,M=0;const S=_.matrixWorldInverse;for(let D=0,B=m.length;D<B;D++){const C=m[D];if(C.isSunLight){const U=s.sun[g];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(S),g++}else if(C.isDirectionalLight){const U=s.directional[v];U.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),v++}else if(C.isSpotLight){const U=s.spot[T];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),T++}else if(C.isRectAreaLight){const U=s.rectArea[w];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(S),h.identity(),u.copy(C.matrixWorld),u.premultiply(S),h.extractRotation(u),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),w++}else if(C.isPointLight){const U=s.point[y];U.position.setFromMatrixPosition(C.matrixWorld),U.position.applyMatrix4(S),y++}else if(C.isHemisphereLight){const U=s.hemi[M];U.direction.setFromMatrixPosition(C.matrixWorld),U.direction.transformDirection(S),M++}}}return{setup:d,setupView:p,state:s}}function Lx(o){const t=new oC(o),i=[],s=[],l=[];function u(v){g.camera=v,i.length=0,s.length=0,l.length=0}function h(v){i.push(v)}function d(v){s.push(v)}function p(v){l.push(v)}function m(){t.setup(i)}function _(v){t.setupView(i,v)}const g={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:g,setupLights:m,setupLightsView:_,pushLight:h,pushShadow:d,pushLightProbeGrid:p}}function lC(o){let t=new WeakMap;function i(l,u=0){const h=t.get(l);let d;return h===void 0?(d=new Lx(o),t.set(l,[d])):u>=h.length?(d=new Lx(o),h.push(d)):d=h[u],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const cC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uC=`uniform sampler2D shadow_pass;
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
}`,fC=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],hC=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Ox=new an,vl=new Z,ep=new Z;function dC(o,t,i){let s=new om;const l=new ee,u=new ee,h=new on,d=new gS,p=new _b,m={},_=i.maxTextureSize,g={[js]:ei,[ei]:js,[Bi]:Bi},v=new ha({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:cC,fragmentShader:uC}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const T=new mi;T.setAttribute("position",new Vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Gn(T,v),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let S=this.type;this.render=function(L,O,b){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||L.length===0)return;this.type===AE&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yl);const N=o.getRenderTarget(),P=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),X=o.state;X.setBlending(Pa),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const nt=S!==this.type;nt&&O.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(tt=>tt.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,tt=L.length;Y<tt;Y++){const q=L[Y],Q=q.shadow;if(Q===void 0){le("WebGLShadowMap:",q,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const ft=Q.getFrameExtents();l.multiply(ft),u.copy(Q.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(u.x=Math.floor(_/ft.x),l.x=u.x*ft.x,Q.mapSize.x=u.x),l.y>_&&(u.y=Math.floor(_/ft.y),l.y=u.y*ft.y,Q.mapSize.y=u.y));const lt=o.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=lt,Q.map===null||nt===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===_l){if(q.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Gi(l.x,l.y,{format:tr,type:fa,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),Q.map.texture.name=q.name+".shadowMap",Q.map.depthTexture=new Ll(l.x,l.y,oa),Q.map.depthTexture.name=q.name+".shadowMapDepth",Q.map.depthTexture.format=za,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=On,Q.map.depthTexture.magFilter=On}else q.isPointLight?(Q.map=new yS(l.x),Q.map.depthTexture=new Q1(l.x,ua)):(Q.map=new Gi(l.x,l.y),Q.map.depthTexture=new Ll(l.x,l.y,ua)),Q.map.depthTexture.name=q.name+".shadowMap",Q.map.depthTexture.format=za,this.type===yl?(Q.map.depthTexture.compareFunction=lt?nm:em,Q.map.depthTexture.minFilter=Hn,Q.map.depthTexture.magFilter=Hn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=On,Q.map.depthTexture.magFilter=On);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==l.x||Q.map.height!==l.y)&&Q.map.setSize(l.x,l.y);const dt=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();q.isPointLight!==!0&&Q.updateMatrices(q,b);for(let Et=0;Et<dt;Et++){const Jt=Q.getCamera(Et);if(q.isPointLight){const Zt=Q.camera,H=Q.matrix,mt=q.distance||Zt.far;mt!==Zt.far&&(Zt.far=mt,Zt.updateProjectionMatrix()),vl.setFromMatrixPosition(q.matrixWorld),Zt.position.copy(vl),ep.copy(Zt.position),ep.add(fC[Et]),Zt.up.copy(hC[Et]),Zt.lookAt(ep),Zt.updateMatrixWorld(),H.makeTranslation(-vl.x,-vl.y,-vl.z),Ox.multiplyMatrices(Zt.projectionMatrix,Zt.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Ox,Zt.coordinateSystem,Zt.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)o.setRenderTarget(Q.map,Et),o.clear();else{Et===0&&(o.setRenderTarget(Q.map),o.clear());const Zt=Q.getViewport(Et);h.set(u.x*Zt.x,u.y*Zt.y,u.x*Zt.z,u.y*Zt.w),X.viewport(h)}s=Q.getFrustum(Et),C(O,b,Jt,q,this.type)}Q.isPointLightShadow!==!0&&this.type===_l&&D(Q,b),Q.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(N,P,F)};function D(L,O){const b=t.update(w);v.defines.VSM_SAMPLES!==L.blurSamples&&(v.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),L.mapPass===null?L.mapPass=new Gi(l.x,l.y,{format:tr,type:fa}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),v.uniforms.shadow_pass.value=L.map.depthTexture,v.uniforms.resolution.value.set(L.map.width,L.map.height),v.uniforms.radius.value=L.radius,o.setRenderTarget(L.mapPass),o.clear(),o.renderBufferDirect(O,null,b,v,w,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value.set(L.map.width,L.map.height),y.uniforms.radius.value=L.radius,o.setRenderTarget(L.map),o.clear(),o.renderBufferDirect(O,null,b,y,w,null)}function B(L,O,b,N){let P=null;const F=b.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)P=F;else if(P=b.isPointLight===!0?p:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const X=P.uuid,nt=O.uuid;let Y=m[X];Y===void 0&&(Y={},m[X]=Y);let tt=Y[nt];tt===void 0&&(tt=P.clone(),Y[nt]=tt,O.addEventListener("dispose",U)),P=tt}if(P.visible=O.visible,P.wireframe=O.wireframe,N===_l?P.side=O.shadowSide!==null?O.shadowSide:O.side:P.side=O.shadowSide!==null?O.shadowSide:g[O.side],P.alphaMap=O.alphaMap,P.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,P.map=O.map,P.clipShadows=O.clipShadows,P.clippingPlanes=O.clippingPlanes,P.clipIntersection=O.clipIntersection,P.displacementMap=O.displacementMap,P.displacementScale=O.displacementScale,P.displacementBias=O.displacementBias,P.wireframeLinewidth=O.wireframeLinewidth,P.linewidth=O.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const X=o.properties.get(P);X.light=b}return P}function C(L,O,b,N,P){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&P===_l)&&(!L.frustumCulled||L.intersectsFrustum(s))){L.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,L.matrixWorld);const nt=t.update(L),Y=L.material;if(Array.isArray(Y)){const tt=nt.groups;for(let q=0,Q=tt.length;q<Q;q++){const ft=tt[q],lt=Y[ft.materialIndex];if(lt&&lt.visible){const dt=B(L,lt,N,P);L.onBeforeShadow(o,L,O,b,nt,dt,ft),o.renderBufferDirect(b,null,nt,dt,L,ft),L.onAfterShadow(o,L,O,b,nt,dt,ft)}}}else if(Y.visible){const tt=B(L,Y,N,P);L.onBeforeShadow(o,L,O,b,nt,tt,null),o.renderBufferDirect(b,null,nt,tt,L,null),L.onAfterShadow(o,L,O,b,nt,tt,null)}}const X=L.children;for(let nt=0,Y=X.length;nt<Y;nt++)C(X[nt],O,b,N,P)}function U(L){L.target.removeEventListener("dispose",U);for(const b in m){const N=m[b],P=L.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function pC(o,t){function i(){let k=!1;const wt=new on;let yt=null;const Ut=new on(0,0,0,0);return{setMask:function(Vt){yt!==Vt&&!k&&(o.colorMask(Vt,Vt,Vt,Vt),yt=Vt)},setLocked:function(Vt){k=Vt},setClear:function(Vt,bt,jt,Gt,De){De===!0&&(Vt*=Gt,bt*=Gt,jt*=Gt),wt.set(Vt,bt,jt,Gt),Ut.equals(wt)===!1&&(o.clearColor(Vt,bt,jt,Gt),Ut.copy(wt))},reset:function(){k=!1,yt=null,Ut.set(-1,0,0,0)}}}function s(){let k=!1,wt=!1,yt=null,Ut=null,Vt=null;return{setReversed:function(bt){if(wt!==bt){const jt=t.get("EXT_clip_control");bt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),wt=bt;const Gt=Vt;Vt=null,this.setClear(Gt)}},getReversed:function(){return wt},setTest:function(bt){bt?ht(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(bt){yt!==bt&&!k&&(o.depthMask(bt),yt=bt)},setFunc:function(bt){if(wt&&(bt=c1[bt]),Ut!==bt){switch(bt){case ip:o.depthFunc(o.NEVER);break;case ap:o.depthFunc(o.ALWAYS);break;case sp:o.depthFunc(o.LESS);break;case Rl:o.depthFunc(o.LEQUAL);break;case rp:o.depthFunc(o.EQUAL);break;case op:o.depthFunc(o.GEQUAL);break;case lp:o.depthFunc(o.GREATER);break;case cp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ut=bt}},setLocked:function(bt){k=bt},setClear:function(bt){Vt!==bt&&(Vt=bt,wt&&(bt=1-bt),o.clearDepth(bt))},reset:function(){k=!1,yt=null,Ut=null,Vt=null,wt=!1}}}function l(){let k=!1,wt=null,yt=null,Ut=null,Vt=null,bt=null,jt=null,Gt=null,De=null;return{setTest:function(fe){k||(fe?ht(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(fe){wt!==fe&&!k&&(o.stencilMask(fe),wt=fe)},setFunc:function(fe,ni,gi){(yt!==fe||Ut!==ni||Vt!==gi)&&(o.stencilFunc(fe,ni,gi),yt=fe,Ut=ni,Vt=gi)},setOp:function(fe,ni,gi){(bt!==fe||jt!==ni||Gt!==gi)&&(o.stencilOp(fe,ni,gi),bt=fe,jt=ni,Gt=gi)},setLocked:function(fe){k=fe},setClear:function(fe){De!==fe&&(o.clearStencil(fe),De=fe)},reset:function(){k=!1,wt=null,yt=null,Ut=null,Vt=null,bt=null,jt=null,Gt=null,De=null}}}const u=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let _={},g={},v={},y=new WeakMap,T=[],w=null,M=!1,S=null,D=null,B=null,C=null,U=null,L=null,O=null,b=new Ee(0,0,0),N=0,P=!1,F=null,X=null,nt=null,Y=null,tt=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,ft=0;const lt=o.getParameter(o.VERSION);lt.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(lt)[1]),Q=ft>=1):lt.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),Q=ft>=2);let dt=null,Et={};const Jt=o.getParameter(o.SCISSOR_BOX),Zt=o.getParameter(o.VIEWPORT),H=new on().fromArray(Jt),mt=new on().fromArray(Zt);function Rt(k,wt,yt,Ut){const Vt=new Uint8Array(4),bt=o.createTexture();o.bindTexture(k,bt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<yt;jt++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(wt,0,o.RGBA,1,1,Ut,0,o.RGBA,o.UNSIGNED_BYTE,Vt):o.texImage2D(wt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Vt);return bt}const J={};J[o.TEXTURE_2D]=Rt(o.TEXTURE_2D,o.TEXTURE_2D,1),J[o.TEXTURE_CUBE_MAP]=Rt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[o.TEXTURE_2D_ARRAY]=Rt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),J[o.TEXTURE_3D]=Rt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ht(o.DEPTH_TEST),h.setFunc(Rl),ne(!1),ae(D_),ht(o.CULL_FACE),_e(Pa);function ht(k){_[k]!==!0&&(o.enable(k),_[k]=!0)}function Tt(k){_[k]!==!1&&(o.disable(k),_[k]=!1)}function zt(k,wt){return v[k]!==wt?(o.bindFramebuffer(k,wt),v[k]=wt,k===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=wt),k===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=wt),!0):!1}function vt(k,wt){let yt=T,Ut=!1;if(k){yt=y.get(wt),yt===void 0&&(yt=[],y.set(wt,yt));const Vt=k.textures;if(yt.length!==Vt.length||yt[0]!==o.COLOR_ATTACHMENT0){for(let bt=0,jt=Vt.length;bt<jt;bt++)yt[bt]=o.COLOR_ATTACHMENT0+bt;yt.length=Vt.length,Ut=!0}}else yt[0]!==o.BACK&&(yt[0]=o.BACK,Ut=!0);Ut&&o.drawBuffers(yt)}function Ct(k){return w!==k?(o.useProgram(k),w=k,!0):!1}const Xe={[ao]:o.FUNC_ADD,[CE]:o.FUNC_SUBTRACT,[wE]:o.FUNC_REVERSE_SUBTRACT};Xe[NE]=o.MIN,Xe[DE]=o.MAX;const ge={[UE]:o.ZERO,[LE]:o.ONE,[OE]:o.SRC_COLOR,[Hx]:o.SRC_ALPHA,[HE]:o.SRC_ALPHA_SATURATE,[BE]:o.DST_COLOR,[IE]:o.DST_ALPHA,[PE]:o.ONE_MINUS_SRC_COLOR,[Gx]:o.ONE_MINUS_SRC_ALPHA,[FE]:o.ONE_MINUS_DST_COLOR,[zE]:o.ONE_MINUS_DST_ALPHA,[GE]:o.CONSTANT_COLOR,[VE]:o.ONE_MINUS_CONSTANT_COLOR,[XE]:o.CONSTANT_ALPHA,[kE]:o.ONE_MINUS_CONSTANT_ALPHA};function _e(k,wt,yt,Ut,Vt,bt,jt,Gt,De,fe){if(k===Pa){M===!0&&(Tt(o.BLEND),M=!1);return}if(M===!1&&(ht(o.BLEND),M=!0),k!==RE){if(k!==S||fe!==P){if((D!==ao||U!==ao)&&(o.blendEquation(o.FUNC_ADD),D=ao,U=ao),fe)switch(k){case Ml:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case U_:o.blendFunc(o.ONE,o.ONE);break;case L_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case O_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:ze("WebGLState: Invalid blending: ",k);break}else switch(k){case Ml:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case U_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case L_:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case O_:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",k);break}B=null,C=null,L=null,O=null,b.set(0,0,0),N=0,S=k,P=fe}return}Vt=Vt||wt,bt=bt||yt,jt=jt||Ut,(wt!==D||Vt!==U)&&(o.blendEquationSeparate(Xe[wt],Xe[Vt]),D=wt,U=Vt),(yt!==B||Ut!==C||bt!==L||jt!==O)&&(o.blendFuncSeparate(ge[yt],ge[Ut],ge[bt],ge[jt]),B=yt,C=Ut,L=bt,O=jt),(Gt.equals(b)===!1||De!==N)&&(o.blendColor(Gt.r,Gt.g,Gt.b,De),b.copy(Gt),N=De),S=k,P=!1}function be(k,wt){k.side===Bi?Tt(o.CULL_FACE):ht(o.CULL_FACE);let yt=k.side===ei;wt&&(yt=!yt),ne(yt),k.blending===Ml&&k.transparent===!1?_e(Pa):_e(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),u.setMask(k.colorWrite);const Ut=k.stencilWrite;d.setTest(Ut),Ut&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),dn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){F!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),F=k)}function ae(k){k!==bE?(ht(o.CULL_FACE),k!==X&&(k===D_?o.cullFace(o.BACK):k===TE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),X=k}function ke(k){k!==nt&&(Q&&o.lineWidth(k),nt=k)}function dn(k,wt,yt){k?(ht(o.POLYGON_OFFSET_FILL),(Y!==wt||tt!==yt)&&(Y=wt,tt=yt,h.getReversed()&&(wt=-wt),o.polygonOffset(wt,yt))):Tt(o.POLYGON_OFFSET_FILL)}function Be(k){k?ht(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function en(k){k===void 0&&(k=o.TEXTURE0+q-1),dt!==k&&(o.activeTexture(k),dt=k)}function W(k,wt,yt){yt===void 0&&(dt===null?yt=o.TEXTURE0+q-1:yt=dt);let Ut=Et[yt];Ut===void 0&&(Ut={type:void 0,texture:void 0},Et[yt]=Ut),(Ut.type!==k||Ut.texture!==wt)&&(dt!==yt&&(o.activeTexture(yt),dt=yt),o.bindTexture(k,wt||J[k]),Ut.type=k,Ut.texture=wt)}function sn(){const k=Et[dt];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ie(){try{o.compressedTexImage2D(...arguments)}catch(k){ze("WebGLState:",k)}}function I(){try{o.compressedTexImage3D(...arguments)}catch(k){ze("WebGLState:",k)}}function E(){try{o.texSubImage2D(...arguments)}catch(k){ze("WebGLState:",k)}}function et(){try{o.texSubImage3D(...arguments)}catch(k){ze("WebGLState:",k)}}function ot(){try{o.compressedTexSubImage2D(...arguments)}catch(k){ze("WebGLState:",k)}}function pt(){try{o.compressedTexSubImage3D(...arguments)}catch(k){ze("WebGLState:",k)}}function At(){try{o.texStorage2D(...arguments)}catch(k){ze("WebGLState:",k)}}function Dt(){try{o.texStorage3D(...arguments)}catch(k){ze("WebGLState:",k)}}function gt(){try{o.texImage2D(...arguments)}catch(k){ze("WebGLState:",k)}}function Mt(){try{o.texImage3D(...arguments)}catch(k){ze("WebGLState:",k)}}function Nt(k){return g[k]!==void 0?g[k]:o.getParameter(k)}function $t(k,wt){g[k]!==wt&&(o.pixelStorei(k,wt),g[k]=wt)}function It(k){H.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),H.copy(k))}function Pt(k){mt.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),mt.copy(k))}function Xt(k,wt){let yt=m.get(wt);yt===void 0&&(yt=new WeakMap,m.set(wt,yt));let Ut=yt.get(k);Ut===void 0&&(Ut=o.getUniformBlockIndex(wt,k.name),yt.set(k,Ut))}function ie(k,wt){const Ut=m.get(wt).get(k);p.get(wt)!==Ut&&(o.uniformBlockBinding(wt,Ut,k.__bindingPointIndex),p.set(wt,Ut))}function ue(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},g={},dt=null,Et={},v={},y=new WeakMap,T=[],w=null,M=!1,S=null,D=null,B=null,C=null,U=null,L=null,O=null,b=new Ee(0,0,0),N=0,P=!1,F=null,X=null,nt=null,Y=null,tt=null,H.set(0,0,o.canvas.width,o.canvas.height),mt.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:ht,disable:Tt,bindFramebuffer:zt,drawBuffers:vt,useProgram:Ct,setBlending:_e,setMaterial:be,setFlipSided:ne,setCullFace:ae,setLineWidth:ke,setPolygonOffset:dn,setScissorTest:Be,activeTexture:en,bindTexture:W,unbindTexture:sn,compressedTexImage2D:Ie,compressedTexImage3D:I,texImage2D:gt,texImage3D:Mt,pixelStorei:$t,getParameter:Nt,updateUBOMapping:Xt,uniformBlockBinding:ie,texStorage2D:At,texStorage3D:Dt,texSubImage2D:E,texSubImage3D:et,compressedTexSubImage2D:ot,compressedTexSubImage3D:pt,scissor:It,viewport:Pt,reset:ue}}function mC(o,t,i,s,l,u,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new ee,_=new WeakMap,g=new Set;let v;const y=new WeakMap;let T=!1;try{T=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(I,E){return T?new OffscreenCanvas(I,E):Dl("canvas")}function M(I,E,et){let ot=1;const pt=Ie(I);if((pt.width>et||pt.height>et)&&(ot=et/Math.max(pt.width,pt.height)),ot<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const At=Math.floor(ot*pt.width),Dt=Math.floor(ot*pt.height);v===void 0&&(v=w(At,Dt));const gt=E?w(At,Dt):v;return gt.width=At,gt.height=Dt,gt.getContext("2d").drawImage(I,0,0,At,Dt),le("WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+At+"x"+Dt+")."),gt}else return"data"in I&&le("WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),I;return I}function S(I){return I.generateMipmaps}function D(I){o.generateMipmap(I)}function B(I){return I.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?o.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function C(I,E,et,ot,pt,At=!1){if(I!==null){if(o[I]!==void 0)return o[I];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Dt;ot&&(Dt=t.get("EXT_texture_norm16"),Dt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=E;if(E===o.RED&&(et===o.FLOAT&&(gt=o.R32F),et===o.HALF_FLOAT&&(gt=o.R16F),et===o.UNSIGNED_BYTE&&(gt=o.R8),et===o.UNSIGNED_SHORT&&Dt&&(gt=Dt.R16_EXT),et===o.SHORT&&Dt&&(gt=Dt.R16_SNORM_EXT)),E===o.RED_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.R8UI),et===o.UNSIGNED_SHORT&&(gt=o.R16UI),et===o.UNSIGNED_INT&&(gt=o.R32UI),et===o.BYTE&&(gt=o.R8I),et===o.SHORT&&(gt=o.R16I),et===o.INT&&(gt=o.R32I)),E===o.RG&&(et===o.FLOAT&&(gt=o.RG32F),et===o.HALF_FLOAT&&(gt=o.RG16F),et===o.UNSIGNED_BYTE&&(gt=o.RG8),et===o.UNSIGNED_SHORT&&Dt&&(gt=Dt.RG16_EXT),et===o.SHORT&&Dt&&(gt=Dt.RG16_SNORM_EXT)),E===o.RG_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.RG8UI),et===o.UNSIGNED_SHORT&&(gt=o.RG16UI),et===o.UNSIGNED_INT&&(gt=o.RG32UI),et===o.BYTE&&(gt=o.RG8I),et===o.SHORT&&(gt=o.RG16I),et===o.INT&&(gt=o.RG32I)),E===o.RGB_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.RGB8UI),et===o.UNSIGNED_SHORT&&(gt=o.RGB16UI),et===o.UNSIGNED_INT&&(gt=o.RGB32UI),et===o.BYTE&&(gt=o.RGB8I),et===o.SHORT&&(gt=o.RGB16I),et===o.INT&&(gt=o.RGB32I)),E===o.RGBA_INTEGER&&(et===o.UNSIGNED_BYTE&&(gt=o.RGBA8UI),et===o.UNSIGNED_SHORT&&(gt=o.RGBA16UI),et===o.UNSIGNED_INT&&(gt=o.RGBA32UI),et===o.BYTE&&(gt=o.RGBA8I),et===o.SHORT&&(gt=o.RGBA16I),et===o.INT&&(gt=o.RGBA32I)),E===o.RGB&&(et===o.UNSIGNED_SHORT&&Dt&&(gt=Dt.RGB16_EXT),et===o.SHORT&&Dt&&(gt=Dt.RGB16_SNORM_EXT),et===o.UNSIGNED_INT_5_9_9_9_REV&&(gt=o.RGB9_E5),et===o.UNSIGNED_INT_10F_11F_11F_REV&&(gt=o.R11F_G11F_B10F)),E===o.RGBA){const Mt=At?Iu:Le.getTransfer(pt);et===o.FLOAT&&(gt=o.RGBA32F),et===o.HALF_FLOAT&&(gt=o.RGBA16F),et===o.UNSIGNED_BYTE&&(gt=Mt===Ze?o.SRGB8_ALPHA8:o.RGBA8),et===o.UNSIGNED_SHORT&&Dt&&(gt=Dt.RGBA16_EXT),et===o.SHORT&&Dt&&(gt=Dt.RGBA16_SNORM_EXT),et===o.UNSIGNED_SHORT_4_4_4_4&&(gt=o.RGBA4),et===o.UNSIGNED_SHORT_5_5_5_1&&(gt=o.RGB5_A1)}return(gt===o.R16F||gt===o.R32F||gt===o.RG16F||gt===o.RG32F||gt===o.RGBA16F||gt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function U(I,E){let et;return I?E===null||E===ua||E===wl?et=o.DEPTH24_STENCIL8:E===oa?et=o.DEPTH32F_STENCIL8:E===Cl&&(et=o.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ua||E===wl?et=o.DEPTH_COMPONENT24:E===oa?et=o.DEPTH_COMPONENT32F:E===Cl&&(et=o.DEPTH_COMPONENT16),et}function L(I,E){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==On&&I.minFilter!==Hn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function O(I){const E=I.target;E.removeEventListener("dispose",O),N(E),E.isVideoTexture&&_.delete(E),E.isHTMLTexture&&g.delete(E)}function b(I){const E=I.target;E.removeEventListener("dispose",b),F(E)}function N(I){const E=s.get(I);if(E.__webglInit===void 0)return;const et=I.source,ot=y.get(et);if(ot){const pt=ot[E.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&P(I),Object.keys(ot).length===0&&y.delete(et)}s.remove(I)}function P(I){const E=s.get(I);o.deleteTexture(E.__webglTexture);const et=I.source,ot=y.get(et);delete ot[E.__cacheKey],h.memory.textures--}function F(I){const E=s.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),s.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(E.__webglFramebuffer[ot]))for(let pt=0;pt<E.__webglFramebuffer[ot].length;pt++)o.deleteFramebuffer(E.__webglFramebuffer[ot][pt]);else o.deleteFramebuffer(E.__webglFramebuffer[ot]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[ot])}else{if(Array.isArray(E.__webglFramebuffer))for(let ot=0;ot<E.__webglFramebuffer.length;ot++)o.deleteFramebuffer(E.__webglFramebuffer[ot]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ot=0;ot<E.__webglColorRenderbuffer.length;ot++)E.__webglColorRenderbuffer[ot]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[ot]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const et=I.textures;for(let ot=0,pt=et.length;ot<pt;ot++){const At=s.get(et[ot]);At.__webglTexture&&(o.deleteTexture(At.__webglTexture),h.memory.textures--),s.remove(et[ot])}s.remove(I)}let X=0;function nt(){X=0}function Y(){return X}function tt(I){X=I}function q(){const I=X;return I>=l.maxTextures&&le("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+l.maxTextures),X+=1,I}function Q(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ft(I,E){const et=s.get(I);if(I.isVideoTexture&&W(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&et.__version!==I.version){const ot=I.image;if(ot===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(et,I,E);return}}else I.isExternalTexture&&(et.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,et.__webglTexture,o.TEXTURE0+E)}function lt(I,E){const et=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&et.__version!==I.version){Tt(et,I,E);return}else I.isExternalTexture&&(et.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,et.__webglTexture,o.TEXTURE0+E)}function dt(I,E){const et=s.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&et.__version!==I.version){Tt(et,I,E);return}i.bindTexture(o.TEXTURE_3D,et.__webglTexture,o.TEXTURE0+E)}function Et(I,E){const et=s.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&et.__version!==I.version){zt(et,I,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,et.__webglTexture,o.TEXTURE0+E)}const Jt={[up]:o.REPEAT,[Oa]:o.CLAMP_TO_EDGE,[fp]:o.MIRRORED_REPEAT},Zt={[On]:o.NEAREST,[YE]:o.NEAREST_MIPMAP_NEAREST,[su]:o.NEAREST_MIPMAP_LINEAR,[Hn]:o.LINEAR,[Ed]:o.LINEAR_MIPMAP_NEAREST,[Qs]:o.LINEAR_MIPMAP_LINEAR},H={[jE]:o.NEVER,[i1]:o.ALWAYS,[$E]:o.LESS,[em]:o.LEQUAL,[t1]:o.EQUAL,[nm]:o.GEQUAL,[e1]:o.GREATER,[n1]:o.NOTEQUAL};function mt(I,E){if(E.type===oa&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Hn||E.magFilter===Ed||E.magFilter===su||E.magFilter===Qs||E.minFilter===Hn||E.minFilter===Ed||E.minFilter===su||E.minFilter===Qs)&&le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(I,o.TEXTURE_WRAP_S,Jt[E.wrapS]),o.texParameteri(I,o.TEXTURE_WRAP_T,Jt[E.wrapT]),(I===o.TEXTURE_3D||I===o.TEXTURE_2D_ARRAY)&&o.texParameteri(I,o.TEXTURE_WRAP_R,Jt[E.wrapR]),o.texParameteri(I,o.TEXTURE_MAG_FILTER,Zt[E.magFilter]),o.texParameteri(I,o.TEXTURE_MIN_FILTER,Zt[E.minFilter]),E.compareFunction&&(o.texParameteri(I,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(I,o.TEXTURE_COMPARE_FUNC,H[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===On||E.minFilter!==su&&E.minFilter!==Qs||E.type===oa&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||s.get(E).__currentAnisotropy){const et=t.get("EXT_texture_filter_anisotropic");o.texParameterf(I,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),s.get(E).__currentAnisotropy=E.anisotropy}}}function Rt(I,E){let et=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",O));const ot=E.source;let pt=y.get(ot);pt===void 0&&(pt={},y.set(ot,pt));const At=Q(E);if(At!==I.__cacheKey){pt[At]===void 0&&(pt[At]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,et=!0),pt[At].usedTimes++;const Dt=pt[I.__cacheKey];Dt!==void 0&&(pt[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&P(E)),I.__cacheKey=At,I.__webglTexture=pt[At].texture}return et}function J(I,E,et){return Math.floor(Math.floor(I/et)/E)}function ht(I,E,et,ot){const At=I.updateRanges;if(At.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,et,ot,E.data);else{At.sort(($t,It)=>$t.start-It.start);let Dt=0;for(let $t=1;$t<At.length;$t++){const It=At[Dt],Pt=At[$t],Xt=It.start+It.count,ie=J(Pt.start,E.width,4),ue=J(It.start,E.width,4);Pt.start<=Xt+1&&ie===ue&&J(Pt.start+Pt.count-1,E.width,4)===ie?It.count=Math.max(It.count,Pt.start+Pt.count-It.start):(++Dt,At[Dt]=Pt)}At.length=Dt+1;const gt=i.getParameter(o.UNPACK_ROW_LENGTH),Mt=i.getParameter(o.UNPACK_SKIP_PIXELS),Nt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let $t=0,It=At.length;$t<It;$t++){const Pt=At[$t],Xt=Math.floor(Pt.start/4),ie=Math.ceil(Pt.count/4),ue=Xt%E.width,k=Math.floor(Xt/E.width),wt=ie,yt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,ue),i.pixelStorei(o.UNPACK_SKIP_ROWS,k),i.texSubImage2D(o.TEXTURE_2D,0,ue,k,wt,yt,et,ot,E.data)}I.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,gt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Nt)}}function Tt(I,E,et){let ot=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=o.TEXTURE_3D);const pt=Rt(I,E),At=E.source;i.bindTexture(ot,I.__webglTexture,o.TEXTURE0+et);const Dt=s.get(At);if(At.version!==Dt.__version||pt===!0){if(i.activeTexture(o.TEXTURE0+et),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const yt=Le.getPrimaries(Le.workingColorSpace),Ut=E.colorSpace===_s?null:Le.getPrimaries(E.colorSpace),Vt=E.colorSpace===_s||yt===Ut?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}i.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment);let Mt=M(E.image,!1,l.maxTextureSize);Mt=sn(E,Mt);const Nt=u.convert(E.format,E.colorSpace),$t=u.convert(E.type);let It=C(E.internalFormat,Nt,$t,E.normalized,E.colorSpace,E.isVideoTexture);mt(ot,E);let Pt;const Xt=E.mipmaps,ie=E.isVideoTexture!==!0,ue=Dt.__version===void 0||pt===!0,k=At.dataReady,wt=L(E,Mt);if(E.isDepthTexture)It=U(E.format===Js,E.type),ue&&(ie?i.texStorage2D(o.TEXTURE_2D,1,It,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,It,Mt.width,Mt.height,0,Nt,$t,null));else if(E.isDataTexture)if(Xt.length>0){ie&&ue&&i.texStorage2D(o.TEXTURE_2D,wt,It,Xt[0].width,Xt[0].height);for(let yt=0,Ut=Xt.length;yt<Ut;yt++)Pt=Xt[yt],ie?k&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Nt,$t,Pt.data):i.texImage2D(o.TEXTURE_2D,yt,It,Pt.width,Pt.height,0,Nt,$t,Pt.data);E.generateMipmaps=!1}else ie?(ue&&i.texStorage2D(o.TEXTURE_2D,wt,It,Mt.width,Mt.height),k&&ht(E,Mt,Nt,$t)):i.texImage2D(o.TEXTURE_2D,0,It,Mt.width,Mt.height,0,Nt,$t,Mt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ie&&ue&&i.texStorage3D(o.TEXTURE_2D_ARRAY,wt,It,Xt[0].width,Xt[0].height,Mt.depth);for(let yt=0,Ut=Xt.length;yt<Ut;yt++)if(Pt=Xt[yt],E.format!==Hi)if(Nt!==null)if(ie){if(k)if(E.layerUpdates.size>0){const Vt=hx(Pt.width,Pt.height,E.format,E.type);for(const bt of E.layerUpdates){const jt=Pt.data.subarray(bt*Vt/Pt.data.BYTES_PER_ELEMENT,(bt+1)*Vt/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,bt,Pt.width,Pt.height,1,Nt,jt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,Pt.width,Pt.height,Mt.depth,Nt,Pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,yt,It,Pt.width,Pt.height,Mt.depth,0,Pt.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?k&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,yt,0,0,0,Pt.width,Pt.height,Mt.depth,Nt,$t,Pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,yt,It,Pt.width,Pt.height,Mt.depth,0,Nt,$t,Pt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ie&&ue&&i.texStorage2D(o.TEXTURE_2D,wt,It,Xt[0].width,Xt[0].height);for(let yt=0,Ut=Xt.length;yt<Ut;yt++)Pt=Xt[yt],E.format!==Hi?Nt!==null?ie?k&&i.compressedTexSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Nt,Pt.data):i.compressedTexImage2D(o.TEXTURE_2D,yt,It,Pt.width,Pt.height,0,Pt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?k&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,Pt.width,Pt.height,Nt,$t,Pt.data):i.texImage2D(o.TEXTURE_2D,yt,It,Pt.width,Pt.height,0,Nt,$t,Pt.data)}else if(E.isDataArrayTexture)if(ie){if(ue&&i.texStorage3D(o.TEXTURE_2D_ARRAY,wt,It,Mt.width,Mt.height,Mt.depth),k)if(E.layerUpdates.size>0){const yt=hx(Mt.width,Mt.height,E.format,E.type);for(const Ut of E.layerUpdates){const Vt=Mt.data.subarray(Ut*yt/Mt.data.BYTES_PER_ELEMENT,(Ut+1)*yt/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ut,Mt.width,Mt.height,1,Nt,$t,Vt)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Nt,$t,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,It,Mt.width,Mt.height,Mt.depth,0,Nt,$t,Mt.data);else if(E.isData3DTexture)ie?(ue&&i.texStorage3D(o.TEXTURE_3D,wt,It,Mt.width,Mt.height,Mt.depth),k&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Nt,$t,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,It,Mt.width,Mt.height,Mt.depth,0,Nt,$t,Mt.data);else if(E.isFramebufferTexture){if(ue)if(ie)i.texStorage2D(o.TEXTURE_2D,wt,It,Mt.width,Mt.height);else{let yt=Mt.width,Ut=Mt.height;for(let Vt=0;Vt<wt;Vt++)i.texImage2D(o.TEXTURE_2D,Vt,It,yt,Ut,0,Nt,$t,null),yt>>=1,Ut>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in o){const yt=o.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),Mt.parentNode!==yt){yt.appendChild(Mt),g.add(E),yt.onpaint=Ut=>{const Vt=Ut.changedElements;for(const bt of g)Vt.includes(bt.image)&&(bt.needsUpdate=!0)},yt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,Mt);else{const Vt=o.RGBA,bt=o.RGBA,jt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,Vt,bt,jt,Mt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Xt.length>0){if(ie&&ue){const yt=Ie(Xt[0]);i.texStorage2D(o.TEXTURE_2D,wt,It,yt.width,yt.height)}for(let yt=0,Ut=Xt.length;yt<Ut;yt++)Pt=Xt[yt],ie?k&&i.texSubImage2D(o.TEXTURE_2D,yt,0,0,Nt,$t,Pt):i.texImage2D(o.TEXTURE_2D,yt,It,Nt,$t,Pt);E.generateMipmaps=!1}else if(ie){if(ue){const yt=Ie(Mt);i.texStorage2D(o.TEXTURE_2D,wt,It,yt.width,yt.height)}k&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Nt,$t,Mt)}else i.texImage2D(o.TEXTURE_2D,0,It,Nt,$t,Mt);S(E)&&D(ot),Dt.__version=At.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function zt(I,E,et){if(E.image.length!==6)return;const ot=Rt(I,E),pt=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,I.__webglTexture,o.TEXTURE0+et);const At=s.get(pt);if(pt.version!==At.__version||ot===!0){i.activeTexture(o.TEXTURE0+et);const Dt=Le.getPrimaries(Le.workingColorSpace),gt=E.colorSpace===_s?null:Le.getPrimaries(E.colorSpace),Mt=E.colorSpace===_s||Dt===gt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Nt=E.isCompressedTexture||E.image[0].isCompressedTexture,$t=E.image[0]&&E.image[0].isDataTexture,It=[];for(let bt=0;bt<6;bt++)!Nt&&!$t?It[bt]=M(E.image[bt],!0,l.maxCubemapSize):It[bt]=$t?E.image[bt].image:E.image[bt],It[bt]=sn(E,It[bt]);const Pt=It[0],Xt=u.convert(E.format,E.colorSpace),ie=u.convert(E.type),ue=C(E.internalFormat,Xt,ie,E.normalized,E.colorSpace),k=E.isVideoTexture!==!0,wt=At.__version===void 0||ot===!0,yt=pt.dataReady;let Ut=L(E,Pt);mt(o.TEXTURE_CUBE_MAP,E);let Vt;if(Nt){k&&wt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ut,ue,Pt.width,Pt.height);for(let bt=0;bt<6;bt++){Vt=It[bt].mipmaps;for(let jt=0;jt<Vt.length;jt++){const Gt=Vt[jt];E.format!==Hi?Xt!==null?k?yt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,Gt.width,Gt.height,Xt,Gt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,ue,Gt.width,Gt.height,0,Gt.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?yt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,Gt.width,Gt.height,Xt,ie,Gt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,ue,Gt.width,Gt.height,0,Xt,ie,Gt.data)}}}else{if(Vt=E.mipmaps,k&&wt){Vt.length>0&&Ut++;const bt=Ie(It[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ut,ue,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if($t){k?yt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,It[bt].width,It[bt].height,Xt,ie,It[bt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ue,It[bt].width,It[bt].height,0,Xt,ie,It[bt].data);for(let jt=0;jt<Vt.length;jt++){const De=Vt[jt].image[bt].image;k?yt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,De.width,De.height,Xt,ie,De.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,ue,De.width,De.height,0,Xt,ie,De.data)}}else{k?yt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Xt,ie,It[bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ue,Xt,ie,It[bt]);for(let jt=0;jt<Vt.length;jt++){const Gt=Vt[jt];k?yt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,Xt,ie,Gt.image[bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,ue,Xt,ie,Gt.image[bt])}}}S(E)&&D(o.TEXTURE_CUBE_MAP),At.__version=pt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function vt(I,E,et,ot,pt,At){const Dt=u.convert(et.format,et.colorSpace),gt=u.convert(et.type),Mt=C(et.internalFormat,Dt,gt,et.normalized,et.colorSpace),Nt=s.get(E),$t=s.get(et);if($t.__renderTarget=E,!Nt.__hasExternalTextures){const It=Math.max(1,E.width>>At),Pt=Math.max(1,E.height>>At);pt===o.TEXTURE_3D||pt===o.TEXTURE_2D_ARRAY?i.texImage3D(pt,At,Mt,It,Pt,E.depth,0,Dt,gt,null):i.texImage2D(pt,At,Mt,It,Pt,0,Dt,gt,null)}i.bindFramebuffer(o.FRAMEBUFFER,I),en(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ot,pt,$t.__webglTexture,0,Be(E)):(pt===o.TEXTURE_2D||pt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ot,pt,$t.__webglTexture,At),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ct(I,E,et){if(o.bindRenderbuffer(o.RENDERBUFFER,I),E.depthBuffer){const ot=E.depthTexture,pt=ot&&ot.isDepthTexture?ot.type:null,At=U(E.stencilBuffer,pt),Dt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;en(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Be(E),At,E.width,E.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Be(E),At,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,At,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Dt,o.RENDERBUFFER,I)}else{const ot=E.textures;for(let pt=0;pt<ot.length;pt++){const At=ot[pt],Dt=u.convert(At.format,At.colorSpace),gt=u.convert(At.type),Mt=C(At.internalFormat,Dt,gt,At.normalized,At.colorSpace);en(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Be(E),Mt,E.width,E.height):et?o.renderbufferStorageMultisample(o.RENDERBUFFER,Be(E),Mt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Mt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Xe(I,E,et){const ot=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pt=s.get(E.depthTexture);if(pt.__renderTarget=E,(!pt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ot){if(pt.__webglInit===void 0&&(pt.__webglInit=!0,E.depthTexture.addEventListener("dispose",O)),pt.__webglTexture===void 0){pt.__webglTexture=o.createTexture(),i.bindTexture(o.TEXTURE_CUBE_MAP,pt.__webglTexture),mt(o.TEXTURE_CUBE_MAP,E.depthTexture);const Nt=u.convert(E.depthTexture.format),$t=u.convert(E.depthTexture.type);let It;E.depthTexture.format===za?It=o.DEPTH_COMPONENT24:E.depthTexture.format===Js&&(It=o.DEPTH24_STENCIL8);for(let Pt=0;Pt<6;Pt++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,It,E.width,E.height,0,Nt,$t,null)}}else ft(E.depthTexture,0);const At=pt.__webglTexture,Dt=Be(E),gt=ot?o.TEXTURE_CUBE_MAP_POSITIVE_X+et:o.TEXTURE_2D,Mt=E.depthTexture.format===Js?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(E.depthTexture.format===za)en(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Mt,gt,At,0,Dt):o.framebufferTexture2D(o.FRAMEBUFFER,Mt,gt,At,0);else if(E.depthTexture.format===Js)en(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Mt,gt,At,0,Dt):o.framebufferTexture2D(o.FRAMEBUFFER,Mt,gt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(I){const E=s.get(I),et=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const ot=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){const pt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",pt)};ot.addEventListener("dispose",pt),E.__depthDisposeCallback=pt}E.__boundDepthTexture=ot}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(et)for(let ot=0;ot<6;ot++)Xe(E.__webglFramebuffer[ot],I,ot);else{const ot=I.texture.mipmaps;ot&&ot.length>0?Xe(E.__webglFramebuffer[0],I,0):Xe(E.__webglFramebuffer,I,0)}else if(et){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=o.createRenderbuffer(),Ct(E.__webglDepthbuffer[ot],I,!1);else{const pt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,At=E.__webglDepthbuffer[ot];o.bindRenderbuffer(o.RENDERBUFFER,At),o.framebufferRenderbuffer(o.FRAMEBUFFER,pt,o.RENDERBUFFER,At)}}else{const ot=I.texture.mipmaps;if(ot&&ot.length>0?i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Ct(E.__webglDepthbuffer,I,!1);else{const pt=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,At=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,At),o.framebufferRenderbuffer(o.FRAMEBUFFER,pt,o.RENDERBUFFER,At)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function _e(I,E,et){const ot=s.get(I);E!==void 0&&vt(ot.__webglFramebuffer,I,I.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),et!==void 0&&ge(I)}function be(I){const E=I.texture,et=s.get(I),ot=s.get(E);I.addEventListener("dispose",b);const pt=I.textures,At=I.isWebGLCubeRenderTarget===!0,Dt=pt.length>1;if(Dt||(ot.__webglTexture===void 0&&(ot.__webglTexture=o.createTexture()),ot.__version=E.version,h.memory.textures++),At){et.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer[gt]=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)et.__webglFramebuffer[gt][Mt]=o.createFramebuffer()}else et.__webglFramebuffer[gt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){et.__webglFramebuffer=[];for(let gt=0;gt<E.mipmaps.length;gt++)et.__webglFramebuffer[gt]=o.createFramebuffer()}else et.__webglFramebuffer=o.createFramebuffer();if(Dt)for(let gt=0,Mt=pt.length;gt<Mt;gt++){const Nt=s.get(pt[gt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=o.createTexture(),h.memory.textures++)}if(I.samples>0&&en(I)===!1){et.__webglMultisampledFramebuffer=o.createFramebuffer(),et.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let gt=0;gt<pt.length;gt++){const Mt=pt[gt];et.__webglColorRenderbuffer[gt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,et.__webglColorRenderbuffer[gt]);const Nt=u.convert(Mt.format,Mt.colorSpace),$t=u.convert(Mt.type),It=C(Mt.internalFormat,Nt,$t,Mt.normalized,Mt.colorSpace,I.isXRRenderTarget===!0),Pt=Be(I);o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,It,I.width,I.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+gt,o.RENDERBUFFER,et.__webglColorRenderbuffer[gt])}o.bindRenderbuffer(o.RENDERBUFFER,null),I.depthBuffer&&(et.__webglDepthRenderbuffer=o.createRenderbuffer(),Ct(et.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(At){i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture),mt(o.TEXTURE_CUBE_MAP,E);for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)vt(et.__webglFramebuffer[gt][Mt],I,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Mt);else vt(et.__webglFramebuffer[gt],I,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);S(E)&&D(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Dt){for(let gt=0,Mt=pt.length;gt<Mt;gt++){const Nt=pt[gt],$t=s.get(Nt);let It=o.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(It=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,$t.__webglTexture),mt(It,Nt),vt(et.__webglFramebuffer,I,Nt,o.COLOR_ATTACHMENT0+gt,It,0),S(Nt)&&D(It)}i.unbindTexture()}else{let gt=o.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(gt=I.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(gt,ot.__webglTexture),mt(gt,E),E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)vt(et.__webglFramebuffer[Mt],I,E,o.COLOR_ATTACHMENT0,gt,Mt);else vt(et.__webglFramebuffer,I,E,o.COLOR_ATTACHMENT0,gt,0);S(E)&&D(gt),i.unbindTexture()}I.depthBuffer&&ge(I)}function ne(I){const E=I.textures;for(let et=0,ot=E.length;et<ot;et++){const pt=E[et];if(S(pt)){const At=B(I),Dt=s.get(pt).__webglTexture;i.bindTexture(At,Dt),D(At),i.unbindTexture()}}}const ae=[],ke=[];function dn(I){if(I.samples>0){if(en(I)===!1){const E=I.textures,et=I.width,ot=I.height;let pt=o.COLOR_BUFFER_BIT;const At=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=s.get(I),gt=E.length>1;if(gt)for(let Nt=0;Nt<E.length;Nt++)i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Mt=I.texture.mipmaps;Mt&&Mt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<E.length;Nt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pt|=o.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pt|=o.STENCIL_BUFFER_BIT)),gt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);const $t=s.get(E[Nt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,$t,0)}o.blitFramebuffer(0,0,et,ot,0,0,et,ot,pt,o.NEAREST),p===!0&&(ae.length=0,ke.length=0,ae.push(o.COLOR_ATTACHMENT0+Nt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(ae.push(At),ke.push(At),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,ke)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ae))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),gt)for(let Nt=0;Nt<E.length;Nt++){i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);const $t=s.get(E[Nt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,$t,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&p){const E=I.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function Be(I){return Math.min(l.maxSamples,I.samples)}function en(I){const E=s.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function W(I){const E=h.render.frame;_.get(I)!==E&&(_.set(I,E),I.update())}function sn(I,E){const et=I.colorSpace,ot=I.format,pt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||et!==Pu&&et!==_s&&(Le.getTransfer(et)===Ze?(ot!==Hi||pt!==pi)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",et)),E}function Ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(m.width=I.naturalWidth||I.width,m.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(m.width=I.displayWidth,m.height=I.displayHeight):(m.width=I.width,m.height=I.height),m}this.allocateTextureUnit=q,this.resetTextureUnits=nt,this.getTextureUnits=Y,this.setTextureUnits=tt,this.setTexture2D=ft,this.setTexture2DArray=lt,this.setTexture3D=dt,this.setTextureCube=Et,this.rebindTextures=_e,this.setupRenderTarget=be,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=en,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function gC(o,t){function i(s,l=_s){let u;const h=Le.getTransfer(l);if(s===pi)return o.UNSIGNED_BYTE;if(s===Qp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Jp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===jx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===$x)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Qx)return o.BYTE;if(s===Jx)return o.SHORT;if(s===Cl)return o.UNSIGNED_SHORT;if(s===Kp)return o.INT;if(s===ua)return o.UNSIGNED_INT;if(s===oa)return o.FLOAT;if(s===fa)return o.HALF_FLOAT;if(s===tS)return o.ALPHA;if(s===eS)return o.RGB;if(s===Hi)return o.RGBA;if(s===za)return o.DEPTH_COMPONENT;if(s===Js)return o.DEPTH_STENCIL;if(s===nS)return o.RED;if(s===jp)return o.RED_INTEGER;if(s===tr)return o.RG;if(s===$p)return o.RG_INTEGER;if(s===tm)return o.RGBA_INTEGER;if(s===Cu||s===wu||s===Nu||s===Du)if(h===Ze)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Cu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===wu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Nu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Du)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Cu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===wu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Nu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Du)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===hp||s===dp||s===pp||s===mp)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===hp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===dp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===pp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===mp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===gp||s===vp||s===_p||s===xp||s===Sp||s===Lu||s===yp)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===gp||s===vp)return h===Ze?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===_p)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===xp)return u.COMPRESSED_R11_EAC;if(s===Sp)return u.COMPRESSED_SIGNED_R11_EAC;if(s===Lu)return u.COMPRESSED_RG11_EAC;if(s===yp)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Mp||s===Ep||s===bp||s===Tp||s===Ap||s===Rp||s===Cp||s===wp||s===Np||s===Dp||s===Up||s===Lp||s===Op||s===Pp)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Mp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ep)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===bp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Tp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Ap)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Rp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Cp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===wp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Np)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Dp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Up)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Lp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Op)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Pp)return h===Ze?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ip||s===zp||s===Bp)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===Ip)return h===Ze?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===zp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Bp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Fp||s===Hp||s===Ou||s===Gp)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===Fp)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Hp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ou)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Gp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===wl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const vC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_C=`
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

}`;class xC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new fS(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new ha({vertexShader:vC,fragmentShader:_C,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Gn(new Il(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class SC extends er{constructor(t,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",p=1,m=null,_=null,g=null,v=null,y=null,T=null;const w=typeof XRWebGLBinding<"u",M=new xC,S={},D=i.getContextAttributes();let B=null,C=null;const U=[],L=[],O=new ee;let b=null,N=null;const P=new Ci;P.viewport=new on;const F=new Ci;F.viewport=new on;const X=[P,F],nt=new Rb;let Y=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ht=U[J];return ht===void 0&&(ht=new Nd,U[J]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(J){let ht=U[J];return ht===void 0&&(ht=new Nd,U[J]=ht),ht.getGripSpace()},this.getHand=function(J){let ht=U[J];return ht===void 0&&(ht=new Nd,U[J]=ht),ht.getHandSpace()};function q(J){const ht=L.indexOf(J.inputSource);if(ht===-1)return;const Tt=U[ht];Tt!==void 0&&(Tt.update(J.inputSource,J.frame,m||h),Tt.dispatchEvent({type:J.type,data:J.inputSource}))}function Q(){l.removeEventListener("select",q),l.removeEventListener("selectstart",q),l.removeEventListener("selectend",q),l.removeEventListener("squeeze",q),l.removeEventListener("squeezestart",q),l.removeEventListener("squeezeend",q),l.removeEventListener("end",Q),l.removeEventListener("inputsourceschange",ft);for(let J=0;J<U.length;J++){const ht=L[J];ht!==null&&(L[J]=null,U[J].disconnect(ht))}Y=null,tt=null,M.reset();for(const J in S)delete S[J];if(t.setRenderTarget(B),y=null,v=null,g=null,l=null,C=null,Rt.stop(),s.isPresenting=!1,t.setPixelRatio(b),t.setSize(O.width,O.height,!1),N!==null){const J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){u=J,s.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,s.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(J){m=J},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return g===null&&w&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(J){if(l=J,l!==null){if(B=t.getRenderTarget(),l.addEventListener("select",q),l.addEventListener("selectstart",q),l.addEventListener("selectend",q),l.addEventListener("squeeze",q),l.addEventListener("squeezestart",q),l.addEventListener("squeezeend",q),l.addEventListener("end",Q),l.addEventListener("inputsourceschange",ft),D.xrCompatible!==!0&&await i.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(O),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,zt=null,vt=null;D.depth&&(vt=D.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Tt=D.stencil?Js:za,zt=D.stencil?wl:ua);const Ct={colorFormat:i.RGBA8,depthFormat:vt,scaleFactor:u};g=this.getBinding(),v=g.createProjectionLayer(Ct),l.updateRenderState({layers:[v]}),t.setPixelRatio(1),t.setSize(v.textureWidth,v.textureHeight,!1),C=new Gi(v.textureWidth,v.textureHeight,{format:Hi,type:pi,depthTexture:new Ll(v.textureWidth,v.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:D.stencil,colorSpace:t.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Tt={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:u};y=new XRWebGLLayer(l,i,Tt),l.updateRenderState({baseLayer:y}),t.setPixelRatio(1),t.setSize(y.framebufferWidth,y.framebufferHeight,!1),C=new Gi(y.framebufferWidth,y.framebufferHeight,{format:Hi,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),Rt.setContext(l),Rt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ft(J){for(let ht=0;ht<J.removed.length;ht++){const Tt=J.removed[ht],zt=L.indexOf(Tt);zt>=0&&(L[zt]=null,U[zt].disconnect(Tt))}for(let ht=0;ht<J.added.length;ht++){const Tt=J.added[ht];let zt=L.indexOf(Tt);if(zt===-1){for(let Ct=0;Ct<U.length;Ct++)if(Ct>=L.length){L.push(Tt),zt=Ct;break}else if(L[Ct]===null){L[Ct]=Tt,zt=Ct;break}if(zt===-1)break}const vt=U[zt];vt&&vt.connect(Tt)}}const lt=new Z,dt=new Z;function Et(J,ht,Tt){lt.setFromMatrixPosition(ht.matrixWorld),dt.setFromMatrixPosition(Tt.matrixWorld);const zt=lt.distanceTo(dt),vt=ht.projectionMatrix.elements,Ct=Tt.projectionMatrix.elements,Xe=vt[14]/(vt[10]-1),ge=vt[14]/(vt[10]+1),_e=(vt[9]+1)/vt[5],be=(vt[9]-1)/vt[5],ne=(vt[8]-1)/vt[0],ae=(Ct[8]+1)/Ct[0],ke=Xe*ne,dn=Xe*ae,Be=zt/(-ne+ae),en=Be*-ne;if(ht.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(en),J.translateZ(Be),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),vt[10]===-1)J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const W=Xe+Be,sn=ge+Be,Ie=ke-en,I=dn+(zt-en),E=_e*ge/sn*W,et=be*ge/sn*W;J.projectionMatrix.makePerspective(Ie,I,E,et,W,sn),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Jt(J,ht){ht===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ht.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(l===null)return;let ht=J.near,Tt=J.far;M.texture!==null&&(M.depthNear>0&&(ht=M.depthNear),M.depthFar>0&&(Tt=M.depthFar)),nt.near=F.near=P.near=ht,nt.far=F.far=P.far=Tt,(Y!==nt.near||tt!==nt.far)&&(l.updateRenderState({depthNear:nt.near,depthFar:nt.far}),Y=nt.near,tt=nt.far),nt.layers.mask=J.layers.mask|6,P.layers.mask=nt.layers.mask&-5,F.layers.mask=nt.layers.mask&-3;const zt=J.parent,vt=nt.cameras;Jt(nt,zt);for(let Ct=0;Ct<vt.length;Ct++)Jt(vt[Ct],zt);vt.length===2?Et(nt,P,F):nt.projectionMatrix.copy(P.projectionMatrix),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),Zt(J,nt,zt)};function Zt(J,ht,Tt){Tt===null?J.matrix.copy(ht.matrixWorld):(J.matrix.copy(Tt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ht.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ht.projectionMatrix),J.projectionMatrixInverse.copy(ht.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ul*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return nt},this.getFoveation=function(){if(!(v===null&&y===null))return p},this.setFoveation=function(J){p=J,v!==null&&(v.fixedFoveation=J),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=J)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(nt)},this.getCameraTexture=function(J){return S[J]};let H=null;function mt(J,ht){if(_=ht.getViewerPose(m||h),T=ht,_!==null){const Tt=_.views;y!==null&&(t.setRenderTargetFramebuffer(C,y.framebuffer),t.setRenderTarget(C));let zt=!1;Tt.length!==nt.cameras.length&&(nt.cameras.length=0,zt=!0);for(let ge=0;ge<Tt.length;ge++){const _e=Tt[ge];let be=null;if(y!==null)be=y.getViewport(_e);else{const ae=g.getViewSubImage(v,_e);be=ae.viewport,ge===0&&(t.setRenderTargetTextures(C,ae.colorTexture,ae.depthStencilTexture),t.setRenderTarget(C))}let ne=X[ge];ne===void 0&&(ne=new Ci,ne.layers.enable(ge),ne.viewport=new on,X[ge]=ne),ne.matrix.fromArray(_e.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(_e.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(be.x,be.y,be.width,be.height),ge===0&&(nt.matrix.copy(ne.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale)),zt===!0&&nt.cameras.push(ne)}const vt=l.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&w){g=s.getBinding();const ge=g.getDepthInformation(Tt[0]);ge&&ge.isValid&&ge.texture&&M.init(ge,l.renderState)}if(vt&&vt.includes("camera-access")&&w){t.state.unbindTexture(),g=s.getBinding();for(let ge=0;ge<Tt.length;ge++){const _e=Tt[ge].camera;if(_e){let be=S[_e];be||(be=new fS,S[_e]=be);const ne=g.getCameraImage(_e);be.sourceTexture=ne}}}}for(let Tt=0;Tt<U.length;Tt++){const zt=L[Tt],vt=U[Tt];zt!==null&&vt!==void 0&&vt.update(zt,ht,m||h)}H&&H(J,ht),ht.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ht}),T=null}const Rt=new xS;Rt.setAnimationLoop(mt),this.setAnimationLoop=function(J){H=J},this.dispose=function(){}}}const yC=new an,AS=new de;AS.set(-1,0,0,0,1,0,0,0,1);function MC(o,t){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,mS(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,D,B,C){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?u(M,S):S.isMeshLambertMaterial?(u(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(u(M,S),g(M,S)):S.isMeshPhongMaterial?(u(M,S),_(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(u(M,S),v(M,S),S.isMeshPhysicalMaterial&&y(M,S,C)):S.isMeshMatcapMaterial?(u(M,S),T(M,S)):S.isMeshDepthMaterial?u(M,S):S.isMeshDistanceMaterial?(u(M,S),w(M,S)):S.isMeshNormalMaterial?u(M,S):S.isLineBasicMaterial?(h(M,S),S.isLineDashedMaterial&&d(M,S)):S.isPointsMaterial?p(M,S,D,B):S.isSpriteMaterial?m(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function u(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ei&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ei&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const D=t.get(S),B=D.envMap,C=D.envMapRotation;B&&(M.envMap.value=B,M.envMapRotation.value.setFromMatrix4(yC.makeRotationFromEuler(C)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(AS),M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function h(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function d(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function p(M,S,D,B){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*D,M.scale.value=B*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function m(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function _(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function g(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function v(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function y(M,S,D){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ei&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.retroreflectivity>0&&(M.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=D.texture,M.transmissionSamplerSize.value.set(D.width,D.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,S){S.matcap&&(M.matcap.value=S.matcap)}function w(M,S){const D=t.get(S).light;M.referencePosition.value.setFromMatrixPosition(D.matrixWorld),M.nearDistance.value=D.shadow.camera.near,M.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function EC(o,t,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(C,U){const L=U.program;s.uniformBlockBinding(C,L)}function m(C,U){let L=l[C.id];L===void 0&&(M(C),L=_(C),l[C.id]=L,C.addEventListener("dispose",D));const O=U.program;s.updateUBOMapping(C,O);const b=t.render.frame;u[C.id]!==b&&(v(C),u[C.id]=b)}function _(C){const U=g();C.__bindingPointIndex=U;const L=o.createBuffer(),O=C.__size,b=C.usage;return o.bindBuffer(o.UNIFORM_BUFFER,L),o.bufferData(o.UNIFORM_BUFFER,O,b),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,L),L}function g(){for(let C=0;C<d;C++)if(h.indexOf(C)===-1)return h.push(C),C;return ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(C){const U=l[C.id],L=C.uniforms,O=C.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let b=0,N=L.length;b<N;b++){const P=L[b];if(Array.isArray(P))for(let F=0,X=P.length;F<X;F++)y(P[F],b,F,O);else y(P,b,0,O)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function y(C,U,L,O){if(w(C,U,L,O)===!0){const b=C.__offset,N=C.value;if(Array.isArray(N)){let P=0;for(let F=0;F<N.length;F++){const X=N[F],nt=S(X);T(X,C.__data,P),typeof X!="number"&&typeof X!="boolean"&&!X.isMatrix3&&!ArrayBuffer.isView(X)&&(P+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}}else T(N,C.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,b,C.__data)}}function T(C,U,L){typeof C=="number"||typeof C=="boolean"?U[0]=C:C.isMatrix3?(U[0]=C.elements[0],U[1]=C.elements[1],U[2]=C.elements[2],U[3]=0,U[4]=C.elements[3],U[5]=C.elements[4],U[6]=C.elements[5],U[7]=0,U[8]=C.elements[6],U[9]=C.elements[7],U[10]=C.elements[8],U[11]=0):ArrayBuffer.isView(C)?U.set(new C.constructor(C.buffer,C.byteOffset,U.length)):C.toArray(U,L)}function w(C,U,L,O){const b=C.value,N=U+"_"+L;if(O[N]===void 0)return typeof b=="number"||typeof b=="boolean"?O[N]=b:ArrayBuffer.isView(b)?O[N]=b.slice():O[N]=b.clone(),!0;{const P=O[N];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return O[N]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(P.equals(b)===!1)return P.copy(b),!0}}return!1}function M(C){const U=C.uniforms;let L=0;const O=16;for(let N=0,P=U.length;N<P;N++){const F=Array.isArray(U[N])?U[N]:[U[N]];for(let X=0,nt=F.length;X<nt;X++){const Y=F[X],tt=Array.isArray(Y.value)?Y.value:[Y.value];for(let q=0,Q=tt.length;q<Q;q++){const ft=tt[q],lt=S(ft),dt=L%O,Et=dt%lt.boundary,Jt=dt+Et;L+=Et,Jt!==0&&O-Jt<lt.storage&&(L+=O-Jt),Y.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=L,L+=lt.storage}}}const b=L%O;return b>0&&(L+=O-b),C.__size=L,C.__cache={},this}function S(C){const U={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(U.boundary=4,U.storage=4):C.isVector2?(U.boundary=8,U.storage=8):C.isVector3||C.isColor?(U.boundary=16,U.storage=12):C.isVector4?(U.boundary=16,U.storage=16):C.isMatrix3?(U.boundary=48,U.storage=48):C.isMatrix4?(U.boundary=64,U.storage=64):C.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(U.boundary=16,U.storage=C.byteLength):le("WebGLRenderer: Unsupported uniform value type.",C),U}function D(C){const U=C.target;U.removeEventListener("dispose",D);const L=h.indexOf(U.__bindingPointIndex);h.splice(L,1),o.deleteBuffer(l[U.id]),delete l[U.id],delete u[U.id]}function B(){for(const C in l)o.deleteBuffer(l[C]);h=[],l={},u={}}return{bind:p,update:m,dispose:B}}const bC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let aa=null;function TC(){return aa===null&&(aa=new Z1(bC,16,16,tr,fa),aa.name="DFG_LUT",aa.minFilter=Hn,aa.magFilter=Hn,aa.wrapS=Oa,aa.wrapT=Oa,aa.generateMipmaps=!1,aa.needsUpdate=!0),aa}class AC{constructor(t={}){const{canvas:i=o1(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:y=pi}=t;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=h;const w=y,M=new Set([tm,$p,jp]),S=new Set([pi,ua,Cl,wl,Qp,Jp]),D=new Uint32Array(4),B=new Int32Array(4),C=new Z;let U=null,L=null;const O=[],b=[];let N=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ca,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let F=!1,X=null,nt=null,Y=null,tt=null;this._outputColorSpace=ti;let q=0,Q=0,ft=null,lt=-1,dt=null;const Et=new on,Jt=new on;let Zt=null;const H=new Ee(0);let mt=0,Rt=i.width,J=i.height,ht=1,Tt=null,zt=null;const vt=new on(0,0,Rt,J),Ct=new on(0,0,Rt,J);let Xe=!1;const ge=new om;let _e=!1,be=!1;const ne=new an,ae=new Z,ke=new on,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function en(){return ft===null?ht:1}let W=s;function sn(A,G){return i.getContext(A,G)}let Ie,I,E,et,ot,pt,At,Dt,gt,Mt,Nt,$t,It,Pt,Xt,ie,ue,k,wt,yt,Ut,Vt,bt;try{const A={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Yp}`),i.addEventListener("webglcontextlost",De,!1),i.addEventListener("webglcontextrestored",fe,!1),i.addEventListener("webglcontextcreationerror",ni,!1),W===null){const G="webgl2";if(W=sn(G,A),W===null)throw sn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(A){throw i.removeEventListener("webglcontextlost",De,!1),i.removeEventListener("webglcontextrestored",fe,!1),i.removeEventListener("webglcontextcreationerror",ni,!1),ze("WebGLRenderer: "+A.message),A}function jt(){Ie=new TR(W),Ie.init(),Ut=new gC(W,Ie),I=new mR(W,Ie,t,Ut),E=new pC(W,Ie),I.reversedDepthBuffer&&v&&E.buffers.depth.setReversed(!0),nt=W.createFramebuffer(),Y=W.createFramebuffer(),tt=W.createFramebuffer(),et=new CR(W),ot=new tC,pt=new mC(W,Ie,E,ot,I,Ut,et),At=new bR(P),Dt=new Nb(W),Vt=new dR(W,Dt),gt=new AR(W,Dt,et,Vt),Mt=new NR(W,gt,Dt,Vt,et),k=new wR(W,I,pt),Xt=new gR(ot),Nt=new $3(P,At,Ie,I,Vt,Xt),$t=new MC(P,ot),It=new nC,Pt=new lC(Ie),ue=new hR(P,At,E,Mt,T,p),ie=new dC(P,Mt,I),bt=new EC(W,et,I,E),wt=new pR(W,Ie,et),yt=new RR(W,Ie,et),et.programs=Nt.programs,P.capabilities=I,P.extensions=Ie,P.properties=ot,P.renderLists=It,P.shadowMap=ie,P.state=E,P.info=et}w!==pi&&(N=new UR(w,i.width,i.height,d,l,u));const Gt=new SC(P,W);this.xr=Gt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const A=Ie.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ie.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(A){A!==void 0&&(ht=A,this.setSize(Rt,J,!1))},this.getSize=function(A){return A.set(Rt,J)},this.setSize=function(A,G,ut=!0){if(Gt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=A,J=G,i.width=Math.floor(A*ht),i.height=Math.floor(G*ht),ut===!0&&(i.style.width=A+"px",i.style.height=G+"px"),N!==null&&N.setSize(i.width,i.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Rt*ht,J*ht).floor()},this.setDrawingBufferSize=function(A,G,ut){Rt=A,J=G,ht=ut,i.width=Math.floor(A*ut),i.height=Math.floor(G*ut),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(w===pi){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Et)},this.getViewport=function(A){return A.copy(vt)},this.setViewport=function(A,G,ut,at){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,G,ut,at),E.viewport(Et.copy(vt).multiplyScalar(ht).round())},this.getScissor=function(A){return A.copy(Ct)},this.setScissor=function(A,G,ut,at){A.isVector4?Ct.set(A.x,A.y,A.z,A.w):Ct.set(A,G,ut,at),E.scissor(Jt.copy(Ct).multiplyScalar(ht).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(A){E.setScissorTest(Xe=A)},this.setOpaqueSort=function(A){Tt=A},this.setTransparentSort=function(A){zt=A},this.getClearColor=function(A){return A.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ut=!0){let at=0;if(A){let st=!1;if(ft!==null){const Bt=ft.texture.format;st=M.has(Bt)}if(st){const Bt=ft.texture.type,kt=S.has(Bt),Lt=ue.getClearColor(),Yt=ue.getClearAlpha(),Kt=Lt.r,oe=Lt.g,he=Lt.b;kt?(D[0]=Kt,D[1]=oe,D[2]=he,D[3]=Yt,W.clearBufferuiv(W.COLOR,0,D)):(B[0]=Kt,B[1]=oe,B[2]=he,B[3]=Yt,W.clearBufferiv(W.COLOR,0,B))}else at|=W.COLOR_BUFFER_BIT}G&&(at|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(at|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&W.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),X=A},this.dispose=function(){i.removeEventListener("webglcontextlost",De,!1),i.removeEventListener("webglcontextrestored",fe,!1),i.removeEventListener("webglcontextcreationerror",ni,!1),ue.dispose(),It.dispose(),Pt.dispose(),ot.dispose(),At.dispose(),Mt.dispose(),Vt.dispose(),bt.dispose(),Nt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",Ms),Gt.removeEventListener("sessionend",Ha),Xi.stop()};function De(A){A.preventDefault(),z_("WebGLRenderer: Context Lost."),F=!0}function fe(){z_("WebGLRenderer: Context Restored."),F=!1;const A=et.autoReset,G=ie.enabled,ut=ie.autoUpdate,at=ie.needsUpdate,st=ie.type;jt(),et.autoReset=A,ie.enabled=G,ie.autoUpdate=ut,ie.needsUpdate=at,ie.type=st}function ni(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function gi(A){const G=A.target;G.removeEventListener("dispose",gi),Xu(G)}function Xu(A){nr(A),ot.remove(A)}function nr(A){const G=ot.get(A).programs;G!==void 0&&(G.forEach(function(ut){Nt.releaseProgram(ut)}),A.isShaderMaterial&&Nt.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ut,at,st,Bt){G===null&&(G=dn);const kt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Lt=yo(A,G,ut,at,st);E.setMaterial(at,kt);let Yt=ut.index,Kt=1;if(at.wireframe===!0){if(Yt=gt.getWireframeAttribute(ut),Yt===void 0)return;Kt=2}const oe=ut.drawRange,he=ut.attributes.position;let Wt=oe.start*Kt,Te=(oe.start+oe.count)*Kt;Bt!==null&&(Wt=Math.max(Wt,Bt.start*Kt),Te=Math.min(Te,(Bt.start+Bt.count)*Kt)),Yt!==null?(Wt=Math.max(Wt,0),Te=Math.min(Te,Yt.count)):he!=null&&(Wt=Math.max(Wt,0),Te=Math.min(Te,he.count));const xe=Te-Wt;if(xe<0||xe===1/0)return;Vt.setup(st,at,Lt,ut,Yt);let Ke,Ge=wt;if(Yt!==null&&(Ke=Dt.get(Yt),Ge=yt,Ge.setIndex(Ke)),st.isMesh)at.wireframe===!0?(E.setLineWidth(at.wireframeLinewidth*en()),Ge.setMode(W.LINES)):Ge.setMode(W.TRIANGLES);else if(st.isLine){let xn=at.linewidth;xn===void 0&&(xn=1),E.setLineWidth(xn*en()),st.isLineSegments?Ge.setMode(W.LINES):st.isLineLoop?Ge.setMode(W.LINE_LOOP):Ge.setMode(W.LINE_STRIP)}else st.isPoints?Ge.setMode(W.POINTS):st.isSprite&&Ge.setMode(W.TRIANGLES);if(st.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))Ge.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const xn=st._multiDrawStarts,Ft=st._multiDrawCounts,ln=st._multiDrawCount,Ue=Yt?Dt.get(Yt).bytesPerElement:1,Vn=ot.get(at).currentProgram.getUniforms();for(let ii=0;ii<ln;ii++)Vn.setValue(W,"_gl_DrawID",ii),Ge.render(xn[ii]/Ue,Ft[ii])}else if(st.isInstancedMesh)Ge.renderInstances(Wt,xe,st.count);else if(ut.isInstancedBufferGeometry){const xn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Ft=Math.min(ut.instanceCount,xn);Ge.renderInstances(Wt,xe,Ft)}else Ge.render(Wt,xe)};function ys(A,G,ut,at){X!==null&&A.isNodeMaterial&&X.setObject(at,A),_e===!0&&Xt.setState(A,ut,!1),A.transparent===!0&&A.side===Bi&&A.forceSinglePass===!1?(A.side=ei,A.needsUpdate=!0,Es(A,G,at),A.side=js,A.needsUpdate=!0,Es(A,G,at),A.side=Bi):Es(A,G,at)}this.compile=function(A,G,ut=null){ut===null&&(ut=A),X!==null&&X.renderStart(A,G,ut),L=Pt.get(ut),L.init(G),b.push(L),ut.traverseVisible(function(st){st.isLight&&st.layers.test(G.layers)&&(L.pushLight(st),st.castShadow&&L.pushShadow(st))}),A!==ut&&A.traverseVisible(function(st){st.isLight&&st.layers.test(G.layers)&&(L.pushLight(st),st.castShadow&&L.pushShadow(st))}),L.setupLights(),X!==null&&X.updateLights(L.state.lightsArray),be=this.localClippingEnabled,_e=Xt.init(this.clippingPlanes,be),_e===!0&&Xt.setGlobalState(this.clippingPlanes,G),X!==null&&ie.render(L.state.shadowsArray,ut,G);const at=new Set;return A.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Bt=st.material;if(Bt)if(Array.isArray(Bt))for(let kt=0;kt<Bt.length;kt++){const Lt=Bt[kt];ys(Lt,ut,G,st),at.add(Lt)}else ys(Bt,ut,G,st),at.add(Bt)}),L=b.pop(),X!==null&&X.renderEnd(),at},this.compileAsync=function(A,G,ut=null){const at=this.compile(A,G,ut);return new Promise(st=>{function Bt(){if(at.forEach(function(kt){const Yt=ot.get(kt).currentProgram;(Yt===void 0||Yt.isReady())&&at.delete(kt)}),at.size===0){st(A);return}setTimeout(Bt,10)}Ie.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Fa=null;function da(A){Fa&&Fa(A)}function Ms(){Xi.stop()}function Ha(){Xi.start()}const Xi=new xS;Xi.setAnimationLoop(da),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(A){Fa=A,Gt.setAnimationLoop(A),A===null?Xi.stop():Xi.start()},Gt.addEventListener("sessionstart",Ms),Gt.addEventListener("sessionend",Ha),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;X!==null&&X.renderStart(A,G);const ut=Gt.enabled===!0&&Gt.isPresenting===!0,at=N!==null&&(ft===null||ut)&&N.begin(P,ft);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Gt.enabled===!0&&Gt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Gt.cameraAutoUpdate===!0&&Gt.updateCamera(G),G=Gt.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,G,ft),L=Pt.get(A,b.length),L.init(G),L.state.textureUnits=pt.getTextureUnits(),b.push(L),ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ge.setFromProjectionMatrix(ne,la,G.reversedDepth),be=this.localClippingEnabled,_e=Xt.init(this.clippingPlanes,be),U=It.get(A,O.length),U.init(),O.push(U),Gt.enabled===!0&&Gt.isPresenting===!0){const kt=P.xr.getDepthSensingMesh();kt!==null&&go(kt,G,-1/0,P.sortObjects)}go(A,G,0,P.sortObjects),U.finish(),X!==null&&X.updateLights(L.state.lightsArray),P.sortObjects===!0&&U.sort(Tt,zt),Be=Gt.enabled===!1||Gt.isPresenting===!1||Gt.hasDepthSensing()===!1,Be&&ue.addToRenderList(U,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),_e===!0&&Xt.beginShadows();const st=L.state.shadowsArray;if(ie.render(st,A,G),_e===!0&&Xt.endShadows(),(at&&N.hasRenderPass())===!1){const kt=U.opaque,Lt=U.transmissive;if(L.setupLights(),G.isArrayCamera){const Yt=G.cameras;if(Lt.length>0)for(let Kt=0,oe=Yt.length;Kt<oe;Kt++){const he=Yt[Kt];ir(kt,Lt,A,he)}Be&&ue.render(A);for(let Kt=0,oe=Yt.length;Kt<oe;Kt++){const he=Yt[Kt];vo(U,A,he,he.viewport)}}else Lt.length>0&&ir(kt,Lt,A,G),Be&&ue.render(A),vo(U,A,G)}ft!==null&&Q===0&&(pt.updateMultisampleRenderTarget(ft),pt.updateRenderTargetMipmap(ft)),at&&N.end(P),A.isScene===!0&&A.onAfterRender(P,A,G),Vt.resetDefaultState(),lt=-1,dt=null,b.pop(),b.length>0?(L=b[b.length-1],pt.setTextureUnits(L.state.textureUnits),_e===!0&&Xt.setGlobalState(P.clippingPlanes,L.state.camera)):L=null,O.pop(),O.length>0?U=O[O.length-1]:U=null,X!==null&&X.renderEnd()};function go(A,G,ut,at){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ut=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLightProbeGrid)L.pushLightProbeGrid(A);else if(A.isLight)L.pushLight(A),A.castShadow&&L.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||A.intersectsFrustum(ge)){at&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ne);const kt=Mt.update(A),Lt=A.material;Lt.visible&&U.push(A,kt,Lt,ut,ke.z,null,G)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||A.intersectsFrustum(ge))){const kt=Mt.update(A),Lt=A.material;if(at&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),ke.copy(kt.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(ne)),Array.isArray(Lt)){const Yt=kt.groups;for(let Kt=0,oe=Yt.length;Kt<oe;Kt++){const he=Yt[Kt],Wt=Lt[he.materialIndex];Wt&&Wt.visible&&U.push(A,kt,Wt,ut,ke.z,he,G)}}else Lt.visible&&U.push(A,kt,Lt,ut,ke.z,null,G)}}const Bt=A.children;for(let kt=0,Lt=Bt.length;kt<Lt;kt++)go(Bt[kt],G,ut,at)}function vo(A,G,ut,at){const{opaque:st,transmissive:Bt,transparent:kt}=A;L.setupLightsView(ut),_e===!0&&Xt.setGlobalState(P.clippingPlanes,ut),at&&E.viewport(Et.copy(at)),st.length>0&&ki(st,G,ut),Bt.length>0&&ki(Bt,G,ut),kt.length>0&&ki(kt,G,ut),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function ir(A,G,ut,at){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[at.id]===void 0){const Wt=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[at.id]=new Gi(1,1,{generateMipmaps:!0,type:Wt?fa:pi,minFilter:Qs,samples:Math.max(4,I.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}const Bt=L.state.transmissionRenderTarget[at.id],kt=at.viewport||Et;Bt.setSize(kt.z*P.transmissionResolutionScale,kt.w*P.transmissionResolutionScale);const Lt=P.getRenderTarget(),Yt=P.getActiveCubeFace(),Kt=P.getActiveMipmapLevel();P.setRenderTarget(Bt),P.getClearColor(H),mt=P.getClearAlpha(),mt<1&&P.setClearColor(16777215,.5),P.clear(),Be&&ue.render(ut);const oe=P.toneMapping;P.toneMapping=ca;const he=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),L.setupLightsView(at),_e===!0&&Xt.setGlobalState(P.clippingPlanes,at),ki(A,ut,at),pt.updateMultisampleRenderTarget(Bt),pt.updateRenderTargetMipmap(Bt),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Te=0,xe=G.length;Te<xe;Te++){const Ke=G[Te],{object:Ge,geometry:xn,material:Ft,group:ln}=Ke;if(Ft.side===Bi&&Ge.layers.test(at.layers)){const Ue=Ft.side;Ft.side=ei,Ft.needsUpdate=!0,zl(Ge,ut,at,xn,Ft,ln),Ft.side=Ue,Ft.needsUpdate=!0,Wt=!0}}Wt===!0&&(pt.updateMultisampleRenderTarget(Bt),pt.updateRenderTargetMipmap(Bt))}P.setRenderTarget(Lt,Yt,Kt),P.setClearColor(H,mt),he!==void 0&&(at.viewport=he),P.toneMapping=oe}function ki(A,G,ut){const at=G.isScene===!0?G.overrideMaterial:null;for(let st=0,Bt=A.length;st<Bt;st++){const kt=A[st],{object:Lt,geometry:Yt,group:Kt}=kt;let oe=kt.material;oe.allowOverride===!0&&at!==null&&(oe=at),Lt.layers.test(ut.layers)&&zl(Lt,G,ut,Yt,oe,Kt)}}function zl(A,G,ut,at,st,Bt){X!==null&&st.isNodeMaterial&&X.setObject(A,st),A.onBeforeRender(P,G,ut,at,st,Bt),A.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),st.onBeforeRender(P,G,ut,at,A,Bt),st.transparent===!0&&st.side===Bi&&st.forceSinglePass===!1?(st.side=ei,st.needsUpdate=!0,P.renderBufferDirect(ut,G,at,st,A,Bt),st.side=js,st.needsUpdate=!0,P.renderBufferDirect(ut,G,at,st,A,Bt),st.side=Bi):P.renderBufferDirect(ut,G,at,st,A,Bt),A.onAfterRender(P,G,ut,at,st,Bt)}function Es(A,G,ut){G.isScene!==!0&&(G=dn);const at=ot.get(A),st=L.state.lights,Bt=L.state.shadowsArray,kt=st.state.version,Lt=Nt.getParameters(A,st.state,Bt,G,ut,L.state.lightProbeGridArray),Yt=Nt.getProgramCacheKey(Lt);let Kt=at.programs;at.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,at.fog=G.fog;const oe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;at.envMap=At.get(A.envMap||at.environment,oe),at.envMapRotation=at.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Kt===void 0&&(A.addEventListener("dispose",gi),Kt=new Map,at.programs=Kt);let he=Kt.get(Yt);if(he!==void 0){if(at.currentProgram===he&&at.lightsStateVersion===kt)return xo(A,Lt),he}else Lt.uniforms=Nt.getUniforms(A),X!==null&&A.isNodeMaterial&&X.build(A,ut,Lt),A.onBeforeCompile(Lt,P),he=Nt.acquireProgram(Lt,Yt),Kt.set(Yt,he),at.uniforms=Lt.uniforms;const Wt=at.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Wt.clippingPlanes=Xt.uniform),xo(A,Lt),at.needsLights=Fl(A),at.lightsStateVersion=kt,at.needsLights&&(Wt.ambientLightColor.value=st.state.ambient,Wt.lightProbe.value=st.state.probe,Wt.sunLights.value=st.state.sun,Wt.sunLightShadows.value=st.state.sunShadow,Wt.directionalLights.value=st.state.directional,Wt.directionalLightShadows.value=st.state.directionalShadow,Wt.spotLights.value=st.state.spot,Wt.spotLightShadows.value=st.state.spotShadow,Wt.rectAreaLights.value=st.state.rectArea,Wt.ltc_1.value=st.state.rectAreaLTC1,Wt.ltc_2.value=st.state.rectAreaLTC2,Wt.pointLights.value=st.state.point,Wt.pointLightShadows.value=st.state.pointShadow,Wt.hemisphereLights.value=st.state.hemi,Wt.sunShadowMatrix.value=st.state.sunShadowMatrix,Wt.sunShadowCascade.value=st.state.sunShadowCascade,Wt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Wt.spotLightMatrix.value=st.state.spotLightMatrix,Wt.spotLightMap.value=st.state.spotLightMap,Wt.pointShadowMatrix.value=st.state.pointShadowMatrix),at.lightProbeGrid=L.state.lightProbeGridArray.length>0,at.currentProgram=he,at.uniformsList=null,he}function _o(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=Uu.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function xo(A,G){const ut=ot.get(A);ut.outputColorSpace=G.outputColorSpace,ut.batching=G.batching,ut.batchingColor=G.batchingColor,ut.instancing=G.instancing,ut.instancingColor=G.instancingColor,ut.instancingMorph=G.instancingMorph,ut.skinning=G.skinning,ut.morphTargets=G.morphTargets,ut.morphNormals=G.morphNormals,ut.morphColors=G.morphColors,ut.morphTargetsCount=G.morphTargetsCount,ut.numClippingPlanes=G.numClippingPlanes,ut.numIntersection=G.numClipIntersection,ut.vertexAlphas=G.vertexAlphas,ut.vertexTangents=G.vertexTangents,ut.toneMapping=G.toneMapping}function So(A,G){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;C.setFromMatrixPosition(G.matrixWorld);for(let ut=0,at=A.length;ut<at;ut++){const st=A[ut];if(st.texture!==null&&st.boundingBox.containsPoint(C))return st}return null}function yo(A,G,ut,at,st){G.isScene!==!0&&(G=dn),pt.resetTextureUnits();const Bt=G.fog,kt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?G.environment:null,Lt=ft===null?P.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Le.workingColorSpace,Yt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Kt=At.get(at.envMap||kt,Yt),oe=at.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,he=!!ut.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Wt=!!ut.morphAttributes.position,Te=!!ut.morphAttributes.normal,xe=!!ut.morphAttributes.color;let Ke=ca;at.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ke=P.toneMapping);const Ge=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,xn=Ge!==void 0?Ge.length:0,Ft=ot.get(at),ln=L.state.lights;if(_e===!0&&(be===!0||A!==dt)){const Ce=A===dt&&at.id===lt;Xt.setState(at,A,Ce)}let Ue=!1;at.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==ln.state.version||Ft.outputColorSpace!==Lt||st.isBatchedMesh&&Ft.batching===!1||!st.isBatchedMesh&&Ft.batching===!0||st.isBatchedMesh&&Ft.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Ft.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Ft.instancing===!1||!st.isInstancedMesh&&Ft.instancing===!0||st.isSkinnedMesh&&Ft.skinning===!1||!st.isSkinnedMesh&&Ft.skinning===!0||st.isInstancedMesh&&Ft.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Ft.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Ft.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Ft.instancingMorph===!1&&st.morphTexture!==null||Ft.envMap!==Kt||at.fog===!0&&Ft.fog!==Bt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Xt.numPlanes||Ft.numIntersection!==Xt.numIntersection)||Ft.vertexAlphas!==oe||Ft.vertexTangents!==he||Ft.morphTargets!==Wt||Ft.morphNormals!==Te||Ft.morphColors!==xe||Ft.toneMapping!==Ke||Ft.morphTargetsCount!==xn||!!Ft.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(Ue=!0):(Ue=!0,Ft.__version=at.version);let Vn=Ft.currentProgram;Ue===!0&&(Vn=Es(at,G,st),X&&at.isNodeMaterial&&X.onUpdateProgram(at,Vn,Ft));let ii=!1,Wi=!1,Se=!1;const Fe=Vn.getUniforms(),je=Ft.uniforms;if(E.useProgram(Vn.program)&&(ii=!0,Wi=!0,Se=!0),at.id!==lt&&(lt=at.id,Wi=!0),Ft.needsLights){const Ce=So(L.state.lightProbeGridArray,st);Ft.lightProbeGrid!==Ce&&(Ft.lightProbeGrid=Ce,Wi=!0)}if(ii||dt!==A){E.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Fe.setValue(W,"projectionMatrix",A.projectionMatrix),Fe.setValue(W,"viewMatrix",A.matrixWorldInverse);const cn=Fe.map.cameraPosition;cn!==void 0&&cn.setValue(W,ae.setFromMatrixPosition(A.matrixWorld)),I.logarithmicDepthBuffer&&Fe.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Fe.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),dt!==A&&(dt=A,Wi=!0,Se=!0)}if(Ft.needsLights&&(ln.state.sunShadowMap.length>0&&Fe.setValue(W,"sunShadowMap",ln.state.sunShadowMap,pt),ln.state.directionalShadowMap.length>0&&Fe.setValue(W,"directionalShadowMap",ln.state.directionalShadowMap,pt),ln.state.spotShadowMap.length>0&&Fe.setValue(W,"spotShadowMap",ln.state.spotShadowMap,pt),ln.state.pointShadowMap.length>0&&Fe.setValue(W,"pointShadowMap",ln.state.pointShadowMap,pt)),st.isSkinnedMesh){Fe.setOptional(W,st,"bindMatrix"),Fe.setOptional(W,st,"bindMatrixInverse");const Ce=st.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),Fe.setValue(W,"boneTexture",Ce.boneTexture,pt))}st.isBatchedMesh&&(Fe.setOptional(W,st,"batchingTexture"),Fe.setValue(W,"batchingTexture",st._matricesTexture,pt),Fe.setOptional(W,st,"batchingIdTexture"),Fe.setValue(W,"batchingIdTexture",st._indirectTexture,pt),Fe.setOptional(W,st,"batchingColorTexture"),st._colorsTexture!==null&&Fe.setValue(W,"batchingColorTexture",st._colorsTexture,pt));const ai=ut.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&k.update(st,ut,Vn),(Wi||Ft.receiveShadow!==st.receiveShadow)&&(Ft.receiveShadow=st.receiveShadow,Fe.setValue(W,"receiveShadow",st.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&G.environment!==null&&(je.envMapIntensity.value=G.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=TC()),Wi){if(Fe.setValue(W,"toneMappingExposure",P.toneMappingExposure),Ft.needsLights&&Bl(je,Se),Bt&&at.fog===!0&&$t.refreshFogUniforms(je,Bt),$t.refreshMaterialUniforms(je,at,ht,J,L.state.transmissionRenderTarget[A.id]),Ft.needsLights&&Ft.lightProbeGrid){const Ce=Ft.lightProbeGrid;je.probesSH.value=Ce.texture,je.probesMin.value.copy(Ce.boundingBox.min),je.probesMax.value.copy(Ce.boundingBox.max),je.probesResolution.value.copy(Ce.resolution)}Uu.upload(W,_o(Ft),je,pt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Uu.upload(W,_o(Ft),je,pt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Fe.setValue(W,"center",st.center),Fe.setValue(W,"modelViewMatrix",st.modelViewMatrix),Fe.setValue(W,"normalMatrix",st.normalMatrix),Fe.setValue(W,"modelMatrix",st.matrixWorld),at.uniformsGroups!==void 0){const Ce=at.uniformsGroups;for(let cn=0,pa=Ce.length;cn<pa;cn++){const Hl=Ce[cn];bt.update(Hl,Vn),bt.bind(Hl,Vn)}}return Vn}function Bl(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function Fl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(A,G,ut){const at=ot.get(A);at.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),ot.get(A.texture).__webglTexture=G,ot.get(A.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ut,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const ut=ot.get(A);ut.__webglFramebuffer=G,ut.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ut=0){ft=A,q=G,Q=ut;let at=null,st=!1,Bt=!1;if(A){const Lt=ot.get(A);if(Lt.__useDefaultFramebuffer!==void 0){E.bindFramebuffer(W.FRAMEBUFFER,Lt.__webglFramebuffer),Et.copy(A.viewport),Jt.copy(A.scissor),Zt=A.scissorTest,E.viewport(Et),E.scissor(Jt),E.setScissorTest(Zt),lt=-1;return}else if(Lt.__webglFramebuffer===void 0)pt.setupRenderTarget(A);else if(Lt.__hasExternalTextures)pt.rebindTextures(A,ot.get(A.texture).__webglTexture,ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const oe=A.depthTexture;if(Lt.__boundDepthTexture!==oe){if(oe!==null&&ot.has(oe)&&(A.width!==oe.image.width||A.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(A)}}const Yt=A.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Bt=!0);const Kt=ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Kt[G])?at=Kt[G][ut]:at=Kt[G],st=!0):A.samples>0&&pt.useMultisampledRTT(A)===!1?at=ot.get(A).__webglMultisampledFramebuffer:Array.isArray(Kt)?at=Kt[ut]:at=Kt,Et.copy(A.viewport),Jt.copy(A.scissor),Zt=A.scissorTest}else Et.copy(vt).multiplyScalar(ht).floor(),Jt.copy(Ct).multiplyScalar(ht).floor(),Zt=Xe;if(ut!==0&&(at=nt),E.bindFramebuffer(W.FRAMEBUFFER,at)&&E.drawBuffers(A,at),E.viewport(Et),E.scissor(Jt),E.setScissorTest(Zt),st){const Lt=ot.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,Lt.__webglTexture,ut)}else if(Bt){const Lt=G;for(let Yt=0;Yt<A.textures.length;Yt++){const Kt=ot.get(A.textures[Yt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Yt,Kt.__webglTexture,ut,Lt)}}else if(A!==null&&ut!==0){const Lt=ot.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Lt.__webglTexture,ut)}lt=-1};function vi(A){const G=ot.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=I.textureFormatReadable(A.format),G.__typeReadable=I.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ut,at,st,Bt,kt,Lt=0){if(!(A&&A.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&kt!==void 0&&(Yt=Yt[kt]),Yt){E.bindFramebuffer(W.FRAMEBUFFER,Yt);try{const Kt=A.textures[Lt],oe=Kt.format,he=Kt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Lt);const Wt=vi(Kt);if(Wt.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-at&&ut>=0&&ut<=A.height-st&&W.readPixels(G,ut,at,st,Ut.convert(oe),Ut.convert(he),Bt)}finally{const Kt=ft!==null?ot.get(ft).__webglFramebuffer:null;E.bindFramebuffer(W.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(A,G,ut,at,st,Bt,kt,Lt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&kt!==void 0&&(Yt=Yt[kt]),Yt)if(G>=0&&G<=A.width-at&&ut>=0&&ut<=A.height-st){E.bindFramebuffer(W.FRAMEBUFFER,Yt);const Kt=A.textures[Lt],oe=Kt.format,he=Kt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Lt);const Wt=vi(Kt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Te=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Te),W.bufferData(W.PIXEL_PACK_BUFFER,Bt.byteLength,W.STREAM_READ),W.readPixels(G,ut,at,st,Ut.convert(oe),Ut.convert(he),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const xe=ft!==null?ot.get(ft).__webglFramebuffer:null;E.bindFramebuffer(W.FRAMEBUFFER,xe);const Ke=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await l1(W,Ke,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Te),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Bt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Te),W.deleteSync(Ke),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ut=0){const at=Math.pow(2,-ut),st=Math.floor(A.image.width*at),Bt=Math.floor(A.image.height*at),kt=G!==null?G.x:0,Lt=G!==null?G.y:0;pt.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,ut,0,0,kt,Lt,st,Bt),E.unbindTexture()},this.copyTextureToTexture=function(A,G,ut=null,at=null,st=0,Bt=0){let kt,Lt,Yt,Kt,oe,he,Wt,Te,xe;const Ke=A.isCompressedTexture?A.mipmaps[Bt]:A.image;if(ut!==null)kt=ut.max.x-ut.min.x,Lt=ut.max.y-ut.min.y,Yt=ut.isBox3?ut.max.z-ut.min.z:1,Kt=ut.min.x,oe=ut.min.y,he=ut.isBox3?ut.min.z:0;else{const je=Math.pow(2,-st);kt=Math.floor(Ke.width*je),Lt=Math.floor(Ke.height*je),A.isDataArrayTexture?Yt=Ke.depth:A.isData3DTexture?Yt=Math.floor(Ke.depth*je):Yt=1,Kt=0,oe=0,he=0}at!==null?(Wt=at.x,Te=at.y,xe=at.z):(Wt=0,Te=0,xe=0);const Ge=Ut.convert(G.format),xn=Ut.convert(G.type);let Ft;G.isData3DTexture?(pt.setTexture3D(G,0),Ft=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(pt.setTexture2DArray(G,0),Ft=W.TEXTURE_2D_ARRAY):(pt.setTexture2D(G,0),Ft=W.TEXTURE_2D),E.activeTexture(W.TEXTURE0),E.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),E.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),E.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);const ln=E.getParameter(W.UNPACK_ROW_LENGTH),Ue=E.getParameter(W.UNPACK_IMAGE_HEIGHT),Vn=E.getParameter(W.UNPACK_SKIP_PIXELS),ii=E.getParameter(W.UNPACK_SKIP_ROWS),Wi=E.getParameter(W.UNPACK_SKIP_IMAGES);E.pixelStorei(W.UNPACK_ROW_LENGTH,Ke.width),E.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ke.height),E.pixelStorei(W.UNPACK_SKIP_PIXELS,Kt),E.pixelStorei(W.UNPACK_SKIP_ROWS,oe),E.pixelStorei(W.UNPACK_SKIP_IMAGES,he);const Se=A.isDataArrayTexture||A.isData3DTexture,Fe=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const je=ot.get(A),ai=ot.get(G),Ce=ot.get(je.__renderTarget),cn=ot.get(ai.__renderTarget);E.bindFramebuffer(W.READ_FRAMEBUFFER,Ce.__webglFramebuffer),E.bindFramebuffer(W.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let pa=0;pa<Yt;pa++)Se&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ot.get(A).__webglTexture,st,he+pa),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ot.get(G).__webglTexture,Bt,xe+pa)),W.blitFramebuffer(Kt,oe,kt,Lt,Wt,Te,kt,Lt,W.DEPTH_BUFFER_BIT,W.NEAREST);E.bindFramebuffer(W.READ_FRAMEBUFFER,null),E.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(st!==0||A.isRenderTargetTexture||ot.has(A)){const je=ot.get(A),ai=ot.get(G);E.bindFramebuffer(W.READ_FRAMEBUFFER,Y),E.bindFramebuffer(W.DRAW_FRAMEBUFFER,tt);for(let Ce=0;Ce<Yt;Ce++)Se?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,je.__webglTexture,st,he+Ce):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,je.__webglTexture,st),Fe?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ai.__webglTexture,Bt,xe+Ce):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ai.__webglTexture,Bt),st!==0?W.blitFramebuffer(Kt,oe,kt,Lt,Wt,Te,kt,Lt,W.COLOR_BUFFER_BIT,W.NEAREST):Fe?W.copyTexSubImage3D(Ft,Bt,Wt,Te,xe+Ce,Kt,oe,kt,Lt):W.copyTexSubImage2D(Ft,Bt,Wt,Te,Kt,oe,kt,Lt);E.bindFramebuffer(W.READ_FRAMEBUFFER,null),E.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Fe?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(Ft,Bt,Wt,Te,xe,kt,Lt,Yt,Ge,xn,Ke.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(Ft,Bt,Wt,Te,xe,kt,Lt,Yt,Ge,Ke.data):W.texSubImage3D(Ft,Bt,Wt,Te,xe,kt,Lt,Yt,Ge,xn,Ke):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Bt,Wt,Te,kt,Lt,Ge,xn,Ke.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Bt,Wt,Te,Ke.width,Ke.height,Ge,Ke.data):W.texSubImage2D(W.TEXTURE_2D,Bt,Wt,Te,kt,Lt,Ge,xn,Ke);E.pixelStorei(W.UNPACK_ROW_LENGTH,ln),E.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ue),E.pixelStorei(W.UNPACK_SKIP_PIXELS,Vn),E.pixelStorei(W.UNPACK_SKIP_ROWS,ii),E.pixelStorei(W.UNPACK_SKIP_IMAGES,Wi),Bt===0&&G.generateMipmaps&&W.generateMipmap(Ft),E.unbindTexture()},this.initRenderTarget=function(A){ot.get(A).__webglFramebuffer===void 0&&pt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pt.setTextureCube(A,0):A.isData3DTexture?pt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pt.setTexture2DArray(A,0):pt.setTexture2D(A,0),E.unbindTexture()},this.resetState=function(){q=0,Q=0,ft=null,E.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return la}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),i.unpackColorSpace=Le._getUnpackColorSpace()}}const RC=-9.8,Px=.55;class CC{constructor(t,i,s,l,u,h,d){se(this,"nx");se(this,"ny");se(this,"count");se(this,"pos");se(this,"prev");se(this,"inv");se(this,"ca");se(this,"cb");se(this,"rest");se(this,"stiff");se(this,"nC",0);se(this,"pins",[]);se(this,"grabbed",-1);se(this,"grab",new Float32Array(3));se(this,"ax",0);se(this,"ay",0);se(this,"az",0);this.w=t,this.h=i,this.phys=u,this.nx=s,this.ny=l;const p=s+1,m=l+1;this.count=p*m,this.pos=new Float32Array(this.count*3),this.prev=new Float32Array(this.count*3),this.inv=new Float32Array(this.count).fill(1),[this.ax,this.ay,this.az]=d;for(let w=0;w<m;w++)for(let M=0;M<p;M++){const S=w*p+M,D=M/s,B=w/l,C=(D-.5)*t,U=-B*i;this.pos[S*3]=this.prev[S*3]=this.ax+C,this.pos[S*3+1]=this.prev[S*3+1]=this.ay+U,this.pos[S*3+2]=this.prev[S*3+2]=this.az+(Math.random()-.5)*.002,h(D,B)&&(this.pins.push({i:S,x:C,y:U}),this.inv[S]=0)}const _=p*m*4;this.ca=new Uint16Array(_),this.cb=new Uint16Array(_),this.rest=new Float32Array(_),this.stiff=new Float32Array(_);const g=t/s,v=i/l,y=(w,M,S,D)=>{this.ca[this.nC]=w,this.cb[this.nC]=M,this.rest[this.nC]=S,this.stiff[this.nC]=D,this.nC++},T=.04+u.bend*.9;for(let w=0;w<m;w++)for(let M=0;M<p;M++){const S=w*p+M;M+1<p&&y(S,S+1,g,u.stretch),w+1<m&&y(S,S+p,v,u.stretch),M+2<p&&y(S,S+2,g*2,T),w+2<m&&y(S,S+p*2,v*2,T)}}shift(t,i){for(let s=0;s<this.count;s++)this.pos[s*3]+=t,this.pos[s*3+1]+=i,this.prev[s*3]+=t,this.prev[s*3+1]+=i}nearest(t,i,s){let l=-1,u=1/0;for(let h=0;h<this.count;h++){const d=this.pos[h*3]-t,p=this.pos[h*3+1]-i,m=this.pos[h*3+2]-s,_=d*d+p*p+m*m;_<u&&(u=_,l=h)}return l}step(t,i,s){const{pos:l,prev:u,inv:h,phys:d}=this,p=1-d.damping,m=t*t,_=d.wind;for(let v=0;v<this.count;v++){if(h[v]===0||v===this.grabbed)continue;const y=v*3,T=l[y],w=l[y+1],M=l[y+2];let S=i.breeze*.35*Math.sin(i.t*.6+w*1.4),D=0,B=-i.breeze*(.55+.45*Math.sin(i.t*.9+T*.8+w*1.7));if(i.pointer){const O=T-i.px,b=w-i.py,N=Math.sqrt(O*O+b*b);if(N<Px){const P=(1-N/Px)**2,F=Math.min(14,Math.hypot(i.pvx,i.pvy));S+=i.pvx*P*3.2,D+=i.pvy*P*1.6,B-=F*P*3.4}}if(i.gustStr>0){const O=Math.exp(-((T-i.gustX)**2)/.6)*i.gustStr;B-=O*1.1,S+=O*.7}const C=T+(T-u[y])*p+S*_*m,U=w+(w-u[y+1])*p+(RC+D*_)*m,L=M+(M-u[y+2])*p+B*_*m;u[y]=T,u[y+1]=w,u[y+2]=M,l[y]=C,l[y+1]=U,l[y+2]=L}const g=this.grabbed;for(let v=0;v<d.iterations;v++){for(let y=0;y<this.nC;y++){const T=this.ca[y],w=this.cb[y],M=T===g?0:h[T],S=w===g?0:h[w],D=M+S;if(D===0)continue;const B=T*3,C=w*3,U=l[C]-l[B],L=l[C+1]-l[B+1],O=l[C+2]-l[B+2],b=Math.sqrt(U*U+L*L+O*O)||1e-6,N=(b-this.rest[y])/(b*D)*this.stiff[y];l[B]+=U*N*M,l[B+1]+=L*N*M,l[B+2]+=O*N*M,l[C]-=U*N*S,l[C+1]-=L*N*S,l[C+2]-=O*N*S}this.applyPins()}for(let v=0;v<this.count;v++)l[v*3+2]<s&&(l[v*3+2]=s)}applyPins(){const{pos:t}=this;for(const i of this.pins)t[i.i*3]=this.ax+i.x,t[i.i*3+1]=this.ay+i.y,t[i.i*3+2]=this.az;if(this.grabbed>=0){const i=this.grabbed*3;t[i]=this.grab[0],t[i+1]=this.grab[1],t[i+2]=this.grab[2]}}}const wC={src:"garments/wrap.webp",aspect:.5625,top:[1,1,.4409,.4037,.3695,.3333,.2962,.2581,.219,.1779,.1359,.0948,.0626,.0489,.043,.0401,.0381,.0342,.0303,.0264,.0235,.0196,.0166,.0127,.0147,.0176,.0196,.0215,.0225,.0225,.0235,.0235,.0235,.0235,.0225,.0225,.0215,.0196,.0186,.0156,.0127,.0156,.0196,.0225,.0264,.0303,.0342,.0371,.0401,.043,.0489,.0655,.0948,.129,.1652,.1994,.2346,.2688,.3021,.3372,.3705,.4057,.4457,1,1],from:.2452,to:.7409,color:"#bb432d"},NC={src:"garments/shirt.webp",aspect:.8867,top:[1,1,.8074,.7107,.6344,.5591,.4897,.4272,.3617,.2952,.2385,.1887,.1564,.1398,.1271,.1183,.1114,.1046,.0968,.089,.0821,.0753,.0684,.0557,.0401,.0264,.0156,.0156,.0166,.0186,.0186,.0196,.0196,.0196,.0186,.0186,.0166,.0156,.0176,.0323,.0459,.0626,.0694,.0762,.0841,.0909,.0978,.1046,.1124,.1202,.129,.1417,.1584,.1896,.2366,.2923,.3558,.4184,.4809,.5513,.6217,.696,.784,.9286,1],from:.2381,to:.763,color:"#abc0e1"},DC={src:"garments/coat.webp",aspect:.6445,top:[1,1,.564,.5269,.4888,.4487,.4037,.3617,.3187,.2717,.2326,.1945,.1584,.13,.1095,.0968,.0899,.085,.0802,.0743,.0694,.0635,.0508,.044,.0362,.0274,.0166,.0127,.0127,.0137,.0137,.0137,.0137,.0137,.0137,.0127,.0117,.0137,.0235,.0323,.0401,.0479,.0557,.0674,.0723,.0772,.0831,.088,.0938,.1036,.1212,.1447,.174,.2082,.2434,.2805,.3245,.3656,.4066,.4506,.4888,.5259,.5621,1,1],from:.261,to:.7314,color:"#b88258"},UC={src:"garments/sweater.webp",aspect:.7336,top:[1,1,.5456,.3688,.2481,.1844,.1394,.1186,.1032,.0933,.0867,.0812,.0768,.0724,.0692,.0648,.0604,.0571,.0516,.0472,.0384,.034,.0274,.0176,.0187,.0198,.022,.0231,.0241,.0252,.0252,.0263,.0263,.0252,.0252,.0252,.0241,.0231,.022,.0198,.0187,.0176,.0285,.0351,.0395,.0483,.0527,.0571,.0615,.0659,.0703,.0735,.0779,.0823,.0867,.0933,.1032,.1186,.1383,.1833,.2437,.348,.5192,1,1],from:.1572,to:.8428,color:"#7b7f68"},LC={src:"garments/blouse.webp",aspect:.7634,top:[1,1,.9132,.7428,.5874,.4437,.3205,.2144,.1468,.1072,.0847,.0707,.0632,.0579,.0536,.0493,.0439,.0397,.0354,.0311,.0268,.0182,.0214,.0279,.0332,.0375,.0407,.0439,.0461,.0472,.0482,.0493,.0493,.0493,.0482,.0472,.0461,.0429,.0407,.0375,.0343,.0289,.0225,.0182,.0257,.0311,.0354,.0397,.0439,.0482,.0536,.0579,.0632,.0697,.0836,.1061,.1447,.2101,.3173,.4405,.5831,.7353,.91,1,1],from:.2008,to:.7992,color:"#c3878f"},OC={src:"garments/skirt.webp",aspect:.4385,top:[1,1,1,.8876,.828,.7625,.6891,.5992,.2366,.1496,.1085,.0762,.0479,.0196,.0147,.0147,.0147,.0137,.0137,.0137,.0137,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0147,.0137,.0137,.0137,.0137,.0137,.0137,.0147,.0147,.0176,.0459,.0743,.1056,.1457,.2239,.5953,.6813,.7576,.8201,.8837,.9316,1,1],from:.2522,to:.7478,color:"#26283f"},PC={wrap:wC,shirt:NC,coat:DC,sweater:UC,blouse:LC,skirt:OC},IC=PC,zC={coat:{h:1.85,hanger:"shoulder",sleeves:!0},dress:{h:1.7,hanger:"shoulder",sleeves:!0},shirt:{h:1.25,hanger:"shoulder",sleeves:!0},blouse:{h:1.15,hanger:"shoulder",sleeves:!0},sweater:{h:1.08,hanger:"shoulder",sleeves:!0},skirt:{h:1.2,hanger:"clip",sleeves:!1}};function Ks(o,t){const i=o.top.length-1,s=Math.min(i,Math.max(0,t*i)),l=Math.min(i-1,Math.floor(s)),u=s-l;return o.top[l]*(1-u)+o.top[l+1]*u}function BC(o,t){const s=(h,d)=>Math.min(.6,Math.max(0,(Ks(o,h)-Ks(o,h-d*.08))/.08)),l=s(o.from,-1),u=s(o.to,1);return h=>{let d;if(h>=o.from&&h<=o.to)d=Ks(o,h);else{const p=h<o.from?o.from:o.to,m=t.sleeves?h<o.from?l:u:0;d=Ks(o,p)+Math.abs(h-p)*m}return Math.min(d,Ks(o,h))}}const FC=20,HC=28,Ix=1.55,Ru=.3,ra=.16,zx=-.55,RS="#a8844f";function GC(o,t){const i=o.fabric,s=new Ee(o.color).lerp(new Ee("#ffffff"),.45),l=new vb({map:t,alphaTest:.5,side:Bi,roughness:.9,sheen:.35,sheenColor:s,sheenRoughness:.6});switch(i.weave){case"crepe":Object.assign(l,{roughness:.5,sheen:.7,sheenRoughness:.35,anisotropy:.4});break;case"satin":Object.assign(l,{roughness:.3,sheen:.5,sheenRoughness:.3,anisotropy:.75});break;case"plain":Object.assign(l,{roughness:.92,sheen:.2});break;case"doubleface":Object.assign(l,{roughness:1,sheen:.6,sheenRoughness:.9});break;case"knit":Object.assign(l,{roughness:.95,sheen:.45,sheenRoughness:.8});break;case"organza":Object.assign(l,{roughness:.42,sheen:.6,sheenRoughness:.3,transparent:!0,depthWrite:!1,alphaTest:.03});break}return l.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
	diffuseColor.rgb *= gl_FrontFacing ? 1.0 : 0.76;`)},l}function VC(o){const t=o.nx+1,i=o.ny+1,s=new mi;s.setAttribute("position",new Vi(o.pos,3).setUsage(s1));const l=new Float32Array(t*i*2);for(let h=0;h<i;h++)for(let d=0;d<t;d++){const p=h*t+d;l[p*2]=d/o.nx,l[p*2+1]=1-h/o.ny}s.setAttribute("uv",new Vi(l,2));const u=[];for(let h=0;h<o.ny;h++)for(let d=0;d<o.nx;d++){const p=h*t+d;u.push(p,p+t,p+1,p+1,p+t,p+t+1)}return s.setIndex(u),s.computeVertexNormals(),s}function XC(o,t,i,s){const l=new xl,u=new zu({color:RS,metalness:.9,roughness:.35}),h=new Gn(new cm(.045,.008,8,24,Math.PI*1.3),u);h.rotation.z=-Math.PI*.15,l.add(h);const d=new Gn(new Hu(.008,.008,ra-.04,8),u);d.position.y=-.12/2-.04,l.add(d);const p=(o.to-o.from)/2*i;let m;if(t.hanger==="clip"){m=[new Z(-p-.02,-ra,0),new Z(p+.02,-ra,0)];for(const g of[-1,1]){const v=new Gn(new po(.05,.07,.03),u);v.position.set(g*(p-.03),-ra-.02,.01),l.add(v)}}else{const g=v=>-ra+s-Ks(o,v)*(i/o.aspect)-.035;m=[new Z(-p+.02,g(o.from),0),new Z(0,-ra+.005,0),new Z(p-.02,g(o.to),0)]}const _=new Gn(new um(new dS(m,!1,"catmullrom",.1),24,.012,8),u);return l.add(_),l.traverse(g=>g.castShadow=!0),l}class kC{constructor(t,i){se(this,"renderer");se(this,"scene",new H1);se(this,"camera",new Ci(26,1,.1,100));se(this,"items",[]);se(this,"loader",new Mb);se(this,"rails",[]);se(this,"key");se(this,"wall");se(this,"raf",0);se(this,"running",!0);se(this,"visible",!0);se(this,"t",0);se(this,"last",performance.now());se(this,"acc",0);se(this,"env",{t:0,breeze:.35,px:0,py:0,pvx:0,pvy:0,pointer:!1,gustX:0,gustStr:0});se(this,"gust",{active:!1,x:0,to:0});se(this,"ray",new Cb);se(this,"ndc",new ee);se(this,"plane",new La(new Z(0,0,1),0));se(this,"lastPointer",null);se(this,"drag",null);se(this,"hoverId",null);se(this,"ro");se(this,"io");se(this,"width",1);se(this,"height",1);se(this,"canvas");se(this,"opts");se(this,"onMove",t=>{var l,u;const i=this.toWorld(t),s=performance.now();if(i){if(this.lastPointer){const h=Math.max(.008,(s-this.lastPointer.t)/1e3),d=.35;this.env.pvx=this.env.pvx*(1-d)+(i.x-this.lastPointer.x)/h*d,this.env.pvy=this.env.pvy*(1-d)+(i.y-this.lastPointer.y)/h*d}this.lastPointer={x:i.x,y:i.y,t:s},this.env.px=i.x,this.env.py=i.y,this.env.pointer=!0}if(this.drag){const h=this.drag.item.cloth,d=this.toWorld(t,h.grab[2]);d&&(h.grab[0]=d.x,h.grab[1]=d.y),Math.hypot(t.clientX-this.drag.startX,t.clientY-this.drag.startY)>6&&(this.drag.moved=!0);return}if(t.pointerType==="mouse"){const h=this.pick(t),d=h?h.item.g.id:null;d!==this.hoverId&&(this.hoverId=d,this.canvas.style.cursor=d?"grab":"default",(u=(l=this.opts).onHover)==null||u.call(l,d))}});se(this,"onDown",t=>{const i=this.pick(t);if(!i)return;const s=i.item.cloth,l=s.nearest(i.point.x,i.point.y,i.point.z);t.pointerType!=="touch"&&(s.grabbed=l,s.grab.set([s.pos[l*3],s.pos[l*3+1],s.pos[l*3+2]]),this.canvas.setPointerCapture(t.pointerId),this.canvas.style.cursor="grabbing"),this.drag={item:i.item,startX:t.clientX,startY:t.clientY,t:performance.now(),moved:!1}});se(this,"onUp",t=>{var s,l;if(!this.drag)return;const i=this.drag;i.item.cloth.grabbed=-1,this.drag=null,this.canvas.style.cursor=this.hoverId?"grab":"default",!i.moved&&performance.now()-i.t<400&&((l=(s=this.opts).onSelect)==null||l.call(s,i.item.g.id)),this.canvas.hasPointerCapture(t.pointerId)&&this.canvas.releasePointerCapture(t.pointerId)});se(this,"onLeave",()=>{var t,i;this.env.pointer=!1,this.lastPointer=null,this.hoverId&&(this.hoverId=null,(i=(t=this.opts).onHover)==null||i.call(t,null))});se(this,"frame",t=>{var u,h;this.raf=requestAnimationFrame(this.frame);const i=Math.min(.05,(t-this.last)/1e3);if(this.last=t,!this.running||!this.visible)return;this.t+=i,this.env.t=this.t,this.env.pvx*=.88,this.env.pvy*=.88,this.gust.active&&(this.gust.x+=i*4.2,this.env.gustX=this.gust.x,this.env.gustStr=this.opts.reduced?1.2:2.6,this.gust.x>this.gust.to&&(this.gust.active=!1,this.env.gustStr=0));for(const d of this.items){const p=(d.tx-d.x)*40-d.vx*11;if(d.vx+=p*i,d.x+=d.vx*i,d.y+=(d.ty-d.y)*Math.min(1,i*8),this.moveCloth(d),d.hanger.position.set(d.x,d.y,d.z+d.hangerZ),!d.mask)continue;const m=d.dim?.2:1;d.fade+=(m-d.fade)*Math.min(1,i*(d.fade<.5&&!d.dim?3:6));const _=d.g.fabric.sheer,g=d.fade;d.mat.alphaTest=(_?.03:.5)*Math.min(1,g),d.mesh.castShadow=d.fade>.6;const v=_||g<.999;d.mat.transparent!==v&&(d.mat.transparent=v,d.mat.needsUpdate=!0),d.mat.opacity=g,d.mat.depthWrite=!_&&g>.95}const s=1/60;for(this.acc=Math.min(this.acc+i,s*3);this.acc>=s;){for(const d of this.items)d.cloth.step(s,this.env,zx+.05);this.acc-=s}const l=new Z;for(const d of this.items){const p=d.mesh.geometry;p.attributes.position.needsUpdate=!0,p.computeVertexNormals();const m=(h=(u=this.opts).label)==null?void 0:h.call(u,d.g.id);if(m){l.set(d.x,d.labelY,0).project(this.camera);const _=(l.x*.5+.5)*this.width,g=(-l.y*.5+.5)*this.height;m.style.transform=`translate(${_.toFixed(1)}px, ${g.toFixed(1)}px) translate(-50%, 0)`}}this.renderer.render(this.scene,this.camera)});this.canvas=t,this.opts=i,this.renderer=new AC({canvas:t,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=ti,this.renderer.toneMapping=Zp,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=yl,this.env.breeze=i.reduced?0:.35,this.scene.add(new Eb("#fff6ea","#b4a691",1.1)),this.key=new lx("#fff1dc",2.4),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.radius=6,this.key.shadow.bias=-4e-4,this.key.shadow.intensity=.6,this.scene.add(this.key,this.key.target);const s=new lx("#e6edf5",.55);s.position.set(6,1,4),this.scene.add(s),this.wall=new Gn(new Il(60,30),new zu({color:"#ddd5c9",roughness:1})),this.wall.position.z=zx-.05,this.wall.receiveShadow=!0,this.scene.add(this.wall),i.garments.forEach((l,u)=>this.addItem(l,u)),this.layout(i.order??i.garments.map(l=>l.id),new Set,!0),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(t),this.io=new IntersectionObserver(([l])=>this.visible=l.isIntersecting),this.io.observe(t),this.resize(),this.bind(),this.raf=requestAnimationFrame(this.frame)}addItem(t,i){const s=IC[t.id],l=zC[t.silhouette],u=l.h,h=u*s.aspect,d=Ks(s,.5)*u,p=l.hanger==="clip"?d-.015:d+.05,m=(i%2?1:-1)*.03,_=BC(s,l),g=new CC(h,u,FC,HC,yE(t.fabric),(D,B)=>B<=_(D)+.002,[0,-ra+p,m]),v=this.loader.load("/mdb-muse/"+s.src,D=>{const B=D.image,C=160,U=Math.round(C/s.aspect),L=document.createElement("canvas");L.width=C,L.height=U;const O=L.getContext("2d",{willReadFrequently:!0});O.drawImage(B,0,0,C,U),S.mask={data:O.getImageData(0,0,C,U).data,w:C,h:U},S.fade=0,T.visible=!0});v.colorSpace=ti,v.anisotropy=8;const y=GC(t,v),T=new Gn(VC(g),y);T.visible=!1,T.castShadow=!0,T.receiveShadow=!0,T.frustumCulled=!1,T.customDepthMaterial=new gS({depthPacking:KE,map:v,alphaTest:t.fabric.sheer?.6:.5,side:Bi}),T.userData.id=t.id;const w=XC(s,l,h,p),M=l.hanger==="clip"?.025:-.035;this.scene.add(T,w);const S={g:t,photo:s,hang:l,lift:p,below:u-p,cloth:g,mesh:T,mat:y,hanger:w,hangerZ:M,mask:null,x:0,y:0,vx:0,tx:0,ty:0,dim:!1,fade:0,z:m,labelY:0};this.items.push(S)}layout(t,i,s=!1){const l=this.width/this.height||2,u=t.length,h=this.opts.large||u<=3||l>=1.3?u:l>=.8?3:2,d=Math.ceil(u/h),p=N=>this.items.find(P=>P.g.id===N),m=Array.from({length:d},(N,P)=>Math.max(...t.slice(P*h,P*h+h).map(F=>p(F).below))+ra),_=h*Ix,g=this.opts.label?Math.max(0,...t.map(N=>{var P;return((P=this.opts.label(N))==null?void 0:P.offsetHeight)??0}))+30:0,v=m.reduce((N,P)=>N+P,0),y=Math.max(1,Math.min((this.height-d*g)/(v+Ru),this.width/(_+Ru))),T=Math.max(.25,g/y);let w=0;const M=[],S=[];for(let N=0;N<d;N++)M.push(w),S.push(w-m[N]-.06),w-=m[N]+T;const D=-w;t.forEach((N,P)=>{const F=this.items.find(tt=>tt.g.id===N),X=Math.floor(P/h),nt=P%h,Y=Math.min(h,u-X*h);F.tx=(nt-(Y-1)/2)*Ix,F.ty=M[X],F.labelY=S[X],F.dim=i.has(N),s&&(F.x=F.tx,F.y=F.ty,this.moveCloth(F,!0))}),this.rails.forEach(N=>this.scene.remove(N)),this.rails=M.map(N=>{const P=new Gn(new Hu(.018,.018,_+.4,16),new zu({color:RS,metalness:.9,roughness:.3}));return P.rotation.z=Math.PI/2,P.position.set(0,N+.02,0),P.castShadow=!0,this.scene.add(P),P});const B=-D/2+.12,C=A1.degToRad(this.camera.fov),U=(D+Ru)/(2*Math.tan(C/2)),L=(_+Ru)/(2*Math.tan(C/2)*l),O=Math.max(U,L);this.camera.position.set(0,B,O),this.camera.lookAt(0,B,0),this.camera.updateProjectionMatrix(),this.key.position.set(-2.5,B+4,5),this.key.target.position.set(0,B,0);const b=this.key.shadow.camera;b.left=-_/2-1,b.right=_/2+1,b.top=D/2+2,b.bottom=-D/2-2,b.near=.5,b.far=20,b.updateProjectionMatrix(),this.wall.position.y=B}gustNow(){const t=this.items.map(i=>i.x);this.gust={active:!0,x:Math.min(...t)-2,to:Math.max(...t)+2}}setPaused(t){this.running=!t}moveCloth(t,i=!1){const s=t.x-t.cloth.ax,l=t.y-ra+t.lift-t.cloth.ay;t.cloth.ax=t.x,t.cloth.ay=t.y-ra+t.lift,t.cloth.az=t.z,i&&t.cloth.shift(s,l)}resize(){const t=this.canvas.getBoundingClientRect();if(!t.width||!t.height)return;this.width=t.width,this.height=t.height,this.renderer.setSize(t.width,t.height,!1),this.camera.aspect=t.width/t.height;const i=[...this.items].sort((s,l)=>l.ty-s.ty||s.tx-l.tx).map(s=>s.g.id);this.layout(i,new Set(this.items.filter(s=>s.dim).map(s=>s.g.id)),!0)}toWorld(t,i=0){const s=this.canvas.getBoundingClientRect();this.ndc.set((t.clientX-s.left)/s.width*2-1,-((t.clientY-s.top)/s.height)*2+1),this.ray.setFromCamera(this.ndc,this.camera),this.plane.constant=-i;const l=new Z;return this.ray.ray.intersectPlane(this.plane,l)?l:null}pick(t){this.toWorld(t);const i=this.items.filter(l=>!l.dim).map(l=>l.mesh);i.forEach(l=>l.geometry.computeBoundingSphere());const s=this.ray.intersectObjects(i,!1);for(const l of s){if(!l.uv)continue;const u=this.items.find(m=>m.mesh===l.object),h=u.mask;if(!h)continue;const d=Math.floor(l.uv.x*(h.w-1)),p=Math.floor((1-l.uv.y)*(h.h-1));if(h.data[(p*h.w+d)*4+3]>40)return{item:u,point:l.point}}return null}bind(){this.canvas.addEventListener("pointermove",this.onMove),this.canvas.addEventListener("pointerdown",this.onDown),this.canvas.addEventListener("pointerup",this.onUp),this.canvas.addEventListener("pointercancel",this.onUp),this.canvas.addEventListener("pointerleave",this.onLeave)}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),this.io.disconnect(),this.canvas.removeEventListener("pointermove",this.onMove),this.canvas.removeEventListener("pointerdown",this.onDown),this.canvas.removeEventListener("pointerup",this.onUp),this.canvas.removeEventListener("pointercancel",this.onUp),this.canvas.removeEventListener("pointerleave",this.onLeave),this.scene.traverse(t=>{var l;const i=t;i.geometry&&i.geometry.dispose(),(l=i.customDepthMaterial)==null||l.dispose();const s=i.material;s&&(Object.values(s).forEach(u=>u instanceof Pn&&u.dispose()),s.dispose())}),this.renderer.dispose()}}const CS=Pe.forwardRef(function({garments:t,order:i,dimmed:s,reduced:l,large:u,paused:h,className:d,labels:p,onSelect:m,onHover:_,onFail:g,autoGust:v},y){const T=Pe.useRef(null),w=Pe.useRef(null),M=Pe.useRef({onSelect:m,onHover:_});return M.current={onSelect:m,onHover:_},Pe.useEffect(()=>{let S;try{S=new kC(T.current,{garments:t,order:i,reduced:l,large:u,onSelect:B=>{var C,U;return(U=(C=M.current).onSelect)==null?void 0:U.call(C,B)},onHover:B=>{var C,U;return(U=(C=M.current).onHover)==null?void 0:U.call(C,B)},label:B=>p==null?void 0:p.current.get(B)})}catch{g==null||g();return}w.current=S;const D=v&&!l?window.setTimeout(()=>S.gustNow(),900):0;return()=>{window.clearTimeout(D),S.dispose(),w.current=null}},[t.map(S=>S.id).join(","),l,u]),Pe.useEffect(()=>{var S;(S=w.current)==null||S.layout(i,s)},[i.join(","),[...s].join(",")]),Pe.useEffect(()=>{var S;(S=w.current)==null||S.setPaused(!!h)},[h]),Pe.useImperativeHandle(y,()=>({gust:()=>{var S;return(S=w.current)==null?void 0:S.gustNow()}}),[]),_t.jsx("canvas",{ref:T,className:d,"aria-hidden":"true"})}),WC=["XS","S","M","L","XL"];function Bx(o){const[t,i]=Pe.useState(()=>window.matchMedia(o).matches);return Pe.useEffect(()=>{const s=window.matchMedia(o),l=()=>i(s.matches);return s.addEventListener("change",l),()=>s.removeEventListener("change",l)},[o]),t}const Fx=(o,t)=>t==="all"?!0:t==="sheer"?o.fabric.sheer:EE(o.fabric.gsm)===t,qC={drape:(o,t)=>t.fabric.drape-o.fabric.drape,weight:(o,t)=>o.fabric.gsm-t.fabric.gsm,price:(o,t)=>o.price-t.price};function np({label:o,value:t,ends:i}){return _t.jsxs("div",{className:"meter",children:[_t.jsx("div",{className:"meter-head",children:_t.jsx("span",{children:o})}),_t.jsx("div",{className:"meter-track",role:"img","aria-label":`${o}: ${Math.round(t*100)} / 100`,children:_t.jsx("i",{style:{left:`${t*100}%`}})}),_t.jsxs("div",{className:"meter-ends",children:[_t.jsx("span",{children:i[0]}),_t.jsx("span",{children:i[1]})]})]})}function YC({g:o,c:t,lang:i,reduced:s,eur:l,onClose:u,onAdd:h}){const[d,p]=Pe.useState("M"),[m,_]=Pe.useState(null),[g,v]=Pe.useState(!1),y=Pe.useRef(null),T=Pe.useRef(new Map),w=Pe.useRef(null),M=Pe.useMemo(()=>[o,...xs.filter(D=>D.id===m)],[o,m]),S=ME(o.fabric);return Pe.useEffect(()=>{var D;return(D=w.current)==null?void 0:D.focus()},[]),_t.jsxs("div",{className:"drawer-wrap",role:"dialog","aria-modal":"true","aria-labelledby":"detail-title",children:[_t.jsx("div",{className:"scrim",onClick:u}),_t.jsxs("section",{className:"detail",children:[_t.jsxs("div",{className:"detail-stage",children:[_t.jsx(CS,{ref:y,garments:M,order:M.map(D=>D.id),dimmed:new Set,reduced:s,large:!0,autoGust:!0,labels:T,className:"stage-canvas"},M.map(D=>D.id).join("+")),M.length>1&&_t.jsx("div",{className:"labels",children:M.map(D=>_t.jsx("span",{className:"mini-label",ref:B=>{B?T.current.set(D.id,B):T.current.delete(D.id)},children:D.fabric.name[i]},D.id))}),_t.jsxs("button",{className:"gust-btn",onClick:()=>{var D;return(D=y.current)==null?void 0:D.gust()},children:[_t.jsx("span",{"aria-hidden":"true",children:"≋"})," ",t.gust]})]}),_t.jsxs("div",{className:"detail-info",children:[_t.jsx("button",{ref:w,className:"close",onClick:u,"aria-label":t.close,children:"×"}),_t.jsx("p",{className:"eyebrow",children:o.fabric.name[i]}),_t.jsx("h2",{id:"detail-title",children:o.name[i]}),_t.jsx("p",{className:"price",children:l(o.price)}),_t.jsx("p",{className:"note",children:o.note[i]}),_t.jsxs("div",{className:"meters",children:[_t.jsx(np,{label:t.meters.weight,value:S.weight,ends:t.meterEnds.weight}),_t.jsx(np,{label:t.meters.drape,value:S.drape,ends:t.meterEnds.drape}),_t.jsx(np,{label:t.meters.air,value:S.air,ends:t.meterEnds.air})]}),_t.jsxs("dl",{className:"spec",children:[_t.jsxs("div",{children:[_t.jsx("dt",{children:t.gsm}),_t.jsxs("dd",{children:[o.fabric.gsm," g/m²"]})]}),_t.jsxs("div",{children:[_t.jsx("dt",{children:t.composition}),_t.jsx("dd",{children:o.fabric.composition[i]})]}),_t.jsxs("div",{children:[_t.jsx("dt",{children:t.origin}),_t.jsx("dd",{children:o.fabric.origin[i]})]}),_t.jsxs("div",{children:[_t.jsx("dt",{children:t.care}),_t.jsx("dd",{children:o.fabric.care[i]})]})]}),_t.jsxs("fieldset",{className:"compare",children:[_t.jsx("legend",{children:t.compare}),_t.jsxs("div",{className:"chips",children:[_t.jsx("button",{"aria-pressed":m===null,onClick:()=>_(null),children:t.compareNone}),xs.filter(D=>D.id!==o.id).map(D=>_t.jsx("button",{"aria-pressed":m===D.id,onClick:()=>_(D.id),children:D.fabric.name[i]},D.id))]})]}),_t.jsxs("fieldset",{className:"sizes",children:[_t.jsx("legend",{children:t.size}),_t.jsx("div",{className:"size-row",children:WC.map(D=>_t.jsx("button",{"aria-pressed":d===D,onClick:()=>p(D),children:D},D))})]}),_t.jsx("button",{className:"primary",onClick:()=>{h(d),v(!0),window.setTimeout(()=>v(!1),1400)},children:g?`✓ ${t.added}`:`${t.add} · ${l(o.price)}`})]})]})]})}function ZC({lines:o,c:t,lang:i,eur:s,onClose:l,onRemove:u}){const h=Pe.useRef(null);Pe.useEffect(()=>{var p;return(p=h.current)==null?void 0:p.focus()},[]);const d=o.reduce((p,m)=>p+xs.find(_=>_.id===m.id).price,0);return _t.jsxs("div",{className:"drawer-wrap",role:"dialog","aria-modal":"true","aria-labelledby":"bag-title",children:[_t.jsx("div",{className:"scrim",onClick:l}),_t.jsxs("section",{className:"bag",children:[_t.jsxs("div",{className:"bag-head",children:[_t.jsx("h2",{id:"bag-title",children:t.bagTitle}),_t.jsx("button",{ref:h,className:"close",onClick:l,"aria-label":t.close,children:"×"})]}),o.length===0?_t.jsx("p",{className:"empty",children:t.bagEmpty}):_t.jsxs(_t.Fragment,{children:[_t.jsx("ul",{children:o.map((p,m)=>{const _=xs.find(g=>g.id===p.id);return _t.jsxs("li",{children:[_t.jsx("span",{className:"swatch",style:{background:_.color},"aria-hidden":"true"}),_t.jsxs("div",{children:[_t.jsx("strong",{children:_.name[i]}),_t.jsxs("span",{children:[_.fabric.name[i]," · ",p.size]})]}),_t.jsx("span",{className:"num",children:s(_.price)}),_t.jsx("button",{className:"link",onClick:()=>u(m),children:t.remove})]},m)})}),_t.jsxs("div",{className:"bag-total",children:[_t.jsx("span",{children:t.total}),_t.jsx("strong",{className:"num",children:s(d)})]}),_t.jsx("button",{className:"primary",disabled:!0,children:t.checkout}),_t.jsx("p",{className:"fine",children:t.checkoutNote})]})]})]})}function KC(){const[o,t]=Pe.useState(()=>{var P;return(P=navigator.language)!=null&&P.startsWith("es")?"es":"en"}),[i,s]=Pe.useState("drape"),[l,u]=Pe.useState("all"),[h,d]=Pe.useState(null),[p,m]=Pe.useState(!1),[_,g]=Pe.useState([]),[v,y]=Pe.useState(null),[T,w]=Pe.useState(!1),M=Bx("(prefers-reduced-motion: reduce)"),S=Bx("(pointer: coarse)"),D=Pe.useRef(null),B=Pe.useRef(new Map),C=SE[o],U=P=>new Intl.NumberFormat(C.locale,{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(P),{order:L,dimmed:O}=Pe.useMemo(()=>{const P=[...xs].sort(qC[i]),F=P.filter(nt=>Fx(nt,l)),X=P.filter(nt=>!Fx(nt,l));return{order:[...F,...X].map(nt=>nt.id),dimmed:new Set(X.map(nt=>nt.id))}},[i,l]),b=h!==null||p;Pe.useEffect(()=>{document.documentElement.lang=o},[o]),Pe.useEffect(()=>{document.body.style.overflow=b?"hidden":"";const P=F=>{F.key==="Escape"&&(d(null),m(!1))};return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)},[b]);const N=xs.find(P=>P.id===h);return _t.jsxs(_t.Fragment,{children:[_t.jsxs("header",{className:"top",inert:b,children:[_t.jsx("a",{className:"wordmark",href:"#top",children:"MUSE"}),_t.jsxs("nav",{"aria-label":"Main",children:[_t.jsx("a",{href:"#rail",children:C.nav.pieces}),_t.jsx("a",{href:"#fabrics",children:C.nav.fabrics})]}),_t.jsxs("div",{className:"top-right",children:[_t.jsx("div",{className:"lang",role:"group","aria-label":"Language",children:["es","en"].map(P=>_t.jsx("button",{"aria-pressed":o===P,onClick:()=>t(P),children:P.toUpperCase()},P))}),_t.jsxs("button",{className:"bag-btn",onClick:()=>m(!0),children:[C.bag," ",_t.jsxs("span",{className:"num",children:["(",_.length,")"]})]})]})]}),_t.jsxs("main",{id:"top",inert:b,children:[_t.jsxs("section",{className:"hero",children:[_t.jsx("p",{className:"eyebrow",children:C.kicker}),_t.jsx("h1",{children:C.title}),_t.jsx("p",{className:"lede",children:S?C.ledeTouch:C.lede})]}),_t.jsxs("section",{className:"controls","aria-label":`${C.sort} · ${C.filter}`,children:[_t.jsxs("div",{className:"control",children:[_t.jsx("span",{className:"control-label",children:C.sort}),_t.jsx("div",{className:"chips",children:Object.keys(C.sorts).map(P=>_t.jsx("button",{"aria-pressed":i===P,onClick:()=>s(P),children:C.sorts[P]},P))})]}),_t.jsxs("div",{className:"control",children:[_t.jsx("span",{className:"control-label",children:C.filter}),_t.jsx("div",{className:"chips",children:Object.keys(C.filters).map(P=>_t.jsx("button",{"aria-pressed":l===P,onClick:()=>u(P),children:C.filters[P]},P))})]}),!T&&_t.jsxs("button",{className:"gust-btn",onClick:()=>{var P;return(P=D.current)==null?void 0:P.gust()},children:[_t.jsx("span",{"aria-hidden":"true",children:"≋"})," ",C.gust]})]}),_t.jsxs("section",{id:"rail",className:`rail ${T?"no-gl":""}`,children:[T?_t.jsx("p",{className:"fine",children:C.noGL}):_t.jsx(CS,{ref:D,garments:xs,order:L,dimmed:O,reduced:M,paused:b,autoGust:!0,labels:B,onSelect:d,onHover:y,onFail:()=>w(!0),className:"stage-canvas"}),_t.jsx("ul",{className:"labels",children:L.map(P=>{const F=xs.find(X=>X.id===P);return _t.jsx("li",{ref:X=>{X?B.current.set(P,X):B.current.delete(P)},className:`label ${O.has(P)?"dim":""} ${v===P?"hover":""}`,children:_t.jsxs("button",{onClick:()=>d(P),tabIndex:O.has(P)?-1:0,children:[_t.jsx("strong",{children:F.name[o]}),_t.jsxs("span",{children:[F.fabric.name[o]," · ",_t.jsxs("span",{className:"num",children:[F.fabric.gsm," g/m²"]})]}),_t.jsx("span",{className:"num price-tag",children:U(F.price)})]})},P)})})]}),!T&&_t.jsx("p",{className:"rail-hint",children:C.hint}),_t.jsxs("section",{id:"fabrics",className:"legend",children:[_t.jsx("h2",{children:C.legendTitle}),_t.jsx("ol",{children:C.legend.map(([P,F],X)=>_t.jsxs("li",{children:[_t.jsxs("span",{className:"num idx",children:["0",X+1]}),_t.jsx("h3",{children:P}),_t.jsx("p",{children:F})]},P))})]})]}),_t.jsxs("footer",{className:"foot",inert:b,children:[_t.jsx("span",{className:"wordmark small",children:"MUSE"}),_t.jsx("p",{children:C.footer})]}),N&&_t.jsx(YC,{g:N,c:C,lang:o,reduced:M,eur:U,onClose:()=>d(null),onAdd:P=>g(F=>[...F,{id:N.id,size:P}])},N.id),p&&_t.jsx(ZC,{lines:_,c:C,lang:o,eur:U,onClose:()=>m(!1),onRemove:P=>g(F=>F.filter((X,nt)=>nt!==P))})]})}xE.createRoot(document.getElementById("root")).render(_t.jsx(Pe.StrictMode,{children:_t.jsx(KC,{})}));
