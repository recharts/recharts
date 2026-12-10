import{R as t}from"./iframe-BolOLLeG.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BcStUS7S.js";import{R as l}from"./zIndexSlice-QOs94_CR.js";import{C as x}from"./ComposedChart-FAoEqWoK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C6gWN7Ns.js";import{L as a}from"./Line-CDVpXIUG.js";import{X as c}from"./XAxis-DCUTrsPG.js";import{T as g}from"./Tooltip-CJvjc7Ry.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmzY2Ux5.js";import"./get-DkFe6FfX.js";import"./Label-DWG1xa-I.js";import"./Text-BLE6izu3.js";import"./ZIndexLayer-Ciq5irxS.js";import"./index-CcqPOhkV.js";import"./index-Dn8uRLEU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BFO7qubN.js";import"./redux-toolkit.esm-DeOB0Bvk.js";import"./axisSelectors-DaG8gU40.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CvkO8fBn.js";import"./tags-1ets24TJ.js";import"./Layer-D3qv75IC.js";import"./types-CoWrQwE8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DboKefxg.js";import"./index-hBAnySH5.js";import"./index-BxOR-aQN.js";import"./RechartsWrapper-DZzXQygx.js";import"./index-DIlzQS6S.js";import"./fillDefinitions-Xt5hZ9Rp.js";import"./CartesianChart-Cm4hG8e7.js";import"./chartDataContext-DJN6YwXn.js";import"./CategoricalChart-DkvidNqd.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C_WOYYQY.js";import"./Rectangle-QzZ5gwgN.js";import"./useAnimationId-hohNbZxP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DfHfBvD5.js";import"./tooltipContext-gDyQ8QkU.js";import"./ErrorBarContext-CpLc34-o.js";import"./activeStyles-DIwzImz2.js";import"./SetGraphicalItem-CPypnAa3.js";import"./getZIndexFromUnknown-CqhpGNCP.js";import"./useEffectiveDataKey-DxguCrlz.js";import"./getRadiusAndStrokeWidthFromDot-Cs82gnTe.js";import"./Curve-DB9NQ1Dz.js";import"./step-CSlOLLEs.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D7UyjOyk.js";import"./Dot-DYUb1JwM.js";import"./Symbols-BNforFvn.js";import"./symbol-B3C74wkj.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D_fgq5cK.js";import"./Sector-1iJXZpUW.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
