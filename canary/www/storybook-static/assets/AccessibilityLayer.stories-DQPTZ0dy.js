import{r as A,R as t}from"./iframe-CLjaqnAT.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-Ctl9Wm53.js";import{A as E}from"./AreaChart-GSmR-OTe.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-ByhoJkNC.js";import{X as g}from"./XAxis-fQnBjS6F.js";import{Y as h}from"./YAxis-B6ffazkQ.js";import{A as a}from"./Area-BZ4MAXiR.js";import{T as u}from"./Tooltip-BKJHM1RC.js";import{R as k}from"./zIndexSlice-Dra26Hz0.js";import{L as v}from"./Legend-KDpizNMT.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DbAl2Zkb.js";import"./resolveDefaultProps-Lvi5Iykm.js";import"./get-CjriyByo.js";import"./axisSelectors-CbA1e5AV.js";import"./redux-toolkit.esm-BYptY1BX.js";import"./index-DSqBgRR7.js";import"./index-BzMIk4bo.js";import"./polarAxisSelectors-9gmyP701.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B4bULup_.js";import"./index-DwXnB6pk.js";import"./index-Biy1PN88.js";import"./renderedTicksSlice-DmRXyKXb.js";import"./index-ZIgDt0Id.js";import"./fillDefinitions-B25O32J1.js";import"./CartesianChart-4zN_UbFc.js";import"./chartDataContext-wCGiV28k.js";import"./CategoricalChart-Cer-QsSV.js";import"./CartesianAxis-tyJfwNtV.js";import"./Layer-B7FeTkw6.js";import"./Text-Dur9aTzz.js";import"./ZIndexLayer-CeWgx6zC.js";import"./Label-BuiUWea9.js";import"./types-qiEr4_MB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-BuLtKiA0.js";import"./dataEntryStyles-CkzJm758.js";import"./ActivePoints-DjXDHGG0.js";import"./Dot-CR6xtcnf.js";import"./activeStyles-Cae7fMkT.js";import"./useAnimationId-ZyhEvp6G.js";import"./Symbols-XJvHSiku.js";import"./symbol-BUKB-QhU.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-98S_hhj_.js";import"./ActiveShapeUtils-CVq8VLLv.js";import"./Curve-BhXiVv0R.js";import"./step-DTSnA1fx.js";import"./useEffectiveDataKey-DItjP70_.js";import"./getUniqPayload-B2-1BPv-.js";import"./uniqBy-vpKdZ28D.js";import"./iteratee-BPZWAqXo.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CLWJiHQk.js";import"./Rectangle-Dh-oNGwI.js";import"./util-Dxo8gN5i.js";import"./Sector-ThLsilLg.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
