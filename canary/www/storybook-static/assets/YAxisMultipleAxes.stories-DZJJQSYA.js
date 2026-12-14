import{R as t}from"./iframe-BQQ7LNjA.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-_I0SbhRc.js";import{R as l}from"./zIndexSlice-CueNK9fB.js";import{C as x}from"./ComposedChart-C_dkY6xY.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C92jceFd.js";import{L as a}from"./Line-BERINlfW.js";import{X as c}from"./XAxis-BIMytAqG.js";import{T as g}from"./Tooltip-4encbFa6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BnlUmQ4I.js";import"./get-DkFe6FfX.js";import"./Label-Dn_-aLpZ.js";import"./Text-DY78xTpT.js";import"./ZIndexLayer-sQT3Y6f5.js";import"./index-6h_j41Pu.js";import"./index-D9uz8lPP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BMWQkbg0.js";import"./redux-toolkit.esm-B1tPIn1-.js";import"./axisSelectors-BleP32No.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CGi_YZVb.js";import"./tags-1ets24TJ.js";import"./Layer-Ddu8IsEk.js";import"./types-JVo7rChH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BFpzEVQb.js";import"./index-Bz5vaEY2.js";import"./index-Duoc_xYS.js";import"./RechartsWrapper-DLyxZj-Y.js";import"./index-DHx9KkVz.js";import"./fillDefinitions-ROnTBAQw.js";import"./CartesianChart-BGeV8UIH.js";import"./chartDataContext-CpnXRca9.js";import"./CategoricalChart-BqOqzNwJ.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Dxzvhhll.js";import"./Rectangle-BE6pZ-O9.js";import"./useAnimationId-C-AyJ6kT.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-kCWf-9Tb.js";import"./tooltipContext-Da3kpEfF.js";import"./ErrorBarContext-Blo8AB6b.js";import"./activeStyles-yrPlThZi.js";import"./SetGraphicalItem-hieNMezS.js";import"./getZIndexFromUnknown-CsgzqVWH.js";import"./useEffectiveDataKey-VojwkpE5.js";import"./getRadiusAndStrokeWidthFromDot-Dd36C3fF.js";import"./Curve-BqNW9VNU.js";import"./step-DhOQsWDE.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Ds_-1KIm.js";import"./Dot-JgmMvYk8.js";import"./Symbols-B3M6LaMv.js";import"./symbol-CguISrem.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DFuQvMuw.js";import"./Sector-dUYtgRxI.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
