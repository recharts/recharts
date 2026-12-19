import{R as t}from"./iframe-C6bib6iR.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DW32jGzv.js";import{R as l}from"./zIndexSlice-BUDz7m2f.js";import{C as x}from"./ComposedChart-LaVRRTDk.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C3CcpiPu.js";import{L as a}from"./Line-CBHGzneK.js";import{X as c}from"./XAxis-DhMeNbtD.js";import{T as g}from"./Tooltip-C6YL24TW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-lOtACm-c.js";import"./get-DkFe6FfX.js";import"./Label-ByYHnMYd.js";import"./Text-4e9EJsPR.js";import"./ZIndexLayer-BexQtvJw.js";import"./index-C17quOFm.js";import"./index-dA2KoviY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BvfYfZkZ.js";import"./redux-toolkit.esm-BE-Nx4jR.js";import"./axisSelectors-Cr5_xkvi.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-GteiAJvb.js";import"./tags-1ets24TJ.js";import"./Layer-DprsjWbu.js";import"./types-PpyAiVTt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CxpZ1O1X.js";import"./index-OAub5fTd.js";import"./index-BlTwU4dy.js";import"./RechartsWrapper-BcEH1IKH.js";import"./index-Dv4FZQFI.js";import"./fillDefinitions-BQiXExEN.js";import"./CartesianChart-BATr-Cbp.js";import"./chartDataContext-CIc7dPdH.js";import"./CategoricalChart-C8MuSSBj.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-F9jntvb3.js";import"./Rectangle-gjmmZ0hg.js";import"./useAnimationId-CUIL3QB3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DENnJQFI.js";import"./tooltipContext-hvMG6Hsq.js";import"./ErrorBarContext-0aHWCT98.js";import"./activeStyles-BvN9IPaW.js";import"./SetGraphicalItem-C8FQ2_cv.js";import"./getZIndexFromUnknown-q5OxCTpV.js";import"./useEffectiveDataKey-CJKLwxlQ.js";import"./getMaxDotSize-eDY1-oag.js";import"./Curve-Zkfo37TJ.js";import"./step-DJt2hs7D.js";import"./path-BBMZd4YL.js";import"./ActivePoints-PISnTJki.js";import"./Dot-tRa_LA1C.js";import"./Symbols-D_tOKILT.js";import"./symbol-B9DxOg5g.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D_8K7DRx.js";import"./Sector-BGtFTTa-.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
