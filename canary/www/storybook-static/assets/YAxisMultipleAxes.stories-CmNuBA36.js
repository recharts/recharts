import{R as t}from"./iframe-Csn-K9_6.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DWpHWlXJ.js";import{R as l}from"./zIndexSlice-DJvDNEjw.js";import{C as x}from"./ComposedChart-C6vewwcV.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CPSN_rjp.js";import{L as a}from"./Line-CtomJM8b.js";import{X as c}from"./XAxis-BQkIhLz_.js";import{T as g}from"./Tooltip-DwZz-8gK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dae3VA7E.js";import"./get-DkFe6FfX.js";import"./Label-D7Zeoa44.js";import"./Text-COkWlUoF.js";import"./ZIndexLayer-81pA5aqX.js";import"./index-7fTf_6iC.js";import"./index-B83TkoGo.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Y7aZOmMz.js";import"./redux-toolkit.esm-Bja46RsQ.js";import"./zoomAnimationRegistry-CQ5Ocw8x.js";import"./renderedTicksSlice-z11cHlNs.js";import"./index-9s0k_gSh.js";import"./index-9sB9T97Q.js";import"./axisSelectors-CtVsR7p-.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-D-KUAxd3.js";import"./tags-1ets24TJ.js";import"./Layer-j6zdgyMk.js";import"./types-6T21v-O7.js";import"./getTicks-CtQvUR8m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-zIvkgIn-.js";import"./index-AjbDnUg_.js";import"./fillDefinitions-BWJbz9ua.js";import"./CartesianChart-DuRrafbW.js";import"./chartDataContext-zvFvQj3l.js";import"./CategoricalChart-CRbeDGOm.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C6G9NFG6.js";import"./Rectangle-BJlwLFn9.js";import"./useAnimationId-DDslpo8V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D7IrUEXg.js";import"./tooltipContext-kgMNyL1u.js";import"./ErrorBarContext-Cko8x3Tw.js";import"./activeRowSelectors-pMvfJJrW.js";import"./activeStyles-BYyenTz7.js";import"./SetGraphicalItem-Dccv_BKq.js";import"./getZIndexFromUnknown-PtyOhGZZ.js";import"./useEffectiveDataKey-U-2-XE7f.js";import"./Curve-n0GeO2bB.js";import"./step-CMKZE1Z9.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BWAXs8J7.js";import"./Dot-DEugqNQ1.js";import"./Symbols-CXL1UBa2.js";import"./symbol-3jeWlR2z.js";import"./useIsDotOffScreen-DEacV7xJ.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CZHafF4M.js";import"./Sector-BQ4M0vha.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
