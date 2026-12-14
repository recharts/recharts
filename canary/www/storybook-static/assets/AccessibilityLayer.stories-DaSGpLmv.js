import{r as A,R as t}from"./iframe-BQQ7LNjA.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-C_dkY6xY.js";import{A as E}from"./AreaChart-BForyAyM.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BfpCXs67.js";import{X as g}from"./XAxis-BIMytAqG.js";import{Y as h}from"./YAxis-_I0SbhRc.js";import{A as a}from"./Area-DV6vwd6l.js";import{T as u}from"./Tooltip-4encbFa6.js";import{R as k}from"./zIndexSlice-CueNK9fB.js";import{L as v}from"./Legend-DF239mcy.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DLyxZj-Y.js";import"./resolveDefaultProps-BnlUmQ4I.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BleP32No.js";import"./redux-toolkit.esm-B1tPIn1-.js";import"./index-6h_j41Pu.js";import"./index-D9uz8lPP.js";import"./polarAxisSelectors-BMWQkbg0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bz5vaEY2.js";import"./index-Duoc_xYS.js";import"./renderedTicksSlice-BFpzEVQb.js";import"./index-DHx9KkVz.js";import"./fillDefinitions-ROnTBAQw.js";import"./CartesianChart-BGeV8UIH.js";import"./chartDataContext-CpnXRca9.js";import"./CategoricalChart-BqOqzNwJ.js";import"./CartesianAxis-CGi_YZVb.js";import"./tags-1ets24TJ.js";import"./Layer-Ddu8IsEk.js";import"./Text-DY78xTpT.js";import"./ZIndexLayer-sQT3Y6f5.js";import"./Label-Dn_-aLpZ.js";import"./types-JVo7rChH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Dd36C3fF.js";import"./dataEntryStyles-Dxzvhhll.js";import"./ActivePoints-Ds_-1KIm.js";import"./Dot-JgmMvYk8.js";import"./activeStyles-yrPlThZi.js";import"./useAnimationId-C-AyJ6kT.js";import"./Symbols-B3M6LaMv.js";import"./symbol-CguISrem.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-hieNMezS.js";import"./ActiveShapeUtils-kCWf-9Tb.js";import"./Curve-BqNW9VNU.js";import"./step-DhOQsWDE.js";import"./useEffectiveDataKey-VojwkpE5.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DFuQvMuw.js";import"./Rectangle-BE6pZ-O9.js";import"./util-Dxo8gN5i.js";import"./Sector-dUYtgRxI.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
