import{R as e}from"./iframe-LefvSoNK.js";import{R as i}from"./zIndexSlice-C_nK-t-C.js";import{C as n}from"./ComposedChart-CNDUhNQ4.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-ChqZRtpu.js";import{X as s}from"./XAxis-BGv9sX39.js";import{Y as c}from"./YAxis-An5689he.js";import{L as d}from"./Line-B0Z53wbe.js";import{R as g}from"./ReferenceLine-Cv5e-m9d.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CO2rA0Bu.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-KZUeoIG1.js";import"./index-DCkvlVgU.js";import"./index-do7iuxFW.js";import"./RechartsWrapper-CevNS88N.js";import"./axisSelectors-vQPYgHzB.js";import"./polarAxisSelectors-DVImMmtM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CsH8D5PT.js";import"./index-B6XZGW2C.js";import"./renderedTicksSlice-Dyv2GNu5.js";import"./index-DuKIsmWz.js";import"./fillDefinitions-CuZEFoTO.js";import"./CartesianChart-DQq12C2v.js";import"./chartDataContext-DuOm4-xz.js";import"./CategoricalChart-BG0d4-ob.js";import"./CartesianAxis-B9dX2m2I.js";import"./tags-1ets24TJ.js";import"./Layer-DDBMmhLz.js";import"./Text-D34iMlhp.js";import"./ZIndexLayer-Cy8qgqE6.js";import"./Label-D-zbDj6P.js";import"./types-BFpcLIL8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-JLUSIHcy.js";import"./dataEntryStyles-C-Mh4Ty5.js";import"./Curve-Dm0zhW14.js";import"./step-DkfNORXU.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B6I_vXTZ.js";import"./ActivePoints-FLTZ4FzJ.js";import"./Dot-Cwpfs0Z5.js";import"./Symbols-idX9kwTQ.js";import"./symbol-BMwC5gHz.js";import"./activeStyles-Dnwcirbi.js";import"./ErrorBarContext-CVtOHtty.js";import"./SetGraphicalItem-2drze97E.js";import"./ActiveShapeUtils-7gVRKNFL.js";import"./useEffectiveDataKey-DO6sx1G0.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
