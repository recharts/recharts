import{R as t}from"./iframe-DHUvEfiU.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-6oz9ZbYn.js";import{R as l}from"./zIndexSlice-CRUSiPpQ.js";import{C as x}from"./ComposedChart-D-gtvT6U.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Cloy7Clf.js";import{L as a}from"./Line-mB9P9btK.js";import{X as c}from"./XAxis-Dy7zlOTp.js";import{T as g}from"./Tooltip-DZwBm5aL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C8OkRzg2.js";import"./get-DkFe6FfX.js";import"./Label-xwopqwyP.js";import"./Text-DbbZHWIu.js";import"./ZIndexLayer-BDJe76H1.js";import"./index-DwqXiqkl.js";import"./index-C5rVnuy5.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-rMhi08kN.js";import"./redux-toolkit.esm-BdAfaXNj.js";import"./axisSelectors-mr3hyeaa.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BXFWNciL.js";import"./tags-1ets24TJ.js";import"./Layer-te4AewE4.js";import"./types-BWok7-0S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CcH1j9ic.js";import"./index-z7jBZ-TX.js";import"./index-ByDW-Cwa.js";import"./RechartsWrapper-BMun2ap1.js";import"./index-Drzpzfib.js";import"./fillDefinitions-TrKvkIUK.js";import"./CartesianChart-CxrSXvz5.js";import"./chartDataContext-DP7Kv9zN.js";import"./CategoricalChart-DY0iXUSJ.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CgxNznDO.js";import"./Rectangle-9e86epNn.js";import"./useAnimationId-658BqWD4.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-fYwl1kR1.js";import"./tooltipContext-ByGr69_G.js";import"./ErrorBarContext-mzc6OFv0.js";import"./activeStyles-CD0Y8TQR.js";import"./SetGraphicalItem-B8sTIKyx.js";import"./getZIndexFromUnknown-COehmpUJ.js";import"./useEffectiveDataKey-C6dijrMU.js";import"./useIsDotOffScreen-D4A4-OZB.js";import"./Curve-BfgQBUjU.js";import"./step-CA1C_AjY.js";import"./path-BBMZd4YL.js";import"./ActivePoints-SkALt7co.js";import"./Dot--1qR0idA.js";import"./Symbols-BzsZCxqZ.js";import"./symbol-CjbwcTmU.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cwb8dN7y.js";import"./Sector-CNUdWKzD.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
