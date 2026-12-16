import{R as e}from"./iframe-CZyZ8wS_.js";import{C as s}from"./ChartSizeDimensions-Bvcm7y22.js";import{R as i}from"./zIndexSlice-BZ7ZFN1r.js";import{C as m}from"./ComposedChart-DYc9H6j0.js";import{p as d}from"./Page-Cj8EiXz7.js";import{L as p}from"./Line-YOAEQvfA.js";import{X as c}from"./XAxis-D884mzYD.js";import{Y as l}from"./YAxis-dzogw_Yg.js";import{L as g}from"./Legend-6lHTue2u.js";const C={docs:{autodocs:!1},parameters:{docs:{source:{type:"code"}}}},r={render:o=>e.createElement(i,{...o},e.createElement(m,{data:d},e.createElement(s,null),e.createElement(p,{dataKey:"pv"}),e.createElement(c,{dataKey:"name"}),e.createElement(l,null),e.createElement(g,null))),args:{width:"100%",height:400}},u=["WithAxesAndLegendAndResponsive"];var t,n,a;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer {...args}>
        <ComposedChart data={pageData}>
          <ChartSizeDimensions />
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400
  }
}`,...(a=(n=r.parameters)==null?void 0:n.docs)==null?void 0:a.source}}};const _=Object.freeze(Object.defineProperty({__proto__:null,WithAxesAndLegendAndResponsive:r,__namedExportsOrder:u,default:C},Symbol.toStringTag,{value:"Module"}));export{_ as C,r as W};
