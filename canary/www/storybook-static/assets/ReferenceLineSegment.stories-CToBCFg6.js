import{R as e}from"./iframe-f0HxxrqW.js";import{R as i}from"./zIndexSlice-BTVUmKeU.js";import{C as n}from"./ComposedChart-CnqasBxY.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DSikvjle.js";import{X as s}from"./XAxis-Dq8TLvDM.js";import{Y as c}from"./YAxis-Ce5ytj1W.js";import{L as d}from"./Line-BkTx3cFN.js";import{R as g}from"./ReferenceLine-DuWIfZRI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRr6-teP.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D2Xbvp-V.js";import"./index-DrNcpe6Q.js";import"./index-B8Lg6NNm.js";import"./RechartsWrapper-5XSQkfl4.js";import"./axisSelectors-BUtUTV9K.js";import"./polarAxisSelectors-BKJl6NwQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BNyhd-wt.js";import"./index-CWyAWiiY.js";import"./index-BP74Nn7S.js";import"./renderedTicksSlice-CEljSRD4.js";import"./index-BwChqF0G.js";import"./fillDefinitions-BAy4h8v8.js";import"./CartesianChart-DxWP8pZj.js";import"./chartDataContext-DRjEOACc.js";import"./CategoricalChart-6BHWZPJt.js";import"./CartesianAxis-Dkr9O1Oy.js";import"./Layer-CwPlipjg.js";import"./Text-xeMH39xZ.js";import"./ZIndexLayer-BXLg0_J2.js";import"./Label-pbaHi5f-.js";import"./types-BKUbPqL9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BkF81YqF.js";import"./Curve-C6xhgOnw.js";import"./step-DdbdCXaG.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bu6H6zhx.js";import"./dataEntryStyles-CoU7Z17r.js";import"./ActivePoints-BjMhQTvQ.js";import"./Dot-DagspBBc.js";import"./activeStyles-grvlLVUo.js";import"./useAnimationId-DQWnEbjO.js";import"./Symbols-DzPG1Cv4.js";import"./symbol-DXkpMofQ.js";import"./ErrorBarContext-ZdEeHHEf.js";import"./SetGraphicalItem-DYYQKq1K.js";import"./ActiveShapeUtils-DXrAzLGt.js";import"./useEffectiveDataKey-BfQ57glJ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
