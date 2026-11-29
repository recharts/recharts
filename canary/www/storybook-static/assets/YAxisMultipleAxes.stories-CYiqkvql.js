import{R as t}from"./iframe-DzPZ0FfH.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-D2fvh741.js";import{R as l}from"./zIndexSlice-y71PyA93.js";import{C as x}from"./ComposedChart-CZrbxrhW.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BPmpE_WR.js";import{L as a}from"./Line-DugSrOsV.js";import{X as c}from"./XAxis-Fh76v5Yl.js";import{T as g}from"./Tooltip-BNj8IsFL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CU-uB7Z5.js";import"./get-CjriyByo.js";import"./Label-CkxLPWar.js";import"./Text-XHQKe1An.js";import"./ZIndexLayer-ozcjTC9C.js";import"./index-Zjet9nMv.js";import"./index-ueonxx1w.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CAvCzVIi.js";import"./redux-toolkit.esm-CmHkCNZo.js";import"./axisSelectors-D3Javp5g.js";import"./diverging-HYiZZqQK.js";import"./CartesianAxis-BeSbWq_G.js";import"./Layer-nnrhAlpK.js";import"./types-QTRzJTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BochDbwL.js";import"./index-D_bIRi4V.js";import"./index-Abt5A60S.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DISlF7Dj.js";import"./index-CnYbsF_J.js";import"./fillDefinitions-Dqt-HNW0.js";import"./CartesianChart-B_Oz1HDI.js";import"./chartDataContext-29BjZ4TI.js";import"./CategoricalChart-CZrUa7hv.js";import"./dataEntryStyles-yMbU47LJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-ByH4jfso.js";import"./useAnimationId-xVFql-N1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DNspZjle.js";import"./tooltipContext-BtUn0O_c.js";import"./ErrorBarContext-y78vaZQq.js";import"./activeStyles-Bw0H7d_W.js";import"./SetGraphicalItem-BikAcYk1.js";import"./getZIndexFromUnknown-C0RYiqHi.js";import"./useEffectiveDataKey-1Zq-SoS2.js";import"./omit-BfMVYaB9.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-C55DziiQ.js";import"./Curve-NqaXbIgl.js";import"./step-DETyHIiQ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Bv_91ktJ.js";import"./Dot-Bfeh412-.js";import"./Symbols-BOMUjTy2.js";import"./symbol-UYu1Oa96.js";import"./getUniqPayload-OphDZX2V.js";import"./uniqBy-Cvzqoh8J.js";import"./iteratee-Da0aATax.js";import"./Cross-C6qplyw2.js";import"./Sector-B9l3QbR3.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
