import{R as t}from"./iframe-yAMwKFAL.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BySvucSa.js";import{R as l}from"./zIndexSlice-0O1khizf.js";import{C as x}from"./ComposedChart-DQHHJrNA.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bdm2k6bC.js";import{L as a}from"./Line-C-lxh6NG.js";import{X as c}from"./XAxis-C7fIxb3S.js";import{T as g}from"./Tooltip-Bv7jedXo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BsQDtgdr.js";import"./get-DkFe6FfX.js";import"./Label-Dvm2sYkh.js";import"./Text-JqCGxyFX.js";import"./ZIndexLayer-Cw5UDhAM.js";import"./index-DbK1kh0x.js";import"./index-2o_a8RvH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-sTuksrXG.js";import"./redux-toolkit.esm-S-JQ95vU.js";import"./axisSelectors-B-ucrrh5.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Dwv4Knue.js";import"./tags-1ets24TJ.js";import"./Layer-DlB3ubue.js";import"./types-D2ICZOA2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-6prZkBPI.js";import"./index-Caj-8mkI.js";import"./index-4cNXvez4.js";import"./RechartsWrapper-BqBODq4w.js";import"./index-BQwGApNX.js";import"./fillDefinitions-BdeChNG4.js";import"./CartesianChart-BOonDnhg.js";import"./chartDataContext-CNF4Rmtv.js";import"./CategoricalChart-C5LYTVub.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C9gy5_-S.js";import"./Rectangle-CiljG891.js";import"./useAnimationId-DkqtBH4C.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bk5ckile.js";import"./tooltipContext-tADayLM9.js";import"./ErrorBarContext-BNA2tIdv.js";import"./activeRowSelectors-DQJzhNLp.js";import"./activeStyles-BK2toEUx.js";import"./SetGraphicalItem-DDTA3TVP.js";import"./getZIndexFromUnknown-DTSSruvL.js";import"./useEffectiveDataKey-DiJU7Xc-.js";import"./zoomAnimationRegistry-v0bt0Zqb.js";import"./Curve-BqPByBma.js";import"./step-BvkVbMTb.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DPErRhL3.js";import"./Dot-FbUbr8hw.js";import"./Symbols-D_4P5wSJ.js";import"./symbol-B88LoLOR.js";import"./useIsDotOffScreen-DY5iDyDE.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CAuByTZl.js";import"./Sector-BifrNBUd.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
