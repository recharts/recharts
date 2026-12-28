import{R as t}from"./iframe-B1LV-w8m.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-ihEpXTQA.js";import{R as l}from"./zIndexSlice-B0OGSED5.js";import{C as x}from"./ComposedChart-CwPtuBGE.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Dh3HoaUt.js";import{L as a}from"./Line-B5Nmqrn5.js";import{X as c}from"./XAxis-CqEQQz8u.js";import{T as g}from"./Tooltip-DPcwVW0o.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-O1k858VD.js";import"./get-DkFe6FfX.js";import"./Label-d0XuY6xD.js";import"./Text-DodJ1nAo.js";import"./ZIndexLayer-BUDMFh6x.js";import"./index-B1bO65t-.js";import"./index-XJMeoYGw.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BqXyO_Og.js";import"./redux-toolkit.esm-Dyp2h4E9.js";import"./zoomAnimationRegistry-CLdVDVb2.js";import"./renderedTicksSlice-DAkR2L8m.js";import"./index-Bj-WiXNO.js";import"./index-CSwkdj7o.js";import"./axisSelectors-ckwnIhlc.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-FyLOsSu-.js";import"./tags-1ets24TJ.js";import"./Layer-B-k_7z2h.js";import"./types-DTyln5u5.js";import"./getTicks-DC-myTE2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-MU3OELFR.js";import"./index-Dva1maGe.js";import"./fillDefinitions-CgXazH7Q.js";import"./CartesianChart-QesYBiFH.js";import"./chartDataContext-B6sCqTpq.js";import"./CategoricalChart-B8grTnwz.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CrEFguW3.js";import"./Rectangle-D4XsXd0l.js";import"./useAnimationId-RMq_t0rB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRUkJBKY.js";import"./tooltipContext-DyoyJSvM.js";import"./ErrorBarContext-DUnkHygN.js";import"./activeRowSelectors-BbbZTFWY.js";import"./activeStyles-BpemluXj.js";import"./SetGraphicalItem-B-S5dX3Q.js";import"./getZIndexFromUnknown-KQrJHDPO.js";import"./useEffectiveDataKey-DKeyEawm.js";import"./Curve-D27YM33D.js";import"./step-BltuS9Ny.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CyrX8Dr0.js";import"./Dot-DzCAGCMC.js";import"./Symbols-B-VRZJdm.js";import"./symbol--sxFiwWu.js";import"./useIsDotOffScreen-D8KtWm5R.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CHF--YJM.js";import"./Sector-D4pAqF7U.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
