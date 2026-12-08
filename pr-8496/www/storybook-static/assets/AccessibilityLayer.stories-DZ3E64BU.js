import{r as A,R as t}from"./iframe-CN1AN5LN.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-QYUkvKVr.js";import{A as E}from"./AreaChart-BeMen3eK.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DOfCewOT.js";import{X as g}from"./XAxis-Dzr83kff.js";import{Y as h}from"./YAxis-vCX8Ovof.js";import{A as a}from"./Area-BkNGeUZX.js";import{T as u}from"./Tooltip-VO54Hrkc.js";import{R as k}from"./zIndexSlice-u05u7zAi.js";import{L as v}from"./Legend-D2betWSw.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-caiRhx8t.js";import"./resolveDefaultProps-Ch6fsWyB.js";import"./get-cmkoey9f.js";import"./axisSelectors-DFZHyQN7.js";import"./redux-toolkit.esm-_krlryYS.js";import"./index-BFxi70_K.js";import"./index-ChjBmVAs.js";import"./polarAxisSelectors-COjKdOB9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bz2NuVzq.js";import"./index-Bsl33Ncu.js";import"./index-Bj72rJ_c.js";import"./renderedTicksSlice-DMvQ_UGh.js";import"./index-P2TJPk7Q.js";import"./fillDefinitions-DFshyZ7S.js";import"./CartesianChart-BObbz6e9.js";import"./chartDataContext-CpduDtRM.js";import"./CategoricalChart-DC0axVxv.js";import"./CartesianAxis-BQzs2wYB.js";import"./Layer-1pa3JOrD.js";import"./Text-Cd0WE1dY.js";import"./ZIndexLayer-XpVD8vUr.js";import"./Label-CC56Cfht.js";import"./types-BfiIc7IO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BdizvSjK.js";import"./dataEntryStyles-B8XGJmY0.js";import"./ActivePoints-wgwxYNpa.js";import"./Dot-LQhQZO0W.js";import"./activeStyles-BEuBhzNv.js";import"./useAnimationId-DxH4j14V.js";import"./Symbols-ej7CR3Yu.js";import"./symbol-Cd5H_P5H.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DGfsJQNT.js";import"./ActiveShapeUtils-B6RjXd91.js";import"./Curve-Bh5SvVJ_.js";import"./step-i3WELPvP.js";import"./useZoomAwareAnimation-lyJfk_DZ.js";import"./useEffectiveDataKey-BFlRa3ST.js";import"./getUniqPayload-BUFiq9-u.js";import"./uniqBy-BBVJFqFT.js";import"./iteratee-Oyo2IXsm.js";import"./isArguments-CNxgmk--.js";import"./Cross-Bc7GYdSP.js";import"./Rectangle-D6Scz5M2.js";import"./util-Dxo8gN5i.js";import"./Sector-O7hSJXH6.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,Dt as __namedExportsOrder,Yt as default};
