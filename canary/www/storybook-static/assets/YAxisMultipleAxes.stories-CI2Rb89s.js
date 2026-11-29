import{R as t}from"./iframe-bB0cDTBL.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CsyQIgoD.js";import{R as l}from"./zIndexSlice-DqbCFDXz.js";import{C as x}from"./ComposedChart-ChizXbWF.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CvQ0W3QT.js";import{L as a}from"./Line-DECmdK1-.js";import{X as c}from"./XAxis-Dl1ifIq_.js";import{T as g}from"./Tooltip-DP_O1BVK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DoG-0kKT.js";import"./get-CjriyByo.js";import"./Label-CxyjnMJs.js";import"./Text-VDNWFpGD.js";import"./ZIndexLayer-vJw3oKKK.js";import"./index-CHO8p4-G.js";import"./index-CWtCAmdX.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C2Grm3A1.js";import"./redux-toolkit.esm-DhncJqI1.js";import"./axisSelectors-DAJSnSeY.js";import"./diverging-DuzC7WEz.js";import"./CartesianAxis-VLF3XgcJ.js";import"./Layer-DcmsiV0T.js";import"./types-2sSXk3IX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BECU31Wn.js";import"./index-B2eoqpMC.js";import"./index-D8txxe3A.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DKF0IyS0.js";import"./index-BPvqFQtx.js";import"./fillDefinitions-DmEKbtFd.js";import"./CartesianChart-EQ03atCx.js";import"./chartDataContext-v2ZKgwDn.js";import"./CategoricalChart-BPcSteSz.js";import"./dataEntryStyles-B5TcromY.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BOwWkuzP.js";import"./useAnimationId-ByOqcYdd.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BlQiRRa5.js";import"./tooltipContext-BspzrQPp.js";import"./ErrorBarContext-hRXcl-UW.js";import"./activeStyles-DTgxlq63.js";import"./SetGraphicalItem-D8saqWML.js";import"./getZIndexFromUnknown-Cta2j164.js";import"./useEffectiveDataKey-B4n_7t5x.js";import"./omit-Bv8QKRw2.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-CZ0mE4Rp.js";import"./Curve-BbwucfUY.js";import"./step-C2YdJwIy.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C2sG0br_.js";import"./Dot-C22xynF5.js";import"./Symbols-Bmuy6sQw.js";import"./symbol-DJVxO0G5.js";import"./getUniqPayload-DhpLyKeb.js";import"./uniqBy-T_eM-QO9.js";import"./iteratee-VEStcReI.js";import"./Cross-INlzefJn.js";import"./Sector-sYgmZbZ4.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
