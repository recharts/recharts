import{R as r}from"./iframe-BvLUXgKZ.js";import{R as c}from"./zIndexSlice-CqlmacNm.js";import{C as d}from"./ComposedChart-D-gz6kVM.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Dlz79kH5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-no6nVUZA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bafknuc0.js";import"./index-Ch75ml2R.js";import"./index-Dp5_V057.js";import"./RechartsWrapper-DNDwea1v.js";import"./axisSelectors-DpfXO36q.js";import"./viewport-DdMX9sNQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-0w28Ldah.js";import"./index-DS8M_OC2.js";import"./renderedTicksSlice-Cx0aVDXr.js";import"./index-CHTibdx5.js";import"./fillDefinitions-CjX3-cc0.js";import"./CartesianChart-Dqq-xfqH.js";import"./chartDataContext-b1jcT_QD.js";import"./CategoricalChart-yaOHLe8E.js";import"./once-Cymp7K-m.js";import"./Layer-JIyfL-BB.js";import"./dataEntryStyles-D-AKvGw4.js";import"./Label-D1jbloXc.js";import"./Text-D3ty6elK.js";import"./ZIndexLayer-CcgcfUah.js";import"./ActivePoints-BNLlulZq.js";import"./Dot-CtD0RX8V.js";import"./types-BXVpiWZ_.js";import"./Symbols-Dbd8mLMO.js";import"./symbol-Bdrsxll3.js";import"./path-BBMZd4YL.js";import"./activeStyles-CQzlekkc.js";import"./useAnimationId-CDKGFLbS.js";import"./SetGraphicalItem-bjnkb8xr.js";import"./useIsDotOffScreen-CexT-jLg.js";import"./zoomAnimationRegistry-BT91Wzqi.js";import"./ActiveShapeUtils-CuddOF3Q.js";import"./Curve-DJ7Tb-U3.js";import"./step-CAEB3793.js";import"./useEffectiveDataKey-D7IhkBQB.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
