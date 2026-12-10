import{r as A,R as t}from"./iframe-DfbO148v.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-qKcpe_nX.js";import{A as E}from"./AreaChart-g2Y02QKH.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-B4q8hUUH.js";import{X as g}from"./XAxis-BGS0Ca2Y.js";import{Y as h}from"./YAxis-FnSKNyz2.js";import{A as a}from"./Area-CKnp9d9u.js";import{T as u}from"./Tooltip-BpKew4I0.js";import{R as k}from"./zIndexSlice-Be8bztv6.js";import{L as v}from"./Legend-DO41PVJu.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dms_V5xQ.js";import"./resolveDefaultProps-xrRSvNv1.js";import"./get-DkFe6FfX.js";import"./axisSelectors-5-MbwJRB.js";import"./redux-toolkit.esm-CsQ8XBsT.js";import"./index-Di8UUcoH.js";import"./index-CWji_-e3.js";import"./polarAxisSelectors-sjsRmpZN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DnK9eoTi.js";import"./index-CbxK10Jv.js";import"./renderedTicksSlice-De6RELiH.js";import"./index-C0FYOYbw.js";import"./fillDefinitions-DobFKkX8.js";import"./CartesianChart-CObfmCtS.js";import"./chartDataContext-DUOx4IXX.js";import"./CategoricalChart-PLgljICc.js";import"./CartesianAxis-E0fusCD6.js";import"./tags-1ets24TJ.js";import"./Layer-BgBWu4R5.js";import"./Text-Dv5xaDFT.js";import"./ZIndexLayer-hxKWzcw1.js";import"./Label-iwTK87Oa.js";import"./types-CPgAojsE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-EQsxKKW-.js";import"./dataEntryStyles-BoorSRio.js";import"./ActivePoints-B0IGUsi4.js";import"./Dot-DcXloCNl.js";import"./activeStyles-jSuhu9Ax.js";import"./useAnimationId-DiylEWMe.js";import"./Symbols-BV_oYieA.js";import"./symbol-CH3sH93J.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BTSp1Y3M.js";import"./ActiveShapeUtils-DCiSqHHc.js";import"./Curve-BA3dSXfO.js";import"./step-BMikMe-l.js";import"./useEffectiveDataKey-C_-xsegT.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DmQI82C0.js";import"./Rectangle-BGre-N5x.js";import"./util-Dxo8gN5i.js";import"./Sector-4s4cFmBp.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
