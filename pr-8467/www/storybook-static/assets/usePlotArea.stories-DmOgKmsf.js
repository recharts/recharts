import{R as t}from"./iframe-BSTtRxJK.js";import{x as a}from"./RechartsWrapper-DfSP7r7W.js";import{R as p}from"./zIndexSlice-CV15-643.js";import{C as n}from"./ComposedChart-CG4FTi7b.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-C_hGo77f.js";import{X as l}from"./XAxis-DhuSp2wQ.js";import{Y as h}from"./YAxis-CJE9mxMX.js";import{L as c}from"./Legend-AVw0Gq4g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bsg2pl_i.js";import"./get-cmkoey9f.js";import"./axisSelectors-3Y9VAkH9.js";import"./redux-toolkit.esm-dzKSh3dW.js";import"./index-9y9gPcP9.js";import"./index-C-7w-_xv.js";import"./polarAxisSelectors-BOQhpO9C.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Cql3Bal8.js";import"./index-B0mLPMVb.js";import"./index-L1W3Bqd8.js";import"./renderedTicksSlice-Bm4h7iVn.js";import"./index-CdLu5d9M.js";import"./fillDefinitions-ByXbX5oz.js";import"./CartesianChart-DCNX332J.js";import"./chartDataContext-ClipXWr2.js";import"./CategoricalChart-DFf3XETw.js";import"./getRadiusAndStrokeWidthFromDot-DjnlMfqc.js";import"./Layer-e2Tqphby.js";import"./Curve-ac8Ef68o.js";import"./types-DCKKfpGp.js";import"./step-BiKxeMql.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CTVB9evx.js";import"./dataEntryStyles-D3QP5I66.js";import"./Label-PQu3kGKW.js";import"./Text-CJFKIGoI.js";import"./ZIndexLayer-DhjW89O3.js";import"./ActivePoints-BZylIgzc.js";import"./Dot-Ci0Wr1QO.js";import"./activeStyles-CWGQmOoE.js";import"./useAnimationId-DyDxsaAA.js";import"./Symbols-D47VVVWf.js";import"./symbol-Dxz2XT-Q.js";import"./ErrorBarContext-xj57Mlmk.js";import"./SetGraphicalItem-CrB0Z35Q.js";import"./ActiveShapeUtils-B2Wv0zhq.js";import"./useEffectiveDataKey-DCsLLHan.js";import"./CartesianAxis-C_HUNIWl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DfMO1QYw.js";import"./uniqBy-BGBiWBv6.js";import"./iteratee-CZjYdynw.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
