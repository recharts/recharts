import{R as t}from"./iframe-B_NmAODX.js";import{R as p}from"./zIndexSlice-ClRJZ3Mt.js";import{C as m}from"./ComposedChart-BXsAgxBb.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-D_3Dzgg4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk4uZvN4.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BBBcIDzG.js";import"./index-B-Gs1CZ-.js";import"./index-CPJTj4mT.js";import"./RechartsWrapper-BEpoXhiC.js";import"./axisSelectors-SV2IKpms.js";import"./polarAxisSelectors-ChBMfYOY.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-73QvUf73.js";import"./index-D-3roin6.js";import"./index-DENQp1kg.js";import"./renderedTicksSlice-DNNdiXWj.js";import"./index-yaJk9E-N.js";import"./fillDefinitions-w-Y0wSDQ.js";import"./CartesianChart-BPbP_yBa.js";import"./chartDataContext-D2D7aX4n.js";import"./CategoricalChart-BuV-yIqY.js";import"./getRadiusAndStrokeWidthFromDot-DZQ0qFJq.js";import"./Layer-BEMo-E78.js";import"./dataEntryStyles-CiwmXCqG.js";import"./Label-BJsND3OJ.js";import"./Text-1l6lXAfF.js";import"./ZIndexLayer-BQu19ELK.js";import"./ActivePoints-DTsJYmMu.js";import"./Dot-CUiZViY2.js";import"./types--ZMhxn0l.js";import"./activeStyles-BWi4cPw7.js";import"./useAnimationId-Dd8zO8vN.js";import"./Symbols-DlHKEV7_.js";import"./symbol-GjD_mDXz.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BIfHOcTv.js";import"./ActiveShapeUtils-B8KYFem6.js";import"./Curve-Dpa6MVyB.js";import"./step-8LPK0Qfu.js";import"./useZoomAwareAnimation-CkhF_NyA.js";import"./useEffectiveDataKey-CrzFZ-dC.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
