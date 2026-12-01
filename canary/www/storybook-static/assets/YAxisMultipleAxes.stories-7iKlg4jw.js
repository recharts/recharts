import{R as t}from"./iframe-BjSIIAae.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-j7buOo5Y.js";import{R as l}from"./zIndexSlice-CVwCfPpD.js";import{C as x}from"./ComposedChart-C1j41CsT.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DObBnpXR.js";import{L as a}from"./Line-CwCGSRTL.js";import{X as c}from"./XAxis-BZSvsukR.js";import{T as g}from"./Tooltip-BPMSEn8k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQ-2WDpW.js";import"./get-CjriyByo.js";import"./Label-K60ol7mR.js";import"./Text-KXZakidp.js";import"./ZIndexLayer--j67EIWz.js";import"./index-DJO51pgm.js";import"./index-rtWt6BBQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-VeGcuJ8u.js";import"./redux-toolkit.esm-DAmDCQPp.js";import"./axisSelectors-BLMled7l.js";import"./diverging-Dr7GAk9V.js";import"./CartesianAxis-CVltJ7Sx.js";import"./Layer-CVLA0PUO.js";import"./types-B-9_zkoM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CphhCx0g.js";import"./index-CyrVuynB.js";import"./index-C72bKioL.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-fmBRAI2K.js";import"./index-BQ9DJwAu.js";import"./fillDefinitions-CM1Dmkqq.js";import"./CartesianChart-MWN2xsI0.js";import"./chartDataContext-C8NHUwIf.js";import"./CategoricalChart-DD6jfreX.js";import"./dataEntryStyles-DxriHJI8.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DS61Bt6m.js";import"./useAnimationId-sywHFO1Y.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CmQ6d1Zg.js";import"./tooltipContext-7Ko6tNcj.js";import"./ErrorBarContext-BvhwwyOe.js";import"./activeStyles-CxTYu7f5.js";import"./SetGraphicalItem-Cfj13pD7.js";import"./getZIndexFromUnknown-DNe5ShWT.js";import"./useEffectiveDataKey-SNJjpH0t.js";import"./useZoomAwareAnimation-D012TjGI.js";import"./omit-C2kWPZqB.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-pfOOYjjB.js";import"./Curve-_Kfg1PBz.js";import"./step-q48WExvp.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BrOCTqq8.js";import"./Dot-CxnkI1XZ.js";import"./Symbols-DGV3I6kD.js";import"./symbol-DPWvYLjt.js";import"./getUniqPayload-CVCGaW3q.js";import"./uniqBy-Dzkcdn6H.js";import"./iteratee-3mtdMtI-.js";import"./Cross-WgKsR6k6.js";import"./Sector-CYJd1FxI.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
