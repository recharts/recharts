import{r as A,R as t}from"./iframe-BKG3IGmU.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-ByJxo8t2.js";import{A as E}from"./AreaChart-CUsw_O3K.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-pJrSeiLM.js";import{X as g}from"./XAxis-B5HdvtZu.js";import{Y as h}from"./YAxis-b_5vIx0u.js";import{A as a}from"./Area-CH1P-JX2.js";import{T as u}from"./Tooltip-DTA6_fjh.js";import{R as k}from"./zIndexSlice-muxjTWyS.js";import{L as v}from"./Legend-DkRvAfRR.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DqXjjjN8.js";import"./resolveDefaultProps-BznPM1yS.js";import"./get-cmkoey9f.js";import"./axisSelectors-BeP6d98G.js";import"./redux-toolkit.esm-D4Tky7bp.js";import"./index-D6RSzI5B.js";import"./index-BO7VjlVB.js";import"./polarAxisSelectors-BbIzVJ1B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bf5_EXdR.js";import"./index-8qcrPpx6.js";import"./index-Da34f8Un.js";import"./renderedTicksSlice-lbS77qPA.js";import"./index-yE-Zlu3u.js";import"./fillDefinitions-ClzbvhSb.js";import"./CartesianChart-B5veG1C9.js";import"./chartDataContext-B25Hmun2.js";import"./CategoricalChart-CGuFzncm.js";import"./CartesianAxis-DNcVDmK5.js";import"./Layer-DHuwBt0R.js";import"./Text-OP8d_JFQ.js";import"./ZIndexLayer-Cp4ldQ6c.js";import"./Label-DCIHdWzd.js";import"./types-D1dKzUUc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-FbYoG_gT.js";import"./dataEntryStyles-DHIXxxSg.js";import"./ActivePoints-B-uEi1GV.js";import"./Dot-SaXKAthB.js";import"./activeStyles-CtmJXYl3.js";import"./useAnimationId-4l8SdTTY.js";import"./Symbols-Dlh_U96u.js";import"./symbol-DNQdEbb8.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-g67iWw6S.js";import"./ActiveShapeUtils-OI8AIqOn.js";import"./Curve-C223YdvJ.js";import"./step-BItUdPqc.js";import"./useZoomAwareAnimation-KLP_awzS.js";import"./useEffectiveDataKey-CM29YBRL.js";import"./getUniqPayload-BH5lqBZ4.js";import"./uniqBy-855hGMhE.js";import"./iteratee-CBdsj_KZ.js";import"./isArguments-D_mRQkS-.js";import"./Cross-FpMPvGKB.js";import"./Rectangle-BnzB9Gfe.js";import"./util-Dxo8gN5i.js";import"./Sector-XKWgSODz.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
