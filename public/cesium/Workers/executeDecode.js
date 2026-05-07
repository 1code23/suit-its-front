/**
 * @license
 * Cesium - https://github.com/CesiumGS/cesium
 * Version 3.2.6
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

import{a as I}from"./chunk-ENW5HZZO.js";import{a as f,b as E}from"./chunk-NG3HTK52.js";import"./chunk-SJCSLOKE.js";import"./chunk-GD42S4EG.js";import"./chunk-T7LSD4X6.js";import"./chunk-AOZTTEJL.js";function T(o,l){return q(o,l)}function q(o,l){let a,i,y;if(!a){a=[],i=[],y=[];let u=new Float32Array(o.positions),c=new Float32Array(o.normals),m=new Uint16Array(o.indices);for(let s=0;s<m.length;s+=3){let g=new f(m[s],m[s+1],m[s+2]);y.push(g)}for(let s=0;s<u.length;s+=3)a.push(u[s]),a.push(u[s+1]),a.push(u[s+2]);for(let s=0;s<c.length;s+=2){let g=new E(c[s],c[s+1]),p=new f(g.x,g.y,1-Math.abs(g.x)-Math.abs(g.y));p.z<0&&(p.x=(1-Math.abs(p.x))*(p.x>=0?1:-1),p.y=(1-Math.abs(p.y))*(p.y>=0?1:-1)),i.push(p)}let v=L({positions:a,normals:i,indices:y}),n=v.edge,A=v.mergeVertices;return l.push.apply(l,n),l.push.apply(l,A),{edge:n,mergeVertices:A}}}function L(o){let l={},a=[],i=[],y=[],u={},c,v=Math.pow(10,4),n,A,h,s,g,p=[];for(n=0;n<o.positions.length/3;n++){let e=o.positions[3*n],t=o.positions[3*n+1],d=o.positions[3*n+2],M=o.normals[n];c=`${Math.round(e*v)}_${Math.round(t*v)}_${Math.round(d*v)}`,l[c]===void 0?(l[c]=n,a.push(e),a.push(t),a.push(d),y.push(M),i[n]=a.length/3-1,u[a.length/3-1]||(u[a.length/3-1]=[n]),u[a.length/3-1].push(n)):(i[n]=i[l[c]],u[i[l[c]]]||(u[i[l[c]]]=[]&&console("bucunzai")),u[i[l[c]]].push(n))}let B=[],r=[],z=[],P=[];for(n=0,s=0,A=o.indices.length;n<A;n++,s++){h={a:o.indices[n].x,b:o.indices[n].y,c:o.indices[n].z},h.a=i[h.a],h.b=i[h.b],h.c=i[h.c];let e=[h.a,h.b,h.c];for(let t=0;t<3;t++)if(e[t]===e[(t+1)%3]){z.push(n);break}P.push(h)}for(n=z.length-1;n>=0;n--){let e=z[n];for(P.splice(e,1),s=0,g=p.length;s<g;s++)p[s].splice(e,1)}let _=[];for(let e=0;e<P.length;e++)_.push(P[e]);for(let e=0;e<a.length/3;e++){let t=a[3*e],d=a[3*e+1],M=a[3*e+2],$=y[e];r.push(t),r.push(d),r.push(M),B.push($)}o._normals=B,o._indices=_,o._positions=r,o.changes=i,o.changesPos=u,Math.DEG2RAD=Math.PI/180;let R=Math.cos(Math.DEG2RAD*50);o.faceNormals=[];let b=[0,0],w={},N,k;c=null;let F=["a","b","c"],D=[];for(let e=0;e<_.length;e++){let t=_[e],d=new f(r[3*t.a],r[3*t.a+1],r[3*t.a+2]),M=new f(r[3*t.b],r[3*t.b+1],r[3*t.b+2]),$=new f(r[3*t.c],r[3*t.c+1],r[3*t.c+2]),x=new f,j=new f;f.subtract($,M,x),f.subtract(d,M,j),f.cross(x,j,x);try{f.normalize(x,x)}catch{}o.faceNormals.push(x.clone());let G={a:t.a,b:t.b,c:t.c,faceNormal:x.clone()};D.push(G)}for(let e=0;e<D.length;e++){let t=D[e];for(let d=0;d<3;d++)N=t[F[d]],k=t[F[(d+1)%3]],b[0]=Math.min(N,k),b[1]=Math.max(N,k),c=`${b[0]},${b[1]}`,w[c]===void 0?w[c]={index1:b[0],index2:b[1],face1:e,face2:void 0}:w[c].face2=e}let V=[];for(c in w)if(w.hasOwnProperty(c)){let e=w[c];(e.face2===void 0||f.dot(D[e.face1].faceNormal,D[e.face2].faceNormal)<=R)&&(V.push(e.index1),V.push(e.index2))}let U=new Uint16Array(V).buffer,C=new Float32Array(r).buffer;return o.edge=U,o.mergeVertices=C,o}var S=I(T);export{S as default};
