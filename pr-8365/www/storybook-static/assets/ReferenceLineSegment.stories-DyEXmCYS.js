import{R as e}from"./iframe-CQCHoacD.js";import{R as i}from"./zIndexSlice-C-r1f8hb.js";import{C as n}from"./ComposedChart-OVQl0xRT.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BBzNZPfc.js";import{X as s}from"./XAxis-tZQbYXCz.js";import{Y as c}from"./YAxis-B59wVLux.js";import{L as d}from"./Line-BOKw9_s-.js";import{R as g}from"./ReferenceLine-b1LBoQrd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmoRpUpZ.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-S8AQYZmv.js";import"./index-CW-gH5Wa.js";import"./index-DGDDvMP8.js";import"./RechartsWrapper-DElUt5IE.js";import"./axisSelectors-D9k1x4sg.js";import"./polarAxisSelectors-B0AXIJ6u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D7Qfm4RK.js";import"./index-BUCsJgGW.js";import"./index-CdiV6UXg.js";import"./renderedTicksSlice-CXuMLIvN.js";import"./index-BeE2t3Yk.js";import"./fillDefinitions-DGdw97In.js";import"./CartesianChart-ZchmToXp.js";import"./chartDataContext-OOpMCpAM.js";import"./CategoricalChart-CvMlSYiB.js";import"./CartesianAxis-DnpZc3fA.js";import"./Layer-BcLgp8Sh.js";import"./Text-CdezWe5P.js";import"./ZIndexLayer-DVFmYNIi.js";import"./Label-FdL-laeu.js";import"./types-D4215Agn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-lWSY-45V.js";import"./Curve-1NQk-pox.js";import"./step-BRpXnKya.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-LUavkYXb.js";import"./dataEntryStyles-DSZ9Z7ue.js";import"./ActivePoints-CIyyD-dw.js";import"./Dot-Ce6W6_qU.js";import"./activeStyles-C_e0Gb3b.js";import"./useAnimationId-DWBksYm2.js";import"./Symbols-Bj1yyiju.js";import"./symbol-G5Jil8xH.js";import"./ErrorBarContext-BAjdtJ9R.js";import"./SetGraphicalItem-CIN6vzMJ.js";import"./ActiveShapeUtils-CQ-SPu-i.js";import"./useEffectiveDataKey-CUeWlh9m.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
