import{r as A,R as t}from"./iframe-A-foZta4.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-C-lKyt-r.js";import{A as E}from"./AreaChart-KoPNnDu8.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-qgLRxpFo.js";import{X as g}from"./XAxis-DlAptGka.js";import{Y as h}from"./YAxis-D7GJ44fm.js";import{A as a}from"./Area-CXtjp5c8.js";import{T as u}from"./Tooltip-DZENwYTH.js";import{R as k}from"./zIndexSlice-C5qbPKzZ.js";import{L as v}from"./Legend-GysJckY7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-yoyIfqnz.js";import"./resolveDefaultProps-BGnmI2y3.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BaRNDyuJ.js";import"./redux-toolkit.esm-o1XZ-uQ8.js";import"./index-3E39IIjm.js";import"./index-Cpt_Cdkb.js";import"./polarAxisSelectors-CYq6Onjv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D9Tuf-qP.js";import"./index-Bj7HWga0.js";import"./renderedTicksSlice-CL0s9C_d.js";import"./index-BJaUbOTx.js";import"./fillDefinitions-BCXSagno.js";import"./CartesianChart-DDP13SYN.js";import"./chartDataContext-D8h7tiPx.js";import"./CategoricalChart-B0AI6LQ8.js";import"./CartesianAxis-DDa77Ydo.js";import"./tags-1ets24TJ.js";import"./Layer--ZX55jr7.js";import"./Text-DEPkMtKQ.js";import"./ZIndexLayer-CxCwf7TH.js";import"./Label-wBjqI8hd.js";import"./types-V-ms4sQE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-699FVeGr.js";import"./dataEntryStyles-DEvbnSqt.js";import"./ActivePoints-DIV9-T5x.js";import"./Dot-DsA6kBOn.js";import"./activeStyles-B501Fqla.js";import"./useAnimationId-Dd1KTuBe.js";import"./Symbols-DVB3KGbt.js";import"./symbol-Bs5H7Cl7.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BYtf4k54.js";import"./ActiveShapeUtils-DRBTVhoK.js";import"./Curve-BdgdtXfk.js";import"./step-B9XlgjqW.js";import"./useEffectiveDataKey-D_Pzn0Hy.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Ch58jAkn.js";import"./Rectangle-B6BFMXpZ.js";import"./util-Dxo8gN5i.js";import"./Sector-CNXfMNnj.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
