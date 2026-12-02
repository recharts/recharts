import{R as t}from"./iframe-CWoGHxf8.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BTGC2KHI.js";import{R as l}from"./zIndexSlice-BQX3XsHd.js";import{C as x}from"./ComposedChart-xbwkQjsS.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BZqu-1VB.js";import{L as a}from"./Line-CALEQXts.js";import{X as c}from"./XAxis-DrCM7Dxi.js";import{T as g}from"./Tooltip-CjABTX6W.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8kwQDZ0.js";import"./get-cmkoey9f.js";import"./Label-Cg31yUBV.js";import"./Text-CJoMYxzc.js";import"./ZIndexLayer-ClJp8mwf.js";import"./index-qq_kMHS9.js";import"./index-ls4pvsPr.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DBTLOwpK.js";import"./redux-toolkit.esm-DAvHi9Tt.js";import"./axisSelectors-BXC-MjEC.js";import"./diverging-4_dKfFtP.js";import"./CartesianAxis-OaNfMQKj.js";import"./Layer-DRjEr_2A.js";import"./types-Cf-rVkLv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dzr_8ptJ.js";import"./index-Lu2Mpd1b.js";import"./index-ewOs-ZSe.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CeBqwotp.js";import"./index-D93Ue2bV.js";import"./fillDefinitions-CHN_OuMN.js";import"./CartesianChart-CXI-ZOTq.js";import"./chartDataContext-BIx7qMNO.js";import"./CategoricalChart-f5ggZM58.js";import"./dataEntryStyles-Dvcctz1G.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CouTGaC8.js";import"./useAnimationId-CdcjNWK2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BqAgBTuq.js";import"./tooltipContext-B2kl5yG3.js";import"./ErrorBarContext-DioXmZz5.js";import"./activeStyles-BmJB1i1X.js";import"./SetGraphicalItem-BarT5RdL.js";import"./getZIndexFromUnknown-Bp-RVS0x.js";import"./useEffectiveDataKey-BOAKXZKE.js";import"./useZoomAwareAnimation-mTujtTql.js";import"./omit-B8I5aD6K.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Diqw9KbF.js";import"./Curve-Bkx2dWkd.js";import"./step-C339qX4z.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DXP4K5gT.js";import"./Dot-I0LW440a.js";import"./Symbols-CDcTmsbC.js";import"./symbol-BTK5Jv-4.js";import"./getUniqPayload-BaVqDOD-.js";import"./uniqBy-BN83keGp.js";import"./iteratee-BQjqfse2.js";import"./Cross-CWoUiso4.js";import"./Sector-BNQbcxQG.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
