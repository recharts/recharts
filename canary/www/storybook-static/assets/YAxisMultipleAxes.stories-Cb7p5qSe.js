import{R as t}from"./iframe-CU5nsyqM.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BwRlA3XP.js";import{R as l}from"./zIndexSlice-DVnMkz-c.js";import{C as x}from"./ComposedChart-DBDb3jMw.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CgtPvoX8.js";import{L as a}from"./Line-Boa_3TRb.js";import{X as c}from"./XAxis-DlPZbLMB.js";import{T as g}from"./Tooltip-DDTgqb8C.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DSKtdfZB.js";import"./get-DkFe6FfX.js";import"./Label-YoWZdKlv.js";import"./Text-BcgdaiiD.js";import"./ZIndexLayer-C0Wj8kPR.js";import"./index-DBxfR7aX.js";import"./index-CwCmMSmn.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CDyasren.js";import"./redux-toolkit.esm-CC_1QuUM.js";import"./zoomAnimationRegistry-CuWmjr8j.js";import"./renderedTicksSlice-iWwIX_ZR.js";import"./index-O4O7-udP.js";import"./index-CoZKBeqo.js";import"./axisSelectors-Ce6G_bZq.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-B7giTbzL.js";import"./tags-1ets24TJ.js";import"./Layer-B9yQtoEO.js";import"./types-DJiHeotk.js";import"./getTicks-CbOlofoo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DW5rarFW.js";import"./index-Co59G4Mz.js";import"./fillDefinitions-DCFtuGHY.js";import"./CartesianChart-COTjKIJd.js";import"./chartDataContext-DaNwEthG.js";import"./CategoricalChart-mB9sbr8L.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-6XMucK_8.js";import"./Rectangle-C5ol-ydV.js";import"./useAnimationId-0eMnfK1g.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CMMb8lQa.js";import"./tooltipContext-HAyUbr8e.js";import"./ErrorBarContext-DXXe2sjU.js";import"./activeRowSelectors-DIOvpTwk.js";import"./activeStyles-CyQs7ON-.js";import"./SetGraphicalItem-hQrY0laX.js";import"./getZIndexFromUnknown-CPKXLa_V.js";import"./useEffectiveDataKey-wmMDT1ox.js";import"./Curve-PTht170f.js";import"./step-SZLjtZFH.js";import"./path-BBMZd4YL.js";import"./ActivePoints-j_37YkCT.js";import"./Dot-BJllcpYa.js";import"./Symbols-DOdnxXoj.js";import"./symbol-Dah_HMsn.js";import"./useIsDotOffScreen-C4wR22ui.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DM6NzSLU.js";import"./Sector-B8vOBEWb.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
