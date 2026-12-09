import{r as A,R as t}from"./iframe-CZ5xiJ6q.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-AsuZJk-f.js";import{A as E}from"./AreaChart-DOIkQ9Ta.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BE9FRyaz.js";import{X as g}from"./XAxis-CSOyFWhw.js";import{Y as h}from"./YAxis-BVhHZ0ij.js";import{A as a}from"./Area-BdasxjQm.js";import{T as u}from"./Tooltip-lpoKgEHa.js";import{R as k}from"./zIndexSlice-C3eGtfxx.js";import{L as v}from"./Legend-BKrAUahM.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CKtuQdxz.js";import"./resolveDefaultProps-BLnI4okZ.js";import"./get-DleaNqK5.js";import"./axisSelectors-j_EVqmfd.js";import"./redux-toolkit.esm-BHFXMNUl.js";import"./index-DIFZssaW.js";import"./index-DU5DqQLf.js";import"./polarAxisSelectors-BpGi8N47.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DPNDjl_2.js";import"./index-CDdbeiXF.js";import"./renderedTicksSlice-Dqv5FLuD.js";import"./index-BUAGe03l.js";import"./fillDefinitions-DZsTLDIW.js";import"./CartesianChart-D2s_iE6p.js";import"./chartDataContext-o41BzgSr.js";import"./CategoricalChart--0jE4Mck.js";import"./CartesianAxis-Coqd12AB.js";import"./Layer-BxU8y9n8.js";import"./Text-Dj56mS2F.js";import"./ZIndexLayer-BDETzVAN.js";import"./Label-CPys_uBI.js";import"./types-RlU8NY48.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getRadiusAndStrokeWidthFromDot-CsELyo9y.js";import"./dataEntryStyles-BOmhksy-.js";import"./ActivePoints-B9n8DwM-.js";import"./Dot-6N7PbPQ_.js";import"./activeStyles-DHSbA_rm.js";import"./useAnimationId-_8_cCcUM.js";import"./Symbols--w_kSC-m.js";import"./symbol-DRvJpH-E.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CsraHITA.js";import"./ActiveShapeUtils-CA9-QFn5.js";import"./Curve-rJfCPYJO.js";import"./step-BCs0ZWKx.js";import"./useEffectiveDataKey-DF3aCD_X.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-3r6W00pE.js";import"./Rectangle-CL4ofZH0.js";import"./util-Dxo8gN5i.js";import"./Sector-AxihIfba.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
