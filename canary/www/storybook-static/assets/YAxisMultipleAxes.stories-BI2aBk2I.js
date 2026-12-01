import{R as t}from"./iframe-B_uPn9bG.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-OGgCrdjl.js";import{R as l}from"./zIndexSlice-CuDQmpMJ.js";import{C as x}from"./ComposedChart-CEhURTmJ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CU4sh7_Q.js";import{L as a}from"./Line-F0S-7B7a.js";import{X as c}from"./XAxis-B_0-STYe.js";import{T as g}from"./Tooltip-DklEia1s.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9mgShxD.js";import"./get-CjriyByo.js";import"./Label-CnzuQqb0.js";import"./Text-Wgf0Ec7A.js";import"./ZIndexLayer-DORQRP57.js";import"./index-DJpwXw-W.js";import"./index-DJv-wBOo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B6moUGe2.js";import"./redux-toolkit.esm--yLHUBGv.js";import"./axisSelectors-Bak3mNNX.js";import"./diverging-Dr_Sv6iM.js";import"./CartesianAxis-D1Ka-rrL.js";import"./Layer--XHoncsl.js";import"./types-B6YFCEnB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-k-amvS1J.js";import"./index-BWDCo9pX.js";import"./index-mqoT-TYz.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-9qf739kQ.js";import"./index-Bj-j5vI-.js";import"./fillDefinitions-DQbfkwNN.js";import"./CartesianChart-B4RZfvSe.js";import"./chartDataContext-Do3DLpRu.js";import"./CategoricalChart-CZZs61z5.js";import"./dataEntryStyles-B7FHIT6_.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BBASs2aK.js";import"./useAnimationId-C3W-xfHh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DTY_zhCi.js";import"./tooltipContext-CRdeWW88.js";import"./ErrorBarContext-Dvh0nywF.js";import"./activeStyles-DW7ljsaC.js";import"./SetGraphicalItem-DS73EVe5.js";import"./getZIndexFromUnknown-Dc7fiDjA.js";import"./useEffectiveDataKey-Dt6OHyyu.js";import"./useZoomAwareAnimation-D4Wl-1rM.js";import"./omit-atfPJJMS.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-DQdunC59.js";import"./Curve-BU05TiPn.js";import"./step-CrkIWiXR.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B-1Mcx70.js";import"./Dot-BdEy85DG.js";import"./Symbols-D4E2a7G9.js";import"./symbol-CyzOz5sR.js";import"./getUniqPayload-DjugaH5F.js";import"./uniqBy-Bgo5fAz4.js";import"./iteratee-glMTku-k.js";import"./Cross-DMDFFDXu.js";import"./Sector-C72IcZAC.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
