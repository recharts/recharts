import{R as t}from"./iframe-Up88LqYZ.js";import{R as p}from"./zIndexSlice-Bqzv1Vrs.js";import{C as m}from"./ComposedChart-BRIIlsgF.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DTh2DPrq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4Yil-QUk.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DEhFLHS4.js";import"./index-BGe_RtLx.js";import"./index-DjfPzfVK.js";import"./RechartsWrapper-YZWAHoL3.js";import"./axisSelectors-CZobvgA8.js";import"./polarAxisSelectors-DrqEztzP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Cq1Dx5il.js";import"./index-BxPzB5G4.js";import"./index-Dx-DA6zb.js";import"./renderedTicksSlice-DFC_ZSD_.js";import"./index-BPFhjkAq.js";import"./fillDefinitions-8TQ_7ohY.js";import"./CartesianChart-DeouivKB.js";import"./chartDataContext-0Fyhbx96.js";import"./CategoricalChart-BWtUqWMw.js";import"./getRadiusAndStrokeWidthFromDot-Dvd9y3u-.js";import"./Layer-BM2PQyEP.js";import"./dataEntryStyles-BJbRcmSj.js";import"./Label-DXSXJGA_.js";import"./Text-DvWsY1wO.js";import"./ZIndexLayer-BAhFtwe0.js";import"./ActivePoints-DeqYAhxC.js";import"./Dot-B1U2ql5z.js";import"./types-DmRbSPeI.js";import"./activeStyles-BELCiaeB.js";import"./useAnimationId-CfdE7oEX.js";import"./Symbols-tGXfs6Y4.js";import"./symbol-WWZTB1LB.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BpjMToiT.js";import"./ActiveShapeUtils-CCxWQbVQ.js";import"./Curve-CY7Id-qZ.js";import"./step-pJ2KIKCV.js";import"./useZoomAwareAnimation-BmUh89J2.js";import"./useEffectiveDataKey-ffA8vEmV.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
