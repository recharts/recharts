import{r as A,R as t}from"./iframe-CEOcKmGw.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-J85IyTIf.js";import{A as E}from"./AreaChart-DBGbHI2I.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Cwk4TZIm.js";import{X as g}from"./XAxis-B26ovWKq.js";import{Y as h}from"./YAxis-CKsx6WO7.js";import{A as a}from"./Area-dbie3u3c.js";import{T as u}from"./Tooltip-CvDN_ahZ.js";import{R as k}from"./zIndexSlice-CiEef8XQ.js";import{L as v}from"./Legend-C_fjZ0mZ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BhJ1CvlL.js";import"./resolveDefaultProps-DYr_xqfR.js";import"./get-CjriyByo.js";import"./axisSelectors-CJM_8ex7.js";import"./redux-toolkit.esm-DC-2ZmEE.js";import"./index-BhfBOJlX.js";import"./index-B4GxfADJ.js";import"./polarAxisSelectors-DzXEN5ID.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C6Ieh2d1.js";import"./index-hUnwMjRM.js";import"./index-B3ZQyVBm.js";import"./renderedTicksSlice-Cm6rCEUi.js";import"./index-BUv9-mmF.js";import"./fillDefinitions-Dv-gC2h3.js";import"./CartesianChart-Cviz3rby.js";import"./chartDataContext-s_ipfXiv.js";import"./CategoricalChart-B3nyurDN.js";import"./CartesianAxis-C2htIN8U.js";import"./Layer-CilNGxkP.js";import"./Text-DjdyS2vT.js";import"./ZIndexLayer-HS0bB4v1.js";import"./Label-117eeUsO.js";import"./types-zV1beHdF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-vYQw6F4M.js";import"./dataEntryStyles-ByiL-qaM.js";import"./ActivePoints-bOiEw6ra.js";import"./Dot-DbijbEhZ.js";import"./activeStyles-B6KbGipm.js";import"./useAnimationId-CQ4Nd2U5.js";import"./Symbols-DY5sZ9R9.js";import"./symbol-DSNnbMmd.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-C7zOwGOP.js";import"./ActiveShapeUtils-DIYH2Axb.js";import"./Curve-B0hLVS70.js";import"./step-BYzj8C4b.js";import"./useEffectiveDataKey-C51dosGN.js";import"./getUniqPayload-BEwHOinF.js";import"./uniqBy-vBZdTYNH.js";import"./iteratee-CEWZ8Fz3.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Ctigj_an.js";import"./Rectangle-C_WTZRsn.js";import"./util-Dxo8gN5i.js";import"./Sector-D1JSkc_i.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
