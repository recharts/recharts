import{R as e}from"./iframe-DNVIKvRV.js";import{R as i}from"./zIndexSlice-EGKKax6F.js";import{C as n}from"./ComposedChart-DR-JLFVR.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-CzbhuM4s.js";import{X as s}from"./XAxis-Bls4w4fQ.js";import{Y as c}from"./YAxis-D2_MfbSv.js";import{L as d}from"./Line-BQ4JnC4O.js";import{R as g}from"./ReferenceLine-BeKpcSiZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLKDVvrg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dbb46TLp.js";import"./index-BUiZeIds.js";import"./index-D1YPJHEp.js";import"./RechartsWrapper-CrOf8K3F.js";import"./axisSelectors-DY9OCNGL.js";import"./polarAxisSelectors-CJlVdb_3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-COHWr3iQ.js";import"./index-DX4PbeDL.js";import"./renderedTicksSlice-DbVQCepV.js";import"./index-Cz5wHV_f.js";import"./fillDefinitions-DkIBoTBk.js";import"./CartesianChart-BFkG_t-n.js";import"./chartDataContext-Bebyjb2Y.js";import"./CategoricalChart-eTscwbQm.js";import"./CartesianAxis-DsAHcrfS.js";import"./tags-1ets24TJ.js";import"./Layer-R6JCKlsr.js";import"./Text-ImmwMpcx.js";import"./ZIndexLayer-Akpva6c8.js";import"./Label-Dd8TjELc.js";import"./types-BJ1EmATB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CH8hJ7Xe.js";import"./step-CqJ3eBrJ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DXkSVqdj.js";import"./dataEntryStyles-C_mWPzfY.js";import"./ActivePoints-DS0uORpL.js";import"./Dot-CHEBHaqF.js";import"./Symbols-BOVOTdY_.js";import"./symbol-C8bgm2wu.js";import"./activeStyles-BQO_M73m.js";import"./ErrorBarContext-Btt-N7DT.js";import"./SetGraphicalItem-CPcgKfVN.js";import"./useIsDotOffScreen-GydvIMPV.js";import"./ActiveShapeUtils-BNzq39we.js";import"./useEffectiveDataKey-CoFjAcli.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
