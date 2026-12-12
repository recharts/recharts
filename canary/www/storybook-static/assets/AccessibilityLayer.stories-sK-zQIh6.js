import{r as A,R as t}from"./iframe-DDjgvGDu.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-BxoVadgH.js";import{A as E}from"./AreaChart-CjalG_RI.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DmJybLXi.js";import{X as g}from"./XAxis-mR7v7pq5.js";import{Y as h}from"./YAxis-CqdDP-Wx.js";import{A as a}from"./Area-C3R7SH8K.js";import{T as u}from"./Tooltip-Cmr8tK1B.js";import{R as k}from"./zIndexSlice-l9tQQkZC.js";import{L as v}from"./Legend-C6x16j0j.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-ludMHC1A.js";import"./resolveDefaultProps-DnIx90jR.js";import"./get-DkFe6FfX.js";import"./axisSelectors-XcfsjEwO.js";import"./redux-toolkit.esm-gB1Nwn4A.js";import"./index-DXWmuA6-.js";import"./index-nqrilFkd.js";import"./polarAxisSelectors-V1eX2Oo1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D0-t3_2G.js";import"./index-Ba9qZBGt.js";import"./renderedTicksSlice-41aesmtz.js";import"./index-zZiEoUxx.js";import"./fillDefinitions-oHiZM5Vd.js";import"./CartesianChart-V9InkQiq.js";import"./chartDataContext-DXLGOjjP.js";import"./CategoricalChart-C1A8ecHy.js";import"./CartesianAxis-2mOyMJXt.js";import"./tags-1ets24TJ.js";import"./Layer-COk-ZNrY.js";import"./Text-BgcXQfyD.js";import"./ZIndexLayer-D6-mgljF.js";import"./Label-BtSI0x-2.js";import"./types-F3FTJl7o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DGgXiOXz.js";import"./dataEntryStyles-CGcADouC.js";import"./ActivePoints-Cl9mrvBp.js";import"./Dot-D4JEhsWs.js";import"./activeStyles-4H7xa1xa.js";import"./useAnimationId-BbuQQNM0.js";import"./Symbols-ByOjFBpq.js";import"./symbol-BIoNoTzn.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CANbqAgc.js";import"./ActiveShapeUtils-Cls8V_Gi.js";import"./Curve-CGuW7V0x.js";import"./step-34f8S-bv.js";import"./useEffectiveDataKey-Deu4X_-x.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DM_kv0js.js";import"./Rectangle-CB941A8t.js";import"./util-Dxo8gN5i.js";import"./Sector-tGsOVfcz.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
