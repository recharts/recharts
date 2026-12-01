import{r as A,R as t}from"./iframe-BANK8_VG.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-BZjD7uud.js";import{A as E}from"./AreaChart-DZKGBapg.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DlFdGjJ6.js";import{X as g}from"./XAxis-DGRapR7y.js";import{Y as h}from"./YAxis-DPj4OCoc.js";import{A as a}from"./Area-CNi9srpn.js";import{T as u}from"./Tooltip-tLhDaVhQ.js";import{R as k}from"./zIndexSlice-BL0SIUUE.js";import{L as v}from"./Legend-BZKj6qCe.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-TzUeiNjP.js";import"./resolveDefaultProps-CSaM5RST.js";import"./get-CjriyByo.js";import"./axisSelectors-ClqYSklM.js";import"./redux-toolkit.esm-BPn_YTcJ.js";import"./index-BCpK-ST5.js";import"./index-BlmxtBPO.js";import"./polarAxisSelectors-Gouo88zg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-NNrKGlGH.js";import"./index-MuZ7UtNE.js";import"./index-f3nQZEHo.js";import"./renderedTicksSlice-BpJT8-CD.js";import"./index-XGz9L9Td.js";import"./fillDefinitions-DivtCVOF.js";import"./CartesianChart-DySQJodI.js";import"./chartDataContext-ouIGtyQJ.js";import"./CategoricalChart-BiO8mAgu.js";import"./CartesianAxis-CufkTY1s.js";import"./Layer-JwOGh63f.js";import"./Text-gtNBju10.js";import"./ZIndexLayer-DFrzAyKZ.js";import"./Label-DBuQXTOa.js";import"./types-DmdIKPBn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-De21Aw8u.js";import"./dataEntryStyles-q4AYdUlo.js";import"./ActivePoints-DkBKmOLw.js";import"./Dot-Bh3Lyy9C.js";import"./activeStyles-C5gIEGSy.js";import"./useAnimationId-BRP8Jpjz.js";import"./Symbols-Dt0DsGqb.js";import"./symbol-CioYL77S.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-mXfcFmfW.js";import"./ActiveShapeUtils-hJjfS1Cd.js";import"./Curve-CeEn0U3n.js";import"./step-CAyB_Pnm.js";import"./useZoomAwareAnimation-Dto1JkmS.js";import"./useEffectiveDataKey-sXZr6kVB.js";import"./getUniqPayload-DOid3lrR.js";import"./uniqBy-DBAuRDWy.js";import"./iteratee-BryMdsRr.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Ct8hZAiE.js";import"./Rectangle-DrLoFEpG.js";import"./util-Dxo8gN5i.js";import"./Sector-9afiwtMl.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
