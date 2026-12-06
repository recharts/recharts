import{R as t}from"./iframe-DKMGBKFl.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BMnDLHpm.js";import{R as l}from"./zIndexSlice-BlsZgMjd.js";import{C as x}from"./ComposedChart-OSPEAB8l.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BHix-N7e.js";import{L as a}from"./Line-BMeLjNi_.js";import{X as c}from"./XAxis-CbnGG0uC.js";import{T as g}from"./Tooltip-Czlvi1MU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-7WGD5vlO.js";import"./get-cmkoey9f.js";import"./Label-DUyF6m7m.js";import"./Text-PGrFxuVK.js";import"./ZIndexLayer-Baet8OZ8.js";import"./index-ClYYZqn9.js";import"./index-Bl8xjZrp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CpJD2XBZ.js";import"./redux-toolkit.esm-vVkjFjVU.js";import"./axisSelectors-DgrAEGTT.js";import"./diverging-B6HtGRqq.js";import"./CartesianAxis-hIIWFBkG.js";import"./Layer-D1WZwaEv.js";import"./types-Ctzc-WQt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BQmA5qmF.js";import"./index-DQUAPoms.js";import"./index-B9D8XdW9.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BTrG7XLY.js";import"./index-Cb6FffXQ.js";import"./fillDefinitions-CbZK-S98.js";import"./CartesianChart-CXzFcM0C.js";import"./chartDataContext-Bc53rWs8.js";import"./CategoricalChart-Bvwv-0Kj.js";import"./dataEntryStyles-WNo3rvZC.js";import"./Rectangle-GO8PmSBd.js";import"./useAnimationId-1o6HbQyU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DTY9OunA.js";import"./tooltipContext-BOVrvtBS.js";import"./ErrorBarContext-DuvEDzOG.js";import"./activeStyles-ChlP-lQM.js";import"./SetGraphicalItem-D9WLFsyE.js";import"./getZIndexFromUnknown-YZLXI-4u.js";import"./useEffectiveDataKey-CkEaZ-Lo.js";import"./useZoomAwareAnimation-CuOdJ8ww.js";import"./omit-FEyZAVmX.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-1E6ty559.js";import"./Curve-BajXNJDX.js";import"./step--6J_-lLj.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Cscslpkf.js";import"./Dot-D9OiJPXY.js";import"./Symbols-Ds2djPhs.js";import"./symbol-CIQ-2CpU.js";import"./getUniqPayload-Dgh0DjIb.js";import"./uniqBy-D3mWUX17.js";import"./iteratee-BV3NV5cQ.js";import"./Cross-CPtzwDrv.js";import"./Sector-VMimuA0h.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
