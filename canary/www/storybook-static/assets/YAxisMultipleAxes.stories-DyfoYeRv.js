import{R as t}from"./iframe-DsvcyyBw.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-B70uaqvx.js";import{R as l}from"./zIndexSlice-FpOkUw68.js";import{C as x}from"./ComposedChart-DLPGHUk-.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-H2v7p9oY.js";import{L as a}from"./Line-VxSwTIoq.js";import{X as c}from"./XAxis-D72ftAYx.js";import{T as g}from"./Tooltip-CogMei-g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BB_-JZAN.js";import"./get-DkFe6FfX.js";import"./Label-QaGkZbQG.js";import"./Text-BEiYntMs.js";import"./ZIndexLayer-vTWdvZTG.js";import"./index-Bca37Qjp.js";import"./index-BfAyiPRM.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Buuio_Wa.js";import"./redux-toolkit.esm-DeLXUz1m.js";import"./axisSelectors-Ce8g5UNv.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BX30EqYD.js";import"./tags-1ets24TJ.js";import"./Layer-1Mg9jwii.js";import"./types-CtVTsEBO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-SqFkiZZ2.js";import"./index-Dq7xLa7x.js";import"./index-8Lg4Csmy.js";import"./RechartsWrapper-BVN4_jmV.js";import"./index-DiY2t7rz.js";import"./fillDefinitions-9H15nn4R.js";import"./CartesianChart-C2GOsq9K.js";import"./chartDataContext-B5DOBG47.js";import"./CategoricalChart-AgpfXADb.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Mnv1HKIz.js";import"./Rectangle-DucrBNHQ.js";import"./useAnimationId-OtjbZFe5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-xrTydOH7.js";import"./tooltipContext-QvMFdoAG.js";import"./ErrorBarContext-BzBEfJQH.js";import"./activeStyles-BLWZL_4Y.js";import"./SetGraphicalItem-CoxLjr_P.js";import"./getZIndexFromUnknown-Y7MJqn5h.js";import"./useEffectiveDataKey-ByakoVs4.js";import"./zoomAnimationRegistry-Buca8aZr.js";import"./Curve-DcmMtHPt.js";import"./step-BgXAaQbc.js";import"./path-BBMZd4YL.js";import"./ActivePoints-VO6FXViJ.js";import"./Dot-Ca6tpUyQ.js";import"./Symbols-rmiUvc2i.js";import"./symbol-Cvy-gBw5.js";import"./useIsDotOffScreen-Cq79YPwI.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C8Rx0f7i.js";import"./Sector-dxfuEr1P.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
