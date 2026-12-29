import{c as e,d as t}from"./entry-BeH3VNtq.js";import{Cn as n,Gt as c,gn as i,ln as a,mn as o,tn as s}from"./Text-CwOmSY6i.js";import{r}from"./fillDefinitions-BgKrhHVv.js";import{ft as l,gt as u}from"./Label-BW6c7N4Y.js";var d=t(e()),f=({cx:e,cy:t,radius:n,angle:c,sign:i,isExternal:a,cornerRadius:o,cornerIsExternal:s})=>{let r=o*(a?1:-1)+n,d=Math.asin(o/r)/l,f=s?c:c+i*d,p=u(e,t,r,f),m=u(e,t,n,f),h=s?c-i*d:c;return{center:p,circleTangency:m,lineTangency:u(e,t,r*Math.cos(d*l),h),theta:d}},p=({cx:e,cy:t,innerRadius:n,outerRadius:c,startAngle:i,endAngle:s})=>{let r=a(s-i)*Math.min(Math.abs(s-i),359.999),l=i+r,d=u(e,t,c,i),f=u(e,t,c,l),p=o`M ${d.x},${d.y}
    A ${c},${c},0,
    ${+(Math.abs(r)>180)},${+(i>l)},
    ${f.x},${f.y}
  `;if(n>0){let c=u(e,t,n,i),a=u(e,t,n,l);p+=o`L ${a.x},${a.y}
            A ${n},${n},0,
            ${+(Math.abs(r)>180)},${+(i<=l)},
            ${c.x},${c.y} Z`}else p+=o`L ${e},${t} Z`;return p},m=({cx:e,cy:t,innerRadius:n,outerRadius:c,cornerRadius:i,forceCornerRadius:s,cornerIsExternal:r,startAngle:u,endAngle:d})=>{let p=a(d-u),m=Math.abs(u-d),h=!s&&!r&&m<180,g=Math.sin(m/2*l),_=h?Math.min(i,c*g/(1+g)):i,v=h?Math.min(i,n*g/(1-g)):i,{circleTangency:y,lineTangency:b,theta:x}=f({cx:e,cy:t,radius:c,angle:u,sign:p,cornerRadius:_,cornerIsExternal:r}),{circleTangency:S,lineTangency:C,theta:w}=f({cx:e,cy:t,radius:c,angle:d,sign:-p,cornerRadius:_,cornerIsExternal:r}),T=r?Math.abs(u-d):Math.abs(u-d)-x-w;if(T<0&&s)return o`M ${b.x},${b.y}
      a${i},${i},0,0,1,${i*2},0
      a${i},${i},0,0,1,${-i*2},0
    `;let E=o`M ${b.x},${b.y}
    A${_},${_},0,0,${+(p<0)},${y.x},${y.y}
    A${c},${c},0,${+(T>180)},${+(p<0)},${S.x},${S.y}
    A${_},${_},0,0,${+(p<0)},${C.x},${C.y}
  `;if(n>0){let{circleTangency:c,lineTangency:a,theta:s}=f({cx:e,cy:t,radius:n,angle:u,sign:p,isExternal:!0,cornerRadius:v,cornerIsExternal:r}),{circleTangency:l,lineTangency:m,theta:h}=f({cx:e,cy:t,radius:n,angle:d,sign:-p,isExternal:!0,cornerRadius:v,cornerIsExternal:r}),g=r?Math.abs(u-d):Math.abs(u-d)-s-h;if(g<0&&i===0)return`${E}L${e},${t}Z`;E+=o`L${m.x},${m.y}
      A${v},${v},0,0,${+(p<0)},${l.x},${l.y}
      A${n},${n},0,${+(g>180)},${+(p>0)},${c.x},${c.y}
      A${v},${v},0,0,${+(p<0)},${a.x},${a.y}Z`}else E+=o`L${e},${t}Z`;return E},h={cx:0,cy:0,innerRadius:0,outerRadius:0,startAngle:0,endAngle:0,cornerRadius:0,forceCornerRadius:!1,cornerIsExternal:!1},g=e=>{let t=c(e,h),{cx:a,cy:o,innerRadius:r,outerRadius:l,cornerRadius:u,forceCornerRadius:f,cornerIsExternal:g,startAngle:_,endAngle:v,className:y}=t;if(l<r||_===v)return null;let b=n(`recharts-sector`,y),x=l-r,S=s(u,x,0,!0),C;return C=S>0&&Math.abs(_-v)<360?m({cx:a,cy:o,innerRadius:r,outerRadius:l,cornerRadius:Math.min(S,x/2),forceCornerRadius:f,cornerIsExternal:g,startAngle:_,endAngle:v}):p({cx:a,cy:o,innerRadius:r,outerRadius:l,startAngle:_,endAngle:v}),d.createElement(`path`,{...i(t),className:b,d:C})},_=e=>{let{fill:t}=e;return typeof t==`object`&&t?d.createElement(r,{fill:t},t=>d.createElement(g,{...e,fill:t})):d.createElement(g,{...e,fill:t})};export{_ as t};