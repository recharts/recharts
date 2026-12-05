import{R as t}from"./iframe-Bzy1R4Mh.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CpMHbikW.js";import{R as l}from"./zIndexSlice-C4QPC27d.js";import{C as x}from"./ComposedChart-BYS_Ykja.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CrQ7nV_v.js";import{L as a}from"./Line-Dgfq2-tp.js";import{X as c}from"./XAxis-BXDQCwlg.js";import{T as g}from"./Tooltip-CXQuPLlk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOpdEupb.js";import"./get-cmkoey9f.js";import"./Label-kKpb4Fte.js";import"./Text-BMTq53UQ.js";import"./ZIndexLayer-wz74Nf0i.js";import"./index-CHYKbdsd.js";import"./index-DmsG4qNt.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CV12QELh.js";import"./redux-toolkit.esm-DEiypeKc.js";import"./axisSelectors-DG2-qV7n.js";import"./diverging-D3o20Fs7.js";import"./CartesianAxis-CoBcgkgU.js";import"./Layer-BpmlSBDD.js";import"./types-W-9cEL2s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLrW7pAj.js";import"./index-DFOT62MM.js";import"./index-WDYe1ndX.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CbUFGcji.js";import"./index-CUOTM-ni.js";import"./fillDefinitions-CHIurma4.js";import"./CartesianChart-C2EVcsr3.js";import"./chartDataContext-BK_ClWNx.js";import"./CategoricalChart-Bxy3FbCY.js";import"./dataEntryStyles-CtrsEq_1.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bk4SPnGN.js";import"./useAnimationId-DPO7VrZV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BtJkpRZv.js";import"./tooltipContext-Dcr5p3av.js";import"./ErrorBarContext-Ceegd3QO.js";import"./activeStyles-DrXJZYoa.js";import"./SetGraphicalItem-ccTuiv5e.js";import"./getZIndexFromUnknown-DuVwP8LG.js";import"./useEffectiveDataKey-BkgpALG7.js";import"./useZoomAwareAnimation-BpxSHT1o.js";import"./omit-DUtDjiIG.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CVnF6rC3.js";import"./Curve-Dw2nU5fn.js";import"./step-CNJ65p-f.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DBe1kSjD.js";import"./Dot-CymwkyqV.js";import"./Symbols-CB_9kVvH.js";import"./symbol-CGVXWr22.js";import"./getUniqPayload-YDu0XlnK.js";import"./uniqBy-doXxN27J.js";import"./iteratee-D-4cmkow.js";import"./Cross-go01LItL.js";import"./Sector-DxB0YGT-.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
