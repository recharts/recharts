import{r as A,R as t}from"./iframe-BEdxeNR1.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-CbSfXqFa.js";import{A as E}from"./AreaChart-BU26mVTF.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-MyDMG9qS.js";import{X as g}from"./XAxis-CMBJ_Rr0.js";import{Y as h}from"./YAxis-D8yzzd67.js";import{A as a}from"./Area-BPxuWvZ-.js";import{T as u}from"./Tooltip-DP2vqA-y.js";import{R as k}from"./zIndexSlice-DDBiKURv.js";import{L as v}from"./Legend-7ij96hPt.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DR57Yk_3.js";import"./resolveDefaultProps-BrVt4X75.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Ci9sTi73.js";import"./redux-toolkit.esm-D5pCEbRs.js";import"./index-M06gAv5l.js";import"./index-DpFcUOED.js";import"./viewport-DqPyAe7s.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-oAbr_vBu.js";import"./index-SRuVGOI3.js";import"./renderedTicksSlice-BA0vKjuw.js";import"./index-DQdpgzOH.js";import"./fillDefinitions-CWfDHveR.js";import"./CartesianChart-BdEAOGBW.js";import"./chartDataContext-Ce7je4LC.js";import"./CategoricalChart-B2vMotsb.js";import"./getTicks-B2b4qqIR.js";import"./Text-CySIQFSI.js";import"./ZIndexLayer-D5lpyzTQ.js";import"./CartesianAxis-CvYSAEkL.js";import"./tags-1ets24TJ.js";import"./Layer-D5dMoPtW.js";import"./Label-xLdHe4lB.js";import"./types-B8fVb1M9.js";import"./zoomAnimationRegistry-D5UhrL8B.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CIdvnNu_.js";import"./ActivePoints-DfOgw5VZ.js";import"./Dot-De6QmpoJ.js";import"./Symbols-0a7M70NZ.js";import"./symbol-Ctk7xwyJ.js";import"./path-BBMZd4YL.js";import"./activeStyles-D7tzppYN.js";import"./useAnimationId-DEI1ZO7S.js";import"./SetGraphicalItem-CIKMZn6-.js";import"./useIsDotOffScreen-Dvqy5dX2.js";import"./ActiveShapeUtils-CyploL3g.js";import"./Curve-BHWTN6F7.js";import"./step-DnYL7yKj.js";import"./useEffectiveDataKey-Bg29oSM3.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BSdjDBNL.js";import"./Rectangle-DI6nNUKp.js";import"./util-Dxo8gN5i.js";import"./Sector-CRKhLkDH.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
