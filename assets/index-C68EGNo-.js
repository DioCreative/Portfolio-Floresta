var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,M=1031,N=1033,P=33776,F=33777,I=33778,L=33779,R=35840,ee=35841,te=35842,ne=35843,re=36196,ie=37492,z=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,ve=37817,ye=37818,be=37819,xe=37820,Se=37821,Ce=36492,we=36494,Te=36495,Ee=36283,De=36284,Oe=36285,ke=36286,B=2300,Ae=2301,je=2302,Me=2303,V=2400,Ne=2401,H=2402,Pe=3200,Fe=`srgb`,Ie=`srgb-linear`,Le=`linear`,Re=`srgb`,ze=7680,Be=35044,Ve=35048,He=2e3;function Ue(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function We(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ge(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ke(){let e=Ge(`canvas`);return e.style.display=`block`,e}var qe={};function Je(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ye(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=Ye(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Xe(...e){let t=e.join(` `);t in qe||(qe[t]=!0,U(...e))}function Ze(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Qe={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},$e=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tt=1234567,nt=Math.PI/180,rt=180/Math.PI;function it(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(et[e&255]+et[e>>8&255]+et[e>>16&255]+et[e>>24&255]+`-`+et[t&255]+et[t>>8&255]+`-`+et[t>>16&15|64]+et[t>>24&255]+`-`+et[n&63|128]+et[n>>8&255]+`-`+et[n>>16&255]+et[n>>24&255]+et[r&255]+et[r>>8&255]+et[r>>16&255]+et[r>>24&255]).toLowerCase()}function at(e,t,n){return Math.max(t,Math.min(n,e))}function ot(e,t){return(e%t+t)%t}function st(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ct(e,t,n){return e===t?0:(n-e)/(t-e)}function lt(e,t,n){return(1-n)*e+n*t}function ut(e,t,n,r){return lt(e,t,1-Math.exp(-n*r))}function dt(e,t=1){return t-Math.abs(ot(e,t*2)-t)}function ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function pt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function mt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function ht(e,t){return e+Math.random()*(t-e)}function gt(e){return e*(.5-Math.random())}function _t(e){e!==void 0&&(tt=e);let t=tt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vt(e){return e*nt}function yt(e){return e*rt}function bt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function xt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function St(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ct(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function wt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tt(e,t){if(t.constructor===Float32Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Et(e,t){if(t.constructor===Float32Array)return e;let n=wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G={DEG2RAD:nt,RAD2DEG:rt,generateUUID:it,clamp:at,euclideanModulo:ot,mapLinear:st,inverseLerp:ct,lerp:lt,damp:ut,pingpong:dt,smoothstep:ft,smootherstep:pt,randInt:mt,randFloat:ht,randFloatSpread:gt,seededRandom:_t,degToRad:vt,radToDeg:yt,isPowerOfTwo:bt,ceilPowerOfTwo:xt,floorPowerOfTwo:St,setQuaternionFromProperEuler:Ct,normalize:Et,denormalize:Tt},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ot.copy(this).projectOnVector(e),this.sub(Ot)}reflect(e){return this.sub(Ot.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ot=new q,kt=new Dt,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Xe(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(At.makeScale(e,t)),this}rotate(e){return Xe(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(At.makeRotation(-e)),this}translate(e,t){return Xe(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(At.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},At=new J,jt=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mt=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nt(){let e={enabled:!0,workingColorSpace:Ie,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ft(e.r),e.g=Ft(e.g),e.b=Ft(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=It(e.r),e.g=It(e.g),e.b=It(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Le:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ie]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:jt,fromXYZ:Mt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:jt,fromXYZ:Mt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),e}var Pt=Nt();function Ft(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function It(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Lt,Rt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lt===void 0&&(Lt=Ge(`canvas`)),Lt.width=e.width,Lt.height=e.height;let t=Lt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Lt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ge(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ft(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ft(t[e]/255)*255):t[e]=Ft(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},zt=0,Bt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zt++}),this.uuid=it(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Vt(r[t].image)):e.push(Vt(r[t]))}else e=Vt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Vt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Rt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var Ht=0,Ut=new q,Wt=class e extends $e{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=it(),this.name=``,this.source=new Bt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ut).x}get height(){return this.source.getSize(Ut).y}get depth(){return this.source.getSize(Ut).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null,Wt.DEFAULT_MAPPING=300,Wt.DEFAULT_ANISOTROPY=1;var Gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kt=class extends $e{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Wt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Bt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},qt=class extends Kt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jt=class extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yt=class extends Wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Xt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Zt.setFromMatrixColumn(e,0).length(),i=1/Zt.setFromMatrixColumn(e,1).length(),a=1/Zt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($t,e,en)}lookAt(e,t,n){let r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),tn.crossVectors(n,rn),tn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),tn.crossVectors(n,rn)),tn.normalize(),nn.crossVectors(rn,tn),r[0]=tn.x,r[4]=nn.x,r[8]=rn.x,r[1]=tn.y,r[5]=nn.y,r[9]=rn.y,r[2]=tn.z,r[6]=nn.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Zt.set(r[0],r[1],r[2]).length(),o=Zt.set(r[4],r[5],r[6]).length(),s=Zt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Qt.copy(this);let c=1/a,l=1/o,u=1/s;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=l,Qt.elements[5]*=l,Qt.elements[6]*=l,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,t.setFromRotationMatrix(Qt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=He,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zt=new q,Qt=new Xt,$t=new q(0,0,0),en=new q(1,1,1),tn=new q,nn=new q,rn=new q,an=new Xt,on=new Dt,sn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-at(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(at(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return an.makeRotationFromQuaternion(e),this.setFromRotationMatrix(an,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return on.setFromEuler(this),this.setFromQuaternion(on,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER=`XYZ`;var cn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ln=0,un=new q,dn=new Dt,fn=new Xt,pn=new q,mn=new q,hn=new q,gn=new Dt,_n=new q(1,0,0),vn=new q(0,1,0),yn=new q(0,0,1),bn={type:`added`},xn={type:`removed`},Sn={type:`childadded`,child:null},Cn={type:`childremoved`,child:null},wn=class e extends $e{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ln++}),this.uuid=it(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new sn,r=new Dt,i=new q(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xt},normalMatrix:{value:new J}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.multiply(dn),this}rotateOnWorldAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.premultiply(dn),this}rotateX(e){return this.rotateOnAxis(_n,e)}rotateY(e){return this.rotateOnAxis(vn,e)}rotateZ(e){return this.rotateOnAxis(yn,e)}translateOnAxis(e,t){return un.copy(e).applyQuaternion(this.quaternion),this.position.add(un.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_n,e)}translateY(e){return this.translateOnAxis(vn,e)}translateZ(e){return this.translateOnAxis(yn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pn.copy(e):pn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(mn,pn,this.up):fn.lookAt(pn,mn,this.up),this.quaternion.setFromRotationMatrix(fn),r&&(fn.extractRotation(r.matrixWorld),dn.setFromRotationMatrix(fn),this.quaternion.premultiply(dn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bn),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bn),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mn,e,hn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mn,gn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};wn.DEFAULT_UP=new q(0,1,0),wn.DEFAULT_MATRIX_AUTO_UPDATE=!0,wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=class extends wn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},En={type:`move`},Dn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(En)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},On={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},kn={h:0,s:0,l:0},An={h:0,s:0,l:0};function jn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Pt.workingColorSpace){if(e=ot(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=jn(i,r,e+1/3),this.g=jn(i,r,e),this.b=jn(i,r,e-1/3)}return Pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Fe){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fe){let n=On[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ft(e.r),this.g=Ft(e.g),this.b=Ft(e.b),this}copyLinearToSRGB(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fe){return Pt.workingToColorSpace(Mn.copy(this),e),Math.round(at(Mn.r*255,0,255))*65536+Math.round(at(Mn.g*255,0,255))*256+Math.round(at(Mn.b*255,0,255))}getHexString(e=Fe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,r=Mn.g,i=Mn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Fe){Pt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,r=Mn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(An);let n=lt(kn.h,An.h,t),r=lt(kn.s,An.s,t),i=lt(kn.l,An.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Y;Y.NAMES=On;var Nn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new Y(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Pn=class extends wn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new q,In=new q,Ln=new q,Rn=new q,zn=new q,Bn=new q,Vn=new q,Hn=new q,Un=new q,Wn=new q,Gn=new Gt,Kn=new Gt,qn=new Gt,Jn=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fn.subVectors(e,t),r.cross(Fn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Fn.subVectors(r,t),In.subVectors(n,t),Ln.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(In),s=Fn.dot(Ln),c=In.dot(In),l=In.dot(Ln),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rn)!==null&&Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Rn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Rn.x),s.addScaledVector(a,Rn.y),s.addScaledVector(o,Rn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Gn.setScalar(0),Kn.setScalar(0),qn.setScalar(0),Gn.fromBufferAttribute(e,t),Kn.fromBufferAttribute(e,n),qn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gn,i.x),a.addScaledVector(Kn,i.y),a.addScaledVector(qn,i.z),a}static isFrontFacing(e,t,n,r){return Fn.subVectors(n,t),In.subVectors(e,t),Fn.cross(In).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Fn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;zn.subVectors(r,n),Bn.subVectors(i,n),Hn.subVectors(e,n);let s=zn.dot(Hn),c=Bn.dot(Hn);if(s<=0&&c<=0)return t.copy(n);Un.subVectors(e,r);let l=zn.dot(Un),u=Bn.dot(Un);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(zn,a);Wn.subVectors(e,i);let f=zn.dot(Wn),p=Bn.dot(Wn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Bn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Vn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Vn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(zn,a).addScaledVector(Bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Zn):Zn.fromBufferAttribute(r,t),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Qn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Qn.copy(e.boundingBox)),Qn.applyMatrix4(e.matrixWorld),this.union(Qn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),or.subVectors(this.max,ar),$n.subVectors(e.a,ar),er.subVectors(e.b,ar),tr.subVectors(e.c,ar),nr.subVectors(er,$n),rr.subVectors(tr,er),ir.subVectors($n,tr);let t=[0,-nr.z,nr.y,0,-rr.z,rr.y,0,-ir.z,ir.y,nr.z,0,-nr.x,rr.z,0,-rr.x,ir.z,0,-ir.x,-nr.y,nr.x,0,-rr.y,rr.x,0,-ir.y,ir.x,0];return!lr(t,$n,er,tr,or)||(t=[1,0,0,0,1,0,0,0,1],!lr(t,$n,er,tr,or))?!1:(sr.crossVectors(nr,rr),t=[sr.x,sr.y,sr.z],lr(t,$n,er,tr,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new q,new q,new q,new q,new q,new q,new q,new q],Zn=new q,Qn=new Yn,$n=new q,er=new q,tr=new q,nr=new q,rr=new q,ir=new q,ar=new q,or=new q,sr=new q,cr=new q;function lr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){cr.fromArray(e,a);let o=i.x*Math.abs(cr.x)+i.y*Math.abs(cr.y)+i.z*Math.abs(cr.z),s=t.dot(cr),c=n.dot(cr),l=r.dot(cr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ur=new q,dr=new K,fr=0,pr=class extends $e{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Be,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:wt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix4(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyNormalMatrix(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.transformDirection(e),this.setXYZ(t,ur.x,ur.y,ur.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Tt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Et(e,this.array):Math.round(e*t)}},mr=class extends pr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},hr=class extends pr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},gr=class extends pr{constructor(e,t,n){super(new Float32Array(e),t,n)}},_r=new Yn,vr=new q,yr=new q,br=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_r.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(vr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(yr)),this.expandByPoint(vr.copy(e.center).sub(yr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xr=0,Sr=new Xt,Cr=new wn,wr=new q,Tr=new Yn,Er=new Yn,Dr=new q,Or=class e extends $e{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=it(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ue(e)?hr:mr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sr.makeRotationFromQuaternion(e),this.applyMatrix4(Sr),this}rotateX(e){return Sr.makeRotationX(e),this.applyMatrix4(Sr),this}rotateY(e){return Sr.makeRotationY(e),this.applyMatrix4(Sr),this}rotateZ(e){return Sr.makeRotationZ(e),this.applyMatrix4(Sr),this}translate(e,t,n){return Sr.makeTranslation(e,t,n),this.applyMatrix4(Sr),this}scale(e,t,n){return Sr.makeScale(e,t,n),this.applyMatrix4(Sr),this}lookAt(e){return Cr.lookAt(e),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new gr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tr.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,Tr.min),this.boundingBox.expandByPoint(Dr),Dr.addVectors(this.boundingBox.max,Tr.max),this.boundingBox.expandByPoint(Dr)):(this.boundingBox.expandByPoint(Tr.min),this.boundingBox.expandByPoint(Tr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(Tr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(Tr.min,Er.min),Tr.expandByPoint(Dr),Dr.addVectors(Tr.max,Er.max),Tr.expandByPoint(Dr)):(Tr.expandByPoint(Er.min),Tr.expandByPoint(Er.max))}Tr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Dr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Dr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Dr.fromBufferAttribute(a,t),o&&(wr.fromBufferAttribute(e,t),Dr.add(wr)),r=Math.max(r,n.distanceToSquared(Dr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new pr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new pr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dr.fromBufferAttribute(e,t),Dr.normalize(),e.setXYZ(t,Dr.x,Dr.y,Dr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new pr(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},kr=new q,Ar=new q,jr=new J,Mr=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=kr.subVectors(n,t).cross(Ar.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(kr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jr.getNormalMatrix(e),r=this.coplanarPoint(kr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nr=0,Pr=class extends $e{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nr++}),this.uuid=it(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ze,this.stencilZFail=ze,this.stencilZPass=ze,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Mr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Fr=new q,Ir=new q,Lr=new q,Rr=new q,zr=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fr.copy(this.origin).addScaledVector(this.direction,t),Fr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ir.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(Ir);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Lr),o=Rr.dot(this.direction),s=-Rr.dot(Lr),c=Rr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ir).addScaledVector(Lr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Fr.subVectors(e.center,this.origin);let n=Fr.dot(this.direction),r=Fr.dot(Fr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Fr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,ne=j-P*N,re=M-F*N,ie=ne*te-re*ee,z=L*re-R*ne,ae=ee*R-te*L;if(r){if(ie<0||z<0||ae<0)return null}else if((ie<0||z<0||ae<0)&&(ie>0||z>0||ae>0))return null;let oe=ie+z+ae;if(oe===0)return null;let se=I*(ie*D+z*A+ae*N);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Br=class extends Pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vr=new Xt,Hr=new zr,Ur=new br,Wr=new q,Gr=new q,Kr=new q,qr=new q,Jr=new q,Yr=new q,Xr=new q,Zr=new q,X=class extends wn{constructor(e=new Or,t=new Br){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Yr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Jr.fromBufferAttribute(s,e),a?Yr.addScaledVector(Jr,r):Yr.addScaledVector(Jr.sub(t),r))}t.add(Yr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(i),Hr.copy(e.ray).recast(e.near),Ur.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Ur,Wr)===null||Hr.origin.distanceToSquared(Wr)>(e.far-e.near)**2)||(Vr.copy(i).invert(),Hr.copy(e.ray).applyMatrix4(Vr),(n.boundingBox===null||Hr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=$r(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=$r(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=$r(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=$r(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Qr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Zr.copy(s),Zr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Zr);return l<n.near||l>n.far?null:{distance:l,point:Zr.clone(),object:e}}function $r(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Gr),e.getVertexPosition(c,Kr),e.getVertexPosition(l,qr);let u=Qr(e,t,n,r,Gr,Kr,qr,Xr);if(u){let e=new q;Jn.getBarycoord(Xr,Gr,Kr,qr,e),i&&(u.uv=Jn.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=Jn.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=Jn.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};Jn.getNormal(Gr,Kr,qr,t.normal),u.face=t,u.barycoord=e}return u}var ei=class extends Wt{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ti=class extends pr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ni=new Xt,ri=new Xt,ii=[],ai=new Yn,oi=new Xt,si=new X,ci=new br,li=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,oi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ni),ai.copy(e.boundingBox).applyMatrix4(ni),this.boundingBox.union(ai)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new br),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ni),ci.copy(e.boundingSphere).applyMatrix4(ni),this.boundingSphere.union(ci)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(si.geometry=this.geometry,si.material=this.material,si.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ci.copy(this.boundingSphere),ci.applyMatrix4(n),e.ray.intersectsSphere(ci)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ni),ri.multiplyMatrices(n,ni),si.matrixWorld=ri,si.raycast(e,ii);for(let e=0,n=ii.length;e<n;e++){let n=ii[e];n.instanceId=i,n.object=this,t.push(n)}ii.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ui=new br,di=new K(.5,.5),fi=new q,pi=class{constructor(e=new Mr,t=new Mr,n=new Mr,r=new Mr,i=new Mr,a=new Mr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=He,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){return ui.center.set(0,0,0),ui.radius=.7071067811865476+di.distanceTo(e.center),ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fi.x=r.normal.x>0?e.max.x:e.min.x,fi.y=r.normal.y>0?e.max.y:e.min.y,fi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mi=new Xt,hi=class e{constructor(){this.coordinateSystem=He,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];mi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pi),n[e].setFromProjectionMatrix(mi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gi=class extends Pr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_i=new Xt,vi=new zr,yi=new br,bi=new q,xi=class extends wn{constructor(e=new Or,t=new gi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yi.copy(n.boundingSphere),yi.applyMatrix4(r),yi.radius+=i,e.ray.intersectsSphere(yi)===!1)return;_i.copy(r).invert(),vi.copy(e.ray).applyMatrix4(_i);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);bi.fromBufferAttribute(l,n),Si(bi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)bi.fromBufferAttribute(l,a),Si(bi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Si(e,t,n,r,i,a,o){let s=vi.distanceSqToPoint(e);if(s<n){let n=new q;vi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ci=class extends Wt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wi=class extends Wt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ti=class extends Wt{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ei=class extends Ti{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Di=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Z=class e extends Or{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new gr(c,3)),this.setAttribute(`normal`,new gr(l,3)),this.setAttribute(`uv`,new gr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Oi=class e extends Or{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new q,l=new K;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new gr(a,3)),this.setAttribute(`normal`,new gr(o,3)),this.setAttribute(`uv`,new gr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ki=class e extends Or{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new gr(u,3)),this.setAttribute(`normal`,new gr(d,3)),this.setAttribute(`uv`,new gr(f,2));function _(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ai=class e extends ki{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ji=class e extends Or{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new gr(i,3)),this.setAttribute(`normal`,new gr(i.slice(),3)),this.setAttribute(`uv`,new gr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new q,r=new q,i=new q;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new q;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new q;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new q,t=new q,n=new q,r=new q,o=new K,s=new K,c=new K;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Mi=class e extends ji{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ni=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){U(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new Xt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(at(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(at(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Pi=class extends Ni{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fi=class extends Pi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ii(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Li=new q,Ri=new q,zi=new Ii,Bi=new Ii,Vi=new Ii,Hi=class extends Ni{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ri.subVectors(r[0],r[1]).add(r[0]),c=Ri);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Li.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Li),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),zi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Bi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Vi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(zi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Bi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Vi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(zi.calc(s),Bi.calc(s),Vi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ui(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Wi(e,t){let n=1-e;return n*n*t}function Gi(e,t){return 2*(1-e)*e*t}function Ki(e,t){return e*e*t}function qi(e,t,n,r){return Wi(e,t)+Gi(e,n)+Ki(e,r)}function Ji(e,t){let n=1-e;return n*n*n*t}function Yi(e,t){let n=1-e;return 3*n*n*e*t}function Xi(e,t){return 3*(1-e)*e*e*t}function Zi(e,t){return e*e*e*t}function Qi(e,t,n,r,i){return Ji(e,t)+Yi(e,n)+Xi(e,r)+Zi(e,i)}var $i=class extends Ni{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Qi(e,r.x,i.x,a.x,o.x),Qi(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends Ni{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Qi(e,r.x,i.x,a.x,o.x),Qi(e,r.y,i.y,a.y,o.y),Qi(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends Ni{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Ni{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ra=class extends Ni{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(qi(e,r.x,i.x,a.x),qi(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Ni{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(qi(e,r.x,i.x,a.x),qi(e,r.y,i.y,a.y),qi(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ui(o,s.x,c.x,l.x,u.x),Ui(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},oa=Object.freeze({__proto__:null,ArcCurve:Fi,CatmullRomCurve3:Hi,CubicBezierCurve:$i,CubicBezierCurve3:ea,EllipseCurve:Pi,LineCurve:ta,LineCurve3:na,QuadraticBezierCurve:ra,QuadraticBezierCurve3:ia,SplineCurve:aa}),sa=class extends Ni{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new oa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new oa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ca=class extends sa{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ta(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ra(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new $i(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new aa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Pi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},la=class extends ca{constructor(e){super(e),this.uuid=it(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ca().fromJSON(n))}return this}};function ua(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=da(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=va(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pa(a,o,n,s,c,l,0),o}function da(e,t,n,r,i){let a;if(i===Ha(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=za(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=za(i/r|0,e[i],e[i+1],a);return a&&ja(a,a.next)&&(Ba(a),a=a.next),a}function fa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ja(n,n.next)||Aa(n.prev,n,n.next)===0)){if(Ba(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ca(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ha(e,r,i,a):ma(e))t.push(c.i,e.i,l.i),Ba(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ga(fa(e),t),pa(e,t,n,r,i,a,2)):o===2&&_a(e,t,n,r,i,a):pa(fa(e),t,n,r,i,a,1);break}}}function ma(e){let t=e.prev,n=e,r=e.next;if(Aa(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Oa(i,s,a,c,o,l,m.x,m.y)&&Aa(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ha(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Aa(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ta(p,m,t,n,r),v=Ta(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Oa(s,u,c,d,l,f,y.x,y.y)&&Aa(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Oa(s,u,c,d,l,f,b.x,b.y)&&Aa(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Oa(s,u,c,d,l,f,y.x,y.y)&&Aa(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Oa(s,u,c,d,l,f,b.x,b.y)&&Aa(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ga(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ja(r,i)&&Ma(r,n,n.next,i)&&Ia(r,i)&&Ia(i,r)&&(t.push(r.i,n.i,i.i),Ba(n),Ba(n.next),n=e=i),n=n.next}while(n!==e);return fa(n)}function _a(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ka(o,e)){let s=Ra(o,e);o=fa(o,o.next),s=fa(s,s.next),pa(o,t,n,r,i,a,0),pa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function va(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=da(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ea(o))}i.sort(ya);for(let e=0;e<i.length;e++)n=ba(i[e],n);return n}function ya(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function ba(e,t){let n=xa(e,t);if(!n)return t;let r=Ra(n,e);return fa(r,r.next),fa(n,n.next)}function xa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ja(e,n))return n;do{if(ja(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Da(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ia(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Sa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Sa(e,t){return Aa(e.prev,e,t.prev)<0&&Aa(t.next,e,e.next)<0}function Ca(e,t,n,r){let i=e;do i.z===0&&(i.z=Ta(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,wa(i)}function wa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ta(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ea(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Da(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Oa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Da(e,t,n,r,i,a,o,s)}function ka(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Fa(e,t)&&(Ia(e,t)&&Ia(t,e)&&La(e,t)&&(Aa(e.prev,e,t.prev)||Aa(e,t.prev,t))||ja(e,t)&&Aa(e.prev,e,e.next)>0&&Aa(t.prev,t,t.next)>0)}function Aa(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ja(e,t){return e.x===t.x&&e.y===t.y}function Ma(e,t,n,r){let i=Pa(Aa(e,t,n)),a=Pa(Aa(e,t,r)),o=Pa(Aa(n,r,e)),s=Pa(Aa(n,r,t));return!!(i!==a&&o!==s||i===0&&Na(e,n,t)||a===0&&Na(e,r,t)||o===0&&Na(n,e,r)||s===0&&Na(n,t,r))}function Na(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Pa(e){return e>0?1:e<0?-1:0}function Fa(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ma(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ia(e,t){return Aa(e.prev,e,e.next)<0?Aa(e,t,e.next)>=0&&Aa(e,e.prev,t)>=0:Aa(e,t,e.prev)<0||Aa(e,e.next,t)<0}function La(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ra(e,t){let n=Va(e.i,e.x,e.y),r=Va(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function za(e,t,n,r){let i=Va(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ba(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Va(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ha(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Ua=class{static triangulate(e,t,n=2){return ua(e,t,n)}},Wa=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Ga(e),Ka(n,e);let a=e.length;t.forEach(Ga);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ka(n,t[e]);let o=Ua.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Ga(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ka(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var qa=class e extends ji{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ja=class e extends ji{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ya=class e extends Or{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new gr(p,3)),this.setAttribute(`normal`,new gr(m,3)),this.setAttribute(`uv`,new gr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Xa=class e extends Or{constructor(e=new la([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new gr(r,3)),this.setAttribute(`normal`,new gr(i,3)),this.setAttribute(`uv`,new gr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Wa.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Wa.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Wa.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Za(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Za(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Qa=class e extends Or{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new gr(p,3)),this.setAttribute(`normal`,new gr(m,3)),this.setAttribute(`uv`,new gr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},$a=class e extends Or{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new gr(c,3)),this.setAttribute(`normal`,new gr(l,3)),this.setAttribute(`uv`,new gr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},eo=class e extends Or{constructor(e=new ia(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,s=new q,c=new K,l=new q,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new gr(u,3)),this.setAttribute(`normal`,new gr(d,3)),this.setAttribute(`uv`,new gr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new oa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function to(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ro(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ro(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function no(e){let t={};for(let n=0;n<e.length;n++){let r=to(e[n]);for(let e in r)t[e]=r[e]}return t}function ro(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function io(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ao(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pt.workingColorSpace}var oo={clone:to,merge:no},so=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,co=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lo=class extends Pr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=so,this.fragmentShader=co,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=to(e.uniforms),this.uniformsGroups=io(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Gt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Xt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uo=class extends lo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Q=class extends Pr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fo=class extends Pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Pe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},po=class extends Pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ho(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var go=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_o=class extends go{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:V,endingEnd:V}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ne:i=e,o=2*t-n;break;case H:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ne:a=e,s=2*n-t;break;case H:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vo=class extends go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yo=class extends go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bo=class extends go{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Co(n,t,g,y,r);i[p]=xo(x,o,_,b,m)}return i}};function xo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function So(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Co(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=So(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mo(t,this.TimeBufferType),this.values=mo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mo(e.times,Array),values:mo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ho(e.settings)&&(n.settings={inTangents:mo(e.settings.inTangents,Array),outTangents:mo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case B:t=this.InterpolantFactoryMethodDiscrete;break;case Ae:t=this.InterpolantFactoryMethodLinear;break;case je:t=this.InterpolantFactoryMethodSmooth;break;case Me:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return B;case this.InterpolantFactoryMethodLinear:return Ae;case this.InterpolantFactoryMethodSmooth:return je;case this.InterpolantFactoryMethodBezier:return Me}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ho(this.settings)&&(To(this.settings.inTangents,e),To(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ho(this.settings)&&(Eo(this.settings.inTangents,e),Eo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&We(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===je,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ho(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function To(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Eo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wo.prototype.ValueTypeName=``,wo.prototype.TimeBufferType=Float32Array,wo.prototype.ValueBufferType=Float32Array,wo.prototype.DefaultInterpolation=Ae;var Do=class extends wo{constructor(e,t,n){super(e,t,n)}};Do.prototype.ValueTypeName=`bool`,Do.prototype.ValueBufferType=Array,Do.prototype.DefaultInterpolation=B,Do.prototype.InterpolantFactoryMethodLinear=void 0,Do.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}};Oo.prototype.ValueTypeName=`color`;var ko=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}};ko.prototype.ValueTypeName=`number`;var Ao=class extends go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Dt.slerpFlat(i,0,a,c-o,a,c,s);return i}},jo=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}};jo.prototype.ValueTypeName=`quaternion`,jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends wo{constructor(e,t,n){super(e,t,n)}};Mo.prototype.ValueTypeName=`string`,Mo.prototype.ValueBufferType=Array,Mo.prototype.DefaultInterpolation=B,Mo.prototype.InterpolantFactoryMethodLinear=void 0,Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}};No.prototype.ValueTypeName=`vector`;var Po=class extends wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fo=class extends Po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Io=new Xt,Lo=new q,Ro=new q,zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pi,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lo),Ro.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ro),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Io,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bo=new q,Vo=new Dt,Ho=new q,Uo=class extends wn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=He,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bo,Vo,Ho),Ho.x===1&&Ho.y===1&&Ho.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,Vo,Ho.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Bo,Vo,Ho),Ho.x===1&&Ho.y===1&&Ho.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,Vo,Ho.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wo=new q,Go=new K,Ko=new K,qo=class extends Uo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rt*2*Math.atan(Math.tan(nt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wo.x,Wo.y).multiplyScalar(-e/Wo.z),Wo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wo.x,Wo.y).multiplyScalar(-e/Wo.z)}getViewSize(e,t){return this.getViewBounds(e,Go,Ko),t.subVectors(Ko,Go)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jo=class extends zo{constructor(){super(new qo(90,1,.5,500)),this.isPointLightShadow=!0}},Yo=class extends Po{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Jo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xo=class extends Uo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zo=class extends zo{constructor(){super(new Xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qo=class extends Po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Zo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},$o=-90,es=1,ts=class extends wn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qo($o,es,e,t);r.layers=this.layers,this.add(r);let i=new qo($o,es,e,t);i.layers=this.layers,this.add(i);let a=new qo($o,es,e,t);a.layers=this.layers,this.add(a);let o=new qo($o,es,e,t);o.layers=this.layers,this.add(o);let s=new qo($o,es,e,t);s.layers=this.layers,this.add(s);let c=new qo($o,es,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ns=class extends qo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=is.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function is(){this._document.hidden===!1&&this.reset()}var as=`\\[\\]\\.:\\/`,os=RegExp(`[\\[\\]\\.:\\/]`,`g`),ss=`[^\\[\\]\\.:\\/]`,cs=`[^`+as.replace(`\\.`,``)+`]`,ls=`((?:WC+[\\/:])*)`.replace(`WC`,ss),us=`(WCOD+)?`.replace(`WCOD`,cs),ds=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ss),fs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ss),ps=RegExp(`^`+ls+us+ds+fs+`$`),ms=[`material`,`materials`,`bones`,`map`],hs=class{constructor(e,t,n){let r=n||gs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(os,``)}static parseTrackName(e){let t=ps.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ms.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){W(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gs.Composite=hs,gs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gs.prototype.GetterByBindingType=[gs.prototype._getValue_direct,gs.prototype._getValue_array,gs.prototype._getValue_arrayElement,gs.prototype._getValue_toArray],gs.prototype.SetterByBindingTypeAndVersioning=[[gs.prototype._setValue_direct,gs.prototype._setValue_direct_setNeedsUpdate,gs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gs.prototype._setValue_array,gs.prototype._setValue_array_setNeedsUpdate,gs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gs.prototype._setValue_arrayElement,gs.prototype._setValue_arrayElement_setNeedsUpdate,gs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gs.prototype._setValue_fromArray,gs.prototype._setValue_fromArray_setNeedsUpdate,gs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _s=new Xt,vs=class{constructor(e,t,n=0,r=1/0){this.ray=new zr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new cn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):W(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return _s.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_s),this}intersectObject(e,t=!0,n=[]){return bs(e,this,n,t),n.sort(ys),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)bs(e[r],this,n,t);return n.sort(ys),n}};function ys(e,t){return e.distance-t.distance}function bs(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)bs(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function xs(e,t,n,r){let i=Ss(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ee:case ne:return Math.max(e,16)*Math.max(t,8)/4;case R:case te:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case z:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ce:case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ss(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Cs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ws(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ts={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},$={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},Es={basic:{uniforms:no([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Ts.meshbasic_vert,fragmentShader:Ts.meshbasic_frag},lambert:{uniforms:no([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Ts.meshlambert_vert,fragmentShader:Ts.meshlambert_frag},phong:{uniforms:no([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ts.meshphong_vert,fragmentShader:Ts.meshphong_frag},standard:{uniforms:no([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ts.meshphysical_vert,fragmentShader:Ts.meshphysical_frag},toon:{uniforms:no([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Y(0)}}]),vertexShader:Ts.meshtoon_vert,fragmentShader:Ts.meshtoon_frag},matcap:{uniforms:no([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Ts.meshmatcap_vert,fragmentShader:Ts.meshmatcap_frag},points:{uniforms:no([$.points,$.fog]),vertexShader:Ts.points_vert,fragmentShader:Ts.points_frag},dashed:{uniforms:no([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ts.linedashed_vert,fragmentShader:Ts.linedashed_frag},depth:{uniforms:no([$.common,$.displacementmap]),vertexShader:Ts.depth_vert,fragmentShader:Ts.depth_frag},normal:{uniforms:no([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Ts.meshnormal_vert,fragmentShader:Ts.meshnormal_frag},sprite:{uniforms:no([$.sprite,$.fog]),vertexShader:Ts.sprite_vert,fragmentShader:Ts.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ts.background_vert,fragmentShader:Ts.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:Ts.backgroundCube_vert,fragmentShader:Ts.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ts.cube_vert,fragmentShader:Ts.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ts.equirect_vert,fragmentShader:Ts.equirect_frag},distance:{uniforms:no([$.common,$.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ts.distance_vert,fragmentShader:Ts.distance_frag},shadow:{uniforms:no([$.lights,$.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Ts.shadow_vert,fragmentShader:Ts.shadow_frag}};Es.physical={uniforms:no([Es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:Ts.meshphysical_vert,fragmentShader:Ts.meshphysical_frag};var Ds={r:0,b:0,g:0},Os=new Xt,ks=new J;ks.set(-1,0,0,0,1,0,0,0,1);function As(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new Z(1,1,1),new lo({name:`BackgroundCubeMaterial`,uniforms:to(Es.backgroundCube.uniforms),vertexShader:Es.backgroundCube.vertexShader,fragmentShader:Es.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Os.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ks),l.material.toneMapped=Pt.getTransfer(i.colorSpace)!==Re,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new Ya(2,2),new lo({name:`BackgroundMaterial`,uniforms:to(Es.background.uniforms),vertexShader:Es.background.vertexShader,fragmentShader:Es.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(i.colorSpace)!==Re,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ds,ao(e)),n.buffers.color.setClear(Ds.r,Ds.g,Ds.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function js(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ms(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ns(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ps(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Mr,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Fs=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ci(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Z(5,5,5),i=new lo({name:`CubemapFromEquirect`,uniforms:to(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new ts(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Is=256,Ls=3,Rs=20,zs=256,Bs=16,Vs=3,Hs=new q,Us=new Y,Ws=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ts(1,10,null),this._boxMesh=new X(new Z(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Hs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Us));let h=new ts(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Is,St(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Is:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gs(e,!1,!1),n=Math.log2(e)-Ls;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zs()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xs()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qs(),this._integrationMaterial=Js());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Bs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Vs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(zs*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ys());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Gs(e,t,n){return new Fs(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:Ie,depthBuffer:n})}function Ks(e,t,n){return new lo({name:e,uniforms:t,vertexShader:Ts.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function qs(){return Ks(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zs}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Js(){return Ks(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bs}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ys(){return Ks(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rs}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Xs(){return Ks(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Zs(){return Ks(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qs(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Fs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ws(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ws(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function $s(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Xe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ec(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?hr:mr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function tc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function nc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function rc(e,t,n){let r=new WeakMap,i=new Gt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Jt(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ic(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ac={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function oc(e,t,n,r,i,a){let o=new qt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Or;u.setAttribute(`position`,new gr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new gr([0,2,0,0,2,0],2));let d=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new Xo(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new qt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new qt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ti(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Pt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ac[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var sc=new Wt,cc=new Ti(1,1),lc=new Ei(1),uc=new Jt,dc=new Yt,fc=new Ci,pc=[],mc=[],hc=new Float32Array(16),gc=new Float32Array(9),_c=new Float32Array(4);function vc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=pc[i];if(a===void 0&&(a=new Float32Array(i),pc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function yc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function bc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function xc(e,t){let n=mc[t];n===void 0&&(n=new Int32Array(t),mc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Sc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yc(n,t))return;e.uniform2fv(this.addr,t),bc(n,t)}}function wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yc(n,t))return;e.uniform3fv(this.addr,t),bc(n,t)}}function Tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yc(n,t))return;e.uniform4fv(this.addr,t),bc(n,t)}}function Ec(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bc(n,t)}else{if(yc(n,r))return;_c.set(r),e.uniformMatrix2fv(this.addr,!1,_c),bc(n,r)}}function Dc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bc(n,t)}else{if(yc(n,r))return;gc.set(r),e.uniformMatrix3fv(this.addr,!1,gc),bc(n,r)}}function Oc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bc(n,t)}else{if(yc(n,r))return;hc.set(r),e.uniformMatrix4fv(this.addr,!1,hc),bc(n,r)}}function kc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yc(n,t))return;e.uniform2iv(this.addr,t),bc(n,t)}}function jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yc(n,t))return;e.uniform3iv(this.addr,t),bc(n,t)}}function Mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yc(n,t))return;e.uniform4iv(this.addr,t),bc(n,t)}}function Nc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yc(n,t))return;e.uniform2uiv(this.addr,t),bc(n,t)}}function Fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yc(n,t))return;e.uniform3uiv(this.addr,t),bc(n,t)}}function Ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yc(n,t))return;e.uniform4uiv(this.addr,t),bc(n,t)}}function Lc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Rc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Lc(cc):sc,n.setTexture2D(t||a,i)}function zc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||dc,i)}function Bc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Lc(lc):fc,n.setTextureCube(t||a,i)}function Vc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||uc,i)}function Hc(e){switch(e){case 5126:return Sc;case 35664:return Cc;case 35665:return wc;case 35666:return Tc;case 35674:return Ec;case 35675:return Dc;case 35676:return Oc;case 5124:case 35670:return kc;case 35667:case 35671:return Ac;case 35668:case 35672:return jc;case 35669:case 35673:return Mc;case 5125:return Nc;case 36294:return Pc;case 36295:return Fc;case 36296:return Ic;case 35678:case 36198:case 36298:case 36306:case 35682:return Rc;case 35679:case 36299:case 36307:return zc;case 35680:case 36300:case 36308:case 36293:return Bc;case 36289:case 36303:case 36311:case 36292:return Vc}}function Uc(e,t){e.uniform1fv(this.addr,t)}function Wc(e,t){let n=vc(t,this.size,2);e.uniform2fv(this.addr,n)}function Gc(e,t){let n=vc(t,this.size,3);e.uniform3fv(this.addr,n)}function Kc(e,t){let n=vc(t,this.size,4);e.uniform4fv(this.addr,n)}function qc(e,t){let n=vc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Jc(e,t){let n=vc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Yc(e,t){let n=vc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Xc(e,t){e.uniform1iv(this.addr,t)}function Zc(e,t){e.uniform2iv(this.addr,t)}function Qc(e,t){e.uniform3iv(this.addr,t)}function $c(e,t){e.uniform4iv(this.addr,t)}function el(e,t){e.uniform1uiv(this.addr,t)}function tl(e,t){e.uniform2uiv(this.addr,t)}function nl(e,t){e.uniform3uiv(this.addr,t)}function rl(e,t){e.uniform4uiv(this.addr,t)}function il(e,t,n){let r=this.cache,i=t.length,a=xc(n,i);yc(r,a)||(e.uniform1iv(this.addr,a),bc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Lc(cc):sc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function al(e,t,n){let r=this.cache,i=t.length,a=xc(n,i);yc(r,a)||(e.uniform1iv(this.addr,a),bc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||dc,a[e])}function ol(e,t,n){let r=this.cache,i=t.length,a=xc(n,i);yc(r,a)||(e.uniform1iv(this.addr,a),bc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Lc(lc):fc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function sl(e,t,n){let r=this.cache,i=t.length,a=xc(n,i);yc(r,a)||(e.uniform1iv(this.addr,a),bc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||uc,a[e])}function cl(e){switch(e){case 5126:return Uc;case 35664:return Wc;case 35665:return Gc;case 35666:return Kc;case 35674:return qc;case 35675:return Jc;case 35676:return Yc;case 5124:case 35670:return Xc;case 35667:case 35671:return Zc;case 35668:case 35672:return Qc;case 35669:case 35673:return $c;case 5125:return el;case 36294:return tl;case 36295:return nl;case 36296:return rl;case 35678:case 36198:case 36298:case 36306:case 35682:return il;case 35679:case 36299:case 36307:return al;case 35680:case 36300:case 36308:case 36293:return ol;case 36289:case 36303:case 36311:case 36292:return sl}}var ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hc(t.type)}},ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cl(t.type)}},dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function pl(e,t){e.seq.push(t),e.map[t.id]=t}function ml(e,t,n){let r=e.name,i=r.length;for(fl.lastIndex=0;;){let a=fl.exec(r),o=fl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){pl(n,l===void 0?new ll(s,e,t):new ul(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new dl(s),pl(n,e)),n=e}}}var hl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ml(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function gl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var _l=37297,vl=0;function yl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var bl=new J;function xl(e){Pt._getMatrix(bl,Pt.workingColorSpace,e);let t=`mat3( ${bl.elements.map(e=>e.toFixed(4))} )`;switch(Pt.getTransfer(e)){case Le:return[t,`LinearTransferOETF`];case Re:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Sl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+yl(e.getShaderSource(t),r)}return i}function Cl(e,t){let n=xl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var wl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Tl(e,t){let n=wl[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var El=new q;function Dl(){return Pt.getLuminanceCoefficients(El),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${El.x.toFixed(4)}, ${El.y.toFixed(4)}, ${El.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ol(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(jl).join(`
`)}function kl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Al(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function jl(e){return e!==``}function Ml(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(e){return e.replace(Pl,Il)}function Il(e,t){let n=Ts[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Fl(n)}var Ll=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rl(e){return e.replace(Ll,zl)}function zl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Bl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Vl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Hl(e){return Vl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ul={302:`ENVMAP_MODE_REFRACTION`};function Wl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ul[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Gl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Kl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Gl[e.combine]||`ENVMAP_BLENDING_NONE`}function ql(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Hl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Wl(n),d=Kl(n),f=Ol(n),p=kl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(jl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(jl).join(`
`),g.length>0&&(g+=`
`)):(h=[Bl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(jl).join(`
`),g=[Bl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ts.tonemapping_pars_fragment,n.toneMapping===0?``:Tl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ts.colorspace_pars_fragment,Cl(`linearToOutputTexel`,n.outputColorSpace),Dl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(jl).join(`
`)),o=Fl(o),o=Ml(o,n),o=Nl(o,n),s=Fl(s),s=Ml(s,n),s=Nl(s,n),o=Rl(o),s=Rl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=gl(i,i.VERTEX_SHADER,v),x=gl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Sl(i,b,`vertex`),n=Sl(i,x,`fragment`);W(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new hl(i,m),w=Al(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,_l)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=vl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Jl=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xl(e),t.set(e,n)),n}},Xl=class{constructor(e){this.id=Jl++,this.code=e,this.usedTimes=0}};function Zl(e){return e===1030||e===37490||e===36285}function Ql(e,t,n,r,i,a){let o=new cn,s=new Yl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Es[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,R=!!i.aoMap,ee=!!i.lightMap,te=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,z=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,ve=ce&&!!i.diffuseRoughnessMap,ye=de&&!!i.iridescenceMap,be=de&&!!i.iridescenceThicknessMap,xe=fe&&!!i.sheenColorMap,Se=fe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,we=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=pe&&!!i.transmissionMap,De=pe&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,B=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,Me=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let V=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ne={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?V.length-1:null,envMapSize:L?V[0].width:null,aoMap:R,lightMap:ee,bumpMap:te,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&Zl(i.normalMap.format),metalnessMap:z,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:ve,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:fe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:pe,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:B,alphaHash:Ae,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:R&&p(i.aoMap.channel),lightMapUv:ee&&p(i.lightMap.channel),bumpMapUv:te&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:z&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:we&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ne||oe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Pt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Es[t];n=oo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ql(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function $l(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function eu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function tu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||eu),r.length>1&&r.sort(t||tu),i.length>1&&i.sort(t||tu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ru(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new nu,e.set(t,[i])):n>=r.length?(i=new nu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function iu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new Y};break;case`SpotLight`:n={position:new q,direction:new q,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function au(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ou=0;function su(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function cu(e){let t=new iu,n=au(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new Xt,o=new Xt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(su);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ou++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function lu(e){let t=new cu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function uu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new lu(e),t.set(n,[a])):r>=i.length?(a=new lu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var du=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fu=`uniform sampler2D shadow_pass;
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
}`,pu=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],mu=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],hu=new Xt,gu=new q,_u=new q;function vu(e,t,n){let r=new pi,i=new K,o=new K,s=new Gt,l=new fo,u=new po,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new lo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:du,fragmentShader:fu}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new Or;y.setAttribute(`position`,new pr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new X(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){U(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new qt(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ti(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new Fs(i.x),p.map.depthTexture=new Ei(i.x,g)):(p.map=new qt(i.x,i.y),p.map.depthTexture=new Ti(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),gu.setFromMatrixPosition(d.matrixWorld),e.position.copy(gu),_u.copy(e.position),_u.add(pu[t]),e.up.copy(mu[t]),e.lookAt(_u),e.updateMatrixWorld(),n.makeTranslation(-gu.x,-gu.y,-gu.z),hu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(hu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new qt(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function yu(e,t){function n(){let t=!1,n=new Gt,r=null,i=new Gt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Qe[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},R=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new Gt().fromArray(R),ne=new Gt().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),z(e.DEPTH_TEST),o.setFunc(3),pe(!1),me(1),z(e.CULL_FACE),de(0);function z(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ae(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function oe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function se(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ce(t){return h!==t&&(e.useProgram(t),h=t,!0)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ae(e.BLEND),g=!1);else if(g===!1&&(z(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(le[n],le[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function fe(t,n){t.side===2?ae(e.CULL_FACE):z(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function me(t){t===0?ae(e.CULL_FACE):(z(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(z(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ae(e.POLYGON_OFFSET_FILL)}function _e(t){t?z(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function ye(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)}function be(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function B(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))}function V(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function H(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:z,disable:ae,bindFramebuffer:oe,drawBuffers:se,useProgram:ce,setBlending:de,setMaterial:fe,setFlipSided:pe,setCullFace:me,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:ke,texImage3D:B,pixelStorei:je,getParameter:Ae,updateUBOMapping:Ne,uniformBlockBinding:H,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:Me,viewport:V,reset:Pe}}function bu(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new K,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Ge(`canvas`)}function D(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Le:Pt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function F(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function I(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function L(e){ee(e.target)}function R(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,L),I(e),ne(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function te(e){e.removeEventListener(`dispose`,R),I(e),ie(e)}function ne(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&re(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function re(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ie(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ee(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let z=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,n){let r=f.get(t);if(t.isVideoTexture&&we(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function se(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ge(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ce={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},le={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,L),F(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ae(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=pe(r.start,n.width,4),c=pe(t.start,n.width,4);r.start<=i+1&&s===c&&pe(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function he(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=fe(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Pt.getPrimaries(Pt.workingColorSpace),r=n.colorSpace===``?null:Pt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=D(n.image,!1,p.maxTextureSize);t=Te(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=M(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);de(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=P(n,t);if(n.isDepthTexture)u=N(n.format===O,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&me(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=xs(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=xs(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ee(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Ee(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ge(t,n,r){if(n.image.length!==6)return;let i=fe(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Pt.getPrimaries(Pt.workingColorSpace),s=n.colorSpace===``?null:Pt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Te(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=M(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=P(n,h);de(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=N(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Ee(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function _e(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=M(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Se(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=M(a.internalFormat,o,s,a.normalized,a.colorSpace);Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?se(n.depthTexture,0):oe(n.depthTexture,0);let s=a.__webglTexture,c=Se(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)ye(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(n.__webglFramebuffer[0],t,0):ye(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ve(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(p.maxSamples,e.samples)}function Ce(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Pt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=z;return e>=p.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),z+=1,e},this.resetTextureUnits=function(){z=0},this.getTextureUnits=function(){return z},this.setTextureUnits=function(e){z=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=se,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&_e(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&be(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,R),F(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ce(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=M(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),de(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)_e(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else _e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),de(s,i),_e(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),de(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)_e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else _e(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}C.clear(),b.clear()}}function xu(e,t){function n(n,r=``){let i,a=Pt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Su=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cu=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Di(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lo({vertexShader:Su,fragmentShader:Cu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new Ya(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tu=class extends $e{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new wu,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new K,k=null,A=null,j=new qo;j.viewport=new Gt;let M=new qo;M.viewport=new Gt;let N=[j,M],P=new ns,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getHandSpace()};function L(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function R(){r.removeEventListener(`select`,L),r.removeEventListener(`selectstart`,L),r.removeEventListener(`selectend`,L),r.removeEventListener(`squeeze`,L),r.removeEventListener(`squeezestart`,L),r.removeEventListener(`squeezeend`,L),r.removeEventListener(`end`,R),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}F=null,I=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,z.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,L),r.addEventListener(`selectstart`,L),r.addEventListener(`selectend`,L),r.addEventListener(`squeeze`,L),r.addEventListener(`squeezestart`,L),r.addEventListener(`squeezeend`,L),r.addEventListener(`end`,R),r.addEventListener(`inputsourceschange`,ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new qt(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new Ti(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new qt(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),z.setContext(r),z.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(F!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,I=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;te(P,i);for(let e=0;e<a.length;e++)te(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,P,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(e){return v[e]};let re=null;function ie(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=N[n];o===void 0&&(o=new qo,o.layers.enable(n),o.viewport=new Gt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Di,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let z=new Cs;z.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},Eu=new Xt,Du=new J;Du.set(-1,0,0,0,1,0,0,0,1);function Ou(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ao(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Eu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Du),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function ku(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Au=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ju=null;function Mu(){return ju===null&&(ju=new ei(Au,16,16,j,v),ju.name=`DFG_LUT`,ju.minFilter=c,ju.magFilter=c,ju.wrapS=r,ju.wrapT=r,ju.generateMipmaps=!1,ju.needsUpdate=!0),ju}var Nu=class{constructor(e={}){let{canvas:t=Ke(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([N,M,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,j=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,R=null,ee=null,te=null,ne=null;this._outputColorSpace=Fe;let re=0,ie=0,z=null,ae=-1,oe=null,se=new Gt,ce=new Gt,le=null,ue=new Y(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new Gt(0,0,fe,pe),ve=new Gt(0,0,fe,pe),ye=!1,be=new pi,xe=new hi,Se=!1,Ce=!1,we=new Xt,Te=new q,Ee=new Gt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return z===null?me:1}let B=n;function Ae(e,n){return t.getContext(e,n)}let je,Me,V,Ne,H,Pe,Ie,Le,Re,ze,Be,Ve,Ue,We,Ge,qe,Ye,Xe,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,ot,!1),t.addEventListener(`webglcontextcreationerror`,st,!1),B===null){let t=`webgl2`;if(B=Ae(t,e),B===null)throw Ae(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),W(`WebGLRenderer: `+e.message),e}function rt(){je=new $s(B),je.init(),et=new xu(B,je),Me=new Ns(B,je,e,et),V=new yu(B,je),Me.reversedDepthBuffer&&p&&V.buffers.depth.setReversed(!0),ee=B.createFramebuffer(),te=B.createFramebuffer(),ne=B.createFramebuffer(),Ne=new nc(B),H=new $l,Pe=new bu(B,je,V,H,Me,et,Ne),Ie=new Qs(I),Le=new ws(B),tt=new js(B,Le),Re=new ec(B,Le,Ne,tt),ze=new ic(B,Re,Le,tt,Ne),Xe=new rc(B,Me,Pe),Ge=new Ps(H),Be=new Ql(I,Ie,je,Me,tt,Ge),Ve=new Ou(I,H),Ue=new ru,We=new uu(je),Ye=new As(I,Ie,V,ze,_,s),qe=new vu(I,ze,Me),nt=new ku(B,Ne,Me,V),Qe=new Ms(B,je,Ne),$e=new tc(B,je,Ne),Ne.programs=Be.programs,I.capabilities=Me,I.extensions=je,I.properties=H,I.renderLists=Ue,I.shadowMap=qe,I.state=V,I.info=Ne}S!==1009&&(F=new oc(S,t.width,t.height,o,r,i));let it=new Tu(I,B);this.xr=it,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=je.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=je.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){it.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)W(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(se.copy(_e).multiplyScalar(ke()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(ce.copy(ve).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(z!==null){let t=z.texture.format;e=C.has(t)}if(e){let e=z.texture.type,t=w.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferuiv(B.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferiv(B.COLOR,0,E))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),R=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,ot,!1),t.removeEventListener(`webglcontextcreationerror`,st,!1),Ye.dispose(),Ue.dispose(),We.dispose(),Pe.dispose(),H.dispose(),Ie.dispose(),ze.dispose(),Re.dispose(),tt.dispose(),nt.dispose(),Be.dispose(),it.dispose(),it.removeEventListener(`sessionstart`,mt),it.removeEventListener(`sessionend`,ht),gt.stop()};function at(e){e.preventDefault(),Je(`WebGLRenderer: Context Lost.`),L=!0}function ot(){Je(`WebGLRenderer: Context Restored.`),L=!1;let e=Ne.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;rt(),Ne.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function st(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ct(e){let t=e.target;t.removeEventListener(`dispose`,ct),lt(t)}function lt(e){ut(e),H.remove(e)}function ut(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=G(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Le.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ke()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(je.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function dt(e,t,n,r){R!==null&&e.isNodeMaterial&&R.setObject(r,e),Se===!0&&Ge.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),R!==null&&R.renderStart(e,t,n),k=We.get(n),k.init(t),P.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),R!==null&&R.updateLights(k.state.lightsArray),Ce=this.localClippingEnabled,Se=Ge.init(this.clippingPlanes,Ce),Se===!0&&Ge.setGlobalState(this.clippingPlanes,t),R!==null&&qe.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dt(o,n,t,e),r.add(o)}else dt(i,n,t,e),r.add(i)}}),k=P.pop(),R!==null&&R.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}je.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new Cs;gt.setAnimationLoop(pt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){ft=e,it.setAnimationLoop(e),e===null?gt.stop():gt.start()},it.addEventListener(`sessionstart`,mt),it.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(L===!0)return;R!==null&&R.renderStart(e,t);let n=it.enabled===!0&&it.isPresenting===!0,r=F!==null&&(z===null||n)&&F.begin(I,z);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(t),t=it.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,z),k=We.get(e,P.length),k.init(t),k.state.textureUnits=Pe.getTextureUnits(),P.push(k),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,He,t.reversedDepth),Ce=this.localClippingEnabled,Se=Ge.init(this.clippingPlanes,Ce),O=Ue.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,I.sortObjects)}_t(e,t,0,I.sortObjects),O.finish(),R!==null&&R.updateLights(k.state.lightsArray),I.sortObjects===!0&&O.sort(he,ge),Oe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Oe&&Ye.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&Ge.beginShadows();let i=k.state.shadowsArray;if(qe.render(i,e,t),Se===!0&&Ge.endShadows(),(r&&F.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yt(n,r,e,i[t]);Oe&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(O,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Oe&&Ye.render(e),vt(O,e,t)}z!==null&&ie===0&&(Pe.updateMultisampleRenderTarget(z),Pe.updateRenderTargetMipmap(z)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),tt.resetDefaultState(),ae=-1,oe=null,P.pop(),P.length>0?(k=P[P.length-1],Pe.setTextureUnits(k.state.textureUnits),Se===!0&&Ge.setGlobalState(I.clippingPlanes,k.state.camera)):k=null,j.pop(),O=j.length>0?j[j.length-1]:null,R!==null&&R.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=ze.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Se===!0&&Ge.setGlobalState(I.clippingPlanes,n),r&&V.viewport(se.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=je.has(`EXT_color_buffer_half_float`)||je.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new qt(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,Me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||se;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),l=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(ue),de=I.getClearAlpha(),de<1&&I.setClearColor(0xffffff,.5),I.clear(),Oe&&Ye.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Se===!0&&Ge.setGlobalState(I.clippingPlanes,r),bt(e,n,r),Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a),je.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Pe.updateMultisampleRenderTarget(a),Pe.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,l),I.setClearColor(ue,de),p!==void 0&&(r.viewport=p),I.toneMapping=f}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){R!==null&&i.isNodeMaterial&&R.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=De);let r=H.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ct),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=Be.getUniforms(e),R!==null&&e.isNodeMaterial&&R.build(e,n,s),e.onBeforeCompile(s,I),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),Et(e,s),r.needsLights=Dt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=hl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function G(e,t,n,r,i){t.isScene!==!0&&(t=De),Pe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=z===null?I.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Pt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ie.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=k.state.lights;if(Se===!0&&(Ce===!0||e!==oe)){let t=e===oe&&r.id===ae;Ge.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wt(r,t,i,s,h):Ct(r,t,i),R&&r.isNodeMaterial&&R.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(V.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ae&&(ae=r.id,w=!0),C||oe!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),Me.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,Pe),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,Pe),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,Pe),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,Pe)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,Pe))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,Pe),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,Pe),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,Pe));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Xe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Mu()),w){if(E.setValue(B,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&K(O,T),a&&r.fog===!0&&Ve.refreshFogUniforms(O,a),Ve.refreshMaterialUniforms(O,r,me,pe,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}hl.upload(B,Tt(v),O,Pe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(hl.upload(B,Tt(v),O,Pe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,S),nt.bind(n,S)}}return S}function K(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Dt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){z=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,V.viewport(se),V.scissor(ce),V.setScissorTest(le),ae=-1;return}if(o.__webglFramebuffer===void 0)Pe.setupRenderTarget(e);else if(o.__hasExternalTextures)Pe.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Pe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Pe.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(_e).multiplyScalar(me).floor(),ce.copy(ve).multiplyScalar(me).floor(),le=ye;if(n!==0&&(r=ee),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(se),V.scissor(ce),V.setScissorTest(le),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function Ot(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Me.textureFormatReadable(e.format),t.__typeReadable=Me.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Ot(o);if(u.__formatReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=z===null?null:H.get(z).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=Ot(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=z===null?null:H.get(z).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ze(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Pe.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(Pe.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Pe.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Pe.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,te),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&Pe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Pe.setTextureCube(e,0):e.isData3DTexture?Pe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Pe.setTexture2DArray(e,0):Pe.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){re=0,ie=0,z=null,V.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return He}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}},Pu={path:6049084,groundNear:6458437,groundFar:4479288,horizon:0xcfe8e8,skyMid:0x98cde2,skyZenith:6268623,sunHalo:0xfff3d1,sunCore:0xfffbeb,cloud:0xffffff,cloudEmissive:0xdbeafe,trunk:5915186,flowerStem:3894837,motes:0xfff5c0,fallingLeaf:[6660877,0xd97706,0xca8a04,5078031]},Fu={grass:[3498802,4486457,5408064,2970667,6459204],pine:[2051382,2513982,1785645,3042119],broadleaf:[4028990,6065979,8037182,0xc28a3a,0xa85d38],bush:[3104310,4157500,4947266],pebble:[7105121,8157294,5723212,8748916],flower:[0xfef9c3,0xf8fafc,0xe9d5ff,0xfde68a],mushroom:[0xd97706,0xb45309,0xe7d8c9,0xc2410c]},Iu={grass:2200,pine:240,broadleaf:190,bush:250,pebble:260,flower:180,mushroom:40,motes:160,clouds:25,fallingLeaves:190,windStrength:1},Lu=[new q(0,0,12),new q(-4,0,-5),new q(5,0,-25),new q(-5,0,-45),new q(3,0,-65),new q(0,0,-80)],Ru=[{t:.06,perchSide:1,houseSide:null},{t:.3,perchSide:-1,houseSide:1},{t:.58,perchSide:1,houseSide:-1},{t:.86,perchSide:-1,houseSide:1}],zu={uTime:{value:0},uWindStrength:{value:Iu.windStrength}};function Bu(e,t={}){let n=t.amplitude??.08,r=t.frequency??1.6,i=t.minHeight??0,a=t.heightDiv??3.5;e.onBeforeCompile=e=>{e.uniforms.uTime=zu.uTime,e.uniforms.uWindStrength=zu.uWindStrength,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
                uniform float uTime;
                uniform float uWindStrength;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
                vec4 windWorldPos = vec4(transformed, 1.0);
                #ifdef USE_INSTANCING
                  windWorldPos = instanceMatrix * windWorldPos;
                #endif
                float hFactor = clamp((transformed.y - ${i.toFixed(2)}) / ${a.toFixed(2)}, 0.0, 1.5);
                float gust = sin(uTime * ${r.toFixed(2)} + windWorldPos.x * 0.35 + windWorldPos.z * 0.25);
                float sway = cos(uTime * ${(r*.72).toFixed(2)} + windWorldPos.z * 0.4) * 0.65;
                transformed.x += (gust + sway) * ${n.toFixed(3)} * hFactor * uWindStrength;
                transformed.z += sway * ${(n*.65).toFixed(3)} * hFactor * uWindStrength;`)},e.customProgramCacheKey=()=>`wind_${n}_${r}_${i}_${a}`}function Vu(e){let t=new Tn,n=new Qa(105,24,16),r=n.attributes.position,i=new Float32Array(r.count*3),a=new Y(Pu.horizon),o=new Y(Pu.skyMid),s=new Y(Pu.skyZenith),c=new Y;for(let e=0;e<r.count;e++){let t=Math.max(0,r.getY(e)/105);t<.25?c.copy(a).lerp(o,G.smoothstep(t,.01,.25)):c.copy(o).lerp(s,G.smoothstep(t,.25,.85)),i[e*3]=c.r,i[e*3+1]=c.g,i[e*3+2]=c.b}n.setAttribute(`color`,new pr(i,3));let l=new X(n,new Br({vertexColors:!0,side:1,depthWrite:!1,fog:!1}));t.add(l);let u=new q(20,35,15).normalize(),d=new X(new Oi(14,24),new Br({color:Pu.sunHalo,transparent:!0,opacity:.24,depthWrite:!1,fog:!1}));d.position.copy(u).multiplyScalar(96),d.lookAt(0,0,0);let f=new X(new Oi(5.2,24),new Br({color:Pu.sunCore,transparent:!0,opacity:.85,depthWrite:!1,fog:!1}));f.position.copy(u).multiplyScalar(95.5),f.lookAt(0,0,0),t.add(d,f),e.add(t);let p=new Q({color:Pu.cloud,emissive:Pu.cloudEmissive,emissiveIntensity:.42,roughness:.95,flatShading:!0,fog:!1}),m=new Mi(1,0),h=[];for(let t=0;t<Iu.clouds;t++){let n=new Tn,r=3+t%3;for(let e=0;e<r;e++){let t=new X(m,p);t.scale.set(1.7+Math.random()*1.5,.68+Math.random()*.45,1.3+Math.random()*1.1),t.position.set((e-(r-1)/2)*1.6,e%2*.25,(Math.random()-.5)*.85),t.rotation.y=Math.random()*Math.PI,n.add(t)}let i=1.25+Math.random()*.95;n.scale.set(i,i,i),n.position.set(-82+Math.random()*164,22+Math.random()*11,20-Math.random()*145),e.add(n),h.push({group:n,baseScale:i,speed:.45+Math.random()*.45})}return{skyGroup:t,clouds:h}}function Hu(e){let{skyGroup:t,clouds:n}=Vu(e),r=new Hi(Lu),i=r.getPoints(120),a=new Ya(160,200,128,160);a.rotateX(-Math.PI/2);let o=r.getPoints(240),s=a.attributes.position,c=new Float32Array(s.count*3),l=new Y(Pu.groundNear),u=new Y(Pu.groundFar),d=new Y;for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getZ(e)+-35,r=1/0;for(let e=0;e<o.length;e++){let i=t-o[e].x,a=n-o[e].z,s=i*i+a*a;s<r&&(r=s)}let i=r<=1.44?0:r>=100?1:G.smoothstep(Math.sqrt(r),1.2,10);d.copy(l).lerp(u,i),c[e*3]=d.r,c[e*3+1]=d.g,c[e*3+2]=d.b}a.setAttribute(`color`,new pr(c,3));let f=new X(a,new Q({vertexColors:!0,roughness:.95}));f.position.z=-35,f.receiveShadow=!0,e.add(f);let p=[{x:0,z:-80,radiusSq:5.2*5.2}],m=new q(0,1,0),h=new q,g=new q,_=new q;Ru.forEach(e=>{r.getPointAt(e.t,h),r.getTangentAt(e.t,g).normalize(),_.crossVectors(g,m).normalize(),e.perchSide!==null&&p.push({x:h.x+_.x*e.perchSide*2.2,z:h.z+_.z*e.perchSide*2.2,radiusSq:3.4*3.4}),e.houseSide!==null&&p.push({x:h.x+_.x*e.houseSide*2.55,z:h.z+_.z*e.houseSide*2.55,radiusSq:3.4*3.4})});function v(e,t){for(let n=0;n<p.length;n++){let r=e-p[n].x,i=t-p[n].z;if(r*r+i*i<p[n].radiusSq)return!0}return!1}function y(e,t,n=3){let r=n*n;for(let n=0;n<i.length;n++){let a=e-i[n].x,o=t-i[n].z;if(a*a+o*o<r)return!0}return!1}let b=new eo(r,100,1.4,8,!1);b.scale(1,.05,1);let x=new X(b,new Q({color:Pu.path,roughness:1}));x.position.y=.02,x.receiveShadow=!0,e.add(x);let S=new Q({color:Pu.trunk,roughness:.9}),C=new Q({color:0xffffff,roughness:.85,flatShading:!0});Bu(C,{amplitude:.09,frequency:1.5,minHeight:1.2,heightDiv:3.2});let w=new li(new ki(.15,.28,1.6,6),S,Iu.pine),T=new li(new Ai(1.3,3.8,7),C,Iu.pine),E=new li(new ki(.18,.32,2.2,6),S,Iu.broadleaf),D=new li(new Mi(1.5,0),C,Iu.broadleaf),O=new li(new qa(.7,0),C,Iu.bush);[w,T,E,D].forEach(e=>{e.castShadow=!0,e.receiveShadow=!0});let k=new wn,A=new Y,j=[],M=[],N=[],P=new q,F=new q;r.getPointAt(.032,P),r.getTangentAt(.032,F).normalize();let I=new Tn;I.position.set(P.x,3,P.z),I.lookAt(P.x-F.x,3,P.z-F.z);let L=document.createElement(`canvas`);L.width=1024,L.height=200;let R=L.getContext(`2d`);R.clearRect(0,0,L.width,L.height),R.font=`900 120px "Trebuchet MS", "Arial Black", sans-serif`,R.textAlign=`center`,R.textBaseline=`middle`,R.lineJoin=`round`,R.lineWidth=14,R.strokeStyle=`rgba(24, 38, 28, 0.8)`,R.strokeText(`PORTEFÓLIO`,L.width/2,L.height/2+4),R.fillStyle=`#fef9c3`,R.fillText(`PORTEFÓLIO`,L.width/2,L.height/2+4);let ee=new wi(L);ee.colorSpace=Fe;let te=new X(new Ya(3.2,.62),new Br({map:ee,transparent:!0,depthWrite:!1,side:2}));I.add(te),e.add(I);function ne(e,t,n){for(let r=0;r<j.length;r++){let i=e-j[r].x,a=t-j[r].z;if(i*i+a*a<n)return!0}return!1}function re(e=3.2,t=!0){let n=e*e,r,i,a=0;do r=(Math.random()-.5)*65,i=16-Math.random()*140,a++;while((y(r,i)||ne(r,i,n)||v(r,i))&&a<60);return a>=60?null:(t&&j.push({x:r,z:i}),{x:r,z:i})}for(let e=0;e<Iu.pine;e++){let t=re(2.5,!0);if(!t){k.scale.set(0,0,0),k.updateMatrix(),w.setMatrixAt(e,k.matrix),T.setMatrixAt(e,k.matrix);continue}let{x:n,z:r}=t,i=.75+Math.random()*.9,a=Math.random()*Math.PI*2;M.push({x:n,z:r,radius:1.35*i,topY:5*i}),k.position.set(n,.8*i,r),k.rotation.set(0,a,0),k.scale.set(i,i,i),k.updateMatrix(),w.setMatrixAt(e,k.matrix),k.position.set(n,3.1*i,r),k.updateMatrix(),T.setMatrixAt(e,k.matrix);let o=Fu.pine[Math.floor(Math.random()*Fu.pine.length)];A.setHex(o),T.setColorAt(e,A),N.push({x:n,z:r,colorHex:o})}for(let e=0;e<Iu.broadleaf;e++){let t=re(3.2,!0);if(!t){k.scale.set(0,0,0),k.updateMatrix(),E.setMatrixAt(e,k.matrix),D.setMatrixAt(e,k.matrix);continue}let{x:n,z:r}=t,i=.8+Math.random()*.85,a=Math.random()*Math.PI*2;M.push({x:n,z:r,radius:1.55*i,topY:4.7*i}),k.position.set(n,1.1*i,r),k.rotation.set(0,a,0),k.scale.set(i,i,i),k.updateMatrix(),E.setMatrixAt(e,k.matrix),k.position.set(n,3.1*i,r),k.rotation.set(Math.random()*.4,a,Math.random()*.4),k.scale.set(i*(.9+Math.random()*.3),i,i*(.9+Math.random()*.3)),k.updateMatrix(),D.setMatrixAt(e,k.matrix);let o=Fu.broadleaf[Math.floor(Math.random()*Fu.broadleaf.length)];A.setHex(o),D.setColorAt(e,A),N.push({x:n,z:r,colorHex:o})}for(let e=0;e<Iu.bush;e++){let t=re(1,!0);if(!t){k.scale.set(0,0,0),k.updateMatrix(),O.setMatrixAt(e,k.matrix);continue}let{x:n,z:r}=t,i=.5+Math.random()*.9;k.position.set(n,.3*i,r),k.rotation.set(Math.random(),Math.random(),Math.random()),k.scale.set(i*1.2,i*.7,i*1.2),k.updateMatrix(),O.setMatrixAt(e,k.matrix),A.setHex(Fu.bush[Math.floor(Math.random()*Fu.bush.length)]),O.setColorAt(e,A)}function ie(){let e=[];[{x:-.06,z:.03,h:.26,leanX:-.08,leanZ:.05,rot:.2},{x:.06,z:.02,h:.32,leanX:.09,leanZ:.04,rot:-.4},{x:0,z:-.06,h:.22,leanX:.01,leanZ:-.09,rot:1.1}].forEach(t=>{let n=.038,r=Math.cos(t.rot),i=Math.sin(t.rot);e.push(t.x-n*r,0,t.z-n*i,t.x+n*r,0,t.z+n*i,t.x+t.leanX,t.h,t.z+t.leanZ)});let t=new Or;return t.setAttribute(`position`,new gr(e,3)),t.computeVertexNormals(),t}let z=new Q({color:0xffffff,roughness:.9,flatShading:!0,side:2});Bu(z,{amplitude:.06,frequency:2.3,minHeight:0,heightDiv:.35});let ae=new li(ie(),z,Iu.grass);ae.receiveShadow=!0;for(let e=0;e<Iu.grass;e++){let t,n,r=0;do t=(Math.random()-.5)*65,n=16-Math.random()*140,r++;while(y(t,n,1.48)&&r<20);if(r>=20)k.scale.set(0,0,0);else{let e=.7+Math.random()*.95;k.position.set(t,0,n),k.rotation.set(0,Math.random()*Math.PI*2,0),k.scale.set(e,e*(.8+Math.random()*.6),e)}k.updateMatrix(),ae.setMatrixAt(e,k.matrix),A.setHex(Fu.grass[Math.floor(Math.random()*Fu.grass.length)]),ae.setColorAt(e,A)}let oe=new li(new Mi(.14,0),new Q({color:0xffffff,roughness:.95,flatShading:!0}),Iu.pebble);oe.receiveShadow=!0;for(let e=0;e<Iu.pebble;e++){let t=Math.random()*.96;r.getPointAt(t,h),r.getTangentAt(t,g).normalize(),_.crossVectors(g,m).normalize();let n=(Math.random()<.5?-1:1)*(1.3+Math.random()*.34);k.position.set(h.x+_.x*n,.02,h.z+_.z*n),k.rotation.set(Math.random()*.3,Math.random()*Math.PI*2,Math.random()*.3),k.scale.set(.65+Math.random()*1.1,.35+Math.random()*.45,.65+Math.random()*1.1),k.updateMatrix(),oe.setMatrixAt(e,k.matrix),A.setHex(Fu.pebble[Math.floor(Math.random()*Fu.pebble.length)]),oe.setColorAt(e,A)}let se=new ki(.008,.012,.14,4);se.translate(0,.07,0);let ce=new li(se,new Q({color:Pu.flowerStem,roughness:.9,flatShading:!0}),Iu.flower),le=new Ai(.065,.06,5);le.rotateX(Math.PI),le.translate(0,.15,0);let ue=new li(le,new Q({color:0xffffff,roughness:.8,flatShading:!0}),Iu.flower);for(let e=0;e<Iu.flower;e++){let t=Math.random()*.94;r.getPointAt(t,h),r.getTangentAt(t,g).normalize(),_.crossVectors(g,m).normalize();let n=(Math.random()<.5?-1:1)*(1.65+Math.random()*5.5),i=h.x+_.x*n,a=h.z+_.z*n;if(y(i,a,1.55))k.scale.set(0,0,0);else{let e=.8+Math.random()*.7;k.position.set(i,0,a),k.rotation.set((Math.random()-.5)*.25,Math.random()*Math.PI*2,(Math.random()-.5)*.25),k.scale.set(e,e,e)}k.updateMatrix(),ce.setMatrixAt(e,k.matrix),ue.setMatrixAt(e,k.matrix),A.setHex(Fu.flower[Math.floor(Math.random()*Fu.flower.length)]),ue.setColorAt(e,A)}let de=new li(new Ai(.11,.09,6),new Q({color:0xffffff,roughness:.75,flatShading:!0}),Iu.mushroom);for(let e=0;e<Iu.mushroom;e++){if(j.length===0)k.scale.set(0,0,0);else{let e=j[Math.floor(Math.random()*j.length)],t=Math.random()*Math.PI*2,n=.38+Math.random()*.45,r=.7+Math.random()*.8;k.position.set(e.x+Math.cos(t)*n,.08*r,e.z+Math.sin(t)*n),k.rotation.set((Math.random()-.5)*.25,Math.random()*Math.PI,(Math.random()-.5)*.25),k.scale.set(r,r,r)}k.updateMatrix(),de.setMatrixAt(e,k.matrix),A.setHex(Fu.mushroom[Math.floor(Math.random()*Fu.mushroom.length)]),de.setColorAt(e,A)}let fe=new Float32Array(Iu.motes*3),pe=new Float32Array(Iu.motes);for(let e=0;e<Iu.motes;e++)fe[e*3]=(Math.random()-.5)*28,fe[e*3+1]=.6+Math.random()*3.8,fe[e*3+2]=14-Math.random()*98,pe[e]=Math.random()*Math.PI*2;let me=new Or,he=new pr(fe,3);me.setAttribute(`position`,he);let ge=new xi(me,new gi({color:Pu.motes,size:.065,transparent:!0,opacity:.52,depthWrite:!1})),_e=new Ya(.16,.1);_e.rotateX(-Math.PI/2);let ve=new Q({color:0xffffff,roughness:.85,flatShading:!0,side:2,transparent:!0,opacity:.9});Bu(ve,{amplitude:.16,frequency:1.4,minHeight:0,heightDiv:2.5});let ye=Iu.fallingLeaves,be=new li(_e,ve,ye);be.instanceMatrix.setUsage(Ve);let xe=new Uint8Array(ye),Se=new Float32Array(ye),Ce=new Float32Array(ye),we=new Float32Array(ye),Te=new Float32Array(ye),Ee=new Float32Array(ye),De=new Float32Array(ye),Oe=new Float32Array(ye),ke=new Float32Array(ye),B=new Float32Array(ye),Ae=new Float32Array(ye);function je(e,t=!1){let n=N.length>0?N[e%N.length]:{x:(Math.random()-.5)*40,z:10-Math.random()*90,colorHex:Pu.fallingLeaf[e%Pu.fallingLeaf.length]},r=Math.random()*Math.PI*2,i=.25+Math.random()*1.15;Ee[e]=n.x+Math.cos(r)*i,De[e]=n.z+Math.sin(r)*i,Ce[e]=Ee[e],Te[e]=De[e];let a=2.4+Math.random()*1.6;we[e]=t?.15+Math.random()*a:a,Oe[e]=Math.random()*Math.PI*2,ke[e]=.26+Math.random()*.22,B[e]=Math.random()*Math.PI*2,Ae[e]=.75+Math.random()*.55,t&&Math.random()<.65?(xe[e]=3,Se[e]=.5+Math.random()*7):(xe[e]=0,Se[e]=0),A.setHex(n.colorHex),be.setColorAt(e,A)}let Me=new wn;for(let e=0;e<ye;e++){je(e,!0);let t=xe[e]===3?0:Ae[e];Me.position.set(Ce[e],we[e],Te[e]),Me.rotation.set(.25,Oe[e],0),Me.scale.set(t,t,t),Me.updateMatrix(),be.setMatrixAt(e,Me.matrix)}be.instanceColor&&(be.instanceColor.needsUpdate=!0),e.add(w,T,E,D,O,ae,oe,ce,ue,de,ge,be);function V(e,r,i=.016){zu.uTime.value=e,r&&t.position.set(r.position.x,0,r.position.z);for(let e=0;e<n.length;e++){let t=n[e];t.group.position.x+=t.speed*i,t.group.position.x>84&&(t.group.position.x=-84);let r=84-Math.abs(t.group.position.x),a=G.clamp(r/10,.05,1),o=t.baseScale*a;t.group.scale.set(o,o,o)}let a=he.array,o=i*.048;for(let t=0;t<Iu.motes;t++)a[t*3+1]+=Math.sin(e*.9+pe[t])*o;he.needsUpdate=!0;let s=!1;for(let t=0;t<ye;t++){let n=xe[t];if(n===0)we[t]-=ke[t]*i,Ce[t]=Ee[t]+Math.sin(e*1.1+B[t])*.28,Te[t]=De[t]+Math.cos(e*.85+B[t])*.22,Oe[t]+=.65*i,we[t]<=.03&&(we[t]=.03,xe[t]=1,Se[t]=2.8+Math.random()*.8),Me.position.set(Ce[t],we[t],Te[t]),Me.rotation.set(.18*Math.sin(e*2.5+B[t]),Oe[t],.12),Me.scale.set(Ae[t],Ae[t],Ae[t]),Me.updateMatrix(),be.setMatrixAt(t,Me.matrix),s=!0;else if(n===1)Se[t]-=i,Se[t]<=0&&(xe[t]=2,Se[t]=1.2);else if(n===2){Se[t]-=i;let e=Math.max(0,Se[t]/1.2),n=Ae[t]*e;Me.position.set(Ce[t],.02,Te[t]),Me.rotation.set(0,Oe[t],0),Me.scale.set(n,n,n),Me.updateMatrix(),be.setMatrixAt(t,Me.matrix),s=!0,Se[t]<=0&&(xe[t]=3,Se[t]=3.5+Math.random()*6.5)}else Se[t]-=i,Se[t]<=0&&(je(t,!1),Me.position.set(Ce[t],we[t],Te[t]),Me.rotation.set(.25,Oe[t],0),Me.scale.set(Ae[t],Ae[t],Ae[t]),Me.updateMatrix(),be.setMatrixAt(t,Me.matrix),s=!0)}s&&(be.instanceMatrix.needsUpdate=!0)}return{path:r,obstacles:M,update:V}}var Uu={birdBody:0xe66a3c,birdWing:2832962,birdBeak:0xf4c430,birdEye:1118481,branch:4863269},Wu=[{t:.06,side:1,backLimit:-1},{t:.3,side:-1,backLimit:.02},{t:.58,side:1,backLimit:.26},{t:.86,side:-1,backLimit:.54}],Gu={t:.955,backLimit:.82},Ku={forwardDuration:2.8,exitDuration:1,enterDuration:1.1,skyLoopDuration:3.2,skyLoopHeight:5.2,arcHeight:1.15,boardArcHeight:.95,exitArcHeight:.8,treeAvoidMargin:.6,flapSpeed:22},qu={breathSpeed:3,lookAtLerp:8,flyTurnLerp:12,wingFoldLerp:10,headTiltLerp:16};function Ju(e,t,n=[],r=null){let i=[],a=new Q({color:Uu.branch,roughness:.9}),o=new ki(.12,.18,2.8,6),s=new ki(.04,.07,1.1,5),c=new q(0,1,0);Wu.forEach(n=>{let r=t.getPointAt(n.t),l=t.getTangentAt(n.t).normalize(),u=new q().crossVectors(l,c).normalize(),d=r.clone().addScaledVector(u,n.side*2.4),f=new X(o,a);f.position.set(d.x,1.4,d.z),f.castShadow=!0,e.add(f);let p=new X(s,a),m=d.clone().addScaledVector(u,-n.side*.55);m.y=2.255,p.position.copy(d).lerp(m,.5),p.position.y=2.2,p.lookAt(m),p.rotateX(Math.PI/2),e.add(p),i.push({t:n.t,pos:m,side:n.side,backLimit:n.backLimit})}),r&&i.push({t:Gu.t,pos:r.clone(),side:0,backLimit:Gu.backLimit,isBoardStop:!0});let l=new Tn,u=new Q({color:Uu.birdBody,flatShading:!0}),d=new Q({color:Uu.birdWing,flatShading:!0}),f=new Q({color:Uu.birdBeak,flatShading:!0}),p=new X(new Qa(.16,7,6),u);p.scale.set(.85,.85,1.35),p.position.y=.135,l.add(p);let m=new Tn;m.position.set(0,.255,.16),l.add(m);let h=new X(new Qa(.11,7,6),u);m.add(h);let g=new X(new Ai(.035,.12,5),f);g.rotation.x=Math.PI/2,g.position.set(0,-.01,.12),m.add(g);let _=new Q({color:Uu.birdEye,roughness:.2}),v=new Qa(.02,5,5),y=new X(v,_);y.position.set(.054,.025,.074),m.add(y);let b=new X(v,_);b.position.set(-.054,.025,.074),m.add(b);let x=new X(new Ai(.07,.22,4),d);x.rotation.x=-Math.PI/2.3,x.position.set(0,.155,-.25),l.add(x);let S=new Z(.14,.024,.13);S.translate(.07,0,0);let C=new Z(.13,.02,.1);C.translate(.065,0,-.01);let w=new Z(.14,.024,.13);w.translate(-.07,0,0);let T=new Z(.13,.02,.1);T.translate(-.065,0,-.01);let E=new X(S,d);E.position.set(.12,.2,.01),E.rotation.set(.52,.15,-1.52),l.add(E);let D=new X(C,d);D.position.set(.14,0,0),D.rotation.set(0,-.25,-.18),E.add(D);let O=new X(w,d);O.position.set(-.12,.2,.01),O.rotation.set(.52,-.15,1.52),l.add(O);let k=new X(T,d);k.position.set(-.14,0,0),k.rotation.set(0,.25,.18),O.add(k),l.position.copy(i[0].pos),e.add(l);let A=[];l.traverse(e=>{e.isMesh&&(e.userData.isBirdGuide=!0,A.push(e))});let j=`PERCHED`,M=0,N=0,P=1.6,F=0,I=0,L=Ku.forwardDuration,R=0,ee=new q,te=new q,ne=new q,re=new q,ie=new q,z=new q,ae=new q,oe=new q,se=new q,ce=new q,le=new q,ue=new q,de=new q,fe=new Xt,pe=new Dt;function me(){return j===`PERCHED`&&(j=`SKY_LOOP`,N=M,ee.copy(i[M].pos),te.copy(i[M].pos),ne.set(ee.x+(i[M].side||1)*2.2,ee.y+Ku.skyLoopHeight,ee.z-2.5),I=0,L=Ku.skyLoopDuration,!0)}function he(e){j=`FLYING_FORWARD`,N=e,R=i[M].t,ee.copy(l.position),te.copy(i[e].pos),I=0,L=Ku.forwardDuration}function ge(e){j=`FLYING_OUT`,N=e,ee.copy(l.position),te.copy(i[M].pos),te.x+=i[M].side*12,te.y+=7,te.z-=3,I=0,L=Ku.exitDuration}function _e(e,t=Ku.treeAvoidMargin,r=!0){for(let i=0;i<n.length;i++){let a=n[i];if(e.y>a.topY+.4)continue;let o=e.x-a.x,s=e.z-a.z,c=a.radius+t,l=o*o+s*s;if(l<c*c){let t=Math.sqrt(l),n=t>.001?o/t:1,i=t>.001?s/t:0;if(e.x=a.x+n*c,e.z=a.z+i*c,r){let n=1-t/c;e.y+=n*.45}}}}function ve(e,n,r,a){if(j===`PERCHED`&&(M>0&&r<i[M].backLimit?ge(M-1):M<i.length-1&&r>i[M].t-.04&&(a.updateMatrixWorld(),ie.copy(i[M].pos).project(a),(Math.abs(ie.x)>1.02||ie.z>1)&&he(M+1))),j===`PERCHED`){l.position.copy(i[M].pos);let t=(Math.sin(n*qu.breathSpeed)+1)*.3;p.scale.set(.85+t*.04,.85+t*.03,1.35+t*.12),p.position.z=t*.018,P-=e,P<=0&&(F!==0&&Math.random()<.65?(F=0,P=1.8+Math.random()*2.5):(F=(F===0?Math.random()<.5?-1:1:-Math.sign(F))*(.32+Math.random()*.2),P=.8+Math.random()*1.1)),m.rotation.z=G.lerp(m.rotation.z,F,1-Math.exp(-qu.headTiltLerp*e)),oe.set(a.position.x,l.position.y,a.position.z),fe.lookAt(oe,l.position,c),pe.setFromRotationMatrix(fe),l.quaternion.slerp(pe,1-Math.exp(-qu.lookAtLerp*e));let r=1-Math.exp(-qu.wingFoldLerp*e);E.position.x=G.lerp(E.position.x,.12,r),O.position.x=G.lerp(O.position.x,-.12,r),E.rotation.x=G.lerp(E.rotation.x,.52,r),O.rotation.x=G.lerp(O.rotation.x,.52,r),E.rotation.y=G.lerp(E.rotation.y,.15,r),O.rotation.y=G.lerp(O.rotation.y,-.15,r),E.rotation.z=G.lerp(E.rotation.z,-1.52,r),O.rotation.z=G.lerp(O.rotation.z,1.52,r),D.rotation.y=G.lerp(D.rotation.y,-.25,r),k.rotation.y=G.lerp(k.rotation.y,.25,r),D.rotation.z=G.lerp(D.rotation.z,-.18,r),k.rotation.z=G.lerp(k.rotation.z,.18,r)}else{p.scale.set(.85,.85,1.35),p.position.z=0,F=0,m.rotation.z=G.lerp(m.rotation.z,0,1-Math.exp(-12*e)),I+=e;let a=Math.min(I/L,1),o=-(Math.cos(Math.PI*a)-1)/2,s=Math.sin(a*Math.PI);if(re.copy(l.position),j===`SKY_LOOP`){let e=4*a*(1-a),t=Math.sin(a*Math.PI*2)*1.1;z.lerpVectors(ee,ne,e),z.x+=t,z.y=G.lerp(ee.y,ne.y,e),l.position.copy(z)}else if(j===`FLYING_FORWARD`){let e=i[N],n=i[M];if(e.isBoardStop)z.lerpVectors(ee,e.pos,o),z.y+=s*Ku.boardArcHeight;else{let r=G.lerp(R,e.t,o);t.getPointAt(r,le),t.getTangentAt(r,ue).normalize(),de.crossVectors(ue,c).normalize();let i=G.lerp(n.side*1.85,e.side*1.85,o),a=s*(-n.side*.75);z.copy(le).addScaledVector(de,i+a),z.y=2.255+s*Ku.arcHeight}ae.copy(z),_e(ae,Ku.treeAvoidMargin,!0),l.position.lerpVectors(z,ae,s),r>e.t-.01&&N<i.length-1&&(M=N,he(N+1))}else(j===`FLYING_OUT`||j===`FLYING_IN`)&&(l.position.lerpVectors(ee,te,o),l.position.y+=s*Ku.exitArcHeight);l.position.distanceToSquared(re)>1e-5&&(se.subVectors(l.position,re),ce.addVectors(l.position,se),fe.lookAt(ce,l.position,c),pe.setFromRotationMatrix(fe),l.quaternion.slerp(pe,1-Math.exp(-qu.flyTurnLerp*e)));let u=a>.85?(a-.85)/.15:0,d=Math.sin(n*Ku.flapSpeed)*.65*(1-u),f=(-.15+Math.sin(n*Ku.flapSpeed-.65)*.55)*(1-u);E.position.x=G.lerp(.1,.12,u),O.position.x=G.lerp(-.1,-.12,u),E.rotation.x=G.lerp(0,.52,u),O.rotation.x=G.lerp(0,.52,u),E.rotation.y=G.lerp(0,.15,u),O.rotation.y=G.lerp(0,-.15,u),E.rotation.z=G.lerp(d,-1.52,u),O.rotation.z=G.lerp(-d,1.52,u),D.rotation.y=G.lerp(0,-.25,u),k.rotation.y=G.lerp(0,.25,u),D.rotation.z=G.lerp(f,-.18,u),k.rotation.z=G.lerp(-f,.18,u),a>=1&&(j===`FLYING_OUT`?(ee.copy(i[N].pos),ee.x+=i[N].side*10,ee.y+=5.5,ee.z+=2,l.position.copy(ee),j=`FLYING_IN`,te.copy(i[N].pos),I=0,L=Ku.enterDuration):(M=N,j=`PERCHED`))}}return{update:ve,perches:i,clickableMeshes:A,triggerSkyLoop:me}}var Yu={width:7,depth:6.4,height:4.2,doorRadius:.85,doorY:1.85},Xu={background:0xcfe8e8,ambientSky:0xffe8cc,ambientGround:3810326,ceilingFill:0xffd8a8,doorFrame:4862498,doorTunnel:3876376,doorWood:7029802,doorSlat:5386781,knobGold:0xfbbf24,lanternFrame:1976635,lanternBulb:0xffedd5,outsideGround:4745536,outsidePath:6049084,outTrunk:5915186,outPine:2513982,outBroad:6065979,outsideLight:0xdbeafe},Zu=[{x:-2.4,z:-6.5,s:.9,type:`pine`},{x:2.2,z:-7.2,s:1,type:`broad`},{x:-1.3,z:-10.5,s:1.1,type:`broad`},{x:1.6,z:-11.5,s:1.2,type:`pine`},{x:-3.5,z:-12,s:1.15,type:`pine`},{x:3.4,z:-13.5,s:1.05,type:`broad`},{x:-.5,z:-15.5,s:1.25,type:`pine`},{x:2.1,z:-16.5,s:1.1,type:`pine`},{x:-2.6,z:-17,s:1.2,type:`broad`}],Qu=null;function $u(){if(Qu)return Qu;let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,`rgba(207, 232, 232, 0.45)`),n.addColorStop(.62,`rgba(185, 215, 205, 0.35)`),n.addColorStop(1,`rgba(55, 85, 52, 0.45)`),t.fillStyle=n,t.fillRect(0,0,256,256),t.filter=`blur(12px)`,[{x:45,y:110,r:46,col:`rgba(34, 78, 52, 0.45)`},{x:205,y:105,r:52,col:`rgba(46, 96, 56, 0.45)`},{x:128,y:125,r:34,col:`rgba(72, 118, 62, 0.32)`},{x:85,y:135,r:38,col:`rgba(28, 64, 42, 0.38)`},{x:170,y:130,r:36,col:`rgba(85, 115, 58, 0.34)`}].forEach(e=>{t.fillStyle=e.col,t.beginPath(),t.arc(e.x,e.y,e.r,0,Math.PI*2),t.fill()});let r=new wi(e);return r.colorSpace=Fe,Qu=r,r}function ed(e,t=`#d97706`){let n=document.createElement(`canvas`);n.width=512,n.height=128;let r=n.getContext(`2d`);r.fillStyle=`#3b2618`,r.fillRect(0,0,512,128),r.strokeStyle=t,r.lineWidth=6,r.strokeRect(10,10,492,108),r.fillStyle=`#fef3c7`,r.font=`bold 28px monospace`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,256,66);let i=new wi(n);return i.colorSpace=Fe,i}var td=(()=>{let e=Yu.width/2,t=new la;t.moveTo(-e,0),t.lineTo(e,0),t.lineTo(e,Yu.height),t.lineTo(-e,Yu.height),t.closePath();let n=new ca;return n.absarc(0,Yu.doorY,Yu.doorRadius,0,Math.PI*2,!1),t.holes.push(n),{floorCeiling:new Ya(Yu.width,Yu.depth),sideWall:new Ya(Yu.depth,Yu.height),backWall:new Ya(Yu.width,Yu.height),cornerBeam:new Z(.18,Yu.height,.18),sideBaseboard:new Z(.08,.18,Yu.depth),frontBaseboard:new Z(Yu.width,.18,.08),frontWall:new Xa(t),doorFrame:new $a(.66,.075,10,32),doorTunnel:new ki(.86,.86,.8,32,1,!0),doorGlass:new Oi(.92,32),doorDisc:new ki(.7,.7,.09,32),knobPlate:new ki(.055,.055,.02,16),knobBall:new Qa(.065,16,16),signBox:new Z(2.05,.44,.08),lanternBracket:new Z(.08,.32,.16),lanternCap:new Ai(.16,.12,4),lanternBulb:new Z(.16,.22,.16),outsideGround:new Ya(36,26),outsidePath:new Ya(2.2,25),outTrunk:new ki(.16,.26,2,6),outPine:new Ai(1.25,3.4,7),outBroad:new Mi(1.4,0)}})(),nd={doorTunnel:new Q({color:Xu.doorTunnel,roughness:.85,side:1}),doorWood:new Q({color:Xu.doorWood,roughness:.96,metalness:0}),doorSlat:new Q({color:Xu.doorSlat,roughness:.96,metalness:0}),knobGold:new Q({color:Xu.knobGold,metalness:.82,roughness:.22}),lanternFrame:new Q({color:Xu.lanternFrame,metalness:.6,roughness:.4}),lanternBulb:new Br({color:Xu.lanternBulb}),outsideGround:new Q({color:Xu.outsideGround,roughness:.95}),outsidePath:new Q({color:Xu.outsidePath,roughness:1}),outTrunk:new Q({color:Xu.outTrunk,roughness:.9}),outPine:new Q({color:Xu.outPine,flatShading:!0}),outBroad:new Q({color:Xu.outBroad,flatShading:!0})};function rd({wallColor:e,floorColor:t,ceilingColor:n,trimColor:r,signText:i,signBorder:a,lampColor:o}){let s=new Pn;s.background=new Y(Xu.background);let c=new Fo(Xu.ambientSky,Xu.ambientGround,.68);s.add(c);let l=new Yo(Xu.ceilingFill,.75,15);l.position.set(0,3.65,.6),s.add(l);let u=new Q({color:e,roughness:.85}),d=new Q({color:r,roughness:.75}),f=new Q({color:t,roughness:.8}),p=new Q({color:n,roughness:.9}),m=new X(td.floorCeiling,f);m.rotation.x=-Math.PI/2,m.receiveShadow=!0,s.add(m);let h=new X(td.floorCeiling,p);h.rotation.x=Math.PI/2,h.position.y=Yu.height,s.add(h);let g=new X(td.sideWall,u);g.rotation.y=Math.PI/2,g.position.set(-3.5,2.1,0),g.receiveShadow=!0,s.add(g);let _=new X(td.sideWall,u);_.rotation.y=-Math.PI/2,_.position.set(3.5,2.1,0),_.receiveShadow=!0,s.add(_);let v=new X(td.backWall,u);v.rotation.y=Math.PI,v.position.set(0,2.1,3.2),s.add(v),[[-3.42,-3.12],[3.42,-3.12],[-3.42,3.12],[3.42,3.12]].forEach(([e,t])=>{let n=new X(td.cornerBeam,d);n.position.set(e,2.1,t),s.add(n)});let y=new X(td.sideBaseboard,d);y.position.set(-3.46,.09,0);let b=new X(td.sideBaseboard,d);b.position.set(3.46,.09,0);let x=new X(td.frontBaseboard,d);x.position.set(0,.09,-3.16),s.add(y,b,x);let S=new X(td.frontWall,u);S.position.set(0,0,-3.2),s.add(S);let C=new Q({color:Xu.doorFrame,roughness:.72,metalness:.05}),w=new X(td.doorFrame,C);w.position.set(0,Yu.doorY,-2.5),s.add(w);let T=new X(td.doorTunnel,nd.doorTunnel);T.rotation.x=Math.PI/2,T.position.set(0,Yu.doorY,-3.66),s.add(T);let E=new Br({map:$u(),transparent:!0,opacity:.55}),D=new X(td.doorGlass,E);D.position.set(0,Yu.doorY,-4.12),s.add(D);let O=new Yo(Xu.outsideLight,.45,5.5,1.6);O.position.set(.45,Yu.doorY+.2,-3.42),s.add(O);let k=new Tn;k.position.set(-.84,Yu.doorY,-3.07),s.add(k);let A=new X(td.doorDisc,nd.doorWood);A.rotation.x=Math.PI/2,A.position.set(.84,0,0),k.add(A),[-.36,0,.36].forEach(e=>{let t=new X(new Z(.03,2*Math.sqrt(Math.max(0,.69*.69-e*e)),.1),nd.doorSlat);t.position.set(.86+e,0,0),k.add(t)});let j=new X(td.knobPlate,nd.knobGold);j.rotation.x=Math.PI/2,j.position.set(1.35,0,.05);let M=new X(td.knobBall,nd.knobGold);M.position.set(1.35,0,.095),k.add(j,M);let N=[A,j,M,D],P=new X(td.signBox,new Q({map:ed(i,a),roughness:.6}));P.position.set(0,3.12,-3.15),s.add(P),[-1.55,1.55].forEach(e=>{let t=new X(td.lanternBracket,nd.lanternFrame);t.position.set(e,2.06,-3.12);let n=new X(td.lanternCap,nd.lanternFrame);n.rotation.y=Math.PI/4,n.position.set(e,2.15,-3.02);let r=new X(td.lanternBulb,nd.lanternBulb);r.position.set(e,1.98,-3.02);let i=new Yo(o,3.4,14,1.5);i.position.set(e,1.98,-2.82),s.add(t,n,r,i)});let F=new X(td.outsideGround,nd.outsideGround);F.rotation.x=-Math.PI/2,F.position.set(0,.35,-16.35),s.add(F);let I=new X(td.outsidePath,nd.outsidePath);I.rotation.x=-Math.PI/2,I.position.set(.3,.37,-15.85),s.add(I);let L=Zu.filter(e=>e.type===`pine`),R=Zu.filter(e=>e.type===`broad`),ee=new li(td.outTrunk,nd.outTrunk,Zu.length),te=new li(td.outPine,nd.outPine,L.length),ne=new li(td.outBroad,nd.outBroad,R.length),re=new wn,ie=0,z=0;return Zu.forEach((e,t)=>{re.scale.set(e.s,e.s,e.s),re.rotation.set(0,0,0),re.position.set(e.x,.35+1*e.s,e.z),re.updateMatrix(),ee.setMatrixAt(t,re.matrix),re.position.set(e.x,.35+2.8*e.s,e.z),re.updateMatrix(),e.type===`pine`?te.setMatrixAt(ie++,re.matrix):ne.setMatrixAt(z++,re.matrix)}),s.add(ee,te,ne),{roomScene:s,doorPivot:k,doorHitMeshes:N,doorRingMat:C}}var id={wallColor:9201742,floorColor:0xa17c5e,ceilingColor:7361084,trimColor:5388584,signText:`CASINHA 01 · DEV STUDIO`,signBorder:`#d97706`,lampColor:0xffb347},ad={rugOuter:2508371,rugInner:2792847,bezel:1581094,screenGlow:2278750,deskWood:3877920,shelfWood:4863011,bracketMetal:1976635,shelfLight:0xffd8a8,espCore:3718648,espEmissive:165063,espWire:8246268,kingGold:0xfbbf24,kingCrown:0xfef08a,questCrystal:3462041,questEmissive:366185},od={screenUpdateInterval:.042,hoverScale:1.09,doorOpenAngle:.52},sd={CENTER:{camPos:new q(0,1.85,.45),lookAt:new q(0,1.85,-3.2),leftLabel:`◀ Monitor`,rightLabel:`Prateleira ▶`,hint:`Clica na porta para sair ou usa os botões laterais para explorar`},LEFT:{camPos:new q(-.2,1.95,.45),lookAt:new q(-3.4,1.95,.45),leftLabel:null,rightLabel:`Porta ▶`,hint:`README.md — clica no monitor para dar zoom ou vira à direita`},RIGHT:{camPos:new q(-.35,1.88,.45),lookAt:new q(3.3,1.82,.45),leftLabel:`◀ Porta`,rightLabel:null,hint:`Clica num projeto da prateleira para ver os detalhes`}},cd={camPos:new q(-1.38,1.98,.45),lookAt:new q(-3.38,1.98,.45)},ld=[{id:`esp-mod`,tag:`Modding`,title:`ESP mod`,role:`Desenvolvedor do plugin (2026)`,desc:`Mod desenvolvido para Minecraft focado em visualização espacial e deteção de entidades em tempo real no cliente, explorando pipelines de renderização e overlays.`,tech:[`Java`,`Minecraft Modding`,`Renderização 3D`],link:``},{id:`chess-website`,tag:`Aplicação Web`,title:`Chess Website`,role:`Criador da plataforma (2026)`,desc:`Plataforma web interativa para gestão e acompanhamento de torneios de xadrez, com sistema de rondas, classificação automática e critérios de desempate.`,tech:[`HTML/CSS`,`JavaScript`,`Algoritmos de Torneio`],links:[{label:`Abrir Página ↗`,url:`https://diocreative.github.io/Chess-Tournament/`},{label:`Repositório GitHub ↗`,url:`https://github.com/DioCreative/Chess-Tournament`}]},{id:`smp-quests`,tag:`Modding`,title:`SMP Quests`,role:`Criador do plugin (2026)`,desc:`Plugin personalizado para servidor multiplayer que implementa um sistema de missões narrativas, progresso persistente dos jogadores e recompensas.`,tech:[`Java`,`Paper/Spigot API`,`Game Design`],links:[{label:`Abrir Página ↗`,url:`https://diocreative.github.io/SMP-Puzzles/`},{label:`Repositório GitHub ↗`,url:`https://github.com/DioCreative/SMP-Puzzles`}]},{id:`portfolio-floresta`,tag:`Computação Gráfica · WebGL`,title:`Portefólio Floresta 3D`,role:`Conceção, código 3D e áudio (2026)`,desc:`Mundo interativo em tempo real construído em Three.js e Web Audio API, onde um trilho na floresta liga três espaços temáticos (código, engenharia de som e arte).`,tech:[`Three.js`,`WebGL`,`Web Audio API`,`JavaScript`],links:[{label:`Repositório GitHub ↗`,url:`https://github.com/DioCreative/portfolio-floresta`}]}];function ud(){let e=document.createElement(`canvas`);e.width=800,e.height=450;let t=e.getContext(`2d`),n=e.width-215,r=Array.from({length:14},()=>Math.floor(Math.random()*30)),i=[`# Casinha 01 — Engenharia & Código`,``,`Bem-vindo à oficina técnica da floresta.`,`Este espaço representa a minha vertente lógica,`,`de programação e resolução de problemas.`,``,`## O que podes encontrar aqui:`,`Vira a câmara para a prateleira à direita (▶)`,`e clica nos objetos para explorar cada projeto:`,``,`- **ESP mod**: visualização espacial e em tempo`,`  real para Minecraft.`,`- **Chess Website**: plataforma web para gestão`,`  de torneios de xadrez e emparelhamentos.`,`- **SMP Quests**: plugin de servidor de`,`  Minecraft com sistema de missões narrativas`,`  e progresso.`,``,`> Dica: clica na porta redonda para voltar ao trilho.`],a=document.createElement(`canvas`);a.width=n,a.height=e.height-30;let o=a.getContext(`2d`);o.fillStyle=`#08150f`,o.fillRect(0,0,n,a.height),o.strokeStyle=`rgba(74, 222, 128, 0.28)`,o.strokeRect(.5,.5,n-1,a.height-1),i.forEach((e,t)=>{let n=26+t*21;e.startsWith(`# `)?(o.font=`bold 18px monospace`,o.fillStyle=`#6ee7b7`):e.startsWith(`## `)?(o.font=`bold 15px monospace`,o.fillStyle=`#38bdf8`):e.startsWith(`- `)?(o.font=`14px monospace`,o.fillStyle=`#86efac`):e.startsWith(`> `)?(o.font=`italic 13px monospace`,o.fillStyle=`#fde047`):(o.font=`14px monospace`,o.fillStyle=`#d1fae5`),o.fillText(e,18,n)}),t.fillStyle=`#06100b`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#0d261a`,t.fillRect(0,0,e.width,30),t.fillStyle=`#4ade80`,t.font=`bold 13px monospace`,t.fillText(`● ● ●   dio@floresta:~/casinha-01/README.md`,14,20);let s=new wi(e);s.colorSpace=Fe;let c=0;function l(n){if(!(n-c<od.screenUpdateInterval)){c=n,t.fillStyle=`rgba(6, 16, 11, 0.28)`,t.fillRect(0,30,215,e.height-30),t.font=`14px monospace`;for(let n=0;n<r.length;n++){let i=`01{}[]()<>=+-*/;:#&|!λΔΣ`[Math.floor(Math.random()*24)],a=10+n*14,o=44+r[n]*14;t.fillStyle=Math.random()>.82?`#bbf7d0`:`#22c55e`,t.fillText(i,a,o),o>e.height&&Math.random()>.96&&(r[n]=0),r[n]++}t.drawImage(a,215,30),Math.floor(n*2.5)%2==0&&(t.fillStyle=`#4ade80`,t.fillRect(233,56+i.length*21-10,9,15)),s.needsUpdate=!0}}return l(1),{texture:s,update:l}}function dd(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#14532d`,t.fillRect(0,0,128,128),t.strokeStyle=`#fbbf24`,t.lineWidth=10,t.strokeRect(8,8,112,112),t.fillStyle=`#fef3c7`,t.font=`bold 82px Georgia, serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`P`,64,68);let n=new wi(e);return n.colorSpace=Fe,n}function fd(){let{roomScene:e,doorPivot:t,doorHitMeshes:n,doorRingMat:r}=rd(id),i=new X(new Oi(1.55,32),new Q({color:ad.rugOuter,roughness:.95}));i.rotation.x=-Math.PI/2,i.position.set(0,.008,.35);let a=new X(new Oi(1.32,32),new Q({color:ad.rugInner,roughness:.95}));a.rotation.x=-Math.PI/2,a.position.set(0,.012,.35),e.add(i,a);let o=new Tn;o.position.set(-3.38,1.98,.45),o.rotation.y=Math.PI/2,e.add(o);let s=new X(new Z(3.85,2.25,.14),new Q({color:ad.bezel,roughness:.4,metalness:.3}));o.add(s);let c=ud(),l=new X(new Ya(3.62,2.04),new Br({map:c.texture}));l.position.z=.075,o.add(l);let u=new Yo(ad.screenGlow,1,4.5);u.position.set(-2.6,1.98,.45),e.add(u);let d=new X(new Z(1.05,.14,3.9),new Q({color:ad.deskWood,roughness:.75}));d.position.set(-2.98,.65,.45),e.add(d);let f=new X(new Z(.32,.04,.85),new Q({color:ad.bracketMetal,roughness:.5}));f.position.set(-2.82,.74,.35);let p=new X(new Z(.26,.01,.78),new Br({color:3298367}));p.position.set(-2.82,.762,.35);let m=new X(new Z(.38,.01,.36),new Q({color:988970}));m.position.set(-2.82,.725,1.05);let h=new X(new Z(.14,.05,.09),new Q({color:ad.espCore}));h.position.set(-2.82,.75,1.05);let g=new X(new ki(.08,.075,.16,12),new Q({color:0xf8fafc}));g.position.set(-2.78,.8,-.45),e.add(f,p,m,h,g);let _=new Q({color:ad.shelfWood,roughness:.65}),v=new Q({color:ad.bracketMetal,metalness:.5,roughness:.4}),y=new Z(.55,.24,.08),b=new X(new Z(.75,.12,4.1),_);b.position.set(3.12,1.42,.45),e.add(b),[-1.1,.45,2].forEach(t=>{let n=new X(y,v);n.position.set(3.22,1.24,t),e.add(n)});let x=new X(new Z(.55,.1,3.2),_);x.position.set(3.22,2.68,.45),e.add(x),[3718648,0xfbbf24,3462041,0xf87171,0xa78bfa].forEach((t,n)=>{let r=new X(new Z(.32,.34+n%2*.06,.09),new Q({color:t,roughness:.7}));r.position.set(3.22,2.9,-.6+n*.13),e.add(r)});let S=new X(new ki(.13,.1,.18,10),new Q({color:0xc05621}));S.position.set(3.22,2.82,1.45);let C=new X(new Mi(.18,0),new Q({color:ad.questCrystal,flatShading:!0}));C.position.set(3.22,3,1.45),e.add(S,C);let w=new Yo(ad.shelfLight,1,5.5);w.position.set(2.3,2.45,.45),e.add(w);let T=[],E=[],D=new Tn;D.position.set(3.08,1.88,-.95);let O=new X(new Ja(.14,0),new Q({color:ad.espCore,emissive:ad.espEmissive,emissiveIntensity:.8,flatShading:!0})),k=new X(new Z(.56,.56,.56),new Br({color:ad.espWire,wireframe:!0})),A=new X(new $a(.24,.014,6,20),new Br({color:ad.espWire}));A.rotation.x=Math.PI/2.5;let j=new Z(.11,.03,.03),M=new Q({color:ad.espWire,emissive:ad.espEmissive,emissiveIntensity:.5}),N=.27;[[-1,1,1],[1,1,1],[-1,-1,1],[1,-1,1],[-1,1,-1],[1,1,-1],[-1,-1,-1],[1,-1,-1]].forEach(([e,t,n])=>{let r=new X(j,M);r.position.set(e*N,t*N,n*N),r.scale.x=-e,D.add(r)}),D.add(O,k,A),e.add(D),E.push({mesh:D,baseY:1.88,speed:1.4});let P=new Tn;P.position.set(3.08,1.52,.45);let F=new X(new Z(.72,.07,.88),new Q({color:ad.bracketMetal,roughness:.5})),I=new X(new Z(.58,.08,.74),new Q({color:0xf8fafc,roughness:.4})),L=new X(new ki(.16,.18,.05,12),new Q({color:3359061,metalness:.4,roughness:.4}));L.position.y=.06;let R=new X(new ki(.085,.135,.3,12),new Q({color:8947848,metalness:.55,roughness:.28}));R.position.y=.22;let ee=new X(new $a(.09,.02,8,16),new Q({color:0xfef08a,metalness:.6,roughness:.25}));ee.rotation.x=Math.PI/2,ee.position.y=.37;let te=new X(new ki(.11,.075,.12,8),new Q({color:ad.kingCrown,emissive:0xd97706,emissiveIntensity:.45,flatShading:!0}));te.position.y=.45;let ne=new X(new Z(.03,.11,.03),new Q({color:0xfef08a,emissive:0xd97706,emissiveIntensity:.5}));ne.position.y=.6;let re=new X(new Z(.028,.028,.085),new Q({color:0xfef08a,emissive:0xd97706,emissiveIntensity:.5}));re.position.y=.61,P.add(F,I,L,R,ee,te,ne,re),e.add(P),E.push({mesh:te,baseY:.45,speed:2});let ie=new Tn;ie.position.set(3.08,1.52,1.85);let z=new X(new ki(.22,.28,.12,12),new Q({color:3359061,roughness:.5})),ae=new X(new Ja(.2,0),new Q({color:ad.questCrystal,emissive:ad.questEmissive,emissiveIntensity:.7,flatShading:!0}));ae.position.y=.44;let oe=new X(new $a(.3,.015,8,24),new Q({color:7268279,emissive:366185,emissiveIntensity:.4}));oe.position.y=.44,oe.rotation.set(.65,.25,0),ie.add(z,ae,oe),e.add(ie),E.push({mesh:ae,baseY:.44,speed:1.7});let se=new Tn;se.position.set(3.16,2.73,.45);let ce=new X(new ki(.22,.26,.07,12),new Q({color:4153874,roughness:.9}));ce.position.y=.035;let le=new X(new ki(.05,.075,.3,7),new Q({color:5915186,roughness:.9}));le.position.y=.21;let ue=new X(new Ai(.23,.32,7),new Q({color:1409085,flatShading:!0}));ue.position.y=.42;let de=new X(new Ai(.17,.26,7),new Q({color:2278750,flatShading:!0}));de.position.y=.6;let fe=new X(new Z(.03,.18,.18),new Q({map:dd(),roughness:.4}));fe.position.set(-.22,.35,0),se.add(ce,le,ue,de,fe),e.add(se);let pe=[D,P,ie,se];pe.forEach((e,t)=>{let n=ld[t],r=e.position.y>2.2,i=r?2.85:1.92,a=r?3.02:1.82,o=new q(1.15,i,e.position.z+.35),s=new q(3.15,a,e.position.z+.35);e.traverse(t=>{t.isMesh&&(t.userData.project=n,t.userData.parentGroup=e,t.userData.focusPos=o,t.userData.lookAtPos=s,T.push(t))})});function me(e,n,r=null,i=!1){c.update(e);let a=1-Math.exp(-10*n);for(let t=0;t<E.length;t++){let n=E[t];n.mesh.rotation.y=e*.75+t,n.mesh.position.y=n.baseY+Math.sin(e*n.speed+t)*.035}for(let e=0;e<pe.length;e++){let t=pe[e],n=t===r?od.hoverScale:1;if(Math.abs(t.scale.x-n)>5e-4){let e=G.lerp(t.scale.x,n,a);t.scale.set(e,e,e)}}let o=i?od.doorOpenAngle:0;Math.abs(t.rotation.y-o)>5e-4&&(t.rotation.y=G.lerp(t.rotation.y,o,a))}return{scene:e,views:sd,monitorFocus:cd,monitorMeshes:[l,s],doorHitMeshes:n,doorRingMat:r,interactiveObjects:T,mixerControls:[],mixerFaders:[],mixerBodyMeshes:[],update:me}}var pd=t({bpm:()=>138,default:()=>gd,title:()=>md,tracks:()=>hd}),md=`Bad Apple!!`,hd=[{instrument:`piano`,gain:.14,score:[`Eb4:2:0.95 F4:2:0.95 Gb4:2:1.0 Ab4:2:1.0 Bb4:4:1.1 Eb5:2:1.15 Db5:2:1.05`,`Bb4:4:1.05 Eb4:4:0.95 Bb4:2:1.05 Ab4:2:1.0 Gb4:2:0.95 F4:2:0.95`,`Eb4:2:0.95 F4:2:0.95 Gb4:2:1.0 Ab4:2:1.0 Bb4:4:1.1 Ab4:2:1.0 Gb4:2:0.95`,`F4:2:0.95 Eb4:2:0.9 F4:2:0.95 Gb4:2:1.0 F4:2:0.95 Eb4:2:0.9 D4:2:0.9 F4:2:1.0`,`Eb4:2:0.95 F4:2:0.95 Gb4:2:1.0 Ab4:2:1.0 Bb4:4:1.1 Eb5:2:1.15 Db5:2:1.05`,`Bb4:4:1.05 Eb4:4:0.95 Bb4:2:1.05 Ab4:2:1.0 Gb4:2:0.95 F4:2:0.95`,`Eb4:2:0.95 F4:2:0.95 Gb4:2:1.0 Ab4:2:1.0 Bb4:4:1.1 Ab4:2:1.0 Gb4:2:0.95`,`F4:4:1.0 Gb4:4:1.05 Ab4:4:1.1 Bb4:4:1.15`,`Db5:2:1.1 Eb5:2:1.15 Bb4:2:1.05 Ab4:2:1.0 Bb4:4:1.1 Ab4:2:1.0 Bb4:2:1.05`,`Db5:2:1.1 Eb5:2:1.15 Bb4:2:1.05 Ab4:2:1.0 Bb4:4:1.1 Ab4:2:1.0 Bb4:2:1.05`,`Ab4:2:1.05 Gb4:2:1.0 F4:2:0.95 Db4:2:0.95 Eb4:4:1.05 Db4:2:0.95 Eb4:2:1.0`,`F4:2:0.95 Gb4:2:1.0 Ab4:2:1.05 Bb4:2:1.1 Eb4:4:1.15 Bb4:4:1.1`]},{instrument:`chipBass`,gain:.12,score:[`Eb2:2 Eb3:2 Eb2:2 Eb3:2 Eb2:2 Eb3:2 Eb2:2 Eb3:2`,`B1:2 B2:2 B1:2 B2:2 B1:2 B2:2 B1:2 B2:2`,`Db2:2 Db3:2 Db2:2 Db3:2 Db2:2 Db3:2 Db2:2 Db3:2`,`Eb2:2 Eb3:2 Eb2:2 Eb3:2 Bb1:2 Bb2:2 Bb1:2 Bb2:2`,`Eb2:2 Eb3:2 Eb2:2 Eb3:2 Eb2:2 Eb3:2 Eb2:2 Eb3:2`,`B1:2 B2:2 B1:2 B2:2 B1:2 B2:2 B1:2 B2:2`,`Db2:2 Db3:2 Db2:2 Db3:2 Db2:2 Db3:2 Db2:2 Db3:2`,`Ab1:2 Ab2:2 Ab1:2 Ab2:2 Bb1:2 Bb2:2 Bb1:2 Bb2:2`,`Gb1:2 Gb2:2 Gb1:2 Gb2:2 Db2:2 Db3:2 Db2:2 Db3:2`,`Eb2:2 Eb3:2 Eb2:2 Eb3:2 Bb1:2 Bb2:2 Bb1:2 Bb2:2`,`B1:2 B2:2 B1:2 B2:2 Db2:2 Db3:2 Db2:2 Db3:2`,`Ab1:2 Ab2:2 Bb1:2 Bb2:2 Eb2:2 Eb3:2 Eb2:2 Eb3:2`]},{instrument:`strings`,gain:.065,score:[`[Eb3,Gb3,Bb3]:16`,`[B2,Eb3,Gb3]:16`,`[Db3,F3,Ab3]:16`,`[Eb3,Gb3,Bb3]:8 [Bb2,D3,F3]:8`,`[Eb3,Gb3,Bb3]:16`,`[B2,Eb3,Gb3]:16`,`[Db3,F3,Ab3]:16`,`[Ab2,B2,Eb3]:8 [Bb2,D3,F3]:8`,`[Gb2,Bb2,Db3]:8 [Db3,F3,Ab3]:8`,`[Eb3,Gb3,Bb3]:8 [Bb2,D3,F3]:8`,`[B2,Eb3,Gb3]:8 [Db3,F3,Ab3]:8`,`[Ab2,C3,Eb3]:4 [Bb2,D3,F3]:4 [Eb3,Gb3,Bb3]:8`]},{instrument:`drums`,gain:.1,score:[`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,H]:2 O:2 [K,S,H]:2 O:2`,`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,H]:2 O:2 [K,S,H]:2 O:2`,`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,H]:2 O:2 [K,S,H]:2 O:2`,`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,H]:2 O:2 [K,S,H]:2 O:2`,`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,H]:2 O:2 [K,S,H]:2 O:2`,`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,H]:2 O:2 [K,S,H]:2 O:2`,`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,H]:2 O:2 [K,S,H]:2 O:2`,`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,S]:2 [K,S]:2 [K,S,O]:4`,`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,H]:2 O:2 [K,S,H]:2 O:2`,`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,H]:2 O:2 [K,S,H]:2 O:2`,`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,H]:2 O:2 [K,S,H]:2 O:2`,`[K,H]:2 O:2 [K,S,H]:2 O:2 [K,S,O]:4 [K,O]:4`]}],gd={title:md,bpm:138,tracks:hd},_d=t({bpm:()=>88,default:()=>bd,title:()=>vd,tracks:()=>yd}),vd=`Brisa da Manhã`,yd=[{instrument:`flute`,gain:.13,score:[`G4:2 A4:2 B4:4:1.05 | D5:4:1.1 B4:4:0.95`,`C5:2:1.05 B4:2:0.95 A4:2:0.95 G4:2:0.9 | A4:6:1.0 R:2`,`G4:2 A4:2 B4:4:1.05 | E5:4:1.15 D5:4:1.0`,`B4:4:1.0 A4:2:0.95 F#4:2:0.9 | G4:6:1.05 R:2`]},{instrument:`harp`,gain:.09,score:[`G3:2 B3:2 D4:2 G4:2 | B2:2 D3:2 G3:2 D4:2`,`C3:2 E3:2 G3:2 C4:2 | D3:2 F#3:2 A3:2 D4:2`,`G3:2 B3:2 D4:2 G4:2 | C3:2 E3:2 G3:2 E4:2`,`D3:2 F#3:2 A3:2 D4:2 | G3:4 D3:4`]},{instrument:`pad`,gain:.06,score:[`[G2,D3,B3]:16 | [C3,G3,E4]:8 [D3,A3,F#4]:8`,`[G2,D3,B3]:16 | [D3,A3,F#4]:8 [G2,D3,B3]:8`]}],bd={title:vd,bpm:88,tracks:yd},xd=t({bpm:()=>112,default:()=>wd,title:()=>Sd,tracks:()=>Cd}),Sd=`Dev Studio Loop`,Cd=[{instrument:`chipLead`,gain:.085,score:[`E4:2 G4:2 B4:2 E5:2:1.1 | D5:4:1.05 B4:4:0.95`,`C5:2 B4:2 A4:2 G4:2 | A4:4:1.0 B4:4:1.05`,`E4:2 G4:2 B4:2 F#5:2:1.15 | E5:4:1.05 D5:4:0.95`,`B4:2 A4:2 G4:2 F#4:2 | E4:6:1.05 R:2`]},{instrument:`harp`,gain:.08,score:[`E3:2 B3:2 E4:2 B3:2 | D3:2 A3:2 D4:2 A3:2`,`C3:2 G3:2 C4:2 G3:2 | B2:2 F#3:2 B3:2 F#3:2`,`E3:2 B3:2 E4:2 B3:2 | G3:2 D4:2 G4:2 D4:2`,`A3:2 E4:2 A4:2 E4:2 | B3:4 E3:4`]},{instrument:`chipBass`,gain:.12,score:[`E2:4 E2:4 | D2:4 D2:4`,`C2:4 C2:4 | B1:4 B1:4`,`E2:4 E2:4 | G2:4 G2:4`,`A2:4 A2:4 | B2:4 E2:4`]},{instrument:`drums`,gain:.08,score:[`[K,H]:2 H:2 [S,H]:2 H:2 | [K,H]:2 H:2 [S,H]:2 H:2`,`[K,H]:2 H:2 [S,H]:2 H:2 | [K,H]:2 H:2 [S,H]:2 [H,O]:2`,`[K,H]:2 H:2 [S,H]:2 H:2 | [K,H]:2 H:2 [S,H]:2 H:2`,`[K,H]:2 H:2 [S,H]:2 H:2 | [K,H]:2 [S,H]:2 [K,O]:4`]}],wd={title:Sd,bpm:112,tracks:Cd},Td=t({bpm:()=>100,default:()=>Od,title:()=>Ed,tracks:()=>Dd}),Ed=`Dancing Queen`,Dd=[{instrument:`chipBass`,gain:.12,score:[`R:16 | R:16`,`R:16 | A1:2:1.09 R:1 A1:1:1.04 R:2 A1:2:1.04 R:1 A1:1:1.03 E2:1:1.00 F#2:1:1.03 A2:3:1.03 R:1`,`A1:2:1.03 R:1 A1:1:1.04 R:2 A1:4:1.03 E1:1:1.01 E1:1:1.01 F#1:2:1.08 Ab1:2:1.02 | A1:2:1.03 R:1 A1:1:1.04 R:2 A1:2:1.09 R:1 A1:1:1.03 E2:1:0.99 F#2:1:1.03 A2:4:1.08`,`A1:2:1.08 R:1 A1:1:1.04 R:2 A1:2:1.06 R:1 A1:1:1.01 E1:2:1.06 F#1:2:1.06 Ab1:2:1.00 | A1:2:1.03 R:1 A1:1:1.04 R:2 A1:2:1.08 R:1 A1:1:1.01 E2:1:1.01 F#2:1:1.05 A2:4:1.04`,`A1:2:1.09 R:1 A1:1:1.03 R:2 A1:2:1.03 R:1 A1:1:1.02 E1:2:1.04 F#1:2:1.03 Ab1:2:1.04 | A1:2:1.04 R:1 A1:1:1.04 R:2 A1:3:1.03 A1:1:1.02 A1:2:1.08 Ab1:3:1.09 R:1`,`F#1:2:1.08 R:1 F#1:1:1.06 R:2 E1:3:1.06 R:1 E1:1:1.08 R:1 E1:1:0.99 F#1:1:1.08 Ab1:2:1.09 | E1:2:1.05 R:1 E1:1:1.05 R:2 E1:2:1.04 R:1 E1:1:1.04 E2:1:1.06 R:1 E2:1:1.06 B1:2:1.04 C2:1:0.99`,`C#2:2:1.03 R:1 C#2:1:1.09 R:2 C#2:2:1.05 R:1 C#2:1:1.00 D2:2:1.03 Eb2:1:1.03 Eb2:1:1.00 E2:1:1.01 F2:1:1.04 | F#2:3:1.06 F#2:1:1.09 R:2 F#2:2:1.08 R:1 F#2:1:1.03 F#2:1:1.00 R:1 F#2:1:1.01 E2:3:1.05`,`Eb2:2:1.05 R:1 Eb2:1:1.08 R:2 Eb2:2:1.06 R:1 Eb2:1:1.00 B2:1:1.04 R:1 B2:1:1.04 Eb2:3:1.02 | D2:2:1.05 R:1 D2:1:1.03 R:2 D2:4:1.04 D2:2:1.04 R:1 C#2:3:1.09`,`B1:2:1.04 R:1 B1:1:1.03 R:2 B1:3:1.04 R:1 B1:2:1.01 E1:2:1.03 F#1:2:1.05 | A1:2:1.03 R:1 A1:1:1.04 R:2 A1:4:1.04 E2:1:1.03 F#2:1:1.03 A2:3:1.03 R:1`,`A1:2:1.06 R:1 A1:2:1.04 R:1 A1:2:1.06 R:1 A1:1:1.00 E1:1:0.98 E1:1:1.00 F#1:2:1.06 Ab1:2:1.02 | A1:2:1.02 R:1 A1:1:1.03 E2:1:1.03 F#2:1:1.02 A2:2:1.04 R:1 A1:1:1.03 A1:2:1.08 A1:2:1.06 R:2`,`A1:2:1.04 R:1 A1:1:1.03 E2:1:0.99 F#2:1:1.04 A2:2:1.06 R:1 A1:1:1.03 A1:1:1.04 R:1 A1:3:1.04 R:1 | A1:2:1.11 R:1 A1:1:0.92 R:2 A1:3:1.08 R:1 A1:2:1.04 E2:1:1.02 F#2:1:1.03 A2:1:0.99 R:1`,`A1:2:1.03 R:4 A1:3:1.05 E1:3:1.09 F#1:2:1.02 Ab1:2:1.02 | A1:2:1.03 R:1 A1:1:0.98 R:2 A1:3:1.05 R:1 A1:2:1.04 E2:1:1.01 F#2:1:1.03 A2:2:1.04`,`F#2:2:1.02 R:1 F#2:1:1.03 R:2 F#2:4:1.06 C#2:1:1.00 R:1 F#2:1:1.04 E2:1:1.02 F#1:1:1.03 R:1 | E1:2:1.06 R:1 E1:1:1.06 R:2 Ab1:4:1.08 E2:1:1.03 R:1 E2:1:1.04 F#2:1:1.06 A2:1:1.08 R:1`,`E1:2:1.04 R:1 E1:1:1.05 R:2 Ab1:4:1.09 E2:1:1.04 R:1 E2:1:0.98 F#2:1:0.97 A2:1:1.08 R:1 | E2:2:1.03 R:1 F#2:1:1.08 R:2 F#2:4:1.04 E2:1:1.02 F#2:1:1.03 E2:1:1.02 F#2:1:1.08 F#1:1:1.03 R:1`,`F#1:2:1.09 R:1 F#1:1:1.04 R:2 F#1:3:1.10 R:1 F#1:1:1.08 F#1:1:1.01 F#1:2:1.08 Ab1:2:1.03 | A1:2:1.03 R:1 A1:1:0.99 R:2 A1:3:1.03 R:1 A1:2:1.03 E2:1:0.89 F#2:1:1.03 A2:1:1.06 R:1`,`A1:2:1.03 R:1 A1:1:1.02 R:2 A1:3:1.03 E1:3:1.08 F#1:2:1.02 Ab1:2:1.00 | A1:2:1.03 R:1 A1:1:1.03 R:2 A1:3:1.08 R:1 A1:2:1.03 E2:1:1.00 F#2:1:1.03 A2:2:1.04`]},{instrument:`piano`,gain:.135,score:[`R:16 | R:16`,`R:12 [F6,E6,D6,C6,B5,A5]:1:1.06 [G5,F5,E5,D5,C5,B4]:1:1.03 [A4,G4,F4,E4,D4,C4,B3]:1:1.00 [A3,G3,F3,E3,D3]:1:0.98 | R:1 [E4,A3,C#4,A4]:1:1.06 R:2 [A4,E4,A3,C#4]:1:1.02 R:2 [A4,A3,C#4,E4]:2:1.04 R:1 [C#4,E4,A3,A4]:3:1.04 R:3`,`R:1 [D4,A3,F#4,A4]:1:1.04 R:2 [A4,A3,D4,F#4]:1:1.03 R:2 [A4,A3,D4,F#4]:2:1.03 R:1 [A4,A3,F#4,D4]:4:1.03 R:2 | R:1 [A3,E4,C#4,A4]:1:1.04 R:2 [A4,E4,C#4,A3]:1:1.03 R:2 [A3,A4,C#4,E4]:1:1.02 R:2 [A4,A3,E4,C#4]:5:1.05 R:1`,`R:1 [A3,A4,D4,F#4]:1:1.05 R:2 [A4,A3,F#4,D4]:1:1.04 R:2 [A4,D4,A3,F#4]:2:1.03 R:1 [A4,D4,F#4,A3]:5:1.03 R:1 | R:1 [E4,C#4,A4,A3]:1:1.03 R:2 [A4,A3,C#4,E4]:1:1.03 R:2 [A4,A3,C#4,E4]:1:1.03 R:2 [A4,A3,C#4,E4]:5:1.04 R:1`,`R:1 [D4,F#4,A4,A3]:1:1.04 R:2 [A4,F#4,A3,D4]:1:1.03 R:2 [A4,D4,F#4,A3]:1:1.04 R:2 [D4,A3,A4,F#4]:4:1.05 R:2 | R:1 [B3,B4,E4,Ab4]:1:1.04 R:2 [B3,B4,Ab4,E4]:1:1.04 R:2 [C#5,C#4,A4,E4]:3:1.04 R:2 [B4,Ab4,E4,B3]:2:1.04 R:2`,`[B3,A4,F#4,D4]:2:1.05 [B3,A4,D4,F#4]:1:1.07 R:3 [E4,A3,C#4,A4]:8:1.05 R:2 | [B4,E4,B3,Ab4]:9:1.04 R:1 [B3,E4,B4,Ab4]:1:1.03 R:1 [B3,E4,B4,Ab4]:2:1.06 R:2`,`[B4,F4,C#4,Ab4]:9:1.05 R:1 [C#4,Ab4,B4,F4]:1:1.00 R:1 [F4,B4,Ab4,C#4]:1:1.03 R:3 | [C#4,A4,E4,F#4]:2:1.03 R:1 [E4,F#4,C#4,A4]:1:1.04 R:2 [C#4,E4,F#4,A4]:8:1.03 R:2`,`[B3,A4,Eb4,F#4]:2:1.04 R:1 [F#4,Eb4,B3,A4]:1:1.03 R:2 [A4,Eb4,B3,F#4]:3:1.03 R:1 [F#4,Eb4,B3,A4]:1:1.01 R:1 [F#4,Eb4,A4,B3]:2:1.06 R:2 | R:1 [A4,A3,D4,F#4]:1:1.03 R:2 [A4,F#4,D4,A3]:1:1.04 R:2 [A4,F#4,A3,D4]:1:1.03 R:2 [A4,F#4,A3,D4]:6:1.04`,`R:1 [A3,A4,D4,F#4]:1:1.02 R:2 [A3,A4,D4,F#4]:2:1.00 R:1 [A4,D4,A3,F#4]:2:1.04 R:1 [A4,F#4,D4,A3]:5:1.04 R:1 | R:1 [A3,E4,C#4,A4]:1:1.04 R:2 [A4,A3,E4,C#4]:2:1.03 R:1 [A4,A3,C#4,E4]:2:1.03 R:1 [A4,A3,C#4,E4]:5:1.03 R:1`,`R:1 [D4,F#4,A3,A4]:1:1.04 R:2 [A4,F#4,D4,A3]:2:1.02 R:1 [A4,F#4,A3,D4]:1:1.01 R:2 [F#4,A4,A3,D4]:5:1.02 R:1 | R:10 [A3,A4,D4,F#4]:1:1.03 R:1 [A4,D4,F#4,A3]:2:1.04 R:2`,`R:10 [D4,A3,F#4,A4]:1:1.04 R:1 [A4,D4,F#4,A3]:2:1.04 R:2 | [C#4,E4,A3]:4:1.02 R:2 [E4,A3,C#4]:7:1.01 R:3`,`[F#4,A3,D4]:4:1.01 R:2 [A3,F#4,D4]:5:1.01 R:1 [Ab4,B3,E4]:3:1.03 R:1 | [C#4,E4,A3]:4:1.02 R:2 [C#4,E4,A3]:8:1.02 R:2`,`[F#4,C#4,A3]:4:1.03 R:2 [A3,C#4,F#4]:8:1.04 R:2 | [E3,E2]:2:1.07 R:1 [E3,E2]:1:1.09 R:2 [E2,E3]:8:1.04 R:2`,`[E3,E2]:2:1.05 R:1 [E3,E2]:1:1.09 R:2 [E2,E3]:8:1.08 R:2 | [E2,E3]:2:1.05 R:1 [F#3,F#2]:1:1.09 R:2 [F#2,F#3]:9:1.05 R:1`,`[E3,E4]:3:1.09 [F#4,F#3]:1:1.08 R:2 [F#3,F#4]:9:1.07 R:1 | [A4,A3,C#4,E4]:2:1.02 R:1 [E4,A3,C#4,A4]:1:1.06 R:2 [A4,E4,C#4,A3]:9:1.03 R:1`,`[A4,A3,D4,F#4]:2:1.03 R:1 [A3,D4,F#4,A4]:1:1.04 R:2 [A4,D4,F#4,A3]:8:1.04 R:2 | [A4,A3,C#4,E4]:2:1.02 R:1 [C#4,A3,E4,A4]:1:1.06 R:2 [A4,A3,C#4,E4]:8:1.06 R:2`]},{instrument:`pad`,gain:.065,score:[`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:12 B4:4:1.08`,`C#5:1:1.06 B4:1:1.06 A4:12:1.02 R:2 | C#5:4:1.07 B4:1:1.08 R:1 B4:7:1.07 R:3`,`C#5:4:1.08 B4:1:1.08 R:1 B4:4:1.08 C#5:5:1.06 R:1 | A4:3:1.07 B4:3:1.07 Ab4:2:1.07 A4:3:1.05 B4:3:1.07 Ab4:2:1.08`,`A4:1:1.02 Ab4:1:1.06 F#4:5:1.00 R:1 C#5:2:1.07 B4:1:1.00 C#5:1:1.06 B4:1:1.05 A4:3:1.08 | Ab4:3:1.08 A4:1:1.06 R:2 A4:8:1.07 R:2`,`Ab4:3:1.07 A4:1:1.06 R:2 A4:6:1.07 B4:1:1.05 A4:1:1.09 R:1 A4:1:1.05 | Ab4:3:1.06 A4:1:1.05 R:2 A4:10:1.07`,`R:16 | R:16`,`R:16 | C#4:2:1.06 E4:1:1.02 E4:1:1.05 R:1 E4:1:1.05 R:1 E4:1:1.00 E4:1:1.03 R:1 E4:1:1.05 R:1 E4:4:1.06`,`R:16 | C#4:1:1.06 R:1 E4:1:1.01 E4:1:1.05 R:1 E4:1:1.02 R:1 E4:1:1.02 E4:1:1.03 R:1 E4:1:1.02 R:1 C#4:4:1.06`,`R:11 B3:1:1.01 C#4:1:1.05 B3:2:1.07 R:1 | B3:1:1.03 R:1 B3:1:1.01 B3:1:1.05 R:1 B3:1:1.02 B3:2:1.03 C#4:1:1.06 R:1 C#4:1:1.06 R:5`,`B3:2:1.02 B3:1:1.01 B3:1:1.06 R:1 B3:1:1.02 C#4:3:1.07 R:3 B3:1:1.02 A3:1:1.02 R:1 Ab3:1:1.00 | E3:1:1.02 R:2 F#3:1:1.08 F#3:1:1.03 R:1 F#3:10:1.05`,`R:16 | C#4:2:1.07 E4:1:1.01 E4:1:1.05 R:1 E4:1:1.07 R:1 E4:1:1.02 E4:2:1.06 A4:2:1.02 R:2 F#4:2:1.07`,`R:16 | C#4:2:1.05 E4:1:1.01 E4:1:1.02 R:1 E4:1:1.07 R:1 E4:1:1.02 E4:1:1.02 R:1 E4:1:1.07 R:5`]},{instrument:`strings`,gain:.065,score:[`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | Ab5:9:1.02 F#5:1:0.99 Ab5:1:0.97 F#5:1:0.98 Ab5:1:1.03 A5:3:0.98`,`Ab5:9:1.04 A5:1:0.97 B5:1:0.97 A5:1:0.97 B5:1:0.98 C#6:2:1.03 R:1 | A5:3:0.99 B5:3:0.99 Ab5:2:1.00 A5:3:0.99 B5:3:0.99 Ab5:2:0.98`,`A5:3:0.99 B5:3:1.01 C#6:2:1.01 Eb6:3:0.97 E6:3:0.99 F#6:2:1.03 | E6:16:0.98`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`A5:1:1.06 F#5:1:1.03 D5:1:1.01 A5:1:1.06 F#5:1:1.04 D5:1:1.02 A5:1:1.05 F#5:1:1.03 D5:1:1.01 A5:1:1.04 F#5:1:1.02 D5:1:1.00 A5:1:1.01 Ab5:1:1.01 E5:2:1.00 | C#5:4:0.99 R:12`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`A5:1:1.06 F#5:1:1.03 D5:1:1.01 A5:1:1.06 F#5:1:1.04 D5:1:1.02 A5:1:1.05 F#5:1:1.03 D5:1:1.01 A5:1:1.04 F#5:1:1.02 D5:1:1.00 A5:1:1.01 Ab5:1:1.01 E5:2:1.00 | C#5:4:0.99 R:12`]},{instrument:`pad`,gain:.065,score:[`R:16 | R:16`,`R:16 | C#4:12:1.01 B3:4:0.99`,`D4:11:1.00 R:1 C#4:1:1.00 B3:1:1.01 R:1 A3:1:0.98 | B3:3:1.01 C#4:2:0.97 R:1 C#4:10:0.97`,`R:16 | C#4:12:0.98 B3:4:1.00`,`D4:12:1.00 C#4:1:1.00 B3:1:0.99 R:1 A3:1:0.94 | B3:3:1.01 C#4:2:0.97 R:1 C#4:10:0.98`,`A3:14:0.98 R:2 | E4:3:1.01 R:1 E4:1:1.03 R:1 E4:8:1.01 R:2`,`F4:3:1.04 R:1 F4:2:0.99 F4:9:1.00 R:1 | A4:3:1.03 B4:3:1.01 Ab4:2:1.03 A4:3:1.05 B4:3:1.01 Ab4:2:0.98`,`A4:1:1.00 Ab4:1:1.03 F#4:6:0.99 C#5:2:1.05 B4:1:0.98 C#5:1:1.00 B4:1:0.98 A4:2:1.04 R:1 | E4:2:1.03 R:1 E4:1:1.08 R:2 E4:8:1.05 R:2`,`E4:2:1.05 R:1 E4:2:1.03 R:1 E4:5:1.03 R:1 E4:1:1.03 D4:1:1.03 R:1 D4:1:1.06 | D4:3:1.06 C#4:1:1.04 R:2 C#4:10:1.04`,`D4:14:0.98 R:2 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`]},{instrument:`strings`,gain:.065,score:[`R:16 | R:16`,`R:16 | C#5:12:1.04 B4:4:0.98`,`D5:11:0.99 R:1 C#5:1:1.04 B4:1:1.04 R:1 A4:1:1.00 | B4:3:1.02 C#5:2:1.01 R:1 C#5:10:1.00`,`R:16 | C#5:12:1.03 B4:4:1.04`,`D5:11:1.03 R:1 C#5:1:1.06 B4:1:1.03 R:1 A4:1:0.98 | B4:3:1.03 C#5:2:1.03 R:1 C#5:6:1.03 B4:4:1.03`,`A4:16:1.04 | [E4,Ab4]:16:1.01`,`[B4,C#4]:16:0.95 | A4:3:1.03 B4:3:1.02 Ab4:2:0.99 A4:3:1.04 B4:3:1.03 Ab4:2:1.00`,`A4:1:0.99 Ab4:1:1.00 F#4:6:1.01 C#5:2:1.00 B4:1:1.01 C#5:1:1.00 B4:1:1.01 A4:3:1.01 | [E4,E5]:16:0.97`,`R:16 | R:16`,`D5:11:1.00 R:1 C#5:1:1.00 B4:1:1.03 R:1 A4:1:1.01 | B4:3:1.01 C#5:2:0.99 R:1 C#5:10:1.00`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`]},{instrument:`pad`,gain:.065,score:[`R:16 | R:16`,`R:16 | [A3,E4,C#4]:15:0.98 R:1`,`[D4,A3,F#4]:14:0.97 R:2 | [A3,E4,C#4]:16:0.97`,`[F#4,D4,A3]:15:0.97 R:1 | [A3,E4,C#4]:15:0.97 R:1`,`[A3,D4,F#4]:14:0.96 R:2 | [E4,B3,Ab4]:3:0.99 [C#4,E4,A4]:1:0.95 R:2 [E4,A4,C#4]:5:0.99 R:1 [Ab4,B3,E4]:3:0.98 R:1`,`[F#4,A3,D4]:5:0.99 R:1 [E4,C#4,A3]:8:1.00 R:2 | [Ab3,B3,E4]:13:0.99 R:3`,`[F4,C#4,B3]:14:0.99 R:2 | [C#4,A3,F#4]:14:0.98 R:2`,`[Eb4,B3,F#4]:14:0.98 R:2 | [E4,D4,A3]:15:0.98 R:1`,`[D4,A3,E4]:15:0.97 R:1 | [A3,C#4,E4]:2:0.98 R:1 [C#4,A3,E4]:1:0.96 R:2 [A3,E4,C#4]:8:0.98 R:2`,`[F#4,A3,D4]:3:0.99 [D4,F#4,A3]:1:0.98 R:2 [D4,F#4,A3]:8:0.97 R:2 | [E4,A3,C#4]:2:0.99 R:1 [C#4,E4,A3]:1:0.95 R:2 [A3,C#4,E4]:4:0.96 R:6`,`[C#4,E4,A3]:3:0.95 [C#4,A3,E4]:1:0.96 R:2 [A3,E4,C#4]:4:0.93 R:6 | [A3,E4,C#4]:15:0.96 R:1`,`[D4,F#4,A3]:14:0.97 R:2 | [C#4,E4,A3]:14:0.96 R:2`,`[F#4,A3,C#4]:14:0.96 R:2 | [Ab3,E4,B3]:2:0.98 R:1 [Ab3,B3,E4]:1:0.98 R:2 [E4,A3,C#4]:9:0.97 R:1`,`[Ab3,B3,E4]:3:0.98 [Ab3,B3,E4]:1:0.99 R:2 [E4,A3,C#4]:8:0.97 R:2 | [Ab3,B3,E4]:3:0.98 [C#4,F#4,A3]:1:0.98 R:2 [A3,F#4,C#4]:9:0.97 R:1`,`[Ab3,B3,E4]:3:0.99 [C#4,A3,F#4]:1:0.99 R:2 [F#4,C#4,A3]:8:0.99 R:2 | [A3,E4,C#4]:15:0.97 R:1`,`[F#4,A3,D4]:15:0.98 R:1 | [C#4,A3,E4]:15:0.99 R:1`]},{instrument:`pad`,gain:.065,score:[`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:1 A3:1:0.94 A3:1:0.94 A3:1:0.94 A3:1:0.94 A3:1:0.94 R:10 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94`,`[D4,F#4]:1:0.94 [D4,F#4]:1:0.94 [F#4,D4]:1:0.94 [D4,F#4]:1:0.94 [D4,F#4]:1:0.94 [F#4,D4]:1:0.94 [D4,F#4]:1:0.94 [D4,F#4]:1:0.94 [D4,F#4]:1:0.94 [D4,F#4]:1:0.94 [D4,F#4]:1:0.94 [D4,F#4]:1:0.94 [F#4,D4]:1:0.94 [F#4,D4]:1:0.94 [F#4,D4]:1:0.94 [D4,F#4]:1:0.94 | [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94`,`[F#4,C#4]:1:0.94 [F#4,C#4]:1:0.94 [C#4,F#4]:1:0.94 [F#4,C#4]:1:0.94 [C#4,F#4]:1:0.94 [C#4,F#4]:1:0.94 C#4:1:0.94 [F#4,C#4]:1:0.94 [F#4,C#4]:1:0.94 C#4:1:0.94 C#4:1:0.94 [F#4,C#4]:1:0.94 [C#4,F#4]:1:0.94 [F#4,C#4]:1:0.94 [F#4,C#4]:1:0.94 [C#4,F#4]:1:0.94 | R:16`,`R:16 | R:16`,`R:16 | [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94`,`[D4,F#4]:1:0.94 [F#4,D4]:1:0.94 [D4,F#4]:1:0.94 [F#4,D4]:1:0.94 [F#4,D4]:1:0.94 [F#4,D4]:1:0.94 [D4,F#4]:1:0.94 [F#4,D4]:1:0.94 [D4,F#4]:1:0.94 [D4,F#4]:1:0.94 [D4,F#4]:1:0.94 [F#4,D4]:1:0.94 [D4,F#4]:1:0.94 [F#4,D4]:1:0.94 [F#4,D4]:1:0.94 [D4,F#4]:1:0.94 | [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [E4,C#4]:1:0.94 [C#4,E4]:1:0.94 [C#4,E4]:1:0.94`]},{instrument:`drums`,gain:.1,score:[`R:16 | H:4:1.01 H:4:1.01 H:4:1.01 H:4:1.01`,`H:4:1.01 H:4:1.01 H:4:1.01 H:4:1.01 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [S,H]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [S,H]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 [H,S]:1:0.95 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 [H,S]:1:0.95 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.97 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [O,H]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 [H,S]:1:0.95 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 [H,S]:1:0.95 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [O,H]:1:0.97 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 [H,S]:1:0.95 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [O,H]:1:0.94 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [O,H]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [O,H]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 [H,S]:1:0.95 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.97 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 [H,S]:1:0.95 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 [H,S]:1:0.95 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.97 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [O,H]:1:0.94 H:1:0.92 [S,H]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [O,H]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 [H,S]:1:0.95 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [O,H]:1:0.94 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [S,H]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [O,H]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 [H,S]:1:0.95 [H,O]:1:0.94 H:1:0.92 [S,H]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 [H,S]:1:0.95 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [S,H]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`,`[H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [S,H]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 | [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,K]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92 [H,S]:1:0.98 H:1:0.86 [H,O]:1:0.94 H:1:0.92`]},{instrument:`piano`,gain:.135,score:[`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:11 [C#6,A6,A5,E6]:1:1.05 [A6,A5,E6,C#6]:3:1.10 [B5,E6,Ab6,Ab5]:1:1.05`,`[B5,E6,Ab6,Ab5]:3:1.09 [A5,F#6,F#5,D6]:1:1.05 [A5,D6,F#5,F#6]:8:1.09 R:4 | R:16`,`R:16 | R:12 [B5,Ab5,E5]:4:1.05`,`[F#5,A5,D5]:6:1.05 [A5,C#5,E5]:8:1.02 R:2 | R:16`,`R:16 | R:16`,`[A4,A5]:3:1.11 [B4,B5]:3:1.08 [C#6,C#5]:2:1.10 [Eb6,Eb5]:3:1.10 [E6,E5]:3:1.09 [F#5,F#6]:2:1.09 | [E5,E6]:15:1.07 R:1`,`R:16 | R:11 [A6,E6,C#6,A5]:1:1.06 [A5,E6,A6,C#6]:3:1.13 [Ab5,E6,B5,Ab6]:1:1.05`,`[Ab6,Ab5,E6,B5]:3:1.14 [F#5,D6,A5,F#6]:1:1.02 [F#6,A5,D6,F#5]:10:1.12 R:2 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:11 [A4,A5]:1:1.08 R:1 [Ab5,Ab4]:2:1.10 [E4,E5]:1:1.02 | [D5,D4]:2:1.08 R:1 [E5,E4]:1:1.03 R:2 [E5,E4]:4:1.08 [A4,A5]:1:1.00 [A4,A5]:1:1.12 R:1 [Ab5,Ab4]:1:1.10 R:1 [E4,E5]:1:1.04`,`[D5,D4]:3:1.07 [E5,E4]:3:1.08 [E5,E4]:10:1.08 | [E4,E5]:3:1.08 [F#5,F#4]:3:1.08 [F#5,F#4]:10:1.08`,`[E6,E5]:3:1.09 [F#5,F#6]:3:1.07 [F#6,F#5]:8:1.07 R:2 | R:16`,`R:16 | R:16`]}],Od={title:Ed,bpm:100,tracks:Dd},kd=t({bpm:()=>120,default:()=>Md,title:()=>Ad,tracks:()=>jd}),Ad=`Dream a little dream`,jd=[{instrument:`strings`,gain:.065,score:`G4:8:1.01 F#4:3:1.00 G4:1:0.99 F#4:2:1.03 R:1 E4:1:1.03 | G4:8:1.01 F#4:8:1.01,G4:8:1.01 F#4:3:1.00 G4:1:0.99 F#4:2:1.03 R:1 E4:1:1.03 | Ab4:3:1.01 B4:2:1.00 Ab4:2:1.00 R:1 F4:4:1.00 E4:4:0.99,A4:8:1.01 G4:3:1.00 A4:1:0.99 G4:2:1.03 R:1 E4:1:1.03 | A4:3:1.01 G4:2:1.00 Eb4:2:1.00 R:1 G4:8:1.01,D4:3:1.00 E4:1:0.99 G4:2:1.03 R:1 A4:1:1.03 B4:4:1.00 E5:4:0.99 | D5:16:1.00,G4:8:0.97 F#4:3:1.00 G4:1:0.99 F#4:2:1.03 R:1 E4:1:1.03 | G4:8:1.01 F#4:8:1.01,G4:8:1.01 F#4:3:1.00 G4:1:0.99 F#4:2:1.03 R:1 E4:1:1.03 | Ab4:3:1.01 B4:2:1.00 Ab4:2:1.00 R:1 F4:4:1.00 E4:4:0.99,A4:8:1.01 G4:3:1.00 A4:1:0.99 G4:2:1.03 R:1 E4:1:1.03 | A4:3:1.01 G4:2:1.00 Eb4:2:1.00 R:1 G4:8:1.01,D4:3:1.00 E4:1:0.99 G4:2:1.03 R:1 A4:1:1.03 Bb4:4:1.00 A4:4:0.99 | G4:8:1.01 G4:3:1.00 A4:1:0.99 B4:2:1.03 R:1 D5:1:1.03,Eb5:8:1.01 C5:3:1.00 Eb5:2:1.00 C5:2:0.99 R:1 | Bb4:3:1.00 G4:2:1.00 Bb4:2:0.99 R:1 C4:4:1.00 D4:4:0.99,Eb5:8:1.01 C5:3:1.00 Eb5:2:1.00 C5:2:0.99 R:1 | Bb4:16:1.00,Eb5:8:0.97 C5:3:1.00 Eb5:2:1.00 C5:2:0.99 R:1 | Bb4:3:1.00 G4:2:1.00 Bb4:2:0.99 R:1 C4:4:1.00 D4:4:0.99,Eb5:8:1.01 Bb4:4:1.00 C5:4:0.99 | D5:16:1.00,G4:8:0.97 F#4:3:1.00 G4:1:0.99 F#4:2:1.03 R:1 E4:1:1.03 | G4:8:1.01 F#4:8:1.01,G4:8:1.01 F#4:3:1.00 G4:1:0.99 F#4:2:1.03 R:1 E4:1:1.03 | Ab4:3:1.01 B4:2:1.00 Ab4:2:1.00 R:1 F4:4:1.00 E4:4:0.99,A4:8:1.01 G4:3:1.00 A4:1:0.99 G4:2:1.03 R:1 E4:1:1.03 | A4:3:1.01 G4:2:1.00 Eb4:2:1.00 R:1 G4:8:1.01,D4:3:1.00 E4:1:0.99 G4:2:1.03 R:1 A4:1:1.03 Bb4:4:1.00 A4:4:0.99 | E4:3:1.01 G4:1:1.03 A4:2:1.03 R:1 B4:1:1.03 C5:4:1.01 B4:4:1.03,D5:3:1.00 Bb4:1:0.99 B4:2:1.03 R:1 A4:1:1.03 Bb4:4:1.00 A4:4:0.99 | G4:8:1.01 R:8,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16`.split(`,`)},{instrument:`strings`,gain:.065,score:`G3:4:1.01 B3:4:1.03 D3:4:1.01 B3:4:1.03 | Bb3:4:1.01 Eb3:4:1.03 A3:4:1.01 D3:4:1.03,G3:4:1.01 B3:4:1.03 D3:4:1.01 B3:4:1.03 | E3:8:1.01 A3:4:1.01 Ab3:4:1.03,A3:4:1.01 C4:4:1.03 E3:4:1.01 C4:4:1.03 | C3:12:1.00 C4:4:1.03,G3:8:1.01 E3:8:1.01 | E3:4:1.01 F3:4:1.03 F#3:4:1.01 D3:4:1.03,G3:4:1.01 B3:4:1.03 D3:4:1.01 B3:4:1.03 | Bb3:4:1.01 Eb3:4:1.03 A3:4:1.01 D3:4:1.03,G3:4:1.01 B3:4:1.03 D3:4:1.01 B3:4:1.03 | E3:8:1.01 A3:4:1.01 Ab3:4:1.03,A3:4:1.01 C4:4:1.03 E3:4:1.01 C4:4:1.03 | C3:12:1.00 C4:4:1.03,G3:8:1.01 G3:4:1.01 F#3:4:1.03 | G3:8:1.01 R:8,Eb3:4:1.01 Bb2:4:1.03 C3:8:1.01 | F3:8:1.01 Bb2:8:1.01,Eb3:4:1.01 Bb2:4:1.03 C3:8:1.01 | F3:8:1.01 Bb2:8:1.01,Eb3:4:1.01 Bb2:4:1.03 C3:8:1.01 | F3:8:1.01 Bb2:8:1.01,Eb3:4:1.01 Bb3:4:1.03 G3:4:1.01 Eb3:4:1.03 | E3:4:1.01 F3:4:1.03 F#3:4:1.01 D3:4:1.03,G3:4:1.01 B3:4:1.03 D3:4:1.01 B3:4:1.03 | Bb3:4:1.01 Eb3:4:1.03 A3:4:1.01 D3:4:1.03,G3:4:1.01 B3:4:1.03 D3:4:1.01 B3:4:1.03 | E3:8:1.01 A3:4:1.01 Ab3:4:1.03,A3:4:1.01 C4:4:1.03 E3:4:1.01 C4:4:1.03 | C3:12:1.00 G3:4:1.03,G3:4:1.01 F3:4:1.03 Eb3:4:1.01 D3:4:1.03 | A3:4:1.01 G3:4:1.03 F#3:4:1.01 E3:4:1.03,G3:4:1.01 F3:4:1.03 Eb3:4:1.01 D3:4:1.03 | G3:8:1.01 G2:8:1.01,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16`.split(`,`)},{instrument:`piano`,gain:.135,score:`[G2,G3,B3,D4]:4:0.97 B2:4:1.00 D2:4:0.99 B2:4:1.00 | [Bb2,G3,Bb3,C#4]:4:0.98 Eb2:4:1.00 [A2,A3,C4,D4]:4:0.98 D2:4:1.00([G2,G3,B3,D4]:4:0.98 B2:4:1.00 D2:3:0.99 [G3,B3,D4,G4]:1:0.99 B2:3:1.00 [G3,B3,D4]:1:1.00 | [D4,E4,Ab4,E2]:8:0.98 [D4,F#4,A4,A2]:4:0.98 [D4,E4,Ab4,Ab2]:4:0.99([A2,C4,E4,G4,A4]:4:0.98 C3:4:1.00 [E2,A3,C4,E4,G4]:4:0.98 C3:4:1.00 | [C4,Eb4,G4,C2]:8:0.98 [Bb3,C4,Eb4,G4]:4:0.98 [A3,C4,Eb4,G4,C3]:4:1.01([B3,D4,G4,G2]:8:0.99 [B3,D4,F#4,G4,E2]:8:0.98 | [E4,E2]:4:0.99 [F4,F2]:4:1.00 [F#2,C4,D4,F#4]:4:0.98 D2:4:1.00([G2,G3,B3,D4]:4:0.97 B2:4:1.00 D2:4:0.99 B2:4:1.00 | [Bb2,G3,Bb3,C#4]:4:0.98 Eb2:4:1.00 [A2,A3,C4,D4]:4:0.98 D2:4:1.00([G2,G3,B3,D4]:4:0.98 B2:4:1.00 D2:3:0.99 [G3,B3,D4,G4]:1:0.99 B2:3:1.00 [G3,B3,D4]:1:1.00 | [D4,E4,Ab4,E2]:8:0.98 [D4,F#4,A4,A2]:4:0.98 [D4,E4,Ab4,Ab2]:4:0.99([A2,C4,E4,G4,A4]:4:0.98 C3:4:1.00 [E2,A3,C4,E4,G4]:4:0.98 C3:4:1.00 | [C4,Eb4,G4,C2]:8:0.98 [Bb3,C4,Eb4,G4]:4:0.98 [A3,C4,Eb4,G4,C3]:4:1.01([B3,D4,F#4,G4,G2]:8:0.99 [Bb3,C#4,Eb4,G4,G2]:4:0.98 [C4,D4,F#4,F#2]:4:0.99 | [Bb3,G2]:1:0.99 B3:1:0.98 R:1 C4:1:0.98 D4:1:1.00 G4:1:0.98 R:1 B4:1:0.98 [B3,G4,D5]:3:0.98 R:5(Eb2:3:0.99 [G4,Bb4,Eb5]:1:1.00 Bb1:4:1.00 [Bb4,C5,Eb5,C2]:8:0.99 | F2:3:0.99 [Ab4,C5,Eb5]:1:1.00 R:4 [Ab4,Bb4,D5,Bb1]:4:0.98 [D4,F4,Bb4]:4:0.99(Eb2:3:0.99 [G4,Bb4,Eb5]:1:1.00 Bb1:4:1.00 [Bb4,C5,Eb5,C2]:8:0.98 | F2:3:0.99 [C5,Eb5,F5]:5:1.00 [D5,E5,Ab5,Bb1]:8:0.98(Eb2:3:0.99 [G4,Bb4,Eb5]:1:1.00 Bb1:4:1.00 [Bb4,C5,Eb5,C2]:8:0.99 | F2:3:0.99 [Ab4,C5,Eb5]:1:1.00 R:4 [Ab4,Bb4,D5,Bb1]:4:0.98 [D4,F4,Bb4]:4:0.99(Eb2:3:0.99 [G4,Bb4,Eb5]:1:1.00 Bb2:3:1.00 E5:1:1.01 [F5,G2]:3:0.99 D5:1:1.01 [G4,Eb5,Eb2]:3:1.00 A4:1:1.01 | [E4,Bb4,E2]:3:0.99 B4:1:1.01 [F4,C5,F2]:3:1.00 Bb4:1:1.01 [B4,F#2]:3:0.99 A4:1:1.01 [F#4,D2]:3:1.00 E4:1:1.01([G2,G3,B3,D4]:4:0.97 B2:4:1.00 D2:4:0.99 B2:4:1.00 | [Bb2,G3,Bb3,C#4]:4:0.98 Eb2:4:1.00 [A2,A3,C4,D4]:4:0.98 D2:4:1.00([G2,G3,B3,D4]:4:0.98 B2:4:1.00 D2:3:0.99 [G3,B3,D4,G4]:1:0.99 B2:3:1.00 [G3,B3,D4]:1:1.00 | [D4,E4,Ab4,E2]:8:0.98 [D4,F#4,A4,A2]:4:0.98 [D4,E4,Ab4,Ab2]:4:0.99([A2,C4,E4,G4,A4]:4:0.98 C3:4:1.00 [E2,A3,C4,E4,G4]:4:0.98 C3:4:1.00 | [C4,Eb4,G4,C2]:8:0.98 [Bb3,C4,Eb4,G4]:4:0.98 [A3,C4,Eb4,G4,G2]:4:1.01([B3,D4,G4,G2]:4:0.98 [C4,Eb4,F4,A4,F2]:4:0.99 [C#4,Eb4,G4,Bb4,Eb2]:4:0.98 [D4,F#4,A4,C5,D2]:4:0.99 | [A2,E4,G4,A4,C5]:4:0.98 G2:4:1.00 [F4,A4,C5,Eb5,F#2]:4:0.98 [Ab4,B4,D5,F5,E2]:4:0.99([B4,D5,F#5,G2,G3]:4:0.98 [C5,Eb5,F5,F2,F3]:4:0.99 [C#5,Eb5,G5,Eb2,Eb3]:4:0.98 [D5,F#5,D2,D3]:4:1.00 | [B4,G5,G2,G3]:8:0.98 G2:8:0.99(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16`.split(`(`)}],Md={title:Ad,bpm:120,tracks:jd},Nd=t({bpm:()=>103,default:()=>Id,title:()=>Pd,tracks:()=>Fd}),Pd=`Imperfect Rag`,Fd=[{instrument:`piano`,gain:.135,score:[`[D3,D2]:1:1.10 R:1 [G2,G3]:1:1.10 D5:1:1.10 [B4,B5,D3,G3,B3]:1:1.10 D5:1:1.10 [G5,D2,D3]:1:1.10 [B4,B5]:1:1.10 [B3,G3,D3]:1:1.10 E5:1:1.10 [E3,E2,B4,B5]:1:1.10 E5:1:1.10 [B3,Ab3,E3,Ab5]:1:1.10 [C5,C6]:1:1.10 [Ab2,Ab3]:1:1.10 E5:1:1.10 | [E3,Ab3,B3,B4,B5]:1:1.10 R:1 [A2,A3]:1:1.10 C#5:1:1.10 [A5,A4,E4,C#4,A3]:1:1.10 C#5:1:1.10 [E5,E2,E3]:1:1.10 [A4,A5]:1:1.10 [E4,C#4,A3]:1:1.10 [A2,C#5]:1:1.10 [E3,C#4,A5,A4]:1:1.10 C#5:1:1.10 [E5,E4,C#4,A3]:1:1.10 [A2,B4,B5]:1:1.10 A3:1:1.10 [G2,C#5]:1:1.10`,`[G3,A5,A4]:1:1.10 F#2:1:1.10 F#3:1:1.10 C5:1:1.10 [A5,A4,D3,F#3,C4]:1:1.10 C5:1:1.10 [D5,D2,D3]:1:1.10 [A4,A5]:1:1.10 [C4,F#3,D3]:1:1.10 C5:1:1.10 [A5,A4,F#2,F#3]:1:1.10 C5:1:1.10 [D5,D3,C4,F#3]:1:1.10 [B4,B5]:1:1.10 [D2,D3]:1:1.10 B4:1:1.10 | [A5,A4,C4,F#3,D3]:1:1.10 R:1 [G2,G3,G5,G4]:1:1.10 B4:1:1.10 [D3,G3,B3,D5]:1:1.10 [F#4,F#5]:1:1.10 [D2,D3]:1:1.10 G4:1:1.10 [B3,G3,D3,E5,E4]:1:1.10 R:1 [G2,G3,D4,G4,D5]:2:1.10 [B3,D3,G3]:1:1.10 R:1 [D2,D3]:1:1.10 R:1`,`[B3,G3,D3]:1:1.10 R:1 [G2,G3]:1:1.10 D5:1:1.10 [D3,G3,B3,B5,B4]:1:1.10 D5:1:1.10 [D2,D3,G5]:1:1.10 [B5,B4]:1:1.10 [B3,D3,G3]:1:1.10 E5:1:1.10 [E2,E3,B5,B4]:1:1.10 E5:1:1.10 [B3,Ab3,E3,Ab5]:1:1.10 [C6,C5]:1:1.10 [Ab2,Ab3]:1:1.10 E5:1:1.10 | [E3,Ab3,B3,B5,B4]:1:1.10 R:1 [A2,A3]:1:1.10 C#5:1:1.10 [E4,C#4,A3,A5,A4]:1:1.10 C#5:1:1.10 [E2,E3,E5]:1:1.10 [A5,A4]:1:1.10 [E4,C#4,A3]:1:1.10 [A2,C#5]:1:1.10 [E3,C#4,A5,A4]:1:1.10 C#5:1:1.10 [C#4,A3,E4,E5]:1:1.10 [B5,B4]:1:1.10 [A3,A2]:1:1.10 C#5:1:1.10`,`[G2,G3,A5,A4]:1:1.10 R:1 [F#2,F#3]:1:1.10 C5:1:1.10 [D3,F#3,C4,A4,A5]:1:1.10 C5:1:1.10 [D2,D3,D5]:1:1.10 [A5,A4]:1:1.10 [C4,F#3,D3]:1:1.10 C5:1:1.10 [F#2,F#3,A5,A4]:1:1.10 C5:1:1.10 [D3,F#3,C4,D5]:1:1.10 [B5,B4]:1:1.10 [D2,D3]:1:1.10 B4:1:1.10 | [D3,F#3,C4,A5,A4]:1:1.10 R:1 [G2,G3,G5,G4]:1:1.10 R:1 [D3,D4]:1:1.10 [E3,E4]:1:1.10 R:1 [D3,D4]:1:1.10 [B2,B3]:1:1.10 [A2,A3]:1:1.10 [G2,G3]:1:1.10 R:1 [D2,D3]:1:1.10 R:1 [E2,E3]:1:1.10 R:1`,`[F#2,F#3]:1:1.10 R:1 [G2,G3]:1:1.10 D5:1:1.10 [D3,G3,B3,B5,B4]:1:1.10 D5:1:1.10 [D2,D3,G5]:1:1.10 [B5,B4]:1:1.10 [B3,G3,D3]:1:1.10 E5:1:1.10 [E3,E2,B5,B4]:1:1.10 E5:1:1.10 [B3,Ab3,E3,Ab5]:1:1.10 [C6,C5]:1:1.10 [Ab3,Ab2]:1:1.10 E5:1:1.10 | [B3,Ab3,E3,B5,B4]:1:1.10 R:1 [A3,A2]:1:1.10 C#5:1:1.10 [E4,C#4,A3,A5,A4]:1:1.10 C#5:1:1.10 [E3,E2,E5]:1:1.10 [A5,A4]:1:1.10 [E4,C#4,A3]:1:1.10 [A2,C#5]:1:1.10 [E3,C#4,A5,A4]:1:1.10 C#5:1:1.10 [E4,C#4,A3,E5]:1:1.10 [A2,B5,B4]:1:1.10 A3:1:1.10 [G2,C#5]:1:1.10`,`[G3,A5,A4]:1:1.10 F#2:1:1.10 F#3:1:1.10 C5:1:1.10 [C4,F#3,D3,A4,A5]:1:1.10 C5:1:1.10 [D3,D2,D5]:1:1.10 [A5,A4]:1:1.10 [D3,F#3,C4]:1:1.10 C5:1:1.10 [F#3,F#2,A5,A4]:1:1.10 C5:1:1.10 [C4,F#3,D3,D5]:1:1.10 [B5,B4]:1:1.10 [D3,D2]:1:1.10 B4:1:1.10 | [C4,F#3,D3,A5,A4]:1:1.10 R:1 [G3,G2,G5,G4]:1:1.10 B4:1:1.10 [D5,B3,G3,D3]:1:1.10 [F#4,F#5]:1:1.10 [D3,D2]:1:1.10 G4:1:1.10 [E4,E5,B3,G3,D3]:1:1.10 R:1 [G3,G2,D4,D5,G4]:2:1.10 [B3,G3,D3]:1:1.10 R:1 [D2,D3]:1:1.10 R:1`,`[B3,G3,D3]:1:1.10 R:1 [G2,G3]:1:1.10 D5:1:1.10 [D3,G3,B3,B5,B4]:1:1.10 D5:1:1.10 [D2,D3,G5]:1:1.10 [B5,B4]:1:1.10 [B3,G3,D3]:1:1.10 E5:1:1.10 [E2,E3,B5,B4]:1:1.10 E5:1:1.10 [B3,Ab3,E3,Ab5]:1:1.10 [C6,C5]:1:1.10 [Ab2,Ab3]:1:1.10 E5:1:1.10 | [E3,Ab3,B3,B5,B4]:1:1.10 R:1 [A2,A3]:1:1.10 C#5:1:1.10 [E4,C#4,A3,A5,A4]:1:1.10 C#5:1:1.10 [E2,E3,E5]:1:1.10 [A5,A4]:1:1.10 [E4,C#4,A3]:1:1.10 [A2,C#5]:1:1.10 [E3,C#4,A5,A4]:1:1.10 C#5:1:1.10 [E4,C#4,A3,E5]:1:1.10 [B5,B4]:1:1.10 [A2,A3]:1:1.10 C#5:1:1.10`,`[G2,G3,A5,A4]:1:1.10 R:1 [F#2,F#3]:1:1.10 C5:1:1.10 [D3,F#3,C4,A5,A4]:1:1.10 C5:1:1.10 [D2,D3,D5]:1:1.10 [A5,A4]:1:1.10 [C4,F#3,D3]:1:1.10 C5:1:1.10 [F#2,F#3,A5,A4]:1:1.10 C5:1:1.10 [D3,F#3,C4,D5]:1:1.10 [B5,B4]:1:1.10 [D2,D3]:1:1.10 B4:1:1.10 | [C4,F#3,D3,A5,A4]:1:1.10 R:1 [G2,G3,G5,G4]:1:1.10 R:1 [D4,D3]:1:1.10 [E4,E3]:1:1.10 R:1 [D4,D3]:1:1.10 [B3,B2]:1:1.10 [A3,A2]:1:1.10 [G3,G2]:1:1.10 R:1 [F#2,F#3]:1:1.10 R:1 [E2,E3]:1:1.10 R:1`,`[D2,D3]:1:1.10 R:1 C2:1:1.10 [C3,E3]:1:1.10 [C4,C3]:1:1.10 [C4,E4]:1:1.10 [C5,C4]:1:1.10 [C5,E5]:1:1.10 [C6,C5]:1:1.10 [C6,E6]:1:1.10 [C7,G6,B5,G3,G2]:1:1.10 [B5,G6]:1:1.10 [D3,B3,G3]:1:1.10 F#6:1:1.10 [D2,D3,B5,E6]:1:1.10 R:1 | [B3,G3,D3,B5,D6]:1:1.10 R:1 [F#3,F#2,G6,C6]:1:1.10 [G6,C6]:1:1.10 [D3,F#3,C4]:1:1.10 F#6:1:1.10 [D2,D3,C6,E6]:1:1.10 R:1 [C4,F#3,D3,C6,D6]:1:1.10 R:1 [B5,G6,G2,G3]:1:1.10 [B5,G6]:1:1.10 [G3,D3,B3]:1:1.10 F#6:1:1.10 [B5,E6,D2,D3]:1:1.10 R:1`,`[B5,D6,B3,G3,D3]:1:1.10 R:1 C2:1:1.10 [C3,E3]:1:1.10 [C4,C3]:1:1.10 [C4,E4]:1:1.10 [C5,C4]:1:1.10 [C5,E5]:1:1.10 [C6,C5]:1:1.10 [C6,E6]:1:1.10 [C7,G2,G3,B5,G6]:1:1.10 [B5,G6]:1:1.10 [D3,B3,G3]:1:1.10 F#6:1:1.10 [D2,D3,B5,E6]:1:1.10 R:1 | [B3,G3,D3,B5,D6]:1:1.10 R:1 [F#2,F#3,F#6,Bb5]:1:1.10 C#6:1:1.10 [E4,C#4,Bb3,F#3,E6]:1:1.10 [Bb5,G6]:1:1.10 [Bb2,Bb3]:1:1.10 C#6:1:1.10 [F#3,Bb3,C#4,E4,Bb5,F#6]:1:1.10 R:1 [B2,B3,B6,D6,B5]:2:1.10 [F#4,D4,B3]:1:1.10 R:1 [F#4,D4,B3]:1:1.10 R:1`,`R:2 C2:1:1.10 [C3,E3]:1:1.10 [C4,C3]:1:1.10 [C4,E4]:1:1.10 [C5,C4]:1:1.10 [C5,E5]:1:1.10 [C6,C5]:1:1.10 [C6,E6]:1:1.10 [C7,G2,G3,B5,G6]:1:1.10 [B5,G6]:1:1.10 [D3,B3,G3]:1:1.10 F#6:1:1.10 [D2,D3,B5,E6]:1:1.10 R:1 | [B3,G3,D3,B5,D6]:1:1.10 R:1 [G6,C6,F#2,F#3]:1:1.10 [C6,G6]:1:1.10 [D3,C4,F#3]:1:1.10 F#6:1:1.10 [C6,E6,D2,D3]:1:1.10 R:1 [C4,C6,D6,F#3,D3]:1:1.10 R:1 [G6,B5,G2,G3]:1:1.10 [B5,G6]:1:1.10 [D3,B3,G3]:1:1.10 F#6:1:1.10 [B5,E6,D2,D3]:1:1.10 R:1`,`[B5,D6,B3,G3,D3]:1:1.10 R:1 [Eb6,C2,C3]:1:1.10 E6:1:1.10 [E4,C4,G3]:1:1.10 [C6,A6]:1:1.10 [A2,A3]:1:1.10 G6:1:1.10 [E6,Bb2,Bb3]:1:1.10 R:1 [C#6,B3,B2]:1:1.10 D6:1:1.10 [G3,D4,B3]:1:1.10 [B5,G6]:1:1.10 [B2,B3]:1:1.10 E6:1:1.10 | [Bb2,Bb3,D6]:1:1.10 R:1 [C6,D6,A2,A3]:1:1.10 Eb6:1:1.10 [E6,D2,D3]:1:1.10 [D6,F#6,B6]:1:1.10 [E2,E3]:1:1.10 R:1 [C6,F#6,A6,F#2,F#3]:1:1.10 R:1 [G2,G3,G6,D6,B5]:1:1.10 R:1 [D6,Bb5,E6,D2,D3]:1:1.10 R:1 [D6,Bb5,E6,D2,D3]:1:1.10 R:1`,`[D6,Bb5,E6,D2,D3]:1:1.10 R:1 C2:1:1.10 [C3,E3]:1:1.10 [C4,C3]:1:1.10 [C4,E4]:1:1.10 [C5,C4]:1:1.10 [C5,E5]:1:1.10 [C6,C5]:1:1.10 [C6,E6]:1:1.10 [C7,G2,G3,G6,B5]:1:1.10 [G6,B5]:1:1.10 [D3,G3,B3]:1:1.10 F#6:1:1.10 [D2,D3,E6,B5]:1:1.10 R:1 | [B3,G3,D3,D6,B5]:1:1.10 R:1 [F#3,F#2,G6,C6]:1:1.10 [G6,C6]:1:1.10 [D3,C4,F#3]:1:1.10 F#6:1:1.10 [D2,D3,E6,C6]:1:1.10 R:1 [C4,D3,F#3,D6,C6]:1:1.10 R:1 [G3,G2,G6,B5]:1:1.10 [G6,B5]:1:1.10 [D3,G3,B3]:1:1.10 F#6:1:1.10 [D2,D3,E6,B5]:1:1.10 R:1`,`[B3,G3,D3,D6,B5]:1:1.10 R:1 C2:1:1.10 [C3,E3]:1:1.10 [C4,C3]:1:1.10 [C4,E4]:1:1.10 [C5,C4]:1:1.10 [C5,E5]:1:1.10 [C6,C5]:1:1.10 [C6,E6]:1:1.10 [C7,G2,G3,G6,B5]:1:1.10 [G6,B5]:1:1.10 [D3,B3,G3]:1:1.10 F#6:1:1.10 [D2,D3,E6,B5]:1:1.10 R:1 | [B3,G3,D3,D6,B5]:1:1.10 R:1 [F#2,F#3,F#6,Bb5]:1:1.10 C#6:1:1.10 [E4,C#4,Bb3,F#3,E6]:1:1.10 [Bb5,G6]:1:1.10 [Bb2,Bb3]:1:1.10 C#6:1:1.10 [E4,F#3,C#4,Bb3,F#6,Bb5]:1:1.10 R:1 [B2,B3]:1:1.10 D6:1:1.10 [F#4,D4,B3,B6,B5]:1:1.10 D6:1:1.10 [F#4,D4,B3,F#6]:1:1.10 [B5,B6]:1:1.10`,`R:2 C2:1:1.10 [C3,E3]:1:1.10 [C4,C3]:1:1.10 [C4,E4]:1:1.10 [C5,C4]:1:1.10 [C5,E5]:1:1.10 [C6,C5]:1:1.10 [C6,E6]:1:1.10 [C7,G3,G2,G6,B5]:1:1.10 [G6,B5]:1:1.10 [G3,D3,B3]:1:1.10 F#6:1:1.10 [D2,D3,B5,E6]:1:1.10 R:1 | [B3,G3,D3,D6,B5]:1:1.10 R:1 [F#2,F#3,G6,C6]:1:1.10 [G6,C6]:1:1.10 [D3,F#3,C4]:1:1.10 F#6:1:1.10 [D2,D3,E6,C6]:1:1.10 R:1 [C4,F#3,D3,D6,C6]:1:1.10 R:1 [G2,G3,G6,B5]:1:1.10 [G6,B5]:1:1.10 [D3,G3,B3]:1:1.10 F#6:1:1.10 [D2,D3,E6,B5]:1:1.10 R:1`,`[B3,G3,D3,D6,B5]:1:1.10 R:1 [C3,C2,Eb6]:1:1.10 E6:1:1.10 [E4,C4,G3]:1:1.10 [A6,C6]:1:1.10 [A3,A2]:1:1.10 G6:1:1.10 [Bb3,Bb2,E6]:1:1.10 R:1 [B3,B2,C#6]:1:1.10 D6:1:1.10 [D4,G3,B3]:1:1.10 [G6,B5]:1:1.10 [B2,B3]:1:1.10 E6:1:1.10 | [Bb2,Bb3,D6]:1:1.10 R:1 [A2,A3,C6,D6]:1:1.10 Eb6:1:1.10 [D2,D3,E6]:1:1.10 [B6,F#6,D6]:1:1.10 [E2,E3]:1:1.10 R:1 [F#2,F#3,A6,F#6,C6]:1:1.10 R:1 [G2,G3,G6,D6,B5]:1:1.10 R:1 [D6,E6,Bb5,D2,D3]:1:1.10 R:1 [D6,E6,Bb5,D2,D3]:1:1.10 R:1`]}],Id={title:Pd,bpm:103,tracks:Fd},Ld=t({bpm:()=>230,default:()=>Bd,title:()=>Rd,tracks:()=>zd}),Rd=`Megalovania`,zd=[{instrument:`drums`,gain:.1,score:[`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | H:4:0.89 H:4:0.93 H:4:0.98 H:4:1.03`]},{instrument:`piano`,gain:.135,score:[`D4:2:1.02 D4:2:1.03 D5:4:1.03 A4:6:1.03 Ab4:2:1.03 | R:2 G4:4:1.03 F4:4:1.03 D4:2:1.03 F4:2:1.03 G4:2:1.03`,`C4:2:1.03 C4:2:1.03 D5:4:1.03 A4:6:1.03 Ab4:2:1.03 | R:2 G4:4:1.03 F4:4:1.03 D4:2:1.03 F4:2:1.03 G4:2:1.03`,`B3:2:1.03 B3:2:1.03 D5:4:1.03 A4:6:1.03 Ab4:2:1.03 | R:2 G4:4:1.03 F4:4:1.03 D4:2:1.03 F4:2:1.03 G4:2:1.03`,`Bb3:2:1.03 Bb3:2:1.03 D5:4:1.03 A4:6:1.03 Ab4:2:1.03 | R:2 G4:4:1.03 F4:4:1.03 D4:2:1.03 F4:2:1.03 G4:2:1.03`,`D4:2:1.03 D4:2:1.03 D5:4:1.03 A4:6:1.03 Ab4:2:1.03 | R:2 G4:4:1.03 F4:4:1.03 D4:2:1.03 F4:2:1.03 G4:2:1.03`,`C4:2:1.03 C4:2:1.03 D5:4:1.03 A4:6:1.03 Ab4:2:1.03 | R:2 G4:4:1.03 F4:4:1.03 D4:2:1.03 F4:2:1.03 G4:2:1.03`,`B3:2:1.03 B3:2:1.03 D5:4:1.03 A4:6:1.03 Ab4:2:1.03 | R:2 G4:4:1.03 F4:4:1.03 D4:2:1.03 F4:2:1.03 G4:2:1.03`,`Bb3:2:1.03 Bb3:2:1.03 D5:4:1.03 A4:6:1.03 Ab4:2:1.03 | R:2 G4:4:1.03 F4:4:1.03 D4:2:1.03 F4:2:1.03 G4:2:1.03`]},{instrument:`piano`,gain:.135,score:[`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`D3:4:0.99 D3:4:1.02 D3:2:1.01 D3:4:1.01 D3:2:1.01 | R:2 D3:4:1.00 D3:4:1.01 D3:2:1.01 D3:4:1.02`,`C3:4:1.00 C3:4:1.01 C3:2:1.00 C3:4:1.01 C3:2:1.00 | R:2 C3:4:1.00 C3:4:1.00 C3:2:0.99 C3:4:1.01`,`B2:4:1.01 B2:4:1.00 B2:2:1.01 B2:4:1.01 B2:2:1.02 | R:2 B2:4:1.01 B2:4:1.01 B2:2:1.01 B2:4:1.01`,`Bb2:4:1.00 Bb2:4:1.01 Bb2:2:1.00 Bb2:4:1.00 C3:2:1.01 | R:2 C3:4:1.01 C3:4:1.00 C3:2:1.01 C3:4:1.01`]}],Bd={title:Rd,bpm:230,tracks:zd},Vd=t({bpm:()=>97,default:()=>Wd,title:()=>Hd,tracks:()=>Ud}),Hd=`Stellar Fingers`,Ud=[{instrument:`piano`,gain:.135,score:`Eb5:1:1.10 Eb6:1:1.10 Eb6:1:1.10 C#5:1:1.10 C#6:1:1.10 C#6:1:1.10 Bb4:1:1.10 Bb5:1:1.10 Eb4:1:1.10 Eb5:1:1.10 Eb5:1:1.10 C#4:1:1.10 C#5:1:1.10 C#5:1:1.10 Bb3:1:1.10 Bb4:1:1.10 | Eb3:1:1.10 Eb4:1:1.10 Eb4:1:1.10 C#3:1:1.10 C#4:1:1.10 C#4:1:1.10 Bb2:1:1.10 Bb3:1:1.10 G2:1:1.10 G3:1:1.10 G3:1:1.10 F2:1:1.10 F3:1:1.10 F3:1:1.10 G2:1:1.10 G3:1:1.10([Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1 | [Eb3,Eb2,Bb3,Eb4,G3]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,Ab3,C4,F4]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,G3,Bb3,Eb4]:1:1.10 [Ab3,C4,F4]:1:1.10 [Eb3,Eb2]:1:1.10 [Bb4,F#4,D4]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1([Eb3,Eb2,G4,Bb4,Eb5]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,F5,C5,Ab4]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,Eb5,Bb4,G4]:1:1.10 [F5,C5,Ab4]:1:1.10 [Eb3,Eb2]:1:1.10 [D5,F#5,Bb5]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1 | [Eb3,G3,Eb2,Bb2,G2]:1:1.10 Bb3:1:1.10 C4:1:1.10 [D3,F#3,D2,Bb2,F#2]:2:1.10 [Ab3,E3]:1:1.10 [Bb3,F#3]:1:1.10 R:1 [Eb4,G4,Eb3,Bb3,G3]:1:1.10 Bb4:1:1.10 C5:1:1.10 [F#4,D4,Bb3,D3,F#3]:2:1.10 [Ab4,E4]:1:1.10 [Bb4,F#4]:1:1.10 R:1([G5,Eb5,Bb4,Eb4,G4]:1:1.10 Bb5:1:1.10 C6:1:1.10 [F#5,D5,Bb4,D4,F#4]:2:1.10 [Ab5,E5]:1:1.10 [Bb5,F#5]:1:1.10 R:1 [G6,Eb6,Bb5,Eb5,G5]:1:1.10 Bb6:1:1.10 C7:1:1.10 [D6,F#6,Bb5,D5,F#5]:2:1.10 [Ab6,E6]:1:1.10 [Bb6,F#6]:1:1.10 R:1 | [Eb2,Eb3,G3,Bb3,Eb4]:2:1.10 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3,F4,Ab3,C4]:2:1.10 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3,G3,Bb3,Eb4]:1:1.10 [F4,C4,Ab3]:1:1.10 [Eb2,Eb3]:1:1.10 [D4,F#4,Bb4]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1([Eb3,Eb2,G4,Bb4,Eb5]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,F5,C5,Ab4]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,G4,Bb4,Eb5]:1:1.10 [Ab4,C5,F5]:1:1.10 [Eb3,Eb2]:1:1.10 [D5,F#5,Bb5]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1 | [D2,D3,D5,C6]:1:1.10 Eb5:1:1.10 [Ab3,Bb3,D4,C5,Bb5]:1:1.10 Eb5:1:1.10 [Bb3,Bb2,D5,C6]:1:1.10 Eb5:1:1.10 [Bb3,D4,Ab3,Bb5,C5]:1:1.10 Eb5:1:1.10 [D3,D2,D5,C6]:1:1.10 Eb5:1:1.10 [Ab3,Bb3,D4,Bb5,C5]:1:1.10 Eb5:1:1.10 [Bb3,Bb2,D5,C6]:1:1.10 Eb5:1:1.10 [D4,Bb3,Ab3,Bb5,C5]:1:1.10 R:1([Eb5,F#4,B3,Eb4,F#3]:1:1.10 C#5:1:1.10 B4:1:1.10 [Bb4,F4,D4,Bb3,F3]:2:1.10 Bb5:1:1.10 Bb6:1:1.10 R:1 [G3,Bb3,Eb4,Eb3]:1:1.10 R:1 [Ab3,D4,C4,Bb2]:1:1.10 R:1 [Bb3,G3,Eb4,Eb2]:4:1.10 | [Eb3,Eb2,Eb4,Bb3,G3]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,Ab3,C4,F4]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [G3,Bb3,Eb4,Eb3,Eb2]:1:1.10 [Ab3,C4,F4]:1:1.10 [Eb3,Eb2]:1:1.10 [D4,F#4,Bb4]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1([Eb3,Eb2,Eb5,Bb4,G4]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,F5,C5,Ab4]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,Eb5,Bb4,G4]:1:1.10 [F5,C5,Ab4]:1:1.10 [Eb3,Eb2]:1:1.10 [F#5,Bb5,D5]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1 | [G3,Eb3,Eb2,Bb2,G2]:1:1.10 Bb3:1:1.10 C4:1:1.10 [D3,F#3,D2,Bb2,F#2]:2:1.10 [Ab3,E3]:1:1.10 [Bb3,F#3]:1:1.10 R:1 [Eb4,G4,Bb3,Eb3,G3]:1:1.10 Bb4:1:1.10 C5:1:1.10 [F#4,D4,Bb3,D3,F#3]:2:1.10 [Ab4,E4]:1:1.10 [Bb4,F#4]:1:1.10 R:1([G5,Eb5,Eb4,Bb4,G4]:1:1.10 Bb5:1:1.10 C6:1:1.10 [D5,F#5,D4,Bb4,F#4]:2:1.10 [Ab5,E5]:1:1.10 [Bb5,F#5]:1:1.10 R:1 [G6,Eb6,Eb5,Bb5,G5]:1:1.10 Bb6:1:1.10 C7:1:1.10 [D6,F#6,D5,Bb5,F#5]:2:1.10 [Ab6,E6]:1:1.10 [Bb6,F#6]:1:1.10 R:1 | [Eb2,Eb3,G3,Bb3,Eb4]:2:1.10 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3,Ab3,C4,F4]:2:1.10 [Eb2,Eb3]:1:1.10 R:1 [G3,Bb3,Eb4,Eb2,Eb3]:1:1.10 [Ab3,C4,F4]:1:1.10 [Eb2,Eb3]:1:1.10 [D4,F#4,Bb4]:1:1.10 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1([Eb2,Eb3,Eb5,Bb4,G4]:2:1.10 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3,Ab4,C5,F5]:2:1.10 [Eb2,Eb3]:1:1.10 R:1 [G4,Bb4,Eb5,Eb2,Eb3]:1:1.10 [Ab4,C5,F5]:1:1.10 [Eb2,Eb3]:1:1.10 [Bb5,F#5,D5]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1 | [D3,D2,D5,C6]:1:1.10 Eb5:1:1.10 [Ab3,Bb3,D4,C5,Bb5]:1:1.10 Eb5:1:1.10 [Bb3,Bb2,D5,C6]:1:1.10 Eb5:1:1.10 [D4,Bb3,Ab3,Bb5,C5]:1:1.10 Eb5:1:1.10 [C6,D5,D3,D2]:1:1.10 Eb5:1:1.10 [Bb5,C5,Bb3,Ab3,D4]:1:1.10 Eb5:1:1.10 [D5,C6,Bb3,Bb2]:1:1.10 Eb5:1:1.10 [D4,Bb3,Ab3,C5,Bb5]:1:1.10 R:1([Eb5,F#4,B3,F#3,Eb4]:1:1.10 C#5:1:1.10 B4:1:1.10 [F3,Bb3,D4,Bb4,F4]:1:1.10 R:1 Bb5:1:1.10 Bb6:1:1.10 R:1 [Eb3,G3,Bb3,Eb4]:1:1.10 R:1 Bb2:1:1.10 R:1 Eb2:1:1.10 R:1 [Bb2,Ab3]:1:1.10 R:1 | [A2,G3,B4,G4]:1:1.10 C#5:1:1.10 R:1 [C#4,A3,G3,G4,A4]:1:1.10 R:2 [Bb2,Ab3]:1:1.10 R:1 [A2,G3,B4,G4]:1:1.10 C#5:1:1.10 R:1 [G3,A3,C#4,G4,A4]:2:1.10 R:1 Bb2:2:1.10([D2,B2,F#4,D5]:1:1.10 [F#4,D5]:1:1.10 [F#3,A3,D4]:1:1.10 [C#5,F#4]:1:1.10 [A3,A2]:1:1.10 R:1 [B4,F#4,D4,A3,F#3]:1:1.10 D2:1:1.10 [A2,F#3,A4,F#4]:2:1.10 [F#3,A3,D4]:1:1.10 R:1 [A3,F#3,D4]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1 | [A5,E5,E2,E3]:1:1.10 [C#5,F#5]:1:1.10 [E5,A5,G3,A3,C#4]:1:1.10 [C#5,F#5]:1:1.10 [A2,A3]:1:1.10 [E5,A5]:1:1.10 [C#5,F#5,G3,A3,C#4]:1:1.10 R:1 [A6,E6,E2,E3]:1:1.10 [F#6,C#6]:1:1.10 [E6,A6,C#4,G3,A3]:1:1.10 [C#6,F#6]:1:1.10 [A2,A3]:1:1.10 [E6,A6]:1:1.10 [C#6,F#6,G3,A3,C#4]:1:1.10 R:1([D6,D2,D3]:1:1.10 E6:1:1.10 [F#6,F#3,A3,D4]:1:1.10 D6:1:1.10 [E6,A3,A2]:1:1.10 F#6:1:1.10 [D6,D4,A3,F#3]:1:1.10 E6:1:1.10 [F#6,D3,D2]:1:1.10 A6:1:1.10 [F#3,A3,D4]:1:1.10 A6:1:1.10 [F#3,A3,D4]:1:1.10 R:1 [Bb2,Ab3]:1:1.10 R:1 | [A2,G3,B4,G4]:1:1.10 C#5:1:1.10 R:1 [G3,A3,C#4,G4,A4]:1:1.10 R:2 [Bb2,Ab3]:1:1.10 R:1 [A2,G3,G4,B4]:1:1.10 C#5:1:1.10 R:1 [G3,A3,C#4,G4,A4]:2:1.10 R:1 Bb2:2:1.10([D2,B2,F#4,D5]:1:1.10 [F#4,D5]:1:1.10 [F#3,A3,D4]:1:1.10 [F#4,C#5]:1:1.10 [A3,A2]:1:1.10 R:1 [F#3,A3,D4,F#4,B4]:1:1.10 D2:1:1.10 [A2,F#3,A4,F#4]:2:1.10 [F#3,A3,D4]:1:1.10 R:1 [F#3,A3,D4]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1 | [E2,E3,E5,A5]:1:1.10 [C#5,F#5]:1:1.10 [G3,A3,C#4,A5,E5]:1:1.10 [F#5,C#5]:1:1.10 [A3,A2]:1:1.10 [E5,A5]:1:1.10 [A3,C#4,G3,C#5,F#5]:1:1.10 R:1 [E3,E2,E6,A6]:1:1.10 [F#6,C#6]:1:1.10 [G3,A3,C#4,A6,E6]:1:1.10 [F#6,C#6]:1:1.10 [A3,A2]:1:1.10 [A6,E6]:1:1.10 [A3,C#4,G3,F#6,C#6]:1:1.10 R:1([D3,D2,D6]:1:1.10 R:1 E5:1:1.10 F#5:1:1.10 [G5,E3,G3,A3]:1:1.10 A5:1:1.10 B5:1:1.10 C#6:1:1.10 [D6,D2,D3]:1:1.10 R:1 [F#3,A3,D4]:1:1.10 R:1 [F#3,A3,D4]:1:1.10 R:1 [Bb2,Ab3]:1:1.10 R:1 | [A2,G3,B4,G4]:1:1.10 C#5:1:1.10 R:1 [C#4,A3,G3,G4,A4]:1:1.10 R:2 [Bb2,Ab3]:1:1.10 R:1 [A2,G3,G4,B4]:1:1.10 C#5:1:1.10 R:1 [G3,A3,C#4,G4,A4]:2:1.10 R:1 Bb2:2:1.10([B2,D2,F#4,D5]:1:1.10 [F#4,D5]:1:1.10 [F#3,A3,D4]:1:1.10 [C#5,F#4]:1:1.10 [A2,A3]:1:1.10 R:1 [D4,A3,F#3,B4,F#4]:1:1.10 D2:1:1.10 [A2,F#3,A4,F#4]:2:1.10 [F#3,A3,D4]:1:1.10 R:1 [F#3,A3,D4]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1 | [E3,E2,E5,A5]:1:1.10 [F#5,C#5]:1:1.10 [G3,A3,C#4,A5,E5]:1:1.10 [F#5,C#5]:1:1.10 [A3,A2]:1:1.10 [A5,E5]:1:1.10 [C#4,A3,G3,F#5,C#5]:1:1.10 R:1 [E2,E3,E6,A6]:1:1.10 [C#6,F#6]:1:1.10 [G3,A3,C#4,E6,A6]:1:1.10 [C#6,F#6]:1:1.10 [A3,A2]:1:1.10 [E6,A6]:1:1.10 [C#4,A3,G3,C#6,F#6]:1:1.10 R:1([D3,D2,D6]:1:1.10 E6:1:1.10 [A3,F#3,D4,F#6]:1:1.10 D6:1:1.10 [A3,A2,E6]:1:1.10 F#6:1:1.10 [F#3,A3,D4,D6]:1:1.10 E6:1:1.10 [D3,D2,F#6]:1:1.10 A6:1:1.10 [F#3,A3,D4]:1:1.10 A6:1:1.10 [F#3,A3,D4]:1:1.10 R:1 [Bb2,Ab3]:1:1.10 R:1 | [A2,G3,B4,G4]:1:1.10 C#5:1:1.10 R:1 [C#4,A3,G3,G4,A4]:1:1.10 R:2 [Bb2,Ab3]:1:1.10 R:1 [A2,G3,G4,B4]:1:1.10 C#5:1:1.10 R:1 [G3,A3,C#4,G4,A4]:2:1.10 R:1 Bb2:2:1.10([B2,D2,F#4,D5]:1:1.10 D5:1:1.10 [F#3,A3,D4]:1:1.10 [C#5,F#4]:1:1.10 [A3,A2]:1:1.10 R:1 [A3,D4,F#3,B4,F#4]:1:1.10 D2:1:1.10 [A2,F#3,F#4,A4]:2:1.10 [F#3,A3,D4]:1:1.10 R:1 [F#3,A3,D4]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1 | [E2,E3,E5,A5]:1:1.10 [C#5,F#5]:1:1.10 [G3,A3,C#4,E5,A5]:1:1.10 [C#5,F#5]:1:1.10 [A3,A2]:1:1.10 [E5,A5]:1:1.10 [C#4,A3,G3,C#5,F#5]:1:1.10 R:1 [E3,E2,E6,A6]:1:1.10 [C#6,F#6]:1:1.10 [G3,A3,C#4,E6,A6]:1:1.10 [C#6,F#6]:1:1.10 [A3,A2]:1:1.10 [E6,A6]:1:1.10 [C#4,A3,G3,C#6,F#6]:1:1.10 R:1([D3,D2,D6]:1:1.10 R:1 [F#3,A3,D4,B5]:1:1.10 A5:1:1.10 [A3,A2]:1:1.10 F#5:1:1.10 [C#4,A3,G3,E5]:1:1.10 R:1 [D3,D2,D5]:2:1.10 [F#3,A3,D4]:1:1.10 C#2:1:1.10 C#3:1:1.10 D2:1:1.10 D3:1:1.10 Eb2:1:1.10 | [Eb2,Eb3,G3,Bb3,Eb4]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,F4,C4,Ab3]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,G3,Bb3,Eb4]:1:1.10 [F4,C4,Ab3]:1:1.10 [Eb3,Eb2]:1:1.10 [D4,F#4,Bb4]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1([Eb3,Eb2,G4,Bb4,Eb5]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,F5,C5,Ab4]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,G4,Bb4,Eb5]:1:1.10 [Ab4,F5,C5]:1:1.10 [Eb3,Eb2]:1:1.10 [D5,F#5,Bb5]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1 | [Eb3,G3,Eb2,G2,Bb2]:1:1.10 Bb3:1:1.10 C4:1:1.10 [D3,F#3,Bb2,F#2,D2]:2:1.10 [Ab3,E3]:1:1.10 [Bb3,F#3]:1:1.10 R:1 [G4,Eb4,Eb3,G3,Bb3]:1:1.10 Bb4:1:1.10 C5:1:1.10 [F#4,D4,D3,F#3,Bb3]:2:1.10 [E4,Ab4]:1:1.10 [F#4,Bb4]:1:1.10 R:1([G5,Eb5,Eb4,G4,Bb4]:1:1.10 Bb5:1:1.10 C6:1:1.10 [F#5,D5,D4,F#4,Bb4]:2:1.10 [E5,Ab5]:1:1.10 [F#5,Bb5]:1:1.10 R:1 [G6,Eb6,Eb5,G5,Bb5]:1:1.10 Bb6:1:1.10 C7:1:1.10 [F#6,D6,D5,F#5,Bb5]:2:1.10 [E6,Ab6]:1:1.10 [F#6,Bb6]:1:1.10 R:1 | [Eb2,Eb3,G3,Bb3,Eb4]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,F4,C4,Ab3]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2,G3,Bb3,Eb4]:1:1.10 [Ab3,C4,F4]:1:1.10 [Eb3,Eb2]:1:1.10 [D4,F#4,Bb4]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1([Eb3,Eb2,G4,Bb4,Eb5]:2:1.10 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3,Ab4,C5,F5]:2:1.10 [Eb2,Eb3]:1:1.10 R:1 [G4,Bb4,Eb5,Eb2,Eb3]:1:1.10 [Ab4,C5,F5]:1:1.10 [Eb2,Eb3]:1:1.10 [D5,F#5,Bb5]:1:1.10 [Eb2,Eb3]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1 | [D3,D2,D5,C6]:1:1.10 Eb5:1:1.10 [Ab3,D4,Bb3,C5,Bb5]:1:1.10 Eb5:1:1.10 [Bb3,Bb2,D5,C6]:1:1.10 Eb5:1:1.10 [D4,Bb3,Ab3,C5,Bb5]:1:1.10 Eb5:1:1.10 [D2,D3,C6,D5]:1:1.10 Eb5:1:1.10 [Ab3,Bb3,D4,Bb5,C5]:1:1.10 Eb5:1:1.10 [Bb2,Bb3,C6,D5]:1:1.10 Eb5:1:1.10 [Ab3,Bb3,D4,Bb5,C5]:1:1.10 R:1([F#4,Eb5,B3,Eb4,F#3]:1:1.10 C#5:1:1.10 B4:1:1.10 [Bb4,F4,D4,Bb3,F3]:2:1.10 Bb5:1:1.10 Bb6:1:1.10 R:1 [Eb3,G3,Bb3,Eb4]:1:1.10 R:1 [Bb2,Bb3,D4,F4]:1:1.10 R:1 [Eb2,Eb4,G4,Bb4]:4:1.10 | [Bb3,Eb4,Eb3,C#3,Bb2,G3]:1:1.10 [F4,C4]:1:1.10 R:2 [Eb5,Bb4,Bb3,C#4,Eb4,G4]:1:1.10 [F5,C5]:1:1.10 R:2 [Eb6,Bb5,Bb4,C#5,Eb5,G5]:1:1.10 [F6,C6]:1:1.10 R:1 [G6,C7]:5:1.10([Ab2,Ab3,Eb5,Ab5]:1:1.10 [Bb5,F5]:1:1.10 [Ab3,C4,Eb3,Ab5,Eb5]:1:1.10 [Bb5,F5]:1:1.10 [Eb3,Eb2,Ab5,D5]:1:1.10 [F5,C#5]:1:1.10 [Eb3,Ab3,C4]:1:1.10 G5:1:1.10 [Ab2,Ab3,Eb5,C5]:2:1.10 [Eb3,Ab3,C4]:1:1.10 R:1 [Eb2,Eb3]:1:1.10 R:1 [Eb3,Ab3,C4]:1:1.10 R:1 | [Bb3,Bb2,F4,C5]:1:1.10 [Bb4,G4]:1:1.10 [C#4,G3,Eb3,F4,C5]:1:1.10 [G4,Bb4]:1:1.10 [Eb3,Eb2,F4,C5]:1:1.10 [G4,Bb4]:1:1.10 [Eb3,G3,C#4,F4,C5]:1:1.10 [G4,Bb4]:1:1.10 [Bb2,Bb3,F4,C5]:1:1.10 [G4,Bb4]:1:1.10 [C#4,G3,Eb3]:1:1.10 [F4,C4]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,G3,C#4]:1:1.10 R:1([Ab2,C4,Ab4,Ab3]:1:1.10 F4:1:1.10 Eb4:1:1.10 [B3,G4,G2,G3]:1:1.10 E4:1:1.10 D4:1:1.10 [Bb3,F#4,F#2,F#3]:1:1.10 Eb4:1:1.10 C#4:1:1.10 [A3,F4,F2,F3]:1:1.10 D4:1:1.10 C4:1:1.10 [B3,E4,Ab3,E3,E2]:4:1.10 | [Eb4,Bb3,G3,Eb3,C#3,Bb2]:1:1.10 [F4,C4]:1:1.10 R:2 [Eb5,Bb4,G4,Eb4,C#4,Bb3]:1:1.10 [F5,C5]:1:1.10 R:2 [Eb6,Bb5,G5,Eb5,C#5,Bb4]:1:1.10 [F6,C6]:1:1.10 R:1 [G6,C7]:5:1.10([Ab2,Ab3,Ab5,Eb5]:1:1.10 [F5,Bb5]:1:1.10 [Eb3,Ab3,C4,Eb5,Ab5]:1:1.10 [F5,Bb5]:1:1.10 [Eb3,Eb2,D5,Ab5]:1:1.10 [F5,C#5]:1:1.10 [C4,Ab3,Eb3]:1:1.10 G5:1:1.10 [Ab2,Ab3,C5,Eb5]:2:1.10 [B3,D3,Ab3]:1:1.10 R:1 [C4,Ab3,Eb3]:1:1.10 R:3 | [E3,D3,B2,Ab2,E2]:1:1.10 E4:1:1.10 R:2 [E3,Ab3,B3,D4,E4]:1:1.10 E5:1:1.10 R:2 [E4,Ab4,B4,D5,E5]:1:1.10 E6:1:1.10 R:1 Ab6:1:1.10 B6:4:1.10([C7,Eb6,Eb3,Eb2]:1:1.10 Ab6:1:1.10 [Bb6,E2,E3]:1:1.10 [C7,D6]:1:1.10 [F2,F3]:1:1.10 G6:1:1.10 [Bb6,C#6,G2,G3]:1:1.10 R:1 [Ab2,Ab3,C6,Eb6,Ab6]:2:1.10 [Ab3,C4,Eb3]:1:1.10 R:1 [Ab3,C4,Eb3]:1:1.10 R:1 [D3,D2]:1:1.10 R:1 | [Eb4,Bb3,Bb2,C#3,Eb3,G3]:1:1.10 [F4,C4]:1:1.10 R:2 [Eb5,Bb4,Bb3,C#4,Eb4,G4]:1:1.10 [F5,C5]:1:1.10 R:2 [Eb6,Bb5,Bb4,C#5,Eb5,G5]:1:1.10 [F6,C6]:1:1.10 R:1 [G6,C7]:5:1.10([Ab2,Ab3,Ab5,Eb5]:1:1.10 [Bb5,F5]:1:1.10 [C4,Ab3,Eb3,Ab5,Eb5]:1:1.10 [Bb5,F5]:1:1.10 [Eb3,Eb2,Ab5,D5]:1:1.10 [F5,C#5]:1:1.10 [Eb3,Ab3,C4]:1:1.10 G5:1:1.10 [Ab3,Ab2,Eb5,C5]:2:1.10 [C4,Ab3,Eb3]:1:1.10 R:1 [Eb3,Eb2]:1:1.10 R:1 [Eb3,Ab3,C4]:1:1.10 R:1 | [F4,C5,Bb2,Bb3]:1:1.10 [G4,Bb4]:1:1.10 [F4,C5,C#4,G3,Eb3]:1:1.10 [G4,Bb4]:1:1.10 [F4,C5,Eb3,Eb2]:1:1.10 [G4,Bb4]:1:1.10 [F4,C5,Eb3,G3,C#4]:1:1.10 [G4,Bb4]:1:1.10 [F4,C5,Bb2,Bb3]:1:1.10 [G4,Bb4]:1:1.10 [C#4,G3,Eb3]:1:1.10 [C4,F4]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,G3,C#4]:1:1.10 R:1([Ab2,Ab3,C4,Ab4]:1:1.10 F4:1:1.10 Eb4:1:1.10 [G2,G3,G4,B3]:1:1.10 E4:1:1.10 D4:1:1.10 [F#2,F#3,F#4,Bb3]:1:1.10 Eb4:1:1.10 C#4:1:1.10 [F2,F3,F4,A3]:1:1.10 D4:1:1.10 C4:1:1.10 [Ab3,E4,B3,E2,E3]:4:1.10 | [Eb4,Bb3,G3,Eb3,C#3,Bb2]:1:1.10 [F4,C4]:1:1.10 R:2 [Eb5,Bb4,G4,Eb4,C#4,Bb3]:1:1.10 [F5,C5]:1:1.10 R:2 [Eb6,Bb5,Bb4,C#5,Eb5,G5]:1:1.10 [F6,C6]:1:1.10 R:1 [G6,C7]:5:1.10([Ab5,Eb5,Ab2,Ab3]:1:1.10 [F5,Bb5]:1:1.10 [Eb5,Ab5,Ab3,C4,Eb3]:1:1.10 [F5,Bb5]:1:1.10 [D5,Ab5,Eb3,Eb2]:1:1.10 [F5,C#5]:1:1.10 [Eb3,Ab3,C4]:1:1.10 G5:1:1.10 [Ab2,Ab3,C5,Eb5]:2:1.10 [B3,Ab3,D3]:1:1.10 R:1 [C4,Eb3,Ab3]:1:1.10 R:3 | [E2,Ab2,B2,D3,E3]:1:1.10 E4:1:1.10 R:2 [E3,Ab3,B3,E4,D4]:1:1.10 E5:1:1.10 R:2 [E4,Ab4,B4,E5,D5]:1:1.10 E6:1:1.10 R:1 Ab6:1:1.10 B6:4:1.10([Eb2,Eb3,Eb6,C7]:1:1.10 Ab6:1:1.10 [E2,E3,Bb6]:1:1.10 [D6,C7]:1:1.10 [F2,F3]:1:1.10 G6:1:1.10 [G2,G3,C#6,Bb6]:1:1.10 R:1 [Ab2,Ab3,Ab6,C6,Eb6]:2:1.10 [Eb3,Eb2]:1:1.10 R:1 [Ab3,Ab2,Eb6,C6,Ab6]:1:1.10 R:3 | [B4,Eb5,B3,F#4]:1:1.10 [C#5,Bb4]:1:1.10 [Eb5,B4]:1:1.10 [B4,Ab4,F4,Ab3]:4:1.10 R:1 [B4,F#4,E4,F#3]:1:1.10 Bb4:1:1.10 R:1 [B4,Eb4,B3,F#4]:5:1.10([E5,B4,G4,B3]:1:1.10 [E5,B4]:1:1.10 R:1 [E5,B4]:1:1.10 R:1 F#5:1:1.10 [E5,B4]:1:1.10 R:1 [B4,Eb5,F#4,Eb4,B3]:3:1.10 B5:1:1.10 B6:1:1.10 R:3 | [Eb5,B4,B3,F#4]:1:1.10 [Bb4,C#5]:1:1.10 [B4,Eb5]:1:1.10 [Ab3,F4,Ab4,B4]:4:1.10 R:1 [F#4,B4,F#3,E4]:1:1.10 Bb4:1:1.10 R:1 [B3,Eb4,F#4,B4]:5:1.10([F3,F4,C#5,C#4,Eb4]:1:1.10 B4:1:1.10 Ab4:1:1.10 [C#5,F4]:1:1.10 R:1 B4:1:1.10 Ab4:1:1.10 R:1 [Ab4,F#3,F#2]:1:1.10 Bb4:1:1.10 F#4:1:1.10 C#4:1:1.10 Eb4:1:1.10 B3:1:1.10 R:2 | [Eb5,B4,B3,F#4]:1:1.10 [Bb4,C#5]:1:1.10 [B4,Eb5]:1:1.10 [Ab3,F4,Ab4,B4]:4:1.10 R:1 [F#4,B4,F#3,E4]:1:1.10 Bb4:1:1.10 R:1 [B3,Eb4,F#4,B4]:5:1.10`.split(`(`)}],Wd={title:Hd,bpm:97,tracks:Ud},Gd=t({bpm:()=>120,default:()=>Jd,title:()=>Kd,tracks:()=>qd}),Kd=`Time after time`,qd=[{instrument:`harp`,gain:.09,score:[`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | D4:4:0.96 B3:2:0.95 C4:4:0.95 C4:6:0.94`,`D4:4:0.95 B3:2:0.94 C4:4:0.95 C4:6:0.94 | D4:6:0.95 C4:4:0.95 C4:6:0.95`,`D4:2:0.95 E4:4:0.96 E4:6:0.96 R:4 | D4:6:0.96 C4:4:0.95 E4:6:0.95`,`D4:6:0.94 C4:4:0.95 C4:6:0.94 | D4:6:0.94 C4:4:0.95 C4:6:0.94`,`D4:2:0.95 E4:4:0.95 E4:6:0.95 R:4 | C4:6:0.96 D4:6:0.96 R:4`,`B3:6:0.95 C4:6:0.96 R:4 | R:2 C4:2:0.95 B3:4:0.95 C4:4:0.95 B3:2:0.95 G3:2:0.95`,`R:16 | C4:6:0.96 D4:6:0.95 B3:2:0.97 B3:2:0.98`,`R:2 C4:2:0.95 C4:6:0.96 R:6 | R:4 C4:4:0.95 C4:4:0.95 B3:4:0.96`,`D4:4:0.96 B3:2:0.95 C4:4:0.95 C4:6:0.94 | D4:4:0.95 B3:2:0.94 C4:4:0.95 C4:6:0.94`,`D4:6:0.95 C4:4:0.95 C4:6:0.95 | D4:2:0.95 E4:4:0.96 E4:6:0.96 R:4`,`D4:6:0.96 C4:4:0.95 E4:6:0.95 | D4:6:0.94 C4:4:0.95 C4:6:0.94`,`D4:6:0.94 C4:4:0.95 C4:6:0.94 | D4:2:0.95 E4:4:0.95 E4:6:0.95 R:4`]},{instrument:`harp`,gain:.09,score:[`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | C4:6:0.96 D4:6:0.96 R:4`,`B3:6:0.95 C4:6:0.96 R:4 | R:2 C4:2:0.95 B3:4:0.95 C4:4:0.95 B3:2:0.95 G3:2:0.95`,`R:16 | C4:6:0.96 D4:6:0.95 B3:2:0.95 B3:2:0.95`,`R:2 C4:2:0.95 C4:6:0.96 R:6 | R:4 C4:4:0.95 C4:4:0.95 B3:4:0.96`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`]},{instrument:`harp`,gain:.09,score:[`R:16 | C2:2:0.97 F3:2:0.95 G3:2:0.95 A3:4:0.94 G3:2:0.94 A3:2:0.95 F3:2:0.95`,`C2:2:0.99 G3:2:0.94 A3:2:0.95 B3:4:0.96 A3:2:0.96 B3:2:0.95 G3:2:0.95 | C2:2:0.97 A3:2:0.96 G3:2:0.95 A3:4:0.96 B3:2:0.95 A3:2:0.95 G3:2:0.95`,`C2:2:1.00 A3:2:0.96 G3:2:0.96 G3:1:0.95 A3:5:0.96 G3:4:0.96 | C2:2:0.97 F3:2:0.95 G3:2:0.95 A3:4:0.94 G3:2:0.94 A3:2:0.95 F3:2:0.95`,`C2:2:0.99 G3:2:0.94 A3:2:0.95 B3:4:0.96 A3:2:0.96 B3:2:0.95 G3:2:0.95 | C2:2:0.97 A3:2:0.96 G3:2:0.95 A3:4:0.96 B3:2:0.95 A3:2:0.95 G3:2:0.95`,`C2:2:1.00 A3:2:0.96 G3:2:0.96 G3:1:0.95 A3:5:0.96 G3:4:0.96 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:2 F3:2:0.95 A3:2:0.95 [G3,B3]:4:0.93 A3:2:0.96 G3:4:0.95`,`R:2 E3:2:0.96 G3:2:0.95 [A3,F3]:4:0.94 G3:2:0.95 F3:4:0.95 | A3:8:0.96 G3:6:0.96 E3:2:0.96`,`R:2 G3:2:0.95 A3:2:0.95 B3:4:0.95 A3:2:0.96 G3:2:0.95 E3:2:0.96 | R:2 F3:2:0.95 A3:2:0.94 [B3,G3]:4:0.94 A3:2:0.95 G3:4:0.95`,`R:2 E3:2:0.96 G3:2:0.96 [A3,F3]:4:0.94 G3:2:0.95 F3:4:0.94 | R:4 [A3,F3]:4:0.94 [A3,F3]:8:0.94`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`,`R:16 | R:16`]},{instrument:`harp`,gain:.09,score:[`R:14 F2:1:0.97 [A2,C3]:1:0.95 | [F3,C3,A3]:2:0.93 [A3,F3,C3]:1:0.93 [F3,A3,C3]:1:0.93 [F3,C3,A3]:2:0.94 [F3,A3,C3]:8:0.93 R:2`,`[G3,B3,D3]:2:0.93 [B3,G3,D3]:1:0.93 [B3,G3,D3]:1:0.94 [B3,G3,D3]:2:0.93 [B3,G3,D3]:8:0.93 R:2 | [E3,G3,B2]:2:0.93 [G3,E3,B2]:1:0.92 [G3,E3,B2]:1:0.93 [E3,G3,B2]:2:0.94 [G3,E3,B2]:8:0.93 R:2`,`[F3,A3,C3]:2:0.93 [A3,F3,C3]:1:0.93 [F3,C3,A3]:1:0.93 [A3,F3,C3]:2:0.92 [F3,C3,A3]:2:0.94 [C4,A3,F3]:4:0.93 R:2 F2:1:1.00 [A2,C3]:1:0.95 | [F3,C3,A3]:2:0.93 [A3,F3,C3]:1:0.93 [F3,A3,C3]:1:0.93 [F3,C3,A3]:2:0.94 [F3,A3,C3]:8:0.93 R:2`,`[G3,B3,D3]:2:0.93 [B3,G3,D3]:1:0.93 [B3,G3,D3]:1:0.94 [B3,G3,D3]:2:0.93 [B3,G3,D3]:8:0.93 R:2 | [E3,G3,B2]:2:0.93 [G3,E3,B2]:1:0.92 [G3,E3,B2]:1:0.93 [E3,G3,B2]:2:0.94 [G3,E3,B2]:8:0.93 R:2`,`[F3,A3,C3]:2:0.93 [A3,F3,C3]:1:0.93 [F3,C3,A3]:1:0.93 [A3,F3,C3]:2:0.92 [F3,C3,A3]:2:0.94 [C4,A3,F3]:4:0.93 R:2 F2:1:1.00 [A2,C3]:1:0.95 | [F3,A3]:4:0.95 R:2 [G3,E3]:8:0.94 R:2`,`[A3,F3]:6:0.92 [E3,G3]:8:0.94 R:2 | [F3,A3]:6:0.94 [G3,E3]:8:0.94 [E3,G3]:2:0.94`,`[F3,A3]:6:0.94 [G3,C4]:8:0.94 [E3,G3]:2:0.94 | [A3,F3]:6:0.95 [G3,E3]:8:0.94 R:2`,`[A3,F3]:6:0.92 [E3,G3]:8:0.94 R:2 | [F3,A3]:6:0.94 [G3,E3]:8:0.94 [E3,G3]:2:0.94`,`[F3,A3]:6:0.94 [G3,C4]:8:0.94 [E3,G3]:2:0.94 | [F3,C3,A3]:8:0.93 [G3,D3,B2]:8:0.94`,`[E3,G3,B2]:8:0.94 [A3,F3,C3]:8:0.94 | [F3,A3,C3]:8:0.93 [G3,D3,B2]:8:0.94`,`[E3,G3,B2]:2:0.93 [G3,B2,E3]:1:0.90 [E3,B2,G3]:1:0.93 [G3,E3,B2]:2:0.93 [G3,E3,B2]:2:0.93 [G3,E3,B2]:2:0.93 [G3,E3,B2]:2:0.93 [G3,E3,B2]:2:0.92 G2:1:0.95 [B2,E3]:1:0.94 | [G3,A3,F3,C3]:6:0.94 R:2 [D3,G3,B2]:8:0.94`,`[G3,E3,B2]:8:0.94 [A3,F3,C3]:8:0.94 | [A3,F3,C3]:2:0.93 [F3,C3,A3]:2:0.93 [A3,F3,C3]:2:0.93 [A3,F3,C3]:2:0.93 [A3,F3,C3]:2:0.93 [F3,A3,C3]:2:0.93 [F3,A3,C3]:2:0.93 [A3,F3,C3]:2:0.93`,`[A3,F3]:6:0.95 [G3,E3]:8:0.94 R:2 | [A3,F3]:6:0.92 [E3,G3]:8:0.94 R:2`,`[F3,A3]:6:0.94 [G3,E3]:8:0.94 [E3,G3]:2:0.94 | [F3,A3]:6:0.94 [G3,C4]:8:0.94 [E3,G3]:2:0.94`,`[A3,F3]:6:0.95 [G3,E3]:8:0.94 R:2 | [A3,F3]:6:0.92 [E3,G3]:8:0.94 R:2`,`[F3,A3]:6:0.94 [G3,E3]:8:0.94 [E3,G3]:2:0.94 | [F3,A3]:6:0.94 [G3,C4]:8:0.94 [E3,G3]:2:0.94`]},{instrument:`strings`,gain:.065,score:[`R:16 | [C4,A3,F3]:16:0.93`,`[G3,B3,D4]:16:0.94 | [B3,E3,G3]:16:0.94`,`[C4,F3,A3]:16:0.94 | [C4,A3,F3]:16:0.93`,`[G3,B3,D4]:16:0.94 | [B3,E3,G3]:16:0.94`,`[C4,F3,A3]:16:0.94 | [A3,F3,D3]:8:0.94 [G3,E3,C3]:8:0.94`,`[F3,A3,D3]:8:0.93 [G3,E3,C3]:8:0.93 | [A3,F3,D3]:8:0.92 [E3,G3,C3]:8:0.93`,`[A3,F3,D3]:8:0.92 [E3,G3,C3]:8:0.93 | [A3,F3,D3]:8:0.92 [G3,E3,C3]:8:0.93`,`[F3,A3,D3]:8:0.93 [G3,E3,C3]:8:0.93 | [A3,F3,D3]:8:0.94 [G3,E3,C3]:8:0.93`,`[A3,F3,D3]:8:0.94 [E3,G3,C3]:8:0.94 | [A3,F3,C4]:8:0.93 [D4,B3,G3]:8:0.94`,`[G3,E3,B3]:8:0.94 [C4,A3,F3]:8:0.94 | [C4,A3,F3]:8:0.94 [B3,D4,G3]:8:0.94`,`[E3,B3,G3]:16:0.94 | [A3,F3,C4]:8:0.94 [D4,B3,G3]:8:0.94`,`[B3,G3,E3]:8:0.95 [C4,A3,F3]:8:0.94 | [C4,F3,A3]:16:0.94`,`[A3,F3,D3]:8:0.94 [G3,E3,C3]:8:0.94 | [F3,A3,D3]:8:0.93 [G3,E3,C3]:8:0.93`,`[A3,F3,D3]:8:0.92 [E3,G3,C3]:8:0.93 | [A3,F3,D3]:8:0.92 [E3,G3,C3]:8:0.93`,`[A3,F3,D3]:8:0.92 [G3,E3,C3]:8:0.93 | [F3,A3,D3]:8:0.93 [G3,E3,C3]:8:0.93`,`[A3,F3,D3]:8:0.94 [G3,E3,C3]:8:0.93 | [A3,F3,D3]:8:0.94 [E3,G3,C3]:8:0.94`]},{instrument:`chipBass`,gain:.12,score:[`R:16 | F2:16:0.97`,`G2:16:0.95 | E2:16:0.97`,`F2:16:0.97 | F2:16:0.97`,`G2:16:0.95 | E2:16:0.97`,`F2:16:0.97 | C2:14:1.00 C2:2:0.98`,`C2:16:1.00 | C2:14:0.99 C2:2:0.98`,`C2:16:1.00 | C2:14:0.98 C2:2:0.97`,`C2:16:0.98 | C2:14:0.99 C2:2:0.99`,`C2:12:0.98 E2:4:0.96 | F2:4:1.00 G2:8:0.99 R:4`,`E2:6:0.97 F2:8:0.98 R:2 | F2:6:1.00 G2:8:0.95 R:2`,`E2:16:0.96 | F2:6:0.99 G2:8:0.95 R:2`,`E2:6:0.95 F2:8:0.98 F2:2:0.98 | F2:8:0.98 G2:8:0.95`,`C2:14:1.00 C2:2:0.98 | C2:16:1.00`,`C2:14:0.99 C2:2:0.98 | C2:16:1.00`,`C2:14:0.98 C2:2:0.97 | C2:16:0.98`,`C2:14:0.99 C2:2:0.99 | C2:12:0.98 E2:4:0.96`]},{instrument:`drums`,gain:.1,score:[`R:16 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`,`H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99 | H:2:0.98 H:2:0.98 H:2:1.00 H:2:1.01 H:2:1.00 H:2:1.00 H:2:1.00 H:2:0.99`]},{instrument:`drums`,gain:.1,score:[`R:16 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`,`R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98 | R:4 H:4:0.97 H:2:0.95 H:2:0.97 H:4:0.98`]},{instrument:`drums`,gain:.1,score:[`R:16 | [K,O]:4:1.00 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`[O,K]:2:1.00 O:2:1.00 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | K:4:1.03 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`[K,O]:4:1.02 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | [K,O]:4:1.01 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`[O,K]:2:1.00 O:2:0.98 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | K:4:1.03 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`K:4:1.03 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | [K,O]:4:1.00 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`[O,K]:2:1.00 O:2:1.00 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | K:4:1.03 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`[K,O]:4:1.02 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | [K,O]:4:1.01 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`[O,K]:2:1.00 O:2:0.98 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | K:4:1.03 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`K:4:1.03 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | [K,O]:4:1.00 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`[O,K]:2:1.00 O:2:1.00 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | K:4:1.03 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`[K,O]:4:1.02 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | [K,O]:4:1.01 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`[O,K]:2:1.00 O:2:0.98 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | K:4:1.03 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`[K,O]:4:1.00 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | [O,K]:2:1.00 O:2:1.00 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`K:4:1.03 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | [K,O]:4:1.02 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`[K,O]:4:1.01 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | [O,K]:2:1.00 O:2:0.98 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`,`K:4:1.03 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02 | K:4:1.03 H:2:1.02 H:2:1.02 K:2:0.98 H:1:1.02 H:1:1.02 H:4:1.02`]},{instrument:`drums`,gain:.1,score:[`R:16 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`,`H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96 | H:4:0.96 R:4 H:2:0.96 H:4:0.95 H:2:0.96`]}],Jd={title:Kd,bpm:120,tracks:qd},Yd=t({bpm:()=>92,default:()=>Qd,title:()=>Xd,tracks:()=>Zd}),Xd=`Trilho da Floresta`,Zd=[{instrument:`flute`,gain:.135,score:[`E5:4:1.05 D5:2:0.95 C5:2:0.95 | D5:4:1.0 G4:4:0.9`,`A4:3:0.95 B4:1:0.9 C5:4:1.05 | B4:4:0.95 R:4`,`E5:4:1.05 F5:2:1.1 E5:2:1.0 | D5:4:1.0 C5:2:0.95 B4:2:0.9`,`A4:4:0.95 B4:2:0.95 G4:2:0.9 | C5:6:1.05 R:2`]},{instrument:`harp`,gain:.095,score:[`C4:2 E4:2 G4:2 C5:2 | G3:2 B3:2 D4:2 G4:2`,`A3:2 C4:2 E4:2 A4:2 | G3:2 B3:2 D4:2 G4:2`,`C4:2 E4:2 G4:2 C5:2 | E3:2 G#3:2 B3:2 E4:2`,`F3:2 A3:2 C4:2 G3:2 | C4:4 G3:4`]},{instrument:`strings`,gain:.065,score:[`[C3,G3,E4]:16`,`[A2,E3,C4]:8 [G2,D3,B3]:8`,`[C3,G3,E4]:8 [E2,B2,G#3]:8`,`[F2,C3,A3]:8 [G2,D3,B3]:8`]}],Qd={title:Xd,bpm:92,tracks:Zd},$d=t({bpm:()=>91,default:()=>nf,title:()=>ef,tracks:()=>tf}),ef=`V Man`,tf=[{instrument:`piano`,gain:.135,score:`[G3,G4]:1:1.10 [F#3,F#4]:1:1.10 [G3,G4]:1:1.10 [Ab3,Ab4]:1:1.10 [G3,G4]:1:1.10 [Eb3,Eb4]:1:1.10 R:1 [D3,D4]:1:1.10 [C3,C4]:1:1.10 [B2,B3]:1:1.10 [C3,C4]:1:1.10 [D3,D4]:1:1.10 [Eb3,Eb4]:4:1.10 | [G2,G3]:1:1.10 [F#2,F#3]:1:1.10 [G2,G3]:1:1.10 [Ab2,Ab3]:1:1.10 [G2,G3]:1:1.10 [Eb2,Eb3]:1:1.10 R:1 [D2,D3]:1:1.10 [C2,C3]:1:1.10 R:3 [G2,G4,B4,D5,G5,G3]:1:1.10 R:3([C2,C3,G4,D5]:1:1.10 Eb5:1:1.10 [Eb3,G3,C4,G4,E4]:1:1.10 [Eb4,C5]:1:1.10 [G3,G2]:1:1.10 R:1 [G3,C4,Eb3]:1:1.10 R:1 [C2,C3,D5,G4]:1:1.10 Eb5:1:1.10 [Eb3,G3,C4,E4,G4]:1:1.10 [Eb4,C5]:1:1.10 [G2,G3]:1:1.10 R:1 [Eb3,G3,C4]:1:1.10 R:1 | [D5,Ab4,Ab3,Ab2]:1:1.10 [Eb5,Ab4]:1:1.10 [D5,Ab4,Ab3,C4,Eb4]:1:1.10 [C5,Ab4]:1:1.10 [D5,Ab4,Eb3,Eb2]:1:1.10 [Eb5,Ab4]:1:1.10 [D5,Ab4,Ab3,C4,Eb4]:1:1.10 [C5,Ab4]:1:1.10 [D5,Ab4,Ab3,Ab2]:1:1.10 [Eb5,Ab4]:1:1.10 [D5,Ab4,Ab3,C4,Eb4]:1:1.10 [C5,Ab4]:1:1.10 [Ab2,Ab3]:1:1.10 R:1 [A3,A2]:1:1.10 R:1([Bb2,Bb3,Bb4,Eb5]:1:1.10 [Bb4,F5]:1:1.10 [F3,Bb3,D4,Bb4,C5]:1:1.10 [D5,Bb4]:1:1.10 [F2,F3]:1:1.10 R:1 [D4,Bb3,F3]:1:1.10 R:1 [Bb2,Bb3,Eb5,Bb4]:1:1.10 [Bb4,F5]:1:1.10 [F3,Bb3,D4,C5,Bb4]:1:1.10 [Bb4,D5]:1:1.10 [F2,F3]:1:1.10 R:1 [F3,D4,Bb3]:1:1.10 R:1 | [B4,G5,B3,B2]:1:1.10 D5:1:1.10 [F5,Ab4,B3,D4,G3]:1:1.10 D5:1:1.10 [G3,G2,G5,B4]:1:1.10 D5:1:1.10 [G3,B3,D4,F5,Ab4]:1:1.10 D5:1:1.10 [G3,G2,G5,B4]:1:1.10 D5:1:1.10 [F3,F2,F5,Ab4]:1:1.10 [C5,Ab5,Eb5]:1:1.10 [Eb3,Eb2]:1:1.10 [G5,D5,B4]:1:1.10 [D3,D2]:1:1.10 R:1([D5,G4,C3,C2]:1:1.10 Eb5:1:1.10 [E4,G4,C4,G3,Eb3]:1:1.10 [Eb4,C5]:1:1.10 [G2,G3]:1:1.10 R:1 [Eb3,G3,C4]:1:1.10 R:1 [C2,C3,G4,D5]:1:1.10 Eb5:1:1.10 [C4,G3,Eb3,E4,G4]:1:1.10 [Eb4,C5]:1:1.10 [G3,G2]:1:1.10 R:1 [Eb3,G3,C4]:1:1.10 R:1 | [D5,Ab4,Ab3,Ab2]:1:1.10 [Eb5,Ab4]:1:1.10 [D5,Ab4,Ab3,C4,Eb4]:1:1.10 [C5,Ab4]:1:1.10 [D5,Ab4,Eb3,Eb2]:1:1.10 [Eb5,Ab4]:1:1.10 [D5,Ab4,Eb4,C4,Ab3]:1:1.10 [C5,Ab4]:1:1.10 [D5,Ab4,Ab3,Ab2]:1:1.10 [Eb5,Ab4]:1:1.10 [D5,Ab4,Ab3,C4,Eb4]:1:1.10 [C5,Ab4]:1:1.10 [Ab2,Ab3]:1:1.10 R:1 [A2,A3]:1:1.10 R:1([Bb2,Bb3,Bb4,Eb5]:1:1.10 [Bb4,F5]:1:1.10 [F3,Bb3,D4,Bb4,C5]:1:1.10 [Bb4,D5]:1:1.10 [F2,F3]:1:1.10 R:1 [D4,Bb3,F3]:1:1.10 R:1 [Bb3,Bb2,Eb5,Bb4]:1:1.10 [F5,Bb4]:1:1.10 [D4,Bb3,F3,C5,Bb4]:1:1.10 [D5,Bb4]:1:1.10 [F3,F2]:1:1.10 R:1 [F3,Bb3,D4]:1:1.10 R:1 | [G3,G4]:1:1.10 [F#3,F#4]:1:1.10 [G3,G4]:1:1.10 [Ab3,Ab4]:1:1.10 [G3,G4]:1:1.10 [Eb3,Eb4]:1:1.10 R:1 [D3,D4]:1:1.10 [C3,C4]:1:1.10 R:2 C2:1:1.10 [G2,Eb3,C6,Eb5,C5]:1:1.10 R:3([D5,G4,C2,C3]:1:1.10 Eb5:1:1.10 [E4,G4,C4,G3,Eb3]:1:1.10 [C5,Eb4]:1:1.10 [G3,G2]:1:1.10 R:1 [Eb3,G3,C4]:1:1.10 R:1 [C3,C2,D5,G4]:1:1.10 Eb5:1:1.10 [E4,G4,C4,G3,Eb3]:1:1.10 [C5,Eb4]:1:1.10 [G3,G2]:1:1.10 R:1 [Eb3,G3,C4]:1:1.10 R:1 | [Ab2,Ab3,Ab4,D5]:1:1.10 [Ab4,Eb5]:1:1.10 [Eb4,C4,Ab3,Ab4,D5]:1:1.10 [Ab4,C5]:1:1.10 [Eb2,Eb3,Ab4,D5]:1:1.10 [Ab4,Eb5]:1:1.10 [Eb4,C4,Ab3,Ab4,D5]:1:1.10 [Ab4,C5]:1:1.10 [Ab2,Ab3,Ab4,D5]:1:1.10 [Ab4,Eb5]:1:1.10 [Eb4,C4,Ab3,Ab4,D5]:1:1.10 [C5,Ab4]:1:1.10 [Ab2,Ab3]:1:1.10 R:1 [A2,A3]:1:1.10 R:1([Bb3,Bb2,Bb4,Eb5]:1:1.10 [Bb4,F5]:1:1.10 [F3,Bb3,D4,Bb4,C5]:1:1.10 [D5,Bb4]:1:1.10 [F2,F3]:1:1.10 R:1 [F3,Bb3,D4]:1:1.10 R:1 [Bb3,Bb2,Bb4,Eb5]:1:1.10 [Bb4,F5]:1:1.10 [F3,Bb3,D4,Bb4,C5]:1:1.10 [D5,Bb4]:1:1.10 [F2,F3]:1:1.10 R:1 [F3,Bb3,D4]:1:1.10 R:1 | [B4,G5,B3,B2]:1:1.10 D5:1:1.10 [Ab4,F5,G3,B3,D4]:1:1.10 D5:1:1.10 [B4,G5,G2,G3]:1:1.10 D5:1:1.10 [Ab4,F5,G3,B3,D4]:1:1.10 D5:1:1.10 [B4,G5,G2,G3]:1:1.10 D5:1:1.10 [Ab4,F5,F2,F3]:1:1.10 [Ab5,Eb5,C5]:1:1.10 [Eb2,Eb3]:1:1.10 [B4,D5,G5]:1:1.10 [D2,D3]:1:1.10 R:1([C2,C3,G4,D5]:1:1.10 Eb5:1:1.10 [Eb3,G3,C4,E4,G4]:1:1.10 [Eb4,C5]:1:1.10 [G2,G3]:1:1.10 R:1 [Eb3,G3,C4]:1:1.10 R:1 [C2,C3,G4,D5]:1:1.10 Eb5:1:1.10 [Eb3,G3,C4,E4,G4]:1:1.10 [Eb4,C5]:1:1.10 [G2,G3]:1:1.10 R:1 [Eb3,G3,C4]:1:1.10 R:1 | [D5,Ab4,Ab2,Ab3]:1:1.10 [Eb5,Ab4]:1:1.10 [D5,Ab4,Ab3,C4,Eb4]:1:1.10 [C5,Ab4]:1:1.10 [Eb2,Eb3,Ab4,D5]:1:1.10 [Ab4,Eb5]:1:1.10 [Eb4,C4,Ab3,Ab4,D5]:1:1.10 [Ab4,C5]:1:1.10 [Ab4,D5,Ab3,Ab2]:1:1.10 [Ab4,Eb5]:1:1.10 [Ab4,D5,Ab3,C4,Eb4]:1:1.10 [C5,Ab4]:1:1.10 [Ab3,Ab2]:1:1.10 R:1 [A3,A2]:1:1.10 R:1([Eb5,Bb4,Bb2,Bb3]:1:1.10 [F5,Bb4]:1:1.10 [C5,Bb4,F3,Bb3,D4]:1:1.10 [D5,Bb4]:1:1.10 [F2,F3]:1:1.10 R:1 [F3,Bb3,D4]:1:1.10 R:1 [Eb5,Bb4,Bb2,Bb3]:1:1.10 [F5,Bb4]:1:1.10 [C5,Bb4,F3,Bb3,D4]:1:1.10 [D5,Bb4]:1:1.10 [F2,F3]:1:1.10 R:1 [F3,Bb3,D4]:1:1.10 R:1 | [G4,G3]:1:1.10 [F#4,F#3]:1:1.10 [G4,G3]:1:1.10 [Ab4,Ab3]:1:1.10 [G4,G3]:1:1.10 [Eb4,Eb3]:1:1.10 R:1 [D4,D3]:1:1.10 [C4,C3]:1:1.10 R:2 C2:1:1.10 [G2,Eb3,C6,Eb5,C5]:1:1.10 R:3([Eb3,Eb2]:1:1.10 G5:1:1.10 [Eb6,Eb5,G4,Eb4,Bb3]:1:1.10 G5:1:1.10 [Bb3,Bb4,Bb5]:1:1.10 [D5,D6]:1:1.10 [A3,A4]:1:1.10 G5:1:1.10 [C6,Ab5,C5,Ab3,Ab4]:1:1.10 [D6,Ab5,D5]:1:1.10 [G3,G4]:1:1.10 [C6,C5,Ab5]:1:1.10 [F#3,F#4]:1:1.10 R:1 [F3,F4]:1:1.10 R:1 | [Eb3,Eb4]:1:1.10 G5:1:1.10 [Bb3,G4,Eb4,Eb6,Eb5]:1:1.10 G5:1:1.10 [Bb3,Bb4,Bb5]:1:1.10 [D5,D6]:1:1.10 [A3,A4]:1:1.10 G5:1:1.10 [Ab3,Ab4,C5,Ab5,C6]:1:1.10 [D5,Ab5,D6]:1:1.10 [G3,G4]:1:1.10 [C5,Ab5,C6]:1:1.10 [F#3,F#4]:1:1.10 R:1 [F3,F4]:1:1.10 R:1([Bb3,G4,Eb4]:1:1.10 G5:1:1.10 [Eb6,Eb5,Bb3,G4,Eb4]:1:1.10 G5:1:1.10 [Bb5,B3,G4,F4,D4]:1:1.10 [D5,D6]:1:1.10 [B3,G4,F4,D4]:1:1.10 G5:1:1.10 [C4,G4,Eb4,Eb5,C5,C6]:2:1.10 [C4,G4,Eb4]:1:1.10 R:1 [C4,G4,Eb4]:1:1.10 R:1 [C4,G4,Eb4]:1:1.10 R:1 | [F6,F5,F4,Eb4,C4]:1:1.10 [F6,F5]:1:1.10 [F4,Eb4,C4]:1:1.10 [G6,G5]:1:1.10 [F6,F5,F4,Eb4,C4]:1:1.10 [G6,G5]:1:1.10 [F6,F5,F4,Eb4,C4]:1:1.10 [G6,G5]:1:1.10 [F6,F5,F4,D4,Bb3]:1:1.10 [F5,F6]:1:1.10 [F4,D4,Bb3]:1:1.10 [D6,D5]:1:1.10 [C6,C5,F4,D4,Bb3]:1:1.10 R:1 [Bb5,Bb4,F4,D4,Bb3]:1:1.10 R:1([Eb3,Eb2]:1:1.10 G5:1:1.10 [G4,Eb4,Bb3,Eb6,Eb5]:1:1.10 G5:1:1.10 [Bb3,Bb4,Bb5]:1:1.10 [D6,D5]:1:1.10 [A3,A4]:1:1.10 G5:1:1.10 [Ab3,Ab4,Ab5,C6,C5]:1:1.10 [Ab5,D6,D5]:1:1.10 [G3,G4]:1:1.10 [C6,Ab5,C5]:1:1.10 [F#3,F#4]:1:1.10 R:1 [F3,F4]:1:1.10 R:1 | [Eb4,Eb3]:1:1.10 G5:1:1.10 [Bb3,Eb4,G4,Eb6,Eb5]:1:1.10 G5:1:1.10 [Bb3,Bb4,Bb5]:1:1.10 [D6,D5]:1:1.10 [A3,A4]:1:1.10 G5:1:1.10 [Ab3,Ab4,Ab5,C6,C5]:1:1.10 [Ab5,D6,D5]:1:1.10 [G3,G4]:1:1.10 [C6,Ab5,C5]:1:1.10 [F#3,F#4]:1:1.10 R:1 [F3,F4]:1:1.10 R:1([Bb3,G4,Eb4]:1:1.10 G5:1:1.10 [Eb6,Eb5,Bb3,Eb4,G4]:1:1.10 G5:1:1.10 [Bb5,Bb3,Eb4,G4]:1:1.10 [C#5,C#6]:1:1.10 [Bb3,Eb4,G4]:1:1.10 [C5,Eb5,C6]:1:1.10 [Ab4,Eb4,C4]:1:1.10 R:1 [Ab4,Eb4,C4]:1:1.10 R:1 [B3,Eb4,Ab4]:1:1.10 R:1 [B3,Eb4,Ab4]:1:1.10 R:1 | [F6,F4,D4,F5,Bb3]:1:1.10 [F6,F5]:1:1.10 [F4,D4,Bb3]:1:1.10 [G6,G5]:1:1.10 [F6,F5,Bb3,D4,F4]:1:1.10 R:1 [Bb5,Bb4,Bb3,D4,F4]:1:1.10 R:1 [Bb3,Eb4,G4,Eb6,Eb5]:1:1.10 R:1 [Bb5,Ab5,D5,Bb2,Bb3]:1:1.10 R:1 [Eb6,Bb5,Eb5,G5,Eb2,Eb3]:1:1.10 R:3([C3,C2,G4,D5]:1:1.10 Eb5:1:1.10 [C4,G3,Eb3,G4,E4]:1:1.10 [C5,Eb4]:1:1.10 [G3,G2]:1:1.10 R:1 [C4,G3,Eb3]:1:1.10 R:1 [C3,C2,G4,D5]:1:1.10 Eb5:1:1.10 [C4,G3,Eb3,G4,E4]:1:1.10 [C5,Eb4]:1:1.10 [G3,G2]:1:1.10 R:1 [C4,G3,Eb3]:1:1.10 R:1 | [Ab2,Ab3,Ab4,D5]:1:1.10 [Ab4,Eb5]:1:1.10 [Eb4,C4,Ab3,Ab4,D5]:1:1.10 [Ab4,C5]:1:1.10 [Eb2,Eb3,Ab4,D5]:1:1.10 [Ab4,Eb5]:1:1.10 [Eb4,C4,Ab3,Ab4,D5]:1:1.10 [Ab4,C5]:1:1.10 [Ab2,Ab3,Ab4,D5]:1:1.10 [Ab4,Eb5]:1:1.10 [Eb4,C4,Ab3,Ab4,D5]:1:1.10 [Ab4,C5]:1:1.10 [Ab2,Ab3]:1:1.10 R:1 [A3,A2]:1:1.10 R:1([Bb2,Bb3,Eb5,Bb4]:1:1.10 [F5,Bb4]:1:1.10 [D4,Bb3,F3,C5,Bb4]:1:1.10 [D5,Bb4]:1:1.10 [F2,F3]:1:1.10 R:1 [F3,Bb3,D4]:1:1.10 R:1 [Bb2,Bb3,Eb5,Bb4]:1:1.10 [F5,Bb4]:1:1.10 [D4,Bb3,F3,C5,Bb4]:1:1.10 [D5,Bb4]:1:1.10 [F2,F3]:1:1.10 R:1 [F3,Bb3,D4]:1:1.10 R:1 | [B3,B2,B4,G5]:1:1.10 D5:1:1.10 [D4,B3,G3,F5,Ab4]:1:1.10 D5:1:1.10 [G3,G2,G5,B4]:1:1.10 D5:1:1.10 [F5,Ab4,D4,B3,G3]:1:1.10 D5:1:1.10 [G2,G3,B4,G5]:1:1.10 D5:1:1.10 [F2,F3,F5,Ab4]:1:1.10 [Ab5,Eb5,C5]:1:1.10 [Eb2,Eb3]:1:1.10 [D5,B4,G5]:1:1.10 [D2,D3]:1:1.10 R:1([C2,C3,D5,G4]:1:1.10 Eb5:1:1.10 [Eb3,G3,C4,G4,E4]:1:1.10 [C5,Eb4]:1:1.10 [G3,G2]:1:1.10 R:1 [C4,G3,Eb3]:1:1.10 R:1 [G4,D5,C3,C2]:1:1.10 Eb5:1:1.10 [E4,G4,C4,G3,Eb3]:1:1.10 [Eb4,C5]:1:1.10 [G2,G3]:1:1.10 R:1 [Eb3,G3,C4]:1:1.10 R:1 | [Ab2,Ab3,D5,Ab4]:1:1.10 [Eb5,Ab4]:1:1.10 [Eb4,C4,Ab3,D5,Ab4]:1:1.10 [C5,Ab4]:1:1.10 [Eb2,Eb3,D5,Ab4]:1:1.10 [Eb5,Ab4]:1:1.10 [Eb4,C4,Ab3,D5,Ab4]:1:1.10 [C5,Ab4]:1:1.10 [Ab2,Ab3,D5,Ab4]:1:1.10 [Eb5,Ab4]:1:1.10 [Eb4,C4,Ab3,D5,Ab4]:1:1.10 [Ab2,Ab4,C5]:1:1.10 Ab3:1:1.10 A2:1:1.10 A3:1:1.10 Bb2:1:1.10([Eb5,Bb4,Bb3]:1:1.10 [F5,Bb4]:1:1.10 [C5,Bb4,F3,D4,Bb3]:1:1.10 [D5,Bb4]:1:1.10 [F2,F3]:1:1.10 R:1 [D4,Bb3,F3]:1:1.10 R:1 [Eb5,Bb4,Bb2,Bb3]:1:1.10 [F5,Bb4]:1:1.10 [C5,Bb4,F3,D4,Bb3]:1:1.10 [D5,Bb4]:1:1.10 [F2,F3]:1:1.10 R:1 [D4,Bb3,F3]:1:1.10 R:1 | [G4,G3]:1:1.10 [F#4,F#3]:1:1.10 [G4,G3]:1:1.10 [Ab4,Ab3]:1:1.10 [G4,G3]:1:1.10 [Eb4,Eb3]:1:1.10 R:1 [D4,D3]:1:1.10 [C4,C3]:1:1.10 R:2 C2:1:1.10 [G2,Eb3,C6,Eb5,C5]:1:1.10 R:3([F6,G5,Bb2,Bb3]:1:1.10 Eb6:1:1.10 [C#6,C#4,G3,Eb3]:1:1.10 [C#5,C6,G5]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,G3,C#4,Bb5,G5,C#5]:1:1.10 R:1 [C5,Eb5,Ab5,Ab3,Ab2]:1:1.10 [G5,Eb5,C5]:1:1.10 [C4,Eb4,Ab3]:1:1.10 [F5,Eb5,C5]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Ab3,C4,Eb4]:1:1.10 R:1 | [Bb2,Bb3,C#5,Ab5,Eb5]:1:1.10 [C#5,G5,Eb5]:1:1.10 [C#4,G3,Eb3]:1:1.10 [C#5,F5,Eb5]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Eb3,G3,C#4]:1:1.10 R:1 [C5,Eb5,Ab5,Ab3,Ab2]:1:1.10 [C5,Eb5,G5]:1:1.10 [Ab3,C4,Eb4]:1:1.10 [C5,Eb5,F5]:1:1.10 [Eb2,Eb3]:1:1.10 R:1 [Ab3,Eb4,C4]:1:1.10 R:1([Bb2,Bb3,G5,F6]:1:1.10 Eb6:1:1.10 [Eb3,G3,C#4,C#6]:1:1.10 [C#5,G5,C6]:1:1.10 [Eb2,Eb3]:1:1.10 R:1 [Eb3,G3,C#4,Bb5,G5,C#5]:1:1.10 R:1 [Ab3,Ab2,Ab5,C5,Eb5]:1:1.10 [G5,Eb5,C5]:1:1.10 [Ab3,C4,Eb4]:1:1.10 [F5,Eb5,C5]:1:1.10 [Eb3,Eb2]:1:1.10 R:1 [Ab3,Eb4,C4]:1:1.10 R:1 | [Bb3,Bb2,Eb5]:1:1.10 C#5:1:1.10 [C#4,G3,Eb3,C5]:1:1.10 Bb4:1:1.10 [Eb3,Eb2,Ab4]:1:1.10 G4:1:1.10 [Eb3,G3,C#4,F4]:1:1.10 G4:1:1.10 [Ab4,Ab3,Ab2]:1:1.10 R:1 [Eb3,Eb2,G4,C#5,Eb5]:1:1.10 R:1 [Ab2,Ab3,Ab4,C5,Eb5,Ab5]:1:1.10 R:3([G3,G4]:1:1.10 [F#3,F#4]:1:1.10 [G3,G4]:1:1.10 [Ab3,Ab4]:1:1.10 [G3,G4]:1:1.10 [Eb3,Eb4]:1:1.10 R:1 [D3,D4]:1:1.10 [C3,C4]:1:1.10 [B2,B3]:1:1.10 [C3,C4]:1:1.10 [D3,D4]:1:1.10 [Eb3,Eb4]:4:1.10 | [G2,G3]:1:1.10 [F#2,F#3]:1:1.10 [G2,G3]:1:1.10 [Ab2,Ab3]:1:1.10 [G2,G3]:1:1.10 [Eb2,Eb3]:1:1.10 R:1 [D2,D3]:1:1.10 [C2,C3]:1:1.10 R:2 C2:1:1.10 [G2,Eb3,C6,Eb5,C5]:1:1.10 R:3(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16`.split(`(`)}],nf={title:ef,bpm:91,tracks:tf},rf=t({bpm:()=>84,default:()=>sf,title:()=>af,tracks:()=>of}),af=`Valsa no Atelier`,of=[{instrument:`piano`,gain:.14,score:[`A4:4:1.05 C5:4:0.95 E5:4:1.0 | G#4:4:1.05 B4:4:0.95 E5:4:1.0`,`F4:4:1.05 A4:4:0.95 C5:4:1.0 | E4:4:1.05 G4:4:0.95 B4:4:1.0`,`D4:4:1.05 F4:4:0.95 A4:4:1.0 | C4:4:1.05 E4:4:0.95 A4:4:1.0`,`B3:4:1.0 D4:4:0.95 G#4:4:1.05 | A3:8:1.1 R:4`]},{instrument:`harp`,gain:.085,score:[`A2:4 [E3,A3]:4 [E3,C4]:4 | E2:4 [B2,G#3]:4 [E3,B3]:4`,`F2:4 [C3,A3]:4 [F3,C4]:4 | C2:4 [G2,E3]:4 [C3,G3]:4`,`D2:4 [A2,F3]:4 [D3,A3]:4 | A2:4 [E3,C4]:4 [A3,E4]:4`,`E2:4 [B2,G#3]:4 [E3,D4]:4 | A2:4 E3:4 A3:4`]},{instrument:`strings`,gain:.065,score:[`[A3,C4]:12 | [E3,G#3]:12`,`[F3,A3]:12 | [C3,E3]:12`,`[D3,F3]:12 | [A2,C3]:12`,`[E3,G#3]:12 | [A2,E3]:12`]}],sf={title:af,bpm:84,tracks:of},cf=t({bpm:()=>74,default:()=>df,title:()=>lf,tracks:()=>uf}),lf=`Zelda`,uf=[{instrument:`piano`,gain:.135,score:`F2:1:1.08 F3:1:1.08 [D4,A3]:1:1.08 E4:10:1.08 R:3 | R:8 C2:1:1.08 E3:1:1.08 [B3,G3]:1:1.08 [E4,D4]:5:1.08(R:16 | F2:2:1.08 C3:2:1.08 F3:1:1.08 A3:2:1.08 D4:1:1.08 E4:8:1.08(R:8 C2:2:1.08 G2:2:1.08 E3:2:1.08 G3:1:1.08 D4:1:1.08 | E4:16:1.08(F2:2:1.08 C3:2:1.08 F3:1:1.08 A3:2:1.08 D4:1:1.08 E4:8:1.08 | R:8 C2:2:1.08 G2:2:1.08 E3:2:1.08 G3:1:1.08 D4:1:1.08(E4:16:1.08 | F2:2:1.08 C3:2:1.08 F3:1:1.08 A3:2:1.08 D4:1:1.08 E4:8:1.08(R:8 C2:2:1.08 G2:2:1.08 E3:2:1.08 G3:1:1.08 D4:1:1.08 | E4:16:1.08(F2:2:1.08 C3:2:1.08 F3:1:1.08 A3:2:1.08 D4:1:1.08 E4:8:1.08 | R:8 C2:2:1.08 G2:2:1.08 E3:2:1.08 G3:1:1.08 D4:1:1.08(E4:16:1.08 | F2:2:1.08 C3:2:1.08 F3:1:1.08 A3:2:1.08 D4:1:1.08 E4:8:1.08(R:8 C2:2:1.08 G2:2:1.08 E3:2:1.08 G3:1:1.08 D4:1:1.08 | E4:16:1.08(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16`.split(`(`)},{instrument:`strings`,gain:.065,score:`R:8 [F3,A3]:8:1.08 | R:16([G3,B3]:16:1.08 | R:7 [F3,A3]:9:1.08(R:15 [G3,B3]:1:1.08 | R:16(R:7 [F3,A3]:9:1.08 | R:15 [G3,B3]:1:1.08(R:16 | R:7 [A3,F3]:9:1.08(R:15 [G3,B3]:1:1.08 | R:16(R:7 [F3,A3]:9:1.08 | R:15 [G3,B3]:1:1.08(R:16 | R:7 [A3,F3]:9:1.08(R:15 [G3,B3]:1:1.08 | R:16([C3,E3,A3]:16:1.08 | [B2,D3,G3]:16:1.08([C3,E3,A3]:16:1.08 | [B2,D3,G3]:16:1.08([A3,E3,C3]:16:1.08 | [C3,E3,G3]:16:1.08([G3,B2,D3]:15:1.08 R:1 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16(R:16 | R:16`.split(`(`)},{instrument:`flute`,gain:.13,score:`R:16 | R:16,R:16 | R:16,R:16 | D5:8:1.08 E5:8:1.08,D6:9:1.08 C#6:1:1.08 R:1 C6:1:1.08 B5:4:1.08 | R:16,A5:2:1.08 G5:6:1.08 D5:4:1.08 E5:4:1.08 | D6:9:1.08 C#6:1:1.08 R:1 C6:1:1.08 B5:4:1.08,R:6 C6:2:1.08 B5:6:1.08 A5:2:1.08 | G5:8:1.08 D5:4:1.08 E5:4:1.08,D6:9:1.08 C#6:1:1.08 R:1 C6:1:1.08 B5:4:1.08 | R:16,A5:2:1.08 G5:6:1.08 D5:4:1.08 E5:4:1.08 | D6:9:1.08 C#6:1:1.08 R:1 C6:1:1.08 B5:4:1.08,R:4 E6:4:1.08 B5:8:1.08 | R:16,A5:4:1.08 E5:12:1.08 | D5:4:1.08 G5:12:1.08,A5:4:1.08 E5:12:1.08 | B5:4:1.08 G5:12:1.08,A5:4:1.08 E5:12:1.08 | C6:4:1.08 G5:12:1.08,F5:4:1.08 G5:12:1.08 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16,R:16 | R:16`.split(`,`)}],df={title:lf,bpm:74,tracks:uf},ff=t({FOREST:()=>pf,HOUSE_1:()=>mf,HOUSE_2:()=>hf,HOUSE_3:()=>gf,default:()=>_f}),pf=[`trilho_floresta`,`brisa_manha`,`zelda`],mf=[`codigo_synth`,`megalovania`,`bad_apple`,`stellar_fingers`,`v_man`],hf=[],gf=[`valsa_atelier`,`dream_a_little_dream`,`imperfect_rag`,`time_after_time`,`dancing_queen`],_f={FOREST:pf,HOUSE_1:mf,HOUSE_2:hf,HOUSE_3:gf},vf={wallColor:7228731,floorColor:8740934,ceilingColor:5519916,trimColor:3876379,signText:`CASINHA 02 · SOUND STUDIO`,signBorder:`#f97316`,lampColor:0xff9e44},yf={rugOuter:8138002,rugInner:1976635,foamDark:1976635,foamWarm:0xc2410c,bezel:1581094,screenGlow:0xf97316,studioSpot:0xffedd5,deskWood:2825750,mixerChassis:1581100,mixerTrim:0xd97706},bf={defaultMasterLevel:.78,defaultChannelLevel:.75,tempoMinMultiplier:.5,tempoMaxMultiplier:1.5,maxConsoleChannels:4},xf={screenUpdateInterval:.042,hoverScale:1.09,doorOpenAngle:.52},Sf={CENTER:{camPos:new q(0,1.85,.45),lookAt:new q(0,1.85,-3.2),leftLabel:`◀ Analisador`,rightLabel:`Mesa de Som ▶`,hint:`Clica na porta para sair ou vira para a Mesa de Som à direita`},LEFT:{camPos:new q(-.2,1.95,.45),lookAt:new q(-3.4,1.95,.45),leftLabel:null,rightLabel:`Porta ▶`,hint:`Analisador RTA & SOUND_LOG.md — clica no ecrã para ler de perto`},RIGHT:{camPos:new q(.45,1.92,.45),lookAt:new q(2.85,1.38,.45),leftLabel:`◀ Porta`,rightLabel:null,hint:`Clica na mesa para aproximar, escolhe a música e edita os canais e BPM`}},Cf={camPos:new q(-1.38,1.98,.45),lookAt:new q(-3.38,1.98,.45)},wf={camPos:new q(2.22,2.38,.45),lookAt:new q(2.78,1.26,.45)},Tf={piano:`PIANO`,flute:`FLAUTA`,harp:`HARPA`,strings:`CORDAS`,pad:`PAD`,chipLead:`SYNTH`,chipBass:`BAIXO`,drums:`BATERIA`},Ef=[`ORIGINAL`,`piano`,`flute`,`harp`,`strings`,`chipLead`],Df=[{key:`ch0`,label:`CH 1`,z:-.88,capColor:3718648,accent:`#38bdf8`},{key:`ch1`,label:`CH 2`,z:-.7,capColor:0xfbbf24,accent:`#fbbf24`},{key:`ch2`,label:`CH 3`,z:-.52,capColor:3462041,accent:`#34d399`},{key:`ch3`,label:`CH 4`,z:-.34,capColor:0xe879f9,accent:`#e879f9`},{key:`tempo`,label:`TEMPO`,z:-.16,capColor:0xfb923c,accent:`#fb923c`},{key:`master`,label:`MASTER`,z:.02,capColor:0xef4444,accent:`#fca5a5`}],Of=[{id:`PREV_SONG`,label:`◀ ANT.`,x:-.04,z:.25,hex:`#38bdf8`,color:3718648,emissive:223649,hint:`Música Anterior — Clica para recuar na lista de músicas`},{id:`NEXT_SONG`,label:`PROX. ▶`,x:-.04,z:.54,hex:`#38bdf8`,color:3718648,emissive:223649,hint:`Próxima Música — Clica para avançar na lista de músicas`},{id:`CYCLE_TIMBRE`,label:`TIMBRE`,x:-.04,z:.83,hex:`#a78bfa`,color:0xa78bfa,emissive:7153881,hint:`Trocar Timbre — Muda o instrumento principal da música ao vivo`},{id:`PLAY_PAUSE`,label:`PLAY`,x:-.27,z:.25,hex:`#22c55e`,color:2278750,emissive:1409085,hint:`PLAY / PAUSE — Inicia ou pausa a reprodução da música`},{id:`TOGGLE_ECHO`,label:`ECHO`,x:-.27,z:.54,hex:`#f59e0b`,color:0xf59e0b,emissive:0xb45309,hint:`ECHO (Delay) — Liga ou desliga o efeito de eco`},{id:`TOGGLE_REVERB`,label:`REVERB`,x:-.27,z:.83,hex:`#e879f9`,color:0xe879f9,emissive:0xa21caf,hint:`REVERB — Liga ou desliga a reverberação de sala`}],kf=[{id:`live-foh`,tag:`Engenharia de Som Ao Vivo`,title:`Mistura de Som ao Vivo`,role:`Operação de mesas digitais Behringer (2024–2026)`,desc:`Configuração e operação de mesas digitais Behringer em contexto de eventos ao vivo. Gestão de entradas, saídas, roteamento, buses e monição para bandas e DJs.`,tech:[`Behringer Digital Mixers`,`FOH & Monição`,`Routing & Buses`],link:``},{id:`signal-processing`,tag:`Processamento & Acústica`,title:`Dinâmica & Fluxo de Sinal`,role:`Controlo técnico de áudio e efeitos`,desc:`Estruturação de ganho, equalização, compressão, noise gates e gestão de efeitos temporais (Echo/Delay e Reverb) sem feedback.`,tech:[`EQ Paramétrico`,`Compressão & Gates`,`Delay & Reverb`],link:``},{id:`recording-production`,tag:`Estúdio & Pós-Produção`,title:`Captação & Produção Áudio`,role:`Gravação multipista e tratamento sonoro`,desc:`Ligação entre a prática musical e a técnica de estúdio. Captação limpa de instrumentos e vozes, mistura multipista e análise espetral de frequências.`,tech:[`Gravação Multipista`,`Análise RTA`,`Mistura Estéreo`],link:``}],Af=Object.assign({"../musicas/bad_apple.json":pd,"../musicas/brisa_manha.json":_d,"../musicas/codigo_synth.json":xd,"../musicas/dancing_queen.json":Td,"../musicas/dream_a_little_dream.json":kd,"../musicas/imperfect_rag.json":Nd,"../musicas/megalovania.json":Ld,"../musicas/stellar_fingers.json":Vd,"../musicas/time_after_time.json":Gd,"../musicas/trilho_floresta.json":Yd,"../musicas/v_man.json":$d,"../musicas/valsa_atelier.json":rf,"../musicas/zelda.json":cf,"../musicas/zones.json":ff});function jf(){let e=[];for(let[t,n]of Object.entries(Af)){let r=t.split(`/`).pop().replace(/\.json$/i,``);if(r===`zones`)continue;let i=n.default||n;i&&Array.isArray(i.tracks)&&e.push({id:r,title:i.title||r,bpm:i.bpm||100,tracks:i.tracks.slice(0,bf.maxConsoleChannels)})}return e.sort((e,t)=>e.title.localeCompare(t.title))}var Mf={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11};function Nf(e){if(!e||e===`R`||e===`-`)return null;if(/^\d+$/.test(e))return 440*2**((Number(e)-69)/12);let t=e.match(/^([A-G](?:#|b)?)(-?\d)$/);return t?440*2**(((Number(t[2])+1)*12+Mf[t[1]]-69)/12):null}function Pf(e,t){if(!e||e===`R`||e===`-`)return[];let n=e.replace(/^\[|\]$/g,``).split(`,`).map(e=>e.trim()).filter(Boolean);return t?n:n.map(Nf).filter(e=>e!==null)}function Ff(e,t){let n=Array.isArray(e)?e.join(` `):String(e||``),r=t===`drums`;return n.replace(/\|/g,` `).trim().split(/\s+/).filter(Boolean).map(e=>{let[t,n,i]=e.split(`:`),a=i===void 0?1:Math.min(1.3,Math.max(.1,Number(i)));return{values:Pf(t,r),steps:Math.max(1,Number(n)||4),velocity:a}})}function If(e){let t=null,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null,u=null,d=null,f=[null,null,null,null],p=Array(bf.maxConsoleChannels).fill(bf.defaultChannelLevel),m=bf.defaultMasterLevel,h=.5,g=!1,_=!1,v=!1,y=0,b=0,x=[];function S(e,t=2.5,n=2.5){let r=e.sampleRate,i=Math.floor(r*t),a=e.createBuffer(2,i,r);for(let e=0;e<2;e++){let t=a.getChannelData(e);for(let e=0;e<i;e++)t[e]=(Math.random()*2-1)*(1-e/i)**n}return a}function C(e){let t=e.sampleRate,n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<t;e++)r[e]=Math.random()*2-1;return n}function w(){if(t)return;t=new(window.AudioContext||window.webkitAudioContext),d=C(t);let e=t.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=3.5,n=t.createGain(),n.gain.value=m,r=t.createGain(),r.gain.value=.85,i=t.createDelay(1),i.delayTime.value=.3,a=t.createGain(),a.gain.value=.44,o=t.createGain(),o.gain.value=_?.62:0,i.connect(a),a.connect(i),i.connect(o),s=t.createConvolver(),s.buffer=S(t,2.5,2.5),c=t.createGain(),c.gain.value=v?.78:0,s.connect(c);let h=t.createGain();h.gain.value=1;for(let e=0;e<bf.maxConsoleChannels;e++){let n=t.createGain();n.gain.value=p[e]/bf.defaultChannelLevel,n.connect(h),f[e]=n}h.connect(r),h.connect(i),h.connect(s),l=t.createAnalyser(),l.fftSize=64,u=new Uint8Array(l.frequencyBinCount),r.connect(n),o.connect(n),c.connect(n),n.connect(e),e.connect(l),l.connect(t.destination)}function T(){let e=bf.tempoMaxMultiplier-bf.tempoMinMultiplier;return bf.tempoMinMultiplier+h*e}function E(){let t=e[y],n=t?t.bpm:100;return Math.round(n*T())}function D(e){return e?e.tracks.findIndex(e=>e.instrument!==`drums`):-1}function O(t,n){return t===D(e[y])&&b>0?Ef[b]:n}function k(n,r=!0){if(!e.length)return;y=(n+e.length)%e.length;let i=e[y];if(r){b=0,h=.5;for(let e=0;e<bf.maxConsoleChannels;e++)p[e]=e<i.tracks.length?bf.defaultChannelLevel:0,f[e]&&t&&f[e].gain.setTargetAtTime(p[e]/bf.defaultChannelLevel,t.currentTime,.02)}i._parsedTracks||=i.tracks.map((e,t)=>({channelIdx:t,originalInstrument:e.instrument||`piano`,baseGain:e.gain??.11,events:Ff(e.score,e.instrument||`piano`)})),x=i._parsedTracks.map(e=>({...e,eventIndex:0,timeUntilNext:0}))}k(0,!0);function A(e,n,r){if(!t||t.state!==`running`)return;let i=t.currentTime;if(e===`K`){let e=t.createOscillator(),a=t.createGain();e.type=`sine`,e.frequency.setValueAtTime(145,i),e.frequency.exponentialRampToValueAtTime(42,i+.12),a.gain.setValueAtTime(n*1.4,i),a.gain.exponentialRampToValueAtTime(1e-4,i+.24),e.connect(a),a.connect(r),e.start(i),e.stop(i+.26)}else if(e===`S`){let e=t.createBufferSource();e.buffer=d;let a=t.createBiquadFilter();a.type=`bandpass`,a.frequency.setValueAtTime(1450,i);let o=t.createGain();o.gain.setValueAtTime(n*.9,i),o.gain.exponentialRampToValueAtTime(1e-4,i+.18),e.connect(a),a.connect(o),o.connect(r),e.start(i),e.stop(i+.2)}else if(e===`H`||e===`O`){let a=e===`O`,o=a?.24:.055,s=t.createBufferSource();s.buffer=d;let c=t.createBiquadFilter();c.type=`highpass`,c.frequency.setValueAtTime(6800,i);let l=t.createGain();l.gain.setValueAtTime(n*(a?.36:.32),i),l.gain.exponentialRampToValueAtTime(1e-4,i+o),s.connect(c),c.connect(l),l.connect(r),s.start(i),s.stop(i+o+.02)}}function j(e,n,r,i,a){if(!t||t.state!==`running`||!n)return;let o=t.currentTime,s=Math.max(.07,r*.94),c=t.createGain();if(c.connect(a),e===`flute`){let e=t.createOscillator(),r=t.createOscillator(),a=t.createGain();e.type=`sine`,e.frequency.setValueAtTime(n,o),r.type=`triangle`,r.frequency.setValueAtTime(n*2,o),a.gain.value=.09,c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i,o+.05),c.gain.setValueAtTime(i*.85,o+Math.max(.06,s-.07)),c.gain.exponentialRampToValueAtTime(1e-4,o+s+.05),e.connect(c),r.connect(a),a.connect(c),e.start(o),r.start(o),e.stop(o+s+.07),r.stop(o+s+.07)}else if(e===`piano`||e===`harp`){let r=t.createOscillator(),a=t.createOscillator(),l=t.createGain(),u=t.createBiquadFilter();r.type=`triangle`,r.frequency.setValueAtTime(n,o),a.type=`sine`,a.frequency.setValueAtTime(n*2,o),l.gain.value=e===`piano`?.34:.25,u.type=`lowpass`,u.frequency.setValueAtTime(e===`piano`?2800:2200,o),u.frequency.exponentialRampToValueAtTime(340,o+s+.28),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i,o+.009),c.gain.exponentialRampToValueAtTime(1e-4,o+s+.3),r.connect(u),a.connect(l),l.connect(u),u.connect(c),r.start(o),a.start(o),r.stop(o+s+.34),a.stop(o+s+.34)}else if(e===`strings`||e===`pad`){let r=t.createOscillator(),a=t.createOscillator(),l=t.createBiquadFilter();r.type=e===`strings`?`sawtooth`:`triangle`,a.type=`sine`,r.frequency.setValueAtTime(n,o),a.frequency.setValueAtTime(n,o),r.detune.setValueAtTime(-7,o),a.detune.setValueAtTime(7,o),l.type=`lowpass`,l.frequency.setValueAtTime(e===`strings`?1250:840,o);let u=Math.min(.24,s*.32);c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i*.7,o+u),c.gain.setValueAtTime(i*.6,o+Math.max(u,s-.14)),c.gain.exponentialRampToValueAtTime(1e-4,o+s+.2),r.connect(l),a.connect(l),l.connect(c),r.start(o),a.start(o),r.stop(o+s+.24),a.stop(o+s+.24)}else if(e===`chipLead`){let e=t.createOscillator(),r=t.createBiquadFilter();e.type=`square`,e.frequency.setValueAtTime(n,o),r.type=`lowpass`,r.frequency.setValueAtTime(1750,o),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i,o+.01),c.gain.exponentialRampToValueAtTime(1e-4,o+s+.02),e.connect(r),r.connect(c),e.start(o),e.stop(o+s+.04)}else if(e===`chipBass`){let e=t.createOscillator(),r=t.createOscillator(),a=t.createGain(),l=t.createBiquadFilter();e.type=`triangle`,e.frequency.setValueAtTime(n,o),r.type=`sine`,r.frequency.setValueAtTime(n*.5,o),a.gain.value=.5,l.type=`lowpass`,l.frequency.setValueAtTime(720,o),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(i,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+s+.03),e.connect(l),r.connect(a),a.connect(l),l.connect(c),e.start(o),r.start(o),e.stop(o+s+.05),r.stop(o+s+.05)}}function M(e){if(!g||!t||t.state!==`running`)return;let n=Math.min(e,.1),r=60/E()/4;for(let e=0;e<x.length;e++){let t=x[e];if(t.events.length&&(t.timeUntilNext-=n,t.timeUntilNext<=0)){let e=t.events[t.eventIndex],n=e.steps*r,i=f[t.channelIdx];if(e.values.length>0&&i&&p[t.channelIdx]>.01){let r=O(t.channelIdx,t.originalInstrument),a=t.baseGain*e.velocity;if(t.originalInstrument===`drums`)for(let t=0;t<e.values.length;t++)A(e.values[t],a,i);else for(let t=0;t<e.values.length;t++)j(r,e.values[t],n,a,i)}t.timeUntilNext+=n,t.eventIndex=(t.eventIndex+1)%t.events.length}}}function N(){w(),t.state===`suspended`&&t.resume(),g=!0}function P(){g=!1}function F(){return g?P():N(),g}function I(t){return w(),k(y+t,!0),e[y]}function L(){w(),b=(b+1)%Ef.length;let e=Ef[b];return e===`ORIGINAL`?`Original da Música`:Tf[e]||e}function R(r,i){w();let a=G.clamp(i,0,1);if(r===`master`)return m=a,n&&t&&n.gain.setTargetAtTime(m,t.currentTime,.03),{norm:a,text:`MASTER: ${Math.round(a*100)}%`};if(r===`tempo`)return h=a,{norm:a,text:`TEMPO: ${E()} BPM (${Math.round(T()*100)}%)`};if(r.startsWith(`ch`)){let n=Number(r.replace(`ch`,``)),i=e[y];if(!i||n>=i.tracks.length)return{norm:0,text:`CH ${n+1}: Canal livre nesta música`};p[n]=a,f[n]&&t&&f[n].gain.setTargetAtTime(a/bf.defaultChannelLevel,t.currentTime,.03);let o=O(n,i.tracks[n].instrument),s=Tf[o]||o.toUpperCase();return{norm:a,text:`CH ${n+1} (${s}): ${Math.round(a*100)}%`}}return{norm:a,text:``}}function ee(){return w(),_=!_,o&&t&&o.gain.setTargetAtTime(_?.62:0,t.currentTime,.05),_}function te(){return w(),v=!v,c&&t&&c.gain.setTargetAtTime(v?.78:0,t.currentTime,.05),v}function ne(){return!l||!u||!g?null:(l.getByteFrequencyData(u),u)}function re(){let t=e[y]||{title:`Sem Faixas`,bpm:100,tracks:[]},n=[0,1,2,3].map(e=>{let n=t.tracks[e];if(!n)return{active:!1,label:`---`,level:0};let r=O(e,n.instrument);return{active:!0,label:Tf[r]||r.toUpperCase(),level:p[e]}});return{isPlaying:g,songIndex:y+1,songCount:e.length,songTitle:t.title,baseBpm:t.bpm,effectiveBpm:E(),tempoNorm:h,masterLevel:m,channels:n,timbreMode:Ef[b],echoEnabled:_,reverbEnabled:v}}return{start:N,stop:P,togglePlay:F,changeSong:I,cycleLeadTimbre:L,setFaderValue:R,toggleEcho:ee,toggleReverb:te,updateAudioClock:M,getFrequencies:ne,getState:re}}function Lf(e){let t=document.createElement(`canvas`);t.width=800,t.height=450;let n=t.getContext(`2d`),r=t.width-235,i=[`# Casinha 02 — Engenharia de Som`,``,`Bem-vindo à régie da floresta! A mesa`,`Behringer X32 está ligada a todas as`,`músicas da biblioteca JSON do mundo.`,``,`## O que podes editar na Mesa (▶):`,`- **Seleção (◀ ANT / PROX ▶)**: escolhe`,`  qualquer música do portefólio.`,`- **Canais CH1–CH4**: arrasta os faders`,`  para isolar ou misturar cada pista.`,`- **Fader TEMPO**: acelera ou abranda o`,`  BPM da música em tempo real.`,`- **Botão TIMBRE**: troca o instrumento`,`  principal da música ao vivo!`,`- **FX**: ativa Echo (Delay) e Reverb.`],a=document.createElement(`canvas`);a.width=r,a.height=t.height-30;let o=a.getContext(`2d`);o.fillStyle=`#18110d`,o.fillRect(0,0,r,a.height),o.strokeStyle=`rgba(251, 146, 60, 0.3)`,o.strokeRect(.5,.5,r-1,a.height-1),i.forEach((e,t)=>{let n=28+t*23;e.startsWith(`# `)?(o.font=`bold 18px monospace`,o.fillStyle=`#fdba74`):e.startsWith(`## `)?(o.font=`bold 15px monospace`,o.fillStyle=`#38bdf8`):e.startsWith(`- `)?(o.font=`14px monospace`,o.fillStyle=`#fed7aa`):(o.font=`14px monospace`,o.fillStyle=`#f8fafc`),o.fillText(e,18,n)}),n.fillStyle=`#291a12`,n.fillRect(0,0,t.width,30),n.fillStyle=`#fb923c`,n.font=`bold 13px monospace`,n.fillText(`● ● ●   dio@regie:~/casinha-02/SOUND_LOG.md  [RTA LIVE]`,14,20),n.drawImage(a,235,30);let s=n.createLinearGradient(0,370,0,75);s.addColorStop(0,`#22c55e`),s.addColorStop(.65,`#f59e0b`),s.addColorStop(1,`#ef4444`);let c=new wi(t);c.colorSpace=Fe;let l=0;function u(r){if(r-l<xf.screenUpdateInterval)return;l=r;let i=e.getState(),a=e.getFrequencies();n.fillStyle=`#120d0a`,n.fillRect(0,30,235,t.height-30),n.fillStyle=s;for(let e=0;e<14;e++){let t=.08;t=a?Math.max(.08,a[e]/255):i.isPlaying?.25+Math.abs(Math.sin(r*5+e*.6))*.55:.08+Math.abs(Math.sin(r*1.5+e*.4))*.06;let o=t*295,s=14+e*15;n.fillRect(s,370-o,11,o)}n.font=`bold 11px monospace`,n.fillStyle=`#fde68a`,n.fillText(i.songTitle.slice(0,26),14,394),n.fillStyle=i.isPlaying?`#4ade80`:`#94a3b8`,n.fillText(i.isPlaying?`▶ ON AIR`:`❚❚ PAUSE`,14,414),n.fillStyle=`#38bdf8`,n.fillText(`${i.effectiveBpm} BPM`,110,414),n.fillStyle=i.echoEnabled?`#f59e0b`:`#64748b`,n.fillText(`ECHO:${i.echoEnabled?`ON`:`OFF`}`,14,434),n.fillStyle=i.reverbEnabled?`#e879f9`:`#64748b`,n.fillText(`REV:${i.reverbEnabled?`ON`:`OFF`}`,110,434),c.needsUpdate=!0}return u(1),{texture:c,update:u}}function Rf(){let e=document.createElement(`canvas`);e.width=512,e.height=192;let t=e.getContext(`2d`),n=new wi(e);n.colorSpace=Fe;function r(e){t.fillStyle=`#07101d`,t.fillRect(0,0,512,192),t.strokeStyle=`#38bdf8`,t.lineWidth=4,t.strokeRect(4,4,504,184),t.fillStyle=`#0f253e`,t.fillRect(8,8,496,36),t.fillStyle=`#38bdf8`,t.font=`bold 17px monospace`;let r=`${String(e.songIndex).padStart(2,`0`)}/${String(e.songCount).padStart(2,`0`)} · ${e.songTitle}`;t.fillText(r.slice(0,27),16,31),t.fillStyle=`#fbbf24`,t.textAlign=`right`,t.fillText(`${e.effectiveBpm} BPM`,494,31),t.textAlign=`start`;let i=[`#38bdf8`,`#fbbf24`,`#34d399`,`#e879f9`];[...e.channels.map((e,t)=>({label:e.active?e.label.slice(0,6):`LIVRE`,val:e.level,col:e.active?i[t]:`#334155`,text:e.active?`${Math.round(e.level*100)}%`:`---`})),{label:`TEMPO`,val:e.tempoNorm,col:`#fb923c`,text:`${Math.round((bf.tempoMinMultiplier+e.tempoNorm)*100)}%`},{label:`MASTER`,val:e.masterLevel,col:`#22c55e`,text:`${Math.round(e.masterLevel*100)}%`}].forEach((e,n)=>{let r=16+n*81;t.fillStyle=`#1e293b`,t.fillRect(r,54,70,22),t.fillStyle=e.col,t.fillRect(r,54,70*e.val,22),t.fillStyle=`#e2e8f0`,t.font=`bold 12px monospace`,t.fillText(e.label,r,92),t.fillStyle=`#94a3b8`,t.fillText(e.text,r,108)});let a=e.timbreMode===`ORIGINAL`?`TIMBRE: ORIG`:`TIMBRE: ${Tf[e.timbreMode]||e.timbreMode}`;[{label:e.isPlaying?`▶ ON AIR`:`❚❚ PAUSE`,active:e.isPlaying,col:`#22c55e`,x:16,w:112},{label:a,active:e.timbreMode!==`ORIGINAL`,col:`#38bdf8`,x:136,w:146},{label:`ECHO:${e.echoEnabled?`ON`:`OFF`}`,active:e.echoEnabled,col:`#f59e0b`,x:290,w:100},{label:`REV:${e.reverbEnabled?`ON`:`OFF`}`,active:e.reverbEnabled,col:`#d946ef`,x:398,w:98}].forEach(e=>{t.fillStyle=e.active?e.col:`#1e293b`,t.fillRect(e.x,124,e.w,48),t.fillStyle=e.active?`#07101d`:`#94a3b8`,t.font=`bold 14px monospace`,t.fillText(e.label,e.x+8,153)}),n.needsUpdate=!0}return{texture:n,refresh:r}}function zf(e,t,n=`#090d16`){let r=document.createElement(`canvas`);r.width=256,r.height=128;let i=r.getContext(`2d`);i.fillStyle=t,i.fillRect(0,0,256,128),i.strokeStyle=`rgba(255,255,255,0.45)`,i.lineWidth=8,i.strokeRect(6,6,244,116),i.fillStyle=n,i.font=`bold 38px monospace`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,128,66);let a=new wi(r);return a.colorSpace=Fe,a}function Bf(e,t,n=`#cbd5e1`){let r=e.getContext(`2d`);r.fillStyle=`#0f172a`,r.fillRect(0,0,e.width,e.height),r.strokeStyle=n,r.lineWidth=4,r.strokeRect(4,4,e.width-8,e.height-8),r.fillStyle=n,r.font=`bold 36px monospace`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(t,e.width/2,e.height/2+2)}function Vf(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=96,Bf(n,e,t);let r=new wi(n);r.colorSpace=Fe;function i(e,i=t){Bf(n,e,i),r.needsUpdate=!0}return{texture:r,updateLabel:i}}function Hf(){let e=If(jf()),{roomScene:t,doorPivot:n,doorHitMeshes:r,doorRingMat:i}=rd(vf),a=new Yo(yf.studioSpot,1.15,6.5);a.position.set(2.15,2.55,.45),t.add(a);let o=new X(new Oi(1.6,32),new Q({color:yf.rugOuter,roughness:.95}));o.rotation.x=-Math.PI/2,o.position.set(0,.008,.35);let s=new X(new Oi(1.38,32),new Q({color:yf.rugInner,roughness:.95}));s.rotation.x=-Math.PI/2,s.position.set(0,.012,.35),t.add(o,s);let c=new Z(.08,.72,.72),l=new Q({color:yf.foamDark,roughness:.95,flatShading:!0}),u=new Q({color:yf.foamWarm,roughness:.9,flatShading:!0});[-1.4,-.45,.5,1.45].forEach((e,n)=>{let r=new X(c,n%2==0?l:u);r.position.set(3.44,2.85,e+.45),t.add(r)});let d=new Tn;d.position.set(-3.38,1.98,.45),d.rotation.y=Math.PI/2,t.add(d);let f=new X(new Z(3.85,2.25,.14),new Q({color:yf.bezel,roughness:.4,metalness:.3}));d.add(f);let p=Lf(e),m=new X(new Ya(3.62,2.04),new Br({map:p.texture}));m.position.z=.075,d.add(m);let h=new Yo(yf.screenGlow,.95,4.5);h.position.set(-2.6,1.98,.45),t.add(h);let g=new X(new Z(1.42,.14,4.8),new Q({color:yf.deskWood,roughness:.7}));g.position.set(2.8,1.05,.45),t.add(g);let _=new Z(1.15,1,.12),v=new Q({color:yf.foamDark,metalness:.5});[-1.65,2.55].forEach(e=>{let n=new X(_,v);n.position.set(2.85,.5,e),t.add(n)});let y=[],b=new Z(.42,.68,.38),x=new Q({color:1120295,roughness:.6}),S=new ki(.05,.05,.03,16),C=new Q({color:0xf59e0b,metalness:.6}),w=new ki(.12,.1,.04,20),T=new Q({color:3359061,roughness:.4});[-1.55,2.45].forEach(e=>{let n=new Tn;n.position.set(2.95,1.46,e),n.rotation.y=e<0?.25:-.25;let r=new X(b,x),i=new X(S,C);i.rotation.z=Math.PI/2,i.position.set(-.21,.16,0);let a=new X(w,T);a.rotation.z=Math.PI/2,a.position.set(-.21,-.1,0),n.add(r,i,a),t.add(n),y.push(a)});let E=new Tn;E.position.set(2.76,1.26,.45),E.rotation.z=.34,t.add(E);let D=new X(new Z(1.06,.14,2.08),new Q({color:yf.mixerChassis,roughness:.45,metalness:.35}));E.add(D);let O=new Z(1.1,.16,.05),k=new Q({color:yf.mixerTrim,roughness:.5}),A=new X(O,k);A.position.z=-1.05;let j=new X(O,k);j.position.z=1.05,E.add(A,j);let M=Rf(),N=new X(new Z(.32,.015,.86),new Q({color:988970}));N.position.set(.28,.072,.54),E.add(N);let P=new X(new Ya(.82,.28),new Br({map:M.texture}));P.rotation.order=`YXZ`,P.rotation.y=-Math.PI/2,P.rotation.x=-Math.PI/2,P.position.set(.28,.081,.54),E.add(P);let F=[D,A,j,N,P],I=-.28,L=.3,R=[],ee=new Z(.6,.008,.018),te=new Br({color:329743}),ne=new Ya(.155,.065),re=new Z(.065,.042,.048),ie=new Z(.68,.08,.14),z=new Br({visible:!1});Df.forEach(e=>{let t=new X(ee,te);t.position.set(.01,.072,e.z),E.add(t);let n=Vf(e.label,e.accent),r=new X(ne,new Br({map:n.texture}));r.rotation.order=`YXZ`,r.rotation.y=-Math.PI/2,r.rotation.x=-Math.PI/2,r.position.set(-.39,.073,e.z),E.add(r);let i=new Q({color:e.capColor,emissive:e.capColor,emissiveIntensity:.2,roughness:.3}),a=new X(re,i);a.position.set(G.lerp(I,L,bf.defaultChannelLevel),.092,e.z),E.add(a);let o=new X(ie,z);o.position.set(.01,.09,e.z),E.add(o);let s={key:e.key,label:e.label,baseAccent:e.accent,dynamicLabel:n,cap:a,capMat:i,hitZone:o,minX:I,maxX:L};o.userData.fader=s,a.userData.fader=s,R.push(s)});let ae=[],oe=[],se=new Z(.16,.04,.22),ce=new Ya(.2,.14);Of.forEach(e=>{let t=new Tn;t.position.set(e.x,.088,e.z);let n=new Q({color:e.color,emissive:e.emissive,emissiveIntensity:.35,roughness:.35}),r=new X(se,n);t.add(r);let i=zf(e.label,e.hex,`#07101d`),a=new X(ce,new Br({map:i}));a.rotation.order=`YXZ`,a.rotation.y=-Math.PI/2,a.rotation.x=-Math.PI/2,a.position.y=.021,t.add(a),E.add(t);let o={controlId:e.id,controlHint:e.hint,group:t,baseY:.088,mat:n};r.userData.control=o,a.userData.control=o,ae.push(r,a),oe.push(o)});let le=[],ue=new Tn;ue.position.set(2.85,1.24,-.96),ue.userData.baseY=1.24;let de=new X(new Z(.3,.24,.4),new Q({color:988970,metalness:.5,roughness:.4})),fe=new X(new $a(.055,.014,8,16),new Q({color:yf.screenGlow,emissive:yf.foamWarm,emissiveIntensity:.5}));fe.rotation.y=Math.PI/2,fe.position.set(-.155,0,-.08);let pe=fe.clone();pe.position.set(-.155,0,.08),ue.add(de,fe,pe),t.add(ue);let me=new Tn;me.position.set(2.85,1.28,1.88),me.userData.baseY=1.28;let he=new X(new Z(.34,.32,.44),new Q({color:yf.foamDark,metalness:.4,roughness:.5})),ge=new X(new Z(.02,.14,.34),new Br({color:3718648}));ge.position.set(-.175,.02,0),me.add(he,ge),t.add(me);let _e=new X(new Z(.52,.1,2.2),new Q({color:vf.trimColor,roughness:.7}));_e.position.set(3.22,2.22,.45),t.add(_e);let ve=new Tn;ve.position.set(3.1,2.37,.45),ve.userData.baseY=2.37,ve.rotation.y=Math.PI/2;let ye=new X(new $a(.16,.022,10,24,Math.PI),new Q({color:0xf59e0b,roughness:.35,metalness:.3})),be=new ki(.075,.075,.055,18),xe=new ki(.078,.078,.025,18),Se=new Q({color:1120295,roughness:.4}),Ce=new Q({color:3621201,roughness:.85}),we=new X(be,Se);we.rotation.z=Math.PI/2,we.position.set(.16,-.02,0);let Te=new X(xe,Ce);Te.rotation.z=Math.PI/2,Te.position.set(.125,-.02,0);let Ee=new X(be,Se);Ee.rotation.z=Math.PI/2,Ee.position.set(-.16,-.02,0);let De=new X(xe,Ce);De.rotation.z=Math.PI/2,De.position.set(-.125,-.02,0),ve.add(ye,we,Te,Ee,De),t.add(ve);let Oe=[ue,me,ve];Oe.forEach((e,t)=>{let n=kf[t],r=new q(1.25,1.85,e.position.z+.35),i=new q(3,e.position.y,e.position.z+.35);e.traverse(t=>{t.isMesh&&(t.userData.project=n,t.userData.parentGroup=e,t.userData.focusPos=r,t.userData.lookAtPos=i,le.push(t))})});function ke(){let t=e.getState();M.refresh(t),R.forEach(e=>{if(e.key.startsWith(`ch`)){let n=Number(e.key.replace(`ch`,``)),r=t.channels[n];e.cap.position.x=G.lerp(e.minX,e.maxX,r.level),e.label=r.active?`CH${n+1} (${r.label})`:`CH${n+1} (Livre)`,e.dynamicLabel.updateLabel(r.active?r.label:`---`,r.active?e.baseAccent:`#475569`)}else e.key===`tempo`?(e.cap.position.x=G.lerp(e.minX,e.maxX,t.tempoNorm),e.label=`TEMPO (${t.effectiveBpm} BPM)`):e.key===`master`&&(e.cap.position.x=G.lerp(e.minX,e.maxX,t.masterLevel),e.label=`MASTER`)}),oe.forEach(e=>{let n=!1;e.controlId===`PLAY_PAUSE`&&(n=t.isPlaying),e.controlId===`CYCLE_TIMBRE`&&(n=t.timbreMode!==`ORIGINAL`),e.controlId===`TOGGLE_ECHO`&&(n=t.echoEnabled),e.controlId===`TOGGLE_REVERB`&&(n=t.reverbEnabled),e.mat.emissiveIntensity=n?.95:.28})}ke();function B(t,n){let r=E.worldToLocal(n.clone()),i=G.clamp((r.x-t.minX)/(t.maxX-t.minX),0,1),a=e.setFaderValue(t.key,i);return t.cap.position.x=G.lerp(t.minX,t.maxX,a.norm),ke(),a.text}function Ae(t){if(t===`PLAY_PAUSE`){let t=e.togglePlay();return ke(),t?`Música iniciada (▶)`:`Música em pausa (❚❚)`}if(t===`PREV_SONG`){let t=e.changeSong(-1);return ke(),`Música selecionada: ${t.title} (${t.bpm} BPM)`}if(t===`NEXT_SONG`){let t=e.changeSong(1);return ke(),`Música selecionada: ${t.title} (${t.bpm} BPM)`}if(t===`CYCLE_TIMBRE`){let t=e.cycleLeadTimbre();return ke(),`Timbre principal: ${t}`}if(t===`TOGGLE_ECHO`){let t=e.toggleEcho();return ke(),`Efeito Echo (Delay): ${t?`ATIVADO`:`DESATIVADO`}`}if(t===`TOGGLE_REVERB`){let t=e.toggleReverb();return ke(),`Efeito Reverb (Sala): ${t?`ATIVADO`:`DESATIVADO`}`}return``}let je=new Mr,Me=new q,V=new q,Ne=new Dt;function H(){return E.updateMatrixWorld(!0),E.getWorldPosition(V),E.getWorldQuaternion(Ne),Me.set(0,1,0).applyQuaternion(Ne).normalize(),je.setFromNormalAndCoplanarPoint(Me,V),je}let Pe=!1;function Fe(t,r,i=null,a=!1,o=null,s=null){e.updateAudioClock(r),p.update(t);let c=e.getState();if(c.isPlaying){let e=1+Math.abs(Math.sin(t*11))*.14*c.masterLevel;for(let t=0;t<y.length;t++)y[t].scale.set(1,e,e);Pe=!0}else if(Pe){for(let e=0;e<y.length;e++)y[e].scale.set(1,1,1);Pe=!1}let l=1-Math.exp(-10*r),u=1-Math.exp(-16*r);for(let e=0;e<Oe.length;e++){let t=Oe[e],n=t===i?xf.hoverScale:1;if(Math.abs(t.scale.x-n)>5e-4){let e=G.lerp(t.scale.x,n,l);t.scale.set(e,e,e),t.position.y=t.userData.baseY+(e-1)*.14}}let d=o?o.userData.control:null;for(let e=0;e<oe.length;e++){let t=oe[e],n=t===d?t.baseY+.012:t.baseY;Math.abs(t.group.position.y-n)>2e-4&&(t.group.position.y=G.lerp(t.group.position.y,n,u))}for(let e=0;e<R.length;e++){let t=R[e],n=t===s?.85:.2;t.capMat.emissiveIntensity!==n&&(t.capMat.emissiveIntensity=n)}let f=a?xf.doorOpenAngle:0;Math.abs(n.rotation.y-f)>5e-4&&(n.rotation.y=G.lerp(n.rotation.y,f,l))}return{scene:t,views:Sf,monitorFocus:Cf,mixerFocus:wf,monitorMeshes:[m,f],mixerBodyMeshes:F,doorHitMeshes:r,doorRingMat:i,interactiveObjects:le,mixerControls:ae,mixerFaders:R,getMixerSurfacePlane:H,onFaderDrag:B,onControlClick:Ae,onEnter:()=>{e.start(),ke()},onExit:()=>{e.stop(),ke()},update:Fe}}var Uf={wallColor:0xdfd5c5,floorColor:9398345,ceilingColor:7031861,trimColor:4862498,signText:`CASINHA 03 · ART GALLERY`,signBorder:`#10b981`,lampColor:0xffdfba},Wf={rugOuter:417606,rugInner:0xb45309,easelWood:6044193,goldFrame:0xb45309,matBoard:0xfaf6ee,trackMetal:1976635,bracketMetal:988970,ledStrip:0xfffbeb,galleryLight:0xffedd5,canvasPaper:`#faf6ee`},Gf={hoverScale:1.06,doorOpenAngle:.52},Kf={CENTER:{camPos:new q(0,1.85,.45),lookAt:new q(0,1.85,-3.2),leftLabel:`◀ Tela & Info`,rightLabel:`Galeria ▶`,hint:`Clica na porta para sair ou explora a Tela de Pintura e a Galeria`},LEFT:{camPos:new q(.25,1.94,0),lookAt:new q(-3.4,1.94,0),leftLabel:null,rightLabel:`Porta ▶`,hint:`Clica no Quadro em Branco para pintar ou na Moldura para ler`},RIGHT:{camPos:new q(-.45,1.95,.35),lookAt:new q(3.4,1.95,.35),leftLabel:`◀ Porta`,rightLabel:null,hint:`Galeria de Desenhos — clica num quadro para ver de perto`}},qf={camPos:new q(-1.45,1.94,-1.12),lookAt:new q(-3.4,1.94,-1.12)},Jf={camPos:new q(-1.35,1.94,1.12),lookAt:new q(-3.38,1.94,1.12)},Yf=[{z:-1.45,url:`./images/art/img1.jpg`,isPortrait:!0,frameW:1.12,frameH:1.48,frameColor:4862498},{z:.25,url:`./images/art/img2.jpg`,isPortrait:!1,frameW:1.56,frameH:1.16,frameColor:9584654},{z:2.02,url:`./images/art/img3.jpg`,isPortrait:!1,frameW:1.56,frameH:1.16,frameColor:4862498}],Xf=[{id:`art-ice-leaf`,tag:`Lápis de Cor · Textura & Transparência`,title:`Folha no Gelo`,role:`Desenho manual a lápis de cor`,desc:`Estudo de transparência, refração de luz e contraste térmico entre uma folha orgânica preservada no interior de um cubo de gelo a derreter.`,tech:[`Lápis de Cor`,`Transparência`,`Textura Orgânica`],link:``},{id:`art-still-life`,tag:`Observação · Luz & Sombra`,title:`Natureza-Morta com Candeeiro`,role:`Estudo de iluminação direcional e volume`,desc:`Composição de objetos do quotidiano focada na incidência de luz quente, gradação tonal sobre superfícies curvas e projeção de sombras.`,tech:[`Luz & Sombra`,`Volume`,`Observação Direta`],link:``},{id:`art-chess-knight`,tag:`Perspetiva · Contraste & Composição`,title:`O Cavaleiro no Tabuleiro`,role:`Ilustração a lápis de cor`,desc:`Construção em perspetiva de um tabuleiro de xadrez com foco dramático de luz central e contraste escuro — ligando o desenho manual ao universo do xadrez.`,tech:[`Perspetiva`,`Contraste Tonal`,`Composição`],link:``}];function Zf(){let e=document.createElement(`canvas`);e.width=560,e.height=680;let t=e.getContext(`2d`);t.fillStyle=Wf.canvasPaper,t.fillRect(0,0,e.width,e.height),t.strokeStyle=`#b45309`,t.lineWidth=4,t.strokeRect(24,24,e.width-48,e.height-48),t.fillStyle=`#047857`,t.font=`bold 18px monospace`,t.fillText(`CASINHA 03 · ATELIER DE ARTE`,48,72),t.fillStyle=`#1e293b`,t.font=`bold 30px Georgia, serif`,t.fillText(`O Olhar Criativo`,48,114),t.strokeStyle=`#d97706`,t.lineWidth=2,t.beginPath(),t.moveTo(48,134),t.lineTo(260,134),t.stroke(),[`Além da programação e do som,`,`o desenho e a ilustração fazem`,`parte da forma como observo o`,`mundo, a luz e a perspetiva.`,``,`Nesta casinha podes:`,``,`1. Pintar no Quadro ao lado:`,`   Clica na tela em branco para`,`   abrir os pincéis, escolher`,`   cores e deixar a tua marca`,`   na parede do atelier.`,``,`2. Visitar a Galeria (▶):`,`   Vira a câmara para a direita`,`   e clica nos meus desenhos`,`   para ver detalhes.`].forEach((e,n)=>{let r=178+n*27;e.startsWith(`1.`)||e.startsWith(`2.`)?(t.fillStyle=`#9a3412`,t.font=`bold 20px Georgia, serif`):(t.fillStyle=`#334155`,t.font=`19px Georgia, serif`),t.fillText(e,48,r)});let n=new wi(e);return n.colorSpace=Fe,n}function Qf(e,t){let n=document.createElement(`canvas`);n.width=t?512:768,n.height=t?768:512;let r=n.getContext(`2d`);r.fillStyle=`#ede6d8`,r.fillRect(0,0,n.width,n.height);let i=new wi(n);i.colorSpace=Fe;let a=new Image;return a.onload=()=>{r.clearRect(0,0,n.width,n.height);let e=Math.max(n.width/a.width,n.height/a.height),t=a.width*e,o=a.height*e,s=(n.width-t)/2,c=(n.height-o)/2;r.drawImage(a,s,c,t,o),i.needsUpdate=!0},a.src=e,i}function $f(e){let t=document.createElement(`canvas`);t.width=512,t.height=80;let n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,t.height);r.addColorStop(0,`#f59e0b`),r.addColorStop(.5,`#d97706`),r.addColorStop(1,`#b45309`),n.fillStyle=r,n.fillRect(0,0,t.width,t.height),n.strokeStyle=`#451a03`,n.lineWidth=4,n.strokeRect(6,6,t.width-12,t.height-12);let i=28;for(n.font=`bold ${i}px Georgia, serif`;n.measureText(e).width>t.width-44&&i>16;)i-=2,n.font=`bold ${i}px Georgia, serif`;n.fillStyle=`#1c0a00`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,t.width/2,t.height/2+1);let a=new wi(t);return a.colorSpace=Fe,a}function ep(){let{roomScene:e,doorPivot:t,doorHitMeshes:n,doorRingMat:r}=rd(Uf),i=new X(new Oi(1.6,32),new Q({color:Wf.rugOuter,roughness:.95}));i.rotation.x=-Math.PI/2,i.position.set(0,.008,.35);let a=new X(new Oi(1.36,32),new Q({color:Wf.rugInner,roughness:.95}));a.rotation.x=-Math.PI/2,a.position.set(0,.012,.35),e.add(i,a);let o=document.querySelector(`#paint-canvas`),s=o.getContext(`2d`),c=new wi(o);c.colorSpace=Fe;let l=!1;function u(e=!0){s.fillStyle=Wf.canvasPaper,s.fillRect(0,0,o.width,o.height),s.strokeStyle=`rgba(180, 165, 145, 0.14)`,s.lineWidth=1,s.beginPath();for(let e=0;e<o.width;e+=16)s.moveTo(e,0),s.lineTo(e,o.height);s.stroke(),e&&(s.fillStyle=`#94a3b8`,s.font=`bold 26px Georgia, serif`,s.textAlign=`center`,s.fillText(`Tela em Branco`,o.width/2,o.height/2-12),s.font=`18px monospace`,s.fillText(`(Clica aqui para abrir os pincéis e pintar)`,o.width/2,o.height/2+22),s.textAlign=`start`),c.needsUpdate=!0}u(!0);let d=`brush`,f=`#1e293b`,p=8,m=!1,h=0,g=0;function _(e){let t=o.getBoundingClientRect();return{x:(e.clientX-t.left)*(o.width/t.width),y:(e.clientY-t.top)*(o.height/t.height)}}o.addEventListener(`pointerdown`,e=>{l||(l=!0,u(!1)),m=!0;let t=_(e);h=t.x,g=t.y,s.beginPath(),s.arc(h,g,p/2,0,Math.PI*2),s.fillStyle=d===`eraser`?Wf.canvasPaper:f,s.fill(),c.needsUpdate=!0}),o.addEventListener(`pointermove`,e=>{if(!m)return;let t=_(e);s.beginPath(),s.moveTo(h,g),s.lineTo(t.x,t.y),s.strokeStyle=d===`eraser`?Wf.canvasPaper:f,s.lineWidth=p,s.lineCap=`round`,s.lineJoin=`round`,s.stroke(),h=t.x,g=t.y,c.needsUpdate=!0}),window.addEventListener(`pointerup`,()=>{m=!1});let v=document.querySelectorAll(`.paint-tool`);v.forEach(e=>{e.addEventListener(`click`,()=>{v.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),d=e.dataset.tool})});let y=document.querySelectorAll(`.color-swatch`),b=document.querySelector(`#paint-color-picker`);y.forEach(e=>{e.addEventListener(`click`,()=>{y.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),f=e.dataset.color,b.value=f,d=`brush`,v.forEach(e=>e.classList.toggle(`active`,e.dataset.tool===`brush`))})}),b.addEventListener(`input`,e=>{y.forEach(e=>e.classList.remove(`active`)),f=e.target.value,d=`brush`,v.forEach(e=>e.classList.toggle(`active`,e.dataset.tool===`brush`))});let x=document.querySelector(`#paint-size`),S=document.querySelector(`#paint-size-val`);x.addEventListener(`input`,e=>{p=Number(e.target.value),S.textContent=`${p}px`}),document.querySelector(`#paint-clear-btn`).addEventListener(`click`,()=>{l=!1,u(!0)});let C=new Tn;C.position.set(-3.38,1.94,1.12),C.rotation.y=Math.PI/2,e.add(C);let w=new Q({color:Wf.easelWood,roughness:.7}),T=new X(new Z(2.26,1.62,.1),w);C.add(T);let E=new X(new Ya(2.1,1.47),new Br({map:c}));E.position.z=.055,C.add(E);let D=new X(new Z(2.35,.08,.24),w);D.position.set(0,-.84,.08),C.add(D);let O=new ki(.045,.045,.11,12);[0xdc2626,0xeab308,2450411,1483594].forEach((e,t)=>{let n=new X(O,new Q({color:e,roughness:.4}));n.position.set(-.75+t*.16,-.74,.1),C.add(n)});let k=[E,T],A=new Tn;A.position.set(-3.4,1.94,-1.12),A.rotation.y=Math.PI/2,e.add(A);let j=new Q({color:Wf.goldFrame,metalness:.45,roughness:.45}),M=new X(new Z(1.56,1.88,.09),j);A.add(M);let N=new X(new Ya(1.4,1.72),new Br({map:Zf()}));N.position.z=.05,A.add(N);let P=[N,M],F=new X(new Z(.14,.07,4.85),new Q({color:Wf.trackMetal,metalness:.65,roughness:.35}));F.position.set(3.28,3.35,.35),e.add(F);let I=new Z(.18,.045,.06),L=new Q({color:Wf.bracketMetal,metalness:.7});[-1.65,.35,2.35].forEach(t=>{let n=new X(I,L);n.position.set(3.41,3.36,t),e.add(n)});let R=new X(new Z(.07,.018,4.76),new Br({color:Wf.ledStrip}));R.position.set(3.28,3.306,.35),e.add(R);let ee=document.createElement(`canvas`);ee.width=512,ee.height=128;let te=ee.getContext(`2d`),ne=te.createLinearGradient(0,0,512,0);ne.addColorStop(0,`rgba(255, 237, 213, 0.0)`),ne.addColorStop(.18,`rgba(255, 237, 213, 0.28)`),ne.addColorStop(.5,`rgba(255, 244, 214, 0.36)`),ne.addColorStop(.82,`rgba(255, 237, 213, 0.28)`),ne.addColorStop(1,`rgba(255, 237, 213, 0.0)`),te.fillStyle=ne,te.fillRect(0,0,512,128);let re=te.createLinearGradient(0,0,0,128);re.addColorStop(0,`rgba(255, 255, 255, 1.0)`),re.addColorStop(.45,`rgba(255, 255, 255, 0.45)`),re.addColorStop(1,`rgba(255, 255, 255, 0.0)`),te.globalCompositeOperation=`destination-in`,te.fillStyle=re,te.fillRect(0,0,512,128),te.globalCompositeOperation=`source-over`;let ie=new wi(ee);ie.colorSpace=Fe;let z=new X(new Ya(4.76,.95),new Br({map:ie,transparent:!0,depthWrite:!1}));z.rotation.y=-Math.PI/2,z.position.set(3.485,2.82,.35),e.add(z);let ae=new Yo(Wf.galleryLight,2.2,8.5,1.1);ae.position.set(2.85,3.05,.35),e.add(ae);let oe=new Q({color:Wf.matBoard,roughness:.9}),se=new Z(.86,.12,.03),ce=new Q({color:Wf.goldFrame,metalness:.7,roughness:.3}),le=new Map,ue=[],de=[];Yf.forEach((t,n)=>{le.has(t.frameColor)||le.set(t.frameColor,new Q({color:t.frameColor,roughness:.6}));let r=new Tn;r.position.set(3.41,1.98,t.z),r.rotation.y=-Math.PI/2,r.userData.baseX=3.41;let i=new X(new Z(t.frameW,t.frameH,.08),le.get(t.frameColor));r.add(i);let a=new X(new Z(t.frameW-.14,t.frameH-.14,.09),oe);r.add(a);let o=Qf(t.url,t.isPortrait),s=new X(new Ya(t.frameW-.28,t.frameH-.28),new Q({map:o,roughness:.72,metalness:.05}));s.position.z=.048,r.add(s);let c=Xf[n],l=new Q({map:$f(c.title),metalness:.45,roughness:.35}),u=new X(se,[ce,ce,ce,ce,l,ce]);u.position.set(0,-(t.frameH/2)-.11,.02),r.add(u);let d=new q(1.55,1.98,t.z+.36),f=new q(3.41,1.98,t.z+.36);r.traverse(e=>{e.isMesh&&(e.userData.project=c,e.userData.parentGroup=r,e.userData.focusPos=d,e.userData.lookAtPos=f,ue.push(e))}),e.add(r),de.push(r)});function fe(e,n,r=null,i=!1){let a=1-Math.exp(-10*n);for(let e=0;e<de.length;e++){let t=de[e],n=t===r?Gf.hoverScale:1;if(Math.abs(t.scale.x-n)>5e-4){let e=G.lerp(t.scale.x,n,a);t.scale.set(e,e,e),t.position.x=t.userData.baseX-(e-1)*.45}}let o=i?Gf.doorOpenAngle:0;Math.abs(t.rotation.y-o)>5e-4&&(t.rotation.y=G.lerp(t.rotation.y,o,a))}return{scene:e,views:Kf,monitorFocus:qf,paintFocus:Jf,monitorMeshes:P,paintCanvasMeshes:k,doorHitMeshes:n,doorRingMat:r,interactiveObjects:ue,mixerControls:[],mixerFaders:[],mixerBodyMeshes:[],update:fe}}var tp={postWood:4863269,holeRing:5914152,holeReady:0xffd180,holeLocked:1709072,warmLight:0xffb74d,emblemBase:3359061,emblem1Core:3718648,emblem1Emissive:165063,emblem1Wire:8246268,emblem2Note:0xf59e0b,emblem2Emissive:0xb45309,emblem3Palette:0xd6a874,emblem3Brush:4862498},np=[{col:0xdc2626,x:-.09,y:.23},{col:0xeab308,x:0,y:.26},{col:2450411,x:.09,y:.22},{col:1483594,x:.08,y:.13}],rp=[{id:1,numberText:`01`,themeLabel:`CÓDIGO`,accentHex:`#38bdf8`,t:.3,side:1,name:`Casinha 01: Engenharia & Código`,roofColor:2845872,wallColor:0xd6b892,ready:!0},{id:2,numberText:`02`,themeLabel:`MÚSICA & SOM`,accentHex:`#fb923c`,t:.58,side:-1,name:`Casinha 02: Música & Engenharia de Som`,roofColor:0xc05621,wallColor:0xdec49b,ready:!0},{id:3,numberText:`03`,themeLabel:`ARTE`,accentHex:`#34d399`,t:.86,side:1,name:`Casinha 03: Arte & Ilustração`,roofColor:3114330,wallColor:0xd6b892,ready:!0}],ip=(()=>{let e=new Ai(.86,.65,4);return e.rotateY(Math.PI/4),{post:new ki(.11,.14,2,7),themeSign:new Z(.68,.2,.04),cabin:new Z(.95,1.05,.95),numberPlate:new Z(.32,.15,.025),roof:e,holeRing:new $a(.2,.035,8,20),holeCircle:new Oi(.19,20),peg:new ki(.025,.025,.28,6),emblemBase:new ki(.08,.11,.06,10),paintDot:new Qa(.026,8,8)}})(),ap={post:new Q({color:tp.postWood,roughness:.9}),holeRing:new Q({color:tp.holeRing,roughness:.8}),holeReady:new Br({color:tp.holeReady}),holeLocked:new Br({color:tp.holeLocked}),emblemBase:new Q({color:tp.emblemBase,metalness:.6,roughness:.4})};function op(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=128;let r=n.getContext(`2d`);r.fillStyle=`#2b1b10`,r.fillRect(0,0,256,128),r.strokeStyle=t,r.lineWidth=10,r.strokeRect(8,8,240,112),r.fillStyle=`#fef3c7`,r.font=`bold 72px monospace`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,128,68);let i=new wi(n);return i.colorSpace=Fe,i}function sp(e,t){let n=document.createElement(`canvas`);n.width=384,n.height=112;let r=n.getContext(`2d`);r.fillStyle=`#3b2618`,r.fillRect(0,0,384,112),r.strokeStyle=t,r.lineWidth=7,r.strokeRect(7,7,370,98),r.fillStyle=`#fffbeb`,r.font=`bold 34px monospace`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,192,58);let i=new wi(n);return i.colorSpace=Fe,i}function cp(e){let t=new Tn;t.position.set(0,1.24,0);let n=new X(ip.emblemBase,ap.emblemBase);if(t.add(n),e===1){let e=new X(new Z(.18,.18,.18),new Q({color:tp.emblem1Core,emissive:tp.emblem1Emissive,emissiveIntensity:.6,flatShading:!0}));e.position.y=.18,e.rotation.set(.4,.6,.2);let n=new X(new Z(.28,.28,.28),new Br({color:tp.emblem1Wire,wireframe:!0}));n.position.y=.18,n.rotation.set(.4,.6,.2),t.add(e,n)}else if(e===2){let e=new Q({color:tp.emblem2Note,emissive:tp.emblem2Emissive,emissiveIntensity:.45,metalness:.4,roughness:.3}),n=new X(new Qa(.085,10,8),e);n.scale.set(1.25,.85,.8),n.rotation.z=.35,n.position.set(-.04,.11,0);let r=new X(new ki(.018,.018,.3,8),e);r.position.set(.045,.24,0);let i=new X(new Z(.12,.045,.025),e);i.rotation.z=-.35,i.position.set(.095,.36,0),t.add(n,r,i)}else if(e===3){let e=new X(new ki(.18,.18,.03,14),new Q({color:tp.emblem3Palette,roughness:.75}));e.scale.set(1.2,1,.9),e.rotation.x=Math.PI/2.4,e.position.set(0,.18,0),t.add(e),np.forEach(e=>{let n=new X(ip.paintDot,new Q({color:e.col,roughness:.4}));n.position.set(e.x,e.y,.03),t.add(n)});let n=new X(new ki(.01,.016,.36,6),new Q({color:tp.emblem3Brush}));n.rotation.z=-.55,n.position.set(.03,.2,.045),t.add(n)}return t}function lp(e,t){let n=new q(0,1,0),r=new q,i=new q,a=new q,o=new q,s=new q,c=[],l=[];return rp.forEach(u=>{t.getPointAt(u.t,a),t.getTangentAt(u.t,r).normalize(),i.crossVectors(r,n).normalize(),o.copy(a).addScaledVector(i,u.side*2.55);let d=new Tn;d.position.set(o.x,0,o.z),s.copy(a).addScaledVector(r,-1.6),d.lookAt(s.x,0,s.z);let f=new X(ip.post,ap.post);f.position.y=1,f.castShadow=!0,d.add(f);let p=new X(ip.themeSign,new Q({map:sp(u.themeLabel,u.accentHex),roughness:.65}));p.position.set(0,1.42,.13),p.castShadow=!0,d.add(p);let m=new Tn;m.position.y=2.35,d.add(m);let h=new Q({color:u.wallColor,roughness:.8,flatShading:!0}),g=new X(ip.cabin,h);g.castShadow=!0,g.receiveShadow=!0,m.add(g);let _=new X(ip.numberPlate,new Q({map:op(u.numberText,u.accentHex),roughness:.55}));_.position.set(0,.405,.485),m.add(_);let v=new Q({color:u.roofColor,roughness:.7,flatShading:!0}),y=new X(ip.roof,v);y.position.y=.82,y.castShadow=!0,m.add(y),m.add(cp(u.id));let b=new X(ip.holeRing,ap.holeRing);b.position.set(0,.08,.48),m.add(b);let x=u.ready?ap.holeReady:ap.holeLocked,S=new X(ip.holeCircle,x);S.position.set(0,.08,.478),m.add(S);let C=new X(ip.peg,ap.post);C.rotation.x=Math.PI/2,C.position.set(0,-.22,.6),m.add(C);let w=new Yo(tp.warmLight,u.ready?1.2:.2,3.5);w.position.set(0,.08,.65),m.add(w),e.add(d),d.updateMatrixWorld(!0);let T=new q(0,.08,.48);S.localToWorld(T);let E={...u,group:d,bodyGroup:m,holeMat:x,warmLight:w,holeWorldPos:T};[m,p].forEach(e=>{e.traverse(e=>{e.isMesh&&(e.userData.house=E,c.push(e))})}),l.push(E)}),{houses:l,clickableExteriors:c,interiors:{1:fd(),2:Hf(),3:ep()}}}var up={youtube:{label:`YouTube`,handle:`@DioCreative`,url:`https://www.youtube.com/@DioCreat1ve`},linkedin:{label:`LinkedIn`,handle:`Diogo Pinto`,url:`https://www.linkedin.com/in/diogo-c-759945259/`},about:{tag:`Sobre Mim`,title:`Olá, eu sou o Diogo!`,paragraphs:[`Sou estudante de Engenharia Informática e um criador multidisciplinar que gosta de perceber como tudo funciona por dentro — desde circuitos lógicos e código até ao som ao vivo e ao desenho.`,`Esta floresta representa as três áreas que mais me definem: a programação e o desenvolvimento de sistemas (Casinha 01), a engenharia de som, mistura ao vivo e música no geral (Casinha 02) e a arte e ilustração (Casinha 03).`,`Se tens alguma ideia de projeto, sugestão ou queres simplesmente deixar uma nota da tua passagem por aqui, usa o mural de pedidos ao lado! :)`]}},dp={woodDark:4862498,woodFrame:6044968,cork:0xb08456,roof:3104310,lamp:0xffd8a8,waitingBirdBody:3900150,waitingBirdWing:1976635,waitingBirdBeak:0xf4c430,waitingBirdEye:1118481},fp={pathEndT:.992,pathLookBackT:.92,waitingBirdLocal:new q(.24,2.78,.01),guidePerchLocal:new q(-.22,2.78,.01)},pp=[{x:.14,y:1.36,rot:.05,pinCol:1483594},{x:.43,y:1.35,rot:-.04,pinCol:2450411},{x:.72,y:1.36,rot:.03,pinCol:0xdc2626},{x:1.01,y:1.35,rot:-.05,pinCol:9647082}],mp={cardHoverScale:1.07,cardHoverZOffset:.015,cardHoverLerp:12},hp=`floresta_portfolio_requests_v1`,gp=[{author:`Visitante`,text:`Adorei a mesa de som na Casinha 02!`,color:`#fef08a`},{author:`Explorador`,text:`Faz mais vídeos de eletrónica no canal!`,color:`#bae6fd`}],_p=new Qa(.024,10,10),vp=new Ya(.26,.26),yp=new Map;function bp(e,t,n,r,i=0xdc2626){yp.has(i)||yp.set(i,new Q({color:i,roughness:.3,metalness:.2}));let a=new X(_p,yp.get(i));a.position.set(t,n,r+.014),e.add(a)}function xp(){let e=document.createElement(`canvas`);e.width=800,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#2b1b10`,t.fillRect(0,0,e.width,e.height),t.strokeStyle=`#d97706`,t.lineWidth=6,t.strokeRect(10,10,e.width-20,e.height-20),t.fillStyle=`#fef3c7`,t.font=`bold 34px Georgia, serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`FIM DO TRILHO · SOBRE MIM & PEDIDOS`,e.width/2,e.height/2+2);let n=new wi(e);return n.colorSpace=Fe,n}function Sp(){let e=document.createElement(`canvas`);e.width=560,e.height=680;let t=e.getContext(`2d`);t.fillStyle=`#fcf8f0`,t.fillRect(0,0,e.width,e.height),t.strokeStyle=`rgba(148, 163, 184, 0.25)`,t.lineWidth=1.5,t.beginPath();for(let n=135;n<e.height-50;n+=34)t.moveTo(36,n),t.lineTo(e.width-36,n);t.stroke(),t.strokeStyle=`rgba(239, 68, 68, 0.35)`,t.lineWidth=2,t.beginPath(),t.moveTo(54,24),t.lineTo(54,e.height-24),t.stroke(),t.fillStyle=`#1e293b`,t.font=`bold 34px Georgia, serif`,t.fillText(up.about.title,72,76),t.fillStyle=`#047857`,t.font=`bold 17px monospace`,t.fillText(`ENGENHARIA · SOM · ARTE`,72,108),t.fillStyle=`#334155`,t.font=`22px Georgia, serif`,[`Estudante de Engenharia`,`Informática, técnico de som`,`ao vivo e ilustrador.`,``,`Criei esta floresta para`,`juntar código, música e arte`,`num só lugar interativo.`,``,`Explora as 3 casinhas pelo`,`caminho ou deixa um pedido`,`no mural ao lado!`].forEach((e,n)=>{t.fillText(e,72,162+n*34)}),t.fillStyle=`#b45309`,t.font=`bold 18px monospace`,t.fillText(`[ Clica na folha para ler tudo ↗ ]`,72,e.height-34);let n=new wi(e);return n.colorSpace=Fe,n}function Cp(e){let t=document.createElement(`canvas`);t.width=512,t.height=192;let n=t.getContext(`2d`),r=e===`youtube`,i=r?up.youtube:up.linkedin;n.fillStyle=r?`#fef2f2`:`#eff6ff`,n.fillRect(0,0,t.width,t.height),n.strokeStyle=r?`#dc2626`:`#2563eb`,n.lineWidth=8,n.strokeRect(8,8,t.width-16,t.height-16),n.fillStyle=r?`#dc2626`:`#1d4ed8`,n.beginPath(),n.roundRect(28,42,108,108,20),n.fill(),n.fillStyle=`#ffffff`,r?(n.beginPath(),n.moveTo(68,70),n.lineTo(106,96),n.lineTo(68,122),n.closePath(),n.fill()):(n.font=`bold 62px sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`in`,82,98),n.textAlign=`start`,n.textBaseline=`alphabetic`),n.fillStyle=r?`#991b1b`:`#1e3a8a`,n.font=`bold 34px sans-serif`,n.fillText(i.label,158,86),n.fillStyle=`#334155`,n.font=`bold 24px monospace`,n.fillText(i.handle,158,126),n.fillStyle=`#64748b`,n.font=`17px monospace`,n.fillText(`Clica para abrir ↗`,158,158);let a=new wi(t);return a.colorSpace=Fe,a}function wp(){let e=document.createElement(`canvas`);e.width=512,e.height=176;let t=e.getContext(`2d`);t.fillStyle=`#fef08a`,t.fillRect(0,0,e.width,e.height),t.setLineDash([12,8]),t.strokeStyle=`#b45309`,t.lineWidth=6,t.strokeRect(12,12,e.width-24,e.height-24),t.setLineDash([]),t.fillStyle=`#78350f`,t.font=`bold 32px monospace`,t.textAlign=`center`,t.fillText(`+ DEIXAR UM PEDIDO`,e.width/2,74),t.fillStyle=`#92400e`,t.font=`21px Georgia, serif`,t.fillText(`Clica para afixar a tua nota no quadro`,e.width/2,122);let n=new wi(e);return n.colorSpace=Fe,n}function Tp(e){let t=document.createElement(`canvas`);t.width=256,t.height=256;let n=t.getContext(`2d`);n.fillStyle=e.color||`#fef08a`,n.fillRect(0,0,256,256),n.fillStyle=`rgba(0, 0, 0, 0.08)`,n.fillRect(0,0,256,28),n.fillStyle=`#1e293b`,n.font=`bold 20px Georgia, serif`;let r=e.text.split(` `),i=[],a=``;for(let e=0;e<r.length;e++){let t=r[e],o=a?`${a} ${t}`:t;if(n.measureText(o).width>212&&a){if(i.push(a),a=t,i.length>=5)break}else a=o}a&&i.length<5&&i.push(a),i.forEach((e,t)=>{n.fillText(e,22,68+t*28)}),n.fillStyle=`#475569`,n.font=`italic 18px monospace`,n.fillText(`— ${e.author||`Anónimo`}`,22,228);let o=new wi(t);return o.colorSpace=Fe,o}function Ep(){let e=new Tn,t=new Q({color:dp.waitingBirdBody,flatShading:!0}),n=new Q({color:dp.waitingBirdWing,flatShading:!0}),r=new Q({color:dp.waitingBirdBeak,flatShading:!0}),i=new Q({color:dp.waitingBirdEye,roughness:.2}),a=new X(new Qa(.16,7,6),t);a.scale.set(.85,.85,1.35),a.position.y=.135,e.add(a);let o=new Tn;o.position.set(0,.255,.16),e.add(o);let s=new X(new Qa(.11,7,6),t);o.add(s);let c=new X(new Ai(.035,.12,5),r);c.rotation.x=Math.PI/2,c.position.set(0,-.01,.12),o.add(c);let l=new Qa(.02,5,5),u=new X(l,i);u.position.set(.054,.025,.074);let d=new X(l,i);d.position.set(-.054,.025,.074),o.add(u,d);let f=new X(new Ai(.07,.22,4),n);f.rotation.x=-Math.PI/2.3,f.position.set(0,.155,-.25),e.add(f);let p=new Z(.14,.024,.13);p.translate(.07,0,0);let m=new X(p,n);m.position.set(.12,.2,.01),m.rotation.set(.52,.15,-1.52),e.add(m);let h=new Z(.14,.024,.13);h.translate(-.07,0,0);let g=new X(h,n);g.position.set(-.12,.2,.01),g.rotation.set(.52,-.15,1.52),e.add(g);let _=1.4,v=.25;function y(e,t){let n=(Math.sin(t*3.2+1)+1)*.3;a.scale.set(.85+n*.04,.85+n*.03,1.35+n*.12),a.position.z=n*.018,_-=e,_<=0&&(v!==0&&Math.random()<.6?(v=0,_=1.6+Math.random()*2.2):(v=(v===0?Math.random()<.5?-1:1:-Math.sign(v))*(.28+Math.random()*.22),_=.9+Math.random()*1.2)),o.rotation.z=G.lerp(o.rotation.z,v,1-Math.exp(-14*e))}return{mesh:e,update:y}}function Dp(e,t){let n=[...gp];try{let e=localStorage.getItem(hp);if(e){let t=JSON.parse(e);Array.isArray(t)&&t.length>0&&(n=t)}}catch{}let r=t.getPointAt(fp.pathEndT),i=t.getPointAt(fp.pathLookBackT),a=new Tn;a.position.set(r.x,0,r.z),a.lookAt(i.x,0,i.z),e.add(a);let o=new Q({color:dp.woodDark,roughness:.85}),s=new Q({color:dp.woodFrame,roughness:.8}),c=new Q({color:dp.cork,roughness:.95}),l=new Q({color:dp.roof,roughness:.75,flatShading:!0}),u=new ki(.09,.11,2.75,8);[-1.32,1.32].forEach(e=>{let t=new X(u,o);t.position.set(e,1.375,0),t.castShadow=!0,a.add(t)});let d=new X(new Z(2.68,1.68,.1),s);d.position.set(0,1.72,0),d.castShadow=!0,d.receiveShadow=!0,a.add(d);let f=new X(new Z(2.48,1.48,.11),c);f.position.set(0,1.72,.005),f.receiveShadow=!0,a.add(f);let p=new Z(2.92,.07,.42),m=new X(p,l);m.position.set(0,2.66,.14),m.rotation.x=.42,m.castShadow=!0;let h=new X(p,l);h.position.set(0,2.66,-.14),h.rotation.x=-.42,h.castShadow=!0;let g=new X(new Z(2.96,.08,.1),o);g.position.set(0,2.74,0),a.add(m,h,g);let _=Ep();_.mesh.position.copy(fp.waitingBirdLocal),_.mesh.rotation.y=-.25,a.add(_.mesh),a.updateMatrixWorld(!0);let v=a.localToWorld(fp.guidePerchLocal.clone()),y=new X(new Z(1.65,.24,.04),new Q({map:xp(),roughness:.6}));y.position.set(0,2.48,.06),a.add(y);let b=new Yo(dp.lamp,1.4,4.5);b.position.set(0,2.45,.55),a.add(b);let x=[],S=[];function C(e,t){e.userData.boardItem=t,e.userData.baseZ=e.position.z,x.push(e),S.push(e)}let w=new X(new Ya(.98,1.18),new Br({map:Sp()}));w.position.set(-.66,1.7,.066),w.rotation.z=.025,a.add(w),bp(a,-.66,2.24,.066,0xdc2626),C(w,{type:`ABOUT`,hint:`Folha "Sobre Mim" — Clica para ler a apresentação completa`});let T=new Ya(.6,.23),E=new X(T,new Br({map:Cp(`youtube`)}));E.position.set(.24,2.15,.066),E.rotation.z=-.03,a.add(E),bp(a,.24,2.24,.066,0xdc2626),C(E,{type:`LINK`,url:up.youtube.url,hint:`YouTube (${up.youtube.handle}) — Clica para abrir o canal`});let D=new X(T,new Br({map:Cp(`linkedin`)}));D.position.set(.88,2.15,.066),D.rotation.z=.02,a.add(D),bp(a,.88,2.24,.066,2450411),C(D,{type:`LINK`,url:up.linkedin.url,hint:`LinkedIn (${up.linkedin.handle}) — Clica para abrir o perfil`});let O=new X(new Ya(1.18,.34),new Br({map:wp()}));O.position.set(.56,1.8,.066),a.add(O),bp(a,.04,1.93,.066,0xf59e0b),bp(a,1.08,1.93,.066,0xf59e0b),C(O,{type:`ADD_REQUEST`,hint:`Mural de Pedidos — Clica para escrever e afixar uma nota no quadro`});let k=pp.map(e=>{let t=new X(vp,new Br({color:0xffffff}));return t.position.set(e.x,e.y,.067),t.rotation.z=e.rot,a.add(t),bp(a,e.x,e.y+.105,.067,e.pinCol),t});function A(){let e=n.slice(-4);k.forEach((t,n)=>{let r=e[n];r?(t.visible=!0,t.material.map&&t.material.map.dispose(),t.material.map=Tp(r),t.material.needsUpdate=!0,t.userData.boardItem={type:`READ_NOTE`,note:r,hint:`Pedido de ${r.author} — Clica para abrir e ler`},x.includes(t)||(x.push(t),S.push(t),t.userData.baseZ=t.position.z)):t.visible=!1})}A();let j=document.querySelector(`#board-modal`),M=document.querySelector(`#modal-about-view`),N=document.querySelector(`#modal-form-view`),P=document.querySelector(`#modal-note-view`),F=document.querySelector(`#close-board-modal`),I=document.querySelector(`#request-form`),L=document.querySelector(`#req-author`),R=document.querySelector(`#req-text`),ee=document.querySelector(`#req-color`),te=document.querySelector(`#note-preview-box`),ne=document.querySelector(`#note-modal-text`),re=document.querySelector(`#note-modal-author`);document.querySelector(`#about-modal-tag`).textContent=up.about.tag,document.querySelector(`#about-modal-title`).textContent=up.about.title;let ie=document.querySelector(`#about-modal-body`);ie.innerHTML=up.about.paragraphs.map(e=>`<p>${e}</p>`).join(``);function z(){M.classList.remove(`hidden`),N.classList.add(`hidden`),P.classList.add(`hidden`),j.classList.remove(`hidden`)}function ae(){M.classList.add(`hidden`),N.classList.remove(`hidden`),P.classList.add(`hidden`),j.classList.remove(`hidden`),L.focus()}function oe(e){M.classList.add(`hidden`),N.classList.add(`hidden`),P.classList.remove(`hidden`),te.style.background=e.color||`#fef08a`,ne.textContent=e.text,re.textContent=`— ${e.author||`Anónimo`}`,j.classList.remove(`hidden`)}function se(){j.classList.add(`hidden`)}F.addEventListener(`click`,se),j.addEventListener(`click`,e=>{e.target===j&&se()}),I.addEventListener(`submit`,e=>{e.preventDefault();let t=R.value.trim();if(!t)return;let r=L.value.trim()||`Visitante`,i=ee.value||`#fef08a`;n.push({author:r,text:t,color:i});try{localStorage.setItem(hp,JSON.stringify(n.slice(-12)))}catch{}A(),R.value=``,se()});function ce(e){let t=e?.userData?.boardItem;t&&(t.type===`ABOUT`?z():t.type===`LINK`&&t.url?window.open(t.url,`_blank`,`noopener,noreferrer`):t.type===`ADD_REQUEST`?ae():t.type===`READ_NOTE`&&t.note&&oe(t.note))}function le(e,t,n){_.update(e,t);let r=1-Math.exp(-mp.cardHoverLerp*e);for(let e=0;e<S.length;e++){let t=S[e],i=t===n,a=i?mp.cardHoverScale:1,o=i?t.userData.baseZ+mp.cardHoverZOffset:t.userData.baseZ;if(Math.abs(t.scale.x-a)>5e-4||Math.abs(t.position.z-o)>2e-4){let e=G.lerp(t.scale.x,a,r);t.scale.set(e,e,1),t.position.z=G.lerp(t.position.z,o,r)}}}return{clickableItems:x,guidePerchWorldPos:v,handleClick:ce,update:le,isModalOpen:()=>!j.classList.contains(`hidden`),closeModal:se}}var Op=Object.assign({"./musicas/bad_apple.json":pd,"./musicas/brisa_manha.json":_d,"./musicas/codigo_synth.json":xd,"./musicas/dancing_queen.json":Td,"./musicas/dream_a_little_dream.json":kd,"./musicas/imperfect_rag.json":Nd,"./musicas/megalovania.json":Ld,"./musicas/stellar_fingers.json":Vd,"./musicas/time_after_time.json":Gd,"./musicas/trilho_floresta.json":Yd,"./musicas/v_man.json":$d,"./musicas/valsa_atelier.json":rf,"./musicas/zelda.json":cf,"./musicas/zones.json":ff});function kp(){let e={};for(let[t,n]of Object.entries(Op)){let r=t.split(`/`).pop().replace(/\.json$/i,``);r!==`zones`&&(e[r]=n.default||n)}return{zones:_f,songs:e}}var Ap=kp(),jp={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11},Mp={flute:-.18,piano:-.1,harp:.28,strings:.2,pad:0,chipLead:-.12,chipBass:0,drums:.06};function Np(e){if(!e||e===`R`||e===`-`)return null;if(/^\d+$/.test(e))return 440*2**((Number(e)-69)/12);let t=e.match(/^([A-G](?:#|b)?)(-?\d)$/);if(!t)return null;let n=jp[t[1]];return 440*2**(((Number(t[2])+1)*12+n-69)/12)}function Pp(e,t){if(!e||e===`R`||e===`-`)return[];let n=e.replace(/^\[|\]$/g,``).split(`,`).map(e=>e.trim()).filter(Boolean);return t?n:n.map(Np).filter(e=>e!==null)}function Fp(e,t){let n=Array.isArray(e)?e.join(` `):String(e||``),r=t===`drums`;return n.replace(/\|/g,` `).trim().split(/\s+/).filter(Boolean).map(e=>{let[t,n,i]=e.split(`:`),a=i===void 0?1:Math.min(1.3,Math.max(.1,Number(i)));return{values:Pp(t,r),steps:Math.max(1,Number(n)||4),velocity:a}})}function Ip(e=Ap){let t=e,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=!1,u=!1,d=`FOREST`,f=`FOREST`,p=0,m={},h=[],g=``,_=0,v=0,y=null;function b(e,t=2.5,n=2.6){let r=e.sampleRate,i=Math.floor(r*t),a=e.createBuffer(2,i,r);for(let e=0;e<2;e++){let t=a.getChannelData(e);for(let e=0;e<i;e++)t[e]=(Math.random()*2-1)*(1-e/i)**n}return a}function x(e){let t=+e.sampleRate,n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<t;e++)r[e]=Math.random()*2-1;return n}function S(){if(n)return;n=new(window.AudioContext||window.webkitAudioContext),c=x(n);let e=n.createDynamicsCompressor();e.threshold.value=-16,e.knee.value=12,e.ratio.value=3.5,e.attack.value=.008,e.release.value=.22,r=n.createGain(),r.gain.value=u?0:.76,i=n.createGain(),i.gain.value=p,a=n.createGain(),a.gain.value=.82,o=n.createConvolver(),o.buffer=b(n,2.5,2.6),s=n.createGain(),s.gain.value=.34,o.connect(s),a.connect(i),s.connect(i),i.connect(e),e.connect(r),r.connect(n.destination)}function C(e){let n=t.zones?.[e]||[];if(v=0,!n.length){h=[],g=``,_=0,y&&y(k());return}let r=(m[e]||0)%n.length;m[e]=r;let i=n[r],a=t.songs?.[i];if(!a){h=[],g=``,_=0,y&&y(k());return}g=a.title||i;let o=60/(a.bpm||96)/4,s=0;h=(a.tracks||[]).map(e=>{let t=e.instrument||`piano`,n=Fp(e.score,t),r=n.reduce((e,t)=>e+t.steps,0);return r>s&&(s=r),{instrument:t,gain:e.gain??.1,events:n,eventIndex:0,timeUntilNext:0,stepDurationSec:o}}),_=s*o,y&&y(k())}C(d);function w(e,t=1){let r=n.createStereoPanner();if(r.pan.value=Mp[e]??0,r.connect(a),t>0){let e=n.createGain();e.gain.value=t,r.connect(e),e.connect(o)}return r}function T(e,t){if(!n||n.state!==`running`||u)return;let r=n.currentTime;if(e===`K`){let e=w(`drums`,.08),i=n.createOscillator(),a=n.createGain();i.type=`sine`,i.frequency.setValueAtTime(145,r),i.frequency.exponentialRampToValueAtTime(42,r+.12),a.gain.setValueAtTime(t*1.4,r),a.gain.exponentialRampToValueAtTime(1e-4,r+.24),i.connect(a),a.connect(e),i.start(r),i.stop(r+.26)}else if(e===`S`){let e=w(`drums`,.55),i=n.createOscillator(),a=n.createGain();i.type=`triangle`,i.frequency.setValueAtTime(195,r),i.frequency.exponentialRampToValueAtTime(110,r+.09),a.gain.setValueAtTime(t*.65,r),a.gain.exponentialRampToValueAtTime(1e-4,r+.11),i.connect(a),a.connect(e),i.start(r),i.stop(r+.13);let o=n.createBufferSource();o.buffer=c;let s=n.createBiquadFilter();s.type=`bandpass`,s.frequency.setValueAtTime(1450,r),s.Q.setValueAtTime(.9,r);let l=n.createGain();l.gain.setValueAtTime(t*.9,r),l.gain.exponentialRampToValueAtTime(1e-4,r+.18),o.connect(s),s.connect(l),l.connect(e),o.start(r),o.stop(r+.2)}else if(e===`H`||e===`O`){let i=e===`O`,a=i?.24:.055,o=w(`drums`,i?.45:.25),s=n.createBufferSource();s.buffer=c;let l=n.createBiquadFilter();l.type=`highpass`,l.frequency.setValueAtTime(6800,r);let u=n.createGain();u.gain.setValueAtTime(t*(i?.36:.32),r),u.gain.exponentialRampToValueAtTime(1e-4,r+a),s.connect(l),l.connect(u),u.connect(o),s.start(r),s.stop(r+a+.02)}}function E(e,t,r,i,a=1){if(!n||n.state!==`running`||!t||u)return;let o=n.currentTime,s=Math.max(.08,r*.94),l=.96+Math.random()*.08,d=i*a*l,f=w(e,e===`chipBass`?.05:1),p=n.createGain();if(p.connect(f),e===`flute`){let e=n.createOscillator(),r=n.createOscillator(),i=n.createGain(),a=n.createBiquadFilter();e.type=`sine`,e.frequency.setValueAtTime(t,o),r.type=`triangle`,r.frequency.setValueAtTime(t*2,o),i.gain.value=.09;let l=n.createOscillator(),u=n.createGain();l.frequency.setValueAtTime(5.4,o),u.gain.setValueAtTime(0,o),u.gain.linearRampToValueAtTime(t*.0065,o+.16),l.connect(u),u.connect(e.frequency),u.connect(r.frequency);let m=n.createBufferSource();m.buffer=c;let h=n.createBiquadFilter();h.type=`bandpass`,h.frequency.setValueAtTime(t*2.2,o),h.Q.setValueAtTime(2.5,o);let g=n.createGain();g.gain.setValueAtTime(d*.18,o),g.gain.exponentialRampToValueAtTime(1e-4,o+.08),m.connect(h),h.connect(g),g.connect(f),a.type=`lowpass`,a.frequency.setValueAtTime(2400,o),p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(d,o+.055),p.gain.setValueAtTime(d*.88,o+Math.max(.065,s-.08)),p.gain.exponentialRampToValueAtTime(1e-4,o+s+.06),e.connect(a),r.connect(i),i.connect(a),a.connect(p),e.start(o),r.start(o),l.start(o),m.start(o);let _=o+s+.08;e.stop(_),r.stop(_),l.stop(_),m.stop(o+.1)}else if(e===`piano`){let e=n.createOscillator(),r=n.createOscillator(),i=n.createOscillator(),a=n.createGain(),c=n.createGain(),l=n.createBiquadFilter();e.type=`triangle`,e.frequency.setValueAtTime(t,o),r.type=`sine`,r.frequency.setValueAtTime(t*2.001,o),a.gain.value=.34,i.type=`sine`,i.frequency.setValueAtTime(t*3.003,o),c.gain.value=.12;let u=Math.min(4200,t*6.5),f=Math.max(280,t*1.4);l.type=`lowpass`,l.frequency.setValueAtTime(u,o),l.frequency.exponentialRampToValueAtTime(f,o+s+.32),p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(d,o+.009),p.gain.exponentialRampToValueAtTime(d*.42,o+.18),p.gain.exponentialRampToValueAtTime(1e-4,o+s+.35),e.connect(l),r.connect(a),a.connect(l),i.connect(c),c.connect(l),l.connect(p),e.start(o),r.start(o),i.start(o);let m=o+s+.38;e.stop(m),r.stop(m),i.stop(m)}else if(e===`harp`){let e=n.createOscillator(),r=n.createOscillator(),i=n.createGain(),a=n.createBiquadFilter();e.type=`triangle`,e.frequency.setValueAtTime(t,o),r.type=`sine`,r.frequency.setValueAtTime(t*2,o),i.gain.value=.28,a.type=`lowpass`,a.frequency.setValueAtTime(3100,o),a.frequency.exponentialRampToValueAtTime(360,o+s+.25),p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(d,o+.006),p.gain.exponentialRampToValueAtTime(1e-4,o+s+.32),e.connect(a),r.connect(i),i.connect(a),a.connect(p),e.start(o),r.start(o),e.stop(o+s+.35),r.stop(o+s+.35)}else if(e===`pad`||e===`strings`){let r=[-10,0,10],i=n.createBiquadFilter();i.type=`lowpass`,i.frequency.setValueAtTime(e===`strings`?1350:860,o);let a=d/2.2,c=Math.min(.28,s*.32);p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(a,o+c),p.gain.setValueAtTime(a*.88,o+Math.max(c,s-.14)),p.gain.exponentialRampToValueAtTime(1e-4,o+s+.22),i.connect(p),r.forEach((r,a)=>{let c=n.createOscillator();c.type=e===`strings`&&a!==1?`sawtooth`:`triangle`,c.frequency.setValueAtTime(t,o),c.detune.setValueAtTime(r,o),c.connect(i),c.start(o),c.stop(o+s+.25)})}else if(e===`chipLead`){let e=n.createOscillator(),r=n.createOscillator(),i=n.createGain(),a=n.createBiquadFilter();e.type=`square`,e.frequency.setValueAtTime(t*1.015,o),e.frequency.exponentialRampToValueAtTime(t,o+.018),r.type=`triangle`,r.frequency.setValueAtTime(t,o),r.detune.setValueAtTime(6,o),i.gain.value=.45;let c=n.createOscillator(),l=n.createGain();c.frequency.setValueAtTime(6,o),l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(t*.005,o+.12),c.connect(l),l.connect(e.frequency),a.type=`lowpass`,a.frequency.setValueAtTime(2200,o),a.frequency.exponentialRampToValueAtTime(1350,o+s),p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(d,o+.01),p.gain.exponentialRampToValueAtTime(1e-4,o+s+.02),e.connect(a),r.connect(i),i.connect(a),a.connect(p),e.start(o),r.start(o),c.start(o),e.stop(o+s+.04),r.stop(o+s+.04),c.stop(o+s+.04)}else if(e===`chipBass`){let e=n.createOscillator(),r=n.createOscillator(),i=n.createGain(),a=n.createBiquadFilter();e.type=`triangle`,e.frequency.setValueAtTime(t,o),r.type=`sine`,r.frequency.setValueAtTime(t*.5,o),i.gain.value=.55,a.type=`lowpass`,a.frequency.setValueAtTime(760,o),a.frequency.exponentialRampToValueAtTime(260,o+s),p.gain.setValueAtTime(1e-4,o),p.gain.linearRampToValueAtTime(d,o+.012),p.gain.exponentialRampToValueAtTime(1e-4,o+s+.03),e.connect(a),r.connect(i),i.connect(a),a.connect(p),e.start(o),r.start(o),e.stop(o+s+.05),r.stop(o+s+.05)}}function D(){S(),n.state===`suspended`&&n.resume(),l=!0}function O(e){f=e,y&&y(k())}function k(){let e=f,n=t.zones?.[e]||[];return{title:g||(e===`HOUSE_2`?`Régie · Mesa de Som`:`Sem música`),count:n.length}}function A(){D();let e=f,n=t.zones?.[e]||[];if(n.length>1){let t=m[e]||0;m[e]=(t+1)%n.length,d=e,C(e)}return k()}function j(){D();let e=f,n=t.zones?.[e]||[];if(n.length>1){let t=m[e]||0;m[e]=(t-1+n.length)%n.length,d=e,C(e)}return k()}function M(e){y=e,y&&y(k())}async function N(e){let n=await fetch(e);if(!n.ok)throw Error(`Erro ao carregar JSON musical: ${n.status}`);t=await n.json(),C(d)}function P(){return D(),u=!u,r&&n&&r.gain.setTargetAtTime(u?0:.76,n.currentTime,.05),u}function F(e){if(!l||!n||n.state!==`running`)return;let r=Math.min(e,.1),a=2.4;if(d!==f){p=Math.max(0,p-r*a),i&&(i.gain.value=p),p<=.01&&(d=f,C(d));return}p<1&&h.length>0&&(p=Math.min(1,p+r*a),i&&(i.gain.value=p));let o=t.zones?.[d]||[];o.length>1&&_>0&&(v+=r,v>=_&&(m[d]=((m[d]||0)+1)%o.length,C(d)));for(let e=0;e<h.length;e++){let t=h[e];if(t.events.length&&(t.timeUntilNext-=r,t.timeUntilNext<=0)){let e=t.events[t.eventIndex],n=e.steps*t.stepDurationSec;if(e.values.length>0){if(t.instrument===`drums`)for(let n=0;n<e.values.length;n++)T(e.values[n],t.gain*e.velocity);else for(let r=0;r<e.values.length;r++)E(t.instrument,e.values[r],n,t.gain,e.velocity)}t.timeUntilNext+=n,t.eventIndex=(t.eventIndex+1)%t.events.length}}}return{unlock:D,setZone:O,nextSongInZone:A,prevSongInZone:j,setOnSongChange:M,loadLibraryFromJson:N,toggleMute:P,update:F,isMuted:()=>u,getCurrentSongTitle:()=>g}}var Lp={skyColor:0xcfe8e8,groundColor:2966064,dirLightColor:0xfff1d6,fogDensity:.032,cameraFov:60,cameraNear:.1,cameraFar:120,cameraHeight:2,maxProgress:.97,transitionDuration:1.05,forestRaycasterFar:24},Rp={forestDefault:`Faz scroll para explorar a floresta`,birdGuide:`Pássaro Guia — Clica para o ver voar até ao céu`,birdFlying:`Lá vai ele para o céu e já regressa!`,doorExit:`Clica na porta para voltar à floresta`,paintCanvas:`Quadro em Branco — Clica para abrir os pincéis e pintar`,paintActive:`Pinta à vontade no quadro e clica em "Guardar na Parede"`,mixerZoomed:`Clica na mesa para afastar`,mixerNormal:`Clica na mesa de mistura para aproximar e operar os faders`,mixerZoomedInstructions:`Arrasta os faders (Canais, Tempo, Master) ou clica na mesa para afastar`,monitorZoomed:`Clica para afastar do ecrã`,monitorNormal:`Clica no ecrã para ler mais de perto`,monitorZoomedInstructions:`Clica no ecrã novamente (ou usa Porta ▶) para afastar`},zp=document.querySelector(`#mobile-road-controls`),Bp=document.querySelector(`#road-back-btn`),Vp=document.querySelector(`#road-forward-btn`),Hp=.0014,Up=.14,Wp=0,Gp=null,Kp=new Pn;Kp.background=new Y(Lp.skyColor),Kp.fog=new Nn(Lp.skyColor,Lp.fogDensity);var qp={width:window.innerWidth,height:window.innerHeight},Jp=new qo(Lp.cameraFov,qp.width/qp.height,Lp.cameraNear,Lp.cameraFar),Yp=document.querySelector(`#webgl`),Xp=new Nu({canvas:Yp,antialias:!0});Xp.setSize(qp.width,qp.height),Xp.setPixelRatio(Math.min(window.devicePixelRatio,2)),Xp.shadowMap.enabled=!0,Xp.shadowMap.type=1;var Zp=new Fo(Lp.skyColor,Lp.groundColor,.9);Kp.add(Zp);var Qp=new Qo(Lp.dirLightColor,1.5);Qp.position.set(20,35,15),Qp.castShadow=!0,Qp.shadow.mapSize.set(2048,2048),Qp.shadow.camera.left=-45,Qp.shadow.camera.right=45,Qp.shadow.camera.top=45,Qp.shadow.camera.bottom=-45,Qp.shadow.camera.far=120,Kp.add(Qp);var{path:$p,obstacles:em,update:tm}=Hu(Kp),nm=Dp(Kp,$p),rm=Ju(Kp,$p,em,nm.guidePerchWorldPos),im=lp(Kp,$p);Object.values(im.interiors).forEach(e=>{e.faderHitMeshes=e.mixerFaders?e.mixerFaders.map(e=>e.hitZone):[]});var am=Ip(),om=document.querySelector(`#audio-toggle-btn`),sm=document.querySelector(`#prev-song-btn`),cm=document.querySelector(`#next-song-btn`),lm=document.querySelector(`#music-title-window`),um=document.querySelector(`#music-title-text`);function dm(e){um.textContent=e.title;let t=e.count>1;sm.disabled=!t,cm.disabled=!t,um.classList.remove(`is-scrolling`),um.style.removeProperty(`--marquee-offset`),um.style.removeProperty(`--marquee-duration`),requestAnimationFrame(()=>{let e=um.scrollWidth-lm.clientWidth;e>2&&(um.style.setProperty(`--marquee-offset`,`-${e}px`),um.style.setProperty(`--marquee-duration`,`${Math.max(5.5,4+e/16)}s`),um.classList.add(`is-scrolling`))})}am.setOnSongChange(dm),sm.addEventListener(`click`,()=>{dm(am.prevSongInZone())}),cm.addEventListener(`click`,()=>{dm(am.nextSongInZone())}),om.addEventListener(`click`,()=>{om.textContent=am.toggleMute()?`🔇 Mudo`:`🔊 Som`}),[`wheel`,`pointerdown`,`keydown`].forEach(e=>{window.addEventListener(e,()=>am.unlock(),{once:!0,passive:!0})});var fm=document.querySelector(`#hint`),pm=document.querySelector(`#fade-overlay`),mm=document.querySelector(`#wall-nav`),hm=document.querySelector(`#turn-left-btn`),gm=document.querySelector(`#turn-right-btn`),_m=document.querySelector(`#project-card`),vm=document.querySelector(`#close-card`),ym=document.querySelector(`#paint-ui`),bm=document.querySelector(`#paint-done-btn`),xm=`FOREST`,Sm=null,Cm=`CENTER`,wm=null,Tm=0,Em=0,Dm=0,Om=new q,km=new q,Am=new q,jm=new q,Mm=!1,Nm=new q,Pm=new q,Fm=new q,Im=new vs,Lm=new K(0,0),Rm=null,zm=!1,Bm=null,Vm=!1,Hm=!1,Um=!1,Wm=null,Gm=null,Km=null,qm=!1,Jm=!1,Ym=!1,Xm=!1,Zm=!1,Qm=new q;window.addEventListener(`wheel`,e=>{xm!==`FOREST`||nm.isModalOpen()||(Tm=G.clamp(Tm-e.deltaY*25e-5,0,Lp.maxProgress))},{passive:!0}),window.addEventListener(`keydown`,e=>{if((e.key===`m`||e.key===`M`)&&document.activeElement?.tagName!==`INPUT`&&document.activeElement?.tagName!==`TEXTAREA`)om.textContent=am.toggleMute()?`🔇 Mudo`:`🔊 Som`;else if(xm===`FOREST`){if(e.key===`ArrowUp`||e.key===`w`||e.key===`W`?Tm=G.clamp(Tm+.03,0,Lp.maxProgress):(e.key===`ArrowDown`||e.key===`s`||e.key===`S`)&&(Tm=G.clamp(Tm-.03,0,Lp.maxProgress)),nm.isModalOpen()){e.key===`Escape`&&nm.closeModal();return}}else if(xm===`INSIDE_HOUSE`){if(Zm){e.key===`Escape`&&th();return}e.key===`ArrowLeft`||e.key===`a`||e.key===`A`?rh(`LEFT`):e.key===`ArrowRight`||e.key===`d`||e.key===`D`?rh(`RIGHT`):e.key===`Escape`&&ah()}}),window.addEventListener(`pointerdown`,e=>{if(e.target===Yp&&xm===`INSIDE_HOUSE`&&Gm){Km=Gm,qm=!0;let e=im.interiors[Sm];Im.setFromCamera(Lm,Jp);let t=e.getMixerSurfacePlane();Im.ray.intersectPlane(t,Qm)&&(fm.textContent=e.onFaderDrag(Km,Qm))}}),window.addEventListener(`pointermove`,e=>{if(Lm.x=e.clientX/qp.width*2-1,Lm.y=-(e.clientY/qp.height)*2+1,xm===`INSIDE_HOUSE`&&Km){let e=im.interiors[Sm];Im.setFromCamera(Lm,Jp);let t=e.getMixerSurfacePlane();Im.ray.intersectPlane(t,Qm)&&(fm.textContent=e.onFaderDrag(Km,Qm))}}),window.addEventListener(`pointerup`,()=>{if(Km){Km=null;let e=im.interiors[Sm];e&&!Ym&&(fm.textContent=e.views[Cm].hint),setTimeout(()=>{qm=!1},50)}}),window.addEventListener(`click`,e=>{if(!(e.target!==Yp||qm)){if(xm===`FOREST`){if(nm.isModalOpen())return;Rm?Rm.ready?ih(Rm):fm.textContent=`${Rm.name} — em breve!`:wm?nm.handleClick(wm):zm&&rm.triggerSkyLoop()&&(zm=!1,document.body.style.cursor=`default`,fm.textContent=Rp.birdFlying)}else if(xm===`INSIDE_HOUSE`){if(Zm)return;let e=im.interiors[Sm];if(Vm)ah();else if(Xm&&e.paintFocus)eh(e);else if(Wm){let t=Wm.userData.control.controlId,n=e.onControlClick(t);n&&(fm.textContent=n)}else Hm?(Jm=!Jm,Jm?(Nm.copy(e.monitorFocus.camPos),Pm.copy(e.monitorFocus.lookAt),fm.textContent=Rp.monitorZoomedInstructions):(Nm.copy(e.views.LEFT.camPos),Pm.copy(e.views.LEFT.lookAt),fm.textContent=e.views.LEFT.hint)):Um&&e.mixerFocus?(Ym=!Ym,_m.classList.add(`hidden`),Ym?(Nm.copy(e.mixerFocus.camPos),Pm.copy(e.mixerFocus.lookAt),fm.textContent=Rp.mixerZoomedInstructions):(Nm.copy(e.views.RIGHT.camPos),Pm.copy(e.views.RIGHT.lookAt),fm.textContent=e.views.RIGHT.hint)):Bm&&(Ym=!1,oh(Bm.userData.project,Bm.userData))}}}),Yp.addEventListener(`touchstart`,e=>{xm!==`FOREST`||nm.isModalOpen()?Gp=null:e.touches.length===1&&(Gp=e.touches[0].clientY,Lm.x=e.touches[0].clientX/qp.width*2-1,Lm.y=-(e.touches[0].clientY/qp.height)*2+1)},{passive:!0}),Yp.addEventListener(`touchmove`,e=>{if(!(xm!==`FOREST`||nm.isModalOpen()||Gp===null)&&e.touches.length===1){let t=e.touches[0].clientY,n=t-Gp;Gp=t,Tm=G.clamp(Tm-n*Hp,0,Lp.maxProgress),Lm.x=e.touches[0].clientX/qp.width*2-1,Lm.y=-(e.touches[0].clientY/qp.height)*2+1}},{passive:!0}),Yp.addEventListener(`touchend`,()=>{Gp=null},{passive:!0});function $m(e,t){let n=e=>{e.preventDefault(),xm!==`FOREST`||nm.isModalOpen()||(Wp=t,Tm=G.clamp(Tm+t*.025,0,Lp.maxProgress))},r=()=>{Wp===t&&(Wp=0)};e.addEventListener(`pointerdown`,n),e.addEventListener(`pointerup`,r),e.addEventListener(`pointerleave`,r),e.addEventListener(`pointercancel`,r)}$m(Vp,1),$m(Bp,-1);function eh(e){Zm=!0,Jm=!1,Nm.copy(e.paintFocus.camPos),Pm.copy(e.paintFocus.lookAt),mm.classList.add(`hidden`),ym.classList.remove(`hidden`),document.body.style.cursor=`default`,fm.textContent=Rp.paintActive}function th(){if(!Zm)return;Zm=!1,ym.classList.add(`hidden`),mm.classList.remove(`hidden`);let e=im.interiors[Sm];e&&e.views[Cm]&&(Nm.copy(e.views[Cm].camPos),Pm.copy(e.views[Cm].lookAt),fm.textContent=e.views[Cm].hint)}bm.addEventListener(`click`,th);function nh(e){let t=im.interiors[Sm];if(!t||!t.views[e])return;Jm=!1,Ym=!1,Hm=!1,Um=!1,Km=null,Cm=e;let n=t.views[e];Nm.copy(n.camPos),Pm.copy(n.lookAt),_m.classList.add(`hidden`),fm.textContent=n.hint,n.leftLabel?(hm.textContent=n.leftLabel,hm.classList.remove(`hidden`)):hm.classList.add(`hidden`),n.rightLabel?(gm.textContent=n.rightLabel,gm.classList.remove(`hidden`)):gm.classList.add(`hidden`)}function rh(e){e===`LEFT`?Cm===`RIGHT`?nh(`CENTER`):Cm===`CENTER`&&nh(`LEFT`):e===`RIGHT`&&(Cm===`LEFT`?nh(`CENTER`):Cm===`CENTER`&&nh(`RIGHT`))}hm.addEventListener(`click`,()=>rh(`LEFT`)),gm.addEventListener(`click`,()=>rh(`RIGHT`));function ih(e){xm=`ENTERING_HOUSE`,Sm=e.id,Dm=0,Mm=!1,Vm=!1,zm=!1,Hm=!1,Um=!1,Wm=null,Gm=null,Km=null,Jm=!1,Ym=!1,Bm=null,document.body.style.cursor=`default`,Om.copy(Jp.position),km.copy(e.holeWorldPos);let t=Math.min(Em+.04,.99);$p.getPointAt(t,Am),Am.y=Lp.cameraHeight-.15,jm.copy(e.holeWorldPos)}function ah(){am.setZone(`FOREST`);let e=im.interiors[Sm];e&&e.onExit&&e.onExit(),pm.classList.add(`active`),_m.classList.add(`hidden`),mm.classList.add(`hidden`),Vm=!1,Hm=!1,Um=!1,Wm=null,Gm=null,Km=null,Jm=!1,Ym=!1,document.body.style.cursor=`default`,setTimeout(()=>{xm=`FOREST`,Sm=null,fm.textContent=Rp.forestDefault,pm.classList.remove(`active`)},450)}function oh(e,t){document.querySelector(`#project-tag`).textContent=e.tag,document.querySelector(`#project-title`).textContent=e.title,document.querySelector(`#project-role`).innerHTML=`<strong>Papel:</strong> ${e.role}`,document.querySelector(`#project-desc`).textContent=e.desc;let n=document.querySelector(`#project-tech`);n.innerHTML=e.tech.map(e=>`<span>${e}</span>`).join(``);let r=document.querySelector(`#project-links`),i=e.links?e.links:e.link?[{label:`Ver Projeto ↗`,url:e.link}]:[];i.length>0?(r.innerHTML=i.map(e=>`<a href="${e.url}" target="_blank" rel="noopener noreferrer">${e.label}</a>`).join(``),r.classList.remove(`hidden`)):(r.innerHTML=``,r.classList.add(`hidden`)),_m.classList.remove(`hidden`),Nm.copy(t.focusPos),Pm.copy(t.lookAtPos)}vm.addEventListener(`click`,()=>{_m.classList.add(`hidden`);let e=im.interiors[Sm];e&&e.views[Cm]&&(Nm.copy(e.views[Cm].camPos),Pm.copy(e.views[Cm].lookAt))}),window.addEventListener(`resize`,()=>{qp.width=window.innerWidth,qp.height=window.innerHeight,Jp.aspect=qp.width/qp.height,Jp.updateProjectionMatrix(),Xp.setSize(qp.width,qp.height),Xp.setPixelRatio(Math.min(window.devicePixelRatio,2))});var sh=new rs,ch=new q,lh=new q,uh=new q,dh=new q,fh=new q,ph=new q(0,1,0);function mh(){sh.update();let e=sh.getDelta(),t=sh.getElapsed();if(am.update(e),xm===`FOREST`){let n=!nm.isModalOpen();zp.classList.toggle(`hidden`,!n),n||(Wp=0),Wp!==0&&!nm.isModalOpen()&&(Tm=G.clamp(Tm+Wp*Up*e,0,Lp.maxProgress));let r=1-Math.exp(-5*e);Em+=(Tm-Em)*r,$p.getPointAt(Em,ch),Jp.position.set(ch.x,Lp.cameraHeight,ch.z);let i=Math.min(Em+.04,.99);$p.getPointAt(i,lh),lh.y=Lp.cameraHeight-.15,Jp.lookAt(lh),rm.update(e,t,Em,Jp),tm(t,Jp,e),Im.far=Lp.forestRaycasterFar,Im.setFromCamera(Lm,Jp);let a=Im.intersectObjects(im.clickableExteriors,!1),o=a.length>0?a[0].object.userData.house:null,s=o?[]:Im.intersectObjects(nm.clickableItems,!1),c=s.length>0?s[0].object:null,l=(!o&&!c&&rm.clickableMeshes?Im.intersectObjects(rm.clickableMeshes,!1):[]).length>0;(o!==Rm||c!==wm||l!==zm)&&(Rm=o,wm=c,zm=l,Rm?(document.body.style.cursor=`pointer`,fm.textContent=Rm.ready?`${Rm.name} — Clica para entrar`:Rm.name):wm?(document.body.style.cursor=`pointer`,fm.textContent=wm.userData.boardItem.hint):zm?(document.body.style.cursor=`pointer`,fm.textContent=Rp.birdGuide):(document.body.style.cursor=`default`,fm.textContent=Rp.forestDefault));let u=1-Math.exp(-10*e);for(let e=0;e<im.houses.length;e++){let t=im.houses[e],n=t===Rm?1.07:1;if(Math.abs(t.bodyGroup.scale.x-n)>5e-4){let e=G.lerp(t.bodyGroup.scale.x,n,u);t.bodyGroup.scale.set(e,e,e)}}nm.update(e,t,wm),Xp.render(Kp,Jp)}else if(xm===`ENTERING_HOUSE`){Dm+=e;let t=Math.min(Dm/Lp.transitionDuration,1),n=t*t*t;if(t<.72&&(Jp.position.lerpVectors(Om,km,n),lh.lerpVectors(Am,jm,n),Jp.lookAt(lh),Xp.render(Kp,Jp)),t>=.55&&!Mm&&pm.classList.add(`active`),t>=.85&&!Mm){Mm=!0;let e=im.interiors[Sm];nh(`CENTER`),Jp.position.copy(e.views.CENTER.camPos),Fm.copy(e.views.CENTER.lookAt),Jp.lookAt(Fm),e.onEnter&&e.onEnter(),am.setZone(`HOUSE_${Sm}`),mm.classList.remove(`hidden`)}t>=1&&(xm=`INSIDE_HOUSE`,pm.classList.remove(`active`))}else if(xm===`INSIDE_HOUSE`){let n=im.interiors[Sm],r=1-Math.exp(-6*e);Fm.lerp(Pm,r),uh.subVectors(Fm,Nm).normalize(),dh.crossVectors(uh,ph).normalize();let i=!_m.classList.contains(`hidden`)||Jm||Ym||Km||Zm?.015:.14;fh.copy(Nm).addScaledVector(dh,Lm.x*i),fh.y+=Lm.y*(i*.7),Jp.position.lerp(fh,r),Jp.lookAt(Fm),Im.far=1/0,Im.setFromCamera(Lm,Jp);let a=Im.intersectObjects(n.doorHitMeshes,!1).length>0,o=n.faderHitMeshes.length>0?Im.intersectObjects(n.faderHitMeshes,!1):[],s=o.length>0?o[0].object.userData.fader:null,c=n.paintCanvasMeshes&&n.paintCanvasMeshes.length>0?Im.intersectObjects(n.paintCanvasMeshes,!1):[],l=!Zm&&c.length>0,u=n.mixerControls&&n.mixerControls.length>0?Im.intersectObjects(n.mixerControls,!1):[],d=!s&&u.length>0?u[0].object:null,f=n.mixerBodyMeshes&&n.mixerBodyMeshes.length>0?Im.intersectObjects(n.mixerBodyMeshes,!1):[],p=!s&&!d&&f.length>0,m=Im.intersectObjects(n.monitorMeshes,!1).length>0,h=Im.intersectObjects(n.interactiveObjects,!1),g=h.length>0?h[0].object:null;Km||a===Vm&&s===Gm&&d===Wm&&p===Um&&m===Hm&&g===Bm&&l===Xm||(Vm=a,Gm=s,Wm=d,Um=p,Hm=m,Bm=g,Xm=l,Vm?fm.textContent=Rp.doorExit:Xm?fm.textContent=Rp.paintCanvas:Gm?fm.textContent=`Fader ${Gm.label} — Clica e arrasta para ajustar o volume`:Wm?fm.textContent=Wm.userData.control.controlHint:Um?fm.textContent=Ym?Rp.mixerZoomed:Rp.mixerNormal:Hm?fm.textContent=Jm?Rp.monitorZoomed:Rp.monitorNormal:Bm?fm.textContent=`${Bm.userData.project.title} — Clica para ver detalhes`:!Jm&&!Ym&&(fm.textContent=n.views[Cm].hint));let _=Bm?Bm.userData.parentGroup:null;n.update(t,e,_,Vm,Wm,Km||Gm),Km||Gm?document.body.style.cursor=`ns-resize`:Vm||Xm||Wm||Um||Hm||Bm?document.body.style.cursor=`pointer`:document.body.style.cursor=`default`,Xp.render(n.scene,Jp)}requestAnimationFrame(mh)}mh();