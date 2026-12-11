import{R as t}from"./iframe-25SgtaQ2.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-dGtGqDJA.js";import{R as l}from"./zIndexSlice-C7M5reVY.js";import{C as x}from"./ComposedChart-BQtw_qhC.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DL_-FRqo.js";import{L as a}from"./Line-Dq5IQ9_3.js";import{X as c}from"./XAxis-BdN7Qk1B.js";import{T as g}from"./Tooltip-BvYk54dU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-UBoi2Sg8.js";import"./get-DkFe6FfX.js";import"./Label-Cm87CCdn.js";import"./Text-Cgcw9N4w.js";import"./ZIndexLayer-BSlcqeak.js";import"./index-B-EcK09u.js";import"./index-C1HO_YY8.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Csc4DKL_.js";import"./redux-toolkit.esm-C45XkcTN.js";import"./axisSelectors-B8qBnDiG.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D5xGIPAL.js";import"./tags-1ets24TJ.js";import"./Layer-CiCD1wu9.js";import"./types-DysfE8QQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DMAbPBe3.js";import"./index-j5TH2vaA.js";import"./index-Cd1QIUbL.js";import"./RechartsWrapper-Dbo5sz8r.js";import"./index-kXpQY95D.js";import"./fillDefinitions-PFf30y5w.js";import"./CartesianChart-w3QAO7oW.js";import"./chartDataContext-B1nrqHdl.js";import"./CategoricalChart-DxOYunwh.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CzLMzSWp.js";import"./Rectangle-CDaFSmd3.js";import"./useAnimationId-BGhdQ1FH.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D6QA4XHr.js";import"./tooltipContext-BqQ5angM.js";import"./ErrorBarContext-BCHP93Ye.js";import"./activeStyles-Dh1XJVdb.js";import"./SetGraphicalItem-7hn-H4aM.js";import"./getZIndexFromUnknown-4TpvMA89.js";import"./useEffectiveDataKey-BAHiNkwc.js";import"./getRadiusAndStrokeWidthFromDot-WgIkWlxQ.js";import"./Curve-CG5AexMU.js";import"./step-CKqQwnZo.js";import"./path-BBMZd4YL.js";import"./ActivePoints-roKruvn3.js";import"./Dot-jpDm161s.js";import"./Symbols-D3qEqDrP.js";import"./symbol-C12ysa3o.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-wqlsSkk8.js";import"./Sector-BU3N_yrW.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
