import{R as t}from"./iframe-Cj0Sfzfp.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DkKsfIHG.js";import{R as l}from"./zIndexSlice-L2Gg6a5O.js";import{C as x}from"./ComposedChart-CYNr76_A.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B-BSTI2C.js";import{L as a}from"./Line-CxkHIwyV.js";import{X as c}from"./XAxis-ybxxusJj.js";import{T as g}from"./Tooltip-tAb4y1eF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dd-m7H8d.js";import"./get-cmkoey9f.js";import"./Label-CYK0pNTO.js";import"./Text-Dmti1nfk.js";import"./ZIndexLayer-C5ZqiGx0.js";import"./index-Bw2IwkXu.js";import"./index-DZpI-JJO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_aKU8efK.js";import"./redux-toolkit.esm-DeRJgS-U.js";import"./axisSelectors-BQpPxuA3.js";import"./diverging-CnBcGPCa.js";import"./CartesianAxis-D6zlkVPY.js";import"./Layer--iYCqVGs.js";import"./types-BTOK3bfD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CGtENkhG.js";import"./index-BZnE1LoA.js";import"./index-QDSrjLxO.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BdnjrGGe.js";import"./index-CMKtQPcB.js";import"./fillDefinitions-CPBMySYV.js";import"./CartesianChart-DAV367Ig.js";import"./chartDataContext-zQffChOY.js";import"./CategoricalChart-2FJKxXry.js";import"./dataEntryStyles-BBKKcPlg.js";import"./Rectangle-BDQjPMQO.js";import"./useAnimationId-D_FMIVt6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BUTMKzIr.js";import"./tooltipContext-BmsrhCFu.js";import"./ErrorBarContext-CloZ3i_W.js";import"./activeStyles-BLANvGGQ.js";import"./SetGraphicalItem-CATKpuH1.js";import"./getZIndexFromUnknown-DOYrgu2m.js";import"./useEffectiveDataKey-DS4tUgTy.js";import"./useZoomAwareAnimation-BQ_9y47O.js";import"./omit-D1MrMd5l.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-D-eKGj3x.js";import"./Curve-BeKLDF0k.js";import"./step-DIQVUG3R.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BwbmO3RC.js";import"./Dot-CVZYOwfS.js";import"./Symbols-DcNMTVeT.js";import"./symbol-BVF0I8-X.js";import"./getUniqPayload-C1U1qkTJ.js";import"./uniqBy-DV8lR_pQ.js";import"./iteratee-BEQ2LsCH.js";import"./Cross-BqO9epuk.js";import"./Sector-7spvzJI9.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
