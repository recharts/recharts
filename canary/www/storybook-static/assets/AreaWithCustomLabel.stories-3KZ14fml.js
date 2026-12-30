import{R as r}from"./iframe-FppEV80T.js";import{R as c}from"./zIndexSlice-4ODhhyqZ.js";import{C as d}from"./ComposedChart-QY2wcDuc.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DLlxBvRl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CHqAPZW0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DV7o1pMv.js";import"./index-k-VVBh8x.js";import"./index-C5mFD7Tz.js";import"./RechartsWrapper-BobSd1TD.js";import"./axisSelectors-BWQtFpeL.js";import"./viewport-B4aPPLXN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D1WhwLM0.js";import"./index-DLGoMHb1.js";import"./renderedTicksSlice--2WoD8On.js";import"./index-Dsx25XuI.js";import"./fillDefinitions-CHAbJleQ.js";import"./CartesianChart-OoZ4rzEB.js";import"./chartDataContext-DdpnJkT-.js";import"./CategoricalChart-DlNeZrN1.js";import"./once-Cymp7K-m.js";import"./Layer-DbycnmHj.js";import"./dataEntryStyles-CV1fx7B5.js";import"./Label-Dslnqrll.js";import"./Text-CajZn3J_.js";import"./ZIndexLayer-CUOyFvzE.js";import"./ActivePoints-RB8qjm6G.js";import"./Dot-Cj14JMr4.js";import"./types-DckNDSfl.js";import"./Symbols-c1-VNvia.js";import"./symbol-CAapQOfq.js";import"./path-BBMZd4YL.js";import"./activeStyles-D35ap-91.js";import"./useAnimationId-BWlOWJPD.js";import"./SetGraphicalItem-0YXqP8N0.js";import"./useIsDotOffScreen-BBC0zDeQ.js";import"./zoomAnimationRegistry-Dd7GPkaX.js";import"./ActiveShapeUtils-BN48Q5bY.js";import"./Curve-BkpinkXS.js";import"./step-Dc66dt-j.js";import"./useEffectiveDataKey-CY-0So-4.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
