import{r as A,R as t}from"./iframe-Cn0vt1m3.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-BP06Wg4b.js";import{A as E}from"./AreaChart-CREo3Q7P.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-wjt6PYc7.js";import{X as g}from"./XAxis-B5BiyGuM.js";import{Y as h}from"./YAxis-aXZHi1Pq.js";import{A as a}from"./Area-C7yOTo7I.js";import{T as u}from"./Tooltip-Bm6u008Q.js";import{R as k}from"./zIndexSlice-DZycfDml.js";import{L as v}from"./Legend-CYqBXNvd.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-gwNtRx_I.js";import"./resolveDefaultProps-dUStidEe.js";import"./get-DkFe6FfX.js";import"./axisSelectors-65H2gooO.js";import"./redux-toolkit.esm-COYrQXF9.js";import"./index-CusiHegt.js";import"./index-CeW_Gknz.js";import"./polarAxisSelectors-DYEDFUf0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BIDRZzDc.js";import"./index-GHTaOY3Z.js";import"./renderedTicksSlice-lTq10NaO.js";import"./index-Dp7ni2L9.js";import"./fillDefinitions-BEO1cjho.js";import"./CartesianChart-lCiuNe6I.js";import"./chartDataContext-Co5rFxFi.js";import"./CategoricalChart-ZBA_mHXT.js";import"./CartesianAxis-BxP4Xmaa.js";import"./tags-1ets24TJ.js";import"./Layer-BLuxwF41.js";import"./Text-5cqgW5Nx.js";import"./ZIndexLayer-KExQuciy.js";import"./Label-DERbsxdd.js";import"./types-DnHpXXGJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-lrdTY94e.js";import"./dataEntryStyles-BOnsA8Kt.js";import"./ActivePoints-C-U4cHnH.js";import"./Dot-CZ_nk1gj.js";import"./activeStyles-BDo0woUc.js";import"./useAnimationId-D30qqIiV.js";import"./Symbols-BzbQ9c_7.js";import"./symbol-CQdnrPfH.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BIGswzdD.js";import"./ActiveShapeUtils-DuakjDBC.js";import"./Curve-Cmb6QCEW.js";import"./step-Fu5OgL-J.js";import"./useEffectiveDataKey-D2ejUlrr.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CKRe4zUS.js";import"./Rectangle-XdFL1V4X.js";import"./util-Dxo8gN5i.js";import"./Sector-YrNPmW8r.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
