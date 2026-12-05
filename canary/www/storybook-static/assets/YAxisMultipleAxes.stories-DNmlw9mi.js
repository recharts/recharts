import{R as t}from"./iframe-f0HxxrqW.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Ce5ytj1W.js";import{R as l}from"./zIndexSlice-BTVUmKeU.js";import{C as x}from"./ComposedChart-CnqasBxY.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DLI7gljy.js";import{L as a}from"./Line-BkTx3cFN.js";import{X as c}from"./XAxis-Dq8TLvDM.js";import{T as g}from"./Tooltip-3TZ3PCWy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRr6-teP.js";import"./get-cmkoey9f.js";import"./Label-pbaHi5f-.js";import"./Text-xeMH39xZ.js";import"./ZIndexLayer-BXLg0_J2.js";import"./index-DrNcpe6Q.js";import"./index-B8Lg6NNm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BKJl6NwQ.js";import"./redux-toolkit.esm-D2Xbvp-V.js";import"./axisSelectors-BUtUTV9K.js";import"./diverging-BNyhd-wt.js";import"./CartesianAxis-Dkr9O1Oy.js";import"./Layer-CwPlipjg.js";import"./types-BKUbPqL9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CEljSRD4.js";import"./index-CWyAWiiY.js";import"./index-BP74Nn7S.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-5XSQkfl4.js";import"./index-BwChqF0G.js";import"./fillDefinitions-BAy4h8v8.js";import"./CartesianChart-DxWP8pZj.js";import"./chartDataContext-DRjEOACc.js";import"./CategoricalChart-6BHWZPJt.js";import"./dataEntryStyles-CoU7Z17r.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CIopvz9H.js";import"./useAnimationId-DQWnEbjO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DXrAzLGt.js";import"./tooltipContext-BUCnlSCv.js";import"./ErrorBarContext-ZdEeHHEf.js";import"./activeStyles-grvlLVUo.js";import"./SetGraphicalItem-DYYQKq1K.js";import"./getZIndexFromUnknown-CbAb2mux.js";import"./useEffectiveDataKey-BfQ57glJ.js";import"./useZoomAwareAnimation-Bu6H6zhx.js";import"./omit-DISrnaNM.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BkF81YqF.js";import"./Curve-C6xhgOnw.js";import"./step-DdbdCXaG.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BjMhQTvQ.js";import"./Dot-DagspBBc.js";import"./Symbols-DzPG1Cv4.js";import"./symbol-DXkpMofQ.js";import"./getUniqPayload-BMDLj-mk.js";import"./uniqBy-gVHuo93y.js";import"./iteratee-BDNX3sSD.js";import"./Cross-VGk4jdGW.js";import"./Sector-CfvYXxXs.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
