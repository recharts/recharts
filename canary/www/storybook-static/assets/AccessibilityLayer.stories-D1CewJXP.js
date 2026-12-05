import{r as A,R as t}from"./iframe-CR_mcCfX.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Di43BxrD.js";import{C as l}from"./ComposedChart-qTEEY_xq.js";import{A as E}from"./AreaChart-Co8-zvEt.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BW949LS9.js";import{X as g}from"./XAxis-CFAagNe3.js";import{Y as h}from"./YAxis-C0s_3pLA.js";import{A as a}from"./Area-BAMTyT2m.js";import{T as u}from"./Tooltip-Bd_UQKcA.js";import{R as k}from"./zIndexSlice-Dhwc0Z2w.js";import{L as v}from"./Legend-C9XhPgaM.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D3_sYcZy.js";import"./resolveDefaultProps-C671DHTY.js";import"./get-cmkoey9f.js";import"./axisSelectors-CcjoELCa.js";import"./redux-toolkit.esm-Chotl_Iu.js";import"./index-DUc49uKa.js";import"./index-CqntDMgy.js";import"./polarAxisSelectors-D60fwHvH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DU15QziJ.js";import"./index-DqjZ011Z.js";import"./index-DKvRy9jC.js";import"./renderedTicksSlice-DTnkwMNf.js";import"./index-CzVEv2px.js";import"./fillDefinitions-C1lR_GlI.js";import"./CartesianChart-BJLGOx_5.js";import"./chartDataContext-CfQarzpj.js";import"./CategoricalChart-3xpfRX9h.js";import"./CartesianAxis-BwLKRNBp.js";import"./Layer-CRIJ0DFL.js";import"./Text-KuYHcGmU.js";import"./ZIndexLayer-ClKWA6Le.js";import"./Label-CJboekBr.js";import"./types-CcYFXYXb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CPJgSP3o.js";import"./dataEntryStyles-Dflowiem.js";import"./ActivePoints-BpKIu6KD.js";import"./Dot-Bx4pNH8-.js";import"./activeStyles-B8X_yZn6.js";import"./useAnimationId-BdxUM0ee.js";import"./Symbols-Bw1GCRX-.js";import"./symbol-7NLt7Jde.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D2joIyjr.js";import"./ActiveShapeUtils-BC7IwFq7.js";import"./Curve-Bo1E51NU.js";import"./step-OmlKUwtd.js";import"./useZoomAwareAnimation-BZUQw5PE.js";import"./useEffectiveDataKey-Ciy6JbEL.js";import"./getUniqPayload-BpXkTL92.js";import"./uniqBy-HPRKW2FK.js";import"./iteratee-B9cWmnpE.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DY8WvE2g.js";import"./Rectangle-D9QMFB8I.js";import"./util-Dxo8gN5i.js";import"./Sector-BmbqkIDa.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
