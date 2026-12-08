import{R as t}from"./iframe-CYFIe4tD.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Bm21HY7j.js";import{R as l}from"./zIndexSlice-CG0sX3ml.js";import{C as x}from"./ComposedChart-BKe8Ck3L.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B0TLWdya.js";import{L as a}from"./Line-PN6vCwEa.js";import{X as c}from"./XAxis-DHg6i2A6.js";import{T as g}from"./Tooltip-Cp-W9H4j.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvf6u4iH.js";import"./get-cmkoey9f.js";import"./Label-3IqGK7iD.js";import"./Text-BjgIYOV_.js";import"./ZIndexLayer-B4qIKRtR.js";import"./index-COlaV7qw.js";import"./index-CeI8faIb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bj_8FJXQ.js";import"./redux-toolkit.esm-DrW3OAnX.js";import"./axisSelectors-CpdLDc9O.js";import"./diverging-deHUUNdh.js";import"./CartesianAxis-7r4NeN9o.js";import"./Layer-B4y4v-ZT.js";import"./types-h62VxKLy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-FSWJsOHy.js";import"./index-DSJqWiA3.js";import"./index-C5jcEFJF.js";import"./RechartsWrapper-OqCLKgkx.js";import"./index-DGj9hRG8.js";import"./fillDefinitions-BS2X8NWF.js";import"./CartesianChart-BqWt0n-0.js";import"./chartDataContext-DqyrBkFh.js";import"./CategoricalChart-DdlM8oa0.js";import"./dataEntryStyles-CrwY52iw.js";import"./Rectangle-BD4S1DL_.js";import"./useAnimationId-CpBPCky0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DctCeBwj.js";import"./tooltipContext-BPAJXYbt.js";import"./ErrorBarContext-BRn8ClLC.js";import"./activeStyles-DHQEIbpQ.js";import"./SetGraphicalItem-IuE7p9i9.js";import"./getZIndexFromUnknown-DQ_E8a3b.js";import"./useEffectiveDataKey-D-Yp8UKF.js";import"./useZoomAwareAnimation-mKMQigYm.js";import"./omit-Cq3G2Hds.js";import"./isArguments-27s-kCU1.js";import"./getRadiusAndStrokeWidthFromDot-DgLAOOqQ.js";import"./Curve-C4Nk2vOm.js";import"./step-D2zlqB9u.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CzeLxKUg.js";import"./Dot-W80qS6Gd.js";import"./Symbols-DgVjYQY9.js";import"./symbol-DjBchws_.js";import"./getUniqPayload-CRl8ns2m.js";import"./uniqBy-Ch__f63A.js";import"./iteratee-CnVOQp-0.js";import"./Cross-BFO4Baiq.js";import"./Sector-CTwnqqwp.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
