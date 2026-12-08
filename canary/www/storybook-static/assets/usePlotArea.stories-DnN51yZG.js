import{R as t}from"./iframe-D98k6bIm.js";import{x as a}from"./RechartsWrapper-CwZ0zXPL.js";import{R as p}from"./zIndexSlice-D88k_rIP.js";import{C as n}from"./ComposedChart-D_RTLChE.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CQeSmaby.js";import{X as l}from"./XAxis-x5KAO-BE.js";import{Y as h}from"./YAxis-6zxONdhh.js";import{L as c}from"./Legend-Dty2NiE7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BeyQWYKg.js";import"./get-cmkoey9f.js";import"./axisSelectors-CKOg7qfA.js";import"./redux-toolkit.esm-ChP1PsUz.js";import"./index-BOPKpUzC.js";import"./index-8BCc9mQ3.js";import"./polarAxisSelectors-DOI2kirs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C29tJ-kj.js";import"./index-BXVkpcXk.js";import"./index-FA5AgYn5.js";import"./renderedTicksSlice-BoG3PKas.js";import"./index-BH1Uw4M-.js";import"./fillDefinitions-CS90pHRi.js";import"./CartesianChart-CJZcx2DI.js";import"./chartDataContext-1OuFdD5l.js";import"./CategoricalChart-BFExA8dO.js";import"./getRadiusAndStrokeWidthFromDot-C5Lf-gmm.js";import"./Layer-BU0rLueH.js";import"./Curve-BsskNnrd.js";import"./types-8IZlIV_1.js";import"./step-DeIqwp85.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CBHP-rPU.js";import"./useAnimationId-Byo8-iB0.js";import"./dataEntryStyles-D8vnsfLQ.js";import"./Label-DQD6s4Wq.js";import"./Text-CEVsrOjd.js";import"./ZIndexLayer-DjczkPUs.js";import"./ActivePoints-CoGOYyg1.js";import"./Dot-CvZSbwRw.js";import"./activeStyles-Dxhmtmcl.js";import"./Symbols-BssnHdJg.js";import"./symbol-Br_G6ht8.js";import"./ErrorBarContext-CVuo4TR3.js";import"./SetGraphicalItem-Bac66TNr.js";import"./ActiveShapeUtils-BcoiizyT.js";import"./useEffectiveDataKey-zHy9MKh0.js";import"./CartesianAxis-uQ8V_zKT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-CozRV0IO.js";import"./uniqBy-88PQsWaO.js";import"./iteratee-DhXawNMf.js";import"./isArguments-CMW_R_kr.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
