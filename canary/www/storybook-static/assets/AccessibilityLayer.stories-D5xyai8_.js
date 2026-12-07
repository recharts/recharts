import{r as A,R as t}from"./iframe-DrO2pF4n.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-Gbp0U4hE.js";import{A as E}from"./AreaChart-CmSmDV0s.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-QPq07a1d.js";import{X as g}from"./XAxis-DeX8BCu1.js";import{Y as h}from"./YAxis-CIVxQFA6.js";import{A as a}from"./Area-By74wXq7.js";import{T as u}from"./Tooltip-DRWMp9A9.js";import{R as k}from"./zIndexSlice-CYlY3U4L.js";import{L as v}from"./Legend-CefOU5z1.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DGHoGGQg.js";import"./resolveDefaultProps-Dnt9swib.js";import"./get-cmkoey9f.js";import"./axisSelectors-Bbh3fchb.js";import"./redux-toolkit.esm-bSAI8GOK.js";import"./index-CieacA8s.js";import"./index-CKUo5ZQv.js";import"./polarAxisSelectors-CuTcp4t5.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-8NXWakTb.js";import"./index-CVL2zrFQ.js";import"./index-CJfHb6C_.js";import"./renderedTicksSlice-Bd459vbc.js";import"./index-BPdUxO02.js";import"./fillDefinitions-BbeyD_ZQ.js";import"./CartesianChart-BDhhO7EM.js";import"./chartDataContext-C1bsNEPw.js";import"./CategoricalChart-UDg0BP9m.js";import"./CartesianAxis-DIz3z3bB.js";import"./Layer-B1l1D3gS.js";import"./Text-D2lIgNe9.js";import"./ZIndexLayer-f-upwzmC.js";import"./Label-CKWQY3K7.js";import"./types-CKGS4QeT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-DtZaD4hd.js";import"./dataEntryStyles-Ct4k0MJ_.js";import"./ActivePoints-D9qsQiX9.js";import"./Dot-B6PpH71b.js";import"./activeStyles-Vax7Shxi.js";import"./useAnimationId-CKle67R0.js";import"./Symbols-we_U8oIJ.js";import"./symbol-CvndgDHH.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-XZgGPbik.js";import"./ActiveShapeUtils-iQrZ7r5S.js";import"./Curve-B9ZWYha6.js";import"./step-Djkv9LuB.js";import"./useZoomAwareAnimation-Do3dRZbR.js";import"./useEffectiveDataKey-6LaKyej8.js";import"./getUniqPayload-Clufx5-g.js";import"./uniqBy-CRsbAN9e.js";import"./iteratee-_gxRtCeK.js";import"./isArguments-D_mRQkS-.js";import"./Cross-ofbcOG1C.js";import"./Rectangle-BOgEnWjL.js";import"./util-Dxo8gN5i.js";import"./Sector-CKau_gg-.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
