import{R as t}from"./iframe-CRrtfLb2.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BuPeFTcG.js";import{R as l}from"./zIndexSlice-DTennfb0.js";import{C as x}from"./ComposedChart-CMQRHV5q.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BBDQs33x.js";import{L as a}from"./Line-DDjtoMhi.js";import{X as c}from"./XAxis-C2XqqMvF.js";import{T as g}from"./Tooltip-x2kI0JaU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CZliy3Eh.js";import"./get-CjriyByo.js";import"./Label-D_JyEHev.js";import"./Text-B9Feafql.js";import"./ZIndexLayer-CzeZzYU2.js";import"./index-BWgMsIID.js";import"./index-B86t54Lb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-T7pm0ai7.js";import"./redux-toolkit.esm-CBmRjKgy.js";import"./axisSelectors-BbN-aiTN.js";import"./diverging-BJ9xiaff.js";import"./CartesianAxis-BWyYVp5_.js";import"./Layer-DX22OSDY.js";import"./types-LHbqd5Q6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BI2r8plP.js";import"./index-BXaRdbp6.js";import"./index-B2xiNQZx.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BkrK1w_b.js";import"./index-CEtFUDdL.js";import"./fillDefinitions-B31WjzfM.js";import"./CartesianChart-Dr5R05_5.js";import"./chartDataContext-DBrzHQCk.js";import"./CategoricalChart-AheZGmKc.js";import"./dataEntryStyles-Dq-wLSxL.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CfZiWsmZ.js";import"./useAnimationId-sW8ssOqG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D6PZYCSO.js";import"./tooltipContext-Ds2VE1H3.js";import"./ErrorBarContext-ye2If_3x.js";import"./activeStyles-yGRqoWaX.js";import"./SetGraphicalItem-DTO0B6c9.js";import"./getZIndexFromUnknown-DjJ7Qiw7.js";import"./useEffectiveDataKey-CnDZGNm2.js";import"./omit-D8Lu2Mmg.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-C1CdNQ9M.js";import"./Curve-CZ443dfh.js";import"./step-QK9Rgwb-.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CCRJ746F.js";import"./Dot-Cg0HXY4S.js";import"./Symbols-D74qAl5E.js";import"./symbol-CJ0F7eu2.js";import"./getUniqPayload-C0mbc2iN.js";import"./uniqBy-DEWK_Qep.js";import"./iteratee-ysgXis6-.js";import"./Cross-CEOplaVK.js";import"./Sector-fLzV7hI9.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
