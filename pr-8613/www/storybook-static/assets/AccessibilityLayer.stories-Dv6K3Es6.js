import{r as A,R as t}from"./iframe-DZpUwiiX.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-BlUxbuo8.js";import{A as E}from"./AreaChart-COxLC_uM.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DSAzC_Rn.js";import{X as g}from"./XAxis-C6oEuGzD.js";import{Y as h}from"./YAxis-Bv-cLVIx.js";import{A as a}from"./Area-BdkvNfLG.js";import{T as u}from"./Tooltip-CWPpQurq.js";import{R as k}from"./zIndexSlice-D1G5U0YB.js";import{L as v}from"./Legend-DYFJeFtX.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-x8LUKMX3.js";import"./resolveDefaultProps-DaQvfI7T.js";import"./get-DkFe6FfX.js";import"./axisSelectors-yo20hM47.js";import"./redux-toolkit.esm-Bz0_Uik0.js";import"./index-Dr59-aMA.js";import"./index-eXjGUTLU.js";import"./polarAxisSelectors-BJ6iZzvp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bo3RxlIq.js";import"./index-CTV91YrD.js";import"./renderedTicksSlice-6ZGSAN2A.js";import"./index-DBXLh1jY.js";import"./fillDefinitions-RoO6JduD.js";import"./CartesianChart-DImwJWCK.js";import"./chartDataContext-CkX02b1m.js";import"./CategoricalChart-CC7E9wEI.js";import"./CartesianAxis-Bpbkunph.js";import"./tags-1ets24TJ.js";import"./Layer-Bgie4YUn.js";import"./Text-B5LsehR4.js";import"./ZIndexLayer-DQzrqEWj.js";import"./Label-AYUpel7D.js";import"./types-C7qjYxtV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-Cu2rRZYu.js";import"./dataEntryStyles-B3H5AzkQ.js";import"./ActivePoints-DRMFw6iN.js";import"./Dot-B-zY8Ppb.js";import"./Symbols-NZZXHEhX.js";import"./symbol-BgDJD8pa.js";import"./path-BBMZd4YL.js";import"./activeStyles-qRNo8i_L.js";import"./useAnimationId-B0JER8pU.js";import"./SetGraphicalItem-neWahidy.js";import"./ActiveShapeUtils-DHKXIA4d.js";import"./Curve-BuwJYf5b.js";import"./step-B0aUtA-5.js";import"./useEffectiveDataKey-BJ09KQLU.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-98Qtm5j_.js";import"./Rectangle-CwjmP43s.js";import"./util-Dxo8gN5i.js";import"./Sector-ButGA87v.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
