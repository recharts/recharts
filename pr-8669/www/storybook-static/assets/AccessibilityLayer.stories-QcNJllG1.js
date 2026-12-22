import{r as A,R as t}from"./iframe-CK6J3DkB.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-CFkq0t6m.js";import{A as E}from"./AreaChart-kL7hQnLu.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DASMdkDi.js";import{X as g}from"./XAxis-Dq_2p1Sm.js";import{Y as h}from"./YAxis-CL_ooGzj.js";import{A as a}from"./Area-3MTqy6Ap.js";import{T as u}from"./Tooltip-Bjs5KqKc.js";import{R as k}from"./zIndexSlice-CDU2g-J8.js";import{L as v}from"./Legend-CETrytKR.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-8mHwza0p.js";import"./resolveDefaultProps-Bvi7PCRd.js";import"./get-DkFe6FfX.js";import"./axisSelectors-NPoY8o7t.js";import"./redux-toolkit.esm-r6Bt4QIf.js";import"./index-C2Hxn2WF.js";import"./index-DFIOV45B.js";import"./polarAxisSelectors-Dyb3PDap.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D6oCB_qg.js";import"./index-Coc82TAL.js";import"./renderedTicksSlice-D34KxqIF.js";import"./index-B2e2fhts.js";import"./fillDefinitions-nOnxqWQt.js";import"./CartesianChart-xeQb9qNC.js";import"./chartDataContext-YbukMX8X.js";import"./CategoricalChart-K7Dl-cVC.js";import"./CartesianAxis--W5N3-WJ.js";import"./tags-1ets24TJ.js";import"./Layer--cx2b8LL.js";import"./Text-D9xnruMQ.js";import"./ZIndexLayer-NTSiUcO9.js";import"./Label-CEQH-NTy.js";import"./types-T1FRzLLj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-D4L4hzEw.js";import"./dataEntryStyles-SS_MKm9G.js";import"./ActivePoints-GYfdK5mO.js";import"./Dot-BBheJR0U.js";import"./Symbols-Edskb8L2.js";import"./symbol-DsHcTQ77.js";import"./path-BBMZd4YL.js";import"./activeStyles-D5flR2ro.js";import"./useAnimationId-k-btf-5V.js";import"./SetGraphicalItem-B9_5dUVx.js";import"./ActiveShapeUtils-Dg70uLyi.js";import"./Curve-BqtPLZcQ.js";import"./step-DmmuLl7n.js";import"./useEffectiveDataKey-B39MIBbM.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C2Zoh8JH.js";import"./Rectangle-BGV4tKwu.js";import"./util-Dxo8gN5i.js";import"./Sector-H-rJjJJ5.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
