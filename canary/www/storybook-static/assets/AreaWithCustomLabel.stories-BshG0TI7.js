import{R as r}from"./iframe-P4KFXABU.js";import{R as c}from"./zIndexSlice-BXhKp_Ai.js";import{C as d}from"./ComposedChart-DqJsu2Az.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CV6gV-AI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Crdbdo9h.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-9SsREWPw.js";import"./index-CmkoR7Yc.js";import"./index-O6jbeajV.js";import"./RechartsWrapper-_yCqroiB.js";import"./axisSelectors-BFvAv0q1.js";import"./polarAxisSelectors-DnZpyA9f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CjLlI7hZ.js";import"./index-6HbXqLvn.js";import"./index-BHkoo-9_.js";import"./renderedTicksSlice-RvU1PIZ8.js";import"./index-DlATTI91.js";import"./fillDefinitions-Beg8v_fb.js";import"./CartesianChart-Ds8I_08r.js";import"./chartDataContext-DKtHIiQW.js";import"./CategoricalChart-B1i_Zoj3.js";import"./getRadiusAndStrokeWidthFromDot-D-Zbnddv.js";import"./Layer-1EpWe9ie.js";import"./dataEntryStyles-CYmo1HFg.js";import"./Label-DFf3c-vi.js";import"./Text-DY177FJw.js";import"./ZIndexLayer-CjU9s5Xr.js";import"./ActivePoints-DmZGkAsl.js";import"./Dot-CuEZkW3K.js";import"./types-BAdQdgLE.js";import"./activeStyles-B0Y4zwN8.js";import"./useAnimationId-TVlUsCGS.js";import"./Symbols-DM0zu1E3.js";import"./symbol-DyY9f8Ag.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Gb8nOyAj.js";import"./ActiveShapeUtils-4GSwBK5N.js";import"./Curve-BgvaLGn2.js";import"./step-UzISgoqo.js";import"./useZoomAwareAnimation-B7M_5HOt.js";import"./useEffectiveDataKey-wMwORz4a.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
