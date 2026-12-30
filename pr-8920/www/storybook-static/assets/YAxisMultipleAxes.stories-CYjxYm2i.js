import{R as t}from"./iframe-DY8fbp2p.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BDw0UiMt.js";import{R as l}from"./zIndexSlice-CHr80L-O.js";import{C as x}from"./ComposedChart-BuxMX021.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BdPtDRFr.js";import{L as a}from"./Line-479r67oM.js";import{X as c}from"./XAxis-D2_r9PW1.js";import{T as g}from"./Tooltip-ON3umdy4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B4imLoeP.js";import"./get-DkFe6FfX.js";import"./Label-Bvf4uzog.js";import"./Text-D8iXiSaA.js";import"./ZIndexLayer-BJL6Zq96.js";import"./index-DrchQ3Ny.js";import"./index-BRw1wiJR.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CD191nBs.js";import"./redux-toolkit.esm-jQWXNEll.js";import"./zoomAnimationRegistry-4vcW5GDL.js";import"./renderedTicksSlice-DJsKl0vq.js";import"./index-B0PfQ5ya.js";import"./index-B4lwobCe.js";import"./axisSelectors-CccJIVkF.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DyyeKNrF.js";import"./tags-1ets24TJ.js";import"./Layer-CAatq6FV.js";import"./types-DVDMjIIY.js";import"./getTicks-CDKheLE7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Lok6rbgj.js";import"./index-BFSlP9mQ.js";import"./fillDefinitions-B9ovOBWo.js";import"./CartesianChart-DVXcnvQw.js";import"./chartDataContext-Cs8YbyjY.js";import"./CategoricalChart-g0Lqq3jv.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CP6MVNAk.js";import"./Rectangle-D5QkrNzV.js";import"./useAnimationId-BoOnU-aw.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BuHVAYpD.js";import"./tooltipContext-VN1NmqXn.js";import"./ErrorBarContext-DgOOTSXt.js";import"./activeRowSelectors-B9EKfr0R.js";import"./activeStyles-D0Trzsa_.js";import"./SetGraphicalItem-CtG_j8Lq.js";import"./getZIndexFromUnknown-yxG7unGy.js";import"./useEffectiveDataKey-BRNQHpBa.js";import"./Curve-D6N2FYXS.js";import"./step-BMoQwwm5.js";import"./path-BBMZd4YL.js";import"./ActivePoints-7LwRdVYY.js";import"./Dot-FjBQOG-p.js";import"./Symbols-BUDBuxAH.js";import"./symbol-pD_qpC3d.js";import"./useIsDotOffScreen-DvzRMTAu.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-YBIV9usj.js";import"./Sector-DJYaz5H8.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
