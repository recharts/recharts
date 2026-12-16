import{R as r}from"./iframe-Dsf4R1hi.js";import{R as c}from"./zIndexSlice-a35ZYKWU.js";import{C as d}from"./ComposedChart-CP-V0_Rj.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area--5FYjriA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DKxul8E3.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bfwdv_rZ.js";import"./index-CWOGwVQG.js";import"./index-BggrnqOE.js";import"./RechartsWrapper-BSmF3N5n.js";import"./axisSelectors-B4NF4FwL.js";import"./polarAxisSelectors-Cy2HG1QH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bn0oCcIa.js";import"./index-JMu7Zzfv.js";import"./renderedTicksSlice-DsCXVOHZ.js";import"./index-DZg2zgug.js";import"./fillDefinitions-DxhV3RLp.js";import"./CartesianChart-DxAKwzeh.js";import"./chartDataContext-DS6bVlIy.js";import"./CategoricalChart-JhkThlb4.js";import"./getMaxDotSize-DDTu7hRd.js";import"./dataEntryStyles-5361uwQc.js";import"./Label-C__drpTz.js";import"./Text-svp2UwyZ.js";import"./ZIndexLayer-CWFzxXlQ.js";import"./Layer-Dn7bSIgO.js";import"./ActivePoints-Ce9oseyZ.js";import"./Dot-VAyyb7EV.js";import"./types-strryqAR.js";import"./Symbols-9U-snZh5.js";import"./symbol-DVIr4Ff8.js";import"./path-BBMZd4YL.js";import"./activeStyles-CZGcldC2.js";import"./useAnimationId-cXl8wPCF.js";import"./SetGraphicalItem-C32F-IcU.js";import"./ActiveShapeUtils-BliNFkgc.js";import"./Curve-BLFEmlu-.js";import"./step-mbvGwLwX.js";import"./useEffectiveDataKey-BUYvxRNY.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
