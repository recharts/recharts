import{R as t}from"./iframe-DrcbmmTE.js";import{x as a}from"./RechartsWrapper-DH4O18rG.js";import{R as p}from"./zIndexSlice-C4kRHFcQ.js";import{C as n}from"./ComposedChart-DLBw4Pyi.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DJu_R2wa.js";import{X as l}from"./XAxis-CpmgTk3e.js";import{Y as h}from"./YAxis-5_rSTIbf.js";import{L as c}from"./Legend-BtozJztX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Q0u-Ht.js";import"./get-cmkoey9f.js";import"./axisSelectors-BLw8Datj.js";import"./redux-toolkit.esm-BCFP0bhf.js";import"./index-B8ocX0Wf.js";import"./index-Goh0PaS4.js";import"./polarAxisSelectors-BqvmbRvk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BTVZPC3r.js";import"./index-Ti_jeQTa.js";import"./index-D36iL68d.js";import"./renderedTicksSlice-Bnr3CHR6.js";import"./index-D-h4gSdr.js";import"./fillDefinitions-BZdRTsNK.js";import"./CartesianChart-B4lCh_oA.js";import"./chartDataContext-BHgbNbYK.js";import"./CategoricalChart-Ck_2Qlg9.js";import"./getRadiusAndStrokeWidthFromDot-CDNdSo69.js";import"./Layer-BIJsBAse.js";import"./Curve-GNVEwwDt.js";import"./types-fx08zSWR.js";import"./step-bj-CW8ky.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-2yGQc4MY.js";import"./dataEntryStyles-CBj08ON9.js";import"./Label-DSDvQFpU.js";import"./Text-Co_Op4vO.js";import"./ZIndexLayer-L6-zwPBi.js";import"./ActivePoints-DRz1HYLR.js";import"./Dot-Bsyh-wK_.js";import"./activeStyles-DYMCMEAV.js";import"./useAnimationId-_1KK6CaT.js";import"./Symbols-bYHIcoW5.js";import"./symbol-D__c1r_d.js";import"./ErrorBarContext-Cf0wYsiW.js";import"./SetGraphicalItem-D7h4Jr8f.js";import"./ActiveShapeUtils-BC6MgN-Y.js";import"./useEffectiveDataKey-BBIokee7.js";import"./CartesianAxis-Dzxmk6rQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-CmrYc0kg.js";import"./uniqBy-C1igHVfV.js";import"./iteratee-Ky8xTyXb.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
