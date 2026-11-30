import{R as e}from"./iframe-DqraAks0.js";import{R as i}from"./zIndexSlice-Blm_TMyY.js";import{C as n}from"./ComposedChart-BroEZQ5h.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BM5sCUyG.js";import{X as s}from"./XAxis-BaHsHYrq.js";import{Y as c}from"./YAxis-Sz-nzPbf.js";import{L as d}from"./Line-tS9Ym6mJ.js";import{R as g}from"./ReferenceLine-DxpBpF0K.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BYeVhfqY.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-iTSD1S56.js";import"./index-EfD0OZZ3.js";import"./index-lcLgT5Pq.js";import"./RechartsWrapper-obOlEuH2.js";import"./axisSelectors-CCC7Hu4e.js";import"./polarAxisSelectors-zGlp8wDm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CDqYoIuw.js";import"./index-CGgMeqnx.js";import"./index-wujzHMhW.js";import"./renderedTicksSlice-T37M37la.js";import"./index-BL5q_wRP.js";import"./fillDefinitions-CcoJm0Cm.js";import"./CartesianChart-CRRmmOyH.js";import"./chartDataContext-BfFCUtRM.js";import"./CategoricalChart-C9Jr0po6.js";import"./CartesianAxis-DT-iLkka.js";import"./Layer-DYgzFuoi.js";import"./Text-ClL5fwSz.js";import"./ZIndexLayer-DbjhYGjQ.js";import"./Label-E2PT4LoH.js";import"./types-CDRKulwp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-B8st42hi.js";import"./Curve-BF3F2Ocn.js";import"./step-CdB-OfyY.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Caawyse6.js";import"./ActivePoints-BioT8tD1.js";import"./Dot-B1niXcDT.js";import"./activeStyles-BnxtKS62.js";import"./useAnimationId-Cqt5VAhB.js";import"./Symbols-CsBfR5ZX.js";import"./symbol-WssPSgRy.js";import"./ErrorBarContext-zYSdp-PI.js";import"./SetGraphicalItem-CbJsD981.js";import"./ActiveShapeUtils-tWE7BpBW.js";import"./useEffectiveDataKey-UGm--J5I.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
