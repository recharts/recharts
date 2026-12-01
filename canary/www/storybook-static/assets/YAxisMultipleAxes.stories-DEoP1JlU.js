import{R as t}from"./iframe-BANK8_VG.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DPj4OCoc.js";import{R as l}from"./zIndexSlice-BL0SIUUE.js";import{C as x}from"./ComposedChart-BZjD7uud.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BV9AWbie.js";import{L as a}from"./Line-j-OJn65R.js";import{X as c}from"./XAxis-DGRapR7y.js";import{T as g}from"./Tooltip-tLhDaVhQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSaM5RST.js";import"./get-CjriyByo.js";import"./Label-DBuQXTOa.js";import"./Text-gtNBju10.js";import"./ZIndexLayer-DFrzAyKZ.js";import"./index-BCpK-ST5.js";import"./index-BlmxtBPO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Gouo88zg.js";import"./redux-toolkit.esm-BPn_YTcJ.js";import"./axisSelectors-ClqYSklM.js";import"./diverging-NNrKGlGH.js";import"./CartesianAxis-CufkTY1s.js";import"./Layer-JwOGh63f.js";import"./types-DmdIKPBn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BpJT8-CD.js";import"./index-MuZ7UtNE.js";import"./index-f3nQZEHo.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-TzUeiNjP.js";import"./index-XGz9L9Td.js";import"./fillDefinitions-DivtCVOF.js";import"./CartesianChart-DySQJodI.js";import"./chartDataContext-ouIGtyQJ.js";import"./CategoricalChart-BiO8mAgu.js";import"./dataEntryStyles-q4AYdUlo.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DrLoFEpG.js";import"./useAnimationId-BRP8Jpjz.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-hJjfS1Cd.js";import"./tooltipContext-BzgaCZnq.js";import"./ErrorBarContext-CGCWNw4E.js";import"./activeStyles-C5gIEGSy.js";import"./SetGraphicalItem-mXfcFmfW.js";import"./getZIndexFromUnknown-CQkVOrjS.js";import"./useEffectiveDataKey-sXZr6kVB.js";import"./useZoomAwareAnimation-Dto1JkmS.js";import"./omit-Wdh8Bu_s.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-De21Aw8u.js";import"./Curve-CeEn0U3n.js";import"./step-CAyB_Pnm.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DkBKmOLw.js";import"./Dot-Bh3Lyy9C.js";import"./Symbols-Dt0DsGqb.js";import"./symbol-CioYL77S.js";import"./getUniqPayload-DOid3lrR.js";import"./uniqBy-DBAuRDWy.js";import"./iteratee-BryMdsRr.js";import"./Cross-Ct8hZAiE.js";import"./Sector-9afiwtMl.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
