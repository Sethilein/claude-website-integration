/* Midnight Set in the headset · (c) 2026 Zschornak Entertainment. Contains three.js r180, MIT License, (c) 2010-2025 three.js authors. */
(()=>{var Bc=0,_l=1,zc=2;var yl=1,kc=2,Nn=3,Zn=0,Fe=1,Ne=2,En=0,Ci=1,Kn=2,Ml=3,Sl=4,An=5,Ln=100,Vc=101,Hc=102,Gc=103,Wc=104,Xc=200,je=201,qc=202,Yc=203,qr=204,Ke=205,Zc=206,$c=207,Jc=208,Kc=209,jc=210,Qc=211,th=212,eh=213,nh=214,Ao=0,Co=1,Ro=2,Ri=3,Po=4,Io=5,Lo=6,Do=7,bl=0,ih=1,sh=2,jn=0,rh=1,oh=2,ah=3,lh=4,ch=5,hh=6,uh=7;var wl=300,Ni=301,Oi=302,Uo=303,Fo=304,or=306,Yr=1e3,hi=1001,Zr=1002,He=1003,fh=1004;var ar=1005;var an=1006,No=1007;var $e=1008;var On=1009,Tl=1010,El=1011,vs=1012,Oo=1013,vi=1014,vn=1015,_s=1016,Bo=1017,zo=1018,ys=1020,Al=35902,Cl=35899,Rl=1021,Pl=1022,_n=1023,ps=1026,Ms=1027,Il=1028,ko=1029,lr=1030,Vo=1031;var Ho=1033,cr=33776,hr=33777,ur=33778,fr=33779,Go=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,Zo=37492,$o=37496,Jo=37808,Ko=37809,jo=37810,Qo=37811,ta=37812,ea=37813,na=37814,ia=37815,sa=37816,ra=37817,oa=37818,aa=37819,la=37820,ca=37821,ha=36492,ua=36494,fa=36495,da=36283,pa=36284,ma=36285,ga=36286;var Os=2300,$r=2301,Xr=2302,dl=2400,pl=2401,ml=2402;var dh=3200,ph=3201;var mh=0,gh=1,Qn="",Ze="srgb",Pi="srgb-linear",Bs="linear",ne="srgb";var Ai=7680;var gl=519,xh=512,vh=513,_h=514,Ll=515,yh=516,Mh=517,Sh=518,bh=519,Jr=35044,Bi=35048;var ue="300 es",Tn=2e3,zs=2001;var $n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Va=Math.PI/180,Kr=180/Math.PI;function ui(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function qt(s,t,e){return Math.max(t,Math.min(e,s))}function Ru(s,t){return(s%t+t)%t}function Ha(s,t,e){return(1-e)*s+e*t}function In(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function oe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var pt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==p||c!==f||h!==g){let m=1-a,d=l*p+c*f+h*g+u*x,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let w=Math.sqrt(y),E=Math.atan2(w,d*_);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w}let v=a*_;if(l=l*m+p*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-a*f,t[e+2]=c*g+h*f+a*p-l*u,t[e+3]=h*g-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),p=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ga=new R,vc=new ln,Ft=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],x=i[0],m=i[3],d=i[6],_=i[1],y=i[4],v=i[7],w=i[2],E=i[5],A=i[8];return r[0]=o*x+a*_+l*w,r[3]=o*m+a*y+l*E,r[6]=o*d+a*v+l*A,r[1]=c*x+h*_+u*w,r[4]=c*m+h*y+u*E,r[7]=c*d+h*v+u*A,r[2]=p*x+f*_+g*w,r[5]=p*m+f*y+g*E,r[8]=p*d+f*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,g=e*u+n*p+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=p*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wa=new Ft;function Dl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ks(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wh(){let s=ks("canvas");return s.style.display="block",s}var _c={};function ms(s){s in _c||(_c[s]=!0,console.warn(s))}function Th(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pu(){let s={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ne&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ne&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qn?Bs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Pi]:{primaries:t,whitePoint:n,transfer:Bs,toXYZ:yc,fromXYZ:Mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:yc,fromXYZ:Mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),s}var jt=Pu();function Yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var es,jr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=ks("canvas")),es.width=t.width,es.height=t.height;let i=es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Iu=0,gs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Xa(i[o].image)):r.push(Xa(i[o]))}else r=Xa(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lu=0,qa=new R,Ue=class s extends $n{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=hi,i=hi,r=an,o=$e,a=_n,l=On,c=s.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=ui(),this.name="",this.source=new gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qa).x}get height(){return this.source.getSize(qa).y}get depth(){return this.source.getSize(qa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yr:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yr:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=wl;Ue.DEFAULT_ANISOTROPY=1;var he=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,w=(d+1)/2,E=(h+p)/4,A=(u+x)/4,P=(g+m)/4;return y>v&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=A/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=P/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=A/r,i=P/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(p-h)/_,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qr=class extends $n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new Ue(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new gs(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Qr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vs=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),Tr.subVectors(this.max,Is),ns.subVectors(t.a,Is),is.subVectors(t.b,Is),ss.subVectors(t.c,Is),ii.subVectors(is,ns),si.subVectors(ss,is),bi.subVectors(ns,ss);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-bi.z,bi.y,ii.z,0,-ii.x,si.z,0,-si.x,bi.z,0,-bi.x,-ii.y,ii.x,0,-si.y,si.x,0,-bi.y,bi.x,0];return!Ya(e,ns,is,ss,Tr)||(e=[1,0,0,0,1,0,0,0,1],!Ya(e,ns,is,ss,Tr))?!1:(Er.crossVectors(ii,si),e=[Er.x,Er.y,Er.z],Ya(e,ns,is,ss,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hn=[new R,new R,new R,new R,new R,new R,new R,new R],Sn=new R,wr=new fi,ns=new R,is=new R,ss=new R,ii=new R,si=new R,bi=new R,Is=new R,Tr=new R,Er=new R,wi=new R;function Ya(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){wi.fromArray(s,r);let a=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),h=n.dot(wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Du=new fi,Ls=new R,Za=new R,Ii=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Du.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ls,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(Za)),this.expandByPoint(Ls.copy(t.center).sub(Za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gn=new R,$a=new R,Ar=new R,ri=new R,Ja=new R,Cr=new R,Ka=new R,Hs=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){$a.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),ri.copy(this.origin).sub($a);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ar),a=ri.dot(this.direction),l=-ri.dot(Ar),c=ri.lengthSq(),h=Math.abs(1-o*o),u,p,f,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let x=1/h;u*=x,p*=x,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy($a).addScaledVector(Ar,p),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,r){Ja.subVectors(e,t),Cr.subVectors(n,t),Ka.crossVectors(Ja,Cr);let o=this.direction.dot(Ka),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ri.subVectors(this.origin,t);let l=a*this.direction.dot(Cr.crossVectors(ri,Cr));if(l<0)return null;let c=a*this.direction.dot(Ja.cross(ri));if(c<0||l+c>o)return null;let h=-a*ri.dot(Ka);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,p,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,p,f,g,x,m)}set(t,e,n,i,r,o,a,l,c,h,u,p,f,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,g=c*h,x=c*u;e[0]=p+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,g=c*h,x=c*u;e[0]=p-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-p*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-x*u}else if(t.order==="XZY"){let p=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Fu)}lookAt(t,e,n){let i=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),oi.crossVectors(n,rn),oi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),oi.crossVectors(n,rn)),oi.normalize(),Rr.crossVectors(rn,oi),i[0]=oi.x,i[4]=Rr.x,i[8]=rn.x,i[1]=oi.y,i[5]=Rr.y,i[9]=rn.y,i[2]=oi.z,i[6]=Rr.z,i[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],x=n[6],m=n[10],d=n[14],_=n[3],y=n[7],v=n[11],w=n[15],E=i[0],A=i[4],P=i[8],M=i[12],b=i[1],I=i[5],O=i[9],z=i[13],k=i[2],X=i[6],W=i[10],j=i[14],F=i[3],$=i[7],nt=i[11],gt=i[15];return r[0]=o*E+a*b+l*k+c*F,r[4]=o*A+a*I+l*X+c*$,r[8]=o*P+a*O+l*W+c*nt,r[12]=o*M+a*z+l*j+c*gt,r[1]=h*E+u*b+p*k+f*F,r[5]=h*A+u*I+p*X+f*$,r[9]=h*P+u*O+p*W+f*nt,r[13]=h*M+u*z+p*j+f*gt,r[2]=g*E+x*b+m*k+d*F,r[6]=g*A+x*I+m*X+d*$,r[10]=g*P+x*O+m*W+d*nt,r[14]=g*M+x*z+m*j+d*gt,r[3]=_*E+y*b+v*k+w*F,r[7]=_*A+y*I+v*X+w*$,r[11]=_*P+y*O+v*W+w*nt,r[15]=_*M+y*z+v*j+w*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*u-i*c*u-r*a*p+n*c*p+i*a*f-n*l*f)+x*(+e*l*f-e*c*p+r*o*p-i*o*f+i*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+d*(-i*a*h-e*l*u+e*a*p+i*o*u-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],x=t[13],m=t[14],d=t[15],_=u*m*c-x*p*c+x*l*f-a*m*f-u*l*d+a*p*d,y=g*p*c-h*m*c-g*l*f+o*m*f+h*l*d-o*p*d,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*d+o*u*d,w=g*u*l-h*x*l-g*a*p+o*x*p+h*a*m-o*u*m,E=e*_+n*y+i*v+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=_*A,t[1]=(x*p*r-u*m*r-x*i*f+n*m*f+u*i*d-n*p*d)*A,t[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*d+n*l*d)*A,t[3]=(u*l*r-a*p*r-u*i*c+n*p*c+a*i*f-n*l*f)*A,t[4]=y*A,t[5]=(h*m*r-g*p*r+g*i*f-e*m*f-h*i*d+e*p*d)*A,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*d-e*l*d)*A,t[7]=(o*p*r-h*l*r+h*i*c-e*p*c-o*i*f+e*l*f)*A,t[8]=v*A,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*d-e*u*d)*A,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*d+e*a*d)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*A,t[12]=w*A,t[13]=(h*x*i-g*u*i+g*n*p-e*x*p-h*n*m+e*u*m)*A,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*A,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*p+e*a*p)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,g=r*u,x=o*h,m=o*u,d=a*u,_=l*c,y=l*h,v=l*u,w=n.x,E=n.y,A=n.z;return i[0]=(1-(x+d))*w,i[1]=(f+v)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(p+d))*E,i[6]=(m+_)*E,i[7]=0,i[8]=(g+y)*A,i[9]=(m-_)*A,i[10]=(1-(p+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=rs.set(i[0],i[1],i[2]).length(),o=rs.set(i[4],i[5],i[6]).length(),a=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],bn.copy(this);let c=1/r,h=1/o,u=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Tn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),p=(e+t)/(e-t),f=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Tn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===zs)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Tn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),f=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Tn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===zs)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new R,bn=new ae,Uu=new R(0,0,0),Fu=new R(1,1,1),oi=new R,Rr=new R,rn=new R,Sc=new ae,bc=new ln,mn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bc.setFromEuler(this),this.setFromQuaternion(bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nu=0,wc=new R,os=new ln,Wn=new ae,Pr=new R,Ds=new R,Ou=new R,Bu=new ln,Tc=new R(1,0,0),Ec=new R(0,1,0),Ac=new R(0,0,1),Cc={type:"added"},zu={type:"removed"},as={type:"childadded",child:null},ja={type:"childremoved",child:null},cn=class s extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new R,e=new mn,n=new ln,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ft}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(Tc,t)}rotateY(t){return this.rotateOnAxis(Ec,t)}rotateZ(t){return this.rotateOnAxis(Ac,t)}translateOnAxis(t,e){return wc.copy(t).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tc,t)}translateY(t){return this.translateOnAxis(Ec,t)}translateZ(t){return this.translateOnAxis(Ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pr.copy(t):Pr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ds,Pr,this.up):Wn.lookAt(Pr,Ds,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),os.setFromRotationMatrix(Wn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cc),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zu),ja.child=t,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cc),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Ou),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Bu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};cn.DEFAULT_UP=new R(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new R,Xn=new R,Qa=new R,qn=new R,ls=new R,cs=new R,Rc=new R,tl=new R,el=new R,nl=new R,il=new he,sl=new he,rl=new he,ci=class s{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){wn.subVectors(i,e),Xn.subVectors(n,e),Qa.subVectors(t,e);let o=wn.dot(wn),a=wn.dot(Xn),l=wn.dot(Qa),c=Xn.dot(Xn),h=Xn.dot(Qa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(t,e),sl.fromBufferAttribute(t,n),rl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(il,r.x),o.addScaledVector(sl,r.y),o.addScaledVector(rl,r.z),o}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),Xn.subVectors(t,e),wn.cross(Xn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),wn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ls.subVectors(i,n),cs.subVectors(r,n),tl.subVectors(t,n);let l=ls.dot(tl),c=cs.dot(tl);if(l<=0&&c<=0)return e.copy(n);el.subVectors(t,i);let h=ls.dot(el),u=cs.dot(el);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ls,o);nl.subVectors(t,r);let f=ls.dot(nl),g=cs.dot(nl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(cs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Rc.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Rc,a);let d=1/(m+x+p);return o=x*d,a=p*d,e.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function ol(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=jt.workingColorSpace){if(t=Ru(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ol(o,r,t+1/3),this.g=ol(o,r,t),this.b=ol(o,r,t-1/3)}return jt.colorSpaceToWorking(this,i),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return jt.workingToColorSpace(ze.copy(this),t),Math.round(qt(ze.r*255,0,255))*65536+Math.round(qt(ze.g*255,0,255))*256+Math.round(qt(ze.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(ze.copy(this),e);let n=ze.r,i=ze.g,r=ze.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ze){jt.workingToColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,i=ze.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Ir);let n=Ha(ai.h,Ir.h,e),i=Ha(ai.s,Ir.s,e),r=Ha(ai.l,Ir.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Jt;Jt.NAMES=Eh;var ku=0,di=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Ci,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qr,this.blendDst=Ke,this.blendEquation=Ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ai,this.stencilZFail=Ai,this.stencilZPass=Ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ci&&(n.blending=this.blending),this.side!==Zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qr&&(n.blendSrc=this.blendSrc),this.blendDst!==Ke&&(n.blendDst=this.blendDst),this.blendEquation!==Ln&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ri&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ws=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new R,Lr=new pt,Vu=0,ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jr,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jr&&(t.usage=this.usage),t}};var Xs=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qs=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Rt=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hu=0,pn=new ae,al=new cn,hs=new R,on=new fi,Us=new fi,Le=new R,ie=class s extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dl(t)?qs:Xs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return al.lookAt(t),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Us.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(on.min,Us.min),on.expandByPoint(Le),Le.addVectors(on.max,Us.max),on.expandByPoint(Le)):(on.expandByPoint(Us.min),on.expandByPoint(Us.max))}on.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(hs.fromBufferAttribute(t,c),Le.add(hs)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new R,l[P]=new R;let c=new R,h=new R,u=new R,p=new pt,f=new pt,g=new pt,x=new R,m=new R;function d(P,M,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,P),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(p),g.sub(p);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[P].add(x),a[M].add(x),a[b].add(x),l[P].add(m),l[M].add(m),l[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,M=_.length;P<M;++P){let b=_[P],I=b.start,O=b.count;for(let z=I,k=I+O;z<k;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new R,v=new R,w=new R,E=new R;function A(P){w.fromBufferAttribute(i,P),E.copy(w);let M=a[P];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(E,M);let I=v.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,M=_.length;P<M;++P){let b=_[P],I=b.start,O=b.count;for(let z=I,k=I+O;z<k;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let d=0;d<h;d++)p[g++]=c[f++]}return new ye(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pc=new ae,Ti=new Hs,Dr=new Ii,Ic=new R,Ur=new R,Fr=new R,Nr=new R,ll=new R,Or=new R,Lc=new R,Br=new R,Yt=class extends cn{constructor(t=new ie,e=new Ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ll.fromBufferAttribute(u,t),o?Or.addScaledVector(ll,h):Or.addScaledVector(ll.sub(e),h))}e.add(Or)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Dr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Dr,Ic)===null||Ti.origin.distanceToSquared(Ic)>(t.far-t.near)**2))&&(Pc.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,w=y;v<w;v+=3){let E=a.getX(v),A=a.getX(v+1),P=a.getX(v+2);i=zr(this,d,t,n,c,h,u,E,A,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);i=zr(this,o,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,w=y;v<w;v+=3){let E=v,A=v+1,P=v+2;i=zr(this,d,t,n,c,h,u,E,A,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let _=m,y=m+1,v=m+2;i=zr(this,o,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Gu(s,t,e,n,i,r,o,a){let l;if(t.side===Fe?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Zn,a),l===null)return null;Br.copy(a),Br.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:s}}function zr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ur),s.getVertexPosition(l,Fr),s.getVertexPosition(c,Nr);let h=Gu(s,t,e,n,Ur,Fr,Nr,Lc);if(h){let u=new R;ci.getBarycoord(Lc,Ur,Fr,Nr,u),i&&(h.uv=ci.getInterpolatedAttribute(i,a,l,c,u,new pt)),r&&(h.uv1=ci.getInterpolatedAttribute(r,a,l,c,u,new pt)),o&&(h.normal=ci.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new R,materialIndex:0};ci.getNormal(Ur,Fr,Nr,p.normal),h.face=p,h.barycoord=u}return h}var Ae=class s extends ie{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function g(x,m,d,_,y,v,w,E,A,P,M){let b=v/A,I=w/P,O=v/2,z=w/2,k=E/2,X=A+1,W=P+1,j=0,F=0,$=new R;for(let nt=0;nt<W;nt++){let gt=nt*I-z;for(let Pt=0;Pt<X;Pt++){let Xt=Pt*b-O;$[x]=Xt*_,$[m]=gt*y,$[d]=k,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[d]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(Pt/A),u.push(1-nt/P),j+=1}}for(let nt=0;nt<P;nt++)for(let gt=0;gt<A;gt++){let Pt=p+gt+X*nt,Xt=p+gt+X*(nt+1),Ht=p+(gt+1)+X*(nt+1),Nt=p+(gt+1)+X*nt;l.push(Pt,Xt,Nt),l.push(Xt,Ht,Nt),F+=6}a.addGroup(f,F,M),f+=F,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){let t={};for(let e=0;e<s.length;e++){let n=zi(s[e]);for(let i in n)t[i]=n[i]}return t}function Wu(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ul(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var Ah={clone:zi,merge:We},Xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xu,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=Wu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ys=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new R,Dc=new pt,Uc=new pt,ke=class extends Ys{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Va*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,Dc,Uc),e.subVectors(Uc,Dc)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Va*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,fs=1,eo=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ke(us,fs,t,e);i.layers=this.layers,this.add(i);let r=new ke(us,fs,t,e);r.layers=this.layers,this.add(r);let o=new ke(us,fs,t,e);o.layers=this.layers,this.add(o);let a=new ke(us,fs,t,e);a.layers=this.layers,this.add(a);let l=new ke(us,fs,t,e);l.layers=this.layers,this.add(l);let c=new ke(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zs=class extends Ue{constructor(t=[],e=Ni,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},no=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Zs(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ae(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:En});r.uniforms.tEquirect.value=e;let o=new Yt(i,r),a=e.minFilter;return e.minFilter===$e&&(e.minFilter=an),new eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Ve=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yu={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yu)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var $s=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},io=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jr,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ye=new R,pi=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Js=class extends Ue{constructor(t=null,e=1,n=1,i,r,o,a,l,c=He,h=He,u,p){super(null,o,a,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class extends ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var cl=new R,Zu=new R,$u=new Ft,Pn=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=cl.subVectors(n,e).cross(Zu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(cl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$u.getNormalMatrix(t),i=this.coplanarPoint(cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new Ii,Ju=new pt(.5,.5),kr=new R,Ks=class{constructor(t=new Pn,e=new Pn,n=new Pn,i=new Pn,r=new Pn,o=new Pn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],g=r[8],x=r[9],m=r[10],d=r[11],_=r[12],y=r[13],v=r[14],w=r[15];if(i[0].setComponents(c-o,f-h,d-g,w-_).normalize(),i[1].setComponents(c+o,f+h,d+g,w+_).normalize(),i[2].setComponents(c+a,f+u,d+x,w+y).normalize(),i[3].setComponents(c-a,f-u,d-x,w-y).normalize(),n)i[4].setComponents(l,p,m,v).normalize(),i[5].setComponents(c-l,f-p,d-m,w-v).normalize();else if(i[4].setComponents(c-l,f-p,d-m,w-v).normalize(),e===Tn)i[5].setComponents(c+l,f+p,d+m,w+v).normalize();else if(e===zs)i[5].setComponents(l,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=Ju.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(kr.x=i.normal.x>0?t.max.x:t.min.x,kr.y=i.normal.y>0?t.max.y:t.min.y,kr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var so=class extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fc=new ae,xl=new Hs,Vr=new Ii,Hr=new R,Di=class extends cn{constructor(t=new ie,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(i),Vr.radius+=r,t.ray.intersectsSphere(Vr)===!1)return;Fc.copy(i).invert(),xl.copy(t.ray).applyMatrix4(Fc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=p,x=f;g<x;g++){let m=c.getX(g);Hr.fromBufferAttribute(u,m),Nc(Hr,m,l,i,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=p,x=f;g<x;g++)Hr.fromBufferAttribute(u,g),Nc(Hr,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nc(s,t,e,n,i,r,o){let a=xl.distanceSqToPoint(s);if(a<e){let l=new R;xl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Un=class extends Ue{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},js=class extends Ue{constructor(t,e,n=vi,i,r,o,a=He,l=He,c,h=ps,u=1){if(h!==ps&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qs=class extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var tr=class s extends ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new R,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Te=class s extends ie{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],f=[],g=0,x=[],m=n/2,d=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(p,3)),this.setAttribute("uv",new Rt(f,2));function _(){let v=new R,w=new R,E=0,A=(e-t)/n;for(let P=0;P<=r;P++){let M=[],b=P/r,I=b*(e-t)+t;for(let O=0;O<=i;O++){let z=O/i,k=z*l+a,X=Math.sin(k),W=Math.cos(k);w.x=I*X,w.y=-b*n+m,w.z=I*W,u.push(w.x,w.y,w.z),v.set(X,A,W).normalize(),p.push(v.x,v.y,v.z),f.push(z,1-b),M.push(g++)}x.push(M)}for(let P=0;P<i;P++)for(let M=0;M<r;M++){let b=x[M][P],I=x[M+1][P],O=x[M+1][P+1],z=x[M][P+1];(t>0||M!==0)&&(h.push(b,I,z),E+=3),(e>0||M!==r-1)&&(h.push(I,O,z),E+=3)}c.addGroup(d,E,0),d+=E}function y(v){let w=g,E=new pt,A=new R,P=0,M=v===!0?t:e,b=v===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,m*b,0),p.push(0,b,0),f.push(.5,.5),g++;let I=g;for(let O=0;O<=i;O++){let k=O/i*l+a,X=Math.cos(k),W=Math.sin(k);A.x=M*W,A.y=m*b,A.z=M*X,u.push(A.x,A.y,A.z),p.push(0,b,0),E.x=X*.5+.5,E.y=W*.5*b+.5,f.push(E.x,E.y),g++}for(let O=0;O<i;O++){let z=w+O,k=I+O;v===!0?h.push(k,k+1,z):h.push(k+1,k,z),P+=3}c.addGroup(d,P,v===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ro=class s extends ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new R,v=new R,w=new R;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],v),f(e[E+2],w),l(y,v,w,_)}function l(_,y,v,w){let E=w+1,A=[];for(let P=0;P<=E;P++){A[P]=[];let M=_.clone().lerp(v,P/E),b=y.clone().lerp(v,P/E),I=E-P;for(let O=0;O<=I;O++)O===0&&P===E?A[P][O]=M:A[P][O]=M.clone().lerp(b,O/I)}for(let P=0;P<E;P++)for(let M=0;M<2*(E-P)-1;M++){let b=Math.floor(M/2);M%2===0?(p(A[P][b+1]),p(A[P+1][b]),p(A[P][b])):(p(A[P][b+1]),p(A[P+1][b+1]),p(A[P+1][b]))}}function c(_){let y=new R;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new R;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=m(_)/2/Math.PI+.5,w=d(_)/Math.PI+.5;o.push(v,1-w)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],w=o[_+4],E=Math.max(y,v,w),A=Math.min(y,v,w);E>.9&&A<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new R,y=new R,v=new R,w=new R,E=new pt,A=new pt,P=new pt;for(let M=0,b=0;M<r.length;M+=9,b+=6){_.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),E.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),w.copy(_).add(y).add(v).divideScalar(3);let I=m(w);x(E,b+0,_,I),x(A,b+2,y,I),x(P,b+4,v,I)}}function x(_,y,v,w){w<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],p=n[i+1]-h,f=(o-h)/p;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new pt:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,i=[],r=[],o=[],a=new R,l=new ae;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(qt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(qt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},er=class extends gn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oo=class extends er{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fl(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,i(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Gr=new R,hl=new Fl,ul=new Fl,fl=new Fl,Jn=class extends gn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Gr.subVectors(i[0],i[1]).add(i[0]),c=Gr);let u=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Gr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Gr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),hl.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,x,m),ul.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,x,m),fl.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),ul.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),fl.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(hl.calc(l),ul.calc(l),fl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Oc(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Ku(s,t){let e=1-s;return e*e*t}function ju(s,t){return 2*(1-s)*s*t}function Qu(s,t){return s*s*t}function Fs(s,t,e,n){return Ku(s,t)+ju(s,e)+Qu(s,n)}function tf(s,t){let e=1-s;return e*e*e*t}function ef(s,t){let e=1-s;return 3*e*e*s*t}function nf(s,t){return 3*(1-s)*s*s*t}function sf(s,t){return s*s*s*t}function Ns(s,t,e,n,i){return tf(s,t)+ef(s,e)+nf(s,n)+sf(s,i)}var ao=class extends gn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,i.x,r.x,o.x,a.x),Ns(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends gn{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,i.x,r.x,o.x,a.x),Ns(t,i.y,r.y,o.y,a.y),Ns(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends gn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends gn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends gn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Fs(t,i.x,r.x,o.x),Fs(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nr=class extends gn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Fs(t,i.x,r.x,o.x),Fs(t,i.y,r.y,o.y),Fs(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Oc(a,l.x,c.x,h.x,u.x),Oc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new pt().fromArray(i))}return this}},rf=Object.freeze({__proto__:null,ArcCurve:oo,CatmullRomCurve3:Jn,CubicBezierCurve:ao,CubicBezierCurve3:lo,EllipseCurve:er,LineCurve:co,LineCurve3:ho,QuadraticBezierCurve:uo,QuadraticBezierCurve3:nr,SplineCurve:fo});var ir=class s extends ro{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ce=class s extends ie{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=qt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new R,p=new pt,f=new R,g=new R,x=new R,m=0,d=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,f.x=d*1,f.y=-m,f.z=d*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=e;_++){let y=n+_*h*i,v=Math.sin(y),w=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*w,o.push(u.x,u.y,u.z),p.x=_/e,p.y=E/(t.length-1),a.push(p.x,p.y);let A=l[3*E+0]*v,P=l[3*E+1],M=l[3*E+0]*w;c.push(A,P,M)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,w=v,E=v+t.length,A=v+t.length+1,P=v+1;r.push(w,E,P),r.push(A,P,E)}this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("uv",new Rt(a,2)),this.setAttribute("normal",new Rt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Ge=class s extends ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,p=e/l,f=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let _=d*p-o;for(let y=0;y<c;y++){let v=y*u-r;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let y=_+c*d,v=_+c*(d+1),w=_+1+c*(d+1),E=_+1+c*d;f.push(y,v,E),f.push(v,w,E)}this.setIndex(f),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var xn=class s extends ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,p=new R,f=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let _=[],y=d/n,v=0;d===0&&o===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let E=w/e;u.x=-t*Math.cos(i+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),m.push(E+v,1-y),_.push(c++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let y=h[d][_+1],v=h[d][_],w=h[d+1][_],E=h[d+1][_+1];(d!==0||o>0)&&f.push(y,v,E),(d!==n-1||l<Math.PI)&&f.push(v,w,E)}this.setIndex(f),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mi=class s extends ie{constructor(t=new nr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new pt,h=new R,u=[],p=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(p,3)),this.setAttribute("uv",new Rt(f,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),_(),d()}function m(y){h=t.getPointAt(y/e,h);let v=o.normals[y],w=o.binormals[y];for(let E=0;E<=i;E++){let A=E/i*Math.PI*2,P=Math.sin(A),M=-Math.cos(A);l.x=M*v.x+P*w.x,l.y=M*v.y+P*w.y,l.z=M*v.z+P*w.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let v=1;v<=i;v++){let w=(i+1)*(y-1)+(v-1),E=(i+1)*y+(v-1),A=(i+1)*y+v,P=(i+1)*(y-1)+v;g.push(w,E,P),g.push(E,A,P)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=i;v++)c.x=y/e,c.y=v/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new rf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var sr=class extends Kt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var po=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mo=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function of(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ui=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},go=class extends Ui{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dl,endingEnd:dl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case pl:r=t,a=2*e-n;break;case ml:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pl:o=t,l=2*n-e;break;case ml:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,_=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let w=0;w!==a;++w)r[w]=d*o[h+w]+_*o[c+w]+y*o[l+w]+v*o[u+w];return r}},xo=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},vo=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wr(e,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wr(t.times,Array),values:Wr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new go(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Os:e=this.InterpolantFactoryMethodDiscrete;break;case $r:e=this.InterpolantFactoryMethodLinear;break;case Xr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return Xr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&of(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[p+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=$r;var gi=class extends hn{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Os;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};_o.prototype.ValueTypeName="color";var yo=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};yo.prototype.ValueTypeName="number";var Mo=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},rr=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends hn{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Os;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends hn{constructor(t,e,n,i){super(t,e,n,i)}};So.prototype.ValueTypeName="vector";var bo=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ch=new bo,wo=class{constructor(t){this.manager=t!==void 0?t:Ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var To=class extends Ys{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Fn=class extends ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Eo=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Nl="\\[\\]\\.:\\/",af=new RegExp("["+Nl+"]","g"),Ol="[^"+Nl+"]",lf="[^"+Nl.replace("\\.","")+"]",cf=/((?:WC+[\/:])*)/.source.replace("WC",Ol),hf=/(WCOD+)?/.source.replace("WCOD",lf),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),df=new RegExp("^"+cf+hf+uf+ff+"$"),pf=["material","materials","bones","map"],vl=class{constructor(t,e,n){let i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(af,"")}static parseTrackName(t){let e=df.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);pf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=vl;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);var Fi=class extends io{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};function Bl(s,t,e,n){let i=mf(n);switch(e){case Rl:return s*t;case Il:return s*t/i.components*i.byteLength;case ko:return s*t/i.components*i.byteLength;case lr:return s*t*2/i.components*i.byteLength;case Vo:return s*t*2/i.components*i.byteLength;case Pl:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case Ho:return s*t*4/i.components*i.byteLength;case cr:case hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ur:case fr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wo:case qo:return Math.max(s,16)*Math.max(t,8)/4;case Go:case Xo:return Math.max(s,8)*Math.max(t,8)/2;case Yo:case Zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ta:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ea:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case na:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ia:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case sa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ra:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case oa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case aa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case la:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ca:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ha:case ua:case fa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case da:case pa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ma:case ga:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mf(s){switch(s){case On:case Tl:return{byteLength:1,components:1};case vs:case El:case _s:return{byteLength:2,components:1};case Bo:case zo:return{byteLength:2,components:4};case vi:case Oo:case vn:return{byteLength:4,components:1};case Al:case Cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jh(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function xf(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){let g=u[p],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vf=`#define PI 3.141592653589793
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
} // validated`,Hf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gf=`vec3 transformedNormal = objectNormal;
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
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,td=`#ifdef USE_ENVMAP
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
#endif`,ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rd=`#ifdef USE_GRADIENTMAP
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
}`,od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cd=`uniform bool receiveShadow;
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
#endif`,hd=`#ifdef USE_ENVMAP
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
#endif`,ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,md=`PhysicalMaterial material;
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
#endif`,gd=`struct PhysicalMaterial {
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
}`,xd=`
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
#endif`,vd=`#if defined( RE_IndirectDiffuse )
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
#endif`,_d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Md=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Td=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ed=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ad=`#if defined( USE_POINTS_UV )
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
#endif`,Cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Id=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ld=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dd=`#ifdef USE_MORPHTARGETS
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
#endif`,Ud=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kd=`#ifdef USE_NORMALMAP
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
#endif`,Vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$d=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,np=`float getShadowMask() {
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
}`,ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,up=`#ifdef USE_TRANSMISSION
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
#endif`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`#include <common>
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
}`,wp=`#if DEPTH_PACKING == 3200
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
}`,Tp=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`uniform float scale;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#define LAMBERT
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
}`,Up=`#define LAMBERT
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
}`,Fp=`#define MATCAP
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
}`,Np=`#define MATCAP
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
}`,Op=`#define NORMAL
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
}`,Bp=`#define NORMAL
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
}`,zp=`#define PHONG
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
}`,kp=`#define PHONG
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
}`,Vp=`#define STANDARD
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
}`,Hp=`#define STANDARD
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
}`,Gp=`#define TOON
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
}`,Wp=`#define TOON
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
}`,Xp=`uniform float size;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,Zp=`uniform vec3 color;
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
}`,$p=`uniform float rotation;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:vf,alphahash_pars_fragment:_f,alphamap_fragment:yf,alphamap_pars_fragment:Mf,alphatest_fragment:Sf,alphatest_pars_fragment:bf,aomap_fragment:wf,aomap_pars_fragment:Tf,batching_pars_vertex:Ef,batching_vertex:Af,begin_vertex:Cf,beginnormal_vertex:Rf,bsdfs:Pf,iridescence_fragment:If,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:Uf,clipping_planes_pars_vertex:Ff,clipping_planes_vertex:Nf,color_fragment:Of,color_pars_fragment:Bf,color_pars_vertex:zf,color_vertex:kf,common:Vf,cube_uv_reflection_fragment:Hf,defaultnormal_vertex:Gf,displacementmap_pars_vertex:Wf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:Zf,colorspace_pars_fragment:$f,envmap_fragment:Jf,envmap_common_pars_fragment:Kf,envmap_pars_fragment:jf,envmap_pars_vertex:Qf,envmap_physical_pars_fragment:hd,envmap_vertex:td,fog_vertex:ed,fog_pars_vertex:nd,fog_fragment:id,fog_pars_fragment:sd,gradientmap_pars_fragment:rd,lightmap_pars_fragment:od,lights_lambert_fragment:ad,lights_lambert_pars_fragment:ld,lights_pars_begin:cd,lights_toon_fragment:ud,lights_toon_pars_fragment:fd,lights_phong_fragment:dd,lights_phong_pars_fragment:pd,lights_physical_fragment:md,lights_physical_pars_fragment:gd,lights_fragment_begin:xd,lights_fragment_maps:vd,lights_fragment_end:_d,logdepthbuf_fragment:yd,logdepthbuf_pars_fragment:Md,logdepthbuf_pars_vertex:Sd,logdepthbuf_vertex:bd,map_fragment:wd,map_pars_fragment:Td,map_particle_fragment:Ed,map_particle_pars_fragment:Ad,metalnessmap_fragment:Cd,metalnessmap_pars_fragment:Rd,morphinstance_vertex:Pd,morphcolor_vertex:Id,morphnormal_vertex:Ld,morphtarget_pars_vertex:Dd,morphtarget_vertex:Ud,normal_fragment_begin:Fd,normal_fragment_maps:Nd,normal_pars_fragment:Od,normal_pars_vertex:Bd,normal_vertex:zd,normalmap_pars_fragment:kd,clearcoat_normal_fragment_begin:Vd,clearcoat_normal_fragment_maps:Hd,clearcoat_pars_fragment:Gd,iridescence_pars_fragment:Wd,opaque_fragment:Xd,packing:qd,premultiplied_alpha_fragment:Yd,project_vertex:Zd,dithering_fragment:$d,dithering_pars_fragment:Jd,roughnessmap_fragment:Kd,roughnessmap_pars_fragment:jd,shadowmap_pars_fragment:Qd,shadowmap_pars_vertex:tp,shadowmap_vertex:ep,shadowmask_pars_fragment:np,skinbase_vertex:ip,skinning_pars_vertex:sp,skinning_vertex:rp,skinnormal_vertex:op,specularmap_fragment:ap,specularmap_pars_fragment:lp,tonemapping_fragment:cp,tonemapping_pars_fragment:hp,transmission_fragment:up,transmission_pars_fragment:fp,uv_pars_fragment:dp,uv_pars_vertex:pp,uv_vertex:mp,worldpos_vertex:gp,background_vert:xp,background_frag:vp,backgroundCube_vert:_p,backgroundCube_frag:yp,cube_vert:Mp,cube_frag:Sp,depth_vert:bp,depth_frag:wp,distanceRGBA_vert:Tp,distanceRGBA_frag:Ep,equirect_vert:Ap,equirect_frag:Cp,linedashed_vert:Rp,linedashed_frag:Pp,meshbasic_vert:Ip,meshbasic_frag:Lp,meshlambert_vert:Dp,meshlambert_frag:Up,meshmatcap_vert:Fp,meshmatcap_frag:Np,meshnormal_vert:Op,meshnormal_frag:Bp,meshphong_vert:zp,meshphong_frag:kp,meshphysical_vert:Vp,meshphysical_frag:Hp,meshtoon_vert:Gp,meshtoon_frag:Wp,points_vert:Xp,points_frag:qp,shadow_vert:Yp,shadow_frag:Zp,sprite_vert:$p,sprite_frag:Jp},ct={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Bn={basic:{uniforms:We([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:We([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:We([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:We([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:We([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:We([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:We([ct.points,ct.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:We([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:We([ct.common,ct.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:We([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:We([ct.sprite,ct.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:We([ct.common,ct.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:We([ct.lights,ct.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Bn.physical={uniforms:We([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var xa={r:0,b:0,g:0},ki=new mn,Kp=new ae;function jp(s,t,e,n,i,r,o){let a=new Jt(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,w=g(y);w===null?d(a,l):w&&w.isColor&&(d(w,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,v){let w=g(v);w&&(w.isCubeTexture||w.mapping===or)?(h===void 0&&(h=new Yt(new Ae(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:zi(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ki.copy(v.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(ki)),h.material.toneMapped=jt.getTransfer(w.colorSpace)!==ne,(u!==w||p!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,p=w.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Yt(new Ge(2,2),new Kt({name:"BackgroundMaterial",uniforms:zi(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=jt.getTransfer(w.colorSpace)!==ne,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||p!==w.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,p=w.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,v){y.getRGB(xa,Ul(s)),n.buffers.color.setClear(xa.r,xa.g,xa.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:x,addToRenderList:m,dispose:_}}function Qp(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(b,I,O,z,k){let X=!1,W=u(z,O,I);r!==W&&(r=W,c(r.object)),X=f(b,z,O,k),X&&g(b,z,O,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(b,I,O,z),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,I,O){let z=O.wireframe===!0,k=n[b.id];k===void 0&&(k={},n[b.id]=k);let X=k[I.id];X===void 0&&(X={},k[I.id]=X);let W=X[z];return W===void 0&&(W=p(l()),X[z]=W),W}function p(b){let I=[],O=[],z=[];for(let k=0;k<e;k++)I[k]=0,O[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:z,object:b,attributes:{},index:null}}function f(b,I,O,z){let k=r.attributes,X=I.attributes,W=0,j=O.getAttributes();for(let F in j)if(j[F].location>=0){let nt=k[F],gt=X[F];if(gt===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor)),nt===void 0||nt.attribute!==gt||gt&&nt.data!==gt.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(b,I,O,z){let k={},X=I.attributes,W=0,j=O.getAttributes();for(let F in j)if(j[F].location>=0){let nt=X[F];nt===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor));let gt={};gt.attribute=nt,nt&&nt.data&&(gt.data=nt.data),k[F]=gt,W++}r.attributes=k,r.attributesNum=W,r.index=z}function x(){let b=r.newAttributes;for(let I=0,O=b.length;I<O;I++)b[I]=0}function m(b){d(b,0)}function d(b,I){let O=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;O[b]=1,z[b]===0&&(s.enableVertexAttribArray(b),z[b]=1),k[b]!==I&&(s.vertexAttribDivisor(b,I),k[b]=I)}function _(){let b=r.newAttributes,I=r.enabledAttributes;for(let O=0,z=I.length;O<z;O++)I[O]!==b[O]&&(s.disableVertexAttribArray(O),I[O]=0)}function y(b,I,O,z,k,X,W){W===!0?s.vertexAttribIPointer(b,I,O,k,X):s.vertexAttribPointer(b,I,O,z,k,X)}function v(b,I,O,z){x();let k=z.attributes,X=O.getAttributes(),W=I.defaultAttributeValues;for(let j in X){let F=X[j];if(F.location>=0){let $=k[j];if($===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){let nt=$.normalized,gt=$.itemSize,Pt=t.get($);if(Pt===void 0)continue;let Xt=Pt.buffer,Ht=Pt.type,Nt=Pt.bytesPerElement,Y=Ht===s.INT||Ht===s.UNSIGNED_INT||$.gpuType===Oo;if($.isInterleavedBufferAttribute){let J=$.data,H=J.stride,at=$.offset;if(J.isInstancedInterleavedBuffer){for(let lt=0;lt<F.locationSize;lt++)d(F.location+lt,J.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let lt=0;lt<F.locationSize;lt++)m(F.location+lt);s.bindBuffer(s.ARRAY_BUFFER,Xt);for(let lt=0;lt<F.locationSize;lt++)y(F.location+lt,gt/F.locationSize,Ht,nt,H*Nt,(at+gt/F.locationSize*lt)*Nt,Y)}else{if($.isInstancedBufferAttribute){for(let J=0;J<F.locationSize;J++)d(F.location+J,$.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let J=0;J<F.locationSize;J++)m(F.location+J);s.bindBuffer(s.ARRAY_BUFFER,Xt);for(let J=0;J<F.locationSize;J++)y(F.location+J,gt/F.locationSize,Ht,nt,gt*Nt,gt/F.locationSize*J*Nt,Y)}}else if(W!==void 0){let nt=W[j];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(F.location,nt);break;case 3:s.vertexAttrib3fv(F.location,nt);break;case 4:s.vertexAttrib4fv(F.location,nt);break;default:s.vertexAttrib1fv(F.location,nt)}}}}_()}function w(){P();for(let b in n){let I=n[b];for(let O in I){let z=I[O];for(let k in z)h(z[k].object),delete z[k];delete I[O]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let O in I){let z=I[O];for(let k in z)h(z[k].object),delete z[k];delete I[O]}delete n[b.id]}function A(b){for(let I in n){let O=n[I];if(O[b.id]===void 0)continue;let z=O[b.id];for(let k in z)h(z[k].object),delete z[k];delete O[b.id]}}function P(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function tm(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,p){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*p[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function em(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==_n&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===_s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==On&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vn&&!P)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:E}}function nm(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Pn,a=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||i;return i=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,y=_*4,v=d.clippingState||null;l.value=v,v=h(g,p,y,f);for(let w=0;w!==y;++w)v[w]=e[w];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=f+x*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function im(s){let t=new WeakMap;function e(o,a){return a===Uo?o.mapping=Ni:a===Fo&&(o.mapping=Oi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Uo||a===Fo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new no(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var bs=4,Rh=[.125,.215,.35,.446,.526,.582],Gi=20,zl=new To,Ph=new Jt,kl=null,Vl=0,Hl=0,Gl=!1,Hi=(1+Math.sqrt(5))/2,Ss=1/Hi,Ih=[new R(-Hi,Ss,0),new R(Hi,Ss,0),new R(-Ss,0,Hi),new R(Ss,0,Hi),new R(0,Hi,-Ss),new R(0,Hi,Ss),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],sm=new R,ya=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=sm}=r;kl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kl,Vl,Hl),this._renderer.xr.enabled=Gl,t.scissorTest=!1,va(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ni||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:_s,format:_n,colorSpace:Pi,depthBuffer:!1},i=Lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rm(r)),this._blurMaterial=om(r,t,e)}return i}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,zl)}_sceneToCubeUV(t,e,n,i,r){let l=new ke(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(Ph),u.toneMapping=jn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Ws({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),m=new Yt(new Ae,x),d=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,d=!0):(x.color.copy(Ph),d=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;va(i,v*w,y>2?w:0,w,w),u.setRenderTarget(i),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ni||t.mapping===Oi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Yt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;va(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,zl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ih[(i-r-1)%Ih.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Yt(this._lodPlanes[i],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Gi;m>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);let d=[],_=0;for(let A=0;A<Gi;++A){let P=A/x,M=Math.exp(-P*P/2);d.push(M),A===0?_+=M:A<m&&(_+=2*M)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;let v=this._sizeLods[i],w=3*v*(i>y-bs?i-y+bs:0),E=4*(this._cubeSize-v);va(e,w,E,3*v,2*v),l.setRenderTarget(e),l.render(u,zl)}};function rm(s){let t=[],e=[],n=[],i=s,r=s-bs+1+Rh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-bs?l=Rh[o-s+bs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*f),y=new Float32Array(m*g*f),v=new Float32Array(d*g*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,P=E>2?0:-1,M=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];_.set(M,x*g*E),y.set(p,m*g*E);let b=[E,E,E,E,E,E];v.set(b,d*g*E)}let w=new ie;w.setAttribute("position",new ye(_,x)),w.setAttribute("uv",new ye(y,m)),w.setAttribute("faceIndex",new ye(v,d)),t.push(w),i>bs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lh(s,t,e){let n=new Dn(s,t,e);return n.texture.mapping=or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function va(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function om(s,t,e){let n=new Float32Array(Gi),i=new R(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Dh(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Uh(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function am(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Uo||l===Fo,h=l===Ni||l===Oi;if(c||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new ya(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new ya(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lm(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ms("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function cm(s,t,e,n){let i={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let f in p)t.update(p[f],s.ARRAY_BUFFER)}function c(u){let p=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let w=_[y+0],E=_[y+1],A=_[y+2];p.push(w,E,E,A,A,w)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let w=y+0,E=y+1,A=y+2;p.push(w,E,E,A,A,w)}}else return;let m=new(Dl(p)?qs:Xs)(p,1);m.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hm(s,t,e){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){s.drawElements(n,f,r,p*o),e.update(f,n,1)}function c(p,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,p*o,g),e.update(f,n,g))}function h(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,n,1)}function u(p,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,f[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=f[_]*x[_];e.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function um(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function fm(s,t,e){let n=new WeakMap,i=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*w*4*u),A=new Vs(E,v,w,u);A.type=vn,A.needsUpdate=!0;let P=y*4;for(let b=0;b<u;b++){let I=m[b],O=d[b],z=_[b],k=v*w*4*b;for(let X=0;X<I.count;X++){let W=X*P;f===!0&&(i.fromBufferAttribute(I,X),E[k+W+0]=i.x,E[k+W+1]=i.y,E[k+W+2]=i.z,E[k+W+3]=0),g===!0&&(i.fromBufferAttribute(O,X),E[k+W+4]=i.x,E[k+W+5]=i.y,E[k+W+6]=i.z,E[k+W+7]=0),x===!0&&(i.fromBufferAttribute(z,X),E[k+W+8]=i.x,E[k+W+9]=i.y,E[k+W+10]=i.z,E[k+W+11]=z.itemSize===4?i.w:1)}}p={count:u,texture:A,size:new pt(v,w)},n.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function dm(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Qh=new Ue,Fh=new js(1,1),tu=new Vs,eu=new to,nu=new Zs,Nh=[],Oh=[],Bh=new Float32Array(16),zh=new Float32Array(9),kh=new Float32Array(4);function Ts(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Nh[i];if(r===void 0&&(r=new Float32Array(i),Nh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Sa(s,t){let e=Oh[t];e===void 0&&(e=new Int32Array(t),Oh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function pm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function mm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function gm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function xm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function vm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;kh.set(n),s.uniformMatrix2fv(this.addr,!1,kh),Pe(e,n)}}function _m(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;zh.set(n),s.uniformMatrix3fv(this.addr,!1,zh),Pe(e,n)}}function ym(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;Bh.set(n),s.uniformMatrix4fv(this.addr,!1,Bh),Pe(e,n)}}function Mm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Sm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function bm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function wm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function Tm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Em(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function Am(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function Cm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function Rm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Fh.compareFunction=Ll,r=Fh):r=Qh,e.setTexture2D(t||r,i)}function Pm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||eu,i)}function Im(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||nu,i)}function Lm(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||tu,i)}function Dm(s){switch(s){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return xm;case 35674:return vm;case 35675:return _m;case 35676:return ym;case 5124:case 35670:return Mm;case 35667:case 35671:return Sm;case 35668:case 35672:return bm;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Em;case 36295:return Am;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Lm}}function Um(s,t){s.uniform1fv(this.addr,t)}function Fm(s,t){let e=Ts(t,this.size,2);s.uniform2fv(this.addr,e)}function Nm(s,t){let e=Ts(t,this.size,3);s.uniform3fv(this.addr,e)}function Om(s,t){let e=Ts(t,this.size,4);s.uniform4fv(this.addr,e)}function Bm(s,t){let e=Ts(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function zm(s,t){let e=Ts(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function km(s,t){let e=Ts(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Vm(s,t){s.uniform1iv(this.addr,t)}function Hm(s,t){s.uniform2iv(this.addr,t)}function Gm(s,t){s.uniform3iv(this.addr,t)}function Wm(s,t){s.uniform4iv(this.addr,t)}function Xm(s,t){s.uniform1uiv(this.addr,t)}function qm(s,t){s.uniform2uiv(this.addr,t)}function Ym(s,t){s.uniform3uiv(this.addr,t)}function Zm(s,t){s.uniform4uiv(this.addr,t)}function $m(s,t,e){let n=this.cache,i=t.length,r=Sa(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Qh,r[o])}function Jm(s,t,e){let n=this.cache,i=t.length,r=Sa(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||eu,r[o])}function Km(s,t,e){let n=this.cache,i=t.length,r=Sa(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||nu,r[o])}function jm(s,t,e){let n=this.cache,i=t.length,r=Sa(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||tu,r[o])}function Qm(s){switch(s){case 5126:return Um;case 35664:return Fm;case 35665:return Nm;case 35666:return Om;case 35674:return Bm;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Vm;case 35667:case 35671:return Hm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return jm}}var Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dm(e.type)}},ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qm(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function Vh(s,t){s.seq.push(t),s.map[t.id]=t}function t0(s,t,e){let n=s.name,i=n.length;for(Wl.lastIndex=0;;){let r=Wl.exec(n),o=Wl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Vh(e,c===void 0?new Xl(a,s,t):new ql(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Yl(a),Vh(e,u)),e=u}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);t0(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Hh(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var e0=37297,n0=0;function i0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Gh=new Ft;function s0(s){jt._getMatrix(Gh,jt.workingColorSpace,s);let t=`mat3( ${Gh.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(s)){case Bs:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Wh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+i0(s.getShaderSource(t),a)}else return r}function r0(s,t){let e=s0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o0(s,t){let e;switch(t){case rh:e="Linear";break;case oh:e="Reinhard";break;case ah:e="Cineon";break;case lh:e="ACESFilmic";break;case hh:e="AgX";break;case uh:e="Neutral";break;case ch:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _a=new R;function a0(){jt.getLuminanceCoefficients(_a);let s=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function c0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function dr(s){return s!==""}function Xh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(s){return s.replace(u0,d0)}var f0=new Map;function d0(s,t){let e=Wt[t];if(e===void 0){let n=f0.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zl(e)}var p0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(s){return s.replace(p0,m0)}function m0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zh(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function g0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function x0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ni:case Oi:t="ENVMAP_TYPE_CUBE";break;case or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v0(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Oi&&(t="ENVMAP_MODE_REFRACTION"),t}function _0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case bl:t="ENVMAP_BLENDING_MULTIPLY";break;case ih:t="ENVMAP_BLENDING_MIX";break;case sh:t="ENVMAP_BLENDING_ADD";break}return t}function y0(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function M0(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=g0(e),c=x0(e),h=v0(e),u=_0(e),p=y0(e),f=l0(e),g=c0(r),x=i.createProgram(),m,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),d.length>0&&(d+=`
`)):(m=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),d=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==jn?o0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,r0("linearToOutputTexel",e.outputColorSpace),a0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),o=Zl(o),o=Xh(o,e),o=qh(o,e),a=Zl(a),a=Xh(a,e),a=qh(a,e),o=Yh(o),a=Yh(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===ue?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ue?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=_+m+o,v=_+d+a,w=Hh(i,i.VERTEX_SHADER,y),E=Hh(i,i.FRAGMENT_SHADER,v);i.attachShader(x,w),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(I){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(x)||"",z=i.getShaderInfoLog(w)||"",k=i.getShaderInfoLog(E)||"",X=O.trim(),W=z.trim(),j=k.trim(),F=!0,$=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,E);else{let nt=Wh(i,w,"vertex"),gt=Wh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+X+`
`+nt+`
`+gt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(W===""||j==="")&&($=!1);$&&(I.diagnostics={runnable:F,programLog:X,vertexShader:{log:W,prefix:m},fragmentShader:{log:j,prefix:d}})}i.deleteShader(w),i.deleteShader(E),P=new ws(i,x),M=h0(i,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,e0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var S0=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jl(t),e.set(t,n)),n}},Jl=class{constructor(t){this.id=S0++,this.code=t,this.usedTimes=0}};function b0(s,t,e,n,i,r,o){let a=new Gs,l=new $l,c=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,O,z){let k=O.fog,X=z.geometry,W=M.isMeshStandardMaterial?O.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||W),F=j&&j.mapping===or?j.image.height:null,$=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let nt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=nt!==void 0?nt.length:0,Pt=0;X.morphAttributes.position!==void 0&&(Pt=1),X.morphAttributes.normal!==void 0&&(Pt=2),X.morphAttributes.color!==void 0&&(Pt=3);let Xt,Ht,Nt,Y;if($){let ee=Bn[$];Xt=ee.vertexShader,Ht=ee.fragmentShader}else Xt=M.vertexShader,Ht=M.fragmentShader,l.update(M),Nt=l.getVertexShaderID(M),Y=l.getFragmentShaderID(M);let J=s.getRenderTarget(),H=s.state.buffers.depth.getReversed(),at=z.isInstancedMesh===!0,lt=z.isBatchedMesh===!0,zt=!!M.map,Ee=!!M.matcap,L=!!j,ge=!!M.aoMap,Bt=!!M.lightMap,Dt=!!M.bumpMap,yt=!!M.normalMap,xe=!!M.displacementMap,Mt=!!M.emissiveMap,Gt=!!M.metalnessMap,Ie=!!M.roughnessMap,be=M.anisotropy>0,C=M.clearcoat>0,S=M.dispersion>0,B=M.iridescence>0,Z=M.sheen>0,Q=M.transmission>0,q=be&&!!M.anisotropyMap,Tt=C&&!!M.clearcoatMap,rt=C&&!!M.clearcoatNormalMap,St=C&&!!M.clearcoatRoughnessMap,bt=B&&!!M.iridescenceMap,it=B&&!!M.iridescenceThicknessMap,dt=Z&&!!M.sheenColorMap,Lt=Z&&!!M.sheenRoughnessMap,wt=!!M.specularMap,ut=!!M.specularColorMap,kt=!!M.specularIntensityMap,D=Q&&!!M.transmissionMap,st=Q&&!!M.thicknessMap,ot=!!M.gradientMap,xt=!!M.alphaMap,tt=M.alphaTest>0,K=!!M.alphaHash,_t=!!M.extensions,Ot=jn;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ot=s.toneMapping);let fe={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:Xt,fragmentShader:Ht,defines:M.defines,customVertexShaderID:Nt,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:lt,batchingColor:lt&&z._colorsTexture!==null,instancing:at,instancingColor:at&&z.instanceColor!==null,instancingMorph:at&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Pi,alphaToCoverage:!!M.alphaToCoverage,map:zt,matcap:Ee,envMap:L,envMapMode:L&&j.mapping,envMapCubeUVHeight:F,aoMap:ge,lightMap:Bt,bumpMap:Dt,normalMap:yt,displacementMap:p&&xe,emissiveMap:Mt,normalMapObjectSpace:yt&&M.normalMapType===gh,normalMapTangentSpace:yt&&M.normalMapType===mh,metalnessMap:Gt,roughnessMap:Ie,anisotropy:be,anisotropyMap:q,clearcoat:C,clearcoatMap:Tt,clearcoatNormalMap:rt,clearcoatRoughnessMap:St,dispersion:S,iridescence:B,iridescenceMap:bt,iridescenceThicknessMap:it,sheen:Z,sheenColorMap:dt,sheenRoughnessMap:Lt,specularMap:wt,specularColorMap:ut,specularIntensityMap:kt,transmission:Q,transmissionMap:D,thicknessMap:st,gradientMap:ot,opaque:M.transparent===!1&&M.blending===Ci&&M.alphaToCoverage===!1,alphaMap:xt,alphaTest:tt,alphaHash:K,combine:M.combine,mapUv:zt&&x(M.map.channel),aoMapUv:ge&&x(M.aoMap.channel),lightMapUv:Bt&&x(M.lightMap.channel),bumpMapUv:Dt&&x(M.bumpMap.channel),normalMapUv:yt&&x(M.normalMap.channel),displacementMapUv:xe&&x(M.displacementMap.channel),emissiveMapUv:Mt&&x(M.emissiveMap.channel),metalnessMapUv:Gt&&x(M.metalnessMap.channel),roughnessMapUv:Ie&&x(M.roughnessMap.channel),anisotropyMapUv:q&&x(M.anisotropyMap.channel),clearcoatMapUv:Tt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(M.sheenRoughnessMap.channel),specularMapUv:wt&&x(M.specularMap.channel),specularColorMapUv:ut&&x(M.specularColorMap.channel),specularIntensityMapUv:kt&&x(M.specularIntensityMap.channel),transmissionMapUv:D&&x(M.transmissionMap.channel),thicknessMapUv:st&&x(M.thicknessMap.channel),alphaMapUv:xt&&x(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(yt||be),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(zt||xt),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ot,decodeVideoTexture:zt&&M.map.isVideoTexture===!0&&jt.getTransfer(M.map.colorSpace)===ne,decodeVideoTextureEmissive:Mt&&M.emissiveMap.isVideoTexture===!0&&jt.getTransfer(M.emissiveMap.colorSpace)===ne,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ne,flipSided:M.side===Fe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:_t&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&M.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function d(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(_(b,M),y(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function _(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=g[M.type],I;if(b){let O=Bn[b];I=Ah.clone(O.uniforms)}else I=M.uniforms;return I}function w(M,b){let I;for(let O=0,z=h.length;O<z;O++){let k=h[O];if(k.cacheKey===b){I=k,++I.usedTimes;break}}return I===void 0&&(I=new M0(s,b,M,r),h.push(I)),I}function E(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:P}}function w0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function T0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function $h(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Jh(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,p,f,g,x,m){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,p,f,g,x,m){let d=o(u,p,f,g,x,m);f.transmission>0?n.push(d):f.transparent===!0?i.push(d):e.push(d)}function l(u,p,f,g,x,m){let d=o(u,p,f,g,x,m);f.transmission>0?n.unshift(d):f.transparent===!0?i.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||T0),n.length>1&&n.sort(p||$h),i.length>1&&i.sort(p||$h)}function h(){for(let u=t,p=s.length;u<p;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function E0(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Jh,s.set(n,[o])):i>=r.length?(o=new Jh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function A0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Jt};break;case"SpotLight":e={position:new R,direction:new R,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function C0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var R0=0;function P0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function I0(s){let t=new A0,e=C0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let i=new R,r=new ae,o=new ae;function a(c){let h=0,u=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,d=0,_=0,y=0,v=0,w=0,E=0,A=0;c.sort(P0);for(let M=0,b=c.length;M<b;M++){let I=c[M],O=I.color,z=I.intensity,k=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*z,u+=O.g*z,p+=O.b*z;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],z);A++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,F=e.get(I);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=I.shadow.matrix,_++}n.directional[f]=W,f++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(O).multiplyScalar(z),W.distance=k,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[x]=W;let j=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,j.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=j.matrix,I.castShadow){let F=e.get(I);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=X,v++}x++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(O).multiplyScalar(z),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let j=I.shadow,F=e.get(I);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,F.shadowCameraNear=j.camera.near,F.shadowCameraFar=j.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=W,g++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(z),W.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[d]=W,d++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==_||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==w||P.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=_,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=w,P.numLightProbes=A,n.version=R0++)}function l(c,h){let u=0,p=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let y=c[d];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Kh(s){let t=new I0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function L0(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Kh(s),t.set(i,[a])):r>=o.length?(a=new Kh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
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
}`;function F0(s,t,e){let n=new Ks,i=new pt,r=new pt,o=new he,a=new po({depthPacking:ph}),l=new mo,c={},h=e.maxTextureSize,u={[Zn]:Fe,[Fe]:Zn,[Ne]:Ne},p=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:D0,fragmentShader:U0}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new ie;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Yt(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let d=this.type;this.render=function(E,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),O=s.state;O.setBlending(En),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=d!==Nn&&this.type===Nn,k=d===Nn&&this.type!==Nn;for(let X=0,W=E.length;X<W;X++){let j=E[X],F=j.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let $=F.getFrameExtents();if(i.multiply($),r.copy(F.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,F.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,F.mapSize.y=r.y)),F.map===null||z===!0||k===!0){let gt=this.type!==Nn?{minFilter:He,magFilter:He}:{};F.map!==null&&F.map.dispose(),F.map=new Dn(i.x,i.y,gt),F.map.texture.name=j.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let nt=F.getViewportCount();for(let gt=0;gt<nt;gt++){let Pt=F.getViewport(gt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),O.viewport(o),F.updateMatrices(j,gt),n=F.getFrustum(),v(A,P,F.camera,j,this.type)}F.isPointLightShadow!==!0&&this.type===Nn&&_(F,P),F.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(M,b,I)};function _(E,A){let P=t.update(x);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Dn(i.x,i.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,P,p,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,P,f,x,null)}function y(E,A,P,M){let b=null,I=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)b=I;else if(b=P.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=b.uuid,z=A.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let X=k[z];X===void 0&&(X=b.clone(),k[z]=X,A.addEventListener("dispose",w)),b=X}if(b.visible=A.visible,b.wireframe=A.wireframe,M===Nn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=s.properties.get(b);O.light=P}return b}function v(E,A,P,M,b){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Nn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let z=t.update(E),k=E.material;if(Array.isArray(k)){let X=z.groups;for(let W=0,j=X.length;W<j;W++){let F=X[W],$=k[F.materialIndex];if($&&$.visible){let nt=y(E,$,M,b);E.onBeforeShadow(s,E,A,P,z,nt,F),s.renderBufferDirect(P,null,z,nt,E,F),E.onAfterShadow(s,E,A,P,z,nt,F)}}}else if(k.visible){let X=y(E,k,M,b);E.onBeforeShadow(s,E,A,P,z,X,null),s.renderBufferDirect(P,null,z,X,E,null),E.onAfterShadow(s,E,A,P,z,X,null)}}let O=E.children;for(let z=0,k=O.length;z<k;z++)v(O[z],A,P,M,b)}function w(E){E.target.removeEventListener("dispose",w);for(let P in c){let M=c[P],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var N0={[Ao]:Co,[Ro]:Lo,[Po]:Do,[Ri]:Io,[Co]:Ao,[Lo]:Ro,[Do]:Po,[Io]:Ri};function O0(s,t){function e(){let D=!1,st=new he,ot=null,xt=new he(0,0,0,0);return{setMask:function(tt){ot!==tt&&!D&&(s.colorMask(tt,tt,tt,tt),ot=tt)},setLocked:function(tt){D=tt},setClear:function(tt,K,_t,Ot,fe){fe===!0&&(tt*=Ot,K*=Ot,_t*=Ot),st.set(tt,K,_t,Ot),xt.equals(st)===!1&&(s.clearColor(tt,K,_t,Ot),xt.copy(st))},reset:function(){D=!1,ot=null,xt.set(-1,0,0,0)}}}function n(){let D=!1,st=!1,ot=null,xt=null,tt=null;return{setReversed:function(K){if(st!==K){let _t=t.get("EXT_clip_control");K?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),st=K;let Ot=tt;tt=null,this.setClear(Ot)}},getReversed:function(){return st},setTest:function(K){K?J(s.DEPTH_TEST):H(s.DEPTH_TEST)},setMask:function(K){ot!==K&&!D&&(s.depthMask(K),ot=K)},setFunc:function(K){if(st&&(K=N0[K]),xt!==K){switch(K){case Ao:s.depthFunc(s.NEVER);break;case Co:s.depthFunc(s.ALWAYS);break;case Ro:s.depthFunc(s.LESS);break;case Ri:s.depthFunc(s.LEQUAL);break;case Po:s.depthFunc(s.EQUAL);break;case Io:s.depthFunc(s.GEQUAL);break;case Lo:s.depthFunc(s.GREATER);break;case Do:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xt=K}},setLocked:function(K){D=K},setClear:function(K){tt!==K&&(st&&(K=1-K),s.clearDepth(K),tt=K)},reset:function(){D=!1,ot=null,xt=null,tt=null,st=!1}}}function i(){let D=!1,st=null,ot=null,xt=null,tt=null,K=null,_t=null,Ot=null,fe=null;return{setTest:function(ee){D||(ee?J(s.STENCIL_TEST):H(s.STENCIL_TEST))},setMask:function(ee){st!==ee&&!D&&(s.stencilMask(ee),st=ee)},setFunc:function(ee,Vn,Rn){(ot!==ee||xt!==Vn||tt!==Rn)&&(s.stencilFunc(ee,Vn,Rn),ot=ee,xt=Vn,tt=Rn)},setOp:function(ee,Vn,Rn){(K!==ee||_t!==Vn||Ot!==Rn)&&(s.stencilOp(ee,Vn,Rn),K=ee,_t=Vn,Ot=Rn)},setLocked:function(ee){D=ee},setClear:function(ee){fe!==ee&&(s.clearStencil(ee),fe=ee)},reset:function(){D=!1,st=null,ot=null,xt=null,tt=null,K=null,_t=null,Ot=null,fe=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,_=null,y=null,v=null,w=null,E=null,A=new Jt(0,0,0),P=0,M=!1,b=null,I=null,O=null,z=null,k=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(F)[1]),W=j>=1):F.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),W=j>=2);let $=null,nt={},gt=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),Xt=new he().fromArray(gt),Ht=new he().fromArray(Pt);function Nt(D,st,ot,xt){let tt=new Uint8Array(4),K=s.createTexture();s.bindTexture(D,K),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _t=0;_t<ot;_t++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,xt,0,s.RGBA,s.UNSIGNED_BYTE,tt):s.texImage2D(st+_t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,tt);return K}let Y={};Y[s.TEXTURE_2D]=Nt(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(s.DEPTH_TEST),o.setFunc(Ri),Dt(!1),yt(_l),J(s.CULL_FACE),ge(En);function J(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function H(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function at(D,st){return u[D]!==st?(s.bindFramebuffer(D,st),u[D]=st,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=st),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=st),!0):!1}function lt(D,st){let ot=f,xt=!1;if(D){ot=p.get(st),ot===void 0&&(ot=[],p.set(st,ot));let tt=D.textures;if(ot.length!==tt.length||ot[0]!==s.COLOR_ATTACHMENT0){for(let K=0,_t=tt.length;K<_t;K++)ot[K]=s.COLOR_ATTACHMENT0+K;ot.length=tt.length,xt=!0}}else ot[0]!==s.BACK&&(ot[0]=s.BACK,xt=!0);xt&&s.drawBuffers(ot)}function zt(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let Ee={[Ln]:s.FUNC_ADD,[Vc]:s.FUNC_SUBTRACT,[Hc]:s.FUNC_REVERSE_SUBTRACT};Ee[Gc]=s.MIN,Ee[Wc]=s.MAX;let L={[Xc]:s.ZERO,[je]:s.ONE,[qc]:s.SRC_COLOR,[qr]:s.SRC_ALPHA,[jc]:s.SRC_ALPHA_SATURATE,[Jc]:s.DST_COLOR,[Zc]:s.DST_ALPHA,[Yc]:s.ONE_MINUS_SRC_COLOR,[Ke]:s.ONE_MINUS_SRC_ALPHA,[Kc]:s.ONE_MINUS_DST_COLOR,[$c]:s.ONE_MINUS_DST_ALPHA,[Qc]:s.CONSTANT_COLOR,[th]:s.ONE_MINUS_CONSTANT_COLOR,[eh]:s.CONSTANT_ALPHA,[nh]:s.ONE_MINUS_CONSTANT_ALPHA};function ge(D,st,ot,xt,tt,K,_t,Ot,fe,ee){if(D===En){x===!0&&(H(s.BLEND),x=!1);return}if(x===!1&&(J(s.BLEND),x=!0),D!==An){if(D!==m||ee!==M){if((d!==Ln||v!==Ln)&&(s.blendEquation(s.FUNC_ADD),d=Ln,v=Ln),ee)switch(D){case Ci:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kn:s.blendFunc(s.ONE,s.ONE);break;case Ml:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ci:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ml:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,y=null,w=null,E=null,A.set(0,0,0),P=0,m=D,M=ee}return}tt=tt||st,K=K||ot,_t=_t||xt,(st!==d||tt!==v)&&(s.blendEquationSeparate(Ee[st],Ee[tt]),d=st,v=tt),(ot!==_||xt!==y||K!==w||_t!==E)&&(s.blendFuncSeparate(L[ot],L[xt],L[K],L[_t]),_=ot,y=xt,w=K,E=_t),(Ot.equals(A)===!1||fe!==P)&&(s.blendColor(Ot.r,Ot.g,Ot.b,fe),A.copy(Ot),P=fe),m=D,M=!1}function Bt(D,st){D.side===Ne?H(s.CULL_FACE):J(s.CULL_FACE);let ot=D.side===Fe;st&&(ot=!ot),Dt(ot),D.blending===Ci&&D.transparent===!1?ge(En):ge(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let xt=D.stencilWrite;a.setTest(xt),xt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Mt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):H(s.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(D){b!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),b=D)}function yt(D){D!==Bc?(J(s.CULL_FACE),D!==I&&(D===_l?s.cullFace(s.BACK):D===zc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):H(s.CULL_FACE),I=D}function xe(D){D!==O&&(W&&s.lineWidth(D),O=D)}function Mt(D,st,ot){D?(J(s.POLYGON_OFFSET_FILL),(z!==st||k!==ot)&&(s.polygonOffset(st,ot),z=st,k=ot)):H(s.POLYGON_OFFSET_FILL)}function Gt(D){D?J(s.SCISSOR_TEST):H(s.SCISSOR_TEST)}function Ie(D){D===void 0&&(D=s.TEXTURE0+X-1),$!==D&&(s.activeTexture(D),$=D)}function be(D,st,ot){ot===void 0&&($===null?ot=s.TEXTURE0+X-1:ot=$);let xt=nt[ot];xt===void 0&&(xt={type:void 0,texture:void 0},nt[ot]=xt),(xt.type!==D||xt.texture!==st)&&($!==ot&&(s.activeTexture(ot),$=ot),s.bindTexture(D,st||Y[D]),xt.type=D,xt.texture=st)}function C(){let D=nt[$];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function S(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(D){Xt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Xt.copy(D))}function Lt(D){Ht.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Ht.copy(D))}function wt(D,st){let ot=c.get(st);ot===void 0&&(ot=new WeakMap,c.set(st,ot));let xt=ot.get(D);xt===void 0&&(xt=s.getUniformBlockIndex(st,D.name),ot.set(D,xt))}function ut(D,st){let xt=c.get(st).get(D);l.get(st)!==xt&&(s.uniformBlockBinding(st,xt,D.__bindingPointIndex),l.set(st,xt))}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},$=null,nt={},u={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,_=null,y=null,v=null,w=null,E=null,A=new Jt(0,0,0),P=0,M=!1,b=null,I=null,O=null,z=null,k=null,Xt.set(0,0,s.canvas.width,s.canvas.height),Ht.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:H,bindFramebuffer:at,drawBuffers:lt,useProgram:zt,setBlending:ge,setMaterial:Bt,setFlipSided:Dt,setCullFace:yt,setLineWidth:xe,setPolygonOffset:Mt,setScissorTest:Gt,activeTexture:Ie,bindTexture:be,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:B,texImage2D:bt,texImage3D:it,updateUBOMapping:wt,uniformBlockBinding:ut,texStorage2D:rt,texStorage3D:St,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:Tt,scissor:dt,viewport:Lt,reset:kt}}function B0(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):ks("canvas")}function x(C,S,B){let Z=1,Q=be(C);if((Q.width>B||Q.height>B)&&(Z=B/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let q=Math.floor(Z*Q.width),Tt=Math.floor(Z*Q.height);u===void 0&&(u=g(q,Tt));let rt=S?g(q,Tt):u;return rt.width=q,rt.height=Tt,rt.getContext("2d").drawImage(C,0,0,q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Tt+")."),rt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){s.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,S,B,Z,Q=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=S;if(S===s.RED&&(B===s.FLOAT&&(q=s.R32F),B===s.HALF_FLOAT&&(q=s.R16F),B===s.UNSIGNED_BYTE&&(q=s.R8)),S===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.R8UI),B===s.UNSIGNED_SHORT&&(q=s.R16UI),B===s.UNSIGNED_INT&&(q=s.R32UI),B===s.BYTE&&(q=s.R8I),B===s.SHORT&&(q=s.R16I),B===s.INT&&(q=s.R32I)),S===s.RG&&(B===s.FLOAT&&(q=s.RG32F),B===s.HALF_FLOAT&&(q=s.RG16F),B===s.UNSIGNED_BYTE&&(q=s.RG8)),S===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RG8UI),B===s.UNSIGNED_SHORT&&(q=s.RG16UI),B===s.UNSIGNED_INT&&(q=s.RG32UI),B===s.BYTE&&(q=s.RG8I),B===s.SHORT&&(q=s.RG16I),B===s.INT&&(q=s.RG32I)),S===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RGB8UI),B===s.UNSIGNED_SHORT&&(q=s.RGB16UI),B===s.UNSIGNED_INT&&(q=s.RGB32UI),B===s.BYTE&&(q=s.RGB8I),B===s.SHORT&&(q=s.RGB16I),B===s.INT&&(q=s.RGB32I)),S===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),B===s.UNSIGNED_INT&&(q=s.RGBA32UI),B===s.BYTE&&(q=s.RGBA8I),B===s.SHORT&&(q=s.RGBA16I),B===s.INT&&(q=s.RGBA32I)),S===s.RGB&&(B===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),S===s.RGBA){let Tt=Q?Bs:jt.getTransfer(Z);B===s.FLOAT&&(q=s.RGBA32F),B===s.HALF_FLOAT&&(q=s.RGBA16F),B===s.UNSIGNED_BYTE&&(q=Tt===ne?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(C,S){let B;return C?S===null||S===vi||S===ys?B=s.DEPTH24_STENCIL8:S===vn?B=s.DEPTH32F_STENCIL8:S===vs&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vi||S===ys?B=s.DEPTH_COMPONENT24:S===vn?B=s.DEPTH_COMPONENT32F:S===vs&&(B=s.DEPTH_COMPONENT16),B}function w(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==He&&C.minFilter!==an?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),P(S),S.isVideoTexture&&h.delete(S)}function A(C){let S=C.target;S.removeEventListener("dispose",A),b(S)}function P(C){let S=n.get(C);if(S.__webglInit===void 0)return;let B=C.source,Z=p.get(B);if(Z){let Q=Z[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(C),Object.keys(Z).length===0&&p.delete(B)}n.remove(C)}function M(C){let S=n.get(C);s.deleteTexture(S.__webglTexture);let B=C.source,Z=p.get(B);delete Z[S.__cacheKey],o.memory.textures--}function b(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let Q=0;Q<S.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(S.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)s.deleteFramebuffer(S.__webglFramebuffer[Z]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let B=C.textures;for(let Z=0,Q=B.length;Z<Q;Z++){let q=n.get(B[Z]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(B[Z])}n.remove(C)}let I=0;function O(){I=0}function z(){let C=I;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),I+=1,C}function k(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function X(C,S){let B=n.get(C);if(C.isVideoTexture&&Gt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,C,S);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+S)}function W(C,S){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Y(B,C,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+S)}function j(C,S){let B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){Y(B,C,S);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+S)}function F(C,S){let B=n.get(C);if(C.version>0&&B.__version!==C.version){J(B,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+S)}let $={[Yr]:s.REPEAT,[hi]:s.CLAMP_TO_EDGE,[Zr]:s.MIRRORED_REPEAT},nt={[He]:s.NEAREST,[fh]:s.NEAREST_MIPMAP_NEAREST,[ar]:s.NEAREST_MIPMAP_LINEAR,[an]:s.LINEAR,[No]:s.LINEAR_MIPMAP_NEAREST,[$e]:s.LINEAR_MIPMAP_LINEAR},gt={[xh]:s.NEVER,[bh]:s.ALWAYS,[vh]:s.LESS,[Ll]:s.LEQUAL,[_h]:s.EQUAL,[Sh]:s.GEQUAL,[yh]:s.GREATER,[Mh]:s.NOTEQUAL};function Pt(C,S){if(S.type===vn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===an||S.magFilter===No||S.magFilter===ar||S.magFilter===$e||S.minFilter===an||S.minFilter===No||S.minFilter===ar||S.minFilter===$e)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,$[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,$[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,$[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,nt[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,nt[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,gt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===He||S.minFilter!==ar&&S.minFilter!==$e||S.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Xt(C,S){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let Z=S.source,Q=p.get(Z);Q===void 0&&(Q={},p.set(Z,Q));let q=k(S);if(q!==C.__cacheKey){Q[q]===void 0&&(Q[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[q].usedTimes++;let Tt=Q[C.__cacheKey];Tt!==void 0&&(Q[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(S)),C.__cacheKey=q,C.__webglTexture=Q[q].texture}return B}function Ht(C,S,B){return Math.floor(Math.floor(C/B)/S)}function Nt(C,S,B,Z){let q=C.updateRanges;if(q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,B,Z,S.data);else{q.sort((it,dt)=>it.start-dt.start);let Tt=0;for(let it=1;it<q.length;it++){let dt=q[Tt],Lt=q[it],wt=dt.start+dt.count,ut=Ht(Lt.start,S.width,4),kt=Ht(dt.start,S.width,4);Lt.start<=wt+1&&ut===kt&&Ht(Lt.start+Lt.count-1,S.width,4)===ut?dt.count=Math.max(dt.count,Lt.start+Lt.count-dt.start):(++Tt,q[Tt]=Lt)}q.length=Tt+1;let rt=s.getParameter(s.UNPACK_ROW_LENGTH),St=s.getParameter(s.UNPACK_SKIP_PIXELS),bt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let it=0,dt=q.length;it<dt;it++){let Lt=q[it],wt=Math.floor(Lt.start/4),ut=Math.ceil(Lt.count/4),kt=wt%S.width,D=Math.floor(wt/S.width),st=ut,ot=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),e.texSubImage2D(s.TEXTURE_2D,0,kt,D,st,ot,B,Z,S.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,rt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,St),s.pixelStorei(s.UNPACK_SKIP_ROWS,bt)}}function Y(C,S,B){let Z=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=s.TEXTURE_3D);let Q=Xt(C,S),q=S.source;e.bindTexture(Z,C.__webglTexture,s.TEXTURE0+B);let Tt=n.get(q);if(q.version!==Tt.__version||Q===!0){e.activeTexture(s.TEXTURE0+B);let rt=jt.getPrimaries(jt.workingColorSpace),St=S.colorSpace===Qn?null:jt.getPrimaries(S.colorSpace),bt=S.colorSpace===Qn||rt===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let it=x(S.image,!1,i.maxTextureSize);it=Ie(S,it);let dt=r.convert(S.format,S.colorSpace),Lt=r.convert(S.type),wt=y(S.internalFormat,dt,Lt,S.colorSpace,S.isVideoTexture);Pt(Z,S);let ut,kt=S.mipmaps,D=S.isVideoTexture!==!0,st=Tt.__version===void 0||Q===!0,ot=q.dataReady,xt=w(S,it);if(S.isDepthTexture)wt=v(S.format===Ms,S.type),st&&(D?e.texStorage2D(s.TEXTURE_2D,1,wt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,wt,it.width,it.height,0,dt,Lt,null));else if(S.isDataTexture)if(kt.length>0){D&&st&&e.texStorage2D(s.TEXTURE_2D,xt,wt,kt[0].width,kt[0].height);for(let tt=0,K=kt.length;tt<K;tt++)ut=kt[tt],D?ot&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ut.width,ut.height,dt,Lt,ut.data):e.texImage2D(s.TEXTURE_2D,tt,wt,ut.width,ut.height,0,dt,Lt,ut.data);S.generateMipmaps=!1}else D?(st&&e.texStorage2D(s.TEXTURE_2D,xt,wt,it.width,it.height),ot&&Nt(S,it,dt,Lt)):e.texImage2D(s.TEXTURE_2D,0,wt,it.width,it.height,0,dt,Lt,it.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){D&&st&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,wt,kt[0].width,kt[0].height,it.depth);for(let tt=0,K=kt.length;tt<K;tt++)if(ut=kt[tt],S.format!==_n)if(dt!==null)if(D){if(ot)if(S.layerUpdates.size>0){let _t=Bl(ut.width,ut.height,S.format,S.type);for(let Ot of S.layerUpdates){let fe=ut.data.subarray(Ot*_t/ut.data.BYTES_PER_ELEMENT,(Ot+1)*_t/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,Ot,ut.width,ut.height,1,dt,fe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,it.depth,dt,ut.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,tt,wt,ut.width,ut.height,it.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ot&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,it.depth,dt,Lt,ut.data):e.texImage3D(s.TEXTURE_2D_ARRAY,tt,wt,ut.width,ut.height,it.depth,0,dt,Lt,ut.data)}else{D&&st&&e.texStorage2D(s.TEXTURE_2D,xt,wt,kt[0].width,kt[0].height);for(let tt=0,K=kt.length;tt<K;tt++)ut=kt[tt],S.format!==_n?dt!==null?D?ot&&e.compressedTexSubImage2D(s.TEXTURE_2D,tt,0,0,ut.width,ut.height,dt,ut.data):e.compressedTexImage2D(s.TEXTURE_2D,tt,wt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ot&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,ut.width,ut.height,dt,Lt,ut.data):e.texImage2D(s.TEXTURE_2D,tt,wt,ut.width,ut.height,0,dt,Lt,ut.data)}else if(S.isDataArrayTexture)if(D){if(st&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,wt,it.width,it.height,it.depth),ot)if(S.layerUpdates.size>0){let tt=Bl(it.width,it.height,S.format,S.type);for(let K of S.layerUpdates){let _t=it.data.subarray(K*tt/it.data.BYTES_PER_ELEMENT,(K+1)*tt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,dt,Lt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,Lt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,wt,it.width,it.height,it.depth,0,dt,Lt,it.data);else if(S.isData3DTexture)D?(st&&e.texStorage3D(s.TEXTURE_3D,xt,wt,it.width,it.height,it.depth),ot&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,Lt,it.data)):e.texImage3D(s.TEXTURE_3D,0,wt,it.width,it.height,it.depth,0,dt,Lt,it.data);else if(S.isFramebufferTexture){if(st)if(D)e.texStorage2D(s.TEXTURE_2D,xt,wt,it.width,it.height);else{let tt=it.width,K=it.height;for(let _t=0;_t<xt;_t++)e.texImage2D(s.TEXTURE_2D,_t,wt,tt,K,0,dt,Lt,null),tt>>=1,K>>=1}}else if(kt.length>0){if(D&&st){let tt=be(kt[0]);e.texStorage2D(s.TEXTURE_2D,xt,wt,tt.width,tt.height)}for(let tt=0,K=kt.length;tt<K;tt++)ut=kt[tt],D?ot&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,dt,Lt,ut):e.texImage2D(s.TEXTURE_2D,tt,wt,dt,Lt,ut);S.generateMipmaps=!1}else if(D){if(st){let tt=be(it);e.texStorage2D(s.TEXTURE_2D,xt,wt,tt.width,tt.height)}ot&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,Lt,it)}else e.texImage2D(s.TEXTURE_2D,0,wt,dt,Lt,it);m(S)&&d(Z),Tt.__version=q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function J(C,S,B){if(S.image.length!==6)return;let Z=Xt(C,S),Q=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+B);let q=n.get(Q);if(Q.version!==q.__version||Z===!0){e.activeTexture(s.TEXTURE0+B);let Tt=jt.getPrimaries(jt.workingColorSpace),rt=S.colorSpace===Qn?null:jt.getPrimaries(S.colorSpace),St=S.colorSpace===Qn||Tt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let bt=S.isCompressedTexture||S.image[0].isCompressedTexture,it=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let K=0;K<6;K++)!bt&&!it?dt[K]=x(S.image[K],!0,i.maxCubemapSize):dt[K]=it?S.image[K].image:S.image[K],dt[K]=Ie(S,dt[K]);let Lt=dt[0],wt=r.convert(S.format,S.colorSpace),ut=r.convert(S.type),kt=y(S.internalFormat,wt,ut,S.colorSpace),D=S.isVideoTexture!==!0,st=q.__version===void 0||Z===!0,ot=Q.dataReady,xt=w(S,Lt);Pt(s.TEXTURE_CUBE_MAP,S);let tt;if(bt){D&&st&&e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,kt,Lt.width,Lt.height);for(let K=0;K<6;K++){tt=dt[K].mipmaps;for(let _t=0;_t<tt.length;_t++){let Ot=tt[_t];S.format!==_n?wt!==null?D?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,Ot.width,Ot.height,wt,Ot.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,kt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,0,0,Ot.width,Ot.height,wt,ut,Ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t,kt,Ot.width,Ot.height,0,wt,ut,Ot.data)}}}else{if(tt=S.mipmaps,D&&st){tt.length>0&&xt++;let K=be(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,kt,K.width,K.height)}for(let K=0;K<6;K++)if(it){D?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,dt[K].width,dt[K].height,wt,ut,dt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,kt,dt[K].width,dt[K].height,0,wt,ut,dt[K].data);for(let _t=0;_t<tt.length;_t++){let fe=tt[_t].image[K].image;D?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,fe.width,fe.height,wt,ut,fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,kt,fe.width,fe.height,0,wt,ut,fe.data)}}else{D?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,wt,ut,dt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,kt,wt,ut,dt[K]);for(let _t=0;_t<tt.length;_t++){let Ot=tt[_t];D?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,0,0,wt,ut,Ot.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,_t+1,kt,wt,ut,Ot.image[K])}}}m(S)&&d(s.TEXTURE_CUBE_MAP),q.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function H(C,S,B,Z,Q,q){let Tt=r.convert(B.format,B.colorSpace),rt=r.convert(B.type),St=y(B.internalFormat,Tt,rt,B.colorSpace),bt=n.get(S),it=n.get(B);if(it.__renderTarget=S,!bt.__hasExternalTextures){let dt=Math.max(1,S.width>>q),Lt=Math.max(1,S.height>>q);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,St,dt,Lt,S.depth,0,Tt,rt,null):e.texImage2D(Q,q,St,dt,Lt,0,Tt,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),Mt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,it.__webglTexture,0,xe(S)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,it.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(C,S,B){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let Z=S.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,q=v(S.stencilBuffer,Q),Tt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=xe(S);Mt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,q,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,q,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,q,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,C)}else{let Z=S.textures;for(let Q=0;Q<Z.length;Q++){let q=Z[Q],Tt=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),St=y(q.internalFormat,Tt,rt,q.colorSpace),bt=xe(S);B&&Mt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,bt,St,S.width,S.height):Mt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,bt,St,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,St,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function lt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);let Q=Z.__webglTexture,q=xe(S);if(S.depthTexture.format===ps)Mt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Ms)Mt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function zt(C){let S=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Z=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=Z}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Z=C.texture.mipmaps;Z&&Z.length>0?lt(S.__webglFramebuffer[0],C):lt(S.__webglFramebuffer,C)}else if(B){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=s.createRenderbuffer(),at(S.__webglDepthbuffer[Z],C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,q)}}else{let Z=C.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),at(S.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,q)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(C,S,B){let Z=n.get(C);S!==void 0&&H(Z.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&zt(C)}function L(C){let S=C.texture,B=n.get(C),Z=n.get(S);C.addEventListener("dispose",A);let Q=C.textures,q=C.isWebGLCubeRenderTarget===!0,Tt=Q.length>1;if(Tt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=S.version,o.memory.textures++),q){B.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer[rt]=[];for(let St=0;St<S.mipmaps.length;St++)B.__webglFramebuffer[rt][St]=s.createFramebuffer()}else B.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){B.__webglFramebuffer=[];for(let rt=0;rt<S.mipmaps.length;rt++)B.__webglFramebuffer[rt]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let rt=0,St=Q.length;rt<St;rt++){let bt=n.get(Q[rt]);bt.__webglTexture===void 0&&(bt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&Mt(C)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){let St=Q[rt];B.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[rt]);let bt=r.convert(St.format,St.colorSpace),it=r.convert(St.type),dt=y(St.internalFormat,bt,it,St.colorSpace,C.isXRRenderTarget===!0),Lt=xe(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,dt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,B.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),at(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,S);for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)H(B.__webglFramebuffer[rt][St],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,St);else H(B.__webglFramebuffer[rt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(S)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let rt=0,St=Q.length;rt<St;rt++){let bt=Q[rt],it=n.get(bt),dt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,it.__webglTexture),Pt(dt,bt),H(B.__webglFramebuffer,C,bt,s.COLOR_ATTACHMENT0+rt,dt,0),m(bt)&&d(dt)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,Z.__webglTexture),Pt(rt,S),S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)H(B.__webglFramebuffer[St],C,S,s.COLOR_ATTACHMENT0,rt,St);else H(B.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,rt,0);m(S)&&d(rt),e.unbindTexture()}C.depthBuffer&&zt(C)}function ge(C){let S=C.textures;for(let B=0,Z=S.length;B<Z;B++){let Q=S[B];if(m(Q)){let q=_(C),Tt=n.get(Q).__webglTexture;e.bindTexture(q,Tt),d(q),e.unbindTexture()}}}let Bt=[],Dt=[];function yt(C){if(C.samples>0){if(Mt(C)===!1){let S=C.textures,B=C.width,Z=C.height,Q=s.COLOR_BUFFER_BIT,q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(C),rt=S.length>1;if(rt)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer);let St=C.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let it=n.get(S[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,it,0)}s.blitFramebuffer(0,0,B,Z,0,0,B,Z,Q,s.NEAREST),l===!0&&(Bt.length=0,Dt.length=0,Bt.push(s.COLOR_ATTACHMENT0+bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Bt.push(q),Dt.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Dt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let it=n.get(S[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,it,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function xe(C){return Math.min(i.maxSamples,C.samples)}function Mt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Gt(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ie(C,S){let B=C.colorSpace,Z=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Pi&&B!==Qn&&(jt.getTransfer(B)===ne?(Z!==_n||Q!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),S}function be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=F,this.rebindTextures=Ee,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=H,this.useMultisampledRTT=Mt}function z0(s,t){function e(n,i=Qn){let r,o=jt.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===Bo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Al)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tl)return s.BYTE;if(n===El)return s.SHORT;if(n===vs)return s.UNSIGNED_SHORT;if(n===Oo)return s.INT;if(n===vi)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===_s)return s.HALF_FLOAT;if(n===Rl)return s.ALPHA;if(n===Pl)return s.RGB;if(n===_n)return s.RGBA;if(n===ps)return s.DEPTH_COMPONENT;if(n===Ms)return s.DEPTH_STENCIL;if(n===Il)return s.RED;if(n===ko)return s.RED_INTEGER;if(n===lr)return s.RG;if(n===Vo)return s.RG_INTEGER;if(n===Ho)return s.RGBA_INTEGER;if(n===cr||n===hr||n===ur||n===fr)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===Zo||n===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===Zo)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jo||n===Ko||n===jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ta)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ea)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===na)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ia)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ra)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===aa)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ca)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===ua||n===fa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===da||n===pa||n===ma||n===ga)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ga)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var k0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V0=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Kt({vertexShader:k0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends $n{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Kl,d={},_=e.getContextAttributes(),y=null,v=null,w=[],E=[],A=new pt,P=null,M=new ke;M.viewport=new he;let b=new ke;b.viewport=new he;let I=[M,b],O=new Eo,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=w[Y];return J===void 0&&(J=new xs,w[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=w[Y];return J===void 0&&(J=new xs,w[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=w[Y];return J===void 0&&(J=new xs,w[Y]=J),J.getHandSpace()};function X(Y){let J=E.indexOf(Y.inputSource);if(J===-1)return;let H=w[J];H!==void 0&&(H.update(Y.inputSource,Y.frame,c||o),H.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",j);for(let Y=0;Y<w.length;Y++){let J=E[Y];J!==null&&(E[Y]=null,w[Y].disconnect(J))}z=null,k=null,m.reset();for(let Y in d)delete d[Y];t.setRenderTarget(y),f=null,p=null,u=null,i=null,v=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",W),i.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,at=null,lt=null;_.depth&&(lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=_.stencil?Ms:ps,at=_.stencil?ys:vi);let zt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(zt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Dn(p.textureWidth,p.textureHeight,{format:_n,type:On,depthTexture:new js(p.textureWidth,p.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let H={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,H),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Dn(f.framebufferWidth,f.framebufferHeight,{format:_n,type:On,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Nt.setContext(i),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Y){for(let J=0;J<Y.removed.length;J++){let H=Y.removed[J],at=E.indexOf(H);at>=0&&(E[at]=null,w[at].disconnect(H))}for(let J=0;J<Y.added.length;J++){let H=Y.added[J],at=E.indexOf(H);if(at===-1){for(let zt=0;zt<w.length;zt++)if(zt>=E.length){E.push(H),at=zt;break}else if(E[zt]===null){E[zt]=H,at=zt;break}if(at===-1)break}let lt=w[at];lt&&lt.connect(H)}}let F=new R,$=new R;function nt(Y,J,H){F.setFromMatrixPosition(J.matrixWorld),$.setFromMatrixPosition(H.matrixWorld);let at=F.distanceTo($),lt=J.projectionMatrix.elements,zt=H.projectionMatrix.elements,Ee=lt[14]/(lt[10]-1),L=lt[14]/(lt[10]+1),ge=(lt[9]+1)/lt[5],Bt=(lt[9]-1)/lt[5],Dt=(lt[8]-1)/lt[0],yt=(zt[8]+1)/zt[0],xe=Ee*Dt,Mt=Ee*yt,Gt=at/(-Dt+yt),Ie=Gt*-Dt;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ie),Y.translateZ(Gt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),lt[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let be=Ee+Gt,C=L+Gt,S=xe-Ie,B=Mt+(at-Ie),Z=ge*L/C*be,Q=Bt*L/C*be;Y.projectionMatrix.makePerspective(S,B,Z,Q,be,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function gt(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let J=Y.near,H=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(H=m.depthFar)),O.near=b.near=M.near=J,O.far=b.far=M.far=H,(z!==O.near||k!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,k=O.far),O.layers.mask=Y.layers.mask|6,M.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;let at=Y.parent,lt=O.cameras;gt(O,at);for(let zt=0;zt<lt.length;zt++)gt(lt[zt],at);lt.length===2?nt(O,M,b):O.projectionMatrix.copy(M.projectionMatrix),Pt(Y,O,at)};function Pt(Y,J,H){H===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(H.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Kr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Y){return d[Y]};let Xt=null;function Ht(Y,J){if(h=J.getViewerPose(c||o),g=J,h!==null){let H=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let at=!1;H.length!==O.cameras.length&&(O.cameras.length=0,at=!0);for(let L=0;L<H.length;L++){let ge=H[L],Bt=null;if(f!==null)Bt=f.getViewport(ge);else{let yt=u.getViewSubImage(p,ge);Bt=yt.viewport,L===0&&(t.setRenderTargetTextures(v,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(v))}let Dt=I[L];Dt===void 0&&(Dt=new ke,Dt.layers.enable(L),Dt.viewport=new he,I[L]=Dt),Dt.matrix.fromArray(ge.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(ge.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),L===0&&(O.matrix.copy(Dt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),at===!0&&O.cameras.push(Dt)}let lt=i.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(H[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<H.length;L++){let ge=H[L].camera;if(ge){let Bt=d[ge];Bt||(Bt=new Qs,d[ge]=Bt);let Dt=u.getCameraImage(ge);Bt.sourceTexture=Dt}}}}for(let H=0;H<w.length;H++){let at=E[H],lt=w[H];at!==null&&lt!==void 0&&lt.update(at,J,c||o)}Xt&&Xt(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Nt=new jh;Nt.setAnimationLoop(Ht),this.setAnimationLoop=function(Y){Xt=Y},this.dispose=function(){}}},Vi=new mn,H0=new ae;function G0(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Ul(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function i(m,d,_,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Fe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Fe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=t.get(d),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Vi.copy(v),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(H0.makeRotationFromEuler(Vi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Fe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function W0(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=i[_.id];v===void 0&&(g(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(_,w);let E=t.render.frame;r[_.id]!==E&&(p(_),r[_.id]=E)}function h(_){let y=u();_.__bindingPointIndex=y;let v=s.createBuffer(),w=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,w,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let y=i[_.id],v=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,A=v.length;E<A;E++){let P=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,b=P.length;M<b;M++){let I=P[M];if(f(I,E,M,w)===!0){let O=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],k=0;for(let X=0;X<z.length;X++){let W=z[X],j=x(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,O+k,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,k),k+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,y,v,w){let E=_.value,A=y+"_"+v;if(w[A]===void 0)return typeof E=="number"||typeof E=="boolean"?w[A]=E:w[A]=E.clone(),!0;{let P=w[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return w[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(_){let y=_.uniforms,v=0,w=16;for(let A=0,P=y.length;A<P;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,I=M.length;b<I;b++){let O=M[b],z=Array.isArray(O.value)?O.value:[O.value];for(let k=0,X=z.length;k<X;k++){let W=z[k],j=x(W),F=v%w,$=F%j.boundary,nt=F+$;v+=$,nt!==0&&w-nt<j.storage&&(v+=w-nt),O.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=j.storage}}}let E=v%w;return E>0&&(v+=w-E),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function d(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:d}}var Ma=class{constructor(t={}){let{canvas:e=wh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,w=!1;this._outputColorSpace=Ze;let E=0,A=0,P=null,M=-1,b=null,I=new he,O=new he,z=null,k=new Jt(0),X=0,W=e.width,j=e.height,F=1,$=null,nt=null,gt=new he(0,0,W,j),Pt=new he(0,0,W,j),Xt=!1,Ht=new Ks,Nt=!1,Y=!1,J=new ae,H=new R,at=new he,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function Ee(){return P===null?F:1}let L=n;function ge(T,U){return e.getContext(T,U)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),L===null){let U="webgl2";if(L=ge(U,T),L===null)throw ge(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Bt,Dt,yt,xe,Mt,Gt,Ie,be,C,S,B,Z,Q,q,Tt,rt,St,bt,it,dt,Lt,wt,ut,kt;function D(){Bt=new lm(L),Bt.init(),wt=new z0(L,Bt),Dt=new em(L,Bt,t,wt),yt=new O0(L,Bt),Dt.reversedDepthBuffer&&p&&yt.buffers.depth.setReversed(!0),xe=new um(L),Mt=new w0,Gt=new B0(L,Bt,yt,Mt,Dt,wt,xe),Ie=new im(v),be=new am(v),C=new xf(L),ut=new Qp(L,C),S=new cm(L,C,xe,ut),B=new dm(L,S,C,xe),it=new fm(L,Dt,Gt),rt=new nm(Mt),Z=new b0(v,Ie,be,Bt,Dt,ut,rt),Q=new G0(v,Mt),q=new E0,Tt=new L0(Bt),bt=new jp(v,Ie,be,yt,B,f,l),St=new F0(v,B,Dt),kt=new W0(L,xe,Dt,yt),dt=new tm(L,Bt,xe),Lt=new hm(L,Bt,xe),xe.programs=Z.programs,v.capabilities=Dt,v.extensions=Bt,v.properties=Mt,v.renderLists=q,v.shadowMap=St,v.state=yt,v.info=xe}D();let st=new jl(v,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=Bt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Bt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(W,j,!1))},this.getSize=function(T){return T.set(W,j)},this.setSize=function(T,U,V=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,j=U,e.width=Math.floor(T*F),e.height=Math.floor(U*F),V===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(W*F,j*F).floor()},this.setDrawingBufferSize=function(T,U,V){W=T,j=U,F=V,e.width=Math.floor(T*V),e.height=Math.floor(U*V),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(gt)},this.setViewport=function(T,U,V,G){T.isVector4?gt.set(T.x,T.y,T.z,T.w):gt.set(T,U,V,G),yt.viewport(I.copy(gt).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,U,V,G){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,U,V,G),yt.scissor(O.copy(Pt).multiplyScalar(F).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(T){yt.setScissorTest(Xt=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){nt=T},this.getClearColor=function(T){return T.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,V=!0){let G=0;if(T){let N=!1;if(P!==null){let et=P.texture.format;N=et===Ho||et===Vo||et===ko}if(N){let et=P.texture.type,ft=et===On||et===vi||et===vs||et===ys||et===Bo||et===zo,vt=bt.getClearColor(),mt=bt.getClearAlpha(),It=vt.r,Ut=vt.g,Et=vt.b;ft?(g[0]=It,g[1]=Ut,g[2]=Et,g[3]=mt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=It,x[1]=Ut,x[2]=Et,x[3]=mt,L.clearBufferiv(L.COLOR,0,x))}else G|=L.COLOR_BUFFER_BIT}U&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),bt.dispose(),q.dispose(),Tt.dispose(),Mt.dispose(),Ie.dispose(),be.dispose(),B.dispose(),ut.dispose(),kt.dispose(),Z.dispose(),st.dispose(),st.removeEventListener("sessionstart",Rn),st.removeEventListener("sessionend",fc),Mi.stop()};function ot(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=xe.autoReset,U=St.enabled,V=St.autoUpdate,G=St.needsUpdate,N=St.type;D(),xe.autoReset=T,St.enabled=U,St.autoUpdate=V,St.needsUpdate=G,St.type=N}function tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function K(T){let U=T.target;U.removeEventListener("dispose",K),_t(U)}function _t(T){Ot(T),Mt.remove(T)}function Ot(T){let U=Mt.get(T).programs;U!==void 0&&(U.forEach(function(V){Z.releaseProgram(V)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,V,G,N,et){U===null&&(U=lt);let ft=N.isMesh&&N.matrixWorld.determinant()<0,vt=bu(T,U,V,G,N);yt.setMaterial(G,ft);let mt=V.index,It=1;if(G.wireframe===!0){if(mt=S.getWireframeAttribute(V),mt===void 0)return;It=2}let Ut=V.drawRange,Et=V.attributes.position,Zt=Ut.start*It,re=(Ut.start+Ut.count)*It;et!==null&&(Zt=Math.max(Zt,et.start*It),re=Math.min(re,(et.start+et.count)*It)),mt!==null?(Zt=Math.max(Zt,0),re=Math.min(re,mt.count)):Et!=null&&(Zt=Math.max(Zt,0),re=Math.min(re,Et.count));let Se=re-Zt;if(Se<0||Se===1/0)return;ut.setup(N,G,vt,V,mt);let de,ce=dt;if(mt!==null&&(de=C.get(mt),ce=Lt,ce.setIndex(de)),N.isMesh)G.wireframe===!0?(yt.setLineWidth(G.wireframeLinewidth*Ee()),ce.setMode(L.LINES)):ce.setMode(L.TRIANGLES);else if(N.isLine){let At=G.linewidth;At===void 0&&(At=1),yt.setLineWidth(At*Ee()),N.isLineSegments?ce.setMode(L.LINES):N.isLineLoop?ce.setMode(L.LINE_LOOP):ce.setMode(L.LINE_STRIP)}else N.isPoints?ce.setMode(L.POINTS):N.isSprite&&ce.setMode(L.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))ce.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let At=N._multiDrawStarts,ve=N._multiDrawCounts,Qt=N._multiDrawCount,nn=mt?C.get(mt).bytesPerElement:1,ts=Mt.get(G).currentProgram.getUniforms();for(let sn=0;sn<Qt;sn++)ts.setValue(L,"_gl_DrawID",sn),ce.render(At[sn]/nn,ve[sn])}else if(N.isInstancedMesh)ce.renderInstances(Zt,Se,N.count);else if(V.isInstancedBufferGeometry){let At=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ve=Math.min(V.instanceCount,At);ce.renderInstances(Zt,Se,ve)}else ce.render(Zt,Se)};function fe(T,U,V){T.transparent===!0&&T.side===Ne&&T.forceSinglePass===!1?(T.side=Fe,T.needsUpdate=!0,br(T,U,V),T.side=Zn,T.needsUpdate=!0,br(T,U,V),T.side=Ne):br(T,U,V)}this.compile=function(T,U,V=null){V===null&&(V=T),d=Tt.get(V),d.init(U),y.push(d),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),T!==V&&T.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let G=new Set;return T.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let et=N.material;if(et)if(Array.isArray(et))for(let ft=0;ft<et.length;ft++){let vt=et[ft];fe(vt,V,N),G.add(vt)}else fe(et,V,N),G.add(et)}),d=y.pop(),G},this.compileAsync=function(T,U,V=null){let G=this.compile(T,U,V);return new Promise(N=>{function et(){if(G.forEach(function(ft){Mt.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){N(T);return}setTimeout(et,10)}Bt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let ee=null;function Vn(T){ee&&ee(T)}function Rn(){Mi.stop()}function fc(){Mi.start()}let Mi=new jh;Mi.setAnimationLoop(Vn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(T){ee=T,st.setAnimationLoop(T),T===null?Mi.stop():Mi.start()},st.addEventListener("sessionstart",Rn),st.addEventListener("sessionend",fc),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(U),U=st.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,U,P),d=Tt.get(T,y.length),d.init(U),y.push(d),J.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ht.setFromProjectionMatrix(J,Tn,U.reversedDepth),Y=this.localClippingEnabled,Nt=rt.init(this.clippingPlanes,Y),m=q.get(T,_.length),m.init(),_.push(m),st.enabled===!0&&st.isPresenting===!0){let et=v.xr.getDepthSensingMesh();et!==null&&za(et,U,-1/0,v.sortObjects)}za(T,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,nt),zt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,zt&&bt.addToRenderList(m,T),this.info.render.frame++,Nt===!0&&rt.beginShadows();let V=d.state.shadowsArray;St.render(V,T,U),Nt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,N=m.transmissive;if(d.setupLights(),U.isArrayCamera){let et=U.cameras;if(N.length>0)for(let ft=0,vt=et.length;ft<vt;ft++){let mt=et[ft];pc(G,N,T,mt)}zt&&bt.render(T);for(let ft=0,vt=et.length;ft<vt;ft++){let mt=et[ft];dc(m,T,mt,mt.viewport)}}else N.length>0&&pc(G,N,T,U),zt&&bt.render(T),dc(m,T,U);P!==null&&A===0&&(Gt.updateMultisampleRenderTarget(P),Gt.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(v,T,U),ut.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],Nt===!0&&rt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function za(T,U,V,G){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ht.intersectsSprite(T)){G&&at.setFromMatrixPosition(T.matrixWorld).applyMatrix4(J);let ft=B.update(T),vt=T.material;vt.visible&&m.push(T,ft,vt,V,at.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ht.intersectsObject(T))){let ft=B.update(T),vt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),at.copy(T.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),at.copy(ft.boundingSphere.center)),at.applyMatrix4(T.matrixWorld).applyMatrix4(J)),Array.isArray(vt)){let mt=ft.groups;for(let It=0,Ut=mt.length;It<Ut;It++){let Et=mt[It],Zt=vt[Et.materialIndex];Zt&&Zt.visible&&m.push(T,ft,Zt,V,at.z,Et)}}else vt.visible&&m.push(T,ft,vt,V,at.z,null)}}let et=T.children;for(let ft=0,vt=et.length;ft<vt;ft++)za(et[ft],U,V,G)}function dc(T,U,V,G){let N=T.opaque,et=T.transmissive,ft=T.transparent;d.setupLightsView(V),Nt===!0&&rt.setGlobalState(v.clippingPlanes,V),G&&yt.viewport(I.copy(G)),N.length>0&&Sr(N,U,V),et.length>0&&Sr(et,U,V),ft.length>0&&Sr(ft,U,V),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function pc(T,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new Dn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?_s:On,minFilter:$e,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let et=d.state.transmissionRenderTarget[G.id],ft=G.viewport||I;et.setSize(ft.z*v.transmissionResolutionScale,ft.w*v.transmissionResolutionScale);let vt=v.getRenderTarget(),mt=v.getActiveCubeFace(),It=v.getActiveMipmapLevel();v.setRenderTarget(et),v.getClearColor(k),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),zt&&bt.render(V);let Ut=v.toneMapping;v.toneMapping=jn;let Et=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),Nt===!0&&rt.setGlobalState(v.clippingPlanes,G),Sr(T,V,G),Gt.updateMultisampleRenderTarget(et),Gt.updateRenderTargetMipmap(et),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let re=0,Se=U.length;re<Se;re++){let de=U[re],ce=de.object,At=de.geometry,ve=de.material,Qt=de.group;if(ve.side===Ne&&ce.layers.test(G.layers)){let nn=ve.side;ve.side=Fe,ve.needsUpdate=!0,mc(ce,V,G,At,ve,Qt),ve.side=nn,ve.needsUpdate=!0,Zt=!0}}Zt===!0&&(Gt.updateMultisampleRenderTarget(et),Gt.updateRenderTargetMipmap(et))}v.setRenderTarget(vt,mt,It),v.setClearColor(k,X),Et!==void 0&&(G.viewport=Et),v.toneMapping=Ut}function Sr(T,U,V){let G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,et=T.length;N<et;N++){let ft=T[N],vt=ft.object,mt=ft.geometry,It=ft.group,Ut=ft.material;Ut.allowOverride===!0&&G!==null&&(Ut=G),vt.layers.test(V.layers)&&mc(vt,U,V,mt,Ut,It)}}function mc(T,U,V,G,N,et){T.onBeforeRender(v,U,V,G,N,et),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),N.onBeforeRender(v,U,V,G,T,et),N.transparent===!0&&N.side===Ne&&N.forceSinglePass===!1?(N.side=Fe,N.needsUpdate=!0,v.renderBufferDirect(V,U,G,N,T,et),N.side=Zn,N.needsUpdate=!0,v.renderBufferDirect(V,U,G,N,T,et),N.side=Ne):v.renderBufferDirect(V,U,G,N,T,et),T.onAfterRender(v,U,V,G,N,et)}function br(T,U,V){U.isScene!==!0&&(U=lt);let G=Mt.get(T),N=d.state.lights,et=d.state.shadowsArray,ft=N.state.version,vt=Z.getParameters(T,N.state,et,U,V),mt=Z.getProgramCacheKey(vt),It=G.programs;G.environment=T.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(T.isMeshStandardMaterial?be:Ie).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,It===void 0&&(T.addEventListener("dispose",K),It=new Map,G.programs=It);let Ut=It.get(mt);if(Ut!==void 0){if(G.currentProgram===Ut&&G.lightsStateVersion===ft)return xc(T,vt),Ut}else vt.uniforms=Z.getUniforms(T),T.onBeforeCompile(vt,v),Ut=Z.acquireProgram(vt,mt),It.set(mt,Ut),G.uniforms=vt.uniforms;let Et=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Et.clippingPlanes=rt.uniform),xc(T,vt),G.needsLights=Tu(T),G.lightsStateVersion=ft,G.needsLights&&(Et.ambientLightColor.value=N.state.ambient,Et.lightProbe.value=N.state.probe,Et.directionalLights.value=N.state.directional,Et.directionalLightShadows.value=N.state.directionalShadow,Et.spotLights.value=N.state.spot,Et.spotLightShadows.value=N.state.spotShadow,Et.rectAreaLights.value=N.state.rectArea,Et.ltc_1.value=N.state.rectAreaLTC1,Et.ltc_2.value=N.state.rectAreaLTC2,Et.pointLights.value=N.state.point,Et.pointLightShadows.value=N.state.pointShadow,Et.hemisphereLights.value=N.state.hemi,Et.directionalShadowMap.value=N.state.directionalShadowMap,Et.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Et.spotShadowMap.value=N.state.spotShadowMap,Et.spotLightMatrix.value=N.state.spotLightMatrix,Et.spotLightMap.value=N.state.spotLightMap,Et.pointShadowMap.value=N.state.pointShadowMap,Et.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=Ut,G.uniformsList=null,Ut}function gc(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=ws.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function xc(T,U){let V=Mt.get(T);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function bu(T,U,V,G,N){U.isScene!==!0&&(U=lt),Gt.resetTextureUnits();let et=U.fog,ft=G.isMeshStandardMaterial?U.environment:null,vt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Pi,mt=(G.isMeshStandardMaterial?be:Ie).get(G.envMap||ft),It=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ut=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Et=!!V.morphAttributes.position,Zt=!!V.morphAttributes.normal,re=!!V.morphAttributes.color,Se=jn;G.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Se=v.toneMapping);let de=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ce=de!==void 0?de.length:0,At=Mt.get(G),ve=d.state.lights;if(Nt===!0&&(Y===!0||T!==b)){let qe=T===b&&G.id===M;rt.setState(G,T,qe)}let Qt=!1;G.version===At.__version?(At.needsLights&&At.lightsStateVersion!==ve.state.version||At.outputColorSpace!==vt||N.isBatchedMesh&&At.batching===!1||!N.isBatchedMesh&&At.batching===!0||N.isBatchedMesh&&At.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&At.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&At.instancing===!1||!N.isInstancedMesh&&At.instancing===!0||N.isSkinnedMesh&&At.skinning===!1||!N.isSkinnedMesh&&At.skinning===!0||N.isInstancedMesh&&At.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&At.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&At.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&At.instancingMorph===!1&&N.morphTexture!==null||At.envMap!==mt||G.fog===!0&&At.fog!==et||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==rt.numPlanes||At.numIntersection!==rt.numIntersection)||At.vertexAlphas!==It||At.vertexTangents!==Ut||At.morphTargets!==Et||At.morphNormals!==Zt||At.morphColors!==re||At.toneMapping!==Se||At.morphTargetsCount!==ce)&&(Qt=!0):(Qt=!0,At.__version=G.version);let nn=At.currentProgram;Qt===!0&&(nn=br(G,U,N));let ts=!1,sn=!1,Ps=!1,_e=nn.getUniforms(),fn=At.uniforms;if(yt.useProgram(nn.program)&&(ts=!0,sn=!0,Ps=!0),G.id!==M&&(M=G.id,sn=!0),ts||b!==T){yt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_e.setValue(L,"projectionMatrix",T.projectionMatrix),_e.setValue(L,"viewMatrix",T.matrixWorldInverse);let Je=_e.map.cameraPosition;Je!==void 0&&Je.setValue(L,H.setFromMatrixPosition(T.matrixWorld)),Dt.logarithmicDepthBuffer&&_e.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_e.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,sn=!0,Ps=!0)}if(N.isSkinnedMesh){_e.setOptional(L,N,"bindMatrix"),_e.setOptional(L,N,"bindMatrixInverse");let qe=N.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),_e.setValue(L,"boneTexture",qe.boneTexture,Gt))}N.isBatchedMesh&&(_e.setOptional(L,N,"batchingTexture"),_e.setValue(L,"batchingTexture",N._matricesTexture,Gt),_e.setOptional(L,N,"batchingIdTexture"),_e.setValue(L,"batchingIdTexture",N._indirectTexture,Gt),_e.setOptional(L,N,"batchingColorTexture"),N._colorsTexture!==null&&_e.setValue(L,"batchingColorTexture",N._colorsTexture,Gt));let dn=V.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&it.update(N,V,nn),(sn||At.receiveShadow!==N.receiveShadow)&&(At.receiveShadow=N.receiveShadow,_e.setValue(L,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(fn.envMap.value=mt,fn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(fn.envMapIntensity.value=U.environmentIntensity),sn&&(_e.setValue(L,"toneMappingExposure",v.toneMappingExposure),At.needsLights&&wu(fn,Ps),et&&G.fog===!0&&Q.refreshFogUniforms(fn,et),Q.refreshMaterialUniforms(fn,G,F,j,d.state.transmissionRenderTarget[T.id]),ws.upload(L,gc(At),fn,Gt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ws.upload(L,gc(At),fn,Gt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_e.setValue(L,"center",N.center),_e.setValue(L,"modelViewMatrix",N.modelViewMatrix),_e.setValue(L,"normalMatrix",N.normalMatrix),_e.setValue(L,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let qe=G.uniformsGroups;for(let Je=0,ka=qe.length;Je<ka;Je++){let Si=qe[Je];kt.update(Si,nn),kt.bind(Si,nn)}}return nn}function wu(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Tu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,U,V){let G=Mt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Mt.get(T.texture).__webglTexture=U,Mt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let V=Mt.get(T);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let Eu=L.createFramebuffer();this.setRenderTarget=function(T,U=0,V=0){P=T,E=U,A=V;let G=!0,N=null,et=!1,ft=!1;if(T){let mt=Mt.get(T);if(mt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(mt.__webglFramebuffer===void 0)Gt.setupRenderTarget(T);else if(mt.__hasExternalTextures)Gt.rebindTextures(T,Mt.get(T.texture).__webglTexture,Mt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Et=T.depthTexture;if(mt.__boundDepthTexture!==Et){if(Et!==null&&Mt.has(Et)&&(T.width!==Et.image.width||T.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ft=!0);let Ut=Mt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?N=Ut[U][V]:N=Ut[U],et=!0):T.samples>0&&Gt.useMultisampledRTT(T)===!1?N=Mt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[V]:N=Ut,I.copy(T.viewport),O.copy(T.scissor),z=T.scissorTest}else I.copy(gt).multiplyScalar(F).floor(),O.copy(Pt).multiplyScalar(F).floor(),z=Xt;if(V!==0&&(N=Eu),yt.bindFramebuffer(L.FRAMEBUFFER,N)&&G&&yt.drawBuffers(T,N),yt.viewport(I),yt.scissor(O),yt.setScissorTest(z),et){let mt=Mt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+U,mt.__webglTexture,V)}else if(ft){let mt=U;for(let It=0;It<T.textures.length;It++){let Ut=Mt.get(T.textures[It]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+It,Ut.__webglTexture,V,mt)}}else if(T!==null&&V!==0){let mt=Mt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mt.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(T,U,V,G,N,et,ft,vt=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){yt.bindFramebuffer(L.FRAMEBUFFER,mt);try{let It=T.textures[vt],Ut=It.format,Et=It.type;if(!Dt.textureFormatReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-G&&V>=0&&V<=T.height-N&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt),L.readPixels(U,V,G,N,wt.convert(Ut),wt.convert(Et),et))}finally{let It=P!==null?Mt.get(P).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(T,U,V,G,N,et,ft,vt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt)if(U>=0&&U<=T.width-G&&V>=0&&V<=T.height-N){yt.bindFramebuffer(L.FRAMEBUFFER,mt);let It=T.textures[vt],Ut=It.format,Et=It.type;if(!Dt.textureFormatReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Zt),L.bufferData(L.PIXEL_PACK_BUFFER,et.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt),L.readPixels(U,V,G,N,wt.convert(Ut),wt.convert(Et),0);let re=P!==null?Mt.get(P).__webglFramebuffer:null;yt.bindFramebuffer(L.FRAMEBUFFER,re);let Se=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Th(L,Se,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Zt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,et),L.deleteBuffer(Zt),L.deleteSync(Se),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,V=0){let G=Math.pow(2,-V),N=Math.floor(T.image.width*G),et=Math.floor(T.image.height*G),ft=U!==null?U.x:0,vt=U!==null?U.y:0;Gt.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,ft,vt,N,et),yt.unbindTexture()};let Au=L.createFramebuffer(),Cu=L.createFramebuffer();this.copyTextureToTexture=function(T,U,V=null,G=null,N=0,et=null){et===null&&(N!==0?(ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=N,N=0):et=0);let ft,vt,mt,It,Ut,Et,Zt,re,Se,de=T.isCompressedTexture?T.mipmaps[et]:T.image;if(V!==null)ft=V.max.x-V.min.x,vt=V.max.y-V.min.y,mt=V.isBox3?V.max.z-V.min.z:1,It=V.min.x,Ut=V.min.y,Et=V.isBox3?V.min.z:0;else{let dn=Math.pow(2,-N);ft=Math.floor(de.width*dn),vt=Math.floor(de.height*dn),T.isDataArrayTexture?mt=de.depth:T.isData3DTexture?mt=Math.floor(de.depth*dn):mt=1,It=0,Ut=0,Et=0}G!==null?(Zt=G.x,re=G.y,Se=G.z):(Zt=0,re=0,Se=0);let ce=wt.convert(U.format),At=wt.convert(U.type),ve;U.isData3DTexture?(Gt.setTexture3D(U,0),ve=L.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Gt.setTexture2DArray(U,0),ve=L.TEXTURE_2D_ARRAY):(Gt.setTexture2D(U,0),ve=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,U.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,U.unpackAlignment);let Qt=L.getParameter(L.UNPACK_ROW_LENGTH),nn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ts=L.getParameter(L.UNPACK_SKIP_PIXELS),sn=L.getParameter(L.UNPACK_SKIP_ROWS),Ps=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,de.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,It),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ut),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Et);let _e=T.isDataArrayTexture||T.isData3DTexture,fn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let dn=Mt.get(T),qe=Mt.get(U),Je=Mt.get(dn.__renderTarget),ka=Mt.get(qe.__renderTarget);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Je.__webglFramebuffer),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ka.__webglFramebuffer);for(let Si=0;Si<mt;Si++)_e&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(T).__webglTexture,N,Et+Si),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Mt.get(U).__webglTexture,et,Se+Si)),L.blitFramebuffer(It,Ut,ft,vt,Zt,re,ft,vt,L.DEPTH_BUFFER_BIT,L.NEAREST);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(N!==0||T.isRenderTargetTexture||Mt.has(T)){let dn=Mt.get(T),qe=Mt.get(U);yt.bindFramebuffer(L.READ_FRAMEBUFFER,Au),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Cu);for(let Je=0;Je<mt;Je++)_e?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dn.__webglTexture,N,Et+Je):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dn.__webglTexture,N),fn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qe.__webglTexture,et,Se+Je):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,qe.__webglTexture,et),N!==0?L.blitFramebuffer(It,Ut,ft,vt,Zt,re,ft,vt,L.COLOR_BUFFER_BIT,L.NEAREST):fn?L.copyTexSubImage3D(ve,et,Zt,re,Se+Je,It,Ut,ft,vt):L.copyTexSubImage2D(ve,et,Zt,re,It,Ut,ft,vt);yt.bindFramebuffer(L.READ_FRAMEBUFFER,null),yt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else fn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(ve,et,Zt,re,Se,ft,vt,mt,ce,At,de.data):U.isCompressedArrayTexture?L.compressedTexSubImage3D(ve,et,Zt,re,Se,ft,vt,mt,ce,de.data):L.texSubImage3D(ve,et,Zt,re,Se,ft,vt,mt,ce,At,de):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,et,Zt,re,ft,vt,ce,At,de.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,et,Zt,re,de.width,de.height,ce,de.data):L.texSubImage2D(L.TEXTURE_2D,et,Zt,re,ft,vt,ce,At,de);L.pixelStorei(L.UNPACK_ROW_LENGTH,Qt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,nn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ts),L.pixelStorei(L.UNPACK_SKIP_ROWS,sn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ps),et===0&&U.generateMipmaps&&L.generateMipmap(ve),yt.unbindTexture()},this.initRenderTarget=function(T){Mt.get(T).__webglFramebuffer===void 0&&Gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Gt.setTextureCube(T,0):T.isData3DTexture?Gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Gt.setTexture2DArray(T,0):Gt.setTexture2D(T,0),yt.unbindTexture()},this.resetState=function(){E=0,A=0,P=null,yt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};function _i(s){let t=new Jt(s);return[t.r,t.g,t.b]}var le=_i("#E4007C"),De=_i("#FFD36B"),Xi=_i("#7AFFC8"),ti=_i("#6FD0FF"),mr=_i("#F7C6DD"),se=[1,1,1],ou=_i("#FF3B3B"),zn='"Ballet Mécanique","Chivo",sans-serif',Es='"Chivo","Inter",sans-serif',Me='"IBM Plex Mono",monospace',ba='"Inter","Chivo",sans-serif',te=(s,t,e)=>s<t?t:s>e?e:s,un=(s,t)=>1-Math.exp(-s*t),kn=s=>(s=te(s,0,1),s*s*(3-2*s)),Vt={uFDir:{value:[new R(0,1,0),new R(0,1,0),new R(0,1,0)]},uFCol:{value:[new R,new R,new R]},uAmb:{value:1},uTime:{value:0},uBeat:{value:0},uPulse:{value:0},uFade:{value:1}},Oe=`
vec3 toSRGB(vec3 c){ c = clamp(c, 0., 1.); return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(vec3(.0031308), c)); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
vec3 film(vec3 c){ return 1. - exp(-c * 1.15); }                       // bright light rolls off softly and keeps its colour
vec3 grade(vec3 c){ return toSRGB(film(c)) + (ign(gl_FragCoord.xy) - .5) / 255.; }   // half a step of dither: no bands in the dark
`,qi=`
uniform vec3 uFDir[3]; uniform vec3 uFCol[3]; uniform float uAmb, uPulse;
vec3 lobe(vec3 d, vec3 l, float s, vec3 c){ return c * exp(s * (dot(d, l) - 1.)); }
vec3 nightEnv(vec3 d, float r){                                        // what a surface of roughness r mirrors
  float q = sqrt(r), s = mix(150., 3., q), e = mix(1., .13, q);
  vec3 c = mix(vec3(.018, .014, .04), vec3(.006, .007, .02), smoothstep(-.1, .7, d.y));
  c += vec3(.20, .085, .035) * exp(-pow(d.y / (.09 + q * .5), 2.)) * (1. - .6 * q);          // the glow of the city along the horizon
  c += lobe(d, vec3(-.62, .36, -.70), s, vec3(1.5, .03, .55)) * e;                           // pink from the left
  c += lobe(d, vec3( .66, .34, -.67), s, vec3(.12, .42, 1.25)) * e;                          // cold blue from the right
  c += lobe(d, vec3(0., .55, -.835), s * .8, vec3(1.25, 1.12, 1.) * 1.25) * e;               // the white of the sign ahead
  c += lobe(d, vec3(.25, .80, .545), s * .5, vec3(1.0, .60, .25) * .8) * e;                  // the bulbs behind you
  for (int i = 0; i < 3; i++) c += lobe(d, uFDir[i], s * .5, uFCol[i] * 2.4) * e;            // your fireworks
  return c * uAmb;
}
vec3 nightDiffuse(vec3 n){
  vec3 c = mix(vec3(.030, .020, .026), vec3(.030, .034, .062), n.y * .5 + .5);
  c += vec3(.30, .01, .11) * max(0., dot(n, vec3(-.62, .36, -.70)));
  c += vec3(.03, .10, .28) * max(0., dot(n, vec3(.66, .34, -.67)));
  c += vec3(.30, .27, .25) * max(0., dot(n, vec3(0., .55, -.835)));
  c += vec3(.30, .19, .09) * max(0., dot(n, vec3(.25, .80, .545)));
  for (int i = 0; i < 3; i++) c += uFCol[i] * .55 * max(0., dot(n, uFDir[i]) * .8 + .2);
  return c * uAmb;
}
`,pr=new ae,iu=new Ft,su=new mn,Cn=new R,ru=new R,Wi=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.i=[],this.sheet=null}add(t,e={}){let n=t.getAttribute("position"),i=t.getAttribute("normal"),r=this.p.length/3,o=t.getIndex(),a=e.col||[.02,.02,.025];su.set(e.rx||0,e.ry||0,e.rz||0,e.order||"XYZ"),pr.makeRotationFromEuler(su),ru.set(e.sx||1,e.sy||1,e.sz||1),pr.scale(ru),pr.setPosition(e.x||0,e.y||0,e.z||0),iu.getNormalMatrix(pr);for(let l=0;l<n.count;l++){let c=n.getX(l),h=n.getZ(l);Cn.fromBufferAttribute(n,l).applyMatrix4(pr),this.p.push(Cn.x,Cn.y,Cn.z);let u=Cn.x,p=Cn.z;Cn.fromBufferAttribute(i,l).applyMatrix3(iu).normalize(),this.n.push(Cn.x,Cn.y,Cn.z);let f=typeof a=="function"?a(this.p[this.p.length-3],this.p[this.p.length-2],this.p[this.p.length-1]):a;if(this.c.push(f[0],f[1],f[2]),this.m.push(e.part||0,e.rough===void 0?.5:e.rough,e.metal||0,e.glow||0),e.print&&Cn.y>.9&&this.sheet){let g=this.sheet(e.print,u,p,c,h);this.u.push(g[0],g[1])}else this.u.push(0,0)}if(o)for(let l=0;l<o.count;l++)this.i.push(r+o.getX(l));else for(let l=0;l<n.count;l++)this.i.push(r+l);return t.dispose(),this}build(){let t=new ie;return t.setAttribute("position",new Rt(this.p,3)),t.setAttribute("normal",new Rt(this.n,3)),t.setAttribute("aCol",new Rt(this.c,3)),t.setAttribute("aMat",new Rt(this.m,4)),t.setAttribute("aUv",new Rt(this.u,2)),t.setIndex(this.i),t}};function wa(s){let t=s;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function Qe(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function tn(s,t,e,n,i,r){r=Math.min(r,n/2,i/2),s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath()}var au=2400,Ta=48,As=20,Yi=1196,$t={PEONY:0,CHRYS:1,WILLOW:2,RING:3,SHAPE:4,FIZZLE:5,PISTIL:6},gr={HEART:0,VIOLIN:1,YEAR:2},X0=`
precision highp float; precision highp int; precision highp sampler2D;
in vec3 position; in vec4 i0; in vec4 i1; in vec4 i2; in vec4 i3; in vec4 i4;
uniform mat4 viewMatrix, projectionMatrix; uniform float uT, uPx, uCalm; uniform vec3 uEye; uniform sampler2D uShape;
out vec4 vC; flat out float vK;
const int N = ${au};
uint pcg(uint v){ uint s = v * 747796405u + 2891336453u; uint w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
float h1(uint n){ return float(pcg(n) >> 8u) / 16777216.; }
vec3 fib(float i, float n){ float y = 1. - 2. * (i + .5) / n, r = sqrt(max(0., 1. - y * y)), a = i * 2.39996323; return vec3(cos(a) * r, y, sin(a) * r); }
void cull(){ gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 1.; vC = vec4(0.); }
void main(){
  int id = gl_VertexID; uint sd = uint(i4.x) * 7919u; float fid = float(id);
  float kind = i2.w, R = i3.w, sc = i4.w, life = i4.y, flash = fract(i4.z), row = floor(i4.z);
  float dur = i1.w - i0.w, age = uT - i1.w; vec3 A = i2.xyz, B = i3.xyz, P; float size, al; vec3 col; vK = 0.;
  if (age < 0. || (kind == 5. && age < .02)) {                                            // the climb: a bright head, a tail of falling sparks
    float u = (uT - i0.w) / dur; if (u < 0. || id > 110) { cull(); return; }
    float s = id == 0 ? u : (fid - h1(sd + uint(id))) / 110.;
    float a = (u - s) * dur, L = .22 + .34 * h1(sd + uint(id) * 3u);
    if (a < 0. || a > L) { cull(); return; }
    float e = 1. - pow(1. - s, 2.1); P = mix(i0.xyz, i1.xyz, e); P.y += sin(s * 3.1416) * .035 * distance(i0.xyz, i1.xyz);
    float reach = distance(P, uEye), w = clamp(reach / 60., .012, 1.);
    vec3 j = vec3(h1(sd + uint(id) * 5u), h1(sd + uint(id) * 7u), h1(sd + uint(id) * 11u)) - .5;
    P += j * a * 3.2 * w; P.y -= 5. * a * a * w;
    float f = 1. - a / L; al = id == 0 ? 1. : .75 * f * f; col = mix(A, vec3(1., .86, .62), .55 * f);
    if (kind == 5.) { al *= .35; col = vec3(.6, .6, .66); }
    size = (id == 0 ? .95 : .5) * w; 
  } else {
    if (age > life * 1.3) { cull(); return; }
    int last = N - 1 - id;
    if (last < 1) {                                                                          // the light of the burst itself: soft, quick to rise, slow to go
      P = i1.xyz; size = R * 2.3; al = .30 * smoothstep(0., .07, age) * exp(-age * 3.6) * flash; col = mix(A, vec3(1.), .25); vK = 1.; if (al < .002) { cull(); return; }
    } else if (last < 4) {                                                                   // smoke that keeps the colour for a while
      vec3 j = vec3(h1(sd + uint(id) * 13u), h1(sd + uint(id) * 17u), h1(sd + uint(id) * 19u)) - .5;
      P = i1.xyz + j * R * .9 + vec3(.9, .35, 0.) * age * sc; size = R * (.95 + age * .20); al = .078 * smoothstep(0., .5, age) * smoothstep(life * 1.3, .4, age); col = mix(B, A, .5); vK = 1.;
      if (kind == 5. || al < .003) { cull(); return; }
    } else {
      float T = 4., dt = .038, k = 2.3, g = 9.8;
      if (kind == 1.) { T = 13.; dt = .034; k = 1.9; } else if (kind == 2.) { T = 22.; dt = .050; k = 1.25; g = 8.6; }
      else if (kind == 3.) { T = 5.; dt = .04; } else if (kind == 4.) { T = 2.; dt = .05; } else if (kind == 5.) { T = 8.; dt = .06; }
      float st = floor(fid / T), tr = fid - st * T, n = floor(float(N - 4) / T); if (st >= n) { cull(); return; }
      uint q = sd + uint(st) * 31u; float r1 = h1(q), r2 = h1(q + 1u), r3 = h1(q + 2u);
      float a = age - (tr + (tr > .5 ? h1(q + uint(tr) * 13u) * .8 : 0.)) * dt; if (a < 0.) { cull(); return; }
      float L = life * (.72 + .42 * r3), f = clamp(1. - a / L, 0., 1.); if (f <= 0.) { cull(); return; }
      vec3 d = fib(st, n); d = normalize(d + (vec3(r1, r2, r3) - .5) * .16);
      float ex = (1. - exp(-k * a)), v = 1.; col = A;
      vec3 z = normalize(uEye - i1.xyz), x = normalize(cross(vec3(0., 1., 0.), z)), y = cross(z, x);
      if (kind == 0.) { v = .93 + .09 * r1; col = mix(A, B, smoothstep(.62, .34, f)); }
      else if (kind == 6.) { bool in_ = h1(q + 7u) < .26; v = in_ ? .42 + .05 * r1 : .95 + .07 * r1; col = in_ ? B : A; }
      else if (kind == 1.) { v = .88 + .16 * r1; col = mix(A, B, smoothstep(.55, .2, f)); }
      else if (kind == 2.) { v = .55 + .5 * r1; d.y = d.y * .8 + .18; }
      else if (kind == 3.) {
        if (st < n * .62) { float an = st / (n * .62) * 6.28318; vec3 t = normalize(vec3(r1 * 0. + .35, .8, .5) * vec3(sign(h1(sd) - .5), 1., 1.)); vec3 p1 = normalize(cross(t, vec3(0., 0., 1.))), p2 = cross(t, p1); d = p1 * cos(an) + p2 * sin(an); v = 1.12 + .02 * r2; }
        else { d = fib(st - floor(n * .62), n * .38); v = .46 + .06 * r1; col = B; }
      }
      float drop = g * sc * (a / k - ex / (k * k));
      if (kind == 4.) {                                                                      // a drawing in sparks: it opens, holds, and falls
        vec2 s2 = texelFetch(uShape, ivec2(int(st), int(row)), 0).xy; float o = 1. - exp(-7. * a);
        P = i1.xyz + (x * s2.x + y * s2.y) * R * o + (vec3(r1, r2, r3) - .5) * R * .014;
        float fall = max(0., a - L * .42 - r1 * .25); P.y -= 3.2 * sc * fall * fall; P += (vec3(r2, r3, r1) - .5) * fall * 1.6 * sc; col = mix(A, B, r2 * .35);
      } else { P = i1.xyz + d * R * v * ex; P.y -= drop; }
      if (kind == 5.) { if (st > 14.) { cull(); return; } P = i1.xyz + d * R * .16 * ex; P.y -= 9. * sc * a * a * .6; col = vec3(.55, .55, .6); }
      float tail = 1. - tr / T; tail *= tail;
      al = (kind == 2. ? pow(f, .8) : pow(f, 1.25)) * mix(tail, 1., tr < .5 ? 1. : 0.) * smoothstep(0., .03, a);
      if (kind == 2. && uCalm < .5) al *= .62 + .38 * h1(q + uint(tr) + uint(a * 22.) * 97u);   // gold dust glitters
      col = mix(col, vec3(1., .95, .86), (tr < .5 ? .85 : .35) * exp(-a * 9.));
      if (tr > .5) col = mix(col, col * vec3(1., .62, .38), .45);
      size = (tr < .5 ? .66 : .50) * sc * (.75 + .5 * r2) * (kind == 4. ? .82 : 1.);
      if (kind == 1. || kind == 2.) { size *= .86; al *= .9; } if (kind == 5.) al *= .4;
    }
  }
  vec4 mv = viewMatrix * vec4(P, 1.); gl_Position = projectionMatrix * mv;
  float px = size * uPx * projectionMatrix[1][1] / max(.05, -mv.z), mn = 2.6;
  if (vK < .5 && px < mn) { al *= (px * px) / (mn * mn); px = mn; }                         // never smaller than the eye can hold still
  gl_PointSize = min(px, vK > .5 ? 480. : 72.); vC = vec4(col, al);
}`,q0=`
precision highp float; in vec4 vC; flat in float vK; out vec4 o; uniform float uCover, uGain;
${Oe}
void main(){
  vec2 q = gl_PointCoord * 2. - 1.; float d = dot(q, q); if (d > 1.) discard;
  float a; vec3 c = vC.rgb;
  if (vK > .5) { a = (1. - d); a = a * a * a * vC.a; o = vec4(toSRGB(c) * a, a * uCover * .5); }
  else { float core = exp(-d * 11.), halo = exp(-d * 3.2) * (1. - d); a = vC.a * (core + .42 * halo); c = mix(c, vec3(1.), core * .34 * vC.a); o = vec4(toSRGB(c) * a * uGain, a * uCover); }
  o.rgb += (ign(gl_FragCoord.xy) - .5) / 255. * step(.004, a);
}`;function lu(s,t){let e=s.width,n=s.height,i=s.getContext("2d").getImageData(0,0,e,n).data,r=[];for(let l=0;l<n;l++)for(let c=0;c<e;c++)i[(l*e+c)*4+3]>120&&r.push(c,l);let o=new Float32Array(t*2),a=r.length/2;if(!a)return o;for(let l=0;l<t;l++){let c=Math.floor((l+.5)*a/t)*2;o[l*2]=(r[c]+Math.random()-e/2)/(n/2),o[l*2+1]=-(r[c+1]+Math.random()-n/2)/(n/2)}for(let l=t-1;l>0;l--){let c=Math.random()*(l+1)|0;for(let h=0;h<2;h++){let u=o[l*2+h];o[l*2+h]=o[c*2+h],o[c*2+h]=u}}return o}function Y0(s){let t=new Float32Array(s*2);for(let e=0;e<s;e++){let n=e/s*6.28318,i=e%4===0?.62:1,r=16*Math.sin(n)**3,o=13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n);t[e*2]=r/15*i,t[e*2+1]=(o+2.5)/15*i}return t}function Z0(s,t){let n=Qe(170,240),i=n.getContext("2d");if(t&&t.naturalWidth){let r=1.1214953271028036,o=(170-123*r)/2;i.drawImage(t,0,0,123,214,o,0,123*r,240),i.clearRect(o+25*r,181*r,73*r,40*r)}return lu(n,s)}function $0(s,t){let e=Qe(520,240),n=e.getContext("2d");return n.font="700 260px "+zn,n.textAlign="center",n.textBaseline="middle",n.fillStyle="#fff",n.fillText(t,260,128,510),lu(e,s)}var Ea=class{constructor(t){this.count=0,this.seed=1,this.dirty=!1,this.ends=new Float32Array(Ta);let e=this.geo=new Fn;e.setAttribute("position",new ye(new Float32Array(au*3),3));let n=this.buf=new Fi(new Float32Array(Ta*As),As,1);n.setUsage(Bi);for(let a=0;a<5;a++)e.setAttribute("i"+a,new pi(n,4,a*4));e.instanceCount=0;let i=new Float32Array(Yi*3*2);i.set(Y0(Yi),0),i.set(Z0(Yi,t.logo),Yi*2),i.set($0(Yi,"2027"),Yi*4);let r=this.tex=new Js(i,Yi,3,lr,vn);r.minFilter=r.magFilter=He,r.needsUpdate=!0,this.u={uT:{value:0},uPx:{value:500},uCalm:{value:t.reduce?1:0},uEye:{value:t.eye},uShape:{value:r},uCover:{value:t.ar?.85:0},uGain:{value:1.3}};let o=this.mat=new sr({glslVersion:ue,uniforms:this.u,vertexShader:X0,fragmentShader:q0,transparent:!0,depthWrite:!1,blending:An,blendEquation:Ln,blendSrc:je,blendDst:je,blendSrcAlpha:je,blendDstAlpha:Ke});this.obj=new Di(e,o),this.obj.frustumCulled=!1,this.obj.renderOrder=6,this.obj.matrixAutoUpdate=!1}add(t,e,n,i,r,o,a,l,c,h,u,p,f,g,x,m){let d=this.count;if(d>=Ta){let v,w=0;for(v=1;v<Ta;v++)this.ends[v]<this.ends[w]&&(w=v);d=w}else this.count++,this.geo.instanceCount=this.count;let _=this.buf.array,y=d*As;_[y]=e,_[y+1]=n,_[y+2]=i,_[y+3]=r,_[y+4]=o,_[y+5]=a,_[y+6]=l,_[y+7]=c,_[y+8]=h[0],_[y+9]=h[1],_[y+10]=h[2],_[y+11]=t,_[y+12]=u[0],_[y+13]=u[1],_[y+14]=u[2],_[y+15]=p,this.seed=(this.seed+1)%4e3,_[y+16]=this.seed+1,_[y+17]=f,_[y+18]=(m||0)+(x?.99:.12),_[y+19]=g,this.ends[d]=c+f*1.3,this.dirty=!0}update(t,e){this.u.uT.value=t,this.u.uPx.value=e;let n=0,i=this.buf.array;for(;n<this.count;)if(this.ends[n]<t){let r=--this.count;r!==n&&(i.copyWithin(n*As,r*As,(r+1)*As),this.ends[n]=this.ends[r]),this.dirty=!0}else n++;this.dirty&&(this.geo.instanceCount=this.count,this.buf.needsUpdate=!0,this.dirty=!1),this.obj.visible=this.count>0}clear(){this.count=0,this.geo.instanceCount=0}dispose(){this.geo.dispose(),this.mat.dispose(),this.tex.dispose()}};var cu=[[-69.7,9.2,1.5,0],[160.7,27,1.9,0],[159,33.5,4,0],[.6,49.1,2.9,3],[-20.2,48.6,.9,2],[96.3,29,2.5,0],[100.2,36.3,3.2,0],[39.5,9.7,2.8,0],[-140.3,35.1,2,1],[29.9,54.7,2.1,3],[-67.1,54.8,1.9,0],[161.7,37.4,1.8,0],[42.4,45.7,2.1,1],[-46.9,36.2,1.7,3],[-48.4,35.7,1.7,3],[-110.3,18.5,2,2],[49.6,19.6,2.1,0],[-49,19.7,2.6,0],[.1,49.2,3.6,3],[-41.4,43.1,1.6,3],[-51.4,45.4,.5,2],[8.8,77.2,.1,1],[75.2,40.3,2.3,0],[-101.4,66.8,1.6,0],[93.9,11,1.2,0],[-154.6,17.3,2.1,0],[164,52.6,1.8,1],[1.4,48.7,3.7,3],[-30.4,64.4,1.6,3],[122.1,13.2,2.2,0],[23.4,33.6,2,1],[164.6,2.5,2.4,0],[134.2,40.8,2.1,1],[1.3,49,3.9,3],[164.6,42.4,3.3,0],[-25,82,1.9,0],[-2.5,26.4,2.5,2],[172.3,51,2.3,0],[.8,48.8,4.1,3],[-45.4,36.9,2.2,3],[44.3,33.3,2.1,2],[42.3,61.5,1.8,0],[-61.6,20.5,2,3],[159.2,33.6,2.2,0],[-48.4,16.6,2.8,0],[170.7,43.2,2.4,0],[116.2,51.9,2,1],[-102.2,62.3,1.2,1],[-87,41.4,.4,0],[-131.9,30.6,1.4,3],[-42.2,28.3,.2,3],[95.6,5.1,2.2,0],[-51.7,28.2,2.1,3],[60.4,9.9,2.4,0],[69.2,42.3,2.2,1],[-67.4,21.7,-1.4,3],[1.6,49,4.3,3],[146.6,36.5,3.7,0],[-166.4,3.2,2.9,0],[-72.2,11.6,1.8,0],[-24.6,17.4,3,0],[72.8,46.2,2.5,0],[69.9,49.2,2.7,0],[73.4,53.5,3.4,0],[-43.7,47.1,3.4,0],[35.6,63.5,3,0],[17.9,61.9,2.9,0],[7.1,55.9,2.9,0],[51.3,59.8,2.9,0],[-41.3,74.9,2.6,0],[-12.2,65.4,2.7,0],[-18.3,47.3,3.4,0],[-15.7,46.1,3.6,0],[-15.3,48.1,3.8,0],[-15.9,50.2,3.5,0],[-40.4,58.1,3,0],[23.9,29.6,2.6,0],[33.4,42,3,0],[31.4,35.8,3.4,0],[-60.7,61,2.9,0],[-71.2,63.4,3,0],[-135.8,43.2,3,0],[-139.5,43.8,3.9,0],[-135.1,34.6,3.5,0],[-142.5,38.3,3.4,0],[-152,27.2,2.6,0],[133.9,37.6,3,0],[-29.8,41.1,3.2,0],[-43.3,14,3.2,0],[-71.2,14.3,3,0],[-140.2,23.8,-.1,2],[-129.9,34,-2.3,1]],tc=[-.0876,.2985,.9504];var xr=Math.PI/180,yn=-13,hu={az:0,el:41},Ca=(s,t,e,n)=>{let i=s*xr,r=t*xr;return(n||new R).set(Math.sin(i)*Math.cos(r)*e,Math.sin(r)*e,-Math.cos(i)*Math.cos(r)*e)};function J0(){let s=new Kt({glslVersion:ue,side:Fe,depthWrite:!1,depthTest:!1,uniforms:{uPole:{value:new R().fromArray(tc)},uFDir:Vt.uFDir,uFCol:Vt.uFCol,uPulse:Vt.uPulse,uHour:{value:0},uFade:Vt.uFade},vertexShader:"out vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",fragmentShader:`in vec3 vD; out vec4 o; uniform vec3 uPole, uFDir[3], uFCol[3]; uniform float uPulse, uHour, uFade; ${Oe}
      float hh(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float ns(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(hh(i), hh(i + vec3(1,0,0)), f.x), mix(hh(i + vec3(0,1,0)), hh(i + vec3(1,1,0)), f.x), f.y), mix(mix(hh(i + vec3(0,0,1)), hh(i + vec3(1,0,1)), f.x), mix(hh(i + vec3(0,1,1)), hh(i + vec3(1,1,1)), f.x), f.y), f.z); }
      void main(){
        vec3 d = normalize(vD); float y = d.y;
        vec3 c = mix(vec3(.0125, .0085, .034), vec3(.0022, .0030, .0125), smoothstep(-.02, .55, y));          // the game's night: violet low, deep blue high
        c += vec3(.052, .020, .030) * exp(-max(y, 0.) * 9.) + vec3(.050, .026, .010) * exp(-max(y, 0.) * 22.);  // the breath of the city
        float b = dot(d, uPole), band = exp(-b * b * 26.);
        float n = ns(d * 5.) * .6 + ns(d * 13.) * .4; c += vec3(.0075, .0075, .0125) * band * smoothstep(.25, .8, n) * smoothstep(.02, .5, y);
        c += mix(vec3(.030, .004, .016), vec3(.034, .020, .006), step(.5, fract(uHour * .5))) * uPulse * exp(-max(y, 0.) * 6.);   // the beat, very soft, low over the roofs
        for (int i = 0; i < 3; i++) { float k = max(0., dot(d, uFDir[i])); c += uFCol[i] * (.030 * pow(k, 5.) + .075 * pow(k, 60.)); }      // the sky takes the colour of a burst
        o = vec4(grade(c) * uFade, 1.);
      }`}),t=new Yt(new ir(1,4),s);return t.frustumCulled=!1,t.renderOrder=-10,t}function K0(s){let t=[],e=[],n=[],i=wa(2027),r=new R,o=[[1,1,1],[1,.86,.68],[1,.72,.46],[.72,.84,1]];for(let p of cu){let f=p[2],g=te(Math.pow(2,(2-f)*.62)*1.25,.42,2.4),x=o[p[3]];Ca(p[0],p[1],900,r),t.push(r.x,r.y,r.z),e.push(x[0]*g,x[1]*g,x[2]*g),n.push(-(3+te(2.6-f,0,4)*1.15),0)}let a=new R().fromArray(tc),l=0;for(;l<1500;){r.set(i()*2-1,i()*.98+.02,i()*2-1);let p=r.length();if(p>1||p<.1||(r.divideScalar(p),r.y<.03))continue;let f=Math.abs(r.dot(a));if(i()>.3+.7*Math.exp(-f*f*14))continue;l++;let g=.2+.55*Math.pow(i(),3),x=o[i()<.7?0:i()*4|0],m=te(r.y*5,.15,1);t.push(r.x*900,r.y*900,r.z*900),e.push(x[0]*g*m,x[1]*g*m,x[2]*g*m),n.push(-(2.3+i()*.9),0)}for(let p of s)t.push(p[0],p[1],p[2]),e.push(p[4],p[5],p[6]),n.push(p[3],p[7]||0);let c=new ie;c.setAttribute("position",new Rt(t,3)),c.setAttribute("aCol",new Rt(e,3)),c.setAttribute("aS",new Rt(n,2));let h=new Kt({glslVersion:ue,transparent:!0,depthWrite:!1,blending:Kn,premultipliedAlpha:!0,uniforms:{uPx:{value:500},uStar:{value:1},uPulse:Vt.uPulse,uBeat:Vt.uBeat,uFade:Vt.uFade},vertexShader:`in vec3 aCol; in vec2 aS; out vec3 vC; out float vH; uniform float uPx, uStar, uPulse; void main(){ vC = aCol; vH = 0.; vec4 mv;
      if (aS.x < 0.) { mv = vec4(mat3(viewMatrix) * position, 1.); vC *= uStar; gl_Position = projectionMatrix * mv; gl_PointSize = -aS.x * max(1., uPx / 900.); }
      else { mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; float px = aS.x * uPx * projectionMatrix[1][1] / max(.1, -mv.z); vH = 1.; if (px < 3.) { vC *= px * px / 9.; px = 3.; } vC *= mix(1., .82 + .30 * uPulse, step(.5, aS.y)); gl_PointSize = min(px, 220.); } }`,fragmentShader:"in vec3 vC; in float vH; out vec4 o; uniform float uFade; void main(){ vec2 q = gl_PointCoord * 2. - 1.; float d = dot(q, q); if (d > 1.) discard; float a = vH > .5 ? exp(-d * 60.) * 1.5 + .16 * exp(-d * 5.) * (1. - d) : exp(-d * 4.5) * (1. - d); o = vec4((vC + vH * exp(-d * 90.)) * a * uFade, 0.); }"}),u=new Di(c,h);return u.frustumCulled=!1,u.renderOrder=-5,u}var ec=class{constructor(){this.p=[],this.n=[],this.c=[],this.e=[],this.i=[],this.r=wa(3112),this.lamps=[]}tri(t,e,n,i,r){r=r||i.k;let o=this.p.length/3,a=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=n[0]-t[0],u=n[1]-t[1],p=n[2]-t[2],f=l*p-c*u,g=c*h-a*p,x=a*u-l*h,m=Math.hypot(f,g,x)||1;for(let d of[t,e,n])this.p.push(d[0],d[1],d[2]),this.n.push(f/m,g/m,x/m),this.c.push(i[0],i[1],i[2]),this.e.push(r?r[0]:0,0,0,r?r[1]:0);this.i.push(o,o+1,o+2)}quad(t,e,n,i,r,o){o=o||r.k;let a=this.p.length/3,l=e[0]-t[0],c=e[1]-t[1],h=e[2]-t[2],u=i[0]-t[0],p=i[1]-t[1],f=i[2]-t[2],g=c*f-h*p,x=h*u-l*f,m=l*p-c*u,d=Math.hypot(g,x,m)||1,_=[-1,1,1,-1],y=[-1,-1,1,1],v=[t,e,n,i];for(let w=0;w<4;w++){let E=v[w];this.p.push(E[0],E[1],E[2]),this.n.push(g/d,x/d,m/d),this.c.push(r[0],r[1],r[2]),this.e.push(o?o[0]:0,_[w],y[w],o?o[1]:0)}this.i.push(a,a+1,a+2,a,a+2,a+3)}geom(t,e,n,i,r,o,a){o=o||r.k;let l=t.getAttribute("position"),c=t.getAttribute("normal"),h=t.getIndex(),u=this.p.length/3,p=Math.cos(a||0),f=Math.sin(a||0);for(let g=0;g<l.count;g++){let x=l.getX(g),m=l.getZ(g),d=c.getX(g),_=c.getZ(g);this.p.push(e+x*p+m*f,n+l.getY(g),i-x*f+m*p),this.n.push(d*p+_*f,c.getY(g),-d*f+_*p),this.c.push(r[0],r[1],r[2]),this.e.push(o?o[0]:0,0,0,o?o[1]:0)}if(h)for(let g=0;g<h.count;g++)this.i.push(u+h.getX(g));else for(let g=0;g<l.count;g++)this.i.push(u+g);t.dispose()}house(t,e,n,i,r,o,a,l,c,h,u,p){p=p===void 0?yn:p;let f=Math.cos(a),g=Math.sin(a),x=(y,v,w)=>[t+y*f+w*g,p+v,e-y*g+w*f],m=n/2,d=i/2,_=[[x(-m,0,d),x(m,0,d),x(m,r,d),x(-m,r,d)],[x(m,0,d),x(m,0,-d),x(m,r,-d),x(m,r,d)],[x(m,0,-d),x(-m,0,-d),x(-m,r,-d),x(m,r,-d)],[x(-m,0,-d),x(-m,0,d),x(-m,r,d),x(-m,r,-d)]];for(let y=0;y<4;y++){let v=_[y];if(this.quad(v[0],v[1],v[2],v[3],l),!h)continue;let w=(v[0][0]+v[1][0])/2,E=(v[0][2]+v[1][2])/2,A=-(v[1][2]-v[0][2]),P=v[1][0]-v[0][0];if(w*A+E*P>0)continue;let M=Math.hypot(v[1][0]-v[0][0],v[1][2]-v[0][2]),b=u||3,I=Math.floor((M-1.2)/b),O=Math.floor((r-2)/3.3),z=(v[1][0]-v[0][0])/M,k=(v[1][2]-v[0][2])/M,X=Math.hypot(A,P),W=A/X*.06,j=P/X*.06,F=Math.hypot(t,e),$=Math.min(b*.22,.62),nt=Math.min(1,b*.38);for(let gt=0;gt<I;gt++)for(let Pt=0;Pt<O;Pt++){if(this.r()>h)continue;let Ht=(M-(I-1)*b)/2+gt*b,Nt=2.6+Pt*3.3,Y=this.r(),J=(.3+.7*this.r())*te(1.25-F/900,.35,1),H=Y<.72?[1,.6,.25]:Y<.88?[1,.8,.52]:Y<.95?[.45,.62,1]:[1,.1,.42],at=v[0][0]+z*Ht+W,lt=v[0][2]+k*Ht+j;this.quad([at-z*$,p+Nt-nt,lt-k*$],[at+z*$,p+Nt-nt,lt+k*$],[at+z*$,p+Nt+nt,lt+k*$],[at-z*$,p+Nt+nt,lt-k*$],[H[0]*J,H[1]*J,H[2]*J],[1,1])}}if(o>0){let v=x(-m-.35,r,d+.35),w=x(m+.35,r,d+.35),E=x(m+.35,r,-d-.35),A=x(-m-.35,r,-d-.35),P=x(-m-.35,r+o,0),M=x(m+.35,r+o,0);if(this.quad(v,w,M,P,c),this.quad(E,A,P,M,c),this.tri(w,E,M,l),this.tri(A,v,P,l),this.r()<.6){let b=(this.r()-.5)*n*.6,I=x(b,r+o*.82,i*.1);this.geom(new Ae(.9,o*.6+1.4,.7),I[0],I[1],I[2],l,null,a)}}else this.quad(x(-m,r,d),x(m,r,d),x(m,r,-d),x(-m,r,-d),c)}prism(t,e,n,i,r,o,a,l,c,h){this.geom(j0(new Te(n,e,i,t,1,!1)),r,o+i/2,a,l,h,c)}windowsUp(t,e,n,i,r,o){for(let a of i)for(let l=0;l<4;l++){let c=r+l*Math.PI/2,h=Math.sin(c),u=Math.cos(c);if(h*t+u*e>0)continue;let p=u,f=-h;for(let g=0;g<(o||1);g++){let x=(g-((o||1)-1)/2)*2.4,m=t+h*(n+.08)+p*x,d=e+u*(n+.08)+f*x;this.quad([m-p*.5,a,d-f*.5],[m+p*.5,a,d+f*.5],[m+p*.5,a+3.2,d+f*.5],[m-p*.5,a+3.2,d-f*.5],[.9,.46,.16],[1,1])}}}build(){let t=new ie;return t.setAttribute("position",new Rt(this.p,3)),t.setAttribute("normal",new Rt(this.n,3)),t.setAttribute("aCol",new Rt(this.c,3)),t.setAttribute("aE",new Rt(this.e,4)),t.setIndex(this.i),t}},en=Math.SQRT2;function uu(s,t){return s.k=[t,1],s}function j0(s){let t=s.toNonIndexed();return s.dispose(),t.computeVertexNormals(),t}function Q0(){let s=new ec,t=s.r,e=yn,n=[.115,.105,.125],i=uu([.3,.265,.235],6),r=[.042,.048,.072],o=[.075,.04,.042],a=uu([.085,.125,.125],6),l=(u,p)=>[Math.sin(u*xr)*p,-Math.cos(u*xr)*p];{let[u,p]=l(-25,128),f=.42;s.prism(4,5.4*en,5.2*en,47,u,e,p,i,f+Math.PI/4),s.prism(4,5.9*en,5.9*en,1.1,u,e+47,p,i,f+Math.PI/4),s.prism(8,4.3,4.1,9,u,e+48,p,i,f+Math.PI/8),s.prism(8,4.7,.12,26,u,e+57,p,r,f+Math.PI/8),s.geom(new xn(.75,10,8),u,e+83.6,p,[.9,.55,.12]);for(let g=0;g<4;g++){let x=f+Math.PI/4+g*Math.PI/2,m=u+Math.sin(x)*6.1,d=p+Math.cos(x)*6.1;s.prism(6,1.05,1,5.4,m,e+47.6,d,i,x),s.prism(6,1.35,.06,7.4,m,e+53,d,r,x)}s.windowsUp(u,p,5.25,[e+24,e+40.4],f,2),s.house(u,p,19,19,6.2,0,f,i,r,.8,3.2);for(let g=0;g<4;g++){let x=f+g*Math.PI/2,m=Math.sin(x),d=Math.cos(x);if(m*u+d*p>0)continue;let _=d,y=-m,v=u+m*5.42,w=p+d*5.42,E=e+34,A=2.5;s.quad([v-_*A,E-A,w-y*A],[v+_*A,E-A,w+y*A],[v+_*A,E+A,w+y*A],[v-_*A,E+A,w-y*A],[1,.82,.52],[2,1])}s.lamps.push([u,e+85,p,1.7,1,.06,.03])}{let[u,p]=l(23,176),f=.6,g=Math.sin(f),x=Math.cos(f),m=Math.cos(f),d=-Math.sin(f),_=(y,v)=>[u+g*y+m*v,p+x*y+d*v];{let y=_(0,0);s.house(y[0],y[1],20,50,19,0,f,i,r,0)}{let y=_(-25,0),v=_(25,0),w=e+19,E=e+37,A=11,P=_(-25,-A),M=_(25,-A),b=_(-25,A),I=_(25,A);s.quad([M[0],w,M[1]],[P[0],w,P[1]],[y[0],E,y[1]],[v[0],E,v[1]],r),s.quad([b[0],w,b[1]],[I[0],w,I[1]],[v[0],E,v[1]],[y[0],E,y[1]],r),s.tri([M[0],w,M[1]],[v[0],E,v[1]],[I[0],w,I[1]],i),s.tri([I[0],w,I[1]],[v[0],E,v[1]],[M[0],w,M[1]],i)}for(let y of[-7.2,7.2]){let v=_(-27,y);s.prism(4,4.3*en,4.2*en,44,v[0],e,v[1],i,f+Math.PI/4),s.prism(8,4.3,4.2,13,v[0],e+44,v[1],i,f+Math.PI/8),s.prism(8,4.9,.1,27,v[0],e+57,v[1],a,f+Math.PI/8),s.geom(new xn(.6,8,6),v[0],e+84.2,v[1],[.9,.55,.12]),s.windowsUp(v[0],v[1],4.35,[e+36],f,1),s.windowsUp(v[0],v[1],4.05,[e+49],f,1)}for(let y of[-8,8]){let v=_(27,y);s.prism(4,4.7*en,4.6*en,41,v[0],e,v[1],i,f+Math.PI/4),s.prism(4,5.1*en,5.1*en,.9,v[0],e+41,v[1],i,f+Math.PI/4),s.prism(8,4.2,4.1,11,v[0],e+41.9,v[1],i,f+Math.PI/8);let w=[[4.6,0],[4.9,.8],[4.55,2.6],[3.3,4.6],[1.9,5.8],[1.55,6.4],[1.55,9.4],[2,9.8],[1.75,10.8],[.9,12.2],[.32,13.4],[.08,17]].map(E=>new pt(E[0],E[1]));s.geom(new Ce(w,16),v[0],e+52.8,v[1],a),s.windowsUp(v[0],v[1],4.75,[e+32],f,1),s.windowsUp(v[0],v[1],4,[e+45.5],f,1),s.quad([v[0]-1,e+60.3,v[1]-.4],[v[0]+1,e+60.3,v[1]-.4],[v[0]+1,e+61.9,v[1]-.4],[v[0]-1,e+61.9,v[1]-.4],[.7,.36,.12],[1,1])}{let y=_(27,-4),v=_(27,4),w=e+42.2;for(let E of[-1.1,1.1]){let A=g*E,P=x*E;s.quad([y[0]+A,w,y[1]+P],[v[0]+A,w,v[1]+P],[v[0]+A,w+1.5,v[1]+P],[y[0]+A,w+1.5,y[1]+P],i),s.quad([v[0]+A,w,v[1]+P],[y[0]+A,w,y[1]+P],[y[0]+A,w+1.5,y[1]+P],[v[0]+A,w+1.5,v[1]+P],i)}}for(let y of[-1,1])for(let v=0;v<7;v++){let w=_(-19+v*6.3,y*10.12);if(m*y*u+d*y*p>0)continue;let E=e+5;s.quad([w[0]-g*1,E,w[1]-x*1],[w[0]+g*1,E,w[1]+x*1],[w[0]+g*1,E+9.5,w[1]+x*1],[w[0]-g*1,E+9.5,w[1]-x*1],[1,.5,.17],[1,1])}}let c=(u,p,f,g,x,m,d,_,y)=>{for(let v=0;v<x;v++){let w=(v+.5)/x,E=u+(f-u)*w,A=p+(g-p)*w,P=Math.hypot(f-u,g-p)/x,M=Math.atan2(-(g-p),f-u),b=d+(_-d)*t(),I=.8+.5*t();s.house(E,A,P+.1,m,b,4+t()*4.5,M,[n[0]*I*(1+.25*t()),n[1]*I,n[2]*I*(.85+.3*t())],t()<.6?o:r,y)}};c(-62,-14,-60,-96,7,13,12.5,18.5,.52),c(62,-100,60,-12,8,13,12.5,19,.52),c(-56,-104,-34,-112,2,12,11,14,.5),c(58,-108,70,-128,2,13,12,16,.5),c(-8,-148,36,-146,4,12,10,13.5,.5),c(62,6,24,26,4,13,11,15,.4),c(-24,28,-62,4,4,13,11,15,.4),c(22,32,-22,34,4,12,9.5,12.5,.3);let h=(u,p)=>{let f=[[...l(-25,128),22],[...l(23,176),40]];for(let g of f)if(Math.hypot(u-g[0],p-g[1])<g[2])return!1;return!(Math.abs(u)<70&&p>-122&&p<44)};for(let u=96;u<560;u+=17+u*.052){let p=Math.floor(6.28*u/(17+u*.045));for(let f=0;f<p;f++){let g=(f+t()*.7)/p*6.2832,x=u+(t()-.5)*14,m=Math.sin(g)*x,d=-Math.cos(g)*x;if(!h(m,d))continue;let _=te((x-90)/470,0,1),y=1-.35*_;s.house(m,d,11+t()*13,10+t()*6,8+t()*8+(t()<.06?9:0),3.5+t()*5,g+Math.PI*(.5*(t()*2|0))+(t()-.5)*.5,[n[0]*y,n[1]*y,n[2]*(y+.2*_)],t()<.5?o:r,x<260?.3:.16,x<260?3.4:5.2)}}{let[u,p]=l(118,210);s.prism(14,4.6,4.4,30,u,e,p,i,0),s.geom(new Ce([[5,0],[5.1,1],[4.4,3.6],[2.4,6],[1.6,6.8],[1.6,9.5],[2,10],[1,12.4],[.08,17]].map(f=>new pt(f[0],f[1])),14),u,e+30,p,a),s.windowsUp(u,p,4.4,[e+22],.3,1)}{let[u,p]=l(52,330),f=-.5;s.house(u,p,66,19,21,8,f,i,r,.15,6);for(let g=0;g<7;g++){let x=-27+g*9,m=u+Math.cos(f)*x+Math.sin(f)*9.8,d=p-Math.sin(f)*x+Math.cos(f)*9.8;s.geom(new Te(4.3,4.3,1,18,1).rotateX(Math.PI/2),m,e+22,d,i,null,f)}}{let[u,p]=l(-82,260),f=1.1;s.house(u,p,58,22,20,13,f,i,r,.1,6);let g=u-30*Math.cos(f),x=p+30*Math.sin(f);s.prism(4,6.5*en,6.3*en,40,g,e,x,i,f+Math.PI/4),s.prism(4,7*en,3*en,6,g,e+40,x,r,f+Math.PI/4),s.prism(8,2.2,.1,11,g,e+46,x,a,0)}{let[u,p]=l(-140,240);s.house(u,p,52,18,18,14,.5,i,r,.1,6),s.prism(6,1.9,1.8,7,u,e+30,p,i,0),s.prism(6,2.3,.08,14,u,e+37,p,a,0)}for(let u=0;u<5;u++){let[p,f]=l(-9.5+u*4.6+u%2*.8,1050+u%3*60);s.house(p,f,62,14,58,0,-((-9.5+u*4.6)*xr)+.22,[.085,.08,.115],[.05,.05,.08],.34,6.5),s.lamps.push([p,e+60,f,3.6,1,.06,.03])}{let[u,p]=l(152,420);s.prism(12,5,4.4,34,u,e,p,n,0),s.prism(12,8.5,8.5,11,u,e+34,p,n,0),s.prism(12,9.2,.2,7,u,e+45,p,r,0)}{let[u,p]=l(-112,700);s.prism(12,5,3.4,100,u,e,p,n,0),s.lamps.push([u,e+101,p,3,1,.06,.03]),s.lamps.push([u,e+60,p,2.4,1,.06,.03])}for(let u=0;u<9;u++)s.lamps.push([-52,e+6,-16-u*10,1.9,1,.62,.28]),s.lamps.push([52,e+6,-16-u*10,1.9,1,.62,.28]);for(let u=0;u<150;u++){let p=t()*6.2832,f=130+t()*520;s.lamps.push([Math.sin(p)*f,e+7+t()*5,-Math.cos(p)*f,1.6+t()*1.6,1,.58,.26])}{let p=[0,14,30,50,78,130,1300];for(let f=0;f<p.length-1;f++)for(let g=0;g<48;g++){let x=g/48*6.2832,m=(g+1)/48*6.2832,d=(_,y)=>[Math.sin(_)*y,e,-Math.cos(_)*y];f===0?s.tri(d(x,0),d(m,p[1]),d(x,p[1]),[.05,.05,.06],[4,1]):s.quad(d(x,p[f]),d(m,p[f]),d(m,p[f+1]),d(x,p[f+1]),[.05,.05,.06],[4,1])}}return s}function tg(s,t){let o=[.055,.048,.052],a=[.16,.165,.19],l=[.03,.03,.037],c=(f,g,x,m,d,_,y,v,w)=>s.geom(new Ae(m,d,_),f,g,x,y,v,w);s.quad([-4.4,0,3.6],[4.4,0,3.6],[4.4,0,-1.75],[-4.4,0,-1.75],l,[3,1]);let h=.15;c(0,.36/2-.02,-1.75-h/2,2*4.4+2*h,.36,h,o),c(-4.4-h/2,.36/2-.02,(-1.75+3.6)/2,h,.36,3.6- -1.75,o),c(4.4+h/2,.36/2-.02,(-1.75+3.6)/2,h,.36,3.6- -1.75,o),c(0,.36,-1.75-h/2,2*4.4+2*h+.08,.035,h+.05,a,[5,1]),c(-4.4-h/2,.36,(-1.75+3.6)/2,h+.05,.035,3.6- -1.75,a,[5,1]),c(4.4+h/2,.36,(-1.75+3.6)/2,h+.05,.035,3.6- -1.75,a,[5,1]),c(0,yn/2-.3,-1.75-.12,2*4.4+.48,-yn,.2,o),c(1.1,1.25,3.6+1.1,3.4,2.5,2.2,o),c(1.1,2.54,3.6+1.1,3.7,.09,2.5,a,[5,1]),s.quad([1.75,.06,3.6-.012],[.75,.06,3.6-.012],[.75,2.08,3.6-.012],[1.75,2.08,3.6-.012],[1,.56,.24],[1,.55]),c(-3,.8,3.6-.2,.8,1.7,.6,o),c(-3,1.68,3.6-.2,.92,.07,.72,a,[5,1]);for(let f of[-.2,.2])s.geom(new Te(.1,.12,.34,10),-3+f,1.86,3.6-.2,[.22,.09,.06]);let u=[[-4.4+.1,-1.75+.12],[-4.4+.1,(-1.75+3.6)/2],[-4.4+.1,3.6-.1],[4.4-.1,3.6-.1],[4.4-.1,(-1.75+3.6)/2],[4.4-.1,-1.75+.12]];for(let f of u)s.geom(new Te(.018,.022,2.75,8),f[0],1.375,f[1],[.08,.08,.09],[5,1]);let p=new R;for(let f=0;f<u.length-1;f++){let g=u[f],x=u[f+1],m=Math.hypot(g[0]-x[0],g[1]-x[1]),d=Math.round(m/.36),_=.1*m*.55,y=[];for(let v=0;v<=d;v++){let w=v/d;p.set(g[0]+(x[0]-g[0])*w,2.74-_*4*w*(1-w),g[1]+(x[1]-g[1])*w),y.push(p.clone()),v&&v<d&&t.push([p.x,p.y-.055,p.z,.26,1,.6,.24,1])}s.geom(new mi(new Jn(y),d*2,.006,5),0,0,0,[.02,.02,.022])}}function eg(s){let t=new Kt({glslVersion:ue,side:Ne,uniforms:{...Vt,uClock:{value:new pt(0,0)},uStage:{value:new R},uStage2:{value:new R}},vertexShader:"in vec3 aCol; in vec4 aE; out vec3 vP, vN, vC; out vec4 vE; void main(){ vP = position; vN = normal; vC = aCol; vE = aE; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`in vec3 vP, vN, vC; in vec4 vE; out vec4 o; uniform vec2 uClock; uniform vec3 uStage, uStage2; uniform float uFade, uTime; ${Oe} ${qi}
      float hs(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float nz(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + vec2(1, 1)), f.x), f.y); }
      float hand(vec2 p, float a, float l, float w){ vec2 d = vec2(sin(a), cos(a)); float t = clamp(dot(p, d), -.08, l); return smoothstep(w + .03, w, length(p - d * t)); }
      void main(){
        vec3 V = normalize(vP - cameraPosition), n = normalize(vN); if (dot(n, V) > 0.) n = -n; float dist = length(vP.xz); vec3 c; int k = int(vE.x + .5);
        if (k == 1) { c = vC * vE.w * (1. - .30 * abs(vE.y)) * (1. - .55 * smoothstep(.16, .06, abs(vE.y))) * (.80 + .20 * vE.z) * 1.15; }                                                  // a lit window
        else if (k == 2) {                                                                                          // the clocks of the Roter Turm show the hour of the set
          vec2 p = vE.yz; float r = length(p); if (r > 1.) discard; c = vC * (.62 - .25 * r); float a = atan(p.x, p.y), t = abs(fract(a / 6.28318 * 12. + .5) - .5);
          c *= 1. - .85 * smoothstep(.10, .06, t) * step(.76, r) * step(r, .94); c *= 1. - .9 * max(hand(p, uClock.x, .50, .055), hand(p, uClock.y, .78, .036)); c *= smoothstep(1., .96, r); }
        else if (k == 4) {                                                                                          // the square, in the colours of the show
          float q = exp(-pow(length(vP.xz - vec2(0., -44.)) / 38., 2.)); float t1 = uTime * .35, a = exp(-pow(length(vP.xz - vec2(sin(t1) * 13. - 9., -34. + cos(t1 * .8) * 9.)) / 11., 2.)), b = exp(-pow(length(vP.xz - vec2(sin(t1 * .9 + 2.) * 14. + 9., -46. + cos(t1 * 1.1 + 1.) * 11.)) / 13., 2.)), st = .7 + .6 * nz(vP.xz * 1.7); c = vC * .03 + (uStage * (q * (.070 + .030 * uPulse) + a * .20) + uStage2 * b * .20) * st + vec3(.030, .016, .007) * (exp(-pow(abs(abs(vP.x) - 52.) / 11., 2.)) * step(vP.z, 6.) * step(-120., vP.z) + .10) * exp(-dist / 300.); c = mix(c, vec3(.026, .014, .018), 1. - exp(-dist / 640.)); }
        else if (k == 3) {                                                                                          // the roof under your feet: felt, still wet from the afternoon
          vec2 p = vP.xz; float g = nz(p * 90.) * .5 + nz(p * 210.) * .5, w = smoothstep(.42, .60, nz(p * 1.15 + 3.) * .65 + nz(p * 3.1) * .35), sm = smoothstep(.010, .004, abs(fract(p.x + .5) - .5));
          vec3 a = vC * (.65 + .7 * g) * (1. - .45 * sm); vec3 nn = normalize(n + vec3(nz(p * 7.) - .5, 0., nz(p * 7. + 9.) - .5) * .05 * (1. - w)); float f = .035 + .965 * pow(1. - max(0., dot(-V, nn)), 5.);
          c = a * nightDiffuse(nn) * mix(1.5, .7, w) + nightEnv(reflect(V, nn), .06) * f * w * 1.6; c += vec3(.10, .055, .022) * a * 5. * exp(-pow(length(p - vec2(1.25, 3.2)), 2.) * .22); }
        else {
          float h = vP.y - (${yn.toFixed(1)});
          if (dist < 8.) {                                                                                          // what stands on your roof
            float pl = nz(vP.xy * 3.1 + vP.z * 2.7) * .5 + nz(vP.zy * 11. + vP.x * 9.) * .5; c = (vC * nightDiffuse(n) * 1.15 + vC * vec3(1., .60, .26) * .10 * (.4 + .6 * max(0., n.y))) * (.62 + .76 * pl);
            if (k == 5) { float f = .05 + .95 * pow(1. - max(0., dot(-V, n)), 5.), gr = .75 + .5 * nz(vP.xz * vec2(9., 46.)); float sm = smoothstep(.012, .004, abs(fract(vP.x * .5 + .5) - .5)); c = vC * .16 * nightDiffuse(n) * gr + nightEnv(reflect(V, n), .30) * (.10 + f * .5) * gr; c *= 1. - .7 * sm; }
          } else {                                                                                                  // the town: dark walls, warm light from the streets, colour from the square and from your fireworks
            float face = max(0., -dot(n, V)), sq = exp(-length(vP.xz - vec2(0., -44.)) / 58.), far = 1. - smoothstep(130., 460., dist) * .65;
            c = vC * (vec3(.030, .034, .070) * (.5 + .5 * n.y) + vec3(.016, .012, .022));
            c += vC * vec3(1., .56, .24) * (.36 * exp(-h / 5.5) + .055 * exp(-h / 26.)) * (.35 + .65 * face) * far;
            c += vC * uStage * (.50 + .5 * uPulse) * sq * exp(-h / 17.) * (.3 + .7 * face);
            if (k == 6) { float up = exp(-pow((h - 9.) / 34., 2.)) * .80 + .26 * exp(-h / 90.); c += vC * vec3(1., .60, .29) * up * (.30 + .70 * face) * (.72 + .28 * n.x); }   // the towers stand in floodlight
            if (dist < 260.) {                                                                                      // plaster and rows of tiles, fading out before they could shimmer
              float fd = 1. - smoothstep(90., 260., dist), u = dot(vP.xz, normalize(vec2(-n.z, n.x) + 1e-4));
              if (n.y > .2 && n.y < .97) { float w = fwidth(vP.y) * 2.4, l = fract(vP.y * 1.9); c *= mix(1., (.70 + .5 * l) * (.82 + .36 * hs(vec2(floor(vP.y * 1.9), floor(u * 1.4)))), fd * (1. - smoothstep(.25, .8, w))); }
              else { float a = nz(vec2(u * .55, vP.y * .40)), b = nz(vec2(u * 2.3, vP.y * 1.7)); c *= mix(1., .62 + .52 * a + .26 * b, fd); c *= 1. - .13 * fd * smoothstep(.10, .0, abs(fract((h - 1.1) / 3.3) - .5) * 3.3 - .06) * step(h, 21.) * step(float(k), .5); }
            }
            for (int i = 0; i < 3; i++) c += vC * uFCol[i] * (.10 + .75 * max(0., dot(n, normalize(uFDir[i] + vec3(0., .1, 0.) - V * .55)))) * .75;
            vec3 fog = mix(vec3(.0125, .0085, .026), vec3(.030, .016, .020), exp(-max(0., h) / 36.)); c = mix(c, fog, 1. - exp(-dist / 640.));
          }
        }
        o = vec4(grade(c) * uFade, 1.);
      }`}),e=new Yt(s.build(),t);return e.frustumCulled=!1,e.matrixAutoUpdate=!1,e.renderOrder=0,e}function ng(s){let n=Qe(1024,1024),i=n.getContext("2d"),r=wa(77),o=164;for(let x=0;x<4;x++)for(let m=0;m<4;m++){i.save(),i.beginPath(),i.rect(m*256,x*256,256,256),i.clip(),i.translate(m*256+256/2,x*256+256-2),i.lineCap="round",i.lineJoin="round";let d=o,_=-d+13,y=[20,17.5,21.5,18.5][x],v=_+27,w=[-66,-48,-70,-30][x],E=[16.5,19,17.5,21][x],A=[9.5,8.5,10,9][x],P=(M,b,I,O)=>{i.save(),i.translate(M,b),i.fillStyle=i.strokeStyle=I,i.lineWidth=11,i.beginPath(),i.moveTo(-7,-62),i.lineTo(-8.5,-5),i.moveTo(7,-62),i.lineTo(9.5,-5),i.stroke(),i.lineWidth=7,i.beginPath(),i.moveTo(-9,-2),i.lineTo(-13,-2),i.moveTo(10,-2),i.lineTo(14,-2),i.stroke(),i.beginPath(),i.moveTo(-y+6,v-4),i.quadraticCurveTo(0,v-11,y-6,v-4),i.quadraticCurveTo(y+1,v-1,y,v+9),i.lineTo(13.5,v+38),i.lineTo(E,w),i.quadraticCurveTo(0,w+5,-E,w),i.lineTo(-13.5,v+38),i.lineTo(-y,v+9),i.quadraticCurveTo(-y-1,v-1,-y+6,v-4),i.fill(),i.fillRect(-4.6,_+7,9.2,13),i.beginPath(),i.ellipse(0,_,9.6,12,0,0,7),i.fill(),x===0&&(i.beginPath(),i.moveTo(-10.6,_-2),i.quadraticCurveTo(-10.5,_-15,0,_-15.5),i.quadraticCurveTo(10.5,_-15,10.6,_-2),i.closePath(),i.fill(),i.beginPath(),i.arc(0,_-17,4.6,0,7),i.fill()),x===1&&(i.beginPath(),i.moveTo(-10.5,_-4),i.quadraticCurveTo(-16,_+17,-11,_+27),i.lineTo(11,_+27),i.quadraticCurveTo(16,_+17,10.5,_-4),i.arc(0,_-3,11,0,3.1416,!0),i.fill()),x===2&&(i.beginPath(),i.ellipse(0,_+14,11.5,6,0,0,7),i.fill()),x===3&&(i.beginPath(),i.arc(0,_-13,5.8,0,7),i.fill(),i.beginPath(),i.ellipse(0,_-3,10.8,11.5,0,0,7),i.fill());let z=($,nt)=>{i.lineWidth=A,i.beginPath(),i.moveTo($*(y-4),v+5),i.lineTo($*nt[0],nt[1]),i.lineTo($*nt[2],nt[3]),i.stroke(),i.beginPath(),i.arc($*nt[2],nt[3],A*.56,0,7),i.fill()},k=[y+4,v+30,y-1,v+55],X=[y+7,v+27,7,v+24],W=[y+9,v-12,y+6+x,v-47],j=[y+11,v-8,y-3,v-44],F=[y+8,v+10,y-3,v-22];m===0&&(z(1,x%2?X:k),z(-1,k)),m===1&&(z(1,W),z(-1,x%2?X:k)),m===2&&(z(1,W),z(-1,j)),m===3&&(z(1,F),z(-1,k)),O&&(i.fillStyle="rgb(20,255,0)",i.globalAlpha=.9,i.beginPath(),i.ellipse(0,_+2,6.2,8.2,0,0,7),i.fill(),i.globalAlpha=.35,i.beginPath(),i.moveTo(-6,v+2),i.lineTo(6,v+2),i.lineTo(3,w),i.lineTo(-3,w),i.fill(),i.globalAlpha=1),i.restore()};P(0,-2.2,"rgb(255,70,0)"),P(-.9,.4,"rgb(90,45,0)"),P(0,.9,"rgb(8,26,0)",!0),m===3&&(i.fillStyle="rgb(40,40,255)",i.fillRect(y-10,v-42,13,21)),i.restore()}let a=new Un(n);a.anisotropy=4;let l=2100,c=new Float32Array(l*4),h=new Float32Array(l*4),u=[];for(;u.length<l;){let x=-15.5-Math.pow(r(),.95)*74,m=(r()+r()-1)*(14+-x*.56);Math.abs(m)>47||u.push([m,x])}u.sort((x,m)=>x[1]-m[1]);for(let x=0;x<l;x++){let m=u[x];c[x*4]=m[0],c[x*4+1]=yn,c[x*4+2]=m[1],c[x*4+3]=te((Math.hypot(m[0]/1.05,(m[1]+24)/1.25)-3)/44,0,1)*.82+r()*.18;for(let d=0;d<4;d++)h[x*4+d]=r()}let p=new Fn;p.setAttribute("position",new ye(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),p.setIndex([0,1,2,0,2,3]),p.setAttribute("iA",new Li(c,4)),p.setAttribute("iB",new Li(h,4)),p.instanceCount=l;let f=new Kt({glslVersion:ue,transparent:!0,depthWrite:!1,uniforms:{uMap:{value:a},uBeat:Vt.uBeat,uPulse:Vt.uPulse,uFCol:Vt.uFCol,uFade:Vt.uFade,uFull:{value:.5},uHands:{value:0},uPhones:{value:0},uStage:{value:new R},uCalm:{value:s?1:0}},vertexShader:`in vec4 iA, iB; uniform float uBeat, uFull, uHands, uPhones, uCalm; out vec2 vU; out float vD, vR, vY; void main(){
      float on = step(iA.w, uFull * 1.04 + .02); vec3 p = iA.xyz; float h = 1.60 + .32 * fract(iB.x * 7.3), f = fract(uBeat + iB.y * .12), j = (1. - uCalm) * (1. - f) * f * 4.; 
      float pose = iB.z < uPhones ? 3. : (iB.w < uHands ? (iB.z < .55 ? 2. : 1.) : 0.), e = 1. + uHands * 1.6;
      p.y += j * .11 * e * (.4 + iB.w); vec2 q = position.xy; vec3 t = normalize(vec3(-p.z, 0., p.x)); float w = h * 1.56 * .5; 
      vec3 P = p + t * q.x * w * (iB.y < .5 ? -1. : 1.) + vec3(0., q.y * h * 1.56, 0.); vU = vec2((pose + q.x * .5 + .5) / 4., (q.y + floor(iB.x * 3.999)) / 4.); vD = -p.z; vR = iB.y; vY = q.y;
      gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.); if (on < .5) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`in vec2 vU; in float vD, vR, vY; out vec4 o; uniform sampler2D uMap; uniform vec3 uStage, uFCol[3]; uniform float uPulse, uFade; ${Oe} void main(){ vec4 t = texture(uMap, vU, -.6); if (t.a < .04) discard; vec3 k = t.rgb / max(t.a, .01);
      vec3 fl = uFCol[0] + uFCol[1] + uFCol[2]; float near = exp(-vD / 34.); vec3 cloth = mix(vec3(.5, .55, .9), vec3(1., .62, .5), fract(vR * 5.7)) * (.4 + .6 * fract(vR * 13.1));
      vec3 c = vec3(.0030, .0026, .0060) + (uStage * (.30 + .70 * uPulse) + vec3(.024, .015, .011) + fl * .30) * k.r * (.45 + .85 * vR) * (.10 + .90 * smoothstep(.18, .62, vY)); c += (uStage * .16 + vec3(.040, .024, .015) + fl * .12) * k.g * cloth * .55;
      c = mix(c, vec3(.75, .85, 1.) * 1.5, k.b * step(.5, k.b)); vec3 haze = uStage * (.085 + .030 * uPulse) + vec3(.020, .011, .018); c = mix(c, haze, (1. - exp(-vD / 95.)) * .85); o = vec4(grade(c) * uFade, t.a); }`}),g=new Yt(p,f);return g.frustumCulled=!1,g.renderOrder=1,g.matrixAutoUpdate=!1,g}function ig(s){let e=new Float32Array(40),n=[[-58,-70],[-46,-118],[-30,-100],[-12,-142],[14,-140],[31,-104],[48,-122],[59,-66],[-60,-22],[61,-20]];for(let a=0;a<10;a++)e[a*4]=n[a][0],e[a*4+1]=yn+15,e[a*4+2]=n[a][1],e[a*4+3]=a;let i=new Fn;i.setAttribute("position",new ye(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("iA",new Li(e,4)),i.instanceCount=10;let r=new Kt({glslVersion:ue,transparent:!0,depthWrite:!1,side:Ne,blending:Kn,premultipliedAlpha:!0,uniforms:{uBeat:Vt.uBeat,uPulse:Vt.uPulse,uTime:Vt.uTime,uFade:Vt.uFade,uMeet:{value:0},uTo:{value:s.clone()},uGain:{value:0},uC:{value:[new R(...le),new R(...ti),new R(...De)]}},vertexShader:`in vec4 iA; uniform float uBeat, uMeet, uTime; uniform vec3 uTo; uniform vec3 uC[3]; out vec2 vU; out vec3 vC; void main(){ float k = iA.w, s = iA.x < 0. ? 1. : -1., ph = uBeat * .3927 * .5 + k * 1.7;
      vec3 d = normalize(vec3(s * (.12 + .34 * sin(ph)), 1., -.15 + .30 * cos(ph * .73 + k))); vec3 m = normalize(uTo - iA.xyz); d = normalize(mix(d, m, uMeet)); float L = mix(210., distance(uTo, iA.xyz), uMeet);
      vec3 P = iA.xyz + d * L * position.y, v = normalize(P - cameraPosition), x = normalize(cross(d, v)); P += x * position.x * mix(.5, mix(8.5, 2.5, uMeet), position.y); vU = position.xy; vC = uC[int(mod(k, 3.))]; gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.); }`,fragmentShader:`in vec2 vU; in vec3 vC; out vec4 o; uniform float uGain, uPulse, uTime, uFade; ${Oe} void main(){ float x = vU.x, c = exp(-x * x * 5.5) * smoothstep(1., .8, abs(x)), y = vU.y; float a = c * pow(1. - y, 1.6) * smoothstep(0., .015, y) * (.85 + .15 * sin(y * 37. - uTime * .9 + x * 2.)); o = vec4(toSRGB(vC) * a * uGain * (.80 + .20 * uPulse) * uFade + (ign(gl_FragCoord.xy) - .5) / 255., 0.); }`}),o=new Yt(i,r);return o.frustumCulled=!1,o.renderOrder=3,o.matrixAutoUpdate=!1,o}function nc(s,t,e){let r=Qe(512,1024),o=r.getContext("2d");o.imageSmoothingQuality="high";let a=700,l=a*123/240;s&&s.naturalWidth&&o.drawImage(s,(512-l)/2,(1024-a)/2,l,a);let c=new Un(r);c.minFilter=$e,c.anisotropy=2;let h=new Kt({glslVersion:ue,transparent:!0,depthWrite:!1,depthTest:!0,blending:Kn,premultipliedAlpha:!0,uniforms:{uMap:{value:c},uOn:{value:0},uGold:{value:0},uPulse:Vt.uPulse,uDim:{value:1},uFade:Vt.uFade},vertexShader:"out vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`in vec2 vU; out vec4 o; uniform sampler2D uMap; uniform float uOn, uGold, uPulse, uDim, uFade; ${Oe} void main(){ float s = smoothstep(.34, .66, texture(uMap, vU, -.5).a), a = texture(uMap, vU, 4.).a, b = texture(uMap, vU, 5.6).a, e = smoothstep(0., .14, vU.x) * smoothstep(1., .86, vU.x) * smoothstep(0., .10, vU.y) * smoothstep(1., .90, vU.y);
      vec3 p = mix(vec3(.894, 0., .486), vec3(1., .78, .36), uGold); vec3 c = mix(p, vec3(1.), .86) * s + p * (a * .55 + b * .55 * e) * (.85 + .25 * uPulse); o = vec4(c * uOn * uDim * uFade + (ign(gl_FragCoord.xy) - .5) / 255. * e, 0.); }`}),u=new Yt(new Ge(.5,1),h),p=118*(e||1)*1024/700;return u.scale.set(p,p,1),u.position.copy(t),u.lookAt(0,1.6,0),u.updateMatrix(),u.matrixAutoUpdate=!1,u.renderOrder=2,u.frustumCulled=!1,u}var Aa=class{constructor(t){this.group=new Ve;let e=Ca(hu.az,hu.el,420);e.y+=1.6,this.logoAt=e;let n=Q0(),i=[];tg(n,i);for(let r of n.lamps)i.push([r[0],r[1],r[2],r[3],r[4],r[5],r[6],0]);this.dome=J0(),this.lights=K0(i),this.city=eg(n),this.crowd=ng(t.reduce),this.beams=ig(e.clone()),this.logo=nc(t.logo,e),this.group.add(this.dome,this.lights,this.city,this.crowd,this.beams,this.logo),this.reduce=t.reduce,this.stage2=this.city.material.uniforms.uStage2.value,this.stage=this.city.material.uniforms.uStage.value,this.crowd.material.uniforms.uStage.value=this.stage,this.meet=0,this.meetTo=0,this.meetEnd=-1,this.on=0,this.gold=0,this.lit=!1,this.hands=0,this.handsTo=-1,this.full=.5,this.gain=0,this.dim=1,this.tris=n.i.length/3}beamsMeet(t,e){this.meetTo=1,this.meetEnd=t+e}raise(t){this.handsTo=Math.max(this.handsTo,t)}update(t,e,n,i,r,o,a,l,c,h){let u=1-Math.exp(-e*3),p=Math.floor(Math.max(0,n)/4),f=this.stage,g=p%3,x=g===0?le:g===1?ti:De,m=.3+.26*i;f.x+=(x[0]*m-f.x)*u,f.y+=(x[1]*m-f.y)*u,f.z+=(x[2]*m-f.z)*u;let d=this.stage2,_=g===0?ti:g===1?De:le;d.x+=(_[0]*m-d.x)*u,d.y+=(_[1]*m-d.y)*u,d.z+=(_[2]*m-d.z)*u,this.meetEnd>0&&t>this.meetEnd&&(this.meetTo=0,this.meetEnd=-1),this.meet+=(this.meetTo-this.meet)*(1-Math.exp(-e*(this.meetTo?3.4:1.6))),this.meet>.93&&this.meetTo&&(this.lit||(this.lit=!0),this.gold=1),this.gold*=Math.exp(-e*.8),this.on+=((this.lit?1:0)-this.on)*(1-Math.exp(-e*2.2)),this.dim+=((l||a===2?0:a?.2:1)-this.dim)*(1-Math.exp(-e*4));let y=this.logo.material.uniforms;y.uOn.value=this.on*.95*(this.gone?0:1),y.uGold.value=te(Math.max(this.gold,this.gold2||0),0,1),y.uDim.value=this.dim,this.logo.visible=this.on>.01&&!this.gone,this.gain+=((o?.21+.07*i:.13)*(l?.35:1)-this.gain)*u;let v=this.beams.material.uniforms;v.uMeet.value=sg(this.meet),v.uGain.value=this.gain;let w=this.crowd.material.uniforms,E=o&&Math.floor(n)%4===0?.16:0;this.full+=(r/100-this.full)*u,w.uFull.value=this.full,this.hands+=((t<this.handsTo||h?.85:.1+E+(r>66?.16:0))-this.hands)*(1-Math.exp(-e*7)),w.uHands.value=this.hands,w.uPhones.value+=((l?.55:.035)-w.uPhones.value)*u,this.dome.material.uniforms.uHour.value=n>-4&&Math.floor(n)%4===0?1:0;let A=this.city.material.uniforms.uClock.value;A.x=c*.5235988,A.y=c*6.2831853}px(t){this.lights.material.uniforms.uPx.value=t}dispose(){this.group.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=t.material.uniforms;e&&e.uMap&&e.uMap.value.dispose(),t.material.dispose()}})}},sg=s=>s*s*(3-2*s);var Ra=class{constructor(t){this.k=t.k,this.logo=t.logo,this.at=t.at.clone(),this.home=t.logo.position.clone(),this.s0=t.logo.scale.x,this.state="",this.t0=0,this.group=new Ve,this.group.visible=!1,this.beam=0,this.lift=0,this.wob=0,this.hits=0,this.from=1,this.lost=!1,this.gold=0,this.R=29*t.k;let e=new Wi,n=i=>i.map(r=>new pt(r[0],r[1]));e.add(new Ce(n([[0,-.17],[.3,-.18],[.72,-.115],[.97,-.02],[1,.01],[.96,.035],[.7,.125],[.4,.19],[0,.2]]),56),{col:[.5,.5,.55],rough:.22,metal:1}),e.add(new Ce(n([[.405,.17],[.4,.24],[.33,.36],[.2,.445],[0,.47]]),36),{col:[.1,.55,.38],rough:.08,glow:.35}),e.add(new Ce(n([[.3,-.185],[.27,-.2],[0,-.2]]).reverse(),32),{col:[.55,1,.85],glow:1});for(let i=0;i<14;i++){let r=i/14*6.28318;e.add(new xn(.036,10,8),{x:Math.cos(r)*.86,y:-.075,z:Math.sin(r)*.86,col:i%2?le:[1,.55,.75],glow:i%2?1.3:.35})}this.ship=new Yt(e.build(),t.mat),this.ship.frustumCulled=!1,this.ship.scale.setScalar(this.R),this.group.add(this.ship),this.bm=new Kt({glslVersion:ue,transparent:!0,depthWrite:!1,side:Ne,blending:Kn,premultipliedAlpha:!0,uniforms:{uA:{value:0},uW:{value:new pt(.35,1)},uTime:Vt.uTime,uFade:Vt.uFade},vertexShader:"out vec2 vU; uniform vec2 uW; void main(){ vU = uv; vec3 p = position; p.x *= mix(uW.y, uW.x, uv.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",fragmentShader:`in vec2 vU; out vec4 o; uniform float uA, uTime, uFade; ${Oe} void main(){ float x = vU.x * 2. - 1., e = exp(-x * x * 3.2) * smoothstep(1., .75, abs(x)); float r = .82 + .18 * sin(vU.y * 46. - uTime * 5.); vec3 c = mix(vec3(.89, .10, .55), vec3(.66, 1., .90), smoothstep(0., .55, vU.y)); o = vec4(c * e * r * uA * (.35 + .4 * vU.y) * smoothstep(0., .06, vU.y) * uFade + (ign(gl_FragCoord.xy) - .5) / 255., 0.); }`}),this.bo=new Yt(new Ge(1,1),this.bm),this.bo.frustumCulled=!1,this.bo.renderOrder=4,this.group.add(this.bo),this.hover=new R,this.v=new R,this.sky=new R}get busy(){return this.state==="beam"||this.state==="fly"}reset(){this.state="",this.group.visible=!1,this.lost=!1,this.lift=0,this.beam=0,this.gold=0,this.put()}put(){let t=this.logo,e=kn(this.lift),n=this.s0*(1-.8*e);t.position.copy(this.home).lerp(this.hover,e*.94),t.scale.set(n,n,1),t.updateMatrix(),t.matrixWorldNeedsUpdate=!0}hit(){this.wob=1}update(t,e,n,i,r,o){let a=n?n.state:"";if(a!==this.state&&(a==="fly"&&(this.from=Math.random()<.5?-1:1,this.lost=!1,this.lift=0),a==="saved"&&(this.gold=1,this.p0=this.ship.position.x),a==="stolen"&&(this.lost=!0),this.state=a,this.t0=e,this.group.visible=!!a,this.kick=0),this.gold*=Math.exp(-t*.9),!a){this.lift>.001&&!this.lost&&(this.lift+=(0-this.lift)*un(t,5),this.put());return}let l=e-this.t0,c=this.R,h=this.hover.copy(this.home);h.y+=118*this.k;let u=this.ship.position;this.wob*=Math.exp(-t*4);let p=this.lift,f=0;if(a==="fly"){let d=kn(l/Math.max(.6,4*i));u.set(h.x+this.from*330*this.k*(1-d),h.y+60*this.k*(1-d)-Math.sin(d*3.14)*26*this.k,h.z+70*this.k*(1-d)),this.ship.rotation.z=-this.from*.34*Math.sin(d*3.14)}else if(a==="beam"){u.copy(h),u.y+=Math.sin(e*1.7)*2.2*this.k,this.ship.rotation.z=Math.sin(e*17)*.16*this.wob,f=1;let d=te(l/(12*i),0,1);p=te(d*1.15-n.hits/n.need*.35,0,1)}else if(a==="saved"){let d=Math.max(0,l-.25);u.set(h.x-this.from*520*this.k*d*d*.55,h.y+150*this.k*d*d*.4,h.z),this.ship.rotation.z=this.from*.55*kn(l/.5),p=0,l>2.6&&(this.group.visible=!1)}else if(a==="stolen"){let d=Math.max(0,l-.5);p=1,f=l<.5?1:0,u.set(h.x-this.from*160*this.k*d*d,h.y+330*this.k*d*d*.7,h.z),this.ship.rotation.z=this.from*.3*kn(d),l>2.4&&(this.group.visible=!1)}this.ship.rotation.y=e*1.3,this.lift+=(p-this.lift)*un(t,a==="saved"?4:5),this.beam+=(f-this.beam)*un(t,5),this.put();let g=u.y-c*.19,x=this.home.y-34*this.k,m=this.bo;m.visible=this.beam>.01,m.visible&&(m.position.set(u.x,(g+x)/2,u.z),m.scale.set(78*this.k,g-x,1),m.rotation.y=Math.atan2(r.x-u.x,r.z-u.z),this.bm.uniforms.uA.value=this.beam*.95)}dispose(){this.ship.geometry.dispose(),this.bo.geometry.dispose(),this.bm.dispose()}};var vr=new R;function Mn(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;vr.copy(t),vr[n]=0,vr.normalize();let c=.5*o/(o+a),h=1-vr.angleTo(s)/l;return Math.sign(vr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Xe=class s extends Ae{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new R,c=new R,h=new R(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new R,m=.5/o;for(let d=0,_=0;d<u.length;d+=3,_+=2)switch(l.fromArray(u,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[d+0]=h.x*Math.sign(l.x)+c.x*r,u[d+1]=h.y*Math.sign(l.y)+c.y*r,u[d+2]=h.z*Math.sign(l.z)+c.z*r,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/g)){case 0:x.set(1,0,0),f[_+0]=Mn(x,c,"z","y",r,n),f[_+1]=1-Mn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[_+0]=1-Mn(x,c,"z","y",r,n),f[_+1]=1-Mn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[_+0]=1-Mn(x,c,"x","z",r,t),f[_+1]=Mn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[_+0]=1-Mn(x,c,"x","z",r,t),f[_+1]=1-Mn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[_+0]=1-Mn(x,c,"x","y",r,t),f[_+1]=1-Mn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[_+0]=Mn(x,c,"x","y",r,t),f[_+1]=1-Mn(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var ht={HX:.56,HZ:.225,TILT:6*Math.PI/180,PX:.305,PZ:-.012,REC:.15,DROP:{x:0,z:.082,r:.058},CUE:{x:-.106,z:.172,r:.0175},PAUSE:{x:.106,z:.172,r:.0175},FX:.513,FL:.098,XF:{z:-.052,w:.075},BAR:{y:-.092,z:.262,w:.17}},Ct={CAP:1,DROP:3,CUE:4,XF:5,ARM:6,LED:8,MARK:12,RING:14,EDGE:15,PAUSE:16,LIVE:17,BOW:19,BAR:21,LOCK:22},Pa=24,Cs=2560,_r=1440,Zi=Cs/(2*ht.HX),fu=Math.ceil(2*ht.HZ*Zi)+6,ic=.222,ei={x:.168,z:-.176};function rg(s,t,e){let n=Qe(Cs,_r),i=n.getContext("2d"),r=f=>(f+ht.HX)*Zi,o=f=>(f+ht.HZ)*Zi;i.textAlign="center",i.textBaseline="middle";let a=f=>"rgba(255,255,255,"+f+")",l=(f,g)=>{i.font=(g||500)+" "+f+"px "+Me},c=(f,g,x,m)=>{"letterSpacing"in i?(i.letterSpacing=m+"px",i.fillText(f,g+m/2,x),i.letterSpacing="0px"):i.fillText(f,g,x)};for(let f of[-1,1]){let g=r(f*ht.FX),x=r(f*ht.PX);i.fillStyle=a(.62),l(19),c("TEMPO",g,o(-ht.FL)-58,2),l(34,600),i.fillText("−",g,o(-ht.FL)-28),i.fillText("+",g,o(ht.FL)+30);for(let m=-8;m<=8;m++){let d=o(m/8*ht.FL),_=m===0?30:m%4===0?24:13;i.fillStyle=a(m===0?.95:m%4===0?.6:.32);for(let y of[-1,1])i.fillRect(g+y*(m===0?44:47)-_/2,d-(m===0?2:1),_,m===0?4:2)}i.fillStyle=a(.5),l(20,600),c(f<0?"DECK A":"DECK B",x+f*-258,o(.192),4),i.strokeStyle=a(.16),i.lineWidth=2,i.beginPath(),i.arc(x,o(ht.PZ),.1655*Zi,0,7),i.stroke(),i.strokeStyle=a(.13),i.beginPath(),i.moveTo(r(f*.1465),o(-.2)),i.lineTo(r(f*.1465),o(.2)),i.stroke()}i.fillStyle=a(.42),l(17),c("A",r(-.093),o(ht.XF.z),0),c("B",r(.093),o(ht.XF.z),0);for(let f=0;f<=10;f++)i.fillStyle=a(f%5?.22:.45),i.fillRect(r(-ht.XF.w+f*ht.XF.w/5)-1,o(ht.XF.z)-38,2,f%5?10:16);if(i.fillStyle=a(.55),l(17),c("CUE",r(ht.CUE.x),o(ht.CUE.z)-60,2),c("PAUSE",r(ht.PAUSE.x),o(ht.PAUSE.z)-60,2),t&&t.naturalWidth){i.globalAlpha=.92,i.imageSmoothingQuality="high";let f=.105*Zi;i.drawImage(t,r(0)-f*.5125/2,o(-.208),f*.5125,f),i.globalAlpha=1}let h=fu+6,u=180;i.fillStyle="#fff",i.font="800 176px "+zn,i.fillText(e("drop"),200,h+u+14,310),i.strokeStyle="#fff",i.fillStyle="#fff",i.lineWidth=12,i.lineCap="round";{let g=h+120;i.beginPath(),i.arc(560,g+8,44,Math.PI*1.02,Math.PI*1.98),i.stroke(),tn(i,502,g+6,24,44,9),i.fill(),tn(i,594,g+6,24,44,9),i.fill()}{let g=h+120;tn(i,766,g-38,22,76,6),i.fill(),tn(i,812,g-38,22,76,6),i.fill()}let p=new Un(n);return p.flipY=!1,p.minFilter=$e,p.anisotropy=8,p}function og(s,t,e,n,i){if(s==="panel")return[(t+ht.HX)*Zi/Cs,(e+ht.HZ)*Zi/_r];let r=fu+6;return s==="drop"?[(200+n/ht.DROP.r*178)/Cs,(r+180+i/ht.DROP.r*178)/_r]:s==="cue"?[(560+n/.0175*100)/Cs,(r+120+i/.0175*100)/_r]:[(800+n/.0175*100)/Cs,(r+120+i/.0175*100)/_r]}var yi=s=>s.map(t=>new pt(t[0],t[1]));function ag(s){let t=new Wi;t.sheet=og;let e=[.0105,.0105,.0135],n=[.018,.018,.023],i=[.6,.6,.63],r=[.006,.006,.008];t.add(new Xe(2*ht.HX,.066,2*ht.HZ,5,.012),{y:-.033,col:e,rough:.36,metal:.45,print:"panel"}),t.add(new Xe(.287,.01,.43,3,.004),{y:-.0035,col:n,rough:.3,metal:.6,print:"panel"}),t.add(new Xe(1.085,.0035,.004,2,.0015),{y:-.05,z:.2245,col:se,glow:1,part:Ct.EDGE});for(let h of[-1,1])for(let u of[-.2,.2])t.add(new Te(.0042,.0042,.0016,14),{x:h*.546,y:4e-4,z:u*1.04,col:i,rough:.3,metal:1});for(let h=0;h<2;h++){let u=h?1:-1,p=u*ht.PX,f=ht.PZ;t.add(new Ce(yi([[.1605,0],[.1605,.003],[.1585,.0045],[.1585,.0115],[.1565,.0135],[.151,.0135],[.149,.012],[0,.012]]),96),{x:p,z:f,col:i,rough:.24,metal:1});for(let _=0;_<60;_++){let y=_/60*6.28318;t.add(new Ae(.0052,.0026,8e-4),{x:p+Math.sin(y)*.1587,y:.0082,z:f+Math.cos(y)*.1587,ry:y,col:[.02,.02,.024],rough:.5})}t.add(new Ce(yi([[.1628,6e-4],[.1652,6e-4],[.1652,.0014],[.1628,.0014]]),96),{x:p,z:f,col:se,glow:1,part:Ct.LIVE+h}),t.add(new Te(.0034,.0034,.012,12),{x:p,z:f,y:.021,col:i,rough:.15,metal:1});let g=u*ht.FX;t.add(new Xe(.0085,.0014,2*ht.FL+.012,2,6e-4),{x:g,y:2e-4,col:r,rough:.8}),t.add(new Xe(.034,.013,.021,4,.0035),{x:g,y:.0125,col:[.62,.62,.66],rough:.26,metal:.85,part:Ct.CAP+h}),t.add(new Ae(.0342,6e-4,.0026),{x:g,y:.0193,col:se,glow:1,part:Ct.CAP+h}),t.add(new Ae(.0344,.01,.0026),{x:g,y:.0142,col:se,glow:1,part:Ct.CAP+h});for(let _ of[-.0062,.0062])t.add(new Ae(.03,9e-4,.001),{x:g,y:.0193,z:_,col:[.1,.1,.11],rough:.6,part:Ct.CAP+h});t.add(new Ae(.0045,.01,.006),{x:g,y:.003,col:r,part:Ct.CAP+h});for(let _ of[-1,1])t.add(new Te(.0045,.0045,.0012,3),{x:g+_*.0265,y:.0012,ry:_>0?-Math.PI/6*3:Math.PI/6*3,col:se,glow:1,part:Ct.MARK+h});t.add(new Te(.0036,.0036,.0016,16),{x:g-u*.024,y:8e-4,z:-ht.FL-.0255,col:se,glow:1,part:Ct.LOCK+h});let x={x:u<0?-ei.x:ei.x,z:ei.z},m={x:x.x,z:x.z,part:Ct.ARM+h};t.add(new Ce(yi([[.0235,0],[.0235,.006],[.021,.008],[.0125,.01],[.0125,.024],[.01,.0262],[0,.0262]]),32),{x:x.x,z:x.z,col:i,rough:.22,metal:1});let d=u<0?1:-1;t.add(new mi(new Jn([[-.036,.0335,0],[.03,.0335,0],[.085,.0333,d*.004],[.14,.0325,d*-.007],[.185,.0285,d*-.004],[.204,.0262,0]].map(_=>new R(..._))),28,.003,10),{...m,col:[.74,.74,.78],rough:.16,metal:1}),t.add(new Te(.0112,.0112,.024,24),{...m,y:.0335,rz:Math.PI/2,x:x.x,col:[.1,.1,.115],rough:.3,metal:.9}),t.add(new Te(.0078,.0078,.02,20),{...m,y:.0335,col:i,rough:.2,metal:1}),t.add(new Xe(.03,.0052,.015,2,.002),{...m,x:x.x,y:.0252,col:r,rough:.3,part:Ct.ARM+h,order:"XYZ"})}let o=t.p,a=t.m,l=t.c;for(let h=0;h<a.length/4;h++){let u=a[h*4];if(u!==Ct.ARM&&u!==Ct.ARM+1)continue;let p=o[h*3+1],f=l[h*3];Math.abs(f-r[0])<1e-6?o[h*3]+=.214:Math.abs(f-.1)<1e-6&&p>.02&&(o[h*3]-=.034)}t.add(new Xe(2*ht.XF.w+.012,.0016,.007,2,6e-4),{y:.0016,z:ht.XF.z,col:r,rough:.8}),t.add(new Xe(.0165,.0115,.026,4,.003),{y:.0085,z:ht.XF.z,col:[.05,.05,.055],rough:.3,metal:.7,part:Ct.XF}),t.add(new Ae(.0018,.0118,.0262),{y:.0085,z:ht.XF.z,col:[.9,.9,.9],rough:.4,part:Ct.XF});for(let h=0;h<4;h++)t.add(new Xe(.02,.0026,.0062,3,.0012),{x:(h-1.5)*.03,y:.0026,z:-.008,col:se,glow:1,part:Ct.LED+h});let c=ht.DROP;t.add(new Ce(yi([[.059,0],[.0705,0],[.0705,.0045],[.0688,.0075],[.0605,.0082],[.059,.0065]]),72),{x:c.x,z:c.z,y:.001,col:i,rough:.2,metal:1}),t.add(new Ce(yi([[.0562,.005],[.0592,.005],[.0592,.0072],[.0562,.0072]]),72),{x:c.x,z:c.z,y:.001,col:se,glow:1,part:Ct.RING}),t.add(new Ce(yi([[.0555,-.008],[.0555,.0165],[.0545,.0192],[.052,.0208],[.042,.0222],[.026,.023],[0,.0233]]),72),{x:c.x,z:c.z,col:[.78,0,.2],rough:.2,metal:0,glow:.55,part:Ct.DROP,print:"drop"});for(let[h,u,p]of[[ht.CUE,Ct.CUE,"cue"],[ht.PAUSE,Ct.PAUSE,"pause"]])t.add(new Ce(yi([[.0178,0],[.0218,0],[.0218,.003],[.0208,.0046],[.0178,.0046]]),40),{x:h.x,z:h.z,y:.001,col:i,rough:.22,metal:1}),t.add(new Ce(yi([[.0172,-.004],[.0172,.0072],[.016,.0086],[.01,.0092],[0,.0094]]),40),{x:h.x,z:h.z,col:[.045,.045,.052],rough:.34,metal:.2,glow:.12,part:u,print:p});for(let h of[-1,1])t.add(new Te(.0055,.0055,.15,14),{x:h*.235,y:.05,z:-.246,rx:-.42,col:i,rough:.25,metal:1});{let m=[],d=[],_=[],y=(E,A,P)=>{let M=.86+(A*.066+0)*Math.sin(.62)+P*Math.cos(.62);return[Math.sin(E)*M,.15+A*.066*Math.cos(.62)-P*Math.sin(.62),.598-Math.cos(E)*M]},v=[[-1.1,.0016],[-1.13,.01],[-.9,.016],[.9,.016],[1.13,.01],[1.1,.0016]];for(let E=0;E<=40;E++){let A=(E/40*2-1)*.44*1.012;for(let P=0;P<v.length;P++){let M=y(A,v[P][0],v[P][1]);m.push(M[0],M[1],M[2]),d.push(0,0,1)}}for(let E=0;E<40;E++)for(let A=0;A<v.length;A++){let P=E*v.length+A,M=E*v.length+(A+1)%v.length,b=P+v.length,I=M+v.length;_.push(P,M,b,M,I,b)}let w=new ie;w.setAttribute("position",new Rt(m,3)),w.setAttribute("normal",new Rt(d,3)),w.setIndex(_),w.computeVertexNormals(),t.add(w,{col:[.012,.012,.016],rough:.3,metal:.6}),t.face={R:.86,w:.44,t:.62,H:.066,y0:.15,at:y}}return s?t.add(new Xe(2*ht.BAR.w,.012,.012,4,.006),{y:ht.BAR.y,z:ht.BAR.z,col:se,glow:1,part:Ct.BAR}):t.add(new Xe(1.04,.9,.4,3,.02),{y:-.042-.45,z:.002,rx:-ht.TILT,col:[.0085,.0085,.011],rough:.5,metal:.1}),t}function du(s){let t=new Wi,e=Ct.BOW+s;t.add(new Te(.0095,.0115,.085,20),{rx:Math.PI/2,z:.022,col:[.01,.01,.013],rough:.35}),t.add(new Te(.0122,.0122,.005,24),{rx:Math.PI/2,z:.064,col:[.7,.7,.74],rough:.2,metal:1}),t.add(new Te(.0112,.0104,.0045,24),{rx:Math.PI/2,z:-.0215,col:le,glow:1}),t.add(new xn(.0052,14,10),{z:-.03,col:le,glow:1.2});let n=new Jn([[0,.003,-.025],[0,-.003,-.15],[0,-.0045,-.27],[0,-.001,-.375],[0,.006,-.431]].map(i=>new R(...i)));t.add(new mi(n,40,.0033,8),{col:[.115,.03,.012],rough:.22,part:e}),t.add(new Ae(.0085,.0012,.372),{y:-.0185,z:-.243,col:[.8,.78,.72],rough:.55,glow:.1,part:e}),t.add(new Xe(.0092,.019,.036,2,.002),{y:-.0095,z:-.06,col:[.008,.008,.009],rough:.25,part:e});for(let i of[-1,1])t.add(new Te(.0034,.0034,8e-4,14),{rz:Math.PI/2,x:i*.0048,y:-.0095,z:-.06,col:[.9,.88,.92],rough:.15,metal:.6,part:e});return t.add(new Xe(.0085,.027,.011,2,.002),{y:-.0065,z:-.432,col:[.86,.84,.78],rough:.3,part:e}),t}function lg(s){let t=[],e=[],n=[];for(let i=0;i<Pa;i++)t.push(new he(0,0,0,0)),e.push(new R),n.push(new R(1,1,1));return new Kt({glslVersion:ue,uniforms:{...Vt,uMap:{value:s},uOff:{value:t},uPiv:{value:e},uGlow:{value:n},uExt:{value:new pt(1,1)},uLift:{value:0}},vertexShader:`in vec3 aCol; in vec4 aMat; in vec2 aUv; uniform vec4 uOff[${Pa}]; uniform vec3 uPiv[${Pa}], uGlow[${Pa}]; uniform vec2 uExt; out vec3 vW, vN, vC, vG; out vec2 vM, vU; out float vH;
      void main(){ int k = int(aMat.x + .5); vec3 p = position, n = normal; vec4 f = uOff[k]; if (k == ${Ct.ARM} || k == ${Ct.ARM+1}) { vec3 v = uPiv[k]; p -= v; float c = cos(f.w), s = sin(f.w); p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z) + v; n = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z); }
        if (k == ${Ct.BOW} || k == ${Ct.BOW+1}) { float e = k == ${Ct.BOW} ? uExt.x : uExt.y; p.z = -.025 + (p.z + .025) * e; p.xy *= smoothstep(0., .15, e); }
        p += f.xyz; vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vN = mat3(modelMatrix) * n; vC = aCol; vM = aMat.yz; vG = aCol * aMat.w * uGlow[k]; vU = aUv; vH = aMat.w; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`in vec3 vW, vN, vC, vG; in vec2 vM, vU; in float vH; out vec4 o; uniform sampler2D uMap; uniform float uFade, uLift; ${Oe} ${qi}
      void main(){ vec3 V = normalize(vW - cameraPosition), n = normalize(vN); vec3 a = vC; float r = vM.x, me = vM.y; vec3 g = vG; if (vH > .9) a *= .045;   // a lamp that is off is dark glass
        if (vU.x > 0.) { vec4 t = texture(uMap, vU, -.7); if (vH > .5) g = mix(g, vec3(1.1), t.a); else { a = mix(a, vec3(.62), t.a); me = mix(me, 0., t.a); g += vec3(.050) * t.a + vec3(vH > 0. ? 1. : 0.) * t.a * .6; } }
        float c = max(0., dot(-V, n)), F = pow(1. - c, 5.); vec3 f0 = mix(vec3(.04), a, me), sp = f0 + (1. - f0) * F * (1. - r * .7);
        vec3 L = a * (1. - me) * nightDiffuse(n) * 1.6 + nightEnv(reflect(V, n), r) * sp * 1.25 + g + uLift * (a * .5 + .02);
        o = vec4(grade(L) * uFade, 1.); }`})}function cg(){let s=new Kt({glslVersion:ue,uniforms:{...Vt,uMap:{value:null},uHas:{value:0},uRot:{value:0},uIn:{value:1},uSeed:{value:0},uLift:{value:0}},vertexShader:`out vec3 vW, vX, vY, vZ; out vec2 vP; uniform float uIn; void main(){ vec3 p = position; p.y += (1. - uIn) * .05; vP = p.xz / ${ht.REC.toFixed(3)}; vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vX = mat3(modelMatrix)[0]; vY = mat3(modelMatrix)[1]; vZ = mat3(modelMatrix)[2]; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`in vec3 vW, vX, vY, vZ; in vec2 vP; out vec4 o; uniform sampler2D uMap; uniform float uHas, uRot, uIn, uSeed, uFade, uLift; ${Oe} ${qi}
      float h(float x){ return fract(sin(x * 91.7 + uSeed * 17.3) * 43758.5453); }
      vec3 fan(vec3 T, vec3 N, vec3 V, vec3 L, vec3 c, float n){ vec3 H = normalize(L - V); float t = dot(T, H), s = pow(max(0., 1. - t * t), n) * pow(max(0., dot(N, H)), 1.5); return c * s; }
      void main(){ if (uIn < .02) discard; float r = length(vP); vec3 V = normalize(vW - cameraPosition), N = vY; float w = fwidth(r); vec3 c;
        float cs = cos(uRot), sn = sin(uRot); vec2 q = vec2(cs * vP.x + sn * vP.y, -sn * vP.x + cs * vP.y);
        vec2 e = normalize(vP + 1e-5); vec3 T = normalize(-e.y * vX + e.x * vZ), Rd = normalize(e.x * vX + e.y * vZ);
        float F = pow(1. - max(0., dot(-V, N)), 5.);
        vec3 a = vec3(.0032, .0032, .0040);
        float tr = 0.; tr = max(tr, smoothstep(.0060, .0020, abs(r - .640))); tr = max(tr, smoothstep(.0060, .0020, abs(r - (.735 + .02 * h(1.))))); tr = max(tr, smoothstep(.0060, .0020, abs(r - (.845 + .02 * h(2.)))));
        float land = max(tr, max(smoothstep(.560, .552, r), smoothstep(.978, .984, r)));
        float gr = .5 + .5 * sin(r * 1450.); gr = mix(gr, .5, clamp(w * 460., 0., 1.)); float loud = .62 + .38 * h(floor(r * 190.)) * (1. - clamp(w * 90., 0., 1.)); 
        float n = mix(105., 420., land), k = mix(.46 * loud * (.65 + .7 * gr), .08, land);
        c = a * 1.6 * nightDiffuse(N) + nightEnv(reflect(V, normalize(N + Rd * (gr - .5) * .10 * (1. - land))), mix(.10, .02, land)) * (.030 + F * .8);
        c += (fan(T, N, V, normalize(vec3(-.62, .52, -.60)), vec3(1.0, .03, .36), n) + fan(T, N, V, normalize(vec3(.66, .50, -.56)), vec3(.10, .32, .95), n) + fan(T, N, V, normalize(vec3(.05, .75, -.66)), vec3(.50, .46, .44), n) + fan(T, N, V, normalize(vec3(.25, .80, .545)), vec3(.40, .25, .11), n)) * k * .62 * uAmb;
        for (int i = 0; i < 3; i++) c += fan(T, N, V, uFDir[i], uFCol[i], n) * k * 1.6;
        if (r < .505) { vec2 u = q / .5 * .5 + .5; vec3 p = uHas > .5 ? texture(uMap, u, -.8).rgb : vec3(.775, 0., .202); p = mix(p, vec3(.02), smoothstep(.492, .500, r)); vec3 l = p * (nightDiffuse(N) * 2.1 + vec3(.26)) + nightEnv(reflect(V, N), .35) * (.02 + .25 * F); c = mix(l, c, smoothstep(.505 - w, .505, r)); c *= 1. - .7 * smoothstep(.034 + w, .030, r); }
        c += uLift * .02; float al = smoothstep(1., 1. - w * 1.2, r); o = vec4(grade(c) * uFade, al * smoothstep(.02, .5, uIn)); }`});s.transparent=!0;let t=new tr(ht.REC,96).rotateX(-Math.PI/2),e=new Yt(t,s);return e.renderOrder=1,e}var J_=new R,Ia=class{constructor(t){this.group=new Ve,this.group.rotation.x=ht.TILT,this.ar=t.ar;let e=ag(t.ar);this.face=e.face,this.tex=rg(t.ar,t.logo,t.T),this.mat=lg(this.tex),this.body=new Yt(e.build(),this.mat),this.body.frustumCulled=!1,this.group.add(this.body);let n=this.mat.uniforms;n.uPiv.value[Ct.ARM].set(-ei.x,0,ei.z),n.uPiv.value[Ct.ARM+1].set(ei.x,0,ei.z),this.rec=[0,1].map(a=>{let l=cg();return l.position.set((a?1:-1)*ht.PX,.0165,ht.PZ),l.updateMatrix(),this.group.add(l),{o:l,u:l.material.uniforms,tr:null,id:-1,v:0,rot:a*2,arm:0,inn:0}}),this.off=n.uOff.value,this.glow=n.uGlow.value,this.maps=new Map,this.press=[0,0,0],this.pressTo=[0,0,0],this.hover=0,this.hoverTo=0,this.cap=[0,0],this.mark=[0,0];let i=ht.PX-ei.x,r=ht.PZ-ei.z,o=this.pd=Math.hypot(i,r);this.pa=Math.atan2(-r,-i),this.a0=this.angle(.18),this.arms=[0,0];for(let a of this.glow)a.set(1,1,1)}angle(t){return Math.acos(te((this.pd*this.pd+ic*ic-t*t)/(2*this.pd*ic),-1,1))}cover(t){if(!t)return null;let e=this.maps.get(t);return e||(!t.complete||!t.naturalWidth?null:(e=new Ue(t),e.colorSpace=Ze,e.minFilter=$e,e.anisotropy=8,e.flipY=!1,e.needsUpdate=!0,this.maps.set(t,e),e))}put(t,e,n,i){let r=this.rec[t];r.dk=e,r.img=n,r.pos=i}update(t,e){for(let n=0;n<2;n++){let i=this.rec[n],r=i.dk?i.dk.id:i.img?-5:-1;if(r!==i.id?((i.inn<.05||i.id===-1)&&(i.id=r,i.map=null,i.cur=i.img,i.u.uSeed.value=(r*7+13)%11),i.inn+=(0-i.inn)*un(t,12),i.inn<.05&&(i.inn=0)):i.inn+=((i.cur?1:0)-i.inn)*un(t,6),i.cur&&!i.map){let l=this.cover(i.cur);l?(i.map=l,i.u.uMap.value=l,i.u.uHas.value=1):i.u.uHas.value=0}i.o.visible=i.inn>.02,i.u.uIn.value=i.inn;let o=i.dk&&i.id===i.dk.id&&i.dk.on&&!e.still?i.dk.rate*3.49:0;i.v+=(o-i.v)*un(t,e.still?9:5),i.dk&&i.dk.hand!=null?i.rot=i.dk.hand:i.rot=(i.rot+i.v*t)%6.2831853,i.u.uRot.value=-i.rot;let a=i.dk&&i.dk.on?this.angle(ht.REC*(.955-.36*te(i.pos,0,1))):this.a0;this.arms[n]+=(a-this.arms[n])*un(t,4),this.off[Ct.ARM+n].w=n?Math.PI-this.pa-this.arms[n]:this.pa+this.arms[n],this.off[Ct.ARM+n].y=i.dk&&i.dk.on?0:.004,this.cap[n]+=(e.cap[n]-this.cap[n])*un(t,e.grab?60:14),this.off[Ct.CAP+n].z=this.cap[n]*ht.FL,this.off[Ct.MARK+n].z=te(e.mark[n],-1,1)*ht.FL}this.off[Ct.XF].x+=((e.xf*2-1)*(ht.XF.w-.008)-this.off[Ct.XF].x)*un(t,20);for(let n=0;n<3;n++)this.press[n]+=(this.pressTo[n]-this.press[n])*un(t,this.pressTo[n]>this.press[n]?60:16);this.off[Ct.DROP].y=-.0085*this.press[0],this.off[Ct.CUE].y=-.004*this.press[1],this.off[Ct.PAUSE].y=-.004*this.press[2],this.hover+=(this.hoverTo-this.hover)*un(t,18)}set(t,e,n){this.glow[t].set(e[0]*n,e[1]*n,e[2]*n)}dispose(){this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()}),this.tex.dispose(),this.maps.forEach(t=>t.dispose())}};var ji="#E4007C",$i="#FFD36B",sc="#7AFFC8",rc="#FF3B3B",me=s=>"rgba(255,255,255,"+s+")",pu={transparent:!0,blending:An,blendSrc:je,blendDst:Ke,blendSrcAlpha:je,blendDstAlpha:Ke};function yr(s,t){let e=new Un(s);return e.premultiplyAlpha=!0,e.generateMipmaps=!!t,e.minFilter=t?$e:an,e.anisotropy=t?4:1,e}function ni(s,t,e,n,i,r){s.font=i.replace("$",n);let o=s.measureText(t).width;return o>e&&(n=Math.max(r||10,Math.floor(n*e/o)),s.font=i.replace("$",n)),n}function Ji(s,t,e){let n=/[\u3000-\u9fff]/.test(t),i=n?t.split(""):t.split(" "),r=[],o="";for(let a of i){let l=o?o+(n?"":" ")+a:a;o&&s.measureText(l).width>e?(r.push(o),o=a):o=l}return o&&r.push(o),r}function Ki(s,t,e,n,i){"letterSpacing"in s&&!/[\u0600-\u06ff\u0900-\u097f]/.test(t)?(s.letterSpacing=i+"px",s.fillText(t,e+(s.textAlign==="center"?i/2:0),n),s.letterSpacing="0px"):s.fillText(t,e,n)}var La=class{constructor(t,e){this.c=Qe(1440,255),this.g=this.c.getContext("2d"),this.g.scale(.75,.75),this.T=e,this.t=yr(this.c,!0),this.key="",this.due=0;let n=36,i=[],r=[],o=[];for(let l=0;l<=n;l++){let c=(l/n*2-1)*t.w;for(let h of[-1,1]){let u=t.at(c,h,0);i.push(u[0],u[1],u[2]),r.push(l/n,h*.5+.5)}}for(let l=0;l<n;l++){let c=l*2;o.push(c,c+2,c+1,c+2,c+3,c+1)}let a=new ie;a.setAttribute("position",new Rt(i,3)),a.setAttribute("uv",new Rt(r,2)),a.setIndex(o),this.m=new Kt({glslVersion:ue,uniforms:{uMap:{value:this.t},uFade:Vt.uFade},vertexShader:"out vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"in vec2 vU; out vec4 o; uniform sampler2D uMap; uniform float uFade; void main(){ vec4 t = texture(uMap, vU, -.75); vec2 e = smoothstep(vec2(0.), vec2(.012, .07), vU) * smoothstep(vec2(0.), vec2(.012, .07), 1. - vU); o = vec4((vec3(.020, .020, .030) * (1. - t.a) + t.rgb) * mix(.55, 1., e.x * e.y) * uFade, 1.); }"}),this.o=new Yt(a,this.m),this.o.frustumCulled=!1,this.o.renderOrder=1,this.idle()}up(){this.t.needsUpdate=!0}idle(){let t=this.g;t.clearRect(0,0,1920,340),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#fff",t.font="500 170px "+zn,t.fillText("Midnight Set",960,150),t.fillStyle=me(.55),t.font="500 32px "+Me,Ki(t,"SCHWARZ ARCADE · SETH SCHWARZ",960,276,7),this.key="idle",this.up()}draw(t){let e=this.g,n=this.T,i=1920;e.clearRect(0,0,i,340),e.textBaseline="alphabetic";for(let c of[0,1]){let h=c?t.b:t.a,u=c?1268:652,p=t.live===c,f=c?t.bn:t.an;if(e.textAlign=c?"left":"right",e.fillStyle=h?p||t.cued?"#fff":me(.55):me(.16),e.font="600 108px "+Me,e.fillText(h||"– – –",u,152),e.fillStyle=p?$i:t.cued&&h?ji:me(.4),e.font="600 25px "+Me,Ki(e,(c?"DECK B":"DECK A")+(h&&t.cued&&!p?" · "+n("next"):""),u,48,3),h){e.fillStyle=me(.8);let g=ni(e,f,380,35,"italic 500 $px "+Es,22);e.fillText(f,u,212,400)}}if(e.textAlign="center",t.cued){let c=Math.abs(t.diff),h=c<=.1001,u=t.help?h?sc:c<=.35?$i:rc:me(.85);if(e.fillStyle=u,!t.help)e.font="600 50px "+Me,Ki(e,"BY EAR",960,132,4);else if(h)tn(e,808,74,304,84,42),e.fillStyle=sc,e.fill(),e.fillStyle="#04150f",e.font="600 52px "+Me,Ki(e,"LOCKED",960,134,5);else{e.beginPath();let p=t.diff<0,f=862,g=112;p?(e.moveTo(f-27,g+21),e.lineTo(f+27,g+21),e.lineTo(f,g-25)):(e.moveTo(f-27,g-21),e.lineTo(f+27,g-21),e.lineTo(f,g+25)),e.closePath(),e.fill(),e.font="600 84px "+Me,e.fillText(c.toFixed(1),984,144)}e.font="600 27px "+Me,e.fillStyle=t.can?"#fff":me(.45),Ki(e,t.can?n("drop")+" · "+t.left+" BEATS":t.left>0?t.left+" BEATS":"",960,214,3)}else e.fillStyle=me(.85),ni(e,t.hour,270,42,"600 $px "+Me,24),e.fillText(t.xf?"X-FADE":t.hour,960,134),e.fillStyle=me(.4),e.font="500 25px "+Me,e.fillText(t.next?n("next")+" · "+t.next:"",960,212,270);e.textAlign="left",e.fillStyle="#fff",e.font="600 50px "+Me,e.fillText(t.clock,44,92),e.fillStyle=me(.55),e.font="500 24px "+Me,e.fillText(t.n+" / "+t.of,44,134),e.textAlign="right",e.fillStyle="#fff",ni(e,t.score,226,56,"600 $px "+Me,30),e.fillText(t.score,i-44,92),e.fillStyle=t.mult>1?ji:me(.55),e.font="600 25px "+Me,e.fillText("×"+t.mult+" · "+t.streak,i-44,134);let r=44,o=i-44,a=296;e.fillStyle=me(.12),tn(e,r,a-5,o-r,10,5),e.fill();let l=(o-r)*t.crowd/100;if(l>10&&(e.fillStyle=t.crowd<25?rc:t.crowd>66?$i:ji,tn(e,r,a-5,l,10,5),e.fill()),e.textAlign="left",e.fillStyle=me(.6),e.font="500 24px "+Me,e.fillText(n("crowd")+" "+t.crowd+" %",r,268),t.hype>=0){e.textAlign="right",e.fillStyle=t.hype>9?$i:me(.5),e.fillText(t.fever?"FEVER ×2":"HYPE",838,268);for(let c=0;c<10;c++)e.fillStyle=c<t.hype?t.hype>9?$i:ji:me(.13),tn(e,858+c*24,252,19,14,4),e.fill()}t.vs&&(e.textAlign="right",e.fillStyle=t.vsUp?sc:me(.6),e.fillText(t.vs,o,268)),this.up()}dispose(){this.t.dispose(),this.m.dispose(),this.o.geometry.dispose()}};function oc(s,t){return new Kt({glslVersion:ue,depthWrite:!1,depthTest:!1,...pu,uniforms:{uMap:{value:s},uA:{value:0},uR:{value:new he(0,0,1,1)},uCol:{value:new R(1,1,1)},uTint:{value:0},uGlow:{value:1},uVeil:{value:0},uFade:Vt.uFade},vertexShader:"out vec2 vU, vQ; uniform vec4 uR; void main(){ vQ = uv; vU = uR.xy + uv * uR.zw; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`in vec2 vU, vQ; out vec4 o; uniform sampler2D uMap; uniform float uA, uTint, uGlow, uVeil, uFade; uniform vec3 uCol; ${Oe} void main(){ vec4 t = texture(uMap, vU, -.5); vec4 b = texture(uMap, vU, 4.4), h = texture(uMap, vU, 5.6); vec2 e = smoothstep(vec2(0.), vec2(.10), vQ) * smoothstep(vec2(0.), vec2(.10), 1. - vQ); float k = e.x * e.y;
      t.rgb = mix(t.rgb, uCol * t.a, uTint); b.rgb = mix(b.rgb, uCol * b.a, uTint); h.rgb = mix(h.rgb, uCol * h.a, uTint); vec3 g = (b.rgb * .42 + h.rgb * .45) * uGlow * k; float v = clamp(h.a * 1.6, 0., 1.) * uVeil * k;
      vec3 c = t.rgb + g * (1. - t.a); float a = max(t.a, v); o = vec4(c * uA * uFade + (ign(gl_FragCoord.xy) - .5) / 255. * k * step(.001, uA), a * uA); }`})}var Da=class{constructor(t,e){this.it=/^(ar|hi|zh)$/.test(e)?"":"italic ",this.c=Qe(1600,520),this.g=this.c.getContext("2d"),this.t=yr(this.c,!0),this.m=oc(this.t),this.m.uniforms.uVeil.value=.55,this.o=new Yt(new Ge(1,.325),this.m),this.o.renderOrder=8,this.o.visible=!1,this.o.frustumCulled=!1,this.w=null,this.rtl=t}show(t){this.w=t;let e=this.g,n=1600;e.clearRect(0,0,n,520),e.textAlign="center",e.textBaseline="middle",e.fillStyle=t.col;let i=ni(e,t.text,n-160,190,"700 $px "+zn,60);if(e.fillText(t.text,n/2,190),t.sub){e.fillStyle="#fff",e.direction=this.rtl?"rtl":"ltr";let r=58;e.font=this.it+"500 "+r+"px "+Es;let o=Ji(e,t.sub,n-220);o.length>2&&(r=46,e.font=this.it+"500 "+r+"px "+Es,o=Ji(e,t.sub,n-200));for(let a=0;a<Math.min(3,o.length);a++)e.fillText(o[a],n/2,340+a*r*1.25);e.direction="ltr"}this.t.needsUpdate=!0}update(t){let e=this.w;if(!e){this.o.visible=!1;return}let n=t-e.t;if(n>e.life){this.w=null,this.o.visible=!1;return}let i=te(Math.min(n/.18,(e.life-n)/(e.gone?.25:.4)),0,1);this.m.uniforms.uA.value=i,this.o.visible=i>.005}dispose(){this.t.dispose(),this.m.dispose(),this.o.geometry.dispose()}},Ua=class{constructor(){let e=Qe(2048,2048),n=e.getContext("2d");n.textAlign="center",n.textBaseline="middle",n.fillStyle="#fff";let i=2048/5,r=640;n.font="700 560px "+zn;for(let o=1;o<=10;o++){let a=(o-1)%5,l=o>5?1:0;n.fillText(String(o),(a+.5)*i,l*r+r/2+20,i-70)}ni(n,"HAPPY 2027",1848,620,"700 $px "+zn,100),n.fillText("HAPPY 2027",2048/2,1664),this.t=yr(e,!0),this.m=oc(this.t),this.m.uniforms.uTint.value=1,this.m.uniforms.uVeil.value=.35,this.o=new Yt(new Ge(1,1),this.m),this.o.renderOrder=9,this.o.visible=!1,this.o.frustumCulled=!1,this.k=-1}number(t,e,n,i){let r=this.m.uniforms,o=(t-1)%5,a=t>5?1:0;r.uR.value.set(o/5,1-(a+1)*640/2048,.2,640/2048),r.uA.value=e,r.uCol.value.set(i[0],i[1],i[2]),this.o.visible=e>.005,this.o.scale.set(n*.64,n,1)}happy(t,e,n){let i=this.m.uniforms;i.uR.value.set(0,0,1,.375),i.uA.value=t,i.uCol.value.set(n[0],n[1],n[2]),this.o.visible=t>.005,this.o.scale.set(e*1/.375,e,1)}off(){this.o.visible=!1}dispose(){this.t.dispose(),this.m.dispose(),this.o.geometry.dispose()}},Fa=class{constructor(){this.c=Qe(512,1024),this.g=this.c.getContext("2d"),this.t=yr(this.c,!0),this.m=oc(this.t),this.m.uniforms.uTint.value=1,this.m.uniforms.uGlow.value=.7,this.o=new Yt(new Ge(4,1),this.m),this.o.renderOrder=8,this.o.visible=!1,this.o.frustumCulled=!1,this.rows=[],this.next=0,this.t0=-9;for(let t of["GOLD","PERFECT","GOOD","MISS","WAIT"])this.row(t)}row(t){let e=this.rows.indexOf(t);if(e>=0)return e;e=this.next,this.next=(this.next+1)%8,this.next<5&&(this.next=5),this.rows[e]=t;let n=this.g;return n.clearRect(0,e*128,512,128),n.textAlign="center",n.textBaseline="middle",n.fillStyle="#fff",ni(n,t,470,74,"600 $px "+Me,20),n.fillText(t,256,e*128+66),this.t.needsUpdate=!0,e}show(t,e,n,i){this.life=i||.7;let r=this.row(t),o=this.m.uniforms;o.uR.value.set(0,1-(r+1)/8,1,1/8);let a=parseInt(e.length===4?e.replace(/#(.)(.)(.)/,"$1$1$2$2$3$3"):e.slice(1),16);o.uCol.value.set((a>>16&255)/255,(a>>8&255)/255,(a&255)/255),this.t0=n}update(t){let e=t-this.t0,n=this.life||.7;return this.o.visible=e<n,e<n&&(this.m.uniforms.uA.value=n>1?Math.min(1,e/.2,(n-e)/.3):1-e/n),n>1?0:e}dispose(){this.t.dispose(),this.m.dispose(),this.o.geometry.dispose()}},Na=class{constructor(t,e){this.lang=e||"en",this.it=/^(ar|hi|zh)$/.test(this.lang)?"":"italic ",this.W=1400,this.H=980,this.c=Qe(this.W,this.H),this.g=this.c.getContext("2d"),this.t=yr(this.c,!0),this.rtl=t,this.btn=[],this.hot=-1,this.a=0,this.to=0,this.on=!1,this.S=1.02,this.m=new Kt({glslVersion:ue,depthTest:!1,depthWrite:!1,...pu,uniforms:{uMap:{value:this.t},uA:{value:0},uHot:{value:new he(-9,-9,.1,.1)},uGo:{value:-1}},vertexShader:"out vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`in vec2 vU; out vec4 o; uniform sampler2D uMap; uniform float uA, uGo; uniform vec4 uHot; void main(){ vec4 t = texture(uMap, vU, -.6); vec2 p = (vU - uHot.xy) * vec2(${(this.W/this.H).toFixed(4)}, 1.), h = uHot.zw * vec2(${(this.W/this.H).toFixed(4)}, 1.); float r = h.y, d = length(max(abs(p) - (h - r), 0.)) - r; float in_ = smoothstep(.003, -.003, d); t.rgb += vec3(.22) * in_ * t.a + vec3(.894, 0., .486) * .5 * exp(-max(d, 0.) * 34.) * (1. - in_) * step(-5., uHot.x) * t.a;
        if (uGo >= 0.) { float y = abs(vU.y - .072), x = (vU.x - .09) / .82; if (y < .0035 && x > 0. && x < 1.) t.rgb = mix(t.rgb, x < uGo ? vec3(1., .83, .42) : vec3(.16, .16, .22), t.a); } o = t * uA; }`}),this.o=new Yt(new Ge(this.S,this.S*this.H/this.W),this.m),this.o.renderOrder=12,this.o.visible=!1,this.o.frustumCulled=!1}show(t){let e=this.g,n=this.W,i=this.H,r=96,o=n-96,a=this.rtl,l=a?o:r;this.btn=[],this.on=!0,this.to=1,this.m.uniforms.uGo.value=-1,e.clearRect(0,0,n,i),e.save(),tn(e,6,6,n-12,i-12,54);let c=e.createLinearGradient(0,0,0,i);c.addColorStop(0,"rgba(15,16,38,.955)"),c.addColorStop(1,"rgba(7,8,20,.965)"),e.fillStyle=c,e.fill(),e.lineWidth=2.5,e.strokeStyle=me(.16),e.stroke(),e.restore(),e.direction=a?"rtl":"ltr",e.textAlign=a?"right":"left",e.textBaseline="alphabetic";let h=104;e.fillStyle=me(.58),ni(e,t.eye,o-r,28,"500 $px "+Me,16);{let m=a?t.eye:t.eye.toLocaleUpperCase(this.lang);Ki(e,m,l,h,a?0:5)}if(h+=t.headPx||150,e.fillStyle=t.headCol||"#fff",ni(e,t.head,o-r,t.headPx||150,"500 $px "+zn,60),e.fillText(t.head,l,h),h+=26,t.score!=null){if(h+=150,e.fillStyle="#fff",e.direction="ltr",e.textAlign="left",e.font="600 140px "+Me,e.fillText(t.score,r,h),t.best){let m=e.measureText(t.score).width;e.fillStyle=ji,e.font="600 28px "+Me,e.fillText(t.best,r+m+36,h)}e.direction=a?"rtl":"ltr",e.textAlign=a?"right":"left",h+=30}for(let m of t.lines||[]){let d=44;e.fillStyle="#fff",e.font=this.it+"500 "+d+"px "+Es;let _=Ji(e,m,o-r);_.length>2&&(d=37,e.font=this.it+"500 "+d+"px "+Es,_=Ji(e,m,o-r)),h+=d*.5;for(let y of _)h+=d*1.06,e.fillText(y,l,h),h+=d*.24}if(t.rows){h+=26;let m=Math.min(96,Math.floor((i-(t.note?214:190)-22-h)/t.rows.length));for(let d of t.rows){let _=h+m/2,y=a?o-30:r+30;e.fillStyle=me(.1),e.fillRect(r,h,o-r,2),hg(e,d[0],y,_);let v=36;e.fillStyle=me(.92),e.font="500 "+v+"px "+ba;let w=Ji(e,d[1],o-r-104);w.length>1&&(v=m<80?28:31,e.font="500 "+v+"px "+ba,w=Ji(e,d[1],o-r-104));let E=a?o-92:r+92;for(let A=0;A<w.length;A++)e.fillText(w[A],E,_+v*.35+(A-(w.length-1)/2)*v*1.14);h+=m}}if(t.stats){h+=48,e.fillStyle=me(.62);let m=31;e.font="500 "+m+"px "+Me;for(let d of Ji(e,t.stats,o-r))h+=m*1.4,e.fillText(d,l,h)}let u=i-(t.note?214:190),p=112,f=(m,d)=>{e.font="600 "+d+"px "+Me;let _=m[1].toLocaleUpperCase(this.lang);return Math.max((m[2]?380:260)*d/36,e.measureText(_).width+3*d+_.length*2.5)},g=a?o:r,x=36;for(;x>22&&t.btns.reduce((m,d)=>m+f(d,x)+24,-24)>o-r;)x--;for(let m of t.btns){let d=m[1].toLocaleUpperCase(this.lang),_=f(m,x),y=a?g-_:g;tn(e,y,u,_,p,p/2),m[2]?(e.fillStyle=ji,e.fill()):(e.fillStyle=me(.045),e.fill(),e.lineWidth=3,e.strokeStyle=me(.42),tn(e,y+1.5,u+1.5,_-3,p-3,p/2),e.stroke()),e.textAlign="center",e.fillStyle="#fff",e.textBaseline="middle",Ki(e,d,y+_/2,u+p/2+3,2.5),e.textBaseline="alphabetic",e.textAlign=a?"right":"left",this.btn.push({id:m[0],x:(y+_/2)/n,y:1-(u+p/2)/i,w:_/2/n,h:p/2/i}),g+=(a?-1:1)*(_+24)}t.note&&(e.fillStyle=me(.5),ni(e,t.note,o-r,26,"400 $px "+ba,17),e.fillText(t.note,l,i-52)),e.direction="ltr",this.t.needsUpdate=!0,this.hot=-1}hide(){this.on=!1,this.to=0}at(t,e){for(let n=0;n<this.btn.length;n++){let i=this.btn[n];if(Math.abs(t-i.x)<i.w+.012&&Math.abs(e-i.y)<i.h+.018)return n}return-1}update(t){this.a+=(this.to-this.a)*(1-Math.exp(-t*12)),this.a<.004&&!this.to&&(this.a=0),this.m.uniforms.uA.value=this.a,this.o.visible=this.a>0;let e=this.m.uniforms.uHot.value,n=this.btn[this.hot];n?e.set(n.x,n.y,n.w,n.h):e.set(-9,-9,.1,.1)}dispose(){this.t.dispose(),this.m.dispose(),this.o.geometry.dispose()}};function hg(s,t,e,n){if(s.save(),s.translate(e,n),s.lineCap="round",s.lineJoin="round",t==="fader"&&(s.strokeStyle=me(.4),s.lineWidth=4,s.beginPath(),s.moveTo(0,-30),s.lineTo(0,30),s.stroke(),s.fillStyle="#fff",tn(s,-21,-13,42,24,5),s.fill(),s.fillStyle=rc,s.fillRect(-21,-3,42,4)),t==="drop"&&(s.fillStyle=ji,s.beginPath(),s.arc(0,0,29,0,7),s.fill(),s.strokeStyle="#fff",s.lineWidth=5,s.beginPath(),s.moveTo(0,-13),s.lineTo(0,12),s.moveTo(-10,3),s.lineTo(0,13),s.lineTo(10,3),s.stroke()),t==="fire"){s.strokeStyle=$i,s.lineWidth=5;for(let i=0;i<8;i++){let r=i*Math.PI/4;s.beginPath(),s.moveTo(Math.cos(r)*14,Math.sin(r)*14),s.lineTo(Math.cos(r)*28,Math.sin(r)*28),s.stroke()}s.fillStyle=$i,s.beginPath(),s.arc(0,0,4,0,7),s.fill()}t==="move"&&(s.strokeStyle="#fff",s.lineWidth=5,s.beginPath(),s.moveTo(-26,0),s.lineTo(26,0),s.moveTo(-17,-9),s.lineTo(-27,0),s.lineTo(-17,9),s.moveTo(17,-9),s.lineTo(27,0),s.lineTo(17,9),s.stroke()),s.restore()}var mu=4,Qi={NONE:0,FADER:1,MOVE:2},lc=[0,1,1,2,2,3,3,4,0,5,5,6,6,7,7,8,8,9,0,10,10,11,11,12,12,13,13,14,0,15,15,16,16,17,17,18,18,19,0,20,20,21,21,22,22,23,23,24,6,11,11,16,16,21,1,6],ac=lc.length/2,gu=[.021,.016,.013,.0115,.0095,.015,.0125,.0098,.0088,.0078,.015,.0125,.0102,.0092,.008,.014,.0118,.0096,.0086,.0076,.0125,.0104,.0086,.0077,.0069],cc=class{constructor(t){this.i=t,this.src=null,this.seen=!1,this.kind=0,this.side=0,this.o=new R,this.d=new R(0,0,-1),this.q=new ln,this.grip=new R,this.hasGrip=!1,this.tip=new R,this.tipL=new R,this.last=new R(0,1,0),this.lastOk=!1,this.ok=!1,this.hold=0,this.joints=null,this.hand=!1,this.pos=new Float32Array(400),this.jok=!1,this.table=!1,this.near=!1,this.tx=0,this.tz=0,this.pu=-1,this.pv=-1,this.cur=new R,this.curOn=0,this.gz=0,this.ref=0,this.val=0,this.h0=new R,this.g0=new R,this.hot=0,this.t0=0,this.stick=0,this.ext=1,this.fz=0,this.vz=0,this.hist=new Float64Array(8),this.hn=0,this.t1=0}},xu=new ae,Oa=new R;function ug(s,t){s.o.set(t[12],t[13],t[14]),s.d.set(-t[8],-t[9],-t[10]).normalize(),xu.fromArray(t),s.q.setFromRotationMatrix(xu)}var Ba=class{constructor(t){this.slots=[];for(let l=0;l<mu;l++)this.slots.push(new cc(l));this.ar=t.ar,this.main=this.slots[0],this.mat=t.mat,this.bows=[0,1].map(l=>{let c=new Yt(du(l).build(),t.mat);return c.frustumCulled=!1,c.matrixAutoUpdate=!1,c.visible=!1,c.renderOrder=-1,c});let e=new Fn,n=new xn(1,14,10);e.setAttribute("position",n.getAttribute("position")),e.setIndex(n.getIndex());let i=this.buf=new Fi(new Float32Array(ac*2*8),8,1);i.setUsage(Bi),e.setAttribute("iA",new pi(i,4,0)),e.setAttribute("iB",new pi(i,4,4)),e.instanceCount=0,this.hm=new Kt({glslVersion:ue,blending:En,uniforms:{...Vt},vertexShader:"in vec4 iA, iB; out vec3 vN, vW; void main(){ vec3 d = iB.xyz - iA.xyz; float L = max(length(d), 1e-4); d /= L; vec3 x = normalize(cross(d, abs(d.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), y = cross(d, x); bool e = position.z > 0.; float r = e ? iB.w : iA.w; vec3 n = x * position.x + y * position.y + d * position.z; vec3 p = (e ? iB.xyz : iA.xyz) + n * r; vN = n; vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:t.ar?"out vec4 o; void main(){ o = vec4(0.); }":`in vec3 vN, vW; out vec4 o; uniform float uFade; ${Oe} ${qi} void main(){ vec3 n = normalize(vN), V = normalize(vW - cameraPosition); float f = pow(1. - max(0., dot(-V, n)), 3.); vec3 c = vec3(.17, .165, .19) * nightDiffuse(n) * 1.9 + nightEnv(reflect(V, n), .42) * (.05 + .30 * f); o = vec4(grade(c) * uFade, 1.); }`}),this.hm.uniforms.uAmb={value:1},this.hand=new Yt(e,this.hm),this.hand.frustumCulled=!1,this.hand.visible=!1,this.hand.renderOrder=-2,n.dispose();let r=mu*2,o=this.rg=new ie;this.rp=new ye(new Float32Array(r*12),3),this.ru=new ye(new Float32Array(r*16),4),this.rp.setUsage(Bi),this.ru.setUsage(Bi),o.setAttribute("position",this.rp),o.setAttribute("aU",this.ru);let a=[];for(let l=0;l<r;l++)a.push(l*4,l*4+1,l*4+2,l*4,l*4+2,l*4+3);o.setIndex(a),this.rm=new Kt({glslVersion:ue,transparent:!0,depthWrite:!1,depthTest:!1,side:Ne,blending:An,blendSrc:je,blendDst:Ke,vertexShader:"in vec4 aU; out vec4 vU; void main(){ vU = aU; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"in vec4 vU; out vec4 o; void main(){ float a; vec3 c = vec3(1.); if (vU.z < .5) { a = exp(-vU.x * vU.x * 5.) * (1. - vU.y) * vU.w * .75; c = mix(vec3(1.), vec3(.95, .35, .68), vU.y); } else { float d = length(vU.xy); float r = smoothstep(.16, .06, abs(d - .72)), k = smoothstep(.30, .20, d); a = max(r, k) * vU.w; float s = smoothstep(1., .5, d) * .45 * vU.w; o = vec4(c * a, max(a, s)); return; } o = vec4(c * a, a); }"}),this.rays=new Yt(o,this.rm),this.rays.frustumCulled=!1,this.rays.renderOrder=14,this.rays.visible=!1}find(t){for(let e of this.slots)if(e.src===t)return e;return null}take(t){let e=this.find(t);if(e)return e;for(let n of this.slots)if(!n.src){e=n;break}if(!e)return null;if(e.src=t,e.hold=0,e.ok=e.lastOk=!1,e.jok=!1,e.joints=null,e.side=t.handedness==="left"?0:1,e.hand=!!t.hand,e.t0=0,e.curOn=0,e.hot=0,e.table=!1,e.pu=-1,e.kind=t.hand?2:t.targetRayMode==="tracked-pointer"?1:3,t.hand&&t.hand.values)try{e.joints=Array.from(t.hand.values()),e.joints.length!==25&&(e.joints=null)}catch{e.joints=null}return e}ray(t,e,n){let i=null;try{i=e.getPose(t.src.targetRaySpace,n)}catch{}return i?(ug(t,i.transform.matrix),!0):!1}poll(t,e,n){for(let r of this.slots)r.seen=!1;let i=t.inputSources;for(let r=0;r<i.length;r++){let o=i[r];if(o.targetRayMode==="screen")continue;let a=this.take(o);if(a){if(a.seen=!0,a.ok=this.ray(a,e,n),a.hasGrip=!1,a.jok=!1,o.gripSpace&&a.kind!==2){let l=null;try{l=e.getPose(o.gripSpace,n)}catch{}if(l){let c=l.transform.matrix;a.grip.set(c[12],c[13],c[14]),a.hasGrip=!0}}if(a.joints&&e.fillPoses)try{a.jok=e.fillPoses(a.joints,n,a.pos)}catch{a.jok=!1}if(a.jok){let l=a.pos;a.tip.set(l[156],l[157],l[158]),a.grip.set((l[156]+l[76])/2,(l[157]+l[77])/2,(l[158]+l[78])/2),a.hasGrip=!0,a.tipOk=!0}else a.kind===1&&a.ok?(a.tip.copy(a.o).addScaledVector(a.d,.03),a.hasGrip||(a.grip.copy(a.tip),a.hasGrip=!0),a.tipOk=!0):a.tipOk=!1}}for(let r of this.slots)r.src&&!r.seen&&(r.hold=0,r.src=null,r.ok=!1,r.tipOk=!1,r.curOn=0)}pulse(t,e,n){let i=t&&t.src&&t.src.gamepad;if(i)try{let r=i.hapticActuators&&i.hapticActuators[0];r&&r.pulse?r.pulse(e,n):i.vibrationActuator&&i.vibrationActuator.playEffect&&i.vibrationActuator.playEffect("dual-rumble",{duration:n,strongMagnitude:e,weakMagnitude:e})}catch{}}draw(t,e,n){let i=0,r=!1,o=this.buf.array;this.bows[0].visible=this.bows[1].visible=!1;for(let c of this.slots)if(c.src){if(c.jok)for(let h=0;h<ac;h++){let u=lc[h*2],p=lc[h*2+1],f=u*16+12,g=p*16+12,x=i*8;o[x]=c.pos[f],o[x+1]=c.pos[f+1],o[x+2]=c.pos[f+2],o[x+3]=gu[u],o[x+4]=c.pos[g],o[x+5]=c.pos[g+1],o[x+6]=c.pos[g+2],o[x+7]=gu[p],i<ac*2-1&&i++}else if(c.kind===1&&c.ok){let h=this.bows[c.side];h.visible=!0,h.matrix.makeRotationFromQuaternion(c.q),h.matrix.setPosition(c.o),h.matrixWorldNeedsUpdate=!0;let u=c.near||c.table||c.pu>=0?0:1;c.ext+=(u-c.ext)*(1-Math.exp(-t*14)),c.side?n.y=c.ext:n.x=c.ext}}this.hand.visible=i>0,this.hand.geometry.instanceCount=i,i&&(this.buf.needsUpdate=!0);let a=this.rp.array,l=this.ru.array;for(let c of this.slots){let h=c.i*24,u=c.i*32,p=c.src&&c.ok&&(c.table||c.pu>=0)&&!(c.near&&c.kind!==3)?1:0;c.curOn+=(p-c.curOn)*(1-Math.exp(-t*16));let f=c.src?c.curOn:0;if(f<.02){for(let zt=0;zt<24;zt++)a[h+zt]=0;continue}r=!0;let g=c.cur,x=c.kind===1?.034:.015;Oa.copy(c.o).addScaledVector(c.d,x);let m=Oa.x,d=Oa.y,_=Oa.z,y=g.x,v=g.y,w=g.z,E=(m+y)/2-e.x,A=(d+v)/2-e.y,P=(_+w)/2-e.z,M=(v-d)*P-(w-_)*A,b=(w-_)*E-(y-m)*P,I=(y-m)*A-(v-d)*E,O=Math.hypot(M,b,I)||1,z=c.kind===3?0:.0028/O;M*=z,b*=z,I*=z,vu(a,h,m-M,d-b,_-I,m+M,d+b,_+I,y+M,v+b,w+I,y-M,v-b,w-I),_u(l,u,0,f);let k=e.x-y,X=e.y-v,W=e.z-w,j=Math.hypot(k,X,W)||1,F=.0075*Math.max(.6,j)*(c.hold?1.35:1),$=W/Math.hypot(k,W),nt=-k/Math.hypot(k,W),gt=k/j,Pt=X/j,Xt=W/j,Ht=Pt*nt,Nt=Xt*$-gt*nt,Y=-Pt*$,J=.004,H=y+gt*J,at=v+Pt*J,lt=w+Xt*J;vu(a,h+12,H-$*F-Ht*F,at-Nt*F,lt-nt*F-Y*F,H+$*F-Ht*F,at-Nt*F,lt+nt*F-Y*F,H+$*F+Ht*F,at+Nt*F,lt+nt*F+Y*F,H-$*F+Ht*F,at+Nt*F,lt-nt*F+Y*F),_u(l,u+16,1,f)}this.rays.visible=r,r&&(this.rp.needsUpdate=!0,this.ru.needsUpdate=!0)}dispose(){for(let t of this.bows)t.geometry.dispose();this.hand.geometry.dispose(),this.hm.dispose(),this.rg.dispose(),this.rm.dispose()}};function vu(s,t,e,n,i,r,o,a,l,c,h,u,p,f){s[t]=e,s[t+1]=n,s[t+2]=i,s[t+3]=r,s[t+4]=o,s[t+5]=a,s[t+6]=l,s[t+7]=c,s[t+8]=h,s[t+9]=u,s[t+10]=p,s[t+11]=f}function _u(s,t,e,n){let i=e?1:0;s[t]=-1,s[t+1]=i?-1:0,s[t+2]=e,s[t+3]=n,s[t+4]=1,s[t+5]=i?-1:0,s[t+6]=e,s[t+7]=n,s[t+8]=1,s[t+9]=1,s[t+10]=e,s[t+11]=n,s[t+12]=-1,s[t+13]=1,s[t+14]=e,s[t+15]=n}function yu(){let s=new Kt({glslVersion:ue,transparent:!0,depthWrite:!1,depthTest:!1,blending:An,blendSrc:je,blendDst:Ke,uniforms:{uPh:{value:0},uA:{value:0},uGold:{value:0},uHit:{value:0},uDark:{value:.35},uFade:Vt.uFade},vertexShader:"out vec2 vU; void main(){ vU = position.xy * 2.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`in vec2 vU; out vec4 o; uniform float uPh, uA, uGold, uHit, uDark, uFade; void main(){ float d = length(vU), w = fwidth(d) * 1.2, R = mix(.94, .30, uPh); vec3 c = mix(vec3(.894, 0., .486), vec3(1., .83, .42), uGold), hi = mix(c, vec3(1.), .35); float th = .016 + .014 * uPh;
      float r = smoothstep(th + w, th - w * .2, abs(d - R)), t = smoothstep(.011 + w, .011 - w * .2, abs(d - .30)), k = smoothstep(.085 + w, .085 - w, d), g = exp(-pow((d - R) / .055, 2.)) * .35;
      float a = r * (.35 + .65 * uPh) + g * uPh, b = t * .55, e = k * (.55 + .45 * smoothstep(.75, 1., uPh)); vec3 x = hi * a + vec3(1.) * b * .8 + hi * e; float h = uHit * exp(-pow((d - mix(.30, .9, 1. - uHit)) / .05, 2.)); x += vec3(1.) * h; float A = clamp(a + b + e + h, 0., 1.); float s = smoothstep(1., .2, d) * .16; o = vec4(x * uFade, max(A * .9, s * uDark)) * uA; }`}),t=new Yt(new Ge(1,1),s);return t.frustumCulled=!1,t.renderOrder=7,t.visible=!1,t}var Mu={},Su=s=>Mu[s]||(Mu[s]=_i(s)),Rs=[1,.2,.025],Mr=[1,.42,.08],hc=[1,.52,.11];var yy=Math.cos(ht.TILT),uc=class{constructor(t,e,n){this.s=t,this.api=e,this.S=e.S,this.T=e.T,this.ar=n.mode==="ar",this.done=n.done,this.reduce=!!e.reduce,this.ended=!1,this.errors=0,this.blend=t.environmentBlendMode||"opaque",this.blend==="opaque"&&(this.ar=!1),this.head=new R(0,1.6,0),this.look=new R(0,0,-1),this.eye=1.6,this.placed=!1,this.off=0,this.t=0,this.last=0,this.p=-9,this.est=0,this.pend=null,this.pq={q:0,down:!1,n:0},this.aimSlot=null,this.perf=0,this.shot=0,this.flash=[-9,-9,-9],this.fi=0,this.fin=null,this.kindK=0,this.view="",this.lastWord=null,this.lastC=0,this.dark=0,this.lt=[-9,-9,-9],this.la=[0,0,0],this.lc=[[0,0,0],[0,0,0],[0,0,0]],this.fade=0,this.fadeTo=1,this.veil=0,this.lockWas=!1,this.bpmWas=0,this.dispT=0,this.meetAsked=!1,this.offT=0,this.warm=0,this.uT=0,this.uh=0,this.uhit=0,this.hype=null,this.stats={n:0,js:0,max:0,calls:0,callsMax:0,tris:0,pts:0,taps:0,live:0},this.st={cap:[0,0],mark:[-9,-9],xf:0,grab:!1,still:this.reduce},this.d={},this.key="",this.v1=new R,this.v2=new R,this.v3=new R,this.q1=new ln,this.inv=new ae,this.pinv=new ae,this.dir=new R(0,.28,-1).normalize(),this.deckYaw=0,this.deckPos=new R(0,.98,-.5),this.lamp=(i,r,o)=>this.decks.set(i,r,o)}async start(){let t=this.s,e=this.api,n=this.S;this.onEnd=()=>this.finish(),t.addEventListener("end",this.onEnd);let i=this.r=new Ma({antialias:!0,alpha:!0,stencil:!1,powerPreference:"high-performance"});i.setClearColor(0,0),i.xr.enabled=!0,i.info.autoReset=!0,this.cv=i.domElement,this.lost=h=>{h.preventDefault(),this.leave()},this.cv.addEventListener("webglcontextlost",this.lost);let r="local-floor";try{this.base=await t.requestReferenceSpace("local-floor")}catch{r="local",this.base=await t.requestReferenceSpace("local")}if(this.floor=r==="local-floor",this.ended)return;i.xr.setReferenceSpaceType(r),i.xr.setFoveation(.6);try{t.supportedFrameRates&&Array.prototype.indexOf.call(t.supportedFrameRates,72)>=0&&t.updateTargetFrameRate&&t.updateTargetFrameRate(72).then(null,()=>{})}catch{}let o=await this.image("../img/logo-white.png");try{document.fonts&&document.fonts.load&&await Promise.race([Promise.all(['700 80px "Ballet Mécanique"','500 80px "Ballet Mécanique"','600 40px "IBM Plex Mono"',"italic 500 40px Chivo","500 40px Inter"].map(h=>document.fonts.load(h,"Midnight 2027"))),new Promise(h=>setTimeout(h,1500))])}catch{}if(this.ended)return;let a=this.scene=new $s;a.matrixWorldAutoUpdate=!0,this.cam=new ke(80,1,.05,1500);let l=e.lang()==="ar";this.decks=new Ia({ar:this.ar,logo:o,T:this.T}),this.disp=new La(this.decks.face,this.T),this.decks.group.add(this.disp.o),a.add(this.decks.group),this.ar||(this.night=new Aa({logo:o,reduce:this.reduce}),a.add(this.night.group));{let h,u;this.night?(h=this.night.logo,u=this.night.logoAt):(u=Ca(0,30,420*.0165),u.y+=1.6,h=this.neon=nc(o,u,.0165),h.visible=!1),this.ufo=new Ra({mat:this.decks.mat,logo:h,at:u,k:this.night?1:.0165}),this.night?a.add(this.ufo.group):(this.room=new Ve,this.room.add(h,this.ufo.group),a.add(this.room))}this.fire=new Ea({ar:this.ar&&this.blend!=="additive",reduce:this.reduce,logo:o,eye:this.head}),a.add(this.fire.obj),this.hands=new Ba({ar:this.ar,mat:this.decks.mat}),a.add(this.hands.hand,this.hands.rays,...this.hands.bows),this.ring=yu(),a.add(this.ring),this.say=new Fa,a.add(this.say.o),this.stage=new Ve,this.banner=new Da(l,e.lang()),this.big=new Ua,this.panel=new Na(l,e.lang()),this.stage.add(this.banner.o,this.big.o,this.panel.o),a.add(this.stage);{let h=new ie;h.setAttribute("position",new Rt([-1,-1,0,3,-1,0,-1,3,0],3)),this.vm=new Kt({glslVersion:ue,transparent:!0,depthWrite:!1,blending:An,blendSrc:je,blendDst:Ke,uniforms:{uA:{value:0}},vertexShader:"void main(){ gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:"out vec4 o; uniform float uA; void main(){ o = vec4(0., 0., 0., uA); }"}),this.veilO=new Yt(h,this.vm),this.veilO.frustumCulled=!1,this.veilO.renderOrder=-20,this.veilO.visible=!1,a.add(this.veilO)}if(this.ar){Vt.uAmb.value=this.blend==="additive"?3:1.7,this.decks.mat.uniforms.uLift.value=this.blend==="additive"?.5:.05;for(let h of this.decks.rec)h.u.uLift.value=.5}else Vt.uAmb.value=1;Vt.uFade.value=0,this.place(1.6);let c=e.TRACKS;for(let h of c)this.image("../img/covers/m/"+h.cover+".webp").then(u=>{if(h.xrImg=u,u&&!this.ended&&this.r)try{let p=this.decks.cover(u);p&&this.r.initTexture(p)}catch{}});if(!c[0]||!c[0].buf)for(let h of c)try{fetch("../audio/"+h.k+".mp3").then(u=>u.arrayBuffer()).then(null,()=>{})}catch{}this.ev={selectstart:h=>this.down(h,!1),selectend:h=>this.up(h),squeezestart:h=>this.down(h,!0),squeezeend:h=>this.up(h),visibilitychange:()=>{t.visibilityState!=="visible"&&(this.dropAll(),n.phase==="play"&&e.pause())}};for(let h in this.ev)t.addEventListener(h,this.ev[h]);this.reset=()=>{this.placed=!1};try{this.base.addEventListener("reset",this.reset)}catch{}if(await i.xr.setSession(t),!this.ended){this.setRef();try{i.compile(a,this.cam)}catch{}e.REC.xrOk=e.REC.ok,e.REC.ok=!1,i.setAnimationLoop((h,u)=>this.frame(h,u))}}image(t){return new Promise(e=>{let n=new Image;n.onload=()=>e(n),n.onerror=()=>e(null),n.src=t})}leave(){try{this.s.end().then(null,()=>this.finish())}catch{this.finish()}}finish(){if(this.ended)return;this.ended=!0;let t=this.r;try{for(let e in this.ev||{})this.s.removeEventListener(e,this.ev[e]);this.base&&this.base.removeEventListener("reset",this.reset)}catch{}try{this.api.REC.xrOk!==void 0&&(this.api.REC.ok=this.api.REC.xrOk,delete this.api.REC.xrOk)}catch{}try{if(t){t.setAnimationLoop(null),this.cv.removeEventListener("webglcontextlost",this.lost);for(let e of["decks","disp","night","fire","ufo","hands","say","banner","big","panel"])this[e]&&this[e].dispose();t.dispose(),t.forceContextLoss()}}catch{}this.S.rockets.length=0,this.S.sparks.length=0,this.S.fx.length=0,this.S.words.length=0,this.done()}place(t){this.eye=t;let e=te(t*.6,.72,1.05);this.deckPos.set(0,e,-.5),this.deckYaw=0,this.deckSet(),this.stageSet()}deckSet(){let t=this.decks.group;t.position.copy(this.deckPos),t.rotation.set(ht.TILT,this.deckYaw,0,"YXZ"),t.updateMatrixWorld(!0),this.inv.copy(t.matrixWorld).invert()}stageSet(){let t=this.stage,e=this.ar,n=e?.0533:1,i=this.deckYaw,r=Math.sin(i),o=Math.cos(i),a=e?this.deckPos.x+r*.5:0,l=e?this.deckPos.z+o*.5:0;t.position.set(a,e?this.deckPos.y+.62:this.eye,l),t.rotation.y=i;let c=(h,u,p)=>{let f=u*Math.PI/180;h.position.set(0,Math.sin(f)*p,-Math.cos(f)*p),h.rotation.x=f};c(this.banner.o,e?17:21.5,60*n),this.banner.o.scale.setScalar(43*n),c(this.big.o,e?24:31,70*n),this.bigK=46*n,this.panel.o.position.set(0,-.1,-1.06),this.panel.o.rotation.x=-.1,t.updateMatrixWorld(!0),this.pinv.copy(this.panel.o.matrixWorld).invert(),this.room&&(this.room.position.set(t.position.x,t.position.y-1.6,t.position.z),this.room.rotation.y=i,this.room.updateMatrixWorld(!0))}recentre(t){let e=null;try{e=t.getViewerPose(this.base)}catch{}if(!e)return!1;let n=e.transform.matrix,i=n[12],r=n[13],o=n[14],a=-n[8],l=-n[10];Math.hypot(a,l)<.25&&(a=-n[4]*Math.sign(n[9])*-1,l=-n[6]*Math.sign(n[9])*-1);let c=Math.atan2(-a,-l),h=this.floor?0:r-1.6,u=te(this.floor?r:1.6,.95,2.1);return this.refT=new XRRigidTransform({x:i,y:h,z:o},{x:0,y:Math.sin(c/2),z:0,w:Math.cos(c/2)}),this.ref=this.base.getOffsetReferenceSpace(this.refT),this.setRef(),this.place(u),this.placed=!0,!0}setRef(){this.ref&&this.r&&this.r.xr.setReferenceSpace(this.ref)}local(t,e){return e.copy(t).applyMatrix4(this.inv)}cued(){let t=this.S;return t.phase==="play"&&t.Bk&&!t.dropped?t.Bk:null}hit(t,e,n){let i=ht.DROP;if(Math.hypot(t-i.x,e-i.z)<i.r+.012+n)return"drop";if(Math.hypot(t-ht.PAUSE.x,e-ht.PAUSE.z)<.024+n)return"pause";if(Math.hypot(t-ht.CUE.x,e-ht.CUE.z)<.024+n)return"cue";let r=this.cued();return r&&Math.abs(t-(r.side?1:-1)*ht.FX)<.036+n*1.5&&Math.abs(e)<ht.FL+.03+n?"fader":this.ar&&Math.abs(t)<ht.BAR.w+.03&&e>ht.HZ+.012?"bar":""}feel(t){if(t.table=!1,t.near=!1,t.pu=-1,!t.ok)return;if(t.tipOk){this.local(t.tip,t.tipL);let r=t.tipL;t.near=Math.abs(r.x)<ht.HX+.05&&r.z>-.3&&r.z<ht.HZ+.07&&r.y>-.1&&r.y<.13}if(this.panel.on&&this.panel.a>.3){let r=this.v1.copy(t.o).applyMatrix4(this.pinv),o=this.v2.copy(t.d).transformDirection(this.pinv);if(o.z<-.001&&r.z>0){let a=-r.z/o.z,l=r.x+o.x*a,c=r.y+o.y*a,h=this.panel,u=l/h.S+.5,p=c/(h.S*h.H/h.W)+.5;if(u>0&&u<1&&p>0&&p<1){t.pu=u,t.pv=p,t.cur.copy(t.o).addScaledVector(t.d,a/1);return}}}let e=this.v1.copy(t.o).applyMatrix4(this.inv),n=this.v2.copy(t.d).transformDirection(this.inv),i=0;if(n.y<-.001&&e.y>0){let r=-e.y/n.y,o=e.x+n.x*r,a=e.z+n.z*r;Math.abs(o)<ht.HX+.02&&a>-ht.HZ-.02&&a<ht.HZ+(this.ar?.085:.02)&&r<3&&(t.table=!0,t.tx=o,t.tz=a,t.cur.copy(t.o).addScaledVector(t.d,r))}}act(t,e,n){let i=this.api,r=this.S;if(t==="drop"){this.decks.pressTo[0]=1,this.relT=this.t+.16;let o=r.dropped,a=r.Bk;i.drop(n),this.hands.pulse(e,a&&!o&&r.dropped?1:.25,a&&!o&&r.dropped?90:25),this.drain()}else t==="cue"?(this.decks.pressTo[1]=1,this.relT=this.t+.16,i.emit("key",{keyCode:67,repeat:!1,preventDefault(){}},r.phase),this.hands.pulse(e,.4,25)):t==="pause"&&(this.decks.pressTo[2]=1,this.relT=this.t+.16,this.hands.pulse(e,.4,25),r.phase==="play"&&i.pause())}down(t,e){if(this.ended||!this.ref)return;let n=this.hands,i=this.S,r=t.inputSource;if(r.targetRayMode==="screen")return;let o=n.take(r);if(!o||(o.ok=n.ray(o,t.frame,this.ref)||o.ok,!o.ok))return;if(o.kind===3&&r.gripSpace){let g=null;try{g=t.frame.getPose(r.gripSpace,this.ref)}catch{}if(g){let x=g.transform.matrix;o.grip.set(x[12],x[13],x[14]),o.hasGrip=!0}}this.feel(o),n.main=o;let a=this.api.heard(t);if(this.panel.on){if(!e&&o.pu>=0){let g=this.panel.at(o.pu,o.pv);g>=0&&(n.pulse(o,.5,30),this.press(this.panel.btn[g].id))}return}let l=o.tipL,c=o.near&&o.tipOk,h=c?l.x:o.tx,u=c?l.z:o.tz;if(c||o.table){let g=this.hit(h,u,c?.006:.012);if(this.ar&&(e||g==="bar")){o.hold=Qi.MOVE,o.h0.copy(o.hasGrip?o.grip:o.o),o.g0.copy(this.deckPos),n.pulse(o,.4,25);return}if(g==="fader"){o.hold=Qi.FADER,o.t1=this.t,o.hn=0,o.gz=c?l.z:o.kind===3&&o.hasGrip?this.local(o.grip,this.v3).z:o.tz,o.ref=c?1:o.kind===3&&o.hasGrip?2:0,o.val=this.capOf(i.Bk),o.fz=o.gz,o.vz=0,n.pulse(o,.3,15);return}!e&&g&&g!=="bar"?this.act(g,o,a):n.pulse(o,.06,8);return}if(e)return;let f=n.slots;for(let g of f)if(g!==o&&g.src&&g.src.handedness===r.handedness&&this.t-g.t0<.08&&g.t0>0)return;o.t0=this.t,this.fireTap(o,a)}up(t){let e=this.hands.find(t.inputSource);if(e){if(e.hold===Qi.FADER&&e.kind>1&&e.hn>8&&Math.abs(e.vz)<.12){let n=this.cued(),i=(e.hn-6)%8;n&&this.api.pitchTo(e.hist[i])}e.hold=0}}dropAll(){for(let t of this.hands.slots)t.hold=0}fireTap(t,e){this.stats.taps++,this.aimSlot=t;let n=this.S.score;this.pend=null,this.api.tap(e),this.drain(),this.aimSlot=null,this.S.score>n&&this.hands.pulse(t,this.pq.q===2?.55:.3,this.pq.down?45:25)}press(t){let e=this.api,n=e.$;this.panel.hot=-1,t==="start"||t==="quick"?(this.night&&(this.night.lit=!1),n(t==="quick"&&n("msQuick")?"msQuick":"msStart").click()):t==="again"?(this.fin=null,this.fire.clear(),n("msAgain").click()):t==="resume"?e.resume():t==="leave"&&this.leave()}capOf(t){let e=this.S,n=t===e.Bk?e.idx+1:e.idx,i=this.api.LV(n).pitch;return te((t.rate-1)/i,-1.15,1.15)}hold(t,e){let n=this.S,i=this.api;if(t.hold===Qi.MOVE){let f=t.hasGrip?t.grip:t.o,g=this.near2(t)?1:1.6;this.deckPos.set(t.g0.x+(f.x-t.h0.x)*g,te(t.g0.y+(f.y-t.h0.y)*g,.35,1.7),t.g0.z+(f.z-t.h0.z)*g);let x=this.head.x-this.deckPos.x,m=this.head.z-this.deckPos.z;Math.hypot(x,m)>.15&&(this.deckYaw=Math.atan2(x,m)),this.deckSet(),this.stageSet();return}if(t.hold!==Qi.FADER)return;let r=this.cued();if(!r||!t.ok){t.hold=0;return}let o;if(t.ref===1)o=t.kind===2&&t.hasGrip?this.local(t.grip,this.v3).z:t.tipL.z;else if(t.ref===2)o=this.local(t.grip,this.v3).z;else{let f=this.v1.copy(t.o).applyMatrix4(this.inv),g=this.v2.copy(t.d).transformDirection(this.inv);if(g.y>-.02)return;o=te(f.z-f.y/g.y*g.z,-.6,.6),t.tz=o,t.cur.copy(t.o).addScaledVector(t.d,-f.y/g.y)}if(t.kind>1&&this.t-t.t1<.09){t.gz=o;return}let a=(o-t.gz)/Math.max(e,.004);t.gz=o,t.vz+=(a-t.vz)*(1-Math.exp(-e*22));let l=i.LV(n.idx+1).pitch,c=te(.4*.08/l,.16,.4),h=c+(1-c)*kn((Math.abs(t.vz)-.035)/.16);t.val=te(t.val+t.vz*e*h/ht.FL,-1,1);let u=Math.round((1+t.val*l)*r.tr.bpm*20)/20;if(n.A&&i.LV(n.idx+1).help){let f=i.bpmOf(n.A);Math.abs((1+t.val*l)*r.tr.bpm-f)<.4&&(u=f)}i.pitchTo(u/r.tr.bpm);let p=Math.floor(u);if(p!==this.bpmWas&&(this.bpmWas&&this.hands.pulse(t,.1,6),this.bpmWas=p),n.A&&i.LV(n.idx+1).help){let f=Math.abs(i.bpmOf(r)-i.bpmOf(n.A))<=i.CFG.LOCK;f&&!this.lockWas&&this.hands.pulse(t,.7,22),this.lockWas=f}}near2(t){return t.tipOk&&Math.abs(t.tipL.x)<.7&&Math.abs(t.tipL.z)<.4&&Math.abs(t.tipL.y)<.2}touch(t){if(!t.tipOk||!t.ok||this.panel.on){t.lastOk=!1;return}let e=t.tipL,n=t.last;if(t.lastOk&&!t.hold)for(let i=0;i<3;i++){let r=i===0?ht.DROP:i===1?ht.CUE:ht.PAUSE,o=i?.0095:.0232,a=r.r+(i?.006:.004);Math.hypot(e.x-r.x,e.z-r.z)>a||(n.y>=o-.002&&e.y<o-.002&&n.y-e.y<.25?this.act(i===0?"drop":i===1?"cue":"pause",t,this.api.heard()):e.y<o&&e.y>-.02&&(this.decks.pressTo[i]=te((o-e.y)/.008,0,1),this.relT=this.t+.03))}n.copy(e),t.lastOk=!0}flashOK(t){if(this.reduce)return!1;let e=this.flash;for(let i=0;i<3;i++)if(Math.abs(t-e[i])<.3)return!1;let n=e[this.fi];return t-n<1.05?!1:(e[this.fi]=t,this.fi=(this.fi+1)%3,!0)}glow(t,e,n,i,r,o){let a=0;for(let c=1;c<3;c++)this.lt[c]<this.lt[a]&&(a=c);this.lt[a]=t,this.la[a]=o*(this.reduce?.4:1);let l=this.v3.set(e-this.head.x,n-this.head.y,i-this.head.z).normalize();Vt.uFDir.value[a].copy(l),this.lc[a][0]=r[0],this.lc[a][1]=r[1],this.lc[a][2]=r[2]}launch(t,e,n,i,r,o,a){let l=this.t,c=this.ar,h=c?.098:1,u=Math.random;if(a=(a||(r?62:54)+u()*16)*h,this.ufo.state==="beam"){this.atUfo(t,n,i,o,h);return}let p,f=i,g=Mr,x=(o===2?17:10.5)*(r?1.18:1),m=2.1,d=0;this.perf&&this.perf%16===0&&o===2?(p=$t.SHAPE,d=gr.VIOLIN,f=[1,.86,.56],g=le,x=15,m=2.8):this.perf&&this.perf%16===8&&o===2?(p=$t.SHAPE,d=gr.HEART,f=le,g=mr,x=11,m=2.6):r?(this.gk=(this.gk||0)+1,o===2&&this.gk%2?(p=$t.WILLOW,f=hc,g=Rs,x*=1.12,m=3.3):(p=$t.CHRYS,f=[1,.6,.17],g=Rs,m=2.5)):(this.kindK=(this.kindK+1)%5,p=[$t.PEONY,$t.PISTIL,$t.RING,$t.PEONY,$t.CHRYS][this.kindK],g=[ti,De,se,Xi,Mr][this.kindK],o<2&&p===$t.CHRYS&&(p=$t.PEONY));let _=this.head.x+e.x*a,y=this.head.y+e.y*a,v=this.head.z+e.z*a,w=this.flashOK(n);this.fire.add(p,t.x,t.y,t.z,l,_,y,v,n,f,g,x*h,m,h,w,d),this.glow(n,_,y,v,f,(o===2?.62:.34)*(w?1:.5))}atUfo(t,e,n,i,r){let o=this.v2.copy(this.ufo.ship.position),a=Math.random;this.room&&o.applyMatrix4(this.room.matrixWorld),o.x+=(a()-.5)*16*this.ufo.k,o.y+=(a()-.35)*9*this.ufo.k;let l=this.ufo.k*(this.room?1:2.2);this.fire.add(i===2?$t.CHRYS:$t.PEONY,t.x,t.y,t.z,this.t,o.x,o.y,o.z,e,De,Rs,(i===2?26:18)*this.ufo.k,1.3,l,!1,0),this.glow(e,o.x,o.y,o.z,De,.3),this.uhit=e}ambient(t,e){let n=this.t,i=Math.random,r=this.ar,o=r?.098:1,a=Math.max(n,t.at),l=Su(t.col),c=this.v1;if(t.dim){if(this.reduce)return;let y=(i()*190-95)*Math.PI/180,v=(r?62:175+i()*110)*o,w=(r?14+i()*12:9+i()*9)*Math.PI/180;c.set(Math.sin(y)*Math.cos(w),Math.sin(w),-Math.cos(y)*Math.cos(w)),r&&this.turn(c);let E=this.head.x+c.x*v,A=this.head.z+c.z*v;this.fire.add($t.PEONY,E+(i()-.5)*8*o,r?this.deckPos.y-.4:yn+12,A,a,E,this.head.y+c.y*v,A,a+.8,l,Mr,(r?5:9)*o,1.7,(r?.8:1.3)*o,!1,0);return}let h=e%2?1:-1,u=h*(10+e%5*9+i()*6)*Math.PI/180,p=(30+e*7%5*5)*Math.PI/180,f=(58+i()*14)*o;c.set(Math.sin(u)*Math.cos(p),Math.sin(p),-Math.cos(u)*Math.cos(p)),r&&this.turn(c);let g=this.head.x+c.x*f,x=this.head.y+c.y*f,m=this.head.z+c.z*f,d=a+.62,_=this.flashOK(d);this.fire.add([$t.CHRYS,$t.PISTIL,$t.PEONY][e%3],this.head.x+(g-this.head.x)*.85-h*12*o,r?this.deckPos.y:yn+3,this.head.z+(m-this.head.z)*.8,a,g,x,m,d,l,e%2?Mr:mr,15*o,2.3,o,_,0),this.glow(d,g,x,m,l,_?.5:.2)}turn(t){let e=Math.sin(this.deckYaw),n=Math.cos(this.deckYaw),i=t.x,r=t.z;t.x=i*n+r*e,t.z=-i*e+r*n}aim(t){let e=this.v2;t&&t.ok&&!t.table?e.copy(t.d):e.copy(this.dir),t&&t.ok&&e.multiplyScalar(this.ar?6:60).add(t.o).sub(this.head),e.normalize();let n=this.ar?.1:.24;if(e.y<n){let i=Math.hypot(e.x,e.z)||1,r=n+Math.random()*.12,o=Math.sqrt(1-r*r);e.set(e.x/i*o,r,e.z/i*o)}return e}drain(){let t=this.S,e=this.api,n=t.rockets,i=0;for(let l=0;l<n.length;l++){let c=n[l];if(!c.dim&&this.pend){let h=this.pend.n,u=e.ctx(),p=this.aimSlot,f=.5;try{f=e.timeOfBeat(t.M,h+1)+t.lat-u.currentTime}catch{}f<.28&&(f+=e.curB());let g=this.aim(p),x=this.v3;p&&p.ok?x.copy(p.o).addScaledVector(p.d,p.kind===1?.62:.12):x.copy(this.head).addScaledVector(g,.8).setY(this.head.y-.3),this.v1.copy(x),this.launch(this.v1,g,this.t+te(f,.28,.95),Su(c.col),this.pend.down,this.pend.q,0),this.pend=null}else t.midnight&&!c.dim||this.ambient(c,this.shot+i++)}i&&(this.shot+=1),n.length=0,t.sparks.length=0;for(let l=0;l<t.fx.length;l++){let c=t.fx[l];if(c.k==="say")this.say.show(c.text,c.col,e.now()),c.text==="MISS"&&(this.miss=this.t);else if(c.k==="fizzle"){let h=this.aimSlot,u=this.aim(h),p=this.ar?.098:1,f=h&&h.ok?this.v3.copy(h.o).addScaledVector(h.d,h.kind===1?.62:.12):this.v3.set(0,this.head.y-.3,-.8),g=26*p;this.fire.add($t.FIZZLE,f.x,f.y,f.z,this.t,this.head.x+u.x*g,this.head.y+u.y*g,this.head.z+u.z*g,this.t+.5,se,se,10*p,.9,p,!1,0)}}t.fx.length=0;let r=t.words,o=e.now();for(let l=r.length-1;l>=0;l--)o-r[l].t>r[l].life&&r.splice(l,1);let a=r.length?r[r.length-1]:null;a!==this.lastWord&&(this.lastWord=a,a&&(a.text==="HAPPY 2027"?((!this.hap||this.t>this.hapTo)&&(this.hap=this.t),this.hapTo=this.t+7,this.banner.show({text:"",sub:a.sub,col:"#fff",t:a.t+.5,life:7})):this.banner.show(a)))}finale(){let t=this.fin,e=this.t;if(!t)return;let n=e-t.t0,i=Math.random,r=this.ar,o=r?.098:1;if(n>(this.reduce?20:60)){this.fin=null;return}let a=(l,c,h,u,p,f,g,x,m,d)=>{let _=this.v1,y=c*Math.PI/180,v=l*Math.PI/180;_.set(Math.sin(v)*Math.cos(y),Math.sin(y),-Math.cos(v)*Math.cos(y)),r&&this.turn(_),h*=o;let w=this.head.x+_.x*h,E=this.head.y+_.y*h,A=this.head.z+_.z*h,P=e+.75+i()*.2,M=d&&this.flashOK(P);this.fire.add(u,w*.92+(i()-.5)*6*o,r?this.deckPos.y-.5:yn+4,A*.92,e,w,E,A,P,p,f,g*o,x,o,M,m||0),d&&this.glow(P,w,E,A,p,M?.6:.3)};if(!t.a&&n>.15){t.a=1;for(let l=0;l<9;l++)a(l*40,27+l%2*7,74,$t.WILLOW,hc,Rs,21,3.9,0,l===0)}if(!t.b&&n>7.4&&(t.b=1,a(0,31,72,$t.SHAPE,[1,.72,.3],le,17,3.6,gr.YEAR,!0),this.dark=e+4.8),!t.c&&n>12&&(t.c=1,a(0,33,74,$t.SHAPE,[1,.72,.3],le,19,3.6,gr.VIOLIN,!0),this.dark=e+4.8),!t.d&&n>4.2){t.d=1;for(let l=0;l<7;l++)a(-66+l*22,20+l%2*5,82,$t.RING,[le,ti,De,Xi,mr,le,ti][l],se,13,2.2,0,l===3)}if(e>t.next&&this.fire.count<40){let l=(n<9?.3:n<18?.46:1.15)*(this.reduce?4:1);t.next=e+l*(.75+i()*.5),t.i++;let c=i()<.58,h=c?(i()-.5)*104:180+(i()-.5)*220,u=[le,De,ti,Xi,mr,se],p=u[t.i%6],f=[$t.PEONY,$t.CHRYS,$t.PISTIL,$t.WILLOW,$t.PEONY,$t.RING,$t.CHRYS][t.i%7];a(h,17+i()*40,58+i()*42,f,f===$t.WILLOW?hc:p,f===$t.WILLOW?Rs:i()<.5?Mr:u[(t.i+2)%6],13+i()*8,f===$t.WILLOW?3.4:2.4,0,!0)}}hook(t,e,n,i,r){let o=this.S;t==="tap"?(this.pq.q=e,this.pq.down=n,this.pq.n=r,this.pend=this.pq,this.perf=e===2?this.perf+1:0,this.hitT=this.t):t==="stray"?this.perf=0:t==="start"?(this.perf=0,this.fin=null,this.hap=0,this.lastWord=null,this.meetAsked=!1,this.lastC=0,this.dark=0,this.uh=0,this.ufo.reset(),this.fire.clear(),this.night&&(this.night.lit=!1,this.night.on=0),this.bpmWas=0,this.lockWas=!1):t==="beat"?this.night&&!this.meetAsked&&e>=4&&e%4===0&&(this.meetAsked=!0,this.night.beamsMeet(this.t,3.4)):t==="drop"?(e===2&&this.night?(this.night.beamsMeet(this.t,2.6),this.night.raise(this.t+3.2)):e>=0&&this.night&&this.night.raise(this.t+1.4),this.lockWas=!1):t==="midnight"&&(this.fin={t0:this.t,next:this.t+1.2,i:0},this.night&&(this.night.raise(this.t+30),this.night.beamsMeet(this.t+.2,5)))}panels(t){let e=this.S,n=this.T,i=this.api.$,r=this.panel,o=e.phase==="play"?"":e.phase;if(o==="title"&&this.failed&&(o="fail"),o!==this.view){let l=this.view;this.view=o;let c="SCHWARZ ARCADE · SETH SCHWARZ";if(!o)r.hide();else if(o==="title"||o==="fail"){l==="loading"&&!i("msVs").hidden&&!e.ch&&(this.failed=!0);let h=[["fire",n("xr1")],["fader",n("xr2")],["drop",n("xr3")]];this.ar&&h.push(["move",n("xrmove")]),r.show({eye:c,head:"Midnight Set",headPx:this.ar?132:158,lines:[n(this.failed?"loadfail":this.ar?"xrleadar":"xrlead")],rows:h,note:this.ar?n("xrroom"):"",btns:i("msQuick")?[["start",n("start"),!0],["quick",n("f31q")],["leave",n("xrleave")]]:[["start",n("start"),!0],["leave",n("xrleave")]]}),this.failed=!1,o==="title"?this.view="title":this.view="title"}else o==="loading"?(r.show({eye:c,head:"Midnight Set",headPx:158,lines:[n("loading")],btns:[]}),r.m.uniforms.uGo.value=0):o==="paused"?r.show({eye:c,head:n("paused"),headPx:190,lines:[],score:String(e.score),btns:[["resume",n("resume"),!0],["leave",n("xrleave")]]}):o==="end"&&r.show({eye:n("result"),head:e.won?n("endwin"):n("endlost"),headPx:e.won?176:96,headCol:e.won?"#FFD36B":"#fff",score:String(e.score),best:e.newBest?n("newbest"):"",lines:[i("msEndL").textContent],stats:i("msEndD").textContent,btns:[["again",n("xragain"),!0],["leave",n("xrleave")]]})}if(o==="loading"){let l=parseFloat(i("msProg").style.width)/100||0,c=r.m.uniforms.uGo;c.value+=(l-c.value)*(1-Math.exp(-t*8))}let a=-1;if(r.on){for(let l of this.hands.slots)if(l.src&&l.pu>=0){let c=r.at(l.pu,l.pv);c>=0&&(a=c)}}a!==r.hot&&a>=0&&this.hands.pulse(this.hands.main,.12,8),r.hot=a,r.update(t)}frame(t,e){if(this.ended||!e)return;let n=performance.now();try{this.step(e,this.still||n/1e3),this.errors=0}catch(a){if(window.console&&console.error("[ms xr]",a),this.stats.err=String(a&&a.stack||a),++this.errors>30){this.leave();return}}this.r.render(this.scene,this.cam);let i=performance.now()-n,r=this.stats,o=this.r.info.render;r.n++,r.js+=i,i>r.max&&(r.max=i),r.calls=o.calls,o.calls>r.callsMax&&(r.callsMax=o.calls),r.tris=o.triangles,r.pts=o.points}step(t,e){let n=this.S,i=this.api,r=te(e-this.last,.001,.1);if(this.last=e,this.t=e,!this.placed&&!this.recentre(t))return;let o=t.getViewerPose(this.ref);if(o){let d=o.transform.matrix;this.head.set(d[12],d[13],d[14]),this.look.set(-d[8],-d[9],-d[10])}if(n.phase!=="play"){let d=this.placed&&!this.ar&&(Math.hypot(this.head.x,this.head.z)>.55||this.look.z>-.1&&Math.abs(this.look.y)<.7||Math.abs(this.head.y-this.eye)>.28);this.offT=d?this.offT+r:0,this.offT>1.3?(this.fadeTo=0,this.fade<.03&&(this.recentre(t),this.offT=0,this.fadeTo=1)):this.fadeTo=1}else this.fadeTo=1,this.offT=0;if(this.fade+=(this.fadeTo-this.fade)*(1-Math.exp(-r*(this.fadeTo?3:14))),Vt.uFade.value=this.fade>.995?1:this.fade,i.step(),this.hands.poll(this.s,t,this.ref),this.relT&&e>this.relT){let d=this.decks.pressTo;d[0]=d[1]=d[2]=0,this.relT=0}for(let d of this.hands.slots)d.src&&(this.feel(d),d.hold&&this.hold(d,r),this.touch(d),this.stick(d,r));this.drain(),this.finale(),this.panels(r);let a=i.ctx(),l=n.phase==="play",c=a?a.currentTime-n.lat:0;if(l){this.est+=r;let d=c-this.est;Math.abs(d)>.05?this.est=c:this.est+=d*.12}let h=n.phase!=="title"&&n.phase!=="loading"&&a&&n.M&&n.M.segs.length?i.setBeat(l?this.est:c):-9;this.p=h;let u=h-Math.floor(h),p=h>-4&&l,f=p?Math.pow(1-u,3)*(this.reduce?.4:1):0;Vt.uTime.value=e%3600,Vt.uBeat.value=p?h:0,Vt.uPulse.value=f;for(let d=0;d<3;d++){let _=e-this.lt[d],y=_<0?0:this.la[d]*kn(_/.1)*Math.exp(-Math.max(0,_-.06)*2.5);Vt.uFCol.value[d].set(this.lc[d][0]*y,this.lc[d][1]*y,this.lc[d][2]*y)}{let d=null;if(window.__ms08&&(this.ufo.state||e-this.uT>.1)&&n.phase!=="title"){this.uT=e;try{d=window.__ms08.state(),this.gone8=d.gone,d=d.u}catch{}}else this.ufo.state||(d=null);if(d&&d.state!==this.ufo.state&&d.state==="beam"&&this.banner.show({text:this.T("ufosave"),sub:this.T("how7"),col:"#FFD36B",t:i.now(),life:4.6}),d&&d.state==="beam"&&d.hits!==this.uh&&(this.uh=d.hits,d.hits&&this.say.show(d.hits+" / "+d.need,"#FFD36B",i.now())),this.uhit&&e>this.uhit&&(this.ufo.hit(),this.uhit=0),(l||!d||d.state!=="beam")&&this.ufo.update(r,e,d,i.curB(),this.head,this.reduce),this.night)this.night.gone=this.ufo.lost&&!this.ufo.busy&&this.ufo.lift>.9&&!n.midnight,this.night.gold2=this.ufo.gold,n.midnight&&this.ufo.lost&&(this.ufo.reset(),this.ufo.gold=1);else{let _=this.neon.material.uniforms,y=this.ufo.busy||this.ufo.state==="saved"||n.midnight&&n.phase!=="title"?1:0;_.uOn.value+=(y-_.uOn.value)*(1-Math.exp(-r*3)),_.uGold.value=this.ufo.gold,this.neon.visible=_.uOn.value>.01,n.midnight&&this.ufo.lost&&this.ufo.reset()}}this.visual(r,e,h,u,p,f);let g=this.r.xr.getCamera(),x=g.cameras&&g.cameras[0],m=x&&x.viewport?x.viewport.w/2:900;if(this.night&&this.night.px(m),this.fire.update(e,m),this.hands.draw(r,this.head,this.decks.mat.uniforms.uExt.value),this.warm<3){this.warm||(this.fire.add($t.PEONY,0,-900,0,e-1,0,-900,0,e-.2,se,se,1,.4,1,!1,0),this.fire.update(e,m)),this.warm++;for(let d of[this.banner.o,this.big.o,this.say.o,this.ring,this.ufo.group,this.ufo.bo,this.ufo.logo,this.hands.hand,this.hands.rays,this.hands.bows[0],this.hands.bows[1]])d.visible=!0}else this.warm===3&&(this.warm=4,this.ufo.group.visible=!1,this.neon&&(this.neon.visible=!1))}stick(t,e){let n=t.src.gamepad;if(!n||!n.axes||n.axes.length<4||!this.cued())return;let i=n.axes[3];if(Math.abs(i)<.55){t.stick=0;return}t.stick<=0?(this.api.nudge(i>0?.1:-.1),this.hands.pulse(t,.12,8),t.stick=t.stick===0?.32:.09):t.stick=Math.max(1e-4,t.stick-e),t.stick===1e-4&&(t.stick=-1)}visual(t,e,n,i,r,o){let a=this.S,l=this.api,c=this.decks,h=this.lamp,u=l.CFG,p=this.cued(),f=a.phase==="play",g=a.A,x=a.Bk,m=this.ar,d=g?g.side:0;if(a.xf&&x){let H=te((l.ctx().currentTime-a.xf.from)/(a.xf.to-a.xf.from),0,1);d=g.side+(x.side-g.side)*H}let _=d<.5?0:1;this.st.xf=d,this.st.grab=!1;for(let H of this.hands.slots)H.hold===Qi.FADER&&(this.st.grab=!0);let y=l.SEQ,v=a.startIdx||0,w=a.phase==="title"||a.phase==="loading",E=0,A=se,P=!1;if(p&&g){E=l.bpmOf(p)-l.bpmOf(g);let H=Math.abs(E),at=l.LV(a.idx+1).help;P=H<=u.LOCK,A=at?P?Xi:H<=u.CLOSE?De:ou:se}let M=p?l.LV(a.idx+1).help:0,b=!!p&&n>=(u.DROP_FROM-.25)*4&&!!g;for(let H=0;H<2;H++){let at=g&&g.side===H?g:x&&x.side===H?x:null,lt=w?y[v+H]:null,zt=at?at.tr:lt?lt.tr:null,Ee=0;at&&at.on&&at.tr.buf&&l.ctx()&&(Ee=l.posOf(at,l.ctx().currentTime)/at.tr.buf.duration),c.put(H,at,zt?zt.xrImg:null,Ee),this.st.cap[H]=at?this.capOf(at):0;let L=p&&p.side===H;this.st.mark[H]=L&&M>1&&g?(l.bpmOf(g)/p.tr.bpm-1)/l.LV(a.idx+1).pitch:-9,h(Ct.CAP+H,L?A:se,L?P?1.6:1.1+1.1*o:.16),h(Ct.MARK+H,Xi,L&&M>1?1.1:0),c.off[Ct.MARK+H].y=L&&M>1?0:-.01,h(Ct.LOCK+H,L&&M&&P?Xi:se,L&&M&&P?1.5:.035),h(Ct.LIVE+H,f||a.phase==="paused"?_===H&&at?De:L?le:se:le,f||a.phase==="paused"?_===H&&at?.62:L?.55+.5*o:.03:.22)}let I=(Math.floor(n)%4+4)%4;for(let H=0;H<4;H++)h(Ct.LED+H,H===0?De:le,r&&I===H?.35+1.3*(1-i):.05);let O=b&&(I===3||I===0);h(Ct.DROP,se,b?.95+.75*o*(O?1:.35):f?.16:.3),h(Ct.RING,b?I===0?De:se:le,b?.3+1.2*o:f?.12:.3);{let H=this.hype&&this.hype.fever&&f;this.fev=(this.fev||0)+((H?1:0)-(this.fev||0))*(1-Math.exp(-t*5));let at=this.fev,lt=.75+.55*o;c.glow[Ct.EDGE].set((le[0]+(De[0]-le[0])*at)*lt,(le[1]+(De[1]-le[1])*at)*lt,(le[2]+(De[2]-le[2])*at)*lt)}let z=window.__ms10&&p?this.cueOn:!1;if(h(Ct.CUE,z?se:se,z?6:p?2.2:.5),h(Ct.PAUSE,se,f?2:.5),h(Ct.BAR,se,.55),c.update(t,this.st),e-this.dispT>.1){this.dispT=e,this.cueOn=!1;try{window.__ms10&&p&&(this.cueOn=window.__ms10.state().on)}catch{}this.hype=null;try{window.__ms7&&(this.hype=window.__ms7.state())}catch{}this.show(n,p,E,M,b,_,d)}let k=l.now();this.banner.update(k);let X=this.big,W=!1;if(a.countFrom!==null&&!a.midnight&&n>=a.countFrom&&(f||a.phase==="paused")){let H=u.COUNT-Math.floor(n-a.countFrom);H>=1?(W=!0,X.number(H,1-i*.55,this.bigK*(1+(this.reduce?0:(1-kn(i*3))*.1)),H<=3?[.894,0,.486]:[1,1,1]),H!==this.lastC&&(this.lastC=H,this.countRocket(H))):X.off()}else if(this.hap&&e<this.hapTo){let H=e-this.hap;W=!0,X.happy(te(Math.min(H/.25,(this.hapTo-e)/.8),0,1),this.bigK*.47*(this.reduce?1:1+.05*kn(H/7)),H<.6?[1,1,1]:[1,.83,.42])}else X.off();let j=this.hands,F=j.main;if(!F.src||!F.ok){F=null;for(let H of j.slots)H.src&&H.ok&&H.kind!==3&&(F=H);F&&(j.main=F)}else if(F.table||F.near){for(let H of j.slots)if(H!==F&&H.src&&H.ok&&H.kind!==3&&!H.table&&!H.near){F=H;break}}let $=this.v1,nt=14;if(F&&F.kind!==3&&!F.table&&!F.near){if($.copy(this.aim(F)),F.d.y<.08){let H=Math.hypot($.x,$.z)||1;$.set($.x/H*.955,.295,$.z/H*.955)}}else if(F||this.look.y<-.35)$.set(0,.27,-.963),m&&this.turn($),nt=5;else{$.copy(this.look);let H=Math.hypot($.x,$.z)||1,at=te($.y-.1,.13,.85),lt=Math.sqrt(1-at*at);$.set($.x/H*lt,at,$.z/H*lt),nt=3.2}this.dir.lerp($,1-Math.exp(-t*nt)).normalize();let gt=m?2.7:30,Pt=m?.09:1,Xt=this.ring,Ht=Xt.material.uniforms;Xt.position.copy(this.head).addScaledVector(this.dir,gt),Xt.lookAt(this.head),Xt.scale.setScalar(6.4*Pt);let Nt=r&&!W;Ht.uA.value+=((Nt?.92:0)-Ht.uA.value)*(1-Math.exp(-t*8)),Xt.visible=Ht.uA.value>.01,Ht.uPh.value=i,Ht.uGold.value=I===3?1:0,Ht.uHit.value=this.hitT?Math.exp(-(e-this.hitT)*7):0,Ht.uDark.value=m?.8:.35,Nt&&n>=0&&a.hits<3&&k-this.say.t0>2.3&&this.say.show(this.T("ph_tap"),"#FFFFFF",k,2.1);let Y=this.say.update(k),J=this.say.o;if(J.visible&&(J.position.copy(Xt.position),J.position.y-=(4.4-Y*1.4)*Pt,J.quaternion.copy(Xt.quaternion),J.scale.setScalar(1.75*Pt)),this.night){let H=this.clock(n);this.night.update(e,t,n,y[Math.min(a.idx,y.length-1)].lv,a.phase==="title"||a.phase==="loading"?42:a.crowd,f,W||e<this.dark?2:this.banner.w&&this.banner.o.visible?1:0,a.countFrom!==null&&!a.midnight,H,this.hype&&this.hype.fever)}if(m){let H=this.blend==="alpha-blend"?f?.47:a.phase==="title"?.12:.28:0;this.veil+=(H-this.veil)*(1-Math.exp(-t*1.4)),this.vm.uniforms.uA.value=this.veil,this.veilO.visible=this.veil>.01}}countRocket(t){if(this.reduce)return;let e=this.ar,n=e?.098:1,i=this.v1;for(let r of[-1,1]){let o=r*(34+(10-t)*2.2)*Math.PI/180,a=.42;i.set(Math.sin(o)*Math.cos(a),Math.sin(a),-Math.cos(o)*Math.cos(a)),e&&this.turn(i);let l=66*n,c=this.head.x+i.x*l,h=this.head.y+i.y*l,u=this.head.z+i.z*l;this.fire.add($t.CHRYS,c,e?this.deckPos.y-.4:yn+4,u,this.t,c,h,u,this.t+this.api.curB(),t<=3?le:De,Rs,(7+(10-t)*.5)*n,1.6,n*.9,!1,0)}}clock(t){let e=this.S;if(e.midnight)return 0;let n=e.phase==="title"||e.phase==="loading"||!e.M?null:this.api.clock(t);return!n||n===this.ck?this.cv0===void 0?22:this.cv0:(this.ck=n,this.cv0=+n.slice(0,2)+ +n.slice(3,5)/60+ +n.slice(6,8)/3600,this.cv0)}show(t,e,n,i,r,o,a){let l=this.S,c=this.api,h=this.d;if(l.phase==="title"||l.phase==="loading"||!l.A){this.key!=="idle"&&(this.key="idle",this.disp.idle());return}let u=l.A.side===0?l.A:l.Bk&&l.Bk.side===0?l.Bk:null,p=l.A.side===1?l.A:l.Bk&&l.Bk.side===1?l.Bk:null,f=l.startIdx||0,g=l.endIdx>=0?l.endIdx:c.SEQ.length-1,x=c.SEQ[l.idx+1];if(h.a=u?c.bpmOf(u).toFixed(1):"",h.b=p?c.bpmOf(p).toFixed(1):"",h.an=u?u.tr.t:"",h.bn=p?p.tr.t:"",h.live=o,h.cued=!!e,h.diff=e?Math.round(n*100)/100:0,h.help=i,h.hour=c.LV().name,h.clock=c.clock(t),h.n=Math.min(l.idx,g)-f+1,h.of=g-f+1,h.score=String(l.score).replace(/\B(?=(\d{3})+(?!\d))/g," "),h.mult=l.mult,h.streak=l.streak,h.crowd=Math.round(l.crowd),h.next=x&&l.idx<g?x.tr.t:"",h.can=r,h.left=e?Math.max(0,Math.ceil((r?c.LV().dropTo:c.CFG.DROP_FROM)*4-t)):0,h.xf=!!l.xf,h.vs="",h.fever=!!(this.hype&&this.hype.fever),h.hype=this.hype?Math.round((h.fever?1:this.hype.hype)*10):-1,l.ch){let d,_=l.score,y=l.ch.score;if(l.ch.g&&l.pts)for(_=y=0,d=0;d<=Math.min(l.idx,c.SEQ.length-1);d++)_+=l.pts[d],y+=l.ch.g[d];h.vsUp=_>=y,h.vs="VS "+l.ch.ini+"  "+(_>=y?"+":"−")+Math.abs(_-y)}let m=h.a+h.b+h.an+h.bn+h.live+h.cued+h.help+h.clock+h.n+h.score+h.mult+h.streak+h.crowd+h.can+h.left+h.xf+h.vs+h.hype+h.fever;m!==this.key&&(this.key=m,this.disp.draw(h))}};window.MSXR={enter(s,t,e){let n=new uc(s,t,e);return window.__msxr=n,n.start().then(()=>n,i=>{throw n.finish(),i})}};})();
