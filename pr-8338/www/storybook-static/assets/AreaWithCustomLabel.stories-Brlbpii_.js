import{R as r}from"./iframe-DfSnZvuz.js";import{R as c}from"./zIndexSlice-DurhdZTT.js";import{C as d}from"./ComposedChart-BFs9fa_1.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DR1tl1Ws.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dvw24XjR.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BieXJFIZ.js";import"./index-BMXxWAp8.js";import"./index-CzLjO5NR.js";import"./RechartsWrapper-CJ2HrhZ4.js";import"./axisSelectors-D5wubfzI.js";import"./polarAxisSelectors-C0Yk5CNd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Q01JIjvs.js";import"./index-CcJVkiYx.js";import"./index-CGWrVlCd.js";import"./renderedTicksSlice-VvBzwVKH.js";import"./index-B9mWq4io.js";import"./fillDefinitions-X7OEgOmG.js";import"./CartesianChart-DzAxZRQI.js";import"./chartDataContext-C7yJWCEM.js";import"./CategoricalChart-BCsSt40e.js";import"./getRadiusAndStrokeWidthFromDot-_TrPRMVh.js";import"./Layer-B-unh7Kl.js";import"./dataEntryStyles-Dvfl961h.js";import"./Label-3pb1MKpo.js";import"./Text-BE5iEJF9.js";import"./ZIndexLayer-DtkhB6nX.js";import"./ActivePoints-CKTK2rKr.js";import"./Dot-DurokvX_.js";import"./types-Dn5bkPEL.js";import"./activeStyles-CyR7j75i.js";import"./useAnimationId-7U84hqlj.js";import"./Symbols-CYYvGMRm.js";import"./symbol-5uIg1SL5.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Bhb7bUO5.js";import"./ActiveShapeUtils-D-aCjSw5.js";import"./Curve-BO_C5kan.js";import"./step-DVr4hcMm.js";import"./useEffectiveDataKey-W_yl2y27.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
