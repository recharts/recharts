import{R as e}from"./iframe-BvLUXgKZ.js";import{R as i}from"./zIndexSlice-CqlmacNm.js";import{C as n}from"./ComposedChart-D-gz6kVM.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-S198N7D4.js";import{X as s}from"./XAxis-D3SE_fx9.js";import{Y as c}from"./YAxis-wmgJVbzZ.js";import{L as d}from"./Line-DrH3yZvD.js";import{R as g}from"./ReferenceLine-CAuwtzgo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-no6nVUZA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bafknuc0.js";import"./index-Ch75ml2R.js";import"./index-Dp5_V057.js";import"./RechartsWrapper-DNDwea1v.js";import"./axisSelectors-DpfXO36q.js";import"./viewport-DdMX9sNQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-0w28Ldah.js";import"./index-DS8M_OC2.js";import"./renderedTicksSlice-Cx0aVDXr.js";import"./index-CHTibdx5.js";import"./fillDefinitions-CjX3-cc0.js";import"./CartesianChart-Dqq-xfqH.js";import"./chartDataContext-b1jcT_QD.js";import"./CategoricalChart-yaOHLe8E.js";import"./getTicks-BU1Fo3lx.js";import"./Text-D3ty6elK.js";import"./ZIndexLayer-CcgcfUah.js";import"./CartesianAxis-Dmdbnas0.js";import"./tags-1ets24TJ.js";import"./Layer-JIyfL-BB.js";import"./Label-D1jbloXc.js";import"./types-BXVpiWZ_.js";import"./zoomAnimationRegistry-BT91Wzqi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DJ7Tb-U3.js";import"./step-CAEB3793.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CDKGFLbS.js";import"./dataEntryStyles-D-AKvGw4.js";import"./ActivePoints-BNLlulZq.js";import"./Dot-CtD0RX8V.js";import"./Symbols-Dbd8mLMO.js";import"./symbol-Bdrsxll3.js";import"./activeStyles-CQzlekkc.js";import"./ErrorBarContext-CG0WuBoW.js";import"./SetGraphicalItem-bjnkb8xr.js";import"./useIsDotOffScreen-CexT-jLg.js";import"./ActiveShapeUtils-CuddOF3Q.js";import"./useEffectiveDataKey-D7IhkBQB.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
