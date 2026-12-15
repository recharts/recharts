import{R as t}from"./iframe-finb0C64.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BIThgNZf.js";import{R as l}from"./zIndexSlice-g17G9gGT.js";import{C as x}from"./ComposedChart-B5pe5yu5.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CDrrDZO_.js";import{L as a}from"./Line-CLNik0KD.js";import{X as c}from"./XAxis-DronaaAE.js";import{T as g}from"./Tooltip-Cf6zvthR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFgp_Nap.js";import"./get-DkFe6FfX.js";import"./Label-S0esl-eT.js";import"./Text-JtqocICX.js";import"./ZIndexLayer-TM1Moemm.js";import"./index-D_0tqc6R.js";import"./index-C2BLdOdB.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CJ1aCWbG.js";import"./redux-toolkit.esm-DoRbuGj5.js";import"./axisSelectors-BVdAUqxt.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CGTJccLL.js";import"./tags-1ets24TJ.js";import"./Layer-BuLtd0us.js";import"./types-WBVlN097.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DVFbmNT3.js";import"./index-Brh72gNC.js";import"./index-BFzfPe1c.js";import"./RechartsWrapper-D-QAm0pR.js";import"./index-CaorkVnr.js";import"./fillDefinitions-oC3mF3oC.js";import"./CartesianChart-BrbHf0mO.js";import"./chartDataContext-CHaCW8cf.js";import"./CategoricalChart-CjY97ClO.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-i3SYKKd5.js";import"./Rectangle-DITyQuEe.js";import"./useAnimationId-C6voHSk8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dck-5eub.js";import"./tooltipContext-ADqVqmv4.js";import"./ErrorBarContext-D2s14gXi.js";import"./activeStyles-6mZIiDES.js";import"./SetGraphicalItem-Cvt9OnVn.js";import"./getZIndexFromUnknown-BgTz1aPG.js";import"./useEffectiveDataKey-BwK33_6N.js";import"./getRadiusAndStrokeWidthFromDot-D4sHssYR.js";import"./Curve-Bbt8DpEQ.js";import"./step-CKca6jBw.js";import"./path-BBMZd4YL.js";import"./ActivePoints-u4vxl-MH.js";import"./Dot-CYasr-Zo.js";import"./Symbols-BDogStaO.js";import"./symbol-cr8gOnPa.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BU3hvUOl.js";import"./Sector-DMq2g3gX.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
