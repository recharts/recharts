import{R as t}from"./iframe-DH3RJcHd.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BQTpFtN5.js";import{R as l}from"./zIndexSlice-CG27LI3b.js";import{C as x}from"./ComposedChart-41yysdlf.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-ckmaDuKW.js";import{L as a}from"./Line-BR4FgNxP.js";import{X as c}from"./XAxis-BVRlEKwL.js";import{T as g}from"./Tooltip-Bg1jPAep.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dal177Zv.js";import"./get-CjriyByo.js";import"./Label-BvpaV5nM.js";import"./Text-a0WSZrfg.js";import"./ZIndexLayer-D_1ArbH6.js";import"./index-BnkHnNQ8.js";import"./index-BXYaPA1-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BBz2k2LV.js";import"./redux-toolkit.esm-DbIt4ahr.js";import"./axisSelectors-C7ljRB99.js";import"./diverging-Ddbi3Gz0.js";import"./CartesianAxis-VD4BSmY1.js";import"./Layer-DDIEv7eb.js";import"./types-DLLJ5ijs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dscrx8Mj.js";import"./index-BEshHnD8.js";import"./index-Ce9M9HA9.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BjTM2veI.js";import"./index-Cs7MR0m0.js";import"./fillDefinitions-m4wFbHsR.js";import"./CartesianChart-HDfUEmai.js";import"./chartDataContext-CkQE2VBQ.js";import"./CategoricalChart-BVtkoOaw.js";import"./dataEntryStyles-BWzcbeSc.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BMhSd423.js";import"./useAnimationId-lRIGQtsk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-fMQV70Wb.js";import"./tooltipContext-CMyEq0tH.js";import"./ErrorBarContext-C5VgpRDI.js";import"./activeStyles-kMZiZ_xM.js";import"./SetGraphicalItem-tNoBMldf.js";import"./getZIndexFromUnknown-C_8joXKm.js";import"./useEffectiveDataKey-BCL5SklG.js";import"./omit-D7l6yDiP.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-CxsPvYKK.js";import"./Curve-BgOIMJsV.js";import"./step-DliQfGlM.js";import"./path-BBMZd4YL.js";import"./ActivePoints-6h0r56k-.js";import"./Dot-D7Lu_nKv.js";import"./Symbols-DO0LYaQz.js";import"./symbol-CvNwPhzJ.js";import"./getUniqPayload-Bza8zHMg.js";import"./uniqBy-pvvvuTyS.js";import"./iteratee-B7xClAMS.js";import"./Cross-B4l8d91P.js";import"./Sector-B9-AAYEq.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
