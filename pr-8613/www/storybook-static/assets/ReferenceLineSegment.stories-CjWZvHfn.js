import{R as e}from"./iframe-VOe1nMuu.js";import{R as i}from"./zIndexSlice-CUoPRfsy.js";import{C as n}from"./ComposedChart-DH06G7HR.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-Zpm9lrgT.js";import{X as s}from"./XAxis-D5hOizDw.js";import{Y as c}from"./YAxis-EHWs43I_.js";import{L as d}from"./Line-CLJUa5JG.js";import{R as g}from"./ReferenceLine-Dte-Ow3h.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fx7I8pib.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BHZwr-qF.js";import"./index-Dy6eY2V4.js";import"./index-BPjLXwh6.js";import"./RechartsWrapper-BKcG05ZG.js";import"./axisSelectors-CTNMWpEd.js";import"./polarAxisSelectors-vONKvU83.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BSKXG_dp.js";import"./index-BfoO6L3h.js";import"./renderedTicksSlice-DlJXnHEo.js";import"./index-mJv4s4Jo.js";import"./fillDefinitions-Y2CF4siJ.js";import"./CartesianChart-c2lxqIlL.js";import"./chartDataContext-DVK_3D31.js";import"./CategoricalChart-Bb7jSQuF.js";import"./CartesianAxis-Vjetyfr4.js";import"./tags-1ets24TJ.js";import"./Layer-159wcAB1.js";import"./Text-DQaELCIa.js";import"./ZIndexLayer-oHnQVygP.js";import"./Label-nPmSgcp8.js";import"./types-DfmHYHpB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-bY7R_-io.js";import"./dataEntryStyles-w0cQEc8b.js";import"./Curve-CQmT_NHH.js";import"./step-BEcx5Euq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CmuIejdS.js";import"./ActivePoints-DzMYRHaj.js";import"./Dot-BRQ6DUON.js";import"./Symbols-e4s0_Hp4.js";import"./symbol-DsaT1ahi.js";import"./activeStyles-Ddjk8B3W.js";import"./ErrorBarContext-BLyKgRUv.js";import"./SetGraphicalItem-CbpjkWJ-.js";import"./ActiveShapeUtils-BJH9ZYyS.js";import"./useEffectiveDataKey-CU62c4qm.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
