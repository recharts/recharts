import{R as t}from"./iframe-BEGKlIO_.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-B0DSs-ud.js";import{R as l}from"./zIndexSlice-BRs4IkVV.js";import{C as x}from"./ComposedChart-DCsjzBIJ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DNMpnE9D.js";import{L as a}from"./Line-joCT26ZG.js";import{X as c}from"./XAxis-CVyMCMXl.js";import{T as g}from"./Tooltip-DoPFa_qB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BTGYkn_n.js";import"./get-DkFe6FfX.js";import"./Label-DFw6j8cP.js";import"./Text-MDDhyRnD.js";import"./ZIndexLayer-CRbkn2pL.js";import"./index-DIs7JlZ2.js";import"./index-BvSpe8L0.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-4kSV1V4i.js";import"./redux-toolkit.esm-BEjcD3TO.js";import"./axisSelectors-UFlVK4DI.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B7GHxSD3.js";import"./tags-1ets24TJ.js";import"./Layer-ChirSrg-.js";import"./types-BWgV5Wry.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B8oYNoSc.js";import"./index-CSIGRzoE.js";import"./index-PTKrsdJs.js";import"./RechartsWrapper-DNGuAdaw.js";import"./index-BUOJrhUK.js";import"./fillDefinitions-QaWzbXi4.js";import"./CartesianChart-zpjTkQpD.js";import"./chartDataContext-VsPL56Y4.js";import"./CategoricalChart-BjlcrSl1.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BMvQ898V.js";import"./Rectangle-B02pouTK.js";import"./useAnimationId-SA_uEYq1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DfJwJ4E3.js";import"./tooltipContext-srilM0sz.js";import"./ErrorBarContext-j_jS2hQr.js";import"./activeStyles-Dn5-kupk.js";import"./SetGraphicalItem-DJYrFsP4.js";import"./getZIndexFromUnknown-4nGLLTYP.js";import"./useEffectiveDataKey-B0joIjHg.js";import"./getRadiusAndStrokeWidthFromDot-DDUTU6hT.js";import"./Curve-CmCi8Ywo.js";import"./step-Cmiw8wbz.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dh9wk6Ln.js";import"./Dot-BCZGfuJW.js";import"./Symbols-AzPmKz60.js";import"./symbol-CXx8TY5v.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-07Lw4SAG.js";import"./Sector-XbDObNHc.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
