import{R as t}from"./iframe-DqraAks0.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Sz-nzPbf.js";import{R as l}from"./zIndexSlice-Blm_TMyY.js";import{C as x}from"./ComposedChart-BroEZQ5h.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CWxQgM8b.js";import{L as a}from"./Line-tS9Ym6mJ.js";import{X as c}from"./XAxis-BaHsHYrq.js";import{T as g}from"./Tooltip-D6OkLVAJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BYeVhfqY.js";import"./get-CjriyByo.js";import"./Label-E2PT4LoH.js";import"./Text-ClL5fwSz.js";import"./ZIndexLayer-DbjhYGjQ.js";import"./index-EfD0OZZ3.js";import"./index-lcLgT5Pq.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-zGlp8wDm.js";import"./redux-toolkit.esm-iTSD1S56.js";import"./axisSelectors-CCC7Hu4e.js";import"./diverging-CDqYoIuw.js";import"./CartesianAxis-DT-iLkka.js";import"./Layer-DYgzFuoi.js";import"./types-CDRKulwp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-T37M37la.js";import"./index-CGgMeqnx.js";import"./index-wujzHMhW.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-obOlEuH2.js";import"./index-BL5q_wRP.js";import"./fillDefinitions-CcoJm0Cm.js";import"./CartesianChart-CRRmmOyH.js";import"./chartDataContext-BfFCUtRM.js";import"./CategoricalChart-C9Jr0po6.js";import"./dataEntryStyles-Caawyse6.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cy2vL_4l.js";import"./useAnimationId-Cqt5VAhB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-tWE7BpBW.js";import"./tooltipContext-C50z3W-u.js";import"./ErrorBarContext-zYSdp-PI.js";import"./activeStyles-BnxtKS62.js";import"./SetGraphicalItem-CbJsD981.js";import"./getZIndexFromUnknown-6DrLLMsz.js";import"./useEffectiveDataKey-UGm--J5I.js";import"./omit-D3-DX1Vx.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-B8st42hi.js";import"./Curve-BF3F2Ocn.js";import"./step-CdB-OfyY.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BioT8tD1.js";import"./Dot-B1niXcDT.js";import"./Symbols-CsBfR5ZX.js";import"./symbol-WssPSgRy.js";import"./getUniqPayload-CzkU1kcK.js";import"./uniqBy-BpR5eiuS.js";import"./iteratee-ip89NToz.js";import"./Cross-iurCX7jy.js";import"./Sector-CKn-X8Al.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
