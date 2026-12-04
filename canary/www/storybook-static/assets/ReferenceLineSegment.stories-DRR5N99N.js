import{R as e}from"./iframe-BOQ4TPPn.js";import{R as i}from"./zIndexSlice-BTa5LeHk.js";import{C as n}from"./ComposedChart-DL54wuyB.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D81psj_4.js";import{X as s}from"./XAxis-CGSzTTtO.js";import{Y as c}from"./YAxis-DFNOkMwb.js";import{L as d}from"./Line-Dx7rbyon.js";import{R as g}from"./ReferenceLine-BMAPVVgG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUBwQStk.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BjkwW_iT.js";import"./index-Bzyb_NHg.js";import"./index-BrEPFNzL.js";import"./RechartsWrapper-D-zyLTwy.js";import"./axisSelectors-nnGwhWra.js";import"./polarAxisSelectors-6r38Ws7A.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WBXXbIn7.js";import"./index-DEeDddOa.js";import"./index-BAyqBD0R.js";import"./renderedTicksSlice-Bz85f47y.js";import"./index-Cc2LeP19.js";import"./fillDefinitions-0CZ5pJHy.js";import"./CartesianChart-B_jRyQVD.js";import"./chartDataContext-DJEvXhDS.js";import"./CategoricalChart-BnjRqHud.js";import"./CartesianAxis-BHotDXJL.js";import"./Layer-JDHvRsHA.js";import"./Text-G7hz2re4.js";import"./ZIndexLayer-srvUwcH0.js";import"./Label-Ck8stOM6.js";import"./types-BLm7htka.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-4nd-Z2td.js";import"./Curve-CYPirR0z.js";import"./step-yhVUcxTD.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DVEVFpEb.js";import"./dataEntryStyles-Bq0CGuel.js";import"./ActivePoints-k3Jt7pc6.js";import"./Dot-BJc3hKeT.js";import"./activeStyles-iQSuByAb.js";import"./useAnimationId-CoUkvj67.js";import"./Symbols-D97IrPCq.js";import"./symbol-IQWT26E8.js";import"./ErrorBarContext-BKBLU3lK.js";import"./SetGraphicalItem-BZDS-5ZE.js";import"./ActiveShapeUtils-BxPwYRdg.js";import"./useEffectiveDataKey-1POVgpGG.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};
