import{R as r}from"./iframe-CmRgD399.js";import{R as c}from"./zIndexSlice-B73vcrtS.js";import{C as d}from"./ComposedChart-DLMcvBUm.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Bk8hACAh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ct4ZhpZg.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-cD3C730f.js";import"./index-CFiqg9VJ.js";import"./index-COoev-mg.js";import"./RechartsWrapper-WdjS1FFC.js";import"./axisSelectors-CVBh2ZmV.js";import"./polarAxisSelectors-DUkB9GQe.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-De9mOPKj.js";import"./index-zr-0PG8C.js";import"./index-N8UVGYoE.js";import"./renderedTicksSlice-C3u-RNM3.js";import"./index-LCIhVhqK.js";import"./fillDefinitions-WuGUMZHg.js";import"./CartesianChart-BAfIxIM3.js";import"./chartDataContext-6ETsal6o.js";import"./CategoricalChart-D8bq8NZe.js";import"./getRadiusAndStrokeWidthFromDot-t0NfrwOw.js";import"./Layer-Chg0BFk_.js";import"./dataEntryStyles-KMBfCxyP.js";import"./Label-C47qwOUR.js";import"./Text-DPcL0PwZ.js";import"./ZIndexLayer-CcRFu1CL.js";import"./ActivePoints-EixdLZT_.js";import"./Dot-BIEdy3s5.js";import"./types-DIYavr-a.js";import"./activeStyles-DILV6qON.js";import"./useAnimationId-8c3c4Ew8.js";import"./Symbols-BogCKT-f.js";import"./symbol-CceCFxYL.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CqXo-M5K.js";import"./ActiveShapeUtils-BwA1f0yg.js";import"./Curve-CNwmlEG1.js";import"./step-BiMt83dw.js";import"./useEffectiveDataKey-CCx2eMth.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
