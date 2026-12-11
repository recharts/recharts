import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{A as r,E as i,j as a,v as o}from"./zIndexSlice-CJbRlVJ1.js";import{n as s,t as c}from"./Legend-BnTkmP0V.js";import{n as l,t as u}from"./Line-L467BfKw.js";import{n as d,t as f}from"./XAxis-Cx-Upl3Z.js";import{n as p,t as m}from"./YAxis-D1QbGgk1.js";import{n as h,t as g}from"./ComposedChart-DSDWEHpH.js";import{r as _,t as v}from"./Page-D0Qqgs0_.js";var y,b,x,S;function C(){return(C=t((()=>{y=e(n()),h(),s(),l(),a(),o(),d(),p(),v(),b={title:`API/hooks/useMargin`,component:i,parameters:{docs:{description:{component:"This story demonstrates the use of the `useMargin` hook to read chart margin in a responsive container."}}}},x={name:`useMargin`,render:e=>y.createElement(r,{width:e.width,height:e.height},y.createElement(g,{data:_,margin:e.margin},y.createElement(u,{dataKey:`pv`}),y.createElement(f,{dataKey:`name`}),y.createElement(m,null),y.createElement(c,null))),args:{width:`100%`,height:400,margin:{top:30,right:170,bottom:30,left:120}}},S=[`UseMargin`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'useMargin',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as UseMargin,S as __namedExportsOrder,b as default};