import{r as A,R as t}from"./iframe-BtJt4our.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Di43BxrD.js";import{C as l}from"./ComposedChart-Kg0ZXkfh.js";import{A as E}from"./AreaChart-CQ7RY5hs.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-jlQoydeD.js";import{X as g}from"./XAxis-Cj4flwiW.js";import{Y as h}from"./YAxis-BjUAualo.js";import{A as a}from"./Area-B03inJxq.js";import{T as u}from"./Tooltip-DM8uesZe.js";import{R as k}from"./zIndexSlice-CnSe_5jk.js";import{L as v}from"./Legend-HSCgcM33.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D-XzwAxn.js";import"./resolveDefaultProps-PyxNW1eH.js";import"./get-cmkoey9f.js";import"./axisSelectors-BYozEhWd.js";import"./redux-toolkit.esm-DEo4jN-X.js";import"./index-DB9ZmJxt.js";import"./index-DMs1urvs.js";import"./polarAxisSelectors-68NMU0e0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C52VdYLs.js";import"./index-CwlQ9Gwi.js";import"./index-DwKh4NHq.js";import"./renderedTicksSlice-DqIhkxIT.js";import"./index-BJFLQaGc.js";import"./fillDefinitions-BBoWknUI.js";import"./CartesianChart-BuwSyikS.js";import"./chartDataContext-DK2bnUX_.js";import"./CategoricalChart-CqJYAys7.js";import"./CartesianAxis-WDBMpXkL.js";import"./Layer-BMwMRa-6.js";import"./Text-gx4ATcmq.js";import"./ZIndexLayer-DO17hReO.js";import"./Label-C9sw7ilR.js";import"./types-BuUAZwO7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DvGCe3c-.js";import"./dataEntryStyles-DURJlRUN.js";import"./ActivePoints-DiGapYhu.js";import"./Dot-9063gEvp.js";import"./activeStyles-ZcCoRK7M.js";import"./useAnimationId-CbsIDU41.js";import"./Symbols-ksIsBYuj.js";import"./symbol-Dd-rEJuO.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DVtO0v3B.js";import"./ActiveShapeUtils-BDgL5gJi.js";import"./Curve-CAivigMe.js";import"./step-BLQl1dAk.js";import"./useZoomAwareAnimation-C9GJPFpm.js";import"./useEffectiveDataKey-B_tV3pjU.js";import"./getUniqPayload-znYUHvWi.js";import"./uniqBy-B96A2VjN.js";import"./iteratee-DEHOkfV2.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BTDyej6l.js";import"./Rectangle-QmWPneC_.js";import"./util-Dxo8gN5i.js";import"./Sector-w8Pn2KU-.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
