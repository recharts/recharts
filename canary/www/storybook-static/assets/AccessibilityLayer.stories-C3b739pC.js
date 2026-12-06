import{r as A,R as t}from"./iframe-BV3uPq3Z.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-D6pAJoYh.js";import{A as E}from"./AreaChart-BL21smPx.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-xT9Vay_h.js";import{X as g}from"./XAxis-LupphGzb.js";import{Y as h}from"./YAxis-4L4OejKu.js";import{A as a}from"./Area-DmHnmbBn.js";import{T as u}from"./Tooltip-DE_3idNy.js";import{R as k}from"./zIndexSlice-DOGfxn9T.js";import{L as v}from"./Legend-CtQVFPxh.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DdufEpzM.js";import"./resolveDefaultProps-1RM_cW0V.js";import"./get-cmkoey9f.js";import"./axisSelectors-BlaCygCG.js";import"./redux-toolkit.esm-NLEvpZ5x.js";import"./index-Ch6ycLiO.js";import"./index-fewoIw0k.js";import"./polarAxisSelectors-DCU15e9B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BrHYtsGv.js";import"./index-D6OiTUF4.js";import"./index-BR_xgLs4.js";import"./renderedTicksSlice-DPJscTdZ.js";import"./index-q-WPP4U6.js";import"./fillDefinitions-DM11dGE_.js";import"./CartesianChart-DvW27bXR.js";import"./chartDataContext-DwguIrad.js";import"./CategoricalChart-BF4nUuRe.js";import"./CartesianAxis-BfZbT-m9.js";import"./Layer-v8FGsGER.js";import"./Text-CYeMfyDS.js";import"./ZIndexLayer-D6SPdl2O.js";import"./Label-Bcq65vzu.js";import"./types-NsiM-6Or.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CavP3Uii.js";import"./dataEntryStyles-BqnDYU2f.js";import"./ActivePoints-QL5PLtHp.js";import"./Dot-CvBtiTF2.js";import"./activeStyles-BvqS5Nop.js";import"./useAnimationId-fyBAxvoZ.js";import"./Symbols-3xEX52FK.js";import"./symbol-DDfQQwEI.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-brin6YPv.js";import"./ActiveShapeUtils-rQVSMS5d.js";import"./Curve-BU66ntO1.js";import"./step-DE_Gk9il.js";import"./useZoomAwareAnimation-BWn6OreW.js";import"./useEffectiveDataKey-CL8f3Iug.js";import"./getUniqPayload-BsJggR4O.js";import"./uniqBy-scdDexh5.js";import"./iteratee-DVFN373N.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DRAzooDd.js";import"./Rectangle-BWr6kj36.js";import"./util-Dxo8gN5i.js";import"./Sector-C6KDl97W.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
