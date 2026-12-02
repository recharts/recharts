import{R as t}from"./iframe-DnN01vHc.js";import{z as a}from"./RechartsWrapper-BbuTxQX8.js";import{R as p}from"./zIndexSlice-D3gpD6xF.js";import{C as n}from"./ComposedChart-BfQziRmW.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DfM9iJb-.js";import{X as l}from"./XAxis-CcvuoObq.js";import{Y as h}from"./YAxis-zYcGWT-X.js";import{L as c}from"./Legend-UPEVJ6-h.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-2-1xizbL.js";import"./get-cmkoey9f.js";import"./axisSelectors-DpQnCAUq.js";import"./redux-toolkit.esm-CBFVjLl1.js";import"./index-CRLHPUw_.js";import"./index-WyVMRx0Y.js";import"./polarAxisSelectors-zoqiljhg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ybp5vOgC.js";import"./index-Bnm2rnhY.js";import"./index-xOGwNEHP.js";import"./renderedTicksSlice-BvHNMF1d.js";import"./index-DLIDaOxd.js";import"./fillDefinitions-C0LRStqN.js";import"./CartesianChart-CHcM0AC2.js";import"./chartDataContext-D4VkcqMK.js";import"./CategoricalChart-CQNXG4-L.js";import"./getRadiusAndStrokeWidthFromDot-N5XKQDiv.js";import"./Layer-fXjnh_Ub.js";import"./Curve-BmHcgOdA.js";import"./types-Bvjo7pxI.js";import"./step-DJu0bsI1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DqDXUaqz.js";import"./dataEntryStyles-BhtlkZv_.js";import"./Label-COanspfY.js";import"./Text-BPiyzv8j.js";import"./ZIndexLayer-Ds3u7zzC.js";import"./ActivePoints-BfwfRezb.js";import"./Dot-BU6jvBmj.js";import"./activeStyles-BXhwpEv0.js";import"./useAnimationId-C-g0fPcj.js";import"./Symbols-DmX81-Ik.js";import"./symbol-Nws3EsZ-.js";import"./ErrorBarContext-F5L9pXiP.js";import"./SetGraphicalItem-CMH2Wye7.js";import"./ActiveShapeUtils-D91j7FjT.js";import"./useEffectiveDataKey-CksSMp8A.js";import"./CartesianAxis-kYj2IwRr.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-D7E7GSLd.js";import"./uniqBy-sczlkksm.js";import"./iteratee-C-FaSwGt.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
