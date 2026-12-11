import{R as r}from"./iframe-Dyt_QbkA.js";import{R as c}from"./zIndexSlice-DNxkzd79.js";import{C as d}from"./ComposedChart-BNpdryK0.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C4_bsOHt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DEUFXFpP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DDiQhSLi.js";import"./index-DDeEtdT1.js";import"./index-BVxPVNDb.js";import"./RechartsWrapper-40v_iH86.js";import"./axisSelectors-sKzdmKaU.js";import"./polarAxisSelectors-BBUS-fCO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DrYbbaru.js";import"./index-CGMCBYBl.js";import"./renderedTicksSlice-bnzsxvbl.js";import"./index-CV3VEnRW.js";import"./fillDefinitions-DvXcEfYo.js";import"./CartesianChart-C1va3cOc.js";import"./chartDataContext-c59IpMHB.js";import"./CategoricalChart-oVW5zCI5.js";import"./getRadiusAndStrokeWidthFromDot-BGRA7K3y.js";import"./Layer-B4EOol-W.js";import"./dataEntryStyles-CHYNEsgq.js";import"./Label-CJ4GZIlc.js";import"./Text-kSJ17DqL.js";import"./ZIndexLayer-Buy5B2c2.js";import"./ActivePoints-DhVxQilR.js";import"./Dot-CWMLEmFl.js";import"./types-DbFCsF4M.js";import"./activeStyles-DfIK1zsw.js";import"./useAnimationId-Bf4fdX0M.js";import"./Symbols-BYYTdVJT.js";import"./symbol-f7WYSxOv.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D9IzQ4no.js";import"./ActiveShapeUtils-BD-XIS_J.js";import"./Curve-BSqB1_PG.js";import"./step-D-wSg3ld.js";import"./useEffectiveDataKey-BBsNh3E2.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
