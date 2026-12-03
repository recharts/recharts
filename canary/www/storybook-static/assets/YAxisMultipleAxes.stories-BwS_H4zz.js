import{R as t}from"./iframe-B_NmAODX.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Co9zJmRx.js";import{R as l}from"./zIndexSlice-ClRJZ3Mt.js";import{C as x}from"./ComposedChart-BXsAgxBb.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B2HNVL2w.js";import{L as a}from"./Line-DD7O_9Bn.js";import{X as c}from"./XAxis-CcXOGxhd.js";import{T as g}from"./Tooltip-DkGcXnvu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk4uZvN4.js";import"./get-cmkoey9f.js";import"./Label-BJsND3OJ.js";import"./Text-1l6lXAfF.js";import"./ZIndexLayer-BQu19ELK.js";import"./index-B-Gs1CZ-.js";import"./index-CPJTj4mT.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-ChBMfYOY.js";import"./redux-toolkit.esm-BBBcIDzG.js";import"./axisSelectors-SV2IKpms.js";import"./diverging-73QvUf73.js";import"./CartesianAxis-Bw61PZO-.js";import"./Layer-BEMo-E78.js";import"./types--ZMhxn0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DNNdiXWj.js";import"./index-D-3roin6.js";import"./index-DENQp1kg.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BEpoXhiC.js";import"./index-yaJk9E-N.js";import"./fillDefinitions-w-Y0wSDQ.js";import"./CartesianChart-BPbP_yBa.js";import"./chartDataContext-D2D7aX4n.js";import"./CategoricalChart-BuV-yIqY.js";import"./dataEntryStyles-CiwmXCqG.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-_Ag5h-uk.js";import"./useAnimationId-Dd8zO8vN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B8KYFem6.js";import"./tooltipContext-CZpxgb0D.js";import"./ErrorBarContext-BF79HnbU.js";import"./activeStyles-BWi4cPw7.js";import"./SetGraphicalItem-BIfHOcTv.js";import"./getZIndexFromUnknown-D49W7Y8b.js";import"./useEffectiveDataKey-CrzFZ-dC.js";import"./useZoomAwareAnimation-CkhF_NyA.js";import"./omit-IMdJzXAN.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DZQ0qFJq.js";import"./Curve-Dpa6MVyB.js";import"./step-8LPK0Qfu.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DTsJYmMu.js";import"./Dot-CUiZViY2.js";import"./Symbols-DlHKEV7_.js";import"./symbol-GjD_mDXz.js";import"./getUniqPayload-DgrJzGjY.js";import"./uniqBy-B8PxYBKO.js";import"./iteratee-zyndTKxM.js";import"./Cross-CBN2H2e4.js";import"./Sector-7B9LtJvk.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
