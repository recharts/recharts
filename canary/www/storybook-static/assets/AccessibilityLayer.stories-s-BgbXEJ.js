import{r as A,R as t}from"./iframe-CWjVr7l_.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-B-m8Gamd.js";import{A as E}from"./AreaChart-4HPA7nN_.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BkQk_79z.js";import{X as g}from"./XAxis-CHi5ekFs.js";import{Y as h}from"./YAxis-ByV81AyM.js";import{A as a}from"./Area-C7xuS9sF.js";import{T as u}from"./Tooltip-AHEFAuaX.js";import{R as k}from"./zIndexSlice-LUCFNnCC.js";import{L as v}from"./Legend-Bnv-eGxR.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-vGNaY4Hp.js";import"./resolveDefaultProps-BgJGGReE.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DUEtrX9Q.js";import"./redux-toolkit.esm-C70gdhA1.js";import"./index-CpH99_Gg.js";import"./index-fE5nEKXr.js";import"./polarAxisSelectors-7mJ5z8zk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DmwdfZc5.js";import"./index-3SCA_rO6.js";import"./renderedTicksSlice-C2AAv-yn.js";import"./index-DWDk6xIB.js";import"./fillDefinitions-DnDJUVZY.js";import"./CartesianChart-BRFxclVy.js";import"./chartDataContext-CqJ3cnH6.js";import"./CategoricalChart-Bo-PX7e6.js";import"./CartesianAxis-DFDTalf4.js";import"./tags-1ets24TJ.js";import"./Layer-BoITS_QW.js";import"./Text-HBgwxXhs.js";import"./ZIndexLayer-DHBlbpOr.js";import"./Label-DpLIr8P3.js";import"./types-SneHRM8y.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-DH7urLEB.js";import"./dataEntryStyles-DTlpnaDM.js";import"./ActivePoints-C6saoBqA.js";import"./Dot-Duwp9Qcj.js";import"./Symbols-DGrGF2s2.js";import"./symbol-Bufh0qwT.js";import"./path-BBMZd4YL.js";import"./activeStyles-DcW322SJ.js";import"./useAnimationId-D2AlrX-O.js";import"./SetGraphicalItem-CTy48YJ3.js";import"./ActiveShapeUtils-CK5zJ2OX.js";import"./Curve-B5e8-bVQ.js";import"./step-BdR8RYWn.js";import"./useEffectiveDataKey-DDQg_H61.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DjCTBvfw.js";import"./Rectangle-DJSy_Z3J.js";import"./util-Dxo8gN5i.js";import"./Sector-O0Qy6bD8.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
