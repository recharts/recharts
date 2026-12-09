import{R as t}from"./iframe-Duadgy9c.js";import{R as p}from"./zIndexSlice-YHdPWa9w.js";import{C as m}from"./ComposedChart-Cr0K6mYb.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-l5D5fjte.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BSpXD4j9.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CkK4qGpA.js";import"./index-DsC9h8b6.js";import"./index-Jcz6kq28.js";import"./RechartsWrapper-CixAe_6G.js";import"./axisSelectors-DIbPO2e0.js";import"./polarAxisSelectors-BlToL2c4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BDbIJgRO.js";import"./index-OFZZUq-6.js";import"./renderedTicksSlice-bNvKWVUW.js";import"./index-C3FiRBfF.js";import"./fillDefinitions-C6HgwBxT.js";import"./CartesianChart-Dt1f-FZ7.js";import"./chartDataContext-CCGeQZby.js";import"./CategoricalChart-D7ydXVNb.js";import"./getRadiusAndStrokeWidthFromDot-CEqcZiXl.js";import"./Layer-TtE_hWzj.js";import"./dataEntryStyles-k1rJNBZr.js";import"./Label-DrrbQ9Xt.js";import"./Text-B0bNrRmT.js";import"./ZIndexLayer-DY_BdW3X.js";import"./ActivePoints-DjxEH_MG.js";import"./Dot-ow2zJlOn.js";import"./types-kQh3k8Ci.js";import"./activeStyles-CKyQssgK.js";import"./useAnimationId-CZ4aGbd6.js";import"./Symbols-72MNJRq_.js";import"./symbol-XB7btxz8.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Buw32p1P.js";import"./ActiveShapeUtils-DPbkBMae.js";import"./Curve-B_OSE1oW.js";import"./step-DfDGhLBD.js";import"./useEffectiveDataKey-B-Wt_SqC.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,et as __namedExportsOrder,tt as default};
