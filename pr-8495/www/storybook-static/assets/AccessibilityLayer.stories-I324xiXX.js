import{r as A,R as t}from"./iframe-DfLrRbC6.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-DCwuKg3f.js";import{A as E}from"./AreaChart-B85FRcp1.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DCM2vYeR.js";import{X as g}from"./XAxis-BQWzMOrM.js";import{Y as h}from"./YAxis-QfagbZl4.js";import{A as a}from"./Area-CQNx-qwp.js";import{T as u}from"./Tooltip-DPECnqv0.js";import{R as k}from"./zIndexSlice-DfzaucB6.js";import{L as v}from"./Legend-nBbQke9K.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-XJXasRbC.js";import"./resolveDefaultProps-C28Dij1e.js";import"./get-cmkoey9f.js";import"./axisSelectors-BWiGedLH.js";import"./redux-toolkit.esm-CPEnOpkr.js";import"./index-BaBFqHdY.js";import"./index-BiofaY3y.js";import"./polarAxisSelectors-CFeSFUUM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BsGZqnRm.js";import"./index-B1nzFQ7s.js";import"./index-0Bc8dhXK.js";import"./renderedTicksSlice-CGGJjLUj.js";import"./index-B02fm4KZ.js";import"./fillDefinitions-CSdVM3up.js";import"./CartesianChart-DK-tcUlS.js";import"./chartDataContext-yLVUs2bk.js";import"./CategoricalChart-DVUOXdIR.js";import"./CartesianAxis-BAZT6z2n.js";import"./Layer-CF3Gn38g.js";import"./Text-BX7Aii3G.js";import"./ZIndexLayer-BwilxKxZ.js";import"./Label-Bpk2s3id.js";import"./types-DqbLoKLG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-9bhvLjQp.js";import"./dataEntryStyles-BFeqIjQc.js";import"./ActivePoints-TTVZuTbR.js";import"./Dot-CmgMFv9-.js";import"./activeStyles-BVvUOYuU.js";import"./useAnimationId-B2oCr5Qy.js";import"./Symbols-BkfLL8Fj.js";import"./symbol-DinY8aEz.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Bbh3b_3I.js";import"./ActiveShapeUtils-DaU8--Ze.js";import"./Curve-CL6wIYOU.js";import"./step-C2F3ur13.js";import"./useZoomAwareAnimation-CNxSXd8z.js";import"./useEffectiveDataKey-DYs2_4b0.js";import"./getUniqPayload-CckZmknc.js";import"./uniqBy-G6Nlzo7j.js";import"./iteratee-Bgf9h9uz.js";import"./isArguments-D_mRQkS-.js";import"./Cross-KPXCW_85.js";import"./Rectangle-aRGgLDXT.js";import"./util-Dxo8gN5i.js";import"./Sector-D4mUNyxh.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
