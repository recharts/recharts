import{R as e}from"./iframe-dYBgO_Iy.js";import{R as i}from"./zIndexSlice-4p5HS_po.js";import{C as n}from"./ComposedChart-DKX7gXla.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-FzGRtV17.js";import{X as s}from"./XAxis-DsX4ZXhM.js";import{Y as c}from"./YAxis-C9v02C4j.js";import{L as d}from"./Line-DkiSMZXh.js";import{R as g}from"./ReferenceLine-_BPUdyL0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpwkwYaZ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DlKHFfAs.js";import"./index-tCA4JWly.js";import"./index-Dpkpeymp.js";import"./RechartsWrapper-C5Z_Ve5q.js";import"./axisSelectors-BmbZpWyf.js";import"./polarAxisSelectors-DK3fntwS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CRnwRvMx.js";import"./index-Ck7NfUXp.js";import"./renderedTicksSlice-BLz9KJXB.js";import"./index-BgtsyIa6.js";import"./fillDefinitions-Cy1dzaTX.js";import"./CartesianChart-D8YWhH9w.js";import"./chartDataContext-D2GHFbyt.js";import"./CategoricalChart-BjfwnvJF.js";import"./CartesianAxis-CnjRJJMy.js";import"./tags-1ets24TJ.js";import"./Layer-D_bWLTgy.js";import"./Text-CjNn0E8m.js";import"./ZIndexLayer-D5uR-9FC.js";import"./Label-CePTqmoN.js";import"./types-DADdezU5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DQjkBp5f.js";import"./Curve-DnMj-gtD.js";import"./step-gByv0TVF.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dxis5mv-.js";import"./dataEntryStyles-BK0Vct4E.js";import"./ActivePoints-NjzjdAXK.js";import"./Dot-CUH-1p4t.js";import"./activeStyles-BKgL6wrs.js";import"./Symbols-Xz84Mwab.js";import"./symbol-sUDWFv_L.js";import"./ErrorBarContext-DFSRcx8V.js";import"./SetGraphicalItem-DnjScGZk.js";import"./ActiveShapeUtils-DW7w4DS9.js";import"./useEffectiveDataKey-CJN-7_jr.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
