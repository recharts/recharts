import{R as t}from"./iframe-CaRL06_q.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-B1YRibEO.js";import{R as l}from"./zIndexSlice-B3-EXDSn.js";import{C as x}from"./ComposedChart-DxHjwnGk.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CQczGdC3.js";import{L as a}from"./Line-CitrF506.js";import{X as c}from"./XAxis-BZYW8fNw.js";import{T as g}from"./Tooltip-C-VI8kb8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUuP1dQg.js";import"./get-cmkoey9f.js";import"./Label-Duy8SWvw.js";import"./Text-nLI6TPLL.js";import"./ZIndexLayer-Bytx5pPT.js";import"./index-CUFtJBvv.js";import"./index-Cc-J8AIn.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dd4CfOxC.js";import"./redux-toolkit.esm-CZtCFflw.js";import"./axisSelectors-DupxNv6A.js";import"./diverging-Bab0EpP9.js";import"./CartesianAxis-XEI1dtIp.js";import"./Layer-Da0BtykQ.js";import"./types-Bla6_F2g.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-s_xYCdAI.js";import"./index-BKhD2lkw.js";import"./index-C1vFXapm.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-B5H8LQiG.js";import"./index-D7zmHCNL.js";import"./fillDefinitions-Dxrl2rgS.js";import"./CartesianChart-BikTPWpC.js";import"./chartDataContext-C4XNpRE_.js";import"./CategoricalChart-BimSVwvC.js";import"./dataEntryStyles-BgKJkCCn.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CT1slM5q.js";import"./useAnimationId-vGkXRffO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CComG5R9.js";import"./tooltipContext-xkq4JkyH.js";import"./ErrorBarContext-DNh9P5yT.js";import"./activeStyles-DPgNHHFj.js";import"./SetGraphicalItem-C1Nsg2Ts.js";import"./getZIndexFromUnknown-BT7hk8jB.js";import"./useEffectiveDataKey-Bzczi6sA.js";import"./useZoomAwareAnimation-CzCBLYqu.js";import"./omit-DC8GqoVe.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-C9XRDHaU.js";import"./Curve-CWaMq-Km.js";import"./step-BmFHMx3z.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DyMAtBIb.js";import"./Dot-JRRSf6r7.js";import"./Symbols-6yz78P14.js";import"./symbol-D_xubDJC.js";import"./getUniqPayload-DnkjHmrk.js";import"./uniqBy-Dg59ZrgO.js";import"./iteratee-Ddrxc8hJ.js";import"./Cross-YOA0aTYZ.js";import"./Sector-BfA_-PEX.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
