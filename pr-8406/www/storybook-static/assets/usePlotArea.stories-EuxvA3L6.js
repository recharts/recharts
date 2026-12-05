import{R as t}from"./iframe-Bckm5bSq.js";import{x as a}from"./RechartsWrapper-TzGSj_9B.js";import{R as p}from"./zIndexSlice-Dc5JtI-c.js";import{C as n}from"./ComposedChart-9E2WPKHy.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DcZhpnOt.js";import{X as l}from"./XAxis-ByQQOZqU.js";import{Y as h}from"./YAxis-BL4SoSjY.js";import{L as c}from"./Legend-6OS_C4cd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CGI_cmml.js";import"./get-cmkoey9f.js";import"./axisSelectors-dvWK1XrU.js";import"./redux-toolkit.esm-99cO2mLl.js";import"./index-Cjrycft9.js";import"./index-DBP3cwFb.js";import"./polarAxisSelectors-C9Jrsgsn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BvBwnoAm.js";import"./index-pJuYo8T5.js";import"./index-CDbvXbZO.js";import"./renderedTicksSlice-HVGeZEO5.js";import"./index-wwkARlKu.js";import"./fillDefinitions-BEzn8evV.js";import"./CartesianChart-goz5FU2o.js";import"./chartDataContext-BUT4mBJw.js";import"./CategoricalChart-BylKW6yB.js";import"./getRadiusAndStrokeWidthFromDot-BhVSMjcX.js";import"./Layer-DVeIVx2x.js";import"./Curve-HX9ilKik.js";import"./types-CB5aRVN8.js";import"./step-KZYahSzj.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BPSXg9xx.js";import"./dataEntryStyles-BvYCFRPB.js";import"./Label-BET-qtSR.js";import"./Text-DcckGGFG.js";import"./ZIndexLayer-Ce0BzuUL.js";import"./ActivePoints-D5-nL6ix.js";import"./Dot-YcBP5Mat.js";import"./activeStyles-k8EIJGbI.js";import"./useAnimationId-DpAyyOhG.js";import"./Symbols-CXzRiPRq.js";import"./symbol-IDoegTkk.js";import"./ErrorBarContext-Bck9rqac.js";import"./SetGraphicalItem-CUP2FA63.js";import"./ActiveShapeUtils-DruZJ-Tb.js";import"./useEffectiveDataKey-C4v9YVms.js";import"./CartesianAxis-BUUiV1vm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DEJFGpDN.js";import"./uniqBy-BWUW9bou.js";import"./iteratee-CuTkQ5LD.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
