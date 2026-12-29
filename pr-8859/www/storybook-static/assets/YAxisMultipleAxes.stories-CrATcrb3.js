import{R as t}from"./iframe-CSYbsnRZ.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Cs-1l8fn.js";import{R as l}from"./zIndexSlice-BZRjrftc.js";import{C as x}from"./ComposedChart-D54tu_tT.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C-YYdh-B.js";import{L as a}from"./Line-C2PaWgex.js";import{X as c}from"./XAxis-CGWUrTA1.js";import{T as g}from"./Tooltip-p_ZvW5rT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-W4IkhYr-.js";import"./get-DkFe6FfX.js";import"./Label-CHJq413w.js";import"./Text-DbLetFU0.js";import"./ZIndexLayer-vO6FOyeH.js";import"./index-DVj5b6P5.js";import"./index-Do1h1M-k.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DCkuO9OJ.js";import"./redux-toolkit.esm-xOZQZQtP.js";import"./zoomAnimationRegistry-DZLyU1hy.js";import"./renderedTicksSlice-8bd7mGcK.js";import"./index-BPL8ULRm.js";import"./index-CSzeP254.js";import"./axisSelectors-DrxA-jMo.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DxWXv2Rr.js";import"./tags-1ets24TJ.js";import"./Layer-B28sm5JX.js";import"./types-C32iagKU.js";import"./getTicks-DhD-bLb4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C1W3xKPZ.js";import"./index-BLS8yhVN.js";import"./fillDefinitions-DX0xAMMr.js";import"./CartesianChart-BSPrTgQM.js";import"./chartDataContext-D_BzBxFh.js";import"./CategoricalChart-AD8jwDFw.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-b55HGHKA.js";import"./Rectangle-BPg-uMVz.js";import"./useAnimationId-OZluSlqI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D3ZU4ddg.js";import"./tooltipContext-DOt-C8dq.js";import"./ErrorBarContext-BJ-BModZ.js";import"./activeRowSelectors-D27aaEI3.js";import"./activeStyles-B9bO2kC4.js";import"./SetGraphicalItem-B-DVTOZs.js";import"./getZIndexFromUnknown-CEMlrVlL.js";import"./useEffectiveDataKey-CufRAcIw.js";import"./Curve-BdPxvokL.js";import"./step-CMXzN6P-.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CHRiiXxK.js";import"./Dot-DGmPTIuk.js";import"./Symbols-DRCXuO2k.js";import"./symbol-DlqVlgjP.js";import"./useIsDotOffScreen--qVYAvDw.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BxO-GI94.js";import"./Sector-BKT9lt-s.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
