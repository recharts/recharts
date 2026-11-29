import{R as e}from"./iframe-BKzJYq-W.js";import{R as i}from"./zIndexSlice-Bo2HlutJ.js";import{C as n}from"./ComposedChart-CRxZ08KA.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-C9tud4bQ.js";import{X as s}from"./XAxis-ClXglpUg.js";import{Y as c}from"./YAxis-CGcK6Uqy.js";import{L as d}from"./Line-DH57QIqM.js";import{R as g}from"./ReferenceLine-BQgFSLQ5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIMyMRju.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-yiTYEzfK.js";import"./index-D7HQxCHJ.js";import"./index-C7W1XrGO.js";import"./RechartsWrapper-BoOoUR1N.js";import"./axisSelectors-x0CyuCal.js";import"./polarAxisSelectors-7yx9JnvI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DNmHDIPB.js";import"./index-5_1aJCaG.js";import"./index-By8azwus.js";import"./renderedTicksSlice-Csxlh0gh.js";import"./index-Dh4j0vFA.js";import"./fillDefinitions-DqvVngQI.js";import"./CartesianChart-DMI0DzFd.js";import"./chartDataContext-N59Z5MLt.js";import"./CategoricalChart-DrhCS5wr.js";import"./CartesianAxis-DAmhCyYu.js";import"./Layer-BNqmXayE.js";import"./Text-CoT8R03C.js";import"./ZIndexLayer-Coegzvj5.js";import"./Label-p7DKmrZY.js";import"./types-XdbnUFTu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-Cj3SnPsy.js";import"./Curve-Bwe5Djvl.js";import"./step-BvoKZ1li.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-DmU12emx.js";import"./ActivePoints-BQbBwss1.js";import"./Dot-vEdTa1kF.js";import"./activeStyles-CPucStiH.js";import"./useAnimationId-a5POhm6p.js";import"./Symbols-CMYGifwq.js";import"./symbol-BXQMNO4w.js";import"./ErrorBarContext-jN8iwbKI.js";import"./SetGraphicalItem-m30VPtuY.js";import"./ActiveShapeUtils-GEJkyR7D.js";import"./useEffectiveDataKey-Dt60_L_z.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
