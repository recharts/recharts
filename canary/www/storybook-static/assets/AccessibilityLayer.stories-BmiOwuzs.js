import{r as A,R as t}from"./iframe-BwShuw20.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-DctdBaKI.js";import{A as E}from"./AreaChart-B1QcX3WK.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CKZSiMjn.js";import{X as g}from"./XAxis-zWnc6Vqf.js";import{Y as h}from"./YAxis-BvuAkcAv.js";import{A as a}from"./Area-DK7ABNwy.js";import{T as u}from"./Tooltip-Dsfn-zMa.js";import{R as k}from"./zIndexSlice-BIYFiB11.js";import{L as v}from"./Legend-BmiZpl8N.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-De91PBa7.js";import"./resolveDefaultProps-Cm6dCf_d.js";import"./get-CjriyByo.js";import"./axisSelectors-CTzdDjJP.js";import"./redux-toolkit.esm-CT1E7Gjm.js";import"./index-C3o_lukT.js";import"./index-BvRixKHy.js";import"./polarAxisSelectors-DmGthGiF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BF8-0AZn.js";import"./index-CKS_tTX8.js";import"./index-DIbCPd2d.js";import"./renderedTicksSlice-BAqwjAN7.js";import"./index-CTV7WVM-.js";import"./fillDefinitions-Dzzh0JlE.js";import"./CartesianChart-No_w-Dj3.js";import"./chartDataContext-CHzdxGy7.js";import"./CategoricalChart-D6aI9DHt.js";import"./CartesianAxis-DTIcoepO.js";import"./Layer-Fe7oNeRj.js";import"./Text-D1RjNneD.js";import"./ZIndexLayer-v3tQm00q.js";import"./Label-Cq6qNYYz.js";import"./types-Dap9mHlR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BJC_0rev.js";import"./dataEntryStyles-B-cDaBOv.js";import"./ActivePoints-Brr0LXnn.js";import"./Dot-zv4uP2VO.js";import"./activeStyles-Uo921qYA.js";import"./useAnimationId-B_KTNZ4P.js";import"./Symbols-BBhsO_aU.js";import"./symbol-XftDno71.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CWN0qG-m.js";import"./ActiveShapeUtils-LV-vO659.js";import"./Curve-DJoSeQx-.js";import"./step-BA-a8aX3.js";import"./useEffectiveDataKey-PrpSV3WP.js";import"./getUniqPayload-CWlwwxRP.js";import"./uniqBy-jy32M42H.js";import"./iteratee-D8lpTG2i.js";import"./isArguments-yB-y1yaH.js";import"./Cross-5Npxn7Pq.js";import"./Rectangle-CzFA25s5.js";import"./util-Dxo8gN5i.js";import"./Sector-5kf4DKmA.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,Dt as __namedExportsOrder,Yt as default};
