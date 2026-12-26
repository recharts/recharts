import{r as A,R as t}from"./iframe-BLshPbUe.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-B2MPJo8i.js";import{A as E}from"./AreaChart-vr8tAHLA.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Cz3rrol0.js";import{X as g}from"./XAxis-UEiETIgz.js";import{Y as h}from"./YAxis-D_wW-N1d.js";import{A as a}from"./Area-C9DEx6xV.js";import{T as u}from"./Tooltip-DOy7ABHY.js";import{R as k}from"./zIndexSlice-DBHjarMw.js";import{L as v}from"./Legend-B3PMWUhe.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-VGui9LlZ.js";import"./resolveDefaultProps-BUxpMbBo.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bw8Rxqew.js";import"./redux-toolkit.esm-BlE1bh-7.js";import"./index-DAHkcMbD.js";import"./index-7kK9BJ-G.js";import"./polarAxisSelectors-DG7qWJhz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CB2lyroi.js";import"./index-BmVAm137.js";import"./renderedTicksSlice-Dk2yr3c4.js";import"./index-CVOaKp7R.js";import"./fillDefinitions-BXs9Z_mN.js";import"./CartesianChart-Bcotk8SQ.js";import"./chartDataContext-j8ZlabqU.js";import"./CategoricalChart-yDMIRz-F.js";import"./CartesianAxis-7FgrTZOG.js";import"./tags-1ets24TJ.js";import"./Layer-DEH8wEnT.js";import"./Text-BEhXQO_G.js";import"./ZIndexLayer-BzIiOppS.js";import"./Label-BX_3bX4M.js";import"./types-BdDtt8Do.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-DdGT_MXF.js";import"./ActivePoints-Dll_zI2A.js";import"./Dot-BF7i82of.js";import"./Symbols-BMCAUsH5.js";import"./symbol-BUQhU5n2.js";import"./path-BBMZd4YL.js";import"./activeStyles-R96R_Efz.js";import"./useAnimationId-rLmIECDz.js";import"./SetGraphicalItem-DvWpzov6.js";import"./useIsDotOffScreen-COr-prAn.js";import"./zoomAnimationRegistry-BIesrxGp.js";import"./ActiveShapeUtils-DJPa055z.js";import"./Curve-C75BX6TU.js";import"./step-DMsjK38h.js";import"./useEffectiveDataKey-J8un6go4.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BCAZ-HaL.js";import"./Rectangle-C87siYCy.js";import"./util-Dxo8gN5i.js";import"./Sector-B8tJeD9z.js";const Yt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Dt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
