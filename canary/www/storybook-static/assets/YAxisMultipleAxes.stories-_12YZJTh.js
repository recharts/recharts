import{R as t}from"./iframe-DzthBYZt.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Bnw6z-9p.js";import{R as l}from"./zIndexSlice-BEpJov5u.js";import{C as x}from"./ComposedChart-CZ2oEr3X.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DHJQgJYV.js";import{L as a}from"./Line-CjmMpktq.js";import{X as c}from"./XAxis-C5h9vJdy.js";import{T as g}from"./Tooltip-C2llfKj2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DEfT8M9a.js";import"./get-cmkoey9f.js";import"./Label-OzVVxp-9.js";import"./Text-pChCL-5H.js";import"./ZIndexLayer-9IUZRBY8.js";import"./index-U0l50YLF.js";import"./index-nwW05rAR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B5W6divV.js";import"./redux-toolkit.esm-BoAbQbWW.js";import"./axisSelectors-kXjGN2da.js";import"./diverging-YqNElM9u.js";import"./CartesianAxis-Dxt3Zv5Q.js";import"./Layer-BDfba7Jl.js";import"./types-BR4bX9PV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CuyLe65h.js";import"./index-CHKmP4QD.js";import"./index-t71xcHn0.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-L3CfS_7R.js";import"./index-C54fTeh5.js";import"./fillDefinitions-DnYplCGu.js";import"./CartesianChart-1MCK8zFq.js";import"./chartDataContext-iCkPeVZm.js";import"./CategoricalChart-Cu4Sg0AW.js";import"./dataEntryStyles-BRNI2Jq9.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BoNLafyH.js";import"./useAnimationId-B8S2grig.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CikYXIG_.js";import"./tooltipContext-CFnWu5TX.js";import"./ErrorBarContext-CoIu-NXk.js";import"./activeStyles-DXuYBkWN.js";import"./SetGraphicalItem-CKV0fRzz.js";import"./getZIndexFromUnknown-BAFJXTDe.js";import"./useEffectiveDataKey-CR5Up-rh.js";import"./useZoomAwareAnimation-uP-bc0gK.js";import"./omit--yQJV-ka.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BMfctWBY.js";import"./Curve-B6xuPN7L.js";import"./step-hgT-7iLg.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DJ--Rf80.js";import"./Dot-lrdoeUaX.js";import"./Symbols-Dj-3AmvY.js";import"./symbol-dqbUL8g-.js";import"./getUniqPayload-Bc5NWcT1.js";import"./uniqBy-C5qLi-Lm.js";import"./iteratee-CypAb78U.js";import"./Cross-Bei_TRX6.js";import"./Sector-DX6g8zbj.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
