import{R as t}from"./iframe-BvGHkup2.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CxhotR8h.js";import{R as l}from"./zIndexSlice-BINtkx3K.js";import{C as x}from"./ComposedChart-BlVa1U95.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-D6Dw145N.js";import{L as a}from"./Line-BcSoSsMX.js";import{X as c}from"./XAxis-BKw4eDhf.js";import{T as g}from"./Tooltip-DOsretaH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZ4U9fE9.js";import"./get-DleaNqK5.js";import"./Label-9aD-kQ5V.js";import"./Text-BZdRNPF_.js";import"./ZIndexLayer-4HYabSFe.js";import"./index-C0nwlgRz.js";import"./index-C8F4uwsw.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BhwwkUxx.js";import"./redux-toolkit.esm-CBK8kW52.js";import"./axisSelectors-BJT7H4_l.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CK2s0UM9.js";import"./Layer-CJy1a1aZ.js";import"./types-BceUJtiK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B_FuVosc.js";import"./index-DieDnYAF.js";import"./index-CNz-YkFC.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-BGXi_px_.js";import"./index-B4baU4AU.js";import"./fillDefinitions-C3Faix98.js";import"./CartesianChart-eNtA-rs3.js";import"./chartDataContext-d6N_KQt-.js";import"./CategoricalChart-DSb1brjI.js";import"./dataEntryStyles-BUAx3jRf.js";import"./Rectangle-OqJUGBP-.js";import"./useAnimationId-0S5hWBb2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CZ0umqyj.js";import"./tooltipContext-rh8j16up.js";import"./ErrorBarContext-D1YywajL.js";import"./activeStyles-BrxISjQj.js";import"./SetGraphicalItem-B4pxlTWY.js";import"./getZIndexFromUnknown-BFD01Gdm.js";import"./useEffectiveDataKey-JZPsWZop.js";import"./omit-DbKMnj29.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-DJcUhQXU.js";import"./Curve-DhVnuCuX.js";import"./step-CAqkzHCw.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CzMksm69.js";import"./Dot-DqJo5T8_.js";import"./Symbols-lF5ALsrd.js";import"./symbol-DdpJzpT-.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dzk4vYgF.js";import"./Sector-DQH_t6Ig.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
