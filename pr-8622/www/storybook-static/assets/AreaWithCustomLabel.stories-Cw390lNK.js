import{R as r}from"./iframe-C8WzLcL-.js";import{R as c}from"./zIndexSlice-Bi3YIPUw.js";import{C as d}from"./ComposedChart-D8jSx7oK.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-qG9o-bq2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-OfTJDugL.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-h9QZuGwu.js";import"./index-C1GVWbHL.js";import"./index-C44M9mNB.js";import"./RechartsWrapper-CyWDYFc3.js";import"./axisSelectors-CYGUEtF-.js";import"./polarAxisSelectors-DUzTCmfg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BOEw3_g-.js";import"./index-Bse_8bc5.js";import"./renderedTicksSlice-DnJAWOGi.js";import"./index-CV6zTzNI.js";import"./fillDefinitions-BOfLsW5H.js";import"./CartesianChart-BUZ4UiGb.js";import"./chartDataContext-B4KdTtal.js";import"./CategoricalChart-Bsbsh5q7.js";import"./getRadiusAndStrokeWidthFromDot-BOxSj4mj.js";import"./Layer-CWrj9N4-.js";import"./dataEntryStyles-CyDt4jHV.js";import"./Label-BW7OeOik.js";import"./Text-CcOKgK42.js";import"./ZIndexLayer-BtFBmlxY.js";import"./ActivePoints-Dw6pfexp.js";import"./Dot-CkTegHCm.js";import"./types-Dka_elXD.js";import"./activeStyles-BV0d9NUc.js";import"./useAnimationId-BZT5DK83.js";import"./Symbols-CW_hReEf.js";import"./symbol-BHGaigaq.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-0IC_yqP0.js";import"./ActiveShapeUtils-Ta8sS03S.js";import"./Curve-DLvDaZW2.js";import"./step-CPJg15Rk.js";import"./useEffectiveDataKey-mjrY4sxR.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
