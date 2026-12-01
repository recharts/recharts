import{R as t}from"./iframe-Up88LqYZ.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-hiVOYM70.js";import{R as l}from"./zIndexSlice-Bqzv1Vrs.js";import{C as x}from"./ComposedChart-BRIIlsgF.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CqGrQonU.js";import{L as a}from"./Line-C94Ho38l.js";import{X as c}from"./XAxis-v0ZrILeK.js";import{T as g}from"./Tooltip-B5PBi9n6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4Yil-QUk.js";import"./get-cmkoey9f.js";import"./Label-DXSXJGA_.js";import"./Text-DvWsY1wO.js";import"./ZIndexLayer-BAhFtwe0.js";import"./index-BGe_RtLx.js";import"./index-DjfPzfVK.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DrqEztzP.js";import"./redux-toolkit.esm-DEhFLHS4.js";import"./axisSelectors-CZobvgA8.js";import"./diverging-Cq1Dx5il.js";import"./CartesianAxis-C7RKxyTT.js";import"./Layer-BM2PQyEP.js";import"./types-DmRbSPeI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DFC_ZSD_.js";import"./index-BxPzB5G4.js";import"./index-Dx-DA6zb.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-YZWAHoL3.js";import"./index-BPFhjkAq.js";import"./fillDefinitions-8TQ_7ohY.js";import"./CartesianChart-DeouivKB.js";import"./chartDataContext-0Fyhbx96.js";import"./CategoricalChart-BWtUqWMw.js";import"./dataEntryStyles-BJbRcmSj.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-D3sBIvEc.js";import"./useAnimationId-CfdE7oEX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CCxWQbVQ.js";import"./tooltipContext-CiUFe-V9.js";import"./ErrorBarContext-B6QbeAXx.js";import"./activeStyles-BELCiaeB.js";import"./SetGraphicalItem-BpjMToiT.js";import"./getZIndexFromUnknown-pXDXjuNd.js";import"./useEffectiveDataKey-ffA8vEmV.js";import"./useZoomAwareAnimation-BmUh89J2.js";import"./omit-B4v8B-IB.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dvd9y3u-.js";import"./Curve-CY7Id-qZ.js";import"./step-pJ2KIKCV.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DeqYAhxC.js";import"./Dot-B1U2ql5z.js";import"./Symbols-tGXfs6Y4.js";import"./symbol-WWZTB1LB.js";import"./getUniqPayload-C8kMVV9U.js";import"./uniqBy-ClVJHctL.js";import"./iteratee-BpSnbZuL.js";import"./Cross-rEORcR2O.js";import"./Sector-B1_ZID9E.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
