import{R as t}from"./iframe-BYkl-q3t.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-an66cUXK.js";import{R as l}from"./zIndexSlice-CIRIW5jI.js";import{C as x}from"./ComposedChart-zNvbabPr.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C1GLl5Q8.js";import{L as a}from"./Line-ByMwA8av.js";import{X as c}from"./XAxis-C_NH6w_w.js";import{T as g}from"./Tooltip-DTsGAlvv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-sHwmlK.js";import"./get-DkFe6FfX.js";import"./Label-C1CRqp6E.js";import"./Text-3IHzhwaL.js";import"./ZIndexLayer-CDP4nt0A.js";import"./index-DNA7qG4O.js";import"./index-DrIs3gtX.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DvyO_1Ms.js";import"./redux-toolkit.esm-pYAGJl3D.js";import"./axisSelectors-W_ykSXZ_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C19pPBF3.js";import"./tags-1ets24TJ.js";import"./Layer-GMws9D_8.js";import"./types-D2jXLj7X.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C5cSAYBt.js";import"./index-CmZ3MaYV.js";import"./index-D4bmVYCT.js";import"./RechartsWrapper-YI2uttr9.js";import"./index-DEGRAyTS.js";import"./fillDefinitions-BdwYBwdo.js";import"./CartesianChart-BiA0h5_n.js";import"./chartDataContext-BpgeUgn8.js";import"./CategoricalChart-CWirh4rq.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CBO4PeiP.js";import"./Rectangle-CESnJlc8.js";import"./useAnimationId-BC7UY558.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cq92URph.js";import"./tooltipContext-DwbGUM3l.js";import"./ErrorBarContext-DrV2MS2R.js";import"./activeStyles-CqK77Q75.js";import"./SetGraphicalItem-cIWILo4T.js";import"./getZIndexFromUnknown-B4yfyaMU.js";import"./useEffectiveDataKey-Dzc8yERK.js";import"./getRadiusAndStrokeWidthFromDot-CQqt064w.js";import"./Curve-DfCBHKH1.js";import"./step-Do7EAYmO.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DdQ2GoOi.js";import"./Dot-C1eFxEVJ.js";import"./Symbols-B7riXMoP.js";import"./symbol-CU_jl2Fv.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-3uvs4dBB.js";import"./Sector-DvqpmhFk.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
