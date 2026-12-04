import{R as t}from"./iframe-BOQ4TPPn.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DFNOkMwb.js";import{R as l}from"./zIndexSlice-BTa5LeHk.js";import{C as x}from"./ComposedChart-DL54wuyB.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B1ksRr4u.js";import{L as a}from"./Line-Dx7rbyon.js";import{X as c}from"./XAxis-CGSzTTtO.js";import{T as g}from"./Tooltip-CbZP54z0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUBwQStk.js";import"./get-cmkoey9f.js";import"./Label-Ck8stOM6.js";import"./Text-G7hz2re4.js";import"./ZIndexLayer-srvUwcH0.js";import"./index-Bzyb_NHg.js";import"./index-BrEPFNzL.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-6r38Ws7A.js";import"./redux-toolkit.esm-BjkwW_iT.js";import"./axisSelectors-nnGwhWra.js";import"./diverging-WBXXbIn7.js";import"./CartesianAxis-BHotDXJL.js";import"./Layer-JDHvRsHA.js";import"./types-BLm7htka.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bz85f47y.js";import"./index-DEeDddOa.js";import"./index-BAyqBD0R.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-D-zyLTwy.js";import"./index-Cc2LeP19.js";import"./fillDefinitions-0CZ5pJHy.js";import"./CartesianChart-B_jRyQVD.js";import"./chartDataContext-DJEvXhDS.js";import"./CategoricalChart-BnjRqHud.js";import"./dataEntryStyles-Bq0CGuel.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-JfDamb53.js";import"./useAnimationId-CoUkvj67.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BxPwYRdg.js";import"./tooltipContext-AUt5b40v.js";import"./ErrorBarContext-BKBLU3lK.js";import"./activeStyles-iQSuByAb.js";import"./SetGraphicalItem-BZDS-5ZE.js";import"./getZIndexFromUnknown-BVjdHnix.js";import"./useEffectiveDataKey-1POVgpGG.js";import"./useZoomAwareAnimation-DVEVFpEb.js";import"./omit-CWaiX0d6.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-4nd-Z2td.js";import"./Curve-CYPirR0z.js";import"./step-yhVUcxTD.js";import"./path-BBMZd4YL.js";import"./ActivePoints-k3Jt7pc6.js";import"./Dot-BJc3hKeT.js";import"./Symbols-D97IrPCq.js";import"./symbol-IQWT26E8.js";import"./getUniqPayload-BASfHyHM.js";import"./uniqBy-B1WFxggm.js";import"./iteratee-BuGllaNP.js";import"./Cross-Dah50jZ9.js";import"./Sector-D5j-rskG.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
