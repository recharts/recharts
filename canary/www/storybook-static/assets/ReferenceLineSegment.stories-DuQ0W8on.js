import{R as e}from"./iframe-25SgtaQ2.js";import{R as i}from"./zIndexSlice-C7M5reVY.js";import{C as n}from"./ComposedChart-BQtw_qhC.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BJoVb4X5.js";import{X as s}from"./XAxis-BdN7Qk1B.js";import{Y as c}from"./YAxis-dGtGqDJA.js";import{L as d}from"./Line-Dq5IQ9_3.js";import{R as g}from"./ReferenceLine-V2er-fX2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-UBoi2Sg8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C45XkcTN.js";import"./index-B-EcK09u.js";import"./index-C1HO_YY8.js";import"./RechartsWrapper-Dbo5sz8r.js";import"./axisSelectors-B8qBnDiG.js";import"./polarAxisSelectors-Csc4DKL_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-j5TH2vaA.js";import"./index-Cd1QIUbL.js";import"./renderedTicksSlice-DMAbPBe3.js";import"./index-kXpQY95D.js";import"./fillDefinitions-PFf30y5w.js";import"./CartesianChart-w3QAO7oW.js";import"./chartDataContext-B1nrqHdl.js";import"./CategoricalChart-DxOYunwh.js";import"./CartesianAxis-D5xGIPAL.js";import"./tags-1ets24TJ.js";import"./Layer-CiCD1wu9.js";import"./Text-Cgcw9N4w.js";import"./ZIndexLayer-BSlcqeak.js";import"./Label-Cm87CCdn.js";import"./types-DysfE8QQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-WgIkWlxQ.js";import"./Curve-CG5AexMU.js";import"./step-CKqQwnZo.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BGhdQ1FH.js";import"./dataEntryStyles-CzLMzSWp.js";import"./ActivePoints-roKruvn3.js";import"./Dot-jpDm161s.js";import"./activeStyles-Dh1XJVdb.js";import"./Symbols-D3qEqDrP.js";import"./symbol-C12ysa3o.js";import"./ErrorBarContext-BCHP93Ye.js";import"./SetGraphicalItem-7hn-H4aM.js";import"./ActiveShapeUtils-D6QA4XHr.js";import"./useEffectiveDataKey-BAHiNkwc.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
