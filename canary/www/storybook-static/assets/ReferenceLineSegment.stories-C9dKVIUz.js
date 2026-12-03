import{R as e}from"./iframe-B4e8_k8Z.js";import{R as i}from"./zIndexSlice-CdlBxSeW.js";import{C as n}from"./ComposedChart-CHmLa6XG.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-BncJVt5C.js";import{X as s}from"./XAxis-BYsLajHC.js";import{Y as c}from"./YAxis-Dm54rH_o.js";import{L as d}from"./Line-97PvnYVA.js";import{R as g}from"./ReferenceLine-B9Jd4sbp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgemFMKB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Dhm7iTLn.js";import"./index-iIR_zHwd.js";import"./index-DpFMyQ87.js";import"./RechartsWrapper-CKHh1376.js";import"./axisSelectors-Br9S66F8.js";import"./polarAxisSelectors-6whLT6Mp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C5NX7GHh.js";import"./index-CcYi9a6Y.js";import"./index-D96XhJbk.js";import"./renderedTicksSlice-BCxo11J8.js";import"./index-D2WG-wpD.js";import"./fillDefinitions-D5qW5ZdU.js";import"./CartesianChart-HAClk8o5.js";import"./chartDataContext-CxatgtEH.js";import"./CategoricalChart-BE7flgFR.js";import"./CartesianAxis-CqyG1uVc.js";import"./Layer-Ba4bblTP.js";import"./Text-0crEHsOY.js";import"./ZIndexLayer-CBibagxX.js";import"./Label-DK8EA1j0.js";import"./types-efI9PxDn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-WPPXHgvB.js";import"./Curve-BpAXyjK6.js";import"./step-BNvFNA-I.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B2_tsgt1.js";import"./dataEntryStyles-DYAHFhb6.js";import"./ActivePoints-Be-g7KLI.js";import"./Dot-AIh2C5oJ.js";import"./activeStyles-BzeVopT9.js";import"./useAnimationId-Dm8jPfkV.js";import"./Symbols-DQ_wxBQu.js";import"./symbol-Bkvv5tWw.js";import"./ErrorBarContext-CmEF10v0.js";import"./SetGraphicalItem-CE_nEu8n.js";import"./ActiveShapeUtils-D-JFQi7z.js";import"./useEffectiveDataKey-txqzgvTQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
