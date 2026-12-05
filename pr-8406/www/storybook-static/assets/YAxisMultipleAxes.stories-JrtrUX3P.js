import{R as t}from"./iframe-Bckm5bSq.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BL4SoSjY.js";import{R as l}from"./zIndexSlice-Dc5JtI-c.js";import{C as x}from"./ComposedChart-9E2WPKHy.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C58DNNPq.js";import{L as a}from"./Line-DcZhpnOt.js";import{X as c}from"./XAxis-ByQQOZqU.js";import{T as g}from"./Tooltip-m3teqYpQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CGI_cmml.js";import"./get-cmkoey9f.js";import"./Label-BET-qtSR.js";import"./Text-DcckGGFG.js";import"./ZIndexLayer-Ce0BzuUL.js";import"./index-Cjrycft9.js";import"./index-DBP3cwFb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C9Jrsgsn.js";import"./redux-toolkit.esm-99cO2mLl.js";import"./axisSelectors-dvWK1XrU.js";import"./diverging-BvBwnoAm.js";import"./CartesianAxis-BUUiV1vm.js";import"./Layer-DVeIVx2x.js";import"./types-CB5aRVN8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-HVGeZEO5.js";import"./index-pJuYo8T5.js";import"./index-CDbvXbZO.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-TzGSj_9B.js";import"./index-wwkARlKu.js";import"./fillDefinitions-BEzn8evV.js";import"./CartesianChart-goz5FU2o.js";import"./chartDataContext-BUT4mBJw.js";import"./CategoricalChart-BylKW6yB.js";import"./dataEntryStyles-BvYCFRPB.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BfhyAUT4.js";import"./useAnimationId-DpAyyOhG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DruZJ-Tb.js";import"./tooltipContext-DsgVtj8u.js";import"./ErrorBarContext-Bck9rqac.js";import"./activeStyles-k8EIJGbI.js";import"./SetGraphicalItem-CUP2FA63.js";import"./getZIndexFromUnknown-BZ4ouraK.js";import"./useEffectiveDataKey-C4v9YVms.js";import"./useZoomAwareAnimation-BPSXg9xx.js";import"./omit-BhiFurzi.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BhVSMjcX.js";import"./Curve-HX9ilKik.js";import"./step-KZYahSzj.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D5-nL6ix.js";import"./Dot-YcBP5Mat.js";import"./Symbols-CXzRiPRq.js";import"./symbol-IDoegTkk.js";import"./getUniqPayload-DEJFGpDN.js";import"./uniqBy-BWUW9bou.js";import"./iteratee-CuTkQ5LD.js";import"./Cross-tJuCCTNK.js";import"./Sector-CtM2f3zz.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
