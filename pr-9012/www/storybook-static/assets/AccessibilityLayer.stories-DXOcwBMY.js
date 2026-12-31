import{r as A,R as t}from"./iframe-z-N5FoTh.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-dUjbhBHE.js";import{A as E}from"./AreaChart-yttqEn6H.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DBzugypR.js";import{X as g}from"./XAxis-Cq2fogIG.js";import{Y as h}from"./YAxis-DIyuiFSD.js";import{A as a}from"./Area-uBo1aN42.js";import{T as u}from"./Tooltip-Lh_Q1jAC.js";import{R as k}from"./zIndexSlice-C01ufXbS.js";import{L as v}from"./Legend-CQ7hsfs7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BMOsw3sA.js";import"./resolveDefaultProps-Cxar2PrJ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bcy7yY99.js";import"./redux-toolkit.esm-C2bbwy96.js";import"./index-uluSU5qz.js";import"./index-xznGYiZW.js";import"./viewport-CJxG_eJ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D7S2SSTY.js";import"./index-daAmCX3d.js";import"./renderedTicksSlice-Db6KQLyb.js";import"./index-MlA4Cygu.js";import"./fillDefinitions-lvOx3vCk.js";import"./CartesianChart-rDCX1P23.js";import"./chartDataContext-DijUh24x.js";import"./CategoricalChart-iXtuf1N1.js";import"./getTicks-Cl8N3B9a.js";import"./Text-QVoGuFaE.js";import"./ZIndexLayer-BO0QbjDj.js";import"./CartesianAxis-D9PeAp4D.js";import"./tags-1ets24TJ.js";import"./Layer-CIpNfUEi.js";import"./Label-D0imgaHU.js";import"./types-Cj_bNAEi.js";import"./zoomAnimationRegistry-BOsEYKF_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-BzgRpWJx.js";import"./ActivePoints-cNW3_IiF.js";import"./Dot-DQTzBgg2.js";import"./Symbols-BLfSDU5U.js";import"./symbol-CFBz9_fI.js";import"./path-BBMZd4YL.js";import"./activeStyles-B6VM__F-.js";import"./useAnimationId-C5dYQlM4.js";import"./SetGraphicalItem-DlkcxE41.js";import"./useIsDotOffScreen-CdUbKNc-.js";import"./ActiveShapeUtils-DMrd_lC8.js";import"./Curve-CsUGq8km.js";import"./step-COIDW1W6.js";import"./useEffectiveDataKey-XdPiB0hJ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DqbSLPQH.js";import"./Rectangle-BP1uudaI.js";import"./util-Dxo8gN5i.js";import"./Sector-CFtkBxMq.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
