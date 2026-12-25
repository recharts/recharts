import{R as t}from"./iframe-VOe1nMuu.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-EHWs43I_.js";import{R as l}from"./zIndexSlice-CUoPRfsy.js";import{C as x}from"./ComposedChart-DH06G7HR.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BT9jEx4S.js";import{L as a}from"./Line-CLJUa5JG.js";import{X as c}from"./XAxis-D5hOizDw.js";import{T as g}from"./Tooltip-DhBzziK0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fx7I8pib.js";import"./get-DkFe6FfX.js";import"./Label-nPmSgcp8.js";import"./Text-DQaELCIa.js";import"./ZIndexLayer-oHnQVygP.js";import"./index-Dy6eY2V4.js";import"./index-BPjLXwh6.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-vONKvU83.js";import"./redux-toolkit.esm-BHZwr-qF.js";import"./axisSelectors-CTNMWpEd.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Vjetyfr4.js";import"./tags-1ets24TJ.js";import"./Layer-159wcAB1.js";import"./types-DfmHYHpB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DlJXnHEo.js";import"./index-BSKXG_dp.js";import"./index-BfoO6L3h.js";import"./RechartsWrapper-BKcG05ZG.js";import"./index-mJv4s4Jo.js";import"./fillDefinitions-Y2CF4siJ.js";import"./CartesianChart-c2lxqIlL.js";import"./chartDataContext-DVK_3D31.js";import"./CategoricalChart-Bb7jSQuF.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-w0cQEc8b.js";import"./Rectangle-DT3qHF5Z.js";import"./useAnimationId-CmuIejdS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJH9ZYyS.js";import"./tooltipContext-2PffZybI.js";import"./ErrorBarContext-BLyKgRUv.js";import"./activeStyles-Ddjk8B3W.js";import"./SetGraphicalItem-CbpjkWJ-.js";import"./getZIndexFromUnknown-BgwK58b-.js";import"./useEffectiveDataKey-CU62c4qm.js";import"./useIsDotOffScreen-bY7R_-io.js";import"./Curve-CQmT_NHH.js";import"./step-BEcx5Euq.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DzMYRHaj.js";import"./Dot-BRQ6DUON.js";import"./Symbols-e4s0_Hp4.js";import"./symbol-DsaT1ahi.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-HMrBz7Ra.js";import"./Sector-DUKRQkXG.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
