import{R as t}from"./iframe-BtJt4our.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BjUAualo.js";import{R as l}from"./zIndexSlice-CnSe_5jk.js";import{C as x}from"./ComposedChart-Kg0ZXkfh.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DN7IFoU_.js";import{L as a}from"./Line-CedNnGhe.js";import{X as c}from"./XAxis-Cj4flwiW.js";import{T as g}from"./Tooltip-DM8uesZe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-PyxNW1eH.js";import"./get-cmkoey9f.js";import"./Label-C9sw7ilR.js";import"./Text-gx4ATcmq.js";import"./ZIndexLayer-DO17hReO.js";import"./index-DB9ZmJxt.js";import"./index-DMs1urvs.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-68NMU0e0.js";import"./redux-toolkit.esm-DEo4jN-X.js";import"./axisSelectors-BYozEhWd.js";import"./diverging-C52VdYLs.js";import"./CartesianAxis-WDBMpXkL.js";import"./Layer-BMwMRa-6.js";import"./types-BuUAZwO7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DqIhkxIT.js";import"./index-CwlQ9Gwi.js";import"./index-DwKh4NHq.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-D-XzwAxn.js";import"./index-BJFLQaGc.js";import"./fillDefinitions-BBoWknUI.js";import"./CartesianChart-BuwSyikS.js";import"./chartDataContext-DK2bnUX_.js";import"./CategoricalChart-CqJYAys7.js";import"./dataEntryStyles-DURJlRUN.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-QmWPneC_.js";import"./useAnimationId-CbsIDU41.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BDgL5gJi.js";import"./tooltipContext-Q6Yo8FyG.js";import"./ErrorBarContext-VvqjBw1u.js";import"./activeStyles-ZcCoRK7M.js";import"./SetGraphicalItem-DVtO0v3B.js";import"./getZIndexFromUnknown-BQ6Iiks5.js";import"./useEffectiveDataKey-B_tV3pjU.js";import"./useZoomAwareAnimation-C9GJPFpm.js";import"./omit-DridRoX1.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DvGCe3c-.js";import"./Curve-CAivigMe.js";import"./step-BLQl1dAk.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DiGapYhu.js";import"./Dot-9063gEvp.js";import"./Symbols-ksIsBYuj.js";import"./symbol-Dd-rEJuO.js";import"./getUniqPayload-znYUHvWi.js";import"./uniqBy-B96A2VjN.js";import"./iteratee-DEHOkfV2.js";import"./Cross-BTDyej6l.js";import"./Sector-w8Pn2KU-.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
