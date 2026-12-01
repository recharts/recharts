import{r as A,R as t}from"./iframe-YL_PP-H5.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-DofSlwCY.js";import{A as E}from"./AreaChart-DCUG37FQ.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CBwZCoLe.js";import{X as g}from"./XAxis-BxH3TZtJ.js";import{Y as h}from"./YAxis-DUkidt5Z.js";import{A as a}from"./Area-CReB7LWz.js";import{T as u}from"./Tooltip-Bs-9pSRS.js";import{R as k}from"./zIndexSlice-o_Jl1Ctz.js";import{L as v}from"./Legend-l2jK_1WK.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BOOiVFMR.js";import"./resolveDefaultProps-B0tSW02r.js";import"./get-cmkoey9f.js";import"./axisSelectors-Dw_Mz6Hu.js";import"./redux-toolkit.esm-DNbf2XK8.js";import"./index-CjpWKSVx.js";import"./index-D6wf5sSY.js";import"./polarAxisSelectors-D02YtfXO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJbSUCWJ.js";import"./index-Dbh-3tEP.js";import"./index-BNsGIccR.js";import"./renderedTicksSlice-CPkPmtwf.js";import"./index-oIggyM64.js";import"./fillDefinitions-DaFeBWfD.js";import"./CartesianChart-Bp-JkeVK.js";import"./chartDataContext-DQuQmbIQ.js";import"./CategoricalChart-CsCSFqJf.js";import"./CartesianAxis-C4l7UGlq.js";import"./Layer-A6O24vVi.js";import"./Text-DpYX2Y7U.js";import"./ZIndexLayer-GPN48Rn9.js";import"./Label-CG-lSyxE.js";import"./types-BFtAwCKs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-B05c-6Xy.js";import"./dataEntryStyles-htO4cNd7.js";import"./ActivePoints-EAka79GY.js";import"./Dot-8PDsIlUS.js";import"./activeStyles-CwMfwsK0.js";import"./useAnimationId-JZiSQk5y.js";import"./Symbols-CS6I9NHa.js";import"./symbol-BxcplN43.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DoVSHjTh.js";import"./ActiveShapeUtils-Cp55-W_J.js";import"./Curve-CpaufJAs.js";import"./step-CEd-fObd.js";import"./useZoomAwareAnimation-CjB_oD6F.js";import"./useEffectiveDataKey-DNdBFgb_.js";import"./getUniqPayload-C0VhogHh.js";import"./uniqBy-WKgWSWkz.js";import"./iteratee-D0peAXlB.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DGwZhJO7.js";import"./Rectangle-C1GTUc8n.js";import"./util-Dxo8gN5i.js";import"./Sector-EBMaBdoU.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
