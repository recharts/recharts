import{r as A,R as t}from"./iframe-CG42zXph.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DZz-AOGT.js";import{A as E}from"./AreaChart-De5pcfOM.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-C-tPqMS3.js";import{X as g}from"./XAxis-xsM7SUYv.js";import{Y as h}from"./YAxis-BzGg-Aqd.js";import{A as a}from"./Area-DN29nGM4.js";import{T as u}from"./Tooltip-PbFBWwLE.js";import{R as k}from"./zIndexSlice-D3VpAw2w.js";import{L as v}from"./Legend-Cv1ndkDV.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-IKaMXkSF.js";import"./resolveDefaultProps-DDbxfic6.js";import"./get-DkFe6FfX.js";import"./axisSelectors-sMGZ42iZ.js";import"./redux-toolkit.esm-BA9KyYUv.js";import"./index-TV_fQNAi.js";import"./index-DyFkLGmD.js";import"./polarAxisSelectors-wvOrxu0x.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bx3974Ev.js";import"./index-PrtuQCyE.js";import"./renderedTicksSlice-CBXinj1V.js";import"./index-C7se6jAF.js";import"./fillDefinitions-BZtx9mgN.js";import"./CartesianChart-GXh26QHF.js";import"./chartDataContext-DhmJGhzo.js";import"./CategoricalChart-Cpf25_iU.js";import"./CartesianAxis-CZ3J3hR9.js";import"./tags-1ets24TJ.js";import"./Layer-C8_o6RJq.js";import"./Text-CVOFOoEG.js";import"./ZIndexLayer-D4qvyO_u.js";import"./Label-CUniXOO8.js";import"./types-kJIvYfhP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-VA7vFFr1.js";import"./dataEntryStyles-CIwDXJ8V.js";import"./ActivePoints-69W1tW1o.js";import"./Dot-BlYY5sge.js";import"./Symbols-DGk4kua_.js";import"./symbol-u3As93ID.js";import"./path-BBMZd4YL.js";import"./activeStyles-B52t0XVA.js";import"./useAnimationId-DyR_GgL-.js";import"./SetGraphicalItem-BRGnYqqr.js";import"./ActiveShapeUtils-DujITbce.js";import"./Curve-B_yZBZuh.js";import"./step-CKPRYUqd.js";import"./useEffectiveDataKey-PNWmVvgl.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B8pANlgi.js";import"./Rectangle-BPT7PFgp.js";import"./util-Dxo8gN5i.js";import"./Sector-DvjDHti_.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
