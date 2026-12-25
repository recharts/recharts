import{r as A,R as t}from"./iframe-VOe1nMuu.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DH06G7HR.js";import{A as E}from"./AreaChart-DRIX0j-h.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Zpm9lrgT.js";import{X as g}from"./XAxis-D5hOizDw.js";import{Y as h}from"./YAxis-EHWs43I_.js";import{A as a}from"./Area-EzsJ0h05.js";import{T as u}from"./Tooltip-DhBzziK0.js";import{R as k}from"./zIndexSlice-CUoPRfsy.js";import{L as v}from"./Legend-CQGwmqdy.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BKcG05ZG.js";import"./resolveDefaultProps-fx7I8pib.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CTNMWpEd.js";import"./redux-toolkit.esm-BHZwr-qF.js";import"./index-Dy6eY2V4.js";import"./index-BPjLXwh6.js";import"./polarAxisSelectors-vONKvU83.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BSKXG_dp.js";import"./index-BfoO6L3h.js";import"./renderedTicksSlice-DlJXnHEo.js";import"./index-mJv4s4Jo.js";import"./fillDefinitions-Y2CF4siJ.js";import"./CartesianChart-c2lxqIlL.js";import"./chartDataContext-DVK_3D31.js";import"./CategoricalChart-Bb7jSQuF.js";import"./CartesianAxis-Vjetyfr4.js";import"./tags-1ets24TJ.js";import"./Layer-159wcAB1.js";import"./Text-DQaELCIa.js";import"./ZIndexLayer-oHnQVygP.js";import"./Label-nPmSgcp8.js";import"./types-DfmHYHpB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-bY7R_-io.js";import"./dataEntryStyles-w0cQEc8b.js";import"./ActivePoints-DzMYRHaj.js";import"./Dot-BRQ6DUON.js";import"./Symbols-e4s0_Hp4.js";import"./symbol-DsaT1ahi.js";import"./path-BBMZd4YL.js";import"./activeStyles-Ddjk8B3W.js";import"./useAnimationId-CmuIejdS.js";import"./SetGraphicalItem-CbpjkWJ-.js";import"./ActiveShapeUtils-BJH9ZYyS.js";import"./Curve-CQmT_NHH.js";import"./step-BEcx5Euq.js";import"./useEffectiveDataKey-CU62c4qm.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-HMrBz7Ra.js";import"./Rectangle-DT3qHF5Z.js";import"./util-Dxo8gN5i.js";import"./Sector-DUKRQkXG.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,St as __namedExportsOrder,Rt as default};
