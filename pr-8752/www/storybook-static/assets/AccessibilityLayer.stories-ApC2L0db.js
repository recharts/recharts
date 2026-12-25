import{r as A,R as t}from"./iframe-B8K5TGVf.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-R5Ah94tc.js";import{A as E}from"./AreaChart-BCTQhEP2.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BSUOBqm0.js";import{X as g}from"./XAxis-CyeagMgm.js";import{Y as h}from"./YAxis-Bxzcfkfu.js";import{A as a}from"./Area-B1pa21Qk.js";import{T as u}from"./Tooltip-c8rC_MdZ.js";import{R as k}from"./zIndexSlice-Dm1PeB5d.js";import{L as v}from"./Legend-svV5pMSP.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-dyBN5JRx.js";import"./resolveDefaultProps-BqpmiFMQ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-yGGsPPjv.js";import"./redux-toolkit.esm-DTLU8d0l.js";import"./index-DztpEJVw.js";import"./index--5X5Mk3I.js";import"./polarAxisSelectors-RdKZ2bgV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bs_lzA0t.js";import"./index-C7B7t0Od.js";import"./renderedTicksSlice-Co3MEcFE.js";import"./index-CZyOGYEs.js";import"./fillDefinitions-CqjkL4pE.js";import"./CartesianChart-DSi_uy9A.js";import"./chartDataContext-CHkvAPdG.js";import"./CategoricalChart-CDio158j.js";import"./CartesianAxis-Bu8WXyIv.js";import"./tags-1ets24TJ.js";import"./Layer-Dtyy9AVe.js";import"./Text-BY3GIKpc.js";import"./ZIndexLayer-Dlp8wsDm.js";import"./Label-B0iI_K9M.js";import"./types-RFBL23gm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DyEfE3cN.js";import"./ActivePoints-DUK2x3RV.js";import"./Dot-CoIVM5hI.js";import"./Symbols-Mud6qKah.js";import"./symbol-BqeRe12x.js";import"./path-BBMZd4YL.js";import"./activeStyles-DWNI9Wv_.js";import"./useAnimationId-CZHFF4Hh.js";import"./SetGraphicalItem-DtPRIfzU.js";import"./useIsDotOffScreen-CCbktMb1.js";import"./ActiveShapeUtils-Bn67IvqX.js";import"./Curve-CToKVh8o.js";import"./step-Bd-yfElB.js";import"./useEffectiveDataKey-k9gzKMYx.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C8Tpysu-.js";import"./Rectangle-B-QpKlRD.js";import"./util-Dxo8gN5i.js";import"./Sector-6kFcyq3-.js";const St={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Yt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,Yt as __namedExportsOrder,St as default};
