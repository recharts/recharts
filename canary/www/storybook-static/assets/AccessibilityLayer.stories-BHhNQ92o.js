import{r as A,R as t}from"./iframe-_oN8qlaB.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-Cap1zUfG.js";import{A as E}from"./AreaChart-EyIDMQe6.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-pzVhcQE_.js";import{X as g}from"./XAxis-ChzXB6tm.js";import{Y as h}from"./YAxis-CpMl2luH.js";import{A as a}from"./Area-kJSyqNcc.js";import{T as u}from"./Tooltip-tH_D71fW.js";import{R as k}from"./zIndexSlice-LAgLZdiR.js";import{L as v}from"./Legend-B3Hxwa6g.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DT2oHoSx.js";import"./resolveDefaultProps-DocPyE7Q.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CLEpDDXY.js";import"./redux-toolkit.esm-CwZe3eP1.js";import"./index-b23Wh1EV.js";import"./index-0gpxMmIP.js";import"./polarAxisSelectors-BPAvvJzR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cr7xkzwZ.js";import"./index-CW_ENX0d.js";import"./renderedTicksSlice-B3Zxu1sT.js";import"./index-BVSr5jNx.js";import"./fillDefinitions-DkeiImhb.js";import"./CartesianChart-CJOENLQc.js";import"./chartDataContext-HwIfxLnI.js";import"./CategoricalChart-BT2t0eFf.js";import"./CartesianAxis-DyB1Prdt.js";import"./tags-1ets24TJ.js";import"./Layer-CIBOJv0k.js";import"./Text-CakVWRzC.js";import"./ZIndexLayer-CY1z7_7O.js";import"./Label-BVTTU7QA.js";import"./types-DFuaj5TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-CeDcLJgh.js";import"./dataEntryStyles-DgLzIJCz.js";import"./ActivePoints-BIYLXNHh.js";import"./Dot-BPdSwiz_.js";import"./Symbols-Bvjy6RRl.js";import"./symbol-JpOCX-wa.js";import"./path-BBMZd4YL.js";import"./activeStyles-BSYtPPK3.js";import"./useAnimationId-DjQ-Y_M9.js";import"./SetGraphicalItem-CGbnwWOp.js";import"./ActiveShapeUtils-DarHKRA6.js";import"./Curve-BhaN-skt.js";import"./step-DH6x52OP.js";import"./useEffectiveDataKey-G-UwKv1Q.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DcmRXdab.js";import"./Rectangle-D2Pq2-2S.js";import"./util-Dxo8gN5i.js";import"./Sector-B0lS38Il.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
