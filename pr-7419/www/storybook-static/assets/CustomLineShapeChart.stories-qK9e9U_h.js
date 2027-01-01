import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A,Ot as i,j}from"./zIndexSlice-Bm3BSw0t.js";import{n as o,t as s}from"./Legend-B6dYoByx.js";import{n as c,t as l}from"./Tooltip-2bjvc4H_.js";import{n as u,t as d}from"./Curve-Cip_0iU8.js";import{n as f,t as p}from"./CartesianGrid-CiDPVEDM.js";import{n as m,t as h}from"./Line-DnYK2kDr.js";import{n as g,t as _}from"./XAxis-CANJY_Q2.js";import{n as v,t as y}from"./YAxis-0r-0YOTG.js";import{n as b,t as x}from"./LineChart-BwVE4ZRU.js";import{r,t as C}from"./Page-C-AoOFnq.js";import{n as w,t as T}from"./utils-CM7sTEwt.js";import{n as E,t as D}from"./LineChartArgs-c5pJ3hO1.js";var O,k,S,e,M;function N(){return(N=n((()=>{O=a(t()),f(),u(),o(),m(),b(),j(),c(),g(),v(),C(),E(),w(),k={component:x,argTypes:D,docs:{autodocs:!1}},S=a=>{let{tick:n,tickInterval:t=30,...A}=a,{points:j}=A,o=[];if(j)for(let a=1,A=j.length;a<A;++a){let A=0,s=j[a-1],c=j[a];if(s!=null&&c!=null&&i(s.x)&&i(s.y)&&i(c.x)&&i(c.y)){let i=Math.abs(s.x-c.x),j=(c.x-s.x)/i,l=(c.y-s.y)/i,u=Math.atan2(l,j)*180/Math.PI,d=Math.abs(Math.floor(i/t-1)),f=i/d,p=t/2,{x:m,y:h}=s;for(;i-p>0;)i-=p,m+=j*p,h+=l*p,o.push(O.createElement(`g`,{key:`${a}-${++A}`,transform:`translate(${m} ${h}) rotate(${u})`},n)),p=f}}return O.createElement(`g`,{style:{color:A.stroke}},O.createElement(d,A),o)},e={render:a=>O.createElement(A,{width:`100%`,height:`100%`},O.createElement(x,a,O.createElement(p,{strokeDasharray:`3 3`}),O.createElement(_,{dataKey:`name`}),O.createElement(y,null),O.createElement(s,null),O.createElement(l,{cursor:{stroke:`gold`,strokeWidth:2},defaultIndex:3}),O.createElement(h,{type:`linear`,dataKey:`pv`,stroke:`#8884d8`,activeDot:{r:8},shape:a=>O.createElement(S,{...a,tick:O.createElement(`circle`,{r:5,fill:`currentColor`})})}),O.createElement(h,{type:`linear`,dataKey:`uv`,stroke:`#82ca9d`,shape:a=>O.createElement(S,{...a,tick:O.createElement(`rect`,{x:-5,y:-5,width:10,height:10,fill:`currentColor`})})}))),args:{...T(D),width:500,height:300,data:r,margin:{top:5,right:30,left:20,bottom:5}}},M=[`CustomLineShapeChart`],e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}}})))()}N();export{e as CustomLineShapeChart,M as __namedExportsOrder,k as default};