import{R as t}from"./iframe-fxXOGGFJ.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-7xxPCl5s.js";import{R as l}from"./zIndexSlice-ANnOZCR4.js";import{C as x}from"./ComposedChart-B4wMaIF-.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DIJ7HQz4.js";import{L as a}from"./Line-B58n6xCQ.js";import{X as c}from"./XAxis-CjGJWQ8W.js";import{T as g}from"./Tooltip-FTkKQZ3M.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D65PdDQf.js";import"./get-DkFe6FfX.js";import"./Label-DYUQmiOV.js";import"./Text-DqUdGcjc.js";import"./ZIndexLayer-D5r5QeH4.js";import"./index-BBAptbjI.js";import"./index-eqkRxEhB.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BGTmJTTH.js";import"./redux-toolkit.esm-NNfPfEDG.js";import"./zoomAnimationRegistry-C36DQqXA.js";import"./renderedTicksSlice-CRe6YrOc.js";import"./index-C2WKMQmN.js";import"./index-VjyPOBY2.js";import"./axisSelectors-CUYPvWCK.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-9Lw_USqR.js";import"./tags-1ets24TJ.js";import"./Layer-CMlCeTA1.js";import"./types-qibUZlb0.js";import"./getTicks-CTPIAhJe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BvzjDTss.js";import"./index-C83H5wcw.js";import"./fillDefinitions-BgSeNuLm.js";import"./CartesianChart-82Ipb7N8.js";import"./chartDataContext-Bmp9FsS7.js";import"./CategoricalChart-CwOofm3n.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BlFv6p-n.js";import"./Rectangle-Bb-63nVm.js";import"./useAnimationId-DewFjA9Z.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C57bNLqn.js";import"./tooltipContext-DYXvGU3d.js";import"./ErrorBarContext-CaTBC_Bc.js";import"./activeRowSelectors-Mgc1eXoC.js";import"./activeStyles-CljZQPjT.js";import"./SetGraphicalItem-Cr1ubbld.js";import"./getZIndexFromUnknown-BHoNOqxS.js";import"./useEffectiveDataKey-DsNnBcB5.js";import"./Curve-BbLOz4XG.js";import"./step-Oc__9YEV.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DSOe3nu7.js";import"./Dot-C28C-x_M.js";import"./Symbols-C_ohCHGx.js";import"./symbol--OsKWJvr.js";import"./useIsDotOffScreen-DLdOYbIx.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D5CrtQfz.js";import"./Sector-CNDNHSWi.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
