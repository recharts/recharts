import{R as r}from"./iframe-CYFIe4tD.js";import{R as c}from"./zIndexSlice-CG0sX3ml.js";import{C as d}from"./ComposedChart-BKe8Ck3L.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Bv6kIkeI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvf6u4iH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DrW3OAnX.js";import"./index-COlaV7qw.js";import"./index-CeI8faIb.js";import"./RechartsWrapper-OqCLKgkx.js";import"./axisSelectors-CpdLDc9O.js";import"./polarAxisSelectors-Bj_8FJXQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-deHUUNdh.js";import"./index-DSJqWiA3.js";import"./index-C5jcEFJF.js";import"./renderedTicksSlice-FSWJsOHy.js";import"./index-DGj9hRG8.js";import"./fillDefinitions-BS2X8NWF.js";import"./CartesianChart-BqWt0n-0.js";import"./chartDataContext-DqyrBkFh.js";import"./CategoricalChart-DdlM8oa0.js";import"./getRadiusAndStrokeWidthFromDot-DgLAOOqQ.js";import"./Layer-B4y4v-ZT.js";import"./dataEntryStyles-CrwY52iw.js";import"./Label-3IqGK7iD.js";import"./Text-BjgIYOV_.js";import"./ZIndexLayer-B4qIKRtR.js";import"./ActivePoints-CzeLxKUg.js";import"./Dot-W80qS6Gd.js";import"./types-h62VxKLy.js";import"./activeStyles-DHQEIbpQ.js";import"./useAnimationId-CpBPCky0.js";import"./Symbols-DgVjYQY9.js";import"./symbol-DjBchws_.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-IuE7p9i9.js";import"./ActiveShapeUtils-DctCeBwj.js";import"./Curve-C4Nk2vOm.js";import"./step-D2zlqB9u.js";import"./useZoomAwareAnimation-mKMQigYm.js";import"./useEffectiveDataKey-D-Yp8UKF.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
