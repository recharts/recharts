import{R as t}from"./iframe-Ci7fIxTq.js";import{z as a}from"./RechartsWrapper-C_8syDAU.js";import{R as p}from"./zIndexSlice-CYNvekQq.js";import{C as n}from"./ComposedChart-DgYLHG9s.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CUG0Zcgq.js";import{X as l}from"./XAxis-DJt_Ekm-.js";import{Y as h}from"./YAxis-WBxINV4G.js";import{L as c}from"./Legend-DSw1I5by.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtnaj5Ih.js";import"./get-cmkoey9f.js";import"./axisSelectors-DJW2bLVP.js";import"./redux-toolkit.esm-CBe3F4L0.js";import"./index-Do0BB5dj.js";import"./index-CLPTl5Fh.js";import"./polarAxisSelectors-B_K-RsL-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DoU6mfz_.js";import"./index-DRSwwpe0.js";import"./index-BW12FFlL.js";import"./renderedTicksSlice-B59zXgNl.js";import"./index-BecRH1aD.js";import"./fillDefinitions-D_wQjOqF.js";import"./CartesianChart-tzYybs0q.js";import"./chartDataContext-0GYN-Vld.js";import"./CategoricalChart-D-LeNM4t.js";import"./getRadiusAndStrokeWidthFromDot-C476XuPi.js";import"./Layer-bJvDZT-a.js";import"./Curve-C7wIREAW.js";import"./types-CA6XBQnJ.js";import"./step-bcryI1f-.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DP6gRdA9.js";import"./dataEntryStyles-D9YwH6sM.js";import"./Label-hftUR_om.js";import"./Text-C2OEIonf.js";import"./ZIndexLayer-DzQeQLJT.js";import"./ActivePoints-QvLvbE2L.js";import"./Dot-yQefiGhu.js";import"./activeStyles-Bt3nODt3.js";import"./useAnimationId-6uIGqk-u.js";import"./Symbols-83CmWoMh.js";import"./symbol-C-AS8PIG.js";import"./ErrorBarContext-CTad6QQl.js";import"./SetGraphicalItem-BrDFDDMX.js";import"./ActiveShapeUtils-D6jtIfaa.js";import"./useEffectiveDataKey-Cz-ai00Z.js";import"./CartesianAxis-De5ZquE4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-CaGpyYu8.js";import"./uniqBy-CQb218Mc.js";import"./iteratee-CNReGfXF.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
