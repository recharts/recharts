import{R as t}from"./iframe-BnJJ8Iji.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D6zqgNs5.js";import{R as l}from"./zIndexSlice-CENcgDr2.js";import{C as x}from"./ComposedChart-FBEFrkYZ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B2fMfFf_.js";import{L as a}from"./Line-DgrtaWoB.js";import{X as c}from"./XAxis-BO7vRLI-.js";import{T as g}from"./Tooltip-BAP9p_DY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CmQedjP_.js";import"./get-DkFe6FfX.js";import"./Label-Cuj5g3A7.js";import"./Text-VUzLy_Dq.js";import"./ZIndexLayer-BInWz2hr.js";import"./index-0wNA3Fk1.js";import"./index-hGn6SgWX.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-u7xaUeWH.js";import"./redux-toolkit.esm--ASu6Mig.js";import"./axisSelectors-TfA_qF9l.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CEIF4qc5.js";import"./tags-1ets24TJ.js";import"./Layer-DZl0RKEY.js";import"./types-agFF42PZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-qft88Z-T.js";import"./index-MDHKQOys.js";import"./index-Dyb-_-3c.js";import"./RechartsWrapper-BCgihKoP.js";import"./index-Cvo1sQvN.js";import"./fillDefinitions-XUPI8Ap7.js";import"./CartesianChart-BwGDQ9UD.js";import"./chartDataContext--KVldys1.js";import"./CategoricalChart-BN4vmX-M.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cd7pkLYv.js";import"./Rectangle-caZ1CS9z.js";import"./useAnimationId-D40lqvN6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DpDdOZzO.js";import"./tooltipContext-BHhW3K-J.js";import"./ErrorBarContext-BnOmNvFR.js";import"./activeStyles-B7OZnsm3.js";import"./SetGraphicalItem-CJMOAJph.js";import"./getZIndexFromUnknown-BTQ4J_rM.js";import"./useEffectiveDataKey-DwQjcZwW.js";import"./getMaxDotSize-7Lr4qrC4.js";import"./Curve-CHeFb_z3.js";import"./step-_6DELxK3.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BJgc9Ydq.js";import"./Dot-DEdjkNSV.js";import"./Symbols-CaHC4tBY.js";import"./symbol-D_7ZXiQn.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CdL7pt2k.js";import"./Sector-ByGLZSMS.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
