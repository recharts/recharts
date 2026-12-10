import{R as t}from"./iframe-CYqf7mCk.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BNYU8MkS.js";import{R as l}from"./zIndexSlice-DqONaDym.js";import{C as x}from"./ComposedChart-MpmNekd7.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-D7hw51a_.js";import{L as a}from"./Line-CAMueTk1.js";import{X as c}from"./XAxis-D4F6ARWt.js";import{T as g}from"./Tooltip-BT4h6zXv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLe8w6bx.js";import"./get-DkFe6FfX.js";import"./Label-DE37C7u-.js";import"./Text-D__sUIgm.js";import"./ZIndexLayer-hE2UqFuc.js";import"./index-D_Udw7MK.js";import"./index-kH8Oy67M.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C8joaj0_.js";import"./redux-toolkit.esm-DwDObLqs.js";import"./axisSelectors-0MzsLcU0.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CJUyJrQZ.js";import"./tags-1ets24TJ.js";import"./Layer-Co0QsTXH.js";import"./types-DLpWs_5n.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CfSrApxA.js";import"./index-sfxRkdBj.js";import"./index-BMCYX_3W.js";import"./RechartsWrapper-MrhJX1tl.js";import"./index-DFnI_Eur.js";import"./fillDefinitions-CKd4-b3h.js";import"./CartesianChart-BnS7_Psl.js";import"./chartDataContext-Deqk0ZmC.js";import"./CategoricalChart-BF2mjcXC.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C2j3c6JQ.js";import"./Rectangle-z1ndl9OZ.js";import"./useAnimationId-rGhL81YG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B9hUjzBn.js";import"./tooltipContext-DeAyk5qg.js";import"./ErrorBarContext-DUdGpw6Q.js";import"./activeStyles-DQlaU700.js";import"./SetGraphicalItem-D2tte9xz.js";import"./getZIndexFromUnknown-7E1D5mvx.js";import"./useEffectiveDataKey-DiTs3qOn.js";import"./getRadiusAndStrokeWidthFromDot-BadEaWUU.js";import"./Curve-C_cMLSJv.js";import"./step-CwCAoWC2.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D-Ja7ZYv.js";import"./Dot-Dkxk--mG.js";import"./Symbols-RjR-7sAH.js";import"./symbol-Begw4ikV.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DAQYuwGE.js";import"./Sector-B1PPvQK0.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
