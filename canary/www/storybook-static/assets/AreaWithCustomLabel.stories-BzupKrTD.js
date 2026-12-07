import{R as r}from"./iframe-BVdCKZku.js";import{R as c}from"./zIndexSlice-CO_nUGIK.js";import{C as d}from"./ComposedChart-Br3ZJgm_.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-AOIKAOoP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfkkG09j.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Bb6Ef8LR.js";import"./index-DYdmZDxk.js";import"./index-yKtNWIn0.js";import"./RechartsWrapper-BUovC0-P.js";import"./axisSelectors-Z4cUWYO0.js";import"./polarAxisSelectors-BUFR-vLK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqgpFQsL.js";import"./index-Crdy0MWb.js";import"./index-DKIp_5IQ.js";import"./renderedTicksSlice-DiBQlYUc.js";import"./index-D_uLUPvZ.js";import"./fillDefinitions-Dx6wMrnC.js";import"./CartesianChart-DmCkMRy0.js";import"./chartDataContext-Bd8LXhAI.js";import"./CategoricalChart-BESKUr_9.js";import"./getRadiusAndStrokeWidthFromDot-B8gow6a8.js";import"./Layer-DHDG8iMv.js";import"./dataEntryStyles-CSLewjLV.js";import"./Label-8YutG7Ne.js";import"./Text-BiT9ta0t.js";import"./ZIndexLayer-BZxW5GlQ.js";import"./ActivePoints-D4HYifTh.js";import"./Dot-CPVm8YRx.js";import"./types-DuXLGCKG.js";import"./activeStyles-BRIpv1V1.js";import"./useAnimationId-BpQP448V.js";import"./Symbols-B4DK3xWc.js";import"./symbol-DYkFeodC.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BnfWv_oH.js";import"./ActiveShapeUtils-BQSjjBpt.js";import"./Curve-CooBaIS8.js";import"./step-jyEXphYK.js";import"./useZoomAwareAnimation-DF9RBbWp.js";import"./useEffectiveDataKey-CEZsmprs.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
