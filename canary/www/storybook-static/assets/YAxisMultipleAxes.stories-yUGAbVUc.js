import{R as t}from"./iframe-BBzanN8k.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BF4rxbeD.js";import{R as l}from"./zIndexSlice-cFjwfXIR.js";import{C as x}from"./ComposedChart-DzO5ujh0.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CzGVKBd0.js";import{L as a}from"./Line-C2Zs7pIx.js";import{X as c}from"./XAxis-BUQpBu7N.js";import{T as g}from"./Tooltip-Bf8ToQmF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjTO9z8x.js";import"./get-cmkoey9f.js";import"./Label-CH3_4WLq.js";import"./Text-CbbPb3X-.js";import"./ZIndexLayer-BUkjx6-Q.js";import"./index-D3Y0r9RO.js";import"./index-DFtuFGXl.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CX9QeYXV.js";import"./redux-toolkit.esm-32Oiji43.js";import"./axisSelectors-B_MOE-tS.js";import"./diverging-B6T6vF5m.js";import"./CartesianAxis-B6BN_L1j.js";import"./Layer-B7gO5TWi.js";import"./types-B0qAzGw7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-dGF6_ia-.js";import"./index-BUuYb-bH.js";import"./index-B2v3fAFL.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-C_udMZoZ.js";import"./index-Dn-6NWpA.js";import"./fillDefinitions-ClhUyiku.js";import"./CartesianChart-nYlki0S5.js";import"./chartDataContext-DjwOGjcx.js";import"./CategoricalChart-D8OmtX5O.js";import"./dataEntryStyles-BoFniryL.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B-_PcjlQ.js";import"./useAnimationId-6CLyznB1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CHUY6bj3.js";import"./tooltipContext-DF4ThUUg.js";import"./ErrorBarContext-CzPaz9KF.js";import"./activeStyles-DaO2yu8P.js";import"./SetGraphicalItem-DQ-mLK82.js";import"./getZIndexFromUnknown-CRJM_Nr5.js";import"./useEffectiveDataKey-CjT_xaN8.js";import"./useZoomAwareAnimation-2xUBhTuH.js";import"./omit-B7_fK25y.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BIUdEzCg.js";import"./Curve-CI4ygxm8.js";import"./step-gjW95bTc.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CrfARb0n.js";import"./Dot-CKxThBzh.js";import"./Symbols-tyS_Dk10.js";import"./symbol-Ht3c4w6y.js";import"./getUniqPayload-XZ_SnrMA.js";import"./uniqBy-uLjImQA0.js";import"./iteratee-CFuCwZgc.js";import"./Cross-FjDozTVY.js";import"./Sector-CnWAnUgb.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
