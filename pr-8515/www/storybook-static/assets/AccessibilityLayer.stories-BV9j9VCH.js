import{r as A,R as t}from"./iframe-BlHu0135.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-CQwy0_uY.js";import{A as E}from"./AreaChart-BcvFc3oB.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CXNPXXK4.js";import{X as g}from"./XAxis-CtgRa_N1.js";import{Y as h}from"./YAxis-BIr4mGJg.js";import{A as a}from"./Area-CB5omqeZ.js";import{T as u}from"./Tooltip-BWlFUVtp.js";import{R as k}from"./zIndexSlice-Ba7c4Jns.js";import{L as v}from"./Legend-CDeXfn3c.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DGBuxDy9.js";import"./resolveDefaultProps-BcSnRbuN.js";import"./get-cmkoey9f.js";import"./axisSelectors-BiwRCxwi.js";import"./redux-toolkit.esm-Cd4WipSG.js";import"./index-B_EQXDUV.js";import"./index-D2_ZpcBo.js";import"./polarAxisSelectors-DLbI0tRJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BwuF3ZRU.js";import"./index-xsBDTeCC.js";import"./index-CvqWRl12.js";import"./renderedTicksSlice-3HoBmwSM.js";import"./index-CpLZTgc0.js";import"./fillDefinitions-WuD73wxd.js";import"./CartesianChart-QrXcP8to.js";import"./chartDataContext-BYvMVvdd.js";import"./CategoricalChart-Cj92lbCL.js";import"./CartesianAxis-0lBN6yqE.js";import"./Layer-DWT2iXSu.js";import"./Text-Bn1JWf1L.js";import"./ZIndexLayer-BlmC74IV.js";import"./Label-CsKC_4BR.js";import"./types-CyQvDS7-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-uJ0dg6xN.js";import"./dataEntryStyles-C6m59olP.js";import"./ActivePoints-ChaJYnJ0.js";import"./Dot-CmrpLDc5.js";import"./activeStyles-DItxUczd.js";import"./useAnimationId-bf63GnmC.js";import"./Symbols-DO0q3A5g.js";import"./symbol-BqQaDb1S.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BSa8lGUR.js";import"./ActiveShapeUtils-CuinnI7K.js";import"./Curve-DVvh-IP3.js";import"./step-Bqp0A582.js";import"./useZoomAwareAnimation-Bsw6Ylea.js";import"./useEffectiveDataKey-CKHowKCW.js";import"./getUniqPayload-Bq2Ki5WG.js";import"./uniqBy-DkaiuRKj.js";import"./iteratee-HWEoBxDo.js";import"./isArguments-C5dUpGuG.js";import"./Cross-LRhlaPrg.js";import"./Rectangle-HlTnOcnS.js";import"./util-Dxo8gN5i.js";import"./Sector-cSZY4uRF.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
