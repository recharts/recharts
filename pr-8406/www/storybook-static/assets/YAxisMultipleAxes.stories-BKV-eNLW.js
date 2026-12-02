import{R as t}from"./iframe-Ci7fIxTq.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-WBxINV4G.js";import{R as l}from"./zIndexSlice-CYNvekQq.js";import{C as x}from"./ComposedChart-DgYLHG9s.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BWTW0Rei.js";import{L as a}from"./Line-CUG0Zcgq.js";import{X as c}from"./XAxis-DJt_Ekm-.js";import{T as g}from"./Tooltip-CPy2UAWO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtnaj5Ih.js";import"./get-cmkoey9f.js";import"./Label-hftUR_om.js";import"./Text-C2OEIonf.js";import"./ZIndexLayer-DzQeQLJT.js";import"./index-Do0BB5dj.js";import"./index-CLPTl5Fh.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B_K-RsL-.js";import"./redux-toolkit.esm-CBe3F4L0.js";import"./axisSelectors-DJW2bLVP.js";import"./diverging-DoU6mfz_.js";import"./CartesianAxis-De5ZquE4.js";import"./Layer-bJvDZT-a.js";import"./types-CA6XBQnJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B59zXgNl.js";import"./index-DRSwwpe0.js";import"./index-BW12FFlL.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-C_8syDAU.js";import"./index-BecRH1aD.js";import"./fillDefinitions-D_wQjOqF.js";import"./CartesianChart-tzYybs0q.js";import"./chartDataContext-0GYN-Vld.js";import"./CategoricalChart-D-LeNM4t.js";import"./dataEntryStyles-D9YwH6sM.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-hNnwJuNf.js";import"./useAnimationId-6uIGqk-u.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D6jtIfaa.js";import"./tooltipContext-xBgU9zUk.js";import"./ErrorBarContext-CTad6QQl.js";import"./activeStyles-Bt3nODt3.js";import"./SetGraphicalItem-BrDFDDMX.js";import"./getZIndexFromUnknown-B133C2Px.js";import"./useEffectiveDataKey-Cz-ai00Z.js";import"./useZoomAwareAnimation-DP6gRdA9.js";import"./omit-BUlTJ8_q.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-C476XuPi.js";import"./Curve-C7wIREAW.js";import"./step-bcryI1f-.js";import"./path-BBMZd4YL.js";import"./ActivePoints-QvLvbE2L.js";import"./Dot-yQefiGhu.js";import"./Symbols-83CmWoMh.js";import"./symbol-C-AS8PIG.js";import"./getUniqPayload-CaGpyYu8.js";import"./uniqBy-CQb218Mc.js";import"./iteratee-CNReGfXF.js";import"./Cross-BAvLZ_tn.js";import"./Sector-DUuaA45X.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
