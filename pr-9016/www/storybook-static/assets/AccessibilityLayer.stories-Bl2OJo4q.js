import{r as A,R as t}from"./iframe-DEAd6Wo0.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DnQcXeHu.js";import{A as E}from"./AreaChart-gpw0YRay.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CaupWUFE.js";import{X as g}from"./XAxis-CfYq8CYP.js";import{Y as h}from"./YAxis-DvTqNpF4.js";import{A as a}from"./Area-CZfpZKQ7.js";import{T as u}from"./Tooltip-DW-fLzfd.js";import{R as k}from"./zIndexSlice-iGnUsY3n.js";import{L as v}from"./Legend-a5BI5DTk.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BoWrl-ut.js";import"./resolveDefaultProps-bh43URPq.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B9WyKUgc.js";import"./redux-toolkit.esm-DeAMI53F.js";import"./index-Css3OBNu.js";import"./index-C8kEbdwq.js";import"./viewport-Qmz63llJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CxX-5FCd.js";import"./index-CchzHWMQ.js";import"./renderedTicksSlice-Bgbc8ph4.js";import"./index-D3mGVc_j.js";import"./fillDefinitions-BlRkNdT4.js";import"./CartesianChart-u2XNR6ec.js";import"./chartDataContext-DvHmwB0q.js";import"./CategoricalChart-CE_0Ki5z.js";import"./getTicks-DRFDsWgw.js";import"./Text-DngY6D-s.js";import"./ZIndexLayer-CK233klo.js";import"./CartesianAxis-BIU72Gvg.js";import"./tags-1ets24TJ.js";import"./Layer-B5HAtNGw.js";import"./Label-BRfSwrcN.js";import"./types-DBkjAx3w.js";import"./zoomAnimationRegistry-CxsjsA1u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DfEIztSn.js";import"./ActivePoints-C5grOXfx.js";import"./Dot-DKes4o0Y.js";import"./Symbols-BIHNAQFL.js";import"./symbol-CSW7pokn.js";import"./path-BBMZd4YL.js";import"./activeStyles-DObGsjaI.js";import"./useAnimationId-BZbYyIi0.js";import"./SetGraphicalItem-BLwI5QF_.js";import"./useIsDotOffScreen-Dh0-wa5F.js";import"./ActiveShapeUtils-umPMuJoa.js";import"./Curve-yhL_7-5h.js";import"./step-DHeIydRo.js";import"./useEffectiveDataKey-2wuWXZNd.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D7nYeFtl.js";import"./Rectangle-DcJ-MexE.js";import"./util-Dxo8gN5i.js";import"./Sector-DAftiha1.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
