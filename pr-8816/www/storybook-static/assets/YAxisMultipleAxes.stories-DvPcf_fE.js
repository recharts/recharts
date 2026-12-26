import{R as t}from"./iframe-DviogMKB.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-tD2IcDN6.js";import{R as l}from"./zIndexSlice-CIQJZycG.js";import{C as x}from"./ComposedChart-CWJLix_O.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Q0iR17P9.js";import{L as a}from"./Line-jI9xfCM3.js";import{X as c}from"./XAxis-CyqMskJ2.js";import{T as g}from"./Tooltip-rfSSJYUV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRcSfUcr.js";import"./get-DkFe6FfX.js";import"./Label-FBpnB7C9.js";import"./Text-BEYxoemc.js";import"./ZIndexLayer-DlYBvHZG.js";import"./index-B7dkNW4a.js";import"./index-Cng6wJLI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Crytrz71.js";import"./redux-toolkit.esm-IfQmV3ys.js";import"./axisSelectors-DUPglXWe.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BYIFZmGs.js";import"./tags-1ets24TJ.js";import"./Layer-Uwi-NTLv.js";import"./types-s-_U5DNB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CppX5BDg.js";import"./index-DUNSEfKz.js";import"./index-Du-miC6E.js";import"./RechartsWrapper-CZC8uJbT.js";import"./index-B3AWg-XH.js";import"./fillDefinitions-CviWQqjX.js";import"./CartesianChart-B0OOKbgd.js";import"./chartDataContext-LrpNzvr0.js";import"./CategoricalChart-CIZZj6vw.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Dt_oDx4q.js";import"./Rectangle-CVuZxEJ0.js";import"./useAnimationId-ZCVQOrEA.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B4ns1LoB.js";import"./tooltipContext-BifG0hkk.js";import"./ErrorBarContext-CUXSQ41n.js";import"./activeStyles-C1Vtsj1f.js";import"./SetGraphicalItem-D-xcRoO3.js";import"./getZIndexFromUnknown-B5m-4kNZ.js";import"./useEffectiveDataKey-cBmIT6dV.js";import"./zoomAnimationRegistry-BcCJqMm-.js";import"./Curve-DOZg8ibW.js";import"./step-IrKvWmt1.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BPRR9hb0.js";import"./Dot-BjdQ2oVt.js";import"./Symbols-DNO41DWz.js";import"./symbol-q5dOZH7Y.js";import"./useIsDotOffScreen-I3sCURGg.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bf28DD_i.js";import"./Sector-DFlUd6Sz.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
