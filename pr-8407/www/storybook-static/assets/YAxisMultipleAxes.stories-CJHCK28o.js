import{R as t}from"./iframe-r--bDPJ2.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CpB0Hw3T.js";import{R as l}from"./zIndexSlice-B3ObGt2H.js";import{C as x}from"./ComposedChart-Cw81qeWK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CwriNMUm.js";import{L as a}from"./Line-CuwZ_2fE.js";import{X as c}from"./XAxis-BfJIFYQR.js";import{T as g}from"./Tooltip-NQ5BvjrV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BxcP_ky4.js";import"./get-cmkoey9f.js";import"./Label-Ar-4jN84.js";import"./Text-B2uogxMW.js";import"./ZIndexLayer-BwPsiDqz.js";import"./index-Bp5Qp2ML.js";import"./index-DtsV3PRW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CMlwLlPo.js";import"./redux-toolkit.esm-CGCMMJxh.js";import"./axisSelectors-YQqJNKaN.js";import"./diverging-Piu_jCyK.js";import"./CartesianAxis-Whd8aKHC.js";import"./Layer-DfuWr1iD.js";import"./types-IWjbOrOV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DIWC58ia.js";import"./index-BWu0RBmb.js";import"./index-Bu5Lw8A9.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CRJ2A0Sp.js";import"./index-BZulcp9X.js";import"./fillDefinitions-5yyCAOjU.js";import"./CartesianChart-BBVeq3T6.js";import"./chartDataContext-b821UKde.js";import"./CategoricalChart-DhuCZcJ7.js";import"./dataEntryStyles-3ko2a2x7.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DKK3Vp5A.js";import"./useAnimationId-DjxDXZV3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CmzttNgz.js";import"./tooltipContext-DrsAGvF7.js";import"./ErrorBarContext-C7aYmSOV.js";import"./activeStyles-sXci804n.js";import"./SetGraphicalItem-C-dzTAS1.js";import"./getZIndexFromUnknown-Mw24855A.js";import"./useEffectiveDataKey-BuGj1WyN.js";import"./useZoomAwareAnimation-DZl4BTPF.js";import"./omit-BTQo7rCk.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-B8siwge8.js";import"./Curve-D4Rf30fJ.js";import"./step-DtpMbXeB.js";import"./path-BBMZd4YL.js";import"./ActivePoints-O32Qcm1_.js";import"./Dot-C9p2lR3z.js";import"./Symbols-DCUMNzSW.js";import"./symbol-BCNj-S4D.js";import"./getUniqPayload-D5D8U6Nh.js";import"./uniqBy-BlX3gXP0.js";import"./iteratee-nmyMk7al.js";import"./Cross-DQ_f5_S3.js";import"./Sector-DBxPtnkz.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
