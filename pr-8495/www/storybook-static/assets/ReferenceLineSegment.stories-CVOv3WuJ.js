import{R as e}from"./iframe-DfLrRbC6.js";import{R as i}from"./zIndexSlice-DfzaucB6.js";import{C as n}from"./ComposedChart-DCwuKg3f.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DCM2vYeR.js";import{X as s}from"./XAxis-BQWzMOrM.js";import{Y as c}from"./YAxis-QfagbZl4.js";import{L as d}from"./Line-CauIhSBc.js";import{R as g}from"./ReferenceLine-Ce6x63Nv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C28Dij1e.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CPEnOpkr.js";import"./index-BaBFqHdY.js";import"./index-BiofaY3y.js";import"./RechartsWrapper-XJXasRbC.js";import"./axisSelectors-BWiGedLH.js";import"./polarAxisSelectors-CFeSFUUM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BsGZqnRm.js";import"./index-B1nzFQ7s.js";import"./index-0Bc8dhXK.js";import"./renderedTicksSlice-CGGJjLUj.js";import"./index-B02fm4KZ.js";import"./fillDefinitions-CSdVM3up.js";import"./CartesianChart-DK-tcUlS.js";import"./chartDataContext-yLVUs2bk.js";import"./CategoricalChart-DVUOXdIR.js";import"./CartesianAxis-BAZT6z2n.js";import"./Layer-CF3Gn38g.js";import"./Text-BX7Aii3G.js";import"./ZIndexLayer-BwilxKxZ.js";import"./Label-Bpk2s3id.js";import"./types-DqbLoKLG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-9bhvLjQp.js";import"./Curve-CL6wIYOU.js";import"./step-C2F3ur13.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CNxSXd8z.js";import"./dataEntryStyles-BFeqIjQc.js";import"./ActivePoints-TTVZuTbR.js";import"./Dot-CmgMFv9-.js";import"./activeStyles-BVvUOYuU.js";import"./useAnimationId-B2oCr5Qy.js";import"./Symbols-BkfLL8Fj.js";import"./symbol-DinY8aEz.js";import"./ErrorBarContext-CCkw_6EW.js";import"./SetGraphicalItem-Bbh3b_3I.js";import"./ActiveShapeUtils-DaU8--Ze.js";import"./useEffectiveDataKey-DYs2_4b0.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
