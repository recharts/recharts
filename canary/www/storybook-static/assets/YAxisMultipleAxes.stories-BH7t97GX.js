import{R as t}from"./iframe-CtulUv4G.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BaIfLMu_.js";import{R as l}from"./zIndexSlice-ZsWtqoy6.js";import{C as x}from"./ComposedChart-DEVTszgm.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CSGJcTjD.js";import{L as a}from"./Line-CAxU2oO8.js";import{X as c}from"./XAxis-QnfNhTI9.js";import{T as g}from"./Tooltip-BuKtQO_I.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BprNLFZP.js";import"./get-DkFe6FfX.js";import"./Label-BmZxcZn9.js";import"./Text-DN2TpXJi.js";import"./ZIndexLayer-DBXbtuOb.js";import"./index-hWhLFGUV.js";import"./index-C0GMTYyz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DpugXGbb.js";import"./redux-toolkit.esm-Bk7BLiIJ.js";import"./axisSelectors-BiPiF0XT.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Emz91ozw.js";import"./tags-1ets24TJ.js";import"./Layer-DCKx1UVE.js";import"./types-BmC3RI_j.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BaVZ0Bh5.js";import"./index-DDey-cEE.js";import"./index-BFtSMnI2.js";import"./RechartsWrapper-DL0-5uqz.js";import"./index-BHvYEmga.js";import"./fillDefinitions-Cvxtk0yS.js";import"./CartesianChart-ov2yrkbv.js";import"./chartDataContext-Bk-_kNER.js";import"./CategoricalChart-CZreooen.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Gwnus6bL.js";import"./Rectangle-DhWoM_BR.js";import"./useAnimationId-CxVGMR2Z.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BN1Z-zyX.js";import"./tooltipContext-BA-A-YrL.js";import"./ErrorBarContext-BI2mZnob.js";import"./activeStyles-Ck9dFP2A.js";import"./SetGraphicalItem-BrMCrePp.js";import"./getZIndexFromUnknown-hO6Cikic.js";import"./useEffectiveDataKey-IVs5Qbs2.js";import"./useIsDotOffScreen-CP3XFyNX.js";import"./Curve-yBsx1U83.js";import"./step-DjmWGuCp.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C0EKXb6p.js";import"./Dot-CEw3PWp5.js";import"./Symbols-BZ1RoDQ3.js";import"./symbol-qOVMjO4X.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DUBc7Foy.js";import"./Sector-BZ5sPSWB.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
