import{R as t}from"./iframe-DrO2pF4n.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CIVxQFA6.js";import{R as l}from"./zIndexSlice-CYlY3U4L.js";import{C as x}from"./ComposedChart-Gbp0U4hE.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B6EnXnHb.js";import{L as a}from"./Line-BwftpuId.js";import{X as c}from"./XAxis-DeX8BCu1.js";import{T as g}from"./Tooltip-DRWMp9A9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dnt9swib.js";import"./get-cmkoey9f.js";import"./Label-CKWQY3K7.js";import"./Text-D2lIgNe9.js";import"./ZIndexLayer-f-upwzmC.js";import"./index-CieacA8s.js";import"./index-CKUo5ZQv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CuTcp4t5.js";import"./redux-toolkit.esm-bSAI8GOK.js";import"./axisSelectors-Bbh3fchb.js";import"./diverging-8NXWakTb.js";import"./CartesianAxis-DIz3z3bB.js";import"./Layer-B1l1D3gS.js";import"./types-CKGS4QeT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bd459vbc.js";import"./index-CVL2zrFQ.js";import"./index-CJfHb6C_.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DGHoGGQg.js";import"./index-BPdUxO02.js";import"./fillDefinitions-BbeyD_ZQ.js";import"./CartesianChart-BDhhO7EM.js";import"./chartDataContext-C1bsNEPw.js";import"./CategoricalChart-UDg0BP9m.js";import"./dataEntryStyles-Ct4k0MJ_.js";import"./Rectangle-BOgEnWjL.js";import"./useAnimationId-CKle67R0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-iQrZ7r5S.js";import"./tooltipContext-BAyeOn1S.js";import"./ErrorBarContext-D-N-mq5j.js";import"./activeStyles-Vax7Shxi.js";import"./SetGraphicalItem-XZgGPbik.js";import"./getZIndexFromUnknown-D7ysjJOE.js";import"./useEffectiveDataKey-6LaKyej8.js";import"./useZoomAwareAnimation-Do3dRZbR.js";import"./omit-DjdcylzX.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DtZaD4hd.js";import"./Curve-B9ZWYha6.js";import"./step-Djkv9LuB.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D9qsQiX9.js";import"./Dot-B6PpH71b.js";import"./Symbols-we_U8oIJ.js";import"./symbol-CvndgDHH.js";import"./getUniqPayload-Clufx5-g.js";import"./uniqBy-CRsbAN9e.js";import"./iteratee-_gxRtCeK.js";import"./Cross-ofbcOG1C.js";import"./Sector-CKau_gg-.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
