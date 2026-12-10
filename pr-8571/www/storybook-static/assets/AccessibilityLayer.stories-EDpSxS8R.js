import{r as A,R as t}from"./iframe--UuyRERj.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-Do3uc3kR.js";import{A as E}from"./AreaChart-C_MJnITD.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-C4iOEUdK.js";import{X as g}from"./XAxis-DFbZo59S.js";import{Y as h}from"./YAxis-D9Z4KRKb.js";import{A as a}from"./Area-CgmneaXW.js";import{T as u}from"./Tooltip-BHVuiQi3.js";import{R as k}from"./zIndexSlice-B5n7GjQ-.js";import{L as v}from"./Legend-DH9gfrjf.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D5rdYYeG.js";import"./resolveDefaultProps-CbucHmTZ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CtRXKw0L.js";import"./redux-toolkit.esm-BOZ4Wwfx.js";import"./index-BHU3mp2Z.js";import"./index-D5U73YV_.js";import"./polarAxisSelectors-CvKBFLic.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CnA5D13D.js";import"./index-C6sD-Z8z.js";import"./renderedTicksSlice-CoQvOnOx.js";import"./index-Bh-D7Ol0.js";import"./fillDefinitions-66E_OzaM.js";import"./CartesianChart-DZcyOivp.js";import"./chartDataContext-B73dBLeh.js";import"./CategoricalChart-D0rty2h-.js";import"./CartesianAxis-Bkzglt8X.js";import"./tags-1ets24TJ.js";import"./Layer-BZn3XUZm.js";import"./Text-CIQ7w_ge.js";import"./ZIndexLayer-D3kvkm1s.js";import"./Label-D0d-GNkI.js";import"./types-B9590-h_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CDoTOIkr.js";import"./dataEntryStyles-DC99ItmK.js";import"./ActivePoints-D80NdqEr.js";import"./Dot-uqYrhB04.js";import"./activeStyles-DbNOpgUx.js";import"./useAnimationId-DXNvmcM1.js";import"./Symbols-DurbBfCE.js";import"./symbol-VdMZWKfM.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BLJpGRph.js";import"./ActiveShapeUtils-C72gh34d.js";import"./Curve-CEROmeTv.js";import"./step-Bit9X0qo.js";import"./useEffectiveDataKey-BiW6GRzU.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cd15GkXg.js";import"./Rectangle-DgcV1lp0.js";import"./util-Dxo8gN5i.js";import"./Sector-BjHNf2L4.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
