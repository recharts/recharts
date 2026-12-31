import{R as t}from"./iframe-BfRGPKLQ.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-C7vXWeFp.js";import{R as l}from"./zIndexSlice-Bu-NM4GC.js";import{C as x}from"./ComposedChart-RDb-Hb1F.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BxInEB9a.js";import{L as a}from"./Line-PQSy_jin.js";import{X as c}from"./XAxis-TuDhkEOP.js";import{T as g}from"./Tooltip-k2FrlzUt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C_Lgy1ay.js";import"./get-DkFe6FfX.js";import"./Label-C8AXV86s.js";import"./Text-BHdSde-d.js";import"./ZIndexLayer-CRyqotxg.js";import"./index-CFllRAwO.js";import"./index-B9s4mQUi.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-2fOOKqPt.js";import"./redux-toolkit.esm-CEzmXQei.js";import"./zoomAnimationRegistry-BRqCAX8H.js";import"./renderedTicksSlice-CNB3-SbT.js";import"./index-DSQj_q8-.js";import"./index-DlYgn_1-.js";import"./axisSelectors-Bsx-xvtO.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-AdejfTf9.js";import"./tags-1ets24TJ.js";import"./Layer-Bz2xmqrs.js";import"./types-DyXSNauQ.js";import"./getTicks-BwWk7RBL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BqMTOqeH.js";import"./index-CWVZVKct.js";import"./fillDefinitions-Bmb-EJ1V.js";import"./CartesianChart-CjUVrEYX.js";import"./chartDataContext-CBqoVFju.js";import"./CategoricalChart-DQONQlFO.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DQgJ28as.js";import"./Rectangle-D-DRlKka.js";import"./useAnimationId-CtIpsBFP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D08k6JDk.js";import"./tooltipContext-2bN7Sfd9.js";import"./ErrorBarContext-thBd6akJ.js";import"./activeRowSelectors-Ct_l6xDz.js";import"./activeStyles-BihZL2yT.js";import"./SetGraphicalItem-kgAWV5vp.js";import"./getZIndexFromUnknown-Bu66-Sfj.js";import"./useEffectiveDataKey-B4YVjAgl.js";import"./combineBarPosition-DlXFKurK.js";import"./Curve-Cn5AZNM2.js";import"./step-CNfiRDhP.js";import"./path-BBMZd4YL.js";import"./ActivePoints-ETSTJXvS.js";import"./Dot-B0VqCr6n.js";import"./Symbols-7X4rGx3n.js";import"./symbol-Ryv2FHI8.js";import"./useIsDotOffScreen-DhF9gnq8.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-i8PKlBwn.js";import"./Sector-g1KXo7a2.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
