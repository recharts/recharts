import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cv1snl0U.js";import{A as r,j as i}from"./zIndexSlice-B3xc36jd.js";import{Z as a,et as o}from"./RechartsWrapper-D6IwKOOr.js";import{n as s,t as c}from"./Legend-CK-E9gUF.js";import{n as l,t as u}from"./Line-DW-GCjyT.js";import{n as d,t as f}from"./XAxis-C2y-sTzF.js";import{n as p,t as m}from"./YAxis-CdKf9wWz.js";import{n as h,t as g}from"./ComposedChart-D1FOGiG9.js";import{r as _,t as v}from"./Page-D0Qqgs0_.js";var y,b,x,S;function C(){return(C=t((()=>{y=e(n()),h(),s(),l(),i(),a(),d(),p(),v(),b={title:`API/hooks/useOffset`,component:o,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},x={name:`useOffset`,render:e=>y.createElement(r,{width:e.width,height:e.height},y.createElement(g,{data:_,margin:e.margin},y.createElement(u,{dataKey:`pv`}),y.createElement(f,{dataKey:`name`}),y.createElement(m,null),y.createElement(c,null))),args:{width:`100%`,height:400,margin:{top:30,right:170,bottom:30,left:120}}},S=[`UseOffset`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'useOffset',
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
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as UseOffset,S as __namedExportsOrder,b as default};