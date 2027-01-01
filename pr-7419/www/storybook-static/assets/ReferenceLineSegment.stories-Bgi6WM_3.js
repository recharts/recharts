import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as _,j as i}from"./zIndexSlice-Bm3BSw0t.js";import{n as e,t as o}from"./ReferenceLine-DgVg3llV.js";import{n as s,t as c}from"./CartesianGrid-CiDPVEDM.js";import{n as l,t as u}from"./Line-DnYK2kDr.js";import{n as d,t as f}from"./XAxis-CANJY_Q2.js";import{n as p,t as m}from"./YAxis-0r-0YOTG.js";import{n as h,t as g}from"./ComposedChart-CzCHVd2z.js";import{r,t as v}from"./Page-C-AoOFnq.js";var y,b,x,S;function C(){return(C=n((()=>{y=a(t()),h(),l(),e(),s(),d(),p(),i(),v(),b={title:`Examples/cartesian/ReferenceLine/ReferenceLineSegment`},x={render:()=>y.createElement(_,{width:`100%`,height:500},y.createElement(g,{data:r,margin:{top:5,right:30,left:20,bottom:5}},y.createElement(c,{strokeDasharray:`3 3`}),y.createElement(f,{dataKey:`name`}),y.createElement(m,{type:`number`}),y.createElement(u,{dataKey:`uv`}),y.createElement(o,{segment:[{x:`Page A`,y:0},{x:`Page E`,y:1500}]})))},S=[`Segment`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as Segment,S as __namedExportsOrder,b as default};