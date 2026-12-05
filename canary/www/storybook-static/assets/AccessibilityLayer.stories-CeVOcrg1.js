import{r as A,R as t}from"./iframe-C1pyCcch.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Di43BxrD.js";import{C as l}from"./ComposedChart-hvl3RjCO.js";import{A as E}from"./AreaChart-BH2_0F3R.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-D9js935V.js";import{X as g}from"./XAxis-DbGKR5lJ.js";import{Y as h}from"./YAxis-VH3un6KO.js";import{A as a}from"./Area-CfpK6aX5.js";import{T as u}from"./Tooltip-Bm1-NHnF.js";import{R as k}from"./zIndexSlice-C1Rae6p_.js";import{L as v}from"./Legend-BoEXGDgE.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Db61tT9C.js";import"./resolveDefaultProps-B9BYL8n2.js";import"./get-cmkoey9f.js";import"./axisSelectors-DmJv5GRZ.js";import"./redux-toolkit.esm-DTYrOhyA.js";import"./index-DdM3JE5G.js";import"./index-6DTGJq-f.js";import"./polarAxisSelectors-CJHjZ6_1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BgGxxXYf.js";import"./index-ewBaUhQx.js";import"./index-Dv59JsV_.js";import"./renderedTicksSlice-DSXOejuw.js";import"./index-mEALMvEY.js";import"./fillDefinitions-PVivm0Ye.js";import"./CartesianChart-D_dG8ovf.js";import"./chartDataContext-1Yfghd8A.js";import"./CategoricalChart-wnpAiOSE.js";import"./CartesianAxis-C6DwUoyV.js";import"./Layer-5cMTCIQJ.js";import"./Text-DjKep7uN.js";import"./ZIndexLayer-6aXinCzo.js";import"./Label-D3sKffMs.js";import"./types-DaZ4GUcu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BPQzf5Li.js";import"./dataEntryStyles-D53-tWl_.js";import"./ActivePoints-htw3t2Vk.js";import"./Dot-DUFuEupD.js";import"./activeStyles-cmFRM3YF.js";import"./useAnimationId-DVsXdOj1.js";import"./Symbols-DRQa9dOI.js";import"./symbol-BqThsJOl.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Bg0pJjJC.js";import"./ActiveShapeUtils-CyGHN45S.js";import"./Curve-CONY8P7G.js";import"./step-DabfiJD7.js";import"./useZoomAwareAnimation-CSft-vj7.js";import"./useEffectiveDataKey-D04ka6FV.js";import"./getUniqPayload-R27AfW-j.js";import"./uniqBy-BRNjVREl.js";import"./iteratee-CCe2yW3b.js";import"./isArguments-D_mRQkS-.js";import"./Cross-B1L628eA.js";import"./Rectangle-AxZLOgkJ.js";import"./util-Dxo8gN5i.js";import"./Sector-9t4dF78Z.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
