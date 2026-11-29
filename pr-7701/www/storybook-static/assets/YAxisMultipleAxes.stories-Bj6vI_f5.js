import{R as t}from"./iframe-CO3UCSAc.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Oxe6mgJu.js";import{R as l}from"./zIndexSlice-d6pTsHzp.js";import{C as x}from"./ComposedChart-Hyz0udBU.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-miyQI4_f.js";import{L as a}from"./Line-DAu7-Dft.js";import{X as c}from"./XAxis-DXZMGDyx.js";import{T as g}from"./Tooltip-CHPbwDLV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CM3ZDzuK.js";import"./get-CjriyByo.js";import"./Label-BAdXAjJe.js";import"./Text-C-CTzMyY.js";import"./ZIndexLayer-B-kJykiW.js";import"./index-BEKGBnKF.js";import"./index-DuNkki4X.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BZzT8Pvg.js";import"./redux-toolkit.esm-C-Puf2OE.js";import"./axisSelectors-CuuzA6sc.js";import"./diverging-wtMlVfUj.js";import"./CartesianAxis-RDrxPGgg.js";import"./Layer-BBXpV0x3.js";import"./types-hONSiQOL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Br1wHPHE.js";import"./index-BfD2oU_C.js";import"./index-D4QkNt6n.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CE8GNbIV.js";import"./index-Da_L_DUA.js";import"./fillDefinitions-X7wLCVrW.js";import"./CartesianChart-BpLXo0Nw.js";import"./chartDataContext-Be6nBYjg.js";import"./CategoricalChart-y-juOPtK.js";import"./dataEntryStyles-BjzduAmI.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-D0oMNXo4.js";import"./useAnimationId-B-UBeroE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CEPZ9GUj.js";import"./tooltipContext-DKDiiD2J.js";import"./ErrorBarContext-Dggu6d8P.js";import"./activeStyles-BJlQaeO2.js";import"./SetGraphicalItem-DUS8Q7p8.js";import"./getZIndexFromUnknown-nIERQ4IU.js";import"./useEffectiveDataKey-ClEGG6tV.js";import"./omit-C6rarQju.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BXbJvv-o.js";import"./Curve-Cpzo8JtF.js";import"./step-BJ9sisGC.js";import"./path-BBMZd4YL.js";import"./ActivePoints-uR3lTmc9.js";import"./Dot-flVmehON.js";import"./Symbols-BBdcxskV.js";import"./symbol-BGF8vDse.js";import"./getUniqPayload-BUtWuqlG.js";import"./uniqBy-D56pMTX8.js";import"./iteratee-DEinXVXM.js";import"./Cross-bwfq32Mi.js";import"./Sector-DZJ03wV6.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
