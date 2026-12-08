import{r as A,R as t}from"./iframe-n0R-qo-k.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-C-SHYm07.js";import{A as E}from"./AreaChart-CwFIRAy8.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DDM2ifyC.js";import{X as g}from"./XAxis-Dk9-8pzu.js";import{Y as h}from"./YAxis-SMYAPNBo.js";import{A as a}from"./Area-Dgls3n--.js";import{T as u}from"./Tooltip-DXcsVtRa.js";import{R as k}from"./zIndexSlice-DpQccXB6.js";import{L as v}from"./Legend-moKOCAAY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BhpwyTwf.js";import"./resolveDefaultProps-bhGDHkDr.js";import"./get-cmkoey9f.js";import"./axisSelectors-Bue7I1_Q.js";import"./redux-toolkit.esm-Cyt0sBUq.js";import"./index-DovuSZad.js";import"./index-DBYOdsOo.js";import"./polarAxisSelectors-0QLi92rR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DQYEoo1I.js";import"./index-DSWLQMKT.js";import"./index-nsvysoJC.js";import"./renderedTicksSlice-CKYYXoWn.js";import"./index-BMVSfiYa.js";import"./fillDefinitions-BtsnS8ms.js";import"./CartesianChart-BruVIgE7.js";import"./chartDataContext-Br7Eh2Fh.js";import"./CategoricalChart-BqNqwvPR.js";import"./CartesianAxis-CCgIoqS3.js";import"./Layer-BVRvFnRe.js";import"./Text-BYUE-jL5.js";import"./ZIndexLayer-B2KKnoXD.js";import"./Label-BEkyf6a2.js";import"./types-C0Qdcf98.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-QTL7Cm8O.js";import"./dataEntryStyles-B2F577YS.js";import"./ActivePoints-Dl6lfxRR.js";import"./Dot-m4jtuD0J.js";import"./activeStyles-DRXeQ7Ns.js";import"./useAnimationId-B4Tn4_vD.js";import"./Symbols-ZVrgrskp.js";import"./symbol-fCs5Sno8.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CcSWAGPM.js";import"./ActiveShapeUtils-EWh2NXLU.js";import"./Curve-D5BiVvLl.js";import"./step-C2f_oTK1.js";import"./useZoomAwareAnimation-Bgi3VO3M.js";import"./useEffectiveDataKey-OLYrfqyN.js";import"./getUniqPayload-C4qpFTPH.js";import"./uniqBy-C9hM4Chc.js";import"./iteratee-D13Y98hF.js";import"./isArguments-vyF_Ms_Q.js";import"./Cross-CQ34MOTv.js";import"./Rectangle-0pC1KsTs.js";import"./util-Dxo8gN5i.js";import"./Sector-DQpCaAMz.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
