import{r as A,R as t}from"./iframe-CQCHoacD.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-OVQl0xRT.js";import{A as E}from"./AreaChart-CVM0tbrV.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BBzNZPfc.js";import{X as g}from"./XAxis-tZQbYXCz.js";import{Y as h}from"./YAxis-B59wVLux.js";import{A as a}from"./Area-DJbsNCCa.js";import{T as u}from"./Tooltip-Bt1t8RzX.js";import{R as k}from"./zIndexSlice-C-r1f8hb.js";import{L as v}from"./Legend-D2hOeaBl.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DElUt5IE.js";import"./resolveDefaultProps-DmoRpUpZ.js";import"./get-CjriyByo.js";import"./axisSelectors-D9k1x4sg.js";import"./redux-toolkit.esm-S8AQYZmv.js";import"./index-CW-gH5Wa.js";import"./index-DGDDvMP8.js";import"./polarAxisSelectors-B0AXIJ6u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D7Qfm4RK.js";import"./index-BUCsJgGW.js";import"./index-CdiV6UXg.js";import"./renderedTicksSlice-CXuMLIvN.js";import"./index-BeE2t3Yk.js";import"./fillDefinitions-DGdw97In.js";import"./CartesianChart-ZchmToXp.js";import"./chartDataContext-OOpMCpAM.js";import"./CategoricalChart-CvMlSYiB.js";import"./CartesianAxis-DnpZc3fA.js";import"./Layer-BcLgp8Sh.js";import"./Text-CdezWe5P.js";import"./ZIndexLayer-DVFmYNIi.js";import"./Label-FdL-laeu.js";import"./types-D4215Agn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-lWSY-45V.js";import"./dataEntryStyles-DSZ9Z7ue.js";import"./ActivePoints-CIyyD-dw.js";import"./Dot-Ce6W6_qU.js";import"./activeStyles-C_e0Gb3b.js";import"./useAnimationId-DWBksYm2.js";import"./Symbols-Bj1yyiju.js";import"./symbol-G5Jil8xH.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CIN6vzMJ.js";import"./ActiveShapeUtils-CQ-SPu-i.js";import"./Curve-1NQk-pox.js";import"./step-BRpXnKya.js";import"./useZoomAwareAnimation-LUavkYXb.js";import"./useEffectiveDataKey-CUeWlh9m.js";import"./getUniqPayload-30e0f8E_.js";import"./uniqBy-BTfEjHQ1.js";import"./iteratee-BXC_CQWT.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CWXZvqmV.js";import"./Rectangle-nRE1gYNA.js";import"./util-Dxo8gN5i.js";import"./Sector-DB5PuI-N.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
