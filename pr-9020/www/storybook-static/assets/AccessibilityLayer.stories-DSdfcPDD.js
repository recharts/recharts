import{r as A,R as t}from"./iframe-C0yMigBV.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-CR3lYvwb.js";import{A as E}from"./AreaChart-B_L7wRMQ.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Ct9Rwg4i.js";import{X as g}from"./XAxis-CczYDDd8.js";import{Y as h}from"./YAxis-DUmta7Kh.js";import{A as a}from"./Area-sfV3PESu.js";import{T as u}from"./Tooltip-CaNV8bqk.js";import{R as k}from"./zIndexSlice-BO7ZVEXd.js";import{L as v}from"./Legend-D7iweVgd.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-lGGQadOF.js";import"./resolveDefaultProps-D4VeuPgh.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CBiY5ctr.js";import"./redux-toolkit.esm-Do4wcydz.js";import"./index-DTaNFiwk.js";import"./index-CgWxPj94.js";import"./viewport-DB1Tj4fT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-M3agsHYe.js";import"./index-DI1q2dHk.js";import"./renderedTicksSlice-C09GZOB8.js";import"./index-YAw5rp_r.js";import"./fillDefinitions-Cfdk8hZA.js";import"./CartesianChart-Cl5-dCYf.js";import"./chartDataContext-D72iHyQ2.js";import"./CategoricalChart-hvHgX9df.js";import"./getTicks-C-NR4bmf.js";import"./Text-CGYokell.js";import"./ZIndexLayer-CTbw6zL7.js";import"./CartesianAxis-a0qjUF0R.js";import"./tags-1ets24TJ.js";import"./Layer-NczUQ-fz.js";import"./Label-Dzw2Fp7O.js";import"./types-DIk0F3-3.js";import"./zoomAnimationRegistry-DWglq-U1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-G2dOB9i7.js";import"./ActivePoints-DpgCZzC2.js";import"./Dot-CveGX-_h.js";import"./Symbols-CBH5VDC9.js";import"./symbol-CDcg3-ve.js";import"./path-BBMZd4YL.js";import"./activeStyles-SmXfNkIc.js";import"./useAnimationId-IrRleIZK.js";import"./SetGraphicalItem-Cii6pC0U.js";import"./useIsDotOffScreen-Bi9d-87c.js";import"./ActiveShapeUtils-Cbg910Wn.js";import"./Curve-DrxZ2CIC.js";import"./step-BW8u4Hag.js";import"./useEffectiveDataKey-C_DxsYVK.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-dZEeydGt.js";import"./Rectangle-wo31XGi0.js";import"./util-Dxo8gN5i.js";import"./Sector-DbSAFGHl.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
