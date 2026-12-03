import{R as t}from"./iframe-DOiK2aPI.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BWHAxRmf.js";import{R as l}from"./zIndexSlice-By14QTQN.js";import{C as x}from"./ComposedChart-FE1pEU3E.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BHtT6Yak.js";import{L as a}from"./Line-CHk_D8F1.js";import{X as c}from"./XAxis-__zCfcwC.js";import{T as g}from"./Tooltip-B7hi6zgm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-puZZcn8z.js";import"./get-cmkoey9f.js";import"./Label-BkSLrTd_.js";import"./Text-DHER5hyi.js";import"./ZIndexLayer-DGfPxYSf.js";import"./index-a6zC5OwM.js";import"./index-VwKEcnBk.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BWCQx1Pb.js";import"./redux-toolkit.esm-BkNLaEqt.js";import"./axisSelectors-VDqjMCQk.js";import"./diverging-NPX7j2Zh.js";import"./CartesianAxis-CPqN59iq.js";import"./Layer-D3q8lgri.js";import"./types-DOOZrly5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cy7BrhpN.js";import"./index-qnKRFQGB.js";import"./index-CDBP0q5u.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CXmxJ01Y.js";import"./index-BkEDgzZL.js";import"./fillDefinitions-NOYTCYdM.js";import"./CartesianChart-CDA2w9kd.js";import"./chartDataContext-PiLdeGcB.js";import"./CategoricalChart-DV2liegb.js";import"./dataEntryStyles-VMmwkDtE.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BAOgLDK1.js";import"./useAnimationId-CIshetnU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DXoSsRld.js";import"./tooltipContext-y6H__R77.js";import"./ErrorBarContext-C4KTs_yR.js";import"./activeStyles-DC46qW-Y.js";import"./SetGraphicalItem-CCm3jmNd.js";import"./getZIndexFromUnknown-jPjrsgUk.js";import"./useEffectiveDataKey-CTi6BF4v.js";import"./useZoomAwareAnimation-D6Z0PDVN.js";import"./omit-0-0kCiaf.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BwaRAqvL.js";import"./Curve-DE7tAGs_.js";import"./step-pgFilF3a.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CnTxrG9E.js";import"./Dot-DBpwOLYv.js";import"./Symbols-B4W48Arf.js";import"./symbol-CWfKnGqX.js";import"./getUniqPayload-BCX9Id8X.js";import"./uniqBy-BPTspjdx.js";import"./iteratee-BH4SDbTT.js";import"./Cross-BvRI1Zzo.js";import"./Sector-CrCeZT60.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
