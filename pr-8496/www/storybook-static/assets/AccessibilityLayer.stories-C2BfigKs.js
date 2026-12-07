import{r as A,R as t}from"./iframe-BYUfLjyj.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-CNVriYxA.js";import{C as l}from"./ComposedChart-aOT2h0kh.js";import{A as E}from"./AreaChart-Bh44wGMd.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-D_cLA4r-.js";import{X as g}from"./XAxis-DdsgX-yN.js";import{Y as h}from"./YAxis-CtaOS6vh.js";import{A as a}from"./Area-30PTt7m4.js";import{T as u}from"./Tooltip-CFcZ5Emd.js";import{R as k}from"./zIndexSlice-DHUcW_0z.js";import{L as v}from"./Legend-Fax4Y27d.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-z_y-i9Pw.js";import"./resolveDefaultProps-CLpVehjd.js";import"./get-cmkoey9f.js";import"./axisSelectors-DdUPMYju.js";import"./redux-toolkit.esm-CTW9FCWn.js";import"./index-BkCJFHPz.js";import"./index-C-yXQy62.js";import"./polarAxisSelectors-C4OGkbm_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJIVmE5T.js";import"./index-LpMmYhHB.js";import"./index-rV_ke-HA.js";import"./renderedTicksSlice-CsQ0kVd-.js";import"./index-BI3cGBnK.js";import"./fillDefinitions-B_honxpH.js";import"./CartesianChart-DTytTUQb.js";import"./chartDataContext-iBSGJXlN.js";import"./CategoricalChart-BljC2ufw.js";import"./CartesianAxis-D9iC_vBI.js";import"./Layer-BPXormFX.js";import"./Text-CSeuahba.js";import"./ZIndexLayer-CvItCfrE.js";import"./Label-NNVlpoJR.js";import"./types-h3-36z1l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-Be68CDte.js";import"./dataEntryStyles-Drv34zzT.js";import"./ActivePoints-DGV42ruu.js";import"./Dot-CbRs47BR.js";import"./activeStyles-D9OlQ61l.js";import"./useAnimationId-D2UAMXXJ.js";import"./Symbols-AtdqkDXX.js";import"./symbol-BXoSTjhG.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DjtqkGQ0.js";import"./ActiveShapeUtils-76HuZeFc.js";import"./Curve-B7MOpXYA.js";import"./step-CgVatbTV.js";import"./useZoomAwareAnimation-BvzuNGgF.js";import"./useEffectiveDataKey-BF4Mp5PQ.js";import"./getUniqPayload-CBNXSx_Q.js";import"./uniqBy-C37Ll_6r.js";import"./iteratee-DRqNqpl1.js";import"./isArguments-D_mRQkS-.js";import"./Cross-Ddg053wP.js";import"./Rectangle-XU2ToEtv.js";import"./util-Dxo8gN5i.js";import"./Sector-BNmDDU3p.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
