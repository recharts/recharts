import{r as A,R as t}from"./iframe-BWevS_TS.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-Bc1aOZtZ.js";import{A as E}from"./AreaChart-BvXaOMdA.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DRjNiGQC.js";import{X as g}from"./XAxis-Cdt1K1s0.js";import{Y as h}from"./YAxis-CECXExmK.js";import{A as a}from"./Area-DZGlIF4v.js";import{T as u}from"./Tooltip-B--ikcge.js";import{R as k}from"./zIndexSlice-DG8K53HJ.js";import{L as v}from"./Legend-Cdezb4-_.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D1ytBsdG.js";import"./resolveDefaultProps-BPdx5XS0.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D8B5ult-.js";import"./redux-toolkit.esm-pXEDhFJ4.js";import"./index-Crgmincx.js";import"./index-BmkroOeY.js";import"./polarAxisSelectors-B8CbKkkI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-mFe1MuNo.js";import"./index-CIzUMCg5.js";import"./renderedTicksSlice-OiutOfMP.js";import"./index-C7741B9s.js";import"./fillDefinitions-DNSYyZx_.js";import"./CartesianChart-C3Ixkxoa.js";import"./chartDataContext-BgMqUNJw.js";import"./CategoricalChart-CXfN0p8Q.js";import"./CartesianAxis-85TXM9Ef.js";import"./tags-1ets24TJ.js";import"./Layer-1eodbSP9.js";import"./Text-bBLBVtCi.js";import"./ZIndexLayer-DuGq1c5M.js";import"./Label-vyM9HoKP.js";import"./types-B6ki1BYM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-B5koWCJZ.js";import"./dataEntryStyles-Da-oL8hN.js";import"./ActivePoints-BbX7xMR9.js";import"./Dot-2S3QW1nT.js";import"./activeStyles-BG5QYXNK.js";import"./useAnimationId-kJe4Q-Qc.js";import"./Symbols-Bf8aFiWX.js";import"./symbol-Cb1CAbb7.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-z1Bsj6eT.js";import"./ActiveShapeUtils-DnUjUbfs.js";import"./Curve-02k30vdm.js";import"./step-BtHg_Zm_.js";import"./useEffectiveDataKey-Bh6VsBT0.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CHp4kWvZ.js";import"./Rectangle-DXt_4f5p.js";import"./util-Dxo8gN5i.js";import"./Sector-c2odz8Dt.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,St as __namedExportsOrder,Rt as default};
