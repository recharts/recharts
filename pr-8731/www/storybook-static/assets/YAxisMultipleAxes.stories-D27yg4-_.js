import{R as t}from"./iframe-Dg6jDXan.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-SnvbA67J.js";import{R as l}from"./zIndexSlice-Dchy3LlO.js";import{C as x}from"./ComposedChart-5edGhAdA.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DQFzkfHy.js";import{L as a}from"./Line-BxKBEYqB.js";import{X as c}from"./XAxis-BYByEN5e.js";import{T as g}from"./Tooltip-DK7P2hP5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiBhyvLh.js";import"./get-DkFe6FfX.js";import"./Label-B4XoEwHh.js";import"./Text-X9fIhw2k.js";import"./ZIndexLayer-Cpxiyw6s.js";import"./index-DZWARcSp.js";import"./index-OLu_TeLb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DMTMVoww.js";import"./redux-toolkit.esm-DKp3XMt9.js";import"./axisSelectors-BoTG70FL.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C8RtgaQ8.js";import"./tags-1ets24TJ.js";import"./Layer-DkD5RcYD.js";import"./types-DTtZ5WE9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-u332FGgp.js";import"./index-CAlrI6WW.js";import"./index-CD-pxFnu.js";import"./RechartsWrapper-DBcuN6nl.js";import"./index-Dl_II9Pm.js";import"./fillDefinitions-CH4CeHni.js";import"./CartesianChart-CYefhguQ.js";import"./chartDataContext-aa6uI1_V.js";import"./CategoricalChart-yCReE4hO.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CBGrhyqd.js";import"./Rectangle-N1t5iChx.js";import"./useAnimationId-Bu5tOqxC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-GRDhgbrG.js";import"./tooltipContext-BBwYqtMQ.js";import"./ErrorBarContext-CskYbIRi.js";import"./activeStyles-Dh_ghKCD.js";import"./SetGraphicalItem-DcUchZJp.js";import"./getZIndexFromUnknown-srxyUglg.js";import"./useEffectiveDataKey-Gh39NDoc.js";import"./useIsDotOffScreen-BjhDGMx0.js";import"./Curve-Duya9hoE.js";import"./step-0wkHnQ4d.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CzfwFvyo.js";import"./Dot-D0nneInK.js";import"./Symbols-CiBlb15K.js";import"./symbol-DWtr7AzD.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DsS9yREk.js";import"./Sector-BCykeBX_.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
