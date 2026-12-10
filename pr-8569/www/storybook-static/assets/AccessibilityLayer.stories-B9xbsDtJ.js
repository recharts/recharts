import{r as A,R as t}from"./iframe-BPOODgmz.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-BIga8XDK.js";import{A as E}from"./AreaChart-raotzefz.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DLY10QWc.js";import{X as g}from"./XAxis-DEjPRR1-.js";import{Y as h}from"./YAxis-CrP2vB6S.js";import{A as a}from"./Area-DF0ksog2.js";import{T as u}from"./Tooltip-B1GUXuDL.js";import{R as k}from"./zIndexSlice-BlYt9eHn.js";import{L as v}from"./Legend-BU_vyfeZ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CRNjvPSG.js";import"./resolveDefaultProps-DgtMOLgs.js";import"./get-DkFe6FfX.js";import"./axisSelectors-HZ_H9aZJ.js";import"./redux-toolkit.esm-PtC5G1W2.js";import"./index-CvfDOQqi.js";import"./index-BG7qf0rN.js";import"./polarAxisSelectors-BHoyvu3A.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-JXsaBE65.js";import"./index-Bohx0_Gj.js";import"./renderedTicksSlice-9NmmlWYl.js";import"./index-CCpYP29O.js";import"./fillDefinitions-BkkzVkIJ.js";import"./CartesianChart-NijyUw9T.js";import"./chartDataContext-DCEmbElA.js";import"./CategoricalChart-Bp-QrdOv.js";import"./CartesianAxis-CT_tH4qL.js";import"./tags-1ets24TJ.js";import"./Layer-B_DbbFgu.js";import"./Text-BDg7HTaG.js";import"./ZIndexLayer-3ASnIYHI.js";import"./Label-RKE626_T.js";import"./types-D97O8a1d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CBQZjdc0.js";import"./dataEntryStyles-Se6dqWQx.js";import"./ActivePoints-CFPaw9Lv.js";import"./Dot-DhFxkLtL.js";import"./activeStyles-BInjQJAw.js";import"./useAnimationId-BsQT93zi.js";import"./Symbols-B0KwUFPV.js";import"./symbol-CicmnZtq.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-SAXtzAhm.js";import"./ActiveShapeUtils-DcGWRvK0.js";import"./Curve-CVP3CIMx.js";import"./step-DEOROrT5.js";import"./useEffectiveDataKey-C2U8LwSW.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CcUBj9UC.js";import"./Rectangle-CCtlPLyq.js";import"./util-Dxo8gN5i.js";import"./Sector-BiWPz2g6.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
