import{a as c,j as o}from"./styles-C0UNl7sC.js";/**
 * @license lucide-react v1.7.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l=[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]],y=c("redo-2",l),i={up:"↑",right:"→",down:"↓",left:"←"};function x({markers:s,coord:n,collected:a=[]}){if(!s)return null;const t=e=>e.x===n.x&&e.y===n.y,r=s.badges.filter(e=>t(e.coord)),d=r.find(e=>!a.includes(e.id))??r[0],p=s.doors.filter(e=>t(e.coord));return o.jsxs("span",{className:"prototype-cell-markers","aria-hidden":"true",children:[s.spawn&&t(s.spawn)?o.jsx("span",{className:"prototype-spawn",children:"⚑"}):null,s.resetSpawn&&t(s.resetSpawn)?o.jsx("span",{className:"prototype-reset-spawn",children:"↺"}):null,d?o.jsx("span",{className:`prototype-badge ${a.includes(d.id)?"is-collected":""}`,children:"✦"}):null,p.map(e=>o.jsx("span",{className:`prototype-door prototype-door--${e.direction}`,children:i[e.direction]},e.direction))]})}export{x as P,y as R};
