import{R as t}from"./iframe-BEdxeNR1.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D8yzzd67.js";import{R as l}from"./zIndexSlice-DDBiKURv.js";import{C as x}from"./ComposedChart-CbSfXqFa.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B0gvzUN2.js";import{L as a}from"./Line-CH0AyEyb.js";import{X as c}from"./XAxis-CMBJ_Rr0.js";import{T as g}from"./Tooltip-DP2vqA-y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BrVt4X75.js";import"./get-DkFe6FfX.js";import"./Label-xLdHe4lB.js";import"./Text-CySIQFSI.js";import"./ZIndexLayer-D5lpyzTQ.js";import"./index-M06gAv5l.js";import"./index-DpFcUOED.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DqPyAe7s.js";import"./redux-toolkit.esm-D5pCEbRs.js";import"./zoomAnimationRegistry-D5UhrL8B.js";import"./renderedTicksSlice-BA0vKjuw.js";import"./index-oAbr_vBu.js";import"./index-SRuVGOI3.js";import"./axisSelectors-Ci9sTi73.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CvYSAEkL.js";import"./tags-1ets24TJ.js";import"./Layer-D5dMoPtW.js";import"./types-B8fVb1M9.js";import"./getTicks-B2b4qqIR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DR57Yk_3.js";import"./index-DQdpgzOH.js";import"./fillDefinitions-CWfDHveR.js";import"./CartesianChart-BdEAOGBW.js";import"./chartDataContext-Ce7je4LC.js";import"./CategoricalChart-B2vMotsb.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CIdvnNu_.js";import"./Rectangle-DI6nNUKp.js";import"./useAnimationId-DEI1ZO7S.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CyploL3g.js";import"./tooltipContext-DrJwaBAN.js";import"./ErrorBarContext-BSA4S9L7.js";import"./activeRowSelectors-CJC6RPIj.js";import"./activeStyles-D7tzppYN.js";import"./SetGraphicalItem-CIKMZn6-.js";import"./getZIndexFromUnknown-BQXc7sTh.js";import"./useEffectiveDataKey-Bg29oSM3.js";import"./combineBarPosition-V-kriWdL.js";import"./Curve-BHWTN6F7.js";import"./step-DnYL7yKj.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DfOgw5VZ.js";import"./Dot-De6QmpoJ.js";import"./Symbols-0a7M70NZ.js";import"./symbol-Ctk7xwyJ.js";import"./useIsDotOffScreen-Dvqy5dX2.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BSdjDBNL.js";import"./Sector-CRKhLkDH.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
