import{r as P}from"./entry-Do9rziQm.js";import{r as W,c as _,a7 as k,L as q,a_ as y,a2 as j}from"./Text-BFPk7GMT.js";import{n as w}from"./fillDefinitions-CWJ1qq0p.js";import{r as g,ac as S}from"./renderedTicksSlice-DSTlx_US.js";const z=(n,t)=>{const s=j(t-n),o=Math.min(Math.abs(t-n),359.999);return s*o},u=({cx:n,cy:t,radius:s,angle:o,sign:e,isExternal:i,cornerRadius:r,cornerIsExternal:c})=>{const $=r*(i?1:-1)+s,a=Math.asin(r/$)/S,l=c?o:o+e*a,M=g(n,t,$,l),h=g(n,t,s,l),m=c?o-e*a:o,f=g(n,t,$*Math.cos(a*S),m);return{center:M,circleTangency:h,lineTangency:f,theta:a}},B=({cx:n,cy:t,innerRadius:s,outerRadius:o,startAngle:e,endAngle:i})=>{const r=z(e,i),c=e+r,$=g(n,t,o,e),a=g(n,t,o,c);let l=y`M ${$.x},${$.y}
    A ${o},${o},0,
    ${+(Math.abs(r)>180)},${+(e>c)},
    ${a.x},${a.y}
  `;if(s>0){const M=g(n,t,s,e),h=g(n,t,s,c);l+=y`L ${h.x},${h.y}
            A ${s},${s},0,
            ${+(Math.abs(r)>180)},${+(e<=c)},
            ${M.x},${M.y} Z`}else l+=y`L ${n},${t} Z`;return l},G=({cx:n,cy:t,innerRadius:s,outerRadius:o,cornerRadius:e,forceCornerRadius:i,cornerIsExternal:r,startAngle:c,endAngle:$})=>{const a=j($-c),l=Math.abs(c-$),M=!i&&!r&&l<180,h=Math.sin(l/2*S),m=M?Math.min(e,o*h/(1+h)):e,f=M?Math.min(e,s*h/(1-h)):e,{circleTangency:p,lineTangency:T,theta:F}=u({cx:n,cy:t,radius:o,angle:c,sign:a,cornerRadius:m,cornerIsExternal:r}),{circleTangency:C,lineTangency:L,theta:H}=u({cx:n,cy:t,radius:o,angle:$,sign:-a,cornerRadius:m,cornerIsExternal:r}),E=r?Math.abs(c-$):Math.abs(c-$)-F-H;if(E<0&&i)return y`M ${T.x},${T.y}
      a${e},${e},0,0,1,${e*2},0
      a${e},${e},0,0,1,${-e*2},0
    `;let b=y`M ${T.x},${T.y}
    A${m},${m},0,0,${+(a<0)},${p.x},${p.y}
    A${o},${o},0,${+(E>180)},${+(a<0)},${C.x},${C.y}
    A${m},${m},0,0,${+(a<0)},${L.x},${L.y}
  `;if(s>0){const{circleTangency:A,lineTangency:Z,theta:O}=u({cx:n,cy:t,radius:s,angle:c,sign:a,isExternal:!0,cornerRadius:f,cornerIsExternal:r}),{circleTangency:x,lineTangency:v,theta:V}=u({cx:n,cy:t,radius:s,angle:$,sign:-a,isExternal:!0,cornerRadius:f,cornerIsExternal:r}),D=r?Math.abs(c-$):Math.abs(c-$)-O-V;if(D<0&&e===0)return`${b}L${n},${t}Z`;b+=y`L${v.x},${v.y}
      A${f},${f},0,0,${+(a<0)},${x.x},${x.y}
      A${s},${s},0,${+(D>180)},${+(a>0)},${A.x},${A.y}
      A${f},${f},0,0,${+(a<0)},${Z.x},${Z.y}Z`}else b+=y`L${n},${t}Z`;return b},J={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},N=n=>{const t=W(n,J),{cx:s,cy:o,innerRadius:e,outerRadius:i,cornerRadius:r,forceCornerRadius:c,cornerIsExternal:$,startAngle:a,endAngle:l,className:M}=t;if(i<e||a===l)return null;const h=_("recharts-sector",M),m=i-e,f=k(r,m,0,!0);let p;return f>0&&Math.abs(a-l)<360?p=G({cx:s,cy:o,innerRadius:e,outerRadius:i,cornerRadius:Math.min(f,m/2),forceCornerRadius:c,cornerIsExternal:$,startAngle:a,endAngle:l}):p=B({cx:s,cy:o,innerRadius:e,outerRadius:i,startAngle:a,endAngle:l}),P.createElement("path",{...q(t),className:h,d:p})},Y=n=>{const{fill:t}=n;return t!=null&&typeof t=="object"?P.createElement(w,{fill:t},s=>P.createElement(N,{...n,fill:s})):P.createElement(N,{...n,fill:t})};export{Y as S};
