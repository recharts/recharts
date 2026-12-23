import{R as e}from"./iframe-BKbzpc9F.js";import{R as i}from"./zIndexSlice-whSzxLuy.js";import{C as n}from"./ComposedChart-BQdhAsyL.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BPJFqxwv.js";import{X as s}from"./XAxis-DcJx7B7q.js";import{Y as c}from"./YAxis-BVumdnyZ.js";import{L as d}from"./Line-FTHzq7I5.js";import{R as g}from"./ReferenceLine-C2LAdoQc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BhzQLT97.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B63v5tK6.js";import"./index-DZH3ERku.js";import"./index-B4D3SGAq.js";import"./RechartsWrapper-DmdrEyUY.js";import"./axisSelectors-zXyD4Hry.js";import"./polarAxisSelectors-B9XmhM5D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CKeBO3Zh.js";import"./index-cufGirDL.js";import"./renderedTicksSlice-D7T-ckGs.js";import"./index-DVNcEziL.js";import"./fillDefinitions-DP-IIanh.js";import"./CartesianChart-B6UpJCKi.js";import"./chartDataContext-BfzHPWfm.js";import"./CategoricalChart-CAdKp0SV.js";import"./CartesianAxis-DxPBZBK-.js";import"./tags-1ets24TJ.js";import"./Layer-LqrRcF8c.js";import"./Text-DrxIdZGX.js";import"./ZIndexLayer-DqVfkzfH.js";import"./Label-CwqB9uS2.js";import"./types-CQGbymIq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-BLTyt6hI.js";import"./dataEntryStyles-_T3_AIMW.js";import"./Curve-Di9sGgU7.js";import"./step-Crp2aZw5.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CBalTV-K.js";import"./ActivePoints-Bart4qM-.js";import"./Dot-D7OTV4T4.js";import"./Symbols-DQrXZ8Fe.js";import"./symbol-DTxJ33kn.js";import"./activeStyles-C6w9r86G.js";import"./ErrorBarContext-CExw3_fe.js";import"./SetGraphicalItem-D6m8XRnx.js";import"./ActiveShapeUtils-CybG6HPt.js";import"./useEffectiveDataKey-bGrkve_B.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
