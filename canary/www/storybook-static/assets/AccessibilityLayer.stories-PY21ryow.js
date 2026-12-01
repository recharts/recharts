import{r as A,R as t}from"./iframe-BjSIIAae.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-C1j41CsT.js";import{A as E}from"./AreaChart-DBOsIIXu.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DFxqAnkn.js";import{X as g}from"./XAxis-BZSvsukR.js";import{Y as h}from"./YAxis-j7buOo5Y.js";import{A as a}from"./Area-D93frk0j.js";import{T as u}from"./Tooltip-BPMSEn8k.js";import{R as k}from"./zIndexSlice-CVwCfPpD.js";import{L as v}from"./Legend-2RSSiagQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-fmBRAI2K.js";import"./resolveDefaultProps-DQ-2WDpW.js";import"./get-CjriyByo.js";import"./axisSelectors-BLMled7l.js";import"./redux-toolkit.esm-DAmDCQPp.js";import"./index-DJO51pgm.js";import"./index-rtWt6BBQ.js";import"./polarAxisSelectors-VeGcuJ8u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dr7GAk9V.js";import"./index-CyrVuynB.js";import"./index-C72bKioL.js";import"./renderedTicksSlice-CphhCx0g.js";import"./index-BQ9DJwAu.js";import"./fillDefinitions-CM1Dmkqq.js";import"./CartesianChart-MWN2xsI0.js";import"./chartDataContext-C8NHUwIf.js";import"./CategoricalChart-DD6jfreX.js";import"./CartesianAxis-CVltJ7Sx.js";import"./Layer-CVLA0PUO.js";import"./Text-KXZakidp.js";import"./ZIndexLayer--j67EIWz.js";import"./Label-K60ol7mR.js";import"./types-B-9_zkoM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-pfOOYjjB.js";import"./dataEntryStyles-DxriHJI8.js";import"./ActivePoints-BrOCTqq8.js";import"./Dot-CxnkI1XZ.js";import"./activeStyles-CxTYu7f5.js";import"./useAnimationId-sywHFO1Y.js";import"./Symbols-DGV3I6kD.js";import"./symbol-DPWvYLjt.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-Cfj13pD7.js";import"./ActiveShapeUtils-CmQ6d1Zg.js";import"./Curve-_Kfg1PBz.js";import"./step-q48WExvp.js";import"./useZoomAwareAnimation-D012TjGI.js";import"./useEffectiveDataKey-SNJjpH0t.js";import"./getUniqPayload-CVCGaW3q.js";import"./uniqBy-Dzkcdn6H.js";import"./iteratee-3mtdMtI-.js";import"./isArguments-yB-y1yaH.js";import"./Cross-WgKsR6k6.js";import"./Rectangle-DS61Bt6m.js";import"./util-Dxo8gN5i.js";import"./Sector-CYJd1FxI.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
