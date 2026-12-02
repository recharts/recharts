import{R as t}from"./iframe-CaRL06_q.js";import{z as a}from"./RechartsWrapper-B5H8LQiG.js";import{R as p}from"./zIndexSlice-B3-EXDSn.js";import{C as n}from"./ComposedChart-DxHjwnGk.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CitrF506.js";import{X as l}from"./XAxis-BZYW8fNw.js";import{Y as h}from"./YAxis-B1YRibEO.js";import{L as c}from"./Legend-DSWjdAMA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUuP1dQg.js";import"./get-cmkoey9f.js";import"./axisSelectors-DupxNv6A.js";import"./redux-toolkit.esm-CZtCFflw.js";import"./index-CUFtJBvv.js";import"./index-Cc-J8AIn.js";import"./polarAxisSelectors-Dd4CfOxC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bab0EpP9.js";import"./index-BKhD2lkw.js";import"./index-C1vFXapm.js";import"./renderedTicksSlice-s_xYCdAI.js";import"./index-D7zmHCNL.js";import"./fillDefinitions-Dxrl2rgS.js";import"./CartesianChart-BikTPWpC.js";import"./chartDataContext-C4XNpRE_.js";import"./CategoricalChart-BimSVwvC.js";import"./getRadiusAndStrokeWidthFromDot-C9XRDHaU.js";import"./Layer-Da0BtykQ.js";import"./Curve-CWaMq-Km.js";import"./types-Bla6_F2g.js";import"./step-BmFHMx3z.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CzCBLYqu.js";import"./dataEntryStyles-BgKJkCCn.js";import"./Label-Duy8SWvw.js";import"./Text-nLI6TPLL.js";import"./ZIndexLayer-Bytx5pPT.js";import"./ActivePoints-DyMAtBIb.js";import"./Dot-JRRSf6r7.js";import"./activeStyles-DPgNHHFj.js";import"./useAnimationId-vGkXRffO.js";import"./Symbols-6yz78P14.js";import"./symbol-D_xubDJC.js";import"./ErrorBarContext-DNh9P5yT.js";import"./SetGraphicalItem-C1Nsg2Ts.js";import"./ActiveShapeUtils-CComG5R9.js";import"./useEffectiveDataKey-Bzczi6sA.js";import"./CartesianAxis-XEI1dtIp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DnkjHmrk.js";import"./uniqBy-Dg59ZrgO.js";import"./iteratee-Ddrxc8hJ.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
