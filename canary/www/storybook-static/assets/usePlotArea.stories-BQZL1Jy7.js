import{R as t}from"./iframe-P4KFXABU.js";import{x as a}from"./RechartsWrapper-_yCqroiB.js";import{R as p}from"./zIndexSlice-BXhKp_Ai.js";import{C as n}from"./ComposedChart-DqJsu2Az.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-zxXBBNAL.js";import{X as l}from"./XAxis-D8SNrmJe.js";import{Y as h}from"./YAxis-nPe1qvGz.js";import{L as c}from"./Legend-FYAvZvCl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Crdbdo9h.js";import"./get-cmkoey9f.js";import"./axisSelectors-BFvAv0q1.js";import"./redux-toolkit.esm-9SsREWPw.js";import"./index-CmkoR7Yc.js";import"./index-O6jbeajV.js";import"./polarAxisSelectors-DnZpyA9f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CjLlI7hZ.js";import"./index-6HbXqLvn.js";import"./index-BHkoo-9_.js";import"./renderedTicksSlice-RvU1PIZ8.js";import"./index-DlATTI91.js";import"./fillDefinitions-Beg8v_fb.js";import"./CartesianChart-Ds8I_08r.js";import"./chartDataContext-DKtHIiQW.js";import"./CategoricalChart-B1i_Zoj3.js";import"./getRadiusAndStrokeWidthFromDot-D-Zbnddv.js";import"./Layer-1EpWe9ie.js";import"./Curve-BgvaLGn2.js";import"./types-BAdQdgLE.js";import"./step-UzISgoqo.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-B7M_5HOt.js";import"./dataEntryStyles-CYmo1HFg.js";import"./Label-DFf3c-vi.js";import"./Text-DY177FJw.js";import"./ZIndexLayer-CjU9s5Xr.js";import"./ActivePoints-DmZGkAsl.js";import"./Dot-CuEZkW3K.js";import"./activeStyles-B0Y4zwN8.js";import"./useAnimationId-TVlUsCGS.js";import"./Symbols-DM0zu1E3.js";import"./symbol-DyY9f8Ag.js";import"./ErrorBarContext-Cm-nBs0u.js";import"./SetGraphicalItem-Gb8nOyAj.js";import"./ActiveShapeUtils-4GSwBK5N.js";import"./useEffectiveDataKey-wMwORz4a.js";import"./CartesianAxis-Brxha9vl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-B-EtvY5i.js";import"./uniqBy-v1dLxggi.js";import"./iteratee-7DQqZJl2.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
