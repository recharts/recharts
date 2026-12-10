import{R as t}from"./iframe-CHQYOZhB.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-fJ1IrP1r.js";import{R as l}from"./zIndexSlice-DYwvyUJ9.js";import{C as x}from"./ComposedChart-D5L8LTXn.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CPEq9EZD.js";import{L as a}from"./Line-C4yfPcGy.js";import{X as c}from"./XAxis-BEL3RkR5.js";import{T as g}from"./Tooltip-DUJqGAsY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BSAmY9P5.js";import"./get-DkFe6FfX.js";import"./Label-CcbpBu04.js";import"./Text-C5VEx6IU.js";import"./ZIndexLayer-D7Mr74e8.js";import"./index-C5RyAP1m.js";import"./index-_AC1cgI0.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CZWMlBbD.js";import"./redux-toolkit.esm-DQ1BRsQ8.js";import"./axisSelectors-DiUNeKBY.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D_jCvz0S.js";import"./tags-1ets24TJ.js";import"./Layer-BLrcE7t7.js";import"./types-DUHJoVvR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DwqehTJc.js";import"./index-a_EfKxQc.js";import"./index-D5V4FQqy.js";import"./RechartsWrapper-DDSrr1to.js";import"./index-BP0MHMpF.js";import"./fillDefinitions-w-nhoJ-g.js";import"./CartesianChart-DrFfOh32.js";import"./chartDataContext-CNw7zgIn.js";import"./CategoricalChart-C0XhcWcE.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B5XmDzV4.js";import"./Rectangle-DwYPFE1p.js";import"./useAnimationId-DGkpPcY6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DcroZtMY.js";import"./tooltipContext-CaRHCNAQ.js";import"./ErrorBarContext-9sxaDoXt.js";import"./activeStyles-B2oUy4HP.js";import"./SetGraphicalItem-C6YiEFyx.js";import"./getZIndexFromUnknown-BNueCptF.js";import"./useEffectiveDataKey-Cl-pRJ7R.js";import"./getRadiusAndStrokeWidthFromDot-BYy_jeEk.js";import"./Curve-BnuVu8BJ.js";import"./step-BIWBC6-w.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DCGJgBIS.js";import"./Dot-DuTIlmYi.js";import"./Symbols-BoLUGCZd.js";import"./symbol-ASjWEMxh.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BMZuxG3p.js";import"./Sector-BbNh3suq.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
