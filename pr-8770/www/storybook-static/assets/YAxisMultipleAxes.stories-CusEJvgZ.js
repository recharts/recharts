import{R as t}from"./iframe-E51vbfP9.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CNcIkmsw.js";import{R as l}from"./zIndexSlice-SFaT65ei.js";import{C as x}from"./ComposedChart-Clai3bRp.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-ChSZV881.js";import{L as a}from"./Line-C31X0DA_.js";import{X as c}from"./XAxis-DbWRhFAp.js";import{T as g}from"./Tooltip-gN5JlOIh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQxkV0sb.js";import"./get-DkFe6FfX.js";import"./Label-BIxT4xW_.js";import"./Text-DpteAe9c.js";import"./ZIndexLayer-sMKCwdrO.js";import"./index-BrPAAOPQ.js";import"./index-DM_APMEu.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D6LkvJTn.js";import"./redux-toolkit.esm-CO9VV7At.js";import"./axisSelectors-yQwLODTD.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bs791PAo.js";import"./tags-1ets24TJ.js";import"./Layer-BCO5JkR1.js";import"./types-yVMC-jHe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D4ahpKKQ.js";import"./index-zgrNKHyc.js";import"./index-Cu9yjZyk.js";import"./RechartsWrapper-D99ax1dw.js";import"./index-B2pcP4T0.js";import"./fillDefinitions-CiJR3PP1.js";import"./CartesianChart-TTkFGTNs.js";import"./chartDataContext-C66o1TCB.js";import"./CategoricalChart-DEXy6CGJ.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DFDKGMyT.js";import"./Rectangle-DC4lgSC_.js";import"./useAnimationId-DRu2elF0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BAydyLRw.js";import"./tooltipContext-CWffNc-W.js";import"./ErrorBarContext-J3HgA2Gj.js";import"./activeStyles-7gEmYaeG.js";import"./SetGraphicalItem-CYf63JyF.js";import"./getZIndexFromUnknown-BAX_Reh-.js";import"./useEffectiveDataKey-DwaQ7jR4.js";import"./Curve-BxAsDs1n.js";import"./step-DLKsbFHL.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B1pay3aX.js";import"./Dot-CDXRgZyq.js";import"./Symbols-CS__4un9.js";import"./symbol-19PweQod.js";import"./useIsDotOffScreen-BL-Xd7-Z.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BI12DLj_.js";import"./Sector-kFcUdeP1.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
