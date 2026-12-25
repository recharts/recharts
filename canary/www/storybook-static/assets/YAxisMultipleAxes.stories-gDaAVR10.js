import{R as t}from"./iframe-BX8sIZS1.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BXc3rVHB.js";import{R as l}from"./zIndexSlice-DrTlyTBV.js";import{C as x}from"./ComposedChart-BB-FyEm0.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CSg4XVvC.js";import{L as a}from"./Line-D2PCfqIA.js";import{X as c}from"./XAxis-v3Bnx7Dz.js";import{T as g}from"./Tooltip-Cqy55obP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiZ7KpdS.js";import"./get-DkFe6FfX.js";import"./Label-Dcpl1Ek9.js";import"./Text-C_Y1VShP.js";import"./ZIndexLayer-6oZFZP9Y.js";import"./index-Ib4DQBS-.js";import"./index--TC6GV2G.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CCOCprU6.js";import"./redux-toolkit.esm-BexaJwUr.js";import"./axisSelectors-Dpmob2xQ.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DYixb2cg.js";import"./tags-1ets24TJ.js";import"./Layer-CZYOTSzc.js";import"./types-aJ27gkYQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-aA_bmIKd.js";import"./index-DRRpqQ_B.js";import"./index-DI-v7bkk.js";import"./RechartsWrapper-DlQFYab0.js";import"./index-CdUcz9vM.js";import"./fillDefinitions-ClIIu5QD.js";import"./CartesianChart-X-esWSHy.js";import"./chartDataContext-CrEKuBM5.js";import"./CategoricalChart-CQJBYuvz.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CmhnwkfQ.js";import"./Rectangle-e3aKHLzg.js";import"./useAnimationId-Dq5dh_Cm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPoLFIXi.js";import"./tooltipContext-rfRHvaTM.js";import"./ErrorBarContext-D4RbdIzI.js";import"./activeStyles-CfmOlSYR.js";import"./SetGraphicalItem-C6YmRUH1.js";import"./getZIndexFromUnknown-nWdwe3kh.js";import"./useEffectiveDataKey-CnFhOQc3.js";import"./Curve-z8Qffyna.js";import"./step-QnIz-uVu.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BiuD2-aJ.js";import"./Dot-DVcgAZwW.js";import"./Symbols-Bv5umxNr.js";import"./symbol-Dqpyq6R8.js";import"./useIsDotOffScreen-CgzzuXys.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CdTdIbER.js";import"./Sector-B6iOXiON.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Mt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Mt as __namedExportsOrder,Kt as default};
