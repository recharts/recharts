import{R as t}from"./iframe-hdPFbcY-.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-0IIPip05.js";import{R as l}from"./zIndexSlice-Bh5N__tO.js";import{C as x}from"./ComposedChart-CUkqdBZ1.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-x0sw9G5d.js";import{L as a}from"./Line-BTBeVu8Y.js";import{X as c}from"./XAxis-CJ-TJ5cy.js";import{T as g}from"./Tooltip-DGvSCqJx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C5uyN-bE.js";import"./get-cmkoey9f.js";import"./Label-B-AkeMMZ.js";import"./Text-DHa1uW05.js";import"./ZIndexLayer-BZgEGgcy.js";import"./index-BIaM1cDm.js";import"./index-CZdupm__.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-UCNXAzys.js";import"./redux-toolkit.esm-BDg71OV-.js";import"./axisSelectors-6GK3XYV-.js";import"./diverging-Btz_Hf3i.js";import"./CartesianAxis-BYZmyhE2.js";import"./Layer-tHmLPCnL.js";import"./types-HAyPB9rN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-H9VnonxZ.js";import"./index-DP7_Q-Pd.js";import"./index-BWiPjUqd.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BfTNNKhg.js";import"./index-CDpE2rpC.js";import"./fillDefinitions-7JvgxEND.js";import"./CartesianChart-Byy-6dng.js";import"./chartDataContext-BI7yjgN3.js";import"./CategoricalChart-RA_tuGMJ.js";import"./dataEntryStyles-Dfdo-0Al.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B8kVDqz8.js";import"./useAnimationId-PRDkV3wl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CJjqVPJr.js";import"./tooltipContext-CtUKHFZI.js";import"./ErrorBarContext-JPUoc8O8.js";import"./activeStyles-Cugm1cdB.js";import"./SetGraphicalItem-Uj7ML84N.js";import"./getZIndexFromUnknown-QDi8IkCY.js";import"./useEffectiveDataKey-sL1FNxgG.js";import"./useZoomAwareAnimation-AE2F2wja.js";import"./omit-B4Nzfmr-.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dky0Pvrl.js";import"./Curve-Chzq4-yk.js";import"./step-BLOkCHVt.js";import"./path-BBMZd4YL.js";import"./ActivePoints-nzXz7stq.js";import"./Dot-zkRuD7Do.js";import"./Symbols-C_IETYVz.js";import"./symbol-CYDG1pH8.js";import"./getUniqPayload-AbyvhC8l.js";import"./uniqBy-XF2TLSxm.js";import"./iteratee-B7o_evH6.js";import"./Cross-CL-5jRDT.js";import"./Sector-p0M62_x1.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
