import{r as A,R as t}from"./iframe-D98k6bIm.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-D_RTLChE.js";import{A as E}from"./AreaChart-DD1MsV6R.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-L2Nt01MJ.js";import{X as g}from"./XAxis-x5KAO-BE.js";import{Y as h}from"./YAxis-6zxONdhh.js";import{A as a}from"./Area-B8D7AXAO.js";import{T as u}from"./Tooltip-4t6qn01P.js";import{R as k}from"./zIndexSlice-D88k_rIP.js";import{L as v}from"./Legend-Dty2NiE7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CwZ0zXPL.js";import"./resolveDefaultProps-BeyQWYKg.js";import"./get-cmkoey9f.js";import"./axisSelectors-CKOg7qfA.js";import"./redux-toolkit.esm-ChP1PsUz.js";import"./index-BOPKpUzC.js";import"./index-8BCc9mQ3.js";import"./polarAxisSelectors-DOI2kirs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C29tJ-kj.js";import"./index-BXVkpcXk.js";import"./index-FA5AgYn5.js";import"./renderedTicksSlice-BoG3PKas.js";import"./index-BH1Uw4M-.js";import"./fillDefinitions-CS90pHRi.js";import"./CartesianChart-CJZcx2DI.js";import"./chartDataContext-1OuFdD5l.js";import"./CategoricalChart-BFExA8dO.js";import"./CartesianAxis-uQ8V_zKT.js";import"./Layer-BU0rLueH.js";import"./Text-CEVsrOjd.js";import"./ZIndexLayer-DjczkPUs.js";import"./Label-DQD6s4Wq.js";import"./types-8IZlIV_1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-C5Lf-gmm.js";import"./dataEntryStyles-D8vnsfLQ.js";import"./ActivePoints-CoGOYyg1.js";import"./Dot-CvZSbwRw.js";import"./activeStyles-Dxhmtmcl.js";import"./useAnimationId-Byo8-iB0.js";import"./Symbols-BssnHdJg.js";import"./symbol-Br_G6ht8.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Bac66TNr.js";import"./ActiveShapeUtils-BcoiizyT.js";import"./Curve-BsskNnrd.js";import"./step-DeIqwp85.js";import"./useZoomAwareAnimation-CBHP-rPU.js";import"./useEffectiveDataKey-zHy9MKh0.js";import"./getUniqPayload-CozRV0IO.js";import"./uniqBy-88PQsWaO.js";import"./iteratee-DhXawNMf.js";import"./isArguments-CMW_R_kr.js";import"./Cross-mw65Gbt6.js";import"./Rectangle-B-mfe5lh.js";import"./util-Dxo8gN5i.js";import"./Sector-VY6HKNVl.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
