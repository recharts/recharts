import{r as A,R as t}from"./iframe-C0Dr-xeS.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-BvxfNSuL.js";import{A as E}from"./AreaChart-DPvszj93.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CAgxW1zO.js";import{X as g}from"./XAxis-BWFTQxv5.js";import{Y as h}from"./YAxis-BEvAG5VJ.js";import{A as a}from"./Area-B-DfZUyP.js";import{T as u}from"./Tooltip-Cb21aqm_.js";import{R as k}from"./zIndexSlice-DqNjtlfM.js";import{L as v}from"./Legend-BCmfMIBa.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DmjlGAzM.js";import"./resolveDefaultProps-DqIZ1f0u.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C9X2ruZL.js";import"./redux-toolkit.esm-DFUwjESh.js";import"./index-fc1604rH.js";import"./index-DmeYf8Vd.js";import"./polarAxisSelectors-B2WgURzR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cdg9XRwq.js";import"./index-ClTbbk4v.js";import"./renderedTicksSlice-BxbyLhP9.js";import"./index-DcRNypYp.js";import"./fillDefinitions-BoKwb7nw.js";import"./CartesianChart-NOLWZRKn.js";import"./chartDataContext-BFhV8DRB.js";import"./CategoricalChart-D3UfhiRv.js";import"./CartesianAxis-BCScKCVS.js";import"./tags-1ets24TJ.js";import"./Layer-O9VdCETf.js";import"./Text-k9nZ9x4C.js";import"./ZIndexLayer-CMSpEAnv.js";import"./Label-hhWKUbC4.js";import"./types-CTl1KLFE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CnEoGUdQ.js";import"./dataEntryStyles-qpseXkWd.js";import"./ActivePoints-Dgj4EZB3.js";import"./Dot-DhewMIuG.js";import"./activeStyles-CMqSMsBr.js";import"./useAnimationId-DLmGEsoY.js";import"./Symbols-DFm6YPUU.js";import"./symbol-BJqMHcEm.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem--_gHuo-t.js";import"./ActiveShapeUtils-9uhqBnvM.js";import"./Curve-DkZC32a2.js";import"./step-CtiMTeuA.js";import"./useEffectiveDataKey-KRLXfE67.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CKHtunS3.js";import"./Rectangle-DFGDoQwA.js";import"./util-Dxo8gN5i.js";import"./Sector-BzWyNpLR.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
