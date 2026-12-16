import{r as A,R as t}from"./iframe-BYkl-q3t.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-zNvbabPr.js";import{A as E}from"./AreaChart-CE_PWO7N.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Dtk2Zh8M.js";import{X as g}from"./XAxis-C_NH6w_w.js";import{Y as h}from"./YAxis-an66cUXK.js";import{A as a}from"./Area-Ba96sjlP.js";import{T as u}from"./Tooltip-DTsGAlvv.js";import{R as k}from"./zIndexSlice-CIRIW5jI.js";import{L as v}from"./Legend-V63yi3FW.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-YI2uttr9.js";import"./resolveDefaultProps-B-sHwmlK.js";import"./get-DkFe6FfX.js";import"./axisSelectors-W_ykSXZ_.js";import"./redux-toolkit.esm-pYAGJl3D.js";import"./index-DNA7qG4O.js";import"./index-DrIs3gtX.js";import"./polarAxisSelectors-DvyO_1Ms.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CmZ3MaYV.js";import"./index-D4bmVYCT.js";import"./renderedTicksSlice-C5cSAYBt.js";import"./index-DEGRAyTS.js";import"./fillDefinitions-BdwYBwdo.js";import"./CartesianChart-BiA0h5_n.js";import"./chartDataContext-BpgeUgn8.js";import"./CategoricalChart-CWirh4rq.js";import"./CartesianAxis-C19pPBF3.js";import"./tags-1ets24TJ.js";import"./Layer-GMws9D_8.js";import"./Text-3IHzhwaL.js";import"./ZIndexLayer-CDP4nt0A.js";import"./Label-C1CRqp6E.js";import"./types-D2jXLj7X.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CQqt064w.js";import"./dataEntryStyles-CBO4PeiP.js";import"./ActivePoints-DdQ2GoOi.js";import"./Dot-C1eFxEVJ.js";import"./activeStyles-CqK77Q75.js";import"./useAnimationId-BC7UY558.js";import"./Symbols-B7riXMoP.js";import"./symbol-CU_jl2Fv.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-cIWILo4T.js";import"./ActiveShapeUtils-Cq92URph.js";import"./Curve-DfCBHKH1.js";import"./step-Do7EAYmO.js";import"./useEffectiveDataKey-Dzc8yERK.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-3uvs4dBB.js";import"./Rectangle-CESnJlc8.js";import"./util-Dxo8gN5i.js";import"./Sector-DvqpmhFk.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
