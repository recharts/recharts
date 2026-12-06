import{R as t}from"./iframe-BAckiTda.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-XEDccWB-.js";import{R as l}from"./zIndexSlice-DOqIufn7.js";import{C as x}from"./ComposedChart-0hWRpe80.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-A8OCWAoO.js";import{L as a}from"./Line-Bz2h0_2b.js";import{X as c}from"./XAxis-BsL85Y-h.js";import{T as g}from"./Tooltip-Bg6AklOW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-WqViQFR_.js";import"./get-cmkoey9f.js";import"./Label-DRp-kao9.js";import"./Text-CM3OYNiJ.js";import"./ZIndexLayer-DEzqFT7w.js";import"./index-CgTADvBe.js";import"./index-DV-H2wQv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DEb0SWw8.js";import"./redux-toolkit.esm-LAPAyUXX.js";import"./axisSelectors-B3ylXVVk.js";import"./diverging-pAgp6x_N.js";import"./CartesianAxis-CJWeujrp.js";import"./Layer-Ce-q_0cF.js";import"./types-CY4_E38V.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DAVTJXnS.js";import"./index-CKDHvBaB.js";import"./index-blGy-L0b.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BH2cVUyB.js";import"./index-DPoXaP3G.js";import"./fillDefinitions-BZfr1IQP.js";import"./CartesianChart-C9ZI-Hfs.js";import"./chartDataContext-C0X2dBp9.js";import"./CategoricalChart-9X-Hfb3f.js";import"./dataEntryStyles-D7iE0KeG.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CAqHjYek.js";import"./useAnimationId-BbRg3YYd.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bio7WX5t.js";import"./tooltipContext-BtBtwQ8s.js";import"./ErrorBarContext-CdhdEXI3.js";import"./activeStyles-BnxkXxtt.js";import"./SetGraphicalItem-3EsDPb3m.js";import"./getZIndexFromUnknown-Df7RnnGc.js";import"./useEffectiveDataKey-BSDEqaq8.js";import"./useZoomAwareAnimation-7rDsfFb1.js";import"./omit-CsVccShH.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-9Y1NkBtK.js";import"./Curve-Cqd3BgyI.js";import"./step-DJo2zI0j.js";import"./path-BBMZd4YL.js";import"./ActivePoints-sKK9X9cN.js";import"./Dot-BzqnOjAe.js";import"./Symbols-BgQr43qa.js";import"./symbol-QjAZZsrO.js";import"./getUniqPayload-CX29cw49.js";import"./uniqBy-CDoX1GYJ.js";import"./iteratee-C-8NhxiV.js";import"./Cross-CtbFYqjx.js";import"./Sector-rhdjomZE.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
