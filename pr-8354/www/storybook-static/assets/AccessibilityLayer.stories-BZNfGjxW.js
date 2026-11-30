import{r as A,R as t}from"./iframe-DoROXIXx.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-Bq7kMOS5.js";import{A as E}from"./AreaChart-BvVlVFcT.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BH08lrrr.js";import{X as g}from"./XAxis-CdVdpEdL.js";import{Y as h}from"./YAxis-q-kZjCBf.js";import{A as a}from"./Area-C9ASjhdA.js";import{T as u}from"./Tooltip--JWwNwyo.js";import{R as k}from"./zIndexSlice-BP_gxJOx.js";import{L as v}from"./Legend-B9JBRF2W.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BwwzyfEx.js";import"./resolveDefaultProps-DGcba4qr.js";import"./get-CjriyByo.js";import"./axisSelectors-DkbeLPdZ.js";import"./redux-toolkit.esm-DHNvJERx.js";import"./index-BTNO8gk8.js";import"./index-Bu4WBGRu.js";import"./polarAxisSelectors-C4FUVKK1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DKJpozv3.js";import"./index-VIt6nInu.js";import"./index-Ce121vtb.js";import"./renderedTicksSlice-BKcA_P6p.js";import"./index-CSfjm2De.js";import"./fillDefinitions-CrVPA36G.js";import"./CartesianChart-UAgkO2vp.js";import"./chartDataContext-BW8Oc8wP.js";import"./CategoricalChart-CgT39luD.js";import"./CartesianAxis-CnYRF-J6.js";import"./Layer-BVyU9cb_.js";import"./Text-BIpRCIm5.js";import"./ZIndexLayer-DgTk67hs.js";import"./Label-CldlRwo7.js";import"./types-CDhf5U7l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-3xDmy8Wt.js";import"./dataEntryStyles-9w3HkX6f.js";import"./ActivePoints-JTT_Za08.js";import"./Dot-DsSTHLGr.js";import"./activeStyles-CaTZrFFz.js";import"./useAnimationId-Bp_z6wRU.js";import"./Symbols-dUUZnnJk.js";import"./symbol-I064bRNq.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-tyRUubND.js";import"./ActiveShapeUtils-CyGQ2dGK.js";import"./Curve-BmPPgmZp.js";import"./step-C8eXdG5O.js";import"./useEffectiveDataKey-DkDMWThU.js";import"./getUniqPayload-Dxdex00k.js";import"./uniqBy-BxGvyvC9.js";import"./iteratee-CYQSpZTN.js";import"./isArguments-yB-y1yaH.js";import"./Cross-C41xvhD6.js";import"./Rectangle-Dtx1fVcW.js";import"./util-Dxo8gN5i.js";import"./Sector-BfpoMdBw.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
