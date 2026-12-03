import{R as t}from"./iframe-YES2Ckz3.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Tl6FPEN-.js";import{R as l}from"./zIndexSlice-C5d_cOtr.js";import{C as x}from"./ComposedChart-BhSd27yf.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bml7Axlg.js";import{L as a}from"./Line-aqYXVGhj.js";import{X as c}from"./XAxis-D5ToUURY.js";import{T as g}from"./Tooltip-BRJqYMLk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-2GmAlAKa.js";import"./get-cmkoey9f.js";import"./Label-kUxlwAH4.js";import"./Text-s3P3s4ya.js";import"./ZIndexLayer-CsNWDCff.js";import"./index-0mbndSKq.js";import"./index-Bbc2dnkx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dg0UIG7h.js";import"./redux-toolkit.esm-DQJpilqE.js";import"./axisSelectors-DUTGQ1iL.js";import"./diverging-Bv6kkPpe.js";import"./CartesianAxis-CypXyGaK.js";import"./Layer-BF9H629b.js";import"./types-CuouPOH9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B6ecnPoX.js";import"./index-B1I4JYMt.js";import"./index-BgHyqKbf.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-I1DhdpQj.js";import"./index-DHILt8A8.js";import"./fillDefinitions-C4EKro_k.js";import"./CartesianChart-clapyJz8.js";import"./chartDataContext-NkinOLo6.js";import"./CategoricalChart-BNX_4yzd.js";import"./dataEntryStyles-Brzb6BmP.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B6G-BIdG.js";import"./useAnimationId-3zORUpbE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CoDkLHPZ.js";import"./tooltipContext-moIMANfB.js";import"./ErrorBarContext-DcUzibLm.js";import"./activeStyles-DAi2um31.js";import"./SetGraphicalItem-D5kETFZy.js";import"./getZIndexFromUnknown-CxsH_gCX.js";import"./useEffectiveDataKey-DF_6F6w4.js";import"./useZoomAwareAnimation-zO9XGZHR.js";import"./omit-B4BczW2L.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-D7i5BLUL.js";import"./Curve-B2J3Li1S.js";import"./step-lAqUi-fr.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dmx0vxo7.js";import"./Dot-BwA6kO6q.js";import"./Symbols-DozNVu49.js";import"./symbol-Dtrbk_4t.js";import"./getUniqPayload-DNRmoPCl.js";import"./uniqBy-BKBx2lGT.js";import"./iteratee-DbNTRSMO.js";import"./Cross-DwzHTxOx.js";import"./Sector-CDIriO2O.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
