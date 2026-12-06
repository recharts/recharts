import{R as r}from"./iframe-BAckiTda.js";import{R as c}from"./zIndexSlice-DOqIufn7.js";import{C as d}from"./ComposedChart-0hWRpe80.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-kWCbbhxN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-WqViQFR_.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-LAPAyUXX.js";import"./index-CgTADvBe.js";import"./index-DV-H2wQv.js";import"./RechartsWrapper-BH2cVUyB.js";import"./axisSelectors-B3ylXVVk.js";import"./polarAxisSelectors-DEb0SWw8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-pAgp6x_N.js";import"./index-CKDHvBaB.js";import"./index-blGy-L0b.js";import"./renderedTicksSlice-DAVTJXnS.js";import"./index-DPoXaP3G.js";import"./fillDefinitions-BZfr1IQP.js";import"./CartesianChart-C9ZI-Hfs.js";import"./chartDataContext-C0X2dBp9.js";import"./CategoricalChart-9X-Hfb3f.js";import"./getRadiusAndStrokeWidthFromDot-9Y1NkBtK.js";import"./Layer-Ce-q_0cF.js";import"./dataEntryStyles-D7iE0KeG.js";import"./Label-DRp-kao9.js";import"./Text-CM3OYNiJ.js";import"./ZIndexLayer-DEzqFT7w.js";import"./ActivePoints-sKK9X9cN.js";import"./Dot-BzqnOjAe.js";import"./types-CY4_E38V.js";import"./activeStyles-BnxkXxtt.js";import"./useAnimationId-BbRg3YYd.js";import"./Symbols-BgQr43qa.js";import"./symbol-QjAZZsrO.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-3EsDPb3m.js";import"./ActiveShapeUtils-Bio7WX5t.js";import"./Curve-Cqd3BgyI.js";import"./step-DJo2zI0j.js";import"./useZoomAwareAnimation-7rDsfFb1.js";import"./useEffectiveDataKey-BSDEqaq8.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
