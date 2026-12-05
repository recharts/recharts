import{r as A,R as t}from"./iframe-nMiacrs8.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Di43BxrD.js";import{C as l}from"./ComposedChart-BUEH60D2.js";import{A as E}from"./AreaChart-CbLKbQQH.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Dzx7q-bh.js";import{X as g}from"./XAxis-CwvxB25c.js";import{Y as h}from"./YAxis-Dx_ICVhZ.js";import{A as a}from"./Area-WmpFvvnZ.js";import{T as u}from"./Tooltip-BVvYtKxf.js";import{R as k}from"./zIndexSlice-DmNif1nc.js";import{L as v}from"./Legend-B8-yqRAa.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DBxIDg8D.js";import"./resolveDefaultProps-DNqNggf1.js";import"./get-cmkoey9f.js";import"./axisSelectors-DF6nGvTu.js";import"./redux-toolkit.esm-D_visZsY.js";import"./index-KWFbczgo.js";import"./index-BbFbRb-9.js";import"./polarAxisSelectors-BCN89SJz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D5zv6BWw.js";import"./index-CNiDvWDF.js";import"./index-rlJj8uS8.js";import"./renderedTicksSlice-7dIkrhnY.js";import"./index-Bt8EkSCk.js";import"./fillDefinitions-ClGQXH1I.js";import"./CartesianChart-DKDCiAj8.js";import"./chartDataContext-BN-foa7Q.js";import"./CategoricalChart-By-hhAZN.js";import"./CartesianAxis-CJN_j_W5.js";import"./Layer-COUlLs1Q.js";import"./Text-qNj986oQ.js";import"./ZIndexLayer-Cb9mrKBm.js";import"./Label-CysQ4fLE.js";import"./types-ByY2ZBHu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BJMfbDHa.js";import"./dataEntryStyles-5N1G6fKS.js";import"./ActivePoints-CggwPFk5.js";import"./Dot-CGlp1HwF.js";import"./activeStyles-DE-oLPhi.js";import"./useAnimationId-D4fEngn0.js";import"./Symbols-CCT8z2H9.js";import"./symbol-CCArJhZR.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Da3mBp-n.js";import"./ActiveShapeUtils-iIiAWcXW.js";import"./Curve-MeQKKqa9.js";import"./step-Lhe8R-Uy.js";import"./useZoomAwareAnimation-BUdmiq1U.js";import"./useEffectiveDataKey-B_IjXCEy.js";import"./getUniqPayload-Dntldwse.js";import"./uniqBy-CIydOx1o.js";import"./iteratee-rDX0sJ-7.js";import"./isArguments-D_mRQkS-.js";import"./Cross-D3rNJOdT.js";import"./Rectangle-DNICVJya.js";import"./util-Dxo8gN5i.js";import"./Sector-YpARyfVE.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
