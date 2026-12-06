import{R as t}from"./iframe-DW526MEP.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Cp3wBVgi.js";import{R as l}from"./zIndexSlice-BuXOsYUm.js";import{C as x}from"./ComposedChart-dtXiHfIP.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-D571wvja.js";import{L as a}from"./Line-CjXPZObC.js";import{X as c}from"./XAxis-BHemFM5W.js";import{T as g}from"./Tooltip-AGulRQ4h.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPQx-TT-.js";import"./get-cmkoey9f.js";import"./Label-StUx6drn.js";import"./Text-CoYT9cqG.js";import"./ZIndexLayer-8McWmhTy.js";import"./index-DWPBd3i-.js";import"./index-Cy0wBl3y.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CXHM-IUH.js";import"./redux-toolkit.esm-0De43w1e.js";import"./axisSelectors-Dbmecuay.js";import"./diverging-CoGO5YnL.js";import"./CartesianAxis-G5TACg_m.js";import"./Layer-CRiwPzwz.js";import"./types-Dmrlnlkv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-bwHkRj0d.js";import"./index-CYYu7S4W.js";import"./index-Dv7npdy9.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-YBpA41H_.js";import"./index-CsrZZ_zF.js";import"./fillDefinitions-BFQqTcMD.js";import"./CartesianChart-Djvb03Fq.js";import"./chartDataContext-B4WNEP4W.js";import"./CategoricalChart-CQeJqlfL.js";import"./dataEntryStyles-BPHk6Qbq.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-AsLuRiz9.js";import"./useAnimationId-BV59BaLP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DGSU0Jes.js";import"./tooltipContext-fJ0W9F6H.js";import"./ErrorBarContext-C_KDgTYM.js";import"./activeStyles-DYhY8xvU.js";import"./SetGraphicalItem-BWxDUOSB.js";import"./getZIndexFromUnknown-CzzOT37R.js";import"./useEffectiveDataKey-BLLfRAuF.js";import"./useZoomAwareAnimation-D9s8jrA5.js";import"./omit-CaqZo9un.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BJsWYVNI.js";import"./Curve-OYZ7g0vV.js";import"./step-FMnmXl-r.js";import"./path-BBMZd4YL.js";import"./ActivePoints-X3E8bzGo.js";import"./Dot-CSd5jRk5.js";import"./Symbols-Bg34TerX.js";import"./symbol-zCgG2tcX.js";import"./getUniqPayload-BVC67vtK.js";import"./uniqBy-BkoGgXu1.js";import"./iteratee-BPRxDx8f.js";import"./Cross-BWrI1uAz.js";import"./Sector-C3iRuBA1.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
