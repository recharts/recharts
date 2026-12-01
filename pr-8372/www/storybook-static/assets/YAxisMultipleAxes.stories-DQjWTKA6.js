import{R as t}from"./iframe-EWH5tshr.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-D4yE4xYH.js";import{R as l}from"./zIndexSlice-C3ThPeXk.js";import{C as x}from"./ComposedChart-BsAvRHbh.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CQ8CmLIK.js";import{L as a}from"./Line-B9j51-UK.js";import{X as c}from"./XAxis-BtVqpkkr.js";import{T as g}from"./Tooltip-BGtKXKyM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmIMyfPx.js";import"./get-cmkoey9f.js";import"./Label-WpjJqoZE.js";import"./Text-CI91-7--.js";import"./ZIndexLayer-WSJOtZ9l.js";import"./index-CcQLDyIr.js";import"./index-DM2dexhH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B6BZTlYm.js";import"./redux-toolkit.esm-BumURjDS.js";import"./axisSelectors-D1V0zpbG.js";import"./diverging-7-XvlrJG.js";import"./CartesianAxis-CiHQXf6A.js";import"./Layer-BcvZMeG6.js";import"./types-LLdztN5M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-un00eF7I.js";import"./index-Ce8fsTWO.js";import"./index-Ckn__etI.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-sSwAU7VX.js";import"./index-BuNSL7Yk.js";import"./fillDefinitions-nGwKOL60.js";import"./CartesianChart-PqvMzzvx.js";import"./chartDataContext-DzGyUvMm.js";import"./CategoricalChart-Cq5-ArI0.js";import"./dataEntryStyles-B5VQMlc3.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CmTkzCWN.js";import"./useAnimationId-peK3Or-f.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-9tYo9Qqo.js";import"./tooltipContext-CGN-xrFL.js";import"./ErrorBarContext-DR6vKcIh.js";import"./activeStyles-DXqtIioo.js";import"./SetGraphicalItem-BBVnV8SD.js";import"./getZIndexFromUnknown-CgLPVkXs.js";import"./useEffectiveDataKey-CypLMPTS.js";import"./useZoomAwareAnimation-CihaVp1D.js";import"./omit-2UgcJWHm.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-_qvB4qOK.js";import"./Curve-CyhSgaUK.js";import"./step-C0DzP1xS.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BPX6hGKs.js";import"./Dot-B98Mc0N4.js";import"./Symbols-Chs7ZlYW.js";import"./symbol-C_VWtPQb.js";import"./getUniqPayload-MWX6JYY5.js";import"./uniqBy-B84I1JJZ.js";import"./iteratee-CDOO3yMm.js";import"./Cross-B2yQuJTG.js";import"./Sector-ChvBiGpx.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
