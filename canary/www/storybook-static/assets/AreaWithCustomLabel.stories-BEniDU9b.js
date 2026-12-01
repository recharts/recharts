import{R as r}from"./iframe-fUPHPeot.js";import{R as c}from"./zIndexSlice-Bi1HWF2m.js";import{C as d}from"./ComposedChart-CA6tW70h.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C-ugy6mT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sPBhyWt9.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DO9tceGH.js";import"./index-DRitE_qt.js";import"./index-Bd9nS5bv.js";import"./RechartsWrapper-BUHp55FP.js";import"./axisSelectors-DbPpkJr0.js";import"./polarAxisSelectors-pEEiDLVH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Co9qAk6R.js";import"./index-CL5v_iE4.js";import"./index-DDBKdoaN.js";import"./renderedTicksSlice-oBBOTOqu.js";import"./index-BjlkrRZL.js";import"./fillDefinitions-BsA1pEt5.js";import"./CartesianChart-BMowLeJM.js";import"./chartDataContext-CPYW2B-s.js";import"./CategoricalChart-DogSfifR.js";import"./getRadiusAndStrokeWidthFromDot-B27-jsNX.js";import"./Layer-Beynr2jS.js";import"./dataEntryStyles-Borw-gth.js";import"./Label-Z99l7L3p.js";import"./Text-k2K_vs-Y.js";import"./ZIndexLayer-CYHksv_a.js";import"./ActivePoints-ByPeX4zu.js";import"./Dot-C0aASPg4.js";import"./types-D3e4qLVX.js";import"./activeStyles-C9ZDH7nt.js";import"./useAnimationId-DM0bX0eL.js";import"./Symbols-DraJyb6l.js";import"./symbol-DORWFYgD.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-0nCAtPoo.js";import"./ActiveShapeUtils-CmmNMDeA.js";import"./Curve-wStQI3v_.js";import"./step-Ns7sMvUg.js";import"./useZoomAwareAnimation-sAqCjt1x.js";import"./useEffectiveDataKey-ir7EVmEx.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
