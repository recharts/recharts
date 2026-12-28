import{R as t}from"./iframe-DF1Q3x1o.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DzvfisEN.js";import{R as l}from"./zIndexSlice-oiyVUOqB.js";import{C as x}from"./ComposedChart-wkRvUEpp.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-jo2WBKEg.js";import{L as a}from"./Line-eUTi_iWF.js";import{X as c}from"./XAxis-CvupyN7D.js";import{T as g}from"./Tooltip-DINgshOH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpJgX_s3.js";import"./get-DkFe6FfX.js";import"./Label-DxcElzn6.js";import"./Text-Xz3CCXFI.js";import"./ZIndexLayer-CY40Bt-a.js";import"./index-B5MtOvdU.js";import"./index-BhSfkske.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BgcJCGYP.js";import"./redux-toolkit.esm-CxbCpZ-b.js";import"./zoomAnimationRegistry-DQcHpee-.js";import"./renderedTicksSlice-CDknNQz1.js";import"./index-bbrzqV2B.js";import"./index-B9CVoIY6.js";import"./axisSelectors-BU7H0wBM.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Bl6Ermxa.js";import"./tags-1ets24TJ.js";import"./Layer-C4Z2nVZV.js";import"./types-6GWKGlZC.js";import"./getTicks-Ckga1Uux.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CjlYmymF.js";import"./index-GInvtDBq.js";import"./fillDefinitions-uUVGEANC.js";import"./CartesianChart-CO6yCT0y.js";import"./chartDataContext-DTdOGR52.js";import"./CategoricalChart-vjj6AyY0.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DQXv0YSL.js";import"./Rectangle-CA2V-kDN.js";import"./useAnimationId-Bjj330Zu.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BLP-dgyN.js";import"./tooltipContext-zRi8Lt45.js";import"./ErrorBarContext-BDYUl74x.js";import"./activeRowSelectors-CjH15NrC.js";import"./activeStyles-DLqIXYEE.js";import"./SetGraphicalItem-_xBhUG73.js";import"./getZIndexFromUnknown-DJnp6IgU.js";import"./useEffectiveDataKey-CCbA0fo_.js";import"./Curve-DaNfDEha.js";import"./step-DgmXuU0c.js";import"./path-BBMZd4YL.js";import"./ActivePoints-KBh4XfmM.js";import"./Dot-DSLiZRAs.js";import"./Symbols-CktCFtrr.js";import"./symbol-Cx-i_9Mk.js";import"./useIsDotOffScreen-9007JDra.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BuVXr-rF.js";import"./Sector-Dr04IW8f.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
