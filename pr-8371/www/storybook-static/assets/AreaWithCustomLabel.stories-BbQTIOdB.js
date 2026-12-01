import{R as r}from"./iframe-Up88LqYZ.js";import{R as c}from"./zIndexSlice-Bqzv1Vrs.js";import{C as d}from"./ComposedChart-BRIIlsgF.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DTh2DPrq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4Yil-QUk.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DEhFLHS4.js";import"./index-BGe_RtLx.js";import"./index-DjfPzfVK.js";import"./RechartsWrapper-YZWAHoL3.js";import"./axisSelectors-CZobvgA8.js";import"./polarAxisSelectors-DrqEztzP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Cq1Dx5il.js";import"./index-BxPzB5G4.js";import"./index-Dx-DA6zb.js";import"./renderedTicksSlice-DFC_ZSD_.js";import"./index-BPFhjkAq.js";import"./fillDefinitions-8TQ_7ohY.js";import"./CartesianChart-DeouivKB.js";import"./chartDataContext-0Fyhbx96.js";import"./CategoricalChart-BWtUqWMw.js";import"./getRadiusAndStrokeWidthFromDot-Dvd9y3u-.js";import"./Layer-BM2PQyEP.js";import"./dataEntryStyles-BJbRcmSj.js";import"./Label-DXSXJGA_.js";import"./Text-DvWsY1wO.js";import"./ZIndexLayer-BAhFtwe0.js";import"./ActivePoints-DeqYAhxC.js";import"./Dot-B1U2ql5z.js";import"./types-DmRbSPeI.js";import"./activeStyles-BELCiaeB.js";import"./useAnimationId-CfdE7oEX.js";import"./Symbols-tGXfs6Y4.js";import"./symbol-WWZTB1LB.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BpjMToiT.js";import"./ActiveShapeUtils-CCxWQbVQ.js";import"./Curve-CY7Id-qZ.js";import"./step-pJ2KIKCV.js";import"./useZoomAwareAnimation-BmUh89J2.js";import"./useEffectiveDataKey-ffA8vEmV.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
