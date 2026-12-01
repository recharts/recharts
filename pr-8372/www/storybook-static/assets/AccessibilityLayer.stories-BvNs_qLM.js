import{r as A,R as t}from"./iframe-BX2ZD4mp.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CZCIiHke.js";import{C as l}from"./ComposedChart-LV9K_67P.js";import{A as E}from"./AreaChart-CLDdaRg8.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Ck5WP0yk.js";import{X as g}from"./XAxis-AmWBgLB1.js";import{Y as h}from"./YAxis-BU9PATHF.js";import{A as a}from"./Area-BsRulrWO.js";import{T as u}from"./Tooltip-ftFKTTVn.js";import{R as k}from"./zIndexSlice-BN_gi9xu.js";import{L as v}from"./Legend-CRqim3Z7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CMQCIS6y.js";import"./resolveDefaultProps-Ckl2gF3b.js";import"./get-cmkoey9f.js";import"./axisSelectors-CsQZrfvO.js";import"./redux-toolkit.esm-C9HE3hkZ.js";import"./index-C47SkiGv.js";import"./index-hYho0v__.js";import"./polarAxisSelectors-B5kAouOf.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D-s8eyQz.js";import"./index-IPKqMXHS.js";import"./index-BMcMwIld.js";import"./renderedTicksSlice-DBQCfy28.js";import"./index-OagmzZf1.js";import"./fillDefinitions-ohKfjuOk.js";import"./CartesianChart-DveLmlw2.js";import"./chartDataContext-hFWYaYXT.js";import"./CategoricalChart-Bpvhs88v.js";import"./CartesianAxis-Cc1rPqN_.js";import"./Layer-DxbfBdLE.js";import"./Text-CkBQQ9Kt.js";import"./ZIndexLayer-bYmQLB8R.js";import"./Label-BWPuvbdi.js";import"./types-l7yq1VH0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CmNqd63L.js";import"./dataEntryStyles-DN-Vy3P0.js";import"./ActivePoints-ByUxeMjM.js";import"./Dot-D_rfGgo4.js";import"./activeStyles-DC-ctnWv.js";import"./useAnimationId-DO_e1tEN.js";import"./Symbols-DDMwFGVT.js";import"./symbol-CVo0cdSP.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-7po3ahPB.js";import"./ActiveShapeUtils-j8mKaFGe.js";import"./Curve-DH8ZhUR-.js";import"./step-Dmrw4-MQ.js";import"./useZoomAwareAnimation-DwbjZ91O.js";import"./useEffectiveDataKey-c90hFtLc.js";import"./getUniqPayload-CqmiDJKS.js";import"./uniqBy-UzWOPNRT.js";import"./iteratee-CL3BYdNt.js";import"./isArguments-D_mRQkS-.js";import"./Cross-zFAlEzNS.js";import"./Rectangle-TsvmTFQ6.js";import"./util-Dxo8gN5i.js";import"./Sector-GDfM2DIN.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
