import{R as e}from"./iframe-D98k6bIm.js";import{R as i}from"./zIndexSlice-D88k_rIP.js";import{C as n}from"./ComposedChart-D_RTLChE.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-L2Nt01MJ.js";import{X as s}from"./XAxis-x5KAO-BE.js";import{Y as c}from"./YAxis-6zxONdhh.js";import{L as d}from"./Line-CQeSmaby.js";import{R as g}from"./ReferenceLine-BKssOlBi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BeyQWYKg.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-ChP1PsUz.js";import"./index-BOPKpUzC.js";import"./index-8BCc9mQ3.js";import"./RechartsWrapper-CwZ0zXPL.js";import"./axisSelectors-CKOg7qfA.js";import"./polarAxisSelectors-DOI2kirs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C29tJ-kj.js";import"./index-BXVkpcXk.js";import"./index-FA5AgYn5.js";import"./renderedTicksSlice-BoG3PKas.js";import"./index-BH1Uw4M-.js";import"./fillDefinitions-CS90pHRi.js";import"./CartesianChart-CJZcx2DI.js";import"./chartDataContext-1OuFdD5l.js";import"./CategoricalChart-BFExA8dO.js";import"./CartesianAxis-uQ8V_zKT.js";import"./Layer-BU0rLueH.js";import"./Text-CEVsrOjd.js";import"./ZIndexLayer-DjczkPUs.js";import"./Label-DQD6s4Wq.js";import"./types-8IZlIV_1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-C5Lf-gmm.js";import"./Curve-BsskNnrd.js";import"./step-DeIqwp85.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CBHP-rPU.js";import"./useAnimationId-Byo8-iB0.js";import"./dataEntryStyles-D8vnsfLQ.js";import"./ActivePoints-CoGOYyg1.js";import"./Dot-CvZSbwRw.js";import"./activeStyles-Dxhmtmcl.js";import"./Symbols-BssnHdJg.js";import"./symbol-Br_G6ht8.js";import"./ErrorBarContext-CVuo4TR3.js";import"./SetGraphicalItem-Bac66TNr.js";import"./ActiveShapeUtils-BcoiizyT.js";import"./useEffectiveDataKey-zHy9MKh0.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
