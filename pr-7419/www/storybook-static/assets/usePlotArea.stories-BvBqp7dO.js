import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as _,j as i}from"./zIndexSlice-Bm3BSw0t.js";import{ct as e,it as o}from"./RechartsWrapper-36bOG1tR.js";import{n as s,t as c}from"./Legend-B6dYoByx.js";import{n as l,t as u}from"./Line-DnYK2kDr.js";import{n as d,t as f}from"./XAxis-CANJY_Q2.js";import{n as p,t as m}from"./YAxis-0r-0YOTG.js";import{n as h,t as g}from"./ComposedChart-CzCHVd2z.js";import{r,t as v}from"./Page-C-AoOFnq.js";var y,b,x,S;function C(){return(C=n((()=>{y=a(t()),h(),s(),l(),i(),o(),d(),p(),v(),b={title:`API/hooks/usePlotArea`,component:e,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},x={name:`usePlotAreaExample`,render:a=>y.createElement(_,{width:a.width,height:a.height},y.createElement(g,{data:r,margin:a.margin,style:a.style},y.createElement(u,{dataKey:`pv`}),y.createElement(f,{dataKey:`name`}),y.createElement(m,null),y.createElement(c,null))),args:{width:`100%`,height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:`1px solid #ccc`}}},S=[`UsePlotArea`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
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
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as UsePlotArea,S as __namedExportsOrder,b as default};