import{R as t}from"./iframe-B4VaDLo7.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D_H5RAR_.js";import{R as l}from"./zIndexSlice-Bazk8ZMh.js";import{C as x}from"./ComposedChart-B7SQrXoG.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CnE7Kw-0.js";import{L as a}from"./Line-Cq-tBg75.js";import{X as c}from"./XAxis--b8Ez9nY.js";import{T as g}from"./Tooltip-DB7bK7Ad.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-6Hri0rmP.js";import"./get-DkFe6FfX.js";import"./Label-B6aV7KtY.js";import"./Text-DpXmF8v7.js";import"./ZIndexLayer-_yh5gUIz.js";import"./index-DFNh3km4.js";import"./index-Cmv5wrmC.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DVrhcgKF.js";import"./redux-toolkit.esm-6WEJQ0Ak.js";import"./axisSelectors-Df4OKw-z.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DNvPG37n.js";import"./tags-1ets24TJ.js";import"./Layer-CqRf6enH.js";import"./types-NHnJbH7d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B-5rRkbA.js";import"./index-CHToGO6S.js";import"./index-p-9XVVvU.js";import"./RechartsWrapper-6gobJBhS.js";import"./index-CtlU75i6.js";import"./fillDefinitions-DmLcJXof.js";import"./CartesianChart-BCrTHizp.js";import"./chartDataContext-iHVBmXM2.js";import"./CategoricalChart-wla3esYU.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CZ505khy.js";import"./Rectangle-YTjQ6djr.js";import"./useAnimationId-BFssd95Z.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DfxMDZs-.js";import"./tooltipContext-CNoPcIZS.js";import"./ErrorBarContext-Dh3KFoxM.js";import"./activeStyles-cMcUsuRo.js";import"./SetGraphicalItem-CV67XRAC.js";import"./getZIndexFromUnknown-BdJZFXGY.js";import"./useEffectiveDataKey-AecVoexH.js";import"./getRadiusAndStrokeWidthFromDot-DTRGEJq0.js";import"./Curve-h_weDfID.js";import"./step-DQesIPKW.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CNNnsTgJ.js";import"./Dot-Ddl7hJLu.js";import"./Symbols-cNvqKZpS.js";import"./symbol-CmDu2cpo.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BfGZEdDo.js";import"./Sector-oijkvWVp.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
