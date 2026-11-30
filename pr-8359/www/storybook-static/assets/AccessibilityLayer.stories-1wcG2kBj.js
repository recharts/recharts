import{r as A,R as t}from"./iframe-BQp9AnkL.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-CXmf4V0T.js";import{A as E}from"./AreaChart-Dn2rtp2M.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-0sWB_SEj.js";import{X as g}from"./XAxis-BH-adoyq.js";import{Y as h}from"./YAxis-BntSr9kw.js";import{A as a}from"./Area-BaLnyKJu.js";import{T as u}from"./Tooltip-C_i2GXWz.js";import{R as k}from"./zIndexSlice-D9wrM57n.js";import{L as v}from"./Legend-DJDmQU-s.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-1jly2IcK.js";import"./resolveDefaultProps-fP7-2mji.js";import"./get-CjriyByo.js";import"./axisSelectors-1gXggY_X.js";import"./redux-toolkit.esm-Cn35XGNh.js";import"./index-ubZTHwgm.js";import"./index-bFkhS2nS.js";import"./polarAxisSelectors-T84K88Va.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ydjON069.js";import"./index-ZFQ6GX62.js";import"./index-C6Q9mS4C.js";import"./renderedTicksSlice-HTJnYnNE.js";import"./index-BiKaegDd.js";import"./fillDefinitions-I5u7OrRY.js";import"./CartesianChart-0nrbAMn1.js";import"./chartDataContext-u1zejJMd.js";import"./CategoricalChart-BLmneoUF.js";import"./CartesianAxis-ngxTJY09.js";import"./Layer-B_KOLTQx.js";import"./Text-CAKUvfmy.js";import"./ZIndexLayer-jhG-fbGs.js";import"./Label-oOM1mTcp.js";import"./types-HXvmeqY9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-Bjxq3hxO.js";import"./dataEntryStyles-nxBiU6Af.js";import"./ActivePoints-yAday5S7.js";import"./Dot-C_Cpc8Y-.js";import"./activeStyles-BaH7o0-P.js";import"./useAnimationId-CJe5RVzJ.js";import"./Symbols-2CTdILp9.js";import"./symbol-Dh55Irfr.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DR6MrOz4.js";import"./ActiveShapeUtils-Dfv9rwr2.js";import"./Curve-7NGs_5Ch.js";import"./step-DAGsje_C.js";import"./useZoomAwareAnimation-CafkW3ix.js";import"./useEffectiveDataKey-qqgjgFc2.js";import"./getUniqPayload-BUJvwAcY.js";import"./uniqBy-49nP1pe0.js";import"./iteratee-CjmEdIh3.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Do-dEvhe.js";import"./Rectangle-VEb7PpYV.js";import"./util-Dxo8gN5i.js";import"./Sector-DTKYmg9Y.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,Ft as __namedExportsOrder,Dt as default};
