import{r as A,R as t}from"./iframe-ClfZGAGh.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-C1nAIbT1.js";import{A as E}from"./AreaChart-SMNPKwmW.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DeR_jF7q.js";import{X as g}from"./XAxis-DCjGjlyK.js";import{Y as h}from"./YAxis-ia1be_9Y.js";import{A as a}from"./Area-BYlNL5d5.js";import{T as u}from"./Tooltip-CGrQekoz.js";import{R as k}from"./zIndexSlice-DzENNL4S.js";import{L as v}from"./Legend-DfDOOqJ8.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BPh3g9zC.js";import"./resolveDefaultProps-DZoHM_QC.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D6JpzjkB.js";import"./redux-toolkit.esm-BylWotDw.js";import"./index--vDfkxhL.js";import"./index-BaLTIQJe.js";import"./polarAxisSelectors-DL9zz0kC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BsiJjJfG.js";import"./index-BSFR9wmR.js";import"./renderedTicksSlice-BLhop1xE.js";import"./index-Bm7DGHMG.js";import"./fillDefinitions-BVFAy2S9.js";import"./CartesianChart-CMrkHmmG.js";import"./chartDataContext-DbOyPIln.js";import"./CategoricalChart-D1bJuJK8.js";import"./CartesianAxis-DLsZwyxR.js";import"./tags-1ets24TJ.js";import"./Layer-D3LppnWB.js";import"./Text-QHAWJGml.js";import"./ZIndexLayer-B08esXM-.js";import"./Label-D_6lcXmE.js";import"./types-BFL--gMN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-DtcP7uwa.js";import"./dataEntryStyles-VkQ1aJIR.js";import"./ActivePoints-C1jTqLsA.js";import"./Dot-De6zQyGd.js";import"./Symbols-CdMWOvUM.js";import"./symbol-DczwyY8m.js";import"./path-BBMZd4YL.js";import"./activeStyles-WEVo2V_H.js";import"./useAnimationId-4aAS0O00.js";import"./SetGraphicalItem-DoDjfM1g.js";import"./ActiveShapeUtils-BSWFCS3p.js";import"./Curve-DBJGg72b.js";import"./step-GPbOK6PF.js";import"./useEffectiveDataKey-C0CJACFE.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BN_i3ftz.js";import"./Rectangle-DpdmFUo9.js";import"./util-Dxo8gN5i.js";import"./Sector-B0Wdmr9A.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
