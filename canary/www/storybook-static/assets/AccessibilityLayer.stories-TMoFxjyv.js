import{r as A,R as t}from"./iframe-DVtU0N0E.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-DDHt6zrf.js";import{A as E}from"./AreaChart-DwXU02tl.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DF5hwD-F.js";import{X as g}from"./XAxis-Dq-K3ovz.js";import{Y as h}from"./YAxis-C7__K7Cx.js";import{A as a}from"./Area-BCtN0CUK.js";import{T as u}from"./Tooltip-CJdz6d0T.js";import{R as k}from"./zIndexSlice-BK7d0DpW.js";import{L as v}from"./Legend-CAhheVWD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DwftD5Dh.js";import"./resolveDefaultProps-n2izV-fN.js";import"./get-CjriyByo.js";import"./axisSelectors-mY6oKJUw.js";import"./redux-toolkit.esm-DLRu6B22.js";import"./index-D1RFq_Cz.js";import"./index-BpUdN7xy.js";import"./polarAxisSelectors-C0J0ynjw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-shtQwRm1.js";import"./index-C99k9CkK.js";import"./index-SEgGOxdc.js";import"./renderedTicksSlice-x4VcD6RQ.js";import"./index-Cm-iD8rG.js";import"./fillDefinitions-B2u_letr.js";import"./CartesianChart-CTw6XB28.js";import"./chartDataContext--iOCIHT8.js";import"./CategoricalChart-jvisCXas.js";import"./CartesianAxis-COHsW-qB.js";import"./Layer-CGG1RLmj.js";import"./Text-CwD9qAIi.js";import"./ZIndexLayer-CB56HWwt.js";import"./Label-CeiAtsZo.js";import"./types-BGil_Wxb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BWBDMcBl.js";import"./dataEntryStyles-BUgymvcQ.js";import"./ActivePoints-_m87o-Qk.js";import"./Dot-C2qqxyVq.js";import"./activeStyles-DxJh8bvb.js";import"./useAnimationId-KA_PVeZZ.js";import"./Symbols-cB012Emw.js";import"./symbol-BukDrgRs.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CFz_Ld5z.js";import"./ActiveShapeUtils-Wvw6u__J.js";import"./Curve-B001YDgo.js";import"./step-DTegPhCu.js";import"./useEffectiveDataKey-Dxumv4aj.js";import"./getUniqPayload-8J-MzOez.js";import"./uniqBy-CBFhfsOj.js";import"./iteratee-B6mRCVqg.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Ch4NEk_v.js";import"./Rectangle-BV2TPOOd.js";import"./util-Dxo8gN5i.js";import"./Sector-56W3seHV.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
