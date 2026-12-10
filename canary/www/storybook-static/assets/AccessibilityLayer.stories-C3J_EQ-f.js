import{r as A,R as t}from"./iframe-eiwuS-G-.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-Blvffqwg.js";import{A as E}from"./AreaChart-DjF8Wfyh.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Csd4xDms.js";import{X as g}from"./XAxis-COBp0ta6.js";import{Y as h}from"./YAxis-CS62Ub-o.js";import{A as a}from"./Area-BxtCjVxK.js";import{T as u}from"./Tooltip-CEIJh3xH.js";import{R as k}from"./zIndexSlice-K8lktIyL.js";import{L as v}from"./Legend-RxDW_iEB.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CtOKEOJo.js";import"./resolveDefaultProps-wVhCKWfN.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DNvo85Bi.js";import"./redux-toolkit.esm-fvDXqqBA.js";import"./index-Dpg0ZOZM.js";import"./index-DHPzZhU4.js";import"./polarAxisSelectors-CeD5BhBM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VDn1qscx.js";import"./index-D9cfwfgp.js";import"./renderedTicksSlice-DI5saaH-.js";import"./index-Ban1bYjp.js";import"./fillDefinitions-DmfJlNrY.js";import"./CartesianChart-DHFKT9fu.js";import"./chartDataContext-Z71RI9p3.js";import"./CategoricalChart-COQgXCrX.js";import"./CartesianAxis-Baknzsjc.js";import"./tags-1ets24TJ.js";import"./Layer-BJNg3O-f.js";import"./Text-DszJS5uA.js";import"./ZIndexLayer-B1R2P-kc.js";import"./Label-DE370Fx0.js";import"./types-CgxT86NL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-1S2dA438.js";import"./dataEntryStyles-DOdTyVM5.js";import"./ActivePoints-904shHIT.js";import"./Dot-Dh68BpQZ.js";import"./activeStyles-DWfgxWxH.js";import"./useAnimationId-DtrrQbeZ.js";import"./Symbols-5PpEwMt7.js";import"./symbol-DAYgarYJ.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BQJTn6Ww.js";import"./ActiveShapeUtils-BV0geR-4.js";import"./Curve-1JPyLtxM.js";import"./step-CvTWWDZp.js";import"./useEffectiveDataKey-DWX8YxUr.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CQBBNn7y.js";import"./Rectangle-Ch1UwM-V.js";import"./util-Dxo8gN5i.js";import"./Sector-CVrWVnZV.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
