import{r as A,R as t}from"./iframe-CmdtfSxF.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-CUhOkXfk.js";import{A as E}from"./AreaChart-YznyrVWe.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-D-pXByhs.js";import{X as g}from"./XAxis-CrexkxJF.js";import{Y as h}from"./YAxis-CDmAXNsM.js";import{A as a}from"./Area-MCa-Utv7.js";import{T as u}from"./Tooltip-CPD08PUJ.js";import{R as k}from"./zIndexSlice-B7nHmp7F.js";import{L as v}from"./Legend-DdwfPhi5.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-uIybAb9_.js";import"./resolveDefaultProps-CbVLJ7KW.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BGnrHXj8.js";import"./redux-toolkit.esm-BMxSG3Ts.js";import"./index-BTuufi2k.js";import"./index-CjZI12ez.js";import"./polarAxisSelectors-BizYIE1U.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-QAii66GR.js";import"./index-yLyu8Mwj.js";import"./renderedTicksSlice-et7gj3Ru.js";import"./index-iXW-eopO.js";import"./fillDefinitions-DLm6Myd-.js";import"./CartesianChart-BkCZBlbt.js";import"./chartDataContext-BB7Y6Hc5.js";import"./CategoricalChart-BGgzeeeF.js";import"./CartesianAxis-D1ffiz9_.js";import"./tags-1ets24TJ.js";import"./Layer-hm_j8yyZ.js";import"./Text-BSHjffKa.js";import"./ZIndexLayer-D3G_kSRO.js";import"./Label-C46cvg88.js";import"./types-DcX7e7d_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-DvenGfEQ.js";import"./dataEntryStyles-BNB4xCN7.js";import"./ActivePoints-CFs7WLyc.js";import"./Dot-AT3lv_mL.js";import"./Symbols-D_6myWQq.js";import"./symbol-DeNbmQ_x.js";import"./path-BBMZd4YL.js";import"./activeStyles-BBG0u_JV.js";import"./useAnimationId-BIcXngWo.js";import"./SetGraphicalItem-Mvv1sWG6.js";import"./ActiveShapeUtils-BJAdjzYj.js";import"./Curve-I5BLWehe.js";import"./step-DRAzM98N.js";import"./useEffectiveDataKey-BjnRQnnF.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-s1Hai029.js";import"./Rectangle-DiyyIKK7.js";import"./util-Dxo8gN5i.js";import"./Sector-9vHEoGD4.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
