import{r as A,R as t}from"./iframe-Cg34QP0E.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-BuecERhY.js";import{A as E}from"./AreaChart-CGv9zsJ5.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-aBYzn6wp.js";import{X as g}from"./XAxis-Ccgo6FIq.js";import{Y as h}from"./YAxis-ctAmHZJg.js";import{A as a}from"./Area-DNLQCwk9.js";import{T as u}from"./Tooltip-CqkzCaTP.js";import{R as k}from"./zIndexSlice-o_ydolPm.js";import{L as v}from"./Legend-CiPD11lf.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CdiiE0Qv.js";import"./resolveDefaultProps-Bwg6XRon.js";import"./get-DkFe6FfX.js";import"./axisSelectors-iVwHn1Tt.js";import"./redux-toolkit.esm-BHbfIvP9.js";import"./index-D1mnp8TV.js";import"./index-DVnQ1xSC.js";import"./viewport-4b1-bpRd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DQSH1iDz.js";import"./index-CyhyR6Pv.js";import"./renderedTicksSlice-BCxmG1eC.js";import"./index-ZpJfzT-_.js";import"./fillDefinitions-Btl3lbHv.js";import"./CartesianChart-DGB9Bl_U.js";import"./chartDataContext-T4DOmSS7.js";import"./CategoricalChart-B9nYDAcY.js";import"./getTicks-Bb1yiLGX.js";import"./Text-GkNYihnA.js";import"./ZIndexLayer-E5FvF2xW.js";import"./CartesianAxis-TnItK9eT.js";import"./tags-1ets24TJ.js";import"./Layer-n8unDU9o.js";import"./Label-DO2iwCkN.js";import"./types-B4d3IwpX.js";import"./zoomAnimationRegistry-BvJnxsnD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CVwau0Ry.js";import"./ActivePoints-CZFHe38N.js";import"./Dot-CoSAWei7.js";import"./Symbols-qHc9WL4Z.js";import"./symbol-DnG24CMg.js";import"./path-BBMZd4YL.js";import"./activeStyles-U039olu_.js";import"./useAnimationId-8qle7Olb.js";import"./SetGraphicalItem-Cfi-0I8Y.js";import"./useIsDotOffScreen-CSK0n7CR.js";import"./ActiveShapeUtils-CmLwPyt0.js";import"./Curve-C4xd7hAv.js";import"./step-B5gJUX_Y.js";import"./useEffectiveDataKey-DIoVoKNQ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CDf0S4FR.js";import"./Rectangle-C4iuPTZb.js";import"./util-Dxo8gN5i.js";import"./Sector-DZsb1xDR.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
