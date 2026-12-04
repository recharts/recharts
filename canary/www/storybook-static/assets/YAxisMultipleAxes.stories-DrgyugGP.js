import{R as t}from"./iframe-BETZ-4D7.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-jq8bb0Db.js";import{R as l}from"./zIndexSlice-BOeEsBnV.js";import{C as x}from"./ComposedChart-UvkZD9Dp.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DsSn1wrr.js";import{L as a}from"./Line-BKrnAdRS.js";import{X as c}from"./XAxis-BTWvYAqE.js";import{T as g}from"./Tooltip-BfymMNUa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqedlNHT.js";import"./get-cmkoey9f.js";import"./Label-CftczS_2.js";import"./Text-gQtP3sNl.js";import"./ZIndexLayer-C12PxuCQ.js";import"./index-DaRVNCLt.js";import"./index-RT45CNzV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C8XZUEjR.js";import"./redux-toolkit.esm-Cd7PqgS1.js";import"./axisSelectors-Boajpc54.js";import"./diverging-g4so6C3-.js";import"./CartesianAxis-ZWydlSpG.js";import"./Layer-C-T6VoOK.js";import"./types-Bd0hww1r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BcBUcGqA.js";import"./index-CBBoO21h.js";import"./index-BKRWBsbj.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Cjcenyeu.js";import"./index-CWRBidZ4.js";import"./fillDefinitions-BdxUoody.js";import"./CartesianChart-CEUOVzVo.js";import"./chartDataContext-C9hBMRwd.js";import"./CategoricalChart-vVN2z9as.js";import"./dataEntryStyles-hiBXH3OP.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-ChTNBHyT.js";import"./useAnimationId-Drd9Mgqp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-f-k8sU8F.js";import"./tooltipContext-7K5QL27P.js";import"./ErrorBarContext-4IKFVXbf.js";import"./activeStyles-BsKjF71r.js";import"./SetGraphicalItem-CQPdGBRE.js";import"./getZIndexFromUnknown-CZC0vJeD.js";import"./useEffectiveDataKey-4xwfHtbi.js";import"./useZoomAwareAnimation-v1jHfdpn.js";import"./omit-CCR6tsjV.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-jphEXmAy.js";import"./Curve-CpMTRXJ0.js";import"./step-DExBlXFX.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BlRMrI1X.js";import"./Dot-C2wwt_Jh.js";import"./Symbols-DrwBLf5H.js";import"./symbol-BRunmGDx.js";import"./getUniqPayload-DnzsmcEu.js";import"./uniqBy-Db6rs8R9.js";import"./iteratee-GqV7xrrs.js";import"./Cross-BxTl3boG.js";import"./Sector-D1vRb7IX.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
