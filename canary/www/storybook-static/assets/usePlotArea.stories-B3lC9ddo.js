import{R as t}from"./iframe-b3c8XMiK.js";import{E as a}from"./RechartsWrapper-Cf3noB5M.js";import{R as p}from"./zIndexSlice-DqdzlU5T.js";import{C as n}from"./ComposedChart-CuoVFGDE.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-ooO-JtJy.js";import{X as l}from"./XAxis-Hr2Wlf_k.js";import{Y as h}from"./YAxis-BoBw0C8L.js";import{L as c}from"./Legend-D2TUE6PK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyuGKWBj.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BRgO3YR_.js";import"./redux-toolkit.esm-BYJPbco8.js";import"./index-NGkegpS8.js";import"./index-CYp_lvou.js";import"./viewport-BqJNacLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CyNuLLO6.js";import"./index-DvrCbR8Y.js";import"./renderedTicksSlice-BvBH3O9d.js";import"./index-Dsl9G0jq.js";import"./fillDefinitions-CZEHbT0u.js";import"./CartesianChart-4MvSQ8El.js";import"./chartDataContext-Cm78dVAo.js";import"./CategoricalChart-C22DGL23.js";import"./once-Cymp7K-m.js";import"./Layer-C3VZPYIO.js";import"./Curve-BcRsX9aD.js";import"./types-B3sod7lZ.js";import"./step-De5UXAZU.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Jj4-I-0z.js";import"./useAnimationId-DZEWFIWf.js";import"./dataEntryStyles-Cqo59t8y.js";import"./Label-3bc6Oc_9.js";import"./Text-DrakllfA.js";import"./ZIndexLayer-cIKW-WSg.js";import"./ActivePoints-DqpUZwx8.js";import"./Dot-CCDALo2-.js";import"./Symbols-DeX7mcqx.js";import"./symbol-AoOBQK-S.js";import"./activeStyles-DOIDaLfL.js";import"./ErrorBarContext-WyeJqkv9.js";import"./SetGraphicalItem-B2HacDrs.js";import"./useIsDotOffScreen-D_ZC534y.js";import"./ActiveShapeUtils-DYTQSw2y.js";import"./useEffectiveDataKey-BPvE9sCH.js";import"./CartesianAxis-YBQaZJKr.js";import"./tags-1ets24TJ.js";import"./getTicks-DRkDubB9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
