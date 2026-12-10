import{r as A,R as t}from"./iframe-DpOk1uds.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-CzxibR_g.js";import{A as E}from"./AreaChart-0oYDIRtq.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DAVR5GWw.js";import{X as g}from"./XAxis-B4h1fUQb.js";import{Y as h}from"./YAxis-CHbjJZdP.js";import{A as a}from"./Area-D1VAkTnP.js";import{T as u}from"./Tooltip-CB29FzWT.js";import{R as k}from"./zIndexSlice-DfFZSuZ3.js";import{L as v}from"./Legend-b_tn0uLJ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bg0lOnn9.js";import"./resolveDefaultProps-DPKLeAfk.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CwjGIVdp.js";import"./redux-toolkit.esm-DaKARlXo.js";import"./index-dchfph7W.js";import"./index-QJBFeUJA.js";import"./polarAxisSelectors-C3pXNYe3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D8uuI8CH.js";import"./index-Dh9UWSjL.js";import"./renderedTicksSlice-BCXgF-Xm.js";import"./index-CkqLOhor.js";import"./fillDefinitions-Cw_ce5HI.js";import"./CartesianChart-uevzGr_y.js";import"./chartDataContext-BZW64Ujk.js";import"./CategoricalChart-VUpH8vDm.js";import"./CartesianAxis-DqFPhETo.js";import"./tags-1ets24TJ.js";import"./Layer-Bxtcgvwy.js";import"./Text-CPk6yvrQ.js";import"./ZIndexLayer-C2x6ttZZ.js";import"./Label-CFwP1wSj.js";import"./types-DWibARJ5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-REedQ_R5.js";import"./dataEntryStyles-CCLQ4_ti.js";import"./ActivePoints-BZ8kbjhg.js";import"./Dot-DenTnnrP.js";import"./activeStyles-DzrHxoPR.js";import"./useAnimationId-Dz-QwnEr.js";import"./Symbols-Cx-qYfjg.js";import"./symbol-CB4EnIrM.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-YYwGglj9.js";import"./ActiveShapeUtils-Bplg8ghV.js";import"./Curve-T1eAvDsE.js";import"./step-B4pZ8usb.js";import"./useEffectiveDataKey-lsKNUhT4.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DXts8bxc.js";import"./Rectangle-CsnSZN8d.js";import"./util-Dxo8gN5i.js";import"./Sector-DgyTxi9i.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
