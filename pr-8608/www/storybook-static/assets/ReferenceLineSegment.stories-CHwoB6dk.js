import{R as e}from"./iframe-beYmAKVB.js";import{R as i}from"./zIndexSlice-DWZJGoYD.js";import{C as n}from"./ComposedChart-DwyEU4N7.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Da3L__PG.js";import{X as s}from"./XAxis-LNAGASCQ.js";import{Y as c}from"./YAxis-BQnnr9VP.js";import{L as d}from"./Line-DceJ64Gw.js";import{R as g}from"./ReferenceLine-B9AwttlT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ckr_OiI_.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dg3H_zvd.js";import"./index-DQRa0Pm9.js";import"./index-9gm3ekDv.js";import"./RechartsWrapper-BeGUQGqw.js";import"./axisSelectors-BqA0wG_j.js";import"./polarAxisSelectors-Dh5V9DUQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BX8BS_Ks.js";import"./index-52P0W9nk.js";import"./renderedTicksSlice-C5ZCQr63.js";import"./index-o0g-BDEH.js";import"./fillDefinitions-CLllpUjY.js";import"./CartesianChart-DYlnZ2u0.js";import"./chartDataContext-BMZLJnb2.js";import"./CategoricalChart-BqHwAD4v.js";import"./CartesianAxis-XSvikrxb.js";import"./tags-1ets24TJ.js";import"./Layer-D0v9KyCV.js";import"./Text-oLtMopmd.js";import"./ZIndexLayer-rDT9BLxy.js";import"./Label-yOCy1oGJ.js";import"./types-mog1rw8M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-C6C8Etcv.js";import"./Curve-BYQQ9NpI.js";import"./step-Dkbmhpbi.js";import"./path-BBMZd4YL.js";import"./useAnimationId-MHZfR9lR.js";import"./dataEntryStyles-DduirTVo.js";import"./ActivePoints-CD7a8Yp8.js";import"./Dot-XYpOGxBi.js";import"./activeStyles-D5UiDrLI.js";import"./Symbols-CaVUkoWc.js";import"./symbol-BB771C5H.js";import"./ErrorBarContext-ByY8Q3XN.js";import"./SetGraphicalItem-D8YlIZgn.js";import"./ActiveShapeUtils-DppmQHeY.js";import"./useEffectiveDataKey-BVeLpo_A.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
