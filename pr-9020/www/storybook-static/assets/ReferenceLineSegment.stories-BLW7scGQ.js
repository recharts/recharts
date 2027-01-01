import{R as e}from"./iframe-C0yMigBV.js";import{R as i}from"./zIndexSlice-BO7ZVEXd.js";import{C as n}from"./ComposedChart-CR3lYvwb.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-Ct9Rwg4i.js";import{X as s}from"./XAxis-CczYDDd8.js";import{Y as c}from"./YAxis-DUmta7Kh.js";import{L as d}from"./Line--ZGwjBo_.js";import{R as g}from"./ReferenceLine-DKcTvZmF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D4VeuPgh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Do4wcydz.js";import"./index-DTaNFiwk.js";import"./index-CgWxPj94.js";import"./RechartsWrapper-lGGQadOF.js";import"./axisSelectors-CBiY5ctr.js";import"./viewport-DB1Tj4fT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-M3agsHYe.js";import"./index-DI1q2dHk.js";import"./renderedTicksSlice-C09GZOB8.js";import"./index-YAw5rp_r.js";import"./fillDefinitions-Cfdk8hZA.js";import"./CartesianChart-Cl5-dCYf.js";import"./chartDataContext-D72iHyQ2.js";import"./CategoricalChart-hvHgX9df.js";import"./getTicks-C-NR4bmf.js";import"./Text-CGYokell.js";import"./ZIndexLayer-CTbw6zL7.js";import"./CartesianAxis-a0qjUF0R.js";import"./tags-1ets24TJ.js";import"./Layer-NczUQ-fz.js";import"./Label-Dzw2Fp7O.js";import"./types-DIk0F3-3.js";import"./zoomAnimationRegistry-DWglq-U1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DrxZ2CIC.js";import"./step-BW8u4Hag.js";import"./path-BBMZd4YL.js";import"./useAnimationId-IrRleIZK.js";import"./dataEntryStyles-G2dOB9i7.js";import"./ActivePoints-DpgCZzC2.js";import"./Dot-CveGX-_h.js";import"./Symbols-CBH5VDC9.js";import"./symbol-CDcg3-ve.js";import"./activeStyles-SmXfNkIc.js";import"./ErrorBarContext-DdPjB6-U.js";import"./SetGraphicalItem-Cii6pC0U.js";import"./useIsDotOffScreen-Bi9d-87c.js";import"./ActiveShapeUtils-Cbg910Wn.js";import"./useEffectiveDataKey-C_DxsYVK.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};
