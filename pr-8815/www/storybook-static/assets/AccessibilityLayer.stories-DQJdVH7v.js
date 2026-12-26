import{r as A,R as t}from"./iframe-yAMwKFAL.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DQHHJrNA.js";import{A as E}from"./AreaChart-CZFBvnx0.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DB6oYu1A.js";import{X as g}from"./XAxis-C7fIxb3S.js";import{Y as h}from"./YAxis-BySvucSa.js";import{A as a}from"./Area-0VEyuBoc.js";import{T as u}from"./Tooltip-Bv7jedXo.js";import{R as k}from"./zIndexSlice-0O1khizf.js";import{L as v}from"./Legend-QG0BMDNR.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BqBODq4w.js";import"./resolveDefaultProps-BsQDtgdr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B-ucrrh5.js";import"./redux-toolkit.esm-S-JQ95vU.js";import"./index-DbK1kh0x.js";import"./index-2o_a8RvH.js";import"./polarAxisSelectors-sTuksrXG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Caj-8mkI.js";import"./index-4cNXvez4.js";import"./renderedTicksSlice-6prZkBPI.js";import"./index-BQwGApNX.js";import"./fillDefinitions-BdeChNG4.js";import"./CartesianChart-BOonDnhg.js";import"./chartDataContext-CNF4Rmtv.js";import"./CategoricalChart-C5LYTVub.js";import"./CartesianAxis-Dwv4Knue.js";import"./tags-1ets24TJ.js";import"./Layer-DlB3ubue.js";import"./Text-JqCGxyFX.js";import"./ZIndexLayer-Cw5UDhAM.js";import"./Label-Dvm2sYkh.js";import"./types-D2ICZOA2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-C9gy5_-S.js";import"./ActivePoints-DPErRhL3.js";import"./Dot-FbUbr8hw.js";import"./Symbols-D_4P5wSJ.js";import"./symbol-B88LoLOR.js";import"./path-BBMZd4YL.js";import"./activeStyles-BK2toEUx.js";import"./useAnimationId-DkqtBH4C.js";import"./SetGraphicalItem-DDTA3TVP.js";import"./useIsDotOffScreen-DY5iDyDE.js";import"./zoomAnimationRegistry-v0bt0Zqb.js";import"./ActiveShapeUtils-Bk5ckile.js";import"./Curve-BqPByBma.js";import"./step-BvkVbMTb.js";import"./useEffectiveDataKey-DiJU7Xc-.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CAuByTZl.js";import"./Rectangle-CiljG891.js";import"./util-Dxo8gN5i.js";import"./Sector-BifrNBUd.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
