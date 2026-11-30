import{R as t}from"./iframe-CFL1Fk_k.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Uz8-gB7r.js";import{R as l}from"./zIndexSlice-CKDljKzV.js";import{C as x}from"./ComposedChart-DH7LKnrH.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DafXzJpM.js";import{L as a}from"./Line-SEu_K-Df.js";import{X as c}from"./XAxis-C1xkCw7X.js";import{T as g}from"./Tooltip-NtICvKEA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-pJMTNBpQ.js";import"./get-CjriyByo.js";import"./Label-BrSQqCox.js";import"./Text-tFf-f9ZE.js";import"./ZIndexLayer-BGFxr7P5.js";import"./index-umABQ3jW.js";import"./index-DYNevy27.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D8wCBJqu.js";import"./redux-toolkit.esm-D7zLpPx8.js";import"./axisSelectors-EXuw7N60.js";import"./diverging-G5N0c8Eh.js";import"./CartesianAxis-Brq-Yqlg.js";import"./Layer-B8X62ydZ.js";import"./types-Dm5MiaO6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DRmGFd_F.js";import"./index-DsV4D07u.js";import"./index-D5ZgDqdF.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-hBUULpd3.js";import"./index-CkQf8W9S.js";import"./fillDefinitions-CTBzd_r0.js";import"./CartesianChart-BuNe7cZ9.js";import"./chartDataContext-DgwAglyD.js";import"./CategoricalChart-Dbzz1PT7.js";import"./dataEntryStyles-Dx0Jw4_O.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cjl3szvk.js";import"./useAnimationId-C0oYzXNE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-FNrt3Wim.js";import"./tooltipContext-DYA7aefp.js";import"./ErrorBarContext-D28u5R7_.js";import"./activeStyles-BFjvthGj.js";import"./SetGraphicalItem-DeWBjRiH.js";import"./getZIndexFromUnknown-DGgFIiBI.js";import"./useEffectiveDataKey-CGEhBy_z.js";import"./omit-DjcvTS6C.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot--YIywLIo.js";import"./Curve-Dzvz9fcR.js";import"./step-bdsSRhdc.js";import"./path-BBMZd4YL.js";import"./ActivePoints-RgQRp8pv.js";import"./Dot-DHBJ3ppt.js";import"./Symbols-D-dFz4bt.js";import"./symbol-Dl68kvaC.js";import"./getUniqPayload-Dw8EAe8f.js";import"./uniqBy-CiL90nVr.js";import"./iteratee-g6FGlWKN.js";import"./Cross-CzSz9p-e.js";import"./Sector-B9Id6pgr.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
