import{R as t}from"./iframe-C2-Lx8ko.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-c2CieNiq.js";import{R as l}from"./zIndexSlice-Cs56HYfn.js";import{C as x}from"./ComposedChart-cnyZkC-J.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-qxD8ZfM-.js";import{L as a}from"./Line-CKCcUV1V.js";import{X as c}from"./XAxis-BqSaoAtW.js";import{T as g}from"./Tooltip-DaVhDTlS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sQieaX07.js";import"./get-CjriyByo.js";import"./Label-BTc3_6lN.js";import"./Text-G3lievnl.js";import"./ZIndexLayer-2QxLUTcE.js";import"./index-BipzMehX.js";import"./index-ulsjqbtY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-WBuKtnbw.js";import"./redux-toolkit.esm-Bc5MAE-2.js";import"./axisSelectors-CfPNsV3J.js";import"./diverging-Civ1jxDW.js";import"./CartesianAxis-DiGqGuC3.js";import"./Layer-DP-Bkfcq.js";import"./types-CH6u5SkL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BgvKdJoL.js";import"./index-BVQxqir8.js";import"./index-CNYKzeuz.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CoMA8JzY.js";import"./index-4S5krY8b.js";import"./fillDefinitions-ZrLaWAi1.js";import"./CartesianChart-CtiFKSR2.js";import"./chartDataContext-DOIsUDkG.js";import"./CategoricalChart-C07jsRvD.js";import"./dataEntryStyles-CLYvOTtX.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BTRIShx9.js";import"./useAnimationId-DO1JSI5-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D2yr2MmE.js";import"./tooltipContext-7Fv3mxg4.js";import"./ErrorBarContext-lxrtVPCL.js";import"./activeStyles-BS5qbdQg.js";import"./SetGraphicalItem-3rULPV0F.js";import"./getZIndexFromUnknown-k6I2JTgz.js";import"./useEffectiveDataKey-5plEEUpQ.js";import"./omit-BS68AHLV.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BEfRskC4.js";import"./Curve-CyFGaLv3.js";import"./step-CSEV5oPD.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DKJpcjUa.js";import"./Dot-BIYi_Ftr.js";import"./Symbols-y-zi6y42.js";import"./symbol-CR2JSFRK.js";import"./getUniqPayload-BPNo0_GM.js";import"./uniqBy-BRlqfEFd.js";import"./iteratee-Ddqt4E5D.js";import"./Cross-B89dP5WL.js";import"./Sector-DlDBRYQR.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
