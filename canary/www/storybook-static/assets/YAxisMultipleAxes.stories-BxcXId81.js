import{R as t}from"./iframe-CzBEbYhj.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-eJmbrg06.js";import{R as l}from"./zIndexSlice-Bf3bXajj.js";import{C as x}from"./ComposedChart-FLZARPFk.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BwV1SQoK.js";import{L as a}from"./Line-BlzgJKhL.js";import{X as c}from"./XAxis-BqnOV5Rw.js";import{T as g}from"./Tooltip-D0nTLZP7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bo0t7wWm.js";import"./get-cmkoey9f.js";import"./Label-Be2vFfQW.js";import"./Text-D-4YgFhn.js";import"./ZIndexLayer-yvl452b0.js";import"./index-D4Tw54oW.js";import"./index-TuTZFmRt.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CB_oOTX-.js";import"./redux-toolkit.esm-PZpQY1KK.js";import"./axisSelectors-CdiUpbI0.js";import"./diverging-DakjNN4B.js";import"./CartesianAxis-CQuPKPO-.js";import"./Layer-bIqPQFBm.js";import"./types-Bs3UE4sH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BDGSNRca.js";import"./index-By-L_dUL.js";import"./index-0IIa88Vj.js";import"./RechartsWrapper-DBbqsWe5.js";import"./index-BMa8RP32.js";import"./fillDefinitions-Bz05taga.js";import"./CartesianChart-fNBdGPzw.js";import"./chartDataContext-DH-BeFvI.js";import"./CategoricalChart-DL195hTi.js";import"./dataEntryStyles-BP3G2PHI.js";import"./Rectangle-B-NXUltK.js";import"./useAnimationId-BoCQ-5uY.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BweuAsCT.js";import"./tooltipContext-BfKMfysO.js";import"./ErrorBarContext-CiD5pDFZ.js";import"./activeStyles-BzjAMXix.js";import"./SetGraphicalItem-CSEy3c6g.js";import"./getZIndexFromUnknown-BTEj6jly.js";import"./useEffectiveDataKey-C0ddQlJl.js";import"./useZoomAwareAnimation-DMEsvxre.js";import"./omit-M7TUAvL1.js";import"./isArguments-B4od1vDN.js";import"./getRadiusAndStrokeWidthFromDot-DbSByd9n.js";import"./Curve-CCN6jEkF.js";import"./step-CoWKRSyU.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D0vc4miW.js";import"./Dot-6xhl20bg.js";import"./Symbols-dof-vXoy.js";import"./symbol-Dr9m12Jp.js";import"./getUniqPayload-Ba3y0BIV.js";import"./uniqBy-D3c0qU_E.js";import"./iteratee-9wGqPuo8.js";import"./Cross-L4wOt-NW.js";import"./Sector-B4NhtB06.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
