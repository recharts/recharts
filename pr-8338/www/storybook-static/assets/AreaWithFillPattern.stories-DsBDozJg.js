import{R as t}from"./iframe-DfSnZvuz.js";import{R as p}from"./zIndexSlice-DurhdZTT.js";import{C as m}from"./ComposedChart-BFs9fa_1.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DR1tl1Ws.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dvw24XjR.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BieXJFIZ.js";import"./index-BMXxWAp8.js";import"./index-CzLjO5NR.js";import"./RechartsWrapper-CJ2HrhZ4.js";import"./axisSelectors-D5wubfzI.js";import"./polarAxisSelectors-C0Yk5CNd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Q01JIjvs.js";import"./index-CcJVkiYx.js";import"./index-CGWrVlCd.js";import"./renderedTicksSlice-VvBzwVKH.js";import"./index-B9mWq4io.js";import"./fillDefinitions-X7OEgOmG.js";import"./CartesianChart-DzAxZRQI.js";import"./chartDataContext-C7yJWCEM.js";import"./CategoricalChart-BCsSt40e.js";import"./getRadiusAndStrokeWidthFromDot-_TrPRMVh.js";import"./Layer-B-unh7Kl.js";import"./dataEntryStyles-Dvfl961h.js";import"./Label-3pb1MKpo.js";import"./Text-BE5iEJF9.js";import"./ZIndexLayer-DtkhB6nX.js";import"./ActivePoints-CKTK2rKr.js";import"./Dot-DurokvX_.js";import"./types-Dn5bkPEL.js";import"./activeStyles-CyR7j75i.js";import"./useAnimationId-7U84hqlj.js";import"./Symbols-CYYvGMRm.js";import"./symbol-5uIg1SL5.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Bhb7bUO5.js";import"./ActiveShapeUtils-D-aCjSw5.js";import"./Curve-BO_C5kan.js";import"./step-DVr4hcMm.js";import"./useEffectiveDataKey-W_yl2y27.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
