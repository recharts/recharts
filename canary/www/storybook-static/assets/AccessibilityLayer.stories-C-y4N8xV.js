import{r as A,R as t}from"./iframe-CkghGc69.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Di43BxrD.js";import{C as l}from"./ComposedChart-BpNB6-4z.js";import{A as E}from"./AreaChart-CpBMXm0a.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CqYEXEHQ.js";import{X as g}from"./XAxis-DVA0XqZA.js";import{Y as h}from"./YAxis-BkQwoS-x.js";import{A as a}from"./Area-D8KXicfD.js";import{T as u}from"./Tooltip-CcTGf75p.js";import{R as k}from"./zIndexSlice-CbuU-qtN.js";import{L as v}from"./Legend-ecUdu9S5.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B9meaEX6.js";import"./resolveDefaultProps-B9r4YQbX.js";import"./get-cmkoey9f.js";import"./axisSelectors-DWeWAfIG.js";import"./redux-toolkit.esm-C2TX7JrN.js";import"./index-BS5Xodv3.js";import"./index-chSOPKdE.js";import"./polarAxisSelectors-HJwF7b7F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-xkk5Lrdr.js";import"./index-D4e2OEcr.js";import"./index-BrFZa8Gt.js";import"./renderedTicksSlice-BbCnJOAS.js";import"./index-C35dWWnb.js";import"./fillDefinitions-By2o57H2.js";import"./CartesianChart-D3RMcRfW.js";import"./chartDataContext-BmVWOha9.js";import"./CategoricalChart-CceF3EL8.js";import"./CartesianAxis-DByG4XpA.js";import"./Layer-DMCYltUk.js";import"./Text-lNoWGpxU.js";import"./ZIndexLayer-BpVl2K-N.js";import"./Label-o4i-pj7T.js";import"./types-xBZN9QZD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-yuAz7sfe.js";import"./dataEntryStyles-BLluqAzB.js";import"./ActivePoints-BbNeVTrq.js";import"./Dot-CRgOP1As.js";import"./activeStyles-HdsBGSDH.js";import"./useAnimationId-Bt908mbB.js";import"./Symbols-CcQd6Cs7.js";import"./symbol-DshqbUzo.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BJoVdSIx.js";import"./ActiveShapeUtils-DPeph3oA.js";import"./Curve-BZKHeqyZ.js";import"./step-CSly14CZ.js";import"./useZoomAwareAnimation-DhioDyT1.js";import"./useEffectiveDataKey-D-5e-IPA.js";import"./getUniqPayload-DBbDQq5n.js";import"./uniqBy-C-7OTFZw.js";import"./iteratee-BsVDQrDs.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BsH_gsaN.js";import"./Rectangle-Ppl-hx6K.js";import"./util-Dxo8gN5i.js";import"./Sector-BXLVORfc.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
