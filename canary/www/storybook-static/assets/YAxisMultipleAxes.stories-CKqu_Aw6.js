import{R as t}from"./iframe-DZINKfPY.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Bgb9ij7T.js";import{R as l}from"./zIndexSlice-CFaVavg0.js";import{C as x}from"./ComposedChart-BdIEGLkQ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-D9Vcpd01.js";import{L as a}from"./Line-q5G_hgl5.js";import{X as c}from"./XAxis-CqQUz6SE.js";import{T as g}from"./Tooltip-B16pBbIc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-x2m14igr.js";import"./get-DleaNqK5.js";import"./Label-BeKYLepr.js";import"./Text-D5gzQGih.js";import"./ZIndexLayer-BiHjJTQe.js";import"./index-Qs4YxE0o.js";import"./index-Df4IvVd9.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BnZAt-6F.js";import"./redux-toolkit.esm-s_TalxOt.js";import"./axisSelectors-BH6mfSLi.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D-kaDzjn.js";import"./Layer-CfD2Veag.js";import"./types-D1Qu4GYC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-kaiLoZE8.js";import"./index-D0TIAMDo.js";import"./index-fvwtUHQH.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-BUR_mbAO.js";import"./index-CHouF2X6.js";import"./fillDefinitions-BVZWrUf4.js";import"./CartesianChart-CIwHkm9F.js";import"./chartDataContext-DRlG8uud.js";import"./CategoricalChart-BDXGPVLM.js";import"./dataEntryStyles-sPy5urH7.js";import"./Rectangle-DHn47sG-.js";import"./useAnimationId-CoFmrZej.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bb8xpV0p.js";import"./tooltipContext-gbVtB1U8.js";import"./ErrorBarContext-eUAS_jS5.js";import"./activeStyles-5_EzUruF.js";import"./SetGraphicalItem-DbD8APbb.js";import"./getZIndexFromUnknown-W0NjRM4q.js";import"./useEffectiveDataKey-CsRoPRzI.js";import"./useZoomAwareAnimation-D_1YHVO0.js";import"./omit-DSy9Qmaf.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-X59xC1xQ.js";import"./Curve-C4eU2pjP.js";import"./step-DJZztBOO.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C3wInPU8.js";import"./Dot-I8h6-HFA.js";import"./Symbols-B2FvqL9D.js";import"./symbol-fpNLalrN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BUoQdfuU.js";import"./Sector-CoONKc47.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
