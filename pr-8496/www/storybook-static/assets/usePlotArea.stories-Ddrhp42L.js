import{R as t}from"./iframe-C_6BDJOA.js";import{x as a}from"./RechartsWrapper-CYM287mw.js";import{R as p}from"./zIndexSlice-DiLkWL0U.js";import{C as n}from"./ComposedChart-DoEq2iYz.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BFxp9aEk.js";import{X as l}from"./XAxis-gEzW0p60.js";import{Y as h}from"./YAxis-CrfnFu3K.js";import{L as c}from"./Legend-C6trKxL9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-De88cT5C.js";import"./get-cmkoey9f.js";import"./axisSelectors-ZzaxnRG9.js";import"./redux-toolkit.esm-DCoCIxcG.js";import"./index-BTkRzgzL.js";import"./index-DNbLWeIT.js";import"./polarAxisSelectors-CgEMcRpg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-COo-5mUm.js";import"./index-CJq-pEsS.js";import"./index-CGjq_sgr.js";import"./renderedTicksSlice-1dKL1LxD.js";import"./index-Dw6pRj_L.js";import"./fillDefinitions-JZCbMWbG.js";import"./CartesianChart-i7Ih79-y.js";import"./chartDataContext-C_d4Ue9W.js";import"./CategoricalChart-Ba61VNO_.js";import"./getRadiusAndStrokeWidthFromDot-Ck5XpWEY.js";import"./Layer-B0vt_DHR.js";import"./Curve-CzYLqnGI.js";import"./types-CldzI1so.js";import"./step-PjvSxoOB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BXnmmtrF.js";import"./dataEntryStyles-BvwWeU3f.js";import"./Label-DrsLfH4m.js";import"./Text-BPlTzEdv.js";import"./ZIndexLayer-BZ9ItaCV.js";import"./ActivePoints-KWZJ0yfF.js";import"./Dot-CugENm2B.js";import"./activeStyles-DbGvNQUm.js";import"./useAnimationId-Ba0--UMm.js";import"./Symbols-CBYUI5G4.js";import"./symbol-KpAeN-gE.js";import"./ErrorBarContext-mbp79UiM.js";import"./SetGraphicalItem-BFLAM1ml.js";import"./ActiveShapeUtils-B5_sFJuT.js";import"./useEffectiveDataKey-BrdScKwN.js";import"./CartesianAxis-ZLZ0ToR4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-D8GVvkGQ.js";import"./uniqBy-DVJtGjsg.js";import"./iteratee-BQ1CVYB8.js";import"./isArguments-CajpvG9w.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
