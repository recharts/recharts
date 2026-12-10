import{R as r}from"./iframe-Cd3IroW9.js";import{R as c}from"./zIndexSlice-OZxzAI_J.js";import{C as d}from"./ComposedChart-fylfHklR.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CuiMZjHC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CcL6yZxX.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-lNLGqcr8.js";import"./index-BOCrBFrL.js";import"./index-BW7oQl1N.js";import"./RechartsWrapper-DaX_7MM9.js";import"./axisSelectors-u_sVkHV_.js";import"./polarAxisSelectors-g-1zm_33.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dt8EMGkE.js";import"./index-DZxnSg28.js";import"./renderedTicksSlice-6F3og6JS.js";import"./index-ClVqSlcH.js";import"./fillDefinitions-BDm50gdl.js";import"./CartesianChart-_rWp_ydX.js";import"./chartDataContext-DK--kmsR.js";import"./CategoricalChart-B0rBY0ia.js";import"./getRadiusAndStrokeWidthFromDot-DaJ6kJd8.js";import"./Layer-DamsfFTk.js";import"./dataEntryStyles-CRFM24Zt.js";import"./Label-Cug3oAzD.js";import"./Text-CkAAoveM.js";import"./ZIndexLayer-Cr808BZS.js";import"./ActivePoints-GT-v0H2V.js";import"./Dot-CzR2eqHT.js";import"./types-C8Y1cOWE.js";import"./activeStyles-BFEJh4cd.js";import"./useAnimationId-7Vq5ZJlr.js";import"./Symbols-yKhT1X01.js";import"./symbol-Ae2PjjvW.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-fm-Wa8PA.js";import"./ActiveShapeUtils-C1FUChjw.js";import"./Curve-BQLeCiFH.js";import"./step-Bs9WPUpt.js";import"./useEffectiveDataKey-CQFZ5wVa.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
