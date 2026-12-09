import{R as e}from"./iframe-B-V58is5.js";import{R as i}from"./zIndexSlice-CAV3oWw7.js";import{C as n}from"./ComposedChart-C2v7FanK.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DjaE2eXY.js";import{X as s}from"./XAxis-lvsf776u.js";import{Y as c}from"./YAxis-CJDQjdtJ.js";import{L as d}from"./Line-DaZS6no-.js";import{R as g}from"./ReferenceLine-3V7M7CM_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Btxs2YTM.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-Cp9IX2Zg.js";import"./index-GVNtTVVW.js";import"./index-BFXpDljf.js";import"./RechartsWrapper-UiBj3DHa.js";import"./axisSelectors-BfBDUKvf.js";import"./polarAxisSelectors-miXdMj3J.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BMVmFOX5.js";import"./index-Bq6spHqV.js";import"./renderedTicksSlice-BsCZstQ_.js";import"./index-Bjw6iaOh.js";import"./fillDefinitions-CG9jMRiW.js";import"./CartesianChart-CewrGy0w.js";import"./chartDataContext-CsQLPS3w.js";import"./CategoricalChart-DgVbShgo.js";import"./CartesianAxis-O2-fFzcH.js";import"./Layer-C_cS4bYV.js";import"./Text-Ts1WnO2x.js";import"./ZIndexLayer-rQY6Uf3k.js";import"./Label-DGDfwhds.js";import"./types-Cflv2m62.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getRadiusAndStrokeWidthFromDot-B-sc7QrB.js";import"./Curve-B87m-Sz0.js";import"./step-CYo3k1eb.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CCYGuuR0.js";import"./useAnimationId-seCtbb7_.js";import"./dataEntryStyles-BRQlwXs9.js";import"./ActivePoints-DVaOKY0s.js";import"./Dot-CQGVQx69.js";import"./activeStyles-Bi2q7YwG.js";import"./Symbols-BBqAkQU2.js";import"./symbol-DUmGgNXq.js";import"./ErrorBarContext-PaS8LAiF.js";import"./SetGraphicalItem-CS_QjJgg.js";import"./ActiveShapeUtils-DL5-XE7B.js";import"./useEffectiveDataKey-Bzmv3ucO.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
