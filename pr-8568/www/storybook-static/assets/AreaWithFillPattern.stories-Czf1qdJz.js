import{R as t}from"./iframe-DEas6fpS.js";import{R as p}from"./zIndexSlice-MWESn9F9.js";import{C as m}from"./ComposedChart-DIa4SVq8.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-QefhCwuZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-F8NpnDfT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CLvJL74a.js";import"./index-BLOJjINQ.js";import"./index-CRUbp58Y.js";import"./RechartsWrapper-JMLvsWU7.js";import"./axisSelectors-NbZ0EkNE.js";import"./polarAxisSelectors-BgFespJI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C6GwJ24H.js";import"./index-8YEN9l83.js";import"./renderedTicksSlice-DEEW7Ay9.js";import"./index-BcSQZI0w.js";import"./fillDefinitions-DtE_sLjz.js";import"./CartesianChart-Bj8A3B_5.js";import"./chartDataContext-DXdFnmu9.js";import"./CategoricalChart-DOA4oiwv.js";import"./getRadiusAndStrokeWidthFromDot-C6zsxAyz.js";import"./Layer-CSqO-U2P.js";import"./dataEntryStyles-E0swztJE.js";import"./Label-CH3KyuvF.js";import"./Text-BeNLb5cx.js";import"./ZIndexLayer-ndpfW6su.js";import"./ActivePoints-DHif6F6Q.js";import"./Dot-0GNSiwda.js";import"./types-BYe0rVIi.js";import"./activeStyles-yW4FInR4.js";import"./useAnimationId-BAJiujkJ.js";import"./Symbols-Gur_Howp.js";import"./symbol-C5vU9y1j.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BLCQsxdG.js";import"./ActiveShapeUtils-BA4f5oTZ.js";import"./Curve-DDMZ7kik.js";import"./step-3CULmV0h.js";import"./useEffectiveDataKey-9KXZzITw.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
