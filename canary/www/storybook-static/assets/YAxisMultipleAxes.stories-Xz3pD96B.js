import{R as t}from"./iframe-DpS3XIa1.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-v58ZWsUJ.js";import{R as l}from"./zIndexSlice-CrMGitA1.js";import{C as x}from"./ComposedChart-Crgjp8kS.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CP8weAHW.js";import{L as a}from"./Line-CEMs191H.js";import{X as c}from"./XAxis-88bYRJpa.js";import{T as g}from"./Tooltip-Bg57go2A.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BhbWHPaF.js";import"./get-cmkoey9f.js";import"./Label-COg6Zxy9.js";import"./Text-B1QuarAK.js";import"./ZIndexLayer-CJgu-2q3.js";import"./index-DFre0jXn.js";import"./index-BbdNjvdy.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-e6PPOggB.js";import"./redux-toolkit.esm-NNXlac70.js";import"./axisSelectors-Cee0owg6.js";import"./diverging-DVp9JGZG.js";import"./CartesianAxis-Cd6uIUQr.js";import"./Layer-BPBFMzVt.js";import"./types-CtU59SB9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cv3fL2TH.js";import"./index-B_i1-b6d.js";import"./index-D2_0cV-w.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BAzzZZIb.js";import"./index-DFEF8VO_.js";import"./fillDefinitions-DW4_678Z.js";import"./CartesianChart-DMBhZGun.js";import"./chartDataContext-sJ5cXnNz.js";import"./CategoricalChart-BiyYGMvu.js";import"./dataEntryStyles-BYtwgndr.js";import"./Rectangle-CcHDC5GY.js";import"./useAnimationId-Cp5unSKh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CV1uIIrY.js";import"./tooltipContext-CmtxvXAG.js";import"./ErrorBarContext-D1oFTrHl.js";import"./activeStyles-bzQP3HgQ.js";import"./SetGraphicalItem-DqzeNQpX.js";import"./getZIndexFromUnknown-DQuLrJNM.js";import"./useEffectiveDataKey-C4AlZnry.js";import"./useZoomAwareAnimation-DCB8RM-f.js";import"./omit-CsEnK9_T.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DEf3HBUl.js";import"./Curve-CHaleHdT.js";import"./step-ECtKkmmU.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B0heuRPB.js";import"./Dot-Co9_Ew48.js";import"./Symbols-qDn6m_8_.js";import"./symbol-D9LA9mZV.js";import"./getUniqPayload-DqMbIaRj.js";import"./uniqBy-DyhAb69V.js";import"./iteratee-BjvPJp3y.js";import"./Cross-CcZeoNKT.js";import"./Sector-SmMA0KDT.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
