import{R as e}from"./iframe-DRblg1iq.js";import{R as i}from"./zIndexSlice-1VNgfiIx.js";import{C as n}from"./ComposedChart-C3PcNlH1.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-iTRkMlaV.js";import{X as s}from"./XAxis-BrIfy6z3.js";import{Y as c}from"./YAxis-BApvokkp.js";import{L as d}from"./Line-B8d5daL4.js";import{R as g}from"./ReferenceLine-B-JB-MEe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DCj3UfV-.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CRLyhcSY.js";import"./index-BCWrKW3W.js";import"./index-DOfVaLbQ.js";import"./RechartsWrapper-B1ZBzOhL.js";import"./axisSelectors-DgmEbWqt.js";import"./polarAxisSelectors-BCH5NvA_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DFIb94Z1.js";import"./index-CJI6eVS0.js";import"./index-BraNXv9q.js";import"./renderedTicksSlice-Ci9Zjg3I.js";import"./index-Vecg3C_w.js";import"./fillDefinitions-CmmWowCI.js";import"./CartesianChart-D5PuMxIp.js";import"./chartDataContext-Nmc8mrg7.js";import"./CategoricalChart-_beCaU-k.js";import"./CartesianAxis-DKZ4E9d3.js";import"./Layer-hCAerq6S.js";import"./Text-CpYgVWy9.js";import"./ZIndexLayer-BRBKqlBA.js";import"./Label-B-XJfpdf.js";import"./types-DrJEMYa8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-0ts4N2uQ.js";import"./Curve-iz83YYKQ.js";import"./step-CALQvHKx.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DhCENCMO.js";import"./dataEntryStyles-H1WlsWJJ.js";import"./ActivePoints-YPuXyjdy.js";import"./Dot-BpwhXDK-.js";import"./activeStyles-uHrvxsXI.js";import"./useAnimationId-DEKjjded.js";import"./Symbols-SLt5SWuZ.js";import"./symbol-DcySZlUF.js";import"./ErrorBarContext-Bt_DPDrz.js";import"./SetGraphicalItem-hMzEW3Lo.js";import"./ActiveShapeUtils-Cysf2j8k.js";import"./useEffectiveDataKey-hFafcB5z.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
