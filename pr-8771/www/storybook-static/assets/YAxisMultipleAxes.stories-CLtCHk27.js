import{R as t}from"./iframe-Cg34QP0E.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-ctAmHZJg.js";import{R as l}from"./zIndexSlice-o_ydolPm.js";import{C as x}from"./ComposedChart-BuecERhY.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DfeUNRmL.js";import{L as a}from"./Line-CLP1zkH4.js";import{X as c}from"./XAxis-Ccgo6FIq.js";import{T as g}from"./Tooltip-CqkzCaTP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bwg6XRon.js";import"./get-DkFe6FfX.js";import"./Label-DO2iwCkN.js";import"./Text-GkNYihnA.js";import"./ZIndexLayer-E5FvF2xW.js";import"./index-D1mnp8TV.js";import"./index-DVnQ1xSC.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-4b1-bpRd.js";import"./redux-toolkit.esm-BHbfIvP9.js";import"./zoomAnimationRegistry-BvJnxsnD.js";import"./renderedTicksSlice-BCxmG1eC.js";import"./index-DQSH1iDz.js";import"./index-CyhyR6Pv.js";import"./axisSelectors-iVwHn1Tt.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-TnItK9eT.js";import"./tags-1ets24TJ.js";import"./Layer-n8unDU9o.js";import"./types-B4d3IwpX.js";import"./getTicks-Bb1yiLGX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CdiiE0Qv.js";import"./index-ZpJfzT-_.js";import"./fillDefinitions-Btl3lbHv.js";import"./CartesianChart-DGB9Bl_U.js";import"./chartDataContext-T4DOmSS7.js";import"./CategoricalChart-B9nYDAcY.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CVwau0Ry.js";import"./Rectangle-C4iuPTZb.js";import"./useAnimationId-8qle7Olb.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CmLwPyt0.js";import"./tooltipContext-CVBAX5XC.js";import"./ErrorBarContext-CKO9845O.js";import"./activeRowSelectors-yOv6JNj5.js";import"./activeStyles-U039olu_.js";import"./SetGraphicalItem-Cfi-0I8Y.js";import"./getZIndexFromUnknown-xJItaV9N.js";import"./useEffectiveDataKey-DIoVoKNQ.js";import"./Curve-C4xd7hAv.js";import"./step-B5gJUX_Y.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CZFHe38N.js";import"./Dot-CoSAWei7.js";import"./Symbols-qHc9WL4Z.js";import"./symbol-DnG24CMg.js";import"./useIsDotOffScreen-CSK0n7CR.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CDf0S4FR.js";import"./Sector-DZsb1xDR.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
