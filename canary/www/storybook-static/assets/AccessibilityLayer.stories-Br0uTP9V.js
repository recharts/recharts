import{r as A,R as t}from"./iframe-ClX35Nu5.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-_8_SzoJe.js";import{A as E}from"./AreaChart-DaIjsuy0.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-CPKcKVKJ.js";import{X as g}from"./XAxis-BKoI_e0d.js";import{Y as h}from"./YAxis-DK6anhk5.js";import{A as a}from"./Area-9gYqyNrC.js";import{T as u}from"./Tooltip-B8-37V4Y.js";import{R as k}from"./zIndexSlice-CUJE7nsN.js";import{L as v}from"./Legend-4V_tPMo-.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C_f3Af8f.js";import"./resolveDefaultProps-DlwifkcA.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BlwzMN7F.js";import"./redux-toolkit.esm-CacGhokq.js";import"./index-BeswcyzT.js";import"./index-Ds1Dnrj7.js";import"./polarAxisSelectors-DZeHLFMu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CdQuslZb.js";import"./index-iN5nJ9rG.js";import"./renderedTicksSlice-CrZcw6wH.js";import"./index-rQt431HZ.js";import"./fillDefinitions-CvjMGEQC.js";import"./CartesianChart-DbeFDeVg.js";import"./chartDataContext-B-_r-Vbc.js";import"./CategoricalChart-DbLeSSUK.js";import"./CartesianAxis-DeejLAoV.js";import"./tags-1ets24TJ.js";import"./Layer-C6C8hmBo.js";import"./Text-DxwfobxP.js";import"./ZIndexLayer-BIpvPnBj.js";import"./Label-DW3k57zF.js";import"./types-Tc-MF5n4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-vcX5aPQu.js";import"./dataEntryStyles-CqNdPkrd.js";import"./ActivePoints-W8wkme-8.js";import"./Dot-Bj3iD8-d.js";import"./activeStyles-CImhq_E_.js";import"./useAnimationId-pU69YRhs.js";import"./Symbols-BSfMVZMt.js";import"./symbol-tmM5dlMv.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DJLPo_qJ.js";import"./ActiveShapeUtils-DYUQDpCg.js";import"./Curve-DEilwZCE.js";import"./step-DM5cAVeL.js";import"./useEffectiveDataKey-CArB_Ujp.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Y-R5y4ty.js";import"./Rectangle-tg0fhyje.js";import"./util-Dxo8gN5i.js";import"./Sector-DZP1acpV.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
