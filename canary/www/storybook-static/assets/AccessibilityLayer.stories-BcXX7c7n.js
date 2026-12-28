import{r as A,R as t}from"./iframe-CQXXqzwa.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-CfHZCrT8.js";import{A as E}from"./AreaChart-DS3jeGQ9.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DMyXy2oz.js";import{X as g}from"./XAxis-Dn7bkSW7.js";import{Y as h}from"./YAxis--4FFDwX5.js";import{A as a}from"./Area-BDtF-czG.js";import{T as u}from"./Tooltip-DfOwMR33.js";import{R as k}from"./zIndexSlice-lnzk1ILe.js";import{L as v}from"./Legend--3yu6LTI.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CMiHM1dI.js";import"./resolveDefaultProps-q0SdDpEG.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C-nXOSPu.js";import"./redux-toolkit.esm-BNT7c9Gq.js";import"./index-DTvHnkQt.js";import"./index-CcbzFK7-.js";import"./viewport-BTG_4YTE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-_jjfwnIf.js";import"./index-BvtCuH3q.js";import"./renderedTicksSlice-SKAV8i-0.js";import"./index-BALLTw0C.js";import"./fillDefinitions-BdvR8DCG.js";import"./CartesianChart-B0M7jLkX.js";import"./chartDataContext-_8IsapUA.js";import"./CategoricalChart-BFn3iog1.js";import"./getTicks-DEAj1IiR.js";import"./Text-DsTu2oSJ.js";import"./ZIndexLayer-CEhMjBSf.js";import"./CartesianAxis-DrMTWWc0.js";import"./tags-1ets24TJ.js";import"./Layer-DZvqIsgN.js";import"./Label-BzqK2Dyb.js";import"./types-D1mAjIQv.js";import"./zoomAnimationRegistry-CU_ZecTS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-BfNWHOC_.js";import"./ActivePoints-Cik-xDY8.js";import"./Dot-CdFgvBZi.js";import"./Symbols-CXnjCosP.js";import"./symbol-B_4zssf9.js";import"./path-BBMZd4YL.js";import"./activeStyles-BvNIwNmA.js";import"./useAnimationId-BMFN-XA3.js";import"./SetGraphicalItem-Fc5D5hwr.js";import"./useIsDotOffScreen-DMSHIvlh.js";import"./ActiveShapeUtils-e2SovjuO.js";import"./Curve-G_CsdYUb.js";import"./step-CfNpsxTC.js";import"./useEffectiveDataKey-C7JyPgsU.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B8a0b32n.js";import"./Rectangle-VpLiqRoG.js";import"./util-Dxo8gN5i.js";import"./Sector-BEgCAGji.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
