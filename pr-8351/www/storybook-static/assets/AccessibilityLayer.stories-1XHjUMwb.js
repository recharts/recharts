import{r as A,R as t}from"./iframe-CoitemY9.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-B-8PPNaI.js";import{A as E}from"./AreaChart-AiaCu2v8.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-B4aVulb-.js";import{X as g}from"./XAxis-C9zQaaGH.js";import{Y as h}from"./YAxis-s-mqlIr3.js";import{A as a}from"./Area-CL1AebvL.js";import{T as u}from"./Tooltip-COdcKRB8.js";import{R as k}from"./zIndexSlice-tSDLafkP.js";import{L as v}from"./Legend-DrGCwxkg.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CUMuZT67.js";import"./resolveDefaultProps-DIfTy_0H.js";import"./get-CjriyByo.js";import"./axisSelectors-DvGeTgsS.js";import"./redux-toolkit.esm-DZjEBF5g.js";import"./index-D9vgxtqy.js";import"./index-BoizFSs8.js";import"./polarAxisSelectors-DgTVb8H8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DY8MEJ3W.js";import"./index-Cch4gJP6.js";import"./index-BW-0-kFC.js";import"./renderedTicksSlice-oXncjmTa.js";import"./index-CGidpMI0.js";import"./fillDefinitions-BAxmERRy.js";import"./CartesianChart-BAYM4uAm.js";import"./chartDataContext-B1wB3rCZ.js";import"./CategoricalChart-CKmtT13F.js";import"./CartesianAxis-BjDoh6Nd.js";import"./Layer-C7w6qAUm.js";import"./Text-gTFPdgLI.js";import"./ZIndexLayer-CpQbGgp4.js";import"./Label-CJbnRIeC.js";import"./types-DtNF1SDq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-CbB1sU8t.js";import"./dataEntryStyles-Dl6sLzUC.js";import"./ActivePoints-Dh_OTYdF.js";import"./Dot-B98tfRt3.js";import"./activeStyles-Bw-q77XM.js";import"./useAnimationId-Dv-mOEbt.js";import"./Symbols-CS5ddPem.js";import"./symbol-BF1UWUpm.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-B3EieuKO.js";import"./ActiveShapeUtils-Da7ss05M.js";import"./Curve-Dq1Zs_0U.js";import"./step-CckGKeb7.js";import"./useEffectiveDataKey-Cz7i30oV.js";import"./getUniqPayload-5zI6vlfc.js";import"./uniqBy-B34E6Zfq.js";import"./iteratee-BV9XKhEl.js";import"./isArguments-yB-y1yaH.js";import"./Cross-C8_uhgu9.js";import"./Rectangle-CTzMalmu.js";import"./util-Dxo8gN5i.js";import"./Sector-CUGVnv6o.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
