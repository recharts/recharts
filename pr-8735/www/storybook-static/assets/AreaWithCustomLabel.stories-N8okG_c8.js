import{R as r}from"./iframe-CZw24FHI.js";import{R as c}from"./zIndexSlice-XrH-dXno.js";import{C as d}from"./ComposedChart-CH9gJTCa.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C0KL-oQ5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DBaByzMn.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BfB1iGZR.js";import"./index-Ue7oBKAk.js";import"./index-B-NX6mDl.js";import"./RechartsWrapper-BrsU9Twb.js";import"./axisSelectors-CvXWEn0M.js";import"./polarAxisSelectors-Cj_VvEw-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BmjiEoSP.js";import"./index-C7YNfX2A.js";import"./renderedTicksSlice-BH6NXx1k.js";import"./index-BsfRgsS_.js";import"./fillDefinitions-BOli4YNQ.js";import"./CartesianChart-DQdrpOiH.js";import"./chartDataContext-BntEDVTD.js";import"./CategoricalChart-r7zqt1rl.js";import"./useIsDotOffScreen-oBzG51YN.js";import"./dataEntryStyles-Cm9mnguI.js";import"./Label-DkgoR_VZ.js";import"./Text-C7yl8wxw.js";import"./ZIndexLayer-DdXFDX3M.js";import"./Layer-YJyryjEz.js";import"./ActivePoints-D8sjUfJS.js";import"./Dot-BFcuYJTL.js";import"./types-QLboTdYP.js";import"./Symbols-C4EGKqpQ.js";import"./symbol-kB3GLO4y.js";import"./path-BBMZd4YL.js";import"./activeStyles-VtPW1Sgf.js";import"./useAnimationId-Dne7x5-N.js";import"./SetGraphicalItem-Ca5nEhTB.js";import"./ActiveShapeUtils-CPSFQnvL.js";import"./Curve-CJsqYt4S.js";import"./step-B11s0tAj.js";import"./useEffectiveDataKey-C2bRTWZY.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
