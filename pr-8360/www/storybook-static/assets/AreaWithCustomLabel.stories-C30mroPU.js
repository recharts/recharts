import{R as r}from"./iframe-C2-Lx8ko.js";import{R as c}from"./zIndexSlice-Cs56HYfn.js";import{C as d}from"./ComposedChart-cnyZkC-J.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-48m6Xz9H.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sQieaX07.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Bc5MAE-2.js";import"./index-BipzMehX.js";import"./index-ulsjqbtY.js";import"./RechartsWrapper-CoMA8JzY.js";import"./axisSelectors-CfPNsV3J.js";import"./polarAxisSelectors-WBuKtnbw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Civ1jxDW.js";import"./index-BVQxqir8.js";import"./index-CNYKzeuz.js";import"./renderedTicksSlice-BgvKdJoL.js";import"./index-4S5krY8b.js";import"./fillDefinitions-ZrLaWAi1.js";import"./CartesianChart-CtiFKSR2.js";import"./chartDataContext-DOIsUDkG.js";import"./CategoricalChart-C07jsRvD.js";import"./getRadiusAndStrokeWidthFromDot-BEfRskC4.js";import"./Layer-DP-Bkfcq.js";import"./dataEntryStyles-CLYvOTtX.js";import"./Label-BTc3_6lN.js";import"./Text-G3lievnl.js";import"./ZIndexLayer-2QxLUTcE.js";import"./ActivePoints-DKJpcjUa.js";import"./Dot-BIYi_Ftr.js";import"./types-CH6u5SkL.js";import"./activeStyles-BS5qbdQg.js";import"./useAnimationId-DO1JSI5-.js";import"./Symbols-y-zi6y42.js";import"./symbol-CR2JSFRK.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-3rULPV0F.js";import"./ActiveShapeUtils-D2yr2MmE.js";import"./Curve-CyFGaLv3.js";import"./step-CSEV5oPD.js";import"./useEffectiveDataKey-5plEEUpQ.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
