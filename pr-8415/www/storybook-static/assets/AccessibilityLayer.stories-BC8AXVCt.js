import{r as A,R as t}from"./iframe-YES2Ckz3.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Dkol53tm.js";import{C as l}from"./ComposedChart-BhSd27yf.js";import{A as E}from"./AreaChart-CR8ZNb-l.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-h2aj7sf_.js";import{X as g}from"./XAxis-D5ToUURY.js";import{Y as h}from"./YAxis-Tl6FPEN-.js";import{A as a}from"./Area-BEYfWCv5.js";import{T as u}from"./Tooltip-BRJqYMLk.js";import{R as k}from"./zIndexSlice-C5d_cOtr.js";import{L as v}from"./Legend-B1OJMB0M.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-I1DhdpQj.js";import"./resolveDefaultProps-2GmAlAKa.js";import"./get-cmkoey9f.js";import"./axisSelectors-DUTGQ1iL.js";import"./redux-toolkit.esm-DQJpilqE.js";import"./index-0mbndSKq.js";import"./index-Bbc2dnkx.js";import"./polarAxisSelectors-Dg0UIG7h.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bv6kkPpe.js";import"./index-B1I4JYMt.js";import"./index-BgHyqKbf.js";import"./renderedTicksSlice-B6ecnPoX.js";import"./index-DHILt8A8.js";import"./fillDefinitions-C4EKro_k.js";import"./CartesianChart-clapyJz8.js";import"./chartDataContext-NkinOLo6.js";import"./CategoricalChart-BNX_4yzd.js";import"./CartesianAxis-CypXyGaK.js";import"./Layer-BF9H629b.js";import"./Text-s3P3s4ya.js";import"./ZIndexLayer-CsNWDCff.js";import"./Label-kUxlwAH4.js";import"./types-CuouPOH9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-D7i5BLUL.js";import"./dataEntryStyles-Brzb6BmP.js";import"./ActivePoints-Dmx0vxo7.js";import"./Dot-BwA6kO6q.js";import"./activeStyles-DAi2um31.js";import"./useAnimationId-3zORUpbE.js";import"./Symbols-DozNVu49.js";import"./symbol-Dtrbk_4t.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D5kETFZy.js";import"./ActiveShapeUtils-CoDkLHPZ.js";import"./Curve-B2J3Li1S.js";import"./step-lAqUi-fr.js";import"./useZoomAwareAnimation-zO9XGZHR.js";import"./useEffectiveDataKey-DF_6F6w4.js";import"./getUniqPayload-DNRmoPCl.js";import"./uniqBy-BKBx2lGT.js";import"./iteratee-DbNTRSMO.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DwzHTxOx.js";import"./Rectangle-B6G-BIdG.js";import"./util-Dxo8gN5i.js";import"./Sector-CDIriO2O.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
