import{r as A,R as t}from"./iframe-C6c2jB4L.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-kzv1I1ni.js";import{C as l}from"./ComposedChart-B6sj2API.js";import{A as E}from"./AreaChart-DIU4J5uw.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BgFa9rG_.js";import{X as g}from"./XAxis-BV5skYy-.js";import{Y as h}from"./YAxis-U_qp_yDM.js";import{A as a}from"./Area-CwZochL8.js";import{T as u}from"./Tooltip-DIfnJUoF.js";import{R as k}from"./zIndexSlice-Drbx3gdw.js";import{L as v}from"./Legend-DuPRih2G.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dm2VbmvO.js";import"./resolveDefaultProps-DCJT5tWV.js";import"./get-DleaNqK5.js";import"./axisSelectors-CLHnrIg0.js";import"./redux-toolkit.esm-B3JShQKA.js";import"./index-BuVqOJyZ.js";import"./index-BtI3Y_pd.js";import"./polarAxisSelectors-Cvkhr-wI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C5bCkZjo.js";import"./index-B_K7h5Kd.js";import"./renderedTicksSlice-CnqHBqft.js";import"./index-C_JL4zJl.js";import"./fillDefinitions-BxT4sisq.js";import"./CartesianChart-DiZB4bf9.js";import"./chartDataContext-BmiG-PGw.js";import"./CategoricalChart-ksm0bf4F.js";import"./CartesianAxis-DBHkuRjx.js";import"./Layer-CvvpFbTz.js";import"./Text-BLN3vRfk.js";import"./ZIndexLayer-Bnuxg1fH.js";import"./Label-DOo6hl5R.js";import"./types-CHsuTjVX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-C5TaQXZi.js";import"./dataEntryStyles-DdYHwsXU.js";import"./ActivePoints-Db8dxwWk.js";import"./Dot-DWs2hkRh.js";import"./activeStyles-BaZfMbLL.js";import"./useAnimationId-De3l1H8l.js";import"./Symbols-d4YsiNiM.js";import"./symbol-BxX0emZa.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CC1HnwJq.js";import"./ActiveShapeUtils-ZUFfzXWw.js";import"./Curve-DxVaUYo0.js";import"./step-wcU5vJvd.js";import"./useZoomAwareAnimation-QrclTCEk.js";import"./useEffectiveDataKey-L4bOWji7.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-69oujqBf.js";import"./Rectangle-Br_LKn-m.js";import"./util-Dxo8gN5i.js";import"./Sector-CpE-eb4E.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
