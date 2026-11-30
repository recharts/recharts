import{R as t}from"./iframe-BEvvgW77.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CeTM1DzN.js";import{R as l}from"./zIndexSlice-C7DadGjn.js";import{C as x}from"./ComposedChart-CuvHFAPN.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DFuT-Fk9.js";import{L as a}from"./Line-CY2PFNuB.js";import{X as c}from"./XAxis-HZzVxfoX.js";import{T as g}from"./Tooltip-BIpaIzr_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-GJAS_6lV.js";import"./get-CjriyByo.js";import"./Label-CSayUAcR.js";import"./Text-BD-3gfAx.js";import"./ZIndexLayer-NLzQr2jY.js";import"./index-DO96BVV9.js";import"./index-BJpzC8Ql.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-COoCAs89.js";import"./redux-toolkit.esm-BClGuuwJ.js";import"./axisSelectors-y3MwpLwA.js";import"./diverging-vwmZnifg.js";import"./CartesianAxis-CZ0nu7PW.js";import"./Layer-BMvuTKBf.js";import"./types-BJGsOevm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-YvEDv1OQ.js";import"./index-CwhWBEZx.js";import"./index-5Yw0zaPq.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DD1Un3lm.js";import"./index-CIVU0P08.js";import"./fillDefinitions-CUgJClzH.js";import"./CartesianChart-DzTcOtgV.js";import"./chartDataContext-DEyqtYhC.js";import"./CategoricalChart-CPSZi1o4.js";import"./dataEntryStyles-FOLRUB_1.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle--PdzIuyb.js";import"./useAnimationId-qKZc1l-V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B7MT0h-b.js";import"./tooltipContext-DIi7gHhb.js";import"./ErrorBarContext-BcWZYT20.js";import"./activeStyles-CmeOjfp6.js";import"./SetGraphicalItem-C-OxU9Zn.js";import"./getZIndexFromUnknown-DxhOnjrk.js";import"./useEffectiveDataKey-C7L66YM4.js";import"./useZoomAwareAnimation-BxOgVJxF.js";import"./omit-CK1i84Iu.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-B216TZO3.js";import"./Curve-BX-_E85U.js";import"./step-Cvn-97Az.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DBwTyqIf.js";import"./Dot-BYoIbX10.js";import"./Symbols-0KjMUvbw.js";import"./symbol-Cz9g06jV.js";import"./getUniqPayload-q3_1OYB5.js";import"./uniqBy-B-pV2tJf.js";import"./iteratee-CQc4Whex.js";import"./Cross-Cp7AJi5j.js";import"./Sector-Dv-TXGDy.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
