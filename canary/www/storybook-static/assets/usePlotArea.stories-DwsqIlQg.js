import{R as t}from"./iframe-BX8sIZS1.js";import{z as a}from"./RechartsWrapper-DlQFYab0.js";import{R as p}from"./zIndexSlice-DrTlyTBV.js";import{C as n}from"./ComposedChart-BB-FyEm0.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-D2PCfqIA.js";import{X as l}from"./XAxis-v3Bnx7Dz.js";import{Y as h}from"./YAxis-BXc3rVHB.js";import{L as c}from"./Legend-AL2Lz8bQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiZ7KpdS.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Dpmob2xQ.js";import"./redux-toolkit.esm-BexaJwUr.js";import"./index-Ib4DQBS-.js";import"./index--TC6GV2G.js";import"./polarAxisSelectors-CCOCprU6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DRRpqQ_B.js";import"./index-DI-v7bkk.js";import"./renderedTicksSlice-aA_bmIKd.js";import"./index-CdUcz9vM.js";import"./fillDefinitions-ClIIu5QD.js";import"./CartesianChart-X-esWSHy.js";import"./chartDataContext-CrEKuBM5.js";import"./CategoricalChart-CQJBYuvz.js";import"./once-Cymp7K-m.js";import"./Layer-CZYOTSzc.js";import"./Curve-z8Qffyna.js";import"./types-aJ27gkYQ.js";import"./step-QnIz-uVu.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dq5dh_Cm.js";import"./dataEntryStyles-CmhnwkfQ.js";import"./Label-Dcpl1Ek9.js";import"./Text-C_Y1VShP.js";import"./ZIndexLayer-6oZFZP9Y.js";import"./ActivePoints-BiuD2-aJ.js";import"./Dot-DVcgAZwW.js";import"./Symbols-Bv5umxNr.js";import"./symbol-Dqpyq6R8.js";import"./activeStyles-CfmOlSYR.js";import"./ErrorBarContext-D4RbdIzI.js";import"./SetGraphicalItem-C6YmRUH1.js";import"./useIsDotOffScreen-CgzzuXys.js";import"./ActiveShapeUtils-CPoLFIXi.js";import"./useEffectiveDataKey-CnFhOQc3.js";import"./CartesianAxis-DYixb2cg.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},gt=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
