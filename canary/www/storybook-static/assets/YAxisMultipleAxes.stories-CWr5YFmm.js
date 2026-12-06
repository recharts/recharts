import{R as t}from"./iframe-BwQOarCv.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BDRhKjcO.js";import{R as l}from"./zIndexSlice-Dw5N3AN7.js";import{C as x}from"./ComposedChart-BAROonzf.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DU6n3aeO.js";import{L as a}from"./Line-CPROUJhl.js";import{X as c}from"./XAxis-CevTrBW2.js";import{T as g}from"./Tooltip-BwscyU-E.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bx5dLy4a.js";import"./get-cmkoey9f.js";import"./Label-BgdCedIs.js";import"./Text-DlYv3p5K.js";import"./ZIndexLayer-jiKm3yDu.js";import"./index-DZX0PkU2.js";import"./index-CUmGdJzJ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-8PpXjLl6.js";import"./redux-toolkit.esm-Bz3WqsIG.js";import"./axisSelectors-B1g_DgmO.js";import"./diverging-DkR5cJLM.js";import"./CartesianAxis-CTh8HA1o.js";import"./Layer-Bfpsqvb2.js";import"./types-B8wmtQCx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BTCWNy8m.js";import"./index-CiXu6xax.js";import"./index-D2DVivOI.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-ZKGx2Be-.js";import"./index-Dd2SPGDS.js";import"./fillDefinitions-CCfZQ-Oi.js";import"./CartesianChart-B2nouMak.js";import"./chartDataContext-BQ8bDq42.js";import"./CategoricalChart-BcKoAFGB.js";import"./dataEntryStyles-BjsaDCbp.js";import"./Rectangle-0bmBOvUN.js";import"./useAnimationId-AEwmDJvP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-nFRmjEdz.js";import"./tooltipContext-Di5E7x3F.js";import"./ErrorBarContext-i5NFgtoo.js";import"./activeStyles-BHTDgQf2.js";import"./SetGraphicalItem-CI9CO3TK.js";import"./getZIndexFromUnknown-GI6PzOOK.js";import"./useEffectiveDataKey-D-0QygB5.js";import"./useZoomAwareAnimation-DLvt9NOd.js";import"./omit-DXImIiVc.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CfEuORWj.js";import"./Curve-Bs7t380Q.js";import"./step-B8gwyJaf.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BYZyCHCH.js";import"./Dot-zd0Jd3Ei.js";import"./Symbols-BOmJ2-in.js";import"./symbol-D7yRlBom.js";import"./getUniqPayload-Bhhtmnqm.js";import"./uniqBy-C2aaBWNz.js";import"./iteratee-CvNH5g4c.js";import"./Cross-BSZZpyNB.js";import"./Sector-DrgqsU5K.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
