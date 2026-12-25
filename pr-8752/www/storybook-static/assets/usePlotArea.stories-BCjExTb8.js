import{R as t}from"./iframe-B8K5TGVf.js";import{z as a}from"./RechartsWrapper-dyBN5JRx.js";import{R as p}from"./zIndexSlice-Dm1PeB5d.js";import{C as n}from"./ComposedChart-R5Ah94tc.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BJK5624z.js";import{X as l}from"./XAxis-CyeagMgm.js";import{Y as h}from"./YAxis-Bxzcfkfu.js";import{L as c}from"./Legend-svV5pMSP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BqpmiFMQ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-yGGsPPjv.js";import"./redux-toolkit.esm-DTLU8d0l.js";import"./index-DztpEJVw.js";import"./index--5X5Mk3I.js";import"./polarAxisSelectors-RdKZ2bgV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bs_lzA0t.js";import"./index-C7B7t0Od.js";import"./renderedTicksSlice-Co3MEcFE.js";import"./index-CZyOGYEs.js";import"./fillDefinitions-CqjkL4pE.js";import"./CartesianChart-DSi_uy9A.js";import"./chartDataContext-CHkvAPdG.js";import"./CategoricalChart-CDio158j.js";import"./once-Cymp7K-m.js";import"./Layer-Dtyy9AVe.js";import"./Curve-CToKVh8o.js";import"./types-RFBL23gm.js";import"./step-Bd-yfElB.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CZHFF4Hh.js";import"./dataEntryStyles-DyEfE3cN.js";import"./Label-B0iI_K9M.js";import"./Text-BY3GIKpc.js";import"./ZIndexLayer-Dlp8wsDm.js";import"./ActivePoints-DUK2x3RV.js";import"./Dot-CoIVM5hI.js";import"./Symbols-Mud6qKah.js";import"./symbol-BqeRe12x.js";import"./activeStyles-DWNI9Wv_.js";import"./ErrorBarContext-D3_l09ZS.js";import"./SetGraphicalItem-DtPRIfzU.js";import"./useIsDotOffScreen-CCbktMb1.js";import"./ActiveShapeUtils-Bn67IvqX.js";import"./useEffectiveDataKey-k9gzKMYx.js";import"./CartesianAxis-Bu8WXyIv.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},gt=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,gt as __namedExportsOrder,ct as default};
