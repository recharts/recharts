import{r as A,R as t}from"./iframe-ssB97VFy.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-Dkol53tm.js";import{C as l}from"./ComposedChart-dXAu67fD.js";import{A as E}from"./AreaChart-Setfgtli.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-kwOH49HA.js";import{X as g}from"./XAxis-DXICTPjs.js";import{Y as h}from"./YAxis-pi51liIP.js";import{A as a}from"./Area-zUcHJllI.js";import{T as u}from"./Tooltip-WMnJDMdS.js";import{R as k}from"./zIndexSlice-BkO4yXRr.js";import{L as v}from"./Legend-rcihW9h6.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-qpoBbeFm.js";import"./resolveDefaultProps-DcB6GwQ6.js";import"./get-cmkoey9f.js";import"./axisSelectors-B0pxib0x.js";import"./redux-toolkit.esm-Ds3ReRGE.js";import"./index-Bsi0CGWt.js";import"./index-Gd4s83dS.js";import"./polarAxisSelectors-yumvlOGB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CLxxagxu.js";import"./index-CW4bITkp.js";import"./index-D7LyjAzI.js";import"./renderedTicksSlice-BWDMZWGR.js";import"./index-B0XWVeAJ.js";import"./fillDefinitions-CH-m7UPh.js";import"./CartesianChart-DS-UIAog.js";import"./chartDataContext-C04wYlJL.js";import"./CategoricalChart-Dh8e4vAZ.js";import"./CartesianAxis-GzhIEFj6.js";import"./Layer-D_lzSiMM.js";import"./Text-E0iqMDcP.js";import"./ZIndexLayer-BuQWJSVb.js";import"./Label-qRv1ypnL.js";import"./types-z0NGm46m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-m3CWnTkh.js";import"./dataEntryStyles-CVmW7y1P.js";import"./ActivePoints-BFhNfsRA.js";import"./Dot-C26fYuiT.js";import"./activeStyles-QTzZtqU-.js";import"./useAnimationId-70lPX6YO.js";import"./Symbols-D_2zklx5.js";import"./symbol-CQ1aJk3H.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-81L1GKna.js";import"./ActiveShapeUtils-7rjTbeaE.js";import"./Curve-DXB4rF10.js";import"./step-C-eDu2Lk.js";import"./useZoomAwareAnimation-C-dun3rJ.js";import"./useEffectiveDataKey-BoqzQC4u.js";import"./getUniqPayload-Dkmna_kS.js";import"./uniqBy-p6M3qZpq.js";import"./iteratee-CbgUdRWp.js";import"./isArguments-D_mRQkS-.js";import"./Cross-C90Vz36B.js";import"./Rectangle-D85du6Ul.js";import"./util-Dxo8gN5i.js";import"./Sector-CDAJ-ZVc.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
