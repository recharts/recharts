import{R as t}from"./iframe-DzctL-io.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BdsbTlN6.js";import{R as l}from"./zIndexSlice-C_CcjPbz.js";import{C as x}from"./ComposedChart-CV_rZOAG.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-oUZAt8aw.js";import{L as a}from"./Line-C1awWJYe.js";import{X as c}from"./XAxis-CtmcOFYI.js";import{T as g}from"./Tooltip-BUKoov9m.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CQwXoPmg.js";import"./get-CjriyByo.js";import"./Label-DBnD10yb.js";import"./Text-CLM2iP5Z.js";import"./ZIndexLayer-fXqm8S09.js";import"./index-BvpAkJXW.js";import"./index-BgCwlXEI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-khRYpj_3.js";import"./redux-toolkit.esm-Cm_VK35t.js";import"./axisSelectors-Bv8VGyNb.js";import"./diverging-foMpXXTb.js";import"./CartesianAxis-CnodBHim.js";import"./Layer-BjkMlBdU.js";import"./types-BOyOGi4v.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B7uu4mDL.js";import"./index-BSgjLP64.js";import"./index-KwPuOxaG.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-Bp7cqU54.js";import"./index-BJL6DVaV.js";import"./fillDefinitions-SOwDLjci.js";import"./CartesianChart-DaGHullx.js";import"./chartDataContext-BgUXdIod.js";import"./CategoricalChart-iAiyPvwz.js";import"./dataEntryStyles-Dd-j8I0z.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-n7MfmOib.js";import"./useAnimationId-CT3wDPUa.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DNBdLUJk.js";import"./tooltipContext-Cf0P0G1O.js";import"./ErrorBarContext-FR7Zbupw.js";import"./activeStyles-Da3uI_4r.js";import"./SetGraphicalItem-CV8E1SeS.js";import"./getZIndexFromUnknown-BcFVGGp-.js";import"./useEffectiveDataKey-B5IlNISf.js";import"./omit-C7z-AeZl.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BCXCgpnw.js";import"./Curve-D8f_ffJa.js";import"./step-Dy4dJX88.js";import"./path-BBMZd4YL.js";import"./ActivePoints-pohzBhX5.js";import"./Dot-5g872BAD.js";import"./Symbols-C7ujwxi8.js";import"./symbol-OEsp9Yqa.js";import"./getUniqPayload-mlR6MH0Y.js";import"./uniqBy-CC1KJNq9.js";import"./iteratee-D8FKdLVh.js";import"./Cross-DP69W0UV.js";import"./Sector-iPd760K_.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
