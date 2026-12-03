import{R as t}from"./iframe-D86DSFa0.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Ba73BEnW.js";import{R as l}from"./zIndexSlice-Bi_5Q9V4.js";import{C as x}from"./ComposedChart-Ut9SJpHj.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-XTeh38fE.js";import{L as a}from"./Line--dhfCJyy.js";import{X as c}from"./XAxis-9kwfybrU.js";import{T as g}from"./Tooltip-D-IDwz-B.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CeazGsh6.js";import"./get-cmkoey9f.js";import"./Label-BSAxfA9Z.js";import"./Text--hbsldAf.js";import"./ZIndexLayer-uV1gIwWi.js";import"./index-Cvkfmaj_.js";import"./index-DIWn_zOG.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B0TdnTKd.js";import"./redux-toolkit.esm-CSOC9e6R.js";import"./axisSelectors-p2xcA1Ga.js";import"./diverging-DqXZpYe_.js";import"./CartesianAxis-DQFRjeme.js";import"./Layer-1kaqjogI.js";import"./types-Cvqn9sqO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BMXnVD3x.js";import"./index-BU_JA29Z.js";import"./index-8xcJURoH.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Cym01yBA.js";import"./index-DygdOtDc.js";import"./fillDefinitions-Cv9mLmmd.js";import"./CartesianChart-BONtJ_9u.js";import"./chartDataContext-McfY2F44.js";import"./CategoricalChart-CdRw7ryJ.js";import"./dataEntryStyles-5fsHpaam.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CTC8lpiw.js";import"./useAnimationId-D8bnUZjX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CbGGPxJ2.js";import"./tooltipContext-BW7GTBGh.js";import"./ErrorBarContext-BhaxZaW1.js";import"./activeStyles-DkktW1N4.js";import"./SetGraphicalItem-BV4-mU7R.js";import"./getZIndexFromUnknown-Bs3Yoboh.js";import"./useEffectiveDataKey-B1NcpVMt.js";import"./useZoomAwareAnimation-BJs0MSyl.js";import"./omit-CCcGutRJ.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-ae-ryD4B.js";import"./Curve-CWm0ti_N.js";import"./step-DveGloxS.js";import"./path-BBMZd4YL.js";import"./ActivePoints-JBp0raei.js";import"./Dot-CZLkqmxg.js";import"./Symbols-DhdlMx6q.js";import"./symbol-DdHtaZ-6.js";import"./getUniqPayload-D-PJHqYW.js";import"./uniqBy-iKdWClSP.js";import"./iteratee-DoeQcoGi.js";import"./Cross-DwA8Lo8v.js";import"./Sector-CouNzWsH.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
