import{r as A,R as t}from"./iframe-BETZ-4D7.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Di43BxrD.js";import{C as l}from"./ComposedChart-UvkZD9Dp.js";import{A as E}from"./AreaChart-BUDgrREj.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CYMoG3a-.js";import{X as g}from"./XAxis-BTWvYAqE.js";import{Y as h}from"./YAxis-jq8bb0Db.js";import{A as a}from"./Area-CK6zvc_B.js";import{T as u}from"./Tooltip-BfymMNUa.js";import{R as k}from"./zIndexSlice-BOeEsBnV.js";import{L as v}from"./Legend-BIyjgwcY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Cjcenyeu.js";import"./resolveDefaultProps-DqedlNHT.js";import"./get-cmkoey9f.js";import"./axisSelectors-Boajpc54.js";import"./redux-toolkit.esm-Cd7PqgS1.js";import"./index-DaRVNCLt.js";import"./index-RT45CNzV.js";import"./polarAxisSelectors-C8XZUEjR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-g4so6C3-.js";import"./index-CBBoO21h.js";import"./index-BKRWBsbj.js";import"./renderedTicksSlice-BcBUcGqA.js";import"./index-CWRBidZ4.js";import"./fillDefinitions-BdxUoody.js";import"./CartesianChart-CEUOVzVo.js";import"./chartDataContext-C9hBMRwd.js";import"./CategoricalChart-vVN2z9as.js";import"./CartesianAxis-ZWydlSpG.js";import"./Layer-C-T6VoOK.js";import"./Text-gQtP3sNl.js";import"./ZIndexLayer-C12PxuCQ.js";import"./Label-CftczS_2.js";import"./types-Bd0hww1r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-jphEXmAy.js";import"./dataEntryStyles-hiBXH3OP.js";import"./ActivePoints-BlRMrI1X.js";import"./Dot-C2wwt_Jh.js";import"./activeStyles-BsKjF71r.js";import"./useAnimationId-Drd9Mgqp.js";import"./Symbols-DrwBLf5H.js";import"./symbol-BRunmGDx.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CQPdGBRE.js";import"./ActiveShapeUtils-f-k8sU8F.js";import"./Curve-CpMTRXJ0.js";import"./step-DExBlXFX.js";import"./useZoomAwareAnimation-v1jHfdpn.js";import"./useEffectiveDataKey-4xwfHtbi.js";import"./getUniqPayload-DnzsmcEu.js";import"./uniqBy-Db6rs8R9.js";import"./iteratee-GqV7xrrs.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BxTl3boG.js";import"./Rectangle-ChTNBHyT.js";import"./util-Dxo8gN5i.js";import"./Sector-D1vRb7IX.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,Ft as __namedExportsOrder,Dt as default};
