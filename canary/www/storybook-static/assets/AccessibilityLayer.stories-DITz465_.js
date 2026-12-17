import{r as A,R as t}from"./iframe-P8ovW-_7.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DNROcSsp.js";import{A as E}from"./AreaChart-BwseEM51.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-DA50-rKP.js";import{X as g}from"./XAxis-DUPr5x5Q.js";import{Y as h}from"./YAxis-DAFuV79q.js";import{A as a}from"./Area-Ubgpu_Vu.js";import{T as u}from"./Tooltip-awHoojKJ.js";import{R as k}from"./zIndexSlice-mKppo-OL.js";import{L as v}from"./Legend-BdnLZE-t.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DUP1gual.js";import"./resolveDefaultProps-Dkz5wpj6.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C0BNGVLs.js";import"./redux-toolkit.esm-DR4kJMNV.js";import"./index-CodwTNbe.js";import"./index-x7ax77-B.js";import"./polarAxisSelectors-BoWy9YW3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Ch9uENXO.js";import"./index-CN0znjB6.js";import"./renderedTicksSlice-D4rKNl5g.js";import"./index-B3VeuVSS.js";import"./fillDefinitions-v8udK-mX.js";import"./CartesianChart-DLAVGbek.js";import"./chartDataContext-CAAsOZyQ.js";import"./CategoricalChart-Dou6nFdI.js";import"./CartesianAxis-C1UUB0s3.js";import"./tags-1ets24TJ.js";import"./Layer-BKBohMe5.js";import"./Text-D_PTffIw.js";import"./ZIndexLayer-Cr0fNRdm.js";import"./Label-efrstdxO.js";import"./types-ChVOpep4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-DF8W743d.js";import"./dataEntryStyles-fSTlXJHJ.js";import"./ActivePoints-BLc4ot4W.js";import"./Dot-DxiZ0UXu.js";import"./Symbols-9xSJn1_v.js";import"./symbol-Ckrif7dd.js";import"./path-BBMZd4YL.js";import"./activeStyles-Btme3yUx.js";import"./useAnimationId-D0XDwsB0.js";import"./SetGraphicalItem-BmHnZ3PX.js";import"./ActiveShapeUtils-bWKfjmYB.js";import"./Curve-BU6FQ8vc.js";import"./step-CmGqtx4F.js";import"./useEffectiveDataKey-B6Y2-BiT.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bcx2pP9m.js";import"./Rectangle-DrdrQ44-.js";import"./util-Dxo8gN5i.js";import"./Sector-ugwPruxd.js";const Rt={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},St=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
