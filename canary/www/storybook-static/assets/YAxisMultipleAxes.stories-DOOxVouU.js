import{R as t}from"./iframe-szo8iWiu.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BFLmruOn.js";import{R as l}from"./zIndexSlice-D68Rm5K2.js";import{C as x}from"./ComposedChart-DEz8nD_7.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DbZzPdlh.js";import{L as a}from"./Line-DDpLnZSt.js";import{X as c}from"./XAxis-s9Z9qfBN.js";import{T as g}from"./Tooltip-CSGS7AoR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C72q_1Pc.js";import"./get-DkFe6FfX.js";import"./Label-BA0ywvyG.js";import"./Text-BWtZ4f4D.js";import"./ZIndexLayer-CaX-YGj2.js";import"./index-BLRPsrqJ.js";import"./index-uo-cacWz.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CvRhHQ9Q.js";import"./redux-toolkit.esm-0Wg9nWPZ.js";import"./zoomAnimationRegistry-Dq5BJzTA.js";import"./renderedTicksSlice-DudbI6FC.js";import"./index-DmwDcjxx.js";import"./index-CKCvb27o.js";import"./axisSelectors-Cs9Hl2gg.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-zIfqkTrz.js";import"./tags-1ets24TJ.js";import"./Layer-mIhGLQCx.js";import"./types-Do1RemAU.js";import"./getTicks-D7VfjnId.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Bln7Vcgn.js";import"./index-BzNCdnFs.js";import"./fillDefinitions-GoLA9UzV.js";import"./CartesianChart-BIzRN9eB.js";import"./chartDataContext-4OXSMqPl.js";import"./CategoricalChart-CWnDII1r.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C1melq9y.js";import"./Rectangle-BjHpr8zm.js";import"./useAnimationId-CZ1Z_3aC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CsvrZRDg.js";import"./tooltipContext-e1vTR39s.js";import"./ErrorBarContext-BH5aeO7R.js";import"./activeRowSelectors-BmGuYo1_.js";import"./activeStyles-CYy_R9Kv.js";import"./SetGraphicalItem-D0-qqwYx.js";import"./getZIndexFromUnknown-W5bepmKo.js";import"./useEffectiveDataKey-BsRSUtUh.js";import"./combineBarPosition-CnaM2FdZ.js";import"./Curve-BkHAZoyA.js";import"./step-Cd7zEN-7.js";import"./path-BBMZd4YL.js";import"./ActivePoints-PIlvW8qG.js";import"./Dot-ZBH063rb.js";import"./Symbols-BKyFmiDy.js";import"./symbol-D7tdgNBf.js";import"./useIsDotOffScreen-2A9uD7Rw.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DiGAdKXI.js";import"./Sector-DUpvKoJq.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
