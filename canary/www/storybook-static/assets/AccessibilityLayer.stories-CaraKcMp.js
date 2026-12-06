import{r as A,R as t}from"./iframe-DW526MEP.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-dtXiHfIP.js";import{A as E}from"./AreaChart-BxWPYamE.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CT_c7la5.js";import{X as g}from"./XAxis-BHemFM5W.js";import{Y as h}from"./YAxis-Cp3wBVgi.js";import{A as a}from"./Area-HZvlTrs6.js";import{T as u}from"./Tooltip-AGulRQ4h.js";import{R as k}from"./zIndexSlice-BuXOsYUm.js";import{L as v}from"./Legend-CZeqmz_N.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-YBpA41H_.js";import"./resolveDefaultProps-DPQx-TT-.js";import"./get-cmkoey9f.js";import"./axisSelectors-Dbmecuay.js";import"./redux-toolkit.esm-0De43w1e.js";import"./index-DWPBd3i-.js";import"./index-Cy0wBl3y.js";import"./polarAxisSelectors-CXHM-IUH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CoGO5YnL.js";import"./index-CYYu7S4W.js";import"./index-Dv7npdy9.js";import"./renderedTicksSlice-bwHkRj0d.js";import"./index-CsrZZ_zF.js";import"./fillDefinitions-BFQqTcMD.js";import"./CartesianChart-Djvb03Fq.js";import"./chartDataContext-B4WNEP4W.js";import"./CategoricalChart-CQeJqlfL.js";import"./CartesianAxis-G5TACg_m.js";import"./Layer-CRiwPzwz.js";import"./Text-CoYT9cqG.js";import"./ZIndexLayer-8McWmhTy.js";import"./Label-StUx6drn.js";import"./types-Dmrlnlkv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BJsWYVNI.js";import"./dataEntryStyles-BPHk6Qbq.js";import"./ActivePoints-X3E8bzGo.js";import"./Dot-CSd5jRk5.js";import"./activeStyles-DYhY8xvU.js";import"./useAnimationId-BV59BaLP.js";import"./Symbols-Bg34TerX.js";import"./symbol-zCgG2tcX.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BWxDUOSB.js";import"./ActiveShapeUtils-DGSU0Jes.js";import"./Curve-OYZ7g0vV.js";import"./step-FMnmXl-r.js";import"./useZoomAwareAnimation-D9s8jrA5.js";import"./useEffectiveDataKey-BLLfRAuF.js";import"./getUniqPayload-BVC67vtK.js";import"./uniqBy-BkoGgXu1.js";import"./iteratee-BPRxDx8f.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BWrI1uAz.js";import"./Rectangle-AsLuRiz9.js";import"./util-Dxo8gN5i.js";import"./Sector-C3iRuBA1.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
