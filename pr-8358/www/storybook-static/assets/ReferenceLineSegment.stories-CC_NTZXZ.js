import{R as e}from"./iframe-DNdzrKhj.js";import{R as i}from"./zIndexSlice-CNA4Gl1E.js";import{C as n}from"./ComposedChart-DnedOfaS.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-ECZt2z37.js";import{X as s}from"./XAxis-C6LV7B6p.js";import{Y as c}from"./YAxis-hYjckEXQ.js";import{L as d}from"./Line-Ofd1Sjbw.js";import{R as g}from"./ReferenceLine-BiYr67xt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ZBCpq4pS.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CccEhPY9.js";import"./index-CtmSW5oF.js";import"./index-Dl4SQqYe.js";import"./RechartsWrapper-DPwkkq3y.js";import"./axisSelectors-CPFKrqYT.js";import"./polarAxisSelectors-yECe7OPR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJ6oKgXZ.js";import"./index-Bi7ONOiL.js";import"./index-u37dUSfL.js";import"./renderedTicksSlice-DBDvl52h.js";import"./index-m3GXB2ul.js";import"./fillDefinitions-Bn21y1w3.js";import"./CartesianChart-Cvnw6_Vf.js";import"./chartDataContext-DWQWeNzh.js";import"./CategoricalChart-ocXCtci7.js";import"./CartesianAxis-B5qa9Wyb.js";import"./Layer-ByTosTyH.js";import"./Text-DJP2phQE.js";import"./ZIndexLayer-Bbmz5G9-.js";import"./Label-DuS4YMnA.js";import"./types-BMsdP9lx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-JlvH6XA_.js";import"./Curve-D4u3Dzo2.js";import"./step-yYlK3nU1.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CaNaJw-k.js";import"./ActivePoints-DqtK8ntG.js";import"./Dot-Dez7eKFb.js";import"./activeStyles-7CchiulH.js";import"./useAnimationId-5T8XxMA-.js";import"./Symbols-CXaQTq_Q.js";import"./symbol-BXn1GNAo.js";import"./ErrorBarContext-x4651Olv.js";import"./SetGraphicalItem-C1Tm2U8t.js";import"./ActiveShapeUtils-DQTSFVxb.js";import"./useEffectiveDataKey-BldcjAv0.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
