import{R as r}from"./iframe-B0vB2GFr.js";import{R as c}from"./zIndexSlice-8LVCbFld.js";import{C as d}from"./ComposedChart-BgWQqNRF.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BvwYdkFc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVy6H5Mt.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C4TS4EUA.js";import"./index-BpTV6Z6e.js";import"./index-B-gE_MHi.js";import"./RechartsWrapper-D1pwYSxC.js";import"./axisSelectors-Bx73eD81.js";import"./polarAxisSelectors-xYgq6_b8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CCAJ90hN.js";import"./index-C-hg7tso.js";import"./renderedTicksSlice-B1acdyka.js";import"./index-CS3JiSPA.js";import"./fillDefinitions-DFB8gCl-.js";import"./CartesianChart-C7lOCfkD.js";import"./chartDataContext-DMfgXr4D.js";import"./CategoricalChart-C8vDCul_.js";import"./once-Cymp7K-m.js";import"./Layer-EI-c3BN7.js";import"./dataEntryStyles-ArRJ0hqR.js";import"./Label-Y7ntQSZI.js";import"./Text-BJPWTulq.js";import"./ZIndexLayer-Dwo66ks6.js";import"./ActivePoints-BDbv6h-5.js";import"./Dot-G8z0diYH.js";import"./types-f5CHZZse.js";import"./Symbols-BxpefH4i.js";import"./symbol-BaVgvfVY.js";import"./path-BBMZd4YL.js";import"./activeStyles-CZHp5ANF.js";import"./useAnimationId-CDFZrKwl.js";import"./SetGraphicalItem-Ctw_26P0.js";import"./useIsDotOffScreen-DiaH4ay3.js";import"./zoomAnimationRegistry-D8HdMfk2.js";import"./ActiveShapeUtils-I0cOe8uZ.js";import"./Curve-B6uB1pSX.js";import"./step-D8zVBPrS.js";import"./useEffectiveDataKey-CZ60B-aK.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
