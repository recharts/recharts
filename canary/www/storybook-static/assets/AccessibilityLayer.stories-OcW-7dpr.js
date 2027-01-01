import{r as A,R as t}from"./iframe-szo8iWiu.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DEz8nD_7.js";import{A as E}from"./AreaChart-Yca6h0qf.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CFPSUlsD.js";import{X as g}from"./XAxis-s9Z9qfBN.js";import{Y as h}from"./YAxis-BFLmruOn.js";import{A as a}from"./Area-BdXtPcWt.js";import{T as u}from"./Tooltip-CSGS7AoR.js";import{R as k}from"./zIndexSlice-D68Rm5K2.js";import{L as v}from"./Legend-B3PV9YyV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bln7Vcgn.js";import"./resolveDefaultProps-C72q_1Pc.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cs9Hl2gg.js";import"./redux-toolkit.esm-0Wg9nWPZ.js";import"./index-BLRPsrqJ.js";import"./index-uo-cacWz.js";import"./viewport-CvRhHQ9Q.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DmwDcjxx.js";import"./index-CKCvb27o.js";import"./renderedTicksSlice-DudbI6FC.js";import"./index-BzNCdnFs.js";import"./fillDefinitions-GoLA9UzV.js";import"./CartesianChart-BIzRN9eB.js";import"./chartDataContext-4OXSMqPl.js";import"./CategoricalChart-CWnDII1r.js";import"./getTicks-D7VfjnId.js";import"./Text-BWtZ4f4D.js";import"./ZIndexLayer-CaX-YGj2.js";import"./CartesianAxis-zIfqkTrz.js";import"./tags-1ets24TJ.js";import"./Layer-mIhGLQCx.js";import"./Label-BA0ywvyG.js";import"./types-Do1RemAU.js";import"./zoomAnimationRegistry-Dq5BJzTA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-C1melq9y.js";import"./ActivePoints-PIlvW8qG.js";import"./Dot-ZBH063rb.js";import"./Symbols-BKyFmiDy.js";import"./symbol-D7tdgNBf.js";import"./path-BBMZd4YL.js";import"./activeStyles-CYy_R9Kv.js";import"./useAnimationId-CZ1Z_3aC.js";import"./SetGraphicalItem-D0-qqwYx.js";import"./useIsDotOffScreen-2A9uD7Rw.js";import"./ActiveShapeUtils-CsvrZRDg.js";import"./Curve-BkHAZoyA.js";import"./step-Cd7zEN-7.js";import"./useEffectiveDataKey-BsRSUtUh.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DiGAdKXI.js";import"./Rectangle-BjHpr8zm.js";import"./util-Dxo8gN5i.js";import"./Sector-DUpvKoJq.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
