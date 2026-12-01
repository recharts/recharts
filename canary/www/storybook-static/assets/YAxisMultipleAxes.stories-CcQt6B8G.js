import{R as t}from"./iframe-DfjJYGTg.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Biav-Mvg.js";import{R as l}from"./zIndexSlice-CQfMCuhH.js";import{C as x}from"./ComposedChart-BVnh8Ms2.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DiouxIS9.js";import{L as a}from"./Line-tgnELAxu.js";import{X as c}from"./XAxis-BMPNbOzF.js";import{T as g}from"./Tooltip-BKnIEZf1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DjQa5-w1.js";import"./get-cmkoey9f.js";import"./Label-D6kZGfa2.js";import"./Text-Do_eUkW_.js";import"./ZIndexLayer-Dk3-x2Da.js";import"./index-DLiVfZ2W.js";import"./index-BxvR_YGV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_7AGvaHa.js";import"./redux-toolkit.esm-Dja2qD2Z.js";import"./axisSelectors-DCRV_GaE.js";import"./diverging-CxCxHG5r.js";import"./CartesianAxis-BtcnveBE.js";import"./Layer-S1buH47x.js";import"./types-BfWLb-1E.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D_HV0mkP.js";import"./index-DiR3BzbP.js";import"./index-Bkh14Vbm.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-C7dktUaY.js";import"./index-Cx4rkML3.js";import"./fillDefinitions-0UAh8ZQW.js";import"./CartesianChart-Bil_lTjC.js";import"./chartDataContext-BO9a12oX.js";import"./CategoricalChart-C64VISuP.js";import"./dataEntryStyles-CPJmlH2W.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BMG0z877.js";import"./useAnimationId-CjdXgNhN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CuLsyNRh.js";import"./tooltipContext-DHQu5P6w.js";import"./ErrorBarContext-BYPKjOnh.js";import"./activeStyles-DLg0t3p_.js";import"./SetGraphicalItem-DtvPyFE2.js";import"./getZIndexFromUnknown-BzOGEeNU.js";import"./useEffectiveDataKey-r_8cXpYw.js";import"./useZoomAwareAnimation-DS4iTHme.js";import"./omit-BOmcUpw7.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-1ZYYksrv.js";import"./Curve-Bh3l21kP.js";import"./step-Ckb7EF3c.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CVqYTrGg.js";import"./Dot-DkrcSyGe.js";import"./Symbols-CQGkd0Qp.js";import"./symbol-DduyAikt.js";import"./getUniqPayload-D4DI2p5W.js";import"./uniqBy-DRtmFKK2.js";import"./iteratee-B7MsWR_D.js";import"./Cross-Dm69El9m.js";import"./Sector-DemwfIM4.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
