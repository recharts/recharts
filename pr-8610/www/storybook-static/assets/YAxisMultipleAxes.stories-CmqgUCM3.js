import{R as t}from"./iframe-BQKUQBRr.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BEAvMFwu.js";import{R as l}from"./zIndexSlice-cgrxxEE0.js";import{C as x}from"./ComposedChart-CXr8rJ8c.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DQMU2r2Z.js";import{L as a}from"./Line-DUXHTlBq.js";import{X as c}from"./XAxis-BWHRPopI.js";import{T as g}from"./Tooltip-BLBqDVtu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DnGLZXk8.js";import"./get-DkFe6FfX.js";import"./Label-9xj3NMQq.js";import"./Text-D0qaqy31.js";import"./ZIndexLayer-BVFRCDop.js";import"./index-D-AWhft_.js";import"./index-D0tiVMZS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CdhMHOgg.js";import"./redux-toolkit.esm-Dhl7-g4R.js";import"./axisSelectors-Cs0RZMpP.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B_AwBNdk.js";import"./tags-1ets24TJ.js";import"./Layer-7eIAYeNB.js";import"./types-PmyWxycK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dw7HEx0w.js";import"./index-DTvAmmd9.js";import"./index-DxEYA_dZ.js";import"./RechartsWrapper-CLL0bacI.js";import"./index-CGOnF6t6.js";import"./fillDefinitions-BLuGGfHc.js";import"./CartesianChart-BL2-bj8Z.js";import"./chartDataContext-BPrQEp6M.js";import"./CategoricalChart-qSsJZGDs.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-wY4UcvXh.js";import"./Rectangle-pu_iECuk.js";import"./useAnimationId-Y4BAcTu2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BYrUODOI.js";import"./tooltipContext-Qj0eD4WL.js";import"./ErrorBarContext-CyssqYyv.js";import"./activeStyles-BKT1e8hi.js";import"./SetGraphicalItem-CCk5tv3-.js";import"./getZIndexFromUnknown-DFKe_e2S.js";import"./useEffectiveDataKey-DLEX0Y9K.js";import"./getRadiusAndStrokeWidthFromDot-BZGobZ4f.js";import"./Curve-CdkFaOey.js";import"./step-B0SOC6W9.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DOkltuuW.js";import"./Dot-CDYRYjJG.js";import"./Symbols-BW1POkEF.js";import"./symbol-N0nbrJGg.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CfOOiI2m.js";import"./Sector-Ds9QxtTx.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
