import{r as A,R as t}from"./iframe-BY-iREL8.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-_W1BRvXr.js";import{A as E}from"./AreaChart-BHSW9DYH.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DjfzNARn.js";import{X as g}from"./XAxis-Bznp-rOV.js";import{Y as h}from"./YAxis-D0Q18cXE.js";import{A as a}from"./Area-Cr-rV33R.js";import{T as u}from"./Tooltip-v6q_cI2p.js";import{R as k}from"./zIndexSlice-DWJwVw3x.js";import{L as v}from"./Legend-CGvz8NMQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CVSSc6go.js";import"./resolveDefaultProps-D_v_fIZB.js";import"./get-cmkoey9f.js";import"./axisSelectors-DKxacYqX.js";import"./redux-toolkit.esm-DsWzmxjJ.js";import"./index-D1TVccWr.js";import"./index-BwxvpEs-.js";import"./polarAxisSelectors-it8dXnl7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ChUVg4ZN.js";import"./index-Bs7uQamf.js";import"./index-lkmwGu-q.js";import"./renderedTicksSlice-xitdyvdR.js";import"./index-DCLVyw2F.js";import"./fillDefinitions-WNOz3HcK.js";import"./CartesianChart-DI3ayuUf.js";import"./chartDataContext-BBdhu34f.js";import"./CategoricalChart-BJKGKOmi.js";import"./CartesianAxis-BLiVZy7X.js";import"./Layer-CV7l8J0l.js";import"./Text-CoG881tD.js";import"./ZIndexLayer-WXrNRI4J.js";import"./Label-3s5u3DKH.js";import"./types-CDyfbEas.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Dca651Th.js";import"./dataEntryStyles-C2iRDb4X.js";import"./ActivePoints-BV_Vfv3d.js";import"./Dot-D3P_1waQ.js";import"./activeStyles-C1_ayVYl.js";import"./useAnimationId-CclqBAIZ.js";import"./Symbols-BcYxK7Qo.js";import"./symbol-CK_dTTBU.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-c8D51SkF.js";import"./ActiveShapeUtils-HR8S_f_j.js";import"./Curve-DaqILGpI.js";import"./step-BhfNkSpL.js";import"./useZoomAwareAnimation-BSbleA2W.js";import"./useEffectiveDataKey-vfvgQa3d.js";import"./getUniqPayload-DEliQXf4.js";import"./uniqBy-DLqJ2uGx.js";import"./iteratee-D9gYN8c1.js";import"./isArguments-C7VSHx9T.js";import"./Cross-Cne3WJSS.js";import"./Rectangle-Bmr198k-.js";import"./util-Dxo8gN5i.js";import"./Sector-CGE8lqOV.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
