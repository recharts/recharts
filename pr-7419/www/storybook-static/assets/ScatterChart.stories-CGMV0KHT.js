import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as p,j as i}from"./zIndexSlice-D8mr-6Ij.js";import{n as e,t as o}from"./Scatter-C8VMK7sP.js";import{n as s,t as c}from"./XAxis-B5qITNmE.js";import{n as l,t as u}from"./YAxis-4xUMCS3q.js";import{n as d,t as f}from"./ScatterChart-DJOAk0QA.js";import{r,t as m}from"./Coordinate-BiCN000O.js";import{n as h,t as g}from"./utils-CM7sTEwt.js";import{n as _,t as v}from"./ScatterChartArgs-c5pJ3hO1.js";var y,b,x,S;function C(){return(C=n((()=>{y=a(t()),r(),i(),e(),d(),s(),l(),h(),_(),b={argTypes:v,component:f},x={name:`Simple`,render:a=>{let{data:n,...t}=a;return y.createElement(p,{width:`100%`,height:400},y.createElement(f,t,y.createElement(c,{dataKey:`x`}),y.createElement(u,{dataKey:`y`}),y.createElement(o,{data:n})))},args:{...g(v),data:m,margin:{top:0,right:0,bottom:0,left:0}}},S=[`API`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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