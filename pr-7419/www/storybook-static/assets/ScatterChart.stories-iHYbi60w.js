import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{A as r,j as i}from"./zIndexSlice-CJbRlVJ1.js";import{n as a,t as o}from"./Scatter-DIZl_8qr.js";import{n as s,t as c}from"./XAxis-Cx-Upl3Z.js";import{n as l,t as u}from"./YAxis-D1QbGgk1.js";import{n as d,t as f}from"./ScatterChart-Bng2K5d4.js";import{r as p,t as m}from"./Coordinate-CfHSK9sO.js";import{n as h,t as g}from"./utils-CtSwg1bo.js";import{n as _,t as v}from"./ScatterChartArgs-qPyoFkV7.js";var y,b,x,S;function C(){return(C=t((()=>{y=e(n()),p(),i(),a(),d(),s(),l(),h(),_(),b={argTypes:v,component:f},x={name:`Simple`,render:e=>{let{data:t,...n}=e;return y.createElement(r,{width:`100%`,height:400},y.createElement(f,n,y.createElement(c,{dataKey:`x`}),y.createElement(u,{dataKey:`y`}),y.createElement(o,{data:t})))},args:{...g(v),data:m,margin:{top:0,right:0,bottom:0,left:0}}},S=[`API`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const {
      data,
      ...rest
    } = args;
    return <ResponsiveContainer width="100%" height={400}>
        <ScatterChart {...rest}>
          <XAxis dataKey="x" />
          <YAxis dataKey="y" />
          <Scatter data={data} />
        </ScatterChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(ScatterChartArgs),
    data: coordinateData,
    margin: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as API,S as __namedExportsOrder,b as default};