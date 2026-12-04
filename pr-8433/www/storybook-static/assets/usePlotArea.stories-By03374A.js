import{R as t}from"./iframe-DGK7ftz0.js";import{x as a}from"./RechartsWrapper-1Ukjj6JU.js";import{R as p}from"./zIndexSlice-Dz-dPokz.js";import{C as n}from"./ComposedChart-CFxz_cij.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DyQM1lt-.js";import{X as l}from"./XAxis-CmRF6NLt.js";import{Y as h}from"./YAxis-lzmryVHz.js";import{L as c}from"./Legend-D3F03W60.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-akUUVTvU.js";import"./get-cmkoey9f.js";import"./axisSelectors-CV1muoOR.js";import"./redux-toolkit.esm-U3D2IsDH.js";import"./index-EgHmP0q7.js";import"./index-DYMfj0qp.js";import"./polarAxisSelectors-C0m5MCF0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3eHVvZ2.js";import"./index-C08Q30EB.js";import"./index-BNAwBu-h.js";import"./renderedTicksSlice-DPxUqE76.js";import"./index-P1d4iAqI.js";import"./fillDefinitions-DRPWsASc.js";import"./CartesianChart-ChAtQvw0.js";import"./chartDataContext-DgMb0i64.js";import"./CategoricalChart-3YRg5HVM.js";import"./getRadiusAndStrokeWidthFromDot-Bq4G9SOq.js";import"./Layer-DHy9Vh_A.js";import"./Curve-DbXw_t77.js";import"./types-CrvBZoi4.js";import"./step-uvsIV_DB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CsMiRqeQ.js";import"./dataEntryStyles-lEAS4YlU.js";import"./Label-DFnkEgTG.js";import"./Text-1Cmp6WqQ.js";import"./ZIndexLayer-ChM1w7wV.js";import"./ActivePoints-BHpdG5ep.js";import"./Dot-f0WKIG3t.js";import"./activeStyles-DwwCuQt3.js";import"./useAnimationId-anWuNFrB.js";import"./Symbols-DDPDyP9r.js";import"./symbol-DUcwY-Cz.js";import"./ErrorBarContext-DCsxjvAN.js";import"./SetGraphicalItem-a3pbySYW.js";import"./ActiveShapeUtils-B8_13Bcq.js";import"./useEffectiveDataKey-D7uJ8kcO.js";import"./CartesianAxis-Bf7Npq0d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-BVhenc7R.js";import"./uniqBy-D2VTcnON.js";import"./iteratee-BR2GuT-t.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
