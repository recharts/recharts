import{R as t}from"./iframe-DKfWmdvi.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CjiGBGGD.js";import{R as l}from"./zIndexSlice-CUnOPIRJ.js";import{C as x}from"./ComposedChart-DUa7ZDmI.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B4YibXha.js";import{L as a}from"./Line-CI4dgESP.js";import{X as c}from"./XAxis-BvkJAfc3.js";import{T as g}from"./Tooltip-DjW94udG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CFn7k3XP.js";import"./get-DkFe6FfX.js";import"./Label-D1XJ3xSM.js";import"./Text-BwZhCItz.js";import"./ZIndexLayer-MTGwGPCS.js";import"./index-ZcXpjde9.js";import"./index-I412K3th.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Da2PlsFL.js";import"./redux-toolkit.esm-C5UdRQZV.js";import"./axisSelectors-C4CzJMJd.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DtKFrelA.js";import"./tags-1ets24TJ.js";import"./Layer-C6bs_452.js";import"./types-Cgzs9cHB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-mH_Zw1GV.js";import"./index-CE7KIYsb.js";import"./index-C63ad0el.js";import"./RechartsWrapper-oqs0oavw.js";import"./index-rCATuMua.js";import"./fillDefinitions-CsyY_oWS.js";import"./CartesianChart-J913Km0a.js";import"./chartDataContext-BhQBiokU.js";import"./CategoricalChart-tBHSxtRi.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CR5HIZll.js";import"./Rectangle-9D7JmBif.js";import"./useAnimationId-B6Q34_4G.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BU1RAlvM.js";import"./tooltipContext-Bi0JhBtn.js";import"./ErrorBarContext-1Qh_3AfZ.js";import"./activeStyles-DW24g7M-.js";import"./SetGraphicalItem-BQ-reODA.js";import"./getZIndexFromUnknown-CT-XZno_.js";import"./useEffectiveDataKey-CCQv9qAq.js";import"./getMaxDotSize-CR1lofSn.js";import"./Curve-DqzSm646.js";import"./step-CQp5LIta.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B86yFLkm.js";import"./Dot-BS0eHM4I.js";import"./Symbols-C1S2L5Mr.js";import"./symbol-tV7NdfiL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bq-HDaC2.js";import"./Sector-BWOjGiik.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
