import{r as A,R as t}from"./iframe-CzRqf1VG.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-CezZMhSK.js";import{A as E}from"./AreaChart-BNyCAjBc.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BJr_A6yj.js";import{X as g}from"./XAxis-BqdG6Bkk.js";import{Y as h}from"./YAxis-BTvRRjyM.js";import{A as a}from"./Area-DIF-V754.js";import{T as u}from"./Tooltip-DlSVz589.js";import{R as k}from"./zIndexSlice-dm2tYaTO.js";import{L as v}from"./Legend-Ce_yazq6.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-h-0P6gFS.js";import"./resolveDefaultProps-D24ogZDc.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C-0n85Li.js";import"./redux-toolkit.esm-CcU1rvlY.js";import"./index-CATk9euX.js";import"./index-G97c_3XR.js";import"./viewport-fiTXw5ds.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BVWQRdM2.js";import"./index-CfbmfIQm.js";import"./renderedTicksSlice-C0irHMiY.js";import"./index-aa8QseeC.js";import"./fillDefinitions-BHTBhBkJ.js";import"./CartesianChart-DmifJm7b.js";import"./chartDataContext-BSYWW9RP.js";import"./CategoricalChart-1mDvBA9Y.js";import"./getTicks-B8JcWAiP.js";import"./Text-BO1E4dF1.js";import"./ZIndexLayer-DhLhucrU.js";import"./CartesianAxis-BLSGureN.js";import"./tags-1ets24TJ.js";import"./Layer-D8nKJeCI.js";import"./Label-JEg1r5ST.js";import"./types-BDhzc4gc.js";import"./zoomAnimationRegistry-Dbtlsz0S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-8pdNPTLb.js";import"./ActivePoints-Dm4WoLW2.js";import"./Dot-B338owqj.js";import"./Symbols-MV7jYYQy.js";import"./symbol-DETzyOk2.js";import"./path-BBMZd4YL.js";import"./activeStyles-DI5P6US1.js";import"./useAnimationId-CCMTw3EL.js";import"./SetGraphicalItem-diJxBfLt.js";import"./useIsDotOffScreen-BamiRjJ8.js";import"./ActiveShapeUtils-CV6ow5jK.js";import"./Curve-DX1b1yVd.js";import"./step-BK1DSkvD.js";import"./useEffectiveDataKey-DQ_1PJF9.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BfL4gDDr.js";import"./Rectangle-4h1G0n0L.js";import"./util-Dxo8gN5i.js";import"./Sector-BlTwXIK4.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
