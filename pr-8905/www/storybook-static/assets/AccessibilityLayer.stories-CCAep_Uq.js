import{r as A,R as t}from"./iframe-B1LV-w8m.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-CwPtuBGE.js";import{A as E}from"./AreaChart-DQMRo5q2.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BDBknbed.js";import{X as g}from"./XAxis-CqEQQz8u.js";import{Y as h}from"./YAxis-ihEpXTQA.js";import{A as a}from"./Area-DitISSqW.js";import{T as u}from"./Tooltip-DPcwVW0o.js";import{R as k}from"./zIndexSlice-B0OGSED5.js";import{L as v}from"./Legend-CKam1EkQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-MU3OELFR.js";import"./resolveDefaultProps-O1k858VD.js";import"./get-DkFe6FfX.js";import"./axisSelectors-ckwnIhlc.js";import"./redux-toolkit.esm-Dyp2h4E9.js";import"./index-B1bO65t-.js";import"./index-XJMeoYGw.js";import"./viewport-BqXyO_Og.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj-WiXNO.js";import"./index-CSwkdj7o.js";import"./renderedTicksSlice-DAkR2L8m.js";import"./index-Dva1maGe.js";import"./fillDefinitions-CgXazH7Q.js";import"./CartesianChart-QesYBiFH.js";import"./chartDataContext-B6sCqTpq.js";import"./CategoricalChart-B8grTnwz.js";import"./getTicks-DC-myTE2.js";import"./Text-DodJ1nAo.js";import"./ZIndexLayer-BUDMFh6x.js";import"./CartesianAxis-FyLOsSu-.js";import"./tags-1ets24TJ.js";import"./Layer-B-k_7z2h.js";import"./Label-d0XuY6xD.js";import"./types-DTyln5u5.js";import"./zoomAnimationRegistry-CLdVDVb2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CrEFguW3.js";import"./ActivePoints-CyrX8Dr0.js";import"./Dot-DzCAGCMC.js";import"./Symbols-B-VRZJdm.js";import"./symbol--sxFiwWu.js";import"./path-BBMZd4YL.js";import"./activeStyles-BpemluXj.js";import"./useAnimationId-RMq_t0rB.js";import"./SetGraphicalItem-B-S5dX3Q.js";import"./useIsDotOffScreen-D8KtWm5R.js";import"./ActiveShapeUtils-DRUkJBKY.js";import"./Curve-D27YM33D.js";import"./step-BltuS9Ny.js";import"./useEffectiveDataKey-DKeyEawm.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CHF--YJM.js";import"./Rectangle-D4XsXd0l.js";import"./util-Dxo8gN5i.js";import"./Sector-D4pAqF7U.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
