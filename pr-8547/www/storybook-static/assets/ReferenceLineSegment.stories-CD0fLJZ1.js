import{R as e}from"./iframe-y00kDQhc.js";import{R as i}from"./zIndexSlice-CYA5x0sN.js";import{C as n}from"./ComposedChart-DUtywZVX.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Dz3B9neJ.js";import{X as s}from"./XAxis-BlBjDP4u.js";import{Y as c}from"./YAxis-Dd7PaRN1.js";import{L as d}from"./Line-4eIOU1do.js";import{R as g}from"./ReferenceLine-DN7yyNR0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjlQy1XI.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-7MKrN8JG.js";import"./index-CLJnXVk0.js";import"./index-44KXQ37c.js";import"./RechartsWrapper-emBI0-Ho.js";import"./axisSelectors-CEiXX9nu.js";import"./polarAxisSelectors-C0S7ag_k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BMr-C4v6.js";import"./index-ksvaMRaO.js";import"./renderedTicksSlice-B4cWE4qW.js";import"./index-DUjLas4X.js";import"./fillDefinitions-DluJmX4f.js";import"./CartesianChart-BKY6vf8H.js";import"./chartDataContext-BpAWZtnS.js";import"./CategoricalChart-D5dWf_YO.js";import"./CartesianAxis-BfP3UKap.js";import"./tags-1ets24TJ.js";import"./Layer-KRqANZIK.js";import"./Text-CU0s-e6O.js";import"./ZIndexLayer-45X_ac1L.js";import"./Label-DLYkiHrj.js";import"./types-CWvpweis.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DBXEPOlx.js";import"./Curve-CKFn2Kn0.js";import"./step-CPt-HbKO.js";import"./path-BBMZd4YL.js";import"./useAnimationId-dDnujlMZ.js";import"./dataEntryStyles-BHj8Ufr4.js";import"./ActivePoints-DSdBl7v4.js";import"./Dot-MaCthq5y.js";import"./activeStyles-B2jrwwxL.js";import"./Symbols-Dh6XFvSU.js";import"./symbol-i7A_snH9.js";import"./ErrorBarContext-LmfEA4gQ.js";import"./SetGraphicalItem-BZ2_5tTY.js";import"./ActiveShapeUtils-BjV6Dc4G.js";import"./useEffectiveDataKey-CeNj2Cs_.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
