import{r as A,R as t}from"./iframe-raGBzh-L.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-C_idlUrj.js";import{A as E}from"./AreaChart-BlfksI5e.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CtZtJ5mg.js";import{X as g}from"./XAxis-BZFED1oo.js";import{Y as h}from"./YAxis-DfkVrK7k.js";import{A as a}from"./Area-DrmDzLvv.js";import{T as u}from"./Tooltip-CpiN5JVd.js";import{R as k}from"./zIndexSlice-C0oaDPL-.js";import{L as v}from"./Legend-2_i7uxzj.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BfN99Ne3.js";import"./resolveDefaultProps-CVI0auT5.js";import"./get-cmkoey9f.js";import"./axisSelectors-DgwfZSvj.js";import"./redux-toolkit.esm-DJTslpoD.js";import"./index-C1uzBziJ.js";import"./index-DggPupuN.js";import"./polarAxisSelectors-CIUYHwbg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-S8zE0voS.js";import"./index-Dd6bDk-r.js";import"./index-DIbkuxWc.js";import"./renderedTicksSlice-BZWDYysB.js";import"./index-C6A7vynH.js";import"./fillDefinitions-C3F18-Zf.js";import"./CartesianChart-N4ReBtJN.js";import"./chartDataContext-CAtQJpk9.js";import"./CategoricalChart-B6XOMJ4S.js";import"./CartesianAxis-0gY6JpUI.js";import"./Layer-B6WQLcpY.js";import"./Text-DBKGdk38.js";import"./ZIndexLayer-BIVVcqlG.js";import"./Label-DVeepFzi.js";import"./types-H3-f9occ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Bnb579Vd.js";import"./dataEntryStyles-pRq4IkFK.js";import"./ActivePoints-BFSefFwb.js";import"./Dot-C2hWz1hi.js";import"./activeStyles-BQ2lf2EC.js";import"./useAnimationId-CTAeaSkg.js";import"./Symbols-D7kgcaqk.js";import"./symbol-C0j4LRFR.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-ClJdS_Wd.js";import"./ActiveShapeUtils-DjHGBWEG.js";import"./Curve-5UjMjcEZ.js";import"./step-B4sZsFry.js";import"./useZoomAwareAnimation-DmMoi4P3.js";import"./useEffectiveDataKey-CXEZsUzz.js";import"./getUniqPayload-2gi9EDjI.js";import"./uniqBy-DENVXMl1.js";import"./iteratee-t89SGzvU.js";import"./isArguments-Mejp5OHE.js";import"./Cross-B9PgMH1a.js";import"./Rectangle-CpwWo2Br.js";import"./util-Dxo8gN5i.js";import"./Sector-AhVUNzAw.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
