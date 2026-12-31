import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as l,j as o}from"./zIndexSlice-Dai-XJdE.js";import{c,s}from"./tooltipContext-Bt6zjwp6.js";import{i,n as e,r,t as u}from"./PieChart-D5e2sget.js";import{r as d,t as f}from"./Page-C-AoOFnq.js";import{n as p,t as m}from"./utils-CM7sTEwt.js";var h;function g(){return(g=n((()=>{h={fill:{description:`The fill color.`,control:{type:`color`},table:{type:{summary:`string`},category:`Style`}},stroke:{description:`The stroke color.`,control:{type:`color`},table:{type:{summary:`string`},category:`Style`}}}})))()}var _,v,y,b,x;function S(){return(S=n((()=>{_=a(t()),c(),i(),e(),o(),p(),f(),g(),v={argTypes:h,component:s},y=[`#0088FE`,`#00C49F`,`#FFBB28`,`#FF8042`,`red`,`pink`,`url(#pattern-checkers)`],b={render:a=>_.createElement(l,{width:`100%`,height:400},_.createElement(u,null,_.createElement(`defs`,null,_.createElement(`pattern`,{id:`pattern-checkers`,x:`0`,y:`0`,width:`10`,height:`10`,patternUnits:`userSpaceOnUse`},_.createElement(`rect`,{x:`0`,width:`5`,height:`5`,y:`0`}),_.createElement(`rect`,{x:`100`,width:`5`,height:`5`,y:`100`}))),_.createElement(r,{data:d,dataKey:`uv`,label:!0},d.map((n,t)=>_.createElement(s,{key:`cell-pie-${n.pv}-${n.uv}`,fill:y[t],...a}))))),args:m(h)},x=[`API`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const surfaceDimension = 400;
    return <ResponsiveContainer width="100%" height={surfaceDimension}>
        <PieChart>
          <defs>
            <pattern id="pattern-checkers" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <rect x="0" width="5" height="5" y="0" />
              <rect x="100" width="5" height="5" y="100" />
            </pattern>
          </defs>
          <Pie data={pageData} dataKey="uv" label>
            {pageData.map((entry, index) => <Cell key={\`cell-pie-\${entry.pv}-\${entry.uv}\`} fill={COLORS[index]} {...args} />)}
          </Pie>
        </PieChart>
      </ResponsiveContainer>;
  },
  args: getStoryArgsFromArgsTypesObject(CellArgs)
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as API,x as __namedExportsOrder,v as default};