import{R as t}from"./iframe-CkghGc69.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BkQwoS-x.js";import{R as l}from"./zIndexSlice-CbuU-qtN.js";import{C as x}from"./ComposedChart-BpNB6-4z.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B75dv0sr.js";import{L as a}from"./Line-DAxTtn7B.js";import{X as c}from"./XAxis-DVA0XqZA.js";import{T as g}from"./Tooltip-CcTGf75p.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B9r4YQbX.js";import"./get-cmkoey9f.js";import"./Label-o4i-pj7T.js";import"./Text-lNoWGpxU.js";import"./ZIndexLayer-BpVl2K-N.js";import"./index-BS5Xodv3.js";import"./index-chSOPKdE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-HJwF7b7F.js";import"./redux-toolkit.esm-C2TX7JrN.js";import"./axisSelectors-DWeWAfIG.js";import"./diverging-xkk5Lrdr.js";import"./CartesianAxis-DByG4XpA.js";import"./Layer-DMCYltUk.js";import"./types-xBZN9QZD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BbCnJOAS.js";import"./index-D4e2OEcr.js";import"./index-BrFZa8Gt.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-B9meaEX6.js";import"./index-C35dWWnb.js";import"./fillDefinitions-By2o57H2.js";import"./CartesianChart-D3RMcRfW.js";import"./chartDataContext-BmVWOha9.js";import"./CategoricalChart-CceF3EL8.js";import"./dataEntryStyles-BLluqAzB.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Ppl-hx6K.js";import"./useAnimationId-Bt908mbB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DPeph3oA.js";import"./tooltipContext-Bi7BuOye.js";import"./ErrorBarContext-DIKRDG8X.js";import"./activeStyles-HdsBGSDH.js";import"./SetGraphicalItem-BJoVdSIx.js";import"./getZIndexFromUnknown-B2SNCDrq.js";import"./useEffectiveDataKey-D-5e-IPA.js";import"./useZoomAwareAnimation-DhioDyT1.js";import"./omit-BiaS71oZ.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-yuAz7sfe.js";import"./Curve-BZKHeqyZ.js";import"./step-CSly14CZ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BbNeVTrq.js";import"./Dot-CRgOP1As.js";import"./Symbols-CcQd6Cs7.js";import"./symbol-DshqbUzo.js";import"./getUniqPayload-DBbDQq5n.js";import"./uniqBy-C-7OTFZw.js";import"./iteratee-BsVDQrDs.js";import"./Cross-BsH_gsaN.js";import"./Sector-BXLVORfc.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
