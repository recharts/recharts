import{r as A,R as t}from"./iframe-hdPFbcY-.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Di43BxrD.js";import{C as l}from"./ComposedChart-CUkqdBZ1.js";import{A as E}from"./AreaChart-B3AMWv09.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BMztZhtK.js";import{X as g}from"./XAxis-CJ-TJ5cy.js";import{Y as h}from"./YAxis-0IIPip05.js";import{A as a}from"./Area-CBDA0DvO.js";import{T as u}from"./Tooltip-DGvSCqJx.js";import{R as k}from"./zIndexSlice-Bh5N__tO.js";import{L as v}from"./Legend-Dne39BxQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BfTNNKhg.js";import"./resolveDefaultProps-C5uyN-bE.js";import"./get-cmkoey9f.js";import"./axisSelectors-6GK3XYV-.js";import"./redux-toolkit.esm-BDg71OV-.js";import"./index-BIaM1cDm.js";import"./index-CZdupm__.js";import"./polarAxisSelectors-UCNXAzys.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Btz_Hf3i.js";import"./index-DP7_Q-Pd.js";import"./index-BWiPjUqd.js";import"./renderedTicksSlice-H9VnonxZ.js";import"./index-CDpE2rpC.js";import"./fillDefinitions-7JvgxEND.js";import"./CartesianChart-Byy-6dng.js";import"./chartDataContext-BI7yjgN3.js";import"./CategoricalChart-RA_tuGMJ.js";import"./CartesianAxis-BYZmyhE2.js";import"./Layer-tHmLPCnL.js";import"./Text-DHa1uW05.js";import"./ZIndexLayer-BZgEGgcy.js";import"./Label-B-AkeMMZ.js";import"./types-HAyPB9rN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-Dky0Pvrl.js";import"./dataEntryStyles-Dfdo-0Al.js";import"./ActivePoints-nzXz7stq.js";import"./Dot-zkRuD7Do.js";import"./activeStyles-Cugm1cdB.js";import"./useAnimationId-PRDkV3wl.js";import"./Symbols-C_IETYVz.js";import"./symbol-CYDG1pH8.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Uj7ML84N.js";import"./ActiveShapeUtils-CJjqVPJr.js";import"./Curve-Chzq4-yk.js";import"./step-BLOkCHVt.js";import"./useZoomAwareAnimation-AE2F2wja.js";import"./useEffectiveDataKey-sL1FNxgG.js";import"./getUniqPayload-AbyvhC8l.js";import"./uniqBy-XF2TLSxm.js";import"./iteratee-B7o_evH6.js";import"./isArguments-D_mRQkS-.js";import"./Cross-CL-5jRDT.js";import"./Rectangle-B8kVDqz8.js";import"./util-Dxo8gN5i.js";import"./Sector-p0M62_x1.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
