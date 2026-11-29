import{R as t}from"./iframe-DVtU0N0E.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-C7__K7Cx.js";import{R as l}from"./zIndexSlice-BK7d0DpW.js";import{C as x}from"./ComposedChart-DDHt6zrf.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DqeNO_tL.js";import{L as a}from"./Line-B_BZF9Od.js";import{X as c}from"./XAxis-Dq-K3ovz.js";import{T as g}from"./Tooltip-CJdz6d0T.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-n2izV-fN.js";import"./get-CjriyByo.js";import"./Label-CeiAtsZo.js";import"./Text-CwD9qAIi.js";import"./ZIndexLayer-CB56HWwt.js";import"./index-D1RFq_Cz.js";import"./index-BpUdN7xy.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C0J0ynjw.js";import"./redux-toolkit.esm-DLRu6B22.js";import"./axisSelectors-mY6oKJUw.js";import"./diverging-shtQwRm1.js";import"./CartesianAxis-COHsW-qB.js";import"./Layer-CGG1RLmj.js";import"./types-BGil_Wxb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-x4VcD6RQ.js";import"./index-C99k9CkK.js";import"./index-SEgGOxdc.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DwftD5Dh.js";import"./index-Cm-iD8rG.js";import"./fillDefinitions-B2u_letr.js";import"./CartesianChart-CTw6XB28.js";import"./chartDataContext--iOCIHT8.js";import"./CategoricalChart-jvisCXas.js";import"./dataEntryStyles-BUgymvcQ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BV2TPOOd.js";import"./useAnimationId-KA_PVeZZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Wvw6u__J.js";import"./tooltipContext-BTB0eNBl.js";import"./ErrorBarContext-D2en7b6S.js";import"./activeStyles-DxJh8bvb.js";import"./SetGraphicalItem-CFz_Ld5z.js";import"./getZIndexFromUnknown-zpT16sbM.js";import"./useEffectiveDataKey-Dxumv4aj.js";import"./omit-DYU2XhN5.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BWBDMcBl.js";import"./Curve-B001YDgo.js";import"./step-DTegPhCu.js";import"./path-BBMZd4YL.js";import"./ActivePoints-_m87o-Qk.js";import"./Dot-C2qqxyVq.js";import"./Symbols-cB012Emw.js";import"./symbol-BukDrgRs.js";import"./getUniqPayload-8J-MzOez.js";import"./uniqBy-CBFhfsOj.js";import"./iteratee-B6mRCVqg.js";import"./Cross-Ch4NEk_v.js";import"./Sector-56W3seHV.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
