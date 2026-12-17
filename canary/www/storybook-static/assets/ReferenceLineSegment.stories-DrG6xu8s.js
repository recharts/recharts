import{R as e}from"./iframe-DgYM2KQX.js";import{R as i}from"./zIndexSlice-Bjjiaa_a.js";import{C as n}from"./ComposedChart-B4cvsVn6.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-C3jaMd9y.js";import{X as s}from"./XAxis-C7HtWzBz.js";import{Y as c}from"./YAxis-BVHk4WLc.js";import{L as d}from"./Line-b_PF9eq3.js";import{R as g}from"./ReferenceLine-ChkXH0fW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-GHJIaQe1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BmJbBYvn.js";import"./index-JRvaTR9M.js";import"./index-yM5LFt0C.js";import"./RechartsWrapper-CyoTGpVo.js";import"./axisSelectors-DZxAFpdl.js";import"./polarAxisSelectors-COsv2M-o.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CjpKwtgP.js";import"./index-DcAsfbMH.js";import"./renderedTicksSlice-D_ZLAqqK.js";import"./index-CIjwSYkz.js";import"./fillDefinitions-BJlM0FNl.js";import"./CartesianChart-BtwyPbQ3.js";import"./chartDataContext-C2GH7kcv.js";import"./CategoricalChart-COAZRC1O.js";import"./CartesianAxis-QYOsP2aY.js";import"./tags-1ets24TJ.js";import"./Layer-V61gCekb.js";import"./Text-BTXJbaZm.js";import"./ZIndexLayer-NOZwYfUG.js";import"./Label-BxMT_5yV.js";import"./types-BNfxE57L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-dOyf6nZL.js";import"./dataEntryStyles-LKn8zSQ7.js";import"./Curve-B1xA0Ssu.js";import"./step-C2zpVsza.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DYU6hPQB.js";import"./ActivePoints-cm5mXvxv.js";import"./Dot-l6JulYQd.js";import"./activeStyles-CH5FLZCQ.js";import"./Symbols-D6SQ7hAy.js";import"./symbol-Bwu5VOiT.js";import"./ErrorBarContext-Bpkyvmmw.js";import"./SetGraphicalItem-CQhvMXAa.js";import"./ActiveShapeUtils-De-lLeLX.js";import"./useEffectiveDataKey-B-8YX-CW.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
