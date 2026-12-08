import{R as t}from"./iframe-CYFIe4tD.js";import{x as a}from"./RechartsWrapper-OqCLKgkx.js";import{R as p}from"./zIndexSlice-CG0sX3ml.js";import{C as n}from"./ComposedChart-BKe8Ck3L.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-PN6vCwEa.js";import{X as l}from"./XAxis-DHg6i2A6.js";import{Y as h}from"./YAxis-Bm21HY7j.js";import{L as c}from"./Legend-DaZIte9V.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvf6u4iH.js";import"./get-cmkoey9f.js";import"./axisSelectors-CpdLDc9O.js";import"./redux-toolkit.esm-DrW3OAnX.js";import"./index-COlaV7qw.js";import"./index-CeI8faIb.js";import"./polarAxisSelectors-Bj_8FJXQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-deHUUNdh.js";import"./index-DSJqWiA3.js";import"./index-C5jcEFJF.js";import"./renderedTicksSlice-FSWJsOHy.js";import"./index-DGj9hRG8.js";import"./fillDefinitions-BS2X8NWF.js";import"./CartesianChart-BqWt0n-0.js";import"./chartDataContext-DqyrBkFh.js";import"./CategoricalChart-DdlM8oa0.js";import"./getRadiusAndStrokeWidthFromDot-DgLAOOqQ.js";import"./Layer-B4y4v-ZT.js";import"./Curve-C4Nk2vOm.js";import"./types-h62VxKLy.js";import"./step-D2zlqB9u.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-mKMQigYm.js";import"./useAnimationId-CpBPCky0.js";import"./dataEntryStyles-CrwY52iw.js";import"./Label-3IqGK7iD.js";import"./Text-BjgIYOV_.js";import"./ZIndexLayer-B4qIKRtR.js";import"./ActivePoints-CzeLxKUg.js";import"./Dot-W80qS6Gd.js";import"./activeStyles-DHQEIbpQ.js";import"./Symbols-DgVjYQY9.js";import"./symbol-DjBchws_.js";import"./ErrorBarContext-BRn8ClLC.js";import"./SetGraphicalItem-IuE7p9i9.js";import"./ActiveShapeUtils-DctCeBwj.js";import"./useEffectiveDataKey-D-Yp8UKF.js";import"./CartesianAxis-7r4NeN9o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-CRl8ns2m.js";import"./uniqBy-Ch__f63A.js";import"./iteratee-CnVOQp-0.js";import"./isArguments-27s-kCU1.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
