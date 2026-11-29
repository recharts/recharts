import{R as t}from"./iframe-3Il-6EKV.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DZOjuUN1.js";import{R as l}from"./zIndexSlice-R2GrKf5v.js";import{C as x}from"./ComposedChart-CxhFHeqT.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Dlvsu-W9.js";import{L as a}from"./Line-C5lsXyt_.js";import{X as c}from"./XAxis-DmILM4Ke.js";import{T as g}from"./Tooltip-DO-LWmLv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DWr6cYN1.js";import"./get-CjriyByo.js";import"./Label-BleBNECW.js";import"./Text-DypPSdGW.js";import"./ZIndexLayer-DbqtyGyr.js";import"./index-BVF0kXHx.js";import"./index-1nXePcyN.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-fwlxABjh.js";import"./redux-toolkit.esm-Dgg6qtSz.js";import"./axisSelectors-DCnWkJVk.js";import"./diverging-BAKTnjax.js";import"./CartesianAxis-D5Q1qJ6n.js";import"./Layer-Dxbn270H.js";import"./types-BeYmPwAQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CNgYWrGR.js";import"./index-ci5i4wie.js";import"./index-WxTRzxAc.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-s6Vs5Xpk.js";import"./index-COioUcWp.js";import"./fillDefinitions-DSzXNzWY.js";import"./CartesianChart-DX5gv-no.js";import"./chartDataContext-CqchZXTT.js";import"./CategoricalChart-DYbGd5bt.js";import"./dataEntryStyles-Ys591qFx.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DK2SP0z9.js";import"./useAnimationId-C9nBTiBH.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DMxtnaFo.js";import"./tooltipContext-CHI6EcsN.js";import"./ErrorBarContext-DOK4A7u1.js";import"./activeStyles-CnXixr5S.js";import"./SetGraphicalItem-B3UvekQK.js";import"./getZIndexFromUnknown-DkVXaO1b.js";import"./useEffectiveDataKey-C0cx-fvf.js";import"./omit-wop7dq2G.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-DfVwrxvI.js";import"./Curve-BCv1reWL.js";import"./step-DGQmTggn.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CsIXbrkR.js";import"./Dot-BiGnivZU.js";import"./Symbols-BEmpWtmF.js";import"./symbol-jiS3uqEh.js";import"./getUniqPayload-BTRW8uzr.js";import"./uniqBy-BaC169Ne.js";import"./iteratee-BXEZbglb.js";import"./Cross-BDEgPzRI.js";import"./Sector-W3gj33zU.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
