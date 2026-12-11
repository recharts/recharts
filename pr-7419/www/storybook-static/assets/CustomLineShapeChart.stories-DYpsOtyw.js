import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{A as r,Dt as i,j as a}from"./zIndexSlice-CJbRlVJ1.js";import{n as o,t as s}from"./Legend-BnTkmP0V.js";import{n as c,t as l}from"./Tooltip-CDTx4W1P.js";import{n as u,t as d}from"./Curve-CFF5aJDq.js";import{n as f,t as p}from"./CartesianGrid-DSaogkQt.js";import{n as m,t as h}from"./Line-L467BfKw.js";import{n as g,t as _}from"./XAxis-Cx-Upl3Z.js";import{n as v,t as y}from"./YAxis-D1QbGgk1.js";import{n as b,t as x}from"./LineChart-Cmp9unZT.js";import{r as S,t as C}from"./Page-D0Qqgs0_.js";import{n as w,t as T}from"./utils-CtSwg1bo.js";import{n as E,t as D}from"./LineChartArgs-qPyoFkV7.js";var O,k,A,j,M;function N(){return(N=t((()=>{O=e(n()),f(),u(),o(),m(),b(),a(),c(),g(),v(),C(),E(),w(),k={component:x,argTypes:D,docs:{autodocs:!1}},A=e=>{let{tick:t,tickInterval:n=30,...r}=e,{points:a}=r,o=[];if(a)for(let e=1,r=a.length;e<r;++e){let r=0,s=a[e-1],c=a[e];if(i(s.x)&&i(s.y)&&i(c.x)&&i(c.y)){let i=Math.abs(s.x-c.x),a=(c.x-s.x)/i,l=(c.y-s.y)/i,u=Math.atan2(l,a)*180/Math.PI,d=Math.abs(Math.floor(i/n-1)),f=i/d,p=n/2,{x:m,y:h}=s;for(;i-p>0;)i-=p,m+=a*p,h+=l*p,o.push(O.createElement(`g`,{key:`${e}-${++r}`,transform:`translate(${m} ${h}) rotate(${u})`},t)),p=f}}return O.createElement(`g`,{style:{color:r.stroke}},O.createElement(d,r),o)},j={render:e=>O.createElement(r,{width:`100%`,height:`100%`},O.createElement(x,e,O.createElement(p,{strokeDasharray:`3 3`}),O.createElement(_,{dataKey:`name`}),O.createElement(y,null),O.createElement(s,null),O.createElement(l,{cursor:{stroke:`gold`,strokeWidth:2},defaultIndex:3}),O.createElement(h,{type:`linear`,dataKey:`pv`,stroke:`#8884d8`,activeDot:{r:8},shape:e=>O.createElement(A,{...e,tick:O.createElement(`circle`,{r:5,fill:`currentColor`})})}),O.createElement(h,{type:`linear`,dataKey:`uv`,stroke:`#82ca9d`,shape:e=>O.createElement(A,{...e,tick:O.createElement(`rect`,{x:-5,y:-5,width:10,height:10,fill:`currentColor`})})}))),args:{...T(D),width:500,height:300,data:S,margin:{top:5,right:30,left:20,bottom:5}}},M=[`CustomLineShapeChart`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height="100%">
        <LineChart {...args}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
          <Tooltip cursor={{
          stroke: 'gold',
          strokeWidth: 2
        }} defaultIndex={3} />
          <Line type="linear" dataKey="pv" stroke="#8884d8" activeDot={{
          r: 8
        }} shape={(payload: CurveProps) => <CustomLineShapeProps {...payload} tick={<circle r={5} fill="currentColor" />} />} />
          <Line type="linear" dataKey="uv" stroke="#82ca9d" shape={(payload: CurveProps) => <CustomLineShapeProps {...payload} tick={<rect x={-5} y={-5} width={10} height={10} fill="currentColor" />} />} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    width: 500,
    height: 300,
    data: pageData,
    margin: {
      top: 5,
      right: 30,
      left: 20,
      bottom: 5
    }
  }
}`,...j.parameters?.docs?.source}}}})))()}N();export{j as CustomLineShapeChart,M as __namedExportsOrder,k as default};