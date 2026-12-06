import{R as e}from"./iframe-BAckiTda.js";import{R as i}from"./zIndexSlice-DOqIufn7.js";import{C as n}from"./ComposedChart-0hWRpe80.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D0yvy0aC.js";import{X as s}from"./XAxis-BsL85Y-h.js";import{Y as c}from"./YAxis-XEDccWB-.js";import{L as d}from"./Line-Bz2h0_2b.js";import{R as g}from"./ReferenceLine-DpSDvmVn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-WqViQFR_.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-LAPAyUXX.js";import"./index-CgTADvBe.js";import"./index-DV-H2wQv.js";import"./RechartsWrapper-BH2cVUyB.js";import"./axisSelectors-B3ylXVVk.js";import"./polarAxisSelectors-DEb0SWw8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-pAgp6x_N.js";import"./index-CKDHvBaB.js";import"./index-blGy-L0b.js";import"./renderedTicksSlice-DAVTJXnS.js";import"./index-DPoXaP3G.js";import"./fillDefinitions-BZfr1IQP.js";import"./CartesianChart-C9ZI-Hfs.js";import"./chartDataContext-C0X2dBp9.js";import"./CategoricalChart-9X-Hfb3f.js";import"./CartesianAxis-CJWeujrp.js";import"./Layer-Ce-q_0cF.js";import"./Text-CM3OYNiJ.js";import"./ZIndexLayer-DEzqFT7w.js";import"./Label-DRp-kao9.js";import"./types-CY4_E38V.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-9Y1NkBtK.js";import"./Curve-Cqd3BgyI.js";import"./step-DJo2zI0j.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-7rDsfFb1.js";import"./dataEntryStyles-D7iE0KeG.js";import"./ActivePoints-sKK9X9cN.js";import"./Dot-BzqnOjAe.js";import"./activeStyles-BnxkXxtt.js";import"./useAnimationId-BbRg3YYd.js";import"./Symbols-BgQr43qa.js";import"./symbol-QjAZZsrO.js";import"./ErrorBarContext-CdhdEXI3.js";import"./SetGraphicalItem-3EsDPb3m.js";import"./ActiveShapeUtils-Bio7WX5t.js";import"./useEffectiveDataKey-BSDEqaq8.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};
