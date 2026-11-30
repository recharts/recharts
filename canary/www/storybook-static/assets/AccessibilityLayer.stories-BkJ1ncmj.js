import{r as A,R as t}from"./iframe-CRVzBHIe.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-BEYJ9xwK.js";import{A as E}from"./AreaChart-BWMhbEGf.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-gFtjAtoB.js";import{X as g}from"./XAxis-Dqj6BWpc.js";import{Y as h}from"./YAxis-D8BAYk9w.js";import{A as a}from"./Area-Do826PZ6.js";import{T as u}from"./Tooltip-CBXudmFh.js";import{R as k}from"./zIndexSlice-DYV5QE0E.js";import{L as v}from"./Legend-CHYpNIMm.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-dSfXBTip.js";import"./resolveDefaultProps-Co53MPaT.js";import"./get-CjriyByo.js";import"./axisSelectors-CjgwW6n_.js";import"./redux-toolkit.esm-BcjMS105.js";import"./index-BlrGY79x.js";import"./index-Do4luDP2.js";import"./polarAxisSelectors-b45e8n48.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CkB1qrzk.js";import"./index-CwtZ9VWt.js";import"./index-Bdu0HKMr.js";import"./renderedTicksSlice-p328axix.js";import"./index-7KCWF8db.js";import"./fillDefinitions-BK060FQf.js";import"./CartesianChart-Ckv4jqoR.js";import"./chartDataContext-BCoYy4AC.js";import"./CategoricalChart-q8FG1kgl.js";import"./CartesianAxis-DYHaeUos.js";import"./Layer-rlRP3_wE.js";import"./Text-DE-pSbUC.js";import"./ZIndexLayer-ZKIw38Jh.js";import"./Label-Mi0dpLkI.js";import"./types-eRWEAc-i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BXgjnFOw.js";import"./dataEntryStyles-CzZb3Rgb.js";import"./ActivePoints-BJhASpgC.js";import"./Dot-Tu9zuQuN.js";import"./activeStyles-BeiT-ThU.js";import"./useAnimationId-BHht8feP.js";import"./Symbols-HA8-aPzu.js";import"./symbol-DTg4GWSM.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-2-IyUkBS.js";import"./ActiveShapeUtils-DUvmWm-n.js";import"./Curve-DFS1Lp1r.js";import"./step-C3J_itjJ.js";import"./useEffectiveDataKey-DM4THRn0.js";import"./getUniqPayload-CpnlQU_a.js";import"./uniqBy-DLzmFNob.js";import"./iteratee-Bhd00t-_.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DHibdbAB.js";import"./Rectangle-7BQeYa5M.js";import"./util-Dxo8gN5i.js";import"./Sector-D_wdJsgB.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
