import{R as t}from"./iframe-BCSeGXH-.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DMNZBjkB.js";import{R as l}from"./zIndexSlice-BsLI28d2.js";import{C as x}from"./ComposedChart-DZeYvfzz.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-tQXzUc_P.js";import{L as a}from"./Line-L79Sk7IV.js";import{X as c}from"./XAxis-BAc2fKcs.js";import{T as g}from"./Tooltip-CcryBoTJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C1FTWPv8.js";import"./get-DkFe6FfX.js";import"./Label-BVkLvt1k.js";import"./Text-CAa9_-mN.js";import"./ZIndexLayer-BvtYzSGt.js";import"./index-nJpALAPJ.js";import"./index-CN-7q8K-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CuuXhQkS.js";import"./redux-toolkit.esm-DRCgzMSh.js";import"./axisSelectors-BLLpQPwB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-QvGKuGSv.js";import"./tags-1ets24TJ.js";import"./Layer-DSQHAp76.js";import"./types-BhYsPHJf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BWZ5D3nw.js";import"./index-Bo5YB0HF.js";import"./index-B4pkJZky.js";import"./RechartsWrapper-BzNRmi5s.js";import"./index-CsXjfxL8.js";import"./fillDefinitions-EzdXQGaD.js";import"./CartesianChart-CLuV8LN2.js";import"./chartDataContext-BxajOORo.js";import"./CategoricalChart-DVAFXxZT.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BMQy8YoN.js";import"./Rectangle-MMclDQU8.js";import"./useAnimationId-D6ntiiDx.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B1ky8bse.js";import"./tooltipContext-DBGEnNcO.js";import"./ErrorBarContext-lZafSI9S.js";import"./activeStyles-YJNcFyvu.js";import"./SetGraphicalItem-s-qMPmtE.js";import"./getZIndexFromUnknown-CWAtDMGg.js";import"./useEffectiveDataKey-DoImFCMH.js";import"./getRadiusAndStrokeWidthFromDot-7vvaAohl.js";import"./Curve-en4BisUf.js";import"./step-CHw4S6Ov.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CrzRfpbw.js";import"./Dot-Btum6z-u.js";import"./Symbols-BCOCoyME.js";import"./symbol-BC9nP4je.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DYbhEaq6.js";import"./Sector-Cjonjlj1.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
