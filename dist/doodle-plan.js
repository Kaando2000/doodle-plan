function t(t,e,s,i){var n,o=arguments.length,a=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,s):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,s,i);else for(var r=t.length-1;r>=0;r--)(n=t[r])&&(a=(o<3?n(a):o>3?n(e,s,a):n(e,s))||a);return o>3&&a&&Object.defineProperty(e,s,a),a}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,s=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),n=new WeakMap;let o=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=n.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&n.set(e,t))}return t}toString(){return this.cssText}};const a=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new o(s,t,i)},r=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:d,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,g=globalThis,f=g.trustedTypes,y=f?f.emptyScript:"",x=g.reactiveElementPolyfillSupport,_=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?y:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},b=(t,e)=>!d(t,e),m={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=m){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&l(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:n}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);n?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??m}static _$Ei(){if(this.hasOwnProperty(_("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(_("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_("properties"))){const t=this.properties,e=[...h(t),...p(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(s)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of i){const i=document.createElement("style"),n=e.litNonce;void 0!==n&&i.setAttribute("nonce",n),i.textContent=s.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const n=(void 0!==s.converter?.toAttribute?s.converter:v).toAttribute(e,s.type);this._$Em=t,null==n?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=i;const o=n.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s,i=!1,n){if(void 0!==t){const o=this.constructor;if(!1===i&&(n=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??b)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:n},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[_("elementProperties")]=new Map,w[_("finalized")]=new Map,x?.({ReactiveElement:w}),(g.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,k=t=>t,A=$.trustedTypes,P=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+E,C=`<${M}>`,I=document,D=()=>I.createComment(""),F=t=>null===t||"object"!=typeof t&&"function"!=typeof t,z=Array.isArray,H="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,U=/>/g,W=RegExp(`>|${H}(?:([^\\s"'>=/]+)(${H}*=${H}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),N=/'/g,j=/"/g,V=/^(?:script|style|textarea|title)$/i,T=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),Y=T(1),X=T(2),L=Symbol.for("lit-noChange"),B=Symbol.for("lit-nothing"),q=new WeakMap,K=I.createTreeWalker(I,129);function G(t,e){if(!z(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==P?P.createHTML(e):e}const Z=(t,e)=>{const s=t.length-1,i=[];let n,o=2===e?"<svg>":3===e?"<math>":"",a=R;for(let e=0;e<s;e++){const s=t[e];let r,d,l=-1,c=0;for(;c<s.length&&(a.lastIndex=c,d=a.exec(s),null!==d);)c=a.lastIndex,a===R?"!--"===d[1]?a=O:void 0!==d[1]?a=U:void 0!==d[2]?(V.test(d[2])&&(n=RegExp("</"+d[2],"g")),a=W):void 0!==d[3]&&(a=W):a===W?">"===d[0]?(a=n??R,l=-1):void 0===d[1]?l=-2:(l=a.lastIndex-d[2].length,r=d[1],a=void 0===d[3]?W:'"'===d[3]?j:N):a===j||a===N?a=W:a===O||a===U?a=R:(a=W,n=void 0);const h=a===W&&t[e+1].startsWith("/>")?" ":"";o+=a===R?s+C:l>=0?(i.push(r),s.slice(0,l)+S+s.slice(l)+E+h):s+E+(-2===l?e:h)}return[G(t,o+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class J{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let n=0,o=0;const a=t.length-1,r=this.parts,[d,l]=Z(t,e);if(this.el=J.createElement(d,s),K.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=K.nextNode())&&r.length<a;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(S)){const e=l[o++],s=i.getAttribute(t).split(E),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:n,name:a[2],strings:s,ctor:"."===a[1]?it:"?"===a[1]?nt:"@"===a[1]?ot:st}),i.removeAttribute(t)}else t.startsWith(E)&&(r.push({type:6,index:n}),i.removeAttribute(t));if(V.test(i.tagName)){const t=i.textContent.split(E),e=t.length-1;if(e>0){i.textContent=A?A.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],D()),K.nextNode(),r.push({type:2,index:++n});i.append(t[e],D())}}}else if(8===i.nodeType)if(i.data===M)r.push({type:2,index:n});else{let t=-1;for(;-1!==(t=i.data.indexOf(E,t+1));)r.push({type:7,index:n}),t+=E.length-1}n++}}static createElement(t,e){const s=I.createElement("template");return s.innerHTML=t,s}}function Q(t,e,s=t,i){if(e===L)return e;let n=void 0!==i?s._$Co?.[i]:s._$Cl;const o=F(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=n:s._$Cl=n),void 0!==n&&(e=Q(t,n._$AS(t,e.values),n,i)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??I).importNode(e,!0);K.currentNode=i;let n=K.nextNode(),o=0,a=0,r=s[0];for(;void 0!==r;){if(o===r.index){let e;2===r.type?e=new et(n,n.nextSibling,this,t):1===r.type?e=new r.ctor(n,r.name,r.strings,this,t):6===r.type&&(e=new at(n,this,t)),this._$AV.push(e),r=s[++a]}o!==r?.index&&(n=K.nextNode(),o++)}return K.currentNode=I,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=B,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),F(t)?t===B||null==t||""===t?(this._$AH!==B&&this._$AR(),this._$AH=B):t!==this._$AH&&t!==L&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>z(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==B&&F(this._$AH)?this._$AA.nextSibling.data=t:this.T(I.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=J.createElement(G(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new tt(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new J(t)),e}k(t){z(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const n of t)i===e.length?e.push(s=new et(this.O(D()),this.O(D()),this,this.options)):s=e[i],s._$AI(n),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=k(t).nextSibling;k(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class st{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,n){this.type=1,this._$AH=B,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=B}_$AI(t,e=this,s,i){const n=this.strings;let o=!1;if(void 0===n)t=Q(this,t,e,0),o=!F(t)||t!==this._$AH&&t!==L,o&&(this._$AH=t);else{const i=t;let a,r;for(t=n[0],a=0;a<n.length-1;a++)r=Q(this,i[s+a],e,a),r===L&&(r=this._$AH[a]),o||=!F(r)||r!==this._$AH[a],r===B?t=B:t!==B&&(t+=(r??"")+n[a+1]),this._$AH[a]=r}o&&!i&&this.j(t)}j(t){t===B?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends st{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===B?void 0:t}}class nt extends st{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==B)}}class ot extends st{constructor(t,e,s,i,n){super(t,e,s,i,n),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??B)===L)return;const s=this._$AH,i=t===B&&s!==B||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==B&&(s===B||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const rt=$.litHtmlPolyfillSupport;rt?.(J,et),($.litHtmlVersions??=[]).push("3.3.2");const dt=globalThis;let lt=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let n=i._$litPart$;if(void 0===n){const t=s?.renderBefore??null;i._$litPart$=n=new et(e.insertBefore(D(),t),t,void 0,s??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return L}};lt._$litElement$=!0,lt.finalized=!0,dt.litElementHydrateSupport?.({LitElement:lt});const ct=dt.litElementPolyfillSupport;ct?.({LitElement:lt}),(dt.litElementVersions??=[]).push("4.2.2");const ht={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:b},pt=(t=ht,e,s)=>{const{kind:i,metadata:n}=s;let o=globalThis.litPropertyMetadata.get(n);if(void 0===o&&globalThis.litPropertyMetadata.set(n,o=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),o.set(s.name,t),"accessor"===i){const{name:i}=s;return{set(s){const n=e.get.call(this);e.set.call(this,s),this.requestUpdate(i,n,t,!0,s)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=s;return function(s){const n=this[i];e.call(this,s),this.requestUpdate(i,n,t,!0,s)}}throw Error("Unsupported decorator location: "+i)};function ut(t){return(e,s)=>"object"==typeof s?pt(t,e,s):((t,e,s)=>{const i=e.hasOwnProperty(s);return e.constructor.createProperty(s,t),i?Object.getOwnPropertyDescriptor(e,s):void 0})(t,e,s)}function gt(t){return ut({...t,state:!0,attribute:!1})}function ft(t,e){return(e,s,i)=>((t,e,s)=>(s.configurable=!0,s.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,s),s))(e,s,{get(){return(e=>e.renderRoot?.querySelector(t)??null)(this)}})}function yt(){return{type:"custom:doodle-plan",floorplans:{main:function(t,e){const s=(new Date).toISOString();return{id:t,name:e,createdAt:s,modifiedAt:s,version:1,nodes:{},walls:{},openings:{},assets:{},zones:{},measurements:[],viewport:{panX:50,panY:50,zoom:1}}}("main","My Floor Plan")},activePlanId:"main"}}class xt{constructor(){this._undoStack=[],this._redoStack=[]}get canUndo(){return this._undoStack.length>0}get canRedo(){return this._redoStack.length>0}push(t){this._undoStack.push(structuredClone(t)),this._undoStack.length>30&&this._undoStack.shift(),this._redoStack=[]}undo(t){const e=this._undoStack.pop();return e?(this._redoStack.push(structuredClone(t)),e):null}redo(t){const e=this._redoStack.pop();return e?(this._undoStack.push(structuredClone(t)),e):null}clear(){this._undoStack=[],this._redoStack=[]}}const _t=10;function vt(t,e,s,i){return{x:(t-s.left-i.panX)/(_t*i.zoom),y:(e-s.top-i.panY)/(_t*i.zoom)}}function bt(t){return Math.max(.1,Math.min(10,t))}function mt(t){return Math.round(t)}function wt(t){return{x:mt(t.x),y:mt(t.y)}}function $t(){return crypto.randomUUID().slice(0,8)}function kt(t,e,s,i=!0){const n=$t(),o={id:n,x:e,y:s,locked:i};return[{...t,nodes:{...t.nodes,[n]:o}},n]}function At(t,e){const s={...t.nodes};delete s[e];const i={},n=new Set;for(const[s,o]of Object.entries(t.walls))o.startNodeId===e||o.endNodeId===e?n.add(s):i[s]=o;const o={...t.openings};for(const[e,s]of Object.entries(t.openings))n.has(s.wallId)&&delete o[e];return{...t,nodes:s,walls:i,openings:o}}function Pt(t,e,s,i){const n=t.nodes[e];return n?{...t,nodes:{...t.nodes,[e]:{...n,x:s,y:i}}}:t}function St(t,e,s,i=15,n="solid"){const o=$t(),a={id:o,startNodeId:e,endNodeId:s,thickness:i,material:n,openingIds:[]};return[{...t,walls:{...t.walls,[o]:a}},o]}function Et(t,e){const s={...t.walls},i=s[e];delete s[e];const n={...t.openings};if(i)for(const t of i.openingIds)delete n[t];return{...t,walls:s,openings:n}}function Mt(t,e,s,i,n=[]){let o=null,a=i;for(const i of Object.values(t.nodes)){if(n.includes(i.id))continue;const t=Math.hypot(i.x-e,i.y-s);t<a&&(a=t,o=i)}return o}function Ct(t,e){const s=t.walls[e];if(!s)return t;const i=function(t,e){const s=t.walls[e];if(!s)return 0;const i=t.nodes[s.startNodeId],n=t.nodes[s.endNodeId];return i&&n?Math.hypot(n.x-i.x,n.y-i.y):0}(t,e);let n={...t.openings};for(const t of s.openingIds){const e=n[t];if(!e)continue;const s=e.width/2,o=Math.max(s,Math.min(i-s,e.offset));o!==e.offset&&(n={...n,[t]:{...e,offset:o}})}return{...t,openings:n}}function It(t,e){return Math.hypot(e.x-t.x,e.y-t.y)}function Dt(t,e){return{x:(t.x+e.x)/2,y:(t.y+e.y)/2}}function Ft(t){const e=Math.hypot(t.x,t.y);return 0===e?{x:1,y:0}:{x:t.x/e,y:t.y/e}}function zt(t){return{x:-t.y,y:t.x}}function Ht(t,e){return t.x*e.x+t.y*e.y}function Rt(t,e){return{x:t.x+e.x,y:t.y+e.y}}function Ot(t,e){return{x:t.x-e.x,y:t.y-e.y}}function Ut(t,e){return{x:t.x*e,y:t.y*e}}function Wt(t,e,s){const i=function(t,e,s){const i=Ot(s,e),n=Ht(i,i);return 0===n?0:Math.max(0,Math.min(1,Ht(Ot(t,e),i)/n))}(t,e,s);return Rt(e,Ut(Ot(s,e),i))}function Nt(t,e,s){return It(t,Wt(t,e,s))}function jt(t,e,s){const i=zt(Ft(Ot(e,t))),n=s/2;return[Rt(t,Ut(i,n)),Rt(e,Ut(i,n)),Rt(e,Ut(i,-n)),Rt(t,Ut(i,-n))]}function Vt(t){const e=t.length;if(0===e)return{x:0,y:0};let s=0,i=0,n=function(t){let e=0;const s=t.length;for(let i=0;i<s;i++){const n=(i+1)%s;e+=t[i].x*t[n].y-t[n].x*t[i].y}return e/2}(t);if(0===n){let s=0,i=0;return t.forEach(t=>{s+=t.x,i+=t.y}),{x:s/e,y:i/e}}for(let n=0;n<e;n++){const o=(n+1)%e,a=t[n].x*t[o].y-t[o].x*t[n].y;s+=(t[n].x+t[o].x)*a,i+=(t[n].y+t[o].y)*a}return{x:s/(6*n),y:i/(6*n)}}function Tt(t,e){return s=>{const i=s.walls[t];if(!i)return s;const n=s.nodes[i.startNodeId],o=s.nodes[i.endNodeId];if(!n||!o)return s;const{newStart:a,newEnd:r}=function(t,e,s){const i=zt(Ft(Ot(e,t))),n=Ht(s,i);return{newStart:Rt(t,Ut(i,n)),newEnd:Rt(e,Ut(i,n))}}({x:n.x,y:n.y},{x:o.x,y:o.y},e);let d=Pt(s,i.startNodeId,a.x,a.y);return d=Pt(d,i.endNodeId,r.x,r.y),d=Ct(d,t),d}}function Yt(t,e,s){return i=>i.nodes[t]?Pt(i,t,e,s):i}class Xt{constructor(t,e,s,i,n,o){this._getPlan=t,this._getView=e,this._commit=s,this._setHover=i,this._setSelected=n,this._getSvgRect=o,this._drag=null,this._svgRect=null}onPointerDown(t){const e=this._getView(),s=this._getPlan();this._svgRect=this._getSvgRect();const i=vt(t.clientX,t.clientY,this._svgRect,e),n=t.target,o=n.getAttribute("data-id"),a=n.getAttribute("data-type");if(o)if("node"===a){const e=s.nodes[o];if(!e)return;this._setSelected(new Set([o]));const n=e.locked?function(t,e){return Object.values(t.walls).filter(t=>t.startNodeId===e||t.endNodeId===e)}(s,o).flatMap(t=>[t.startNodeId,t.endNodeId]):[],a=[...new Set(n)];this._drag={type:"node",id:o,startPt:i,lastPt:i,connectedNodeIds:a},t.target.setPointerCapture(t.pointerId)}else"wall-midpoint"===a?(this._setSelected(new Set([o])),this._drag={type:"wall-midpoint",id:o,startPt:i,lastPt:i},t.target.setPointerCapture(t.pointerId)):"wall"===a&&this._setSelected(new Set([o]));else this._setSelected(new Set)}onPointerMove(t){if(!this._drag||!this._svgRect)return;const e=this._getView(),s=vt(t.clientX,t.clientY,this._svgRect,e),i={x:s.x-this._drag.lastPt.x,y:s.y-this._drag.lastPt.y};if(this._drag.lastPt=s,"node"===this._drag.type){const t=this._getPlan().nodes[this._drag.id];if(!t)return;t.locked&&this._drag.connectedNodeIds,this._commit(Yt(this._drag.id,s.x,s.y))}else"wall-midpoint"===this._drag.type&&this._commit(Tt(this._drag.id,i))}onPointerUp(t){this._drag=null}onPointerMoveHover(t){if(this._drag)return;const e=t.target.getAttribute("data-id");this._setHover(e)}ghostSvg(){return null}}function Lt(t,e){const s=e.x-t.x,i=e.y-t.y,n=Math.atan2(i,s)*(180/Math.PI),{angle:o,snapped:a}=function(t){const e=(t%360+360)%360,s=90*Math.round(e/90);return Math.abs(e-s)<=5?{angle:s%360,snapped:!0}:{angle:e,snapped:!1}}(n);if(!a)return{point:e,snapped:!1};const r=Math.hypot(s,i),d=o*(Math.PI/180);return{point:{x:t.x+Math.cos(d)*r,y:t.y+Math.sin(d)*r},snapped:!0}}function Bt(t,e,s,i){const n=Ot(s,e),o=Math.hypot(n.x,n.y);if(0===o)return 0;const a=Ft(n),r=Ht(Ot(t,e),a),d=i/2;return Math.max(d,Math.min(o-d,r))}function qt(t,e,s){const i=Ot(e,t);return 0===Math.hypot(i.x,i.y)?t:Rt(t,Ut(Ft(i),s))}class Kt{constructor(t,e,s,i){this._getPlan=t,this._getView=e,this._commit=s,this._getSvgRect=i,this._chain=[],this._cursor={x:0,y:0},this._snapped=!1,this._svgRect=null}onPointerMove(t){this._svgRect=this._getSvgRect();const e=this._getView();let s=wt(vt(t.clientX,t.clientY,this._svgRect,e));if(this._chain.length>0){const t=this._getPlan().nodes[this._chain[this._chain.length-1]];if(t){const e=Lt({x:t.x,y:t.y},s);e.snapped?(s=wt(e.point),this._snapped=!0):this._snapped=!1}}this._cursor=s}onPointerDown(t){if(0!==t.button)return;this._svgRect=this._getSvgRect();const e=this._getView(),s=this._getPlan();let i=wt(vt(t.clientX,t.clientY,this._svgRect,e));if(this._chain.length>0){const t=s.nodes[this._chain[this._chain.length-1]];if(t){const e=Lt({x:t.x,y:t.y},i);e.snapped&&(i=wt(e.point))}}const n=Mt(s,i.x,i.y,10),o=n?.id??null;if(this._chain.length>=2&&o===this._chain[0])return this._commit(t=>{const[e]=St(t,this._chain[this._chain.length-1],this._chain[0]);return e}),void(this._chain=[]);let a;if(o)a=o;else{let t=s;[t,a]=kt(t,i.x,i.y,!0),this._commit(t=>{const[e]=kt(t,i.x,i.y,!0);return e});const e=this._getPlan(),n=Object.values(e.nodes).find(t=>Math.abs(t.x-i.x)<.5&&Math.abs(t.y-i.y)<.5);if(!n)return;a=n.id}if(this._chain.length>0){const t=this._chain[this._chain.length-1];this._commit(e=>{const[s]=St(e,t,a);return s})}this._chain.push(a)}onDoubleClick(t){this._chain=[]}onKeyDown(t){"Escape"===t.key&&(this._chain=[])}deactivate(){this._chain=[]}ghostSvg(){if(0===this._chain.length)return null;const t=this._getPlan().nodes[this._chain[this._chain.length-1]];if(!t)return null;const e=jt({x:t.x,y:t.y},this._cursor,15).map(t=>`${(t.x*_t).toFixed(1)},${(t.y*_t).toFixed(1)}`).join(" "),s=this._snapped?X`
          <g class="dp-snap-icon" transform="translate(${(this._cursor.x*_t).toFixed(1)}, ${(this._cursor.y*_t).toFixed(1)})">
            <line x1="0" y1="-8" x2="0" y2="0" />
            <line x1="0" y1="0" x2="8" y2="0" />
          </g>`:null;return X`
      <polygon points=${e} class="dp-ghost-wall" />
      ${s}
    `}}class Gt{constructor(t,e,s,i,n,o){this._openingType=t,this._openingWidth=e,this._getPlan=s,this._getView=i,this._commit=n,this._getSvgRect=o,this._hovered=null,this._svgRect=null}onPointerMove(t){this._svgRect=this._getSvgRect();const e=this._getView(),s=this._getPlan(),i=vt(t.clientX,t.clientY,this._svgRect,e);let n=null,o=20;for(const t of Object.values(s.walls)){const e=s.nodes[t.startNodeId],a=s.nodes[t.endNodeId];if(!e||!a)continue;const r={x:e.x,y:e.y},d={x:a.x,y:a.y},l=Nt(i,r,d);if(l<o){o=l;const e=Bt(i,r,d,this._openingWidth),s=qt(r,d,e);n={wallId:t.id,offset:e,pt:s}}}this._hovered=n}onPointerDown(t){if(0!==t.button||!this._hovered)return;const{wallId:e,offset:s}=this._hovered;this._commit(function(t,e,s,i,n="left"){return o=>{const a=o.walls[t];if(!a)return o;const r=$t(),d={id:r,wallId:t,type:e,offset:s,width:i,swingDirection:n,swingAngle:90},l={...a,openingIds:[...a.openingIds,r]};let c={...o,walls:{...o.walls,[t]:l},openings:{...o.openings,[r]:d}};return c=Ct(c,t),c}}(e,this._openingType,s,this._openingWidth)),this._hovered=null}ghostSvg(){if(!this._hovered)return null;const t=this._getPlan(),e=t.walls[this._hovered.wallId];if(!e)return null;const s=t.nodes[e.startNodeId],i=t.nodes[e.endNodeId];if(!s||!i)return null;const n={x:s.x,y:s.y},o=Ft(Ot({x:i.x,y:i.y},n)),a=zt(o),r=this._openingWidth/2,d=e.thickness/2,l=this._hovered.pt,c=Rt(l,Ut(o,-r)),h=Rt(l,Ut(o,r)),p=[Rt(c,Ut(a,d)),Rt(h,Ut(a,d)),Rt(h,Ut(a,-d)),Rt(c,Ut(a,-d))].map(t=>`${(t.x*_t).toFixed(1)},${(t.y*_t).toFixed(1)}`).join(" ");return X`
      <polygon points=${p} style="fill:var(--dp-mint);fill-opacity:0.5;stroke:var(--dp-select);stroke-width:2px;stroke-dasharray:5 3;" />
    `}}const Zt=2;class Jt{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,s){this._$Ct=t,this._$AM=e,this._$Ci=s}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}class Qt extends Jt{constructor(t){if(super(t),this.it=B,t.type!==Zt)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===B||null==t)return this._t=void 0,this.it=t;if(t===L)return t;if("string"!=typeof t)throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;const e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}}Qt.directiveName="unsafeHTML",Qt.resultType=1;class te extends Qt{}te.directiveName="unsafeSVG",te.resultType=2;const ee=(t=>(...e)=>({_$litDirective$:t,values:e}))(te);function se(t,e){return t.minX<e.maxX&&t.maxX>e.minX&&t.minY<e.maxY&&t.maxY>e.minY}function ie(t,e){const s=t.map(t=>t.x*e.x+t.y*e.y);return[Math.min(...s),Math.max(...s)]}function ne(t){const e=[];for(let s=0;s<t.length;s++){const i=(s+1)%t.length,n=t[i].x-t[s].x,o=t[i].y-t[s].y,a=Math.hypot(n,o)||1;e.push({x:-o/a,y:n/a})}return e}function oe(t,e){const s=[...ne(t),...ne(e)];for(const i of s){const[s,n]=ie(t,i),[o,a]=ie(e,i);if(n<=o||a<=s)return!1}return!0}function ae(t,e){const s=e[t.startNodeId],i=e[t.endNodeId];return s&&i?jt({x:s.x,y:s.y},{x:i.x,y:i.y},t.thickness):null}class re{constructor(t=50){this._cells=new Map,this._cellSize=t}_key(t,e){return`${t},${e}`}insert(t,e){const s=this._cellSize,i=Math.floor(e.minX/s),n=Math.floor(e.minY/s),o=Math.floor(e.maxX/s),a=Math.floor(e.maxY/s);for(let e=i;e<=o;e++)for(let s=n;s<=a;s++){const i=this._key(e,s);this._cells.has(i)||this._cells.set(i,[]),this._cells.get(i).push(t)}}query(t){const e=this._cellSize,s=Math.floor(t.minX/e),i=Math.floor(t.minY/e),n=Math.floor(t.maxX/e),o=Math.floor(t.maxY/e),a=new Set;for(let t=s;t<=n;t++)for(let e=i;e<=o;e++)for(const s of this._cells.get(this._key(t,e))??[])a.add(s);return[...a]}clear(){this._cells.clear()}}function de(t,e,s){if(t.attachedWallId)return!1;const i=new re(50),n=function(t){const e=t.width/2,s=t.height/2;return{minX:t.x-e,minY:t.y-s,maxX:t.x+e,maxY:t.y+s}}(t);for(const[t,n]of Object.entries(e)){const e=ae(n,s);if(!e)continue;const o={minX:Math.min(...e.map(t=>t.x)),minY:Math.min(...e.map(t=>t.y)),maxX:Math.max(...e.map(t=>t.x)),maxY:Math.max(...e.map(t=>t.y))};i.insert(t,o)}const o=i.query(n),a=function(t){const e=t.width/2,s=t.height/2,i=Math.cos(t.rotation*Math.PI/180),n=Math.sin(t.rotation*Math.PI/180);return[[-e,-s],[e,-s],[e,s],[-e,s]].map(([e,s])=>({x:t.x+e*i-s*n,y:t.y+e*n+s*i}))}(t);for(const t of o){const i=e[t];if(!i)continue;const o=ae(i,s);if(o&&(se(n,{minX:Math.min(...o.map(t=>t.x)),minY:Math.min(...o.map(t=>t.y)),maxX:Math.max(...o.map(t=>t.x)),maxY:Math.max(...o.map(t=>t.y))})&&oe(a,o)))return!0}return!1}const le=["#b8f5d840","#ffd6b840","#b8d6ff40","#e8b8ff40","#ffe4b840","#d4f5b840","#ffb8d640","#b8ffd640"];function ce(t,e){let s=!1;const i=e.length;for(let n=0,o=i-1;n<i;o=n++){const i=e[n].x,a=e[n].y,r=e[o].x,d=e[o].y;a>t.y!=d>t.y&&t.x<(r-i)*(t.y-a)/(d-a)+i&&(s=!s)}return s}function he(t){const e=new Map;for(const s of Object.values(t.walls)){const t=s.startNodeId,i=s.endNodeId;e.has(t)||e.set(t,[]),e.has(i)||e.set(i,[]),e.get(t).push(i),e.get(i).push(t)}const s=function(t){const e=[],s=new Set;function i(s,n,o,a){for(const r of t.get(n)??[]){const t=[n,r].sort().join("|");if(!a.has(t)){if(r===s&&o.length>=3)return void e.push([...o]);o.includes(r)||r===s||(a.add(t),o.push(r),i(s,r,o,a),o.pop(),a.delete(t))}}}for(const e of t.keys())s.has(e)||(i(e,e,[e],new Set),s.add(e));const n=new Set;return e.filter(t=>{const e=t.indexOf(t.reduce((t,e)=>t<e?t:e)),s=[...t.slice(e),...t.slice(0,e)],i=[s[0],...s.slice(1).reverse()],o=(s.join(",")<i.join(",")?s:i).join(",");return!n.has(o)&&(n.add(o),!0)})}(e),i=new Map;for(const e of Object.values(t.zones)){const t=[...e.nodeIds].sort().join(",");i.set(t,e)}const n={};let o=0;for(const e of s){const s=[...e].sort().join(","),a=i.get(s),r=e.map(e=>{const s=t.nodes[e];return{x:s?.x??0,y:s?.y??0}}),d=a?.id??$t();n[d]={id:d,nodeIds:e,polygon:r,label:a?.label??`Room ${Object.keys(n).length+1}`,haAreaId:a?.haAreaId,color:a?.color??le[o%le.length]},o++}return n}function pe(t,e,s,i,n,o="static"){return a=>{const r=$t(),d=function(t,e){for(const s of Object.values(t.zones))if(ce(e,s.polygon))return s.id;return null}(a,{x:e,y:s})??void 0,l={id:r,symbolId:t,x:e,y:s,width:i,height:n,rotation:0,assetType:o,zoneId:d};return{...a,assets:{...a.assets,[r]:l}}}}class ue{constructor(t,e,s,i,n,o){this._def=t,this._getPlan=e,this._getView=s,this._commit=i,this._getSvgRect=n,this._onDone=o,this._cursor={x:0,y:0},this._svgRect=null}onPointerMove(t){this._svgRect=this._getSvgRect();const e=this._getView(),s=vt(t.clientX,t.clientY,this._svgRect,e);this._cursor=wt(s)}onPointerDown(t){if(0!==t.button)return;const{id:e,defaultWidth:s,defaultHeight:i}=this._def;this._commit(pe(e,this._cursor.x,this._cursor.y,s,i)),this._onDone()}ghostSvg(){const t=this._getPlan(),{id:e,defaultWidth:s,defaultHeight:i,svgContent:n}=this._def,o=de({x:this._cursor.x,y:this._cursor.y,width:s,height:i,rotation:0},t.walls,t.nodes),a=s/100*_t,r=i/100*_t,d=`translate(${(this._cursor.x*_t).toFixed(1)},${(this._cursor.y*_t).toFixed(1)}) scale(${a.toFixed(3)},${r.toFixed(3)})`,l=o?"#ff4444":"#44cc88";return X`
      <g opacity="0.7" pointer-events="none">
        <g transform=${d} style="fill:${l};stroke:${l};stroke-width:1px;">
          ${ee(n)}
        </g>
      </g>
    `}}class ge{constructor(t,e,s,i){this._getPlan=t,this._getView=e,this._commit=s,this._getSvgRect=i,this._startPt=null,this._cursor={x:0,y:0},this._svgRect=null}_snapToNode(t){const e=Mt(this._getPlan(),t.x,t.y,8);return e?{x:e.x,y:e.y}:t}onPointerMove(t){this._svgRect=this._getSvgRect();const e=this._getView(),s=vt(t.clientX,t.clientY,this._svgRect,e);this._cursor=this._snapToNode(wt(s))}onPointerDown(t){if(0===t.button)if(this._startPt){const t=this._startPt,e=this._cursor,s=It(t,e);this._commit(i=>{const n={id:$t(),startPoint:t,endPoint:e,distanceCm:Math.round(s)};return{...i,measurements:[...i.measurements,n]}}),this._startPt=null}else this._startPt=this._cursor}onKeyDown(t){"Escape"===t.key&&(this._startPt=null)}deactivate(){this._startPt=null}ghostSvg(){if(!this._startPt)return null;const t=this._startPt,e=this._cursor,s=It(t,e).toFixed(0),i=((t.x+e.x)/2*_t).toFixed(1),n=((t.y+e.y)/2*_t-12).toFixed(1);return X`
      <g pointer-events="none">
        <line
          x1=${(t.x*_t).toFixed(1)} y1=${(t.y*_t).toFixed(1)}
          x2=${(e.x*_t).toFixed(1)} y2=${(e.y*_t).toFixed(1)}
          style="stroke:var(--dp-select);stroke-width:2px;stroke-dasharray:5 3;"
        />
        <circle cx=${(t.x*_t).toFixed(1)} cy=${(t.y*_t).toFixed(1)} r="4" style="fill:var(--dp-select);"/>
        <circle cx=${(e.x*_t).toFixed(1)} cy=${(e.y*_t).toFixed(1)} r="4" style="fill:var(--dp-select);"/>
        <rect x=${(parseFloat(i)-22).toFixed(1)} y=${(parseFloat(n)-9).toFixed(1)} width="44" height="16" rx="3"
          style="fill:var(--dp-label-bg);stroke:var(--dp-select);stroke-width:1px;"/>
        <text x=${i} y=${n} text-anchor="middle" dominant-baseline="middle"
          style="font-size:10px;font-family:monospace;fill:var(--dp-outline);font-weight:700;"
        >${s} cm</text>
      </g>
    `}}class fe{constructor(t,e,s,i,n,o){this._getPlan=t,this._getView=e,this._commit=s,this._updateView=i,this._undo=n,this._redo=o,this._openingMode=null,this._assetMode=null,this._panStart=null,this._pinch=null,this._activePointers=new Map,this._onPointerDown=t=>{this._activePointers.set(t.pointerId,t),this._updateView({gridVisible:!0});const e=this._getView();if(2===this._activePointers.size){const t=[...this._activePointers.values()];return this._pinch=this._getPinch(t[0],t[1]),void(this._panStart=null)}if(1===t.button||0===t.button&&t.altKey)return this._panStart={clientX:t.clientX,clientY:t.clientY,panX:e.panX,panY:e.panY},void this._svg.setPointerCapture(t.pointerId);"select"===e.mode?this._selectMode.onPointerDown(t):"draw-wall"===e.mode?this._drawWallMode.onPointerDown(t):"draw-door"===e.mode||"draw-window"===e.mode?this._openingMode?.onPointerDown(t):"place-asset"===e.mode?this._assetMode?.onPointerDown(t):"measure"===e.mode&&this._measureMode.onPointerDown(t)},this._onPointerMove=t=>{this._activePointers.set(t.pointerId,t);const e=this._getView();if(2===this._activePointers.size&&this._pinch){const t=[...this._activePointers.values()],s=this._getPinch(t[0],t[1]),i=s.dist/(this._pinch.dist||1),n=bt(e.zoom*i),o=n/e.zoom;return this._updateView({zoom:n,panX:s.midX-(this._pinch.midX-e.panX)*o,panY:s.midY-(this._pinch.midY-e.panY)*o}),void(this._pinch=s)}if(this._panStart){const e=t.clientX-this._panStart.clientX,s=t.clientY-this._panStart.clientY;return void this._updateView({panX:this._panStart.panX+e,panY:this._panStart.panY+s})}"select"===e.mode?this._selectMode.onPointerMove(t):"draw-wall"===e.mode?(this._drawWallMode.onPointerMove(t),this._updateView({gridVisible:!0})):"draw-door"===e.mode||"draw-window"===e.mode?(this._openingMode?.onPointerMove(t),this._updateView({gridVisible:e.gridVisible})):"place-asset"===e.mode?(this._assetMode?.onPointerMove(t),this._updateView({gridVisible:e.gridVisible})):"measure"===e.mode&&(this._measureMode.onPointerMove(t),this._updateView({gridVisible:e.gridVisible}))},this._onPointerUp=t=>{if(this._activePointers.delete(t.pointerId),this._activePointers.size<2&&(this._pinch=null),this._updateView({gridVisible:!1}),this._panStart)return void(this._panStart=null);"select"===this._getView().mode&&this._selectMode.onPointerUp(t)},this._onWheel=t=>{t.preventDefault();const e=this._getView(),s=this._svg.getBoundingClientRect(),i=t.clientX-s.left,n=t.clientY-s.top,o=t.deltaY<0?1.1:1/1.1,a=bt(e.zoom*o),r=a/e.zoom;this._updateView({zoom:a,panX:i-(i-e.panX)*r,panY:n-(n-e.panY)*r})},this._onDblClick=t=>{"draw-wall"===this._getView().mode&&this._drawWallMode.onDoubleClick(t)},this._onKeyDown=t=>{const e=t.target.tagName;if("INPUT"!==e&&"TEXTAREA"!==e)if(!t.ctrlKey&&!t.metaKey||t.shiftKey||"z"!==t.key.toLowerCase())if((t.ctrlKey||t.metaKey)&&("y"===t.key.toLowerCase()||t.shiftKey&&"z"===t.key.toLowerCase()))t.preventDefault(),this._redo();else if("Escape"===t.key){const e=this._getView();"draw-wall"===e.mode?this._drawWallMode.onKeyDown(t):"measure"===e.mode?this._measureMode.onKeyDown(t):this._updateView({selectedIds:new Set})}else"Delete"!==t.key&&"Backspace"!==t.key||this._deleteSelected();else t.preventDefault(),this._undo()};const a=()=>this._svg.getBoundingClientRect();this._selectMode=new Xt(t,e,s,t=>this._updateView({hoveredId:t}),t=>this._updateView({selectedIds:t}),a),this._drawWallMode=new Kt(t,e,s,a),this._measureMode=new ge(t,e,s,a)}attach(t){this._svg=t,t.addEventListener("pointerdown",this._onPointerDown),t.addEventListener("pointermove",this._onPointerMove),t.addEventListener("pointerup",this._onPointerUp),t.addEventListener("pointercancel",this._onPointerUp),t.addEventListener("wheel",this._onWheel,{passive:!1}),t.addEventListener("dblclick",this._onDblClick),window.addEventListener("keydown",this._onKeyDown)}detach(){this._svg?.removeEventListener("pointerdown",this._onPointerDown),this._svg?.removeEventListener("pointermove",this._onPointerMove),this._svg?.removeEventListener("pointerup",this._onPointerUp),this._svg?.removeEventListener("pointercancel",this._onPointerUp),this._svg?.removeEventListener("wheel",this._onWheel),this._svg?.removeEventListener("dblclick",this._onDblClick),window.removeEventListener("keydown",this._onKeyDown)}getGhostSvg(){const t=this._getView();let e=null;return"draw-wall"===t.mode?e=this._drawWallMode.ghostSvg():"draw-door"===t.mode||"draw-window"===t.mode?e=this._openingMode?.ghostSvg()??null:"place-asset"===t.mode?e=this._assetMode?.ghostSvg()??null:"measure"===t.mode&&(e=this._measureMode.ghostSvg()),e??void 0}switchMode(t,e){const s=this._getView().mode;if("draw-wall"===s&&this._drawWallMode.deactivate(),"measure"===s&&this._measureMode.deactivate(),"place-asset"===s&&(this._assetMode=null),"draw-door"!==t&&"draw-window"!==t||this._openingMode)"draw-door"!==t&&"draw-window"!==t&&(this._openingMode=null);else{const e="draw-door"===t?"door":"window",s="door"===e?90:100;this._openingMode=new Gt(e,s,this._getPlan,this._getView,this._commit,()=>this._svg.getBoundingClientRect())}"place-asset"===t&&e&&(this._assetMode=new ue(e,this._getPlan,this._getView,this._commit,()=>this._svg.getBoundingClientRect(),()=>this.switchMode("select"))),this._updateView({mode:t,selectedIds:new Set})}_deleteSelected(){const t=this._getView();if(0===t.selectedIds.size)return;const e=[...t.selectedIds];this._commit(t=>{let s=t;for(const t of e)if(s.nodes[t])s=At(s,t);else if(s.walls[t])s=Et(s,t);else if(s.assets[t]){const e={...s.assets};delete e[t],s={...s,assets:e}}return s}),this._updateView({selectedIds:new Set})}_getPinch(t,e){return{dist:Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY),midX:(t.clientX+e.clientX)/2,midY:(t.clientY+e.clientY)/2}}}function ye(t,e){return t.map(t=>`${(t.x*_t).toFixed(1)},${(t.y*_t).toFixed(1)}`).join(" ")}const xe={sofa:'\n    <rect x="-48" y="-18" width="96" height="36" rx="8" class="dp-asset-body"/>\n    <rect x="-48" y="-28" width="20" height="20" rx="6" class="dp-asset-body"/>\n    <rect x="28"  y="-28" width="20" height="20" rx="6" class="dp-asset-body"/>\n    <rect x="-48" y="-18" width="96" height="10" rx="4" class="dp-asset-detail"/>\n  ',armchair:'\n    <rect x="-30" y="-22" width="60" height="44" rx="8" class="dp-asset-body"/>\n    <rect x="-30" y="-22" width="14" height="44" rx="6" class="dp-asset-body"/>\n    <rect x="16"  y="-22" width="14" height="44" rx="6" class="dp-asset-body"/>\n    <rect x="-16" y="-22" width="32" height="14" rx="4" class="dp-asset-detail"/>\n  ',bed_single:'\n    <rect x="-28" y="-46" width="56" height="92" rx="6" class="dp-asset-body"/>\n    <rect x="-28" y="-46" width="56" height="22" rx="6" class="dp-asset-detail"/>\n    <ellipse cx="0" cy="8" rx="20" ry="26" class="dp-asset-accent"/>\n  ',bed_double:'\n    <rect x="-44" y="-46" width="88" height="92" rx="6" class="dp-asset-body"/>\n    <rect x="-44" y="-46" width="88" height="22" rx="6" class="dp-asset-detail"/>\n    <ellipse cx="-15" cy="8" rx="16" ry="26" class="dp-asset-accent"/>\n    <ellipse cx="15"  cy="8" rx="16" ry="26" class="dp-asset-accent"/>\n  ',dining_table:'\n    <rect x="-44" y="-28" width="88" height="56" rx="4" class="dp-asset-body"/>\n    <rect x="-44" y="-38" width="88" height="10" rx="2" class="dp-asset-detail"/>\n    <rect x="-44" y="28"  width="88" height="10" rx="2" class="dp-asset-detail"/>\n    <rect x="-54" y="-28" width="10" height="56" rx="2" class="dp-asset-detail"/>\n    <rect x="44"  y="-28" width="10" height="56" rx="2" class="dp-asset-detail"/>\n  ',chair:'\n    <rect x="-18" y="-18" width="36" height="36" rx="4" class="dp-asset-body"/>\n    <rect x="-18" y="-28" width="36" height="12" rx="4" class="dp-asset-detail"/>\n  ',desk:'\n    <rect x="-46" y="-24" width="92" height="48" rx="4" class="dp-asset-body"/>\n    <rect x="-46" y="-24" width="28" height="48" rx="3" class="dp-asset-detail"/>\n    <rect x="-46" y="-24" width="92" height="10" rx="2" class="dp-asset-accent"/>\n  ',wardrobe:'\n    <rect x="-40" y="-46" width="80" height="92" rx="4" class="dp-asset-body"/>\n    <line x1="0" y1="-46" x2="0" y2="46" class="dp-asset-outline"/>\n    <circle cx="-10" cy="0" r="3" class="dp-asset-detail"/>\n    <circle cx="10"  cy="0" r="3" class="dp-asset-detail"/>\n  ',bookshelf:'\n    <rect x="-40" y="-44" width="80" height="88" rx="3" class="dp-asset-body"/>\n    <line x1="-40" y1="-22" x2="40" y2="-22" class="dp-asset-outline"/>\n    <line x1="-40" y1="0"   x2="40" y2="0"   class="dp-asset-outline"/>\n    <line x1="-40" y1="22"  x2="40" y2="22"  class="dp-asset-outline"/>\n    <rect x="-36" y="-42" width="8"  height="18" rx="1" class="dp-asset-accent"/>\n    <rect x="-24" y="-42" width="12" height="18" rx="1" class="dp-asset-accent"/>\n    <rect x="-8"  y="-42" width="6"  height="18" rx="1" class="dp-asset-accent"/>\n  ',coffee_table:'\n    <rect x="-36" y="-22" width="72" height="44" rx="12" class="dp-asset-body"/>\n    <rect x="-30" y="-16" width="60" height="32" rx="8"  class="dp-asset-detail"/>\n  ',tv_unit:'\n    <rect x="-46" y="-16" width="92" height="32" rx="3" class="dp-asset-body"/>\n    <line x1="-20" y1="-16" x2="-20" y2="16" class="dp-asset-outline"/>\n    <line x1="20"  y1="-16" x2="20"  y2="16" class="dp-asset-outline"/>\n  ',bathtub:'\n    <rect x="-42" y="-22" width="84" height="44" rx="20" class="dp-asset-body"/>\n    <rect x="-36" y="-16" width="72" height="32" rx="16" class="dp-asset-detail"/>\n    <circle cx="32" cy="0" r="6" class="dp-asset-accent"/>\n  ',toilet:'\n    <rect x="-12" y="-42" width="24" height="20" rx="3" class="dp-asset-body"/>\n    <ellipse cx="0" cy="10" rx="22" ry="30" class="dp-asset-body"/>\n    <ellipse cx="0" cy="10" rx="15" ry="22" class="dp-asset-detail"/>\n  ',sink:'\n    <rect x="-24" y="-22" width="48" height="44" rx="6" class="dp-asset-body"/>\n    <ellipse cx="0" cy="4" rx="16" ry="14" class="dp-asset-detail"/>\n    <circle cx="0" cy="4" r="3" class="dp-asset-accent"/>\n    <rect x="-3" y="-22" width="6" height="12" rx="2" class="dp-asset-accent"/>\n  '},_e={fridge:'\n    <rect x="-22" y="-46" width="44" height="92" rx="4" class="dp-asset-body"/>\n    <line x1="-22" y1="-10" x2="22" y2="-10" class="dp-asset-outline"/>\n    <rect x="-4" y="-36" width="8" height="20" rx="2" class="dp-asset-detail"/>\n    <rect x="-4" y="2"   width="8" height="32" rx="2" class="dp-asset-detail"/>\n  ',washing_machine:'\n    <rect x="-28" y="-28" width="56" height="56" rx="4" class="dp-asset-body"/>\n    <circle cx="0" cy="4" r="20" class="dp-asset-detail"/>\n    <circle cx="0" cy="4" r="14" class="dp-asset-accent"/>\n    <circle cx="0" cy="4" r="4"  class="dp-asset-body"/>\n    <rect x="-10" y="-26" width="6" height="6" rx="2" class="dp-asset-accent"/>\n  ',dishwasher:'\n    <rect x="-26" y="-36" width="52" height="72" rx="4" class="dp-asset-body"/>\n    <line x1="-26" y1="-14" x2="26" y2="-14" class="dp-asset-outline"/>\n    <rect x="-16" y="-30" width="32" height="10" rx="2" class="dp-asset-detail"/>\n  ',oven_stove:'\n    <rect x="-34" y="-34" width="68" height="68" rx="4" class="dp-asset-body"/>\n    <rect x="-28" y="-10" width="56" height="40" rx="3" class="dp-asset-detail"/>\n    <circle cx="-18" cy="-20" r="8"  class="dp-asset-accent"/>\n    <circle cx="0"   cy="-20" r="8"  class="dp-asset-accent"/>\n    <circle cx="18"  cy="-20" r="8"  class="dp-asset-accent"/>\n  ',microwave:'\n    <rect x="-32" y="-18" width="64" height="36" rx="4" class="dp-asset-body"/>\n    <rect x="-28" y="-14" width="42" height="28" rx="2" class="dp-asset-detail"/>\n    <rect x="18"  y="-14" width="10" height="28" rx="2" class="dp-asset-accent"/>\n  ',ac_unit:'\n    <rect x="-42" y="-16" width="84" height="32" rx="6" class="dp-asset-body"/>\n    <line x1="-30" y1="-4" x2="30" y2="-4" class="dp-asset-outline"/>\n    <line x1="-30" y1="4"  x2="30" y2="4"  class="dp-asset-outline"/>\n    <circle cx="-36" cy="0" r="5" class="dp-asset-accent"/>\n    <circle cx="36"  cy="0" r="5" class="dp-asset-accent"/>\n  ',tv:'\n    <rect x="-44" y="-28" width="88" height="50" rx="4" class="dp-asset-body"/>\n    <rect x="-40" y="-24" width="80" height="40" rx="2" class="dp-asset-detail"/>\n    <rect x="-6"  y="22"  width="12" height="8"  rx="2" class="dp-asset-body"/>\n    <rect x="-18" y="30"  width="36" height="6"  rx="3" class="dp-asset-body"/>\n  ',computer:'\n    <rect x="-32" y="-26" width="64" height="42" rx="3" class="dp-asset-body"/>\n    <rect x="-28" y="-22" width="56" height="34" rx="2" class="dp-asset-detail"/>\n    <rect x="-4"  y="16"  width="8"  height="6"  rx="1" class="dp-asset-body"/>\n    <rect x="-18" y="22"  width="36" height="5"  rx="2" class="dp-asset-body"/>\n  ',printer:'\n    <rect x="-28" y="-16" width="56" height="32" rx="4" class="dp-asset-body"/>\n    <rect x="-22" y="-12" width="44" height="8"  rx="2" class="dp-asset-detail"/>\n    <rect x="-22" y="4"   width="44" height="8"  rx="2" class="dp-asset-detail"/>\n    <rect x="-18" y="-24" width="36" height="12" rx="2" class="dp-asset-accent"/>\n  ',water_heater:'\n    <ellipse cx="0" cy="0" rx="26" ry="36" class="dp-asset-body"/>\n    <ellipse cx="0" cy="0" rx="20" ry="30" class="dp-asset-detail"/>\n    <line x1="0" y1="-36" x2="0" y2="-46" class="dp-asset-outline"/>\n    <line x1="-8" y1="-42" x2="8" y2="-42" class="dp-asset-outline"/>\n  ',range_hood:'\n    <polygon points="-40,-20 40,-20 28,28 -28,28" class="dp-asset-body"/>\n    <rect x="-16" y="28" width="32" height="8" rx="2" class="dp-asset-detail"/>\n    <line x1="-30" y1="-8" x2="30" y2="-8" class="dp-asset-outline"/>\n  '},ve={light_ceiling:'\n    <circle cx="0" cy="0" r="20" class="dp-asset-accent"/>\n    <circle cx="0" cy="0" r="12" class="dp-asset-body"/>\n    <line x1="0" y1="-20" x2="0"   y2="-32" class="dp-asset-outline"/>\n    <line x1="-14" y1="-14" x2="-20" y2="-20" class="dp-asset-outline"/>\n    <line x1="14"  y1="-14" x2="20"  y2="-20" class="dp-asset-outline"/>\n  ',light_floor:'\n    <circle cx="0" cy="-28" r="12" class="dp-asset-accent"/>\n    <circle cx="0" cy="-28" r="6"  class="dp-asset-body"/>\n    <rect   x="-2" y="-16" width="4" height="44" rx="2" class="dp-asset-body"/>\n    <ellipse cx="0" cy="28" rx="12" ry="4" class="dp-asset-detail"/>\n  ',thermostat:'\n    <rect x="-18" y="-24" width="36" height="48" rx="6" class="dp-asset-body"/>\n    <rect x="-12" y="-18" width="24" height="20" rx="3" class="dp-asset-detail"/>\n    <circle cx="0" cy="14" r="6" class="dp-asset-accent"/>\n  ',motion_sensor:'\n    <rect x="-14" y="-14" width="28" height="28" rx="6" class="dp-asset-body"/>\n    <circle cx="0" cy="0" r="8" class="dp-asset-accent"/>\n    <circle cx="0" cy="0" r="4" class="dp-asset-detail"/>\n  ',door_sensor:'\n    <rect x="-10" y="-24" width="20" height="48" rx="4" class="dp-asset-body"/>\n    <rect x="-6"  y="-8"  width="12" height="16" rx="2" class="dp-asset-accent"/>\n    <circle cx="4" cy="0" r="3" class="dp-asset-detail"/>\n  ',camera:'\n    <rect x="-22" y="-14" width="32" height="28" rx="4" class="dp-asset-body"/>\n    <circle cx="18" cy="0" r="12" class="dp-asset-body"/>\n    <circle cx="18" cy="0" r="7"  class="dp-asset-detail"/>\n    <circle cx="18" cy="0" r="3"  class="dp-asset-accent"/>\n    <rect x="-22" y="-6" width="8" height="12" rx="2" class="dp-asset-detail"/>\n  ',smoke_detector:'\n    <circle cx="0" cy="0" r="24" class="dp-asset-body"/>\n    <circle cx="0" cy="0" r="16" class="dp-asset-detail"/>\n    <circle cx="0" cy="0" r="6"  class="dp-asset-accent"/>\n  ',light_switch:'\n    <rect x="-14" y="-20" width="28" height="40" rx="4" class="dp-asset-body"/>\n    <rect x="-8"  y="-14" width="16" height="16" rx="2" class="dp-asset-detail"/>\n    <rect x="-4"  y="-12" width="8"  height="8"  rx="1" class="dp-asset-accent"/>\n  ',power_outlet:'\n    <rect x="-16" y="-16" width="32" height="32" rx="4" class="dp-asset-body"/>\n    <circle cx="-5" cy="-3" r="3.5" class="dp-asset-detail"/>\n    <circle cx="5"  cy="-3" r="3.5" class="dp-asset-detail"/>\n    <rect   x="-3"  cy="6"  width="6" height="5" rx="1" class="dp-asset-detail"/>\n  ',speaker:'\n    <rect x="-18" y="-28" width="36" height="56" rx="6" class="dp-asset-body"/>\n    <circle cx="0" cy="-10" r="10" class="dp-asset-detail"/>\n    <circle cx="0" cy="-10" r="5"  class="dp-asset-accent"/>\n    <circle cx="0" cy="16"  r="6"  class="dp-asset-detail"/>\n  ',router:'\n    <rect x="-22" y="-12" width="44" height="24" rx="4" class="dp-asset-body"/>\n    <line x1="-14" y1="-12" x2="-18" y2="-24" class="dp-asset-outline"/>\n    <line x1="0"   y1="-12" x2="0"   y2="-26" class="dp-asset-outline"/>\n    <line x1="14"  y1="-12" x2="18"  y2="-24" class="dp-asset-outline"/>\n    <circle cx="-12" cy="0" r="3" class="dp-asset-accent"/>\n    <circle cx="0"   cy="0" r="3" class="dp-asset-accent"/>\n    <circle cx="12"  cy="0" r="3" class="dp-asset-accent"/>\n  ',media_player:'\n    <rect x="-36" y="-20" width="72" height="40" rx="4" class="dp-asset-body"/>\n    <circle cx="-20" cy="0" r="12" class="dp-asset-detail"/>\n    <circle cx="-20" cy="0" r="6"  class="dp-asset-accent"/>\n    <rect x="2"  y="-12" width="28" height="6" rx="2" class="dp-asset-detail"/>\n    <rect x="2"  y="-2"  width="20" height="6" rx="2" class="dp-asset-detail"/>\n    <rect x="2"  y="8"   width="24" height="6" rx="2" class="dp-asset-detail"/>\n  '},be=[...[{id:"sofa",name:"Sofa",category:"furniture",svgContent:xe.sofa,defaultWidth:200,defaultHeight:80,wallAttachable:!1},{id:"armchair",name:"Armchair",category:"furniture",svgContent:xe.armchair,defaultWidth:80,defaultHeight:80,wallAttachable:!1},{id:"bed_single",name:"Single Bed",category:"furniture",svgContent:xe.bed_single,defaultWidth:90,defaultHeight:200,wallAttachable:!0},{id:"bed_double",name:"Double Bed",category:"furniture",svgContent:xe.bed_double,defaultWidth:160,defaultHeight:200,wallAttachable:!0},{id:"dining_table",name:"Dining Table",category:"furniture",svgContent:xe.dining_table,defaultWidth:120,defaultHeight:80,wallAttachable:!1},{id:"chair",name:"Chair",category:"furniture",svgContent:xe.chair,defaultWidth:50,defaultHeight:50,wallAttachable:!1},{id:"desk",name:"Desk",category:"furniture",svgContent:xe.desk,defaultWidth:140,defaultHeight:70,wallAttachable:!0},{id:"wardrobe",name:"Wardrobe",category:"furniture",svgContent:xe.wardrobe,defaultWidth:120,defaultHeight:60,wallAttachable:!0},{id:"bookshelf",name:"Bookshelf",category:"furniture",svgContent:xe.bookshelf,defaultWidth:100,defaultHeight:30,wallAttachable:!0},{id:"coffee_table",name:"Coffee Table",category:"furniture",svgContent:xe.coffee_table,defaultWidth:90,defaultHeight:60,wallAttachable:!1},{id:"tv_unit",name:"TV Unit",category:"furniture",svgContent:xe.tv_unit,defaultWidth:160,defaultHeight:50,wallAttachable:!0},{id:"bathtub",name:"Bathtub",category:"furniture",svgContent:xe.bathtub,defaultWidth:170,defaultHeight:80,wallAttachable:!0},{id:"toilet",name:"Toilet",category:"furniture",svgContent:xe.toilet,defaultWidth:40,defaultHeight:70,wallAttachable:!0},{id:"sink",name:"Sink",category:"furniture",svgContent:xe.sink,defaultWidth:60,defaultHeight:50,wallAttachable:!0}],...[{id:"fridge",name:"Fridge",category:"appliances",svgContent:_e.fridge,defaultWidth:70,defaultHeight:70,wallAttachable:!0},{id:"washing_machine",name:"Washing Machine",category:"appliances",svgContent:_e.washing_machine,defaultWidth:60,defaultHeight:60,wallAttachable:!0},{id:"dishwasher",name:"Dishwasher",category:"appliances",svgContent:_e.dishwasher,defaultWidth:60,defaultHeight:60,wallAttachable:!0},{id:"oven_stove",name:"Oven/Stove",category:"appliances",svgContent:_e.oven_stove,defaultWidth:80,defaultHeight:70,wallAttachable:!0},{id:"microwave",name:"Microwave",category:"appliances",svgContent:_e.microwave,defaultWidth:60,defaultHeight:35,wallAttachable:!0},{id:"ac_unit",name:"AC Unit",category:"appliances",svgContent:_e.ac_unit,defaultWidth:100,defaultHeight:25,wallAttachable:!0,suggestEntityDomain:"climate"},{id:"tv",name:"TV",category:"appliances",svgContent:_e.tv,defaultWidth:140,defaultHeight:40,wallAttachable:!0,suggestEntityDomain:"media_player"},{id:"computer",name:"Computer",category:"appliances",svgContent:_e.computer,defaultWidth:60,defaultHeight:50,wallAttachable:!1,suggestEntityDomain:"media_player"},{id:"printer",name:"Printer",category:"appliances",svgContent:_e.printer,defaultWidth:50,defaultHeight:40,wallAttachable:!1},{id:"water_heater",name:"Water Heater",category:"appliances",svgContent:_e.water_heater,defaultWidth:60,defaultHeight:60,wallAttachable:!0},{id:"range_hood",name:"Range Hood",category:"appliances",svgContent:_e.range_hood,defaultWidth:90,defaultHeight:55,wallAttachable:!0}],...[{id:"light_ceiling",name:"Ceiling Light",category:"devices",svgContent:ve.light_ceiling,defaultWidth:40,defaultHeight:40,wallAttachable:!1,suggestEntityDomain:"light"},{id:"light_floor",name:"Floor Lamp",category:"devices",svgContent:ve.light_floor,defaultWidth:30,defaultHeight:30,wallAttachable:!1,suggestEntityDomain:"light"},{id:"thermostat",name:"Thermostat",category:"devices",svgContent:ve.thermostat,defaultWidth:30,defaultHeight:50,wallAttachable:!0,suggestEntityDomain:"climate"},{id:"motion_sensor",name:"Motion Sensor",category:"devices",svgContent:ve.motion_sensor,defaultWidth:25,defaultHeight:25,wallAttachable:!0,suggestEntityDomain:"binary_sensor"},{id:"door_sensor",name:"Door Sensor",category:"devices",svgContent:ve.door_sensor,defaultWidth:20,defaultHeight:40,wallAttachable:!0,suggestEntityDomain:"binary_sensor"},{id:"camera",name:"Camera",category:"devices",svgContent:ve.camera,defaultWidth:40,defaultHeight:25,wallAttachable:!0,suggestEntityDomain:"camera"},{id:"smoke_detector",name:"Smoke Detector",category:"devices",svgContent:ve.smoke_detector,defaultWidth:30,defaultHeight:30,wallAttachable:!1,suggestEntityDomain:"binary_sensor"},{id:"light_switch",name:"Light Switch",category:"devices",svgContent:ve.light_switch,defaultWidth:20,defaultHeight:30,wallAttachable:!0,suggestEntityDomain:"switch"},{id:"power_outlet",name:"Power Outlet",category:"devices",svgContent:ve.power_outlet,defaultWidth:25,defaultHeight:25,wallAttachable:!0},{id:"speaker",name:"Speaker",category:"devices",svgContent:ve.speaker,defaultWidth:30,defaultHeight:50,wallAttachable:!1,suggestEntityDomain:"media_player"},{id:"router",name:"Router",category:"devices",svgContent:ve.router,defaultWidth:40,defaultHeight:25,wallAttachable:!1},{id:"media_player",name:"Media Player",category:"devices",svgContent:ve.media_player,defaultWidth:70,defaultHeight:30,wallAttachable:!1,suggestEntityDomain:"media_player"}]],me=new Map(be.map(t=>[t.id,t]));function we(t){if(!t)return"";const e=t.attributes.unit_of_measurement;return e?`${t.state} ${e}`:t.state}function $e(t){return!!t&&["on","open","unlocked","home","active","playing"].includes(t.state.toLowerCase())}function ke(t,e){if(t&&e)return t.states[e]}function Ae(t,e,s,i,n,o,a){const{panX:r,panY:d,zoom:l}=e,c=`translate(${r.toFixed(1)}, ${d.toFixed(1)}) scale(${l.toFixed(4)})`;return X`
    <svg
      class="dp-svg-canvas"
      xmlns="http://www.w3.org/2000/svg"
      width=${i}
      height=${n}
      viewBox="0 0 ${i} ${n}"
    >
      ${e.gridVisible?function(t,e,s){const{panX:i,panY:n,zoom:o}=t,a=(o<.3?10:o<.7?5:1)*_t*o,r=(-n%a+a)%a,d=[];for(let t=(-i%a+a)%a;t<e;t+=a)for(let e=r;e<s;e+=a)d.push(X`<circle cx=${t.toFixed(1)} cy=${e.toFixed(1)} r="1.2" class="dp-grid-dot" />`);return X`<g id="layer-grid" pointer-events="none">${d}</g>`}(e,i,n):""}

      <g id="world" transform=${c}>
        ${function(t){const e=[];for(const s of Object.values(t.zones)){if(s.polygon.length<3)continue;const t=s.polygon.map(t=>`${(t.x*_t).toFixed(1)},${(t.y*_t).toFixed(1)}`).join(" "),i=Vt(s.polygon);e.push(X`
      <polygon
        data-id=${s.id}
        data-type="zone"
        points=${t}
        style="fill: ${s.color}; stroke: none; pointer-events: fill;"
      />
      <text
        x=${(i.x*_t).toFixed(1)}
        y=${(i.y*_t).toFixed(1)}
        text-anchor="middle"
        dominant-baseline="middle"
        style="
          font-size: 13px;
          font-family: sans-serif;
          font-weight: 600;
          fill: var(--dp-outline);
          pointer-events: none;
          opacity: 0.7;
        "
      >${s.label}</text>
    `)}return X`<g id="layer-zones" pointer-events="none">${e}</g>`}(t)}
        ${function(t,e){const{selectedIds:s,hoveredId:i,mode:n}=e,o="select"===n||"draw-wall"===n,a=[],r=[],d=[];for(const n of Object.values(t.walls)){const o=t.nodes[n.startNodeId],r=t.nodes[n.endNodeId];if(!o||!r)continue;const l=ye(jt({x:o.x,y:o.y},{x:r.x,y:r.y},n.thickness),e.zoom),c=["dp-wall",s.has(n.id)?"dp-wall--selected":"",i===n.id?"dp-wall--hovered":""].filter(Boolean).join(" ");a.push(X`
      <polygon
        data-id=${n.id}
        data-type="wall"
        points=${l}
        class=${c}
        style="pointer-events: stroke;"
      />
    `);const h=Dt({x:o.x,y:o.y},{x:r.x,y:r.y});d.push(X`
      <circle
        data-id=${n.id}
        data-type="wall-midpoint"
        cx=${(h.x*_t).toFixed(1)}
        cy=${(h.y*_t).toFixed(1)}
        r="7"
        class="dp-wall-midpoint"
      />
    `)}if(o)for(const e of Object.values(t.nodes)){const t=["dp-node",s.has(e.id)?"dp-node--selected":"",i===e.id?"dp-node--hovered":"",e.locked?"":"dp-node--unlocked"].filter(Boolean).join(" ");r.push(X`
        <circle
          data-id=${e.id}
          data-type="node"
          cx=${(e.x*_t).toFixed(1)}
          cy=${(e.y*_t).toFixed(1)}
          r="6"
          class=${t}
        />
      `)}return X`
    <g id="layer-walls">${a}${d}</g>
    <g id="layer-nodes">${r}</g>
  `}(t,e)}
        ${function(t,e){const s=[],{selectedIds:i}=e;for(const e of Object.values(t.openings)){const n=t.walls[e.wallId];if(!n)continue;const o=t.nodes[n.startNodeId],a=t.nodes[n.endNodeId];if(!o||!a)continue;const r={x:o.x,y:o.y},d={x:a.x,y:a.y},l=Ft(Ot(d,r)),c=zt(l),h=e.width/2,p=n.thickness/2,u=qt(r,d,e.offset),g=Rt(u,Ut(l,-h)),f=Rt(u,Ut(l,h)),y=i.has(e.id);if("door"===e.type||"sliding-door"===e.type){const t=[Rt(g,Ut(c,p)),Rt(f,Ut(c,p)),Rt(f,Ut(c,-p)),Rt(g,Ut(c,-p))].map(t=>`${(t.x*_t).toFixed(1)},${(t.y*_t).toFixed(1)}`).join(" "),i=e.swingAngle??90,n="right"===e.swingDirection?-1:1,o=e.width,a=g,r=Math.atan2(l.y,l.x)+n*i*Math.PI/180,d={x:a.x+Math.cos(r)*o,y:a.y+Math.sin(r)*o},h=n>0?0:1;s.push(X`
        <g data-id=${e.id} data-type="opening">
          <!-- wall gap -->
          <polygon points=${t} style="fill:var(--dp-canvas-bg);stroke:none;" />
          <!-- door lines -->
          <line
            x1=${(g.x*_t).toFixed(1)} y1=${(g.y*_t).toFixed(1)}
            x2=${(f.x*_t).toFixed(1)} y2=${(f.y*_t).toFixed(1)}
            style="stroke:var(--dp-outline);stroke-width:3px;"
          />
          <!-- swing arc -->
          <path
            d="M ${(a.x*_t).toFixed(1)} ${(a.y*_t).toFixed(1)}
               L ${(f.x*_t).toFixed(1)} ${(f.y*_t).toFixed(1)}
               A ${(o*_t).toFixed(1)} ${(o*_t).toFixed(1)} 0 0 ${h}
               ${(d.x*_t).toFixed(1)} ${(d.y*_t).toFixed(1)} Z"
            style="fill:var(--dp-baby-blue);fill-opacity:0.25;stroke:var(--dp-outline);stroke-width:1.5px;stroke-dasharray:4 3;"
          />
          ${y?X`<line
            x1=${(g.x*_t).toFixed(1)} y1=${(g.y*_t).toFixed(1)}
            x2=${(f.x*_t).toFixed(1)} y2=${(f.y*_t).toFixed(1)}
            style="stroke:var(--dp-select);stroke-width:5px;opacity:0.5;"
          />`:""}
        </g>
      `)}else if("window"===e.type){const t=[Rt(g,Ut(c,p)),Rt(f,Ut(c,p)),Rt(f,Ut(c,-p)),Rt(g,Ut(c,-p))].map(t=>`${(t.x*_t).toFixed(1)},${(t.y*_t).toFixed(1)}`).join(" "),i=Rt(u,Ut(c,.4*p)),n=Rt(u,Ut(c,.4*-p)),o=Rt(i,Ut(l,-h)),a=Rt(i,Ut(l,h)),r=Rt(n,Ut(l,-h)),d=Rt(n,Ut(l,h));s.push(X`
        <g data-id=${e.id} data-type="opening">
          <polygon points=${t} style="fill:var(--dp-canvas-bg);stroke:none;" />
          <line x1=${(g.x*_t).toFixed(1)} y1=${(g.y*_t).toFixed(1)} x2=${(f.x*_t).toFixed(1)} y2=${(f.y*_t).toFixed(1)} style="stroke:var(--dp-outline);stroke-width:3px;" />
          <line x1=${(o.x*_t).toFixed(1)} y1=${(o.y*_t).toFixed(1)} x2=${(a.x*_t).toFixed(1)} y2=${(a.y*_t).toFixed(1)} style="stroke:var(--dp-outline);stroke-width:1.5px;" />
          <line x1=${(r.x*_t).toFixed(1)} y1=${(r.y*_t).toFixed(1)} x2=${(d.x*_t).toFixed(1)} y2=${(d.y*_t).toFixed(1)} style="stroke:var(--dp-outline);stroke-width:1.5px;" />
        </g>
      `)}else if("archway"===e.type){const t=[Rt(g,Ut(c,p)),Rt(f,Ut(c,p)),Rt(f,Ut(c,-p)),Rt(g,Ut(c,-p))].map(t=>`${(t.x*_t).toFixed(1)},${(t.y*_t).toFixed(1)}`).join(" ");s.push(X`
        <g data-id=${e.id} data-type="opening">
          <polygon points=${t} style="fill:var(--dp-canvas-bg);stroke:none;" />
          <line x1=${(g.x*_t).toFixed(1)} y1=${(g.y*_t).toFixed(1)} x2=${(f.x*_t).toFixed(1)} y2=${(f.y*_t).toFixed(1)} style="stroke:var(--dp-outline);stroke-width:3px;stroke-linecap:round;" />
        </g>
      `)}}return X`<g id="layer-openings">${s}</g>`}(t,e)}
        ${function(t,e,s){const{selectedIds:i}=e,n=new Set(Object.values(t.assets).map(t=>t.symbolId)),o=[];for(const t of n){const e=be.find(e=>e.id===t);e&&o.push(X`
      <symbol id="dp-sym-${t}" viewBox="-50 -50 100 100" overflow="visible">
        ${ee(e.svgContent)}
      </symbol>
    `)}o.push(X`
    <filter id="dp-glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  `);const a=[];for(const e of Object.values(t.assets)){const t=i.has(e.id),n=ke(s,e.entityId),o=$e(n),r=e.badge?.showGlow&&o,d=e.width/100*_t,l=e.height/100*_t,c=`translate(${(e.x*_t).toFixed(1)},${(e.y*_t).toFixed(1)}) rotate(${e.rotation}) scale(${d.toFixed(3)},${l.toFixed(3)})`;let h="";if("dynamic"===e.assetType&&n&&e.badge){const t=o?"var(--dp-badge-on)":"var(--dp-badge-off)",s=e.width/2*_t,i=e.height/2*_t,a=Math.cos(e.rotation*Math.PI/180),r=Math.sin(e.rotation*Math.PI/180),d=e.x*_t+s*a+i*r,l=e.y*_t+s*r-i*a;h=X`
        <g pointer-events="none">
          ${e.badge.showStateDot?X`
            <circle cx=${d.toFixed(1)} cy=${l.toFixed(1)} r="6"
              style="fill:${t};stroke:var(--dp-bg);stroke-width:2px;"/>
          `:""}
          ${e.badge.showValue?X`
            <text
              x=${(e.x*_t).toFixed(1)}
              y=${(e.y*_t+i+12).toFixed(1)}
              text-anchor="middle"
              style="font-size:10px;font-family:monospace;fill:var(--dp-outline);font-weight:700;
                     paint-order:stroke;stroke:var(--dp-bg);stroke-width:3px;"
            >${we(n)}</text>
          `:""}
        </g>
      `}a.push(X`
      <g data-id=${e.id} data-type="asset"
         style="${r?"filter:url(#dp-glow);":""}">
        <use
          href="#dp-sym-${e.symbolId}"
          transform=${c}
          class="dp-asset${t?" dp-asset--selected":""}"
          style="pointer-events:bounding-box;"
        />
        ${h}
      </g>
    `)}return X`
    <g id="layer-assets">
      <defs>${o}</defs>
      ${a}
    </g>
  `}(t,e,s)}
        ${function(t,e){const{selectedIds:s,mode:i}=e;if("select"!==i||0===s.size)return X`<g id="layer-handles"></g>`;const n=[];for(const e of s){const s=t.assets[e];if(!s)continue;const i=s.width/2*_t,o=s.height/2*_t,a=s.x*_t,r=s.y*_t,d=Math.cos(s.rotation*Math.PI/180),l=Math.sin(s.rotation*Math.PI/180),c=[[-i,-o,"nw"],[i,-o,"ne"],[i,o,"se"],[-i,o,"sw"]];for(const[t,s,i]of c){const o=a+t*d-s*l,c=r+t*l+s*d;n.push(X`
        <circle
          data-id=${e}
          data-type="scale-handle"
          data-corner=${i}
          cx=${o.toFixed(1)}
          cy=${c.toFixed(1)}
          r="6"
          class="dp-scale-handle"
        />
      `)}const h=a+(-0*d-(-o-20)*l),p=r+(-0*l+(-o-20)*d);n.push(X`
      <circle
        data-id=${e}
        data-type="rotate-handle"
        cx=${h.toFixed(1)}
        cy=${p.toFixed(1)}
        r="7"
        class="dp-rotate-handle"
      />
    `)}return X`<g id="layer-handles">${n}</g>`}(t,e)}
        ${function(t){const e=[];for(const s of t.measurements){const t=(s.startPoint.x*_t).toFixed(1),i=(s.startPoint.y*_t).toFixed(1),n=(s.endPoint.x*_t).toFixed(1),o=(s.endPoint.y*_t).toFixed(1),a=((s.startPoint.x+s.endPoint.x)/2*_t).toFixed(1),r=((s.startPoint.y+s.endPoint.y)/2*_t-10).toFixed(1),d=`${s.distanceCm.toFixed(0)} cm`;e.push(X`
      <g data-id=${s.id} data-type="measurement">
        <line x1=${t} y1=${i} x2=${n} y2=${o}
          style="stroke:var(--dp-select);stroke-width:1.5px;stroke-dasharray:5 3;" />
        <circle cx=${t} cy=${i} r="3" style="fill:var(--dp-select);" />
        <circle cx=${n} cy=${o} r="3" style="fill:var(--dp-select);" />
        <rect
          x=${(parseFloat(a)-22).toFixed(1)} y=${(parseFloat(r)-9).toFixed(1)}
          width="44" height="16" rx="3"
          style="fill:var(--dp-label-bg);stroke:var(--dp-select);stroke-width:1px;"
        />
        <text x=${a} y=${r}
          text-anchor="middle" dominant-baseline="middle"
          style="font-size:10px;font-family:sans-serif;fill:var(--dp-outline);font-weight:600;"
        >${d}</text>
      </g>
    `)}return X`<g id="layer-measurement" pointer-events="none">${e}</g>`}(t)}
        ${o??""}
      </g>

      <!-- Floating labels stay in screen space -->
      ${""}
    </svg>
  `}function Pe(t,e){t.dispatchEvent(new CustomEvent("config-changed",{bubbles:!0,composed:!0,detail:{config:e}}))}const Se=a`
  :host {
    /* ── Light palette ──────────────────────────────────────────── */
    --dp-bg:          #fafaf7;
    --dp-canvas-bg:   #f5f5f0;
    --dp-mint:        #b8f5d8;
    --dp-peach:       #ffd6b8;
    --dp-baby-blue:   #b8d6ff;
    --dp-lavender:    #e8b8ff;
    --dp-outline:     #2d2d2d;
    --dp-wall-fill:   #f0ece0;
    --dp-select:      #4a90d9;
    --dp-grid-dot:    #c8c8b8;
    --dp-zone-fill-1: #b8f5d840;
    --dp-zone-fill-2: #ffd6b840;
    --dp-zone-fill-3: #b8d6ff40;
    --dp-zone-fill-4: #e8b8ff40;
    --dp-label-bg:    #ffffffcc;
    --dp-label-border:#2d2d2d;
    --dp-badge-on:    #4caf50;
    --dp-badge-off:   #9e9e9e;
    --dp-toolbar-bg:  #ffffffee;
    --dp-shadow:      2px 3px 0 #2d2d2d;

    /* ── Sizing ─────────────────────────────────────────────────── */
    --dp-outline-width: 3px;
    --dp-radius:        6px;
    --dp-node-r:        6px;
    --dp-handle-r:      5px;

    /* ── Transitions ────────────────────────────────────────────── */
    --dp-theme-transition:
      background-color 0.6s ease,
      color 0.4s ease,
      fill 0.4s ease,
      stroke 0.4s ease,
      border-color 0.4s ease;
  }

  /* ── Dark palette (triggered by :host([dark])) ──────────────── */
  :host([dark]) {
    --dp-bg:          #1a1a2e;
    --dp-canvas-bg:   #16213e;
    --dp-mint:        #4a9b72;
    --dp-peach:       #9b6b4a;
    --dp-baby-blue:   #4a6b9b;
    --dp-lavender:    #7b4a9b;
    --dp-outline:     #e0d8c8;
    --dp-wall-fill:   #2d2d4a;
    --dp-select:      #4a90d9;
    --dp-grid-dot:    #3a3a5a;
    --dp-zone-fill-1: #4a9b7240;
    --dp-zone-fill-2: #9b6b4a40;
    --dp-zone-fill-3: #4a6b9b40;
    --dp-zone-fill-4: #7b4a9b40;
    --dp-label-bg:    #1a1a2ecc;
    --dp-label-border:#e0d8c8;
    --dp-badge-on:    #66bb6a;
    --dp-badge-off:   #616161;
    --dp-toolbar-bg:  #1a1a2eee;
    --dp-shadow:      2px 3px 0 #e0d8c880;
  }
`,Ee=a`
  .dp-card {
    position: relative;
    background: var(--dp-canvas-bg);
    overflow: hidden;
    border-radius: var(--dp-radius);
    transition: var(--dp-theme-transition);
  }

  .dp-svg-canvas {
    display: block;
    width: 100%;
    height: 100%;
    cursor: crosshair;
    touch-action: none;
    user-select: none;
  }

  /* ── Walls ─────────────────────────────────────────────────────────── */
  .dp-wall {
    style: fill var(--dp-wall-fill);
    stroke: var(--dp-outline);
    stroke-width: var(--dp-outline-width);
    stroke-linejoin: round;
    transition: fill 0.4s ease, stroke 0.4s ease;
  }
  .dp-wall--hovered { fill: var(--dp-baby-blue); }
  .dp-wall--selected { stroke: var(--dp-select); stroke-width: 4px; }

  /* ── Nodes ─────────────────────────────────────────────────────────── */
  .dp-node {
    fill: var(--dp-peach);
    stroke: var(--dp-outline);
    stroke-width: 2.5px;
    cursor: grab;
    transition: fill 0.15s;
  }
  .dp-node:hover, .dp-node--hovered { fill: var(--dp-mint); }
  .dp-node--selected { fill: var(--dp-select); }
  .dp-node--unlocked { fill: var(--dp-lavender); stroke-dasharray: 3 2; }

  /* ── Midpoint drag handles ─────────────────────────────────────────── */
  .dp-wall-midpoint {
    fill: var(--dp-baby-blue);
    stroke: var(--dp-outline);
    stroke-width: 2px;
    cursor: move;
    opacity: 0;
    transition: opacity 0.15s;
  }
  .dp-wall-midpoint:hover { opacity: 1; }

  /* ── Ghost (draw preview) ──────────────────────────────────────────── */
  .dp-ghost-wall {
    stroke: var(--dp-outline);
    stroke-width: 2px;
    stroke-dasharray: 6 4;
    fill: var(--dp-wall-fill);
    fill-opacity: 0.4;
    pointer-events: none;
  }

  /* ── 90° snap indicator ────────────────────────────────────────────── */
  .dp-snap-icon {
    stroke: var(--dp-select);
    stroke-width: 2.5px;
    fill: none;
    pointer-events: none;
  }

  /* ── Shapr3D-style selection handles ───────────────────────────────── */
  .dp-scale-handle {
    fill: #fff;
    stroke: var(--dp-select);
    stroke-width: 2.5px;
    cursor: nwse-resize;
    filter: drop-shadow(1px 1px 0 rgba(0,0,0,0.3));
  }
  .dp-rotate-handle {
    fill: var(--dp-select);
    stroke: #fff;
    stroke-width: 2px;
    cursor: grab;
    filter: drop-shadow(1px 1px 0 rgba(0,0,0,0.3));
  }

  /* ── Assets ────────────────────────────────────────────────────────── */
  .dp-asset .dp-asset-body    { fill: var(--dp-peach);     stroke: var(--dp-outline); stroke-width: 2px; }
  .dp-asset .dp-asset-detail  { fill: var(--dp-lavender);  stroke: var(--dp-outline); stroke-width: 1.5px; }
  .dp-asset .dp-asset-accent  { fill: var(--dp-mint);      stroke: var(--dp-outline); stroke-width: 1.5px; }
  .dp-asset .dp-asset-outline { fill: none;                stroke: var(--dp-outline); stroke-width: 1.5px; }
  .dp-asset--selected .dp-asset-body { stroke: var(--dp-select); stroke-width: 3px; }

  /* ── Grid dots ─────────────────────────────────────────────────────── */
  .dp-grid-dot { fill: var(--dp-grid-dot); }

  /* ── Toolbar overlay ───────────────────────────────────────────────── */
  .dp-toolbar-float {
    position: absolute;
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
  }

  .dp-asset-panel-float {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
  }

  .dp-plan-selector-float {
    position: absolute;
    top: 10px;
    left: 60px;
    z-index: 10;
  }
`,Me=a`
  :host {
    display: block;
  }

  ha-card {
    padding: 0;
    overflow: hidden;
    height: var(--dp-card-height, 600px);
    position: relative;
  }

  .dp-card {
    width: 100%;
    height: 100%;
    position: relative;
    overflow: hidden;
  }
`,Ce=[{mode:"select",icon:"↖",title:"Select (S)"},{mode:"draw-wall",icon:"▬",title:"Draw Wall (W)"},{mode:"draw-door",icon:"🚪",title:"Place Door (D)"},{mode:"draw-window",icon:"⬜",title:"Place Window (N)"},{mode:"place-asset",icon:"🛋",title:"Place Asset (A)"},{mode:"measure",icon:"📏",title:"Measure (M)"}];class Ie extends lt{constructor(){super(...arguments),this.mode="select",this.canUndo=!1,this.canRedo=!1}static{this.styles=a`
    :host {
      display: flex;
      flex-direction: column;
      gap: 4px;
      background: var(--dp-toolbar-bg, #ffffffee);
      border: 3px solid var(--dp-outline, #2d2d2d);
      border-radius: 10px;
      padding: 8px 6px;
      box-shadow: var(--dp-shadow, 2px 3px 0 #2d2d2d);
      user-select: none;
    }
    button {
      width: 38px; height: 38px;
      border: 2px solid transparent;
      border-radius: 6px;
      background: transparent;
      cursor: pointer;
      font-size: 18px;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.15s, border-color 0.15s;
    }
    button:hover { background: var(--dp-baby-blue, #b8d6ff); border-color: var(--dp-outline, #2d2d2d); }
    button.active { background: var(--dp-select, #4a90d9); color: #fff; border-color: var(--dp-outline, #2d2d2d); }
    button:disabled { opacity: 0.3; cursor: not-allowed; }
    hr { border: none; border-top: 2px solid var(--dp-outline, #2d2d2d); margin: 2px 0; }
  `}render(){return Y`
      ${Ce.map(t=>Y`
        <button
          title=${t.title}
          class=${this.mode===t.mode?"active":""}
          @click=${()=>this.dispatchEvent(new CustomEvent("mode-changed",{detail:{mode:t.mode},bubbles:!0,composed:!0}))}
        >${t.icon}</button>
      `)}
      <hr />
      <button title="Undo (Ctrl+Z)" ?disabled=${!this.canUndo}
        @click=${()=>this.dispatchEvent(new CustomEvent("undo",{bubbles:!0,composed:!0}))}>↩</button>
      <button title="Redo (Ctrl+Y)" ?disabled=${!this.canRedo}
        @click=${()=>this.dispatchEvent(new CustomEvent("redo",{bubbles:!0,composed:!0}))}>↪</button>
    `}}t([ut()],Ie.prototype,"mode",void 0),t([ut({type:Boolean})],Ie.prototype,"canUndo",void 0),t([ut({type:Boolean})],Ie.prototype,"canRedo",void 0),customElements.define("dp-toolbar",Ie);const De=["furniture","appliances","devices"];class Fe extends lt{constructor(){super(...arguments),this._cat="furniture",this._search=""}static{this.styles=a`
    :host {
      display: flex; flex-direction: column;
      background: var(--dp-toolbar-bg);
      border: 3px solid var(--dp-outline);
      border-radius: 10px;
      box-shadow: var(--dp-shadow);
      width: 200px; max-height: 400px;
      overflow: hidden;
    }
    .tabs { display: flex; border-bottom: 2px solid var(--dp-outline); }
    .tab {
      flex: 1; padding: 6px 2px; font-size: 11px; font-weight: 600;
      border: none; background: transparent; cursor: pointer;
      border-bottom: 3px solid transparent; transition: all 0.15s;
    }
    .tab.active { border-bottom-color: var(--dp-select); background: var(--dp-baby-blue); }
    input {
      margin: 6px; padding: 4px 8px; border: 2px solid var(--dp-outline);
      border-radius: 4px; font-size: 12px; background: var(--dp-bg);
      color: var(--dp-outline);
    }
    .list { overflow-y: auto; flex: 1; padding: 0 4px 4px; }
    .item {
      display: flex; align-items: center; gap: 8px;
      padding: 6px 8px; border-radius: 6px; cursor: pointer;
      font-size: 12px; font-weight: 600;
      border: 2px solid transparent;
      transition: all 0.15s;
    }
    .item:hover { background: var(--dp-mint); border-color: var(--dp-outline); }
    .item svg { flex-shrink: 0; }
  `}_items(){const t=(e=this._cat,be.filter(t=>t.category===e));var e;if(!this._search)return t;const s=this._search.toLowerCase();return t.filter(t=>t.name.toLowerCase().includes(s))}render(){return Y`
      <div class="tabs">
        ${De.map(t=>Y`
          <button class="tab ${this._cat===t?"active":""}"
            @click=${()=>{this._cat=t,this._search=""}}
          >${"furniture"===t?"🛋":"appliances"===t?"🍳":"💡"}</button>
        `)}
      </div>
      <input
        type="search" placeholder="Search…"
        .value=${this._search}
        @input=${t=>{this._search=t.target.value}}
      />
      <div class="list">
        ${this._items().map(t=>Y`
          <div class="item"
            @click=${()=>this.dispatchEvent(new CustomEvent("asset-selected",{detail:t,bubbles:!0,composed:!0}))}
          >
            <svg width="28" height="28" viewBox="-50 -50 100 100"
              style="fill:var(--dp-peach);stroke:var(--dp-outline);stroke-width:2;">
              ${t.svgContent}
            </svg>
            ${t.name}
          </div>
        `)}
      </div>
    `}}t([gt()],Fe.prototype,"_cat",void 0),t([gt()],Fe.prototype,"_search",void 0),customElements.define("dp-asset-panel",Fe);class ze extends lt{constructor(){super(...arguments),this._name=""}static{this.styles=a`
    :host { display: block; }
    .overlay {
      position: fixed; inset: 0; z-index: 500;
      background: rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
    }
    .dialog {
      background: var(--dp-bg); border: 3px solid var(--dp-outline);
      border-radius: 10px; padding: 24px; min-width: 280px;
      box-shadow: var(--dp-shadow);
    }
    h3 { margin: 0 0 16px; }
    input {
      width: 100%; padding: 8px 10px; border: 2px solid var(--dp-outline);
      border-radius: 6px; font-size: 14px; box-sizing: border-box;
      background: var(--dp-bg); color: var(--dp-outline); margin-bottom: 16px;
    }
    .actions { display: flex; justify-content: flex-end; gap: 8px; }
    button {
      padding: 8px 18px; border: 2px solid var(--dp-outline); border-radius: 6px;
      background: var(--dp-bg); cursor: pointer; font-weight: 600; font-size: 13px;
    }
    button.primary { background: var(--dp-select); color: #fff; }
  `}render(){return Y`
      <div class="overlay" @click=${t=>{t.target===t.currentTarget&&this._cancel()}}>
        <div class="dialog">
          <h3>Save Plan As…</h3>
          <input
            type="text"
            placeholder="Plan name…"
            .value=${this._name}
            @input=${t=>{this._name=t.target.value}}
            @keydown=${t=>{"Enter"===t.key&&this._save(),"Escape"===t.key&&this._cancel()}}
            autofocus
          />
          <div class="actions">
            <button @click=${this._cancel}>Cancel</button>
            <button class="primary" ?disabled=${!this._name.trim()} @click=${this._save}>Save</button>
          </div>
        </div>
      </div>
    `}_save(){this._name.trim()&&(this.dispatchEvent(new CustomEvent("save-as",{detail:{name:this._name.trim()},bubbles:!0,composed:!0})),this._name="")}_cancel(){this._name="",this.dispatchEvent(new CustomEvent("dialog-closed",{bubbles:!0,composed:!0}))}}t([gt()],ze.prototype,"_name",void 0),customElements.define("dp-save-as-dialog",ze);class He extends lt{constructor(){super(...arguments),this._open=!1,this._showSaveAs=!1}static{this.styles=a`
    :host { display: block; position: relative; }
    .trigger {
      display: flex; align-items: center; gap: 6px;
      padding: 6px 12px; border: 2px solid var(--dp-outline);
      border-radius: 6px; background: var(--dp-toolbar-bg);
      cursor: pointer; font-size: 13px; font-weight: 600;
      box-shadow: var(--dp-shadow); transition: background 0.15s;
    }
    .trigger:hover { background: var(--dp-mint); }
    .dropdown {
      position: absolute; top: 100%; left: 0; z-index: 200; min-width: 220px;
      background: var(--dp-toolbar-bg); border: 2px solid var(--dp-outline);
      border-radius: 8px; box-shadow: var(--dp-shadow); margin-top: 4px; overflow: hidden;
    }
    .plan-item {
      display: flex; align-items: center; justify-content: space-between;
      padding: 8px 12px; cursor: pointer; transition: background 0.1s;
    }
    .plan-item:hover { background: var(--dp-mint); }
    .plan-item.active { background: var(--dp-baby-blue); }
    .plan-name { font-weight: 600; font-size: 13px; }
    .plan-date { font-size: 10px; color: var(--dp-badge-off); }
    .actions { display: flex; gap: 4px; }
    .icon-btn {
      width: 24px; height: 24px; border: none; background: transparent;
      cursor: pointer; font-size: 14px; border-radius: 4px;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.1s;
    }
    .icon-btn:hover { background: var(--dp-peach); }
    hr { border: none; border-top: 1px solid var(--dp-outline); margin: 0; }
    .add-btn {
      padding: 8px 12px; font-size: 13px; font-weight: 600; cursor: pointer;
      display: flex; align-items: center; gap: 6px; transition: background 0.1s;
    }
    .add-btn:hover { background: var(--dp-mint); }
  `}render(){if(!this.config)return Y``;const t=Object.values(this.config.floorplans),e=this.config.floorplans[this.config.activePlanId];return Y`
      <div class="trigger" @click=${()=>{this._open=!this._open}}>
        📋 ${e?.name??"Plan"}
        <span style="font-size:10px;margin-left:2px;">▾</span>
      </div>

      ${this._open?Y`
        <div class="dropdown">
          ${t.map(e=>Y`
            <div class="plan-item ${e.id===this.config.activePlanId?"active":""}"
              @click=${()=>this._selectPlan(e.id)}
            >
              <div>
                <div class="plan-name">${e.name}</div>
                <div class="plan-date">${new Date(e.modifiedAt).toLocaleDateString()}</div>
              </div>
              <div class="actions" @click=${t=>t.stopPropagation()}>
                <button class="icon-btn" title="Rename" @click=${()=>this._rename(e.id)}>✏</button>
                ${t.length>1?Y`
                  <button class="icon-btn" title="Delete" @click=${()=>this._delete(e.id)}>🗑</button>
                `:""}
              </div>
            </div>
          `)}
          <hr />
          <div class="add-btn" @click=${()=>{this._showSaveAs=!0,this._open=!1}}>
            ＋ Save As New Plan…
          </div>
        </div>
      `:""}

      ${this._showSaveAs?Y`
        <dp-save-as-dialog
          @save-as=${t=>this._saveAs(t.detail.name)}
          @dialog-closed=${()=>{this._showSaveAs=!1}}
        ></dp-save-as-dialog>
      `:""}
    `}_selectPlan(t){this._open=!1,this.dispatchEvent(new CustomEvent("plan-selected",{detail:{planId:t},bubbles:!0,composed:!0}))}_rename(t){const e=this.config?.floorplans[t];if(!e)return;const s=prompt("Rename plan:",e.name);s?.trim()&&this.dispatchEvent(new CustomEvent("plan-renamed",{detail:{planId:t,name:s.trim()},bubbles:!0,composed:!0}))}_delete(t){const e=this.config?.floorplans[t];e&&confirm(`Delete "${e.name}"? This cannot be undone.`)&&this.dispatchEvent(new CustomEvent("plan-deleted",{detail:{planId:t},bubbles:!0,composed:!0}))}_saveAs(t){this._showSaveAs=!1,this.dispatchEvent(new CustomEvent("plan-save-as",{detail:{name:t},bubbles:!0,composed:!0}))}}t([ut({attribute:!1})],He.prototype,"config",void 0),t([gt()],He.prototype,"_open",void 0),t([gt()],He.prototype,"_showSaveAs",void 0),customElements.define("dp-plan-selector",He);class Re extends lt{constructor(){super(...arguments),this._search=""}static{this.styles=a`
    :host { display: block; }
    .wrap { position: relative; }
    input {
      width: 100%; padding: 6px 8px; border: 2px solid var(--dp-outline);
      border-radius: 4px; font-size: 13px; box-sizing: border-box;
      background: var(--dp-bg); color: var(--dp-outline);
    }
    .dropdown {
      position: absolute; top: 100%; left: 0; right: 0; z-index: 100;
      background: var(--dp-toolbar-bg); border: 2px solid var(--dp-outline);
      border-radius: 6px; max-height: 200px; overflow-y: auto;
      box-shadow: var(--dp-shadow);
    }
    .option {
      padding: 6px 10px; font-size: 12px; cursor: pointer;
      transition: background 0.1s;
    }
    .option:hover { background: var(--dp-mint); }
    .option-id { font-weight: 600; }
    .option-state { color: var(--dp-badge-off); font-size: 11px; }
  `}_options(){if(!this.hass)return[];const t=this._search.toLowerCase();return Object.values(this.hass.states).filter(e=>(this.suggestDomain&&e.entity_id.startsWith(this.suggestDomain+"."),!t||e.entity_id.includes(t)||(e.attributes.friendly_name??"").toLowerCase().includes(t))).sort((t,e)=>(t.entity_id.startsWith((this.suggestDomain??"")+".")?0:1)-(e.entity_id.startsWith((this.suggestDomain??"")+".")?0:1)||t.entity_id.localeCompare(e.entity_id)).slice(0,50)}render(){const t=this._search.length>0;return Y`
      <div class="wrap">
        <input
          type="text"
          placeholder="Search entity…"
          .value=${this._search||this.value||""}
          @input=${t=>{this._search=t.target.value}}
          @focus=${()=>{this.value&&(this._search=this.value)}}
        />
        ${t?Y`
          <div class="dropdown">
            <div class="option" @click=${()=>{this._search="",this.dispatchEvent(new CustomEvent("entity-selected",{detail:void 0,bubbles:!0,composed:!0}))}}>
              <span style="color:var(--dp-badge-off);">None (remove binding)</span>
            </div>
            ${this._options().map(t=>Y`
              <div class="option" @click=${()=>{this._search="",this.dispatchEvent(new CustomEvent("entity-selected",{detail:t.entity_id,bubbles:!0,composed:!0}))}}>
                <div class="option-id">${t.attributes.friendly_name??t.entity_id}</div>
                <div class="option-state">${t.entity_id} · ${t.state}</div>
              </div>
            `)}
          </div>
        `:""}
      </div>
    `}}t([ut({attribute:!1})],Re.prototype,"hass",void 0),t([ut()],Re.prototype,"suggestDomain",void 0),t([ut()],Re.prototype,"value",void 0),t([gt()],Re.prototype,"_search",void 0),customElements.define("dp-entity-picker",Re);class Oe extends lt{static{this.styles=a`
    :host { display: block; }
    .overlay {
      position: fixed; inset: 0; z-index: 500;
      background: rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
    }
    .dialog {
      background: var(--dp-bg); border: 3px solid var(--dp-outline);
      border-radius: 10px; padding: 20px; min-width: 280px;
      box-shadow: var(--dp-shadow);
    }
    h3 { margin: 0 0 16px; font-size: 16px; }
    label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 4px; }
    input, select {
      width: 100%; padding: 6px 8px; border: 2px solid var(--dp-outline);
      border-radius: 4px; font-size: 13px; box-sizing: border-box;
      background: var(--dp-bg); color: var(--dp-outline); margin-bottom: 12px;
    }
    .row { display: flex; gap: 8px; margin-bottom: 12px; }
    .row label { flex: 1; margin-bottom: 0; display: flex; align-items: center; gap: 6px; }
    .actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 8px; }
    button {
      padding: 8px 16px; border: 2px solid var(--dp-outline); border-radius: 6px;
      background: var(--dp-bg); cursor: pointer; font-weight: 600; font-size: 13px;
      transition: background 0.15s;
    }
    button.primary { background: var(--dp-select); color: #fff; }
    button:hover { background: var(--dp-mint); }
    button.primary:hover { background: var(--dp-select); filter: brightness(1.1); }
  `}render(){return this.asset?Y`
      <div class="overlay" @click=${t=>{t.target===t.currentTarget&&this._close()}}>
        <div class="dialog">
          <h3>${this.def?.name??"Asset"} Settings</h3>

          <label>Label</label>
          <input
            type="text"
            .value=${this.asset.label??""}
            @change=${t=>this._emit("label",t.target.value)}
          />

          <label>Entity Binding</label>
          <dp-entity-picker
            .hass=${this.hass}
            .value=${this.asset.entityId}
            .suggestDomain=${this.def?.suggestEntityDomain}
            @entity-selected=${t=>this._emit("entity",t.detail)}
          ></dp-entity-picker>

          <label>Badge Options</label>
          <div class="row">
            <label><input type="checkbox"
              ?checked=${this.asset.badge?.showStateDot??!0}
              @change=${t=>this._emitBadge("showStateDot",t.target.checked)}
            /> State dot</label>
            <label><input type="checkbox"
              ?checked=${this.asset.badge?.showValue??!1}
              @change=${t=>this._emitBadge("showValue",t.target.checked)}
            /> Value</label>
            <label><input type="checkbox"
              ?checked=${this.asset.badge?.showGlow??!0}
              @change=${t=>this._emitBadge("showGlow",t.target.checked)}
            /> Glow</label>
          </div>

          <div class="actions">
            <button @click=${this._close}>Cancel</button>
            <button class="primary" @click=${this._close}>Done</button>
          </div>
        </div>
      </div>
    `:Y``}_close(){this.dispatchEvent(new CustomEvent("dialog-closed",{bubbles:!0,composed:!0}))}_emit(t,e){this.dispatchEvent(new CustomEvent("asset-config-changed",{detail:{type:t,value:e},bubbles:!0,composed:!0}))}_emitBadge(t,e){this.dispatchEvent(new CustomEvent("asset-config-changed",{detail:{type:"badge",key:t,value:e},bubbles:!0,composed:!0}))}}t([ut({attribute:!1})],Oe.prototype,"hass",void 0),t([ut({attribute:!1})],Oe.prototype,"asset",void 0),t([ut({attribute:!1})],Oe.prototype,"def",void 0),customElements.define("dp-asset-config-dialog",Oe);class Ue extends lt{constructor(){super(...arguments),this._config=yt(),this._view={panX:50,panY:50,zoom:1,mode:"draw-wall",selectedIds:new Set,hoveredId:null,gridVisible:!1},this._showAssetPanel=!1,this._configDialogAssetId=null,this._history=new xt,this._vpWidth=800,this._vpHeight=600}static{this.styles=[Se,Ee,Me]}setConfig(t){if(!t)throw new Error("doodle-plan: config required");const e=yt();this._config={...e,...t,floorplans:{...e.floorplans,...t.floorplans??{}}},this._config.activePlanId&&this._config.floorplans[this._config.activePlanId]||(this._config.activePlanId=Object.keys(this._config.floorplans)[0]??"main"),this._history.clear()}set hass(t){this._hass=t,!function(t){return!!t&&"below_horizon"===t.states["sun.sun"]?.state}(t)?this.removeAttribute("dark"):this.setAttribute("dark",""),this.requestUpdate("hass")}get hass(){return this._hass}getCardSize(){return 8}static getConfigElement(){return document.createElement("doodle-plan-editor")}static getStubConfig(){return yt()}firstUpdated(){this._svgEl&&(this._interactionManager=new fe(()=>this._activePlan,()=>this._view,t=>this._execute(t),t=>{this._view={...this._view,...t}},()=>this._undo(),()=>this._redo()),this._interactionManager.attach(this._svgEl),this._measureViewport(),new ResizeObserver(()=>this._measureViewport()).observe(this._cardEl??this))}disconnectedCallback(){super.disconnectedCallback(),this._interactionManager?.detach()}get _activePlan(){return this._config.floorplans[this._config.activePlanId]}_execute(t,e=!0){const s=this._activePlan;this._history.push(s);let i=t(s);var n;e&&(n=i,i={...n,zones:he(n)}),i={...i,modifiedAt:(new Date).toISOString()},this._savePlan(i)}_savePlan(t){this._config={...this._config,floorplans:{...this._config.floorplans,[this._config.activePlanId]:t}},Pe(this,this._config),this.requestUpdate()}_undo(){const t=this._history.undo(this._activePlan);t&&this._savePlan(t)}_redo(){const t=this._history.redo(this._activePlan);t&&this._savePlan(t)}_selectPlan(t){this._config.floorplans[t]&&(this._config={...this._config,activePlanId:t},this._history.clear(),Pe(this,this._config),this.requestUpdate())}_renamePlan(t,e){const s=this._config.floorplans[t];if(!s)return;const i={...s,name:e};this._config={...this._config,floorplans:{...this._config.floorplans,[t]:i}},Pe(this,this._config),this.requestUpdate()}_deletePlan(t){if(Object.keys(this._config.floorplans).length<=1)return;const e={...this._config.floorplans};delete e[t];const s=t===this._config.activePlanId?Object.keys(e)[0]:this._config.activePlanId;this._config={...this._config,floorplans:e,activePlanId:s},this._history.clear(),Pe(this,this._config),this.requestUpdate()}_saveAs(t){const{generateId:e}={generateId:()=>Math.random().toString(36).slice(2,10)},s=t.toLowerCase().replace(/\s+/g,"-")+"-"+e(),i=(new Date).toISOString(),n=structuredClone(this._activePlan);n.id=s,n.name=t,n.createdAt=i,n.modifiedAt=i,this._config={...this._config,floorplans:{...this._config.floorplans,[s]:n},activePlanId:s},this._history.clear(),Pe(this,this._config),this.requestUpdate()}_openAssetConfig(t){this._configDialogAssetId=t}_handleAssetConfigChanged(t){const e=this._configDialogAssetId;if(!e)return;const{type:s,value:i,key:n}=t.detail;if("entity"===s)this._execute(function(t,e,s){return i=>{const n=i.assets[t];if(!n)return i;const o={...n,entityId:e,assetType:e?"dynamic":"static",badge:e?{showStateDot:!0,showValue:!1,showGlow:!0,...s}:void 0};return{...i,assets:{...i.assets,[t]:o}}}}(e,i,{}));else if("label"===s)this._execute(function(t,e){return s=>{const i=s.assets[t];return i?{...s,assets:{...s.assets,[t]:{...i,label:e}}}:s}}(e,i));else if("badge"===s){const t=this._activePlan.assets[e];if(!t)return;const s={...t.badge??{showStateDot:!0,showValue:!1,showGlow:!0},[n]:i};this._execute(t=>({...t,assets:{...t.assets,[e]:{...t.assets[e],badge:s}}}))}}_onModeChanged(t){const e=t.detail.mode;"place-asset"===e?this._showAssetPanel=!this._showAssetPanel:(this._showAssetPanel=!1,this._interactionManager?.switchMode(e))}_onAssetSelected(t){this._showAssetPanel=!1,this._interactionManager?.switchMode("place-asset",t.detail)}_measureViewport(){const t=this._cardEl;if(!t)return;const{width:e,height:s}=t.getBoundingClientRect();e>0&&s>0&&(this._vpWidth=e,this._vpHeight=s,this.requestUpdate())}render(){const t=this._activePlan,e=this._interactionManager?.getGhostSvg(),s=this._configDialogAssetId?t.assets[this._configDialogAssetId]:void 0,i=s?(n=s.symbolId,me.get(n)):void 0;var n;return Y`
      <ha-card>
        <div class="dp-card">
          ${Ae(t,this._view,this._hass,this._vpWidth,this._vpHeight,e)}

          <!-- Toolbar -->
          <div class="dp-toolbar-float">
            <dp-toolbar
              .mode=${this._view.mode}
              .canUndo=${this._history.canUndo}
              .canRedo=${this._history.canRedo}
              @mode-changed=${this._onModeChanged}
              @undo=${()=>this._undo()}
              @redo=${()=>this._redo()}
            ></dp-toolbar>
          </div>

          <!-- Plan selector -->
          <div class="dp-plan-selector-float">
            <dp-plan-selector
              .config=${this._config}
              @plan-selected=${t=>this._selectPlan(t.detail.planId)}
              @plan-renamed=${t=>this._renamePlan(t.detail.planId,t.detail.name)}
              @plan-deleted=${t=>this._deletePlan(t.detail.planId)}
              @plan-save-as=${t=>this._saveAs(t.detail.name)}
            ></dp-plan-selector>
          </div>

          <!-- Asset panel (shown when place-asset mode is active) -->
          ${this._showAssetPanel?Y`
            <div class="dp-asset-panel-float">
              <dp-asset-panel
                @asset-selected=${this._onAssetSelected}
              ></dp-asset-panel>
            </div>
          `:""}

          <!-- Asset config dialog -->
          ${s?Y`
            <dp-asset-config-dialog
              .hass=${this._hass}
              .asset=${s}
              .def=${i}
              @asset-config-changed=${this._handleAssetConfigChanged}
              @dialog-closed=${()=>{this._configDialogAssetId=null}}
            ></dp-asset-config-dialog>
          `:""}
        </div>
      </ha-card>
    `}}t([gt()],Ue.prototype,"_config",void 0),t([gt()],Ue.prototype,"_view",void 0),t([gt()],Ue.prototype,"_showAssetPanel",void 0),t([gt()],Ue.prototype,"_configDialogAssetId",void 0),t([ft(".dp-svg-canvas")],Ue.prototype,"_svgEl",void 0),t([ft(".dp-card")],Ue.prototype,"_cardEl",void 0),t([gt()],Ue.prototype,"hass",null);class We extends lt{setConfig(t){this._config=t}static{this.styles=a`
    .card-config { padding: 16px; }
    .row { margin-bottom: 16px; }
    label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 4px; color: var(--primary-text-color); }
    ha-textfield { display: block; }
    .hint { font-size: 11px; color: var(--secondary-text-color); margin-top: 4px; }
    .section-title { font-weight: 700; font-size: 13px; margin: 16px 0 8px; border-bottom: 1px solid var(--divider-color); padding-bottom: 4px; }
    .plans-list { display: flex; flex-direction: column; gap: 4px; }
    .plan-entry { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px; border-radius: 4px; background: var(--secondary-background-color); font-size: 12px; }
    .plan-active { font-weight: 700; color: var(--primary-color); }
  `}render(){if(!this._config)return Y``;const t=Object.values(this._config.floorplans);return Y`
      <div class="card-config">
        <div class="row">
          <label>Card Title</label>
          <ha-textfield
            label="Title (optional)"
            .value=${this._config.title??""}
            @change=${t=>this._updateConfig({title:t.target.value})}
          ></ha-textfield>
        </div>

        <div class="section-title">Saved Plans (${t.length})</div>
        <div class="plans-list">
          ${t.map(t=>Y`
            <div class="plan-entry">
              <span class="${t.id===this._config.activePlanId?"plan-active":""}">${t.name}</span>
              <span style="color:var(--secondary-text-color);font-size:10px;">
                ${Object.keys(t.walls).length} walls · ${Object.keys(t.assets).length} assets
              </span>
            </div>
          `)}
        </div>

        <div class="hint">
          Use the card's Plan Selector (top toolbar) to create, rename, or switch plans.
          Changes auto-save to HA dashboard storage.
        </div>
      </div>
    `}_updateConfig(t){this._config&&Pe(this,{...this._config,...t})}}t([ut({attribute:!1})],We.prototype,"hass",void 0),t([gt()],We.prototype,"_config",void 0),customElements.define("doodle-plan-card",Ue),customElements.define("doodle-plan-editor",We),window.customCards=window.customCards??[],window.customCards.push({type:"doodle-plan-card",name:"Doodle Plan",description:"Interactive comic-pastel floorplan creator with HA entity binding",preview:!0});
