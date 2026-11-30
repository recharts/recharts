import{R as t}from"./iframe-DqraAks0.js";import{R as p}from"./zIndexSlice-Blm_TMyY.js";import{C as m}from"./ComposedChart-BroEZQ5h.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-B5OLyfIB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BYeVhfqY.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-iTSD1S56.js";import"./index-EfD0OZZ3.js";import"./index-lcLgT5Pq.js";import"./RechartsWrapper-obOlEuH2.js";import"./axisSelectors-CCC7Hu4e.js";import"./polarAxisSelectors-zGlp8wDm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CDqYoIuw.js";import"./index-CGgMeqnx.js";import"./index-wujzHMhW.js";import"./renderedTicksSlice-T37M37la.js";import"./index-BL5q_wRP.js";import"./fillDefinitions-CcoJm0Cm.js";import"./CartesianChart-CRRmmOyH.js";import"./chartDataContext-BfFCUtRM.js";import"./CategoricalChart-C9Jr0po6.js";import"./getRadiusAndStrokeWidthFromDot-B8st42hi.js";import"./Layer-DYgzFuoi.js";import"./dataEntryStyles-Caawyse6.js";import"./Label-E2PT4LoH.js";import"./Text-ClL5fwSz.js";import"./ZIndexLayer-DbjhYGjQ.js";import"./ActivePoints-BioT8tD1.js";import"./Dot-B1niXcDT.js";import"./types-CDRKulwp.js";import"./activeStyles-BnxtKS62.js";import"./useAnimationId-Cqt5VAhB.js";import"./Symbols-CsBfR5ZX.js";import"./symbol-WssPSgRy.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CbJsD981.js";import"./ActiveShapeUtils-tWE7BpBW.js";import"./Curve-BF3F2Ocn.js";import"./step-CdB-OfyY.js";import"./useEffectiveDataKey-UGm--J5I.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
