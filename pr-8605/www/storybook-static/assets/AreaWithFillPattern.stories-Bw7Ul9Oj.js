import{R as t}from"./iframe-BAilciex.js";import{R as p}from"./zIndexSlice-DagSSiT-.js";import{C as m}from"./ComposedChart-ChurZtSX.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BOM7UOc1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4_A0BeTs.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BbFboiwb.js";import"./index-BTpHZZHI.js";import"./index-rt_BXmUi.js";import"./RechartsWrapper-Ch2bY16d.js";import"./axisSelectors-BIMdhP6o.js";import"./polarAxisSelectors-BWVFm6Y9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-rj494WGw.js";import"./index-2do9ICXy.js";import"./renderedTicksSlice-ZsSqWkMc.js";import"./index-B6N9NHmq.js";import"./fillDefinitions-GKwOxyJa.js";import"./CartesianChart-CnP5fDJA.js";import"./chartDataContext-BaZsxMlW.js";import"./CategoricalChart-DBX4V5HS.js";import"./getRadiusAndStrokeWidthFromDot-CanULvsb.js";import"./Layer-h2utceO2.js";import"./dataEntryStyles-C8M6KYbM.js";import"./Label-BRWGHm4N.js";import"./Text-BAL9Oa3Y.js";import"./ZIndexLayer-B31eQkBx.js";import"./ActivePoints-6Q9NbKdw.js";import"./Dot-Dp9tC8bv.js";import"./types-C_jzl5sl.js";import"./activeStyles-C2AfbbZK.js";import"./useAnimationId-u3kBmndQ.js";import"./Symbols-BqWtxczl.js";import"./symbol-BCMnP-XD.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-B3JqC3t7.js";import"./ActiveShapeUtils-TL72HLVZ.js";import"./Curve-DNcl_wEa.js";import"./step-DWSQNUIm.js";import"./useEffectiveDataKey-Clr8vJ8w.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
