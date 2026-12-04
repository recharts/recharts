import{R as t}from"./iframe-BOQ4TPPn.js";import{x as a}from"./RechartsWrapper-D-zyLTwy.js";import{R as p}from"./zIndexSlice-BTa5LeHk.js";import{C as n}from"./ComposedChart-DL54wuyB.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Dx7rbyon.js";import{X as l}from"./XAxis-CGSzTTtO.js";import{Y as h}from"./YAxis-DFNOkMwb.js";import{L as c}from"./Legend-Bz5Rae_w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUBwQStk.js";import"./get-cmkoey9f.js";import"./axisSelectors-nnGwhWra.js";import"./redux-toolkit.esm-BjkwW_iT.js";import"./index-Bzyb_NHg.js";import"./index-BrEPFNzL.js";import"./polarAxisSelectors-6r38Ws7A.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WBXXbIn7.js";import"./index-DEeDddOa.js";import"./index-BAyqBD0R.js";import"./renderedTicksSlice-Bz85f47y.js";import"./index-Cc2LeP19.js";import"./fillDefinitions-0CZ5pJHy.js";import"./CartesianChart-B_jRyQVD.js";import"./chartDataContext-DJEvXhDS.js";import"./CategoricalChart-BnjRqHud.js";import"./getRadiusAndStrokeWidthFromDot-4nd-Z2td.js";import"./Layer-JDHvRsHA.js";import"./Curve-CYPirR0z.js";import"./types-BLm7htka.js";import"./step-yhVUcxTD.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DVEVFpEb.js";import"./dataEntryStyles-Bq0CGuel.js";import"./Label-Ck8stOM6.js";import"./Text-G7hz2re4.js";import"./ZIndexLayer-srvUwcH0.js";import"./ActivePoints-k3Jt7pc6.js";import"./Dot-BJc3hKeT.js";import"./activeStyles-iQSuByAb.js";import"./useAnimationId-CoUkvj67.js";import"./Symbols-D97IrPCq.js";import"./symbol-IQWT26E8.js";import"./ErrorBarContext-BKBLU3lK.js";import"./SetGraphicalItem-BZDS-5ZE.js";import"./ActiveShapeUtils-BxPwYRdg.js";import"./useEffectiveDataKey-1POVgpGG.js";import"./CartesianAxis-BHotDXJL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-BASfHyHM.js";import"./uniqBy-B1WFxggm.js";import"./iteratee-BuGllaNP.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
