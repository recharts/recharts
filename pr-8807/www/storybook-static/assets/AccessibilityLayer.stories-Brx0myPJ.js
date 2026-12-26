import{r as A,R as t}from"./iframe-DPQ5UBaw.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-BNyADgYJ.js";import{A as E}from"./AreaChart-0fgmYxo6.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Bq-L5d6n.js";import{X as g}from"./XAxis-7j6Laq7S.js";import{Y as h}from"./YAxis-C-tDQwHV.js";import{A as a}from"./Area-CgN2LGqE.js";import{T as u}from"./Tooltip-DLT5jovG.js";import{R as k}from"./zIndexSlice-DXCU_Fn3.js";import{L as v}from"./Legend-DWRgK3WS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CzCS7Yar.js";import"./resolveDefaultProps-CVX6tSIP.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CX0fNggw.js";import"./redux-toolkit.esm-DWEqvRBW.js";import"./index-CO5jiiMp.js";import"./index-CqO1eV2R.js";import"./polarAxisSelectors-D5Puj_mL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-vBNHdrgG.js";import"./index-Ca7flNpj.js";import"./renderedTicksSlice-DQnYPt9i.js";import"./index-3WrUrVsC.js";import"./fillDefinitions-DVQjpH28.js";import"./CartesianChart-BjQoDz29.js";import"./chartDataContext-B7Y5R9Km.js";import"./CategoricalChart-C9_7eLkd.js";import"./CartesianAxis-BS7OnLnr.js";import"./tags-1ets24TJ.js";import"./Layer-BlfzndS4.js";import"./Text-D3_qv3pN.js";import"./ZIndexLayer-8dw-uoz-.js";import"./Label-B4wA1PLO.js";import"./types-ULSKGxF_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CtMjbwbT.js";import"./ActivePoints-ClkDGegY.js";import"./Dot-CHLkp0Qf.js";import"./Symbols-DRob8xUD.js";import"./symbol-D7ICz3LP.js";import"./path-BBMZd4YL.js";import"./activeStyles-BF5tCKzr.js";import"./useAnimationId-MG0dWfhn.js";import"./SetGraphicalItem-jL-IIJjM.js";import"./useIsDotOffScreen-Bd5jZSph.js";import"./zoomAnimationRegistry-BCiP9tmH.js";import"./ActiveShapeUtils-qmj-rC6u.js";import"./Curve-B8LPUIyf.js";import"./step-2SblPhZ-.js";import"./useEffectiveDataKey-DXEV7-R-.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dsed9OFR.js";import"./Rectangle-CDjVBko2.js";import"./util-Dxo8gN5i.js";import"./Sector-4hEELdSx.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
