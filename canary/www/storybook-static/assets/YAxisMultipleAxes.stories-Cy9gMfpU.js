import{R as t}from"./iframe-Cw3eybZn.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bj91qzSQ.js";import{R as l}from"./zIndexSlice-BqufBBMC.js";import{C as x}from"./ComposedChart-JxBMNoGw.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BIusBsez.js";import{L as a}from"./Line-DLll9n0X.js";import{X as c}from"./XAxis-BM9mfYuA.js";import{T as g}from"./Tooltip-Dty_7-1H.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-eD9d_170.js";import"./get-DkFe6FfX.js";import"./Label-Gi8qd8Vk.js";import"./Text-FYLtAcn7.js";import"./ZIndexLayer-DfdbYqAs.js";import"./index-CcCCrg1D.js";import"./index-CaPxOSck.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-C883Fu3Q.js";import"./redux-toolkit.esm-x5Uhypwh.js";import"./zoomAnimationRegistry-PlOo1snV.js";import"./renderedTicksSlice-BD5zssVB.js";import"./index-BDSK_wQe.js";import"./index-Dq9WxAOQ.js";import"./axisSelectors-CvTRqI8b.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CrMEmYHy.js";import"./tags-1ets24TJ.js";import"./Layer-Dw04Jrgs.js";import"./types-9uaMAelZ.js";import"./getTicks-CTflX2oY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-k9Ug3D7N.js";import"./index-CWK_WZLH.js";import"./fillDefinitions-DPc3l0F2.js";import"./CartesianChart-Dsxb_vDz.js";import"./chartDataContext-CO4wxn87.js";import"./CategoricalChart-CNIdgEch.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bv2j5Q8v.js";import"./Rectangle-D-9czPkM.js";import"./useAnimationId-DVwRepP6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B38x4-An.js";import"./tooltipContext-CqZHzPly.js";import"./ErrorBarContext-Bj9eFZXy.js";import"./activeRowSelectors-GYupsihl.js";import"./activeStyles-CoWeZqrH.js";import"./SetGraphicalItem-B1zXnIAx.js";import"./getZIndexFromUnknown-DsFjSWcg.js";import"./useEffectiveDataKey-CbwlG9FR.js";import"./Curve-BIIQxB4Y.js";import"./step-DzjUA3xx.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DXb2Z3pw.js";import"./Dot-ChwgvZNQ.js";import"./Symbols-B0oPPxr9.js";import"./symbol-CLJ2Wd0A.js";import"./useIsDotOffScreen-DfkYo9Kz.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BEVP1Yic.js";import"./Sector-nHmPVtV1.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
