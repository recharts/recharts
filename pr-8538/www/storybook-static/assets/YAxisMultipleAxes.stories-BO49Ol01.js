import{R as t}from"./iframe-BaWePghn.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BZteSVhp.js";import{R as l}from"./zIndexSlice-CfRO-S9Y.js";import{C as x}from"./ComposedChart-DqrMJo_s.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CIcY1HxB.js";import{L as a}from"./Line-nNJ3tcP6.js";import{X as c}from"./XAxis-BdfL48BE.js";import{T as g}from"./Tooltip-BigEcp83.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bl-xNlGV.js";import"./get-DkFe6FfX.js";import"./Label-DkpCiO6i.js";import"./Text-DXqqgCui.js";import"./ZIndexLayer-BQ3fltsE.js";import"./index-CjdXJ58J.js";import"./index-C71hoTzR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D_klA-zj.js";import"./redux-toolkit.esm-D5g7anCQ.js";import"./axisSelectors-C4uEQ9w-.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D8us7K50.js";import"./tags-1ets24TJ.js";import"./Layer-Do24uaVI.js";import"./types-CIqa_FxH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-1xkMIEYJ.js";import"./index-XKtSshUy.js";import"./index-BLVCO4mk.js";import"./RechartsWrapper-DbEoIF6y.js";import"./index-B_K9MOrh.js";import"./fillDefinitions-DDK0n2TX.js";import"./CartesianChart-D5l2_28b.js";import"./chartDataContext-CQc3HbD0.js";import"./CategoricalChart-eBc3r1cd.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CF0PTCEp.js";import"./Rectangle-hF29T7o-.js";import"./useAnimationId-DdX0TqDq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BezdXoKb.js";import"./tooltipContext-Beu5ra9G.js";import"./ErrorBarContext-BCb_c76K.js";import"./activeStyles-CZToLsx4.js";import"./SetGraphicalItem-DND1--Nu.js";import"./getZIndexFromUnknown-Dy56V1Ky.js";import"./useEffectiveDataKey-C-mfynx5.js";import"./getRadiusAndStrokeWidthFromDot-pHJWk54p.js";import"./Curve-4SUb7nw4.js";import"./step-BJ7kuN8L.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B6_nm5F1.js";import"./Dot-BBss6VWu.js";import"./Symbols-Mbb_aacj.js";import"./symbol-6Ae1__d4.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-C0X1627J.js";import"./Sector-CYYCW9ZI.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
