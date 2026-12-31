import{R as r}from"./iframe-Dw8bzkSQ.js";import{R as c}from"./zIndexSlice-DrjTJiM9.js";import{C as d}from"./ComposedChart-DIj5YIML.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DutlwVlu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DMXPRck4.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dd-zKfUs.js";import"./index-BXVUeLCq.js";import"./index-uuIs1xZ4.js";import"./RechartsWrapper-diq01je9.js";import"./axisSelectors-KCwYuGJx.js";import"./viewport-rLv-xDZ0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-YHS7---P.js";import"./index-DXokI6Tq.js";import"./renderedTicksSlice-DQKdu_17.js";import"./index-CgkXX_8I.js";import"./fillDefinitions-DR4C8lcF.js";import"./CartesianChart-DDJiaTaH.js";import"./chartDataContext-CW-sKWzs.js";import"./CategoricalChart-Dy915mOt.js";import"./once-Cymp7K-m.js";import"./Layer-wpvEyzub.js";import"./dataEntryStyles-BXFQXUYy.js";import"./Label-Bv59mBZH.js";import"./Text-BD7rD0LV.js";import"./ZIndexLayer-Bc5IEwAB.js";import"./ActivePoints-DwTSElfA.js";import"./Dot-DEcd47wF.js";import"./types-BWaKHFg9.js";import"./Symbols-Db6bYi68.js";import"./symbol-0gFicM1g.js";import"./path-BBMZd4YL.js";import"./activeStyles-CMN4GWaI.js";import"./useAnimationId-BmgJ-n0X.js";import"./SetGraphicalItem-KhHlDeRn.js";import"./useIsDotOffScreen-BV-aPgv3.js";import"./zoomAnimationRegistry-CG3cc9yK.js";import"./ActiveShapeUtils-D02Sh-hE.js";import"./Curve-8MNNaZ6B.js";import"./step-DtX0Eu8y.js";import"./useEffectiveDataKey-e1WTRTge.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
