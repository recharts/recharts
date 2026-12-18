import{i as e,s as t}from"./jsx-runtime-8mTPZWSN.js";import{Kt as n,_n as r,hn as i,nn as a,un as o,wn as s}from"./Text-DgH72hx3.js";import{r as c}from"./fillDefinitions-CUO9o3S4.js";import{I as l,M as u}from"./Label-DAt2a6EW.js";var d=t(e()),f=(e,t)=>o(t-e)*Math.min(Math.abs(t-e),359.999),p=({cx:e,cy:t,radius:n,angle:r,sign:i,isExternal:a,cornerRadius:o,cornerIsExternal:s})=>{let c=o*(a?1:-1)+n,d=Math.asin(o/c)/u,f=s?r:r+i*d,p=l(e,t,c,f),m=l(e,t,n,f),h=s?r-i*d:r;return{center:p,circleTangency:m,lineTangency:l(e,t,c*Math.cos(d*u),h),theta:d}},m=({cx:e,cy:t,innerRadius:n,outerRadius:r,startAngle:a,endAngle:o})=>{let s=f(a,o),c=a+s,u=l(e,t,r,a),d=l(e,t,r,c),p=i`M ${u.x},${u.y}
    A ${r},${r},0,
    ${+(Math.abs(s)>180)},${+(a>c)},
    ${d.x},${d.y}
  `;if(n>0){let r=l(e,t,n,a),o=l(e,t,n,c);p+=i`L ${o.x},${o.y}
            A ${n},${n},0,
            ${+(Math.abs(s)>180)},${+(a<=c)},
            ${r.x},${r.y} Z`}else p+=i`L ${e},${t} Z`;return p},h=({cx:e,cy:t,innerRadius:n,outerRadius:r,cornerRadius:a,forceCornerRadius:s,cornerIsExternal:c,startAngle:l,endAngle:d})=>{let f=o(d-l),m=Math.abs(l-d),h=!s&&!c&&m<180,g=Math.sin(m/2*u),_=h?Math.min(a,r*g/(1+g)):a,v=h?Math.min(a,n*g/(1-g)):a,{circleTangency:y,lineTangency:b,theta:x}=p({cx:e,cy:t,radius:r,angle:l,sign:f,cornerRadius:_,cornerIsExternal:c}),{circleTangency:S,lineTangency:C,theta:w}=p({cx:e,cy:t,radius:r,angle:d,sign:-f,cornerRadius:_,cornerIsExternal:c}),T=c?Math.abs(l-d):Math.abs(l-d)-x-w;if(T<0&&s)return i`M ${b.x},${b.y}
      a${a},${a},0,0,1,${a*2},0
      a${a},${a},0,0,1,${-a*2},0
    `;let E=i`M ${b.x},${b.y}
    A${_},${_},0,0,${+(f<0)},${y.x},${y.y}
    A${r},${r},0,${+(T>180)},${+(f<0)},${S.x},${S.y}
    A${_},${_},0,0,${+(f<0)},${C.x},${C.y}
  `;if(n>0){let{circleTangency:r,lineTangency:o,theta:s}=p({cx:e,cy:t,radius:n,angle:l,sign:f,isExternal:!0,cornerRadius:v,cornerIsExternal:c}),{circleTangency:u,lineTangency:m,theta:h}=p({cx:e,cy:t,radius:n,angle:d,sign:-f,isExternal:!0,cornerRadius:v,cornerIsExternal:c}),g=c?Math.abs(l-d):Math.abs(l-d)-s-h;if(g<0&&a===0)return`${E}L${e},${t}Z`;E+=i`L${m.x},${m.y}
      A${v},${v},0,0,${+(f<0)},${u.x},${u.y}
      A${n},${n},0,${+(g>180)},${+(f>0)},${r.x},${r.y}
      A${v},${v},0,0,${+(f<0)},${o.x},${o.y}Z`}else E+=i`L${e},${t}Z`;return E},g={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},_=e=>{let t=n(e,g),{cx:i,cy:o,innerRadius:c,outerRadius:l,cornerRadius:u,forceCornerRadius:f,cornerIsExternal:p,startAngle:_,endAngle:v,className:y}=t;if(l<c||_===v)return null;let b=s(`recharts-sector`,y),x=l-c,S=a(u,x,0,!0),C;return C=S>0&&Math.abs(_-v)<360?h({cx:i,cy:o,innerRadius:c,outerRadius:l,cornerRadius:Math.min(S,x/2),forceCornerRadius:f,cornerIsExternal:p,startAngle:_,endAngle:v}):m({cx:i,cy:o,innerRadius:c,outerRadius:l,startAngle:_,endAngle:v}),d.createElement(`path`,{...r(t),className:b,d:C})},v=e=>{let{fill:t}=e;return typeof t==`object`&&t?d.createElement(c,{fill:t},t=>d.createElement(_,{...e,fill:t})):d.createElement(_,{...e,fill:t})};export{v as t};