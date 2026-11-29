import{R as r}from"./iframe-DhOEC_qw.js";import{R as c}from"./zIndexSlice-CzLE3Qe9.js";import{C as d}from"./ComposedChart-BppTBg3a.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-_GyEEnvh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-h0ODYirK.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-LSuXxbIj.js";import"./index-Cv71of_I.js";import"./index-BCqwfwVx.js";import"./RechartsWrapper-B-GT3Kv8.js";import"./axisSelectors-qpFC53ZA.js";import"./polarAxisSelectors-58FKv77D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CHenngTY.js";import"./index-COKKf_k6.js";import"./index-CO4jyV9L.js";import"./renderedTicksSlice-CkhHIjKk.js";import"./index-DCT0vr9A.js";import"./fillDefinitions-BHHe33OW.js";import"./CartesianChart-Du4vGCFw.js";import"./chartDataContext-BhOs5_ne.js";import"./CategoricalChart-CWTi5mmU.js";import"./getRadiusAndStrokeWidthFromDot-IYzHeFXX.js";import"./Layer-Djz-EMaP.js";import"./dataEntryStyles-DIQT1m5g.js";import"./Label-DEWlbn3W.js";import"./Text-Cq1QuCI3.js";import"./ZIndexLayer-DOI9JIsU.js";import"./ActivePoints-DOb95ZiL.js";import"./Dot-Yt0gEtzo.js";import"./types-C0kFfdZ0.js";import"./activeStyles-Knw5fXj9.js";import"./useAnimationId-By9WiNax.js";import"./Symbols-Bu6LC_GK.js";import"./symbol-CtdI88sD.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D4wuaFcB.js";import"./ActiveShapeUtils-D0OeAS02.js";import"./Curve-B4gKL_D4.js";import"./step-6-ZrsYxx.js";import"./useEffectiveDataKey-DK5-xzcN.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
