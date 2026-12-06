import{R as t}from"./iframe-BAFUS_wY.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-VsVHOzgl.js";import{R as l}from"./zIndexSlice-QND-G94E.js";import{C as x}from"./ComposedChart-yhAA7p_y.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B3Y28ycJ.js";import{L as a}from"./Line-uyE1klTw.js";import{X as c}from"./XAxis-DjSAi5Zm.js";import{T as g}from"./Tooltip-CN81aDx-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2-8ZxPn.js";import"./get-cmkoey9f.js";import"./Label-mgzxH2ee.js";import"./Text-CGQ7RtGW.js";import"./ZIndexLayer-DL8i5Z4S.js";import"./index-BkgM7F0J.js";import"./index-BeynaIMj.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DBD__i7_.js";import"./redux-toolkit.esm-DLOG9G-B.js";import"./axisSelectors-C4qKTFyt.js";import"./diverging-B0xn4Vh7.js";import"./CartesianAxis-DZItNzMD.js";import"./Layer-B7K3XGPN.js";import"./types-CjnTzCkV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cf_ikFDr.js";import"./index-B0p6ovJJ.js";import"./index-DrpEaFPc.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BndIalUN.js";import"./index-BPLyBFsH.js";import"./fillDefinitions-D_g28KAH.js";import"./CartesianChart-BnIlSx62.js";import"./chartDataContext-rPbmsiMB.js";import"./CategoricalChart-BJZzE8UQ.js";import"./dataEntryStyles-6Hj-cOnp.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-6OgNeWw3.js";import"./useAnimationId-BPrpuoVM.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B6G3x3nE.js";import"./tooltipContext-ObZWaZW5.js";import"./ErrorBarContext-BtQiw6D0.js";import"./activeStyles-BsQLe82X.js";import"./SetGraphicalItem-DSTcatri.js";import"./getZIndexFromUnknown-kr3PlyX-.js";import"./useEffectiveDataKey-Dr1hm28L.js";import"./useZoomAwareAnimation-DCmaTrGd.js";import"./omit-B9Fu1Zka.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-lFE0Sdiq.js";import"./Curve-D3izBD0v.js";import"./step-DCaKMN7e.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CPdV1BuE.js";import"./Dot-Bb0fXrp4.js";import"./Symbols-CNhBdW7-.js";import"./symbol-DJWyrykc.js";import"./getUniqPayload-DbJOODdT.js";import"./uniqBy-sLM6ejkz.js";import"./iteratee-D_UhJ8ST.js";import"./Cross-BD_7WwUS.js";import"./Sector-HTi6q7Vt.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
