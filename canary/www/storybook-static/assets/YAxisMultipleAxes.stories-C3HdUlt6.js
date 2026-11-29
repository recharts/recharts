import{R as t}from"./iframe-BthJJtMy.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-gX6yrFLo.js";import{R as l}from"./zIndexSlice-DuSzC55-.js";import{C as x}from"./ComposedChart-BaCp9hgL.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BsJ9tTQ7.js";import{L as a}from"./Line-CcJ50plZ.js";import{X as c}from"./XAxis-D2GHjuBf.js";import{T as g}from"./Tooltip-CpDASSiZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DDR7hVnD.js";import"./get-CjriyByo.js";import"./Label-BB6tQ8QD.js";import"./Text-C0_peqyI.js";import"./ZIndexLayer-DKAOaPHG.js";import"./index-DdQqCLDf.js";import"./index-cBtFJDmf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DMaZFOS9.js";import"./redux-toolkit.esm-zaIatNPm.js";import"./axisSelectors-D3Jak8_3.js";import"./diverging-BMBwCCuu.js";import"./CartesianAxis-ClGC_kWO.js";import"./Layer-DGSZXcBi.js";import"./types-DtoYKPT3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-_S0M9Blt.js";import"./index-D2WGxqzL.js";import"./index-BJ0i3tu6.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CwtoOEQw.js";import"./index-CqRnu5if.js";import"./fillDefinitions-DXNHL-kL.js";import"./CartesianChart-93tj7HfB.js";import"./chartDataContext-EWg6049N.js";import"./CategoricalChart-BzCPgZiD.js";import"./dataEntryStyles-CuHjdOvE.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dg77FM7F.js";import"./useAnimationId-DFDtHr-t.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-gu2jr2_U.js";import"./tooltipContext-BmnBJlDa.js";import"./ErrorBarContext-D_1OtZZ8.js";import"./activeStyles-zzV9HTJz.js";import"./SetGraphicalItem-BS_Qt6oA.js";import"./getZIndexFromUnknown-DtYSaAgl.js";import"./useEffectiveDataKey-C1sQD_FN.js";import"./omit-Di0tAmV9.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-ByS1twsY.js";import"./Curve-Bzmhi7Cr.js";import"./step-tuVLjIMl.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dci9Xp__.js";import"./Dot-BA2qd1v6.js";import"./Symbols-BRI11Y-A.js";import"./symbol-CnjbTwih.js";import"./getUniqPayload-BgBEF3-w.js";import"./uniqBy-D72LkQs5.js";import"./iteratee-BSnsD20z.js";import"./Cross-CiBofG0A.js";import"./Sector-D0UoKwNy.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
