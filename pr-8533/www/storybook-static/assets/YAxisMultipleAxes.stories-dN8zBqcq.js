import{R as t}from"./iframe-B-V58is5.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CJDQjdtJ.js";import{R as l}from"./zIndexSlice-CAV3oWw7.js";import{C as x}from"./ComposedChart-C2v7FanK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BrHSIZdU.js";import{L as a}from"./Line-DaZS6no-.js";import{X as c}from"./XAxis-lvsf776u.js";import{T as g}from"./Tooltip-BFlGrR1O.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Btxs2YTM.js";import"./get-DleaNqK5.js";import"./Label-DGDfwhds.js";import"./Text-Ts1WnO2x.js";import"./ZIndexLayer-rQY6Uf3k.js";import"./index-GVNtTVVW.js";import"./index-BFXpDljf.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-miXdMj3J.js";import"./redux-toolkit.esm-Cp9IX2Zg.js";import"./axisSelectors-BfBDUKvf.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-O2-fFzcH.js";import"./Layer-C_cS4bYV.js";import"./types-Cflv2m62.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BsCZstQ_.js";import"./index-BMVmFOX5.js";import"./index-Bq6spHqV.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-UiBj3DHa.js";import"./index-Bjw6iaOh.js";import"./fillDefinitions-CG9jMRiW.js";import"./CartesianChart-CewrGy0w.js";import"./chartDataContext-CsQLPS3w.js";import"./CategoricalChart-DgVbShgo.js";import"./dataEntryStyles-BRQlwXs9.js";import"./Rectangle-vR5SgUIL.js";import"./useAnimationId-seCtbb7_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DL5-XE7B.js";import"./tooltipContext-DbuvMO_b.js";import"./ErrorBarContext-PaS8LAiF.js";import"./activeStyles-Bi2q7YwG.js";import"./SetGraphicalItem-CS_QjJgg.js";import"./getZIndexFromUnknown-BAIZNMdg.js";import"./useEffectiveDataKey-Bzmv3ucO.js";import"./useZoomAwareAnimation-CCYGuuR0.js";import"./omit-DZUHbiNQ.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-B-sc7QrB.js";import"./Curve-B87m-Sz0.js";import"./step-CYo3k1eb.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DVaOKY0s.js";import"./Dot-CQGVQx69.js";import"./Symbols-BBqAkQU2.js";import"./symbol-DUmGgNXq.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CYsbjcgd.js";import"./Sector-DpRqrtGT.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
