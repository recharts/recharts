import{R as t}from"./iframe-nMiacrs8.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Dx_ICVhZ.js";import{R as l}from"./zIndexSlice-DmNif1nc.js";import{C as x}from"./ComposedChart-BUEH60D2.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-pxcdWNFA.js";import{L as a}from"./Line-DeDKeMno.js";import{X as c}from"./XAxis-CwvxB25c.js";import{T as g}from"./Tooltip-BVvYtKxf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DNqNggf1.js";import"./get-cmkoey9f.js";import"./Label-CysQ4fLE.js";import"./Text-qNj986oQ.js";import"./ZIndexLayer-Cb9mrKBm.js";import"./index-KWFbczgo.js";import"./index-BbFbRb-9.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BCN89SJz.js";import"./redux-toolkit.esm-D_visZsY.js";import"./axisSelectors-DF6nGvTu.js";import"./diverging-D5zv6BWw.js";import"./CartesianAxis-CJN_j_W5.js";import"./Layer-COUlLs1Q.js";import"./types-ByY2ZBHu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-7dIkrhnY.js";import"./index-CNiDvWDF.js";import"./index-rlJj8uS8.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DBxIDg8D.js";import"./index-Bt8EkSCk.js";import"./fillDefinitions-ClGQXH1I.js";import"./CartesianChart-DKDCiAj8.js";import"./chartDataContext-BN-foa7Q.js";import"./CategoricalChart-By-hhAZN.js";import"./dataEntryStyles-5N1G6fKS.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DNICVJya.js";import"./useAnimationId-D4fEngn0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-iIiAWcXW.js";import"./tooltipContext-BtJZXa4Y.js";import"./ErrorBarContext-DEZTjdse.js";import"./activeStyles-DE-oLPhi.js";import"./SetGraphicalItem-Da3mBp-n.js";import"./getZIndexFromUnknown-Dymgx3Df.js";import"./useEffectiveDataKey-B_IjXCEy.js";import"./useZoomAwareAnimation-BUdmiq1U.js";import"./omit-D176ScrJ.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BJMfbDHa.js";import"./Curve-MeQKKqa9.js";import"./step-Lhe8R-Uy.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CggwPFk5.js";import"./Dot-CGlp1HwF.js";import"./Symbols-CCT8z2H9.js";import"./symbol-CCArJhZR.js";import"./getUniqPayload-Dntldwse.js";import"./uniqBy-CIydOx1o.js";import"./iteratee-rDX0sJ-7.js";import"./Cross-D3rNJOdT.js";import"./Sector-YpARyfVE.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
