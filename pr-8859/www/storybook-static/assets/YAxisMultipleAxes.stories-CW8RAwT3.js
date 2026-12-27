import{R as t}from"./iframe-ByZRKe2t.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-ClKdpPPX.js";import{R as l}from"./zIndexSlice-BI763qeY.js";import{C as x}from"./ComposedChart-DTkveEUl.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B6hlBs3L.js";import{L as a}from"./Line-DrVY7emk.js";import{X as c}from"./XAxis-ia2Vx7qP.js";import{T as g}from"./Tooltip-BV9W0Fte.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DzJe5H0G.js";import"./get-DkFe6FfX.js";import"./Label-slJTpkZW.js";import"./Text-BZRbid5O.js";import"./ZIndexLayer-Cr1cPCjx.js";import"./index-CVpX0tUM.js";import"./index-DnUNRZTF.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-ZEgbgYoS.js";import"./redux-toolkit.esm-BonSsmvG.js";import"./zoomAnimationRegistry-Jfqeb_9O.js";import"./renderedTicksSlice-BlRDP4sW.js";import"./index-CvQmq-62.js";import"./index-DMqk9Ude.js";import"./axisSelectors-_X81CmoR.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-5zfA59SD.js";import"./tags-1ets24TJ.js";import"./Layer-BvF49DIU.js";import"./types-KOVht2dx.js";import"./getTicks-Dp7ydBjM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C_LVT2Dw.js";import"./index-CtKVFtXY.js";import"./fillDefinitions-PBnQ_QdS.js";import"./CartesianChart-CuWjXuhH.js";import"./chartDataContext-Cu69_zy9.js";import"./CategoricalChart-DO7Anvfd.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-pDBEJZNW.js";import"./Rectangle-QQQE_Mjy.js";import"./useAnimationId-U8vWybuk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DCDWshdd.js";import"./tooltipContext-C35xLA1j.js";import"./ErrorBarContext-DTHdi8rn.js";import"./activeRowSelectors-33qTZBq4.js";import"./activeStyles-CxywsuGm.js";import"./SetGraphicalItem-DAZGnv-c.js";import"./getZIndexFromUnknown-DvnZLcnL.js";import"./useEffectiveDataKey-BC966VES.js";import"./Curve-271_bd5_.js";import"./step-ejeYM7Wn.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C8cIWNiS.js";import"./Dot-CT3b2GAO.js";import"./Symbols-HOdev2to.js";import"./symbol-DGb7d8nr.js";import"./useIsDotOffScreen-DS_0dLJ4.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-tsb-vkRN.js";import"./Sector-DjO3Atu-.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
