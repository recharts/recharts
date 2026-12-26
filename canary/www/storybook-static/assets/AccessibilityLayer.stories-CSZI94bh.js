import{r as A,R as t}from"./iframe-DsvcyyBw.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DLPGHUk-.js";import{A as E}from"./AreaChart-CZ3HuIYk.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DeT_NfXl.js";import{X as g}from"./XAxis-D72ftAYx.js";import{Y as h}from"./YAxis-B70uaqvx.js";import{A as a}from"./Area-BO4FgBs0.js";import{T as u}from"./Tooltip-CogMei-g.js";import{R as k}from"./zIndexSlice-FpOkUw68.js";import{L as v}from"./Legend-UltCrHOp.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BVN4_jmV.js";import"./resolveDefaultProps-BB_-JZAN.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Ce8g5UNv.js";import"./redux-toolkit.esm-DeLXUz1m.js";import"./index-Bca37Qjp.js";import"./index-BfAyiPRM.js";import"./polarAxisSelectors-Buuio_Wa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Dq7xLa7x.js";import"./index-8Lg4Csmy.js";import"./renderedTicksSlice-SqFkiZZ2.js";import"./index-DiY2t7rz.js";import"./fillDefinitions-9H15nn4R.js";import"./CartesianChart-C2GOsq9K.js";import"./chartDataContext-B5DOBG47.js";import"./CategoricalChart-AgpfXADb.js";import"./CartesianAxis-BX30EqYD.js";import"./tags-1ets24TJ.js";import"./Layer-1Mg9jwii.js";import"./Text-BEiYntMs.js";import"./ZIndexLayer-vTWdvZTG.js";import"./Label-QaGkZbQG.js";import"./types-CtVTsEBO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-Mnv1HKIz.js";import"./ActivePoints-VO6FXViJ.js";import"./Dot-Ca6tpUyQ.js";import"./Symbols-rmiUvc2i.js";import"./symbol-Cvy-gBw5.js";import"./path-BBMZd4YL.js";import"./activeStyles-BLWZL_4Y.js";import"./useAnimationId-OtjbZFe5.js";import"./SetGraphicalItem-CoxLjr_P.js";import"./useIsDotOffScreen-Cq79YPwI.js";import"./zoomAnimationRegistry-Buca8aZr.js";import"./ActiveShapeUtils-xrTydOH7.js";import"./Curve-DcmMtHPt.js";import"./step-BgXAaQbc.js";import"./useEffectiveDataKey-ByakoVs4.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C8Rx0f7i.js";import"./Rectangle-DucrBNHQ.js";import"./util-Dxo8gN5i.js";import"./Sector-dxfuEr1P.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,Dt as __namedExportsOrder,Yt as default};
