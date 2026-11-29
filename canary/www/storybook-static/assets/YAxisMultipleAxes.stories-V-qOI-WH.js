import{R as t}from"./iframe-B1rh26qW.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CjnKEFA4.js";import{R as l}from"./zIndexSlice-mDaYgFlZ.js";import{C as x}from"./ComposedChart-DpymSh0L.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BD60S9X9.js";import{L as a}from"./Line-CWItODRm.js";import{X as c}from"./XAxis-DyUQVZRu.js";import{T as g}from"./Tooltip-Bx066_pO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ddv0H6ka.js";import"./get-CjriyByo.js";import"./Label-fbl5B6nE.js";import"./Text-DCOL0BFE.js";import"./ZIndexLayer-BrFJwXPf.js";import"./index-BkLny695.js";import"./index-MACeGViL.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CNE2gBU_.js";import"./redux-toolkit.esm-CStM7vcm.js";import"./axisSelectors-DBxyQiC8.js";import"./diverging-ofJedHDY.js";import"./CartesianAxis-BMOxvPm7.js";import"./Layer-Cv8DtRp2.js";import"./types-CAdpgzKq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C5FwlGON.js";import"./index-DlcTQlGm.js";import"./index-CwrkLW2j.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-C7_2bUi3.js";import"./index-lGbgSyl6.js";import"./fillDefinitions-CB6ODKpU.js";import"./CartesianChart-BoO7uN4R.js";import"./chartDataContext-B2Ghfr9a.js";import"./CategoricalChart-BoRiGxtj.js";import"./dataEntryStyles-CWEXq3fG.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DDshvVGt.js";import"./useAnimationId-BR5hZ7pm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cfi_X05V.js";import"./tooltipContext-61pH0f_u.js";import"./ErrorBarContext-rb27wD4A.js";import"./activeStyles-DKf40fOA.js";import"./SetGraphicalItem-DFewucHT.js";import"./getZIndexFromUnknown-Dn8wCHeZ.js";import"./useEffectiveDataKey-CKAeLjpW.js";import"./omit-y8MRYfxN.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BEdMPbom.js";import"./Curve--ePLOkjK.js";import"./step-CJynUSv_.js";import"./path-BBMZd4YL.js";import"./ActivePoints-G8HUSxQX.js";import"./Dot-DoLapO-Q.js";import"./Symbols-CJlmdDUA.js";import"./symbol-Pp9KhHFU.js";import"./getUniqPayload-CGWZxqQo.js";import"./uniqBy-B7G4NB7d.js";import"./iteratee-DNjZ1U1z.js";import"./Cross-c2T533Xz.js";import"./Sector-D06DPz17.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
