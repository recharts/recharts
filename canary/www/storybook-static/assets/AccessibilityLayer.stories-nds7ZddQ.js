import{r as A,R as t}from"./iframe-DEGog6Sy.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-CRzQAw6w.js";import{A as E}from"./AreaChart-GAiKyFWq.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-3ech1fmC.js";import{X as g}from"./XAxis-DEEw2aip.js";import{Y as h}from"./YAxis-B_MoLsU1.js";import{A as a}from"./Area-DLw8PkqF.js";import{T as u}from"./Tooltip-D933TyUf.js";import{R as k}from"./zIndexSlice-BZNesHFe.js";import{L as v}from"./Legend-DXu_VjiY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DTYbUwup.js";import"./resolveDefaultProps-ChWqVELY.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DSP5KzFc.js";import"./redux-toolkit.esm-Be1J_UOq.js";import"./index-uphHZ_U5.js";import"./index-DuxwfOOd.js";import"./polarAxisSelectors-BmGXggnm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BukAoiK1.js";import"./index-Czy1idlt.js";import"./renderedTicksSlice-MotRMQqI.js";import"./index-BAgYckhG.js";import"./fillDefinitions-Dt6wS0Y5.js";import"./CartesianChart-CWI-lp9e.js";import"./chartDataContext-Bzi1Edfp.js";import"./CategoricalChart-BO73n96D.js";import"./CartesianAxis-Bk862-gQ.js";import"./tags-1ets24TJ.js";import"./Layer-YZgL1PQ9.js";import"./Text-737nv4RA.js";import"./ZIndexLayer-8MyzGMBM.js";import"./Label-BfBjz84R.js";import"./types-Cd2ftf34.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-D0wK3f9z.js";import"./dataEntryStyles-C2F8TMIn.js";import"./ActivePoints-CW6ibmjQ.js";import"./Dot-DXFradZq.js";import"./activeStyles-BTR3bmBv.js";import"./useAnimationId-DKBReZBE.js";import"./Symbols-8seA2ZHm.js";import"./symbol-BRfCX2-e.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-5R4GfY1z.js";import"./ActiveShapeUtils-2Nk5vnOI.js";import"./Curve-4aYIwpcs.js";import"./step-DFKql3Yj.js";import"./useEffectiveDataKey-BTBWDJNP.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DB1EV7hL.js";import"./Rectangle-DypIp7pB.js";import"./util-Dxo8gN5i.js";import"./Sector-BMnZIIag.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
