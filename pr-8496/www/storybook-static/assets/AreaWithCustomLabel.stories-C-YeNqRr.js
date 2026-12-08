import{R as r}from"./iframe-C_6BDJOA.js";import{R as c}from"./zIndexSlice-DiLkWL0U.js";import{C as d}from"./ComposedChart-DoEq2iYz.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-3gIupFJS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De88cT5C.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DCoCIxcG.js";import"./index-BTkRzgzL.js";import"./index-DNbLWeIT.js";import"./RechartsWrapper-CYM287mw.js";import"./axisSelectors-ZzaxnRG9.js";import"./polarAxisSelectors-CgEMcRpg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-COo-5mUm.js";import"./index-CJq-pEsS.js";import"./index-CGjq_sgr.js";import"./renderedTicksSlice-1dKL1LxD.js";import"./index-Dw6pRj_L.js";import"./fillDefinitions-JZCbMWbG.js";import"./CartesianChart-i7Ih79-y.js";import"./chartDataContext-C_d4Ue9W.js";import"./CategoricalChart-Ba61VNO_.js";import"./getRadiusAndStrokeWidthFromDot-Ck5XpWEY.js";import"./Layer-B0vt_DHR.js";import"./dataEntryStyles-BvwWeU3f.js";import"./Label-DrsLfH4m.js";import"./Text-BPlTzEdv.js";import"./ZIndexLayer-BZ9ItaCV.js";import"./ActivePoints-KWZJ0yfF.js";import"./Dot-CugENm2B.js";import"./types-CldzI1so.js";import"./activeStyles-DbGvNQUm.js";import"./useAnimationId-Ba0--UMm.js";import"./Symbols-CBYUI5G4.js";import"./symbol-KpAeN-gE.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BFLAM1ml.js";import"./ActiveShapeUtils-B5_sFJuT.js";import"./Curve-CzYLqnGI.js";import"./step-PjvSxoOB.js";import"./useZoomAwareAnimation-BXnmmtrF.js";import"./useEffectiveDataKey-BrdScKwN.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
