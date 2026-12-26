import{r as A,R as t}from"./iframe-D_xwhJzd.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-OBEogDZe.js";import{A as E}from"./AreaChart-DMIj-694.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-lHteCwsz.js";import{X as g}from"./XAxis-DJ2j8wc6.js";import{Y as h}from"./YAxis-BlylEHsc.js";import{A as a}from"./Area-DQNCdhsU.js";import{T as u}from"./Tooltip-Bekl1Uu3.js";import{R as k}from"./zIndexSlice-Ml2sXxYI.js";import{L as v}from"./Legend-C-kWNkxg.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Xb-iTo0V.js";import"./resolveDefaultProps-Cy1AR6N7.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DBQKGx0e.js";import"./redux-toolkit.esm-zjbI3I_d.js";import"./index-DF7njhfL.js";import"./index-ChbpWzcJ.js";import"./polarAxisSelectors-DLEEf3Ov.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJO0VnDb.js";import"./index-4guEvfL3.js";import"./renderedTicksSlice-A4YODRGJ.js";import"./index-D83UqydG.js";import"./fillDefinitions-CfL5MHbr.js";import"./CartesianChart-CLqxz7cY.js";import"./chartDataContext-2rYW_uzN.js";import"./CategoricalChart-CBiA3Cr0.js";import"./CartesianAxis-BTIV8mMa.js";import"./tags-1ets24TJ.js";import"./Layer-CqN2o7Ll.js";import"./Text-DhsVUAgr.js";import"./ZIndexLayer-Dtr-4hTx.js";import"./Label-BrUGeWUJ.js";import"./types-BLT8LD7A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-WEzBXRAe.js";import"./ActivePoints-CUvGEfw5.js";import"./Dot-D2hES-7K.js";import"./Symbols-B_8xAZov.js";import"./symbol-CCgNOUat.js";import"./path-BBMZd4YL.js";import"./activeStyles-CvmS7B6P.js";import"./useAnimationId-CgLdiVlg.js";import"./SetGraphicalItem-C3UNZxN3.js";import"./useIsDotOffScreen-CfOG-BJ4.js";import"./zoomAnimationRegistry-CtgwYyWb.js";import"./ActiveShapeUtils-CPkJ6ndH.js";import"./Curve-uWLH52dE.js";import"./step-B56NuEQy.js";import"./useEffectiveDataKey-Ducxumi9.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CksKmlLx.js";import"./Rectangle-DnWrhP4F.js";import"./util-Dxo8gN5i.js";import"./Sector-D_mAt2Ui.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
