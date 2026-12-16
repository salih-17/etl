const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./full-7ZJV44EE-D7Ff-O0i.js","./rolldown-runtime-Dd_uD5pT.js","./icons-CS8xwjuY.js","./jsx-runtime-DREnUpxT.js","./chunk-Y2EFNT5P-XKQvvUQA.js","./chunk-K2LNXU54-VM0YeoYV.js","./dist-CqWQFCmg.js","./react-dom-HDq9fubI.js","./dist-aAX4ACOo.js","./dist-YQ7cekBz.js","./Combination-ChNNInD6.js","./dist-BhcM4fyf.js","./chunk-67Y7M4OJ-DBj0Ixmz.js","./chunk-4P4VZS4P-CnXqQOBR.js","./chunk-NJTGWYYH-CeO8HwIf.js","./chunk-GNR2HNTB-DOJ-EBcz.js","./preload-helper-uBIymjUX.js","./dist-BbBAqwjI.js","./shim-DjTUwKuq.js","./dist-sFHC-24h.js","./with-selector-BnDBpx9B.js","./Render-DQXAYUBI-CmbzYJTQ.js","./chunk-2CNEFIQP-CMRcK1_E.js","./chunk-H635BA2V-CZp94YBZ.js","./Editor-44C53YAG-CGZ5dcpD.js"])))=>i.map(i=>d[i]);
import{i as e,r as t,t as n}from"./rolldown-runtime-Dd_uD5pT.js";import{$p as r}from"./icons-CS8xwjuY.js";import{t as i}from"./react-dom-HDq9fubI.js";import{t as a}from"./preload-helper-uBIymjUX.js";import{t as o}from"./jsx-runtime-DREnUpxT.js";import{a as s,i as c,n as l,o as u,r as d,t as f}from"./chunk-Y2EFNT5P-XKQvvUQA.js";import{t as p}from"./chunk-H635BA2V-CZp94YBZ.js";import{At as m,B as h,Bt as g,Ct as _,Dt as v,Et as y,Ft as b,G as x,Gt as S,H as C,Ht as w,I as T,It as E,J as D,Kt as O,L as k,Lt as A,M as j,Mt as ee,N as te,Nt as M,Ot as N,P as ne,Pt as re,Q as ie,R as ae,Rt as P,St as oe,Tt as F,U as se,Ut as ce,Vt as le,W as ue,Wt as de,Y as fe,Z as pe,_ as me,_t as I,b as he,bt as L,c as ge,ct as _e,d as ve,dt as ye,f as be,ft as xe,g as Se,gt as R,h as Ce,ht as we,it as Te,j as Ee,jt as De,k as Oe,kt as ke,l as Ae,lt as je,mt as Me,n as Ne,nt as Pe,ot as Fe,pt as Ie,q as Le,qt as Re,rt as ze,st as Be,tt as Ve,u as He,ut as Ue,v as We,wt as Ge,x as Ke,xt as qe,y as Je,yt as Ye,z as Xe,zt as Ze}from"./chunk-K2LNXU54-VM0YeoYV.js";import"./chunk-67Y7M4OJ-DBj0Ixmz.js";import"./chunk-4P4VZS4P-CnXqQOBR.js";import"./chunk-NJTGWYYH-CeO8HwIf.js";import{t as Qe}from"./chunk-GNR2HNTB-DOJ-EBcz.js";var z=e(r(),1),B=o();u();var $e=f(`RichTextEditor`,p),et=(0,z.memo)(({children:e,menu:t,readOnly:n=!1,field:r,inline:i=!1,editor:a,id:o})=>{let{initialHeight:s}=r,c=R(e=>e.currentRichText?.id===o&&i===e.currentRichText.inline),l=I(),u=(0,z.useCallback)(e=>{var t,n;(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`i`&&(e.stopPropagation(),e.preventDefault(),(n=a==null?void 0:(t=a.commands).toggleItalic)==null||n.call(t)),e.key.toLowerCase()===`backspace`&&e.stopPropagation()},[a]),d=(0,z.useCallback)(e=>{var t;let n=!!((t=e.relatedTarget)?.closest)?.call(t,`[data-puck-rte-menu]`);e.relatedTarget&&!n?l.setState({currentRichText:null}):e.stopPropagation()},[l]);return(0,B.jsxs)(`div`,{className:$e({editor:!i,inline:i,isActive:c,disabled:n}),style:i?{}:{height:s??192,overflowY:`auto`},onKeyDownCapture:u,onBlur:d,children:[!i&&(0,B.jsx)(`div`,{className:$e(`menu`),children:t}),e]})});et.displayName=`EditorInner`,u();var tt=(0,z.lazy)(()=>a(()=>import(`./full-7ZJV44EE-D7Ff-O0i.js`).then(e=>({default:e.LoadedRichTextMenuFull})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]),import.meta.url)),nt=e=>(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(Qe,s({},e)),children:(0,B.jsx)(tt,s({},e))}),rt=e(i(),1);function it(e,t,n){var r=this,i=(0,z.useRef)(null),a=(0,z.useRef)(0),o=(0,z.useRef)(null),s=(0,z.useRef)([]),c=(0,z.useRef)(),l=(0,z.useRef)(),u=(0,z.useRef)(e),d=(0,z.useRef)(!0);(0,z.useEffect)(function(){u.current=e},[e]);var f=!t&&t!==0&&typeof window<`u`;if(typeof e!=`function`)throw TypeError(`Expected a function`);t=+t||0;var p=!!(n||={}).leading,m=!(`trailing`in n)||!!n.trailing,h=`maxWait`in n,g=h?Math.max(+n.maxWait||0,t):null;return(0,z.useEffect)(function(){return d.current=!0,function(){d.current=!1}},[]),(0,z.useMemo)(function(){var e=function(e){var t=s.current,n=c.current;return s.current=c.current=null,a.current=e,l.current=u.current.apply(n,t)},n=function(e,t){f&&cancelAnimationFrame(o.current),o.current=f?requestAnimationFrame(e):setTimeout(e,t)},_=function(e){if(!d.current)return!1;var n=e-i.current;return!i.current||n>=t||n<0||h&&e-a.current>=g},v=function(t){return o.current=null,m&&s.current?e(t):(s.current=c.current=null,l.current)},y=function e(){var r=Date.now();if(_(r))return v(r);if(d.current){var o=t-(r-i.current);n(e,h?Math.min(o,g-(r-a.current)):o)}},b=function(){var u=Date.now(),f=_(u);if(s.current=[].slice.call(arguments),c.current=r,i.current=u,f){if(!o.current&&d.current)return a.current=i.current,n(y,t),p?e(i.current):l.current;if(h)return n(y,t),e(i.current)}return o.current||n(y,t),l.current};return b.cancel=function(){o.current&&(f?cancelAnimationFrame(o.current):clearTimeout(o.current)),a.current=0,s.current=i.current=c.current=o.current=null},b.isPending=function(){return!!o.current},b.flush=function(){return o.current?v(Date.now()):l.current},b},[p,h,t,g,m,f])}function at(e,t){return e===t}function ot(e){return typeof e==`function`?function(){return e}:e}function st(e,t,n){var r,i,a=n&&n.equalityFn||at,o=(r=(0,z.useState)(ot(e)),i=r[1],[r[0],(0,z.useCallback)(function(e){return i(ot(e))},[])]),s=o[0],c=o[1],l=it((0,z.useCallback)(function(e){return c(e)},[c]),t,n),u=(0,z.useRef)(e);return a(u.current,e)||(l(e),u.current=e),[s,l]}u(),u(),u(),u(),u(),u();var ct=(e,t=e)=>({slot:({value:n,propName:r,field:i,isReadOnly:a})=>{let o=a?t:e;return e=>o(c(s({allow:i?.type===`slot`?i.allow:[],disallow:i?.type===`slot`?i.disallow:[]},e),{zone:r,content:n}))}});u(),u(),u();function lt(e,t,n){let r={};return Object.keys(e).forEach(i=>{let a=i;r[a]=r=>{var i=r,{parentId:o}=i,l=d(i,[`parentId`]);let u=l.propPath.replace(/\[\d+\]/g,`[*]`),f=t?.[l.propPath]||t?.[u]||n||!1,p=e[a];return p?.(c(s({},l),{field:l.field,isReadOnly:f,componentId:o}))}}),r}function ut(e,t,n,r,i){let a=(0,z.useMemo)(()=>lt(n,r,i),[n,r,i]),o=(0,z.useMemo)(()=>g(t,a,e).props,[e,t,a]);return(0,z.useMemo)(()=>s(s({},t.props),o),[t.props,o])}function dt(e,t,n,r=n,i,a){return ut(e,t,ct(n,r),i,a)}u(),u();var ft=f(`RichTextEditor`,p);function pt({content:e}){return(0,B.jsx)(`div`,{className:ft(),children:(0,B.jsx)(`div`,{className:`rich-text`,dangerouslySetInnerHTML:{__html:e}})})}u();var mt=(e,t,n)=>{if(!e)return null;if(t.length===0)return n(e);let[r,...i]=t;return Array.isArray(e)?e.map(e=>mt(e,t,n)):c(s({},e),{[r]:mt(e[r],i,n)})},ht=(0,z.lazy)(()=>a(()=>import(`./Render-DQXAYUBI-CmbzYJTQ.js`).then(e=>({default:e.RichTextRender})),__vite__mapDeps([21,1,2,3,4,19,22,23]),import.meta.url));function gt(e,t){let n=(e,t=[])=>{if(!e)return[];let r=[];for(let[i,a]of Object.entries(e)){let e=[...t,i];a.type===`richtext`&&r.push({path:e,field:a}),a.type===`array`&&`arrayFields`in a&&r.push(...n(a.arrayFields,e)),a.type===`object`&&`objectFields`in a&&r.push(...n(a.objectFields,e))}return r},r=(0,z.useMemo)(()=>n(e),[e]);return(0,z.useMemo)(()=>{if(!r?.length)return{};let e=s({},t);for(let{path:t,field:n}of r)e=mt(e,t,e=>(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(pt,{content:e}),children:(0,B.jsx)(ht,{content:e,field:n})},t.join(`.`)));return e},[r,t,e])}u();var _t=e=>(0,B.jsx)(yt,s({},e)),vt=({config:e,item:t,metadata:n})=>{let r=e.components[t.type],i=dt(e,t,t=>(0,B.jsx)(_t,c(s({},t),{config:e,metadata:n}))),a=gt(r.fields,i);return(0,B.jsx)(r.render,c(s(s({},i),a),{puck:c(s({},i.puck),{metadata:n||{}})}))},yt=(0,z.forwardRef)(function({className:e,style:t,content:n,config:r,metadata:i,as:a},o){return(0,B.jsx)(a??`div`,{className:e,style:t,ref:o,children:n.map(e=>r.components[e.type]?(0,B.jsx)(vt,{config:r,item:e,metadata:i},e.props.id):null)})}),bt=e=>Symbol.iterator in e,xt=e=>`entries`in e,St=(e,t)=>{let n=e instanceof Map?e:new Map(e.entries()),r=t instanceof Map?t:new Map(t.entries());if(n.size!==r.size)return!1;for(let[e,t]of n)if(!r.has(e)||!Object.is(t,r.get(e)))return!1;return!0},Ct=(e,t)=>{let n=e[Symbol.iterator](),r=t[Symbol.iterator](),i=n.next(),a=r.next();for(;!i.done&&!a.done;){if(!Object.is(i.value,a.value))return!1;i=n.next(),a=r.next()}return!!i.done&&!!a.done};function wt(e,t){return Object.is(e,t)?!0:typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)?!1:bt(e)&&bt(t)?xt(e)&&xt(t)?St(e,t):Ct(e,t):St({entries:()=>Object.entries(e)},{entries:()=>Object.entries(t)})}function Tt(e){let t=z.useRef(void 0);return n=>{let r=e(n);return wt(t.current,r)?t.current:t.current=r}}var Et=Symbol.for(`preact-signals`);function Dt(){if(At>1)At--;else{var e,t=!1;for((function(){var e=Pt;for(Pt=void 0;e!==void 0;){var t=e.S;if(t.v===e.v)for(var n=t.t;n!==void 0;n=n.x)n.i===e.i&&(n.i=t.i);e=e.o}})();kt!==void 0;){var n=kt;for(kt=void 0,jt++;n!==void 0;){var r=n.u;if(n.u=void 0,n.f&=-3,!(8&n.f)&&zt(n))try{n.c()}catch(n){t||=(e=n,!0)}n=r}}if(jt=0,At--,t)throw e}}function V(e){if(At>0)return e();Nt=++Mt,At++;try{return e()}finally{Dt()}}var Ot,H=void 0;function U(e){var t=H,n=Ot;H=void 0,Ot=void 0;try{return e()}finally{H=t,Ot=n}}var kt=void 0,At=0,jt=0,Mt=0,Nt=0,Pt=void 0,Ft=0;function It(e){if(H!==void 0){var t=e.n;if(t===void 0||t.t!==H)return t={i:0,S:e,p:H.s,n:void 0,t:H,e:void 0,x:void 0,r:t},H.s!==void 0&&(H.s.n=t),H.s=t,e.n=t,32&H.f&&e.S(t),t;if(t.i===-1)return t.i=0,t.n!==void 0&&(t.n.p=t.p,t.p!==void 0&&(t.p.n=t.n),t.p=H.s,t.n=void 0,H.s.n=t,H.s=t),t}}function Lt(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=t?.watched,this.Z=t?.unwatched,this.name=t?.name}Lt.prototype.brand=Et,Lt.prototype.h=function(){return!0},Lt.prototype.S=function(e){var t=this,n=this.t;n!==e&&e.e===void 0&&(e.x=n,this.t=e,n===void 0?U(function(){var e;(e=t.W)==null||e.call(t)}):n.e=e)},Lt.prototype.U=function(e){var t=this;if(this.t!==void 0){var n=e.e,r=e.x;n!==void 0&&(n.x=r,e.e=void 0),r!==void 0&&(r.e=n,e.x=void 0),e===this.t&&(this.t=r,r===void 0&&U(function(){var e;(e=t.Z)==null||e.call(t)}))}},Lt.prototype.subscribe=function(e){var t=this;return Jt(function(){var n=t.value;U(function(){return e(n)})},{name:`sub`})},Lt.prototype.valueOf=function(){return this.value},Lt.prototype.toString=function(){return this.value+``},Lt.prototype.toJSON=function(){return this.value},Lt.prototype.peek=function(){var e=this;return U(function(){return e.value})},Object.defineProperty(Lt.prototype,"value",{get:function(){var e=It(this);return e!==void 0&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(jt>100)throw Error(`Cycle detected`);(function(e){At!==0&&jt===0&&e.l!==Nt&&(e.l=Nt,Pt={S:e,v:e.v,i:e.i,o:Pt})})(this),this.v=e,this.i++,Ft++,At++;try{for(var t=this.t;t!==void 0;t=t.x)t.t.N()}finally{Dt()}}}});function Rt(e,t){return new Lt(e,t)}function zt(e){for(var t=e.s;t!==void 0;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function Bt(e){for(var t=e.s;t!==void 0;t=t.n){var n=t.S.n;if(n!==void 0&&(t.r=n),t.S.n=t,t.i=-1,t.n===void 0){e.s=t;break}}}function Vt(e){for(var t=e.s,n=void 0;t!==void 0;){var r=t.p;t.i===-1?(t.S.U(t),r!==void 0&&(r.n=t.n),t.n!==void 0&&(t.n.p=r)):n=t,t.S.n=t.r,t.r!==void 0&&(t.r=void 0),t=r}e.s=n}function Ht(e,t){Lt.call(this,void 0,t),this.x=e,this.s=void 0,this.g=Ft-1,this.f=4}Ht.prototype=new Lt,Ht.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===Ft))return!0;if(this.g=Ft,this.f|=1,this.i>0&&!zt(this))return this.f&=-2,!0;var e=H;try{Bt(this),H=this;var t=this.x();(16&this.f||this.v!==t||this.i===0)&&(this.v=t,this.f&=-17,this.i++)}catch(e){this.v=e,this.f|=16,this.i++}return H=e,Vt(this),this.f&=-2,!0},Ht.prototype.S=function(e){if(this.t===void 0){this.f|=36;for(var t=this.s;t!==void 0;t=t.n)t.S.S(t)}Lt.prototype.S.call(this,e)},Ht.prototype.U=function(e){if(this.t!==void 0&&(Lt.prototype.U.call(this,e),this.t===void 0)){this.f&=-33;for(var t=this.s;t!==void 0;t=t.n)t.S.U(t)}},Ht.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;e!==void 0;e=e.x)e.t.N()}},Object.defineProperty(Ht.prototype,"value",{get:function(){if(1&this.f)throw Error(`Cycle detected`);var e=It(this);if(this.h(),e!==void 0&&(e.i=this.i),16&this.f)throw this.v;return this.v}});function Ut(e,t){return new Ht(e,t)}function Wt(e){var t=e.m;if(e.m=void 0,typeof t==`function`){At++;var n=H;H=void 0;try{t()}catch(t){throw e.f&=-2,e.f|=8,Gt(e),t}finally{H=n,Dt()}}}function Gt(e){for(var t=e.s;t!==void 0;t=t.n)t.S.U(t);e.x=void 0,e.s=void 0,Wt(e)}function Kt(e){if(H!==this)throw Error(`Out-of-order effect`);Vt(this),H=e,this.f&=-2,8&this.f&&Gt(this),Dt()}function qt(e,t){this.x=e,this.m=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=t?.name,Ot&&Ot.push(this)}qt.prototype.c=function(){var e=this.S();try{if(8&this.f||this.x===void 0)return;var t=this.x();typeof t==`function`&&(this.m=t)}finally{e()}},qt.prototype.S=function(){if(1&this.f)throw Error(`Cycle detected`);this.f|=1,this.f&=-9,Wt(this),Bt(this),At++;var e=H;return H=this,Kt.bind(this,e)},qt.prototype.N=function(){2&this.f||(this.f|=2,this.u=kt,kt=this)},qt.prototype.d=function(){this.f|=8,1&this.f||Gt(this)},qt.prototype.dispose=function(){this.d()};function Jt(e,t){var n=new qt(e,t);try{n.c()}catch(e){throw n.d(),e}var r=n.d.bind(n);return r[Symbol.dispose]=r,r}var Yt=Object.create,Xt=Object.defineProperty,Zt=Object.defineProperties,Qt=Object.getOwnPropertyDescriptor,$t=Object.getOwnPropertyDescriptors,en=Object.getOwnPropertySymbols,tn=Object.prototype.hasOwnProperty,nn=Object.prototype.propertyIsEnumerable,rn=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),an=e=>{throw TypeError(e)},on=(e,t,n)=>t in e?Xt(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,sn=(e,t)=>{for(var n in t||={})tn.call(t,n)&&on(e,n,t[n]);if(en)for(var n of en(t))nn.call(t,n)&&on(e,n,t[n]);return e},cn=(e,t)=>Zt(e,$t(t)),ln=(e,t)=>Xt(e,`name`,{value:t,configurable:!0}),un=e=>[,,,Yt(e?.[rn(`metadata`)]??null)],dn=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],fn=e=>e!==void 0&&typeof e!=`function`?an(`Function expected`):e,pn=(e,t,n,r,i)=>({kind:dn[e],name:t,metadata:r,addInitializer:e=>n._?an(`Already initialized`):i.push(fn(e||null))}),mn=(e,t)=>on(t,rn(`metadata`),e[3]),hn=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},gn=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=dn[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&Qt(d<4?i:{get[n](){return yn(this,a)},set[n](e){return xn(this,a,e)}},n));d?p&&d<4&&ln(a,(d>2?`set `:d>1?`get `:``)+n):ln(i,n);for(var y=r.length-1;y>=0;y--)l=pn(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>vn(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?yn:Sn)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>xn(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?fn(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?an(`Object expected`):(fn(o=s.get)&&(v.get=o),fn(o=s.set)&&(v.set=o),fn(o=s.init)&&g.unshift(o));return d||mn(e,i),v&&Xt(i,n,v),p?d^4?a:v:i},_n=(e,t,n)=>t.has(e)||an(`Cannot `+n),vn=(e,t)=>Object(t)===t?e.has(t):an(`Cannot use the "in" operator on this value`),yn=(e,t,n)=>(_n(e,t,`read from private field`),n?n.call(e):t.get(e)),bn=(e,t,n)=>t.has(e)?an(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),xn=(e,t,n,r)=>(_n(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Sn=(e,t,n)=>(_n(e,t,`access private method`),n);function Cn(e,t){if(t){let n;return Ut(()=>{let r=e();return r&&n&&t(n,r)?n:(n=r,r)})}return Ut(e)}function wn(e,t){if(Object.is(e,t))return!0;if(e===null||t===null)return!1;if(typeof e==`function`&&typeof t==`function`)return e===t;if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}if(Array.isArray(e))return!Array.isArray(t)||e.length!==t.length?!1:!e.some((e,n)=>!wn(e,t[n]));if(typeof e==`object`&&typeof t==`object`){let n=Object.keys(e),r=Object.keys(t);return n.length===r.length&&!n.some(n=>!wn(e[n],t[n]))}return!1}function W({get:e},t){return{init(e){return Rt(e)},get(){return e.call(this).value},set(t){let n=e.call(this);n.peek()!==t&&(n.value=t)}}}function Tn(e,t){let n=new WeakMap;return function(){let t=n.get(this);return t||(t=Cn(e.bind(this)),n.set(this,t)),t.value}}function En(e=!0){return function(t,n){n.addInitializer(function(){let t=n.kind===`field`||n.static?this:Object.getPrototypeOf(this),r=Object.getOwnPropertyDescriptor(t,n.name);r&&Object.defineProperty(t,n.name,cn(sn({},r),{enumerable:e}))})}}function Dn(...e){let t=e.map(e=>Jt(e));return()=>t.forEach(e=>e())}var On,kn,An,jn,Mn,Nn=[W],Pn,Fn,In,Ln,Rn,zn,Bn,Vn,Hn,Un,Wn,Gn,Kn,qn;Mn=[W],jn=[W],An=[En()],kn=[En()],On=[En()];var Jn=class{constructor(e,t=Object.is){this.defaultValue=e,this.equals=t,hn(Pn,5,this),bn(this,zn),bn(this,Fn,hn(Pn,8,this)),hn(Pn,11,this),bn(this,Bn,hn(Pn,12,this)),hn(Pn,15,this),bn(this,Wn,hn(Pn,16,this)),hn(Pn,19,this),this.reset=this.reset.bind(this),this.reset()}get current(){return yn(this,zn,Kn)}get initial(){return yn(this,zn,Ln)}get previous(){return yn(this,zn,Hn)}set current(e){let t=U(()=>yn(this,zn,Kn));e&&t&&this.equals(t,e)||V(()=>{yn(this,zn,Ln)||xn(this,zn,e,Rn),xn(this,zn,t,Un),xn(this,zn,e,qn)})}reset(e=this.defaultValue){V(()=>{xn(this,zn,void 0,Un),xn(this,zn,e,Rn),xn(this,zn,e,qn)})}};Pn=un(null),Fn=new WeakMap,zn=new WeakSet,Bn=new WeakMap,Wn=new WeakMap,In=gn(Pn,20,`#initial`,Nn,zn,Fn),Ln=In.get,Rn=In.set,Vn=gn(Pn,20,`#previous`,Mn,zn,Bn),Hn=Vn.get,Un=Vn.set,Gn=gn(Pn,20,`#current`,jn,zn,Wn),Kn=Gn.get,qn=Gn.set,gn(Pn,2,`current`,An,Jn),gn(Pn,2,`initial`,kn,Jn),gn(Pn,2,`previous`,On,Jn),mn(Pn,Jn);function Yn(e){return U(()=>{let t={};for(let n in e)t[n]=e[n];return t})}var Xn,Zn=class{constructor(){bn(this,Xn,new WeakMap)}get(e,t){return e?yn(this,Xn).get(e)?.get(t):void 0}set(e,t,n){if(e)return yn(this,Xn).has(e)||yn(this,Xn).set(e,new Map),yn(this,Xn).get(e)?.set(t,n)}clear(e){return e?yn(this,Xn).get(e)?.clear():void 0}};Xn=new WeakMap;var Qn=Object.create,$n=Object.defineProperty,er=Object.getOwnPropertyDescriptor,tr=Object.getOwnPropertySymbols,nr=Object.prototype.hasOwnProperty,rr=Object.prototype.propertyIsEnumerable,ir=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),ar=e=>{throw TypeError(e)},or=Math.pow,sr=(e,t,n)=>t in e?$n(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,cr=(e,t)=>{for(var n in t||={})nr.call(t,n)&&sr(e,n,t[n]);if(tr)for(var n of tr(t))rr.call(t,n)&&sr(e,n,t[n]);return e},lr=(e,t)=>$n(e,`name`,{value:t,configurable:!0}),ur=e=>[,,,Qn(e?.[ir(`metadata`)]??null)],dr=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],fr=e=>e!==void 0&&typeof e!=`function`?ar(`Function expected`):e,pr=(e,t,n,r,i)=>({kind:dr[e],name:t,metadata:r,addInitializer:e=>n._?ar(`Already initialized`):i.push(fr(e||null))}),mr=(e,t)=>sr(t,ir(`metadata`),e[3]),hr=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},gr=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=dr[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&er(d<4?i:{get[n](){return yr(this,a)},set[n](e){return xr(this,a,e)}},n));d?p&&d<4&&lr(a,(d>2?`set `:d>1?`get `:``)+n):lr(i,n);for(var y=r.length-1;y>=0;y--)l=pr(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>vr(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?yr:Sr)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>xr(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?fr(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?ar(`Object expected`):(fr(o=s.get)&&(v.get=o),fr(o=s.set)&&(v.set=o),fr(o=s.init)&&g.unshift(o));return d||mr(e,i),v&&$n(i,n,v),p?d^4?a:v:i},_r=(e,t,n)=>t.has(e)||ar(`Cannot `+n),vr=(e,t)=>Object(t)===t?e.has(t):ar(`Cannot use the "in" operator on this value`),yr=(e,t,n)=>(_r(e,t,`read from private field`),n?n.call(e):t.get(e)),br=(e,t,n)=>t.has(e)?ar(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),xr=(e,t,n,r)=>(_r(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Sr=(e,t,n)=>(_r(e,t,`access private method`),n),Cr=class e{constructor(e,t){this.x=e,this.y=t}static delta(t,n){return new e(t.x-n.x,t.y-n.y)}static distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}static equals(e,t){return e.x===t.x&&e.y===t.y}static from({x:t,y:n}){return new e(t,n)}},wr=class e{constructor(e,t,n,r){this.left=e,this.top=t,this.width=n,this.height=r,this.scale={x:1,y:1}}get inverseScale(){return{x:1/this.scale.x,y:1/this.scale.y}}translate(t,n){let{top:r,left:i,width:a,height:o,scale:s}=this,c=new e(i+t,r+n,a,o);return c.scale=cr({},s),c}get boundingRectangle(){let{width:e,height:t,left:n,top:r,right:i,bottom:a}=this;return{width:e,height:t,left:n,top:r,right:i,bottom:a}}get center(){let{left:e,top:t,right:n,bottom:r}=this;return new Cr((e+n)/2,(t+r)/2)}get area(){let{width:e,height:t}=this;return e*t}equals(t){if(!(t instanceof e))return!1;let{left:n,top:r,width:i,height:a}=this;return n===t.left&&r===t.top&&i===t.width&&a===t.height}containsPoint(e){let{top:t,left:n,bottom:r,right:i}=this;return t<=e.y&&e.y<=r&&n<=e.x&&e.x<=i}intersectionArea(t){return t instanceof e?Tr(this,t):0}intersectionRatio(e){let{area:t}=this,n=this.intersectionArea(e);return n/(e.area+t-n)}get bottom(){let{top:e,height:t}=this;return e+t}get right(){let{left:e,width:t}=this;return e+t}get aspectRatio(){let{width:e,height:t}=this;return e/t}get corners(){return[{x:this.left,y:this.top},{x:this.right,y:this.top},{x:this.left,y:this.bottom},{x:this.right,y:this.bottom}]}static from({top:t,left:n,width:r,height:i}){return new e(n,t,r,i)}static delta(e,t,n={x:`center`,y:`center`}){let r=(e,t)=>{let r=n[t],i=t===`x`?e.left:e.top,a=t===`x`?e.width:e.height;return r==`start`?i:r==`end`?i+a:i+a/2};return Cr.delta({x:r(e,`x`),y:r(e,`y`)},{x:r(t,`x`),y:r(t,`y`)})}static intersectionRatio(t,n){return e.from(t).intersectionRatio(e.from(n))}};function Tr(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),i=Math.min(t.left+t.width,e.left+e.width),a=Math.min(t.top+t.height,e.top+e.height),o=i-r,s=a-n;return r<i&&n<a?o*s:0}var Er,Dr,Or,kr,Ar,jr=class extends (Or=Jn,Dr=[Tn],Er=[Tn],Or){constructor(e){let t=Cr.from(e);super(t,(e,t)=>Cr.equals(e,t)),hr(Ar,5,this),br(this,kr,0),this.velocity={x:0,y:0}}get delta(){return Cr.delta(this.current,this.initial)}get direction(){let{current:e,previous:t}=this;if(!t)return null;let n={x:e.x-t.x,y:e.y-t.y};return!n.x&&!n.y?null:Math.abs(n.x)>Math.abs(n.y)?n.x>0?`right`:`left`:n.y>0?`down`:`up`}get current(){return super.current}set current(e){let{current:t}=this,n=Cr.from(e),r={x:n.x-t.x,y:n.y-t.y},i=Date.now(),a=i-yr(this,kr),o=e=>Math.round(e/a*100);V(()=>{xr(this,kr,i),this.velocity={x:o(r.x),y:o(r.y)},super.current=n})}reset(e=this.defaultValue){super.reset(Cr.from(e)),this.velocity={x:0,y:0}}};Ar=ur(Or),kr=new WeakMap,gr(Ar,2,`delta`,Dr,jr),gr(Ar,2,`direction`,Er,jr),mr(Ar,jr);function Mr({x:e,y:t},n){let r=Math.abs(e),i=Math.abs(t);return typeof n==`number`?Math.sqrt(or(r,2)+or(i,2))>n:`x`in n&&`y`in n?r>n.x&&i>n.y:`x`in n?r>n.x:`y`in n&&i>n.y}var Nr=(e=>(e.Horizontal=`x`,e.Vertical=`y`,e))(Nr||{}),Pr=Object.values(Nr),Fr=Object.create,Ir=Object.defineProperty,Lr=Object.defineProperties,Rr=Object.getOwnPropertyDescriptor,zr=Object.getOwnPropertyDescriptors,Br=Object.getOwnPropertySymbols,Vr=Object.prototype.hasOwnProperty,Hr=Object.prototype.propertyIsEnumerable,Ur=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),Wr=e=>{throw TypeError(e)},Gr=(e,t,n)=>t in e?Ir(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Kr=(e,t)=>{for(var n in t||={})Vr.call(t,n)&&Gr(e,n,t[n]);if(Br)for(var n of Br(t))Hr.call(t,n)&&Gr(e,n,t[n]);return e},qr=(e,t)=>Lr(e,zr(t)),Jr=(e,t)=>Ir(e,`name`,{value:t,configurable:!0}),Yr=(e,t)=>{var n={};for(var r in e)Vr.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&Br)for(var r of Br(e))t.indexOf(r)<0&&Hr.call(e,r)&&(n[r]=e[r]);return n},Xr=e=>[,,,Fr(e?.[Ur(`metadata`)]??null)],Zr=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Qr=e=>e!==void 0&&typeof e!=`function`?Wr(`Function expected`):e,$r=(e,t,n,r,i)=>({kind:Zr[e],name:t,metadata:r,addInitializer:e=>n._?Wr(`Already initialized`):i.push(Qr(e||null))}),ei=(e,t)=>Gr(t,Ur(`metadata`),e[3]),G=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},K=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=Zr[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&Rr(d<4?i:{get[n](){return q(this,a)},set[n](e){return ri(this,a,e)}},n));d?p&&d<4&&Jr(a,(d>2?`set `:d>1?`get `:``)+n):Jr(i,n);for(var y=r.length-1;y>=0;y--)l=$r(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>ni(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?q:ii)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>ri(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?Qr(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?Wr(`Object expected`):(Qr(o=s.get)&&(v.get=o),Qr(o=s.set)&&(v.set=o),Qr(o=s.init)&&g.unshift(o));return d||ei(e,i),v&&Ir(i,n,v),p?d^4?a:v:i},ti=(e,t,n)=>t.has(e)||Wr(`Cannot `+n),ni=(e,t)=>Object(t)===t?e.has(t):Wr(`Cannot use the "in" operator on this value`),q=(e,t,n)=>(ti(e,t,`read from private field`),n?n.call(e):t.get(e)),J=(e,t,n)=>t.has(e)?Wr(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),ri=(e,t,n,r)=>(ti(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ii=(e,t,n)=>(ti(e,t,`access private method`),n);function ai(e,t){return{plugin:e,options:t}}function oi(e){return t=>ai(e,t)}function si(e){return typeof e==`function`?{plugin:e,options:void 0}:e}var ci=[W],li,ui,di,fi=class{constructor(e,t){this.manager=e,this.options=t,J(this,ui,G(li,8,this,!1)),G(li,11,this),J(this,di,new Set)}enable(){this.disabled=!1}disable(){this.disabled=!0}isDisabled(){return U(()=>this.disabled)}configure(e){this.options=e}registerEffect(e){let t=Jt(e.bind(this));return q(this,di).add(t),t}destroy(){q(this,di).forEach(e=>e())}static configure(e){return ai(this,e)}};li=Xr(null),ui=new WeakMap,di=new WeakMap,K(li,4,`disabled`,ci,fi,ui),ei(li,fi);var pi=class extends fi{},mi,hi=class{constructor(e){this.manager=e,this.instances=new Map,J(this,mi,[])}get values(){return Array.from(this.instances.values())}set values(e){let t=e.map(si).reduce((e,t)=>{let n=e.find(({plugin:e})=>e===t.plugin);return n?(n.options=t.options,e):[...e,t]},[]),n=t.map(({plugin:e})=>e);for(let e of q(this,mi))if(!n.includes(e)){if(e.prototype instanceof pi)continue;this.unregister(e)}for(let{plugin:e,options:n}of t)this.register(e,n);ri(this,mi,n)}get(e){return this.instances.get(e)}register(e,t){let n=this.instances.get(e);if(n)return n.options!==t&&(n.options=t),n;let r=new e(this.manager,t);return this.instances.set(e,r),r}unregister(e){let t=this.instances.get(e);t&&(t.destroy(),this.instances.delete(e))}destroy(){for(let e of this.instances.values())e.destroy();this.instances.clear()}};mi=new WeakMap;function gi(e,t){return e.priority===t.priority?e.type===t.type?t.value-e.value:t.type-e.type:t.priority-e.priority}var _i=[],vi,yi,bi=class extends fi{constructor(e){super(e),J(this,vi),J(this,yi),this.computeCollisions=this.computeCollisions.bind(this),ri(this,yi,Rt(_i)),this.destroy=Dn(()=>{let e=this.computeCollisions(),t=U(()=>this.manager.dragOperation.position.current);if(e!==_i){let e=q(this,vi);if(ri(this,vi,t),e&&t.x==e.x&&t.y==e.y)return}else ri(this,vi,void 0);q(this,yi).value=e},()=>{let{dragOperation:e}=this.manager;e.status.initialized&&this.forceUpdate()})}forceUpdate(e=!0){U(()=>{e?q(this,yi).value=this.computeCollisions():ri(this,vi,void 0)})}computeCollisions(e,t){let{registry:n,dragOperation:r}=this.manager,{source:i,shape:a,status:o}=r;if(!o.initialized||!a)return _i;let s=[],c=[];for(let a of e??n.droppables){if(a.disabled||i&&!a.accepts(i))continue;let e=t??a.collisionDetector;if(!e)continue;c.push(a),a.shape;let n=U(()=>e({droppable:a,dragOperation:r}));n&&(a.collisionPriority!=null&&(n.priority=a.collisionPriority),s.push(n))}return c.length===0?_i:(s.sort(gi),s)}get collisions(){return q(this,yi).value}};vi=new WeakMap,yi=new WeakMap;var xi,Si,Ci=[W],wi,Ti,Ei,Di,Oi,ki,Ai;Si=[W],xi=[W];var ji=class e{constructor(e,t){J(this,Di,G(Ei,8,this)),G(Ei,11,this),J(this,Oi),J(this,ki,G(Ei,12,this)),G(Ei,15,this),J(this,Ai,G(Ei,16,this)),G(Ei,19,this);let{effects:n,id:r,data:i={},disabled:a=!1,register:o=!0}=e,s=r;ri(this,Oi,Rt(r)),this.manager=t,this.data=i,this.disabled=a,this.effects=()=>[()=>{let{id:e,manager:t}=this;if(e!==s)return s=e,t?.registry.register(this),()=>t?.registry.unregister(this)},...n?.()??[]],this.register=this.register.bind(this),this.unregister=this.unregister.bind(this),this.destroy=this.destroy.bind(this),t&&o&&queueMicrotask(this.register)}get id(){let t=q(this,Oi).value;return e.pendingIdChanges?.get(this)??t}set id(t){t!==(e.pendingIdChanges?.get(this)??q(this,Oi).peek())&&(e.pendingIdChanges||(e.pendingIdChanges=new Map,queueMicrotask(()=>{var t;return ii(t=e,wi,Ti).call(t)})),e.pendingIdChanges.set(this,t))}register(){return this.manager?.registry.register(this)}unregister(){var e;(e=this.manager)==null||e.registry.unregister(this)}destroy(){var e;(e=this.manager)==null||e.registry.unregister(this)}};Ei=Xr(null),wi=new WeakSet,Ti=function(){let e=ji.pendingIdChanges;ji.pendingIdChanges=null,e&&V(()=>{for(let[t,n]of e)q(t,Oi).value=n})},Di=new WeakMap,Oi=new WeakMap,ki=new WeakMap,Ai=new WeakMap,K(Ei,4,`manager`,Ci,ji,Di),K(Ei,4,`data`,Si,ji,ki),K(Ei,4,`disabled`,xi,ji,Ai),J(ji,wi),ei(Ei,ji),ji.pendingIdChanges=null;var Mi=ji,Ni=class{constructor(){this.map=Rt(new Map),this.cleanupFunctions=new WeakMap,this.register=(e,t)=>{let n=this.map.peek(),r=n.get(e),i=()=>this.unregister(e,t);if(r===t)return i;r&&r.id===e&&(this.cleanupFunctions.get(r)?.(),this.cleanupFunctions.delete(r));let a=new Map(n);for(let[r,i]of n)if(i===t&&r!==e){a.delete(r);break}a.set(e,t),this.map.value=a;let o=Dn(...t.effects());return this.cleanupFunctions.set(t,o),i},this.unregister=(e,t)=>{let n=this.map.peek();if(n.get(e)!==t)return;this.cleanupFunctions.get(t)?.(),this.cleanupFunctions.delete(t);let r=new Map(n);r.delete(e),this.map.value=r}}[Symbol.iterator](){return this.map.peek().values()}get value(){return this.map.value.values()}has(e){return this.map.value.has(e)}get(e){return this.map.value.get(e)}destroy(){for(let e of this)this.cleanupFunctions.get(e)?.(),e.destroy();this.map.value=new Map}},Pi,Fi,Ii,Li,Ri,zi,Bi,Vi,Hi,Ui,Wi,Gi=class extends (Bi=Mi,zi=[W],Ri=[W],Li=[W],Ii=[Tn],Fi=[Tn],Pi=[Tn],Bi){constructor(e,t){var n=e,{modifiers:r,type:i,sensors:a,plugins:o,effects:s}=n,c=Yr(n,[`modifiers`,`type`,`sensors`,`plugins`,`effects`]);super(qr(Kr({},c),{effects:()=>[...s?.()??[],()=>{let{manager:e,plugins:t}=this;if(e&&t)for(let n of t){let{plugin:t}=si(n);e.registry.plugins.register(t)}}]}),t),G(Vi,5,this),J(this,Hi,G(Vi,8,this)),G(Vi,11,this),J(this,Ui,G(Vi,12,this)),G(Vi,15,this),J(this,Wi,G(Vi,16,this,this.isDragSource?`dragging`:`idle`)),G(Vi,19,this),this.type=i,this.sensors=a,this.modifiers=r,this.alignment=c.alignment,this.plugins=o}pluginConfig(e){if(this.plugins)for(let t of this.plugins){let n=si(t);if(n.plugin===e)return n.options}}get isDropping(){return this.status===`dropping`&&this.isDragSource}get isDragging(){return this.status===`dragging`&&this.isDragSource}get isDragSource(){return this.manager?.dragOperation.source?.id===this.id}};Vi=Xr(Bi),Hi=new WeakMap,Ui=new WeakMap,Wi=new WeakMap,K(Vi,4,`type`,zi,Gi,Hi),K(Vi,4,`modifiers`,Ri,Gi,Ui),K(Vi,4,`status`,Li,Gi,Wi),K(Vi,2,`isDropping`,Ii,Gi),K(Vi,2,`isDragging`,Fi,Gi),K(Vi,2,`isDragSource`,Pi,Gi),ei(Vi,Gi);var Ki,qi,Ji,Yi,Xi,Zi,Qi,$i,ea,ta,na,ra,ia,aa=class extends (Qi=Mi,Zi=[W],Xi=[W],Yi=[W],Ji=[W],qi=[W],Ki=[Tn],Qi){constructor(e,t){var n=e,{accept:r,collisionDetector:i,collisionPriority:a,type:o}=n,s=Yr(n,[`accept`,`collisionDetector`,`collisionPriority`,`type`]);super(s,t),G($i,5,this),J(this,ea,G($i,8,this)),G($i,11,this),J(this,ta,G($i,12,this)),G($i,15,this),J(this,na,G($i,16,this)),G($i,19,this),J(this,ra,G($i,20,this)),G($i,23,this),J(this,ia,G($i,24,this)),G($i,27,this),this.accept=r,this.collisionDetector=i,this.collisionPriority=a,this.type=o}accepts(e){let{accept:t}=this;return t?typeof t==`function`?t(e):e.type?Array.isArray(t)?t.includes(e.type):e.type===t:!1:!0}get isDropTarget(){return this.manager?.dragOperation.target?.id===this.id}};$i=Xr(Qi),ea=new WeakMap,ta=new WeakMap,na=new WeakMap,ra=new WeakMap,ia=new WeakMap,K($i,4,`accept`,Zi,aa,ea),K($i,4,`type`,Xi,aa,ta),K($i,4,`collisionDetector`,Yi,aa,na),K($i,4,`collisionPriority`,Ji,aa,ra),K($i,4,`shape`,qi,aa,ia),K($i,2,`isDropTarget`,Ki,aa),ei($i,aa);var oa=class{constructor(){this.registry=new Map}addEventListener(e,t){let{registry:n}=this,r=new Set(n.get(e));return r.add(t),n.set(e,r),()=>this.removeEventListener(e,t)}removeEventListener(e,t){let{registry:n}=this,r=new Set(n.get(e));r.delete(t),n.set(e,r)}dispatch(e,...t){let{registry:n}=this,r=n.get(e);if(r)for(let e of r)e(...t)}},sa=class extends oa{constructor(e){super(),this.manager=e}dispatch(e,t){let n=[t,this.manager];super.dispatch(e,...n)}};function ca(e,t=!0){let n=!1;return qr(Kr({},e),{cancelable:t,get defaultPrevented(){return n},preventDefault(){t&&(n=!0)}})}var la=class extends pi{constructor(e){super(e);let t=(e,t)=>e.map(({id:e})=>e).join(``)===t.map(({id:e})=>e).join(``),n=[];this.destroy=Dn(()=>{let{dragOperation:t,collisionObserver:r}=e;t.status.initializing&&(n=[],r.enable())},()=>{let{collisionObserver:r,monitor:i}=e,{collisions:a}=r;if(r.isDisabled()||Mi.pendingIdChanges)return;let o=ca({collisions:a});if(i.dispatch(`collision`,o),o.defaultPrevented||t(a,n))return;n=a;let[s]=a;U(()=>{s?.id!==e.dragOperation.target?.id&&(r.disable(),e.actions.setDropTarget(s?.id).then(()=>{r.enable()}))})})}},ua=(e=>(e[e.Lowest=0]=`Lowest`,e[e.Low=1]=`Low`,e[e.Normal=2]=`Normal`,e[e.High=3]=`High`,e[e.Highest=4]=`Highest`,e))(ua||{}),da=(e=>(e[e.Collision=0]=`Collision`,e[e.ShapeIntersection=1]=`ShapeIntersection`,e[e.PointerIntersection=2]=`PointerIntersection`,e))(da||{}),fa,pa,ma,ha,ga,_a,va=[W],ya,ba;_a=[Tn],ga=[Tn],ha=[Tn],ma=[Tn],pa=[Tn],fa=[Tn];var xa=class{constructor(){G(ya,5,this),J(this,ba,G(ya,8,this,`idle`)),G(ya,11,this)}get current(){return this.value}get idle(){return this.value===`idle`}get initializing(){return this.value===`initializing`}get initialized(){let{value:e}=this;return e!==`idle`&&e!==`initialization-pending`}get dragging(){return this.value===`dragging`}get dropped(){return this.value===`dropped`}set(e){this.value=e}};ya=Xr(null),ba=new WeakMap,K(ya,4,`value`,va,xa,ba),K(ya,2,`current`,_a,xa),K(ya,2,`idle`,ga,xa),K(ya,2,`initializing`,ha,xa),K(ya,2,`initialized`,ma,xa),K(ya,2,`dragging`,pa,xa),K(ya,2,`dropped`,fa,xa),ei(ya,xa);var Sa=class{constructor(e){this.manager=e}setDragSource(e){let{dragOperation:t}=this.manager;t.sourceIdentifier=typeof e==`string`||typeof e==`number`?e:e.id}setDropTarget(e){return U(()=>{let{dragOperation:t}=this.manager,n=e??null;if(t.targetIdentifier===n)return Promise.resolve(!1);t.targetIdentifier=n;let r=ca({operation:t.snapshot()});return t.status.dragging&&this.manager.monitor.dispatch(`dragover`,r),this.manager.renderer.rendering.then(()=>r.defaultPrevented)})}start(e){return U(()=>{let{dragOperation:t}=this.manager;if(e.source!=null&&this.setDragSource(e.source),!t.source)throw Error(`Cannot start a drag operation without a drag source`);if(!t.status.idle)throw Error(`Cannot start a drag operation while another is active`);let n=new AbortController,{event:r,coordinates:i}=e;V(()=>{t.status.set(`initialization-pending`),t.shape=null,t.canceled=!1,t.activatorEvent=r??null,t.position.reset(i)});let a=ca({operation:t.snapshot()});return this.manager.monitor.dispatch(`beforedragstart`,a),a.defaultPrevented?(t.reset(),n.abort(),n):(t.status.set(`initializing`),t.controller=n,this.manager.renderer.rendering.then(()=>{if(n.signal.aborted)return;let{status:e}=t;e.current===`initializing`&&V(()=>{t.status.set(`dragging`),this.manager.monitor.dispatch(`dragstart`,{nativeEvent:r,operation:t.snapshot(),cancelable:!1})})}),n)})}move(e){return U(()=>{let{dragOperation:t}=this.manager,{status:n,controller:r}=t;if(!n.dragging||!r||r.signal.aborted)return;let i=ca({nativeEvent:e.event,operation:t.snapshot(),by:e.by,to:e.to},e.cancelable??!0);(e.propagate??!0)&&this.manager.monitor.dispatch(`dragmove`,i),queueMicrotask(()=>{if(i.defaultPrevented)return;let n=e.to??{x:t.position.current.x+(e.by?.x??0),y:t.position.current.y+(e.by?.y??0)};t.position.current=n})})}stop(e={}){return U(()=>{let{dragOperation:t}=this.manager,{controller:n}=t;if(!n||n.signal.aborted)return;let r,i=()=>{let e={resume:()=>{},abort:()=>{}};return r=new Promise((t,n)=>{e.resume=t,e.abort=n}),e};n.abort();let a=()=>{this.manager.renderer.rendering.then(()=>{t.status.set(`dropped`);let e=U(()=>t.source?.status===`dropping`),r=()=>{t.controller===n&&(t.controller=void 0),t.reset()};if(e){let{source:e}=t,n=Jt(()=>{e?.status===`idle`&&(n(),r())})}else this.manager.renderer.rendering.then(r)})};t.canceled=e.canceled??!1,this.manager.monitor.dispatch(`dragend`,{nativeEvent:e.event,operation:t.snapshot(),canceled:e.canceled??!1,suspend:i}),r?r.then(a).catch(()=>t.reset()):a()})}},Ca=class extends fi{constructor(e,t){super(e,t),this.manager=e,this.options=t}},wa=class extends AbortController{constructor(e,t){super(),this.constraints=e,this.onActivate=t,this.activated=!1;for(let t of e??[])t.controller=this}onEvent(e){if(!this.activated){if(this.constraints?.length)for(let t of this.constraints)t.onEvent(e);else this.activate(e)}}activate(e){this.activated||(this.activated=!0,this.onActivate(e))}abort(e){this.activated=!1,super.abort(e)}},Ta,Ea=class{constructor(e){this.options=e,J(this,Ta)}set controller(e){ri(this,Ta,e),e.signal.addEventListener(`abort`,()=>this.abort())}activate(e){var t;(t=q(this,Ta))==null||t.activate(e)}};Ta=new WeakMap;var Da=class extends fi{constructor(e,t){super(e,t),this.manager=e,this.options=t}apply(e){return e.transform}},Oa=class{constructor(e){this.draggables=new Ni,this.droppables=new Ni,this.plugins=new hi(e),this.sensors=new hi(e),this.modifiers=new hi(e)}register(e,t){if(e instanceof Gi)return this.draggables.register(e.id,e);if(e instanceof aa)return this.droppables.register(e.id,e);if(e.prototype instanceof Da)return this.modifiers.register(e,t);if(e.prototype instanceof Ca)return this.sensors.register(e,t);if(e.prototype instanceof fi)return this.plugins.register(e,t);throw Error(`Invalid instance type`)}unregister(e){if(e instanceof Mi)return e instanceof Gi?this.draggables.unregister(e.id,e):e instanceof aa?this.droppables.unregister(e.id,e):()=>{};if(e.prototype instanceof Da)return this.modifiers.unregister(e);if(e.prototype instanceof Ca)return this.sensors.unregister(e);if(e.prototype instanceof fi)return this.plugins.unregister(e);throw Error(`Invalid instance type`)}destroy(){this.draggables.destroy(),this.droppables.destroy(),this.plugins.destroy(),this.sensors.destroy(),this.modifiers.destroy()}},ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La=[Tn],Ra,za,Ba,Y,Va,Ha,Ua,Wa,Ga,Ka;Ia=[W],Fa=[W],Pa=[W],Na=[W],Ma=[W],ja=[Tn],Aa=[Tn],ka=[Tn];var qa=class{constructor(e){G(Y,5,this),J(this,Ra),J(this,za),J(this,Ba,new Jn(void 0,(e,t)=>e&&t?e.equals(t):e===t)),this.status=new xa,J(this,Va,G(Y,8,this,!1)),G(Y,11,this),J(this,Ha,G(Y,12,this,null)),G(Y,15,this),J(this,Ua,G(Y,16,this,null)),G(Y,19,this),J(this,Wa,G(Y,20,this,null)),G(Y,23,this),J(this,Ga,G(Y,24,this,[])),G(Y,27,this),this.position=new jr({x:0,y:0}),J(this,Ka,{x:0,y:0}),ri(this,Ra,e)}get shape(){let{current:e,initial:t,previous:n}=q(this,Ba);return!e||!t?null:{current:e,initial:t,previous:n}}set shape(e){e?q(this,Ba).current=e:q(this,Ba).reset()}get source(){let e=this.sourceIdentifier;if(e==null)return null;let t=q(this,Ra).registry.draggables.get(e);return t&&ri(this,za,t),t??q(this,za)??null}get target(){let e=this.targetIdentifier;return e==null?null:q(this,Ra).registry.droppables.get(e)??null}get transform(){let{x:e,y:t}=this.position.delta,n={x:e,y:t};for(let e of this.modifiers)n=e.apply(qr(Kr({},this.snapshot()),{transform:n}));return ri(this,Ka,n),n}snapshot(){return U(()=>({source:this.source,target:this.target,activatorEvent:this.activatorEvent,transform:q(this,Ka),shape:this.shape?Yn(this.shape):null,position:Yn(this.position),status:Yn(this.status),canceled:this.canceled}))}reset(){V(()=>{this.status.set(`idle`),this.sourceIdentifier=null,this.targetIdentifier=null,q(this,Ba).reset(),this.position.reset({x:0,y:0}),ri(this,Ka,{x:0,y:0}),this.modifiers=[]})}};Y=Xr(null),Ra=new WeakMap,za=new WeakMap,Ba=new WeakMap,Va=new WeakMap,Ha=new WeakMap,Ua=new WeakMap,Wa=new WeakMap,Ga=new WeakMap,Ka=new WeakMap,K(Y,2,`shape`,La,qa),K(Y,4,`canceled`,Ia,qa,Va),K(Y,4,`activatorEvent`,Fa,qa,Ha),K(Y,4,`sourceIdentifier`,Pa,qa,Ua),K(Y,4,`targetIdentifier`,Na,qa,Wa),K(Y,4,`modifiers`,Ma,qa,Ga),K(Y,2,`source`,ja,qa),K(Y,2,`target`,Aa,qa),K(Y,2,`transform`,ka,qa),ei(Y,qa);var Ja={get rendering(){return Promise.resolve()}};function Ya(e,t){return typeof e==`function`?e(t):e??t}var Xa=class{constructor(e){this.destroy=()=>{this.dragOperation.status.idle||this.actions.stop({canceled:!0}),this.dragOperation.modifiers.forEach(e=>e.destroy()),this.registry.destroy(),this.collisionObserver.destroy()};let t=e??{},n=Ya(t.plugins,[]),r=Ya(t.sensors,[]),i=Ya(t.modifiers,[]),a=t.renderer??Ja,o=new sa(this),s=new Oa(this);this.registry=s,this.monitor=o,this.renderer=a,this.actions=new Sa(this),this.dragOperation=new qa(this),this.collisionObserver=new bi(this),this.plugins=[la,...n],this.modifiers=i,this.sensors=r;let{destroy:c}=this,l=Dn(()=>{let e=U(()=>this.dragOperation.modifiers),t=this.modifiers;for(let n of e)t.includes(n)||n.destroy();this.dragOperation.modifiers=(this.dragOperation.source?.modifiers)?.map(e=>{let{plugin:t,options:n}=si(e);return new t(this,n)})??t});this.destroy=()=>{l(),c()}}get plugins(){return this.registry.plugins.values}set plugins(e){this.registry.plugins.values=e}get modifiers(){return this.registry.modifiers.values}set modifiers(e){this.registry.modifiers.values=e}get sensors(){return this.registry.sensors.values}set sensors(e){this.registry.sensors.values=e}},Za=e=>{throw TypeError(e)},Qa=(e,t,n)=>t.has(e)||Za(`Cannot `+n),X=(e,t,n)=>(Qa(e,t,`read from private field`),t.get(e)),$a=(e,t,n)=>t.has(e)?Za(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),eo=(e,t,n,r)=>(Qa(e,t,`write to private field`),t.set(e,n),n),to=(e,t,n)=>(Qa(e,t,`access private method`),n);function no(e){return e?e instanceof KeyframeEffect||`getKeyframes`in e&&typeof e.getKeyframes==`function`:!1}function ro(e,t){let n=e.getAnimations(),r=null;for(let e of n){if(e.playState!==`running`)continue;let{effect:n}=e,i=(no(n)?n.getKeyframes():[]).filter(t);i.length>0&&(r=[i[i.length-1],e])}return r}function io(e){let{width:t,height:n,top:r,left:i,bottom:a,right:o}=e.getBoundingClientRect();return{width:t,height:n,top:r,left:i,bottom:a,right:o}}function ao(e){let t=Object.prototype.toString.call(e);return t===`[object Window]`||t===`[object global]`}function oo(e){return`nodeType`in e}function so(e){return e?ao(e)?e:oo(e)?`defaultView`in e?e.defaultView??window:e.ownerDocument?.defaultView??window:window:window}function co(e){let{Document:t}=so(e);return e instanceof t||`nodeType`in e&&e.nodeType===Node.DOCUMENT_NODE}function lo(e){return!e||ao(e)?!1:e instanceof so(e).HTMLElement||`namespaceURI`in e&&typeof e.namespaceURI==`string`&&e.namespaceURI.endsWith(`html`)}function uo(e){return e instanceof so(e).SVGElement||`namespaceURI`in e&&typeof e.namespaceURI==`string`&&e.namespaceURI.endsWith(`svg`)}function fo(e){return e?ao(e)?e.document:oo(e)?co(e)?e:lo(e)||uo(e)?e.ownerDocument:document:document:document}function po(e){let{documentElement:t}=fo(e),n=so(e).visualViewport,r=n?.width??t.clientWidth,i=n?.height??t.clientHeight,a=n?.offsetTop??0,o=n?.offsetLeft??0;return{top:a,left:o,right:o+r,bottom:a+i,width:r,height:i}}function mo(e,t){if(ho(e)&&e.open===!1)return!1;let{overflow:n,overflowX:r,overflowY:i}=getComputedStyle(e);return n===`visible`&&r===`visible`&&i===`visible`}function ho(e){return e.tagName===`DETAILS`}function go(e,t=e.getBoundingClientRect(),n=0){let r=t,{ownerDocument:i}=e,a=i.defaultView??window,o=e.parentElement;for(;o&&o!==i.documentElement;){if(!mo(o)){let e=o.getBoundingClientRect(),t=n*(e.bottom-e.top),i=n*(e.right-e.left),a=n*(e.bottom-e.top),s=n*(e.right-e.left);r={top:Math.max(r.top,e.top-t),right:Math.min(r.right,e.right+i),bottom:Math.min(r.bottom,e.bottom+a),left:Math.max(r.left,e.left-s),width:0,height:0},r.width=r.right-r.left,r.height=r.bottom-r.top}o=o.parentElement}let s=a.visualViewport,c=s?.offsetTop??0,l=s?.offsetLeft??0,u=s?.width??a.innerWidth,d=s?.height??a.innerHeight,f=n*d,p=n*u;return r={top:Math.max(r.top,c-f),right:Math.min(r.right,l+u+p),bottom:Math.min(r.bottom,c+d+f),left:Math.max(r.left,l-p),width:0,height:0},r.width=r.right-r.left,r.height=r.bottom-r.top,r.width<0&&(r.width=0),r.height<0&&(r.height=0),r}function _o(e){return{x:e.clientX,y:e.clientY}}var vo=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function yo(e=document,t=new Set){if(t.has(e))return[];t.add(e);let n=[e];for(let r of Array.from(e.querySelectorAll(`iframe, frame`)))try{let e=r.contentDocument;e&&!t.has(e)&&n.push(...yo(e,t))}catch{}try{let r=e.defaultView;if(r&&r!==window.top){let i=r.parent;i&&i.document&&i.document!==e&&n.push(...yo(i.document,t))}}catch{}return n}function bo(){return/^((?!chrome|android).)*safari/i.test(navigator.userAgent)}function xo(){let e=bo()?window.visualViewport:null;return{x:e?.offsetLeft??0,y:e?.offsetTop??0}}function So(e){return!e||!oo(e)?!1:e instanceof so(e).ShadowRoot}function Co(e){if(e&&oo(e)){let t=e.getRootNode();if(So(t)||t instanceof Document)return t}return fo(e)}function wo(e){return e.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function To(e){let t=`input, textarea, select, canvas, [contenteditable]`,n=e.cloneNode(!0),r=Array.from(e.querySelectorAll(t));return Array.from(n.querySelectorAll(t)).forEach((e,t)=>{let n=r[t];Eo(e)&&Eo(n)&&(e.type!==`file`&&(e.value=n.value),e.type===`radio`&&e.name&&(e.name=`Cloned__${e.name}`)),Do(e)&&Do(n)&&n.width>0&&n.height>0&&e.getContext(`2d`)?.drawImage(n,0,0)}),n}function Eo(e){return`value`in e}function Do(e){return e.tagName===`CANVAS`}function Oo(e,{x:t,y:n}){let r=e.elementFromPoint(t,n);if(ko(r)){let{contentDocument:e}=r;if(e){let{left:i,top:a}=r.getBoundingClientRect();return Oo(e,{x:t-i,y:n-a})}}return r}function ko(e){return e?.tagName===`IFRAME`}var Ao=new WeakMap;function jo(e){return!!e.closest(`
      input:not([disabled]),
      select:not([disabled]),
      textarea:not([disabled]),
      button:not([disabled]),
      a[href],
      [contenteditable]:not([contenteditable="false"])
    `)}var Mo=class{constructor(){this.entries=new Set,this.clear=()=>{for(let e of this.entries){let[t,{type:n,listener:r,options:i}]=e;t.removeEventListener(n,r,i)}this.entries.clear()}}bind(e,t){let n=Array.isArray(e)?e:[e],r=Array.isArray(t)?t:[t],i=[];for(let e of n)for(let t of r){let{type:n,listener:r,options:a}=t,o=[e,t];e.addEventListener(n,r,a),this.entries.add(o),i.push(o)}let a=this.entries;return function(){for(let e of i){let[t,{type:n,listener:r,options:i}]=e;t.removeEventListener(n,r,i),a.delete(e)}}}};function No(e){let t=e?.ownerDocument.defaultView;if(t&&t.self!==t.parent)return t.frameElement}function Po(e){let t=new Set,n=No(e);for(;n;)t.add(n),n=No(n);return t}function Fo(e,t){let n=setTimeout(e,t);return()=>clearTimeout(n)}function Io(e,t){let n=()=>performance.now(),r,i;return function(...a){let o=this;i?(r?.(),r=Fo(()=>{e.apply(o,a),i=n()},t-(n()-i))):(e.apply(o,a),i=n())}}function Lo(e,t){return e===t?!0:!e||!t?!1:e.top==t.top&&e.left==t.left&&e.right==t.right&&e.bottom==t.bottom}function Ro(e,t=e.getBoundingClientRect()){let{width:n,height:r}=go(e,t);return n>0&&r>0}var zo=vo?ResizeObserver:class{observe(){}unobserve(){}disconnect(){}},Bo,Vo=class extends zo{constructor(e){super(t=>{if(!X(this,Bo)){eo(this,Bo,!0);return}e(t,this)}),$a(this,Bo,!1)}};Bo=new WeakMap;var Ho=Array.from({length:100},(e,t)=>t/100),Uo=75,Wo,Go,Ko,qo,Jo,Yo,Xo,Zo,Qo,$o,es,ts=class{constructor(e,t,n={debug:!1,skipInitial:!1}){this.element=e,this.callback=t,$a(this,Qo),this.disconnect=()=>{var e,t,n;eo(this,Xo,!0),(e=X(this,Ko))==null||e.disconnect(),(t=X(this,qo))==null||t.disconnect(),X(this,Jo).disconnect(),(n=X(this,Yo))==null||n.remove()},$a(this,Wo,!0),$a(this,Go),$a(this,Ko),$a(this,qo),$a(this,Jo),$a(this,Yo),$a(this,Xo,!1),$a(this,Zo,Io(()=>{var e;let{element:t}=this;if((e=X(this,qo))==null||e.disconnect(),X(this,Xo)||!X(this,Wo)||!t.isConnected)return;let n=t.ownerDocument??document,{innerHeight:r,innerWidth:i}=n.defaultView??window,a=t.getBoundingClientRect(),{top:o,left:s,bottom:c,right:l}=go(t,a),u=-Math.floor(o),d=-Math.floor(s),f=`${u}px ${-Math.floor(i-l)}px ${-Math.floor(r-c)}px ${d}px`;this.boundingClientRect=a,eo(this,qo,new IntersectionObserver(e=>{let[n]=e,{intersectionRect:r}=n;(n.intersectionRatio===1?wr.intersectionRatio(r,go(t)):n.intersectionRatio)!==1&&X(this,Zo).call(this)},{threshold:Ho,rootMargin:f,root:n})),X(this,qo).observe(t),to(this,Qo,$o).call(this)},Uo)),this.boundingClientRect=e.getBoundingClientRect(),eo(this,Wo,Ro(e,this.boundingClientRect));let r=!0;this.callback=e=>{r&&(r=!1,n.skipInitial)||t(e)};let i=e.ownerDocument;n?.debug&&(eo(this,Yo,document.createElement(`div`)),X(this,Yo).style.background=`rgba(0,0,0,0.15)`,X(this,Yo).style.position=`fixed`,X(this,Yo).style.pointerEvents=`none`,i.body.appendChild(X(this,Yo))),eo(this,Jo,new IntersectionObserver(t=>{var n,r;let{boundingClientRect:i,isIntersecting:a}=t[t.length-1],{width:o,height:s}=i,c=X(this,Wo);eo(this,Wo,a),(o||s)&&(c&&!a?((n=X(this,qo))==null||n.disconnect(),this.callback(null),(r=X(this,Ko))==null||r.disconnect(),eo(this,Ko,void 0),X(this,Yo)&&(X(this,Yo).style.visibility=`hidden`)):X(this,Zo).call(this),a&&!X(this,Ko)&&(eo(this,Ko,new Vo(X(this,Zo))),X(this,Ko).observe(e)))},{threshold:Ho,root:i})),X(this,Wo)&&!n.skipInitial&&this.callback(this.boundingClientRect),X(this,Jo).observe(e)}};Wo=new WeakMap,Go=new WeakMap,Ko=new WeakMap,qo=new WeakMap,Jo=new WeakMap,Yo=new WeakMap,Xo=new WeakMap,Zo=new WeakMap,Qo=new WeakSet,$o=function(){X(this,Xo)||(to(this,Qo,es).call(this),!Lo(this.boundingClientRect,X(this,Go))&&(this.callback(this.boundingClientRect),eo(this,Go,this.boundingClientRect)))},es=function(){if(X(this,Yo)){let{top:e,left:t,width:n,height:r}=go(this.element);X(this,Yo).style.overflow=`hidden`,X(this,Yo).style.visibility=`visible`,X(this,Yo).style.top=`${Math.floor(e)}px`,X(this,Yo).style.left=`${Math.floor(t)}px`,X(this,Yo).style.width=`${Math.floor(n)}px`,X(this,Yo).style.height=`${Math.floor(r)}px`}};var ns=new WeakMap,rs=new WeakMap;function is(e,t){let n=ns.get(e);return n||={disconnect:new ts(e,t=>{let n=ns.get(e);n&&n.callbacks.forEach(e=>e(t))},{skipInitial:!0}).disconnect,callbacks:new Set},n.callbacks.add(t),ns.set(e,n),()=>{n.callbacks.delete(t),n.callbacks.size===0&&(ns.delete(e),n.disconnect())}}function as(e,t){let n=new Set;for(let r of e){let e=is(r,t);n.add(e)}return()=>n.forEach(e=>e())}function os(e,t){let n=e.ownerDocument;if(!rs.has(n)){let e=new AbortController,t=new Set;document.addEventListener(`scroll`,e=>t.forEach(t=>t(e)),{capture:!0,passive:!0,signal:e.signal}),rs.set(n,{disconnect:()=>e.abort(),listeners:t})}let{listeners:r,disconnect:i}=rs.get(n)??{};return!r||!i?()=>{}:(r.add(t),()=>{r.delete(t),r.size===0&&(i(),rs.delete(n))})}var ss,cs,ls,us,ds=class{constructor(e,t,n){this.callback=t,$a(this,ss),$a(this,cs,!1),$a(this,ls),$a(this,us,Io(e=>{if(!X(this,cs)&&e.target&&`contains`in e.target&&typeof e.target.contains==`function`){for(let t of X(this,ls))if(e.target.contains(t)){this.callback(X(this,ss).boundingClientRect);break}}},Uo));let r=Po(e),i=as(r,t),a=os(e,X(this,us));eo(this,ls,r),eo(this,ss,new ts(e,t,n)),this.disconnect=()=>{X(this,cs)||(eo(this,cs,!0),i(),a(),X(this,ss).disconnect())}}};ss=new WeakMap,cs=new WeakMap,ls=new WeakMap,us=new WeakMap;function fs(e){return`showPopover`in e&&`hidePopover`in e&&typeof e.showPopover==`function`&&typeof e.hidePopover==`function`}function ps(e){try{fs(e)&&e.isConnected&&e.hasAttribute(`popover`)&&!e.matches(`:popover-open`)&&e.showPopover()}catch{}}function ms(e){return!vo||!e?!1:e===fo(e).scrollingElement}function hs(e){let t=so(e),n=ms(e)?po(e):io(e),r=t.visualViewport,i=ms(e)?{height:r?.height??t.innerHeight,width:r?.width??t.innerWidth}:{height:e.clientHeight,width:e.clientWidth},a={current:{x:e.scrollLeft,y:e.scrollTop},max:{x:e.scrollWidth-i.width,y:e.scrollHeight-i.height}};return{rect:n,position:a,isTop:a.current.y<=0,isLeft:a.current.x<=0,isBottom:a.current.y>=a.max.y,isRight:a.current.x>=a.max.x}}function gs(e,t){let{isTop:n,isBottom:r,isLeft:i,isRight:a,position:o}=hs(e),{x:s,y:c}=t??{x:0,y:0},l=!n&&o.current.y+c>0,u=!r&&o.current.y+c<o.max.y,d=!i&&o.current.x+s>0,f=!a&&o.current.x+s<o.max.x;return{top:l,bottom:u,left:d,right:f,x:d||f,y:l||u}}var _s=class{constructor(e){this.scheduler=e,this.pending=!1,this.tasks=new Set,this.resolvers=new Set,this.flush=()=>{let{tasks:e,resolvers:t}=this;this.pending=!1,this.tasks=new Set,this.resolvers=new Set;for(let t of e)t();for(let e of t)e()}}schedule(e){return this.tasks.add(e),this.pending||(this.pending=!0,this.scheduler(this.flush)),new Promise(e=>this.resolvers.add(e))}},vs=new _s(e=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(e):e()}),ys=new _s(e=>setTimeout(e,50)),bs=new Map,xs=bs.clear.bind(bs);function Ss(e,t=!1){if(!t)return Cs(e);let n=bs.get(e);return n||(n=Cs(e),bs.set(e,n),ys.schedule(xs),n)}function Cs(e){return so(e).getComputedStyle(e)}function ws(e,t=Ss(e,!0)){return t.position===`fixed`||t.position===`sticky`}function Ts(e,t=Ss(e,!0)){let n=/(auto|scroll|overlay)/;return[`overflow`,`overflowX`,`overflowY`].some(e=>{let r=t[e];return typeof r==`string`&&n.test(r)})}var Es={excludeElement:!0,escapeShadowDOM:!0};function Ds(e,t=Es){let{limit:n,excludeElement:r,escapeShadowDOM:i}=t,a=new Set;function o(t){if(n!=null&&a.size>=n||!t)return a;if(co(t)&&t.scrollingElement!=null&&!a.has(t.scrollingElement))return a.add(t.scrollingElement),a;if(i&&So(t))return o(t.host);if(!lo(t))return uo(t)?o(t.parentElement):a;if(a.has(t))return a;let s=Ss(t,!0);if(r&&t===e||Ts(t,s)&&a.add(t),ws(t,s)){let{scrollingElement:e}=t.ownerDocument;return e&&a.add(e),a}return o(t.parentNode)}return e?o(e):a}function Os(e,t=window.frameElement){let n={x:0,y:0,scaleX:1,scaleY:1};if(!e)return n;let r=No(e);for(;r;){if(r===t)return n;let e=io(r),{x:i,y:a}=ks(r,e);n.x+=e.left,n.y+=e.top,n.scaleX*=i,n.scaleY*=a,r=No(r)}return n}function ks(e,t=io(e)){let n=Math.round(t.width),r=Math.round(t.height);if(lo(e))return{x:n/e.offsetWidth,y:r/e.offsetHeight};let i=Ss(e,!0);return{x:(parseFloat(i.width)||n)/n,y:(parseFloat(i.height)||r)/r}}function As(e){if(e===`none`)return null;let t=e.split(` `),n=parseFloat(t[0]),r=parseFloat(t[1]);return isNaN(n)&&isNaN(r)?null:{x:isNaN(n)?r:n,y:isNaN(r)?n:r}}function js(e){if(e===`none`)return null;let[t,n,r=`0`]=e.split(` `),i={x:parseFloat(t),y:parseFloat(n),z:parseInt(r,10)};return isNaN(i.x)&&isNaN(i.y)?null:{x:isNaN(i.x)?0:i.x,y:isNaN(i.y)?0:i.y,z:isNaN(i.z)?0:i.z}}function Ms(e){let{scale:t,transform:n,translate:r}=e,i=As(t),a=js(r),o=Ns(n);if(!o&&!i&&!a)return null;let s={x:i?.x??1,y:i?.y??1},c={x:a?.x??0,y:a?.y??0},l={x:o?.x??0,y:o?.y??0,scaleX:o?.scaleX??1,scaleY:o?.scaleY??1};return{x:c.x+l.x,y:c.y+l.y,z:a?.z??0,scaleX:s.x*l.scaleX,scaleY:s.y*l.scaleY}}function Ns(e){if(e.startsWith(`matrix3d(`)){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}if(e.startsWith(`matrix(`)){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}var Ps=(e=>(e[e.Idle=0]=`Idle`,e[e.Forward=1]=`Forward`,e[e.Reverse=-1]=`Reverse`,e))(Ps||{}),Fs={x:.2,y:.2},Is={x:10,y:10};function Ls(e,t,n,r=25,i=Fs,a=Is){let{x:o,y:s}=t,{rect:c,isTop:l,isBottom:u,isLeft:d,isRight:f}=hs(e),p=Os(e),m=Ms(Ss(e,!0)),h=m!==null&&m?.scaleX<0,g=m!==null&&m?.scaleY<0,_=new wr(c.left*p.scaleX+p.x,c.top*p.scaleY+p.y,c.width*p.scaleX,c.height*p.scaleY),v={x:0,y:0},y={x:0,y:0},b={height:_.height*i.y,width:_.width*i.x};return b.height>0&&(!l||g&&!u)&&s<=_.top+b.height&&n?.y!==1&&o>=_.left-a.x&&o<=_.right+a.x?(v.y=g?1:-1,y.y=r*Math.abs((_.top+b.height-s)/b.height)):b.height>0&&(!u||g&&!l)&&s>=_.bottom-b.height&&n?.y!==-1&&o>=_.left-a.x&&o<=_.right+a.x&&(v.y=g?-1:1,y.y=r*Math.abs((_.bottom-b.height-s)/b.height)),b.width>0&&(!f||h&&!d)&&o>=_.right-b.width&&n?.x!==-1&&s>=_.top-a.y&&s<=_.bottom+a.y?(v.x=h?-1:1,y.x=r*Math.abs((_.right-b.width-o)/b.width)):b.width>0&&(!d||h&&!f)&&o<=_.left+b.width&&n?.x!==1&&s>=_.top-a.y&&s<=_.bottom+a.y&&(v.x=h?1:-1,y.x=r*Math.abs((_.left+b.width-o)/b.width)),{direction:v,speed:y}}function Rs(e,{block:t=`nearest`,inline:n=`nearest`}={}){if(!lo(e))return;let r=Ds(e),i=[];for(let a of r){if(!lo(a))continue;let{top:r,left:o}=Bs(e,a),s=r,c=o;for(let e of i)s-=e.scrollTop,c-=e.scrollLeft;if(t!==`none`){let n=s<a.scrollTop;n!==s+e.offsetHeight>a.scrollTop+a.clientHeight&&(a.scrollTop=t===`center`?s-a.clientHeight/2+e.offsetHeight/2:n?s:s+e.offsetHeight-a.clientHeight)}if(n!==`none`){let t=c<a.scrollLeft;t!==c+e.offsetWidth>a.scrollLeft+a.clientWidth&&(a.scrollLeft=n===`center`?c-a.clientWidth/2+e.offsetWidth/2:t?c:c+e.offsetWidth-a.clientWidth)}i.push(a)}}function zs(e){let t=0,n=0,r=e;for(;r;){t+=r.offsetTop,n+=r.offsetLeft;let e=r.offsetParent;if(!lo(e))break;t+=e.clientTop,n+=e.clientLeft,r=e}return{top:t,left:n}}function Bs(e,t){let n=zs(e),r=zs(t);return{top:n.top-r.top-t.clientTop,left:n.left-r.left-t.clientLeft}}function Vs(e,t,n){let{scaleX:r,scaleY:i,x:a,y:o}=t,s=e.left+a+(1-r)*parseFloat(n),c=e.top+o+(1-i)*parseFloat(n.slice(n.indexOf(` `)+1)),l=r?e.width*r:e.width,u=i?e.height*i:e.height;return{width:l,height:u,top:c,right:s+l,bottom:c+u,left:s}}function Hs(e,t,n){let{scaleX:r,scaleY:i,x:a,y:o}=t,s=e.left-a-(1-r)*parseFloat(n),c=e.top-o-(1-i)*parseFloat(n.slice(n.indexOf(` `)+1)),l=r?e.width/r:e.width,u=i?e.height/i:e.height;return{width:l,height:u,top:c,right:s+l,bottom:c+u,left:s}}function Us({element:e,keyframes:t,options:n}){return e.animate(t,n).finished}function Ws(e,t=Ss(e).translate,n=!0){if(n){let t=ro(e,e=>`translate`in e);if(t){let{translate:e=``}=t[0];if(typeof e==`string`){let t=js(e);if(t)return t}}}if(t){let e=js(t);if(e)return e}return{x:0,y:0,z:0}}var Gs=new _s(e=>setTimeout(e,0)),Ks=new Map,qs=Ks.clear.bind(Ks);function Js(e){let t=e.ownerDocument,n=Ks.get(t);if(n)return n;n=t.getAnimations(),Ks.set(t,n),Gs.schedule(qs);let r=n.filter(t=>no(t.effect)&&t.effect.target===e);return Ks.set(e,r),n}function Ys(e,t){let n=Js(e).filter(e=>{if(no(e.effect)){let{target:n}=e.effect;if((n&&t.isValidTarget?.call(t,n))??!0)return e.effect.getKeyframes().some(e=>{for(let n of t.properties)if(e[n])return!0})}}).map(e=>{let{effect:t,currentTime:n}=e,r=t?.getComputedTiming().duration;if(!(e.pending||e.playState===`finished`)&&typeof r==`number`&&typeof n==`number`&&n<r)return e.currentTime=r,()=>{e.currentTime=n}});if(n.length>0)return()=>n.forEach(e=>e?.())}var Xs=class extends wr{constructor(e,t={}){let{frameTransform:n=Os(e),ignoreTransforms:r,getBoundingClientRect:i=io}=t,a=Ys(e,{properties:[`transform`,`translate`,`scale`,`width`,`height`],isValidTarget:t=>(t!==e||bo())&&t.contains(e)}),o=i(e),{top:s,left:c,width:l,height:u}=o,d,f=Ss(e),p=Ms(f),m={x:p?.scaleX??1,y:p?.scaleY??1},h=Zs(e,f);a?.(),p&&(d=Hs(o,p,f.transformOrigin),(r||h)&&(s=d.top,c=d.left,l=d.width,u=d.height));let g={width:d?.width??l,height:d?.height??u};if(h&&!r&&d){let e=Vs(d,h,f.transformOrigin);s=e.top,c=e.left,l=e.width,u=e.height,m.x=h.scaleX,m.y=h.scaleY}n&&(r||(c*=n.scaleX,l*=n.scaleX,s*=n.scaleY,u*=n.scaleY),c+=n.x,s+=n.y),super(c,s,l,u),this.scale=m,this.intrinsicWidth=g.width,this.intrinsicHeight=g.height}};function Zs(e,t){let n=e.getAnimations();if(!n.length)return null;let r,i,a,o=!1;for(let e of n){if(e.playState!==`running`)continue;let t=no(e.effect)?e.effect.getKeyframes():[],n=t[t.length-1];if(!n)continue;let{transform:s,translate:c,scale:l}=n;typeof s==`string`&&s&&(r=s,o=!0),typeof c==`string`&&c&&(i=c,o=!0),typeof l==`string`&&l&&(a=l,o=!0)}return o?Ms({transform:r??t.transform,translate:i??t.translate,scale:a??t.scale}):null}function Qs(e){return`style`in e&&typeof e.style==`object`&&e.style!==null&&`setProperty`in e.style&&`removeProperty`in e.style&&typeof e.style.setProperty==`function`&&typeof e.style.removeProperty==`function`}var $s=class{constructor(e){this.element=e,this.initial=new Map}set(e,t=``){let{element:n}=this;if(Qs(n))for(let[r,i]of Object.entries(e)){let e=`${t}${r}`;this.initial.has(e)||this.initial.set(e,n.style.getPropertyValue(e)),n.style.setProperty(e,typeof i==`string`?i:`${i}px`)}}remove(e,t=``){let{element:n}=this;if(Qs(n))for(let r of e){let e=`${t}${r}`;n.style.removeProperty(e)}}reset(){let{element:e}=this;if(Qs(e)){for(let[t,n]of this.initial)e.style.setProperty(t,n);e.getAttribute(`style`)===``&&e.removeAttribute(`style`)}}};function ec(e){return e?e instanceof so(e).Element||oo(e)&&e.nodeType===Node.ELEMENT_NODE:!1}function tc(e){if(!e)return!1;let{KeyboardEvent:t}=so(e.target);return e instanceof t}function nc(e){if(!e)return!1;let{PointerEvent:t}=so(e.target);return e instanceof t}function rc(e){if(!ec(e))return!1;let{tagName:t}=e;return t===`INPUT`||t===`TEXTAREA`||ic(e)}function ic(e){return e.hasAttribute(`contenteditable`)&&e.getAttribute(`contenteditable`)!==`false`}var ac={};function oc(e){let t=ac[e]==null?0:ac[e]+1;return ac[e]=t,`${e}-${t}`}var sc=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/Cr.distance(t.shape.center,n),type:da.PointerIntersection,priority:ua.High}:null},cc=({dragOperation:e,droppable:t})=>{let{shape:n}=e;if(!t.shape||!n?.current)return null;let r=n.current.intersectionArea(t.shape);if(r){let{position:i}=e,a=Cr.distance(t.shape.center,i.current),o=r/(n.current.area+t.shape.area-r)/a;return{id:t.id,value:o,type:da.ShapeIntersection,priority:ua.Normal}}return null},lc=e=>sc(e)??cc(e),uc=e=>{let{dragOperation:t,droppable:n}=e,{shape:r,position:i}=t;if(!n.shape)return null;let a=r?wr.from(r.current.boundingRectangle).corners:void 0,o=wr.from(n.shape.boundingRectangle).corners.reduce((e,t,n)=>e+Cr.distance(Cr.from(t),a?.[n]??i.current),0)/4;return{id:n.id,value:1/o,type:da.Collision,priority:ua.Normal}},dc=Object.create,fc=Object.defineProperty,pc=Object.defineProperties,mc=Object.getOwnPropertyDescriptor,hc=Object.getOwnPropertyDescriptors,gc=Object.getOwnPropertySymbols,_c=Object.prototype.hasOwnProperty,vc=Object.prototype.propertyIsEnumerable,yc=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),bc=e=>{throw TypeError(e)},xc=(e,t,n)=>t in e?fc(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Sc=(e,t)=>{for(var n in t||={})_c.call(t,n)&&xc(e,n,t[n]);if(gc)for(var n of gc(t))vc.call(t,n)&&xc(e,n,t[n]);return e},Cc=(e,t)=>pc(e,hc(t)),wc=(e,t)=>fc(e,`name`,{value:t,configurable:!0}),Tc=(e,t)=>{var n={};for(var r in e)_c.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&gc)for(var r of gc(e))t.indexOf(r)<0&&vc.call(e,r)&&(n[r]=e[r]);return n},Ec=e=>[,,,dc(e?.[yc(`metadata`)]??null)],Dc=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Oc=e=>e!==void 0&&typeof e!=`function`?bc(`Function expected`):e,kc=(e,t,n,r,i)=>({kind:Dc[e],name:t,metadata:r,addInitializer:e=>n._?bc(`Already initialized`):i.push(Oc(e||null))}),Ac=(e,t)=>xc(t,yc(`metadata`),e[3]),jc=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Mc=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=Dc[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&mc(d<4?i:{get[n](){return Z(this,a)},set[n](e){return Ic(this,a,e)}},n));d?p&&d<4&&wc(a,(d>2?`set `:d>1?`get `:``)+n):wc(i,n);for(var y=r.length-1;y>=0;y--)l=kc(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>Pc(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?Z:Lc)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>Ic(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?Oc(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?bc(`Object expected`):(Oc(o=s.get)&&(v.get=o),Oc(o=s.set)&&(v.set=o),Oc(o=s.init)&&g.unshift(o));return d||Ac(e,i),v&&fc(i,n,v),p?d^4?a:v:i},Nc=(e,t,n)=>t.has(e)||bc(`Cannot `+n),Pc=(e,t)=>Object(t)===t?e.has(t):bc(`Cannot use the "in" operator on this value`),Z=(e,t,n)=>(Nc(e,t,`read from private field`),n?n.call(e):t.get(e)),Fc=(e,t,n)=>t.has(e)?bc(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Ic=(e,t,n,r)=>(Nc(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Lc=(e,t,n)=>(Nc(e,t,`access private method`),n),Rc={role:`button`,roleDescription:`draggable`},zc=`dnd-kit-description`,Bc=`dnd-kit-announcement`,Vc={draggable:`To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel.`},Hc={dragstart({operation:{source:e}}){if(e)return`Picked up draggable item ${e.id}.`},dragover({operation:{source:e,target:t}}){if(e&&e.id!==t?.id)return t?`Draggable item ${e.id} was moved over droppable target ${t.id}.`:`Draggable item ${e.id} is no longer over a droppable target.`},dragend({operation:{source:e,target:t},canceled:n}){if(e)return n?`Dragging was cancelled. Draggable item ${e.id} was dropped.`:t?`Draggable item ${e.id} was dropped over droppable target ${t.id}`:`Draggable item ${e.id} was dropped.`}};function Uc(e){let t=e.tagName.toLowerCase();return[`input`,`select`,`textarea`,`a`,`button`].includes(t)}function Wc(e,t){let n=document.createElement(`div`);return n.id=e,n.style.setProperty(`display`,`none`),n.textContent=t,n}function Gc(e){let t=document.createElement(`div`);return t.id=e,t.setAttribute(`role`,`status`),t.setAttribute(`aria-live`,`polite`),t.setAttribute(`aria-atomic`,`true`),t.style.setProperty(`position`,`fixed`),t.style.setProperty(`width`,`1px`),t.style.setProperty(`height`,`1px`),t.style.setProperty(`margin`,`-1px`),t.style.setProperty(`border`,`0`),t.style.setProperty(`padding`,`0`),t.style.setProperty(`overflow`,`hidden`),t.style.setProperty(`clip`,`rect(0 0 0 0)`),t.style.setProperty(`clip-path`,`inset(100%)`),t.style.setProperty(`white-space`,`nowrap`),t}var Kc=[`dragover`,`dragmove`],qc=class extends fi{constructor(e,t){super(e);let{id:n,idPrefix:{description:r=zc,announcement:i=Bc}={},announcements:a=Hc,screenReaderInstructions:o=Vc,debounce:s=500}=t??{},c=n?`${r}-${n}`:oc(r),l=n?`${i}-${n}`:oc(i),u,d,f,p,m=(e=p)=>{f&&e&&f?.nodeValue!==e&&(f.nodeValue=e)},h=()=>vs.schedule(m),g=Jc(h,s),_=Object.entries(a).map(([e,t])=>this.manager.monitor.addEventListener(e,(n,r)=>{let i=f;if(!i)return;let a=t?.(n,r);a&&i.nodeValue!==a&&(p=a,Kc.includes(e)?g():(h(),g.cancel()))})),v=()=>{let e=[];u?.isConnected||(u=Wc(c,o.draggable),e.push(u)),d?.isConnected||(d=Gc(l),f=document.createTextNode(``),d.appendChild(f),e.push(d)),e.length>0&&document.body.append(...e)},y=new Set;function b(){for(let e of y)e()}this.registerEffect(()=>{y.clear();for(let e of this.manager.registry.draggables.value){let t=e.handle??e.element;if(t){(!u||!d)&&y.add(v),(!Uc(t)||bo())&&!t.hasAttribute(`tabindex`)&&y.add(()=>t.setAttribute(`tabindex`,`0`)),!t.hasAttribute(`role`)&&t.tagName.toLowerCase()!==`button`&&y.add(()=>t.setAttribute(`role`,Rc.role)),t.hasAttribute(`aria-roledescription`)||y.add(()=>t.setAttribute(`aria-roledescription`,Rc.roleDescription)),t.hasAttribute(`aria-describedby`)||y.add(()=>t.setAttribute(`aria-describedby`,c));for(let n of[`aria-pressed`,`aria-grabbed`]){let r=String(e.isDragging);t.getAttribute(n)!==r&&y.add(()=>t.setAttribute(n,r))}let n=String(e.disabled);t.getAttribute(`aria-disabled`)!==n&&y.add(()=>t.setAttribute(`aria-disabled`,n))}}y.size>0&&vs.schedule(b)}),this.destroy=()=>{super.destroy(),u?.remove(),d?.remove(),_.forEach(e=>e())}}};function Jc(e,t){let n,r=()=>{clearTimeout(n),n=setTimeout(e,t)};return r.cancel=()=>clearTimeout(n),r}var Yc=new Map,Xc,Zc,Qc,$c,el,tl,nl,rl,il,al,ol,sl,cl,ll=class extends (el=pi,$c=[W],Qc=[Tn],Zc=[Tn],Xc=[Tn],el){constructor(e,t){super(e,t),jc(nl,5,this),Fc(this,il),Fc(this,tl,new Set),Fc(this,rl,jc(nl,8,this,new Set)),jc(nl,11,this),this.registerEffect(Lc(this,il,al))}register(e){return Z(this,tl).add(e),()=>{Z(this,tl).delete(e)}}addRoot(e){return U(()=>{let t=new Set(this.additionalRoots);t.add(e),this.additionalRoots=t}),()=>{U(()=>{let t=new Set(this.additionalRoots);t.delete(e),this.additionalRoots=t})}}get sourceRoot(){let{source:e}=this.manager.dragOperation;return Co(e?.element??null)}get targetRoot(){let{target:e}=this.manager.dragOperation;return Co(e?.element??null)}get roots(){let{status:e}=this.manager.dragOperation;if(e.initializing||e.initialized){let e=[this.sourceRoot,this.targetRoot].filter(e=>e!=null);return new Set([...e,...this.additionalRoots])}return new Set}};nl=Ec(el),tl=new WeakMap,rl=new WeakMap,il=new WeakSet,al=function(){let{roots:e}=this,t=[];for(let n of e)for(let e of Z(this,tl))t.push(Lc(this,il,ol).call(this,n,e));return()=>{for(let e of t)e()}},ol=function(e,t){let n=Yc.get(e);n||(n=new Map,Yc.set(e,n));let r=n.get(t);if(!r){let i=co(e)?Lc(this,il,sl).call(this,e,n,t):Lc(this,il,cl).call(this,e,n,t);if(!i)return()=>{};r=i,n.set(t,r)}r.refCount++;let i=!1;return()=>{i||(i=!0,r.refCount--,r.refCount===0&&r.cleanup())}},sl=function(e,t,n){let r=e.createElement(`style`),{nonce:i}=this.options??{};i&&r.setAttribute(`nonce`,i),r.textContent=n,e.head.prepend(r);let a=new MutationObserver(t=>{for(let n of t)for(let t of Array.from(n.removedNodes))if(t===r){e.head.prepend(r);return}});return a.observe(e.head,{childList:!0}),{refCount:0,cleanup:()=>{a.disconnect(),r.remove(),t.delete(n),t.size===0&&Yc.delete(e)}}},cl=function(e,t,n){`adoptedStyleSheets`in e&&Array.isArray(e.adoptedStyleSheets);let{CSSStyleSheet:r}=e.ownerDocument.defaultView??{};if(!r)return null;let i=new r;return i.replaceSync(n),e.adoptedStyleSheets.push(i),{refCount:0,cleanup:()=>{if(So(e)&&e.host?.isConnected){let t=e.adoptedStyleSheets.indexOf(i);t!==-1&&e.adoptedStyleSheets.splice(t,1)}t.delete(n),t.size===0&&Yc.delete(e)}}},Mc(nl,4,`additionalRoots`,$c,ll,rl),Mc(nl,2,`sourceRoot`,Qc,ll),Mc(nl,2,`targetRoot`,Zc,ll),Mc(nl,2,`roots`,Xc,ll),Ac(nl,ll),ll.configure=oi(ll);var ul=ll,dl=class extends fi{constructor(e,t){super(e,t),this.manager=e;let{cursor:n=`grabbing`}=t??{},r=e.registry.plugins.get(ul)?.register(`* { cursor: ${n} !important; }`);if(r){let e=this.destroy.bind(this);this.destroy=()=>{r(),e()}}}},fl=`data-dnd-`,pl=`${fl}dropping`,ml=`--dnd-`,hl=`${fl}dragging`,gl=`${fl}placeholder`,_l=[hl,gl,`popover`,`aria-pressed`,`aria-grabbing`],vl=[`view-transition-name`],yl=`
  :is(:root,:host) [${hl}] {
    position: fixed !important;
    pointer-events: none !important;
    touch-action: none;
    z-index: calc(infinity);
    will-change: translate;
    top: var(${ml}top, 0px) !important;
    left: var(${ml}left, 0px) !important;
    right: unset !important;
    bottom: unset !important;
    width: var(${ml}width, auto);
    max-width: var(${ml}width, auto);
    height: var(${ml}height, auto);
    max-height: var(${ml}height, auto);
    transform: var(${ml}transform, none) !important;
    transition: var(${ml}transition) !important;
  }

  :is(:root,:host) [${gl}] {
    transition: none;
  }

  :is(:root,:host) [${gl}='hidden'] {
    visibility: hidden;
  }

  [${hl}] * {
    pointer-events: none !important;
  }

  [${hl}]:not([${pl}]) {
    translate: var(${ml}translate) !important;
  }

  [${hl}][style*='${ml}scale'] {
    scale: var(${ml}scale) !important;
    transform-origin: var(${ml}transform-origin) !important;
  }

  @layer dnd-kit {
    :where([${hl}][popover]) {
      overflow: visible;
      background: unset;
      border: unset;
      margin: unset;
      padding: unset;
      color: inherit;

      &:is(input, button) {
        border: revert;
        background: revert;
      }
    }
  }
  [${hl}]::backdrop, [${fl}overlay]:not([${hl}]) {
    display: none;
    visibility: hidden;
  }
`.replace(/\n+/g,` `).replace(/\s+/g,` `).trim();function bl(e,t=`hidden`){return U(()=>{let{element:n,manager:r}=e;if(!n||!r)return;let i=xl(n,r.registry.droppables),a=[],o=To(n),{remove:s}=o;return Sl(i,o,a),Cl(o,t),o.remove=()=>{a.forEach(e=>e()),s.call(o)},o})}function xl(e,t){let n=new Map;for(let r of t)if(r.element&&(e===r.element||e.contains(r.element))){let e=`${fl}${oc(`dom-id`)}`;r.element.setAttribute(e,``),n.set(r,e)}return n}function Sl(e,t,n){for(let[r,i]of e){if(!r.element)continue;let e=`[${i}]`,a=t.matches(e)?t:t.querySelector(e);if(r.element.removeAttribute(i),!a)continue;let o=r.element;r.proxy=a,a.removeAttribute(i),Ao.set(o,a),n.push(()=>{Ao.delete(o),r.proxy=void 0})}}function Cl(e,t=`hidden`){e.setAttribute(`inert`,`true`),e.setAttribute(`tab-index`,`-1`),e.setAttribute(`aria-hidden`,`true`),e.setAttribute(gl,t)}function wl(e,t){return e===t||No(e)===No(t)}function Tl(e){let{target:t}=e;`newState`in e&&e.newState===`closed`&&ec(t)&&t.hasAttribute(`popover`)&&requestAnimationFrame(()=>ps(t))}function El(e){return e.tagName===`TR`}function Dl(e,t,n){let r=new MutationObserver(r=>{let i=!1;for(let n of r){if(n.target!==e){i=!0;continue}if(n.type!==`attributes`)continue;let r=n.attributeName;if(r.startsWith(`aria-`)||_l.includes(r))continue;let a=e.getAttribute(r);if(r===`style`){if(Qs(e)&&Qs(t)){let n=e.style;for(let e of Array.from(t.style))n.getPropertyValue(e)===``&&t.style.removeProperty(e);for(let e of Array.from(n)){if(vl.includes(e)||e.startsWith(ml))continue;let r=n.getPropertyValue(e);t.style.setProperty(e,r)}}}else a===null?t.removeAttribute(r):t.setAttribute(r,a)}i&&n&&t.replaceChildren(...e.cloneNode(!0).childNodes)});return r.observe(e,{attributes:!0,subtree:!0,childList:!0}),r}function Ol(e,t,n){let r=new MutationObserver(r=>{for(let i of r)if(i.addedNodes.length!==0)for(let r of Array.from(i.addedNodes)){if(r.contains(e)&&e.nextElementSibling!==t){e.insertAdjacentElement(`afterend`,t),ps(n);return}if(r.contains(t)&&t.previousElementSibling!==e){t.insertAdjacentElement(`beforebegin`,e),ps(n);return}}e.isConnected&&t.isConnected&&e.nextElementSibling!==t&&(e.insertAdjacentElement(`afterend`,t),ps(n))});return r.observe(e.ownerDocument.body,{childList:!0,subtree:!0}),r}function kl(e){return new ResizeObserver(()=>{var t;let n=new Xs(e.placeholder,{frameTransform:e.frameTransform,ignoreTransforms:!0}),r=e.transformOrigin??{x:1,y:1},i=(e.width-n.width)*r.x+e.delta.x,a=(e.height-n.height)*r.y+e.delta.y,o=xo();if(e.styles.set({width:n.width-e.widthOffset,height:n.height-e.heightOffset,top:e.top+a+o.y,left:e.left+i+o.x},ml),(t=e.getElementMutationObserver())==null||t.takeRecords(),El(e.element)&&El(e.placeholder)){let t=Array.from(e.element.cells),n=Array.from(e.placeholder.cells);e.getSavedCellWidths()||e.setSavedCellWidths(t.map(e=>e.style.width));for(let[e,r]of t.entries()){let t=n[e];r.style.width=`${t.getBoundingClientRect().width}px`}}let s=e.getTranslate()??{x:0,y:0},c=e.left+i+o.x+s.x,l=e.top+a+o.y+s.y,u=n.width-e.widthOffset,d=n.height-e.heightOffset,f=e.frameTransform;e.dragOperation.shape=new wr(c*f.scaleX+f.x,l*f.scaleY+f.y,u*f.scaleX,d*f.scaleY)})}var Al=250,jl=`ease`;function Ml(e){var t;let{animation:n}=e;if(typeof n==`function`){let t=n({source:e.source,element:e.element,feedbackElement:e.feedbackElement,placeholder:e.placeholder,translate:e.translate,moved:e.moved});Promise.resolve(t).then(()=>{e.cleanup(),requestAnimationFrame(e.restoreFocus)});return}let{duration:r=Al,easing:i=jl}=n??{};ps(e.feedbackElement);let[,a]=ro(e.feedbackElement,e=>`translate`in e)??[];a?.pause();let o=e.placeholder??e.element,s={frameTransform:wl(e.feedbackElement,o)?null:void 0},c=new Xs(e.feedbackElement,s),l=js(Ss(e.feedbackElement).translate)??e.translate,u=new Xs(o,s),d=wr.delta(c,u,e.alignment),f={x:l.x-d.x,y:l.y-d.y},p=Math.round(c.intrinsicHeight)===Math.round(u.intrinsicHeight)?{}:{minHeight:[`${c.intrinsicHeight}px`,`${u.intrinsicHeight}px`],maxHeight:[`${c.intrinsicHeight}px`,`${u.intrinsicHeight}px`]},m=Math.round(c.intrinsicWidth)===Math.round(u.intrinsicWidth)?{}:{minWidth:[`${c.intrinsicWidth}px`,`${u.intrinsicWidth}px`],maxWidth:[`${c.intrinsicWidth}px`,`${u.intrinsicWidth}px`]};e.styles.set({transition:e.transition},ml),e.feedbackElement.setAttribute(pl,``),(t=e.getElementMutationObserver())==null||t.takeRecords(),Us({element:e.feedbackElement,keyframes:Cc(Sc(Sc({},p),m),{translate:[`${l.x}px ${l.y}px 0`,`${f.x}px ${f.y}px 0`]}),options:{duration:wo(so(e.feedbackElement))?0:e.moved||e.feedbackElement!==e.element?r:0,easing:i}}).then(()=>{e.feedbackElement.removeAttribute(pl),a?.finish(),e.cleanup(),requestAnimationFrame(e.restoreFocus)})}var Nl,Pl,Fl,Il,Ll,Rl,zl,Bl=class extends (Pl=fi,Nl=[W],Pl){constructor(e,t){super(e,t),Fc(this,Ll),Fc(this,Il,jc(Fl,8,this)),jc(Fl,11,this),this.state={initial:{},current:{}};let n=e.registry.plugins.get(ul),r=n?.register(yl);if(r){let e=this.destroy.bind(this);this.destroy=()=>{r(),e()}}this.registerEffect(Lc(this,Ll,Rl).bind(this,n)),this.registerEffect(Lc(this,Ll,zl))}};Fl=Ec(Pl),Il=new WeakMap,Ll=new WeakSet,Rl=function(e){let{overlay:t}=this;if(!t||!e)return;let n=Co(t);if(n)return e.addRoot(n)},zl=function(){let{state:e,manager:t,options:n}=this,{dragOperation:r}=t,{position:i,source:a,status:o}=r;if(o.idle){e.current={},e.initial={};return}if(!a)return;let{element:s}=a,c=a.pluginConfig(Bl),l=c?.feedback??n?.feedback??`default`,u=typeof l==`function`?l(a,t):l;if(!s||u===`none`||!o.initialized||o.initializing)return;let{initial:d}=e,f=this.overlay??s,p=Os(f),m=Os(s),h=!wl(s,f),g=new Xs(s,{frameTransform:h?m:null,ignoreTransforms:!h}),_={x:m.scaleX/p.scaleX,y:m.scaleY/p.scaleY},{width:v,height:y,top:b,left:x}=g;h&&(v/=_.x,y/=_.y);let S=new $s(f),C=Ss(s),{transition:w,translate:T,boxSizing:E,paddingBlockStart:D,paddingBlockEnd:O,paddingInlineStart:k,paddingInlineEnd:A,borderInlineStartWidth:j,borderInlineEndWidth:ee,borderBlockStartWidth:te,borderBlockEndWidth:M}=C,N=w.split(`,`).filter(e=>!/^\s*(transform|translate|scale)\b/.test(e)).join(`,`),ne=Ms(C),re=C.transform,ie=u===`clone`,ae=E===`content-box`,P=ae?parseInt(k)+parseInt(A)+parseInt(j)+parseInt(ee):0,oe=ae?parseInt(D)+parseInt(O)+parseInt(te)+parseInt(M):0,F=u!==`move`&&!this.overlay?bl(a,ie?`clone`:`hidden`):null,se=U(()=>tc(t.dragOperation.activatorEvent));if(!d.translate){if(this.overlay&&ne)d.translate={x:ne.x,y:ne.y};else if(T!==`none`){let e=js(T);e&&(d.translate=e)}}if(!d.transformOrigin){let e=U(()=>i.current),t=x+(ne?.x??0),n=b+(ne?.y??0);d.transformOrigin={x:(e.x-t*p.scaleX-p.x)/(v*p.scaleX),y:(e.y-n*p.scaleY-p.y)/(y*p.scaleY)}}let{transformOrigin:ce}=d,le=b*p.scaleY+p.y,ue=x*p.scaleX+p.x;if(!d.coordinates&&(d.coordinates={x:ue,y:le},_.x!==1||_.y!==1)){let{scaleX:e,scaleY:t}=m,{x:n,y:r}=ce;d.coordinates.x+=(v*e-v)*n,d.coordinates.y+=(y*t-y)*r}d.dimensions||={width:v,height:y},d.frameTransform||=p;let de={x:d.coordinates.x-ue,y:d.coordinates.y-le},fe={width:(d.dimensions.width*d.frameTransform.scaleX-v*p.scaleX)*ce.x,height:(d.dimensions.height*d.frameTransform.scaleY-y*p.scaleY)*ce.y},pe={x:de.x/p.scaleX+fe.width,y:de.y/p.scaleY+fe.height},me={left:x+pe.x,top:b+pe.y};f.setAttribute(hl,`true`);let I=U(()=>r.transform),he=d.translate??{x:0,y:0},L=I.x*p.scaleX+he.x,ge=I.y*p.scaleY+he.y,_e=xo();S.set({width:v-P,height:y-oe,top:me.top+_e.y,left:me.left+_e.x,translate:`${L}px ${ge}px 0`,transform:this.overlay?`none`:re,transition:N?`${N}, translate 0ms linear`:`translate 0ms linear`,scale:h?`${_.x} ${_.y}`:``,"transform-origin":`${ce.x*100}% ${ce.y*100}%`},ml),F&&(s.insertAdjacentElement(`afterend`,F),n?.rootElement&&(typeof n.rootElement==`function`?n.rootElement(a):n.rootElement).appendChild(s)),fs(f)&&(f.hasAttribute(`popover`)||f.setAttribute(`popover`,`manual`),ps(f),f.addEventListener(`beforetoggle`,Tl));let ve,ye,be,xe=kl({placeholder:F,element:s,feedbackElement:f,frameTransform:p,transformOrigin:ce,width:v,height:y,top:b,left:x,widthOffset:P,heightOffset:oe,delta:pe,styles:S,dragOperation:r,getTranslate:()=>e.current.translate,getElementMutationObserver:()=>ve,getSavedCellWidths:()=>be,setSavedCellWidths:e=>{be=e}}),Se=new Xs(f);U(()=>r.shape=Se);let R=so(f),Ce=e=>{this.manager.actions.stop({event:e})},we=wo(R);se&&R.addEventListener(`resize`,Ce),U(()=>a.status)===`idle`&&requestAnimationFrame(()=>a.status=`dragging`),F&&(xe.observe(F),ve=Dl(s,F,ie),ye=Ol(s,F,f));let Te=t.dragOperation.source?.id,Ee=()=>{if(!se||Te==null)return;let e=t.registry.draggables.get(Te),n=e?.handle??e?.element;lo(n)&&n.focus()},De=()=>{if(ve?.disconnect(),ye?.disconnect(),xe.disconnect(),R.removeEventListener(`resize`,Ce),fs(f)&&(f.removeEventListener(`beforetoggle`,Tl),f.removeAttribute(`popover`)),f.removeAttribute(hl),S.reset(),be&&El(s)){let e=Array.from(s.cells);for(let[t,n]of e.entries())n.style.width=be[t]??``}a.status=`idle`;let t=e.current.translate!=null,n=r.status.dragging;F&&(!n&&t||F.parentElement!==f.parentElement)&&f.isConnected&&F.replaceWith(f),F?.remove()},Oe=n?.dropAnimation,ke=this,Ae=Dn(()=>{let{transform:t,status:i}=r;if((t.x||t.y||e.current.translate)&&i.dragging){let i=d.translate??{x:0,y:0},a={x:t.x/p.scaleX+i.x,y:t.y/p.scaleY+i.y},o=e.current.translate,s=U(()=>r.modifiers),c=U(()=>r.shape?.current),l=n?.keyboardTransition,u=se&&!we&&l!==null?`${l?.duration??250}ms ${l?.easing??`cubic-bezier(0.25, 1, 0.5, 1)`}`:`0ms linear`;if(S.set({transition:N?`${N}, translate ${u}`:`translate ${u}`,translate:`${a.x}px ${a.y}px 0`},ml),ve?.takeRecords(),c&&c!==Se&&o&&!s.length){let e=Cr.delta(a,o);r.shape=wr.from(c.boundingRectangle).translate(e.x*p.scaleX,e.y*p.scaleY)}else r.shape=new Xs(f);e.current.translate=a}},function(){if(r.status.dropped){this.dispose(),a.status=`dropping`;let n=c?.dropAnimation===void 0?ke.dropAnimation===void 0?Oe:ke.dropAnimation:c.dropAnimation,r=e.current.translate,i=r!=null;if(!r&&s!==f&&(r={x:0,y:0}),!r||n===null){De();return}t.renderer.rendering.then(()=>{Ml({source:a,element:s,feedbackElement:f,placeholder:F,translate:r,moved:i,transition:w,alignment:a.alignment,styles:S,animation:n??void 0,getElementMutationObserver:()=>ve,cleanup:De,restoreFocus:Ee})})}});return()=>{De(),Ae()}},Mc(Fl,4,`overlay`,Nl,Bl,Il),Ac(Fl,Bl),Bl.configure=oi(Bl);var Vl=Bl,Hl=!0,Ul=!1,Wl,Gl,Kl=[W],ql=Ps.Forward,Jl,Yl,Xl;Gl=(Wl=[W],Ps.Reverse);var Zl=class{constructor(){Fc(this,Yl,jc(Jl,8,this,Hl)),jc(Jl,11,this),Fc(this,Xl,jc(Jl,12,this,Hl)),jc(Jl,15,this)}isLocked(e){return e===Ps.Idle?!1:e==null?this[Ps.Forward]===Hl&&this[Ps.Reverse]===Hl:this[e]===Hl}unlock(e){e!==Ps.Idle&&(this[e]=Ul)}};Jl=Ec(null),Yl=new WeakMap,Xl=new WeakMap,Mc(Jl,4,ql,Kl,Zl,Yl),Mc(Jl,4,Gl,Wl,Zl,Xl),Ac(Jl,Zl);var Ql=[Ps.Forward,Ps.Reverse],$l=class{constructor(){this.x=new Zl,this.y=new Zl}isLocked(){return this.x.isLocked()&&this.y.isLocked()}},eu=class extends fi{constructor(e){super(e);let t=Rt(new $l),n=null;this.signal=t,Jt(()=>{let{status:r}=e.dragOperation;if(!r.initialized){n=null,t.value=new $l;return}let{delta:i}=e.dragOperation.position;if(n){let e={x:tu(i.x,n.x),y:tu(i.y,n.y)},r=t.peek();V(()=>{for(let t of Pr)for(let n of Ql)e[t]===n&&r[t].unlock(n);t.value=r})}n=i})}get current(){return this.signal.peek()}};function tu(e,t){return Math.sign(e-t)}var nu,ru,iu,au,ou,su,cu=class extends (ru=pi,nu=[W],ru){constructor(e){super(e),Fc(this,au,jc(iu,8,this,!1)),jc(iu,11,this),Fc(this,ou),Fc(this,su,()=>{if(!Z(this,ou))return;let{element:e,by:t}=Z(this,ou);t.y&&(e.scrollTop+=t.y),t.x&&(e.scrollLeft+=t.x)}),this.scroll=(e,t)=>{if(this.disabled)return!1;let n=this.getScrollableElements();if(!n)return Ic(this,ou,void 0),!1;let{position:r}=this.manager.dragOperation,i=r?.current;if(i){let{by:r}=e??{},a=r?{x:lu(r.x),y:lu(r.y)}:void 0,o=a?void 0:this.scrollIntentTracker.current;if(o?.isLocked())return!1;for(let e of n){let n=gs(e,r);if(n.x||n.y){let{speed:n,direction:s}=Ls(e,i,a,t?.acceleration,t?.threshold);if(o)for(let e of Pr)o[e].isLocked(s[e])&&(n[e]=0,s[e]=0);if(s.x||s.y){let{x:t,y:i}=r??s,a=t*n.x,o=i*n.y;if(a||o){let t=Z(this,ou)?.by;if(this.autoScrolling&&t&&(t.x&&!a||t.y&&!o))continue;return Ic(this,ou,{element:e,by:{x:a,y:o}}),vs.schedule(Z(this,su)),!0}}}}}return Ic(this,ou,void 0),!1};let t=null,n=null,r=Cn(()=>{let{position:n,source:r}=e.dragOperation;if(!n)return null;let i=Oo(Co(r?.element),n.current);return i&&(t=i),i??t}),i=Cn(()=>{let t=r.value,{documentElement:i}=fo(t);if(!t||t===i){let{target:t}=e.dragOperation,r=t?.element;if(r){let e=Ds(r,{excludeElement:!1});return n=e,e}}if(t){let e=Ds(t,{excludeElement:!1});return this.autoScrolling&&n&&e.size<n?.size?n:(n=e,e)}return n=null,null},wn);this.getScrollableElements=()=>i.value,this.scrollIntentTracker=new eu(e),this.destroy=e.monitor.addEventListener(`dragmove`,t=>{!this.disabled&&!t.defaultPrevented&&tc(e.dragOperation.activatorEvent)&&t.by&&this.scroll({by:t.by})&&t.preventDefault()})}};iu=Ec(ru),au=new WeakMap,ou=new WeakMap,su=new WeakMap,Mc(iu,4,`autoScrolling`,nu,cu,au),Ac(iu,cu);function lu(e){return e>0?Ps.Forward:e<0?Ps.Reverse:Ps.Idle}var uu=new class{constructor(e){this.scheduler=e,this.pending=!1,this.tasks=new Set,this.resolvers=new Set,this.flush=()=>{let{tasks:e,resolvers:t}=this;this.pending=!1,this.tasks=new Set,this.resolvers=new Set;for(let t of e)t();for(let e of t)e()}}schedule(e){return this.tasks.add(e),this.pending||(this.pending=!0,this.scheduler(this.flush)),new Promise(e=>this.resolvers.add(e))}}(e=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(e):e()}),du=10,fu=class extends fi{constructor(e,t){super(e,t);let n=e.registry.plugins.get(cu);if(!n)throw Error(`AutoScroller plugin depends on Scroller plugin`);this.destroy=Jt(()=>{if(this.disabled)return;let{position:t,status:r}=e.dragOperation;if(r.dragging){let e={acceleration:this.options?.acceleration,threshold:typeof this.options?.threshold==`number`?{x:this.options.threshold,y:this.options.threshold}:this.options?.threshold};if(n.scroll(void 0,e)){n.autoScrolling=!0;let t=setInterval(()=>uu.schedule(()=>n.scroll(void 0,e)),du);return()=>{clearInterval(t)}}n.autoScrolling=!1}})}};fu.configure=oi(fu);var pu=fu,mu={capture:!0,passive:!0},hu,gu=class extends pi{constructor(e){super(e),Fc(this,hu),this.handleScroll=()=>{Z(this,hu)??Ic(this,hu,setTimeout(()=>{this.manager.collisionObserver.forceUpdate(!1),Ic(this,hu,void 0)},50))};let{dragOperation:t}=this.manager;this.destroy=Jt(()=>{if(t.status.dragging){let e=t.source?.element?.ownerDocument??document;return e.addEventListener(`scroll`,this.handleScroll,mu),()=>{e.removeEventListener(`scroll`,this.handleScroll,mu)}}})}};hu=new WeakMap;var _u=`* { user-select: none !important; -webkit-user-select: none !important; }`,vu=class extends fi{constructor(e){super(e),this.manager=e;let t=e.registry.plugins.get(ul)?.register(_u);if(this.destroy=Jt(()=>{let{dragOperation:e}=this.manager;if(e.status.initialized)return yu(),document.addEventListener(`selectionchange`,yu,{capture:!0}),()=>{document.removeEventListener(`selectionchange`,yu,{capture:!0})}}),t){let e=this.destroy.bind(this);this.destroy=()=>{t(),e()}}}};function yu(){var e;(e=document.getSelection())==null||e.removeAllRanges()}var bu=Object.freeze({offset:10,keyboardCodes:{start:[`Space`,`Enter`],cancel:[`Escape`],end:[`Space`,`Enter`,`Tab`],up:[`ArrowUp`],down:[`ArrowDown`],left:[`ArrowLeft`],right:[`ArrowRight`]},preventActivation(e,t){let n=t.handle??t.element;return e.target!==n}}),xu,Su=class extends Ca{constructor(e,t){super(e),this.manager=e,this.options=t,Fc(this,xu,[]),this.listeners=new Mo,this.handleSourceKeyDown=(e,t,n)=>{if(this.disabled||e.defaultPrevented||!ec(e.target)||t.disabled)return;let{keyboardCodes:r=bu.keyboardCodes,preventActivation:i=bu.preventActivation}=n??{};r.start.includes(e.code)&&this.manager.dragOperation.status.idle&&(i?.(e,t)||this.handleStart(e,t,n))}}bind(e,t=this.options){return Jt(()=>{let n=e.handle??e.element,r=n=>{tc(n)&&this.handleSourceKeyDown(n,e,t)};if(n)return n.addEventListener(`keydown`,r),()=>{n.removeEventListener(`keydown`,r)}})}handleStart(e,t,n){let{element:r}=t;if(!r)throw Error(`Source draggable does not have an associated element`);e.preventDefault(),e.stopImmediatePropagation(),Rs(r);let{center:i}=new Xs(r);if(this.manager.actions.start({event:e,coordinates:{x:i.x,y:i.y},source:t}).signal.aborted)return this.cleanup();this.sideEffects();let a=fo(r),o=[this.listeners.bind(a,[{type:`keydown`,listener:e=>this.handleKeyDown(e,t,n),options:{capture:!0}}])];Z(this,xu).push(...o)}handleKeyDown(e,t,n){let{keyboardCodes:r=bu.keyboardCodes}=n??{};if(wu(e,[...r.end,...r.cancel])){e.preventDefault();let t=wu(e,r.cancel);this.handleEnd(e,t);return}wu(e,r.up)?this.handleMove(`up`,e):wu(e,r.down)&&this.handleMove(`down`,e),wu(e,r.left)?this.handleMove(`left`,e):wu(e,r.right)&&this.handleMove(`right`,e)}handleEnd(e,t){this.manager.actions.stop({event:e,canceled:t}),this.cleanup()}handleMove(e,t){let{shape:n}=this.manager.dragOperation,r=t.shiftKey?5:1,i={x:0,y:0},a=this.options?.offset??bu.offset;if(typeof a==`number`&&(a={x:a,y:a}),n){switch(e){case`up`:i={x:0,y:-a.y*r};break;case`down`:i={x:0,y:a.y*r};break;case`left`:i={x:-a.x*r,y:0};break;case`right`:i={x:a.x*r,y:0}}(i.x||i.y)&&(t.preventDefault(),this.manager.actions.move({event:t,by:i}))}}sideEffects(){let e=this.manager.registry.plugins.get(pu);e?.disabled===!1&&(e.disable(),Z(this,xu).push(()=>{e.enable()}))}cleanup(){Z(this,xu).forEach(e=>e()),Ic(this,xu,[])}destroy(){this.cleanup(),this.listeners.clear()}};xu=new WeakMap,Su.configure=oi(Su),Su.defaults=bu;var Cu=Su;function wu(e,t){return t.includes(e.code)}var Tu,Eu=class extends Ea{constructor(){super(...arguments),Fc(this,Tu)}onEvent(e){switch(e.type){case`pointerdown`:Ic(this,Tu,_o(e));break;case`pointermove`:if(!Z(this,Tu))return;let{x:t,y:n}=_o(e),r={x:t-Z(this,Tu).x,y:n-Z(this,Tu).y},{tolerance:i}=this.options;if(i&&Mr(r,i)){this.abort();return}Mr(r,this.options.value)&&this.activate(e);break;case`pointerup`:this.abort()}}abort(){Ic(this,Tu,void 0)}};Tu=new WeakMap;var Du,Ou,ku=class extends Ea{constructor(){super(...arguments),Fc(this,Du),Fc(this,Ou)}onEvent(e){switch(e.type){case`pointerdown`:Ic(this,Ou,_o(e)),Ic(this,Du,setTimeout(()=>this.activate(e),this.options.value));break;case`pointermove`:if(!Z(this,Ou))return;let{x:t,y:n}=_o(e);Mr({x:t-Z(this,Ou).x,y:n-Z(this,Ou).y},this.options.tolerance)&&this.abort();break;case`pointerup`:this.abort()}}abort(){Z(this,Du)&&(clearTimeout(Z(this,Du)),Ic(this,Ou,void 0),Ic(this,Du,void 0))}};Du=new WeakMap,Ou=new WeakMap;var Au=class{};Au.Delay=ku,Au.Distance=Eu;var ju=Object.freeze({activationConstraints(e,t){let{pointerType:n,target:r}=e;if(n!==`mouse`||!ec(r)||t.handle!==r&&!t.handle?.contains(r))return n===`touch`?[new Au.Delay({value:250,tolerance:5})]:rc(r)&&!e.defaultPrevented?[new Au.Delay({value:200,tolerance:0})]:[new Au.Delay({value:200,tolerance:10}),new Au.Distance({value:5})]},preventActivation(e,t){let{target:n}=e;return n===t.element||n===t.handle||!ec(n)||t.handle?.contains(n)?!1:jo(n)}}),Mu,Nu=class extends Ca{constructor(e,t){super(e),this.manager=e,this.options=t,Fc(this,Mu,new Set),this.listeners=new Mo,this.latest={event:void 0,coordinates:void 0},this.handleMove=()=>{let{event:e,coordinates:t}=this.latest;e&&t&&this.manager.actions.move({event:e,to:t})},this.handleCancel=this.handleCancel.bind(this),this.handlePointerUp=this.handlePointerUp.bind(this),this.handleKeyDown=this.handleKeyDown.bind(this)}activationConstraints(e,t,n=this.options){let{activationConstraints:r=ju.activationConstraints}=n??{};return typeof r==`function`?r(e,t):r}bind(e,t=this.options){return Jt(()=>{let n=new AbortController,{signal:r}=n,i=n=>{nc(n)&&this.handlePointerDown(n,e,t)},a=[e.handle??e.element];t?.activatorElements&&(a=Array.isArray(t.activatorElements)?t.activatorElements:t.activatorElements(e));for(let e of a)e&&(zu(e.ownerDocument.defaultView),e.addEventListener(`pointerdown`,i,{signal:r}));return()=>n.abort()})}handlePointerDown(e,t,n){if(this.disabled||!e.isPrimary||e.button!==0||!ec(e.target)||t.disabled||Fu(e)||!this.manager.dragOperation.status.idle)return;let{preventActivation:r=ju.preventActivation}=n??{};if(r?.(e,t))return;let{target:i}=e,a=lo(i)&&i.draggable&&i.getAttribute(`draggable`)===`true`,o=Os(t.element),{x:s,y:c}=_o(e);this.initialCoordinates={x:s*o.scaleX+o.x,y:c*o.scaleY+o.y};let l=this.activationConstraints(e,t,n);e.sensor=this;let u=new wa(l,e=>this.handleStart(t,e));u.signal.onabort=()=>this.handleCancel(e),u.onEvent(e),this.controller=u;let d=yo(),f=this.listeners.bind(d,[{type:`pointermove`,listener:e=>this.handlePointerMove(e,t)},{type:`pointerup`,listener:this.handlePointerUp,options:{capture:!0}},{type:`pointercancel`,listener:this.handleCancel},{type:`dragstart`,listener:a?this.handleCancel:Iu,options:{capture:!0}}]);Z(this,Mu).add(()=>{f(),this.initialCoordinates=void 0})}handlePointerMove(e,t){var n;if(this.controller?.activated===!1){(n=this.controller)==null||n.onEvent(e);return}if(this.manager.dragOperation.status.dragging){let n=_o(e),r=Os(t.element);n.x=n.x*r.scaleX+r.x,n.y=n.y*r.scaleY+r.y,e.preventDefault(),e.stopPropagation(),this.latest.event=e,this.latest.coordinates=n,vs.schedule(this.handleMove)}}handlePointerUp(e){let{status:t}=this.manager.dragOperation;if(!t.idle){e.preventDefault(),e.stopPropagation();let n=!t.initialized;this.manager.actions.stop({event:e,canceled:n})}this.cleanup()}handleKeyDown(e){e.key===`Escape`&&(e.preventDefault(),this.handleCancel(e))}handleStart(e,t){let{manager:n,initialCoordinates:r}=this;if(!r||!n.dragOperation.status.idle||t.defaultPrevented)return;if(n.actions.start({coordinates:r,event:t,source:e}).signal.aborted)return this.cleanup();t.preventDefault();let i=fo(t.target).body;try{i.setPointerCapture(t.pointerId)}catch{this.handleCancel(t);return}let a=ec(t.target)?[t.target,i]:i,o=this.listeners.bind(a,[{type:`touchmove`,listener:Iu,options:{passive:!1}},{type:`click`,listener:Iu},{type:`contextmenu`,listener:Iu},{type:`keydown`,listener:this.handleKeyDown}]);Z(this,Mu).add(o)}handleCancel(e){let{dragOperation:t}=this.manager;t.status.initialized&&this.manager.actions.stop({event:e,canceled:!0}),this.cleanup()}cleanup(){let{controller:e}=this;this.controller=void 0,e&&!e.signal.aborted&&e.abort(),this.latest={event:void 0,coordinates:void 0},Z(this,Mu).forEach(e=>e()),Z(this,Mu).clear()}destroy(){this.cleanup(),this.listeners.clear()}};Mu=new WeakMap,Nu.configure=oi(Nu),Nu.defaults=ju;var Pu=Nu;function Fu(e){return`sensor`in e}function Iu(e){e.preventDefault()}function Lu(){}var Ru=new WeakSet;function zu(e){e&&!Ru.has(e)&&(e.addEventListener(`touchmove`,Lu,{capture:!1,passive:!1}),Ru.add(e))}var Bu={modifiers:[],plugins:[qc,pu,dl,Vl,vu],sensors:[Pu,Cu]},Vu=class extends Xa{constructor(e={}){let t=Ya(e.plugins,Bu.plugins),n=Ya(e.sensors,Bu.sensors),r=Ya(e.modifiers,Bu.modifiers);super(Cc(Sc({},e),{plugins:[gu,cu,ul,...t],sensors:n,modifiers:r}))}},Hu,Uu,Wu,Gu,Ku,qu,Ju=class extends (Wu=Gi,Uu=[W],Hu=[W],Wu){constructor(e,t){var n=e,{element:r,effects:i=()=>[],handle:a}=n,o=Tc(n,[`element`,`effects`,`handle`]);super(Sc({effects:()=>[...i(),()=>{let{manager:e}=this;if(!e)return;let t=(this.sensors?.map(si)??[...e.sensors]).map(t=>{let n=t instanceof Ca?t:e.registry.register(t.plugin),r=t instanceof Ca?void 0:t.options;return n.bind(this,r)});return function(){t.forEach(e=>e())}}]},o),t),Fc(this,Ku,jc(Gu,8,this)),jc(Gu,11,this),Fc(this,qu,jc(Gu,12,this)),jc(Gu,15,this),this.element=r,this.handle=a}};Gu=Ec(Wu),Ku=new WeakMap,qu=new WeakMap,Mc(Gu,4,`handle`,Uu,Ju,Ku),Mc(Gu,4,`element`,Hu,Ju,qu),Ac(Gu,Ju);var Yu,Xu,Zu,Qu,$u,ed,td,nd,rd,id,ad=class extends (Zu=aa,Xu=[W],Yu=[W],Zu){constructor(e,t){var n=e,{element:r,effects:i=()=>[]}=n,a=Tc(n,[`element`,`effects`]);let{collisionDetector:o=lc}=a,s=e=>{let{manager:t,element:n}=this;if(!n||e===null){this.shape=void 0;return}if(!t)return;let r=new Xs(n),i=U(()=>this.shape);return r&&i?.equals(r)?i:(this.shape=r,r)},c=Rt(!1);super(Cc(Sc({},a),{collisionDetector:o,effects:()=>[...i(),()=>{let{element:e,manager:t}=this;if(!t)return;let{dragOperation:n}=t,{source:r}=n;c.value=!!(r&&n.status.initialized&&e&&!this.disabled&&this.accepts(r))},()=>{let{element:e}=this;if(c.value&&e){let t=new ds(e,s);return()=>{t.disconnect(),this.shape=void 0}}},()=>{if(this.manager?.dragOperation.status.initialized)return()=>{this.shape=void 0}}]}),t),Fc(this,rd),Fc(this,$u,jc(Qu,8,this)),jc(Qu,11,this),Fc(this,id,jc(Qu,12,this)),jc(Qu,15,this),this.element=r,this.refreshShape=()=>s()}set element(e){Ic(this,rd,e,nd)}get element(){return this.proxy??Z(this,rd,td)}};Qu=Ec(Zu),$u=new WeakMap,rd=new WeakSet,id=new WeakMap,ed=Mc(Qu,20,`#element`,Xu,rd,$u),td=ed.get,nd=ed.set,Mc(Qu,4,`proxy`,Yu,ad,id),Ac(Qu,ad);function od(e){return typeof e==`object`&&!!e&&`current`in e}function sd(e){if(e!=null)return od(e)?e.current??void 0:e}var cd=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0?z.useLayoutEffect:z.useEffect;function ld(){let e=(0,z.useState)(0)[1];return(0,z.useCallback)(()=>{e(e=>e+1)},[e])}function ud(e,t){let n=(0,z.useRef)(new Map),r=ld();return cd(()=>{if(!e){n.current.clear();return}return Jt(()=>{let i=!1,a=!1;for(let r of n.current){let[o]=r,s=U(()=>r[1]),c=e[o];s!==c&&(i=!0,n.current.set(o,c),a=t?.(o,s,c)??!1)}i&&(a?queueMicrotask(()=>(0,rt.flushSync)(r)):r())})},[e]),(0,z.useMemo)(()=>e&&new Proxy(e,{get(e,t){let r=e[t];return n.current.set(t,r),r}}),[e])}function dd(e,t){e()}function fd(e){let t=(0,z.useRef)(e);return cd(()=>{t.current=e},[e]),t}function Q(e,t,n=z.useEffect,r=Object.is){let i=(0,z.useRef)(e);n(()=>{let n=i.current;r(e,n)||(i.current=e,t(e,n))},[t,e])}function pd(e,t){let n=(0,z.useRef)(sd(e));cd(()=>{let r=sd(e);r!==n.current&&(n.current=r,t(r))})}var md=Object.defineProperty,hd=Object.defineProperties,gd=Object.getOwnPropertyDescriptors,_d=Object.getOwnPropertySymbols,vd=Object.prototype.hasOwnProperty,yd=Object.prototype.propertyIsEnumerable,bd=(e,t,n)=>t in e?md(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,xd=(e,t)=>{for(var n in t||={})vd.call(t,n)&&bd(e,n,t[n]);if(_d)for(var n of _d(t))yd.call(t,n)&&bd(e,n,t[n]);return e},Sd=(e,t)=>hd(e,gd(t)),Cd=(e,t)=>{var n={};for(var r in e)vd.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&_d)for(var r of _d(e))t.indexOf(r)<0&&yd.call(e,r)&&(n[r]=e[r]);return n},wd=new Vu,Td=(0,z.createContext)(wd),Ed=(0,z.memo)((0,z.forwardRef)(({children:e},t)=>{let[n,r]=(0,z.useState)(0),i=(0,z.useRef)(null),a=(0,z.useRef)(null),o=(0,z.useMemo)(()=>({renderer:{get rendering(){return i.current??Promise.resolve()}},trackRendering(e){i.current||=new Promise(e=>{a.current=e}),(0,z.startTransition)(()=>{e(),r(e=>e+1)})}}),[]);return cd(()=>{var e;(e=a.current)==null||e.call(a),i.current=null},[e,n]),(0,z.useImperativeHandle)(t,()=>o),null})),Dd=[void 0,wn];function Od(e){var t=e,{children:n,onCollision:r,onBeforeDragStart:i,onDragStart:a,onDragMove:o,onDragOver:s,onDragEnd:c}=t,l=Cd(t,[`children`,`onCollision`,`onBeforeDragStart`,`onDragStart`,`onDragMove`,`onDragOver`,`onDragEnd`]);let u=(0,z.useRef)(null),{plugins:d,modifiers:f,sensors:p}=l,m=Ya(d,Bu.plugins),h=Ya(p,Bu.sensors),g=Ya(f,Bu.modifiers),_=fd(i),v=fd(a),y=fd(s),b=fd(o),x=fd(c),S=fd(r),C=kd(()=>l.manager??new Vu(l));return(0,z.useEffect)(()=>{if(!u.current)throw Error(`Renderer not found`);let{renderer:e,trackRendering:t}=u.current,{monitor:n}=C;C.renderer=e;let r=[n.addEventListener(`beforedragstart`,e=>{let n=_.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragstart`,e=>v.current?.call(v,e,C)),n.addEventListener(`dragover`,e=>{let n=y.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragmove`,e=>{let n=b.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragend`,e=>{let n=x.current;n&&t(()=>n(e,C))}),n.addEventListener(`collision`,e=>S.current?.call(S,e,C))];return()=>r.forEach(e=>e())},[C]),Q(m,()=>C&&(C.plugins=m),...Dd),Q(h,()=>C&&(C.sensors=h),...Dd),Q(g,()=>C&&(C.modifiers=g),...Dd),(0,B.jsxs)(Td.Provider,{value:C,children:[(0,B.jsx)(Ed,{ref:u,children:n}),n]})}function kd(e){let t=(0,z.useRef)(null);return t.current||=e(),(0,z.useInsertionEffect)(()=>()=>t.current?.destroy(),[]),t.current}function Ad(){return(0,z.useContext)(Td)}function jd(e){let t=Ad()??void 0,[n]=(0,z.useState)(()=>e(t));return n.manager!==t&&(n.manager=t),cd(n.register,[t,n]),n}function Md(e){let{disabled:t,data:n,element:r,handle:i,id:a,modifiers:o,sensors:s,plugins:c}=e,l=jd(t=>new Ju(Sd(xd({},e),{register:!1,handle:sd(i),element:sd(r)}),t)),u=ud(l,Nd);return Q(a,()=>l.id=a),pd(i,e=>l.handle=e),pd(r,e=>l.element=e),Q(n,()=>n&&(l.data=n)),Q(t,()=>l.disabled=t===!0),Q(s,()=>l.sensors=s),Q(o,()=>l.modifiers=o,void 0,wn),Q(c,()=>l.plugins=c,void 0,wn),Q(e.alignment,()=>l.alignment=e.alignment),{draggable:u,get isDragging(){return u.isDragging},get isDropping(){return u.isDropping},get isDragSource(){return u.isDragSource},handleRef:(0,z.useCallback)(e=>{l.handle=e??void 0},[l]),ref:(0,z.useCallback)(e=>{(e||!l.element?.isConnected||l.manager?.dragOperation.status.idle)&&(l.element=e??void 0)},[l])}}function Nd(e,t,n){return!(e!==`isDragSource`||n||!t)}var Pd=Object.create,Fd=Object.defineProperty,Id=Object.getOwnPropertyDescriptor,Ld=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),Rd=e=>{throw TypeError(e)},zd=(e,t,n)=>t in e?Fd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Bd=e=>[,,,Pd(e?.[Ld(`metadata`)]??null)],Vd=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Hd=e=>e!==void 0&&typeof e!=`function`?Rd(`Function expected`):e,Ud=(e,t,n,r,i)=>({kind:Vd[e],name:t,metadata:r,addInitializer:e=>n._?Rd(`Already initialized`):i.push(Hd(e||null))}),Wd=(e,t)=>zd(t,Ld(`metadata`),e[3]),Gd=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)a[i].call(n);return r},Kd=(e,t,n,r,i,a)=>{for(var o,s,c,l,u=t&7,d=!1,f=!1,p=2,m=Vd[u+5],h=e[p]||(e[p]=[]),g=(i=i.prototype,Id(i,n)),_=r.length-1;_>=0;_--)c=Ud(u,n,s={},e[3],h),c.static=d,c.private=f,l=c.access={has:e=>n in e},l.get=e=>e[n],o=(0,r[_])(g[m],c),s._=1,Hd(o)&&(g[m]=o);return g&&Fd(i,n,g),i},qd=(e,t,n)=>t.has(e)||Rd(`Cannot `+n),Jd=(e,t,n)=>(qd(e,t,`read from private field`),t.get(e)),Yd=(e,t,n)=>t.has(e)?Rd(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Xd=(e,t,n,r)=>(qd(e,t,`write to private field`),t.set(e,n),n),Zd=class e{constructor(e,t){this.x=e,this.y=t}static delta(t,n){return new e(t.x-n.x,t.y-n.y)}static distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}static equals(e,t){return e.x===t.x&&e.y===t.y}static from({x:t,y:n}){return new e(t,n)}},Qd,$d,ef,tf,nf,rf=class extends (ef=Jn,$d=[Tn],Qd=[Tn],ef){constructor(e){let t=Zd.from(e);super(t,(e,t)=>Zd.equals(e,t)),Gd(nf,5,this),Yd(this,tf,0),this.velocity={x:0,y:0}}get delta(){return Zd.delta(this.current,this.initial)}get direction(){let{current:e,previous:t}=this;if(!t)return null;let n={x:e.x-t.x,y:e.y-t.y};return!n.x&&!n.y?null:Math.abs(n.x)>Math.abs(n.y)?n.x>0?`right`:`left`:n.y>0?`down`:`up`}get current(){return super.current}set current(e){let{current:t}=this,n=Zd.from(e),r={x:n.x-t.x,y:n.y-t.y},i=Date.now(),a=i-Jd(this,tf),o=e=>Math.round(e/a*100);V(()=>{Xd(this,tf,i),this.velocity={x:o(r.x),y:o(r.y)},super.current=n})}reset(e=this.defaultValue){super.reset(Zd.from(e)),this.velocity={x:0,y:0}}};nf=Bd(ef),tf=new WeakMap,Kd(nf,2,`delta`,$d,rf),Kd(nf,2,`direction`,Qd,rf),Wd(nf,rf);var af=(e=>(e.Horizontal=`x`,e.Vertical=`y`,e))(af||{});Object.values(af);var of=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/Zd.distance(t.shape.center,n),type:da.PointerIntersection,priority:ua.High}:null},sf=({dragOperation:e,droppable:t})=>{let{shape:n}=e;if(!t.shape||!n?.current)return null;let r=n.current.intersectionArea(t.shape);if(r){let{position:i}=e,a=Zd.distance(t.shape.center,i.current),o=r/(n.current.area+t.shape.area-r)/a;return{id:t.id,value:o,type:da.ShapeIntersection,priority:ua.Normal}}return null},cf=e=>of(e)??sf(e);function lf(e){let{collisionDetector:t,data:n,disabled:r,element:i,id:a,accept:o,type:s}=e,c=jd(t=>new ad(Sd(xd({},e),{register:!1,element:sd(i)}),t)),l=ud(c);return Q(a,()=>c.id=a),pd(i,e=>c.element=e),Q(o,()=>c.accept=o,void 0,wn),Q(t,()=>c.collisionDetector=t??cf),Q(n,()=>n&&(c.data=n)),Q(r,()=>c.disabled=r===!0),Q(s,()=>c.type=s),{droppable:l,get isDropTarget(){return l.isDropTarget},ref:(0,z.useCallback)(e=>{(e||!c.element?.isConnected||c.manager?.dragOperation.status.idle)&&(c.element=e??void 0)},[c])}}var uf=Object.create,df=Object.defineProperty,ff=Object.defineProperties,pf=Object.getOwnPropertyDescriptor,mf=Object.getOwnPropertyDescriptors,hf=Object.getOwnPropertySymbols,gf=Object.prototype.hasOwnProperty,_f=Object.prototype.propertyIsEnumerable,vf=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),yf=e=>{throw TypeError(e)},bf=(e,t,n)=>t in e?df(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,xf=(e,t)=>{for(var n in t||={})gf.call(t,n)&&bf(e,n,t[n]);if(hf)for(var n of hf(t))_f.call(t,n)&&bf(e,n,t[n]);return e},Sf=(e,t)=>ff(e,mf(t)),Cf=(e,t)=>{var n={};for(var r in e)gf.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&hf)for(var r of hf(e))t.indexOf(r)<0&&_f.call(e,r)&&(n[r]=e[r]);return n},wf=e=>[,,,uf(null)],Tf=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Ef=e=>e!==void 0&&typeof e!=`function`?yf(`Function expected`):e,Df=(e,t,n,r,i)=>({kind:Tf[e],name:t,metadata:r,addInitializer:e=>n._?yf(`Already initialized`):i.push(Ef(e||null))}),Of=(e,t)=>bf(t,vf(`metadata`),e[3]),kf=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Af=(e,t,n,r,i,a)=>{for(var o,s,c,l,u,d=t&7,f=!1,p=!1,m=e.length+1,h=Tf[d+5],g=e[m-1]=[],_=e[m]||(e[m]=[]),v=(i=i.prototype,pf({get[n](){return Mf(this,a)},set[n](e){return Pf(this,a,e)}},n)),y=r.length-1;y>=0;y--)l=Df(d,n,c={},e[3],_),l.static=f,l.private=p,u=l.access={has:e=>n in e},u.get=e=>e[n],u.set=(e,t)=>e[n]=t,s=(0,r[y])({get:v.get,set:v.set},l),c._=1,s===void 0?Ef(s)&&(v[h]=s):typeof s!=`object`||!s?yf(`Object expected`):(Ef(o=s.get)&&(v.get=o),Ef(o=s.set)&&(v.set=o),Ef(o=s.init)&&g.unshift(o));return v&&df(i,n,v),i},jf=(e,t,n)=>t.has(e)||yf(`Cannot `+n),Mf=(e,t,n)=>(jf(e,t,`read from private field`),t.get(e)),Nf=(e,t,n)=>t.has(e)?yf(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Pf=(e,t,n,r)=>(jf(e,t,`write to private field`),t.set(e,n),n);function Ff(e){return e instanceof gp||e instanceof hp}var If=10,Lf=class extends fi{constructor(e){super(e);let t=Jt(()=>{let{dragOperation:t}=e;if(tc(t.activatorEvent)&&Ff(t.source)&&t.status.initialized){let t=e.registry.plugins.get(cu);if(t)return t.disable(),()=>t.enable()}}),n=e.monitor.addEventListener(`dragmove`,(e,t)=>{queueMicrotask(()=>{if(this.disabled||e.defaultPrevented||!e.nativeEvent)return;let{dragOperation:n}=t;if(!tc(e.nativeEvent)||!Ff(n.source)||!n.shape)return;let{actions:r,collisionObserver:i,registry:a}=t,{by:o}=e;if(!o)return;let s=Rf(o),{source:c,target:l}=n,{center:u}=n.shape.current,d=[],f=[];V(()=>{for(let e of a.droppables){let{id:t}=e;if(!e.accepts(c)||t===l?.id&&Ff(e)||!e.element)continue;let n=e.shape,r=new Xs(e.element,{getBoundingClientRect:e=>go(e,void 0,.2)});r.height&&r.width&&(s==`down`&&u.y+If<r.center.y||s==`up`&&u.y-If>r.center.y||s==`left`&&u.x-If>r.center.x||s==`right`&&u.x+If<r.center.x)&&(d.push(e),e.shape=r,f.push(()=>e.shape=n))}}),e.preventDefault(),i.disable();let p=i.computeCollisions(d,uc);V(()=>f.forEach(e=>e()));let[m]=p;if(!m)return;let{id:h}=m,{index:g,group:_}=c.sortable;r.setDropTarget(h).then(()=>{let{source:e,target:t,shape:a}=n;if(!e||!Ff(e)||!a)return;let{index:o,group:s,target:c}=e.sortable,l=g!==o||_!==s,u=l?c:t?.element;if(!u)return;Rs(u);let d=new Xs(u);if(!d)return;let f=wr.delta(d,wr.from(a.current.boundingRectangle),e.alignment);r.move({by:f}),l?r.setDropTarget(e.id).then(()=>i.enable()):i.enable()})})});this.destroy=()=>{n(),t()}}};function Rf(e){let{x:t,y:n}=e;if(t>0)return`right`;if(t<0)return`left`;if(n>0)return`down`;if(n<0)return`up`}var zf=Object.defineProperty,Bf=Object.defineProperties,Vf=Object.getOwnPropertyDescriptors,Hf=Object.getOwnPropertySymbols,Uf=Object.prototype.hasOwnProperty,Wf=Object.prototype.propertyIsEnumerable,Gf=(e,t,n)=>t in e?zf(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Kf=(e,t)=>{for(var n in t||={})Uf.call(t,n)&&Gf(e,n,t[n]);if(Hf)for(var n of Hf(t))Wf.call(t,n)&&Gf(e,n,t[n]);return e},qf=(e,t)=>Bf(e,Vf(t));function Jf(e,t,n){if(t===n)return e;let r=e.slice();return r.splice(n,0,r.splice(t,1)[0]),r}function Yf(e){return`initialIndex`in e&&typeof e.initialIndex==`number`&&`index`in e&&typeof e.index==`number`}function Xf(e,t,n){let{source:r,target:i,canceled:a}=t.operation;if(!r||!i||a)return`preventDefault`in t&&t.preventDefault(),e;let o=(e,t)=>e===t||typeof e==`object`&&`id`in e&&e.id===t;if(Array.isArray(e)){let s=e.findIndex(e=>o(e,r.id)),c=e.findIndex(e=>o(e,i.id));if(s===-1||c===-1){if(Yf(r)){let i=r.initialIndex,a=r.index;return i===a||i<0||i>=e.length?(`preventDefault`in t&&t.preventDefault(),e):n(e,i,a)}return e}if(!a&&`index`in r&&typeof r.index==`number`){let t=r.index;if(t!==s)return n(e,s,t)}return n(e,s,c)}let s=Object.entries(e),c=-1,l,u=-1,d;for(let[e,t]of s)if(c===-1&&(c=t.findIndex(e=>o(e,r.id)),c!==-1&&(l=e)),u===-1&&(u=t.findIndex(e=>o(e,i.id)),u!==-1&&(d=e)),c!==-1&&u!==-1)break;if(c===-1&&Yf(r)){let i=r.initialGroup,a=r.initialIndex,o=r.group,s=r.index;if(i==null||o==null||!(i in e)||!(o in e)||i===o&&a===s)return`preventDefault`in t&&t.preventDefault(),e;if(i===o)return qf(Kf({},e),{[i]:n(e[i],a,s)});let c=e[i][a];return qf(Kf({},e),{[i]:[...e[i].slice(0,a),...e[i].slice(a+1)],[o]:[...e[o].slice(0,s),c,...e[o].slice(s)]})}if(!r.manager)return e;let{dragOperation:f}=r.manager,p=f.shape?.current.center??f.position.current;if(d==null&&i.id in e){let t=i.shape&&p.y>i.shape.center.y?e[i.id].length:0;d=i.id,u=t}if(l==null||d==null||l===d&&c===u){if(l!=null&&l===d&&c===u&&Yf(r)){let t=r.group!=null&&r.group!==l,i=r.index!==c;if(t||i){let t=r.group??l;if(t in e){if(l===t)return qf(Kf({},e),{[l]:n(e[l],c,r.index)});let i=e[l][c];return qf(Kf({},e),{[l]:[...e[l].slice(0,c),...e[l].slice(c+1)],[t]:[...e[t].slice(0,r.index),i,...e[t].slice(r.index)]})}}}return`preventDefault`in t&&t.preventDefault(),e}if(l===d)return qf(Kf({},e),{[l]:n(e[l],c,u)});let m=i.shape&&Math.round(p.y)>Math.round(i.shape.center.y)?1:0,h=e[l][c];return qf(Kf({},e),{[l]:[...e[l].slice(0,c),...e[l].slice(c+1)],[d]:[...e[d].slice(0,u+m),h,...e[d].slice(u+m)]})}function Zf(e,t){return Xf(e,t,Jf)}var Qf=`__default__`,$f=class extends fi{constructor(e){super(e);let t=()=>{let t=new Map;for(let n of e.registry.droppables)if(n instanceof gp){let{sortable:e}=n,{group:r}=e,i=t.get(r);i||(i=new Set,t.set(r,i)),i.add(e)}for(let[e,n]of t)t.set(e,new Set(np(n)));return t},n=[e.monitor.addEventListener(`dragover`,(e,n)=>{if(this.disabled)return;let{dragOperation:r}=n,{source:i,target:a}=r;if(!Ff(i)||!Ff(a)||i.sortable===a.sortable)return;let o=t(),s=i.sortable.group===a.sortable.group,c=o.get(i.sortable.group),l=s?c:o.get(a.sortable.group);c&&l&&queueMicrotask(()=>{e.defaultPrevented||n.renderer.rendering.then(()=>{let r=t();for(let[e,t]of o.entries()){let n=Array.from(t).entries();for(let[t,i]of n)if(i.index!==t||i.group!==e||!r.get(e)?.has(i))return}let u=i.sortable.element,d=a.sortable.element;if(!d||!u||!s&&a.id===i.sortable.group)return;let f=np(c),p=s?f:np(l),m=i.sortable.group??Qf,h=a.sortable.group??Qf,g={[m]:f,[h]:p},_=Zf(g,e);if(g===_)return;let v=_[h].indexOf(i.sortable),y=_[h].indexOf(a.sortable);n.collisionObserver.disable(),ep(u,v,d,y),V(()=>{for(let[e,t]of _[m].entries())t.index=e;if(!s)for(let[e,t]of _[h].entries())t.group=a.sortable.group,t.index=e}),n.actions.setDropTarget(i.id).then(()=>n.collisionObserver.enable())})})}),e.monitor.addEventListener(`dragend`,(e,n)=>{if(!e.canceled)return;let{dragOperation:r}=n,{source:i}=r;Ff(i)&&(i.sortable.initialIndex!==i.sortable.index||i.sortable.initialGroup!==i.sortable.group)&&queueMicrotask(()=>{let e=t(),r=e.get(i.sortable.initialGroup);r&&n.renderer.rendering.then(()=>{for(let[t,n]of e.entries()){let e=Array.from(n).entries();for(let[n,r]of e)if(r.index!==n||r.group!==t)return}let t=np(r),n=i.sortable.element,a=t[i.sortable.initialIndex],o=a?.element;a&&o&&n&&(ep(n,a.index,o,i.index),V(()=>{for(let[t,n]of e.entries()){let e=Array.from(n).values();for(let t of e)t.index=t.initialIndex,t.group=t.initialGroup}}))})})})];this.destroy=()=>{for(let e of n)e()}}};function ep(e,t,n,r){let i=r<t?`afterend`:`beforebegin`;n.insertAdjacentElement(i,e)}function tp(e,t){return e.index-t.index}function np(e){return Array.from(e).sort(tp)}var rp=[Lf,$f],ip={duration:250,easing:`cubic-bezier(0.25, 1, 0.5, 1)`,idle:!1},ap=new Zn,op,sp=[W],cp,lp,up,dp,fp,pp;op=[W];var mp=class{constructor(e,t){Nf(this,lp,kf(cp,8,this)),kf(cp,11,this),Nf(this,up),Nf(this,dp),Nf(this,fp,kf(cp,12,this)),kf(cp,15,this),Nf(this,pp),this.register=()=>(V(()=>{var e,t;(e=this.manager)==null||e.registry.register(this.droppable),(t=this.manager)==null||t.registry.register(this.draggable)}),()=>this.unregister()),this.unregister=()=>{V(()=>{var e,t;(e=this.manager)==null||e.registry.unregister(this.droppable),(t=this.manager)==null||t.registry.unregister(this.draggable)})},this.destroy=()=>{V(()=>{this.droppable.destroy(),this.draggable.destroy()})};var n=e,{effects:r=()=>[],group:i,index:a,sensors:o,type:s,transition:c=ip,plugins:l}=n,u=Cf(n,[`effects`,`group`,`index`,`sensors`,`type`,`transition`,`plugins`]);let d=Ya(l,rp);this.droppable=new gp(u,t,this),this.draggable=new hp(Sf(xf({},u),{plugins:d,effects:()=>[()=>{let e=this.manager?.dragOperation.status;e?.initializing&&this.id===this.manager?.dragOperation.source?.id&&ap.clear(this.manager),e?.dragging&&ap.set(this.manager,this.id,U(()=>({initialIndex:this.index,initialGroup:this.group})))},()=>{let{index:e,group:t,manager:n}=this,r=Mf(this,dp),i=Mf(this,up);(e!==r||t!==i)&&(Pf(this,dp,e),Pf(this,up,t),this.animate())},()=>{let{target:e}=this,{isDragSource:t}=this.draggable;(this.draggable.pluginConfig(Vl)?.feedback??`default`)===`move`&&t&&(this.droppable.disabled=!e)},...r()],type:s,sensors:o}),t,this),Pf(this,pp,u.element),this.manager=t,this.index=a,Pf(this,dp,a),this.group=i,Pf(this,up,i),this.type=s,this.transition=c}get initialIndex(){return ap.get(this.manager,this.id)?.initialIndex??this.index}get initialGroup(){return ap.get(this.manager,this.id)?.initialGroup??this.group}animate(){U(()=>{let{manager:e,transition:t}=this,{shape:n}=this.droppable;if(!e)return;let{idle:r}=e.dragOperation.status;n&&t&&(!r||t.idle)&&e.renderer.rendering.then(()=>{let{element:r}=this;if(!r)return;for(let e of r.getAnimations())`transitionProperty`in e&&(e.transitionProperty===`transform`||e.transitionProperty===`translate`||e.transitionProperty===`scale`)&&e.cancel();let i=this.refreshShape();if(!i)return;let a={x:n.boundingRectangle.left-i.boundingRectangle.left,y:n.boundingRectangle.top-i.boundingRectangle.top},{translate:o}=Ss(r),s=Ws(r,o,!1),c=Ws(r,o);if(a.x||a.y){let n=wo(so(r))?Sf(xf({},t),{duration:0}):t;Us({element:r,keyframes:{translate:[`${s.x+a.x}px ${s.y+a.y}px ${s.z}`,`${c.x}px ${c.y}px ${c.z}`]},options:n}).then(()=>{e.dragOperation.status.dragging||(this.droppable.shape=void 0)})}})})}get manager(){return this.draggable.manager}set manager(e){V(()=>{this.draggable.manager=e,this.droppable.manager=e})}set element(e){V(()=>{let t=Mf(this,pp),n=this.droppable.element,r=this.draggable.element;(!n||n===t)&&(this.droppable.element=e),(!r||r===t)&&(this.draggable.element=e),Pf(this,pp,e)})}get element(){let e=Mf(this,pp);if(e)return Ao.get(e)??e??this.droppable.element}set target(e){this.droppable.element=e}get target(){return this.droppable.element}set source(e){this.draggable.element=e}get source(){return this.draggable.element}get disabled(){return this.draggable.disabled&&this.droppable.disabled}set plugins(e){this.draggable.plugins=Ya(e,rp)}set disabled(e){V(()=>{this.droppable.disabled=e,this.draggable.disabled=e})}set data(e){V(()=>{this.droppable.data=e,this.draggable.data=e})}set handle(e){this.draggable.handle=e}set id(e){this.droppable.id=e,this.draggable.id=e}get id(){return this.droppable.id}set sensors(e){this.draggable.sensors=e}set modifiers(e){this.draggable.modifiers=e}set collisionPriority(e){this.droppable.collisionPriority=e}set collisionDetector(e){this.droppable.collisionDetector=e??lc}set alignment(e){this.draggable.alignment=e}get alignment(){return this.draggable.alignment}set type(e){V(()=>{this.droppable.type=e,this.draggable.type=e})}get type(){return this.draggable.type}set accept(e){this.droppable.accept=e}get accept(){return this.droppable.accept}get isDropTarget(){return this.droppable.isDropTarget}get isDragSource(){return this.draggable.isDragSource}get isDragging(){return this.draggable.isDragging}get isDropping(){return this.draggable.isDropping}get status(){return this.draggable.status}refreshShape(){return this.droppable.refreshShape()}accepts(e){return this.droppable.accepts(e)}};cp=wf(),lp=new WeakMap,up=new WeakMap,dp=new WeakMap,fp=new WeakMap,pp=new WeakMap,Af(cp,4,`index`,sp,mp,lp),Af(cp,4,`group`,op,mp,fp),Of(cp,mp);var hp=class extends Ju{constructor(e,t,n){super(e,t),this.sortable=n}get index(){return this.sortable.index}get initialIndex(){return this.sortable.initialIndex}get group(){return this.sortable.group}get initialGroup(){return this.sortable.initialGroup}},gp=class extends ad{constructor(e,t,n){super(e,t),this.sortable=n}get index(){return this.sortable.index}get group(){return this.sortable.group}},_p=Object.defineProperty,vp=Object.defineProperties,yp=Object.getOwnPropertyDescriptors,bp=Object.getOwnPropertySymbols,xp=Object.prototype.hasOwnProperty,Sp=Object.prototype.propertyIsEnumerable,Cp=(e,t,n)=>t in e?_p(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,wp=(e,t)=>{for(var n in t||={})xp.call(t,n)&&Cp(e,n,t[n]);if(bp)for(var n of bp(t))Sp.call(t,n)&&Cp(e,n,t[n]);return e},Tp=(e,t)=>vp(e,yp(t));function Ep(e){let{accept:t,collisionDetector:n,collisionPriority:r,id:i,data:a,element:o,handle:s,index:c,group:l,disabled:u,modifiers:d,sensors:f,target:p,type:m,plugins:h}=e,g=wp(wp({},ip),e.transition),_=jd(t=>new mp(Tp(wp({},e),{transition:g,register:!1,handle:sd(s),element:sd(o),target:sd(p)}),t)),v=ud(_,Dp);return Q(i,()=>_.id=i),cd(()=>{V(()=>{_.group=l,_.index=c})},[_,l,c]),Q(m,()=>_.type=m),Q(t,()=>_.accept=t,void 0,wn),Q(a,()=>a&&(_.data=a)),Q(c,()=>{_.manager?.dragOperation.status.idle&&g?.idle&&_.refreshShape()},dd),pd(s,e=>_.handle=e),pd(o,e=>_.element=e),pd(p,e=>_.target=e),Q(u,()=>_.disabled=u===!0),Q(f,()=>_.sensors=f),Q(n,()=>_.collisionDetector=n),Q(r,()=>_.collisionPriority=r),Q(h,()=>_.plugins=h,void 0,wn),Q(g,()=>_.transition=g,void 0,wn),Q(d,()=>_.modifiers=d,void 0,wn),Q(e.alignment,()=>_.alignment=e.alignment),{sortable:v,get isDragging(){return v.isDragging},get isDropping(){return v.isDropping},get isDragSource(){return v.isDragSource},get isDropTarget(){return v.isDropTarget},handleRef:(0,z.useCallback)(e=>{_.handle=e??void 0},[_]),ref:(0,z.useCallback)(e=>{(e||!_.element?.isConnected||_.manager?.dragOperation.status.idle)&&(_.element=e??void 0)},[_]),sourceRef:(0,z.useCallback)(e=>{(e||!_.source?.isConnected||_.manager?.dragOperation.status.idle)&&(_.source=e??void 0)},[_]),targetRef:(0,z.useCallback)(e=>{(e||!_.target?.isConnected||_.manager?.dragOperation.status.idle)&&(_.target=e??void 0)},[_])}}function Dp(e,t,n){return!(e!==`isDragSource`||n||!t)}function Op(e){return typeof e==`object`?e.key:e}function kp(e,t){let n=e.length;return new Proxy(e,{get(e,r,i){if(typeof r==`string`){let i=r.charCodeAt(0);if(i>=48&&i<=57){let i=+r;if(Number.isInteger(i)&&i>=0&&i<n){let n=e[i];if(typeof n!=`object`){let r=t[i*2];n=e[i]={index:i,key:n,start:r,size:t[i*2+1],end:r+t[i*2+1],lane:0}}return n}}if(r===`length`)return n}return Reflect.get(e,r,i)}})}function Ap(e,t,n){let r=n.initialDeps??[],i,a=!0;function o(){let o=e();return o.length!==r.length||o.some((e,t)=>r[t]!==e)?(r=o,i=t(...o),n?.onChange&&!(a&&n.skipInitialOnChange)&&n.onChange(i),a=!1,i):i}return o.updateDeps=e=>{r=e},o}function jp(e,t){if(e===void 0)throw Error(`Unexpected undefined${t?`: ${t}`:``}`);return e}var Mp=(e,t)=>Math.abs(e-t)<1.01,Np=(e,t,n)=>{let r;return Object.assign(function(...i){e.clearTimeout(r),r=e.setTimeout(()=>t.apply(this,i),n)},{cancel:()=>{e.clearTimeout(r)}})},Pp,Fp=()=>{if(Pp!==void 0)return Pp;if(typeof navigator>`u`)return Pp=!1;if(/iP(hone|od|ad)/.test(navigator.userAgent))return Pp=!0;let e=navigator.maxTouchPoints;return Pp=navigator.platform===`MacIntel`&&e!==void 0&&e>0},Ip=e=>{let{offsetWidth:t,offsetHeight:n}=e;return{width:t,height:n}},Lp=e=>e,Rp=e=>{let t=Math.max(e.startIndex-e.overscan,0),n=Math.min(e.endIndex+e.overscan,e.count-1)-t+1,r=Array(n);for(let e=0;e<n;e++)r[e]=t+e;return r},zp=(e,t)=>{let n=e.scrollElement;if(!n)return;let r=e.targetWindow;if(!r)return;let i=e=>{let{width:n,height:r}=e;t({width:Math.round(n),height:Math.round(r)})};if(i(Ip(n)),!r.ResizeObserver)return()=>{};let a=new r.ResizeObserver(t=>{let r=()=>{let e=t[0];if(e?.borderBoxSize){let t=e.borderBoxSize[0];if(t){i({width:t.inlineSize,height:t.blockSize});return}}i(Ip(n))};e.options.useAnimationFrameWithResizeObserver?requestAnimationFrame(r):r()});return a.observe(n,{box:`border-box`}),()=>{a.unobserve(n)}},Bp={passive:!0},Vp=(e,t)=>{let n=e.scrollElement;if(!n)return;let r=()=>{t({width:n.innerWidth,height:n.innerHeight})};return r(),n.addEventListener(`resize`,r,Bp),()=>{n.removeEventListener(`resize`,r)}},Hp=typeof window>`u`||`onscrollend`in window,Up=(e,t,n)=>{let r=e.scrollElement;if(!r)return;let i=e.targetWindow;if(!i)return;let a=e.options.useScrollendEvent&&Hp,o=0,s=a?null:Np(i,()=>t(n(r),!1),e.options.isScrollingResetDelay),c=e=>()=>{o=n(r),s?.(),t(o,e)},l=c(!0),u=c(!1);return r.addEventListener(`scroll`,l,Bp),a&&r.addEventListener(`scrollend`,u,Bp),()=>{r.removeEventListener(`scroll`,l),a&&r.removeEventListener(`scrollend`,u),s?.cancel()}},Wp=(e,t)=>Up(e,t,t=>{let{horizontal:n,isRtl:r}=e.options;return n?t.scrollLeft*(r&&-1||1):t.scrollTop}),Gp=(e,t)=>Up(e,t,t=>e.options.horizontal?t.scrollX:t.scrollY),Kp=(e,t,n)=>{if(n.options.useCachedMeasurements){let t=n.indexFromElement(e),r=n.options.getItemKey(t);return n.itemSizeCache.get(r)??n.options.estimateSize(t)}if(t?.borderBoxSize){let e=t.borderBoxSize[0];if(e)return Math.round(e[n.options.horizontal?`inlineSize`:`blockSize`])}if(!t){let t=n.indexFromElement(e),r=n.options.getItemKey(t),i=n.itemSizeCache.get(r);if(i!==void 0)return i}return e[n.options.horizontal?`offsetWidth`:`offsetHeight`]},qp=(e,{adjustments:t=0,behavior:n},r)=>{var i,a;(a=(i=r.scrollElement)?.scrollTo)==null||a.call(i,{[r.options.horizontal?`left`:`top`]:e+t,behavior:n})},Jp=qp,Yp=qp;function Xp(e,t,n,r){if(t===0)return!1;let i=r(0),a=new Set,o=0;for(;o<e;){let e=n(o);if(e===i)break;a.add(e),o++}let s=e-o;if(s===0||s>=t)return!1;for(let e=0;e<s;e++)if(r(e)!==n(o+e))return!1;for(let e=s;e<t;e++)if(a.has(r(e)))return!1;return!0}var Zp=class{constructor(e){this.unsubs=[],this.scrollElement=null,this.targetWindow=null,this.isScrolling=!1,this.scrollState=null,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache=new Map,this.itemSizeCacheVersion=0,this.laneAssignments=new Map,this.pendingMin=null,this.prevLanes=void 0,this.lanesChangedFlag=!1,this.lanesSettling=!1,this.pendingScrollAnchor=null,this.scrollRect=null,this.scrollOffset=null,this.scrollDirection=null,this.scrollAdjustments=0,this._iosDeferredAdjustment=0,this._iosTouching=!1,this._iosJustTouchEnded=!1,this._iosTouchEndTimerId=null,this._intendedScrollOffset=null,this._clampedAdjustment=null,this.elementsCache=new Map,this.now=()=>{var e;return((e=this.targetWindow?.performance)?.now)?.call(e)??Date.now()},this.observer=(()=>{let e=null,t=()=>e||(!this.targetWindow||!this.targetWindow.ResizeObserver?null:e=new this.targetWindow.ResizeObserver(e=>{e.forEach(e=>{let t=()=>{let t=e.target,n=this.indexFromElement(t);if(!t.isConnected){this.observer.unobserve(t);for(let[e,n]of this.elementsCache)if(n===t){this.elementsCache.delete(e);break}return}this.isIndexInRange(n)&&this.shouldMeasureDuringScroll(n)&&this.resizeItem(n,this.options.measureElement(t,e,this))};this.options.useAnimationFrameWithResizeObserver?requestAnimationFrame(t):t()})}));return{disconnect:()=>{var n;(n=t())==null||n.disconnect(),e=null},observe:e=>t()?.observe(e,{box:`border-box`}),unobserve:e=>t()?.unobserve(e)}})(),this.range=null,this.setOptions=e=>{let t={debug:!1,initialOffset:0,overscan:1,paddingStart:0,paddingEnd:0,scrollPaddingStart:0,scrollPaddingEnd:0,horizontal:!1,getItemKey:Lp,rangeExtractor:Rp,onChange:()=>{},measureElement:Kp,initialRect:{width:0,height:0},scrollMargin:0,gap:0,indexAttribute:`data-index`,initialMeasurementsCache:[],lanes:1,anchorTo:`start`,followOnAppend:!1,scrollEndThreshold:1,isScrollingResetDelay:150,enabled:!0,isRtl:!1,useScrollendEvent:!1,useAnimationFrameWithResizeObserver:!1,laneAssignmentMode:`estimate`,useCachedMeasurements:!1};for(let n in e){let r=e[n];r!==void 0&&(t[n]=r)}let n=this.options,r=null,i=null,a=!1;if(n!==void 0&&n.enabled&&t.enabled&&t.anchorTo===`end`&&this.scrollElement!==null){let e=n.count,o=t.count,s=this.getMeasurements(),c=this._singleLaneMeasurements?.items??s,l=e=>Op(c[e]),u=e>0?l(0):null,d=e>0?l(e-1):null;if(o!==e||e>0&&o>0&&(t.getItemKey(0)!==u||t.getItemKey(o-1)!==d)){a=!0;let c=e>0?this.getVirtualItemForOffset(this.getScrollOffset())??s[0]:null;c&&(r=[c.key,this.getScrollOffset()-c.start]);let u=t.followOnAppend===!0?`auto`:t.followOnAppend||null;u&&o>0&&this.isAtEnd(n.scrollEndThreshold)&&(e===0||t.getItemKey(o-1)!==d)&&(o>e||Xp(e,o,l,t.getItemKey))&&(i=u)}}this.options=t,a&&(this.pendingMin=0,this.itemSizeCacheVersion++);let o=!1,s=0;if(r&&this.scrollOffset!==null){let[e,t]=r,n=this.getMeasurements(),{count:a,getItemKey:c}=this.options,l=0;for(;l<a&&c(l)!==e;)l++;if(l<a){let e=n[l];if(e){let n=Math.max(0,e.start+t);!i&&n!==this.scrollOffset&&(s=n-this.scrollOffset,this.scrollOffset=n,o=!0)}}}(o||i)&&(this.pendingScrollAnchor=[o?r[0]:null,o?r[1]:0,i,s])},this.notify=e=>{var t,n;(n=(t=this.options).onChange)==null||n.call(t,this,e)},this.maybeNotify=Ap(()=>(this.calculateRange(),[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]),e=>{this.notify(e)},{key:!1,debug:()=>this.options.debug,initialDeps:[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]}),this.cleanup=()=>{this.unsubs.filter(Boolean).forEach(e=>e()),this.unsubs=[],this.observer.disconnect(),this.rafId!=null&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),this.scrollState=null,this.isScrolling=!1,this.scrollDirection=null,this._iosDeferredAdjustment=0,this._iosTouching=!1,this._iosJustTouchEnded=!1,this._clampedAdjustment=null,this.scrollElement=null,this.targetWindow=null},this._didMount=()=>()=>{this.cleanup()},this._willUpdate=()=>{let e=this.options.enabled?this.options.getScrollElement():null;if(this.scrollElement!==e){if(this.cleanup(),!e){this.maybeNotify();return}if(this.scrollElement=e,this.targetWindow=this.scrollElement&&`ownerDocument`in this.scrollElement?this.scrollElement.ownerDocument.defaultView:this.scrollElement?.window??null,this.elementsCache.forEach(e=>{this.observer.observe(e)}),this.unsubs.push(this.options.observeElementRect(this,e=>{this.scrollRect=e,this.maybeNotify()})),this.unsubs.push(this.options.observeElementOffset(this,(e,t)=>{if(t&&this._intendedScrollOffset===null&&e===this.scrollOffset)return;this._intendedScrollOffset!==null&&Math.abs(e-this._intendedScrollOffset)<1.5?e=this._intendedScrollOffset:this.scrollState?.index!=null&&this.scrollState.hasReachedTarget&&!Mp(e,this.scrollState.lastTargetOffset)&&!Mp(e,this.getScrollStateTarget(this.scrollState))&&(this._clampedAdjustment===null||Math.abs(e-this._clampedAdjustment.maxAtWrite)>=1.5)&&(this.scrollState=null),this._intendedScrollOffset=null,this._clampedAdjustment!==null&&Math.abs(e-this._clampedAdjustment.maxAtWrite)>=1.5&&(this._clampedAdjustment=null),this.scrollAdjustments=0;let n=this.getScrollOffset();this.scrollDirection=t?n===e?this.scrollDirection:n<e?`forward`:`backward`:null,this.scrollOffset=e,this.isScrolling=t,this._flushIosDeferredIfReady(),this.scrollState&&this.scheduleScrollReconcile(),this.maybeNotify()})),`addEventListener`in this.scrollElement){let e=this.scrollElement,t=()=>{this._iosTouching=!0,this._iosJustTouchEnded=!1,this._iosTouchEndTimerId!==null&&this.targetWindow!=null&&(this.targetWindow.clearTimeout(this._iosTouchEndTimerId),this._iosTouchEndTimerId=null)},n=()=>{this._iosTouching=!1,Fp()&&this.targetWindow!=null&&(this._iosJustTouchEnded=!0,this._iosTouchEndTimerId=this.targetWindow.setTimeout(()=>{this._iosJustTouchEnded=!1,this._iosTouchEndTimerId=null,this._flushIosDeferredIfReady()},150))};e.addEventListener(`touchstart`,t,Bp),e.addEventListener(`touchend`,n,Bp),this.unsubs.push(()=>{e.removeEventListener(`touchstart`,t),e.removeEventListener(`touchend`,n),this._iosTouchEndTimerId!==null&&this.targetWindow!=null&&(this.targetWindow.clearTimeout(this._iosTouchEndTimerId),this._iosTouchEndTimerId=null)})}this._scrollToOffset(this.getScrollOffset(),{adjustments:void 0,behavior:void 0})}let t=this.pendingScrollAnchor;if(this.pendingScrollAnchor=null,t&&this.scrollElement&&this.options.enabled){let[e,n,r,i]=t;e!==null&&!r&&(Fp()&&(this.isScrolling||this._iosTouching||this._iosJustTouchEnded)?i!==0&&(this._iosDeferredAdjustment+=i):this.scrollState?.behavior===`smooth`&&!Mp(this.getScrollOffset()-i,this.scrollState.lastTargetOffset)||this._scrollToOffset(this.getScrollOffset(),{adjustments:void 0,behavior:void 0})),r&&this.scrollToEnd({behavior:r})}this._retryClampedAdjustment()},this._retryClampedAdjustment=()=>{if(this._clampedAdjustment===null||!this.scrollElement||!this.options.enabled)return;let{target:e,maxAtWrite:t}=this._clampedAdjustment,n=this.getMaxScrollOffset();n>t+.5&&(this._clampedAdjustment=e>n+.5?{target:e,maxAtWrite:n}:null,this._scrollToOffset(e,{adjustments:void 0,behavior:void 0}))},this._flushIosDeferredIfReady=()=>{if(this._iosDeferredAdjustment===0||this.isScrolling||this._iosTouching||this._iosJustTouchEnded)return;let e=this.getScrollOffset(),t=this.getMaxScrollOffset();if(e<0||e>t)return;if(this._iosDeferredAdjustment<0&&e>=t-1){this._iosDeferredAdjustment=0;return}let n=this._iosDeferredAdjustment;this._iosDeferredAdjustment=0,this._scrollToOffset(e,{adjustments:this.scrollAdjustments+=n,behavior:void 0})},this.rafId=null,this.getSize=()=>this.options.enabled?(this.scrollRect=this.scrollRect??this.options.initialRect,this.scrollRect[this.options.horizontal?`width`:`height`]):(this.scrollRect=null,0),this.getScrollOffset=()=>this.options.enabled?(this.scrollOffset=this.scrollOffset??(typeof this.options.initialOffset==`function`?this.options.initialOffset():this.options.initialOffset),this.scrollOffset):(this.scrollOffset=null,0),this.getMeasurementOptions=Ap(()=>[this.options.count,this.options.paddingStart,this.options.scrollMargin,this.options.getItemKey,this.options.enabled,this.options.lanes,this.options.laneAssignmentMode,this.options.gap],(e,t,n,r,i,a,o,s)=>(this.prevLanes!==void 0&&this.prevLanes!==a&&(this.lanesChangedFlag=!0),this.prevLanes=a,this.pendingMin=null,{count:e,paddingStart:t,scrollMargin:n,getItemKey:r,enabled:i,lanes:a,laneAssignmentMode:o,gap:s}),{key:!1}),this.isIndexInRange=e=>e>=0&&e<this.options.count,this.getMeasurements=Ap(()=>[this.getMeasurementOptions(),this.itemSizeCacheVersion],({count:e,paddingStart:t,scrollMargin:n,getItemKey:r,enabled:i,lanes:a,laneAssignmentMode:o,gap:s},c)=>{let l=this.itemSizeCache;if(!i)return this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),[];if(this.laneAssignments.size>e)for(let t of this.laneAssignments.keys())t>=e&&this.laneAssignments.delete(t);this.lanesChangedFlag&&(this.lanesChangedFlag=!1,this.lanesSettling=!0,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.pendingMin=null),this.measurementsCache.length===0&&!this.lanesSettling&&(this.measurementsCache=this.options.initialMeasurementsCache,this.measurementsCache.forEach(e=>{this.itemSizeCache.set(e.key,e.size)}));let u=this.lanesSettling?0:this.pendingMin??0;if(this.pendingMin=null,this.lanesSettling&&this.measurementsCache.length===e&&(this.lanesSettling=!1),a===1){let i=e*2,a=this._singleLaneMeasurements?.flat;if(!a||a.length<i){let e=new Float64Array(i);a&&u>0&&e.set(a.subarray(0,u*2)),a=e}let o=u===0?Array(e):this._singleLaneMeasurements.items.slice(),c;if(u===0)c=t+n;else{let e=u-1;c=a[e*2]+a[e*2+1]+s}for(let t=u;t<e;t++){let e=r(t);o[t]=e;let n=l.get(e),i=typeof n==`number`?n:this.options.estimateSize(t);a[t*2]=c,a[t*2+1]=i,c+=i+s}this._singleLaneMeasurements={flat:a,items:o};let d=kp(o,a);return this.measurementsCache=d,d}let d=this.measurementsCache.slice(0,u),f=Array(a).fill(void 0),p=new Float64Array(a),m=0;for(let e=0;e<u;e++){let t=d[e];t&&(f[t.lane]===void 0&&m++,f[t.lane]=e,p[t.lane]=t.end)}for(let i=u;i<e;i++){let e=r(i),c=this.laneAssignments.get(i),u,h,g=o===`estimate`||l.has(e);if(c!==void 0&&this.options.lanes>1){u=c;let e=f[u],r=e===void 0?void 0:d[e];h=r?r.end+s:t+n}else if(m===a){let e=0,t=p[0],n=f[0];for(let r=1;r<a;r++){let i=p[r];(i<t||i===t&&f[r]<n)&&(e=r,t=i,n=f[r])}u=e,h=t+s,g&&this.laneAssignments.set(i,u)}else u=i%this.options.lanes,h=t+n,g&&this.laneAssignments.set(i,u);let _=l.get(e),v=typeof _==`number`?_:this.options.estimateSize(i),y=h+v;d[i]={index:i,start:h,size:v,end:y,key:e,lane:u},f[u]===void 0&&m++,f[u]=i,p[u]=y}return this.measurementsCache=d,d},{key:!1,debug:()=>this.options.debug}),this.calculateRange=Ap(()=>[this.getMeasurements(),this.getSize(),this.getScrollOffset(),this.options.lanes],(e,t,n,r)=>e.length===0||t===0?(this.range=null,null):(this.range=em(e,t,n,r,r===1&&this._singleLaneMeasurements!==null?this._singleLaneMeasurements.flat:null),this.range),{key:!1,debug:()=>this.options.debug}),this.getVirtualIndexes=Ap(()=>{let e=null,t=null,n=this.calculateRange();return n&&(e=n.startIndex,t=n.endIndex),this.maybeNotify.updateDeps([this.isScrolling,e,t]),[this.options.rangeExtractor,this.options.overscan,this.options.count,e,t]},(e,t,n,r,i)=>r===null||i===null?[]:e({startIndex:r,endIndex:i,overscan:t,count:n}),{key:!1,debug:()=>this.options.debug}),this.indexFromElement=e=>{let t=this.options.indexAttribute,n=e.getAttribute(t);return n?parseInt(n,10):(console.warn(`Missing attribute name '${t}={index}' on measured element.`),-1)},this.shouldMeasureDuringScroll=e=>{if(!this.scrollState||this.scrollState.behavior!==`smooth`)return!0;let t=this.scrollState.index??this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;if(t!==void 0&&this.range){let n=Math.max(this.options.overscan,Math.ceil((this.range.endIndex-this.range.startIndex)/2)),r=Math.max(0,t-n),i=Math.min(this.options.count-1,t+n);return e>=r&&e<=i}return!0},this.measureElement=e=>{if(!e){this.elementsCache.forEach((e,t)=>{e.isConnected||(this.observer.unobserve(e),this.elementsCache.delete(t))});return}let t=this.indexFromElement(e);if(!this.isIndexInRange(t))return;let n=this.options.getItemKey(t),r=this.elementsCache.get(n);r!==e&&(r&&this.observer.unobserve(r),this.observer.observe(e),this.elementsCache.set(n,e)),e.isConnected&&(!this.isScrolling||this.scrollState)&&this.shouldMeasureDuringScroll(t)&&this.resizeItem(t,this.options.measureElement(e,void 0,this))},this.resizeItem=(e,t)=>{if(!this.isIndexInRange(e))return;let n,r,i,a=this._singleLaneMeasurements?.flat;if(this.options.lanes===1&&a!=null)i=this.options.getItemKey(e),r=a[e*2],n=a[e*2+1];else{let t=this.measurementsCache[e];if(!t)return;i=t.key,r=t.start,n=t.size}let o=this.itemSizeCache.get(i)??n,s=t-o;if(s!==0){let a=this.options.anchorTo===`end`&&this.scrollState?.behavior!==`smooth`&&this.getVirtualDistanceFromEnd()<=this.options.scrollEndThreshold,c=a?this.getTotalSize():0,l=this.getScrollOffset()+this.scrollAdjustments,u=this.itemSizeCache.has(i)?r+o<=l&&this.scrollDirection!==`backward`:r<l,d=this.scrollState?.behavior!==`smooth`&&(this.shouldAdjustScrollPositionOnItemSizeChange===void 0?u:this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e]??{index:e,key:i,start:r,size:n,end:r+n,lane:0},s,this));(this.pendingMin===null||e<this.pendingMin)&&(this.pendingMin=e),this.itemSizeCache.set(i,t),this.itemSizeCacheVersion++;let f=!1;a?f=this.applyScrollAdjustment(this.getTotalSize()-c):d&&(f=this.applyScrollAdjustment(s)),this.notify(f),this._retryClampedAdjustment()}},this.getVirtualItems=Ap(()=>[this.getVirtualIndexes(),this.getMeasurements()],(e,t)=>{let n=[];for(let r=0,i=e.length;r<i;r++){let i=t[e[r]];n.push(i)}return n},{key:!1,debug:()=>this.options.debug}),this.getVirtualItemForOffset=e=>{let t=this.getMeasurements();if(t.length===0)return;let n=this._singleLaneMeasurements?.flat,r=this.options.lanes===1&&n!=null;return jp(t[Qp(0,t.length-1,r?e=>n[e*2]:e=>jp(t[e]).start,e)])},this.getMaxScrollOffset=()=>{if(!this.scrollElement)return 0;if(`scrollHeight`in this.scrollElement)return this.options.horizontal?this.scrollElement.scrollWidth-this.scrollElement.clientWidth:this.scrollElement.scrollHeight-this.scrollElement.clientHeight;{let e=this.scrollElement.document.documentElement;return this.options.horizontal?e.scrollWidth-this.scrollElement.innerWidth:e.scrollHeight-this.scrollElement.innerHeight}},this.getVirtualDistanceFromEnd=()=>Math.max(this.getTotalSize()-this.getSize()-this.getScrollOffset(),0),this.getDistanceFromEnd=()=>Math.max(this.getMaxScrollOffset()-this.getScrollOffset(),0),this.isAtEnd=(e=this.options.scrollEndThreshold)=>this.getDistanceFromEnd()<=e,this.getOffsetForAlignment=(e,t,n=0)=>{if(!this.scrollElement)return 0;let r=this.getSize(),i=this.getScrollOffset();t===`auto`&&(t=e>=i+r?`end`:`start`),t===`center`?e+=(n-r)/2:t===`end`&&(e-=r);let a=this.getMaxScrollOffset();return Math.max(Math.min(a,e),0)},this.getOffsetForIndex=(e,t=`auto`)=>{e=Math.max(0,Math.min(e,this.options.count-1));let n=this.getSize(),r=this.getScrollOffset(),i=this.measurementsCache[e];if(!i)return;if(t===`auto`){if(i.end>=r+n-this.options.scrollPaddingEnd)t=`end`;else if(i.start<=r+this.options.scrollPaddingStart)t=`start`;else return[r,t]}if(t===`end`&&e===this.options.count-1){let e=this.getMaxScrollOffset(),n=e-this.options.paddingEnd+this.options.scrollPaddingEnd;return[Math.max(Math.min(n,e),0),t]}let a=t===`end`?i.end+this.options.scrollPaddingEnd:i.start-this.options.scrollPaddingStart;return[this.getOffsetForAlignment(a,t,i.size),t]},this.scrollToOffset=(e,{align:t=`start`,behavior:n=`auto`}={})=>{this._iosDeferredAdjustment=0;let r=this.getOffsetForAlignment(e,t),i=this.now();this.scrollState={index:null,align:t,behavior:n,startedAt:i,lastTargetOffset:r,stableFrames:0,hasReachedTarget:!1},this._scrollToOffset(r,{adjustments:void 0,behavior:n}),this.scheduleScrollReconcile()},this.scrollToIndex=(e,{align:t=`auto`,behavior:n=`auto`}={})=>{this._iosDeferredAdjustment=0,e=Math.max(0,Math.min(e,this.options.count-1));let r=this.getOffsetForIndex(e,t);if(!r)return;let[i,a]=r,o=this.now();this.scrollState={index:e,align:a,behavior:n,startedAt:o,lastTargetOffset:i,stableFrames:0,hasReachedTarget:Mp(i,this.getScrollOffset())},this._scrollToOffset(i,{adjustments:void 0,behavior:n}),this.scheduleScrollReconcile()},this.scrollBy=(e,{behavior:t=`auto`}={})=>{let n=this.getScrollOffset()+e,r=this.now();this.scrollState={index:null,align:`start`,behavior:t,startedAt:r,lastTargetOffset:n,stableFrames:0,hasReachedTarget:!1},this._scrollToOffset(n,{adjustments:void 0,behavior:t}),this.scheduleScrollReconcile()},this.scrollToEnd=({behavior:e=`auto`}={})=>{if(this.options.count>0){this._iosDeferredAdjustment=0;let t=Math.max(this.getMaxScrollOffset(),0);this.scrollState={index:this.options.count-1,align:`end`,behavior:e,toEnd:!0,startedAt:this.now(),lastTargetOffset:t,stableFrames:0,hasReachedTarget:Mp(t,this.getScrollOffset())},this._scrollToOffset(t,{adjustments:void 0,behavior:e}),this.scheduleScrollReconcile();return}this.scrollToOffset(Math.max(this.getTotalSize()-this.getSize(),0),{behavior:e})},this.cancelScroll=()=>{this.rafId!=null&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),this.scrollState=null},this.getTotalSize=()=>{let e=this.getMeasurements(),t;if(e.length===0)t=this.options.paddingStart;else if(this.options.lanes===1){let n=e.length-1,r=this._singleLaneMeasurements?.flat;t=r==null?e[n]?.end??0:r[n*2]+r[n*2+1]}else{let n=Array(this.options.lanes).fill(null),r=e.length-1;for(;r>=0&&n.some(e=>e===null);){let t=e[r];n[t.lane]===null&&(n[t.lane]=t.end),r--}t=Math.max(...n.filter(e=>e!==null))}return Math.max(t-this.options.scrollMargin+this.options.paddingEnd,0)},this.takeSnapshot=()=>{let e=[];if(this.itemSizeCache.size===0)return e;let t=this.getMeasurements();for(let n of t)n&&this.itemSizeCache.has(n.key)&&e.push({index:n.index,key:n.key,start:n.start,size:n.size,end:n.end,lane:n.lane});return e},this._scrollToOffset=(e,{adjustments:t,behavior:n})=>{this._intendedScrollOffset=e+(t??0),this.options.scrollToFn(e,{behavior:n,adjustments:t},this)},this.measure=()=>{this.pendingMin=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.itemSizeCacheVersion++,this.notify(!1)},this.setOptions(e)}applyScrollAdjustment(e,t){if(e===0)return!1;if(Fp()&&(this.isScrolling||this._iosTouching||this._iosJustTouchEnded))return this._iosDeferredAdjustment+=e,!1;{let n=this.getScrollOffset()+this.scrollAdjustments+e,r=this.scrollElement,i=r!==null&&(`scrollHeight`in r||`document`in r)?this.getMaxScrollOffset():null;return this._clampedAdjustment=i!==null&&n>i+.5?{target:n,maxAtWrite:i}:null,this._scrollToOffset(this.getScrollOffset(),{adjustments:this.scrollAdjustments+=e,behavior:t}),this.scrollOffset!==null&&(this.scrollOffset+=this.scrollAdjustments,this.scrollOffset<0&&(this.scrollOffset=0),this.scrollAdjustments=0),!0}}scheduleScrollReconcile(){if(!this.targetWindow){this.scrollState=null;return}this.rafId??=this.targetWindow.requestAnimationFrame(()=>{this.rafId=null,this.reconcileScroll()})}getScrollStateTarget(e){let t=e.toEnd?[Math.max(this.getMaxScrollOffset(),0)]:e.index==null?void 0:this.getOffsetForIndex(e.index,e.align);return t?t[0]:e.lastTargetOffset}reconcileScroll(){if(!this.scrollState||!this.scrollElement)return;if(this.now()-this.scrollState.startedAt>5e3){this.scrollState=null;return}let e=this.getScrollStateTarget(this.scrollState),t=this.scrollState.index==null?1:this.options.useAnimationFrameWithResizeObserver?3:2,n=e!==this.scrollState.lastTargetOffset;if(!n&&Mp(e,this.getScrollOffset())){if(this.scrollState.hasReachedTarget=!0,this.scrollState.stableFrames++,this.scrollState.stableFrames>=t){this.getScrollOffset()!==e&&this._scrollToOffset(e,{adjustments:void 0,behavior:`auto`}),this.scrollState=null;return}}else if(this.scrollState.stableFrames=0,n){let t=this.getSize()||600,n=Math.abs(e-this.getScrollOffset()),r=this.scrollState.behavior===`smooth`&&n>t;this.scrollState.lastTargetOffset=e,r?this.scrollState.hasReachedTarget=!1:this.scrollState.behavior=`auto`,this._scrollToOffset(e,{adjustments:void 0,behavior:r?`smooth`:`auto`})}this.scheduleScrollReconcile()}},Qp=(e,t,n,r)=>{for(;e<=t;){let i=(e+t)/2|0,a=n(i);if(a<r)e=i+1;else if(a>r)t=i-1;else return i}return e>0?e-1:0};function $p(e,t,n){let r=0;for(;r<=t;){let i=(r+t)/2|0,a=e[i*2];if(a<n)r=i+1;else if(a>n)t=i-1;else return i}return r>0?r-1:0}function em(e,t,n,r,i){let a=e.length-1;if(e.length<=r)return{startIndex:0,endIndex:a};if(r===1&&i!==null){let e=$p(i,a,n),r=e,o=n+t;for(;r<a&&i[r*2]+i[r*2+1]<o;)r++;return{startIndex:e,endIndex:r}}let o=Qp(0,a,t=>e[t].start,n),s=o;if(r===1)for(;s<a&&e[s].end<n+t;)s++;else if(r>1){let i=Array(r).fill(0);for(;s<a&&i.some(e=>e<n+t);){let t=e[s];i[t.lane]=t.end,s++}let c=Array(r).fill(n+t);for(;o>=0&&c.some(e=>e>=n);){let t=e[o];c[t.lane]=t.start,o--}o=Math.max(0,o-o%r),s=Math.min(a,s+(r-1-s%r))}return{startIndex:o,endIndex:s}}var tm=typeof document<`u`?z.useLayoutEffect:z.useEffect;function nm({useFlushSync:e=!0,directDomUpdates:t=!1,directDomUpdatesMode:n=`transform`,...r}){let i=z.useReducer(e=>e+1,0)[1],a=z.useRef({enabled:t,mode:n,container:null,lastSize:null,lastPositions:new WeakMap,prevRange:null});a.current.enabled=t,a.current.mode=n;let o=z.useRef(!1),s=e=>{let t=a.current;if(!t.enabled||!t.container)return;let n=e.getTotalSize();if(n!==t.lastSize){t.lastSize=n;let r=e.options.horizontal?`width`:`height`;t.container.style[r]=`${n}px`}},c=(e,t,n)=>{let r=a.current,i=!!e.options.horizontal,o=t.start-e.options.scrollMargin;r.lastPositions.get(n)!==o&&(r.lastPositions.set(n,o),r.mode===`transform`?n.style.transform=i?`translate3d(${o}px, 0, 0)`:`translate3d(0, ${o}px, 0)`:n.style[i?`left`:`top`]=`${o}px`)},l=e=>{let t=a.current;if(t.enabled&&t.container){s(e);for(let t of e.getVirtualItems()){let n=e.elementsCache.get(t.key);n&&c(e,t,n)}}},u={...r,onChange:(t,n)=>{var s;let c=a.current,u=!0;if(c.enabled){l(t);let e=t.range,n=c.prevRange;u=!n||n.isScrolling!==t.isScrolling||n.startIndex!==e?.startIndex||n.endIndex!==e?.endIndex,u&&(c.prevRange=e?{startIndex:e.startIndex,endIndex:e.endIndex,isScrolling:t.isScrolling}:null)}u&&(e&&n&&!o.current?(0,rt.flushSync)(i):i()),(s=r.onChange)==null||s.call(r,t,n)}},[d]=z.useState(()=>{let e=new Zp(u),t=e.measureElement;return e.measureElement=n=>{o.current=!0;try{t(n)}finally{o.current=!1}let r=a.current;if(n!==null&&r.enabled&&r.container){let t=e.measurementsCache[e.indexFromElement(n)];t&&c(e,t,n)}},Object.assign(e,{containerRef:t=>{let n=a.current;n.container=t,n.lastSize=null,t!==null&&l(e)}})});return d.setOptions(u),tm(()=>d._didMount(),[]),tm(()=>(s(d),d._willUpdate())),tm(()=>{l(d)}),d}function rm(e){return nm({observeElementRect:zp,observeElementOffset:Wp,scrollToFn:Yp,...e})}var im=e(n(((e,n)=>{(function(t){var r;typeof e==`object`?n.exports=t():typeof define==`function`&&define.amd?define(t):(typeof window<`u`?r=window:typeof global<`u`?r=global:typeof self<`u`&&(r=self),r.objectHash=t())})(function(){return function e(n,r,i){function a(s,c){if(!r[s]){if(!n[s]){var l=typeof t==`function`&&t;if(!c&&l)return l(s,!0);if(o)return o(s,!0);throw Error(`Cannot find module '`+s+`'`)}c=r[s]={exports:{}},n[s][0].call(c.exports,function(e){var t=n[s][1][e];return a(t||e)},c,c.exports,e,n,r,i)}return r[s].exports}for(var o=typeof t==`function`&&t,s=0;s<i.length;s++)a(i[s]);return a}({1:[function(e,t,n){(function(r,i,a,o,s,c,l,u,d){var f=e(`crypto`);function p(e,t){t=g(e,t);var n;return(n=t.algorithm===`passthrough`?new y:f.createHash(t.algorithm)).write===void 0&&(n.write=n.update,n.end=n.update),v(t,n).dispatch(e),n.update||n.end(``),n.digest?n.digest(t.encoding===`buffer`?void 0:t.encoding):(e=n.read(),t.encoding===`buffer`?e:e.toString(t.encoding))}(n=t.exports=p).sha1=function(e){return p(e)},n.keys=function(e){return p(e,{excludeValues:!0,algorithm:`sha1`,encoding:`hex`})},n.MD5=function(e){return p(e,{algorithm:`md5`,encoding:`hex`})},n.keysMD5=function(e){return p(e,{algorithm:`md5`,encoding:`hex`,excludeValues:!0})};var m=f.getHashes?f.getHashes().slice():[`sha1`,`md5`],h=(m.push(`passthrough`),[`buffer`,`hex`,`binary`,`base64`]);function g(e,t){var n={};if(n.algorithm=(t||={}).algorithm||`sha1`,n.encoding=t.encoding||`hex`,n.excludeValues=!!t.excludeValues,n.algorithm=n.algorithm.toLowerCase(),n.encoding=n.encoding.toLowerCase(),n.ignoreUnknown=!0===t.ignoreUnknown,n.respectType=!1!==t.respectType,n.respectFunctionNames=!1!==t.respectFunctionNames,n.respectFunctionProperties=!1!==t.respectFunctionProperties,n.unorderedArrays=!0===t.unorderedArrays,n.unorderedSets=!1!==t.unorderedSets,n.unorderedObjects=!1!==t.unorderedObjects,n.replacer=t.replacer||void 0,n.excludeKeys=t.excludeKeys||void 0,e===void 0)throw Error(`Object argument required.`);for(var r=0;r<m.length;++r)m[r].toLowerCase()===n.algorithm.toLowerCase()&&(n.algorithm=m[r]);if(m.indexOf(n.algorithm)===-1)throw Error(`Algorithm "`+n.algorithm+`"  not supported. supported values: `+m.join(`, `));if(h.indexOf(n.encoding)===-1&&n.algorithm!==`passthrough`)throw Error(`Encoding "`+n.encoding+`"  not supported. supported values: `+h.join(`, `));return n}function _(e){if(typeof e==`function`)return/^function\s+\w*\s*\(\s*\)\s*{\s+\[native code\]\s+}$/i.exec(Function.prototype.toString.call(e))!=null}function v(e,t,n){n||=[];function r(e){return t.update?t.update(e,`utf8`):t.write(e,`utf8`)}return{dispatch:function(t){return this[`_`+((t=e.replacer?e.replacer(t):t)===null?`null`:typeof t)](t)},_object:function(t){var i,o=Object.prototype.toString.call(t),s=/\[object (.*)\]/i.exec(o);if(s=(s=s?s[1]:`unknown:[`+o+`]`).toLowerCase(),0<=(o=n.indexOf(t)))return this.dispatch(`[CIRCULAR:`+o+`]`);if(n.push(t),a!==void 0&&a.isBuffer&&a.isBuffer(t))return r(`buffer:`),r(t);if(s===`object`||s===`function`||s===`asyncfunction`)return o=Object.keys(t),e.unorderedObjects&&(o=o.sort()),!1===e.respectType||_(t)||o.splice(0,0,`prototype`,`__proto__`,`constructor`),e.excludeKeys&&(o=o.filter(function(t){return!e.excludeKeys(t)})),r(`object:`+o.length+`:`),i=this,o.forEach(function(n){i.dispatch(n),r(`:`),e.excludeValues||i.dispatch(t[n]),r(`,`)});if(!this[`_`+s]){if(e.ignoreUnknown)return r(`[`+s+`]`);throw Error(`Unknown object type "`+s+`"`)}this[`_`+s](t)},_array:function(t,i){i=i===void 0?!1!==e.unorderedArrays:i;var a=this;if(r(`array:`+t.length+`:`),!i||t.length<=1)return t.forEach(function(e){return a.dispatch(e)});var o=[],i=t.map(function(t){var r=new y,i=n.slice();return v(e,r,i).dispatch(t),o=o.concat(i.slice(n.length)),r.read().toString()});return n=n.concat(o),i.sort(),this._array(i,!1)},_date:function(e){return r(`date:`+e.toJSON())},_symbol:function(e){return r(`symbol:`+e.toString())},_error:function(e){return r(`error:`+e.toString())},_boolean:function(e){return r(`bool:`+e.toString())},_string:function(e){r(`string:`+e.length+`:`),r(e.toString())},_function:function(t){r(`fn:`),_(t)?this.dispatch(`[native]`):this.dispatch(t.toString()),!1!==e.respectFunctionNames&&this.dispatch(`function-name:`+String(t.name)),e.respectFunctionProperties&&this._object(t)},_number:function(e){return r(`number:`+e.toString())},_xml:function(e){return r(`xml:`+e.toString())},_null:function(){return r(`Null`)},_undefined:function(){return r(`Undefined`)},_regexp:function(e){return r(`regex:`+e.toString())},_uint8array:function(e){return r(`uint8array:`),this.dispatch(Array.prototype.slice.call(e))},_uint8clampedarray:function(e){return r(`uint8clampedarray:`),this.dispatch(Array.prototype.slice.call(e))},_int8array:function(e){return r(`int8array:`),this.dispatch(Array.prototype.slice.call(e))},_uint16array:function(e){return r(`uint16array:`),this.dispatch(Array.prototype.slice.call(e))},_int16array:function(e){return r(`int16array:`),this.dispatch(Array.prototype.slice.call(e))},_uint32array:function(e){return r(`uint32array:`),this.dispatch(Array.prototype.slice.call(e))},_int32array:function(e){return r(`int32array:`),this.dispatch(Array.prototype.slice.call(e))},_float32array:function(e){return r(`float32array:`),this.dispatch(Array.prototype.slice.call(e))},_float64array:function(e){return r(`float64array:`),this.dispatch(Array.prototype.slice.call(e))},_arraybuffer:function(e){return r(`arraybuffer:`),this.dispatch(new Uint8Array(e))},_url:function(e){return r(`url:`+e.toString())},_map:function(t){return r(`map:`),t=Array.from(t),this._array(t,!1!==e.unorderedSets)},_set:function(t){return r(`set:`),t=Array.from(t),this._array(t,!1!==e.unorderedSets)},_file:function(e){return r(`file:`),this.dispatch([e.name,e.size,e.type,e.lastModfied])},_blob:function(){if(e.ignoreUnknown)return r(`[blob]`);throw Error(`Hashing Blob objects is currently not supported
(see https://github.com/puleos/object-hash/issues/26)
Use "options.replacer" or "options.ignoreUnknown"
`)},_domwindow:function(){return r(`domwindow`)},_bigint:function(e){return r(`bigint:`+e.toString())},_process:function(){return r(`process`)},_timer:function(){return r(`timer`)},_pipe:function(){return r(`pipe`)},_tcp:function(){return r(`tcp`)},_udp:function(){return r(`udp`)},_tty:function(){return r(`tty`)},_statwatcher:function(){return r(`statwatcher`)},_securecontext:function(){return r(`securecontext`)},_connection:function(){return r(`connection`)},_zlib:function(){return r(`zlib`)},_context:function(){return r(`context`)},_nodescript:function(){return r(`nodescript`)},_httpparser:function(){return r(`httpparser`)},_dataview:function(){return r(`dataview`)},_signal:function(){return r(`signal`)},_fsevent:function(){return r(`fsevent`)},_tlswrap:function(){return r(`tlswrap`)}}}function y(){return{buf:``,write:function(e){this.buf+=e},end:function(e){this.buf+=e},read:function(){return this.buf}}}n.writeToStream=function(e,t,n){return n===void 0&&(n=t,t={}),v(t=g(e,t),n).dispatch(e)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/fake_9a5aa49d.js`,`/`)},{buffer:3,crypto:5,lYpoI2:11}],2:[function(e,t,n){(function(e,t,r,i,a,o,s,c,l){(function(e){var t=typeof Uint8Array<`u`?Uint8Array:Array,n=43,r=47,i=48,a=97,o=65,s=45,c=95;function l(e){return e=e.charCodeAt(0),e===n||e===s?62:e===r||e===c?63:e<i?-1:e<i+10?e-i+26+26:e<o+26?e-o:e<a+26?e-a+26:void 0}e.toByteArray=function(e){var n,r;if(0<e.length%4)throw Error(`Invalid string. Length must be a multiple of 4`);var i=e.length,i=e.charAt(i-2)===`=`?2:+(e.charAt(i-1)===`=`),a=new t(3*e.length/4-i),o=0<i?e.length-4:e.length,s=0;function c(e){a[s++]=e}for(n=0;n<o;n+=4)c((16711680&(r=l(e.charAt(n))<<18|l(e.charAt(n+1))<<12|l(e.charAt(n+2))<<6|l(e.charAt(n+3))))>>16),c((65280&r)>>8),c(255&r);return i==2?c(255&(r=l(e.charAt(n))<<2|l(e.charAt(n+1))>>4)):i==1&&(c((r=l(e.charAt(n))<<10|l(e.charAt(n+1))<<4|l(e.charAt(n+2))>>2)>>8&255),c(255&r)),a},e.fromByteArray=function(e){var t,n,r,i,a=e.length%3,o=``;function s(e){return`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`.charAt(e)}for(t=0,r=e.length-a;t<r;t+=3)n=(e[t]<<16)+(e[t+1]<<8)+e[t+2],o+=s((i=n)>>18&63)+s(i>>12&63)+s(i>>6&63)+s(63&i);switch(a){case 1:o=(o+=s((n=e[e.length-1])>>2))+s(n<<4&63)+`==`;break;case 2:o=(o=(o+=s((n=(e[e.length-2]<<8)+e[e.length-1])>>10))+s(n>>4&63))+s(n<<2&63)+`=`}return o}})(n===void 0?this.base64js={}:n)}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/base64-js/lib/b64.js`,`/node_modules/gulp-browserify/node_modules/base64-js/lib`)},{buffer:3,lYpoI2:11}],3:[function(e,t,n){(function(t,r,i,a,o,s,c,l,u){var d=e(`base64-js`),f=e(`ieee754`);function i(e,t,n){if(!(this instanceof i))return new i(e,t,n);var r,a,o,s,c=typeof e;if(t===`base64`&&c==`string`)for(e=(s=e).trim?s.trim():s.replace(/^\s+|\s+$/g,``);e.length%4!=0;)e+=`=`;if(c==`number`)r=A(e);else if(c==`string`)r=i.byteLength(e,t);else{if(c!=`object`)throw Error(`First argument needs to be a number, array or string.`);r=A(e.length)}if(i._useTypedArrays?a=i._augment(new Uint8Array(r)):((a=this).length=r,a._isBuffer=!0),i._useTypedArrays&&typeof e.byteLength==`number`)a._set(e);else if(j(s=e)||i.isBuffer(s)||s&&typeof s==`object`&&typeof s.length==`number`)for(o=0;o<r;o++)i.isBuffer(e)?a[o]=e.readUInt8(o):a[o]=e[o];else if(c==`string`)a.write(e,0,t);else if(c==`number`&&!i._useTypedArrays&&!n)for(o=0;o<r;o++)a[o]=0;return a}function p(e,t,n,r){return i._charsWritten=N(function(e){for(var t=[],n=0;n<e.length;n++)t.push(255&e.charCodeAt(n));return t}(t),e,n,r)}function m(e,t,n,r){return i._charsWritten=N(function(e){for(var t,n,r=[],i=0;i<e.length;i++)n=e.charCodeAt(i),t=n>>8,n%=256,r.push(n),r.push(t);return r}(t),e,n,r)}function h(e,t,n){var r=``;n=Math.min(e.length,n);for(var i=t;i<n;i++)r+=String.fromCharCode(e[i]);return r}function g(e,t,n,r){r||(P(typeof n==`boolean`,`missing or invalid endian`),P(t!=null,`missing offset`),P(t+1<e.length,`Trying to read beyond buffer length`));var i,r=e.length;if(!(r<=t))return n?(i=e[t],t+1<r&&(i|=e[t+1]<<8)):(i=e[t]<<8,t+1<r&&(i|=e[t+1])),i}function _(e,t,n,r){r||(P(typeof n==`boolean`,`missing or invalid endian`),P(t!=null,`missing offset`),P(t+3<e.length,`Trying to read beyond buffer length`));var i,r=e.length;if(!(r<=t))return n?(t+2<r&&(i=e[t+2]<<16),t+1<r&&(i|=e[t+1]<<8),i|=e[t],t+3<r&&(i+=e[t+3]<<24>>>0)):(t+1<r&&(i=e[t+1]<<16),t+2<r&&(i|=e[t+2]<<8),t+3<r&&(i|=e[t+3]),i+=e[t]<<24>>>0),i}function v(e,t,n,r){if(r||(P(typeof n==`boolean`,`missing or invalid endian`),P(t!=null,`missing offset`),P(t+1<e.length,`Trying to read beyond buffer length`)),!(e.length<=t))return r=g(e,t,n,!0),32768&r?-1*(65535-r+1):r}function y(e,t,n,r){if(r||(P(typeof n==`boolean`,`missing or invalid endian`),P(t!=null,`missing offset`),P(t+3<e.length,`Trying to read beyond buffer length`)),!(e.length<=t))return r=_(e,t,n,!0),2147483648&r?-1*(4294967295-r+1):r}function b(e,t,n,r){return r||(P(typeof n==`boolean`,`missing or invalid endian`),P(t+3<e.length,`Trying to read beyond buffer length`)),f.read(e,t,n,23,4)}function x(e,t,n,r){return r||(P(typeof n==`boolean`,`missing or invalid endian`),P(t+7<e.length,`Trying to read beyond buffer length`)),f.read(e,t,n,52,8)}function S(e,t,n,r,i){if(i||(P(t!=null,`missing value`),P(typeof r==`boolean`,`missing or invalid endian`),P(n!=null,`missing offset`),P(n+1<e.length,`trying to write beyond buffer length`),re(t,65535)),i=e.length,!(i<=n))for(var a=0,o=Math.min(i-n,2);a<o;a++)e[n+a]=(t&255<<8*(r?a:1-a))>>>8*(r?a:1-a)}function C(e,t,n,r,i){if(i||(P(t!=null,`missing value`),P(typeof r==`boolean`,`missing or invalid endian`),P(n!=null,`missing offset`),P(n+3<e.length,`trying to write beyond buffer length`),re(t,4294967295)),i=e.length,!(i<=n))for(var a=0,o=Math.min(i-n,4);a<o;a++)e[n+a]=t>>>8*(r?a:3-a)&255}function w(e,t,n,r,i){i||(P(t!=null,`missing value`),P(typeof r==`boolean`,`missing or invalid endian`),P(n!=null,`missing offset`),P(n+1<e.length,`Trying to write beyond buffer length`),ie(t,32767,-32768)),e.length<=n||S(e,0<=t?t:65535+t+1,n,r,i)}function T(e,t,n,r,i){i||(P(t!=null,`missing value`),P(typeof r==`boolean`,`missing or invalid endian`),P(n!=null,`missing offset`),P(n+3<e.length,`Trying to write beyond buffer length`),ie(t,2147483647,-2147483648)),e.length<=n||C(e,0<=t?t:4294967295+t+1,n,r,i)}function E(e,t,n,r,i){i||(P(t!=null,`missing value`),P(typeof r==`boolean`,`missing or invalid endian`),P(n!=null,`missing offset`),P(n+3<e.length,`Trying to write beyond buffer length`),ae(t,34028234663852886e22,-34028234663852886e22)),e.length<=n||f.write(e,t,n,r,23,4)}function D(e,t,n,r,i){i||(P(t!=null,`missing value`),P(typeof r==`boolean`,`missing or invalid endian`),P(n!=null,`missing offset`),P(n+7<e.length,`Trying to write beyond buffer length`),ae(t,17976931348623157e292,-17976931348623157e292)),e.length<=n||f.write(e,t,n,r,52,8)}n.Buffer=i,n.SlowBuffer=i,n.INSPECT_MAX_BYTES=50,i.poolSize=8192,i._useTypedArrays=function(){try{var e=new Uint8Array(new ArrayBuffer(0));return e.foo=function(){return 42},e.foo()===42&&typeof e.subarray==`function`}catch{return!1}}(),i.isEncoding=function(e){switch(String(e).toLowerCase()){case`hex`:case`utf8`:case`utf-8`:case`ascii`:case`binary`:case`base64`:case`raw`:case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return!0;default:return!1}},i.isBuffer=function(e){return!(e==null||!e._isBuffer)},i.byteLength=function(e,t){var n;switch(e+=``,t||`utf8`){case`hex`:n=e.length/2;break;case`utf8`:case`utf-8`:n=te(e).length;break;case`ascii`:case`binary`:case`raw`:n=e.length;break;case`base64`:n=M(e).length;break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:n=2*e.length;break;default:throw Error(`Unknown encoding`)}return n},i.concat=function(e,t){if(P(j(e),`Usage: Buffer.concat(list, [totalLength])
list should be an Array.`),e.length===0)return new i(0);if(e.length===1)return e[0];if(typeof t!=`number`)for(a=t=0;a<e.length;a++)t+=e[a].length;for(var n=new i(t),r=0,a=0;a<e.length;a++){var o=e[a];o.copy(n,r),r+=o.length}return n},i.prototype.write=function(e,t,n,r){isFinite(t)?isFinite(n)||(r=n,n=void 0):(l=r,r=t,t=n,n=l),t=Number(t)||0;var a,o,s,c,l=this.length-t;switch((!n||l<(n=Number(n)))&&(n=l),r=String(r||`utf8`).toLowerCase()){case`hex`:a=function(e,t,n,r){n=Number(n)||0;var a=e.length-n;(!r||a<(r=Number(r)))&&(r=a),P((a=t.length)%2==0,`Invalid hex string`),a/2<r&&(r=a/2);for(var o=0;o<r;o++){var s=parseInt(t.substr(2*o,2),16);P(!isNaN(s),`Invalid hex string`),e[n+o]=s}return i._charsWritten=2*o,o}(this,e,t,n);break;case`utf8`:case`utf-8`:o=this,s=t,c=n,a=i._charsWritten=N(te(e),o,s,c);break;case`ascii`:case`binary`:a=p(this,e,t,n);break;case`base64`:o=this,s=t,c=n,a=i._charsWritten=N(M(e),o,s,c);break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:a=m(this,e,t,n);break;default:throw Error(`Unknown encoding`)}return a},i.prototype.toString=function(e,t,n){var r,i,a,o,s=this;if(e=String(e||`utf8`).toLowerCase(),t=Number(t)||0,(n=n===void 0?s.length:Number(n))===t)return``;switch(e){case`hex`:r=function(e,t,n){var r=e.length;(!t||t<0)&&(t=0),(!n||n<0||r<n)&&(n=r);for(var i=``,a=t;a<n;a++)i+=ee(e[a]);return i}(s,t,n);break;case`utf8`:case`utf-8`:r=function(e,t,n){var r=``,i=``;n=Math.min(e.length,n);for(var a=t;a<n;a++)e[a]<=127?(r+=ne(i)+String.fromCharCode(e[a]),i=``):i+=`%`+e[a].toString(16);return r+ne(i)}(s,t,n);break;case`ascii`:case`binary`:r=h(s,t,n);break;case`base64`:i=s,o=n,r=(a=t)===0&&o===i.length?d.fromByteArray(i):d.fromByteArray(i.slice(a,o));break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:r=function(e,t,n){for(var r=e.slice(t,n),i=``,a=0;a<r.length;a+=2)i+=String.fromCharCode(r[a]+256*r[a+1]);return i}(s,t,n);break;default:throw Error(`Unknown encoding`)}return r},i.prototype.toJSON=function(){return{type:`Buffer`,data:Array.prototype.slice.call(this._arr||this,0)}},i.prototype.copy=function(e,t,n,r){if(t||=0,(r=r||r===0?r:this.length)!==(n||=0)&&e.length!==0&&this.length!==0){P(n<=r,`sourceEnd < sourceStart`),P(0<=t&&t<e.length,`targetStart out of bounds`),P(0<=n&&n<this.length,`sourceStart out of bounds`),P(0<=r&&r<=this.length,`sourceEnd out of bounds`),r>this.length&&(r=this.length);var a=(r=e.length-t<r-n?e.length-t+n:r)-n;if(a<100||!i._useTypedArrays)for(var o=0;o<a;o++)e[o+t]=this[o+n];else e._set(this.subarray(n,n+a),t)}},i.prototype.slice=function(e,t){var n=this.length;if(e=k(e,n,0),t=k(t,n,n),i._useTypedArrays)return i._augment(this.subarray(e,t));for(var r=t-e,a=new i(r,void 0,!0),o=0;o<r;o++)a[o]=this[o+e];return a},i.prototype.get=function(e){return console.log(`.get() is deprecated. Access using array indexes instead.`),this.readUInt8(e)},i.prototype.set=function(e,t){return console.log(`.set() is deprecated. Access using array indexes instead.`),this.writeUInt8(e,t)},i.prototype.readUInt8=function(e,t){if(t||(P(e!=null,`missing offset`),P(e<this.length,`Trying to read beyond buffer length`)),!(e>=this.length))return this[e]},i.prototype.readUInt16LE=function(e,t){return g(this,e,!0,t)},i.prototype.readUInt16BE=function(e,t){return g(this,e,!1,t)},i.prototype.readUInt32LE=function(e,t){return _(this,e,!0,t)},i.prototype.readUInt32BE=function(e,t){return _(this,e,!1,t)},i.prototype.readInt8=function(e,t){if(t||(P(e!=null,`missing offset`),P(e<this.length,`Trying to read beyond buffer length`)),!(e>=this.length))return 128&this[e]?-1*(255-this[e]+1):this[e]},i.prototype.readInt16LE=function(e,t){return v(this,e,!0,t)},i.prototype.readInt16BE=function(e,t){return v(this,e,!1,t)},i.prototype.readInt32LE=function(e,t){return y(this,e,!0,t)},i.prototype.readInt32BE=function(e,t){return y(this,e,!1,t)},i.prototype.readFloatLE=function(e,t){return b(this,e,!0,t)},i.prototype.readFloatBE=function(e,t){return b(this,e,!1,t)},i.prototype.readDoubleLE=function(e,t){return x(this,e,!0,t)},i.prototype.readDoubleBE=function(e,t){return x(this,e,!1,t)},i.prototype.writeUInt8=function(e,t,n){n||(P(e!=null,`missing value`),P(t!=null,`missing offset`),P(t<this.length,`trying to write beyond buffer length`),re(e,255)),t>=this.length||(this[t]=e)},i.prototype.writeUInt16LE=function(e,t,n){S(this,e,t,!0,n)},i.prototype.writeUInt16BE=function(e,t,n){S(this,e,t,!1,n)},i.prototype.writeUInt32LE=function(e,t,n){C(this,e,t,!0,n)},i.prototype.writeUInt32BE=function(e,t,n){C(this,e,t,!1,n)},i.prototype.writeInt8=function(e,t,n){n||(P(e!=null,`missing value`),P(t!=null,`missing offset`),P(t<this.length,`Trying to write beyond buffer length`),ie(e,127,-128)),t>=this.length||(0<=e?this.writeUInt8(e,t,n):this.writeUInt8(255+e+1,t,n))},i.prototype.writeInt16LE=function(e,t,n){w(this,e,t,!0,n)},i.prototype.writeInt16BE=function(e,t,n){w(this,e,t,!1,n)},i.prototype.writeInt32LE=function(e,t,n){T(this,e,t,!0,n)},i.prototype.writeInt32BE=function(e,t,n){T(this,e,t,!1,n)},i.prototype.writeFloatLE=function(e,t,n){E(this,e,t,!0,n)},i.prototype.writeFloatBE=function(e,t,n){E(this,e,t,!1,n)},i.prototype.writeDoubleLE=function(e,t,n){D(this,e,t,!0,n)},i.prototype.writeDoubleBE=function(e,t,n){D(this,e,t,!1,n)},i.prototype.fill=function(e,t,n){if(t||=0,n||=this.length,P(typeof(e=typeof(e||=0)==`string`?e.charCodeAt(0):e)==`number`&&!isNaN(e),`value is not a number`),P(t<=n,`end < start`),n!==t&&this.length!==0){P(0<=t&&t<this.length,`start out of bounds`),P(0<=n&&n<=this.length,`end out of bounds`);for(var r=t;r<n;r++)this[r]=e}},i.prototype.inspect=function(){for(var e=[],t=this.length,r=0;r<t;r++)if(e[r]=ee(this[r]),r===n.INSPECT_MAX_BYTES){e[r+1]=`...`;break}return`<Buffer `+e.join(` `)+`>`},i.prototype.toArrayBuffer=function(){if(typeof Uint8Array>`u`)throw Error(`Buffer.toArrayBuffer not supported in this browser`);if(i._useTypedArrays)return new i(this).buffer;for(var e=new Uint8Array(this.length),t=0,n=e.length;t<n;t+=1)e[t]=this[t];return e.buffer};var O=i.prototype;function k(e,t,n){return typeof e==`number`?t<=(e=~~e)?t:0<=e||0<=(e+=t)?e:0:n}function A(e){return(e=~~Math.ceil(+e))<0?0:e}function j(e){return(Array.isArray||function(e){return Object.prototype.toString.call(e)===`[object Array]`})(e)}function ee(e){return e<16?`0`+e.toString(16):e.toString(16)}function te(e){for(var t=[],n=0;n<e.length;n++){var r=e.charCodeAt(n);if(r<=127)t.push(e.charCodeAt(n));else for(var i=n,a=(55296<=r&&r<=57343&&n++,encodeURIComponent(e.slice(i,n+1)).substr(1).split(`%`)),o=0;o<a.length;o++)t.push(parseInt(a[o],16))}return t}function M(e){return d.toByteArray(e)}function N(e,t,n,r){for(var i=0;i<r&&!(i+n>=t.length||i>=e.length);i++)t[i+n]=e[i];return i}function ne(e){try{return decodeURIComponent(e)}catch{return`�`}}function re(e,t){P(typeof e==`number`,`cannot write a non-number as a number`),P(0<=e,`specified a negative value for writing an unsigned value`),P(e<=t,`value is larger than maximum value for type`),P(Math.floor(e)===e,`value has a fractional component`)}function ie(e,t,n){P(typeof e==`number`,`cannot write a non-number as a number`),P(e<=t,`value larger than maximum allowed value`),P(n<=e,`value smaller than minimum allowed value`),P(Math.floor(e)===e,`value has a fractional component`)}function ae(e,t,n){P(typeof e==`number`,`cannot write a non-number as a number`),P(e<=t,`value larger than maximum allowed value`),P(n<=e,`value smaller than minimum allowed value`)}function P(e,t){if(!e)throw Error(t||`Failed assertion`)}i._augment=function(e){return e._isBuffer=!0,e._get=e.get,e._set=e.set,e.get=O.get,e.set=O.set,e.write=O.write,e.toString=O.toString,e.toLocaleString=O.toString,e.toJSON=O.toJSON,e.copy=O.copy,e.slice=O.slice,e.readUInt8=O.readUInt8,e.readUInt16LE=O.readUInt16LE,e.readUInt16BE=O.readUInt16BE,e.readUInt32LE=O.readUInt32LE,e.readUInt32BE=O.readUInt32BE,e.readInt8=O.readInt8,e.readInt16LE=O.readInt16LE,e.readInt16BE=O.readInt16BE,e.readInt32LE=O.readInt32LE,e.readInt32BE=O.readInt32BE,e.readFloatLE=O.readFloatLE,e.readFloatBE=O.readFloatBE,e.readDoubleLE=O.readDoubleLE,e.readDoubleBE=O.readDoubleBE,e.writeUInt8=O.writeUInt8,e.writeUInt16LE=O.writeUInt16LE,e.writeUInt16BE=O.writeUInt16BE,e.writeUInt32LE=O.writeUInt32LE,e.writeUInt32BE=O.writeUInt32BE,e.writeInt8=O.writeInt8,e.writeInt16LE=O.writeInt16LE,e.writeInt16BE=O.writeInt16BE,e.writeInt32LE=O.writeInt32LE,e.writeInt32BE=O.writeInt32BE,e.writeFloatLE=O.writeFloatLE,e.writeFloatBE=O.writeFloatBE,e.writeDoubleLE=O.writeDoubleLE,e.writeDoubleBE=O.writeDoubleBE,e.fill=O.fill,e.inspect=O.inspect,e.toArrayBuffer=O.toArrayBuffer,e}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/buffer/index.js`,`/node_modules/gulp-browserify/node_modules/buffer`)},{"base64-js":2,buffer:3,ieee754:10,lYpoI2:11}],4:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var i=e(`buffer`).Buffer,d=4,f=new i(d);f.fill(0),t.exports={hash:function(e,t,n,r){for(var a=t(function(e,t){e.length%d!=0&&(n=e.length+(d-e.length%d),e=i.concat([e,f],n));for(var n,r=[],a=t?e.readInt32BE:e.readInt32LE,o=0;o<e.length;o+=d)r.push(a.call(e,o));return r}(e=i.isBuffer(e)?e:new i(e),r),8*e.length),t=r,o=new i(n),s=t?o.writeInt32BE:o.writeInt32LE,c=0;c<a.length;c++)s.call(o,a[c],4*c,!0);return o}}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/helpers.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{buffer:3,lYpoI2:11}],5:[function(e,t,n){(function(t,r,i,a,o,s,c,l,u){var i=e(`buffer`).Buffer,d=e(`./sha`),f=e(`./sha256`),p=e(`./rng`),m={sha1:d,sha256:f,md5:e(`./md5`)},h=64,g=new i(h);function _(e,t){var n=m[e||=`sha1`],r=[];return n||v(`algorithm:`,e,`is not yet supported`),{update:function(e){return i.isBuffer(e)||(e=new i(e)),r.push(e),e.length,this},digest:function(e){var a=i.concat(r),a=t?function(e,t,n){i.isBuffer(t)||(t=new i(t)),i.isBuffer(n)||(n=new i(n)),t.length>h?t=e(t):t.length<h&&(t=i.concat([t,g],h));for(var r=new i(h),a=new i(h),o=0;o<h;o++)r[o]=54^t[o],a[o]=92^t[o];return n=e(i.concat([r,n])),e(i.concat([a,n]))}(n,t,a):n(a);return r=null,e?a.toString(e):a}}}function v(){var e=[].slice.call(arguments).join(` `);throw Error([e,`we accept pull requests`,`http://github.com/dominictarr/crypto-browserify`].join(`
`))}g.fill(0),n.createHash=function(e){return _(e)},n.createHmac=_,n.randomBytes=function(e,t){if(!t||!t.call)return new i(p(e));try{t.call(this,void 0,new i(p(e)))}catch(e){t(e)}};var y,b=[`createCredentials`,`createCipher`,`createCipheriv`,`createDecipher`,`createDecipheriv`,`createSign`,`createVerify`,`createDiffieHellman`,`pbkdf2`],x=function(e){n[e]=function(){v(`sorry,`,e,`is not implemented yet`)}};for(y in b)x(b[y],y)}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/index.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./md5":6,"./rng":7,"./sha":8,"./sha256":9,buffer:3,lYpoI2:11}],6:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var d=e(`./helpers`);function f(e,t){e[t>>5]|=128<<t%32,e[14+(t+64>>>9<<4)]=t;for(var n=1732584193,r=-271733879,i=-1732584194,a=271733878,o=0;o<e.length;o+=16){var s=n,c=r,l=i,u=a,n=m(n,r,i,a,e[o+0],7,-680876936),a=m(a,n,r,i,e[o+1],12,-389564586),i=m(i,a,n,r,e[o+2],17,606105819),r=m(r,i,a,n,e[o+3],22,-1044525330);n=m(n,r,i,a,e[o+4],7,-176418897),a=m(a,n,r,i,e[o+5],12,1200080426),i=m(i,a,n,r,e[o+6],17,-1473231341),r=m(r,i,a,n,e[o+7],22,-45705983),n=m(n,r,i,a,e[o+8],7,1770035416),a=m(a,n,r,i,e[o+9],12,-1958414417),i=m(i,a,n,r,e[o+10],17,-42063),r=m(r,i,a,n,e[o+11],22,-1990404162),n=m(n,r,i,a,e[o+12],7,1804603682),a=m(a,n,r,i,e[o+13],12,-40341101),i=m(i,a,n,r,e[o+14],17,-1502002290),n=h(n,r=m(r,i,a,n,e[o+15],22,1236535329),i,a,e[o+1],5,-165796510),a=h(a,n,r,i,e[o+6],9,-1069501632),i=h(i,a,n,r,e[o+11],14,643717713),r=h(r,i,a,n,e[o+0],20,-373897302),n=h(n,r,i,a,e[o+5],5,-701558691),a=h(a,n,r,i,e[o+10],9,38016083),i=h(i,a,n,r,e[o+15],14,-660478335),r=h(r,i,a,n,e[o+4],20,-405537848),n=h(n,r,i,a,e[o+9],5,568446438),a=h(a,n,r,i,e[o+14],9,-1019803690),i=h(i,a,n,r,e[o+3],14,-187363961),r=h(r,i,a,n,e[o+8],20,1163531501),n=h(n,r,i,a,e[o+13],5,-1444681467),a=h(a,n,r,i,e[o+2],9,-51403784),i=h(i,a,n,r,e[o+7],14,1735328473),n=g(n,r=h(r,i,a,n,e[o+12],20,-1926607734),i,a,e[o+5],4,-378558),a=g(a,n,r,i,e[o+8],11,-2022574463),i=g(i,a,n,r,e[o+11],16,1839030562),r=g(r,i,a,n,e[o+14],23,-35309556),n=g(n,r,i,a,e[o+1],4,-1530992060),a=g(a,n,r,i,e[o+4],11,1272893353),i=g(i,a,n,r,e[o+7],16,-155497632),r=g(r,i,a,n,e[o+10],23,-1094730640),n=g(n,r,i,a,e[o+13],4,681279174),a=g(a,n,r,i,e[o+0],11,-358537222),i=g(i,a,n,r,e[o+3],16,-722521979),r=g(r,i,a,n,e[o+6],23,76029189),n=g(n,r,i,a,e[o+9],4,-640364487),a=g(a,n,r,i,e[o+12],11,-421815835),i=g(i,a,n,r,e[o+15],16,530742520),n=_(n,r=g(r,i,a,n,e[o+2],23,-995338651),i,a,e[o+0],6,-198630844),a=_(a,n,r,i,e[o+7],10,1126891415),i=_(i,a,n,r,e[o+14],15,-1416354905),r=_(r,i,a,n,e[o+5],21,-57434055),n=_(n,r,i,a,e[o+12],6,1700485571),a=_(a,n,r,i,e[o+3],10,-1894986606),i=_(i,a,n,r,e[o+10],15,-1051523),r=_(r,i,a,n,e[o+1],21,-2054922799),n=_(n,r,i,a,e[o+8],6,1873313359),a=_(a,n,r,i,e[o+15],10,-30611744),i=_(i,a,n,r,e[o+6],15,-1560198380),r=_(r,i,a,n,e[o+13],21,1309151649),n=_(n,r,i,a,e[o+4],6,-145523070),a=_(a,n,r,i,e[o+11],10,-1120210379),i=_(i,a,n,r,e[o+2],15,718787259),r=_(r,i,a,n,e[o+9],21,-343485551),n=v(n,s),r=v(r,c),i=v(i,l),a=v(a,u)}return[n,r,i,a]}function p(e,t,n,r,i,a){return v((t=v(v(t,e),v(r,a)))<<i|t>>>32-i,n)}function m(e,t,n,r,i,a,o){return p(t&n|~t&r,e,t,i,a,o)}function h(e,t,n,r,i,a,o){return p(t&r|n&~r,e,t,i,a,o)}function g(e,t,n,r,i,a,o){return p(t^n^r,e,t,i,a,o)}function _(e,t,n,r,i,a,o){return p(n^(t|~r),e,t,i,a,o)}function v(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}t.exports=function(e){return d.hash(e,f,16)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/md5.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],7:[function(e,t,n){(function(e,n,r,i,a,o,s,c,l){var u;t.exports=u||function(e){for(var t,n=Array(e),r=0;r<e;r++)!(3&r)&&(t=4294967296*Math.random()),n[r]=t>>>((3&r)<<3)&255;return n}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/rng.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{buffer:3,lYpoI2:11}],8:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var d=e(`./helpers`);function f(e,t){e[t>>5]|=128<<24-t%32,e[15+(t+64>>9<<4)]=t;for(var n,r,i,a=Array(80),o=1732584193,s=-271733879,c=-1732584194,l=271733878,u=-1009589776,d=0;d<e.length;d+=16){for(var f=o,h=s,g=c,_=l,v=u,y=0;y<80;y++){a[y]=y<16?e[d+y]:m(a[y-3]^a[y-8]^a[y-14]^a[y-16],1);var b=p(p(m(o,5),(b=s,r=c,i=l,(n=y)<20?b&r|~b&i:!(n<40)&&n<60?b&r|b&i|r&i:b^r^i)),p(p(u,a[y]),(n=y)<20?1518500249:n<40?1859775393:n<60?-1894007588:-899497514)),u=l,l=c,c=m(s,30),s=o,o=b}o=p(o,f),s=p(s,h),c=p(c,g),l=p(l,_),u=p(u,v)}return[o,s,c,l,u]}function p(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}function m(e,t){return e<<t|e>>>32-t}t.exports=function(e){return d.hash(e,f,20,!0)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/sha.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],9:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){function d(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}function f(e,t){var n,r=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],i=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],a=Array(64);e[t>>5]|=128<<24-t%32,e[15+(t+64>>9<<4)]=t;for(var o,s,c=0;c<e.length;c+=16){for(var l=i[0],u=i[1],f=i[2],p=i[3],g=i[4],_=i[5],v=i[6],y=i[7],b=0;b<64;b++)a[b]=b<16?e[b+c]:d(d(d((s=a[b-2],m(s,17)^m(s,19)^h(s,10)),a[b-7]),(s=a[b-15],m(s,7)^m(s,18)^h(s,3))),a[b-16]),n=d(d(d(d(y,m(s=g,6)^m(s,11)^m(s,25)),g&_^~g&v),r[b]),a[b]),o=d(m(o=l,2)^m(o,13)^m(o,22),l&u^l&f^u&f),y=v,v=_,_=g,g=d(p,n),p=f,f=u,u=l,l=d(n,o);i[0]=d(l,i[0]),i[1]=d(u,i[1]),i[2]=d(f,i[2]),i[3]=d(p,i[3]),i[4]=d(g,i[4]),i[5]=d(_,i[5]),i[6]=d(v,i[6]),i[7]=d(y,i[7])}return i}var p=e(`./helpers`),m=function(e,t){return e>>>t|e<<32-t},h=function(e,t){return e>>>t};t.exports=function(e){return p.hash(e,f,32,!0)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/sha256.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],10:[function(e,t,n){(function(e,t,r,i,a,o,s,c,l){n.read=function(e,t,n,r,i){var a,o,s=8*i-r-1,c=(1<<s)-1,l=c>>1,u=-7,d=n?i-1:0,f=n?-1:1,i=e[t+d];for(d+=f,a=i&(1<<-u)-1,i>>=-u,u+=s;0<u;a=256*a+e[t+d],d+=f,u-=8);for(o=a&(1<<-u)-1,a>>=-u,u+=r;0<u;o=256*o+e[t+d],d+=f,u-=8);if(a===0)a=1-l;else{if(a===c)return o?NaN:1/0*(i?-1:1);o+=2**r,a-=l}return(i?-1:1)*o*2**(a-r)},n.write=function(e,t,n,r,i,a){var o,s,c=8*a-i-1,l=(1<<c)-1,u=l>>1,d=i===23?2**-24-2**-77:0,f=r?0:a-1,p=r?1:-1,a=+(t<0||t===0&&1/t<0);for(t=Math.abs(t),isNaN(t)||t===1/0?(s=+!!isNaN(t),o=l):(o=Math.floor(Math.log(t)/Math.LN2),t*(r=2**-o)<1&&(o--,r*=2),2<=(t+=1<=o+u?d/r:d*2**(1-u))*r&&(o++,r/=2),l<=o+u?(s=0,o=l):1<=o+u?(s=(t*r-1)*2**i,o+=u):(s=t*2**(u-1)*2**i,o=0));8<=i;e[n+f]=255&s,f+=p,s/=256,i-=8);for(o=o<<i|s,c+=i;0<c;e[n+f]=255&o,f+=p,o/=256,c-=8);e[n+f-p]|=128*a}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/ieee754/index.js`,`/node_modules/gulp-browserify/node_modules/ieee754`)},{buffer:3,lYpoI2:11}],11:[function(e,t,n){(function(e,n,r,i,a,o,s,c,l){var u,d,f;function p(){}(e=t.exports={}).nextTick=(d=typeof window<`u`&&window.setImmediate,f=typeof window<`u`&&window.postMessage&&window.addEventListener,d?function(e){return window.setImmediate(e)}:f?(u=[],window.addEventListener(`message`,function(e){var t=e.source;t!==window&&t!==null||e.data!==`process-tick`||(e.stopPropagation(),0<u.length&&u.shift()())},!0),function(e){u.push(e),window.postMessage(`process-tick`,`*`)}):function(e){setTimeout(e,0)}),e.title=`browser`,e.browser=!0,e.env={},e.argv=[],e.on=p,e.addListener=p,e.once=p,e.off=p,e.removeListener=p,e.removeAllListeners=p,e.emit=p,e.binding=function(e){throw Error(`process.binding is not supported`)},e.cwd=function(){return`/`},e.chdir=function(e){throw Error(`process.chdir is not supported`)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/process/browser.js`,`/node_modules/gulp-browserify/node_modules/process`)},{buffer:3,lYpoI2:11}]},{},[1])(1)})}))(),1);u(),u(),u();var am=e=>{if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null},om=e=>Array.isArray(e)?[...e]:am(e)?s({},e):{};function sm(e,t,n){let r=t.split(`.`),i=s({},e),a=i;for(let e=0;e<r.length;e++){let[t,i]=r[e].replace(`]`,``).split(`[`),o=e===r.length-1;if(i!==void 0){a[t]=Array.isArray(a[t])?[...a[t]]:[];let e=Number(i);if(o){a[t][e]=n;continue}a[t][e]=om(a[t][e]),a=a[t][e];continue}if(o){a[t]=n;continue}a[t]=om(a[t]),a=a[t]}return i}u(),u();var cm={Button:`_Button_oe4qj_1`,"Button--medium":`_Button--medium_oe4qj_34`,"Button--large":`_Button--large_oe4qj_62`,"Button-icon":`_Button-icon_oe4qj_89`,"Button--primary":`_Button--primary_oe4qj_93`,"Button--disabled":`_Button--disabled_oe4qj_123`,"Button--secondary":`_Button--secondary_oe4qj_135`,"Button--flush":`_Button--flush_oe4qj_171`,"Button--fullWidth":`_Button--fullWidth_oe4qj_179`,"Button-spinner":`_Button-spinner_oe4qj_184`};u();var lm=/^(data-.*)$/,um=e=>{let t={};for(let n in e)Object.prototype.hasOwnProperty.call(e,n)&&lm.test(n)&&(t[n]=e[n]);return t},dm=f(`Button`,cm),fm=e=>{var t=e,{children:n,href:r,onClick:i,variant:a=`primary`,type:o,disabled:l,tabIndex:u,newTab:f,fullWidth:p,icon:m,size:h=`medium`,loading:g=!1}=t,_=d(t,[`children`,`href`,`onClick`,`variant`,`type`,`disabled`,`tabIndex`,`newTab`,`fullWidth`,`icon`,`size`,`loading`]);let[v,y]=(0,z.useState)(g);(0,z.useEffect)(()=>y(g),[g]);let b=r?`a`:o?`button`:`span`,x=um(_);return(0,B.jsxs)(b,c(s({className:dm({primary:a===`primary`,secondary:a===`secondary`,disabled:l,fullWidth:p,[h]:!0}),onClick:e=>{i&&(y(!0),Promise.resolve(i(e)).then(()=>{y(!1)}))},type:o,disabled:l||v,tabIndex:u,target:f?`_blank`:void 0,rel:f?`noreferrer`:void 0,href:r},x),{children:[m&&(0,B.jsx)(`div`,{className:dm(`icon`),children:m}),n,v&&(0,B.jsx)(`div`,{className:dm(`spinner`),children:(0,B.jsx)(T,{size:14})})]}))};u(),u();var pm={InputWrapper:`_InputWrapper_qyenz_1`,"Input-label":`_Input-label_qyenz_5`,"Input-labelIcon":`_Input-labelIcon_qyenz_17`,"Input-disabledIcon":`_Input-disabledIcon_qyenz_24`,"Input-input":`_Input-input_qyenz_29`,"Input-select":`_Input-select_qyenz_61`,"Input-selectIcon":`_Input-selectIcon_qyenz_71`,Input:`_Input_qyenz_1`,"Input--readOnly":`_Input--readOnly_qyenz_111`,"Input-radioGroupItems":`_Input-radioGroupItems_qyenz_150`,"Input-radio":`_Input-radio_qyenz_150`,"Input-radioInner":`_Input-radioInner_qyenz_179`,"Input-radioInput":`_Input-radioInput_qyenz_261`},mm=f(`Input`,pm),hm=({children:e,icon:t,label:n,el:r=`label`,readOnly:i,className:a})=>{let o=r,s=L(`field-readonly`);return(0,B.jsxs)(o,{className:a,children:[(0,B.jsxs)(`div`,{className:mm(`label`),children:[t?(0,B.jsx)(`div`,{className:mm(`labelIcon`),children:t}):(0,B.jsx)(B.Fragment,{}),n,i&&(0,B.jsx)(`div`,{className:mm(`disabledIcon`),title:s,children:(0,B.jsx)(k,{size:`12`})})]}),e]})},gm=({children:e,icon:t,label:n,el:r=`label`,readOnly:i})=>{let a=R(e=>e.overrides),o=(0,z.useMemo)(()=>a.fieldLabel||hm,[a]);return n?(0,B.jsx)(o,{label:n,icon:t,className:mm({readOnly:i}),readOnly:i,el:r,children:e}):(0,B.jsx)(B.Fragment,{children:e})};u(),u(),u(),u();var _m={ArrayField:`_ArrayField_62huh_5`,"ArrayField--isDraggingFrom":`_ArrayField--isDraggingFrom_62huh_30`,"ArrayField-addButton":`_ArrayField-addButton_62huh_38`,"ArrayField--hasItems":`_ArrayField--hasItems_62huh_58`,"ArrayField-inner":`_ArrayField-inner_62huh_93`,ArrayFieldItem:`_ArrayFieldItem_62huh_101`,"ArrayFieldItem--isDragging":`_ArrayFieldItem--isDragging_62huh_110`,"ArrayFieldItem--isExpanded":`_ArrayFieldItem--isExpanded_62huh_114`,"ArrayFieldItem-summary":`_ArrayFieldItem-summary_62huh_132`,"ArrayFieldItem--noFields":`_ArrayFieldItem--noFields_62huh_167`,"ArrayField--addDisabled":`_ArrayField--addDisabled_62huh_176`,"ArrayFieldItem-body":`_ArrayFieldItem-body_62huh_228`,"ArrayFieldItem-fieldset":`_ArrayFieldItem-fieldset_62huh_237`,"ArrayFieldItem-rhs":`_ArrayFieldItem-rhs_62huh_250`,"ArrayFieldItem-actions":`_ArrayFieldItem-actions_62huh_256`};u(),u();function vm(e,t){let n=(0,z.useContext)(e);if(!n)throw Error(`useContextStore must be used inside context`);return v(n,Tt(t))}function ym(e){return({children:t,value:n})=>{let[r]=(0,z.useState)(()=>N(()=>n));return(0,B.jsx)(e.Provider,{value:r,children:t})}}function bm(e){let t=(0,z.createContext)(N(y(()=>e)));return{ctx:t,Provider:ym(t)}}var xm=bm({}),Sm=()=>(0,z.useContext)(xm.ctx);function Cm(e){let t=(0,z.useContext)(xm.ctx);if(!t)throw Error(`useContextStore must be used inside context`);return v(t,Tt(e))}u(),u();var wm=f(`DragIcon`,{DragIcon:`_DragIcon_5e515_1`,"DragIcon--disabled":`_DragIcon--disabled_5e515_10`}),Tm=({isDragDisabled:e})=>(0,B.jsx)(`div`,{className:wm({disabled:e}),children:(0,B.jsx)(`svg`,{viewBox:`0 0 20 20`,width:`12`,fill:`currentColor`,children:(0,B.jsx)(`path`,{d:`M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z`})})});u(),u();var{Delay:Em,Distance:Dm}=Au,Om=[new Em({value:200,tolerance:10})],km=[new Em({value:200,tolerance:10}),new Dm({value:5})],Am=({other:e=km,mouse:t,touch:n=Om}={touch:Om,other:km})=>{let[r]=(0,z.useState)(()=>[Pu.configure({activationConstraints(r,i){let{pointerType:a,target:o}=r;return a===`mouse`&&ec(o)&&(i.handle===o||i.handle?.contains(o))?t:a===`touch`?n:e}})]);return r};u(),u(),u();var jm=`increasing`,Mm=(e,t)=>{let{dragOperation:n,droppable:r}=e,{shape:i}=r,{position:a}=n,o=n.shape?.current;if(!o||!i)return null;let s=i.center,c=Math.sqrt((s.x-t.x)**2+(s.y-t.y)**2),l=Math.sqrt((s.x-a.current.x)**2+(s.y-a.current.y)**2);return jm=l===c?jm:l<c?`decreasing`:`increasing`,o.center,r.id.toString(),jm===`decreasing`?{id:r.id,value:1,type:da.Collision}:null};u();var Nm=(e,t)=>e===`dynamic`?Math.abs(t.y)>Math.abs(t.x)?t.y===0?null:t.y>0?`down`:`up`:t.x===0?null:t.x>0?`right`:`left`:e===`x`?t.x===0?null:t.x>0?`right`:`left`:t.y===0?null:t.y>0?`down`:`up`;u();var Pm=(e,t,n,r=0)=>{let i=e.boundingRectangle,a=t.center;if(n===`down`){let e=r*t.boundingRectangle.height;return i.bottom>=a.y+e}if(n===`up`){let e=r*t.boundingRectangle.height;return i.top<a.y-e}if(n===`left`){let e=r*t.boundingRectangle.width;return a.x-e>=i.left}let o=r*t.boundingRectangle.width;return i.right-o>=a.x};u();var Fm=10,Im={current:{x:0,y:0},delta:{x:0,y:0},previous:{x:0,y:0},direction:null},Lm=(e,t=`dynamic`)=>(Im.current=e,Im.delta={x:e.x-Im.previous.x,y:e.y-Im.previous.y},Im.direction=Nm(t,Im.delta)||Im.direction,(Math.abs(Im.delta.x)>Fm||Math.abs(Im.delta.y)>Fm)&&(Im.previous=Cr.from(e)),Im);u();var Rm=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/Cr.distance(t.shape.center,n),type:da.PointerIntersection,priority:ua.High}:null},zm=e=>{let{dragOperation:t,droppable:n}=e,{shape:r,position:i}=t;if(!n.shape)return null;let a=r?wr.from(r.current.boundingRectangle).corners:void 0,o=wr.from(n.shape.boundingRectangle).corners.reduce((e,t,n)=>e+Cr.distance(Cr.from(t),a?.[n]??i.current),0)/4;return{id:n.id,value:1/o,type:da.Collision,priority:ua.Normal}};u();var Bm=N(()=>({fallbackEnabled:!1})),Vm=``,Hm=(e,t=.05)=>(n=>{let{dragOperation:r,droppable:i}=n,{position:a}=r,o=r.shape?.current,{shape:l}=i;if(!o||!l)return null;let{center:u}=o,{fallbackEnabled:d}=Bm.getState(),f=Lm(a.current,e),p={direction:f.direction},{center:m}=l,h=Pm(o,l,f.direction,t);if(r.source?.id===i.id){let e=Mm(n,f.previous);if(i.id.toString(),e)return c(s({},e),{priority:ua.Highest,data:p})}let g=o.intersectionArea(l),_=g/l.area;if(g&&h){i.id.toString(),f.direction;let e={id:i.id,value:_,priority:ua.High,type:da.Collision},t=Vm===i.id;return Vm=``,c(s({},e),{id:t?`flush`:e.id,data:p})}if(d&&r.source?.id!==i.id){let t=l.boundingRectangle.right>o.boundingRectangle.left&&l.boundingRectangle.left<o.boundingRectangle.right,r=l.boundingRectangle.bottom>o.boundingRectangle.top&&l.boundingRectangle.top<o.boundingRectangle.bottom;if(e===`y`&&t||r){let t=zm(n);if(t)return p.direction=Nm(e,{x:o.center.x-(i.shape?.center.x||0),y:o.center.y-(i.shape?.center.y||0)}),g?(i.id.toString(),Vm=i.id,c(s({},t),{priority:ua.Low,data:p})):(i.id.toString(),c(s({},t),{priority:ua.Lowest,data:p}))}}return i.id.toString(),null});u();var Um=(e,t=`ltr`)=>e===`up`||t===`ltr`&&e===`left`||t===`rtl`&&e===`right`?`before`:`after`,Wm=({position:e,sourceIndex:t,targetIndex:n,isSameZone:r})=>{let i=n;return r&&i>=t&&--i,e===`after`&&(i+=1),i},Gm=({children:e,onDragStart:t,onDragEnd:n,onMove:r})=>{let i=Am({mouse:[new Au.Distance({value:5})]});return(0,B.jsx)(Od,{sensors:i,onDragStart:e=>t(e.operation.source?.id.toString()??``),onDragOver:(e,t)=>{e.preventDefault();let{operation:n}=e,{source:i,target:a}=n;if(!i||!a)return;let o=i.data.index,s=a.data.index,c=t.collisionObserver.collisions[0]?.data;o!==s&&i.id!==a.id&&r({source:o,target:Wm({position:Um(c?.direction),sourceIndex:o,targetIndex:s,isSameZone:!0})})},onDragEnd:()=>{setTimeout(()=>{n()},250)},children:e})},Km=({id:e,index:t,disabled:n,children:r,type:i=`item`})=>{let{ref:a,isDragging:o,isDropping:s,handleRef:c}=Ep({id:e,type:i,index:t,disabled:n,data:{index:t},collisionDetector:Hm(`y`)});return r({isDragging:o,isDropping:s,ref:a,handleRef:c})};u();var qm=(0,z.createContext)({}),Jm=()=>{let e=(0,z.useContext)(qm);return c(s({},e),{readOnlyFields:e.readOnlyFields||{}})},Ym=({children:e,name:t,subName:n,wildcardName:r=t,readOnlyFields:i})=>{let a=`${t}.${n}`,o=`${r}.${n}`,l=(0,z.useMemo)(()=>Object.keys(i).reduce((e,n)=>{if(n.indexOf(a)>-1||n.indexOf(o)>-1){let a=new RegExp(`^(${t}|${r}).`.replace(/\[/g,`\\[`).replace(/\]/g,`\\]`).replace(/\./g,`\\.`).replace(/\*/g,`\\*`)),o=n.replace(a,``);return c(s({},e),{[o]:i[n]})}return e},{}),[t,n,r,i]);return(0,B.jsx)(qm.Provider,{value:{readOnlyFields:l,localName:n},children:e})};u();var Xm=(e,t)=>t.split(`.`).reduce((e,t)=>{if(!e)return;let[n,r]=t.replace(`]`,``).split(`[`),i=e[n];return r&&i?i[parseInt(r)]:i},e);u();var Zm=(0,z.memo)(({field:e,id:t,index:n,name:r,subName:i,localName:a,onChange:o,forceReadOnly:l})=>{let u=n===void 0?r:`${r}[${n}]`,d=r?`${u}.${i}`:i,f=n===void 0?a??i:`${a}[${n}]`,p=n===void 0?a:`${a}[*]`,m=`${f}.${i}`,h=`${p}.${i}`,{readOnlyFields:g}=Jm(),_=l||(g[d]===void 0?g[h]:g[m]),v=e.label||i;return(0,B.jsx)(Ym,{name:f,wildcardName:p,subName:i,readOnlyFields:g,children:(0,B.jsx)(Ph,{name:d,label:v,id:t,readOnly:_,field:c(s({},e),{label:v}),onChange:(e,t)=>{o(e,t,i)}})})}),Qm=f(`ArrayField`,_m),$m=f(`ArrayFieldItem`,_m),eh=(0,z.memo)(({index:e,originalIndex:t,field:n,name:r})=>{let i=Cm(t=>Xm(t,`${[r]}[${e}]`)),a=L(`field-arrayitem-summary`,{index:t});return(0,z.useMemo)(()=>i&&n.getItemSummary?n.getItemSummary(i,e):a,[i,n,t,e,a])}),th=(0,z.memo)(({id:e,arrayId:t,index:n,dragIndex:r,originalIndex:i,field:a,onChange:o,onToggleExpand:s,readOnly:c,actions:l,name:u,localName:d})=>{let f=R(n=>n.state.ui.arrayState[t]?.openId===e),p=R(e=>e.permissions.getPermissions({item:e.selectedItem}).edit),m=(0,z.useMemo)(()=>a.arrayFields?Object.values(a.arrayFields).some(e=>e.type!==`slot`&&e.visible!==!1):!1,[a.arrayFields]);return(0,B.jsx)(Km,{id:e,index:r,disabled:c,children:({isDragging:t,ref:r,handleRef:h})=>(0,B.jsxs)(`div`,{ref:r,className:$m({isExpanded:f&&m,isDragging:t,noFields:!m}),children:[(0,B.jsxs)(`div`,{ref:h,onClick:n=>{t||(n.preventDefault(),n.stopPropagation(),m&&s(e,f))},className:$m(`summary`),children:[(0,B.jsx)(eh,{index:n,originalIndex:i,field:a,name:u}),(0,B.jsxs)(`div`,{className:$m(`rhs`),children:[!c&&(0,B.jsx)(`div`,{className:$m(`actions`),children:l}),(0,B.jsx)(`div`,{children:(0,B.jsx)(Tm,{})})]})]}),(0,B.jsx)(`div`,{className:$m(`body`),children:f&&m&&(0,B.jsx)(`fieldset`,{className:$m(`fieldset`),children:Object.keys(a.arrayFields).map(t=>{let r=a.arrayFields[t];return(0,B.jsx)(Zm,{id:`${e}_${t}`,name:u,index:n,subName:t,localName:d,field:r,onChange:o,forceReadOnly:!p},`${e}_${t}_${n}`)})})})]})})}),nh=({field:e,onChange:t,id:n,name:r=n,label:i,labelIcon:a,readOnly:o,Label:l=e=>(0,B.jsx)(`div`,s({},e))})=>{let u=R(e=>e.setUi),d=I(),f=Sm(),{localName:p=r}=Jm(),m=()=>Xm(f.getState(),r)??[],h=(0,z.useCallback)(()=>{let{state:e}=d.getState(),t=e.ui.arrayState[n];if(t?.items?.length)return t;let r=m();return{items:Array.from(r||[]).map((e,t)=>({_originalIndex:t,_currentIndex:t,_arrayId:`${n}-${t}`})),openId:``}},[d,n,m,r]),g=Cm(()=>m().length),_=(0,z.useMemo)(h,[h]),v=R(e=>e.state.ui.arrayState[n]??_),y=I(),b=(0,z.useCallback)(e=>{let t=y.getState().state;return{arrayState:c(s({},t.ui.arrayState),{[n]:s(s({},h()),e)})}},[y]),S=(0,z.useCallback)(()=>h().items.reduce((e,t)=>t._originalIndex>e?t._originalIndex:e,-1),[]),C=(0,z.useCallback)(e=>{let t=S(),r=h(),i=Array.from(e||[]).map((e,i)=>{let a=r.items[i],o={_originalIndex:a?._originalIndex??t+1,_currentIndex:a?._currentIndex??i,_arrayId:r.items[i]?._arrayId||`${n}-${t+1}`};return o._originalIndex>t&&(t=o._originalIndex),o});return c(s({},r),{items:i})},[]),[w,T]=(0,z.useState)(``),E=!!w,D=(0,z.useRef)([]);(0,z.useEffect)(()=>{D.current=m()},[]);let O=(0,z.useCallback)(t=>{if(e.type!==`array`||!e.arrayFields)return;let n=y.getState().config;return Re({value:t,fields:e.arrayFields,mappers:{slot:({value:e})=>e.map(e=>A(e,n,!0))},config:n})},[y,e]),k=(0,z.useCallback)(()=>{let e=h(),t=e.items.map((e,t)=>c(s({},e),{_currentIndex:t})),r=y.getState().state,i={arrayState:c(s({},r.ui.arrayState),{[n]:c(s({},e),{items:t})})};u(i,!1)},[]),j=(0,z.useCallback)(e=>{let n=C(e);u(b(n),!1),t(e)},[C,u,b,t]);(0,z.useEffect)(()=>{let e=C(m());u(b(e),!1)},[g]);let ee=L(`field-arrayitem-duplicate`),te=L(`field-arrayitem-delete`);if(e.type!==`array`||!e.arrayFields)return null;let M=e.max!==void 0&&v?.items.length>=e.max||o;return(0,B.jsx)(l,{label:i||r,icon:a||(0,B.jsx)(ne,{size:16}),el:`div`,readOnly:o,children:(0,B.jsx)(Gm,{onDragStart:e=>{D.current=m(),T(e),k()},onDragEnd:()=>{T(``),t(D.current);let e=f.getState();f.setState(sm(e,r,D.current)),k()},onMove:e=>{let t=h();if(t.items[e.source]._arrayId!==w)return;let r=Me(D.current,e.source,e.target),i=Me(t.items,e.source,e.target),a=y.getState().state,o={arrayState:c(s({},a.ui.arrayState),{[n]:c(s({},t),{items:i})})};u(o,!1),D.current=r},children:(0,B.jsxs)(`div`,{className:Qm({hasItems:g>0,addDisabled:M}),children:[v.items.length>0&&(0,B.jsx)(`div`,{className:Qm(`inner`),"data-dnd-container":!0,children:v.items.map((i,a)=>{let{_arrayId:l=`${n}-${a}`,_originalIndex:d=a,_currentIndex:f=a}=i;return(0,B.jsx)(th,{index:f,dragIndex:a,originalIndex:d,arrayId:n,id:l,readOnly:o,field:e,name:r,localName:p,onChange:(e,n,r)=>{let i=m(),o=Array.from(i||[])[a]||{};t(we(i,a,c(s({},o),{[r]:e})),n)},onToggleExpand:(e,t)=>{u(b(t?{openId:``}:{openId:e}))},actions:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{className:$m(`action`),children:(0,B.jsx)(Oe,{type:`button`,disabled:!!M,onClick:e=>{e.stopPropagation();let t=[...m()||[]],n=O(t[a]);t.splice(a,0,n),j(t)},title:ee,children:(0,B.jsx)(Ce,{size:16})})}),(0,B.jsx)(`div`,{className:$m(`action`),children:(0,B.jsx)(Oe,{type:`button`,disabled:e.min!==void 0&&e.min>=v.items.length,onClick:e=>{e.stopPropagation();let t=[...m()||[]];t.splice(a,1),j(t)},title:te,children:(0,B.jsx)(ze,{size:16})})})]})},l)})}),!M&&(0,B.jsx)(`button`,{type:`button`,className:Qm(`addButton`),onClick:()=>{if(E)return;let t=m()||[],n=typeof e.defaultItemProps==`function`?e.defaultItemProps(t.length):e.defaultItemProps??{},r=P(O(n),e.arrayFields),i=[...t,r];j(i)},children:(0,B.jsx)(x,{size:21})})]})})})};u(),u(),u();var rh=(e,t=!0)=>Cm(n=>t?Xm(n,e):void 0);u();var ih=e=>R(t=>t.state.ui.field.focus===e),ah=(e,t,{tracked:n=!0,fallback:r}={})=>{let i=rh(e,n),a=ih(e),[o,s]=(0,z.useState)(i),c=(0,z.useCallback)((e,...n)=>{s(e),t(e,...n)},[t]);return(0,z.useEffect)(()=>{n&&(a||s(i))},[n,a,i]),n?[r!==void 0&&o==null?r:o,c]:[void 0,t]},oh=f(`Input`,pm),sh=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let[c,l]=ah(i,t,{fallback:``});return(0,B.jsx)(s,{label:a||i,icon:o||(0,B.jsxs)(B.Fragment,{children:[e.type===`text`&&(0,B.jsx)(Te,{size:16}),e.type===`number`&&(0,B.jsx)(Ke,{size:16})]}),readOnly:n,children:(0,B.jsx)(`input`,{className:oh(`input`),autoComplete:`off`,type:e.type,title:a||i,name:i,value:c,onChange:t=>{if(e.type===`number`){let n=Number(t.currentTarget.value);if(e.min!==void 0&&n<e.min||e.max!==void 0&&n>e.max)return;l(n)}else l(t.currentTarget.value)},readOnly:n,tabIndex:n?-1:void 0,id:r,min:e.type===`number`?e.min:void 0,max:e.type===`number`?e.max:void 0,placeholder:e.type===`text`||e.type===`number`?e.placeholder:void 0,step:e.type===`number`?e.step:void 0})})};u(),u(),u();var ch={"ExternalInput-actions":`_ExternalInput-actions_143vl_1`,"ExternalInput-button":`_ExternalInput-button_143vl_5`,"ExternalInput--dataSelected":`_ExternalInput--dataSelected_143vl_34`,"ExternalInput--readOnly":`_ExternalInput--readOnly_143vl_41`,"ExternalInput-detachButton":`_ExternalInput-detachButton_143vl_48`,ExternalInput:`_ExternalInput_143vl_1`,ExternalInputModal:`_ExternalInputModal_143vl_118`,"ExternalInputModal-grid":`_ExternalInputModal-grid_143vl_128`,"ExternalInputModal--filtersToggled":`_ExternalInputModal--filtersToggled_143vl_139`,"ExternalInputModal-filters":`_ExternalInputModal-filters_143vl_144`,"ExternalInputModal-masthead":`_ExternalInputModal-masthead_143vl_164`,"ExternalInputModal-tableWrapper":`_ExternalInputModal-tableWrapper_143vl_173`,"ExternalInputModal-table":`_ExternalInputModal-table_143vl_173`,"ExternalInputModal-thead":`_ExternalInputModal-thead_143vl_189`,"ExternalInputModal-th":`_ExternalInputModal-th_143vl_189`,"ExternalInputModal-td":`_ExternalInputModal-td_143vl_204`,"ExternalInputModal-tr":`_ExternalInputModal-tr_143vl_210`,"ExternalInputModal-tbody":`_ExternalInputModal-tbody_143vl_217`,"ExternalInputModal--hasData":`_ExternalInputModal--hasData_143vl_244`,"ExternalInputModal-loadingBanner":`_ExternalInputModal-loadingBanner_143vl_248`,"ExternalInputModal--isLoading":`_ExternalInputModal--isLoading_143vl_265`,"ExternalInputModal-searchForm":`_ExternalInputModal-searchForm_143vl_269`,"ExternalInputModal-search":`_ExternalInputModal-search_143vl_269`,"ExternalInputModal-searchIcon":`_ExternalInputModal-searchIcon_143vl_306`,"ExternalInputModal-searchIconText":`_ExternalInputModal-searchIconText_143vl_333`,"ExternalInputModal-searchInput":`_ExternalInputModal-searchInput_143vl_343`,"ExternalInputModal-searchActions":`_ExternalInputModal-searchActions_143vl_358`,"ExternalInputModal-searchActionIcon":`_ExternalInputModal-searchActionIcon_143vl_371`,"ExternalInputModal-footerContainer":`_ExternalInputModal-footerContainer_143vl_375`,"ExternalInputModal-footer":`_ExternalInputModal-footer_143vl_375`,"ExternalInputModal-field":`_ExternalInputModal-field_143vl_388`};u(),u();var lh=f(`Modal`,{Modal:`_Modal_g5xob_1`,"Modal--isOpen":`_Modal--isOpen_g5xob_15`,"Modal-inner":`_Modal-inner_g5xob_19`}),uh=({children:e,onClose:t,isOpen:n})=>{let[r,i]=(0,z.useState)(null);return(0,z.useEffect)(()=>{i(document.getElementById(`puck-portal-root`))},[]),r?(0,rt.createPortal)((0,B.jsx)(`div`,{className:lh({isOpen:n}),onClick:t,children:(0,B.jsx)(`div`,{className:lh(`inner`),onClick:e=>e.stopPropagation(),children:e})}),r):(0,B.jsx)(`div`,{})};u(),u();var dh=f(`Heading`,{Heading:`_Heading_97eh4_1`,"Heading--xxxxl":`_Heading--xxxxl_97eh4_12`,"Heading--xxxl":`_Heading--xxxl_97eh4_18`,"Heading--xxl":`_Heading--xxl_97eh4_22`,"Heading--xl":`_Heading--xl_97eh4_26`,"Heading--l":`_Heading--l_97eh4_30`,"Heading--m":`_Heading--m_97eh4_34`,"Heading--s":`_Heading--s_97eh4_38`,"Heading--xs":`_Heading--xs_97eh4_42`}),fh=({children:e,rank:t,size:n=`m`})=>{let r=t?`h${t}`:`span`;return(0,B.jsx)(r,{className:dh({[n]:!0}),children:e})};u();var ph=f(`ExternalInput`,ch),$=f(`ExternalInputModal`,ch),mh=({count:e})=>{let t=L(`field-external-result-singular`,{count:e}),n=L(`field-external-result-plural`,{count:e});return(0,B.jsx)(`span`,{className:$(`footer`),children:e===1?t:n})},hh={},gh=({field:e,onChange:t,value:n=null,name:r,id:i,readOnly:a})=>{let{mapProp:o=e=>e,mapRow:u=e=>e,filterFields:d}=e||{},{enabled:f}=e.cache??{enabled:!0},[p,m]=(0,z.useState)([]),[h,g]=(0,z.useState)(!1),[_,v]=(0,z.useState)(!0),y=!!d,[b,x]=(0,z.useState)(e.initialFilters||{}),[S,C]=(0,z.useState)(y),w=(0,z.useMemo)(()=>p.map(u),[p]),E=(0,z.useMemo)(()=>{let e=new Set;for(let t of w)for(let n of Object.keys(t))(typeof t[n]==`string`||typeof t[n]==`number`||(0,z.isValidElement)(t[n]))&&e.add(n);return Array.from(e)},[w]),[D,O]=(0,z.useState)(e.initialQuery||``),k=(0,z.useCallback)((t,n)=>l(null,null,function*(){v(!0);let r=`${i}-${t}-${JSON.stringify(n)}`,a;a=f&&hh[r]?hh[r]:yield e.fetchList({query:t,filters:n}),a&&(m(a),v(!1),f&&(hh[r]=a))}),[i,e]),A=(0,z.useCallback)(t=>e.renderFooter?e.renderFooter(t):(0,B.jsx)(mh,{count:t.items.length}),[e.renderFooter]);(0,z.useEffect)(()=>{k(D,b)},[]);let j=L(`field-external-item`),ee=L(`field-external-search`),M=L(`field-external-togglefilters`),N=L(`field-external-selectdata`);return(0,B.jsxs)(`div`,{className:ph({dataSelected:!!n,modalVisible:h,readOnly:a}),id:i,children:[(0,B.jsxs)(`div`,{className:ph(`actions`),children:[(0,B.jsx)(`button`,{type:`button`,onClick:()=>g(!0),className:ph(`button`),disabled:a,children:n?e.getItemSummary?e.getItemSummary(n):j:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(te,{size:`16`}),(0,B.jsx)(`span`,{children:e.placeholder})]})}),n&&(0,B.jsx)(`button`,{type:`button`,className:ph(`detachButton`),onClick:()=>{t(null)},disabled:a,children:(0,B.jsx)(ae,{size:16})})]}),(0,B.jsx)(uh,{onClose:()=>g(!1),isOpen:h,children:(0,B.jsxs)(`form`,{className:$({isLoading:_,loaded:!_,hasData:w.length>0,filtersToggled:S}),onSubmit:e=>{e.preventDefault(),e.stopPropagation(),k(D,b)},children:[(0,B.jsx)(`div`,{className:$(`masthead`),children:e.showSearch?(0,B.jsxs)(`div`,{className:$(`searchForm`),children:[(0,B.jsxs)(`label`,{className:$(`search`),children:[(0,B.jsx)(`span`,{className:$(`searchIconText`),children:ee}),(0,B.jsx)(`div`,{className:$(`searchIcon`),children:(0,B.jsx)(fe,{size:`18`})}),(0,B.jsx)(`input`,{className:$(`searchInput`),name:`q`,type:`search`,placeholder:e.placeholder,onChange:e=>{O(e.currentTarget.value)},autoComplete:`off`,value:D})]}),(0,B.jsxs)(`div`,{className:$(`searchActions`),children:[(0,B.jsx)(fm,{type:`submit`,loading:_,fullWidth:!0,children:ee}),y&&(0,B.jsx)(`div`,{className:$(`searchActionIcon`),children:(0,B.jsx)(Oe,{type:`button`,title:M,onClick:e=>{e.preventDefault(),e.stopPropagation(),C(!S)},children:(0,B.jsx)(pe,{size:20})})})]})]}):(0,B.jsx)(fh,{rank:`2`,size:`xs`,children:e.placeholder||N})}),(0,B.jsxs)(`div`,{className:$(`grid`),children:[y&&(0,B.jsx)(`div`,{className:$(`filters`),children:y&&Object.keys(d).map(e=>{let t=d[e];return(0,B.jsx)(`div`,{className:$(`field`),children:(0,B.jsx)(hm,{label:t.label||e,children:(0,B.jsx)(Ih,{field:t,id:`external_field_${e}_filter`,value:b[e],onChange:t=>{x(n=>{let r=c(s({},n),{[e]:t});return k(D,r),r})}})})},e)})}),(0,B.jsxs)(`div`,{className:$(`tableWrapper`),children:[(0,B.jsxs)(`table`,{className:$(`table`),children:[(0,B.jsx)(`thead`,{className:$(`thead`),children:(0,B.jsx)(`tr`,{className:$(`tr`),children:E.map(e=>(0,B.jsx)(`th`,{className:$(`th`),style:{textAlign:`left`},children:e},e))})}),(0,B.jsx)(`tbody`,{className:$(`tbody`),children:w.map((e,n)=>(0,B.jsx)(`tr`,{style:{whiteSpace:`nowrap`},className:$(`tr`),onClick:()=>{t(o(p[n])),g(!1)},children:E.map(t=>(0,B.jsx)(`td`,{className:$(`td`),children:e[t]},t))},n))})]}),(0,B.jsx)(`div`,{className:$(`loadingBanner`),children:(0,B.jsx)(T,{size:24})})]})]}),(0,B.jsx)(`div`,{className:$(`footerContainer`),children:(0,B.jsx)(A,{items:w})})]})})]})},_h=({field:e,onChange:t,id:n,name:r=n,label:i,labelIcon:a,Label:o,readOnly:u})=>{let d=rh(r),f=e,p=e,m=L(`field-external-selectdata`);return(0,z.useEffect)(()=>{p.adaptor&&console.error("Warning: The `adaptor` API is deprecated. Please use updated APIs on the `external` field instead. This will be a breaking change in a future release.")},[]),e.type===`external`?(0,B.jsx)(o,{label:i||r,icon:a||(0,B.jsx)(te,{size:16}),el:`div`,children:(0,B.jsx)(gh,{name:r,field:c(s({},f),{placeholder:p.adaptor?.name?`Select from ${p.adaptor.name}`:f.placeholder||m,mapProp:p.adaptor?.mapProp||f.mapProp,mapRow:f.mapRow,fetchList:p.adaptor?.fetchList?()=>l(null,null,function*(){return yield p.adaptor.fetchList(p.adaptorParams)}):f.fetchList}),onChange:t,value:d,id:n,readOnly:u})}):null};u();var vh=f(`Input`,pm),yh=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let c=rh(i);return e.type!==`radio`||!e.options?null:(0,B.jsx)(s,{icon:o||(0,B.jsx)(be,{size:16}),label:a||i,readOnly:n,el:`div`,children:(0,B.jsx)(`div`,{className:vh(`radioGroupItems`),id:r,children:e.options.map(e=>(0,B.jsxs)(`label`,{className:vh(`radio`),children:[(0,B.jsx)(`input`,{type:`radio`,className:vh(`radioInput`),value:JSON.stringify({value:e.value}),name:i,onChange:e=>{t(JSON.parse(e.target.value).value)},disabled:n,checked:c===e.value}),(0,B.jsx)(`div`,{className:vh(`radioInner`),children:e.label||e.value?.toString()})]},e.label+e.value))})})};u();var bh=f(`Input`,pm),xh=({field:e,onChange:t,label:n,labelIcon:r,Label:i,id:a,name:o=a,readOnly:s})=>{let c=rh(o);return e.type!==`select`||!e.options?null:(0,B.jsx)(i,{label:n||o,icon:r||(0,B.jsx)(ge,{size:16}),readOnly:s,children:(0,B.jsxs)(`div`,{className:bh(`select`),children:[(0,B.jsx)(`select`,{id:a,title:n||o,className:bh(`input`),disabled:s,onChange:e=>{t(JSON.parse(e.target.value).value)},value:JSON.stringify({value:c}),children:e.options.map(e=>(0,B.jsx)(`option`,{label:e.label,value:JSON.stringify({value:e.value})},e.label+JSON.stringify(e.value)))}),(0,B.jsx)(ge,{size:18,className:bh(`selectIcon`)})]})})};u();var Sh=f(`Input`,pm),Ch=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let[c,l]=ah(i,t,{fallback:``});return(0,B.jsx)(s,{label:a||i,icon:o||(0,B.jsx)(Te,{size:16}),readOnly:n,children:(0,B.jsx)(`textarea`,{id:r,className:Sh(`input`),autoComplete:`off`,name:i,value:c,onChange:e=>l(e.currentTarget.value),readOnly:n,tabIndex:n?-1:void 0,rows:5,placeholder:e.type===`textarea`?e.placeholder:void 0})})};u(),u();var wh=(0,z.memo)(e=>(0,B.jsx)(et,c(s({},e),{editor:null,menu:(0,B.jsx)(Qe,{field:e.field,editor:null,editorState:null,readOnly:e.readOnly??!1}),children:(0,B.jsx)(`div`,{className:`rich-text`,dangerouslySetInnerHTML:{__html:e.content},contentEditable:!0})})));wh.displayName=`EditorFallback`;var Th=(0,z.lazy)(()=>a(()=>import(`./Editor-44C53YAG-CGZ5dcpD.js`).then(e=>({default:e.Editor})),__vite__mapDeps([24,1,2,3,4,22,19,23,5,6,7,8,9,10,11,12,13,14,15,16,17,18,20]),import.meta.url)),Eh=({onChange:e,readOnly:t=!1,id:n,name:r=n,label:i,labelIcon:a,Label:o,field:c})=>{let l={onChange:e,content:rh(r),readOnly:t,field:c,id:n,name:r};return(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(o,{label:i||r,icon:a||(0,B.jsx)(Te,{size:16}),readOnly:t,el:`div`,children:(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(wh,s({},l)),children:(0,B.jsx)(Th,s({},l))})})})};u(),u();var Dh=f(`ObjectField`,{ObjectField:`_ObjectField_c5reb_1`,"ObjectField-fieldset":`_ObjectField-fieldset_c5reb_10`}),Oh=({field:e,onChange:t,id:n,name:r=n,label:i,labelIcon:a,Label:o,readOnly:l})=>{let{localName:u=r}=Jm(),d=Sm(),f=R(e=>e.permissions.getPermissions({item:e.selectedItem}).edit),p=()=>Xm(d.getState(),r)??{};return e.type!==`object`||!e.objectFields?null:(0,B.jsx)(o,{label:i||r,icon:a||(0,B.jsx)(me,{size:16}),el:`div`,readOnly:l,children:(0,B.jsx)(`div`,{className:Dh(),children:(0,B.jsx)(`fieldset`,{className:Dh(`fieldset`),children:Object.keys(e.objectFields).map(i=>{let a=e.objectFields[i],o=`${u}.${i}`;return(0,B.jsx)(Zm,{id:`${n}_${i}`,name:r,subName:i,localName:u,field:a,forceReadOnly:!f,onChange:(e,n,r)=>{let i=p();i[r]!==e&&t(c(s({},i),{[r]:e}),n)}},o)})})})})};u();var kh=()=>{if(z.useId!==void 0)return z.useId();let[e]=(0,z.useState)(ee());return e},Ah=f(`Input`,pm),jh=f(`InputWrapper`,pm),Mh={array:nh,external:_h,object:Oh,select:xh,textarea:Ch,radio:yh,text:sh,number:sh,richtext:Eh};function Nh(e){let t=R(e=>e.dispatch),n=R(e=>e.overrides),r=R(Tt(e=>e.selectedItem?.readOnly)),i=(0,z.useContext)(qm),{id:a,Label:o=gm}=e,l=e.field,u=l.label,d=l.labelIcon,f=kh(),p=a||f,m=(0,z.useMemo)(()=>c(s({},n.fieldTypes),{custom:n.fieldTypes?.custom,array:n.fieldTypes?.array||Mh.array,external:n.fieldTypes?.external||Mh.external,object:n.fieldTypes?.object||Mh.object,select:n.fieldTypes?.select||Mh.select,textarea:n.fieldTypes?.textarea||Mh.textarea,radio:n.fieldTypes?.radio||Mh.radio,text:n.fieldTypes?.text||Mh.text,number:n.fieldTypes?.number||Mh.number,richtext:n.fieldTypes?.richtext||Mh.richtext}),[n]),h=l.type===`custom`||!!n.fieldTypes?.[l.type],g=e.name??p,_=Sm(),[v,y]=ah(g,(0,z.useMemo)(()=>h?(t,n)=>{var r;(r=e.onChange)==null||r.call(e,t,n),_.setState(sm(_.getState(),g,t))}:e.onChange,[h,e.onChange,g,_]),{tracked:h}),b=(0,z.useMemo)(()=>c(s({},e),{field:l,label:u,labelIcon:d,Label:o,id:p,value:v,onChange:y}),[e,l,u,d,o,p,v,y]),x=(0,z.useCallback)(e=>{b.name&&(e.target.nodeName===`INPUT`||e.target.nodeName===`TEXTAREA`)&&(e.stopPropagation(),t({type:`setUi`,ui:{field:{focus:b.name}}}))},[b.name]),S=(0,z.useCallback)(e=>{`name`in e.target&&t({type:`setUi`,ui:{field:{focus:null}}})},[]),C=(0,z.useMemo)(()=>l.type!==`custom`&&l.type!==`slot`?Mh[l.type]:e=>null,[l.type]),w=l.type===`custom`?l.key:void 0,T=(0,z.useMemo)(()=>{if(l.type===`custom`&&!m[l.type])return l.render?l.render:null;if(l.type!==`slot`)return m[l.type]},[l.type,w,m]),{visible:E=!0}=e.field;if(!E||l.type===`slot`)return null;if(!T)throw Error(`Field type for ${l.type} did not exist.`);return(0,B.jsx)(qm.Provider,{value:{readOnlyFields:i.readOnlyFields||r||{},localName:i.localName??b.name},children:(0,B.jsx)(`div`,{className:jh(),onFocus:x,onBlur:S,onClick:e=>{e.stopPropagation()},children:(0,B.jsx)(T,c(s({},b),{children:(0,B.jsx)(C,s({},b))}))})})}function Ph(e){return(0,B.jsx)(Nh,s({},e))}function Fh(e){var t=e,{value:n}=t,r=d(t,[`value`]);let i=(0,z.useMemo)(()=>e=>(0,B.jsx)(`div`,c(s({},e),{className:Ah({readOnly:r.readOnly})})),[r.readOnly]),a=Sm(),o=(0,z.useCallback)(e=>{r.id&&(a.setState({[r.id]:e}),r.onChange(e))},[a,r.onChange,r.id]);return(0,z.useEffect)(()=>{r.id&&a.setState({[r.id]:n})},[r.id,n,a]),(0,B.jsx)(Nh,c(s({},r),{onChange:o,Label:i}))}function Ih(e){let t=kh();return e.field.type===`slot`?null:(0,B.jsx)(xm.Provider,{value:{[t]:e.value},children:(0,B.jsx)(Fh,c(s({},e),{id:t}))})}u(),u(),u(),u();var Lh={DraggableComponent:`_DraggableComponent_1627v_1`,"DraggableComponent-overlayWrapper":`_DraggableComponent-overlayWrapper_1627v_6`,"DraggableComponent-overlay":`_DraggableComponent-overlay_1627v_6`,"DraggableComponent-loadingOverlay":`_DraggableComponent-loadingOverlay_1627v_38`,"DraggableComponent--hover":`_DraggableComponent--hover_1627v_54`,"DraggableComponent--isSelected":`_DraggableComponent--isSelected_1627v_72`,"DraggableComponent-actionsOverlay":`_DraggableComponent-actionsOverlay_1627v_89`,"DraggableComponent-actions":`_DraggableComponent-actions_1627v_89`,"DraggableComponent-actionsAction":`_DraggableComponent-actionsAction_1627v_111`};u();function Rh(e){let t={x:0,y:0},n=e;for(;n&&n!==document.documentElement;){let e=n.parentElement;e&&(t.x+=e.scrollLeft,t.y+=e.scrollTop),n=e}return t}u();var zh=(0,z.createContext)(null),Bh=(0,z.createContext)(N(()=>({zoneDepthIndex:{},nextZoneDepthIndex:{},areaDepthIndex:{},nextAreaDepthIndex:{},draggedItem:null,previewIndex:{},enabledIndex:{},hoveringComponent:null,registerRootVirtualizer:()=>{},unregisterRootVirtualizer:()=>{},scrollToComponent:()=>!1}))),Vh=({children:e,store:t})=>(0,B.jsx)(Bh.Provider,{value:t,children:e}),Hh=({children:e,value:t})=>{let n=R(e=>e.dispatch),r=(0,z.useCallback)(e=>{n({type:`registerZone`,zone:e})},[n]),i=(0,z.useMemo)(()=>s({registerZone:r},t),[t]);return(0,B.jsx)(B.Fragment,{children:i&&(0,B.jsx)(zh.Provider,{value:i,children:e})})};u();var Uh=(e,t=[])=>{let n=I();return(0,z.useCallback)(()=>{let t=()=>{},r=n=>{n?e(!1):(setTimeout(()=>{e(!0)},0),t&&t())},i=n.getState().state.ui.isDragging;return r(i),i&&(t=n.subscribe(e=>e.state.ui.isDragging,e=>{r(e)})),t},[n,...t])};u(),u(),u();var Wh=()=>{if(typeof window>`u`)return;let e=document.querySelector(`#preview-frame`);return e?.tagName===`IFRAME`?e.contentDocument||document:e?.ownerDocument||document};u(),u();var Gh=e=>typeof CSS<`u`&&typeof CSS.escape==`function`?CSS.escape(e):e,Kh=e=>`[data-puck-component="${Gh(e)}"]`,qh=e=>`[data-puck-dropzone="${Gh(e)}"]`,Jh={duration:250,easing:`ease`},Yh=10,Xh=e=>e.defaultView?.matchMedia(`(prefers-reduced-motion: reduce)`).matches??!1,Zh=(e,{zones:t,itemId:n,targetZone:r,getExpectedOrder:i,initialExpectedOrder:a=[]},o)=>{let s=new Set(a),c=0,l=()=>{let a=e.querySelector(qh(r)),u=i(),d=n??u.find(e=>!s.has(e)),f=d?a?.querySelector(`:scope > ${Kh(d)}:not([data-dnd-dragging]):not([data-dnd-placeholder])`)??null:null,p=a?Array.from(a.querySelectorAll(`:scope > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`)).map(e=>e.getAttribute(`data-puck-component`)):[],m=new Set(p),h=u.filter(e=>m.has(e)),g=p.length===h.length&&p.every((e,t)=>e===h[t]),_=t.every(t=>t===r||!d||!e.querySelector(`${qh(t)} > ${Kh(d)}`));if((!f||!g||!_)&&c<Yh){c++,requestAnimationFrame(l);return}o(f)};requestAnimationFrame(l)},Qh=(e,t)=>{let n={x:0,y:0,scaleX:1,scaleY:1},r=e.ownerDocument.defaultView?.frameElement;for(;r&&r!==t;){let e=r.getBoundingClientRect(),t=r.offsetWidth?e.width/r.offsetWidth:1,i=r.offsetHeight?e.height/r.offsetHeight:1;n.x+=e.left,n.y+=e.top,n.scaleX*=t,n.scaleY*=i,r=r.ownerDocument.defaultView?.frameElement}return n},$h=(e,t)=>{let n=e.getBoundingClientRect();if(e.ownerDocument===t)return n;let r=Qh(e,t.defaultView?.frameElement??null);return{left:n.left*r.scaleX+r.x,top:n.top*r.scaleY+r.y,width:n.width*r.scaleX,height:n.height*r.scaleY}},eg=({element:e,feedbackElement:t,placeholder:n,translate:r})=>{if(Xh(t.ownerDocument))return;let i=n??e,a={frameTransform:t.ownerDocument===i.ownerDocument?null:void 0},o=new Xs(t,a),s=new Xs(i,a),c=js(Ss(t).translate)??r,l={x:c.x-(o.center.x-s.center.x),y:c.y-(o.center.y-s.center.y)};return t.setAttribute(`data-dnd-dropping`,``),t.animate({translate:[`${c.x}px ${c.y}px 0`,`${l.x}px ${l.y}px 0`]},Jh).finished.catch(()=>void 0).then(()=>{t.removeAttribute(`data-dnd-dropping`)})},tg=({feedbackElement:e,itemId:t,targetZone:n,getExpectedOrder:r})=>{let i=e.ownerDocument,a=Wh()??i;if(Xh(i))return;let o=e.getBoundingClientRect(),l=r(),u=e.cloneNode(!0);u.removeAttribute(`id`),u.removeAttribute(`popover`),u.removeAttribute(`data-puck-component`),u.removeAttribute(`data-puck-dnd`),u.removeAttribute(`data-dnd-dragging`),u.setAttribute(`inert`,`true`),Object.assign(u.style,{position:`fixed`,left:`${o.left}px`,top:`${o.top}px`,width:`${o.width}px`,height:`${o.height}px`,margin:`0`,overflow:`hidden`,pointerEvents:`none`,transform:`none`,transition:`none`,translate:`none`,zIndex:`2147483647`});let d=a.createElement(`style`);d.textContent=`
    ${t?`${Kh(t)} { visibility: hidden !important; }`:``}
    [data-puck-overlay] { opacity: 0 !important; }
  `,a.head.appendChild(d),i.body.appendChild(u);let f=()=>{u.remove(),d.remove()};Zh(a,{zones:[n],itemId:t,targetZone:n,getExpectedOrder:r,initialExpectedOrder:l},e=>{if(!e){f();return}let n=e.getAttribute(`data-puck-component`);!t&&n&&(d.textContent+=`
          ${Kh(n)} { visibility: hidden !important; }
        `);let r=$h(e,i);u.animate({left:[`${o.left}px`,`${r.left}px`],top:[`${o.top}px`,`${r.top}px`],width:[`${o.width}px`,`${r.width}px`],height:[`${o.height}px`,`${r.height}px`]},c(s({},Jh),{fill:`forwards`})).finished.catch(()=>void 0).then(f)})},ng=(e,t)=>{let n=e.source.manager?.dragOperation;if(!((n?.canceled??!1)||n?.target?.type===`void`)&&t){tg(c(s({},t),{feedbackElement:e.feedbackElement}));return}return eg(e)};u();var rg=(e,t)=>e.indexes.zones[t]?.contentIds??[],ig=(e,t)=>{let n=I();return(0,z.useCallback)(r=>{let i=Object.values(e.getState().previewIndex??{}),a=t?i.find(e=>e?.props.id===t&&!e.ghost):i.find(e=>e?.type===`insert`),o=t?a?.linePlaceholder||a?.type===`insert`:!!a;return ng(r,a&&o?{itemId:a.type===`move`?t:void 0,targetZone:a.zone,getExpectedOrder:()=>rg(n.getState().state,a.zone)}:void 0)},[n,e,t])};u();function ag(e,t){typeof e==`function`?e(t):e&&typeof e==`object`&&`current`in e&&(e.current=t)}function og(e,t){e.forEach(e=>{ag(e,t)})}var sg=f(`DraggableComponent`,Lh),cg=100,lg=8,ug=lg*6.5,dg=-(ug-8),fg=lg,pg=({label:e,children:t,parentAction:n})=>(0,B.jsxs)(Ne,{children:[(0,B.jsxs)(Ne.Group,{children:[n,e&&(0,B.jsx)(Ne.Label,{label:e})]}),(0,B.jsx)(Ne.Group,{children:t})]}),mg=({children:e})=>(0,B.jsx)(B.Fragment,{children:e}),hg=({children:e,depth:t,componentType:n,id:r,index:i,zoneCompound:a,isLoading:o=!1,isSelected:l=!1,debug:u,label:d,autoDragAxis:f,userDragAxis:p,inDroppableZone:m=!0,itemRef:h})=>{let g=R(e=>e.selectedItem?.props.id===r?e.zoomConfig.zoom:1),_=R(e=>e._experimentalFullScreenCanvas),v=R(e=>e.overrides),y=R(e=>e.dispatch),b=R(e=>e.iframe),x=(0,z.useRef)(0),S=(0,z.useContext)(zh),[C,w]=(0,z.useState)({}),E=(0,z.useCallback)((e,t)=>{var n;(n=S?.registerLocalZone)==null||n.call(S,e,t),w(n=>c(s({},n),{[e]:t}))},[w]),D=(0,z.useCallback)(e=>{var t;(t=S?.unregisterLocalZone)==null||t.call(S,e),w(t=>{let n=s({},t);return delete n[e],n})},[w]),O=Object.values(C).filter(Boolean).length>0,k=R(Tt(e=>e.state.indexes.nodes[r]?.path)),A=R(Tt(e=>{let t=M({index:i,zone:a},e.state);return e.permissions.getPermissions({item:t})})),j=(0,z.useContext)(Bh),ee=I(),[te,N]=(0,z.useState)(p||f),ne=(0,z.useMemo)(()=>Hm(te),[te]),re=ig(j,r),{ref:ie,isDragging:ae,sortable:P}=Ep({id:r,index:i,group:a,type:`component`,data:{areaId:S?.areaId,zone:a,index:i,componentType:n,containsActiveZone:O,depth:t,path:k||[],inDroppableZone:m},collisionPriority:t,collisionDetector:ne,transition:{duration:200,easing:`cubic-bezier(0.2, 0, 0, 1)`},plugins:e=>[...e,Vl.configure({feedback:`clone`,dropAnimation:re})]});(0,z.useEffect)(()=>{let e=j.getState().enabledIndex[a];P.droppable.disabled=!e,P.draggable.disabled=!A.drag;let t=j.subscribe(e=>{P.droppable.disabled=!e.enabledIndex[a]});return F.current&&!A.drag?(F.current.setAttribute(`data-puck-disabled`,``),()=>{var e;(e=F.current)==null||e.removeAttribute(`data-puck-disabled`),t()}):t},[A.drag,a]);let[,oe]=(0,z.useState)(0),F=(0,z.useRef)(null),se=(0,z.useCallback)(e=>{ie(e),F.current!==e&&(F.current=e,oe(e=>e+1),h&&og([h],e))},[h,ie]),[ce,le]=(0,z.useState)();(0,z.useEffect)(()=>{le(b.enabled?F.current?.ownerDocument.body:F.current?.closest(`[data-puck-preview]`)??document.body)},[b.enabled]);let ue=(0,z.useCallback)(()=>{if(!F.current)return;let e=F.current,t=e.getBoundingClientRect(),n=b.enabled?null:e.closest(`[data-puck-preview]`),r=(()=>{let t=e;for(;t&&t!==document.documentElement;){if(getComputedStyle(t).position===`fixed`)return!0;t=t.parentElement}return!1})(),i=n?.getBoundingClientRect(),a=n?Rh(n):{x:0,y:0},o=r?{x:0,y:0}:Rh(e),s=r?{x:0,y:0}:{x:o.x-a.x-(i?.left??0),y:o.y-a.y-(i?.top??0)};return{left:`${t.left+s.x}px`,top:`${t.top+s.y}px`,height:`${t.height}px`,width:`${t.width}px`,position:r?`fixed`:void 0}},[b.enabled]),[de,fe]=(0,z.useState)(),pe=(0,z.useRef)(null),me=(0,z.useRef)(null),he=(0,z.useCallback)(()=>{fe(ue()),h&&og([h],F.current)},[ue,h]),ge=(0,z.useCallback)(()=>{me.current??=requestAnimationFrame(()=>{me.current=null,he()})},[he]);(0,z.useEffect)(()=>()=>{me.current!=null&&(cancelAnimationFrame(me.current),me.current=null)},[]),(0,z.useEffect)(()=>{if(F.current){let e=new ResizeObserver(()=>{ge()});return e.observe(F.current),()=>{e.disconnect()}}},[ge,h]);let _e=R(e=>e.nodes.registerNode),ve=R(e=>e.nodes.unregisterNode),ye=(0,z.useCallback)(()=>{Fe(!1)},[]),be=(0,z.useCallback)(()=>{Fe(!0)},[]),xe=(0,z.useRef)({sync:()=>null,hideOverlay:()=>null,showOverlay:()=>null});(0,z.useLayoutEffect)(()=>{xe.current.sync=he,xe.current.hideOverlay=ye,xe.current.showOverlay=be},[ye,be,he]),(0,z.useEffect)(()=>(_e(r,xe.current),()=>{ve(r)}),[r,_e,ve]);let we=(0,z.useMemo)(()=>v.actionBar||pg,[v.actionBar]),Te=(0,z.useMemo)(()=>v.componentOverlay||mg,[v.componentOverlay]),Ee=(0,z.useCallback)(e=>{j.getState().draggedItem||(e.target.closest(`[data-puck-overlay-portal]`)||e.stopPropagation(),y(_?{type:`setUi`,ui:{itemSelector:l?null:{index:i,zone:a}}}:{type:`setUi`,ui:{itemSelector:{index:i,zone:a}}}))},[i,a,r,l,_]),De=(0,z.useCallback)(()=>{let{nodes:e,zones:t}=ee.getState().state.indexes,n=e[r],i=n?.parentId?e[n?.parentId]:null;if(!i||!n.parentId)return;let a=`${i.parentId}:${i.zone}`,o=t[a].contentIds.indexOf(n.parentId);y({type:`setUi`,ui:{itemSelector:{zone:a,index:o}}})},[S,k]),Oe=(0,z.useCallback)(()=>{y({type:`duplicate`,sourceIndex:i,sourceZone:a})},[i,a]),ke=(0,z.useCallback)(()=>{y({type:`remove`,index:i,zone:a})},[i,a]),[Ae,je]=(0,z.useState)(!1),Me=vm(Bh,e=>e.hoveringComponent===r);(0,z.useEffect)(()=>{if(!F.current)return;let e=F.current,t=e=>{j.getState().draggedItem?je(!!ae):je(!0),e.stopPropagation()},n=e=>{e.stopPropagation(),je(!1)};return e.setAttribute(`data-puck-component`,r),e.setAttribute(`data-puck-dnd`,r),e.style.position=`relative`,e.addEventListener(`click`,Ee),e.addEventListener(`mouseover`,t),e.addEventListener(`mouseout`,n),()=>{e.removeAttribute(`data-puck-component`),e.removeAttribute(`data-puck-dnd`),e.removeEventListener(`click`,Ee),e.removeEventListener(`mouseover`,t),e.removeEventListener(`mouseout`,n)}},[F.current,Ee,O,a,r,ae,m]);let[Pe,Fe]=(0,z.useState)(!1),[Ie,Le]=(0,z.useState)(!0),[Re,Be]=(0,z.useTransition)();(0,z.useEffect)(()=>{Be(()=>{Ae||Me||l?(ge(),Fe(!0),He(!1)):Fe(!1)})},[Ae,Me,l,b]);let[Ve,He]=(0,z.useState)(!1),Ue=Uh(e=>{e?Be(()=>{he(),Le(!0)}):Le(!1)});(0,z.useEffect)(()=>{ae&&He(!0)},[ae]),(0,z.useEffect)(()=>{if(Ve)return Ue()},[Ve,Ue]),(0,z.useEffect)(()=>{if(!Ie||!(l||ae))return;let e=F.current;if(!e)return;let t=e.ownerDocument,n=t.defaultView;if(!n)return;x.current=0,ge();let r=()=>ge(),i=()=>ge();t.addEventListener(`scroll`,r,!0),n.addEventListener(`resize`,i);let a=0,o=e=>{if(e-x.current>=cg){x.current=e;let t=F.current;if(t){let e=t.getBoundingClientRect(),n=pe.current;(!n||Math.abs(e.x-n.x)>.5||Math.abs(e.y-n.y)>.5||Math.abs(e.width-n.width)>.5||Math.abs(e.height-n.height)>.5)&&(pe.current=e,ge())}}a=requestAnimationFrame(o)};return a=requestAnimationFrame(o),()=>{t.removeEventListener(`scroll`,r,!0),n.removeEventListener(`resize`,i),cancelAnimationFrame(a)}},[Ie,l,ae,ge]);let We=(0,z.useCallback)(e=>{if(e&&e.ownerDocument.defaultView){let t=e.getBoundingClientRect(),n=t.x<0,r=t.y<0;n&&(e.style.transformOrigin=`left top`,e.style.left=`0px`),r&&(e.style.top=`12px`,n||(e.style.transformOrigin=`right top`))}},[g]),Ge=(0,z.useRef)(null);(0,z.useEffect)(()=>{We(Ge.current)},[Ge.current,We]),(0,z.useEffect)(()=>{if(p){N(p);return}if(F.current){let e=window.getComputedStyle(F.current);if(e.display===`inline`||e.display===`inline-block`){N(`x`);return}}N(f)},[F,p,f]);let Ke=L(`action-selectparent`),qe=L(`action-duplicate`),Je=L(`action-delete`),Ye=(0,z.useMemo)(()=>S?.areaId&&S?.areaId!==`root`&&(0,B.jsx)(Ne.Action,{onClick:De,label:Ke,children:(0,B.jsx)(Se,{size:16})}),[S?.areaId,Ke]),Xe=(0,z.useMemo)(()=>c(s({},S),{areaId:r,zoneCompound:a,index:i,depth:t+1,registerLocalZone:E,unregisterLocalZone:D}),[S,r,a,i,t,E,D]),Ze=R(e=>e.currentRichText?.inlineComponentId===r?e.currentRichText:null),Qe=A.duplicate||A.delete;return(0,B.jsxs)(Hh,{value:Xe,children:[Ie&&Pe&&(0,rt.createPortal)((0,B.jsxs)(`div`,{className:sg({isSelected:l,isDragging:ae,hover:Ae||Me}),style:s({},de),"data-puck-overlay":!0,children:[u,o&&(0,B.jsx)(`div`,{className:sg(`loadingOverlay`),children:(0,B.jsx)(T,{})}),(0,B.jsx)(`div`,{className:sg(`actionsOverlay`),style:{top:ug/g},children:(0,B.jsx)(`div`,{className:sg(`actions`),style:{transform:`scale(${1/g}`,top:dg/g,right:0,paddingLeft:fg,paddingRight:fg},ref:Ge,children:(0,B.jsxs)(we,{parentAction:Ye,label:d,children:[Ze&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(nt,{editor:Ze.editor,field:Ze.field,inline:!0,readOnly:!1}),Qe&&(0,B.jsx)(Ne.Separator,{})]}),A.duplicate&&(0,B.jsx)(Ne.Action,{onClick:Oe,label:qe,children:(0,B.jsx)(Ce,{className:sg(`actionsAction`)})}),A.delete&&(0,B.jsx)(Ne.Action,{onClick:ke,label:Je,children:(0,B.jsx)(ze,{className:sg(`actionsAction`)})})]})})}),(0,B.jsx)(`div`,{className:sg(`overlayWrapper`),children:(0,B.jsx)(Te,{componentId:r,componentType:n,hover:Ae,isSelected:l,children:(0,B.jsx)(`div`,{className:sg(`overlay`)})})})]}),ce||document.body),e(se)]})};u();var gg={DropZone:`_DropZone_wc2ks_1`,"DropZone--hasChildren":`_DropZone--hasChildren_wc2ks_11`,"DropZone--isAreaSelected":`_DropZone--isAreaSelected_wc2ks_24`,"DropZone--hoveringOverArea":`_DropZone--hoveringOverArea_wc2ks_25`,"DropZone--isRootZone":`_DropZone--isRootZone_wc2ks_25`,"DropZone-item":`_DropZone-item_wc2ks_39`,"DropZone-linePlaceholder":`_DropZone-linePlaceholder_wc2ks_43`,"DropZone-hitbox":`_DropZone-hitbox_wc2ks_55`,"DropZone--isEnabled":`_DropZone--isEnabled_wc2ks_63`,"DropZone--isAnimating":`_DropZone--isAnimating_wc2ks_74`};u();var _g=(e,{allow:t,disallow:n})=>{if(!e)return!0;let r=new Set(t),i=new Set(n);return n?(i.has(e)&&r.has(e)&&i.delete(e),!i.has(e)):!t||r.has(e)};u(),u();var vg={Drawer:`_Drawer_1n90m_1`,"Drawer-draggable":`_Drawer-draggable_1n90m_8`,"Drawer-draggableBg":`_Drawer-draggableBg_1n90m_12`,"DrawerItem-draggable":`_DrawerItem-draggable_1n90m_22`,"DrawerItem--disabled":`_DrawerItem--disabled_1n90m_38`,DrawerItem:`_DrawerItem_1n90m_22`,"Drawer--isDraggingFrom":`_Drawer--isDraggingFrom_1n90m_48`,"DrawerItem-name":`_DrawerItem-name_1n90m_72`};u(),u(),u();function yg(e,t){let n=setTimeout(e,t);return()=>clearTimeout(n)}function bg(e,t){let n=()=>performance.now(),r,i=0;return function(...a){let o=n(),s=this;o-i>=t?(e.apply(s,a),i=o):(r?.(),r=yg(()=>{e.apply(s,a),i=n()},t-(o-i)))}}u();var xg=class{constructor(e,t){this.scaleFactor=1,this.frameEl=null,this.frameRect=null,this.target=e,this.original=t,this.frameEl=document.querySelector(`iframe#preview-frame`),this.frameEl&&(this.frameRect=this.frameEl.getBoundingClientRect(),this.scaleFactor=this.frameRect.width/(this.frameEl.contentWindow?.innerWidth||1))}get x(){return this.original.x}get y(){return this.original.y}get global(){return document!==this.target.ownerDocument&&this.frameRect?{x:this.x*this.scaleFactor+this.frameRect.left,y:this.y*this.scaleFactor+this.frameRect.top}:this.original}get frame(){return document===this.target.ownerDocument&&this.frameRect?{x:(this.x-this.frameRect.left)/this.scaleFactor,y:(this.y-this.frameRect.top)/this.scaleFactor}:this.original}};u();var Sg=typeof PointerEvent<`u`?PointerEvent:Event,Cg=class extends Sg{constructor(e,t){super(e,t),this._originalTarget=null,this.originalTarget=t.originalTarget}set originalTarget(e){this._originalTarget=e}get originalTarget(){return this._originalTarget}},wg=e=>e.sort((e,t)=>{let n=e.data,r=t.data;return n.depth>r.depth?1:r.depth>n.depth?-1:0}),Tg=e=>{let t=e?.id;if(!e)return null;if(e.type===`component`){let n=e.data;t=n.containsActiveZone?null:n.zone}else if(e.type===`void`)return`void`;return t},Eg=6,Dg=(e,t)=>{let n=[],r=e.target.ownerDocument.elementsFromPoint(e.x,e.y),i=r.find(e=>e.getAttribute(`data-puck-preview`)),a=r.find(e=>e.getAttribute(`data-puck-drawer`));if(a&&(r=[a]),i){let t=Wh();t&&(r=t.elementsFromPoint(e.frame.x,e.frame.y))}if(r)for(let i=0;i<r.length;i++){let a=r[i],o=a.getAttribute(`data-puck-dropzone`),s=a.getAttribute(`data-puck-dnd`),c=a.hasAttribute(`data-puck-dnd-void`);if(Eg&&(o||s)&&!c){let t=a.getBoundingClientRect(),n={left:t.left+Eg,right:t.right-Eg,top:t.top+Eg,bottom:t.bottom-Eg};if(e.frame.x<n.left||e.frame.x>n.right||e.frame.y>n.bottom||e.frame.y<n.top)continue}if(o){let e=t.registry.droppables.get(o);e&&n.push(e)}if(s){let e=t.registry.droppables.get(s);e&&n.push(e)}}return n},Og=(e,t)=>{let n=Dg(e,t);if(n.length>0){let e=wg(n),r=t.dragOperation.source,i=e.findIndex(e=>e.id===r?.id),a=r?.id,o=[...e];a&&i>-1&&o.splice(i,1),o=o.filter(e=>{let t=e.data;if(a&&i>-1&&t.path.indexOf(a)>-1)return!1;if(e.type===`dropzone`){let t=e.data;if(!t.isDroppableTarget||t.areaId===a)return!1}else if(e.type===`component`&&!e.data.inDroppableZone)return!1;return!0}),o.reverse();let s=o[0];if(!s)return{zone:null,area:null};let c=s.data,l=`containsActiveZone`in c;return{zone:Tg(s),area:l&&c.containsActiveZone?o[0].id:o[0]?.data.areaId}}return{zone:w,area:le}},kg=({onChange:e},t)=>class extends fi{constructor(n,r){super(n),typeof window<`u`&&this.registerEffect(()=>{let r=bg(r=>{let i=new xg(r instanceof Cg&&r.originalTarget||r.target,{x:r.clientX,y:r.clientY});document.elementsFromPoint(i.global.x,i.global.y).some(e=>e.id===t)&&e(Og(i,n),n)},50),i=e=>{r(e)};return document.body.addEventListener(`pointermove`,i,{capture:!0}),()=>{document.body.removeEventListener(`pointermove`,i,{capture:!0})}})}};u();var Ag=({zones:e,itemId:t,targetZone:n,getExpectedOrder:r})=>{let i=Wh();if(!i||Xh(i))return()=>{};let a=Array.from(new Set(e)).map(e=>`${qh(e)} > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`).join(`, `),o=()=>{let e=new Map;return i.querySelectorAll(a).forEach(n=>{let r=n.getAttribute(`data-puck-component`);r&&r!==t&&e.set(r,{el:n,rect:n.getBoundingClientRect()})}),e},s=o(),c=r();return()=>{Zh(i,{zones:e,itemId:t,targetZone:n,getExpectedOrder:r,initialExpectedOrder:c},()=>{o().forEach(({el:e,rect:t},n)=>{let r=s.get(n)?.rect;if(!r)return;let i=r.x-t.x,a=r.y-t.y;Math.abs(i)<1&&Math.abs(a)<1||e.animate({translate:[`${i}px ${a}px 0`,`0px 0px 0`]},Jh)})})}};u();var jg=(e,{isDraggingBetweenSlots:t=!1,isNewComponent:n=!1}={})=>e===`auto`?t||n?`static`:`fluid`:e;u(),u(),u();var Mg=(e,t)=>{let n=e.indexes.nodes[t];if(!n)return;let r=`${n.parentId}:${n.zone}`;return{zone:r,index:e.indexes.zones[r].contentIds.indexOf(t)}};function Ng(e,t,n=`force`,r=!1,i){return l(this,null,function*(){let a=yield t().resolveComponentData(e,n);if(!a.didChange&&!r)return;let o=Mg(t().state,a.node.props.id);if(!o){console.warn(`Warning: Could not find component with id "${e.props.id}" to resolve its data. Component may have been removed or the id is invalid.`);return}t().dispatch({type:`replace`,data:S(a.node),destinationIndex:o.index,destinationZone:o.zone,ui:i})})}var Pg=(e,t,n,r)=>l(null,null,function*(){let{getState:i}=r,a={type:`insert`,componentType:e,destinationIndex:n,destinationZone:t,id:ee(e)},o=i().state,l=b(o,a,i()),u=i().dispatch;u(c(s({},a),{recordHistory:!0}));let d={index:n,zone:t};u({type:`setUi`,ui:{itemSelector:d}});let f=M(d,l);f&&(yield Ng(f,i,`insert`))});u();var Fg=(e,t,n,r)=>l(null,null,function*(){let i=r.getState().dispatch;i({type:`move`,sourceIndex:t.index,sourceZone:t.zone??w,destinationIndex:n.index,destinationZone:n.zone??w,recordHistory:!1});let a=r.getState().state.indexes.nodes[e]?.data;a&&(yield Ng(a,r.getState,`move`))});u();function Ig(e){function t(e){return e?e.getAttribute(`dir`)||t(e.parentElement):`ltr`}return e?t(e):`ltr`}u(),u(),u();var Lg=(e,t,n)=>Math.max(t,Math.min(n,e)),Rg=(e,t)=>{let n=Lg(e.x,Math.min(t.x1,t.x2),Math.max(t.x1,t.x2)),r=Lg(e.y,Math.min(t.y1,t.y2),Math.max(t.y1,t.y2));return Math.hypot(e.x-n,e.y-r)};u();var zg=e=>{let t=e.replace(/\[[^\]]*\]/g,` `).trim();return t&&t!==`none`?t.split(/\s+/).length:0},Bg=(e,t,n=t.getComputedStyle(e))=>{let r=n.display,i=Ig(e)===`rtl`;if(r===`flex`||r===`inline-flex`){let e=n.flexDirection;if(e.startsWith(`row`)){let t=e===`row-reverse`;return{axis:`x`,reversed:i?!t:t}}return{axis:`y`,reversed:e===`column-reverse`}}return(r===`grid`||r===`inline-grid`)&&(n.gridAutoFlow.startsWith(`column`)||zg(n.gridTemplateColumns)>1)?{axis:`x`,reversed:i}:{axis:`y`,reversed:!1}},Vg=({axis:e,reversed:t})=>{let n=e===`x`,r=t?-1:1;return{horizontal:n,reversed:t,forward:r,start:e=>n?t?e.right:e.left:t?e.bottom:e.top,end:e=>n?t?e.left:e.right:t?e.top:e.bottom,isBefore:(e,t)=>r>0?e<=t:e>=t}},Hg=(e,t,n)=>{let r=e.ownerDocument.defaultView;if(!r)return null;let i=new Map(n.map((e,t)=>[e,t])),a=Array.from(e.querySelectorAll(`:scope > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`)).map(e=>({index:i.get(e.getAttribute(`data-puck-component`)??``)??-1,el:e})).filter(e=>e.index!==-1).sort((e,t)=>e.index-t.index).map(({index:e,el:t})=>({index:e,rect:t.getBoundingClientRect()}));if(a.length===0)return 0;let{horizontal:o,reversed:s,start:c,end:l}=Vg(Bg(e,r)),u=(e,t,n,r=[n])=>{let i=1/0,a=-1/0;for(let e of r)i=Math.min(i,o?e.top:e.left),a=Math.max(a,o?e.bottom:e.right);return o?{index:e,x1:t,x2:t,y1:n.top,y2:n.bottom,laneStart:i,laneEnd:a}:{index:e,x1:n.left,x2:n.right,y1:t,y2:t,laneStart:i,laneEnd:a}},d=[],f=(e,t,n)=>{let r=n===`before`?c(t):l(t);return u(e,r,t)};for(let e=0;e<=a.length;e++){let t=a[e-1],n=a[e];if(!n)d.push(f(t.index+1,t.rect,`after`));else if(!t)d.push(f(n.index,n.rect,`before`));else if(n.index-t.index>1)d.push(f(t.index+1,t.rect,`after`)),d.push(f(n.index,n.rect,`before`));else if(s?l(t.rect)<c(n.rect):l(t.rect)>c(n.rect))d.push(f(n.index,n.rect,`before`)),d.push(f(n.index,t.rect,`after`));else{let e=(l(t.rect)+c(n.rect))/2;d.push(u(n.index,e,n.rect,[t.rect,n.rect]))}}let p=o?t.y:t.x,m=null,h=1/0,g=null,_=1/0;for(let e of d){let n=Rg(t,e);n<h&&(h=n,m=e),p>=e.laneStart&&p<=e.laneEnd&&n<_&&(_=n,g=e)}return(g??m)?.index??null};u();var Ug=(e,t)=>{let n=document.querySelector(`iframe#preview-frame`);if(!n||e.ownerDocument!==n.contentDocument)return t;let r=n.getBoundingClientRect(),i=r.width/(n.contentWindow?.innerWidth||1);return i>0?{x:(t.x-r.left)/i,y:(t.y-r.top)/i}:t},Wg=e=>{let t=I(),n=(0,z.useRef)(null),r=(0,z.useCallback)(e=>{let t=Wh()?.querySelector(`[data-puck-entry]`);e?t?.setAttribute(`data-puck-line-drag`,`true`):t?.removeAttribute(`data-puck-line-drag`)},[]),i=(0,z.useCallback)((e,n)=>{let r=Wh()?.querySelector(qh(e));return r?Hg(r,Ug(r,n.dragOperation.position.current),rg(t.getState().state,e)):null},[t]),a=(0,z.useCallback)(n=>{let{previewIndex:r={}}=e.getState(),i=Object.values(r).find(e=>e?.linePlaceholder);if(!i)return;let a=Wh()?.querySelector(qh(i.zone));if(!a)return;let o=Ug(a,n.dragOperation.position.current),l=a.getBoundingClientRect();if(!(o.x>=l.left&&o.x<=l.right&&o.y>=l.top&&o.y<=l.bottom))return;let u=Hg(a,o,rg(t.getState().state,i.zone));u!==null&&u!==i.index&&e.setState({previewIndex:c(s({},r),{[i.zone]:c(s({},i),{index:u})})})},[t,e]),o=(0,z.useCallback)(()=>{var e;(e=n.current)==null||e.call(n),n.current=null},[]),l=(0,z.useCallback)(e=>{o();let t=Wh();if(!t)return;let r=null,i=()=>{r===null&&(r=requestAnimationFrame(()=>{r=null,a(e)}))};t.addEventListener(`scroll`,i,{capture:!0,passive:!0}),n.current=()=>{r!==null&&cancelAnimationFrame(r),t.removeEventListener(`scroll`,i,{capture:!0})}},[o,a]);return(0,z.useEffect)(()=>o,[o]),{getTargetIndex:i,setActive:r,startScrollTracking:l,stopScrollTracking:o,update:a}},Gg=(0,z.createContext)({dragListeners:{}});function Kg(e,t,n=[]){let{setDragListeners:r}=(0,z.useContext)(Gg);(0,z.useEffect)(()=>{r&&r(n=>c(s({},n),{[e]:[...n[e]||[],t]}))},n)}var qg=100,Jg=e=>{let t=(0,z.useRef)(null);return(0,z.useCallback)(n=>{Bm.setState({fallbackEnabled:!1});let r=ee();t.current=r,setTimeout(()=>{t.current===r&&(Bm.setState({fallbackEnabled:!0}),n.collisionObserver.forceUpdate(!0))},e)},[])},Yg=({children:e,disableAutoScroll:t,behavior:n=`auto`})=>{let r=R(e=>e.dispatch),i=R(e=>e.instanceId),a=I(),o=(0,z.useRef)(null),l=Jg(100),[u]=(0,z.useState)(()=>{let e=new Map;return N(()=>({zoneDepthIndex:{},nextZoneDepthIndex:{},areaDepthIndex:{},nextAreaDepthIndex:{},draggedItem:null,previewIndex:{},enabledIndex:{},hoveringComponent:null,registerRootVirtualizer:(t,n)=>{e.set(t,n)},unregisterRootVirtualizer:t=>{e.delete(t)},scrollToComponent:t=>{let n=Array.from(e.values());if(n.length>0)for(let e of n){let n=e.resolveIndex(t);n<0||e.virtualizer.scrollToIndex(n,{behavior:`auto`,align:`auto`})}else(Wh()?.querySelector(Kh(t)))?.scrollIntoView({behavior:`smooth`})}}))}),d=(0,z.useCallback)(e=>{let{zoneDepthIndex:t={},areaDepthIndex:n={}}=u.getState()||{},r=Object.keys(t).length>0,i=Object.keys(n).length>0,a=!1,o=!1;return(e.zone&&!t[e.zone]||!e.zone&&r)&&(a=!0),(e.area&&!n[e.area]||!e.area&&i)&&(o=!0),{zoneChanged:a,areaChanged:o}},[u]),f=(0,z.useCallback)((e,t)=>{let{zoneChanged:n,areaChanged:r}=d(e);(n||r)&&(u.setState({zoneDepthIndex:e.zone?{[e.zone]:!0}:{},areaDepthIndex:e.area?{[e.area]:!0}:{}}),l(t),setTimeout(()=>{t.collisionObserver.forceUpdate(!0)},50),o.current=null)},[u]),p=it(f,qg),m=()=>{p.cancel(),o.current=null};(0,z.useEffect)(()=>{},[]);let[h]=(0,z.useState)(()=>[...t?Bu.plugins.filter(e=>e!==pu):Bu.plugins,kg({onChange:(e,t)=>{let n=u.getState(),{zoneChanged:r,areaChanged:i}=d(e),a=t.dragOperation.status.dragging;if(i||r){let t={},n={};e.zone&&(t={[e.zone]:!0}),e.area&&(n={[e.area]:!0}),u.setState({nextZoneDepthIndex:t,nextAreaDepthIndex:n})}if(e.zone!==`void`&&n?.zoneDepthIndex.void){f(e,t);return}if(i){if(a){let n=o.current;n&&n.area===e.area&&n.zone===e.zone||(m(),p(e,t),o.current=e)}else m(),f(e,t);return}r&&f(e,t),m()}},i)]),g=Am(),[_,v]=(0,z.useState)({}),y=(0,z.useRef)(null),b=(0,z.useRef)(void 0),{getTargetIndex:x,setActive:S,startScrollTracking:C,stopScrollTracking:w,update:T}=Wg(u),E=(0,z.useMemo)(()=>({mode:`edit`,areaId:`root`,depth:0}),[]);return(0,B.jsx)(Gg.Provider,{value:{dragListeners:_,setDragListeners:v},children:(0,B.jsx)(Od,{plugins:h,sensors:g,onDragEnd:(e,t)=>{w(),(Wh()?.querySelector(`[data-puck-entry]`))?.removeAttribute(`data-puck-dragging`);let{source:n,target:i}=e.operation;if(!n){S(!1),u.setState({draggedItem:null});return}let{zone:o,index:l}=n.data,{previewIndex:d={}}=u.getState()||{},f=Object.values(d).find(e=>e?.props.id===n.id&&!e.ghost)??null,p=!e.canceled&&i?.type!==`void`&&f?.linePlaceholder?Ag({zones:b.current?[b.current.zone,f.zone]:[f.zone],itemId:f.type===`move`?f.props.id:void 0,targetZone:f.zone,getExpectedOrder:()=>rg(a.getState().state,f.zone)}):null,m=()=>{var n,d;if(S(!1),u.setState({draggedItem:null}),e.canceled||i?.type===`void`){u.setState({previewIndex:{}}),(n=_.dragend)==null||n.forEach(n=>{n(e,t)}),r({type:`setUi`,ui:{itemSelector:null,isDragging:!1}});return}let m=f&&f.linePlaceholder&&b.current&&f.zone===b.current.zone&&f.index>b.current.index?f.index-1:f?.index??l;f&&(u.setState({previewIndex:{}}),f.type===`insert`?Pg(f.componentType,f.zone,f.index,a):b.current&&Fg(f.props.id,b.current,c(s({},f),{index:m}),a),p?.());let h=b.current?.zone!==f?.zone||b.current?.index!==m;r({type:`setUi`,ui:{itemSelector:f?{index:m,zone:f.zone}:{index:l,zone:o},isDragging:!1},recordHistory:h}),(d=_.dragend)==null||d.forEach(n=>{n(e,t)})},h;h=Jt(()=>{n.status===`idle`&&(m(),h?.())})},onDragMove:(e,t)=>{var n;T(t),(n=_.dragmove)==null||n.forEach(n=>{n(e,t)})},onDragOver:(e,t)=>{var r;if(e.preventDefault(),!u.getState()?.draggedItem)return;m();let{source:i,target:o}=e.operation;if(!o||!i||o.type===`void`)return;let[s]=i.id.split(`:`),[c]=o.id.split(`:`),l=i.data,d=l.zone,f=l.index,p=``,h=0;if(o.type===`component`){let e=o.data;p=e.zone;let n=t.collisionObserver.collisions[0]?.data;h=Wm({position:Um(n?.direction,Ig(o.element)),sourceIndex:f,targetIndex:e.index,isSameZone:d===p})}else p=o.id.toString(),h=0;let g=a.getState().state.indexes.nodes[o.id]?.path||[];if(!(c===s||g.find(e=>{let[t]=e.split(`:`);return t===s}))){if(y.current===`new`){let e=jg(n,{isNewComponent:!0})===`static`;e&&(h=x(p,t)??h),S(e),u.setState({previewIndex:{[p]:{componentType:l.componentType,type:`insert`,index:h,zone:p,element:i.element,props:{id:i.id.toString()},linePlaceholder:e}}})}else{b.current||={zone:l.zone,index:l.index};let e=M(b.current,a.getState().state);if(e){let r=b.current.zone,a=r!==p,o=jg(n,{isDraggingBetweenSlots:a})===`static`;o&&(h=x(p,t)??h),S(o);let s={[p]:{componentType:l.componentType,type:`move`,index:h,zone:p,props:e.props,element:i.element,linePlaceholder:o}};if(o&&a){let t=u.getState().previewIndex[r],n=b.current.index;t&&!t.linePlaceholder&&(n=t.index),s[r]={componentType:l.componentType,type:`move`,index:n,zone:r,props:e.props,element:i.element,ghost:!0}}u.setState({previewIndex:s})}}(r=_.dragover)==null||r.forEach(n=>{n(e,t)})}},onDragStart:(e,t)=>{var r;n!==`fluid`&&C(t);let{source:i}=e.operation;if(i?.type===`component`){let e=i.data,t={zone:e.zone,index:e.index};b.current=t;let r=M(t,a.getState().state);if(r){let t=jg(n)===`static`;S(t),u.setState({previewIndex:{[e.zone]:{componentType:e.componentType,type:`move`,index:e.index,zone:e.zone,props:r.props,element:i.element,linePlaceholder:t}}})}}(r=_.dragstart)==null||r.forEach(n=>{n(e,t)})},onBeforeDragStart:e=>{let t=e.operation.source?.type===`drawer`;y.current=t?`new`:`existing`,b.current=void 0,u.setState({draggedItem:e.operation.source}),a.getState().selectedItem?.props.id===e.operation.source?.id?r({type:`setUi`,ui:{isDragging:!0},recordHistory:!1}):r({type:`setUi`,ui:{itemSelector:null,isDragging:!0},recordHistory:!1}),(Wh()?.querySelector(`[data-puck-entry]`))?.setAttribute(`data-puck-dragging`,`true`),S(!1)},children:(0,B.jsx)(Vh,{store:u,children:(0,B.jsx)(Hh,{value:E,children:e})})})})},Xg=({children:e,disableAutoScroll:t,behavior:n})=>R(e=>e.status)===`LOADING`?e:(0,B.jsx)(Yg,{disableAutoScroll:t,behavior:n,children:e}),Zg=f(`Drawer`,vg),Qg=f(`DrawerItem`,vg),$g=({children:e,name:t,label:n,dragRef:r,isDragDisabled:i})=>{let a=(0,z.useMemo)(()=>e||(({children:e})=>(0,B.jsx)(`div`,{className:Qg(`default`),children:e})),[e]);return(0,B.jsx)(`div`,{className:Qg({disabled:i}),ref:r,onMouseDown:e=>e.preventDefault(),"data-testid":r?`drawer-item:${t}`:``,"data-puck-drawer-item":!0,children:(0,B.jsx)(a,{name:t,children:(0,B.jsx)(`div`,{className:Qg(`draggableWrapper`),children:(0,B.jsxs)(`div`,{className:Qg(`draggable`),children:[(0,B.jsx)(`div`,{className:Qg(`name`),children:n??t}),(0,B.jsx)(`div`,{className:Qg(`icon`),children:(0,B.jsx)(Tm,{})})]})})})})},e_=({children:e,name:t,label:n,id:r,isDragDisabled:i})=>{let a=ig((0,z.useContext)(Bh)),{ref:o}=Md({id:r,data:{componentType:t},disabled:i,type:`drawer`,plugins:[Vl.configure({dropAnimation:a})]});return(0,B.jsxs)(`div`,{className:Zg(`draggable`),children:[(0,B.jsx)(`div`,{className:Zg(`draggableBg`),children:(0,B.jsx)($g,{name:t,label:n,children:e})}),(0,B.jsx)(`div`,{className:Zg(`draggableFg`),children:(0,B.jsx)($g,{name:t,label:n,dragRef:o,isDragDisabled:i,children:e})})]})},t_=({name:e,children:t,id:n,label:r,index:i,isDragDisabled:a})=>{let o=n||e,[s,c]=(0,z.useState)(ee(o));return i!==void 0&&console.error("Warning: The `index` prop on Drawer.Item is deprecated and no longer required."),Kg(`dragend`,()=>{c(ee(o))},[o]),(0,B.jsx)(`div`,{children:(0,B.jsx)(e_,{name:e,label:r,id:s,isDragDisabled:a,children:t})},s)},n_=({children:e,droppableId:t,direction:n})=>{t&&console.error("Warning: The `droppableId` prop on Drawer is deprecated and no longer required."),n&&console.error("Warning: The `direction` prop on Drawer is deprecated and no longer required to achieve multi-directional dragging.");let r=kh(),{ref:i}=lf({id:r,type:`void`,collisionPriority:0});return(0,B.jsx)(`div`,{className:Zg(),ref:i,"data-puck-dnd":r,"data-puck-drawer":!0,"data-puck-dnd-void":!0,children:e})};n_.Item=t_,u();var r_=(e,t)=>e.getState().state.indexes.zones[t].contentIds.length,i_=({zoneCompound:e,userMinEmptyHeight:t,ref:n})=>{let r=I(),[i,a]=(0,z.useState)(0),[o,s]=(0,z.useState)(!1),{draggedItem:c,isZone:l}=vm(Bh,t=>({draggedItem:t.draggedItem?.data.zone===e?t.draggedItem:null,isZone:t.draggedItem?.data.zone===e})),u=(0,z.useRef)(0),d=Uh(t=>{if(t){let t=r_(r,e);if(a(0),t||u.current===0){s(!1);return}let n=r.getState().selectedItem,i=r.getState().state.indexes.zones,o=r.getState().nodes;o.setOverlayVisible(n?.props.id,!1),setTimeout(()=>{let t=i[e]?.contentIds||[];o.syncNodes(t),n&&setTimeout(()=>{o.syncNode(n.props.id),o.setOverlayVisible(n.props.id,!0)},200),s(!1)},100)}},[r,i,e]);(0,z.useEffect)(()=>{if(c&&n.current&&l){let t=n.current.getBoundingClientRect();return u.current=r_(r,e),a(t.height),s(!0),d()}},[n.current,c,d]);let f=isNaN(Number(t))?t:`${t}px`;return[i?`${i}px`:f,o]};u(),u();function a_(e,t){let n=Ad();return(0,z.useCallback)((...t)=>l(null,null,function*(){return yield n?.renderer.rendering,e(...t)}),[...t,n])}var o_=(e,t)=>{let n=(0,z.useContext)(Bh),r=vm(Bh,e=>e.previewIndex[t]),i=R(e=>e.state.ui.isDragging),[a,o]=(0,z.useState)(e),[s,c]=(0,z.useState)(r),l=a_((e,t,n,r,i,a)=>{(!n||i)&&(t&&!t.linePlaceholder?o(re(e.filter(e=>e!==t.props.id),t.index,t.props.id)):o(i&&!a?e.filter(e=>e!==r):e),c(t))},[]);return(0,z.useEffect)(()=>{let t=n.getState(),a=t.draggedItem?.id,o=Object.values(t.previewIndex||{}),s=o.length>0,c=o.some(e=>e?.linePlaceholder);l(e,r,i,a,s,c)},[e,r,i]),[a,s]};u();var s_=`dynamic`,c_=`x`,l_=`y`,u_=(e,t)=>{let n=R(e=>e.status),[r,i]=(0,z.useState)(t||l_),a=(0,z.useCallback)(()=>{if(e.current){let t=window.getComputedStyle(e.current);t.display===`grid`?i(s_):t.display===`flex`&&t.flexDirection===`row`?i(c_):i(l_)}},[e.current]);return(0,z.useEffect)(()=>{let e=()=>{a()};return window.addEventListener(`viewportchange`,e),()=>{window.removeEventListener(`viewportchange`,e)}},[]),(0,z.useEffect)(a,[n,t]),[r,a]};u();var d_=({componentId:e,zone:t})=>{let n=R(e=>e.config),r=R(e=>e.metadata),i=R(Tt(n=>{let r=n.state.indexes;return(r.zones[`${e}:${t}`]?.contentIds??[]).map(e=>r.nodes[e].flatData)}));return(0,B.jsx)(_t,{content:i,zone:t,config:n,metadata:r})};u();function f_(e,t,n,r,i){let a=(0,z.useRef)(null),o=(0,z.useRef)(null),c=(0,z.useRef)(t.props),l=(0,z.useMemo)(()=>lt(n,r,i),[n,r,i]),u=(0,z.useMemo)(()=>{let n=(t.type===`root`?e.root:e.components?.[t.type])?.fields??{},r=a.current!==l,i,u=!1;if(!o.current||r)for(let e in t.props)n[e]?.type===`slot`&&(u=!0);else{i=[`id`];let e=new Set([...Object.keys(t.props),...Object.keys(o.current)]);for(let r of e)t.props[r]!==o.current[r]&&(i.push(r),n[r]?.type===`slot`&&(u=!0))}let d=g(t,l,e,!1,u,i).props;return o.current=t.props,a.current=l,c.current=i?s(s({},c.current),d):d,c.current},[e,t,l]);return(0,z.useMemo)(()=>s(s({},t.props),u),[t.props,u])}u(),u(),u();var p_=(e,t={})=>{if(!e)return;let{disableDrag:n=!1,disableDragOnFocus:r=!0}=t,i=e=>{e.stopPropagation()};e.addEventListener(`mouseover`,i,{capture:!0});let a=()=>{setTimeout(()=>{e.addEventListener(`pointerdown`,i,{capture:!0})},200)},o=()=>{e.removeEventListener(`pointerdown`,i,{capture:!0})};return n?e.addEventListener(`pointerdown`,i,{capture:!0}):r&&(e.addEventListener(`focus`,a,{capture:!0}),e.addEventListener(`blur`,o,{capture:!0})),e.setAttribute(`data-puck-overlay-portal`,`true`),()=>{e.removeEventListener(`mouseover`,i,{capture:!0}),n?e.removeEventListener(`pointerdown`,i,{capture:!0}):r&&(e.removeEventListener(`focus`,a,{capture:!0}),e.removeEventListener(`blur`,o,{capture:!0})),e.removeAttribute(`data-puck-overlay-portal`)}};u();var m_=f(`InlineTextField`,{InlineTextField:`_InlineTextField_104qp_1`}),h_=(0,z.memo)(({propPath:e,componentId:t,value:n,isReadOnly:r,opts:i={}})=>{let a=(0,z.useRef)(null),o=I(),u=i.disableLineBreaks??!1;(0,z.useEffect)(()=>{let r=o.getState(),i=r.state.indexes.nodes[t].data;if(!r.getComponentConfig(i.type))throw Error(`InlineTextField Error: No config defined for ${i.type}`);if(a.current){let r=n??``;r!==a.current.innerText&&a.current.replaceChildren(r);let i=p_(a.current),d=n=>l(null,null,function*(){let r=o.getState().state.indexes.nodes[t],i=n.target.innerText;u&&(i=i.replaceAll(/\n/gm,``));let a=sm(r.data.props,e,i);yield Ng(c(s({},r.data),{props:a}),o.getState,`replace`,!0)});return a.current.addEventListener(`input`,d),()=>{var e;(e=a.current)==null||e.removeEventListener(`input`,d),i?.()}}},[o,a.current,n,u]);let[d,f]=(0,z.useState)(!1),[p,m]=(0,z.useState)(!1);return(0,B.jsx)(`span`,{className:m_(),ref:a,contentEditable:d||p?`plaintext-only`:`false`,onClick:e=>{e.preventDefault(),e.stopPropagation()},onClickCapture:e=>{e.preventDefault(),e.stopPropagation();let n=Mg(o.getState().state,t);o.getState().setUi({itemSelector:n})},onKeyDown:e=>{e.stopPropagation(),(u&&e.key===`Enter`||r)&&e.preventDefault()},onKeyUp:e=>{e.stopPropagation(),e.preventDefault()},onMouseOverCapture:()=>f(!0),onMouseOutCapture:()=>f(!1),onFocus:()=>m(!0),onBlur:()=>m(!1)})}),g_=()=>({text:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable?(0,B.jsx)(h_,{propPath:r,componentId:t,value:e,opts:{disableLineBreaks:!0},isReadOnly:i}):e,textarea:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable?(0,B.jsx)(h_,{propPath:r,componentId:t,value:e,isReadOnly:i}):e,custom:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable&&typeof e==`string`?(0,B.jsx)(h_,{propPath:r,componentId:t,value:e,isReadOnly:i}):e});u();var __=(0,z.lazy)(()=>a(()=>import(`./Editor-44C53YAG-CGZ5dcpD.js`).then(e=>({default:e.Editor})),__vite__mapDeps([24,1,2,3,4,22,19,23,5,6,7,8,9,10,11,12,13,14,15,16,17,18,20]),import.meta.url)),v_=(0,z.lazy)(()=>a(()=>import(`./Render-DQXAYUBI-CmbzYJTQ.js`).then(e=>({default:e.RichTextRender})),__vite__mapDeps([21,1,2,3,4,19,22,23]),import.meta.url)),y_=(0,z.memo)(({value:e,componentId:t,propPath:n,field:r,id:i})=>{let a=(0,z.useRef)(null),o=I(),u=e=>{e.preventDefault(),e.stopPropagation()},d=e=>{e.preventDefault(),e.stopPropagation();let n=Mg(o.getState().state,t);o.getState().setUi({itemSelector:n})};(0,z.useEffect)(()=>{if(!a.current)return;let e=p_(a.current,{disableDragOnFocus:!0});return()=>e?.()},[a.current]);let f=(0,z.useCallback)((e,r)=>l(null,null,function*(){let i=o.getState().state.indexes.nodes[t],a=sm(i.data.props,n,e);yield Ng(c(s({},i.data),{props:a}),o.getState,`replace`,!0,r)}),[o,t,n]),p=(0,z.useCallback)(e=>{o.setState({currentRichText:{inlineComponentId:t,inline:!0,field:r,editor:e,id:i}})},[r,t]);if(!r.contentEditable)return(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(pt,{content:e}),children:(0,B.jsx)(v_,{content:e,field:r})});let m={content:e,onChange:f,field:r,inline:!0,onFocus:p,id:i,name:n};return(0,B.jsx)(`div`,{ref:a,onClick:u,onClickCapture:d,children:(0,B.jsx)(z.Suspense,{fallback:(0,B.jsx)(wh,s({},m)),children:(0,B.jsx)(__,s({},m))})})});y_.displayName=`InlineEditorWrapper`;var b_=()=>({richtext:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>{let{contentEditable:a=!0,tiptap:o}=n;if(a===!1||i)return(0,B.jsx)(v_,{content:e,field:n});let s=`${t}_${n.type}_${r}`;return(0,B.jsx)(y_,{value:e,componentId:t,propPath:r,field:n,id:s},s)}});u(),u();function x_(e,t,n=[]){if(Object.is(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t))return!1;let r=new Set(n),i=Object.keys(e).filter(e=>!r.has(e)),a=Object.keys(t).filter(e=>!r.has(e));if(i.length!==a.length)return!1;for(let n=0;n<i.length;n++){let r=i[n];if(!Object.prototype.hasOwnProperty.call(t,r))return!1;let a=e[r],o=t[r];if(!Object.is(a,o))return!1}return!0}var S_=(0,z.memo)(({Component:e,componentProps:t})=>(0,B.jsx)(e,s({},t)),(e,t)=>{let n=!0;return`puck`in e.componentProps&&`puck`in t.componentProps&&(n=De(e.componentProps.puck,t.componentProps.puck)),e.Component===t.Component&&x_(e.componentProps,t.componentProps,[`puck`])&&n});u();var C_=5,w_=320,T_=new Map,E_=e=>T_.get(e)??w_,D_=(e,t)=>{t<=0||T_.set(e,t)},O_=({contentIds:e,zoneCompound:t,renderItem:n})=>{let r=R(e=>e.selectedItem?.props.id??null),i=Wh(),a=(0,z.useContext)(Bh),o=vm(Bh,e=>{let t=e.draggedItem?.id;return t?String(t):null}),s=vm(Bh,e=>{if(e.draggedItem?.id){let[t]=Object.entries(e.previewIndex??{}).find(([,e])=>!e?.ghost)??[];return t?.split(`:`)[0]}return null}),c=i?.defaultView,l=(0,z.useRef)(new Map),u=I(),d=(0,z.useCallback)(t=>{if(!t||t===`root`)return-1;let n=e.indexOf(t);if(n>-1)return n;let r=u.getState().state.indexes.nodes?.[t]?.path??[];for(let t=r.length-1;t>=0;--t){let n=r[t]?.split(`:`)[0];if(!n||n===`root`)continue;let i=e.indexOf(n);if(i>-1)return i}return-1},[u,e]),f=(0,z.useMemo)(()=>{let e=new Set;return[r,o,s].forEach(t=>{let n=d(t);n>-1&&e.add(n)}),Array.from(e).sort((e,t)=>e-t)},[s,o,d,r]),p=(0,z.useCallback)(e=>{let t=Rp(e);return f.forEach(e=>{t.includes(e)||t.push(e)}),t.sort((e,t)=>e-t),t},[f]),m=rm({count:e.length,getItemKey:t=>e[t],estimateSize:t=>E_(e[t]),getScrollElement:()=>c??null,overscan:C_,observeElementRect:(e,t)=>c?Vp(e,t):zp(e,t),observeElementOffset:(e,t)=>c?Gp(e,t):Wp(e,t),scrollToFn:(e,t,n)=>c?Jp(e,t,n):Yp(e,t,n),rangeExtractor:p,initialOffset:()=>c?c.scrollY:0});(0,z.useEffect)(()=>(a.getState().registerRootVirtualizer(t,{resolveIndex:e=>d(e),virtualizer:m}),()=>{a.getState().unregisterRootVirtualizer(t)}),[d,m,t,a]);let h=(0,z.useCallback)(e=>{let t=l.current.get(e);if(t)return t;let n=t=>{if(!t)return;let n=Math.ceil(t.getBoundingClientRect().height)||w_;typeof n==`number`&&n>0&&D_(e,n)};return l.current.set(e,n),n},[]);(0,z.useEffect)(()=>{let t=new Set(e);Array.from(l.current.keys()).forEach(e=>{t.has(e)||l.current.delete(e)})},[e]);let g=m.getVirtualItems(),_=m.getTotalSize(),v=(0,z.useMemo)(()=>{let t=[],r=0,i=-1;g.forEach(a=>{if(!a)return;let o=e[a.index],s=Math.max(a.start-r,0);s>0&&t.push((0,B.jsx)(`div`,{style:{height:`${s}px`}},`gap:${i}:${a.index}`)),t.push(n({componentId:o,index:a.index,measureRef:h(o)})),r=a.end,i=a.index});let a=Math.max(_-r,0);return a>0&&t.push((0,B.jsx)(`div`,{style:{height:`${a}px`}},`gap:${i}:end`)),t},[_,g,h]);return(0,B.jsx)(B.Fragment,{children:v})};u();var k_=f(`DropZone`,gg),A_=`var(--puck-line-placeholder-width, 2px)`,j_=({zoneRef:e,contentIds:t,index:n})=>{let[r,i]=(0,z.useState)();return(0,z.useLayoutEffect)(()=>{let r=e.current,a=r?.ownerDocument.defaultView;if(!r||!a)return;let o=e=>e?a.getComputedStyle(e):void 0,s=e=>parseFloat(e??``)||0,c=e=>{let n=t[e];if(n===void 0)return;let i=r.querySelector(`:scope > ${Kh(n)}:not([data-dnd-dragging])`);if(i)return{el:i,rect:i.getBoundingClientRect()}},l=r.getBoundingClientRect(),u=a.getComputedStyle(r),d=c(n-1),f=c(n),p=f??d,{horizontal:m,reversed:h,forward:g,start:_,end:v,isBefore:y}=Vg(Bg(r,a,u)),b=s(m?u.columnGap:u.rowGap),x=(e,t)=>{let n=t===`start`==!h?m?`marginLeft`:`marginTop`:m?`marginRight`:`marginBottom`;return s(o(e)?.[n])},S=s(u.borderLeftWidth),C=s(u.borderTopWidth),w=s(u.borderRightWidth),T=s(u.borderBottomWidth),E;E=f?d&&y(v(d.rect),_(f.rect))?(v(d.rect)+_(f.rect))/2:_(f.rect)-g*(Math.max(x(f.el,`start`),b)/2):d?v(d.rect)+g*(Math.max(x(d.el,`end`),b)/2):m?h?l.right-w-s(u.paddingRight):l.left+S+s(u.paddingLeft):h?l.bottom-T-s(u.paddingBottom):l.top+C+s(u.paddingTop),i(m?{top:(p?.rect.top??l.top+C+s(u.paddingTop))-l.top+r.scrollTop-C,height:p?.rect.height??l.height-C-T-s(u.paddingTop)-s(u.paddingBottom),left:Lg(E-l.left+r.scrollLeft-S,0,r.scrollWidth),width:A_,transform:`translateX(-50%)`}:{left:(p?.rect.left??l.left+S+s(u.paddingLeft))-l.left+r.scrollLeft-S,width:p?.rect.width??l.width-S-w-s(u.paddingLeft)-s(u.paddingRight),top:Lg(E-l.top+r.scrollTop-C,0,r.scrollHeight),height:A_,transform:`translateY(-50%)`})},[e,t,n]),r?(0,B.jsx)(`div`,{className:k_(`linePlaceholder`),style:r,"data-puck-line-placeholder":!0}):null},M_=f(`DropZone`,gg),N_=({element:e,label:t,override:n})=>e?(0,B.jsx)(`div`,{dangerouslySetInnerHTML:{__html:e.outerHTML}}):(0,B.jsx)($g,{name:t,children:n}),P_=e=>(0,B.jsx)(I_,s({},e)),F_=(0,z.memo)(({zoneCompound:e,componentId:t,index:n,dragAxis:r,collisionAxis:i,inDroppableZone:a,itemRef:o})=>{let l=R(e=>e.metadata),{depth:u=1}=(0,z.useContext)(zh)??{},d=(0,z.useContext)(Bh),f=R(Tt(e=>e.state.indexes.nodes[t]?.flatData.props)),p=R(e=>e.state.indexes.nodes[t]?.data.type),m=R(Tt(e=>e.state.indexes.nodes[t]?.data.readOnly)),h=I(),g=(0,z.useMemo)(()=>{if(f)return Ze({type:p,props:f});let n=d.getState().previewIndex[e];return t===n?.props.id?{type:n.componentType,props:n.props,previewType:n.type,element:n.element}:null},[h,t,e,p,f]),_=R(e=>g?.type?e.config.components[g.type]:null),v=(0,z.useMemo)(()=>({renderDropZone:P_,isEditing:!0,dragRef:null,metadata:s(s({},l),_?.metadata)}),[l,_?.metadata]),y=R(e=>e.overrides),b=R(e=>e.componentState[t]?.loadingCount>0),x=R(e=>e.selectedItem?.props.id===t||!1),S=L(`label-component`),C=L(`canvas-noconfig`,{type:(g?.type)?.toString()??``}),w=_?.label??g?.type.toString()??S,T=(0,z.useMemo)(()=>c(s(s({},_?.defaultProps),g?.props),{puck:v,editMode:!0}),[_?.defaultProps,g?.props,v]),E=(0,z.useMemo)(()=>({type:g?.type??p,props:T}),[g?.type,p,T]),D=R(e=>e.config),O=R(e=>e.plugins),k=R(e=>e.fieldTransforms),A=f_(D,E,(0,z.useMemo)(()=>s(s(s(s(s({},ct(P_,e=>(0,B.jsx)(d_,{componentId:t,zone:e.zone}))),g_()),b_()),O.reduce((e,t)=>s(s({},e),t.fieldTransforms),{})),k),[O,k]),m,b);if(!g)return;let j=_?_.render:()=>(0,B.jsx)(`div`,{style:{padding:48,textAlign:`center`},children:C}),ee=g.type,te=`previewType`in g&&g.previewType===`insert`;return(0,B.jsx)(hg,{id:t,componentType:ee,zoneCompound:e,depth:u+1,index:n,isLoading:b,isSelected:x,label:w,autoDragAxis:r,userDragAxis:i,inDroppableZone:a,itemRef:o,children:e=>_?.inline&&!te?(0,B.jsx)(S_,{Component:j,componentProps:c(s({},A),{puck:c(s({},A.puck),{dragRef:e})})}):(0,B.jsx)(`div`,{ref:e,children:te?(0,B.jsx)(N_,{label:w,override:y.componentItem??y.drawerItem,element:`element`in g&&g.element?g.element:void 0}):(0,B.jsx)(S_,{Component:j,componentProps:A})})})}),I_=(0,z.forwardRef)(function({zone:e,allow:t,disallow:n,style:r,className:i,minEmptyHeight:a=`128px`,collisionAxis:o,as:l},u){let d=(0,z.useContext)(zh),f=I(),{areaId:p,depth:m=0,registerLocalZone:h,unregisterLocalZone:g}=d??{},_=R(Tt(e=>p?e.state.indexes.nodes[p]?.path:null)),v=w;p&&e!==w&&(v=`${p}:${e}`);let y=v===w||e===w||p===`root`,b=vm(Bh,e=>e.nextAreaDepthIndex[p||``]),x=R(Tt(e=>e.state.indexes.zones[v]?.contentIds)),S=R(Tt(e=>e.state.indexes.zones[v]?.type));(0,z.useEffect)(()=>{(!S||S===`dropzone`)&&d?.registerZone&&d?.registerZone(v)},[S,f]),(0,z.useEffect)(()=>{S===`dropzone`&&v!==w&&console.warn(`DropZones have been deprecated in favor of slot fields and will be removed in a future version of Puck. Please see the migration guide: https://www.puckeditor.com/docs/guides/migrations/dropzones-to-slots`)},[S]);let C=(0,z.useMemo)(()=>x||[],[x]),T=(0,z.useRef)(null),E=(0,z.useCallback)(e=>_g(e,{allow:t,disallow:n}),[t,n]),D=vm(Bh,e=>{let t=e.draggedItem?.data.componentType;return E(t)}),O=b||y,k=vm(Bh,e=>{let t=!0;return t=e.zoneDepthIndex[v]??!1,t&&=D,t});(0,z.useEffect)(()=>(h&&h(v,D||k),()=>{g&&g(v)}),[D,k,v]);let[A,j]=o_(C,v),ee=j&&!j.linePlaceholder?1:0,te=A.length===ee,M=k&&te,N=(0,z.useContext)(Bh);(0,z.useEffect)(()=>{let{enabledIndex:e}=N.getState();N.setState({enabledIndex:c(s({},e),{[v]:k})})},[k,N,v]);let{ref:ne}=lf({id:v,collisionPriority:k?m:0,disabled:!M,collisionDetector:Rm,type:`dropzone`,data:{areaId:p,depth:m,isDroppableTarget:D,path:_||[]}}),re=R(e=>e?.selectedItem&&p===e?.selectedItem.props.id),[ie]=u_(T,o),[ae,P]=i_({zoneCompound:v,userMinEmptyHeight:a,ref:T}),oe=(0,z.useCallback)(e=>{og([T,ne,u],e)},[ne]),F=R(e=>e._experimentalVirtualization),se=l??`div`,ce=F&&(p??`root`)===`root`&&m===0;return(0,B.jsxs)(se,{className:`${M_({isRootZone:y,hoveringOverArea:O,isEnabled:k,isAreaSelected:re,hasChildren:C.length>0,isAnimating:P})}${i?` ${i}`:``}`,ref:oe,"data-testid":`dropzone:${v}`,"data-puck-dropzone":v,style:c(s({},r),{"--puck-slot-min-empty-height":ae,backgroundColor:r?.backgroundColor}),children:[ce?(0,B.jsx)(O_,{contentIds:A,zoneCompound:v,renderItem:e=>(0,B.jsx)(F_,{zoneCompound:v,componentId:e.componentId,dragAxis:ie,index:e.index,collisionAxis:o,inDroppableZone:D,itemRef:e.measureRef},e.componentId)}):A.map((e,t)=>(0,B.jsx)(F_,{zoneCompound:v,componentId:e,dragAxis:ie,index:t,collisionAxis:o,inDroppableZone:D},e)),j?.linePlaceholder&&(0,B.jsx)(j_,{zoneRef:T,contentIds:C,index:j.index})]})}),L_=({config:e,item:t,metadata:n})=>{let r=e.components[t.type],i=dt(e,t,t=>(0,B.jsx)(_t,c(s({},t),{config:e,metadata:n}))),a=(0,z.useMemo)(()=>({areaId:i.id,depth:1}),[i]),o=gt(r.fields,i);return(0,B.jsx)(Hh,{value:a,children:(0,B.jsx)(r.render,c(s(s({},i),o),{puck:c(s({},i.puck),{renderDropZone:R_,metadata:s(s({},n),r.metadata)})}))},i.id)},R_=e=>(0,B.jsx)(z_,s({},e)),z_=(0,z.forwardRef)(function({className:e,style:t,zone:n,as:r},i){let a=(0,z.useContext)(zh),{areaId:o=`root`}=a||{},{config:s,data:c,metadata:l}=(0,z.useContext)(H_),u=`${o}:${n}`,d=c?.content||[];(0,z.useEffect)(()=>{d||a?.registerZone&&a?.registerZone(u)},[d]);let f=r??`div`;return!c||!s?null:(u!==w&&(d=de(c,u).zones[u]),(0,B.jsx)(f,{className:e,style:t,ref:i,children:d.map(e=>s.components[e.type]?(0,B.jsx)(L_,{config:s,item:e,metadata:l},e.props.id):null)}))}),B_=e=>(0,B.jsx)(V_,s({},e)),V_=(0,z.forwardRef)(function(e,t){return(0,z.useContext)(zh)?.mode===`edit`?(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(I_,c(s({},e),{ref:t}))}):(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(z_,c(s({},e),{ref:t}))})}),H_=z.createContext({config:{components:{}},data:{root:{},content:[]},metadata:{}});function U_({config:e,data:t,metadata:n={}}){let r=c(s({},t),{root:t.root||{},content:t.content||[]}),i=`props`in r.root?r.root.props:r.root,a=i?.title||``,o=c(s({},i),{puck:{renderDropZone:B_,isEditing:!1,dragRef:null,metadata:n},title:a,editMode:!1,id:`puck-root`}),l=dt(e,{type:`root`,props:o},t=>(0,B.jsx)(yt,c(s({},t),{config:e,metadata:n}))),u=gt(e.root?.fields,o),d=(0,z.useMemo)(()=>({mode:`render`,depth:0}),[]);return e.root?.render?(0,B.jsx)(H_.Provider,{value:{config:e,data:r,metadata:n},children:(0,B.jsx)(Hh,{value:d,children:(0,B.jsx)(e.root.render,c(s(s({},l),u),{children:(0,B.jsx)(R_,{zone:ce})}))})}):(0,B.jsx)(H_.Provider,{value:{config:e,data:r,metadata:n},children:(0,B.jsx)(Hh,{value:d,children:(0,B.jsx)(R_,{zone:ce})})})}u(),u();function W_(e,t,n){return l(this,null,function*(){let r=t().state.indexes.nodes[e];if(!r){console.warn(`Warning: Could not find component with id "${e}" to resolve its data. Component may have been removed or the id is invalid.`);return}yield Ng(r.data,t,n)})}u();function G_(e,t,n){return l(this,null,function*(){let r=M(e,t().state);if(!r){console.warn(`Warning: Could not find component for selector "${JSON.stringify(e)}" to resolve its data. Component may have been removed or the selector is invalid.`);return}yield Ng(S(r),t,n)})}var K_=(e,t)=>{let n={back:e.history.back,forward:e.history.forward,setHistories:e.history.setHistories,setHistoryIndex:e.history.setHistoryIndex,hasPast:e.history.hasPast(),hasFuture:e.history.hasFuture(),histories:e.history.histories,index:e.history.index},r={appState:E(e.state),config:e.config,dispatch:e.dispatch,getPermissions:e.permissions.getPermissions,refreshPermissions:e.permissions.refreshPermissions,resolveDataById:(e,n)=>W_(e,t,n),resolveDataBySelector:(e,n)=>G_(e,t,n),history:n,selectedItem:e.selectedItem||null,getItemBySelector:t=>M(t,e.state),getItemById:t=>e.state.indexes.nodes[t].data,getSelectorForId:t=>Mg(e.state,t),getParentById:t=>{let n=e.state.indexes.nodes[t].parentId;if(n===null)return;let r=e.state.indexes.nodes[n];if(r)return r.data},dictionary:e.dictionary};return r.__private={appState:e.state},r},q_=(0,z.createContext)(null),J_=e=>({state:e.state,config:e.config,dispatch:e.dispatch,permissions:e.permissions,history:e.history,selectedItem:e.selectedItem,dictionary:e.dictionary}),Y_=e=>{let[t]=(0,z.useState)(()=>N(()=>K_(J_(e.getState()),e.getState)));return(0,z.useEffect)(()=>e.subscribe(e=>J_(e),n=>{t.setState(K_(n,e.getState))}),[]),t};function X_(){return function(e){let t=(0,z.useContext)(q_);if(!t)throw Error(`usePuck must be used inside <Puck>.`);return v(t,e??(e=>e))}}function Z_(){let e=(0,z.useContext)(q_);if(!e)throw Error(`usePuckGet must be used inside <Puck>.`);return e.getState}u(),u(),u(),u(),u();var Q_=f(`ComponentList`,{ComponentList:`_ComponentList_htktj_1`,"ComponentList--isExpanded":`_ComponentList--isExpanded_htktj_5`,"ComponentList-content":`_ComponentList-content_htktj_9`,"ComponentList-title":`_ComponentList-title_htktj_17`,"ComponentList-titleIcon":`_ComponentList-titleIcon_htktj_63`}),$_=({name:e,label:t})=>{let n=R(e=>e.overrides),r=R(t=>t.permissions.getPermissions({type:e}).insert);return(0,z.useEffect)(()=>{n.componentItem&&console.warn("The `componentItem` override has been deprecated and renamed to `drawerItem`")},[n]),(0,B.jsx)(n_.Item,{label:t,name:e,isDragDisabled:!r,children:n.componentItem??n.drawerItem})},ev=({children:e,title:t,id:n})=>{let r=R(e=>e.config),i=R(e=>e.setUi),a=R(e=>e.state.ui.componentList),{expanded:o=!0}=a[n]||{},l=`puck-drawer-category-${n}`,u=L(`drawer-category-collapse`,{title:t??``}),d=L(`drawer-category-expand`,{title:t??``});return(0,B.jsxs)(`div`,{className:Q_({isExpanded:o}),children:[t&&(0,B.jsxs)(`button`,{type:`button`,className:Q_(`title`),"aria-expanded":o,"aria-controls":l,onClick:()=>i({componentList:c(s({},a),{[n]:c(s({},a[n]),{expanded:!o})})}),title:o?u:d,children:[(0,B.jsx)(`div`,{children:t}),(0,B.jsx)(`div`,{className:Q_(`titleIcon`),children:o?(0,B.jsx)(He,{size:12}):(0,B.jsx)(ge,{size:12})})]}),(0,B.jsx)(`div`,{className:Q_(`content`),id:l,children:(0,B.jsx)(n_,{children:e||Object.keys(r.components).map(e=>(0,B.jsx)($_,{label:r.components[e].label??e,name:e},e))})})]})};ev.Item=$_;var tv=()=>{let[e,t]=(0,z.useState)(),n=R(e=>e.config),r=R(e=>e.state.ui.componentList),i=L(`drawer-category-other`);return(0,z.useEffect)(()=>{if(Object.keys(r).length>0){let e=[],a;a=Object.entries(r).map(([t,r])=>!r.components||(r.components.forEach(t=>{e.push(t)}),r.visible===!1)?null:(0,B.jsx)(ev,{id:t,title:n.categories?.[t]?.title||r.title||t,children:r.components.map((e,t)=>{let r=n.components[e]||{};return(0,B.jsx)(ev.Item,{label:r.label??e,name:e,index:t},e)})},t));let o=Object.keys(n.components).filter(t=>e.indexOf(t)===-1);o.length>0&&!r.other?.components&&r.other?.visible!==!1&&a.push((0,B.jsx)(ev,{id:`other`,title:r.other?.title||i,children:o.map((e,t)=>{let r=n.components[e]||{};return(0,B.jsx)(ev.Item,{name:e,label:r.label??e,index:t},e)})},`other`)),t(a)}},[n.categories,n.components,r,i]),e},nv=()=>{let e=R(e=>e.overrides),t=tv(),n=(0,z.useMemo)(()=>(e.components&&console.warn("The `components` override has been deprecated and renamed to `drawer`"),e.components||e.drawer||`div`),[e]);return(0,B.jsx)(n,{children:t||(0,B.jsx)(ev,{id:`all`})})};u();var rv=f(`BlocksPlugin`,{BlocksPlugin:`_BlocksPlugin_9af19_1`}),iv=(e={})=>({name:`blocks`,label:e.label??`Blocks`,render:()=>(0,B.jsx)(`div`,{className:rv(),children:(0,B.jsx)(nv,{})}),icon:e.icon??(0,B.jsx)(he,{})});u(),u(),u();var av=(e,t)=>Object.keys(e.indexes.zones).filter(e=>e.split(`:`)[0]===t);u(),u(),u(),u(),u(),u(),u();function ov(e,t){if(typeof e!=`string`)throw Error(`Can't get field definition for path (${e}): Path should be a string`);if(!t||typeof t!=`object`)return;let n=e.split(/\.|\[\d+\]/).filter(Boolean),r=t,i;for(let e=0;e<n.length;e++){let t=n[e];if(i=r[t],e===n.length-1)return i;if(!i||(i.type!==`object`||!i.objectFields)&&(i.type!==`array`||!i.arrayFields))return;i.type===`object`&&(r=i.objectFields),i.type===`array`&&(r=i.arrayFields)}}var sv=(e,t,n)=>{let[r,i]=e.split(`:`);if(!i)return;let a=n[r]?.data.type;return ov(i,(a&&a!==`root`?t.components[a]:t.root)?.fields)},cv={},lv=(e,t,n)=>{if(n.zones[e]?.type!==`slot`)return cv;let r=sv(e,t,n.nodes);return r?.type===`slot`?{allow:r.allow,disallow:r.disallow}:cv},uv=`outline-item`,dv=`outline-zone`,fv=(e,t,n)=>{let r=e.get(t);if(r!==void 0)return r;let i=n();return e.set(t,i),i},pv=(e,t,n,r,i)=>fv(e,`zone:${t}`,()=>_g(n,lv(t,r,i))),mv=(e,t,n,r,i)=>fv(e,`childZones:${t}`,()=>Object.keys(i.zones).some(a=>a.startsWith(`${t}:`)&&pv(e,a,n,r,i))),hv=(e,t,n,r)=>fv(e,`subtree:${t}`,()=>t===n||(r[t]?.path||[]).some(e=>e.split(`:`)[0]===n)),gv=(e,t)=>n=>{if(n.type!==uv)return!1;let r=n.data,i=e.outlineStore.getState().acceptCache,{config:a,state:o}=e.appStore.getState(),s=o.indexes;return hv(i,t.kind===`row`?t.itemId:t.zoneCompound.split(`:`)[0],r.itemId,s.nodes)?!1:t.kind===`zone`?pv(i,t.zoneCompound,r.componentType,a,s):pv(i,t.zoneCompound,r.componentType,a,s)||mv(i,t.itemId,r.componentType,a,s)};u();var _v=600,vv=()=>{let e=null,t=null,n=()=>{e!==null&&(clearTimeout(e),e=null),t=null};return N((r,i)=>({status:`idle`,draggedRow:null,tempExpandedIds:new Set,expandCandidateId:null,indicator:null,drop:null,acceptCache:new Map,startDrag:e=>r({status:`dragging`,draggedRow:e,acceptCache:new Map}),setTarget:(e,t)=>{let n=i();(n.indicator?.targetId!==e.targetId||n.indicator?.position!==e.position||n.drop?.zone!==t.zone||n.drop?.index!==t.index)&&r({indicator:e,drop:t})},clearTarget:()=>{(i().indicator!==null||i().drop!==null)&&r({indicator:null,drop:null})},scheduleExpand:(a,o)=>{t===a||i().tempExpandedIds.has(a)||(n(),t=a,r({expandCandidateId:a}),e=setTimeout(()=>{e=null,t=null,r(e=>({tempExpandedIds:new Set(e.tempExpandedIds).add(a),expandCandidateId:null})),o()},_v))},cancelPendingExpand:()=>{n(),i().expandCandidateId!==null&&r({expandCandidateId:null})},endDrag:()=>{n(),r({status:`dropping`,indicator:null,drop:null,expandCandidateId:null})},reset:()=>{n(),r({status:`idle`,draggedRow:null,tempExpandedIds:new Set,expandCandidateId:null,indicator:null,drop:null,acceptCache:new Map})}}))},yv=(0,z.createContext)(vv()),bv=()=>(0,z.useContext)(yv),xv=e=>vm(yv,e),Sv=({kind:e,zoneCompound:t})=>{let n=I(),r=bv(),i=`${e}:${t}`,{ref:a}=lf({id:i,type:dv,accept:(0,z.useMemo)(()=>gv({appStore:n,outlineStore:r},{kind:`zone`,zoneCompound:t}),[n,r,t]),collisionDetector:Rm,data:{kind:`zone`,zoneCompound:t}}),o=xv(e=>e.indicator?.targetId===i);return(0,z.useMemo)(()=>({isDropTarget:o,ref:a}),[o,a])};u(),u();var Cv=f(`DropLine`,{DropLine:`_DropLine_eyz3q_2`,"DropLine--top":`_DropLine--top_eyz3q_12`,"DropLine--bottom":`_DropLine--bottom_eyz3q_16`,"DropLine--outset":`_DropLine--outset_eyz3q_20`}),wv=({edge:e,outset:t})=>(0,B.jsx)(`div`,{className:Cv({top:e===`top`,bottom:e===`bottom`,outset:!!t})});u(),u(),u(),u();var Tv=(...e)=>[...e].filter(Boolean).join(` `);u();var Ev=f(`LayerTree`,{"LayerTree-helper":`_LayerTree-helper_1m7e4_2`,"LayerTree-helperRoot":`_LayerTree-helperRoot_1m7e4_11`}),Dv=({zoneCompound:e})=>{let{ref:t,isDropTarget:n}=Sv({kind:`empty`,zoneCompound:e}),r=L(`outline-empty`),[i]=e.split(`:`),a=i===le;return(0,B.jsxs)(`li`,{className:Tv(Ev(`helper`),a?Ev(`helperRoot`):void 0),"data-puck-drop-target":n||void 0,ref:t,children:[r,n&&(0,B.jsx)(wv,{edge:`top`})]})};u(),u();var Ov=({componentType:e,index:t,itemId:n,zoneCompound:r})=>{let i=I(),a=bv(),o=(0,z.useMemo)(()=>gv({appStore:i,outlineStore:a},{kind:`row`,itemId:n,zoneCompound:r}),[i,a,n,r]),s=(0,z.useMemo)(()=>Hm(`y`),[]),{handleRef:c,ref:l,isDragSource:u}=Ep({id:n,index:t,group:r,type:uv,accept:o,data:{kind:`row`,itemId:n,zoneCompound:r,index:t,componentType:e},collisionPriority:1,collisionDetector:s,transition:{duration:0},plugins:e=>[...e,Vl.configure({feedback:`clone`,dropAnimation:null})]}),{indicatorPosition:d,isExpandCandidate:f,isTempExpanded:p}=xv(e=>({indicatorPosition:e.indicator?.targetId===n?e.indicator.position:null,isExpandCandidate:e.expandCandidateId===n,isTempExpanded:e.tempExpandedIds.has(n)}));return{rowRef:(0,z.useCallback)(e=>{l(e),c(e)},[l,c]),isDragSource:u,indicatorPosition:d,isExpandCandidate:f,isTempExpanded:p}};u();var kv={Layer:`_Layer_onfgu_1`,"Layer-inner":`_Layer-inner_onfgu_8`,"Layer--isSortable":`_Layer--isSortable_onfgu_18`,"Layer-content":`_Layer-content_onfgu_22`,"Layer-clickable":`_Layer-clickable_onfgu_29`,"Layer-caret":`_Layer-caret_onfgu_57`,"Layer--containsZone":`_Layer--containsZone_onfgu_68`,"Layer-title":`_Layer-title_onfgu_76`,"Layer-name":`_Layer-name_onfgu_85`,"Layer-icon":`_Layer-icon_onfgu_91`,"Layer-zones":`_Layer-zones_onfgu_101`,"Layer--isExpanded":`_Layer--isExpanded_onfgu_106`,"Layer--isSelected":`_Layer--isSelected_onfgu_115`,"Layer--isExpandCandidate":`_Layer--isExpandCandidate_onfgu_138`,"Layer--isDragSource":`_Layer--isDragSource_onfgu_143`};u(),u();var Av=f(`LayerActions`,{LayerActions:`_LayerActions_d90t9_2`,"LayerActions--visible":`_LayerActions--visible_d90t9_18`}),jv=({node:e,visible:t})=>{let n=R(e=>e.dispatch),r=bv(),i=R(Tt(t=>{let n=M({index:e.index,zone:e.zoneCompound},t.state),r=t.permissions.getPermissions({item:n});return{delete:r.delete,duplicate:r.duplicate}})),a=L(`outline-item-duplicate`),o=L(`outline-item-delete`),s=(0,z.useCallback)(t=>{t.stopPropagation(),r.getState().status===`idle`&&n({type:`remove`,index:e.index,zone:e.zoneCompound})},[n,r,e]),c=(0,z.useCallback)(t=>{t.stopPropagation(),r.getState().status===`idle`&&n({type:`duplicate`,sourceIndex:e.index,sourceZone:e.zoneCompound})},[n,r,e.index,e.zoneCompound]);return!i.delete&&!i.duplicate?null:(0,B.jsxs)(`div`,{className:Av({visible:t}),children:[i.duplicate&&(0,B.jsx)(Oe,{onClick:c,title:a,type:`button`,children:(0,B.jsx)(Ce,{})}),i.delete&&(0,B.jsx)(Oe,{onClick:s,title:o,type:`button`,children:(0,B.jsx)(ze,{})})]})},Mv=f(`Layer`,kv),Nv=(0,z.forwardRef)(function({dataIndex:e,depth:t,isSelected:n,node:r,selectedId:i},a){let o=R(e=>e.dispatch),l=R(e=>e.state.ui.itemExpanded?.[r.itemId]??!1),u=vm(Bh,e=>e.hoveringComponent===r.itemId),d=R(e=>{let t=M({index:r.index,zone:r.zoneCompound},e.state);return e.permissions.getPermissions({item:t})?.drag}),{indicatorPosition:f,isDragSource:p,isExpandCandidate:m,isTempExpanded:h,rowRef:g}=Ov({componentType:r.componentType,index:r.index,itemId:r.itemId,zoneCompound:r.zoneCompound}),_=(0,z.useContext)(Bh),v=bv(),y=L(`outline-item-collapse`),b=L(`outline-item-expand`),x=r.childZones.length>0,S=(0,z.useCallback)(e=>{o({type:`setUi`,ui:{itemSelector:e}})},[o]),C=l||h,w=f!==null,T=r.childZones.length!==1;return(0,B.jsxs)(`li`,{ref:a,className:Mv({containsZone:x,isDragSource:p,isExpandCandidate:m,isExpanded:C,isHovering:u,isSelected:n,isSortable:d}),"data-index":e,"data-puck-layer-tree-id":r.itemId,children:[w&&(0,B.jsx)(wv,{edge:f===`before`?`top`:`bottom`,outset:!0}),(0,B.jsxs)(`div`,{className:Mv(`inner`),ref:g,onMouseEnter:e=>{e.stopPropagation(),v.getState().status===`idle`&&_.setState({hoveringComponent:r.itemId})},onMouseLeave:e=>{e.stopPropagation(),_.setState({hoveringComponent:null})},children:[(0,B.jsx)(`div`,{className:Mv(`caret`),children:(0,B.jsx)(Oe,{onClick:e=>{e.stopPropagation(),v.getState().status===`idle`&&o({type:`setUi`,ui:e=>{let t=s({},e.itemExpanded);return e.itemExpanded?.[r.itemId]?delete t[r.itemId]:t[r.itemId]=!0,{itemExpanded:t}},recordHistory:!1})},title:l?y:b,type:`button`,children:(0,B.jsx)(Ae,{})})}),(0,B.jsxs)(`div`,{className:Mv(`content`),children:[(0,B.jsx)(`button`,{type:`button`,className:Mv(`clickable`),onClick:()=>{v.getState().status===`idle`&&(S({index:r.index,zone:r.zoneCompound}),_.getState().scrollToComponent(r.itemId))},children:(0,B.jsxs)(`div`,{className:Mv(`title`),children:[(0,B.jsx)(`div`,{className:Mv(`icon`),children:r.componentType===`Text`||r.componentType===`Heading`?(0,B.jsx)(Te,{}):(0,B.jsx)(j,{})}),(0,B.jsx)(`div`,{className:Mv(`name`),children:r.label})]})}),(0,B.jsx)(jv,{node:r,visible:u&&!p})]})]}),x&&C&&r.childZones.map(e=>(0,B.jsx)(`div`,{className:Mv(`zones`),children:(0,B.jsx)(Jv,{depth:T?t+1:t,selectedId:i,tree:T?e:c(s({},e),{label:void 0})})},e.zoneCompound))]})});u();var Pv={LayerTree:`_LayerTree_o5tyt_1`,"LayerTree--nested":`_LayerTree--nested_o5tyt_12`},Fv=f(`LayerTree`,Pv),Iv=({depth:e,selectedId:t,tree:n})=>(0,B.jsxs)(`ul`,{className:Fv({nested:e>0}),children:[n.items.length===0&&(0,B.jsx)(Dv,{zoneCompound:n.zoneCompound}),n.items.map(n=>(0,B.jsx)(Nv,{depth:e,isSelected:t===n.itemId,node:n,selectedId:t},n.itemId))]});u();var Lv=f(`LayerTree`,Pv),Rv=32,zv=8,Bv=new Map,Vv=e=>Bv.get(e)??Rv,Hv=(e,t)=>{t<=0||Bv.set(e,t)},Uv=e=>{let t=e?.parentElement??null;for(;t;){let{overflow:e,overflowY:n}=getComputedStyle(t);if([e,n].some(e=>/auto|scroll/.test(e)))return t;t=t.parentElement}return null},Wv=({depth:e,selectedId:t,tree:n})=>{let r=(0,z.useRef)(null),i=xv(e=>e.draggedRow?.zoneCompound===n.zoneCompound?e.draggedRow.index:null),a=(0,z.useCallback)(e=>{let t=Rp(e);return i!==null&&!t.includes(i)&&(t.push(i),t.sort((e,t)=>e-t)),t},[i]),o=rm({count:n.items.length,estimateSize:e=>Vv(n.items[e].itemId),getItemKey:e=>n.items[e].itemId,getScrollElement:()=>Uv(r.current),overscan:zv,rangeExtractor:a,measureElement:e=>{let t=Math.ceil(e.getBoundingClientRect().height),n=e.dataset.puckLayerTreeId;return n&&Hv(n,t),t||Rv}}),s=o.getVirtualItems(),c=o.getTotalSize(),l=[],u=0,d=-1;s.forEach(r=>{let i=n.items[r.index],a=Math.max(r.start-u,0);a>0&&l.push((0,B.jsx)(`li`,{"aria-hidden":`true`,style:{height:`${a}px`}},`gap:${n.zoneCompound}:${d}:${r.index}`)),l.push((0,B.jsx)(Nv,{dataIndex:r.index,depth:e,isSelected:t===i.itemId,node:i,ref:o.measureElement,selectedId:t},i.itemId)),u=r.end,d=r.index});let f=Math.max(c-u,0);return f>0&&l.push((0,B.jsx)(`li`,{"aria-hidden":`true`,style:{height:`${f}px`}},`gap:${n.zoneCompound}:${d}:end`)),(0,B.jsxs)(`ul`,{className:Lv({nested:e>0}),ref:r,children:[n.items.length===0&&(0,B.jsx)(Dv,{zoneCompound:n.zoneCompound}),l]})};u();var Gv=f(`LayerTree`,{"LayerTree-zoneTitle":`_LayerTree-zoneTitle_fvhlh_2`,"LayerTree-zoneIcon":`_LayerTree-zoneIcon_fvhlh_19`}),Kv=25,qv=({label:e,zoneCompound:t})=>{let{ref:n,isDropTarget:r}=Sv({kind:`label`,zoneCompound:t});return(0,B.jsxs)(`div`,{className:Gv(`zoneTitle`),"data-puck-drop-target":r||void 0,ref:n,children:[(0,B.jsx)(`div`,{className:Gv(`zoneIcon`),children:(0,B.jsx)(Ee,{})}),e,r&&(0,B.jsx)(wv,{edge:`bottom`})]})},Jv=({depth:e,selectedId:t,tree:n})=>{let r=e===0&&n.items.length>=Kv;return(0,B.jsxs)(B.Fragment,{children:[n.label&&(0,B.jsx)(qv,{label:n.label,zoneCompound:n.zoneCompound}),r?(0,B.jsx)(Wv,{depth:e,selectedId:t,tree:n}):(0,B.jsx)(Iv,{depth:e,selectedId:t,tree:n})]})};u(),u(),u();function Yv(e,t){return Object.keys(t).some(t=>t.startsWith(`${e}:`))}var Xv=2,Zv=60,Qv=(e,t)=>{let n,r=0,i=0,a=()=>{let o=Wh()?.querySelector(`[data-puck-component="${e}"]`),s=o?o.getBoundingClientRect().top:null;if(r=s===n?r+1:0,n=s,i+=1,r>=Xv||i>=Zv){t(e);return}requestAnimationFrame(a)};requestAnimationFrame(a)},$v=e=>{if(typeof document>`u`)return;let t=document.getElementById(`preview-frame`);e?t?.setAttribute(`data-puck-outline-dragging`,`true`):t?.removeAttribute(`data-puck-outline-dragging`)},ey=(e,t)=>{let n=e.operation.source,r=n?.data;if(!n||!r)return;let i=t.appStore.getState(),a=M({zone:r.zoneCompound,index:r.index},i.state);if(!a||!i.permissions.getPermissions({item:a}).drag){e.preventDefault();return}t.outlineDndStore.getState().startDrag({itemId:r.itemId,zoneCompound:r.zoneCompound,index:r.index,componentType:r.componentType}),$v(!0),i.dispatch({type:`setUi`,ui:{isDragging:!0},recordHistory:!1})},ty=(e,t,n)=>{let r=n.outlineDndStore.getState(),i=r.draggedRow;if(!i)return;let a=e.operation.target;if(!a){r.cancelPendingExpand(),r.clearTarget();return}let o=a.data;if(o.kind===`zone`){r.cancelPendingExpand(),r.setTarget({targetId:a.id.toString(),position:`inside`},{zone:o.zoneCompound,index:0});return}let{config:s,state:c}=n.appStore.getState(),l=c.indexes,u=r.acceptCache;if(pv(u,o.zoneCompound,i.componentType,s,l)){let e=t.collisionObserver.collisions[0]?.data,n=Um(e?.direction);r.setTarget({targetId:a.id.toString(),position:n},{zone:o.zoneCompound,index:Wm({position:n,sourceIndex:i.index,targetIndex:o.index,isSameZone:o.zoneCompound===i.zoneCompound})})}else r.clearTarget();let d=!!c.ui.itemExpanded?.[o.itemId]||r.tempExpandedIds.has(o.itemId),f=Yv(o.itemId,l.zones);!d&&f?r.scheduleExpand(o.itemId,()=>{requestAnimationFrame(()=>t.collisionObserver.forceUpdate(!0))}):r.cancelPendingExpand()},ny=(e,t)=>{let{source:n}=e.operation,r=t.outlineDndStore.getState(),i=r.draggedRow,a=e.canceled?null:r.drop,o=t.appStore.getState().dispatch;if($v(!1),i&&a){Fg(i.itemId,{zone:i.zoneCompound,index:i.index},{zone:a.zone,index:a.index},t.appStore);let e=a.zone!==i.zoneCompound||a.index!==i.index;o({type:`setUi`,ui:{itemSelector:{zone:a.zone,index:a.index},isDragging:!1},recordHistory:e}),Qv(i.itemId,t.scrollToComponent)}else o({type:`setUi`,ui:{isDragging:!1},recordHistory:!1});r.endDrag();let s=()=>t.outlineDndStore.getState().reset();if(!n||n.status===`idle`)s();else{let e=Jt(()=>{n.status===`idle`&&(s(),e?.())})}},ry=[],iy=({children:e})=>{let t=I(),n=(0,z.useContext)(Bh),[r]=(0,z.useState)(()=>vv()),i=R(e=>e.dnd?.disableOutlineDrag??!1),a=Am({mouse:[new Au.Distance({value:5})]}),o=(0,z.useMemo)(()=>({outlineDndStore:r,appStore:t,scrollToComponent:e=>n.getState().scrollToComponent(e)}),[r,t,n]);return(0,B.jsx)(yv.Provider,{value:r,children:(0,B.jsx)(Od,{sensors:i?ry:a,onBeforeDragStart:e=>{ey(e,o)},onDragOver:(e,t)=>{e.preventDefault(),ty(e,t,o)},onDragMove:(e,t)=>{ty(e,t,o)},onDragEnd:e=>{ny(e,o)},children:e})})};u();var ay={LayerTreeRoot:`_LayerTreeRoot_1qowl_1`};u();var oy=e=>{let t={};return Object.keys(e).forEach(e=>{let[n]=e.split(`:`);n&&(t[n]||(t[n]=[]),t[n].push(e))}),t},sy=(e,t,n,r)=>{if(r!==void 0)return r;let[,i]=e.split(`:`);if(i)return sv(e,n,t)?.label??i},cy=({config:e,itemId:t,index:n,nodes:r,zoneCompound:i,zones:a,zonesByParent:o,componentFallbackLabel:s})=>{let c=(r[t]?.data.type)?.toString()??s,l=e.components[c]?.label??c;return{childZones:(o[t]||[]).map(t=>ly({config:e,nodes:r,zoneCompound:t,zones:a,zonesByParent:o})),componentType:c,index:n,itemId:t,label:l,zoneCompound:i}},ly=({config:e,label:t,nodes:n,zoneCompound:r,zones:i,zonesByParent:a=oy(i),componentFallbackLabel:o})=>({items:(i[r]?.contentIds??[]).map((t,o)=>cy({config:e,itemId:t,index:o,nodes:n,zoneCompound:r,zones:i,zonesByParent:a})),label:sy(r,n,e,t),zoneCompound:r}),uy=f(`LayerTreeRoot`,ay),dy=({selectedId:e,trees:t})=>{let n=R(e=>e.dnd?.disableOutlineDrag??!1);return(0,B.jsx)(iy,{children:(0,B.jsx)(`div`,{className:uy(),"data-puck-dnd-disabled":n||void 0,children:t.map(t=>(0,B.jsx)(Jv,{depth:0,selectedId:e,tree:t},t.zoneCompound))})})};u(),u();var fy=f(`CollapseAll`,{CollapseAll:`_CollapseAll_1r4cy_1`,"CollapseAll-icon":`_CollapseAll-icon_1r4cy_5`,"CollapseAll--visible":`_CollapseAll--visible_1r4cy_10`});function py({className:e}){let t=R(e=>Object.keys(e.state.ui.itemExpanded??{}).length>0),n=R(e=>e.dispatch),r=L(`outline-header-collapseall`);return(0,B.jsx)(`div`,{className:Tv(fy({visible:t}),e),children:(0,B.jsx)(Oe,{title:r,onClick:()=>{n({type:`setUi`,ui:{itemExpanded:{}}})},children:(0,B.jsx)(ve,{className:fy(`icon`)})})})}var my=py;u(),u();var hy=f(`OutlineHeader`,{OutlineHeader:`_OutlineHeader_ntv8r_1`}),gy=({children:e,title:t})=>{let n=L(`outline-header-title`);return(0,B.jsxs)(`div`,{className:hy(),children:[(0,B.jsx)(fh,{rank:`2`,size:`xs`,children:n??t}),e]})};u();var _y=f(`OutlineWrapper`,{OutlineWrapper:`_OutlineWrapper_b9ln0_1`,"OutlineWrapper-collapseAll":`_OutlineWrapper-collapseAll_b9ln0_9`,"OutlineWrapper-layers":`_OutlineWrapper-layers_b9ln0_15`}),vy=({children:e})=>(0,B.jsx)(`div`,{className:_y(),children:e}),yy=()=>{let e=R(e=>e.overrides.outline),t=R(e=>e.config),n=R(e=>e.state.indexes.nodes),r=R(e=>e.state.indexes.zones),i=R(e=>e.selectedItem?.props.id||null),a=L(`label-component`),o=R(Tt(e=>av(e.state,`root`))),s=(0,z.useMemo)(()=>o.map(e=>ly({config:t,label:o.length===1?``:e.split(`:`)[1],nodes:n,zoneCompound:e,zones:r,componentFallbackLabel:a})),[t,n,o,r,a]),c=(0,z.useMemo)(()=>e||vy,[e]);return(0,B.jsxs)(c,{children:[(0,B.jsx)(gy,{children:(0,B.jsx)(my,{className:_y(`collapseAll`)})}),(0,B.jsx)(`div`,{className:_y(`layers`),children:(0,B.jsx)(dy,{selectedId:i,trees:s})})]})};u();var by=f(`OutlinePlugin`,{OutlinePlugin:`_OutlinePlugin_1ylsc_1`}),xy=(e={})=>({name:`outline`,label:e.label??`Outline`,render:()=>(0,B.jsx)(`div`,{className:by(),children:(0,B.jsx)(yy,{})}),icon:e.icon??(0,B.jsx)(Ee,{})});u(),u(),u();var Sy={Breadcrumbs:`_Breadcrumbs_8c6w5_1`,"Breadcrumbs-breadcrumbLabel":`_Breadcrumbs-breadcrumbLabel_8c6w5_7`,"Breadcrumbs-breadcrumb":`_Breadcrumbs-breadcrumb_8c6w5_7`};u();var Cy=e=>{let t=R(e=>e.selectedItem?.props.id),n=R(e=>e.config),r=R(e=>e.state.indexes.nodes[t]?.path),i=I(),a=L(`label-page`),o=L(`label-component`);return(0,z.useMemo)(()=>{let t=r?.map(e=>{let[t]=e.split(`:`);if(t===`root`)return{label:n?.root?.label||a,selector:null};let r=i.getState().state.indexes.nodes[t],s=r.path[r.path.length-1],c=(i.getState().state.indexes.zones[s]?.contentIds||[]).indexOf(t);return{label:r?n.components[r.data.type]?.label??r.data.type:o,selector:r?{index:c,zone:r.path[r.path.length-1]}:null}})||[];return e?t.slice(t.length-e):t},[r,e,a,o])},wy=f(`Breadcrumbs`,Sy),Ty=({children:e,numParents:t=1})=>{let n=R(e=>e.setUi),r=Cy(t);return(0,B.jsxs)(`div`,{className:wy(),children:[r.map((e,t)=>(0,B.jsxs)(`div`,{className:wy(`breadcrumb`),children:[(0,B.jsx)(`button`,{type:`button`,className:wy(`breadcrumbLabel`),onClick:()=>n({itemSelector:e.selector}),children:e.label}),(0,B.jsx)(Ae,{size:16})]},t)),e]})};u(),u();var Ey=f(`PuckFields`,{PuckFields:`_PuckFields_wnj25_1`,"PuckFields--isLoading":`_PuckFields--isLoading_wnj25_6`,"PuckFields-loadingOverlay":`_PuckFields-loadingOverlay_wnj25_10`,"PuckFields-loadingOverlayInner":`_PuckFields-loadingOverlayInner_wnj25_25`,"PuckFields-field":`_PuckFields-field_wnj25_32`,"PuckFields--wrapFields":`_PuckFields--wrapFields_wnj25_36`}),Dy=({children:e})=>(0,B.jsx)(B.Fragment,{children:e}),Oy=(e,t)=>(n,r)=>l(null,null,function*(){let{dispatch:i,state:a,selectedItem:o,resolveComponentData:l}=t.getState(),{data:u,ui:d}=a,{itemSelector:f}=d,p=u.root.props||u.root,m=o?o.props:p,h=c(s({},m),{[e]:n});if(o&&f){let e=yield l(c(s({},o),{props:h}),`replace`),n=Mg(t.getState().state,o.props.id);if(!n)return;i({type:`replace`,destinationIndex:n.index,destinationZone:n.zone||w,data:e.node,ui:r});return}if(u.root.props){i({type:`replaceRoot`,root:(yield l(c(s({},u.root),{props:h}),`replace`)).node,ui:s(s({},d),r),recordHistory:!0});return}i({type:`setData`,data:{root:h}})}),ky=({fieldName:e})=>{let t=R(t=>t.fields.fields[e]),n=R(t=>((t.selectedItem?t.selectedItem.readOnly:t.state.data.root.readOnly)||{})[e]),r=R(n=>t?n.selectedItem?`${n.selectedItem.props.id}_${t.type}_${e}`:`root_${t.type}_${e}`:null),i=R(Tt(e=>{let{selectedItem:t,permissions:n}=e;return t?n.getPermissions({item:t}):n.getPermissions({root:!0})})),a=I(),o=(0,z.useCallback)(Oy(e,a),[e]),{visible:s=!0}=t??{},c=(0,z.useContext)(xm.ctx);return(0,z.useEffect)(()=>a.subscribe(t=>t.getCurrentData().props?.[e],t=>{c.setState({[e]:t})}),[a,c]),!t||!r||!s||t.type===`slot`?null:(0,B.jsx)(`div`,{className:Ey(`field`),children:(0,B.jsx)(Ph,{field:t,name:e,id:r,readOnly:!i.edit||n,onChange:o})},r)},Ay=(0,z.memo)(({fieldName:e})=>{let t=I(),n=(0,z.useMemo)(()=>{let n=t.getState().getCurrentData().props?.[e];return{[e]:n}},[]);return(0,B.jsx)(xm.Provider,{value:n,children:(0,B.jsx)(ky,{fieldName:e})})}),jy=(0,z.memo)(({wrapFields:e=!0})=>{let t=R(e=>e.overrides),n=R(e=>((e.selectedItem?e.componentState[e.selectedItem.props.id]?.loadingCount:e.componentState.root?.loadingCount)??0)>0),r=R(Tt(e=>e.state.ui.itemSelector)),i=R(e=>e.selectedItem?.props.id),a=I();oe(a,i);let o=R(e=>e.fields.loading),s=R(Tt(e=>e.fields.id===i?Object.keys(e.fields.fields):[])),c=o||n,l=(0,z.useMemo)(()=>t.fields||Dy,[t]);return(0,B.jsxs)(`form`,{className:Ey({wrapFields:e}),onSubmit:e=>{e.preventDefault()},children:[(0,B.jsx)(l,{isLoading:c,itemSelector:r,children:s.map(e=>(0,B.jsx)(Ay,{fieldName:e},e))}),c&&(0,B.jsx)(`div`,{className:Ey(`loadingOverlay`),children:(0,B.jsx)(`div`,{className:Ey(`loadingOverlayInner`),children:(0,B.jsx)(T,{size:16})})})]})});u();var My=f(`FieldsPlugin`,{FieldsPlugin:`_FieldsPlugin_18cj3_1`,"FieldsPlugin-header":`_FieldsPlugin-header_18cj3_7`}),Ny=()=>{let e=L(`label-page`);return R(e=>{let t=e.selectedItem;return t?e.config.components[t.type]?.label??t.type:null})??e},Py=({desktopSideBar:e=`right`,label:t,icon:n}={})=>({name:`fields`,label:t??`Fields`,render:()=>(0,B.jsxs)(`div`,{className:My(),children:[(0,B.jsx)(`div`,{className:My(`header`),children:(0,B.jsx)(Ty,{numParents:2,children:(0,B.jsx)(Ny,{})})}),(0,B.jsx)(jy,{})]}),icon:n??(0,B.jsx)(Le,{}),mobileOnly:e===`right`});u(),u(),u(),u(),u();var Fy=`@import "https://rsms.me/inter/inter.css";

/* styles/color.css */
@layer puck-tokens {
  :root {
    --puck-color-rose-01: #4a001c;
    --puck-color-rose-02: #670833;
    --puck-color-rose-03: #87114c;
    --puck-color-rose-04: #a81a66;
    --puck-color-rose-05: #bc5089;
    --puck-color-rose-06: #cc7ca5;
    --puck-color-rose-07: #d89aba;
    --puck-color-rose-08: #e3b8cf;
    --puck-color-rose-09: #efd6e3;
    --puck-color-rose-10: #f6eaf1;
    --puck-color-rose-11: #faf4f8;
    --puck-color-rose-12: #fef8fc;
    --puck-color-azure-01: #00175d;
    --puck-color-azure-02: #002c77;
    --puck-color-azure-03: #014292;
    --puck-color-azure-04: #0158ad;
    --puck-color-azure-05: #3479be;
    --puck-color-azure-06: #6499cf;
    --puck-color-azure-07: #88b0da;
    --puck-color-azure-08: #abc7e5;
    --puck-color-azure-09: #cfdff0;
    --puck-color-azure-10: #e7eef7;
    --puck-color-azure-11: #f3f6fb;
    --puck-color-azure-12: #f7faff;
    --puck-color-green-01: #002000;
    --puck-color-green-02: #043604;
    --puck-color-green-03: #084e08;
    --puck-color-green-04: #0c680c;
    --puck-color-green-05: #1d882f;
    --puck-color-green-06: #2faa53;
    --puck-color-green-07: #56c16f;
    --puck-color-green-08: #7dd78b;
    --puck-color-green-09: #b8e8bf;
    --puck-color-green-10: #ddf3e0;
    --puck-color-green-11: #eff8f0;
    --puck-color-green-12: #f3fcf4;
    --puck-color-yellow-01: #211000;
    --puck-color-yellow-02: #362700;
    --puck-color-yellow-03: #4c4000;
    --puck-color-yellow-04: #645a00;
    --puck-color-yellow-05: #877614;
    --puck-color-yellow-06: #ab9429;
    --puck-color-yellow-07: #bfac4e;
    --puck-color-yellow-08: #d4c474;
    --puck-color-yellow-09: #e6deb1;
    --puck-color-yellow-10: #f3efd9;
    --puck-color-yellow-11: #f9f7ed;
    --puck-color-yellow-12: #fcfaf0;
    --puck-color-red-01: #4c0000;
    --puck-color-red-02: #6a0a10;
    --puck-color-red-03: #8a1422;
    --puck-color-red-04: #ac1f35;
    --puck-color-red-05: #bf5366;
    --puck-color-red-06: #ce7e8e;
    --puck-color-red-07: #d99ca8;
    --puck-color-red-08: #e4b9c2;
    --puck-color-red-09: #efd7db;
    --puck-color-red-10: #f6eaec;
    --puck-color-red-11: #faf4f5;
    --puck-color-red-12: #fff9fa;
    --puck-color-grey-01: #181818;
    --puck-color-grey-02: #292929;
    --puck-color-grey-03: #404040;
    --puck-color-grey-04: #5a5a5a;
    --puck-color-grey-05: #767676;
    --puck-color-grey-06: #949494;
    --puck-color-grey-07: #ababab;
    --puck-color-grey-08: #c3c3c3;
    --puck-color-grey-09: #dcdcdc;
    --puck-color-grey-10: #efefef;
    --puck-color-grey-11: #f5f5f5;
    --puck-color-grey-12: #fafafa;
    --puck-color-black: #000000;
    --puck-color-white: #ffffff;
  }
}

/* styles/tokens.css */
@layer puck-tokens {
  :root {
    --puck-color-surface: var(--puck-color-white);
    --puck-color-surface-muted: var(--puck-color-grey-11);
    --puck-color-surface-subtle: var(--puck-color-grey-12);
    --puck-color-surface-inverse: var(--puck-color-grey-01);
    --puck-color-border: var(--puck-color-grey-09);
    --puck-color-border-hover: var(--puck-color-grey-05);
    --puck-color-border-muted: var(--puck-color-grey-10);
    --puck-color-border-inverse: var(--puck-color-grey-05);
    --puck-color-text: var(--puck-color-black);
    --puck-color-text-secondary: var(--puck-color-grey-04);
    --puck-color-text-muted: var(--puck-color-grey-05);
    --puck-color-text-subtle: var(--puck-color-grey-07);
    --puck-color-text-inverse: var(--puck-color-white);
    --puck-opacity-text-inverse: 0.75;
    --puck-color-interactive: var(--puck-color-azure-04);
    --puck-color-interactive-hover: var(--puck-color-azure-03);
    --puck-color-interactive-active: var(--puck-color-azure-02);
    --puck-color-interactive-subtle: var(--puck-color-azure-10);
    --puck-color-interactive-soft: var(--puck-color-azure-11);
    --puck-color-interactive-soft-hover: var(--puck-color-azure-12);
    --puck-color-interactive-neutral-hover: var(--puck-color-grey-10);
    --puck-color-interactive-inverse-hover: var(--puck-color-azure-06);
    --puck-color-interactive-inverse-active: var(--puck-color-azure-07);
    --puck-color-focus-ring: var(--puck-color-azure-05);
    --puck-color-selection-bg: color-mix( in srgb, var(--puck-color-azure-09) 30%, transparent );
    --puck-color-selection-border: var(--puck-color-azure-08);
    --puck-color-line-placeholder: var(--puck-color-azure-06);
    --puck-color-highlight: var(--puck-color-rose-07);
    --puck-color-bg-disabled: var(--puck-color-grey-07);
    --puck-color-text-disabled: var(--puck-color-grey-03);
    --puck-color-overlay-backdrop: color-mix( in srgb, var(--puck-color-black) 75%, transparent );
    --puck-space-1: 4px;
    --puck-space-2: 8px;
    --puck-space-3: 12px;
    --puck-space-4: 16px;
    --puck-space-5: 24px;
    --puck-space-chrome-gutter: var(--puck-space-4);
    --puck-radius-none: 0;
    --puck-radius-xs: 2px;
    --puck-radius-s: 3px;
    --puck-radius-m: 4px;
    --puck-radius-l: 8px;
    --puck-radius-pill: 30px;
    --puck-radius-round: 100%;
    --puck-border-width-hairline: 0.5px;
    --puck-border-width-regular: 1px;
    --puck-border-width-focus: 2px;
    --puck-border-width-strong: 4px;
    --puck-duration-fast: 50ms;
    --puck-duration-medium: 150ms;
    --puck-duration-slow: 250ms;
    --puck-ease-exit: ease-in;
    --puck-ease-emphasized: ease-in-out;
    --puck-ease-entrance: ease-out;
    --puck-font-weight-regular: 400;
    --puck-font-weight-medium: 500;
    --puck-font-weight-semibold: 600;
    --puck-font-weight-bold: 700;
    --puck-font-weight-heavy: 800;
    --puck-letter-spacing-ui: 0.05ch;
    --puck-letter-spacing-heading: 0.08ch;
    --puck-icon-size-xs: 14px;
    --puck-icon-size-s: 16px;
    --puck-icon-size-m: 18px;
    --puck-icon-size-l: 24px;
    --puck-space-m-unitless: 24;
    --puck-user-sidebar-left-width: var(--puck-sidebar-width);
    --puck-user-sidebar-right-width: var(--puck-sidebar-width);
    --puck-slot-min-empty-height: 128px;
    --puck-line-placeholder-width: 2px;
  }
}

/* styles/typography.css */
@layer puck-tokens {
  :root {
    --puck-font-size-scale-base-unitless: 12;
    --puck-font-size-xxxs-unitless: 12;
    --puck-font-size-xxs-unitless: 14;
    --puck-font-size-xs-unitless: 16;
    --puck-font-size-s-unitless: 18;
    --puck-font-size-m-unitless: 21;
    --puck-font-size-l-unitless: 24;
    --puck-font-size-xl-unitless: 28;
    --puck-font-size-xxl-unitless: 36;
    --puck-font-size-xxxl-unitless: 48;
    --puck-font-size-xxxxl-unitless: 56;
    --puck-font-size-xxxs: calc( 1rem * var(--puck-font-size-xxxs-unitless) / 16 );
    --puck-font-size-xxs: calc(1rem * var(--puck-font-size-xxs-unitless) / 16);
    --puck-font-size-xs: calc(1rem * var(--puck-font-size-xs-unitless) / 16);
    --puck-font-size-s: calc(1rem * var(--puck-font-size-s-unitless) / 16);
    --puck-font-size-m: calc(1rem * var(--puck-font-size-m-unitless) / 16);
    --puck-font-size-l: calc(1rem * var(--puck-font-size-l-unitless) / 16);
    --puck-font-size-xl: calc(1rem * var(--puck-font-size-xl-unitless) / 16);
    --puck-font-size-xxl: calc(1rem * var(--puck-font-size-xxl-unitless) / 16);
    --puck-font-size-xxxl: calc( 1rem * var(--puck-font-size-xxxl-unitless) / 16 );
    --puck-font-size-xxxxl: calc( 1rem * var(--puck-font-size-xxxxl-unitless) / 16 );
    --puck-font-size-base: var(--puck-font-size-xs);
    --puck-line-height-reset: 1;
    --puck-line-height-xs: calc( var(--puck-space-m-unitless) / var(--puck-font-size-m-unitless) );
    --puck-line-height-s: calc( var(--puck-space-m-unitless) / var(--puck-font-size-s-unitless) );
    --puck-line-height-m: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xs-unitless) );
    --puck-line-height-l: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xxs-unitless) );
    --puck-line-height-xl: calc( var(--puck-space-m-unitless) / var(--puck-font-size-scale-base-unitless) );
    --puck-line-height-base: var(--puck-line-height-m);
    --puck-fallback-font-stack:
      -apple-system,
      BlinkMacSystemFont,
      Segoe UI,
      Helvetica Neue,
      sans-serif,
      Apple Color Emoji,
      Segoe UI Emoji,
      Segoe UI Symbol;
    --puck-font-family: Inter, var(--puck-fallback-font-stack);
    --puck-font-family-monospaced:
      ui-monospace,
      "Cascadia Code",
      "Source Code Pro",
      Menlo,
      Consolas,
      "DejaVu Sans Mono",
      monospace;
  }
  @supports (font-variation-settings: normal) {
    :root {
      --puck-font-family: InterVariable, var(--puck-fallback-font-stack);
    }
  }
}

/* bundle/core.css */
:root {
  --_puck-styles-loaded: "true";
}
#frame-root {
  height: 1px;
  min-height: 100vh;
}
[data-puck-entry] {
  position: relative;
  z-index: 0;
}

/* bundle/index.css */

/* css-module:/home/runner/work/puck/puck/packages/core/components/ActionBar/styles.module.css/#css-module-data */
._ActionBar_5vdfr_1 {
  align-items: center;
  cursor: default;
  display: flex;
  width: auto;
  padding-top: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-bottom: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-inline-start: var(--puck-actionbar-space-x, 0);
  padding-inline-end: var(--puck-actionbar-space-x, 0);
  border-radius: var(--puck-actionbar-radius, var(--puck-radius-l));
  background: var(--puck-actionbar-color-bg, var(--puck-color-surface-inverse));
  color: var(--puck-color-text-inverse);
  font-family: var(--puck-font-family);
  min-height: 26px;
}
._ActionBar-label_5vdfr_17 {
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  font-size: var(--puck-actionbar-font-size, var(--puck-font-size-xxxs));
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  font-weight: var(--puck-font-weight-medium);
  padding-inline-start: var(--puck-space-2);
  padding-inline-end: var(--puck-space-2);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  text-overflow: ellipsis;
  white-space: nowrap;
}
._ActionBarAction_5vdfr_30 + ._ActionBar-label_5vdfr_17 {
  padding-inline-start: 0;
}
._ActionBar-label_5vdfr_17 + ._ActionBarAction_5vdfr_30 {
  margin-inline-start: calc(var(--puck-space-1) * -1);
}
._ActionBar-group_5vdfr_38 {
  align-items: center;
  border-inline-start: var(--puck-border-width-hairline) solid var(--puck-actionbar-color-separator, var(--puck-color-border-inverse));
  display: flex;
  height: 100%;
  padding-inline-start: var(--puck-space-1);
  padding-inline-end: var(--puck-space-1);
}
._ActionBar-group_5vdfr_38:first-of-type {
  border-inline-start: 0;
}
._ActionBar-group_5vdfr_38:empty {
  display: none;
}
._ActionBarAction_5vdfr_30 {
  background: transparent;
  border: none;
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  cursor: pointer;
  padding: var(--puck-actionbar-action-space, 6px);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  transition: color var(--puck-duration-fast) var(--puck-ease-exit), opacity var(--puck-duration-fast) var(--puck-ease-exit);
}
._ActionBarAction--disabled_5vdfr_74 {
  cursor: auto;
  color: var( --puck-actionbar-color-action-disabled, var(--puck-color-text-inverse) );
  opacity: var(--puck-actionbar-opacity-action-disabled, 0.54);
}
._ActionBarAction_5vdfr_30 svg {
  max-width: none !important;
}
._ActionBarAction_5vdfr_30:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._ActionBarAction_5vdfr_30:hover:not(._ActionBarAction--disabled_5vdfr_74) {
    color: var( --puck-actionbar-color-action-hover, var(--puck-color-interactive-inverse-hover) );
    opacity: 1;
    transition: none;
  }
}
._ActionBarAction_5vdfr_30:active:not(._ActionBarAction--disabled_5vdfr_74),
._ActionBarAction--active_5vdfr_104 {
  color: var( --puck-actionbar-color-action-active, var(--puck-color-interactive-inverse-active) );
  opacity: 1;
  transition: none;
}
._ActionBar-group_5vdfr_38 * {
  margin: 0;
}
._ActionBar-separator_5vdfr_117 {
  background: var( --puck-actionbar-color-separator, var(--puck-color-border-inverse) );
  margin-inline: var(--puck-space-1);
  width: var( --puck-border-width-hairline );
  height: 100%;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/AutoField/styles.module.css/#css-module-data */
._InputWrapper_qyenz_1 + ._InputWrapper_qyenz_1 {
  margin-top: var(--puck-space-3);
}
._Input-label_qyenz_5 {
  align-items: center;
  color: var(--puck-field-label-color-text, var(--puck-color-text-secondary));
  display: flex;
  padding-bottom: var(--puck-field-label-space-y, var(--puck-space-3));
  font-size: var(--puck-field-label-font-size, var(--puck-font-size-xxs));
  font-weight: var( --puck-field-label-font-weight, var(--puck-font-weight-semibold) );
}
._Input-labelIcon_qyenz_17 {
  color: var(--puck-field-label-color-icon, var(--puck-color-text-subtle));
  display: flex;
  margin-inline-end: var(--puck-space-1);
  padding-inline-start: var(--puck-space-1);
}
._Input-disabledIcon_qyenz_24 {
  color: var(--puck-color-text-muted);
  margin-inline-start: auto;
}
._Input-input_qyenz_29 {
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  border-style: solid;
  border-color: var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  color: var(--puck-field-color-text, var(--puck-color-text));
  font-family: inherit;
  font-size: var(--puck-font-size-xs);
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
  width: 100%;
  max-width: 100%;
}
@media (min-width: 458px) {
  ._Input-input_qyenz_29 {
    font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  }
}
._Input-select_qyenz_61 {
  position: relative;
  width: 100%;
}
select._Input-input_qyenz_29 {
  appearance: none;
  cursor: pointer;
}
._Input-selectIcon_qyenz_71 {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  fill: var(--puck-field-color-border, var(--puck-color-border));
  stroke-width: 0;
}
._Input-selectIcon_qyenz_71:dir(rtl) {
  right: auto;
  left: 12px;
}
@media (hover: hover) and (pointer: fine) {
  ._Input_qyenz_1:has(> input):hover ._Input-input_qyenz_29:not([readonly]),
  ._Input_qyenz_1:has(> textarea):hover ._Input-input_qyenz_29:not([readonly]) {
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
  ._Input_qyenz_1:has(> ._Input-select_qyenz_61):hover ._Input-input_qyenz_29:not([disabled]) {
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
  ._Input_qyenz_1:not(._Input--readOnly_qyenz_111):has(> ._Input-select_qyenz_61):hover ._Input-selectIcon_qyenz_71 {
    fill: var(--puck-field-color-border-hover, var(--puck-color-border-hover));
  }
}
._Input-input_qyenz_29:focus {
  border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  transition: none;
}
._Input--readOnly_qyenz_111 > ._Input-input_qyenz_29,
._Input--readOnly_qyenz_111 > ._Input-select_qyenz_61 > select._Input-input_qyenz_29 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
  cursor: default;
  opacity: 1;
  outline: 0;
  transition: none;
}
._Input--readOnly_qyenz_111 > ._Input-select_qyenz_61 > select._Input-input_qyenz_29 ~ ._Input-selectIcon_qyenz_71 {
  fill: var(--puck-field-color-text-disabled, var(--puck-color-text-secondary));
}
._Input-radioGroupItems_qyenz_150 {
  --_puck-field-radio-radius: var(--puck-field-radius, var(--puck-radius-m));
  --_puck-field-radio-border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  --_puck-field-radio-border-color: var( --puck-field-color-border, var(--puck-color-border) );
  display: flex;
  border: var(--_puck-field-radio-border-width) solid var(--_puck-field-radio-border-color);
  border-radius: var(--_puck-field-radio-radius);
  flex-wrap: wrap;
}
._Input-radio_qyenz_150 {
  border-inline-end: var(--_puck-field-radio-border-width) solid var(--_puck-field-radio-border-color);
  flex-grow: 1;
}
._Input-radio_qyenz_150:first-of-type {
  border-bottom-left-radius: var(--_puck-field-radio-radius);
  border-top-left-radius: var(--_puck-field-radio-radius);
}
._Input-radio_qyenz_150:first-of-type ._Input-radioInner_qyenz_179 {
  border-bottom-left-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
  border-top-left-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
}
._Input-radio_qyenz_150:last-of-type {
  border-bottom-right-radius: var(--_puck-field-radio-radius);
  border-inline-end: 0;
  border-top-right-radius: var(--_puck-field-radio-radius);
}
._Input-radio_qyenz_150:last-of-type ._Input-radioInner_qyenz_179 {
  border-bottom-right-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
  border-top-right-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
}
._Input-radioInner_qyenz_179 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text));
  cursor: pointer;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-radio-border-width)) );
  text-align: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Input-radio_qyenz_150:has(:focus-visible) {
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  outline-offset: var(--puck-border-width-focus);
  position: relative;
}
@media (hover: hover) and (pointer: fine) {
  ._Input-radioInner_qyenz_179:hover {
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._Input--readOnly_qyenz_111 ._Input-radioGroupItems_qyenz_150 {
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
}
._Input--readOnly_qyenz_111 ._Input-radioInner_qyenz_179 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text-secondary));
  cursor: default;
}
._Input--readOnly_qyenz_111 ._Input-radio_qyenz_150 {
  border-inline-end: var(--_puck-field-radio-border-width) solid var(--puck-field-color-border-disabled, var(--puck-color-border));
}
._Input--readOnly_qyenz_111 ._Input-radio_qyenz_150:last-of-type {
  border-inline-end: 0;
}
._Input-radio_qyenz_150 ._Input-radioInput_qyenz_261:checked ~ ._Input-radioInner_qyenz_179 {
  background-color: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  font-weight: var(--puck-font-weight-medium);
}
._Input--readOnly_qyenz_111 ._Input-radioInput_qyenz_261:checked ~ ._Input-radioInner_qyenz_179 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
}
._Input-radio_qyenz_150 ._Input-radioInput_qyenz_261 {
  clip: rect(0 0 0 0);
  clip-path: inset(100%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
textarea._Input-input_qyenz_29 {
  margin-bottom: calc(var(--puck-space-1) * -1);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/AutoField/fields/ArrayField/styles.module.css/#css-module-data */
._ArrayField_62huh_5 {
  --_puck-field-array-border-color: var( --puck-field-color-border, var(--puck-color-border) );
  --_puck-field-array-border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  --_puck-field-array-radius: var(--puck-field-radius, var(--puck-radius-m));
  --_puck-field-array-radius-inner: calc( var(--_puck-field-array-radius) - var(--_puck-field-array-border-width) );
  display: flex;
  flex-direction: column;
  background: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  border: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  border-radius: var(--_puck-field-array-radius);
}
._ArrayField--isDraggingFrom_62huh_30 {
  background-color: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  overflow: hidden;
}
._ArrayField-addButton_62huh_38 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  border: none;
  border-radius: var(--_puck-field-array-radius-inner);
  display: flex;
  color: var(--puck-field-array-add-color-icon, var(--puck-color-interactive));
  justify-content: center;
  cursor: pointer;
  width: 100%;
  margin: 0;
  padding: calc(var(--puck-field-space-y, var(--puck-space-3)) + 2px) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
  text-align: left;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ArrayField--hasItems_62huh_58 > ._ArrayField-addButton_62huh_38 {
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
._ArrayField-addButton_62huh_38:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  position: relative;
}
@media (hover: hover) and (pointer: fine) {
  ._ArrayField_62huh_5:not(._ArrayField--isDraggingFrom_62huh_30) > ._ArrayField-addButton_62huh_38:hover {
    background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._ArrayField_62huh_5:not(._ArrayField--isDraggingFrom_62huh_30) > ._ArrayField-addButton_62huh_38:active {
  background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ArrayField-inner_62huh_93 {
  margin-top: -1px;
}
._ArrayFieldItem_62huh_101 {
  display: block;
  position: relative;
  border-top-left-radius: var(--_puck-field-array-radius-inner);
  border-top-right-radius: var(--_puck-field-array-radius-inner);
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
}
._ArrayFieldItem--isDragging_62huh_110 {
  border-top: transparent;
}
._ArrayFieldItem--isExpanded_62huh_114::before {
  display: none;
}
._ArrayFieldItem--isExpanded_62huh_114 {
  border-bottom: 0;
  outline-offset: 0px !important;
  outline: var(--_puck-field-array-border-width) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring)) !important;
  z-index: 2;
}
._ArrayFieldItem--isDragging_62huh_110 {
  outline: var(--puck-border-width-focus) var(--puck-field-color-border-dragging, var(--puck-color-selection-border)) solid !important;
}
._ArrayFieldItem--isDragging_62huh_110 ._ArrayFieldItem-summary_62huh_132:active {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
}
._ArrayFieldItem_62huh_101 + ._ArrayFieldItem_62huh_101 {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
._ArrayFieldItem-summary_62huh_132 {
  --_puck-drag-icon-color: var(--puck-field-color-text, var(--puck-color-text));
  --_puck-drag-icon-color-hover: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text));
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 2px;
  justify-content: space-between;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  list-style: none;
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
  position: relative;
  overflow: hidden;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ArrayFieldItem--noFields_62huh_167 > ._ArrayFieldItem-summary_62huh_132 {
  cursor: grab;
}
._ArrayFieldItem_62huh_101:first-of-type > ._ArrayFieldItem-summary_62huh_132 {
  border-top-left-radius: var(--_puck-field-array-radius-inner);
  border-top-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayField--addDisabled_62huh_176 > ._ArrayField-inner_62huh_93 > ._ArrayFieldItem_62huh_101:last-of-type:not(._ArrayFieldItem--isExpanded_62huh_114) > ._ArrayFieldItem-summary_62huh_132 {
  border-bottom-left-radius: var(--_puck-field-array-radius-inner);
  border-bottom-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayField--addDisabled_62huh_176 > ._ArrayField-inner_62huh_93 > ._ArrayFieldItem--isExpanded_62huh_114:last-of-type {
  border-bottom-left-radius: var(--_puck-field-array-radius-inner);
  border-bottom-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayFieldItem-summary_62huh_132:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._ArrayFieldItem-summary_62huh_132:hover {
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._ArrayFieldItem-summary_62huh_132:active {
  background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ArrayFieldItem--isExpanded_62huh_114 > ._ArrayFieldItem-summary_62huh_132 {
  background: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  font-weight: var(--puck-font-weight-semibold);
  transition: none;
}
._ArrayFieldItem-body_62huh_228 {
  background: var(--puck-field-color-surface, var(--puck-color-surface));
  display: none;
}
._ArrayFieldItem--isExpanded_62huh_114 > ._ArrayFieldItem-body_62huh_228 {
  display: block;
}
._ArrayFieldItem-fieldset_62huh_237 {
  border: none;
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  margin: 0;
  min-width: 0;
  padding: var(--puck-field-space-surface-y, var(--puck-space-4)) var( --puck-field-space-surface-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
}
._ArrayFieldItem-rhs_62huh_250 {
  display: flex;
  gap: var(--puck-space-1);
  align-items: center;
}
._ArrayFieldItem-actions_62huh_256 {
  color: var(--puck-color-text-secondary);
  display: flex;
  gap: var(--puck-space-1);
  opacity: 0;
}
._ArrayFieldItem-summary_62huh_132:focus-within > ._ArrayFieldItem-rhs_62huh_250 > ._ArrayFieldItem-actions_62huh_256,
._ArrayFieldItem-summary_62huh_132:hover > ._ArrayFieldItem-rhs_62huh_250 > ._ArrayFieldItem-actions_62huh_256 {
  opacity: 1;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/IconButton/IconButton.module.css/#css-module-data */
._IconButton_1pxxt_1 {
  align-items: center;
  background: var(--puck-iconbutton-color-bg, transparent);
  border: none;
  border-radius: var(--puck-iconbutton-radius, var(--puck-radius-m));
  color: var(--puck-iconbutton-color-icon, currentColor);
  display: flex;
  font-family: var(--puck-font-family);
  justify-content: center;
  padding: var(--puck-iconbutton-space, var(--puck-space-1));
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._IconButton--active_1pxxt_15 {
  color: var( --puck-iconbutton-color-icon-active, var(--puck-color-interactive) );
}
._IconButton_1pxxt_1:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._IconButton_1pxxt_1:hover:not(._IconButton--disabled_1pxxt_28) {
    background: var( --_puck-iconbutton-color-bg-hover, var( --puck-iconbutton-color-bg-hover, var(--puck-color-interactive-neutral-hover) ) );
    color: var( --puck-iconbutton-color-icon-hover, var(--puck-color-interactive) );
    cursor: pointer;
    transition: none;
  }
}
._IconButton_1pxxt_1:active {
  background: var( --puck-iconbutton-color-bg-active, var(--puck-color-interactive-soft) );
  transition: none;
}
._IconButton--disabled_1pxxt_28 {
  color: var( --puck-iconbutton-color-icon-disabled, var(--puck-color-text-subtle) );
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Loader/styles.module.css/#css-module-data */
@keyframes _loader-animation_1w5zn_1 {
  0% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(180deg) scale(0.8);
  }
  100% {
    transform: rotate(360deg) scale(1);
  }
}
._Loader_1w5zn_13 {
  background: transparent;
  border-radius: var(--puck-radius-round);
  border: var(--puck-border-width-focus) solid currentColor;
  border-bottom-color: transparent;
  display: inline-block;
  animation: _loader-animation_1w5zn_1 1s 0s infinite linear;
  animation-fill-mode: both;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DragIcon/styles.module.css/#css-module-data */
._DragIcon_5e515_1 {
  color: var(--_puck-drag-icon-color, var(--puck-color-text-muted));
  cursor: grab;
  padding: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
}
._DragIcon--disabled_5e515_10 {
  cursor: no-drop;
}
@media (hover: hover) and (pointer: fine) {
  ._DragIcon_5e515_1:not(._DragIcon--disabled_5e515_10):hover {
    color: var(--_puck-drag-icon-color-hover, var(--puck-color-focus-ring));
  }
}

/* components/Sortable/styles.css */
[data-dnd-placeholder]:not([data-puck-line-drag] *) * {
  opacity: 0 !important;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) {
  background: var( --_puck-field-array-color-placeholder, var(--puck-color-azure-06) ) !important;
  border: none !important;
  color: transparent !important;
  opacity: 0.3 !important;
  outline: none !important;
  transition: none !important;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ExternalInput/styles.module.css/#css-module-data */
._ExternalInput-actions_143vl_1 {
  display: flex;
}
._ExternalInput-button_143vl_5 {
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  justify-content: center;
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  font-weight: var(--puck-font-weight-medium);
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
  position: relative;
  overflow: hidden;
  flex-grow: 1;
  cursor: pointer;
}
._ExternalInput--dataSelected_143vl_34 ._ExternalInput-button_143vl_5 {
  color: var(--puck-field-color-text, var(--puck-color-text));
  display: block;
  border-top-right-radius: 0px;
  border-bottom-right-radius: 0px;
}
._ExternalInput--readOnly_143vl_41 ._ExternalInput-button_143vl_5 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
}
._ExternalInput-detachButton_143vl_48 {
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  border-bottom-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  background-color: var( --puck-field-external-detach-color-bg, var(--puck-color-surface-subtle) );
  color: var( --puck-field-external-detach-color-text, var(--puck-color-text-muted) );
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  justify-content: center;
  padding: var(--puck-space-2) var(--puck-space-3);
  position: relative;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  margin-inline-start: -1px;
  cursor: pointer;
}
._ExternalInput-button_143vl_5:focus-visible,
._ExternalInput-detachButton_143vl_48:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  z-index: 1;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:hover,
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:hover {
    background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    transition: none;
  }
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:hover {
    color: var( --puck-field-color-text-hover, var(--puck-field-external-detach-color-text, var(--puck-color-text-muted)) );
  }
  ._ExternalInput--dataSelected_143vl_34:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:hover {
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
  }
}
._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:active,
._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:active {
  background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ExternalInputModal_143vl_118 {
  color: var(--puck-color-text);
  display: grid;
  grid-template-rows: min-content minmax(128px, 100%) min-content;
  grid-template-columns: 100%;
  position: relative;
  min-height: 50dvh;
  max-height: 90dvh;
}
._ExternalInputModal-grid_143vl_128 {
  display: flex;
  flex-direction: column;
}
@media (min-width: 458px) {
  ._ExternalInputModal-grid_143vl_128 {
    display: grid;
    grid-template-columns: 100%;
  }
  ._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-grid_143vl_128 {
    grid-template-columns: 25% 75%;
  }
}
._ExternalInputModal-filters_143vl_144 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
}
._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-filters_143vl_144 {
  display: none;
}
@media (min-width: 458px) {
  ._ExternalInputModal-filters_143vl_144 {
    border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
    display: none;
  }
  ._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-filters_143vl_144 {
    display: block;
  }
}
._ExternalInputModal-masthead_143vl_164 {
  background-color: var(--puck-color-surface-subtle);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-5);
  padding: var(--puck-space-5);
}
._ExternalInputModal-tableWrapper_143vl_173 {
  position: relative;
  overflow-x: auto;
  overflow-y: auto;
  flex-grow: 1;
}
._ExternalInputModal-table_143vl_173 {
  border-collapse: unset;
  border-spacing: 0px;
  color: var(--puck-color-text);
  position: relative;
  z-index: 0;
  min-width: 100%;
}
._ExternalInputModal-thead_143vl_189 {
  background-color: var(--puck-color-surface);
  position: sticky;
  top: 0;
  z-index: 1;
}
._ExternalInputModal-th_143vl_189 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-secondary);
  font-weight: var(--puck-font-weight-medium);
  font-size: var(--puck-font-size-xxs);
  padding: var(--puck-space-4) var(--puck-space-5);
}
._ExternalInputModal-td_143vl_204 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border-muted);
  padding: var(--puck-space-4) var(--puck-space-5);
}
._ExternalInputModal-tr_143vl_210 ._ExternalInputModal-td_143vl_204:first-of-type {
  font-weight: var(--puck-font-weight-medium);
  width: 1%;
  white-space: nowrap;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:hover {
    background: var(--puck-color-interactive-soft-hover);
    color: var(--puck-color-interactive);
    cursor: pointer;
    position: relative;
    margin-inline-start: -5px;
  }
  ._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:hover ._ExternalInputModal-td_143vl_204:first-of-type {
    border-inline-start: var(--puck-border-width-strong) solid var(--puck-color-interactive);
    padding-inline-start: 20px;
  }
}
._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:last-of-type ._ExternalInputModal-td_143vl_204 {
  border-bottom: none;
}
._ExternalInputModal-tableWrapper_143vl_173 {
  display: none;
}
._ExternalInputModal--hasData_143vl_244 ._ExternalInputModal-tableWrapper_143vl_173 {
  display: block;
}
._ExternalInputModal-loadingBanner_143vl_248 {
  display: none;
  background-color: color-mix(in srgb, var(--puck-color-surface) 90%, transparent);
  padding: 64px;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}
._ExternalInputModal--isLoading_143vl_265 ._ExternalInputModal-loadingBanner_143vl_248 {
  display: flex;
}
._ExternalInputModal-searchForm_143vl_269 {
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-3);
  flex-grow: 1;
}
@media (min-width: 458px) {
  ._ExternalInputModal-searchForm_143vl_269 {
    flex-wrap: nowrap;
  }
}
._ExternalInputModal-search_143vl_269 {
  display: flex;
  background: var(--puck-color-surface);
  border-width: var(--puck-border-width-regular);
  border-style: solid;
  border-color: var(--puck-color-border);
  border-radius: var(--puck-radius-m);
  flex-grow: 1;
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ExternalInputModal-search_143vl_269:focus-within {
  border-color: var(--puck-color-border-hover);
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-search_143vl_269:hover {
    border-color: var(--puck-color-border-hover);
    transition: none;
  }
}
._ExternalInputModal-searchIcon_143vl_306 {
  align-items: center;
  background: var(--puck-color-surface-subtle);
  border-bottom-left-radius: var(--puck-radius-m);
  border-top-left-radius: var(--puck-radius-m);
  border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-subtle);
  display: flex;
  justify-content: center;
  padding: var(--puck-space-3) calc(var(--puck-space-4) - var(--puck-border-width-regular));
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ExternalInputModal-search_143vl_269:focus-within ._ExternalInputModal-searchIcon_143vl_306 {
  color: var(--puck-color-text-secondary);
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-search_143vl_269:hover ._ExternalInputModal-searchIcon_143vl_306 {
    color: var(--puck-color-text-secondary);
    transition: none;
  }
}
._ExternalInputModal-searchIconText_143vl_333 {
  clip: rect(0 0 0 0);
  clip-path: inset(100%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
._ExternalInputModal-searchInput_143vl_343 {
  border: none;
  border-radius: var(--puck-radius-m);
  background: var(--puck-color-surface);
  font-family: inherit;
  font-size: var(--puck-font-size-xxs);
  padding: var(--puck-space-3) calc(var(--puck-space-4) - var(--puck-border-width-regular));
  width: 100%;
}
._ExternalInputModal-searchInput_143vl_343:focus {
  outline: 0;
}
._ExternalInputModal-searchActions_143vl_358 {
  display: flex;
  gap: var(--puck-space-2);
  height: 44px;
  width: 100%;
}
@media (min-width: 458px) {
  ._ExternalInputModal-searchActions_143vl_358 {
    width: auto;
  }
}
._ExternalInputModal-searchActionIcon_143vl_371 {
  align-self: center;
}
._ExternalInputModal-footerContainer_143vl_375 {
  background-color: var(--puck-color-surface-subtle);
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-secondary);
  padding: var(--puck-space-4);
}
._ExternalInputModal-footer_143vl_375 {
  font-weight: var(--puck-font-weight-medium);
  font-size: var(--puck-font-size-xxs);
  text-align: right;
}
._ExternalInputModal-field_143vl_388 {
  color: var(--puck-color-text-secondary);
  margin: var(--puck-space-4);
  margin-bottom: var(--puck-space-3);
  display: block;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Modal/styles.module.css/#css-module-data */
._Modal_g5xob_1 {
  background: var(--puck-color-overlay-backdrop);
  display: none;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  z-index: 1;
  padding: 32px;
}
._Modal--isOpen_g5xob_15 {
  display: flex;
}
._Modal-inner_g5xob_19 {
  width: 100%;
  max-width: 1024px;
  border-radius: var(--puck-radius-l);
  overflow: hidden;
  background: var(--puck-color-surface);
  display: flex;
  flex-direction: column;
  max-height: 90dvh;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Heading/styles.module.css/#css-module-data */
._Heading_97eh4_1 {
  display: block;
  color: var(--_puck-heading-color, var(--puck-color-text));
  font-weight: var(--puck-font-weight-bold);
  margin: 0;
}
._Heading_97eh4_1 b {
  font-weight: var(--puck-font-weight-bold);
}
._Heading--xxxxl_97eh4_12 {
  font-size: var(--puck-font-size-xxxxl);
  letter-spacing: var(--puck-letter-spacing-heading);
  font-weight: var(--puck-font-weight-heavy);
}
._Heading--xxxl_97eh4_18 {
  font-size: var(--puck-font-size-xxxl);
}
._Heading--xxl_97eh4_22 {
  font-size: var(--puck-font-size-xxl);
}
._Heading--xl_97eh4_26 {
  font-size: var(--puck-font-size-xl);
}
._Heading--l_97eh4_30 {
  font-size: var(--puck-font-size-l);
}
._Heading--m_97eh4_34 {
  font-size: var(--puck-font-size-m);
}
._Heading--s_97eh4_38 {
  font-size: var(--puck-font-size-s);
}
._Heading--xs_97eh4_42 {
  font-size: var(--puck-font-size-xs);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Button/Button.module.css/#css-module-data */
._Button_oe4qj_1 {
  --_puck-button-default-space-x: 20px;
  --_puck-button-default-font-size: var(--puck-font-size-xxs);
  --_puck-button-default-font-weight: var(--puck-font-weight-regular);
  --_puck-button-default-color-bg-disabled: var(--puck-color-bg-disabled);
  --_puck-button-default-color-text-disabled: var(--puck-color-text-disabled);
  appearance: none;
  background: none;
  border: var(--puck-border-width-regular) solid transparent;
  border-radius: var(--puck-button-radius, var(--puck-radius-m));
  color: var(--puck-color-text-inverse);
  display: inline-flex;
  align-items: center;
  gap: var(--puck-space-2);
  letter-spacing: var(--puck-letter-spacing-ui);
  font-family: var(--puck-font-family);
  box-sizing: border-box;
  line-height: 1;
  text-align: center;
  text-decoration: none;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  cursor: pointer;
  white-space: nowrap;
  margin: 0;
}
._Button_oe4qj_1:hover,
._Button_oe4qj_1:active {
  transition: none;
}
._Button--medium_oe4qj_34 {
  min-height: 34px;
  padding-bottom: var( --puck-button-medium-space-y, calc(var(--puck-space-2) - var(--puck-border-width-regular)) );
  padding-inline-start: var( --puck-button-medium-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-inline-end: var( --puck-button-medium-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-top: var( --puck-button-medium-space-y, calc(var(--puck-space-2) - var(--puck-border-width-regular)) );
  font-weight: var( --puck-button-medium-font-weight, var(--_puck-button-default-font-weight) );
  font-size: var( --puck-button-medium-font-size, var(--_puck-button-default-font-size) );
}
._Button--large_oe4qj_62 {
  padding-bottom: var( --puck-button-large-space-y, calc(var(--puck-space-3) - var(--puck-border-width-regular)) );
  padding-inline-start: var( --puck-button-large-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-inline-end: var( --puck-button-large-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-top: var( --puck-button-large-space-y, calc(var(--puck-space-3) - var(--puck-border-width-regular)) );
  font-weight: var( --puck-button-large-font-weight, var(--_puck-button-default-font-weight) );
  font-size: var( --puck-button-large-font-size, var(--_puck-button-default-font-size) );
}
._Button-icon_oe4qj_89 {
  margin-top: 2px;
}
._Button--primary_oe4qj_93 {
  background: var( --puck-button-primary-color-bg, var(--puck-color-interactive) );
  border-color: var(--puck-button-primary-color-border, transparent);
  color: var(--puck-button-primary-color-text, var(--puck-color-text-inverse));
}
._Button_oe4qj_1:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Button--primary_oe4qj_93:hover {
    background-color: var( --puck-button-primary-color-bg-hover, var(--puck-color-interactive-hover) );
  }
}
._Button--primary_oe4qj_93:active {
  background-color: var( --puck-button-primary-color-bg-active, var(--puck-color-interactive-active) );
}
._Button--primary_oe4qj_93._Button--disabled_oe4qj_123,
._Button--primary_oe4qj_93._Button--disabled_oe4qj_123:hover {
  background-color: var( --puck-button-primary-color-bg-disabled, var(--_puck-button-default-color-bg-disabled) );
  color: var( --puck-button-primary-color-text-disabled, var(--_puck-button-default-color-text-disabled) );
}
._Button--secondary_oe4qj_135 {
  background: var(--puck-button-secondary-color-bg, transparent);
  border-color: var(--puck-button-secondary-color-border, currentColor);
  color: var(--puck-button-secondary-color-text, currentColor);
}
@media (hover: hover) and (pointer: fine) {
  ._Button--secondary_oe4qj_135:hover {
    background-color: var( --puck-button-secondary-color-bg-hover, var(--puck-color-interactive-soft) );
    color: var(--puck-button-secondary-color-text, var(--puck-color-text));
  }
}
._Button--secondary_oe4qj_135:active {
  background-color: var( --puck-button-secondary-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-button-secondary-color-text, var(--puck-color-text));
}
._Button--secondary_oe4qj_135._Button--disabled_oe4qj_123,
._Button--secondary_oe4qj_135._Button--disabled_oe4qj_123:hover {
  background-color: var( --puck-button-secondary-color-bg-disabled, var(--_puck-button-default-color-bg-disabled) );
  color: var( --puck-button-secondary-color-text-disabled, var(--_puck-button-default-color-text-disabled) );
}
._Button--flush_oe4qj_171 {
  border-radius: var(--puck-radius-none);
}
._Button--disabled_oe4qj_123:hover {
  cursor: not-allowed;
}
._Button--fullWidth_oe4qj_179 {
  justify-content: center;
  width: 100%;
}
._Button-spinner_oe4qj_184 {
  padding-inline-start: var(--puck-space-2);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/styles.module.css/#css-module-data */
._RichTextMenu_1ve2j_1 {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
}
._RichTextMenu--form_1ve2j_7 {
  border-top-left-radius: var(--puck-field-radius, var(--puck-radius-m));
  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  padding: var(--puck-field-richtext-menu-space-y, 6px) var(--puck-field-richtext-menu-space-x, 6px);
  background-color: var( --puck-field-richtext-menu-color-bg, var(--puck-color-surface-subtle) );
  position: relative;
  scrollbar-width: none;
  overflow-x: auto;
}
._RichTextMenu-group_1ve2j_21 {
  display: flex;
  align-items: space-between;
  flex-direction: row;
  flex-wrap: nowrap;
  padding-inline: 6px;
  gap: 2px;
  position: relative;
}
._RichTextMenu-group_1ve2j_21:first-of-type {
  padding-left: 0;
}
._RichTextMenu-group_1ve2j_21:last-of-type {
  padding-right: 0;
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 {
  color: var(--puck-color-text-inverse);
  gap: 0px;
  flex-wrap: nowrap;
}
._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-regular) solid var( --puck-field-richtext-menu-color-separator, var(--puck-color-border-muted) );
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-hairline) solid var(--puck-color-border-inverse);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/components/Control/styles.module.css/#css-module-data */
._Control_id4pm_1 .lucide {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._Control--inline_id4pm_6 .lucide {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Select/styles.module.css/#css-module-data */
._Select_1n4iv_1 {
  position: relative;
  z-index: 1;
}
._Select-buttonInner_1n4iv_6 {
  align-items: center;
  display: flex;
}
._Select-buttonIcon_1n4iv_11 {
  align-items: center;
  display: flex;
  justify-content: center;
}
._Select--standalone_1n4iv_17 ._Select-buttonIcon_1n4iv_11 .lucide {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._Select--actionBar_1n4iv_22 ._Select-buttonIcon_1n4iv_11 .lucide {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}
._Select-items_1n4iv_27 {
  background: var(--puck-color-surface);
  border: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-radius: var(--puck-radius-l);
  margin: 10px 8px;
  margin-left: 0;
  padding: var(--puck-space-1);
  z-index: 2;
  list-style: none;
}
._SelectItem_1n4iv_38 {
  background: transparent;
  border-radius: var(--puck-radius-m);
  border: none;
  color: var(--puck-color-text-secondary);
  cursor: pointer;
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  font-size: var(--puck-font-size-xxs);
  margin: 0;
  padding: var(--puck-space-2) var(--puck-space-3);
  width: 100%;
}
._SelectItem--isSelected_1n4iv_53 {
  background: var(--puck-color-interactive-soft);
  color: var(--puck-color-interactive);
  font-weight: var(--puck-font-weight-medium);
}
._SelectItem--isSelected_1n4iv_53 ._SelectItem-icon_1n4iv_59 {
  color: var(--puck-color-interactive);
}
._SelectItem_1n4iv_38:hover {
  background: var(--puck-color-interactive-soft);
  color: var(--puck-color-interactive);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextEditor/styles.module.css/#css-module-data */
._RichTextEditor_5wzos_1 .ProseMirror {
  white-space: pre-wrap;
  word-wrap: break-word;
  cursor: text;
  outline: none;
  position: relative;
}
._RichTextEditor_5wzos_1 .rich-text * {
  white-space: pre-wrap;
  user-select: auto;
  -webkit-user-select: auto;
}
._RichTextEditor_5wzos_1 .rich-text blockquote {
  margin: 1em 0;
  padding: 0 1em;
  border-left: var(--puck-border-width-strong) solid var(--puck-color-border);
}
._RichTextEditor_5wzos_1 .rich-text code {
  background-color: var(--puck-color-surface-muted);
  padding: var(--puck-space-1) var(--puck-space-2);
  border-radius: var(--puck-radius-m);
}
._RichTextEditor_5wzos_1 .rich-text p:empty::before {
  content: "\\a0";
}
._RichTextEditor_5wzos_1 .rich-text pre code {
  display: block;
  padding: var(--puck-space-2) var(--puck-space-3);
}
._RichTextEditor_5wzos_1 .rich-text > *:first-child,
._RichTextEditor_5wzos_1 .ProseMirror > *:first-child,
._RichTextEditor_5wzos_1 .rich-text * p:first-of-type {
  margin-top: 0;
}
._RichTextEditor_5wzos_1 .rich-text > *:last-child,
._RichTextEditor_5wzos_1 .ProseMirror > *:last-child,
._RichTextEditor_5wzos_1 .rich-text * p:last-of-type {
  margin-bottom: 0;
}
._RichTextEditor--editor_5wzos_50 {
  color: var(--puck-field-color-text, var(--puck-color-text));
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  border-style: solid;
  border-color: var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  font-family: inherit;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  resize: vertical;
  text-align: initial;
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
  width: 100%;
  max-width: 100%;
  min-height: 128px;
}
._RichTextEditor--editor_5wzos_50 .rich-text {
  flex-grow: 1;
}
._RichTextEditor--editor_5wzos_50 .rich-text:not(:has(.ProseMirror)),
._RichTextEditor--editor_5wzos_50 .rich-text .ProseMirror {
  height: 100%;
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
}
._RichTextEditor--editor_5wzos_50 .rich-text ul,
._RichTextEditor--editor_5wzos_50 .rich-text ol {
  padding-left: var(--puck-space-5);
}
._RichTextEditor--editor_5wzos_50 .rich-text li {
  line-height: 1.5;
}
._RichTextEditor--editor_5wzos_50 .rich-text p {
  margin-block: var(--puck-space-3);
}
._RichTextEditor--editor_5wzos_50 .rich-text ul {
  list-style: disc;
}
._RichTextEditor--editor_5wzos_50 .rich-text ol {
  list-style: decimal;
}
._RichTextEditor--editor_5wzos_50:focus-within {
  border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._RichTextEditor--editor_5wzos_50:hover:not(._RichTextEditor--disabled_5wzos_123) {
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 {
  background: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .rich-text:not(:has(.ProseMirror)),
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .rich-text .ProseMirror {
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .ProseMirror[contenteditable=false] {
  cursor: default;
}
._RichTextEditor_5wzos_1:not(:focus-within):not(._RichTextEditor--isActive_5wzos_159) .ProseMirror ::selection {
  background-color: transparent;
}
._RichTextEditor-menu_5wzos_165 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border-muted);
  position: sticky;
  top: 0;
  z-index: 1;
}
._RichTextEditor--disabled_5wzos_123 ._RichTextEditor-menu_5wzos_165 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/AutoField/fields/ObjectField/styles.module.css/#css-module-data */
._ObjectField_c5reb_1 {
  display: flex;
  flex-direction: column;
  background-color: var(--puck-field-color-surface, var(--puck-color-surface));
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
}
._ObjectField-fieldset_c5reb_10 {
  border: none;
  margin: 0;
  min-width: 0;
  padding: var(--puck-field-space-surface-y, var(--puck-space-4)) var( --puck-field-space-surface-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Drawer/styles.module.css/#css-module-data */
._Drawer_1n90m_1 {
  display: flex;
  flex-direction: column;
  font-family: var(--puck-font-family);
  gap: var(--puck-space-3);
}
._Drawer-draggable_1n90m_8 {
  position: relative;
}
._Drawer-draggableBg_1n90m_12 {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
  z-index: -1;
}
._DrawerItem-draggable_1n90m_22 {
  background: var(--puck-drawer-item-color-bg, var(--puck-color-surface));
  color: var(--puck-drawer-item-color-text, var(--puck-color-text));
  cursor: grab;
  padding: var(--puck-drawer-item-space, var(--puck-space-3));
  display: flex;
  border: var(--puck-drawer-item-border-width, var(--puck-border-width-regular)) var(--puck-drawer-item-color-border, var(--puck-color-border)) solid;
  border-radius: var(--puck-drawer-item-radius, var(--puck-radius-m));
  font-size: var(--puck-drawer-item-font-size, var(--puck-font-size-xxs));
  justify-content: space-between;
  align-items: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._DrawerItem--disabled_1n90m_38 ._DrawerItem-draggable_1n90m_22 {
  background: var(--puck-color-surface-muted);
  color: var(--puck-color-text-muted);
  cursor: not-allowed;
}
._DrawerItem_1n90m_22:focus-visible {
  outline: 0;
}
._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:focus-visible ._DrawerItem-draggable_1n90m_22 {
  border-radius: var(--puck-radius-m);
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:not(._DrawerItem--disabled_1n90m_38) ._DrawerItem-draggable_1n90m_22:hover {
    background-color: var( --puck-drawer-item-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-drawer-item-color-text-hover, var(--puck-color-interactive) );
    transition: none;
  }
}
._DrawerItem-name_1n90m_72 {
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DraggableComponent/styles.module.css/#css-module-data */
._DraggableComponent_1627v_1 {
  position: absolute;
  pointer-events: none;
}
._DraggableComponent-overlayWrapper_1627v_6 {
  height: 100%;
  width: 100%;
  top: 0;
  position: absolute;
  pointer-events: none;
  box-sizing: border-box;
  z-index: 1;
}
._DraggableComponent-overlay_1627v_6 {
  cursor: pointer;
  height: 100%;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DraggableComponent_1627v_1:focus-visible > ._DraggableComponent-overlayWrapper_1627v_6 {
  outline: var(--puck-border-width-regular) solid var(--puck-color-focus-ring);
}
._DraggableComponent-loadingOverlay_1627v_38 {
  background: var(--puck-color-surface);
  color: var(--puck-color-text);
  border-radius: var(--puck-radius-m);
  display: flex;
  padding: var(--puck-space-2);
  top: var(--puck-space-2);
  right: var(--puck-space-2);
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
  z-index: 1;
}
._DraggableComponent--hover_1627v_54 > ._DraggableComponent-overlayWrapper_1627v_6 > ._DraggableComponent-overlay_1627v_6 {
  background: var( --puck-slot-component-color-overlay, var(--puck-color-selection-bg) );
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
}
._DraggableComponent--isSelected_1627v_72 > ._DraggableComponent-overlayWrapper_1627v_6 > ._DraggableComponent-overlay_1627v_6 {
  outline-color: var( --puck-slot-component-color-border-selected, var(--puck-color-selection-border) );
}
._DraggableComponent_1627v_1:has(._DraggableComponent--hover_1627v_54 > ._DraggableComponent-overlayWrapper_1627v_6) > ._DraggableComponent-overlayWrapper_1627v_6 {
  display: none;
}
._DraggableComponent-actionsOverlay_1627v_89 {
  position: sticky;
  opacity: 0;
  pointer-events: none;
  z-index: 2;
}
._DraggableComponent--isSelected_1627v_72 ._DraggableComponent-actionsOverlay_1627v_89 {
  opacity: 1;
  pointer-events: auto;
}
._DraggableComponent-actions_1627v_89 {
  position: absolute;
  width: auto;
  cursor: grab;
  display: flex;
  box-sizing: border-box;
  transform-origin: right top;
  min-height: 36px;
}
._DraggableComponent-actionsAction_1627v_111 {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* components/DraggableComponent/styles.css */
[data-puck-component] * {
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-component] {
  cursor: grab;
  pointer-events: auto !important;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-dropzone] {
  pointer-events: auto !important;
}
[data-puck-disabled] {
  cursor: pointer;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-azure-06) ) !important;
  border: none !important;
  color: transparent !important;
  opacity: 0.3 !important;
  outline: none !important;
  transition: none !important;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) *,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::after,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::before {
  opacity: 0 !important;
}
[data-puck-line-drag] [data-dnd-placeholder] {
  opacity: 0.4 !important;
  outline: none !important;
  transition: none !important;
}
[data-puck-line-drag] [data-dnd-dragging][data-puck-component] {
  opacity: 0.9 !important;
}
[data-dnd-dragging][data-puck-component] {
  pointer-events: none !important;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var(--puck-slot-component-color-border-dragging, var(--puck-color-azure-09)) solid !important;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1) !important;
}
[data-dnd-dragging][data-puck-component] > :first-child {
  margin-top: 0 !important;
}
[data-dnd-dragging][data-puck-component] > :last-child {
  margin-bottom: 0 !important;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DropZone/styles.module.css/#css-module-data */
._DropZone_wc2ks_1 {
  position: relative;
  height: 100%;
  min-height: var(--puck-slot-min-empty-height);
  outline-offset: calc(var(--puck-slot-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DropZone--hasChildren_wc2ks_11 {
  min-height: 0;
}
._DropZone_wc2ks_1:empty {
  min-height: var(--puck-slot-min-empty-height);
}
[data-puck-entry]:not([data-puck-dragging]) ._DropZone_wc2ks_1 {
  transition: min-height var(--puck-duration-medium) var(--puck-ease-exit);
}
._DropZone--isAreaSelected_wc2ks_24,
._DropZone--hoveringOverArea_wc2ks_25:not(._DropZone--isRootZone_wc2ks_25) {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1:empty {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone-item_wc2ks_39 {
  position: relative;
}
._DropZone-linePlaceholder_wc2ks_43 {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-line-placeholder) );
  border-radius: calc(var(--puck-line-placeholder-width, 2px) / 2);
  pointer-events: none;
  position: absolute;
  z-index: 1;
}
._DropZone-hitbox_wc2ks_55 {
  position: absolute;
  bottom: calc(var(--puck-space-3) * -1);
  height: var(--puck-space-5);
  width: 100%;
  z-index: 1;
}
[data-puck-dragging] ._DropZone--isEnabled_wc2ks_63 {
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1 > *:not([data-puck-component]):not([data-puck-line-placeholder]) {
  opacity: 0;
}
body:has(._DropZone--isAnimating_wc2ks_74:empty) [data-puck-overlay] {
  opacity: 0 !important;
}

/* lib/overlay-portal/styles.css */
[data-puck-overlay-portal],
[data-puck-overlay-portal] * {
  pointer-events: auto !important;
}
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal],
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal] * {
  pointer-events: none !important;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:hover {
  outline: 2px var(--puck-color-azure-09, #cfdff0) dashed;
  outline-offset: 2px;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:focus-within {
  outline: 2px var(--puck-color-azure-07, #88b0da) dashed;
  outline-offset: 2px;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/InlineTextField/styles.module.css/#css-module-data */
._InlineTextField_104qp_1 {
  cursor: text;
  display: inline-block;
  white-space: pre-wrap;
  text-decoration: inherit;
}
[data-dnd-dragging] ._InlineTextField_104qp_1 {
  cursor: none;
  caret-color: transparent;
}
[data-dnd-dragging] ._InlineTextField_104qp_1::selection {
  display: none;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Fields/styles.module.css/#css-module-data */
._PuckFields_wnj25_1 {
  position: relative;
  font-family: var(--puck-font-family);
}
._PuckFields--isLoading_wnj25_6 {
  min-height: 48px;
}
._PuckFields-loadingOverlay_wnj25_10 {
  background: var(--puck-color-surface);
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  height: 100%;
  width: 100%;
  top: 0px;
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
}
._PuckFields-loadingOverlayInner_wnj25_25 {
  display: flex;
  padding: var(--puck-space-4);
  position: sticky;
  top: 0;
}
._PuckFields-field_wnj25_32 * {
  box-sizing: border-box;
}
._PuckFields--wrapFields_wnj25_36 ._PuckFields-field_wnj25_32 {
  color: var(--puck-color-text-secondary);
  padding: var(--puck-space-4);
  padding-bottom: var(--puck-space-3);
  display: block;
}
._PuckFields--wrapFields_wnj25_36 ._PuckFields-field_wnj25_32 + ._PuckFields-field_wnj25_32 {
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  margin-top: var(--puck-space-2);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ComponentList/styles.module.css/#css-module-data */
._ComponentList_htktj_1 {
  max-width: 100%;
}
._ComponentList--isExpanded_htktj_5 + ._ComponentList_htktj_1 {
  margin-top: var(--puck-space-3);
}
._ComponentList-content_htktj_9 {
  display: none;
}
._ComponentList--isExpanded_htktj_5 > ._ComponentList-content_htktj_9 {
  display: block;
}
._ComponentList-title_htktj_17 {
  background-color: transparent;
  border: 0;
  color: var(--puck-drawer-category-color-text, var(--puck-color-text-muted));
  cursor: pointer;
  display: flex;
  font: inherit;
  font-size: var(--puck-drawer-category-font-size, var(--puck-font-size-xxxs));
  list-style: none;
  margin-bottom: 6px;
  padding: var(--puck-drawer-category-space, var(--puck-space-2));
  text-transform: uppercase;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  gap: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
  width: 100%;
}
._ComponentList-title_htktj_17:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._ComponentList-title_htktj_17:hover {
    background-color: var( --puck-drawer-category-color-bg-hover, var(--puck-color-interactive-soft) );
    color: var( --puck-drawer-category-color-text-hover, var(--puck-color-interactive) );
    transition: none;
  }
}
._ComponentList-title_htktj_17:active {
  background-color: var( --puck-drawer-category-color-bg-active, var(--puck-color-interactive-subtle) );
  transition: none;
}
._ComponentList-titleIcon_htktj_63 {
  margin-inline-start: auto;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Preview/styles.module.css/#css-module-data */
._PuckPreview_zbic3_1 {
  position: relative;
  height: 100%;
}
._PuckPreview-frame_zbic3_6 {
  border: none;
  height: 100%;
  width: 100%;
}
._PuckPreview-frame_zbic3_6[data-puck-outline-dragging] {
  pointer-events: none;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/drop-line/styles.module.css/#css-module-data */
._DropLine_eyz3q_2 {
  background: var(--_puck-outline-color-drop-indicator);
  border-radius: calc(var(--_puck-outline-drop-indicator-size) / 2);
  height: var(--_puck-outline-drop-indicator-size);
  inset-inline: 0;
  pointer-events: none;
  position: absolute;
  z-index: 1;
}
._DropLine--top_eyz3q_12 {
  top: 0;
}
._DropLine--bottom_eyz3q_16 {
  bottom: 0;
}
._DropLine--top_eyz3q_12._DropLine--outset_eyz3q_20 {
  top: calc(-1 * var(--_puck-outline-drop-indicator-size));
}
._DropLine--bottom_eyz3q_16._DropLine--outset_eyz3q_20 {
  bottom: calc(-1 * var(--_puck-outline-drop-indicator-size));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/empty-zone-placeholder/styles.module.css/#css-module-data */
._LayerTree-helper_1m7e4_2 {
  color: var(--puck-outline-color-text-helper, var(--puck-color-text-subtle));
  padding-top: var(--puck-space-1);
  padding-bottom: var(--puck-space-1);
  padding-inline-start: var(--_puck-outline-label-indent);
  border: var(--_puck-outline-border-width) solid transparent;
}
._LayerTree-helperRoot_1m7e4_11 {
  padding-inline-start: var(--puck-space-3);
}
._LayerTree-helper_1m7e4_2[data-puck-drop-target] {
  position: relative;
  overflow: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer/styles.module.css/#css-module-data */
._Layer_onfgu_1 {
  position: relative;
  border: var(--_puck-outline-border-width) solid transparent;
  border-radius: var(--_puck-outline-radius);
}
._Layer-inner_onfgu_8 {
  align-items: center;
  border: var(--_puck-outline-border-width) solid transparent;
  border-radius: var(--_puck-outline-radius);
  cursor: pointer;
  display: flex;
  position: relative;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Layer--isSortable_onfgu_18 > ._Layer-inner_onfgu_8 {
  cursor: grab;
}
._Layer-content_onfgu_22 {
  display: flex;
  gap: var(--puck-space-4);
  flex: 1 1 auto;
  min-width: 0;
}
._Layer-clickable_onfgu_29 {
  align-items: center;
  background: none;
  border: 0;
  border-radius: var(--_puck-outline-radius);
  color: inherit;
  cursor: inherit;
  display: flex;
  flex: 1 1 auto;
  font: inherit;
  min-width: 0;
  padding: 0;
}
[data-puck-dnd-disabled] ._Layer-inner_onfgu_8,
[data-puck-dnd-disabled] ._Layer-clickable_onfgu_29 {
  cursor: pointer;
}
._Layer-clickable_onfgu_29:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  position: relative;
  z-index: 1;
}
._Layer-caret_onfgu_57 {
  visibility: hidden;
  display: flex;
  flex-shrink: 0;
}
._Layer-caret_onfgu_57 svg {
  height: var(--_puck-outline-caret-size);
  width: var(--_puck-outline-caret-size);
}
._Layer--containsZone_onfgu_68 > ._Layer-inner_onfgu_8 > ._Layer-content_onfgu_22 {
  font-weight: var(--puck-font-weight-bold);
}
._Layer--containsZone_onfgu_68 > ._Layer-inner_onfgu_8 > ._Layer-caret_onfgu_57 {
  visibility: visible;
}
._Layer-title_onfgu_76 {
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  overflow-x: hidden;
  margin: var(--puck-space-1);
  cursor: pointer;
}
._Layer-name_onfgu_85 {
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
._Layer-icon_onfgu_91 {
  color: var(--puck-outline-color-icon, var(--puck-color-text-subtle));
  margin-top: var(--puck-space-1);
}
._Layer-icon_onfgu_91 svg {
  height: var(--_puck-outline-icon-size);
  width: var(--_puck-outline-icon-size);
}
._Layer-zones_onfgu_101 {
  display: none;
  margin-inline-start: var(--puck-outline-space-indent, var(--puck-space-4));
}
._Layer--isExpanded_onfgu_106 > ._Layer-zones_onfgu_101 {
  display: block;
}
._Layer--isExpanded_onfgu_106 > ._Layer-inner_onfgu_8 > ._Layer-caret_onfgu_57 svg {
  transform: rotate(90deg);
}
@media (hover: hover) and (pointer: fine) {
  ._Layer_onfgu_1:not(._Layer--isSelected_onfgu_115) > ._Layer-inner_onfgu_8:hover {
    --_puck-outline-actions-color-bg: var(--_puck-outline-color-bg-hover);
    border-color: var(--_puck-outline-color-border-hover);
    background: var(--_puck-outline-color-bg-hover);
    transition: none;
  }
}
._Layer--isSelected_onfgu_115 > ._Layer-inner_onfgu_8 {
  border-color: var( --puck-outline-color-border-selected, var(--puck-color-selection-border) );
}
._Layer--isSelected_onfgu_115 > ._Layer-inner_onfgu_8 {
  --_puck-outline-actions-color-bg: var(--_puck-outline-color-bg-selected);
  background: var(--_puck-outline-color-bg-selected);
}
._Layer--isExpandCandidate_onfgu_138 > ._Layer-inner_onfgu_8 {
  border-color: var(--_puck-outline-color-border-hover);
  background: var(--_puck-outline-color-bg-hover);
}
._Layer--isDragSource_onfgu_143 > ._Layer-inner_onfgu_8 {
  color: var(--puck-color-text-muted);
  background: transparent;
}
._Layer--isDragSource_onfgu_143 > ._Layer-zones_onfgu_101 {
  opacity: 0.5;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-actions/styles.module.css/#css-module-data */
._LayerActions_d90t9_2 {
  position: sticky;
  inset-inline-end: calc(var(--puck-space-1) * -1);
  padding-inline: var(--puck-space-1);
  display: flex;
  visibility: hidden;
  flex-shrink: 0;
  color: var(--_puck-outline-color-text);
  background: var(--_puck-outline-actions-color-bg);
  border-top-right-radius: var(--_puck-outline-radius);
  border-bottom-right-radius: var(--_puck-outline-radius);
}
._LayerActions--visible_d90t9_18 {
  visibility: visible;
}
._LayerActions_d90t9_2 svg {
  height: var(--_puck-outline-caret-size);
  width: var(--_puck-outline-caret-size);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-tree-items/styles.module.css/#css-module-data */
._LayerTree_o5tyt_1 {
  color: var(--_puck-outline-color-text);
  font-family: var(--puck-outline-font-family, var(--puck-font-family));
  font-size: var(--puck-outline-font-size, var(--puck-font-size-xxxs));
  margin: 0;
  position: relative;
  list-style: none;
  padding: 0;
}
._LayerTree--nested_o5tyt_12 {
  margin-inline-start: var(--puck-outline-space-indent, var(--puck-space-3));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-tree-zone/styles.module.css/#css-module-data */
._LayerTree-zoneTitle_fvhlh_2 {
  color: var(--_puck-outline-zone-color-text);
  font-size: var( --puck-outline-zone-font-size, calc(var(--puck-font-size-xxxs) * 0.9) );
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  overflow-x: hidden;
  padding-top: var(--puck-space-1);
  padding-bottom: var(--puck-space-1);
  padding-inline-start: var(--_puck-outline-label-indent);
  border: var(--_puck-outline-border-width) solid transparent;
}
._LayerTree-zoneIcon_fvhlh_19 {
  margin-top: var(--puck-space-1);
}
._LayerTree-zoneIcon_fvhlh_19 svg {
  height: var(--_puck-outline-icon-size);
  width: var(--_puck-outline-icon-size);
}
._LayerTree-zoneTitle_fvhlh_2[data-puck-drop-target] {
  color: var(--_puck-outline-color-text-hover);
  position: relative;
  overflow: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/styles.module.css/#css-module-data */
._LayerTreeRoot_1qowl_1 {
  min-width: max-content;
  --_puck-iconbutton-color-bg-hover: transparent;
  --_puck-outline-color-text: var( --puck-outline-color-text, var(--puck-color-text-primary) );
  --_puck-outline-border-width: var( --puck-outline-border-width, var(--puck-border-width-regular) );
  --_puck-outline-radius: var(--puck-outline-radius, var(--puck-radius-m));
  --_puck-outline-caret-size: var( --puck-outline-action-size, var(--puck-icon-size-s) );
  --_puck-outline-icon-size: var( --puck-outline-icon-size, var(--puck-icon-size-xs) );
  --_puck-outline-color-bg-selected: var( --puck-outline-color-bg-selected, var(--puck-color-interactive-subtle) );
  --_puck-outline-color-bg-hover: var( --puck-outline-color-bg-hover, var(--puck-color-interactive-soft) );
  --_puck-outline-color-border-hover: var( --puck-outline-color-border-hover, var(--puck-color-interactive-subtle) );
  --_puck-outline-color-text-hover: var( --puck-outline-color-text-hover, var(--puck-color-interactive) );
  --_puck-outline-color-drop-indicator: var( --puck-outline-color-drop-indicator, var(--puck-color-line-placeholder) );
  --_puck-outline-drop-indicator-size: var(--puck-line-placeholder-width);
  --_puck-outline-zone-color-text: var( --puck-outline-zone-color-text, var(--puck-color-text-muted) );
  --_puck-outline-actions-color-bg: transparent;
  --_puck-outline-caret-slot: calc( var(--_puck-outline-caret-size) + var(--puck-iconbutton-space, var(--puck-space-1)) * 2 );
  --_puck-outline-label-indent: calc( var(--_puck-outline-caret-slot) + var(--puck-space-2) + var(--_puck-outline-border-width) );
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/components/collapse-all/styles.module.css/#css-module-data */
._CollapseAll_1r4cy_1 {
  visibility: hidden;
}
._CollapseAll-icon_1r4cy_5 {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._CollapseAll--visible_1r4cy_10 {
  visibility: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/components/outline-header/styles.module.css/#css-module-data */
._OutlineHeader_ntv8r_1 {
  display: flex;
  align-items: center;
  width: 100%;
  gap: var(--puck-space-2);
  padding-block: var(--puck-space-3);
  padding-inline: var(--puck-space-4);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/styles.module.css/#css-module-data */
._OutlineWrapper_b9ln0_1 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-height: 0;
  min-width: 0;
}
._OutlineWrapper-collapseAll_b9ln0_9 {
  display: flex;
  align-items: center;
  margin-inline-start: auto;
}
._OutlineWrapper-layers_b9ln0_15 {
  flex-grow: 1;
  min-height: 0;
  overflow: auto;
  padding: var(--puck-space-1);
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Layout/styles.module.css/#css-module-data */
._Puck_tzaxg_19 {
  font-family: var(--puck-font-family);
  overflow-x: hidden;
  visibility: visible !important;
}
@media (min-width: 766px) {
  ._Puck_tzaxg_19 {
    overflow-x: auto;
  }
}
._Puck-portal_tzaxg_31 {
  position: relative;
  z-index: 2;
}
._PuckLayout_tzaxg_36 {
  height: 100dvh;
}
._PuckLayout-inner_tzaxg_40 {
  --puck-frame-width: auto;
  --puck-pluginbar-width: min-content;
  --puck-sidebar-width: 0px;
  --puck-sidebar-left-width: var( --puck-user-sidebar-left-width, var(--puck-sidebar-width) );
  --puck-sidebar-right-width: var( --puck-user-sidebar-right-width, var(--puck-sidebar-width) );
  background-color: var(--puck-color-surface-subtle);
  display: grid;
  grid-template-areas: "header" "editor" "left" "right" "sidenav";
  grid-template-columns: var(--puck-frame-width);
  grid-template-rows: min-content auto 0 0 var(--puck-pluginbar-width);
  height: 100%;
  position: relative;
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-exit);
  z-index: 0;
  overflow: hidden;
}
@media (min-width: 638px) {
  ._PuckLayout-inner_tzaxg_40 {
    --puck-pluginbar-width: 68px;
    grid-template-areas: "header header header header" "sidenav left editor right";
    grid-template-columns: var(--puck-pluginbar-width) 0 var(--puck-frame-width) 0;
    grid-template-rows: min-content auto;
  }
  ._Puck--hidePlugins_tzaxg_73 ._PuckLayout-inner_tzaxg_40 {
    --puck-pluginbar-width: 0;
  }
}
._PuckLayout--mounted_tzaxg_78 ._PuckLayout-inner_tzaxg_40 {
  --puck-sidebar-width: 186px;
}
._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto 30% 0 var(--puck-pluginbar-width);
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-entrance);
}
._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto 55% 0 var(--puck-pluginbar-width);
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-entrance);
}
@media (min-width: 638px) {
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) 0;
    grid-template-rows: min-content auto;
  }
}
._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto min-content 0 var(--puck-pluginbar-width);
}
@media (min-width: 638px) {
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) 0;
    grid-template-rows: min-content auto;
  }
}
@media (min-width: 638px) {
  ._PuckLayout--rightSideBarVisible_tzaxg_137 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) 0 var(--puck-frame-width) var(--puck-sidebar-right-width);
  }
}
@media (min-width: 638px) {
  ._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--rightSideBarVisible_tzaxg_137 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) var(--puck-sidebar-right-width);
  }
}
@media (min-width: 458px) {
  ._PuckLayout-mounted_tzaxg_156 ._PuckLayout-inner_tzaxg_40 {
    --puck-frame-width: minmax(266px, auto);
  }
}
@media (min-width: 638px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: minmax(186px, 250px);
  }
}
@media (min-width: 766px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-frame-width: auto;
  }
}
@media (min-width: 990px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 256px;
  }
}
@media (min-width: 1198px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 274px;
  }
}
@media (min-width: 1398px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 290px;
  }
}
@media (min-width: 1598px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 320px;
  }
}
._PuckLayout-nav_tzaxg_197 {
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  background-color: var( --puck-pluginbar-color-bg, var(--puck-color-surface-subtle) );
  grid-area: sidenav;
  overflow: hidden;
  width: 100%;
}
@media (min-width: 638px) {
  ._PuckLayout-nav_tzaxg_197 {
    border-top: 0;
    border-right: var(--puck-border-width-regular) solid var(--puck-color-border);
    box-sizing: border-box;
  }
}
._PuckLayout-header_tzaxg_217 {
  grid-area: header;
}
._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-header_tzaxg_217 {
  overflow: hidden;
}
@media (min-width: 638px) {
  ._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-header_tzaxg_217 {
    overflow: auto;
  }
}
._PuckPluginTab_tzaxg_231 {
  display: none;
  flex-grow: 1;
  max-height: 100%;
}
._PuckPluginTab--visible_tzaxg_237 {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
._PuckPluginTab-body_tzaxg_243 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  max-height: 100%;
  min-height: 0;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/MenuBar/styles.module.css/#css-module-data */
._MenuBar_1hxnj_1 {
  background-color: var(--_puck-menu-bar-color-bg, var(--puck-color-surface));
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  display: none;
  left: 0;
  margin-top: 1px;
  padding: var(--puck-space-2) var(--puck-space-4);
  position: absolute;
  right: 0;
  top: 100%;
  z-index: 2;
}
._MenuBar--menuOpen_1hxnj_14 {
  display: block;
}
@media (min-width: 638px) {
  ._MenuBar_1hxnj_1 {
    border: none;
    display: block;
    margin-top: 0;
    overflow-y: visible;
    padding: 0;
    position: static;
  }
}
._MenuBar-inner_1hxnj_29 {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-2) var(--puck-space-4);
  justify-content: flex-end;
}
@media (min-width: 638px) {
  ._MenuBar-inner_1hxnj_29 {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
  }
}
._MenuBar-history_1hxnj_45 {
  display: flex;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Header/styles.module.css/#css-module-data */
._PuckHeader_c2nei_1 {
  --_puck-menu-bar-color-bg: var( --puck-header-color-bg, var(--puck-color-surface) );
  background: var(--puck-header-color-bg, var(--puck-color-surface));
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-header-color-text, var(--puck-color-text));
  --_puck-heading-color: var(--puck-header-color-text, var(--puck-color-text));
  grid-area: header;
  position: relative;
  max-width: 100vw;
}
@media (min-width: 638px) {
  ._PuckHeader_c2nei_1 {
    padding-left: 67px;
  }
  ._PuckHeader--hidePlugins_c2nei_21 {
    padding-left: 0;
  }
}
._PuckHeader-inner_c2nei_26 {
  align-items: end;
  display: grid;
  gap: var(--puck-space-chrome-gutter);
  grid-template-areas: "left middle right";
  grid-template-columns: 1fr auto 1fr;
  grid-template-rows: auto;
  padding: var(--puck-space-chrome-gutter);
}
@media (min-width: 638px) {
  ._PuckHeader-inner_c2nei_26 {
    border-left: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
  ._PuckHeader--hidePlugins_c2nei_21 ._PuckHeader-inner_c2nei_26 {
    border-left: none;
  }
}
._PuckHeader-toggle_c2nei_46 {
  display: flex;
  margin-inline-start: calc(var(--puck-space-1) * -1);
  padding-top: 2px;
}
._PuckHeader-rightSideBarToggle_c2nei_52,
._PuckHeader-leftSideBarToggle_c2nei_53 {
  display: none;
}
@media (min-width: 638px) {
  ._PuckHeader-rightSideBarToggle_c2nei_52,
  ._PuckHeader-leftSideBarToggle_c2nei_53 {
    display: block;
  }
}
._PuckHeader-title_c2nei_64 {
  align-self: center;
}
._PuckHeader-path_c2nei_68 {
  font-family: var(--puck-font-family-monospaced);
  font-size: var(--puck-font-size-xxs);
  font-weight: normal;
  word-break: break-all;
}
._PuckHeader-tools_c2nei_75 {
  display: flex;
  gap: var(--puck-space-4);
  justify-content: flex-end;
}
._PuckHeader-menuButton_c2nei_81 {
  color: var(--puck-color-text-muted);
  margin-inline-start: calc(var(--puck-space-1) * -1);
}
._PuckHeader--menuOpen_c2nei_86 ._PuckHeader-menuButton_c2nei_81 {
  color: var(--puck-color-text);
}
@media (min-width: 638px) {
  ._PuckHeader-menuButton_c2nei_81 {
    display: none;
  }
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/SidebarSection/styles.module.css/#css-module-data */
._SidebarSection_1uv88_1 {
  display: flex;
  position: relative;
  flex-direction: column;
  color: var(--puck-color-text);
}
._SidebarSection_1uv88_1:last-of-type {
  flex-grow: 1;
}
._SidebarSection-title_1uv88_12 {
  background: var(--_puck-sidebar-section-color-bg, var(--puck-color-surface));
  padding: var(--puck-space-4);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  overflow-x: auto;
}
._SidebarSection--noBorderTop_1uv88_20 > ._SidebarSection-title_1uv88_12 {
  border-top: 0px;
}
._SidebarSection-content_1uv88_24:last-child {
  padding-bottom: var(--puck-space-1);
}
._SidebarSection_1uv88_1:last-of-type ._SidebarSection-content_1uv88_24 {
  border-bottom: none;
  flex-grow: 1;
}
._SidebarSection-breadcrumbLabel_1uv88_33 {
  background: none;
  border: 0;
  border-radius: var(--puck-radius-xs);
  color: var(--puck-color-interactive);
  cursor: pointer;
  font: inherit;
  flex-shrink: 0;
  padding: 0;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._SidebarSection-breadcrumbLabel_1uv88_33:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._SidebarSection-breadcrumbLabel_1uv88_33:hover {
    color: var(--puck-color-interactive-hover);
    transition: none;
  }
}
._SidebarSection-breadcrumbLabel_1uv88_33:active {
  color: var(--puck-color-interactive-active);
  transition: none;
}
._SidebarSection-breadcrumbs_1uv88_62 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._SidebarSection-breadcrumb_1uv88_33 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._SidebarSection-heading_1uv88_74 {
  padding-inline-end: var(--puck-space-4);
}
._SidebarSection-loadingOverlay_1uv88_78 {
  background: var(--puck-color-surface);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
  top: 0;
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Breadcrumbs/styles.module.css/#css-module-data */
._Breadcrumbs_8c6w5_1 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7 {
  background: none;
  border: 0;
  border-radius: var(--puck-radius-xs);
  color: var(--puck-color-interactive);
  cursor: pointer;
  font: inherit;
  flex-shrink: 0;
  padding: 0;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Breadcrumbs-breadcrumbLabel_8c6w5_7:hover {
    color: var(--puck-color-interactive-hover);
    transition: none;
  }
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7:active {
  color: var(--puck-color-interactive-active);
  transition: none;
}
._Breadcrumbs-breadcrumb_8c6w5_7 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ViewportControls/styles.module.css/#css-module-data */
._ViewportControls_v26yb_1 {
  position: relative;
}
._ViewportControls--fullScreen_v26yb_5 {
  border-radius: 32px;
  display: flex;
  position: absolute;
  bottom: var(--puck-space-3);
  right: var(--puck-space-3);
  overflow: hidden;
}
._ViewportControls-toggleButton_v26yb_14 {
  display: none;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-toggleButton_v26yb_14 {
  align-items: center;
  background-color: var(--puck-color-surface-inverse);
  border: var(--puck-border-width-regular) solid var(--puck-color-border-inverse);
  border-radius: var(--puck-radius-pill);
  cursor: pointer;
  color: var(--puck-color-text-inverse);
  display: flex;
  justify-content: center;
  width: 42px;
  height: 42px;
  z-index: 1;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-toggleButton_v26yb_14:hover {
  color: var(--puck-color-interactive-inverse-hover);
  border: var(--puck-border-width-regular) solid var(--puck-color-interactive-inverse-hover);
}
._ViewportControls-actions_v26yb_39 {
  display: flex;
}
._ViewportControls-actionsInner_v26yb_43 {
  display: flex;
  box-sizing: border-box;
  justify-content: center;
  margin-left: auto;
  margin-right: auto;
  z-index: 0;
  overflow: hidden;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-actionsInner_v26yb_43 {
  background: var(--puck-color-surface-muted);
  border: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-radius: var(--puck-radius-pill);
  margin-left: none;
  margin-right: none;
  padding-right: 42px;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-actionsInner_v26yb_43 {
  transform: translateX(100%);
  transition: transform var(--puck-duration-medium) var(--puck-ease-emphasized);
}
._ViewportControls--fullScreen_v26yb_5._ViewportControls--isExpanded_v26yb_67 ._ViewportControls-actionsInner_v26yb_43 {
  transform: translateX(42px);
}
._ViewportControls-divider_v26yb_72 {
  border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  margin-bottom: var(--puck-space-2);
  margin-top: var(--puck-space-2);
}
._ViewportControls-zoomSelect_v26yb_79 {
  appearance: none;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='%23c3c3c3'><polygon points='0,0 100,0 50,50'/></svg>") no-repeat;
  background-size: 10px;
  color: currentColor;
  background-position: calc(100% - 12px) calc(50% + 3px);
  background-repeat: no-repeat;
  border: 0;
  font-size: var(--puck-font-size-xxxs);
  padding: 0;
  padding-left: var(--puck-space-2);
  width: 96px;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-zoom_v26yb_79 {
  display: none;
}
@media (min-width: 638px) {
  ._ViewportControls-zoom_v26yb_79,
  ._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-zoom_v26yb_79 {
    display: flex;
    justify-content: center;
  }
}
._ViewportControls-zoomSelect_v26yb_79:dir(rtl) {
  background-position: 12px calc(50% + 3px);
}
._ViewportButton-inner_v26yb_110 {
  align-items: center;
  display: flex;
  justify-content: center;
  height: 32px;
  width: 32px;
}
._ViewportButton--isActive_v26yb_118 ._ViewportButton-inner_v26yb_110 {
  color: var(--puck-color-interactive);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Canvas/styles.module.css/#css-module-data */
._PuckCanvas_zw9iy_1 {
  color: var(--puck-canvas-color-text, var(--puck-color-text));
  background: var(--puck-canvas-color-bg, var(--puck-color-surface-muted));
  display: flex;
  grid-area: editor;
  flex-direction: column;
  padding: var(--puck-space-chrome-gutter);
  position: relative;
  overflow: auto;
}
@media (min-width: 1198px) {
  ._PuckCanvas_zw9iy_1 {
    padding: calc(var(--puck-space-chrome-gutter) * 1.5);
    padding-top: calc(var(--puck-space-chrome-gutter) * 0.5);
  }
  ._PuckCanvas_zw9iy_1:not(._PuckCanvas_zw9iy_1:has(._PuckCanvas-controls_zw9iy_18)) {
    padding-top: calc(var(--puck-space-chrome-gutter) * 1.5);
  }
}
._PuckCanvas--fullScreen_zw9iy_23 {
  padding: 0;
  overflow: hidden;
}
@media (min-width: 1198px) {
  ._PuckCanvas--fullScreen_zw9iy_23 {
    padding: 0;
  }
}
._PuckCanvas-inner_zw9iy_34 {
  display: flex;
  height: 100%;
  justify-content: center;
  min-width: 288px;
  position: relative;
  width: 100%;
}
._PuckCanvas-root_zw9iy_43 {
  background: var(--puck-canvas-preview-color-bg, var(--puck-color-surface));
  outline: var(--puck-border-width-regular) solid var(--puck-color-border);
  box-sizing: content-box;
  min-width: 321px;
  position: absolute;
  pointer-events: none;
  transform-origin: top;
  top: 0;
  bottom: 0;
  opacity: 0;
}
@media (min-width: 1198px) {
  ._PuckCanvas-root_zw9iy_43 {
    min-width: unset;
  }
}
@media (prefers-reduced-motion: reduce) {
  ._PuckCanvas-root_zw9iy_43 {
    transition: none !important;
  }
}
._PuckCanvas--ready_zw9iy_68 ._PuckCanvas-root_zw9iy_43 {
  pointer-events: unset;
  opacity: 1;
}
._PuckCanvas-loader_zw9iy_73 {
  align-items: center;
  color: var(--puck-color-text-subtle);
  display: flex;
  height: 100%;
  justify-content: center;
  transition: opacity var(--puck-duration-slow) var(--puck-ease-entrance);
  opacity: 0;
  pointer-events: none;
}
._PuckCanvas--showLoader_zw9iy_84 ._PuckCanvas-loader_zw9iy_73 {
  opacity: 1;
}
._PuckCanvas--showLoader_zw9iy_84._PuckCanvas--ready_zw9iy_68 ._PuckCanvas-loader_zw9iy_73 {
  opacity: 0;
  height: 0;
  transition: none;
}
._PuckCanvas-controls_zw9iy_18 {
  padding-bottom: calc(var(--puck-space-chrome-gutter) * 0.5);
}
._PuckCanvas--fullScreen_zw9iy_23 ._PuckCanvas-controls_zw9iy_18 {
  padding-bottom: 0;
  z-index: 1;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/ResizeHandle/styles.module.css/#css-module-data */
@media (min-width: 766px) {
  ._ResizeHandle_144bf_2 {
    position: absolute;
    width: 5px;
    height: 100%;
    cursor: col-resize;
    z-index: 10;
    background: transparent;
    top: 0;
  }
  ._ResizeHandle_144bf_2:hover {
    background: rgba(0, 0, 0, 0.1);
  }
  ._ResizeHandle--left_144bf_16 {
    right: -3px;
  }
  ._ResizeHandle--right_144bf_20 {
    left: -3px;
  }
}

/* components/Puck/components/ResizeHandle/styles.css */
[data-resize-overlay] {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  cursor: col-resize;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Sidebar/styles.module.css/#css-module-data */
._Sidebar_16oed_1 {
  border-block-start: var(--puck-border-width-regular) solid var(--puck-color-border);
  position: relative;
  display: none;
  flex-direction: column;
  overflow-y: auto;
}
._Sidebar--isVisible_16oed_10 {
  display: flex;
}
._Sidebar--left_16oed_14 {
  --_puck-sidebar-section-color-bg: var( --puck-sidebar-left-color-bg, var(--puck-color-surface) );
  background: var( --puck-sidebar-left-color-bg, var(--puck-color-surface-subtle) );
  grid-area: left;
}
@media (min-width: 766px) {
  ._Sidebar--left_16oed_14 {
    border-block-start: 0;
    border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
}
._Sidebar--right_16oed_34 {
  --_puck-sidebar-section-color-bg: var( --puck-sidebar-right-color-bg, var(--puck-color-surface) );
  background: var(--puck-sidebar-right-color-bg, var(--puck-color-surface));
  grid-area: right;
}
@media (min-width: 766px) {
  ._Sidebar--right_16oed_34 {
    border-block-start: 0;
    border-inline-start: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
}
._Sidebar-resizeHandle_16oed_51 {
  position: absolute;
  height: 100%;
}
._Sidebar--left_16oed_14 + ._Sidebar-resizeHandle_16oed_51 {
  grid-area: left;
  justify-self: end;
}
._Sidebar--right_16oed_34 + ._Sidebar-resizeHandle_16oed_51 {
  grid-area: right;
  justify-self: start;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Nav/styles.module.css/#css-module-data */
._Nav_vll2r_1 {
  display: flex;
}
._Nav-list_vll2r_5 {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  overflow-x: auto;
  gap: var(--puck-space-2);
}
@media (min-width: 638px) {
  ._Nav-list_vll2r_5 {
    padding-top: 32px;
    flex-direction: column;
    gap: var(--puck-space-4);
    width: 100%;
  }
}
._Nav-mobileActions_vll2r_23 {
  align-items: center;
  display: flex;
  justify-content: center;
  margin-inline-start: auto;
  padding: var(--puck-space-1) var(--puck-space-4);
  border-inline-start: var(--puck-border-width-regular) solid var(--puck-color-border);
}
@media (min-width: 638px) {
  ._Nav-mobileActions_vll2r_23 {
    display: none;
  }
}
._NavItem-link_vll2r_39 {
  text-align: center;
  align-items: center;
  color: var(--puck-pluginbar-color-text, var(--puck-color-text-secondary));
  display: flex;
  gap: var(--puck-space-2);
  text-decoration: none;
  cursor: pointer;
  border-radius: var(--puck-radius-m);
  padding: var(--puck-space-2) var(--puck-space-1);
  width: 64px;
  box-sizing: border-box;
}
@media (min-width: 638px) {
  ._NavItem-link_vll2r_39 {
    width: auto;
  }
}
._NavItem_vll2r_39:first-of-type {
  padding-left: var(--puck-space-4);
}
._NavItem_vll2r_39:last-of-type {
  padding-right: var(--puck-space-4);
}
@media (min-width: 638px) {
  ._NavItem_vll2r_39:first-of-type,
  ._NavItem_vll2r_39:last-of-type {
    padding: 0;
  }
}
._NavItem-link_vll2r_39 {
  border-top: var(--puck-border-width-strong) solid transparent;
  border-bottom: var(--puck-border-width-strong) solid transparent;
  border-radius: var(--puck-radius-none);
  flex-direction: column;
  font-size: var(--puck-pluginbar-font-size, var(--puck-font-size-xxxs));
}
@media (min-width: 638px) {
  ._NavItem-link_vll2r_39 {
    border: 0;
    border-left: var(--puck-border-width-strong) solid transparent;
    border-right: var(--puck-border-width-strong) solid transparent;
  }
}
._NavItem-linkIcon_vll2r_90 {
  height: 2em;
  width: 2em;
}
._NavItem-linkIcon_vll2r_90 svg {
  height: 100%;
  width: 100%;
}
._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
  background-color: var(--puck-color-interactive-subtle);
  color: var( --puck-pluginbar-color-text-selected, var(--puck-color-interactive) );
  font-weight: var(--puck-font-weight-semibold);
}
._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
  background-color: transparent;
  border-top-color: var(--puck-color-interactive);
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  font-weight: var(--puck-font-weight-semibold);
}
@media (min-width: 638px) {
  ._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
    border-top-color: transparent;
    border-right-color: var( --puck-pluginbar-color-text-selected, var(--puck-color-interactive) );
  }
}
._NavItem_vll2r_39:not(._NavItem--active_vll2r_100) > ._NavItem-link_vll2r_39:hover {
  background-color: var( --puck-pluginbar-color-bg-hover, var(--puck-color-interactive-soft) );
  color: var(--puck-pluginbar-color-text-hover, var(--puck-color-interactive));
}
@media (min-width: 638px) {
  ._NavItem--mobileOnly_vll2r_136 {
    display: none;
  }
}
._NavItem--desktopOnly_vll2r_141 {
  display: none;
}
@media (min-width: 638px) {
  ._NavItem--desktopOnly_vll2r_141 {
    display: block;
  }
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/blocks/styles.module.css/#css-module-data */
._BlocksPlugin_9af19_1 {
  padding: var(--puck-drawer-space, var(--puck-space-4));
  height: 100%;
  overflow-y: auto;
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/outline/styles.module.css/#css-module-data */
._OutlinePlugin_1ylsc_1 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-height: 0;
  min-width: 0;
  position: relative;
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/fields/styles.module.css/#css-module-data */
._FieldsPlugin_18cj3_1 {
  background: var(--puck-color-surface);
  height: 100%;
  overflow-y: auto;
}
._FieldsPlugin-header_18cj3_7 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  font-weight: var(--puck-font-weight-semibold);
  padding-bottom: var(--puck-space-2);
  padding-left: var(--puck-space-4);
  padding-right: var(--puck-space-4);
  padding-top: var(--puck-space-2);
}
@media (min-width: 638px) {
  ._FieldsPlugin-header_18cj3_7 {
    padding: var(--puck-space-4);
  }
}`,Iy=`/* styles/color.css */
@layer puck-tokens {
  :root {
    --puck-color-rose-01: #4a001c;
    --puck-color-rose-02: #670833;
    --puck-color-rose-03: #87114c;
    --puck-color-rose-04: #a81a66;
    --puck-color-rose-05: #bc5089;
    --puck-color-rose-06: #cc7ca5;
    --puck-color-rose-07: #d89aba;
    --puck-color-rose-08: #e3b8cf;
    --puck-color-rose-09: #efd6e3;
    --puck-color-rose-10: #f6eaf1;
    --puck-color-rose-11: #faf4f8;
    --puck-color-rose-12: #fef8fc;
    --puck-color-azure-01: #00175d;
    --puck-color-azure-02: #002c77;
    --puck-color-azure-03: #014292;
    --puck-color-azure-04: #0158ad;
    --puck-color-azure-05: #3479be;
    --puck-color-azure-06: #6499cf;
    --puck-color-azure-07: #88b0da;
    --puck-color-azure-08: #abc7e5;
    --puck-color-azure-09: #cfdff0;
    --puck-color-azure-10: #e7eef7;
    --puck-color-azure-11: #f3f6fb;
    --puck-color-azure-12: #f7faff;
    --puck-color-green-01: #002000;
    --puck-color-green-02: #043604;
    --puck-color-green-03: #084e08;
    --puck-color-green-04: #0c680c;
    --puck-color-green-05: #1d882f;
    --puck-color-green-06: #2faa53;
    --puck-color-green-07: #56c16f;
    --puck-color-green-08: #7dd78b;
    --puck-color-green-09: #b8e8bf;
    --puck-color-green-10: #ddf3e0;
    --puck-color-green-11: #eff8f0;
    --puck-color-green-12: #f3fcf4;
    --puck-color-yellow-01: #211000;
    --puck-color-yellow-02: #362700;
    --puck-color-yellow-03: #4c4000;
    --puck-color-yellow-04: #645a00;
    --puck-color-yellow-05: #877614;
    --puck-color-yellow-06: #ab9429;
    --puck-color-yellow-07: #bfac4e;
    --puck-color-yellow-08: #d4c474;
    --puck-color-yellow-09: #e6deb1;
    --puck-color-yellow-10: #f3efd9;
    --puck-color-yellow-11: #f9f7ed;
    --puck-color-yellow-12: #fcfaf0;
    --puck-color-red-01: #4c0000;
    --puck-color-red-02: #6a0a10;
    --puck-color-red-03: #8a1422;
    --puck-color-red-04: #ac1f35;
    --puck-color-red-05: #bf5366;
    --puck-color-red-06: #ce7e8e;
    --puck-color-red-07: #d99ca8;
    --puck-color-red-08: #e4b9c2;
    --puck-color-red-09: #efd7db;
    --puck-color-red-10: #f6eaec;
    --puck-color-red-11: #faf4f5;
    --puck-color-red-12: #fff9fa;
    --puck-color-grey-01: #181818;
    --puck-color-grey-02: #292929;
    --puck-color-grey-03: #404040;
    --puck-color-grey-04: #5a5a5a;
    --puck-color-grey-05: #767676;
    --puck-color-grey-06: #949494;
    --puck-color-grey-07: #ababab;
    --puck-color-grey-08: #c3c3c3;
    --puck-color-grey-09: #dcdcdc;
    --puck-color-grey-10: #efefef;
    --puck-color-grey-11: #f5f5f5;
    --puck-color-grey-12: #fafafa;
    --puck-color-black: #000000;
    --puck-color-white: #ffffff;
  }
}

/* styles/tokens.css */
@layer puck-tokens {
  :root {
    --puck-color-surface: var(--puck-color-white);
    --puck-color-surface-muted: var(--puck-color-grey-11);
    --puck-color-surface-subtle: var(--puck-color-grey-12);
    --puck-color-surface-inverse: var(--puck-color-grey-01);
    --puck-color-border: var(--puck-color-grey-09);
    --puck-color-border-hover: var(--puck-color-grey-05);
    --puck-color-border-muted: var(--puck-color-grey-10);
    --puck-color-border-inverse: var(--puck-color-grey-05);
    --puck-color-text: var(--puck-color-black);
    --puck-color-text-secondary: var(--puck-color-grey-04);
    --puck-color-text-muted: var(--puck-color-grey-05);
    --puck-color-text-subtle: var(--puck-color-grey-07);
    --puck-color-text-inverse: var(--puck-color-white);
    --puck-opacity-text-inverse: 0.75;
    --puck-color-interactive: var(--puck-color-azure-04);
    --puck-color-interactive-hover: var(--puck-color-azure-03);
    --puck-color-interactive-active: var(--puck-color-azure-02);
    --puck-color-interactive-subtle: var(--puck-color-azure-10);
    --puck-color-interactive-soft: var(--puck-color-azure-11);
    --puck-color-interactive-soft-hover: var(--puck-color-azure-12);
    --puck-color-interactive-neutral-hover: var(--puck-color-grey-10);
    --puck-color-interactive-inverse-hover: var(--puck-color-azure-06);
    --puck-color-interactive-inverse-active: var(--puck-color-azure-07);
    --puck-color-focus-ring: var(--puck-color-azure-05);
    --puck-color-selection-bg: color-mix( in srgb, var(--puck-color-azure-09) 30%, transparent );
    --puck-color-selection-border: var(--puck-color-azure-08);
    --puck-color-line-placeholder: var(--puck-color-azure-06);
    --puck-color-highlight: var(--puck-color-rose-07);
    --puck-color-bg-disabled: var(--puck-color-grey-07);
    --puck-color-text-disabled: var(--puck-color-grey-03);
    --puck-color-overlay-backdrop: color-mix( in srgb, var(--puck-color-black) 75%, transparent );
    --puck-space-1: 4px;
    --puck-space-2: 8px;
    --puck-space-3: 12px;
    --puck-space-4: 16px;
    --puck-space-5: 24px;
    --puck-space-chrome-gutter: var(--puck-space-4);
    --puck-radius-none: 0;
    --puck-radius-xs: 2px;
    --puck-radius-s: 3px;
    --puck-radius-m: 4px;
    --puck-radius-l: 8px;
    --puck-radius-pill: 30px;
    --puck-radius-round: 100%;
    --puck-border-width-hairline: 0.5px;
    --puck-border-width-regular: 1px;
    --puck-border-width-focus: 2px;
    --puck-border-width-strong: 4px;
    --puck-duration-fast: 50ms;
    --puck-duration-medium: 150ms;
    --puck-duration-slow: 250ms;
    --puck-ease-exit: ease-in;
    --puck-ease-emphasized: ease-in-out;
    --puck-ease-entrance: ease-out;
    --puck-font-weight-regular: 400;
    --puck-font-weight-medium: 500;
    --puck-font-weight-semibold: 600;
    --puck-font-weight-bold: 700;
    --puck-font-weight-heavy: 800;
    --puck-letter-spacing-ui: 0.05ch;
    --puck-letter-spacing-heading: 0.08ch;
    --puck-icon-size-xs: 14px;
    --puck-icon-size-s: 16px;
    --puck-icon-size-m: 18px;
    --puck-icon-size-l: 24px;
    --puck-space-m-unitless: 24;
    --puck-user-sidebar-left-width: var(--puck-sidebar-width);
    --puck-user-sidebar-right-width: var(--puck-sidebar-width);
    --puck-slot-min-empty-height: 128px;
    --puck-line-placeholder-width: 2px;
  }
}

/* styles/typography.css */
@layer puck-tokens {
  :root {
    --puck-font-size-scale-base-unitless: 12;
    --puck-font-size-xxxs-unitless: 12;
    --puck-font-size-xxs-unitless: 14;
    --puck-font-size-xs-unitless: 16;
    --puck-font-size-s-unitless: 18;
    --puck-font-size-m-unitless: 21;
    --puck-font-size-l-unitless: 24;
    --puck-font-size-xl-unitless: 28;
    --puck-font-size-xxl-unitless: 36;
    --puck-font-size-xxxl-unitless: 48;
    --puck-font-size-xxxxl-unitless: 56;
    --puck-font-size-xxxs: calc( 1rem * var(--puck-font-size-xxxs-unitless) / 16 );
    --puck-font-size-xxs: calc(1rem * var(--puck-font-size-xxs-unitless) / 16);
    --puck-font-size-xs: calc(1rem * var(--puck-font-size-xs-unitless) / 16);
    --puck-font-size-s: calc(1rem * var(--puck-font-size-s-unitless) / 16);
    --puck-font-size-m: calc(1rem * var(--puck-font-size-m-unitless) / 16);
    --puck-font-size-l: calc(1rem * var(--puck-font-size-l-unitless) / 16);
    --puck-font-size-xl: calc(1rem * var(--puck-font-size-xl-unitless) / 16);
    --puck-font-size-xxl: calc(1rem * var(--puck-font-size-xxl-unitless) / 16);
    --puck-font-size-xxxl: calc( 1rem * var(--puck-font-size-xxxl-unitless) / 16 );
    --puck-font-size-xxxxl: calc( 1rem * var(--puck-font-size-xxxxl-unitless) / 16 );
    --puck-font-size-base: var(--puck-font-size-xs);
    --puck-line-height-reset: 1;
    --puck-line-height-xs: calc( var(--puck-space-m-unitless) / var(--puck-font-size-m-unitless) );
    --puck-line-height-s: calc( var(--puck-space-m-unitless) / var(--puck-font-size-s-unitless) );
    --puck-line-height-m: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xs-unitless) );
    --puck-line-height-l: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xxs-unitless) );
    --puck-line-height-xl: calc( var(--puck-space-m-unitless) / var(--puck-font-size-scale-base-unitless) );
    --puck-line-height-base: var(--puck-line-height-m);
    --puck-fallback-font-stack:
      -apple-system,
      BlinkMacSystemFont,
      Segoe UI,
      Helvetica Neue,
      sans-serif,
      Apple Color Emoji,
      Segoe UI Emoji,
      Segoe UI Symbol;
    --puck-font-family: Inter, var(--puck-fallback-font-stack);
    --puck-font-family-monospaced:
      ui-monospace,
      "Cascadia Code",
      "Source Code Pro",
      Menlo,
      Consolas,
      "DejaVu Sans Mono",
      monospace;
  }
  @supports (font-variation-settings: normal) {
    :root {
      --puck-font-family: InterVariable, var(--puck-fallback-font-stack);
    }
  }
}

/* bundle/core.css */
:root {
  --_puck-styles-loaded: "true";
}
#frame-root {
  height: 1px;
  min-height: 100vh;
}
[data-puck-entry] {
  position: relative;
  z-index: 0;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ActionBar/styles.module.css/#css-module-data */
._ActionBar_5vdfr_1 {
  align-items: center;
  cursor: default;
  display: flex;
  width: auto;
  padding-top: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-bottom: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-inline-start: var(--puck-actionbar-space-x, 0);
  padding-inline-end: var(--puck-actionbar-space-x, 0);
  border-radius: var(--puck-actionbar-radius, var(--puck-radius-l));
  background: var(--puck-actionbar-color-bg, var(--puck-color-surface-inverse));
  color: var(--puck-color-text-inverse);
  font-family: var(--puck-font-family);
  min-height: 26px;
}
._ActionBar-label_5vdfr_17 {
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  font-size: var(--puck-actionbar-font-size, var(--puck-font-size-xxxs));
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  font-weight: var(--puck-font-weight-medium);
  padding-inline-start: var(--puck-space-2);
  padding-inline-end: var(--puck-space-2);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  text-overflow: ellipsis;
  white-space: nowrap;
}
._ActionBarAction_5vdfr_30 + ._ActionBar-label_5vdfr_17 {
  padding-inline-start: 0;
}
._ActionBar-label_5vdfr_17 + ._ActionBarAction_5vdfr_30 {
  margin-inline-start: calc(var(--puck-space-1) * -1);
}
._ActionBar-group_5vdfr_38 {
  align-items: center;
  border-inline-start: var(--puck-border-width-hairline) solid var(--puck-actionbar-color-separator, var(--puck-color-border-inverse));
  display: flex;
  height: 100%;
  padding-inline-start: var(--puck-space-1);
  padding-inline-end: var(--puck-space-1);
}
._ActionBar-group_5vdfr_38:first-of-type {
  border-inline-start: 0;
}
._ActionBar-group_5vdfr_38:empty {
  display: none;
}
._ActionBarAction_5vdfr_30 {
  background: transparent;
  border: none;
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  cursor: pointer;
  padding: var(--puck-actionbar-action-space, 6px);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  transition: color var(--puck-duration-fast) var(--puck-ease-exit), opacity var(--puck-duration-fast) var(--puck-ease-exit);
}
._ActionBarAction--disabled_5vdfr_74 {
  cursor: auto;
  color: var( --puck-actionbar-color-action-disabled, var(--puck-color-text-inverse) );
  opacity: var(--puck-actionbar-opacity-action-disabled, 0.54);
}
._ActionBarAction_5vdfr_30 svg {
  max-width: none !important;
}
._ActionBarAction_5vdfr_30:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._ActionBarAction_5vdfr_30:hover:not(._ActionBarAction--disabled_5vdfr_74) {
    color: var( --puck-actionbar-color-action-hover, var(--puck-color-interactive-inverse-hover) );
    opacity: 1;
    transition: none;
  }
}
._ActionBarAction_5vdfr_30:active:not(._ActionBarAction--disabled_5vdfr_74),
._ActionBarAction--active_5vdfr_104 {
  color: var( --puck-actionbar-color-action-active, var(--puck-color-interactive-inverse-active) );
  opacity: 1;
  transition: none;
}
._ActionBar-group_5vdfr_38 * {
  margin: 0;
}
._ActionBar-separator_5vdfr_117 {
  background: var( --puck-actionbar-color-separator, var(--puck-color-border-inverse) );
  margin-inline: var(--puck-space-1);
  width: var( --puck-border-width-hairline );
  height: 100%;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DraggableComponent/styles.module.css/#css-module-data */
._DraggableComponent_1627v_1 {
  position: absolute;
  pointer-events: none;
}
._DraggableComponent-overlayWrapper_1627v_6 {
  height: 100%;
  width: 100%;
  top: 0;
  position: absolute;
  pointer-events: none;
  box-sizing: border-box;
  z-index: 1;
}
._DraggableComponent-overlay_1627v_6 {
  cursor: pointer;
  height: 100%;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DraggableComponent_1627v_1:focus-visible > ._DraggableComponent-overlayWrapper_1627v_6 {
  outline: var(--puck-border-width-regular) solid var(--puck-color-focus-ring);
}
._DraggableComponent-loadingOverlay_1627v_38 {
  background: var(--puck-color-surface);
  color: var(--puck-color-text);
  border-radius: var(--puck-radius-m);
  display: flex;
  padding: var(--puck-space-2);
  top: var(--puck-space-2);
  right: var(--puck-space-2);
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
  z-index: 1;
}
._DraggableComponent--hover_1627v_54 > ._DraggableComponent-overlayWrapper_1627v_6 > ._DraggableComponent-overlay_1627v_6 {
  background: var( --puck-slot-component-color-overlay, var(--puck-color-selection-bg) );
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
}
._DraggableComponent--isSelected_1627v_72 > ._DraggableComponent-overlayWrapper_1627v_6 > ._DraggableComponent-overlay_1627v_6 {
  outline-color: var( --puck-slot-component-color-border-selected, var(--puck-color-selection-border) );
}
._DraggableComponent_1627v_1:has(._DraggableComponent--hover_1627v_54 > ._DraggableComponent-overlayWrapper_1627v_6) > ._DraggableComponent-overlayWrapper_1627v_6 {
  display: none;
}
._DraggableComponent-actionsOverlay_1627v_89 {
  position: sticky;
  opacity: 0;
  pointer-events: none;
  z-index: 2;
}
._DraggableComponent--isSelected_1627v_72 ._DraggableComponent-actionsOverlay_1627v_89 {
  opacity: 1;
  pointer-events: auto;
}
._DraggableComponent-actions_1627v_89 {
  position: absolute;
  width: auto;
  cursor: grab;
  display: flex;
  box-sizing: border-box;
  transform-origin: right top;
  min-height: 36px;
}
._DraggableComponent-actionsAction_1627v_111 {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Drawer/styles.module.css/#css-module-data */
._Drawer_1n90m_1 {
  display: flex;
  flex-direction: column;
  font-family: var(--puck-font-family);
  gap: var(--puck-space-3);
}
._Drawer-draggable_1n90m_8 {
  position: relative;
}
._Drawer-draggableBg_1n90m_12 {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
  z-index: -1;
}
._DrawerItem-draggable_1n90m_22 {
  background: var(--puck-drawer-item-color-bg, var(--puck-color-surface));
  color: var(--puck-drawer-item-color-text, var(--puck-color-text));
  cursor: grab;
  padding: var(--puck-drawer-item-space, var(--puck-space-3));
  display: flex;
  border: var(--puck-drawer-item-border-width, var(--puck-border-width-regular)) var(--puck-drawer-item-color-border, var(--puck-color-border)) solid;
  border-radius: var(--puck-drawer-item-radius, var(--puck-radius-m));
  font-size: var(--puck-drawer-item-font-size, var(--puck-font-size-xxs));
  justify-content: space-between;
  align-items: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._DrawerItem--disabled_1n90m_38 ._DrawerItem-draggable_1n90m_22 {
  background: var(--puck-color-surface-muted);
  color: var(--puck-color-text-muted);
  cursor: not-allowed;
}
._DrawerItem_1n90m_22:focus-visible {
  outline: 0;
}
._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:focus-visible ._DrawerItem-draggable_1n90m_22 {
  border-radius: var(--puck-radius-m);
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:not(._DrawerItem--disabled_1n90m_38) ._DrawerItem-draggable_1n90m_22:hover {
    background-color: var( --puck-drawer-item-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-drawer-item-color-text-hover, var(--puck-color-interactive) );
    transition: none;
  }
}
._DrawerItem-name_1n90m_72 {
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DropZone/styles.module.css/#css-module-data */
._DropZone_wc2ks_1 {
  position: relative;
  height: 100%;
  min-height: var(--puck-slot-min-empty-height);
  outline-offset: calc(var(--puck-slot-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DropZone--hasChildren_wc2ks_11 {
  min-height: 0;
}
._DropZone_wc2ks_1:empty {
  min-height: var(--puck-slot-min-empty-height);
}
[data-puck-entry]:not([data-puck-dragging]) ._DropZone_wc2ks_1 {
  transition: min-height var(--puck-duration-medium) var(--puck-ease-exit);
}
._DropZone--isAreaSelected_wc2ks_24,
._DropZone--hoveringOverArea_wc2ks_25:not(._DropZone--isRootZone_wc2ks_25) {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1:empty {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone-item_wc2ks_39 {
  position: relative;
}
._DropZone-linePlaceholder_wc2ks_43 {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-line-placeholder) );
  border-radius: calc(var(--puck-line-placeholder-width, 2px) / 2);
  pointer-events: none;
  position: absolute;
  z-index: 1;
}
._DropZone-hitbox_wc2ks_55 {
  position: absolute;
  bottom: calc(var(--puck-space-3) * -1);
  height: var(--puck-space-5);
  width: 100%;
  z-index: 1;
}
[data-puck-dragging] ._DropZone--isEnabled_wc2ks_63 {
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1 > *:not([data-puck-component]):not([data-puck-line-placeholder]) {
  opacity: 0;
}
body:has(._DropZone--isAnimating_wc2ks_74:empty) [data-puck-overlay] {
  opacity: 0 !important;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/InlineTextField/styles.module.css/#css-module-data */
._InlineTextField_104qp_1 {
  cursor: text;
  display: inline-block;
  white-space: pre-wrap;
  text-decoration: inherit;
}
[data-dnd-dragging] ._InlineTextField_104qp_1 {
  cursor: none;
  caret-color: transparent;
}
[data-dnd-dragging] ._InlineTextField_104qp_1::selection {
  display: none;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Loader/styles.module.css/#css-module-data */
@keyframes _loader-animation_1w5zn_1 {
  0% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(180deg) scale(0.8);
  }
  100% {
    transform: rotate(360deg) scale(1);
  }
}
._Loader_1w5zn_13 {
  background: transparent;
  border-radius: var(--puck-radius-round);
  border: var(--puck-border-width-focus) solid currentColor;
  border-bottom-color: transparent;
  display: inline-block;
  animation: _loader-animation_1w5zn_1 1s 0s infinite linear;
  animation-fill-mode: both;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/styles.module.css/#css-module-data */
._RichTextMenu_1ve2j_1 {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
}
._RichTextMenu--form_1ve2j_7 {
  border-top-left-radius: var(--puck-field-radius, var(--puck-radius-m));
  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  padding: var(--puck-field-richtext-menu-space-y, 6px) var(--puck-field-richtext-menu-space-x, 6px);
  background-color: var( --puck-field-richtext-menu-color-bg, var(--puck-color-surface-subtle) );
  position: relative;
  scrollbar-width: none;
  overflow-x: auto;
}
._RichTextMenu-group_1ve2j_21 {
  display: flex;
  align-items: space-between;
  flex-direction: row;
  flex-wrap: nowrap;
  padding-inline: 6px;
  gap: 2px;
  position: relative;
}
._RichTextMenu-group_1ve2j_21:first-of-type {
  padding-left: 0;
}
._RichTextMenu-group_1ve2j_21:last-of-type {
  padding-right: 0;
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 {
  color: var(--puck-color-text-inverse);
  gap: 0px;
  flex-wrap: nowrap;
}
._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-regular) solid var( --puck-field-richtext-menu-color-separator, var(--puck-color-border-muted) );
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-hairline) solid var(--puck-color-border-inverse);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/components/Control/styles.module.css/#css-module-data */
._Control_id4pm_1 .lucide {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._Control--inline_id4pm_6 .lucide {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* components/DraggableComponent/styles.css */
[data-puck-component] * {
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-component] {
  cursor: grab;
  pointer-events: auto !important;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-dropzone] {
  pointer-events: auto !important;
}
[data-puck-disabled] {
  cursor: pointer;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-azure-06) ) !important;
  border: none !important;
  color: transparent !important;
  opacity: 0.3 !important;
  outline: none !important;
  transition: none !important;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) *,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::after,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::before {
  opacity: 0 !important;
}
[data-puck-line-drag] [data-dnd-placeholder] {
  opacity: 0.4 !important;
  outline: none !important;
  transition: none !important;
}
[data-puck-line-drag] [data-dnd-dragging][data-puck-component] {
  opacity: 0.9 !important;
}
[data-dnd-dragging][data-puck-component] {
  pointer-events: none !important;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var(--puck-slot-component-color-border-dragging, var(--puck-color-azure-09)) solid !important;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1) !important;
}
[data-dnd-dragging][data-puck-component] > :first-child {
  margin-top: 0 !important;
}
[data-dnd-dragging][data-puck-component] > :last-child {
  margin-bottom: 0 !important;
}

/* lib/overlay-portal/styles.css */
[data-puck-overlay-portal],
[data-puck-overlay-portal] * {
  pointer-events: auto !important;
}
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal],
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal] * {
  pointer-events: none !important;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:hover {
  outline: 2px var(--puck-color-azure-09, #cfdff0) dashed;
  outline-offset: 2px;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:focus-within {
  outline: 2px var(--puck-color-azure-07, #88b0da) dashed;
  outline-offset: 2px;
}`,Ly=`data-puck-style-source`,Ry=`puck`,zy=`data-puck-style-id`,By={uiDefault:`ui-default`,iframeInteractions:`iframe-styles`},Vy=new WeakMap,Hy=e=>{if(e)return e;if(typeof document<`u`)return document},Uy=e=>{let t=Vy.get(e);if(t)return t;let n=new Map;return Vy.set(e,n),n},Wy=(e,t,n=!1)=>{let r=e.head;if(r){if(t.parentElement!==r){n?r.prepend(t):r.append(t);return}n&&r.firstChild!==t&&r.prepend(t),!n&&r.lastChild!==t&&r.append(t)}},Gy=(e,t,n,r=!1)=>{let i=e.createElement(`style`);return i.setAttribute(Ly,Ry),i.setAttribute(zy,t),i.textContent=n,Wy(e,i,r),i},Ky=e=>e?.getAttribute(Ly)===Ry,qy=e=>{let t=Hy(e?.document);(0,z.useInsertionEffect)(()=>{if(!e||!t)return;let n=Uy(t),r=n.get(e.id);if(r)r.count+=1,r.el.textContent!==e.cssText&&(r.el.textContent=e.cssText),Wy(t,r.el,e.prepend);else{let r=Gy(t,e.id,e.cssText,e.prepend);n.set(e.id,{count:1,el:r})}return()=>{let t=n.get(e.id);t&&(--t.count,t.count<=0&&(t.el.remove(),n.delete(e.id)))}},[e?.cssText,e?.id,e?.prepend,e?.document,t])},Jy=null,Yy=()=>Jy===null?typeof document>`u`?!1:(Jy=getComputedStyle(document.documentElement).getPropertyValue(`--_puck-styles-loaded`).trim()!==``,Jy):Jy,Xy=()=>{qy(Yy()?null:{cssText:Fy,id:By.uiDefault,prepend:!0}),(0,z.useEffect)(()=>{},[])},Zy=e=>{qy(e?{cssText:Iy,document:e,id:By.iframeInteractions}:null)},Qy=`style, link[rel="stylesheet"]`,$y=`data-puck-style-mirror`,eb=e=>!e.matches(Qy)||Ky(e)?!1:e.tagName!==`STYLE`||!!e.innerHTML.trim(),tb=e=>{let t=[];return e.querySelectorAll(Qy).forEach(e=>{eb(e)&&t.push(e)}),t},nb=e=>Array.from(document.styleSheets).find(t=>t.ownerNode.href===e.href),rb=e=>{if(e)try{return Array.from(e.cssRules).map(e=>e.cssText).join(``)}catch{console.warn(`Access to stylesheet %s is denied. Ignoring…`,e.href)}return``},ib=(e,t)=>{let n=e.attributes;n?.length>0&&Array.from(n).forEach(e=>{t.setAttribute(e.name,e.value)})},ab=e=>setTimeout(e,0),ob=({children:e,debug:t=!1,onStylesLoaded:n=()=>null,syncHostStyles:r=!0})=>{let{document:i,window:a}=cb();return Zy(i),(0,z.useEffect)(()=>{if(!a||!i)return()=>{};let e=[],o={},s=()=>{e.forEach(({mirror:e})=>{e.remove()}),e=[],Array.from(i.head.querySelectorAll(`[${$y}="true"]`)).forEach(e=>{e.remove()}),Object.keys(o).forEach(e=>{delete o[e]})},c=t=>e.findIndex(e=>e.original===t),u=(e,n=!1)=>l(null,null,function*(){let r;if(e.nodeName===`LINK`&&n){r=document.createElement(`style`),r.type=`text/css`;let n=nb(e);n||=(yield new Promise(t=>{let n=()=>{t(),e.removeEventListener(`load`,n)};e.addEventListener(`load`,n)}),nb(e));let i=rb(n);if(!i){t&&console.warn(`Tried to load styles for link element, but couldn't find them. Skipping...`);return}r.innerHTML=i,r.setAttribute(`data-href`,e.getAttribute(`href`))}else r=e.cloneNode(!0);return r.setAttribute($y,`true`),r}),d=n=>l(null,null,function*(){let r=c(n);if(r>-1){t&&console.log(`Tried to add an element that was already mirrored. Updating instead...`),e[r].mirror.innerText=n.innerText;return}let a=yield u(n);if(!a)return;let s=(0,im.default)(a.outerHTML);if(o[s]){t&&console.log(`iframe already contains element that is being mirrored. Skipping...`);return}o[s]=!0,i.head.append(a),e.push({original:n,mirror:a}),t&&console.log(`Added style node ${n.outerHTML}`)}),f=n=>{var r;let i=c(n);if(i===-1){t&&console.log(`Tried to remove an element that did not exist. Skipping...`);return}let a=(0,im.default)(n.outerHTML);(r=e[i]?.mirror)==null||r.remove(),delete o[a],t&&console.log(`Removed style node ${n.outerHTML}`)},p=new MutationObserver(e=>{e.forEach(e=>{e.type===`childList`&&(e.addedNodes.forEach(e=>{if(e.nodeType===Node.TEXT_NODE||e.nodeType===Node.ELEMENT_NODE){let t=e.nodeType===Node.TEXT_NODE?e.parentElement:e;t&&eb(t)&&ab(()=>d(t))}}),e.removedNodes.forEach(e=>{if(e.nodeType===Node.TEXT_NODE||e.nodeType===Node.ELEMENT_NODE){let t=e.nodeType===Node.TEXT_NODE?e.parentElement:e;t&&t.matches(Qy)&&!Ky(t)&&ab(()=>f(t))}}))})});if(!r)return n(),()=>{p.disconnect(),s()};let m=a.parent.document,h=tb(m),g=[],_=0,v=m.getElementsByTagName(`html`)[0];ib(v,i.documentElement);let y=m.getElementsByTagName(`body`)[0];return ib(y,i.body),Promise.all(h.map((t,n)=>l(null,null,function*(){if(t.nodeName===`LINK`){let e=t.href;if(g.indexOf(e)>-1)return;g.push(e)}let n=yield u(t);if(n)return e.push({original:t,mirror:n}),n}))).then(e=>{let t=e.filter(e=>e!==void 0);t.forEach(e=>{e.onload=()=>{_+=1,_>=t.length&&n()},e.onerror=()=>{let r=e instanceof HTMLLinkElement?e.href:void 0;console.warn(`AutoFrame couldn't load a stylesheet${r?`: ${r}`:``}. This can happen if the parent document's stylesheet is blocked by the iframe's CSP, returns a non-2xx status, or fails to reach the network.`),_+=1,_>=t.length&&n()}}),i.head.querySelectorAll(`[${$y}="true"]`).forEach(e=>{e.remove()}),i.head.append(...t),t.forEach(e=>{e.nodeName===`STYLE`&&(_+=1)}),_>=t.length&&n(),p.observe(m.head,{childList:!0,subtree:!0}),t.forEach(e=>{let t=(0,im.default)(e.outerHTML);o[t]=!0})}),()=>{p.disconnect(),s()}},[r]),(0,B.jsx)(B.Fragment,{children:e})},sb=(0,z.createContext)({}),cb=()=>(0,z.useContext)(sb);function lb(e){var t=e,{children:n,className:r,debug:i,id:a,onReady:o=()=>{},onNotReady:l=()=>{},frameRef:u,syncHostStyles:f=!0}=t,p=d(t,[`children`,`className`,`debug`,`id`,`onReady`,`onNotReady`,`frameRef`,`syncHostStyles`]);let[m,h]=(0,z.useState)(!1),[g,_]=(0,z.useState)({}),[v,y]=(0,z.useState)(),[b,x]=(0,z.useState)(!1);return(0,z.useEffect)(()=>{m&&x(!f)},[m,f]),(0,z.useEffect)(()=>{if(u.current){let e=u.current.contentDocument,t=u.current.contentWindow;_({document:e||void 0,window:t||void 0}),y(u.current.contentDocument?.getElementById(`frame-root`)),e&&t&&b?o():l()}},[u,m,b]),(0,B.jsx)(`iframe`,c(s({},p),{className:r,id:a,srcDoc:`<!DOCTYPE html><html><head></head><body><div id="frame-root" data-puck-entry></div></body></html>`,ref:u,onLoad:()=>{h(!0)},children:(0,B.jsx)(sb.Provider,{value:g,children:m&&v&&(0,B.jsx)(ob,{debug:i,onStylesLoaded:()=>x(!0),syncHostStyles:f,children:(0,rt.createPortal)(n,v)})})}))}lb.displayName=`AutoFrame`;var ub=lb;u();var db=ct(P_),fb=(0,z.memo)(()=>{let e=R(Tt(e=>e.state.indexes.nodes.root?.flatData.props)),t=R(e=>e.config),n=R(e=>e.metadata),r=f_(t,(0,z.useMemo)(()=>{let t=S({props:e??{}});return Ze(t)},[e]),db),i=(0,z.useMemo)(()=>c(s({},r),{children:(0,B.jsx)(B_,{zone:w}),puck:{renderDropZone:B_,isEditing:!0,dragRef:null,metadata:n},editMode:!0}),[r,n]),a=gt(t.root?.fields??{},i);return t.root?.render?t.root?.render(c(s(s({},i),a),{id:`puck-root`})):(0,B.jsx)(B.Fragment,{children:i.children})});fb.displayName=`EditorPage`;var pb=fb;u();var mb=f(`PuckPreview`,{PuckPreview:`_PuckPreview_zbic3_1`,"PuckPreview-frame":`_PuckPreview-frame_zbic3_6`}),hb=e=>{let t=R(e=>e.status);(0,z.useEffect)(()=>{if(e.current&&t===`READY`){let t=e.current,n=e=>{let n=new Cg(`pointermove`,c(s({},e),{bubbles:!0,cancelable:!1,clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,pointerType:e.pointerType,isPrimary:e.isPrimary,originalTarget:e.target}));t.dispatchEvent(n)},r=()=>{var e;i(),(e=t.contentDocument)==null||e.addEventListener(`pointermove`,n,{capture:!0})},i=()=>{var e;(e=t.contentDocument)==null||e.removeEventListener(`pointermove`,n)};return r(),()=>{i()}}},[t])},gb=e=>{let t=R(e=>e.state.ui.previewMode),n=R(e=>e.status),r=R(e=>e.iframe.enabled);(0,z.useEffect)(()=>{(r?(e.current?.contentDocument)?.querySelector(`[data-puck-entry]`):e.current)?.setAttribute(`data-puck-preview-mode`,t)},[t,n,r])},_b=({id:e=`puck-preview`})=>{let t=R(e=>e.dispatch),n=R(e=>e.config),r=R(e=>e.setStatus),i=R(e=>e.iframe),a=R(e=>e.overrides),o=R(e=>e.metadata),s=R(e=>e.state.ui.previewMode===`edit`?null:e.state.data),c=(0,z.useMemo)(()=>a.iframe,[a]),l=(0,z.useRef)(null);hb(l),gb(l);let u=s?(0,B.jsx)(U_,{data:s,config:n,metadata:o}):(0,B.jsx)(pb,{});return(0,z.useEffect)(()=>{i.enabled||r(`READY`)},[i.enabled]),(0,B.jsx)(`div`,{className:mb(),id:e,"data-puck-preview":!0,onClick:e=>{let n=e.target;!n.hasAttribute(`data-puck-component`)&&!n.hasAttribute(`data-puck-dropzone`)&&t({type:`setUi`,ui:{itemSelector:null}})},children:i.enabled?(0,B.jsx)(ub,{id:`preview-frame`,className:mb(`frame`),"data-rfd-iframe":!0,syncHostStyles:i.syncHostStyles,onReady:()=>{r(`READY`)},onNotReady:()=>{r(`MOUNTED`)},frameRef:l,children:(0,B.jsx)(sb.Consumer,{children:({document:e})=>c?(0,B.jsx)(c,{document:e,children:u}):u})}):(0,B.jsx)(`div`,{id:`preview-frame`,className:mb(`frame`),ref:l,"data-puck-entry":!0,children:u})})};u(),u();var vb=({overrides:e,plugins:t})=>{let n=s({},e);return t?.forEach(e=>{e.overrides&&Object.keys(e.overrides).forEach(t=>{let r=t;if(!e.overrides?.[r])return;if(r===`fieldTypes`){let t=e.overrides.fieldTypes;Object.keys(t).forEach(e=>{n.fieldTypes=n.fieldTypes||{};let r=n.fieldTypes[e],i=n=>t[e](c(s({},n),{children:r?r(n):n.children}));n.fieldTypes[e]=i});return}let i=n[r];n[r]=t=>e.overrides[r](c(s({},t),{children:i?i(t):t.children}))})}),n},yb=({overrides:e,plugins:t})=>(0,z.useMemo)(()=>vb({overrides:e,plugins:t}),[t,e]);u(),u();var bb={Puck:`_Puck_tzaxg_19`,"Puck-portal":`_Puck-portal_tzaxg_31`,PuckLayout:`_PuckLayout_tzaxg_36`,"PuckLayout-inner":`_PuckLayout-inner_tzaxg_40`,"Puck--hidePlugins":`_Puck--hidePlugins_tzaxg_73`,"PuckLayout--mounted":`_PuckLayout--mounted_tzaxg_78`,"PuckLayout--mobilePanelHeightToggle":`_PuckLayout--mobilePanelHeightToggle_tzaxg_82`,"PuckLayout--leftSideBarVisible":`_PuckLayout--leftSideBarVisible_tzaxg_82`,"PuckLayout--isExpanded":`_PuckLayout--isExpanded_tzaxg_90`,"PuckLayout--mobilePanelHeightMinContent":`_PuckLayout--mobilePanelHeightMinContent_tzaxg_110`,"PuckLayout--rightSideBarVisible":`_PuckLayout--rightSideBarVisible_tzaxg_137`,"PuckLayout-mounted":`_PuckLayout-mounted_tzaxg_156`,"PuckLayout-nav":`_PuckLayout-nav_tzaxg_197`,"PuckLayout-header":`_PuckLayout-header_tzaxg_217`,PuckPluginTab:`_PuckPluginTab_tzaxg_231`,"PuckPluginTab--visible":`_PuckPluginTab--visible_tzaxg_237`,"PuckPluginTab-body":`_PuckPluginTab-body_tzaxg_243`};u();var xb=({children:e})=>(0,B.jsx)(B.Fragment,{children:e});u();var Sb=()=>{let e=I(),t=(0,z.useCallback)(()=>{let t=e.getState().dispatch;t({type:`setUi`,ui:e=>({previewMode:e.previewMode===`edit`?`interactive`:`edit`})})},[e]);Ye({meta:!0,i:!0},t),Ye({ctrl:!0,i:!0},t)};u(),u(),u();var Cb=f(`MenuBar`,{MenuBar:`_MenuBar_1hxnj_1`,"MenuBar--menuOpen":`_MenuBar--menuOpen_1hxnj_14`,"MenuBar-inner":`_MenuBar-inner_1hxnj_29`,"MenuBar-history":`_MenuBar-history_1hxnj_45`});function wb({menuOpen:e=!1,renderHeaderActions:t,setMenuOpen:n}){let r=R(e=>e.history.back),i=R(e=>e.history.forward),a=R(e=>e.history.hasFuture()),o=R(e=>e.history.hasPast()),s=L(`header-undo`),c=L(`header-redo`);return(0,B.jsx)(`div`,{className:Cb({menuOpen:e}),onClick:e=>{let t=e.target;window.matchMedia(`(min-width: 638px)`).matches||t.tagName===`A`&&t.getAttribute(`href`)?.startsWith(`#`)&&n(!1)},children:(0,B.jsxs)(`div`,{className:Cb(`inner`),children:[(0,B.jsxs)(`div`,{className:Cb(`history`),children:[(0,B.jsx)(Oe,{type:`button`,title:s,disabled:!o,onClick:r,children:(0,B.jsx)(Fe,{size:21})}),(0,B.jsx)(Oe,{type:`button`,title:c,disabled:!a,onClick:i,children:(0,B.jsx)(D,{size:21})})]}),(0,B.jsx)(B.Fragment,{children:t&&t()})]})})}u();var Tb=f(`PuckHeader`,{PuckHeader:`_PuckHeader_c2nei_1`,"PuckHeader--hidePlugins":`_PuckHeader--hidePlugins_c2nei_21`,"PuckHeader-inner":`_PuckHeader-inner_c2nei_26`,"PuckHeader-toggle":`_PuckHeader-toggle_c2nei_46`,"PuckHeader-rightSideBarToggle":`_PuckHeader-rightSideBarToggle_c2nei_52`,"PuckHeader-leftSideBarToggle":`_PuckHeader-leftSideBarToggle_c2nei_53`,"PuckHeader-title":`_PuckHeader-title_c2nei_64`,"PuckHeader-path":`_PuckHeader-path_c2nei_68`,"PuckHeader-tools":`_PuckHeader-tools_c2nei_75`,"PuckHeader-menuButton":`_PuckHeader-menuButton_c2nei_81`,"PuckHeader--menuOpen":`_PuckHeader--menuOpen_c2nei_86`}),Eb=(0,z.memo)(({hidePlugins:e})=>{let{onPublish:t,renderHeader:n,renderHeaderActions:r,headerTitle:i,headerPath:a,iframe:o}=mx(),l=R(e=>e.dispatch),u=I(),f=(0,z.useMemo)(()=>n?(console.warn("`renderHeader` is deprecated. Please use `overrides.header` and the `usePuck` hook instead"),e=>{var t=e,{actions:r}=t,i=d(t,[`actions`]);let a=n,o=R(e=>e.state);return(0,B.jsx)(a,c(s({},i),{dispatch:l,state:o,children:r}))}):xb,[n]),p=(0,z.useMemo)(()=>r?(console.warn("`renderHeaderActions` is deprecated. Please use `overrides.headerActions` and the `usePuck` hook instead."),e=>{let t=r,n=R(e=>e.state);return(0,B.jsx)(t,c(s({},e),{dispatch:l,state:n}))}):xb,[r]),m=R(e=>e.overrides.header||f),h=R(e=>e.overrides.headerActions||p),[g,_]=(0,z.useState)(!1),v=R(e=>(e.state.indexes.nodes.root?.data).props.title??``),y=R(e=>e.state.ui.leftSideBarVisible),b=R(e=>e.state.ui.rightSideBarVisible),x=(0,z.useCallback)(e=>{let t=window.matchMedia(`(min-width: 638px)`).matches,n=e===`left`?y:b,r=e===`left`?`rightSideBarVisible`:`leftSideBarVisible`;l({type:`setUi`,ui:s({[`${e}SideBarVisible`]:!n},t?{}:{[r]:!1})})},[l,y,b]),S=L(`header-publish`),C=L(`label-page`),w=L(`header-toggle-leftsidebar`),T=L(`header-toggle-rightsidebar`),E=L(`header-toggle-menubar`);return(0,B.jsx)(m,{actions:(0,B.jsx)(B.Fragment,{children:(0,B.jsx)(h,{children:(0,B.jsx)(fm,{onClick:()=>{let e=u.getState().state.data;t&&t(e)},icon:(0,B.jsx)(Je,{size:`14px`}),children:S})})}),children:(0,B.jsx)(`header`,{className:Tb({leftSideBarVisible:y,rightSideBarVisible:b,hidePlugins:e}),children:(0,B.jsxs)(`div`,{className:Tb(`inner`),children:[(0,B.jsxs)(`div`,{className:Tb(`toggle`),children:[(0,B.jsx)(`div`,{className:Tb(`leftSideBarToggle`),children:(0,B.jsx)(Oe,{type:`button`,onClick:()=>{x(`left`)},title:w,children:(0,B.jsx)(se,{focusable:`false`})})}),(0,B.jsx)(`div`,{className:Tb(`rightSideBarToggle`),children:(0,B.jsx)(Oe,{type:`button`,onClick:()=>{x(`right`)},title:T,children:(0,B.jsx)(ue,{focusable:`false`})})})]}),(0,B.jsx)(`div`,{className:Tb(`title`),children:(0,B.jsxs)(fh,{rank:`2`,size:`xs`,children:[i||v||C,a&&(0,B.jsxs)(B.Fragment,{children:[` `,(0,B.jsx)(`code`,{className:Tb(`path`),children:a})]})]})}),(0,B.jsxs)(`div`,{className:Tb(`tools`),children:[(0,B.jsx)(`div`,{className:Tb(`menuButton`),children:(0,B.jsx)(Oe,{type:`button`,onClick:()=>_(!g),title:E,children:g?(0,B.jsx)(He,{focusable:`false`}):(0,B.jsx)(ge,{focusable:`false`})})}),(0,B.jsx)(wb,{dispatch:l,onPublish:t,menuOpen:g,renderHeaderActions:()=>(0,B.jsx)(h,{children:(0,B.jsx)(fm,{onClick:()=>{let e=u.getState().state.data;t&&t(e)},icon:(0,B.jsx)(Je,{size:`14px`}),children:S})}),setMenuOpen:_})]})]})})})});u(),u();var Db=f(`SidebarSection`,{SidebarSection:`_SidebarSection_1uv88_1`,"SidebarSection-title":`_SidebarSection-title_1uv88_12`,"SidebarSection--noBorderTop":`_SidebarSection--noBorderTop_1uv88_20`,"SidebarSection-content":`_SidebarSection-content_1uv88_24`,"SidebarSection-breadcrumbLabel":`_SidebarSection-breadcrumbLabel_1uv88_33`,"SidebarSection-breadcrumbs":`_SidebarSection-breadcrumbs_1uv88_62`,"SidebarSection-breadcrumb":`_SidebarSection-breadcrumb_1uv88_33`,"SidebarSection-heading":`_SidebarSection-heading_1uv88_74`,"SidebarSection-loadingOverlay":`_SidebarSection-loadingOverlay_1uv88_78`}),Ob=({children:e,title:t,background:n,showBreadcrumbs:r,noBorderTop:i,isLoading:a})=>(0,B.jsxs)(`div`,{className:Db({noBorderTop:i}),style:{background:n},children:[(0,B.jsx)(`div`,{className:Db(`title`),children:(0,B.jsxs)(`div`,{className:Db(`breadcrumbs`),children:[r&&(0,B.jsx)(Ty,{}),(0,B.jsx)(`div`,{className:Db(`heading`),children:(0,B.jsx)(fh,{rank:`2`,size:`xs`,children:t})})]})}),(0,B.jsx)(`div`,{className:Db(`content`),children:e}),a&&(0,B.jsx)(`div`,{className:Db(`loadingOverlay`),children:(0,B.jsx)(T,{size:32})})]});u(),u(),u();var kb={ViewportControls:`_ViewportControls_v26yb_1`,"ViewportControls--fullScreen":`_ViewportControls--fullScreen_v26yb_5`,"ViewportControls-toggleButton":`_ViewportControls-toggleButton_v26yb_14`,"ViewportControls-actions":`_ViewportControls-actions_v26yb_39`,"ViewportControls-actionsInner":`_ViewportControls-actionsInner_v26yb_43`,"ViewportControls--isExpanded":`_ViewportControls--isExpanded_v26yb_67`,"ViewportControls-divider":`_ViewportControls-divider_v26yb_72`,"ViewportControls-zoomSelect":`_ViewportControls-zoomSelect_v26yb_79`,"ViewportControls-zoom":`_ViewportControls-zoom_v26yb_79`,"ViewportButton-inner":`_ViewportButton-inner_v26yb_110`,"ViewportButton--isActive":`_ViewportButton--isActive_v26yb_118`},Ab={Smartphone:(0,B.jsx)(ie,{size:16}),Tablet:(0,B.jsx)(Ve,{size:16}),Monitor:(0,B.jsx)(C,{size:16}),FullWidth:(0,B.jsx)(We,{size:16})},jb=f(`ViewportControls`,kb),Mb=f(`ViewportButton`,kb),Nb=({children:e,title:t,onClick:n,isActive:r,disabled:i})=>(0,B.jsx)(`span`,{className:Mb({isActive:r}),suppressHydrationWarning:!0,children:(0,B.jsx)(Oe,{type:`button`,title:t,disabled:i||r,onClick:n,suppressHydrationWarning:!0,children:(0,B.jsx)(`span`,{className:Mb(`inner`),children:e})})}),Pb=[{label:`25%`,value:.25},{label:`50%`,value:.5},{label:`75%`,value:.75},{label:`100%`,value:1},{label:`125%`,value:1.25},{label:`150%`,value:1.5},{label:`200%`,value:2}],Fb=({viewport:e,isActive:t,onClick:n})=>{let r=L(`viewport-switch`,{label:e.label??``}),i=L(`viewport-switch-default`);return(0,B.jsx)(Nb,{title:e.label?r:i,onClick:n,isActive:t,children:typeof e.icon==`string`?Ab[e.icon]||e.icon:e.icon||Ab.Smartphone})},Ib=({autoZoom:e,zoom:t,onViewportChange:n,onZoom:r,fullScreen:i})=>{let a=R(e=>e.viewports),o=R(e=>e.state.ui.viewports),s=Pb.find(t=>t.value===e),c=L(`viewport-zoom-auto`,{zoom:(e*100).toFixed(0)}),l=(0,z.useMemo)(()=>[...Pb,...s?[]:[{value:e,label:c}]].filter(t=>t.value<=e).sort((e,t)=>e.value>t.value?1:-1),[e,c]),[u,d]=(0,z.useState)(o.current.width);(0,z.useEffect)(()=>{d(o.current.width)},[o.current]);let[f,p]=(0,z.useState)(!1),m=L(`viewport-zoom-out`),h=L(`viewport-zoom-in`),g=L(`viewport-toggle-menu`);return(0,B.jsxs)(`div`,{className:jb({isExpanded:f,fullScreen:i}),suppressHydrationWarning:!0,children:[(0,B.jsx)(`div`,{className:jb(`actions`),children:(0,B.jsxs)(`div`,{className:jb(`actionsInner`),children:[a.map((e,t)=>(0,B.jsx)(Fb,{viewport:e,onClick:()=>{d(e.width),n(e)},isActive:u===e.width},t)),(0,B.jsx)(`div`,{className:jb(`divider`)}),(0,B.jsx)(Nb,{title:m,disabled:t<=l[0]?.value,onClick:e=>{e.stopPropagation(),r(l[Math.max(l.findIndex(e=>e.value===t)-1,0)].value)},children:(0,B.jsx)(je,{size:16})}),(0,B.jsx)(Nb,{title:h,disabled:t>=l[l.length-1]?.value,onClick:e=>{e.stopPropagation(),r(l[Math.min(l.findIndex(e=>e.value===t)+1,l.length-1)].value)},children:(0,B.jsx)(_e,{size:16})}),(0,B.jsxs)(`div`,{className:jb(`zoom`),children:[(0,B.jsx)(`div`,{className:jb(`divider`)}),(0,B.jsx)(`select`,{className:jb(`zoomSelect`),value:t.toString(),onClick:e=>{e.stopPropagation()},onChange:e=>{r(parseFloat(e.currentTarget.value))},children:l.map(e=>(0,B.jsx)(`option`,{value:e.value,label:e.label},e.label))})]})]})}),(0,B.jsx)(`button`,{className:jb(`toggleButton`),title:g,onClick:()=>p(e=>!e),children:f?(0,B.jsx)(Be,{size:16}):(0,B.jsx)(C,{size:16})})]})};u();var Lb={PuckCanvas:`_PuckCanvas_zw9iy_1`,"PuckCanvas-controls":`_PuckCanvas-controls_zw9iy_18`,"PuckCanvas--fullScreen":`_PuckCanvas--fullScreen_zw9iy_23`,"PuckCanvas-inner":`_PuckCanvas-inner_zw9iy_34`,"PuckCanvas-root":`_PuckCanvas-root_zw9iy_43`,"PuckCanvas--ready":`_PuckCanvas--ready_zw9iy_68`,"PuckCanvas-loader":`_PuckCanvas-loader_zw9iy_73`,"PuckCanvas--showLoader":`_PuckCanvas--showLoader_zw9iy_84`};u();var Rb=(0,z.createContext)(null),zb=({children:e})=>{let t=(0,z.useRef)(null),n=(0,z.useMemo)(()=>({frameRef:t}),[]);return(0,B.jsx)(Rb.Provider,{value:n,children:e})},Bb=()=>{let e=(0,z.useContext)(Rb);if(e===null)throw Error(`useCanvasFrame must be used within a FrameProvider`);return e},Vb=f(`PuckCanvas`,Lb),Hb=!0,Ub=150,Wb=()=>{let{frameRef:e}=Bb(),t=F(e),{viewports:n=m,ui:r}=mx(),{dispatch:i,overrides:a,setUi:o,zoomConfig:l,setZoomConfig:u,status:d,iframe:f,_experimentalFullScreenCanvas:p}=R(Tt(e=>({dispatch:e.dispatch,overrides:e.overrides,setUi:e.setUi,zoomConfig:e.zoomConfig,setZoomConfig:e.setZoomConfig,status:e.status,iframe:e.iframe,_experimentalFullScreenCanvas:e._experimentalFullScreenCanvas}))),{leftSideBarVisible:h,rightSideBarVisible:g,leftSideBarWidth:_,rightSideBarWidth:v,viewports:y}=R(Tt(e=>({leftSideBarVisible:e.state.ui.leftSideBarVisible,rightSideBarVisible:e.state.ui.rightSideBarVisible,leftSideBarWidth:e.state.ui.leftSideBarWidth,rightSideBarWidth:e.state.ui.rightSideBarWidth,viewports:e.state.ui.viewports}))),[b,x]=(0,z.useState)(!1),S=(0,z.useRef)(!1),C=(0,z.useMemo)(()=>({children:e})=>(0,B.jsx)(B.Fragment,{children:e}),[]),w=(0,z.useMemo)(()=>a.preview||C,[a]),E=(0,z.useCallback)(()=>{if(e.current){let t=e.current,n=xe(t);return{width:n.contentBox.width,height:n.contentBox.height}}return{width:0,height:0}},[e]);(0,z.useEffect)(()=>{t()},[e,h,g,_,v,y]),(0,z.useEffect)(()=>{let{height:e}=E();y.current.height===`auto`&&u(c(s({},l),{rootHeight:e/l.zoom}))},[l.zoom,E,u]),(0,z.useEffect)(()=>{Hb&&t()},[y.current.width,y]),(0,z.useEffect)(()=>{if(!e.current)return;let n=new ResizeObserver(()=>{S.current||t()});return n.observe(e.current),()=>{n.disconnect()}},[e.current]);let[D,O]=(0,z.useState)(!1);(0,z.useEffect)(()=>{setTimeout(()=>{O(!0)},500)},[]);let k=I();return(0,z.useEffect)(()=>{if(typeof window>`u`||r?.viewports?.current)return;let t=window.innerWidth,i=e.current?.getBoundingClientRect().width;if(!t||!i||n.length===0)return;let a=Object.values(n).find(e=>e.width===`100%`),o=!!a,l=Object.entries(n).filter(([e,t])=>t.width!==`100%`).map(([e,n])=>({key:e,diff:Math.abs(t-(typeof n.width==`string`?t:n.width)),value:n})).sort((e,t)=>e.diff>t.diff?1:-1)[0].value;if(l.width<i&&o&&(l=a),f.enabled){let e=k.getState(),t={state:c(s({},e.state),{ui:c(s({},e.state.ui),{viewports:c(s({},e.state.ui.viewports),{current:c(s({},e.state.ui.viewports.current),{height:l?.height||`auto`,width:l?.width})})})})},n=e.history;e.history.histories.length===1&&(n=c(s({},n),{histories:[t]})),k.setState(c(s({},t),{history:n}))}},[n,e.current,f,k,r?.viewports?.current]),(0,B.jsxs)(`div`,{className:Vb({ready:d===`READY`||!f.enabled||!f.waitForStyles,showLoader:D,fullScreen:p}),onClick:e=>{let t=e.target;!t.hasAttribute(`data-puck-component`)&&!t.hasAttribute(`data-puck-dropzone`)&&i({type:`setUi`,ui:{itemSelector:null},recordHistory:!1})},children:[y.controlsVisible&&f.enabled&&(0,B.jsx)(`div`,{className:Vb(`controls`),children:(0,B.jsx)(Ib,{fullScreen:p,autoZoom:l.autoZoom,zoom:l.zoom,onViewportChange:e=>{x(!0),S.current=!0;let n=c(s({},e),{height:e.height||`auto`,zoom:l.zoom}),r={viewports:c(s({},y),{current:n})};o(r),Hb&&t({viewports:c(s({},y),{current:n})})},onZoom:e=>{x(!0),S.current=!0,u(c(s({},l),{zoom:e}))}})}),(0,B.jsxs)(`div`,{className:Vb(`inner`),ref:e,children:[(0,B.jsx)(`div`,{className:Vb(`root`),style:{width:f.enabled?y.current.width:`100%`,height:l.rootHeight,transform:f.enabled?`scale(${l.zoom})`:void 0,transition:b?`width ${Ub}ms ease-out, height ${Ub}ms ease-out, transform ${Ub}ms ease-out`:``,overflow:f.enabled?void 0:`auto`},suppressHydrationWarning:!0,id:`puck-canvas-root`,onTransitionEnd:()=>{x(!1),S.current=!1},children:(0,B.jsx)(w,{children:(0,B.jsx)(_b,{})})}),(0,B.jsx)(`div`,{className:Vb(`loader`),children:(0,B.jsx)(T,{size:24})})]})]})};u();function Gb(e,t){let[n,r]=(0,z.useState)(null),i=(0,z.useRef)(null),a=R(t=>e===`left`?t.state.ui.leftSideBarWidth:t.state.ui.rightSideBarWidth);return(0,z.useEffect)(()=>{if(typeof window<`u`&&!a)try{let n=localStorage.getItem(`puck-sidebar-widths`);if(n){let r=JSON.parse(n)[e];r&&t({type:`setUi`,ui:{[e===`left`?`leftSideBarWidth`:`rightSideBarWidth`]:r}})}}catch(t){console.error(`Failed to load ${e} sidebar width from localStorage`,t)}},[t,e,a]),(0,z.useEffect)(()=>{a!==void 0&&r(a)},[a]),{width:n,setWidth:r,sidebarRef:i,handleResizeEnd:(0,z.useCallback)(n=>{t({type:`setUi`,ui:{[e===`left`?`leftSideBarWidth`:`rightSideBarWidth`]:n}});let r={};try{let e=localStorage.getItem(`puck-sidebar-widths`);r=e?JSON.parse(e):{}}catch(t){console.error(`Failed to save ${e} sidebar width to localStorage`,t)}finally{localStorage.setItem(`puck-sidebar-widths`,JSON.stringify(c(s({},r),{[e]:n})))}window.dispatchEvent(new CustomEvent(`viewportchange`,{bubbles:!0,cancelable:!1}))},[t,e])}}u(),u(),u();var Kb=f(`ResizeHandle`,{ResizeHandle:`_ResizeHandle_144bf_2`,"ResizeHandle--left":`_ResizeHandle--left_144bf_16`,"ResizeHandle--right":`_ResizeHandle--right_144bf_20`}),qb=({position:e,sidebarRef:t,onResize:n,onResizeEnd:r})=>{let{frameRef:i}=Bb(),a=F(i),o=(0,z.useRef)(null),s=(0,z.useRef)(!1),c=(0,z.useRef)(0),l=(0,z.useRef)(0),u=(0,z.useCallback)(t=>{if(!s.current)return;let r=t.clientX-c.current,i=e===`left`?l.current+r:l.current-r;n(Math.max(192,i)),t.preventDefault()},[n,e]),d=(0,z.useCallback)(()=>{if(!s.current)return;s.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``;let e=document.getElementById(`resize-overlay`);e&&document.body.removeChild(e),document.removeEventListener(`mousemove`,u),document.removeEventListener(`mouseup`,d),r(t.current?.getBoundingClientRect().width||0),a()},[r]),f=(0,z.useCallback)(e=>{s.current=!0,c.current=e.clientX,l.current=t.current?.getBoundingClientRect().width||0,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`;let n=document.createElement(`div`);n.id=`resize-overlay`,n.setAttribute(`data-resize-overlay`,``),document.body.appendChild(n),document.addEventListener(`mousemove`,u),document.addEventListener(`mouseup`,d),e.preventDefault()},[e,u,d]);return(0,B.jsx)(`div`,{ref:o,className:Kb({[e]:!0}),onMouseDown:f})};u();var Jb=f(`Sidebar`,{Sidebar:`_Sidebar_16oed_1`,"Sidebar--isVisible":`_Sidebar--isVisible_16oed_10`,"Sidebar--left":`_Sidebar--left_16oed_14`,"Sidebar--right":`_Sidebar--right_16oed_34`,"Sidebar-resizeHandle":`_Sidebar-resizeHandle_16oed_51`}),Yb=({position:e,sidebarRef:t,isVisible:n,onResize:r,onResizeEnd:i,children:a})=>(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{ref:t,className:Jb({[e]:!0,isVisible:n}),children:a}),(0,B.jsx)(`div`,{className:`${Jb(`resizeHandle`)}`,children:(0,B.jsx)(qb,{position:e,sidebarRef:t,onResize:r,onResizeEnd:i})})]});u();var Xb=e=>{let t=e;for(;t&&t!==document.body;){let e=window.getComputedStyle(t);if(e.display===`none`||e.visibility===`hidden`||e.opacity===`0`||t.getAttribute(`aria-hidden`)===`true`||t.hasAttribute(`hidden`))return!1;t=t.parentElement}return!0},Zb=e=>{if(e?.defaultPrevented)return!0;let t=(e?.composedPath)?.call(e)[0]||e?.target||document.activeElement;if(t instanceof HTMLElement){let e=t.tagName.toLowerCase();if(e===`input`||e===`textarea`||e===`select`||t.isContentEditable)return!0;let n=t.getAttribute(`role`);if(n===`textbox`||n===`combobox`||n===`searchbox`||n===`listbox`||n===`grid`)return!0}let n=document.querySelector(`dialog[open], [aria-modal="true"], [role="dialog"], [role="alertdialog"]`);return!!(n&&Xb(n))},Qb=()=>{let e=I(),t=(0,z.useCallback)(t=>{if(Zb(t))return!1;let{state:n,dispatch:r,permissions:i,selectedItem:a}=e.getState(),o=n.ui?.itemSelector;return!o?.zone||!a||!i.getPermissions({item:a}).delete||r({type:`remove`,index:o.index,zone:o.zone}),!0},[e]);Ye({delete:!0},t),Ye({backspace:!0},t)};u(),u();var $b={Nav:`_Nav_vll2r_1`,"Nav-list":`_Nav-list_vll2r_5`,"Nav-mobileActions":`_Nav-mobileActions_vll2r_23`,"NavItem-link":`_NavItem-link_vll2r_39`,NavItem:`_NavItem_vll2r_39`,"NavItem-linkIcon":`_NavItem-linkIcon_vll2r_90`,"NavItem--active":`_NavItem--active_vll2r_100`,"NavItem--mobileOnly":`_NavItem--mobileOnly_vll2r_136`,"NavItem--desktopOnly":`_NavItem--desktopOnly_vll2r_141`},ex=f(`Nav`,$b),tx=f(`NavItem`,$b),nx=({label:e,icon:t,onClick:n,isActive:r,mobileOnly:i,desktopOnly:a})=>(0,B.jsx)(`li`,{className:tx({active:r,mobileOnly:i,desktopOnly:a}),children:n&&(0,B.jsxs)(`div`,{className:tx(`link`),onClick:n,children:[t&&(0,B.jsx)(`span`,{className:tx(`linkIcon`),children:t}),(0,B.jsx)(`span`,{className:tx(`linkLabel`),children:e})]})}),rx=({items:e,mobileActions:t})=>(0,B.jsxs)(`nav`,{className:ex(),children:[(0,B.jsx)(`ul`,{className:ex(`list`),children:Object.entries(e).map(([e,t])=>(0,B.jsx)(nx,s({},t),e))}),t&&(0,B.jsx)(`div`,{className:ex(`mobileActions`),children:t})]});u();var ix=e=>s({enabled:!0,waitForStyles:!0,syncHostStyles:!0},e),ax=f(`Puck`,bb),ox=f(`PuckLayout`,bb),sx=f(`PuckPluginTab`,bb),cx=typeof window>`u`?z.useEffect:z.useLayoutEffect,lx=()=>{let e=L(`label-page`),t=R(e=>e.selectedItem?e.config.components[e.selectedItem.type]?.label??e.selectedItem.type.toString():e.config.root?.label);return(0,B.jsx)(Ob,{noBorderTop:!0,showBreadcrumbs:!0,title:t||e,children:(0,B.jsx)(jy,{})})},ux=({children:e,visible:t,mobileOnly:n})=>(0,B.jsx)(`div`,{className:sx({visible:t,mobileOnly:n}),children:(0,B.jsx)(`div`,{className:sx(`body`),children:e})}),dx=({children:e})=>{let{iframe:t,initialHistory:n,plugins:r,height:i}=mx(),a=R(e=>e.dnd),o=(0,z.useMemo)(()=>ix(t),[t]);Xy();let c=R(e=>e.dispatch),l=R(e=>e.state.ui.leftSideBarVisible),u=R(e=>e.state.ui.rightSideBarVisible),d=R(e=>e.instanceId),{width:f,setWidth:p,sidebarRef:m,handleResizeEnd:g}=Gb(`left`,c),{width:_,setWidth:v,sidebarRef:y,handleResizeEnd:b}=Gb(`right`,c);(0,z.useEffect)(()=>{window.matchMedia(`(min-width: 638px)`).matches||c({type:`setUi`,ui:{leftSideBarVisible:!1,rightSideBarVisible:!1}});let e=()=>{window.matchMedia(`(min-width: 638px)`).matches||c({type:`setUi`,ui:e=>s(s({},e),e.rightSideBarVisible?{leftSideBarVisible:!1}:{})})};return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}},[]);let x=R(e=>e.overrides),S=(0,z.useMemo)(()=>x.puck||xb,[x]),[C,w]=(0,z.useState)(!1);cx(()=>{w(!0)},[]);let T=R(e=>e.status===`READY`);qe(),(0,z.useEffect)(()=>{if(T&&o.enabled){let e=Wh();if(e)return Ie(e)}},[T,o.enabled]),Sb(),Qb();let E={};f&&(E[`--puck-user-sidebar-left-width`]=`${f}px`),_&&(E[`--puck-user-sidebar-right-width`]=`${_}px`);let D=R(e=>e.setUi),O=R(e=>e.state.ui.plugin?.current),k=I(),A=(0,z.useMemo)(()=>!!r?.find(e=>e.name===`legacy-side-bar`),[r]),j=L(`plugin-blocks`),ee=L(`plugin-outline`),te=L(`plugin-fields`),M=(0,z.useMemo)(()=>{let e={},t=[iv({label:j}),xy({label:ee})],n=e=>e.name===`legacy-side-bar`?-1:0,i=[...t,...r??[]].sort((e,t)=>n(e)-n(t));return r?.some(e=>e.name===`fields`)||i.push(Py({label:te})),i?.forEach(t=>{t.name&&t.render&&(e[t.name]&&delete e[t.name],e[t.name]={label:t.label??t.name,icon:t.icon??(0,B.jsx)(Pe,{}),onClick:()=>{t.name===O?D(l?{leftSideBarVisible:!1}:{leftSideBarVisible:!0}):t.name&&D({plugin:{current:t.name},leftSideBarVisible:!0})},isActive:l&&O===t.name,render:t.render,mobilePanelHeight:t.mobilePanelHeight??`toggle`,mobileOnly:A||t.mobileOnly,desktopOnly:t.name===`legacy-side-bar`||t.desktopOnly})}),e},[r,O,k,l,j,ee,te]),N=M[O??Object.keys(M)[0]]?.mobilePanelHeight??`toggle`;(0,z.useEffect)(()=>{if(!O){let e=Object.keys(M);D({plugin:{current:e[0]}})}},[M,O]);let ne=M.fields&&M.fields.mobileOnly===!1,re=R(e=>e.state.ui.mobilePanelExpanded??!1),ie=L(`layout-maximize`),ae=L(`layout-minimize`);return(0,B.jsxs)(`div`,{className:`Puck ${ax({hidePlugins:A})}`,id:d,style:{height:i,visibility:`hidden`},children:[(0,B.jsx)(Xg,{disableAutoScroll:a?.disableAutoScroll,behavior:a?.behavior,children:(0,B.jsx)(S,{children:e||(0,B.jsx)(zb,{children:(0,B.jsx)(`div`,{className:ox({leftSideBarVisible:l,mounted:C,rightSideBarVisible:!ne&&u,isExpanded:re,mobilePanelHeightToggle:N===`toggle`,mobilePanelHeightMinContent:N===`min-content`}),style:{height:i},children:(0,B.jsxs)(`div`,{className:ox(`inner`),style:E,children:[(0,B.jsx)(`div`,{className:ox(`header`),children:(0,B.jsx)(Eb,{hidePlugins:A})}),(0,B.jsx)(`div`,{className:ox(`nav`),children:(0,B.jsx)(rx,{items:M,mobileActions:l&&N===`toggle`&&(0,B.jsx)(Oe,{type:`button`,title:re?ae:ie,onClick:()=>{D({mobilePanelExpanded:!re})},children:re?(0,B.jsx)(h,{size:21}):(0,B.jsx)(Xe,{size:21})})})}),(0,B.jsx)(Yb,{position:`left`,sidebarRef:m,isVisible:l,onResize:p,onResizeEnd:g,children:Object.entries(M).map(([e,{mobileOnly:t,render:n,label:r}])=>(0,B.jsx)(ux,{visible:O===e,mobileOnly:t,children:(0,B.jsx)(n,{})},e))}),(0,B.jsx)(Wb,{}),!ne&&(0,B.jsx)(Yb,{position:`right`,sidebarRef:y,isVisible:u,onResize:v,onResizeEnd:b,children:(0,B.jsx)(lx,{})})]})})})})}),(0,B.jsx)(`div`,{id:`puck-portal-root`,className:ax(`portal`)})]})},fx=(0,z.createContext)({});function px(e){return(0,B.jsx)(fx.Provider,{value:e,children:e.children})}var mx=()=>(0,z.useContext)(fx);function hx({children:e}){let{config:t,data:n,ui:r,onChange:i,permissions:a={},plugins:o,overrides:l,viewports:u=m,iframe:d,dnd:f,initialHistory:p,metadata:h,dictionary:g,onAction:v,fieldTransforms:y,_experimentalFullScreenCanvas:b,_experimentalVirtualization:x}=mx(),C=(0,z.useMemo)(()=>ix(d),[d]),[w]=(0,z.useState)(()=>{let e=s(s({},ke.ui),r),i={};Object.keys(n?.root||{}).length>0&&!n?.root?.props&&console.warn("Warning: Defining props on `root` is deprecated. Please use `root.props`, or republish this page to migrate automatically.");let a=n?.root?.props||n?.root||{},o=s(s({},t.root?.defaultProps),a),l=A(S(c(s({},n?.root),{props:o})),t),u=c(s({},ke),{data:c(s({},n),{root:c(s({},n?.root),{props:l.props}),content:n.content||[]}),ui:c(s(s({},e),i),{componentList:t.categories?Object.entries(t.categories).reduce((e,[t,n])=>c(s({},e),{[t]:{title:n.title,components:n.components,expanded:n.defaultExpanded,visible:n.visible}}),{}):{}})});return O(u,t)}),{appendData:T=!0}=p||{},[E]=(0,z.useState)([...p?.histories||[],...T?[{state:w}]:[]].map(e=>{let n=s(s({},w),e.state);return e.state.indexes||(n=O(n,t)),c(s({},e),{state:n})})),D=(0,z.useMemo)(()=>p?.index!==void 0&&p?.index>=0&&p?.index<E.length?p?.index:E.length-1,[]),k=E[D].state,j=yb({overrides:l,plugins:o}),ee=(0,z.useMemo)(()=>{let e=(o||[]).reduce((e,t)=>s(s({},e),t.fieldTransforms),{});return s(s({},e),y)},[y,o]),te=kh(),M=(0,z.useCallback)(e=>({instanceId:te,state:e,config:t,plugins:o||[],overrides:j,viewports:u,iframe:C,_experimentalFullScreenCanvas:!!b,_experimentalVirtualization:!!x,onAction:v,metadata:h,dictionary:g||{},dnd:f,fieldTransforms:ee}),[te,k,t,o,j,u,C,b,x,v,h,g,f,ee]),[N]=(0,z.useState)(()=>ye(M(k)));(0,z.useEffect)(()=>{},[N]),(0,z.useEffect)(()=>{let e=N.getState().state;N.setState(s({},M(e)))},[M]),_(N,{histories:E,index:D,initialAppState:k});let ne=(0,z.useRef)(null);(0,z.useEffect)(()=>N.subscribe(e=>e.state.data,e=>{if(i){if(De(e,ne.current))return;i(e),ne.current=e}}),[i]),Ge(N,a);let re=Y_(N);return(0,z.useEffect)(()=>{let{resolveAndCommitData:e}=N.getState();setTimeout(()=>{e()},0)},[]),(0,B.jsx)(Ue.Provider,{value:N,children:(0,B.jsx)(q_.Provider,{value:re,children:e})})}function gx(e){return(0,B.jsx)(px,c(s({},e),{children:(0,B.jsx)(hx,c(s({},e),{children:(0,B.jsx)(dx,{children:e.children})}))}))}gx.Components=nv,gx.Fields=jy,gx.Layout=dx,gx.Outline=yy,gx.Preview=_b,u(),u(),u(),u(),u(),u(),u(),u(),u(),u(),u(),u(),u(),u();var _x=X_(),vx=(e,t=.5)=>Math.round(e/t)*t,yx=(e,t,n)=>Math.min(n,Math.max(t,e)),bx=1.2;function xx(e,t){for(let n of[0,50,100]){if(Math.abs(e-n)<bx)return n;if(Math.abs(e+t/2-n)<bx)return n-t/2;if(Math.abs(e+t-n)<bx)return n-t}return e}function Sx(e){return(0,z.useMemo)(()=>{let t=new Map;return n=>{let r=t.get(n);if(!r){let i=null;r=t=>{if(i?.(),i=null,!t)return;let r=t=>{t.stopPropagation(),e.current(n,t)},a=e=>e.stopPropagation();t.setAttribute(`data-puck-overlay-portal`,`true`),t.addEventListener(`pointerdown`,r);let o=[`mouseover`,`click`,`dblclick`,`mousedown`];o.forEach(e=>t.addEventListener(e,a)),i=()=>{t.removeEventListener(`pointerdown`,r),o.forEach(e=>t.removeEventListener(e,a))}},t.set(n,r)}return r}},[e])}var Cx={move:`move`,n:`ns-resize`,s:`ns-resize`,e:`ew-resize`,w:`ew-resize`,ne:`nesw-resize`,sw:`nesw-resize`,nw:`nwse-resize`,se:`nwse-resize`},wx={n:`top-0 left-1/2 -translate-x-1/2 h-2 w-8`,s:`bottom-0 left-1/2 -translate-x-1/2 h-2 w-8`,e:`right-0 top-1/2 -translate-y-1/2 w-2 h-8`,w:`left-0 top-1/2 -translate-y-1/2 w-2 h-8`,ne:`top-0 right-0 size-3`,nw:`top-0 left-0 size-3`,se:`bottom-0 right-0 size-3`,sw:`bottom-0 left-0 size-3`};function Tx({id:e,type:t,parent:n,layout:r={},wrap:i}){let a=_x(t=>t.selectedItem?.props?.id===e),o=Z_(),s=(0,z.useRef)(()=>{}),c=Sx(s),[l,u]=(0,z.useState)(null),d=(0,z.useRef)(r);d.current=r;let f=(0,z.useCallback)((t,n)=>{let{getSelectorForId:r,getItemBySelector:i,dispatch:a}=o(),s=r(e),c=s&&i(s);s&&c&&a({type:`replace`,destinationIndex:s.index,destinationZone:s.zone,data:{...c,props:{...c.props,...n,...t?{layout:t}:{}}}})},[o,e]);if((0,z.useEffect)(()=>{if(!a||n!==`canvas`)return;let e=new Set([document]),t=i.current?.ownerDocument;t&&e.add(t);let r=e=>{let t=e.target;if(t&&(t.closest(`input,textarea,select,[contenteditable=true]`)||t.isContentEditable))return;let n={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!n||!i.current)return;e.preventDefault();let r=e.shiftKey?5:.5,a=getComputedStyle(i.current).direction===`rtl`,o=d.current,s=(a?-n[0]:n[0])*r;f({...o,x:vx(yx((o.x??5)+s,-50,150),.1),y:vx(yx((o.y??5)+n[1]*r,-50,150),.1)})};return e.forEach(e=>e.addEventListener(`keydown`,r)),()=>e.forEach(e=>e.removeEventListener(`keydown`,r))},[a,n,f,i]),s.current=(e,r)=>{let a=i.current,o=a?.parentElement,s=r.currentTarget;if(!a||!o||!s||r.button!==0)return;r.preventDefault(),s.setPointerCapture(r.pointerId);let c=getComputedStyle(a).direction===`rtl`,l=o.getBoundingClientRect(),p=a.getBoundingClientRect(),m=r.clientX,h=r.clientY,g={...d.current},_=null,v;if(n===`canvas`){let t=(p.left-l.left)/l.width*100,n=(p.top-l.top)/l.height*100,r=p.width/l.width*100,i=p.height/l.height*100;v=o=>{let s=(o.clientX-m)/l.width*100,d=(o.clientY-h)/l.height*100,[p,v,y,b]=[t,n,r,i];e===`move`?(p=t+s,v=n+d):(e.includes(`e`)&&(y=r+s),e.includes(`w`)&&(y=r-s,p=t+s),e.includes(`s`)&&(b=i+d),e.includes(`n`)&&(b=i-d,v=n+d));let x=o.altKey?.1:.5;y=vx(yx(y,2,200),x),b=vx(yx(b,2,200),x),e===`move`&&!o.altKey&&(p=xx(p,y),v=xx(v,b)),p=vx(yx(p,-50,150),x),v=vx(yx(v,-50,150),x);let S=c?vx(100-p-y,.1):p;a.style.insetInlineStart=`${S}%`,a.style.top=`${v}%`,a.style.width=`${y}%`;let C=e!==`move`&&/[ns]/.test(e);C&&(a.style.height=`${b}%`),u(`${e===`move`?`الموضع`:`الحجم`}: ${S}% · ${v}% — ${y}% × ${C||g.h?`${b}%`:`تلقائي`}`),_=()=>f({...g,x:S,y:v,w:y,...C?{h:b}:{}})}}else{let r=getComputedStyle(o),s=n===`flow`?1:r.gridTemplateColumns.split(` `).filter(Boolean).length,c=parseFloat(r.columnGap)||0,d=(l.width-c*(s-1))/Math.max(1,s),y=Number((i.current?.querySelector(`[data-canvas-h]`))?.dataset.canvasH??0);v=r=>{let i=(r.clientX-m)*(e===`e`?1:-1),o=r.clientY-h;if(e===`s`){let e=Math.max(24,Math.round(p.height+o));if(t===`FreeCanvas`&&y){let t=Math.round(yx(y*e/p.height,60,4e3)),n=a.querySelector(`[data-canvas-h]`);n&&(n.style.aspectRatio=`${n.dataset.canvasW} / ${t}`),u(`ارتفاع اللوحة: ${t}`),_=()=>f(null,{height:t})}else a.style.minHeight=`${e}px`,u(`الارتفاع: ${e}px`),_=()=>f({...g,minHeight:String(e)});return}let v=p.width+i;if(n===`flow`){let e=Math.round(yx(v,40,l.width)),t=e>=l.width-4;a.style.width=t?``:`${e}px`,u(t?`العرض: كامل`:`العرض: ${e}px`),_=()=>f({...g,width:t?``:String(e)})}else{let e=Math.round(yx((v+c)/(d+c),1,s));a.style.setProperty(`--l-col`,`span ${e}`),a.style.gridColumn=`span ${e}`,u(`يمتد على ${e} من ${s} أعمدة`),_=()=>f({...g,span:e})}}}let y=()=>{s.removeEventListener(`pointermove`,v),s.removeEventListener(`pointerup`,y),s.removeEventListener(`pointercancel`,y),u(null),_?.()};s.addEventListener(`pointermove`,v),s.addEventListener(`pointerup`,y),s.addEventListener(`pointercancel`,y)},!a)return null;let p=typeof document<`u`&&(!i.current||getComputedStyle(i.current).direction===`rtl`),m=n===`canvas`?[`n`,`s`,`e`,`w`,`ne`,`nw`,`se`,`sw`]:[p?`w`:`e`,`s`];return(0,B.jsxs)(B.Fragment,{children:[n===`canvas`&&(0,B.jsx)(`div`,{ref:c(`move`),title:`اسحب لتحريك العنصر — الأسهم للتحريك الدقيق، Alt لإلغاء الالتقاط`,className:`absolute inset-0 z-[70] cursor-move outline-2 -outline-offset-2 outline-dashed outline-heritage-gold/80`}),m.map(e=>(0,B.jsx)(`div`,{ref:c(e),"aria-label":`تغيير الحجم`,className:`absolute z-[71] touch-none rounded-sm border border-white bg-heritage-gold shadow ${wx[e]}`,style:{cursor:Cx[e]}},e)),l&&(0,B.jsx)(`div`,{className:`pointer-events-none absolute -top-7 right-0 z-[72] whitespace-nowrap rounded bg-sovereign-night px-2 py-0.5 text-xs text-white shadow`,dir:`rtl`,children:l})]})}export{Tx as EditHandles,st as a,Z_ as i,gx as n,et as o,X_ as r,nt as s,hm as t};