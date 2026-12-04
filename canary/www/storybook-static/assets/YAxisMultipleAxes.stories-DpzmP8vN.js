import{R as t}from"./iframe-C-T4iXIq.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-WvUDdKnD.js";import{R as l}from"./zIndexSlice-OeY4egto.js";import{C as x}from"./ComposedChart-DnXc9wan.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BVM7EwNn.js";import{L as a}from"./Line-DuAASxyA.js";import{X as c}from"./XAxis-C_ThF_v1.js";import{T as g}from"./Tooltip-BPqf83ky.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cegz2Mip.js";import"./get-cmkoey9f.js";import"./Label-CRUuRLyQ.js";import"./Text-Dz3u7fH_.js";import"./ZIndexLayer-zOAXT7Uv.js";import"./index-Cz7hdPIF.js";import"./index-DeBWm_Jz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CyM-Qa5u.js";import"./redux-toolkit.esm-C48PnOmm.js";import"./axisSelectors-Bzq4z5Ia.js";import"./diverging-BvXiNdFa.js";import"./CartesianAxis-CB9mOkTq.js";import"./Layer-CM56TElF.js";import"./types-IjEUC93m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BNi4GYX_.js";import"./index-3dJl6oyJ.js";import"./index-Cm4OMQnl.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CXy24G8O.js";import"./index-D5x_492X.js";import"./fillDefinitions-CmYwYQB0.js";import"./CartesianChart-CGm55Fdi.js";import"./chartDataContext-c38AbvjC.js";import"./CategoricalChart-DAImXQ5P.js";import"./dataEntryStyles-UDWDgneh.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-E8M_rtYK.js";import"./useAnimationId-CNFxS5Q_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-fhmi984_.js";import"./tooltipContext-DrxLxkyk.js";import"./ErrorBarContext-DkwHiG3E.js";import"./activeStyles-Db3OfZNe.js";import"./SetGraphicalItem-CSnxZBV5.js";import"./getZIndexFromUnknown-DTcoudf7.js";import"./useEffectiveDataKey-B3vIXMnQ.js";import"./useZoomAwareAnimation-CXbE0FQ8.js";import"./omit-B36YVaCj.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Cuy2xAxA.js";import"./Curve-DgR0EfXl.js";import"./step-DtrhuG3-.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BzjVrfz0.js";import"./Dot-RmnDUBlH.js";import"./Symbols-DTimP2h_.js";import"./symbol-CKODqStz.js";import"./getUniqPayload-BBlEMqw3.js";import"./uniqBy-CkcCxMlR.js";import"./iteratee-g_bUdjto.js";import"./Cross-BifZtQqG.js";import"./Sector-CKhI1WU1.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
