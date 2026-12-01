import{R as t}from"./iframe-CQCHoacD.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-B59wVLux.js";import{R as l}from"./zIndexSlice-C-r1f8hb.js";import{C as x}from"./ComposedChart-OVQl0xRT.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C6WBmGPj.js";import{L as a}from"./Line-BOKw9_s-.js";import{X as c}from"./XAxis-tZQbYXCz.js";import{T as g}from"./Tooltip-Bt1t8RzX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmoRpUpZ.js";import"./get-CjriyByo.js";import"./Label-FdL-laeu.js";import"./Text-CdezWe5P.js";import"./ZIndexLayer-DVFmYNIi.js";import"./index-CW-gH5Wa.js";import"./index-DGDDvMP8.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B0AXIJ6u.js";import"./redux-toolkit.esm-S8AQYZmv.js";import"./axisSelectors-D9k1x4sg.js";import"./diverging-D7Qfm4RK.js";import"./CartesianAxis-DnpZc3fA.js";import"./Layer-BcLgp8Sh.js";import"./types-D4215Agn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CXuMLIvN.js";import"./index-BUCsJgGW.js";import"./index-CdiV6UXg.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DElUt5IE.js";import"./index-BeE2t3Yk.js";import"./fillDefinitions-DGdw97In.js";import"./CartesianChart-ZchmToXp.js";import"./chartDataContext-OOpMCpAM.js";import"./CategoricalChart-CvMlSYiB.js";import"./dataEntryStyles-DSZ9Z7ue.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-nRE1gYNA.js";import"./useAnimationId-DWBksYm2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CQ-SPu-i.js";import"./tooltipContext-7F79IkDW.js";import"./ErrorBarContext-BAjdtJ9R.js";import"./activeStyles-C_e0Gb3b.js";import"./SetGraphicalItem-CIN6vzMJ.js";import"./getZIndexFromUnknown-CsAYXYCP.js";import"./useEffectiveDataKey-CUeWlh9m.js";import"./useZoomAwareAnimation-LUavkYXb.js";import"./omit-BvqFyirk.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-lWSY-45V.js";import"./Curve-1NQk-pox.js";import"./step-BRpXnKya.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CIyyD-dw.js";import"./Dot-Ce6W6_qU.js";import"./Symbols-Bj1yyiju.js";import"./symbol-G5Jil8xH.js";import"./getUniqPayload-30e0f8E_.js";import"./uniqBy-BTfEjHQ1.js";import"./iteratee-BXC_CQWT.js";import"./Cross-CWXZvqmV.js";import"./Sector-DB5PuI-N.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
