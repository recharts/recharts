import{R as t}from"./iframe-YL_PP-H5.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DUkidt5Z.js";import{R as l}from"./zIndexSlice-o_Jl1Ctz.js";import{C as x}from"./ComposedChart-DofSlwCY.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DzqWQiAF.js";import{L as a}from"./Line-DOdieeyD.js";import{X as c}from"./XAxis-BxH3TZtJ.js";import{T as g}from"./Tooltip-Bs-9pSRS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B0tSW02r.js";import"./get-cmkoey9f.js";import"./Label-CG-lSyxE.js";import"./Text-DpYX2Y7U.js";import"./ZIndexLayer-GPN48Rn9.js";import"./index-CjpWKSVx.js";import"./index-D6wf5sSY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D02YtfXO.js";import"./redux-toolkit.esm-DNbf2XK8.js";import"./axisSelectors-Dw_Mz6Hu.js";import"./diverging-DJbSUCWJ.js";import"./CartesianAxis-C4l7UGlq.js";import"./Layer-A6O24vVi.js";import"./types-BFtAwCKs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CPkPmtwf.js";import"./index-Dbh-3tEP.js";import"./index-BNsGIccR.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BOOiVFMR.js";import"./index-oIggyM64.js";import"./fillDefinitions-DaFeBWfD.js";import"./CartesianChart-Bp-JkeVK.js";import"./chartDataContext-DQuQmbIQ.js";import"./CategoricalChart-CsCSFqJf.js";import"./dataEntryStyles-htO4cNd7.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C1GTUc8n.js";import"./useAnimationId-JZiSQk5y.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cp55-W_J.js";import"./tooltipContext-DsbWu3ZD.js";import"./ErrorBarContext-mm8RkKec.js";import"./activeStyles-CwMfwsK0.js";import"./SetGraphicalItem-DoVSHjTh.js";import"./getZIndexFromUnknown-BJRpCNzm.js";import"./useEffectiveDataKey-DNdBFgb_.js";import"./useZoomAwareAnimation-CjB_oD6F.js";import"./omit-B44pGkRn.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-B05c-6Xy.js";import"./Curve-CpaufJAs.js";import"./step-CEd-fObd.js";import"./path-BBMZd4YL.js";import"./ActivePoints-EAka79GY.js";import"./Dot-8PDsIlUS.js";import"./Symbols-CS6I9NHa.js";import"./symbol-BxcplN43.js";import"./getUniqPayload-C0VhogHh.js";import"./uniqBy-WKgWSWkz.js";import"./iteratee-D0peAXlB.js";import"./Cross-DGwZhJO7.js";import"./Sector-EBMaBdoU.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
