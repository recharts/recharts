import{R as t}from"./iframe-BDUySw3l.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-7KxFopYN.js";import{R as l}from"./zIndexSlice-C_7lh4Wg.js";import{C as x}from"./ComposedChart-jxQq1ouO.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bz0dc78L.js";import{L as a}from"./Line-BkKyCkxy.js";import{X as c}from"./XAxis-CX-QUZ7Y.js";import{T as g}from"./Tooltip-B_Pt45iq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-0ixHxf-H.js";import"./get-CjriyByo.js";import"./Label-Cewph50D.js";import"./Text-COP-V1xI.js";import"./ZIndexLayer-C9j5wzfP.js";import"./index-C3A0Hel3.js";import"./index-Bicijyr7.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DPMdXmRJ.js";import"./redux-toolkit.esm-Cuc3oFEO.js";import"./axisSelectors-CZ3mCvOT.js";import"./diverging-BjeBO0kv.js";import"./CartesianAxis-CVT2cKtG.js";import"./Layer-DX0__FGy.js";import"./types-BcKpTTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DbsvDVCB.js";import"./index-TfJUFk4G.js";import"./index-CdtIHqi9.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BKr-0e-0.js";import"./index-CZ831hkK.js";import"./fillDefinitions-DlgJFpTY.js";import"./CartesianChart-B_S3e74e.js";import"./chartDataContext-Ce1u7xqP.js";import"./CategoricalChart-Kvl-3GNt.js";import"./dataEntryStyles-Bn22RWUr.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cy8oPiiH.js";import"./useAnimationId-CowmPo_3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CYOwct-O.js";import"./tooltipContext-jYgTKTdK.js";import"./ErrorBarContext-BdXZMntr.js";import"./activeStyles-BBA4_076.js";import"./SetGraphicalItem-Dg2cDIj_.js";import"./getZIndexFromUnknown-BhpszYd-.js";import"./useEffectiveDataKey-BAm2IhW-.js";import"./useZoomAwareAnimation-BTL3x1QF.js";import"./omit-CL1mRNSF.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BMinBdEQ.js";import"./Curve-BtBvSyLp.js";import"./step-D65avHj8.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BqkDH-Mz.js";import"./Dot-CwcBIEHO.js";import"./Symbols-DzSUr-xx.js";import"./symbol-CUcg_d0w.js";import"./getUniqPayload-BjERMMpr.js";import"./uniqBy-BLl_JSKT.js";import"./iteratee-D0sXUiy3.js";import"./Cross-PDl3rvJt.js";import"./Sector-hMhEoBlV.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
