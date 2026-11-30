import{R as t}from"./iframe-BteyQLLi.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DCTgviED.js";import{R as l}from"./zIndexSlice-KkKnL4AF.js";import{C as x}from"./ComposedChart-BQLPms4-.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-OXo9Ckjf.js";import{L as a}from"./Line-B13rlBzo.js";import{X as c}from"./XAxis-CcICTY-P.js";import{T as g}from"./Tooltip-bCqsVhMR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbVM120X.js";import"./get-CjriyByo.js";import"./Label-5uPbcXt-.js";import"./Text-iIQ8Wuz4.js";import"./ZIndexLayer-Bn2Wo9Nw.js";import"./index-NV8ISt1_.js";import"./index-CU3k8B4e.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B3E7nJYn.js";import"./redux-toolkit.esm-BC0Iet69.js";import"./axisSelectors-tZD1Fyiq.js";import"./diverging-CnlF9MPc.js";import"./CartesianAxis-Bv-19Z8H.js";import"./Layer-DXDxu31H.js";import"./types-By-Hwpik.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Ct3kA9Qg.js";import"./index-D9Ez1F5t.js";import"./index-BNQl_BkX.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BCVUJ1Ld.js";import"./index-YGGrwK1E.js";import"./fillDefinitions-CIZnlsdk.js";import"./CartesianChart-DYNP8xwX.js";import"./chartDataContext-CSE6SNDv.js";import"./CategoricalChart-DfH_srEx.js";import"./dataEntryStyles-BLtxkzVI.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CAcsY1gG.js";import"./useAnimationId-dPNz-GFJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CH6Io4qj.js";import"./tooltipContext-8HKBrVvN.js";import"./ErrorBarContext-BHAo7Qxr.js";import"./activeStyles-wYrn7Ry-.js";import"./SetGraphicalItem-FW-A9RqM.js";import"./getZIndexFromUnknown-Dfa9fpee.js";import"./useEffectiveDataKey-clWi7gnw.js";import"./omit-DoAIteuL.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BaDWOdjl.js";import"./Curve-CowvgeZo.js";import"./step-DUam-rx5.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DaztyPz_.js";import"./Dot-C2HTeGKo.js";import"./Symbols-B46MYTU-.js";import"./symbol-jJ_GinOz.js";import"./getUniqPayload-B7EsTKt1.js";import"./uniqBy-Cg9MyJi1.js";import"./iteratee-DPMDLG9T.js";import"./Cross-Cfado8BR.js";import"./Sector-m_IhrBSs.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
