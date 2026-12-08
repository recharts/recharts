import{R as t}from"./iframe-D98k6bIm.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-6zxONdhh.js";import{R as l}from"./zIndexSlice-D88k_rIP.js";import{C as x}from"./ComposedChart-D_RTLChE.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BbZWuHkq.js";import{L as a}from"./Line-CQeSmaby.js";import{X as c}from"./XAxis-x5KAO-BE.js";import{T as g}from"./Tooltip-4t6qn01P.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BeyQWYKg.js";import"./get-cmkoey9f.js";import"./Label-DQD6s4Wq.js";import"./Text-CEVsrOjd.js";import"./ZIndexLayer-DjczkPUs.js";import"./index-BOPKpUzC.js";import"./index-8BCc9mQ3.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DOI2kirs.js";import"./redux-toolkit.esm-ChP1PsUz.js";import"./axisSelectors-CKOg7qfA.js";import"./diverging-C29tJ-kj.js";import"./CartesianAxis-uQ8V_zKT.js";import"./Layer-BU0rLueH.js";import"./types-8IZlIV_1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BoG3PKas.js";import"./index-BXVkpcXk.js";import"./index-FA5AgYn5.js";import"./RechartsWrapper-CwZ0zXPL.js";import"./index-BH1Uw4M-.js";import"./fillDefinitions-CS90pHRi.js";import"./CartesianChart-CJZcx2DI.js";import"./chartDataContext-1OuFdD5l.js";import"./CategoricalChart-BFExA8dO.js";import"./dataEntryStyles-D8vnsfLQ.js";import"./Rectangle-B-mfe5lh.js";import"./useAnimationId-Byo8-iB0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BcoiizyT.js";import"./tooltipContext-ne8e0wcD.js";import"./ErrorBarContext-CVuo4TR3.js";import"./activeStyles-Dxhmtmcl.js";import"./SetGraphicalItem-Bac66TNr.js";import"./getZIndexFromUnknown-D01SKiKR.js";import"./useEffectiveDataKey-zHy9MKh0.js";import"./useZoomAwareAnimation-CBHP-rPU.js";import"./omit-BDCaiNr0.js";import"./isArguments-CMW_R_kr.js";import"./getRadiusAndStrokeWidthFromDot-C5Lf-gmm.js";import"./Curve-BsskNnrd.js";import"./step-DeIqwp85.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CoGOYyg1.js";import"./Dot-CvZSbwRw.js";import"./Symbols-BssnHdJg.js";import"./symbol-Br_G6ht8.js";import"./getUniqPayload-CozRV0IO.js";import"./uniqBy-88PQsWaO.js";import"./iteratee-DhXawNMf.js";import"./Cross-mw65Gbt6.js";import"./Sector-VY6HKNVl.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
