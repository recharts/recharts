import{r as A,R as t}from"./iframe-CPhXR0mw.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-DN4blQWO.js";import{A as E}from"./AreaChart-_LkMmtIV.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BkE95qB2.js";import{X as g}from"./XAxis-Cn8-lIES.js";import{Y as h}from"./YAxis-BeN_sqzA.js";import{A as a}from"./Area-DDEBT8lC.js";import{T as u}from"./Tooltip-B4orWbWu.js";import{R as k}from"./zIndexSlice-rrmPFue3.js";import{L as v}from"./Legend-BiwxmGFz.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-3IxUmF7R.js";import"./resolveDefaultProps-PtR2TwBj.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cvxg0ey0.js";import"./redux-toolkit.esm-Ds-cwI2_.js";import"./index-Bfd3CYZq.js";import"./index-C_K0GKZD.js";import"./polarAxisSelectors-CavfQdJa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-w2yrw1Ni.js";import"./index-DcJjDuiQ.js";import"./renderedTicksSlice-BM9HVwKV.js";import"./index-BgS-8WLm.js";import"./fillDefinitions-BhEi-l0F.js";import"./CartesianChart-fpdFf-E-.js";import"./chartDataContext-DYZpCZlP.js";import"./CategoricalChart-BeNh1c6R.js";import"./CartesianAxis-ool21JhF.js";import"./tags-1ets24TJ.js";import"./Layer-DSLJUWEE.js";import"./Text-CQw9mgoQ.js";import"./ZIndexLayer-D12AcUij.js";import"./Label-4sZexEiB.js";import"./types-XeRmsAYa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DXOefdXB.js";import"./dataEntryStyles-Cb6H9GxL.js";import"./ActivePoints-C0OQCkuE.js";import"./Dot-m_uTbIti.js";import"./activeStyles-Beq8xxyD.js";import"./useAnimationId-DyCjx2O9.js";import"./Symbols-BUvSzFEp.js";import"./symbol-IJEQXDdy.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BHdQiHmu.js";import"./ActiveShapeUtils-wRoVsyBH.js";import"./Curve-JsbWhbkE.js";import"./step-CfscYZ0K.js";import"./useEffectiveDataKey-Dghn6CIU.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Do5a-5be.js";import"./Rectangle-CSdO3aBx.js";import"./util-Dxo8gN5i.js";import"./Sector-DjU0GWRa.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
