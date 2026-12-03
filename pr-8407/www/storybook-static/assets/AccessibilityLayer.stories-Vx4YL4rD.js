import{r as A,R as t}from"./iframe-DWikqvmp.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Di43BxrD.js";import{C as l}from"./ComposedChart-B-CiJ02F.js";import{A as E}from"./AreaChart-D_8iS9aI.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-AnGGtsHX.js";import{X as g}from"./XAxis-A2qswzEs.js";import{Y as h}from"./YAxis-DtKWdtWg.js";import{A as a}from"./Area-CWS3-TJ2.js";import{T as u}from"./Tooltip-fK9EAZmA.js";import{R as k}from"./zIndexSlice-DTNGBHVI.js";import{L as v}from"./Legend-DQL8AOWB.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BuKqe1bu.js";import"./resolveDefaultProps-ClJ3kOxQ.js";import"./get-cmkoey9f.js";import"./axisSelectors-DZj-33KK.js";import"./redux-toolkit.esm-UewDMam7.js";import"./index-DpnpWnJi.js";import"./index-txE16xgG.js";import"./polarAxisSelectors-DAwbBHQ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CX9D6-2W.js";import"./index-CxzLPvWJ.js";import"./index-oJHWqKnp.js";import"./renderedTicksSlice-CRAjagEd.js";import"./index-Bnte_b5g.js";import"./fillDefinitions-CbDasDhG.js";import"./CartesianChart-vEbMLi9z.js";import"./chartDataContext-BxqmzaHj.js";import"./CategoricalChart-D8T47uEZ.js";import"./CartesianAxis-DUGVrRdo.js";import"./Layer-vd2ArqB9.js";import"./Text-DE2WDKWu.js";import"./ZIndexLayer-Dl8-v2M1.js";import"./Label-CUnUZJzX.js";import"./types-DIDYRyH8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BkPsH2to.js";import"./dataEntryStyles-YWzxg0X7.js";import"./ActivePoints-Bi7YhoLZ.js";import"./Dot-kSqdu4eh.js";import"./activeStyles-DrPRUpKO.js";import"./useAnimationId-DB5S-xQy.js";import"./Symbols-CUoyEaoD.js";import"./symbol-CaHCjlsF.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CwVOcWVL.js";import"./ActiveShapeUtils-vYkIrlZq.js";import"./Curve-EnMgUOBp.js";import"./step-0sUE2A1A.js";import"./useZoomAwareAnimation-zwK7HmdI.js";import"./useEffectiveDataKey-Bl8AueY1.js";import"./getUniqPayload-CqgERjH4.js";import"./uniqBy-Ba6O1dPx.js";import"./iteratee-ANRC2gm5.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DLWXttRI.js";import"./Rectangle-B476fiNh.js";import"./util-Dxo8gN5i.js";import"./Sector-DSAiVP5z.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
