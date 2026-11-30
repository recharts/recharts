import{R as t}from"./iframe-BEvvgW77.js";import{R as p}from"./zIndexSlice-C7DadGjn.js";import{C as m}from"./ComposedChart-CuvHFAPN.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-C55rnFIa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-GJAS_6lV.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BClGuuwJ.js";import"./index-DO96BVV9.js";import"./index-BJpzC8Ql.js";import"./RechartsWrapper-DD1Un3lm.js";import"./axisSelectors-y3MwpLwA.js";import"./polarAxisSelectors-COoCAs89.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-vwmZnifg.js";import"./index-CwhWBEZx.js";import"./index-5Yw0zaPq.js";import"./renderedTicksSlice-YvEDv1OQ.js";import"./index-CIVU0P08.js";import"./fillDefinitions-CUgJClzH.js";import"./CartesianChart-DzTcOtgV.js";import"./chartDataContext-DEyqtYhC.js";import"./CategoricalChart-CPSZi1o4.js";import"./getRadiusAndStrokeWidthFromDot-B216TZO3.js";import"./Layer-BMvuTKBf.js";import"./dataEntryStyles-FOLRUB_1.js";import"./Label-CSayUAcR.js";import"./Text-BD-3gfAx.js";import"./ZIndexLayer-NLzQr2jY.js";import"./ActivePoints-DBwTyqIf.js";import"./Dot-BYoIbX10.js";import"./types-BJGsOevm.js";import"./activeStyles-CmeOjfp6.js";import"./useAnimationId-qKZc1l-V.js";import"./Symbols-0KjMUvbw.js";import"./symbol-Cz9g06jV.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-C-OxU9Zn.js";import"./ActiveShapeUtils-B7MT0h-b.js";import"./Curve-BX-_E85U.js";import"./step-Cvn-97Az.js";import"./useZoomAwareAnimation-BxOgVJxF.js";import"./useEffectiveDataKey-C7L66YM4.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,rt as __namedExportsOrder,et as default};
