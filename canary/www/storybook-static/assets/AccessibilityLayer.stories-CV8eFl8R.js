import{r as A,R as t}from"./iframe-DZINKfPY.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-nBkPtqyJ.js";import{C as l}from"./ComposedChart-BdIEGLkQ.js";import{A as E}from"./AreaChart-Dx07hEDU.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-XnwMG5sb.js";import{X as g}from"./XAxis-CqQUz6SE.js";import{Y as h}from"./YAxis-Bgb9ij7T.js";import{A as a}from"./Area-DAOqRWe4.js";import{T as u}from"./Tooltip-B16pBbIc.js";import{R as k}from"./zIndexSlice-CFaVavg0.js";import{L as v}from"./Legend-CwLZmuyA.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BUR_mbAO.js";import"./resolveDefaultProps-x2m14igr.js";import"./get-DleaNqK5.js";import"./axisSelectors-BH6mfSLi.js";import"./redux-toolkit.esm-s_TalxOt.js";import"./index-Qs4YxE0o.js";import"./index-Df4IvVd9.js";import"./polarAxisSelectors-BnZAt-6F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D0TIAMDo.js";import"./index-fvwtUHQH.js";import"./renderedTicksSlice-kaiLoZE8.js";import"./index-CHouF2X6.js";import"./fillDefinitions-BVZWrUf4.js";import"./CartesianChart-CIwHkm9F.js";import"./chartDataContext-DRlG8uud.js";import"./CategoricalChart-BDXGPVLM.js";import"./CartesianAxis-D-kaDzjn.js";import"./Layer-CfD2Veag.js";import"./Text-D5gzQGih.js";import"./ZIndexLayer-BiHjJTQe.js";import"./Label-BeKYLepr.js";import"./types-D1Qu4GYC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getRadiusAndStrokeWidthFromDot-X59xC1xQ.js";import"./dataEntryStyles-sPy5urH7.js";import"./ActivePoints-C3wInPU8.js";import"./Dot-I8h6-HFA.js";import"./activeStyles-5_EzUruF.js";import"./useAnimationId-CoFmrZej.js";import"./Symbols-B2FvqL9D.js";import"./symbol-fpNLalrN.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DbD8APbb.js";import"./ActiveShapeUtils-Bb8xpV0p.js";import"./Curve-C4eU2pjP.js";import"./step-DJZztBOO.js";import"./useZoomAwareAnimation-D_1YHVO0.js";import"./useEffectiveDataKey-CsRoPRzI.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BUoQdfuU.js";import"./Rectangle-DHn47sG-.js";import"./util-Dxo8gN5i.js";import"./Sector-CoONKc47.js";const St={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Yt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};export{o as AccessibleWithButton,r as AreaChartWithAccessibilityLayer,Yt as __namedExportsOrder,St as default};
