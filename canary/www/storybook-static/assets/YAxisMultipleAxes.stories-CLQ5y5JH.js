import{R as t}from"./iframe-C-bNTJb_.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bjyh0ZOb.js";import{R as l}from"./zIndexSlice-B3QcMM-U.js";import{C as x}from"./ComposedChart-B_mkuoIp.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bio0-YoA.js";import{L as a}from"./Line-sfxvLPjW.js";import{X as c}from"./XAxis-3PFYtnJX.js";import{T as g}from"./Tooltip-CLMnDLzK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-_JER9_WA.js";import"./get-DkFe6FfX.js";import"./Label-CxyoatoI.js";import"./Text-Bhx6oVia.js";import"./ZIndexLayer-BjKTEZqH.js";import"./index-B4EV1eBQ.js";import"./index-CWahilfr.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BX7yO4v7.js";import"./redux-toolkit.esm-BtzSQoGF.js";import"./zoomAnimationRegistry-BMjJaKYb.js";import"./renderedTicksSlice-DmfWLdwW.js";import"./index-DKi8ZzbQ.js";import"./index-Cu-DplkF.js";import"./axisSelectors-BJUo48UY.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Du9jsM01.js";import"./tags-1ets24TJ.js";import"./Layer-CmNsdTwn.js";import"./types-DleaUNwu.js";import"./getTicks-pAml5WF0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-ARHBHcMX.js";import"./index-DKfKR_mK.js";import"./fillDefinitions-C7OkfzwG.js";import"./CartesianChart-DPW9DtNS.js";import"./chartDataContext-BbRnKuSe.js";import"./CategoricalChart-2o0PlwT9.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bd2V1Gwk.js";import"./Rectangle-37EAL-u5.js";import"./useAnimationId-DtzLRJfG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BxMoRWqa.js";import"./tooltipContext-CixMLWFK.js";import"./ErrorBarContext-Bb-FduGV.js";import"./activeRowSelectors-CpUJ6Ter.js";import"./activeStyles-DjnkH62A.js";import"./SetGraphicalItem-BkD9NCQr.js";import"./getZIndexFromUnknown-Dw-9BAsy.js";import"./useEffectiveDataKey-LFJ4Q89H.js";import"./Curve-wJT71B4a.js";import"./step-D1CgBfuh.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Db_daaaR.js";import"./Dot-Ck-gL-Xj.js";import"./Symbols-D4jRN0fK.js";import"./symbol-CdmY4t3v.js";import"./useIsDotOffScreen-CMutCZFv.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DxMo_-xX.js";import"./Sector-DhtULY5w.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
