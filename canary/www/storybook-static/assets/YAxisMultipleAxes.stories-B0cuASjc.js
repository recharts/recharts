import{R as t}from"./iframe-BvLUXgKZ.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-wmgJVbzZ.js";import{R as l}from"./zIndexSlice-CqlmacNm.js";import{C as x}from"./ComposedChart-D-gz6kVM.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CcsDjbWe.js";import{L as a}from"./Line-DrH3yZvD.js";import{X as c}from"./XAxis-D3SE_fx9.js";import{T as g}from"./Tooltip-MKaO4vJj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-no6nVUZA.js";import"./get-DkFe6FfX.js";import"./Label-D1jbloXc.js";import"./Text-D3ty6elK.js";import"./ZIndexLayer-CcgcfUah.js";import"./index-Ch75ml2R.js";import"./index-Dp5_V057.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DdMX9sNQ.js";import"./redux-toolkit.esm-Bafknuc0.js";import"./zoomAnimationRegistry-BT91Wzqi.js";import"./renderedTicksSlice-Cx0aVDXr.js";import"./index-0w28Ldah.js";import"./index-DS8M_OC2.js";import"./axisSelectors-DpfXO36q.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Dmdbnas0.js";import"./tags-1ets24TJ.js";import"./Layer-JIyfL-BB.js";import"./types-BXVpiWZ_.js";import"./getTicks-BU1Fo3lx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DNDwea1v.js";import"./index-CHTibdx5.js";import"./fillDefinitions-CjX3-cc0.js";import"./CartesianChart-Dqq-xfqH.js";import"./chartDataContext-b1jcT_QD.js";import"./CategoricalChart-yaOHLe8E.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D-AKvGw4.js";import"./Rectangle-BjZB8sVC.js";import"./useAnimationId-CDKGFLbS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CuddOF3Q.js";import"./tooltipContext-C5vlwRLP.js";import"./ErrorBarContext-CG0WuBoW.js";import"./activeRowSelectors-B_4a6lHO.js";import"./activeStyles-CQzlekkc.js";import"./SetGraphicalItem-bjnkb8xr.js";import"./getZIndexFromUnknown-BYg27d_3.js";import"./useEffectiveDataKey-D7IhkBQB.js";import"./Curve-DJ7Tb-U3.js";import"./step-CAEB3793.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BNLlulZq.js";import"./Dot-CtD0RX8V.js";import"./Symbols-Dbd8mLMO.js";import"./symbol-Bdrsxll3.js";import"./useIsDotOffScreen-CexT-jLg.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CCS_wU8B.js";import"./Sector-DC6efFpW.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
