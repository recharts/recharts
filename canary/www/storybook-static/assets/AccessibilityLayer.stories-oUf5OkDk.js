import{r as A,R as t}from"./iframe-DzPZ0FfH.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-CZrbxrhW.js";import{A as E}from"./AreaChart-Bx5kyhga.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-D_0Ujbxi.js";import{X as g}from"./XAxis-Fh76v5Yl.js";import{Y as h}from"./YAxis-D2fvh741.js";import{A as a}from"./Area-ByAKkPau.js";import{T as u}from"./Tooltip-BNj8IsFL.js";import{R as k}from"./zIndexSlice-y71PyA93.js";import{L as v}from"./Legend-BCUT16sk.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DISlF7Dj.js";import"./resolveDefaultProps-CU-uB7Z5.js";import"./get-CjriyByo.js";import"./axisSelectors-D3Javp5g.js";import"./redux-toolkit.esm-CmHkCNZo.js";import"./index-Zjet9nMv.js";import"./index-ueonxx1w.js";import"./polarAxisSelectors-CAvCzVIi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-HYiZZqQK.js";import"./index-D_bIRi4V.js";import"./index-Abt5A60S.js";import"./renderedTicksSlice-BochDbwL.js";import"./index-CnYbsF_J.js";import"./fillDefinitions-Dqt-HNW0.js";import"./CartesianChart-B_Oz1HDI.js";import"./chartDataContext-29BjZ4TI.js";import"./CategoricalChart-CZrUa7hv.js";import"./CartesianAxis-BeSbWq_G.js";import"./Layer-nnrhAlpK.js";import"./Text-XHQKe1An.js";import"./ZIndexLayer-ozcjTC9C.js";import"./Label-CkxLPWar.js";import"./types-QTRzJTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-C55DziiQ.js";import"./dataEntryStyles-yMbU47LJ.js";import"./ActivePoints-Bv_91ktJ.js";import"./Dot-Bfeh412-.js";import"./activeStyles-Bw0H7d_W.js";import"./useAnimationId-xVFql-N1.js";import"./Symbols-BOMUjTy2.js";import"./symbol-UYu1Oa96.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BikAcYk1.js";import"./ActiveShapeUtils-DNspZjle.js";import"./Curve-NqaXbIgl.js";import"./step-DETyHIiQ.js";import"./useEffectiveDataKey-1Zq-SoS2.js";import"./getUniqPayload-OphDZX2V.js";import"./uniqBy-Cvzqoh8J.js";import"./iteratee-Da0aATax.js";import"./isArguments-yB-y1yaH.js";import"./Cross-C6qplyw2.js";import"./Rectangle-ByH4jfso.js";import"./util-Dxo8gN5i.js";import"./Sector-B9l3QbR3.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
