import{R as t}from"./iframe-BFYJs7_m.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BrEcTmCW.js";import{R as l}from"./zIndexSlice-CmpLA5XD.js";import{C as x}from"./ComposedChart-B5mTb_t6.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-g_RpKCMq.js";import{L as a}from"./Line-CwLSqenL.js";import{X as c}from"./XAxis-CCnRfWgP.js";import{T as g}from"./Tooltip-Bf52ajKP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDQ-H3t_.js";import"./get-CjriyByo.js";import"./Label-BjXA11F8.js";import"./Text-V9kfNSxU.js";import"./ZIndexLayer-CkdCCA1g.js";import"./index-CDrwZtNP.js";import"./index-ClzpYuwm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-mhK5QntG.js";import"./redux-toolkit.esm-Cz48utl5.js";import"./axisSelectors-CJT5Kt-p.js";import"./diverging-s0n6BGcV.js";import"./CartesianAxis-C7gYA77s.js";import"./Layer-huD2PsLK.js";import"./types-DFkTuOES.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CGWrR1OZ.js";import"./index-Df-UvbfW.js";import"./index-CmkCJwKJ.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-R6Nsloj4.js";import"./index-ByEVpRNE.js";import"./fillDefinitions-BjEpJ2cR.js";import"./CartesianChart-DAhSPgbw.js";import"./chartDataContext-oWU6GDvP.js";import"./CategoricalChart-BYR3S7U4.js";import"./dataEntryStyles-C_Xb_LhH.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BRFKiO0e.js";import"./useAnimationId-ClqpbCbW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BY3HalOU.js";import"./tooltipContext-DCwqRZ9c.js";import"./ErrorBarContext-DS5dH7Ug.js";import"./activeStyles-Db50eKfR.js";import"./SetGraphicalItem-BAeOOAN7.js";import"./getZIndexFromUnknown-x0JFWgUO.js";import"./useEffectiveDataKey-rNzBPVVN.js";import"./omit-Dr_zaCnt.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-VsZPJFDL.js";import"./Curve-BcvmLWNI.js";import"./step-DwbBRlZK.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DRm8ajfA.js";import"./Dot-BJzMEB-4.js";import"./Symbols-ASSD5zA5.js";import"./symbol-CvPmmeSJ.js";import"./getUniqPayload-DUOrqE_I.js";import"./uniqBy-D59cO64u.js";import"./iteratee-g0z7AesN.js";import"./Cross-DMUV9oRG.js";import"./Sector-BXr7Jb9R.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
