import{r as A,R as t}from"./iframe-BaA2FupK.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-4_kDdSiP.js";import{A as E}from"./AreaChart-Bjqwi3B5.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-B1hNuoQB.js";import{X as g}from"./XAxis-DAFSsu6t.js";import{Y as h}from"./YAxis-DueCeiO_.js";import{A as a}from"./Area-DdwC-RP4.js";import{T as u}from"./Tooltip-B5fe3FKY.js";import{R as k}from"./zIndexSlice-DFW9wZdN.js";import{L as v}from"./Legend-CWZyqXit.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CBOmlCj0.js";import"./resolveDefaultProps-Br9SzO8s.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CpsmAs32.js";import"./redux-toolkit.esm-vk41_pqK.js";import"./index-C5m5WUYy.js";import"./index-wEVPaW7w.js";import"./polarAxisSelectors-Bzrw5b0j.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DScyeDu9.js";import"./index-uBS_Q0kk.js";import"./renderedTicksSlice-BknCt-Ax.js";import"./index-Dkddm-QP.js";import"./fillDefinitions-C5NqRV6j.js";import"./CartesianChart-D0QrgsVw.js";import"./chartDataContext-CzgUVSkE.js";import"./CategoricalChart-DIA5g-2r.js";import"./CartesianAxis-B3VJkySj.js";import"./tags-1ets24TJ.js";import"./Layer-DsDnaKyG.js";import"./Text-CXgQZN2q.js";import"./ZIndexLayer-ZK5mLpvj.js";import"./Label-BrXTZ7Qb.js";import"./types-gQkfoTHd.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-OpBIzzP8.js";import"./dataEntryStyles-CZW_NQy8.js";import"./ActivePoints-Cgc-frtj.js";import"./Dot-38d8GUbM.js";import"./Symbols-C0QzHDmk.js";import"./symbol-DFAU0D8w.js";import"./path-BBMZd4YL.js";import"./activeStyles-DEWqSi5Y.js";import"./useAnimationId-yw1u17DC.js";import"./SetGraphicalItem-CzyDFyev.js";import"./ActiveShapeUtils-CN8ZQRCi.js";import"./Curve-BsMtwODb.js";import"./step-P4z05qCj.js";import"./useEffectiveDataKey-CCJgg9tu.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CCEI1jwZ.js";import"./Rectangle-UPPYvlhp.js";import"./util-Dxo8gN5i.js";import"./Sector-CN9lES_N.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
