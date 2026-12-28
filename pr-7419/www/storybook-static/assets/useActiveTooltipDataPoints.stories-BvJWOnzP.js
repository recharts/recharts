import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A,j}from"./zIndexSlice-D8mr-6Ij.js";import{n as e,t as o}from"./Legend-C3zZ-wEP.js";import{n as s,t as c}from"./Tooltip-DXTbGFIm.js";import{n as l,t as u}from"./Line-B5BZ7Egk.js";import{n as d,t as f}from"./Area-OAVwIiyT.js";import{n as p,t as m}from"./XAxis-B5qITNmE.js";import{n as h,t as g}from"./YAxis-4xUMCS3q.js";import{n as _,t as v}from"./ComposedChart-DQ_fjavL.js";import{r,t as b}from"./Page-C-AoOFnq.js";import{n as x,t as S}from"./utils-CM7sTEwt.js";import{n as C,t as w}from"./TooltipArgs-BB3U9q1S.js";import{n as T,t as E}from"./_data-Bct5EFBI.js";var D,O,k,y,i,M,N;function P(){return(P=n((()=>{D=a(t()),d(),_(),e(),l(),j(),s(),p(),h(),b(),T(),x(),C(),O={argTypes:w,title:`API/hooks/useActiveTooltipDataPoints`,component:c},k=E.map(a=>({name:a.name,uv:a.uv})),y=E.map(a=>({name:a.name,pv:a.pv})),i=E.map(a=>({name:a.name,amt:a.amt})),M={name:`useActiveTooltipDataPoints`,render:a=>D.createElement(A,{width:`100%`,height:400},D.createElement(v,{data:r},D.createElement(f,{data:y,dataKey:`pv`}),D.createElement(f,{data:k,dataKey:`uv`}),D.createElement(u,{data:i,dataKey:`amt`}),D.createElement(m,{dataKey:`name`,allowDuplicatedCategory:!1}),D.createElement(g,null),D.createElement(o,null),D.createElement(c,a))),args:S(w)},N=[`UseActiveTooltipDataPoints`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'useActiveTooltipDataPoints',
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={pageData}>
          <Area data={dataPv} dataKey="pv" />
          <Area data={dataUv} dataKey="uv" />
          <Line data={dataAmt} dataKey="amt" />
          <XAxis dataKey="name" allowDuplicatedCategory={false} />
          <YAxis />
          <Legend />
          <Tooltip {...args} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: getStoryArgsFromArgsTypesObject(TooltipArgs)
}`,...M.parameters?.docs?.source}}}})))()}P();export{M as UseActiveTooltipDataPoints,N as __namedExportsOrder,O as default};