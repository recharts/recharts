import{R as t}from"./iframe-DGK7ftz0.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-lzmryVHz.js";import{R as l}from"./zIndexSlice-Dz-dPokz.js";import{C as x}from"./ComposedChart-CFxz_cij.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bn2uadMq.js";import{L as a}from"./Line-DyQM1lt-.js";import{X as c}from"./XAxis-CmRF6NLt.js";import{T as g}from"./Tooltip-Cuv1z1eY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-akUUVTvU.js";import"./get-cmkoey9f.js";import"./Label-DFnkEgTG.js";import"./Text-1Cmp6WqQ.js";import"./ZIndexLayer-ChM1w7wV.js";import"./index-EgHmP0q7.js";import"./index-DYMfj0qp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C0m5MCF0.js";import"./redux-toolkit.esm-U3D2IsDH.js";import"./axisSelectors-CV1muoOR.js";import"./diverging-D3eHVvZ2.js";import"./CartesianAxis-Bf7Npq0d.js";import"./Layer-DHy9Vh_A.js";import"./types-CrvBZoi4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DPxUqE76.js";import"./index-C08Q30EB.js";import"./index-BNAwBu-h.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-1Ukjj6JU.js";import"./index-P1d4iAqI.js";import"./fillDefinitions-DRPWsASc.js";import"./CartesianChart-ChAtQvw0.js";import"./chartDataContext-DgMb0i64.js";import"./CategoricalChart-3YRg5HVM.js";import"./dataEntryStyles-lEAS4YlU.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bfd14Ynl.js";import"./useAnimationId-anWuNFrB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B8_13Bcq.js";import"./tooltipContext-BVu5zOUv.js";import"./ErrorBarContext-DCsxjvAN.js";import"./activeStyles-DwwCuQt3.js";import"./SetGraphicalItem-a3pbySYW.js";import"./getZIndexFromUnknown-CrN1BM2f.js";import"./useEffectiveDataKey-D7uJ8kcO.js";import"./useZoomAwareAnimation-CsMiRqeQ.js";import"./omit-BT72R42A.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Bq4G9SOq.js";import"./Curve-DbXw_t77.js";import"./step-uvsIV_DB.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BHpdG5ep.js";import"./Dot-f0WKIG3t.js";import"./Symbols-DDPDyP9r.js";import"./symbol-DUcwY-Cz.js";import"./getUniqPayload-BVhenc7R.js";import"./uniqBy-D2VTcnON.js";import"./iteratee-BR2GuT-t.js";import"./Cross-CpfZbvDS.js";import"./Sector-CL5iPFTC.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
