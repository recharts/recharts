import{R as e}from"./iframe-CmRgD399.js";import{R as i}from"./zIndexSlice-B73vcrtS.js";import{C as n}from"./ComposedChart-DLMcvBUm.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B-VGaZQu.js";import{X as s}from"./XAxis-CUkCn6uc.js";import{Y as c}from"./YAxis-DwKs3EIb.js";import{L as d}from"./Line-pOkB8uac.js";import{R as g}from"./ReferenceLine-DpasB1Fb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ct4ZhpZg.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-cD3C730f.js";import"./index-CFiqg9VJ.js";import"./index-COoev-mg.js";import"./RechartsWrapper-WdjS1FFC.js";import"./axisSelectors-CVBh2ZmV.js";import"./polarAxisSelectors-DUkB9GQe.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-De9mOPKj.js";import"./index-zr-0PG8C.js";import"./index-N8UVGYoE.js";import"./renderedTicksSlice-C3u-RNM3.js";import"./index-LCIhVhqK.js";import"./fillDefinitions-WuGUMZHg.js";import"./CartesianChart-BAfIxIM3.js";import"./chartDataContext-6ETsal6o.js";import"./CategoricalChart-D8bq8NZe.js";import"./CartesianAxis-DVV5YGNZ.js";import"./Layer-Chg0BFk_.js";import"./Text-DPcL0PwZ.js";import"./ZIndexLayer-CcRFu1CL.js";import"./Label-C47qwOUR.js";import"./types-DIYavr-a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-t0NfrwOw.js";import"./Curve-CNwmlEG1.js";import"./step-BiMt83dw.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-KMBfCxyP.js";import"./ActivePoints-EixdLZT_.js";import"./Dot-BIEdy3s5.js";import"./activeStyles-DILV6qON.js";import"./useAnimationId-8c3c4Ew8.js";import"./Symbols-BogCKT-f.js";import"./symbol-CceCFxYL.js";import"./ErrorBarContext-B9eXcttM.js";import"./SetGraphicalItem-CqXo-M5K.js";import"./ActiveShapeUtils-BwA1f0yg.js";import"./useEffectiveDataKey-CCx2eMth.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
