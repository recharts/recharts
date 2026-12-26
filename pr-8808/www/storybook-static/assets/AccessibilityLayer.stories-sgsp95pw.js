import{r as A,R as t}from"./iframe-Dgn5DCJH.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-FE6ZpSHp.js";import{A as E}from"./AreaChart-Cs0FcjUp.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Cdw1jjGb.js";import{X as g}from"./XAxis-CfRLXq_w.js";import{Y as h}from"./YAxis-ZWcbrHis.js";import{A as a}from"./Area-C2gf9GZ3.js";import{T as u}from"./Tooltip-BjtAKiQH.js";import{R as k}from"./zIndexSlice-QqS8Z36Y.js";import{L as v}from"./Legend-C4yIWY8I.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CEkfW5RD.js";import"./resolveDefaultProps-BeXaPGxs.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B9bhl8ee.js";import"./redux-toolkit.esm-C7nXmpXI.js";import"./index-CqO9CyqD.js";import"./index-DTNA8n4w.js";import"./polarAxisSelectors-C7bpG1p9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CJ66e0tx.js";import"./index-Dac3IUzf.js";import"./renderedTicksSlice-IsYz7uTL.js";import"./index-Ce3lO8U-.js";import"./fillDefinitions-CHnWZbRz.js";import"./CartesianChart-B85Ek9nY.js";import"./chartDataContext-D2GTyuwe.js";import"./CategoricalChart-Cuyj_b8v.js";import"./CartesianAxis-BhlMQfNl.js";import"./tags-1ets24TJ.js";import"./Layer-CZaJJLMf.js";import"./Text-CMQp06--.js";import"./ZIndexLayer-ByUQiM3v.js";import"./Label-Cmtn2BVM.js";import"./types-BOPncRt_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CpiJPW2R.js";import"./ActivePoints-D37-7lx7.js";import"./Dot-DphKXAm8.js";import"./Symbols-BtHEm_In.js";import"./symbol-CYjg7WF2.js";import"./path-BBMZd4YL.js";import"./activeStyles-BybyUknK.js";import"./useAnimationId-B6YM9eS-.js";import"./SetGraphicalItem-BAic15dH.js";import"./useIsDotOffScreen-BjN8S2dC.js";import"./zoomAnimationRegistry-DB7n3xZ3.js";import"./ActiveShapeUtils-BXoyLVpv.js";import"./Curve-CCiI2tFT.js";import"./step-D3w8or4a.js";import"./useEffectiveDataKey-Cv0VucTn.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CzYRErCB.js";import"./Rectangle-eCEJdfFx.js";import"./util-Dxo8gN5i.js";import"./Sector-DixP5hRE.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
