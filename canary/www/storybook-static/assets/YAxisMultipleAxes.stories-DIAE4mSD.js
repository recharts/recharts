import{R as t}from"./iframe-SyaU68yF.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-d41tlXcG.js";import{R as l}from"./zIndexSlice-CtNrcv30.js";import{C as x}from"./ComposedChart-BMcDrbCd.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CrjydfXN.js";import{L as a}from"./Line-DXASgygX.js";import{X as c}from"./XAxis-CLZvhB6l.js";import{T as g}from"./Tooltip-CzY0LXnS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYYilsNf.js";import"./get-cmkoey9f.js";import"./Label-BPPfrLQK.js";import"./Text-Cmeu-ARR.js";import"./ZIndexLayer-BUXhgq2j.js";import"./index-lQ9q5kLV.js";import"./index-DFqMgF5o.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cz3KeMLo.js";import"./redux-toolkit.esm-nqqMFDeZ.js";import"./axisSelectors-ByZTXujw.js";import"./diverging-ClxiSEd_.js";import"./CartesianAxis-D3oS1Rpw.js";import"./Layer-D8iz9DIZ.js";import"./types-jx6leKxW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-EYL9Ghnn.js";import"./index-Br2H4P_V.js";import"./index-B1y26Eso.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DPkCh3vb.js";import"./index-CzPF9jRb.js";import"./fillDefinitions-1PXV3F2C.js";import"./CartesianChart-BiMwy-Vl.js";import"./chartDataContext-Dh0kMZfM.js";import"./CategoricalChart-C747QVri.js";import"./dataEntryStyles-DKZoePGl.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bz_YR18k.js";import"./useAnimationId-CWdFf4Aj.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CsRWPNO5.js";import"./tooltipContext-BKzjBlXL.js";import"./ErrorBarContext-BBt92v7D.js";import"./activeStyles-C0ZUBH63.js";import"./SetGraphicalItem-BMNCtgNE.js";import"./getZIndexFromUnknown-CE9NaYq6.js";import"./useEffectiveDataKey-CkNkDFTM.js";import"./useZoomAwareAnimation-D_zuSfcx.js";import"./omit-D7IiCMv0.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot--GsJJWGX.js";import"./Curve-CtL_P7_u.js";import"./step-CZIiDLUI.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D3gGI0mI.js";import"./Dot-DRcnzIEh.js";import"./Symbols-GbjClDzx.js";import"./symbol-C1dSnPg6.js";import"./getUniqPayload-C45f9rXS.js";import"./uniqBy-uEPuJ8Zf.js";import"./iteratee-pXtvU3LM.js";import"./Cross-BGIRXhtE.js";import"./Sector-MctjQI0P.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
