import{r as A,R as t}from"./iframe-CzBEbYhj.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-FLZARPFk.js";import{A as E}from"./AreaChart-DLeXvyIk.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CE-JnJgE.js";import{X as g}from"./XAxis-BqnOV5Rw.js";import{Y as h}from"./YAxis-eJmbrg06.js";import{A as a}from"./Area-BTY_jFUd.js";import{T as u}from"./Tooltip-D0nTLZP7.js";import{R as k}from"./zIndexSlice-Bf3bXajj.js";import{L as v}from"./Legend-CGW8y7TV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DBbqsWe5.js";import"./resolveDefaultProps-Bo0t7wWm.js";import"./get-cmkoey9f.js";import"./axisSelectors-CdiUpbI0.js";import"./redux-toolkit.esm-PZpQY1KK.js";import"./index-D4Tw54oW.js";import"./index-TuTZFmRt.js";import"./polarAxisSelectors-CB_oOTX-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DakjNN4B.js";import"./index-By-L_dUL.js";import"./index-0IIa88Vj.js";import"./renderedTicksSlice-BDGSNRca.js";import"./index-BMa8RP32.js";import"./fillDefinitions-Bz05taga.js";import"./CartesianChart-fNBdGPzw.js";import"./chartDataContext-DH-BeFvI.js";import"./CategoricalChart-DL195hTi.js";import"./CartesianAxis-CQuPKPO-.js";import"./Layer-bIqPQFBm.js";import"./Text-D-4YgFhn.js";import"./ZIndexLayer-yvl452b0.js";import"./Label-Be2vFfQW.js";import"./types-Bs3UE4sH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DbSByd9n.js";import"./dataEntryStyles-BP3G2PHI.js";import"./ActivePoints-D0vc4miW.js";import"./Dot-6xhl20bg.js";import"./activeStyles-BzjAMXix.js";import"./useAnimationId-BoCQ-5uY.js";import"./Symbols-dof-vXoy.js";import"./symbol-Dr9m12Jp.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CSEy3c6g.js";import"./ActiveShapeUtils-BweuAsCT.js";import"./Curve-CCN6jEkF.js";import"./step-CoWKRSyU.js";import"./useZoomAwareAnimation-DMEsvxre.js";import"./useEffectiveDataKey-C0ddQlJl.js";import"./getUniqPayload-Ba3y0BIV.js";import"./uniqBy-D3c0qU_E.js";import"./iteratee-9wGqPuo8.js";import"./isArguments-B4od1vDN.js";import"./Cross-L4wOt-NW.js";import"./Rectangle-B-NXUltK.js";import"./util-Dxo8gN5i.js";import"./Sector-B4NhtB06.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
