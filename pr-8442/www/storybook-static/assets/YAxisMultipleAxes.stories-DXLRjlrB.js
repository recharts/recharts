import{R as t}from"./iframe-0HjqKS0h.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DtBtO1iP.js";import{R as l}from"./zIndexSlice-BQ_O_RFp.js";import{C as x}from"./ComposedChart-BZ_C8qcL.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DrnSJRod.js";import{L as a}from"./Line-EaYx4ZIY.js";import{X as c}from"./XAxis-BQ7FkAZq.js";import{T as g}from"./Tooltip-BQKgqN7E.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JXHKzV3B.js";import"./get-cmkoey9f.js";import"./Label-DJa2TODg.js";import"./Text-ZGCOILcP.js";import"./ZIndexLayer-zhe-uwUK.js";import"./index-DzF81kah.js";import"./index-4sGUrK4U.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BJakT1U2.js";import"./redux-toolkit.esm-VxZ48yk8.js";import"./axisSelectors-BQDi_nlt.js";import"./diverging-BxfhH3Mf.js";import"./CartesianAxis-DiOXKMNG.js";import"./Layer-DlCWLBL8.js";import"./types-BrIIi7bn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CuiZab8b.js";import"./index--l-DTrnD.js";import"./index-BOTxGnpf.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CzPgv8Af.js";import"./index-CPKGKlXX.js";import"./fillDefinitions-CNopHVpq.js";import"./CartesianChart-BCdBlz16.js";import"./chartDataContext-BdttoquR.js";import"./CategoricalChart-D-pVtzT6.js";import"./dataEntryStyles-B-GBRQrf.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-14cTNLgv.js";import"./useAnimationId-CF__9mLW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DNOOZcRR.js";import"./tooltipContext-DvspMOUG.js";import"./ErrorBarContext-Chwmbz4I.js";import"./activeStyles-Cwl1MzXv.js";import"./SetGraphicalItem-BpSORNfa.js";import"./getZIndexFromUnknown-Catb3jEg.js";import"./useEffectiveDataKey-Ctim1ENV.js";import"./useZoomAwareAnimation-RqSGrh4F.js";import"./omit-Cv0SuSKx.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-iQ7ohJrC.js";import"./Curve-Bkh1c3J3.js";import"./step-Bxn-Y1yq.js";import"./path-BBMZd4YL.js";import"./ActivePoints-QJcoyZwE.js";import"./Dot-FRNkTLJ_.js";import"./Symbols-BLnjTlNm.js";import"./symbol-K5Zdsukl.js";import"./getUniqPayload-CeqoaP8o.js";import"./uniqBy-BUOzp5Tf.js";import"./iteratee-gT87PB07.js";import"./Cross-C6rQ5Sk7.js";import"./Sector-BX-ogDjI.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
