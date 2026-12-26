import{r as A,R as t}from"./iframe-DDnBJdyt.js";import{g as f}from"./utils-ePvtT4un.js";import{C}from"./ComposedChartArgs-BiM_V2B8.js";import{C as l}from"./ComposedChart-DXeL4ArX.js";import{A as E}from"./AreaChart-BzuYtP85.js";import{p as d}from"./Page-Cj8EiXz7.js";import{C as b}from"./CartesianGrid-BCHWCDHY.js";import{X as g}from"./XAxis-B_7tPDxR.js";import{Y as h}from"./YAxis-CigkocWU.js";import{A as a}from"./Area-DBWwBaqu.js";import{T as u}from"./Tooltip-yekM6Pvv.js";import{R as k}from"./zIndexSlice-BZafZpXO.js";import{L as v}from"./Legend-C5Wwmw1_.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CD4HEhsw.js";import"./resolveDefaultProps-Db3tlTJ7.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B913dJTT.js";import"./redux-toolkit.esm-Cmq3eQcD.js";import"./index-DDeHtpXL.js";import"./index-C4SwMi78.js";import"./polarAxisSelectors-E5k9Tjjd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D5AeoFKi.js";import"./index-i_9K6O37.js";import"./renderedTicksSlice-B8M8u-2J.js";import"./index-D8HuYC4Z.js";import"./fillDefinitions-C8--sTLV.js";import"./CartesianChart-BeIs-PiH.js";import"./chartDataContext-B1Lz6mnZ.js";import"./CategoricalChart-DIiZQpWY.js";import"./CartesianAxis-YnbFD78E.js";import"./tags-1ets24TJ.js";import"./Layer-DjeBJfUH.js";import"./Text-zIzAReTy.js";import"./ZIndexLayer-BAsnRyH1.js";import"./Label-kZlu69Pg.js";import"./types-Dti_dhAI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-D-_hT1Xz.js";import"./ActivePoints-CHO-UNRm.js";import"./Dot-BO4iDfP8.js";import"./Symbols-D_--MT1G.js";import"./symbol-tAB85LL4.js";import"./path-BBMZd4YL.js";import"./activeStyles-CGSV1-_s.js";import"./useAnimationId-YR0IGV1q.js";import"./SetGraphicalItem-95iwNE9T.js";import"./useIsDotOffScreen-DCrWBP34.js";import"./ActiveShapeUtils-CDIG-M-7.js";import"./Curve-B4N2cm69.js";import"./step-CLq9zs3l.js";import"./useEffectiveDataKey-CgW-z5IC.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CQDj7A4_.js";import"./Rectangle-CBuf10sL.js";import"./util-Dxo8gN5i.js";import"./Sector-D2ALhBiw.js";const St={component:l},r={render:e=>t.createElement(k,{width:"100%",height:300},t.createElement(l,{margin:{top:20,right:20,bottom:20,left:20},data:d},t.createElement(a,{isAnimationActive:!1,dataKey:"uv",...e}),t.createElement(v,null),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(u,null))),args:f(C),parameters:{docs:{description:{story:"You can tab to this chart. From there, you can use the arrow keys to navigate along the chart."}}}},o={render:()=>{const[e,y]=A.useState(!0);return t.createElement("div",null,t.createElement("button",{type:"button",onClick:()=>y(!e)},"Toggle Tooltip"),t.createElement(E,{width:500,height:400,data:d,margin:{top:10,right:30,left:0,bottom:0}},t.createElement(b,{strokeDasharray:"3 3"}),t.createElement(g,{dataKey:"name"}),t.createElement(h,null),t.createElement(a,{type:"monotone",dataKey:"uv",stackId:"1",stroke:"#8884d8",fill:"#8884d8"}),t.createElement(a,{type:"monotone",dataKey:"pv",stackId:"1",stroke:"#82ca9d",fill:"#82ca9d"}),t.createElement(a,{type:"monotone",dataKey:"amt",stackId:"1",stroke:"#ffc658",fill:"#ffc658"}),e&&t.createElement(u,null)))},args:{}},Yt=["AreaChartWithAccessibilityLayer","AccessibleWithButton"];var n,i,m;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
