import{R as e}from"./iframe-CYFIe4tD.js";import{R as i}from"./zIndexSlice-CG0sX3ml.js";import{C as n}from"./ComposedChart-BKe8Ck3L.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BTEQ-I1a.js";import{X as s}from"./XAxis-DHg6i2A6.js";import{Y as c}from"./YAxis-Bm21HY7j.js";import{L as d}from"./Line-PN6vCwEa.js";import{R as g}from"./ReferenceLine-DrCi9UO9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvf6u4iH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DrW3OAnX.js";import"./index-COlaV7qw.js";import"./index-CeI8faIb.js";import"./RechartsWrapper-OqCLKgkx.js";import"./axisSelectors-CpdLDc9O.js";import"./polarAxisSelectors-Bj_8FJXQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-deHUUNdh.js";import"./index-DSJqWiA3.js";import"./index-C5jcEFJF.js";import"./renderedTicksSlice-FSWJsOHy.js";import"./index-DGj9hRG8.js";import"./fillDefinitions-BS2X8NWF.js";import"./CartesianChart-BqWt0n-0.js";import"./chartDataContext-DqyrBkFh.js";import"./CategoricalChart-DdlM8oa0.js";import"./CartesianAxis-7r4NeN9o.js";import"./Layer-B4y4v-ZT.js";import"./Text-BjgIYOV_.js";import"./ZIndexLayer-B4qIKRtR.js";import"./Label-3IqGK7iD.js";import"./types-h62VxKLy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DgLAOOqQ.js";import"./Curve-C4Nk2vOm.js";import"./step-D2zlqB9u.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-mKMQigYm.js";import"./useAnimationId-CpBPCky0.js";import"./dataEntryStyles-CrwY52iw.js";import"./ActivePoints-CzeLxKUg.js";import"./Dot-W80qS6Gd.js";import"./activeStyles-DHQEIbpQ.js";import"./Symbols-DgVjYQY9.js";import"./symbol-DjBchws_.js";import"./ErrorBarContext-BRn8ClLC.js";import"./SetGraphicalItem-IuE7p9i9.js";import"./ActiveShapeUtils-DctCeBwj.js";import"./useEffectiveDataKey-D-Yp8UKF.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
