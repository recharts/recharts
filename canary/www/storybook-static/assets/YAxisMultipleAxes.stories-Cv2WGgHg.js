import{R as t}from"./iframe-CQXXqzwa.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis--4FFDwX5.js";import{R as l}from"./zIndexSlice-lnzk1ILe.js";import{C as x}from"./ComposedChart-CfHZCrT8.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DryS9wKj.js";import{L as a}from"./Line-CtNGER7Q.js";import{X as c}from"./XAxis-Dn7bkSW7.js";import{T as g}from"./Tooltip-DfOwMR33.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-q0SdDpEG.js";import"./get-DkFe6FfX.js";import"./Label-BzqK2Dyb.js";import"./Text-DsTu2oSJ.js";import"./ZIndexLayer-CEhMjBSf.js";import"./index-DTvHnkQt.js";import"./index-CcbzFK7-.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BTG_4YTE.js";import"./redux-toolkit.esm-BNT7c9Gq.js";import"./zoomAnimationRegistry-CU_ZecTS.js";import"./renderedTicksSlice-SKAV8i-0.js";import"./index-_jjfwnIf.js";import"./index-BvtCuH3q.js";import"./axisSelectors-C-nXOSPu.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DrMTWWc0.js";import"./tags-1ets24TJ.js";import"./Layer-DZvqIsgN.js";import"./types-D1mAjIQv.js";import"./getTicks-DEAj1IiR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CMiHM1dI.js";import"./index-BALLTw0C.js";import"./fillDefinitions-BdvR8DCG.js";import"./CartesianChart-B0M7jLkX.js";import"./chartDataContext-_8IsapUA.js";import"./CategoricalChart-BFn3iog1.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BfNWHOC_.js";import"./Rectangle-VpLiqRoG.js";import"./useAnimationId-BMFN-XA3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-e2SovjuO.js";import"./tooltipContext-BENzOW9L.js";import"./ErrorBarContext-BBIy98Ju.js";import"./activeRowSelectors-CkO199Nz.js";import"./activeStyles-BvNIwNmA.js";import"./SetGraphicalItem-Fc5D5hwr.js";import"./getZIndexFromUnknown-BdpFG1wk.js";import"./useEffectiveDataKey-C7JyPgsU.js";import"./Curve-G_CsdYUb.js";import"./step-CfNpsxTC.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Cik-xDY8.js";import"./Dot-CdFgvBZi.js";import"./Symbols-CXnjCosP.js";import"./symbol-B_4zssf9.js";import"./useIsDotOffScreen-DMSHIvlh.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B8a0b32n.js";import"./Sector-BEgCAGji.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
