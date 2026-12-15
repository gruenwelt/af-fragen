import{$ as e,A as t,B as n,E as r,G as i,I as a,J as o,K as s,M as c,O as l,Q as u,R as d,T as ee,Tt as f,U as p,Y as m,_ as h,bt as g,ct as _,d as v,dt as y,ft as b,g as x,i as S,it as C,j as w,k as T,pt as E,q as D,r as O,rt as k,st as A,t as j,u as te,ut as M,v as N,w as P,x as F,yt as ne,z as I}from"./D1rkrmgp.js";import{i as re,o as ie}from"./B9WVpL8x.js";import"./B26Np__f.js";import{n as ae}from"./xf2qs_kH.js";function L(e){let t=e-1;return t*t*t+1}function R(e){let t=typeof e==`string`&&e.match(/^\s*(-?[\d.]+)([^\s]*)\s*$/);return t?[parseFloat(t[1]),t[2]||`px`]:[e,`px`]}function z(e,{delay:t=0,duration:n=400,easing:r=L,x:i=0,y:a=0,opacity:o=0}={}){let s=getComputedStyle(e),c=+s.opacity,l=s.transform===`none`?``:s.transform,u=c*(1-o),[d,ee]=R(i),[f,p]=R(a);return{delay:t,duration:n,easing:r,css:(e,t)=>`
			transform: ${l} translate(${(1-e)*d}${ee}, ${(1-e)*f}${p});
			opacity: ${c-u*t}`}}var B=n(`<button> </button>`),V=n(`<div role="dialog" tabindex="-1"><div class="bar svelte-1yaxwag"><button class="handle svelte-1yaxwag"><span aria-hidden="true" class="svelte-1yaxwag">⠿</span> </button> <button class="svelte-1yaxwag">×</button></div> <output class="svelte-1yaxwag"><small class="svelte-1yaxwag"> </small> </output> <div class="keys svelte-1yaxwag"></div></div>`),H=n(`<button><svg width="22" height="24" viewBox="0 0 22 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.85" style="transform: translateX(-2px)" aria-hidden="true"><rect x="3" y="2" width="16" height="20" rx="3"></rect><path d="M6 8h10M7 12h1m2.5 0h1m2.5 0h1M7 16h1m2.5 0h1m2.5 0h1" stroke-linecap="round"></path></svg></button>`);function U(t,n){g(n,!1);let c=()=>S(ie,`$t`,_),l=()=>S(ae,`$isDarkMode`,_),u=()=>S(re,`$language`,_),[_,b]=O(),C=y(!1),w=y(),A=y(),j=y(),P=y(10),L=y(110),R=y(0),U=y(0),W=y(`0`),G=y(``),K=y(0),q=!0,J=[`C`,`√`,`⌫`,`÷`,`7`,`8`,`9`,`×`,`4`,`5`,`6`,`−`,`1`,`2`,`3`,`+`,`±`,`0`,`,`,`=`],Y={"+":(e,t)=>e+t,"−":(e,t)=>e-t,"×":(e,t)=>e*t,"÷":(e,t)=>e/t};function X(t){E(W,Number.isFinite(t)?String(Number(t.toPrecision(12))):`Fehler`),e(W)===`Fehler`&&E(G,``),q=!0}function Z(t){if(t===`C`)E(G,``),X(0);else if(/^[0-9,]$/.test(t))q&&E(W,`0`),q=!1,t===`,`?e(W).includes(`.`)||E(W,e(W)+`.`):e(W).length<14&&E(W,e(W)===`0`?t:e(W)+t);else if(e(W)!==`Fehler`){if(t===`⌫`)q||E(W,String(e(W).slice(0,-1)).replace(/^-?$/,`0`));else if(t===`√`||t===`±`)X(t===`√`?Math.sqrt(Number(e(W))):-Number(e(W))),e(G)&&Number.isFinite(Number(e(W)))&&(q=!1);else{if(e(G)&&!q&&X(Y[e(G)](e(K),Number(e(W)))),!Number.isFinite(Number(e(W))))return;E(K,Number(e(W))),E(G,t===`=`?``:t),q=!0}}}function Q(t,n){e(w)&&(E(P,Math.max(0,Math.min(t,innerWidth-e(w).offsetWidth))),E(L,Math.max(0,Math.min(n,innerHeight-e(w).offsetHeight))))}async function $(){E(C,!e(C)),await k(),e(C)?(Q(e(P),e(L)),e(A).focus({preventScroll:!0})):e(j).focus({preventScroll:!0})}function oe(t){t.isPrimary&&t.button===0&&(e(A).setPointerCapture(t.pointerId),E(R,t.clientX-e(P)),E(U,t.clientY-e(L)))}function se(t){if(!e(C)||t.ctrlKey||t.metaKey||t.altKey)return;let n={"/":`÷`,"*":`×`,"-":`−`,".":`,`,Backspace:`⌫`,Delete:`C`,Enter:`=`}[t.key]??t.key;if(t.key===`Escape`)$();else if(t.target===e(A)&&t.key.startsWith(`Arrow`))Q(e(P)+(t.key===`ArrowRight`?16:t.key===`ArrowLeft`?-16:0),e(L)+(t.key===`ArrowDown`?16:t.key===`ArrowUp`?-16:0));else if(J.includes(n)&&(t.key!==`Enter`||t.target===e(A)))Z(n);else return;t.preventDefault(),t.stopPropagation()}te();var ce=I();p(`resize`,i,()=>Q(e(P),e(L)));var le=D(ce),ue=t=>{var n=V();let i,g;var _=s(n),y=s(_),b=m(s(y));f(y),v(y,e=>E(A,e),()=>e(A));var S=m(y,2);f(_);var C=m(_,2),T=s(C),D=o(T,!0),O=m(T,1,!0);f(C);var k=m(C,2);ee(k,5,()=>J,r,(t,n)=>{var r=B();let i;var s=o(r,!0);M(()=>{i=N(r,1,`svelte-1yaxwag`,null,i,{equals:e(n)===`=`}),a(s,u()!==`de`&&e(n)===`,`?`.`:e(n))}),p(`click`,r,()=>Z(e(n))),d(t,r)}),f(k),f(n),v(n,e=>E(w,e),()=>e(w)),M((t,r,o,s,c,u)=>{i=N(n,1,`calculator svelte-1yaxwag`,null,i,{night:l()}),x(n,`aria-label`,t),g=h(n,``,g,{left:e(P)+`px`,top:e(L)+`px`}),x(y,`title`,r),a(b,` ${o??``}`),x(S,`aria-label`,s),a(D,c),a(O,u)},[()=>c()(`Calculator`,`Taschenrechner`),()=>c()(`Drag or use the arrow keys to move`,`Zum Verschieben ziehen oder Pfeiltasten verwenden`),()=>c()(`Calculator`,`Rechner`),()=>c()(`Close calculator`,`Rechner schließen`),()=>e(G)?String(e(K)).replace(`.`,u()===`de`?`,`:`.`)+` `+e(G):``,()=>u()===`de`?e(W).replace(`.`,`,`):e(W)===`Fehler`?c()(`Error`):e(W)]),p(`pointerdown`,y,oe),p(`pointermove`,y,t=>{e(A).hasPointerCapture(t.pointerId)&&Q(t.clientX-e(R),t.clientY-e(U))}),p(`click`,S,$),p(`keydown`,n,se),F(1,n,()=>z,()=>({x:-40,duration:150})),d(t,n)},de=t=>{var n=H();let r;v(n,e=>E(j,e),()=>e(j)),M((e,t)=>{r=N(n,1,`launch svelte-1yaxwag`,null,r,{night:l()}),x(n,`aria-label`,e),x(n,`title`,t)},[()=>c()(`Open calculator`,`Rechner öffnen`),()=>c()(`Calculator`,`Rechner`)]),p(`click`,n,$),d(t,n)};T(le,t=>{e(C)?t(ue):t(de,-1)}),d(t,ce),ne(),b()}var W=`
<p data-page="1">Federal Network Agency<br>
Dortmund Branch Office<br>
Service Center 10</p>
<p>Amateur Radio Examinations<br>
<strong>Examination Aid</strong></p>
<p>BNetzA<br>
Department 225</p>
<hr>
<p data-page="2">Notice:</p>
<p>The Formula Sheet deviates from the published question catalog of the
3rd edition, March 2024, due to corrections of previously identified
inaccuracies in the following points:</p>
<ul>
<li>Page 15, Section Antenna Radiated Power and Gain; formula for
parabolic dish gain</li>
<li>Page 17, Section Reflection; formula for standing wave ratio</li>
<li>Page 21, Section Specific Resistance; replace zinc with tin</li>
</ul>
<hr>
<p data-page="3">Amateur Radio Ordinance</p>
<p>Annex 1</p>
<p>Usage Conditions</p>
<p>for the frequency bands designated in the Amateur Radio Service
frequency plan</p>
<p>and for the Amateur Radio Service via satellite</p>
<p>Based on § 6, Sentence 1 of the Amateur Radio Act of June 23, 1997
(BGBl. I S. 1494), as last amended by Article 53 of the Act of June 23,
2021 (BGBl. I S. 1858), the following technical and operational
framework conditions for the use of frequencies in the Amateur Radio
Service and the Amateur Radio Service via satellite are established:</p>
<ol>
<li><p>Remote-controlled and automatically operating amateur radio
stations, as defined in § 13, Paragraphs 1 and 2 of this Ordinance, may
only operate on frequencies designated in the call sign assignment for
such stations. The maximum permissible radiated power for
remote-controlled or automatically operating terrestrial amateur radio
stations above 30 MHz is 50 watts ERP (except for remote operation). In
cases of continued mutual interference, the Federal Network Agency may
order a reduction in power. Operation of link stations is exempt from
this regulation and may be requested in frequency bands above 1 GHz in
particularly justified cases with a radiated power of up to a maximum of
1,000 watts ERP. The holder of the call sign assignment must ensure that
remote-controlled amateur radio stations can be shut down at any
time.</p></li>
<li><p>The occupied bandwidth of an amateur radio transmission shall be
limited, in accordance with current technical standards, to the extent
necessary for the transmission mode used. The center frequency of
amateur radio transmissions shall be selected such that the occupied
bandwidth lies within the frequency band allocated to amateur radio.
Priority shall be given to existing users of already allocated
frequencies, as well as to the Amateur Radio Service via satellite and
transmissions from space stations of the Amateur Radio Service.</p></li>
<li><p>Radio services are distinguished as primary and secondary
services. A primary service is a radio service whose stations may demand
protection against interference from stations of secondary services,
even if those secondary stations have already been allocated
frequencies. Protection against interference from stations of the same
or another primary service may be claimed only by stations that were
allocated frequencies earlier. A secondary service is a radio service
whose stations must not cause interference to stations of a primary
service and may not demand protection against interference from such
stations. This applies regardless of when the frequency allocation
occurred for stations of the primary service. Protection against
interference from stations of the same or another secondary service may
be claimed by the station that was allocated the frequency
earlier.</p></li>
<li><p>In the frequency bands specified under letter A, the regulations
of the frequency plan apply, in addition to the special usage provisions
under letters A and B.</p></li>
</ol>
<hr>
<p data-page="4">A Tabular Overview</p>
<table>
<caption>Authorized frequency bands and maximum power² by amateur radio licence class. Column B lists the additional usage conditions in section B.</caption>
<thead>
<tr>
<th scope="col">No.</th>
<th scope="col">Frequency</th>
<th scope="col">Status¹</th>
<th scope="col">Class A</th>
<th scope="col">Class E</th>
<th scope="col">Class N</th>
<th scope="col">B</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>135.7 – 137.8 kHz</td>
<td>S</td>
<td>1 W ERP</td>
<td></td>
<td></td>
<td>1 2 10</td>
</tr>
<tr>
<td>2</td>
<td>472 – 479 kHz</td>
<td>S</td>
<td>1 W ERP</td>
<td></td>
<td></td>
<td>1</td>
</tr>
<tr>
<td>3</td>
<td>1 810 – 1 850 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>100 W PEP</td>
<td></td>
<td>3</td>
</tr>
<tr>
<td>4</td>
<td>1 850 – 1 890 kHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>75 W PEP</td>
<td></td>
<td>3 10 12 15</td>
</tr>
<tr>
<td>5</td>
<td>1 890 – 2 000 kHz</td>
<td>S</td>
<td>10 W PEP</td>
<td>10 W PEP</td>
<td></td>
<td>3 10 15</td>
</tr>
<tr>
<td>6</td>
<td>3 500 – 3 800 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>100 W PEP</td>
<td></td>
<td>3</td>
</tr>
<tr>
<td>7</td>
<td>5 351.5 – 5 366.5 kHz</td>
<td>S</td>
<td>9.14 W ERP</td>
<td></td>
<td></td>
<td>3</td>
</tr>
<tr>
<td>8</td>
<td>7 000 – 7 200 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td></td>
<td></td>
<td>3 13</td>
</tr>
<tr>
<td>9</td>
<td>10 100 – 10 150 kHz</td>
<td>S</td>
<td>150 W PEP</td>
<td></td>
<td></td>
<td>1 10 12</td>
</tr>
<tr>
<td>10</td>
<td>14 000 – 14 350 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td></td>
<td></td>
<td>3 13</td>
</tr>
<tr>
<td>11</td>
<td>18 068 – 18 168 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td></td>
<td></td>
<td>3 13</td>
</tr>
<tr>
<td>12</td>
<td>21 000 – 21 450 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>100 W PEP</td>
<td></td>
<td>3 13</td>
</tr>
<tr>
<td>13</td>
<td>24 890 – 24 990 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td></td>
<td></td>
<td>3 13</td>
</tr>
<tr>
<td>14</td>
<td>28 – 29.7 MHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>100 W PEP</td>
<td>10 W ERP</td>
<td>4 13</td>
</tr>
<tr>
<td>15</td>
<td>50 – 50.4 MHz</td>
<td>S</td>
<td>750 W PEP</td>
<td></td>
<td></td>
<td>5 16</td>
</tr>
<tr>
<td>16</td>
<td>50.4 – 52 MHz</td>
<td>S</td>
<td>25 W PEP</td>
<td></td>
<td></td>
<td>5 16</td>
</tr>
<tr>
<td>17</td>
<td>144 – 146 MHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>75 W PEP</td>
<td>6.1 W ERP</td>
<td>6 13</td>
</tr>
<tr>
<td>18</td>
<td>430 – 440 MHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>75 W PEP</td>
<td>6.1 W ERP</td>
<td>7 13</td>
</tr>
<tr>
<td>19</td>
<td>1 240 – 1 250 MHz</td>
<td>S</td>
<td>750 W PEP</td>
<td>75 W PEP</td>
<td></td>
<td>8 11 17</td>
</tr>
<tr>
<td>20</td>
<td>1 250 – 1 260 MHz</td>
<td>S</td>
<td>750 W PEP</td>
<td>75 W PEP</td>
<td></td>
<td>8 11 17</td>
</tr>
<tr>
<td>21</td>
<td>1 260 – 1 300 MHz</td>
<td>S</td>
<td>750 W PEP</td>
<td>75 W PEP</td>
<td></td>
<td>8 11 13 17</td>
</tr>
<tr>
<td>22</td>
<td>2 320 – 2 400 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr>
<td>23</td>
<td>2 400 – 2 450 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr>
<td>24</td>
<td>3 400 – 3 475 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr>
<td>25</td>
<td>5 650 – 5 670 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr>
<td>26</td>
<td>5 670 – 5 725 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr>
<td>27</td>
<td>5 725 – 5 755 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr>
<td>28</td>
<td>5 755 – 5 830 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr>
<td>29</td>
<td>5 830 – 5 850 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr>
<td>30</td>
<td>10 – 10.4 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr>
<td>31</td>
<td>10.4 – 10.45 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr>
<td>32</td>
<td>10.45 – 10.5 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr>
<td>33</td>
<td>24 – 24.05 GHz</td>
<td>P</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>13 17</td>
</tr>
<tr>
<td>34</td>
<td>24.05 – 24.25 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr>
<td>35</td>
<td>47 – 47.2 GHz</td>
<td>P</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>13 17</td>
</tr>
<tr>
<td>36</td>
<td>76 – 77.5 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr>
<td>37</td>
<td>77.5 – 78 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr>
<td>38</td>
<td>78 – 79 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr>
<td>39</td>
<td>79 – 81 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr>
<td>40</td>
<td>122.25 – 123 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr>
<td>41</td>
<td>134 – 136 GHz</td>
<td>P</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr>
<td>42</td>
<td>136 – 141 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr>
<td>43</td>
<td>241 – 248 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>13 17</td>
</tr>
<tr>
<td>44</td>
<td>248 – 250 GHz</td>
<td>P</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>13 17</td>
</tr>
<tr>
<td>45</td>
<td>&gt; 275 GHz</td>
<td>–</td>
<td>–</td>
<td>–</td>
<td></td>
<td>14 17</td>
</tr>
</tbody>
</table>
<hr>
<p data-page="5">1 P: Amateur radio service is a primary radio service, S: Amateur
radio service is a secondary radio service according to the Frequency
Regulation of August 27, 2013 (BGBl. I S. 3326), last amended by Article
1 of the Regulation of June 3, 2021 (BGBl. I S. 1372). Frequency bands
marked with “P” may also be assigned to other primary radio services
simultaneously.</p>
<p>2 PEP: Peak Envelope Power (§ 2 No.\xA07); ERP: Effective Radiated Power
(§ 2 No.\xA08)</p>
<p>B Additional Usage Conditions</p>
<ol>
<li><p>Maximum allowable occupied bandwidth of an amateur radio
transmission: 800 Hz.</p></li>
<li><p>Operating locations must be reported in writing or electronically
to the Federal Network Agency. The transmitting antenna must be
sufficiently decoupled from other installations. If interference to
primary radio services is also caused in adjacent frequency bands,
operation must be discontinued.</p></li>
<li><p>Maximum allowable occupied bandwidth of an amateur radio
transmission: 2.7 kHz.</p></li>
<li><p>Maximum allowable occupied bandwidth of an amateur radio
transmission below 29 MHz: 7 kHz; above 29 MHz: 40 kHz.</p></li>
<li><p>Amateur radio transmissions must not cause harmful interference
to broadcast reception nor claim protection against broadcast
transmissions. Amateur radio transmissions in the 50–52 MHz frequency
band must not cause radio technical interference to wind profile
measuring radars. They may not claim protection against transmissions
from such radar systems. Only horizontally polarized transmissions are
permitted. Use is restricted to fixed amateur radio stations. The holder
of a call sign assignment under § 13 for a 50-MHz beacon must ensure
that the corresponding beacon can be switched off upon telephone request
at any time.</p></li>
<li><p>Maximum allowable occupied bandwidth of an amateur radio
transmission: 40 kHz.</p></li>
<li><p>Maximum allowable occupied bandwidth of an amateur radio
transmission: 2 MHz; for amplitude-modulated television transmissions: 7
MHz.</p></li>
<li><p>Maximum allowable occupied bandwidth of an amateur radio
transmission: 2 MHz; for amplitude-modulated or digital television
transmissions: 7 MHz, and for frequency-modulated television
transmissions: 18 MHz.</p></li>
<li><p>Maximum allowable occupied bandwidth of an amateur radio
transmission: 10 MHz; for television transmissions: 20 MHz.</p></li>
<li><p>Operation of remotely controlled amateur radio stations, except
those operating in remote mode, is not permitted. Amateur radio contests
(contest operation) are not allowed in this frequency band.</p></li>
<li><p>In the sub-band from 1247–1263 MHz, the radiated power is limited
to a maximum of 3.05 watts ERP. Operation of remotely controlled and
automatically operating amateur radio stations is not permitted in this
band.</p></li>
<li><p>Maximum allowable radiated power for automatically operating
amateur radio stations: 50 watts ERP.</p></li>
<li><p>The frequency bands 7000–7100 kHz, 14000–14250 kHz, 18068–18168
kHz, 21000–21450 kHz, 24890–24990 kHz, 28–29.7 MHz, 144–146 MHz,
24–24.05 GHz, 47–47.2 GHz, 134–136 GHz, and 248–250 GHz may also be used
for amateur radio service via satellites; amateur radio service via
satellites is considered a primary radio service in these
bands.</p></li>
</ol>
<p>The frequency bands 435–438 MHz, 1260–1270 MHz, 2400–2450 MHz,
5650–5670 MHz, 5830–5850 MHz, 10.45–10.50 GHz, 76–81 GHz, 136–141 GHz,
and 241–248 GHz may also be used for amateur radio service via
satellites; amateur radio service via satellites is considered a
secondary radio service in these bands.</p>
<p>In the frequency bands 435–438 MHz, 1260–1270 MHz, 2400–2450 MHz, and
5650–5670 MHz, other secondary radio services are given priority over
amateur radio service via satellites. Amateur radio satellite stations
operating in these frequency bands must be equipped with appropriate
devices that allow control of their transmissions in the event of
interference, to immediately eliminate interference to other radio
services operating in these bands.</p>
<p>Use of the frequency bands 1260–1270 MHz and 5650–5670 MHz is
restricted to Earth-to-space transmission direction, and use of the
5830–5850 MHz band is restricted to space-to-Earth transmission
direction.</p>
<ol>
<li><p>The frequency bands 444–453 GHz, 510–546 GHz, 711–730 GHz,
909–926 GHz, 945–951 GHz, and frequencies above 956 GHz may be used by
the amateur radio service. Amateur radio stations may not claim
protection against interference from other frequency uses. Usage
conditions are established by the Federal Network Agency and published
in its official gazette.</p></li>
<li><p>Deviating from the special usage conditions, on weekends, when
using the frequency bands 1850–1890 kHz and 1890–2000 kHz, holders of
licenses for participation in the amateur radio service with Class A
authorization may use a transmission power of up to 750 watts PEP, and
holders of licenses for participation in the amateur radio service with
Class E authorization may use a transmission power of up to 100 watts
PEP. On weekends, amateur radio contests (contest operation) may be
conducted, deviating from additional usage condition No.\xA010.</p></li>
<li><p>Maximum allowable occupied bandwidth of an amateur radio
transmission: 12 kHz.</p></li>
<li><p>Links between remotely controlled or automatically operating
amateur radio stations may be operated with a radiated power of up to
1000 watts ERP in particularly justified cases.</p></li>
</ol>
<hr>
<p data-page="6">Excerpt from the Official Gazette Order 61/2024 (Official Gazette
11/2024, dated 12.06.2024, pp.\xA0708 ff.)</p>
<p>Call Sign Plan for the Amateur Radio Service in Germany</p>
<p>Order No.\xA053/2024 (Official Gazette 8/2024, dated 24.04.2024, pp.\xA0392
ff.) is hereby revoked and replaced by this order.</p>
<p>In accordance with § 10 Paragraph 3 of the Third Ordinance Amending
the Amateur Radio Ordinance (Amateur Radio Ordinance – AFuV) under the
Amateur Radio Act (AFuG) dated 27.05.2024 (2024 BGBl. I No.\xA0175, dated
04.06.2024), the Federal Network Agency hereby publishes the call sign
plan for the Amateur Radio Service in Germany, effective as of
24.06.2024.</p>
<p>Call signs are assigned in accordance with the Amateur Radio Act
(AFuG) and the Amateur Radio Ordinance (AFuV) pursuant to this call sign
plan.</p>
<p>German amateur radio call signs consist of a two-letter prefix
(DA–DR, excluding DE and DI), a digit (0–9), and a suffix of typically
two or three letters.</p>
<p>In forming call signs, digits 0–9 and the 26 letters of the alphabet
(excluding Ä, Ö, Ü, and ß) are used.</p>
<p>For club stations pursuant to § 2 No.\xA03 AFuV, club station call signs
with one-letter or four- to seven-character suffixes are provided under
Nos. 0 to 4. For short-term authorizations of foreign amateur radio
operators, call signs under No.\xA05 are used.</p>
<hr>
<ol data-page="7">
<li>Call Signs with 2- or 3-letter Suffixes</li>
</ol>
<p>Call signs with a 2- or 3-letter suffix are assigned according to the
following table. Unless otherwise specified, the call sign series with
suffixes AA to ZZZ is affected. The DP series is reserved for call signs
with extraterritorial locations. No special call sign series are
provided for members of guest armed forces.</p>
<table>
<thead>
<tr>
<th>Call Sign Series</th>
<th>Intended Use</th>
<th>Class</th>
</tr>
</thead>
<tbody>
<tr>
<td>DAØ</td>
<td>KS</td>
<td>A</td>
</tr>
<tr>
<td>DA1</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr>
<td>DA2</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr>
<td>DA4</td>
<td>SZ</td>
<td>E</td>
</tr>
<tr>
<td>DA5</td>
<td>SZ</td>
<td>A</td>
</tr>
<tr>
<td>DA6</td>
<td>PZ</td>
<td>E</td>
</tr>
<tr>
<td>DA7</td>
<td>KS</td>
<td>E</td>
</tr>
<tr>
<td>DA8</td>
<td>KS</td>
<td>N</td>
</tr>
<tr>
<td>DBØ</td>
<td>RL / FB, (KS phased out)</td>
<td>A</td>
</tr>
<tr>
<td>DB1 – DB9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr>
<td>DCØ – DC9</td>
<td>PZ, (KS phased out)</td>
<td>A</td>
</tr>
<tr>
<td>DDØ – DD9</td>
<td>PZ, (KS phased out)</td>
<td>A</td>
</tr>
<tr>
<td>DFØ</td>
<td>KS, (RL / FB phased out)</td>
<td>A</td>
</tr>
<tr>
<td>DF1 – DF9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr>
<td>DGØ – DG9</td>
<td>PZ, (KS phased out)</td>
<td>A</td>
</tr>
<tr>
<td>DHØ – DH9</td>
<td>PZ, (KS phased out)</td>
<td>A</td>
</tr>
<tr>
<td>DJØ – DJ9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr>
<td>DKØ</td>
<td>KS, (RL / FB phased out)</td>
<td>A</td>
</tr>
<tr>
<td>DK1 – DK9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr>
<td>DLØ</td>
<td>KS, (RL / FB phased out)</td>
<td>A</td>
</tr>
<tr>
<td>DL1 – DL9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr>
<td>DMØ</td>
<td>RL / FB</td>
<td>A</td>
</tr>
<tr>
<td>DM1 – DM9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr>
<td>DNØ</td>
<td>KS (phased out)</td>
<td>E</td>
</tr>
<tr>
<td>DN1 – DN6</td>
<td>AB (phased out)</td>
<td>A</td>
</tr>
<tr>
<td>DN7 – DN8</td>
<td>AB (phased out)</td>
<td>E</td>
</tr>
<tr>
<td>DN9</td>
<td>PZ</td>
<td>N</td>
</tr>
<tr>
<td>DOØ</td>
<td>RL / FB, (KS phased out)</td>
<td>E</td>
</tr>
<tr>
<td>DO1 – DO9</td>
<td>PZ</td>
<td>E</td>
</tr>
<tr>
<td>DPØ – DP1</td>
<td>KS, RL / FB, SZ</td>
<td>A</td>
</tr>
<tr>
<td>DP2</td>
<td>KS, RL / FB, SZ</td>
<td>E</td>
</tr>
<tr>
<td>DP8</td>
<td>KS, RL / FB, SZ</td>
<td>N</td>
</tr>
<tr>
<td>DR1</td>
<td>KSB</td>
<td>A</td>
</tr>
<tr>
<td>DR2</td>
<td>KSB</td>
<td>E</td>
</tr>
<tr>
<td>DR3</td>
<td>KSB</td>
<td>N</td>
</tr>
<tr>
<td>DR4</td>
<td>KSO</td>
<td>A</td>
</tr>
<tr>
<td>DR5</td>
<td>KSO</td>
<td>E</td>
</tr>
<tr>
<td>DR6</td>
<td>KSO</td>
<td>N</td>
</tr>
</tbody>
</table>
<p>Abbreviations: PZ = Personal call sign assignments pursuant to § 3
para. 1 and para. 3 no. 1 AFuG KS = Call sign assignments for club
stations RL = Call sign assignments for repeater stations FB = Call sign
assignments for beacon stations SZ = Call sign assignments for special
experimental studies pursuant to § 16 para. 2 AFuV AB = Training call
signs valid until 31.12.2028; new assignments only until 23.06.2025 KSB
= Club station call signs for authorized persons recognized under the
Digital Radio Directive BOS or the Radio Directive BOS Applications (BOS
Radio Directive) as BOS-authorized persons KSO = Club station call signs
for private organization emergency groups</p>
<hr>
<ol data-page="8">
<li>Call Signs with One-Letter Suffixes for Club Stations</li>
</ol>
<p>Unless otherwise specified, the call sign series applies to suffixes
A through Z.</p>
<table>
<thead>
<tr>
<th>Call Sign Series</th>
<th>Intended Use</th>
<th>Class</th>
</tr>
</thead>
<tbody>
<tr>
<td>DAØ</td>
<td>KS</td>
<td>A</td>
</tr>
<tr>
<td>DA1</td>
<td>KS</td>
<td>A</td>
</tr>
<tr>
<td>DA2 – DA3</td>
<td>KS</td>
<td>A</td>
</tr>
<tr>
<td>DA4</td>
<td>SZ (as club stations)</td>
<td>E</td>
</tr>
<tr>
<td>DA5</td>
<td>SZ (as club stations)</td>
<td>A</td>
</tr>
<tr>
<td>DA6</td>
<td>KS</td>
<td>E</td>
</tr>
<tr>
<td>DA7</td>
<td>KS</td>
<td>E</td>
</tr>
<tr>
<td>DA8</td>
<td>KS</td>
<td>N</td>
</tr>
<tr>
<td>DA9</td>
<td>KS</td>
<td>E</td>
</tr>
<tr>
<td>DBØ – DD9</td>
<td>KS</td>
<td>A</td>
</tr>
<tr>
<td>DFØ – DH9</td>
<td>KS</td>
<td>A</td>
</tr>
<tr>
<td>DJØ – DM9</td>
<td>KS</td>
<td>A</td>
</tr>
<tr>
<td>DNØ</td>
<td>KS</td>
<td>E</td>
</tr>
<tr>
<td>DOØ – DO9</td>
<td>KS</td>
<td>E</td>
</tr>
<tr>
<td>DPØ – DP1</td>
<td>KS (with extraterritorial location)</td>
<td>A</td>
</tr>
<tr>
<td>DP2</td>
<td>KS (with extraterritorial location)</td>
<td>E</td>
</tr>
<tr>
<td>DP3 – DP7</td>
<td>KS</td>
<td>A</td>
</tr>
<tr>
<td>DP8</td>
<td>KS (with extraterritorial location)</td>
<td>N</td>
</tr>
<tr>
<td>DP9</td>
<td>KS</td>
<td>A</td>
</tr>
<tr>
<td>DQØ – DR9</td>
<td>KS</td>
<td>A</td>
</tr>
</tbody>
</table>
<p>Abbreviations as in item 1.</p>
<ol>
<li>Call Signs with 4- to 7-Character Suffixes for Club Stations</li>
</ol>
<p>For permitted special general occasions, club station call signs with
4- to 7-character suffixes may be granted temporarily, as specified in
Table 0, replacing the one-letter suffix. The last character of the
suffix must always be a letter. Characters are defined as digits and
letters according to item 9.</p>
<p>Permitted special general occasions are exclusively:</p>
<ol>
<li><p>Events related to amateur radio, anniversary events of amateur
radio clubs and associations, amateur radio exhibitions</p></li>
<li><p>A planned gathering of amateur radio operators, during which at
least one amateur radio station is erected on open ground (so-called
“Field Day”)</p></li>
<li><p>A competition involving at least three amateur radio
operators</p></li>
<li><p>A public event related to current or historical sporting,
cultural, artistic, technical, or literary events or personalities of
regional, national, or international significance, accompanied by an
amateur radio station</p></li>
<li><p>Activities promoting amateur radio youth development, provided it
can be convincingly demonstrated that amateur radio operations will be
conducted to a sufficient extent and by multiple operators.</p></li>
</ol>
<p>No call sign will be granted for occasions that are unsuitable or
likely to violate good customs or seriously disrupt and damage peaceful
coexistence among societies, peoples, and religious communities.
Suffixes that can be interpreted in a narrower sense as having a
political connection or primarily serving commercial interests will not
be assigned.</p>
<p>The validity period of the special call sign depends on the duration
for which the call sign is required, but shall not exceed one year (see
item 8). The specific occasions or activities according to the
aforementioned conditions a–e, as well as the desired duration, must be
detailed in the application.</p>
<hr>
<ol data-page="9">
<li>Club station call signs for members of public emergency, disaster
relief, and rescue services, as well as for emergency radio groups</li>
</ol>
<p>The call sign series DR1AA to DR3ZZZ are exclusively reserved for
persons recognized as BOS-authorized under the Digital Radio Directive
BOS or the Radio Directive for BOS Applications (BOS Radio Directive). A
suitable proof of eligibility must be submitted with the
application.</p>
<p>The call sign series DR4AA to DR6ZZZ are exclusively reserved for
club stations of emergency radio groups belonging to private
organizations. A suitable proof of membership in such an emergency radio
group must be submitted with the application.</p>
<p>The designation is valid only for radio communications between
amateur radio operators during emergencies and disasters. Club stations
must fully comply with all amateur radio regulations. Whether the use of
the amateur radio service during emergencies and disasters is compatible
with the specific characteristics of the respective service is not
addressed by the assignment of these club station call signs. The
decision rests with each applicant, who must take responsibility for
ensuring compliance with the applicable rules for the respective
service.</p>
<ol>
<li>Temporary call signs for foreign amateur radio operators</li>
</ol>
<p>Call signs for temporary authorizations for foreign amateur radio
operators without a residence in Germany consist of the home call sign
prefixed with “DL/” for Class A and prefixed with “DO/” for Class E.</p>
<ol>
<li>Identifiers for operation of low-power transmitters</li>
</ol>
<p>Permitted identifiers for operation of low-power amateur radio
transmitters for direction-finding purposes under § 11 para. 2 AFuV are:
MO, MOE, MOI, MOS, MOH, and MO5.</p>
<ol>
<li>Prohibited call signs</li>
</ol>
<p>Call signs that contradict § 2 para. 1 or 2 AFuG or could be
misleading will not be issued. This includes, for example, call signs
containing internationally recognized distress, urgency, or safety
signals (SOS, XXX, TTT, YYY, DDD, JJJ, MAYDAY, PAN) or Q-groups (QOA to
QUZ).</p>
<p>Furthermore, call signs with suffixes associated with
unconstitutional organizations or violating good customs will not be
issued.</p>
<ol>
<li>Time-limited call sign assignments</li>
</ol>
<p>Call sign assignments may be time-limited under § 10 para. 2 sentence
2 AFuV. In addition to this, the following call sign assignments are
issued on a time-limited basis:</p>
<table>

<thead>
<tr>
<th>Call Sign Assignment</th>
<th>Duration</th>
</tr>
</thead>
<tbody>
<tr>
<td>RL, FB, and SZ</td>
<td>up to 5 years</td>
</tr>
<tr>
<td>KS with 1-letter suffix</td>
<td>up to 5 years</td>
</tr>
<tr>
<td>KS with 4- to 7-character suffix</td>
<td>max. 1 year (not extendable)</td>
</tr>
<tr>
<td>Call sign assignments for foreign military forces</td>
<td>up to 5 years</td>
</tr>
<tr>
<td>PZ for temporary authorizations for foreign amateur radio operators
without residence in Germany</td>
<td>3 months</td>
</tr>
<tr>
<td>Call sign assignments for non-German nationals (excluding EU and EEA
citizens) residing in Germany</td>
<td>up to the expiration date of their residence permit; if an unlimited
residence permit is held, the assignment is limited analogously to
German nationals</td>
</tr>
</tbody>
</table>
<p>Abbreviations as in item 1.</p>
<hr>
<ol data-page="10">
<li>Internationally Common Call Sign Suffixes</li>
</ol>
<p>Internationally common call sign suffixes, as per § 11 para. 3 AFuV,
that may be appended to the end of a call sign, are:</p>
<ol>
<li><p>when operating a mobile amateur radio station in a land vehicle
or aboard a vessel on inland waters: the suffix “/m”, or the word
“mobil” for voice operation,</p></li>
<li><p>when operating an amateur radio station aboard a vessel at sea:
the suffix “/mm”, or the phrase “maritim mobil” for voice
operation,</p></li>
<li><p>when operating an amateur radio station aboard an aircraft: the
suffix “/am”, or the phrase “aeronautisch mobil” for voice
operation,</p></li>
<li><p>when operating a portable or temporarily fixed amateur radio
station: the suffix “/p”, or the word “portabel” for voice
operation,</p></li>
<li><p>any necessary operational suffixes required for operational
reasons, to be separated from the call sign by a hyphen “-” or a slash
“/”.</p></li>
</ol>
<p>Regarding call sign suffixes for training operation and remote
operation, refer to sections 10 and 11.</p>
<p>Example: An amateur radio operator conducts training operation using
a portable station. In this case, the suffix “/t” must precede the
suffix “/p”, resulting in “/tp”.</p>
<ol>
<li>Training Operation</li>
</ol>
<p>Training operation is conducted according to § 12 para. 3 AFuV using
either a personal call sign or a call sign assigned for operating an
amateur radio station as a club station.</p>
<p>If training operation is conducted using a call sign, the suffix “/T”
(or the word “Trainee” for voice operation) must be appended to the call
sign.</p>
<p>Call signs in the series DN1AA to DN8ZZZ for training operation will
no longer be assigned starting June 24, 2025. Call signs assigned under
the aforementioned series remain valid until December 31, 2028.</p>
<ol>
<li>Remote Operation</li>
</ol>
<p>Remote operation is conducted according to § 13a AFuV using either a
personal call sign or a call sign assigned for operating an amateur
radio station as a club station.</p>
<p>If remote operation is conducted using a call sign, the suffix “/R”
(or the word “Remote” for voice operation) may be appended to the call
sign.</p>
<p>If the suffix “/R” is used, it must be appended to the mandatory
suffix “/T” as specified in section 10.</p>
<p>Example: An amateur radio operator conducts training operation using
a remote station. In this case, the mandatory suffix “/T” must precede
the optional suffix “/R”, resulting in “/TR”.</p>
<p>Jens Vogt, 225-2</p>
<hr>
<p data-page="11">IARU Bandplan 2m</p>
<table>

<thead>
<tr>
<th>Frequency Segment</th>
<th>Max.</th>
<th>Preferred Mode and Usage</th>
</tr>
</thead>
<tbody>
<tr>
<td>144,000–144,025 MHz</td>
<td>2,7 kHz</td>
<td>All modes — Satellite downlink only</td>
</tr>
<tr>
<td>144,025–144,100 MHz</td>
<td>500 Hz</td>
<td>Telegraphy 144,050 MHz — Telegraphy calling 144,100 MHz — Random
MS</td>
</tr>
<tr>
<td>144,100–144,150 MHz</td>
<td>500 Hz</td>
<td>MGM, Telegraphy 144,110–144,160 MHz — CW and MGM EME</td>
</tr>
<tr>
<td>144,150–144,400 MHz</td>
<td>2,7 kHz</td>
<td>MGM, Telegraphy, SSB 144,195–144,205 MHz — Random MS SSB 144,300 MHz
— SSB Centre of activity</td>
</tr>
<tr>
<td>144,400–144,490 MHz</td>
<td>500 Hz</td>
<td>MGM, Telegraphy — Beacons exclusive</td>
</tr>
<tr>
<td>144,491–144,493 MHz</td>
<td>500 Hz</td>
<td>MGM Experimental MGM, Personal weak signal MGM — Beacons</td>
</tr>
<tr>
<td>144,500–144,794 MHz</td>
<td>20 kHz</td>
<td>All modes 144,500 MHz — Image mode centre (SSTV, Fax,…) 144,600 MHz
— Data Centre of activity (MGM, RTTY,…) 144,750 MHz — ATV Talk back</td>
</tr>
<tr>
<td>144,794–144,9625 MHz</td>
<td>12 kHz</td>
<td>MGM Digital Communication 144,8000 MHz — APRS 144,8125 MHz — DV
internet voice gateway 144,8250 MHz — DV internet voice gateway 144,8375
MHz — DV internet voice gateway 144,8500 MHz — DV internet voice gateway
144,8625 MHz — DV internet voice gateway</td>
</tr>
<tr>
<td>144,975–145,194 MHz</td>
<td>12 kHz</td>
<td>FM/Digital Voice Repeater input exclusive</td>
</tr>
<tr>
<td>145,194–145,206 MHz</td>
<td>12 kHz</td>
<td>FM/Digital Voice Space Communication</td>
</tr>
<tr>
<td>145,206–145,5625 MHz</td>
<td>12 kHz</td>
<td>FM/Digital Voice 145,2375 MHz — FM Internet Voice Gateway 145,2875
MHz — FM Internet Voice Gateway 145,3375 MHz — FM Internet Voice Gateway
145,3750 MHz — digital voice calling 145,5000 MHz — FM calling</td>
</tr>
<tr>
<td>145,575–145,7935 MHz</td>
<td>12 kHz</td>
<td>FM/Digital Voice Repeater output exclusive</td>
</tr>
<tr>
<td>145,794–145,806 MHz</td>
<td>12 kHz</td>
<td>FM/Digital Voice Space Communication</td>
</tr>
<tr>
<td>145,806–146,000 MHz</td>
<td>12 kHz</td>
<td>All modes — Satellite exclusive</td>
</tr>
</tbody>
</table>
<hr>
<p data-page="12">IARU Bandplan 70cm</p>
<table>

<thead>
<tr>
<th>Frequency Segment</th>
<th>Max.</th>
<th>Preferred Mode and Usage</th>
</tr>
</thead>
<tbody>
<tr>
<td>430,000–431,975 MHz</td>
<td>20 kHz</td>
<td>All mode 430,025–430,375 MHz FM repeater output (1.6 MHz shift)
430,400–430,575 MHz digital communications 430,600–430,925 MHz digital
communications repeater channels 430,925–431,025 MHz multimode channels
431,050–431,825 MHz Repeater input channel freqs 7.6 MHz shift
431,625–431,975 MHz Repeater input channels (1.6 MHz shift)</td>
</tr>
<tr>
<td>432,000–432,100 MHz</td>
<td>500 Hz</td>
<td>MGM, Telegraphy 432,050 MHz Telegraphy Centre of activity</td>
</tr>
<tr>
<td>432,100–432,400 MHz</td>
<td>2.7 kHz</td>
<td>MGM, Telegraphy, SSB 432,200 MHz SSB centre of activity 432,350 MHz
Microwave talkback centre of activity 432,370 MHz Meteo Scatter centre
of activity</td>
</tr>
<tr>
<td>432,400–432,490 MHz</td>
<td>500 Hz</td>
<td>MGM, Telegraphy Beacons Exclusive</td>
</tr>
<tr>
<td>432,191–432,193 MHz</td>
<td>500 Hz</td>
<td>EMGM Experimental MGM</td>
</tr>
<tr>
<td>432,500–432,975 MHz</td>
<td>12 kHz</td>
<td>All mode 432,500 MHz New APRS frequency 432,600–432,9875 Repeater
Input Region 1 Standard, 25 kHz spacing, 2 MHz shift (Channel freq
432,600–432,975 MHz)</td>
</tr>
<tr>
<td>433,000–433,375 MHz</td>
<td>12 kHz</td>
<td>FM, Digital Voice Repeaters Repeater Input Region 1 Standard, 25 kHz
spacing, 1.6 MHz shift</td>
</tr>
<tr>
<td>433,400–433,575 MHz</td>
<td>12 kHz</td>
<td>FM, Digital Voice 433,400 MHz SSTV (FM/AFSK) 433,450 MHz Digital
Voice calling 433,500 MHz FM calling</td>
</tr>
<tr>
<td>433,600–434,000 MHz</td>
<td>none</td>
<td>All mode 433,625–433,775 MHz Digital communications channels 434,000
MHz Centre frequency of digital experiments</td>
</tr>
<tr>
<td>434,000–434,594 MHz</td>
<td>12 kHz</td>
<td>All mode, ATV 434,450–434,575 MHz Digital communications
channels</td>
</tr>
<tr>
<td>434,594–434,981 MHz</td>
<td>12 kHz</td>
<td>All mode 434,600–434,9875 MHz Repeater Output (12.5 kHz spacing 1.6
MHz or 2 MHz shift)</td>
</tr>
<tr>
<td>435,000–436,000 MHz</td>
<td>none</td>
<td>Satellite service</td>
</tr>
<tr>
<td>436,000–438,000 MHz</td>
<td>none</td>
<td>Satellite service, DATV/data DATV/data centre of activity</td>
</tr>
<tr>
<td>438,000–440,000 MHz</td>
<td>none</td>
<td>All mode 438,025–438,175 MHz Digital communication channels
438,200–438,525 MHz Digital communication repeater channels
438,550–438,625 MHz Multi mode 438,650–439,425 MHz Repeater output
channels (7.6 MHz shift) 439,800–439,975 MHz Digital communication link
channels</td>
</tr>
</tbody>
</table>
<hr>
<h1 data-page="13">Formula Sheet</h1>
<h2>Powers of Ten</h2>
<table>
<thead>
<tr>
<th>Power of Ten</th>
<th>Value</th>
<th>Symbol</th>
<th>Prefix</th>
</tr>
</thead>
<tbody>
<tr>
<td>10⁻¹² =</td>
<td>0.000 000 000 001</td>
<td>p</td>
<td>Pico</td>
</tr>
<tr>
<td>10⁻⁹ =</td>
<td>0.000 000 001</td>
<td>n</td>
<td>Nano</td>
</tr>
<tr>
<td>10⁻⁶ =</td>
<td>0.000 001</td>
<td>μ</td>
<td>Micro</td>
</tr>
<tr>
<td>10⁻³ =</td>
<td>0.001</td>
<td>m</td>
<td>Milli</td>
</tr>
<tr>
<td>10⁻² =</td>
<td>0.01</td>
<td>c</td>
<td>Centi</td>
</tr>
<tr>
<td>10⁻¹ =</td>
<td>0.1</td>
<td>d</td>
<td>Deci</td>
</tr>
<tr>
<td>10⁰ =</td>
<td>1</td>
<td>–</td>
<td>–</td>
</tr>
<tr>
<td>10¹ =</td>
<td>10</td>
<td>da</td>
<td>Deca</td>
</tr>
<tr>
<td>10² =</td>
<td>100</td>
<td>h</td>
<td>Hecto</td>
</tr>
<tr>
<td>10³ =</td>
<td>1000</td>
<td>k</td>
<td>Kilo</td>
</tr>
<tr>
<td>10⁶ =</td>
<td>1 000 000</td>
<td>M</td>
<td>Mega</td>
</tr>
<tr>
<td>10⁹ =</td>
<td>1 000 000 000</td>
<td>G</td>
<td>Giga</td>
</tr>
<tr>
<td>10¹² =</td>
<td>1 000 000 000 000</td>
<td>T</td>
<td>Tera</td>
</tr>
</tbody>
</table>
<h2>Powers of Two</h2>
<table>
<thead>
<tr>
<th>Power of Two</th>
<th>Value</th>
<th>Bit</th>
</tr>
</thead>
<tbody>
<tr>
<td>2⁰ =</td>
<td>1</td>
<td>0</td>
</tr>
<tr>
<td>2¹ =</td>
<td>2</td>
<td>1</td>
</tr>
<tr>
<td>2² =</td>
<td>4</td>
<td>2</td>
</tr>
<tr>
<td>2³ =</td>
<td>8</td>
<td>3</td>
</tr>
<tr>
<td>2⁴ =</td>
<td>16</td>
<td>4</td>
</tr>
<tr>
<td>2⁵ =</td>
<td>32</td>
<td>5</td>
</tr>
<tr>
<td>2⁶ =</td>
<td>64</td>
<td>6</td>
</tr>
<tr>
<td>2⁷ =</td>
<td>128</td>
<td>7</td>
</tr>
<tr>
<td>2⁸ =</td>
<td>256</td>
<td>8</td>
</tr>
<tr>
<td>2⁹ =</td>
<td>512</td>
<td>9</td>
</tr>
<tr>
<td>2¹⁰ =</td>
<td>1024</td>
<td>10</td>
</tr>
<tr>
<td>2¹¹ =</td>
<td>2048</td>
<td>11</td>
</tr>
<tr>
<td>2¹² =</td>
<td>4096</td>
<td>12</td>
</tr>
</tbody>
</table>
<hr>
<h2>Resistors</h2>
<h3>Ohm’s Law</h3>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>U</mi><mo>=</mo><mi>R</mi><mo>⋅</mo><mi>I</mi><mspace width="1em"/><mi>R</mi><mo>=</mo><mfrac><mi>U</mi><mi>I</mi></mfrac><mspace width="1em"/><mi>I</mi><mo>=</mo><mfrac><mi>U</mi><mi>R</mi></mfrac></mrow><annotation encoding="application/x-tex">U = R \\cdot I \\quad R = \\frac{U}{I}
\\quad I = \\frac{U}{R}</annotation></semantics></math></span></span></p>
<h3>Internal Resistance</h3>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>R</mi><mi>i</mi></msub><mo>=</mo><mfrac><mrow><mi mathvariant="normal">Δ</mi><mi>U</mi></mrow><mrow><mi mathvariant="normal">Δ</mi><mi>I</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">R_i = \\frac{\\Delta U}{\\Delta
I}</annotation></semantics></math></span></span></p>
<h3>Resistance of Wires</h3>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>R</mi><mo>=</mo><mfrac><mrow><mi>ρ</mi><mo>⋅</mo><mi>l</mi></mrow><msub><mi>A</mi><mtext>Dr</mtext></msub></mfrac><mspace width="1em"/><msub><mi>A</mi><mtext>Dr</mtext></msub><mo>=</mo><mfrac><mrow><msup><mi>d</mi><mn>2</mn></msup><mo>⋅</mo><mi>π</mi></mrow><mn>4</mn></mfrac><mo>=</mo><msup><mi>r</mi><mn>2</mn></msup><mo>⋅</mo><mi>π</mi></mrow><annotation encoding="application/x-tex">R = \\frac{\\rho \\cdot l}{A_{\\text{Dr}}}
\\quad A_{\\text{Dr}} = \\frac{d^2 \\cdot \\pi}{4} = r^2 \\cdot
\\pi</annotation></semantics></math></span></span></p>
<ul>
<li><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>l</mi></mrow><annotation encoding="application/x-tex">l</annotation></semantics></math></span></span>: Wire length</li>
<li><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>A</mi><mtext>Dr</mtext></msub></mrow><annotation encoding="application/x-tex">A_{\\text{Dr}}</annotation></semantics></math></span></span>: Cross-sectional
area of wire</li>
<li><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding="application/x-tex">\\rho</annotation></semantics></math></span></span>: Specific resistance in
Ωmm²/m</li>
</ul>
<p><em>(Table at the end of the formula sheet)</em></p>
<hr>
<h2>Resistor Color Code Table</h2>
<table>
<thead>
<tr>
<th>Color</th>
<th>Value</th>
<th>Multiplier</th>
<th>Tolerance</th>
</tr>
</thead>
<tbody>
<tr>
<td>Silver</td>
<td>–</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo>=</mo><mn>0.01</mn></mrow><annotation encoding="application/x-tex">10^{-2} = 0.01</annotation></semantics></math></span></span></td>
<td>±10%</td>
</tr>
<tr>
<td>Gold</td>
<td>–</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>=</mo><mn>0.1</mn></mrow><annotation encoding="application/x-tex">10^{-1} = 0.1</annotation></semantics></math></span></span></td>
<td>±5%</td>
</tr>
<tr>
<td>Black</td>
<td>0</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>0</mn></msup><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">10^0 = 1</annotation></semantics></math></span></span></td>
<td>–</td>
</tr>
<tr>
<td>Brown</td>
<td>1</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>1</mn></msup><mo>=</mo><mn>10</mn></mrow><annotation encoding="application/x-tex">10^1 = 10</annotation></semantics></math></span></span></td>
<td>±1%</td>
</tr>
<tr>
<td>Red</td>
<td>2</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>2</mn></msup><mo>=</mo><mn>100</mn></mrow><annotation encoding="application/x-tex">10^2 = 100</annotation></semantics></math></span></span></td>
<td>±2%</td>
</tr>
<tr>
<td>Orange</td>
<td>3</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>3</mn></msup><mo>=</mo><mn>1000</mn></mrow><annotation encoding="application/x-tex">10^3 = 1000</annotation></semantics></math></span></span></td>
<td>–</td>
</tr>
<tr>
<td>Yellow</td>
<td>4</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>4</mn></msup><mo>=</mo><mn>10</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^4 = 10\\,000</annotation></semantics></math></span></span></td>
<td>–</td>
</tr>
<tr>
<td>Green</td>
<td>5</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>5</mn></msup><mo>=</mo><mn>100</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^5 = 100\\,000</annotation></semantics></math></span></span></td>
<td>±0.5%</td>
</tr>
<tr>
<td>Blue</td>
<td>6</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>6</mn></msup><mo>=</mo><mn>1</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^6 = 1\\,000\\,000</annotation></semantics></math></span></span></td>
<td>±0.25%</td>
</tr>
<tr>
<td>Violet</td>
<td>7</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>7</mn></msup><mo>=</mo><mn>10</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^7 = 10\\,000\\,000</annotation></semantics></math></span></span></td>
<td>±0.1%</td>
</tr>
<tr>
<td>Gray</td>
<td>8</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>8</mn></msup><mo>=</mo><mn>100</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^8 = 100\\,000\\,000</annotation></semantics></math></span></span></td>
<td>–</td>
</tr>
<tr>
<td>White</td>
<td>9</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>9</mn></msup><mo>=</mo><mn>1</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^9 = 1\\,000\\,000\\,000</annotation></semantics></math></span></span></td>
<td>–</td>
</tr>
<tr>
<td>None</td>
<td>–</td>
<td>–</td>
<td>±20%</td>
</tr>
</tbody>
</table>
<hr>
<p data-page="14">Resistors in Series <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>R</mi><mi>G</mi></msub><mo>=</mo><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub><mo>+</mo><msub><mi>R</mi><mn>3</mn></msub><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><msub><mi>R</mi><mi>N</mi></msub></mrow><annotation encoding="application/x-tex">R_G = R_1 + R_2 +
R_3 + ... + R_N</annotation></semantics></math></span></span> For two resistors: <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>R</mi><mi>G</mi></msub><mo>=</mo><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">R_G = R_1 + R_2</annotation></semantics></math></span></span></p>
<p>Resistors in Parallel <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mfrac><mn>1</mn><msub><mi>R</mi><mi>G</mi></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>1</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>2</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>3</mn></msub></mfrac><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><mfrac><mn>1</mn><msub><mi>R</mi><mi>N</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">\\frac{1}{R_G} =
\\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3} + ... +
\\frac{1}{R_N}</annotation></semantics></math></span></span> For two resistors: <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>R</mi><mi>G</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>R</mi><mn>1</mn></msub><mo>⋅</mo><msub><mi>R</mi><mn>2</mn></msub></mrow><mrow><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub></mrow></mfrac></mrow><annotation encoding="application/x-tex">R_G = \\frac{R_1 \\cdot R_2}{R_1 +
R_2}</annotation></semantics></math></span></span></p>
<p>Voltage Divider (unloaded) <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>U</mi><mi>G</mi></msub><mo>=</mo><msub><mi>U</mi><mn>1</mn></msub><mo>+</mo><msub><mi>U</mi><mn>2</mn></msub><mspace width="1em"/><mfrac><msub><mi>U</mi><mn>1</mn></msub><msub><mi>U</mi><mn>2</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>R</mi><mn>1</mn></msub><msub><mi>R</mi><mn>2</mn></msub></mfrac><mspace width="1em"/><mfrac><msub><mi>U</mi><mn>2</mn></msub><msub><mi>U</mi><mi>G</mi></msub></mfrac><mo>=</mo><mfrac><msub><mi>R</mi><mn>2</mn></msub><mrow><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub></mrow></mfrac></mrow><annotation encoding="application/x-tex">U_G = U_1 +
U_2 \\quad \\frac{U_1}{U_2} = \\frac{R_1}{R_2} \\quad \\frac{U_2}{U_G} =
\\frac{R_2}{R_1 + R_2}</annotation></semantics></math></span></span></p>
<p>Current Divider <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>I</mi><mi>G</mi></msub><mo>=</mo><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><msub><mi>I</mi><mn>2</mn></msub><mspace width="1em"/><mfrac><msub><mi>I</mi><mn>2</mn></msub><msub><mi>I</mi><mn>1</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>R</mi><mn>1</mn></msub><msub><mi>R</mi><mn>2</mn></msub></mfrac></mrow><annotation encoding="application/x-tex">I_G = I_1 + I_2 \\quad
\\frac{I_2}{I_1} = \\frac{R_1}{R_2}</annotation></semantics></math></span></span></p>
<p>Preferred Series for Nominal Values of Resistors and Capacitors</p>
<table>

<thead>
<tr>
<th>Series</th>
<th>Tolerance</th>
<th>Values</th>
</tr>
</thead>
<tbody>
<tr>
<td>E6</td>
<td>20%</td>
<td>1; 1.5; 2.2; 3.3; 4.7; 6.8</td>
</tr>
<tr>
<td>E12</td>
<td>10%</td>
<td>1; 1.2; 1.5; 1.8; 2.2; 2.7; 3.3; 3.9; 4.7; 5.6; 6.8; 8.2</td>
</tr>
<tr>
<td>E24</td>
<td>5%</td>
<td>1; 1.1; 1.2; 1.3; 1.5; 1.6; 1.8; 2; 2.2; 2.4; 2.7; 3; 3.3; 3.6; 3.9;
4.3; 4.7; 5.1; 5.6; 6.2; 6.8; 7.5; 8.2; 9.1</td>
</tr>
</tbody>
</table>
<p>Power <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>P</mi><mo>=</mo><mi>U</mi><mo>⋅</mo><mi>I</mi><mo>=</mo><mfrac><msup><mi>U</mi><mn>2</mn></msup><mi>R</mi></mfrac><mo>=</mo><msup><mi>I</mi><mn>2</mn></msup><mo>⋅</mo><mi>R</mi></mrow><annotation encoding="application/x-tex">P = U \\cdot I = \\frac{U^2}{R} =
I^2 \\cdot R</annotation></semantics></math></span></span> <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>U</mi><mo>=</mo><mfrac><mi>P</mi><mi>I</mi></mfrac><mo>=</mo><msqrt><mrow><mi>P</mi><mo>⋅</mo><mi>R</mi></mrow></msqrt></mrow><annotation encoding="application/x-tex">U = \\frac{P}{I} =
\\sqrt{P \\cdot R}</annotation></semantics></math></span></span> <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>I</mi><mo>=</mo><mfrac><mi>P</mi><mi>U</mi></mfrac><mo>=</mo><msqrt><mfrac><mi>P</mi><mi>R</mi></mfrac></msqrt></mrow><annotation encoding="application/x-tex">I = \\frac{P}{U} =
\\sqrt{\\frac{P}{R}}</annotation></semantics></math></span></span></p>
<p>Work/Energy <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>W</mi><mo>=</mo><mi>P</mi><mo>⋅</mo><mi>t</mi></mrow><annotation encoding="application/x-tex">W = P \\cdot t</annotation></semantics></math></span></span></p>
<p>Efficiency <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>η</mi><mo>=</mo><mfrac><msub><mi>P</mi><mrow><mi>a</mi><mi>b</mi></mrow></msub><msub><mi>P</mi><mrow><mi>z</mi><mi>u</mi></mrow></msub></mfrac><mo>=</mo><mfrac><msub><mi>P</mi><mrow><mi>a</mi><mi>b</mi></mrow></msub><msub><mi>P</mi><mrow><mi>z</mi><mi>u</mi></mrow></msub></mfrac><mo>⋅</mo><mn>100</mn><mi mathvariant="normal">%</mi><mspace width="1em"/><msub><mi>P</mi><mrow><mi>a</mi><mi>b</mi></mrow></msub><mo>=</mo><msub><mi>P</mi><mrow><mi>z</mi><mi>u</mi></mrow></msub><mo>−</mo><msub><mi>P</mi><mi>V</mi></msub></mrow><annotation encoding="application/x-tex">\\eta = \\frac{P_{ab}}{P_{zu}}
= \\frac{P_{ab}}{P_{zu}} \\cdot 100\\% \\quad P_{ab} = P_{zu} -
P_V</annotation></semantics></math></span></span></p>
<p>Alternating Voltage</p>
<p>RMS and Peak Values for Sinusoidal Alternating Voltage <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mover accent="true"><mi>U</mi><mo>^</mo></mover><mo>=</mo><msub><mi>U</mi><mrow><mi>e</mi><mi>f</mi><mi>f</mi></mrow></msub><mo>⋅</mo><msqrt><mn>2</mn></msqrt><mspace width="1em"/><msub><mi>U</mi><mrow><mi>S</mi><mi>S</mi></mrow></msub><mo>=</mo><mn>2</mn><mo>⋅</mo><mover accent="true"><mi>U</mi><mo>^</mo></mover></mrow><annotation encoding="application/x-tex">\\hat{U} = U_{eff} \\cdot \\sqrt{2} \\quad U_{SS} = 2
\\cdot \\hat{U}</annotation></semantics></math></span></span></p>
<p>Angular Frequency <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>ω</mi><mo>=</mo><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><mi>f</mi></mrow><annotation encoding="application/x-tex">\\omega = 2 \\cdot \\pi
\\cdot f</annotation></semantics></math></span></span></p>
<p>Impedance <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>Z</mi><mo>=</mo><msqrt><mrow><msup><mi>R</mi><mn>2</mn></msup><mo>+</mo><msup><mi>X</mi><mn>2</mn></msup></mrow></msqrt></mrow><annotation encoding="application/x-tex">Z = \\sqrt{R^2 +
X^2}</annotation></semantics></math></span></span></p>
<p>Period <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>T</mi><mo>=</mo><mfrac><mn>1</mn><mi>f</mi></mfrac><mspace width="1em"/><mi>f</mi><mo>=</mo><mfrac><mn>1</mn><mi>T</mi></mfrac></mrow><annotation encoding="application/x-tex">T = \\frac{1}{f} \\quad f =
\\frac{1}{T}</annotation></semantics></math></span></span></p>
<p>Z: Impedance X: Reactance</p>
<hr>
<p data-page="15">Inductance/Coil</p>
<p>Inductive Reactance <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>X</mi><mi>L</mi></msub><mo>=</mo><mi>ω</mi><mo>⋅</mo><mi>L</mi></mrow><annotation encoding="application/x-tex">X_L = \\omega \\cdot
L</annotation></semantics></math></span></span></p>
<p>Inductances in Series <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>L</mi><mi>G</mi></msub><mo>=</mo><msub><mi>L</mi><mn>1</mn></msub><mo>+</mo><msub><mi>L</mi><mn>2</mn></msub><mo>+</mo><msub><mi>L</mi><mn>3</mn></msub><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><msub><mi>L</mi><mi>N</mi></msub></mrow><annotation encoding="application/x-tex">L_G = L_1 + L_2 +
L_3 + ... + L_N</annotation></semantics></math></span></span></p>
<p>Inductances in Parallel <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mfrac><mn>1</mn><msub><mi>L</mi><mi>G</mi></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>L</mi><mn>1</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>L</mi><mn>2</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>L</mi><mn>3</mn></msub></mfrac><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><mfrac><mn>1</mn><msub><mi>L</mi><mi>N</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">\\frac{1}{L_G} =
\\frac{1}{L_1} + \\frac{1}{L_2} + \\frac{1}{L_3} + ... +
\\frac{1}{L_N}</annotation></semantics></math></span></span></p>
<p>Inductance of a Toroidal Coil <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mo>=</mo><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mo>⋅</mo><msub><mi>μ</mi><mi>r</mi></msub><mo>⋅</mo><msup><mi>N</mi><mn>2</mn></msup><mo>⋅</mo><msub><mi>A</mi><mi>S</mi></msub></mrow><msub><mi>l</mi><mi>m</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">L =
\\frac{\\mu_0 \\cdot \\mu_r \\cdot N^2 \\cdot A_S}{l_m}</annotation></semantics></math></span></span></p>
<p>Inductance of a Long Cylindrical Coil <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mo>=</mo><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mo>⋅</mo><msub><mi>μ</mi><mi>r</mi></msub><mo>⋅</mo><msup><mi>N</mi><mn>2</mn></msup><mo>⋅</mo><msub><mi>A</mi><mi>S</mi></msub></mrow><mi>l</mi></mfrac></mrow><annotation encoding="application/x-tex">L =
\\frac{\\mu_0 \\cdot \\mu_r \\cdot N^2 \\cdot A_S}{l}</annotation></semantics></math></span></span></p>
<p>Inductance of Toroidal Core Coils Also for multi-layer coils <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mo>=</mo><msup><mi>N</mi><mn>2</mn></msup><mo>⋅</mo><msub><mi>A</mi><mi>L</mi></msub></mrow><annotation encoding="application/x-tex">L = N^2 \\cdot A_L</annotation></semantics></math></span></span></p>
<p>Magnetic Field Strength in a Toroidal Coil <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>H</mi><mo>=</mo><mfrac><mrow><mi>I</mi><mo>⋅</mo><mi>N</mi></mrow><msub><mi>l</mi><mi>m</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">H = \\frac{I \\cdot N}{l_m}</annotation></semantics></math></span></span></p>
<p>Magnetic Flux Density <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>B</mi><mi>m</mi></msub><mo>=</mo><msub><mi>μ</mi><mi>r</mi></msub><mo>⋅</mo><msub><mi>μ</mi><mn>0</mn></msub><mo>⋅</mo><mi>H</mi></mrow><annotation encoding="application/x-tex">B_m = \\mu_r \\cdot
\\mu_0 \\cdot H</annotation></semantics></math></span></span></p>
<p>Transformer / Coupling Transformer</p>
<p>Turns Ratio <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mover accent="true"><mi>u</mi><mo>¨</mo></mover><mo>=</mo><mfrac><msub><mi>N</mi><mi>P</mi></msub><msub><mi>N</mi><mi>S</mi></msub></mfrac><mo>=</mo><mfrac><msub><mi>U</mi><mi>P</mi></msub><msub><mi>U</mi><mi>S</mi></msub></mfrac><mo>=</mo><mfrac><msub><mi>I</mi><mi>S</mi></msub><msub><mi>I</mi><mi>P</mi></msub></mfrac><mo>=</mo><msqrt><mfrac><msub><mi>Z</mi><mi>P</mi></msub><msub><mi>Z</mi><mi>S</mi></msub></mfrac></msqrt></mrow><annotation encoding="application/x-tex">\\ddot{u} = \\frac{N_P}{N_S} =
\\frac{U_P}{U_S} = \\frac{I_S}{I_P} = \\sqrt{\\frac{Z_P}{Z_S}}</annotation></semantics></math></span></span></p>
<p>Winding Current Capacity <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>I</mi><mo>=</mo><mi>S</mi><mo>⋅</mo><msub><mi>A</mi><mrow><mi>D</mi><mi>r</mi></mrow></msub><mtext>\xA0with\xA0</mtext><mi>S</mi><mo>≈</mo><mn>2</mn><mo separator="true">,</mo><mn>5</mn><mfrac><mtext>A</mtext><msup><mtext>mm</mtext><mn>2</mn></msup></mfrac></mrow><annotation encoding="application/x-tex">I = S \\cdot
A_{Dr} \\text{ with } S \\approx 2,5
\\frac{\\text{A}}{\\text{mm}^2}</annotation></semantics></math></span></span></p>
<p>Capacitance/Capacitor</p>
<p>Capacitive Reactance <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>X</mi><mi>C</mi></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mi>ω</mi><mo>⋅</mo><mi>C</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">X_C =
\\frac{1}{\\omega \\cdot C}</annotation></semantics></math></span></span></p>
<p>Capacitors in Series <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mfrac><mn>1</mn><msub><mi>C</mi><mi>G</mi></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>C</mi><mn>1</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>C</mi><mn>2</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>C</mi><mn>3</mn></msub></mfrac><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><mfrac><mn>1</mn><msub><mi>C</mi><mi>N</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">\\frac{1}{C_G} =
\\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3} + ... +
\\frac{1}{C_N}</annotation></semantics></math></span></span></p>
<p>Capacitors in Parallel <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>C</mi><mi>G</mi></msub><mo>=</mo><msub><mi>C</mi><mn>1</mn></msub><mo>+</mo><msub><mi>C</mi><mn>2</mn></msub><mo>+</mo><msub><mi>C</mi><mn>3</mn></msub><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><msub><mi>C</mi><mi>N</mi></msub></mrow><annotation encoding="application/x-tex">C_G = C_1 + C_2 +
C_3 + ... + C_N</annotation></semantics></math></span></span></p>
<p>Electric Field Strength in a Uniform Field <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>E</mi><mo>=</mo><mfrac><mi>U</mi><mi>d</mi></mfrac></mrow><annotation encoding="application/x-tex">E = \\frac{U}{d}</annotation></semantics></math></span></span></p>
<p>Capacitance of a Capacitor <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>C</mi><mo>=</mo><msub><mi>ϵ</mi><mn>0</mn></msub><mo>⋅</mo><msub><mi>ϵ</mi><mi>r</mi></msub><mo>⋅</mo><mfrac><mi>A</mi><mi>d</mi></mfrac></mrow><annotation encoding="application/x-tex">C = \\epsilon_0
\\cdot \\epsilon_r \\cdot \\frac{A}{d}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi></mrow><annotation encoding="application/x-tex">A</annotation></semantics></math></span></span>: Capacitor Plate Area <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi></mrow><annotation encoding="application/x-tex">d</annotation></semantics></math></span></span>: Plate Distance <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>ϵ</mi><mi>r</mi></msub></mrow><annotation encoding="application/x-tex">\\epsilon_r</annotation></semantics></math></span></span>: Relative Permittivity (Table
at the end of the Formula Sheet)</p>
<hr>
<p data-page="16">Filter</p>
<p>RC Low-pass / RC High-pass <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mi mathvariant="normal">g</mi></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><mi>R</mi><mo>⋅</mo><mi>C</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">f_{\\mathrm{g}} = \\frac{1}{2 \\cdot \\pi \\cdot R
\\cdot C}</annotation></semantics></math></span></span> <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi mathvariant="normal">g</mi></msub></mrow><annotation encoding="application/x-tex">f_{\\mathrm{g}}</annotation></semantics></math></span></span>:
Cutoff frequency (frequency at −3 dB point)</p>
<p>RL Low-pass / RL High-pass <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mi mathvariant="normal">g</mi></msub><mo>=</mo><mfrac><mi>R</mi><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><mi>L</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">f_{\\mathrm{g}} = \\frac{R}{2 \\cdot \\pi \\cdot
L}</annotation></semantics></math></span></span></p>
<p>Resonant Circuit</p>
<p>It holds that <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mn>0</mn></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><msqrt><mrow><mi>L</mi><mo>⋅</mo><mi>C</mi></mrow></msqrt></mrow></mfrac></mrow><annotation encoding="application/x-tex">f_0 = \\frac{1}{2 \\cdot \\pi
\\cdot \\sqrt{L \\cdot C}}</annotation></semantics></math></span></span> At resonance, <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>X</mi><mi>C</mi></msub><mo>=</mo><msub><mi>X</mi><mi>L</mi></msub></mrow><annotation encoding="application/x-tex">X_C = X_L</annotation></semantics></math></span></span>:</p>
<p>Series Resonant Circuit <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>B</mi><mo>=</mo><mfrac><msub><mi>R</mi><mi>s</mi></msub><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><mi>L</mi></mrow></mfrac><mo separator="true">,</mo><mspace width="1em"/><mi>Q</mi><mo>=</mo><mfrac><msub><mi>f</mi><mn>0</mn></msub><mi>B</mi></mfrac><mo>=</mo><mfrac><msub><mi>X</mi><mi>L</mi></msub><msub><mi>R</mi><mi>s</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">B = \\frac{R_s}{2
\\cdot \\pi \\cdot L}, \\quad Q = \\frac{f_0}{B} =
\\frac{X_L}{R_s}</annotation></semantics></math></span></span></p>
<p>Parallel Resonant Circuit <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>B</mi><mo>=</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><msub><mi>R</mi><mi>p</mi></msub><mo>⋅</mo><mi>C</mi></mrow></mfrac><mo separator="true">,</mo><mspace width="1em"/><mi>Q</mi><mo>=</mo><mfrac><msub><mi>f</mi><mn>0</mn></msub><mi>B</mi></mfrac><mo>=</mo><mfrac><msub><mi>R</mi><mi>p</mi></msub><msub><mi>X</mi><mi>L</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">B = \\frac{1}{2
\\cdot \\pi \\cdot R_p \\cdot C}, \\quad Q = \\frac{f_0}{B} =
\\frac{R_p}{X_L}</annotation></semantics></math></span></span></p>
<p>Transistor</p>
<p>For DC: <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>B</mi><mo>=</mo><mfrac><msub><mi>I</mi><mi>C</mi></msub><msub><mi>I</mi><mi>B</mi></msub></mfrac><mo separator="true">,</mo><mspace width="1em"/><msub><mi>I</mi><mi>E</mi></msub><mo>=</mo><msub><mi>I</mi><mi>C</mi></msub><mo>+</mo><msub><mi>I</mi><mi>B</mi></msub></mrow><annotation encoding="application/x-tex">B = \\frac{I_C}{I_B}, \\quad I_E =
I_C + I_B</annotation></semantics></math></span></span> <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>B</mi></mrow><annotation encoding="application/x-tex">B</annotation></semantics></math></span></span>: DC current
gain</p>
<p>For AC: <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>v</mi><mi>I</mi></msub><mo>=</mo><mi>β</mi><mo>=</mo><mfrac><mrow><mi mathvariant="normal">Δ</mi><msub><mi>I</mi><mi>C</mi></msub></mrow><mrow><mi mathvariant="normal">Δ</mi><msub><mi>I</mi><mi>B</mi></msub></mrow></mfrac><mo separator="true">,</mo><mspace width="1em"/><msub><mi>v</mi><mi>U</mi></msub><mo>=</mo><mi>β</mi><mo>=</mo><mfrac><mrow><mi mathvariant="normal">Δ</mi><msub><mi>U</mi><mrow><mi>C</mi><mi>E</mi></mrow></msub></mrow><mrow><mi mathvariant="normal">Δ</mi><msub><mi>U</mi><mrow><mi>B</mi><mi>E</mi></mrow></msub></mrow></mfrac><mo separator="true">,</mo><mspace width="1em"/><msub><mi>v</mi><mi>P</mi></msub><mo>=</mo><msup><mi>β</mi><mn>2</mn></msup><mo>=</mo><msub><mi>v</mi><mi>U</mi></msub><mo>⋅</mo><msub><mi>v</mi><mi>I</mi></msub></mrow><annotation encoding="application/x-tex">v_I = \\beta = \\frac{\\Delta
I_C}{\\Delta I_B}, \\quad v_U = \\beta = \\frac{\\Delta U_{CE}}{\\Delta
U_{BE}}, \\quad v_P = \\beta^2 = v_U \\cdot v_I</annotation></semantics></math></span></span> <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>β</mi></mrow><annotation encoding="application/x-tex">\\beta</annotation></semantics></math></span></span>: AC current gain</p>
<p>Intermediate Frequency and Image Frequencies</p>
<p>To maintain clarity, the case <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub><mo>=</mo><msub><mi>f</mi><mi>E</mi></msub><mo>+</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow><annotation encoding="application/x-tex">f_{ZF} =
f_E + f_{OSZ}</annotation></semantics></math></span></span> is not considered.</p>
<p>Intermediate Frequency <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub><mo>=</mo><mi mathvariant="normal">∣</mi><msub><mi>f</mi><mi>E</mi></msub><mo>−</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub><mi mathvariant="normal">∣</mi><mo>=</mo><mrow><mo fence="true">{</mo><mtable rowspacing="0.36em" columnalign="left left" columnspacing="1em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub><mo>−</mo><msub><mi>f</mi><mi>E</mi></msub></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mtext>if\xA0</mtext><msub><mi>f</mi><mi>E</mi></msub><mo>&lt;</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><msub><mi>f</mi><mi>E</mi></msub><mo>−</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mtext>if\xA0</mtext><msub><mi>f</mi><mi>E</mi></msub><mo>&gt;</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow></mstyle></mtd></mtr></mtable></mrow></mrow><annotation encoding="application/x-tex">f_{ZF} = |f_E -
f_{OSZ}| = \\begin{cases}
f_{OSZ} - f_E &amp; \\text{if } f_E &lt; f_{OSZ} \\\\
f_E - f_{OSZ} &amp; \\text{if } f_E &gt; f_{OSZ}
\\end{cases}</annotation></semantics></math></span></span> <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub></mrow><annotation encoding="application/x-tex">f_{ZF}</annotation></semantics></math></span></span>:
Intermediate frequency<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi>E</mi></msub></mrow><annotation encoding="application/x-tex">f_E</annotation></semantics></math></span></span>: Input frequency<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow><annotation encoding="application/x-tex">f_{OSZ}</annotation></semantics></math></span></span>: Oscillator frequency</p>
<p>Image Frequency <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mi>S</mi></msub><mo>=</mo><mn>2</mn><mo>⋅</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub><mo>−</mo><msub><mi>f</mi><mi>E</mi></msub><mo>=</mo><mrow><mo fence="true">{</mo><mtable rowspacing="0.36em" columnalign="left left" columnspacing="1em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub><mo>+</mo><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub><mo>=</mo><msub><mi>f</mi><mi>E</mi></msub><mo>+</mo><mn>2</mn><mo>⋅</mo><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mtext>if\xA0</mtext><msub><mi>f</mi><mi>E</mi></msub><mo>&lt;</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub><mo>−</mo><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub><mo>=</mo><msub><mi>f</mi><mi>E</mi></msub><mo>−</mo><mn>2</mn><mo>⋅</mo><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mtext>if\xA0</mtext><msub><mi>f</mi><mi>E</mi></msub><mo>&gt;</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow></mstyle></mtd></mtr></mtable></mrow></mrow><annotation encoding="application/x-tex">f_S = 2 \\cdot f_{OSZ} -
f_E = \\begin{cases}
f_{OSZ} + f_{ZF} = f_E + 2 \\cdot f_{ZF} &amp; \\text{if } f_E &lt;
f_{OSZ} \\\\
f_{OSZ} - f_{ZF} = f_E - 2 \\cdot f_{ZF} &amp; \\text{if } f_E &gt;
f_{OSZ}
\\end{cases}</annotation></semantics></math></span></span></p>
<hr>
<p data-page="17">Level</p>
<p>Power and Voltage Levels</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>p</mi><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><mi>P</mi><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">W</mi></mrow></mrow></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi><mi mathvariant="normal">m</mi></mrow></mrow><annotation encoding="application/x-tex">p = 10 \\cdot \\log_{10} \\left(
\\frac{P}{1\\,\\mathrm{mW}} \\right) \\,\\mathrm{dBm}</annotation></semantics></math></span></span></p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>p</mi><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><mi>P</mi><mrow><mn>1</mn><mtext> </mtext><mi mathvariant="normal">W</mi></mrow></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi><mi mathvariant="normal">W</mi></mrow></mrow><annotation encoding="application/x-tex">p = 10 \\cdot \\log_{10} \\left(
\\frac{P}{1\\,\\mathrm{W}} \\right) \\,\\mathrm{dBW}</annotation></semantics></math></span></span></p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>u</mi><mo>=</mo><mn>20</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><mi>P</mi><mrow><mn>0,775</mn><mtext> </mtext><mi mathvariant="normal">V</mi></mrow></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi><mi mathvariant="normal">u</mi></mrow></mrow><annotation encoding="application/x-tex">u = 20 \\cdot \\log_{10} \\left(
\\frac{P}{0{,}775\\,\\mathrm{V}} \\right) \\,\\mathrm{dBu}</annotation></semantics></math></span></span></p>
<p>Gain / Amplification</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>g</mi><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>P</mi><mn>2</mn></msub><msub><mi>P</mi><mn>1</mn></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow><mspace width="1em"/><mspace width="1em"/><mi>g</mi><mo>=</mo><mn>20</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>U</mi><mn>2</mn></msub><msub><mi>U</mi><mn>1</mn></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">g = 10 \\cdot \\log_{10} \\left(
\\frac{P_2}{P_1} \\right) \\,\\mathrm{dB} \\quad \\quad g = 20 \\cdot \\log_{10}
\\left( \\frac{U_2}{U_1} \\right) \\,\\mathrm{dB}</annotation></semantics></math></span></span></p>
<p>Attenuation / Loss</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>a</mi><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>P</mi><mn>1</mn></msub><msub><mi>P</mi><mn>2</mn></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow><mspace width="1em"/><mspace width="1em"/><mi>a</mi><mo>=</mo><mn>20</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>U</mi><mn>1</mn></msub><msub><mi>U</mi><mn>2</mn></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">a = 10 \\cdot \\log_{10} \\left(
\\frac{P_1}{P_2} \\right) \\,\\mathrm{dB} \\quad \\quad a = 20 \\cdot \\log_{10}
\\left( \\frac{U_1}{U_2} \\right) \\,\\mathrm{dB}</annotation></semantics></math></span></span></p>
<table>
<thead>
<tr>
<th>dB</th>
<th>Power Ratio</th>
<th>Voltage Ratio</th>
</tr>
</thead>
<tbody>
<tr>
<td>-20 dB</td>
<td>0.01</td>
<td>0.1</td>
</tr>
<tr>
<td>-10 dB</td>
<td>0.1</td>
<td>0.32</td>
</tr>
<tr>
<td>-6 dB</td>
<td>0.25</td>
<td>0.5</td>
</tr>
<tr>
<td>-3 dB</td>
<td>0.5</td>
<td>0.71</td>
</tr>
<tr>
<td>-1 dB</td>
<td>0.79</td>
<td>0.89</td>
</tr>
<tr>
<td>0 dB</td>
<td>1</td>
<td>1</td>
</tr>
<tr>
<td>1 dB</td>
<td>1.26</td>
<td>1.12</td>
</tr>
<tr>
<td>3 dB</td>
<td>2</td>
<td>1.41</td>
</tr>
<tr>
<td>6 dB</td>
<td>4</td>
<td>2</td>
</tr>
<tr>
<td>10 dB</td>
<td>10</td>
<td>3.16</td>
</tr>
<tr>
<td>20 dB</td>
<td>100</td>
<td>10</td>
</tr>
</tbody>
</table>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mn>1</mn></msub></mrow><annotation encoding="application/x-tex">P_1</annotation></semantics></math></span></span>: Input power<br> <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">P_2</annotation></semantics></math></span></span>: Output power<br> <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mn>1</mn></msub></mrow><annotation encoding="application/x-tex">U_1</annotation></semantics></math></span></span>: Input voltage<br> <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">U_2</annotation></semantics></math></span></span>: Output voltage</p>
<p>Radiated Power and Gain of Antennas</p>
<p>ERP</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>p</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>=</mo><msub><mi>p</mi><mi>S</mi></msub><mo>−</mo><mi>a</mi><mo>+</mo><msub><mi>g</mi><mi>d</mi></msub></mrow><annotation encoding="application/x-tex">p_{\\mathrm{ERP}} = p_S - a +
g_d</annotation></semantics></math></span></span></p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>P</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>=</mo><msub><mi>P</mi><mi>S</mi></msub><mo>⋅</mo><msup><mn>10</mn><mfrac><mrow><msub><mi>g</mi><mi>d</mi></msub><mo>−</mo><mi>a</mi></mrow><mrow><mn>10</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow></mfrac></msup></mrow><annotation encoding="application/x-tex">P_{\\mathrm{ERP}} = P_S \\cdot
10^{\\frac{g_d - a}{10\\,\\mathrm{dB}}}</annotation></semantics></math></span></span></p>
<p>Electric Field Strength in the Far Field of an Antenna</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>E</mi><mo>=</mo><mfrac><msqrt><mrow><mn>30</mn><mtext> </mtext><mi mathvariant="normal">Ω</mi><mo>⋅</mo><msub><mi>P</mi><mi>A</mi></msub><mo>⋅</mo><msub><mi>G</mi><mi>i</mi></msub></mrow></msqrt><mi>d</mi></mfrac><mo>=</mo><mfrac><msqrt><mrow><mn>30</mn><mtext> </mtext><mi mathvariant="normal">Ω</mi><mo>⋅</mo><msub><mi>P</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">I</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub></mrow></msqrt><mi>d</mi></mfrac></mrow><annotation encoding="application/x-tex">E = \\frac{\\sqrt{30\\,\\Omega \\cdot P_A
\\cdot G_i}}{d} = \\frac{\\sqrt{30\\,\\Omega \\cdot
P_{\\mathrm{EIRP}}}}{d}</annotation></semantics></math></span></span></p>
<p>Applies for free-space propagation for <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi><mo>&gt;</mo><mfrac><mi>λ</mi><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">d
&gt; \\frac{\\lambda}{2 \\cdot \\pi}</annotation></semantics></math></span></span><br> <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi>A</mi></msub></mrow><annotation encoding="application/x-tex">P_A</annotation></semantics></math></span></span>: Power at the antenna</p>
<p>Gain of Antennas</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>G</mi><mi>i</mi></msub><mo>=</mo><msub><mi>G</mi><mi>d</mi></msub><mo>⋅</mo><mn>1,64</mn><mspace width="1em"/><mspace width="1em"/><msub><mi>g</mi><mi>i</mi></msub><mo>=</mo><msub><mi>g</mi><mi>d</mi></msub><mo>+</mo><mn>2,15</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow><mspace width="1em"/><mspace width="1em"/><mi>G</mi><mo>=</mo><msup><mn>10</mn><mfrac><mi>g</mi><mrow><mn>10</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow></mfrac></msup></mrow><annotation encoding="application/x-tex">G_i = G_d \\cdot 1{,}64 \\quad \\quad g_i =
g_d + 2{,}15\\,\\mathrm{dB} \\quad \\quad G =
10^{\\frac{g}{10\\,\\mathrm{dB}}}</annotation></semantics></math></span></span></p>
<p>EIRP</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>p</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">I</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>=</mo><msub><mi>p</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>+</mo><mn>2,15</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">p_{\\mathrm{EIRP}} = p_{\\mathrm{ERP}} +
2{,}15\\,\\mathrm{dB}</annotation></semantics></math></span></span></p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>P</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">I</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>=</mo><msub><mi>P</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>⋅</mo><mn>1,64</mn><mo>=</mo><msub><mi>P</mi><mi>S</mi></msub><mo>⋅</mo><msup><mn>10</mn><mfrac><mrow><msub><mi>g</mi><mi>d</mi></msub><mo>−</mo><mi>a</mi><mo>+</mo><mn>2,15</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><mrow><mn>10</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow></mfrac></msup></mrow><annotation encoding="application/x-tex">P_{\\mathrm{EIRP}} = P_{\\mathrm{ERP}}
\\cdot 1{,}64 = P_S \\cdot 10^{\\frac{g_d - a +
2{,}15\\,\\mathrm{dB}}{10\\,\\mathrm{dB}}}</annotation></semantics></math></span></span></p>
<p>Half-Wave Dipole</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>G</mi><mi>i</mi></msub><mo>=</mo><mn>1,64</mn><mspace width="1em"/><mspace width="1em"/><msub><mi>g</mi><mi>i</mi></msub><mo>=</mo><mn>2,15</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">G_i = 1{,}64 \\quad \\quad g_i =
2{,}15\\,\\mathrm{dB}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>λ</mi><mi mathvariant="normal">/</mi><mn>4</mn></mrow><annotation encoding="application/x-tex">\\lambda/4</annotation></semantics></math></span></span> Vertical Antenna with
Ground Reflection</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>G</mi><mi>i</mi></msub><mo>=</mo><mn>3,28</mn><mspace width="1em"/><mspace width="1em"/><msub><mi>g</mi><mi>i</mi></msub><mo>=</mo><mn>5,15</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">G_i = 3{,}28 \\quad \\quad g_i =
5{,}15\\,\\mathrm{dB}</annotation></semantics></math></span></span></p>
<p>Parabolic Reflector Antenna</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>g</mi><mi>i</mi></msub><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">[</mo><msup><mrow><mo fence="true">(</mo><mfrac><mrow><mi>π</mi><mo>⋅</mo><mi>d</mi></mrow><mi>λ</mi></mfrac><mo fence="true">)</mo></mrow><mn>2</mn></msup><mo>⋅</mo><mi>η</mi><mo fence="true">]</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">g_i = 10 \\cdot \\log_{10} \\left[ \\left(
\\frac{\\pi \\cdot d}{\\lambda} \\right)^2 \\cdot \\eta \\right]
\\,\\mathrm{dB}</annotation></semantics></math></span></span></p>
<hr>
<p data-page="18">Noise</p>
<p>Thermal Noise <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>P</mi><mi mathvariant="normal">R</mi></msub><mo>=</mo><mi>k</mi><mo>⋅</mo><msub><mi>T</mi><mi mathvariant="normal">K</mi></msub><mo>⋅</mo><mi>B</mi></mrow><annotation encoding="application/x-tex">P_{\\mathrm{R}} = k \\cdot
T_{\\mathrm{K}} \\cdot B</annotation></semantics></math></span></span> <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>p</mi><mi mathvariant="normal">R</mi></msub><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>B</mi><mn>1</mn></msub><msub><mi>B</mi><mn>2</mn></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">\\Delta
p_{\\mathrm{R}} = 10 \\cdot \\log_{10} \\left( \\frac{B_1}{B_2} \\right) \\,
\\mathrm{dB}</annotation></semantics></math></span></span> <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>U</mi><mi mathvariant="normal">R</mi></msub><mo>=</mo><mn>2</mn><mo>⋅</mo><msqrt><mrow><msub><mi>P</mi><mi mathvariant="normal">R</mi></msub><mo>⋅</mo><mi>R</mi></mrow></msqrt></mrow><annotation encoding="application/x-tex">U_{\\mathrm{R}} = 2
\\cdot \\sqrt{P_{\\mathrm{R}} \\cdot R}</annotation></semantics></math></span></span> <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi mathvariant="normal">R</mi></msub></mrow><annotation encoding="application/x-tex">P_{\\mathrm{R}}</annotation></semantics></math></span></span> : Noise power<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>p</mi><mi mathvariant="normal">R</mi></msub></mrow><annotation encoding="application/x-tex">\\Delta p_{\\mathrm{R}}</annotation></semantics></math></span></span> : Level
difference of noise powers in <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>B</mi><mn>1</mn></msub></mrow><annotation encoding="application/x-tex">B_1</annotation></semantics></math></span></span>
and <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>B</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">B_2</annotation></semantics></math></span></span>, e.g., in dB</p>
<p>Signal-to-Noise Ratio (SNR) <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mrow><mi mathvariant="normal">S</mi><mi mathvariant="normal">N</mi><mi mathvariant="normal">R</mi></mrow><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>P</mi><mi mathvariant="normal">S</mi></msub><msub><mi>P</mi><mi mathvariant="normal">N</mi></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow><mo>=</mo><mn>20</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>U</mi><mi mathvariant="normal">S</mi></msub><msub><mi>U</mi><mi mathvariant="normal">N</mi></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">\\mathrm{SNR}
= 10 \\cdot \\log_{10} \\left( \\frac{P_{\\mathrm{S}}}{P_{\\mathrm{N}}}
\\right) \\, \\mathrm{dB} = 20 \\cdot \\log_{10} \\left(
\\frac{U_{\\mathrm{S}}}{U_{\\mathrm{N}}} \\right) \\,
\\mathrm{dB}</annotation></semantics></math></span></span></p>
<p>Shannon-Hartley Law for AWGN Channel <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>C</mi><mo>=</mo><mfrac><mi>B</mi><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant="normal">H</mi><mi mathvariant="normal">z</mi></mrow></mrow></mfrac><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mrow><mo fence="true">(</mo><mn>1</mn><mo>+</mo><mfrac><msub><mi>P</mi><mi mathvariant="normal">S</mi></msub><msub><mi>P</mi><mi mathvariant="normal">N</mi></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mfrac><mrow><mi mathvariant="normal">b</mi><mi mathvariant="normal">i</mi><mi mathvariant="normal">t</mi></mrow><mi mathvariant="normal">s</mi></mfrac></mrow><annotation encoding="application/x-tex">C =
\\frac{B}{1 \\, \\mathrm{Hz}} \\cdot \\log_2 \\left( 1 +
\\frac{P_{\\mathrm{S}}}{P_{\\mathrm{N}}} \\right) \\,
\\frac{\\mathrm{bit}}{\\mathrm{s}}</annotation></semantics></math></span></span></p>
<p>Noise Figure <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>F</mi><mo>=</mo><mfrac><msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>P</mi><mi mathvariant="normal">S</mi></msub><msub><mi>P</mi><mi mathvariant="normal">N</mi></msub></mfrac><mo fence="true">)</mo></mrow><mrow><mi mathvariant="normal">i</mi><mi mathvariant="normal">n</mi><mi mathvariant="normal">p</mi><mi mathvariant="normal">u</mi><mi mathvariant="normal">t</mi></mrow></msub><msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>P</mi><mi mathvariant="normal">S</mi></msub><msub><mi>P</mi><mi mathvariant="normal">N</mi></msub></mfrac><mo fence="true">)</mo></mrow><mrow><mi mathvariant="normal">o</mi><mi mathvariant="normal">u</mi><mi mathvariant="normal">t</mi><mi mathvariant="normal">p</mi><mi mathvariant="normal">u</mi><mi mathvariant="normal">t</mi></mrow></msub></mfrac></mrow><annotation encoding="application/x-tex">F = \\frac{\\left(
\\frac{P_{\\mathrm{S}}}{P_{\\mathrm{N}}} \\right)_{\\mathrm{input}}}{\\left(
\\frac{P_{\\mathrm{S}}}{P_{\\mathrm{N}}}
\\right)_{\\mathrm{output}}}</annotation></semantics></math></span></span> <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>a</mi><mi mathvariant="normal">F</mi></msub><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mo stretchy="false">(</mo><mi>F</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">a_{\\mathrm{F}} = 10 \\cdot \\log_{10} (F)</annotation></semantics></math></span></span>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>a</mi><mi mathvariant="normal">F</mi></msub><mo>=</mo><msub><mrow><mi mathvariant="normal">S</mi><mi mathvariant="normal">N</mi><mi mathvariant="normal">R</mi></mrow><mrow><mi mathvariant="normal">i</mi><mi mathvariant="normal">n</mi><mi mathvariant="normal">p</mi><mi mathvariant="normal">u</mi><mi mathvariant="normal">t</mi></mrow></msub><mo>−</mo><msub><mrow><mi mathvariant="normal">S</mi><mi mathvariant="normal">N</mi><mi mathvariant="normal">R</mi></mrow><mrow><mi mathvariant="normal">o</mi><mi mathvariant="normal">u</mi><mi mathvariant="normal">t</mi><mi mathvariant="normal">p</mi><mi mathvariant="normal">u</mi><mi mathvariant="normal">t</mi></mrow></msub></mrow><annotation encoding="application/x-tex">a_{\\mathrm{F}} =
\\mathrm{SNR}_{\\mathrm{input}} -
\\mathrm{SNR}_{\\mathrm{output}}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi mathvariant="normal">S</mi></msub></mrow><annotation encoding="application/x-tex">P_{\\mathrm{S}}</annotation></semantics></math></span></span> : Signal
power<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mi mathvariant="normal">N</mi></msub></mrow><annotation encoding="application/x-tex">U_{\\mathrm{N}}</annotation></semantics></math></span></span> : Noise
voltage<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi mathvariant="normal">N</mi></msub></mrow><annotation encoding="application/x-tex">P_{\\mathrm{N}}</annotation></semantics></math></span></span> : Noise power<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mi mathvariant="normal">S</mi></msub></mrow><annotation encoding="application/x-tex">U_{\\mathrm{S}}</annotation></semantics></math></span></span> : Signal
voltage<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>C</mi></mrow><annotation encoding="application/x-tex">C</annotation></semantics></math></span></span> : Maximum data transmission
rate<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>B</mi></mrow><annotation encoding="application/x-tex">B</annotation></semantics></math></span></span> : Bandwidth in Hz</p>
<p>Logarithm to base 2 <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mo stretchy="false">(</mo><mn>2</mn><mo stretchy="false">)</mo></mrow></mfrac></mrow><annotation encoding="application/x-tex">\\log_2(x) =
\\frac{\\log_{10}(x)}{\\log_{10}(2)}</annotation></semantics></math></span></span></p>
<p>Amplitude Modulation</p>
<p>Modulation Index <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>m</mi><mo>=</mo><mfrac><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></msub><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mi mathvariant="normal">T</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">m =
\\frac{\\hat{U}_{\\mathrm{mod}}}{\\hat{U}_{\\mathrm{T}}}</annotation></semantics></math></span></span></p>
<p>Bandwidth <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>B</mi><mo>=</mo><mn>2</mn><mo>⋅</mo><msub><mi>f</mi><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi><mtext>\xA0</mtext><mi mathvariant="normal">m</mi><mi mathvariant="normal">a</mi><mi mathvariant="normal">x</mi></mrow></msub></mrow><annotation encoding="application/x-tex">B = 2 \\cdot f_{\\mathrm{mod\\
max}}</annotation></semantics></math></span></span></p>
<p><strong>Diagram / Chart:</strong> Amplitude Modulation. The diagram
shows a modulated signal with carrier amplitude <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mi mathvariant="normal">T</mi></msub></mrow><annotation encoding="application/x-tex">\\hat{U}_{\\mathrm{T}}</annotation></semantics></math></span></span> and modulation
amplitude <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></msub></mrow><annotation encoding="application/x-tex">\\hat{U}_{\\mathrm{mod}}</annotation></semantics></math></span></span>.</p>
<p>Frequency Modulation</p>
<p>Modulation Index <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>m</mi><mo>=</mo><mfrac><mrow><mi mathvariant="normal">Δ</mi><msub><mi>f</mi><mi mathvariant="normal">T</mi></msub></mrow><msub><mi>f</mi><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></msub></mfrac></mrow><annotation encoding="application/x-tex">m = \\frac{\\Delta
f_{\\mathrm{T}}}{f_{\\mathrm{mod}}}</annotation></semantics></math></span></span> <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>f</mi><mi mathvariant="normal">T</mi></msub></mrow><annotation encoding="application/x-tex">\\Delta f_{\\mathrm{T}}</annotation></semantics></math></span></span> : Frequency
deviation</p>
<p>Carson Bandwidth <span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>B</mi><mo>≈</mo><mn>2</mn><mo>⋅</mo><mo stretchy="false">(</mo><mi mathvariant="normal">Δ</mi><msub><mi>f</mi><mi mathvariant="normal">T</mi></msub><mo>+</mo><msub><mi>f</mi><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi><mtext>\xA0</mtext><mi mathvariant="normal">m</mi><mi mathvariant="normal">a</mi><mi mathvariant="normal">x</mi></mrow></msub><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">B \\approx 2 \\cdot
(\\Delta f_{\\mathrm{T}} + f_{\\mathrm{mod\\ max}})</annotation></semantics></math></span></span> Approximate FM
bandwidth <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>B</mi></mrow><annotation encoding="application/x-tex">B</annotation></semantics></math></span></span> contains about 99% of
the total signal power</p>
<hr>
<p data-page="19">Wavelength and Frequency</p>
<p>Speed of Light</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>c</mi><mo>=</mo><mi>f</mi><mo>⋅</mo><mi>λ</mi><mspace width="1em"/><mi>f</mi><mo>=</mo><mfrac><mi>c</mi><mi>λ</mi></mfrac><mspace width="1em"/><mi>λ</mi><mo>=</mo><mfrac><mi>c</mi><mi>f</mi></mfrac></mrow><annotation encoding="application/x-tex">c = f \\cdot \\lambda \\quad f =
\\frac{c}{\\lambda} \\quad \\lambda = \\frac{c}{f}</annotation></semantics></math></span></span></p>
<p>In free space:</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>c</mi><mo>=</mo><msub><mi>c</mi><mn>0</mn></msub><mo>≈</mo><mn>3</mn><mo>⋅</mo><msup><mn>10</mn><mn>8</mn></msup><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac><mo>≈</mo><mn>300</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac></mrow><annotation encoding="application/x-tex">c = c_0 \\approx 3 \\cdot 10^8
\\frac{\\text{m}}{\\text{s}} \\approx 300\\,000\\,000
\\frac{\\text{m}}{\\text{s}}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>f</mi><mo stretchy="false">[</mo><mtext>MHz</mtext><mo stretchy="false">]</mo><mo>≈</mo><mfrac><mn>300</mn><mrow><mi>λ</mi><mo stretchy="false">[</mo><mtext>m</mtext><mo stretchy="false">]</mo></mrow></mfrac><mspace width="1em"/><mi>λ</mi><mo stretchy="false">[</mo><mtext>m</mtext><mo stretchy="false">]</mo><mo>≈</mo><mfrac><mn>300</mn><mrow><mi>f</mi><mo stretchy="false">[</mo><mtext>MHz</mtext><mo stretchy="false">]</mo></mrow></mfrac></mrow><annotation encoding="application/x-tex">f[\\text{MHz}] \\approx
\\frac{300}{\\lambda[\\text{m}]} \\quad \\lambda[\\text{m}] \\approx
\\frac{300}{f[\\text{MHz}]}</annotation></semantics></math></span></span></p>
<p>Velocity Factor of HF Lines</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>k</mi><mi>v</mi></msub><mo>=</mo><mfrac><msub><mi>l</mi><mi>G</mi></msub><msub><mi>l</mi><mi>E</mi></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msqrt><msub><mi>ε</mi><mi>r</mi></msub></msqrt></mfrac><mo>=</mo><mfrac><mi>c</mi><msub><mi>c</mi><mn>0</mn></msub></mfrac></mrow><annotation encoding="application/x-tex">k_v = \\frac{l_G}{l_E} =
\\frac{1}{\\sqrt{\\varepsilon_r}} = \\frac{c}{c_0}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>l</mi><mi>G</mi></msub></mrow><annotation encoding="application/x-tex">l_G</annotation></semantics></math></span></span> : mechanical length</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>l</mi><mi>E</mi></msub></mrow><annotation encoding="application/x-tex">l_E</annotation></semantics></math></span></span> : electrical length</p>
<p>Reflection</p>
<p>Standing Wave Ratio (SWR, SWV, VSWR)</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>s</mi><mo>=</mo><mfrac><msub><mi>U</mi><mtext>max</mtext></msub><msub><mi>U</mi><mtext>min</mtext></msub></mfrac><mo>=</mo><mfrac><mrow><msub><mi>U</mi><mi>v</mi></msub><mo>+</mo><msub><mi>U</mi><mi>r</mi></msub></mrow><mrow><msub><mi>U</mi><mi>v</mi></msub><mo>−</mo><msub><mi>U</mi><mi>r</mi></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><msqrt><msub><mi>P</mi><mi>v</mi></msub></msqrt><mo>+</mo><msqrt><msub><mi>P</mi><mi>r</mi></msub></msqrt></mrow><mrow><msqrt><msub><mi>P</mi><mi>v</mi></msub></msqrt><mo>−</mo><msqrt><msub><mi>P</mi><mi>r</mi></msub></msqrt></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><mi mathvariant="normal">∣</mi><mi>r</mi><mi mathvariant="normal">∣</mi></mrow><mrow><mn>1</mn><mo>−</mo><mi mathvariant="normal">∣</mi><mi>r</mi><mi mathvariant="normal">∣</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">s = \\frac{U_{\\text{max}}}{U_{\\text{min}}}
= \\frac{U_v + U_r}{U_v - U_r} = \\frac{\\sqrt{P_v} +
\\sqrt{P_r}}{\\sqrt{P_v} - \\sqrt{P_r}} = \\frac{1 + |r|}{1 -
|r|}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>s</mi><mo>=</mo><mfrac><msub><mi>R</mi><mn>2</mn></msub><mi>Z</mi></mfrac></mrow><annotation encoding="application/x-tex">s = \\frac{R_2}{Z}</annotation></semantics></math></span></span> if <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>2</mn></msub><mo>&gt;</mo><mi>Z</mi></mrow><annotation encoding="application/x-tex">R_2 &gt; Z</annotation></semantics></math></span></span> and <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>s</mi><mo>=</mo><mfrac><mi>Z</mi><msub><mi>R</mi><mn>2</mn></msub></mfrac></mrow><annotation encoding="application/x-tex">s = \\frac{Z}{R_2}</annotation></semantics></math></span></span> if <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>2</mn></msub><mo>&lt;</mo><mi>Z</mi></mrow><annotation encoding="application/x-tex">R_2 &lt; Z</annotation></semantics></math></span></span></p>
<p>Reflection Coefficient</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">∣</mi><mi>r</mi><mi mathvariant="normal">∣</mi><mo>=</mo><mfrac><mrow><mi>s</mi><mo>−</mo><mn>1</mn></mrow><mrow><mi>s</mi><mo>+</mo><mn>1</mn></mrow></mfrac><mo>=</mo><mrow><mo fence="true">∣</mo><mfrac><mrow><msub><mi>R</mi><mn>2</mn></msub><mo>−</mo><mi>Z</mi></mrow><mrow><msub><mi>R</mi><mn>2</mn></msub><mo>+</mo><mi>Z</mi></mrow></mfrac><mo fence="true">∣</mo></mrow><mo>=</mo><mfrac><mrow><mi mathvariant="normal">∣</mi><msub><mi>U</mi><mi>r</mi></msub><mi mathvariant="normal">∣</mi></mrow><mrow><mi mathvariant="normal">∣</mi><msub><mi>U</mi><mi>v</mi></msub><mi mathvariant="normal">∣</mi></mrow></mfrac><mo>=</mo><msqrt><mfrac><msub><mi>P</mi><mi>r</mi></msub><msub><mi>P</mi><mi>v</mi></msub></mfrac></msqrt></mrow><annotation encoding="application/x-tex">|r| = \\frac{s - 1}{s + 1} = \\left|
\\frac{R_2 - Z}{R_2 + Z} \\right| = \\frac{|U_r|}{|U_v|} =
\\sqrt{\\frac{P_r}{P_v}}</annotation></semantics></math></span></span></p>
<p>Reflected Power</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi>r</mi></msub><mo>=</mo><msub><mi>P</mi><mi>v</mi></msub><mo>⋅</mo><mi mathvariant="normal">∣</mi><mi>r</mi><msup><mi mathvariant="normal">∣</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">P_r = P_v \\cdot |r|^2</annotation></semantics></math></span></span></p>
<p>Power Delivered to <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">R_2</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>ab</mtext></msub><mo>=</mo><msub><mi>P</mi><mi>v</mi></msub><mo>⋅</mo><mrow><mo fence="true">(</mo><mn>1</mn><mo>−</mo><mi mathvariant="normal">∣</mi><mi>r</mi><msup><mi mathvariant="normal">∣</mi><mn>2</mn></msup><mo fence="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">P_{\\text{ab}} = P_v \\cdot \\left(1 -
|r|^2\\right)</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mi>v</mi></msub></mrow><annotation encoding="application/x-tex">U_v</annotation></semantics></math></span></span> : voltage of the forward
wave</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mi>r</mi></msub></mrow><annotation encoding="application/x-tex">U_r</annotation></semantics></math></span></span> : voltage of the reflected
wave</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi></mrow><annotation encoding="application/x-tex">Z</annotation></semantics></math></span></span> : characteristic impedance of
the HF line</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">R_2</annotation></semantics></math></span></span> : real load resistance of
the HF line</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi>v</mi></msub></mrow><annotation encoding="application/x-tex">P_v</annotation></semantics></math></span></span> : forward power</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi>r</mi></msub></mrow><annotation encoding="application/x-tex">P_r</annotation></semantics></math></span></span> : reflected power</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>ab</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{ab}}</annotation></semantics></math></span></span> : power delivered
to <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">R_2</annotation></semantics></math></span></span></p>
<p>Characteristic Impedance</p>
<p>HF Lines</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><msqrt><mfrac><msup><mi>L</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup><msup><mi>C</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup></mfrac></msqrt></mrow><annotation encoding="application/x-tex">Z =
\\sqrt{\\frac{L&#x27;}{C&#x27;}}</annotation></semantics></math></span></span></p>
<p>Coaxial Lines</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><mfrac><mrow><mn>60</mn><mtext> </mtext><mi mathvariant="normal">Ω</mi></mrow><msqrt><msub><mi>ε</mi><mi>r</mi></msub></msqrt></mfrac><mo>⋅</mo><mi>ln</mi><mo>⁡</mo><mrow><mo fence="true">(</mo><mfrac><mi>D</mi><mi>d</mi></mfrac><mo fence="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">Z =
\\frac{60\\,\\Omega}{\\sqrt{\\varepsilon_r}} \\cdot
\\ln\\left(\\frac{D}{d}\\right)</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>D</mi></mrow><annotation encoding="application/x-tex">D</annotation></semantics></math></span></span> : inner diameter of the outer
conductor</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi></mrow><annotation encoding="application/x-tex">d</annotation></semantics></math></span></span> : diameter of the inner
conductor</p>
<p>Symmetrical Two-Wire Lines (<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>a</mi><mi mathvariant="normal">/</mi><mi>d</mi><mo>&gt;</mo><mn>2.5</mn></mrow><annotation encoding="application/x-tex">a/d &gt;
2.5</annotation></semantics></math></span></span>)</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><mfrac><mrow><mn>120</mn><mtext> </mtext><mi mathvariant="normal">Ω</mi></mrow><msqrt><msub><mi>ε</mi><mi>r</mi></msub></msqrt></mfrac><mo>⋅</mo><mi>ln</mi><mo>⁡</mo><mrow><mo fence="true">(</mo><mfrac><mrow><mn>2</mn><mo>⋅</mo><mi>a</mi></mrow><mi>d</mi></mfrac><mo fence="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">Z =
\\frac{120\\,\\Omega}{\\sqrt{\\varepsilon_r}} \\cdot \\ln\\left(\\frac{2 \\cdot
a}{d}\\right)</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>a</mi></mrow><annotation encoding="application/x-tex">a</annotation></semantics></math></span></span> : center-to-center distance
between conductors</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi></mrow><annotation encoding="application/x-tex">d</annotation></semantics></math></span></span> : diameter of the
conductors</p>
<p>Quarter-Wave Transformer</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><msqrt><mrow><msub><mi>Z</mi><mi>E</mi></msub><mo>⋅</mo><msub><mi>Z</mi><mi>A</mi></msub></mrow></msqrt></mrow><annotation encoding="application/x-tex">Z = \\sqrt{Z_E \\cdot Z_A}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi></mrow><annotation encoding="application/x-tex">Z</annotation></semantics></math></span></span> : required characteristic
impedance of a <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>λ</mi><mi mathvariant="normal">/</mi><mn>4</mn></mrow><annotation encoding="application/x-tex">\\lambda/4</annotation></semantics></math></span></span>-transformer line</p>
<hr>
<p data-page="20">Additional Formulas</p>
<p>Maximum Usable Frequency</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>MUF</mtext><mo>≈</mo><mfrac><msub><mi>f</mi><mi>c</mi></msub><mrow><mi>sin</mi><mo>⁡</mo><mo stretchy="false">(</mo><mi>α</mi><mo stretchy="false">)</mo></mrow></mfrac><mspace width="1em"/><msub><mi>f</mi><mtext>opt</mtext></msub><mo>=</mo><mtext>MUF</mtext><mo>⋅</mo><mn>0.85</mn></mrow><annotation encoding="application/x-tex">\\text{MUF} \\approx
\\frac{f_c}{\\sin(\\alpha)} \\quad f_{\\text{opt}} = \\text{MUF} \\cdot
0.85</annotation></semantics></math></span></span></p>
<p>Sensitivity of Measurement Systems</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>E</mi><mtext>MESS</mtext></msub><mo>=</mo><mfrac><msub><mi>R</mi><mi>i</mi></msub><msub><mi>U</mi><mi>i</mi></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>I</mi><mi>i</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">E_{\\text{MESS}} = \\frac{R_i}{U_i} =
\\frac{1}{I_i}</annotation></semantics></math></span></span></p>
<p>Relative Maximum Error</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>F</mi><mi>W</mi></msub><mo>=</mo><mo>±</mo><mfrac><mi>G</mi><mn>100</mn></mfrac><mo>⋅</mo><mfrac><msub><mi>W</mi><mi>E</mi></msub><msub><mi>W</mi><mi>M</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">F_W = \\pm \\frac{G}{100} \\cdot
\\frac{W_E}{W_M}</annotation></semantics></math></span></span></p>
<p>Sampling Theorem</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mtext>abtast</mtext></msub><mo>&gt;</mo><mn>2</mn><mo>⋅</mo><msub><mi>f</mi><mtext>max</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{abtast}} &gt; 2 \\cdot
f_{\\text{max}}</annotation></semantics></math></span></span></p>
<p>for Non-Baseband Signals</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mtext>abtast</mtext></msub><mo>&gt;</mo><mn>2</mn><mo>⋅</mo><mo stretchy="false">(</mo><msub><mi>f</mi><mtext>max</mtext></msub><mo>−</mo><msub><mi>f</mi><mtext>min</mtext></msub><mo stretchy="false">)</mo><mtext>\xA0if\xA0</mtext><msub><mi>f</mi><mtext>abtast</mtext></msub><mo>&lt;</mo><msub><mi>f</mi><mtext>min</mtext></msub><mtext>\xA0or\xA0</mtext><msub><mi>f</mi><mtext>abtast</mtext></msub><mo>&gt;</mo><msub><mi>f</mi><mtext>max</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{abtast}} &gt; 2 \\cdot
(f_{\\text{max}} - f_{\\text{min}}) \\text{ if } f_{\\text{abtast}} &lt;
f_{\\text{min}} \\text{ or } f_{\\text{abtast}} &gt;
f_{\\text{max}}</annotation></semantics></math></span></span></p>
<p>Data Transmission / Symbol Rate</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>C</mi><mo>=</mo><msub><mi>R</mi><mi>S</mi></msub><mo>⋅</mo><mi>n</mi></mrow><annotation encoding="application/x-tex">C = R_S \\cdot n</annotation></semantics></math></span></span></p>
<hr>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>opt</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{opt}}</annotation></semantics></math></span></span> : Optimal
Operating Frequency</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>E</mi><mtext>MESS</mtext></msub></mrow><annotation encoding="application/x-tex">E_{\\text{MESS}}</annotation></semantics></math></span></span> : Sensitivity in
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mfrac><mi mathvariant="normal">Ω</mi><mi>V</mi></mfrac></mrow><annotation encoding="application/x-tex">\\frac{\\Omega}{V}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mi>i</mi></msub></mrow><annotation encoding="application/x-tex">U_i</annotation></semantics></math></span></span> : Voltage at the system at
full scale</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mi>i</mi></msub></mrow><annotation encoding="application/x-tex">I_i</annotation></semantics></math></span></span> : Current through the system
at full scale</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>F</mi><mi>W</mi></msub></mrow><annotation encoding="application/x-tex">F_W</annotation></semantics></math></span></span> : Relative maximum error (in
%)</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>G</mi></mrow><annotation encoding="application/x-tex">G</annotation></semantics></math></span></span> : Accuracy class of the
measuring instrument</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>W</mi><mi>E</mi></msub></mrow><annotation encoding="application/x-tex">W_E</annotation></semantics></math></span></span> : Full-scale value of the
measurement range</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>W</mi><mi>M</mi></msub></mrow><annotation encoding="application/x-tex">W_M</annotation></semantics></math></span></span> : Measured value (actual
value)</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>abtast</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{abtast}}</annotation></semantics></math></span></span> : Sampling
rate</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>min</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{min}}</annotation></semantics></math></span></span> : Minimum
frequency</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>max</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{max}}</annotation></semantics></math></span></span> : Maximum
frequency</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>C</mi></mrow><annotation encoding="application/x-tex">C</annotation></semantics></math></span></span> : Data transmission rate in
Bit/s</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mi>S</mi></msub></mrow><annotation encoding="application/x-tex">R_S</annotation></semantics></math></span></span> : Symbol rate in Baud</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi></mrow><annotation encoding="application/x-tex">n</annotation></semantics></math></span></span> : Symbol size in
Bit/Symbol</p>
<hr>
<p data-page="21">Symbols, Constants, and Tables</p>
<p>Unless otherwise specified in the respective formula, the following
applies:</p>
<table>

<thead>
<tr>
<th>Symbol</th>
<th>Meaning</th>
<th>Symbol</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi></mrow><annotation encoding="application/x-tex">A</annotation></semantics></math></span></span></td>
<td>Cross-section, area</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>g</mi></mrow><annotation encoding="application/x-tex">g</annotation></semantics></math></span></span></td>
<td>Gain (e.g., in dB)</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>A</mi><mtext>Dr</mtext></msub></mrow><annotation encoding="application/x-tex">A_{\\text{Dr}}</annotation></semantics></math></span></span></td>
<td>Wire cross-sectional area</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>g</mi><mtext>d</mtext></msub></mrow><annotation encoding="application/x-tex">g_{\\text{d}}</annotation></semantics></math></span></span></td>
<td>Gain relative to a half-wave dipole (e.g., in dB)</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>A</mi><mtext>Fe</mtext></msub></mrow><annotation encoding="application/x-tex">A_{\\text{Fe}}</annotation></semantics></math></span></span></td>
<td>Iron core cross-sectional area</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>g</mi><mtext>i</mtext></msub></mrow><annotation encoding="application/x-tex">g_{\\text{i}}</annotation></semantics></math></span></span></td>
<td>Gain relative to an isotropic radiator (e.g., in dB)</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>A</mi><mtext>L</mtext></msub></mrow><annotation encoding="application/x-tex">A_{\\text{L}}</annotation></semantics></math></span></span></td>
<td>Inductance constant (e.g., in nH)</td>
<td>GPSDO</td>
<td>GPS Disciplined Oscillator (GPS-synchronized oscillator)</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>A</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">A_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Coil cross-sectional area</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>H</mi></mrow><annotation encoding="application/x-tex">H</annotation></semantics></math></span></span></td>
<td>Magnetic field strength</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>a</mi></mrow><annotation encoding="application/x-tex">a</annotation></semantics></math></span></span></td>
<td>Attenuation (e.g., in dB)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>I</mi></mrow><annotation encoding="application/x-tex">I</annotation></semantics></math></span></span></td>
<td>Current</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>a</mi><mtext>F</mtext></msub></mrow><annotation encoding="application/x-tex">a_{\\text{F}}</annotation></semantics></math></span></span></td>
<td>Noise figure measured with input termination at 290 K (e.g., in
dB)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>B</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{B}}</annotation></semantics></math></span></span></td>
<td>Base DC current</td>
</tr>
<tr>
<td>AWGN</td>
<td>Additive White Gaussian Noise</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>C</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{C}}</annotation></semantics></math></span></span></td>
<td>Collector DC current</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>B</mi><mo separator="true">,</mo><msub><mi>B</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>B</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">B, B_1, B_2</annotation></semantics></math></span></span></td>
<td>Bandwidths</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>E</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{E}}</annotation></semantics></math></span></span></td>
<td>Emitter DC current</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>B</mi><mtext>m</mtext></msub></mrow><annotation encoding="application/x-tex">B_{\\text{m}}</annotation></semantics></math></span></span></td>
<td>Magnetic flux density</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>G</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{G}}</annotation></semantics></math></span></span></td>
<td>Total current</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>C</mi></mrow><annotation encoding="application/x-tex">C</annotation></semantics></math></span></span></td>
<td>Capacitance</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>P</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{P}}</annotation></semantics></math></span></span></td>
<td>Primary current</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>C</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup></mrow><annotation encoding="application/x-tex">C&#x27;</annotation></semantics></math></span></span></td>
<td>Capacitance per unit length (capacitance per meter)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Secondary current</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>C</mi><mtext>G</mtext></msub></mrow><annotation encoding="application/x-tex">C_{\\text{G}}</annotation></semantics></math></span></span></td>
<td>Total capacitance</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>I</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">I_1, I_2</annotation></semantics></math></span></span></td>
<td>Partial currents</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>C</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>C</mi><mn>2</mn></msub><mo separator="true">,</mo><msub><mi>C</mi><mn>3</mn></msub><mo separator="true">,</mo><msub><mi>C</mi><mi>n</mi></msub></mrow><annotation encoding="application/x-tex">C_1, C_2, C_3, C_n</annotation></semantics></math></span></span></td>
<td>Partial capacitances</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span></span></td>
<td>Boltzmann constant, <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi><mo>=</mo><mn>1.38</mn><mo>⋅</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>23</mn></mrow></msup><mtext> </mtext><mfrac><mtext>Ws</mtext><mtext>K</mtext></mfrac></mrow><annotation encoding="application/x-tex">k = 1.38 \\cdot
10^{-23}\\,\\frac{\\text{Ws}}{\\text{K}}</annotation></semantics></math></span></span></td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>c</mi></mrow><annotation encoding="application/x-tex">c</annotation></semantics></math></span></span></td>
<td>Phase velocity</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>k</mi><mtext>v</mtext></msub></mrow><annotation encoding="application/x-tex">k_{\\text{v}}</annotation></semantics></math></span></span></td>
<td>Velocity factor</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">c_0</annotation></semantics></math></span></span></td>
<td>Speed of light in vacuum, <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub><mo>=</mo><mn>3</mn><mo>⋅</mo><msup><mn>10</mn><mn>8</mn></msup><mtext> </mtext><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac></mrow><annotation encoding="application/x-tex">c_0 = 3 \\cdot
10^8\\,\\frac{\\text{m}}{\\text{s}}</annotation></semantics></math></span></span></td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi></mrow><annotation encoding="application/x-tex">L</annotation></semantics></math></span></span></td>
<td>Inductance</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi></mrow><annotation encoding="application/x-tex">d</annotation></semantics></math></span></span></td>
<td>Distance, separation</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>L</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup></mrow><annotation encoding="application/x-tex">L&#x27;</annotation></semantics></math></span></span></td>
<td>Inductance per unit length (inductance per meter)</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>E</mi></mrow><annotation encoding="application/x-tex">E</annotation></semantics></math></span></span></td>
<td>Electric field strength</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>L</mi><mtext>G</mtext></msub></mrow><annotation encoding="application/x-tex">L_{\\text{G}}</annotation></semantics></math></span></span></td>
<td>Total inductance</td>
</tr>
<tr>
<td>EIRP</td>
<td>Equivalent Isotropically Radiated Power</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>L</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>L</mi><mn>2</mn></msub><mo separator="true">,</mo><msub><mi>L</mi><mn>3</mn></msub><mo separator="true">,</mo><msub><mi>L</mi><mi>n</mi></msub></mrow><annotation encoding="application/x-tex">L_1, L_2, L_3, L_n</annotation></semantics></math></span></span></td>
<td>Partial inductances</td>
</tr>
<tr>
<td>ERP</td>
<td>Effective Radiated Power</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>l</mi></mrow><annotation encoding="application/x-tex">l</annotation></semantics></math></span></span></td>
<td>Length</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>e</mtext></mrow><annotation encoding="application/x-tex">\\text{e}</annotation></semantics></math></span></span></td>
<td>Euler’s number, <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>e</mtext><mo>=</mo><mn>2.718</mn><mo>…</mo></mrow><annotation encoding="application/x-tex">\\text{e} =
2.718\\ldots</annotation></semantics></math></span></span></td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>l</mi><mtext>m</mtext></msub></mrow><annotation encoding="application/x-tex">l_{\\text{m}}</annotation></semantics></math></span></span></td>
<td>Mean magnetic path length</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>F</mi></mrow><annotation encoding="application/x-tex">F</annotation></semantics></math></span></span></td>
<td>Noise factor (input termination at 290 K)</td>
<td>MUF</td>
<td>Maximum Usable Frequency for propagation of electromagnetic waves
via ionospheric refraction</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>f</mi></mrow><annotation encoding="application/x-tex">f</annotation></semantics></math></span></span></td>
<td>Frequency</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>m</mi></mrow><annotation encoding="application/x-tex">m</annotation></semantics></math></span></span></td>
<td>Modulation index</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>c</mtext></msub><mo separator="true">,</mo><msub><mi>f</mi><mtext>k</mtext></msub><mo separator="true">,</mo><msub><mi>f</mi><mtext>krit</mtext></msub><mo separator="true">,</mo><msub><mi>f</mi><mtext>oF2</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{c}}, f_{\\text{k}},
f_{\\text{krit}}, f_{\\text{oF2}}</annotation></semantics></math></span></span></td>
<td>Critical frequency (highest frequency at which vertically incident
radiation is still refracted by the given ionospheric region)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>N</mi></mrow><annotation encoding="application/x-tex">N</annotation></semantics></math></span></span></td>
<td>Number of turns</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>E</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{E}}</annotation></semantics></math></span></span></td>
<td>Tuned receive frequency</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>N</mi><mtext>P</mtext></msub></mrow><annotation encoding="application/x-tex">N_{\\text{P}}</annotation></semantics></math></span></span></td>
<td>Primary number of turns</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>g</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{g}}</annotation></semantics></math></span></span></td>
<td>Cutoff frequency</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>N</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">N_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Secondary number of turns</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>mod</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{mod}}</annotation></semantics></math></span></span></td>
<td>Modulation frequency</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>N</mi><mtext>V</mtext></msub></mrow><annotation encoding="application/x-tex">N_{\\text{V}}</annotation></semantics></math></span></span></td>
<td>Turns per volt</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>mod\xA0max</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{mod max}}</annotation></semantics></math></span></span></td>
<td>Maximum modulation frequency</td>
<td>OCXO</td>
<td>Oven-Controlled Crystal Oscillator</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>opt</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{opt}}</annotation></semantics></math></span></span></td>
<td>Optimal frequency</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>P</mi></mrow><annotation encoding="application/x-tex">P</annotation></semantics></math></span></span></td>
<td>Power</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>OSZ</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{OSZ}}</annotation></semantics></math></span></span></td>
<td>Oscillator frequency</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>R</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{R}}</annotation></semantics></math></span></span></td>
<td>Noise power</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Image frequency</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Transmitter power</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>ZF</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{ZF}}</annotation></semantics></math></span></span></td>
<td>Intermediate frequency</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>ERP</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{ERP}}</annotation></semantics></math></span></span></td>
<td>ERP radiated power</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">f_0</annotation></semantics></math></span></span></td>
<td>Resonant frequency</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>EIRP</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{EIRP}}</annotation></semantics></math></span></span></td>
<td>EIRP radiated power</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>G</mi></mrow><annotation encoding="application/x-tex">G</annotation></semantics></math></span></span></td>
<td>Gain factor</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>V</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{V}}</annotation></semantics></math></span></span></td>
<td>Power loss</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>G</mi><mtext>d</mtext></msub></mrow><annotation encoding="application/x-tex">G_{\\text{d}}</annotation></semantics></math></span></span></td>
<td>Gain factor relative to a half-wave dipole</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>ab</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{ab}}</annotation></semantics></math></span></span></td>
<td>Output power</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>G</mi><mtext>i</mtext></msub></mrow><annotation encoding="application/x-tex">G_{\\text{i}}</annotation></semantics></math></span></span></td>
<td>Gain factor relative to an isotropic radiator</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>zu</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{zu}}</annotation></semantics></math></span></span></td>
<td>Input power</td>
</tr>
</tbody>
</table>
<hr>
<table data-page="22">

<thead>
<tr>
<th>Symbol</th>
<th>Meaning</th>
<th>Symbol</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>p</mi></mrow><annotation encoding="application/x-tex">p</annotation></semantics></math></span></span></td>
<td>Power level (e.g., in dBm or dBW)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>v</mi><mtext>I</mtext></msub></mrow><annotation encoding="application/x-tex">v_{\\text{I}}</annotation></semantics></math></span></span></td>
<td>AC current gain</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>p</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">p_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Transmitter power level (e.g., in dBm)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>v</mi><mtext>U</mtext></msub></mrow><annotation encoding="application/x-tex">v_{\\text{U}}</annotation></semantics></math></span></span></td>
<td>AC voltage gain</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>p</mi><mtext>ERP</mtext></msub></mrow><annotation encoding="application/x-tex">p_{\\text{ERP}}</annotation></semantics></math></span></span></td>
<td>ERP radiated power level (e.g., in dBm)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>v</mi><mtext>P</mtext></msub></mrow><annotation encoding="application/x-tex">v_{\\text{P}}</annotation></semantics></math></span></span></td>
<td>AC power gain</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>p</mi><mtext>EIRP</mtext></msub></mrow><annotation encoding="application/x-tex">p_{\\text{EIRP}}</annotation></semantics></math></span></span></td>
<td>EIRP radiated power level (e.g., in dBm)</td>
<td>VCO</td>
<td>Voltage-Controlled Oscillator</td>
</tr>
<tr>
<td>PEP</td>
<td>Peak Envelope Power</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>W</mi></mrow><annotation encoding="application/x-tex">W</annotation></semantics></math></span></span></td>
<td>Work / Energy</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Q</mi></mrow><annotation encoding="application/x-tex">Q</annotation></semantics></math></span></span></td>
<td>Quality factor</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>X</mi></mrow><annotation encoding="application/x-tex">X</annotation></semantics></math></span></span></td>
<td>Reactance</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi></mrow><annotation encoding="application/x-tex">R</annotation></semantics></math></span></span></td>
<td>Resistance</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>X</mi><mtext>C</mtext></msub></mrow><annotation encoding="application/x-tex">X_{\\text{C}}</annotation></semantics></math></span></span></td>
<td>Capacitive reactance</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mtext>G</mtext></msub></mrow><annotation encoding="application/x-tex">R_{\\text{G}}</annotation></semantics></math></span></span></td>
<td>Total resistance</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>X</mi><mtext>L</mtext></msub></mrow><annotation encoding="application/x-tex">X_{\\text{L}}</annotation></semantics></math></span></span></td>
<td>Inductive reactance</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mtext>i</mtext></msub></mrow><annotation encoding="application/x-tex">R_{\\text{i}}</annotation></semantics></math></span></span></td>
<td>Internal resistance</td>
<td>XO</td>
<td>Crystal Oscillator</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>R</mi><mn>2</mn></msub><mo separator="true">,</mo><msub><mi>R</mi><mn>3</mn></msub><mo separator="true">,</mo><msub><mi>R</mi><mi>n</mi></msub></mrow><annotation encoding="application/x-tex">R_1, R_2, R_3, R_n</annotation></semantics></math></span></span></td>
<td>Partial resistances</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi></mrow><annotation encoding="application/x-tex">Z</annotation></semantics></math></span></span></td>
<td>Characteristic impedance</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mtext>p</mtext></msub></mrow><annotation encoding="application/x-tex">R_{\\text{p}}</annotation></semantics></math></span></span></td>
<td>Parallel loss resistance</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>A</mtext></msub></mrow><annotation encoding="application/x-tex">Z_{\\text{A}}</annotation></semantics></math></span></span></td>
<td>Output impedance</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mtext>s</mtext></msub></mrow><annotation encoding="application/x-tex">R_{\\text{s}}</annotation></semantics></math></span></span></td>
<td>Series loss resistance</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>E</mtext></msub></mrow><annotation encoding="application/x-tex">Z_{\\text{E}}</annotation></semantics></math></span></span></td>
<td>Input impedance</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi></mrow><annotation encoding="application/x-tex">r</annotation></semantics></math></span></span></td>
<td>Reflection coefficient</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>F0</mtext></msub></mrow><annotation encoding="application/x-tex">Z_{\\text{F0}}</annotation></semantics></math></span></span></td>
<td>Characteristic impedance of free space, <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>F0</mtext></msub><mo>=</mo><msqrt><mfrac><msub><mi>μ</mi><mn>0</mn></msub><msub><mi>ε</mi><mn>0</mn></msub></mfrac></msqrt><mo>=</mo><mn>120</mn><mi>π</mi><mtext> </mtext><mi mathvariant="normal">Ω</mi></mrow><annotation encoding="application/x-tex">Z_{\\text{F0}} = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}
= 120\\pi\\,\\Omega</annotation></semantics></math></span></span></td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>S</mi></mrow><annotation encoding="application/x-tex">S</annotation></semantics></math></span></span></td>
<td>Current density</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>P</mtext></msub></mrow><annotation encoding="application/x-tex">Z_{\\text{P}}</annotation></semantics></math></span></span></td>
<td>Primary impedance</td>
</tr>
<tr>
<td>SNR</td>
<td>Signal-to-noise ratio (e.g., in dB)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">Z_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Secondary impedance</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>s</mi></mrow><annotation encoding="application/x-tex">s</annotation></semantics></math></span></span>, SWR, SWV, VSWR</td>
<td>Standing wave ratio (SWR / VSWR)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><mi>I</mi></mrow><annotation encoding="application/x-tex">\\Delta I</annotation></semantics></math></span></span></td>
<td>Current change</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>T</mi></mrow><annotation encoding="application/x-tex">T</annotation></semantics></math></span></span></td>
<td>Period</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>I</mi><mtext>B</mtext></msub></mrow><annotation encoding="application/x-tex">\\Delta I_{\\text{B}}</annotation></semantics></math></span></span></td>
<td>Base current change</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>T</mi><mtext>K</mtext></msub></mrow><annotation encoding="application/x-tex">T_{\\text{K}}</annotation></semantics></math></span></span></td>
<td>Temperature in Kelvin relative to absolute zero <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>T</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">T_0</annotation></semantics></math></span></span> (<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>T</mi><mn>0</mn></msub><mo>=</mo><mn>0</mn><mtext> </mtext><mtext>K</mtext><mo>=</mo><mo>−</mo><mn>273.15</mn><mtext> </mtext><msup><mrow></mrow><mo>∘</mo></msup><mtext>C</mtext></mrow><annotation encoding="application/x-tex">T_0 =
0\\,\\text{K} = -273.15\\,^\\circ\\text{C}</annotation></semantics></math></span></span>; i.e., <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>20</mn><mtext> </mtext><msup><mrow></mrow><mo>∘</mo></msup><mtext>C</mtext><mo>≈</mo><mn>293</mn><mtext> </mtext><mtext>K</mtext></mrow><annotation encoding="application/x-tex">20\\,^\\circ\\text{C} \\approx
293\\,\\text{K}</annotation></semantics></math></span></span>)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>I</mi><mtext>C</mtext></msub></mrow><annotation encoding="application/x-tex">\\Delta I_{\\text{C}}</annotation></semantics></math></span></span></td>
<td>Collector current change</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>t</mi></mrow><annotation encoding="application/x-tex">t</annotation></semantics></math></span></span></td>
<td>Time</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><mi>U</mi></mrow><annotation encoding="application/x-tex">\\Delta U</annotation></semantics></math></span></span></td>
<td>Voltage change</td>
</tr>
<tr>
<td>TCXO</td>
<td>Temperature Compensated Crystal Oscillator</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>U</mi><mtext>CE</mtext></msub></mrow><annotation encoding="application/x-tex">\\Delta U_{\\text{CE}}</annotation></semantics></math></span></span></td>
<td>Collector-emitter voltage change</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>U</mi></mrow><annotation encoding="application/x-tex">U</annotation></semantics></math></span></span></td>
<td>Voltage</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>U</mi><mtext>BE</mtext></msub></mrow><annotation encoding="application/x-tex">\\Delta U_{\\text{BE}}</annotation></semantics></math></span></span></td>
<td>Base-emitter voltage change</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>eff</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{eff}}</annotation></semantics></math></span></span></td>
<td>RMS voltage</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>α</mi></mrow><annotation encoding="application/x-tex">\\alpha</annotation></semantics></math></span></span></td>
<td>Antenna radiation angle (elevation angle)</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>G</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{G}}</annotation></semantics></math></span></span></td>
<td>Total voltage</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>β</mi></mrow><annotation encoding="application/x-tex">\\beta</annotation></semantics></math></span></span></td>
<td>AC current gain</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>P</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{P}}</annotation></semantics></math></span></span></td>
<td>Primary voltage</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>ε</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">\\varepsilon_0</annotation></semantics></math></span></span></td>
<td>Electric field constant (vacuum permittivity), <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>ε</mi><mn>0</mn></msub><mo>=</mo><mfrac><mn>1</mn><mrow><msub><mi>μ</mi><mn>0</mn></msub><mo>⋅</mo><msubsup><mi>c</mi><mn>0</mn><mn>2</mn></msubsup></mrow></mfrac><mo>=</mo><mn>0.885</mn><mo>⋅</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>11</mn></mrow></msup><mtext> </mtext><mfrac><mtext>A\xA0s</mtext><mtext>V\xA0m</mtext></mfrac></mrow><annotation encoding="application/x-tex">\\varepsilon_0 = \\frac{1}{\\mu_0 \\cdot c_0^2} =
0.885 \\cdot 10^{-11}\\,\\frac{\\text{A s}}{\\text{V m}}</annotation></semantics></math></span></span></td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>R</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{R}}</annotation></semantics></math></span></span></td>
<td>RMS noise voltage across <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi></mrow><annotation encoding="application/x-tex">R</annotation></semantics></math></span></span></td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>ε</mi><mtext>r</mtext></msub></mrow><annotation encoding="application/x-tex">\\varepsilon_{\\text{r}}</annotation></semantics></math></span></span></td>
<td>Relative permittivity (dielectric constant)</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Secondary voltage</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>η</mi></mrow><annotation encoding="application/x-tex">\\eta</annotation></semantics></math></span></span></td>
<td>Efficiency</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>SS</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{SS}}</annotation></semantics></math></span></span></td>
<td>Peak-to-peak voltage</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>λ</mi></mrow><annotation encoding="application/x-tex">\\lambda</annotation></semantics></math></span></span></td>
<td>Wavelength</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>U</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">U_1, U_2</annotation></semantics></math></span></span></td>
<td>Partial voltages</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>μ</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">\\mu_0</annotation></semantics></math></span></span></td>
<td>Magnetic field constant (vacuum permeability), <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>μ</mi><mn>0</mn></msub><mo>=</mo><mfrac><mrow><mn>4</mn><mi>π</mi></mrow><msup><mn>10</mn><mn>7</mn></msup></mfrac><mtext> </mtext><mfrac><mtext>V\xA0s</mtext><mtext>A\xA0m</mtext></mfrac><mo>=</mo><mn>1.2566</mn><mo>⋅</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>6</mn></mrow></msup><mtext> </mtext><mfrac><mtext>H</mtext><mtext>m</mtext></mfrac></mrow><annotation encoding="application/x-tex">\\mu_0 = \\frac{4\\pi}{10^7}\\,\\frac{\\text{V
s}}{\\text{A m}} = 1.2566 \\cdot
10^{-6}\\,\\frac{\\text{H}}{\\text{m}}</annotation></semantics></math></span></span></td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mover accent="true"><mi>U</mi><mo>^</mo></mover></mrow><annotation encoding="application/x-tex">\\hat{U}</annotation></semantics></math></span></span></td>
<td>Peak voltage</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>μ</mi><mtext>r</mtext></msub></mrow><annotation encoding="application/x-tex">\\mu_{\\text{r}}</annotation></semantics></math></span></span></td>
<td>Relative permeability (air <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>≈</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">\\approx
1</annotation></semantics></math></span></span>)</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mtext>mod</mtext></msub></mrow><annotation encoding="application/x-tex">\\hat{U}_{\\text{mod}}</annotation></semantics></math></span></span></td>
<td>Modulation voltage amplitude</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding="application/x-tex">\\rho</annotation></semantics></math></span></span></td>
<td>Specific electrical resistance (resistivity)</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mtext>T</mtext></msub></mrow><annotation encoding="application/x-tex">\\hat{U}_{\\text{T}}</annotation></semantics></math></span></span></td>
<td>RF carrier voltage amplitude</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ω</mi></mrow><annotation encoding="application/x-tex">\\omega</annotation></semantics></math></span></span></td>
<td>Angular frequency</td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>u</mi></mrow><annotation encoding="application/x-tex">u</annotation></semantics></math></span></span></td>
<td>Voltage level (e.g., in dBu)</td>
<td></td>
<td></td>
</tr>
<tr>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mover accent="true"><mi>u</mi><mo>¨</mo></mover></mrow><annotation encoding="application/x-tex">\\ddot{u}</annotation></semantics></math></span></span></td>
<td>Turns / transformation ratio</td>
<td></td>
<td></td>
</tr>
</tbody>
</table>
<hr>
<p data-page="23">Specific Resistance in Ω·mm²/m</p>
<table>
<thead>
<tr>
<th>Material</th>
<th>Value</th>
</tr>
</thead>
<tbody>
<tr>
<td>Copper</td>
<td>0.018</td>
</tr>
<tr>
<td>Aluminum</td>
<td>0.028</td>
</tr>
<tr>
<td>Gold</td>
<td>0.022</td>
</tr>
<tr>
<td>Silver</td>
<td>0.016</td>
</tr>
<tr>
<td>Tin</td>
<td>0.11</td>
</tr>
<tr>
<td>Iron</td>
<td>0.1</td>
</tr>
<tr>
<td>Brass</td>
<td>0.07</td>
</tr>
</tbody>
</table>
<p>Relative Permittivity</p>
<table>
<thead>
<tr>
<th>Material</th>
<th>Value</th>
</tr>
</thead>
<tbody>
<tr>
<td>Dry Air</td>
<td>1.00059</td>
</tr>
<tr>
<td>Solid PE (Polyethylene)</td>
<td>2.29</td>
</tr>
<tr>
<td>Foam PE</td>
<td>1.5</td>
</tr>
<tr>
<td>PTFE (Teflon)</td>
<td>2.0</td>
</tr>
</tbody>
</table>
<hr>
<p data-page="24">Coaxial Cable Attenuation Diagram</p>
<ul>
<li><strong>Y-axis:</strong> Basic attenuation <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>a</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">a_0</annotation></semantics></math></span></span> per 100 m of cable length in dB
(<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0.5</mn></mrow><annotation encoding="application/x-tex">0.5</annotation></semantics></math></span></span> to <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>300</mn><mtext> </mtext><mtext>dB</mtext></mrow><annotation encoding="application/x-tex">300\\,\\text{dB}</annotation></semantics></math></span></span>)</li>
<li><strong>X-axis:</strong> Frequency <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo stretchy="false">[</mo><mtext>MHz</mtext><mo stretchy="false">]</mo></mrow><annotation encoding="application/x-tex">[\\text{MHz}]</annotation></semantics></math></span></span> (<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo separator="true">;</mo><mn>3.5</mn><mo separator="true">;</mo><mn>5</mn><mo separator="true">;</mo><mn>7</mn><mo separator="true">;</mo><mn>10</mn><mo separator="true">;</mo><mn>14</mn><mo separator="true">;</mo><mn>20</mn><mo separator="true">;</mo><mn>29</mn><mo separator="true">;</mo><mn>50</mn><mo separator="true">;</mo><mn>100</mn><mo separator="true">;</mo><mn>145</mn><mo separator="true">;</mo><mn>200</mn><mo separator="true">;</mo><mn>300</mn><mo separator="true">;</mo><mn>435</mn><mo separator="true">;</mo><mn>1296</mn><mo separator="true">;</mo><mn>2350</mn><mo separator="true">;</mo><mn>4000</mn><mo separator="true">;</mo><mn>5700</mn><mtext> </mtext><mtext>MHz</mtext></mrow><annotation encoding="application/x-tex">1; 3.5; 5; 7; 10; 14; 20; 29; 50; 100; 145; 200;
300; 435; 1296; 2350; 4000; 5700\\,\\text{MHz}</annotation></semantics></math></span></span>)</li>
<li><strong>Caption:</strong> Attenuation of commonly used coaxial
cables as a function of operating frequency for a length of 100 m</li>
</ul>
<p><strong>Plotted curves (top to bottom):</strong></p>
<ol>
<li>PTFE 1.8 mm RG178</li>
<li>Solid PE 2.8 mm RG174</li>
<li>Solid PE 4.95 mm RG58</li>
<li>Solid PE 10.3 mm RG213</li>
<li>Foam PE 7.3 mm</li>
<li>Foam PE 10.3 mm</li>
<li>Foam PE 12.7 mm</li>
<li>Foam PE, solid shield, 16.4 mm</li>
</ol>
`,G=`
<p data-page="1">Bundesnetzagentur<br>
Außenstelle Dortmund<br>
Dienstleistungszentrum 10</p>
<p>Amateurfunkprüfungen<br>
<strong>Hilfsmittel</strong></p>
<p>BNetzA<br>
Referat 225</p>
<hr>
<p data-page="2">Hinweis:</p>
<p>Die Formelsammlung weicht aufgrund der Berichtigung offenbarer Unrichtigkeiten in folgenden Punkten<br>
von dem veröffentlichten Fragenkatalog der 3. Auflage März 2024 ab:</p>
<ul>
<li>Seite 15 Abschnitt Strahlungsleistung und Gewinn von Antennen; Formel zum Parabolspiegelgewinn</li>
<li>Seite 17 Abschnitt Reflexion; Formel zum Stehwellenverhältnis</li>
<li>Seite 21 Abschnitt Spezifischer Widerstand; Ersetze Zink durch Zinn</li>
</ul>
<hr>
<p data-page="3">Amateurfunkverordnung</p>
<p>Anlage 1</p>
<p>Nutzungsbedingungen</p>
<p>für die im Frequenzplan für den Amateurfunkdienst</p>
<p>und den Amateurfunkdienst über Satelliten ausgewiesenen Frequenzbereiche</p>
<p>Auf der Grundlage des § 6 Satz 1 des Amateurfunkgesetzes vom 23. Juni 1997 (BGBl. I S. 1494), das zuletzt durch Artikel 53 des Gesetzes vom 23. Juni 2021 (BGBl. I S. 1858) geändert worden ist, werden im Folgenden die technischen und betrieblichen Rahmenbedingungen für die Nutzung von Frequenzen des Amateurfunkdienstes und des Amateurfunkdienstes über Satelliten festgelegt:</p>
<ol type="1">
<li><p>Fernbediente und automatisch arbeitende Amateurfunkstellen im Sinne von § 13 Absatz 1 und 2 dieser Verordnung dürfen nur auf den Frequenzen betrieben werden, die in der Rufzeichenzuteilung für diese Amateurfunkstellen ausgewiesen werden. Die maximal zulässige Strahlungsleistung für fernbediente oder automatisch arbeitende terrestrische Amateurfunkstellen beträgt oberhalb von 30 MHz 50 Watt ERP (ausgenommen Remote-Betrieb). Im Fall von fortgesetzter wechselseitiger Beeinflussung kann die Bundesnetzagentur eine Absenkung der Leistung anordnen. Der Betrieb von Linkstrecken ist von dieser Regelung ausgenommen und kann in Frequenzbereichen oberhalb von 1 GHz in besonders begründeten Fällen mit einer Strahlungsleistung von bis zu maximal 1 000 Watt ERP beantragt werden. Der Inhaber der Rufzeichenzuteilung muss sicherstellen, dass fernbediente Amateurfunkstellen jederzeit abgeschaltet werden können.</p></li>
<li><p>Die belegte Bandbreite einer Amateurfunk-Aussendung ist entsprechend dem Stand der Technik auf das für die verwendete Sendeart notwendige Ausmaß zu beschränken. Die Mittenfrequenz der Amateurfunk-Aussendungen ist so zu wählen, dass die belegte Bandbreite innerhalb des dem Amateurfunk zugewiesenen Frequenzbereichs liegt. Der Vorrang des Funkverkehrs bereits belegter Frequenzen sowie der Vorrang des Amateurfunkdienstes über Satelliten und Aussendungen von Weltraumfunkstellen des Amateurfunkdienstes ist zu beachten.</p></li>
<li><p>Die Funkdienste werden nach primären und sekundären Funkdiensten unterschieden. Ein primärer Funkdienst ist ein Funkdienst, dessen Funkstellen Schutz gegen Störungen durch Funkstellen sekundärer Funkdienste verlangen können, auch wenn diesen bereits Frequenzen zugeteilt sind. Schutz vor Störungen durch Funkstellen des gleichen oder eines anderen primären Funkdienstes können nur die Funkstellen verlangen, denen die Frequenzen früher zugeteilt wurden. Ein sekundärer Funkdienst ist ein Funkdienst, dessen Funkstellen weder Störungen bei den Funkstellen eines primären Funkdienstes verursachen dürfen noch Schutz vor Störungen durch solche Funkstellen verlangen können. Dies ist unabhängig davon, wann die Frequenzzuteilung an Funkstellen des primären Funkdienstes erfolgt. Schutz vor Störungen durch Funkstellen des gleichen oder eines anderen sekundären Funkdienstes kann die Funkstelle verlangen, der die Frequenz früher zugeteilt wurde.</p></li>
<li><p>In den Frequenzbereichen gemäß Buchstabe A gelten die Regelungen des Frequenzplans und zusätzlich die besonderen Nutzungsbestimmungen nach den Buchstaben A und B.</p></li>
</ol>
<hr>
<p data-page="4">A Tabellarische Übersicht</p>
<table>
<caption>Zulässige Frequenzbereiche und maximale Leistung² je Amateurfunkklasse. Spalte B nennt die zusätzlichen Nutzungsbestimmungen gemäß Abschnitt B.</caption>
<thead>
<tr>
<th scope="col">Nr.</th>
<th scope="col">Frequenz</th>
<th scope="col">Status¹</th>
<th scope="col">Klasse A</th>
<th scope="col">Klasse E</th>
<th scope="col">Klasse N</th>
<th scope="col">B</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>1</td>
<td>135,7 – 137,8 kHz</td>
<td>S</td>
<td>1 W ERP</td>
<td></td>
<td></td>
<td>1 2 10</td>
</tr>
<tr class="even">
<td>2</td>
<td>472 – 479 kHz</td>
<td>S</td>
<td>1 W ERP</td>
<td></td>
<td></td>
<td>1</td>
</tr>
<tr class="odd">
<td>3</td>
<td>1 810 – 1 850 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>100 W PEP</td>
<td></td>
<td>3</td>
</tr>
<tr class="even">
<td>4</td>
<td>1 850 – 1 890 kHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>75 W PEP</td>
<td></td>
<td>3 10 12 15</td>
</tr>
<tr class="odd">
<td>5</td>
<td>1 890 – 2 000 kHz</td>
<td>S</td>
<td>10 W PEP</td>
<td>10 W PEP</td>
<td></td>
<td>3 10 15</td>
</tr>
<tr class="even">
<td>6</td>
<td>3 500 – 3 800 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>100 W PEP</td>
<td></td>
<td>3</td>
</tr>
<tr class="odd">
<td>7</td>
<td>5 351,5 – 5 366,5 kHz</td>
<td>S</td>
<td>9,14 W ERP</td>
<td></td>
<td></td>
<td>3</td>
</tr>
<tr class="even">
<td>8</td>
<td>7 000 – 7 200 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td></td>
<td></td>
<td>3 13</td>
</tr>
<tr class="odd">
<td>9</td>
<td>10 100 – 10 150 kHz</td>
<td>S</td>
<td>150 W PEP</td>
<td></td>
<td></td>
<td>1 10 12</td>
</tr>
<tr class="even">
<td>10</td>
<td>14 000 – 14 350 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td></td>
<td></td>
<td>3 13</td>
</tr>
<tr class="odd">
<td>11</td>
<td>18 068 – 18 168 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td></td>
<td></td>
<td>3 13</td>
</tr>
<tr class="even">
<td>12</td>
<td>21 000 – 21 450 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>100 W PEP</td>
<td></td>
<td>3 13</td>
</tr>
<tr class="odd">
<td>13</td>
<td>24 890 – 24 990 kHz</td>
<td>P</td>
<td>750 W PEP</td>
<td></td>
<td></td>
<td>3 13</td>
</tr>
<tr class="even">
<td>14</td>
<td>28 – 29,7 MHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>100 W PEP</td>
<td>10 W ERP</td>
<td>4 13</td>
</tr>
<tr class="odd">
<td>15</td>
<td>50 – 50,4 MHz</td>
<td>S</td>
<td>750 W PEP</td>
<td></td>
<td></td>
<td>5 16</td>
</tr>
<tr class="even">
<td>16</td>
<td>50,4 – 52 MHz</td>
<td>S</td>
<td>25 W PEP</td>
<td></td>
<td></td>
<td>5 16</td>
</tr>
<tr class="odd">
<td>17</td>
<td>144 – 146 MHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>75 W PEP</td>
<td>6,1 W ERP</td>
<td>6 13</td>
</tr>
<tr class="even">
<td>18</td>
<td>430 – 440 MHz</td>
<td>P</td>
<td>750 W PEP</td>
<td>75 W PEP</td>
<td>6,1 W ERP</td>
<td>7 13</td>
</tr>
<tr class="odd">
<td>19</td>
<td>1 240 – 1 250 MHz</td>
<td>S</td>
<td>750 W PEP</td>
<td>75 W PEP</td>
<td></td>
<td>8 11 17</td>
</tr>
<tr class="even">
<td>20</td>
<td>1 250 – 1 260 MHz</td>
<td>S</td>
<td>750 W PEP</td>
<td>75 W PEP</td>
<td></td>
<td>8 11 17</td>
</tr>
<tr class="odd">
<td>21</td>
<td>1 260 – 1 300 MHz</td>
<td>S</td>
<td>750 W PEP</td>
<td>75 W PEP</td>
<td></td>
<td>8 11 13 17</td>
</tr>
<tr class="even">
<td>22</td>
<td>2 320 – 2 400 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr class="odd">
<td>23</td>
<td>2 400 – 2 450 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr class="even">
<td>24</td>
<td>3 400 – 3 475 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr class="odd">
<td>25</td>
<td>5 650 – 5 670 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr class="even">
<td>26</td>
<td>5 670 – 5 725 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr class="odd">
<td>27</td>
<td>5 725 – 5 755 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr class="even">
<td>28</td>
<td>5 755 – 5 830 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr class="odd">
<td>29</td>
<td>5 830 – 5 850 MHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr class="even">
<td>30</td>
<td>10 – 10,4 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr class="odd">
<td>31</td>
<td>10,4 – 10,45 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr class="even">
<td>32</td>
<td>10,45 – 10,5 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr class="odd">
<td>33</td>
<td>24 – 24,05 GHz</td>
<td>P</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>13 17</td>
</tr>
<tr class="even">
<td>34</td>
<td>24,05 – 24,25 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr class="odd">
<td>35</td>
<td>47 – 47,2 GHz</td>
<td>P</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>13 17</td>
</tr>
<tr class="even">
<td>36</td>
<td>76 – 77,5 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr class="odd">
<td>37</td>
<td>77,5 – 78 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr class="even">
<td>38</td>
<td>78 – 79 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr class="odd">
<td>39</td>
<td>79 – 81 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr class="even">
<td>40</td>
<td>122,25 – 123 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 17</td>
</tr>
<tr class="odd">
<td>41</td>
<td>134 – 136 GHz</td>
<td>P</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr class="even">
<td>42</td>
<td>136 – 141 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>9 13 17</td>
</tr>
<tr class="odd">
<td>43</td>
<td>241 – 248 GHz</td>
<td>S</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>13 17</td>
</tr>
<tr class="even">
<td>44</td>
<td>248 – 250 GHz</td>
<td>P</td>
<td>75 W PEP</td>
<td>5 W PEP</td>
<td></td>
<td>13 17</td>
</tr>
<tr class="odd">
<td>45</td>
<td>&gt; 275 GHz</td>
<td>–</td>
<td>–</td>
<td>–</td>
<td></td>
<td>14 17</td>
</tr>
</tbody>
</table>
<hr>
<p data-page="5">1 P: Amateurfunkdienst ist primärer Funkdienst, S: Amateurfunkdienst ist sekundärer Funkdienst gemäß Frequenzverordnung vom 27. August 2013 (BGBl. I S. 3326), die zuletzt durch Artikel 1 der Verordnung vom 3. Juni 2021 (BGBl. I S. 1372) geändert worden ist. Die mit „P“ gekennzeichneten Frequenzbereiche können gleichzeitig auch anderen primären Funkdiensten zugewiesen sein.<br>
2 PEP: Spitzenleistung (§ 2 Nr. 7); ERP: effektive Strahlungsleistung (§ 2 Nr. 8)</p>
<p>B Zusätzliche Nutzungsbestimmungen</p>
<ol type="1">
<li><p>Maximal zulässige belegte Bandbreite einer Amateurfunk-Aussendung: 800 Hz.</p></li>
<li><p>Die Betriebsorte sind bei der Bundesnetzagentur schriftlich oder elektronisch anzugeben. Die Sendeantenne ist gegenüber anderen Anlagen ausreichend zu entkoppeln. Werden Störungen bei Primärfunkdiensten auch in benachbarten Frequenzbereichen verursacht, ist der Betrieb einzustellen.</p></li>
<li><p>Maximal zulässige belegte Bandbreite einer Amateurfunk-Aussendung: 2,7 kHz.</p></li>
<li><p>Maximal zulässige belegte Bandbreite einer Amateurfunk-Aussendung unterhalb 29 MHz: 7 kHz, oberhalb 29 MHz: 40 kHz.</p></li>
<li><p>Amateurfunk-Aussendungen dürfen weder schädliche Störungen beim Rundfunkempfang verursachen noch Schutz vor Aussendungen des Rundfunkdienstes beanspruchen. Amateurfunk-Aussendungen im Frequenzband 50 – 52 MHz dürfen keine funktechnischen Störungen an Windprofilmessradaren verursachen. Sie können keinen Schutz vor Aussendungen dieser Radargeräte beanspruchen. Es sind ausschließlich Aussendungen mit horizontaler Polarisation zulässig. Die Nutzung ist auf ortsfeste Amateurfunkstellen beschränkt. Der Inhaber einer Rufzeichenzuteilung nach § 13 für eine 50-MHz-Bake muss sicherstellen, dass die entsprechende Funkbake jederzeit auf telefonische Anforderung abgeschaltet werden kann.</p></li>
<li><p>Maximal zulässige belegte Bandbreite einer Amateurfunk-Aussendung: 40 kHz.</p></li>
<li><p>Maximal zulässige belegte Bandbreite einer Amateurfunk-Aussendung: 2 MHz; bei amplitudenmodulierten Fernsehaussendungen: 7 MHz.</p></li>
<li><p>Maximal zulässige belegte Bandbreite einer Amateurfunk-Aussendung: 2 MHz; bei amplitudenmodulierten oder digitalen Fernsehaussendungen: 7 MHz und bei frequenzmodulierten Fernsehaussendungen: 18 MHz.</p></li>
<li><p>Maximal zulässige belegte Bandbreite einer Amateurfunk-Aussendung: 10 MHz; bei Fernsehaussendungen: 20 MHz.</p></li>
<li><p>Der Betrieb von fernbedienten Amateurfunkstellen mit Ausnahme von Amateurfunkstellen im Remote-Betrieb ist nicht gestattet. Amateurfunk-Wettbewerbe (Contestbetrieb) dürfen in diesem Frequenzbereich nicht durchgeführt werden.</p></li>
<li><p>Im Teilbereich von 1 247 – 1 263 MHz ist die abgestrahlte Leistung auf maximal 3,05 Watt ERP beschränkt. Der Betrieb von fernbedienten und automatisch arbeitenden Amateurfunkstellen ist in diesem Bereich nicht zulässig.</p></li>
<li><p>Maximal zulässige Strahlungsleistung für automatisch arbeitende Amateurfunkstellen: 50 Watt ERP.</p></li>
<li><p>Die Frequenzbereiche 7 000 – 7 100 kHz, 14 000 – 14 250 kHz, 18 068 – 18 168 kHz, 21 000 – 21 450 kHz, 24 890 – 24 990 kHz, 28 – 29,7 MHz, 144 – 146 MHz, 24 – 24,05 GHz, 47 – 47,2 GHz, 134 – 136 GHz und 248 – 250 GHz können auch für den Amateurfunkdienst über Satelliten genutzt werden; der Amateurfunkdienst über Satelliten ist dabei primärer Funkdienst.</p></li>
</ol>
<p>Die Frequenzbereiche 435 – 438 MHz, 1 260 – 1 270 MHz, 2 400 – 2 450 MHz, 5 650 – 5 670 MHz, 5 830 – 5 850 MHz, 10,45 – 10,50 GHz, 76 – 81 GHz, 136 – 141 GHz und 241 – 248 GHz können auch für Amateurfunkdienst über Satelliten genutzt werden; der Amateurfunkdienst über Satelliten ist dabei sekundärer Funkdienst.</p>
<p>In den Frequenzbereichen 435 – 438 MHz, 1 260 – 1 270 MHz, 2 400 – 2 450 MHz und 5 650 – 5 670 MHz sind andere sekundäre Funkdienste gegenüber dem Amateurfunkdienst über Satelliten bevorrechtigt. Weltraumfunkstellen des Amateurfunkdienstes über Satelliten, die in diesen Frequenzbereichen arbeiten, müssen über geeignete Vorrichtungen verfügen, die es im Fall von Störungen erlauben, die Amateurfunk-Aussendungen dieser Weltraumfunkstellen zu steuern, damit Störungen bei anderen Funkdiensten in diesen Frequenzbereichen sofort beseitigt werden können.</p>
<p>Die Nutzung der Frequenzbereiche 1 260 – 1 270 MHz und 5 650 – 5 670 MHz ist auf die Senderichtung Erde – Weltraum und im Frequenzbereich 5 830 – 5 850 MHz auf die Senderichtung Weltraum – Erde beschränkt.</p>
<ol start="14" type="1">
<li><p>Die Frequenzbereiche 444 – 453 GHz, 510 – 546 GHz, 711 – 730 GHz, 909 – 926 GHz, 945 – 951 GHz und Frequenzen oberhalb von 956 GHz können durch den Amateurfunkdienst genutzt werden. Amateurfunkstellen können keinen Schutz vor Störungen durch andere Frequenznutzungen beanspruchen. Die Nutzungsbedingungen legt die Bundesnetzagentur fest und veröffentlicht sie in ihrem Amtsblatt.</p></li>
<li><p>Abweichend von den besonderen Nutzungsbestimmungen ist an Wochenenden bei Nutzung der Frequenzbereiche 1 850 – 1 890 kHz und 1 890 – 2 000 kHz die Verwendung einer Sendeleistung von maximal 750 Watt PEP durch Inhaber einer Zulassung zur Teilnahme am Amateurfunkdienst mit dem Berechtigungsumfang der Klasse A und die Verwendung einer Sendeleistung von maximal 100 Watt PEP durch Inhaber einer Zulassung zur Teilnahme am Amateurfunkdienst der Klasse E zugelassen. An Wochenenden dürfen abweichend von der zusätzlichen Nutzungsbestimmung Nummer 10 Amateurfunk-Wettbewerbe (Contestbetrieb) durchgeführt werden.</p></li>
<li><p>Maximal zulässige belegte Bandbreite einer Amateurfunk-Aussendung: 12 kHz.</p></li>
<li><p>Linkstrecken fernbedienter oder automatisch arbeitender Amateurfunkstellen können in besonders begründeten Fällen mit einer Strahlungsleistung von bis zu 1 000 W ERP betrieben werden.</p></li>
</ol>
<hr>
<p data-page="6">Auszug aus der Amtsblatt-Verfügung 61/2024 (Amtsblatt 11/2024 vom 12.06.2024, S. 708 ff.)</p>
<p>Rufzeichenplan für den Amateurfunkdienst in Deutschland</p>
<p>Die Verfügung Nr. 53/2024 (Amtsblatt 8/2024 vom 24.4.2024, Seite 392 ff.) wird aufgehoben und durch diese Verfügung ersetzt.</p>
<p>Gemäß § 10 Absatz 3 der Dritten Verordnung zur Änderung der Amateurfunkverordnung zum Gesetz über den Amateurfunk (Amateurfunkverordnung - AFuV) vom 27.05.2024 (2024 BGBl. 2024 I Nr. 175 vom 04.06.2024) veröffentlicht die Bundesnetzagentur hiermit den ab 24.06.2024 gültigen Rufzeichenplan für den Amateurfunkdienst in Deutschland.</p>
<p>Die Rufzeichen werden gemäß dem Amateurfunkgesetz (AFuG) und der Amateurfunkverordnung (AFuV) entsprechend diesem Rufzeichenplan zugeteilt.</p>
<p>Deutsche Amateurfunkrufzeichen bestehen aus einem 2-buchstabigen Präfix (DA - DR ohne DE und DI), einer Ziffer (0-9) und einem meist 2- oder 3-buchstabigen Suffix.</p>
<p>Bei der Rufzeichenbildung werden die Ziffern 0-9 und die 26 Buchstaben des Alphabets (ohne Ä, Ö, Ü und ß) verwendet.</p>
<p>Für Klubstationen gemäß § 2 Nr. 3 AFuV gibt es auch Klubstationsrufzeichen mit 1-buchstabigen oder 4- bis 7-stelligen Suffixen gemäß den Nr. 0 bis 4. Für Kurzzeitzulassungen ausländischer Funkamateure werden Rufzeichen gemäß Nr. 5 verwendet.</p>
<hr>
<ol type="1" data-page="7">
<li>Rufzeichen mit 2- oder 3-buchstabigen Suffixen</li>
</ol>
<p>Rufzeichen mit einem 2- oder 3-buchstabigen Suffix werden gemäß der nachfolgenden Tabelle zuge- teilt. Soweit nicht anders angegeben, ist die Rufzeichenreihe mit den Suffixen AA bis ZZZ betroffen. Die Rufzeichenreihe DP ist für Rufzeichen mit exterritorialem Standort vorgesehen. Für Angehörige der Gaststreitkräfte werden keine speziellen Rufzeichenreihen vorgesehen.</p>
<table>
<thead>
<tr class="header">
<th>Rufzeichenreihe</th>
<th>Verwendungszweck</th>
<th>Klasse</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>DAØ</td>
<td>KS</td>
<td>A</td>
</tr>
<tr class="even">
<td>DA1</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DA2</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr class="even">
<td>DA4</td>
<td>SZ</td>
<td>E</td>
</tr>
<tr class="odd">
<td>DA5</td>
<td>SZ</td>
<td>A</td>
</tr>
<tr class="even">
<td>DA6</td>
<td>PZ</td>
<td>E</td>
</tr>
<tr class="odd">
<td>DA7</td>
<td>KS</td>
<td>E</td>
</tr>
<tr class="even">
<td>DA8</td>
<td>KS</td>
<td>N</td>
</tr>
<tr class="odd">
<td>DBØ</td>
<td>RL / FB, (KS auslaufend)</td>
<td>A</td>
</tr>
<tr class="even">
<td>DB1 – DB9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DCØ – DC9</td>
<td>PZ, (KS auslaufend)</td>
<td>A</td>
</tr>
<tr class="even">
<td>DDØ – DD9</td>
<td>PZ, (KS auslaufend)</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DFØ</td>
<td>KS, (RL / FB auslaufend)</td>
<td>A</td>
</tr>
<tr class="even">
<td>DF1 – DF9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DGØ – DG9</td>
<td>PZ, (KS auslaufend)</td>
<td>A</td>
</tr>
<tr class="even">
<td>DHØ – DH9</td>
<td>PZ, (KS auslaufend)</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DJØ – DJ9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr class="even">
<td>DKØ</td>
<td>KS, (RL / FB auslaufend)</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DK1 – DK9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr class="even">
<td>DLØ</td>
<td>KS, (RL / FB auslaufend)</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DL1 – DL9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr class="even">
<td>DMØ</td>
<td>RL / FB</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DM1 – DM9</td>
<td>PZ</td>
<td>A</td>
</tr>
<tr class="even">
<td>DNØ</td>
<td>KS (auslaufend)</td>
<td>E</td>
</tr>
<tr class="odd">
<td>DN1 – DN6</td>
<td>AB (auslaufend)</td>
<td>A</td>
</tr>
<tr class="even">
<td>DN7 – DN8</td>
<td>AB (auslaufend)</td>
<td>E</td>
</tr>
<tr class="odd">
<td>DN9</td>
<td>PZ</td>
<td>N</td>
</tr>
<tr class="even">
<td>DOØ</td>
<td>RL / FB, (KS auslaufend)</td>
<td>E</td>
</tr>
<tr class="odd">
<td>DO1 – DO9</td>
<td>PZ</td>
<td>E</td>
</tr>
<tr class="even">
<td>DPØ – DP1</td>
<td>KS, RL / FB, SZ</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DP2</td>
<td>KS, RL / FB, SZ</td>
<td>E</td>
</tr>
<tr class="even">
<td>DP8</td>
<td>KS, RL / FB, SZ</td>
<td>N</td>
</tr>
<tr class="odd">
<td>DR1</td>
<td>KSB</td>
<td>A</td>
</tr>
<tr class="even">
<td>DR2</td>
<td>KSB</td>
<td>E</td>
</tr>
<tr class="odd">
<td>DR3</td>
<td>KSB</td>
<td>N</td>
</tr>
<tr class="even">
<td>DR4</td>
<td>KSO</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DR5</td>
<td>KSO</td>
<td>E</td>
</tr>
<tr class="even">
<td>DR6</td>
<td>KSO</td>
<td>N</td>
</tr>
</tbody>
</table>
<p>Abkürzungen:<br>
PZ = Personengebundene Rufzeichenzuteilung(en) gemäß § 3 Abs. 1 und Abs. 3 Nr. 1 AFuG<br>
KS = Rufzeichenzuteilungen für Klubstationen<br>
RL = Rufzeichenzuteilungen für Relaisfunkstellen<br>
FB = Rufzeichenzuteilungen für Funkbaken<br>
SZ = Rufzeichenzuteilungen für besondere experimentelle Studien nach § 16 Absatz 2 AfuV<br>
AB = Ausbildungsrufzeichen gültig bis 31.12.2028, Neuzuteilungen nur bis zum 23.06.2025<br>
KSB = Klubstationsrufzeichen für Angehörige der Berechtigten, die nach der Digitalfunkrichtlinie BOS oder der Funkrichtlinie Funkanwendungen BOS (BOS-Funkrichtlinie) als BOS-Berechtigte anerkannt sind<br>
KSO = Klubstationsrufzeichen für Notfunkgruppen privatrechtlicher Organisationen</p>
<hr>
<ol start="2" type="1" data-page="8">
<li>Rufzeichen mit 1-buchstabigen Suffixen für Klubstationen</li>
</ol>
<p>Soweit nicht anders angegeben, ist die Rufzeichenreihe den Suffixen A bis Z betroffen</p>
<table>
<thead>
<tr class="header">
<th>Rufzeichenreihe</th>
<th>Verwendungszweck</th>
<th>Klasse</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>DAØ</td>
<td>KS</td>
<td>A</td>
</tr>
<tr class="even">
<td>DA1</td>
<td>KS</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DA2 – DA3</td>
<td>KS</td>
<td>A</td>
</tr>
<tr class="even">
<td>DA4</td>
<td>SZ (als Klubstationen)</td>
<td>E</td>
</tr>
<tr class="odd">
<td>DA5</td>
<td>SZ (als Klubstationen)</td>
<td>A</td>
</tr>
<tr class="even">
<td>DA6</td>
<td>KS</td>
<td>E</td>
</tr>
<tr class="odd">
<td>DA7</td>
<td>KS</td>
<td>E</td>
</tr>
<tr class="even">
<td>DA8</td>
<td>KS</td>
<td>N</td>
</tr>
<tr class="odd">
<td>DA9</td>
<td>KS</td>
<td>E</td>
</tr>
<tr class="even">
<td>DBØ – DD9</td>
<td>KS</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DFØ – DH9</td>
<td>KS</td>
<td>A</td>
</tr>
<tr class="even">
<td>DJØ – DM9</td>
<td>KS</td>
<td>A</td>
</tr>
<tr class="odd">
<td>DNØ</td>
<td>KS</td>
<td>E</td>
</tr>
<tr class="even">
<td>DOØ – DO9</td>
<td>KS</td>
<td>E</td>
</tr>
<tr class="odd">
<td>DPØ – DP1</td>
<td>KS (mit exterritorialem Standort)</td>
<td>A</td>
</tr>
<tr class="even">
<td>DP2</td>
<td>KS (mit exterritorialem Standort)</td>
<td>E</td>
</tr>
<tr class="odd">
<td>DP3 – DP7</td>
<td>KS</td>
<td>A</td>
</tr>
<tr class="even">
<td>DP8</td>
<td>KS (mit exterritorialem Standort)</td>
<td>N</td>
</tr>
<tr class="odd">
<td>DP9</td>
<td>KS</td>
<td>A</td>
</tr>
<tr class="even">
<td>DQØ – DR9</td>
<td>KS</td>
<td>A</td>
</tr>
</tbody>
</table>
<p>Abkürzungen wie bei Nr. 1</p>
<ol start="3" type="1">
<li>Rufzeichen mit 4- bis 7-stelligen Suffixen für Klubstationen</li>
</ol>
<p>Bei zulässigen besonderen allgemeinen Anlässen können entsprechend der Tabelle in Nr. 0 auch Klubstationsrufzeichen befristet zugeteilt werden, die anstelle des 1-buchstabigen Suffixes ein aus 4 bis 7 Zeichen bestehendes Suffix haben. Das letzte Zeichen im Suffix muss immer ein Buchstabe sein. Zeichen sind dabei die Ziffern und Buchstaben gemäß Nr. 9.</p>
<p>Zulässige besondere allgemeine Anlässe sind ausschließlich:</p>
<ol type="a">
<li><p>Ereignisse mit Bezug zum Amateurfunk, Jubiläumsveranstaltungen von Amateurfunkvereinen und -verbänden, Amateurfunkmessen</p></li>
<li><p>Ein geplantes Treffen von Funkamateuren, bei dem mindestens eine Amateurfunkstelle auf freiem Gelände errichtet wird (sog. Fieldday)</p></li>
<li><p>Ein Wettbewerb mit mindestens drei Funkamateuren</p></li>
<li><p>Eine öffentliche Veranstaltung mit Bezug zu aktuellen oder historischen sportlichen, kulturellen, künstlerischen, technischen, literarischen Ereignissen oder Persönlichkeiten mit überregionaler, nationaler oder internationaler Bedeutung, die durch eine Amateurfunkstelle begleitet wird</p></li>
<li><p>Aktionen zur Nachwuchsförderung für Funkamateure die glaubhaft dargelegt werden kann, dass Funkbetrieb in ausreichendem Umfang und durch mehrere Funkamateure durchgeführt werden soll.</p></li>
</ol>
<p>Für Anlässe, die geeignet sind, gegen die guten Sitten zu verstoßen oder das friedliche Zusammenleben der Gesellschaft, der Völker und Konfessionen nachhaltig zu stören und zu beschädigen, wird kein Rufzeichen erteilt. Suffixe, die in einem engeren Sinn in einen politischen Zusammenhang gebracht werden können oder vordergründig kommerziellem Interesse dienen, werden nicht zugeteilt.</p>
<p>Die Befristung des Sonderrufzeichens ist abhängig von der Zeitspanne für die das Rufzeichen benötigt wird, längstens jedoch ein Jahr (vgl. Nr. 8). Die besonderen Anlässe bzw. Aktivitäten entsprechend der vorgenannten Bedingungen a – e sowie die gewünschte Zeitspanne sind detailliert im Antrag anzugeben.</p>
<hr>
<ol start="4" type="1" data-page="9">
<li>Klubstationsrufzeichen für Angehörige der öffentlichen Not-, Katastrophenschutz- und Rettungsdienste sowie für Notfunkgruppen</li>
</ol>
<p>Die Rufzeichenreihen DR1AA bis DR3ZZZ sind ausschließlich für Angehörige der Berechtigten, die nach der Digitalfunkrichtlinie BOS oder der Funkrichtlinie Funkanwendungen BOS (BOS-Funkrichtlinie) als BOS-Berechtigte anerkannt sind. Ein geeigneter Nachweis ist bei der Antragsstellung zu erbringen.</p>
<p>Die Rufzeichenreihen DR4AA bis DR6ZZZ sind ausschließlich für Klubstationen von Notfunkgruppen privatrechtlicher Organisationen vorgesehen. Ein geeigneter Nachweis über die Zugehörigkeit zu einer Notfunkgruppe ist bei der Antragsstellung zu erbringen.</p>
<p>Die Kenntlichmachung gilt nur für den Funkverkehr zwischen Funkamateuren in Not- und Katastrophenfällen. Die Klubstationen müssen uneingeschränkt sämtliche amateurfunkrechtlichen Vorgaben erfüllen. Ob die Nutzung des Amateurfunkdienstes in Not- und Katastrophenfällen mit den Besonderheiten des jeweiligen Dienstes zu vereinbaren ist, ist nicht Gegenstand der Zuteilung dieser Klubstationsrufzeichen. Die Entscheidung obliegt jedem Antragssteller in eigener Verantwortung unter Beachtung der für den jeweiligen Dienst geltenden Regelungen.</p>
<ol start="5" type="1">
<li>Kurzzeitzulassungen für ausländische Funkamateure</li>
</ol>
<p>Rufzeichen für Kurzzeitzulassungen für ausländische Funkamateure ohne Wohnsitz in Deutschland bestehen aus dem Heimatrufzeichen mit vorangestellten „DL/“ bei Klasse A und vorangestelltem „DO/“ bei Klasse E.</p>
<ol start="6" type="1">
<li>Kennungen zum Betrieb von leistungsschwachen Sendern</li>
</ol>
<p>Zulässige Kennungen zum Betrieb von leistungsschwachen Amateurfunksendern zu Peilzwecken gemäß § 11 Abs. 2 AFuV sind: MO, MOE, MOI, MOS, MOH sowie MO5.</p>
<ol start="7" type="1">
<li>Nicht zulässige Rufzeichen</li>
</ol>
<p>Rufzeichen, die im Widerspruch zu § 2 Nr. 1 oder 2 AFuG stehen oder irreführend sein könnten, werden nicht vergeben. Hierzu zählen beispielsweise Rufzeichen, die international festgelegte Not-, Dringlichkeits- oder Sicherheitszeichen (SOS, XXX, TTT, YYY, DDD, JJJ, MAYDAY, PAN) oder Q-Gruppen (QOA bis QUZ) beinhalten.</p>
<p>Ferner werden Rufzeichen mit Suffixen, die mit verfassungswidrigen Organisationen in Verbindung gebracht werden oder gegen die guten Sitten verstoßen, nicht vergeben.</p>
<ol start="8" type="1">
<li>Befristung von Rufzeichenzuteilungen</li>
</ol>
<p>Rufzeichenzuteilungen können nach § 10 Abs. 2 Satz 2 AFuV befristet werden. Unbeschadet dieser Regelung werden die folgenden Rufzeichenzuteilungen befristet erteilt:</p>
<table>

<thead>
<tr class="header">
<th>Rufzeichenzuteilung</th>
<th>Befristung</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>RL, FB und SZ</td>
<td>bis zu 5 Jahren</td>
</tr>
<tr class="even">
<td>KS mit 1-buchstabigem Suffix</td>
<td>bis zu 5 Jahren</td>
</tr>
<tr class="odd">
<td>KS mit 4- bis 7-stelligem Suffix</td>
<td>max. 1 Jahr (nicht verlängerbar)</td>
</tr>
<tr class="even">
<td>Rufzeichenzuteilungen für Gaststreitkräfte</td>
<td>bis zu 5 Jahren</td>
</tr>
<tr class="odd">
<td>PZ für Kurzzeitzulassungen für ausländische Funkamateure ohne Wohnsitz in Deutschland</td>
<td>3 Monate</td>
</tr>
<tr class="even">
<td>Rufzeichenzuteilungen für nichtdeutsche Staatsangehörige (außer EU- und EWR-Bürgern) mit Wohnsitz in Deutschland</td>
<td>maximal bis zum Ende der Gültigkeitsdauer der Aufenthaltserlaubnis; liegt eine unbegrenzte Aufenthaltserlaubnis vor, so erfolgt die Befristung analog zu deutschen Staatsangehörigen</td>
</tr>
</tbody>
</table>
<p>Abkürzungen wie bei Nr. 1.</p>
<hr>
<ol start="9" type="1" data-page="10">
<li>International gebräuchliche Rufzeichenzusätze</li>
</ol>
<p>International gebräuchliche Rufzeichenzusätze im Sinne von § 11 Abs. 3 AFuV, die an das Rufzeichenende angehängt werden können, sind:</p>
<ol type="a">
<li><p>beim Betrieb einer beweglichen Amateurfunkstelle in einem Landfahrzeug oder an Bord eines Wasserfahrzeugs auf Binnengewässern das Zeichen „/m“, bei Sprechfunkverkehr das Wort „mobil“,</p></li>
<li><p>beim Betrieb einer Amateurfunkstelle an Bord eines Wasserfahrzeuges, das sich auf See befindet, das Zeichen „/mm“, bei Sprechfunkverkehr die Wörter „maritim mobil“,</p></li>
<li><p>beim Betrieb einer Amateurfunkstelle an Bord eines Luftfahrzeugs das Zeichen „/am“, bei Sprechfunkverkehr die Wörter „aeronautisch mobil“,</p></li>
<li><p>beim Betrieb einer tragbaren oder vorübergehend ortsfest betriebenen Amateurfunkstelle das Zeichen „/p“, bei Sprechfunkverkehr das Wort „portabel“,</p></li>
<li><p>aus betrieblichen Gründen notwendige Zusätze, die vom Rufzeichen mit einem Bindestrich „-“ oder einem Schrägstrich „/“ getrennt werden.</p></li>
</ol>
<p>Bezüglich der Rufzeichenzusätze für Ausbildungsfunkbetrieb und Remotebetrieb wird auf die Nr. 10 und 11 verwiesen.</p>
<p>Beispiel: Ein Funkamateur betreibt Ausbildungsfunkbetrieb mit einer portablen Funkstelle. In diesem Fall ist der Zusatz „/t“ vor dem Zusatz „/p“ zu verwenden also „/tp“.</p>
<ol start="10" type="1">
<li>Ausbildungsfunkbetrieb</li>
</ol>
<p>Ausbildungsfunkbetrieb findet gemäß § 12 Abs. 3 AFuV unter Anwendung des personengebundenen Rufzeichens oder des Rufzeichens für das Betreiben einer Amateurfunkstelle als Klubstation statt.</p>
<p>Sofern unter Anwendung eines Rufzeichens Ausbildungsfunkbetrieb durchgeführt wird, ist das Zeichen „/T“, bei Sprechfunkverkehr das Wort „Trainee“, verpflichtend an das verwendete Rufzeichen anzufügen.</p>
<p>Ausbildungsrufzeichen der Rufzeichenreihe DN1AA bis DN8ZZZ werden ab dem 24.06.2025 nicht mehr zugeteilt. Zugeteilte Ausbildungsrufzeichen der vorgenannten Reihe behalten bis zum 31.12.2028 ihre Gültigkeit.</p>
<ol start="11" type="1">
<li>Remotebetrieb</li>
</ol>
<p>Remotebetrieb findet gemäß § 13a AFuV unter Anwendung des personengebundenen Rufzeichens oder des Rufzeichens für das Betreiben einer Amateurfunkstelle als Klubstation statt.</p>
<p>Sofern unter Anwendung eines Rufzeichens Remotebetrieb durchgeführt wird, kann das Zeichen „/R“, bei Sprechfunkverkehr das Wort „/Remote“ an das verwendete Rufzeichen angefügt werden.</p>
<p>Sofern der Rufzeichenzusatz „/R“ verwendet wird, ist er an den unter Nr. 10 verpflichtend vorgeschriebenen Rufzeichenzusatz „/T“ anzufügen.</p>
<p>Beispiel: Ein Funkamateur betreibt Ausbildungsfunkbetrieb mit einer Remote-Funkstelle. In diesem Fall ist der verpflichtende Zusatz „/T“ vor dem freiwilligen Zusatz „/R“ zu verwenden also „/TR“.</p>
<p>Jens Vogt, 225-2</p>
<hr>
<p data-page="11">IARU Bandplan 2m</p>
<table>

<thead>
<tr class="header">
<th>Frequency Segment</th>
<th>Max.</th>
<th>Preferred Mode and Usage</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>144,000–144,025 MHz</td>
<td>2,7 kHz</td>
<td>All mode Sattelite downlink only</td>
</tr>
<tr class="even">
<td>144,025–144,100 MHz</td>
<td>500 Hz</td>
<td>Telegraphy 144,050 MHz Telegraphy calling 144,100 MHz Random MS</td>
</tr>
<tr class="odd">
<td>144,100–144,150 MHz</td>
<td>500 Hz</td>
<td>MGM, Telegraphy 144,110–144,160 MHz CW and MGM EME</td>
</tr>
<tr class="even">
<td>144,150–144,400 MHz</td>
<td>2,7 kHz</td>
<td>MGM, Telegraphy, SSB 144,195–144,205 MHz Random MS SSB 144,300 MHz SSB Centre of activity</td>
</tr>
<tr class="odd">
<td>144,400–144,490 MHz</td>
<td>500 Hz</td>
<td>MGM, Telegraphy Beacons exclusive</td>
</tr>
<tr class="even">
<td>144,491–144,493 MHz</td>
<td>500 Hz</td>
<td>MGM Experimental MGM, Personal weak signal MGM Beacons</td>
</tr>
<tr class="odd">
<td>144,500–144,794 MHz</td>
<td>20 kHz</td>
<td>All mode 144,500 MHz Image mode centre (SSTV, Fax,…) 144,600 MHz Data Centre of activity (MGM, RTTY,…) 144,750 MHz ATV Talk back</td>
</tr>
<tr class="even">
<td>144,794–144,9625 MHz</td>
<td>12 kHz</td>
<td>MGM Digital Communication 144,8000 MHz APRS 144,8125 MHz DV internet voice gateway 144,8250 MHz DV internet voice gateway 144,8375 MHz DV internet voice gateway 144,8500 MHz DV internet voice gateway 144,8625 MHz DV internet voice gateway</td>
</tr>
<tr class="odd">
<td>144,975–145,194 MHz</td>
<td>12 kHz</td>
<td>FM/Digital Voice Repeater input exclusive</td>
</tr>
<tr class="even">
<td>145,194–145,206 MHz</td>
<td>12 kHz</td>
<td>FM/Digital Voice Space Communication</td>
</tr>
<tr class="odd">
<td>145,206–145,5625 MHz</td>
<td>12 kHz</td>
<td>FM/Digital Voice 145,2375 MHz FM Internet Voice Gateway 145,2875 MHz FM Internet Voice Gateway 145,3375 MHz FM Internet Voice Gateway 145,3750 MHz digital voice calling 145,5000 MHz FM calling</td>
</tr>
<tr class="even">
<td>145,575–145,7935 MHz</td>
<td>12 kHz</td>
<td>FM/Digital Voice Repeater output exclusive</td>
</tr>
<tr class="odd">
<td>145,794–145,806 MHz</td>
<td>12 kHz</td>
<td>FM/Digital Voice Space Communication</td>
</tr>
<tr class="even">
<td>145,806–146,000 MHz</td>
<td>12 kHz</td>
<td>All mode Sattelite exclusive</td>
</tr>
</tbody>
</table>
<hr>
<p data-page="12">IARU Bandplan 70cm</p>
<table>

<thead>
<tr class="header">
<th>Frequency Segment</th>
<th>Max.</th>
<th>Preferred Mode and Usage</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>430,000–431,975 MHz</td>
<td>20 kHz</td>
<td>All mode 430,025–430,375 MHz FM repeater output (1,6 MHz shift) 430,400–430,575 MHz digital communications 430,600–430,925 MHz digital communications repeater channels 430,925–431,025 MHz multimode channels 431,050–431,825 MHz Repeater input channel freqs 7,6 MHz shift 431,625–431,975 MHz Repeater input channels (1,6 MHz shift)</td>
</tr>
<tr class="even">
<td>432,000–432,100 MHz</td>
<td>500 Hz</td>
<td>MGM, Telegraphy 432,050 MHz Telegraphy Centre of activity</td>
</tr>
<tr class="odd">
<td>432,100–432,400 MHz</td>
<td>2,7 kHz</td>
<td>MGM, Telegraphy, SSB 432,200 MHz SSB centre of activity 432,350 MHz Microwave talkback centre of acitivity 432,370 MHz Meteo Scatter centre of activity</td>
</tr>
<tr class="even">
<td>432,400–432,490 MHz</td>
<td>500 Hz</td>
<td>MGM, Telegraphy Beacons Exclusive</td>
</tr>
<tr class="odd">
<td>432,191–432,193 MHz</td>
<td>500 Hz</td>
<td>EMGM Experimental MGM</td>
</tr>
<tr class="even">
<td>432,500–432,975 MHz</td>
<td>12 kHz</td>
<td>All mode 432,500 MHz New APRS frequency 432,600–432,9875 Repeater Input Region 1 Standard, 25 kHz spacing, 2 MHz shift (Channel freq 432,600–432,975 MHz)</td>
</tr>
<tr class="odd">
<td>433,000–433,375 MHz</td>
<td>12 kHz</td>
<td>FM, Digital Voice Repeaters Repeater Input Region 1 Standard, 25 kHz spacing, 1,6 MHz shift</td>
</tr>
<tr class="even">
<td>433,400–433,575 MHz</td>
<td>12 kHz</td>
<td>FM, Digital Voice 433,400 MHz SSTV (FM/AFSK) 433,450 MHz Digital Voice calling 433,500 MHz FM calling</td>
</tr>
<tr class="odd">
<td>433,600–434,000 MHz</td>
<td>none</td>
<td>All mode 433,625–433,775 MHz Digital communications channels 434,000 MHz Centre frequency of digital experiments</td>
</tr>
<tr class="even">
<td>434,000–434,594 MHz</td>
<td>12 kHz</td>
<td>All mode, ATV 434,450–434,575 MHz Digital communications channels</td>
</tr>
<tr class="odd">
<td>434,594–434,981 MHz</td>
<td>12 kHz</td>
<td>All mode 434,600–434,9875 MHz Repeater Output (12,5 kHz spacing 1,6 MHz or 2 MHz shift)</td>
</tr>
<tr class="even">
<td>435,000–436,000 MHz</td>
<td>none</td>
<td>Sattelite service</td>
</tr>
<tr class="odd">
<td>436,000–438,000 MHz</td>
<td>none</td>
<td>Sattelite service, DATV/data DATV/data centre of activity</td>
</tr>
<tr class="even">
<td>438,000–440,000 MHz</td>
<td>none</td>
<td>All mode 438,025–438,175 MHz Digital communication channels 438,200–438,525 MHz Digital communication repeater channels 438,550–438,625 MHz Multi mode 438,650–439,425 MHz Repeater output channels (7,6 MHz shift) 439,800–439,975 MHz Digital communication link channels</td>
</tr>
</tbody>
</table>
<hr>
<h1 data-page="13">Formelsammlung</h1>
<h2>Zehnerpotenzen</h2>
<table>
<thead>
<tr class="header">
<th>Zehnerpotenz</th>
<th>Wert</th>
<th>Symbol</th>
<th>Präfix</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>10⁻¹² =</td>
<td>0,000 000 000 001</td>
<td>p</td>
<td>Piko</td>
</tr>
<tr class="even">
<td>10⁻⁹ =</td>
<td>0,000 000 001</td>
<td>n</td>
<td>Nano</td>
</tr>
<tr class="odd">
<td>10⁻⁶ =</td>
<td>0,000 001</td>
<td>μ</td>
<td>Mikro</td>
</tr>
<tr class="even">
<td>10⁻³ =</td>
<td>0,001</td>
<td>m</td>
<td>Milli</td>
</tr>
<tr class="odd">
<td>10⁻² =</td>
<td>0,01</td>
<td>c</td>
<td>Zenti</td>
</tr>
<tr class="even">
<td>10⁻¹ =</td>
<td>0,1</td>
<td>d</td>
<td>Dezi</td>
</tr>
<tr class="odd">
<td>10⁰ =</td>
<td>1</td>
<td>–</td>
<td>–</td>
</tr>
<tr class="even">
<td>10¹ =</td>
<td>10</td>
<td>da</td>
<td>Deka</td>
</tr>
<tr class="odd">
<td>10² =</td>
<td>100</td>
<td>h</td>
<td>Hekto</td>
</tr>
<tr class="even">
<td>10³ =</td>
<td>1000</td>
<td>k</td>
<td>Kilo</td>
</tr>
<tr class="odd">
<td>10⁶ =</td>
<td>1 000 000</td>
<td>M</td>
<td>Mega</td>
</tr>
<tr class="even">
<td>10⁹ =</td>
<td>1 000 000 000</td>
<td>G</td>
<td>Giga</td>
</tr>
<tr class="odd">
<td>10¹² =</td>
<td>1 000 000 000 000</td>
<td>T</td>
<td>Tera</td>
</tr>
</tbody>
</table>
<h2>Zweierpotenzen</h2>
<table>
<thead>
<tr class="header">
<th>Zweierpotenz</th>
<th>Wert</th>
<th>Bit</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>2⁰ =</td>
<td>1</td>
<td>0</td>
</tr>
<tr class="even">
<td>2¹ =</td>
<td>2</td>
<td>1</td>
</tr>
<tr class="odd">
<td>2² =</td>
<td>4</td>
<td>2</td>
</tr>
<tr class="even">
<td>2³ =</td>
<td>8</td>
<td>3</td>
</tr>
<tr class="odd">
<td>2⁴ =</td>
<td>16</td>
<td>4</td>
</tr>
<tr class="even">
<td>2⁵ =</td>
<td>32</td>
<td>5</td>
</tr>
<tr class="odd">
<td>2⁶ =</td>
<td>64</td>
<td>6</td>
</tr>
<tr class="even">
<td>2⁷ =</td>
<td>128</td>
<td>7</td>
</tr>
<tr class="odd">
<td>2⁸ =</td>
<td>256</td>
<td>8</td>
</tr>
<tr class="even">
<td>2⁹ =</td>
<td>512</td>
<td>9</td>
</tr>
<tr class="odd">
<td>2¹⁰ =</td>
<td>1024</td>
<td>10</td>
</tr>
<tr class="even">
<td>2¹¹ =</td>
<td>2048</td>
<td>11</td>
</tr>
<tr class="odd">
<td>2¹² =</td>
<td>4096</td>
<td>12</td>
</tr>
</tbody>
</table>
<hr>
<h2>Widerstände</h2>
<h3>Ohmsches Gesetz</h3>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>U</mi><mo>=</mo><mi>R</mi><mo>⋅</mo><mi>I</mi><mspace width="1em"/><mi>R</mi><mo>=</mo><mfrac><mi>U</mi><mi>I</mi></mfrac><mspace width="1em"/><mi>I</mi><mo>=</mo><mfrac><mi>U</mi><mi>R</mi></mfrac></mrow><annotation encoding="application/x-tex"> U = R \\cdot I \\quad R = \\frac{U}{I} \\quad I = \\frac{U}{R} </annotation></semantics></math></span></span></p>
<h3>Innenwiderstand</h3>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>R</mi><mi>i</mi></msub><mo>=</mo><mfrac><mrow><mi mathvariant="normal">Δ</mi><mi>U</mi></mrow><mrow><mi mathvariant="normal">Δ</mi><mi>I</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex"> R_i = \\frac{\\Delta U}{\\Delta I} </annotation></semantics></math></span></span></p>
<h3>Widerstand von Drähten</h3>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>R</mi><mo>=</mo><mfrac><mrow><mi>ρ</mi><mo>⋅</mo><mi>l</mi></mrow><msub><mi>A</mi><mtext>Dr</mtext></msub></mfrac><mspace width="1em"/><msub><mi>A</mi><mtext>Dr</mtext></msub><mo>=</mo><mfrac><mrow><msup><mi>d</mi><mn>2</mn></msup><mo>⋅</mo><mi>π</mi></mrow><mn>4</mn></mfrac><mo>=</mo><msup><mi>r</mi><mn>2</mn></msup><mo>⋅</mo><mi>π</mi></mrow><annotation encoding="application/x-tex"> R = \\frac{\\rho \\cdot l}{A_{\\text{Dr}}} \\quad A_{\\text{Dr}} = \\frac{d^2 \\cdot \\pi}{4} = r^2 \\cdot \\pi </annotation></semantics></math></span></span></p>
<ul>
<li><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>l</mi></mrow><annotation encoding="application/x-tex">l</annotation></semantics></math></span></span>: Drahtlänge</li>
<li><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>A</mi><mtext>Dr</mtext></msub></mrow><annotation encoding="application/x-tex">A_{\\text{Dr}}</annotation></semantics></math></span></span>: Drahtquerschnitt</li>
<li><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding="application/x-tex">\\rho</annotation></semantics></math></span></span>: Spezifischer Widerstand in Ωmm²/m</li>
</ul>
<p><em>(Tabelle am Ende der Formelsammlung)</em></p>
<hr>
<h2>Farbwerttabelle für Widerstände</h2>
<table>
<thead>
<tr class="header">
<th>Farbe</th>
<th>Wert</th>
<th>Multiplikator</th>
<th>Toleranz</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Silber</td>
<td>–</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo>=</mo><mn>0,01</mn></mrow><annotation encoding="application/x-tex">10^{-2} = 0{,}01</annotation></semantics></math></span></span></td>
<td>±10%</td>
</tr>
<tr class="even">
<td>Gold</td>
<td>–</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>=</mo><mn>0,1</mn></mrow><annotation encoding="application/x-tex">10^{-1} = 0{,}1</annotation></semantics></math></span></span></td>
<td>±5%</td>
</tr>
<tr class="odd">
<td>Schwarz</td>
<td>0</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>0</mn></msup><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">10^0 = 1</annotation></semantics></math></span></span></td>
<td>–</td>
</tr>
<tr class="even">
<td>Braun</td>
<td>1</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>1</mn></msup><mo>=</mo><mn>10</mn></mrow><annotation encoding="application/x-tex">10^1 = 10</annotation></semantics></math></span></span></td>
<td>±1%</td>
</tr>
<tr class="odd">
<td>Rot</td>
<td>2</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>2</mn></msup><mo>=</mo><mn>100</mn></mrow><annotation encoding="application/x-tex">10^2 = 100</annotation></semantics></math></span></span></td>
<td>±2%</td>
</tr>
<tr class="even">
<td>Orange</td>
<td>3</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>3</mn></msup><mo>=</mo><mn>1000</mn></mrow><annotation encoding="application/x-tex">10^3 = 1000</annotation></semantics></math></span></span></td>
<td>–</td>
</tr>
<tr class="odd">
<td>Gelb</td>
<td>4</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>4</mn></msup><mo>=</mo><mn>10</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^4 = 10\\,000</annotation></semantics></math></span></span></td>
<td>–</td>
</tr>
<tr class="even">
<td>Grün</td>
<td>5</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>5</mn></msup><mo>=</mo><mn>100</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^5 = 100\\,000</annotation></semantics></math></span></span></td>
<td>±0,5%</td>
</tr>
<tr class="odd">
<td>Blau</td>
<td>6</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>6</mn></msup><mo>=</mo><mn>1</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^6 = 1\\,000\\,000</annotation></semantics></math></span></span></td>
<td>±0,25%</td>
</tr>
<tr class="even">
<td>Violett</td>
<td>7</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>7</mn></msup><mo>=</mo><mn>10</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^7 = 10\\,000\\,000</annotation></semantics></math></span></span></td>
<td>±0,1%</td>
</tr>
<tr class="odd">
<td>Grau</td>
<td>8</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>8</mn></msup><mo>=</mo><mn>100</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^8 = 100\\,000\\,000</annotation></semantics></math></span></span></td>
<td>–</td>
</tr>
<tr class="even">
<td>Weiß</td>
<td>9</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>9</mn></msup><mo>=</mo><mn>1</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn></mrow><annotation encoding="application/x-tex">10^9 = 1\\,000\\,000\\,000</annotation></semantics></math></span></span></td>
<td>–</td>
</tr>
<tr class="odd">
<td>Keine</td>
<td>–</td>
<td>–</td>
<td>±20%</td>
</tr>
</tbody>
</table>
<hr>
<p data-page="14">Widerstände in Reihenschaltung<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>R</mi><mi>G</mi></msub><mo>=</mo><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub><mo>+</mo><msub><mi>R</mi><mn>3</mn></msub><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><msub><mi>R</mi><mi>N</mi></msub></mrow><annotation encoding="application/x-tex">R_G = R_1 + R_2 + R_3 + ... + R_N</annotation></semantics></math></span></span><br>
Bei 2 Widerständen gilt<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>R</mi><mi>G</mi></msub><mo>=</mo><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">R_G = R_1 + R_2</annotation></semantics></math></span></span></p>
<p>Widerstände in Parallelschaltung<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mfrac><mn>1</mn><msub><mi>R</mi><mi>G</mi></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>1</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>2</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>3</mn></msub></mfrac><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><mfrac><mn>1</mn><msub><mi>R</mi><mi>N</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">\\frac{1}{R_G} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3} + ... + \\frac{1}{R_N}</annotation></semantics></math></span></span><br>
Bei 2 Widerständen gilt<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>R</mi><mi>G</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>R</mi><mn>1</mn></msub><mo>⋅</mo><msub><mi>R</mi><mn>2</mn></msub></mrow><mrow><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub></mrow></mfrac></mrow><annotation encoding="application/x-tex">R_G = \\frac{R_1 \\cdot R_2}{R_1 + R_2}</annotation></semantics></math></span></span></p>
<p>Spannungsteiler (unbelastet)<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>U</mi><mi>G</mi></msub><mo>=</mo><msub><mi>U</mi><mn>1</mn></msub><mo>+</mo><msub><mi>U</mi><mn>2</mn></msub><mspace width="1em"/><mfrac><msub><mi>U</mi><mn>1</mn></msub><msub><mi>U</mi><mn>2</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>R</mi><mn>1</mn></msub><msub><mi>R</mi><mn>2</mn></msub></mfrac><mspace width="1em"/><mfrac><msub><mi>U</mi><mn>2</mn></msub><msub><mi>U</mi><mi>G</mi></msub></mfrac><mo>=</mo><mfrac><msub><mi>R</mi><mn>2</mn></msub><mrow><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub></mrow></mfrac></mrow><annotation encoding="application/x-tex">U_G = U_1 + U_2 \\quad \\frac{U_1}{U_2} = \\frac{R_1}{R_2} \\quad \\frac{U_2}{U_G} = \\frac{R_2}{R_1 + R_2}</annotation></semantics></math></span></span></p>
<p>Stromteiler<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>I</mi><mi>G</mi></msub><mo>=</mo><msub><mi>I</mi><mn>1</mn></msub><mo>+</mo><msub><mi>I</mi><mn>2</mn></msub><mspace width="1em"/><mfrac><msub><mi>I</mi><mn>2</mn></msub><msub><mi>I</mi><mn>1</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>R</mi><mn>1</mn></msub><msub><mi>R</mi><mn>2</mn></msub></mfrac></mrow><annotation encoding="application/x-tex">I_G = I_1 + I_2 \\quad \\frac{I_2}{I_1} = \\frac{R_1}{R_2}</annotation></semantics></math></span></span></p>
<p>Vorzugsreihen für die Nennwerte von Widerständen und Kondensatoren</p>
<table>

<thead>
<tr class="header">
<th>Reihe</th>
<th>Toleranz</th>
<th>Werte</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>E6</td>
<td>20%</td>
<td>1; 1,5; 2,2; 3,3; 4,7; 6,8</td>
</tr>
<tr class="even">
<td>E12</td>
<td>10%</td>
<td>1; 1,2; 1,5; 1,8; 2,2; 2,7; 3,3; 3,9; 4,7; 5,6; 6,8; 8,2</td>
</tr>
<tr class="odd">
<td>E24</td>
<td>5%</td>
<td>1; 1,1; 1,2; 1,3; 1,5; 1,6; 1,8; 2; 2,2; 2,4; 2,7; 3; 3,3; 3,6; 3,9; 4,3; 4,7; 5,1; 5,6; 6,2; 6,8; 7,5; 8,2; 9,1</td>
</tr>
</tbody>
</table>
<p>Leistung<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>P</mi><mo>=</mo><mi>U</mi><mo>⋅</mo><mi>I</mi><mo>=</mo><mfrac><msup><mi>U</mi><mn>2</mn></msup><mi>R</mi></mfrac><mo>=</mo><msup><mi>I</mi><mn>2</mn></msup><mo>⋅</mo><mi>R</mi></mrow><annotation encoding="application/x-tex">P = U \\cdot I = \\frac{U^2}{R} = I^2 \\cdot R</annotation></semantics></math></span></span><br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>U</mi><mo>=</mo><mfrac><mi>P</mi><mi>I</mi></mfrac><mo>=</mo><msqrt><mrow><mi>P</mi><mo>⋅</mo><mi>R</mi></mrow></msqrt></mrow><annotation encoding="application/x-tex">U = \\frac{P}{I} = \\sqrt{P \\cdot R}</annotation></semantics></math></span></span><br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>I</mi><mo>=</mo><mfrac><mi>P</mi><mi>U</mi></mfrac><mo>=</mo><msqrt><mfrac><mi>P</mi><mi>R</mi></mfrac></msqrt></mrow><annotation encoding="application/x-tex">I = \\frac{P}{U} = \\sqrt{\\frac{P}{R}}</annotation></semantics></math></span></span></p>
<p>Arbeit/Energie<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>W</mi><mo>=</mo><mi>P</mi><mo>⋅</mo><mi>t</mi></mrow><annotation encoding="application/x-tex">W = P \\cdot t</annotation></semantics></math></span></span></p>
<p>Wirkungsgrad<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>η</mi><mo>=</mo><mfrac><msub><mi>P</mi><mrow><mi>a</mi><mi>b</mi></mrow></msub><msub><mi>P</mi><mrow><mi>z</mi><mi>u</mi></mrow></msub></mfrac><mo>=</mo><mfrac><msub><mi>P</mi><mrow><mi>a</mi><mi>b</mi></mrow></msub><msub><mi>P</mi><mrow><mi>z</mi><mi>u</mi></mrow></msub></mfrac><mo>⋅</mo><mn>100</mn><mi mathvariant="normal">%</mi><mspace width="1em"/><msub><mi>P</mi><mrow><mi>a</mi><mi>b</mi></mrow></msub><mo>=</mo><msub><mi>P</mi><mrow><mi>z</mi><mi>u</mi></mrow></msub><mo>−</mo><msub><mi>P</mi><mi>V</mi></msub></mrow><annotation encoding="application/x-tex">\\eta = \\frac{P_{ab}}{P_{zu}} = \\frac{P_{ab}}{P_{zu}} \\cdot 100\\% \\quad P_{ab} = P_{zu} - P_V</annotation></semantics></math></span></span></p>
<p>Wechselspannung</p>
<p>Effektiv- und Spitzenwerte bei Sinusförmiger Wechselspannung<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mover accent="true"><mi>U</mi><mo>^</mo></mover><mo>=</mo><msub><mi>U</mi><mrow><mi>e</mi><mi>f</mi><mi>f</mi></mrow></msub><mo>⋅</mo><msqrt><mn>2</mn></msqrt><mspace width="1em"/><msub><mi>U</mi><mrow><mi>S</mi><mi>S</mi></mrow></msub><mo>=</mo><mn>2</mn><mo>⋅</mo><mover accent="true"><mi>U</mi><mo>^</mo></mover></mrow><annotation encoding="application/x-tex">\\hat{U} = U_{eff} \\cdot \\sqrt{2} \\quad U_{SS} = 2 \\cdot \\hat{U}</annotation></semantics></math></span></span></p>
<p>Kreisfrequenz<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>ω</mi><mo>=</mo><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><mi>f</mi></mrow><annotation encoding="application/x-tex">\\omega = 2 \\cdot \\pi \\cdot f</annotation></semantics></math></span></span></p>
<p>Scheinwiderstand<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>Z</mi><mo>=</mo><msqrt><mrow><msup><mi>R</mi><mn>2</mn></msup><mo>+</mo><msup><mi>X</mi><mn>2</mn></msup></mrow></msqrt></mrow><annotation encoding="application/x-tex">Z = \\sqrt{R^2 + X^2}</annotation></semantics></math></span></span></p>
<p>Periodendauer<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>T</mi><mo>=</mo><mfrac><mn>1</mn><mi>f</mi></mfrac><mspace width="1em"/><mi>f</mi><mo>=</mo><mfrac><mn>1</mn><mi>T</mi></mfrac></mrow><annotation encoding="application/x-tex">T = \\frac{1}{f} \\quad f = \\frac{1}{T}</annotation></semantics></math></span></span></p>
<p>Z: Scheinwiderstand<br>
X: Blindwiderstand</p>
<hr>
<p data-page="15">Induktivität/Spule</p>
<p>Induktiver Blindwiderstand<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>X</mi><mi>L</mi></msub><mo>=</mo><mi>ω</mi><mo>⋅</mo><mi>L</mi></mrow><annotation encoding="application/x-tex">X_L = \\omega \\cdot L</annotation></semantics></math></span></span></p>
<p>Induktivitäten in Reihenschaltung<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>L</mi><mi>G</mi></msub><mo>=</mo><msub><mi>L</mi><mn>1</mn></msub><mo>+</mo><msub><mi>L</mi><mn>2</mn></msub><mo>+</mo><msub><mi>L</mi><mn>3</mn></msub><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><msub><mi>L</mi><mi>N</mi></msub></mrow><annotation encoding="application/x-tex">L_G = L_1 + L_2 + L_3 + ... + L_N</annotation></semantics></math></span></span></p>
<p>Induktivitäten in Parallelschaltung<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mfrac><mn>1</mn><msub><mi>L</mi><mi>G</mi></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>L</mi><mn>1</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>L</mi><mn>2</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>L</mi><mn>3</mn></msub></mfrac><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><mfrac><mn>1</mn><msub><mi>L</mi><mi>N</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">\\frac{1}{L_G} = \\frac{1}{L_1} + \\frac{1}{L_2} + \\frac{1}{L_3} + ... + \\frac{1}{L_N}</annotation></semantics></math></span></span></p>
<p>Induktivität der Ringspule<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mo>=</mo><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mo>⋅</mo><msub><mi>μ</mi><mi>r</mi></msub><mo>⋅</mo><msup><mi>N</mi><mn>2</mn></msup><mo>⋅</mo><msub><mi>A</mi><mi>S</mi></msub></mrow><msub><mi>l</mi><mi>m</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">L = \\frac{\\mu_0 \\cdot \\mu_r \\cdot N^2 \\cdot A_S}{l_m}</annotation></semantics></math></span></span></p>
<p>Induktivität einer langen Zylinderspule<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mo>=</mo><mfrac><mrow><msub><mi>μ</mi><mn>0</mn></msub><mo>⋅</mo><msub><mi>μ</mi><mi>r</mi></msub><mo>⋅</mo><msup><mi>N</mi><mn>2</mn></msup><mo>⋅</mo><msub><mi>A</mi><mi>S</mi></msub></mrow><mi>l</mi></mfrac></mrow><annotation encoding="application/x-tex">L = \\frac{\\mu_0 \\cdot \\mu_r \\cdot N^2 \\cdot A_S}{l}</annotation></semantics></math></span></span></p>
<p>Induktivität von Ringkernspulen<br>
Auch für mehrlagige Spulen<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mo>=</mo><msup><mi>N</mi><mn>2</mn></msup><mo>⋅</mo><msub><mi>A</mi><mi>L</mi></msub></mrow><annotation encoding="application/x-tex">L = N^2 \\cdot A_L</annotation></semantics></math></span></span></p>
<p>Magnetische Feldstärke in einer Ringspule<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>H</mi><mo>=</mo><mfrac><mrow><mi>I</mi><mo>⋅</mo><mi>N</mi></mrow><msub><mi>l</mi><mi>m</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">H = \\frac{I \\cdot N}{l_m}</annotation></semantics></math></span></span></p>
<p>Magnetische Flussdichte<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>B</mi><mi>m</mi></msub><mo>=</mo><msub><mi>μ</mi><mi>r</mi></msub><mo>⋅</mo><msub><mi>μ</mi><mn>0</mn></msub><mo>⋅</mo><mi>H</mi></mrow><annotation encoding="application/x-tex">B_m = \\mu_r \\cdot \\mu_0 \\cdot H</annotation></semantics></math></span></span></p>
<p>Transformator/Übertrager</p>
<p>Übersetzungsverhältnis<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mover accent="true"><mi>u</mi><mo>¨</mo></mover><mo>=</mo><mfrac><msub><mi>N</mi><mi>P</mi></msub><msub><mi>N</mi><mi>S</mi></msub></mfrac><mo>=</mo><mfrac><msub><mi>U</mi><mi>P</mi></msub><msub><mi>U</mi><mi>S</mi></msub></mfrac><mo>=</mo><mfrac><msub><mi>I</mi><mi>S</mi></msub><msub><mi>I</mi><mi>P</mi></msub></mfrac><mo>=</mo><msqrt><mfrac><msub><mi>Z</mi><mi>P</mi></msub><msub><mi>Z</mi><mi>S</mi></msub></mfrac></msqrt></mrow><annotation encoding="application/x-tex">\\ddot{u} = \\frac{N_P}{N_S} = \\frac{U_P}{U_S} = \\frac{I_S}{I_P} = \\sqrt{\\frac{Z_P}{Z_S}}</annotation></semantics></math></span></span></p>
<p>Belastbarkeit von Wicklungen<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>I</mi><mo>=</mo><mi>S</mi><mo>⋅</mo><msub><mi>A</mi><mrow><mi>D</mi><mi>r</mi></mrow></msub><mtext>\xA0mit\xA0</mtext><mi>S</mi><mo>≈</mo><mn>2</mn><mo separator="true">,</mo><mn>5</mn><mfrac><mtext>A</mtext><msup><mtext>mm</mtext><mn>2</mn></msup></mfrac></mrow><annotation encoding="application/x-tex">I = S \\cdot A_{Dr} \\text{ mit } S \\approx 2,5 \\frac{\\text{A}}{\\text{mm}^2}</annotation></semantics></math></span></span></p>
<p>Kapazität/Kondensator</p>
<p>Kapazitiver Blindwiderstand<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>X</mi><mi>C</mi></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mi>ω</mi><mo>⋅</mo><mi>C</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">X_C = \\frac{1}{\\omega \\cdot C}</annotation></semantics></math></span></span></p>
<p>Kondensatoren in Reihenschaltung<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mfrac><mn>1</mn><msub><mi>C</mi><mi>G</mi></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>C</mi><mn>1</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>C</mi><mn>2</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>C</mi><mn>3</mn></msub></mfrac><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><mfrac><mn>1</mn><msub><mi>C</mi><mi>N</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">\\frac{1}{C_G} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3} + ... + \\frac{1}{C_N}</annotation></semantics></math></span></span></p>
<p>Kondensatoren in Parallelschaltung<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>C</mi><mi>G</mi></msub><mo>=</mo><msub><mi>C</mi><mn>1</mn></msub><mo>+</mo><msub><mi>C</mi><mn>2</mn></msub><mo>+</mo><msub><mi>C</mi><mn>3</mn></msub><mo>+</mo><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mi mathvariant="normal">.</mi><mo>+</mo><msub><mi>C</mi><mi>N</mi></msub></mrow><annotation encoding="application/x-tex">C_G = C_1 + C_2 + C_3 + ... + C_N</annotation></semantics></math></span></span></p>
<p>Elektrische Feldstärke im homogenen Feld<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>E</mi><mo>=</mo><mfrac><mi>U</mi><mi>d</mi></mfrac></mrow><annotation encoding="application/x-tex">E = \\frac{U}{d}</annotation></semantics></math></span></span></p>
<p>Kapazität eines Kondensators<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>C</mi><mo>=</mo><msub><mi>ϵ</mi><mn>0</mn></msub><mo>⋅</mo><msub><mi>ϵ</mi><mi>r</mi></msub><mo>⋅</mo><mfrac><mi>A</mi><mi>d</mi></mfrac></mrow><annotation encoding="application/x-tex">C = \\epsilon_0 \\cdot \\epsilon_r \\cdot \\frac{A}{d}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi></mrow><annotation encoding="application/x-tex">A</annotation></semantics></math></span></span>: Kondensatorplattenfläche<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi></mrow><annotation encoding="application/x-tex">d</annotation></semantics></math></span></span>: Plattenabstand<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>ϵ</mi><mi>r</mi></msub></mrow><annotation encoding="application/x-tex">\\epsilon_r</annotation></semantics></math></span></span>: Relative Dielektrizitätszahl<br>
(Tabelle am Ende der Formelsammlung)</p>
<hr>
<p data-page="16">Filter</p>
<p>RC-Tiefpass / RC-Hochpass<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mi mathvariant="normal">g</mi></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><mi>R</mi><mo>⋅</mo><mi>C</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">
f_{\\mathrm{g}} = \\frac{1}{2 \\cdot \\pi \\cdot R \\cdot C}
</annotation></semantics></math></span></span><br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi mathvariant="normal">g</mi></msub></mrow><annotation encoding="application/x-tex">f_{\\mathrm{g}}</annotation></semantics></math></span></span>: Grenzfrequenz (Frequenz am −3 dB-Punkt)</p>
<p>RL-Tiefpass / RL-Hochpass<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mi mathvariant="normal">g</mi></msub><mo>=</mo><mfrac><mi>R</mi><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><mi>L</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">
f_{\\mathrm{g}} = \\frac{R}{2 \\cdot \\pi \\cdot L}
</annotation></semantics></math></span></span></p>
<p>Schwingkreis</p>
<p>Es gilt<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mn>0</mn></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><msqrt><mrow><mi>L</mi><mo>⋅</mo><mi>C</mi></mrow></msqrt></mrow></mfrac></mrow><annotation encoding="application/x-tex">
f_0 = \\frac{1}{2 \\cdot \\pi \\cdot \\sqrt{L \\cdot C}}
</annotation></semantics></math></span></span><br>
Im Resonanzfall <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>X</mi><mi>C</mi></msub><mo>=</mo><msub><mi>X</mi><mi>L</mi></msub></mrow><annotation encoding="application/x-tex">X_C = X_L</annotation></semantics></math></span></span> gilt</p>
<p>Reihenschwingkreis<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>B</mi><mo>=</mo><mfrac><msub><mi>R</mi><mi>s</mi></msub><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><mi>L</mi></mrow></mfrac><mo separator="true">,</mo><mspace width="1em"/><mi>Q</mi><mo>=</mo><mfrac><msub><mi>f</mi><mn>0</mn></msub><mi>B</mi></mfrac><mo>=</mo><mfrac><msub><mi>X</mi><mi>L</mi></msub><msub><mi>R</mi><mi>s</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">
B = \\frac{R_s}{2 \\cdot \\pi \\cdot L}, \\quad Q = \\frac{f_0}{B} = \\frac{X_L}{R_s}
</annotation></semantics></math></span></span></p>
<p>Parallelschwingkreis<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>B</mi><mo>=</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi><mo>⋅</mo><msub><mi>R</mi><mi>p</mi></msub><mo>⋅</mo><mi>C</mi></mrow></mfrac><mo separator="true">,</mo><mspace width="1em"/><mi>Q</mi><mo>=</mo><mfrac><msub><mi>f</mi><mn>0</mn></msub><mi>B</mi></mfrac><mo>=</mo><mfrac><msub><mi>R</mi><mi>p</mi></msub><msub><mi>X</mi><mi>L</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">
B = \\frac{1}{2 \\cdot \\pi \\cdot R_p \\cdot C}, \\quad Q = \\frac{f_0}{B} = \\frac{R_p}{X_L}
</annotation></semantics></math></span></span></p>
<p>Transistor</p>
<p>Für Gleichstrom gilt<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>B</mi><mo>=</mo><mfrac><msub><mi>I</mi><mi>C</mi></msub><msub><mi>I</mi><mi>B</mi></msub></mfrac><mo separator="true">,</mo><mspace width="1em"/><msub><mi>I</mi><mi>E</mi></msub><mo>=</mo><msub><mi>I</mi><mi>C</mi></msub><mo>+</mo><msub><mi>I</mi><mi>B</mi></msub></mrow><annotation encoding="application/x-tex">
B = \\frac{I_C}{I_B}, \\quad I_E = I_C + I_B
</annotation></semantics></math></span></span><br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>B</mi></mrow><annotation encoding="application/x-tex">B</annotation></semantics></math></span></span>: Gleichstromverstärkung</p>
<p>Für Wechselstrom gilt<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>v</mi><mi>I</mi></msub><mo>=</mo><mi>β</mi><mo>=</mo><mfrac><mrow><mi mathvariant="normal">Δ</mi><msub><mi>I</mi><mi>C</mi></msub></mrow><mrow><mi mathvariant="normal">Δ</mi><msub><mi>I</mi><mi>B</mi></msub></mrow></mfrac><mo separator="true">,</mo><mspace width="1em"/><msub><mi>v</mi><mi>U</mi></msub><mo>=</mo><mi>β</mi><mo>=</mo><mfrac><mrow><mi mathvariant="normal">Δ</mi><msub><mi>U</mi><mrow><mi>C</mi><mi>E</mi></mrow></msub></mrow><mrow><mi mathvariant="normal">Δ</mi><msub><mi>U</mi><mrow><mi>B</mi><mi>E</mi></mrow></msub></mrow></mfrac><mo separator="true">,</mo><mspace width="1em"/><msub><mi>v</mi><mi>P</mi></msub><mo>=</mo><msup><mi>β</mi><mn>2</mn></msup><mo>=</mo><msub><mi>v</mi><mi>U</mi></msub><mo>⋅</mo><msub><mi>v</mi><mi>I</mi></msub></mrow><annotation encoding="application/x-tex">
v_I = \\beta = \\frac{\\Delta I_C}{\\Delta I_B}, \\quad v_U = \\beta = \\frac{\\Delta U_{CE}}{\\Delta U_{BE}}, \\quad v_P = \\beta^2 = v_U \\cdot v_I
</annotation></semantics></math></span></span><br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>β</mi></mrow><annotation encoding="application/x-tex">\\beta</annotation></semantics></math></span></span>: Wechselstromverstärkung</p>
<p>ZF und Spiegelfrequenzen</p>
<p>Um die Darstellung übersichtlich zu halten, wird der Fall <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub><mo>=</mo><msub><mi>f</mi><mi>E</mi></msub><mo>+</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow><annotation encoding="application/x-tex">f_{ZF} = f_E + f_{OSZ}</annotation></semantics></math></span></span> nicht betrachtet.</p>
<p>Zwischenfrequenz<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub><mo>=</mo><mi mathvariant="normal">∣</mi><msub><mi>f</mi><mi>E</mi></msub><mo>−</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub><mi mathvariant="normal">∣</mi><mo>=</mo><mrow><mo fence="true">{</mo><mtable rowspacing="0.36em" columnalign="left left" columnspacing="1em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub><mo>−</mo><msub><mi>f</mi><mi>E</mi></msub></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mtext>wenn\xA0</mtext><msub><mi>f</mi><mi>E</mi></msub><mo>&lt;</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><msub><mi>f</mi><mi>E</mi></msub><mo>−</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mtext>wenn\xA0</mtext><msub><mi>f</mi><mi>E</mi></msub><mo>&gt;</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow></mstyle></mtd></mtr></mtable></mrow></mrow><annotation encoding="application/x-tex">
f_{ZF} = |f_E - f_{OSZ}| = \\begin{cases}
f_{OSZ} - f_E &amp; \\text{wenn } f_E &lt; f_{OSZ} \\\\
f_E - f_{OSZ} &amp; \\text{wenn } f_E &gt; f_{OSZ}
\\end{cases}
</annotation></semantics></math></span></span><br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub></mrow><annotation encoding="application/x-tex">f_{ZF}</annotation></semantics></math></span></span>: Zwischenfrequenz<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi>E</mi></msub></mrow><annotation encoding="application/x-tex">f_E</annotation></semantics></math></span></span>: Eingangsfrequenz<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow><annotation encoding="application/x-tex">f_{OSZ}</annotation></semantics></math></span></span>: Oszillatorfrequenz</p>
<p>Spiegelfrequenz<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mi>S</mi></msub><mo>=</mo><mn>2</mn><mo>⋅</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub><mo>−</mo><msub><mi>f</mi><mi>E</mi></msub><mo>=</mo><mrow><mo fence="true">{</mo><mtable rowspacing="0.36em" columnalign="left left" columnspacing="1em"><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub><mo>+</mo><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub><mo>=</mo><msub><mi>f</mi><mi>E</mi></msub><mo>+</mo><mn>2</mn><mo>⋅</mo><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mtext>wenn\xA0</mtext><msub><mi>f</mi><mi>E</mi></msub><mo>&lt;</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow></mstyle></mtd></mtr><mtr><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub><mo>−</mo><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub><mo>=</mo><msub><mi>f</mi><mi>E</mi></msub><mo>−</mo><mn>2</mn><mo>⋅</mo><msub><mi>f</mi><mrow><mi>Z</mi><mi>F</mi></mrow></msub></mrow></mstyle></mtd><mtd><mstyle scriptlevel="0" displaystyle="false"><mrow><mtext>wenn\xA0</mtext><msub><mi>f</mi><mi>E</mi></msub><mo>&gt;</mo><msub><mi>f</mi><mrow><mi>O</mi><mi>S</mi><mi>Z</mi></mrow></msub></mrow></mstyle></mtd></mtr></mtable></mrow></mrow><annotation encoding="application/x-tex">
f_S = 2 \\cdot f_{OSZ} - f_E = \\begin{cases}
f_{OSZ} + f_{ZF} = f_E + 2 \\cdot f_{ZF} &amp; \\text{wenn } f_E &lt; f_{OSZ} \\\\
f_{OSZ} - f_{ZF} = f_E - 2 \\cdot f_{ZF} &amp; \\text{wenn } f_E &gt; f_{OSZ}
\\end{cases}
</annotation></semantics></math></span></span></p>
<hr>
<p data-page="17">Pegel</p>
<p>Leistungs- und Spannungspegel</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>p</mi><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><mi>P</mi><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">W</mi></mrow></mrow></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi><mi mathvariant="normal">m</mi></mrow></mrow><annotation encoding="application/x-tex">
p = 10 \\cdot \\log_{10} \\left( \\frac{P}{1\\,\\mathrm{mW}} \\right) \\,\\mathrm{dBm}
</annotation></semantics></math></span></span></p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>p</mi><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><mi>P</mi><mrow><mn>1</mn><mtext> </mtext><mi mathvariant="normal">W</mi></mrow></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi><mi mathvariant="normal">W</mi></mrow></mrow><annotation encoding="application/x-tex">
p = 10 \\cdot \\log_{10} \\left( \\frac{P}{1\\,\\mathrm{W}} \\right) \\,\\mathrm{dBW}
</annotation></semantics></math></span></span></p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>u</mi><mo>=</mo><mn>20</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><mi>P</mi><mrow><mn>0,775</mn><mtext> </mtext><mi mathvariant="normal">V</mi></mrow></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi><mi mathvariant="normal">u</mi></mrow></mrow><annotation encoding="application/x-tex">
u = 20 \\cdot \\log_{10} \\left( \\frac{P}{0{,}775\\,\\mathrm{V}} \\right) \\,\\mathrm{dBu}
</annotation></semantics></math></span></span></p>
<p>Verstärkung/Gewinn</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>g</mi><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>P</mi><mn>2</mn></msub><msub><mi>P</mi><mn>1</mn></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow><mspace width="1em"/><mspace width="1em"/><mi>g</mi><mo>=</mo><mn>20</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>U</mi><mn>2</mn></msub><msub><mi>U</mi><mn>1</mn></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">
g = 10 \\cdot \\log_{10} \\left( \\frac{P_2}{P_1} \\right) \\,\\mathrm{dB} \\quad \\quad g = 20 \\cdot \\log_{10} \\left( \\frac{U_2}{U_1} \\right) \\,\\mathrm{dB}
</annotation></semantics></math></span></span></p>
<p>Dämpfung/Verluste</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>a</mi><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>P</mi><mn>1</mn></msub><msub><mi>P</mi><mn>2</mn></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow><mspace width="1em"/><mspace width="1em"/><mi>a</mi><mo>=</mo><mn>20</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>U</mi><mn>1</mn></msub><msub><mi>U</mi><mn>2</mn></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">
a = 10 \\cdot \\log_{10} \\left( \\frac{P_1}{P_2} \\right) \\,\\mathrm{dB} \\quad \\quad a = 20 \\cdot \\log_{10} \\left( \\frac{U_1}{U_2} \\right) \\,\\mathrm{dB}
</annotation></semantics></math></span></span></p>
<table>
<thead>
<tr class="header">
<th>dB</th>
<th>Leistungsverhältnis</th>
<th>Spannungsverhältnis</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>-20 dB</td>
<td>0,01</td>
<td>0,1</td>
</tr>
<tr class="even">
<td>-10 dB</td>
<td>0,1</td>
<td>0,32</td>
</tr>
<tr class="odd">
<td>-6 dB</td>
<td>0,25</td>
<td>0,5</td>
</tr>
<tr class="even">
<td>-3 dB</td>
<td>0,5</td>
<td>0,71</td>
</tr>
<tr class="odd">
<td>-1 dB</td>
<td>0,79</td>
<td>0,89</td>
</tr>
<tr class="even">
<td>0 dB</td>
<td>1</td>
<td>1</td>
</tr>
<tr class="odd">
<td>1 dB</td>
<td>1,26</td>
<td>1,12</td>
</tr>
<tr class="even">
<td>3 dB</td>
<td>2</td>
<td>1,41</td>
</tr>
<tr class="odd">
<td>6 dB</td>
<td>4</td>
<td>2</td>
</tr>
<tr class="even">
<td>10 dB</td>
<td>10</td>
<td>3,16</td>
</tr>
<tr class="odd">
<td>20 dB</td>
<td>100</td>
<td>10</td>
</tr>
</tbody>
</table>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mn>1</mn></msub></mrow><annotation encoding="application/x-tex">P_1</annotation></semantics></math></span></span>: Eingangsleistung<br><br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">P_2</annotation></semantics></math></span></span>: Ausgangsleistung<br><br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mn>1</mn></msub></mrow><annotation encoding="application/x-tex">U_1</annotation></semantics></math></span></span>: Eingangsspannung<br><br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">U_2</annotation></semantics></math></span></span>: Ausgangsspannung</p>
<p>Strahlungsleistung und Gewinn von Antennen</p>
<p>ERP</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>p</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>=</mo><msub><mi>p</mi><mi>S</mi></msub><mo>−</mo><mi>a</mi><mo>+</mo><msub><mi>g</mi><mi>d</mi></msub></mrow><annotation encoding="application/x-tex">
p_{\\mathrm{ERP}} = p_S - a + g_d
</annotation></semantics></math></span></span></p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>P</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>=</mo><msub><mi>P</mi><mi>S</mi></msub><mo>⋅</mo><msup><mn>10</mn><mfrac><mrow><msub><mi>g</mi><mi>d</mi></msub><mo>−</mo><mi>a</mi></mrow><mrow><mn>10</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow></mfrac></msup></mrow><annotation encoding="application/x-tex">
P_{\\mathrm{ERP}} = P_S \\cdot 10^{\\frac{g_d - a}{10\\,\\mathrm{dB}}}
</annotation></semantics></math></span></span></p>
<p>Feldstärke im Fernfeld einer Antenne</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>E</mi><mo>=</mo><mfrac><msqrt><mrow><mn>30</mn><mtext> </mtext><mi mathvariant="normal">Ω</mi><mo>⋅</mo><msub><mi>P</mi><mi>A</mi></msub><mo>⋅</mo><msub><mi>G</mi><mi>i</mi></msub></mrow></msqrt><mi>d</mi></mfrac><mo>=</mo><mfrac><msqrt><mrow><mn>30</mn><mtext> </mtext><mi mathvariant="normal">Ω</mi><mo>⋅</mo><msub><mi>P</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">I</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub></mrow></msqrt><mi>d</mi></mfrac></mrow><annotation encoding="application/x-tex">
E = \\frac{\\sqrt{30\\,\\Omega \\cdot P_A \\cdot G_i}}{d} = \\frac{\\sqrt{30\\,\\Omega \\cdot P_{\\mathrm{EIRP}}}}{d}
</annotation></semantics></math></span></span></p>
<p>Gilt für Freiraumausbreitung ab <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi><mo>&gt;</mo><mfrac><mi>λ</mi><mrow><mn>2</mn><mo>⋅</mo><mi>π</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">d &gt; \\frac{\\lambda}{2 \\cdot \\pi}</annotation></semantics></math></span></span><br><br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi>A</mi></msub></mrow><annotation encoding="application/x-tex">P_A</annotation></semantics></math></span></span>: Leistung an der Antenne</p>
<p>Gewinn von Antennen</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>G</mi><mi>i</mi></msub><mo>=</mo><msub><mi>G</mi><mi>d</mi></msub><mo>⋅</mo><mn>1,64</mn><mspace width="1em"/><mspace width="1em"/><msub><mi>g</mi><mi>i</mi></msub><mo>=</mo><msub><mi>g</mi><mi>d</mi></msub><mo>+</mo><mn>2,15</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow><mspace width="1em"/><mspace width="1em"/><mi>G</mi><mo>=</mo><msup><mn>10</mn><mfrac><mi>g</mi><mrow><mn>10</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow></mfrac></msup></mrow><annotation encoding="application/x-tex">
G_i = G_d \\cdot 1{,}64 \\quad \\quad g_i = g_d + 2{,}15\\,\\mathrm{dB} \\quad \\quad G = 10^{\\frac{g}{10\\,\\mathrm{dB}}}
</annotation></semantics></math></span></span></p>
<p>EIRP</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>p</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">I</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>=</mo><msub><mi>p</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>+</mo><mn>2,15</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">
p_{\\mathrm{EIRP}} = p_{\\mathrm{ERP}} + 2{,}15\\,\\mathrm{dB}
</annotation></semantics></math></span></span></p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>P</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">I</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>=</mo><msub><mi>P</mi><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">R</mi><mi mathvariant="normal">P</mi></mrow></msub><mo>⋅</mo><mn>1,64</mn><mo>=</mo><msub><mi>P</mi><mi>S</mi></msub><mo>⋅</mo><msup><mn>10</mn><mfrac><mrow><msub><mi>g</mi><mi>d</mi></msub><mo>−</mo><mi>a</mi><mo>+</mo><mn>2,15</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><mrow><mn>10</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow></mfrac></msup></mrow><annotation encoding="application/x-tex">
P_{\\mathrm{EIRP}} = P_{\\mathrm{ERP}} \\cdot 1{,}64 = P_S \\cdot 10^{\\frac{g_d - a + 2{,}15\\,\\mathrm{dB}}{10\\,\\mathrm{dB}}}
</annotation></semantics></math></span></span></p>
<p>Halbwellendipol</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>G</mi><mi>i</mi></msub><mo>=</mo><mn>1,64</mn><mspace width="1em"/><mspace width="1em"/><msub><mi>g</mi><mi>i</mi></msub><mo>=</mo><mn>2,15</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">
G_i = 1{,}64 \\quad \\quad g_i = 2{,}15\\,\\mathrm{dB}
</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>λ</mi><mi mathvariant="normal">/</mi><mn>4</mn></mrow><annotation encoding="application/x-tex">\\lambda/4</annotation></semantics></math></span></span>-Vertikalantenne mit Bodenreflexion</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>G</mi><mi>i</mi></msub><mo>=</mo><mn>3,28</mn><mspace width="1em"/><mspace width="1em"/><msub><mi>g</mi><mi>i</mi></msub><mo>=</mo><mn>5,15</mn><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">
G_i = 3{,}28 \\quad \\quad g_i = 5{,}15\\,\\mathrm{dB}
</annotation></semantics></math></span></span></p>
<p>Parabolspiegelantenne</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>g</mi><mi>i</mi></msub><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">[</mo><msup><mrow><mo fence="true">(</mo><mfrac><mrow><mi>π</mi><mo>⋅</mo><mi>d</mi></mrow><mi>λ</mi></mfrac><mo fence="true">)</mo></mrow><mn>2</mn></msup><mo>⋅</mo><mi>η</mi><mo fence="true">]</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">
g_i = 10 \\cdot \\log_{10} \\left[ \\left( \\frac{\\pi \\cdot d}{\\lambda} \\right)^2 \\cdot \\eta \\right] \\,\\mathrm{dB}
</annotation></semantics></math></span></span></p>
<hr>
<p data-page="18">Rauschen</p>
<p>Thermisches Rauschen<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>P</mi><mi mathvariant="normal">R</mi></msub><mo>=</mo><mi>k</mi><mo>⋅</mo><msub><mi>T</mi><mi mathvariant="normal">K</mi></msub><mo>⋅</mo><mi>B</mi></mrow><annotation encoding="application/x-tex">
P_{\\mathrm{R}} = k \\cdot T_{\\mathrm{K}} \\cdot B
</annotation></semantics></math></span></span><br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>p</mi><mi mathvariant="normal">R</mi></msub><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>B</mi><mn>1</mn></msub><msub><mi>B</mi><mn>2</mn></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">
\\Delta p_{\\mathrm{R}} = 10 \\cdot \\log_{10} \\left( \\frac{B_1}{B_2} \\right) \\, \\mathrm{dB}
</annotation></semantics></math></span></span><br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>U</mi><mi mathvariant="normal">R</mi></msub><mo>=</mo><mn>2</mn><mo>⋅</mo><msqrt><mrow><msub><mi>P</mi><mi mathvariant="normal">R</mi></msub><mo>⋅</mo><mi>R</mi></mrow></msqrt></mrow><annotation encoding="application/x-tex">
U_{\\mathrm{R}} = 2 \\cdot \\sqrt{P_{\\mathrm{R}} \\cdot R}
</annotation></semantics></math></span></span><br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi mathvariant="normal">R</mi></msub></mrow><annotation encoding="application/x-tex">P_{\\mathrm{R}}</annotation></semantics></math></span></span> : Rauschleistung<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>p</mi><mi mathvariant="normal">R</mi></msub></mrow><annotation encoding="application/x-tex">\\Delta p_{\\mathrm{R}}</annotation></semantics></math></span></span> : Pegelunterschied der Rauschleistungen in <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>B</mi><mn>1</mn></msub></mrow><annotation encoding="application/x-tex">B_1</annotation></semantics></math></span></span> und <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>B</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">B_2</annotation></semantics></math></span></span> z. B. in dB</p>
<p>Signal-Rausch-Verhältnis (SNR)<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mrow><mi mathvariant="normal">S</mi><mi mathvariant="normal">N</mi><mi mathvariant="normal">R</mi></mrow><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>P</mi><mi mathvariant="normal">S</mi></msub><msub><mi>P</mi><mi mathvariant="normal">N</mi></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow><mo>=</mo><mn>20</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>U</mi><mi mathvariant="normal">S</mi></msub><msub><mi>U</mi><mi mathvariant="normal">N</mi></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mrow><mi mathvariant="normal">d</mi><mi mathvariant="normal">B</mi></mrow></mrow><annotation encoding="application/x-tex">
\\mathrm{SNR} = 10 \\cdot \\log_{10} \\left( \\frac{P_{\\mathrm{S}}}{P_{\\mathrm{N}}} \\right) \\, \\mathrm{dB} = 20 \\cdot \\log_{10} \\left( \\frac{U_{\\mathrm{S}}}{U_{\\mathrm{N}}} \\right) \\, \\mathrm{dB}
</annotation></semantics></math></span></span></p>
<p>Shannon-Hartley-Gesetz für AWGN-Kanal<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>C</mi><mo>=</mo><mfrac><mi>B</mi><mrow><mn>1</mn><mtext> </mtext><mrow><mi mathvariant="normal">H</mi><mi mathvariant="normal">z</mi></mrow></mrow></mfrac><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mrow><mo fence="true">(</mo><mn>1</mn><mo>+</mo><mfrac><msub><mi>P</mi><mi mathvariant="normal">S</mi></msub><msub><mi>P</mi><mi mathvariant="normal">N</mi></msub></mfrac><mo fence="true">)</mo></mrow><mtext> </mtext><mfrac><mrow><mi mathvariant="normal">b</mi><mi mathvariant="normal">i</mi><mi mathvariant="normal">t</mi></mrow><mi mathvariant="normal">s</mi></mfrac></mrow><annotation encoding="application/x-tex">
C = \\frac{B}{1 \\, \\mathrm{Hz}} \\cdot \\log_2 \\left( 1 + \\frac{P_{\\mathrm{S}}}{P_{\\mathrm{N}}} \\right) \\, \\frac{\\mathrm{bit}}{\\mathrm{s}}
</annotation></semantics></math></span></span></p>
<p>Rauschzahl<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>F</mi><mo>=</mo><mfrac><msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>P</mi><mi mathvariant="normal">S</mi></msub><msub><mi>P</mi><mi mathvariant="normal">N</mi></msub></mfrac><mo fence="true">)</mo></mrow><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">i</mi><mi mathvariant="normal">n</mi><mi mathvariant="normal">g</mi><mi mathvariant="normal">a</mi><mi mathvariant="normal">n</mi><mi mathvariant="normal">g</mi></mrow></msub><msub><mrow><mo fence="true">(</mo><mfrac><msub><mi>P</mi><mi mathvariant="normal">S</mi></msub><msub><mi>P</mi><mi mathvariant="normal">N</mi></msub></mfrac><mo fence="true">)</mo></mrow><mrow><mi mathvariant="normal">A</mi><mi mathvariant="normal">u</mi><mi mathvariant="normal">s</mi><mi mathvariant="normal">g</mi><mi mathvariant="normal">a</mi><mi mathvariant="normal">n</mi><mi mathvariant="normal">g</mi></mrow></msub></mfrac></mrow><annotation encoding="application/x-tex">
F = \\frac{\\left( \\frac{P_{\\mathrm{S}}}{P_{\\mathrm{N}}} \\right)_{\\mathrm{Eingang}}}{\\left( \\frac{P_{\\mathrm{S}}}{P_{\\mathrm{N}}} \\right)_{\\mathrm{Ausgang}}}
</annotation></semantics></math></span></span><br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>a</mi><mi mathvariant="normal">F</mi></msub><mo>=</mo><mn>10</mn><mo>⋅</mo><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mo stretchy="false">(</mo><mi>F</mi><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">
a_{\\mathrm{F}} = 10 \\cdot \\log_{10} (F)
</annotation></semantics></math></span></span><br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>a</mi><mi mathvariant="normal">F</mi></msub><mo>=</mo><msub><mrow><mi mathvariant="normal">S</mi><mi mathvariant="normal">N</mi><mi mathvariant="normal">R</mi></mrow><mrow><mi mathvariant="normal">E</mi><mi mathvariant="normal">i</mi><mi mathvariant="normal">n</mi><mi mathvariant="normal">g</mi><mi mathvariant="normal">a</mi><mi mathvariant="normal">n</mi><mi mathvariant="normal">g</mi></mrow></msub><mo>−</mo><msub><mrow><mi mathvariant="normal">S</mi><mi mathvariant="normal">N</mi><mi mathvariant="normal">R</mi></mrow><mrow><mi mathvariant="normal">A</mi><mi mathvariant="normal">u</mi><mi mathvariant="normal">s</mi><mi mathvariant="normal">g</mi><mi mathvariant="normal">a</mi><mi mathvariant="normal">n</mi><mi mathvariant="normal">g</mi></mrow></msub></mrow><annotation encoding="application/x-tex">
a_{\\mathrm{F}} = \\mathrm{SNR}_{\\mathrm{Eingang}} - \\mathrm{SNR}_{\\mathrm{Ausgang}}
</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi mathvariant="normal">S</mi></msub></mrow><annotation encoding="application/x-tex">P_{\\mathrm{S}}</annotation></semantics></math></span></span> : Signalleistung<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mi mathvariant="normal">N</mi></msub></mrow><annotation encoding="application/x-tex">U_{\\mathrm{N}}</annotation></semantics></math></span></span> : Rauschspannung<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi mathvariant="normal">N</mi></msub></mrow><annotation encoding="application/x-tex">P_{\\mathrm{N}}</annotation></semantics></math></span></span> : Rauschleistung<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mi mathvariant="normal">S</mi></msub></mrow><annotation encoding="application/x-tex">U_{\\mathrm{S}}</annotation></semantics></math></span></span> : Signalspannung<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>C</mi></mrow><annotation encoding="application/x-tex">C</annotation></semantics></math></span></span> : Maximale Datenübertragungsrate<br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>B</mi></mrow><annotation encoding="application/x-tex">B</annotation></semantics></math></span></span> : Bandbreite in Hz</p>
<p>Logarithmus zur Basis 2<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>2</mn></msub><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo><mo>=</mo><mfrac><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mo stretchy="false">(</mo><mi>x</mi><mo stretchy="false">)</mo></mrow><mrow><msub><mrow><mi>log</mi><mo>⁡</mo></mrow><mn>10</mn></msub><mo stretchy="false">(</mo><mn>2</mn><mo stretchy="false">)</mo></mrow></mfrac></mrow><annotation encoding="application/x-tex">
\\log_2(x) = \\frac{\\log_{10}(x)}{\\log_{10}(2)}
</annotation></semantics></math></span></span></p>
<p>Amplitudenmodulation</p>
<p>Modulationsgrad<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>m</mi><mo>=</mo><mfrac><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></msub><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mi mathvariant="normal">T</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">
m = \\frac{\\hat{U}_{\\mathrm{mod}}}{\\hat{U}_{\\mathrm{T}}}
</annotation></semantics></math></span></span></p>
<p>Bandbreite<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>B</mi><mo>=</mo><mn>2</mn><mo>⋅</mo><msub><mi>f</mi><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi><mtext>\xA0</mtext><mi mathvariant="normal">m</mi><mi mathvariant="normal">a</mi><mi mathvariant="normal">x</mi></mrow></msub></mrow><annotation encoding="application/x-tex">
B = 2 \\cdot f_{\\mathrm{mod\\ max}}
</annotation></semantics></math></span></span></p>
<p><strong>Diagram / Chart:</strong> Amplitudenmodulation. The diagram shows a modulated signal with carrier amplitude <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mi mathvariant="normal">T</mi></msub></mrow><annotation encoding="application/x-tex">\\hat{U}_{\\mathrm{T}}</annotation></semantics></math></span></span> and modulation amplitude <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></msub></mrow><annotation encoding="application/x-tex">\\hat{U}_{\\mathrm{mod}}</annotation></semantics></math></span></span>.</p>
<p>Frequenzmodulation</p>
<p>Modulationsindex<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>m</mi><mo>=</mo><mfrac><mrow><mi mathvariant="normal">Δ</mi><msub><mi>f</mi><mi mathvariant="normal">T</mi></msub></mrow><msub><mi>f</mi><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi></mrow></msub></mfrac></mrow><annotation encoding="application/x-tex">
m = \\frac{\\Delta f_{\\mathrm{T}}}{f_{\\mathrm{mod}}}
</annotation></semantics></math></span></span><br>
<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>f</mi><mi mathvariant="normal">T</mi></msub></mrow><annotation encoding="application/x-tex">\\Delta f_{\\mathrm{T}}</annotation></semantics></math></span></span> : Frequenzhub</p>
<p>Carson-Bandbreite<br>
<span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>B</mi><mo>≈</mo><mn>2</mn><mo>⋅</mo><mo stretchy="false">(</mo><mi mathvariant="normal">Δ</mi><msub><mi>f</mi><mi mathvariant="normal">T</mi></msub><mo>+</mo><msub><mi>f</mi><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">o</mi><mi mathvariant="normal">d</mi><mtext>\xA0</mtext><mi mathvariant="normal">m</mi><mi mathvariant="normal">a</mi><mi mathvariant="normal">x</mi></mrow></msub><mo stretchy="false">)</mo></mrow><annotation encoding="application/x-tex">
B \\approx 2 \\cdot (\\Delta f_{\\mathrm{T}} + f_{\\mathrm{mod\\ max}})
</annotation></semantics></math></span></span><br>
Ungefähre FM-Bandbreite <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>B</mi></mrow><annotation encoding="application/x-tex">B</annotation></semantics></math></span></span> enthält etwa 99 % der Gesamtleistung des Signals</p>
<hr>
<p data-page="19">Wellenlänge und Frequenz</p>
<p>Lichtgeschwindigkeit</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>c</mi><mo>=</mo><mi>f</mi><mo>⋅</mo><mi>λ</mi><mspace width="1em"/><mi>f</mi><mo>=</mo><mfrac><mi>c</mi><mi>λ</mi></mfrac><mspace width="1em"/><mi>λ</mi><mo>=</mo><mfrac><mi>c</mi><mi>f</mi></mfrac></mrow><annotation encoding="application/x-tex">c = f \\cdot \\lambda \\quad f = \\frac{c}{\\lambda} \\quad \\lambda = \\frac{c}{f}</annotation></semantics></math></span></span></p>
<p>Im Freiraum gilt</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>c</mi><mo>=</mo><msub><mi>c</mi><mn>0</mn></msub><mo>≈</mo><mn>3</mn><mo>⋅</mo><msup><mn>10</mn><mn>8</mn></msup><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac><mo>≈</mo><mn>300</mn><mtext> </mtext><mn>000</mn><mtext> </mtext><mn>000</mn><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac></mrow><annotation encoding="application/x-tex">c = c_0 \\approx 3 \\cdot 10^8 \\frac{\\text{m}}{\\text{s}} \\approx 300\\,000\\,000 \\frac{\\text{m}}{\\text{s}}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>f</mi><mo stretchy="false">[</mo><mtext>MHz</mtext><mo stretchy="false">]</mo><mo>≈</mo><mfrac><mn>300</mn><mrow><mi>λ</mi><mo stretchy="false">[</mo><mtext>m</mtext><mo stretchy="false">]</mo></mrow></mfrac><mspace width="1em"/><mi>λ</mi><mo stretchy="false">[</mo><mtext>m</mtext><mo stretchy="false">]</mo><mo>≈</mo><mfrac><mn>300</mn><mrow><mi>f</mi><mo stretchy="false">[</mo><mtext>MHz</mtext><mo stretchy="false">]</mo></mrow></mfrac></mrow><annotation encoding="application/x-tex">f[\\text{MHz}] \\approx \\frac{300}{\\lambda[\\text{m}]} \\quad \\lambda[\\text{m}] \\approx \\frac{300}{f[\\text{MHz}]}</annotation></semantics></math></span></span></p>
<p>Verkürzungsfaktor von HF-Leitungen</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>k</mi><mi>v</mi></msub><mo>=</mo><mfrac><msub><mi>l</mi><mi>G</mi></msub><msub><mi>l</mi><mi>E</mi></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msqrt><msub><mi>ε</mi><mi>r</mi></msub></msqrt></mfrac><mo>=</mo><mfrac><mi>c</mi><msub><mi>c</mi><mn>0</mn></msub></mfrac></mrow><annotation encoding="application/x-tex">k_v = \\frac{l_G}{l_E} = \\frac{1}{\\sqrt{\\varepsilon_r}} = \\frac{c}{c_0}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>l</mi><mi>G</mi></msub></mrow><annotation encoding="application/x-tex">l_G</annotation></semantics></math></span></span> : mechanische Länge</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>l</mi><mi>E</mi></msub></mrow><annotation encoding="application/x-tex">l_E</annotation></semantics></math></span></span> : elektrische Länge</p>
<p>Reflexion</p>
<p>Stehwellenverhältnis (SWR, SWV, VSWR)</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>s</mi><mo>=</mo><mfrac><msub><mi>U</mi><mtext>max</mtext></msub><msub><mi>U</mi><mtext>min</mtext></msub></mfrac><mo>=</mo><mfrac><mrow><msub><mi>U</mi><mi>v</mi></msub><mo>+</mo><msub><mi>U</mi><mi>r</mi></msub></mrow><mrow><msub><mi>U</mi><mi>v</mi></msub><mo>−</mo><msub><mi>U</mi><mi>r</mi></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><msqrt><msub><mi>P</mi><mi>v</mi></msub></msqrt><mo>+</mo><msqrt><msub><mi>P</mi><mi>r</mi></msub></msqrt></mrow><mrow><msqrt><msub><mi>P</mi><mi>v</mi></msub></msqrt><mo>−</mo><msqrt><msub><mi>P</mi><mi>r</mi></msub></msqrt></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><mi mathvariant="normal">∣</mi><mi>r</mi><mi mathvariant="normal">∣</mi></mrow><mrow><mn>1</mn><mo>−</mo><mi mathvariant="normal">∣</mi><mi>r</mi><mi mathvariant="normal">∣</mi></mrow></mfrac></mrow><annotation encoding="application/x-tex">s = \\frac{U_{\\text{max}}}{U_{\\text{min}}} = \\frac{U_v + U_r}{U_v - U_r} = \\frac{\\sqrt{P_v} + \\sqrt{P_r}}{\\sqrt{P_v} - \\sqrt{P_r}} = \\frac{1 + |r|}{1 - |r|}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>s</mi><mo>=</mo><mfrac><msub><mi>R</mi><mn>2</mn></msub><mi>Z</mi></mfrac></mrow><annotation encoding="application/x-tex">s = \\frac{R_2}{Z}</annotation></semantics></math></span></span> wenn <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>2</mn></msub><mo>&gt;</mo><mi>Z</mi></mrow><annotation encoding="application/x-tex">R_2 &gt; Z</annotation></semantics></math></span></span> und <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>s</mi><mo>=</mo><mfrac><mi>Z</mi><msub><mi>R</mi><mn>2</mn></msub></mfrac></mrow><annotation encoding="application/x-tex">s = \\frac{Z}{R_2}</annotation></semantics></math></span></span> wenn <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>2</mn></msub><mo>&lt;</mo><mi>Z</mi></mrow><annotation encoding="application/x-tex">R_2 &lt; Z</annotation></semantics></math></span></span></p>
<p>Reflexionsfaktor</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">∣</mi><mi>r</mi><mi mathvariant="normal">∣</mi><mo>=</mo><mfrac><mrow><mi>s</mi><mo>−</mo><mn>1</mn></mrow><mrow><mi>s</mi><mo>+</mo><mn>1</mn></mrow></mfrac><mo>=</mo><mrow><mo fence="true">∣</mo><mfrac><mrow><msub><mi>R</mi><mn>2</mn></msub><mo>−</mo><mi>Z</mi></mrow><mrow><msub><mi>R</mi><mn>2</mn></msub><mo>+</mo><mi>Z</mi></mrow></mfrac><mo fence="true">∣</mo></mrow><mo>=</mo><mfrac><mrow><mi mathvariant="normal">∣</mi><msub><mi>U</mi><mi>r</mi></msub><mi mathvariant="normal">∣</mi></mrow><mrow><mi mathvariant="normal">∣</mi><msub><mi>U</mi><mi>v</mi></msub><mi mathvariant="normal">∣</mi></mrow></mfrac><mo>=</mo><msqrt><mfrac><msub><mi>P</mi><mi>r</mi></msub><msub><mi>P</mi><mi>v</mi></msub></mfrac></msqrt></mrow><annotation encoding="application/x-tex">|r| = \\frac{s - 1}{s + 1} = \\left| \\frac{R_2 - Z}{R_2 + Z} \\right| = \\frac{|U_r|}{|U_v|} = \\sqrt{\\frac{P_r}{P_v}}</annotation></semantics></math></span></span></p>
<p>Rücklaufende Leistung</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi>r</mi></msub><mo>=</mo><msub><mi>P</mi><mi>v</mi></msub><mo>⋅</mo><mi mathvariant="normal">∣</mi><mi>r</mi><msup><mi mathvariant="normal">∣</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">P_r = P_v \\cdot |r|^2</annotation></semantics></math></span></span></p>
<p>An <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">R_2</annotation></semantics></math></span></span> abgegebene Leistung</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>ab</mtext></msub><mo>=</mo><msub><mi>P</mi><mi>v</mi></msub><mo>⋅</mo><mrow><mo fence="true">(</mo><mn>1</mn><mo>−</mo><mi mathvariant="normal">∣</mi><mi>r</mi><msup><mi mathvariant="normal">∣</mi><mn>2</mn></msup><mo fence="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">P_{\\text{ab}} = P_v \\cdot \\left(1 - |r|^2\\right)</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mi>v</mi></msub></mrow><annotation encoding="application/x-tex">U_v</annotation></semantics></math></span></span> : Spannung der hinlaufenden Welle</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mi>r</mi></msub></mrow><annotation encoding="application/x-tex">U_r</annotation></semantics></math></span></span> : Spannung der rücklaufenden Welle</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi></mrow><annotation encoding="application/x-tex">Z</annotation></semantics></math></span></span> : Wellenwiderstand der HF-Leitung</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">R_2</annotation></semantics></math></span></span> : reeller Abschlusswiderstand der HF-Leitung</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi>v</mi></msub></mrow><annotation encoding="application/x-tex">P_v</annotation></semantics></math></span></span> : vorlaufende Leistung</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi>r</mi></msub></mrow><annotation encoding="application/x-tex">P_r</annotation></semantics></math></span></span> : rücklaufende (reflektierte) Leistung</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>ab</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{ab}}</annotation></semantics></math></span></span> : Leistung an <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">R_2</annotation></semantics></math></span></span></p>
<p>Wellenwiderstand</p>
<p>HF-Leitungen</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><msqrt><mfrac><msup><mi>L</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup><msup><mi>C</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup></mfrac></msqrt></mrow><annotation encoding="application/x-tex">Z = \\sqrt{\\frac{L&#x27;}{C&#x27;}}</annotation></semantics></math></span></span></p>
<p>Koaxiale Leitungen</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><mfrac><mrow><mn>60</mn><mtext> </mtext><mi mathvariant="normal">Ω</mi></mrow><msqrt><msub><mi>ε</mi><mi>r</mi></msub></msqrt></mfrac><mo>⋅</mo><mi>ln</mi><mo>⁡</mo><mrow><mo fence="true">(</mo><mfrac><mi>D</mi><mi>d</mi></mfrac><mo fence="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">Z = \\frac{60\\,\\Omega}{\\sqrt{\\varepsilon_r}} \\cdot \\ln\\left(\\frac{D}{d}\\right)</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>D</mi></mrow><annotation encoding="application/x-tex">D</annotation></semantics></math></span></span> : Innendurchmesser Außenleiter</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi></mrow><annotation encoding="application/x-tex">d</annotation></semantics></math></span></span> : Durchmesser des Innenleiters</p>
<p>Symmetrische Zweidrahtleitungen (<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>a</mi><mi mathvariant="normal">/</mi><mi>d</mi><mo>&gt;</mo><mn>2</mn><mo separator="true">,</mo><mn>5</mn></mrow><annotation encoding="application/x-tex">a/d &gt; 2,5</annotation></semantics></math></span></span>)</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><mfrac><mrow><mn>120</mn><mtext> </mtext><mi mathvariant="normal">Ω</mi></mrow><msqrt><msub><mi>ε</mi><mi>r</mi></msub></msqrt></mfrac><mo>⋅</mo><mi>ln</mi><mo>⁡</mo><mrow><mo fence="true">(</mo><mfrac><mrow><mn>2</mn><mo>⋅</mo><mi>a</mi></mrow><mi>d</mi></mfrac><mo fence="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">Z = \\frac{120\\,\\Omega}{\\sqrt{\\varepsilon_r}} \\cdot \\ln\\left(\\frac{2 \\cdot a}{d}\\right)</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>a</mi></mrow><annotation encoding="application/x-tex">a</annotation></semantics></math></span></span> : Mittenabstand der Leiter</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi></mrow><annotation encoding="application/x-tex">d</annotation></semantics></math></span></span> : Durchmesser der Leiter</p>
<p>Viertelwellentransformator</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><msqrt><mrow><msub><mi>Z</mi><mi>E</mi></msub><mo>⋅</mo><msub><mi>Z</mi><mi>A</mi></msub></mrow></msqrt></mrow><annotation encoding="application/x-tex">Z = \\sqrt{Z_E \\cdot Z_A}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi></mrow><annotation encoding="application/x-tex">Z</annotation></semantics></math></span></span> : erforderlicher Wellenwiderstand einer <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>λ</mi><mi mathvariant="normal">/</mi><mn>4</mn></mrow><annotation encoding="application/x-tex">\\lambda/4</annotation></semantics></math></span></span>-Transformationsleitung</p>
<hr>
<p data-page="20">Weitere Formeln</p>
<p>Höchste brauchbare Frequenz</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mtext>MUF</mtext><mo>≈</mo><mfrac><msub><mi>f</mi><mi>c</mi></msub><mrow><mi>sin</mi><mo>⁡</mo><mo stretchy="false">(</mo><mi>α</mi><mo stretchy="false">)</mo></mrow></mfrac><mspace width="1em"/><msub><mi>f</mi><mtext>opt</mtext></msub><mo>=</mo><mtext>MUF</mtext><mo>⋅</mo><mn>0</mn><mo separator="true">,</mo><mn>85</mn></mrow><annotation encoding="application/x-tex">
\\text{MUF} \\approx \\frac{f_c}{\\sin(\\alpha)} \\quad f_{\\text{opt}} = \\text{MUF} \\cdot 0,85
</annotation></semantics></math></span></span></p>
<p>Empfindlichkeit von Messsystemen</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>E</mi><mtext>MESS</mtext></msub><mo>=</mo><mfrac><msub><mi>R</mi><mi>i</mi></msub><msub><mi>U</mi><mi>i</mi></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>I</mi><mi>i</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">
E_{\\text{MESS}} = \\frac{R_i}{U_i} = \\frac{1}{I_i}
</annotation></semantics></math></span></span></p>
<p>Relativer maximaler Fehler</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>F</mi><mi>W</mi></msub><mo>=</mo><mo>±</mo><mfrac><mi>G</mi><mn>100</mn></mfrac><mo>⋅</mo><mfrac><msub><mi>W</mi><mi>E</mi></msub><msub><mi>W</mi><mi>M</mi></msub></mfrac></mrow><annotation encoding="application/x-tex">
F_W = \\pm \\frac{G}{100} \\cdot \\frac{W_E}{W_M}
</annotation></semantics></math></span></span></p>
<p>Abtasttheorem</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mtext>abtast</mtext></msub><mo>&gt;</mo><mn>2</mn><mo>⋅</mo><msub><mi>f</mi><mtext>max</mtext></msub></mrow><annotation encoding="application/x-tex">
f_{\\text{abtast}} &gt; 2 \\cdot f_{\\text{max}}
</annotation></semantics></math></span></span></p>
<p>für Nicht-Basisband-Signale</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><msub><mi>f</mi><mtext>abtast</mtext></msub><mo>&gt;</mo><mn>2</mn><mo>⋅</mo><mo stretchy="false">(</mo><msub><mi>f</mi><mtext>max</mtext></msub><mo>−</mo><msub><mi>f</mi><mtext>min</mtext></msub><mo stretchy="false">)</mo><mtext>\xA0wenn\xA0</mtext><msub><mi>f</mi><mtext>abtast</mtext></msub><mo>&lt;</mo><msub><mi>f</mi><mtext>min</mtext></msub><mtext>\xA0oder\xA0</mtext><msub><mi>f</mi><mtext>abtast</mtext></msub><mo>&gt;</mo><msub><mi>f</mi><mtext>max</mtext></msub></mrow><annotation encoding="application/x-tex">
f_{\\text{abtast}} &gt; 2 \\cdot (f_{\\text{max}} - f_{\\text{min}}) \\text{ wenn } f_{\\text{abtast}} &lt; f_{\\text{min}} \\text{ oder } f_{\\text{abtast}} &gt; f_{\\text{max}}
</annotation></semantics></math></span></span></p>
<p>Datenübertragungs-/Symbolrate</p>
<p><span class="math display"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML" display="block"><semantics><mrow><mi>C</mi><mo>=</mo><msub><mi>R</mi><mi>S</mi></msub><mo>⋅</mo><mi>n</mi></mrow><annotation encoding="application/x-tex">
C = R_S \\cdot n
</annotation></semantics></math></span></span></p>
<hr>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>opt</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{opt}}</annotation></semantics></math></span></span> : Optimale Arbeitsfrequenz</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>E</mi><mtext>MESS</mtext></msub></mrow><annotation encoding="application/x-tex">E_{\\text{MESS}}</annotation></semantics></math></span></span> : Empfindlichkeit in <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mfrac><mi mathvariant="normal">Ω</mi><mi>V</mi></mfrac></mrow><annotation encoding="application/x-tex">\\frac{\\Omega}{V}</annotation></semantics></math></span></span></p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mi>i</mi></msub></mrow><annotation encoding="application/x-tex">U_i</annotation></semantics></math></span></span> : Spannung am System bei Vollausschlag</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mi>i</mi></msub></mrow><annotation encoding="application/x-tex">I_i</annotation></semantics></math></span></span> : Strom durch das System bei Vollausschlag</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>F</mi><mi>W</mi></msub></mrow><annotation encoding="application/x-tex">F_W</annotation></semantics></math></span></span> : relativer maximaler Fehler (in %)</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>G</mi></mrow><annotation encoding="application/x-tex">G</annotation></semantics></math></span></span> : Genauigkeitsklasse des Messinstruments</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>W</mi><mi>E</mi></msub></mrow><annotation encoding="application/x-tex">W_E</annotation></semantics></math></span></span> : Endwert des Messbereichs</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>W</mi><mi>M</mi></msub></mrow><annotation encoding="application/x-tex">W_M</annotation></semantics></math></span></span> : abgelesener Wert (Ist-Wert)</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>abtast</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{abtast}}</annotation></semantics></math></span></span> : Abtastrate</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>min</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{min}}</annotation></semantics></math></span></span> : Minimale Frequenz</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>max</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{max}}</annotation></semantics></math></span></span> : Maximale Frequenz</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>C</mi></mrow><annotation encoding="application/x-tex">C</annotation></semantics></math></span></span> : Datenübertragungsrate in Bit/s</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mi>S</mi></msub></mrow><annotation encoding="application/x-tex">R_S</annotation></semantics></math></span></span> : Symbolrate in Baud</p>
<p><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi></mrow><annotation encoding="application/x-tex">n</annotation></semantics></math></span></span> : Symbolgröße in Bit/Symbol</p>
<hr>
<p data-page="21">Formelzeichen, Konstanten und Tabellen</p>
<p>Sofern bei der jeweiligen Formel nicht anders angegeben, gilt:</p>
<table>

<thead>
<tr class="header">
<th>Symbol</th>
<th>Bedeutung</th>
<th>Symbol</th>
<th>Bedeutung</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi></mrow><annotation encoding="application/x-tex">A</annotation></semantics></math></span></span></td>
<td>Querschnitt, Fläche</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>g</mi></mrow><annotation encoding="application/x-tex">g</annotation></semantics></math></span></span></td>
<td>Verstärkungsmaß/Gewinn (z. B. in dB)</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>A</mi><mtext>Dr</mtext></msub></mrow><annotation encoding="application/x-tex">A_{\\text{Dr}}</annotation></semantics></math></span></span></td>
<td>Drahtquerschnitt</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>g</mi><mtext>d</mtext></msub></mrow><annotation encoding="application/x-tex">g_{\\text{d}}</annotation></semantics></math></span></span></td>
<td>Gewinn bezogen auf den Halbwellendipol (z. B. in dB)</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>A</mi><mtext>Fe</mtext></msub></mrow><annotation encoding="application/x-tex">A_{\\text{Fe}}</annotation></semantics></math></span></span></td>
<td>Eisenkernquerschnitt</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>g</mi><mtext>i</mtext></msub></mrow><annotation encoding="application/x-tex">g_{\\text{i}}</annotation></semantics></math></span></span></td>
<td>Gewinn bezogen auf den isotropen Strahler (z. B. in dB)</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>A</mi><mtext>L</mtext></msub></mrow><annotation encoding="application/x-tex">A_{\\text{L}}</annotation></semantics></math></span></span></td>
<td>Induktivitätskonstante (z. B. in nH)</td>
<td>GPSDO</td>
<td>GPS Disciplined Oscillator (GPS-synchronisierter Oszillator)</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>A</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">A_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Querschnittsfläche der Spule</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>H</mi></mrow><annotation encoding="application/x-tex">H</annotation></semantics></math></span></span></td>
<td>magnetische Feldstärke</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>a</mi></mrow><annotation encoding="application/x-tex">a</annotation></semantics></math></span></span></td>
<td>Dämpfungsmaß (z. B. in dB)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>I</mi></mrow><annotation encoding="application/x-tex">I</annotation></semantics></math></span></span></td>
<td>Stromstärke</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>a</mi><mtext>F</mtext></msub></mrow><annotation encoding="application/x-tex">a_{\\text{F}}</annotation></semantics></math></span></span></td>
<td>Rauschzahl gemessen mit Eingangsabschluss bei 290 K (z. B. in dB)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>B</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{B}}</annotation></semantics></math></span></span></td>
<td>Basisgleichstrom</td>
</tr>
<tr class="even">
<td>AWGN</td>
<td>Additive White Gaussian Noise (Additives weißes gaußsches Rauschen)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>C</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{C}}</annotation></semantics></math></span></span></td>
<td>Kollektorgleichstrom</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>B</mi><mo separator="true">,</mo><msub><mi>B</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>B</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">B, B_1, B_2</annotation></semantics></math></span></span></td>
<td>Bandbreiten</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>E</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{E}}</annotation></semantics></math></span></span></td>
<td>Emittergleichstrom</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>B</mi><mtext>m</mtext></msub></mrow><annotation encoding="application/x-tex">B_{\\text{m}}</annotation></semantics></math></span></span></td>
<td>magnetische Flussdichte</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>G</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{G}}</annotation></semantics></math></span></span></td>
<td>Gesamtstrom</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>C</mi></mrow><annotation encoding="application/x-tex">C</annotation></semantics></math></span></span></td>
<td>Kapazität</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>P</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{P}}</annotation></semantics></math></span></span></td>
<td>Primärstromstärke</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>C</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup></mrow><annotation encoding="application/x-tex">C&#x27;</annotation></semantics></math></span></span></td>
<td>Kapazitätsbelag (Kapazität pro Meter)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">I_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Sekundärstromstärke</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>C</mi><mtext>G</mtext></msub></mrow><annotation encoding="application/x-tex">C_{\\text{G}}</annotation></semantics></math></span></span></td>
<td>Gesamtkapazität</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>I</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>I</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">I_1, I_2</annotation></semantics></math></span></span></td>
<td>Teilströme</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>C</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>C</mi><mn>2</mn></msub><mo separator="true">,</mo><msub><mi>C</mi><mn>3</mn></msub><mo separator="true">,</mo><msub><mi>C</mi><mi>n</mi></msub></mrow><annotation encoding="application/x-tex">C_1, C_2, C_3, C_n</annotation></semantics></math></span></span></td>
<td>Teilkapazitäten</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi></mrow><annotation encoding="application/x-tex">k</annotation></semantics></math></span></span></td>
<td>Boltzmann-Konstante, <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi><mo>=</mo><mn>1,38</mn><mo>⋅</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>23</mn></mrow></msup><mtext> </mtext><mfrac><mtext>Ws</mtext><mtext>K</mtext></mfrac></mrow><annotation encoding="application/x-tex">k = 1{,}38 \\cdot 10^{-23}\\,\\frac{\\text{Ws}}{\\text{K}}</annotation></semantics></math></span></span></td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>c</mi></mrow><annotation encoding="application/x-tex">c</annotation></semantics></math></span></span></td>
<td>Phasengeschwindigkeit</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>k</mi><mtext>v</mtext></msub></mrow><annotation encoding="application/x-tex">k_{\\text{v}}</annotation></semantics></math></span></span></td>
<td>Verkürzungsfaktor</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">c_0</annotation></semantics></math></span></span></td>
<td>Vakuumlichtgeschwindigkeit, <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>c</mi><mn>0</mn></msub><mo>=</mo><mn>3</mn><mo>⋅</mo><msup><mn>10</mn><mn>8</mn></msup><mtext> </mtext><mfrac><mtext>m</mtext><mtext>s</mtext></mfrac></mrow><annotation encoding="application/x-tex">c_0 = 3 \\cdot 10^8\\,\\frac{\\text{m}}{\\text{s}}</annotation></semantics></math></span></span></td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi></mrow><annotation encoding="application/x-tex">L</annotation></semantics></math></span></span></td>
<td>Induktivität</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi></mrow><annotation encoding="application/x-tex">d</annotation></semantics></math></span></span></td>
<td>Abstand, Entfernung</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>L</mi><mo mathvariant="normal" lspace="0em" rspace="0em">′</mo></msup></mrow><annotation encoding="application/x-tex">L&#x27;</annotation></semantics></math></span></span></td>
<td>Induktivitätsbelag (Induktivität pro Meter)</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>E</mi></mrow><annotation encoding="application/x-tex">E</annotation></semantics></math></span></span></td>
<td>elektrische Feldstärke</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>L</mi><mtext>G</mtext></msub></mrow><annotation encoding="application/x-tex">L_{\\text{G}}</annotation></semantics></math></span></span></td>
<td>Gesamtinduktivität</td>
</tr>
<tr class="odd">
<td>EIRP</td>
<td>äquivalente isotrope Strahlungsleistung</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>L</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>L</mi><mn>2</mn></msub><mo separator="true">,</mo><msub><mi>L</mi><mn>3</mn></msub><mo separator="true">,</mo><msub><mi>L</mi><mi>n</mi></msub></mrow><annotation encoding="application/x-tex">L_1, L_2, L_3, L_n</annotation></semantics></math></span></span></td>
<td>Teilinduktivitäten</td>
</tr>
<tr class="even">
<td>ERP</td>
<td>äquivalente (effektive) Strahlungsleistung</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>l</mi></mrow><annotation encoding="application/x-tex">l</annotation></semantics></math></span></span></td>
<td>Länge</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>e</mtext></mrow><annotation encoding="application/x-tex">\\text{e}</annotation></semantics></math></span></span></td>
<td>Eulersche Zahl, <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtext>e</mtext><mo>=</mo><mn>2,718</mn><mo>…</mo></mrow><annotation encoding="application/x-tex">\\text{e} = 2{,}718\\ldots</annotation></semantics></math></span></span></td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>l</mi><mtext>m</mtext></msub></mrow><annotation encoding="application/x-tex">l_{\\text{m}}</annotation></semantics></math></span></span></td>
<td>mittlere Feldlinienlänge</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>F</mi></mrow><annotation encoding="application/x-tex">F</annotation></semantics></math></span></span></td>
<td>Rauschzahl (Eingangsabschluss bei 290 K)</td>
<td>MUF</td>
<td>Höchste brauchbare Frequenz bei der Ausbreitung elektromagnetischer Wellen infolge ionosphärischer Brechung</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>f</mi></mrow><annotation encoding="application/x-tex">f</annotation></semantics></math></span></span></td>
<td>Frequenz</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>m</mi></mrow><annotation encoding="application/x-tex">m</annotation></semantics></math></span></span></td>
<td>Modulationsindex</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>c</mtext></msub><mo separator="true">,</mo><msub><mi>f</mi><mtext>k</mtext></msub><mo separator="true">,</mo><msub><mi>f</mi><mtext>krit</mtext></msub><mo separator="true">,</mo><msub><mi>f</mi><mtext>oF2</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{c}}, f_{\\text{k}}, f_{\\text{krit}}, f_{\\text{oF2}}</annotation></semantics></math></span></span></td>
<td>Höchste Frequenz, bei der senkrecht in die Ionosphäre eintretende Strahlung von der gegebenen Region noch gebrochen wird</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>N</mi></mrow><annotation encoding="application/x-tex">N</annotation></semantics></math></span></span></td>
<td>Windungszahl</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>E</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{E}}</annotation></semantics></math></span></span></td>
<td>eingestellte Empfangsfrequenz</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>N</mi><mtext>P</mtext></msub></mrow><annotation encoding="application/x-tex">N_{\\text{P}}</annotation></semantics></math></span></span></td>
<td>Primärwindungszahl</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>g</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{g}}</annotation></semantics></math></span></span></td>
<td>Grenzfrequenz</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>N</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">N_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Sekundärwindungszahl</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>mod</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{mod}}</annotation></semantics></math></span></span></td>
<td>Modulationsfrequenz</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>N</mi><mtext>V</mtext></msub></mrow><annotation encoding="application/x-tex">N_{\\text{V}}</annotation></semantics></math></span></span></td>
<td>Windungszahl pro Volt</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>mod\xA0max</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{mod max}}</annotation></semantics></math></span></span></td>
<td>höchste Modulationsfrequenz</td>
<td>OCXO</td>
<td>Oven-Controlled Crystal Oscillator (Quarzoszillator mit Quarzofen)</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>opt</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{opt}}</annotation></semantics></math></span></span></td>
<td>optimale Frequenz</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>P</mi></mrow><annotation encoding="application/x-tex">P</annotation></semantics></math></span></span></td>
<td>Leistung</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>OSZ</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{OSZ}}</annotation></semantics></math></span></span></td>
<td>Oszillatorfrequenz</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>R</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{R}}</annotation></semantics></math></span></span></td>
<td>Rauschleistung</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Spiegelfrequenz</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Senderleistung</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mtext>ZF</mtext></msub></mrow><annotation encoding="application/x-tex">f_{\\text{ZF}}</annotation></semantics></math></span></span></td>
<td>Zwischenfrequenz</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>ERP</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{ERP}}</annotation></semantics></math></span></span></td>
<td>ERP Strahlungsleistung</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">f_0</annotation></semantics></math></span></span></td>
<td>Resonanzfrequenz</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>EIRP</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{EIRP}}</annotation></semantics></math></span></span></td>
<td>EIRP Strahlungsleistung</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>G</mi></mrow><annotation encoding="application/x-tex">G</annotation></semantics></math></span></span></td>
<td>Gewinnfaktor</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>V</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{V}}</annotation></semantics></math></span></span></td>
<td>Verlustleistung</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>G</mi><mtext>d</mtext></msub></mrow><annotation encoding="application/x-tex">G_{\\text{d}}</annotation></semantics></math></span></span></td>
<td>Gewinnfaktor bezogen auf den Halbwellendipol</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>ab</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{ab}}</annotation></semantics></math></span></span></td>
<td>abgegebene Leistung</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>G</mi><mtext>i</mtext></msub></mrow><annotation encoding="application/x-tex">G_{\\text{i}}</annotation></semantics></math></span></span></td>
<td>Gewinnfaktor bezogen auf den isotropen Strahler</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mtext>zu</mtext></msub></mrow><annotation encoding="application/x-tex">P_{\\text{zu}}</annotation></semantics></math></span></span></td>
<td>zugeführte Leistung</td>
</tr>
</tbody>
</table>
<hr>
<table data-page="22">

<thead>
<tr class="header">
<th>Symbol</th>
<th>Bedeutung</th>
<th>Symbol</th>
<th>Bedeutung</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>p</mi></mrow><annotation encoding="application/x-tex">p</annotation></semantics></math></span></span></td>
<td>Pegel der Leistung (z. B. in dBm oder dBW)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>v</mi><mtext>I</mtext></msub></mrow><annotation encoding="application/x-tex">v_{\\text{I}}</annotation></semantics></math></span></span></td>
<td>Wechselstromverstärkung</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>p</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">p_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Pegel der Senderleistung (z. B. in dBm)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>v</mi><mtext>U</mtext></msub></mrow><annotation encoding="application/x-tex">v_{\\text{U}}</annotation></semantics></math></span></span></td>
<td>Wechselspannungsverstärkung</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>p</mi><mtext>ERP</mtext></msub></mrow><annotation encoding="application/x-tex">p_{\\text{ERP}}</annotation></semantics></math></span></span></td>
<td>Pegel der ERP Strahlungsleistung (z. B. in dBm)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>v</mi><mtext>P</mtext></msub></mrow><annotation encoding="application/x-tex">v_{\\text{P}}</annotation></semantics></math></span></span></td>
<td>Leistungsverstärkung für Wechselstrom</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>p</mi><mtext>EIRP</mtext></msub></mrow><annotation encoding="application/x-tex">p_{\\text{EIRP}}</annotation></semantics></math></span></span></td>
<td>Pegel der EIRP Strahlungsleistungen (z. B. in dBm)</td>
<td>VCO</td>
<td>Voltage-Controlled Oscillator (Spannungsgesteuerter Oszillator)</td>
</tr>
<tr class="odd">
<td>PEP</td>
<td>Peak Envelope Power (Hüllkurvenspitzenleistung)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>W</mi></mrow><annotation encoding="application/x-tex">W</annotation></semantics></math></span></span></td>
<td>Arbeit/Energie</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Q</mi></mrow><annotation encoding="application/x-tex">Q</annotation></semantics></math></span></span></td>
<td>Güte</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>X</mi></mrow><annotation encoding="application/x-tex">X</annotation></semantics></math></span></span></td>
<td>Blindwiderstand</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi></mrow><annotation encoding="application/x-tex">R</annotation></semantics></math></span></span></td>
<td>Widerstand</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>X</mi><mtext>C</mtext></msub></mrow><annotation encoding="application/x-tex">X_{\\text{C}}</annotation></semantics></math></span></span></td>
<td>kapazitiver Blindwiderstand</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mtext>G</mtext></msub></mrow><annotation encoding="application/x-tex">R_{\\text{G}}</annotation></semantics></math></span></span></td>
<td>Gesamtwiderstand</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>X</mi><mtext>L</mtext></msub></mrow><annotation encoding="application/x-tex">X_{\\text{L}}</annotation></semantics></math></span></span></td>
<td>induktiver Blindwiderstand</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mtext>i</mtext></msub></mrow><annotation encoding="application/x-tex">R_{\\text{i}}</annotation></semantics></math></span></span></td>
<td>Innenwiderstand</td>
<td>XO</td>
<td>Crystal Oscillator (Quarzoszillator)</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>R</mi><mn>2</mn></msub><mo separator="true">,</mo><msub><mi>R</mi><mn>3</mn></msub><mo separator="true">,</mo><msub><mi>R</mi><mi>n</mi></msub></mrow><annotation encoding="application/x-tex">R_1, R_2, R_3, R_n</annotation></semantics></math></span></span></td>
<td>Teilwiderstände</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi></mrow><annotation encoding="application/x-tex">Z</annotation></semantics></math></span></span></td>
<td>Wellenwiderstand</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mtext>p</mtext></msub></mrow><annotation encoding="application/x-tex">R_{\\text{p}}</annotation></semantics></math></span></span></td>
<td>paralleler Verlustwiderstand</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>A</mtext></msub></mrow><annotation encoding="application/x-tex">Z_{\\text{A}}</annotation></semantics></math></span></span></td>
<td>Ausgangsscheinwiderstand</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>R</mi><mtext>s</mtext></msub></mrow><annotation encoding="application/x-tex">R_{\\text{s}}</annotation></semantics></math></span></span></td>
<td>serieller Verlustwiderstand</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>E</mtext></msub></mrow><annotation encoding="application/x-tex">Z_{\\text{E}}</annotation></semantics></math></span></span></td>
<td>Eingangsscheinwiderstand</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi></mrow><annotation encoding="application/x-tex">r</annotation></semantics></math></span></span></td>
<td>Reflexionsfaktor</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>F0</mtext></msub></mrow><annotation encoding="application/x-tex">Z_{\\text{F0}}</annotation></semantics></math></span></span></td>
<td>Feldwellenwiderstand des freien Raumes, <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>F0</mtext></msub><mo>=</mo><msqrt><mfrac><msub><mi>μ</mi><mn>0</mn></msub><msub><mi>ε</mi><mn>0</mn></msub></mfrac></msqrt><mo>=</mo><mn>120</mn><mi>π</mi><mtext> </mtext><mi mathvariant="normal">Ω</mi></mrow><annotation encoding="application/x-tex">Z_{\\text{F0}} = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} = 120\\pi\\,\\Omega</annotation></semantics></math></span></span></td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>S</mi></mrow><annotation encoding="application/x-tex">S</annotation></semantics></math></span></span></td>
<td>Stromdichte</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>P</mtext></msub></mrow><annotation encoding="application/x-tex">Z_{\\text{P}}</annotation></semantics></math></span></span></td>
<td>Primärer Scheinwiderstand</td>
</tr>
<tr class="odd">
<td>SNR</td>
<td>Signal-Rausch-Verhältnis (z. B. in dB)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">Z_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Sekundärer Scheinwiderstand</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>s</mi></mrow><annotation encoding="application/x-tex">s</annotation></semantics></math></span></span>, SWR, SWV, VSWR</td>
<td>Stehwellenverhältnis oder Welligkeit</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><mi>I</mi></mrow><annotation encoding="application/x-tex">\\Delta I</annotation></semantics></math></span></span></td>
<td>Stromänderung</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>T</mi></mrow><annotation encoding="application/x-tex">T</annotation></semantics></math></span></span></td>
<td>Periodendauer</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>I</mi><mtext>B</mtext></msub></mrow><annotation encoding="application/x-tex">\\Delta I_{\\text{B}}</annotation></semantics></math></span></span></td>
<td>Basisstromänderung</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>T</mi><mtext>K</mtext></msub></mrow><annotation encoding="application/x-tex">T_{\\text{K}}</annotation></semantics></math></span></span></td>
<td>Temperatur in Kelvin bezogen auf den absoluten Nullpunkt <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>T</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">T_0</annotation></semantics></math></span></span> (<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>T</mi><mn>0</mn></msub><mo>=</mo><mn>0</mn><mtext> </mtext><mtext>K</mtext><mo>=</mo><mo>−</mo><mn>273,15</mn><mtext> </mtext><msup><mrow></mrow><mo>∘</mo></msup><mtext>C</mtext></mrow><annotation encoding="application/x-tex">T_0 = 0\\,\\text{K} = -273{,}15\\,^\\circ\\text{C}</annotation></semantics></math></span></span>; d.\xA0h. <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>20</mn><mtext> </mtext><msup><mrow></mrow><mo>∘</mo></msup><mtext>C</mtext><mo>≈</mo><mn>293</mn><mtext> </mtext><mtext>K</mtext></mrow><annotation encoding="application/x-tex">20\\,^\\circ\\text{C} \\approx 293\\,\\text{K}</annotation></semantics></math></span></span>)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>I</mi><mtext>C</mtext></msub></mrow><annotation encoding="application/x-tex">\\Delta I_{\\text{C}}</annotation></semantics></math></span></span></td>
<td>Kollektorstromänderung</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>t</mi></mrow><annotation encoding="application/x-tex">t</annotation></semantics></math></span></span></td>
<td>Zeit</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><mi>U</mi></mrow><annotation encoding="application/x-tex">\\Delta U</annotation></semantics></math></span></span></td>
<td>Spannungsänderung</td>
</tr>
<tr class="even">
<td>TCXO</td>
<td>Temperature Compensated Crystal Oscillator (Temperaturkompensierter Quarzoszillator)</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>U</mi><mtext>CE</mtext></msub></mrow><annotation encoding="application/x-tex">\\Delta U_{\\text{CE}}</annotation></semantics></math></span></span></td>
<td>Kollektor-Emitter-Spannungsänderung</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>U</mi></mrow><annotation encoding="application/x-tex">U</annotation></semantics></math></span></span></td>
<td>Spannung</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi mathvariant="normal">Δ</mi><msub><mi>U</mi><mtext>BE</mtext></msub></mrow><annotation encoding="application/x-tex">\\Delta U_{\\text{BE}}</annotation></semantics></math></span></span></td>
<td>Basis-Emitter-Spannungsänderung</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>eff</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{eff}}</annotation></semantics></math></span></span></td>
<td>Effektivspannung</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>α</mi></mrow><annotation encoding="application/x-tex">\\alpha</annotation></semantics></math></span></span></td>
<td>Abstrahlwinkel der Antenne (Höhenwinkel)</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>G</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{G}}</annotation></semantics></math></span></span></td>
<td>Gesamtspannung</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>β</mi></mrow><annotation encoding="application/x-tex">\\beta</annotation></semantics></math></span></span></td>
<td>Wechselstromverstärkung</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>P</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{P}}</annotation></semantics></math></span></span></td>
<td>Primärspannung</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>ε</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">\\varepsilon_0</annotation></semantics></math></span></span></td>
<td>elektrische Feldkonstante, <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>ε</mi><mn>0</mn></msub><mo>=</mo><mfrac><mn>1</mn><mrow><msub><mi>μ</mi><mn>0</mn></msub><mo>⋅</mo><msubsup><mi>c</mi><mn>0</mn><mn>2</mn></msubsup></mrow></mfrac><mo>=</mo><mn>0,885</mn><mo>⋅</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>11</mn></mrow></msup><mtext> </mtext><mfrac><mtext>A\xA0s</mtext><mtext>V\xA0m</mtext></mfrac></mrow><annotation encoding="application/x-tex">\\varepsilon_0 = \\frac{1}{\\mu_0 \\cdot c_0^2} = 0{,}885 \\cdot 10^{-11}\\,\\frac{\\text{A s}}{\\text{V m}}</annotation></semantics></math></span></span></td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>R</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{R}}</annotation></semantics></math></span></span></td>
<td>effektive Rauschspannung an <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi></mrow><annotation encoding="application/x-tex">R</annotation></semantics></math></span></span></td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>ε</mi><mtext>r</mtext></msub></mrow><annotation encoding="application/x-tex">\\varepsilon_{\\text{r}}</annotation></semantics></math></span></span></td>
<td>relative Dielektrizitätszahl</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>S</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{S}}</annotation></semantics></math></span></span></td>
<td>Sekundärspannung</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>η</mi></mrow><annotation encoding="application/x-tex">\\eta</annotation></semantics></math></span></span></td>
<td>Wirkungsgrad</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mtext>SS</mtext></msub></mrow><annotation encoding="application/x-tex">U_{\\text{SS}}</annotation></semantics></math></span></span></td>
<td>Spannung von Spitze zu Spitze</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>λ</mi></mrow><annotation encoding="application/x-tex">\\lambda</annotation></semantics></math></span></span></td>
<td>Wellenlänge</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>U</mi><mn>1</mn></msub><mo separator="true">,</mo><msub><mi>U</mi><mn>2</mn></msub></mrow><annotation encoding="application/x-tex">U_1, U_2</annotation></semantics></math></span></span></td>
<td>Teilspannungen</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>μ</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">\\mu_0</annotation></semantics></math></span></span></td>
<td>magnetische Feldkonstante, <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>μ</mi><mn>0</mn></msub><mo>=</mo><mfrac><mrow><mn>4</mn><mi>π</mi></mrow><msup><mn>10</mn><mn>7</mn></msup></mfrac><mtext> </mtext><mfrac><mtext>V\xA0s</mtext><mtext>A\xA0m</mtext></mfrac><mo>=</mo><mn>1,2566</mn><mo>⋅</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>6</mn></mrow></msup><mtext> </mtext><mfrac><mtext>H</mtext><mtext>m</mtext></mfrac></mrow><annotation encoding="application/x-tex">\\mu_0 = \\frac{4\\pi}{10^7}\\,\\frac{\\text{V s}}{\\text{A m}} = 1{,}2566 \\cdot 10^{-6}\\,\\frac{\\text{H}}{\\text{m}}</annotation></semantics></math></span></span></td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mover accent="true"><mi>U</mi><mo>^</mo></mover></mrow><annotation encoding="application/x-tex">\\hat{U}</annotation></semantics></math></span></span></td>
<td>Spitzenspannung</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>μ</mi><mtext>r</mtext></msub></mrow><annotation encoding="application/x-tex">\\mu_{\\text{r}}</annotation></semantics></math></span></span></td>
<td>relative Permeabilität (Luft <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>≈</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">\\approx 1</annotation></semantics></math></span></span>)</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mtext>mod</mtext></msub></mrow><annotation encoding="application/x-tex">\\hat{U}_{\\text{mod}}</annotation></semantics></math></span></span></td>
<td>Amplitude der Modulationsspannung</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ρ</mi></mrow><annotation encoding="application/x-tex">\\rho</annotation></semantics></math></span></span></td>
<td>spezifischer elektrischer Widerstand</td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mover accent="true"><mi>U</mi><mo>^</mo></mover><mtext>T</mtext></msub></mrow><annotation encoding="application/x-tex">\\hat{U}_{\\text{T}}</annotation></semantics></math></span></span></td>
<td>Amplitude der HF-Trägerspannung</td>
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ω</mi></mrow><annotation encoding="application/x-tex">\\omega</annotation></semantics></math></span></span></td>
<td>Kreisfrequenz</td>
</tr>
<tr class="even">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>u</mi></mrow><annotation encoding="application/x-tex">u</annotation></semantics></math></span></span></td>
<td>Pegel der Spannung (z. B. in dBu)</td>
<td></td>
<td></td>
</tr>
<tr class="odd">
<td><span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mover accent="true"><mi>u</mi><mo>¨</mo></mover></mrow><annotation encoding="application/x-tex">\\ddot{u}</annotation></semantics></math></span></span></td>
<td>Übersetzungsverhältnis</td>
<td></td>
<td></td>
</tr>
</tbody>
</table>
<hr>
<p data-page="23">Spezifischer Widerstand in Ωmm²/m</p>
<table>
<thead>
<tr class="header">
<th>Material</th>
<th>Wert</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Kupfer</td>
<td>0,018</td>
</tr>
<tr class="even">
<td>Aluminium</td>
<td>0,028</td>
</tr>
<tr class="odd">
<td>Gold</td>
<td>0,022</td>
</tr>
<tr class="even">
<td>Silber</td>
<td>0,016</td>
</tr>
<tr class="odd">
<td>Zinn</td>
<td>0,11</td>
</tr>
<tr class="even">
<td>Eisen</td>
<td>0,1</td>
</tr>
<tr class="odd">
<td>Messing</td>
<td>0,07</td>
</tr>
</tbody>
</table>
<p>Relative Dielektrizitätszahl</p>
<table>
<thead>
<tr class="header">
<th>Material</th>
<th>Wert</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Luft (trocken)</td>
<td>1,00059</td>
</tr>
<tr class="even">
<td>Voll-PE (Polyäthylen)</td>
<td>2,29</td>
</tr>
<tr class="odd">
<td>Schaum-PE</td>
<td>1,5</td>
</tr>
<tr class="even">
<td>PTFE (Teflon)</td>
<td>2,0</td>
</tr>
</tbody>
</table>
<hr>
<p data-page="24">Kabeldämpfungsdiagramm Koaxialkabel</p>
<ul>
<li><strong>Y-Achse:</strong> Grunddämpfung <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>a</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">a_0</annotation></semantics></math></span></span> je 100 m Leitungslänge in dB (<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0,5</mn></mrow><annotation encoding="application/x-tex">0{,}5</annotation></semantics></math></span></span> bis <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>300</mn><mtext> </mtext><mtext>dB</mtext></mrow><annotation encoding="application/x-tex">300\\,\\text{dB}</annotation></semantics></math></span></span>)</li>
<li><strong>X-Achse:</strong> Frequenz <span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo stretchy="false">[</mo><mtext>MHz</mtext><mo stretchy="false">]</mo></mrow><annotation encoding="application/x-tex">[\\text{MHz}]</annotation></semantics></math></span></span> (<span class="math inline"><span class="katex"><math xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo separator="true">;</mo><mn>3,5</mn><mo separator="true">;</mo><mn>5</mn><mo separator="true">;</mo><mn>7</mn><mo separator="true">;</mo><mn>10</mn><mo separator="true">;</mo><mn>14</mn><mo separator="true">;</mo><mn>20</mn><mo separator="true">;</mo><mn>29</mn><mo separator="true">;</mo><mn>50</mn><mo separator="true">;</mo><mn>100</mn><mo separator="true">;</mo><mn>145</mn><mo separator="true">;</mo><mn>200</mn><mo separator="true">;</mo><mn>300</mn><mo separator="true">;</mo><mn>435</mn><mo separator="true">;</mo><mn>1296</mn><mo separator="true">;</mo><mn>2350</mn><mo separator="true">;</mo><mn>4000</mn><mo separator="true">;</mo><mn>5700</mn><mtext> </mtext><mtext>MHz</mtext></mrow><annotation encoding="application/x-tex">1; 3{,}5; 5; 7; 10; 14; 20; 29; 50; 100; 145; 200; 300; 435; 1296; 2350; 4000; 5700\\,\\text{MHz}</annotation></semantics></math></span></span>)</li>
<li><strong>Untertitel:</strong> Dämpfung gebräuchlicher Koaxleitungen in Abhängigkeit von der Betriebsfrequenz für eine Länge von 100 m</li>
</ul>
<p><strong>Kurven (von oben nach unten):</strong></p>
<ol type="1">
<li>PTFE 1,8 mm RG178</li>
<li>Voll-PE 2,8 mm RG174</li>
<li>Voll-PE 4,95 mm RG58</li>
<li>Voll-PE 10,3 mm RG213</li>
<li>PE-Schaum 7,3 mm</li>
<li>PE-Schaum 10,3 mm</li>
<li>PE-Schaum 12,7 mm</li>
<li>PE-Schaum Massivschirm 16,4 mm</li>
</ol>
`,K=n(`<option class="svelte-1b0r83z"> </option>`),q=n(`<div class="tools svelte-1b0r83z"><select class="svelte-1b0r83z"><option disabled="" selected="" class="svelte-1b0r83z"> </option><!></select> <a href="/original.html" target="_blank" rel="noopener" class="svelte-1b0r83z">PDF ↗</a></div> <div class="sheet svelte-1b0r83z"><div class="intro svelte-1b0r83z"><small class="svelte-1b0r83z"> </small> <h2 class="svelte-1b0r83z"> </h2></div> <!> <figure><div class="chart svelte-1b0r83z"><button type="button"><img src="/pdf-images/Hilfsmittel_12062024-2/page-024.jpg" width="1373" height="2199" class="svelte-1b0r83z"/></button></div> <figcaption class="svelte-1b0r83z"> </figcaption></figure></div>`,1);function J(t,n){g(n,!1);let i=y(),c=y(),l=j(n,`lang`,8);function h(e){let t=0;return e.replace(/<table\b/g,()=>`<div class="table-frame"><table data-grid="${++t}"`).replaceAll(`</table>`,`</table></div>`)}let S=y(),w=y(!1);function T(t){let n=t.currentTarget,r=e(S).querySelector(`[data-page="`+n.value+`"]`);r&&b(S,e(S).scrollTop=(r.closest(`.table-frame`)??r).offsetTop-16),n.selectedIndex=0}A(()=>u(l()),()=>{E(i,l()===`de`)}),A(()=>e(i),()=>{E(c,e(i)?[`Prüfungsinformationen`,`Korrekturen`,`Amateurfunkverordnung`,`Frequenzbereiche`,`Anmerkungen`,`Rufzeichenregelungen`,`Rufzeichensuffixe`,`Klubstationen`,`Notfunk`,`Rufzeichenzusätze`,`2-m-Bandplan`,`70-cm-Bandplan`,`Formelsammlung`,`Widerstandsschaltungen`,`Induktivität`,`Filter`,`Pegel`,`Rauschen`,`Wellenlänge und Frequenz`,`Weitere Formeln`,`Formelzeichen und Konstanten`,`Formelzeichen`,`Spezifischer Widerstand`,`Kabeldämpfung`]:[`Exam information`,`Corrections`,`Amateur Radio Ordinance`,`Frequency bands`,`Band notes`,`Call sign rules`,`Call sign suffixes`,`Club stations`,`Emergency services`,`International suffixes`,`2 m band plan`,`70 cm band plan`,`Formula sheet`,`Resistor networks`,`Inductance`,`Filters`,`Signal levels`,`Noise`,`Wavelength and frequency`,`Additional formulas`,`Symbols and constants`,`Symbol index`,`Resistivity`,`Cable attenuation`])}),_(),te();var O=q(),k=D(O),F=s(k),I=s(F),re=o(I,!0);I.value=I.__value=``;var ie=m(I);ee(ie,1,()=>e(c),r,(t,n,r)=>{var i=K(),s=o(i,!0);i.value=i.__value=r+1,M(()=>a(s,e(n))),d(t,i)}),f(F);var ae=m(F,2);f(k);var L=m(k,2),R=s(L),z=s(R),B=o(z,!0),V=m(z,2),H=o(V,!0);f(R);var U=m(R,2);P(U,()=>(e(i),u(G),u(W),C(()=>h(e(i)?G:W))));var J=m(U,2),Y=s(J),X=s(Y);let Z;var Q=o(X);f(Y);var $=m(Y,2),oe=o($);f(J),f(L),v(L,e=>E(S,e),()=>e(S)),M(()=>{x(F,`aria-label`,e(i)?`Abschnitt wählen`:`Jump to section`),a(re,e(i)?`Inhalt`:`Contents`),x(ae,`aria-label`,e(i)?`Deutsche Originalseiten öffnen`:`Open original German pages`),x(L,`lang`,l()),a(B,e(i)?`AMATEURFUNK · DEUTSCH`:`AMATEUR RADIO · ENGLISH TRANSLATION`),a(H,e(i)?`Prüfungshilfsmittel`:`Examination aid`),x(X,`aria-label`,e(i)?`Kabeldiagramm vergrößern`:`Zoom cable diagram`),x(X,`aria-pressed`,e(w)),Z=N(X,1,`svelte-1b0r83z`,null,Z,{enlarged:e(w)}),x(Q,`alt`,e(i)?`Dämpfungsdiagramm für Koaxialkabel`:`Coaxial cable attenuation diagram`),a(oe,`${e(i)?`Kabeldämpfung ·`:`Coaxial cable attenuation ·`} ${e(i)?e(w)?`Zurücksetzen`:`Zum Vergrößern tippen`:e(w)?`Tap to reset`:`Tap to enlarge`}`)}),p(`change`,F,T),p(`click`,X,()=>E(w,!e(w))),d(t,O),ne()}var Y=n(`<button class="reference-control" type="button"> </button>`),X=n(`<div class="pdfpanel-overlay svelte-ugui64"><button type="button" class="pdfpanel-backdrop svelte-ugui64"></button> <div role="dialog"><div class="pdf-controls absolute top-3 right-3 flex gap-2"><!> <button type="button" class="pdfpanel-close reference-control"><svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg></button></div> <div class="pdfpanel-body svelte-ugui64"><!></div></div></div>`),Z=n(`<button><svg width="22" height="24" viewBox="0 0 22 24" fill="none" stroke="currentColor" stroke-width="1.5" style="transform: translateX(2px)" aria-hidden="true"><rect x="2" y="3" width="18" height="18" rx="3"></rect><path d="M2 9h18M2 15h18M8 9v12"></path></svg></button>`),Q=n(`<!> <!>`,1);function $(n,i){g(i,!1);let h=()=>S(re,`$language`,k),v=()=>S(ae,`$isDarkMode`,k),b=()=>S(ie,`$t`,k),[k,P]=O(),F=y(),L=t(),R=j(i,`showToggle`,8,!0),z=j(i,`open`,12,!1),B=j(i,`title`,8,`Dokument`),V=y();c(()=>{window.addEventListener(`keydown`,U)});function H(){z(!1),L(`close`)}function U(e){z()&&e.key===`Escape`&&H()}w(()=>{window.removeEventListener(`keydown`,U)}),A(()=>h(),()=>{E(V,h()===`en`?`en`:`de`)}),A(()=>v(),()=>{E(F,v()?`bg-[#1e1e1e] border-l border-gray-600 text-gray-200`:`bg-white border-l border-gray-200 text-gray-700`)}),_(),te();var W=Q(),G=D(W),K=t=>{var n=X(),i=s(n),c=m(i,2),g=s(c),_=s(g),v=t=>{var n=I(),i=D(n);ee(i,0,()=>[`en`,`de`],r,(t,n)=>{var r=Y(),i=o(r,!0);M(t=>{x(r,`aria-label`,n===`en`?`English PDF`:`German PDF`),x(r,`aria-pressed`,e(V)===n),a(i,t)},[()=>C(()=>n.toUpperCase())]),p(`click`,r,()=>E(V,n===`en`?`en`:`de`)),d(t,r)}),d(t,n)};T(_,e=>{h()===`en`&&e(v)});var y=m(_,2);f(g);var S=m(g,2),w=s(S);l(w,()=>e(V),t=>{J(t,{get lang(){return e(V)}})}),f(S),f(c),f(n),M((t,n,r)=>{x(i,`aria-label`,t),N(c,1,`pdfpanel ${e(F)}`,`svelte-ugui64`),x(c,`aria-label`,n),x(y,`aria-label`,r)},[()=>(b(),C(()=>b()(`Close`,`Schließen`))),()=>(b(),u(B()),C(()=>b()(`Reference sheets`,B()))),()=>(b(),C(()=>b()(`Close`,`Schließen`)))]),p(`click`,i,H),p(`click`,y,H),d(t,n)};T(G,e=>{z()&&e(K)});var q=m(G,2),$=e=>{var t=Z();M(e=>{N(t,1,`fixed right-0 top-1/3 -translate-y-1/2 z-[10000]
         w-10 h-20 rounded-l-full shadow-lg
         flex items-center justify-center text-4xl cursor-pointer
         transition-opacity duration-300 motion-reduce:transition-none
         ${v()?`bg-[#1e1e1e] text-gray-200 hover:bg-[#2a2a2a]`:`bg-white text-gray-700 hover:bg-gray-50`}
         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-500`,`svelte-ugui64`),x(t,`aria-label`,e)},[()=>(b(),C(()=>b()(`Open PDF`,`PDF öffnen`)))]),p(`click`,t,()=>{z(!0),L(`toggle`)}),d(e,t)};T(q,e=>{R()&&!z()&&e($)}),d(n,W),ne(),P()}export{U as n,$ as t};