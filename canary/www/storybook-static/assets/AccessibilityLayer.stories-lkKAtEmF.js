import{r as A,R as t}from"./iframe-BaRx6ZwK.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DonGi1Je.js";import{A as E}from"./AreaChart-DFLhObCt.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BMtCdRvG.js";import{X as g}from"./XAxis-mI0sj2og.js";import{Y as h}from"./YAxis-ZMR7EMsE.js";import{A as a}from"./Area-dpvZBSRg.js";import{T as u}from"./Tooltip-B_vvAUnd.js";import{R as k}from"./zIndexSlice-BN87_-2t.js";import{L as v}from"./Legend-C-xktQAz.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D_TIVfdx.js";import"./resolveDefaultProps-qm-ezMFS.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DyIylT0q.js";import"./redux-toolkit.esm-RrZdwRSy.js";import"./index-CunurLVZ.js";import"./index-BLn5Si7Y.js";import"./viewport-CJ9WkdAr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDZzFUFe.js";import"./index-xzMTSm_G.js";import"./renderedTicksSlice-DxvTxaw4.js";import"./index-Bfupvw30.js";import"./fillDefinitions-BzufqRlG.js";import"./CartesianChart-c-uAMO8E.js";import"./chartDataContext-DZq14Ug2.js";import"./CategoricalChart-DN5jUtqv.js";import"./getTicks-Bn41qLfT.js";import"./Text-DcEbS7pH.js";import"./ZIndexLayer-Byk6c16N.js";import"./CartesianAxis-Dlb6eFeH.js";import"./tags-1ets24TJ.js";import"./Layer-bSMHThbB.js";import"./Label-dNitBKq2.js";import"./types-BnsDMhmR.js";import"./zoomAnimationRegistry-DsOlRBPG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-BFN6GuGX.js";import"./ActivePoints-Dark_1FK.js";import"./Dot-_86Ewb5u.js";import"./Symbols-CI-Zi1gx.js";import"./symbol-pAyW8xjT.js";import"./path-BBMZd4YL.js";import"./activeStyles-DFN_lzsr.js";import"./useAnimationId-DIS18GUB.js";import"./SetGraphicalItem-wfbPTRER.js";import"./useIsDotOffScreen-P8HQuxNt.js";import"./ActiveShapeUtils-BHVC7TUR.js";import"./Curve-CuBHxpnV.js";import"./step-EC3vJNue.js";import"./useEffectiveDataKey-CyObeTNQ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-1VhRyJMh.js";import"./Rectangle-B3i4Y1I9.js";import"./util-Dxo8gN5i.js";import"./Sector-JI1IEvEI.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
