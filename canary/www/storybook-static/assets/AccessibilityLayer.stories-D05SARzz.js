import{r as A,R as t}from"./iframe-BgDnY-4U.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-BvGR_CTa.js";import{A as E}from"./AreaChart-BTEJZyYQ.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Ce1E_OWl.js";import{X as g}from"./XAxis-vdbyRxt7.js";import{Y as h}from"./YAxis-CzvmV4u_.js";import{A as a}from"./Area-DP9Nh_pU.js";import{T as u}from"./Tooltip-B-20lGqi.js";import{R as k}from"./zIndexSlice-CNsB_bQ2.js";import{L as v}from"./Legend-CSKnVSCR.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-r32EpNI5.js";import"./resolveDefaultProps-Bt_rqRNe.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CiBQHqH8.js";import"./redux-toolkit.esm-DSTn5yfj.js";import"./index-BFblmrJA.js";import"./index-dTGWfDUg.js";import"./polarAxisSelectors-Dgvd0dNr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B0S4dPM4.js";import"./index-y4Ce3nEj.js";import"./renderedTicksSlice-CChtkaNs.js";import"./index-DjowfuhF.js";import"./fillDefinitions-CqJfMZvl.js";import"./CartesianChart-CIyMvx6g.js";import"./chartDataContext-BRD_E9V8.js";import"./CategoricalChart-C9ZTB9uw.js";import"./CartesianAxis-Da0r4sSG.js";import"./tags-1ets24TJ.js";import"./Layer-Cj0A-cyg.js";import"./Text-B7azt9FA.js";import"./ZIndexLayer-CAwjoRZG.js";import"./Label-BXw6EKy4.js";import"./types-CeR6UTdP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-U993qWWt.js";import"./ActivePoints-Y03UFPrP.js";import"./Dot-DkcVRHFF.js";import"./Symbols-BrPUXjhl.js";import"./symbol-CIUdBiAE.js";import"./path-BBMZd4YL.js";import"./activeStyles-J62vMZ_Z.js";import"./useAnimationId-DB0L03wD.js";import"./SetGraphicalItem-eJ-0L7eC.js";import"./useIsDotOffScreen-BsbrqgCu.js";import"./zoomAnimationRegistry-BnHfTbqA.js";import"./ActiveShapeUtils-DMOAQp0g.js";import"./Curve-BwY0ZgYu.js";import"./step-BU7VNdpq.js";import"./useEffectiveDataKey-BQeHO61N.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DQ4eoSst.js";import"./Rectangle-Dn-gR98H.js";import"./util-Dxo8gN5i.js";import"./Sector-C2OqElE-.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
