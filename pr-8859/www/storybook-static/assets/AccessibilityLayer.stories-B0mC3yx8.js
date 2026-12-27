import{r as A,R as t}from"./iframe-ByZRKe2t.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DTkveEUl.js";import{A as E}from"./AreaChart-DmNiYsLL.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-Iqps31CE.js";import{X as g}from"./XAxis-ia2Vx7qP.js";import{Y as h}from"./YAxis-ClKdpPPX.js";import{A as a}from"./Area-DJCFKwJ3.js";import{T as u}from"./Tooltip-BV9W0Fte.js";import{R as k}from"./zIndexSlice-BI763qeY.js";import{L as v}from"./Legend-GG90I1z4.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C_LVT2Dw.js";import"./resolveDefaultProps-DzJe5H0G.js";import"./get-DkFe6FfX.js";import"./axisSelectors-_X81CmoR.js";import"./redux-toolkit.esm-BonSsmvG.js";import"./index-CVpX0tUM.js";import"./index-DnUNRZTF.js";import"./viewport-ZEgbgYoS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CvQmq-62.js";import"./index-DMqk9Ude.js";import"./renderedTicksSlice-BlRDP4sW.js";import"./index-CtKVFtXY.js";import"./fillDefinitions-PBnQ_QdS.js";import"./CartesianChart-CuWjXuhH.js";import"./chartDataContext-Cu69_zy9.js";import"./CategoricalChart-DO7Anvfd.js";import"./getTicks-Dp7ydBjM.js";import"./Text-BZRbid5O.js";import"./ZIndexLayer-Cr1cPCjx.js";import"./CartesianAxis-5zfA59SD.js";import"./tags-1ets24TJ.js";import"./Layer-BvF49DIU.js";import"./Label-slJTpkZW.js";import"./types-KOVht2dx.js";import"./zoomAnimationRegistry-Jfqeb_9O.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-pDBEJZNW.js";import"./ActivePoints-C8cIWNiS.js";import"./Dot-CT3b2GAO.js";import"./Symbols-HOdev2to.js";import"./symbol-DGb7d8nr.js";import"./path-BBMZd4YL.js";import"./activeStyles-CxywsuGm.js";import"./useAnimationId-U8vWybuk.js";import"./SetGraphicalItem-DAZGnv-c.js";import"./useIsDotOffScreen-DS_0dLJ4.js";import"./ActiveShapeUtils-DCDWshdd.js";import"./Curve-271_bd5_.js";import"./step-ejeYM7Wn.js";import"./useEffectiveDataKey-BC966VES.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-tsb-vkRN.js";import"./Rectangle-QQQE_Mjy.js";import"./util-Dxo8gN5i.js";import"./Sector-DjO3Atu-.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
