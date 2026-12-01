import{r as A,R as t}from"./iframe-B_uPn9bG.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-CEhURTmJ.js";import{A as E}from"./AreaChart-DwKwSnBY.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Jm4aaXrT.js";import{X as g}from"./XAxis-B_0-STYe.js";import{Y as h}from"./YAxis-OGgCrdjl.js";import{A as a}from"./Area-DmD-7lcQ.js";import{T as u}from"./Tooltip-DklEia1s.js";import{R as k}from"./zIndexSlice-CuDQmpMJ.js";import{L as v}from"./Legend-iuoyQwo-.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-9qf739kQ.js";import"./resolveDefaultProps-D9mgShxD.js";import"./get-CjriyByo.js";import"./axisSelectors-Bak3mNNX.js";import"./redux-toolkit.esm--yLHUBGv.js";import"./index-DJpwXw-W.js";import"./index-DJv-wBOo.js";import"./polarAxisSelectors-B6moUGe2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dr_Sv6iM.js";import"./index-BWDCo9pX.js";import"./index-mqoT-TYz.js";import"./renderedTicksSlice-k-amvS1J.js";import"./index-Bj-j5vI-.js";import"./fillDefinitions-DQbfkwNN.js";import"./CartesianChart-B4RZfvSe.js";import"./chartDataContext-Do3DLpRu.js";import"./CategoricalChart-CZZs61z5.js";import"./CartesianAxis-D1Ka-rrL.js";import"./Layer--XHoncsl.js";import"./Text-Wgf0Ec7A.js";import"./ZIndexLayer-DORQRP57.js";import"./Label-CnzuQqb0.js";import"./types-B6YFCEnB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-DQdunC59.js";import"./dataEntryStyles-B7FHIT6_.js";import"./ActivePoints-B-1Mcx70.js";import"./Dot-BdEy85DG.js";import"./activeStyles-DW7ljsaC.js";import"./useAnimationId-C3W-xfHh.js";import"./Symbols-D4E2a7G9.js";import"./symbol-CyzOz5sR.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DS73EVe5.js";import"./ActiveShapeUtils-DTY_zhCi.js";import"./Curve-BU05TiPn.js";import"./step-CrkIWiXR.js";import"./useZoomAwareAnimation-D4Wl-1rM.js";import"./useEffectiveDataKey-Dt6OHyyu.js";import"./getUniqPayload-DjugaH5F.js";import"./uniqBy-Bgo5fAz4.js";import"./iteratee-glMTku-k.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DMDFFDXu.js";import"./Rectangle-BBASs2aK.js";import"./util-Dxo8gN5i.js";import"./Sector-C72IcZAC.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
