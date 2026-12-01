import{r as A,R as t}from"./iframe-DuMxf9BY.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-D0FfEGwb.js";import{A as E}from"./AreaChart-CQBKjyr8.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-B53Y5jaz.js";import{X as g}from"./XAxis-BQEX7Eb-.js";import{Y as h}from"./YAxis-Btb3LKUr.js";import{A as a}from"./Area-CS0x0tp-.js";import{T as u}from"./Tooltip-BDdh3oSG.js";import{R as k}from"./zIndexSlice-CtOIE1U8.js";import{L as v}from"./Legend-B3o1llpK.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C5vdSHEx.js";import"./resolveDefaultProps-CK4iQddl.js";import"./get-CjriyByo.js";import"./axisSelectors-D5Ld9rmy.js";import"./redux-toolkit.esm-BPxyyJTz.js";import"./index-DzqZ1elj.js";import"./index-DywGz7TY.js";import"./polarAxisSelectors-DadAlXDW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-_P-Pys1I.js";import"./index-BEl0MBt4.js";import"./index-B5Ovd9Ki.js";import"./renderedTicksSlice-7usQayk8.js";import"./index-B7kVI2xe.js";import"./fillDefinitions-WYlMe_e0.js";import"./CartesianChart-CSyqtLKV.js";import"./chartDataContext-CeM8A8ww.js";import"./CategoricalChart-1FYAWTXq.js";import"./CartesianAxis-DybUcu3E.js";import"./Layer-D6B-iLdp.js";import"./Text-BVsc4lxU.js";import"./ZIndexLayer-vAyOg9EV.js";import"./Label-BugEkvzf.js";import"./types-DmtJJIng.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-Cm8UvGEP.js";import"./dataEntryStyles-7WQm50HX.js";import"./ActivePoints-CRgsREGI.js";import"./Dot-DVBThuAR.js";import"./activeStyles-B2xcGa0r.js";import"./useAnimationId-BJ20lCOO.js";import"./Symbols-9jsnh-Qa.js";import"./symbol-C3zVZtv7.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CV0NODno.js";import"./ActiveShapeUtils-IhmV4lJT.js";import"./Curve-DalYyCuj.js";import"./step-WbNxn5gT.js";import"./useZoomAwareAnimation-BNsRy4Lz.js";import"./useEffectiveDataKey-CTrAJkQ-.js";import"./getUniqPayload-CatmFEZM.js";import"./uniqBy-wDy1V_Vp.js";import"./iteratee-C5lS4Zpo.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DVUCNnQ9.js";import"./Rectangle-R1hEJ9AX.js";import"./util-Dxo8gN5i.js";import"./Sector-CPg1aOHd.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
