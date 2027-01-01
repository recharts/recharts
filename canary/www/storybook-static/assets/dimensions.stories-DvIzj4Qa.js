import{R as e}from"./iframe-CzRqf1VG.js";import{C as s}from"./ChartSizeDimensions-ChgZBUoW.js";import{R as i}from"./zIndexSlice-dm2tYaTO.js";import{C as m}from"./ComposedChart-CezZMhSK.js";import{p as d}from"./Page-Cj8EiXz7.js";import{L as p}from"./Line-Cb6FzxTU.js";import{X as c}from"./XAxis-BqdG6Bkk.js";import{Y as l}from"./YAxis-BTvRRjyM.js";import{L as g}from"./Legend-Ce_yazq6.js";const C={docs:{autodocs:!1},parameters:{docs:{source:{type:"code"}}}},r={render:o=>e.createElement(i,{...o},e.createElement(m,{data:d},e.createElement(s,null),e.createElement(p,{dataKey:"pv"}),e.createElement(c,{dataKey:"name"}),e.createElement(l,null),e.createElement(g,null))),args:{width:"100%",height:400}},u=["WithAxesAndLegendAndResponsive"];var t,n,a;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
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
