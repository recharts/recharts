import{r as A,R as t}from"./iframe-BX8sIZS1.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-BB-FyEm0.js";import{A as E}from"./AreaChart-C01Egto2.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid--2EqUadg.js";import{X as g}from"./XAxis-v3Bnx7Dz.js";import{Y as h}from"./YAxis-BXc3rVHB.js";import{A as a}from"./Area-xLt5yOP5.js";import{T as u}from"./Tooltip-Cqy55obP.js";import{R as k}from"./zIndexSlice-DrTlyTBV.js";import{L as v}from"./Legend-AL2Lz8bQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DlQFYab0.js";import"./resolveDefaultProps-DiZ7KpdS.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Dpmob2xQ.js";import"./redux-toolkit.esm-BexaJwUr.js";import"./index-Ib4DQBS-.js";import"./index--TC6GV2G.js";import"./polarAxisSelectors-CCOCprU6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DRRpqQ_B.js";import"./index-DI-v7bkk.js";import"./renderedTicksSlice-aA_bmIKd.js";import"./index-CdUcz9vM.js";import"./fillDefinitions-ClIIu5QD.js";import"./CartesianChart-X-esWSHy.js";import"./chartDataContext-CrEKuBM5.js";import"./CategoricalChart-CQJBYuvz.js";import"./CartesianAxis-DYixb2cg.js";import"./tags-1ets24TJ.js";import"./Layer-CZYOTSzc.js";import"./Text-C_Y1VShP.js";import"./ZIndexLayer-6oZFZP9Y.js";import"./Label-Dcpl1Ek9.js";import"./types-aJ27gkYQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CmhnwkfQ.js";import"./ActivePoints-BiuD2-aJ.js";import"./Dot-DVcgAZwW.js";import"./Symbols-Bv5umxNr.js";import"./symbol-Dqpyq6R8.js";import"./path-BBMZd4YL.js";import"./activeStyles-CfmOlSYR.js";import"./useAnimationId-Dq5dh_Cm.js";import"./SetGraphicalItem-C6YmRUH1.js";import"./useIsDotOffScreen-CgzzuXys.js";import"./ActiveShapeUtils-CPoLFIXi.js";import"./Curve-z8Qffyna.js";import"./step-QnIz-uVu.js";import"./useEffectiveDataKey-CnFhOQc3.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CdTdIbER.js";import"./Rectangle-e3aKHLzg.js";import"./util-Dxo8gN5i.js";import"./Sector-B6iOXiON.js";const St={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Yt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={300}>
        <ComposedChart margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={pageData}>
          <Area isAnimationActive={false} dataKey="uv" {...args} />
          {/* All further components are added to show the interaction with the Area properties */}
          <Legend />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: getStoryArgsFromArgsTypesObject(ComposedChartArgs),
  parameters: {
    docs: {
      description: {
        story: 'You can tab to this chart. From there, you can use the arrow keys to navigate along the chart.'
      }
    }
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var s,p,c;o.parameters={...o.parameters,docs:{...(s=o.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const [toggle, setToggle] = useState(true);
    return <div>
        <button type="button" onClick={() => setToggle(!toggle)}>
          Toggle Tooltip
        </button>

        <AreaChart width={500} height={400} data={pageData} margin={{
        top: 10,
        right: 30,
        left: 0,
        bottom: 0
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Area type="monotone" dataKey="uv" stackId="1" stroke="#8884d8" fill="#8884d8" />
          <Area type="monotone" dataKey="pv" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
          <Area type="monotone" dataKey="amt" stackId="1" stroke="#ffc658" fill="#ffc658" />
          {toggle && <Tooltip />}
        </AreaChart>
      </div>;
  },
  args: {}
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,Yt as __namedExportsOrder,St as default};
