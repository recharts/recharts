import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as _,E as i,j as e,v}from"./zIndexSlice-Bm3BSw0t.js";import{n as s,t as c}from"./Legend-B6dYoByx.js";import{n as l,t as u}from"./Line-DnYK2kDr.js";import{n as d,t as f}from"./XAxis-CANJY_Q2.js";import{n as p,t as m}from"./YAxis-0r-0YOTG.js";import{n as h,t as g}from"./ComposedChart-CzCHVd2z.js";import{r,t as o}from"./Page-C-AoOFnq.js";var y,b,x,S;function C(){return(C=n((()=>{y=a(t()),h(),s(),l(),e(),v(),d(),p(),o(),b={title:`API/hooks/useMargin`,component:i,parameters:{docs:{description:{component:"This story demonstrates the use of the `useMargin` hook to read chart margin in a responsive container."}}}},x={name:`useMargin`,render:a=>y.createElement(_,{width:a.width,height:a.height},y.createElement(g,{data:r,margin:a.margin},y.createElement(u,{dataKey:`pv`}),y.createElement(f,{dataKey:`name`}),y.createElement(m,null),y.createElement(c,null))),args:{width:`100%`,height:400,margin:{top:30,right:170,bottom:30,left:120}}},S=[`UseMargin`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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