import{R as t}from"./iframe-CzRqf1VG.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BTvRRjyM.js";import{R as l}from"./zIndexSlice-dm2tYaTO.js";import{C as x}from"./ComposedChart-CezZMhSK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bvo6l4pL.js";import{L as a}from"./Line-Cb6FzxTU.js";import{X as c}from"./XAxis-BqdG6Bkk.js";import{T as g}from"./Tooltip-DlSVz589.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D24ogZDc.js";import"./get-DkFe6FfX.js";import"./Label-JEg1r5ST.js";import"./Text-BO1E4dF1.js";import"./ZIndexLayer-DhLhucrU.js";import"./index-CATk9euX.js";import"./index-G97c_3XR.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-fiTXw5ds.js";import"./redux-toolkit.esm-CcU1rvlY.js";import"./zoomAnimationRegistry-Dbtlsz0S.js";import"./renderedTicksSlice-C0irHMiY.js";import"./index-BVWQRdM2.js";import"./index-CfbmfIQm.js";import"./axisSelectors-C-0n85Li.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BLSGureN.js";import"./tags-1ets24TJ.js";import"./Layer-D8nKJeCI.js";import"./types-BDhzc4gc.js";import"./getTicks-B8JcWAiP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-h-0P6gFS.js";import"./index-aa8QseeC.js";import"./fillDefinitions-BHTBhBkJ.js";import"./CartesianChart-DmifJm7b.js";import"./chartDataContext-BSYWW9RP.js";import"./CategoricalChart-1mDvBA9Y.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-8pdNPTLb.js";import"./Rectangle-4h1G0n0L.js";import"./useAnimationId-CCMTw3EL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CV6ow5jK.js";import"./tooltipContext--_dlY-Mn.js";import"./ErrorBarContext-Cmq8WBOF.js";import"./activeRowSelectors-a-7qPVkC.js";import"./activeStyles-DI5P6US1.js";import"./SetGraphicalItem-diJxBfLt.js";import"./getZIndexFromUnknown-DWUa1NQH.js";import"./useEffectiveDataKey-DQ_1PJF9.js";import"./combineBarPosition-DQK8AzA4.js";import"./Curve-DX1b1yVd.js";import"./step-BK1DSkvD.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dm4WoLW2.js";import"./Dot-B338owqj.js";import"./Symbols-MV7jYYQy.js";import"./symbol-DETzyOk2.js";import"./useIsDotOffScreen-BamiRjJ8.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BfL4gDDr.js";import"./Sector-BlTwXIK4.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
