import{R as t}from"./iframe-DhOEC_qw.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CEXuafCj.js";import{R as l}from"./zIndexSlice-CzLE3Qe9.js";import{C as x}from"./ComposedChart-BppTBg3a.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CiGsC8dP.js";import{L as a}from"./Line-BPdP_dgq.js";import{X as c}from"./XAxis-e45pm8q8.js";import{T as g}from"./Tooltip-BVAVkie2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-h0ODYirK.js";import"./get-CjriyByo.js";import"./Label-DEWlbn3W.js";import"./Text-Cq1QuCI3.js";import"./ZIndexLayer-DOI9JIsU.js";import"./index-Cv71of_I.js";import"./index-BCqwfwVx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-58FKv77D.js";import"./redux-toolkit.esm-LSuXxbIj.js";import"./axisSelectors-qpFC53ZA.js";import"./diverging-CHenngTY.js";import"./CartesianAxis-CoA1MVqP.js";import"./Layer-Djz-EMaP.js";import"./types-C0kFfdZ0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CkhHIjKk.js";import"./index-COKKf_k6.js";import"./index-CO4jyV9L.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-B-GT3Kv8.js";import"./index-DCT0vr9A.js";import"./fillDefinitions-BHHe33OW.js";import"./CartesianChart-Du4vGCFw.js";import"./chartDataContext-BhOs5_ne.js";import"./CategoricalChart-CWTi5mmU.js";import"./dataEntryStyles-DIQT1m5g.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Clo7Fwz_.js";import"./useAnimationId-By9WiNax.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D0OeAS02.js";import"./tooltipContext-DW61o0BL.js";import"./ErrorBarContext-DDsKaIJs.js";import"./activeStyles-Knw5fXj9.js";import"./SetGraphicalItem-D4wuaFcB.js";import"./getZIndexFromUnknown-BlV_osF6.js";import"./useEffectiveDataKey-DK5-xzcN.js";import"./omit-DTK0f-73.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-IYzHeFXX.js";import"./Curve-B4gKL_D4.js";import"./step-6-ZrsYxx.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DOb95ZiL.js";import"./Dot-Yt0gEtzo.js";import"./Symbols-Bu6LC_GK.js";import"./symbol-CtdI88sD.js";import"./getUniqPayload-JKRcb9rE.js";import"./uniqBy-Ci_Ahz_1.js";import"./iteratee-Bs7Kuy13.js";import"./Cross-CexCnohK.js";import"./Sector-C3Y-Kmgv.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
