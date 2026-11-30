import{R as t}from"./iframe-CMoD9lim.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BpJaPjXx.js";import{R as l}from"./zIndexSlice-CG49Pjdz.js";import{C as x}from"./ComposedChart-BqXmuVXf.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DkWcO0Te.js";import{L as a}from"./Line-7XNNRYgu.js";import{X as c}from"./XAxis-DsMl6QNj.js";import{T as g}from"./Tooltip-B4cMDBHT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yfYxX40z.js";import"./get-CjriyByo.js";import"./Label-DbUMlf8U.js";import"./Text-BUh1Y8o7.js";import"./ZIndexLayer-B0AaZENQ.js";import"./index-ff2Z7khU.js";import"./index-BOuJlj_C.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B_exPFge.js";import"./redux-toolkit.esm-D7K7OKLs.js";import"./axisSelectors-BqK4FS8e.js";import"./diverging-BqW53hk1.js";import"./CartesianAxis-D7xZBhZR.js";import"./Layer-CBqor8LB.js";import"./types-CoUzEILh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-uLqqubYp.js";import"./index-BySAyKyj.js";import"./index-BtZP3qJx.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BlHWXmTO.js";import"./index-DK32M0Q9.js";import"./fillDefinitions-Bb_xbQv8.js";import"./CartesianChart-D91Tj77U.js";import"./chartDataContext-B7jhRwFH.js";import"./CategoricalChart-GHPHekc5.js";import"./dataEntryStyles-DGLxxQeu.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-ht_DVSud.js";import"./useAnimationId-4IQWKMnC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BY6VCKnK.js";import"./tooltipContext-KwE8TmVf.js";import"./ErrorBarContext-DZYZBLV0.js";import"./activeStyles-Bp5aHhVG.js";import"./SetGraphicalItem-DxRePB76.js";import"./getZIndexFromUnknown-Ebr3ycAD.js";import"./useEffectiveDataKey-B7WkYjY5.js";import"./omit-U7guBaKK.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-DEdkGojA.js";import"./Curve-Cm-turVQ.js";import"./step-BQtMLCy4.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CssmXpiX.js";import"./Dot-CUWN0i-F.js";import"./Symbols-B3tfcZWg.js";import"./symbol-1Y5mqw-P.js";import"./getUniqPayload-ChACINPU.js";import"./uniqBy-CuY7s1tO.js";import"./iteratee-C3yS0NCc.js";import"./Cross-D37iYGcO.js";import"./Sector-BtG-_qD4.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
