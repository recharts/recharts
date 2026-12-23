import{r as A,R as t}from"./iframe-B_nll4Oq.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-qqdHvkE_.js";import{A as E}from"./AreaChart-DxY7EW49.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-B-bUthFt.js";import{X as g}from"./XAxis-BQs1kM8N.js";import{Y as h}from"./YAxis-6CRZKymF.js";import{A as a}from"./Area-BhX362tl.js";import{T as u}from"./Tooltip-D8aCn-e0.js";import{R as k}from"./zIndexSlice-D8szlU2Q.js";import{L as v}from"./Legend-DP4vTskV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-GfX8J1HA.js";import"./resolveDefaultProps-Dj40K6lZ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BMr9kRGu.js";import"./redux-toolkit.esm-juQZlVn5.js";import"./index-DqYjmyuI.js";import"./index-C9Hlw0l2.js";import"./polarAxisSelectors-CdjT7y4u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DEmHmeIX.js";import"./index-DRsBtIKv.js";import"./renderedTicksSlice-Cbt5JpjU.js";import"./index-Cj262hKb.js";import"./fillDefinitions-CQ68mGvj.js";import"./CartesianChart-BOfU25Ri.js";import"./chartDataContext-I6j3dPxk.js";import"./CategoricalChart-3TV28ua7.js";import"./CartesianAxis-CTD1HNya.js";import"./tags-1ets24TJ.js";import"./Layer-D8ksJXKW.js";import"./Text-Dq7UNNQE.js";import"./ZIndexLayer-B5MDS8QK.js";import"./Label-Dq1ARsxx.js";import"./types-CYRkbHnY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-BXk49ZRB.js";import"./dataEntryStyles-QQJKEWRD.js";import"./ActivePoints-BBl-20_x.js";import"./Dot-D_1YJqZz.js";import"./Symbols-D4eA6DeH.js";import"./symbol-X4yqBvyP.js";import"./path-BBMZd4YL.js";import"./activeStyles-CwTEgsdT.js";import"./useAnimationId-C3bOMqlO.js";import"./SetGraphicalItem-C8H8PW8R.js";import"./ActiveShapeUtils-QlhTl40R.js";import"./Curve-Dw3-yyaB.js";import"./step-CzOuqI6B.js";import"./useEffectiveDataKey-DOR49qlY.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-9Uk0zA0N.js";import"./Rectangle-WCc0WWWJ.js";import"./util-Dxo8gN5i.js";import"./Sector-EFq89GnN.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
