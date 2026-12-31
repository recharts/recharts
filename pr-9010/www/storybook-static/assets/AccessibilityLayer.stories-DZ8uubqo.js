import{r as A,R as t}from"./iframe-j5n-ak9P.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-CUYW2mVB.js";import{A as E}from"./AreaChart-C4hRzIGZ.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BO9EDjIK.js";import{X as g}from"./XAxis-dDi_e2KX.js";import{Y as h}from"./YAxis-BEi4Jyr9.js";import{A as a}from"./Area-BN19aV9u.js";import{T as u}from"./Tooltip-ClaFyKS3.js";import{R as k}from"./zIndexSlice-D2n8CObK.js";import{L as v}from"./Legend-CVcNoFmz.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bs5QDBv3.js";import"./resolveDefaultProps-Bvv4D0o9.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Xt7VOpWZ.js";import"./redux-toolkit.esm-CUW6cEsC.js";import"./index-DQcmNSVg.js";import"./index-8XruwyLN.js";import"./viewport-8JQ8Fcij.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-z_Z7oGU5.js";import"./index-DWIrUoCq.js";import"./renderedTicksSlice-DApC_M6d.js";import"./index-D7termeg.js";import"./fillDefinitions-DrfLNtVO.js";import"./CartesianChart-Dop_GBHj.js";import"./chartDataContext-MXTVVFKB.js";import"./CategoricalChart-C74Foe9t.js";import"./getTicks-CsCby9YI.js";import"./Text-CzD7_MoZ.js";import"./ZIndexLayer-DESt4Aik.js";import"./CartesianAxis-BjYXU0ht.js";import"./tags-1ets24TJ.js";import"./Layer-C5OIJZfB.js";import"./Label-bLvmB8OI.js";import"./types-DZYYsXib.js";import"./zoomAnimationRegistry-B0UNVgVE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-CkFgg4qA.js";import"./ActivePoints-DDYx1ivQ.js";import"./Dot-Dx_1VoSj.js";import"./Symbols-BFdBgD3x.js";import"./symbol-B5GTFl1l.js";import"./path-BBMZd4YL.js";import"./activeStyles-BDmvPcGm.js";import"./useAnimationId-dkHgVeLE.js";import"./SetGraphicalItem-C1HkTZ6i.js";import"./useIsDotOffScreen-Skh6yMkX.js";import"./ActiveShapeUtils-5eMEx_FC.js";import"./Curve-BHNGQ49Q.js";import"./step-DAb5xyMN.js";import"./useEffectiveDataKey-DK_apZri.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DlGzGiwK.js";import"./Rectangle-3hjFU0y1.js";import"./util-Dxo8gN5i.js";import"./Sector-BXiEb3eG.js";const Dt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Ft=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
