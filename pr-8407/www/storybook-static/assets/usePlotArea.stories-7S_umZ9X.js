import{R as t}from"./iframe-hdPFbcY-.js";import{x as a}from"./RechartsWrapper-BfTNNKhg.js";import{R as p}from"./zIndexSlice-Bh5N__tO.js";import{C as n}from"./ComposedChart-CUkqdBZ1.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BTBeVu8Y.js";import{X as l}from"./XAxis-CJ-TJ5cy.js";import{Y as h}from"./YAxis-0IIPip05.js";import{L as c}from"./Legend-Dne39BxQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C5uyN-bE.js";import"./get-cmkoey9f.js";import"./axisSelectors-6GK3XYV-.js";import"./redux-toolkit.esm-BDg71OV-.js";import"./index-BIaM1cDm.js";import"./index-CZdupm__.js";import"./polarAxisSelectors-UCNXAzys.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Btz_Hf3i.js";import"./index-DP7_Q-Pd.js";import"./index-BWiPjUqd.js";import"./renderedTicksSlice-H9VnonxZ.js";import"./index-CDpE2rpC.js";import"./fillDefinitions-7JvgxEND.js";import"./CartesianChart-Byy-6dng.js";import"./chartDataContext-BI7yjgN3.js";import"./CategoricalChart-RA_tuGMJ.js";import"./getRadiusAndStrokeWidthFromDot-Dky0Pvrl.js";import"./Layer-tHmLPCnL.js";import"./Curve-Chzq4-yk.js";import"./types-HAyPB9rN.js";import"./step-BLOkCHVt.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-AE2F2wja.js";import"./dataEntryStyles-Dfdo-0Al.js";import"./Label-B-AkeMMZ.js";import"./Text-DHa1uW05.js";import"./ZIndexLayer-BZgEGgcy.js";import"./ActivePoints-nzXz7stq.js";import"./Dot-zkRuD7Do.js";import"./activeStyles-Cugm1cdB.js";import"./useAnimationId-PRDkV3wl.js";import"./Symbols-C_IETYVz.js";import"./symbol-CYDG1pH8.js";import"./ErrorBarContext-JPUoc8O8.js";import"./SetGraphicalItem-Uj7ML84N.js";import"./ActiveShapeUtils-CJjqVPJr.js";import"./useEffectiveDataKey-sL1FNxgG.js";import"./CartesianAxis-BYZmyhE2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-AbyvhC8l.js";import"./uniqBy-XF2TLSxm.js";import"./iteratee-B7o_evH6.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
