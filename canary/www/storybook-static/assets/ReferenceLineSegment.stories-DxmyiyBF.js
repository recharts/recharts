import{R as e}from"./iframe-BtJt4our.js";import{R as i}from"./zIndexSlice-CnSe_5jk.js";import{C as n}from"./ComposedChart-Kg0ZXkfh.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-jlQoydeD.js";import{X as s}from"./XAxis-Cj4flwiW.js";import{Y as c}from"./YAxis-BjUAualo.js";import{L as d}from"./Line-CedNnGhe.js";import{R as g}from"./ReferenceLine-C6Ag9gYx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-PyxNW1eH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DEo4jN-X.js";import"./index-DB9ZmJxt.js";import"./index-DMs1urvs.js";import"./RechartsWrapper-D-XzwAxn.js";import"./axisSelectors-BYozEhWd.js";import"./polarAxisSelectors-68NMU0e0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C52VdYLs.js";import"./index-CwlQ9Gwi.js";import"./index-DwKh4NHq.js";import"./renderedTicksSlice-DqIhkxIT.js";import"./index-BJFLQaGc.js";import"./fillDefinitions-BBoWknUI.js";import"./CartesianChart-BuwSyikS.js";import"./chartDataContext-DK2bnUX_.js";import"./CategoricalChart-CqJYAys7.js";import"./CartesianAxis-WDBMpXkL.js";import"./Layer-BMwMRa-6.js";import"./Text-gx4ATcmq.js";import"./ZIndexLayer-DO17hReO.js";import"./Label-C9sw7ilR.js";import"./types-BuUAZwO7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DvGCe3c-.js";import"./Curve-CAivigMe.js";import"./step-BLQl1dAk.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C9GJPFpm.js";import"./dataEntryStyles-DURJlRUN.js";import"./ActivePoints-DiGapYhu.js";import"./Dot-9063gEvp.js";import"./activeStyles-ZcCoRK7M.js";import"./useAnimationId-CbsIDU41.js";import"./Symbols-ksIsBYuj.js";import"./symbol-Dd-rEJuO.js";import"./ErrorBarContext-VvqjBw1u.js";import"./SetGraphicalItem-DVtO0v3B.js";import"./ActiveShapeUtils-BDgL5gJi.js";import"./useEffectiveDataKey-B_tV3pjU.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
