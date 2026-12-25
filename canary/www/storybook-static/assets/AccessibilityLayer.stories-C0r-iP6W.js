import{r as A,R as t}from"./iframe-CnoVd_8e.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-BD3sdjm5.js";import{A as E}from"./AreaChart-DOSHu-nW.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Bng92OLr.js";import{X as g}from"./XAxis-CY_C3YBd.js";import{Y as h}from"./YAxis-jpFlTFqg.js";import{A as a}from"./Area-DTEwCE5d.js";import{T as u}from"./Tooltip-DERZBUdd.js";import{R as k}from"./zIndexSlice-Zsyf6swR.js";import{L as v}from"./Legend-CNW13s3b.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CrBt6PjW.js";import"./resolveDefaultProps-C7nEj3Xv.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DGvmxJ2s.js";import"./redux-toolkit.esm-DAu7biLL.js";import"./index-CAxsfznq.js";import"./index-B0TanY0E.js";import"./polarAxisSelectors-CQRc8i_v.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CnsImnS_.js";import"./index-JhRc-Dut.js";import"./renderedTicksSlice-mGaxcpmH.js";import"./index-CHGYsvNW.js";import"./fillDefinitions-CEDcx9Jm.js";import"./CartesianChart-CeYrP8L5.js";import"./chartDataContext-DGDwMPv6.js";import"./CategoricalChart-BY9KjObd.js";import"./CartesianAxis-u5isw9DY.js";import"./tags-1ets24TJ.js";import"./Layer-CqI3KvzE.js";import"./Text-D50O3KIC.js";import"./ZIndexLayer-XYclabAE.js";import"./Label-POoquyfE.js";import"./types-BgHvzLmR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-Oq3eRI_q.js";import"./ActivePoints-B72EnQq9.js";import"./Dot-BXU5_du2.js";import"./Symbols-ytnZ4V5N.js";import"./symbol-BuqHi4oJ.js";import"./path-BBMZd4YL.js";import"./activeStyles-BesdWYZG.js";import"./useAnimationId-3kdzpKml.js";import"./SetGraphicalItem-BjgLSmkp.js";import"./useIsDotOffScreen-C4pT0uZB.js";import"./ActiveShapeUtils-DJOdCboD.js";import"./Curve-CwToZ1LO.js";import"./step-BSTon0M6.js";import"./useEffectiveDataKey-G4F1w6ib.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D7rfhKLF.js";import"./Rectangle-6QG1om1V.js";import"./util-Dxo8gN5i.js";import"./Sector-Vj91b1v0.js";const St={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Yt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,Yt as __namedExportsOrder,St as default};
