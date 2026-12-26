import{R as t}from"./iframe-BgDnY-4U.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CzvmV4u_.js";import{R as l}from"./zIndexSlice-CNsB_bQ2.js";import{C as x}from"./ComposedChart-BvGR_CTa.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DXzfWNTi.js";import{L as a}from"./Line-C9Zmx_up.js";import{X as c}from"./XAxis-vdbyRxt7.js";import{T as g}from"./Tooltip-B-20lGqi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bt_rqRNe.js";import"./get-DkFe6FfX.js";import"./Label-BXw6EKy4.js";import"./Text-B7azt9FA.js";import"./ZIndexLayer-CAwjoRZG.js";import"./index-BFblmrJA.js";import"./index-dTGWfDUg.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dgvd0dNr.js";import"./redux-toolkit.esm-DSTn5yfj.js";import"./axisSelectors-CiBQHqH8.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Da0r4sSG.js";import"./tags-1ets24TJ.js";import"./Layer-Cj0A-cyg.js";import"./types-CeR6UTdP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CChtkaNs.js";import"./index-B0S4dPM4.js";import"./index-y4Ce3nEj.js";import"./RechartsWrapper-r32EpNI5.js";import"./index-DjowfuhF.js";import"./fillDefinitions-CqJfMZvl.js";import"./CartesianChart-CIyMvx6g.js";import"./chartDataContext-BRD_E9V8.js";import"./CategoricalChart-C9ZTB9uw.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-U993qWWt.js";import"./Rectangle-Dn-gR98H.js";import"./useAnimationId-DB0L03wD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DMOAQp0g.js";import"./tooltipContext-BOgBpmkm.js";import"./ErrorBarContext-D0ka25g1.js";import"./activeRowSelectors-C6V5UMU8.js";import"./activeStyles-J62vMZ_Z.js";import"./SetGraphicalItem-eJ-0L7eC.js";import"./getZIndexFromUnknown-zEXbPsEs.js";import"./useEffectiveDataKey-BQeHO61N.js";import"./zoomAnimationRegistry-BnHfTbqA.js";import"./Curve-BwY0ZgYu.js";import"./step-BU7VNdpq.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Y03UFPrP.js";import"./Dot-DkcVRHFF.js";import"./Symbols-BrPUXjhl.js";import"./symbol-CIUdBiAE.js";import"./useIsDotOffScreen-BsbrqgCu.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DQ4eoSst.js";import"./Sector-C2OqElE-.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
