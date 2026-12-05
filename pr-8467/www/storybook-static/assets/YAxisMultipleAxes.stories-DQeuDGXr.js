import{R as t}from"./iframe-BSTtRxJK.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CJE9mxMX.js";import{R as l}from"./zIndexSlice-CV15-643.js";import{C as x}from"./ComposedChart-CG4FTi7b.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DpHFuGOf.js";import{L as a}from"./Line-C_hGo77f.js";import{X as c}from"./XAxis-DhuSp2wQ.js";import{T as g}from"./Tooltip-BLGYqYrt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bsg2pl_i.js";import"./get-cmkoey9f.js";import"./Label-PQu3kGKW.js";import"./Text-CJFKIGoI.js";import"./ZIndexLayer-DhjW89O3.js";import"./index-9y9gPcP9.js";import"./index-C-7w-_xv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BOQhpO9C.js";import"./redux-toolkit.esm-dzKSh3dW.js";import"./axisSelectors-3Y9VAkH9.js";import"./diverging-Cql3Bal8.js";import"./CartesianAxis-C_HUNIWl.js";import"./Layer-e2Tqphby.js";import"./types-DCKKfpGp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bm4h7iVn.js";import"./index-B0mLPMVb.js";import"./index-L1W3Bqd8.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DfSP7r7W.js";import"./index-CdLu5d9M.js";import"./fillDefinitions-ByXbX5oz.js";import"./CartesianChart-DCNX332J.js";import"./chartDataContext-ClipXWr2.js";import"./CategoricalChart-DFf3XETw.js";import"./dataEntryStyles-D3QP5I66.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-ByRVBuDN.js";import"./useAnimationId-DyDxsaAA.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B2Wv0zhq.js";import"./tooltipContext-De0icsvE.js";import"./ErrorBarContext-xj57Mlmk.js";import"./activeStyles-CWGQmOoE.js";import"./SetGraphicalItem-CrB0Z35Q.js";import"./getZIndexFromUnknown-nP8lke9L.js";import"./useEffectiveDataKey-DCsLLHan.js";import"./useZoomAwareAnimation-CTVB9evx.js";import"./omit-C4rRUdLm.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DjnlMfqc.js";import"./Curve-ac8Ef68o.js";import"./step-BiKxeMql.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BZylIgzc.js";import"./Dot-Ci0Wr1QO.js";import"./Symbols-D47VVVWf.js";import"./symbol-Dxz2XT-Q.js";import"./getUniqPayload-DfMO1QYw.js";import"./uniqBy-BGBiWBv6.js";import"./iteratee-CZjYdynw.js";import"./Cross-BL-IYJV3.js";import"./Sector-B7l9Ukuo.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
