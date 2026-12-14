import{r as A,R as t}from"./iframe-DffnPN3Y.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-cR0gi9jf.js";import{A as E}from"./AreaChart-9ym80bJW.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-2cWxrIOn.js";import{X as g}from"./XAxis-DgsY0-yi.js";import{Y as h}from"./YAxis-Chb7mDZK.js";import{A as a}from"./Area-C_MTjNeG.js";import{T as u}from"./Tooltip-BdpiisSO.js";import{R as k}from"./zIndexSlice-CTQkZ4x2.js";import{L as v}from"./Legend-BxOv1HFm.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CRmi6z0E.js";import"./resolveDefaultProps-DdfH7rS-.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DIwkjS3z.js";import"./redux-toolkit.esm-CZeOgQH8.js";import"./index-BCm3qEyW.js";import"./index-BiZDg734.js";import"./polarAxisSelectors-BzMdEak7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-EOlUdbTj.js";import"./index-DVyYvEbO.js";import"./renderedTicksSlice-62UAK5Aj.js";import"./index-B-X_Xmgq.js";import"./fillDefinitions-CwIxYpIg.js";import"./CartesianChart-C8SZSQlc.js";import"./chartDataContext-ByoFagNN.js";import"./CategoricalChart-D3gIGPw5.js";import"./CartesianAxis-BKY-RN-p.js";import"./tags-1ets24TJ.js";import"./Layer-BRoSoKk9.js";import"./Text-Bk10xAvL.js";import"./ZIndexLayer-Bzdo0YUk.js";import"./Label-BzxYTUUg.js";import"./types-DzOVUO01.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BBxGKqX_.js";import"./dataEntryStyles-BU0pUtjF.js";import"./ActivePoints-D7578Yo6.js";import"./Dot-CX9F2hrN.js";import"./activeStyles-COT7ew1Y.js";import"./useAnimationId-BxQV5ics.js";import"./Symbols-BiSPIcZw.js";import"./symbol-7kuHq0TL.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CC0g6F2E.js";import"./ActiveShapeUtils-B_mOi1mX.js";import"./Curve-CSo0a3cp.js";import"./step-ppff7pcR.js";import"./useEffectiveDataKey-DdZqu43M.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-MrjmSPq2.js";import"./Rectangle-BE4_5a4h.js";import"./util-Dxo8gN5i.js";import"./Sector-Z_Qf5P_X.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
