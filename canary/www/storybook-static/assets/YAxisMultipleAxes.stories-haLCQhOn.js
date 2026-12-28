import{R as t}from"./iframe-B_rbGq3-.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CDEYZxhu.js";import{R as l}from"./zIndexSlice-DQ7pVdRR.js";import{C as x}from"./ComposedChart-Co3GAvkI.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DUl9kfZT.js";import{L as a}from"./Line-BQRUzb8U.js";import{X as c}from"./XAxis-BB1o0prI.js";import{T as g}from"./Tooltip-ByrQdjZk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bcmz-gMC.js";import"./get-DkFe6FfX.js";import"./Label-D8M7JZUc.js";import"./Text-D1yI8Muj.js";import"./ZIndexLayer-Cj92Vshx.js";import"./index-Cyst5W9O.js";import"./index-DewLIGi5.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CGWN-1g_.js";import"./redux-toolkit.esm-Dt29j-0S.js";import"./zoomAnimationRegistry-CCAWZE6T.js";import"./renderedTicksSlice-Ct7Yi_2k.js";import"./index-6TS4DFW2.js";import"./index-4ccL3uxv.js";import"./axisSelectors-DftMuDbh.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BxDRCudw.js";import"./tags-1ets24TJ.js";import"./Layer-Dze7eeYU.js";import"./types-D6OpPsGY.js";import"./getTicks-BoiYSWqk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CoC42r7C.js";import"./index-Dkjdih4y.js";import"./fillDefinitions-NXzVAMYj.js";import"./CartesianChart-DB7qV3_1.js";import"./chartDataContext-CdoLWt57.js";import"./CategoricalChart-D71g1yVg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DgJGgeyD.js";import"./Rectangle-TYoyWM90.js";import"./useAnimationId-Dk6wJ2gI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-3GiNVE48.js";import"./tooltipContext-CXObvala.js";import"./ErrorBarContext-Dm7Zrhli.js";import"./activeRowSelectors-Dq9SMD84.js";import"./activeStyles-CQ84n4Xu.js";import"./SetGraphicalItem-D7wzO_R7.js";import"./getZIndexFromUnknown-BVFvQqlW.js";import"./useEffectiveDataKey-CdxDd6Ql.js";import"./Curve-BR5ow9bP.js";import"./step-Dq_NXhm0.js";import"./path-BBMZd4YL.js";import"./ActivePoints-eGDUy7Iu.js";import"./Dot-Kdhbz0A1.js";import"./Symbols-CQWSMuQ8.js";import"./symbol-Ds1XFfjv.js";import"./useIsDotOffScreen-BPwrNo6g.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CH0mZyqv.js";import"./Sector-B9GJMe8e.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
