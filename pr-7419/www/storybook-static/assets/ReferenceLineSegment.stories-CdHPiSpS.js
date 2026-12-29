import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as _,j as i}from"./zIndexSlice-V8uPcAtV.js";import{n as e,t as o}from"./ReferenceLine-Bs2cad65.js";import{n as s,t as c}from"./CartesianGrid-L2XpKIIB.js";import{n as l,t as u}from"./Line-k6hEOD-1.js";import{n as d,t as f}from"./XAxis-DZviH18s.js";import{n as p,t as m}from"./YAxis-BqIOvm_R.js";import{n as h,t as g}from"./ComposedChart-Dvy305F7.js";import{r,t as v}from"./Page-C-AoOFnq.js";var y,b,x,S;function C(){return(C=n((()=>{y=a(t()),h(),l(),e(),s(),d(),p(),i(),v(),b={title:`Examples/cartesian/ReferenceLine/ReferenceLineSegment`},x={render:()=>y.createElement(_,{width:`100%`,height:500},y.createElement(g,{data:r,margin:{top:5,right:30,left:20,bottom:5}},y.createElement(c,{strokeDasharray:`3 3`}),y.createElement(f,{dataKey:`name`}),y.createElement(m,{type:`number`}),y.createElement(u,{dataKey:`uv`}),y.createElement(o,{segment:[{x:`Page A`,y:0},{x:`Page E`,y:1500}]})))},S=[`Segment`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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