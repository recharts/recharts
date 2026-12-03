import{R as t}from"./iframe-B4e8_k8Z.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Dm54rH_o.js";import{R as l}from"./zIndexSlice-CdlBxSeW.js";import{C as x}from"./ComposedChart-CHmLa6XG.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DuK6hieH.js";import{L as a}from"./Line-97PvnYVA.js";import{X as c}from"./XAxis-BYsLajHC.js";import{T as g}from"./Tooltip-D_f-lpUa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgemFMKB.js";import"./get-cmkoey9f.js";import"./Label-DK8EA1j0.js";import"./Text-0crEHsOY.js";import"./ZIndexLayer-CBibagxX.js";import"./index-iIR_zHwd.js";import"./index-DpFMyQ87.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-6whLT6Mp.js";import"./redux-toolkit.esm-Dhm7iTLn.js";import"./axisSelectors-Br9S66F8.js";import"./diverging-C5NX7GHh.js";import"./CartesianAxis-CqyG1uVc.js";import"./Layer-Ba4bblTP.js";import"./types-efI9PxDn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BCxo11J8.js";import"./index-CcYi9a6Y.js";import"./index-D96XhJbk.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CKHh1376.js";import"./index-D2WG-wpD.js";import"./fillDefinitions-D5qW5ZdU.js";import"./CartesianChart-HAClk8o5.js";import"./chartDataContext-CxatgtEH.js";import"./CategoricalChart-BE7flgFR.js";import"./dataEntryStyles-DYAHFhb6.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DdgYYmhH.js";import"./useAnimationId-Dm8jPfkV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D-JFQi7z.js";import"./tooltipContext-CTzhD-1U.js";import"./ErrorBarContext-CmEF10v0.js";import"./activeStyles-BzeVopT9.js";import"./SetGraphicalItem-CE_nEu8n.js";import"./getZIndexFromUnknown-CTjXmqCX.js";import"./useEffectiveDataKey-txqzgvTQ.js";import"./useZoomAwareAnimation-B2_tsgt1.js";import"./omit-BxknRCDU.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-WPPXHgvB.js";import"./Curve-BpAXyjK6.js";import"./step-BNvFNA-I.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Be-g7KLI.js";import"./Dot-AIh2C5oJ.js";import"./Symbols-DQ_wxBQu.js";import"./symbol-Bkvv5tWw.js";import"./getUniqPayload-C_16YJ9-.js";import"./uniqBy-CLE_7zQF.js";import"./iteratee-BEJbGocR.js";import"./Cross-DNe7fAo9.js";import"./Sector-VO2GY_Lv.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
