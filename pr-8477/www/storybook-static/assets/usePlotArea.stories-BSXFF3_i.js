import{R as t}from"./iframe-BAFUS_wY.js";import{x as a}from"./RechartsWrapper-BndIalUN.js";import{R as p}from"./zIndexSlice-QND-G94E.js";import{C as n}from"./ComposedChart-yhAA7p_y.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-uyE1klTw.js";import{X as l}from"./XAxis-DjSAi5Zm.js";import{Y as h}from"./YAxis-VsVHOzgl.js";import{L as c}from"./Legend-D5vmJo_r.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2-8ZxPn.js";import"./get-cmkoey9f.js";import"./axisSelectors-C4qKTFyt.js";import"./redux-toolkit.esm-DLOG9G-B.js";import"./index-BkgM7F0J.js";import"./index-BeynaIMj.js";import"./polarAxisSelectors-DBD__i7_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B0xn4Vh7.js";import"./index-B0p6ovJJ.js";import"./index-DrpEaFPc.js";import"./renderedTicksSlice-Cf_ikFDr.js";import"./index-BPLyBFsH.js";import"./fillDefinitions-D_g28KAH.js";import"./CartesianChart-BnIlSx62.js";import"./chartDataContext-rPbmsiMB.js";import"./CategoricalChart-BJZzE8UQ.js";import"./getRadiusAndStrokeWidthFromDot-lFE0Sdiq.js";import"./Layer-B7K3XGPN.js";import"./Curve-D3izBD0v.js";import"./types-CjnTzCkV.js";import"./step-DCaKMN7e.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DCmaTrGd.js";import"./dataEntryStyles-6Hj-cOnp.js";import"./Label-mgzxH2ee.js";import"./Text-CGQ7RtGW.js";import"./ZIndexLayer-DL8i5Z4S.js";import"./ActivePoints-CPdV1BuE.js";import"./Dot-Bb0fXrp4.js";import"./activeStyles-BsQLe82X.js";import"./useAnimationId-BPrpuoVM.js";import"./Symbols-CNhBdW7-.js";import"./symbol-DJWyrykc.js";import"./ErrorBarContext-BtQiw6D0.js";import"./SetGraphicalItem-DSTcatri.js";import"./ActiveShapeUtils-B6G3x3nE.js";import"./useEffectiveDataKey-Dr1hm28L.js";import"./CartesianAxis-DZItNzMD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DbJOODdT.js";import"./uniqBy-sLM6ejkz.js";import"./iteratee-D_UhJ8ST.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
