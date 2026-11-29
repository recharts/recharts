import{r as A,R as t}from"./iframe-CO3UCSAc.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-Hyz0udBU.js";import{A as E}from"./AreaChart-BYNLjfBb.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-C18Ocku-.js";import{X as g}from"./XAxis-DXZMGDyx.js";import{Y as h}from"./YAxis-Oxe6mgJu.js";import{A as a}from"./Area-DGDFmubR.js";import{T as u}from"./Tooltip-CHPbwDLV.js";import{R as k}from"./zIndexSlice-d6pTsHzp.js";import{L as v}from"./Legend-COgU7f23.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CE8GNbIV.js";import"./resolveDefaultProps-CM3ZDzuK.js";import"./get-CjriyByo.js";import"./axisSelectors-CuuzA6sc.js";import"./redux-toolkit.esm-C-Puf2OE.js";import"./index-BEKGBnKF.js";import"./index-DuNkki4X.js";import"./polarAxisSelectors-BZzT8Pvg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-wtMlVfUj.js";import"./index-BfD2oU_C.js";import"./index-D4QkNt6n.js";import"./renderedTicksSlice-Br1wHPHE.js";import"./index-Da_L_DUA.js";import"./fillDefinitions-X7wLCVrW.js";import"./CartesianChart-BpLXo0Nw.js";import"./chartDataContext-Be6nBYjg.js";import"./CategoricalChart-y-juOPtK.js";import"./CartesianAxis-RDrxPGgg.js";import"./Layer-BBXpV0x3.js";import"./Text-C-CTzMyY.js";import"./ZIndexLayer-B-kJykiW.js";import"./Label-BAdXAjJe.js";import"./types-hONSiQOL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BXbJvv-o.js";import"./dataEntryStyles-BjzduAmI.js";import"./ActivePoints-uR3lTmc9.js";import"./Dot-flVmehON.js";import"./activeStyles-BJlQaeO2.js";import"./useAnimationId-B-UBeroE.js";import"./Symbols-BBdcxskV.js";import"./symbol-BGF8vDse.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DUS8Q7p8.js";import"./ActiveShapeUtils-CEPZ9GUj.js";import"./Curve-Cpzo8JtF.js";import"./step-BJ9sisGC.js";import"./useEffectiveDataKey-ClEGG6tV.js";import"./getUniqPayload-BUtWuqlG.js";import"./uniqBy-D56pMTX8.js";import"./iteratee-DEinXVXM.js";import"./isArguments-yB-y1yaH.js";import"./Cross-bwfq32Mi.js";import"./Rectangle-D0oMNXo4.js";import"./util-Dxo8gN5i.js";import"./Sector-DZJ03wV6.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
