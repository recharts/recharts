import{R as t}from"./iframe-DyHKNaMK.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DQN5toKv.js";import{R as l}from"./zIndexSlice-BlcmPhMi.js";import{C as x}from"./ComposedChart-C0OUV0CE.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BndVdosD.js";import{L as a}from"./Line-Dgfgn_r0.js";import{X as c}from"./XAxis-BNTOptrn.js";import{T as g}from"./Tooltip-C-Qdap86.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C4DL3ybz.js";import"./get-DleaNqK5.js";import"./Label-BAqIxeys.js";import"./Text-BEmQTkHG.js";import"./ZIndexLayer-DUlP2W9e.js";import"./index-1fhb19Rb.js";import"./index-CaLsCO79.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CCOI8frb.js";import"./redux-toolkit.esm-BZX0tr8e.js";import"./axisSelectors-BhaTcKSs.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CrsouhUm.js";import"./Layer-CRSFQson.js";import"./types-Hb2DYnXt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C_JI-UEZ.js";import"./index-BzAB-CPY.js";import"./index-DnYuFd0J.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-Bo5hHSF6.js";import"./index-20-QTE1-.js";import"./fillDefinitions-CCvaCytZ.js";import"./CartesianChart-DTDcxvoU.js";import"./chartDataContext-CI86d71_.js";import"./CategoricalChart-DEy-o97x.js";import"./dataEntryStyles-CjAPjED6.js";import"./Rectangle-DvdpvoEa.js";import"./useAnimationId-CVSp02To.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DSuDYUj9.js";import"./tooltipContext-B7OQu7Rm.js";import"./ErrorBarContext-CVYvfAZl.js";import"./activeStyles-Oy7x7z-o.js";import"./SetGraphicalItem-oFD7cs0X.js";import"./getZIndexFromUnknown-BoLhMfaE.js";import"./useEffectiveDataKey-KManJDKP.js";import"./omit-BXso-U5m.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-rGJD8Yod.js";import"./Curve-n9C-wtq4.js";import"./step-BiyKUkmx.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D82duBXn.js";import"./Dot-CgcHvNEp.js";import"./Symbols-UNi2EuAI.js";import"./symbol-DTpHXndG.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CROFWpS3.js";import"./Sector-DUuhzKxp.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
