import{R as t}from"./iframe-DV7-KJSx.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CaW_QLvv.js";import{R as l}from"./zIndexSlice-BX-FNFKo.js";import{C as x}from"./ComposedChart-ualIQLuo.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CAtm4KV_.js";import{L as a}from"./Line-CApTR9wR.js";import{X as c}from"./XAxis-CWg10vwF.js";import{T as g}from"./Tooltip-S1EQ3zYh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9KwF8z6.js";import"./get-cmkoey9f.js";import"./Label-B9gyEyJe.js";import"./Text-DE_W-Fa1.js";import"./ZIndexLayer-BHa7X-10.js";import"./index-plkk5vgN.js";import"./index-DhnASElW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-rRjvEIYq.js";import"./redux-toolkit.esm-CTvN3wE2.js";import"./axisSelectors-D6iD5DXq.js";import"./diverging-Dk7V-rFc.js";import"./CartesianAxis-DJMFNrOM.js";import"./Layer-WnYy3uL7.js";import"./types-B40HeHlZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DNVUfpXw.js";import"./index-DtVVjHqx.js";import"./index-BOJpi634.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-B_NxzQRx.js";import"./index-C7d3wQaH.js";import"./fillDefinitions-CKTX8Tg1.js";import"./CartesianChart-B-A2zarN.js";import"./chartDataContext-CWZz3HuY.js";import"./CategoricalChart-BS2Sd1SW.js";import"./dataEntryStyles-S7Caorka.js";import"./Rectangle-DA1CxwdS.js";import"./useAnimationId-BJnVgzhV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BostS4sA.js";import"./tooltipContext-OcNPL6-8.js";import"./ErrorBarContext-D75ubHHR.js";import"./activeStyles-C-aYWAFP.js";import"./SetGraphicalItem-B50L_B__.js";import"./getZIndexFromUnknown-CNReoozc.js";import"./useEffectiveDataKey-DNc5fRdV.js";import"./useZoomAwareAnimation-lC40LMy4.js";import"./omit-DucvBYGf.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dy_APaZE.js";import"./Curve-BTdYZY5e.js";import"./step-CFKiNRYt.js";import"./path-BBMZd4YL.js";import"./ActivePoints-JZYnSVcK.js";import"./Dot-BbTJ-Ckj.js";import"./Symbols--PLDsx3C.js";import"./symbol-Clm1PgNH.js";import"./getUniqPayload-CoFXUqrN.js";import"./uniqBy-BLirxoNh.js";import"./iteratee-Db5Ik611.js";import"./Cross-U9q7lmor.js";import"./Sector-DVQcn0u9.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
