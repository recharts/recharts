import{c,t,u}from"./entry-BNCipiUi.js";import{r}from"./Label-0m6IO1kU.js";import{t as i}from"./Line-DPJKlUh3.js";import{t as a}from"./LineChart-Ddmx0FAk.js";import{t as o}from"./XAxis-CkBwQjlE.js";import{t as s}from"./YAxis-D-FT_Ke3.js";c();var e=t(),l=[{x:0,y:0},{x:3,y:1}],n=[{x:0,y:0},{x:3,y:-1}],d=[{x:34.5,y:-1.5},{x:37.5,y:1.5}],f=[{x:39,y:1},{x:42,y:0}],p=[{x:39,y:-1},{x:42,y:0}],m=c=>e.jsx(i,{dataKey:`y`,dot:!1,activeDot:{stroke:`var(--color-surface-base)`},strokeWidth:1.5,stroke:`var(--color-solid-brand-1, black)`,isAnimationActive:!1,...c});function h(){return e.jsxs(a,{width:200,height:60,children:[e.jsx(`style`,{type:`text/css`,children:`<![CDATA[
            .recharts-text {
              font-family: var(--font-family-code), monospace;
              font-weight: 300;
              font-size: var(--font-size-xl, 18px);
              white-space: nowrap;
            }
      ]]>`}),e.jsx(o,{type:`number`,dataKey:`x`,hide:!0}),e.jsx(s,{dataKey:`y`,domain:[-5,5],hide:!0}),e.jsx(m,{data:l}),e.jsx(m,{data:n}),e.jsx(m,{data:d}),e.jsx(m,{data:f}),e.jsx(m,{data:p}),e.jsx(r,{position:`insideLeft`,offset:13,width:10,fill:`var(--color-solid-brand-1, black)`,children:`Recharts`})]})}var g=u({RechartsLogo:()=>_}),_=()=>e.jsx(h,{});export{_ as RechartsLogo,g as t};