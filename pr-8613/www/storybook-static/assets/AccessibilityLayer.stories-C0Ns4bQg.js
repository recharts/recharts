import{r as A,R as t}from"./iframe-WHuGg4QS.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-Bmzj4sDX.js";import{A as E}from"./AreaChart-JEUzW-J9.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DtxO3GdD.js";import{X as g}from"./XAxis-BP9aWlR5.js";import{Y as h}from"./YAxis-5fPQZa04.js";import{A as a}from"./Area-iMIN3flA.js";import{T as u}from"./Tooltip-B4vb_tj1.js";import{R as k}from"./zIndexSlice-D_tiV5-q.js";import{L as v}from"./Legend-ZnUC2Wqg.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-66mheBVT.js";import"./resolveDefaultProps-C_XtR5Fr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DR0ruiCM.js";import"./redux-toolkit.esm-BlbjF4vA.js";import"./index-DIgoQJns.js";import"./index-C_-PsupT.js";import"./polarAxisSelectors-CsReARWv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DchZkuYb.js";import"./index-tCeSwZ6b.js";import"./renderedTicksSlice-B3f4i-om.js";import"./index-Biqn7XbZ.js";import"./fillDefinitions-NNrE-bMk.js";import"./CartesianChart-DQ9Vbg-y.js";import"./chartDataContext-D9Re66ut.js";import"./CategoricalChart-C8vhlpJ5.js";import"./CartesianAxis-DSG24zdT.js";import"./tags-1ets24TJ.js";import"./Layer-wrJxqWuL.js";import"./Text-CSLmthBY.js";import"./ZIndexLayer-aR06lx_A.js";import"./Label-5zU7Azc_.js";import"./types-Dbzjnqxx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-DkzDFgzh.js";import"./dataEntryStyles-Y8LDjCDH.js";import"./ActivePoints-CpqEpX4d.js";import"./Dot-DASRVJFR.js";import"./Symbols-Cu2xwjUW.js";import"./symbol-B8H-kT6z.js";import"./path-BBMZd4YL.js";import"./activeStyles-Ch2bUICg.js";import"./useAnimationId-CLVDFogi.js";import"./SetGraphicalItem-FS42cE3p.js";import"./ActiveShapeUtils-DVaixMwW.js";import"./Curve-BXxi5ige.js";import"./step-C0eLNTWA.js";import"./useEffectiveDataKey-JsGbYMSw.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C7qe1HP2.js";import"./Rectangle-CCk99vxU.js";import"./util-Dxo8gN5i.js";import"./Sector-n2ZjQHgP.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
