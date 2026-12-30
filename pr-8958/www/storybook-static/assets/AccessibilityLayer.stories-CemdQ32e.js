import{r as A,R as t}from"./iframe-auXR4YzP.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-CGPKOiBV.js";import{A as E}from"./AreaChart-3duUnjts.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-ByOSuMqD.js";import{X as g}from"./XAxis-C0HqGmYN.js";import{Y as h}from"./YAxis-2ZRuqLrn.js";import{A as a}from"./Area-COqIfjJZ.js";import{T as u}from"./Tooltip-V1-jmz4u.js";import{R as k}from"./zIndexSlice-CHAetBia.js";import{L as v}from"./Legend-BtFjTq2B.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D39kkzLW.js";import"./resolveDefaultProps-6COrQjaM.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CcYUX65p.js";import"./redux-toolkit.esm-v3gkT-v4.js";import"./index-VPSClfb1.js";import"./index-CFmQqpNa.js";import"./viewport-M-h5nENo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-W6F4OKnk.js";import"./index-CeEPVDC9.js";import"./renderedTicksSlice-BmRLP5w0.js";import"./index-CK0Ht6o1.js";import"./fillDefinitions-DAMZGpSb.js";import"./CartesianChart-CdF_ywGg.js";import"./chartDataContext-DylaOL_l.js";import"./CategoricalChart-C2-e91Ap.js";import"./getTicks-92KtG4Hg.js";import"./Text-D8RkAfdg.js";import"./ZIndexLayer-OUQx5bkT.js";import"./CartesianAxis-CWwETadd.js";import"./tags-1ets24TJ.js";import"./Layer-D7bWOPhD.js";import"./Label-NAkkogpG.js";import"./types-QICOF_m5.js";import"./zoomAnimationRegistry-I5vOce1y.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-qHQFC4qn.js";import"./ActivePoints-L9CL9P41.js";import"./Dot-DKScA_NM.js";import"./Symbols-BHgDqPeY.js";import"./symbol-Cm3VUJbW.js";import"./path-BBMZd4YL.js";import"./activeStyles-DXHG9YjK.js";import"./useAnimationId-BNGtkx4Y.js";import"./SetGraphicalItem-DTBpBcEU.js";import"./useIsDotOffScreen-Bw_9X6N7.js";import"./ActiveShapeUtils-ZRfVLTjB.js";import"./Curve-D4mRL6zg.js";import"./step-BQWbkbYf.js";import"./useEffectiveDataKey-BRLSm5u_.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-VcmGoMQ1.js";import"./Rectangle-D19od265.js";import"./util-Dxo8gN5i.js";import"./Sector-B4GJUl8g.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
