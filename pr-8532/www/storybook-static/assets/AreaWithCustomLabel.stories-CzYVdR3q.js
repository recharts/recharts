import{R as r}from"./iframe-BvGHkup2.js";import{R as c}from"./zIndexSlice-BINtkx3K.js";import{C as d}from"./ComposedChart-BlVa1U95.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-WBNkRnlu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZ4U9fE9.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CBK8kW52.js";import"./index-C0nwlgRz.js";import"./index-C8F4uwsw.js";import"./RechartsWrapper-BGXi_px_.js";import"./axisSelectors-BJT7H4_l.js";import"./polarAxisSelectors-BhwwkUxx.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DieDnYAF.js";import"./index-CNz-YkFC.js";import"./renderedTicksSlice-B_FuVosc.js";import"./index-B4baU4AU.js";import"./fillDefinitions-C3Faix98.js";import"./CartesianChart-eNtA-rs3.js";import"./chartDataContext-d6N_KQt-.js";import"./CategoricalChart-DSb1brjI.js";import"./getRadiusAndStrokeWidthFromDot-DJcUhQXU.js";import"./Layer-CJy1a1aZ.js";import"./dataEntryStyles-BUAx3jRf.js";import"./Label-9aD-kQ5V.js";import"./Text-BZdRNPF_.js";import"./ZIndexLayer-4HYabSFe.js";import"./ActivePoints-CzMksm69.js";import"./Dot-DqJo5T8_.js";import"./types-BceUJtiK.js";import"./activeStyles-BrxISjQj.js";import"./useAnimationId-0S5hWBb2.js";import"./Symbols-lF5ALsrd.js";import"./symbol-DdpJzpT-.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-B4pxlTWY.js";import"./ActiveShapeUtils-CZ0umqyj.js";import"./Curve-DhVnuCuX.js";import"./step-CAqkzHCw.js";import"./useEffectiveDataKey-JZPsWZop.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
