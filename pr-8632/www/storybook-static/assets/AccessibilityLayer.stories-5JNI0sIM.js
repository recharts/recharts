import{r as A,R as t}from"./iframe-CZyZ8wS_.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DYc9H6j0.js";import{A as E}from"./AreaChart-B-LFqTPa.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-C4cQjquW.js";import{X as g}from"./XAxis-D884mzYD.js";import{Y as h}from"./YAxis-dzogw_Yg.js";import{A as a}from"./Area-3RioLKXW.js";import{T as u}from"./Tooltip-OoHJXf5x.js";import{R as k}from"./zIndexSlice-BZ7ZFN1r.js";import{L as v}from"./Legend-6lHTue2u.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bn9QTvVu.js";import"./resolveDefaultProps-BB8o3ad9.js";import"./get-DkFe6FfX.js";import"./axisSelectors-cf5IMLqy.js";import"./redux-toolkit.esm-CnmxjWJn.js";import"./index-CQlVf-sf.js";import"./index-DFKakMJO.js";import"./polarAxisSelectors-_zBnptol.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BUeMGgY9.js";import"./index-CZz26Es_.js";import"./renderedTicksSlice-Bm6dR8G8.js";import"./index-BDv1Z9K1.js";import"./fillDefinitions-C5it9Ow4.js";import"./CartesianChart-CAKMIq4G.js";import"./chartDataContext-DkSBIlVR.js";import"./CategoricalChart-BeppuVs7.js";import"./CartesianAxis-CU0a9-k6.js";import"./tags-1ets24TJ.js";import"./Layer-D-7INz5M.js";import"./Text-ni5_IXoL.js";import"./ZIndexLayer-6qNU_XYv.js";import"./Label-BaVxptQl.js";import"./types-BpRVUJRP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-BJ34X366.js";import"./dataEntryStyles--j-KaJBe.js";import"./ActivePoints-B2MP3p5G.js";import"./Dot-B4kU4ulT.js";import"./activeStyles-6VfbEI8m.js";import"./useAnimationId-Wv5vnsnN.js";import"./Symbols-BEv7ZCyd.js";import"./symbol-DKe7SfrY.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-yRtGXzr3.js";import"./ActiveShapeUtils-CjEskD6h.js";import"./Curve-CgUnufh0.js";import"./step-D7m-HQWA.js";import"./useEffectiveDataKey-C3w0DE_Q.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BY3iHZ3P.js";import"./Rectangle-BhLcpfkQ.js";import"./util-Dxo8gN5i.js";import"./Sector-C_TZE93f.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
