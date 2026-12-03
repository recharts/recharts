import{R as r}from"./iframe-DOiK2aPI.js";import{R as c}from"./zIndexSlice-By14QTQN.js";import{C as d}from"./ComposedChart-FE1pEU3E.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DpKHeegB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-puZZcn8z.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BkNLaEqt.js";import"./index-a6zC5OwM.js";import"./index-VwKEcnBk.js";import"./RechartsWrapper-CXmxJ01Y.js";import"./axisSelectors-VDqjMCQk.js";import"./polarAxisSelectors-BWCQx1Pb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-NPX7j2Zh.js";import"./index-qnKRFQGB.js";import"./index-CDBP0q5u.js";import"./renderedTicksSlice-Cy7BrhpN.js";import"./index-BkEDgzZL.js";import"./fillDefinitions-NOYTCYdM.js";import"./CartesianChart-CDA2w9kd.js";import"./chartDataContext-PiLdeGcB.js";import"./CategoricalChart-DV2liegb.js";import"./getRadiusAndStrokeWidthFromDot-BwaRAqvL.js";import"./Layer-D3q8lgri.js";import"./dataEntryStyles-VMmwkDtE.js";import"./Label-BkSLrTd_.js";import"./Text-DHER5hyi.js";import"./ZIndexLayer-DGfPxYSf.js";import"./ActivePoints-CnTxrG9E.js";import"./Dot-DBpwOLYv.js";import"./types-DOOZrly5.js";import"./activeStyles-DC46qW-Y.js";import"./useAnimationId-CIshetnU.js";import"./Symbols-B4W48Arf.js";import"./symbol-CWfKnGqX.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CCm3jmNd.js";import"./ActiveShapeUtils-DXoSsRld.js";import"./Curve-DE7tAGs_.js";import"./step-pgFilF3a.js";import"./useZoomAwareAnimation-D6Z0PDVN.js";import"./useEffectiveDataKey-CTi6BF4v.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
