import{R as e}from"./iframe-CF5XyI75.js";import{R as i}from"./zIndexSlice-CfrmGIeL.js";import{C as n}from"./ComposedChart-BMI9ZzT8.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-wUAOHTYz.js";import{X as s}from"./XAxis-Djp9JdQn.js";import{Y as c}from"./YAxis-DMkJDIGQ.js";import{L as d}from"./Line-Nc4_tYHJ.js";import{R as g}from"./ReferenceLine-CjRCT6Fp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BMsIP2S6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-ESRbyCM1.js";import"./index-NFvLwr7T.js";import"./index-BLYVAxgf.js";import"./RechartsWrapper-C0TwWZGX.js";import"./axisSelectors-DOx5VTS_.js";import"./polarAxisSelectors-DaPeXlce.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CWBo5wWc.js";import"./index-BbzB167O.js";import"./index-DcMF2teG.js";import"./renderedTicksSlice-CYd15fzz.js";import"./index-Drn2wu1D.js";import"./fillDefinitions-kwwI7QDD.js";import"./CartesianChart-TKw9U7KK.js";import"./chartDataContext-Obn8tbtj.js";import"./CategoricalChart-U2CAnpjK.js";import"./CartesianAxis-DA0p1iMB.js";import"./Layer-hnVGZR9e.js";import"./Text-D55MujJ5.js";import"./ZIndexLayer-Bqnx97DK.js";import"./Label-CBzxLBfr.js";import"./types-V6DEH4uW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DvGNgLrk.js";import"./Curve-CGQPy5Gc.js";import"./step-CxESgOY9.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bad01wV9.js";import"./dataEntryStyles-C0Sjrwtk.js";import"./ActivePoints-C7IX_AFy.js";import"./Dot-UuY9XIID.js";import"./activeStyles-BfQERbuF.js";import"./useAnimationId-CLkGj-D_.js";import"./Symbols-ChKPAoQT.js";import"./symbol-Du9i6XtK.js";import"./ErrorBarContext-GcG1XJAv.js";import"./SetGraphicalItem-UwIJEjn1.js";import"./ActiveShapeUtils-CivWTDfY.js";import"./useEffectiveDataKey-BVjkEsr5.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
