import{r as A,R as t}from"./iframe-DRblg1iq.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Dkol53tm.js";import{C as l}from"./ComposedChart-C3PcNlH1.js";import{A as E}from"./AreaChart-DGJWT8D1.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-iTRkMlaV.js";import{X as g}from"./XAxis-BrIfy6z3.js";import{Y as h}from"./YAxis-BApvokkp.js";import{A as a}from"./Area-CVePesOk.js";import{T as u}from"./Tooltip-FAjHvqNe.js";import{R as k}from"./zIndexSlice-1VNgfiIx.js";import{L as v}from"./Legend-d3VvsIKV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B1ZBzOhL.js";import"./resolveDefaultProps-DCj3UfV-.js";import"./get-cmkoey9f.js";import"./axisSelectors-DgmEbWqt.js";import"./redux-toolkit.esm-CRLyhcSY.js";import"./index-BCWrKW3W.js";import"./index-DOfVaLbQ.js";import"./polarAxisSelectors-BCH5NvA_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DFIb94Z1.js";import"./index-CJI6eVS0.js";import"./index-BraNXv9q.js";import"./renderedTicksSlice-Ci9Zjg3I.js";import"./index-Vecg3C_w.js";import"./fillDefinitions-CmmWowCI.js";import"./CartesianChart-D5PuMxIp.js";import"./chartDataContext-Nmc8mrg7.js";import"./CategoricalChart-_beCaU-k.js";import"./CartesianAxis-DKZ4E9d3.js";import"./Layer-hCAerq6S.js";import"./Text-CpYgVWy9.js";import"./ZIndexLayer-BRBKqlBA.js";import"./Label-B-XJfpdf.js";import"./types-DrJEMYa8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-0ts4N2uQ.js";import"./dataEntryStyles-H1WlsWJJ.js";import"./ActivePoints-YPuXyjdy.js";import"./Dot-BpwhXDK-.js";import"./activeStyles-uHrvxsXI.js";import"./useAnimationId-DEKjjded.js";import"./Symbols-SLt5SWuZ.js";import"./symbol-DcySZlUF.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-hMzEW3Lo.js";import"./ActiveShapeUtils-Cysf2j8k.js";import"./Curve-iz83YYKQ.js";import"./step-CALQvHKx.js";import"./useZoomAwareAnimation-DhCENCMO.js";import"./useEffectiveDataKey-hFafcB5z.js";import"./getUniqPayload-B2LiEMsK.js";import"./uniqBy-CBkLYrGl.js";import"./iteratee-DufYBovA.js";import"./isArguments-D_mRQkS-.js";import"./Cross-UlN6xNiD.js";import"./Rectangle--5G_Tj_x.js";import"./util-Dxo8gN5i.js";import"./Sector-DCOrColY.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
