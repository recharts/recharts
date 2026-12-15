import{r as A,R as t}from"./iframe-waYstEXg.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-CXvyFLtc.js";import{A as E}from"./AreaChart-DUod9edE.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-COal0mbD.js";import{X as g}from"./XAxis-C6EQQslI.js";import{Y as h}from"./YAxis-D8rOr60v.js";import{A as a}from"./Area-BamOYU_G.js";import{T as u}from"./Tooltip-BnxjOjYc.js";import{R as k}from"./zIndexSlice-Cg7RkfjY.js";import{L as v}from"./Legend-DS3iyiei.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B1cRRYq5.js";import"./resolveDefaultProps-DGtBEcc2.js";import"./get-DkFe6FfX.js";import"./axisSelectors-EtV1gDv4.js";import"./redux-toolkit.esm-BQbhknH3.js";import"./index-B4b51wDW.js";import"./index-Be8TkfKk.js";import"./polarAxisSelectors-dFKw_FJs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DSYReN4Z.js";import"./index-CITzaAdH.js";import"./renderedTicksSlice-DBLOL_G6.js";import"./index-D48AMY0a.js";import"./fillDefinitions-z8Qkkta7.js";import"./CartesianChart-Do2D8CEs.js";import"./chartDataContext-BG2tlQEF.js";import"./CategoricalChart-Bu5QJiZ2.js";import"./CartesianAxis-Cv4OadU-.js";import"./tags-1ets24TJ.js";import"./Layer-kSCIXuZ-.js";import"./Text-CAO28t_v.js";import"./ZIndexLayer-fcorl5lK.js";import"./Label-hZTMP7Mq.js";import"./types-Cx17Dba3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-C6uwgQyS.js";import"./dataEntryStyles-CHyEIxDG.js";import"./ActivePoints-Bacagvu1.js";import"./Dot-ERLpMv1_.js";import"./activeStyles-BYEnSOKt.js";import"./useAnimationId-DeOBBF48.js";import"./Symbols-darAED-G.js";import"./symbol-XwuXsJx8.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CaKiSH4X.js";import"./ActiveShapeUtils-CO0Xit8Z.js";import"./Curve-BwrDRDHF.js";import"./step-BK_psWeP.js";import"./useEffectiveDataKey-BIU0XAep.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cew02I3G.js";import"./Rectangle-BxE75Jxd.js";import"./util-Dxo8gN5i.js";import"./Sector-BuS_WhuI.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
