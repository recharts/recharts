import{R as t}from"./iframe-BVdCKZku.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-C7kcKkvu.js";import{R as l}from"./zIndexSlice-CO_nUGIK.js";import{C as x}from"./ComposedChart-Br3ZJgm_.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DN-DXI7j.js";import{L as a}from"./Line-Bhuf6k5K.js";import{X as c}from"./XAxis-BQYu94fT.js";import{T as g}from"./Tooltip-CK-hbIPD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfkkG09j.js";import"./get-cmkoey9f.js";import"./Label-8YutG7Ne.js";import"./Text-BiT9ta0t.js";import"./ZIndexLayer-BZxW5GlQ.js";import"./index-DYdmZDxk.js";import"./index-yKtNWIn0.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BUFR-vLK.js";import"./redux-toolkit.esm-Bb6Ef8LR.js";import"./axisSelectors-Z4cUWYO0.js";import"./diverging-DqgpFQsL.js";import"./CartesianAxis-OccumB9-.js";import"./Layer-DHDG8iMv.js";import"./types-DuXLGCKG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DiBQlYUc.js";import"./index-Crdy0MWb.js";import"./index-DKIp_5IQ.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BUovC0-P.js";import"./index-D_uLUPvZ.js";import"./fillDefinitions-Dx6wMrnC.js";import"./CartesianChart-DmCkMRy0.js";import"./chartDataContext-Bd8LXhAI.js";import"./CategoricalChart-BESKUr_9.js";import"./dataEntryStyles-CSLewjLV.js";import"./Rectangle-C_o80Hd2.js";import"./useAnimationId-BpQP448V.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BQSjjBpt.js";import"./tooltipContext-CfNtLOHK.js";import"./ErrorBarContext-C-stj6gC.js";import"./activeStyles-BRIpv1V1.js";import"./SetGraphicalItem-BnfWv_oH.js";import"./getZIndexFromUnknown-D5eOKg-q.js";import"./useEffectiveDataKey-CEZsmprs.js";import"./useZoomAwareAnimation-DF9RBbWp.js";import"./omit-1j4vg9DB.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-B8gow6a8.js";import"./Curve-CooBaIS8.js";import"./step-jyEXphYK.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D4HYifTh.js";import"./Dot-CPVm8YRx.js";import"./Symbols-B4DK3xWc.js";import"./symbol-DYkFeodC.js";import"./getUniqPayload-B8eSWIhI.js";import"./uniqBy-WvJ8tWQK.js";import"./iteratee-Dz2VyGVo.js";import"./Cross-BSWluddt.js";import"./Sector-CuSFufMQ.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
