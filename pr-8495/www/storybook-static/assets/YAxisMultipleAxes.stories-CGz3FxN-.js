import{R as t}from"./iframe-BKG3IGmU.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-b_5vIx0u.js";import{R as l}from"./zIndexSlice-muxjTWyS.js";import{C as x}from"./ComposedChart-ByJxo8t2.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DUtOYRLQ.js";import{L as a}from"./Line-CsoZOPXY.js";import{X as c}from"./XAxis-B5HdvtZu.js";import{T as g}from"./Tooltip-DTA6_fjh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BznPM1yS.js";import"./get-cmkoey9f.js";import"./Label-DCIHdWzd.js";import"./Text-OP8d_JFQ.js";import"./ZIndexLayer-Cp4ldQ6c.js";import"./index-D6RSzI5B.js";import"./index-BO7VjlVB.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BbIzVJ1B.js";import"./redux-toolkit.esm-D4Tky7bp.js";import"./axisSelectors-BeP6d98G.js";import"./diverging-Bf5_EXdR.js";import"./CartesianAxis-DNcVDmK5.js";import"./Layer-DHuwBt0R.js";import"./types-D1dKzUUc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-lbS77qPA.js";import"./index-8qcrPpx6.js";import"./index-Da34f8Un.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DqXjjjN8.js";import"./index-yE-Zlu3u.js";import"./fillDefinitions-ClzbvhSb.js";import"./CartesianChart-B5veG1C9.js";import"./chartDataContext-B25Hmun2.js";import"./CategoricalChart-CGuFzncm.js";import"./dataEntryStyles-DHIXxxSg.js";import"./Rectangle-BnzB9Gfe.js";import"./useAnimationId-4l8SdTTY.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-OI8AIqOn.js";import"./tooltipContext-IGF6ED_4.js";import"./ErrorBarContext-CZfbLzd7.js";import"./activeStyles-CtmJXYl3.js";import"./SetGraphicalItem-g67iWw6S.js";import"./getZIndexFromUnknown-CCgZZRNk.js";import"./useEffectiveDataKey-CM29YBRL.js";import"./useZoomAwareAnimation-KLP_awzS.js";import"./omit-h87nj64V.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-FbYoG_gT.js";import"./Curve-C223YdvJ.js";import"./step-BItUdPqc.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B-uEi1GV.js";import"./Dot-SaXKAthB.js";import"./Symbols-Dlh_U96u.js";import"./symbol-DNQdEbb8.js";import"./getUniqPayload-BH5lqBZ4.js";import"./uniqBy-855hGMhE.js";import"./iteratee-CBdsj_KZ.js";import"./Cross-FpMPvGKB.js";import"./Sector-XKWgSODz.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
