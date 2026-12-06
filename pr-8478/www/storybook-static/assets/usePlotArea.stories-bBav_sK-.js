import{R as t}from"./iframe-BAckiTda.js";import{x as a}from"./RechartsWrapper-BH2cVUyB.js";import{R as p}from"./zIndexSlice-DOqIufn7.js";import{C as n}from"./ComposedChart-0hWRpe80.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Bz2h0_2b.js";import{X as l}from"./XAxis-BsL85Y-h.js";import{Y as h}from"./YAxis-XEDccWB-.js";import{L as c}from"./Legend-B5-7_P_x.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-WqViQFR_.js";import"./get-cmkoey9f.js";import"./axisSelectors-B3ylXVVk.js";import"./redux-toolkit.esm-LAPAyUXX.js";import"./index-CgTADvBe.js";import"./index-DV-H2wQv.js";import"./polarAxisSelectors-DEb0SWw8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-pAgp6x_N.js";import"./index-CKDHvBaB.js";import"./index-blGy-L0b.js";import"./renderedTicksSlice-DAVTJXnS.js";import"./index-DPoXaP3G.js";import"./fillDefinitions-BZfr1IQP.js";import"./CartesianChart-C9ZI-Hfs.js";import"./chartDataContext-C0X2dBp9.js";import"./CategoricalChart-9X-Hfb3f.js";import"./getRadiusAndStrokeWidthFromDot-9Y1NkBtK.js";import"./Layer-Ce-q_0cF.js";import"./Curve-Cqd3BgyI.js";import"./types-CY4_E38V.js";import"./step-DJo2zI0j.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-7rDsfFb1.js";import"./dataEntryStyles-D7iE0KeG.js";import"./Label-DRp-kao9.js";import"./Text-CM3OYNiJ.js";import"./ZIndexLayer-DEzqFT7w.js";import"./ActivePoints-sKK9X9cN.js";import"./Dot-BzqnOjAe.js";import"./activeStyles-BnxkXxtt.js";import"./useAnimationId-BbRg3YYd.js";import"./Symbols-BgQr43qa.js";import"./symbol-QjAZZsrO.js";import"./ErrorBarContext-CdhdEXI3.js";import"./SetGraphicalItem-3EsDPb3m.js";import"./ActiveShapeUtils-Bio7WX5t.js";import"./useEffectiveDataKey-BSDEqaq8.js";import"./CartesianAxis-CJWeujrp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-CX29cw49.js";import"./uniqBy-CDoX1GYJ.js";import"./iteratee-C-8NhxiV.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
