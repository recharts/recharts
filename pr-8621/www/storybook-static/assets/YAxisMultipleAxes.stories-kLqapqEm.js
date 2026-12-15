import{R as t}from"./iframe-waYstEXg.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D8rOr60v.js";import{R as l}from"./zIndexSlice-Cg7RkfjY.js";import{C as x}from"./ComposedChart-CXvyFLtc.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CKvjx9UX.js";import{L as a}from"./Line-DYBMxjQF.js";import{X as c}from"./XAxis-C6EQQslI.js";import{T as g}from"./Tooltip-BnxjOjYc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGtBEcc2.js";import"./get-DkFe6FfX.js";import"./Label-hZTMP7Mq.js";import"./Text-CAO28t_v.js";import"./ZIndexLayer-fcorl5lK.js";import"./index-B4b51wDW.js";import"./index-Be8TkfKk.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-dFKw_FJs.js";import"./redux-toolkit.esm-BQbhknH3.js";import"./axisSelectors-EtV1gDv4.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Cv4OadU-.js";import"./tags-1ets24TJ.js";import"./Layer-kSCIXuZ-.js";import"./types-Cx17Dba3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DBLOL_G6.js";import"./index-DSYReN4Z.js";import"./index-CITzaAdH.js";import"./RechartsWrapper-B1cRRYq5.js";import"./index-D48AMY0a.js";import"./fillDefinitions-z8Qkkta7.js";import"./CartesianChart-Do2D8CEs.js";import"./chartDataContext-BG2tlQEF.js";import"./CategoricalChart-Bu5QJiZ2.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CHyEIxDG.js";import"./Rectangle-BxE75Jxd.js";import"./useAnimationId-DeOBBF48.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CO0Xit8Z.js";import"./tooltipContext-5hr_XdHn.js";import"./ErrorBarContext-BZiLkHlI.js";import"./activeStyles-BYEnSOKt.js";import"./SetGraphicalItem-CaKiSH4X.js";import"./getZIndexFromUnknown-DjIi9Afb.js";import"./useEffectiveDataKey-BIU0XAep.js";import"./getRadiusAndStrokeWidthFromDot-C6uwgQyS.js";import"./Curve-BwrDRDHF.js";import"./step-BK_psWeP.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Bacagvu1.js";import"./Dot-ERLpMv1_.js";import"./Symbols-darAED-G.js";import"./symbol-XwuXsJx8.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cew02I3G.js";import"./Sector-BuS_WhuI.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
