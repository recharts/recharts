import{r as A,R as t}from"./iframe-DuGtMXo8.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-Dl8Aculc.js";import{A as E}from"./AreaChart-1tJo98yO.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DzWVxxny.js";import{X as g}from"./XAxis-DgezNN4C.js";import{Y as h}from"./YAxis-BJvltq4_.js";import{A as a}from"./Area-CQZAt0Sv.js";import{T as u}from"./Tooltip-B0QD4Pi0.js";import{R as k}from"./zIndexSlice-7YlMwvJ_.js";import{L as v}from"./Legend-CZeHyKZ7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BJBUEv6C.js";import"./resolveDefaultProps-Bc9ZY2UG.js";import"./get-DkFe6FfX.js";import"./axisSelectors-EvKyCabM.js";import"./redux-toolkit.esm-27tDgvDs.js";import"./index-DRPugDud.js";import"./index-D0pVnLPm.js";import"./polarAxisSelectors-_2f1joXy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DLeuxAqO.js";import"./index-Bo72gMnF.js";import"./renderedTicksSlice-CY4mB3sa.js";import"./index-Dl9HgCjp.js";import"./fillDefinitions-BQ5RDFc9.js";import"./CartesianChart-CwuBP1_E.js";import"./chartDataContext-COiWtvxX.js";import"./CategoricalChart-D_2iADmF.js";import"./CartesianAxis-B0ausRGB.js";import"./tags-1ets24TJ.js";import"./Layer-Bc4rQnea.js";import"./Text-Cx-gqgg0.js";import"./ZIndexLayer-D_u4lgi8.js";import"./Label-DFYFvgCA.js";import"./types-B2WQ77Fl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-LoAIFQGy.js";import"./dataEntryStyles-i_TLo9ST.js";import"./ActivePoints-D7H6U2N7.js";import"./Dot-BuHKRqKT.js";import"./Symbols-DcQq37iA.js";import"./symbol-E3fprlUo.js";import"./path-BBMZd4YL.js";import"./activeStyles-BhY1i0AX.js";import"./useAnimationId-lnGfYU21.js";import"./SetGraphicalItem-8nGItig0.js";import"./ActiveShapeUtils-lB23GbPH.js";import"./Curve-BRfEAaRI.js";import"./step-ByUCruET.js";import"./useEffectiveDataKey-DUbqpPFJ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D6qf6Nl0.js";import"./Rectangle-CNEk9a82.js";import"./util-Dxo8gN5i.js";import"./Sector-D27s-ums.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
