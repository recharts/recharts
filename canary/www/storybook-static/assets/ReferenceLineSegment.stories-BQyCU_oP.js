import{R as e}from"./iframe-DzPZ0FfH.js";import{R as i}from"./zIndexSlice-y71PyA93.js";import{C as n}from"./ComposedChart-CZrbxrhW.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-D_0Ujbxi.js";import{X as s}from"./XAxis-Fh76v5Yl.js";import{Y as c}from"./YAxis-D2fvh741.js";import{L as d}from"./Line-DugSrOsV.js";import{R as g}from"./ReferenceLine-CKwl_KTk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CU-uB7Z5.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-CmHkCNZo.js";import"./index-Zjet9nMv.js";import"./index-ueonxx1w.js";import"./RechartsWrapper-DISlF7Dj.js";import"./axisSelectors-D3Javp5g.js";import"./polarAxisSelectors-CAvCzVIi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-HYiZZqQK.js";import"./index-D_bIRi4V.js";import"./index-Abt5A60S.js";import"./renderedTicksSlice-BochDbwL.js";import"./index-CnYbsF_J.js";import"./fillDefinitions-Dqt-HNW0.js";import"./CartesianChart-B_Oz1HDI.js";import"./chartDataContext-29BjZ4TI.js";import"./CategoricalChart-CZrUa7hv.js";import"./CartesianAxis-BeSbWq_G.js";import"./Layer-nnrhAlpK.js";import"./Text-XHQKe1An.js";import"./ZIndexLayer-ozcjTC9C.js";import"./Label-CkxLPWar.js";import"./types-QTRzJTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-C55DziiQ.js";import"./Curve-NqaXbIgl.js";import"./step-DETyHIiQ.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-yMbU47LJ.js";import"./ActivePoints-Bv_91ktJ.js";import"./Dot-Bfeh412-.js";import"./activeStyles-Bw0H7d_W.js";import"./useAnimationId-xVFql-N1.js";import"./Symbols-BOMUjTy2.js";import"./symbol-UYu1Oa96.js";import"./ErrorBarContext-y78vaZQq.js";import"./SetGraphicalItem-BikAcYk1.js";import"./ActiveShapeUtils-DNspZjle.js";import"./useEffectiveDataKey-1Zq-SoS2.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
