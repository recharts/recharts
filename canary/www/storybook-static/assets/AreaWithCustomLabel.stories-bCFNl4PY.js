import{R as r}from"./iframe-D98k6bIm.js";import{R as c}from"./zIndexSlice-D88k_rIP.js";import{C as d}from"./ComposedChart-D_RTLChE.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-B8D7AXAO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BeyQWYKg.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-ChP1PsUz.js";import"./index-BOPKpUzC.js";import"./index-8BCc9mQ3.js";import"./RechartsWrapper-CwZ0zXPL.js";import"./axisSelectors-CKOg7qfA.js";import"./polarAxisSelectors-DOI2kirs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C29tJ-kj.js";import"./index-BXVkpcXk.js";import"./index-FA5AgYn5.js";import"./renderedTicksSlice-BoG3PKas.js";import"./index-BH1Uw4M-.js";import"./fillDefinitions-CS90pHRi.js";import"./CartesianChart-CJZcx2DI.js";import"./chartDataContext-1OuFdD5l.js";import"./CategoricalChart-BFExA8dO.js";import"./getRadiusAndStrokeWidthFromDot-C5Lf-gmm.js";import"./Layer-BU0rLueH.js";import"./dataEntryStyles-D8vnsfLQ.js";import"./Label-DQD6s4Wq.js";import"./Text-CEVsrOjd.js";import"./ZIndexLayer-DjczkPUs.js";import"./ActivePoints-CoGOYyg1.js";import"./Dot-CvZSbwRw.js";import"./types-8IZlIV_1.js";import"./activeStyles-Dxhmtmcl.js";import"./useAnimationId-Byo8-iB0.js";import"./Symbols-BssnHdJg.js";import"./symbol-Br_G6ht8.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Bac66TNr.js";import"./ActiveShapeUtils-BcoiizyT.js";import"./Curve-BsskNnrd.js";import"./step-DeIqwp85.js";import"./useZoomAwareAnimation-CBHP-rPU.js";import"./useEffectiveDataKey-zHy9MKh0.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
