import{R as t}from"./iframe-BAilciex.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-dELoDLNe.js";import{R as l}from"./zIndexSlice-DagSSiT-.js";import{C as x}from"./ComposedChart-ChurZtSX.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BbBxQo4R.js";import{L as a}from"./Line-Pv8ThPMI.js";import{X as c}from"./XAxis-B9WkwPLf.js";import{T as g}from"./Tooltip-DxzykrTA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4_A0BeTs.js";import"./get-DkFe6FfX.js";import"./Label-BRWGHm4N.js";import"./Text-BAL9Oa3Y.js";import"./ZIndexLayer-B31eQkBx.js";import"./index-BTpHZZHI.js";import"./index-rt_BXmUi.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BWVFm6Y9.js";import"./redux-toolkit.esm-BbFboiwb.js";import"./axisSelectors-BIMdhP6o.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BWU9TioS.js";import"./tags-1ets24TJ.js";import"./Layer-h2utceO2.js";import"./types-C_jzl5sl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ZsSqWkMc.js";import"./index-rj494WGw.js";import"./index-2do9ICXy.js";import"./RechartsWrapper-Ch2bY16d.js";import"./index-B6N9NHmq.js";import"./fillDefinitions-GKwOxyJa.js";import"./CartesianChart-CnP5fDJA.js";import"./chartDataContext-BaZsxMlW.js";import"./CategoricalChart-DBX4V5HS.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C8M6KYbM.js";import"./Rectangle-D8REsg1a.js";import"./useAnimationId-u3kBmndQ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-TL72HLVZ.js";import"./tooltipContext-B5aPh9hF.js";import"./ErrorBarContext-Dmj3H5P6.js";import"./activeStyles-C2AfbbZK.js";import"./SetGraphicalItem-B3JqC3t7.js";import"./getZIndexFromUnknown-0U7jNlQk.js";import"./useEffectiveDataKey-Clr8vJ8w.js";import"./getRadiusAndStrokeWidthFromDot-CanULvsb.js";import"./Curve-DNcl_wEa.js";import"./step-DWSQNUIm.js";import"./path-BBMZd4YL.js";import"./ActivePoints-6Q9NbKdw.js";import"./Dot-Dp9tC8bv.js";import"./Symbols-BqWtxczl.js";import"./symbol-BCMnP-XD.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Ck6Jp5Rx.js";import"./Sector-BN4r0qzp.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
