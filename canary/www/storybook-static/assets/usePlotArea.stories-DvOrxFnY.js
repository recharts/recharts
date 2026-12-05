import{R as t}from"./iframe-C1pyCcch.js";import{x as a}from"./RechartsWrapper-Db61tT9C.js";import{R as p}from"./zIndexSlice-C1Rae6p_.js";import{C as n}from"./ComposedChart-hvl3RjCO.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CHDuXIua.js";import{X as l}from"./XAxis-DbGKR5lJ.js";import{Y as h}from"./YAxis-VH3un6KO.js";import{L as c}from"./Legend-BoEXGDgE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B9BYL8n2.js";import"./get-cmkoey9f.js";import"./axisSelectors-DmJv5GRZ.js";import"./redux-toolkit.esm-DTYrOhyA.js";import"./index-DdM3JE5G.js";import"./index-6DTGJq-f.js";import"./polarAxisSelectors-CJHjZ6_1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BgGxxXYf.js";import"./index-ewBaUhQx.js";import"./index-Dv59JsV_.js";import"./renderedTicksSlice-DSXOejuw.js";import"./index-mEALMvEY.js";import"./fillDefinitions-PVivm0Ye.js";import"./CartesianChart-D_dG8ovf.js";import"./chartDataContext-1Yfghd8A.js";import"./CategoricalChart-wnpAiOSE.js";import"./getRadiusAndStrokeWidthFromDot-BPQzf5Li.js";import"./Layer-5cMTCIQJ.js";import"./Curve-CONY8P7G.js";import"./types-DaZ4GUcu.js";import"./step-DabfiJD7.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CSft-vj7.js";import"./dataEntryStyles-D53-tWl_.js";import"./Label-D3sKffMs.js";import"./Text-DjKep7uN.js";import"./ZIndexLayer-6aXinCzo.js";import"./ActivePoints-htw3t2Vk.js";import"./Dot-DUFuEupD.js";import"./activeStyles-cmFRM3YF.js";import"./useAnimationId-DVsXdOj1.js";import"./Symbols-DRQa9dOI.js";import"./symbol-BqThsJOl.js";import"./ErrorBarContext-DOVXvIf5.js";import"./SetGraphicalItem-Bg0pJjJC.js";import"./ActiveShapeUtils-CyGHN45S.js";import"./useEffectiveDataKey-D04ka6FV.js";import"./CartesianAxis-C6DwUoyV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-R27AfW-j.js";import"./uniqBy-BRNjVREl.js";import"./iteratee-CCe2yW3b.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
