import{R as t}from"./iframe-b3c8XMiK.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BoBw0C8L.js";import{R as l}from"./zIndexSlice-DqdzlU5T.js";import{C as x}from"./ComposedChart-CuoVFGDE.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-VDwdBjyZ.js";import{L as a}from"./Line-ooO-JtJy.js";import{X as c}from"./XAxis-Hr2Wlf_k.js";import{T as g}from"./Tooltip-pWxB3XT3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyuGKWBj.js";import"./get-DkFe6FfX.js";import"./Label-3bc6Oc_9.js";import"./Text-DrakllfA.js";import"./ZIndexLayer-cIKW-WSg.js";import"./index-NGkegpS8.js";import"./index-CYp_lvou.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BqJNacLo.js";import"./redux-toolkit.esm-BYJPbco8.js";import"./zoomAnimationRegistry-Jj4-I-0z.js";import"./renderedTicksSlice-BvBH3O9d.js";import"./index-CyNuLLO6.js";import"./index-DvrCbR8Y.js";import"./axisSelectors-BRgO3YR_.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-YBQaZJKr.js";import"./tags-1ets24TJ.js";import"./Layer-C3VZPYIO.js";import"./types-B3sod7lZ.js";import"./getTicks-DRkDubB9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Cf3noB5M.js";import"./index-Dsl9G0jq.js";import"./fillDefinitions-CZEHbT0u.js";import"./CartesianChart-4MvSQ8El.js";import"./chartDataContext-Cm78dVAo.js";import"./CategoricalChart-C22DGL23.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cqo59t8y.js";import"./Rectangle-BC9jsPZ2.js";import"./useAnimationId-DZEWFIWf.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DYTQSw2y.js";import"./tooltipContext-BnhoXdbR.js";import"./ErrorBarContext-WyeJqkv9.js";import"./activeRowSelectors-CCdhgw89.js";import"./activeStyles-DOIDaLfL.js";import"./SetGraphicalItem-B2HacDrs.js";import"./getZIndexFromUnknown-zuYBYXXv.js";import"./useEffectiveDataKey-BPvE9sCH.js";import"./Curve-BcRsX9aD.js";import"./step-De5UXAZU.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DqpUZwx8.js";import"./Dot-CCDALo2-.js";import"./Symbols-DeX7mcqx.js";import"./symbol-AoOBQK-S.js";import"./useIsDotOffScreen-D_ZC534y.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-2xGpdQ1v.js";import"./Sector-A789gQFm.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
