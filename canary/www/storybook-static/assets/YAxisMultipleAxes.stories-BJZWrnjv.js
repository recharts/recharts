import{R as t}from"./iframe-Ci0SbxL1.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DrfK8opl.js";import{R as l}from"./zIndexSlice-Dc5NTPb-.js";import{C as x}from"./ComposedChart-Bi835KLK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DRIkpR6P.js";import{L as a}from"./Line-CfcDyQDZ.js";import{X as c}from"./XAxis-lXVpcdL_.js";import{T as g}from"./Tooltip-Bq97AsGy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DlDdOAOd.js";import"./get-CjriyByo.js";import"./Label-BJgiJaqx.js";import"./Text-sjIB-M7z.js";import"./ZIndexLayer-DBMKnfZP.js";import"./index-Bf9xwcAz.js";import"./index-CDaOesY1.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-QgW26bOF.js";import"./redux-toolkit.esm-Bwgt0U7_.js";import"./axisSelectors-Icf_7UbH.js";import"./diverging-CJgxpDQ6.js";import"./CartesianAxis-KXIh7UdN.js";import"./Layer-p1PR4-xs.js";import"./types-B-KzsPJL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CtkpaDGd.js";import"./index-DQW2z4d_.js";import"./index-CMpX3R_8.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BbzhZTQk.js";import"./index-LfDdl98h.js";import"./fillDefinitions-CL0bqzBS.js";import"./CartesianChart-Ca9M-EjG.js";import"./chartDataContext-BSNlWD0r.js";import"./CategoricalChart-BKLDMkO5.js";import"./dataEntryStyles-C_lEgU9m.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DFNtr00H.js";import"./useAnimationId-DiF8E3eS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B6ie2uje.js";import"./tooltipContext-Bb-oxe9a.js";import"./ErrorBarContext-FaOTdZHF.js";import"./activeStyles-BRiCUxeh.js";import"./SetGraphicalItem-DfXSrpOr.js";import"./getZIndexFromUnknown-BtJar7vT.js";import"./useEffectiveDataKey-X6_5O-o9.js";import"./omit-EvWeDx20.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BpF3dnaX.js";import"./Curve-B9xjoc0g.js";import"./step-CabOX8bn.js";import"./path-BBMZd4YL.js";import"./ActivePoints-xVTFI9ma.js";import"./Dot-CiGWIWZx.js";import"./Symbols-ClLVqWx0.js";import"./symbol-sbq98L93.js";import"./getUniqPayload-DpqffFFY.js";import"./uniqBy-BEGVuYzU.js";import"./iteratee-BVjn98sy.js";import"./Cross-i7DLxXpI.js";import"./Sector-DceWDsUo.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
