var o=Object.create,c=Object.defineProperty,h=Object.getOwnPropertyDescriptor,te=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of te(t))!a.call(e,i)&&i!==n&&(r=h(t,i),c(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e},t=(e,t,n)=>(n=e==null?{}:o(i(e)),s(t||!e||!e.__esModule||!a.call(e,`default`)?c(n,`default`,{value:e,enumerable:!0}):n,e));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var l=e(((e,t)=>{var n=Object.getOwnPropertySymbols,r=Object.prototype.hasOwnProperty,i=Object.prototype.propertyIsEnumerable;function a(e){if(e==null)throw TypeError(`Object.assign cannot be called with null or undefined`);return Object(e)}t.exports=function(){try{if(!Object.assign)return!1;var e=new String(`abc`);if(e[5]=`de`,Object.getOwnPropertyNames(e)[0]===`5`)return!1;for(var t={},n=0;n<10;n++)t[`_`+String.fromCharCode(n)]=n;if(Object.getOwnPropertyNames(t).map(function(e){return t[e]}).join(``)!==`0123456789`)return!1;var r={};return`abcdefghijklmnopqrst`.split(``).forEach(function(e){r[e]=e}),Object.keys(Object.assign({},r)).join(``)===`abcdefghijklmnopqrst`}catch{return!1}}()?Object.assign:function(e,t){for(var o,s=a(e),c,l=1;l<arguments.length;l++){for(var u in o=Object(arguments[l]))r.call(o,u)&&(s[u]=o[u]);if(n){c=n(o);for(var d=0;d<c.length;d++)i.call(o,c[d])&&(s[c[d]]=o[c[d]])}}return s}})),u=e((e=>{var t=l(),n=60103,r=60106;e.Fragment=60107,e.StrictMode=60108,e.Profiler=60114;var i=60109,a=60110,o=60112;e.Suspense=60113;var s=60115,c=60116;if(typeof Symbol==`function`&&Symbol.for){var u=Symbol.for;n=u(`react.element`),r=u(`react.portal`),e.Fragment=u(`react.fragment`),e.StrictMode=u(`react.strict_mode`),e.Profiler=u(`react.profiler`),i=u(`react.provider`),a=u(`react.context`),o=u(`react.forward_ref`),e.Suspense=u(`react.suspense`),s=u(`react.memo`),c=u(`react.lazy`)}var d=typeof Symbol==`function`&&Symbol.iterator;function f(e){for(var t=`https://reactjs.org/docs/error-decoder.html?invariant=`+e,n=1;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n]);return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}var p={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m={};function h(e,t,n){this.props=e,this.context=t,this.refs=m,this.updater=n||p}function g(){}h.prototype.isReactComponent={},h.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(f(85));this.updater.enqueueSetState(this,e,t,`setState`)},h.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)},g.prototype=h.prototype;function _(e,t,n){this.props=e,this.context=t,this.refs=m,this.updater=n||p}var v=_.prototype=new g;v.constructor=_,t(v,h.prototype),v.isPureReactComponent=!0;var y={current:null},b=Object.prototype.hasOwnProperty,x={key:!0,ref:!0,__self:!0,__source:!0};function S(e,t,r){var i,a={},o=null,s=null;if(t!=null)for(i in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(o=``+t.key),t)b.call(t,i)&&!x.hasOwnProperty(i)&&(a[i]=t[i]);var c=arguments.length-2;if(c===1)a.children=r;else if(1<c){for(var l=Array(c),u=0;u<c;u++)l[u]=arguments[u+2];a.children=l}if(e&&e.defaultProps)for(i in c=e.defaultProps)a[i]===void 0&&(a[i]=c[i]);return{$$typeof:n,type:e,key:o,ref:s,props:a,_owner:y.current}}function C(e){return typeof e==`object`&&!!e&&e.$$typeof===n}var w=/\/+/g;function T(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function E(e,t,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case n:case r:c=!0}}if(c)return c=e,o=o(c),e=a===``?`.`+T(c,0):a,Array.isArray(o)?(i=``,e!=null&&(i=e.replace(w,`$&/`)+`/`),E(o,t,i,``,function(e){return e})):o!=null&&(C(o)&&(o=function(e,t){return{$$typeof:n,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}(o,i+(!o.key||c&&c.key===o.key?``:(``+o.key).replace(w,`$&/`)+`/`)+e)),t.push(o)),1;if(c=0,a=a===``?`.`:a+`:`,Array.isArray(e))for(var l=0;l<e.length;l++){s=e[l];var u=a+T(s,l);c+=E(s,t,i,u,o)}else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=d&&e[d]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),l=0;!(s=e.next()).done;)s=s.value,u=a+T(s,l++),c+=E(s,t,i,u,o);else if(s===`object`)throw t=``+e,Error(f(31,t===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:t));return c}function D(e,t,n){if(e==null)return e;var r=[],i=0;return E(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function O(e){if(e._status===-1){var t=e._result;t=t(),e._status=0,e._result=t,t.then(function(t){e._status===0&&(t=t.default,e._status=1,e._result=t)},function(t){e._status===0&&(e._status=2,e._result=t)})}if(e._status===1)return e._result;throw e._result}var k={current:null};function A(){var e=k.current;if(e===null)throw Error(f(321));return e}var j={ReactCurrentDispatcher:k,ReactCurrentBatchConfig:{transition:0},ReactCurrentOwner:y,IsSomeRendererActing:{current:!1},assign:t};e.Children={map:D,forEach:function(e,t,n){D(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return D(e,function(){t++}),t},toArray:function(e){return D(e,function(e){return e})||[]},only:function(e){if(!C(e))throw Error(f(143));return e}},e.Component=h,e.PureComponent=_,e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=j,e.cloneElement=function(e,r,i){if(e==null)throw Error(f(267,e));var a=t({},e.props),o=e.key,s=e.ref,c=e._owner;if(r!=null){if(r.ref!==void 0&&(s=r.ref,c=y.current),r.key!==void 0&&(o=``+r.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(u in r)b.call(r,u)&&!x.hasOwnProperty(u)&&(a[u]=r[u]===void 0&&l!==void 0?l[u]:r[u])}var u=arguments.length-2;if(u===1)a.children=i;else if(1<u){l=Array(u);for(var d=0;d<u;d++)l[d]=arguments[d+2];a.children=l}return{$$typeof:n,type:e.type,key:o,ref:s,props:a,_owner:c}},e.createContext=function(e,t){return t===void 0&&(t=null),e={$$typeof:a,_calculateChangedBits:t,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider={$$typeof:i,_context:e},e.Consumer=e},e.createElement=S,e.createFactory=function(e){var t=S.bind(null,e);return t.type=e,t},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:o,render:e}},e.isValidElement=C,e.lazy=function(e){return{$$typeof:c,_payload:{_status:-1,_result:e},_init:O}},e.memo=function(e,t){return{$$typeof:s,type:e,compare:t===void 0?null:t}},e.useCallback=function(e,t){return A().useCallback(e,t)},e.useContext=function(e,t){return A().useContext(e,t)},e.useDebugValue=function(){},e.useEffect=function(e,t){return A().useEffect(e,t)},e.useImperativeHandle=function(e,t,n){return A().useImperativeHandle(e,t,n)},e.useLayoutEffect=function(e,t){return A().useLayoutEffect(e,t)},e.useMemo=function(e,t){return A().useMemo(e,t)},e.useReducer=function(e,t,n){return A().useReducer(e,t,n)},e.useRef=function(e){return A().useRef(e)},e.useState=function(e){return A().useState(e)},e.version=`17.0.2`})),d=e(((e,t)=>{t.exports=u()})),f=e((e=>{var t,n,r,i;if(typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}if(typeof window>`u`||typeof MessageChannel!=`function`){var c=null,l=null,u=function(){if(c!==null)try{var t=e.unstable_now();c(!0,t),c=null}catch(e){throw setTimeout(u,0),e}};t=function(e){c===null?(c=e,setTimeout(u,0)):setTimeout(t,0,e)},n=function(e,t){l=setTimeout(e,t)},r=function(){clearTimeout(l)},e.unstable_shouldYield=function(){return!1},i=e.unstable_forceFrameRate=function(){}}else{var d=window.setTimeout,f=window.clearTimeout;if(typeof console<`u`){var p=window.cancelAnimationFrame;typeof window.requestAnimationFrame!=`function`&&console.error(`This browser doesn't support requestAnimationFrame. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills`),typeof p!=`function`&&console.error(`This browser doesn't support cancelAnimationFrame. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills`)}var m=!1,h=null,g=-1,_=5,v=0;e.unstable_shouldYield=function(){return e.unstable_now()>=v},i=function(){},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):_=0<e?Math.floor(1e3/e):5};var y=new MessageChannel,b=y.port2;y.port1.onmessage=function(){if(h!==null){var t=e.unstable_now();v=t+_;try{h(!0,t)?b.postMessage(null):(m=!1,h=null)}catch(e){throw b.postMessage(null),e}}else m=!1},t=function(e){h=e,m||(m=!0,b.postMessage(null))},n=function(t,n){g=d(function(){t(e.unstable_now())},n)},r=function(){f(g),g=-1}}function x(e,t){var n=e.length;for(e.push(t);;){var r=n-1>>>1,i=e[r];if(i!==void 0&&0<w(i,t))e[r]=t,e[n]=i,n=r;else break}}function S(e){return(e=e[0])===void 0?null:e}function C(e){var t=e[0];if(t!==void 0){var n=e.pop();if(n!==t){e[0]=n;for(var r=0,i=e.length;r<i;){var a=2*(r+1)-1,o=e[a],s=a+1,c=e[s];if(o!==void 0&&0>w(o,n))c!==void 0&&0>w(c,o)?(e[r]=c,e[s]=n,r=s):(e[r]=o,e[a]=n,r=a);else if(c!==void 0&&0>w(c,n))e[r]=c,e[s]=n,r=s;else break}}return t}return null}function w(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}var T=[],E=[],D=1,O=null,k=3,A=!1,j=!1,M=!1;function N(e){for(var t=S(E);t!==null;){if(t.callback===null)C(E);else if(t.startTime<=e)C(E),t.sortIndex=t.expirationTime,x(T,t);else break;t=S(E)}}function P(e){if(M=!1,N(e),!j){if(S(T)!==null)j=!0,t(F);else{var r=S(E);r!==null&&n(P,r.startTime-e)}}}function F(t,i){j=!1,M&&(M=!1,r()),A=!0;var a=k;try{for(N(i),O=S(T);O!==null&&(!(O.expirationTime>i)||t&&!e.unstable_shouldYield());){var o=O.callback;if(typeof o==`function`){O.callback=null,k=O.priorityLevel;var s=o(O.expirationTime<=i);i=e.unstable_now(),typeof s==`function`?O.callback=s:O===S(T)&&C(T),N(i)}else C(T);O=S(T)}if(O!==null)var c=!0;else{var l=S(E);l!==null&&n(P,l.startTime-i),c=!1}return c}finally{O=null,k=a,A=!1}}var ee=i;e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_continueExecution=function(){j||A||(j=!0,t(F))},e.unstable_getCurrentPriorityLevel=function(){return k},e.unstable_getFirstCallbackNode=function(){return S(T)},e.unstable_next=function(e){switch(k){case 1:case 2:case 3:var t=3;break;default:t=k}var n=k;k=t;try{return e()}finally{k=n}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=ee,e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=k;k=e;try{return t()}finally{k=n}},e.unstable_scheduleCallback=function(i,a,o){var s=e.unstable_now();switch(typeof o==`object`&&o?(o=o.delay,o=typeof o==`number`&&0<o?s+o:s):o=s,i){case 1:var c=-1;break;case 2:c=250;break;case 5:c=0x3fffffff;break;case 4:c=1e4;break;default:c=5e3}return c=o+c,i={id:D++,callback:a,priorityLevel:i,startTime:o,expirationTime:c,sortIndex:-1},o>s?(i.sortIndex=o,x(E,i),S(T)===null&&i===S(E)&&(M?r():M=!0,n(P,o-s))):(i.sortIndex=c,x(T,i),j||A||(j=!0,t(F))),i},e.unstable_wrapCallback=function(e){var t=k;return function(){var n=k;k=t;try{return e.apply(this,arguments)}finally{k=n}}}})),p=e(((e,t)=>{t.exports=f()})),m=e((e=>{var t=d(),n=l(),r=p();function i(e){for(var t=`https://reactjs.org/docs/error-decoder.html?invariant=`+e,n=1;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n]);return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}if(!t)throw Error(i(227));var a=new Set,o={};function s(e,t){c(e,t),c(e+`Capture`,t)}function c(e,t){for(o[e]=t,e=0;e<t.length;e++)a.add(t[e])}var u=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m=Object.prototype.hasOwnProperty,h={},g={};function _(e,t,n,r,i,a,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=o}var v={};`children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style`.split(` `).forEach(function(e){v[e]=new _(e,0,!1,e,null,!1,!1)}),[[`acceptCharset`,`accept-charset`],[`className`,`class`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`]].forEach(function(e){var t=e[0];v[t]=new _(t,1,!1,e[1],null,!1,!1)}),[`contentEditable`,`draggable`,`spellCheck`,`value`].forEach(function(e){v[e]=new _(e,2,!1,e.toLowerCase(),null,!1,!1)}),[`autoReverse`,`externalResourcesRequired`,`focusable`,`preserveAlpha`].forEach(function(e){v[e]=new _(e,2,!1,e,null,!1,!1)}),`allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope`.split(` `).forEach(function(e){v[e]=new _(e,3,!1,e.toLowerCase(),null,!1,!1)}),[`checked`,`multiple`,`muted`,`selected`].forEach(function(e){v[e]=new _(e,3,!0,e,null,!1,!1)}),[`capture`,`download`].forEach(function(e){v[e]=new _(e,4,!1,e,null,!1,!1)}),[`cols`,`rows`,`size`,`span`].forEach(function(e){v[e]=new _(e,6,!1,e,null,!1,!1)}),[`rowSpan`,`start`].forEach(function(e){v[e]=new _(e,5,!1,e.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function b(e){return e[1].toUpperCase()}`accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height`.split(` `).forEach(function(e){var t=e.replace(y,b);v[t]=new _(t,1,!1,e,null,!1,!1)}),`xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type`.split(` `).forEach(function(e){var t=e.replace(y,b);v[t]=new _(t,1,!1,e,`http://www.w3.org/1999/xlink`,!1,!1)}),[`xml:base`,`xml:lang`,`xml:space`].forEach(function(e){var t=e.replace(y,b);v[t]=new _(t,1,!1,e,`http://www.w3.org/XML/1998/namespace`,!1,!1)}),[`tabIndex`,`crossOrigin`].forEach(function(e){v[e]=new _(e,1,!1,e.toLowerCase(),null,!1,!1)}),v.xlinkHref=new _(`xlinkHref`,1,!1,`xlink:href`,`http://www.w3.org/1999/xlink`,!0,!1),[`src`,`href`,`action`,`formAction`].forEach(function(e){v[e]=new _(e,1,!1,e.toLowerCase(),null,!0,!0)});function x(e,t,n,r){var i,a=v.hasOwnProperty(t)?v[t]:null;(a===null?!r&&!(!(2<t.length)||t[0]!==`o`&&t[0]!==`O`||t[1]!==`n`&&t[1]!==`N`):a.type===0)||(function(e,t,n,r){if(t==null||function(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case`function`:case`symbol`:return!0;case`boolean`:return r?!1:n===null?(e=e.toLowerCase().slice(0,5))!==`data-`&&e!==`aria-`:!n.acceptsBooleans;default:return!1}}(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return!1===t;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}(t,n,a,r)&&(n=null),r||a===null?(i=t,(m.call(g,i)||!m.call(h,i)&&(f.test(i)?g[i]=!0:(h[i]=!0,0)))&&(n===null?e.removeAttribute(t):e.setAttribute(t,``+n))):a.mustUseProperty?e[a.propertyName]=n===null?a.type!==3&&``:n:(t=a.attributeName,r=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&!0===n?``:``+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var S=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,C=60103,w=60106,T=60107,E=60108,D=60114,O=60109,k=60110,A=60112,j=60113,M=60120,N=60115,P=60116,F=60121,ee=60128,I=60129,te=60130,ne=60131;if(typeof Symbol==`function`&&Symbol.for){var L=Symbol.for;C=L(`react.element`),w=L(`react.portal`),T=L(`react.fragment`),E=L(`react.strict_mode`),D=L(`react.profiler`),O=L(`react.provider`),k=L(`react.context`),A=L(`react.forward_ref`),j=L(`react.suspense`),M=L(`react.suspense_list`),N=L(`react.memo`),P=L(`react.lazy`),F=L(`react.block`),L(`react.scope`),ee=L(`react.opaque.id`),I=L(`react.debug_trace_mode`),te=L(`react.offscreen`),ne=L(`react.legacy_hidden`)}var R=typeof Symbol==`function`&&Symbol.iterator;function z(e){return typeof e!=`object`||!e?null:typeof(e=R&&e[R]||e[`@@iterator`])==`function`?e:null}var re;function ie(e){if(re===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);re=t&&t[1]||``}return`
`+re+e}var ae=!1;function oe(e,t){if(!e||ae)return``;ae=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t){if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(t,[])}catch(e){var r=e}Reflect.construct(e,[],t)}else{try{t.call()}catch(e){r=e}e.call(t.prototype)}}else{try{throw Error()}catch(e){r=e}e()}}catch(e){if(e&&r&&typeof e.stack==`string`){for(var i=e.stack.split(`
`),a=r.stack.split(`
`),o=i.length-1,s=a.length-1;1<=o&&0<=s&&i[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==a[s]){if(o!==1||s!==1)do if(o--,s--,0>s||i[o]!==a[s])return`
`+i[o].replace(` at new `,` at `);while(1<=o&&0<=s);break}}}finally{ae=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:``)?ie(e):``}function se(e){switch(e.tag){case 5:return ie(e.type);case 16:return ie(`Lazy`);case 13:return ie(`Suspense`);case 19:return ie(`SuspenseList`);case 0:case 2:case 15:return e=oe(e.type,!1);case 11:return e=oe(e.type.render,!1);case 22:return e=oe(e.type._render,!1);case 1:return e=oe(e.type,!0);default:return``}}function ce(e){if(e==null)return null;if(typeof e==`function`)return e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case T:return`Fragment`;case w:return`Portal`;case D:return`Profiler`;case E:return`StrictMode`;case j:return`Suspense`;case M:return`SuspenseList`}if(typeof e==`object`)switch(e.$$typeof){case k:return(e.displayName||`Context`)+`.Consumer`;case O:return(e._context.displayName||`Context`)+`.Provider`;case A:var t=e.render;return t=t.displayName||t.name||``,e.displayName||(t===``?`ForwardRef`:`ForwardRef(`+t+`)`);case N:return ce(e.type);case F:return ce(e._render);case P:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}function le(e){switch(typeof e){case`boolean`:case`number`:case`object`:case`string`:case`undefined`:return e;default:return``}}function ue(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function de(e){e._valueTracker||=function(e){var t=ue(e)?`checked`:`value`,n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=``+e[t];if(!e.hasOwnProperty(t)&&n!==void 0&&typeof n.get==`function`&&typeof n.set==`function`){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){r=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e)}function fe(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ue(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}function pe(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function me(e,t){return n({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t.checked??e._wrapperState.initialChecked})}function he(e,t){var n=t.defaultValue==null?``:t.defaultValue,r=t.checked==null?t.defaultChecked:t.checked;n=le(t.value==null?n:t.value),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type===`checkbox`||t.type===`radio`?t.checked!=null:t.value!=null}}function ge(e,t){(t=t.checked)!=null&&x(e,`checked`,t,!1)}function _e(e,t){ge(e,t);var n=le(t.value),r=t.type;if(n!=null)r===`number`?(n===0&&e.value===``||e.value!=n)&&(e.value=``+n):e.value!==``+n&&(e.value=``+n);else if(r===`submit`||r===`reset`){e.removeAttribute(`value`);return}t.hasOwnProperty(`value`)?tt(e,t.type,n):t.hasOwnProperty(`defaultValue`)&&tt(e,t.type,le(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function et(e,t,n){if(t.hasOwnProperty(`value`)||t.hasOwnProperty(`defaultValue`)){var r=t.type;if(!(r!==`submit`&&r!==`reset`||t.value!==void 0&&t.value!==null))return;t=``+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}(n=e.name)!==``&&(e.name=``),e.defaultChecked=!!e._wrapperState.initialChecked,n!==``&&(e.name=n)}function tt(e,t,n){(t!==`number`||pe(e.ownerDocument)!==e)&&(n==null?e.defaultValue=``+e._wrapperState.initialValue:e.defaultValue!==``+n&&(e.defaultValue=``+n))}function nt(e,r){return e=n({children:void 0},r),(r=function(e){var n=``;return t.Children.forEach(e,function(e){e!=null&&(n+=e)}),n}(r.children))&&(e.children=r),e}function rt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+le(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function it(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(i(91));return n({},t,{value:void 0,defaultValue:void 0,children:``+e._wrapperState.initialValue})}function at(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(i(92));if(Array.isArray(n)){if(!(1>=n.length))throw Error(i(93));n=n[0]}t=n}n=t??=``}e._wrapperState={initialValue:le(n)}}function ot(e,t){var n=le(t.value),r=le(t.defaultValue);n!=null&&((n=``+n)!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=``+r)}function st(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==``&&t!==null&&(e.value=t)}var ct={html:`http://www.w3.org/1999/xhtml`,mathml:`http://www.w3.org/1998/Math/MathML`,svg:`http://www.w3.org/2000/svg`};function lt(e){switch(e){case`svg`:return`http://www.w3.org/2000/svg`;case`math`:return`http://www.w3.org/1998/Math/MathML`;default:return`http://www.w3.org/1999/xhtml`}}function ut(e,t){return e==null||e===`http://www.w3.org/1999/xhtml`?lt(t):e===`http://www.w3.org/2000/svg`&&t===`foreignObject`?`http://www.w3.org/1999/xhtml`:e}var dt,ft=function(e){return typeof MSApp<`u`&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!==ct.svg||`innerHTML`in e)e.innerHTML=t;else{for(dt||=document.createElement(`div`),dt.innerHTML=`<svg>`+t.valueOf().toString()+`</svg>`,t=dt.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function pt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var B={animationIterationCount:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},mt=[`Webkit`,`ms`,`Moz`,`O`];Object.keys(B).forEach(function(e){mt.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),B[t]=B[e]})});function ht(e,t,n){return t==null||typeof t==`boolean`||t===``?``:n||typeof t!=`number`||t===0||B.hasOwnProperty(e)&&B[e]?(``+t).trim():t+`px`}function gt(e,t){for(var n in e=e.style,t)if(t.hasOwnProperty(n)){var r=n.indexOf(`--`)===0,i=ht(n,t[n],r);n===`float`&&(n=`cssFloat`),r?e.setProperty(n,i):e[n]=i}}var _t=n({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function en(e,t){if(t){if(_t[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(i(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(i(60));if(!(typeof t.dangerouslySetInnerHTML==`object`&&`__html`in t.dangerouslySetInnerHTML))throw Error(i(61))}if(t.style!=null&&typeof t.style!=`object`)throw Error(i(62))}}function tn(e,t){if(e.indexOf(`-`)===-1)return typeof t.is==`string`;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}function nn(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var rn=null,an=null,on=null;function sn(e){if(e=cf(e)){if(typeof rn!=`function`)throw Error(i(280));var t=e.stateNode;t&&(t=uf(t),rn(e.stateNode,e.type,t))}}function cn(e,t){return e(t)}function ln(e,t,n,r,i){return e(t,n,r,i)}function un(){}var dn=cn,fn=!1,pn=!1;function mn(){(an!==null||on!==null)&&(un(),function(){if(an){var e=an,t=on;if(on=an=null,sn(e),t)for(e=0;e<t.length;e++)sn(t[e])}}())}function hn(e,t){var n=e.stateNode;if(n===null)return null;var r=uf(n);if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var gn=!1;if(u)try{var _n={};Object.defineProperty(_n,"passive",{get:function(){gn=!0}}),window.addEventListener(`test`,_n,_n),window.removeEventListener(`test`,_n,_n)}catch{gn=!1}function er(e,t,n,r,i,a,o,s,c){var l=Array.prototype.slice.call(arguments,3);try{t.apply(n,l)}catch(e){this.onError(e)}}var tr=!1,nr=null,rr=!1,ir=null,ar={onError:function(e){tr=!0,nr=e}};function or(e,t,n,r,i,a,o,s,c){tr=!1,nr=null,er.apply(ar,arguments)}function sr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do(t=e).flags&1026&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function cr(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function lr(e){if(sr(e)!==e)throw Error(i(188))}function ur(e){if(!(e=function(e){var t=e.alternate;if(!t){if((t=sr(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if((r=a.return)!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return lr(a),e;if(o===r)return lr(a),t;o=o.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=o;else{for(var s=!1,c=a.child;c;){if(c===n){s=!0,n=a,r=o;break}if(c===r){s=!0,r=a,n=o;break}c=c.sibling}if(!s){for(c=o.child;c;){if(c===n){s=!0,n=o,r=a;break}if(c===r){s=!0,r=o,n=a;break}c=c.sibling}if(!s)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}(e)))return null;for(var t=e;;){if(t.tag===5||t.tag===6)return t;if(t.child)t.child.return=t,t=t.child;else{if(t===e)break;for(;!t.sibling;){if(!t.return||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}}return null}function dr(e,t){for(var n=e.alternate;t!==null;){if(t===e||t===n)return!0;t=t.return}return!1}var fr,pr,mr,hr,gr=!1,_r=[],ei=null,ti=null,ni=null,ri=new Map,ii=new Map,ai=[],oi=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit`.split(` `);function si(e,t,n,r,i){return{blockedOn:e,domEventName:t,eventSystemFlags:n|16,nativeEvent:i,targetContainers:[r]}}function ci(e,t){switch(e){case`focusin`:case`focusout`:ei=null;break;case`dragenter`:case`dragleave`:ti=null;break;case`mouseover`:case`mouseout`:ni=null;break;case`pointerover`:case`pointerout`:ri.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:ii.delete(t.pointerId)}}function li(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e=si(t,n,r,i,a),t!==null&&(t=cf(t))!==null&&pr(t)):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i)),e}function ui(e){var t=sf(e.target);if(t!==null){var n=sr(t);if(n!==null){if((t=n.tag)===13){if((t=cr(n))!==null){e.blockedOn=t,hr(e.lanePriority,function(){r.unstable_runWithPriority(e.priority,function(){mr(n)})});return}}else if(t===3&&n.stateNode.hydrate){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function di(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=lo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n!==null)return(t=cf(n))!==null&&pr(t),e.blockedOn=n,!1;t.shift()}return!0}function fi(e,t,n){di(e)&&n.delete(t)}function pi(){for(gr=!1;0<_r.length;){var e=_r[0];if(e.blockedOn!==null){(e=cf(e.blockedOn))!==null&&fr(e);break}for(var t=e.targetContainers;0<t.length;){var n=lo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n!==null){e.blockedOn=n;break}t.shift()}e.blockedOn===null&&_r.shift()}ei!==null&&di(ei)&&(ei=null),ti!==null&&di(ti)&&(ti=null),ni!==null&&di(ni)&&(ni=null),ri.forEach(fi),ii.forEach(fi)}function mi(e,t){e.blockedOn===t&&(e.blockedOn=null,gr||(gr=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,pi)))}function hi(e){function t(t){return mi(t,e)}if(0<_r.length){mi(_r[0],e);for(var n=1;n<_r.length;n++){var r=_r[n];r.blockedOn===e&&(r.blockedOn=null)}}for(ei!==null&&mi(ei,e),ti!==null&&mi(ti,e),ni!==null&&mi(ni,e),ri.forEach(t),ii.forEach(t),n=0;n<ai.length;n++)(r=ai[n]).blockedOn===e&&(r.blockedOn=null);for(;0<ai.length&&(n=ai[0]).blockedOn===null;)ui(n),n.blockedOn===null&&ai.shift()}function gi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var _i={animationend:gi(`Animation`,`AnimationEnd`),animationiteration:gi(`Animation`,`AnimationIteration`),animationstart:gi(`Animation`,`AnimationStart`),transitionend:gi(`Transition`,`TransitionEnd`)},ea={},ta={};u&&(ta=document.createElement(`div`).style,`AnimationEvent`in window||(delete _i.animationend.animation,delete _i.animationiteration.animation,delete _i.animationstart.animation),`TransitionEvent`in window||delete _i.transitionend.transition);function na(e){if(ea[e])return ea[e];if(!_i[e])return e;var t=_i[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ta)return ea[e]=t[n];return e}var ra=na(`animationend`),ia=na(`animationiteration`),aa=na(`animationstart`),oa=na(`transitionend`),sa=new Map,ca=new Map,la=[`abort`,`abort`,ra,`animationEnd`,ia,`animationIteration`,aa,`animationStart`,`canplay`,`canPlay`,`canplaythrough`,`canPlayThrough`,`durationchange`,`durationChange`,`emptied`,`emptied`,`encrypted`,`encrypted`,`ended`,`ended`,`error`,`error`,`gotpointercapture`,`gotPointerCapture`,`load`,`load`,`loadeddata`,`loadedData`,`loadedmetadata`,`loadedMetadata`,`loadstart`,`loadStart`,`lostpointercapture`,`lostPointerCapture`,`playing`,`playing`,`progress`,`progress`,`seeking`,`seeking`,`stalled`,`stalled`,`suspend`,`suspend`,`timeupdate`,`timeUpdate`,oa,`transitionEnd`,`waiting`,`waiting`];function ua(e,t){for(var n=0;n<e.length;n+=2){var r=e[n],i=e[n+1];i=`on`+(i[0].toUpperCase()+i.slice(1)),ca.set(r,t),sa.set(r,i),s(i,[r])}}(0,r.unstable_now)();var V=8;function da(e){if(1&e)return V=15,1;if(2&e)return V=14,2;if(4&e)return V=13,4;var t=24&e;return t===0?e&32?(V=11,32):(t=192&e)==0?e&256?(V=9,256):(t=3584&e)==0?e&4096?(V=7,4096):(t=4186112&e)==0?(t=62914560&e)==0?e&67108864?(V=4,67108864):e&0x8000000?(V=3,0x8000000):(t=805306368&e)==0?0x40000000&e?(V=1,0x40000000):(V=8,e):(V=2,t):(V=5,t):(V=6,t):(V=8,t):(V=10,t):(V=12,t)}function fa(e,t){var n=e.pendingLanes;if(n===0)return V=0;var r=0,i=0,a=e.expiredLanes,o=e.suspendedLanes,s=e.pingedLanes;if(a!==0)r=a,i=V=15;else if((a=n&0x7ffffff)!=0){var c=a&~o;c===0?(s&=a)!==0&&(r=da(s),i=V):(r=da(c),i=V)}else(a=n&~o)===0?s!==0&&(r=da(s),i=V):(r=da(a),i=V);if(r===0)return 0;if(r=31-eo(r),r=n&((0>r?0:1<<r)<<1)-1,t!==0&&t!==r&&(t&o)===0){if(da(t),i<=V)return t;V=i}if((t=e.entangledLanes)!==0)for(e=e.entanglements,t&=r;0<t;)n=31-eo(t),i=1<<n,r|=e[n],t&=~i;return r}function pa(e){return(e=e.pendingLanes&-0x40000001)==0?e&0x40000000?0x40000000:0:e}function ma(e,t){switch(e){case 15:return 1;case 14:return 2;case 12:return(e=ha(24&~t))===0?ma(10,t):e;case 10:return(e=ha(192&~t))===0?ma(8,t):e;case 8:return(e=ha(3584&~t))===0&&(e=ha(4186112&~t))===0&&(e=512),e;case 2:return(t=ha(805306368&~t))===0&&(t=268435456),t}throw Error(i(358,e))}function ha(e){return e&-e}function ga(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _a(e,t,n){e.pendingLanes|=t;var r=t-1;e.suspendedLanes&=r,e.pingedLanes&=r,e=e.eventTimes,t=31-eo(t),e[t]=n}var eo=Math.clz32?Math.clz32:function(e){return e===0?32:31-(to(e)/no|0)|0},to=Math.log,no=Math.LN2,ro=r.unstable_UserBlockingPriority,io=r.unstable_runWithPriority,ao=!0;function oo(e,t,n,r){fn||un();var i=co,a=fn;fn=!0;try{ln(i,e,t,n,r)}finally{(fn=a)||mn()}}function so(e,t,n,r){io(ro,co.bind(null,e,t,n,r))}function co(e,t,n,r){if(ao){var i;if((i=!(t&4))&&0<_r.length&&-1<oi.indexOf(e))e=si(null,e,t,n,r),_r.push(e);else{var a=lo(e,t,n,r);if(a===null)i&&ci(e,r);else{if(i){if(-1<oi.indexOf(e)){e=si(a,e,t,n,r),_r.push(e);return}if(function(e,t,n,r,i){switch(t){case`focusin`:return ei=li(ei,e,t,n,r,i),!0;case`dragenter`:return ti=li(ti,e,t,n,r,i),!0;case`mouseover`:return ni=li(ni,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return ri.set(a,li(ri.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,ii.set(a,li(ii.get(a)||null,e,t,n,r,i)),!0}return!1}(a,e,t,n,r))return;ci(e,r)}rd(e,t,r,null,n)}}}}function lo(e,t,n,r){var i=nn(r);if((i=sf(i))!==null){var a=sr(i);if(a===null)i=null;else{var o=a.tag;if(o===13){if((i=cr(a))!==null)return i;i=null}else if(o===3){if(a.stateNode.hydrate)return a.tag===3?a.stateNode.containerInfo:null;i=null}else a!==i&&(i=null)}}return rd(e,t,r,i,n),null}var H=null,uo=null,fo=null;function po(){if(fo)return fo;var e,t=uo,n=t.length,r,i=`value`in H?H.value:H.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return fo=i.slice(e,1<r?1-r:void 0)}function mo(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ho(){return!0}function go(){return!1}function U(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ho:go,this.isPropagationStopped=go,this}return n(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ho)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ho)},persist:function(){},isPersistent:ho}),t}var _o={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},es=U(_o),ts=n({},_o,{view:0,detail:0}),ns=U(ts),rs,is,as,os=n({},ts,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_s,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==as&&(as&&e.type===`mousemove`?(rs=e.screenX-as.screenX,is=e.screenY-as.screenY):is=rs=0,as=e),rs)},movementY:function(e){return`movementY`in e?e.movementY:is}}),ss=U(os),cs=U(n({},os,{dataTransfer:0})),ls=U(n({},ts,{relatedTarget:0})),us=U(n({},_o,{animationName:0,elapsedTime:0,pseudoElement:0})),ds=U(n({},_o,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),fs=U(n({},_o,{data:0})),ps={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},ms={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},hs={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function gs(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=hs[e])?!!t[e]:!1}function _s(){return gs}var ec=U(n({},ts,{key:function(e){if(e.key){var t=ps[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=mo(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?ms[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_s,charCode:function(e){return e.type===`keypress`?mo(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?mo(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),tc=U(n({},os,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),nc=U(n({},ts,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_s})),rc=U(n({},_o,{propertyName:0,elapsedTime:0,pseudoElement:0})),ic=U(n({},os,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ac=[9,13,27,32],oc=u&&`CompositionEvent`in window,sc=null;u&&`documentMode`in document&&(sc=document.documentMode);var cc=u&&`TextEvent`in window&&!sc,lc=u&&(!oc||sc&&8<sc&&11>=sc),uc=` `,dc=!1;function fc(e,t){switch(e){case`keyup`:return ac.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function pc(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var mc=!1,hc={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!hc[e.type]:t===`textarea`}function _c(e,t,n,r){(function(e){an?on?on.push(e):on=[e]:an=e})(r),t=ad(t,`onChange`),0<t.length&&(n=new es(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var el=null,tl=null;function nl(e){gu(e,0)}function rl(e){if(fe(lf(e)))return e}function il(e,t){if(e===`change`)return t}var al=!1;if(u){var ol;if(u){var sl=`oninput`in document;if(!sl){var cl=document.createElement(`div`);cl.setAttribute(`oninput`,`return;`),sl=typeof cl.oninput==`function`}ol=sl}else ol=!1;al=ol&&(!document.documentMode||9<document.documentMode)}function ll(){el&&(el.detachEvent(`onpropertychange`,ul),tl=el=null)}function ul(e){if(e.propertyName===`value`&&rl(tl)){var t=[];if(_c(t,tl,e,nn(e)),e=nl,fn)e(t);else{fn=!0;try{cn(e,t)}finally{fn=!1,mn()}}}}function dl(e,t,n){e===`focusin`?(ll(),el=t,tl=n,el.attachEvent(`onpropertychange`,ul)):e===`focusout`&&ll()}function fl(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return rl(tl)}function pl(e,t){if(e===`click`)return rl(t)}function ml(e,t){if(e===`input`||e===`change`)return rl(t)}var hl=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t},gl=Object.prototype.hasOwnProperty;function _l(e,t){if(hl(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++)if(!gl.call(t,n[r])||!hl(e[n[r]],t[n[r]]))return!1;return!0}function eu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function tu(e,t){var n=eu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=eu(n)}}function nu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?nu(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ru(){for(var e=window,t=pe();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=pe(e.document)}return t}function iu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var au=u&&`documentMode`in document&&11>=document.documentMode,ou=null,su=null,cu=null,lu=!1;function uu(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;lu||ou==null||ou!==pe(r)||(r=ou,`selectionStart`in r&&iu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),cu&&_l(cu,r)||(cu=r,r=ad(su,`onSelect`),0<r.length&&(t=new es(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ou)))}ua(`cancel cancel click click close close contextmenu contextMenu copy copy cut cut auxclick auxClick dblclick doubleClick dragend dragEnd dragstart dragStart drop drop focusin focus focusout blur input input invalid invalid keydown keyDown keypress keyPress keyup keyUp mousedown mouseDown mouseup mouseUp paste paste pause pause play play pointercancel pointerCancel pointerdown pointerDown pointerup pointerUp ratechange rateChange reset reset seeked seeked submit submit touchcancel touchCancel touchend touchEnd touchstart touchStart volumechange volumeChange`.split(` `),0),ua(`drag drag dragenter dragEnter dragexit dragExit dragleave dragLeave dragover dragOver mousemove mouseMove mouseout mouseOut mouseover mouseOver pointermove pointerMove pointerout pointerOut pointerover pointerOver scroll scroll toggle toggle touchmove touchMove wheel wheel`.split(` `),1),ua(la,2);for(var du=`change selectionchange textInput compositionstart compositionend compositionupdate`.split(` `),fu=0;fu<du.length;fu++)ca.set(du[fu],0);c(`onMouseEnter`,[`mouseout`,`mouseover`]),c(`onMouseLeave`,[`mouseout`,`mouseover`]),c(`onPointerEnter`,[`pointerout`,`pointerover`]),c(`onPointerLeave`,[`pointerout`,`pointerover`]),s(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),s(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),s(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),s(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),s(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),s(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var pu=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),mu=new Set(`cancel close invalid load scroll toggle`.split(` `).concat(pu));function hu(e,t,n){var r=e.type||`unknown-event`;e.currentTarget=n,function(e,t,n,r,a,o,s,c,l){if(or.apply(this,arguments),tr){if(tr){var u=nr;tr=!1,nr=null}else throw Error(i(198));rr||(rr=!0,ir=u)}}(r,t,void 0,e),e.currentTarget=null}function gu(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;hu(i,s,l),a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;hu(i,s,l),a=c}}}if(rr)throw e=ir,rr=!1,ir=null,e}function W(e,t){var n=df(t),r=e+`__bubble`;n.has(r)||(nd(t,e,2,!1),n.add(r))}var _u=`_reactListening`+Math.random().toString(36).slice(2);function ed(e){e[_u]||(e[_u]=!0,a.forEach(function(t){mu.has(t)||td(t,!1,e,null),td(t,!0,e,null)}))}function td(e,t,n,r){var i=4<arguments.length&&arguments[4]!==void 0?arguments[4]:0,a=n;if(e===`selectionchange`&&n.nodeType!==9&&(a=n.ownerDocument),r!==null&&!t&&mu.has(e)){if(e!==`scroll`)return;i|=2,a=r}var o=df(a),s=e+`__`+(t?`capture`:`bubble`);o.has(s)||(t&&(i|=4),nd(a,e,i,t),o.add(s))}function nd(e,t,n,r){var i=ca.get(t);switch(i===void 0?2:i){case 0:i=oo;break;case 1:i=so;break;default:i=co}n=i.bind(null,t,n,e),i=void 0,!gn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function rd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&((c=o.stateNode.containerInfo)===i||c.nodeType===8&&c.parentNode===i))return;o=o.return}for(;s!==null;){if((o=sf(s))===null)return;if((c=o.tag)===5||c===6){r=a=o;continue e}s=s.parentNode}}r=r.return}(function(e,t,n){if(pn)return e(t,n);pn=!0;try{return dn(e,t,n)}finally{pn=!1,mn()}})(function(){var r=a,i=nn(n),o=[];e:{var s=sa.get(e);if(s!==void 0){var c=es,l=e;switch(e){case`keypress`:if(mo(n)===0)break e;case`keydown`:case`keyup`:c=ec;break;case`focusin`:l=`focus`,c=ls;break;case`focusout`:l=`blur`,c=ls;break;case`beforeblur`:case`afterblur`:c=ls;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=ss;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=cs;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=nc;break;case ra:case ia:case aa:c=us;break;case oa:c=rc;break;case`scroll`:c=ns;break;case`wheel`:c=ic;break;case`copy`:case`cut`:case`paste`:c=ds;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=tc}var u=!!(t&4),d=!u&&e===`scroll`,f=u?s===null?null:s+`Capture`:s;u=[];for(var p=r,m;p!==null;){m=p;var h=m.stateNode;if(m.tag===5&&h!==null&&(m=h,f!==null&&(h=hn(p,f))!=null&&u.push(id(p,h,m))),d)break;p=p.return}0<u.length&&(s=new c(s,l,null,n,i),o.push({event:s,listeners:u}))}}if(!(t&7)){e:{if(s=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,s&&!(t&16)&&(l=n.relatedTarget||n.fromElement)&&(sf(l)||l[af]))break e;if((c||s)&&(s=i.window===i?i:(s=i.ownerDocument)?s.defaultView||s.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?sf(l):null)!==null&&(d=sr(l),l!==d||l.tag!==5&&l.tag!==6)&&(l=null)):(c=null,l=r),c!==l)){if(u=ss,h=`onMouseLeave`,f=`onMouseEnter`,p=`mouse`,(e===`pointerout`||e===`pointerover`)&&(u=tc,h=`onPointerLeave`,f=`onPointerEnter`,p=`pointer`),d=c==null?s:lf(c),m=l==null?s:lf(l),s=new u(h,p+`leave`,c,n,i),s.target=d,s.relatedTarget=m,h=null,sf(i)===r&&(u=new u(f,p+`enter`,l,n,i),u.target=m,u.relatedTarget=d,h=u),d=h,c&&l)t:{for(u=c,f=l,p=0,m=u;m;m=od(m))p++;for(m=0,h=f;h;h=od(h))m++;for(;0<p-m;)u=od(u),p--;for(;0<m-p;)f=od(f),m--;for(;p--;){if(u===f||f!==null&&u===f.alternate)break t;u=od(u),f=od(f)}u=null}else u=null;c!==null&&sd(o,s,c,u,!1),l!==null&&d!==null&&sd(o,d,l,u,!0)}}e:{if(s=r?lf(r):window,(c=s.nodeName&&s.nodeName.toLowerCase())===`select`||c===`input`&&s.type===`file`)var g=il;else if(gc(s)){if(al)g=ml;else{g=fl;var _=dl}}else(c=s.nodeName)&&c.toLowerCase()===`input`&&(s.type===`checkbox`||s.type===`radio`)&&(g=pl);if(g&&=g(e,r)){_c(o,g,n,i);break e}_&&_(e,s,r),e===`focusout`&&(_=s._wrapperState)&&_.controlled&&s.type===`number`&&tt(s,`number`,s.value)}switch(_=r?lf(r):window,e){case`focusin`:(gc(_)||_.contentEditable===`true`)&&(ou=_,su=r,cu=null);break;case`focusout`:cu=su=ou=null;break;case`mousedown`:lu=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:lu=!1,uu(o,n,i);break;case`selectionchange`:if(au)break;case`keydown`:case`keyup`:uu(o,n,i)}var v;if(oc)e:{switch(e){case`compositionstart`:var y=`onCompositionStart`;break e;case`compositionend`:y=`onCompositionEnd`;break e;case`compositionupdate`:y=`onCompositionUpdate`;break e}y=void 0}else mc?fc(e,n)&&(y=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(y=`onCompositionStart`);y&&(lc&&n.locale!==`ko`&&(mc||y!==`onCompositionStart`?y===`onCompositionEnd`&&mc&&(v=po()):(H=i,uo=`value`in H?H.value:H.textContent,mc=!0)),_=ad(r,y),0<_.length&&(y=new fs(y,e,null,n,i),o.push({event:y,listeners:_}),(v||(v=pc(n))!==null)&&(y.data=v))),(v=cc?function(e,t){switch(e){case`compositionend`:return pc(t);case`keypress`:return t.which===32?(dc=!0,uc):null;case`textInput`:return(e=t.data)===uc&&dc?null:e;default:return null}}(e,n):function(e,t){if(mc)return e===`compositionend`||!oc&&fc(e,t)?(e=po(),fo=uo=H=null,mc=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return lc&&t.locale!==`ko`?null:t.data;default:return null}}(e,n))&&(r=ad(r,`onBeforeInput`),0<r.length&&(i=new fs(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:i,listeners:r}),i.data=v))}gu(o,t)})}function id(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ad(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,(a=hn(e,n))!=null&&r.unshift(id(e,a,i)),(a=hn(e,t))!=null&&r.push(id(e,a,i))),e=e.return}return r}function od(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function sd(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(c!==null&&c===r)break;s.tag===5&&l!==null&&(s=l,i?(c=hn(n,a))!=null&&o.unshift(id(n,c,s)):i||(c=hn(n,a))!=null&&o.push(id(n,c,s))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}function cd(){}var ld=null,ud=null;function dd(e,t){switch(e){case`button`:case`input`:case`select`:case`textarea`:return!!t.autoFocus}return!1}function fd(e,t){return e===`textarea`||e===`option`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var pd=typeof setTimeout==`function`?setTimeout:void 0,md=typeof clearTimeout==`function`?clearTimeout:void 0;function hd(e){(e.nodeType===1||e.nodeType===9&&(e=e.body)!=null)&&(e.textContent=``)}function gd(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break}return e}function _d(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`){if(t===0)return e;t--}else n===`/$`&&t++}e=e.previousSibling}return null}var ef=0,tf=Math.random().toString(36).slice(2),nf=`__reactFiber$`+tf,rf=`__reactProps$`+tf,af=`__reactContainer$`+tf,of=`__reactEvents$`+tf;function sf(e){var t=e[nf];if(t)return t;for(var n=e.parentNode;n;){if(t=n[af]||n[nf]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=_d(e);e!==null;){if(n=e[nf])return n;e=_d(e)}return t}e=n,n=e.parentNode}return null}function cf(e){return!(e=e[nf]||e[af])||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function lf(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(i(33))}function uf(e){return e[rf]||null}function df(e){var t=e[of];return t===void 0&&(t=e[of]=new Set),t}var ff=[],pf=-1;function mf(e){return{current:e}}function G(e){0>pf||(e.current=ff[pf],ff[pf]=null,pf--)}function K(e,t){pf++,ff[pf]=e.current,e.current=t}var hf={},gf=mf(hf),q=mf(!1),_f=hf;function J(e,t){var n=e.type.contextTypes;if(!n)return hf;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in n)i[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function ep(e){return(e=e.childContextTypes)!=null}function tp(){G(q),G(gf)}function np(e,t,n){if(gf.current!==hf)throw Error(i(168));K(gf,t),K(q,n)}function rp(e,t,r){var a=e.stateNode;if(e=t.childContextTypes,typeof a.getChildContext!=`function`)return r;for(var o in a=a.getChildContext())if(!(o in e))throw Error(i(108,ce(t)||`Unknown`,o));return n({},r,a)}function ip(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||hf,_f=gf.current,K(gf,e),K(q,q.current),!0}function ap(e,t,n){var r=e.stateNode;if(!r)throw Error(i(169));n?(e=rp(e,t,_f),r.__reactInternalMemoizedMergedChildContext=e,G(q),G(gf),K(gf,e)):G(q),K(q,n)}var op=null,sp=null,cp=r.unstable_runWithPriority,lp=r.unstable_scheduleCallback,up=r.unstable_cancelCallback,dp=r.unstable_shouldYield,fp=r.unstable_requestPaint,pp=r.unstable_now,mp=r.unstable_getCurrentPriorityLevel,hp=r.unstable_ImmediatePriority,gp=r.unstable_UserBlockingPriority,_p=r.unstable_NormalPriority,em=r.unstable_LowPriority,tm=r.unstable_IdlePriority,nm={},rm=fp===void 0?function(){}:fp,im=null,am=null,om=!1,sm=pp(),Y=1e4>sm?pp:function(){return pp()-sm};function cm(){switch(mp()){case hp:return 99;case gp:return 98;case _p:return 97;case em:return 96;case tm:return 95;default:throw Error(i(332))}}function lm(e){switch(e){case 99:return hp;case 98:return gp;case 97:return _p;case 96:return em;case 95:return tm;default:throw Error(i(332))}}function um(e,t){return e=lm(e),cp(e,t)}function dm(e,t,n){return e=lm(e),lp(e,t,n)}function fm(){if(am!==null){var e=am;am=null,up(e)}pm()}function pm(){if(!om&&im!==null){om=!0;var e=0;try{var t=im;um(99,function(){for(;e<t.length;e++){var n=t[e];do n=n(!0);while(n!==null)}}),im=null}catch(t){throw im!==null&&(im=im.slice(e+1)),lp(hp,fm),t}finally{om=!1}}}var mm=S.ReactCurrentBatchConfig;function hm(e,t){if(e&&e.defaultProps){for(var r in t=n({},t),e=e.defaultProps)t[r]===void 0&&(t[r]=e[r]);return t}return t}var gm=mf(null),_m=null,eh=null,th=null;function nh(){th=eh=_m=null}function rh(e){var t=gm.current;G(gm),e.type._context._currentValue=t}function ih(e,t){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)===t){if(n===null||(n.childLanes&t)===t)break;n.childLanes|=t}else e.childLanes|=t,n!==null&&(n.childLanes|=t);e=e.return}}function ah(e,t){_m=e,th=eh=null,(e=e.dependencies)!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(g0=!0),e.firstContext=null)}function oh(e,t){if(th!==e&&!1!==t&&t!==0){if((typeof t!=`number`||t===0x3fffffff)&&(th=e,t=0x3fffffff),t={context:e,observedBits:t,next:null},eh===null){if(_m===null)throw Error(i(308));eh=t,_m.dependencies={lanes:0,firstContext:t,responders:null}}else eh=eh.next=t}return e._currentValue}var sh=!1;function ch(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null},effects:null}}function lh(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function uh(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function dh(e,t){if((e=e.updateQueue)!==null){e=e.shared;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}}function fh(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function ph(e,t,r,i){var a=e.updateQueue;sh=!1;var o=a.firstBaseUpdate,s=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var l=c,u=l.next;l.next=null,s===null?o=u:s.next=u,s=l;var d=e.alternate;if(d!==null){d=d.updateQueue;var f=d.lastBaseUpdate;f!==s&&(f===null?d.firstBaseUpdate=u:f.next=u,d.lastBaseUpdate=l)}}if(o!==null){f=a.baseState,s=0,d=u=l=null;do{c=o.lane;var p=o.eventTime;if((i&c)===c){d!==null&&(d=d.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=e,h=o;switch(c=t,p=r,h.tag){case 1:if(typeof(m=h.payload)==`function`){f=m.call(p,f,c);break e}f=m;break e;case 3:m.flags=m.flags&-4097|64;case 0:if(m=h.payload,(c=typeof m==`function`?m.call(p,f,c):m)==null)break e;f=n({},f,c);break e;case 2:sh=!0}}o.callback!==null&&(e.flags|=32,(c=a.effects)===null?a.effects=[o]:c.push(o))}else p={eventTime:p,lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(u=d=p,l=f):d=d.next=p,s|=c;if((o=o.next)===null){if((c=a.shared.pending)===null)break;o=c.next,c.next=null,a.lastBaseUpdate=c,a.shared.pending=null}}while(1);d===null&&(l=f),a.baseState=l,a.firstBaseUpdate=u,a.lastBaseUpdate=d,_2|=s,e.lanes=s,e.memoizedState=f}}function mh(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!=`function`)throw Error(i(191,a));a.call(r)}}}var hh=new t.Component().refs;function gh(e,t,r,i){t=e.memoizedState,r=r(i,t),r=r==null?t:n({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var _h={isMounted:function(e){return(e=e._reactInternals)?sr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=i3(),i=a3(e),a=uh(r,i);a.payload=t,n!=null&&(a.callback=n),dh(e,a),o3(e,i,r)},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=i3(),i=a3(e),a=uh(r,i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),dh(e,a),o3(e,i,r)},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=i3(),r=a3(e),i=uh(n,r);i.tag=2,t!=null&&(i.callback=t),dh(e,i),o3(e,r,n)}};function eg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!_l(n,r)||!_l(i,a):!0}function tg(e,t,n){var r=!1,i=hf,a=t.contextType;return typeof a==`object`&&a?a=oh(a):(i=ep(t)?_f:gf.current,r=t.contextTypes,a=(r=r!=null)?J(e,i):hf),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=_h,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function ng(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&_h.enqueueReplaceState(t,t.state,null)}function rg(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs=hh,ch(e);var a=t.contextType;typeof a==`object`&&a?i.context=oh(a):(a=ep(t)?_f:gf.current,i.context=J(e,a)),ph(e,n,i,r),i.state=e.memoizedState,typeof(a=t.getDerivedStateFromProps)==`function`&&(gh(e,t,a,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps==`function`||typeof i.getSnapshotBeforeUpdate==`function`||typeof i.UNSAFE_componentWillMount!=`function`&&typeof i.componentWillMount!=`function`||(t=i.state,typeof i.componentWillMount==`function`&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==`function`&&i.UNSAFE_componentWillMount(),t!==i.state&&_h.enqueueReplaceState(i,i.state,null),ph(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount==`function`&&(e.flags|=4)}var ig=Array.isArray;function ag(e,t,n){if((e=n.ref)!==null&&typeof e!=`function`&&typeof e!=`object`){if(n._owner){if(n=n._owner){if(n.tag!==1)throw Error(i(309));var r=n.stateNode}if(!r)throw Error(i(147,e));var a=``+e;return t!==null&&t.ref!==null&&typeof t.ref==`function`&&t.ref._stringRef===a?t.ref:(t=function(e){var t=r.refs;t===hh&&(t=r.refs={}),e===null?delete t[a]:t[a]=e},t._stringRef=a,t)}if(typeof e!=`string`)throw Error(i(284));if(!n._owner)throw Error(i(290,e))}return e}function og(e,t){if(e.type!==`textarea`)throw Error(i(31,Object.prototype.toString.call(t)===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:t))}function sg(e){function t(t,n){if(e){var r=t.lastEffect;r===null?t.firstEffect=t.lastEffect=n:(r.nextEffect=n,t.lastEffect=n),n.nextEffect=null,n.flags=8}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e,t){for(e=new Map;t!==null;)t.key===null?e.set(t.index,t):e.set(t.key,t),t=t.sibling;return e}function a(e,t){return e=nb(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null||(r=r.index)<n?(t.flags=2,n):r:n}function s(t){return e&&t.alternate===null&&(t.flags=2),t}function c(e,t,n,r){return t=t===null||t.tag!==6?ob(n,e.mode,r):a(t,n),t.return=e,t}function l(e,t,n,r){return r=t!==null&&t.elementType===n.type?a(t,n.props):rb(n.type,n.key,n.props,null,e.mode,r),r.ref=ag(e,t,n),r.return=e,r}function u(e,t,n,r){return t=t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?sb(n,e.mode,r):a(t,n.children||[]),t.return=e,t}function d(e,t,n,r,i){return t=t===null||t.tag!==7?ib(n,e.mode,r,i):a(t,n),t.return=e,t}function f(e,t,n){if(typeof t==`string`||typeof t==`number`)return t=ob(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case C:return n=rb(t.type,t.key,t.props,null,e.mode,n),n.ref=ag(e,null,t),n.return=e,n;case w:return t=sb(t,e.mode,n),t.return=e,t}if(ig(t)||z(t))return t=ib(t,e.mode,n,null),t.return=e,t;og(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`||typeof n==`number`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case C:return n.key===i?n.type===T?d(e,t,n.props.children,r,i):l(e,t,n,r):null;case w:return n.key===i?u(e,t,n,r):null}if(ig(n)||z(n))return i===null?d(e,t,n,r,null):null;og(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`||typeof r==`number`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case C:return e=e.get(r.key===null?n:r.key)||null,r.type===T?d(t,e,r.props.children,i,r.key):l(t,e,r,i);case w:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i)}if(ig(r)||z(r))return e=e.get(n)||null,d(t,e,r,i,null);og(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return l}for(d=r(i,d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),l}function g(a,s,c,l){var u=z(c);if(typeof u!=`function`)throw Error(i(150));if((c=u.call(c))==null)throw Error(i(151));for(var d=u=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return u}for(h=r(a,h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),u}return function(e,r,o,c){var l=typeof o==`object`&&!!o&&o.type===T&&o.key===null;l&&(o=o.props.children);var u=typeof o==`object`&&!!o;if(u)switch(o.$$typeof){case C:e:{for(u=o.key,l=r;l!==null;){if(l.key===u){if(l.tag===7){if(o.type===T){n(e,l.sibling),r=a(l,o.props.children),r.return=e,e=r;break e}}else if(l.elementType===o.type){n(e,l.sibling),r=a(l,o.props),r.ref=ag(e,l,o),r.return=e,e=r;break e}n(e,l);break}t(e,l),l=l.sibling}o.type===T?(r=ib(o.props.children,e.mode,c,o.key),r.return=e,e=r):(c=rb(o.type,o.key,o.props,null,e.mode,c),c.ref=ag(e,r,o),c.return=e,e=c)}return s(e);case w:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),r=a(r,o.children||[]),r.return=e,e=r;break e}n(e,r);break}t(e,r),r=r.sibling}r=sb(o,e.mode,c),r.return=e,e=r}return s(e)}if(typeof o==`string`||typeof o==`number`)return o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),r=a(r,o)):(n(e,r),r=ob(o,e.mode,c)),r.return=e,e=r,s(e);if(ig(o))return h(e,r,o,c);if(z(o))return g(e,r,o,c);if(u&&og(e,o),o===void 0&&!l)switch(e.tag){case 1:case 22:case 0:case 11:case 15:throw Error(i(152,ce(e.type)||`Component`))}return n(e,r)}}var cg=sg(!0),lg=sg(!1),ug={},dg=mf(ug),fg=mf(ug),pg=mf(ug);function mg(e){if(e===ug)throw Error(i(174));return e}function hg(e,t){switch(K(pg,t),K(fg,e),K(dg,ug),e=t.nodeType){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ut(null,``);break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ut(t,e)}G(dg),K(dg,t)}function gg(){G(dg),G(fg),G(pg)}function _g(e){mg(pg.current);var t=mg(dg.current),n=ut(t,e.type);t!==n&&(K(fg,e),K(dg,n))}function e_(e){fg.current===e&&(G(dg),G(fg))}var X=mf(0);function t_(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||n.data===`$?`||n.data===`$!`))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&64)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var n_=null,r_=null,i_=!1;function a_(e,t){var n=_6(5,null,null,0);n.elementType=`DELETED`,n.type=`DELETED`,n.stateNode=t,n.return=e,n.flags=8,e.lastEffect===null?e.firstEffect=e.lastEffect=n:(e.lastEffect.nextEffect=n,e.lastEffect=n)}function o_(e,t){switch(e.tag){case 5:var n=e.type;return(t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t)!==null&&(e.stateNode=t,!0);case 6:return(t=e.pendingProps===``||t.nodeType!==3?null:t)!==null&&(e.stateNode=t,!0);default:return!1}}function s_(e){if(i_){var t=r_;if(t){var n=t;if(!o_(e,t)){if(!(t=gd(n.nextSibling))||!o_(e,t)){e.flags=e.flags&-1025|2,i_=!1,n_=e;return}a_(n_,n)}n_=e,r_=gd(t.firstChild)}else e.flags=e.flags&-1025|2,i_=!1,n_=e}}function c_(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;n_=e}function l_(e){if(e!==n_)return!1;if(!i_)return c_(e),i_=!0,!1;var t=e.type;if(e.tag!==5||t!==`head`&&t!==`body`&&!fd(t,e.memoizedProps))for(t=r_;t;)a_(e,t),t=gd(t.nextSibling);if(c_(e),e.tag===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`){if(t===0){r_=gd(e.nextSibling);break e}t--}else n!==`$`&&n!==`$!`&&n!==`$?`||t++}e=e.nextSibling}r_=null}}else r_=n_?gd(e.stateNode.nextSibling):null;return!0}function u_(){r_=n_=null,i_=!1}var d_=[];function f_(){for(var e=0;e<d_.length;e++)d_[e]._workInProgressVersionPrimary=null;d_.length=0}var p_=S.ReactCurrentDispatcher,m_=S.ReactCurrentBatchConfig,h_=0,Z=null,g_=null,__=null,e1=!1,t1=!1;function n1(){throw Error(i(321))}function r1(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!hl(e[n],t[n]))return!1;return!0}function i1(e,t,n,r,a,o){if(h_=o,Z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,p_.current=e===null||e.memoizedState===null?f0:p0,e=n(r,a),t1){o=0;do{if(t1=!1,!(25>o))throw Error(i(301));o+=1,__=g_=null,t.updateQueue=null,p_.current=m0,e=n(r,a)}while(t1)}if(p_.current=d0,t=g_!==null&&g_.next!==null,h_=0,__=g_=Z=null,e1=!1,t)throw Error(i(300));return e}function a1(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return __===null?Z.memoizedState=__=e:__=__.next=e,__}function o1(){if(g_===null){var e=Z.alternate;e=e===null?null:e.memoizedState}else e=g_.next;var t=__===null?Z.memoizedState:__.next;if(t!==null)__=t,g_=e;else{if(e===null)throw Error(i(310));g_=e,e={memoizedState:g_.memoizedState,baseState:g_.baseState,baseQueue:g_.baseQueue,queue:g_.queue,next:null},__===null?Z.memoizedState=__=e:__=__.next=e}return __}function s1(e,t){return typeof t==`function`?t(e):t}function c1(e){var t=o1(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=g_,a=r.baseQueue,o=n.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}r.baseQueue=a=o,n.pending=null}if(a!==null){a=a.next,r=r.baseState;var c=s=o=null,l=a;do{var u=l.lane;if((h_&u)===u)c!==null&&(c=c.next={lane:0,action:l.action,eagerReducer:l.eagerReducer,eagerState:l.eagerState,next:null}),r=l.eagerReducer===e?l.eagerState:e(r,l.action);else{var d={lane:u,action:l.action,eagerReducer:l.eagerReducer,eagerState:l.eagerState,next:null};c===null?(s=c=d,o=r):c=c.next=d,Z.lanes|=u,_2|=u}l=l.next}while(l!==null&&l!==a);c===null?o=r:c.next=s,hl(r,t.memoizedState)||(g0=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=c,n.lastRenderedState=r}return[t.memoizedState,n.dispatch]}function l1(e){var t=o1(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);hl(o,t.memoizedState)||(g0=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function u1(e,t,n){var r=t._getVersion;r=r(t._source);var a=t._workInProgressVersionPrimary;if(a===null?(e=e.mutableReadLanes,(e=(h_&e)===e)&&(t._workInProgressVersionPrimary=r,d_.push(t))):e=a===r,e)return n(t._source);throw d_.push(t),Error(i(350))}function d1(e,t,n,r){var a=l2;if(a===null)throw Error(i(349));var o=t._getVersion,s=o(t._source),c=p_.current,l=c.useState(function(){return u1(a,t,n)}),u=l[1],d=l[0];l=__;var f=e.memoizedState,p=f.refs,m=p.getSnapshot,h=f.source;f=f.subscribe;var g=Z;return e.memoizedState={refs:p,source:t,subscribe:r},c.useEffect(function(){p.getSnapshot=n,p.setSnapshot=u;var e=o(t._source);if(!hl(s,e)){e=n(t._source),hl(d,e)||(u(e),e=a3(g),a.mutableReadLanes|=e&a.pendingLanes),e=a.mutableReadLanes,a.entangledLanes|=e;for(var r=a.entanglements,i=e;0<i;){var c=31-eo(i),l=1<<c;r[c]|=e,i&=~l}}},[n,t,r]),c.useEffect(function(){return r(t._source,function(){var e=p.getSnapshot,n=p.setSnapshot;try{n(e(t._source));var r=a3(g);a.mutableReadLanes|=r&a.pendingLanes}catch(e){n(function(){throw e})}})},[t,r]),hl(m,n)&&hl(h,t)&&hl(f,r)||(e={pending:null,dispatch:null,lastRenderedReducer:s1,lastRenderedState:d},e.dispatch=u=u0.bind(null,Z,e),l.queue=e,l.baseQueue=null,d=u1(a,t,n),l.memoizedState=l.baseState=d),d}function f1(e,t,n){return d1(o1(),e,t,n)}function p1(e){var t=a1();return typeof e==`function`&&(e=e()),t.memoizedState=t.baseState=e,e=t.queue={pending:null,dispatch:null,lastRenderedReducer:s1,lastRenderedState:e},e=e.dispatch=u0.bind(null,Z,e),[t.memoizedState,e]}function m1(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},(t=Z.updateQueue)===null?(t={lastEffect:null},Z.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function h1(e){var t=a1();return e={current:e},t.memoizedState=e}function g1(){return o1().memoizedState}function _1(e,t,n,r){var i=a1();Z.flags|=e,i.memoizedState=m1(1|t,n,void 0,r===void 0?null:r)}function e0(e,t,n,r){var i=o1();r=r===void 0?null:r;var a=void 0;if(g_!==null){var o=g_.memoizedState;if(a=o.destroy,r!==null&&r1(r,o.deps)){m1(t,n,a,r);return}}Z.flags|=e,i.memoizedState=m1(1|t,n,a,r)}function t0(e,t){return _1(516,4,e,t)}function n0(e,t){return e0(516,4,e,t)}function r0(e,t){return e0(4,2,e,t)}function i0(e,t){if(typeof t==`function`)return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function a0(e,t,n){return n=n==null?null:n.concat([e]),e0(4,2,i0.bind(null,t,e),n)}function o0(){}function s0(e,t){var n=o1();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&r1(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function c0(e,t){var n=o1();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&r1(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function l0(e,t){var n=cm();um(98>n?98:n,function(){e(!0)}),um(97<n?97:n,function(){var n=m_.transition;m_.transition=1;try{e(!1),t()}finally{m_.transition=n}})}function u0(e,t,n){var r=i3(),i=a3(e),a={lane:i,action:n,eagerReducer:null,eagerState:null,next:null},o=t.pending;if(o===null?a.next=a:(a.next=o.next,o.next=a),t.pending=a,o=e.alternate,e===Z||o!==null&&o===Z)t1=e1=!0;else{if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer)!==null)try{var s=t.lastRenderedState,c=o(s,n);if(a.eagerReducer=o,a.eagerState=c,hl(c,s))return}catch{}o3(e,i,r)}}var d0={readContext:oh,useCallback:n1,useContext:n1,useEffect:n1,useImperativeHandle:n1,useLayoutEffect:n1,useMemo:n1,useReducer:n1,useRef:n1,useState:n1,useDebugValue:n1,useDeferredValue:n1,useTransition:n1,useMutableSource:n1,useOpaqueIdentifier:n1,unstable_isNewReconciler:!1},f0={readContext:oh,useCallback:function(e,t){return a1().memoizedState=[e,t===void 0?null:t],e},useContext:oh,useEffect:t0,useImperativeHandle:function(e,t,n){return n=n==null?null:n.concat([e]),_1(4,2,i0.bind(null,t,e),n)},useLayoutEffect:function(e,t){return _1(4,2,e,t)},useMemo:function(e,t){var n=a1();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=a1();return t=n===void 0?t:n(t),r.memoizedState=r.baseState=t,e=r.queue={pending:null,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},e=e.dispatch=u0.bind(null,Z,e),[r.memoizedState,e]},useRef:h1,useState:p1,useDebugValue:o0,useDeferredValue:function(e){var t=p1(e),n=t[0],r=t[1];return t0(function(){var t=m_.transition;m_.transition=1;try{r(e)}finally{m_.transition=t}},[e]),n},useTransition:function(){var e=p1(!1),t=e[0];return e=l0.bind(null,e[1]),h1(e),[e,t]},useMutableSource:function(e,t,n){var r=a1();return r.memoizedState={refs:{getSnapshot:t,setSnapshot:null},source:e,subscribe:n},d1(r,e,t,n)},useOpaqueIdentifier:function(){if(i_){var e=!1,t=function(e){return{$$typeof:ee,toString:e,valueOf:e}}(function(){throw e||(e=!0,n(`r:`+(ef++).toString(36))),Error(i(355))}),n=p1(t)[1];return!(Z.mode&2)&&(Z.flags|=516,m1(5,function(){n(`r:`+(ef++).toString(36))},void 0,null)),t}return t=`r:`+(ef++).toString(36),p1(t),t},unstable_isNewReconciler:!1},p0={readContext:oh,useCallback:s0,useContext:oh,useEffect:n0,useImperativeHandle:a0,useLayoutEffect:r0,useMemo:c0,useReducer:c1,useRef:g1,useState:function(){return c1(s1)},useDebugValue:o0,useDeferredValue:function(e){var t=c1(s1),n=t[0],r=t[1];return n0(function(){var t=m_.transition;m_.transition=1;try{r(e)}finally{m_.transition=t}},[e]),n},useTransition:function(){var e=c1(s1)[0];return[g1().current,e]},useMutableSource:f1,useOpaqueIdentifier:function(){return c1(s1)[0]},unstable_isNewReconciler:!1},m0={readContext:oh,useCallback:s0,useContext:oh,useEffect:n0,useImperativeHandle:a0,useLayoutEffect:r0,useMemo:c0,useReducer:l1,useRef:g1,useState:function(){return l1(s1)},useDebugValue:o0,useDeferredValue:function(e){var t=l1(s1),n=t[0],r=t[1];return n0(function(){var t=m_.transition;m_.transition=1;try{r(e)}finally{m_.transition=t}},[e]),n},useTransition:function(){var e=l1(s1)[0];return[g1().current,e]},useMutableSource:f1,useOpaqueIdentifier:function(){return l1(s1)[0]},unstable_isNewReconciler:!1},h0=S.ReactCurrentOwner,g0=!1;function _0(e,t,n,r){t.child=e===null?lg(t,null,n,r):cg(t,e.child,n,r)}function ev(e,t,n,r,i){n=n.render;var a=t.ref;return ah(t,i),r=i1(e,t,n,r,a,i),e!==null&&!g0?(t.updateQueue=e.updateQueue,t.flags&=-517,e.lanes&=~i,hv(e,t,i)):(t.flags|=1,_0(e,t,r,i),t.child)}function tv(e,t,n,r,i,a){if(e===null){var o=n.type;return typeof o==`function`&&!eb(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,nv(e,t,o,r,i,a)):(e=rb(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}return o=e.child,(i&a)===0&&(i=o.memoizedProps,n=n.compare,n=n===null?_l:n,n(i,r)&&e.ref===t.ref)?hv(e,t,a):(t.flags|=1,e=nb(o,r),e.ref=t.ref,e.return=t,t.child=e)}function nv(e,t,n,r,i,a){if(e!==null&&_l(e.memoizedProps,r)&&e.ref===t.ref){if(g0=!1,(a&i)!==0)e.flags&16384&&(g0=!0);else return t.lanes=e.lanes,hv(e,t,a)}return av(e,t,n,r,a)}function rv(e,t,n){var r=t.pendingProps,i=r.children,a=e===null?null:e.memoizedState;if(r.mode===`hidden`||r.mode===`unstable-defer-without-hiding`){if(!(t.mode&4))t.memoizedState={baseLanes:0},f3(t,n);else if(n&0x40000000)t.memoizedState={baseLanes:0},f3(t,a===null?n:a.baseLanes);else return e=a===null?n:a.baseLanes|n,t.lanes=t.childLanes=0x40000000,t.memoizedState={baseLanes:e},f3(t,e),null}else a===null?r=n:(r=a.baseLanes|n,t.memoizedState=null),f3(t,r);return _0(e,t,i,n),t.child}function iv(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=128)}function av(e,t,n,r,i){var a=ep(n)?_f:gf.current;return a=J(t,a),ah(t,i),n=i1(e,t,n,r,a,i),e!==null&&!g0?(t.updateQueue=e.updateQueue,t.flags&=-517,e.lanes&=~i,hv(e,t,i)):(t.flags|=1,_0(e,t,n,i),t.child)}function ov(e,t,n,r,i){if(ep(n)){var a=!0;ip(t)}else a=!1;if(ah(t,i),t.stateNode===null)e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2),tg(t,n,r),rg(t,n,r,i),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var c=o.context,l=n.contextType;typeof l==`object`&&l?l=oh(l):(l=ep(n)?_f:gf.current,l=J(t,l));var u=n.getDerivedStateFromProps,d=typeof u==`function`||typeof o.getSnapshotBeforeUpdate==`function`;d||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==r||c!==l)&&ng(t,o,r,l),sh=!1;var f=t.memoizedState;o.state=f,ph(t,r,o,i),c=t.memoizedState,s!==r||f!==c||q.current||sh?(typeof u==`function`&&(gh(t,n,u,r),c=t.memoizedState),(s=sh||eg(t,n,s,r,f,c,l))?(d||typeof o.UNSAFE_componentWillMount!=`function`&&typeof o.componentWillMount!=`function`||(typeof o.componentWillMount==`function`&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount==`function`&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount==`function`&&(t.flags|=4)):(typeof o.componentDidMount==`function`&&(t.flags|=4),t.memoizedProps=r,t.memoizedState=c),o.props=r,o.state=c,o.context=l,r=s):(typeof o.componentDidMount==`function`&&(t.flags|=4),r=!1)}else{o=t.stateNode,lh(e,t),s=t.memoizedProps,l=t.type===t.elementType?s:hm(t.type,s),o.props=l,d=t.pendingProps,f=o.context,typeof(c=n.contextType)==`object`&&c?c=oh(c):(c=ep(n)?_f:gf.current,c=J(t,c));var p=n.getDerivedStateFromProps;(u=typeof p==`function`||typeof o.getSnapshotBeforeUpdate==`function`)||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==d||f!==c)&&ng(t,o,r,c),sh=!1,f=t.memoizedState,o.state=f,ph(t,r,o,i);var m=t.memoizedState;s!==d||f!==m||q.current||sh?(typeof p==`function`&&(gh(t,n,p,r),m=t.memoizedState),(l=sh||eg(t,n,l,r,f,m,c))?(u||typeof o.UNSAFE_componentWillUpdate!=`function`&&typeof o.componentWillUpdate!=`function`||(typeof o.componentWillUpdate==`function`&&o.componentWillUpdate(r,m,c),typeof o.UNSAFE_componentWillUpdate==`function`&&o.UNSAFE_componentWillUpdate(r,m,c)),typeof o.componentDidUpdate==`function`&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate==`function`&&(t.flags|=256)):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=256),t.memoizedProps=r,t.memoizedState=m),o.props=r,o.state=m,o.context=c,r=l):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=256),r=!1)}return sv(e,t,n,r,a,i)}function sv(e,t,n,r,i,a){iv(e,t);var o=!!(t.flags&64);if(!r&&!o)return i&&ap(t,n,!1),hv(e,t,a);r=t.stateNode,h0.current=t;var s=o&&typeof n.getDerivedStateFromError!=`function`?null:r.render();return t.flags|=1,e!==null&&o?(t.child=cg(t,e.child,null,a),t.child=cg(t,null,s,a)):_0(e,t,s,a),t.memoizedState=r.state,i&&ap(t,n,!0),t.child}function cv(e){var t=e.stateNode;t.pendingContext?np(e,t.pendingContext,t.pendingContext!==t.context):t.context&&np(e,t.context,!1),hg(e,t.containerInfo)}var lv={dehydrated:null,retryLane:0};function uv(e,t,n){var r=t.pendingProps,i=X.current,a=!1,o;return(o=!!(t.flags&64))||(o=e!==null&&e.memoizedState===null?!1:!!(i&2)),o?(a=!0,t.flags&=-65):e!==null&&e.memoizedState===null||r.fallback===void 0||!0===r.unstable_avoidThisFallback||(i|=1),K(X,i&1),e===null?(r.fallback!==void 0&&s_(t),e=r.children,i=r.fallback,a?(e=dv(t,e,i,n),t.child.memoizedState={baseLanes:n},t.memoizedState=lv,e):typeof r.unstable_expectedLoadTime==`number`?(e=dv(t,e,i,n),t.child.memoizedState={baseLanes:n},t.memoizedState=lv,t.lanes=33554432,e):(n=ab({mode:`visible`,children:e},t.mode,n,null),n.return=t,t.child=n)):(e.memoizedState,a?(r=function(e,t,n,r,i){var a=t.mode,o=e.child;e=o.sibling;var s={mode:`hidden`,children:n};return!(a&2)&&t.child!==o?(n=t.child,n.childLanes=0,n.pendingProps=s,(o=n.lastEffect)===null?t.firstEffect=t.lastEffect=null:(t.firstEffect=n.firstEffect,t.lastEffect=o,o.nextEffect=null)):n=nb(o,s),e===null?(r=ib(r,a,i,null),r.flags|=2):r=nb(e,r),r.return=t,n.return=t,n.sibling=r,t.child=n,r}(e,t,r.children,r.fallback,n),a=t.child,i=e.child.memoizedState,a.memoizedState=i===null?{baseLanes:n}:{baseLanes:i.baseLanes|n},a.childLanes=e.childLanes&~n,t.memoizedState=lv,r):(n=function(e,t,n,r){var i=e.child;return e=i.sibling,n=nb(i,{mode:`visible`,children:n}),!(t.mode&2)&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(e.nextEffect=null,e.flags=8,t.firstEffect=t.lastEffect=e),t.child=n}(e,t,r.children,n),t.memoizedState=null,n))}function dv(e,t,n,r){var i=e.mode,a=e.child;return t={mode:`hidden`,children:t},!(i&2)&&a!==null?(a.childLanes=0,a.pendingProps=t):a=ab(t,i,0,null),n=ib(n,i,r,null),a.return=e,n.return=e,a.sibling=n,e.child=a,n}function fv(e,t){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),ih(e.return,t)}function pv(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,lastEffect:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.lastEffect=a)}function mv(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;if(_0(e,t,r.children,n),(r=X.current)&2)r=r&1|2,t.flags|=64;else{if(e!==null&&e.flags&64)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&fv(e,n);else if(e.tag===19)fv(e,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(K(X,r),!(t.mode&2))t.memoizedState=null;else switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)(e=n.alternate)!==null&&t_(e)===null&&(i=n),n=n.sibling;(n=i)===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),pv(t,!1,i,n,a,t.lastEffect);break;case`backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&t_(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}pv(t,!0,n,null,a,t.lastEffect);break;case`together`:pv(t,!1,null,null,void 0,t.lastEffect);break;default:t.memoizedState=null}return t.child}function hv(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),_2|=t.lanes,(n&t.childLanes)!==0){if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=nb(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=nb(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}return null}var gv=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},_v=function(e,t,r,i){var a=e.memoizedProps;if(a!==i){e=t.stateNode,mg(dg.current);var s=null;switch(r){case`input`:a=me(e,a),i=me(e,i),s=[];break;case`option`:a=nt(e,a),i=nt(e,i),s=[];break;case`select`:a=n({},a,{value:void 0}),i=n({},i,{value:void 0}),s=[];break;case`textarea`:a=it(e,a),i=it(e,i),s=[];break;default:typeof a.onClick!=`function`&&typeof i.onClick==`function`&&(e.onclick=cd)}en(r,i);var c;for(d in r=null,a)if(!i.hasOwnProperty(d)&&a.hasOwnProperty(d)&&a[d]!=null){if(d===`style`){var l=a[d];for(c in l)l.hasOwnProperty(c)&&(r||={},r[c]=``)}else d!==`dangerouslySetInnerHTML`&&d!==`children`&&d!==`suppressContentEditableWarning`&&d!==`suppressHydrationWarning`&&d!==`autoFocus`&&(o.hasOwnProperty(d)?s||=[]:(s||=[]).push(d,null))}for(d in i){var u=i[d];if(l=a?.[d],i.hasOwnProperty(d)&&u!==l&&(u!=null||l!=null)){if(d===`style`){if(l){for(c in l)!l.hasOwnProperty(c)||u&&u.hasOwnProperty(c)||(r||={},r[c]=``);for(c in u)u.hasOwnProperty(c)&&l[c]!==u[c]&&(r||={},r[c]=u[c])}else r||(s||=[]).push(d,r),r=u}else d===`dangerouslySetInnerHTML`?(u=u?u.__html:void 0,l=l?l.__html:void 0,u!=null&&l!==u&&(s||=[]).push(d,u)):d===`children`?typeof u!=`string`&&typeof u!=`number`||(s||=[]).push(d,``+u):d!==`suppressContentEditableWarning`&&d!==`suppressHydrationWarning`&&(o.hasOwnProperty(d)?(u!=null&&d===`onScroll`&&W(`scroll`,e),s||l===u||(s=[])):typeof u==`object`&&u&&u.$$typeof===ee?u.toString():(s||=[]).push(d,u))}}r&&(s||=[]).push(`style`,r);var d=s;(t.updateQueue=d)&&(t.flags|=4)}},ey=function(e,t,n,r){n!==r&&(t.flags|=4)};function ty(e,t){if(!i_)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ny(e,t,r){var a=t.pendingProps;switch(t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return null;case 1:return ep(t.type)&&tp(),null;case 3:return gg(),G(q),G(gf),f_(),(a=t.stateNode).pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(l_(t)?t.flags|=4:a.hydrate||(t.flags|=256)),null;case 5:e_(t);var s=mg(pg.current);if(r=t.type,e!==null&&t.stateNode!=null)_v(e,t,r,a,s),e.ref!==t.ref&&(t.flags|=128);else{if(!a){if(t.stateNode===null)throw Error(i(166));return null}if(e=mg(dg.current),l_(t)){a=t.stateNode,r=t.type;var c=t.memoizedProps;switch(a[nf]=t,a[rf]=c,r){case`dialog`:W(`cancel`,a),W(`close`,a);break;case`iframe`:case`object`:case`embed`:W(`load`,a);break;case`video`:case`audio`:for(e=0;e<pu.length;e++)W(pu[e],a);break;case`source`:W(`error`,a);break;case`img`:case`image`:case`link`:W(`error`,a),W(`load`,a);break;case`details`:W(`toggle`,a);break;case`input`:he(a,c),W(`invalid`,a);break;case`select`:a._wrapperState={wasMultiple:!!c.multiple},W(`invalid`,a);break;case`textarea`:at(a,c),W(`invalid`,a)}for(var l in en(r,c),e=null,c)c.hasOwnProperty(l)&&(s=c[l],l===`children`?typeof s==`string`?a.textContent!==s&&(e=[`children`,s]):typeof s==`number`&&a.textContent!==``+s&&(e=[`children`,``+s]):o.hasOwnProperty(l)&&s!=null&&l===`onScroll`&&W(`scroll`,a));switch(r){case`input`:de(a),et(a,c,!0);break;case`textarea`:de(a),st(a);break;case`select`:case`option`:break;default:typeof c.onClick==`function`&&(a.onclick=cd)}a=e,t.updateQueue=a,a!==null&&(t.flags|=4)}else{switch(l=s.nodeType===9?s:s.ownerDocument,e===ct.html&&(e=lt(r)),e===ct.html?r===`script`?(e=l.createElement(`div`),e.innerHTML=`<script><\/script>`,e=e.removeChild(e.firstChild)):typeof a.is==`string`?e=l.createElement(r,{is:a.is}):(e=l.createElement(r),r===`select`&&(l=e,a.multiple?l.multiple=!0:a.size&&(l.size=a.size))):e=l.createElementNS(e,r),e[nf]=t,e[rf]=a,gv(e,t,!1,!1),t.stateNode=e,l=tn(r,a),r){case`dialog`:W(`cancel`,e),W(`close`,e),s=a;break;case`iframe`:case`object`:case`embed`:W(`load`,e),s=a;break;case`video`:case`audio`:for(s=0;s<pu.length;s++)W(pu[s],e);s=a;break;case`source`:W(`error`,e),s=a;break;case`img`:case`image`:case`link`:W(`error`,e),W(`load`,e),s=a;break;case`details`:W(`toggle`,e),s=a;break;case`input`:he(e,a),s=me(e,a),W(`invalid`,e);break;case`option`:s=nt(e,a);break;case`select`:e._wrapperState={wasMultiple:!!a.multiple},s=n({},a,{value:void 0}),W(`invalid`,e);break;case`textarea`:at(e,a),s=it(e,a),W(`invalid`,e);break;default:s=a}en(r,s);var u=s;for(c in u)if(u.hasOwnProperty(c)){var d=u[c];c===`style`?gt(e,d):c===`dangerouslySetInnerHTML`?(d=d?d.__html:void 0)!=null&&ft(e,d):c===`children`?typeof d==`string`?(r!==`textarea`||d!==``)&&pt(e,d):typeof d==`number`&&pt(e,``+d):c!==`suppressContentEditableWarning`&&c!==`suppressHydrationWarning`&&c!==`autoFocus`&&(o.hasOwnProperty(c)?d!=null&&c===`onScroll`&&W(`scroll`,e):d!=null&&x(e,c,d,l))}switch(r){case`input`:de(e),et(e,a,!1);break;case`textarea`:de(e),st(e);break;case`option`:a.value!=null&&e.setAttribute(`value`,``+le(a.value));break;case`select`:e.multiple=!!a.multiple,(c=a.value)==null?a.defaultValue!=null&&rt(e,!!a.multiple,a.defaultValue,!0):rt(e,!!a.multiple,c,!1);break;default:typeof s.onClick==`function`&&(e.onclick=cd)}dd(r,a)&&(t.flags|=4)}t.ref!==null&&(t.flags|=128)}return null;case 6:if(e&&t.stateNode!=null)ey(e,t,e.memoizedProps,a);else{if(typeof a!=`string`&&t.stateNode===null)throw Error(i(166));r=mg(pg.current),mg(dg.current),l_(t)?(a=t.stateNode,r=t.memoizedProps,a[nf]=t,a.nodeValue!==r&&(t.flags|=4)):(a=(r.nodeType===9?r:r.ownerDocument).createTextNode(a),a[nf]=t,t.stateNode=a)}return null;case 13:return G(X),a=t.memoizedState,t.flags&64?(t.lanes=r,t):(a=a!==null,r=!1,e===null?t.memoizedProps.fallback!==void 0&&l_(t):r=e.memoizedState!==null,a&&!r&&t.mode&2&&(e===null&&!0!==t.memoizedProps.unstable_avoidThisFallback||X.current&1?m2===0&&(m2=3):((m2===0||m2===3)&&(m2=4),l2===null||!(_2&0x7ffffff)&&!(e4&0x7ffffff)||u3(l2,d2))),(a||r)&&(t.flags|=4),null);case 4:return gg(),e===null&&ed(t.stateNode.containerInfo),null;case 10:return rh(t),null;case 17:return ep(t.type)&&tp(),null;case 19:if(G(X),(a=t.memoizedState)===null)return null;if(c=!!(t.flags&64),(l=a.rendering)===null){if(c)ty(a,!1);else{if(m2!==0||e!==null&&e.flags&64)for(e=t.child;e!==null;){if((l=t_(e))!==null){for(t.flags|=64,ty(a,!1),(c=l.updateQueue)!==null&&(t.updateQueue=c,t.flags|=4),a.lastEffect===null&&(t.firstEffect=null),t.lastEffect=a.lastEffect,a=r,r=t.child;r!==null;)c=r,e=a,c.flags&=2,c.nextEffect=null,c.firstEffect=null,c.lastEffect=null,(l=c.alternate)===null?(c.childLanes=0,c.lanes=e,c.child=null,c.memoizedProps=null,c.memoizedState=null,c.updateQueue=null,c.dependencies=null,c.stateNode=null):(c.childLanes=l.childLanes,c.lanes=l.lanes,c.child=l.child,c.memoizedProps=l.memoizedProps,c.memoizedState=l.memoizedState,c.updateQueue=l.updateQueue,c.type=l.type,e=l.dependencies,c.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return K(X,X.current&1|2),t.child}e=e.sibling}a.tail!==null&&Y()>i4&&(t.flags|=64,c=!0,ty(a,!1),t.lanes=33554432)}}else{if(!c){if((e=t_(l))!==null){if(t.flags|=64,c=!0,(r=e.updateQueue)!==null&&(t.updateQueue=r,t.flags|=4),ty(a,!0),a.tail===null&&a.tailMode===`hidden`&&!l.alternate&&!i_)return(t=t.lastEffect=a.lastEffect)!==null&&(t.nextEffect=null),null}else 2*Y()-a.renderingStartTime>i4&&r!==0x40000000&&(t.flags|=64,c=!0,ty(a,!1),t.lanes=33554432)}a.isBackwards?(l.sibling=t.child,t.child=l):((r=a.last)===null?t.child=l:r.sibling=l,a.last=l)}return a.tail===null?null:(r=a.tail,a.rendering=r,a.tail=r.sibling,a.lastEffect=t.lastEffect,a.renderingStartTime=Y(),r.sibling=null,t=X.current,K(X,c?t&1|2:t&1),r);case 23:case 24:return p3(),e!==null&&e.memoizedState!==null!=(t.memoizedState!==null)&&a.mode!==`unstable-defer-without-hiding`&&(t.flags|=4),null}throw Error(i(156,t.tag))}function ry(e){switch(e.tag){case 1:ep(e.type)&&tp();var t=e.flags;return t&4096?(e.flags=t&-4097|64,e):null;case 3:if(gg(),G(q),G(gf),f_(),(t=e.flags)&64)throw Error(i(285));return e.flags=t&-4097|64,e;case 5:return e_(e),null;case 13:return G(X),(t=e.flags)&4096?(e.flags=t&-4097|64,e):null;case 19:return G(X),null;case 4:return gg(),null;case 10:return rh(e),null;case 23:case 24:return p3(),null;default:return null}}function iy(e,t){try{var n=``,r=t;do n+=se(r),r=r.return;while(r);var i=n}catch(e){i=`
Error generating stack: `+e.message+`
`+e.stack}return{value:e,source:t,stack:i}}function ay(e,t){try{console.error(t.value)}catch(e){setTimeout(function(){throw e})}}var oy=typeof WeakMap==`function`?WeakMap:Map;function sy(e,t,n){n=uh(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){o4||(o4=!0,s4=r),ay(e,t)},n}function cy(e,t,n){n=uh(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r==`function`){var i=t.value;n.payload=function(){return ay(e,t),r(i)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch==`function`&&(n.callback=function(){typeof r!=`function`&&(c4===null?c4=new Set([this]):c4.add(this),ay(e,t));var n=t.stack;this.componentDidCatch(t.value,{componentStack:n===null?``:n})}),n}var ly=typeof WeakSet==`function`?WeakSet:Set;function uy(e){var t=e.ref;if(t!==null){if(typeof t==`function`)try{t(null)}catch(t){f6(e,t)}else t.current=null}}function dy(e,t){switch(t.tag){case 0:case 11:case 15:case 22:return;case 1:if(t.flags&256&&e!==null){var n=e.memoizedProps,r=e.memoizedState;e=t.stateNode,t=e.getSnapshotBeforeUpdate(t.elementType===t.type?n:hm(t.type,n),r),e.__reactInternalSnapshotBeforeUpdate=t}return;case 3:t.flags&256&&hd(t.stateNode.containerInfo);return;case 5:case 6:case 4:case 17:return}throw Error(i(163))}function fy(e,t,n){switch(n.tag){case 0:case 11:case 15:case 22:if(t=n.updateQueue,(t=t===null?null:t.lastEffect)!==null){e=t=t.next;do{if((e.tag&3)==3){var r=e.create;e.destroy=r()}e=e.next}while(e!==t)}if(t=n.updateQueue,(t=t===null?null:t.lastEffect)!==null){e=t=t.next;do{var a=e;r=a.next,(a=a.tag)&4&&a&1&&(l6(n,e),c6(n,e)),e=r}while(e!==t)}return;case 1:e=n.stateNode,n.flags&4&&(t===null?e.componentDidMount():(r=n.elementType===n.type?t.memoizedProps:hm(n.type,t.memoizedProps),e.componentDidUpdate(r,t.memoizedState,e.__reactInternalSnapshotBeforeUpdate))),(t=n.updateQueue)!==null&&mh(n,t,e);return;case 3:if((t=n.updateQueue)!==null){if(e=null,n.child!==null)switch(n.child.tag){case 5:case 1:e=n.child.stateNode}mh(n,t,e)}return;case 5:e=n.stateNode,t===null&&n.flags&4&&dd(n.type,n.memoizedProps)&&e.focus();return;case 6:case 4:case 12:return;case 13:n.memoizedState===null&&(n=n.alternate)!==null&&(n=n.memoizedState)!==null&&(n=n.dehydrated)!==null&&hi(n);return;case 19:case 17:case 20:case 21:case 23:case 24:return}throw Error(i(163))}function py(e,t){for(var n=e;;){if(n.tag===5){var r=n.stateNode;if(t)typeof(r=r.style).setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`;else{r=n.stateNode;var i=n.memoizedProps.style;i=i!=null&&i.hasOwnProperty(`display`)?i.display:null,r.style.display=ht(`display`,i)}}else if(n.tag===6)n.stateNode.nodeValue=t?``:n.memoizedProps;else if((n.tag!==23&&n.tag!==24||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}}function my(e,t){if(sp&&typeof sp.onCommitFiberUnmount==`function`)try{sp.onCommitFiberUnmount(op,t)}catch{}switch(t.tag){case 0:case 11:case 14:case 15:case 22:if((e=t.updateQueue)!==null&&(e=e.lastEffect)!==null){var n=e=e.next;do{var r=n,i=r.destroy;if(r=r.tag,i!==void 0){if(r&4)l6(t,n);else{r=t;try{i()}catch(e){f6(r,e)}}}n=n.next}while(n!==e)}break;case 1:if(uy(t),typeof(e=t.stateNode).componentWillUnmount==`function`)try{e.props=t.memoizedProps,e.state=t.memoizedState,e.componentWillUnmount()}catch(e){f6(t,e)}break;case 5:uy(t);break;case 4:n2(e,t)}}function hy(e){e.alternate=null,e.child=null,e.dependencies=null,e.firstEffect=null,e.lastEffect=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.return=null,e.updateQueue=null}function gy(e){return e.tag===5||e.tag===3||e.tag===4}function _y(e){e:{for(var t=e.return;t!==null;){if(gy(t))break e;t=t.return}throw Error(i(160))}var n=t;switch(t=n.stateNode,n.tag){case 5:var r=!1;break;case 3:case 4:t=t.containerInfo,r=!0;break;default:throw Error(i(161))}n.flags&16&&(pt(t,``),n.flags&=-17);e:t:for(n=e;;){for(;n.sibling===null;){if(n.return===null||gy(n.return)){n=null;break e}n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue t;n.child.return=n,n=n.child}if(!(n.flags&2)){n=n.stateNode;break}}r?e2(e,n,t):t2(e,n,t)}function e2(e,t,n){var r=e.tag,i=r===5||r===6;if(i)e=i?e.stateNode:e.stateNode.instance,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode).insertBefore(e,n):(t=n).appendChild(e),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=cd));else if(r!==4&&(e=e.child)!==null)for(e2(e,t,n),e=e.sibling;e!==null;)e2(e,t,n),e=e.sibling}function t2(e,t,n){var r=e.tag,i=r===5||r===6;if(i)e=i?e.stateNode:e.stateNode.instance,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child)!==null)for(t2(e,t,n),e=e.sibling;e!==null;)t2(e,t,n),e=e.sibling}function n2(e,t){for(var n=t,r=!1,a,o;;){if(!r){r=n.return;e:for(;;){if(r===null)throw Error(i(160));switch(a=r.stateNode,r.tag){case 5:o=!1;break e;case 3:case 4:a=a.containerInfo,o=!0;break e}r=r.return}r=!0}if(n.tag===5||n.tag===6){e:for(var s=e,c=n,l=c;;)if(my(s,l),l.child!==null&&l.tag!==4)l.child.return=l,l=l.child;else{if(l===c)break;for(;l.sibling===null;){if(l.return===null||l.return===c)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}o?(s=a,c=n.stateNode,s.nodeType===8?s.parentNode.removeChild(c):s.removeChild(c)):a.removeChild(n.stateNode)}else if(n.tag===4){if(n.child!==null){a=n.stateNode.containerInfo,o=!0,n.child.return=n,n=n.child;continue}}else if(my(e,n),n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;(n=n.return).tag===4&&(r=!1)}n.sibling.return=n.return,n=n.sibling}}function r2(e,t){switch(t.tag){case 0:case 11:case 14:case 15:case 22:var n=t.updateQueue;if((n=n===null?null:n.lastEffect)!==null){var r=n=n.next;do(r.tag&3)==3&&(e=r.destroy,r.destroy=void 0,e!==void 0&&e()),r=r.next;while(r!==n)}return;case 1:return;case 5:if((n=t.stateNode)!=null){r=t.memoizedProps;var a=e===null?r:e.memoizedProps;e=t.type;var o=t.updateQueue;if(t.updateQueue=null,o!==null){for(n[rf]=r,e===`input`&&r.type===`radio`&&r.name!=null&&ge(n,r),tn(e,a),t=tn(e,r),a=0;a<o.length;a+=2){var s=o[a],c=o[a+1];s===`style`?gt(n,c):s===`dangerouslySetInnerHTML`?ft(n,c):s===`children`?pt(n,c):x(n,s,c,t)}switch(e){case`input`:_e(n,r);break;case`textarea`:ot(n,r);break;case`select`:e=n._wrapperState.wasMultiple,n._wrapperState.wasMultiple=!!r.multiple,(o=r.value)==null?e!==!!r.multiple&&(r.defaultValue==null?rt(n,!!r.multiple,r.multiple?[]:``,!1):rt(n,!!r.multiple,r.defaultValue,!0)):rt(n,!!r.multiple,o,!1)}}}return;case 6:if(t.stateNode===null)throw Error(i(162));t.stateNode.nodeValue=t.memoizedProps;return;case 3:(n=t.stateNode).hydrate&&(n.hydrate=!1,hi(n.containerInfo));return;case 12:return;case 13:t.memoizedState!==null&&(r4=Y(),py(t.child,!0)),i2(t);return;case 19:i2(t);return;case 17:return;case 23:case 24:py(t,t.memoizedState!==null);return}throw Error(i(163))}function i2(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new ly),t.forEach(function(t){var r=m6.bind(null,e,t);n.has(t)||(n.add(t),t.then(r,r))})}}function a2(e,t){return e!==null&&((e=e.memoizedState)===null||e.dehydrated!==null)&&(t=t.memoizedState)!==null&&t.dehydrated===null}var o2=Math.ceil,s2=S.ReactCurrentDispatcher,c2=S.ReactCurrentOwner,Q=0,l2=null,u2=null,d2=0,f2=0,p2=mf(0),m2=0,h2=null,g2=0,_2=0,e4=0,t4=0,n4=null,r4=0,i4=1/0;function a4(){i4=Y()+500}var $=null,o4=!1,s4=null,c4=null,l4=!1,u4=null,d4=90,f4=[],p4=[],m4=null,h4=0,g4=null,_4=-1,e3=0,t3=0,n3=null,r3=!1;function i3(){return Q&48?Y():_4===-1?_4=Y():_4}function a3(e){if(!((e=e.mode)&2))return 1;if(!(e&4))return cm()===99?1:2;if(e3===0&&(e3=g2),mm.transition!==0){t3!==0&&(t3=n4===null?0:n4.pendingLanes),e=e3;var t=4186112&~t3;return(t&=-t)===0&&(e=4186112&~e,(t=e&-e)===0&&(t=8192)),t}return e=cm(),Q&4&&e===98?e=ma(12,e3):(e=function(e){switch(e){case 99:return 15;case 98:return 10;case 97:case 96:return 8;case 95:return 2;default:return 0}}(e),e=ma(e,e3)),e}function o3(e,t,n){if(50<h4)throw h4=0,g4=null,Error(i(185));if((e=s3(e,t))===null)return null;_a(e,t,n),e===l2&&(e4|=t,m2===4&&u3(e,d2));var r=cm();t===1?Q&8&&!(Q&48)?d3(e):(c3(e,n),Q===0&&(a4(),fm())):(!(Q&4)||r!==98&&r!==99||(m4===null?m4=new Set([e]):m4.add(e)),c3(e,n)),n4=e}function s3(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,(n=e.alternate)!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}function c3(e,t){for(var n=e.callbackNode,r=e.suspendedLanes,a=e.pingedLanes,o=e.expirationTimes,s=e.pendingLanes;0<s;){var c=31-eo(s),l=1<<c,u=o[c];if(u===-1){if((l&r)===0||(l&a)!==0){u=t,da(l);var d=V;o[c]=10<=d?u+250:6<=d?u+5e3:-1}}else u<=t&&(e.expiredLanes|=l);s&=~l}if(r=fa(e,e===l2?d2:0),t=V,r===0)n!==null&&(n!==nm&&up(n),e.callbackNode=null,e.callbackPriority=0);else{if(n!==null){if(e.callbackPriority===t)return;n!==nm&&up(n)}t===15?(n=d3.bind(null,e),im===null?(im=[n],am=lp(hp,pm)):im.push(n),n=nm):t===14?n=dm(99,d3.bind(null,e)):(n=function(e){switch(e){case 15:case 14:return 99;case 13:case 12:case 11:case 10:return 98;case 9:case 8:case 7:case 6:case 4:case 5:return 97;case 3:case 2:case 1:return 95;case 0:return 90;default:throw Error(i(358,e))}}(t),n=dm(n,l3.bind(null,e))),e.callbackPriority=t,e.callbackNode=n}}function l3(e){if(_4=-1,t3=e3=0,Q&48)throw Error(i(327));var t=e.callbackNode;if(s6()&&e.callbackNode!==t)return null;var n=fa(e,e===l2?d2:0);if(n===0)return null;var r=n,a=Q;Q|=16;var o=g3();(l2!==e||d2!==r)&&(a4(),m3(e,r));do try{t6();break}catch(t){h3(e,t)}while(1);if(nh(),s2.current=o,Q=a,u2===null?(l2=null,d2=0,r=m2):r=0,(g2&e4)!==0)m3(e,0);else if(r!==0){if(r===2&&(Q|=64,e.hydrate&&(e.hydrate=!1,hd(e.containerInfo)),(n=pa(e))!==0&&(r=_3(e,n))),r===1)throw t=h2,m3(e,0),u3(e,n),c3(e,Y()),t;switch(e.finishedWork=e.current.alternate,e.finishedLanes=n,r){case 0:case 1:throw Error(i(345));case 2:i6(e);break;case 3:if(u3(e,n),(n&62914560)===n&&(r=r4+500-Y(),10<r)){if(fa(e,0)!==0)break;if(((a=e.suspendedLanes)&n)!==n){i3(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=pd(i6.bind(null,e),r);break}i6(e);break;case 4:if(u3(e,n),(n&4186112)===n)break;for(r=e.eventTimes,a=-1;0<n;){var s=31-eo(n);o=1<<s,(s=r[s])>a&&(a=s),n&=~o}if(n=a,n=Y()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*o2(n/1960))-n,10<n){e.timeoutHandle=pd(i6.bind(null,e),n);break}i6(e);break;case 5:i6(e);break;default:throw Error(i(329))}}return c3(e,Y()),e.callbackNode===t?l3.bind(null,e):null}function u3(e,t){for(t&=~t4,t&=~e4,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-eo(t),r=1<<n;e[n]=-1,t&=~r}}function d3(e){if(Q&48)throw Error(i(327));if(s6(),e===l2&&(e.expiredLanes&d2)!==0){var t=d2,n=_3(e,t);(g2&e4)!==0&&(t=fa(e,t),n=_3(e,t))}else t=fa(e,0),n=_3(e,t);if(e.tag!==0&&n===2&&(Q|=64,e.hydrate&&(e.hydrate=!1,hd(e.containerInfo)),(t=pa(e))!==0&&(n=_3(e,t))),n===1)throw n=h2,m3(e,0),u3(e,t),c3(e,Y()),n;return e.finishedWork=e.current.alternate,e.finishedLanes=t,i6(e),c3(e,Y()),null}function f3(e,t){K(p2,f2),f2|=t,g2|=t}function p3(){f2=p2.current,G(p2)}function m3(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,md(n)),u2!==null)for(n=u2.return;n!==null;){var r=n;switch(r.tag){case 1:(r=r.type.childContextTypes)!=null&&tp();break;case 3:gg(),G(q),G(gf),f_();break;case 5:e_(r);break;case 4:gg();break;case 13:case 19:G(X);break;case 10:rh(r);break;case 23:case 24:p3()}n=n.return}l2=e,u2=nb(e.current,null),d2=f2=g2=t,m2=0,h2=null,t4=e4=_2=0}function h3(e,t){do{var n=u2;try{if(nh(),p_.current=d0,e1){for(var r=Z.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}e1=!1}if(h_=0,__=g_=Z=null,t1=!1,c2.current=null,n===null||n.return===null){m2=1,h2=t,u2=null;break}e:{var a=e,o=n.return,s=n,c=t;if(t=d2,s.flags|=2048,s.firstEffect=s.lastEffect=null,typeof c==`object`&&c&&typeof c.then==`function`){var l=c;if(!(s.mode&2)){var u=s.alternate;u?(s.updateQueue=u.updateQueue,s.memoizedState=u.memoizedState,s.lanes=u.lanes):(s.updateQueue=null,s.memoizedState=null)}var d=!!(X.current&1),f=o;do{var p;if(p=f.tag===13){var m=f.memoizedState;if(m!==null)p=m.dehydrated!==null;else{var h=f.memoizedProps;p=h.fallback===void 0?!1:!0!==h.unstable_avoidThisFallback||!d}}if(p){var g=f.updateQueue;if(g===null){var _=new Set;_.add(l),f.updateQueue=_}else g.add(l);if(!(f.mode&2)){if(f.flags|=64,s.flags|=16384,s.flags&=-2981,s.tag===1){if(s.alternate===null)s.tag=17;else{var v=uh(-1,1);v.tag=2,dh(s,v)}}s.lanes|=1;break e}c=void 0,s=t;var y=a.pingCache;if(y===null?(y=a.pingCache=new oy,c=new Set,y.set(l,c)):(c=y.get(l))===void 0&&(c=new Set,y.set(l,c)),!c.has(s)){c.add(s);var b=p6.bind(null,a,l,s);l.then(b,b)}f.flags|=4096,f.lanes=t;break e}f=f.return}while(f!==null);c=Error((ce(s.type)||`A React component`)+` suspended while rendering, but no fallback UI was specified.

Add a <Suspense fallback=...> component higher in the tree to provide a loading indicator or placeholder to display.`)}m2!==5&&(m2=2),c=iy(c,s),f=o;do{switch(f.tag){case 3:a=c,f.flags|=4096,t&=-t,f.lanes|=t;var x=sy(f,a,t);fh(f,x);break e;case 1:a=c;var S=f.type,C=f.stateNode;if(!(f.flags&64)&&(typeof S.getDerivedStateFromError==`function`||C!==null&&typeof C.componentDidCatch==`function`&&(c4===null||!c4.has(C)))){f.flags|=4096,t&=-t,f.lanes|=t;var w=cy(f,a,t);fh(f,w);break e}}f=f.return}while(f!==null)}r6(n)}catch(e){t=e,u2===n&&n!==null&&(u2=n=n.return);continue}break}while(1)}function g3(){var e=s2.current;return s2.current=d0,e===null?d0:e}function _3(e,t){var n=Q;Q|=16;var r=g3();l2===e&&d2===t||m3(e,t);do try{e6();break}catch(t){h3(e,t)}while(1);if(nh(),Q=n,s2.current=r,u2!==null)throw Error(i(261));return l2=null,d2=0,m2}function e6(){for(;u2!==null;)n6(u2)}function t6(){for(;u2!==null&&!dp();)n6(u2)}function n6(e){var t=h6(e.alternate,e,f2);e.memoizedProps=e.pendingProps,t===null?r6(e):u2=t,c2.current=null}function r6(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&2048){if((n=ry(t))!==null){n.flags&=2047,u2=n;return}e!==null&&(e.firstEffect=e.lastEffect=null,e.flags|=2048)}else{if((n=ny(n,t,f2))!==null){u2=n;return}if((n=t).tag!==24&&n.tag!==23||n.memoizedState===null||f2&0x40000000||!(n.mode&4)){for(var r=0,i=n.child;i!==null;)r|=i.lanes|i.childLanes,i=i.sibling;n.childLanes=r}e!==null&&!(e.flags&2048)&&(e.firstEffect===null&&(e.firstEffect=t.firstEffect),t.lastEffect!==null&&(e.lastEffect!==null&&(e.lastEffect.nextEffect=t.firstEffect),e.lastEffect=t.lastEffect),1<t.flags&&(e.lastEffect===null?e.firstEffect=t:e.lastEffect.nextEffect=t,e.lastEffect=t))}if((t=t.sibling)!==null){u2=t;return}u2=t=e}while(t!==null);m2===0&&(m2=5)}function i6(e){var t=cm();return um(99,a6.bind(null,e,t)),null}function a6(e,t){do s6();while(u4!==null);if(Q&48)throw Error(i(327));var n=e.finishedWork;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(i(177));e.callbackNode=null;var r=n.lanes|n.childLanes,a=r,o=e.pendingLanes&~a;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=a,e.mutableReadLanes&=a,e.entangledLanes&=a,a=e.entanglements;for(var s=e.eventTimes,c=e.expirationTimes;0<o;){var l=31-eo(o),u=1<<l;a[l]=0,s[l]=-1,c[l]=-1,o&=~u}if(m4!==null&&!(r&24)&&m4.has(e)&&m4.delete(e),e===l2&&(u2=l2=null,d2=0),1<n.flags?n.lastEffect===null?r=n:(n.lastEffect.nextEffect=n,r=n.firstEffect):r=n.firstEffect,r!==null){if(a=Q,Q|=32,c2.current=null,ld=ao,s=ru(),iu(s)){if(`selectionStart`in s)c={start:s.selectionStart,end:s.selectionEnd};else e:if(c=(c=s.ownerDocument)&&c.defaultView||window,(u=c.getSelection&&c.getSelection())&&u.rangeCount!==0){c=u.anchorNode,o=u.anchorOffset,l=u.focusNode,u=u.focusOffset;try{c.nodeType,l.nodeType}catch{c=null;break e}var d=0,f=-1,p=-1,m=0,h=0,g=s,_=null;t:for(;;){for(var v;g!==c||o!==0&&g.nodeType!==3||(f=d+o),g!==l||u!==0&&g.nodeType!==3||(p=d+u),g.nodeType===3&&(d+=g.nodeValue.length),(v=g.firstChild)!==null;)_=g,g=v;for(;;){if(g===s)break t;if(_===c&&++m===o&&(f=d),_===l&&++h===u&&(p=d),(v=g.nextSibling)!==null)break;g=_,_=g.parentNode}g=v}c=f===-1||p===-1?null:{start:f,end:p}}else c=null;c||={start:0,end:0}}else c=null;ud={focusedElem:s,selectionRange:c},ao=!1,n3=null,r3=!1,$=r;do try{o6()}catch(e){if($===null)throw Error(i(330));f6($,e),$=$.nextEffect}while($!==null);n3=null,$=r;do try{for(s=e;$!==null;){var y=$.flags;if(y&16&&pt($.stateNode,``),y&128){var b=$.alternate;if(b!==null){var x=b.ref;x!==null&&(typeof x==`function`?x(null):x.current=null)}}switch(y&1038){case 2:_y($),$.flags&=-3;break;case 6:_y($),$.flags&=-3,r2($.alternate,$);break;case 1024:$.flags&=-1025;break;case 1028:$.flags&=-1025,r2($.alternate,$);break;case 4:r2($.alternate,$);break;case 8:c=$,n2(s,c);var S=c.alternate;hy(c),S!==null&&hy(S)}$=$.nextEffect}}catch(e){if($===null)throw Error(i(330));f6($,e),$=$.nextEffect}while($!==null);if(x=ud,b=ru(),y=x.focusedElem,s=x.selectionRange,b!==y&&y&&y.ownerDocument&&nu(y.ownerDocument.documentElement,y)){for(s!==null&&iu(y)&&(b=s.start,(x=s.end)===void 0&&(x=b),(`selectionStart`in y)?(y.selectionStart=b,y.selectionEnd=Math.min(x,y.value.length)):(x=(b=y.ownerDocument||document)&&b.defaultView||window).getSelection&&(x=x.getSelection(),c=y.textContent.length,S=Math.min(s.start,c),s=s.end===void 0?S:Math.min(s.end,c),!x.extend&&S>s&&(c=s,s=S,S=c),c=tu(y,S),o=tu(y,s),c&&o&&(x.rangeCount!==1||x.anchorNode!==c.node||x.anchorOffset!==c.offset||x.focusNode!==o.node||x.focusOffset!==o.offset)&&((b=b.createRange()).setStart(c.node,c.offset),x.removeAllRanges(),S>s?(x.addRange(b),x.extend(o.node,o.offset)):(b.setEnd(o.node,o.offset),x.addRange(b))))),b=[],x=y;x=x.parentNode;)x.nodeType===1&&b.push({element:x,left:x.scrollLeft,top:x.scrollTop});for(typeof y.focus==`function`&&y.focus(),y=0;y<b.length;y++)x=b[y],x.element.scrollLeft=x.left,x.element.scrollTop=x.top}ao=!!ld,ud=ld=null,e.current=n,$=r;do try{for(y=e;$!==null;){var C=$.flags;if(C&36&&fy(y,$.alternate,$),C&128){b=void 0;var w=$.ref;if(w!==null){var T=$.stateNode;$.tag,b=T,typeof w==`function`?w(b):w.current=b}}$=$.nextEffect}}catch(e){if($===null)throw Error(i(330));f6($,e),$=$.nextEffect}while($!==null);$=null,rm(),Q=a}else e.current=n;if(l4)l4=!1,u4=e,d4=t;else for($=r;$!==null;)t=$.nextEffect,$.nextEffect=null,$.flags&8&&(C=$,C.sibling=null,C.stateNode=null),$=t;if((r=e.pendingLanes)===0&&(c4=null),r===1?e===g4?h4++:(h4=0,g4=e):h4=0,n=n.stateNode,sp&&typeof sp.onCommitFiberRoot==`function`)try{sp.onCommitFiberRoot(op,n,void 0,(n.current.flags&64)==64)}catch{}if(c3(e,Y()),o4)throw o4=!1,e=s4,s4=null,e;return Q&8||fm(),null}function o6(){for(;$!==null;){var e=$.alternate;r3||n3===null||($.flags&8?dr($,n3)&&(r3=!0):$.tag===13&&a2(e,$)&&dr($,n3)&&(r3=!0));var t=$.flags;t&256&&dy(e,$),!(t&512)||l4||(l4=!0,dm(97,function(){return s6(),null})),$=$.nextEffect}}function s6(){if(d4!==90){var e=97<d4?97:d4;return d4=90,um(e,u6)}return!1}function c6(e,t){f4.push(t,e),l4||(l4=!0,dm(97,function(){return s6(),null}))}function l6(e,t){p4.push(t,e),l4||(l4=!0,dm(97,function(){return s6(),null}))}function u6(){if(u4===null)return!1;var e=u4;if(u4=null,Q&48)throw Error(i(331));var t=Q;Q|=32;var n=p4;p4=[];for(var r=0;r<n.length;r+=2){var a=n[r],o=n[r+1],s=a.destroy;if(a.destroy=void 0,typeof s==`function`)try{s()}catch(e){if(o===null)throw Error(i(330));f6(o,e)}}for(n=f4,f4=[],r=0;r<n.length;r+=2){a=n[r],o=n[r+1];try{var c=a.create;a.destroy=c()}catch(e){if(o===null)throw Error(i(330));f6(o,e)}}for(c=e.current.firstEffect;c!==null;)e=c.nextEffect,c.nextEffect=null,c.flags&8&&(c.sibling=null,c.stateNode=null),c=e;return Q=t,fm(),!0}function d6(e,t,n){t=iy(n,t),t=sy(e,t,1),dh(e,t),t=i3(),(e=s3(e,1))!==null&&(_a(e,1,t),c3(e,t))}function f6(e,t){if(e.tag===3)d6(e,e,t);else for(var n=e.return;n!==null;){if(n.tag===3){d6(n,e,t);break}if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(c4===null||!c4.has(r))){e=iy(t,e);var i=cy(n,e,1);if(dh(n,i),i=i3(),(n=s3(n,1))!==null)_a(n,1,i),c3(n,i);else if(typeof r.componentDidCatch==`function`&&(c4===null||!c4.has(r)))try{r.componentDidCatch(t,e)}catch{}break}}n=n.return}}function p6(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=i3(),e.pingedLanes|=e.suspendedLanes&n,l2===e&&(d2&n)===n&&(m2===4||m2===3&&(d2&62914560)===d2&&500>Y()-r4?m3(e,0):t4|=n),c3(e,t)}function m6(e,t){var n=e.stateNode;n!==null&&n.delete(t),(t=0)==0&&((t=e.mode)&2?t&4?(e3===0&&(e3=g2),(t=ha(62914560&~e3))===0&&(t=4194304)):t=cm()===99?1:2:t=1),n=i3(),(e=s3(e,t))!==null&&(_a(e,t,n),c3(e,n))}var h6=function(e,t,n){var r=t.lanes;if(e!==null){if(e.memoizedProps!==t.pendingProps||q.current)g0=!0;else if((n&r)!==0)g0=!!(e.flags&16384);else{switch(g0=!1,t.tag){case 3:cv(t),u_();break;case 5:_g(t);break;case 1:ep(t.type)&&ip(t);break;case 4:hg(t,t.stateNode.containerInfo);break;case 10:r=t.memoizedProps.value;var a=t.type._context;K(gm,a._currentValue),a._currentValue=r;break;case 13:if(t.memoizedState!==null)return(n&t.child.childLanes)===0?(K(X,X.current&1),(t=hv(e,t,n))===null?null:t.sibling):uv(e,t,n);K(X,X.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&64){if(r)return mv(e,t,n);t.flags|=64}if((a=t.memoizedState)!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),K(X,X.current),r)break;return null;case 23:case 24:return t.lanes=0,rv(e,t,n)}return hv(e,t,n)}}else g0=!1;switch(t.lanes=0,t.tag){case 2:if(r=t.type,e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2),e=t.pendingProps,a=J(t,gf.current),ah(t,n),a=i1(null,t,r,e,a,n),t.flags|=1,typeof a==`object`&&a&&typeof a.render==`function`&&a.$$typeof===void 0){if(t.tag=1,t.memoizedState=null,t.updateQueue=null,ep(r)){var o=!0;ip(t)}else o=!1;t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,ch(t);var s=r.getDerivedStateFromProps;typeof s==`function`&&gh(t,r,s,e),a.updater=_h,t.stateNode=a,a._reactInternals=t,rg(t,r,e,n),t=sv(null,t,r,!0,o,n)}else t.tag=0,_0(null,t,a,n),t=t.child;return t;case 16:a=t.elementType;e:{switch(e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2),e=t.pendingProps,o=a._init,a=o(a._payload),t.type=a,o=t.tag=tb(a),e=hm(a,e),o){case 0:t=av(null,t,a,e,n);break e;case 1:t=ov(null,t,a,e,n);break e;case 11:t=ev(null,t,a,e,n);break e;case 14:t=tv(null,t,a,hm(a.type,e),r,n);break e}throw Error(i(306,a,``))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:hm(r,a),av(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:hm(r,a),ov(e,t,r,a,n);case 3:if(cv(t),r=t.updateQueue,e===null||r===null)throw Error(i(282));if(r=t.pendingProps,a=t.memoizedState,a=a===null?null:a.element,lh(e,t),ph(t,r,null,n),(r=t.memoizedState.element)===a)u_(),t=hv(e,t,n);else{if(a=t.stateNode,(o=a.hydrate)&&(r_=gd(t.stateNode.containerInfo.firstChild),n_=t,o=i_=!0),o){if((e=a.mutableSourceEagerHydrationData)!=null)for(a=0;a<e.length;a+=2)o=e[a],o._workInProgressVersionPrimary=e[a+1],d_.push(o);for(n=lg(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|1024,n=n.sibling}else _0(e,t,r,n),u_();t=t.child}return t;case 5:return _g(t),e===null&&s_(t),r=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,s=a.children,fd(r,a)?s=null:o!==null&&fd(r,o)&&(t.flags|=16),iv(e,t),_0(e,t,s,n),t.child;case 6:return e===null&&s_(t),null;case 13:return uv(e,t,n);case 4:return hg(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=cg(t,null,r,n):_0(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:hm(r,a),ev(e,t,r,a,n);case 7:return _0(e,t,t.pendingProps,n),t.child;case 8:case 12:return _0(e,t,t.pendingProps.children,n),t.child;case 10:e:{r=t.type._context,a=t.pendingProps,s=t.memoizedProps,o=a.value;var c=t.type._context;if(K(gm,c._currentValue),c._currentValue=o,s!==null){if(c=s.value,(o=hl(c,o)?0:(typeof r._calculateChangedBits==`function`?r._calculateChangedBits(c,o):0x3fffffff)|0)==0){if(s.children===a.children&&!q.current){t=hv(e,t,n);break e}}else for((c=t.child)!==null&&(c.return=t);c!==null;){var l=c.dependencies;if(l!==null){s=c.child;for(var u=l.firstContext;u!==null;){if(u.context===r&&(u.observedBits&o)!==0){c.tag===1&&(u=uh(-1,n&-n),u.tag=2,dh(c,u)),c.lanes|=n,(u=c.alternate)!==null&&(u.lanes|=n),ih(c.return,n),l.lanes|=n;break}u=u.next}}else s=c.tag===10&&c.type===t.type?null:c.child;if(s!==null)s.return=c;else for(s=c;s!==null;){if(s===t){s=null;break}if((c=s.sibling)!==null){c.return=s.return,s=c;break}s=s.return}c=s}}_0(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,o=t.pendingProps,r=o.children,ah(t,n),a=oh(a,o.unstable_observedBits),r=r(a),t.flags|=1,_0(e,t,r,n),t.child;case 14:return a=t.type,o=hm(a,t.pendingProps),o=hm(a.type,o),tv(e,t,a,o,r,n);case 15:return nv(e,t,t.type,t.pendingProps,r,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:hm(r,a),e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2),t.tag=1,ep(r)?(e=!0,ip(t)):e=!1,ah(t,n),tg(t,r,a),rg(t,r,a,n),sv(null,t,r,!0,e,n);case 19:return mv(e,t,n);case 23:case 24:return rv(e,t,n)}throw Error(i(156,t.tag))};function g6(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.flags=0,this.lastEffect=this.firstEffect=this.nextEffect=null,this.childLanes=this.lanes=0,this.alternate=null}function _6(e,t,n,r){return new g6(e,t,n,r)}function eb(e){return!(!(e=e.prototype)||!e.isReactComponent)}function tb(e){if(typeof e==`function`)return+!!eb(e);if(e!=null){if((e=e.$$typeof)===A)return 11;if(e===N)return 14}return 2}function nb(e,t){var n=e.alternate;return n===null?(n=_6(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.nextEffect=null,n.firstEffect=null,n.lastEffect=null),n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function rb(e,t,n,r,a,o){var s=2;if(r=e,typeof e==`function`)eb(e)&&(s=1);else if(typeof e==`string`)s=5;else e:switch(e){case T:return ib(n.children,a,o,t);case I:s=8,a|=16;break;case E:s=8,a|=1;break;case D:return e=_6(12,n,t,a|8),e.elementType=D,e.type=D,e.lanes=o,e;case j:return e=_6(13,n,t,a),e.type=j,e.elementType=j,e.lanes=o,e;case M:return e=_6(19,n,t,a),e.elementType=M,e.lanes=o,e;case te:return ab(n,a,o,t);case ne:return e=_6(24,n,t,a),e.elementType=ne,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case O:s=10;break e;case k:s=9;break e;case A:s=11;break e;case N:s=14;break e;case P:s=16,r=null;break e;case F:s=22;break e}throw Error(i(130,e==null?e:typeof e,``))}return t=_6(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function ib(e,t,n,r){return e=_6(7,e,r,t),e.lanes=n,e}function ab(e,t,n,r){return e=_6(23,e,r,t),e.elementType=te,e.lanes=n,e}function ob(e,t,n){return e=_6(6,e,null,t),e.lanes=n,e}function sb(e,t,n){return t=_6(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function cb(e,t,n){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.pendingContext=this.context=null,this.hydrate=n,this.callbackNode=null,this.callbackPriority=0,this.eventTimes=ga(0),this.expirationTimes=ga(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ga(0),this.mutableSourceEagerHydrationData=null}function lb(e,t,n,r){var a=t.current,o=i3(),s=a3(a);e:if(n){n=n._reactInternals;t:{if(sr(n)!==n||n.tag!==1)throw Error(i(170));var c=n;do{switch(c.tag){case 3:c=c.stateNode.context;break t;case 1:if(ep(c.type)){c=c.stateNode.__reactInternalMemoizedMergedChildContext;break t}}c=c.return}while(c!==null);throw Error(i(171))}if(n.tag===1){var l=n.type;if(ep(l)){n=rp(n,l,c);break e}}n=c}else n=hf;return t.context===null?t.context=n:t.pendingContext=n,t=uh(o,s),t.payload={element:e},(r=r===void 0?null:r)!==null&&(t.callback=r),dh(a,t),o3(a,s,o),s}function ub(e){return(e=e.current).child?(e.child.tag,e.child.stateNode):null}function db(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function fb(e,t){db(e,t),(e=e.alternate)&&db(e,t)}function pb(e,t,n){var r=n!=null&&n.hydrationOptions!=null&&n.hydrationOptions.mutableSources||null;if(n=new cb(e,t,n!=null&&!0===n.hydrate),t=_6(3,null,null,t===2?7:t===1?3:0),n.current=t,t.stateNode=n,ch(t),e[af]=n.current,ed(e.nodeType===8?e.parentNode:e),r)for(e=0;e<r.length;e++){t=r[e];var i=t._getVersion;i=i(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,i]:n.mutableSourceEagerHydrationData.push(t,i)}this._internalRoot=n}pb.prototype.render=function(e){lb(e,this._internalRoot,null,null)},pb.prototype.unmount=function(){var e=this._internalRoot,t=e.containerInfo;lb(null,e,null,function(){t[af]=null})},fr=function(e){e.tag===13&&(o3(e,4,i3()),fb(e,4))},pr=function(e){e.tag===13&&(o3(e,67108864,i3()),fb(e,67108864))},mr=function(e){if(e.tag===13){var t=i3(),n=a3(e);o3(e,n,t),fb(e,n)}},hr=function(e,t){return t()},rn=function(e,t,n){switch(t){case`input`:if(_e(e,n),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name=`+JSON.stringify(``+t)+`][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=uf(r);if(!a)throw Error(i(90));fe(r),_e(r,a)}}}break;case`textarea`:ot(e,n);break;case`select`:(t=n.value)!=null&&rt(e,!!n.multiple,t,!1)}},cn=function(e,t){var n=Q;Q|=1;try{return e(t)}finally{(Q=n)===0&&(a4(),fm())}},ln=function(e,t,n,r,i){var a=Q;Q|=4;try{return um(98,e.bind(null,t,n,r,i))}finally{(Q=a)===0&&(a4(),fm())}},un=function(){!(Q&49)&&(function(){if(m4!==null){var e=m4;m4=null,e.forEach(function(e){e.expiredLanes|=24&e.pendingLanes,c3(e,Y())})}fm()}(),s6())},dn=function(e,t){var n=Q;Q|=2;try{return e(t)}finally{(Q=n)===0&&(a4(),fm())}};var mb={findFiberByHostInstance:sf,bundleType:0,version:`17.0.2`,rendererPackageName:`react-dom`},hb={bundleType:mb.bundleType,version:mb.version,rendererPackageName:mb.rendererPackageName,rendererConfig:mb.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:S.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return(e=ur(e))===null?null:e.stateNode},findFiberByHostInstance:mb.findFiberByHostInstance||function(){return null},findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var gb=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gb.isDisabled&&gb.supportsFiber)try{op=gb.inject(hb),sp=gb}catch{}}e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):Error(i(268,Object.keys(e)));return e=ur(t),e=e===null?null:e.stateNode},e.flushSync=function(e,t){var n=Q;if(n&48)return e(t);Q|=1;try{if(e)return um(99,e.bind(null,t))}finally{Q=n,fm()}},e.render=function(e,t,n){if(!(t&&(t.nodeType===1||t.nodeType===9||t.nodeType===11||t.nodeType===8&&t.nodeValue===` react-mount-point-unstable `)))throw Error(i(200));return function(e,t,n,r,i){var a=n._reactRootContainer;if(a){var o=a._internalRoot;if(typeof i==`function`){var s=i;i=function(){var e=ub(o);s.call(e)}}lb(t,o,e,i)}else{if(a=n._reactRootContainer=function(e,t){if(!(t||=!(!(t=e?e.nodeType===9?e.documentElement:e.firstChild:null)||t.nodeType!==1||!t.hasAttribute(`data-reactroot`))))for(var n;n=e.lastChild;)e.removeChild(n);return new pb(e,0,t?{hydrate:!0}:void 0)}(n,r),o=a._internalRoot,typeof i==`function`){var c=i;i=function(){var e=ub(o);c.call(e)}}(function(e,t){var n=Q;Q&=-2,Q|=8;try{return e(t)}finally{(Q=n)===0&&(a4(),fm())}})(function(){lb(t,o,e,i)})}return ub(o)}(null,e,t,!1,n)}})),n=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=t(d()),_=t(n());function v(e,t){return v=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},v(e,t)}function y(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,v(e,t)}var b=e(((e,t)=>{t.exports=`SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`})),x=e(((e,t)=>{var n=b();function r(){}function i(){}i.resetWarningCache=r,t.exports=function(){function e(e,t,r,i,a,o){if(o!==n){var s=Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw s.name=`Invariant Violation`,s}}e.isRequired=e;function t(){return e}var a={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:i,resetWarningCache:r};return a.PropTypes=a,a}})),S=t(e(((e,t)=>{t.exports=x()()}))());function C(){return(C=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(null,arguments)}function w(e){return e.charAt(0)===`/`}function T(e,t){for(var n=t,r=n+1,i=e.length;r<i;n+=1,r+=1)e[n]=e[r];e.pop()}function E(e){return e.valueOf?e.valueOf():Object.prototype.valueOf.call(e)}function D(e,t){if(e===t)return!0;if(e==null||t==null)return!1;if(Array.isArray(e))return Array.isArray(t)&&e.length===t.length&&e.every(function(e,n){return D(e,t[n])});if(typeof e==`object`||typeof t==`object`){var n=E(e),r=E(t);return n!==e||r!==t?D(n,r):Object.keys(Object.assign({},e,t)).every(function(n){return D(e[n],t[n])})}return!1}var O=`Invariant failed`;function k(e,t){if(!e)throw Error(O)}function A(e){var t=e.pathname,n=e.search,r=e.hash,i=t||`/`;return n&&n!==`?`&&(i+=n.charAt(0)===`?`?n:`?`+n),r&&r!==`#`&&(i+=r.charAt(0)===`#`?r:`#`+r),i}function j(e,t,n,r){var i;typeof e==`string`?(i=function(e){var t=e||`/`,n=``,r=``,i=t.indexOf(`#`);i!==-1&&(r=t.substr(i),t=t.substr(0,i));var a=t.indexOf(`?`);return a!==-1&&(n=t.substr(a),t=t.substr(0,a)),{pathname:t,search:n===`?`?``:n,hash:r===`#`?``:r}}(e),i.state=t):((i=C({},e)).pathname===void 0&&(i.pathname=``),i.search?i.search.charAt(0)!==`?`&&(i.search=`?`+i.search):i.search=``,i.hash?i.hash.charAt(0)!==`#`&&(i.hash=`#`+i.hash):i.hash=``,t!==void 0&&i.state===void 0&&(i.state=t));try{i.pathname=decodeURI(i.pathname)}catch(e){throw e instanceof URIError?URIError(`Pathname "`+i.pathname+`" could not be decoded. This is likely caused by an invalid percent-encoding.`):e}return n&&(i.key=n),r?i.pathname?i.pathname.charAt(0)!==`/`&&(i.pathname=function(e,t){t===void 0&&(t=``);var n=e&&e.split(`/`)||[],r=t&&t.split(`/`)||[],i=e&&w(e),a=t&&w(t),o=i||a;if(e&&w(e)?r=n:n.length&&(r.pop(),r=r.concat(n)),!r.length)return`/`;var s;if(r.length){var c=r[r.length-1];s=c===`.`||c===`..`||c===``}else s=!1;for(var l=0,u=r.length;u>=0;u--){var d=r[u];d===`.`?T(r,u):d===`..`?(T(r,u),l++):l&&(T(r,u),l--)}if(!o)for(;l--;)r.unshift(`..`);!o||r[0]===``||r[0]&&w(r[0])||r.unshift(``);var f=r.join(`/`);return s&&f.substr(-1)!==`/`&&(f+=`/`),f}(i.pathname,r.pathname)):i.pathname=r.pathname:i.pathname||(i.pathname=`/`),i}var M=!!(typeof window<`u`&&window.document&&window.document.createElement);function N(e,t){t(window.confirm(e))}var P=`popstate`,F=`hashchange`;function ee(){try{return window.history.state||{}}catch{return{}}}var I=e(((e,t)=>{t.exports=Array.isArray||function(e){return Object.prototype.toString.call(e)==`[object Array]`}})),r=e(((e,t)=>{var n=I();t.exports=m,t.exports.parse=i,t.exports.compile=function(e,t){return c(i(e,t),t)},t.exports.tokensToFunction=c,t.exports.tokensToRegExp=p;var r=RegExp(`(\\\\.)|([\\/.])?(?:(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?|(\\*))`,`g`);function i(e,t){for(var n=[],i=0,o=0,s=``,c=t&&t.delimiter||`/`,l;(l=r.exec(e))!=null;){var d=l[0],f=l[1],p=l.index;if(s+=e.slice(o,p),o=p+d.length,f)s+=f[1];else{var m=e[o],h=l[2],g=l[3],_=l[4],v=l[5],y=l[6],b=l[7];s&&=(n.push(s),``);var x=h!=null&&m!=null&&m!==h,S=y===`+`||y===`*`,C=y===`?`||y===`*`,w=h||c,T=_||v,E=h||(typeof n[n.length-1]==`string`?n[n.length-1]:``);n.push({name:g||i++,prefix:h||``,delimiter:w,optional:C,repeat:S,partial:x,asterisk:!!b,pattern:T?u(T):b?`.*`:a(w,E)})}}return o<e.length&&(s+=e.substr(o)),s&&n.push(s),n}function a(e,t){return!t||t.indexOf(e)>-1?`[^`+l(e)+`]+?`:l(t)+`|(?:(?!`+l(t)+`)[^`+l(e)+`])+?`}function o(e){return encodeURI(e).replace(/[\/?#]/g,function(e){return`%`+e.charCodeAt(0).toString(16).toUpperCase()})}function s(e){return encodeURI(e).replace(/[?#]/g,function(e){return`%`+e.charCodeAt(0).toString(16).toUpperCase()})}function c(e,t){for(var r=Array(e.length),i=0;i<e.length;i++)typeof e[i]==`object`&&(r[i]=RegExp(`^(?:`+e[i].pattern+`)$`,f(t)));return function(t,i){for(var a=``,c=t||{},l=(i||{}).pretty?o:encodeURIComponent,u=0;u<e.length;u++){var d=e[u];if(typeof d==`string`)a+=d;else{var f=c[d.name],p;if(f==null){if(d.optional){d.partial&&(a+=d.prefix);continue}throw TypeError(`Expected "`+d.name+`" to be defined`)}if(n(f)){if(!d.repeat)throw TypeError(`Expected "`+d.name+'" to not repeat, but received `'+JSON.stringify(f)+"`");if(f.length===0){if(d.optional)continue;throw TypeError(`Expected "`+d.name+`" to not be empty`)}for(var m=0;m<f.length;m++){if(p=l(f[m]),!r[u].test(p))throw TypeError(`Expected all "`+d.name+`" to match "`+d.pattern+'", but received `'+JSON.stringify(p)+"`");a+=(m===0?d.prefix:d.delimiter)+p}}else{if(p=d.asterisk?s(f):l(f),!r[u].test(p))throw TypeError(`Expected "`+d.name+`" to match "`+d.pattern+`", but received "`+p+`"`);a+=d.prefix+p}}}return a}}function l(e){return e.replace(/([.+*?=^!:${}()[\]|\/\\])/g,`\\$1`)}function u(e){return e.replace(/([=!:$\/()])/g,`\\$1`)}function d(e,t){return e.keys=t,e}function f(e){return e&&e.sensitive?``:`i`}function p(e,t,r){n(t)||(r=t||r,t=[]),r||={};for(var i=r.strict,a=r.end!==!1,o=``,s=0;s<e.length;s++){var c=e[s];if(typeof c==`string`)o+=l(c);else{var u=l(c.prefix),p=`(?:`+c.pattern+`)`;t.push(c),c.repeat&&(p+=`(?:`+u+p+`)*`),p=c.optional?c.partial?u+`(`+p+`)?`:`(?:`+u+`(`+p+`))?`:u+`(`+p+`)`,o+=p}}var m=l(r.delimiter||`/`),h=o.slice(-m.length)===m;return i||(o=(h?o.slice(0,-m.length):o)+`(?:`+m+`(?=$))?`),o+=a?`$`:i&&h?``:`(?=`+m+`|$)`,d(RegExp(`^`+o,f(r)),t)}function m(e,t,r){return n(t)||(r=t||r,t=[]),r||={},e instanceof RegExp?function(e,t){var n=e.source.match(/\((?!\?)/g);if(n)for(var r=0;r<n.length;r++)t.push({name:r,prefix:null,delimiter:null,optional:!1,repeat:!1,partial:!1,asterisk:!1,pattern:null});return d(e,t)}(e,t):n(e)?function(e,t,n){for(var r=[],i=0;i<e.length;i++)r.push(m(e[i],t,n).source);return d(RegExp(`(?:`+r.join(`|`)+`)`,f(n)),t)}(e,t,r):function(e,t,n){return p(i(e,n),t,n)}(e,t,r)}})),ne=e((e=>{})),L=e(((e,t)=>{t.exports=ne()})),R=t(r());L();function z(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var re=e((e=>{var t=typeof Symbol==`function`&&Symbol.for,n=t?Symbol.for(`react.element`):60103,r=t?Symbol.for(`react.portal`):60106,i=t?Symbol.for(`react.fragment`):60107,a=t?Symbol.for(`react.strict_mode`):60108,o=t?Symbol.for(`react.profiler`):60114,s=t?Symbol.for(`react.provider`):60109,c=t?Symbol.for(`react.context`):60110,l=t?Symbol.for(`react.async_mode`):60111,u=t?Symbol.for(`react.concurrent_mode`):60111,d=t?Symbol.for(`react.forward_ref`):60112,f=t?Symbol.for(`react.suspense`):60113,p=t?Symbol.for(`react.suspense_list`):60120,m=t?Symbol.for(`react.memo`):60115,h=t?Symbol.for(`react.lazy`):60116,g=t?Symbol.for(`react.block`):60121,_=t?Symbol.for(`react.fundamental`):60117,v=t?Symbol.for(`react.responder`):60118,y=t?Symbol.for(`react.scope`):60119;function b(e){if(typeof e==`object`&&e){var t=e.$$typeof;switch(t){case n:switch(e=e.type){case l:case u:case i:case o:case a:case f:return e;default:switch(e&&=e.$$typeof){case c:case d:case h:case m:case s:return e;default:return t}}case r:return t}}}function x(e){return b(e)===u}e.AsyncMode=l,e.ConcurrentMode=u,e.ContextConsumer=c,e.ContextProvider=s,e.Element=n,e.ForwardRef=d,e.Fragment=i,e.Lazy=h,e.Memo=m,e.Portal=r,e.Profiler=o,e.StrictMode=a,e.Suspense=f,e.isAsyncMode=function(e){return x(e)||b(e)===l},e.isConcurrentMode=x,e.isContextConsumer=function(e){return b(e)===c},e.isContextProvider=function(e){return b(e)===s},e.isElement=function(e){return typeof e==`object`&&!!e&&e.$$typeof===n},e.isForwardRef=function(e){return b(e)===d},e.isFragment=function(e){return b(e)===i},e.isLazy=function(e){return b(e)===h},e.isMemo=function(e){return b(e)===m},e.isPortal=function(e){return b(e)===r},e.isProfiler=function(e){return b(e)===o},e.isStrictMode=function(e){return b(e)===a},e.isSuspense=function(e){return b(e)===f},e.isValidElementType=function(e){return typeof e==`string`||typeof e==`function`||e===i||e===u||e===o||e===a||e===f||e===p||typeof e==`object`&&!!e&&(e.$$typeof===h||e.$$typeof===m||e.$$typeof===s||e.$$typeof===c||e.$$typeof===d||e.$$typeof===_||e.$$typeof===v||e.$$typeof===y||e.$$typeof===g)},e.typeOf=b})),ie=e(((e,t)=>{t.exports=re()})),ae=t(e(((e,t)=>{var n=ie(),r={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},i={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},o={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},s={};s[n.ForwardRef]=a,s[n.Memo]=o;function c(e){return n.isMemo(e)?o:s[e.$$typeof]||r}var l=Object.defineProperty,u=Object.getOwnPropertyNames,d=Object.getOwnPropertySymbols,f=Object.getOwnPropertyDescriptor,p=Object.getPrototypeOf,m=Object.prototype;function h(e,t,n){if(typeof t!=`string`){if(m){var r=p(t);r&&r!==m&&h(e,r,n)}var a=u(t);d&&(a=a.concat(d(t)));for(var o=c(e),s=c(t),g=0;g<a.length;++g){var _=a[g];if(!i[_]&&!(n&&n[_])&&!(s&&s[_])&&!(o&&o[_])){var v=f(t,_);try{l(e,_,v)}catch{}}}}return e}t.exports=h}))()),oe=0x3fffffff,se=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:{},ce=g.createContext||function(e,t){var n,r,i=`__create-react-context-`+function(){var e=`__global_unique_id__`;return se[e]=(se[e]||0)+1}()+`__`,a=function(e){y(n,e);function n(){var t,n=[...arguments];return t=e.call.apply(e,[this].concat(n))||this,t.emitter=function(e){var t=[];return{on:function(e){t.push(e)},off:function(e){t=t.filter(function(t){return t!==e})},get:function(){return e},set:function(n,r){e=n,t.forEach(function(t){return t(e,r)})}}}(t.props.value),t}var r=n.prototype;return r.getChildContext=function(){var e={};return e[i]=this.emitter,e},r.componentWillReceiveProps=function(e){if(this.props.value!==e.value){var n=this.props.value,r=e.value,i;(function(e,t){return e===t?e!==0||1/e==1/t:e!==e&&t!==t})(n,r)?i=0:(i=typeof t==`function`?t(n,r):oe,(i|=0)!=0&&this.emitter.set(e.value,i))}},r.render=function(){return this.props.children},n}(g.Component);a.childContextTypes=(n={},n[i]=S.default.object.isRequired,n);var o=function(t){y(n,t);function n(){var e,n=[...arguments];return e=t.call.apply(t,[this].concat(n))||this,e.observedBits=void 0,e.state={value:e.getValue()},e.onUpdate=function(t,n){(e.observedBits|0)&n&&e.setState({value:e.getValue()})},e}var r=n.prototype;return r.componentWillReceiveProps=function(e){var t=e.observedBits;this.observedBits=t??oe},r.componentDidMount=function(){this.context[i]&&this.context[i].on(this.onUpdate);var e=this.props.observedBits;this.observedBits=e??oe},r.componentWillUnmount=function(){this.context[i]&&this.context[i].off(this.onUpdate)},r.getValue=function(){return this.context[i]?this.context[i].get():e},r.render=function(){var e;return(e=this.props.children,Array.isArray(e)?e[0]:e)(this.state.value)},n}(g.Component);return o.contextTypes=(r={},r[i]=S.default.object,r),{Provider:a,Consumer:o}},le=function(e){var t=ce();return t.displayName=e,t},ue=le(`Router-History`),de=le(`Router`),fe=function(e){y(t,e),t.computeRootMatch=function(e){return{path:`/`,url:`/`,params:{},isExact:e===`/`}};function t(t){var n=e.call(this,t)||this;return n.state={location:t.history.location},n._isMounted=!1,n._pendingLocation=null,t.staticContext||(n.unlisten=t.history.listen(function(e){n._pendingLocation=e})),n}var n=t.prototype;return n.componentDidMount=function(){var e=this;this._isMounted=!0,this.unlisten&&this.unlisten(),this.props.staticContext||(this.unlisten=this.props.history.listen(function(t){e._isMounted&&e.setState({location:t})})),this._pendingLocation&&this.setState({location:this._pendingLocation})},n.componentWillUnmount=function(){this.unlisten&&(this.unlisten(),this._isMounted=!1,this._pendingLocation=null)},n.render=function(){return g.default.createElement(de.Provider,{value:{history:this.props.history,location:this.state.location,match:t.computeRootMatch(this.state.location.pathname),staticContext:this.props.staticContext}},g.default.createElement(ue.Provider,{children:this.props.children||null,value:this.props.history}))},t}(g.Component);g.Component;var pe=function(e){y(t,e);function t(){return e.apply(this,arguments)||this}var n=t.prototype;return n.componentDidMount=function(){this.props.onMount&&this.props.onMount.call(this,this)},n.componentDidUpdate=function(e){this.props.onUpdate&&this.props.onUpdate.call(this,this,e)},n.componentWillUnmount=function(){this.props.onUnmount&&this.props.onUnmount.call(this,this)},n.render=function(){return null},t}(g.Component),me={},he=1e4,ge=0;function _e(e,t){return e===void 0&&(e=`/`),t===void 0&&(t={}),e===`/`?e:function(e){if(me[e])return me[e];var t=R.default.compile(e);return ge<he&&(me[e]=t,ge++),t}(e)(t,{pretty:!0})}function et(e){var t=e.computedMatch,n=e.to,r=e.push,i=r!==void 0&&r;return g.default.createElement(de.Consumer,null,function(e){!e&&k(!1);var r=e.history,a=e.staticContext,o=i?r.push:r.replace,s=j(t?typeof n==`string`?_e(n,t.params):C({},n,{pathname:_e(n.pathname,t.params)}):n);return a?(o(s),null):g.default.createElement(pe,{onMount:function(){o(s)},onUpdate:function(e,t){var n=j(t.to);(function(e,t){return e.pathname===t.pathname&&e.search===t.search&&e.hash===t.hash&&e.key===t.key&&D(e.state,t.state)})(n,C({},s,{key:n.key}))||o(s)},to:n})})}var tt={},nt=1e4,rt=0;function it(e,t){t===void 0&&(t={}),(typeof t==`string`||Array.isArray(t))&&(t={path:t});var n=t,r=n.path,i=n.exact,a=i!==void 0&&i,o=n.strict,s=o!==void 0&&o,c=n.sensitive,l=c!==void 0&&c;return[].concat(r).reduce(function(t,n){if(!n&&n!==``)return null;if(t)return t;var r=function(e,t){var n=``+t.end+t.strict+t.sensitive,r=tt[n]||(tt[n]={});if(r[e])return r[e];var i=[],a={regexp:(0,R.default)(e,i,t),keys:i};return rt<nt&&(r[e]=a,rt++),a}(n,{end:a,strict:s,sensitive:l}),i=r.regexp,o=r.keys,c=i.exec(e);if(!c)return null;var u=c[0],d=c.slice(1),f=e===u;return a&&!f?null:{path:n,url:n===`/`&&u===``?`/`:u,isExact:f,params:o.reduce(function(e,t,n){return e[t.name]=d[n],e},{})}},null)}var at=function(e){y(t,e);function t(){return e.apply(this,arguments)||this}var n=t.prototype;return n.render=function(){var e=this;return g.default.createElement(de.Consumer,null,function(t){!t&&k(!1);var n=e.props.location||t.location,r=e.props.computedMatch?e.props.computedMatch:e.props.path?it(n.pathname,e.props):t.match,i=C({},t,{location:n,match:r}),a=e.props,o=a.children,s=a.component,c=a.render;return Array.isArray(o)&&function(e){return g.Children.count(e)===0}(o)&&(o=null),g.default.createElement(de.Provider,{value:i},i.match?o?typeof o==`function`?o(i):o:s?g.default.createElement(s,i):c?c(i):null:typeof o==`function`?o(i):null)})},t}(g.Component);g.Component;var ot=function(e){y(t,e);function t(){return e.apply(this,arguments)||this}var n=t.prototype;return n.render=function(){var e=this;return g.default.createElement(de.Consumer,null,function(t){!t&&k(!1);var n=e.props.location||t.location,r,i;return g.Children.forEach(e.props.children,function(e){if(i==null&&g.default.isValidElement(e)){r=e;var a=e.props.path||e.props.from;i=a?it(n.pathname,C({},e.props,{path:a})):t.match}}),i?g.default.cloneElement(r,{location:n,computedMatch:i}):null})},t}(g.Component),st=g.useContext,ct=function(e){y(t,e);function t(){var t,n=[...arguments];return t=e.call.apply(e,[this].concat(n))||this,t.history=function(e){var t,n;e===void 0&&(e={}),!M&&k(!1);var r=window.history,i=function(){var e=window.navigator.userAgent;return(e.indexOf(`Android 2.`)!==-1||e.indexOf(`Android 4.0`)!==-1)&&e.indexOf(`Mobile Safari`)!==-1&&e.indexOf(`Chrome`)===-1&&e.indexOf(`Windows Phone`)===-1?!1:window.history&&`pushState`in window.history}(),a=window.navigator.userAgent.indexOf(`Trident`)!==-1,o=e,s=o.forceRefresh,c=s!==void 0&&s,l=o.getUserConfirmation,u=l===void 0?N:l,d=o.keyLength,f=d===void 0?6:d,p=e.basename?(t=(n=e.basename).charAt(0)===`/`?n:`/`+n).charAt(t.length-1)===`/`?t.slice(0,-1):t:``;function m(e){var t=e||{},n=t.key,r=t.state,i=window.location,a=i.pathname,o=i.search,s=i.hash,c=a+o+s;return p&&(c=function(e,t){return e.toLowerCase().indexOf(t.toLowerCase())===0&&`/?#`.indexOf(e.charAt(t.length))!=-1?e.substr(t.length):e}(c,p)),j(c,r,n)}function h(){return Math.random().toString(36).substr(2,f)}var g=function(){var e=null,t=[];return{setPrompt:function(t){return e=t,function(){e===t&&(e=null)}},confirmTransitionTo:function(t,n,r,i){if(e!=null){var a=typeof e==`function`?e(t,n):e;typeof a==`string`?typeof r==`function`?r(a,i):i(!0):i(a!==!1)}else i(!0)},appendListener:function(e){var n=!0;function r(){n&&e.apply(void 0,arguments)}return t.push(r),function(){n=!1,t=t.filter(function(e){return e!==r})}},notifyListeners:function(){var e=[...arguments];t.forEach(function(t){return t.apply(void 0,e)})}}}();function _(e){C(te,e),te.length=r.length,g.notifyListeners(te.location,te.action)}function v(e){e.state===void 0&&navigator.userAgent.indexOf(`CriOS`)===-1||x(m(e.state))}function y(){x(m(ee()))}var b=!1;function x(e){if(b)b=!1,_();else{var t=`POP`;g.confirmTransitionTo(e,t,u,function(n){n?_({action:t,location:e}):function(e){var t=te.location,n=w.indexOf(t.key);n===-1&&(n=0);var r=w.indexOf(e.key);r===-1&&(r=0);var i=n-r;i&&(b=!0,E(i))}(e)})}}var S=m(ee()),w=[S.key];function T(e){return p+A(e)}function E(e){r.go(e)}var D=0;function O(e){(D+=e)===1&&e===1?(window.addEventListener(P,v),a&&window.addEventListener(F,y)):D===0&&(window.removeEventListener(P,v),a&&window.removeEventListener(F,y))}var I=!1,te={length:r.length,action:`POP`,location:S,createHref:T,push:function(e,t){var n=`PUSH`,a=j(e,t,h(),te.location);g.confirmTransitionTo(a,n,u,function(e){if(e){var t=T(a),o=a.key,s=a.state;if(i){if(r.pushState({key:o,state:s},null,t),c)window.location.href=t;else{var l=w.indexOf(te.location.key),u=w.slice(0,l+1);u.push(a.key),w=u,_({action:n,location:a})}}else window.location.href=t}})},replace:function(e,t){var n=`REPLACE`,a=j(e,t,h(),te.location);g.confirmTransitionTo(a,n,u,function(e){if(e){var t=T(a),o=a.key,s=a.state;if(i){if(r.replaceState({key:o,state:s},null,t),c)window.location.replace(t);else{var l=w.indexOf(te.location.key);l!==-1&&(w[l]=a.key),_({action:n,location:a})}}else window.location.replace(t)}})},go:E,goBack:function(){E(-1)},goForward:function(){E(1)},block:function(e){e===void 0&&(e=!1);var t=g.setPrompt(e);return I||=(O(1),!0),function(){return I&&(I=!1,O(-1)),t()}},listen:function(e){var t=g.appendListener(e);return O(1),function(){O(-1),t()}}};return te}(t.props),t}var n=t.prototype;return n.render=function(){return g.default.createElement(fe,{history:this.history,children:this.props.children})},t}(g.Component);g.Component;var lt=function(e,t){return typeof e==`function`?e(t):e},ut=function(e,t){return typeof e==`string`?j(e,null,null,t):e},dt=function(e){return e},ft=g.forwardRef;ft===void 0&&(ft=dt);var pt=ft(function(e,t){var n=e.innerRef,r=e.navigate,i=e.onClick,a=z(e,[`innerRef`,`navigate`,`onClick`]),o=a.target,s=C({},a,{onClick:function(e){try{i&&i(e)}catch(t){throw e.preventDefault(),t}e.defaultPrevented||e.button!==0||o&&o!==`_self`||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||(e.preventDefault(),r())}});return s.ref=dt===ft?n:t||n,g.default.createElement(`a`,s)}),B=ft(function(e,t){var n=e.component,r=n===void 0?pt:n,i=e.replace,a=e.to,o=e.innerRef,s=z(e,[`component`,`replace`,`to`,`innerRef`]);return g.default.createElement(de.Consumer,null,function(e){!e&&k(!1);var n=e.history,c=ut(lt(a,e.location),e.location),l=c?n.createHref(c):``,u=C({},s,{href:l,navigate:function(){var t=lt(a,e.location),r=A(e.location)===A(ut(t));(i||r?n.replace:n.push)(t)}});return dt===ft?u.innerRef=o:u.ref=t||o,g.default.createElement(r,u)})}),mt=function(e){return e},ht=g.forwardRef;ht===void 0&&(ht=mt);var gt=ht(function(e,t){var n=e[`aria-current`],r=n===void 0?`page`:n,i=e.activeClassName,a=i===void 0?`active`:i,o=e.activeStyle,s=e.className,c=e.exact,l=e.isActive,u=e.location,d=e.sensitive,f=e.strict,p=e.style,m=e.to,h=e.innerRef,_=z(e,[`aria-current`,`activeClassName`,`activeStyle`,`className`,`exact`,`isActive`,`location`,`sensitive`,`strict`,`style`,`to`,`innerRef`]);return g.default.createElement(de.Consumer,null,function(e){!e&&k(!1);var n=u||e.location,i=ut(lt(m,n),n),v=i.pathname,y=v&&v.replace(/([.+*?=^!:${}()[\]|/\\])/g,`\\$1`),b=y?it(n.pathname,{path:y,exact:c,sensitive:d,strict:f}):null,x=!!(l?l(b,n):b),S=typeof s==`function`?s(x):s,w=typeof p==`function`?p(x):p;x&&(S=function(){return[...arguments].filter(function(e){return e}).join(` `)}(S,a),w=C({},w,o));var T=C({"aria-current":x&&r||null,className:S,style:w,to:i},_);return mt===ht?T.innerRef=h:T.ref=t||h,g.default.createElement(B,T)})}),_t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.suspense_list`),d=Symbol.for(`react.memo`),f=Symbol.for(`react.lazy`),p=Symbol.for(`react.view_transition`),m=Symbol.for(`react.client.reference`);e.isValidElementType=function(e){return!!(typeof e==`string`||typeof e==`function`||e===r||e===a||e===i||e===l||e===u||e===p||typeof e==`object`&&e&&(e.$$typeof===f||e.$$typeof===d||e.$$typeof===s||e.$$typeof===o||e.$$typeof===c||e.$$typeof===m||e.getModuleId!==void 0))},e.typeOf=function(e){if(typeof e==`object`&&e){var m=e.$$typeof;switch(m){case t:switch(e=e.type){case r:case a:case i:case l:case u:case p:return e;default:switch(e&&=e.$$typeof){case s:case c:case f:case d:case o:return e;default:return m}}case n:return m}}}})),en=e(((e,t)=>{t.exports=_t()})),tn=e(((e,t)=>{t.exports=function(e,t,n,r){var i=n?n.call(r,e,t):void 0;if(i!==void 0)return!!i;if(e===t)return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(var s=Object.prototype.hasOwnProperty.bind(t),c=0;c<a.length;c++){var l=a[c];if(!s(l))return!1;var u=e[l],d=t[l];if((i=n?n.call(r,u,d,l):void 0)===!1||i===void 0&&u!==d)return!1}return!0}})),nn=en(),rn=t(tn());function an(e){function t(e,r,c,l,u){for(var p=0,m=0,h=0,g=0,_,x,C=0,w=0,T,E=T=_=0,D=0,N=0,F=0,I=0,te=c.length,ne=te-1,L,R=``,z=``,re=``,ie=``,ae;D<te;){if(x=c.charCodeAt(D),D===ne&&m+g+h+p!==0&&(m!==0&&(x=m===47?10:47),g=h=p=0,te++,ne++),m+g+h+p===0){if(D===ne&&(0<N&&(R=R.replace(f,``)),0<R.trim().length)){switch(x){case 32:case 9:case 59:case 13:case 10:break;default:R+=c.charAt(D)}x=59}switch(x){case 123:for(R=R.trim(),_=R.charCodeAt(0),T=1,I=++D;D<te;){switch(x=c.charCodeAt(D)){case 123:T++;break;case 125:T--;break;case 47:switch(x=c.charCodeAt(D+1)){case 42:case 47:e:{for(E=D+1;E<ne;++E)switch(c.charCodeAt(E)){case 47:if(x===42&&c.charCodeAt(E-1)===42&&D+2!==E){D=E+1;break e}break;case 10:if(x===47){D=E+1;break e}}D=E}}break;case 91:x++;case 40:x++;case 34:case 39:for(;D++<ne&&c.charCodeAt(D)!==x;);}if(T===0)break;D++}if(T=c.substring(I,D),_===0&&(_=(R=R.replace(d,``).trim()).charCodeAt(0)),_===64){switch(0<N&&(R=R.replace(f,``)),x=R.charCodeAt(1)){case 100:case 109:case 115:case 45:N=r;break;default:N=M}if(T=t(r,N,T,x,u+1),I=T.length,0<P&&(N=n(M,R,F),ae=s(3,T,N,r,k,O,I,x,u,l),R=N.join(``),ae!==void 0&&(I=(T=ae.trim()).length)===0&&(x=0,T=``)),0<I)switch(x){case 115:R=R.replace(S,o);case 100:case 109:case 45:T=R+`{`+T+`}`;break;case 107:R=R.replace(v,`$1 $2`),T=R+`{`+T+`}`,T=j===1||j===2&&a(`@`+T,3)?`@-webkit-`+T+`@`+T:`@`+T;break;default:T=R+T,l===112&&(T=(z+=T,``))}else T=``}else T=t(r,n(r,R,F),T,l,u+1);re+=T,T=F=N=E=_=0,R=``,x=c.charCodeAt(++D);break;case 125:case 59:if(R=(0<N?R.replace(f,``):R).trim(),1<(I=R.length))switch(E===0&&((_=R.charCodeAt(0))===45||96<_&&123>_)&&(I=(R=R.replace(` `,`:`)).length),0<P&&(ae=s(1,R,r,e,k,O,z.length,l,u,l))!==void 0&&(I=(R=ae.trim()).length)===0&&(R=`\0\0`),_=R.charCodeAt(0),x=R.charCodeAt(1),_){case 0:break;case 64:if(x===105||x===99){ie+=R+c.charAt(D);break}default:R.charCodeAt(I-1)!==58&&(z+=i(R,_,x,R.charCodeAt(2)))}F=N=E=_=0,R=``,x=c.charCodeAt(++D)}}switch(x){case 13:case 10:m===47?m=0:1+_===0&&l!==107&&0<R.length&&(N=1,R+=`\0`),0<P*ee&&s(0,R,r,e,k,O,z.length,l,u,l),O=1,k++;break;case 59:case 125:if(m+g+h+p===0){O++;break}default:switch(O++,L=c.charAt(D),x){case 9:case 32:if(g+p+m===0)switch(C){case 44:case 58:case 9:case 32:L=``;break;default:x!==32&&(L=` `)}break;case 0:L=`\\0`;break;case 12:L=`\\f`;break;case 11:L=`\\v`;break;case 38:g+m+p===0&&(N=F=1,L=`\f`+L);break;case 108:if(g+m+p+A===0&&0<E)switch(D-E){case 2:C===112&&c.charCodeAt(D-3)===58&&(A=C);case 8:w===111&&(A=w)}break;case 58:g+m+p===0&&(E=D);break;case 44:m+h+g+p===0&&(N=1,L+=`\r`);break;case 34:case 39:m===0&&(g=g===x?0:g===0?x:g);break;case 91:g+m+h===0&&p++;break;case 93:g+m+h===0&&p--;break;case 41:g+m+p===0&&h--;break;case 40:g+m+p===0&&(_===0&&(2*C+3*w==533||(_=1)),h++);break;case 64:m+h+g+p+E+T===0&&(T=1);break;case 42:case 47:if(!(0<g+p+h))switch(m){case 0:switch(2*x+3*c.charCodeAt(D+1)){case 235:m=47;break;case 220:I=D,m=42}break;case 42:x===47&&C===42&&I+2!==D&&(c.charCodeAt(I+2)===33&&(z+=c.substring(I,D+1)),L=``,m=0)}}m===0&&(R+=L)}w=C,C=x,D++}if(I=z.length,0<I){if(N=r,0<P&&(ae=s(2,z,N,e,k,O,I,l,u,l))!==void 0&&(z=ae).length===0)return ie+z+re;if(z=N.join(`,`)+`{`+z+`}`,j*A!==0){switch(j!==2||a(z,2)||(A=0),A){case 111:z=z.replace(b,`:-moz-$1`)+z;break;case 112:z=z.replace(y,`::-webkit-input-$1`)+z.replace(y,`::-moz-$1`)+z.replace(y,`:-ms-input-$1`)+z}A=0}}return ie+z+re}function n(e,t,n){var i=t.trim().split(g);t=i;var a=i.length,o=e.length;switch(o){case 0:case 1:var s=0;for(e=o===0?``:e[0]+` `;s<a;++s)t[s]=r(e,t[s],n).trim();break;default:var c=s=0;for(t=[];s<a;++s)for(var l=0;l<o;++l)t[c++]=r(e[l]+` `,i[s],n).trim()}return t}function r(e,t,n){var r=t.charCodeAt(0);switch(33>r&&(r=(t=t.trim()).charCodeAt(0)),r){case 38:return t.replace(_,`$1`+e.trim());case 58:return e.trim()+t.replace(_,`$1`+e.trim());default:if(0<+n&&0<t.indexOf(`\f`))return t.replace(_,(e.charCodeAt(0)===58?``:`$1`)+e.trim())}return e+t}function i(e,t,n,r){var o=e+`;`,s=2*t+3*n+4*r;if(s===944){e=o.indexOf(`:`,9)+1;var c=o.substring(e,o.length-1).trim();return c=o.substring(0,e).trim()+c+`;`,j===1||j===2&&a(c,1)?`-webkit-`+c+c:c}if(j===0||j===2&&!a(o,1))return o;switch(s){case 1015:return o.charCodeAt(10)===97?`-webkit-`+o+o:o;case 951:return o.charCodeAt(3)===116?`-webkit-`+o+o:o;case 963:return o.charCodeAt(5)===110?`-webkit-`+o+o:o;case 1009:if(o.charCodeAt(4)!==100)break;case 969:case 942:return`-webkit-`+o+o;case 978:return`-webkit-`+o+`-moz-`+o+o;case 1019:case 983:return`-webkit-`+o+`-moz-`+o+`-ms-`+o+o;case 883:if(o.charCodeAt(8)===45)return`-webkit-`+o+o;if(0<o.indexOf(`image-set(`,11))return o.replace(D,`$1-webkit-$2`)+o;break;case 932:if(o.charCodeAt(4)===45)switch(o.charCodeAt(5)){case 103:return`-webkit-box-`+o.replace(`-grow`,``)+`-webkit-`+o+`-ms-`+o.replace(`grow`,`positive`)+o;case 115:return`-webkit-`+o+`-ms-`+o.replace(`shrink`,`negative`)+o;case 98:return`-webkit-`+o+`-ms-`+o.replace(`basis`,`preferred-size`)+o}return`-webkit-`+o+`-ms-`+o+o;case 964:return`-webkit-`+o+`-ms-flex-`+o+o;case 1023:if(o.charCodeAt(8)!==99)break;return c=o.substring(o.indexOf(`:`,15)).replace(`flex-`,``).replace(`space-between`,`justify`),`-webkit-box-pack`+c+`-webkit-`+o+`-ms-flex-pack`+c+o;case 1005:return m.test(o)?o.replace(p,`:-webkit-`)+o.replace(p,`:-moz-`)+o:o;case 1e3:switch(c=o.substring(13).trim(),t=c.indexOf(`-`)+1,c.charCodeAt(0)+c.charCodeAt(t)){case 226:c=o.replace(x,`tb`);break;case 232:c=o.replace(x,`tb-rl`);break;case 220:c=o.replace(x,`lr`);break;default:return o}return`-webkit-`+o+`-ms-`+c+o;case 1017:if(o.indexOf(`sticky`,9)===-1)break;case 975:switch(t=(o=e).length-10,c=(o.charCodeAt(t)===33?o.substring(0,t):o).substring(e.indexOf(`:`,7)+1).trim(),s=c.charCodeAt(0)+(c.charCodeAt(7)|0)){case 203:if(111>c.charCodeAt(8))break;case 115:o=o.replace(c,`-webkit-`+c)+`;`+o;break;case 207:case 102:o=o.replace(c,`-webkit-`+(102<s?`inline-`:``)+`box`)+`;`+o.replace(c,`-webkit-`+c)+`;`+o.replace(c,`-ms-`+c+`box`)+`;`+o}return o+`;`;case 938:if(o.charCodeAt(5)===45)switch(o.charCodeAt(6)){case 105:return c=o.replace(`-items`,``),`-webkit-`+o+`-webkit-box-`+c+`-ms-flex-`+c+o;case 115:return`-webkit-`+o+`-ms-flex-item-`+o.replace(w,``)+o;default:return`-webkit-`+o+`-ms-flex-line-pack`+o.replace(`align-content`,``).replace(w,``)+o}break;case 973:case 989:if(o.charCodeAt(3)!==45||o.charCodeAt(4)===122)break;case 931:case 953:if(!0===E.test(e))return(c=e.substring(e.indexOf(`:`)+1)).charCodeAt(0)===115?i(e.replace(`stretch`,`fill-available`),t,n,r).replace(`:fill-available`,`:stretch`):o.replace(c,`-webkit-`+c)+o.replace(c,`-moz-`+c.replace(`fill-`,``))+o;break;case 962:if(o=`-webkit-`+o+(o.charCodeAt(5)===102?`-ms-`+o:``)+o,n+r===211&&o.charCodeAt(13)===105&&0<o.indexOf(`transform`,10))return o.substring(0,o.indexOf(`;`,27)+1).replace(h,`$1-webkit-$2`)+o}return o}function a(e,t){var n=e.indexOf(t===1?`:`:`{`),r=e.substring(0,t===3?10:n);return n=e.substring(n+1,e.length-1),F(t===2?r.replace(T,`$1`):r,n,t)}function o(e,t){var n=i(t,t.charCodeAt(0),t.charCodeAt(1),t.charCodeAt(2));return n===t+`;`?`(`+t+`)`:n.replace(C,` or ($1)`).substring(4)}function s(e,t,n,r,i,a,o,s,c,l){for(var d=0,f=t,p;d<P;++d)switch(p=N[d].call(u,e,f,n,r,i,a,o,s,c,l)){case void 0:case!1:case!0:case null:break;default:f=p}if(f!==t)return f}function c(e){switch(e){case void 0:case null:P=N.length=0;break;default:if(typeof e==`function`)N[P++]=e;else if(typeof e==`object`)for(var t=0,n=e.length;t<n;++t)c(e[t]);else ee=!!e|0}return c}function l(e){return(e=e.prefix)!==void 0&&(F=null,e?typeof e==`function`?(j=2,F=e):j=1:j=0),l}function u(e,n){var r=e;if(33>r.charCodeAt(0)&&(r=r.trim()),I=r,r=[I],0<P){var i=s(-1,n,r,r,k,O,0,0,0,0);i!==void 0&&typeof i==`string`&&(n=i)}var a=t(M,r,n,0,0);return 0<P&&(i=s(-2,a,r,r,k,O,a.length,0,0,0))!==void 0&&(a=i),I=``,A=0,O=k=1,a}var d=/^\0+/g,f=/[\0\r\f]/g,p=/: */g,m=/zoo|gra/,h=/([,: ])(transform)/g,g=/,\r+?/g,_=/([\t\r\n ])*\f?&/g,v=/@(k\w+)\s*(\S*)\s*/,y=/::(place)/g,b=/:(read-only)/g,x=/[svh]\w+-[tblr]{2}/,S=/\(\s*(.*)\s*\)/g,C=/([\s\S]*?);/g,w=/-self|flex-/g,T=/[^]*?(:[rp][el]a[\w-]+)[^]*/,E=/stretch|:\s*\w+\-(?:conte|avail)/,D=/([^-])(image-set\()/,O=1,k=1,A=0,j=1,M=[],N=[],P=0,F=null,ee=0,I=``;return u.use=c,u.set=l,e!==void 0&&l(e),u}var on={animationIterationCount:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},sn=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,cn=function(e){var t=Object.create(null);return function(n){return t[n]===void 0&&(t[n]=e(n)),t[n]}}(function(e){return sn.test(e)||e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)<91});function ln(){return(ln=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}var un=function(e,t){for(var n=[e[0]],r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n},dn=function(e){return typeof e==`object`&&!!e&&(e.toString?e.toString():Object.prototype.toString.call(e))===`[object Object]`&&!nn.typeOf(e)},fn=Object.freeze([]),pn=Object.freeze({});function mn(e){return typeof e==`function`}function hn(e){return e.displayName||e.name||`Component`}function gn(e){return e&&typeof e.styledComponentId==`string`}var _n=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,er=typeof window<`u`&&`HTMLElement`in window,tr=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:typeof process<`u`&&({}.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&{}.REACT_APP_SC_DISABLE_SPEEDY!==``?{}.REACT_APP_SC_DISABLE_SPEEDY!==`false`&&{}.REACT_APP_SC_DISABLE_SPEEDY:{}.SC_DISABLE_SPEEDY!==void 0&&{}.SC_DISABLE_SPEEDY!==``&&{}.SC_DISABLE_SPEEDY!==`false`&&{}.SC_DISABLE_SPEEDY)),nr={};function rr(e){var t=[...arguments].slice(1);throw Error(`An error occurred. See https://git.io/JUIaE#`+e+` for more information.`+(t.length>0?` Args: `+t.join(`, `):``))}var ir=function(){function e(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}var t=e.prototype;return t.indexOfGroup=function(e){for(var t=0,n=0;n<e;n++)t+=this.groupSizes[n];return t},t.insertRules=function(e,t){if(e>=this.groupSizes.length){for(var n=this.groupSizes,r=n.length,i=r;e>=i;)(i<<=1)<0&&rr(16,``+e);this.groupSizes=new Uint32Array(i),this.groupSizes.set(n),this.length=i;for(var a=r;a<i;a++)this.groupSizes[a]=0}for(var o=this.indexOfGroup(e+1),s=0,c=t.length;s<c;s++)this.tag.insertRule(o,t[s])&&(this.groupSizes[e]++,o++)},t.clearGroup=function(e){if(e<this.length){var t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(var i=n;i<r;i++)this.tag.deleteRule(n)}},t.getGroup=function(e){var t=``;if(e>=this.length||this.groupSizes[e]===0)return t;for(var n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n,a=r;a<i;a++)t+=this.tag.getRule(a)+`/*!sc*/
`;return t},e}(),ar=new Map,or=new Map,sr=1,cr=function(e){if(ar.has(e))return ar.get(e);for(;or.has(sr);)sr++;var t=sr++;return ar.set(e,t),or.set(t,e),t},lr=function(e){return or.get(e)},ur=function(e,t){t>=sr&&(sr=t+1),ar.set(e,t),or.set(t,e)},dr=`style[`+_n+`][data-styled-version="5.3.11"]`,fr=RegExp(`^`+_n+`\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),pr=function(e,t,n){for(var r,i=n.split(`,`),a=0,o=i.length;a<o;a++)(r=i[a])&&e.registerName(t,r)},mr=function(e,t){for(var n=(t.textContent||``).split(`/*!sc*/
`),r=[],i=0,a=n.length;i<a;i++){var o=n[i].trim();if(o){var s=o.match(fr);if(s){var c=0|parseInt(s[1],10),l=s[2];c!==0&&(ur(l,c),pr(e,l,s[3]),e.getTag().insertRules(c,r)),r.length=0}else r.push(o)}}},hr=function(){return typeof __webpack_nonce__<`u`?__webpack_nonce__:null},gr=function(e){var t=document.head,n=e||t,r=document.createElement(`style`),i=function(e){for(var t=e.childNodes,n=t.length;n>=0;n--){var r=t[n];if(r&&r.nodeType===1&&r.hasAttribute(_n))return r}}(n),a=i===void 0?null:i.nextSibling;r.setAttribute(_n,`active`),r.setAttribute(`data-styled-version`,`5.3.11`);var o=hr();return o&&r.setAttribute(`nonce`,o),n.insertBefore(r,a),r},_r=function(){function e(e){var t=this.element=gr(e);t.appendChild(document.createTextNode(``)),this.sheet=function(e){if(e.sheet)return e.sheet;for(var t=document.styleSheets,n=0,r=t.length;n<r;n++){var i=t[n];if(i.ownerNode===e)return i}rr(17)}(t),this.length=0}var t=e.prototype;return t.insertRule=function(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}},t.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.getRule=function(e){var t=this.sheet.cssRules[e];return t!==void 0&&typeof t.cssText==`string`?t.cssText:``},e}(),ei=function(){function e(e){var t=this.element=gr(e);this.nodes=t.childNodes,this.length=0}var t=e.prototype;return t.insertRule=function(e,t){if(e<=this.length&&e>=0){var n=document.createTextNode(t),r=this.nodes[e];return this.element.insertBefore(n,r||null),this.length++,!0}return!1},t.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.getRule=function(e){return e<this.length?this.nodes[e].textContent:``},e}(),ti=function(){function e(e){this.rules=[],this.length=0}var t=e.prototype;return t.insertRule=function(e,t){return e<=this.length&&(this.rules.splice(e,0,t),this.length++,!0)},t.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.getRule=function(e){return e<this.length?this.rules[e]:``},e}(),ni=er,ri={isServer:!er,useCSSOMInjection:!tr},ii=function(){function e(e,t,n){e===void 0&&(e=pn),t===void 0&&(t={}),this.options=ln({},ri,{},e),this.gs=t,this.names=new Map(n),this.server=!!e.isServer,!this.server&&er&&ni&&(ni=!1,function(e){for(var t=document.querySelectorAll(dr),n=0,r=t.length;n<r;n++){var i=t[n];i&&i.getAttribute(_n)!==`active`&&(mr(e,i),i.parentNode&&i.parentNode.removeChild(i))}}(this))}e.registerId=function(e){return cr(e)};var t=e.prototype;return t.reconstructWithOptions=function(t,n){return n===void 0&&(n=!0),new e(ln({},this.options,{},t),this.gs,n&&this.names||void 0)},t.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.getTag=function(){return this.tag||=(n=(t=this.options).isServer,r=t.useCSSOMInjection,i=t.target,e=n?new ti(i):r?new _r(i):new ei(i),new ir(e));var e,t,n,r,i},t.hasNameForId=function(e,t){return this.names.has(e)&&this.names.get(e).has(t)},t.registerName=function(e,t){if(cr(e),this.names.has(e))this.names.get(e).add(t);else{var n=new Set;n.add(t),this.names.set(e,n)}},t.insertRules=function(e,t,n){this.registerName(e,t),this.getTag().insertRules(cr(e),n)},t.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.clearRules=function(e){this.getTag().clearGroup(cr(e)),this.clearNames(e)},t.clearTag=function(){this.tag=void 0},t.toString=function(){return function(e){for(var t=e.getTag(),n=t.length,r=``,i=0;i<n;i++){var a=lr(i);if(a!==void 0){var o=e.names.get(a),s=t.getGroup(i);if(o&&s&&o.size){var c=_n+`.g`+i+`[id="`+a+`"]`,l=``;o!==void 0&&o.forEach((function(e){e.length>0&&(l+=e+`,`)})),r+=``+s+c+`{content:"`+l+`"}/*!sc*/
`}}}return r}(this)},e}(),ai=/(a)(d)/gi,oi=function(e){return String.fromCharCode(e+(e>25?39:97))};function si(e){var t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=oi(t%52)+n;return(oi(t%52)+n).replace(ai,`$1-$2`)}var ci=function(e,t){for(var n=t.length;n;)e=33*e^t.charCodeAt(--n);return e},li=function(e){return ci(5381,e)};function ui(e){for(var t=0;t<e.length;t+=1){var n=e[t];if(mn(n)&&!gn(n))return!1}return!0}var di=li(`5.3.11`),fi=function(){function e(e,t,n){this.rules=e,this.staticRulesId=``,this.isStatic=(n===void 0||n.isStatic)&&ui(e),this.componentId=t,this.baseHash=ci(di,t),this.baseStyle=n,ii.registerId(t)}return e.prototype.generateAndInjectStyles=function(e,t,n){var r=this.componentId,i=[];if(this.baseStyle&&i.push(this.baseStyle.generateAndInjectStyles(e,t,n)),this.isStatic&&!n.hash){if(this.staticRulesId&&t.hasNameForId(r,this.staticRulesId))i.push(this.staticRulesId);else{var a=da(this.rules,e,t,n).join(``),o=si(ci(this.baseHash,a)>>>0);if(!t.hasNameForId(r,o)){var s=n(a,`.`+o,void 0,r);t.insertRules(r,o,s)}i.push(o),this.staticRulesId=o}}else{for(var c=this.rules.length,l=ci(this.baseHash,n.hash),u=``,d=0;d<c;d++){var f=this.rules[d];if(typeof f==`string`)u+=f;else if(f){var p=da(f,e,t,n),m=Array.isArray(p)?p.join(``):p;l=ci(l,m+d),u+=m}}if(u){var h=si(l>>>0);if(!t.hasNameForId(r,h)){var g=n(u,`.`+h,void 0,r);t.insertRules(r,h,g)}i.push(h)}}return i.join(` `)},e}(),pi=/^\s*\/\/.*$/gm,mi=[`:`,`[`,`.`,`#`];function hi(e){var t,n,r,i,a=e===void 0?pn:e,o=a.options,s=o===void 0?pn:o,c=a.plugins,l=c===void 0?fn:c,u=new an(s),d=[],f=function(e){function t(t){if(t)try{e(t+`}`)}catch{}}return function(n,r,i,a,o,s,c,l,u,d){switch(n){case 1:if(u===0&&r.charCodeAt(0)===64)return e(r+`;`),``;break;case 2:if(l===0)return r+`/*|*/`;break;case 3:switch(l){case 102:case 112:return e(i[0]+r),``;default:return r+(d===0?`/*|*/`:``)}case-2:r.split(`/*|*/}`).forEach(t)}}}((function(e){d.push(e)})),p=function(e,r,a){return r===0&&mi.indexOf(a[n.length])!==-1||a.match(i)?e:`.`+t};function m(e,a,o,s){s===void 0&&(s=`&`);var c=e.replace(pi,``),l=a&&o?o+` `+a+` { `+c+` }`:c;return t=s,n=a,r=RegExp(`\\`+n+`\\b`,`g`),i=RegExp(`(\\`+n+`\\b){2,}`),u(o||!a?``:a,l)}return u.use([].concat(l,[function(e,t,i){e===2&&i.length&&i[0].lastIndexOf(n)>0&&(i[0]=i[0].replace(r,p))},f,function(e){if(e===-2){var t=d;return d=[],t}}])),m.hash=l.length?l.reduce((function(e,t){return t.name||rr(15),ci(e,t.name)}),5381).toString():``,m}var gi=g.default.createContext();gi.Consumer;var _i=g.default.createContext(),ea=(_i.Consumer,new ii),ta=hi();function na(){return(0,g.useContext)(gi)||ea}function ra(){return(0,g.useContext)(_i)||ta}function ia(e){var t=(0,g.useState)(e.stylisPlugins),n=t[0],r=t[1],i=na(),a=(0,g.useMemo)((function(){var t=i;return e.sheet?t=e.sheet:e.target&&(t=t.reconstructWithOptions({target:e.target},!1)),e.disableCSSOMInjection&&(t=t.reconstructWithOptions({useCSSOMInjection:!1})),t}),[e.disableCSSOMInjection,e.sheet,e.target]),o=(0,g.useMemo)((function(){return hi({options:{prefix:!e.disableVendorPrefixes},plugins:n})}),[e.disableVendorPrefixes,n]);return(0,g.useEffect)((function(){(0,rn.default)(n,e.stylisPlugins)||r(e.stylisPlugins)}),[e.stylisPlugins]),g.default.createElement(gi.Provider,{value:a},g.default.createElement(_i.Provider,{value:o},e.children))}var aa=function(){function e(e,t){var n=this;this.inject=function(e,t){t===void 0&&(t=ta);var r=n.name+t.hash;e.hasNameForId(n.id,r)||e.insertRules(n.id,r,t(n.rules,r,`@keyframes`))},this.toString=function(){return rr(12,String(n.name))},this.name=e,this.id=`sc-keyframes-`+e,this.rules=t}return e.prototype.getName=function(e){return e===void 0&&(e=ta),this.name+e.hash},e}(),oa=/([A-Z])/,sa=/([A-Z])/g,ca=/^ms-/,la=function(e){return`-`+e.toLowerCase()};function ua(e){return oa.test(e)?e.replace(sa,la).replace(ca,`-ms-`):e}var V=function(e){return e==null||!1===e||e===``};function da(e,t,n,r){if(Array.isArray(e)){for(var i,a=[],o=0,s=e.length;o<s;o+=1)(i=da(e[o],t,n,r))!==``&&(Array.isArray(i)?a.push.apply(a,i):a.push(i));return a}if(V(e))return``;if(gn(e))return`.`+e.styledComponentId;if(mn(e))return typeof(c=e)!=`function`||c.prototype&&c.prototype.isReactComponent||!t?e:da(e(t),t,n,r);var c;return e instanceof aa?n?(e.inject(n,r),e.getName(r)):e:dn(e)?function e(t,n){var r,i,a=[];for(var o in t)t.hasOwnProperty(o)&&!V(t[o])&&(Array.isArray(t[o])&&t[o].isCss||mn(t[o])?a.push(ua(o)+`:`,t[o],`;`):dn(t[o])?a.push.apply(a,e(t[o],o)):a.push(ua(o)+`: `+(r=o,(i=t[o])==null||typeof i==`boolean`||i===``?``:typeof i!=`number`||i===0||r in on||r.startsWith(`--`)?String(i).trim():i+`px`)+`;`));return n?[n+` {`].concat(a,[`}`]):a}(e):e.toString()}var fa=function(e){return Array.isArray(e)&&(e.isCss=!0),e};function pa(e){var t=[...arguments].slice(1);return mn(e)||dn(e)?fa(da(un(fn,[e].concat(t)))):t.length===0&&e.length===1&&typeof e[0]==`string`?e:fa(da(un(e,t)))}var ma=function(e,t,n){return n===void 0&&(n=pn),e.theme!==n.theme&&e.theme||t||n.theme},ha=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,ga=/(^-|-$)/g;function _a(e){return e.replace(ha,`-`).replace(ga,``)}var eo=function(e){return si(li(e)>>>0)};function to(e){return typeof e==`string`}var no=function(e){return typeof e==`function`||typeof e==`object`&&!!e&&!Array.isArray(e)},ro=function(e){return e!==`__proto__`&&e!==`constructor`&&e!==`prototype`};function io(e,t,n){var r=e[n];no(t)&&no(r)?ao(r,t):e[n]=t}function ao(e){for(var t=[...arguments].slice(1),n=0,r=t;n<r.length;n++){var i=r[n];if(no(i))for(var a in i)ro(a)&&io(e,i[a],a)}return e}var oo=g.default.createContext();oo.Consumer;function so(e){var t=(0,g.useContext)(oo),n=(0,g.useMemo)((function(){return function(e,t){return e?mn(e)?e(t):Array.isArray(e)||typeof e!=`object`?rr(8):t?ln({},t,{},e):e:rr(14)}(e.theme,t)}),[e.theme,t]);return e.children?g.default.createElement(oo.Provider,{value:n},e.children):null}var co={};function lo(e,t,n){var r=gn(e),i=!to(e),a=t.attrs,o=a===void 0?fn:a,s=t.componentId,c=s===void 0?function(e,t){var n=typeof e==`string`?_a(e):`sc`;co[n]=(co[n]||0)+1;var r=n+`-`+eo(`5.3.11`+n+co[n]);return t?t+`-`+r:r}(t.displayName,t.parentComponentId):s,l=t.displayName,u=l===void 0?to(e)?`styled.`+e:`Styled(`+hn(e)+`)`:l,d=t.displayName&&t.componentId?_a(t.displayName)+`-`+t.componentId:t.componentId||c,f=r&&e.attrs?Array.prototype.concat(e.attrs,o).filter(Boolean):o,p=t.shouldForwardProp;r&&e.shouldForwardProp&&(p=t.shouldForwardProp?function(n,r,i){return e.shouldForwardProp(n,r,i)&&t.shouldForwardProp(n,r,i)}:e.shouldForwardProp);var m,h=new fi(n,d,r?e.componentStyle:void 0),_=h.isStatic&&o.length===0,v=function(e,t){return function(e,t,n,r){var i=e.attrs,a=e.componentStyle,o=e.defaultProps,s=e.foldedComponentIds,c=e.shouldForwardProp,l=e.styledComponentId,u=e.target,d=function(e,t,n){e===void 0&&(e=pn);var r=ln({},t,{theme:e}),i={};return n.forEach((function(e){var t,n,a,o=e;for(t in mn(o)&&(o=o(r)),o)r[t]=i[t]=t===`className`?(n=i[t],a=o[t],n&&a?n+` `+a:n||a):o[t]})),[r,i]}(ma(t,(0,g.useContext)(oo),o)||pn,t,i),f=d[0],p=d[1],m=function(e,t,n,r){var i=na(),a=ra();return t?e.generateAndInjectStyles(pn,i,a):e.generateAndInjectStyles(n,i,a)}(a,r,f,void 0),h=p.$as||t.$as||p.as||t.as||u,_=to(h),v=p===t?t:ln({},t,{},p),y={};for(var b in v)b[0]!==`$`&&b!==`as`&&(b===`forwardedAs`?y.as=v[b]:(c?c(b,cn,h):!_||cn(b))&&(y[b]=v[b]));return t.style&&p.style!==t.style&&(y.style=ln({},t.style,{},p.style)),y.className=Array.prototype.concat(s,l,m===l?null:m,t.className,p.className).filter(Boolean).join(` `),y.ref=n,(0,g.createElement)(h,y)}(m,e,t,_)};return v.displayName=u,(m=g.default.forwardRef(v)).attrs=f,m.componentStyle=h,m.displayName=u,m.shouldForwardProp=p,m.foldedComponentIds=r?Array.prototype.concat(e.foldedComponentIds,e.styledComponentId):fn,m.styledComponentId=d,m.target=r?e.target:e,m.withComponent=function(e){var r=t.componentId,i=function(e,t){if(e==null)return{};var n,r,i={},a=Object.keys(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)>=0||(i[n]=e[n]);return i}(t,[`componentId`]),a=r&&r+`-`+(to(e)?e:_a(hn(e)));return lo(e,ln({},i,{attrs:f,componentId:a}),n)},Object.defineProperty(m,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(t){this._foldedDefaultProps=r?ao({},e.defaultProps,t):t}}),Object.defineProperty(m,"toString",{value:function(){return`.`+m.styledComponentId}}),i&&(0,ae.default)(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0,withComponent:!0}),m}var H=function(e){return function e(t,n,r){if(r===void 0&&(r=pn),!nn.isValidElementType(n))return rr(1,String(n));var i=function(){return t(n,r,pa.apply(void 0,arguments))};return i.withConfig=function(i){return e(t,n,ln({},r,{},i))},i.attrs=function(i){return e(t,n,ln({},r,{attrs:Array.prototype.concat(r.attrs,i).filter(Boolean)}))},i}(lo,e)};`a.abbr.address.area.article.aside.audio.b.base.bdi.bdo.big.blockquote.body.br.button.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.keygen.label.legend.li.link.main.map.mark.marquee.menu.menuitem.meta.meter.nav.noscript.object.ol.optgroup.option.output.p.param.picture.pre.progress.q.rp.rt.ruby.s.samp.script.section.select.small.source.span.strong.style.sub.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.title.tr.track.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.text.textPath.tspan`.split(`.`).forEach((function(e){H[e]=H(e)}));var uo=function(){function e(e,t){this.rules=e,this.componentId=t,this.isStatic=ui(e),ii.registerId(this.componentId+1)}var t=e.prototype;return t.createStyles=function(e,t,n,r){var i=r(da(this.rules,t,n,r).join(``),``),a=this.componentId+e;n.insertRules(a,a,i)},t.removeStyles=function(e,t){t.clearRules(this.componentId+e)},t.renderStyles=function(e,t,n,r){e>2&&ii.registerId(this.componentId+e),this.removeStyles(e,n),this.createStyles(e,t,n,r)},e}();(function(){function e(){var e=this;this._emitSheetCSS=function(){var t=e.instance.toString();if(!t)return``;var n=hr();return`<style `+[n&&`nonce="`+n+`"`,_n+`="true"`,`data-styled-version="5.3.11"`].filter(Boolean).join(` `)+`>`+t+`</style>`},this.getStyleTags=function(){return e.sealed?rr(2):e._emitSheetCSS()},this.getStyleElement=function(){var t;if(e.sealed)return rr(2);var n=((t={})[_n]=``,t[`data-styled-version`]=`5.3.11`,t.dangerouslySetInnerHTML={__html:e.instance.toString()},t),r=hr();return r&&(n.nonce=r),[g.default.createElement(`style`,ln({},n,{key:`sc-0-0`}))]},this.seal=function(){e.sealed=!0},this.instance=new ii({isServer:!0}),this.sealed=!1}var t=e.prototype;return t.collectStyles=function(e){return this.sealed?rr(2):g.default.createElement(ia,{sheet:this.instance},e)},t.interleaveWithNodeStream=function(e){return rr(3)},e})();var fo=e(((e,t)=>{var n;(function(){var e={}.hasOwnProperty;function r(){for(var e=``,t=0;t<arguments.length;t++){var n=arguments[t];n&&(e=a(e,i(n)))}return e}function i(t){if(typeof t==`string`||typeof t==`number`)return t;if(typeof t!=`object`)return``;if(Array.isArray(t))return r.apply(null,t);if(t.toString!==Object.prototype.toString&&!t.toString.toString().includes(`[native code]`))return t.toString();var n=``;for(var i in t)e.call(t,i)&&t[i]&&(n=a(n,i));return n}function a(e,t){return t?e?e+` `+t:e+t:e}t!==void 0&&t.exports?(r.default=r,t.exports=r):typeof n==`function`&&typeof n.amd==`object`&&n.amd?n(`classnames`,[],function(){return r}):window.classNames=r})()}));e(((e,t)=>{t.exports=function(e,t,n,r,i,a,o,s){if(!e){var c;if(t===void 0)c=Error(`Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.`);else{var l=[n,r,i,a,o,s],u=0;c=Error(t.replace(/%s/g,function(){return l[u++]})),c.name=`Invariant Violation`}throw c.framesToPop=1,c}}}))();function po(e){return`default`+e.charAt(0).toUpperCase()+e.substr(1)}function mo(e){var t=function(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return typeof t==`symbol`?t:String(t)}function ho(e,t){return Object.keys(t).reduce(function(n,r){var i,a=n[po(r)],o=n[r],s=z(n,[po(r),r].map(mo)),c=t[r],l=function(e,t,n){var r=(0,g.useRef)(e!==void 0),i=(0,g.useState)(t),a=i[0],o=i[1],s=e!==void 0,c=r.current;return r.current=s,!s&&c&&a!==t&&o(t),[s?e:a,(0,g.useCallback)(function(e){var t=[...arguments].slice(1);n&&n.apply(void 0,[e].concat(t)),o(e)},[n])]}(o,a,e[c]),u=l[0],d=l[1];return C({},s,(i={},i[r]=u,i[c]=d,i))},e)}var go=g.default.createContext({});go.Consumer,go.Provider;function U(e,t){var n=(0,g.useContext)(go);return e||n[t]||t}var _o=g.default.createContext(null),es=function(e,t){return t===void 0&&(t=null),e==null?t||null:String(e)},ts=/([A-Z])/g,ns=/^ms-/;function rs(e){return e.replace(ts,`-$1`).toLowerCase().replace(ns,`-ms-`)}var is=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function as(e,t){var n=``,r=``;if(typeof t==`string`)return e.style.getPropertyValue(rs(t))||function(e){var t=e&&e.ownerDocument||document;return t&&t.defaultView||window}(e).getComputedStyle(e,void 0).getPropertyValue(rs(t));Object.keys(t).forEach(function(i){var a=t[i];!a&&a!==0?e.style.removeProperty(rs(i)):i&&is.test(i)?r+=i+`(`+a+`) `:n+=rs(i)+`: `+a+`;`}),r&&(n+=`transform: `+r+`;`),e.style.cssText+=`;`+n}var os={disabled:!1},ss=g.default.createContext(null),cs=`unmounted`,ls=`exited`,us=`entering`,ds=`entered`,fs=`exiting`,ps=function(e){function t(t,n){var r=e.call(this,t,n)||this,i=n&&!n.isMounting?t.enter:t.appear,a;return r.appearStatus=null,t.in?i?(a=ls,r.appearStatus=us):a=ds:a=t.unmountOnExit||t.mountOnEnter?cs:ls,r.state={status:a},r.nextCallback=null,r}y(t,e),t.getDerivedStateFromProps=function(e,t){return e.in&&t.status===`unmounted`?{status:ls}:null};var n=t.prototype;return n.componentDidMount=function(){this.updateStatus(!0,this.appearStatus)},n.componentDidUpdate=function(e){var t=null;if(e!==this.props){var n=this.state.status;this.props.in?n!==`entering`&&n!==`entered`&&(t=us):(n===`entering`||n===`entered`)&&(t=fs)}this.updateStatus(!1,t)},n.componentWillUnmount=function(){this.cancelNextCallback()},n.getTimeouts=function(){var e=this.props.timeout,t=n=r=e,n,r;return e!=null&&typeof e!=`number`&&(t=e.exit,n=e.enter,r=e.appear===void 0?n:e.appear),{exit:t,enter:n,appear:r}},n.updateStatus=function(e,t){if(e===void 0&&(e=!1),t!==null){if(this.cancelNextCallback(),t===`entering`){if(this.props.unmountOnExit||this.props.mountOnEnter){var n=this.props.nodeRef?this.props.nodeRef.current:_.default.findDOMNode(this);n&&n.scrollTop}this.performEnter(e)}else this.performExit()}else this.props.unmountOnExit&&this.state.status===`exited`&&this.setState({status:cs})},n.performEnter=function(e){var t=this,n=this.props.enter,r=this.context?this.context.isMounting:e,i=this.props.nodeRef?[r]:[_.default.findDOMNode(this),r],a=i[0],o=i[1],s=this.getTimeouts(),c=r?s.appear:s.enter;!e&&!n||os.disabled?this.safeSetState({status:ds},function(){t.props.onEntered(a)}):(this.props.onEnter(a,o),this.safeSetState({status:us},function(){t.props.onEntering(a,o),t.onTransitionEnd(c,function(){t.safeSetState({status:ds},function(){t.props.onEntered(a,o)})})}))},n.performExit=function(){var e=this,t=this.props.exit,n=this.getTimeouts(),r=this.props.nodeRef?void 0:_.default.findDOMNode(this);!t||os.disabled?this.safeSetState({status:ls},function(){e.props.onExited(r)}):(this.props.onExit(r),this.safeSetState({status:fs},function(){e.props.onExiting(r),e.onTransitionEnd(n.exit,function(){e.safeSetState({status:ls},function(){e.props.onExited(r)})})}))},n.cancelNextCallback=function(){this.nextCallback!==null&&(this.nextCallback.cancel(),this.nextCallback=null)},n.safeSetState=function(e,t){t=this.setNextCallback(t),this.setState(e,t)},n.setNextCallback=function(e){var t=this,n=!0;return this.nextCallback=function(r){n&&(n=!1,t.nextCallback=null,e(r))},this.nextCallback.cancel=function(){n=!1},this.nextCallback},n.onTransitionEnd=function(e,t){this.setNextCallback(t);var n=this.props.nodeRef?this.props.nodeRef.current:_.default.findDOMNode(this),r=e==null&&!this.props.addEndListener;if(!n||r)setTimeout(this.nextCallback,0);else{if(this.props.addEndListener){var i=this.props.nodeRef?[this.nextCallback]:[n,this.nextCallback],a=i[0],o=i[1];this.props.addEndListener(a,o)}e!=null&&setTimeout(this.nextCallback,e)}},n.render=function(){var e=this.state.status;if(e===`unmounted`)return null;var t=this.props,n=t.children;t.in,t.mountOnEnter,t.unmountOnExit,t.appear,t.enter,t.exit,t.timeout,t.addEndListener,t.onEnter,t.onEntering,t.onEntered,t.onExit,t.onExiting,t.onExited,t.nodeRef;var r=z(t,[`children`,`in`,`mountOnEnter`,`unmountOnExit`,`appear`,`enter`,`exit`,`timeout`,`addEndListener`,`onEnter`,`onEntering`,`onEntered`,`onExit`,`onExiting`,`onExited`,`nodeRef`]);return g.default.createElement(ss.Provider,{value:null},typeof n==`function`?n(e,r):g.default.cloneElement(g.Children.only(n),r))},t}(g.Component);function ms(){}ps.contextType=ss,ps.propTypes={},ps.defaultProps={in:!1,mountOnEnter:!1,unmountOnExit:!1,appear:!1,enter:!0,exit:!0,onEnter:ms,onEntering:ms,onEntered:ms,onExit:ms,onExiting:ms,onExited:ms},ps.UNMOUNTED=cs,ps.EXITED=ls,ps.ENTERING=us,ps.ENTERED=ds,ps.EXITING=fs;var hs=!!(typeof window<`u`&&window.document&&window.document.createElement),gs=!1,_s=!1;try{var ec={get passive(){return gs=!0},get once(){return _s=gs=!0}};hs&&(window.addEventListener(`test`,ec,ec),window.removeEventListener(`test`,ec,!0))}catch{}function tc(e,t,n,r){return function(e,t,n,r){if(r&&typeof r!=`boolean`&&!_s){var i=r.once,a=r.capture,o=n;!_s&&i&&(o=n.__once||function e(r){this.removeEventListener(t,e,a),n.call(this,r)},n.__once=o),e.addEventListener(t,o,gs?r:a)}e.addEventListener(t,n,r)}(e,t,n,r),function(){(function(e,t,n,r){var i=r&&typeof r!=`boolean`?r.capture:r;e.removeEventListener(t,n,i),n.__once&&e.removeEventListener(t,n.__once,i)})(e,t,n,r)}}function nc(e,t){var n=as(e,t)||``,r=n.indexOf(`ms`)===-1?1e3:1;return parseFloat(n)*r}function rc(e,t){var n=function(e,t,n,r){n??=function(e){var t=as(e,`transitionDuration`)||``,n=t.indexOf(`ms`)===-1?1e3:1;return parseFloat(t)*n}(e)||0;var i=function(e,t,n){n===void 0&&(n=5);var r=!1,i=setTimeout(function(){r||function(e,t,n,r){if(n===void 0&&(n=!1),r===void 0&&(r=!0),e){var i=document.createEvent(`HTMLEvents`);i.initEvent(t,n,r),e.dispatchEvent(i)}}(e,`transitionend`,!0)},t+n),a=tc(e,`transitionend`,function(){r=!0},{once:!0});return function(){clearTimeout(i),a()}}(e,n,r),a=tc(e,`transitionend`,t);return function(){i(),a()}}(e,function(r){r.target===e&&(n(),t(r))},nc(e,`transitionDuration`)+nc(e,`transitionDelay`))}function ic(){return[...arguments].filter(function(e){return e!=null}).reduce(function(e,t){if(typeof t!=`function`)throw Error(`Invalid Argument Type, must only provide functions, undefined, or null.`);return e===null?t:function(){var n=[...arguments];e.apply(this,n),t.apply(this,n)}},null)}var ac=t(fo()),oc=[`onEnter`,`onEntering`,`onEntered`,`onExit`,`onExiting`,`className`,`children`,`dimension`,`getDimensionValue`],sc,cc={height:[`marginTop`,`marginBottom`],width:[`marginLeft`,`marginRight`]};function lc(e,t){var n=t[`offset`+e[0].toUpperCase()+e.slice(1)],r=cc[e];return n+parseInt(as(t,r[0]),10)+parseInt(as(t,r[1]),10)}var uc=(sc={},sc[ls]=`collapse`,sc[fs]=`collapsing`,sc[us]=`collapsing`,sc[ds]=`collapse show`,sc),dc={in:!1,timeout:300,mountOnEnter:!1,unmountOnExit:!1,appear:!1,getDimensionValue:lc},fc=g.default.forwardRef(function(e,t){var n=e.onEnter,r=e.onEntering,i=e.onEntered,a=e.onExit,o=e.onExiting,s=e.className,c=e.children,l=e.dimension,u=l===void 0?`height`:l,d=e.getDimensionValue,f=d===void 0?lc:d,p=z(e,oc),m=typeof u==`function`?u():u,h=(0,g.useMemo)(function(){return ic(function(e){e.style[m]=`0`},n)},[m,n]),_=(0,g.useMemo)(function(){return ic(function(e){var t=`scroll`+m[0].toUpperCase()+m.slice(1);e.style[m]=e[t]+`px`},r)},[m,r]),v=(0,g.useMemo)(function(){return ic(function(e){e.style[m]=null},i)},[m,i]),y=(0,g.useMemo)(function(){return ic(function(e){e.style[m]=f(m,e)+`px`,e.offsetHeight},a)},[a,f,m]),b=(0,g.useMemo)(function(){return ic(function(e){e.style[m]=null},o)},[m,o]);return g.default.createElement(ps,C({ref:t,addEndListener:rc},p,{"aria-expanded":p.role?p.in:null,onEnter:h,onEntering:_,onEntered:v,onExit:y,onExiting:b}),function(e,t){return g.default.cloneElement(c,C({},t,{className:(0,ac.default)(s,c.props.className,uc[e],m===`width`&&`width`)}))})});fc.defaultProps=dc;function pc(e){let t=function(e){let t=(0,g.useRef)(e);return(0,g.useEffect)(()=>{t.current=e},[e]),t}(e);return(0,g.useCallback)(function(...e){return t.current&&t.current(...e)},[t])}var mc=/-(.)/g,hc=[`className`,`bsPrefix`,`as`],gc=[`as`,`disabled`,`onKeyDown`];function _c(e){return!e||e.trim()===`#`}var el=g.default.forwardRef(function(e,t){var n=e.as,r=n===void 0?`a`:n,i=e.disabled,a=e.onKeyDown,o=z(e,gc),s=function(e){var t=o.href,n=o.onClick;(i||_c(t))&&e.preventDefault(),i?e.stopPropagation():n&&n(e)};return _c(o.href)&&(o.role=o.role||`button`,o.href=o.href||`#`),i&&(o.tabIndex=-1,o[`aria-disabled`]=!0),g.default.createElement(r,C({ref:t},o,{onClick:s,onKeyDown:ic(function(e){e.key===` `&&(e.preventDefault(),s(e))},a)}))});el.displayName=`SafeAnchor`;var tl=g.default.createContext(null);tl.displayName=`CardContext`;var nl=Function.prototype.bind.call(Function.prototype.call,[].slice),rl=e(((e,t)=>{t.exports=function(){}})),il=g.default.createContext(null);il.displayName=`NavContext`;var al=e=>!e||typeof e==`function`?e:t=>{e.current=t},ol=g.default.createContext(null);ol.displayName=`NavbarContext`;var sl=e(((e,t)=>{Object.defineProperty(e,"__esModule",{value:!0}),e.default=function(e){function t(t,n,r,i,a,o){var s=i||`<<anonymous>>`,c=o||r;if(n[r]==null)return t?Error(`Required `+a+" `"+c+"` was not specified in `"+s+"`."):null;var l=[...arguments].slice(6);return e.apply(void 0,[n,r,s,a,c].concat(l))}var n=t.bind(null,!1);return n.isRequired=t.bind(null,!0),n},t.exports=e.default})),cl=e(((e,t)=>{var n;Object.defineProperty(e,"__esModule",{value:!0}),e.default=function(){var e=[...arguments];return(0,r.default)(function(){var t=[...arguments],n=null;return e.forEach(function(e){if(n==null){var r=e.apply(void 0,t);r!=null&&(n=r)}}),n})};var r=(n=sl())&&n.__esModule?n:{default:n};t.exports=e.default})),ll=[`bsPrefix`,`fluid`,`as`,`className`],ul={fluid:!1},dl=g.default.forwardRef(function(e,t){var n=e.bsPrefix,r=e.fluid,i=e.as,a=i===void 0?`div`:i,o=e.className,s=z(e,ll),c=U(n,`container`),l=typeof r==`string`?`-`+r:`-fluid`;return g.default.createElement(a,C({ref:t},s,{className:(0,ac.default)(o,r?``+c+l:c)}))});dl.displayName=`Container`,dl.defaultProps=ul;var fl=g.default.createContext(null),pl=[`as`,`onSelect`,`activeKey`,`role`,`onKeyDown`],ml=function(){},hl=g.default.forwardRef(function(e,t){var n=e.as,r=n===void 0?`ul`:n,i=e.onSelect,a=e.activeKey,o=e.role,s=e.onKeyDown,c=z(e,pl),l=function(){let[,e]=(0,g.useReducer)(e=>!e,!1);return e}(),u=(0,g.useRef)(!1),d=(0,g.useContext)(_o),f=(0,g.useContext)(fl),p,m;f&&(o||=`tablist`,a=f.activeKey,p=f.getControlledId,m=f.getControllerId);var h=(0,g.useRef)(null),_=function(e){var t=h.current;if(!t)return null;var n=nl(t.querySelectorAll(`[data-rb-event-key]:not(.disabled)`)),r=t.querySelector(`.active`);if(!r)return null;var i=n.indexOf(r);if(i===-1)return null;var a=i+e;return a>=n.length&&(a=0),a<0&&(a=n.length-1),n[a]},v=function(e,t){e!=null&&(i&&i(e,t),d&&d(e,t))},y=function(e){s&&s(e);var t;switch(e.key){case`ArrowLeft`:case`ArrowUp`:t=_(-1);break;case`ArrowRight`:case`ArrowDown`:t=_(1);break;default:return}t&&(e.preventDefault(),v(t.dataset.rbEventKey,e),u.current=!0,l())};(0,g.useEffect)(function(){if(h.current&&u.current){var e=h.current.querySelector(`[data-rb-event-key].active`);e&&e.focus()}u.current=!1});var b=function(e,t){return(0,g.useMemo)(()=>function(e,t){let n=al(e),r=al(t);return e=>{n&&n(e),r&&r(e)}}(e,t),[e,t])}(t,h);return g.default.createElement(_o.Provider,{value:v},g.default.createElement(il.Provider,{value:{role:o,activeKey:es(a),getControlledId:p||ml,getControllerId:m||ml}},g.default.createElement(r,C({},c,{onKeyDown:y,ref:b,role:o}))))});rl();var gl=[`active`,`className`,`eventKey`,`onSelect`,`onClick`,`as`],_l={disabled:!1},eu=g.default.forwardRef(function(e,t){var n=e.active,r=e.className,i=e.eventKey,a=e.onSelect,o=e.onClick,s=e.as,c=z(e,gl),l=es(i,c.href),u=(0,g.useContext)(_o),d=(0,g.useContext)(il),f=n;if(d){!c.role&&d.role===`tablist`&&(c.role=`tab`);var p=d.getControllerId(l),m=d.getControlledId(l);c[`data-rb-event-key`]=l,c.id=p||c.id,c[`aria-controls`]=m||c[`aria-controls`],f=n==null&&l!=null?d.activeKey===l:n}c.role===`tab`&&(c.disabled&&(c.tabIndex=-1,c[`aria-disabled`]=!0),c[`aria-selected`]=f);var h=pc(function(e){o&&o(e),l!=null&&(a&&a(l,e),u&&u(l,e))});return g.default.createElement(s,C({},c,{ref:t,onClick:h,className:(0,ac.default)(r,f&&`active`)}))});eu.defaultProps=_l;var tu=[`bsPrefix`,`className`,`children`,`as`],nu=g.default.forwardRef(function(e,t){var n=e.bsPrefix,r=e.className,i=e.children,a=e.as,o=a===void 0?`div`:a,s=z(e,tu);return n=U(n,`nav-item`),g.default.createElement(o,C({},s,{ref:t,className:(0,ac.default)(r,n)}),i)});nu.displayName=`NavItem`;var ru=[`bsPrefix`,`disabled`,`className`,`href`,`eventKey`,`onSelect`,`as`],iu={disabled:!1,as:el},au=g.default.forwardRef(function(e,t){var n=e.bsPrefix,r=e.disabled,i=e.className,a=e.href,o=e.eventKey,s=e.onSelect,c=e.as,l=z(e,ru);return n=U(n,`nav-link`),g.default.createElement(eu,C({},l,{href:a,ref:t,eventKey:o,as:c,disabled:r,onSelect:s,className:(0,ac.default)(i,n,r&&`disabled`)}))});au.displayName=`NavLink`,au.defaultProps=iu,cl();var ou=[`as`,`bsPrefix`,`variant`,`fill`,`justify`,`navbar`,`navbarScroll`,`className`,`children`,`activeKey`],su={justify:!1,fill:!1},cu=g.default.forwardRef(function(e,t){var n,r=ho(e,{activeKey:`onSelect`}),i=r.as,a=i===void 0?`div`:i,o=r.bsPrefix,s=r.variant,c=r.fill,l=r.justify,u=r.navbar,d=r.navbarScroll,f=r.className,p=r.children,m=r.activeKey,h=z(r,ou),_=U(o,`nav`),v,y,b=!1,x=(0,g.useContext)(ol),S=(0,g.useContext)(tl);return x?(v=x.bsPrefix,b=u??!0):S&&(y=S.cardHeaderBsPrefix),g.default.createElement(hl,C({as:a,ref:t,activeKey:m,className:(0,ac.default)(f,(n={},n[_]=!b,n[v+`-nav`]=b,n[v+`-nav-scroll`]=b&&d,n[y+`-`+s]=!!y,n[_+`-`+s]=!!s,n[_+`-fill`]=c,n[_+`-justified`]=l,n))},h),p)});cu.displayName=`Nav`,cu.defaultProps=su,cu.Item=nu,cu.Link=au;var lu=[`bsPrefix`,`className`,`as`],uu=g.default.forwardRef(function(e,t){var n=e.bsPrefix,r=e.className,i=e.as,a=z(e,lu);n=U(n,`navbar-brand`);var o=i||(a.href?`a`:`span`);return g.default.createElement(o,C({},a,{ref:t,className:(0,ac.default)(r,n)}))});uu.displayName=`NavbarBrand`;var du=[`children`,`bsPrefix`],fu=g.default.forwardRef(function(e,t){var n=e.children,r=e.bsPrefix,i=z(e,du);return r=U(r,`navbar-collapse`),g.default.createElement(ol.Consumer,null,function(e){return g.default.createElement(fc,C({in:!!(e&&e.expanded)},i),g.default.createElement(`div`,{ref:t,className:r},n))})});fu.displayName=`NavbarCollapse`;var pu=[`bsPrefix`,`className`,`children`,`label`,`as`,`onClick`],mu={label:`Toggle navigation`},hu=g.default.forwardRef(function(e,t){var n=e.bsPrefix,r=e.className,i=e.children,a=e.label,o=e.as,s=o===void 0?`button`:o,c=e.onClick,l=z(e,pu);n=U(n,`navbar-toggler`);var u=(0,g.useContext)(ol)||{},d=u.onToggle,f=u.expanded,p=pc(function(e){c&&c(e),d&&d()});return s===`button`&&(l.type=`button`),g.default.createElement(s,C({},l,{ref:t,onClick:p,"aria-label":a,className:(0,ac.default)(r,n,!f&&`collapsed`)}),i||g.default.createElement(`span`,{className:n+`-icon`}))});hu.displayName=`NavbarToggle`,hu.defaultProps=mu;var gu=[`bsPrefix`,`expand`,`variant`,`bg`,`fixed`,`sticky`,`className`,`children`,`as`,`expanded`,`onToggle`,`onSelect`,`collapseOnSelect`],W=function(e,t){var n=t===void 0?{}:t,r=n.displayName,i=r===void 0?function(e){return e[0].toUpperCase()+e.replace(mc,function(e,t){return t.toUpperCase()}).slice(1)}(e):r,a=n.Component,o=n.defaultProps,s=g.default.forwardRef(function(t,n){var r=t.className,i=t.bsPrefix,o=t.as,s=o===void 0?a||`div`:o,c=z(t,hc),l=U(i,e);return g.default.createElement(s,C({ref:n,className:(0,ac.default)(r,l)},c))});return s.defaultProps=o,s.displayName=i,s}(`navbar-text`,{Component:`span`}),_u={expand:!0,variant:`light`,collapseOnSelect:!1},ed=g.default.forwardRef(function(e,t){var n=ho(e,{expanded:`onToggle`}),r=n.bsPrefix,i=n.expand,a=n.variant,o=n.bg,s=n.fixed,c=n.sticky,l=n.className,u=n.children,d=n.as,f=d===void 0?`nav`:d,p=n.expanded,m=n.onToggle,h=n.onSelect,_=n.collapseOnSelect,v=z(n,gu),y=U(r,`navbar`),b=(0,g.useCallback)(function(){h&&h.apply(void 0,arguments),_&&p&&m&&m(!1)},[h,_,p,m]);v.role===void 0&&f!==`nav`&&(v.role=`navigation`);var x=y+`-expand`;typeof i==`string`&&(x=x+`-`+i);var S=(0,g.useMemo)(function(){return{onToggle:function(){return m&&m(!p)},bsPrefix:y,expanded:!!p}},[y,p,m]);return g.default.createElement(ol.Provider,{value:S},g.default.createElement(_o.Provider,{value:b},g.default.createElement(f,C({ref:t},v,{className:(0,ac.default)(l,y,i&&x,a&&y+`-`+a,o&&`bg-`+o,c&&`sticky-`+c,s&&`fixed-`+s)}),u)))});ed.defaultProps=_u,ed.displayName=`Navbar`,ed.Brand=uu,ed.Toggle=hu,ed.Collapse=fu,ed.Text=W;var td=e((e=>{Object.defineProperty(e,"__esModule",{value:!0});var t=d();function n(){return(n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}var r=t.createElement(`svg`,{viewBox:`-2 -5 14 20`,height:`100%`,width:`100%`,style:{position:`absolute`,top:0}},t.createElement(`path`,{d:`M9.9 2.12L7.78 0 4.95 2.828 2.12 0 0 2.12l2.83 2.83L0 7.776 2.123 9.9 4.95 7.07 7.78 9.9 9.9 7.776 7.072 4.95 9.9 2.12`,fill:`#fff`,fillRule:`evenodd`})),i=t.createElement(`svg`,{height:`100%`,width:`100%`,viewBox:`-2 -5 17 21`,style:{position:`absolute`,top:0}},t.createElement(`path`,{d:`M11.264 0L5.26 6.004 2.103 2.847 0 4.95l5.26 5.26 8.108-8.107L11.264 0`,fill:`#fff`,fillRule:`evenodd`}));function a(e){if(e.length===7)return e;for(var t=`#`,n=1;n<4;n+=1)t+=e[n]+e[n];return t}function o(e,t,n,r,i){return function(e,t,n,r,i){var a=(e-n)/(t-n);if(a===0)return r;if(a===1)return i;for(var o=`#`,s=1;s<6;s+=2){var c=parseInt(r.substr(s,2),16),l=parseInt(i.substr(s,2),16),u=Math.round((1-a)*c+a*l).toString(16);u.length===1&&(u=`0`+u),o+=u}return o}(e,t,n,a(r),a(i))}var s=function(e){function r(t){e.call(this,t);var n=t.height,r=t.width,i=t.checked;this.t=t.handleDiameter||n-2,this.i=Math.max(r-n,r-(n+this.t)/2),this.o=Math.max(0,(n-this.t)/2),this.state={h:i?this.i:this.o},this.l=0,this.u=0,this.p=this.p.bind(this),this.v=this.v.bind(this),this.g=this.g.bind(this),this.k=this.k.bind(this),this.M=this.M.bind(this),this.m=this.m.bind(this),this.T=this.T.bind(this),this.$=this.$.bind(this),this.C=this.C.bind(this),this.D=this.D.bind(this),this.O=this.O.bind(this),this.S=this.S.bind(this)}return e&&(r.__proto__=e),(r.prototype=Object.create(e&&e.prototype)).constructor=r,r.prototype.componentDidMount=function(){this.W=!0},r.prototype.componentDidUpdate=function(e){e.checked!==this.props.checked&&this.setState({h:this.props.checked?this.i:this.o})},r.prototype.componentWillUnmount=function(){this.W=!1},r.prototype.I=function(e){this.H.focus(),this.setState({R:e,j:!0,B:Date.now()})},r.prototype.L=function(e){var t=this.state,n=t.R,r=t.h,i=(this.props.checked?this.i:this.o)+e-n;t.N||e===n||this.setState({N:!0});var a=Math.min(this.i,Math.max(this.o,i));a!==r&&this.setState({h:a})},r.prototype.U=function(e){var t=this.state,n=t.h,r=t.N,i=t.B,a=this.props.checked,o=(this.i+this.o)/2;this.setState({h:this.props.checked?this.i:this.o});var s=Date.now()-i;(!r||s<250||a&&n<=o||!a&&n>=o)&&this.A(e),this.W&&this.setState({N:!1,j:!1}),this.l=Date.now()},r.prototype.p=function(e){e.preventDefault(),typeof e.button==`number`&&e.button!==0||(this.I(e.clientX),window.addEventListener(`mousemove`,this.v),window.addEventListener(`mouseup`,this.g))},r.prototype.v=function(e){e.preventDefault(),this.L(e.clientX)},r.prototype.g=function(e){this.U(e),window.removeEventListener(`mousemove`,this.v),window.removeEventListener(`mouseup`,this.g)},r.prototype.k=function(e){this.X=null,this.I(e.touches[0].clientX)},r.prototype.M=function(e){this.L(e.touches[0].clientX)},r.prototype.m=function(e){e.preventDefault(),this.U(e)},r.prototype.$=function(e){Date.now()-this.l>50&&(this.A(e),Date.now()-this.u>50&&this.W&&this.setState({j:!1}))},r.prototype.C=function(){this.u=Date.now()},r.prototype.D=function(){this.setState({j:!0})},r.prototype.O=function(){this.setState({j:!1})},r.prototype.S=function(e){this.H=e},r.prototype.T=function(e){e.preventDefault(),this.H.focus(),this.A(e),this.W&&this.setState({j:!1})},r.prototype.A=function(e){var t=this.props;(0,t.onChange)(!t.checked,e,t.id)},r.prototype.render=function(){var e=this.props,r=e.checked,i=e.disabled,a=e.className,s=e.offColor,c=e.onColor,l=e.offHandleColor,u=e.onHandleColor,d=e.checkedIcon,f=e.uncheckedIcon,p=e.checkedHandleIcon,m=e.uncheckedHandleIcon,h=e.boxShadow,g=e.activeBoxShadow,_=e.height,v=e.width,y=e.borderRadius,b=function(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)===-1&&(n[r]=e[r]);return n}(e,[`checked`,`disabled`,`className`,`offColor`,`onColor`,`offHandleColor`,`onHandleColor`,`checkedIcon`,`uncheckedIcon`,`checkedHandleIcon`,`uncheckedHandleIcon`,`boxShadow`,`activeBoxShadow`,`height`,`width`,`borderRadius`,`handleDiameter`]),x=this.state,S=x.h,C=x.N,w=x.j,T={position:`relative`,display:`inline-block`,textAlign:`left`,opacity:i?.5:1,direction:`ltr`,borderRadius:_/2,WebkitTransition:`opacity 0.25s`,MozTransition:`opacity 0.25s`,transition:`opacity 0.25s`,touchAction:`none`,WebkitTapHighlightColor:`rgba(0, 0, 0, 0)`,WebkitUserSelect:`none`,MozUserSelect:`none`,msUserSelect:`none`,userSelect:`none`},E={height:_,width:v,margin:Math.max(0,(this.t-_)/2),position:`relative`,background:o(S,this.i,this.o,s,c),borderRadius:typeof y==`number`?y:_/2,cursor:i?`default`:`pointer`,WebkitTransition:C?null:`background 0.25s`,MozTransition:C?null:`background 0.25s`,transition:C?null:`background 0.25s`},D={height:_,width:Math.min(1.5*_,v-(this.t+_)/2+1),position:`relative`,opacity:(S-this.o)/(this.i-this.o),pointerEvents:`none`,WebkitTransition:C?null:`opacity 0.25s`,MozTransition:C?null:`opacity 0.25s`,transition:C?null:`opacity 0.25s`},O={height:_,width:Math.min(1.5*_,v-(this.t+_)/2+1),position:`absolute`,opacity:1-(S-this.o)/(this.i-this.o),right:0,top:0,pointerEvents:`none`,WebkitTransition:C?null:`opacity 0.25s`,MozTransition:C?null:`opacity 0.25s`,transition:C?null:`opacity 0.25s`},k={height:this.t,width:this.t,background:o(S,this.i,this.o,l,u),display:`inline-block`,cursor:i?`default`:`pointer`,borderRadius:typeof y==`number`?y-1:`50%`,position:`absolute`,transform:`translateX(`+S+`px)`,top:Math.max(0,(_-this.t)/2),outline:0,boxShadow:w?g:h,border:0,WebkitTransition:C?null:`background-color 0.25s, transform 0.25s, box-shadow 0.15s`,MozTransition:C?null:`background-color 0.25s, transform 0.25s, box-shadow 0.15s`,transition:C?null:`background-color 0.25s, transform 0.25s, box-shadow 0.15s`},A={height:this.t,width:this.t,opacity:Math.max(2*(1-(S-this.o)/(this.i-this.o)-.5),0),position:`absolute`,left:0,top:0,pointerEvents:`none`,WebkitTransition:C?null:`opacity 0.25s`,MozTransition:C?null:`opacity 0.25s`,transition:C?null:`opacity 0.25s`},j={height:this.t,width:this.t,opacity:Math.max(2*((S-this.o)/(this.i-this.o)-.5),0),position:`absolute`,left:0,top:0,pointerEvents:`none`,WebkitTransition:C?null:`opacity 0.25s`,MozTransition:C?null:`opacity 0.25s`,transition:C?null:`opacity 0.25s`};return t.createElement(`div`,{className:a,style:T},t.createElement(`div`,{className:`react-switch-bg`,style:E,onClick:i?null:this.T,onMouseDown:function(e){return e.preventDefault()}},d&&t.createElement(`div`,{style:D},d),f&&t.createElement(`div`,{style:O},f)),t.createElement(`div`,{className:`react-switch-handle`,style:k,onClick:function(e){return e.preventDefault()},onMouseDown:i?null:this.p,onTouchStart:i?null:this.k,onTouchMove:i?null:this.M,onTouchEnd:i?null:this.m,onTouchCancel:i?null:this.O},m&&t.createElement(`div`,{style:A},m),p&&t.createElement(`div`,{style:j},p)),t.createElement(`input`,n({},{type:`checkbox`,role:`switch`,"aria-checked":r,checked:r,disabled:i,style:{border:0,clip:`rect(0 0 0 0)`,height:1,margin:-1,overflow:`hidden`,padding:0,position:`absolute`,width:1}},b,{ref:this.S,onFocus:this.D,onBlur:this.O,onKeyUp:this.C,onChange:this.$})))},r}(t.Component);s.defaultProps={disabled:!1,offColor:`#888`,onColor:`#080`,offHandleColor:`#fff`,onHandleColor:`#fff`,uncheckedIcon:r,checkedIcon:i,boxShadow:null,activeBoxShadow:`0 0 2px 3px #3bf`,height:28,width:56},e.default=s})),nd=t(e(((e,t)=>{t.exports=td()}))()),rd=pa`
  padding: clamp(1.5rem, 4vw, 3.5rem);
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 28px;
  background: ${e=>e.theme.colors.panel};
  scroll-margin-top: 84px;

  @media (max-width: 768px) {
    margin-inline: -0.75rem;
    padding: 1.75rem 1rem;
    border-radius: 22px;
  }
`,id=H.section`${rd}`,ad=H.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 3rem 2rem;

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
  }
`,od=H.section`
  text-align: center;
  padding: 2rem 0;

  @media (prefers-reduced-motion: no-preference) {
    > * {
      animation: rise 0.9s cubic-bezier(0.05, 0.7, 0.1, 1) backwards;
    }

    > :nth-child(2) { animation-delay: 0.08s; }
    > :nth-child(3) { animation-delay: 0.14s; }
    > :nth-child(4) { animation-delay: 0.2s; }
    > :nth-child(5) { animation-delay: 0.26s; }
    > :nth-child(6) { animation-delay: 0.32s; }

    /* The hero steps back as the page scrolls. */
    @supports (animation-timeline: scroll()) {
      animation: recede linear both;
      animation-timeline: scroll(root);
      animation-range: 120px 640px;
    }
  }

  h2 {
    font-size: 1.5rem;
    margin: 0 0 1rem;
  }

  h1 {
    font-size: clamp(2.5rem, 8vw, 4rem);
    margin-bottom: 1.5rem;
    width: fit-content;
    margin-inline: auto;

    /* The text colour opens around the pointer (utils/nameGlow) and shows the colours behind it. */
    span {
      display: block;
      background:
        radial-gradient(circle at var(--x, 0px) var(--y, 0px), transparent calc(var(--r, 0px) * 0.3), ${e=>e.theme.colors.text} var(--r, 0px)),
        linear-gradient(90deg, #2F6BFF, #0FB5A0 50%, #F59E0B);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      transition: --x 0.18s ease-out, --y 0.18s ease-out, --r 0.5s cubic-bezier(0.2, 0, 0, 1);
    }
  }

  p {
    font-size: 1.25rem;
    color: ${e=>e.theme.colors.textSecondary};
    max-width: 600px;
    margin: 0 auto 2rem;
    line-height: 1.8;
  }

  img {
    width: 280px;
    height: 280px;
    border-radius: 50%;
    object-fit: cover;
    margin: 2rem auto;
    border: 2px solid ${e=>e.theme.colors.border};
    transition: transform 0.5s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.5s;

    &:hover {
      transform: scale(1.06);
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.18);
    }

    @media (max-width: 480px) {
      width: 140px;
      height: 140px;
      margin: 0 auto 1.25rem;
    }
  }

  p:not(.available) { margin-bottom: 1rem; }
  .available { color: ${e=>e.theme.colors.text}; font-size: 1.05rem; font-weight: 600; }

  /* On a phone, the buttons fit on the first screen. */
  @media (max-width: 480px) {
    padding: 0 0 1.5rem;
    h1 { margin-bottom: 0.75rem; }
    h2 { margin-bottom: 0.75rem; }
    p { font-size: 1.1rem; line-height: 1.6; }
    p:not(.available) { margin-bottom: 0.75rem; }
    .available { margin-bottom: 1.25rem; font-size: 1rem; }
  }
`,sd=H.section`
  ${rd}
  margin-block: 2.5rem;

  > h1, > h2 {
    margin: 0 0 2.5rem;
    text-align: center;
  }

  &.compact > h2 {
    margin-bottom: 1.5rem;
    font-size: 1.75rem;
  }
`,cd=H.p`
  margin: 4rem 0 1rem;
  font-size: clamp(1.2rem, 2.6vw, 1.8rem);
  font-weight: 700;
  text-align: center;

  a { display: inline-flex; align-items: center; gap: 0.8rem; color: ${e=>e.theme.colors.text}; }
`,ld=pa`
  .back {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.7rem 1.4rem;
    border: 1.5px solid ${e=>e.theme.colors.text};
    border-radius: 999px;
    background: ${e=>e.theme.colors.panel};
    color: ${e=>e.theme.colors.text};
    font-weight: 600;
    transition: background 0.2s ease, color 0.2s ease;

    &:hover { opacity: 1; background: ${e=>e.theme.colors.text}; color: ${e=>e.theme.colors.panel}; }
  }
`,ud=H.nav`
  margin: clamp(4.5rem, 9vw, 7rem) 0 1rem;
  text-align: center;

  p { margin: 0 0 0.75rem; color: ${e=>e.theme.colors.textSecondary}; font-size: 1.1rem; }
  ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem 2.75rem; margin: 0; padding: 0; list-style: none; }
  li a { display: inline-flex; align-items: center; gap: 0.7rem; color: ${e=>e.theme.colors.text}; font-size: clamp(1.25rem, 2.4vw, 1.75rem); font-weight: 700; }
  ${ld}
  .back { margin-top: 2.25rem; }
`,dd=H.div`
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  align-items: start;
  gap: 2rem;
  margin-bottom: 1.75rem;
  padding: 2rem;
  background: ${e=>e.theme.colors.surface};
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 18px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    border-color: ${e=>e.theme.colors.textSecondary};
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 0.5rem;
    padding: 1.5rem;
  }

  .job-meta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .year {
    font-weight: 700;
    color: ${e=>e.theme.colors.link};
    font-size: 1.25rem;
  }

  .job-meta img {
    width: 112px;
    height: 58px;
    object-fit: contain;
    padding: 5px;
    background: #fff;
    border-radius: 4px;
  }

  .content {
    min-width: 0;

    h3 {
      font-size: 1.25rem;
      margin: 0 0 0.25rem;
    }

    ul {
      margin: 0.75rem 0 0;
      padding-left: 1.25rem;
    }

    h4 {
      margin-top: 0;
      margin-bottom: 0.5rem;
    }

    p {
      margin: 0.5rem 0;
      font-size: 0.95rem;
    }

    a {
      display: inline-block;
      margin-top: 0.5rem;
    }

    li a {
      display: inline;
      margin-top: 0;
    }

    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin: 1rem 0 0;
      padding: 0;
      list-style: none;
    }

    .tags li {
      margin: 0;
      padding: 0.2rem 0.7rem;
      border: 1px solid ${e=>e.theme.colors.border};
      border-radius: 6px;
      background: ${e=>e.theme.colors.background};
      color: ${e=>e.theme.colors.textSecondary};
      font-size: 0.85rem;
    }

    .media {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(210px, 100%), 1fr));
      gap: 0.9rem;
      margin: 1.25rem 0 0.25rem;
    }

    /* Tiles with the title over the picture. */
    .media a {
      position: relative;
      margin: 0;
      overflow: hidden;
      border: 1px solid ${e=>e.theme.colors.border};
      border-radius: 14px;
      aspect-ratio: 16 / 10;
      color: #fff;
    }

    .media a:hover {
      opacity: 1;
    }

    .media a:hover img {
      transform: scale(1.05);
    }

    .media img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
      transition: transform 0.6s cubic-bezier(0.2, 0, 0, 1);
    }

    .media span {
      position: absolute;
      inset: auto 0 0;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 2.75rem 0.9rem 0.75rem;
      background: linear-gradient(transparent, rgba(10, 13, 18, 0.55) 45%, rgba(10, 13, 18, 0.88));
      font-size: 0.9rem;
      font-weight: 600;
      line-height: 1.3;
    }

    .media .arrow {
      flex: 0 0 auto;
      margin-bottom: 0.2rem;
    }

    /* Portrait cover: show the title rather than the top edge. */
    .media img[src='/masters-thesis.jpg'] {
      object-position: center 78%;
    }

    /* Two for each line on phones, so the experience stays short. */
    @media (max-width: 560px) {
      .media { grid-template-columns: 1fr 1fr; gap: 0.6rem; }
      .media a { aspect-ratio: 4 / 3; border-radius: 12px; }
      .media a:only-child { grid-column: 1 / -1; aspect-ratio: 16 / 10; }
      .media span { padding: 2rem 0.6rem 0.55rem; font-size: 0.78rem; line-height: 1.25; }
      .media a:not(:only-child) .arrow { display: none; }
    }
  }
`,fd=H.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  margin: 2.25rem 0 0;

  > * {
    flex: 0 1 calc((100% - 3rem) / 3);
    min-width: min(300px, 100%);
  }

  @media (max-width: 768px) {
    gap: 2rem;

    > * {
      flex-basis: 100%;
    }
  }

  /* All projects: the main ones get more room. */
  @media (min-width: 1000px) {
    &.bento { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-auto-flow: dense; }
    &.bento > * { grid-column: span 2; min-width: 0; }
    &.bento > .half { grid-column: span 3; }
    &.bento > .wide { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); align-items: center; }
    &.bento > .wide .project-info { padding: 2rem 2.5rem; }
    &.bento > .wide .card-title { font-size: 1.6rem; }
    &.bento > .wide p { font-size: 1.05rem; }
  }
`,pd=H.div`
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  background: ${e=>e.theme.colors.surface};
  border: 1px solid ${e=>e.theme.colors.border};
  transition: transform 0.4s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.4s ease, border-color 0.3s ease;

  &:hover {
    border-color: ${e=>e.theme.colors.textSecondary};
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.12);
    transform: translateY(-6px);

    .project-preview img {
      transform: scale(1.04);
    }
  }

  /* The whole card opens the project page; the video and the other links stay on top. */
  .main-link::after { content: ''; position: absolute; inset: 0; z-index: 1; }
  .project-links a:not(.main-link), .project-preview.video, iframe { position: relative; z-index: 2; }

  iframe {
    width: 100%;
    aspect-ratio: 16 / 9;
    display: block;
    height: auto;
    border: none;
  }

  .project-preview {
    display: block;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: #fff;

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s cubic-bezier(0.2, 0, 0, 1);
    }

    &:hover {
      opacity: 1;
    }

    &.video {
      position: relative;
      width: 100%;
      padding: 0;
      border: 0;
      border-radius: 0;
    }

    .play {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      width: 64px;
      height: 64px;
      margin: auto;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.55);
      color: #fff;
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
      transition: transform 0.35s cubic-bezier(0.2, 0, 0, 1);
    }

    &.video:hover .play {
      transform: scale(1.12);
    }

    &.contain img {
      object-fit: contain;
      padding: 2rem;
    }
  }

  .project-info {
    display: flex;
    flex: 1;
    flex-direction: column;
    padding: 1.6rem;

    .card-title {
      font-size: 1.25rem;
      margin-top: 0;
      margin-bottom: 0.75rem;
      color: ${e=>e.theme.colors.text};
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 0.75rem;
    }

    .project-year {
      flex: 0 0 auto;
      color: ${e=>e.theme.colors.textSecondary};
      font-size: 0.85rem;
      font-weight: 500;
    }

    p {
      font-size: 0.95rem;
      margin: 0;
    }

    .project-note {
      margin-top: 0.6rem;
      font-size: 0.85rem;
    }

    .project-links {
      margin-top: auto;
      padding-top: 1.25rem;
    }
  }
`,md=H.div`
  text-align: center;

  p {
    font-size: 1.1rem;
  }
`,hd=H.dl`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  max-width: 800px;
  margin: 3rem auto 0;

  > div {
    padding: 1.5rem;
    border: 1px solid ${e=>e.theme.colors.border};
    border-radius: 12px;
    background: ${e=>e.theme.colors.surface};
  }

  dt {
    margin-bottom: 0.35rem;
    color: ${e=>e.theme.colors.text};
    font-weight: 600;
  }

  dd {
    margin: 0;
    color: ${e=>e.theme.colors.textSecondary};
  }

  ul { margin: 0; padding-left: 1.1rem; }

  .place {
    position: relative;
    grid-column: 1 / -1;
    overflow: hidden;
    overflow: clip; /* focusing the globe must not scroll the card */
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 420px;
    padding-right: 486px;

    dd + dt { margin-top: 1.25rem; }
  }

  .globe {
    position: absolute;
    top: 50%;
    right: -74px;
    width: 580px;
    height: 580px;
    transform: translateY(-50%);
    cursor: grab;
    touch-action: pan-y;

    &:active { cursor: grabbing; }
    &:focus-visible { outline: 3px solid ${e=>e.theme.colors.link}; outline-offset: -44px; }
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .place { min-height: 0; padding: 1.5rem; }
    .globe { position: static; display: block; width: 116%; height: auto; aspect-ratio: 1; margin: 0 -8% -8%; transform: none; }
  }
`,gd=H.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  position: relative;
  max-width: 800px;
  margin: 2rem auto 0;
  padding: 1.75rem;
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 12px;
  background: ${e=>e.theme.colors.surface};

  .wide { grid-column: 1 / -1; }
  label { display: grid; gap: 0.35rem; margin: 0; color: ${e=>e.theme.colors.text}; font-weight: 600; }
  small { color: ${e=>e.theme.colors.textSecondary}; font-weight: 400; }

  input, select, textarea {
    width: 100%;
    min-height: 46px;
    padding: 0.6rem 0.8rem;
    border: 1px solid ${e=>e.theme.colors.textSecondary};
    border-radius: 8px;
    background: ${e=>e.theme.colors.background};
    color: ${e=>e.theme.colors.text};
    font: inherit;
    font-weight: 400;
  }
  textarea { resize: vertical; }

  .whatsapp { display: grid; gap: 0.35rem; font-weight: 600; }
  .number { display: flex; border: 1px solid ${e=>e.theme.colors.textSecondary}; border-radius: 8px; background: ${e=>e.theme.colors.background}; }
  .number:focus-within { outline: 2px solid ${e=>e.theme.colors.link}; outline-offset: 1px; }
  .number input { flex: 1; min-width: 0; min-height: 44px; border: 0; background: none; outline: none; }
  .country { position: relative; display: flex; flex: none; border-right: 1px solid ${e=>e.theme.colors.border}; border-radius: 7px 0 0 7px; font-weight: 400; }
  .country:hover, .country:focus-within { background: ${e=>e.theme.colors.border}; }
  .country span { display: flex; align-items: center; gap: 0.45rem; padding: 0 0.7rem 0 0.8rem; }
  .country i { font-size: 1.15rem; font-style: normal; line-height: 1; }
  .country select { position: absolute; inset: 0; height: 100%; min-height: 0; padding: 0; opacity: 0; cursor: pointer; }

  .trap { position: absolute; left: -9999px; width: 1px; }
  .send { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1.25rem; }
  .send p { flex: 1 1 260px; margin: 0; color: ${e=>e.theme.colors.textSecondary}; font-size: 0.95rem; }

  button {
    min-height: 46px;
    padding: 0 1.75rem;
    border: 0;
    border-radius: 8px;
    background: ${e=>e.theme.colors.text};
    color: ${e=>e.theme.colors.background};
    font-weight: 600;
  }
  button { display: inline-flex; align-items: center; gap: 0.6rem; }
  button svg { transition: transform 0.35s cubic-bezier(0.2, 0, 0, 1); }
  button:hover svg { transform: translate(3px, -3px); }
  button.leaving svg { transform: translate(14px, -14px); opacity: 0; transition: transform 0.6s ease-in, opacity 0.6s ease-in; }
  button:disabled { opacity: 0.6; }

  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr);
    .number { max-width: none; }
  }
`,_d=H(sd)`
  && { padding-block: 2.25rem; }
  h2 { margin-bottom: 1.5rem; }
  > div { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 340px); align-items: center; gap: 1.5rem 4rem; max-width: 1040px; margin: 0 auto; }
  p { margin: 0 0 1rem; font-size: 1.1rem; line-height: 1.7; }
  p:last-child { margin-bottom: 0; }
  img { display: block; width: 100%; height: auto; aspect-ratio: 710 / 900; border-radius: 20px; object-fit: cover; object-position: 50% 15%; }

  @media (max-width: 800px) {
    > div { grid-template-columns: minmax(0, 1fr); }
  }
`,ef=H.div`
  > p { margin-bottom: 1.5rem; }

  .row-band {
    display: flex;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    user-select: none;
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
    mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent);
  }
  .row-band::-webkit-scrollbar { display: none; }

  ul { display: flex; flex: none; margin: 0; padding: 0; list-style: none; }
  li { display: flex; align-items: center; gap: 0.6rem; margin: 0; padding: 0.75rem 2.75rem 0.75rem 0; color: ${e=>e.theme.colors.textSecondary}; font-weight: 600; white-space: nowrap; }
  li svg, li { transition: color 0.25s ease, opacity 0.25s ease; }
  li { opacity: 0.85; }
  li svg { opacity: 0.85; }
  @media (hover: hover) {
    li:hover { opacity: 1; color: ${e=>e.theme.colors.text}; }
    li:hover svg { opacity: 1; color: var(--tone, currentColor); }
  }

  @media (prefers-reduced-motion: reduce) {
    .row-band { -webkit-mask-image: none; mask-image: none; }
    ul { flex: 1; flex-wrap: wrap; }
    .copy { display: none; }
  }
`,tf=H.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
  max-width: 800px;
  margin: 2rem auto 0;

  @media (max-width: 768px) {
    flex-direction: column;
  }

  a {
    display: flex;
    flex: 1 1 0;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    min-width: 0;
    padding: 0.875rem 1.25rem;
    white-space: nowrap;
    background: ${e=>e.theme.colors.accent};
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      opacity: 0.85;
      transform: translateY(-2px);
      color: white;
    }

    &:active {
      transform: translateY(0);
    }

    &.outline {
      background: transparent;
      color: ${e=>e.theme.colors.link};
      box-shadow: inset 0 0 0 1px ${e=>e.theme.colors.accent};

      &:hover {
        color: ${e=>e.theme.colors.link};
      }
    }

    &.dark {
      background: ${e=>e.theme.colors.text};
      color: ${e=>e.theme.colors.background};

      &:hover {
        color: ${e=>e.theme.colors.background};
      }
    }
  }
`;H.li`
  line-height: 1.8;
  margin-bottom: 1rem;
  color: ${e=>e.theme.colors.textSecondary};

  strong {
    color: ${e=>e.theme.colors.text};
  }

  a {
    color: ${e=>e.theme.colors.link};
    text-decoration: none;

    &:hover {
      opacity: 0.7;
    }
  }
`;var nf=H.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;

  a {
    padding: 0.7rem 1.6rem;
    border-radius: 12px;
    border: 1px solid ${e=>e.theme.colors.accent};
    font-weight: 600;
  }

  a svg {
    margin-right: 0.6rem;
    vertical-align: -0.15em;
  }

  a .arrow { margin: 0 0 0 0.5rem; vertical-align: 0; }

  a.primary {
    border-color: #1f5fd6;
    background: #1f5fd6;
    color: white;
  }

  a.quiet {
    border-color: ${e=>e.theme.colors.border};
    color: ${e=>e.theme.colors.text};
  }
`,rf=H.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));
  gap: 3rem;

  section { view-timeline: --levels block; }

  h2 {
    font-size: 1.75rem;
  }

  h2.spaced {
    margin-top: 3rem;
  }

  .skills h3 {
    margin: 1.75rem 0 0.6rem;
    font-size: 1.15rem;
  }

  .skills h2 + h3 {
    margin-top: 0;
  }
`,af=H.div`
  margin-bottom: 1.1rem;

  > div:first-child {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 0.35rem;
  }

  small {
    color: ${e=>e.theme.colors.textSecondary};
    white-space: nowrap;
  }

  .track {
    height: 8px;
    border-radius: 4px;
    background: ${e=>e.theme.colors.border};
    overflow: hidden;
  }

  .track > div {
    height: 100%;
    width: ${e=>e.level*20}%;
    background: ${e=>e.theme.colors.accent};
    border-radius: 4px;
    transform-origin: left;

    /* The bars fill as their section scrolls in, and are full once all of it is on the screen. */
    @media (prefers-reduced-motion: no-preference) {
      @supports (animation-timeline: view()) {
        animation: fill linear both;
        animation-timeline: --levels;
        animation-range: entry 20% entry 95%;
      }
    }
  }

  /* In one column the section is taller than the screen, so each bar follows its own place. */
  @media (max-width: 768px) {
    view-timeline: --levels block;
    .track > div { animation-range: entry 0% cover 25%; }
  }
`,of=H.ul`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  max-width: 960px;
  margin: 2.5rem auto 0;
  padding: 0;
  list-style: none;
  text-align: center;

  li {
    margin: 0;
  }

  strong {
    display: block;
    font-size: clamp(2.25rem, 5vw, 3.25rem);
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  li > span {
    display: block;
    max-width: 180px;
    margin: 0.4rem auto 0;
    color: ${e=>e.theme.colors.textSecondary};
    font-size: 0.95rem;
    line-height: 1.4;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`,sf=H.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
  margin-top: 1.5rem;

  button {
    padding: 0.45rem 1.1rem;
    border: 1px solid ${e=>e.theme.colors.border};
    border-radius: 999px;
    background: transparent;
    color: ${e=>e.theme.colors.text};
    font-size: 0.95rem;

    &:hover {
      background: ${e=>e.theme.colors.surface};
    }

    &[aria-pressed='true'] {
      border-color: ${e=>e.theme.colors.text};
      background: ${e=>e.theme.colors.text};
      color: ${e=>e.theme.colors.background};
    }
  }
`,cf=H.dialog`
  width: min(640px, calc(100vw - 2rem));
  margin: 14vh auto auto;
  padding: 0;
  overflow: hidden;
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 18px;
  background: ${e=>e.theme.colors.background};
  color: ${e=>e.theme.colors.text};
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.35);

  &::backdrop {
    background: rgba(0, 0, 0, 0.4);
    -webkit-backdrop-filter: blur(6px);
    backdrop-filter: blur(6px);
  }

  @media (prefers-reduced-motion: no-preference) {
    &[open] {
      animation: rise 0.35s cubic-bezier(0.05, 0.7, 0.1, 1);
    }
  }

  input {
    width: 100%;
    padding: 1.1rem 1.4rem;
    border: 0;
    border-bottom: 1px solid ${e=>e.theme.colors.border};
    outline: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 1.15rem;
  }

  ul {
    max-height: 52vh;
    margin: 0;
    padding: 0.5rem;
    overflow-y: auto;
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin: 0;
    padding: 0.6rem 0.9rem;
    border-radius: 10px;
    cursor: pointer;

    &[aria-selected='true'] {
      background: ${e=>e.theme.colors.surface};
    }
  }

  b {
    display: block;
    font-weight: 600;
    line-height: 1.35;
  }

  small {
    color: ${e=>e.theme.colors.textSecondary};
    white-space: nowrap;
  }

  .panel > p {
    margin: 0;
    padding: 0.75rem 1.4rem 1.5rem;
  }
`,lf=H.div`
  position: relative;
  z-index: 2;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #fff;

  .strip { display: flex; height: 100%; overflow-x: auto; scroll-snap-type: x mandatory; scroll-behavior: smooth; scrollbar-width: none; }
  .strip::-webkit-scrollbar { display: none; }
  .strip > * { flex: 0 0 100%; width: 100%; height: 100%; aspect-ratio: auto; scroll-snap-align: start; }
  .strip > img { display: block; object-fit: cover; object-position: top; }
  .strip > img.contain { padding: 12%; object-fit: contain; object-position: center; }
  .controls { position: absolute; right: 12px; bottom: 12px; display: flex; align-items: center; gap: 0.35rem; padding: 4px; border-radius: 999px; background: rgba(0, 0, 0, 0.65); color: #fff; font-size: 0.85rem; font-variant-numeric: tabular-nums; }
  .controls button { display: grid; place-items: center; width: 32px; height: 32px; padding: 0; border: 0; border-radius: 50%; background: transparent; color: #fff; }
  .controls button:hover { background: rgba(255, 255, 255, 0.2); }
  .controls svg { margin: 0; transform: rotate(45deg); }
  .controls .previous svg { transform: rotate(225deg); }
  .controls .pause svg { transform: none; }

  &.photos { aspect-ratio: 4 / 3; background: #15171c; }
  &.photos .strip > img { object-fit: contain; object-position: center; }
`,uf=H.div`
  ${rd}
  margin-top: 1.5rem;
  &:first-child { margin-top: 3.5rem; }

  h2 { margin: 0 0 0.5rem; }
  > p { color: ${e=>e.theme.colors.textSecondary}; }
  ul { display: grid; grid-auto-flow: dense; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 1.5rem 1.25rem; margin: 1.5rem 0 0; padding: 0; list-style: none; }
  li:has(iframe) { grid-column: 1 / -1; }
  button { position: relative; display: block; width: 100%; padding: 0; overflow: hidden; border: 1px solid ${e=>e.theme.colors.border}; border-radius: 16px; background: #000; }
  button img { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
  iframe { display: block; width: 100%; min-height: 200px; aspect-ratio: 16 / 9; border: 0; border-radius: 16px; background: #000; }
  li > span { display: block; margin-top: 0.6rem; font-weight: 600; }
  .play { position: absolute; top: 50%; left: 50%; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; background: rgba(0, 0, 0, 0.65); color: #fff; transform: translate(-50%, -50%); }
`,df=H.ol`
  --ring: 156px;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 3rem;

  > li { position: relative; padding: 0 1.1rem 1.75rem; border-radius: 16px; background: linear-gradient(transparent calc(var(--ring) / 2), ${e=>e.theme.colors.panel} 0); text-align: center; }
  > li:not(:last-child)::before { content: ''; position: absolute; top: calc(var(--ring) / 2 - 2px); left: 50%; width: calc(100% + 1.25rem); height: 4px; background: ${e=>e.theme.colors.border}; }
  .ring { --on: ${e=>e.theme.colors.accent}; --off: ${e=>e.theme.colors.border}; position: relative; display: grid; place-content: center; width: var(--ring); aspect-ratio: 1; margin: 0 auto; border-radius: 50%; background: linear-gradient(var(--on) 50%, var(--off) 50%); }
  > li:nth-child(even) .ring { background: linear-gradient(var(--off) 50%, var(--on) 50%); }
  .ring::before { content: ''; position: absolute; inset: 10px; border-radius: 50%; background: ${e=>e.theme.colors.panel}; }
  h3 { position: relative; max-width: 7.5rem; margin: 0; font-size: 0.95rem; line-height: 1.25; }
  .number { position: relative; color: ${e=>e.theme.colors.link}; font-size: 1.5rem; font-weight: 800; line-height: 1.3; }
  > li > ul { display: grid; gap: 1.4rem; padding: 1.75rem 0 0; }
  ul li { margin: 0; color: ${e=>e.theme.colors.textSecondary}; font-size: 0.92rem; line-height: 1.5; overflow-wrap: break-word; }
  ul strong { display: block; margin-bottom: 0.2rem; color: ${e=>e.theme.colors.text}; font-size: 1rem; line-height: 1.3; }

  /* Five columns need room. Below that, one row for each phase. */
  @media (max-width: 1100px) {
    --ring: 132px;
    grid-template-columns: minmax(0, 1fr);
    margin-top: 2rem;

    > li { display: grid; grid-template-columns: var(--ring) minmax(0, 1fr); align-items: center; gap: 2rem; padding: 1.5rem; background: ${e=>e.theme.colors.panel}; text-align: left; }
    > li:not(:last-child)::before { display: none; }
    .ring { margin: 0; text-align: center; }
    .ring::before { inset: 8px; }
    h3 { max-width: 6.6rem; font-size: 0.85rem; }
    .number { font-size: 1.2rem; }
    > li > ul { padding: 0; }
  }

  @media (min-width: 640px) and (max-width: 1100px) {
    > li > ul { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.25rem 2rem; }
  }

  @media (max-width: 480px) {
    --ring: 112px;
    .ring::before { inset: 6px; }
    > li { gap: 1.1rem; padding: 1.1rem; }
    h3 { max-width: 5.6rem; font-size: 0.7rem; }
    .number { font-size: 1.05rem; }
  }
`,ff=H.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  gap: 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    margin: 0;
    padding: 1.75rem;
    border: 1px solid ${e=>e.theme.colors.border};
    border-radius: 16px;
    background: ${e=>e.theme.colors.surface};
  }

  h3 {
    margin: 0 0 0.5rem;
    font-size: 1.2rem;
  }

  p {
    margin: 0;
  }
`,pf=H.section`
  --name: 236px;
  view-timeline: --roadmap block;
  & + & { margin-top: 1.5rem; }
  position: relative;
  padding: 1.5rem 2rem 2rem;
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 16px;
  background: ${e=>e.theme.colors.surface};

  .stop {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    width: fit-content;
    margin: 1.5rem 0 0 auto;
    padding: 0.5rem 1rem;
    border: 1.5px dashed ${e=>e.theme.colors.accent};
    border-radius: 9px;
    color: ${e=>e.theme.colors.text};
    font-size: 0.95rem;
    font-weight: 600;
    transition: background 0.2s ease, color 0.2s ease;
  }

  .stop:hover { background: ${e=>e.theme.colors.accent}; color: #fff; }

  .axis {
    position: relative;
    height: 1.75rem;
    margin-left: var(--name);
    color: ${e=>e.theme.colors.textSecondary};
    font-size: 0.8rem;
    font-variant-numeric: tabular-nums;

    span {
      position: absolute;
      transform: translateX(-50%);
    }

  }

  .heading {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.25rem 1.5rem;
    margin: 0 0 0.9rem;
    color: ${e=>e.theme.colors.textSecondary};

    h3 { margin: 0; color: ${e=>e.theme.colors.text}; font-size: 1.2rem; }
    p { display: flex; gap: 1.25rem; margin: 0; color: inherit; font-size: 0.8rem; }
    span { display: inline-flex; align-items: center; gap: 0.5rem; }
    a { display: inline-flex; align-items: center; gap: 0.5rem; margin: -0.4rem 0; padding: 0.4rem 0; color: inherit; text-decoration: none; }
    a:hover { color: ${e=>e.theme.colors.text}; }
    .shape { --tip: 5px; position: relative; width: 34px; height: 12px; border-radius: 3px; }
    .agile .shape { background: repeating-linear-gradient(to right, #177A42 0 10px, transparent 10px 12px); }
  }

  button {
    display: grid;
    grid-template-columns: var(--name) minmax(0, 1fr);
    align-items: center;
    width: 100%;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    transition: background 0.2s ease;
    color: ${e=>e.theme.colors.text};
    font-size: 0.95rem;
    text-align: left;
  }

  .name {
    padding: 0.25rem 0.5rem 0.25rem 0;
    line-height: 1.3;
  }

  /* One vertical rule for each year, matching the axis. */
  .lane {
    position: relative;
    height: 100%;
    min-height: 34px;
    background: repeating-linear-gradient(to right, ${e=>e.theme.colors.border} 0 1px, transparent 1px calc(100% / var(--years)));
  }

  .bar {
    position: absolute;
    top: 50%;
    height: 24px;
    margin-top: -12px;
    display: flex;
    align-items: center;
    padding: 0 0.6rem;
    border-radius: 7px;
    color: #fff;
    transform-origin: left;
    transition: filter 0.2s ease;
  }

  .shape {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: ${e=>e.theme.colors.accent};
  }

  /* Waterfall moves one way, from phase to phase. */
  .waterfall .shape {
    background: #D09600;
    clip-path: polygon(0 0, calc(100% - var(--tip, 10px)) 0, 100% 50%, calc(100% - var(--tip, 10px)) 100%, 0 100%);
  }

  .waterfall .bar { color: #1B1300; } /* white is hard to read on gold */

  /* Agile is drawn in short iterations, the first one as long as the dates. */
  .agile .shape { background: linear-gradient(#177A42, #177A42) 0 0 / 87px 100% no-repeat, repeating-linear-gradient(to right, #177A42 0 22px, transparent 22px 25px); }

  .ongoing { padding-right: 0; }
  .short { --tip: 5px; padding: 0 0 0 4px; }
  .short small { font-size: 0.7rem; }
  @media (max-width: 1270px) { .short small { display: none; } }

  /* What is still going on fades out, because it has no end yet. */
  .ongoing .shape {
    -webkit-mask-image: linear-gradient(to right, #000 max(60%, 88px), rgba(0, 0, 0, 0.3));
    mask-image: linear-gradient(to right, #000 max(60%, 88px), rgba(0, 0, 0, 0.3));
  }

  .bar small {
    position: relative;
    overflow: hidden;
    font-size: 0.75rem;
    font-weight: 600;
    white-space: nowrap;
  }

  button:hover { background: ${e=>e.theme.colors.border}; }

  button:hover .bar {
    filter: brightness(1.1);
  }

  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      .bar {
        animation: fill linear both;
        /* All bars follow the chart, so they are full before its title and frame fit on the screen. */
        animation-timeline: --roadmap;
        animation-range: entry 5% entry 55%;
      }
    }
  }

  /* Smaller screens show every second year. */
  @media (max-width: 1000px) {
    .axis span:nth-child(even) { display: none; }
    .lane { background-image: repeating-linear-gradient(to right, ${e=>e.theme.colors.border} 0 1px, transparent 1px calc(200% / var(--years))); }
  }

  /* The dates do not fit inside the shortest bars; the axis is enough. */
  @media (max-width: 1150px) {
    .bar small { display: none; }
    .ongoing .shape { -webkit-mask-image: linear-gradient(to right, #000 60%, rgba(0, 0, 0, 0.3)); mask-image: linear-gradient(to right, #000 60%, rgba(0, 0, 0, 0.3)); }
    .agile .bar .shape { background: repeating-linear-gradient(to right, #177A42 0 12px, transparent 12px 14px); }
  }

  @media (max-width: 768px) {
    /* Names stay beside the bars, and the frame goes away to leave the width to the scale. */
    --name: 142px;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: none;
    & + & { margin-top: 2.75rem; }

    button {
      min-height: 38px;
      padding: 0;
      border-radius: 0;
      font-size: 0.8rem;
    }

    .name {
      padding: 0 0.6rem 0 0;
      line-height: 1.2;
    }

    .lane {
      height: 100%;
    }

    .bar {
      height: 20px;
      margin-top: -10px;
      border-radius: 5px;
    }

    .bar .shape { --tip: 7px; }
    .short { border-radius: 2px; }
    .short .shape { --tip: 3px; }
  }

  /* Narrower names leave room between the years. */
  @media (max-width: 480px) {
    --name: 118px;
    .axis { font-size: 0.68rem; }
    button { font-size: 0.75rem; }
    .name { padding-right: 0.2rem; }
  }

  @media (max-width: 350px) {
    --name: 104px;
    .axis { font-size: 0.6rem; }
    button { font-size: 0.7rem; }
  }
`,mf=H.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 2rem 3.5rem;

  h3 {
    margin: 0;
    font-size: 1.6rem;
  }

  .where {
    margin: 0.4rem 0 1rem;
    color: ${e=>e.theme.colors.link};
    font-weight: 600;
  }

  ul {
    margin: 1.25rem 0;
    padding: 0;
    list-style: none;
  }

  li {
    margin: 0;
    padding: 0.8rem 0;
    border-top: 1px solid ${e=>e.theme.colors.border};
    color: ${e=>e.theme.colors.textSecondary};
  }

  li:last-child {
    border-bottom: 1px solid ${e=>e.theme.colors.border};
  }

  strong {
    display: block;
    color: ${e=>e.theme.colors.text};
  }

  .cycle {
    width: 100%;
    max-width: 540px;
    margin: 0 auto;
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;

    .line { stroke: ${e=>e.theme.colors.textSecondary}; stroke-width: 2.5; }
    .feedback { stroke-dasharray: 2 8; }
    .card { fill: ${e=>e.theme.colors.surface}; stroke: ${e=>e.theme.colors.textSecondary}; stroke-width: 2; }
    .ring { stroke: ${e=>e.theme.colors.border}; stroke-width: 15; }
    .ring.small { stroke-width: 8; }
    .run { stroke: ${e=>e.theme.colors.accent}; stroke-width: 15; stroke-dasharray: 32 68; transform-box: fill-box; transform-origin: center; }
    .run.daily { stroke: #1C8A4B; stroke-width: 8; }
    .market { fill: ${e=>e.theme.colors.surface}; stroke: ${e=>e.theme.colors.border}; stroke-width: 2; }
    .rise { stroke: ${e=>e.theme.title===`dark`?`#4CC38A`:`#1C8A4B`}; stroke-width: 4.5; stroke-dasharray: 100; }
    .area { fill: ${e=>e.theme.title===`dark`?`#4CC38A`:`#1C8A4B`}; opacity: 0.16; }
    marker path { stroke: ${e=>e.theme.colors.textSecondary}; stroke-width: 1.8; }
    .label { fill: ${e=>e.theme.colors.text}; font-size: 16px; font-weight: 600; text-anchor: middle; }
    .big { font-size: 26px; }
  }

  @media (prefers-reduced-motion: no-preference) {
    .run { animation: turn 9s linear infinite; }
    .run.daily { animation-duration: 3s; }
    .rise { animation: rise-line 6s ease-in-out infinite; }
    @keyframes rise-line { from { stroke-dashoffset: 100; } 45%, 100% { stroke-dashoffset: 0; } }
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
  }
`,G=H.svg`
  display: block;
  width: 100%;
  fill: none;
  background: ${e=>e.theme.colors.panel};

  text { fill: ${e=>e.theme.colors.text}; font-size: 15px; font-weight: 600; text-anchor: middle; }
  .detail { fill: ${e=>e.theme.colors.textSecondary}; font-size: 13.5px; font-weight: 500; }
  .letters { fill: #1B2333; font-size: 20px; font-weight: 800; }
  .tile { fill: #fff; stroke: ${e=>e.theme.colors.border}; stroke-width: 1.5; }
  .icon { stroke: #1B2333; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
  .wire { stroke: ${e=>e.theme.colors.accent}; stroke-width: 2.5; stroke-dasharray: 3 9; stroke-linecap: round; }
  .wire.out { stroke: ${e=>e.theme.title===`dark`?`#4CC38A`:`#1C8A4B`}; }
  .wire.ai { stroke: ${e=>e.theme.colors.textSecondary}; }

  @media (max-width: 600px) {
    text { font-size: 21px; }
    .detail { display: none; }
  }

  @media (prefers-reduced-motion: no-preference) {
    .wire { animation: flow 1.2s linear infinite; }
  }
`,K=H.article`
  max-width: 1180px;
  margin: 0 auto;
  padding: 3rem 1.5rem 5rem;

  ${ld}
  /* The title stays smaller than the name on the home page and than the title of the Projects page. */
  h1 { margin: 2.25rem 0 1.25rem; font-size: clamp(1.9rem, 4.5vw, 3rem); line-height: 1.1; }
  h2 { margin: 0 0 1.25rem; font-size: clamp(1.5rem, 2.6vw, 2rem); line-height: 1.2; }
  section { margin-top: clamp(4.5rem, 9vw, 7rem); }
  ul, ol { margin: 0; padding: 0; list-style: none; }
  .intro, .lead { font-size: 1.15rem; }
  .meaning { font-size: clamp(1.1rem, 2vw, 1.3rem); font-weight: 600; }
  .columns li a { text-decoration: underline; text-underline-offset: 3px; }
  .note { margin-top: 1rem; color: ${e=>e.theme.colors.textSecondary}; font-size: 0.95rem; }

  .project-cover {
    position: relative;
    overflow: hidden;
    margin-top: 2.5rem;
    border-radius: 24px;
    background: #fff;

    > img { display: block; width: 100%; max-height: 520px; object-fit: cover; }
    &.contain > img { padding: 4rem; object-fit: contain; max-height: 320px; }
    iframe, .video { display: block; position: relative; width: 100%; aspect-ratio: 16 / 9; padding: 0; border: 0; border-radius: 0; background: #000; }
    iframe + .play { background: rgba(0, 0, 0, 0.85); pointer-events: none; }
    &#video { scroll-margin-top: 100px; }
    .video img { width: 100%; height: 100%; object-fit: cover; }
    .play { position: absolute; inset: 0; display: grid; place-items: center; width: 72px; height: 72px; margin: auto; border-radius: 50%; background: rgba(0, 0, 0, 0.6); color: #fff; }
  }

  .columns p + h2 { margin-top: 3.5rem; }
  .columns {
    display: grid;
    grid-template-columns: minmax(0, 300px) minmax(0, 1fr);
    gap: 2.5rem 5rem;
    margin-top: 3rem;

    dl { margin: 0; }
    dl > div { padding: 0.8rem 0; border-top: 1px solid ${e=>e.theme.colors.border}; }
    dt { color: ${e=>e.theme.colors.textSecondary}; font-size: 0.95rem; font-weight: 500; }
    dd { margin: 0; font-weight: 600; }
    li { padding: 0.75rem 0; border-top: 1px solid ${e=>e.theme.colors.border}; }
    ul { margin-bottom: 3.5rem; }
  }

  .tour {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 420px);
    align-items: start;
    gap: 2.5rem 5rem;

    ul { margin-top: 1.5rem; }
    li { padding: 0.9rem 0; border-top: 1px solid ${e=>e.theme.colors.border}; color: ${e=>e.theme.colors.textSecondary}; }
    li strong { display: block; color: ${e=>e.theme.colors.text}; }
    > a { display: block; overflow: hidden; border: 1px solid ${e=>e.theme.colors.border}; border-radius: 20px; }
    img { display: block; width: 100%; height: auto; }
    .article { margin-top: 1.5rem; }
    .article a { text-decoration: underline; text-underline-offset: 3px; }
    .picture { padding: 1.75rem; border: 1px solid ${e=>e.theme.colors.border}; border-radius: 20px; background: #fff; }

    @media (max-width: 860px) { grid-template-columns: minmax(0, 1fr); }

    &.wide {
      grid-template-columns: minmax(0, 1fr);
      ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); column-gap: 5rem; }
    }
  }

  .numbers-row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.5rem 2rem;
    margin-top: 2.5rem;

    strong { display: block; font-size: clamp(2rem, 4vw, 2.75rem); font-weight: 800; letter-spacing: -0.04em; line-height: 1.1; }
  }

  .stat { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 1.25rem; margin: 0 0 1.5rem; font-size: 1.25rem; }
  .stat strong { color: ${e=>e.theme.title===`dark`?`#4CC38A`:`#1C8A4B`}; font-size: clamp(2.75rem, 6vw, 3.5rem); font-weight: 800; letter-spacing: -0.04em; line-height: 1; }

  .integrations { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 1.5rem; margin-top: 2rem; }
  .integrations > div { padding: 1.5rem; border-radius: 20px; background: ${e=>e.theme.colors.panel}; }
  .integrations h3 { margin: 0 0 0.75rem; font-size: 1.15rem; }
  .integrations ul { margin: 0; padding: 0; list-style: none; }
  .integrations li { padding: 0; border: 0; }
  .integrations a, .integrations .item { display: flex; align-items: center; gap: 0.9rem; min-height: 60px; color: ${e=>e.theme.colors.textSecondary}; font-size: 0.95rem; line-height: 1.4; text-decoration: none; }
  .integrations a:hover strong { text-decoration: underline; }
  .integrations strong { display: block; color: ${e=>e.theme.colors.text}; }
  .integrations .arrow { margin-left: 0.4rem; }
  .integrations img { flex: none; padding: 4px; border: 1px solid ${e=>e.theme.colors.border}; border-radius: 10px; background: #fff; object-fit: contain; }

  .project-logo { display: block; width: 100%; max-width: 230px; height: auto; margin-bottom: 1.5rem; border-radius: 16px; }
  .project-logo.mark { height: 116px; padding: 1.1rem 1.25rem; object-fit: scale-down; }
  .seals { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1rem; }
  .seals img { box-sizing: content-box; width: auto; max-width: calc(100% - 2rem); height: auto; max-height: 60px; padding: 0.9rem 1rem; border-radius: 14px; background: #fff; }

  .slides { margin: 1.5rem 0 2.5rem; border-radius: 20px; scroll-margin-top: 230px; }

  .shot {
    display: block;
    width: 100%;
    margin: 2.5rem 0 0;
    padding: 0;
    overflow: hidden;
    border: 1px solid ${e=>e.theme.colors.border};
    border-radius: 20px;
    background: ${e=>e.theme.colors.panel};
    color: ${e=>e.theme.colors.textSecondary};
    text-align: left;

    img { display: block; width: 100%; height: auto; }
    span { display: block; padding: 1rem 1.25rem 1.15rem; }
    strong { display: block; color: ${e=>e.theme.colors.text}; }
  }

  .shots-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;

    .shot { margin: 0; }
    .shot:last-child:nth-child(odd) { grid-column: 1 / -1; }
  }

  .flow { margin: 2.5rem 0 1.25rem; }
  .flow svg { max-height: 620px; border: 1px solid ${e=>e.theme.colors.border}; border-radius: 24px; }

  .split {
    display: grid;
    margin-top: 1.5rem;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 0 3rem;

    li { padding: 0.9rem 0; border-top: 1px solid ${e=>e.theme.colors.border}; }
    li strong { display: block; }
  }
  .split + .chart { margin-top: 3rem; }
  .chart h3 { margin: 0 0 1.25rem; font-size: 1.5rem; }

  .chart {
    margin: 2.5rem 0 0;
    padding: 1.5rem;
    border-radius: 20px;
    background: ${e=>e.theme.colors.panel};

    figcaption { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; margin-bottom: 1rem; }
    .switch { display: inline-flex; gap: 0.25rem; margin-bottom: 1.25rem; padding: 0.3rem; border-radius: 999px; background: ${e=>e.theme.colors.border}; }
    .switch button { padding: 0.45rem 1.5rem; border: 0; border-radius: 999px; background: transparent; color: ${e=>e.theme.colors.textSecondary}; font-size: 1.5rem; font-weight: 700; line-height: 1.3; }
    .switch button[aria-pressed='true'] { background: ${e=>e.theme.colors.panel}; color: ${e=>e.theme.colors.text}; }
    figcaption span::before { content: ''; display: inline-block; width: 12px; height: 12px; margin-right: 0.45rem; border-radius: 3px; background: #F2B200; }
    figcaption .used::before { background: ${e=>e.theme.colors.accent}; }
    svg { display: block; width: 100%; }
    text { fill: ${e=>e.theme.colors.textSecondary}; font-size: 13px; }
    line { stroke: ${e=>e.theme.colors.border}; }
    rect.used { fill: ${e=>e.theme.colors.accent}; }
    figcaption .solar::before { width: 22px; height: 3px; margin-bottom: 4px; border-radius: 0; background: repeating-linear-gradient(to right, #F2B200 0 6px, transparent 6px 8px); }
    rect.heat { fill: #C2410C; }
    figcaption .heat::before { background: #C2410C; }
    rect.oven { fill: #0E9384; }
    figcaption .oven::before { background: #0E9384; }
    rect.home { fill: ${e=>e.theme.colors.textSecondary}; }
    figcaption .home::before { background: ${e=>e.theme.colors.textSecondary}; }
    /* A thin gap keeps the parts apart, also for people who do not see their colours. */
    rect:not(.hit) { stroke: ${e=>e.theme.colors.panel}; stroke-width: 1; }
    rect:not(.hit) { transition: y 1.2s cubic-bezier(0.4, 0, 0.2, 1), height 1.2s cubic-bezier(0.4, 0, 0.2, 1); }
    @media (prefers-reduced-motion: reduce) { rect:not(.hit) { transition: none; } }
    rect.hit { fill: transparent; }
    rect.hit:hover { fill: ${e=>e.theme.colors.text}; fill-opacity: 0.12; }
    .on-fill { pointer-events: none; }
    .on-fill text { fill: #fff; stroke: rgba(0, 0, 0, 0.55); stroke-width: 3px; paint-order: stroke; font-weight: 700; }
    polyline { fill: none; stroke: #F2B200; stroke-width: 3; stroke-dasharray: 7 3.5; stroke-linejoin: round; }
  }

  .lightbox {
    width: min(96vw, 1280px);
    max-width: none;
    margin: auto;
    padding: 0;
    border: 0;
    border-radius: 16px;
    background: #111;

    &::backdrop { background: rgba(0, 0, 0, 0.8); }
    img { display: block; width: 100%; height: auto; }
    button { position: absolute; top: 12px; right: 12px; padding: 0.5rem 1.1rem; border: 0; border-radius: 999px; background: #fff; color: #111; font-weight: 700; }
  }


  @media (max-width: 800px) {
    section { margin-top: 3.5rem; }
    .columns, .shots-grid, .split { grid-template-columns: minmax(0, 1fr); }
    .numbers-row { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem 1rem; }
    .chart { padding: 1rem 0.75rem; }
    .chart text { font-size: 17px; }
    /* Edge to edge: below 200px of height the buttons of the YouTube player overlap. */
    .project-cover:has(iframe, .video) { margin-inline: -1.5rem; border-radius: 0; }
    .project-cover iframe { min-height: 200px; }
  }
`,hf=H.ul`
  &&&& { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem 1.5rem; margin: 1.25rem 0; padding: 0; list-style: none; }
  &&&& li { margin: 0; padding: 0; border: 0; color: ${e=>e.theme.colors.textSecondary}; font-size: 0.95rem; line-height: 1.4; }
  &&&& li::before { content: none; }
  strong { display: block; color: ${e=>e.theme.colors.text}; font-size: 2rem; letter-spacing: -0.02em; line-height: 1.2; }
`,gf=H.div`
  margin-top: 1.25rem;
  color: ${e=>e.theme.colors.textSecondary};

  &&& ul {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 1.75rem;
    margin: 0.75rem 0 0;
    padding: 0;
    list-style: none;
  }

  &&& li {
    display: flex;
    margin: 0;
    font-size: 0.95rem;
    font-weight: 600;
    line-height: 1.2;
  }

  .logo {
    background: currentColor;
    opacity: 0.8;
    transition: background-color 0.25s, opacity 0.25s;
    -webkit-mask: center / contain no-repeat;
    mask: center / contain no-repeat;
  }

  li:hover .logo {
    background: var(--tone, ${e=>e.theme.colors.text});
    opacity: 1;
  }
`,q={target:`_blank`,rel:`noopener noreferrer`,"aria-describedby":`new-tab`},_f=e((e=>{l();var t=d(),n=60103;if(e.Fragment=60107,typeof Symbol==`function`&&Symbol.for){var r=Symbol.for;n=r(`react.element`),e.Fragment=r(`react.fragment`)}var i=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a=Object.prototype.hasOwnProperty,o={key:!0,ref:!0,__self:!0,__source:!0};function s(e,t,r){var s,c={},l=null,u=null;for(s in r!==void 0&&(l=``+r),t.key!==void 0&&(l=``+t.key),t.ref!==void 0&&(u=t.ref),t)a.call(t,s)&&!o.hasOwnProperty(s)&&(c[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)c[s]===void 0&&(c[s]=t[s]);return{$$typeof:n,type:e,key:l,ref:u,props:c,_owner:i.current}}e.jsx=s,e.jsxs=s})),J=e(((e,t)=>{t.exports=_f()}))(),ep=({href:e,children:t,...n})=>e.startsWith(`/`)?J.jsx(B,{to:e,...n,children:t}):J.jsx(`a`,{href:e,...q,...n,children:t}),tp=({text:e,links:t=[]})=>{let n=t.find(({label:t})=>e.includes(t));if(!n)return J.jsx(J.Fragment,{children:e});let r=e.indexOf(n.label),i=t.filter(e=>e!==n);return J.jsxs(J.Fragment,{children:[J.jsx(tp,{text:e.slice(0,r),links:i}),J.jsx(ep,{href:n.url,children:n.label}),J.jsx(tp,{text:e.slice(r+n.label.length),links:i})]})},np=({path:e})=>J.jsx(`svg`,{viewBox:`0 0 16 16`,width:`18`,height:`18`,fill:`currentColor`,"aria-hidden":`true`,children:J.jsx(`path`,{d:e})}),rp=()=>J.jsx(`svg`,{className:`arrow`,viewBox:`0 0 12 12`,width:`11`,height:`11`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:J.jsx(`path`,{d:`M3 9l6-6M4 3h5v5`})}),ip=()=>J.jsx(`svg`,{viewBox:`0 0 12 12`,width:`14`,height:`14`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:J.jsx(`path`,{d:`M10.500 6h-9M5 2.500L1.500 6 5 9.500`})}),ap={send:`M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z`,sun:`M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708`,moon:`M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278`,linkedin:`M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z`,github:`M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8`},op=({label:e,clients:t})=>J.jsxs(gf,{children:[J.jsx(`small`,{children:e}),J.jsx(`ul`,{children:t.map(({name:e,logo:t,width:n,height:r,tone:i})=>J.jsx(`li`,{title:e,children:t?J.jsx(`span`,{className:`logo`,role:`img`,"aria-label":e,style:{width:n,height:r,WebkitMaskImage:`url(/clients/${t})`,maskImage:`url(/clients/${t})`,"--tone":i}}):e},e))})]});function sp(){let e=st(ue);return(t,n)=>{e.location.pathname!==t&&e.push(t),setTimeout(()=>{let e=n&&document.getElementById(n);e&&(e.hasAttribute(`tabindex`)||(e.tabIndex=-1),e.focus({preventScroll:!0}),e.scrollIntoView({block:e.matches(`section`)?`start`:`center`}),e.matches(`section`)||(e.classList.add(`found`),setTimeout(()=>e.classList.remove(`found`),2400)))},80)}}var cp=new Date().getFullYear()-2017,lp=`I lead IT, e-invoicing and EU co-funded projects from kick-off to go‑live, with distributed, cross-functional teams and both Agile and Waterfall delivery. ${cp} years of experience, based in Portugal and working remotely with international teams since 2019.`,up=`Available for remote roles, full-time or B2B`,dp=[`I'm Rui, based in the north of Portugal. I have always been passionate about technology, and what I enjoy most is using it to build things that make people's lives a little better.`,`My path has gone from biomedical engineering and robotics to e-invoicing, cloud software and national education projects. Each change taught me to learn quickly, listen first and see problems from another angle.`,`I love to travel and to work with people from other countries and cultures, so I am always open to new international collaborations.`],fp=e=>e.normalize(`NFD`).replace(/[^a-zA-Z0-9]+/g,`-`).replace(/-$/,``).toLowerCase(),pp=[{prefix:``,value:cp,suffix:``,label:`years of experience`},{prefix:``,value:50,suffix:`+`,label:`projects led`},{prefix:`€`,value:5,suffix:`M+`,label:`combined budget of projects I have managed`},{prefix:`€`,value:200,suffix:`k+`,label:`raised with funding proposals I wrote`}],mp=[{years:`2026 - Today`,begins:2026.5,role:`Senior IT Project Manager`,company:`Skill-Up Technologies`,url:`https://skillup.tech/`,logo:`/company-skillup.png`,bullets:[`Managing two national digital education projects for the Portuguese Ministry of Education, through its institute EduQA: Ecossistema de Aprendizagem, the learning platform, and Recursos Educativos Digitais (REDs), its interactive resources.`,`Aligning all the project's stakeholders with the technical team, from analysis to implementation.`,`Running both projects with full ownership, and reporting directly to C-level management.`,`Leveraging AI tools to increase my productivity and output in the day-to-day management of both projects.`],media:[{label:`Ecossistema de Aprendizagem`,image:`/ea-resources.jpg`,url:`/projects/ecossistema-de-aprendizagem`},{label:`Recursos Educativos Digitais`,image:`/gired.jpg`,url:`/projects/recursos-educativos-digitais-reds`}],inlineLinks:[{label:`Ecossistema de Aprendizagem`,url:`/projects/ecossistema-de-aprendizagem`},{label:`Recursos Educativos Digitais (REDs)`,url:`/projects/recursos-educativos-digitais-reds`}]},{years:`2025 - 2026`,ends:2026.5,role:`Senior Project Manager`,company:`Sovos`,url:`https://sovos.com/`,logo:`/company-sovos.svg`,facts:[[`40+`,`projects managed in total`],[`30+`,`overlapping projects`],[`10+`,`clients in parallel`]],bullets:[`Main point of contact for a portfolio of enterprise clients, with many subprojects active at the same time.`,`Led end-to-end e-invoicing and tax compliance projects, from kick-off to closure, managing scope, timelines, budget and risks.`,`Led steering committees and handled client escalations.`,`Coordinated user acceptance testing (UAT), go-live and hypercare.`,`Delivered ERP integrations in line with local and international regulatory requirements.`,`Mentored junior project managers and drove continuous process improvement.`],clients:[{name:`Volkswagen Group`,logo:`volkswagen.svg`,width:28,height:28,tone:`#1F78D1`},{name:`Stellantis`,logo:`stellantis.svg`,width:95,height:20,tone:`#5A70D6`},{name:`BMW Group`,logo:`bmw.svg`,width:30,height:30,tone:`#1C7FCB`},{name:`Faurecia`,logo:`faurecia.svg`,width:78,height:24,tone:`#4F6BF5`},{name:`Adient`,logo:`adient.png`,width:70,height:28,tone:`#7A960F`},{name:`TMG Group`,logo:`tmg.png`,width:52,height:24,tone:`#C27A14`},{name:`Santander`,logo:`santander.png`,width:97,height:17,tone:`#EC1C1C`},{name:`Millennium bcp`,logo:`millennium.png`,width:95,height:22,tone:`#DB1F70`},{name:`Jerónimo Martins`,logo:`jeronimomartins.svg`,width:85,height:30},{name:`Sonae`,logo:`sonae.png`,width:72,height:20,tone:`#3571E3`},{name:`Galp`,logo:`galp.png`,width:52,height:24,tone:`#F05A00`},{name:`PRIO`,logo:`prio.png`,width:57,height:20,tone:`#008EAA`},{name:`Science4you`,logo:`science4you.png`,width:80,height:28,tone:`#5F9A2F`},{name:`TMP - Transportes Metropolitanos do Porto`,logo:`tmp.svg`,width:63,height:18},{name:`Lusomorango`,logo:`lusomorango.png`,width:98,height:16},{name:`Amer Sports`,logo:`amersports.svg`,width:113,height:13},{name:`eSPap`,logo:`espap.png`,width:69,height:20}],tags:[`Salesforce`,`E-invoicing`,`Tax compliance`,`ERP integrations`]},{years:`2021 - 2024`,begins:2021.5,role:`IT Project Manager and Scrum Master`,company:`Broadvoice`,url:`https://www.broadvoice.com/`,logo:`/company-broadvoice.avif`,bullets:[`Coordinated globally distributed IT teams across multiple time zones, working on a cloud contact center platform (CCaaS).`,`Managed TWIN, a €950k R&D project with Instituto de Telecomunicações to run contact center services on a hybrid cloud with low-latency, real-time communication.`,`Scrum Master of the DevOps team and of the architecture sprints in a global, fully remote SaaS company, with daily stand-ups, sprint reviews, retrospectives and Agile Poker to prioritise tickets.`,`Lead PM of a release automation project: fewer manual steps and team dependencies, automated QA tests, and deployments connected to GitHub and Jira. Customer clusters on several clouds moved to the new stable and latest releases.`,`Managed an operational cost reduction project, with databases and pods that scale up or down to what each client needs.`,`Coordinated external development with outsourcing partners and wrote requests for proposals (RFPs).`,`Wrote product requirements (PRDs), development notes and other PMO documents, and helped the whole company adopt one simple Confluence structure of initiatives, epics and stories.`,`Presented team performance to the leadership every quarter, compared with previous quarters and with other teams.`],inlineLinks:[{label:`TWIN`,url:`/projects/twin`},{label:`Scrum Master`,url:`/#scrum`}],media:[{label:`TWIN`,image:`/twin.svg`,url:`/projects/twin`},{label:`Scrum Master`,image:`/agile-scrum.svg`,url:`/#scrum`}],tags:[`Node.js`,`Docker`,`Kubernetes`,`Service orchestration`,`AWS`,`Microsoft Azure`,`CI/CD`,`GitHub`,`Grafana`,`Jira`,`Confluence`]},{years:`2017 - 2021`,ends:2021.5,role:`Project Manager & Junior Frontend Developer`,company:`Sensing Future Technologies`,url:`http://www.sensingfuture.com/`,logo:`/company-sensingfuture.svg`,bullets:[`Managed and co-developed ROSE, a €1M, four-year co-funded robotics and telemedicine project, including its web interface, backend and video transmission using a medical-device SDK.`,`Exhibited the final ROSE MVP at RSNA 2019 in Chicago, the world's largest radiology congress.`,`Regularly searched for funding calls and wrote proposals for Horizon 2020 (H2020), AAL, PT2020 and other programmes, raising over €200k for R&D.`,`Contributed to the company's official website, built project websites and developed features for PhysioSensing.`,`Prepared medical certification documentation (ISO 13485 and ISO 9001).`,`Made 30+ videos for the company's YouTube channel and managed marketing strategy, email campaigns, SEO and blog writing.`],media:[{label:`Company website`,image:`/sensingfuture-website.jpg`,url:`https://sensingfuture.com/`},{label:`ROSE demo`,image:`https://img.youtube.com/vi/b-PXUVOqjZY/mqdefault.jpg`,url:`/projects/rose#video`},{label:`RSNA 2019, Chicago`,image:`/rsna-2019.jpg`,url:`/projects/rose#rsna`},{label:`PhysioSensing`,image:`https://img.youtube.com/vi/mAHisGCOYgw/mqdefault.jpg`,url:`/projects/physiosensing`},{label:`LEAVES`,image:`/leaves-project.jpg`,url:`/projects/leaves`},{label:`BodyCare`,image:`/bodycare-project.jpg`,url:`/projects/bodycare`}],inlineLinks:[{label:`RSNA 2019`,url:`/projects/rose#rsna`},{label:`ROSE`,url:`/projects/rose`},{label:`PhysioSensing`,url:`/projects/physiosensing`}],links:[{name:`Company video, with the team`,url:`https://sensingfuture.com/uploads/sensing-future-showcase-full-opt.mp4`},{name:`Horizon 2020`,url:`https://research-and-innovation.ec.europa.eu/funding/funding-opportunities/funding-programmes-and-open-calls/horizon-2020_en`},{name:`AAL Europe`,url:`http://www.aal-europe.eu/`},{name:`Videos I made`,url:`/projects/physiosensing#videos`}],tags:[`HTML`,`CSS`,`JavaScript`,`React`,`C#`,`WPF`,`Final Cut Pro X`,`ISO 13485`,`ISO 9001`]}],hp=[{years:`2014 - 2015`,title:`Research Fellow`,place:`Dept. of Chemical Engineering, University of Coimbra`,url:`https://www.uc.pt/en/fctuc/deq`,logo:`/company-university-coimbra.png`,bullets:[`Developed and extensively tested an innovative medical device for my Master's thesis: soft contact lenses with improved oxygen capacity.`,`Applied particle size analysis (DLS), electron microscopy (SEM/TEM), contact angle and transmittance analysis, bulk copolymerization and sol-gel methods.`],media:[{label:`Master's thesis`,image:`/masters-thesis.jpg`,url:`https://estudogeral.uc.pt/handle/10316/36257`}]},{years:`2010 - 2015`,title:`MSc in Biomedical Engineering`,place:`University of Coimbra`,url:`https://www.uc.pt/en/fctuc/df/teaching/biomedical-engineering/`,logo:`/company-university-coimbra.png`,text:`Specialization in Biomedical Instrumentation and Biomaterials.`}],gp={title:`How I keep distributed teams moving`,text:`As Scrum Master of a DevOps team spread across several time zones, I learned to keep the routine light and useful.`,events:[{name:`Daily stand-ups`,text:`kept a distributed team aligned and blockers visible.`},{name:`Sprint reviews`,text:`showed finished work to stakeholders and gathered feedback.`},{name:`Retrospectives`,text:`turned what we learned into the next improvement.`}],today:`I have carried that knowledge and experience with me to this day. I treat each iteration as a step up in value, and keep Return on Investment (ROI) and stakeholder satisfaction as my priorities.`},_p=[{title:`Autonomy from A to Z`,text:`I take projects from idea to result with little supervision, within the agreed timeline.`},{title:`Results and return`,text:`I plan with Return on Investment (ROI) in mind, compare what teams and suppliers deliver with what was agreed, and raise the bar in each iteration.`},{title:`Business development`,text:`Startup experience, with hands-on business development, B2B sales and public speaking.`}],em=[{area:`Lead`,items:[[`Project & stakeholder management`,5],[`Agile, Scrum, Waterfall and the SAFe mindset`,5],[`Risk and budget management`,4]]},{area:`Deliver`,items:[[`Functional analysis, requirements and specifications`,4],[`Atlassian Jira, Confluence, Miro, Trello`,5],[`Salesforce, Odoo and other CRMs`,4],[`Microsoft Project, SharePoint, Power BI`,4]]},{area:`Technical fluency`,items:[[`AI for productivity and automation: Claude, ChatGPT`,4],[`Git, GitHub, Xcode, macOS, Windows, Linux`,3],[`HTML, CSS, Sass, Bootstrap, JavaScript, TypeScript, React`,3],[`SQL, C#, WPF, Python, Arduino`,2]]}],tm={text:`Technology changes fast, and I keep up with it. I follow the latest AI models closely, test them early in real project work and keep what improves the result. I settle quickly into new teams, tools and industries, take ownership from day one, and keep management informed with clear, well-documented results.`,rows:[[[`Jira`,`jira`],[`Confluence`,`confluence`],[`Claude`,`claude`],[`ChatGPT`,`openai`],[`Miro`,`miro`],[`Trello`,`trello`],[`Microsoft 365`,`microsoft`],[`Power BI`,`powerbi`],[`Salesforce`,`salesforce`],[`Odoo`,`odoo`],[`Grafana`,`grafana`],[`Docker`,`docker`],[`Kubernetes`,`kubernetes`],[`AWS`,`amazonaws`],[`Azure`,`microsoftazure`]],[[`GitHub`,`github`],[`Git`,`git`],[`React`,`react`],[`TypeScript`,`typescript`],[`JavaScript`,`javascript`],[`Node.js`,`nodedotjs`],[`HTML`,`html5`],[`CSS`,`css3`],[`Sass`,`sass`],[`Bootstrap`,`bootstrap`],[`Xcode`,`xcode`],[`SQL`,`sql`],[`C#`,`csharp`],[`Python`,`python`],[`Arduino`,`arduino`],[`Home Assistant`,`homeassistant`],[`Linux`,`linux`]]]},nm=[[`Portuguese`,5,`Native (C2)`],[`English`,5,`Fluent (C1)`],[`Spanish`,2,`Basic`],[`French`,2,`Basic`]],rm=[{name:`Scrum Master Accredited Certification™`,url:`https://www.scrum-institute.org/badges/11521747165825`},{name:`Responsive Web Design (freeCodeCamp)`,url:`https://www.freecodecamp.org/certification/ruimpinho/responsive-web-design`},{name:`Learning GDPR (LinkedIn Learning)`,url:`https://www.linkedin.com/learning/certificates/845a36c2b4e0da038e546bf86b2d068900118bdfada5c521ce74fd750b21ea1f/`},{name:`Generative AI for Project Management (MoOngy, 2026)`},{name:`Entrepreneurship, 50-hour course (IEFP, 2025)`},{name:`Cybersecurity and Digital Platforms (IEFP, 2021)`}],im=[`The team at the ROSE stand`,`The stand, with the doctor station`,`Trying the doctor station`,`The robot arm during a demonstration`,`Showing the patient station`,`Visitors following a remote exam`,`Preparing a demonstration`,`ROSE on the presentation screen`,`Presenting the first clinical results`,`McCormick Place, in Chicago`,`The main entrance hall`,`Between sessions`,`The exhibition hall`,`The exhibition hall, with other companies`].map((e,t)=>({src:`/rsna/${String(t+1).padStart(2,`0`)}.jpg`,alt:e}));im.unshift({src:`/rsna/00.jpg`,alt:`Welcome to RSNA 2019`});var am=[{name:`Ecossistema de Aprendizagem`,method:`Agile`,begins:2026.5,title:`Ecossistema de Aprendizagem (EA)`,topics:[`IT`,`Education`,`R&D`],year:`2026 - Today`,lang:`pt`,image:`/ea-resources.jpg`,alt:`Page of the platform with example lessons for primary school, each with a picture, its length and its subject`,logo:{image:`/logos/ea.svg`,background:`#071A4D`},mention:{words:`REDs`,project:`Recursos Educativos Digitais (REDs)`},seals:[{image:`/logos/eduqa.svg`,alt:`EduQA`,width:247,height:69,background:`#071A4D`},{image:`/company-skillup.png`,alt:`Skill-Up Technologies`,width:150,height:87},{image:`/funding/prr.svg`,alt:`PRR, Portuguese Republic and NextGenerationEU`,width:285,height:25,background:`#071A4D`}],text:`National learning platform for students, teachers and families in Portugal, designed around open standards, accessibility, adaptive learning and AI. I manage the project and align its stakeholders with the technical team.`,note:`For the Ministry of Education (EduQA). Funded by the Recovery and Resilience Plan (PRR) and NextGenerationEU.`,linkLabel:`Official website`,url:`https://ea.eduqa.pt/`,moreLinks:[{label:`Contract award`,url:`https://ted.europa.eu/en/notice/-/detail/244023-2025`}],details:{facts:[[`Role`,`Senior IT Project Manager`],[`Company`,`Skill-Up Technologies`],[`Client`,`Ministry of Education (EduQA)`],[`Consortium`,`NTT Data and Skill-Up (Kautak)`],[`Period`,`2026 - Today`],[`Budget`,`€12,298,440 public contract`],[`Funding`,`PRR and NextGenerationEU`]],did:[`Joined during execution. I manage the project alongside REDs, its sister project with the interactive resources.`,`Align all the project's stakeholders with the technical team, from analysis to implementation.`,`Turn the public specification into delivered features, working hands-on with the technical team.`,`Implement the taxonomies behind search and discovery, by subject, school year and curriculum.`,`Manage the content lifecycle, from planning and publication to data quality and consistency.`,`Coordinate the stakeholders who supply the resources, from delivery to publication.`,`Turn usability, accessibility and load test reports into improvements to the platform.`,`Run the project with full ownership, and report directly to C-level management.`],result:`The platform is online and open to the public.`},tour:{title:`Inside the platform`,text:`The home page after signing in, from top to bottom, and what the public specification asks for.`,image:`/ea-home-full.jpg`,alt:`Home page of Ecossistema de Aprendizagem after signing in, with resources for each school level`,points:[[`One place for every school level`,`Students, teachers and families sign in to the same platform, from primary to secondary education.`],[`Resources that are easy to find`,`Classified by subject, school year, topic and national curriculum, with search and filters.`],[`Open standards`,`SCORM, xAPI, cmi5 and LTI, so that content from different providers works together.`],[`Accessible by design`,`Usability and accessibility at the level of the Portuguese Silver Seal, tested with real users.`],[`Learning that adapts`,`Adaptive learning and AI adjust the activities to the level of each student.`],[`Ready for growth`,`Regular performance tests check response times as more people join.`]]}},{name:`Recursos Educativos Digitais (REDs)`,short:`Recursos Educativos Digitais`,method:`Agile`,begins:2026.5,topics:[`IT`,`Education`,`R&D`],year:`2026 - Today`,lang:`pt`,image:`/gired.jpg`,alt:`GiRED, the learning platform, with a list of illustrated courses`,logo:{image:`/logos/gired.png`,background:`#fff`},mention:{words:`Ecossistema de Aprendizagem`,project:`Ecossistema de Aprendizagem`},seals:[{image:`/logos/eduqa.svg`,alt:`EduQA`,width:247,height:69,background:`#071A4D`},{image:`/company-skillup.png`,alt:`Skill-Up Technologies`,width:150,height:87},{image:`/funding/prr.svg`,alt:`PRR, Portuguese Republic and NextGenerationEU`,width:285,height:25,background:`#071A4D`}],text:`Interactive learning resources in Portuguese, Maths and Science for grades 1 to 9, delivered through Ecossistema de Aprendizagem. The public specification calls for 2,290 learning sequences.`,note:`For the Ministry of Education (EduQA). Funded by the Recovery and Resilience Plan (PRR) and NextGenerationEU.`,linkLabel:`Browse the resources`,url:`https://lms.gired.pt/`,moreLinks:[{label:`Public specification`,url:`https://www.dge.mec.pt/sites/default/files/Noticias_documentos/ce_clpq_01_2025_dge_red_prr.pdf`},{label:`Contract award`,url:`https://ted.europa.eu/en/notice/-/detail/104202-2026`}],details:{facts:[[`Role`,`Senior IT Project Manager`],[`Company`,`Skill-Up Technologies`],[`Client`,`Ministry of Education (EduQA)`],[`Consortium`,`Indra, IPC, Kendir, Skill-Up and ISTI`],[`Period`,`2026 - Today`],[`Budget`,`€9,970,000 public contract`],[`Scope`,`2,290 learning sequences in the public specification`],[`Funding`,`PRR and NextGenerationEU`]],did:[`Joined during execution. I manage the project alongside Ecossistema de Aprendizagem, the platform that delivers the resources.`,`Coordinate the stakeholders and keep the work aligned with the goals of the contract.`,`Work directly with the technical team to meet the public specification.`,`Follow a Scrum-based approach, as the specification requires.`],result:`The resources can be browsed online.`},tour:{title:`What it takes to deliver`,text:`Each resource combines teaching, design, technology and quality control. This is what the public specification asks for.`,points:[[`Learning sequences`,`Connected activities and challenges, built around the national curriculum for each subject and school year.`],[`Adaptive learning and AI`,`Activities that adjust to each student, in line with European rules on artificial intelligence.`],[`Interactive by nature`,`Simulations and game elements that keep students involved and reward progress.`],[`Accessible to everyone`,`WCAG at level AA, plus the Portuguese Silver Seal of digital usability and accessibility.`],[`Independent validation`,`An external entity reviews and certifies the resources, with pilots in schools.`],[`Tested and connected`,`Unit, load and security tests, with xAPI and cmi5 to exchange data with the platform.`]]}},{name:`Smart Home Automations`,method:`Agile`,topics:[`IT`,`Smart home`],year:`2022 - Today`,diagram:!0,text:`Home automation with a return for the people who live there. One simple interface runs the whole house, surplus solar power heats the water and charges the electric vehicle (EV), and local storage reduces monthly subscriptions. Planned, built and run on my own in two homes, with Home Assistant.`,note:`Personal project.`,details:{facts:[],did:[]}},{name:`TWIN`,method:`Waterfall`,begins:2021.5,topics:[`IT`,`R&D`],year:`2021 - 2023`,image:`/twin-cover.svg`,alt:`TWIN logo`,logo:{image:`/twin-cover.svg`},seals:[{image:`/funding/compete2020.png`,alt:`COMPETE 2020, Portugal 2020 and the European Regional Development Fund`,width:760,height:77}],text:`Hybrid cloud platform to manage contact center services and infrastructure, designed for low-latency, real-time communication.`,note:`€950k R&D project with Instituto de Telecomunicações, co-funded by COMPETE 2020.`,linkLabel:`About TWIN`,url:`https://www.it.pt/Projects/Index/4750`,phases:[{name:`Conception & Initiation`,items:[[`Before I joined`,`The project began before I joined the team.`]]},{name:`Definition & Planning`,items:[[`Before I joined`,`I came in during the next phase.`]]},{name:`Launch & Execution`,items:[[`I joined here`,`As IT project manager, with the work already under way.`],[`Distributed teams`,`I coordinated IT teams across several time zones.`]]},{name:`Performance & Control`,items:[[`Two partners`,`I managed the project between the company and Instituto de Telecomunicações.`],[`Service levels`,`Clear limits for latency and jitter.`]]},{name:`Project Close`,items:[[`Completed in 2023`,`Two and a half years of research and development.`],[`The aim`,`Improve an existing product and prepare a new one.`]]}],details:{facts:[[`Role`,`IT Project Manager`],[`Company`,`Broadvoice`],[`Consortium`,`Broadvoice and Instituto de Telecomunicações`],[`Period`,`2021 - 2023`],[`Budget`,`€950,340, of which €565,398 from the EU`],[`Approach`,`Waterfall`],[`Funding`,`COMPETE 2020, through Portugal 2020 and the EU (ERDF)`]],about:`Contact centers depend on real-time communication, where every delay is noticed. TWIN researched a single way to manage services and infrastructure in a hybrid cloud, from local equipment to remote data centers, with clear limits for latency and jitter. The goal was to improve an existing product, prepare a new one and advance the research in the field.`,did:[`Joined during execution and managed the project between the company and the research institute.`,`Kept the consortium aligned with the goals of the original proposal.`,`Coordinated the stakeholders on both sides, from research to product development.`,`Coordinated distributed IT teams across several time zones.`,`Wrote technical reports about the work carried out.`],result:`The project was completed in 2023, after two and a half years of research and development.`}},{name:`BodyCare`,method:`Waterfall`,ends:2021.5,topics:[`Healthcare`,`R&D`],year:`2021`,image:`/bodycare-project.jpg`,alt:`A bed with a sensor mat under the pillow, shown at a technology fair`,text:`Sensorized textile mat for hospital beds that helps prevent pressure ulcers. It detects anomalies and informs healthcare professionals through pressure map software. I wrote the funding proposal, managed the project and coordinated its stakeholders.`,note:`With Nanopaint. Funded by SmartX, the European Smart Textiles Accelerator.`,seals:[{image:`/funding/smartx.png`,alt:`SmartX, European Smart Textiles Accelerator`,width:220,height:109}],linkLabel:`About BodyCare`,url:`https://sensingfuture.com/en/innovation/`,moreLinks:[{label:`SmartX selection (in Portuguese)`,url:`https://portugaltextil.com/inovacao-lusa-distingue-se-na-europa/`},{label:`About SmartX`,url:`https://www.textile-platform.eu/news/smartx-the-european-smart-textiles-accelerator`}],details:{facts:[[`Role`,`Project Manager`],[`Company`,`Sensing Future Technologies`],[`Consortium`,`Sensing Future Technologies and Nanopaint`],[`Period`,`2021`],[`Funding`,`SmartX, the European Smart Textiles Accelerator, through Horizon 2020`],[`Selection`,`One of 6 projects chosen, from 43 eligible`]],about:`Patients who spend a long time in bed can develop pressure ulcers. BodyCare is a mattress cover for hospital beds with pressure sensors in the textile. It measures the critical parameters, and the software alerts the medical team when the patient needs to be moved. Sensing Future developed it with Nanopaint, a Portuguese company that makes functional inks and printed sensors.`,did:[`Took part in defining the scope and wrote the funding proposal.`,`Managed the project between the two companies.`,`Coordinated the stakeholders and kept the work aligned with the goals of the proposal.`,`Wrote technical reports about the work carried out.`],result:`The proposal I wrote was one of the six that SmartX funded in its third and last call, from 43 eligible projects across Europe.`}},{name:`LEAVES`,method:`Waterfall`,ends:2021.5,topics:[`IT`,`Healthcare`,`R&D`],year:`2020 - 2021`,image:`/leaves-project.jpg`,alt:`LEAVES logo over a photo of older people playing a board game together`,logo:{image:`/leaves-project.jpg`},text:`Online service that helps older adults cope with prolonged grief after losing their spouse. I managed Sensing Future's part of the project and built its full website.`,note:`Funded by the European AAL Programme: €2.5M, with nine partners from the Netherlands, Switzerland and Portugal.`,seals:[{image:`/funding/aal.png`,alt:`AAL Programme`,width:263,height:124}],linkLabel:`About LEAVES`,url:`https://www.aal-europe.eu/projects/leaves/`,phases:[{name:`Conception & Initiation`,items:[[`The scope`,`I took part in defining it.`],[`The need`,`Older adults who cannot process the loss of their spouse.`],[`The consortium`,`Nine partners from three countries.`]]},{name:`Definition & Planning`,items:[[`Work packages`,`I wrote the ones for our part of the project.`],[`Service model`,`Designed with older adults and care professionals.`]]},{name:`Launch & Execution`,items:[[`The website`,`I built the full website of the project.`],[`The service`,`An online grief programme, guided by a virtual agent.`]]},{name:`Performance & Control`,items:[[`Everyone aligned`,`I handled our communication with partners and final users.`]]},{name:`Project Close`,items:[[`Trials`,`Planned in the Netherlands, Switzerland and Portugal.`],[`Route to market`,`Different for each country.`]]}],details:{facts:[[`Role`,`Project Manager and developer`],[`Company`,`Sensing Future Technologies`],[`Consortium`,`Nine partners from the Netherlands, Switzerland and Portugal`],[`Period`,`2020 - 2021`],[`Budget`,`€2.5M, of which €1.5M from public funding`],[`Funding`,`AAL, the European Active Assisted Living Programme`]],about:`Most older adults mourn for some time and then continue their lives. Others cannot process the loss of their partner, and prolonged grief can lead to loneliness, depression and heart problems. LEAVES combines an online grief programme, guided by a virtual agent, with support from care professionals when a person is not doing well.`,did:[`Managed Sensing Future's part of the project, in line with the goals of the proposal.`,`Wrote its work packages and technical reports.`,`Built the project's full website.`,`Handled the company's communication, to keep partners, stakeholders and final users aligned in three countries.`]}},{name:`ROSE`,method:`Waterfall`,featured:!0,topics:[`IT`,`Healthcare`,`R&D`,`Robotics`],year:`2017 - 2020`,video:`b-PXUVOqjZY`,gallery:[{src:`/rose-cover.jpg`,alt:`ROSE, Robot Sensing for Tele-Ecography`},{src:`/rose-video.jpg`,alt:`A doctor using the ROSE doctor station, with the ultrasound image on screen`},{src:`/rsna-2019.jpg`,alt:`The ROSE team at RSNA 2019 in Chicago`}],text:`Robotic system for remote ultrasound exams over the internet. As project manager, I led the project and co-developed its software.`,note:`€1M project with the University of Coimbra, Luz Saúde and Instituto Pedro Nunes, funded by Centro 2020. Exhibited at RSNA 2019 in Chicago.`,linkLabel:`About ROSE`,url:`https://rose.las.ipn.pt/`,tour:{title:`How it works`,text:`Doctor and patient can be in different places, linked over the internet.`,picture:{src:`/rose-stations.jpg`,alt:`The medical station and the patient station, linked over the internet, with force and force feedback between them`,width:658,height:615},article:`https://sensingfuture.com/en/blog/covid-19-and-telemedicine-the-future-of-global-healthcare/`,points:[[`Two stations`,`One for the doctor and one for the patient, each with its own robotic equipment.`],[`Touch at a distance`,`The doctor feels when and how the probe touches the patient.`],[`Less travel`,`Hospitals and small clinics can reach a specialist without moving the patient.`],[`Safer in an epidemic`,`An exam without physical contact protects patients and health professionals.`]]},photos:im,logo:{image:`/logos/rose.png`,background:`#fff`},meaning:`Robot Sensing for Tele-Ecography`,seals:[{image:`/funding/centro2020.png`,alt:`Centro 2020, Portugal 2020 and the European Regional Development Fund`,width:497,height:40}],phases:[{name:`Conception & Initiation`,items:[[`The scope`,`I took part in defining it.`],[`The need`,`Few doctors specialise in ultrasound, and many patients live far from one.`],[`The consortium`,`A company, a university, a healthcare group and a research institute.`]]},{name:`Definition & Planning`,items:[[`Budget`,`€1M over the project, funded by Centro 2020 and the EU.`],[`Approach`,`Waterfall, one phase after another.`]]},{name:`Launch & Execution`,items:[[`Two stations`,`The doctor moves a probe, and a robot arm repeats the movement on the patient.`],[`The software`,`Web interface, backend and live video.`]]},{name:`Performance & Control`,items:[[`Four partners`,`I managed the project across all of them.`],[`Patient safety`,`Force limited by the hardware, and felt by the doctor.`]]},{name:`Project Close`,items:[[`Working MVP`,`A complete remote exam, from one station to the other.`],[`RSNA 2019`,`Exhibited in Chicago, at the largest radiology congress.`]]}],details:{facts:[[`Role`,`Project Manager and developer`],[`Company`,`Sensing Future Technologies`],[`Consortium`,`Sensing Future Technologies (lead), University of Coimbra, Luz Saúde and Instituto Pedro Nunes`],[`Period`,`2017 - 2020`],[`Budget`,`€1,045,440, of which €746,980 from the EU`],[`Approach`,`Waterfall`],[`Funding`,`Centro 2020, through Portugal 2020 and the EU (ERDF)`]],about:`Few doctors specialise in ultrasound, and many patients live far from one. With ROSE, the doctor moves a probe in one place, a robot arm repeats the movement on the patient in another, and the ultrasound image comes back live.`,did:[`Managed the project across a company, a university, a healthcare group and a research institute.`,`Kept the consortium aligned with the goals of the original proposal.`,`Coordinated the stakeholders and wrote technical reports about the work carried out.`,`Co-developed the web interface and the backend.`,`Worked on the video transmission, using a medical-device SDK.`],result:`We finished a working MVP and exhibited it in Chicago at RSNA 2019, the world's largest radiology congress.`}},{name:`PhysioSensing`,method:`Agile`,ends:2021.5,topics:[`IT`,`Healthcare`],year:`2017 - 2021`,video:`mAHisGCOYgw`,logo:{image:`/logos/physiosensing.svg`,background:`#fff`},text:`Medical device software to assess balance and gait. I developed new evaluation protocols in C# and WPF.`,linkLabel:`Official website`,url:`http://www.physiosensing.net/`,moreLinks:[{label:`Product page`,url:`https://sensingfuture.com/en/products/physiosensing/`}],cover:{src:`/physiosensing-software.jpg`,alt:`PhysioSensing software: the menu to evaluate, exercise and play, and its clinical reports`},videoGroups:[{title:`Balance protocols`,text:`Clinical tests of balance. The patient stands on the platform, and the software shows and records the result in real time. Several include normative data and a clinical report.`,videos:[{id:`mAHisGCOYgw`,title:`Limits of Stability`},{id:`FufLv_9wNtk`,title:`Fall Risk`},{id:`7eeCMfxcwlI`,title:`Sensory Interaction on Balance (mCTSIB)`},{id:`XqyNens29ks`,title:`Romberg Test`},{id:`Ode0puq6qwU`,title:`Body Sway`},{id:`KcaNlzRx14U`,title:`Rhythmic Weight Shift`},{id:`VwHmJonIZWc`,title:`Weight Bearing Squat`},{id:`kb8TqvHxkVE`,title:`Unilateral Stance`},{id:`rB5Mb8KS5rE`,title:`Balance Error Scoring System (BESS)`}]},{title:`Virtual reality`,text:`LibraVR takes the assessment and the exercises into virtual scenes, from a supermarket to a game.`,videos:[{id:`-ds5tULi4QI`,title:`Assessment`},{id:`7RcUp3XAz-M`,title:`Training exercises`},{id:`PJLUsWSKqPM`,title:`Rehabilitation games`}]},{title:`Gait and foot pressure`,text:`Pressure maps of the feet, standing still or walking, and the set-up of the software.`,videos:[{id:`TMjMQRec3nQ`,title:`Podo software`},{id:`UOq3Q8va3X8`,title:`Gait assessment app`},{id:`vbX6_doKucA`,title:`Installation instructions`}]}],details:{facts:[[`Role`,`Junior Frontend Developer`],[`Company`,`Sensing Future Technologies`],[`Period`,`2017 - 2021`],[`Technology`,`C# and WPF`],[`Measures`,`Plantar pressure, centre of pressure, sway and weight distribution`],[`Used in`,`Vestibular, neurological and orthopaedic rehabilitation, and sports medicine`]],about:`PhysioSensing is a balance and pressure platform with its own software. The patient stands on the platform and follows their own balance on the screen, while the professional evaluates, sets exercises or uses games for rehabilitation.`,did:[`Coordinated the launch of new features with the sales team.`,`Developed new evaluation protocols in C# and WPF.`,`Made the videos that explain its protocols, app and virtual reality exercises.`,`Prepared medical certification documentation at the company (ISO 13485 and ISO 9001).`]}},{name:`ABB Ball Dealer`,topics:[`IT`,`Robotics`],year:`2013 - 2014`,video:`tyQr7PQp8zw`,logo:{image:`/company-university-coimbra.png`,background:`#fff`},text:`University project: user interface in C# to control an ABB robot.`,linkLabel:`Watch the video`,url:`https://youtu.be/tyQr7PQp8zw`,details:{facts:[[`Role`,`Student developer`],[`Where`,`Faculty of Sciences and Technology, University of Coimbra (FCTUC)`],[`Team`,`Three students of the MSc in Biomedical Engineering`],[`Support`,`Professor Norberto Pires`],[`Period`,`2013 - 2014`],[`Technology`,`C#`]],did:[`Built the visual interface that lets anyone control the robot, in C#.`,`Worked with the software that moves the ABB robot.`],result:`A working demonstration, recorded on video.`}}],om={roi:{value:`3x`,text:`Estimated improvement in the ROI of solar panels`},roiNote:`Estimate for a home that buys a lot of energy from the grid and charges the EV and heats the water at night. The share of solar energy used at home goes from about 25% to about 75%.`,day:{before:`The EV charges at a fixed 5 A and the water heater starts at 10:00, whatever the sun does. Everything above the line is bought from the grid.`,after:`The water heater works when the sun allows it, and the EV takes what is left. It charges with fewer amps when a cloud passes, pauses while the oven is on, and speeds up again afterwards.`,note:`A simulation of the same day with the rules of my automation, in watts. The water needs the same energy in both cases, about 2 kWh.`},facts:[[`2022`,`year I started`],[`2`,`homes set up`],[`100+`,`devices connected`],[`30+`,`automations written`]],returns:[{name:`More from the solar investment`,text:`Surplus power heats the water and charges the EV first, so the house buys less from the grid with the same panels.`},{name:`Fewer monthly subscriptions`,text:`Most of the information is stored and processed at home, in a small home lab, instead of in paid external services.`},{name:`Easy and fun to use`,text:`One clear interface replaces a separate app for each brand, so everyone at home can use it.`},{name:`Investment in stages`,text:`A test in a virtual machine came first, at no extra cost. Dedicated hardware came only once the idea had proved useful.`}],phases:[{name:`Conception & Initiation`,items:[[`Prove it works`,`Home Assistant in a virtual machine (UTM on macOS), at no extra cost.`],[`Define the scope`,`Lower energy costs and one simple interface.`]]},{name:`Definition & Planning`,items:[[`Collect the specifications`,`Technical details of each device and how it connects.`],[`Plan the time`,`The order and duration of each integration.`]]},{name:`Launch & Execution`,items:[[`Give it a home`,`A dedicated server that runs day and night.`],[`Connect everything`,`One component at a time.`],[`Design the interface`,`Dashboards built room by room.`]]},{name:`Performance & Control`,items:[[`Automate and measure`,`Automations checked against real energy data.`],[`Fine-tune`,`Limits and timings adjusted until everything ran smoothly.`]]},{name:`Project Close`,items:[[`Prove the result`,`A system tested in a real home.`],[`Do it again`,`The same process in a second house.`]]}],integrations:[{title:`Solar and energy`,items:[[`SolaX Inverter Modbus`,`solax`,`https://homeassistant-solax-modbus.readthedocs.io/`,`Live data from the solar inverter`],[`Helios Forecast`,`helios`,`https://github.com/ReikanYsora/Helios-Forecast`,`Solar production for the next day`],[`Forecast.Solar`,`forecast-solar`,`https://www.home-assistant.io/integrations/forecast_solar/`,`A second solar forecast`],[`Tesla Fleet`,`tesla`,`https://www.home-assistant.io/integrations/tesla_fleet/`,`EV charging`],[`Shelly`,`shelly`,`https://www.home-assistant.io/integrations/shelly/`,`Energy meters`]]},{title:`Prices and weather`,items:[[`OMIE`,`omie`,`https://github.com/luuuis/hass_omie`,`Electricity market prices`],[`DGEG Preços Combustíveis`,`dgeg`,`https://github.com/netsoft-ruidias/ha-custom-component-precoscombustiveis`,`Fuel prices in Portugal`],[`IPMA`,`ipma`,`https://www.home-assistant.io/integrations/ipma/`,`Portuguese weather service`],[`Met.no`,`met`,`https://www.home-assistant.io/integrations/met/`,`Second weather forecast`]]},{title:`Devices and apps`,items:[[`HomeKit Bridge`,`homekit`,`https://www.home-assistant.io/integrations/homekit/`,`Control from Apple Home`],[`IKEA TRÅDFRI`,`ikea`,`https://www.home-assistant.io/integrations/tradfri/`,`Lights and remotes`],[`Tuya`,`tuya`,`https://www.home-assistant.io/integrations/tuya/`,`Smart devices from several brands`],[`Apple TV`,`apple-tv`,`https://www.home-assistant.io/integrations/apple_tv/`,`TV and media`],[`Candy`,`candy`,`https://github.com/ofalvai/home-assistant-candy`,`Washing machine`],[`Mobile App`,`mobile-app`,`https://www.home-assistant.io/integrations/mobile_app/`,`Alerts on my phone`],[`Security and privacy`,`home-security`,``,`Designed with security in mind, with data processed locally`]]}],rooms:[{name:`Home`,image:`/smart-home/home.jpg`,text:`Live energy figures, weather, solar forecast and a way into every room.`},{name:`Pantry`,image:`/smart-home/pantry.jpg`,text:`The energy centre: water heater, net metering and market price.`},{name:`Energy charts`,image:`/smart-home/charts.jpg`,text:`Production, consumption and net metering through the day.`}],together:[{name:`Many brands, one system`,text:`Lights, plugs, appliances, speakers, TV, energy meters, solar panels and the EV all work from the same interface.`},{name:`Comfort in every room`,text:`Each room has its own lights, with brightness and colour temperature, from the dashboard or a remote.`},{name:`A decision every 15 seconds`,text:`The main automation compares solar production with consumption. The water heater comes first, and the EV takes the rest.`},{name:`Messages that matter`,text:`My phone tells me when the water is hot, and warns me in the afternoon if it is not.`},{name:`Built to be stable`,text:`Minimum on and off times stop devices from switching all the time.`}]},sm=[{name:`E-invoicing projects at Sovos`,topics:[],year:`2025 - 2026`,title:`E-invoicing and tax compliance for enterprise clients`,text:`At Sovos I led more than 40 projects for enterprise clients, with over 30 of them overlapping and more than 10 clients in parallel. I was their main point of contact.`,clientsOf:`Sovos`,logo:{image:`/company-sovos.svg`,background:`#fff`},details:{facts:[[`Role`,`Senior Project Manager`],[`Company`,`Sovos`],[`Period`,`2025 - 2026`],[`Projects`,`40+ in total, 30+ overlapping`],[`Clients`,`10+ in parallel`],[`Location`,`Remote`]],about:`Sovos is a US-based software company for tax compliance and e-invoicing. Its clients connect their ERP systems to the platform and have to follow local and international rules. My work was to bring those projects live, with many subprojects active at the same time.`,did:[`Main point of contact for a portfolio of enterprise clients.`,`Led most projects from kick-off to closure, managing scope, timelines, budget and risks.`,`Led steering committees and handled client escalations.`,`Coordinated user acceptance testing (UAT), go-live and hypercare.`,`Delivered ERP integrations in line with local and international regulatory requirements.`,`Mentored junior project managers and drove continuous process improvement.`]}},{name:`Release automation at Broadvoice`,topics:[],year:`2021 - 2024`,title:`Release automation, Scrum and lower cloud costs`,text:`At Broadvoice I was the lead project manager of a release automation project, Scrum Master of the DevOps team and manager of a project to reduce operational costs, all for a cloud contact center platform.`,image:`/agile-scrum.svg`,alt:`A board with three columns of tasks`,logo:{image:`/company-broadvoice.avif`,background:`#fff`},details:{facts:[[`Role`,`IT Project Manager and Scrum Master`],[`Company`,`Broadvoice`],[`Period`,`2021 - 2024`],[`Product`,`Cloud contact center platform (CCaaS)`],[`Technologies`,`Docker, Kubernetes, AWS, Microsoft Azure, CI/CD, GitHub, Grafana`],[`Location`,`Remote, across several time zones`]],about:`Broadvoice is a US-based cloud communications and contact center company. I worked on three fronts there: release new versions with fewer manual steps and fewer dependencies between teams, keep the DevOps team moving, and match the infrastructure to what each client needs.`,did:[`Release automation: fewer manual steps and team dependencies, automated QA tests, and deployments connected to GitHub and Jira.`,`Scrum Master of the DevOps team and of the architecture sprints: daily stand-ups, sprint reviews, retrospectives and Agile Poker to prioritise tickets.`,`Cost reduction: databases and pods that scale up or down to what each client needs.`,`Coordinated external development with outsourcing partners and wrote requests for proposals (RFPs).`,`Wrote product requirements (PRDs) and helped the whole company adopt one simple Confluence structure of initiatives, epics and stories.`,`Presented team performance to the leadership every quarter.`],result:`Customer clusters on several clouds moved to the new stable and latest releases.`}}],Y={name:`Small pet projects`,year:`2021 - 2026`,text:`Small things I built to learn or to try an idea: a car marketplace prototyped with AI (Next.js, Supabase and Stripe), earlier personal websites (React, SCSS, HTML and CSS), minigames, and some game mods and tweaks.`,image:{src:`/web-development.svg`,alt:`A browser window with code and a web page, connected to code, version control, a database and the cloud`}},cm=2017,lm=2028,um=e=>(e-cm)/11*100,dm=({years:e,begins:t,ends:n})=>{let[r,i]=e.split(` - `),a=t||Number(r),o=n||(i===`Today`?lm:Number(i||r)+1);return{className:`bar ${i===`Today`?`ongoing`:``} ${o-a<1?`short`:``}`,style:{left:`${um(a)}%`,width:`${um(o)-um(a)}%`}}},fm=[`PhysioSensing`,`ROSE`,`LEAVES`,`BodyCare`,`TWIN`,`Smart Home Automations`,`Ecossistema de Aprendizagem`],pm=e=>fm.includes(e)?fm.indexOf(e):fm.length,mm=[{label:`Roles`,path:`/`,items:mp.map(e=>({name:e.company,years:e.years,id:fp(e.company),begins:e.begins,ends:e.ends})).reverse()},{label:`Projects`,path:`/projects`,items:am.filter(({year:e})=>Number(e.slice(0,4))>=cm).sort((e,t)=>pm(e.name)-pm(t.name)).map(e=>({name:e.short||e.name,years:e.year,id:fp(e.name),method:e.method,begins:e.begins,ends:e.ends}))}],hm=Array.from({length:11},(e,t)=>cm+t),gm=()=>{let e=sp();return J.jsx(J.Fragment,{children:mm.map(({label:t,path:n,items:r})=>J.jsxs(pf,{id:`roadmap-${t.toLowerCase()}`,className:t.toLowerCase(),"aria-label":t,style:{"--years":11},children:[J.jsxs(`div`,{className:`heading`,children:[J.jsx(`h3`,{children:t}),t===`Projects`&&J.jsxs(`p`,{children:[J.jsxs(`span`,{className:`waterfall`,"aria-hidden":`true`,children:[J.jsx(`i`,{className:`shape`}),`Waterfall`]}),J.jsxs(`a`,{className:`agile`,href:`#scrum`,"aria-label":`Agile: how I work with Scrum`,onClick:t=>{t.preventDefault(),e(`/`,`scrum`)},children:[J.jsx(`i`,{className:`shape`}),`Agile`]})]})]}),J.jsx(`div`,{className:`axis`,"aria-hidden":`true`,children:hm.map(e=>J.jsx(`span`,{style:{left:`${um(e)}%`},children:e},e))}),r.map(t=>{let{name:r,years:i,id:a,method:o=``}=t;return J.jsxs(`button`,{type:`button`,className:o.toLowerCase(),onClick:()=>e(n,a),"aria-label":[r,i,o].filter(Boolean).join(`, `),children:[J.jsx(`span`,{className:`name`,children:r}),J.jsx(`span`,{className:`lane`,children:J.jsxs(`span`,{...dm(t),children:[J.jsx(`i`,{className:`shape`}),J.jsx(`small`,{children:i})]})})]},r)}),t===`Projects`&&J.jsxs(B,{className:`stop`,to:`/contact`,children:[J.jsx(`span`,{"aria-hidden":`true`,children:`☕`}),`Next stop: your project?`,J.jsx(rp,{})]})]},t))})},_m=()=>J.jsxs(`svg`,{className:`cycle`,viewBox:`0 0 490 320`,role:`img`,"aria-label":`Scrum cycle: the backlog feeds a sprint with a daily stand-up, which delivers more value with each increment, followed by a review and a retrospective`,children:[J.jsxs(`g`,{className:`line`,children:[J.jsx(`path`,{d:`M84 170h52M326 170h42`,markerEnd:`url(#tip)`}),J.jsx(`path`,{className:`feedback`,d:`M427 222c0 76-66 80-196 80S44 296 44 222`,markerEnd:`url(#tip)`})]}),J.jsxs(`g`,{className:`card`,children:[J.jsx(`rect`,{x:`12`,y:`136`,width:`64`,height:`18`,rx:`5`}),J.jsx(`rect`,{x:`12`,y:`160`,width:`64`,height:`18`,rx:`5`}),J.jsx(`rect`,{x:`12`,y:`184`,width:`64`,height:`18`,rx:`5`})]}),J.jsx(`circle`,{className:`ring`,cx:`232`,cy:`170`,r:`84`}),J.jsx(`circle`,{className:`run sprint`,cx:`232`,cy:`170`,r:`84`,pathLength:`100`}),J.jsx(`circle`,{className:`ring small`,cx:`232`,cy:`50`,r:`34`}),J.jsx(`circle`,{className:`run daily`,cx:`232`,cy:`50`,r:`34`,pathLength:`100`}),J.jsx(`rect`,{className:`market`,x:`378`,y:`130`,width:`98`,height:`80`,rx:`13`}),J.jsx(`path`,{className:`area`,d:`M390 190L402 178L412 184L426 163L437 170L450 149L464 142V198H390Z`}),J.jsx(`path`,{className:`rise`,d:`M390 190L402 178L412 184L426 163L437 170L450 149L464 142`,pathLength:`100`}),J.jsxs(`g`,{className:`label`,children:[J.jsx(`text`,{x:`44`,y:`122`,children:`Backlog`}),J.jsx(`text`,{x:`232`,y:`177`,className:`big`,children:`Sprint`}),J.jsx(`text`,{x:`232`,y:`56`,children:`Daily`}),J.jsx(`text`,{x:`427`,y:`118`,children:`Value`}),J.jsx(`text`,{x:`232`,y:`288`,children:`Review and retrospective`})]}),J.jsx(`defs`,{children:J.jsx(`marker`,{id:`tip`,viewBox:`0 0 10 10`,refX:`7`,refY:`5`,markerWidth:`5`,markerHeight:`5`,orient:`auto-start-reverse`,children:J.jsx(`path`,{d:`M1 1l7 4-7 4`})})})]}),eh=()=>J.jsxs(mf,{children:[J.jsxs(`div`,{children:[J.jsx(`h3`,{children:gp.title}),J.jsx(`p`,{children:gp.text}),J.jsx(`ul`,{children:gp.events.map(({name:e,text:t})=>J.jsxs(`li`,{children:[J.jsx(`strong`,{children:e}),t]},e))}),J.jsx(`p`,{children:gp.today})]}),J.jsx(_m,{})]}),th=`motion`,nh=`motion-change`,rh=()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,ih=()=>{try{return localStorage.getItem(th)===`off`}catch{return!1}},ah=()=>rh()||typeof document<`u`&&document.documentElement.classList.contains(`still`),oh=e=>document.documentElement.classList.toggle(`still`,e);typeof document<`u`&&oh(ih());function sh(){let[e,t]=(0,g.useState)(ah);return(0,g.useEffect)(()=>{let e=()=>t(ah());return window.addEventListener(nh,e),()=>window.removeEventListener(nh,e)},[]),e}function ch(e){return!document.startViewTransition||ah()?(e(),null):document.startViewTransition(()=>(0,_.flushSync)(e))}var lh=({to:e})=>{let t=(0,g.useRef)(null),[n,r]=(0,g.useState)(typeof document>`u`||ah()?e:0);return(0,g.useEffect)(()=>{if(ah()||!t.current)return;let n=0,i=new IntersectionObserver(([t])=>{if(!t.isIntersecting)return;i.disconnect();let a=performance.now(),o=t=>{let i=Math.min(1,Math.max(0,t-a)/1400);r(Math.round(e*(1-(1-i)**4))),i<1&&(n=requestAnimationFrame(o))};n=requestAnimationFrame(o)});i.observe(t.current);let a=()=>{i.disconnect(),cancelAnimationFrame(n),r(e)};return window.addEventListener(`beforeprint`,a),()=>{i.disconnect(),cancelAnimationFrame(n),window.removeEventListener(`beforeprint`,a)}},[e]),J.jsx(`span`,{ref:t,children:n})},uh=()=>J.jsx(of,{children:pp.map(({prefix:e,value:t,suffix:n,label:r})=>J.jsxs(`li`,{children:[J.jsxs(`strong`,{role:`img`,"aria-label":`${e}${t}${n}`,children:[e,J.jsx(lh,{to:t}),n]}),J.jsx(`span`,{children:r})]},r))});typeof CSS<`u`&&`registerProperty`in CSS&&[`--x`,`--y`,`--r`].forEach(e=>{try{CSS.registerProperty({name:e,syntax:`<length>`,inherits:!1,initialValue:`0px`})}catch{}});var dh=e=>[...e.currentTarget.querySelectorAll(`span`)],fh={onPointerMove:e=>{e.pointerType!==`touch`&&dh(e).forEach(t=>{let{left:n,top:r}=t.getBoundingClientRect();t.style.setProperty(`--x`,`${e.clientX-n}px`),t.style.setProperty(`--y`,`${e.clientY-r}px`),t.style.setProperty(`--r`,`1.15em`)})},onPointerLeave:e=>dh(e).forEach(e=>e.style.setProperty(`--r`,`0px`))},ph=`/assets/portrait-BEoOh6jR.jpg`,mh=()=>J.jsxs(ad,{children:[J.jsxs(od,{children:[J.jsx(`img`,{src:ph,alt:`Portrait of Rui Pinho`}),J.jsx(`h1`,{...fh,children:J.jsx(`span`,{children:`Rui Pinho`})}),J.jsx(`h2`,{children:`Senior Technical Project Manager`}),J.jsx(`p`,{children:lp}),J.jsx(`p`,{className:`available`,children:up}),J.jsxs(nf,{children:[J.jsx(B,{className:`primary`,to:`/projects`,children:`Main projects`}),J.jsx(B,{className:`quiet`,to:`/contact`,children:`Contact me`})]})]}),J.jsx(uh,{}),J.jsxs(sd,{id:`roadmap`,children:[J.jsx(`h2`,{children:`Career roadmap`}),J.jsx(gm,{})]}),J.jsxs(sd,{id:`experience`,children:[J.jsx(`h2`,{children:`Experience`}),mp.map(e=>J.jsxs(dd,{id:fp(e.company),className:`reveal`,children:[J.jsxs(`div`,{className:`job-meta`,children:[J.jsx(`div`,{className:`year`,children:e.years}),J.jsx(`a`,{href:e.url,...q,tabIndex:-1,"aria-hidden":`true`,children:J.jsx(`img`,{src:e.logo,alt:`${e.company} logo`})})]}),J.jsxs(`div`,{className:`content`,children:[J.jsx(`h3`,{children:e.role}),J.jsx(`a`,{href:e.url,...q,children:e.company}),e.facts&&J.jsx(hf,{children:e.facts.map(([e,t])=>J.jsxs(`li`,{children:[J.jsx(`strong`,{children:e}),t]},t))}),J.jsx(`ul`,{children:e.bullets.map(t=>J.jsx(`li`,{children:J.jsx(tp,{text:t,links:e.inlineLinks})},t))}),e.clients&&J.jsx(op,{label:`Clients I delivered for at ${e.company}`,clients:e.clients}),e.media&&J.jsx(`div`,{className:`media`,children:e.media.map(({label:e,image:t,url:n})=>J.jsxs(ep,{href:n,children:[J.jsx(`img`,{src:t,alt:``,loading:`lazy`}),J.jsxs(`span`,{children:[e,J.jsx(rp,{})]})]},n))}),e.links&&J.jsx(`div`,{className:`project-links`,children:e.links.map(e=>J.jsxs(ep,{href:e.url,children:[e.name,J.jsx(rp,{})]},e.url))}),e.tags&&J.jsx(`ul`,{className:`tags`,"aria-label":`Tools and technologies`,children:e.tags.map(e=>J.jsx(`li`,{children:e},e))})]})]},e.company))]}),J.jsxs(sd,{id:`scrum`,children:[J.jsx(`h2`,{children:`Agile & Scrum`}),J.jsx(eh,{})]}),J.jsx(cd,{children:J.jsxs(B,{to:`/about`,children:[`Find more about me`,J.jsx(rp,{})]})})]}),hh=28,gh={jira:`#2684FF`,confluence:`#2684FF`,claude:`#D97757`,miro:`#E8B400`,trello:`#1D7FE0`,microsoft:`#0091E2`,powerbi:`#E0A800`,salesforce:`#00A1E0`,odoo:`#A2638F`,grafana:`#F46800`,docker:`#2496ED`,kubernetes:`#326CE5`,amazonaws:`#FF9900`,microsoftazure:`#0091E2`,git:`#F05032`,react:`#149ECA`,typescript:`#3178C6`,javascript:`#DDBB00`,nodedotjs:`#5FA04E`,html5:`#E34F26`,css3:`#2A86CF`,sass:`#CC6699`,bootstrap:`#8A5FD0`,xcode:`#147EFB`,sql:`#3E8ED0`,csharp:`#8A63E6`,python:`#4B8BBE`,arduino:`#00979D`,homeassistant:`#18BCF2`,linux:`#E0A800`},_h=({items:e,direction:t})=>{let n=(0,g.useRef)(null),r=sh(),i=(0,g.useRef)(null);(0,g.useEffect)(()=>{let e=n.current;if(!e||r)return;let a=0,o=0,s=e.scrollLeft||(t===1?0:e.scrollWidth/2);e.scrollLeft=s;let c=n=>{let r=e.scrollWidth/2,l=Math.min(n-o,50);o=n,Math.abs(e.scrollLeft-s)>1.5&&(s=e.scrollLeft),!i.current&&!e.matches(`:hover, :focus-visible`)&&(s+=t*hh*l/1e3),s>=r?s-=r:s<=0&&(s+=r),e.scrollLeft=s,a=requestAnimationFrame(c)},l=new IntersectionObserver(([e])=>{cancelAnimationFrame(a),e.isIntersecting&&(a=requestAnimationFrame(e=>{o=e,c(e)}))});return l.observe(e),()=>{l.disconnect(),cancelAnimationFrame(a)}},[t,r]);let a=e=>{e.pointerType===`mouse`&&(i.current={x:e.clientX,left:e.currentTarget.scrollLeft},e.currentTarget.setPointerCapture(e.pointerId))},o=e=>{i.current&&(e.currentTarget.scrollLeft=i.current.left+i.current.x-e.clientX)},s=()=>{i.current=null},c=t=>J.jsx(`ul`,{"aria-hidden":t||void 0,className:t?`copy`:void 0,children:e.map(([e,t])=>J.jsxs(`li`,{style:{"--tone":gh[t]},children:[J.jsx(`svg`,{width:`26`,height:`26`,fill:`currentColor`,"aria-hidden":`true`,children:J.jsx(`use`,{href:`/tools.svg#${t}`})}),e]},e))});return J.jsxs(`div`,{className:`row-band`,ref:n,tabIndex:0,role:`group`,"aria-label":`Tools, scrollable`,onPointerDown:a,onPointerMove:o,onPointerUp:s,onPointerCancel:s,children:[c(!1),c(!0)]})},eg=()=>J.jsxs(ef,{children:[J.jsx(`p`,{children:tm.text}),tm.rows.map((e,t)=>J.jsx(_h,{items:e,direction:t%2?-1:1},e[0][0]))]}),tg=({name:e,level:t,note:n})=>J.jsxs(af,{level:t,children:[J.jsxs(`div`,{children:[J.jsx(`span`,{children:e}),n&&J.jsx(`small`,{children:n})]}),J.jsx(`div`,{className:`track`,role:`meter`,"aria-label":e,"aria-valuemin":0,"aria-valuemax":5,"aria-valuenow":t,"aria-valuetext":`${t} out of 5`,children:J.jsx(`div`,{})})]}),ng=()=>J.jsxs(ad,{children:[J.jsx(`h1`,{className:`visually-hidden`,children:`Skills, tools and education`}),J.jsxs(_d,{id:`me`,children:[J.jsx(`h2`,{children:`Who am I?`}),J.jsxs(`div`,{children:[J.jsx(`div`,{children:dp.map(e=>J.jsx(`p`,{children:e},e))}),J.jsx(`img`,{src:`/rui-pinho.jpg`,alt:`Rui Pinho with his arms crossed, in a dark blue suit and a white shirt`,width:`710`,height:`900`})]})]}),J.jsxs(sd,{id:`tools`,children:[J.jsx(`h2`,{children:`Tools and technologies`}),J.jsx(eg,{})]}),J.jsxs(id,{as:rf,children:[J.jsxs(`section`,{id:`skills`,className:`skills`,children:[J.jsx(`h2`,{children:`Skills`}),em.map(({area:e,items:t})=>J.jsxs(g.default.Fragment,{children:[J.jsx(`h3`,{children:e}),t.map(([e,t])=>J.jsx(tg,{name:e,level:t},e))]},e))]}),J.jsxs(`section`,{id:`languages`,children:[J.jsx(`h2`,{children:`Languages`}),nm.map(([e,t,n])=>J.jsx(tg,{name:e,level:t,note:n},e)),J.jsx(`h2`,{className:`spaced`,children:`Certifications and training`}),J.jsx(`ul`,{className:`certifications`,children:rm.map(({name:e,url:t})=>J.jsx(`li`,{children:t?J.jsx(`a`,{href:t,...q,children:e}):e},e))})]})]}),J.jsxs(sd,{id:`leadership`,children:[J.jsx(`h2`,{children:`Leadership & Business`}),J.jsx(ff,{children:_p.map(({title:e,text:t})=>J.jsxs(`li`,{children:[J.jsx(`h3`,{children:e}),J.jsx(`p`,{children:t})]},e))})]}),J.jsxs(sd,{id:`education`,className:`compact`,children:[J.jsx(`h2`,{children:`Education`}),hp.map(({years:e,title:t,place:n,url:r,logo:i,text:a,bullets:o,media:s})=>J.jsxs(dd,{children:[J.jsxs(`div`,{className:`job-meta`,children:[J.jsx(`div`,{className:`year`,children:e}),J.jsx(`a`,{href:r,...q,tabIndex:-1,"aria-hidden":`true`,children:J.jsx(`img`,{src:i,alt:`University of Coimbra logo`})})]}),J.jsxs(`div`,{className:`content`,children:[J.jsx(`h3`,{children:t}),J.jsx(`a`,{href:r,...q,children:n}),a&&J.jsx(`p`,{children:a}),o&&J.jsx(`ul`,{children:o.map(e=>J.jsx(`li`,{children:e},e))}),s&&J.jsx(`div`,{className:`media`,children:s.map(({label:e,image:t,url:n})=>J.jsxs(`a`,{href:n,...q,children:[J.jsx(`img`,{src:t,alt:``,loading:`lazy`}),J.jsxs(`span`,{children:[e,J.jsx(rp,{})]})]},n))})]})]},t))]}),J.jsx(cd,{children:J.jsxs(B,{to:`/projects`,children:[`Projects I've worked on`,J.jsx(rp,{})]})})]}),rg=`modulepreload`,ig={},ag={},og=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},sg=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return og(ig,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ag[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:rg,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ag[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ag[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},cg=[-8.61,41.15],lg={lon:-12,lat:32},ug=2.2,dg=1e3,fg=4500,pg=4,mg={angle:32,period:4e4},hg=[[`New York`,-74,40.7],[`Florida`,-81.5,28.1],[`Texas`,-97.7,30.3],[`California`,-119.4,36.5],[`Seattle`,-122.3,47.6],[`Colombia`,-74.1,4.7],[`Brazil`,-46.6,-23.6],[`Morocco`,-7.6,33.6],[`Angola`,13.2,-8.8],[`Spain`,-3.7,40.4],[`France`,2.4,48.9],[`Italy`,12.5,41.9],[`Ireland`,-6.3,53.3],[`United Kingdom`,-.1,51.5],[`Netherlands`,4.9,52.4],[`Germany`,13.4,52.5],[`Switzerland`,8.5,47.4],[`Finland`,24.9,60.2],[`United Arab Emirates`,55.3,25.2],[`India`,77.6,13]],gg={light:{sea:[`#8FD0F2`,`#3E93D0`,`#1F6AA8`],land:[`#F4F8FB`,`#E6D3A3`,`#8CC084`,`#7AB375`,`#9CCB8D`,`#FF9F1C`],border:`rgba(255, 255, 255, 0.55)`},dark:{sea:[`#2F78B7`,`#1B4F87`,`#0C2B52`],land:[`#D5E2EC`,`#C9B27C`,`#5E9A63`,`#4F8A57`,`#6EA86F`,`#FFB020`],border:`rgba(9, 25, 48, 0.45)`}},_g=Math.PI/180,e_=(e,t,n)=>Math.min(Math.max(e,t),n),X=e=>{let t=e_(e,0,1);return t*t*(3-2*t)},t_=e=>Math.log(Math.tan(Math.PI/4+e_(e,-84,84)*_g/2)),n_=(e,t)=>[Math.cos(t*_g)*Math.sin(e*_g),Math.sin(t*_g),Math.cos(t*_g)*Math.cos(e*_g),e*_g,t_(t)],r_=([e,t])=>{let n=n_(...cg),r=n_(e,t),i=Math.acos(n[0]*r[0]+n[1]*r[1]+n[2]*r[2]);return Array.from({length:41},(e,t)=>{let a=t/40,o=Math.sin((1-a)*i)/Math.sin(i),s=Math.sin(a*i)/Math.sin(i),c=1+.13*i*Math.sin(Math.PI*a),[l,u,d]=[0,1,2].map(e=>o*n[e]+s*r[e]);return[l*c,u*c,d*c,Math.atan2(l,d),t_(Math.asin(u)/_g)]})},i_=hg.map(([,e,t])=>({end:n_(e,t),path:r_([e,t])})),a_,o_=async()=>{if(!a_){let{default:e}=await sg(async()=>{let{default:e}=await import(`./world-Dt5Nrhp4.js`);return{default:e}},[]);a_=e.map(([e,t])=>({tone:e,rings:t.map(e=>e.reduce((t,n,r)=>(r%2&&t.push(n_(e[r-1]/10,n/10)),t),[]))}))}},s_=(e,t,n,r)=>{let i=r%4200<2400?Math.sin(r/130)*.45:0,a=[Math.sin(.65+i)*9,-14-Math.cos(.65+i)*9];e.save(),e.translate(t,n-3),e.scale(1.3,1.3),e.lineCap=`round`,e.lineJoin=`round`,[[`#0B2545`,5.5,5],[`#fff`,2.6,3.6]].forEach(([t,n,r])=>{e.strokeStyle=t,e.fillStyle=t,e.lineWidth=n,e.beginPath(),e.moveTo(-4,0),e.lineTo(0,-7),e.lineTo(4,0),e.moveTo(0,-7),e.lineTo(0,-15),e.moveTo(-6,-9),e.lineTo(0,-14),e.lineTo(a[0],a[1]),e.stroke(),e.beginPath(),e.arc(0,-20,r,0,7),e.fill()}),e.restore()},c_=()=>{let e=(0,g.useRef)(null),{title:t}=(0,g.useContext)(oo),n=sh(),r=(0,g.useRef)(gg.light);r.current=gg[t===`dark`?`dark`:`light`];let i=(0,g.useRef)({...lg,zoom:1,intro:-1,sway:0,speed:0,touched:0,pointer:null,drag:!1,pinch:0,pinched:!1}),a=(0,g.useRef)(new Map),o=(0,g.useRef)(()=>void 0),s=e=>{let t=i.current;t.zoom=e_(t.zoom*e,1,pg),t.intro=-1,t.speed=0,t.touched=performance.now(),o.current()};(0,g.useEffect)(()=>{let t=e.current;if(!t)return;let n=e=>{e.touches.length>1&&e.cancelable&&e.preventDefault()},r=e=>{e.ctrlKey&&(e.preventDefault(),s(Math.exp(-Math.max(-40,Math.min(40,e.deltaY))*.01)))},i=1,o=e=>{e.preventDefault();let t=e.scale;e.type===`gesturechange`&&!a.current.size&&s(t/i),i=t},c={passive:!1};return t.addEventListener(`touchstart`,n,c),t.addEventListener(`touchmove`,n,c),t.addEventListener(`wheel`,r,c),t.addEventListener(`gesturestart`,o,c),t.addEventListener(`gesturechange`,o,c),()=>{t.removeEventListener(`touchstart`,n),t.removeEventListener(`touchmove`,n),t.removeEventListener(`wheel`,r),t.removeEventListener(`gesturestart`,o),t.removeEventListener(`gesturechange`,o)}},[]),(0,g.useEffect)(()=>{let t=e.current,a=t?.getContext(`2d`);if(!t||!a)return;!n&&i.current.intro<0&&!i.current.touched&&Object.assign(i.current,{lat:cg[1],zoom:ug,intro:0});let s=0,c=0,l=!1,u=e=>{let o=t.clientWidth,s=Math.min(window.devicePixelRatio||1,2);t.width!==Math.round(o*s)&&(t.width=Math.round(o*s),t.height=t.width);let{sea:c,land:l,border:u}=r.current,{lon:d,lat:f,zoom:p}=i.current,m=o/2,h=m*.832,g=h*p,[_,v,y,b]=[Math.sin(d*_g),Math.cos(d*_g),Math.sin(f*_g),Math.cos(f*_g)],x=X((p-1.15)/.75),S=t_(f),C=0,w=([e,t,n,r,i],a=!1)=>{let o=e*v-n*_,s=e*_+n*v,c=t*b-s*y,l=t*y+s*b;if(a&&l<0){let e=Math.hypot(o,c)||1;o/=e,c/=e}if(!x)return[o,c,l];let u=r-d*_g;return C=u-2*Math.PI*Math.round((u-C)/(2*Math.PI)),[o+(C*b-o)*x,c+((i-S)*b-c)*x,l+(1-l)*x]},T=(e,t=!1)=>(C=0,e.map(e=>w(e,t))),E=e=>m+e[0]*g,D=e=>m-e[1]*g,O=e=>e[2]>0||Math.hypot(e[0],e[1])>1,k=(e,t)=>{a.beginPath(),a.arc(E(e),D(e),t,0,7),a.fill()};a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,o,o);let A=e_((1.04-p)/.04,0,1),j=X((p-1.45)/.45),M=h*(1.04-.04*j)+(m-h*1.04)*A;a.save(),a.beginPath(),j&&a.roundRect?a.roundRect(m-M,m-M,M*2,M*2,M+(16-M)*j):a.arc(m,m,M,0,7),a.clip();let N=a.createRadialGradient(m-g*.35,m-g*.4,g*.1,m,m,g);c.forEach((e,t)=>N.addColorStop(t/2,e)),a.fillStyle=N,a.beginPath(),a.arc(m,m,g,0,7),a.fill(),a.strokeStyle=u,a.lineWidth=.6,a_?.forEach(({tone:e,rings:t})=>{a.fillStyle=l[e],t.forEach(e=>{let t=T(e,!0);t.some(e=>e[2]>0)&&(a.beginPath(),t.forEach(e=>a.lineTo(E(e),D(e))),a.closePath(),a.fill(),a.stroke())})});let P=a.createRadialGradient(m-g*.3,m-g*.35,g*.5,m,m,g);P.addColorStop(0,`rgba(4, 20, 45, 0)`),P.addColorStop(1,`rgba(4, 20, 45, ${.34*(1-x)})`),a.fillStyle=P,a.beginPath(),a.arc(m,m,g,0,7),a.fill();let F=i_.map(({end:e,path:t})=>({end:T([e])[0],path:T(t)}));a.strokeStyle=`rgba(255, 255, 255, 0.85)`,a.lineWidth=1.3,a.setLineDash([4,4]),F.forEach(({path:e})=>{a.beginPath(),e.forEach((t,n)=>n&&O(t)&&O(e[n-1])?a.lineTo(E(t),D(t)):a.moveTo(E(t),D(t))),a.stroke()}),a.setLineDash([]),a.fillStyle=`#fff`,F.forEach(({end:e})=>{e[2]>0&&k(e,2.6)});let ee=T([n_(...cg)])[0];if(ee[2]>0&&k(ee,3.4),!n&&(a.fillStyle=`#FFE08A`,F.forEach(({path:t},n)=>{let r=3600+n%3*700;[(e+n*900)%r/r,1-(e+n*900+1900)%r/r].forEach(e=>{let n=e*(t.length-1),r=t[Math.floor(n)],i=t[Math.ceil(n)],a=r.map((e,t)=>e+(i[t]-e)*(n%1));O(a)&&k(a,1.7)})}),ee[2]>0)){let t=e%2600/2600;a.strokeStyle=`rgba(255, 255, 255, ${1-t})`,a.lineWidth=1.5,a.beginPath(),a.arc(E(ee),D(ee),4+t*13,0,7),a.stroke()}ee[2]>.15&&s_(a,E(ee),D(ee),n?3e3:e),a.restore()},d=()=>{let{top:e,height:n}=t.getBoundingClientRect(),r=e+n/2;return r>0&&r<window.innerHeight*.75},f=e=>{let t=Math.min(e-c,50);c=e;let r=i.current;if(r.intro>=0){a_&&!r.drag&&(r.intro>0||d())&&(r.intro+=t);let e=Math.min(Math.max((r.intro-dg)/fg,0),1);r.zoom=ug**(1-e*e*(3-2*e)),e===1&&(r.intro=-1)}else if(!r.drag){if(r.lon+=r.speed*t,r.speed*=.94,!r.touched&&!n){r.sway+=t;let e=Math.min(r.sway/4e3,1)**2;r.lon=lg.lon-mg.angle*e*Math.sin(2*Math.PI*r.sway/mg.period),r.lat+=(lg.lat-r.lat)*e*Math.min(t/900,1)}if(r.touched&&e-r.touched>(r.zoom>1.05?1e4:5e3)){let e=((lg.lon-r.lon+540)%360+360)%360-180;r.lon+=e*.04,r.lat+=(lg.lat-r.lat)*.04,r.zoom+=(1-r.zoom)*.04,Math.abs(e)<.05&&r.zoom<1.002&&Object.assign(r,{touched:0,zoom:1,speed:0,sway:0})}}u(e),s=requestAnimationFrame(f)};o.current=()=>{n&&l&&u(0)};let p=new IntersectionObserver(([e])=>{l=e.isIntersecting,cancelAnimationFrame(s),l&&(o_().then(()=>o.current()).catch(()=>void 0),n?u(0):s=requestAnimationFrame(e=>{c=e,f(e)}))});p.observe(t);let m=()=>o.current();return window.addEventListener(`resize`,m),()=>{p.disconnect(),cancelAnimationFrame(s),window.removeEventListener(`resize`,m)}},[n]),(0,g.useEffect)(()=>o.current(),[t]);let c=e=>{let t=e.currentTarget.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},l=(e,t)=>{let n=i.current;n.lon+=e,n.lat=Math.max(-60,Math.min(75,n.lat+t)),n.intro=-1,n.touched=performance.now(),o.current()},u=e=>{a.current.set(e.pointerId,c(e)),Object.assign(i.current,{drag:!0,speed:0,pointer:c(e),pinch:0}),e.currentTarget.setPointerCapture(e.pointerId)},d=e=>{let t=i.current,n=c(e);if(a.current.has(e.pointerId)){if(a.current.set(e.pointerId,n),a.current.size>1){let[n,r]=[...a.current.values()],i=Math.hypot(n.x-r.x,n.y-r.y),o={x:(n.x+r.x)/2,y:(n.y+r.y)/2};if(t.pinch&&t.pointer){let n=137/e.currentTarget.clientWidth/t.zoom;l((t.pointer.x-o.x)*n/Math.max(Math.cos(t.lat*_g),.4),(o.y-t.pointer.y)*n),s(i/t.pinch)}Object.assign(t,{pinch:i,pointer:o,pinched:!0})}else if(!t.pinched){if(t.pointer){if(t.intro>=0&&Math.abs(n.x-t.pointer.x)<5)return;let r=137/e.currentTarget.clientWidth/t.zoom,i=(t.pointer.x-n.x)*r/Math.max(Math.cos(t.lat*_g),.4);l(i,(n.y-t.pointer.y)*r),t.speed=Math.max(-.12,Math.min(.12,i/16))}t.pointer=n}}},f=e=>{a.current.delete(e.pointerId);let t=a.current.size>0;Object.assign(i.current,{drag:t,pointer:null,pinch:0,pinched:t&&i.current.pinched})};return J.jsx(`canvas`,{ref:e,className:`globe`,role:`img`,tabIndex:0,"aria-label":`Globe with connections between Portugal and ${hg.map(([e])=>e).join(`, `)}. Drag it or use the arrow keys to turn it, and pinch it or use the plus and minus keys to zoom.`,onPointerDown:u,onPointerMove:d,onPointerUp:f,onPointerCancel:f,onKeyDown:e=>{let t=!e.ctrlKey&&!e.metaKey&&{"+":1.25,"=":1.25,"-":.8}[e.key];if(t){e.preventDefault(),s(t);return}let n={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,8],ArrowDown:[0,-8]}[e.key];n&&(e.preventDefault(),l(n[0],n[1]))}})},l_=new Map(`US1 CA1 AG1 AI1 AS1 BB1 BM1 BS1 DM1 DO1 GD1 GU1 JM1 KN1 KY1 LC1 MP1 MS1 PR1 SX1 TC1 TT1 VC1 VG1 VI1
KZ7 EG20 ZA27 GR30 NL31 BE32 FR33 ES34 HU36 IT39 VA39 RO40 CH41 AT43 GB44 GG44 IM44 JE44 DK45 SE46 NO47 SJ47 PL48 DE49
PE51 MX52 CU53 AR54 BR55 CL56 CO57 VE58 MY60 AU61 CC61 CX61 ID62 PH63 NZ64 SG65 TH66 JP81 KR82 VN84 TR90 IN91 PK92 AF93 LK94 MM95
SS211 MA212 EH212 DZ213 TN216 LY218 GM220 SN221 MR222 ML223 GN224 CI225 BF226 NE227 TG228 BJ229 MU230 LR231 SL232 GH233 NG234 TD235 CF236 CM237 CV238 ST239
GQ240 GA241 CG242 CD243 AO244 GW245 SC248 SD249 RW250 ET251 SO252 DJ253 KE254 TZ255 UG256 BI257 MZ258 ZM260 MG261 RE262 YT262 ZW263 NA264 MW265 LS266 BW267 SZ268 KM269
SH290 ER291 AW297 FO298 GL299 GI350 PT351 LU352 IE353 IS354 AL355 MT356 CY357 FI358 AX358 BG359 LT370 LV371 EE372 MD373 AM374 BY375 AD376 MC377 SM378 UA380 RS381 ME382 XK383 HR385 SI386 BA387 MK389
CZ420 SK421 LI423 FK500 BZ501 GT502 SV503 HN504 NI505 CR506 PA507 PM508 HT509 GP590 BL590 MF590 BO591 GY592 EC593 GF594 PY595 MQ596 SR597 UY598 CW599 BQ599
TL670 NF672 BN673 NR674 PG675 TO676 SB677 VU678 FJ679 PW680 WF681 CK682 NU683 WS685 KI686 NC687 TV688 PF689 TK690 FM691 MH692 HK852 MO853 KH855 LA856
BD880 TW886 MV960 LB961 JO962 SY963 IQ964 KW965 SA966 YE967 OM968 PS970 AE971 IL972 BH973 QA974 BT975 MN976 NP977 TJ992 TM993 AZ994 GE995 KG996 UZ998`.split(/\s+/).map(e=>[e.slice(0,2),e.slice(2)])),u_=e=>l_.get(e)||``,d_=()=>{let e=new Intl.DisplayNames(`en`,{type:`region`});return[...l_].map(([t,n])=>({id:t,code:n,name:e.of(t)||t})).sort((e,t)=>e.name.localeCompare(t.name,`en`))},f_=()=>{try{let e=e=>{let t=new Intl.Locale(`und-${e}`);return t.getTimeZones?.()||t.timeZones||[]},t=e=>new Intl.DateTimeFormat(`en`,{timeZone:e}).resolvedOptions().timeZone,n=t(),r=[...l_.keys()],i=r.find(t=>e(t).includes(n))||r.find(r=>e(r).some(e=>e.split(`/`)[0]===n.split(`/`)[0]&&t(e)===n))||new Intl.Locale(navigator.language).region||``;return l_.has(i)?i:``}catch{return``}},p_=[`IT`,`VA`,`SM`,`CI`,`CG`,`GA`],m_=(e,t)=>t===`HU`?e.replace(/^06/,``):t===`BY`?e.replace(/^80(?=\d{9}$)/,``):t===`KZ`?e.replace(/^8(?=\d{10}$)/,``):t===`LT`?e.replace(/^[08](?=\d{8}$)/,``):p_.includes(t)?e:e.replace(/^0+/,``),h_=(e,t)=>{let n=e.replace(/\(0\)/g,``).trim(),r=n.replace(/\D/g,``),i=u_(t);if(/^\(?(\+|00)/.test(n)){let e=r.replace(/^00/,``),n=i&&e.startsWith(i)?t:[...l_].find(([,t])=>e.startsWith(t))?.[0];return n?{country:n,national:m_(e.slice(u_(n).length),n)}:null}return i&&r.startsWith(i)&&r.length>=(t===`BR`?12:11)&&r.length-i.length>=7?{country:t,national:m_(r.slice(i.length),t)}:{country:t,national:m_(r,t)}},Z=(e,t)=>{if(!e.trim())return``;if(!/^[+\d\s().\-/]+$/.test(e))return`Please use only digits in the number.`;let n=h_(e,t);if(!n)return`Please check the country code of the number.`;if(!n.country)return`Please choose your country first.`;let r=u_(n.country),{length:i}=n.national;return(r===`1`?i!==10:i<6||i+r.length>15)?`Please check the number: it looks incomplete or too long.`:``},g_=()=>{let[e,t]=(0,g.useState)([]),[n,r]=(0,g.useState)(``),[i,a]=(0,g.useState)(``),o=(0,g.useRef)(null);(0,g.useEffect)(()=>{t(d_()),r(f_())},[]),(0,g.useEffect)(()=>{o.current?.setCustomValidity(Z(i,n))},[i,n]);let s=i.trim()&&!Z(i,n)?h_(i,n):null,c=u_(n);return J.jsxs(`div`,{className:`whatsapp`,role:`group`,"aria-labelledby":`whatsapp-label`,children:[J.jsxs(`span`,{id:`whatsapp-label`,children:[`WhatsApp `,J.jsx(`small`,{children:`(optional, to chat)`})]}),J.jsxs(`div`,{className:`number`,children:[J.jsxs(`div`,{className:`country`,children:[J.jsxs(`span`,{"aria-hidden":`true`,children:[c?J.jsxs(J.Fragment,{children:[J.jsx(`i`,{children:n.replace(/./g,e=>String.fromCodePoint(127397+e.charCodeAt(0)))}),`+`,c]}):`Country`,J.jsx(`svg`,{viewBox:`0 0 12 12`,width:`10`,height:`10`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,children:J.jsx(`path`,{d:`M2 4l4 4 4-4`})})]}),J.jsxs(`select`,{"aria-label":`Country code`,autoComplete:`country`,value:n,onChange:e=>r(e.target.value),children:[J.jsx(`option`,{value:``,children:`Country`}),e.map(({id:e,code:t,name:n})=>J.jsx(`option`,{value:e,children:`${n} (+${t})`},e))]})]}),J.jsx(`input`,{ref:o,type:`tel`,"aria-label":`WhatsApp number, without the country code`,autoComplete:`tel-national`,maxLength:30,placeholder:`Your number`,value:i,onChange:e=>a(e.target.value),onBlur:()=>{s&&(r(s.country),a(s.national))}})]}),J.jsx(`input`,{type:`hidden`,name:`whatsapp`,value:s?`${u_(s.country)}${s.national}`:``})]})},__=`https://script.google.com/macros/s/AKfycbxO3BBOXUk1rqejWswHuKH4ulKS1MaPxlLVnG7FBW8A0EahbdgOx6ACFWIrdSnsKZmO6g/exec`,e1=/https?:|www\.|[<>{}[\]\\]/i,t1={name:e=>{let t=/^[\p{L}\d][\p{L}\p{M}\d.,'’&/|()+ -]*$/u.test(e)&&(e.match(/\p{L}/gu)||[]).length>=2&&!e1.test(e),n=e.normalize(`NFD`).replace(/[^a-z]/gi,``),r=n.length>3&&!/[aeiouy]/i.test(n);return e&&(!t||r||/(.)\1{2,}/i.test(e))?`Please enter your name and company, without links.`:``},email:e=>{let[t=``,n=``,...r]=e.split(`@`),i=!r.length&&t.length<=64&&/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i.test(t)&&/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i.test(n);return e&&!i?`Please enter a complete email address, like name@company.com.`:``}},n1=({email:e})=>{let[t,n]=(0,g.useState)(`idle`),[r,i]=(0,g.useState)(0);return J.jsxs(gd,{onSubmit:async e=>{let t=e.currentTarget,r=e=>t.elements.namedItem(e).value.trim();e.preventDefault();let a=r(`whatsapp`),o=a?`${r(`message`)}

Please reply on WhatsApp (+${a}):
https://wa.me/${a}`:r(`message`);n(`sending`);try{if(!(await(await fetch(__,{method:`POST`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify({...Object.fromEntries(new FormData(t)),message:o})})).json()).ok)throw Error(`Not accepted`);t.reset(),i(e=>e+1),n(`sent`)}catch{n(`failed`)}},onInput:e=>(e=>e.setCustomValidity(t1[e.name]?.(e.value.trim())||``))(e.target),children:[J.jsxs(`label`,{children:[`Name / Company`,J.jsx(`input`,{name:`name`,autoComplete:`name`,maxLength:100,required:!0})]}),J.jsxs(`label`,{children:[`Email`,J.jsx(`input`,{name:`email`,type:`email`,autoComplete:`email`,maxLength:200,required:!0})]}),J.jsx(g_,{},r),J.jsxs(`label`,{children:[`Subject`,J.jsx(`select`,{name:`topic`,defaultValue:`Job opportunity`,children:[`Job opportunity`,`Contract or B2B project`,`Collaboration`,`Something else`].map(e=>J.jsx(`option`,{children:e},e))})]}),J.jsxs(`label`,{className:`wide`,children:[`Message`,J.jsx(`textarea`,{name:`message`,rows:5,maxLength:3900,required:!0,defaultValue:`Hi Rui,

I'd like to get in touch to discuss an opportunity.`})]}),J.jsx(`input`,{className:`trap`,name:`website`,tabIndex:-1,autoComplete:`off`,"aria-hidden":`true`}),J.jsxs(`div`,{className:`wide send`,children:[J.jsxs(`button`,{type:`submit`,className:t===`sending`?`leaving`:``,disabled:t===`sending`,children:[t===`sending`?`Sending`:`Send message`,J.jsx(np,{path:ap.send})]}),J.jsxs(`p`,{role:`status`,children:[t===`sent`&&`Thank you. Your message was sent, and I will reply as soon as possible.`,t===`opened`&&`Your email app should now be open, with the message ready to send.`,t===`failed`&&J.jsxs(J.Fragment,{children:[`The message was not sent. Please write to `,J.jsx(`a`,{href:`mailto:${e}`,children:e}),`.`]})]})]})]})},r1=`rmapinho@gmail.com`,i1=(e,t)=>{let n=new Intl.DateTimeFormat(`en-GB`,{timeZone:t,day:`numeric`,hour:`numeric`,minute:`numeric`,hourCycle:`h23`}).formatToParts(e),r=e=>Number(n.find(t=>t.type===e)?.value);return{day:r(`day`),minutes:r(`hour`)*60+r(`minute`)}},a1=e=>{let t=i1(e),n=i1(e,`Europe/Lisbon`),r=n.minutes-t.minutes;if(n.day!==t.day&&(r+=n.day-t.day===1||n.day-t.day<-1?1440:-1440),!r)return`the same time as yours`;let i=Math.floor(Math.abs(r)/60),a=Math.abs(r)%60;return`${[i&&`${i} ${i===1?`hour`:`hours`}`,a&&`${a} minutes`].filter(Boolean).join(` and `)} ${r>0?`ahead of`:`behind`} you`},o1=()=>{let[e,t]=(0,g.useState)(()=>new Date);return(0,g.useEffect)(()=>{let e=setInterval(()=>t(new Date),1e4);return()=>clearInterval(e)},[]),typeof document>`u`?null:J.jsxs(J.Fragment,{children:[e.toLocaleTimeString(`en-GB`,{timeZone:`Europe/Lisbon`,hour:`2-digit`,minute:`2-digit`}),`, `,a1(e),`.`]})},s1=()=>J.jsxs(ad,{children:[J.jsxs(md,{children:[J.jsx(`h1`,{children:`Let's connect`}),J.jsxs(`p`,{children:[`For opportunities or questions, send me a message below or write to `,J.jsx(`a`,{href:`mailto:${r1}`,children:r1}),`.`]})]}),J.jsx(n1,{email:r1}),J.jsxs(tf,{children:[J.jsxs(`a`,{href:`https://www.linkedin.com/in/rmapinho/`,...q,children:[J.jsx(np,{path:ap.linkedin}),`LinkedIn`]}),J.jsxs(`a`,{className:`dark`,href:`https://github.com/ruimpinho/`,...q,children:[J.jsx(np,{path:ap.github}),`GitHub`]}),J.jsx(`a`,{className:`outline`,href:`/Rui-Pinho-CV.pdf`,download:!0,children:`Download CV`})]}),J.jsxs(hd,{children:[J.jsxs(`div`,{className:`place`,children:[J.jsx(`dt`,{children:`Location`}),J.jsx(`dd`,{children:`Northern Portugal`}),J.jsx(`dt`,{children:`Local time`}),J.jsx(`dd`,{children:J.jsx(o1,{})}),J.jsx(`dt`,{children:`Time zone`}),J.jsxs(`dd`,{children:[`Western European Time (Lisbon, London), with flexible hours to overlap with the US East Coast, Eastern Europe and other time zones. `,J.jsx(c_,{})]})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:`Remote work`}),J.jsx(`dd`,{children:J.jsxs(`ul`,{children:[J.jsx(`li`,{children:`Leading international, distributed teams remotely since 2019.`}),J.jsx(`li`,{children:`Open to full-time roles and B2B contracts with companies worldwide.`})]})})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:`Languages`}),J.jsx(`dd`,{children:J.jsx(`ul`,{children:nm.map(([e,,t])=>J.jsxs(`li`,{children:[e,`: `,t]},e))})})]})]})]}),c1=({label:e,id:t,className:n=``,auto:r,children:i})=>{let a=(0,g.useRef)(null),o=(0,g.useRef)(null),s=(0,g.useRef)(0),c=(0,g.useRef)(),[l,u]=(0,g.useState)(0),[d,f]=(0,g.useState)(!1),p=sh(),m=g.Children.toArray(i).length,h=e=>{let t=o.current;if(!t)return;let n=(s.current+e+m)%m;t.scrollTo({left:n*t.clientWidth,behavior:Math.abs(n-s.current)>1?`instant`:`smooth`}),s.current=n,u(n)},_=e=>{f(!1),h(e)};return(0,g.useEffect)(()=>()=>window.clearTimeout(c.current),[]),(0,g.useEffect)(()=>{r&&f(!p)},[r,p]),(0,g.useEffect)(()=>{if(!d||!a.current)return;let e=!1,t=new IntersectionObserver(([t])=>{e=t.isIntersecting},{threshold:.5});t.observe(a.current);let n=window.setInterval(()=>{e&&!document.hidden&&h(1)},2e3);return()=>{window.clearInterval(n),t.disconnect()}},[d]),J.jsxs(lf,{className:`slides ${n}`,id:t,ref:a,children:[J.jsx(`div`,{className:`strip`,ref:o,tabIndex:0,role:`group`,"aria-label":`${e}, scrollable`,onPointerDown:()=>f(!1),onWheel:e=>{Math.abs(e.deltaX)>Math.abs(e.deltaY)&&f(!1)},onScroll:({currentTarget:e})=>{window.clearTimeout(c.current),c.current=window.setTimeout(()=>{s.current=Math.round(e.scrollLeft/e.clientWidth),u(s.current)},150)},children:i}),J.jsxs(`div`,{className:`controls`,children:[r&&J.jsx(`button`,{type:`button`,className:`pause`,onClick:()=>f(!d),"aria-label":d?`Pause the slideshow`:`Play the slideshow`,children:J.jsx(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`currentColor`,"aria-hidden":`true`,children:J.jsx(`path`,{d:d?`M7 5h3.500v14H7zM13.500 5H17v14h-3.500z`:`M8 5v14l11-7z`})})}),J.jsx(`button`,{type:`button`,className:`previous`,onClick:()=>_(-1),"aria-label":`Previous picture`,children:J.jsx(rp,{})}),J.jsxs(`span`,{"aria-live":d?`off`:`polite`,children:[l+1,` / `,m]}),J.jsx(`button`,{type:`button`,onClick:()=>_(1),"aria-label":`Next picture`,children:J.jsx(rp,{})})]})]})},l1=({phases:e})=>J.jsx(df,{children:e.map(({name:e,items:t},n)=>J.jsxs(`li`,{children:[J.jsxs(`div`,{className:`ring`,children:[J.jsx(`h3`,{children:e}),J.jsx(`span`,{className:`number`,children:n+1})]}),J.jsx(`ul`,{children:t.map(([e,t])=>J.jsxs(`li`,{children:[J.jsx(`strong`,{children:e}),t]},e))})]},e))}),u1=({details:e})=>e.facts.find(([e])=>e===`Company`)?.[1],d1=e=>{let t=am.findIndex(t=>t.name===e),n=am[t]||sm.find(t=>t.name===e),r=am.find(e=>e.name===n.mention?.project);if(r)return[`Sister project`,[r]];let i=u1(n),a=am.filter(e=>i&&e!==n&&u1(e)===i);return a.length?[`Other projects I worked on at ${i}`,a]:[`Next project`,t<0?[]:am.slice(t+1,t+2)]},f1=({name:e})=>{let[t,n]=d1(e);return J.jsxs(ud,{"aria-label":`More projects`,children:[n.length>0&&J.jsx(`p`,{children:t}),n.length>0&&J.jsx(`ul`,{children:n.map(e=>J.jsx(`li`,{children:J.jsxs(B,{lang:e.lang,to:`/projects/${fp(e.name)}`,children:[e.title||e.name,J.jsx(rp,{})]})},e.name))}),J.jsxs(B,{className:`back`,to:`/projects`,children:[J.jsx(ip,{}),`Back to all projects`]})]})},p1=230,m1=2300,h1={9.75:.5,10.25:.6,10.5:.45,11:.5,11.5:.45,11.75:.6,14.25:.45,14.5:.7,15.25:.5,16:.45,16.25:.6,17.25:.45},g1={10:1e3,10.25:550,10.5:500,10.75:1e3,11:550,11.25:1e3,11.5:700,11.75:700,12:1e3,12.25:1e3},_1={13:1950,13.25:1950,13.5:2050,13.75:2050},e0=[240,305,160,125,285,340,190,130,115,320,205,145,270,155,185,260,135,110,175,330,315,140,125,230,300,165,120,145,335,280,130,115,205,310,150,125,265,325,170,140,230,345,290,260,385,350,455,495],t0=Array.from({length:48},(e,t)=>{let n=8+t/4,r=m1*Math.sin(Math.PI*(n-6.5)/14)**1.4,i=Math.round(r*(h1[n]??1)),a=e0[t],o=g1[n]??0,s=_1[n]??0,c=Math.max(Math.floor((i-a-o-s)/p1),0)*p1,l=n>=9&&n<18?1150:0,u=n>=10&&n<12?1e3:0;return{time:`${Math.floor(n)}:${String(n%1*60).padStart(2,`0`)}`,solar:i,home:a,oven:s,heater:o,ev:c,fixedHeater:u,fixedEv:l}}),n0=255,r0=e=>e/3500*230,i0=[{key:`home`,name:`Fridge, lights, plugs and residual consumption`},{key:`oven`,name:`Oven`},{key:`heat`,name:`Water heater`},{key:`used`,name:`EV charging`}],a0=()=>{let[e,t]=(0,g.useState)(!1),n=(0,g.useRef)(null),r=(0,g.useRef)(!1),i=e=>{r.current=!0,t(e)};return(0,g.useEffect)(()=>{if(!n.current||ah())return;let e,i=new IntersectionObserver(([n])=>{window.clearTimeout(e),n.isIntersecting&&(e=window.setTimeout(()=>{r.current||t(!0),i.disconnect()},2e3))},{threshold:.7});return i.observe(n.current),()=>{window.clearTimeout(e),i.disconnect()}},[]),J.jsxs(`figure`,{className:`chart`,ref:n,children:[J.jsx(`h3`,{children:`A summer day with passing clouds`}),J.jsxs(`div`,{className:`switch`,role:`group`,"aria-label":`Compare the same day`,children:[J.jsx(`button`,{type:`button`,"aria-pressed":!e,onClick:()=>i(!1),children:`Before`}),J.jsx(`button`,{type:`button`,"aria-pressed":e,onClick:()=>i(!0),children:`After`})]}),J.jsxs(`figcaption`,{children:[J.jsx(`span`,{className:`solar`,children:`Solar production`}),i0.slice().reverse().map(({key:e,name:t})=>J.jsx(`span`,{className:e,children:t},e))]}),J.jsxs(`svg`,{viewBox:`0 0 640 290`,role:`img`,"aria-label":e?`Simulated summer day with the automation, in watts. The water heater runs between 10:00 and 13:00 when there is sun, and the EV charges with fewer amps during clouds, so almost all the solar production is used.`:`The same day without the automation, in watts. The EV charges at a fixed 5 A and the water heater runs from 10:00 to 12:00 under clouds. Together they buy energy from the grid, while part of the later solar production is wasted.`,children:[[0,500,1e3,1500,2e3,2500,3e3].map(e=>J.jsxs(`g`,{children:[J.jsx(`line`,{x1:`46`,x2:`640`,y1:n0-r0(e),y2:n0-r0(e)}),J.jsx(`text`,{x:`40`,y:259-r0(e),textAnchor:`end`,children:e})]},e)),t0.map(({time:t,solar:n,home:r,oven:i,heater:a,ev:o,fixedHeater:s,fixedEv:c},l)=>{let u=e?a:s,d=e?o:c,f=n0;return J.jsxs(`g`,{children:[[r,i,u,d].map((e,t)=>(f-=r0(e),J.jsx(`rect`,{className:i0[t].key,x:50+l*12.25,width:`10.75`,y:f,height:r0(e),style:{y:`${f}px`,height:`${r0(e)}px`}},i0[t].key))),l%8==0&&J.jsx(`text`,{x:l?50+l*12.25:46,y:`279`,textAnchor:l?`middle`:`start`,children:t}),J.jsx(`rect`,{className:`hit`,x:49+l*12.25,y:`10`,width:`12.25`,height:245,children:J.jsx(`title`,{children:`${t}: solar ${n} W, EV ${d} W, water heater ${u} W, oven ${i} W, rest of the home ${r} W`})})]},t)}),J.jsx(`polyline`,{points:t0.map(({solar:e},t)=>`${55.4+t*12.25},${n0-r0(e)}`).join(` `)}),J.jsxs(`g`,{className:`on-fill`,children:[J.jsxs(`text`,{x:`197`,textAnchor:`middle`,children:[J.jsx(`tspan`,{x:`197`,y:`200`,children:`Water`}),J.jsx(`tspan`,{x:`197`,dy:`17`,children:`heater`})]}),J.jsx(`text`,{x:`319`,y:`188`,textAnchor:`middle`,children:`Oven`}),J.jsxs(`text`,{x:`399`,textAnchor:`middle`,children:[J.jsx(`tspan`,{x:`399`,y:`200`,children:`EV`}),J.jsx(`tspan`,{x:`399`,dy:`17`,children:`charging`})]})]})]}),J.jsx(`p`,{className:`note`,children:e?om.day.after:om.day.before})]})},o0={x:320,y:200},s0=[{name:`Solar panels`,logo:`solax`},{name:`Energy meters`,logo:`shelly`},{name:`Market prices`,logo:`omie`},{name:`Weather forecast`,logo:`ipma`},{name:`Home security`,image:`/integrations/home-security.svg`}],c0={name:`AI models`,detail:`Voice and personal alerts`,x:o0.x,y:400},l0=[{name:`EV charging`,logo:`tesla`,detail:`Adaptive load balancing`},{name:`Water heater`,icon:`M-12-16h24v28h-24zM-6 12v5M6 12v5M0-10c5 6 6 8 6 10a6 6 0 0 1-12 0c0-2 1-4 6-10z`},{name:`Lights`,logo:`ikea`},{name:`Phone alerts`,icon:`M-9-17h18a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3h-18a3 3 0 0 1-3-3v-28a3 3 0 0 1 3-3zM-3 12h6`},{name:`Detailed reports`,icon:`M-15-17h30v34h-30zM-8 9v-7M0 9v-15M8 9v-11`}],u0=(e,t,n)=>e.map((e,r)=>({...e,x:t,y:n[r]})),d0=u0(s0,82,[50,143,236,329,422]),f0=u0(l0,558,[50,158,246,334,422]),p0=()=>J.jsxs(G,{viewBox:`0 0 640 476`,role:`img`,"aria-label":`Home Assistant takes information from ${s0.map(({name:e})=>e).join(`, `)}, controls or produces ${l0.map(({name:e})=>e).join(`, `)}, and works with ${c0.name} for ${c0.detail.toLowerCase()}`,children:[d0.map(({name:e,x:t,y:n})=>J.jsx(`path`,{className:`wire`,d:`M${t+32} ${n}C${t+120} ${n} ${o0.x-130} ${o0.y} ${o0.x-56} ${o0.y}`},e)),f0.map(({name:e,x:t,y:n})=>J.jsx(`path`,{className:`wire out`,d:`M${o0.x+56} ${o0.y}C${o0.x+130} ${o0.y} ${t-120} ${n} ${t-32} ${n}`},e)),J.jsx(`path`,{className:`wire ai`,d:`M${c0.x} ${o0.y+90}V${c0.y-42}`}),J.jsx(`rect`,{className:`tile`,x:o0.x-52,y:o0.y-52,width:`104`,height:`104`,rx:`28`}),J.jsx(`image`,{href:`/integrations/home-assistant.png`,x:o0.x-37,y:o0.y-37,width:`74`,height:`74`}),J.jsx(`text`,{x:o0.x,y:o0.y+76,children:`Home Assistant`}),[...d0,...f0,{...c0,text:`AI`}].map(({name:e,x:t,y:n,logo:r,image:i,icon:a,text:o,detail:s})=>J.jsxs(`g`,{transform:`translate(${t} ${n-8})`,children:[J.jsx(`rect`,{className:`tile`,x:`-27`,y:`-27`,width:`54`,height:`54`,rx:`15`}),r&&J.jsx(`image`,{href:`/integrations/${r}.png`,x:`-18`,y:`-18`,width:`36`,height:`36`}),i&&J.jsx(`image`,{href:i,x:`-18`,y:`-18`,width:`36`,height:`36`}),a&&J.jsx(`path`,{className:`icon`,d:a}),o&&J.jsx(`text`,{className:`letters`,y:`7`,children:o}),J.jsx(`text`,{y:`45`,children:e}),s&&J.jsx(`text`,{className:`detail`,y:`61`,children:s})]},e))]}),{facts:m0,returns:h0,phases:g0,integrations:_0,rooms:ev,together:tv}=om,nv=()=>{let e=(0,g.useRef)(null),[t,n]=(0,g.useState)(ev[0]),r=t=>{n(t),e.current?.showModal()},i=e=>J.jsxs(`button`,{type:`button`,className:`shot`,onClick:()=>r(e),"aria-label":`Enlarge: ${e.name}`,children:[J.jsx(`img`,{src:e.image,alt:`${e.name} dashboard`,loading:`lazy`,width:`1280`,height:`799`}),J.jsxs(`span`,{children:[J.jsx(`strong`,{children:e.name}),e.text]})]},e.image);return J.jsxs(J.Fragment,{children:[J.jsx(`figure`,{className:`flow`,children:J.jsx(p0,{})}),J.jsx(`ul`,{className:`numbers-row`,children:m0.map(([e,t])=>J.jsxs(`li`,{children:[J.jsx(`strong`,{children:e}),t]},t))}),i(ev[0]),J.jsxs(`section`,{children:[J.jsx(`h2`,{children:`Automated ROI for your solar installation`}),J.jsxs(`p`,{className:`stat`,children:[J.jsx(`strong`,{children:om.roi.value}),om.roi.text]}),J.jsx(`ul`,{className:`split`,children:h0.map(({name:e,text:t})=>J.jsxs(`li`,{children:[J.jsx(`strong`,{children:e}),t]},e))}),J.jsx(`p`,{className:`note`,children:om.roiNote})]}),J.jsxs(`section`,{children:[J.jsx(`h2`,{children:`Project phases`}),J.jsx(l1,{phases:g0})]}),J.jsxs(`section`,{children:[J.jsx(`h2`,{children:`Integrations I use`}),J.jsxs(`p`,{className:`lead`,children:[`Everything runs on `,J.jsx(`a`,{href:`https://www.home-assistant.io/`,...q,children:`Home Assistant`}),`, an open source platform. These are some of the integrations that connect it to my devices and data.`]}),J.jsx(`div`,{className:`integrations`,children:_0.map(({title:e,items:t})=>J.jsxs(`div`,{children:[J.jsx(`h3`,{children:e}),J.jsx(`ul`,{children:t.map(([e,t,n,r])=>{let i=J.jsxs(J.Fragment,{children:[J.jsx(`img`,{src:`/integrations/${t}.${n?`png`:`svg`}`,alt:``,width:`40`,height:`40`,loading:`lazy`}),J.jsxs(`span`,{children:[J.jsxs(`strong`,{children:[e,n&&J.jsx(rp,{})]}),r]})]});return J.jsx(`li`,{children:n?J.jsx(`a`,{href:n,...q,children:i}):J.jsx(`div`,{className:`item`,children:i})},e)})})]},e))})]}),J.jsxs(`section`,{children:[J.jsx(`h2`,{children:`An interface for every room`}),J.jsx(`p`,{className:`lead`,children:`I designed the dashboards myself. Each area has its own illustrated background and only the controls it needs. Select a screen to enlarge it.`}),J.jsx(`div`,{className:`shots-grid`,children:ev.slice(1).map(i)}),J.jsx(`p`,{className:`note`,children:`Some details are left out on purpose, for privacy.`})]}),J.jsxs(`section`,{children:[J.jsx(`h2`,{children:`Everything works together`}),J.jsx(`p`,{className:`lead`,children:`Home Assistant brings all the devices into one system that decides, acts and keeps me informed.`}),J.jsx(`ul`,{className:`split`,children:tv.map(({name:e,text:t})=>J.jsxs(`li`,{children:[J.jsx(`strong`,{children:e}),t]},e))}),J.jsx(a0,{}),J.jsx(`p`,{className:`note`,children:om.day.note})]}),J.jsxs(`dialog`,{ref:e,className:`lightbox`,"aria-label":t.name,onClick:()=>e.current?.close(),children:[J.jsx(`img`,{src:t.image,alt:`${t.name} dashboard`}),J.jsx(`button`,{type:`button`,autoFocus:!0,children:`Close`})]})]})},rv=`https://www.youtube-nocookie.com`,iv=()=>J.jsx(`span`,{className:`play`,"aria-hidden":`true`,children:J.jsx(`svg`,{viewBox:`0 0 24 24`,width:`26`,height:`26`,fill:`currentColor`,children:J.jsx(`path`,{d:`M8 5v14l11-7z`})})}),av=({id:e,title:t,ready:n})=>{let[r,i]=(0,g.useState)(!1),[a,o]=(0,g.useState)(!1),[s,c]=(0,g.useState)(!1),l=(0,g.useRef)(null),u=(0,g.useRef)(null),d=`https://img.youtube.com/vi/${e}/hqdefault.jpg`;return(0,g.useEffect)(()=>{if(!n||!u.current||!window.matchMedia(`(hover: none) and (pointer: coarse)`).matches)return;let e=new IntersectionObserver(([e])=>{e.isIntersecting&&o(!0)},{rootMargin:`600px`});return e.observe(u.current),()=>e.disconnect()},[n]),(0,g.useEffect)(()=>{if(!a||s)return;let e=({origin:e,source:t,data:n})=>{e===rv&&t===l.current?.contentWindow&&typeof n==`string`&&/"playerState":[13]\b/.test(n)&&c(!0)},t=()=>{document.activeElement===l.current&&c(!0)};return window.addEventListener(`message`,e),window.addEventListener(`blur`,t),()=>{window.removeEventListener(`message`,e),window.removeEventListener(`blur`,t)}},[a,s]),r||a?J.jsxs(J.Fragment,{children:[J.jsx(`iframe`,{ref:l,onLoad:()=>l.current?.contentWindow?.postMessage(`{"event":"listening"}`,rv),src:`${rv}/embed/${e}?playsinline=1&rel=0${r?`&autoplay=1`:`&enablejsapi=1`}`,title:t,style:{background:`#000 url(${d}) center / cover`},referrerPolicy:`strict-origin-when-cross-origin`,allow:`autoplay; encrypted-media; fullscreen; picture-in-picture`,allowFullScreen:!0}),!r&&!s&&J.jsx(iv,{})]}):J.jsxs(`button`,{ref:u,type:`button`,className:`project-preview video`,onClick:()=>i(!0),"aria-label":`Play the ${t} video`,children:[J.jsx(`img`,{src:d,alt:``,loading:`lazy`}),J.jsx(iv,{})]})},ov=({groups:e})=>J.jsx(`section`,{id:`videos`,style:{scrollMarginTop:110},children:e.map(({title:e,text:t,videos:n})=>J.jsxs(uf,{children:[J.jsx(`h2`,{children:e}),J.jsx(`p`,{children:t}),J.jsx(`ul`,{children:n.map(e=>J.jsxs(`li`,{children:[J.jsx(av,{...e}),J.jsx(`span`,{children:e.title})]},e.id))})]},e))}),sv=()=>{let{id:e}=function(){var e=st(de).match;return e?e.params:{}}();if(e===`recursos-educativos-digitais-red`)return J.jsx(et,{to:`/projects/${e}s`});let t=[...am,...sm].find(({name:t})=>fp(t)===fp(e));if(!t)return J.jsx(et,{to:`/`});let{facts:n,about:r,did:i,result:a}=t.details,{mention:o}=t,s=mp.find(({company:e})=>e===t.clientsOf)?.clients,c=e=>{if(!o||!e.includes(o.words))return e;let[t,n]=e.split(o.words);return J.jsxs(J.Fragment,{children:[t,J.jsx(B,{to:`/projects/${fp(o.project)}`,children:o.words}),n]})};return J.jsxs(K,{children:[J.jsxs(B,{className:`back`,to:`/projects`,children:[J.jsx(ip,{}),`Back to all projects`]}),J.jsx(`h1`,{lang:t.lang,children:t.title||t.name}),t.meaning&&J.jsx(`p`,{className:`meaning`,children:t.meaning}),J.jsx(`p`,{className:`intro`,children:t.text}),t.diagram?J.jsx(nv,{}):J.jsxs(J.Fragment,{children:[J.jsxs(`div`,{className:`columns`,children:[J.jsxs(`div`,{children:[t.logo&&J.jsx(`img`,{className:`project-logo ${t.logo.background?`mark`:``}`,src:t.logo.image,alt:`${sm.includes(t)?n.find(([e])=>e===`Company`)?.[1]:t.name} logo`,style:{background:t.logo.background}}),J.jsx(`dl`,{children:n.map(([e,t])=>J.jsxs(`div`,{children:[J.jsx(`dt`,{children:e}),J.jsx(`dd`,{children:t})]},e))}),t.seals&&J.jsx(`div`,{className:`seals`,children:t.seals.map(({image:e,alt:t,width:n,height:r,background:i})=>J.jsx(`img`,{src:e,alt:t,width:n,height:r,style:{background:i},loading:`lazy`},e))})]}),J.jsxs(`div`,{children:[r&&J.jsxs(J.Fragment,{children:[J.jsx(`h2`,{children:sm.includes(t)?`The work`:`The project`}),J.jsx(`p`,{children:r})]}),J.jsx(`h2`,{children:`Main responsibilities`}),J.jsx(`ul`,{children:i.map(e=>J.jsx(`li`,{children:c(e)},e))}),a&&J.jsxs(J.Fragment,{children:[J.jsx(`h2`,{children:`The result`}),J.jsx(`p`,{children:a})]}),s&&J.jsx(op,{label:`Clients I delivered for at ${t.clientsOf}`,clients:s}),J.jsxs(`div`,{className:`project-links`,children:[t.url&&J.jsxs(`a`,{href:t.url,...q,children:[t.linkLabel,J.jsx(rp,{})]}),t.moreLinks?.map(({label:e,url:t})=>J.jsxs(`a`,{href:t,...q,children:[e,J.jsx(rp,{})]},t))]}),t.photos&&J.jsx(c1,{auto:!0,id:`rsna`,className:`photos`,label:`RSNA 2019`,children:t.photos.map(({src:e,alt:t})=>J.jsx(`img`,{src:e,alt:t,loading:`lazy`},e))}),t.image!==t.logo?.image&&J.jsx(`div`,{className:`project-cover ${t.imageMode||``}`,id:t.video&&`video`,children:t.cover?J.jsx(`img`,{src:t.cover.src,alt:t.cover.alt}):t.image?J.jsx(`img`,{src:t.image,alt:t.alt||``}):t.video&&J.jsx(av,{ready:!0,id:t.video,title:t.name})})]})]}),t.phases&&J.jsxs(`section`,{children:[J.jsx(`h2`,{children:`Project phases`}),J.jsx(l1,{phases:t.phases})]}),t.videoGroups&&J.jsx(ov,{groups:t.videoGroups}),t.tour&&J.jsxs(`section`,{className:`tour ${t.tour.image||t.tour.picture?``:`wide`}`,children:[J.jsxs(`div`,{children:[J.jsx(`h2`,{children:t.tour.title}),J.jsx(`p`,{className:`lead`,children:t.tour.text}),J.jsx(`ul`,{children:t.tour.points.map(([e,t])=>J.jsxs(`li`,{children:[J.jsx(`strong`,{children:e}),t]},e))}),t.tour.article&&J.jsxs(`p`,{className:`article`,children:[`I explained this in a bit more detail in `,J.jsx(`a`,{href:t.tour.article,...q,children:`a blog post`}),`.`]})]}),t.tour.image&&J.jsx(`a`,{href:t.tour.image,...q,title:`Open the full image`,children:J.jsx(`img`,{src:t.tour.image,alt:t.tour.alt,loading:`lazy`})}),t.tour.picture&&J.jsx(`img`,{className:`picture`,...t.tour.picture,alt:t.tour.picture.alt,loading:`lazy`})]})]}),J.jsx(f1,{name:t.name})]},e)},cv=()=>J.jsxs(pd,{id:`pet-projects`,className:`project reveal`,children:[J.jsx(`div`,{className:`project-preview`,children:J.jsx(`img`,{src:Y.image.src,alt:Y.image.alt,loading:`lazy`})}),J.jsxs(`div`,{className:`project-info`,children:[J.jsxs(`h2`,{className:`card-title`,children:[Y.name,J.jsx(`small`,{className:`project-year`,children:Y.year})]}),J.jsx(`p`,{children:Y.text}),J.jsx(`div`,{className:`project-links`,children:J.jsxs(B,{to:`/contact`,children:[`Get in touch to know more`,J.jsx(rp,{})]})})]})]}),lv=[`All`,...new Set(am.flatMap(e=>e.topics))],uv=e=>!!(e.diagram||e.featured),dv=()=>{let[e,t]=(0,g.useState)(`All`),n=e=>{document.documentElement.classList.add(`filtering`);let n=()=>document.documentElement.classList.remove(`filtering`),r=ch(()=>t(e));r?r.finished.finally(n):n()},r=am.filter(t=>e===`All`||t.topics.includes(e)),i=(e=>e.map((t,n)=>{if(t)return`wide`;let r=e.lastIndexOf(!0,n)+1,i=e.indexOf(!0,n),a=(i<0?e.length:i)-r;if(a===1)return`wide`;let o=[0,4,2][a%3];return n-r<o?`half`:``}))([...r.map(uv),...e===`All`?[!1]:[]]);return J.jsxs(ad,{children:[J.jsxs(sd,{id:`projects`,children:[J.jsx(`h1`,{children:`Projects and experience`}),J.jsx(sf,{role:`group`,"aria-label":`Filter projects by topic`,children:lv.map(t=>J.jsx(`button`,{type:`button`,"aria-pressed":t===e,onClick:()=>n(t),children:t},t))}),J.jsxs(fd,{className:`bento`,children:[r.map((e,t)=>J.jsxs(pd,{id:fp(e.name),className:`project reveal ${i[t]}`,style:{"--card":`card-${fp(e.name)}`},children:[e.image?J.jsx(`div`,{className:`project-preview ${e.imageMode||``}`,children:J.jsx(`img`,{src:e.image,alt:e.alt||``})}):e.gallery?J.jsx(c1,{label:e.name,children:e.gallery.map(({src:e,alt:t,fit:n})=>J.jsx(`img`,{className:n,src:e,alt:t,loading:`lazy`},e))}):e.video?J.jsx(av,{id:e.video,title:e.name}):e.diagram?J.jsx(p0,{}):null,J.jsxs(`div`,{className:`project-info`,children:[J.jsxs(`h2`,{className:`card-title`,lang:e.lang,children:[e.title||e.name,J.jsx(`small`,{className:`project-year`,children:e.year})]}),J.jsx(`p`,{children:e.text}),e.note&&J.jsx(`p`,{className:`project-note`,children:e.note}),J.jsxs(`div`,{className:`project-links`,children:[J.jsxs(B,{className:`main-link`,to:`/projects/${fp(e.name)}`,"aria-label":`Find more about ${e.name}`,children:[`Find more`,J.jsx(rp,{})]}),e.url&&J.jsxs(`a`,{href:e.url,...q,children:[e.linkLabel,J.jsx(rp,{})]})]})]})]},e.name)),e===`All`&&J.jsx(cv,{})]})]}),J.jsx(cd,{children:J.jsxs(B,{to:`/contact`,children:[`Have a project in mind? Contact me`,J.jsx(rp,{})]})})]})},fv=({name:e,path:t,sections:n,close:r})=>{let[i,a]=(0,g.useState)(!1),o=sp(),s=e=>{e.currentTarget.contains(e.relatedTarget)||a(!1)},c=e=>{e.key===`Escape`&&a(!1)},l=(e,n)=>{e.metaKey||e.ctrlKey||e.shiftKey||(e.preventDefault(),a(!1),r(),o(t,n))};return J.jsxs(`div`,{className:`nav-entry`,onBlur:s,onKeyDown:c,onFocus:e=>{e.target.matches(`:focus-visible`)&&a(!0)},onPointerEnter:e=>{e.pointerType===`mouse`&&a(!0)},onPointerLeave:()=>a(!1),children:[J.jsx(cu.Link,{as:gt,to:t,onClick:()=>{a(!1),r()},isActive:(e,{pathname:n})=>t===`/`?n===`/`:n.startsWith(t),children:e}),n.length>0&&J.jsx(`div`,{className:`submenu ${i?`open`:``}`,children:J.jsx(`ul`,{"aria-label":`${e} sections`,children:n.map(([e,n])=>J.jsx(`li`,{children:J.jsx(`a`,{href:`${t}#${n}`,onClick:e=>l(e,n),children:e})},n))})})]})},pv=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase(),mv=[{group:`Career roadmap: every project and how it was delivered`,title:`Projects by method: Waterfall, Agile and Scrum`,detail:``,path:`/`,id:`roadmap-projects`,text:`timeline gantt methodology`},...mp.map(e=>({group:`Experience`,title:`${e.role}, ${e.company}`,detail:e.years,path:`/`,id:fp(e.company),text:[...e.bullets,...e.tags||[],...(e.clients||[]).map(({name:e})=>e)].join(` `)})),...am.map(e=>({group:`Projects`,title:e.name,detail:[e.year,e.method].filter(Boolean).join(`, `),path:`/projects`,id:fp(e.name),text:[e.text,e.note,...e.topics].join(` `)})),{group:`Agile`,title:`Agile & Scrum`,detail:``,path:`/`,id:`scrum`,text:`agile ${gp.text} ${gp.events.map(({name:e})=>e).join(` `)}`},...em.flatMap(({area:e,items:t})=>t.map(([t])=>({group:`Skills`,title:t,detail:e,path:`/about`,id:`skills`,text:``}))),...tm.rows.flat().map(([e])=>({group:`Tools`,title:e,detail:``,path:`/about`,id:`tools`,text:`technology`})),...nm.map(([e,,t])=>({group:`Languages`,title:e,detail:t||``,path:`/about`,id:`languages`,text:`language`})),..._p.map(({title:e,text:t})=>({group:`Leadership`,title:e,detail:``,path:`/about`,id:`leadership`,text:t})),...rm.map(({name:e,url:t})=>({group:`Certifications`,title:e,detail:``,...t?{url:t}:{path:`/about`,id:`languages`},text:`certificate`})),...hp.map(({title:e,place:t,years:n,text:r,bullets:i=[]})=>({group:`Education`,title:e,detail:n,path:`/about`,id:`education`,text:`degree thesis ${t} ${r||``} ${i.join(` `)}`})),{group:`Contact`,title:`Email, location and time zone`,detail:``,path:`/contact`,text:`contact hire cv remote`},{group:`Contact`,title:`Download CV`,detail:`PDF`,url:`/Rui-Pinho-CV.pdf`,text:`resume curriculum`}],hv=mv.map(e=>({entry:e,title:pv(e.title),all:pv(`${e.title} ${e.group} ${e.detail} ${e.text}`)})),gv=()=>{let e=sp(),t=(0,g.useRef)(null),[n,r]=(0,g.useState)(``),[i,a]=(0,g.useState)(0),o=(0,g.useMemo)(()=>{let e=pv(n).split(/\s+/).filter(Boolean);return e.length?hv.filter(({all:t})=>e.every(e=>t.includes(e))).sort((t,n)=>Number(n.title.includes(e[0]))-Number(t.title.includes(e[0]))).slice(0,8).map(({entry:e})=>e):mv.filter(({group:e})=>e===`Experience`||e===`Contact`)},[n]),s=()=>{r(``),a(0),t.current?.open||t.current?.showModal()};(0,g.useEffect)(()=>{let e=e=>{(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),s())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[]);let c=n=>{n&&(t.current?.close(),n.url?window.open(n.url,`_blank`,`noopener`):e(n.path,n.id))};return J.jsxs(J.Fragment,{children:[J.jsx(`button`,{type:`button`,className:`search-button`,onClick:s,"aria-label":`Search this site`,children:J.jsxs(`svg`,{viewBox:`0 0 16 16`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,"aria-hidden":`true`,children:[J.jsx(`circle`,{cx:`7`,cy:`7`,r:`4.75`}),J.jsx(`path`,{d:`m10.6 10.6 3.4 3.4`})]})}),J.jsx(cf,{ref:t,"aria-label":`Search this site`,onClick:e=>e.target===t.current&&t.current?.close(),children:J.jsxs(`div`,{className:`panel`,children:[J.jsx(`input`,{autoFocus:!0,type:`search`,value:n,placeholder:`Search experience, projects and skills`,onKeyDown:e=>{if(e.key===`ArrowDown`||e.key===`ArrowUp`){e.preventDefault();let t=e.key===`ArrowDown`?1:-1;o.length&&a((i+t+o.length)%o.length)}else e.key===`Enter`&&(e.preventDefault(),c(o[i]))},onChange:e=>{r(e.target.value),a(0)},role:`combobox`,"aria-label":`Search`,"aria-expanded":o.length>0,"aria-autocomplete":`list`,"aria-controls":`search-results`,"aria-activedescendant":o.length?`result-${i}`:void 0}),J.jsx(`ul`,{id:`search-results`,role:`listbox`,"aria-label":`Results`,children:o.map((e,t)=>J.jsxs(`li`,{id:`result-${t}`,role:`option`,"aria-selected":t===i,onMouseMove:()=>t!==i&&a(t),onClick:()=>c(e),children:[J.jsxs(`span`,{children:[J.jsx(`b`,{children:e.title}),J.jsx(`small`,{children:e.group})]}),J.jsx(`small`,{children:e.detail})]},e.group+e.title))}),J.jsx(`p`,{className:`visually-hidden`,role:`status`,children:n&&o.length?`${o.length} ${o.length===1?`result`:`results`}`:``}),!o.length&&J.jsxs(`p`,{role:`alert`,children:[`No results for "`,n,`". Try a company, a tool or a topic.`]})]})})]})},_v=[{name:`Home`,path:`/`,sections:[[`Career roadmap`,`roadmap`],[`Experience`,`experience`],[`Agile & Scrum`,`scrum`]]},{name:`About`,path:`/about`,sections:[[`Who am I?`,`me`],[`Tools and technologies`,`tools`],[`Skills, languages and certifications`,`skills`],[`Leadership & Business`,`leadership`],[`Education`,`education`]]},{name:`Projects`,path:`/projects`,sections:[]},{name:`Contact`,path:`/contact`,sections:[]}],ey=`Rui Pinho, Senior Technical Project Manager`,ty=[{path:`/`,title:`Rui Pinho | Remote Senior Technical Project Manager, Portugal`,description:`Senior Technical Project Manager and Scrum Master in Portugal, leading remote international teams in SaaS, cloud, e-invoicing and public sector projects.`},{path:`/about`,title:`Skills, tools and education | ${ey}`,description:`How Rui Pinho leads and delivers software projects: stakeholder, risk and budget management, Agile and Waterfall, AI tools and a technical background.`},{path:`/contact`,title:`Contact | ${ey}, remote from Portugal`,description:`Contact Rui Pinho, Senior Technical Project Manager in Portugal, for remote full-time roles or B2B contracts with companies worldwide.`},{path:`/projects`,title:`Projects and experience | ${ey}`,description:`National education platforms, hybrid cloud, robotics and medical technology: the projects Rui Pinho led, with his role, budget, partners and results.`},...[...am,...sm].map(e=>({path:`/projects/${fp(e.name)}`,title:`${e.title||e.name} | ${ey}`,description:(e=>e.length<=155?e:`${e.slice(0,152).replace(/[\s,.;:]+\S*$/,``)}...`)(e.text),hidden:e.diagram||sm.includes(e)}))],ny=({toggleTheme:e})=>{let{title:t,colors:n}=(0,g.useContext)(oo);return J.jsxs(`div`,{className:`theme-toggle d-flex align-items-center gap-2`,children:[J.jsx(np,{path:t===`light`?ap.sun:ap.moon}),J.jsx(nd.default,{onChange:e,checked:t===`dark`,checkedIcon:!1,uncheckedIcon:!1,onColor:n.accent,handleDiameter:20,height:26,width:46,"aria-label":`Toggle dark mode`})]})},ry=()=>{let{pathname:e,hash:t,key:n}=st(de).location,r=(0,g.useRef)(``),i=(0,g.useRef)(!0),a=(0,g.useRef)(null);return(0,g.useLayoutEffect)(()=>{let n=t&&document.getElementById(t.slice(1)),o=r.current===e;r.current=e,n&&o||window.scrollTo({top:0,behavior:`instant`});let s=ty.find(({path:t})=>t===e.replace(/(.)[-/]$/,`$1`));document.title=(s||ty[0]).title,n&&n.scrollIntoView({behavior:o?`auto`:`instant`}),!o&&!i.current&&a.current?.focus({preventScroll:!0}),i.current=!1},[e,t,n]),J.jsx(`main`,{className:`page`,id:`content`,ref:a,tabIndex:-1,children:J.jsxs(ot,{children:[J.jsx(at,{path:`/`,exact:!0,component:mh}),J.jsx(et,{from:`/home`,to:`/`}),J.jsx(et,{from:`/projects/smart-home-with-home-assistant`,to:`/projects/smart-home-automations`}),J.jsx(at,{path:`/projects/:id`,component:sv}),J.jsx(at,{path:`/projects`,component:dv}),J.jsx(at,{path:`/about`,component:ng}),J.jsx(at,{path:`/contact`,component:s1}),J.jsx(et,{to:`/`})]})},e)},iy=({toggleTheme:e})=>{let[t,n]=(0,g.useState)(!1),{title:r}=(0,g.useContext)(oo),i=()=>n(!1);return J.jsxs(J.Fragment,{children:[J.jsx(`div`,{children:J.jsx(ed,{"aria-label":`Main`,variant:r===`dark`?`dark`:`light`,expand:`md`,fixed:`top`,expanded:t,onToggle:()=>n(!t),children:J.jsxs(dl,{children:[J.jsxs(ed.Brand,{as:B,to:`/`,onClick:i,children:[J.jsx(`img`,{src:`/logo.svg`,width:`38`,height:`38`,alt:``,className:`me-2`}),`Rui Pinho`]}),J.jsxs(`div`,{className:`nav-tools d-flex align-items-center gap-2 order-md-3`,children:[J.jsx(gv,{}),J.jsx(`div`,{className:`d-md-none`,children:J.jsx(ny,{toggleTheme:e})}),J.jsx(ed.Toggle,{"aria-label":`Menu`,"aria-expanded":t,"aria-controls":`main-menu`})]}),J.jsxs(ed.Collapse,{id:`main-menu`,children:[J.jsx(cu,{className:`ms-auto`,children:_v.map(e=>J.jsx(fv,{...e,close:i},e.name))}),J.jsx(`div`,{className:`d-none d-md-flex ms-md-3`,children:J.jsx(ny,{toggleTheme:e})})]})]})})}),J.jsx(ry,{})]})},ay=H.footer`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem 2rem;
  margin-top: auto;
  padding: 1.5rem 2rem;
  border-top: 1px solid ${e=>e.theme.colors.border};
  background: ${e=>e.theme.colors.background};
  color: ${e=>e.theme.colors.textSecondary};
  font-size: 0.95rem;
  font-weight: 500;

  p { margin: 0; }
  nav, .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 0.5rem; }
  .actions { justify-content: flex-end; }

  a, .actions button {
    display: inline-flex;
    gap: 0.4rem;
    align-items: center;
    justify-content: center;
    min-width: 40px;
    min-height: 40px;
    padding: 0 0.6rem;
    border: 0;
    border-radius: 999px;
    background: none;
    color: inherit;
    font: inherit;
    text-decoration: none;
  }

  a:hover, .actions button:hover { color: ${e=>e.theme.colors.text}; }

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    padding: 1.5rem;

    p { order: 3; }
    nav, .actions { justify-content: center; }
    nav { gap: 0; }
    nav a { padding: 0 0.5rem; }
  }
`,oy=H.div`
  position: sticky;
  z-index: 5;
  bottom: 0;
  height: 0;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s, visibility 0.2s;

  &.visible { opacity: 1; visibility: visible; }

  button {
    position: absolute;
    right: 1.5rem;
    bottom: 1.5rem;
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    padding: 0;
    border: 1px solid ${e=>e.theme.colors.border};
    border-radius: 50%;
    background: ${e=>e.theme.colors.surface};
    color: ${e=>e.theme.colors.text};
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
  }

  button:hover { border-color: ${e=>e.theme.colors.text}; }

  @media (max-width: 768px) { button { right: 1rem; bottom: 1rem; } }
`,sy=Math.max(2027,new Date().getFullYear()),cy=()=>{window.scrollTo({top:0,behavior:ah()?`auto`:`smooth`})},ly=()=>{let[e,t]=(0,g.useState)(!1);return(0,g.useEffect)(()=>{let e=()=>t(window.scrollY>window.innerHeight*.8);return e(),window.addEventListener(`scroll`,e,{passive:!0}),()=>window.removeEventListener(`scroll`,e)},[]),J.jsx(oy,{className:e?`visible`:``,children:J.jsx(`button`,{type:`button`,onClick:cy,"aria-label":`Back to top`,title:`Back to top`,children:J.jsx(`svg`,{viewBox:`0 0 12 12`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:J.jsx(`path`,{d:`M6 10V2M2.5 5.5 6 2l3.5 3.5`})})})})},uy=()=>{let e=sh();return rh()?null:J.jsxs(`button`,{type:`button`,onClick:()=>function(e){try{localStorage.setItem(th,e?`off`:`on`)}catch{}oh(e),window.dispatchEvent(new Event(nh))}(!e),children:[J.jsx(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`currentColor`,"aria-hidden":`true`,children:J.jsx(`path`,{d:e?`M8 5v14l11-7z`:`M7 5h3.500v14H7zM13.500 5H17v14h-3.500z`})}),e?`Play animations`:`Pause animations`]})},dy=()=>J.jsxs(J.Fragment,{children:[J.jsx(ly,{}),J.jsxs(ay,{children:[J.jsxs(`p`,{children:[`Rui Pinho, `,sy]}),J.jsx(`nav`,{"aria-label":`Footer`,children:_v.map(({name:e,path:t})=>J.jsx(B,{to:t,children:e},t))}),J.jsxs(`div`,{className:`actions`,children:[J.jsx(uy,{}),J.jsx(`a`,{href:`https://www.linkedin.com/in/rmapinho/`,...q,"aria-label":`LinkedIn`,children:J.jsx(np,{path:ap.linkedin})}),J.jsx(`a`,{href:`https://github.com/ruimpinho/`,...q,"aria-label":`GitHub`,children:J.jsx(np,{path:ap.github})})]})]})]}),fy=function(e){var t=[...arguments].slice(1),n=pa.apply(void 0,[e].concat(t)),r=`sc-global-`+eo(JSON.stringify(n)),i=new uo(n,r);function a(e){var t=na(),n=ra(),a=(0,g.useContext)(oo),s=(0,g.useRef)(t.allocateGSInstance(r)).current;return t.server&&o(s,e,t,a,n),(0,g.useLayoutEffect)((function(){if(!t.server)return o(s,e,t,a,n),function(){return i.removeStyles(s,t)}}),[s,e,t,a,n]),null}function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,nr,n,o);else{var s=ln({},t,{theme:ma(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return g.default.memo(a)}`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    background: ${e=>e.theme.colors.background};
    color: ${e=>e.theme.colors.text};
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', sans-serif;
    font-size: 16px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  /* A faint planning grid behind the panels. */
  body {
    background-image: radial-gradient(${e=>e.theme.colors.dots} 1.2px, transparent 1.2px);
    background-size: 26px 26px;
  }

  /* A navigation arrow that turns amber and marks a milestone over anything clickable. */
  @media (pointer: fine) {
    html, body {
      cursor: url('/cursors/arrow.png') 2 2, auto;
      cursor: image-set(url('/cursors/arrow.png') 1x, url('/cursors/arrow@2x.png') 2x) 2 2, auto;
    }

    a, button, summary, [role='switch'], [role='option'], .react-switch-handle {
      cursor: url('/cursors/milestone.png') 2 2, pointer !important;
      cursor: image-set(url('/cursors/milestone.png') 1x, url('/cursors/milestone@2x.png') 2x) 2 2, pointer !important;
    }
  }

  .project-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
  }

  .project-links a {
    display: inline-flex !important;
    align-items: center;
    gap: 0.45rem;
    margin: 0 !important;
    padding: 0.4rem 0.9rem;
    border: 1px solid ${e=>e.theme.colors.border};
    border-radius: 999px;
    background: ${e=>e.theme.colors.panel};
    color: ${e=>e.theme.colors.text};
    font-size: 0.88rem;
    font-weight: 600;
    transition: border-color 0.25s ease;

    &:hover {
      border-color: ${e=>e.theme.colors.text};
      opacity: 1;
    }
  }

  .project-links a.main-link {
    padding: 0.6rem 1.25rem;
    border-color: ${e=>e.theme.colors.accent};
    background: ${e=>e.theme.colors.accent};
    color: #FFFFFF;
    font-size: 0.95rem;
  }

  .arrow {
    transition: transform 0.3s cubic-bezier(0.2, 0, 0, 1);
  }

  a:hover > .arrow, a:hover > span > .arrow {
    transform: translate(2px, -2px);
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.3px;
  }

  h1 {
    font-size: clamp(2.25rem, 7vw, 3.5rem);
    margin: 1rem 0;
  }

  h2 {
    font-size: clamp(1.75rem, 4.5vw, 2.5rem);
    margin: 1.5rem 0 1rem;
  }

  h3 {
    font-size: 1.75rem;
    margin: 1rem 0 0.75rem;
  }

  h4 {
    font-size: 1.25rem;
    margin: 0.75rem 0;
  }

  h5 {
    font-size: 1.1rem;
    margin: 0.5rem 0;
  }

  p {
    margin: 0.75rem 0;
    color: ${e=>e.theme.colors.textSecondary};
  }

  a {
    color: ${e=>e.theme.colors.link};
    text-decoration: none;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.7;
    }
  }

  button {
    font-family: inherit;
    font-weight: 500;
    border-radius: 12px;
    transition: all 0.2s ease;
    cursor: pointer;
  }

  .btn-primary {
    background: ${e=>e.theme.colors.accent};
    color: white;
    padding: 0.75rem 1.5rem;
    border: none;

    &:hover {
      opacity: 0.8;
    }
  }

  code {
    font-family: 'Menlo', 'Monaco', 'Courier New', monospace;
    background: ${e=>e.theme.colors.surface};
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    font-size: 0.9rem;
  }

  ul, ol {
    margin-left: 1.5rem;
  }

  li {
    margin: 0.5rem 0;
  }

  /* Navigation: translucent, follows the theme. */
  .navbar {
    background: ${e=>e.theme.title===`dark`?`rgba(22, 22, 23, 0.8)`:`rgba(255, 255, 255, 0.8)`};
    border-bottom: 1px solid ${e=>e.theme.colors.border};
    -webkit-backdrop-filter: saturate(180%) blur(20px);
    backdrop-filter: saturate(180%) blur(20px);
  }

  .navbar .nav-link {
    margin: 0 0.15rem;
    padding: 0.3rem 0.9rem !important;
    border-radius: 999px;
    transition: background-color 0.25s ease, color 0.25s ease;

    &:hover {
      opacity: 1;
      color: ${e=>e.theme.colors.text} !important;
    }

    &.active {
      background: ${e=>e.theme.title===`dark`?`rgba(255, 255, 255, 0.12)`:`rgba(0, 0, 0, 0.06)`};
      color: ${e=>e.theme.colors.text} !important;
    }
  }

  section[id] { scroll-margin-top: 84px; }

  /* Shortcuts to the sections of a page, on screens with room for them. */
  .nav-entry { position: relative; }
  .submenu {
    position: absolute;
    top: 100%;
    left: 50%;
    padding-top: 0.7rem;
    visibility: hidden;
    opacity: 0;
    transform: translate(-50%, -6px);
    transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.2, 0, 0, 1), visibility 0.2s;

    &.open { visibility: visible; opacity: 1; transform: translate(-50%, 0); }
    ul {
      margin: 0;
      padding: 0.4rem;
      border: 1px solid ${e=>e.theme.colors.border};
      border-radius: 16px;
      background: ${e=>e.theme.colors.panel};
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.16);
      list-style: none;
    }
    li { margin: 0; }
    a {
      display: block;
      padding: 0.5rem 0.9rem;
      border-radius: 10px;
      color: ${e=>e.theme.colors.textSecondary};
      font-size: 0.95rem;
      white-space: nowrap;

      &:hover, &:focus-visible { opacity: 1; background: ${e=>e.theme.title===`dark`?`rgba(255, 255, 255, 0.1)`:`rgba(0, 0, 0, 0.05)`}; color: ${e=>e.theme.colors.text}; }
      &:focus-visible { outline-offset: -3px; }
    }

    @media (max-width: 767.98px) { display: none; }
  }

  .theme-toggle svg {
    color: ${e=>e.theme.colors.textSecondary};
  }

  .search-button {
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: ${e=>e.theme.colors.textSecondary};

    &:hover {
      background: ${e=>e.theme.title===`dark`?`rgba(255, 255, 255, 0.12)`:`rgba(0, 0, 0, 0.06)`};
      color: ${e=>e.theme.colors.text};
    }
  }

  /* The first stop of the keyboard, unseen until then. */
  .skip {
    position: fixed;
    z-index: 2000;
    top: 0.6rem;
    left: 0.6rem;
    padding: 0.6rem 1.2rem;
    border-radius: 10px;
    background: ${e=>e.theme.colors.text};
    color: ${e=>e.theme.colors.panel};
    font-weight: 600;

    &:not(:focus) { transform: translateY(-200%); }
    &:hover { opacity: 1; }
  }

  /* Links inside a text are underlined, so they do not depend on colour. */
  main :is(.lead, .article, [role='status'], dd) > a, main .content li > a, main .columns li > a, main .certifications a { text-decoration: underline; text-underline-offset: 0.18em; text-decoration-thickness: 1px; }

  /* The visitor paused the animations in the footer. */
  html.still { scroll-behavior: auto; }
  .still *, .still *::before, .still *::after { animation: none !important; transition: none !important; }

  /* On paper everything is in its final state, with the colours of the bars and without the controls. */
  @media print {
    *, *::before, *::after { animation: none !important; transition: none !important; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
    body { background: #fff !important; }
    .skip, .theme-toggle, .search-button, .navbar-toggler, footer, form, .globe, .copy, .stop { display: none !important; }
    .navbar { position: static !important; }
    /* The light behind the name would print as a black box. */
    h1 span { background: none !important; -webkit-text-fill-color: currentColor !important; }
    h2, h3, .job-meta { break-after: avoid; }
    li, figure, .project, .job-meta, .media a { break-inside: avoid; }
    /* Browsers cut grids and hidden overflow between two sheets. */
    .bento { display: block !important; }
    .project { overflow: visible !important; margin-bottom: 1.5rem; }
    .project .project-preview { height: auto !important; max-height: 260px; }
    #me img { max-width: 260px; height: auto; }
    .row-band { overflow: visible !important; -webkit-mask-image: none !important; mask-image: none !important; }
    .row-band ul { flex: 1 1 auto !important; flex-wrap: wrap; }
  }

  /* Windows high contrast removes background colours, and here they carry information. */
  @media (forced-colors: active) {
    .shape, .track, .track > div, .logo, .chart rect, figcaption span::before { forced-color-adjust: none; }
  }

  [tabindex='-1']:focus { outline: none; }

  :focus-visible {
    outline: 3px solid ${e=>e.theme.colors.link};
    outline-offset: 3px;
  }

  /* Theme change: only the circular reveal moves, see App.tsx. */
  .theme-change *, .theme-change body {
    transition: none !important;
  }

  .theme-change::view-transition-old(root),
  .theme-change::view-transition-new(root) {
    animation: none;
    mix-blend-mode: normal;
  }

  .filtering .project {
    view-transition-name: var(--card);
  }

  ::view-transition-group(*) {
    animation-duration: 0.45s;
    animation-timing-function: cubic-bezier(0.2, 0, 0, 1);
  }

  .found {
    animation: found 2.4s ease !important;
  }

  @keyframes found {
    15%, 60% { box-shadow: 0 0 0 3px ${e=>e.theme.colors.accent}; }
  }

  @keyframes rise {
    from { opacity: 0; translate: 0 28px; }
  }

  @keyframes fill {
    from { transform: scaleX(0); }
  }

  @keyframes flow {
    to { stroke-dashoffset: -12; }
  }

  @keyframes turn {
    to { transform: rotate(360deg); }
  }

  @keyframes recede {
    to { opacity: 0.15; scale: 0.94; }
  }

  @media (prefers-reduced-motion: no-preference) {
    .page {
      animation: rise 0.5s cubic-bezier(0.05, 0.7, 0.1, 1);
    }

    @supports (animation-timeline: view()) {
      .reveal {
        animation: rise linear both;
        animation-timeline: view();
        animation-range: entry 0px entry 200px;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
`,py=`theme-choice`,my=()=>window.matchMedia(`(prefers-color-scheme: dark)`),hy=()=>{try{let e=localStorage.getItem(py);return e===`dark`||e===`light`?e:null}catch{return null}},gy={title:`light`,colors:{primary:`#000`,secondary:`#0071E3`,background:`#EEF1F5`,panel:`#FFFFFF`,surface:`#F6F8FA`,text:`#1D1D1F`,textSecondary:`#5D6470`,border:`#DDE2E9`,dots:`#C4CDD9`,accent:`#0071E3`,link:`#0062C4`}},_y={title:`dark`,colors:{primary:`#FFF`,secondary:`#0A84FF`,background:`#0E1116`,panel:`#171B22`,surface:`#1F242D`,text:`#F5F5F7`,textSecondary:`#A6AEBB`,border:`#323945`,dots:`#323945`,accent:`#0071E3`,link:`#4FA6FF`}},e2=()=>{let[e,t]=function(){let[e,t]=(0,g.useState)(hy),[n,r]=(0,g.useState)(()=>my().matches);return(0,g.useEffect)(()=>{let e=my(),t=()=>r(e.matches);return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]),[e||(n?`dark`:`light`),e=>{try{localStorage.setItem(py,e)}catch{}t(e)}]}(),[n,r]=(0,g.useState)(!1);return(0,g.useEffect)(()=>{let e=()=>r(!0),t=()=>r(!1);return window.addEventListener(`beforeprint`,e),window.addEventListener(`afterprint`,t),()=>{window.removeEventListener(`beforeprint`,e),window.removeEventListener(`afterprint`,t)}},[]),J.jsx(so,{theme:e===`dark`&&!n?_y:gy,children:J.jsxs(`div`,{className:`App`,children:[J.jsx(fy,{}),J.jsx(`a`,{className:`skip`,href:`#content`,onClick:e=>{e.preventDefault(),document.getElementById(`content`)?.focus()},children:`Skip to main content`}),J.jsx(`span`,{id:`new-tab`,hidden:!0,children:`Opens in a new tab`}),J.jsx(iy,{toggleTheme:()=>{let n=e===`dark`?`light`:`dark`,r=document.documentElement;r.classList.add(`theme-change`);let i=ch(()=>t(n));if(!i){r.classList.remove(`theme-change`);return}let a=[...document.querySelectorAll(`.theme-toggle`)].find(e=>e.getClientRects().length)?.getBoundingClientRect(),o=a?a.right-24:window.innerWidth,s=a?a.top+a.height/2:0,c=Math.hypot(Math.max(o,window.innerWidth-o),Math.max(s,window.innerHeight-s));i.ready.then(()=>{r.animate({clipPath:[`circle(0 at ${o}px ${s}px)`,`circle(${c}px at ${o}px ${s}px)`]},{duration:600,easing:`cubic-bezier(0.2, 0, 0, 1)`,pseudoElement:`::view-transition-new(root)`})}).catch(()=>void 0),i.finished.finally(()=>r.classList.remove(`theme-change`))}}),J.jsx(dy,{})]})})};window.location.hash.startsWith(`#/`)&&window.history.replaceState(null,``,window.location.hash.slice(1));var t2=document.getElementById(`root`);t2.classList.add(`ready`),_.default.render(J.jsx(ct,{children:J.jsx(e2,{})}),t2);