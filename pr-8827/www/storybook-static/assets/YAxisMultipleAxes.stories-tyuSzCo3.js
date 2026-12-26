import{R as t}from"./iframe-DmYo39JO.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CNmV5H4J.js";import{R as l}from"./zIndexSlice-D7syRru4.js";import{C as x}from"./ComposedChart-Cc-6wrVX.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BX1pbgxY.js";import{L as a}from"./Line-X097E5Rv.js";import{X as c}from"./XAxis-QDIpI0jo.js";import{T as g}from"./Tooltip-DP_MPHoV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BsypGlEG.js";import"./get-DkFe6FfX.js";import"./Label-WjQJDw3l.js";import"./Text-2aEYWJLL.js";import"./ZIndexLayer-C0LXS0id.js";import"./index-B0RsrL33.js";import"./index-CmK3nMU-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CcZoeIfU.js";import"./redux-toolkit.esm-0ecgrPar.js";import"./axisSelectors-Dr4PZyqv.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BGMfsM3f.js";import"./tags-1ets24TJ.js";import"./Layer-BmaQEn9w.js";import"./types-C9e7SkeD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BvlTPc7F.js";import"./index-Cst1av9r.js";import"./index-be1_5ROi.js";import"./RechartsWrapper-D8yWmEQv.js";import"./index--nTNRQhH.js";import"./fillDefinitions-CR7kGSJ3.js";import"./CartesianChart-DN-ZmFVq.js";import"./chartDataContext-Xe4uQK0T.js";import"./CategoricalChart-Cje0VtHW.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-UuwguCF1.js";import"./Rectangle-DIA5QTIb.js";import"./useAnimationId-BrM7ORE5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BK1XwUN8.js";import"./tooltipContext-ZmHRkQ_s.js";import"./ErrorBarContext-CqbqEdXK.js";import"./activeStyles-_BUiwJNo.js";import"./SetGraphicalItem-B7r4SWHu.js";import"./getZIndexFromUnknown-CcnTGkOT.js";import"./useEffectiveDataKey-CGpmi_-N.js";import"./zoomAnimationRegistry-Cy6zrXMx.js";import"./Curve-4iUrLiEH.js";import"./step-C_Ro7-cy.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BSJqqF9-.js";import"./Dot-CNwF7Jma.js";import"./Symbols-CH6q0IRX.js";import"./symbol-cyTzpLhE.js";import"./useIsDotOffScreen-BkbTCJ8f.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DqEGLMZ5.js";import"./Sector-TA5OkQT7.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
