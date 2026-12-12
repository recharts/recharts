import{R as t}from"./iframe-DDjgvGDu.js";import{R as p}from"./zIndexSlice-l9tQQkZC.js";import{C as m}from"./ComposedChart-BxoVadgH.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-C3R7SH8K.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DnIx90jR.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-gB1Nwn4A.js";import"./index-DXWmuA6-.js";import"./index-nqrilFkd.js";import"./RechartsWrapper-ludMHC1A.js";import"./axisSelectors-XcfsjEwO.js";import"./polarAxisSelectors-V1eX2Oo1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D0-t3_2G.js";import"./index-Ba9qZBGt.js";import"./renderedTicksSlice-41aesmtz.js";import"./index-zZiEoUxx.js";import"./fillDefinitions-oHiZM5Vd.js";import"./CartesianChart-V9InkQiq.js";import"./chartDataContext-DXLGOjjP.js";import"./CategoricalChart-C1A8ecHy.js";import"./getRadiusAndStrokeWidthFromDot-DGgXiOXz.js";import"./Layer-COk-ZNrY.js";import"./dataEntryStyles-CGcADouC.js";import"./Label-BtSI0x-2.js";import"./Text-BgcXQfyD.js";import"./ZIndexLayer-D6-mgljF.js";import"./ActivePoints-Cl9mrvBp.js";import"./Dot-D4JEhsWs.js";import"./types-F3FTJl7o.js";import"./activeStyles-4H7xa1xa.js";import"./useAnimationId-BbuQQNM0.js";import"./Symbols-ByOjFBpq.js";import"./symbol-BIoNoTzn.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CANbqAgc.js";import"./ActiveShapeUtils-Cls8V_Gi.js";import"./Curve-CGuW7V0x.js";import"./step-34f8S-bv.js";import"./useEffectiveDataKey-Deu4X_-x.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
