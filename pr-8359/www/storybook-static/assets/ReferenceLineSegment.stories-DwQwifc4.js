import{R as e}from"./iframe-De6ixBlQ.js";import{R as i}from"./zIndexSlice-CPUpv7mz.js";import{C as n}from"./ComposedChart-Cr-HCLym.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid--n0EsKh5.js";import{X as s}from"./XAxis-CuocypRp.js";import{Y as c}from"./YAxis-C6sHfNvN.js";import{L as d}from"./Line-CvdyVzUR.js";import{R as g}from"./ReferenceLine-CpXIR4-V.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CxtH85yf.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C6GANHpM.js";import"./index-a7LkD3TA.js";import"./index-COXk3YXK.js";import"./RechartsWrapper-BGaVVsOx.js";import"./axisSelectors-CIJ_M7Ag.js";import"./polarAxisSelectors-DKVk6D_7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-tr8OMB99.js";import"./index-ClmbjtjF.js";import"./index-Ckzvqs9s.js";import"./renderedTicksSlice-B1QMItVY.js";import"./index-BEwZwLoB.js";import"./fillDefinitions-CeYlGS3E.js";import"./CartesianChart-BSKbGFvw.js";import"./chartDataContext-Cks4JwNB.js";import"./CategoricalChart-IrJt1uCU.js";import"./CartesianAxis-D3BxLFpk.js";import"./Layer-CXOHQknq.js";import"./Text-BNoMOoec.js";import"./ZIndexLayer-B70XrTLG.js";import"./Label-CR2EuxdA.js";import"./types-7n56HYB-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BsvLm7xT.js";import"./Curve-WaAczhUF.js";import"./step-V-WsPLN1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BUEC4QAa.js";import"./dataEntryStyles-D6fFmwbe.js";import"./ActivePoints-BgPGY9lH.js";import"./Dot-DvGQ7gao.js";import"./activeStyles-CWYsPoZO.js";import"./useAnimationId-CacLCVJo.js";import"./Symbols-kEG3Znr-.js";import"./symbol-CIjqThw7.js";import"./ErrorBarContext-f7iQY3YH.js";import"./SetGraphicalItem-CZKnDe4J.js";import"./ActiveShapeUtils-BbzGabfA.js";import"./useEffectiveDataKey-Det62Cri.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
