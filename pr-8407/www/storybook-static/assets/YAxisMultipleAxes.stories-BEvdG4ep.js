import{R as t}from"./iframe-DWikqvmp.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DtKWdtWg.js";import{R as l}from"./zIndexSlice-DTNGBHVI.js";import{C as x}from"./ComposedChart-B-CiJ02F.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bf07HIdX.js";import{L as a}from"./Line-BrSlw_xB.js";import{X as c}from"./XAxis-A2qswzEs.js";import{T as g}from"./Tooltip-fK9EAZmA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ClJ3kOxQ.js";import"./get-cmkoey9f.js";import"./Label-CUnUZJzX.js";import"./Text-DE2WDKWu.js";import"./ZIndexLayer-Dl8-v2M1.js";import"./index-DpnpWnJi.js";import"./index-txE16xgG.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DAwbBHQ2.js";import"./redux-toolkit.esm-UewDMam7.js";import"./axisSelectors-DZj-33KK.js";import"./diverging-CX9D6-2W.js";import"./CartesianAxis-DUGVrRdo.js";import"./Layer-vd2ArqB9.js";import"./types-DIDYRyH8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CRAjagEd.js";import"./index-CxzLPvWJ.js";import"./index-oJHWqKnp.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BuKqe1bu.js";import"./index-Bnte_b5g.js";import"./fillDefinitions-CbDasDhG.js";import"./CartesianChart-vEbMLi9z.js";import"./chartDataContext-BxqmzaHj.js";import"./CategoricalChart-D8T47uEZ.js";import"./dataEntryStyles-YWzxg0X7.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B476fiNh.js";import"./useAnimationId-DB5S-xQy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-vYkIrlZq.js";import"./tooltipContext-BdLAD1CC.js";import"./ErrorBarContext-Df0aJK2F.js";import"./activeStyles-DrPRUpKO.js";import"./SetGraphicalItem-CwVOcWVL.js";import"./getZIndexFromUnknown-Cfx4cTST.js";import"./useEffectiveDataKey-Bl8AueY1.js";import"./useZoomAwareAnimation-zwK7HmdI.js";import"./omit-BEoH_8AR.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BkPsH2to.js";import"./Curve-EnMgUOBp.js";import"./step-0sUE2A1A.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Bi7YhoLZ.js";import"./Dot-kSqdu4eh.js";import"./Symbols-CUoyEaoD.js";import"./symbol-CaHCjlsF.js";import"./getUniqPayload-CqgERjH4.js";import"./uniqBy-Ba6O1dPx.js";import"./iteratee-ANRC2gm5.js";import"./Cross-DLWXttRI.js";import"./Sector-DSAiVP5z.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
