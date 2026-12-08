import{r as A,R as t}from"./iframe-76lPRmCK.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-BvDzi_ml.js";import{A as E}from"./AreaChart-Bt5utDt4.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-D0kej-eo.js";import{X as g}from"./XAxis-CeHWZIfR.js";import{Y as h}from"./YAxis-Dc0j_Cz4.js";import{A as a}from"./Area-BADh26fx.js";import{T as u}from"./Tooltip-DI5BTyCQ.js";import{R as k}from"./zIndexSlice-78B4sQUk.js";import{L as v}from"./Legend-CQZehyUB.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BrK-Aryd.js";import"./resolveDefaultProps-BfyxItwW.js";import"./get-cmkoey9f.js";import"./axisSelectors-BxITNBiW.js";import"./redux-toolkit.esm-yRU8SLY8.js";import"./index-B975qK5B.js";import"./index-BM6xXtsm.js";import"./polarAxisSelectors-KWIFXb9n.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CLUY1ETt.js";import"./index-BMsBarW3.js";import"./index-D-zUaDrn.js";import"./renderedTicksSlice-75xhJAcv.js";import"./index-n2xnZ2a-.js";import"./fillDefinitions-BTZ0tgSM.js";import"./CartesianChart-armW5EbT.js";import"./chartDataContext-VntjW93M.js";import"./CategoricalChart-BjdNeZus.js";import"./CartesianAxis-CFIoFlQq.js";import"./Layer-Bl4_p7tQ.js";import"./Text-BbpnDADx.js";import"./ZIndexLayer-nTtyjQ_y.js";import"./Label-ZBDNvnVA.js";import"./types-DenrudN8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BXb_S4M7.js";import"./dataEntryStyles-DRwXtOFr.js";import"./ActivePoints-C8PL7hwA.js";import"./Dot-SzxmAKW4.js";import"./activeStyles-D87wh8s_.js";import"./useAnimationId-zHM8H0JV.js";import"./Symbols-BgX9PhQk.js";import"./symbol-8CqJa3yJ.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-4PKddJ8E.js";import"./ActiveShapeUtils-CdwKqwjG.js";import"./Curve-CtLise9H.js";import"./step-j0z1Q9Df.js";import"./useZoomAwareAnimation-COnylpsr.js";import"./useEffectiveDataKey-lk57BKyR.js";import"./getUniqPayload-CrLxrl6s.js";import"./uniqBy-CMdL50NP.js";import"./iteratee-CXsqtLH9.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BDUTLbao.js";import"./Rectangle-C_wWL1Xb.js";import"./util-Dxo8gN5i.js";import"./Sector-B7ht_Viz.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
