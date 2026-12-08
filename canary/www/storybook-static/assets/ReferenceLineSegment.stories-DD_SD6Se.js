import{R as e}from"./iframe-DHWBvlXi.js";import{R as i}from"./zIndexSlice-BcGk3Fc4.js";import{C as n}from"./ComposedChart-DAaqcA2r.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-B9GgGM6t.js";import{X as s}from"./XAxis-B3HgEWrK.js";import{Y as c}from"./YAxis-CLpqgkh2.js";import{L as d}from"./Line-DuOF1Lqr.js";import{R as g}from"./ReferenceLine-p0drAKnH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bqqk4yoz.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B-q2SgOJ.js";import"./index-DBEH4e3K.js";import"./index-BMhYwxbm.js";import"./RechartsWrapper-XmiohhEx.js";import"./axisSelectors-BBOtORug.js";import"./polarAxisSelectors-BI5UiJ8r.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6iGtTLG.js";import"./index-fcwDqutU.js";import"./index-HTPsjNQo.js";import"./renderedTicksSlice-Dz8vjfaZ.js";import"./index-BakEhIlh.js";import"./fillDefinitions-DKQklaKS.js";import"./CartesianChart-Dolvc4yk.js";import"./chartDataContext-BgXFJGzY.js";import"./CategoricalChart-DqpgQ3rE.js";import"./CartesianAxis-DceEC92R.js";import"./Layer-C0o-r4cQ.js";import"./Text-BlFB4WQf.js";import"./ZIndexLayer--aAicxP1.js";import"./Label-Ce3j4fvX.js";import"./types-D3yZF-f4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-cjkR2GPc.js";import"./Curve-DW3j8fJg.js";import"./step-CeNzJbxg.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DFB_N62P.js";import"./useAnimationId-BJhcgvzm.js";import"./dataEntryStyles-DeeYz7o-.js";import"./ActivePoints-CWemPrK4.js";import"./Dot-DbvtmlZO.js";import"./activeStyles-Dvi_WpPF.js";import"./Symbols-G-X1PO2k.js";import"./symbol-BA_r60ES.js";import"./ErrorBarContext-u6mCNPCf.js";import"./SetGraphicalItem-DbLQWiWM.js";import"./ActiveShapeUtils-CPGmVZf5.js";import"./useEffectiveDataKey-CpI260r0.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
