import{R as t}from"./iframe-DRblg1iq.js";import{z as a}from"./RechartsWrapper-B1ZBzOhL.js";import{R as p}from"./zIndexSlice-1VNgfiIx.js";import{C as n}from"./ComposedChart-C3PcNlH1.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-B8d5daL4.js";import{X as l}from"./XAxis-BrIfy6z3.js";import{Y as h}from"./YAxis-BApvokkp.js";import{L as c}from"./Legend-d3VvsIKV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DCj3UfV-.js";import"./get-cmkoey9f.js";import"./axisSelectors-DgmEbWqt.js";import"./redux-toolkit.esm-CRLyhcSY.js";import"./index-BCWrKW3W.js";import"./index-DOfVaLbQ.js";import"./polarAxisSelectors-BCH5NvA_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DFIb94Z1.js";import"./index-CJI6eVS0.js";import"./index-BraNXv9q.js";import"./renderedTicksSlice-Ci9Zjg3I.js";import"./index-Vecg3C_w.js";import"./fillDefinitions-CmmWowCI.js";import"./CartesianChart-D5PuMxIp.js";import"./chartDataContext-Nmc8mrg7.js";import"./CategoricalChart-_beCaU-k.js";import"./getRadiusAndStrokeWidthFromDot-0ts4N2uQ.js";import"./Layer-hCAerq6S.js";import"./Curve-iz83YYKQ.js";import"./types-DrJEMYa8.js";import"./step-CALQvHKx.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DhCENCMO.js";import"./dataEntryStyles-H1WlsWJJ.js";import"./Label-B-XJfpdf.js";import"./Text-CpYgVWy9.js";import"./ZIndexLayer-BRBKqlBA.js";import"./ActivePoints-YPuXyjdy.js";import"./Dot-BpwhXDK-.js";import"./activeStyles-uHrvxsXI.js";import"./useAnimationId-DEKjjded.js";import"./Symbols-SLt5SWuZ.js";import"./symbol-DcySZlUF.js";import"./ErrorBarContext-Bt_DPDrz.js";import"./SetGraphicalItem-hMzEW3Lo.js";import"./ActiveShapeUtils-Cysf2j8k.js";import"./useEffectiveDataKey-hFafcB5z.js";import"./CartesianAxis-DKZ4E9d3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-B2LiEMsK.js";import"./uniqBy-CBkLYrGl.js";import"./iteratee-DufYBovA.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
