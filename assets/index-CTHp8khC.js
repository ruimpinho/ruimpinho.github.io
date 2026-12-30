var o=Object.create,c=Object.defineProperty,h=Object.getOwnPropertyDescriptor,F=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,t,n,r)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let i of F(t))!a.call(e,i)&&i!==n&&(r=h(t,i),c(e,i,{get:r&&r.get&&!r.configurable?r.get:()=>t[i],enumerable:!r||r.enumerable}));return e},t=(e,t,n)=>(n=e==null?{}:o(i(e)),s(t||!e||!e.__esModule||!a.call(e,`default`)?c(n,`default`,{value:e,enumerable:!0}):n,e));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var l=e(((e,t)=>{var n=Object.getOwnPropertySymbols,r=Object.prototype.hasOwnProperty,i=Object.prototype.propertyIsEnumerable;function a(e){if(e==null)throw TypeError(`Object.assign cannot be called with null or undefined`);return Object(e)}t.exports=function(){try{if(!Object.assign)return!1;var e=new String(`abc`);if(e[5]=`de`,Object.getOwnPropertyNames(e)[0]===`5`)return!1;for(var t={},n=0;n<10;n++)t[`_`+String.fromCharCode(n)]=n;if(Object.getOwnPropertyNames(t).map(function(e){return t[e]}).join(``)!==`0123456789`)return!1;var r={};return`abcdefghijklmnopqrst`.split(``).forEach(function(e){r[e]=e}),Object.keys(Object.assign({},r)).join(``)===`abcdefghijklmnopqrst`}catch{return!1}}()?Object.assign:function(e,t){for(var o,s=a(e),c,l=1;l<arguments.length;l++){for(var u in o=Object(arguments[l]))r.call(o,u)&&(s[u]=o[u]);if(n){c=n(o);for(var d=0;d<c.length;d++)i.call(o,c[d])&&(s[c[d]]=o[c[d]])}}return s}})),u=e((e=>{var t=l(),n=60103,r=60106;e.Fragment=60107,e.StrictMode=60108,e.Profiler=60114;var i=60109,a=60110,o=60112;e.Suspense=60113;var s=60115,c=60116;if(typeof Symbol==`function`&&Symbol.for){var u=Symbol.for;n=u(`react.element`),r=u(`react.portal`),e.Fragment=u(`react.fragment`),e.StrictMode=u(`react.strict_mode`),e.Profiler=u(`react.profiler`),i=u(`react.provider`),a=u(`react.context`),o=u(`react.forward_ref`),e.Suspense=u(`react.suspense`),s=u(`react.memo`),c=u(`react.lazy`)}var d=typeof Symbol==`function`&&Symbol.iterator;function f(e){for(var t=`https://reactjs.org/docs/error-decoder.html?invariant=`+e,n=1;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n]);return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}var p={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m={};function h(e,t,n){this.props=e,this.context=t,this.refs=m,this.updater=n||p}function g(){}h.prototype.isReactComponent={},h.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(f(85));this.updater.enqueueSetState(this,e,t,`setState`)},h.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)},g.prototype=h.prototype;function _(e,t,n){this.props=e,this.context=t,this.refs=m,this.updater=n||p}var v=_.prototype=new g;v.constructor=_,t(v,h.prototype),v.isPureReactComponent=!0;var y={current:null},b=Object.prototype.hasOwnProperty,x={key:!0,ref:!0,__self:!0,__source:!0};function S(e,t,r){var i,a={},o=null,s=null;if(t!=null)for(i in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(o=``+t.key),t)b.call(t,i)&&!x.hasOwnProperty(i)&&(a[i]=t[i]);var c=arguments.length-2;if(c===1)a.children=r;else if(1<c){for(var l=Array(c),u=0;u<c;u++)l[u]=arguments[u+2];a.children=l}if(e&&e.defaultProps)for(i in c=e.defaultProps)a[i]===void 0&&(a[i]=c[i]);return{$$typeof:n,type:e,key:o,ref:s,props:a,_owner:y.current}}function C(e){return typeof e==`object`&&!!e&&e.$$typeof===n}var w=/\/+/g;function T(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function E(e,t,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case n:case r:c=!0}}if(c)return c=e,o=o(c),e=a===``?`.`+T(c,0):a,Array.isArray(o)?(i=``,e!=null&&(i=e.replace(w,`$&/`)+`/`),E(o,t,i,``,function(e){return e})):o!=null&&(C(o)&&(o=function(e,t){return{$$typeof:n,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}(o,i+(!o.key||c&&c.key===o.key?``:(``+o.key).replace(w,`$&/`)+`/`)+e)),t.push(o)),1;if(c=0,a=a===``?`.`:a+`:`,Array.isArray(e))for(var l=0;l<e.length;l++){s=e[l];var u=a+T(s,l);c+=E(s,t,i,u,o)}else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=d&&e[d]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),l=0;!(s=e.next()).done;)s=s.value,u=a+T(s,l++),c+=E(s,t,i,u,o);else if(s===`object`)throw t=``+e,Error(f(31,t===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:t));return c}function D(e,t,n){if(e==null)return e;var r=[],i=0;return E(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function O(e){if(e._status===-1){var t=e._result;t=t(),e._status=0,e._result=t,t.then(function(t){e._status===0&&(t=t.default,e._status=1,e._result=t)},function(t){e._status===0&&(e._status=2,e._result=t)})}if(e._status===1)return e._result;throw e._result}var k={current:null};function A(){var e=k.current;if(e===null)throw Error(f(321));return e}var j={ReactCurrentDispatcher:k,ReactCurrentBatchConfig:{transition:0},ReactCurrentOwner:y,IsSomeRendererActing:{current:!1},assign:t};e.Children={map:D,forEach:function(e,t,n){D(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return D(e,function(){t++}),t},toArray:function(e){return D(e,function(e){return e})||[]},only:function(e){if(!C(e))throw Error(f(143));return e}},e.Component=h,e.PureComponent=_,e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=j,e.cloneElement=function(e,r,i){if(e==null)throw Error(f(267,e));var a=t({},e.props),o=e.key,s=e.ref,c=e._owner;if(r!=null){if(r.ref!==void 0&&(s=r.ref,c=y.current),r.key!==void 0&&(o=``+r.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(u in r)b.call(r,u)&&!x.hasOwnProperty(u)&&(a[u]=r[u]===void 0&&l!==void 0?l[u]:r[u])}var u=arguments.length-2;if(u===1)a.children=i;else if(1<u){l=Array(u);for(var d=0;d<u;d++)l[d]=arguments[d+2];a.children=l}return{$$typeof:n,type:e.type,key:o,ref:s,props:a,_owner:c}},e.createContext=function(e,t){return t===void 0&&(t=null),e={$$typeof:a,_calculateChangedBits:t,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider={$$typeof:i,_context:e},e.Consumer=e},e.createElement=S,e.createFactory=function(e){var t=S.bind(null,e);return t.type=e,t},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:o,render:e}},e.isValidElement=C,e.lazy=function(e){return{$$typeof:c,_payload:{_status:-1,_result:e},_init:O}},e.memo=function(e,t){return{$$typeof:s,type:e,compare:t===void 0?null:t}},e.useCallback=function(e,t){return A().useCallback(e,t)},e.useContext=function(e,t){return A().useContext(e,t)},e.useDebugValue=function(){},e.useEffect=function(e,t){return A().useEffect(e,t)},e.useImperativeHandle=function(e,t,n){return A().useImperativeHandle(e,t,n)},e.useLayoutEffect=function(e,t){return A().useLayoutEffect(e,t)},e.useMemo=function(e,t){return A().useMemo(e,t)},e.useReducer=function(e,t,n){return A().useReducer(e,t,n)},e.useRef=function(e){return A().useRef(e)},e.useState=function(e){return A().useState(e)},e.version=`17.0.2`})),d=e(((e,t)=>{t.exports=u()})),f=e((e=>{var t,n,r,i;if(typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}if(typeof window>`u`||typeof MessageChannel!=`function`){var c=null,l=null,u=function(){if(c!==null)try{var t=e.unstable_now();c(!0,t),c=null}catch(e){throw setTimeout(u,0),e}};t=function(e){c===null?(c=e,setTimeout(u,0)):setTimeout(t,0,e)},n=function(e,t){l=setTimeout(e,t)},r=function(){clearTimeout(l)},e.unstable_shouldYield=function(){return!1},i=e.unstable_forceFrameRate=function(){}}else{var d=window.setTimeout,f=window.clearTimeout;if(typeof console<`u`){var p=window.cancelAnimationFrame;typeof window.requestAnimationFrame!=`function`&&console.error(`This browser doesn't support requestAnimationFrame. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills`),typeof p!=`function`&&console.error(`This browser doesn't support cancelAnimationFrame. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills`)}var m=!1,h=null,g=-1,_=5,v=0;e.unstable_shouldYield=function(){return e.unstable_now()>=v},i=function(){},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):_=0<e?Math.floor(1e3/e):5};var y=new MessageChannel,b=y.port2;y.port1.onmessage=function(){if(h!==null){var t=e.unstable_now();v=t+_;try{h(!0,t)?b.postMessage(null):(m=!1,h=null)}catch(e){throw b.postMessage(null),e}}else m=!1},t=function(e){h=e,m||(m=!0,b.postMessage(null))},n=function(t,n){g=d(function(){t(e.unstable_now())},n)},r=function(){f(g),g=-1}}function x(e,t){var n=e.length;for(e.push(t);;){var r=n-1>>>1,i=e[r];if(i!==void 0&&0<w(i,t))e[r]=t,e[n]=i,n=r;else break}}function S(e){return(e=e[0])===void 0?null:e}function C(e){var t=e[0];if(t!==void 0){var n=e.pop();if(n!==t){e[0]=n;for(var r=0,i=e.length;r<i;){var a=2*(r+1)-1,o=e[a],s=a+1,c=e[s];if(o!==void 0&&0>w(o,n))c!==void 0&&0>w(c,o)?(e[r]=c,e[s]=n,r=s):(e[r]=o,e[a]=n,r=a);else if(c!==void 0&&0>w(c,n))e[r]=c,e[s]=n,r=s;else break}}return t}return null}function w(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}var T=[],E=[],D=1,O=null,k=3,A=!1,j=!1,ee=!1;function M(e){for(var t=S(E);t!==null;){if(t.callback===null)C(E);else if(t.startTime<=e)C(E),t.sortIndex=t.expirationTime,x(T,t);else break;t=S(E)}}function N(e){if(ee=!1,M(e),!j){if(S(T)!==null)j=!0,t(te);else{var r=S(E);r!==null&&n(N,r.startTime-e)}}}function te(t,i){j=!1,ee&&(ee=!1,r()),A=!0;var a=k;try{for(M(i),O=S(T);O!==null&&(!(O.expirationTime>i)||t&&!e.unstable_shouldYield());){var o=O.callback;if(typeof o==`function`){O.callback=null,k=O.priorityLevel;var s=o(O.expirationTime<=i);i=e.unstable_now(),typeof s==`function`?O.callback=s:O===S(T)&&C(T),M(i)}else C(T);O=S(T)}if(O!==null)var c=!0;else{var l=S(E);l!==null&&n(N,l.startTime-i),c=!1}return c}finally{O=null,k=a,A=!1}}var ne=i;e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_continueExecution=function(){j||A||(j=!0,t(te))},e.unstable_getCurrentPriorityLevel=function(){return k},e.unstable_getFirstCallbackNode=function(){return S(T)},e.unstable_next=function(e){switch(k){case 1:case 2:case 3:var t=3;break;default:t=k}var n=k;k=t;try{return e()}finally{k=n}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=ne,e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=k;k=e;try{return t()}finally{k=n}},e.unstable_scheduleCallback=function(i,a,o){var s=e.unstable_now();switch(typeof o==`object`&&o?(o=o.delay,o=typeof o==`number`&&0<o?s+o:s):o=s,i){case 1:var c=-1;break;case 2:c=250;break;case 5:c=0x3fffffff;break;case 4:c=1e4;break;default:c=5e3}return c=o+c,i={id:D++,callback:a,priorityLevel:i,startTime:o,expirationTime:c,sortIndex:-1},o>s?(i.sortIndex=o,x(E,i),S(T)===null&&i===S(E)&&(ee?r():ee=!0,n(N,o-s))):(i.sortIndex=c,x(T,i),j||A||(j=!0,t(te))),i},e.unstable_wrapCallback=function(e){var t=k;return function(){var n=k;k=t;try{return e.apply(this,arguments)}finally{k=n}}}})),p=e(((e,t)=>{t.exports=f()})),m=e((e=>{var t=d(),n=l(),r=p();function i(e){for(var t=`https://reactjs.org/docs/error-decoder.html?invariant=`+e,n=1;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n]);return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}if(!t)throw Error(i(227));var a=new Set,o={};function s(e,t){c(e,t),c(e+`Capture`,t)}function c(e,t){for(o[e]=t,e=0;e<t.length;e++)a.add(t[e])}var u=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m=Object.prototype.hasOwnProperty,h={},g={};function _(e,t,n,r,i,a,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=o}var v={};`children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style`.split(` `).forEach(function(e){v[e]=new _(e,0,!1,e,null,!1,!1)}),[[`acceptCharset`,`accept-charset`],[`className`,`class`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`]].forEach(function(e){var t=e[0];v[t]=new _(t,1,!1,e[1],null,!1,!1)}),[`contentEditable`,`draggable`,`spellCheck`,`value`].forEach(function(e){v[e]=new _(e,2,!1,e.toLowerCase(),null,!1,!1)}),[`autoReverse`,`externalResourcesRequired`,`focusable`,`preserveAlpha`].forEach(function(e){v[e]=new _(e,2,!1,e,null,!1,!1)}),`allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope`.split(` `).forEach(function(e){v[e]=new _(e,3,!1,e.toLowerCase(),null,!1,!1)}),[`checked`,`multiple`,`muted`,`selected`].forEach(function(e){v[e]=new _(e,3,!0,e,null,!1,!1)}),[`capture`,`download`].forEach(function(e){v[e]=new _(e,4,!1,e,null,!1,!1)}),[`cols`,`rows`,`size`,`span`].forEach(function(e){v[e]=new _(e,6,!1,e,null,!1,!1)}),[`rowSpan`,`start`].forEach(function(e){v[e]=new _(e,5,!1,e.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function b(e){return e[1].toUpperCase()}`accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height`.split(` `).forEach(function(e){var t=e.replace(y,b);v[t]=new _(t,1,!1,e,null,!1,!1)}),`xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type`.split(` `).forEach(function(e){var t=e.replace(y,b);v[t]=new _(t,1,!1,e,`http://www.w3.org/1999/xlink`,!1,!1)}),[`xml:base`,`xml:lang`,`xml:space`].forEach(function(e){var t=e.replace(y,b);v[t]=new _(t,1,!1,e,`http://www.w3.org/XML/1998/namespace`,!1,!1)}),[`tabIndex`,`crossOrigin`].forEach(function(e){v[e]=new _(e,1,!1,e.toLowerCase(),null,!1,!1)}),v.xlinkHref=new _(`xlinkHref`,1,!1,`xlink:href`,`http://www.w3.org/1999/xlink`,!0,!1),[`src`,`href`,`action`,`formAction`].forEach(function(e){v[e]=new _(e,1,!1,e.toLowerCase(),null,!0,!0)});function x(e,t,n,r){var i,a=v.hasOwnProperty(t)?v[t]:null;(a===null?!r&&!(!(2<t.length)||t[0]!==`o`&&t[0]!==`O`||t[1]!==`n`&&t[1]!==`N`):a.type===0)||(function(e,t,n,r){if(t==null||function(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case`function`:case`symbol`:return!0;case`boolean`:return r?!1:n===null?(e=e.toLowerCase().slice(0,5))!==`data-`&&e!==`aria-`:!n.acceptsBooleans;default:return!1}}(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return!1===t;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}(t,n,a,r)&&(n=null),r||a===null?(i=t,(m.call(g,i)||!m.call(h,i)&&(f.test(i)?g[i]=!0:(h[i]=!0,0)))&&(n===null?e.removeAttribute(t):e.setAttribute(t,``+n))):a.mustUseProperty?e[a.propertyName]=n===null?a.type!==3&&``:n:(t=a.attributeName,r=a.attributeNamespace,n===null?e.removeAttribute(t):(a=a.type,n=a===3||a===4&&!0===n?``:``+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var S=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,C=60103,w=60106,T=60107,E=60108,D=60114,O=60109,k=60110,A=60112,j=60113,ee=60120,M=60115,N=60116,te=60121,ne=60128,P=60129,F=60130,re=60131;if(typeof Symbol==`function`&&Symbol.for){var I=Symbol.for;C=I(`react.element`),w=I(`react.portal`),T=I(`react.fragment`),E=I(`react.strict_mode`),D=I(`react.profiler`),O=I(`react.provider`),k=I(`react.context`),A=I(`react.forward_ref`),j=I(`react.suspense`),ee=I(`react.suspense_list`),M=I(`react.memo`),N=I(`react.lazy`),te=I(`react.block`),I(`react.scope`),ne=I(`react.opaque.id`),P=I(`react.debug_trace_mode`),F=I(`react.offscreen`),re=I(`react.legacy_hidden`)}var L=typeof Symbol==`function`&&Symbol.iterator;function R(e){return typeof e!=`object`||!e?null:typeof(e=L&&e[L]||e[`@@iterator`])==`function`?e:null}var ie;function ae(e){if(ie===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ie=t&&t[1]||``}return`
`+ie+e}var oe=!1;function se(e,t){if(!e||oe)return``;oe=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t){if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(t,[])}catch(e){var r=e}Reflect.construct(e,[],t)}else{try{t.call()}catch(e){r=e}e.call(t.prototype)}}else{try{throw Error()}catch(e){r=e}e()}}catch(e){if(e&&r&&typeof e.stack==`string`){for(var i=e.stack.split(`
`),a=r.stack.split(`
`),o=i.length-1,s=a.length-1;1<=o&&0<=s&&i[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(i[o]!==a[s]){if(o!==1||s!==1)do if(o--,s--,0>s||i[o]!==a[s])return`
`+i[o].replace(` at new `,` at `);while(1<=o&&0<=s);break}}}finally{oe=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:``)?ae(e):``}function ce(e){switch(e.tag){case 5:return ae(e.type);case 16:return ae(`Lazy`);case 13:return ae(`Suspense`);case 19:return ae(`SuspenseList`);case 0:case 2:case 15:return e=se(e.type,!1);case 11:return e=se(e.type.render,!1);case 22:return e=se(e.type._render,!1);case 1:return e=se(e.type,!0);default:return``}}function le(e){if(e==null)return null;if(typeof e==`function`)return e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case T:return`Fragment`;case w:return`Portal`;case D:return`Profiler`;case E:return`StrictMode`;case j:return`Suspense`;case ee:return`SuspenseList`}if(typeof e==`object`)switch(e.$$typeof){case k:return(e.displayName||`Context`)+`.Consumer`;case O:return(e._context.displayName||`Context`)+`.Provider`;case A:var t=e.render;return t=t.displayName||t.name||``,e.displayName||(t===``?`ForwardRef`:`ForwardRef(`+t+`)`);case M:return le(e.type);case te:return le(e._render);case N:t=e._payload,e=e._init;try{return le(e(t))}catch{}}return null}function ue(e){switch(typeof e){case`boolean`:case`number`:case`object`:case`string`:case`undefined`:return e;default:return``}}function de(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function fe(e){e._valueTracker||=function(e){var t=de(e)?`checked`:`value`,n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=``+e[t];if(!e.hasOwnProperty(t)&&n!==void 0&&typeof n.get==`function`&&typeof n.set==`function`){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){r=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e)}function pe(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=de(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}function me(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function he(e,t){return n({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t.checked??e._wrapperState.initialChecked})}function ge(e,t){var n=t.defaultValue==null?``:t.defaultValue,r=t.checked==null?t.defaultChecked:t.checked;n=ue(t.value==null?n:t.value),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type===`checkbox`||t.type===`radio`?t.checked!=null:t.value!=null}}function _e(e,t){(t=t.checked)!=null&&x(e,`checked`,t,!1)}function et(e,t){_e(e,t);var n=ue(t.value),r=t.type;if(n!=null)r===`number`?(n===0&&e.value===``||e.value!=n)&&(e.value=``+n):e.value!==``+n&&(e.value=``+n);else if(r===`submit`||r===`reset`){e.removeAttribute(`value`);return}t.hasOwnProperty(`value`)?nt(e,t.type,n):t.hasOwnProperty(`defaultValue`)&&nt(e,t.type,ue(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function tt(e,t,n){if(t.hasOwnProperty(`value`)||t.hasOwnProperty(`defaultValue`)){var r=t.type;if(!(r!==`submit`&&r!==`reset`||t.value!==void 0&&t.value!==null))return;t=``+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}(n=e.name)!==``&&(e.name=``),e.defaultChecked=!!e._wrapperState.initialChecked,n!==``&&(e.name=n)}function nt(e,t,n){(t!==`number`||me(e.ownerDocument)!==e)&&(n==null?e.defaultValue=``+e._wrapperState.initialValue:e.defaultValue!==``+n&&(e.defaultValue=``+n))}function rt(e,r){return e=n({children:void 0},r),(r=function(e){var n=``;return t.Children.forEach(e,function(e){e!=null&&(n+=e)}),n}(r.children))&&(e.children=r),e}function it(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ue(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function at(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(i(91));return n({},t,{value:void 0,defaultValue:void 0,children:``+e._wrapperState.initialValue})}function ot(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(i(92));if(Array.isArray(n)){if(!(1>=n.length))throw Error(i(93));n=n[0]}t=n}n=t??=``}e._wrapperState={initialValue:ue(n)}}function st(e,t){var n=ue(t.value),r=ue(t.defaultValue);n!=null&&((n=``+n)!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=``+r)}function ct(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==``&&t!==null&&(e.value=t)}var lt={html:`http://www.w3.org/1999/xhtml`,mathml:`http://www.w3.org/1998/Math/MathML`,svg:`http://www.w3.org/2000/svg`};function ut(e){switch(e){case`svg`:return`http://www.w3.org/2000/svg`;case`math`:return`http://www.w3.org/1998/Math/MathML`;default:return`http://www.w3.org/1999/xhtml`}}function dt(e,t){return e==null||e===`http://www.w3.org/1999/xhtml`?ut(t):e===`http://www.w3.org/2000/svg`&&t===`foreignObject`?`http://www.w3.org/1999/xhtml`:e}var ft,pt=function(e){return typeof MSApp<`u`&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!==lt.svg||`innerHTML`in e)e.innerHTML=t;else{for(ft||=document.createElement(`div`),ft.innerHTML=`<svg>`+t.valueOf().toString()+`</svg>`,t=ft.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function mt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ht={animationIterationCount:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},gt=[`Webkit`,`ms`,`Moz`,`O`];Object.keys(ht).forEach(function(e){gt.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ht[t]=ht[e]})});function _t(e,t,n){return t==null||typeof t==`boolean`||t===``?``:n||typeof t!=`number`||t===0||ht.hasOwnProperty(e)&&ht[e]?(``+t).trim():t+`px`}function en(e,t){for(var n in e=e.style,t)if(t.hasOwnProperty(n)){var r=n.indexOf(`--`)===0,i=_t(n,t[n],r);n===`float`&&(n=`cssFloat`),r?e.setProperty(n,i):e[n]=i}}var tn=n({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function nn(e,t){if(t){if(tn[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(i(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(i(60));if(!(typeof t.dangerouslySetInnerHTML==`object`&&`__html`in t.dangerouslySetInnerHTML))throw Error(i(61))}if(t.style!=null&&typeof t.style!=`object`)throw Error(i(62))}}function rn(e,t){if(e.indexOf(`-`)===-1)return typeof t.is==`string`;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}function an(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var on=null,sn=null,cn=null;function ln(e){if(e=uf(e)){if(typeof on!=`function`)throw Error(i(280));var t=e.stateNode;t&&(t=ff(t),on(e.stateNode,e.type,t))}}function un(e,t){return e(t)}function dn(e,t,n,r,i){return e(t,n,r,i)}function fn(){}var pn=un,mn=!1,hn=!1;function gn(){(sn!==null||cn!==null)&&(fn(),function(){if(sn){var e=sn,t=cn;if(cn=sn=null,ln(e),t)for(e=0;e<t.length;e++)ln(t[e])}}())}function _n(e,t){var n=e.stateNode;if(n===null)return null;var r=ff(n);if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var er=!1;if(u)try{var tr={};Object.defineProperty(tr,"passive",{get:function(){er=!0}}),window.addEventListener(`test`,tr,tr),window.removeEventListener(`test`,tr,tr)}catch{er=!1}function nr(e,t,n,r,i,a,o,s,c){var l=Array.prototype.slice.call(arguments,3);try{t.apply(n,l)}catch(e){this.onError(e)}}var rr=!1,ir=null,ar=!1,or=null,sr={onError:function(e){rr=!0,ir=e}};function cr(e,t,n,r,i,a,o,s,c){rr=!1,ir=null,nr.apply(sr,arguments)}function lr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do(t=e).flags&1026&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function ur(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function dr(e){if(lr(e)!==e)throw Error(i(188))}function fr(e){if(!(e=function(e){var t=e.alternate;if(!t){if((t=lr(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if((r=a.return)!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return dr(a),e;if(o===r)return dr(a),t;o=o.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=o;else{for(var s=!1,c=a.child;c;){if(c===n){s=!0,n=a,r=o;break}if(c===r){s=!0,r=a,n=o;break}c=c.sibling}if(!s){for(c=o.child;c;){if(c===n){s=!0,n=o,r=a;break}if(c===r){s=!0,r=o,n=a;break}c=c.sibling}if(!s)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}(e)))return null;for(var t=e;;){if(t.tag===5||t.tag===6)return t;if(t.child)t.child.return=t,t=t.child;else{if(t===e)break;for(;!t.sibling;){if(!t.return||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}}return null}function pr(e,t){for(var n=e.alternate;t!==null;){if(t===e||t===n)return!0;t=t.return}return!1}var mr,hr,gr,_r,ei=!1,ti=[],ni=null,ri=null,ii=null,ai=new Map,oi=new Map,si=[],ci=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit`.split(` `);function li(e,t,n,r,i){return{blockedOn:e,domEventName:t,eventSystemFlags:n|16,nativeEvent:i,targetContainers:[r]}}function ui(e,t){switch(e){case`focusin`:case`focusout`:ni=null;break;case`dragenter`:case`dragleave`:ri=null;break;case`mouseover`:case`mouseout`:ii=null;break;case`pointerover`:case`pointerout`:ai.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:oi.delete(t.pointerId)}}function di(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e=li(t,n,r,i,a),t!==null&&(t=uf(t))!==null&&hr(t)):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i)),e}function fi(e){var t=lf(e.target);if(t!==null){var n=lr(t);if(n!==null){if((t=n.tag)===13){if((t=ur(n))!==null){e.blockedOn=t,_r(e.lanePriority,function(){r.unstable_runWithPriority(e.priority,function(){gr(n)})});return}}else if(t===3&&n.stateNode.hydrate){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function pi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=fo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n!==null)return(t=uf(n))!==null&&hr(t),e.blockedOn=n,!1;t.shift()}return!0}function mi(e,t,n){pi(e)&&n.delete(t)}function hi(){for(ei=!1;0<ti.length;){var e=ti[0];if(e.blockedOn!==null){(e=uf(e.blockedOn))!==null&&mr(e);break}for(var t=e.targetContainers;0<t.length;){var n=fo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n!==null){e.blockedOn=n;break}t.shift()}e.blockedOn===null&&ti.shift()}ni!==null&&pi(ni)&&(ni=null),ri!==null&&pi(ri)&&(ri=null),ii!==null&&pi(ii)&&(ii=null),ai.forEach(mi),oi.forEach(mi)}function gi(e,t){e.blockedOn===t&&(e.blockedOn=null,ei||(ei=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,hi)))}function _i(e){function t(t){return gi(t,e)}if(0<ti.length){gi(ti[0],e);for(var n=1;n<ti.length;n++){var r=ti[n];r.blockedOn===e&&(r.blockedOn=null)}}for(ni!==null&&gi(ni,e),ri!==null&&gi(ri,e),ii!==null&&gi(ii,e),ai.forEach(t),oi.forEach(t),n=0;n<si.length;n++)(r=si[n]).blockedOn===e&&(r.blockedOn=null);for(;0<si.length&&(n=si[0]).blockedOn===null;)fi(n),n.blockedOn===null&&si.shift()}function ea(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ta={animationend:ea(`Animation`,`AnimationEnd`),animationiteration:ea(`Animation`,`AnimationIteration`),animationstart:ea(`Animation`,`AnimationStart`),transitionend:ea(`Transition`,`TransitionEnd`)},na={},ra={};u&&(ra=document.createElement(`div`).style,`AnimationEvent`in window||(delete ta.animationend.animation,delete ta.animationiteration.animation,delete ta.animationstart.animation),`TransitionEvent`in window||delete ta.transitionend.transition);function ia(e){if(na[e])return na[e];if(!ta[e])return e;var t=ta[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ra)return na[e]=t[n];return e}var aa=ia(`animationend`),oa=ia(`animationiteration`),sa=ia(`animationstart`),ca=ia(`transitionend`),la=new Map,ua=new Map,da=[`abort`,`abort`,aa,`animationEnd`,oa,`animationIteration`,sa,`animationStart`,`canplay`,`canPlay`,`canplaythrough`,`canPlayThrough`,`durationchange`,`durationChange`,`emptied`,`emptied`,`encrypted`,`encrypted`,`ended`,`ended`,`error`,`error`,`gotpointercapture`,`gotPointerCapture`,`load`,`load`,`loadeddata`,`loadedData`,`loadedmetadata`,`loadedMetadata`,`loadstart`,`loadStart`,`lostpointercapture`,`lostPointerCapture`,`playing`,`playing`,`progress`,`progress`,`seeking`,`seeking`,`stalled`,`stalled`,`suspend`,`suspend`,`timeupdate`,`timeUpdate`,ca,`transitionEnd`,`waiting`,`waiting`];function fa(e,t){for(var n=0;n<e.length;n+=2){var r=e[n],i=e[n+1];i=`on`+(i[0].toUpperCase()+i.slice(1)),ua.set(r,t),la.set(r,i),s(i,[r])}}(0,r.unstable_now)();var z=8;function pa(e){if(1&e)return z=15,1;if(2&e)return z=14,2;if(4&e)return z=13,4;var t=24&e;return t===0?e&32?(z=11,32):(t=192&e)==0?e&256?(z=9,256):(t=3584&e)==0?e&4096?(z=7,4096):(t=4186112&e)==0?(t=62914560&e)==0?e&67108864?(z=4,67108864):e&0x8000000?(z=3,0x8000000):(t=805306368&e)==0?0x40000000&e?(z=1,0x40000000):(z=8,e):(z=2,t):(z=5,t):(z=6,t):(z=8,t):(z=10,t):(z=12,t)}function ma(e,t){var n=e.pendingLanes;if(n===0)return z=0;var r=0,i=0,a=e.expiredLanes,o=e.suspendedLanes,s=e.pingedLanes;if(a!==0)r=a,i=z=15;else if((a=n&0x7ffffff)!=0){var c=a&~o;c===0?(s&=a)!==0&&(r=pa(s),i=z):(r=pa(c),i=z)}else(a=n&~o)===0?s!==0&&(r=pa(s),i=z):(r=pa(a),i=z);if(r===0)return 0;if(r=31-no(r),r=n&((0>r?0:1<<r)<<1)-1,t!==0&&t!==r&&(t&o)===0){if(pa(t),i<=z)return t;z=i}if((t=e.entangledLanes)!==0)for(e=e.entanglements,t&=r;0<t;)n=31-no(t),i=1<<n,r|=e[n],t&=~i;return r}function ha(e){return(e=e.pendingLanes&-0x40000001)==0?e&0x40000000?0x40000000:0:e}function ga(e,t){switch(e){case 15:return 1;case 14:return 2;case 12:return(e=_a(24&~t))===0?ga(10,t):e;case 10:return(e=_a(192&~t))===0?ga(8,t):e;case 8:return(e=_a(3584&~t))===0&&(e=_a(4186112&~t))===0&&(e=512),e;case 2:return(t=_a(805306368&~t))===0&&(t=268435456),t}throw Error(i(358,e))}function _a(e){return e&-e}function eo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function to(e,t,n){e.pendingLanes|=t;var r=t-1;e.suspendedLanes&=r,e.pingedLanes&=r,e=e.eventTimes,t=31-no(t),e[t]=n}var no=Math.clz32?Math.clz32:function(e){return e===0?32:31-(ro(e)/io|0)|0},ro=Math.log,io=Math.LN2,ao=r.unstable_UserBlockingPriority,oo=r.unstable_runWithPriority,so=!0;function co(e,t,n,r){mn||fn();var i=uo,a=mn;mn=!0;try{dn(i,e,t,n,r)}finally{(mn=a)||gn()}}function lo(e,t,n,r){oo(ao,uo.bind(null,e,t,n,r))}function uo(e,t,n,r){if(so){var i;if((i=!(t&4))&&0<ti.length&&-1<ci.indexOf(e))e=li(null,e,t,n,r),ti.push(e);else{var a=fo(e,t,n,r);if(a===null)i&&ui(e,r);else{if(i){if(-1<ci.indexOf(e)){e=li(a,e,t,n,r),ti.push(e);return}if(function(e,t,n,r,i){switch(t){case`focusin`:return ni=di(ni,e,t,n,r,i),!0;case`dragenter`:return ri=di(ri,e,t,n,r,i),!0;case`mouseover`:return ii=di(ii,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return ai.set(a,di(ai.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,oi.set(a,di(oi.get(a)||null,e,t,n,r,i)),!0}return!1}(a,e,t,n,r))return;ui(e,r)}ad(e,t,r,null,n)}}}}function fo(e,t,n,r){var i=an(r);if((i=lf(i))!==null){var a=lr(i);if(a===null)i=null;else{var o=a.tag;if(o===13){if((i=ur(a))!==null)return i;i=null}else if(o===3){if(a.stateNode.hydrate)return a.tag===3?a.stateNode.containerInfo:null;i=null}else a!==i&&(i=null)}}return ad(e,t,r,i,n),null}var B=null,po=null,mo=null;function ho(){if(mo)return mo;var e,t=po,n=t.length,r,i=`value`in B?B.value:B.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return mo=i.slice(e,1<r?1-r:void 0)}function go(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function _o(){return!0}function es(){return!1}function V(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?_o:es,this.isPropagationStopped=es,this}return n(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=_o)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=_o)},persist:function(){},isPersistent:_o}),t}var ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ns=V(ts),rs=n({},ts,{view:0,detail:0}),is=V(rs),as,os,ss,cs=n({},rs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==ss&&(ss&&e.type===`mousemove`?(as=e.screenX-ss.screenX,os=e.screenY-ss.screenY):os=as=0,ss=e),as)},movementY:function(e){return`movementY`in e?e.movementY:os}}),ls=V(cs),us=V(n({},cs,{dataTransfer:0})),ds=V(n({},rs,{relatedTarget:0})),fs=V(n({},ts,{animationName:0,elapsedTime:0,pseudoElement:0})),ps=V(n({},ts,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ms=V(n({},ts,{data:0})),hs={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},gs={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},_s={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ec(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=_s[e])?!!t[e]:!1}function tc(){return ec}var nc=V(n({},rs,{key:function(e){if(e.key){var t=hs[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=go(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?gs[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tc,charCode:function(e){return e.type===`keypress`?go(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?go(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),rc=V(n({},cs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),ic=V(n({},rs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tc})),ac=V(n({},ts,{propertyName:0,elapsedTime:0,pseudoElement:0})),oc=V(n({},cs,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),sc=[9,13,27,32],cc=u&&`CompositionEvent`in window,lc=null;u&&`documentMode`in document&&(lc=document.documentMode);var uc=u&&`TextEvent`in window&&!lc,dc=u&&(!cc||lc&&8<lc&&11>=lc),fc=` `,pc=!1;function mc(e,t){switch(e){case`keyup`:return sc.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function hc(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var gc=!1,_c={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function el(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!_c[e.type]:t===`textarea`}function tl(e,t,n,r){(function(e){sn?cn?cn.push(e):cn=[e]:sn=e})(r),t=sd(t,`onChange`),0<t.length&&(n=new ns(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var nl=null,rl=null;function il(e){ed(e,0)}function al(e){if(pe(df(e)))return e}function ol(e,t){if(e===`change`)return t}var sl=!1;if(u){var cl;if(u){var ll=`oninput`in document;if(!ll){var ul=document.createElement(`div`);ul.setAttribute(`oninput`,`return;`),ll=typeof ul.oninput==`function`}cl=ll}else cl=!1;sl=cl&&(!document.documentMode||9<document.documentMode)}function dl(){nl&&(nl.detachEvent(`onpropertychange`,fl),rl=nl=null)}function fl(e){if(e.propertyName===`value`&&al(rl)){var t=[];if(tl(t,rl,e,an(e)),e=il,mn)e(t);else{mn=!0;try{un(e,t)}finally{mn=!1,gn()}}}}function pl(e,t,n){e===`focusin`?(dl(),nl=t,rl=n,nl.attachEvent(`onpropertychange`,fl)):e===`focusout`&&dl()}function ml(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return al(rl)}function hl(e,t){if(e===`click`)return al(t)}function gl(e,t){if(e===`input`||e===`change`)return al(t)}var _l=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t},eu=Object.prototype.hasOwnProperty;function tu(e,t){if(_l(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++)if(!eu.call(t,n[r])||!_l(e[n[r]],t[n[r]]))return!1;return!0}function nu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ru(e,t){var n=nu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=nu(n)}}function iu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?iu(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function au(){for(var e=window,t=me();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=me(e.document)}return t}function ou(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var su=u&&`documentMode`in document&&11>=document.documentMode,cu=null,lu=null,uu=null,du=!1;function fu(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;du||cu==null||cu!==me(r)||(r=cu,`selectionStart`in r&&ou(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),uu&&tu(uu,r)||(uu=r,r=sd(lu,`onSelect`),0<r.length&&(t=new ns(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=cu)))}fa(`cancel cancel click click close close contextmenu contextMenu copy copy cut cut auxclick auxClick dblclick doubleClick dragend dragEnd dragstart dragStart drop drop focusin focus focusout blur input input invalid invalid keydown keyDown keypress keyPress keyup keyUp mousedown mouseDown mouseup mouseUp paste paste pause pause play play pointercancel pointerCancel pointerdown pointerDown pointerup pointerUp ratechange rateChange reset reset seeked seeked submit submit touchcancel touchCancel touchend touchEnd touchstart touchStart volumechange volumeChange`.split(` `),0),fa(`drag drag dragenter dragEnter dragexit dragExit dragleave dragLeave dragover dragOver mousemove mouseMove mouseout mouseOut mouseover mouseOver pointermove pointerMove pointerout pointerOut pointerover pointerOver scroll scroll toggle toggle touchmove touchMove wheel wheel`.split(` `),1),fa(da,2);for(var pu=`change selectionchange textInput compositionstart compositionend compositionupdate`.split(` `),mu=0;mu<pu.length;mu++)ua.set(pu[mu],0);c(`onMouseEnter`,[`mouseout`,`mouseover`]),c(`onMouseLeave`,[`mouseout`,`mouseover`]),c(`onPointerEnter`,[`pointerout`,`pointerover`]),c(`onPointerLeave`,[`pointerout`,`pointerover`]),s(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),s(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),s(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),s(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),s(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),s(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var hu=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),gu=new Set(`cancel close invalid load scroll toggle`.split(` `).concat(hu));function _u(e,t,n){var r=e.type||`unknown-event`;e.currentTarget=n,function(e,t,n,r,a,o,s,c,l){if(cr.apply(this,arguments),rr){if(rr){var u=ir;rr=!1,ir=null}else throw Error(i(198));ar||(ar=!0,or=u)}}(r,t,void 0,e),e.currentTarget=null}function ed(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;_u(i,s,l),a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;_u(i,s,l),a=c}}}if(ar)throw e=or,ar=!1,or=null,e}function H(e,t){var n=pf(t),r=e+`__bubble`;n.has(r)||(id(t,e,2,!1),n.add(r))}var td=`_reactListening`+Math.random().toString(36).slice(2);function nd(e){e[td]||(e[td]=!0,a.forEach(function(t){gu.has(t)||rd(t,!1,e,null),rd(t,!0,e,null)}))}function rd(e,t,n,r){var i=4<arguments.length&&arguments[4]!==void 0?arguments[4]:0,a=n;if(e===`selectionchange`&&n.nodeType!==9&&(a=n.ownerDocument),r!==null&&!t&&gu.has(e)){if(e!==`scroll`)return;i|=2,a=r}var o=pf(a),s=e+`__`+(t?`capture`:`bubble`);o.has(s)||(t&&(i|=4),id(a,e,i,t),o.add(s))}function id(e,t,n,r){var i=ua.get(t);switch(i===void 0?2:i){case 0:i=co;break;case 1:i=lo;break;default:i=uo}n=i.bind(null,t,n,e),i=void 0,!er||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function ad(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&((c=o.stateNode.containerInfo)===i||c.nodeType===8&&c.parentNode===i))return;o=o.return}for(;s!==null;){if((o=lf(s))===null)return;if((c=o.tag)===5||c===6){r=a=o;continue e}s=s.parentNode}}r=r.return}(function(e,t,n){if(hn)return e(t,n);hn=!0;try{return pn(e,t,n)}finally{hn=!1,gn()}})(function(){var r=a,i=an(n),o=[];e:{var s=la.get(e);if(s!==void 0){var c=ns,l=e;switch(e){case`keypress`:if(go(n)===0)break e;case`keydown`:case`keyup`:c=nc;break;case`focusin`:l=`focus`,c=ds;break;case`focusout`:l=`blur`,c=ds;break;case`beforeblur`:case`afterblur`:c=ds;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=ls;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=us;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=ic;break;case aa:case oa:case sa:c=fs;break;case ca:c=ac;break;case`scroll`:c=is;break;case`wheel`:c=oc;break;case`copy`:case`cut`:case`paste`:c=ps;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=rc}var u=!!(t&4),d=!u&&e===`scroll`,f=u?s===null?null:s+`Capture`:s;u=[];for(var p=r,m;p!==null;){m=p;var h=m.stateNode;if(m.tag===5&&h!==null&&(m=h,f!==null&&(h=_n(p,f))!=null&&u.push(od(p,h,m))),d)break;p=p.return}0<u.length&&(s=new c(s,l,null,n,i),o.push({event:s,listeners:u}))}}if(!(t&7)){e:{if(s=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,s&&!(t&16)&&(l=n.relatedTarget||n.fromElement)&&(lf(l)||l[sf]))break e;if((c||s)&&(s=i.window===i?i:(s=i.ownerDocument)?s.defaultView||s.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?lf(l):null)!==null&&(d=lr(l),l!==d||l.tag!==5&&l.tag!==6)&&(l=null)):(c=null,l=r),c!==l)){if(u=ls,h=`onMouseLeave`,f=`onMouseEnter`,p=`mouse`,(e===`pointerout`||e===`pointerover`)&&(u=rc,h=`onPointerLeave`,f=`onPointerEnter`,p=`pointer`),d=c==null?s:df(c),m=l==null?s:df(l),s=new u(h,p+`leave`,c,n,i),s.target=d,s.relatedTarget=m,h=null,lf(i)===r&&(u=new u(f,p+`enter`,l,n,i),u.target=m,u.relatedTarget=d,h=u),d=h,c&&l)t:{for(u=c,f=l,p=0,m=u;m;m=cd(m))p++;for(m=0,h=f;h;h=cd(h))m++;for(;0<p-m;)u=cd(u),p--;for(;0<m-p;)f=cd(f),m--;for(;p--;){if(u===f||f!==null&&u===f.alternate)break t;u=cd(u),f=cd(f)}u=null}else u=null;c!==null&&ld(o,s,c,u,!1),l!==null&&d!==null&&ld(o,d,l,u,!0)}}e:{if(s=r?df(r):window,(c=s.nodeName&&s.nodeName.toLowerCase())===`select`||c===`input`&&s.type===`file`)var g=ol;else if(el(s)){if(sl)g=gl;else{g=ml;var _=pl}}else(c=s.nodeName)&&c.toLowerCase()===`input`&&(s.type===`checkbox`||s.type===`radio`)&&(g=hl);if(g&&=g(e,r)){tl(o,g,n,i);break e}_&&_(e,s,r),e===`focusout`&&(_=s._wrapperState)&&_.controlled&&s.type===`number`&&nt(s,`number`,s.value)}switch(_=r?df(r):window,e){case`focusin`:(el(_)||_.contentEditable===`true`)&&(cu=_,lu=r,uu=null);break;case`focusout`:uu=lu=cu=null;break;case`mousedown`:du=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:du=!1,fu(o,n,i);break;case`selectionchange`:if(su)break;case`keydown`:case`keyup`:fu(o,n,i)}var v;if(cc)e:{switch(e){case`compositionstart`:var y=`onCompositionStart`;break e;case`compositionend`:y=`onCompositionEnd`;break e;case`compositionupdate`:y=`onCompositionUpdate`;break e}y=void 0}else gc?mc(e,n)&&(y=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(y=`onCompositionStart`);y&&(dc&&n.locale!==`ko`&&(gc||y!==`onCompositionStart`?y===`onCompositionEnd`&&gc&&(v=ho()):(B=i,po=`value`in B?B.value:B.textContent,gc=!0)),_=sd(r,y),0<_.length&&(y=new ms(y,e,null,n,i),o.push({event:y,listeners:_}),(v||(v=hc(n))!==null)&&(y.data=v))),(v=uc?function(e,t){switch(e){case`compositionend`:return hc(t);case`keypress`:return t.which===32?(pc=!0,fc):null;case`textInput`:return(e=t.data)===fc&&pc?null:e;default:return null}}(e,n):function(e,t){if(gc)return e===`compositionend`||!cc&&mc(e,t)?(e=ho(),mo=po=B=null,gc=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return dc&&t.locale!==`ko`?null:t.data;default:return null}}(e,n))&&(r=sd(r,`onBeforeInput`),0<r.length&&(i=new ms(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:i,listeners:r}),i.data=v))}ed(o,t)})}function od(e,t,n){return{instance:e,listener:t,currentTarget:n}}function sd(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,(a=_n(e,n))!=null&&r.unshift(od(e,a,i)),(a=_n(e,t))!=null&&r.push(od(e,a,i))),e=e.return}return r}function cd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ld(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(c!==null&&c===r)break;s.tag===5&&l!==null&&(s=l,i?(c=_n(n,a))!=null&&o.unshift(od(n,c,s)):i||(c=_n(n,a))!=null&&o.push(od(n,c,s))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}function ud(){}var dd=null,fd=null;function pd(e,t){switch(e){case`button`:case`input`:case`select`:case`textarea`:return!!t.autoFocus}return!1}function md(e,t){return e===`textarea`||e===`option`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var hd=typeof setTimeout==`function`?setTimeout:void 0,gd=typeof clearTimeout==`function`?clearTimeout:void 0;function _d(e){(e.nodeType===1||e.nodeType===9&&(e=e.body)!=null)&&(e.textContent=``)}function ef(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break}return e}function tf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`){if(t===0)return e;t--}else n===`/$`&&t++}e=e.previousSibling}return null}var nf=0,rf=Math.random().toString(36).slice(2),af=`__reactFiber$`+rf,of=`__reactProps$`+rf,sf=`__reactContainer$`+rf,cf=`__reactEvents$`+rf;function lf(e){var t=e[af];if(t)return t;for(var n=e.parentNode;n;){if(t=n[sf]||n[af]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=tf(e);e!==null;){if(n=e[af])return n;e=tf(e)}return t}e=n,n=e.parentNode}return null}function uf(e){return!(e=e[af]||e[sf])||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function df(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(i(33))}function ff(e){return e[of]||null}function pf(e){var t=e[cf];return t===void 0&&(t=e[cf]=new Set),t}var U=[],mf=-1;function hf(e){return{current:e}}function W(e){0>mf||(e.current=U[mf],U[mf]=null,mf--)}function G(e,t){mf++,U[mf]=e.current,e.current=t}var gf={},_f=hf(gf),K=hf(!1),ep=gf;function tp(e,t){var n=e.type.contextTypes;if(!n)return gf;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in n)i[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function q(e){return(e=e.childContextTypes)!=null}function np(){W(K),W(_f)}function rp(e,t,n){if(_f.current!==gf)throw Error(i(168));G(_f,t),G(K,n)}function ip(e,t,r){var a=e.stateNode;if(e=t.childContextTypes,typeof a.getChildContext!=`function`)return r;for(var o in a=a.getChildContext())if(!(o in e))throw Error(i(108,le(t)||`Unknown`,o));return n({},r,a)}function ap(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||gf,ep=_f.current,G(_f,e),G(K,K.current),!0}function op(e,t,n){var r=e.stateNode;if(!r)throw Error(i(169));n?(e=ip(e,t,ep),r.__reactInternalMemoizedMergedChildContext=e,W(K),W(_f),G(_f,e)):W(K),G(K,n)}var sp=null,cp=null,lp=r.unstable_runWithPriority,up=r.unstable_scheduleCallback,dp=r.unstable_cancelCallback,fp=r.unstable_shouldYield,pp=r.unstable_requestPaint,mp=r.unstable_now,hp=r.unstable_getCurrentPriorityLevel,gp=r.unstable_ImmediatePriority,_p=r.unstable_UserBlockingPriority,em=r.unstable_NormalPriority,tm=r.unstable_LowPriority,nm=r.unstable_IdlePriority,rm={},im=pp===void 0?function(){}:pp,am=null,om=null,sm=!1,cm=mp(),lm=1e4>cm?mp:function(){return mp()-cm};function um(){switch(hp()){case gp:return 99;case _p:return 98;case em:return 97;case tm:return 96;case nm:return 95;default:throw Error(i(332))}}function dm(e){switch(e){case 99:return gp;case 98:return _p;case 97:return em;case 96:return tm;case 95:return nm;default:throw Error(i(332))}}function fm(e,t){return e=dm(e),lp(e,t)}function pm(e,t,n){return e=dm(e),up(e,t,n)}function mm(){if(om!==null){var e=om;om=null,dp(e)}hm()}function hm(){if(!sm&&am!==null){sm=!0;var e=0;try{var t=am;fm(99,function(){for(;e<t.length;e++){var n=t[e];do n=n(!0);while(n!==null)}}),am=null}catch(t){throw am!==null&&(am=am.slice(e+1)),up(gp,mm),t}finally{sm=!1}}}var gm=S.ReactCurrentBatchConfig;function _m(e,t){if(e&&e.defaultProps){for(var r in t=n({},t),e=e.defaultProps)t[r]===void 0&&(t[r]=e[r]);return t}return t}var eh=hf(null),th=null,nh=null,rh=null;function ih(){rh=nh=th=null}function ah(e){var t=eh.current;W(eh),e.type._context._currentValue=t}function oh(e,t){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)===t){if(n===null||(n.childLanes&t)===t)break;n.childLanes|=t}else e.childLanes|=t,n!==null&&(n.childLanes|=t);e=e.return}}function sh(e,t){th=e,rh=nh=null,(e=e.dependencies)!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(_0=!0),e.firstContext=null)}function ch(e,t){if(rh!==e&&!1!==t&&t!==0){if((typeof t!=`number`||t===0x3fffffff)&&(rh=e,t=0x3fffffff),t={context:e,observedBits:t,next:null},nh===null){if(th===null)throw Error(i(308));nh=t,th.dependencies={lanes:0,firstContext:t,responders:null}}else nh=nh.next=t}return e._currentValue}var lh=!1;function uh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null},effects:null}}function dh(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function fh(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ph(e,t){if((e=e.updateQueue)!==null){e=e.shared;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}}function mh(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function hh(e,t,r,i){var a=e.updateQueue;lh=!1;var o=a.firstBaseUpdate,s=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var l=c,u=l.next;l.next=null,s===null?o=u:s.next=u,s=l;var d=e.alternate;if(d!==null){d=d.updateQueue;var f=d.lastBaseUpdate;f!==s&&(f===null?d.firstBaseUpdate=u:f.next=u,d.lastBaseUpdate=l)}}if(o!==null){f=a.baseState,s=0,d=u=l=null;do{c=o.lane;var p=o.eventTime;if((i&c)===c){d!==null&&(d=d.next={eventTime:p,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=e,h=o;switch(c=t,p=r,h.tag){case 1:if(typeof(m=h.payload)==`function`){f=m.call(p,f,c);break e}f=m;break e;case 3:m.flags=m.flags&-4097|64;case 0:if(m=h.payload,(c=typeof m==`function`?m.call(p,f,c):m)==null)break e;f=n({},f,c);break e;case 2:lh=!0}}o.callback!==null&&(e.flags|=32,(c=a.effects)===null?a.effects=[o]:c.push(o))}else p={eventTime:p,lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(u=d=p,l=f):d=d.next=p,s|=c;if((o=o.next)===null){if((c=a.shared.pending)===null)break;o=c.next,c.next=null,a.lastBaseUpdate=c,a.shared.pending=null}}while(1);d===null&&(l=f),a.baseState=l,a.firstBaseUpdate=u,a.lastBaseUpdate=d,_2|=s,e.lanes=s,e.memoizedState=f}}function gh(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],a=r.callback;if(a!==null){if(r.callback=null,r=n,typeof a!=`function`)throw Error(i(191,a));a.call(r)}}}var _h=new t.Component().refs;function eg(e,t,r,i){t=e.memoizedState,r=r(i,t),r=r==null?t:n({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var tg={isMounted:function(e){return(e=e._reactInternals)?lr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=i3(),i=a3(e),a=fh(r,i);a.payload=t,n!=null&&(a.callback=n),ph(e,a),o3(e,i,r)},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=i3(),i=a3(e),a=fh(r,i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),ph(e,a),o3(e,i,r)},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=i3(),r=a3(e),i=fh(n,r);i.tag=2,t!=null&&(i.callback=t),ph(e,i),o3(e,r,n)}};function ng(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!tu(n,r)||!tu(i,a):!0}function rg(e,t,n){var r=!1,i=gf,a=t.contextType;return typeof a==`object`&&a?a=ch(a):(i=q(t)?ep:_f.current,r=t.contextTypes,a=(r=r!=null)?tp(e,i):gf),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=tg,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function ig(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&tg.enqueueReplaceState(t,t.state,null)}function ag(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs=_h,uh(e);var a=t.contextType;typeof a==`object`&&a?i.context=ch(a):(a=q(t)?ep:_f.current,i.context=tp(e,a)),hh(e,n,i,r),i.state=e.memoizedState,typeof(a=t.getDerivedStateFromProps)==`function`&&(eg(e,t,a,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps==`function`||typeof i.getSnapshotBeforeUpdate==`function`||typeof i.UNSAFE_componentWillMount!=`function`&&typeof i.componentWillMount!=`function`||(t=i.state,typeof i.componentWillMount==`function`&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==`function`&&i.UNSAFE_componentWillMount(),t!==i.state&&tg.enqueueReplaceState(i,i.state,null),hh(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount==`function`&&(e.flags|=4)}var og=Array.isArray;function sg(e,t,n){if((e=n.ref)!==null&&typeof e!=`function`&&typeof e!=`object`){if(n._owner){if(n=n._owner){if(n.tag!==1)throw Error(i(309));var r=n.stateNode}if(!r)throw Error(i(147,e));var a=``+e;return t!==null&&t.ref!==null&&typeof t.ref==`function`&&t.ref._stringRef===a?t.ref:(t=function(e){var t=r.refs;t===_h&&(t=r.refs={}),e===null?delete t[a]:t[a]=e},t._stringRef=a,t)}if(typeof e!=`string`)throw Error(i(284));if(!n._owner)throw Error(i(290,e))}return e}function cg(e,t){if(e.type!==`textarea`)throw Error(i(31,Object.prototype.toString.call(t)===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:t))}function lg(e){function t(t,n){if(e){var r=t.lastEffect;r===null?t.firstEffect=t.lastEffect=n:(r.nextEffect=n,t.lastEffect=n),n.nextEffect=null,n.flags=8}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e,t){for(e=new Map;t!==null;)t.key===null?e.set(t.index,t):e.set(t.key,t),t=t.sibling;return e}function a(e,t){return e=nb(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null||(r=r.index)<n?(t.flags=2,n):r:n}function s(t){return e&&t.alternate===null&&(t.flags=2),t}function c(e,t,n,r){return t=t===null||t.tag!==6?ob(n,e.mode,r):a(t,n),t.return=e,t}function l(e,t,n,r){return r=t!==null&&t.elementType===n.type?a(t,n.props):rb(n.type,n.key,n.props,null,e.mode,r),r.ref=sg(e,t,n),r.return=e,r}function u(e,t,n,r){return t=t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?sb(n,e.mode,r):a(t,n.children||[]),t.return=e,t}function d(e,t,n,r,i){return t=t===null||t.tag!==7?ib(n,e.mode,r,i):a(t,n),t.return=e,t}function f(e,t,n){if(typeof t==`string`||typeof t==`number`)return t=ob(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case C:return n=rb(t.type,t.key,t.props,null,e.mode,n),n.ref=sg(e,null,t),n.return=e,n;case w:return t=sb(t,e.mode,n),t.return=e,t}if(og(t)||R(t))return t=ib(t,e.mode,n,null),t.return=e,t;cg(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`||typeof n==`number`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case C:return n.key===i?n.type===T?d(e,t,n.props.children,r,i):l(e,t,n,r):null;case w:return n.key===i?u(e,t,n,r):null}if(og(n)||R(n))return i===null?d(e,t,n,r,null):null;cg(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`||typeof r==`number`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case C:return e=e.get(r.key===null?n:r.key)||null,r.type===T?d(t,e,r.props.children,i,r.key):l(t,e,r,i);case w:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i)}if(og(r)||R(r))return e=e.get(n)||null,d(t,e,r,i,null);cg(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return l}for(d=r(i,d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),l}function g(a,s,c,l){var u=R(c);if(typeof u!=`function`)throw Error(i(150));if((c=u.call(c))==null)throw Error(i(151));for(var d=u=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return u}for(h=r(a,h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),u}return function(e,r,o,c){var l=typeof o==`object`&&!!o&&o.type===T&&o.key===null;l&&(o=o.props.children);var u=typeof o==`object`&&!!o;if(u)switch(o.$$typeof){case C:e:{for(u=o.key,l=r;l!==null;){if(l.key===u){if(l.tag===7){if(o.type===T){n(e,l.sibling),r=a(l,o.props.children),r.return=e,e=r;break e}}else if(l.elementType===o.type){n(e,l.sibling),r=a(l,o.props),r.ref=sg(e,l,o),r.return=e,e=r;break e}n(e,l);break}t(e,l),l=l.sibling}o.type===T?(r=ib(o.props.children,e.mode,c,o.key),r.return=e,e=r):(c=rb(o.type,o.key,o.props,null,e.mode,c),c.ref=sg(e,r,o),c.return=e,e=c)}return s(e);case w:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),r=a(r,o.children||[]),r.return=e,e=r;break e}n(e,r);break}t(e,r),r=r.sibling}r=sb(o,e.mode,c),r.return=e,e=r}return s(e)}if(typeof o==`string`||typeof o==`number`)return o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),r=a(r,o)):(n(e,r),r=ob(o,e.mode,c)),r.return=e,e=r,s(e);if(og(o))return h(e,r,o,c);if(R(o))return g(e,r,o,c);if(u&&cg(e,o),o===void 0&&!l)switch(e.tag){case 1:case 22:case 0:case 11:case 15:throw Error(i(152,le(e.type)||`Component`))}return n(e,r)}}var ug=lg(!0),dg=lg(!1),fg={},pg=hf(fg),mg=hf(fg),hg=hf(fg);function gg(e){if(e===fg)throw Error(i(174));return e}function _g(e,t){switch(G(hg,t),G(mg,e),G(pg,fg),e=t.nodeType){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:dt(null,``);break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=dt(t,e)}W(pg),G(pg,t)}function e_(){W(pg),W(mg),W(hg)}function t_(e){gg(hg.current);var t=gg(pg.current),n=dt(t,e.type);t!==n&&(G(mg,e),G(pg,n))}function n_(e){mg.current===e&&(W(pg),W(mg))}var J=hf(0);function r_(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||n.data===`$?`||n.data===`$!`))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&64)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var i_=null,a_=null,o_=!1;function s_(e,t){var n=_6(5,null,null,0);n.elementType=`DELETED`,n.type=`DELETED`,n.stateNode=t,n.return=e,n.flags=8,e.lastEffect===null?e.firstEffect=e.lastEffect=n:(e.lastEffect.nextEffect=n,e.lastEffect=n)}function c_(e,t){switch(e.tag){case 5:var n=e.type;return(t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t)!==null&&(e.stateNode=t,!0);case 6:return(t=e.pendingProps===``||t.nodeType!==3?null:t)!==null&&(e.stateNode=t,!0);default:return!1}}function l_(e){if(o_){var t=a_;if(t){var n=t;if(!c_(e,t)){if(!(t=ef(n.nextSibling))||!c_(e,t)){e.flags=e.flags&-1025|2,o_=!1,i_=e;return}s_(i_,n)}i_=e,a_=ef(t.firstChild)}else e.flags=e.flags&-1025|2,o_=!1,i_=e}}function u_(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;i_=e}function d_(e){if(e!==i_)return!1;if(!o_)return u_(e),o_=!0,!1;var t=e.type;if(e.tag!==5||t!==`head`&&t!==`body`&&!md(t,e.memoizedProps))for(t=a_;t;)s_(e,t),t=ef(t.nextSibling);if(u_(e),e.tag===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`){if(t===0){a_=ef(e.nextSibling);break e}t--}else n!==`$`&&n!==`$!`&&n!==`$?`||t++}e=e.nextSibling}a_=null}}else a_=i_?ef(e.stateNode.nextSibling):null;return!0}function f_(){a_=i_=null,o_=!1}var p_=[];function m_(){for(var e=0;e<p_.length;e++)p_[e]._workInProgressVersionPrimary=null;p_.length=0}var h_=S.ReactCurrentDispatcher,g_=S.ReactCurrentBatchConfig,__=0,Y=null,e1=null,X=null,t1=!1,n1=!1;function r1(){throw Error(i(321))}function i1(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!_l(e[n],t[n]))return!1;return!0}function a1(e,t,n,r,a,o){if(__=o,Y=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,h_.current=e===null||e.memoizedState===null?p0:m0,e=n(r,a),n1){o=0;do{if(n1=!1,!(25>o))throw Error(i(301));o+=1,X=e1=null,t.updateQueue=null,h_.current=h0,e=n(r,a)}while(n1)}if(h_.current=f0,t=e1!==null&&e1.next!==null,__=0,X=e1=Y=null,t1=!1,t)throw Error(i(300));return e}function o1(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return X===null?Y.memoizedState=X=e:X=X.next=e,X}function s1(){if(e1===null){var e=Y.alternate;e=e===null?null:e.memoizedState}else e=e1.next;var t=X===null?Y.memoizedState:X.next;if(t!==null)X=t,e1=e;else{if(e===null)throw Error(i(310));e1=e,e={memoizedState:e1.memoizedState,baseState:e1.baseState,baseQueue:e1.baseQueue,queue:e1.queue,next:null},X===null?Y.memoizedState=X=e:X=X.next=e}return X}function c1(e,t){return typeof t==`function`?t(e):t}function l1(e){var t=s1(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=e1,a=r.baseQueue,o=n.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}r.baseQueue=a=o,n.pending=null}if(a!==null){a=a.next,r=r.baseState;var c=s=o=null,l=a;do{var u=l.lane;if((__&u)===u)c!==null&&(c=c.next={lane:0,action:l.action,eagerReducer:l.eagerReducer,eagerState:l.eagerState,next:null}),r=l.eagerReducer===e?l.eagerState:e(r,l.action);else{var d={lane:u,action:l.action,eagerReducer:l.eagerReducer,eagerState:l.eagerState,next:null};c===null?(s=c=d,o=r):c=c.next=d,Y.lanes|=u,_2|=u}l=l.next}while(l!==null&&l!==a);c===null?o=r:c.next=s,_l(r,t.memoizedState)||(_0=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=c,n.lastRenderedState=r}return[t.memoizedState,n.dispatch]}function u1(e){var t=s1(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);_l(o,t.memoizedState)||(_0=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function d1(e,t,n){var r=t._getVersion;r=r(t._source);var a=t._workInProgressVersionPrimary;if(a===null?(e=e.mutableReadLanes,(e=(__&e)===e)&&(t._workInProgressVersionPrimary=r,p_.push(t))):e=a===r,e)return n(t._source);throw p_.push(t),Error(i(350))}function f1(e,t,n,r){var a=u2;if(a===null)throw Error(i(349));var o=t._getVersion,s=o(t._source),c=h_.current,l=c.useState(function(){return d1(a,t,n)}),u=l[1],d=l[0];l=X;var f=e.memoizedState,p=f.refs,m=p.getSnapshot,h=f.source;f=f.subscribe;var g=Y;return e.memoizedState={refs:p,source:t,subscribe:r},c.useEffect(function(){p.getSnapshot=n,p.setSnapshot=u;var e=o(t._source);if(!_l(s,e)){e=n(t._source),_l(d,e)||(u(e),e=a3(g),a.mutableReadLanes|=e&a.pendingLanes),e=a.mutableReadLanes,a.entangledLanes|=e;for(var r=a.entanglements,i=e;0<i;){var c=31-no(i),l=1<<c;r[c]|=e,i&=~l}}},[n,t,r]),c.useEffect(function(){return r(t._source,function(){var e=p.getSnapshot,n=p.setSnapshot;try{n(e(t._source));var r=a3(g);a.mutableReadLanes|=r&a.pendingLanes}catch(e){n(function(){throw e})}})},[t,r]),_l(m,n)&&_l(h,t)&&_l(f,r)||(e={pending:null,dispatch:null,lastRenderedReducer:c1,lastRenderedState:d},e.dispatch=u=d0.bind(null,Y,e),l.queue=e,l.baseQueue=null,d=d1(a,t,n),l.memoizedState=l.baseState=d),d}function p1(e,t,n){return f1(s1(),e,t,n)}function m1(e){var t=o1();return typeof e==`function`&&(e=e()),t.memoizedState=t.baseState=e,e=t.queue={pending:null,dispatch:null,lastRenderedReducer:c1,lastRenderedState:e},e=e.dispatch=d0.bind(null,Y,e),[t.memoizedState,e]}function h1(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},(t=Y.updateQueue)===null?(t={lastEffect:null},Y.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function g1(e){var t=o1();return e={current:e},t.memoizedState=e}function _1(){return s1().memoizedState}function e0(e,t,n,r){var i=o1();Y.flags|=e,i.memoizedState=h1(1|t,n,void 0,r===void 0?null:r)}function t0(e,t,n,r){var i=s1();r=r===void 0?null:r;var a=void 0;if(e1!==null){var o=e1.memoizedState;if(a=o.destroy,r!==null&&i1(r,o.deps)){h1(t,n,a,r);return}}Y.flags|=e,i.memoizedState=h1(1|t,n,a,r)}function n0(e,t){return e0(516,4,e,t)}function r0(e,t){return t0(516,4,e,t)}function i0(e,t){return t0(4,2,e,t)}function a0(e,t){if(typeof t==`function`)return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function o0(e,t,n){return n=n==null?null:n.concat([e]),t0(4,2,a0.bind(null,t,e),n)}function s0(){}function c0(e,t){var n=s1();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&i1(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function l0(e,t){var n=s1();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&i1(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function u0(e,t){var n=um();fm(98>n?98:n,function(){e(!0)}),fm(97<n?97:n,function(){var n=g_.transition;g_.transition=1;try{e(!1),t()}finally{g_.transition=n}})}function d0(e,t,n){var r=i3(),i=a3(e),a={lane:i,action:n,eagerReducer:null,eagerState:null,next:null},o=t.pending;if(o===null?a.next=a:(a.next=o.next,o.next=a),t.pending=a,o=e.alternate,e===Y||o!==null&&o===Y)n1=t1=!0;else{if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer)!==null)try{var s=t.lastRenderedState,c=o(s,n);if(a.eagerReducer=o,a.eagerState=c,_l(c,s))return}catch{}o3(e,i,r)}}var f0={readContext:ch,useCallback:r1,useContext:r1,useEffect:r1,useImperativeHandle:r1,useLayoutEffect:r1,useMemo:r1,useReducer:r1,useRef:r1,useState:r1,useDebugValue:r1,useDeferredValue:r1,useTransition:r1,useMutableSource:r1,useOpaqueIdentifier:r1,unstable_isNewReconciler:!1},p0={readContext:ch,useCallback:function(e,t){return o1().memoizedState=[e,t===void 0?null:t],e},useContext:ch,useEffect:n0,useImperativeHandle:function(e,t,n){return n=n==null?null:n.concat([e]),e0(4,2,a0.bind(null,t,e),n)},useLayoutEffect:function(e,t){return e0(4,2,e,t)},useMemo:function(e,t){var n=o1();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=o1();return t=n===void 0?t:n(t),r.memoizedState=r.baseState=t,e=r.queue={pending:null,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},e=e.dispatch=d0.bind(null,Y,e),[r.memoizedState,e]},useRef:g1,useState:m1,useDebugValue:s0,useDeferredValue:function(e){var t=m1(e),n=t[0],r=t[1];return n0(function(){var t=g_.transition;g_.transition=1;try{r(e)}finally{g_.transition=t}},[e]),n},useTransition:function(){var e=m1(!1),t=e[0];return e=u0.bind(null,e[1]),g1(e),[e,t]},useMutableSource:function(e,t,n){var r=o1();return r.memoizedState={refs:{getSnapshot:t,setSnapshot:null},source:e,subscribe:n},f1(r,e,t,n)},useOpaqueIdentifier:function(){if(o_){var e=!1,t=function(e){return{$$typeof:ne,toString:e,valueOf:e}}(function(){throw e||(e=!0,n(`r:`+(nf++).toString(36))),Error(i(355))}),n=m1(t)[1];return!(Y.mode&2)&&(Y.flags|=516,h1(5,function(){n(`r:`+(nf++).toString(36))},void 0,null)),t}return t=`r:`+(nf++).toString(36),m1(t),t},unstable_isNewReconciler:!1},m0={readContext:ch,useCallback:c0,useContext:ch,useEffect:r0,useImperativeHandle:o0,useLayoutEffect:i0,useMemo:l0,useReducer:l1,useRef:_1,useState:function(){return l1(c1)},useDebugValue:s0,useDeferredValue:function(e){var t=l1(c1),n=t[0],r=t[1];return r0(function(){var t=g_.transition;g_.transition=1;try{r(e)}finally{g_.transition=t}},[e]),n},useTransition:function(){var e=l1(c1)[0];return[_1().current,e]},useMutableSource:p1,useOpaqueIdentifier:function(){return l1(c1)[0]},unstable_isNewReconciler:!1},h0={readContext:ch,useCallback:c0,useContext:ch,useEffect:r0,useImperativeHandle:o0,useLayoutEffect:i0,useMemo:l0,useReducer:u1,useRef:_1,useState:function(){return u1(c1)},useDebugValue:s0,useDeferredValue:function(e){var t=u1(c1),n=t[0],r=t[1];return r0(function(){var t=g_.transition;g_.transition=1;try{r(e)}finally{g_.transition=t}},[e]),n},useTransition:function(){var e=u1(c1)[0];return[_1().current,e]},useMutableSource:p1,useOpaqueIdentifier:function(){return u1(c1)[0]},unstable_isNewReconciler:!1},g0=S.ReactCurrentOwner,_0=!1;function ev(e,t,n,r){t.child=e===null?dg(t,null,n,r):ug(t,e.child,n,r)}function tv(e,t,n,r,i){n=n.render;var a=t.ref;return sh(t,i),r=a1(e,t,n,r,a,i),e!==null&&!_0?(t.updateQueue=e.updateQueue,t.flags&=-517,e.lanes&=~i,gv(e,t,i)):(t.flags|=1,ev(e,t,r,i),t.child)}function nv(e,t,n,r,i,a){if(e===null){var o=n.type;return typeof o==`function`&&!eb(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,rv(e,t,o,r,i,a)):(e=rb(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}return o=e.child,(i&a)===0&&(i=o.memoizedProps,n=n.compare,n=n===null?tu:n,n(i,r)&&e.ref===t.ref)?gv(e,t,a):(t.flags|=1,e=nb(o,r),e.ref=t.ref,e.return=t,t.child=e)}function rv(e,t,n,r,i,a){if(e!==null&&tu(e.memoizedProps,r)&&e.ref===t.ref){if(_0=!1,(a&i)!==0)e.flags&16384&&(_0=!0);else return t.lanes=e.lanes,gv(e,t,a)}return ov(e,t,n,r,a)}function iv(e,t,n){var r=t.pendingProps,i=r.children,a=e===null?null:e.memoizedState;if(r.mode===`hidden`||r.mode===`unstable-defer-without-hiding`){if(!(t.mode&4))t.memoizedState={baseLanes:0},f3(t,n);else if(n&0x40000000)t.memoizedState={baseLanes:0},f3(t,a===null?n:a.baseLanes);else return e=a===null?n:a.baseLanes|n,t.lanes=t.childLanes=0x40000000,t.memoizedState={baseLanes:e},f3(t,e),null}else a===null?r=n:(r=a.baseLanes|n,t.memoizedState=null),f3(t,r);return ev(e,t,i,n),t.child}function av(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=128)}function ov(e,t,n,r,i){var a=q(n)?ep:_f.current;return a=tp(t,a),sh(t,i),n=a1(e,t,n,r,a,i),e!==null&&!_0?(t.updateQueue=e.updateQueue,t.flags&=-517,e.lanes&=~i,gv(e,t,i)):(t.flags|=1,ev(e,t,n,i),t.child)}function sv(e,t,n,r,i){if(q(n)){var a=!0;ap(t)}else a=!1;if(sh(t,i),t.stateNode===null)e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2),rg(t,n,r),ag(t,n,r,i),r=!0;else if(e===null){var o=t.stateNode,s=t.memoizedProps;o.props=s;var c=o.context,l=n.contextType;typeof l==`object`&&l?l=ch(l):(l=q(n)?ep:_f.current,l=tp(t,l));var u=n.getDerivedStateFromProps,d=typeof u==`function`||typeof o.getSnapshotBeforeUpdate==`function`;d||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==r||c!==l)&&ig(t,o,r,l),lh=!1;var f=t.memoizedState;o.state=f,hh(t,r,o,i),c=t.memoizedState,s!==r||f!==c||K.current||lh?(typeof u==`function`&&(eg(t,n,u,r),c=t.memoizedState),(s=lh||ng(t,n,s,r,f,c,l))?(d||typeof o.UNSAFE_componentWillMount!=`function`&&typeof o.componentWillMount!=`function`||(typeof o.componentWillMount==`function`&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount==`function`&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount==`function`&&(t.flags|=4)):(typeof o.componentDidMount==`function`&&(t.flags|=4),t.memoizedProps=r,t.memoizedState=c),o.props=r,o.state=c,o.context=l,r=s):(typeof o.componentDidMount==`function`&&(t.flags|=4),r=!1)}else{o=t.stateNode,dh(e,t),s=t.memoizedProps,l=t.type===t.elementType?s:_m(t.type,s),o.props=l,d=t.pendingProps,f=o.context,typeof(c=n.contextType)==`object`&&c?c=ch(c):(c=q(n)?ep:_f.current,c=tp(t,c));var p=n.getDerivedStateFromProps;(u=typeof p==`function`||typeof o.getSnapshotBeforeUpdate==`function`)||typeof o.UNSAFE_componentWillReceiveProps!=`function`&&typeof o.componentWillReceiveProps!=`function`||(s!==d||f!==c)&&ig(t,o,r,c),lh=!1,f=t.memoizedState,o.state=f,hh(t,r,o,i);var m=t.memoizedState;s!==d||f!==m||K.current||lh?(typeof p==`function`&&(eg(t,n,p,r),m=t.memoizedState),(l=lh||ng(t,n,l,r,f,m,c))?(u||typeof o.UNSAFE_componentWillUpdate!=`function`&&typeof o.componentWillUpdate!=`function`||(typeof o.componentWillUpdate==`function`&&o.componentWillUpdate(r,m,c),typeof o.UNSAFE_componentWillUpdate==`function`&&o.UNSAFE_componentWillUpdate(r,m,c)),typeof o.componentDidUpdate==`function`&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate==`function`&&(t.flags|=256)):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=256),t.memoizedProps=r,t.memoizedState=m),o.props=r,o.state=m,o.context=c,r=l):(typeof o.componentDidUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!=`function`||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=256),r=!1)}return cv(e,t,n,r,a,i)}function cv(e,t,n,r,i,a){av(e,t);var o=!!(t.flags&64);if(!r&&!o)return i&&op(t,n,!1),gv(e,t,a);r=t.stateNode,g0.current=t;var s=o&&typeof n.getDerivedStateFromError!=`function`?null:r.render();return t.flags|=1,e!==null&&o?(t.child=ug(t,e.child,null,a),t.child=ug(t,null,s,a)):ev(e,t,s,a),t.memoizedState=r.state,i&&op(t,n,!0),t.child}function lv(e){var t=e.stateNode;t.pendingContext?rp(e,t.pendingContext,t.pendingContext!==t.context):t.context&&rp(e,t.context,!1),_g(e,t.containerInfo)}var uv={dehydrated:null,retryLane:0};function dv(e,t,n){var r=t.pendingProps,i=J.current,a=!1,o;return(o=!!(t.flags&64))||(o=e!==null&&e.memoizedState===null?!1:!!(i&2)),o?(a=!0,t.flags&=-65):e!==null&&e.memoizedState===null||r.fallback===void 0||!0===r.unstable_avoidThisFallback||(i|=1),G(J,i&1),e===null?(r.fallback!==void 0&&l_(t),e=r.children,i=r.fallback,a?(e=fv(t,e,i,n),t.child.memoizedState={baseLanes:n},t.memoizedState=uv,e):typeof r.unstable_expectedLoadTime==`number`?(e=fv(t,e,i,n),t.child.memoizedState={baseLanes:n},t.memoizedState=uv,t.lanes=33554432,e):(n=ab({mode:`visible`,children:e},t.mode,n,null),n.return=t,t.child=n)):(e.memoizedState,a?(r=function(e,t,n,r,i){var a=t.mode,o=e.child;e=o.sibling;var s={mode:`hidden`,children:n};return!(a&2)&&t.child!==o?(n=t.child,n.childLanes=0,n.pendingProps=s,(o=n.lastEffect)===null?t.firstEffect=t.lastEffect=null:(t.firstEffect=n.firstEffect,t.lastEffect=o,o.nextEffect=null)):n=nb(o,s),e===null?(r=ib(r,a,i,null),r.flags|=2):r=nb(e,r),r.return=t,n.return=t,n.sibling=r,t.child=n,r}(e,t,r.children,r.fallback,n),a=t.child,i=e.child.memoizedState,a.memoizedState=i===null?{baseLanes:n}:{baseLanes:i.baseLanes|n},a.childLanes=e.childLanes&~n,t.memoizedState=uv,r):(n=function(e,t,n,r){var i=e.child;return e=i.sibling,n=nb(i,{mode:`visible`,children:n}),!(t.mode&2)&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(e.nextEffect=null,e.flags=8,t.firstEffect=t.lastEffect=e),t.child=n}(e,t,r.children,n),t.memoizedState=null,n))}function fv(e,t,n,r){var i=e.mode,a=e.child;return t={mode:`hidden`,children:t},!(i&2)&&a!==null?(a.childLanes=0,a.pendingProps=t):a=ab(t,i,0,null),n=ib(n,i,r,null),a.return=e,n.return=e,a.sibling=n,e.child=a,n}function pv(e,t){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),oh(e.return,t)}function mv(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,lastEffect:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.lastEffect=a)}function hv(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;if(ev(e,t,r.children,n),(r=J.current)&2)r=r&1|2,t.flags|=64;else{if(e!==null&&e.flags&64)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&pv(e,n);else if(e.tag===19)pv(e,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(G(J,r),!(t.mode&2))t.memoizedState=null;else switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)(e=n.alternate)!==null&&r_(e)===null&&(i=n),n=n.sibling;(n=i)===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),mv(t,!1,i,n,a,t.lastEffect);break;case`backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&r_(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}mv(t,!0,n,null,a,t.lastEffect);break;case`together`:mv(t,!1,null,null,void 0,t.lastEffect);break;default:t.memoizedState=null}return t.child}function gv(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),_2|=t.lanes,(n&t.childLanes)!==0){if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=nb(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=nb(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}return null}var _v=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},ey=function(e,t,r,i){var a=e.memoizedProps;if(a!==i){e=t.stateNode,gg(pg.current);var s=null;switch(r){case`input`:a=he(e,a),i=he(e,i),s=[];break;case`option`:a=rt(e,a),i=rt(e,i),s=[];break;case`select`:a=n({},a,{value:void 0}),i=n({},i,{value:void 0}),s=[];break;case`textarea`:a=at(e,a),i=at(e,i),s=[];break;default:typeof a.onClick!=`function`&&typeof i.onClick==`function`&&(e.onclick=ud)}nn(r,i);var c;for(d in r=null,a)if(!i.hasOwnProperty(d)&&a.hasOwnProperty(d)&&a[d]!=null){if(d===`style`){var l=a[d];for(c in l)l.hasOwnProperty(c)&&(r||={},r[c]=``)}else d!==`dangerouslySetInnerHTML`&&d!==`children`&&d!==`suppressContentEditableWarning`&&d!==`suppressHydrationWarning`&&d!==`autoFocus`&&(o.hasOwnProperty(d)?s||=[]:(s||=[]).push(d,null))}for(d in i){var u=i[d];if(l=a?.[d],i.hasOwnProperty(d)&&u!==l&&(u!=null||l!=null)){if(d===`style`){if(l){for(c in l)!l.hasOwnProperty(c)||u&&u.hasOwnProperty(c)||(r||={},r[c]=``);for(c in u)u.hasOwnProperty(c)&&l[c]!==u[c]&&(r||={},r[c]=u[c])}else r||(s||=[]).push(d,r),r=u}else d===`dangerouslySetInnerHTML`?(u=u?u.__html:void 0,l=l?l.__html:void 0,u!=null&&l!==u&&(s||=[]).push(d,u)):d===`children`?typeof u!=`string`&&typeof u!=`number`||(s||=[]).push(d,``+u):d!==`suppressContentEditableWarning`&&d!==`suppressHydrationWarning`&&(o.hasOwnProperty(d)?(u!=null&&d===`onScroll`&&H(`scroll`,e),s||l===u||(s=[])):typeof u==`object`&&u&&u.$$typeof===ne?u.toString():(s||=[]).push(d,u))}}r&&(s||=[]).push(`style`,r);var d=s;(t.updateQueue=d)&&(t.flags|=4)}},ty=function(e,t,n,r){n!==r&&(t.flags|=4)};function ny(e,t){if(!o_)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ry(e,t,r){var a=t.pendingProps;switch(t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return null;case 1:return q(t.type)&&np(),null;case 3:return e_(),W(K),W(_f),m_(),(a=t.stateNode).pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(d_(t)?t.flags|=4:a.hydrate||(t.flags|=256)),null;case 5:n_(t);var s=gg(hg.current);if(r=t.type,e!==null&&t.stateNode!=null)ey(e,t,r,a,s),e.ref!==t.ref&&(t.flags|=128);else{if(!a){if(t.stateNode===null)throw Error(i(166));return null}if(e=gg(pg.current),d_(t)){a=t.stateNode,r=t.type;var c=t.memoizedProps;switch(a[af]=t,a[of]=c,r){case`dialog`:H(`cancel`,a),H(`close`,a);break;case`iframe`:case`object`:case`embed`:H(`load`,a);break;case`video`:case`audio`:for(e=0;e<hu.length;e++)H(hu[e],a);break;case`source`:H(`error`,a);break;case`img`:case`image`:case`link`:H(`error`,a),H(`load`,a);break;case`details`:H(`toggle`,a);break;case`input`:ge(a,c),H(`invalid`,a);break;case`select`:a._wrapperState={wasMultiple:!!c.multiple},H(`invalid`,a);break;case`textarea`:ot(a,c),H(`invalid`,a)}for(var l in nn(r,c),e=null,c)c.hasOwnProperty(l)&&(s=c[l],l===`children`?typeof s==`string`?a.textContent!==s&&(e=[`children`,s]):typeof s==`number`&&a.textContent!==``+s&&(e=[`children`,``+s]):o.hasOwnProperty(l)&&s!=null&&l===`onScroll`&&H(`scroll`,a));switch(r){case`input`:fe(a),tt(a,c,!0);break;case`textarea`:fe(a),ct(a);break;case`select`:case`option`:break;default:typeof c.onClick==`function`&&(a.onclick=ud)}a=e,t.updateQueue=a,a!==null&&(t.flags|=4)}else{switch(l=s.nodeType===9?s:s.ownerDocument,e===lt.html&&(e=ut(r)),e===lt.html?r===`script`?(e=l.createElement(`div`),e.innerHTML=`<script><\/script>`,e=e.removeChild(e.firstChild)):typeof a.is==`string`?e=l.createElement(r,{is:a.is}):(e=l.createElement(r),r===`select`&&(l=e,a.multiple?l.multiple=!0:a.size&&(l.size=a.size))):e=l.createElementNS(e,r),e[af]=t,e[of]=a,_v(e,t,!1,!1),t.stateNode=e,l=rn(r,a),r){case`dialog`:H(`cancel`,e),H(`close`,e),s=a;break;case`iframe`:case`object`:case`embed`:H(`load`,e),s=a;break;case`video`:case`audio`:for(s=0;s<hu.length;s++)H(hu[s],e);s=a;break;case`source`:H(`error`,e),s=a;break;case`img`:case`image`:case`link`:H(`error`,e),H(`load`,e),s=a;break;case`details`:H(`toggle`,e),s=a;break;case`input`:ge(e,a),s=he(e,a),H(`invalid`,e);break;case`option`:s=rt(e,a);break;case`select`:e._wrapperState={wasMultiple:!!a.multiple},s=n({},a,{value:void 0}),H(`invalid`,e);break;case`textarea`:ot(e,a),s=at(e,a),H(`invalid`,e);break;default:s=a}nn(r,s);var u=s;for(c in u)if(u.hasOwnProperty(c)){var d=u[c];c===`style`?en(e,d):c===`dangerouslySetInnerHTML`?(d=d?d.__html:void 0)!=null&&pt(e,d):c===`children`?typeof d==`string`?(r!==`textarea`||d!==``)&&mt(e,d):typeof d==`number`&&mt(e,``+d):c!==`suppressContentEditableWarning`&&c!==`suppressHydrationWarning`&&c!==`autoFocus`&&(o.hasOwnProperty(c)?d!=null&&c===`onScroll`&&H(`scroll`,e):d!=null&&x(e,c,d,l))}switch(r){case`input`:fe(e),tt(e,a,!1);break;case`textarea`:fe(e),ct(e);break;case`option`:a.value!=null&&e.setAttribute(`value`,``+ue(a.value));break;case`select`:e.multiple=!!a.multiple,(c=a.value)==null?a.defaultValue!=null&&it(e,!!a.multiple,a.defaultValue,!0):it(e,!!a.multiple,c,!1);break;default:typeof s.onClick==`function`&&(e.onclick=ud)}pd(r,a)&&(t.flags|=4)}t.ref!==null&&(t.flags|=128)}return null;case 6:if(e&&t.stateNode!=null)ty(e,t,e.memoizedProps,a);else{if(typeof a!=`string`&&t.stateNode===null)throw Error(i(166));r=gg(hg.current),gg(pg.current),d_(t)?(a=t.stateNode,r=t.memoizedProps,a[af]=t,a.nodeValue!==r&&(t.flags|=4)):(a=(r.nodeType===9?r:r.ownerDocument).createTextNode(a),a[af]=t,t.stateNode=a)}return null;case 13:return W(J),a=t.memoizedState,t.flags&64?(t.lanes=r,t):(a=a!==null,r=!1,e===null?t.memoizedProps.fallback!==void 0&&d_(t):r=e.memoizedState!==null,a&&!r&&t.mode&2&&(e===null&&!0!==t.memoizedProps.unstable_avoidThisFallback||J.current&1?m2===0&&(m2=3):((m2===0||m2===3)&&(m2=4),u2===null||!(_2&0x7ffffff)&&!(e4&0x7ffffff)||u3(u2,d2))),(a||r)&&(t.flags|=4),null);case 4:return e_(),e===null&&nd(t.stateNode.containerInfo),null;case 10:return ah(t),null;case 17:return q(t.type)&&np(),null;case 19:if(W(J),(a=t.memoizedState)===null)return null;if(c=!!(t.flags&64),(l=a.rendering)===null){if(c)ny(a,!1);else{if(m2!==0||e!==null&&e.flags&64)for(e=t.child;e!==null;){if((l=r_(e))!==null){for(t.flags|=64,ny(a,!1),(c=l.updateQueue)!==null&&(t.updateQueue=c,t.flags|=4),a.lastEffect===null&&(t.firstEffect=null),t.lastEffect=a.lastEffect,a=r,r=t.child;r!==null;)c=r,e=a,c.flags&=2,c.nextEffect=null,c.firstEffect=null,c.lastEffect=null,(l=c.alternate)===null?(c.childLanes=0,c.lanes=e,c.child=null,c.memoizedProps=null,c.memoizedState=null,c.updateQueue=null,c.dependencies=null,c.stateNode=null):(c.childLanes=l.childLanes,c.lanes=l.lanes,c.child=l.child,c.memoizedProps=l.memoizedProps,c.memoizedState=l.memoizedState,c.updateQueue=l.updateQueue,c.type=l.type,e=l.dependencies,c.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return G(J,J.current&1|2),t.child}e=e.sibling}a.tail!==null&&lm()>i4&&(t.flags|=64,c=!0,ny(a,!1),t.lanes=33554432)}}else{if(!c){if((e=r_(l))!==null){if(t.flags|=64,c=!0,(r=e.updateQueue)!==null&&(t.updateQueue=r,t.flags|=4),ny(a,!0),a.tail===null&&a.tailMode===`hidden`&&!l.alternate&&!o_)return(t=t.lastEffect=a.lastEffect)!==null&&(t.nextEffect=null),null}else 2*lm()-a.renderingStartTime>i4&&r!==0x40000000&&(t.flags|=64,c=!0,ny(a,!1),t.lanes=33554432)}a.isBackwards?(l.sibling=t.child,t.child=l):((r=a.last)===null?t.child=l:r.sibling=l,a.last=l)}return a.tail===null?null:(r=a.tail,a.rendering=r,a.tail=r.sibling,a.lastEffect=t.lastEffect,a.renderingStartTime=lm(),r.sibling=null,t=J.current,G(J,c?t&1|2:t&1),r);case 23:case 24:return p3(),e!==null&&e.memoizedState!==null!=(t.memoizedState!==null)&&a.mode!==`unstable-defer-without-hiding`&&(t.flags|=4),null}throw Error(i(156,t.tag))}function iy(e){switch(e.tag){case 1:q(e.type)&&np();var t=e.flags;return t&4096?(e.flags=t&-4097|64,e):null;case 3:if(e_(),W(K),W(_f),m_(),(t=e.flags)&64)throw Error(i(285));return e.flags=t&-4097|64,e;case 5:return n_(e),null;case 13:return W(J),(t=e.flags)&4096?(e.flags=t&-4097|64,e):null;case 19:return W(J),null;case 4:return e_(),null;case 10:return ah(e),null;case 23:case 24:return p3(),null;default:return null}}function ay(e,t){try{var n=``,r=t;do n+=ce(r),r=r.return;while(r);var i=n}catch(e){i=`
Error generating stack: `+e.message+`
`+e.stack}return{value:e,source:t,stack:i}}function oy(e,t){try{console.error(t.value)}catch(e){setTimeout(function(){throw e})}}var sy=typeof WeakMap==`function`?WeakMap:Map;function cy(e,t,n){n=fh(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){o4||(o4=!0,s4=r),oy(e,t)},n}function ly(e,t,n){n=fh(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r==`function`){var i=t.value;n.payload=function(){return oy(e,t),r(i)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch==`function`&&(n.callback=function(){typeof r!=`function`&&(c4===null?c4=new Set([this]):c4.add(this),oy(e,t));var n=t.stack;this.componentDidCatch(t.value,{componentStack:n===null?``:n})}),n}var uy=typeof WeakSet==`function`?WeakSet:Set;function dy(e){var t=e.ref;if(t!==null){if(typeof t==`function`)try{t(null)}catch(t){f6(e,t)}else t.current=null}}function fy(e,t){switch(t.tag){case 0:case 11:case 15:case 22:return;case 1:if(t.flags&256&&e!==null){var n=e.memoizedProps,r=e.memoizedState;e=t.stateNode,t=e.getSnapshotBeforeUpdate(t.elementType===t.type?n:_m(t.type,n),r),e.__reactInternalSnapshotBeforeUpdate=t}return;case 3:t.flags&256&&_d(t.stateNode.containerInfo);return;case 5:case 6:case 4:case 17:return}throw Error(i(163))}function py(e,t,n){switch(n.tag){case 0:case 11:case 15:case 22:if(t=n.updateQueue,(t=t===null?null:t.lastEffect)!==null){e=t=t.next;do{if((e.tag&3)==3){var r=e.create;e.destroy=r()}e=e.next}while(e!==t)}if(t=n.updateQueue,(t=t===null?null:t.lastEffect)!==null){e=t=t.next;do{var a=e;r=a.next,(a=a.tag)&4&&a&1&&(l6(n,e),c6(n,e)),e=r}while(e!==t)}return;case 1:e=n.stateNode,n.flags&4&&(t===null?e.componentDidMount():(r=n.elementType===n.type?t.memoizedProps:_m(n.type,t.memoizedProps),e.componentDidUpdate(r,t.memoizedState,e.__reactInternalSnapshotBeforeUpdate))),(t=n.updateQueue)!==null&&gh(n,t,e);return;case 3:if((t=n.updateQueue)!==null){if(e=null,n.child!==null)switch(n.child.tag){case 5:case 1:e=n.child.stateNode}gh(n,t,e)}return;case 5:e=n.stateNode,t===null&&n.flags&4&&pd(n.type,n.memoizedProps)&&e.focus();return;case 6:case 4:case 12:return;case 13:n.memoizedState===null&&(n=n.alternate)!==null&&(n=n.memoizedState)!==null&&(n=n.dehydrated)!==null&&_i(n);return;case 19:case 17:case 20:case 21:case 23:case 24:return}throw Error(i(163))}function my(e,t){for(var n=e;;){if(n.tag===5){var r=n.stateNode;if(t)typeof(r=r.style).setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`;else{r=n.stateNode;var i=n.memoizedProps.style;i=i!=null&&i.hasOwnProperty(`display`)?i.display:null,r.style.display=_t(`display`,i)}}else if(n.tag===6)n.stateNode.nodeValue=t?``:n.memoizedProps;else if((n.tag!==23&&n.tag!==24||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}}function hy(e,t){if(cp&&typeof cp.onCommitFiberUnmount==`function`)try{cp.onCommitFiberUnmount(sp,t)}catch{}switch(t.tag){case 0:case 11:case 14:case 15:case 22:if((e=t.updateQueue)!==null&&(e=e.lastEffect)!==null){var n=e=e.next;do{var r=n,i=r.destroy;if(r=r.tag,i!==void 0){if(r&4)l6(t,n);else{r=t;try{i()}catch(e){f6(r,e)}}}n=n.next}while(n!==e)}break;case 1:if(dy(t),typeof(e=t.stateNode).componentWillUnmount==`function`)try{e.props=t.memoizedProps,e.state=t.memoizedState,e.componentWillUnmount()}catch(e){f6(t,e)}break;case 5:dy(t);break;case 4:r2(e,t)}}function gy(e){e.alternate=null,e.child=null,e.dependencies=null,e.firstEffect=null,e.lastEffect=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.return=null,e.updateQueue=null}function _y(e){return e.tag===5||e.tag===3||e.tag===4}function e2(e){e:{for(var t=e.return;t!==null;){if(_y(t))break e;t=t.return}throw Error(i(160))}var n=t;switch(t=n.stateNode,n.tag){case 5:var r=!1;break;case 3:case 4:t=t.containerInfo,r=!0;break;default:throw Error(i(161))}n.flags&16&&(mt(t,``),n.flags&=-17);e:t:for(n=e;;){for(;n.sibling===null;){if(n.return===null||_y(n.return)){n=null;break e}n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue t;n.child.return=n,n=n.child}if(!(n.flags&2)){n=n.stateNode;break}}r?t2(e,n,t):n2(e,n,t)}function t2(e,t,n){var r=e.tag,i=r===5||r===6;if(i)e=i?e.stateNode:e.stateNode.instance,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode).insertBefore(e,n):(t=n).appendChild(e),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=ud));else if(r!==4&&(e=e.child)!==null)for(t2(e,t,n),e=e.sibling;e!==null;)t2(e,t,n),e=e.sibling}function n2(e,t,n){var r=e.tag,i=r===5||r===6;if(i)e=i?e.stateNode:e.stateNode.instance,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child)!==null)for(n2(e,t,n),e=e.sibling;e!==null;)n2(e,t,n),e=e.sibling}function r2(e,t){for(var n=t,r=!1,a,o;;){if(!r){r=n.return;e:for(;;){if(r===null)throw Error(i(160));switch(a=r.stateNode,r.tag){case 5:o=!1;break e;case 3:case 4:a=a.containerInfo,o=!0;break e}r=r.return}r=!0}if(n.tag===5||n.tag===6){e:for(var s=e,c=n,l=c;;)if(hy(s,l),l.child!==null&&l.tag!==4)l.child.return=l,l=l.child;else{if(l===c)break;for(;l.sibling===null;){if(l.return===null||l.return===c)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}o?(s=a,c=n.stateNode,s.nodeType===8?s.parentNode.removeChild(c):s.removeChild(c)):a.removeChild(n.stateNode)}else if(n.tag===4){if(n.child!==null){a=n.stateNode.containerInfo,o=!0,n.child.return=n,n=n.child;continue}}else if(hy(e,n),n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;(n=n.return).tag===4&&(r=!1)}n.sibling.return=n.return,n=n.sibling}}function i2(e,t){switch(t.tag){case 0:case 11:case 14:case 15:case 22:var n=t.updateQueue;if((n=n===null?null:n.lastEffect)!==null){var r=n=n.next;do(r.tag&3)==3&&(e=r.destroy,r.destroy=void 0,e!==void 0&&e()),r=r.next;while(r!==n)}return;case 1:return;case 5:if((n=t.stateNode)!=null){r=t.memoizedProps;var a=e===null?r:e.memoizedProps;e=t.type;var o=t.updateQueue;if(t.updateQueue=null,o!==null){for(n[of]=r,e===`input`&&r.type===`radio`&&r.name!=null&&_e(n,r),rn(e,a),t=rn(e,r),a=0;a<o.length;a+=2){var s=o[a],c=o[a+1];s===`style`?en(n,c):s===`dangerouslySetInnerHTML`?pt(n,c):s===`children`?mt(n,c):x(n,s,c,t)}switch(e){case`input`:et(n,r);break;case`textarea`:st(n,r);break;case`select`:e=n._wrapperState.wasMultiple,n._wrapperState.wasMultiple=!!r.multiple,(o=r.value)==null?e!==!!r.multiple&&(r.defaultValue==null?it(n,!!r.multiple,r.multiple?[]:``,!1):it(n,!!r.multiple,r.defaultValue,!0)):it(n,!!r.multiple,o,!1)}}}return;case 6:if(t.stateNode===null)throw Error(i(162));t.stateNode.nodeValue=t.memoizedProps;return;case 3:(n=t.stateNode).hydrate&&(n.hydrate=!1,_i(n.containerInfo));return;case 12:return;case 13:t.memoizedState!==null&&(r4=lm(),my(t.child,!0)),a2(t);return;case 19:a2(t);return;case 17:return;case 23:case 24:my(t,t.memoizedState!==null);return}throw Error(i(163))}function a2(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new uy),t.forEach(function(t){var r=m6.bind(null,e,t);n.has(t)||(n.add(t),t.then(r,r))})}}function o2(e,t){return e!==null&&((e=e.memoizedState)===null||e.dehydrated!==null)&&(t=t.memoizedState)!==null&&t.dehydrated===null}var s2=Math.ceil,c2=S.ReactCurrentDispatcher,l2=S.ReactCurrentOwner,Z=0,u2=null,Q=null,d2=0,f2=0,p2=hf(0),m2=0,h2=null,g2=0,_2=0,e4=0,t4=0,n4=null,r4=0,i4=1/0;function a4(){i4=lm()+500}var $=null,o4=!1,s4=null,c4=null,l4=!1,u4=null,d4=90,f4=[],p4=[],m4=null,h4=0,g4=null,_4=-1,e3=0,t3=0,n3=null,r3=!1;function i3(){return Z&48?lm():_4===-1?_4=lm():_4}function a3(e){if(!((e=e.mode)&2))return 1;if(!(e&4))return um()===99?1:2;if(e3===0&&(e3=g2),gm.transition!==0){t3!==0&&(t3=n4===null?0:n4.pendingLanes),e=e3;var t=4186112&~t3;return(t&=-t)===0&&(e=4186112&~e,(t=e&-e)===0&&(t=8192)),t}return e=um(),Z&4&&e===98?e=ga(12,e3):(e=function(e){switch(e){case 99:return 15;case 98:return 10;case 97:case 96:return 8;case 95:return 2;default:return 0}}(e),e=ga(e,e3)),e}function o3(e,t,n){if(50<h4)throw h4=0,g4=null,Error(i(185));if((e=s3(e,t))===null)return null;to(e,t,n),e===u2&&(e4|=t,m2===4&&u3(e,d2));var r=um();t===1?Z&8&&!(Z&48)?d3(e):(c3(e,n),Z===0&&(a4(),mm())):(!(Z&4)||r!==98&&r!==99||(m4===null?m4=new Set([e]):m4.add(e)),c3(e,n)),n4=e}function s3(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,(n=e.alternate)!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}function c3(e,t){for(var n=e.callbackNode,r=e.suspendedLanes,a=e.pingedLanes,o=e.expirationTimes,s=e.pendingLanes;0<s;){var c=31-no(s),l=1<<c,u=o[c];if(u===-1){if((l&r)===0||(l&a)!==0){u=t,pa(l);var d=z;o[c]=10<=d?u+250:6<=d?u+5e3:-1}}else u<=t&&(e.expiredLanes|=l);s&=~l}if(r=ma(e,e===u2?d2:0),t=z,r===0)n!==null&&(n!==rm&&dp(n),e.callbackNode=null,e.callbackPriority=0);else{if(n!==null){if(e.callbackPriority===t)return;n!==rm&&dp(n)}t===15?(n=d3.bind(null,e),am===null?(am=[n],om=up(gp,hm)):am.push(n),n=rm):t===14?n=pm(99,d3.bind(null,e)):(n=function(e){switch(e){case 15:case 14:return 99;case 13:case 12:case 11:case 10:return 98;case 9:case 8:case 7:case 6:case 4:case 5:return 97;case 3:case 2:case 1:return 95;case 0:return 90;default:throw Error(i(358,e))}}(t),n=pm(n,l3.bind(null,e))),e.callbackPriority=t,e.callbackNode=n}}function l3(e){if(_4=-1,t3=e3=0,Z&48)throw Error(i(327));var t=e.callbackNode;if(s6()&&e.callbackNode!==t)return null;var n=ma(e,e===u2?d2:0);if(n===0)return null;var r=n,a=Z;Z|=16;var o=g3();(u2!==e||d2!==r)&&(a4(),m3(e,r));do try{t6();break}catch(t){h3(e,t)}while(1);if(ih(),c2.current=o,Z=a,Q===null?(u2=null,d2=0,r=m2):r=0,(g2&e4)!==0)m3(e,0);else if(r!==0){if(r===2&&(Z|=64,e.hydrate&&(e.hydrate=!1,_d(e.containerInfo)),(n=ha(e))!==0&&(r=_3(e,n))),r===1)throw t=h2,m3(e,0),u3(e,n),c3(e,lm()),t;switch(e.finishedWork=e.current.alternate,e.finishedLanes=n,r){case 0:case 1:throw Error(i(345));case 2:i6(e);break;case 3:if(u3(e,n),(n&62914560)===n&&(r=r4+500-lm(),10<r)){if(ma(e,0)!==0)break;if(((a=e.suspendedLanes)&n)!==n){i3(),e.pingedLanes|=e.suspendedLanes&a;break}e.timeoutHandle=hd(i6.bind(null,e),r);break}i6(e);break;case 4:if(u3(e,n),(n&4186112)===n)break;for(r=e.eventTimes,a=-1;0<n;){var s=31-no(n);o=1<<s,(s=r[s])>a&&(a=s),n&=~o}if(n=a,n=lm()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*s2(n/1960))-n,10<n){e.timeoutHandle=hd(i6.bind(null,e),n);break}i6(e);break;case 5:i6(e);break;default:throw Error(i(329))}}return c3(e,lm()),e.callbackNode===t?l3.bind(null,e):null}function u3(e,t){for(t&=~t4,t&=~e4,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-no(t),r=1<<n;e[n]=-1,t&=~r}}function d3(e){if(Z&48)throw Error(i(327));if(s6(),e===u2&&(e.expiredLanes&d2)!==0){var t=d2,n=_3(e,t);(g2&e4)!==0&&(t=ma(e,t),n=_3(e,t))}else t=ma(e,0),n=_3(e,t);if(e.tag!==0&&n===2&&(Z|=64,e.hydrate&&(e.hydrate=!1,_d(e.containerInfo)),(t=ha(e))!==0&&(n=_3(e,t))),n===1)throw n=h2,m3(e,0),u3(e,t),c3(e,lm()),n;return e.finishedWork=e.current.alternate,e.finishedLanes=t,i6(e),c3(e,lm()),null}function f3(e,t){G(p2,f2),f2|=t,g2|=t}function p3(){f2=p2.current,W(p2)}function m3(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,gd(n)),Q!==null)for(n=Q.return;n!==null;){var r=n;switch(r.tag){case 1:(r=r.type.childContextTypes)!=null&&np();break;case 3:e_(),W(K),W(_f),m_();break;case 5:n_(r);break;case 4:e_();break;case 13:case 19:W(J);break;case 10:ah(r);break;case 23:case 24:p3()}n=n.return}u2=e,Q=nb(e.current,null),d2=f2=g2=t,m2=0,h2=null,t4=e4=_2=0}function h3(e,t){do{var n=Q;try{if(ih(),h_.current=f0,t1){for(var r=Y.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}t1=!1}if(__=0,X=e1=Y=null,n1=!1,l2.current=null,n===null||n.return===null){m2=1,h2=t,Q=null;break}e:{var a=e,o=n.return,s=n,c=t;if(t=d2,s.flags|=2048,s.firstEffect=s.lastEffect=null,typeof c==`object`&&c&&typeof c.then==`function`){var l=c;if(!(s.mode&2)){var u=s.alternate;u?(s.updateQueue=u.updateQueue,s.memoizedState=u.memoizedState,s.lanes=u.lanes):(s.updateQueue=null,s.memoizedState=null)}var d=!!(J.current&1),f=o;do{var p;if(p=f.tag===13){var m=f.memoizedState;if(m!==null)p=m.dehydrated!==null;else{var h=f.memoizedProps;p=h.fallback===void 0?!1:!0!==h.unstable_avoidThisFallback||!d}}if(p){var g=f.updateQueue;if(g===null){var _=new Set;_.add(l),f.updateQueue=_}else g.add(l);if(!(f.mode&2)){if(f.flags|=64,s.flags|=16384,s.flags&=-2981,s.tag===1){if(s.alternate===null)s.tag=17;else{var v=fh(-1,1);v.tag=2,ph(s,v)}}s.lanes|=1;break e}c=void 0,s=t;var y=a.pingCache;if(y===null?(y=a.pingCache=new sy,c=new Set,y.set(l,c)):(c=y.get(l))===void 0&&(c=new Set,y.set(l,c)),!c.has(s)){c.add(s);var b=p6.bind(null,a,l,s);l.then(b,b)}f.flags|=4096,f.lanes=t;break e}f=f.return}while(f!==null);c=Error((le(s.type)||`A React component`)+` suspended while rendering, but no fallback UI was specified.

Add a <Suspense fallback=...> component higher in the tree to provide a loading indicator or placeholder to display.`)}m2!==5&&(m2=2),c=ay(c,s),f=o;do{switch(f.tag){case 3:a=c,f.flags|=4096,t&=-t,f.lanes|=t;var x=cy(f,a,t);mh(f,x);break e;case 1:a=c;var S=f.type,C=f.stateNode;if(!(f.flags&64)&&(typeof S.getDerivedStateFromError==`function`||C!==null&&typeof C.componentDidCatch==`function`&&(c4===null||!c4.has(C)))){f.flags|=4096,t&=-t,f.lanes|=t;var w=ly(f,a,t);mh(f,w);break e}}f=f.return}while(f!==null)}r6(n)}catch(e){t=e,Q===n&&n!==null&&(Q=n=n.return);continue}break}while(1)}function g3(){var e=c2.current;return c2.current=f0,e===null?f0:e}function _3(e,t){var n=Z;Z|=16;var r=g3();u2===e&&d2===t||m3(e,t);do try{e6();break}catch(t){h3(e,t)}while(1);if(ih(),Z=n,c2.current=r,Q!==null)throw Error(i(261));return u2=null,d2=0,m2}function e6(){for(;Q!==null;)n6(Q)}function t6(){for(;Q!==null&&!fp();)n6(Q)}function n6(e){var t=h6(e.alternate,e,f2);e.memoizedProps=e.pendingProps,t===null?r6(e):Q=t,l2.current=null}function r6(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&2048){if((n=iy(t))!==null){n.flags&=2047,Q=n;return}e!==null&&(e.firstEffect=e.lastEffect=null,e.flags|=2048)}else{if((n=ry(n,t,f2))!==null){Q=n;return}if((n=t).tag!==24&&n.tag!==23||n.memoizedState===null||f2&0x40000000||!(n.mode&4)){for(var r=0,i=n.child;i!==null;)r|=i.lanes|i.childLanes,i=i.sibling;n.childLanes=r}e!==null&&!(e.flags&2048)&&(e.firstEffect===null&&(e.firstEffect=t.firstEffect),t.lastEffect!==null&&(e.lastEffect!==null&&(e.lastEffect.nextEffect=t.firstEffect),e.lastEffect=t.lastEffect),1<t.flags&&(e.lastEffect===null?e.firstEffect=t:e.lastEffect.nextEffect=t,e.lastEffect=t))}if((t=t.sibling)!==null){Q=t;return}Q=t=e}while(t!==null);m2===0&&(m2=5)}function i6(e){var t=um();return fm(99,a6.bind(null,e,t)),null}function a6(e,t){do s6();while(u4!==null);if(Z&48)throw Error(i(327));var n=e.finishedWork;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(i(177));e.callbackNode=null;var r=n.lanes|n.childLanes,a=r,o=e.pendingLanes&~a;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=a,e.mutableReadLanes&=a,e.entangledLanes&=a,a=e.entanglements;for(var s=e.eventTimes,c=e.expirationTimes;0<o;){var l=31-no(o),u=1<<l;a[l]=0,s[l]=-1,c[l]=-1,o&=~u}if(m4!==null&&!(r&24)&&m4.has(e)&&m4.delete(e),e===u2&&(Q=u2=null,d2=0),1<n.flags?n.lastEffect===null?r=n:(n.lastEffect.nextEffect=n,r=n.firstEffect):r=n.firstEffect,r!==null){if(a=Z,Z|=32,l2.current=null,dd=so,s=au(),ou(s)){if(`selectionStart`in s)c={start:s.selectionStart,end:s.selectionEnd};else e:if(c=(c=s.ownerDocument)&&c.defaultView||window,(u=c.getSelection&&c.getSelection())&&u.rangeCount!==0){c=u.anchorNode,o=u.anchorOffset,l=u.focusNode,u=u.focusOffset;try{c.nodeType,l.nodeType}catch{c=null;break e}var d=0,f=-1,p=-1,m=0,h=0,g=s,_=null;t:for(;;){for(var v;g!==c||o!==0&&g.nodeType!==3||(f=d+o),g!==l||u!==0&&g.nodeType!==3||(p=d+u),g.nodeType===3&&(d+=g.nodeValue.length),(v=g.firstChild)!==null;)_=g,g=v;for(;;){if(g===s)break t;if(_===c&&++m===o&&(f=d),_===l&&++h===u&&(p=d),(v=g.nextSibling)!==null)break;g=_,_=g.parentNode}g=v}c=f===-1||p===-1?null:{start:f,end:p}}else c=null;c||={start:0,end:0}}else c=null;fd={focusedElem:s,selectionRange:c},so=!1,n3=null,r3=!1,$=r;do try{o6()}catch(e){if($===null)throw Error(i(330));f6($,e),$=$.nextEffect}while($!==null);n3=null,$=r;do try{for(s=e;$!==null;){var y=$.flags;if(y&16&&mt($.stateNode,``),y&128){var b=$.alternate;if(b!==null){var x=b.ref;x!==null&&(typeof x==`function`?x(null):x.current=null)}}switch(y&1038){case 2:e2($),$.flags&=-3;break;case 6:e2($),$.flags&=-3,i2($.alternate,$);break;case 1024:$.flags&=-1025;break;case 1028:$.flags&=-1025,i2($.alternate,$);break;case 4:i2($.alternate,$);break;case 8:c=$,r2(s,c);var S=c.alternate;gy(c),S!==null&&gy(S)}$=$.nextEffect}}catch(e){if($===null)throw Error(i(330));f6($,e),$=$.nextEffect}while($!==null);if(x=fd,b=au(),y=x.focusedElem,s=x.selectionRange,b!==y&&y&&y.ownerDocument&&iu(y.ownerDocument.documentElement,y)){for(s!==null&&ou(y)&&(b=s.start,(x=s.end)===void 0&&(x=b),(`selectionStart`in y)?(y.selectionStart=b,y.selectionEnd=Math.min(x,y.value.length)):(x=(b=y.ownerDocument||document)&&b.defaultView||window).getSelection&&(x=x.getSelection(),c=y.textContent.length,S=Math.min(s.start,c),s=s.end===void 0?S:Math.min(s.end,c),!x.extend&&S>s&&(c=s,s=S,S=c),c=ru(y,S),o=ru(y,s),c&&o&&(x.rangeCount!==1||x.anchorNode!==c.node||x.anchorOffset!==c.offset||x.focusNode!==o.node||x.focusOffset!==o.offset)&&((b=b.createRange()).setStart(c.node,c.offset),x.removeAllRanges(),S>s?(x.addRange(b),x.extend(o.node,o.offset)):(b.setEnd(o.node,o.offset),x.addRange(b))))),b=[],x=y;x=x.parentNode;)x.nodeType===1&&b.push({element:x,left:x.scrollLeft,top:x.scrollTop});for(typeof y.focus==`function`&&y.focus(),y=0;y<b.length;y++)x=b[y],x.element.scrollLeft=x.left,x.element.scrollTop=x.top}so=!!dd,fd=dd=null,e.current=n,$=r;do try{for(y=e;$!==null;){var C=$.flags;if(C&36&&py(y,$.alternate,$),C&128){b=void 0;var w=$.ref;if(w!==null){var T=$.stateNode;$.tag,b=T,typeof w==`function`?w(b):w.current=b}}$=$.nextEffect}}catch(e){if($===null)throw Error(i(330));f6($,e),$=$.nextEffect}while($!==null);$=null,im(),Z=a}else e.current=n;if(l4)l4=!1,u4=e,d4=t;else for($=r;$!==null;)t=$.nextEffect,$.nextEffect=null,$.flags&8&&(C=$,C.sibling=null,C.stateNode=null),$=t;if((r=e.pendingLanes)===0&&(c4=null),r===1?e===g4?h4++:(h4=0,g4=e):h4=0,n=n.stateNode,cp&&typeof cp.onCommitFiberRoot==`function`)try{cp.onCommitFiberRoot(sp,n,void 0,(n.current.flags&64)==64)}catch{}if(c3(e,lm()),o4)throw o4=!1,e=s4,s4=null,e;return Z&8||mm(),null}function o6(){for(;$!==null;){var e=$.alternate;r3||n3===null||($.flags&8?pr($,n3)&&(r3=!0):$.tag===13&&o2(e,$)&&pr($,n3)&&(r3=!0));var t=$.flags;t&256&&fy(e,$),!(t&512)||l4||(l4=!0,pm(97,function(){return s6(),null})),$=$.nextEffect}}function s6(){if(d4!==90){var e=97<d4?97:d4;return d4=90,fm(e,u6)}return!1}function c6(e,t){f4.push(t,e),l4||(l4=!0,pm(97,function(){return s6(),null}))}function l6(e,t){p4.push(t,e),l4||(l4=!0,pm(97,function(){return s6(),null}))}function u6(){if(u4===null)return!1;var e=u4;if(u4=null,Z&48)throw Error(i(331));var t=Z;Z|=32;var n=p4;p4=[];for(var r=0;r<n.length;r+=2){var a=n[r],o=n[r+1],s=a.destroy;if(a.destroy=void 0,typeof s==`function`)try{s()}catch(e){if(o===null)throw Error(i(330));f6(o,e)}}for(n=f4,f4=[],r=0;r<n.length;r+=2){a=n[r],o=n[r+1];try{var c=a.create;a.destroy=c()}catch(e){if(o===null)throw Error(i(330));f6(o,e)}}for(c=e.current.firstEffect;c!==null;)e=c.nextEffect,c.nextEffect=null,c.flags&8&&(c.sibling=null,c.stateNode=null),c=e;return Z=t,mm(),!0}function d6(e,t,n){t=ay(n,t),t=cy(e,t,1),ph(e,t),t=i3(),(e=s3(e,1))!==null&&(to(e,1,t),c3(e,t))}function f6(e,t){if(e.tag===3)d6(e,e,t);else for(var n=e.return;n!==null;){if(n.tag===3){d6(n,e,t);break}if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(c4===null||!c4.has(r))){e=ay(t,e);var i=ly(n,e,1);if(ph(n,i),i=i3(),(n=s3(n,1))!==null)to(n,1,i),c3(n,i);else if(typeof r.componentDidCatch==`function`&&(c4===null||!c4.has(r)))try{r.componentDidCatch(t,e)}catch{}break}}n=n.return}}function p6(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=i3(),e.pingedLanes|=e.suspendedLanes&n,u2===e&&(d2&n)===n&&(m2===4||m2===3&&(d2&62914560)===d2&&500>lm()-r4?m3(e,0):t4|=n),c3(e,t)}function m6(e,t){var n=e.stateNode;n!==null&&n.delete(t),(t=0)==0&&((t=e.mode)&2?t&4?(e3===0&&(e3=g2),(t=_a(62914560&~e3))===0&&(t=4194304)):t=um()===99?1:2:t=1),n=i3(),(e=s3(e,t))!==null&&(to(e,t,n),c3(e,n))}var h6=function(e,t,n){var r=t.lanes;if(e!==null){if(e.memoizedProps!==t.pendingProps||K.current)_0=!0;else if((n&r)!==0)_0=!!(e.flags&16384);else{switch(_0=!1,t.tag){case 3:lv(t),f_();break;case 5:t_(t);break;case 1:q(t.type)&&ap(t);break;case 4:_g(t,t.stateNode.containerInfo);break;case 10:r=t.memoizedProps.value;var a=t.type._context;G(eh,a._currentValue),a._currentValue=r;break;case 13:if(t.memoizedState!==null)return(n&t.child.childLanes)===0?(G(J,J.current&1),(t=gv(e,t,n))===null?null:t.sibling):dv(e,t,n);G(J,J.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&64){if(r)return hv(e,t,n);t.flags|=64}if((a=t.memoizedState)!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),G(J,J.current),r)break;return null;case 23:case 24:return t.lanes=0,iv(e,t,n)}return gv(e,t,n)}}else _0=!1;switch(t.lanes=0,t.tag){case 2:if(r=t.type,e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2),e=t.pendingProps,a=tp(t,_f.current),sh(t,n),a=a1(null,t,r,e,a,n),t.flags|=1,typeof a==`object`&&a&&typeof a.render==`function`&&a.$$typeof===void 0){if(t.tag=1,t.memoizedState=null,t.updateQueue=null,q(r)){var o=!0;ap(t)}else o=!1;t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,uh(t);var s=r.getDerivedStateFromProps;typeof s==`function`&&eg(t,r,s,e),a.updater=tg,t.stateNode=a,a._reactInternals=t,ag(t,r,e,n),t=cv(null,t,r,!0,o,n)}else t.tag=0,ev(null,t,a,n),t=t.child;return t;case 16:a=t.elementType;e:{switch(e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2),e=t.pendingProps,o=a._init,a=o(a._payload),t.type=a,o=t.tag=tb(a),e=_m(a,e),o){case 0:t=ov(null,t,a,e,n);break e;case 1:t=sv(null,t,a,e,n);break e;case 11:t=tv(null,t,a,e,n);break e;case 14:t=nv(null,t,a,_m(a.type,e),r,n);break e}throw Error(i(306,a,``))}return t;case 0:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:_m(r,a),ov(e,t,r,a,n);case 1:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:_m(r,a),sv(e,t,r,a,n);case 3:if(lv(t),r=t.updateQueue,e===null||r===null)throw Error(i(282));if(r=t.pendingProps,a=t.memoizedState,a=a===null?null:a.element,dh(e,t),hh(t,r,null,n),(r=t.memoizedState.element)===a)f_(),t=gv(e,t,n);else{if(a=t.stateNode,(o=a.hydrate)&&(a_=ef(t.stateNode.containerInfo.firstChild),i_=t,o=o_=!0),o){if((e=a.mutableSourceEagerHydrationData)!=null)for(a=0;a<e.length;a+=2)o=e[a],o._workInProgressVersionPrimary=e[a+1],p_.push(o);for(n=dg(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|1024,n=n.sibling}else ev(e,t,r,n),f_();t=t.child}return t;case 5:return t_(t),e===null&&l_(t),r=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,s=a.children,md(r,a)?s=null:o!==null&&md(r,o)&&(t.flags|=16),av(e,t),ev(e,t,s,n),t.child;case 6:return e===null&&l_(t),null;case 13:return dv(e,t,n);case 4:return _g(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ug(t,null,r,n):ev(e,t,r,n),t.child;case 11:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:_m(r,a),tv(e,t,r,a,n);case 7:return ev(e,t,t.pendingProps,n),t.child;case 8:case 12:return ev(e,t,t.pendingProps.children,n),t.child;case 10:e:{r=t.type._context,a=t.pendingProps,s=t.memoizedProps,o=a.value;var c=t.type._context;if(G(eh,c._currentValue),c._currentValue=o,s!==null){if(c=s.value,(o=_l(c,o)?0:(typeof r._calculateChangedBits==`function`?r._calculateChangedBits(c,o):0x3fffffff)|0)==0){if(s.children===a.children&&!K.current){t=gv(e,t,n);break e}}else for((c=t.child)!==null&&(c.return=t);c!==null;){var l=c.dependencies;if(l!==null){s=c.child;for(var u=l.firstContext;u!==null;){if(u.context===r&&(u.observedBits&o)!==0){c.tag===1&&(u=fh(-1,n&-n),u.tag=2,ph(c,u)),c.lanes|=n,(u=c.alternate)!==null&&(u.lanes|=n),oh(c.return,n),l.lanes|=n;break}u=u.next}}else s=c.tag===10&&c.type===t.type?null:c.child;if(s!==null)s.return=c;else for(s=c;s!==null;){if(s===t){s=null;break}if((c=s.sibling)!==null){c.return=s.return,s=c;break}s=s.return}c=s}}ev(e,t,a.children,n),t=t.child}return t;case 9:return a=t.type,o=t.pendingProps,r=o.children,sh(t,n),a=ch(a,o.unstable_observedBits),r=r(a),t.flags|=1,ev(e,t,r,n),t.child;case 14:return a=t.type,o=_m(a,t.pendingProps),o=_m(a.type,o),nv(e,t,a,o,r,n);case 15:return rv(e,t,t.type,t.pendingProps,r,n);case 17:return r=t.type,a=t.pendingProps,a=t.elementType===r?a:_m(r,a),e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2),t.tag=1,q(r)?(e=!0,ap(t)):e=!1,sh(t,n),rg(t,r,a),ag(t,r,a,n),cv(null,t,r,!0,e,n);case 19:return hv(e,t,n);case 23:case 24:return iv(e,t,n)}throw Error(i(156,t.tag))};function g6(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.flags=0,this.lastEffect=this.firstEffect=this.nextEffect=null,this.childLanes=this.lanes=0,this.alternate=null}function _6(e,t,n,r){return new g6(e,t,n,r)}function eb(e){return!(!(e=e.prototype)||!e.isReactComponent)}function tb(e){if(typeof e==`function`)return+!!eb(e);if(e!=null){if((e=e.$$typeof)===A)return 11;if(e===M)return 14}return 2}function nb(e,t){var n=e.alternate;return n===null?(n=_6(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.nextEffect=null,n.firstEffect=null,n.lastEffect=null),n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function rb(e,t,n,r,a,o){var s=2;if(r=e,typeof e==`function`)eb(e)&&(s=1);else if(typeof e==`string`)s=5;else e:switch(e){case T:return ib(n.children,a,o,t);case P:s=8,a|=16;break;case E:s=8,a|=1;break;case D:return e=_6(12,n,t,a|8),e.elementType=D,e.type=D,e.lanes=o,e;case j:return e=_6(13,n,t,a),e.type=j,e.elementType=j,e.lanes=o,e;case ee:return e=_6(19,n,t,a),e.elementType=ee,e.lanes=o,e;case F:return ab(n,a,o,t);case re:return e=_6(24,n,t,a),e.elementType=re,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case O:s=10;break e;case k:s=9;break e;case A:s=11;break e;case M:s=14;break e;case N:s=16,r=null;break e;case te:s=22;break e}throw Error(i(130,e==null?e:typeof e,``))}return t=_6(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function ib(e,t,n,r){return e=_6(7,e,r,t),e.lanes=n,e}function ab(e,t,n,r){return e=_6(23,e,r,t),e.elementType=F,e.lanes=n,e}function ob(e,t,n){return e=_6(6,e,null,t),e.lanes=n,e}function sb(e,t,n){return t=_6(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function cb(e,t,n){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.pendingContext=this.context=null,this.hydrate=n,this.callbackNode=null,this.callbackPriority=0,this.eventTimes=eo(0),this.expirationTimes=eo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=eo(0),this.mutableSourceEagerHydrationData=null}function lb(e,t,n,r){var a=t.current,o=i3(),s=a3(a);e:if(n){n=n._reactInternals;t:{if(lr(n)!==n||n.tag!==1)throw Error(i(170));var c=n;do{switch(c.tag){case 3:c=c.stateNode.context;break t;case 1:if(q(c.type)){c=c.stateNode.__reactInternalMemoizedMergedChildContext;break t}}c=c.return}while(c!==null);throw Error(i(171))}if(n.tag===1){var l=n.type;if(q(l)){n=ip(n,l,c);break e}}n=c}else n=gf;return t.context===null?t.context=n:t.pendingContext=n,t=fh(o,s),t.payload={element:e},(r=r===void 0?null:r)!==null&&(t.callback=r),ph(a,t),o3(a,s,o),s}function ub(e){return(e=e.current).child?(e.child.tag,e.child.stateNode):null}function db(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function fb(e,t){db(e,t),(e=e.alternate)&&db(e,t)}function pb(e,t,n){var r=n!=null&&n.hydrationOptions!=null&&n.hydrationOptions.mutableSources||null;if(n=new cb(e,t,n!=null&&!0===n.hydrate),t=_6(3,null,null,t===2?7:t===1?3:0),n.current=t,t.stateNode=n,uh(t),e[sf]=n.current,nd(e.nodeType===8?e.parentNode:e),r)for(e=0;e<r.length;e++){t=r[e];var i=t._getVersion;i=i(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,i]:n.mutableSourceEagerHydrationData.push(t,i)}this._internalRoot=n}pb.prototype.render=function(e){lb(e,this._internalRoot,null,null)},pb.prototype.unmount=function(){var e=this._internalRoot,t=e.containerInfo;lb(null,e,null,function(){t[sf]=null})},mr=function(e){e.tag===13&&(o3(e,4,i3()),fb(e,4))},hr=function(e){e.tag===13&&(o3(e,67108864,i3()),fb(e,67108864))},gr=function(e){if(e.tag===13){var t=i3(),n=a3(e);o3(e,n,t),fb(e,n)}},_r=function(e,t){return t()},on=function(e,t,n){switch(t){case`input`:if(et(e,n),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name=`+JSON.stringify(``+t)+`][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=ff(r);if(!a)throw Error(i(90));pe(r),et(r,a)}}}break;case`textarea`:st(e,n);break;case`select`:(t=n.value)!=null&&it(e,!!n.multiple,t,!1)}},un=function(e,t){var n=Z;Z|=1;try{return e(t)}finally{(Z=n)===0&&(a4(),mm())}},dn=function(e,t,n,r,i){var a=Z;Z|=4;try{return fm(98,e.bind(null,t,n,r,i))}finally{(Z=a)===0&&(a4(),mm())}},fn=function(){!(Z&49)&&(function(){if(m4!==null){var e=m4;m4=null,e.forEach(function(e){e.expiredLanes|=24&e.pendingLanes,c3(e,lm())})}mm()}(),s6())},pn=function(e,t){var n=Z;Z|=2;try{return e(t)}finally{(Z=n)===0&&(a4(),mm())}};var mb={findFiberByHostInstance:lf,bundleType:0,version:`17.0.2`,rendererPackageName:`react-dom`},hb={bundleType:mb.bundleType,version:mb.version,rendererPackageName:mb.rendererPackageName,rendererConfig:mb.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:S.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return(e=fr(e))===null?null:e.stateNode},findFiberByHostInstance:mb.findFiberByHostInstance||function(){return null},findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var gb=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gb.isDisabled&&gb.supportsFiber)try{sp=gb.inject(hb),cp=gb}catch{}}e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):Error(i(268,Object.keys(e)));return e=fr(t),e=e===null?null:e.stateNode},e.flushSync=function(e,t){var n=Z;if(n&48)return e(t);Z|=1;try{if(e)return fm(99,e.bind(null,t))}finally{Z=n,mm()}},e.render=function(e,t,n){if(!(t&&(t.nodeType===1||t.nodeType===9||t.nodeType===11||t.nodeType===8&&t.nodeValue===` react-mount-point-unstable `)))throw Error(i(200));return function(e,t,n,r,i){var a=n._reactRootContainer;if(a){var o=a._internalRoot;if(typeof i==`function`){var s=i;i=function(){var e=ub(o);s.call(e)}}lb(t,o,e,i)}else{if(a=n._reactRootContainer=function(e,t){if(!(t||=!(!(t=e?e.nodeType===9?e.documentElement:e.firstChild:null)||t.nodeType!==1||!t.hasAttribute(`data-reactroot`))))for(var n;n=e.lastChild;)e.removeChild(n);return new pb(e,0,t?{hydrate:!0}:void 0)}(n,r),o=a._internalRoot,typeof i==`function`){var c=i;i=function(){var e=ub(o);c.call(e)}}(function(e,t){var n=Z;Z&=-2,Z|=8;try{return e(t)}finally{(Z=n)===0&&(a4(),mm())}})(function(){lb(t,o,e,i)})}return ub(o)}(null,e,t,!1,n)}})),n=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=t(d()),_=t(n());function v(e,t){return v=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},v(e,t)}function y(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,v(e,t)}var b=e(((e,t)=>{t.exports=`SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`})),x=e(((e,t)=>{var n=b();function r(){}function i(){}i.resetWarningCache=r,t.exports=function(){function e(e,t,r,i,a,o){if(o!==n){var s=Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw s.name=`Invariant Violation`,s}}e.isRequired=e;function t(){return e}var a={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:i,resetWarningCache:r};return a.PropTypes=a,a}})),S=t(e(((e,t)=>{t.exports=x()()}))());function C(){return(C=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(null,arguments)}function w(e){return e.charAt(0)===`/`}function T(e,t){for(var n=t,r=n+1,i=e.length;r<i;n+=1,r+=1)e[n]=e[r];e.pop()}function E(e){return e.valueOf?e.valueOf():Object.prototype.valueOf.call(e)}function D(e,t){if(e===t)return!0;if(e==null||t==null)return!1;if(Array.isArray(e))return Array.isArray(t)&&e.length===t.length&&e.every(function(e,n){return D(e,t[n])});if(typeof e==`object`||typeof t==`object`){var n=E(e),r=E(t);return n!==e||r!==t?D(n,r):Object.keys(Object.assign({},e,t)).every(function(n){return D(e[n],t[n])})}return!1}var O=`Invariant failed`;function k(e,t){if(!e)throw Error(O)}function A(e){var t=e.pathname,n=e.search,r=e.hash,i=t||`/`;return n&&n!==`?`&&(i+=n.charAt(0)===`?`?n:`?`+n),r&&r!==`#`&&(i+=r.charAt(0)===`#`?r:`#`+r),i}function j(e,t,n,r){var i;typeof e==`string`?(i=function(e){var t=e||`/`,n=``,r=``,i=t.indexOf(`#`);i!==-1&&(r=t.substr(i),t=t.substr(0,i));var a=t.indexOf(`?`);return a!==-1&&(n=t.substr(a),t=t.substr(0,a)),{pathname:t,search:n===`?`?``:n,hash:r===`#`?``:r}}(e),i.state=t):((i=C({},e)).pathname===void 0&&(i.pathname=``),i.search?i.search.charAt(0)!==`?`&&(i.search=`?`+i.search):i.search=``,i.hash?i.hash.charAt(0)!==`#`&&(i.hash=`#`+i.hash):i.hash=``,t!==void 0&&i.state===void 0&&(i.state=t));try{i.pathname=decodeURI(i.pathname)}catch(e){throw e instanceof URIError?URIError(`Pathname "`+i.pathname+`" could not be decoded. This is likely caused by an invalid percent-encoding.`):e}return n&&(i.key=n),r?i.pathname?i.pathname.charAt(0)!==`/`&&(i.pathname=function(e,t){t===void 0&&(t=``);var n=e&&e.split(`/`)||[],r=t&&t.split(`/`)||[],i=e&&w(e),a=t&&w(t),o=i||a;if(e&&w(e)?r=n:n.length&&(r.pop(),r=r.concat(n)),!r.length)return`/`;var s;if(r.length){var c=r[r.length-1];s=c===`.`||c===`..`||c===``}else s=!1;for(var l=0,u=r.length;u>=0;u--){var d=r[u];d===`.`?T(r,u):d===`..`?(T(r,u),l++):l&&(T(r,u),l--)}if(!o)for(;l--;)r.unshift(`..`);!o||r[0]===``||r[0]&&w(r[0])||r.unshift(``);var f=r.join(`/`);return s&&f.substr(-1)!==`/`&&(f+=`/`),f}(i.pathname,r.pathname)):i.pathname=r.pathname:i.pathname||(i.pathname=`/`),i}var ee=!!(typeof window<`u`&&window.document&&window.document.createElement);function M(e,t){t(window.confirm(e))}var N=`popstate`,te=`hashchange`;function ne(){try{return window.history.state||{}}catch{return{}}}var P=e(((e,t)=>{t.exports=Array.isArray||function(e){return Object.prototype.toString.call(e)==`[object Array]`}})),r=e(((e,t)=>{var n=P();t.exports=m,t.exports.parse=i,t.exports.compile=function(e,t){return c(i(e,t),t)},t.exports.tokensToFunction=c,t.exports.tokensToRegExp=p;var r=RegExp(`(\\\\.)|([\\/.])?(?:(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?|(\\*))`,`g`);function i(e,t){for(var n=[],i=0,o=0,s=``,c=t&&t.delimiter||`/`,l;(l=r.exec(e))!=null;){var d=l[0],f=l[1],p=l.index;if(s+=e.slice(o,p),o=p+d.length,f)s+=f[1];else{var m=e[o],h=l[2],g=l[3],_=l[4],v=l[5],y=l[6],b=l[7];s&&=(n.push(s),``);var x=h!=null&&m!=null&&m!==h,S=y===`+`||y===`*`,C=y===`?`||y===`*`,w=h||c,T=_||v,E=h||(typeof n[n.length-1]==`string`?n[n.length-1]:``);n.push({name:g||i++,prefix:h||``,delimiter:w,optional:C,repeat:S,partial:x,asterisk:!!b,pattern:T?u(T):b?`.*`:a(w,E)})}}return o<e.length&&(s+=e.substr(o)),s&&n.push(s),n}function a(e,t){return!t||t.indexOf(e)>-1?`[^`+l(e)+`]+?`:l(t)+`|(?:(?!`+l(t)+`)[^`+l(e)+`])+?`}function o(e){return encodeURI(e).replace(/[\/?#]/g,function(e){return`%`+e.charCodeAt(0).toString(16).toUpperCase()})}function s(e){return encodeURI(e).replace(/[?#]/g,function(e){return`%`+e.charCodeAt(0).toString(16).toUpperCase()})}function c(e,t){for(var r=Array(e.length),i=0;i<e.length;i++)typeof e[i]==`object`&&(r[i]=RegExp(`^(?:`+e[i].pattern+`)$`,f(t)));return function(t,i){for(var a=``,c=t||{},l=(i||{}).pretty?o:encodeURIComponent,u=0;u<e.length;u++){var d=e[u];if(typeof d==`string`)a+=d;else{var f=c[d.name],p;if(f==null){if(d.optional){d.partial&&(a+=d.prefix);continue}throw TypeError(`Expected "`+d.name+`" to be defined`)}if(n(f)){if(!d.repeat)throw TypeError(`Expected "`+d.name+'" to not repeat, but received `'+JSON.stringify(f)+"`");if(f.length===0){if(d.optional)continue;throw TypeError(`Expected "`+d.name+`" to not be empty`)}for(var m=0;m<f.length;m++){if(p=l(f[m]),!r[u].test(p))throw TypeError(`Expected all "`+d.name+`" to match "`+d.pattern+'", but received `'+JSON.stringify(p)+"`");a+=(m===0?d.prefix:d.delimiter)+p}}else{if(p=d.asterisk?s(f):l(f),!r[u].test(p))throw TypeError(`Expected "`+d.name+`" to match "`+d.pattern+`", but received "`+p+`"`);a+=d.prefix+p}}}return a}}function l(e){return e.replace(/([.+*?=^!:${}()[\]|\/\\])/g,`\\$1`)}function u(e){return e.replace(/([=!:$\/()])/g,`\\$1`)}function d(e,t){return e.keys=t,e}function f(e){return e&&e.sensitive?``:`i`}function p(e,t,r){n(t)||(r=t||r,t=[]),r||={};for(var i=r.strict,a=r.end!==!1,o=``,s=0;s<e.length;s++){var c=e[s];if(typeof c==`string`)o+=l(c);else{var u=l(c.prefix),p=`(?:`+c.pattern+`)`;t.push(c),c.repeat&&(p+=`(?:`+u+p+`)*`),p=c.optional?c.partial?u+`(`+p+`)?`:`(?:`+u+`(`+p+`))?`:u+`(`+p+`)`,o+=p}}var m=l(r.delimiter||`/`),h=o.slice(-m.length)===m;return i||(o=(h?o.slice(0,-m.length):o)+`(?:`+m+`(?=$))?`),o+=a?`$`:i&&h?``:`(?=`+m+`|$)`,d(RegExp(`^`+o,f(r)),t)}function m(e,t,r){return n(t)||(r=t||r,t=[]),r||={},e instanceof RegExp?function(e,t){var n=e.source.match(/\((?!\?)/g);if(n)for(var r=0;r<n.length;r++)t.push({name:r,prefix:null,delimiter:null,optional:!1,repeat:!1,partial:!1,asterisk:!1,pattern:null});return d(e,t)}(e,t):n(e)?function(e,t,n){for(var r=[],i=0;i<e.length;i++)r.push(m(e[i],t,n).source);return d(RegExp(`(?:`+r.join(`|`)+`)`,f(n)),t)}(e,t,r):function(e,t,n){return p(i(e,n),t,n)}(e,t,r)}})),re=e((e=>{})),I=e(((e,t)=>{t.exports=re()})),L=t(r());I();function R(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}var ie=e((e=>{var t=typeof Symbol==`function`&&Symbol.for,n=t?Symbol.for(`react.element`):60103,r=t?Symbol.for(`react.portal`):60106,i=t?Symbol.for(`react.fragment`):60107,a=t?Symbol.for(`react.strict_mode`):60108,o=t?Symbol.for(`react.profiler`):60114,s=t?Symbol.for(`react.provider`):60109,c=t?Symbol.for(`react.context`):60110,l=t?Symbol.for(`react.async_mode`):60111,u=t?Symbol.for(`react.concurrent_mode`):60111,d=t?Symbol.for(`react.forward_ref`):60112,f=t?Symbol.for(`react.suspense`):60113,p=t?Symbol.for(`react.suspense_list`):60120,m=t?Symbol.for(`react.memo`):60115,h=t?Symbol.for(`react.lazy`):60116,g=t?Symbol.for(`react.block`):60121,_=t?Symbol.for(`react.fundamental`):60117,v=t?Symbol.for(`react.responder`):60118,y=t?Symbol.for(`react.scope`):60119;function b(e){if(typeof e==`object`&&e){var t=e.$$typeof;switch(t){case n:switch(e=e.type){case l:case u:case i:case o:case a:case f:return e;default:switch(e&&=e.$$typeof){case c:case d:case h:case m:case s:return e;default:return t}}case r:return t}}}function x(e){return b(e)===u}e.AsyncMode=l,e.ConcurrentMode=u,e.ContextConsumer=c,e.ContextProvider=s,e.Element=n,e.ForwardRef=d,e.Fragment=i,e.Lazy=h,e.Memo=m,e.Portal=r,e.Profiler=o,e.StrictMode=a,e.Suspense=f,e.isAsyncMode=function(e){return x(e)||b(e)===l},e.isConcurrentMode=x,e.isContextConsumer=function(e){return b(e)===c},e.isContextProvider=function(e){return b(e)===s},e.isElement=function(e){return typeof e==`object`&&!!e&&e.$$typeof===n},e.isForwardRef=function(e){return b(e)===d},e.isFragment=function(e){return b(e)===i},e.isLazy=function(e){return b(e)===h},e.isMemo=function(e){return b(e)===m},e.isPortal=function(e){return b(e)===r},e.isProfiler=function(e){return b(e)===o},e.isStrictMode=function(e){return b(e)===a},e.isSuspense=function(e){return b(e)===f},e.isValidElementType=function(e){return typeof e==`string`||typeof e==`function`||e===i||e===u||e===o||e===a||e===f||e===p||typeof e==`object`&&!!e&&(e.$$typeof===h||e.$$typeof===m||e.$$typeof===s||e.$$typeof===c||e.$$typeof===d||e.$$typeof===_||e.$$typeof===v||e.$$typeof===y||e.$$typeof===g)},e.typeOf=b})),ae=e(((e,t)=>{t.exports=ie()})),oe=t(e(((e,t)=>{var n=ae(),r={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},i={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},a={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},o={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},s={};s[n.ForwardRef]=a,s[n.Memo]=o;function c(e){return n.isMemo(e)?o:s[e.$$typeof]||r}var l=Object.defineProperty,u=Object.getOwnPropertyNames,d=Object.getOwnPropertySymbols,f=Object.getOwnPropertyDescriptor,p=Object.getPrototypeOf,m=Object.prototype;function h(e,t,n){if(typeof t!=`string`){if(m){var r=p(t);r&&r!==m&&h(e,r,n)}var a=u(t);d&&(a=a.concat(d(t)));for(var o=c(e),s=c(t),g=0;g<a.length;++g){var _=a[g];if(!i[_]&&!(n&&n[_])&&!(s&&s[_])&&!(o&&o[_])){var v=f(t,_);try{l(e,_,v)}catch{}}}}return e}t.exports=h}))()),se=0x3fffffff,ce=typeof globalThis<`u`?globalThis:typeof window<`u`?window:typeof global<`u`?global:{},le=g.createContext||function(e,t){var n,r,i=`__create-react-context-`+function(){var e=`__global_unique_id__`;return ce[e]=(ce[e]||0)+1}()+`__`,a=function(e){y(n,e);function n(){var t,n=[...arguments];return t=e.call.apply(e,[this].concat(n))||this,t.emitter=function(e){var t=[];return{on:function(e){t.push(e)},off:function(e){t=t.filter(function(t){return t!==e})},get:function(){return e},set:function(n,r){e=n,t.forEach(function(t){return t(e,r)})}}}(t.props.value),t}var r=n.prototype;return r.getChildContext=function(){var e={};return e[i]=this.emitter,e},r.componentWillReceiveProps=function(e){if(this.props.value!==e.value){var n=this.props.value,r=e.value,i;(function(e,t){return e===t?e!==0||1/e==1/t:e!==e&&t!==t})(n,r)?i=0:(i=typeof t==`function`?t(n,r):se,(i|=0)!=0&&this.emitter.set(e.value,i))}},r.render=function(){return this.props.children},n}(g.Component);a.childContextTypes=(n={},n[i]=S.default.object.isRequired,n);var o=function(t){y(n,t);function n(){var e,n=[...arguments];return e=t.call.apply(t,[this].concat(n))||this,e.observedBits=void 0,e.state={value:e.getValue()},e.onUpdate=function(t,n){(e.observedBits|0)&n&&e.setState({value:e.getValue()})},e}var r=n.prototype;return r.componentWillReceiveProps=function(e){var t=e.observedBits;this.observedBits=t??se},r.componentDidMount=function(){this.context[i]&&this.context[i].on(this.onUpdate);var e=this.props.observedBits;this.observedBits=e??se},r.componentWillUnmount=function(){this.context[i]&&this.context[i].off(this.onUpdate)},r.getValue=function(){return this.context[i]?this.context[i].get():e},r.render=function(){var e;return(e=this.props.children,Array.isArray(e)?e[0]:e)(this.state.value)},n}(g.Component);return o.contextTypes=(r={},r[i]=S.default.object,r),{Provider:a,Consumer:o}},ue=function(e){var t=le();return t.displayName=e,t},de=ue(`Router-History`),fe=ue(`Router`),pe=function(e){y(t,e),t.computeRootMatch=function(e){return{path:`/`,url:`/`,params:{},isExact:e===`/`}};function t(t){var n=e.call(this,t)||this;return n.state={location:t.history.location},n._isMounted=!1,n._pendingLocation=null,t.staticContext||(n.unlisten=t.history.listen(function(e){n._pendingLocation=e})),n}var n=t.prototype;return n.componentDidMount=function(){var e=this;this._isMounted=!0,this.unlisten&&this.unlisten(),this.props.staticContext||(this.unlisten=this.props.history.listen(function(t){e._isMounted&&e.setState({location:t})})),this._pendingLocation&&this.setState({location:this._pendingLocation})},n.componentWillUnmount=function(){this.unlisten&&(this.unlisten(),this._isMounted=!1,this._pendingLocation=null)},n.render=function(){return g.default.createElement(fe.Provider,{value:{history:this.props.history,location:this.state.location,match:t.computeRootMatch(this.state.location.pathname),staticContext:this.props.staticContext}},g.default.createElement(de.Provider,{children:this.props.children||null,value:this.props.history}))},t}(g.Component);g.Component;var me=function(e){y(t,e);function t(){return e.apply(this,arguments)||this}var n=t.prototype;return n.componentDidMount=function(){this.props.onMount&&this.props.onMount.call(this,this)},n.componentDidUpdate=function(e){this.props.onUpdate&&this.props.onUpdate.call(this,this,e)},n.componentWillUnmount=function(){this.props.onUnmount&&this.props.onUnmount.call(this,this)},n.render=function(){return null},t}(g.Component),he={},ge=1e4,_e=0;function et(e,t){return e===void 0&&(e=`/`),t===void 0&&(t={}),e===`/`?e:function(e){if(he[e])return he[e];var t=L.default.compile(e);return _e<ge&&(he[e]=t,_e++),t}(e)(t,{pretty:!0})}function tt(e){var t=e.computedMatch,n=e.to,r=e.push,i=r!==void 0&&r;return g.default.createElement(fe.Consumer,null,function(e){!e&&k(!1);var r=e.history,a=e.staticContext,o=i?r.push:r.replace,s=j(t?typeof n==`string`?et(n,t.params):C({},n,{pathname:et(n.pathname,t.params)}):n);return a?(o(s),null):g.default.createElement(me,{onMount:function(){o(s)},onUpdate:function(e,t){var n=j(t.to);(function(e,t){return e.pathname===t.pathname&&e.search===t.search&&e.hash===t.hash&&e.key===t.key&&D(e.state,t.state)})(n,C({},s,{key:n.key}))||o(s)},to:n})})}var nt={},rt=1e4,it=0;function at(e,t){t===void 0&&(t={}),(typeof t==`string`||Array.isArray(t))&&(t={path:t});var n=t,r=n.path,i=n.exact,a=i!==void 0&&i,o=n.strict,s=o!==void 0&&o,c=n.sensitive,l=c!==void 0&&c;return[].concat(r).reduce(function(t,n){if(!n&&n!==``)return null;if(t)return t;var r=function(e,t){var n=``+t.end+t.strict+t.sensitive,r=nt[n]||(nt[n]={});if(r[e])return r[e];var i=[],a={regexp:(0,L.default)(e,i,t),keys:i};return it<rt&&(r[e]=a,it++),a}(n,{end:a,strict:s,sensitive:l}),i=r.regexp,o=r.keys,c=i.exec(e);if(!c)return null;var u=c[0],d=c.slice(1),f=e===u;return a&&!f?null:{path:n,url:n===`/`&&u===``?`/`:u,isExact:f,params:o.reduce(function(e,t,n){return e[t.name]=d[n],e},{})}},null)}var ot=function(e){y(t,e);function t(){return e.apply(this,arguments)||this}var n=t.prototype;return n.render=function(){var e=this;return g.default.createElement(fe.Consumer,null,function(t){!t&&k(!1);var n=e.props.location||t.location,r=e.props.computedMatch?e.props.computedMatch:e.props.path?at(n.pathname,e.props):t.match,i=C({},t,{location:n,match:r}),a=e.props,o=a.children,s=a.component,c=a.render;return Array.isArray(o)&&function(e){return g.Children.count(e)===0}(o)&&(o=null),g.default.createElement(fe.Provider,{value:i},i.match?o?typeof o==`function`?o(i):o:s?g.default.createElement(s,i):c?c(i):null:typeof o==`function`?o(i):null)})},t}(g.Component);g.Component;var st=function(e){y(t,e);function t(){return e.apply(this,arguments)||this}var n=t.prototype;return n.render=function(){var e=this;return g.default.createElement(fe.Consumer,null,function(t){!t&&k(!1);var n=e.props.location||t.location,r,i;return g.Children.forEach(e.props.children,function(e){if(i==null&&g.default.isValidElement(e)){r=e;var a=e.props.path||e.props.from;i=a?at(n.pathname,C({},e.props,{path:a})):t.match}}),i?g.default.cloneElement(r,{location:n,computedMatch:i}):null})},t}(g.Component),ct=g.useContext,lt=function(e){y(t,e);function t(){var t,n=[...arguments];return t=e.call.apply(e,[this].concat(n))||this,t.history=function(e){var t,n;e===void 0&&(e={}),!ee&&k(!1);var r=window.history,i=function(){var e=window.navigator.userAgent;return(e.indexOf(`Android 2.`)!==-1||e.indexOf(`Android 4.0`)!==-1)&&e.indexOf(`Mobile Safari`)!==-1&&e.indexOf(`Chrome`)===-1&&e.indexOf(`Windows Phone`)===-1?!1:window.history&&`pushState`in window.history}(),a=window.navigator.userAgent.indexOf(`Trident`)!==-1,o=e,s=o.forceRefresh,c=s!==void 0&&s,l=o.getUserConfirmation,u=l===void 0?M:l,d=o.keyLength,f=d===void 0?6:d,p=e.basename?(t=(n=e.basename).charAt(0)===`/`?n:`/`+n).charAt(t.length-1)===`/`?t.slice(0,-1):t:``;function m(e){var t=e||{},n=t.key,r=t.state,i=window.location,a=i.pathname,o=i.search,s=i.hash,c=a+o+s;return p&&(c=function(e,t){return e.toLowerCase().indexOf(t.toLowerCase())===0&&`/?#`.indexOf(e.charAt(t.length))!=-1?e.substr(t.length):e}(c,p)),j(c,r,n)}function h(){return Math.random().toString(36).substr(2,f)}var g=function(){var e=null,t=[];return{setPrompt:function(t){return e=t,function(){e===t&&(e=null)}},confirmTransitionTo:function(t,n,r,i){if(e!=null){var a=typeof e==`function`?e(t,n):e;typeof a==`string`?typeof r==`function`?r(a,i):i(!0):i(a!==!1)}else i(!0)},appendListener:function(e){var n=!0;function r(){n&&e.apply(void 0,arguments)}return t.push(r),function(){n=!1,t=t.filter(function(e){return e!==r})}},notifyListeners:function(){var e=[...arguments];t.forEach(function(t){return t.apply(void 0,e)})}}}();function _(e){C(F,e),F.length=r.length,g.notifyListeners(F.location,F.action)}function v(e){e.state===void 0&&navigator.userAgent.indexOf(`CriOS`)===-1||x(m(e.state))}function y(){x(m(ne()))}var b=!1;function x(e){if(b)b=!1,_();else{var t=`POP`;g.confirmTransitionTo(e,t,u,function(n){n?_({action:t,location:e}):function(e){var t=F.location,n=w.indexOf(t.key);n===-1&&(n=0);var r=w.indexOf(e.key);r===-1&&(r=0);var i=n-r;i&&(b=!0,E(i))}(e)})}}var S=m(ne()),w=[S.key];function T(e){return p+A(e)}function E(e){r.go(e)}var D=0;function O(e){(D+=e)===1&&e===1?(window.addEventListener(N,v),a&&window.addEventListener(te,y)):D===0&&(window.removeEventListener(N,v),a&&window.removeEventListener(te,y))}var P=!1,F={length:r.length,action:`POP`,location:S,createHref:T,push:function(e,t){var n=`PUSH`,a=j(e,t,h(),F.location);g.confirmTransitionTo(a,n,u,function(e){if(e){var t=T(a),o=a.key,s=a.state;if(i){if(r.pushState({key:o,state:s},null,t),c)window.location.href=t;else{var l=w.indexOf(F.location.key),u=w.slice(0,l+1);u.push(a.key),w=u,_({action:n,location:a})}}else window.location.href=t}})},replace:function(e,t){var n=`REPLACE`,a=j(e,t,h(),F.location);g.confirmTransitionTo(a,n,u,function(e){if(e){var t=T(a),o=a.key,s=a.state;if(i){if(r.replaceState({key:o,state:s},null,t),c)window.location.replace(t);else{var l=w.indexOf(F.location.key);l!==-1&&(w[l]=a.key),_({action:n,location:a})}}else window.location.replace(t)}})},go:E,goBack:function(){E(-1)},goForward:function(){E(1)},block:function(e){e===void 0&&(e=!1);var t=g.setPrompt(e);return P||=(O(1),!0),function(){return P&&(P=!1,O(-1)),t()}},listen:function(e){var t=g.appendListener(e);return O(1),function(){O(-1),t()}}};return F}(t.props),t}var n=t.prototype;return n.render=function(){return g.default.createElement(pe,{history:this.history,children:this.props.children})},t}(g.Component);g.Component;var ut=function(e,t){return typeof e==`function`?e(t):e},dt=function(e,t){return typeof e==`string`?j(e,null,null,t):e},ft=function(e){return e},pt=g.forwardRef;pt===void 0&&(pt=ft);var mt=pt(function(e,t){var n=e.innerRef,r=e.navigate,i=e.onClick,a=R(e,[`innerRef`,`navigate`,`onClick`]),o=a.target,s=C({},a,{onClick:function(e){try{i&&i(e)}catch(t){throw e.preventDefault(),t}e.defaultPrevented||e.button!==0||o&&o!==`_self`||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||(e.preventDefault(),r())}});return s.ref=ft===pt?n:t||n,g.default.createElement(`a`,s)}),ht=pt(function(e,t){var n=e.component,r=n===void 0?mt:n,i=e.replace,a=e.to,o=e.innerRef,s=R(e,[`component`,`replace`,`to`,`innerRef`]);return g.default.createElement(fe.Consumer,null,function(e){!e&&k(!1);var n=e.history,c=dt(ut(a,e.location),e.location),l=c?n.createHref(c):``,u=C({},s,{href:l,navigate:function(){var t=ut(a,e.location),r=A(e.location)===A(dt(t));(i||r?n.replace:n.push)(t)}});return ft===pt?u.innerRef=o:u.ref=t||o,g.default.createElement(r,u)})}),gt=function(e){return e},_t=g.forwardRef;_t===void 0&&(_t=gt);var en=_t(function(e,t){var n=e[`aria-current`],r=n===void 0?`page`:n,i=e.activeClassName,a=i===void 0?`active`:i,o=e.activeStyle,s=e.className,c=e.exact,l=e.isActive,u=e.location,d=e.sensitive,f=e.strict,p=e.style,m=e.to,h=e.innerRef,_=R(e,[`aria-current`,`activeClassName`,`activeStyle`,`className`,`exact`,`isActive`,`location`,`sensitive`,`strict`,`style`,`to`,`innerRef`]);return g.default.createElement(fe.Consumer,null,function(e){!e&&k(!1);var n=u||e.location,i=dt(ut(m,n),n),v=i.pathname,y=v&&v.replace(/([.+*?=^!:${}()[\]|/\\])/g,`\\$1`),b=y?at(n.pathname,{path:y,exact:c,sensitive:d,strict:f}):null,x=!!(l?l(b,n):b),S=typeof s==`function`?s(x):s,w=typeof p==`function`?p(x):p;x&&(S=function(){return[...arguments].filter(function(e){return e}).join(` `)}(S,a),w=C({},w,o));var T=C({"aria-current":x&&r||null,className:S,style:w,to:i},_);return gt===_t?T.innerRef=h:T.ref=t||h,g.default.createElement(ht,T)})}),tn=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.suspense_list`),d=Symbol.for(`react.memo`),f=Symbol.for(`react.lazy`),p=Symbol.for(`react.view_transition`),m=Symbol.for(`react.client.reference`);e.isValidElementType=function(e){return!!(typeof e==`string`||typeof e==`function`||e===r||e===a||e===i||e===l||e===u||e===p||typeof e==`object`&&e&&(e.$$typeof===f||e.$$typeof===d||e.$$typeof===s||e.$$typeof===o||e.$$typeof===c||e.$$typeof===m||e.getModuleId!==void 0))},e.typeOf=function(e){if(typeof e==`object`&&e){var m=e.$$typeof;switch(m){case t:switch(e=e.type){case r:case a:case i:case l:case u:case p:return e;default:switch(e&&=e.$$typeof){case s:case c:case f:case d:case o:return e;default:return m}}case n:return m}}}})),nn=e(((e,t)=>{t.exports=tn()})),rn=e(((e,t)=>{t.exports=function(e,t,n,r){var i=n?n.call(r,e,t):void 0;if(i!==void 0)return!!i;if(e===t)return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var a=Object.keys(e),o=Object.keys(t);if(a.length!==o.length)return!1;for(var s=Object.prototype.hasOwnProperty.bind(t),c=0;c<a.length;c++){var l=a[c];if(!s(l))return!1;var u=e[l],d=t[l];if((i=n?n.call(r,u,d,l):void 0)===!1||i===void 0&&u!==d)return!1}return!0}})),an=nn(),on=t(rn());function sn(e){function t(e,r,c,l,u){for(var p=0,m=0,h=0,g=0,_,x,C=0,w=0,T,E=T=_=0,D=0,M=0,te=0,P=0,F=c.length,re=F-1,I,L=``,R=``,ie=``,ae=``,oe;D<F;){if(x=c.charCodeAt(D),D===re&&m+g+h+p!==0&&(m!==0&&(x=m===47?10:47),g=h=p=0,F++,re++),m+g+h+p===0){if(D===re&&(0<M&&(L=L.replace(f,``)),0<L.trim().length)){switch(x){case 32:case 9:case 59:case 13:case 10:break;default:L+=c.charAt(D)}x=59}switch(x){case 123:for(L=L.trim(),_=L.charCodeAt(0),T=1,P=++D;D<F;){switch(x=c.charCodeAt(D)){case 123:T++;break;case 125:T--;break;case 47:switch(x=c.charCodeAt(D+1)){case 42:case 47:e:{for(E=D+1;E<re;++E)switch(c.charCodeAt(E)){case 47:if(x===42&&c.charCodeAt(E-1)===42&&D+2!==E){D=E+1;break e}break;case 10:if(x===47){D=E+1;break e}}D=E}}break;case 91:x++;case 40:x++;case 34:case 39:for(;D++<re&&c.charCodeAt(D)!==x;);}if(T===0)break;D++}if(T=c.substring(P,D),_===0&&(_=(L=L.replace(d,``).trim()).charCodeAt(0)),_===64){switch(0<M&&(L=L.replace(f,``)),x=L.charCodeAt(1)){case 100:case 109:case 115:case 45:M=r;break;default:M=ee}if(T=t(r,M,T,x,u+1),P=T.length,0<N&&(M=n(ee,L,te),oe=s(3,T,M,r,k,O,P,x,u,l),L=M.join(``),oe!==void 0&&(P=(T=oe.trim()).length)===0&&(x=0,T=``)),0<P)switch(x){case 115:L=L.replace(S,o);case 100:case 109:case 45:T=L+`{`+T+`}`;break;case 107:L=L.replace(v,`$1 $2`),T=L+`{`+T+`}`,T=j===1||j===2&&a(`@`+T,3)?`@-webkit-`+T+`@`+T:`@`+T;break;default:T=L+T,l===112&&(T=(R+=T,``))}else T=``}else T=t(r,n(r,L,te),T,l,u+1);ie+=T,T=te=M=E=_=0,L=``,x=c.charCodeAt(++D);break;case 125:case 59:if(L=(0<M?L.replace(f,``):L).trim(),1<(P=L.length))switch(E===0&&((_=L.charCodeAt(0))===45||96<_&&123>_)&&(P=(L=L.replace(` `,`:`)).length),0<N&&(oe=s(1,L,r,e,k,O,R.length,l,u,l))!==void 0&&(P=(L=oe.trim()).length)===0&&(L=`\0\0`),_=L.charCodeAt(0),x=L.charCodeAt(1),_){case 0:break;case 64:if(x===105||x===99){ae+=L+c.charAt(D);break}default:L.charCodeAt(P-1)!==58&&(R+=i(L,_,x,L.charCodeAt(2)))}te=M=E=_=0,L=``,x=c.charCodeAt(++D)}}switch(x){case 13:case 10:m===47?m=0:1+_===0&&l!==107&&0<L.length&&(M=1,L+=`\0`),0<N*ne&&s(0,L,r,e,k,O,R.length,l,u,l),O=1,k++;break;case 59:case 125:if(m+g+h+p===0){O++;break}default:switch(O++,I=c.charAt(D),x){case 9:case 32:if(g+p+m===0)switch(C){case 44:case 58:case 9:case 32:I=``;break;default:x!==32&&(I=` `)}break;case 0:I=`\\0`;break;case 12:I=`\\f`;break;case 11:I=`\\v`;break;case 38:g+m+p===0&&(M=te=1,I=`\f`+I);break;case 108:if(g+m+p+A===0&&0<E)switch(D-E){case 2:C===112&&c.charCodeAt(D-3)===58&&(A=C);case 8:w===111&&(A=w)}break;case 58:g+m+p===0&&(E=D);break;case 44:m+h+g+p===0&&(M=1,I+=`\r`);break;case 34:case 39:m===0&&(g=g===x?0:g===0?x:g);break;case 91:g+m+h===0&&p++;break;case 93:g+m+h===0&&p--;break;case 41:g+m+p===0&&h--;break;case 40:g+m+p===0&&(_===0&&(2*C+3*w==533||(_=1)),h++);break;case 64:m+h+g+p+E+T===0&&(T=1);break;case 42:case 47:if(!(0<g+p+h))switch(m){case 0:switch(2*x+3*c.charCodeAt(D+1)){case 235:m=47;break;case 220:P=D,m=42}break;case 42:x===47&&C===42&&P+2!==D&&(c.charCodeAt(P+2)===33&&(R+=c.substring(P,D+1)),I=``,m=0)}}m===0&&(L+=I)}w=C,C=x,D++}if(P=R.length,0<P){if(M=r,0<N&&(oe=s(2,R,M,e,k,O,P,l,u,l))!==void 0&&(R=oe).length===0)return ae+R+ie;if(R=M.join(`,`)+`{`+R+`}`,j*A!==0){switch(j!==2||a(R,2)||(A=0),A){case 111:R=R.replace(b,`:-moz-$1`)+R;break;case 112:R=R.replace(y,`::-webkit-input-$1`)+R.replace(y,`::-moz-$1`)+R.replace(y,`:-ms-input-$1`)+R}A=0}}return ae+R+ie}function n(e,t,n){var i=t.trim().split(g);t=i;var a=i.length,o=e.length;switch(o){case 0:case 1:var s=0;for(e=o===0?``:e[0]+` `;s<a;++s)t[s]=r(e,t[s],n).trim();break;default:var c=s=0;for(t=[];s<a;++s)for(var l=0;l<o;++l)t[c++]=r(e[l]+` `,i[s],n).trim()}return t}function r(e,t,n){var r=t.charCodeAt(0);switch(33>r&&(r=(t=t.trim()).charCodeAt(0)),r){case 38:return t.replace(_,`$1`+e.trim());case 58:return e.trim()+t.replace(_,`$1`+e.trim());default:if(0<+n&&0<t.indexOf(`\f`))return t.replace(_,(e.charCodeAt(0)===58?``:`$1`)+e.trim())}return e+t}function i(e,t,n,r){var o=e+`;`,s=2*t+3*n+4*r;if(s===944){e=o.indexOf(`:`,9)+1;var c=o.substring(e,o.length-1).trim();return c=o.substring(0,e).trim()+c+`;`,j===1||j===2&&a(c,1)?`-webkit-`+c+c:c}if(j===0||j===2&&!a(o,1))return o;switch(s){case 1015:return o.charCodeAt(10)===97?`-webkit-`+o+o:o;case 951:return o.charCodeAt(3)===116?`-webkit-`+o+o:o;case 963:return o.charCodeAt(5)===110?`-webkit-`+o+o:o;case 1009:if(o.charCodeAt(4)!==100)break;case 969:case 942:return`-webkit-`+o+o;case 978:return`-webkit-`+o+`-moz-`+o+o;case 1019:case 983:return`-webkit-`+o+`-moz-`+o+`-ms-`+o+o;case 883:if(o.charCodeAt(8)===45)return`-webkit-`+o+o;if(0<o.indexOf(`image-set(`,11))return o.replace(D,`$1-webkit-$2`)+o;break;case 932:if(o.charCodeAt(4)===45)switch(o.charCodeAt(5)){case 103:return`-webkit-box-`+o.replace(`-grow`,``)+`-webkit-`+o+`-ms-`+o.replace(`grow`,`positive`)+o;case 115:return`-webkit-`+o+`-ms-`+o.replace(`shrink`,`negative`)+o;case 98:return`-webkit-`+o+`-ms-`+o.replace(`basis`,`preferred-size`)+o}return`-webkit-`+o+`-ms-`+o+o;case 964:return`-webkit-`+o+`-ms-flex-`+o+o;case 1023:if(o.charCodeAt(8)!==99)break;return c=o.substring(o.indexOf(`:`,15)).replace(`flex-`,``).replace(`space-between`,`justify`),`-webkit-box-pack`+c+`-webkit-`+o+`-ms-flex-pack`+c+o;case 1005:return m.test(o)?o.replace(p,`:-webkit-`)+o.replace(p,`:-moz-`)+o:o;case 1e3:switch(c=o.substring(13).trim(),t=c.indexOf(`-`)+1,c.charCodeAt(0)+c.charCodeAt(t)){case 226:c=o.replace(x,`tb`);break;case 232:c=o.replace(x,`tb-rl`);break;case 220:c=o.replace(x,`lr`);break;default:return o}return`-webkit-`+o+`-ms-`+c+o;case 1017:if(o.indexOf(`sticky`,9)===-1)break;case 975:switch(t=(o=e).length-10,c=(o.charCodeAt(t)===33?o.substring(0,t):o).substring(e.indexOf(`:`,7)+1).trim(),s=c.charCodeAt(0)+(c.charCodeAt(7)|0)){case 203:if(111>c.charCodeAt(8))break;case 115:o=o.replace(c,`-webkit-`+c)+`;`+o;break;case 207:case 102:o=o.replace(c,`-webkit-`+(102<s?`inline-`:``)+`box`)+`;`+o.replace(c,`-webkit-`+c)+`;`+o.replace(c,`-ms-`+c+`box`)+`;`+o}return o+`;`;case 938:if(o.charCodeAt(5)===45)switch(o.charCodeAt(6)){case 105:return c=o.replace(`-items`,``),`-webkit-`+o+`-webkit-box-`+c+`-ms-flex-`+c+o;case 115:return`-webkit-`+o+`-ms-flex-item-`+o.replace(w,``)+o;default:return`-webkit-`+o+`-ms-flex-line-pack`+o.replace(`align-content`,``).replace(w,``)+o}break;case 973:case 989:if(o.charCodeAt(3)!==45||o.charCodeAt(4)===122)break;case 931:case 953:if(!0===E.test(e))return(c=e.substring(e.indexOf(`:`)+1)).charCodeAt(0)===115?i(e.replace(`stretch`,`fill-available`),t,n,r).replace(`:fill-available`,`:stretch`):o.replace(c,`-webkit-`+c)+o.replace(c,`-moz-`+c.replace(`fill-`,``))+o;break;case 962:if(o=`-webkit-`+o+(o.charCodeAt(5)===102?`-ms-`+o:``)+o,n+r===211&&o.charCodeAt(13)===105&&0<o.indexOf(`transform`,10))return o.substring(0,o.indexOf(`;`,27)+1).replace(h,`$1-webkit-$2`)+o}return o}function a(e,t){var n=e.indexOf(t===1?`:`:`{`),r=e.substring(0,t===3?10:n);return n=e.substring(n+1,e.length-1),te(t===2?r.replace(T,`$1`):r,n,t)}function o(e,t){var n=i(t,t.charCodeAt(0),t.charCodeAt(1),t.charCodeAt(2));return n===t+`;`?`(`+t+`)`:n.replace(C,` or ($1)`).substring(4)}function s(e,t,n,r,i,a,o,s,c,l){for(var d=0,f=t,p;d<N;++d)switch(p=M[d].call(u,e,f,n,r,i,a,o,s,c,l)){case void 0:case!1:case!0:case null:break;default:f=p}if(f!==t)return f}function c(e){switch(e){case void 0:case null:N=M.length=0;break;default:if(typeof e==`function`)M[N++]=e;else if(typeof e==`object`)for(var t=0,n=e.length;t<n;++t)c(e[t]);else ne=!!e|0}return c}function l(e){return(e=e.prefix)!==void 0&&(te=null,e?typeof e==`function`?(j=2,te=e):j=1:j=0),l}function u(e,n){var r=e;if(33>r.charCodeAt(0)&&(r=r.trim()),P=r,r=[P],0<N){var i=s(-1,n,r,r,k,O,0,0,0,0);i!==void 0&&typeof i==`string`&&(n=i)}var a=t(ee,r,n,0,0);return 0<N&&(i=s(-2,a,r,r,k,O,a.length,0,0,0))!==void 0&&(a=i),P=``,A=0,O=k=1,a}var d=/^\0+/g,f=/[\0\r\f]/g,p=/: */g,m=/zoo|gra/,h=/([,: ])(transform)/g,g=/,\r+?/g,_=/([\t\r\n ])*\f?&/g,v=/@(k\w+)\s*(\S*)\s*/,y=/::(place)/g,b=/:(read-only)/g,x=/[svh]\w+-[tblr]{2}/,S=/\(\s*(.*)\s*\)/g,C=/([\s\S]*?);/g,w=/-self|flex-/g,T=/[^]*?(:[rp][el]a[\w-]+)[^]*/,E=/stretch|:\s*\w+\-(?:conte|avail)/,D=/([^-])(image-set\()/,O=1,k=1,A=0,j=1,ee=[],M=[],N=0,te=null,ne=0,P=``;return u.use=c,u.set=l,e!==void 0&&l(e),u}var cn={animationIterationCount:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},ln=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,un=function(e){var t=Object.create(null);return function(n){return t[n]===void 0&&(t[n]=e(n)),t[n]}}(function(e){return ln.test(e)||e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)<91});function dn(){return(dn=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}var fn=function(e,t){for(var n=[e[0]],r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n},pn=function(e){return typeof e==`object`&&!!e&&(e.toString?e.toString():Object.prototype.toString.call(e))===`[object Object]`&&!an.typeOf(e)},mn=Object.freeze([]),hn=Object.freeze({});function gn(e){return typeof e==`function`}function _n(e){return e.displayName||e.name||`Component`}function er(e){return e&&typeof e.styledComponentId==`string`}var tr=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,nr=typeof window<`u`&&`HTMLElement`in window,rr=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:typeof process<`u`&&({}.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&{}.REACT_APP_SC_DISABLE_SPEEDY!==``?{}.REACT_APP_SC_DISABLE_SPEEDY!==`false`&&{}.REACT_APP_SC_DISABLE_SPEEDY:{}.SC_DISABLE_SPEEDY!==void 0&&{}.SC_DISABLE_SPEEDY!==``&&{}.SC_DISABLE_SPEEDY!==`false`&&{}.SC_DISABLE_SPEEDY)),ir={};function ar(e){var t=[...arguments].slice(1);throw Error(`An error occurred. See https://git.io/JUIaE#`+e+` for more information.`+(t.length>0?` Args: `+t.join(`, `):``))}var or=function(){function e(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}var t=e.prototype;return t.indexOfGroup=function(e){for(var t=0,n=0;n<e;n++)t+=this.groupSizes[n];return t},t.insertRules=function(e,t){if(e>=this.groupSizes.length){for(var n=this.groupSizes,r=n.length,i=r;e>=i;)(i<<=1)<0&&ar(16,``+e);this.groupSizes=new Uint32Array(i),this.groupSizes.set(n),this.length=i;for(var a=r;a<i;a++)this.groupSizes[a]=0}for(var o=this.indexOfGroup(e+1),s=0,c=t.length;s<c;s++)this.tag.insertRule(o,t[s])&&(this.groupSizes[e]++,o++)},t.clearGroup=function(e){if(e<this.length){var t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(var i=n;i<r;i++)this.tag.deleteRule(n)}},t.getGroup=function(e){var t=``;if(e>=this.length||this.groupSizes[e]===0)return t;for(var n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n,a=r;a<i;a++)t+=this.tag.getRule(a)+`/*!sc*/
`;return t},e}(),sr=new Map,cr=new Map,lr=1,ur=function(e){if(sr.has(e))return sr.get(e);for(;cr.has(lr);)lr++;var t=lr++;return sr.set(e,t),cr.set(t,e),t},dr=function(e){return cr.get(e)},fr=function(e,t){t>=lr&&(lr=t+1),sr.set(e,t),cr.set(t,e)},pr=`style[`+tr+`][data-styled-version="5.3.11"]`,mr=RegExp(`^`+tr+`\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),hr=function(e,t,n){for(var r,i=n.split(`,`),a=0,o=i.length;a<o;a++)(r=i[a])&&e.registerName(t,r)},gr=function(e,t){for(var n=(t.textContent||``).split(`/*!sc*/
`),r=[],i=0,a=n.length;i<a;i++){var o=n[i].trim();if(o){var s=o.match(mr);if(s){var c=0|parseInt(s[1],10),l=s[2];c!==0&&(fr(l,c),hr(e,l,s[3]),e.getTag().insertRules(c,r)),r.length=0}else r.push(o)}}},_r=function(){return typeof __webpack_nonce__<`u`?__webpack_nonce__:null},ei=function(e){var t=document.head,n=e||t,r=document.createElement(`style`),i=function(e){for(var t=e.childNodes,n=t.length;n>=0;n--){var r=t[n];if(r&&r.nodeType===1&&r.hasAttribute(tr))return r}}(n),a=i===void 0?null:i.nextSibling;r.setAttribute(tr,`active`),r.setAttribute(`data-styled-version`,`5.3.11`);var o=_r();return o&&r.setAttribute(`nonce`,o),n.insertBefore(r,a),r},ti=function(){function e(e){var t=this.element=ei(e);t.appendChild(document.createTextNode(``)),this.sheet=function(e){if(e.sheet)return e.sheet;for(var t=document.styleSheets,n=0,r=t.length;n<r;n++){var i=t[n];if(i.ownerNode===e)return i}ar(17)}(t),this.length=0}var t=e.prototype;return t.insertRule=function(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}},t.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.getRule=function(e){var t=this.sheet.cssRules[e];return t!==void 0&&typeof t.cssText==`string`?t.cssText:``},e}(),ni=function(){function e(e){var t=this.element=ei(e);this.nodes=t.childNodes,this.length=0}var t=e.prototype;return t.insertRule=function(e,t){if(e<=this.length&&e>=0){var n=document.createTextNode(t),r=this.nodes[e];return this.element.insertBefore(n,r||null),this.length++,!0}return!1},t.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.getRule=function(e){return e<this.length?this.nodes[e].textContent:``},e}(),ri=function(){function e(e){this.rules=[],this.length=0}var t=e.prototype;return t.insertRule=function(e,t){return e<=this.length&&(this.rules.splice(e,0,t),this.length++,!0)},t.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.getRule=function(e){return e<this.length?this.rules[e]:``},e}(),ii=nr,ai={isServer:!nr,useCSSOMInjection:!rr},oi=function(){function e(e,t,n){e===void 0&&(e=hn),t===void 0&&(t={}),this.options=dn({},ai,{},e),this.gs=t,this.names=new Map(n),this.server=!!e.isServer,!this.server&&nr&&ii&&(ii=!1,function(e){for(var t=document.querySelectorAll(pr),n=0,r=t.length;n<r;n++){var i=t[n];i&&i.getAttribute(tr)!==`active`&&(gr(e,i),i.parentNode&&i.parentNode.removeChild(i))}}(this))}e.registerId=function(e){return ur(e)};var t=e.prototype;return t.reconstructWithOptions=function(t,n){return n===void 0&&(n=!0),new e(dn({},this.options,{},t),this.gs,n&&this.names||void 0)},t.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.getTag=function(){return this.tag||=(n=(t=this.options).isServer,r=t.useCSSOMInjection,i=t.target,e=n?new ri(i):r?new ti(i):new ni(i),new or(e));var e,t,n,r,i},t.hasNameForId=function(e,t){return this.names.has(e)&&this.names.get(e).has(t)},t.registerName=function(e,t){if(ur(e),this.names.has(e))this.names.get(e).add(t);else{var n=new Set;n.add(t),this.names.set(e,n)}},t.insertRules=function(e,t,n){this.registerName(e,t),this.getTag().insertRules(ur(e),n)},t.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.clearRules=function(e){this.getTag().clearGroup(ur(e)),this.clearNames(e)},t.clearTag=function(){this.tag=void 0},t.toString=function(){return function(e){for(var t=e.getTag(),n=t.length,r=``,i=0;i<n;i++){var a=dr(i);if(a!==void 0){var o=e.names.get(a),s=t.getGroup(i);if(o&&s&&o.size){var c=tr+`.g`+i+`[id="`+a+`"]`,l=``;o!==void 0&&o.forEach((function(e){e.length>0&&(l+=e+`,`)})),r+=``+s+c+`{content:"`+l+`"}/*!sc*/
`}}}return r}(this)},e}(),si=/(a)(d)/gi,ci=function(e){return String.fromCharCode(e+(e>25?39:97))};function li(e){var t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=ci(t%52)+n;return(ci(t%52)+n).replace(si,`$1-$2`)}var ui=function(e,t){for(var n=t.length;n;)e=33*e^t.charCodeAt(--n);return e},di=function(e){return ui(5381,e)};function fi(e){for(var t=0;t<e.length;t+=1){var n=e[t];if(gn(n)&&!er(n))return!1}return!0}var pi=di(`5.3.11`),mi=function(){function e(e,t,n){this.rules=e,this.staticRulesId=``,this.isStatic=(n===void 0||n.isStatic)&&fi(e),this.componentId=t,this.baseHash=ui(pi,t),this.baseStyle=n,oi.registerId(t)}return e.prototype.generateAndInjectStyles=function(e,t,n){var r=this.componentId,i=[];if(this.baseStyle&&i.push(this.baseStyle.generateAndInjectStyles(e,t,n)),this.isStatic&&!n.hash){if(this.staticRulesId&&t.hasNameForId(r,this.staticRulesId))i.push(this.staticRulesId);else{var a=pa(this.rules,e,t,n).join(``),o=li(ui(this.baseHash,a)>>>0);if(!t.hasNameForId(r,o)){var s=n(a,`.`+o,void 0,r);t.insertRules(r,o,s)}i.push(o),this.staticRulesId=o}}else{for(var c=this.rules.length,l=ui(this.baseHash,n.hash),u=``,d=0;d<c;d++){var f=this.rules[d];if(typeof f==`string`)u+=f;else if(f){var p=pa(f,e,t,n),m=Array.isArray(p)?p.join(``):p;l=ui(l,m+d),u+=m}}if(u){var h=li(l>>>0);if(!t.hasNameForId(r,h)){var g=n(u,`.`+h,void 0,r);t.insertRules(r,h,g)}i.push(h)}}return i.join(` `)},e}(),hi=/^\s*\/\/.*$/gm,gi=[`:`,`[`,`.`,`#`];function _i(e){var t,n,r,i,a=e===void 0?hn:e,o=a.options,s=o===void 0?hn:o,c=a.plugins,l=c===void 0?mn:c,u=new sn(s),d=[],f=function(e){function t(t){if(t)try{e(t+`}`)}catch{}}return function(n,r,i,a,o,s,c,l,u,d){switch(n){case 1:if(u===0&&r.charCodeAt(0)===64)return e(r+`;`),``;break;case 2:if(l===0)return r+`/*|*/`;break;case 3:switch(l){case 102:case 112:return e(i[0]+r),``;default:return r+(d===0?`/*|*/`:``)}case-2:r.split(`/*|*/}`).forEach(t)}}}((function(e){d.push(e)})),p=function(e,r,a){return r===0&&gi.indexOf(a[n.length])!==-1||a.match(i)?e:`.`+t};function m(e,a,o,s){s===void 0&&(s=`&`);var c=e.replace(hi,``),l=a&&o?o+` `+a+` { `+c+` }`:c;return t=s,n=a,r=RegExp(`\\`+n+`\\b`,`g`),i=RegExp(`(\\`+n+`\\b){2,}`),u(o||!a?``:a,l)}return u.use([].concat(l,[function(e,t,i){e===2&&i.length&&i[0].lastIndexOf(n)>0&&(i[0]=i[0].replace(r,p))},f,function(e){if(e===-2){var t=d;return d=[],t}}])),m.hash=l.length?l.reduce((function(e,t){return t.name||ar(15),ui(e,t.name)}),5381).toString():``,m}var ea=g.default.createContext();ea.Consumer;var ta=g.default.createContext(),na=(ta.Consumer,new oi),ra=_i();function ia(){return(0,g.useContext)(ea)||na}function aa(){return(0,g.useContext)(ta)||ra}function oa(e){var t=(0,g.useState)(e.stylisPlugins),n=t[0],r=t[1],i=ia(),a=(0,g.useMemo)((function(){var t=i;return e.sheet?t=e.sheet:e.target&&(t=t.reconstructWithOptions({target:e.target},!1)),e.disableCSSOMInjection&&(t=t.reconstructWithOptions({useCSSOMInjection:!1})),t}),[e.disableCSSOMInjection,e.sheet,e.target]),o=(0,g.useMemo)((function(){return _i({options:{prefix:!e.disableVendorPrefixes},plugins:n})}),[e.disableVendorPrefixes,n]);return(0,g.useEffect)((function(){(0,on.default)(n,e.stylisPlugins)||r(e.stylisPlugins)}),[e.stylisPlugins]),g.default.createElement(ea.Provider,{value:a},g.default.createElement(ta.Provider,{value:o},e.children))}var sa=function(){function e(e,t){var n=this;this.inject=function(e,t){t===void 0&&(t=ra);var r=n.name+t.hash;e.hasNameForId(n.id,r)||e.insertRules(n.id,r,t(n.rules,r,`@keyframes`))},this.toString=function(){return ar(12,String(n.name))},this.name=e,this.id=`sc-keyframes-`+e,this.rules=t}return e.prototype.getName=function(e){return e===void 0&&(e=ra),this.name+e.hash},e}(),ca=/([A-Z])/,la=/([A-Z])/g,ua=/^ms-/,da=function(e){return`-`+e.toLowerCase()};function fa(e){return ca.test(e)?e.replace(la,da).replace(ua,`-ms-`):e}var z=function(e){return e==null||!1===e||e===``};function pa(e,t,n,r){if(Array.isArray(e)){for(var i,a=[],o=0,s=e.length;o<s;o+=1)(i=pa(e[o],t,n,r))!==``&&(Array.isArray(i)?a.push.apply(a,i):a.push(i));return a}if(z(e))return``;if(er(e))return`.`+e.styledComponentId;if(gn(e))return typeof(c=e)!=`function`||c.prototype&&c.prototype.isReactComponent||!t?e:pa(e(t),t,n,r);var c;return e instanceof sa?n?(e.inject(n,r),e.getName(r)):e:pn(e)?function e(t,n){var r,i,a=[];for(var o in t)t.hasOwnProperty(o)&&!z(t[o])&&(Array.isArray(t[o])&&t[o].isCss||gn(t[o])?a.push(fa(o)+`:`,t[o],`;`):pn(t[o])?a.push.apply(a,e(t[o],o)):a.push(fa(o)+`: `+(r=o,(i=t[o])==null||typeof i==`boolean`||i===``?``:typeof i!=`number`||i===0||r in cn||r.startsWith(`--`)?String(i).trim():i+`px`)+`;`));return n?[n+` {`].concat(a,[`}`]):a}(e):e.toString()}var ma=function(e){return Array.isArray(e)&&(e.isCss=!0),e};function ha(e){var t=[...arguments].slice(1);return gn(e)||pn(e)?ma(pa(fn(mn,[e].concat(t)))):t.length===0&&e.length===1&&typeof e[0]==`string`?e:ma(pa(fn(e,t)))}var ga=function(e,t,n){return n===void 0&&(n=hn),e.theme!==n.theme&&e.theme||t||n.theme},_a=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,eo=/(^-|-$)/g;function to(e){return e.replace(_a,`-`).replace(eo,``)}var no=function(e){return li(di(e)>>>0)};function ro(e){return typeof e==`string`}var io=function(e){return typeof e==`function`||typeof e==`object`&&!!e&&!Array.isArray(e)},ao=function(e){return e!==`__proto__`&&e!==`constructor`&&e!==`prototype`};function oo(e,t,n){var r=e[n];io(t)&&io(r)?so(r,t):e[n]=t}function so(e){for(var t=[...arguments].slice(1),n=0,r=t;n<r.length;n++){var i=r[n];if(io(i))for(var a in i)ao(a)&&oo(e,i[a],a)}return e}var co=g.default.createContext();co.Consumer;function lo(e){var t=(0,g.useContext)(co),n=(0,g.useMemo)((function(){return function(e,t){return e?gn(e)?e(t):Array.isArray(e)||typeof e!=`object`?ar(8):t?dn({},t,{},e):e:ar(14)}(e.theme,t)}),[e.theme,t]);return e.children?g.default.createElement(co.Provider,{value:n},e.children):null}var uo={};function fo(e,t,n){var r=er(e),i=!ro(e),a=t.attrs,o=a===void 0?mn:a,s=t.componentId,c=s===void 0?function(e,t){var n=typeof e==`string`?to(e):`sc`;uo[n]=(uo[n]||0)+1;var r=n+`-`+no(`5.3.11`+n+uo[n]);return t?t+`-`+r:r}(t.displayName,t.parentComponentId):s,l=t.displayName,u=l===void 0?ro(e)?`styled.`+e:`Styled(`+_n(e)+`)`:l,d=t.displayName&&t.componentId?to(t.displayName)+`-`+t.componentId:t.componentId||c,f=r&&e.attrs?Array.prototype.concat(e.attrs,o).filter(Boolean):o,p=t.shouldForwardProp;r&&e.shouldForwardProp&&(p=t.shouldForwardProp?function(n,r,i){return e.shouldForwardProp(n,r,i)&&t.shouldForwardProp(n,r,i)}:e.shouldForwardProp);var m,h=new mi(n,d,r?e.componentStyle:void 0),_=h.isStatic&&o.length===0,v=function(e,t){return function(e,t,n,r){var i=e.attrs,a=e.componentStyle,o=e.defaultProps,s=e.foldedComponentIds,c=e.shouldForwardProp,l=e.styledComponentId,u=e.target,d=function(e,t,n){e===void 0&&(e=hn);var r=dn({},t,{theme:e}),i={};return n.forEach((function(e){var t,n,a,o=e;for(t in gn(o)&&(o=o(r)),o)r[t]=i[t]=t===`className`?(n=i[t],a=o[t],n&&a?n+` `+a:n||a):o[t]})),[r,i]}(ga(t,(0,g.useContext)(co),o)||hn,t,i),f=d[0],p=d[1],m=function(e,t,n,r){var i=ia(),a=aa();return t?e.generateAndInjectStyles(hn,i,a):e.generateAndInjectStyles(n,i,a)}(a,r,f,void 0),h=p.$as||t.$as||p.as||t.as||u,_=ro(h),v=p===t?t:dn({},t,{},p),y={};for(var b in v)b[0]!==`$`&&b!==`as`&&(b===`forwardedAs`?y.as=v[b]:(c?c(b,un,h):!_||un(b))&&(y[b]=v[b]));return t.style&&p.style!==t.style&&(y.style=dn({},t.style,{},p.style)),y.className=Array.prototype.concat(s,l,m===l?null:m,t.className,p.className).filter(Boolean).join(` `),y.ref=n,(0,g.createElement)(h,y)}(m,e,t,_)};return v.displayName=u,(m=g.default.forwardRef(v)).attrs=f,m.componentStyle=h,m.displayName=u,m.shouldForwardProp=p,m.foldedComponentIds=r?Array.prototype.concat(e.foldedComponentIds,e.styledComponentId):mn,m.styledComponentId=d,m.target=r?e.target:e,m.withComponent=function(e){var r=t.componentId,i=function(e,t){if(e==null)return{};var n,r,i={},a=Object.keys(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)>=0||(i[n]=e[n]);return i}(t,[`componentId`]),a=r&&r+`-`+(ro(e)?e:to(_n(e)));return fo(e,dn({},i,{attrs:f,componentId:a}),n)},Object.defineProperty(m,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(t){this._foldedDefaultProps=r?so({},e.defaultProps,t):t}}),Object.defineProperty(m,"toString",{value:function(){return`.`+m.styledComponentId}}),i&&(0,oe.default)(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0,withComponent:!0}),m}var B=function(e){return function e(t,n,r){if(r===void 0&&(r=hn),!an.isValidElementType(n))return ar(1,String(n));var i=function(){return t(n,r,ha.apply(void 0,arguments))};return i.withConfig=function(i){return e(t,n,dn({},r,{},i))},i.attrs=function(i){return e(t,n,dn({},r,{attrs:Array.prototype.concat(r.attrs,i).filter(Boolean)}))},i}(fo,e)};`a.abbr.address.area.article.aside.audio.b.base.bdi.bdo.big.blockquote.body.br.button.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.keygen.label.legend.li.link.main.map.mark.marquee.menu.menuitem.meta.meter.nav.noscript.object.ol.optgroup.option.output.p.param.picture.pre.progress.q.rp.rt.ruby.s.samp.script.section.select.small.source.span.strong.style.sub.summary.sup.table.tbody.td.textarea.tfoot.th.thead.time.title.tr.track.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.text.textPath.tspan`.split(`.`).forEach((function(e){B[e]=B(e)}));var po=function(){function e(e,t){this.rules=e,this.componentId=t,this.isStatic=fi(e),oi.registerId(this.componentId+1)}var t=e.prototype;return t.createStyles=function(e,t,n,r){var i=r(pa(this.rules,t,n,r).join(``),``),a=this.componentId+e;n.insertRules(a,a,i)},t.removeStyles=function(e,t){t.clearRules(this.componentId+e)},t.renderStyles=function(e,t,n,r){e>2&&oi.registerId(this.componentId+e),this.removeStyles(e,n),this.createStyles(e,t,n,r)},e}();(function(){function e(){var e=this;this._emitSheetCSS=function(){var t=e.instance.toString();if(!t)return``;var n=_r();return`<style `+[n&&`nonce="`+n+`"`,tr+`="true"`,`data-styled-version="5.3.11"`].filter(Boolean).join(` `)+`>`+t+`</style>`},this.getStyleTags=function(){return e.sealed?ar(2):e._emitSheetCSS()},this.getStyleElement=function(){var t;if(e.sealed)return ar(2);var n=((t={})[tr]=``,t[`data-styled-version`]=`5.3.11`,t.dangerouslySetInnerHTML={__html:e.instance.toString()},t),r=_r();return r&&(n.nonce=r),[g.default.createElement(`style`,dn({},n,{key:`sc-0-0`}))]},this.seal=function(){e.sealed=!0},this.instance=new oi({isServer:!0}),this.sealed=!1}var t=e.prototype;return t.collectStyles=function(e){return this.sealed?ar(2):g.default.createElement(oa,{sheet:this.instance},e)},t.interleaveWithNodeStream=function(e){return ar(3)},e})();var mo=e(((e,t)=>{var n;(function(){var e={}.hasOwnProperty;function r(){for(var e=``,t=0;t<arguments.length;t++){var n=arguments[t];n&&(e=a(e,i(n)))}return e}function i(t){if(typeof t==`string`||typeof t==`number`)return t;if(typeof t!=`object`)return``;if(Array.isArray(t))return r.apply(null,t);if(t.toString!==Object.prototype.toString&&!t.toString.toString().includes(`[native code]`))return t.toString();var n=``;for(var i in t)e.call(t,i)&&t[i]&&(n=a(n,i));return n}function a(e,t){return t?e?e+` `+t:e+t:e}t!==void 0&&t.exports?(r.default=r,t.exports=r):typeof n==`function`&&typeof n.amd==`object`&&n.amd?n(`classnames`,[],function(){return r}):window.classNames=r})()}));e(((e,t)=>{t.exports=function(e,t,n,r,i,a,o,s){if(!e){var c;if(t===void 0)c=Error(`Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.`);else{var l=[n,r,i,a,o,s],u=0;c=Error(t.replace(/%s/g,function(){return l[u++]})),c.name=`Invariant Violation`}throw c.framesToPop=1,c}}}))();function ho(e){return`default`+e.charAt(0).toUpperCase()+e.substr(1)}function go(e){var t=function(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return typeof t==`symbol`?t:String(t)}function _o(e,t){return Object.keys(t).reduce(function(n,r){var i,a=n[ho(r)],o=n[r],s=R(n,[ho(r),r].map(go)),c=t[r],l=function(e,t,n){var r=(0,g.useRef)(e!==void 0),i=(0,g.useState)(t),a=i[0],o=i[1],s=e!==void 0,c=r.current;return r.current=s,!s&&c&&a!==t&&o(t),[s?e:a,(0,g.useCallback)(function(e){var t=[...arguments].slice(1);n&&n.apply(void 0,[e].concat(t)),o(e)},[n])]}(o,a,e[c]),u=l[0],d=l[1];return C({},s,(i={},i[r]=u,i[c]=d,i))},e)}var es=g.default.createContext({});es.Consumer,es.Provider;function V(e,t){var n=(0,g.useContext)(es);return e||n[t]||t}var ts=g.default.createContext(null),ns=function(e,t){return t===void 0&&(t=null),e==null?t||null:String(e)},rs=/([A-Z])/g,is=/^ms-/;function as(e){return e.replace(rs,`-$1`).toLowerCase().replace(is,`-ms-`)}var os=/^((translate|rotate|scale)(X|Y|Z|3d)?|matrix(3d)?|perspective|skew(X|Y)?)$/i;function ss(e,t){var n=``,r=``;if(typeof t==`string`)return e.style.getPropertyValue(as(t))||function(e){var t=e&&e.ownerDocument||document;return t&&t.defaultView||window}(e).getComputedStyle(e,void 0).getPropertyValue(as(t));Object.keys(t).forEach(function(i){var a=t[i];!a&&a!==0?e.style.removeProperty(as(i)):i&&os.test(i)?r+=i+`(`+a+`) `:n+=as(i)+`: `+a+`;`}),r&&(n+=`transform: `+r+`;`),e.style.cssText+=`;`+n}var cs={disabled:!1},ls=g.default.createContext(null),us=`unmounted`,ds=`exited`,fs=`entering`,ps=`entered`,ms=`exiting`,hs=function(e){function t(t,n){var r=e.call(this,t,n)||this,i=n&&!n.isMounting?t.enter:t.appear,a;return r.appearStatus=null,t.in?i?(a=ds,r.appearStatus=fs):a=ps:a=t.unmountOnExit||t.mountOnEnter?us:ds,r.state={status:a},r.nextCallback=null,r}y(t,e),t.getDerivedStateFromProps=function(e,t){return e.in&&t.status===`unmounted`?{status:ds}:null};var n=t.prototype;return n.componentDidMount=function(){this.updateStatus(!0,this.appearStatus)},n.componentDidUpdate=function(e){var t=null;if(e!==this.props){var n=this.state.status;this.props.in?n!==`entering`&&n!==`entered`&&(t=fs):(n===`entering`||n===`entered`)&&(t=ms)}this.updateStatus(!1,t)},n.componentWillUnmount=function(){this.cancelNextCallback()},n.getTimeouts=function(){var e=this.props.timeout,t=n=r=e,n,r;return e!=null&&typeof e!=`number`&&(t=e.exit,n=e.enter,r=e.appear===void 0?n:e.appear),{exit:t,enter:n,appear:r}},n.updateStatus=function(e,t){if(e===void 0&&(e=!1),t!==null){if(this.cancelNextCallback(),t===`entering`){if(this.props.unmountOnExit||this.props.mountOnEnter){var n=this.props.nodeRef?this.props.nodeRef.current:_.default.findDOMNode(this);n&&n.scrollTop}this.performEnter(e)}else this.performExit()}else this.props.unmountOnExit&&this.state.status===`exited`&&this.setState({status:us})},n.performEnter=function(e){var t=this,n=this.props.enter,r=this.context?this.context.isMounting:e,i=this.props.nodeRef?[r]:[_.default.findDOMNode(this),r],a=i[0],o=i[1],s=this.getTimeouts(),c=r?s.appear:s.enter;!e&&!n||cs.disabled?this.safeSetState({status:ps},function(){t.props.onEntered(a)}):(this.props.onEnter(a,o),this.safeSetState({status:fs},function(){t.props.onEntering(a,o),t.onTransitionEnd(c,function(){t.safeSetState({status:ps},function(){t.props.onEntered(a,o)})})}))},n.performExit=function(){var e=this,t=this.props.exit,n=this.getTimeouts(),r=this.props.nodeRef?void 0:_.default.findDOMNode(this);!t||cs.disabled?this.safeSetState({status:ds},function(){e.props.onExited(r)}):(this.props.onExit(r),this.safeSetState({status:ms},function(){e.props.onExiting(r),e.onTransitionEnd(n.exit,function(){e.safeSetState({status:ds},function(){e.props.onExited(r)})})}))},n.cancelNextCallback=function(){this.nextCallback!==null&&(this.nextCallback.cancel(),this.nextCallback=null)},n.safeSetState=function(e,t){t=this.setNextCallback(t),this.setState(e,t)},n.setNextCallback=function(e){var t=this,n=!0;return this.nextCallback=function(r){n&&(n=!1,t.nextCallback=null,e(r))},this.nextCallback.cancel=function(){n=!1},this.nextCallback},n.onTransitionEnd=function(e,t){this.setNextCallback(t);var n=this.props.nodeRef?this.props.nodeRef.current:_.default.findDOMNode(this),r=e==null&&!this.props.addEndListener;if(!n||r)setTimeout(this.nextCallback,0);else{if(this.props.addEndListener){var i=this.props.nodeRef?[this.nextCallback]:[n,this.nextCallback],a=i[0],o=i[1];this.props.addEndListener(a,o)}e!=null&&setTimeout(this.nextCallback,e)}},n.render=function(){var e=this.state.status;if(e===`unmounted`)return null;var t=this.props,n=t.children;t.in,t.mountOnEnter,t.unmountOnExit,t.appear,t.enter,t.exit,t.timeout,t.addEndListener,t.onEnter,t.onEntering,t.onEntered,t.onExit,t.onExiting,t.onExited,t.nodeRef;var r=R(t,[`children`,`in`,`mountOnEnter`,`unmountOnExit`,`appear`,`enter`,`exit`,`timeout`,`addEndListener`,`onEnter`,`onEntering`,`onEntered`,`onExit`,`onExiting`,`onExited`,`nodeRef`]);return g.default.createElement(ls.Provider,{value:null},typeof n==`function`?n(e,r):g.default.cloneElement(g.Children.only(n),r))},t}(g.Component);function gs(){}hs.contextType=ls,hs.propTypes={},hs.defaultProps={in:!1,mountOnEnter:!1,unmountOnExit:!1,appear:!1,enter:!0,exit:!0,onEnter:gs,onEntering:gs,onEntered:gs,onExit:gs,onExiting:gs,onExited:gs},hs.UNMOUNTED=us,hs.EXITED=ds,hs.ENTERING=fs,hs.ENTERED=ps,hs.EXITING=ms;var _s=!!(typeof window<`u`&&window.document&&window.document.createElement),ec=!1,tc=!1;try{var nc={get passive(){return ec=!0},get once(){return tc=ec=!0}};_s&&(window.addEventListener(`test`,nc,nc),window.removeEventListener(`test`,nc,!0))}catch{}function rc(e,t,n,r){return function(e,t,n,r){if(r&&typeof r!=`boolean`&&!tc){var i=r.once,a=r.capture,o=n;!tc&&i&&(o=n.__once||function e(r){this.removeEventListener(t,e,a),n.call(this,r)},n.__once=o),e.addEventListener(t,o,ec?r:a)}e.addEventListener(t,n,r)}(e,t,n,r),function(){(function(e,t,n,r){var i=r&&typeof r!=`boolean`?r.capture:r;e.removeEventListener(t,n,i),n.__once&&e.removeEventListener(t,n.__once,i)})(e,t,n,r)}}function ic(e,t){var n=ss(e,t)||``,r=n.indexOf(`ms`)===-1?1e3:1;return parseFloat(n)*r}function ac(e,t){var n=function(e,t,n,r){n??=function(e){var t=ss(e,`transitionDuration`)||``,n=t.indexOf(`ms`)===-1?1e3:1;return parseFloat(t)*n}(e)||0;var i=function(e,t,n){n===void 0&&(n=5);var r=!1,i=setTimeout(function(){r||function(e,t,n,r){if(n===void 0&&(n=!1),r===void 0&&(r=!0),e){var i=document.createEvent(`HTMLEvents`);i.initEvent(t,n,r),e.dispatchEvent(i)}}(e,`transitionend`,!0)},t+n),a=rc(e,`transitionend`,function(){r=!0},{once:!0});return function(){clearTimeout(i),a()}}(e,n,r),a=rc(e,`transitionend`,t);return function(){i(),a()}}(e,function(r){r.target===e&&(n(),t(r))},ic(e,`transitionDuration`)+ic(e,`transitionDelay`))}function oc(){return[...arguments].filter(function(e){return e!=null}).reduce(function(e,t){if(typeof t!=`function`)throw Error(`Invalid Argument Type, must only provide functions, undefined, or null.`);return e===null?t:function(){var n=[...arguments];e.apply(this,n),t.apply(this,n)}},null)}var sc=t(mo()),cc=[`onEnter`,`onEntering`,`onEntered`,`onExit`,`onExiting`,`className`,`children`,`dimension`,`getDimensionValue`],lc,uc={height:[`marginTop`,`marginBottom`],width:[`marginLeft`,`marginRight`]};function dc(e,t){var n=t[`offset`+e[0].toUpperCase()+e.slice(1)],r=uc[e];return n+parseInt(ss(t,r[0]),10)+parseInt(ss(t,r[1]),10)}var fc=(lc={},lc[ds]=`collapse`,lc[ms]=`collapsing`,lc[fs]=`collapsing`,lc[ps]=`collapse show`,lc),pc={in:!1,timeout:300,mountOnEnter:!1,unmountOnExit:!1,appear:!1,getDimensionValue:dc},mc=g.default.forwardRef(function(e,t){var n=e.onEnter,r=e.onEntering,i=e.onEntered,a=e.onExit,o=e.onExiting,s=e.className,c=e.children,l=e.dimension,u=l===void 0?`height`:l,d=e.getDimensionValue,f=d===void 0?dc:d,p=R(e,cc),m=typeof u==`function`?u():u,h=(0,g.useMemo)(function(){return oc(function(e){e.style[m]=`0`},n)},[m,n]),_=(0,g.useMemo)(function(){return oc(function(e){var t=`scroll`+m[0].toUpperCase()+m.slice(1);e.style[m]=e[t]+`px`},r)},[m,r]),v=(0,g.useMemo)(function(){return oc(function(e){e.style[m]=null},i)},[m,i]),y=(0,g.useMemo)(function(){return oc(function(e){e.style[m]=f(m,e)+`px`,e.offsetHeight},a)},[a,f,m]),b=(0,g.useMemo)(function(){return oc(function(e){e.style[m]=null},o)},[m,o]);return g.default.createElement(hs,C({ref:t,addEndListener:ac},p,{"aria-expanded":p.role?p.in:null,onEnter:h,onEntering:_,onEntered:v,onExit:y,onExiting:b}),function(e,t){return g.default.cloneElement(c,C({},t,{className:(0,sc.default)(s,c.props.className,fc[e],m===`width`&&`width`)}))})});mc.defaultProps=pc;function hc(e){let t=function(e){let t=(0,g.useRef)(e);return(0,g.useEffect)(()=>{t.current=e},[e]),t}(e);return(0,g.useCallback)(function(...e){return t.current&&t.current(...e)},[t])}var gc=/-(.)/g,_c=[`className`,`bsPrefix`,`as`],el=[`as`,`disabled`,`onKeyDown`];function tl(e){return!e||e.trim()===`#`}var nl=g.default.forwardRef(function(e,t){var n=e.as,r=n===void 0?`a`:n,i=e.disabled,a=e.onKeyDown,o=R(e,el),s=function(e){var t=o.href,n=o.onClick;(i||tl(t))&&e.preventDefault(),i?e.stopPropagation():n&&n(e)};return tl(o.href)&&(o.role=o.role||`button`,o.href=o.href||`#`),i&&(o.tabIndex=-1,o[`aria-disabled`]=!0),g.default.createElement(r,C({ref:t},o,{onClick:s,onKeyDown:oc(function(e){e.key===` `&&(e.preventDefault(),s(e))},a)}))});nl.displayName=`SafeAnchor`;var rl=g.default.createContext(null);rl.displayName=`CardContext`;var il=Function.prototype.bind.call(Function.prototype.call,[].slice),al=e(((e,t)=>{t.exports=function(){}})),ol=g.default.createContext(null);ol.displayName=`NavContext`;var sl=e=>!e||typeof e==`function`?e:t=>{e.current=t},cl=g.default.createContext(null);cl.displayName=`NavbarContext`;var ll=e(((e,t)=>{Object.defineProperty(e,"__esModule",{value:!0}),e.default=function(e){function t(t,n,r,i,a,o){var s=i||`<<anonymous>>`,c=o||r;if(n[r]==null)return t?Error(`Required `+a+" `"+c+"` was not specified in `"+s+"`."):null;var l=[...arguments].slice(6);return e.apply(void 0,[n,r,s,a,c].concat(l))}var n=t.bind(null,!1);return n.isRequired=t.bind(null,!0),n},t.exports=e.default})),ul=e(((e,t)=>{var n;Object.defineProperty(e,"__esModule",{value:!0}),e.default=function(){var e=[...arguments];return(0,r.default)(function(){var t=[...arguments],n=null;return e.forEach(function(e){if(n==null){var r=e.apply(void 0,t);r!=null&&(n=r)}}),n})};var r=(n=ll())&&n.__esModule?n:{default:n};t.exports=e.default})),dl=[`bsPrefix`,`fluid`,`as`,`className`],fl={fluid:!1},pl=g.default.forwardRef(function(e,t){var n=e.bsPrefix,r=e.fluid,i=e.as,a=i===void 0?`div`:i,o=e.className,s=R(e,dl),c=V(n,`container`),l=typeof r==`string`?`-`+r:`-fluid`;return g.default.createElement(a,C({ref:t},s,{className:(0,sc.default)(o,r?``+c+l:c)}))});pl.displayName=`Container`,pl.defaultProps=fl;var ml=g.default.createContext(null),hl=[`as`,`onSelect`,`activeKey`,`role`,`onKeyDown`],gl=function(){},_l=g.default.forwardRef(function(e,t){var n=e.as,r=n===void 0?`ul`:n,i=e.onSelect,a=e.activeKey,o=e.role,s=e.onKeyDown,c=R(e,hl),l=function(){let[,e]=(0,g.useReducer)(e=>!e,!1);return e}(),u=(0,g.useRef)(!1),d=(0,g.useContext)(ts),f=(0,g.useContext)(ml),p,m;f&&(o||=`tablist`,a=f.activeKey,p=f.getControlledId,m=f.getControllerId);var h=(0,g.useRef)(null),_=function(e){var t=h.current;if(!t)return null;var n=il(t.querySelectorAll(`[data-rb-event-key]:not(.disabled)`)),r=t.querySelector(`.active`);if(!r)return null;var i=n.indexOf(r);if(i===-1)return null;var a=i+e;return a>=n.length&&(a=0),a<0&&(a=n.length-1),n[a]},v=function(e,t){e!=null&&(i&&i(e,t),d&&d(e,t))},y=function(e){s&&s(e);var t;switch(e.key){case`ArrowLeft`:case`ArrowUp`:t=_(-1);break;case`ArrowRight`:case`ArrowDown`:t=_(1);break;default:return}t&&(e.preventDefault(),v(t.dataset.rbEventKey,e),u.current=!0,l())};(0,g.useEffect)(function(){if(h.current&&u.current){var e=h.current.querySelector(`[data-rb-event-key].active`);e&&e.focus()}u.current=!1});var b=function(e,t){return(0,g.useMemo)(()=>function(e,t){let n=sl(e),r=sl(t);return e=>{n&&n(e),r&&r(e)}}(e,t),[e,t])}(t,h);return g.default.createElement(ts.Provider,{value:v},g.default.createElement(ol.Provider,{value:{role:o,activeKey:ns(a),getControlledId:p||gl,getControllerId:m||gl}},g.default.createElement(r,C({},c,{onKeyDown:y,ref:b,role:o}))))});al();var eu=[`active`,`className`,`eventKey`,`onSelect`,`onClick`,`as`],tu={disabled:!1},nu=g.default.forwardRef(function(e,t){var n=e.active,r=e.className,i=e.eventKey,a=e.onSelect,o=e.onClick,s=e.as,c=R(e,eu),l=ns(i,c.href),u=(0,g.useContext)(ts),d=(0,g.useContext)(ol),f=n;if(d){!c.role&&d.role===`tablist`&&(c.role=`tab`);var p=d.getControllerId(l),m=d.getControlledId(l);c[`data-rb-event-key`]=l,c.id=p||c.id,c[`aria-controls`]=m||c[`aria-controls`],f=n==null&&l!=null?d.activeKey===l:n}c.role===`tab`&&(c.disabled&&(c.tabIndex=-1,c[`aria-disabled`]=!0),c[`aria-selected`]=f);var h=hc(function(e){o&&o(e),l!=null&&(a&&a(l,e),u&&u(l,e))});return g.default.createElement(s,C({},c,{ref:t,onClick:h,className:(0,sc.default)(r,f&&`active`)}))});nu.defaultProps=tu;var ru=[`bsPrefix`,`className`,`children`,`as`],iu=g.default.forwardRef(function(e,t){var n=e.bsPrefix,r=e.className,i=e.children,a=e.as,o=a===void 0?`div`:a,s=R(e,ru);return n=V(n,`nav-item`),g.default.createElement(o,C({},s,{ref:t,className:(0,sc.default)(r,n)}),i)});iu.displayName=`NavItem`;var au=[`bsPrefix`,`disabled`,`className`,`href`,`eventKey`,`onSelect`,`as`],ou={disabled:!1,as:nl},su=g.default.forwardRef(function(e,t){var n=e.bsPrefix,r=e.disabled,i=e.className,a=e.href,o=e.eventKey,s=e.onSelect,c=e.as,l=R(e,au);return n=V(n,`nav-link`),g.default.createElement(nu,C({},l,{href:a,ref:t,eventKey:o,as:c,disabled:r,onSelect:s,className:(0,sc.default)(i,n,r&&`disabled`)}))});su.displayName=`NavLink`,su.defaultProps=ou,ul();var cu=[`as`,`bsPrefix`,`variant`,`fill`,`justify`,`navbar`,`navbarScroll`,`className`,`children`,`activeKey`],lu={justify:!1,fill:!1},uu=g.default.forwardRef(function(e,t){var n,r=_o(e,{activeKey:`onSelect`}),i=r.as,a=i===void 0?`div`:i,o=r.bsPrefix,s=r.variant,c=r.fill,l=r.justify,u=r.navbar,d=r.navbarScroll,f=r.className,p=r.children,m=r.activeKey,h=R(r,cu),_=V(o,`nav`),v,y,b=!1,x=(0,g.useContext)(cl),S=(0,g.useContext)(rl);return x?(v=x.bsPrefix,b=u??!0):S&&(y=S.cardHeaderBsPrefix),g.default.createElement(_l,C({as:a,ref:t,activeKey:m,className:(0,sc.default)(f,(n={},n[_]=!b,n[v+`-nav`]=b,n[v+`-nav-scroll`]=b&&d,n[y+`-`+s]=!!y,n[_+`-`+s]=!!s,n[_+`-fill`]=c,n[_+`-justified`]=l,n))},h),p)});uu.displayName=`Nav`,uu.defaultProps=lu,uu.Item=iu,uu.Link=su;var du=[`bsPrefix`,`className`,`as`],fu=g.default.forwardRef(function(e,t){var n=e.bsPrefix,r=e.className,i=e.as,a=R(e,du);n=V(n,`navbar-brand`);var o=i||(a.href?`a`:`span`);return g.default.createElement(o,C({},a,{ref:t,className:(0,sc.default)(r,n)}))});fu.displayName=`NavbarBrand`;var pu=[`children`,`bsPrefix`],mu=g.default.forwardRef(function(e,t){var n=e.children,r=e.bsPrefix,i=R(e,pu);return r=V(r,`navbar-collapse`),g.default.createElement(cl.Consumer,null,function(e){return g.default.createElement(mc,C({in:!!(e&&e.expanded)},i),g.default.createElement(`div`,{ref:t,className:r},n))})});mu.displayName=`NavbarCollapse`;var hu=[`bsPrefix`,`className`,`children`,`label`,`as`,`onClick`],gu={label:`Toggle navigation`},_u=g.default.forwardRef(function(e,t){var n=e.bsPrefix,r=e.className,i=e.children,a=e.label,o=e.as,s=o===void 0?`button`:o,c=e.onClick,l=R(e,hu);n=V(n,`navbar-toggler`);var u=(0,g.useContext)(cl)||{},d=u.onToggle,f=u.expanded,p=hc(function(e){c&&c(e),d&&d()});return s===`button`&&(l.type=`button`),g.default.createElement(s,C({},l,{ref:t,onClick:p,"aria-label":a,className:(0,sc.default)(r,n,!f&&`collapsed`)}),i||g.default.createElement(`span`,{className:n+`-icon`}))});_u.displayName=`NavbarToggle`,_u.defaultProps=gu;var ed=[`bsPrefix`,`expand`,`variant`,`bg`,`fixed`,`sticky`,`className`,`children`,`as`,`expanded`,`onToggle`,`onSelect`,`collapseOnSelect`],H=function(e,t){var n=t===void 0?{}:t,r=n.displayName,i=r===void 0?function(e){return e[0].toUpperCase()+e.replace(gc,function(e,t){return t.toUpperCase()}).slice(1)}(e):r,a=n.Component,o=n.defaultProps,s=g.default.forwardRef(function(t,n){var r=t.className,i=t.bsPrefix,o=t.as,s=o===void 0?a||`div`:o,c=R(t,_c),l=V(i,e);return g.default.createElement(s,C({ref:n,className:(0,sc.default)(r,l)},c))});return s.defaultProps=o,s.displayName=i,s}(`navbar-text`,{Component:`span`}),td={expand:!0,variant:`light`,collapseOnSelect:!1},nd=g.default.forwardRef(function(e,t){var n=_o(e,{expanded:`onToggle`}),r=n.bsPrefix,i=n.expand,a=n.variant,o=n.bg,s=n.fixed,c=n.sticky,l=n.className,u=n.children,d=n.as,f=d===void 0?`nav`:d,p=n.expanded,m=n.onToggle,h=n.onSelect,_=n.collapseOnSelect,v=R(n,ed),y=V(r,`navbar`),b=(0,g.useCallback)(function(){h&&h.apply(void 0,arguments),_&&p&&m&&m(!1)},[h,_,p,m]);v.role===void 0&&f!==`nav`&&(v.role=`navigation`);var x=y+`-expand`;typeof i==`string`&&(x=x+`-`+i);var S=(0,g.useMemo)(function(){return{onToggle:function(){return m&&m(!p)},bsPrefix:y,expanded:!!p}},[y,p,m]);return g.default.createElement(cl.Provider,{value:S},g.default.createElement(ts.Provider,{value:b},g.default.createElement(f,C({ref:t},v,{className:(0,sc.default)(l,y,i&&x,a&&y+`-`+a,o&&`bg-`+o,c&&`sticky-`+c,s&&`fixed-`+s)}),u)))});nd.defaultProps=td,nd.displayName=`Navbar`,nd.Brand=fu,nd.Toggle=_u,nd.Collapse=mu,nd.Text=H;var rd=e((e=>{Object.defineProperty(e,"__esModule",{value:!0});var t=d();function n(){return(n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}var r=t.createElement(`svg`,{viewBox:`-2 -5 14 20`,height:`100%`,width:`100%`,style:{position:`absolute`,top:0}},t.createElement(`path`,{d:`M9.9 2.12L7.78 0 4.95 2.828 2.12 0 0 2.12l2.83 2.83L0 7.776 2.123 9.9 4.95 7.07 7.78 9.9 9.9 7.776 7.072 4.95 9.9 2.12`,fill:`#fff`,fillRule:`evenodd`})),i=t.createElement(`svg`,{height:`100%`,width:`100%`,viewBox:`-2 -5 17 21`,style:{position:`absolute`,top:0}},t.createElement(`path`,{d:`M11.264 0L5.26 6.004 2.103 2.847 0 4.95l5.26 5.26 8.108-8.107L11.264 0`,fill:`#fff`,fillRule:`evenodd`}));function a(e){if(e.length===7)return e;for(var t=`#`,n=1;n<4;n+=1)t+=e[n]+e[n];return t}function o(e,t,n,r,i){return function(e,t,n,r,i){var a=(e-n)/(t-n);if(a===0)return r;if(a===1)return i;for(var o=`#`,s=1;s<6;s+=2){var c=parseInt(r.substr(s,2),16),l=parseInt(i.substr(s,2),16),u=Math.round((1-a)*c+a*l).toString(16);u.length===1&&(u=`0`+u),o+=u}return o}(e,t,n,a(r),a(i))}var s=function(e){function r(t){e.call(this,t);var n=t.height,r=t.width,i=t.checked;this.t=t.handleDiameter||n-2,this.i=Math.max(r-n,r-(n+this.t)/2),this.o=Math.max(0,(n-this.t)/2),this.state={h:i?this.i:this.o},this.l=0,this.u=0,this.p=this.p.bind(this),this.v=this.v.bind(this),this.g=this.g.bind(this),this.k=this.k.bind(this),this.M=this.M.bind(this),this.m=this.m.bind(this),this.T=this.T.bind(this),this.$=this.$.bind(this),this.C=this.C.bind(this),this.D=this.D.bind(this),this.O=this.O.bind(this),this.S=this.S.bind(this)}return e&&(r.__proto__=e),(r.prototype=Object.create(e&&e.prototype)).constructor=r,r.prototype.componentDidMount=function(){this.W=!0},r.prototype.componentDidUpdate=function(e){e.checked!==this.props.checked&&this.setState({h:this.props.checked?this.i:this.o})},r.prototype.componentWillUnmount=function(){this.W=!1},r.prototype.I=function(e){this.H.focus(),this.setState({R:e,j:!0,B:Date.now()})},r.prototype.L=function(e){var t=this.state,n=t.R,r=t.h,i=(this.props.checked?this.i:this.o)+e-n;t.N||e===n||this.setState({N:!0});var a=Math.min(this.i,Math.max(this.o,i));a!==r&&this.setState({h:a})},r.prototype.U=function(e){var t=this.state,n=t.h,r=t.N,i=t.B,a=this.props.checked,o=(this.i+this.o)/2;this.setState({h:this.props.checked?this.i:this.o});var s=Date.now()-i;(!r||s<250||a&&n<=o||!a&&n>=o)&&this.A(e),this.W&&this.setState({N:!1,j:!1}),this.l=Date.now()},r.prototype.p=function(e){e.preventDefault(),typeof e.button==`number`&&e.button!==0||(this.I(e.clientX),window.addEventListener(`mousemove`,this.v),window.addEventListener(`mouseup`,this.g))},r.prototype.v=function(e){e.preventDefault(),this.L(e.clientX)},r.prototype.g=function(e){this.U(e),window.removeEventListener(`mousemove`,this.v),window.removeEventListener(`mouseup`,this.g)},r.prototype.k=function(e){this.X=null,this.I(e.touches[0].clientX)},r.prototype.M=function(e){this.L(e.touches[0].clientX)},r.prototype.m=function(e){e.preventDefault(),this.U(e)},r.prototype.$=function(e){Date.now()-this.l>50&&(this.A(e),Date.now()-this.u>50&&this.W&&this.setState({j:!1}))},r.prototype.C=function(){this.u=Date.now()},r.prototype.D=function(){this.setState({j:!0})},r.prototype.O=function(){this.setState({j:!1})},r.prototype.S=function(e){this.H=e},r.prototype.T=function(e){e.preventDefault(),this.H.focus(),this.A(e),this.W&&this.setState({j:!1})},r.prototype.A=function(e){var t=this.props;(0,t.onChange)(!t.checked,e,t.id)},r.prototype.render=function(){var e=this.props,r=e.checked,i=e.disabled,a=e.className,s=e.offColor,c=e.onColor,l=e.offHandleColor,u=e.onHandleColor,d=e.checkedIcon,f=e.uncheckedIcon,p=e.checkedHandleIcon,m=e.uncheckedHandleIcon,h=e.boxShadow,g=e.activeBoxShadow,_=e.height,v=e.width,y=e.borderRadius,b=function(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)===-1&&(n[r]=e[r]);return n}(e,[`checked`,`disabled`,`className`,`offColor`,`onColor`,`offHandleColor`,`onHandleColor`,`checkedIcon`,`uncheckedIcon`,`checkedHandleIcon`,`uncheckedHandleIcon`,`boxShadow`,`activeBoxShadow`,`height`,`width`,`borderRadius`,`handleDiameter`]),x=this.state,S=x.h,C=x.N,w=x.j,T={position:`relative`,display:`inline-block`,textAlign:`left`,opacity:i?.5:1,direction:`ltr`,borderRadius:_/2,WebkitTransition:`opacity 0.25s`,MozTransition:`opacity 0.25s`,transition:`opacity 0.25s`,touchAction:`none`,WebkitTapHighlightColor:`rgba(0, 0, 0, 0)`,WebkitUserSelect:`none`,MozUserSelect:`none`,msUserSelect:`none`,userSelect:`none`},E={height:_,width:v,margin:Math.max(0,(this.t-_)/2),position:`relative`,background:o(S,this.i,this.o,s,c),borderRadius:typeof y==`number`?y:_/2,cursor:i?`default`:`pointer`,WebkitTransition:C?null:`background 0.25s`,MozTransition:C?null:`background 0.25s`,transition:C?null:`background 0.25s`},D={height:_,width:Math.min(1.5*_,v-(this.t+_)/2+1),position:`relative`,opacity:(S-this.o)/(this.i-this.o),pointerEvents:`none`,WebkitTransition:C?null:`opacity 0.25s`,MozTransition:C?null:`opacity 0.25s`,transition:C?null:`opacity 0.25s`},O={height:_,width:Math.min(1.5*_,v-(this.t+_)/2+1),position:`absolute`,opacity:1-(S-this.o)/(this.i-this.o),right:0,top:0,pointerEvents:`none`,WebkitTransition:C?null:`opacity 0.25s`,MozTransition:C?null:`opacity 0.25s`,transition:C?null:`opacity 0.25s`},k={height:this.t,width:this.t,background:o(S,this.i,this.o,l,u),display:`inline-block`,cursor:i?`default`:`pointer`,borderRadius:typeof y==`number`?y-1:`50%`,position:`absolute`,transform:`translateX(`+S+`px)`,top:Math.max(0,(_-this.t)/2),outline:0,boxShadow:w?g:h,border:0,WebkitTransition:C?null:`background-color 0.25s, transform 0.25s, box-shadow 0.15s`,MozTransition:C?null:`background-color 0.25s, transform 0.25s, box-shadow 0.15s`,transition:C?null:`background-color 0.25s, transform 0.25s, box-shadow 0.15s`},A={height:this.t,width:this.t,opacity:Math.max(2*(1-(S-this.o)/(this.i-this.o)-.5),0),position:`absolute`,left:0,top:0,pointerEvents:`none`,WebkitTransition:C?null:`opacity 0.25s`,MozTransition:C?null:`opacity 0.25s`,transition:C?null:`opacity 0.25s`},j={height:this.t,width:this.t,opacity:Math.max(2*((S-this.o)/(this.i-this.o)-.5),0),position:`absolute`,left:0,top:0,pointerEvents:`none`,WebkitTransition:C?null:`opacity 0.25s`,MozTransition:C?null:`opacity 0.25s`,transition:C?null:`opacity 0.25s`};return t.createElement(`div`,{className:a,style:T},t.createElement(`div`,{className:`react-switch-bg`,style:E,onClick:i?null:this.T,onMouseDown:function(e){return e.preventDefault()}},d&&t.createElement(`div`,{style:D},d),f&&t.createElement(`div`,{style:O},f)),t.createElement(`div`,{className:`react-switch-handle`,style:k,onClick:function(e){return e.preventDefault()},onMouseDown:i?null:this.p,onTouchStart:i?null:this.k,onTouchMove:i?null:this.M,onTouchEnd:i?null:this.m,onTouchCancel:i?null:this.O},m&&t.createElement(`div`,{style:A},m),p&&t.createElement(`div`,{style:j},p)),t.createElement(`input`,n({},{type:`checkbox`,role:`switch`,"aria-checked":r,checked:r,disabled:i,style:{border:0,clip:`rect(0 0 0 0)`,height:1,margin:-1,overflow:`hidden`,padding:0,position:`absolute`,width:1}},b,{ref:this.S,onFocus:this.D,onBlur:this.O,onKeyUp:this.C,onChange:this.$})))},r}(t.Component);s.defaultProps={disabled:!1,offColor:`#888`,onColor:`#080`,offHandleColor:`#fff`,onHandleColor:`#fff`,uncheckedIcon:r,checkedIcon:i,boxShadow:null,activeBoxShadow:`0 0 2px 3px #3bf`,height:28,width:56},e.default=s})),id=t(e(((e,t)=>{t.exports=rd()}))()),ad=ha`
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
`,od=B.section`${ad}`,sd=B.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 3rem 2rem;

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
  }
`,cd=B.section`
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
    width: 200px;
    height: 200px;
    border-radius: 50%;
    object-fit: cover;
    margin: 2rem auto;
    border: 2px solid ${e=>e.theme.colors.border};
    transition: transform 0.5s cubic-bezier(0.2, 0, 0, 1), border-color 0.5s, box-shadow 0.5s;

    &:hover {
      transform: scale(1.06);
      border-color: ${e=>e.theme.colors.accent};
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.18);
    }

    @media (max-width: 480px) {
      width: 180px;
      height: 180px;
    }
  }
`,ld=B.section`
  ${ad}
  margin-block: 2.5rem;

  > h2 {
    margin: 0 0 2.5rem;
    text-align: center;
  }

  &.compact > h2 {
    margin-bottom: 1.5rem;
    font-size: 1.75rem;
  }
`,ud=B.div`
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
    color: ${e=>e.theme.colors.accent};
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

    .clients {
      margin-top: 1.25rem;
      color: ${e=>e.theme.colors.textSecondary};

      ul {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 1rem 1.75rem;
        margin: 0.75rem 0 0;
        padding: 0;
        list-style: none;
        opacity: 0.8;
      }

      li {
        display: flex;
        margin: 0;
        font-size: 0.95rem;
        font-weight: 600;
        line-height: 1.2;
      }

      .logo {
        background: currentColor;
        -webkit-mask: center / contain no-repeat;
        mask: center / contain no-repeat;
      }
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
  }
`,dd=B.div`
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
`,fd=B.div`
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

    h4 {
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
`,pd=B.div`
  text-align: center;

  p {
    font-size: 1.1rem;
  }
`,md=B.dl`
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
    border-radius: 50%;
    transform: translateY(-50%);
    cursor: grab;
    touch-action: pan-y;

    &:active { cursor: grabbing; }
    &:focus-visible { outline: 3px solid ${e=>e.theme.colors.accent}; outline-offset: -44px; }
  }

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);

    .place { min-height: 0; padding: 1.5rem; }
    .globe { position: static; display: block; width: 116%; height: auto; aspect-ratio: 1; margin: 0 -8% -8%; transform: none; }
  }
`,hd=B.form`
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

  @media (max-width: 600px) { grid-template-columns: minmax(0, 1fr); }
`,gd=B.div`
  > p { max-width: 46rem; }

  .pets {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(230px, 100%), 1fr));
    gap: 1.5rem;
    margin: 1.75rem 0;
    padding: 0;
    list-style: none;

    > li { margin: 0; }
  }

  .picture { overflow: hidden; border: 1px solid ${e=>e.theme.colors.border}; border-radius: 12px; }
  .picture img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; object-position: top; transition: transform 0.6s cubic-bezier(0.2, 0, 0, 1); }
  .picture:hover img { transform: scale(1.04); }
  h3 { margin: 0.9rem 0 0; font-size: 1.05rem; }
  h3 small { display: block; margin-top: 0.2rem; color: ${e=>e.theme.colors.textSecondary}; font-size: 0.9rem; font-weight: 500; }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 0.7rem 0 0;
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
`,_d=B.div`
  > p { max-width: 46rem; margin-bottom: 1.5rem; }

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

  ul { display: flex; flex: none; margin: 0; padding: 0; list-style: none; opacity: 0.85; }
  li { display: flex; align-items: center; gap: 0.6rem; margin: 0; padding: 0.75rem 2.75rem 0.75rem 0; color: ${e=>e.theme.colors.textSecondary}; font-weight: 600; white-space: nowrap; }
  li svg { opacity: 0.85; }

  @media (prefers-reduced-motion: reduce) {
    .row-band { -webkit-mask-image: none; mask-image: none; }
    ul { flex: 1; flex-wrap: wrap; }
    .copy { display: none; }
  }
`,ef=B.div`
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
      color: ${e=>e.theme.colors.accent};
      box-shadow: inset 0 0 0 1px ${e=>e.theme.colors.accent};

      &:hover {
        color: ${e=>e.theme.colors.accent};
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
`;B.li`
  line-height: 1.8;
  margin-bottom: 1rem;
  color: ${e=>e.theme.colors.textSecondary};

  strong {
    color: ${e=>e.theme.colors.text};
  }

  a {
    color: ${e=>e.theme.colors.accent};
    text-decoration: none;

    &:hover {
      opacity: 0.7;
    }
  }
`;var tf=B.div`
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

  a.primary {
    background: ${e=>e.theme.colors.accent};
    color: white;
  }
`,nf=B.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr));
  gap: 3rem;

  h2 {
    font-size: 1.75rem;
  }
`,rf=B.div`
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

    @media (prefers-reduced-motion: no-preference) {
      animation: fill 1.1s cubic-bezier(0.05, 0.7, 0.1, 1) 0.2s backwards;
    }
  }
`,af=B.ul`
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
`,of=B.div`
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
`,sf=B.dialog`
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
`,cf=B.ul`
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
`,lf=B.div`
  --name: 230px;
  position: relative;
  padding: 1.5rem 2rem 2rem;
  border: 1px solid ${e=>e.theme.colors.border};
  border-radius: 16px;
  background: ${e=>e.theme.colors.surface};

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

  h3 {
    margin: 0.75rem 0 0.4rem;
    color: ${e=>e.theme.colors.textSecondary};
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: 0;
  }

  button {
    display: grid;
    grid-template-columns: var(--name) minmax(0, 1fr);
    align-items: center;
    width: 100%;
    padding: 0.2rem 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: ${e=>e.theme.colors.text};
    font-size: 0.95rem;
    text-align: left;
  }

  .name {
    padding-right: 1rem;
    line-height: 1.3;
  }

  /* Vertical rules every two years, matching the axis. */
  .lane {
    position: relative;
    height: 30px;
    background: repeating-linear-gradient(to right, ${e=>e.theme.colors.border} 0 1px, transparent 1px calc(100% / 7));
  }

  .bar {
    position: absolute;
    inset-block: 3px;
    display: flex;
    align-items: center;
    padding: 0 0.6rem;
    border-radius: 7px;
    background: ${e=>e.theme.colors.textSecondary};
    color: ${e=>e.theme.colors.background};
    transform-origin: left;
    transition: filter 0.2s ease;
  }

  .roles .bar {
    background: ${e=>e.theme.colors.accent};
    color: #fff;
  }

  .delivery .bar {
    background: #17708A;
    color: #fff;
  }

  /* Agile work is drawn in short iterations. */
  .delivery button:last-child .bar {
    padding: 0;
    overflow: visible;
    background: repeating-linear-gradient(to right, #177A42 0 22px, transparent 22px 25px);
  }

  .delivery button:last-child .bar:not(.before):not(.after) small {
    align-self: stretch;
    display: flex;
    align-items: center;
    padding: 0 0.6rem;
    border-radius: 7px 0 0 7px;
    background: #177A42;
  }

  .bar small {
    overflow: hidden;
    font-size: 0.75rem;
    font-weight: 600;
    white-space: nowrap;
  }

  .before small, .after small {
    position: absolute;
    left: calc(100% + 0.5rem);
    color: ${e=>e.theme.colors.textSecondary};
  }

  .before small {
    right: calc(100% + 0.5rem);
    left: auto;
  }

  .delivery .before small {
    display: none;
  }

  button:hover .bar {
    filter: brightness(1.15);
  }

  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      .bar {
        animation: fill linear both;
        animation-timeline: view();
        animation-range: entry 0px entry 260px;
      }
    }
  }

  @media (max-width: 768px) {
    --name: 0px;
    padding: 1.25rem 1.25rem 1.5rem;

    .axis span:nth-child(even) {
      display: none;
    }

    button {
      grid-template-columns: minmax(0, 1fr);
      padding: 0.35rem 0;
    }

    .lane {
      height: 24px;
    }

    .bar small, .delivery button:last-child .bar small {
      display: none !important;
    }
  }
`,uf=B.div`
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
    color: ${e=>e.theme.colors.accent};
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
`,df=B.svg`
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

  @media (max-width: 600px) {
    text { font-size: 21px; }
    .detail { display: none; }
  }

  @media (prefers-reduced-motion: no-preference) {
    .wire { animation: flow 1.2s linear infinite; }
  }
`,ff=B.article`
  max-width: 1180px;
  margin: 0 auto;
  padding: 3rem 1.5rem 5rem;

  h1 { max-width: 60rem; margin: 0.3rem 0 1.25rem; font-size: clamp(2.3rem, 5.5vw, 4.5rem); line-height: 1.02; }
  h2 { margin: 0 0 1rem; font-size: clamp(1.7rem, 3.4vw, 2.6rem); line-height: 1.1; }
  section { margin-top: 5rem; }
  ul, ol { margin: 0; padding: 0; list-style: none; }
  .years { margin: 1.5rem 0 0; color: ${e=>e.theme.colors.accent}; font-weight: 700; }
  .intro, .lead { max-width: 46rem; font-size: 1.15rem; }
  .note { margin-top: 1rem; color: ${e=>e.theme.colors.textSecondary}; font-size: 0.95rem; }

  .project-cover {
    overflow: hidden;
    max-width: 900px;
    margin-top: 2.5rem;
    border-radius: 24px;
    background: #fff;

    > img { display: block; width: 100%; max-height: 520px; object-fit: cover; }
    &.contain > img { padding: 4rem; object-fit: contain; max-height: 320px; }
    iframe, .video { display: block; position: relative; width: 100%; aspect-ratio: 16 / 9; padding: 0; border: 0; border-radius: 0; background: #000; }
    .video img { width: 100%; height: 100%; object-fit: cover; }
    .play { position: absolute; inset: 0; display: grid; place-items: center; width: 72px; height: 72px; margin: auto; border-radius: 50%; background: rgba(0, 0, 0, 0.6); color: #fff; }
  }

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
    ul { margin-bottom: 2.5rem; }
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

    strong { display: block; font-size: clamp(2.2rem, 5vw, 3.8rem); font-weight: 800; letter-spacing: -0.04em; line-height: 1.1; }
  }

  .steps {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2rem 2.5rem;
    margin-top: 1.5rem;

    li { padding-top: 1.1rem; border-top: 3px solid ${e=>e.theme.colors.accent}; }
    h3 { margin: 0 0 0.4rem; font-size: 1.2rem; }
    p { margin: 0; }
  }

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
  .split + h3 { margin: 3rem 0 0; font-size: 1.5rem; }
  .split + h3 + .chart { margin-top: 1.25rem; }

  .chart {
    margin: 2.5rem 0 0;
    padding: 1.5rem;
    border-radius: 20px;
    background: ${e=>e.theme.colors.panel};

    figcaption { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; margin-bottom: 1rem; }
    figcaption strong { margin-right: auto; }
    figcaption span::before { content: ''; display: inline-block; width: 12px; height: 12px; margin-right: 0.45rem; border-radius: 3px; background: #E09600; }
    figcaption .used::before { background: ${e=>e.theme.colors.accent}; }
    svg { display: block; width: 100%; }
    text { fill: ${e=>e.theme.colors.textSecondary}; font-size: 13px; }
    line { stroke: ${e=>e.theme.colors.border}; }
    rect.used { fill: ${e=>e.theme.colors.accent}; }
    rect.sent { fill: #E09600; }
    rect.heat { fill: #D1495B; }
    figcaption .heat::before { background: #D1495B; }
    rect.oven { fill: #0E9384; }
    figcaption .oven::before { background: #0E9384; }
    rect.home { fill: ${e=>e.theme.colors.textSecondary}; }
    figcaption .home::before { background: ${e=>e.theme.colors.textSecondary}; }
    rect.hit { fill: transparent; }
    rect.hit:hover { fill: ${e=>e.theme.colors.text}; fill-opacity: 0.12; }
    .on-fill { pointer-events: none; }
    .on-fill text { fill: #fff; font-weight: 700; }
    .callout text { fill: ${e=>e.theme.colors.text}; font-weight: 700; }
    .compare { display: grid; gap: 1.1rem; margin: 0; }
    .compare div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0.35rem 1rem; }
    .compare dt { color: ${e=>e.theme.colors.text}; font-weight: 600; }
    .compare dd { margin: 0; color: ${e=>e.theme.colors.text}; font-weight: 700; font-variant-numeric: tabular-nums; }
    .compare i { grid-column: 1 / -1; height: 30px; border-radius: 4px; background: #E09600; }
    .compare .now i { background: ${e=>e.theme.colors.accent}; }
    polyline { fill: none; stroke: #E09600; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; }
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

  .next { display: flex; flex-wrap: wrap; align-items: center; gap: 0.3rem 0.8rem; margin-top: 5rem; color: ${e=>e.theme.colors.text}; font-size: clamp(1.2rem, 2.6vw, 1.8rem); font-weight: 700; }
  .next small { width: 100%; color: ${e=>e.theme.colors.textSecondary}; font-size: 1rem; font-weight: 500; }

  @media (max-width: 800px) {
    section { margin-top: 3.5rem; }
    .columns, .steps, .shots-grid, .split { grid-template-columns: minmax(0, 1fr); }
    .numbers-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .chart { padding: 1rem 0.75rem; }
    .chart text { font-size: 17px; }
  }
`,pf=e((e=>{l();var t=d(),n=60103;if(e.Fragment=60107,typeof Symbol==`function`&&Symbol.for){var r=Symbol.for;n=r(`react.element`),e.Fragment=r(`react.fragment`)}var i=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a=Object.prototype.hasOwnProperty,o={key:!0,ref:!0,__self:!0,__source:!0};function s(e,t,r){var s,c={},l=null,u=null;for(s in r!==void 0&&(l=``+r),t.key!==void 0&&(l=``+t.key),t.ref!==void 0&&(u=t.ref),t)a.call(t,s)&&!o.hasOwnProperty(s)&&(c[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)c[s]===void 0&&(c[s]=t[s]);return{$$typeof:n,type:e,key:l,ref:u,props:c,_owner:i.current}}e.jsx=s,e.jsxs=s})),U=e(((e,t)=>{t.exports=pf()}))(),mf=({path:e})=>U.jsx(`svg`,{viewBox:`0 0 16 16`,width:`18`,height:`18`,fill:`currentColor`,"aria-hidden":`true`,children:U.jsx(`path`,{d:e})}),hf=()=>U.jsx(`svg`,{className:`arrow`,viewBox:`0 0 12 12`,width:`11`,height:`11`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:U.jsx(`path`,{d:`M3 9l6-6M4 3h5v5`})}),W={send:`M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576zm6.787-8.201L1.591 6.602l4.339 2.76z`,sun:`M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708`,moon:`M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278`,linkedin:`M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z`,github:`M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8`};function G(){let e=ct(de);return(t,n)=>{e.location.pathname!==t&&e.push(t),setTimeout(()=>{let e=n&&document.getElementById(n);e&&(e.scrollIntoView({block:`center`}),e.classList.add(`found`),setTimeout(()=>e.classList.remove(`found`),2400))},80)}}var gf=new Date().getFullYear()-2017,_f=`Senior IT Project Manager and Scrum Master with ${gf} years of experience leading distributed, cross-functional teams through Agile and Waterfall delivery, from SaaS to education and medical technology. Based in Portugal and working remotely with international teams since 2019.`,K=e=>e.normalize(`NFD`).replace(/[^a-zA-Z0-9]+/g,`-`).replace(/-$/,``).toLowerCase(),ep=[{prefix:``,value:gf,suffix:``,label:`years of experience`},{prefix:``,value:50,suffix:`+`,label:`projects led`},{prefix:`€`,value:6,suffix:`M+`,label:`combined budget of projects I have managed`},{prefix:`€`,value:200,suffix:`k+`,label:`raised with funding proposals I wrote`}],tp=[{years:`2026 - Today`,role:`Senior IT Project Manager`,company:`Skill-Up Technologies`,url:`https://skillup.tech/`,logo:`/company-skillup.png`,bullets:[`Managing two national digital education projects for the Portuguese Ministry of Education, through its institute EduQA: Ecossistema de Aprendizagem, the learning platform, and Recursos Educativos Digitais (RED), its interactive resources.`,`Working directly with the technical team and implementing changes on the website myself, so that it meets the public specification.`,`Combining project management with IT and artificial intelligence to help build the future of education in Portugal.`,`Reporting to the sales team, the software architecture team and the company's management.`],media:[{label:`Ecossistema de Aprendizagem`,image:`/ea-resources.jpg`,url:`https://ea.eduqa.pt/`},{label:`Recursos Educativos Digitais`,image:`/red-resources.jpg`,url:`https://lms.gired.pt/`}],inlineLinks:[{label:`Ecossistema de Aprendizagem`,url:`https://ea.eduqa.pt/`}]},{years:`2025 - 2026`,role:`Senior Project Manager`,company:`Sovos`,url:`https://sovos.com/`,logo:`/company-sovos.svg`,bullets:[`Represented Sovos in front of its clients, in an extremely client-facing role built on trust, clear communication and customer satisfaction.`,`Managed a portfolio of clients with many subprojects active at the same time, setting priorities across clients, internal teams and external partners.`,`Led 40+ end-to-end e-invoicing and tax compliance projects, from kick-off to closure, managing scope, timelines, budget and risks.`,`Delivered ERP integrations and ensured compliance with local and international regulatory requirements.`,`Mentored junior PMs and drove continuous process improvement initiatives.`],clients:[{name:`Volkswagen Group`,logo:`volkswagen.svg`,width:28,height:28},{name:`Stellantis`,logo:`stellantis.svg`,width:95,height:20},{name:`BMW Group`,logo:`bmw.svg`,width:30,height:30},{name:`Faurecia`,logo:`faurecia.svg`,width:78,height:24},{name:`Adient`,logo:`adient.png`,width:70,height:28},{name:`TMG Group`,logo:`tmg.png`,width:52,height:24},{name:`Santander`,logo:`santander.png`,width:97,height:17},{name:`Millennium bcp`,logo:`millennium.png`,width:95,height:22},{name:`Jerónimo Martins`,logo:`jeronimomartins.svg`,width:85,height:30},{name:`Sonae`,logo:`sonae.png`,width:72,height:20},{name:`Galp`,logo:`galp.png`,width:52,height:24},{name:`PRIO`,logo:`prio.png`,width:57,height:20},{name:`Science4you`,logo:`science4you.png`,width:80,height:28},{name:`TMP - Transportes Metropolitanos do Porto`,logo:`tmp.svg`,width:63,height:18},{name:`Lusomorango`,logo:`lusomorango.png`,width:98,height:16},{name:`Amer Sports`,logo:`amersports.svg`,width:113,height:13},{name:`eSPap`,logo:`espap.png`,width:69,height:20}],tags:[`Salesforce`,`E-invoicing`,`Tax compliance`,`ERP integrations`]},{years:`2021 - 2024`,role:`IT Project Manager`,company:`Broadvoice`,url:`https://www.broadvoice.com/`,logo:`/company-broadvoice.avif`,bullets:[`Coordinated globally distributed IT teams across multiple time zones, working on a cloud contact center platform (CCaaS).`,`Managed TWIN, a €950k R&D project with Instituto de Telecomunicações to run contact center services on a hybrid cloud with low-latency, real-time communication.`,`Scrum Master of the DevOps team and of the architecture sprints in a global, fully remote SaaS company, with daily stand-ups, sprint reviews, retrospectives and Agile Poker to prioritise tickets.`,`Lead PM of a release automation project: fewer manual steps and team dependencies, automated QA tests, and deployments connected to GitHub and Jira. Customer clusters on several clouds moved to the new stable and latest releases.`,`Managed an operational cost reduction project, with databases and pods that scale up or down to what each client needs.`,`Coordinated external development with outsourcing partners and wrote requests for proposals (RFPs).`,`Wrote product requirements (PRDs), development notes and other PMO documents, and helped the whole company adopt one simple Confluence structure of initiatives, epics and stories.`,`Presented team performance to the leadership every quarter, compared with previous quarters and with other teams.`],inlineLinks:[{label:`TWIN`,url:`https://www.it.pt/Projects/Index/4750`}],tags:[`Node.js`,`Docker`,`Kubernetes`,`Service orchestration`,`AWS`,`Microsoft Azure`,`CI/CD`,`GitHub`,`Grafana`,`Jira`,`Confluence`]},{years:`2017 - 2021`,role:`Project Manager & Junior Frontend Developer`,company:`Sensing Future Technologies`,url:`http://www.sensingfuture.com/`,logo:`/company-sensingfuture.svg`,bullets:[`Managed and co-developed ROSE, a €1M, four-year co-funded robotics and telemedicine project, including its web interface, backend and video transmission using a medical-device SDK.`,`Exhibited the final ROSE MVP at RSNA 2019 in Chicago, the world's largest radiology congress.`,`Wrote funding proposals that raised over €200k for R&D activities (Horizon Europe, AAL, PT2020).`,`Contributed to the company's official website, built project websites and developed features for PhysioSensing.`,`Prepared medical certification documentation (ISO 13485 and ISO 9001).`,`Made 30+ videos for the company's YouTube channel and managed marketing strategy, email campaigns, SEO and blog writing.`],media:[{label:`Company website`,image:`/sensingfuture-website.jpg`,url:`https://sensingfuture.com/`},{label:`ROSE demo`,image:`https://img.youtube.com/vi/b-PXUVOqjZY/mqdefault.jpg`,url:`https://youtu.be/b-PXUVOqjZY`},{label:`RSNA 2019, Chicago`,image:`/rsna-2019.jpg`,url:`https://www.facebook.com/media/set/?set=a.1417249335088935&type=3`},{label:`PhysioSensing`,image:`https://img.youtube.com/vi/mAHisGCOYgw/mqdefault.jpg`,url:`http://www.physiosensing.net/`},{label:`LEAVES`,image:`/leaves-project.jpg`,url:`https://www.aal-europe.eu/projects/leaves/`},{label:`BodyCare`,image:`/bodycare-project.jpg`,url:`https://sensingfuture.com/en/innovation/`}],links:[{name:`Company video, with the team`,url:`https://sensingfuture.com/uploads/sensing-future-showcase-full-opt.mp4`},{name:`Horizon Europe`,url:`https://research-and-innovation.ec.europa.eu/funding/funding-opportunities/funding-programmes-and-open-calls/horizon-europe_en`},{name:`AAL Europe`,url:`http://www.aal-europe.eu/`},{name:`Videos I made`,url:`https://www.youtube.com/@sensingfuture/playlists`}],tags:[`HTML`,`CSS`,`JavaScript`,`React`,`C#`,`WPF`,`Final Cut Pro X`,`ISO 13485`,`ISO 9001`]},{years:`2014 - 2015`,role:`Research Fellow`,company:`Dept. of Chemical Engineering, University of Coimbra`,short:`University of Coimbra`,url:`https://www.uc.pt/en/fctuc/deq`,logo:`/company-university-coimbra.png`,bullets:[`Developed and extensively tested an innovative medical device for my Master's thesis: soft contact lenses with improved oxygen capacity.`,`Applied particle size analysis (DLS), electron microscopy (SEM/TEM), contact angle and transmittance analysis, bulk copolymerization and sol-gel methods.`],media:[{label:`Master's thesis`,image:`/masters-thesis.jpg`,url:`https://estudogeral.uc.pt/handle/10316/36257`}]}],q={title:`Scrum Master in a global, remote SaaS company`,where:`Broadvoice, 2021 - 2024`,text:`I was the Scrum Master of the DevOps team behind a cloud contact center platform, with people spread across several time zones.`,events:[{name:`Daily stand-ups`,text:`kept a distributed team aligned and blockers visible.`},{name:`Sprint reviews`,text:`showed finished work to stakeholders and gathered feedback.`},{name:`Retrospectives`,text:`turned what we learned into the next improvement.`}],today:`Today, both national education projects I work on follow a Scrum-based approach. I treat each iteration as a step up in value, with the return on investment (ROI) in view.`},np=[{name:`Waterfall`,spans:[`2017 - 2020`]},{name:`Agile and Scrum`,spans:[`2021 - 2024`,`2026 - Today`]}],rp=[{title:`Global remote leadership`,text:`Led cross-functional teams in fully remote, distributed and asynchronous international environments since 2019.`},{title:`Stakeholder strategy`,text:`Strategic planning, public speaking and management of complex stakeholder ecosystems.`},{title:`Autonomy from A to Z`,text:`I take projects from idea to result with little supervision, within the agreed timeline.`},{title:`Return on investment`,text:`I plan with the budget and the return on investment (ROI) in mind, and have managed projects with a combined budget above €6M.`},{title:`Oversight of results`,text:`I supervise what teams and suppliers deliver, compare it with what was agreed and raise the bar in each iteration.`},{title:`Business development`,text:`Startup experience with hands-on business development and B2B sales to accelerate revenue growth.`}],ip=[[`Project & stakeholder management`,5],[`Agile, Scrum, SAFe, Waterfall`,5],[`Atlassian Jira, Confluence, Miro, Trello`,5],[`AI for productivity and automation: Claude, ChatGPT`,4],[`Salesforce, Odoo and other CRMs`,4],[`Microsoft Project, SharePoint, Power BI`,4],[`Git, GitHub, Xcode, macOS, Windows, Linux`,3],[`HTML, CSS, Sass, Bootstrap, JavaScript, TypeScript, React`,3],[`SQL, C#, WPF, Python, Arduino`,2]],ap={text:`Technology changes fast, and I adapt quickly. I follow the latest AI models closely, try them early in real project work and keep what improves the result. Being a fast learner allows me to lead senior-level projects with more efficiency and deliver solid, well-documented results.`,rows:[[[`Jira`,`jira`],[`Confluence`,`confluence`],[`Claude`,`claude`],[`ChatGPT`,`openai`],[`Miro`,`miro`],[`Trello`,`trello`],[`Microsoft 365`,`microsoft`],[`Power BI`,`powerbi`],[`Salesforce`,`salesforce`],[`Odoo`,`odoo`],[`Grafana`,`grafana`],[`Docker`,`docker`],[`Kubernetes`,`kubernetes`],[`AWS`,`amazonaws`],[`Azure`,`microsoftazure`]],[[`GitHub`,`github`],[`Git`,`git`],[`React`,`react`],[`TypeScript`,`typescript`],[`JavaScript`,`javascript`],[`Node.js`,`nodedotjs`],[`HTML`,`html5`],[`CSS`,`css3`],[`Sass`,`sass`],[`Bootstrap`,`bootstrap`],[`Xcode`,`xcode`],[`SQL`,`sql`],[`C#`,`csharp`],[`Python`,`python`],[`Arduino`,`arduino`],[`Home Assistant`,`homeassistant`],[`Linux`,`linux`]]]},op=[[`Portuguese`,5,`C2, Native`],[`English`,5,`Fluent (C1)`],[`Spanish`,2,`Basic`],[`French`,2,`Basic`]],sp=[{name:`Scrum Master Accredited Certification™`,url:`https://www.scrum-institute.org/badges/11521747165825`},{name:`Responsive Web Design (freeCodeCamp)`,url:`https://www.freecodecamp.org/certification/ruimpinho/responsive-web-design`},{name:`Learning GDPR (LinkedIn Learning)`,url:`https://www.linkedin.com/learning/certificates/845a36c2b4e0da038e546bf86b2d068900118bdfada5c521ce74fd750b21ea1f/`}],cp=[{name:`Ecossistema de Aprendizagem`,topics:[`IT`,`Education`],year:`2026`,image:`/ea-resources.jpg`,text:`National learning platform for students, teachers and families in Portugal, designed around open standards, accessibility, adaptive learning and AI. I manage the project and implement changes on the website.`,note:`For the Ministry of Education (EduQA). Funded by the Recovery and Resilience Plan (PRR) and NextGenerationEU.`,linkLabel:`Official website`,url:`https://ea.eduqa.pt/`,details:{facts:[[`Role`,`Senior IT Project Manager`],[`Company`,`Skill-Up Technologies`],[`Client`,`Ministry of Education (EduQA)`],[`Period`,`2026 - Today`],[`Funding`,`PRR and NextGenerationEU`]],did:[`Manage the project alongside RED, its sister project with the interactive resources.`,`Turn the public specification into delivered features with the technical team, and implement changes on the platform myself.`,`Implement the taxonomies behind search and discovery, by subject, school year and curriculum.`,`Manage the content lifecycle, from planning and publication to data quality and consistency.`,`Coordinate the stakeholders who supply the resources, from delivery to publication.`,`Turn usability, accessibility and load test reports into improvements to the platform.`,`Report to the sales team, the software architecture team and the company's management.`],result:`The platform is online and open to the public.`},tour:{title:`Inside the platform`,text:`The home page after signing in, from top to bottom, and what the public specification asks for.`,image:`/ea-home-full.jpg`,alt:`Home page of Ecossistema de Aprendizagem after signing in, with resources for each school level`,points:[[`One place for every school level`,`Students, teachers and families sign in to the same platform, from primary to secondary education.`],[`Resources that are easy to find`,`Classified by subject, school year, topic and national curriculum, with search and filters.`],[`Open standards`,`SCORM, xAPI, cmi5 and LTI, so that content from different providers works together.`],[`Accessible by design`,`Usability and accessibility at the level of the Portuguese Silver Seal, tested with real users.`],[`Learning that adapts`,`Adaptive learning and AI adjust the activities to the level of each student.`],[`Ready for growth`,`Regular performance tests check response times as more people join.`]]}},{name:`Recursos Educativos Digitais (RED)`,topics:[`IT`,`Education`],year:`2026`,image:`/red-resources.jpg`,text:`Interactive learning resources in Portuguese, Maths and Science for grades 1 to 9, delivered through Ecossistema de Aprendizagem. The public specification calls for 2,290 learning sequences.`,note:`For the Ministry of Education (EduQA). Funded by the Recovery and Resilience Plan (PRR) and NextGenerationEU.`,linkLabel:`Browse the resources`,url:`https://lms.gired.pt/`,moreLinks:[{label:`Public specification`,url:`https://www.dge.mec.pt/sites/default/files/Noticias_documentos/ce_clpq_01_2025_dge_red_prr.pdf`}],details:{facts:[[`Role`,`Senior IT Project Manager`],[`Company`,`Skill-Up Technologies`],[`Client`,`Ministry of Education (EduQA)`],[`Period`,`2026 - Today`],[`Scope`,`2,290 learning sequences in the public specification`],[`Funding`,`PRR and NextGenerationEU`]],did:[`Manage the project alongside Ecossistema de Aprendizagem, the platform that delivers the resources.`,`Work directly with the technical team to meet the public specification.`,`Follow a Scrum-based approach, as the specification requires.`],result:`The resources can be browsed online.`},tour:{title:`What it takes to deliver`,text:`Each resource combines teaching, design, technology and quality control. This is what the public specification asks for.`,points:[[`Learning sequences`,`Connected activities and challenges, built around the national curriculum for each subject and school year.`],[`Adaptive learning and AI`,`Activities that adjust to each student, in line with European rules on artificial intelligence.`],[`Interactive by nature`,`Simulations and game elements that keep students involved and reward progress.`],[`Accessible to everyone`,`WCAG at level AA, plus the Portuguese Silver Seal of digital usability and accessibility.`],[`Independent validation`,`An external entity reviews and certifies the resources, with pilots in schools.`],[`Tested and connected`,`Unit, load and security tests, with xAPI and cmi5 to exchange data with the platform.`]]}},{name:`Smart home with Home Assistant`,short:`Home Assistant`,topics:[`IT`,`Smart home`],year:`2022 - 2026`,diagram:!0,title:`A smart home platform, built from A to Z`,text:`A custom smart home platform that I planned, built and run on my own, in two homes. I designed the interface, with an illustrated background for each room and energy dashboards. Surplus solar power is shared between the water heater and the car, with adaptive load balancing.`,note:`Personal project.`,details:{facts:[],did:[]}},{name:`TWIN`,topics:[`IT`,`R&D`],year:`2021 - 2023`,image:`/company-broadvoice.avif`,imageMode:`contain`,text:`Hybrid cloud platform to manage contact center services and infrastructure, designed for low-latency, real-time communication.`,note:`€950k R&D project with Instituto de Telecomunicações, co-funded by COMPETE 2020.`,linkLabel:`About TWIN`,url:`https://www.it.pt/Projects/Index/4750`,details:{facts:[[`Role`,`IT Project Manager`],[`Company`,`Broadvoice`],[`Period`,`2021 - 2023`],[`Budget`,`€950k`],[`Partner`,`Instituto de Telecomunicações`],[`Funding`,`COMPETE 2020`]],did:[`Managed the project between the company and the research institute.`,`Coordinated distributed IT teams across several time zones.`]}},{name:`BodyCare`,topics:[`Healthcare`,`R&D`],year:`2021 - 2022`,image:`/bodycare-project.jpg`,text:`Sensorized textile mat for hospital beds that helps prevent pressure ulcers. I wrote the funding proposal, managed the project and coordinated its stakeholders.`,note:`Funded by SmartX, the European Smart Textiles Accelerator.`,linkLabel:`About BodyCare`,url:`https://sensingfuture.com/en/innovation/`,details:{facts:[[`Role`,`Project Manager`],[`Company`,`Sensing Future Technologies`],[`Period`,`2021 - 2022`],[`Funding`,`SmartX, the European Smart Textiles Accelerator`]],did:[`Wrote the funding proposal.`,`Managed the project.`,`Coordinated its stakeholders.`],result:`The proposal I wrote was funded by SmartX.`}},{name:`LEAVES`,topics:[`IT`,`Healthcare`,`R&D`],year:`2020 - 2023`,image:`/leaves-project.jpg`,text:`Online service that helps older adults cope with prolonged grief after losing their spouse. I managed Sensing Future's part of the project and built its full website.`,note:`€2.5M European AAL project with nine partners from the Netherlands, Switzerland and Portugal.`,linkLabel:`About LEAVES`,url:`https://www.aal-europe.eu/projects/leaves/`,details:{facts:[[`Role`,`Project Manager and developer`],[`Company`,`Sensing Future Technologies`],[`Period`,`2020 - 2023`],[`Budget`,`€2.5M`],[`Consortium`,`Nine partners from the Netherlands, Switzerland and Portugal`],[`Funding`,`AAL Programme`]],did:[`Managed Sensing Future's part of the project.`,`Built the project's full website.`,`Worked with partners from three countries.`]}},{name:`PhysioSensing`,topics:[`IT`,`Healthcare`],year:`2017 - 2021`,video:`mAHisGCOYgw`,text:`Medical device software to assess balance and gait. I developed new evaluation protocols in C# and WPF, and made its protocol, app and virtual reality videos.`,linkLabel:`Official website`,url:`http://www.physiosensing.net/`,moreLinks:[{label:`Videos I made`,url:`https://www.youtube.com/watch_videos?video_ids=7RcUp3XAz-M,-ds5tULi4QI,PJLUsWSKqPM,TMjMQRec3nQ,mAHisGCOYgw,7eeCMfxcwlI,XqyNens29ks,rB5Mb8KS5rE,FufLv_9wNtk,gswdrBT9dv8,Ode0puq6qwU,VwHmJonIZWc,kb8TqvHxkVE,KcaNlzRx14U,vbX6_doKucA,UOq3Q8va3X8`},{label:`All playlists`,url:`https://www.youtube.com/@sensingfuture/playlists`}],details:{facts:[[`Role`,`Junior Frontend Developer`],[`Company`,`Sensing Future Technologies`],[`Period`,`2017 - 2021`],[`Technology`,`C# and WPF`]],did:[`Developed new evaluation protocols in C# and WPF.`,`Made the videos that explain its protocols, app and virtual reality exercises.`,`Prepared medical certification documentation at the company (ISO 13485 and ISO 9001).`]}},{name:`ROSE`,topics:[`IT`,`Healthcare`,`R&D`,`Robotics`],year:`2017 - 2020`,video:`b-PXUVOqjZY`,text:`Robotic system for remote ultrasound exams over the internet. As project manager, I led the project and co-developed its software.`,note:`€1M project with the University of Coimbra, Luz Saúde and Instituto Pedro Nunes, co-funded by the EU. Exhibited at RSNA 2019 in Chicago.`,linkLabel:`About ROSE`,url:`https://rose.las.ipn.pt/`,moreLinks:[{label:`Video`,url:`https://youtu.be/b-PXUVOqjZY`},{label:`RSNA photos`,url:`https://www.facebook.com/media/set/?set=a.1417249335088935&type=3`}],details:{facts:[[`Role`,`Project Manager and developer`],[`Company`,`Sensing Future Technologies`],[`Period`,`2017 - 2020`],[`Budget`,`€1,045,440, of which €746,980 from the EU`],[`Partners`,`University of Coimbra, Luz Saúde, Instituto Pedro Nunes`],[`Approach`,`Waterfall`]],did:[`Managed the project across a company, a university, a healthcare group and a research institute.`,`Co-developed the web interface and the backend.`,`Worked on the video transmission, using a medical-device SDK.`],result:`We finished a working MVP and exhibited it in Chicago at RSNA 2019, the world's largest radiology congress.`}},{name:`ABB Ball Dealer`,topics:[`IT`,`Robotics`],year:`2013 - 2014`,video:`tyQr7PQp8zw`,text:`University project: user interface in C# to control an ABB robot.`,linkLabel:`Watch the video`,url:`https://youtu.be/tyQr7PQp8zw`,details:{facts:[[`Role`,`Student developer`],[`Where`,`University of Coimbra`],[`Period`,`2013 - 2014`],[`Technology`,`C#`]],did:[`Built the visual interface that lets anyone control the robot, in C#.`,`Worked with the software that moves the ABB robot.`],result:`A working demonstration, recorded on video.`}}],lp={facts:[[`2`,`homes set up`],[`100+`,`devices connected`],[`30+`,`automations written`]],steps:[{name:`Prove it works`,text:`I started with Home Assistant in a virtual machine, using UTM on macOS, to test the idea at no extra cost.`},{name:`Give it a home`,text:`Once it proved useful, I moved everything to a dedicated home server that runs day and night.`},{name:`Connect everything`,text:`I integrated solar panels, energy meters, the car, lights, plugs, appliances, media and electricity market prices.`},{name:`Design the interface`,text:`I built the dashboards room by room, with custom backgrounds, live figures and charts.`},{name:`Automate and measure`,text:`I wrote the automations, with AI assistants helping me refine them, and corrected them against real energy data.`},{name:`Do it again`,text:`I have set up smart homes in two houses, so this is a repeatable process and not a one-off.`}],rooms:[{name:`Home`,image:`/smart-home/home.jpg`,text:`Live energy figures, weather, solar forecast and a way into every room.`},{name:`Pantry`,image:`/smart-home/pantry.jpg`,text:`The energy centre: water heater, net metering and market price.`},{name:`Energy charts`,image:`/smart-home/charts.jpg`,text:`Production, consumption and net metering through the day.`},{name:`Kitchen`,image:`/smart-home/kitchen.jpg`,text:`Lights, heating and music.`}],together:[{name:`Many brands, one system`,text:`Lights, plugs, appliances, speakers, TV, energy meters, solar panels and the car all work from the same interface.`},{name:`Comfort in every room`,text:`Each room has its own lights, with brightness and colour temperature, from the dashboard or a remote.`},{name:`A decision every 15 seconds`,text:`The main automation compares solar production with consumption. Hot water comes first, and the car takes the rest.`},{name:`Messages that matter`,text:`My phone tells me when the water is hot, and warns me in the afternoon if it is not.`},{name:`Built to be stable`,text:`Minimum on and off times stop devices from switching all the time.`}],cameras:[`The cameras are connected to a home security system, with alerts customised to each situation.`,`I built automations that send images to LLMs, to classify possible threats and recognise familiar faces.`,`Video analysis needs a lot of memory, so I weigh each feature against what the server can handle.`]},up=[{name:`Cartuga, a car marketplace`,year:`2026`,image:`/pets/cartuga.jpg`,tags:[`Next.js`,`React`,`Supabase`,`Stripe`]},{name:`My previous portfolio`,year:`2021`,image:`/pets/portfolio.jpg`,tags:[`React`,`SCSS`,`Material UI`]},{name:`Technical documentation page`,year:`2021`,image:`/pets/documentation.jpg`,tags:[`HTML`,`CSS`]},{name:`Personal landing page`,year:`2021`,image:`/pets/landing.jpg`,tags:[`HTML`,`CSS`]}],dp=2013,fp=2027,pp=e=>(e-dp)/14*100,mp=e=>{let[t,n]=e.split(` - `),r=Number(t),i=n===`Today`?fp:Number(n||t)+1;return{className:`bar ${i-r>=2?``:i===fp?`before`:`after`}`,style:{left:`${pp(r)}%`,width:`${pp(i)-pp(r)}%`}}},hp=[{label:`Roles`,path:`/`,items:tp.map(e=>({name:e.short||e.company,years:e.years,id:K(e.company)}))},{label:`Delivery`,path:`/`,items:np.map(({name:e,spans:t})=>({name:e,years:t.join(`, `),id:`scrum`}))},{label:`Projects`,path:`/about`,items:cp.map(e=>({name:e.short||e.name,years:e.year,id:K(e.name)}))}],gp=Array.from({length:8},(e,t)=>dp+t*2),_p=()=>{let e=G();return U.jsxs(lf,{children:[U.jsx(`div`,{className:`axis`,"aria-hidden":`true`,children:gp.map(e=>U.jsx(`span`,{style:{left:`${pp(e)}%`},children:e},e))}),hp.map(({label:t,path:n,items:r})=>U.jsxs(`section`,{className:t.toLowerCase(),"aria-label":t,children:[U.jsx(`h3`,{children:t}),r.map(({name:t,years:r,id:i})=>U.jsxs(`button`,{type:`button`,onClick:()=>e(n,i),"aria-label":`${t}, ${r}`,children:[U.jsx(`span`,{className:`name`,children:t}),U.jsx(`span`,{className:`lane`,children:r.split(`, `).map(e=>U.jsx(`span`,{...mp(e),children:U.jsx(`small`,{children:e})},e))})]},t))]},t))]})},em=()=>U.jsxs(`svg`,{className:`cycle`,viewBox:`0 0 490 320`,role:`img`,"aria-label":`Scrum cycle: the backlog feeds a sprint with a daily stand-up, which delivers more value with each increment, followed by a review and a retrospective`,children:[U.jsxs(`g`,{className:`line`,children:[U.jsx(`path`,{d:`M84 170h52M326 170h42`,markerEnd:`url(#tip)`}),U.jsx(`path`,{className:`feedback`,d:`M427 222c0 76-66 80-196 80S44 296 44 222`,markerEnd:`url(#tip)`})]}),U.jsxs(`g`,{className:`card`,children:[U.jsx(`rect`,{x:`12`,y:`136`,width:`64`,height:`18`,rx:`5`}),U.jsx(`rect`,{x:`12`,y:`160`,width:`64`,height:`18`,rx:`5`}),U.jsx(`rect`,{x:`12`,y:`184`,width:`64`,height:`18`,rx:`5`})]}),U.jsx(`circle`,{className:`ring`,cx:`232`,cy:`170`,r:`84`}),U.jsx(`circle`,{className:`run sprint`,cx:`232`,cy:`170`,r:`84`,pathLength:`100`}),U.jsx(`circle`,{className:`ring small`,cx:`232`,cy:`50`,r:`34`}),U.jsx(`circle`,{className:`run daily`,cx:`232`,cy:`50`,r:`34`,pathLength:`100`}),U.jsx(`rect`,{className:`market`,x:`378`,y:`130`,width:`98`,height:`80`,rx:`13`}),U.jsx(`path`,{className:`area`,d:`M390 190L402 178L412 184L426 163L437 170L450 149L464 142V198H390Z`}),U.jsx(`path`,{className:`rise`,d:`M390 190L402 178L412 184L426 163L437 170L450 149L464 142`,pathLength:`100`}),U.jsxs(`g`,{className:`label`,children:[U.jsx(`text`,{x:`44`,y:`122`,children:`Backlog`}),U.jsx(`text`,{x:`232`,y:`177`,className:`big`,children:`Sprint`}),U.jsx(`text`,{x:`232`,y:`56`,children:`Daily`}),U.jsx(`text`,{x:`427`,y:`118`,children:`Value`}),U.jsx(`text`,{x:`232`,y:`288`,children:`Review and retrospective`})]}),U.jsx(`defs`,{children:U.jsx(`marker`,{id:`tip`,viewBox:`0 0 10 10`,refX:`7`,refY:`5`,markerWidth:`5`,markerHeight:`5`,orient:`auto-start-reverse`,children:U.jsx(`path`,{d:`M1 1l7 4-7 4`})})})]}),tm=()=>U.jsxs(uf,{children:[U.jsxs(`div`,{children:[U.jsx(`h3`,{children:q.title}),U.jsx(`p`,{className:`where`,children:q.where}),U.jsx(`p`,{children:q.text}),U.jsx(`ul`,{children:q.events.map(({name:e,text:t})=>U.jsxs(`li`,{children:[U.jsx(`strong`,{children:e}),t]},e))}),U.jsx(`p`,{children:q.today})]}),U.jsx(em,{})]}),nm=()=>window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;function rm(e){return!document.startViewTransition||nm()?(e(),null):document.startViewTransition(()=>(0,_.flushSync)(e))}var im=({to:e})=>{let t=(0,g.useRef)(null),[n,r]=(0,g.useState)(nm()?e:0);return(0,g.useEffect)(()=>{if(nm()||!t.current)return;let n=0,i=new IntersectionObserver(([t])=>{if(!t.isIntersecting)return;i.disconnect();let a=performance.now(),o=t=>{let i=Math.min(1,Math.max(0,t-a)/1400);r(Math.round(e*(1-(1-i)**4))),i<1&&(n=requestAnimationFrame(o))};n=requestAnimationFrame(o)});return i.observe(t.current),()=>{i.disconnect(),cancelAnimationFrame(n)}},[e]),U.jsx(`span`,{ref:t,children:n})},am=()=>U.jsx(af,{children:ep.map(({prefix:e,value:t,suffix:n,label:r})=>U.jsxs(`li`,{children:[U.jsxs(`strong`,{role:`img`,"aria-label":`${e}${t}${n}`,children:[e,U.jsx(im,{to:t}),n]}),U.jsx(`span`,{children:r})]},r))});typeof CSS<`u`&&`registerProperty`in CSS&&[`--x`,`--y`,`--r`].forEach(e=>{try{CSS.registerProperty({name:e,syntax:`<length>`,inherits:!1,initialValue:`0px`})}catch{}});var om=e=>[...e.currentTarget.querySelectorAll(`span`)],sm={onPointerMove:e=>{e.pointerType!==`touch`&&om(e).forEach(t=>{let{left:n,top:r}=t.getBoundingClientRect();t.style.setProperty(`--x`,`${e.clientX-n}px`),t.style.setProperty(`--y`,`${e.clientY-r}px`),t.style.setProperty(`--r`,`1.15em`)})},onPointerLeave:e=>om(e).forEach(e=>e.style.setProperty(`--r`,`0px`))},cm=`/assets/portrait-CetRxfQ8.jpg`,lm=({text:e,links:t})=>{let n=t?.find(({label:t})=>e.includes(t));if(!n)return U.jsx(U.Fragment,{children:e});let r=e.indexOf(n.label);return U.jsxs(U.Fragment,{children:[e.slice(0,r),U.jsx(`a`,{href:n.url,target:`_blank`,rel:`noopener noreferrer`,children:n.label}),e.slice(r+n.label.length)]})},um=()=>U.jsxs(sd,{children:[U.jsxs(cd,{children:[U.jsx(`img`,{src:cm,alt:`Rui Pinho`}),U.jsx(`h1`,{...sm,children:U.jsx(`span`,{children:`Rui Pinho`})}),U.jsx(`h2`,{children:`Senior IT Project Manager`}),U.jsx(`p`,{children:_f}),U.jsxs(tf,{children:[U.jsx(`a`,{className:`primary`,href:`/Rui-Pinho-CV.pdf`,download:!0,children:`Download CV`}),U.jsxs(`a`,{className:`primary`,href:`https://www.linkedin.com/in/rmapinho/`,target:`_blank`,rel:`noopener noreferrer`,children:[U.jsx(mf,{path:W.linkedin}),`LinkedIn`]}),U.jsx(ht,{to:`/contact`,children:`Contact`})]})]}),U.jsx(am,{}),U.jsxs(ld,{id:`roadmap`,children:[U.jsx(`h2`,{children:`Career roadmap`}),U.jsx(_p,{})]}),U.jsxs(ld,{children:[U.jsx(`h2`,{children:`Experience`}),tp.map(e=>U.jsxs(ud,{id:K(e.company),className:`reveal`,children:[U.jsxs(`div`,{className:`job-meta`,children:[U.jsx(`div`,{className:`year`,children:e.years}),U.jsx(`a`,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,children:U.jsx(`img`,{src:e.logo,alt:e.company})})]}),U.jsxs(`div`,{className:`content`,children:[U.jsx(`h3`,{children:e.role}),U.jsx(`a`,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,children:e.company}),U.jsx(`ul`,{children:e.bullets.map(t=>U.jsx(`li`,{children:U.jsx(lm,{text:t,links:e.inlineLinks})},t))}),e.clients&&U.jsxs(`div`,{className:`clients`,children:[U.jsx(`small`,{children:`Companies I worked with`}),U.jsx(`ul`,{children:e.clients.map(({name:e,logo:t,width:n,height:r})=>U.jsx(`li`,{title:e,children:t?U.jsx(`span`,{className:`logo`,role:`img`,"aria-label":e,style:{width:n,height:r,WebkitMaskImage:`url(/clients/${t})`,maskImage:`url(/clients/${t})`}}):e},e))})]}),e.media&&U.jsx(`div`,{className:`media`,children:e.media.map(({label:e,image:t,url:n})=>U.jsxs(`a`,{href:n,target:`_blank`,rel:`noopener noreferrer`,children:[U.jsx(`img`,{src:t,alt:``,loading:`lazy`}),U.jsxs(`span`,{children:[e,U.jsx(hf,{})]})]},n))}),e.links&&U.jsx(`div`,{className:`project-links`,children:e.links.map(e=>U.jsxs(`a`,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,children:[e.name,U.jsx(hf,{})]},e.url))}),e.tags&&U.jsx(`ul`,{className:`tags`,"aria-label":`Tools and technologies`,children:e.tags.map(e=>U.jsx(`li`,{children:e},e))})]})]},e.company))]}),U.jsxs(ld,{id:`scrum`,children:[U.jsx(`h2`,{children:`Agile & Scrum`}),U.jsx(tm,{})]})]}),dm={x:320,y:238},fm=[{name:`Solar panels`,logo:`solax`},{name:`Energy meters`,logo:`shelly`},{name:`Market prices`,logo:`omie`},{name:`Cameras`,icon:`M-16-9h21v18h-21zM5-3l11-6v18l-11-6`},{name:`LLMs`,text:`AI`}],pm=[{name:`Car charging`,logo:`tesla`,detail:`Adaptive load balancing`},{name:`Water heater`,icon:`M-12-16h24v28h-24zM-6 12v5M6 12v5M0-10c5 6 6 8 6 10a6 6 0 0 1-12 0c0-2 1-4 6-10z`},{name:`Lights`,logo:`ikea`},{name:`Phone alerts`,icon:`M-9-17h18a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3h-18a3 3 0 0 1-3-3v-28a3 3 0 0 1 3-3zM-3 12h6`}],mm=(e,t,n)=>e.map((r,i)=>({...r,x:t,y:dm.y+(i-(e.length-1)/2)*n})),hm=mm(fm,82,88),gm=mm(pm,558,104),_m=()=>U.jsxs(df,{viewBox:`0 0 640 476`,role:`img`,"aria-label":`Home Assistant takes information from ${fm.map(({name:e})=>e).join(`, `)}, and controls ${pm.map(({name:e})=>e).join(`, `)}`,children:[hm.map(({name:e,x:t,y:n})=>U.jsx(`path`,{className:`wire`,d:`M${t+32} ${n}C${t+120} ${n} ${dm.x-130} ${dm.y} ${dm.x-56} ${dm.y}`},e)),gm.map(({name:e,x:t,y:n})=>U.jsx(`path`,{className:`wire out`,d:`M${dm.x+56} ${dm.y}C${dm.x+130} ${dm.y} ${t-120} ${n} ${t-32} ${n}`},e)),U.jsx(`rect`,{className:`tile`,x:dm.x-52,y:dm.y-52,width:`104`,height:`104`,rx:`28`}),U.jsx(`image`,{href:`/integrations/home-assistant.png`,x:dm.x-37,y:dm.y-37,width:`74`,height:`74`}),U.jsx(`text`,{x:dm.x,y:dm.y+76,children:`Home Assistant`}),[...hm,...gm].map(({name:e,x:t,y:n,logo:r,icon:i,text:a,detail:o})=>U.jsxs(`g`,{transform:`translate(${t} ${n-8})`,children:[U.jsx(`rect`,{className:`tile`,x:`-27`,y:`-27`,width:`54`,height:`54`,rx:`15`}),r&&U.jsx(`image`,{href:`/integrations/${r}.png`,x:`-18`,y:`-18`,width:`36`,height:`36`}),i&&U.jsx(`path`,{className:`icon`,d:i}),a&&U.jsx(`text`,{className:`letters`,y:`7`,children:a}),U.jsx(`text`,{y:`45`,children:e}),o&&U.jsx(`text`,{className:`detail`,y:`61`,children:o})]},e))]}),eh=28,th=({items:e,direction:t})=>{let n=(0,g.useRef)(null),r=(0,g.useRef)(null);(0,g.useEffect)(()=>{let e=n.current;if(!e||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let i=0,a=0,o=t===1?0:e.scrollWidth/2;e.scrollLeft=o;let s=n=>{let c=e.scrollWidth/2,l=Math.min(n-a,50);a=n,Math.abs(e.scrollLeft-o)>1.5&&(o=e.scrollLeft),!r.current&&!e.matches(`:hover, :focus-visible`)&&(o+=t*eh*l/1e3),o>=c?o-=c:o<=0&&(o+=c),e.scrollLeft=o,i=requestAnimationFrame(s)},c=new IntersectionObserver(([e])=>{cancelAnimationFrame(i),e.isIntersecting&&(i=requestAnimationFrame(e=>{a=e,s(e)}))});return c.observe(e),()=>{c.disconnect(),cancelAnimationFrame(i)}},[t]);let i=e=>{e.pointerType===`mouse`&&(r.current={x:e.clientX,left:e.currentTarget.scrollLeft},e.currentTarget.setPointerCapture(e.pointerId))},a=e=>{r.current&&(e.currentTarget.scrollLeft=r.current.left+r.current.x-e.clientX)},o=()=>{r.current=null},s=t=>U.jsx(`ul`,{"aria-hidden":t||void 0,className:t?`copy`:void 0,children:e.map(([e,t])=>U.jsxs(`li`,{children:[U.jsx(`svg`,{width:`26`,height:`26`,fill:`currentColor`,"aria-hidden":`true`,children:U.jsx(`use`,{href:`/tools.svg#${t}`})}),e]},e))});return U.jsxs(`div`,{className:`row-band`,ref:n,tabIndex:0,role:`group`,"aria-label":`Tools, scrollable`,onPointerDown:i,onPointerMove:a,onPointerUp:o,onPointerCancel:o,children:[s(!1),s(!0)]})},nh=()=>U.jsxs(_d,{children:[U.jsx(`p`,{children:ap.text}),ap.rows.map((e,t)=>U.jsx(th,{items:e,direction:t%2?-1:1},e[0][0]))]}),rh=()=>U.jsxs(gd,{children:[U.jsx(`p`,{children:`Small things I built to learn or to try an idea, with Next.js, React, Supabase, Stripe, SCSS, HTML and CSS.`}),U.jsx(`ul`,{className:`pets`,children:up.map(({name:e,year:t,image:n,tags:r})=>U.jsxs(`li`,{children:[U.jsx(`div`,{className:`picture`,children:U.jsx(`img`,{src:n,alt:`${e} screenshot`,loading:`lazy`,width:`800`,height:`450`})}),U.jsxs(`h3`,{children:[e,U.jsx(`small`,{children:t})]}),U.jsx(`ul`,{className:`tags`,"aria-label":`Technologies`,children:r.map(e=>U.jsx(`li`,{children:e},e))})]},e))}),U.jsxs(`p`,{children:[`Would you like to know more about any of them? `,U.jsx(ht,{to:`/contact`,children:`Get in touch`}),`.`]})]}),ih=({id:e,title:t})=>{let[n,r]=(0,g.useState)(!1);return n?U.jsx(`iframe`,{src:`https://www.youtube-nocookie.com/embed/${e}?autoplay=1`,title:t,allow:`autoplay; encrypted-media; picture-in-picture`,allowFullScreen:!0}):U.jsxs(`button`,{type:`button`,className:`project-preview video`,onClick:()=>r(!0),"aria-label":`Play the ${t} video`,children:[U.jsx(`img`,{src:`https://img.youtube.com/vi/${e}/hqdefault.jpg`,alt:``,loading:`lazy`}),U.jsx(`span`,{className:`play`,"aria-hidden":`true`,children:U.jsx(`svg`,{viewBox:`0 0 24 24`,width:`26`,height:`26`,fill:`currentColor`,children:U.jsx(`path`,{d:`M8 5v14l11-7z`})})})]})},ah=({name:e,level:t,note:n})=>U.jsxs(rf,{level:t,children:[U.jsxs(`div`,{children:[U.jsx(`span`,{children:e}),n&&U.jsx(`small`,{children:n})]}),U.jsx(`div`,{className:`track`,role:`meter`,"aria-label":e,"aria-valuemin":0,"aria-valuemax":5,"aria-valuenow":t,children:U.jsx(`div`,{})})]}),oh=[`All`,...new Set(cp.flatMap(e=>e.topics))],sh=({topic:e,setTopic:t})=>{let n=e=>{document.documentElement.classList.add(`filtering`);let n=()=>document.documentElement.classList.remove(`filtering`),r=rm(()=>t(e));r?r.finished.finally(n):n()};return U.jsxs(U.Fragment,{children:[U.jsx(of,{role:`group`,"aria-label":`Filter projects by topic`,children:oh.map(t=>U.jsx(`button`,{type:`button`,"aria-pressed":t===e,onClick:()=>n(t),children:t},t))}),U.jsx(dd,{children:cp.filter(t=>e===`All`||t.topics.includes(e)).map(e=>U.jsxs(fd,{id:K(e.name),className:`project reveal`,style:{"--card":`card-${K(e.name)}`},children:[e.image?U.jsx(`div`,{className:`project-preview ${e.imageMode||``}`,children:U.jsx(`img`,{src:e.image,alt:`${e.name} preview`})}):e.video?U.jsx(ih,{id:e.video,title:e.name}):e.diagram?U.jsx(_m,{}):null,U.jsxs(`div`,{className:`project-info`,children:[U.jsxs(`h4`,{children:[e.name,U.jsx(`small`,{className:`project-year`,children:e.year})]}),U.jsx(`p`,{children:e.text}),e.note&&U.jsx(`p`,{className:`project-note`,children:e.note}),U.jsxs(`div`,{className:`project-links`,children:[U.jsxs(ht,{className:`main-link`,to:`/projects/${K(e.name)}`,"aria-label":`Find more about ${e.name}`,children:[`Find more`,U.jsx(hf,{})]}),e.url&&U.jsxs(`a`,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,children:[e.linkLabel,U.jsx(hf,{})]}),e.moreLinks?.map(({label:e,url:t})=>U.jsxs(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`,children:[e,U.jsx(hf,{})]},t))]})]})]},e.name))})]})},ch=()=>{let[e,t]=(0,g.useState)(`All`);return U.jsxs(sd,{children:[U.jsx(`h1`,{className:`visually-hidden`,children:`Skills, tools and projects`}),U.jsxs(ld,{id:`tools`,children:[U.jsx(`h2`,{children:`Tools and technologies`}),U.jsx(nh,{})]}),U.jsxs(od,{as:nf,children:[U.jsxs(`section`,{id:`skills`,children:[U.jsx(`h2`,{children:`Skills`}),ip.map(([e,t])=>U.jsx(ah,{name:e,level:t},e))]}),U.jsxs(`section`,{id:`languages`,children:[U.jsx(`h2`,{children:`Languages`}),op.map(([e,t,n])=>U.jsx(ah,{name:e,level:t,note:n},e)),U.jsx(`h2`,{children:`Certifications`}),U.jsx(`ul`,{children:sp.map(({name:e,url:t})=>U.jsx(`li`,{children:U.jsx(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`,children:e})},e))})]})]}),U.jsxs(ld,{id:`leadership`,children:[U.jsx(`h2`,{children:`Leadership & Business`}),U.jsx(cf,{children:rp.map(({title:e,text:t})=>U.jsxs(`li`,{children:[U.jsx(`h3`,{children:e}),U.jsx(`p`,{children:t})]},e))})]}),U.jsxs(ld,{id:`projects`,children:[U.jsx(`h2`,{children:`Projects`}),U.jsx(sh,{topic:e,setTopic:t})]}),U.jsxs(ld,{id:`pet-projects`,children:[U.jsx(`h2`,{children:`Small pet projects`}),U.jsx(rh,{})]}),U.jsxs(ld,{id:`education`,className:`compact`,children:[U.jsx(`h2`,{children:`Education`}),U.jsxs(ud,{children:[U.jsxs(`div`,{className:`job-meta`,children:[U.jsx(`div`,{className:`year`,children:`2010 - 2015`}),U.jsx(`a`,{href:`https://www.uc.pt/en/fctuc/df/teaching/biomedical-engineering/`,target:`_blank`,rel:`noopener noreferrer`,children:U.jsx(`img`,{src:`/company-university-coimbra.png`,alt:`University of Coimbra`})})]}),U.jsxs(`div`,{className:`content`,children:[U.jsx(`h3`,{children:`MSc in Biomedical Engineering`}),U.jsx(`a`,{href:`https://www.uc.pt/en/fctuc/df/teaching/biomedical-engineering/`,target:`_blank`,rel:`noopener noreferrer`,children:`University of Coimbra`}),U.jsx(`p`,{children:`Specialization in Biomedical Instrumentation and Biomaterials.`})]})]})]})]})},lh=`modulepreload`,uh={},dh={},fh=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ph=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return fh(uh,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?dh[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:lh,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete dh[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(dh[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},mh=[-8.39,40.85],hh={lon:-12,lat:32},gh=2.2,_h=1e3,eg=4500,tg={angle:32,period:4e4},ng=[[`New York`,-74,40.7],[`Florida`,-81.5,28.1],[`Texas`,-97.7,30.3],[`California`,-119.4,36.5],[`Seattle`,-122.3,47.6],[`Colombia`,-74.1,4.7],[`Brazil`,-46.6,-23.6],[`Morocco`,-7.6,33.6],[`Angola`,13.2,-8.8],[`Spain`,-3.7,40.4],[`France`,2.4,48.9],[`Italy`,12.5,41.9],[`Ireland`,-6.3,53.3],[`United Kingdom`,-.1,51.5],[`Netherlands`,4.9,52.4],[`Germany`,13.4,52.5],[`Switzerland`,8.5,47.4],[`Finland`,24.9,60.2],[`United Arab Emirates`,55.3,25.2],[`India`,77.6,13]],rg={light:{sea:[`#8FD0F2`,`#3E93D0`,`#1F6AA8`],land:[`#F4F8FB`,`#E6D3A3`,`#8CC084`,`#7AB375`,`#9CCB8D`,`#FF9F1C`],border:`rgba(255, 255, 255, 0.55)`},dark:{sea:[`#2F78B7`,`#1B4F87`,`#0C2B52`],land:[`#D5E2EC`,`#C9B27C`,`#5E9A63`,`#4F8A57`,`#6EA86F`,`#FFB020`],border:`rgba(9, 25, 48, 0.45)`}},ig=Math.PI/180,ag=(e,t)=>[Math.cos(t*ig)*Math.sin(e*ig),Math.sin(t*ig),Math.cos(t*ig)*Math.cos(e*ig)],og=([e,t])=>{let n=ag(...mh),r=ag(e,t),i=Math.acos(n[0]*r[0]+n[1]*r[1]+n[2]*r[2]);return Array.from({length:41},(e,t)=>{let a=t/40,o=Math.sin((1-a)*i)/Math.sin(i),s=Math.sin(a*i)/Math.sin(i),c=1+.13*i*Math.sin(Math.PI*a);return[0,1,2].map(e=>(o*n[e]+s*r[e])*c)})},sg=ng.map(([,e,t])=>({end:ag(e,t),path:og([e,t])})),cg,lg=async()=>{if(!cg){let{default:e}=await ph(async()=>{let{default:e}=await import(`./world-Dt5Nrhp4.js`);return{default:e}},[]);cg=e.map(([e,t])=>({tone:e,rings:t.map(e=>e.reduce((t,n,r)=>(r%2&&t.push(ag(e[r-1]/10,n/10)),t),[]))}))}},ug=()=>{let e=(0,g.useRef)(null),{title:t}=(0,g.useContext)(co),n=(0,g.useRef)(rg.light);n.current=rg[t===`dark`?`dark`:`light`];let r=(0,g.useRef)({...hh,zoom:1,intro:-1,sway:0,speed:0,touched:0,pointer:null,drag:!1}),i=(0,g.useRef)(()=>void 0);(0,g.useEffect)(()=>{let t=e.current,a=t?.getContext(`2d`);if(!t||!a)return;let o=nm();o||Object.assign(r.current,{lat:mh[1],zoom:gh,intro:0});let s=0,c=0,l=!1,u=e=>{let i=t.clientWidth,s=Math.min(window.devicePixelRatio||1,2);t.width!==Math.round(i*s)&&(t.width=Math.round(i*s),t.height=t.width);let{sea:c,land:l,border:u}=n.current,{lon:d,lat:f,zoom:p}=r.current,m=i/2,h=m*.832,g=h*p,[_,v,y,b]=[Math.sin(d*ig),Math.cos(d*ig),Math.sin(f*ig),Math.cos(f*ig)],x=([e,t,n])=>{let r=e*v-n*_,i=e*_+n*v;return[r,t*b-i*y,t*y+i*b]},S=e=>m+e[0]*g,C=e=>m-e[1]*g,w=e=>e[2]>0||Math.hypot(e[0],e[1])>1,T=(e,t)=>{a.beginPath(),a.arc(S(e),C(e),t,0,7),a.fill()};a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,i,i);let E=Math.min(Math.max((1.04-p)/.04,0),1);a.save(),a.beginPath(),a.arc(m,m,h*1.04+(m-h*1.04)*E,0,7),a.clip();let D=a.createRadialGradient(m-g*.35,m-g*.4,g*.1,m,m,g);c.forEach((e,t)=>D.addColorStop(t/2,e)),a.fillStyle=D,a.beginPath(),a.arc(m,m,g,0,7),a.fill(),a.strokeStyle=u,a.lineWidth=.6,cg?.forEach(({tone:e,rings:t})=>{a.fillStyle=l[e],t.forEach(e=>{let t=e.map(x);t.some(e=>e[2]>0)&&(a.beginPath(),t.forEach(e=>{let t=e[2]<0&&Math.hypot(e[0],e[1])||1;a.lineTo(m+e[0]/t*g,m-e[1]/t*g)}),a.closePath(),a.fill(),a.stroke())})});let O=a.createRadialGradient(m-g*.3,m-g*.35,g*.5,m,m,g);O.addColorStop(0,`rgba(4, 20, 45, 0)`),O.addColorStop(1,`rgba(4, 20, 45, 0.34)`),a.fillStyle=O,a.beginPath(),a.arc(m,m,g,0,7),a.fill();let k=sg.map(({end:e,path:t})=>({end:x(e),path:t.map(x)}));a.strokeStyle=`rgba(255, 255, 255, 0.85)`,a.lineWidth=1.3,a.setLineDash([4,4]),k.forEach(({path:e})=>{a.beginPath(),e.forEach((t,n)=>n&&w(t)&&w(e[n-1])?a.lineTo(S(t),C(t)):a.moveTo(S(t),C(t))),a.stroke()}),a.setLineDash([]),a.fillStyle=`#fff`,k.forEach(({end:e})=>{e[2]>0&&T(e,2.6)});let A=x(ag(...mh));if(A[2]>0&&T(A,3.4),!o&&(a.fillStyle=`#FFE08A`,k.forEach(({path:t},n)=>{let r=3600+n%3*700;[(e+n*900)%r/r,1-(e+n*900+1900)%r/r].forEach(e=>{let n=e*(t.length-1),r=t[Math.floor(n)],i=t[Math.ceil(n)],a=r.map((e,t)=>e+(i[t]-e)*(n%1));w(a)&&T(a,1.7)})}),A[2]>0)){let t=e%2600/2600;a.strokeStyle=`rgba(255, 255, 255, ${1-t})`,a.lineWidth=1.5,a.beginPath(),a.arc(S(A),C(A),4+t*13,0,7),a.stroke()}a.restore()},d=()=>{let{top:e,height:n}=t.getBoundingClientRect(),r=e+n/2;return r>0&&r<window.innerHeight*.75},f=e=>{let t=Math.min(e-c,50);c=e;let n=r.current;if(n.intro>=0){cg&&!n.drag&&(n.intro>0||d())&&(n.intro+=t);let e=Math.min(Math.max((n.intro-_h)/eg,0),1);n.zoom=gh**(1-e*e*(3-2*e)),e===1&&(n.intro=-1)}else if(!n.drag){if(n.lon+=n.speed*t,n.speed*=.94,!n.touched&&!o){n.sway+=t;let e=Math.min(n.sway/4e3,1)**2;n.lon=hh.lon-tg.angle*e*Math.sin(2*Math.PI*n.sway/tg.period),n.lat+=(hh.lat-n.lat)*e*Math.min(t/900,1)}if(n.touched&&e-n.touched>5e3){let e=((hh.lon-n.lon+540)%360+360)%360-180;n.lon+=e*.04,n.lat+=(hh.lat-n.lat)*.04,n.zoom+=(1-n.zoom)*.04,Math.abs(e)<.05&&n.zoom<1.002&&Object.assign(n,{touched:0,zoom:1,speed:0,sway:0})}}u(e),s=requestAnimationFrame(f)};i.current=()=>{o&&l&&u(0)};let p=new IntersectionObserver(([e])=>{l=e.isIntersecting,cancelAnimationFrame(s),l&&(lg().then(()=>i.current()).catch(()=>void 0),o?u(0):s=requestAnimationFrame(e=>{c=e,f(e)}))});p.observe(t);let m=()=>i.current();return window.addEventListener(`resize`,m),()=>{p.disconnect(),cancelAnimationFrame(s),window.removeEventListener(`resize`,m)}},[]),(0,g.useEffect)(()=>i.current(),[t]);let a=e=>{let t=e.currentTarget.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}},o=(e,t)=>{let n=r.current;n.lon+=e,n.lat=Math.max(-60,Math.min(75,n.lat+t)),n.intro=-1,n.touched=performance.now(),i.current()},s=e=>{Object.assign(r.current,{drag:!0,speed:0,pointer:a(e)}),e.currentTarget.setPointerCapture(e.pointerId)},c=e=>{let t=r.current,n=a(e);if(t.drag){if(t.pointer){if(t.intro>=0&&Math.abs(n.x-t.pointer.x)<5)return;let r=133/e.currentTarget.clientWidth/t.zoom,i=(t.pointer.x-n.x)*r;o(i,(n.y-t.pointer.y)*r),t.speed=Math.max(-.12,Math.min(.12,i/16))}t.pointer=n}},l=()=>{r.current.drag=!1};return U.jsx(`canvas`,{ref:e,className:`globe`,role:`img`,tabIndex:0,"aria-label":`Globe with connections between Portugal and ${ng.map(([e])=>e).join(`, `)}. Drag it or use the arrow keys to turn it.`,onPointerDown:s,onPointerMove:c,onPointerUp:l,onPointerCancel:l,onKeyDown:e=>{let t={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,8],ArrowDown:[0,-8]}[e.key];t&&(e.preventDefault(),o(t[0],t[1]))}})},dg=`https://script.google.com/macros/s/AKfycbxO3BBOXUk1rqejWswHuKH4ulKS1MaPxlLVnG7FBW8A0EahbdgOx6ACFWIrdSnsKZmO6g/exec`,fg=/https?:|www\.|[<>{}[\]\\]/i,pg=/(.)\1{3,}/i,mg={name:e=>{let t=/^\p{L}[\p{L}\p{M}.'’ -]*$/u.test(e)&&(e.match(/\p{L}/gu)||[]).length>=2,n=e.normalize(`NFD`).replace(/[^a-z]/gi,``),r=n.length>3&&!/[aeiouy]/i.test(n);return e&&(!t||r||/(.)\1{2,}/i.test(e))?`Please enter your name, using letters only.`:``},email:e=>{let[t=``,n=``,...r]=e.split(`@`),i=!r.length&&t.length<=64&&/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i.test(t)&&/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i.test(n);return e&&!i?`Please enter a complete email address, like name@company.com.`:``},company:e=>e&&(!/\p{L}/u.test(e)||e.length<2||fg.test(e)||pg.test(e))?`Please enter the name of your company, or leave this empty.`:``},hg=({email:e})=>{let[t,n]=(0,g.useState)(`idle`);return U.jsxs(hd,{onSubmit:async e=>{let t=e.currentTarget;e.preventDefault(),n(`sending`);try{if(!(await(await fetch(dg,{method:`POST`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify(Object.fromEntries(new FormData(t)))})).json()).ok)throw Error(`Not accepted`);t.reset(),n(`sent`)}catch{n(`failed`)}},onInput:e=>(e=>e.setCustomValidity(mg[e.name]?.(e.value.trim())||``))(e.target),children:[U.jsxs(`label`,{children:[`Name`,U.jsx(`input`,{name:`name`,autoComplete:`name`,maxLength:100,required:!0})]}),U.jsxs(`label`,{children:[`Email`,U.jsx(`input`,{name:`email`,type:`email`,autoComplete:`email`,maxLength:200,required:!0})]}),U.jsxs(`label`,{children:[U.jsxs(`span`,{children:[`Company `,U.jsx(`small`,{children:`(optional)`})]}),U.jsx(`input`,{name:`company`,autoComplete:`organization`,maxLength:100})]}),U.jsxs(`label`,{children:[`Subject`,U.jsx(`select`,{name:`topic`,defaultValue:`Job opportunity`,children:[`Job opportunity`,`Contract or B2B project`,`Collaboration`,`Something else`].map(e=>U.jsx(`option`,{children:e},e))})]}),U.jsxs(`label`,{className:`wide`,children:[`Message`,U.jsx(`textarea`,{name:`message`,rows:5,maxLength:4e3,required:!0,defaultValue:`Hi Rui,

I'd like to get in touch to discuss an opportunity.`})]}),U.jsx(`input`,{className:`trap`,name:`website`,tabIndex:-1,autoComplete:`off`,"aria-hidden":`true`}),U.jsxs(`div`,{className:`wide send`,children:[U.jsxs(`button`,{type:`submit`,className:t===`sending`?`leaving`:``,disabled:t===`sending`,children:[t===`sending`?`Sending`:`Send message`,U.jsx(mf,{path:W.send})]}),U.jsxs(`p`,{role:`status`,children:[t===`sent`&&`Thank you. Your message was sent, and I will reply as soon as possible.`,t===`opened`&&`Your email app should now be open, with the message ready to send.`,t===`failed`&&U.jsxs(U.Fragment,{children:[`The message was not sent. Please write to `,U.jsx(`a`,{href:`mailto:${e}`,children:e}),`.`]})]})]})]})},gg=`rmapinho@gmail.com`,_g=(e,t)=>{let n=new Intl.DateTimeFormat(`en-GB`,{timeZone:t,day:`numeric`,hour:`numeric`,minute:`numeric`,hourCycle:`h23`}).formatToParts(e),r=e=>Number(n.find(t=>t.type===e)?.value);return{day:r(`day`),minutes:r(`hour`)*60+r(`minute`)}},e_=e=>{let t=_g(e),n=_g(e,`Europe/Lisbon`),r=n.minutes-t.minutes;if(n.day!==t.day&&(r+=n.day-t.day===1||n.day-t.day<-1?1440:-1440),!r)return`the same time as yours`;let i=Math.floor(Math.abs(r)/60),a=Math.abs(r)%60;return`${[i&&`${i} ${i===1?`hour`:`hours`}`,a&&`${a} minutes`].filter(Boolean).join(` and `)} ${r>0?`ahead of`:`behind`} you`},t_=()=>{let[e,t]=(0,g.useState)(()=>new Date);return(0,g.useEffect)(()=>{let e=setInterval(()=>t(new Date),1e4);return()=>clearInterval(e)},[]),typeof document>`u`?null:U.jsxs(U.Fragment,{children:[e.toLocaleTimeString(`en-GB`,{timeZone:`Europe/Lisbon`,hour:`2-digit`,minute:`2-digit`}),`, `,e_(e),`.`]})},n_=()=>U.jsxs(sd,{children:[U.jsxs(pd,{children:[U.jsx(`h1`,{children:`Let's connect`}),U.jsx(`p`,{children:`For opportunities or questions, get in touch.`})]}),U.jsx(hg,{email:gg}),U.jsxs(ef,{children:[U.jsxs(`a`,{href:`https://www.linkedin.com/in/rmapinho/`,target:`_blank`,rel:`noopener noreferrer`,children:[U.jsx(mf,{path:W.linkedin}),`LinkedIn`]}),U.jsxs(`a`,{className:`dark`,href:`https://github.com/ruimpinho/`,target:`_blank`,rel:`noopener noreferrer`,children:[U.jsx(mf,{path:W.github}),`GitHub`]}),U.jsx(`a`,{className:`outline`,href:`/Rui-Pinho-CV.pdf`,download:!0,children:`Download CV`})]}),U.jsxs(md,{children:[U.jsxs(`div`,{className:`place`,children:[U.jsx(`dt`,{children:`Location`}),U.jsx(`dd`,{children:U.jsx(`a`,{href:`https://www.google.com/maps/search/?api=1&query=Vale+de+Cambra%2C+Aveiro%2C+Portugal`,target:`_blank`,rel:`noopener noreferrer`,children:`Vale de Cambra, Aveiro, Portugal`})}),U.jsx(`dt`,{children:`Local time`}),U.jsx(`dd`,{children:U.jsx(t_,{})}),U.jsx(`dt`,{children:`Time zone`}),U.jsxs(`dd`,{children:[`Western European Time (Lisbon, London), with flexible hours to overlap with the US East Coast, Eastern Europe and other time zones. `,U.jsx(ug,{})]})]}),U.jsxs(`div`,{children:[U.jsx(`dt`,{children:`Remote work`}),U.jsx(`dd`,{children:U.jsxs(`ul`,{children:[U.jsx(`li`,{children:`Leading international, distributed teams remotely since 2019.`}),U.jsx(`li`,{children:`Open to full-time roles and B2B contracts with companies worldwide.`})]})})]}),U.jsxs(`div`,{children:[U.jsx(`dt`,{children:`Languages`}),U.jsx(`dd`,{children:U.jsx(`ul`,{children:op.map(([e,,t])=>U.jsxs(`li`,{children:[e,`: `,t]},e))})})]})]})]}),J=230,r_=2300,i_={15:.75,15.25:.42,15.5:.6,16.75:.7,17:.45,17.25:.75},a_=(e,t,n)=>e>=t&&e<n,o_=Array.from({length:48},(e,t)=>{let n=8+t/4,r=r_*Math.sin(Math.PI*(n-6.5)/14)**1.4,i=Math.round(r*(i_[n]??1)),a=n<18.5?230:375,o=a_(n,10,11.5)?1e3:0,s=a_(n,13,13.75)?2e3:0,c=i-a-o-s,l=c>=J?c:0;return{time:`${Math.floor(n)}:${String(n%1*60).padStart(2,`0`)}`,solar:i,home:a,oven:s,heater:o,car:l,amps:Math.round(l/J*10)/10}}),{facts:s_,steps:c_,rooms:l_,together:u_,cameras:d_}=lp,f_=e=>e.reduce((e,t)=>e+Math.max(t,0),0)/4e3,p_=f_(o_.map(({solar:e,home:t,oven:n})=>e-t-n)),m_=f_(o_.map(({solar:e,home:t,oven:n,heater:r,car:i})=>e-t-n-r-i)),h_=Math.floor((1-m_/p_)*100),g_=()=>U.jsxs(`figure`,{className:`chart`,children:[U.jsx(`figcaption`,{children:U.jsx(`strong`,{children:`Wasted solar surplus on that day, before and after (simulated example)`})}),U.jsx(`dl`,{className:`compare`,children:[[`Before`,`Nobody home, no automation`,p_],[`After`,`Water heater and car follow the sun`,m_]].map(([e,t,n])=>U.jsxs(`div`,{className:e===`After`?`now`:``,children:[U.jsxs(`dt`,{children:[e,`: `,t]}),U.jsxs(`dd`,{children:[n.toFixed(1),` kWh`]}),U.jsx(`i`,{style:{width:`${n/p_*100}%`},"aria-hidden":`true`})]},e))})]}),__=e=>e/2500*230,Y=[{key:`home`,name:`Fridge, lights and plugs`},{key:`oven`,name:`Oven`},{key:`heat`,name:`Water heater`},{key:`used`,name:`Car charging`}],e1=()=>U.jsxs(`figure`,{className:`chart`,children:[U.jsxs(`figcaption`,{children:[U.jsx(`strong`,{children:`A summer day with clouds, in watts (simulated example)`}),U.jsx(`span`,{children:`Solar production`}),Y.slice().reverse().map(({key:e,name:t})=>U.jsx(`span`,{className:e,children:t},e))]}),U.jsxs(`svg`,{viewBox:`0 0 640 290`,role:`img`,"aria-label":`Simulated summer day. The water heater runs from 10:00 to 11:30 while the car takes the rest. The car pauses while the oven is on at lunchtime, slows down when clouds pass in the afternoon and speeds up again when the sun returns.`,children:[[0,500,1e3,1500,2e3,2500].map(e=>U.jsxs(`g`,{children:[U.jsx(`line`,{x1:`46`,x2:`640`,y1:255-__(e),y2:255-__(e)}),U.jsx(`text`,{x:`40`,y:259-__(e),textAnchor:`end`,children:e})]},e)),o_.map(({time:e,solar:t,home:n,oven:r,heater:i,car:a,amps:o},s)=>{let c=255;return U.jsxs(`g`,{children:[[n,r,i,a].map((e,t)=>e?(c-=__(e),U.jsx(`rect`,{className:Y[t].key,x:50+s*12.25,y:c,width:`10.75`,height:__(e)},Y[t].key)):null),s%8==0&&U.jsx(`text`,{x:s?50+s*12.25:46,y:`279`,textAnchor:s?`middle`:`start`,children:e}),U.jsx(`rect`,{className:`hit`,x:49+s*12.25,y:`25`,width:`12.25`,height:`230`,children:U.jsx(`title`,{children:`${e}: solar ${t} W, car ${a} W (${o} A), water heater ${i} W, oven ${r} W, rest of the home ${n} W`})})]},e)}),U.jsx(`polyline`,{points:o_.map(({solar:e},t)=>`${55.4+t*12.25},${255-__(e)}`).join(` `)}),U.jsxs(`g`,{className:`on-fill`,children:[U.jsx(`text`,{x:`185`,y:`185`,textAnchor:`middle`,children:`Hot water`}),U.jsx(`text`,{x:`314`,y:`150`,textAnchor:`middle`,children:`Oven`})]}),U.jsx(`g`,{className:`callout`,children:U.jsx(`text`,{x:`425`,y:`38`,textAnchor:`middle`,children:`Clouds`})})]}),U.jsx(`p`,{className:`note`,children:`Hot water is ready by 11:30. At lunchtime the oven needs the solar power, so the car pauses instead of drawing from the grid. When a cloud passes, the car charges with fewer amps, and it speeds up again when the sun comes back.`}),U.jsx(`p`,{className:`note`,children:`This day is simulated with the rules of my automation. On a real December morning, seven 15-minute net metering periods in a row closed between 0 and 22 Wh.`})]}),X=()=>{let e=(0,g.useRef)(null),[t,n]=(0,g.useState)(l_[0]),r=t=>{n(t),e.current?.showModal()},i=e=>U.jsxs(`button`,{type:`button`,className:`shot`,onClick:()=>r(e),"aria-label":`Enlarge: ${e.name}`,children:[U.jsx(`img`,{src:e.image,alt:`${e.name} dashboard`,loading:`lazy`,width:`1280`,height:`799`}),U.jsxs(`span`,{children:[U.jsx(`strong`,{children:e.name}),e.text]})]},e.image);return U.jsxs(U.Fragment,{children:[U.jsx(`figure`,{className:`flow`,children:U.jsx(_m,{})}),i(l_[0]),U.jsx(`ul`,{className:`numbers-row`,children:[...s_,[`${h_}%`,`less solar surplus wasted, in a simulated summer day`]].map(([e,t])=>U.jsxs(`li`,{children:[U.jsx(`strong`,{children:e}),t]},t))}),U.jsxs(`section`,{children:[U.jsx(`h2`,{children:`From A to Z, on my own`}),U.jsx(`ol`,{className:`steps`,children:c_.map(({name:e,text:t})=>U.jsxs(`li`,{children:[U.jsx(`h3`,{children:e}),U.jsx(`p`,{children:t})]},e))})]}),U.jsxs(`section`,{children:[U.jsx(`h2`,{children:`An interface for every room`}),U.jsx(`p`,{className:`lead`,children:`I designed the dashboards myself. Each area has its own illustrated background and only the controls it needs. Select a screen to enlarge it.`}),U.jsx(`div`,{className:`shots-grid`,children:l_.slice(1).map(i)}),U.jsx(`p`,{className:`note`,children:`Security, people and location details are blurred or left out on purpose.`})]}),U.jsxs(`section`,{children:[U.jsx(`h2`,{children:`Everything works together`}),U.jsx(`p`,{className:`lead`,children:`Home Assistant brings all the devices into one system that decides, acts and keeps me informed.`}),U.jsx(`ul`,{className:`split`,children:u_.map(({name:e,text:t})=>U.jsxs(`li`,{children:[U.jsx(`strong`,{children:e}),t]},e))}),U.jsx(`h3`,{children:`Energy as an example`}),U.jsx(e1,{}),U.jsx(g_,{})]}),U.jsxs(`section`,{children:[U.jsx(`h2`,{children:`Cameras and AI`}),d_.map(e=>U.jsx(`p`,{className:`lead`,children:e},e))]}),U.jsxs(`dialog`,{ref:e,className:`lightbox`,"aria-label":t.name,onClick:()=>e.current?.close(),children:[U.jsx(`img`,{src:t.image,alt:`${t.name} dashboard`}),U.jsx(`button`,{type:`button`,autoFocus:!0,children:`Close`})]})]})},t1=`/about`,n1=()=>{let{id:e}=function(){var e=ct(fe).match;return e?e.params:{}}(),t=cp.findIndex(({name:t})=>K(t)===K(e));if(t<0)return U.jsxs(ff,{children:[U.jsx(`h1`,{children:`Page not found`}),U.jsx(ht,{to:t1,children:`All projects`})]});let n=cp[t],r=cp[(t+1)%cp.length],{facts:i,did:a,result:o}=n.details;return U.jsxs(ff,{children:[U.jsx(`p`,{children:U.jsx(ht,{to:t1,children:`All projects`})}),U.jsx(`p`,{className:`years`,children:n.year}),U.jsx(`h1`,{children:n.title||n.name}),U.jsx(`p`,{className:`intro`,children:n.text}),n.diagram?U.jsx(X,{}):U.jsxs(U.Fragment,{children:[U.jsx(`div`,{className:`project-cover ${n.imageMode||``}`,children:n.image?U.jsx(`img`,{src:n.image,alt:``}):n.video&&U.jsx(ih,{id:n.video,title:n.name})}),U.jsxs(`div`,{className:`columns`,children:[U.jsx(`dl`,{children:i.map(([e,t])=>U.jsxs(`div`,{children:[U.jsx(`dt`,{children:e}),U.jsx(`dd`,{children:t})]},e))}),U.jsxs(`div`,{children:[U.jsx(`h2`,{children:`What I did`}),U.jsx(`ul`,{children:a.map(e=>U.jsx(`li`,{children:e},e))}),o&&U.jsxs(U.Fragment,{children:[U.jsx(`h2`,{children:`The result`}),U.jsx(`p`,{children:o})]}),U.jsxs(`div`,{className:`project-links`,children:[n.url&&U.jsxs(`a`,{href:n.url,target:`_blank`,rel:`noopener noreferrer`,children:[n.linkLabel,U.jsx(hf,{})]}),n.moreLinks?.map(({label:e,url:t})=>U.jsxs(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`,children:[e,U.jsx(hf,{})]},t))]})]})]}),n.tour&&U.jsxs(`section`,{className:`tour ${n.tour.image?``:`wide`}`,children:[U.jsxs(`div`,{children:[U.jsx(`h2`,{children:n.tour.title}),U.jsx(`p`,{className:`lead`,children:n.tour.text}),U.jsx(`ul`,{children:n.tour.points.map(([e,t])=>U.jsxs(`li`,{children:[U.jsx(`strong`,{children:e}),t]},e))})]}),n.tour.image&&U.jsx(`a`,{href:n.tour.image,target:`_blank`,rel:`noopener noreferrer`,title:`Open the full image`,children:U.jsx(`img`,{src:n.tour.image,alt:n.tour.alt,loading:`lazy`})})]})]}),U.jsxs(ht,{className:`next`,to:`/projects/${K(r.name)}`,children:[U.jsx(`small`,{children:`Next project`}),r.name,U.jsx(hf,{})]})]},e)},r1=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase(),i1=[...tp.map(e=>({group:`Experience`,title:`${e.role}, ${e.company}`,detail:e.years,path:`/`,id:K(e.company),text:[...e.bullets,...e.tags||[],...(e.clients||[]).map(({name:e})=>e)].join(` `)})),...cp.map(e=>({group:`Projects`,title:e.name,detail:e.year,path:`/about`,id:K(e.name),text:[e.text,e.note,...e.topics].join(` `)})),{group:`Agile`,title:q.title,detail:`2021 - 2024`,path:`/`,id:`scrum`,text:`agile ${q.text} ${q.events.map(({name:e})=>e).join(` `)}`},...ip.map(([e])=>({group:`Skills`,title:e,detail:``,path:`/about`,id:`skills`,text:``})),...ap.rows.flat().map(([e])=>({group:`Tools`,title:e,detail:``,path:`/about`,id:`tools`,text:`technology`})),...op.map(([e,,t])=>({group:`Languages`,title:e,detail:t||``,path:`/about`,id:`languages`,text:`language`})),...rp.map(({title:e,text:t})=>({group:`Leadership`,title:e,detail:``,path:`/about`,id:`leadership`,text:t})),...sp.map(({name:e,url:t})=>({group:`Certifications`,title:e,detail:``,url:t,text:`certificate`})),{group:`Education`,title:`MSc in Biomedical Engineering`,detail:`2010 - 2015`,path:`/about`,id:`education`,text:`University of Coimbra degree`},{group:`Contact`,title:`Email, location and time zone`,detail:``,path:`/contact`,text:`contact hire cv remote`},{group:`Contact`,title:`Download CV`,detail:`PDF`,url:`/Rui-Pinho-CV.pdf`,text:`resume curriculum`}],a1=i1.map(e=>({entry:e,title:r1(e.title),all:r1(`${e.title} ${e.group} ${e.detail} ${e.text}`)})),o1=()=>{let e=G(),t=(0,g.useRef)(null),[n,r]=(0,g.useState)(``),[i,a]=(0,g.useState)(0),o=(0,g.useMemo)(()=>{let e=r1(n).split(/\s+/).filter(Boolean);return e.length?a1.filter(({all:t})=>e.every(e=>t.includes(e))).sort((t,n)=>Number(n.title.includes(e[0]))-Number(t.title.includes(e[0]))).slice(0,8).map(({entry:e})=>e):i1.filter(({group:e})=>e===`Experience`||e===`Contact`)},[n]),s=()=>{r(``),a(0),t.current?.open||t.current?.showModal()};(0,g.useEffect)(()=>{let e=e=>{(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),s())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[]);let c=n=>{n&&(t.current?.close(),n.url?window.open(n.url,`_blank`,`noopener`):e(n.path,n.id))};return U.jsxs(U.Fragment,{children:[U.jsx(`button`,{type:`button`,className:`search-button`,onClick:s,"aria-label":`Search this site`,children:U.jsxs(`svg`,{viewBox:`0 0 16 16`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,"aria-hidden":`true`,children:[U.jsx(`circle`,{cx:`7`,cy:`7`,r:`4.75`}),U.jsx(`path`,{d:`m10.6 10.6 3.4 3.4`})]})}),U.jsx(sf,{ref:t,"aria-label":`Search this site`,onClick:e=>e.target===t.current&&t.current?.close(),children:U.jsxs(`div`,{className:`panel`,children:[U.jsx(`input`,{autoFocus:!0,type:`search`,value:n,placeholder:`Search experience, projects and skills`,onKeyDown:e=>{if(e.key===`ArrowDown`||e.key===`ArrowUp`){e.preventDefault();let t=e.key===`ArrowDown`?1:-1;o.length&&a((i+t+o.length)%o.length)}else e.key===`Enter`&&(e.preventDefault(),c(o[i]))},onChange:e=>{r(e.target.value),a(0)},role:`combobox`,"aria-label":`Search`,"aria-expanded":`true`,"aria-controls":`search-results`,"aria-activedescendant":o.length?`result-${i}`:void 0}),U.jsx(`ul`,{id:`search-results`,role:`listbox`,"aria-label":`Results`,children:o.map((e,t)=>U.jsxs(`li`,{id:`result-${t}`,role:`option`,"aria-selected":t===i,onMouseMove:()=>t!==i&&a(t),onClick:()=>c(e),children:[U.jsxs(`span`,{children:[U.jsx(`b`,{children:e.title}),U.jsx(`small`,{children:e.group})]}),U.jsx(`small`,{children:e.detail})]},e.group+e.title))}),!o.length&&U.jsxs(`p`,{children:[`No results for "`,n,`". Try a company, a tool or a topic.`]})]})})]})},s1=`Rui Pinho, Senior IT Project Manager`,c1=[{path:`/`,title:`Rui Pinho | Remote Senior IT Project Manager, Portugal`,description:`Senior IT Project Manager and Scrum Master in Portugal, leading remote international teams in SaaS, cloud, e-invoicing and public sector projects.`},{path:`/about`,title:`Skills, tools and projects | ${s1}`,description:`Project, stakeholder and budget management skills, AI tools, certifications and technical background of Rui Pinho, Senior IT Project Manager.`},{path:`/contact`,title:`Contact | ${s1}, remote from Portugal`,description:`Contact Rui Pinho, Senior IT Project Manager in Portugal, for remote full-time roles or B2B contracts with companies worldwide.`},...cp.map(e=>({path:`/projects/${K(e.name)}`,title:`${e.title||e.name} | ${s1}`,description:(e=>e.length<=155?e:`${e.slice(0,152).replace(/[\s,.;:]+\S*$/,``)}...`)(e.text),hidden:e.diagram}))],l1=({toggleTheme:e})=>{let{title:t,colors:n}=(0,g.useContext)(co);return U.jsxs(`div`,{className:`theme-toggle d-flex align-items-center gap-2`,children:[U.jsx(mf,{path:t===`light`?W.sun:W.moon}),U.jsx(id.default,{onChange:e,checked:t===`dark`,checkedIcon:!1,uncheckedIcon:!1,onColor:n.accent,handleDiameter:20,height:26,width:46,"aria-label":`Toggle dark mode`})]})},u1=()=>U.jsxs(ff,{children:[U.jsx(`h1`,{children:`Page not found`}),U.jsx(ht,{to:`/`,children:`Back to the start`})]}),d1=()=>{let{pathname:e}=ct(fe).location;return(0,g.useLayoutEffect)(()=>{window.scrollTo({top:0,behavior:`instant`});let t=c1.find(({path:t})=>t===e.replace(/(.)[-/]$/,`$1`));document.title=t?t.title:`Page not found | Rui Pinho`},[e]),U.jsx(`main`,{className:`page`,children:U.jsxs(st,{children:[U.jsx(ot,{path:`/`,exact:!0,component:um}),U.jsx(tt,{from:`/home`,to:`/`}),U.jsx(ot,{path:`/projects/:id`,component:n1}),U.jsx(ot,{path:`/about`,component:ch}),U.jsx(ot,{path:`/contact`,component:n_}),U.jsx(ot,{component:u1})]})},e)},f1=({toggleTheme:e})=>{let[t,n]=(0,g.useState)(!1),{title:r}=(0,g.useContext)(co),i=()=>n(!1);return U.jsxs(U.Fragment,{children:[U.jsx(`div`,{children:U.jsx(nd,{variant:r===`dark`?`dark`:`light`,expand:`md`,fixed:`top`,expanded:t,onToggle:()=>n(!t),children:U.jsxs(pl,{children:[U.jsxs(nd.Brand,{as:ht,to:`/`,onClick:i,children:[U.jsx(`img`,{src:`/favicon.ico`,width:`36`,alt:``,className:`me-2`}),`Rui Pinho`]}),U.jsxs(`div`,{className:`nav-tools d-flex align-items-center gap-2 order-md-3`,children:[U.jsx(o1,{}),U.jsx(`div`,{className:`d-md-none`,children:U.jsx(l1,{toggleTheme:e})}),U.jsx(nd.Toggle,{"aria-label":`Toggle navigation`})]}),U.jsxs(nd.Collapse,{children:[U.jsxs(uu,{className:`ms-auto`,children:[U.jsx(uu.Link,{as:en,onClick:i,to:`/`,isActive:(e,{pathname:t})=>t===`/`,children:`Home`}),U.jsx(uu.Link,{as:en,onClick:i,to:`/about`,children:`About`}),U.jsx(uu.Link,{as:en,onClick:i,to:`/contact`,children:`Contact`})]}),U.jsx(`div`,{className:`d-none d-md-flex ms-md-3`,children:U.jsx(l1,{toggleTheme:e})})]})]})})}),U.jsx(d1,{})]})},p1=B.footer`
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

  a {
    display: inline-flex;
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

  a:hover { color: ${e=>e.theme.colors.text}; }

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    padding: 1.5rem;

    p { order: 3; }
    nav, .actions { justify-content: center; }
    nav { gap: 0; }
    nav a { padding: 0 0.5rem; }
  }
`,m1=B.div`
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
`,h1=Math.max(2027,new Date().getFullYear()),g1=[[`Home`,`/`],[`About`,`/about`],[`Contact`,`/contact`]],_1=()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;window.scrollTo({top:0,behavior:e?`auto`:`smooth`})},e0=()=>{let[e,t]=(0,g.useState)(!1);return(0,g.useEffect)(()=>{let e=()=>t(window.scrollY>window.innerHeight*.8);return e(),window.addEventListener(`scroll`,e,{passive:!0}),()=>window.removeEventListener(`scroll`,e)},[]),U.jsx(m1,{className:e?`visible`:``,children:U.jsx(`button`,{type:`button`,onClick:_1,"aria-label":`Back to top`,title:`Back to top`,children:U.jsx(`svg`,{viewBox:`0 0 12 12`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:U.jsx(`path`,{d:`M6 10V2M2.5 5.5 6 2l3.5 3.5`})})})})},t0=()=>U.jsxs(U.Fragment,{children:[U.jsx(e0,{}),U.jsxs(p1,{children:[U.jsxs(`p`,{children:[`Rui Pinho, `,h1]}),U.jsx(`nav`,{"aria-label":`Footer`,children:g1.map(([e,t])=>U.jsx(ht,{to:t,children:e},t))}),U.jsxs(`div`,{className:`actions`,children:[U.jsx(`a`,{href:`https://www.linkedin.com/in/rmapinho/`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`LinkedIn`,children:U.jsx(mf,{path:W.linkedin})}),U.jsx(`a`,{href:`https://github.com/ruimpinho/`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`GitHub`,children:U.jsx(mf,{path:W.github})})]})]})]}),n0=function(e){var t=[...arguments].slice(1),n=ha.apply(void 0,[e].concat(t)),r=`sc-global-`+no(JSON.stringify(n)),i=new po(n,r);function a(e){var t=ia(),n=aa(),a=(0,g.useContext)(co),s=(0,g.useRef)(t.allocateGSInstance(r)).current;return t.server&&o(s,e,t,a,n),(0,g.useLayoutEffect)((function(){if(!t.server)return o(s,e,t,a,n),function(){return i.removeStyles(s,t)}}),[s,e,t,a,n]),null}function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,ir,n,o);else{var s=dn({},t,{theme:ga(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return g.default.memo(a)}`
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
    color: ${e=>e.theme.title===`dark`?`#0B1020`:`#FFFFFF`};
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
    font-size: 3.5rem;
    margin: 1rem 0;
  }

  h2 {
    font-size: 2.5rem;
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
    color: ${e=>e.theme.colors.accent};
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

  :focus-visible {
    outline: 3px solid ${e=>e.theme.colors.accent};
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
`,r0={title:`light`,colors:{primary:`#000`,secondary:`#0071E3`,background:`#EEF1F5`,panel:`#FFFFFF`,surface:`#F6F8FA`,text:`#1D1D1F`,textSecondary:`#5D6470`,border:`#DDE2E9`,dots:`#C4CDD9`,accent:`#0071E3`}},i0={title:`dark`,colors:{primary:`#FFF`,secondary:`#0A84FF`,background:`#0E1116`,panel:`#171B22`,surface:`#1F242D`,text:`#F5F5F7`,textSecondary:`#A6AEBB`,border:`#323945`,dots:`#323945`,accent:`#0A84FF`}},a0=()=>{let[{title:e},t]=function(e,t){let[n,r]=(0,g.useState)(()=>{let n=localStorage.getItem(e);return n?JSON.parse(n):t});return(0,g.useEffect)(()=>{localStorage.setItem(e,JSON.stringify(n))},[e,n]),[n,r]}(`theme`,{title:window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`});return U.jsx(lo,{theme:e===`dark`?i0:r0,children:U.jsxs(`div`,{className:`App`,children:[U.jsx(n0,{}),U.jsx(f1,{toggleTheme:()=>{let n={title:e===`dark`?`light`:`dark`},r=document.documentElement;r.classList.add(`theme-change`);let i=rm(()=>t(n));if(!i){r.classList.remove(`theme-change`);return}let a=[...document.querySelectorAll(`.theme-toggle`)].find(e=>e.getClientRects().length)?.getBoundingClientRect(),o=a?a.right-24:window.innerWidth,s=a?a.top+a.height/2:0,c=Math.hypot(Math.max(o,window.innerWidth-o),Math.max(s,window.innerHeight-s));i.ready.then(()=>{r.animate({clipPath:[`circle(0 at ${o}px ${s}px)`,`circle(${c}px at ${o}px ${s}px)`]},{duration:600,easing:`cubic-bezier(0.2, 0, 0, 1)`,pseudoElement:`::view-transition-new(root)`})}).catch(()=>void 0),i.finished.finally(()=>r.classList.remove(`theme-change`))}}),U.jsx(t0,{})]})})};window.location.hash.startsWith(`#/`)&&window.history.replaceState(null,``,window.location.hash.slice(1));var o0=document.getElementById(`root`);o0.classList.add(`ready`),_.default.render(U.jsx(lt,{children:U.jsx(a0,{})}),o0);