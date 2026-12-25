import{R as e}from"./iframe-BX8sIZS1.js";import{R as i}from"./zIndexSlice-DrTlyTBV.js";import{C as n}from"./ComposedChart-BB-FyEm0.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid--2EqUadg.js";import{X as s}from"./XAxis-v3Bnx7Dz.js";import{Y as c}from"./YAxis-BXc3rVHB.js";import{L as d}from"./Line-D2PCfqIA.js";import{R as g}from"./ReferenceLine-CP5IDQg7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiZ7KpdS.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BexaJwUr.js";import"./index-Ib4DQBS-.js";import"./index--TC6GV2G.js";import"./RechartsWrapper-DlQFYab0.js";import"./axisSelectors-Dpmob2xQ.js";import"./polarAxisSelectors-CCOCprU6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DRRpqQ_B.js";import"./index-DI-v7bkk.js";import"./renderedTicksSlice-aA_bmIKd.js";import"./index-CdUcz9vM.js";import"./fillDefinitions-ClIIu5QD.js";import"./CartesianChart-X-esWSHy.js";import"./chartDataContext-CrEKuBM5.js";import"./CategoricalChart-CQJBYuvz.js";import"./CartesianAxis-DYixb2cg.js";import"./tags-1ets24TJ.js";import"./Layer-CZYOTSzc.js";import"./Text-C_Y1VShP.js";import"./ZIndexLayer-6oZFZP9Y.js";import"./Label-Dcpl1Ek9.js";import"./types-aJ27gkYQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-z8Qffyna.js";import"./step-QnIz-uVu.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dq5dh_Cm.js";import"./dataEntryStyles-CmhnwkfQ.js";import"./ActivePoints-BiuD2-aJ.js";import"./Dot-DVcgAZwW.js";import"./Symbols-Bv5umxNr.js";import"./symbol-Dqpyq6R8.js";import"./activeStyles-CfmOlSYR.js";import"./ErrorBarContext-D4RbdIzI.js";import"./SetGraphicalItem-C6YmRUH1.js";import"./useIsDotOffScreen-CgzzuXys.js";import"./ActiveShapeUtils-CPoLFIXi.js";import"./useEffectiveDataKey-CnFhOQc3.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};
