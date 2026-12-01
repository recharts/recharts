import{r as A,R as t}from"./iframe-BDUySw3l.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-jxQq1ouO.js";import{A as E}from"./AreaChart-D4tTMIuw.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-8bMMf-GT.js";import{X as g}from"./XAxis-CX-QUZ7Y.js";import{Y as h}from"./YAxis-7KxFopYN.js";import{A as a}from"./Area-DlFKVmPu.js";import{T as u}from"./Tooltip-B_Pt45iq.js";import{R as k}from"./zIndexSlice-C_7lh4Wg.js";import{L as v}from"./Legend-Cs5ZSzo0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BKr-0e-0.js";import"./resolveDefaultProps-0ixHxf-H.js";import"./get-CjriyByo.js";import"./axisSelectors-CZ3mCvOT.js";import"./redux-toolkit.esm-Cuc3oFEO.js";import"./index-C3A0Hel3.js";import"./index-Bicijyr7.js";import"./polarAxisSelectors-DPMdXmRJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BjeBO0kv.js";import"./index-TfJUFk4G.js";import"./index-CdtIHqi9.js";import"./renderedTicksSlice-DbsvDVCB.js";import"./index-CZ831hkK.js";import"./fillDefinitions-DlgJFpTY.js";import"./CartesianChart-B_S3e74e.js";import"./chartDataContext-Ce1u7xqP.js";import"./CategoricalChart-Kvl-3GNt.js";import"./CartesianAxis-CVT2cKtG.js";import"./Layer-DX0__FGy.js";import"./Text-COP-V1xI.js";import"./ZIndexLayer-C9j5wzfP.js";import"./Label-Cewph50D.js";import"./types-BcKpTTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BMinBdEQ.js";import"./dataEntryStyles-Bn22RWUr.js";import"./ActivePoints-BqkDH-Mz.js";import"./Dot-CwcBIEHO.js";import"./activeStyles-BBA4_076.js";import"./useAnimationId-CowmPo_3.js";import"./Symbols-DzSUr-xx.js";import"./symbol-CUcg_d0w.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Dg2cDIj_.js";import"./ActiveShapeUtils-CYOwct-O.js";import"./Curve-BtBvSyLp.js";import"./step-D65avHj8.js";import"./useZoomAwareAnimation-BTL3x1QF.js";import"./useEffectiveDataKey-BAm2IhW-.js";import"./getUniqPayload-BjERMMpr.js";import"./uniqBy-BLl_JSKT.js";import"./iteratee-D0sXUiy3.js";import"./isArguments-yB-y1yaH.js";import"./Cross-PDl3rvJt.js";import"./Rectangle-Cy8oPiiH.js";import"./util-Dxo8gN5i.js";import"./Sector-hMhEoBlV.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
