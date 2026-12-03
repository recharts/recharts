import{R as t}from"./iframe-xSamMAt2.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-5PmpudOZ.js";import{R as l}from"./zIndexSlice-B6D6nz-k.js";import{C as x}from"./ComposedChart-C7a_sLpP.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CPXwGxE1.js";import{L as a}from"./Line-TMllpal6.js";import{X as c}from"./XAxis-BWXm8WcY.js";import{T as g}from"./Tooltip-DZsyM_AL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CtACSbDX.js";import"./get-cmkoey9f.js";import"./Label-BmcTDRwN.js";import"./Text-Bj5BgFXV.js";import"./ZIndexLayer-CcrcQCA5.js";import"./index-BzYhw7Lt.js";import"./index-CWLdq_UW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-YAUNslfK.js";import"./redux-toolkit.esm-CSe0YdrT.js";import"./axisSelectors-DpYndHRi.js";import"./diverging-DFzsg-L-.js";import"./CartesianAxis-BmjIZ0ze.js";import"./Layer-CTGc-K0x.js";import"./types-Dtqsw26i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CDedQplA.js";import"./index-CEUvqRlK.js";import"./index-COYBghZ-.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-D6nDSK0V.js";import"./index-l1LLXQv5.js";import"./fillDefinitions-DCVd5027.js";import"./CartesianChart-DeImSvwo.js";import"./chartDataContext-Cw90ouW-.js";import"./CategoricalChart-hgi4u2Cj.js";import"./dataEntryStyles-7xRwLWjJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B103WnDL.js";import"./useAnimationId-MZK6ttd2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-8tt5vLaA.js";import"./tooltipContext-CmzedpGX.js";import"./ErrorBarContext-DbhMGC4y.js";import"./activeStyles-DhY_mseZ.js";import"./SetGraphicalItem-Jn4xtAjv.js";import"./getZIndexFromUnknown-DIByprCf.js";import"./useEffectiveDataKey-Cw5fZiBr.js";import"./useZoomAwareAnimation-C-5zgueW.js";import"./omit-CUBvVYrc.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CJL8Ut-m.js";import"./Curve-DX4EHsBg.js";import"./step-CGNkKFow.js";import"./path-BBMZd4YL.js";import"./ActivePoints-o7DdhO5e.js";import"./Dot-ByAvfgcx.js";import"./Symbols-8NcEaW1n.js";import"./symbol-CaD_siND.js";import"./getUniqPayload-DjkJSqwp.js";import"./uniqBy-CSMnZM2x.js";import"./iteratee-DE2nildX.js";import"./Cross-D5BWuDBs.js";import"./Sector-DF2JgEQk.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
