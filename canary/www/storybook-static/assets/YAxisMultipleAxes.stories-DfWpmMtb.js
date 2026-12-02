import{R as t}from"./iframe-BaYJx1MN.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-C1N7zIs2.js";import{R as l}from"./zIndexSlice-C_8TXGGF.js";import{C as x}from"./ComposedChart-BAW4mTOb.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CLDliiIr.js";import{L as a}from"./Line-BH35wj7U.js";import{X as c}from"./XAxis-Cc-C8TEq.js";import{T as g}from"./Tooltip-D1t2e3Qz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4h9DXR8m.js";import"./get-cmkoey9f.js";import"./Label-iorzfIP_.js";import"./Text-DqWSOCFS.js";import"./ZIndexLayer-B5ECna8q.js";import"./index-BDXd3Fph.js";import"./index-BP5AlJBz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bg2SOjeJ.js";import"./redux-toolkit.esm-DSG5goBG.js";import"./axisSelectors-DgZOqvvO.js";import"./diverging-D3YKohUA.js";import"./CartesianAxis-CpFMre2R.js";import"./Layer-_O9Bp6nY.js";import"./types-lsSlN2qx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BYr-OZk1.js";import"./index-6NR78tZR.js";import"./index-4nzt0tdo.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CIAYeDMC.js";import"./index-P_yhpUNR.js";import"./fillDefinitions-Ahp2Bd22.js";import"./CartesianChart-GMxhAJoC.js";import"./chartDataContext-DTIIYxs6.js";import"./CategoricalChart-DlQd5OFG.js";import"./dataEntryStyles-DetW9Iov.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BtvqD-nw.js";import"./useAnimationId-CxgSBn0H.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DhWrFlLr.js";import"./tooltipContext-DqLSRZs3.js";import"./ErrorBarContext-BoikVv-J.js";import"./activeStyles-Chc45t2_.js";import"./SetGraphicalItem-DJvoUFS4.js";import"./getZIndexFromUnknown-DA6g0LOc.js";import"./useEffectiveDataKey-cYwL_QdQ.js";import"./useZoomAwareAnimation-CqMhKY1Q.js";import"./omit-B28JCDtY.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DqkvAwbN.js";import"./Curve-FdqNosqW.js";import"./step-CvP1niW3.js";import"./path-BBMZd4YL.js";import"./ActivePoints-E-gE5fKD.js";import"./Dot-BLYiP3I1.js";import"./Symbols-nBWjqsHZ.js";import"./symbol-BCafST5C.js";import"./getUniqPayload-D-eW9o-0.js";import"./uniqBy-sKxZ-NeZ.js";import"./iteratee-D4zkJ7ds.js";import"./Cross-Buzbi_lu.js";import"./Sector-Cvdo5_yB.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
