import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cv1snl0U.js";import{A as r,j as i}from"./zIndexSlice-DSKZ2-Lu.js";import{c as a,s as o}from"./tooltipContext-CwZJnMTX.js";import{i as s,n as c,r as l,t as u}from"./PieChart-B_lm_p-H.js";import{r as d,t as f}from"./Page-D0Qqgs0_.js";import{n as p,t as m}from"./utils-CtSwg1bo.js";var h;function g(){return(g=t((()=>{h={fill:{description:`The fill color.`,control:{type:`color`},table:{type:{summary:`string`},category:`Style`}},stroke:{description:`The stroke color.`,control:{type:`color`},table:{type:{summary:`string`},category:`Style`}}}})))()}var _,v,y,b,x;function S(){return(S=t((()=>{_=e(n()),a(),s(),c(),i(),p(),f(),g(),v={argTypes:h,component:o},y=[`#0088FE`,`#00C49F`,`#FFBB28`,`#FF8042`,`red`,`pink`,`url(#pattern-checkers)`],b={render:e=>_.createElement(r,{width:`100%`,height:400},_.createElement(u,null,_.createElement(`defs`,null,_.createElement(`pattern`,{id:`pattern-checkers`,x:`0`,y:`0`,width:`10`,height:`10`,patternUnits:`userSpaceOnUse`},_.createElement(`rect`,{x:`0`,width:`5`,height:`5`,y:`0`}),_.createElement(`rect`,{x:`100`,width:`5`,height:`5`,y:`100`}))),_.createElement(l,{data:d,dataKey:`uv`,label:!0},d.map((t,n)=>_.createElement(o,{key:`cell-pie-${t.pv}-${t.uv}`,fill:y[n],...e}))))),args:m(h)},x=[`API`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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