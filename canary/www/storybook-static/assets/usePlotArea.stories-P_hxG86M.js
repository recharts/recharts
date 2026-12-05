import{R as t}from"./iframe-SyaU68yF.js";import{x as a}from"./RechartsWrapper-DPkCh3vb.js";import{R as p}from"./zIndexSlice-CtNrcv30.js";import{C as n}from"./ComposedChart-BMcDrbCd.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DXASgygX.js";import{X as l}from"./XAxis-CLZvhB6l.js";import{Y as h}from"./YAxis-d41tlXcG.js";import{L as c}from"./Legend-DGxMkxUC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYYilsNf.js";import"./get-cmkoey9f.js";import"./axisSelectors-ByZTXujw.js";import"./redux-toolkit.esm-nqqMFDeZ.js";import"./index-lQ9q5kLV.js";import"./index-DFqMgF5o.js";import"./polarAxisSelectors-Cz3KeMLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ClxiSEd_.js";import"./index-Br2H4P_V.js";import"./index-B1y26Eso.js";import"./renderedTicksSlice-EYL9Ghnn.js";import"./index-CzPF9jRb.js";import"./fillDefinitions-1PXV3F2C.js";import"./CartesianChart-BiMwy-Vl.js";import"./chartDataContext-Dh0kMZfM.js";import"./CategoricalChart-C747QVri.js";import"./getRadiusAndStrokeWidthFromDot--GsJJWGX.js";import"./Layer-D8iz9DIZ.js";import"./Curve-CtL_P7_u.js";import"./types-jx6leKxW.js";import"./step-CZIiDLUI.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D_zuSfcx.js";import"./dataEntryStyles-DKZoePGl.js";import"./Label-BPPfrLQK.js";import"./Text-Cmeu-ARR.js";import"./ZIndexLayer-BUXhgq2j.js";import"./ActivePoints-D3gGI0mI.js";import"./Dot-DRcnzIEh.js";import"./activeStyles-C0ZUBH63.js";import"./useAnimationId-CWdFf4Aj.js";import"./Symbols-GbjClDzx.js";import"./symbol-C1dSnPg6.js";import"./ErrorBarContext-BBt92v7D.js";import"./SetGraphicalItem-BMNCtgNE.js";import"./ActiveShapeUtils-CsRWPNO5.js";import"./useEffectiveDataKey-CkNkDFTM.js";import"./CartesianAxis-D3oS1Rpw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-C45f9rXS.js";import"./uniqBy-uEPuJ8Zf.js";import"./iteratee-pXtvU3LM.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
