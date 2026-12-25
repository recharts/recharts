import{R as r}from"./iframe-VOe1nMuu.js";import{R as c}from"./zIndexSlice-CUoPRfsy.js";import{C as d}from"./ComposedChart-DH06G7HR.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-EzsJ0h05.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fx7I8pib.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BHZwr-qF.js";import"./index-Dy6eY2V4.js";import"./index-BPjLXwh6.js";import"./RechartsWrapper-BKcG05ZG.js";import"./axisSelectors-CTNMWpEd.js";import"./polarAxisSelectors-vONKvU83.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BSKXG_dp.js";import"./index-BfoO6L3h.js";import"./renderedTicksSlice-DlJXnHEo.js";import"./index-mJv4s4Jo.js";import"./fillDefinitions-Y2CF4siJ.js";import"./CartesianChart-c2lxqIlL.js";import"./chartDataContext-DVK_3D31.js";import"./CategoricalChart-Bb7jSQuF.js";import"./useIsDotOffScreen-bY7R_-io.js";import"./dataEntryStyles-w0cQEc8b.js";import"./Label-nPmSgcp8.js";import"./Text-DQaELCIa.js";import"./ZIndexLayer-oHnQVygP.js";import"./Layer-159wcAB1.js";import"./ActivePoints-DzMYRHaj.js";import"./Dot-BRQ6DUON.js";import"./types-DfmHYHpB.js";import"./Symbols-e4s0_Hp4.js";import"./symbol-DsaT1ahi.js";import"./path-BBMZd4YL.js";import"./activeStyles-Ddjk8B3W.js";import"./useAnimationId-CmuIejdS.js";import"./SetGraphicalItem-CbpjkWJ-.js";import"./ActiveShapeUtils-BJH9ZYyS.js";import"./Curve-CQmT_NHH.js";import"./step-BEcx5Euq.js";import"./useEffectiveDataKey-CU62c4qm.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
