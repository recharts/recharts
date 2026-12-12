import{R as r}from"./iframe-Coh2daSF.js";import{R as c}from"./zIndexSlice-CTLgbOx6.js";import{C as d}from"./ComposedChart-Dsfz1IlF.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C0BwEJQu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CNkz4q-Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B4f-Bf_D.js";import"./index-CaEEjYO8.js";import"./index-BU-uV1-i.js";import"./RechartsWrapper--R8UUSkf.js";import"./axisSelectors-CcSSoEnm.js";import"./polarAxisSelectors-C-PPvHM4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-ChPDgilY.js";import"./index-D5ZLIUCc.js";import"./renderedTicksSlice-DB3aPB9s.js";import"./index-BE1XMJXq.js";import"./fillDefinitions-B4BnHVAu.js";import"./CartesianChart-_9LUC2wB.js";import"./chartDataContext-X4s7SDTi.js";import"./CategoricalChart-C04tMoOL.js";import"./getRadiusAndStrokeWidthFromDot-BlbbG9LI.js";import"./Layer-BbW8LBgd.js";import"./dataEntryStyles-B_JgB1d8.js";import"./Label-CYnOQcQw.js";import"./Text-C6Yz5blP.js";import"./ZIndexLayer-J7jvdPQ_.js";import"./ActivePoints-DU6jHj-3.js";import"./Dot-BuAMXy92.js";import"./types-C0CyjA0L.js";import"./activeStyles-PRuRk4Ir.js";import"./useAnimationId-B3rBQwEv.js";import"./Symbols-BLrxLbQj.js";import"./symbol-o4Ndfbwm.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-k9H-cwHX.js";import"./ActiveShapeUtils-j5a4dvfO.js";import"./Curve-4zTV4yUo.js";import"./step-BwB6tEEq.js";import"./useEffectiveDataKey-BgEBuEvt.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
