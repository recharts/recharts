import{R as t}from"./iframe-SOmUiS_4.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-C7l6zKhX.js";import{R as l}from"./zIndexSlice-BoyOteJG.js";import{C as x}from"./ComposedChart-y10D9hUi.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-z4M2EfK9.js";import{L as a}from"./Line--BIZTWPx.js";import{X as c}from"./XAxis-BL4ni-Eg.js";import{T as g}from"./Tooltip-DY9Yst9I.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gFlQTkNy.js";import"./get-DkFe6FfX.js";import"./Label-B3_vIMp5.js";import"./Text-DjMren6O.js";import"./ZIndexLayer-Cu3ZyPxF.js";import"./index-DetEJWCz.js";import"./index-BPx-Vy7G.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CopwLb-N.js";import"./redux-toolkit.esm-Ds4wsl0w.js";import"./axisSelectors-CGGrnvMa.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BIhtQs-6.js";import"./tags-1ets24TJ.js";import"./Layer-BKWUMVlc.js";import"./types-XYJ6NqPi.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dn4KgAOW.js";import"./index-Cym-5_Gb.js";import"./index-FuBW7uLg.js";import"./RechartsWrapper-DxnFAvVf.js";import"./index-CM7OXALZ.js";import"./fillDefinitions-pWzq3syx.js";import"./CartesianChart-ubI02mge.js";import"./chartDataContext-tmGKq8EH.js";import"./CategoricalChart-DoewSmnD.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Crwrn9Ud.js";import"./Rectangle-CGQthFEV.js";import"./useAnimationId-Du-su0ej.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DF6NooOx.js";import"./tooltipContext-DQy_Bw2D.js";import"./ErrorBarContext-DdYEpfmg.js";import"./activeStyles-CXbHAgQl.js";import"./SetGraphicalItem-D88lw2-7.js";import"./getZIndexFromUnknown-VFun9Pf0.js";import"./useEffectiveDataKey-BosvItZ-.js";import"./getRadiusAndStrokeWidthFromDot-CfMLbyye.js";import"./Curve-BS_Rx8f2.js";import"./step-MY92uwM-.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BgzPm35O.js";import"./Dot-D0Olz8pG.js";import"./Symbols-gH688tk6.js";import"./symbol-Cgh6FoKl.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-YhX5DUL1.js";import"./Sector-BOK9P8c_.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
