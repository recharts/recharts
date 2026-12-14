import{R as t}from"./iframe-beYmAKVB.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BQnnr9VP.js";import{R as l}from"./zIndexSlice-DWZJGoYD.js";import{C as x}from"./ComposedChart-DwyEU4N7.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DD5asabc.js";import{L as a}from"./Line-DceJ64Gw.js";import{X as c}from"./XAxis-LNAGASCQ.js";import{T as g}from"./Tooltip-BeGrmJUQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ckr_OiI_.js";import"./get-DkFe6FfX.js";import"./Label-yOCy1oGJ.js";import"./Text-oLtMopmd.js";import"./ZIndexLayer-rDT9BLxy.js";import"./index-DQRa0Pm9.js";import"./index-9gm3ekDv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dh5V9DUQ.js";import"./redux-toolkit.esm-Dg3H_zvd.js";import"./axisSelectors-BqA0wG_j.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-XSvikrxb.js";import"./tags-1ets24TJ.js";import"./Layer-D0v9KyCV.js";import"./types-mog1rw8M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C5ZCQr63.js";import"./index-BX8BS_Ks.js";import"./index-52P0W9nk.js";import"./RechartsWrapper-BeGUQGqw.js";import"./index-o0g-BDEH.js";import"./fillDefinitions-CLllpUjY.js";import"./CartesianChart-DYlnZ2u0.js";import"./chartDataContext-BMZLJnb2.js";import"./CategoricalChart-BqHwAD4v.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DduirTVo.js";import"./Rectangle-4WLlqrhH.js";import"./useAnimationId-MHZfR9lR.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DppmQHeY.js";import"./tooltipContext-DN_1gTWp.js";import"./ErrorBarContext-ByY8Q3XN.js";import"./activeStyles-D5UiDrLI.js";import"./SetGraphicalItem-D8YlIZgn.js";import"./getZIndexFromUnknown-DY-N93at.js";import"./useEffectiveDataKey-BVeLpo_A.js";import"./getRadiusAndStrokeWidthFromDot-C6C8Etcv.js";import"./Curve-BYQQ9NpI.js";import"./step-Dkbmhpbi.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CD7a8Yp8.js";import"./Dot-XYpOGxBi.js";import"./Symbols-CaVUkoWc.js";import"./symbol-BB771C5H.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bzq6J3Jt.js";import"./Sector-Cxg0eSGt.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
