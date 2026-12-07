import{R as t}from"./iframe-BKG3IGmU.js";import{x as a}from"./RechartsWrapper-DqXjjjN8.js";import{R as p}from"./zIndexSlice-muxjTWyS.js";import{C as n}from"./ComposedChart-ByJxo8t2.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CsoZOPXY.js";import{X as l}from"./XAxis-B5HdvtZu.js";import{Y as h}from"./YAxis-b_5vIx0u.js";import{L as c}from"./Legend-DkRvAfRR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BznPM1yS.js";import"./get-cmkoey9f.js";import"./axisSelectors-BeP6d98G.js";import"./redux-toolkit.esm-D4Tky7bp.js";import"./index-D6RSzI5B.js";import"./index-BO7VjlVB.js";import"./polarAxisSelectors-BbIzVJ1B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bf5_EXdR.js";import"./index-8qcrPpx6.js";import"./index-Da34f8Un.js";import"./renderedTicksSlice-lbS77qPA.js";import"./index-yE-Zlu3u.js";import"./fillDefinitions-ClzbvhSb.js";import"./CartesianChart-B5veG1C9.js";import"./chartDataContext-B25Hmun2.js";import"./CategoricalChart-CGuFzncm.js";import"./getRadiusAndStrokeWidthFromDot-FbYoG_gT.js";import"./Layer-DHuwBt0R.js";import"./Curve-C223YdvJ.js";import"./types-D1dKzUUc.js";import"./step-BItUdPqc.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-KLP_awzS.js";import"./dataEntryStyles-DHIXxxSg.js";import"./Label-DCIHdWzd.js";import"./Text-OP8d_JFQ.js";import"./ZIndexLayer-Cp4ldQ6c.js";import"./ActivePoints-B-uEi1GV.js";import"./Dot-SaXKAthB.js";import"./activeStyles-CtmJXYl3.js";import"./useAnimationId-4l8SdTTY.js";import"./Symbols-Dlh_U96u.js";import"./symbol-DNQdEbb8.js";import"./ErrorBarContext-CZfbLzd7.js";import"./SetGraphicalItem-g67iWw6S.js";import"./ActiveShapeUtils-OI8AIqOn.js";import"./useEffectiveDataKey-CM29YBRL.js";import"./CartesianAxis-DNcVDmK5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-BH5lqBZ4.js";import"./uniqBy-855hGMhE.js";import"./iteratee-CBdsj_KZ.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
