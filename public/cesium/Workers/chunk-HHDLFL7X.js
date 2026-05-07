/**
 * @license
 * Cesium - https://github.com/CesiumGS/cesium
 * Version 3.1.6
 *
 * Copyright 2011-2022 Cesium Contributors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * Columbus View (Pat. Pend.)
 *
 * Portions licensed separately.
 * See https://github.com/CesiumGS/cesium/blob/main/LICENSE.md for full licensing details.
 */

import{b as B,d as w}from"./chunk-7IJZHCBE.js";import{a as U}from"./chunk-EXJTNTK3.js";import{e as y}from"./chunk-KVIGKSOD.js";function h(r){this.buffer=r,this.int32Array=new Uint32Array(r),this.offset=0}h.prototype.getUint32=function(){let r=this.int32Array[this.offset/4];return this.offset+=4,r};h.prototype.getUint16Array=function(r){let n=new Uint16Array(this.buffer,this.offset,r);return this.offset+=Uint16Array.BYTES_PER_ELEMENT*r,n};h.prototype.getUint32Array=function(r){let n=new Uint32Array(this.buffer,this.offset,r);return this.offset+=Uint32Array.BYTES_PER_ELEMENT*r,n};h.prototype.getFloat32Array=function(r){let n=new Float32Array(this.buffer,this.offset,r);return this.offset+=Float32Array.BYTES_PER_ELEMENT*r,n};var F=h;var g={};g.parseGeometry=function(r){let n={attributes:{position:void 0,normal:void 0,st:void 0},indices:void 0,groups:[],primitiveType:B.TRIANGLES},i=n.attributes,t=new F(r);t.getUint32(),i.position=new w({componentDatatype:U.FLOAT,componentsPerAttribute:3,values:t.getFloat32Array(t.getUint32())}),i.normal=new w({componentDatatype:U.FLOAT,componentsPerAttribute:3,values:t.getFloat32Array(t.getUint32())});let s=t.getUint32();s&&(i.st=new w({componentDatatype:U.FLOAT,componentsPerAttribute:2,values:t.getFloat32Array(s)}));let a=t.getUint32()===0,c=t.getUint32(),l;a?l=t.getUint16Array(c):l=t.getUint32Array(c),n.indices=l,a&&c%2&&(t.offset+=2);let u=n.groups;for(let f=0,o=t.getUint32();f<o;f++)u.push({start:t.getUint32(),count:t.getUint32(),materialIndex:t.getUint32()});return n};g.writeOglBuffer=function(r){let n=r.attributes.position,i=n.values.length/n.componentsPerAttribute,t=r.indices.length,s=y(r.attributes.st),a=T(i,t,s);return a=G(r,0,i,t,a),a};g.spliceBuffer=function(r){let n=[],i=g.parseGeometry(r),t=i.groups,s=t.length,a=i.attributes;if(s===1)return n.push(r),n;let c=g.getVertexCountByGroup(r),l=y(a.st);for(let u=0;u<s;u++){let f=c[u],o=t[u].count,e=T(f,o,l);e=G(i,u,f,o,e),n.push(e)}return n};g.getVertexCountByGroup=function(r){let n=[],i=g.parseGeometry(r),t=i.indices,s=i.groups,a=s.length,c,l,u,f={},o,e;for(let A=0;A<a;A++){c=s[A],l=c.start,u=c.count,o=0,f={};for(let p=0;p<u;p++)e=t[l+p],f[e]===void 0&&(f[e]=++o);n.push(o)}return n};function T(r,n,i){let t=0;t+=4,t+=4,t+=r*3*4,t+=4,t+=r*3*4,t+=4,i&&(t+=r*2*4);let s=!1;return r<65536&&(s=!0),t+=4,t+=4,t+=s?n*2:n*4,s&&n%2===1&&(t+=2),t+=4,t+=4,t+=4,t+=4,new ArrayBuffer(t)}function E(r,n,i,t,s,a){let c=-1;a=a||{};let l=n.start,u=n.count,f;for(let o=0;o<u;o++)if(f=r[l+o],a[f]===void 0){a[f]=++c;for(let e=0;e<s;e++)t[c*s+e]=i[f*s+e]}}function G(r,n,i,t,s){let a=r.groups[n],c=a.start,l=a.materialIndex,u=r.attributes,f=r.indices,o=new Uint32Array(s),e=0;e+=4,o[e/4]=i*3,e+=4;let A={},p=new Float32Array(s,e,i*3);E(f,a,u.position.values,p,3,A),e+=i*3*4,o[e/4]=i*3,e+=4,p=new Float32Array(s,e,i*3),E(f,a,u.normal.values,p,3),e+=i*3*4,o[e/4]=y(u.st)?i*2:0,e+=4,y(u.st)&&(p=new Float32Array(s,e,i*2),E(f,a,u.st.values,p,2),e+=i*2*4);let d=!1;o[e/4]=1,i<65536&&(o[e/4]=0,d=!0),e+=4,o[e/4]=t,e+=4,d?p=new Uint16Array(s,e,t):p=new Uint32Array(s,e,t);for(let m=0;m<t;m++)p[m]=A[f[c+m]];return e+=d?t*2:t*4,d&&t%2===1&&(e+=2),o[e/4]=1,e+=4,o[e/4]=0,e+=4,o[e/4]=t,e+=4,o[e/4]=l,e+=4,s}var _=g;export{_ as a};
