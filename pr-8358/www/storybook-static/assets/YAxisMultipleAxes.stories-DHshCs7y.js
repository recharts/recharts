import{R as t}from"./iframe-DNdzrKhj.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-hYjckEXQ.js";import{R as l}from"./zIndexSlice-CNA4Gl1E.js";import{C as x}from"./ComposedChart-DnedOfaS.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CcVZDoOR.js";import{L as a}from"./Line-Ofd1Sjbw.js";import{X as c}from"./XAxis-C6LV7B6p.js";import{T as g}from"./Tooltip-DW6fK1bG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ZBCpq4pS.js";import"./get-CjriyByo.js";import"./Label-DuS4YMnA.js";import"./Text-DJP2phQE.js";import"./ZIndexLayer-Bbmz5G9-.js";import"./index-CtmSW5oF.js";import"./index-Dl4SQqYe.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-yECe7OPR.js";import"./redux-toolkit.esm-CccEhPY9.js";import"./axisSelectors-CPFKrqYT.js";import"./diverging-DJ6oKgXZ.js";import"./CartesianAxis-B5qa9Wyb.js";import"./Layer-ByTosTyH.js";import"./types-BMsdP9lx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DBDvl52h.js";import"./index-Bi7ONOiL.js";import"./index-u37dUSfL.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DPwkkq3y.js";import"./index-m3GXB2ul.js";import"./fillDefinitions-Bn21y1w3.js";import"./CartesianChart-Cvnw6_Vf.js";import"./chartDataContext-DWQWeNzh.js";import"./CategoricalChart-ocXCtci7.js";import"./dataEntryStyles-CaNaJw-k.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B4RLCDas.js";import"./useAnimationId-5T8XxMA-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DQTSFVxb.js";import"./tooltipContext-BjlRooyA.js";import"./ErrorBarContext-x4651Olv.js";import"./activeStyles-7CchiulH.js";import"./SetGraphicalItem-C1Tm2U8t.js";import"./getZIndexFromUnknown-CxZ0mCHI.js";import"./useEffectiveDataKey-BldcjAv0.js";import"./omit-DRBAfTvV.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-JlvH6XA_.js";import"./Curve-D4u3Dzo2.js";import"./step-yYlK3nU1.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DqtK8ntG.js";import"./Dot-Dez7eKFb.js";import"./Symbols-CXaQTq_Q.js";import"./symbol-BXn1GNAo.js";import"./getUniqPayload-QI8U57lV.js";import"./uniqBy-Bvvr7_uB.js";import"./iteratee-DVHGosLD.js";import"./Cross-DA0dhRzX.js";import"./Sector-BMK8cOxL.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
