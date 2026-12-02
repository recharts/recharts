import{R as t}from"./iframe-CF5XyI75.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DMkJDIGQ.js";import{R as l}from"./zIndexSlice-CfrmGIeL.js";import{C as x}from"./ComposedChart-BMI9ZzT8.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BSLo0kNI.js";import{L as a}from"./Line-Nc4_tYHJ.js";import{X as c}from"./XAxis-Djp9JdQn.js";import{T as g}from"./Tooltip-BuJWeMG-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BMsIP2S6.js";import"./get-cmkoey9f.js";import"./Label-CBzxLBfr.js";import"./Text-D55MujJ5.js";import"./ZIndexLayer-Bqnx97DK.js";import"./index-NFvLwr7T.js";import"./index-BLYVAxgf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DaPeXlce.js";import"./redux-toolkit.esm-ESRbyCM1.js";import"./axisSelectors-DOx5VTS_.js";import"./diverging-CWBo5wWc.js";import"./CartesianAxis-DA0p1iMB.js";import"./Layer-hnVGZR9e.js";import"./types-V6DEH4uW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CYd15fzz.js";import"./index-BbzB167O.js";import"./index-DcMF2teG.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-C0TwWZGX.js";import"./index-Drn2wu1D.js";import"./fillDefinitions-kwwI7QDD.js";import"./CartesianChart-TKw9U7KK.js";import"./chartDataContext-Obn8tbtj.js";import"./CategoricalChart-U2CAnpjK.js";import"./dataEntryStyles-C0Sjrwtk.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cw7mds1g.js";import"./useAnimationId-CLkGj-D_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CivWTDfY.js";import"./tooltipContext-BmsT2u9I.js";import"./ErrorBarContext-GcG1XJAv.js";import"./activeStyles-BfQERbuF.js";import"./SetGraphicalItem-UwIJEjn1.js";import"./getZIndexFromUnknown-CwARKzMT.js";import"./useEffectiveDataKey-BVjkEsr5.js";import"./useZoomAwareAnimation-Bad01wV9.js";import"./omit-DCHmZmAG.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DvGNgLrk.js";import"./Curve-CGQPy5Gc.js";import"./step-CxESgOY9.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C7IX_AFy.js";import"./Dot-UuY9XIID.js";import"./Symbols-ChKPAoQT.js";import"./symbol-Du9i6XtK.js";import"./getUniqPayload-BZf4-rEy.js";import"./uniqBy-eJ7v-S1q.js";import"./iteratee-CN3kJSjZ.js";import"./Cross-lNdOhvgh.js";import"./Sector-12if7HFQ.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
