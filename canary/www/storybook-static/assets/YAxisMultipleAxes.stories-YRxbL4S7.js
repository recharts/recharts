import{R as t}from"./iframe-de_iHg7s.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BAUXbMMh.js";import{R as l}from"./zIndexSlice-BxYYqZ07.js";import{C as x}from"./ComposedChart-EO92AtHg.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DOLwk1Vn.js";import{L as a}from"./Line-YuHl-Tke.js";import{X as c}from"./XAxis-CaU4Jfox.js";import{T as g}from"./Tooltip-DWwUZdF6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B3y8yVXc.js";import"./get-cmkoey9f.js";import"./Label-CVnnmEII.js";import"./Text-CRBpC81N.js";import"./ZIndexLayer-DR-wNcjM.js";import"./index-DVX_qNoT.js";import"./index-DSF_1H5X.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-1GuFaS2O.js";import"./redux-toolkit.esm-D33U7jXK.js";import"./axisSelectors-CNVKbFNz.js";import"./diverging-DK4LpQ2Y.js";import"./CartesianAxis-Bj6NpR-L.js";import"./Layer-D47fj02h.js";import"./types-DjcqQXp1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-AjKaEQMd.js";import"./index-DYoePCKx.js";import"./index-CW8QIe0z.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Bq99EamB.js";import"./index-Ck8bdvFQ.js";import"./fillDefinitions-CPXFx2mX.js";import"./CartesianChart-9gDdvWTT.js";import"./chartDataContext-CAsA25n0.js";import"./CategoricalChart-DAms0fKp.js";import"./dataEntryStyles-B2IS8F-8.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CgiK43hB.js";import"./useAnimationId-DG6sRNYx.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BT3KYPD3.js";import"./tooltipContext-BoQsKwNe.js";import"./ErrorBarContext-DAmuLl83.js";import"./activeStyles-C0nKBMtR.js";import"./SetGraphicalItem-DnfpyR3Q.js";import"./getZIndexFromUnknown-Btgc9nmm.js";import"./useEffectiveDataKey-C2sXqLJq.js";import"./useZoomAwareAnimation-CpHDTsTc.js";import"./omit-B8Bd4BXG.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-C1S3NjuI.js";import"./Curve-BXFWVWVT.js";import"./step-BNKaQq0S.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Bi29oxuk.js";import"./Dot-CHRS3fO4.js";import"./Symbols-BDOrpCEX.js";import"./symbol-CvFcjDT6.js";import"./getUniqPayload-CXQKupgw.js";import"./uniqBy-B4c4IAOS.js";import"./iteratee-CHWOz5-R.js";import"./Cross-C_ZsxmKe.js";import"./Sector-BpG0b3p5.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
