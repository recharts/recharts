import{R as t}from"./iframe-DlWB1v4k.js";import{z as a}from"./RechartsWrapper-BcQ5RZhY.js";import{R as p}from"./zIndexSlice-BRW5onMq.js";import{C as n}from"./ComposedChart-DztJoRav.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CKzxWq3Y.js";import{X as l}from"./XAxis-DW-1l9SP.js";import{Y as h}from"./YAxis-CIhpyfjg.js";import{L as c}from"./Legend-D9TMhaHo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQqGtGbV.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BuGm_Gcs.js";import"./redux-toolkit.esm-C_mv3BIc.js";import"./index-BY59mnn_.js";import"./index-OojxuZAt.js";import"./polarAxisSelectors-Bdt5c_Fz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BJ-bgUEk.js";import"./index-BeFf8sxG.js";import"./renderedTicksSlice-CAZggi0K.js";import"./index-BHienPro.js";import"./fillDefinitions-C9GNyTIe.js";import"./CartesianChart-Dw8ax5lo.js";import"./chartDataContext-DosgYC3P.js";import"./CategoricalChart-yQszKfhx.js";import"./once-Cymp7K-m.js";import"./Layer-Dpv8k6Uw.js";import"./Curve-CJ9tktdp.js";import"./types-O4HgPabc.js";import"./step-BlyAd3VL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B9fIukM1.js";import"./dataEntryStyles-CFE5M_iT.js";import"./Label-BEUUbKBP.js";import"./Text-DStVJ364.js";import"./ZIndexLayer-BJwYy5bj.js";import"./ActivePoints-D89up-O2.js";import"./Dot-B9nIFCv7.js";import"./Symbols-ChLBD17Z.js";import"./symbol-pmpC0Uy8.js";import"./activeStyles-CP861KzQ.js";import"./ErrorBarContext-COf0ZHLB.js";import"./SetGraphicalItem-BCBs6IJg.js";import"./useIsDotOffScreen-Ku8qrP_L.js";import"./ActiveShapeUtils-Bjr47VyY.js";import"./useEffectiveDataKey-BdOr0LIr.js";import"./CartesianAxis-CV8naIyJ.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},gt=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,gt as __namedExportsOrder,ct as default};
