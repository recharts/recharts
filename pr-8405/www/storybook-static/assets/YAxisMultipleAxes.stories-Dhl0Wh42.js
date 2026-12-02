import{R as t}from"./iframe-B5gDZdJ6.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DbhgCXPt.js";import{R as l}from"./zIndexSlice-De0UEb4i.js";import{C as x}from"./ComposedChart-BnIIfWcD.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BgVsRAMQ.js";import{L as a}from"./Line-CeaDQPSJ.js";import{X as c}from"./XAxis-D9c6FkaK.js";import{T as g}from"./Tooltip-HLqo54Lx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JGlHDO4Q.js";import"./get-cmkoey9f.js";import"./Label-CvS1scfC.js";import"./Text-CHmMZPD5.js";import"./ZIndexLayer-D4cNCNlC.js";import"./index-Cvl1rCzQ.js";import"./index-_KTIbN_h.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DwR4aeS8.js";import"./redux-toolkit.esm-BUdo2QxC.js";import"./axisSelectors-PqraCkCz.js";import"./diverging-CusdIQBF.js";import"./CartesianAxis-0AMLv42x.js";import"./Layer-BmyQDs10.js";import"./types-CoQ-r3jI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ytPcz_9b.js";import"./index-DxdHSYSM.js";import"./index-Bdfz6LW7.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DmRWmWa4.js";import"./index-B4BILKb8.js";import"./fillDefinitions-Bwl4qz_p.js";import"./CartesianChart-JbdPMehB.js";import"./chartDataContext-P8X1kP1S.js";import"./CategoricalChart-DPybnxpq.js";import"./dataEntryStyles-BBiDz2Wp.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CZhBcg_6.js";import"./useAnimationId-Bo8K4May.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-xEZaao2I.js";import"./tooltipContext-vfnjW5eb.js";import"./ErrorBarContext-CmF6j8Fe.js";import"./activeStyles-BJXYNeHf.js";import"./SetGraphicalItem-DvG7pfje.js";import"./getZIndexFromUnknown-jnEuF8-N.js";import"./useEffectiveDataKey-NCvVgOOs.js";import"./useZoomAwareAnimation-D9CWBFDf.js";import"./omit-CjyHmThP.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DFWe4ywb.js";import"./Curve-pR5eYFex.js";import"./step-FJqD-u-p.js";import"./path-BBMZd4YL.js";import"./ActivePoints-NcEWc2IP.js";import"./Dot-xBXxGPnU.js";import"./Symbols-CD7OAcdg.js";import"./symbol-CNmvlEba.js";import"./getUniqPayload-C7Nwy1X4.js";import"./uniqBy-t7ErLZtv.js";import"./iteratee-Bj0e5Tg7.js";import"./Cross-IR9orUBZ.js";import"./Sector-Bzm7b-jh.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
