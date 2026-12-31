import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as d,j as i}from"./zIndexSlice-Dai-XJdE.js";import{n as e,t as o}from"./Tooltip--Obfbny1.js";import{n as s,t as c}from"./Line-hl4EPgv4.js";import{n as l,t as u}from"./LineChart-BYVg9OeD.js";import{r,t as f}from"./Page-C-AoOFnq.js";import{n as p,t as m}from"./utils-CM7sTEwt.js";import{n as h,t as g}from"./TooltipArgs-BB3U9q1S.js";var _,v,y,b;function x(){return(x=n((()=>{_=a(t()),s(),l(),i(),e(),f(),p(),h(),v={argTypes:g,component:o},y={render:a=>{let[n,t]=[600,300];return _.createElement(d,{width:`100%`,height:t},_.createElement(u,{width:n,height:t,margin:{top:20,right:20,bottom:20,left:20},data:r},_.createElement(c,{dataKey:`uv`}),_.createElement(o,a)))},args:{...m(g),trigger:`hover`,shared:!1,useTranslate3d:!1}},b=[`API`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [surfaceWidth, surfaceHeight] = [600, 300];
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <LineChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={pageData}>
          <Line dataKey="uv" />
          {/* The target component */}
          <Tooltip {...args} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    trigger: 'hover',
    shared: false,
    useTranslate3d: false
  }
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as API,b as __namedExportsOrder,v as default};