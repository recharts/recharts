import{R as r}from"./iframe-DX1C031P.js";import{R as c}from"./zIndexSlice-ClgxFEjK.js";import{C as d}from"./ComposedChart-CHoQxLTv.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DXYrdAzv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Do2sCwWs.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C6eERoWM.js";import"./index-CEKXG0_t.js";import"./index-eMfV3nUA.js";import"./RechartsWrapper-BUMEj2zl.js";import"./axisSelectors-CEI7oiQA.js";import"./polarAxisSelectors-DlE1RMO-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-3l5KI9z8.js";import"./index-74kwM8Uf.js";import"./renderedTicksSlice-DmjfKYNA.js";import"./index-D2aMILWy.js";import"./fillDefinitions-BJIVAvqa.js";import"./CartesianChart-DLJKxMgv.js";import"./chartDataContext-DeBPoQjo.js";import"./CategoricalChart-DKvmrdoN.js";import"./getRadiusAndStrokeWidthFromDot-D0LAEcsi.js";import"./Layer-DyYN9Jbv.js";import"./dataEntryStyles-BDo1UwOH.js";import"./Label-D5jcQE2Y.js";import"./Text-Dhkt1ePX.js";import"./ZIndexLayer-Gqzmj7X0.js";import"./ActivePoints-CaWuJbIJ.js";import"./Dot-SQ5C3fcx.js";import"./types-CoAU7pAj.js";import"./activeStyles-Cmjd_HAr.js";import"./useAnimationId-QzzsaYWI.js";import"./Symbols-CVz-ojDl.js";import"./symbol-BB_di9zJ.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-vc6bJ_l3.js";import"./ActiveShapeUtils-D-IGAWqu.js";import"./Curve-CPyclN1-.js";import"./step-BKIP4o3w.js";import"./useEffectiveDataKey-D4Uk7g0U.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
