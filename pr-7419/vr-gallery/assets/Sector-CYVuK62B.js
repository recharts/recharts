import{c as e,d as t}from"./entry-DuB_raY1.js";import{Kt as n,_n as c,hn as i,nn as a,un as o,wn as s}from"./Text-C3HiXlId.js";import{r}from"./fillDefinitions-Ded_bD-X.js";import{ft as l,gt as u}from"./Label-D-0KQKil.js";var d=t(e()),f=({cx:e,cy:t,radius:n,angle:c,sign:i,isExternal:a,cornerRadius:o,cornerIsExternal:s})=>{let r=o*(a?1:-1)+n,d=Math.asin(o/r)/l,f=s?c:c+i*d,p=u(e,t,r,f),m=u(e,t,n,f),h=s?c-i*d:c;return{center:p,circleTangency:m,lineTangency:u(e,t,r*Math.cos(d*l),h),theta:d}},p=({cx:e,cy:t,innerRadius:n,outerRadius:c,startAngle:a,endAngle:s})=>{let r=o(s-a)*Math.min(Math.abs(s-a),359.999),l=a+r,d=u(e,t,c,a),f=u(e,t,c,l),p=i`M ${d.x},${d.y}
    A ${c},${c},0,
    ${+(Math.abs(r)>180)},${+(a>l)},
    ${f.x},${f.y}
  `;if(n>0){let c=u(e,t,n,a),o=u(e,t,n,l);p+=i`L ${o.x},${o.y}
            A ${n},${n},0,
            ${+(Math.abs(r)>180)},${+(a<=l)},
            ${c.x},${c.y} Z`}else p+=i`L ${e},${t} Z`;return p},m=({cx:e,cy:t,innerRadius:n,outerRadius:c,cornerRadius:a,forceCornerRadius:s,cornerIsExternal:r,startAngle:u,endAngle:d})=>{let p=o(d-u),m=Math.abs(u-d),h=!s&&!r&&m<180,g=Math.sin(m/2*l),_=h?Math.min(a,c*g/(1+g)):a,v=h?Math.min(a,n*g/(1-g)):a,{circleTangency:y,lineTangency:b,theta:x}=f({cx:e,cy:t,radius:c,angle:u,sign:p,cornerRadius:_,cornerIsExternal:r}),{circleTangency:S,lineTangency:C,theta:w}=f({cx:e,cy:t,radius:c,angle:d,sign:-p,cornerRadius:_,cornerIsExternal:r}),T=r?Math.abs(u-d):Math.abs(u-d)-x-w;if(T<0&&s)return i`M ${b.x},${b.y}
      a${a},${a},0,0,1,${a*2},0
      a${a},${a},0,0,1,${-a*2},0
    `;let E=i`M ${b.x},${b.y}
    A${_},${_},0,0,${+(p<0)},${y.x},${y.y}
    A${c},${c},0,${+(T>180)},${+(p<0)},${S.x},${S.y}
    A${_},${_},0,0,${+(p<0)},${C.x},${C.y}
  `;if(n>0){let{circleTangency:c,lineTangency:o,theta:s}=f({cx:e,cy:t,radius:n,angle:u,sign:p,isExternal:!0,cornerRadius:v,cornerIsExternal:r}),{circleTangency:l,lineTangency:m,theta:h}=f({cx:e,cy:t,radius:n,angle:d,sign:-p,isExternal:!0,cornerRadius:v,cornerIsExternal:r}),g=r?Math.abs(u-d):Math.abs(u-d)-s-h;if(g<0&&a===0)return`${E}L${e},${t}Z`;E+=i`L${m.x},${m.y}
      A${v},${v},0,0,${+(p<0)},${l.x},${l.y}
      A${n},${n},0,${+(g>180)},${+(p>0)},${c.x},${c.y}
      A${v},${v},0,0,${+(p<0)},${o.x},${o.y}Z`}else E+=i`L${e},${t}Z`;return E},h={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},g=e=>{let t=n(e,h),{cx:i,cy:o,innerRadius:r,outerRadius:l,cornerRadius:u,forceCornerRadius:f,cornerIsExternal:g,startAngle:_,endAngle:v,className:y}=t;if(l<r||_===v)return null;let b=s(`recharts-sector`,y),x=l-r,S=a(u,x,0,!0),C;return C=S>0&&Math.abs(_-v)<360?m({cx:i,cy:o,innerRadius:r,outerRadius:l,cornerRadius:Math.min(S,x/2),forceCornerRadius:f,cornerIsExternal:g,startAngle:_,endAngle:v}):p({cx:i,cy:o,innerRadius:r,outerRadius:l,startAngle:_,endAngle:v}),d.createElement(`path`,{...c(t),className:b,d:C})},_=e=>{let{fill:t}=e;return typeof t==`object`&&t?d.createElement(r,{fill:t},t=>d.createElement(g,{...e,fill:t})):d.createElement(g,{...e,fill:t})};export{_ as t};