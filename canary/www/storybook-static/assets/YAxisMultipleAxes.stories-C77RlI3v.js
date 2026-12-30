import{R as t}from"./iframe-FppEV80T.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-4-UfZbzR.js";import{R as l}from"./zIndexSlice-4ODhhyqZ.js";import{C as x}from"./ComposedChart-QY2wcDuc.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Cre0dQ2a.js";import{L as a}from"./Line-BwehBRFg.js";import{X as c}from"./XAxis-BlkSF5cB.js";import{T as g}from"./Tooltip-C4paNopq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CHqAPZW0.js";import"./get-DkFe6FfX.js";import"./Label-Dslnqrll.js";import"./Text-CajZn3J_.js";import"./ZIndexLayer-CUOyFvzE.js";import"./index-k-VVBh8x.js";import"./index-C5mFD7Tz.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-B4aPPLXN.js";import"./redux-toolkit.esm-DV7o1pMv.js";import"./zoomAnimationRegistry-Dd7GPkaX.js";import"./renderedTicksSlice--2WoD8On.js";import"./index-D1WhwLM0.js";import"./index-DLGoMHb1.js";import"./axisSelectors-BWQtFpeL.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-VCXyr154.js";import"./tags-1ets24TJ.js";import"./Layer-DbycnmHj.js";import"./types-DckNDSfl.js";import"./getTicks-B6locHyC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BobSd1TD.js";import"./index-Dsx25XuI.js";import"./fillDefinitions-CHAbJleQ.js";import"./CartesianChart-OoZ4rzEB.js";import"./chartDataContext-DdpnJkT-.js";import"./CategoricalChart-DlNeZrN1.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CV1fx7B5.js";import"./Rectangle-Ck2pfeeb.js";import"./useAnimationId-BWlOWJPD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BN48Q5bY.js";import"./tooltipContext-_2Dtqtpd.js";import"./ErrorBarContext-zlGVc4JM.js";import"./activeRowSelectors-DZ4csCSM.js";import"./activeStyles-D35ap-91.js";import"./SetGraphicalItem-0YXqP8N0.js";import"./getZIndexFromUnknown-DzSZtsOj.js";import"./useEffectiveDataKey-CY-0So-4.js";import"./Curve-BkpinkXS.js";import"./step-Dc66dt-j.js";import"./path-BBMZd4YL.js";import"./ActivePoints-RB8qjm6G.js";import"./Dot-Cj14JMr4.js";import"./Symbols-c1-VNvia.js";import"./symbol-CAapQOfq.js";import"./useIsDotOffScreen-BBC0zDeQ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DIWJtuIf.js";import"./Sector-CyAVxSkT.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
