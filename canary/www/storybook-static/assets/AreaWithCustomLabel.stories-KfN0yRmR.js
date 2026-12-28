import{R as r}from"./iframe-Csn-K9_6.js";import{R as c}from"./zIndexSlice-DJvDNEjw.js";import{C as d}from"./ComposedChart-C6vewwcV.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BMwdgegb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dae3VA7E.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bja46RsQ.js";import"./index-7fTf_6iC.js";import"./index-B83TkoGo.js";import"./RechartsWrapper-zIvkgIn-.js";import"./axisSelectors-CtVsR7p-.js";import"./viewport-Y7aZOmMz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-9s0k_gSh.js";import"./index-9sB9T97Q.js";import"./renderedTicksSlice-z11cHlNs.js";import"./index-AjbDnUg_.js";import"./fillDefinitions-BWJbz9ua.js";import"./CartesianChart-DuRrafbW.js";import"./chartDataContext-zvFvQj3l.js";import"./CategoricalChart-CRbeDGOm.js";import"./once-Cymp7K-m.js";import"./Layer-j6zdgyMk.js";import"./dataEntryStyles-C6G9NFG6.js";import"./Label-D7Zeoa44.js";import"./Text-COkWlUoF.js";import"./ZIndexLayer-81pA5aqX.js";import"./ActivePoints-BWAXs8J7.js";import"./Dot-DEugqNQ1.js";import"./types-6T21v-O7.js";import"./Symbols-CXL1UBa2.js";import"./symbol-3jeWlR2z.js";import"./path-BBMZd4YL.js";import"./activeStyles-BYyenTz7.js";import"./useAnimationId-DDslpo8V.js";import"./SetGraphicalItem-Dccv_BKq.js";import"./useIsDotOffScreen-DEacV7xJ.js";import"./zoomAnimationRegistry-CQ5Ocw8x.js";import"./ActiveShapeUtils-D7IrUEXg.js";import"./Curve-n0GeO2bB.js";import"./step-CMKZE1Z9.js";import"./useEffectiveDataKey-U-2-XE7f.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
