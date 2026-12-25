import{R as r}from"./iframe-B8K5TGVf.js";import{R as c}from"./zIndexSlice-Dm1PeB5d.js";import{C as d}from"./ComposedChart-R5Ah94tc.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-B1pa21Qk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BqpmiFMQ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DTLU8d0l.js";import"./index-DztpEJVw.js";import"./index--5X5Mk3I.js";import"./RechartsWrapper-dyBN5JRx.js";import"./axisSelectors-yGGsPPjv.js";import"./polarAxisSelectors-RdKZ2bgV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bs_lzA0t.js";import"./index-C7B7t0Od.js";import"./renderedTicksSlice-Co3MEcFE.js";import"./index-CZyOGYEs.js";import"./fillDefinitions-CqjkL4pE.js";import"./CartesianChart-DSi_uy9A.js";import"./chartDataContext-CHkvAPdG.js";import"./CategoricalChart-CDio158j.js";import"./once-Cymp7K-m.js";import"./Layer-Dtyy9AVe.js";import"./dataEntryStyles-DyEfE3cN.js";import"./Label-B0iI_K9M.js";import"./Text-BY3GIKpc.js";import"./ZIndexLayer-Dlp8wsDm.js";import"./ActivePoints-DUK2x3RV.js";import"./Dot-CoIVM5hI.js";import"./types-RFBL23gm.js";import"./Symbols-Mud6qKah.js";import"./symbol-BqeRe12x.js";import"./path-BBMZd4YL.js";import"./activeStyles-DWNI9Wv_.js";import"./useAnimationId-CZHFF4Hh.js";import"./SetGraphicalItem-DtPRIfzU.js";import"./useIsDotOffScreen-CCbktMb1.js";import"./ActiveShapeUtils-Bn67IvqX.js";import"./Curve-CToKVh8o.js";import"./step-Bd-yfElB.js";import"./useEffectiveDataKey-k9gzKMYx.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
