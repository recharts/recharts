import{R as t}from"./iframe-xSamMAt2.js";import{x as a}from"./RechartsWrapper-D6nDSK0V.js";import{R as p}from"./zIndexSlice-B6D6nz-k.js";import{C as n}from"./ComposedChart-C7a_sLpP.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-TMllpal6.js";import{X as l}from"./XAxis-BWXm8WcY.js";import{Y as h}from"./YAxis-5PmpudOZ.js";import{L as c}from"./Legend-gyu4i9r7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CtACSbDX.js";import"./get-cmkoey9f.js";import"./axisSelectors-DpYndHRi.js";import"./redux-toolkit.esm-CSe0YdrT.js";import"./index-BzYhw7Lt.js";import"./index-CWLdq_UW.js";import"./polarAxisSelectors-YAUNslfK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DFzsg-L-.js";import"./index-CEUvqRlK.js";import"./index-COYBghZ-.js";import"./renderedTicksSlice-CDedQplA.js";import"./index-l1LLXQv5.js";import"./fillDefinitions-DCVd5027.js";import"./CartesianChart-DeImSvwo.js";import"./chartDataContext-Cw90ouW-.js";import"./CategoricalChart-hgi4u2Cj.js";import"./getRadiusAndStrokeWidthFromDot-CJL8Ut-m.js";import"./Layer-CTGc-K0x.js";import"./Curve-DX4EHsBg.js";import"./types-Dtqsw26i.js";import"./step-CGNkKFow.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C-5zgueW.js";import"./dataEntryStyles-7xRwLWjJ.js";import"./Label-BmcTDRwN.js";import"./Text-Bj5BgFXV.js";import"./ZIndexLayer-CcrcQCA5.js";import"./ActivePoints-o7DdhO5e.js";import"./Dot-ByAvfgcx.js";import"./activeStyles-DhY_mseZ.js";import"./useAnimationId-MZK6ttd2.js";import"./Symbols-8NcEaW1n.js";import"./symbol-CaD_siND.js";import"./ErrorBarContext-DbhMGC4y.js";import"./SetGraphicalItem-Jn4xtAjv.js";import"./ActiveShapeUtils-8tt5vLaA.js";import"./useEffectiveDataKey-Cw5fZiBr.js";import"./CartesianAxis-BmjIZ0ze.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DjkJSqwp.js";import"./uniqBy-CSMnZM2x.js";import"./iteratee-DE2nildX.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
