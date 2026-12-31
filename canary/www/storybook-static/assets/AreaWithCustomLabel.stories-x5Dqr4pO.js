import{R as r}from"./iframe-BfRGPKLQ.js";import{R as c}from"./zIndexSlice-Bu-NM4GC.js";import{C as d}from"./ComposedChart-RDb-Hb1F.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CkJx19Ya.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C_Lgy1ay.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CEzmXQei.js";import"./index-CFllRAwO.js";import"./index-B9s4mQUi.js";import"./RechartsWrapper-BqMTOqeH.js";import"./axisSelectors-Bsx-xvtO.js";import"./viewport-2fOOKqPt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DSQj_q8-.js";import"./index-DlYgn_1-.js";import"./renderedTicksSlice-CNB3-SbT.js";import"./index-CWVZVKct.js";import"./fillDefinitions-Bmb-EJ1V.js";import"./CartesianChart-CjUVrEYX.js";import"./chartDataContext-CBqoVFju.js";import"./CategoricalChart-DQONQlFO.js";import"./once-Cymp7K-m.js";import"./Layer-Bz2xmqrs.js";import"./dataEntryStyles-DQgJ28as.js";import"./Label-C8AXV86s.js";import"./Text-BHdSde-d.js";import"./ZIndexLayer-CRyqotxg.js";import"./ActivePoints-ETSTJXvS.js";import"./Dot-B0VqCr6n.js";import"./types-DyXSNauQ.js";import"./Symbols-7X4rGx3n.js";import"./symbol-Ryv2FHI8.js";import"./path-BBMZd4YL.js";import"./activeStyles-BihZL2yT.js";import"./useAnimationId-CtIpsBFP.js";import"./SetGraphicalItem-kgAWV5vp.js";import"./useIsDotOffScreen-DhF9gnq8.js";import"./zoomAnimationRegistry-BRqCAX8H.js";import"./ActiveShapeUtils-D08k6JDk.js";import"./Curve-Cn5AZNM2.js";import"./step-CNfiRDhP.js";import"./useEffectiveDataKey-B4YVjAgl.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
