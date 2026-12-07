import{R as t}from"./iframe-DZfJTIw5.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DmoDHip2.js";import{R as l}from"./zIndexSlice-D367QOeS.js";import{C as x}from"./ComposedChart-YYHLZ9W5.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DIbWFmH7.js";import{L as a}from"./Line-bjnK2tQS.js";import{X as c}from"./XAxis-_3_5SKUf.js";import{T as g}from"./Tooltip-B689odrR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-VdIrAHVm.js";import"./get-cmkoey9f.js";import"./Label-QsOIE7RM.js";import"./Text-BQ0n2fZH.js";import"./ZIndexLayer-DUU0vSL6.js";import"./index-C-BlHFhq.js";import"./index-Djj6N2wC.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-9RuZC31O.js";import"./redux-toolkit.esm-DtDLN2J2.js";import"./axisSelectors-DQQ2XRDG.js";import"./diverging-Bsd-0iIx.js";import"./CartesianAxis-D6RAxW2s.js";import"./Layer-B8c99vFy.js";import"./types-Df2-yJs-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BxobEBa_.js";import"./index-BN7SKSKb.js";import"./index-CtNa1L9u.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BEpzi2wv.js";import"./index-Cuoh9Zc5.js";import"./fillDefinitions-DZb5YOkT.js";import"./CartesianChart-zD24zNja.js";import"./chartDataContext-Bix_x1zR.js";import"./CategoricalChart-BCTl5kZt.js";import"./dataEntryStyles-C9umQAxh.js";import"./Rectangle-FPaNB4Xd.js";import"./useAnimationId-CnkN0GWo.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CCxREJgy.js";import"./tooltipContext-JWS9-eXx.js";import"./ErrorBarContext-BMyx3_cT.js";import"./activeStyles-DXo_cwT8.js";import"./SetGraphicalItem-N1IQmC9t.js";import"./getZIndexFromUnknown-rvKyPw7M.js";import"./useEffectiveDataKey-LrghfKU9.js";import"./useZoomAwareAnimation-BiA7zD04.js";import"./omit-ArNjP_3Y.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Bcj9647d.js";import"./Curve-Cvm_Dosf.js";import"./step-nHfyiVnw.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CPSiLayl.js";import"./Dot-B7pOq736.js";import"./Symbols-DgtzncYt.js";import"./symbol-DCpgrEzt.js";import"./getUniqPayload-8va201Xo.js";import"./uniqBy-CRMy7MOl.js";import"./iteratee-DhEQ_70a.js";import"./Cross-Fe_YVVmT.js";import"./Sector-DXVzFlQW.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
