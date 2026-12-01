import{R as t}from"./iframe-fUPHPeot.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BdeXQybb.js";import{R as l}from"./zIndexSlice-Bi1HWF2m.js";import{C as x}from"./ComposedChart-CA6tW70h.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CL8UAIL0.js";import{L as a}from"./Line-IEnXN_2S.js";import{X as c}from"./XAxis-CgCwmujR.js";import{T as g}from"./Tooltip-Cp0Lrk5s.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sPBhyWt9.js";import"./get-CjriyByo.js";import"./Label-Z99l7L3p.js";import"./Text-k2K_vs-Y.js";import"./ZIndexLayer-CYHksv_a.js";import"./index-DRitE_qt.js";import"./index-Bd9nS5bv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-pEEiDLVH.js";import"./redux-toolkit.esm-DO9tceGH.js";import"./axisSelectors-DbPpkJr0.js";import"./diverging-Co9qAk6R.js";import"./CartesianAxis-rA4WEJyA.js";import"./Layer-Beynr2jS.js";import"./types-D3e4qLVX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-oBBOTOqu.js";import"./index-CL5v_iE4.js";import"./index-DDBKdoaN.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BUHp55FP.js";import"./index-BjlkrRZL.js";import"./fillDefinitions-BsA1pEt5.js";import"./CartesianChart-BMowLeJM.js";import"./chartDataContext-CPYW2B-s.js";import"./CategoricalChart-DogSfifR.js";import"./dataEntryStyles-Borw-gth.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bx6P20ED.js";import"./useAnimationId-DM0bX0eL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CmmNMDeA.js";import"./tooltipContext-DENLEEBY.js";import"./ErrorBarContext-D3fR4ZFu.js";import"./activeStyles-C9ZDH7nt.js";import"./SetGraphicalItem-0nCAtPoo.js";import"./getZIndexFromUnknown-CUkMsT2k.js";import"./useEffectiveDataKey-ir7EVmEx.js";import"./useZoomAwareAnimation-sAqCjt1x.js";import"./omit-CeTrQTBW.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-B27-jsNX.js";import"./Curve-wStQI3v_.js";import"./step-Ns7sMvUg.js";import"./path-BBMZd4YL.js";import"./ActivePoints-ByPeX4zu.js";import"./Dot-C0aASPg4.js";import"./Symbols-DraJyb6l.js";import"./symbol-DORWFYgD.js";import"./getUniqPayload-BoROPyqY.js";import"./uniqBy-BJr0CR7Q.js";import"./iteratee-CwULUXbM.js";import"./Cross-DFRjY9q7.js";import"./Sector-MnF4cns1.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
