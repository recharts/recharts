import{r as A,R as t}from"./iframe-DzthBYZt.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Di43BxrD.js";import{C as l}from"./ComposedChart-CZ2oEr3X.js";import{A as E}from"./AreaChart-Ixqd7Fqs.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BJy-bxuW.js";import{X as g}from"./XAxis-C5h9vJdy.js";import{Y as h}from"./YAxis-Bnw6z-9p.js";import{A as a}from"./Area-BH20B-h5.js";import{T as u}from"./Tooltip-C2llfKj2.js";import{R as k}from"./zIndexSlice-BEpJov5u.js";import{L as v}from"./Legend-C7x4NnFl.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-L3CfS_7R.js";import"./resolveDefaultProps-DEfT8M9a.js";import"./get-cmkoey9f.js";import"./axisSelectors-kXjGN2da.js";import"./redux-toolkit.esm-BoAbQbWW.js";import"./index-U0l50YLF.js";import"./index-nwW05rAR.js";import"./polarAxisSelectors-B5W6divV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-YqNElM9u.js";import"./index-CHKmP4QD.js";import"./index-t71xcHn0.js";import"./renderedTicksSlice-CuyLe65h.js";import"./index-C54fTeh5.js";import"./fillDefinitions-DnYplCGu.js";import"./CartesianChart-1MCK8zFq.js";import"./chartDataContext-iCkPeVZm.js";import"./CategoricalChart-Cu4Sg0AW.js";import"./CartesianAxis-Dxt3Zv5Q.js";import"./Layer-BDfba7Jl.js";import"./Text-pChCL-5H.js";import"./ZIndexLayer-9IUZRBY8.js";import"./Label-OzVVxp-9.js";import"./types-BR4bX9PV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BMfctWBY.js";import"./dataEntryStyles-BRNI2Jq9.js";import"./ActivePoints-DJ--Rf80.js";import"./Dot-lrdoeUaX.js";import"./activeStyles-DXuYBkWN.js";import"./useAnimationId-B8S2grig.js";import"./Symbols-Dj-3AmvY.js";import"./symbol-dqbUL8g-.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CKV0fRzz.js";import"./ActiveShapeUtils-CikYXIG_.js";import"./Curve-B6xuPN7L.js";import"./step-hgT-7iLg.js";import"./useZoomAwareAnimation-uP-bc0gK.js";import"./useEffectiveDataKey-CR5Up-rh.js";import"./getUniqPayload-Bc5NWcT1.js";import"./uniqBy-C5qLi-Lm.js";import"./iteratee-CypAb78U.js";import"./isArguments-D_mRQkS-.js";import"./Cross-Bei_TRX6.js";import"./Rectangle-BoNLafyH.js";import"./util-Dxo8gN5i.js";import"./Sector-DX6g8zbj.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
